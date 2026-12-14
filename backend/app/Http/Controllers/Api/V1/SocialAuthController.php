<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;

class SocialAuthController extends Controller
{
    use ApiResponse;

    public function redirect(string $provider): JsonResponse
    {
        return $this->notImplemented("GET /auth/{$provider}");
    }

    public function callback(string $provider): JsonResponse
    {
        return $this->notImplemented("GET /auth/{$provider}/callback");
    }
}
