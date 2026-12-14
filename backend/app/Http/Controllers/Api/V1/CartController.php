<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CartController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        return $this->notImplemented('GET /cart');
    }

    public function store(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /cart/items');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PUT /cart/items/{$id}");
    }

    public function destroy(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("DELETE /cart/items/{$id}");
    }
}
