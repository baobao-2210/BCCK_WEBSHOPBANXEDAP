<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        return $this->notImplemented('GET /admin/users');
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PATCH /admin/users/{$id}/status");
    }

    public function updateRole(Request $request, int $id): JsonResponse
    {
        return $this->notImplemented("PATCH /admin/users/{$id}/role");
    }
}
