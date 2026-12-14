<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        return $this->notImplemented('GET /orders');
    }

    public function store(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /orders');
    }

    public function show(Request $request, string $orderCode): JsonResponse
    {
        return $this->notImplemented("GET /orders/{$orderCode}");
    }

    public function cancel(Request $request, string $orderCode): JsonResponse
    {
        return $this->notImplemented("POST /orders/{$orderCode}/cancel");
    }
}
