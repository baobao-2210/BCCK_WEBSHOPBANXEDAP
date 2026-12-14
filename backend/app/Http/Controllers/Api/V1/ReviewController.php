<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    use ApiResponse;

    public function index(int $productId): JsonResponse
    {
        return $this->notImplemented("GET /products/{$productId}/reviews");
    }

    public function store(Request $request, int $productId): JsonResponse
    {
        return $this->notImplemented("POST /products/{$productId}/reviews");
    }
}
