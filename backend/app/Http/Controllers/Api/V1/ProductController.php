<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        $limit = min(max((int) $request->integer('limit', 12), 1), 50);

        $paginator = Product::query()
            ->where('is_active', true)
            ->with(['category:id,name,slug', 'brand:id,name,slug', 'images', 'variants'])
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

    public function show(string $slug): JsonResponse
    {
        $product = Product::query()
            ->where('slug', $slug)
            ->where('is_active', true)
            ->with(['category', 'brand', 'images', 'variants'])
            ->first();

        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        return $this->success($product);
    }
}
