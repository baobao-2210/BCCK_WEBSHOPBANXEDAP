<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CategoryController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->success(Category::withCount('products')->orderBy('name')->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'slug' => ['nullable', 'string', 'max:255', 'unique:categories,slug'],
            'description' => ['nullable', 'string'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'is_active' => ['boolean'],
        ]);

        $validated['slug'] = $validated['slug'] ?? Str::slug($validated['name']);

        $category = Category::create($validated);

        return $this->success($category, 'Tạo danh mục thành công.', 201);
    }

    public function update(int $id, Request $request): JsonResponse
    {
        $category = Category::find($id);
        if (! $category) {
            return $this->error('Không tìm thấy danh mục.', 404);
        }

        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'slug' => ['sometimes', 'required', 'string', 'max:255', "unique:categories,slug,{$id}"],
            'description' => ['nullable', 'string'],
            'image_url' => ['nullable', 'string', 'max:500'],
            'is_active' => ['boolean'],
        ]);

        $category->update($validated);

        return $this->success($category->fresh(), 'Cập nhật danh mục thành công.');
    }

    public function destroy(int $id): JsonResponse
    {
        $category = Category::withCount('products')->find($id);
        if (! $category) {
            return $this->error('Không tìm thấy danh mục.', 404);
        }

        if ($category->products_count > 0) {
            $category->update(['is_active' => false]);

            return $this->success($category->fresh(), 'Danh mục đang có sản phẩm nên đã được ẩn.');
        }

        $category->delete();

        return $this->success(null, 'Xóa danh mục thành công.');
    }
}
