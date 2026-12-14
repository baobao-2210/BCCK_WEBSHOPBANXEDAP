<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->notImplemented('GET /admin/brands');
    }

    public function store(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /admin/brands');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PUT /admin/brands/{$id}");
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/brands/{$id}");
    }
}
