<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->notImplemented('GET /admin/faqs');
    }

    public function store(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /admin/faqs');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PUT /admin/faqs/{$id}");
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/faqs/{$id}");
    }
}
