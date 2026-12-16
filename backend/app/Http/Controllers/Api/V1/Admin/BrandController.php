<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class BrandController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->success(Brand::withCount('products')->orderBy('name')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:brands,slug'],
            'logo_url' => ['nullable', 'string', 'max:500'],
            'is_active' => ['boolean'],
        ]);

        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['name']);

        $brand = Brand::create($validated);

        return $this->success($brand, 'Tạo thương hiệu thành công.', 201);
    }

    public function update(int $id, Request $request): JsonResponse
    {
        $brand = Brand::find($id);
        if (! $brand) {
            return $this->error('Không tìm thấy thương hiệu.', 404);
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => ['sometimes', 'required', 'string', 'max:255', "unique:brands,slug,{$id}"],
            'logo_url' => ['nullable', 'string', 'max:500'],
            'is_active' => ['boolean'],
        ]);

        $brand->update($validated);

        return $this->success($brand->fresh(), 'Cập nhật thương hiệu thành công.');
    }

    public function destroy(int $id): JsonResponse
    {
        $brand = Brand::withCount('products')->find($id);
        if (! $brand) {
            return $this->error('Không tìm thấy thương hiệu.', 404);
        }

        if ($brand->products_count > 0) {
            $brand->update(['is_active' => false]);

            return $this->success($brand->fresh(), 'Thương hiệu đang có sản phẩm nên đã được ẩn.');
        }

        $brand->delete();

        return $this->success(null, 'Xóa thương hiệu thành công.');
    }
}
