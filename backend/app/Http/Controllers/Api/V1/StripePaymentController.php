<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StripePaymentController extends Controller
{
    use ApiResponse;

    public function checkout(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /payments/stripe/checkout');
    }

    public function webhook(Request $request): JsonResponse
    {
        return $this->notImplemented('POST /payments/stripe/webhook');
    }
}
