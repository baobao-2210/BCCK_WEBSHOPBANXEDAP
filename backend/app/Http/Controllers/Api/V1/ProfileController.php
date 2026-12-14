<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    use ApiResponse;

    public function show(Request $request): JsonResponse
    {
        return $this->success($request->user());
    }

    public function update(Request $request): JsonResponse
    {
        return $this->notImplemented('PUT /profile');
    }

    public function updatePassword(Request $request): JsonResponse
    {
        return $this->notImplemented('PUT /profile/password');
    }
}
