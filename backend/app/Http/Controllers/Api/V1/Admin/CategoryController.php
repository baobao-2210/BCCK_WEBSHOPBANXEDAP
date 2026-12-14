<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->notImplemented('GET /admin/categories');
    }

    public function store(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /admin/categories');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PUT /admin/categories/{$id}");
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/categories/{$id}");
    }
}
