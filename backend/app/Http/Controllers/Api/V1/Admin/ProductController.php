<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->notImplemented('GET /admin/products');
    }

    public function store(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /admin/products');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PUT /admin/products/{$id}");
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/products/{$id}");
    }

    public function storeImage(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("POST /admin/products/{$id}/images");
    }

    public function destroyImage(int $id, int $imageId): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/products/{$id}/images/{$imageId}");
    }

    public function storeVariant(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("POST /admin/products/{$id}/variants");
    }

    public function updateVariant(Request $request, int $id, int $variantId): JsonResponse
    {
        return $this->notImplemented("PUT /admin/products/{$id}/variants/{$variantId}");
    }

    public function destroyVariant(int $id, int $variantId): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/products/{$id}/variants/{$variantId}");
    }
}
