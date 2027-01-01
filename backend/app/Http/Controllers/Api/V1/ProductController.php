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

        $query = Product::query()
            ->where('is_active', true)
            ->whereHas('category', fn ($q) => $q->where('is_active', true))
            ->with(['category:id,name,slug', 'brand:id,name,slug', 'images', 'variants' => fn ($q) => $q->where('is_active', true)])
            ->withCount(['reviews as reviews_count' => fn ($q) => $q->where('is_visible', true)])
            ->withAvg(['reviews as reviews_avg_rating' => fn ($q) => $q->where('is_visible', true)], 'rating');

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search): void {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhereHas('brand', fn ($bq) => $bq->where('name', 'like', "%{$search}%"));
            });
        }

        if ($categoryId = $request->query('category_id')) {
            $query->where('category_id', $categoryId);
        } elseif ($categorySlug = $request->query('category')) {
            $query->whereHas('category', fn ($cq) => $cq->where('slug', $categorySlug));
        }

        if ($brandId = $request->query('brand_id')) {
            $query->where('brand_id', $brandId);
        } elseif ($brandSlug = $request->query('brand')) {
            $query->whereHas('brand', fn ($bq) => $bq->where('slug', $brandSlug));
        }

        $minPrice = $request->query('min_price');
        $maxPrice = $request->query('max_price');
        $size = $request->query('size');

        if ($minPrice !== null || $maxPrice !== null || $size !== null) {
            $query->whereHas('variants', function ($vq) use ($minPrice, $maxPrice, $size): void {
                $vq->where('is_active', true);

                if ($minPrice !== null) {
                    $vq->whereRaw('COALESCE(NULLIF(sale_price, 0), price) >= ?', [(float) $minPrice]);
                }

                if ($maxPrice !== null) {
                    $vq->whereRaw('COALESCE(NULLIF(sale_price, 0), price) <= ?', [(float) $maxPrice]);
                }

                if ($size !== null && $size !== '') {
                    $vq->where('size', 'like', "%{$size}%");
                }
            });
        }

        $sort = $request->query('sort', 'latest');
        if ($sort === 'price_asc' || $sort === 'price_desc') {
            $direction = $sort === 'price_asc' ? 'asc' : 'desc';
            $query->withMin(['variants as min_effective_price' => fn ($vq) => $vq->where('is_active', true)], 'price')
                ->orderBy('min_effective_price', $direction);
        } else {
            $query->latest();
        }

        $paginator = $query->paginate($limit);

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
            ->with([
                'category',
                'brand',
                'images',
                'variants' => fn ($q) => $q->where('is_active', true),
                'reviews' => fn ($q) => $q->where('is_visible', true)->with('user:id,name,avatar_url')->latest(),
            ])
            ->first();

        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        return $this->success($product);
    }
}
