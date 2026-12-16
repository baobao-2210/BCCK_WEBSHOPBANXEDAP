<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\ProductVariant;
use App\Services\MailService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    use ApiResponse;

    public function __construct(private readonly MailService $mailService) {}

    public function index(Request $request): JsonResponse
    {
        $query = Order::query()
            ->where('user_id', $request->user()->id)
            ->with(['items.variant.product.images', 'payments'])
            ->latest();

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        $paginator = $query->paginate(10);

        return $this->success(
            $paginator->items(),
            'Thành công',
            200,
            [
                'page' => $paginator->currentPage(),
                'limit' => $paginator->perPage(),
                'total' => $paginator->total(),
            ]
        );
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'receiver_name' => ['required', 'string', 'max:255'],
            'receiver_phone' => ['required', 'string', 'max:20'],
            'shipping_address' => ['required', 'string', 'max:255'],
            'note' => ['nullable', 'string', 'max:500'],
            'payment_method' => ['required', 'in:stripe,cod'],
        ]);

        $user = $request->user();
        $cart = Cart::where('user_id', $user->id)->with(['items.variant.product'])->first();

        if (! $cart || $cart->items->isEmpty()) {
            return $this->error('Giỏ hàng của bạn đang trống.', 422);
        }

        foreach ($cart->items as $item) {
            $variant = $item->variant;
            if (! $variant || ! $variant->is_active || ! $variant->product || ! $variant->product->is_active) {
                return $this->error('Có sản phẩm trong giỏ hàng hiện không còn kinh doanh.', 422);
            }
            if ($item->quantity > $variant->stock) {
                return $this->error("Sản phẩm {$variant->product->name} ({$variant->color}) chỉ còn {$variant->stock} chiếc.", 422);
            }
        }

        $order = DB::transaction(function () use ($validated, $user, $cart): Order {
            $subtotal = 0;
            foreach ($cart->items as $item) {
                $subtotal += $item->variant->effective_price * $item->quantity;
            }

            // BR-ORD-04: Miễn phí vận chuyển cho đơn từ 5.000.000đ
            $shippingFee = $subtotal >= 5000000 ? 0 : 50000;
            $totalAmount = $subtotal + $shippingFee;

            $order = Order::create([
                'user_id' => $user->id,
                'order_code' => 'VZ-' . now()->format('Ymd') . '-' . strtoupper(Str::random(5)),
                'receiver_name' => $validated['receiver_name'],
                'receiver_phone' => $validated['receiver_phone'],
                'shipping_address' => $validated['shipping_address'],
                'note' => $validated['note'] ?? null,
                'subtotal' => $subtotal,
                'shipping_fee' => $shippingFee,
                'total_amount' => $totalAmount,
                'payment_method' => $validated['payment_method'],
                'payment_status' => 'unpaid',
                'status' => 'pending',
            ]);

            foreach ($cart->items as $item) {
                $variant = ProductVariant::lockForUpdate()->find($item->variant_id);
                $unitPrice = $variant->effective_price;

                OrderItem::create([
                    'order_id' => $order->id,
                    'variant_id' => $variant->id,
                    'product_name' => $item->variant->product->name,
                    'variant_info' => trim("{$variant->color} - {$variant->size}", ' -'),
                    'unit_price' => $unitPrice,
                    'quantity' => $item->quantity,
                    'total_price' => $unitPrice * $item->quantity,
                ]);

                // BR-PAY-03: Đơn COD trừ tồn kho ngay khi tạo đơn
                if ($validated['payment_method'] === 'cod') {
                    $variant->decrement('stock', $item->quantity);
                }
            }

            $cart->items()->delete();

            return $order;
        });

        if ($order->payment_method === 'cod') {
            $this->mailService->sendOrderConfirmation($order);
        }

        return $this->success($order->load('items'), 'Tạo đơn hàng thành công.', 201);
    }

    public function show(string $orderCode, Request $request): JsonResponse
    {
        $order = Order::query()
            ->where('order_code', $orderCode)
            ->where('user_id', $request->user()->id)
            ->with(['items.variant.product.images', 'payments'])
            ->first();

        if (! $order) {
            return $this->error('Không tìm thấy đơn hàng.', 404);
        }

        return $this->success($order);
    }

    public function cancel(string $orderCode, Request $request): JsonResponse
    {
        $order = Order::query()
            ->where('order_code', $orderCode)
            ->where('user_id', $request->user()->id)
            ->with('items')
            ->first();

        if (! $order) {
            return $this->error('Không tìm thấy đơn hàng.', 404);
        }

        // BR-ORD-03: User chỉ được hủy khi đơn hàng đang pending
        if ($order->status !== 'pending') {
            return $this->error('Chỉ có thể hủy đơn hàng ở trạng thái Chờ xác nhận.', 422);
        }

        DB::transaction(function () use ($order): void {
            if ($order->payment_method === 'cod' || $order->payment_status === 'paid') {
                foreach ($order->items as $item) {
                    if ($item->variant_id) {
                        ProductVariant::where('id', $item->variant_id)->increment('stock', $item->quantity);
                    }
                }
            }

            $order->update(['status' => 'cancelled']);
        });

        $this->mailService->sendOrderStatusUpdated($order->fresh());

        return $this->success($order->fresh('items'), 'Hủy đơn hàng thành công.');
    }
}
