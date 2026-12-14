<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        return $this->notImplemented('GET /admin/orders');
    }

    public function show(int $id): JsonResponse
    {
        return $this->notImplemented("GET /admin/orders/{$id}");
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PATCH /admin/orders/{$id}/status");
    }
}
