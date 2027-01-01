<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\ProductVariant;
use App\Models\User;
use App\Services\StripeService;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Mockery;
use RuntimeException;
use Stripe\Checkout\Session;
use Stripe\Event;
use Tests\TestCase;

class StripePaymentTest extends TestCase
{
    use RefreshDatabase;

    private function createPendingStripeOrder(User $user, ProductVariant $variant, int $quantity = 2): Order
    {
        $unitPrice = (float) $variant->effective_price;
        $subtotal = $unitPrice * $quantity;
        $shippingFee = $subtotal >= 5000000 ? 0 : 50000;

        $order = Order::create([
            'user_id' => $user->id,
            'order_code' => 'VZ-TEST-' . uniqid(),
            'receiver_name' => $user->name,
            'receiver_phone' => '0909123456',
            'shipping_address' => '128 Nguyễn Huệ, Quận 1, TP.HCM',
            'subtotal' => $subtotal,
            'shipping_fee' => $shippingFee,
            'total_amount' => $subtotal + $shippingFee,
            'payment_method' => 'stripe',
            'payment_status' => 'unpaid',
            'status' => 'pending',
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'variant_id' => $variant->id,
            'product_name' => $variant->product->name,
            'variant_info' => trim("{$variant->color} - {$variant->size}", ' -'),
            'unit_price' => $unitPrice,
            'quantity' => $quantity,
            'total_price' => $subtotal,
        ]);

        return $order;
    }

    public function test_checkout_returns_503_when_stripe_secret_key_is_missing(): void
    {
        $this->seed(DatabaseSeeder::class);
        config()->set('services.stripe.secret_key', '');

        $user = User::where('email', 'customer@bikeshop.local')->firstOrFail();
        $variant = ProductVariant::with('product')->firstOrFail();
        $order = $this->createPendingStripeOrder($user, $variant, 1);

        Sanctum::actingAs($user);

        $this->postJson('/api/v1/payments/stripe/checkout', [
            'order_code' => $order->order_code,
        ])->assertStatus(503)
            ->assertJsonPath('success', false);
    }

    public function test_checkout_creates_stripe_session_and_pending_payment(): void
    {
        $this->seed(DatabaseSeeder::class);

        $user = User::where('email', 'customer@bikeshop.local')->firstOrFail();
        $variant = ProductVariant::with('product')->firstOrFail();
        $order = $this->createPendingStripeOrder($user, $variant, 1);

        $fakeSession = Session::constructFrom([
            'id' => 'cs_test_checkout_001',
            'url' => 'https://checkout.stripe.com/c/pay/cs_test_checkout_001',
        ]);

        $mockStripe = Mockery::mock(StripeService::class);
        $mockStripe->shouldReceive('isConfigured')->once()->andReturn(true);
        $mockStripe->shouldReceive('createCheckoutSession')->once()->andReturn($fakeSession);
        $this->app->instance(StripeService::class, $mockStripe);

        Sanctum::actingAs($user);

        $this->postJson('/api/v1/payments/stripe/checkout', [
            'order_code' => $order->order_code,
        ])->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('data.session_id', 'cs_test_checkout_001')
            ->assertJsonPath('data.checkout_url', 'https://checkout.stripe.com/c/pay/cs_test_checkout_001');

        $this->assertDatabaseHas('payments', [
            'order_id' => $order->id,
            'provider' => 'stripe',
            'session_id' => 'cs_test_checkout_001',
            'status' => 'pending',
        ]);
    }

    public function test_verify_session_marks_order_paid_and_deducts_stock_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);

        $user = User::where('email', 'customer@bikeshop.local')->firstOrFail();
        $variant = ProductVariant::with('product')->where('stock', '>=', 5)->firstOrFail();
        $initialStock = $variant->stock;
        $order = $this->createPendingStripeOrder($user, $variant, 2);

        $fakeSession = Session::constructFrom([
            'id' => 'cs_test_verify_001',
            'payment_status' => 'paid',
            'payment_intent' => 'pi_test_verify_001',
            'currency' => 'vnd',
            'metadata' => [
                'order_id' => (string) $order->id,
                'order_code' => $order->order_code,
            ],
        ]);

        $mockStripe = Mockery::mock(StripeService::class);
        $mockStripe->shouldReceive('isConfigured')->once()->andReturn(true);
        $mockStripe->shouldReceive('retrieveCheckoutSession')
            ->with('cs_test_verify_001')
            ->once()
            ->andReturn($fakeSession);
        $this->app->instance(StripeService::class, $mockStripe);

        Sanctum::actingAs($user);

        // Lần 1: xác nhận thanh toán, trừ tồn kho
        $this->postJson('/api/v1/payments/stripe/verify', [
            'order_code' => $order->order_code,
            'session_id' => 'cs_test_verify_001',
        ])->assertOk()
            ->assertJsonPath('data.payment_status', 'paid')
            ->assertJsonPath('data.status', 'confirmed');

        $this->assertSame($initialStock - 2, $variant->fresh()->stock);
        $this->assertDatabaseHas('payments', [
            'order_id' => $order->id,
            'session_id' => 'cs_test_verify_001',
            'transaction_id' => 'pi_test_verify_001',
            'status' => 'succeeded',
        ]);

        // Lần 2: gọi lại phải idempotent, không trừ tồn kho lần nữa
        $this->postJson('/api/v1/payments/stripe/verify', [
            'order_code' => $order->order_code,
            'session_id' => 'cs_test_verify_001',
        ])->assertOk()
            ->assertJsonPath('data.payment_status', 'paid');

        $this->assertSame($initialStock - 2, $variant->fresh()->stock);
    }

    public function test_webhook_handles_checkout_completed_idempotently(): void
    {
        $this->seed(DatabaseSeeder::class);

        $user = User::where('email', 'customer@bikeshop.local')->firstOrFail();
        $variant = ProductVariant::with('product')->where('stock', '>=', 5)->firstOrFail();
        $initialStock = $variant->stock;
        $order = $this->createPendingStripeOrder($user, $variant, 2);

        $completedEvent = Event::constructFrom([
            'id' => 'evt_test_completed_001',
            'type' => 'checkout.session.completed',
            'data' => [
                'object' => [
                    'id' => 'cs_test_webhook_001',
                    'object' => 'checkout.session',
                    'payment_status' => 'paid',
                    'payment_intent' => 'pi_test_webhook_001',
                    'currency' => 'vnd',
                    'metadata' => [
                        'order_id' => (string) $order->id,
                        'order_code' => $order->order_code,
                    ],
                ],
            ],
        ]);

        $mockStripe = Mockery::mock(StripeService::class);
        $mockStripe->shouldReceive('verifyWebhookSignature')
            ->twice()
            ->andReturn($completedEvent);
        $this->app->instance(StripeService::class, $mockStripe);

        // Gửi webhook 2 lần liên tiếp
        $this->postJson('/api/v1/payments/stripe/webhook', [], ['Stripe-Signature' => 'valid'])
            ->assertOk()
            ->assertJsonPath('data.received', true);

        $this->postJson('/api/v1/payments/stripe/webhook', [], ['Stripe-Signature' => 'valid'])
            ->assertOk()
            ->assertJsonPath('data.received', true);

        $this->assertSame('paid', $order->fresh()->payment_status);
        $this->assertSame('confirmed', $order->fresh()->status);
        $this->assertSame($initialStock - 2, $variant->fresh()->stock);
    }

    public function test_webhook_rejects_invalid_signature(): void
    {
        $mockInvalid = Mockery::mock(StripeService::class);
        $mockInvalid->shouldReceive('verifyWebhookSignature')
            ->once()
            ->andThrow(new RuntimeException('Invalid signature'));
        $this->app->instance(StripeService::class, $mockInvalid);

        $this->postJson('/api/v1/payments/stripe/webhook', [], ['Stripe-Signature' => 'bad'])
            ->assertStatus(400)
            ->assertJsonPath('success', false);
    }

    public function test_webhook_marks_order_failed_when_checkout_session_expires(): void
    {
        $this->seed(DatabaseSeeder::class);

        $user = User::where('email', 'customer@bikeshop.local')->firstOrFail();
        $variant = ProductVariant::with('product')->firstOrFail();
        $order = $this->createPendingStripeOrder($user, $variant, 1);

        Payment::create([
            'order_id' => $order->id,
            'provider' => 'stripe',
            'session_id' => 'cs_test_expired_001',
            'amount' => $order->total_amount,
            'currency' => 'vnd',
            'status' => 'pending',
        ]);

        $expiredEvent = Event::constructFrom([
            'id' => 'evt_test_expired_001',
            'type' => 'checkout.session.expired',
            'data' => [
                'object' => [
                    'id' => 'cs_test_expired_001',
                    'object' => 'checkout.session',
                    'metadata' => [
                        'order_id' => (string) $order->id,
                        'order_code' => $order->order_code,
                    ],
                ],
            ],
        ]);

        $mockStripe = Mockery::mock(StripeService::class);
        $mockStripe->shouldReceive('verifyWebhookSignature')->once()->andReturn($expiredEvent);
        $this->app->instance(StripeService::class, $mockStripe);

        $this->postJson('/api/v1/payments/stripe/webhook', [], ['Stripe-Signature' => 'valid'])
            ->assertOk();

        $this->assertSame('failed', $order->fresh()->payment_status);
        $this->assertDatabaseHas('payments', [
            'order_id' => $order->id,
            'session_id' => 'cs_test_expired_001',
            'status' => 'failed',
        ]);
    }
}
