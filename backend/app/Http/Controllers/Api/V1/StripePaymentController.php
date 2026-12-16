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

        if ($order->payment_status === 'paid') {
            return $this->error('Đơn hàng đã được thanh toán trước đó.', 422);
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

            $order = $orderId ? Order::with('items')->find($orderId) : null;

            // BR-PAY-02: Idempotency - bỏ qua nếu đã thanh toán rồi
            if ($order && $order->payment_status !== 'paid') {
                DB::transaction(function () use ($order, $session): void {
                    foreach ($order->items as $item) {
                        if ($item->variant_id) {
                            $variant = ProductVariant::lockForUpdate()->find($item->variant_id);
                            if ($variant) {
                                $variant->update(['stock' => max(0, $variant->stock - $item->quantity)]);
                            }
                        }
                    }

                    $order->update([
                        'payment_status' => 'paid',
                        'status' => $order->status === 'pending' ? 'confirmed' : $order->status,
                    ]);

                    Payment::updateOrCreate(
                        ['order_id' => $order->id, 'session_id' => $session->id],
                        [
                            'provider' => 'stripe',
                            'transaction_id' => $session->payment_intent ?? $session->id,
                            'amount' => $order->total_amount,
                            'currency' => $session->currency ?? 'vnd',
                            'status' => 'succeeded',
                            'raw_response' => $session->toArray(),
                        ]
                    );
                });

                $this->mailService->sendOrderConfirmation($order->fresh());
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
}
