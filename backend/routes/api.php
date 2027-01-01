<?php

use App\Http\Controllers\Api\V1\Admin\BrandController as AdminBrandController;
use App\Http\Controllers\Api\V1\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Api\V1\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Api\V1\Admin\FaqController as AdminFaqController;
use App\Http\Controllers\Api\V1\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Api\V1\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Api\V1\Admin\ReviewController as AdminReviewController;
use App\Http\Controllers\Api\V1\Admin\UserController as AdminUserController;
use App\Http\Controllers\Api\V1\AuthController;
use App\Http\Controllers\Api\V1\BrandController;
use App\Http\Controllers\Api\V1\CartController;
use App\Http\Controllers\Api\V1\CategoryController;
use App\Http\Controllers\Api\V1\ChatbotController;
use App\Http\Controllers\Api\V1\HealthController;
use App\Http\Controllers\Api\V1\OrderController;
use App\Http\Controllers\Api\V1\ProductController;
use App\Http\Controllers\Api\V1\ProfileController;
use App\Http\Controllers\Api\V1\ReviewController;
use App\Http\Controllers\Api\V1\SocialAuthController;
use App\Http\Controllers\Api\V1\StripePaymentController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    // Health check
    Route::get('/health', HealthController::class);

    // Public Auth
    Route::prefix('auth')->group(function (): void {
        Route::post('/register', [AuthController::class, 'register']);
        Route::post('/verify-email', [AuthController::class, 'verifyEmail']);
        Route::post('/resend-verification', [AuthController::class, 'resendVerification']);
        Route::post('/login', [AuthController::class, 'login']);
        Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
        Route::post('/verify-reset-otp', [AuthController::class, 'verifyResetOtp']);
        Route::post('/reset-password', [AuthController::class, 'resetPassword']);

        Route::get('/{provider}', [SocialAuthController::class, 'redirect'])
            ->whereIn('provider', ['google', 'facebook']);
        Route::get('/{provider}/callback', [SocialAuthController::class, 'callback'])
            ->whereIn('provider', ['google', 'facebook']);
    });

    // Public Storefront
    Route::get('/categories', [CategoryController::class, 'index']);
    Route::get('/brands', [BrandController::class, 'index']);
    Route::get('/products', [ProductController::class, 'index']);
    Route::get('/products/{slug}', [ProductController::class, 'show']);
    Route::get('/products/{id}/reviews', [ReviewController::class, 'index']);

    // Public Chatbot
    Route::post('/chatbot/message', [ChatbotController::class, 'message']);
    Route::get('/chatbot/history/{session_token}', [ChatbotController::class, 'history']);

    // Stripe Webhook (xác thực qua Stripe-Signature, không dùng Bearer Token)
    Route::post('/payments/stripe/webhook', [StripePaymentController::class, 'webhook']);

    // Authenticated User / Admin Routes
    Route::middleware(['auth:sanctum', 'active'])->group(function (): void {
        Route::post('/auth/logout', [AuthController::class, 'logout']);

        // Profile
        Route::get('/profile', [ProfileController::class, 'show']);
        Route::put('/profile', [ProfileController::class, 'update']);
        Route::put('/profile/password', [ProfileController::class, 'updatePassword']);

        // Reviews
        Route::post('/products/{id}/reviews', [ReviewController::class, 'store']);

        // Cart
        Route::get('/cart', [CartController::class, 'index']);
        Route::post('/cart/items', [CartController::class, 'store']);
        Route::put('/cart/items/{id}', [CartController::class, 'update']);
        Route::delete('/cart/items/{id}', [CartController::class, 'destroy']);

        // Orders & Stripe Checkout
        Route::post('/orders', [OrderController::class, 'store']);
        Route::get('/orders', [OrderController::class, 'index']);
        Route::get('/orders/{order_code}', [OrderController::class, 'show']);
        Route::post('/orders/{order_code}/cancel', [OrderController::class, 'cancel']);
        Route::post('/payments/stripe/checkout', [StripePaymentController::class, 'checkout']);
        Route::post('/payments/stripe/verify', [StripePaymentController::class, 'verify']);

        // Admin Portal Routes
        Route::prefix('admin')->middleware('admin')->group(function (): void {
            Route::get('/dashboard', [AdminDashboardController::class, 'index']);

            Route::apiResource('/categories', AdminCategoryController::class)->except(['show']);
            Route::apiResource('/brands', AdminBrandController::class)->except(['show']);
            Route::apiResource('/products', AdminProductController::class)->except(['show']);

            Route::post('/products/{id}/images', [AdminProductController::class, 'storeImage']);
            Route::delete('/products/{id}/images/{imageId}', [AdminProductController::class, 'destroyImage']);

            Route::post('/products/{id}/variants', [AdminProductController::class, 'storeVariant']);
            Route::put('/products/{id}/variants/{variantId}', [AdminProductController::class, 'updateVariant']);
            Route::delete('/products/{id}/variants/{variantId}', [AdminProductController::class, 'destroyVariant']);

            Route::get('/orders', [AdminOrderController::class, 'index']);
            Route::get('/orders/{id}', [AdminOrderController::class, 'show']);
            Route::patch('/orders/{id}/status', [AdminOrderController::class, 'updateStatus']);

            Route::get('/users', [AdminUserController::class, 'index']);
            Route::patch('/users/{id}/status', [AdminUserController::class, 'updateStatus']);
            Route::patch('/users/{id}/role', [AdminUserController::class, 'updateRole']);

            Route::get('/reviews', [AdminReviewController::class, 'index']);
            Route::patch('/reviews/{id}', [AdminReviewController::class, 'update']);
            Route::delete('/reviews/{id}', [AdminReviewController::class, 'destroy']);

            Route::apiResource('/faqs', AdminFaqController::class)->except(['show']);
        });
    });
});
