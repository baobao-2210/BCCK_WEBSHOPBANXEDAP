<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ProductVariant;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        $cart = $this->getOrCreateCart($request->user()->id);

        return $this->success($this->formatCart($cart));
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'variant_id' => ['required', 'integer', 'exists:product_variants,id'],
            'quantity' => ['required', 'integer', 'min:1', 'max:99'],
        ]);

        $variant = ProductVariant::with('product')->find($validated['variant_id']);
        if (! $variant || ! $variant->is_active || ! $variant->product || ! $variant->product->is_active) {
            return $this->error('Sản phẩm hoặc biến thể không khả dụng.', 422);
        }

        $cart = $this->getOrCreateCart($request->user()->id);
        $existing = CartItem::where('cart_id', $cart->id)
            ->where('variant_id', $variant->id)
            ->first();

        $newQty = ($existing?->quantity ?? 0) + $validated['quantity'];

        // BR-PROD-03: Không vượt quá tồn kho
        if ($newQty > $variant->stock) {
            return $this->error("Số lượng vượt quá tồn kho hiện tại ({$variant->stock}).", 422);
        }

        if ($existing) {
            $existing->update(['quantity' => $newQty]);
        } else {
            CartItem::create([
                'cart_id' => $cart->id,
                'variant_id' => $variant->id,
                'quantity' => $newQty,
            ]);
        }

        return $this->success($this->formatCart($cart), 'Đã thêm vào giỏ hàng.');
    }

    public function update(int $id, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'quantity' => ['required', 'integer', 'min:0', 'max:99'],
        ]);

        $cart = $this->getOrCreateCart($request->user()->id);
        $item = CartItem::where('cart_id', $cart->id)->where('id', $id)->with('variant')->first();

        if (! $item) {
            return $this->error('Không tìm thấy sản phẩm trong giỏ hàng.', 404);
        }

        if ($validated['quantity'] === 0) {
            $item->delete();

            return $this->success($this->formatCart($cart), 'Đã xóa sản phẩm khỏi giỏ hàng.');
        }

        if ($validated['quantity'] > $item->variant->stock) {
            return $this->error("Số lượng vượt quá tồn kho hiện tại ({$item->variant->stock}).", 422);
        }

        $item->update(['quantity' => $validated['quantity']]);

        return $this->success($this->formatCart($cart), 'Cập nhật giỏ hàng thành công.');
    }

    public function destroy(int $id, Request $request): JsonResponse
    {
        $cart = $this->getOrCreateCart($request->user()->id);
        $item = CartItem::where('cart_id', $cart->id)->where('id', $id)->first();

        if (! $item) {
            return $this->error('Không tìm thấy sản phẩm trong giỏ hàng.', 404);
        }

        $item->delete();

        return $this->success($this->formatCart($cart), 'Đã xóa sản phẩm khỏi giỏ hàng.');
    }

    private function getOrCreateCart(int $userId): Cart
    {
        return Cart::firstOrCreate(['user_id' => $userId]);
    }

    private function formatCart(Cart $cart): array
    {
        $cart->load(['items.variant.product.images']);

        $subtotal = 0;
        $items = $cart->items->map(function (CartItem $item) use (&$subtotal): array {
            $variant = $item->variant;
            $unitPrice = $variant->effective_price;
            $lineTotal = $unitPrice * $item->quantity;
            $subtotal += $lineTotal;

            return [
                'id' => $item->id,
                'variant_id' => $variant->id,
                'quantity' => $item->quantity,
                'unit_price' => $unitPrice,
                'total_price' => $lineTotal,
                'variant' => $variant,
            ];
        });

        return [
            'id' => $cart->id,
            'items' => $items,
            'subtotal' => $subtotal,
        ];
    }
}
