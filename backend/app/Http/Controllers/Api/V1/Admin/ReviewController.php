<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        $limit = min(max((int) $request->integer('limit', 15), 1), 50);
        $paginator = Review::query()
            ->with(['user:id,name,email', 'product:id,name,slug'])
            ->latest()
            ->paginate($limit);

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

    public function update(int $id, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'is_visible' => ['required', 'boolean'],
        ]);

        $review = Review::find($id);
        if (! $review) {
            return $this->error('Không tìm thấy đánh giá.', 404);
        }

        $review->update(['is_visible' => $validated['is_visible']]);

        return $this->success($review->fresh(), 'Cập nhật trạng thái đánh giá thành công.');
    }

    public function destroy(int $id): JsonResponse
    {
        $review = Review::find($id);
        if (! $review) {
            return $this->error('Không tìm thấy đánh giá.', 404);
        }

        $review->delete();

        return $this->success(null, 'Xóa đánh giá thành công.');
    }
}
