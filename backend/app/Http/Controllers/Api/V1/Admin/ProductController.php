<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\ProductVariant;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        $limit = min(max((int) $request->integer('limit', 15), 1), 50);
        $query = Product::query()
            ->with(['category:id,name,slug', 'brand:id,name,slug', 'images', 'variants'])
            ->latest();

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where('name', 'like', "%{$search}%");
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

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'brand_id' => ['required', 'integer', 'exists:brands,id'],
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:products,slug'],
            'description' => ['nullable', 'string'],
            'specifications' => ['nullable', 'array'],
            'is_active' => ['boolean'],
        ]);

        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['name']) . '-' . Str::lower(Str::random(4));

        $product = Product::create($validated);

        return $this->success($product->load(['category', 'brand', 'images', 'variants']), 'Tạo sản phẩm thành công.', 201);
    }

    public function update(int $id, Request $request): JsonResponse
    {
        $product = Product::find($id);
        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        $validated = $request->validate([
            'category_id' => ['sometimes', 'required', 'integer', 'exists:categories,id'],
            'brand_id' => ['sometimes', 'required', 'integer', 'exists:brands,id'],
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => ['sometimes', 'required', 'string', 'max:255', "unique:products,slug,{$id}"],
            'description' => ['nullable', 'string'],
            'specifications' => ['nullable', 'array'],
            'is_active' => ['boolean'],
        ]);

        $product->update($validated);

        return $this->success($product->fresh(['category', 'brand', 'images', 'variants']), 'Cập nhật sản phẩm thành công.');
    }

    public function destroy(int $id): JsonResponse
    {
        $product = Product::find($id);
        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        // BR-PROD-04: Soft delete sản phẩm để bảo toàn lịch sử đơn hàng
        $product->update(['is_active' => false]);
        $product->delete();

        return $this->success(null, 'Đã xóa mềm sản phẩm.');
    }

    public function storeImage(int $id, Request $request): JsonResponse
    {
        $product = Product::find($id);
        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        $validated = $request->validate([
            'image' => ['required_without:image_url', 'image', 'max:4096'],
            'image_url' => ['required_without:image', 'string', 'max:500'],
            'is_primary' => ['boolean'],
            'sort_order' => ['integer', 'min:0'],
        ]);

        $url = $validated['image_url'] ?? null;
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $url = url(Storage::url($path));
        }

        if (! empty($validated['is_primary'])) {
            ProductImage::where('product_id', $product->id)->update(['is_primary' => false]);
        }

        $image = ProductImage::create([
            'product_id' => $product->id,
            'image_url' => $url,
            'is_primary' => (bool) ($validated['is_primary'] ?? false),
            'sort_order' => $validated['sort_order'] ?? 0,
        ]);

        return $this->success($image, 'Thêm ảnh sản phẩm thành công.', 201);
    }

    public function destroyImage(int $id, int $imageId): JsonResponse
    {
        $image = ProductImage::where('product_id', $id)->where('id', $imageId)->first();
        if (! $image) {
            return $this->error('Không tìm thấy ảnh sản phẩm.', 404);
        }

        $image->delete();

        return $this->success(null, 'Xóa ảnh sản phẩm thành công.');
    }

    public function storeVariant(int $id, Request $request): JsonResponse
    {
        $product = Product::find($id);
        if (! $product) {
            return $this->error('Không tìm thấy sản phẩm.', 404);
        }

        $validated = $request->validate([
            'sku' => ['required', 'string', 'max:100', 'unique:product_variants,sku'],
            'color' => ['required', 'string', 'max:100'],
            'size' => ['required', 'string', 'max:100'],
            'price' => ['required', 'numeric', 'min:0'],
            'sale_price' => ['nullable', 'numeric', 'min:0'],
            'stock' => ['required', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $variant = $product->variants()->create($validated);

        return $this->success($variant, 'Thêm biến thể thành công.', 201);
    }

    public function updateVariant(int $id, int $variantId, Request $request): JsonResponse
    {
        $variant = ProductVariant::where('product_id', $id)->where('id', $variantId)->first();
        if (! $variant) {
            return $this->error('Không tìm thấy biến thể.', 404);
        }

        $validated = $request->validate([
            'sku' => ['sometimes', 'required', 'string', 'max:100', "unique:product_variants,sku,{$variantId}"],
            'color' => ['sometimes', 'required', 'string', 'max:100'],
            'size' => ['sometimes', 'required', 'string', 'max:100'],
            'price' => ['sometimes', 'required', 'numeric', 'min:0'],
            'sale_price' => ['nullable', 'numeric', 'min:0'],
            'stock' => ['sometimes', 'required', 'integer', 'min:0'],
            'is_active' => ['boolean'],
        ]);

        $variant->update($validated);

        return $this->success($variant->fresh(), 'Cập nhật biến thể thành công.');
    }

    public function destroyVariant(int $id, int $variantId): JsonResponse
    {
        $variant = ProductVariant::where('product_id', $id)->where('id', $variantId)->first();
        if (! $variant) {
            return $this->error('Không tìm thấy biến thể.', 404);
        }

        $variant->delete();

        return $this->success(null, 'Xóa biến thể thành công.');
    }
}
