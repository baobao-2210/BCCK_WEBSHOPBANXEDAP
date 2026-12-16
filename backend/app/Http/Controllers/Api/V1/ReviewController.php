<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    use ApiResponse;

    public function index(int $id): JsonResponse
    {
        $product = Product::find($id);
        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        $reviews = Review::query()
            ->where('product_id', $id)
            ->where('is_visible', true)
            ->with('user:id,name,avatar_url')
            ->latest()
            ->get();

        return $this->success($reviews);
    }

    public function store(int $id, Request $request): JsonResponse
    {
        $product = Product::find($id);
        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        $validated = $request->validate([
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
            'comment' => ['nullable', 'string', 'max:1000'],
        ]);

        $user = $request->user();

        // BR-REV-01: Chỉ user đã hoàn thành đơn chứa sản phẩm mới được đánh giá
        $hasPurchased = Order::query()
            ->where('user_id', $user->id)
            ->where('status', 'completed')
            ->whereHas('items.variant', fn ($q) => $q->where('product_id', $id))
            ->exists();

        if (! $hasPurchased) {
            return $this->error('Bạn chỉ có thể đánh giá sản phẩm sau khi đơn hàng đã hoàn thành.', 403);
        }

        // BR-REV-02: Mỗi user chỉ đánh giá 1 lần cho mỗi sản phẩm
        $exists = Review::where('user_id', $user->id)->where('product_id', $id)->exists();
        if ($exists) {
            return $this->error('Bạn đã đánh giá sản phẩm này rồi.', 422);
        }

        $review = Review::create([
            'user_id' => $user->id,
            'product_id' => $id,
            'rating' => $validated['rating'],
            'comment' => $validated['comment'] ?? null,
            'is_visible' => true,
        ]);

        return $this->success($review->load('user:id,name,avatar_url'), 'Gửi đánh giá thành công.', 201);
    }
}
