<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AuthController extends Controller
{
    use ApiResponse;

    public function register(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /auth/register');
    }

    public function verifyEmail(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /auth/verify-email');
    }

    public function login(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /auth/login');
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /auth/forgot-password');
    }

    public function resetPassword(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /auth/reset-password');
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return $this->success(null, 'Đăng xuất thành công');
    }
}
