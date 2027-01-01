<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Payment;
use App\Models\ProductVariant;
use App\Services\MailService;
use App\Services\StripeService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Throwable;

class StripePaymentController extends Controller
{
    use ApiResponse;

    public function __construct(
        private readonly StripeService $stripeService,
        private readonly MailService $mailService
    ) {}

    public function checkout(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_code' => ['required', 'string'],
        ]);

        $order = Order::where('order_code', $validated['order_code'])
            ->where('user_id', $request->user()->id)
            ->with('items')
            ->first();

        if (! $order) {
            return $this->error('Không tìm thấy đơn hàng.', 404);
        }

        if ($order->payment_method !== 'stripe') {
            return $this->error('Đơn hàng này không sử dụng phương thức thanh toán Stripe.', 422);
        }

        if ($order->status === 'cancelled') {
            return $this->error('Đơn hàng đã bị hủy, không thể thanh toán.', 422);
        }

        if ($order->payment_status === 'paid') {
            return $this->error('Đơn hàng đã được thanh toán trước đó.', 422);
        }

        if (! $this->stripeService->isConfigured()) {
            return $this->error('Chưa cấu hình STRIPE_SECRET_KEY trong backend/.env.', 503);
        }

        try {
            $session = $this->stripeService->createCheckoutSession($order);

            Payment::create([
                'order_id' => $order->id,
                'provider' => 'stripe',
                'session_id' => $session->id,
                'amount' => $order->total_amount,
                'currency' => 'vnd',
                'status' => 'pending',
                'raw_response' => ['checkout_url' => $session->url],
            ]);

            return $this->success([
                'session_id' => $session->id,
                'checkout_url' => $session->url,
            ], 'Khởi tạo phiên thanh toán Stripe thành công.');
        } catch (Throwable $e) {
            return $this->error("Không thể tạo phiên thanh toán Stripe: {$e->getMessage()}", 500);
        }
    }

    public function verify(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'order_code' => ['required', 'string'],
            'session_id' => ['required', 'string'],
        ]);

        $order = Order::where('order_code', $validated['order_code'])
            ->where('user_id', $request->user()->id)
            ->with(['items.variant.product.images', 'payments'])
            ->first();

        if (! $order) {
            return $this->error('Không tìm thấy đơn hàng.', 404);
        }

        if ($order->payment_method !== 'stripe') {
            return $this->error('Đơn hàng này không sử dụng phương thức thanh toán Stripe.', 422);
        }

        if ($order->payment_status === 'paid') {
            return $this->success($order, 'Đơn hàng đã được xác nhận thanh toán.');
        }

        if (! $this->stripeService->isConfigured()) {
            return $this->error('Chưa cấu hình STRIPE_SECRET_KEY trong backend/.env.', 503);
        }

        try {
            $session = $this->stripeService->retrieveCheckoutSession($validated['session_id']);
        } catch (Throwable $e) {
            return $this->error("Không thể xác thực phiên thanh toán Stripe: {$e->getMessage()}", 502);
        }

        $metaOrderCode = $session->metadata->order_code ?? null;
        $metaOrderId = isset($session->metadata->order_id) ? (int) $session->metadata->order_id : null;
        $belongsToOrder = ($metaOrderCode === $order->order_code)
            || ($metaOrderId === $order->id)
            || $order->payments->contains('session_id', $session->id);

        if (! $belongsToOrder) {
            return $this->error('Phiên thanh toán Stripe không khớp với đơn hàng.', 422);
        }

        if (($session->payment_status ?? null) === 'paid') {
            $paymentIntent = $session->payment_intent ?? null;
            $transactionId = is_object($paymentIntent)
                ? ($paymentIntent->id ?? $session->id)
                : ($paymentIntent ?: $session->id);

            $this->markOrderAsPaid(
                $order,
                $session->id,
                (string) $transactionId,
                (string) ($session->currency ?? 'vnd'),
                $session->toArray()
            );

            return $this->success(
                $order->fresh(['items.variant.product.images', 'payments']),
                'Xác nhận thanh toán Stripe thành công.'
            );
        }

        return $this->success(
            $order->fresh(['items.variant.product.images', 'payments']),
            'Giao dịch Stripe đang chờ hoàn tất.'
        );
    }

    public function webhook(Request $request): JsonResponse
    {
        $signature = (string) $request->header('Stripe-Signature', '');

        try {
            $event = $this->stripeService->verifyWebhookSignature($request->getContent(), $signature);
        } catch (Throwable $e) {
            return $this->error("Chữ ký Stripe Webhook không hợp lệ: {$e->getMessage()}", 400);
        }

        if ($event->type === 'checkout.session.completed') {
            $session = $event->data->object;
            $orderId = $session->metadata->order_id ?? null;
            $paymentStatus = $session->payment_status ?? 'paid';

            if ($orderId && $paymentStatus === 'paid') {
                $order = Order::find($orderId);
                if ($order) {
                    $this->markOrderAsPaid(
                        $order,
                        (string) $session->id,
                        (string) ($session->payment_intent ?? $session->id),
                        (string) ($session->currency ?? 'vnd'),
                        $session->toArray()
                    );
                }
            }
        } elseif ($event->type === 'payment_intent.succeeded') {
            $intent = $event->data->object;
            $orderId = $intent->metadata->order_id ?? null;

            if ($orderId) {
                $order = Order::find($orderId);
                if ($order) {
                    $existingPayment = Payment::where('order_id', $order->id)->latest()->first();
                    $sessionId = $existingPayment?->session_id ?: (string) $intent->id;

                    $this->markOrderAsPaid(
                        $order,
                        $sessionId,
                        (string) $intent->id,
                        (string) ($intent->currency ?? 'vnd'),
                        $intent->toArray()
                    );
                }
            }
        } elseif ($event->type === 'checkout.session.expired' || $event->type === 'payment_intent.payment_failed') {
            $object = $event->data->object;
            $orderId = $object->metadata->order_id ?? null;
            if ($orderId) {
                $order = Order::find($orderId);
                if ($order && $order->payment_status === 'unpaid') {
                    $order->update(['payment_status' => 'failed']);
                    Payment::where('order_id', $order->id)
                        ->where('status', 'pending')
                        ->update(['status' => 'failed']);
                }
            }
        }

        return $this->success(['received' => true]);
    }

    private function markOrderAsPaid(
        Order $order,
        string $sessionId,
        string $transactionId,
        string $currency,
        array $rawResponse
    ): void {
        $transitionedToPaid = false;

        DB::transaction(function () use ($order, $sessionId, $transactionId, $currency, $rawResponse, &$transitionedToPaid): void {
            $lockedOrder = Order::whereKey($order->id)
                ->lockForUpdate()
                ->with('items')
                ->first();

            // BR-PAY-02: Idempotency - bỏ qua nếu đã thanh toán rồi
            if (! $lockedOrder || $lockedOrder->payment_status === 'paid') {
                return;
            }

            foreach ($lockedOrder->items as $item) {
                if ($item->variant_id) {
                    $variant = ProductVariant::lockForUpdate()->find($item->variant_id);
                    if ($variant) {
                        $variant->update(['stock' => max(0, $variant->stock - $item->quantity)]);
                    }
                }
            }

            $lockedOrder->update([
                'payment_status' => 'paid',
                'status' => $lockedOrder->status === 'pending' ? 'confirmed' : $lockedOrder->status,
            ]);

            Payment::updateOrCreate(
                ['order_id' => $lockedOrder->id, 'session_id' => $sessionId],
                [
                    'provider' => 'stripe',
                    'transaction_id' => $transactionId,
                    'amount' => $lockedOrder->total_amount,
                    'currency' => $currency,
                    'status' => 'succeeded',
                    'raw_response' => $rawResponse,
                ]
            );

            $transitionedToPaid = true;
        });

        if ($transitionedToPaid) {
            $this->mailService->sendOrderConfirmation($order->fresh());
        }
    }
}
