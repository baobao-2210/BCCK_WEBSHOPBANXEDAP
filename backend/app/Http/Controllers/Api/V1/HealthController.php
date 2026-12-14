<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;
use Throwable;

class HealthController extends Controller
{
    use ApiResponse;

    public function __invoke(): JsonResponse
    {
        $dbConnected = false;

        try {
            DB::connection()->getPdo();
            $dbConnected = true;
        } catch (Throwable) {
            $dbConnected = false;
        }

        return $this->success([
            'service' => config('app.name'),
            'laravel' => app()->version(),
            'php' => PHP_VERSION,
            'database' => [
                'driver' => config('database.default'),
                'connected' => $dbConnected,
            ],
            'timestamp' => now()->toIso8601String(),
        ], 'API đang hoạt động');
    }
}
