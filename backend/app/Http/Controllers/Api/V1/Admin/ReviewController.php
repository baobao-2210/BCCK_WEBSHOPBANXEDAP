<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        return $this->notImplemented('GET /admin/reviews');
    }

    public function update(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PATCH /admin/reviews/{$id}");
    }

    public function destroy(int $id): JsonResponse
    {
        return $this->notImplemented("DELETE /admin/reviews/{$id}");
    }
}
