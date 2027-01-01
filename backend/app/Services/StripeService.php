<?php

namespace App\Services;

use App\Models\Order;
use RuntimeException;
use Stripe\Checkout\Session;
use Stripe\Event;
use Stripe\StripeClient;
use Stripe\Webhook;

class StripeService
{
    public function isConfigured(): bool
    {
        return trim((string) config('services.stripe.secret_key')) !== '';
    }

    public function client(): StripeClient
    {
        $secretKey = trim((string) config('services.stripe.secret_key'));

        if ($secretKey === '') {
            throw new RuntimeException('Chưa cấu hình STRIPE_SECRET_KEY trong backend/.env.');
        }

        return new StripeClient($secretKey);
    }

    public function createCheckoutSession(Order $order): Session
    {
        $order->loadMissing('items', 'user');
        $frontendUrl = rtrim((string) config('app.frontend_url', 'http://localhost:5173'), '/');

        $lineItems = $order->items->map(fn ($item) => [
            'price_data' => [
                'currency' => 'vnd',
                'product_data' => [
                    'name' => "{$item->product_name} ({$item->variant_info})",
                ],
                'unit_amount' => (int) round((float) $item->unit_price),
            ],
            'quantity' => $item->quantity,
        ])->values()->all();

        if ((float) $order->shipping_fee > 0) {
            $lineItems[] = [
                'price_data' => [
                    'currency' => 'vnd',
                    'product_data' => ['name' => 'Phí vận chuyển'],
                    'unit_amount' => (int) round((float) $order->shipping_fee),
                ],
                'quantity' => 1,
            ];
        }

        $metadata = [
            'order_id' => (string) $order->id,
            'order_code' => $order->order_code,
        ];

        return $this->client()->checkout->sessions->create([
            'mode' => 'payment',
            'customer_email' => $order->user?->email,
            'line_items' => $lineItems,
            'metadata' => $metadata,
            'payment_intent_data' => [
                'metadata' => $metadata,
            ],
            'success_url' => "{$frontendUrl}/checkout/success?order_code={$order->order_code}&session_id={CHECKOUT_SESSION_ID}",
            'cancel_url' => "{$frontendUrl}/checkout/cancel?order_code={$order->order_code}",
        ]);
    }

    public function retrieveCheckoutSession(string $sessionId): Session
    {
        return $this->client()->checkout->sessions->retrieve($sessionId, [
            'expand' => ['payment_intent'],
        ]);
    }

    public function verifyWebhookSignature(string $payload, string $signature): Event
    {
        $webhookSecret = trim((string) config('services.stripe.webhook_secret'));

        if ($webhookSecret === '') {
            throw new RuntimeException('Chưa cấu hình STRIPE_WEBHOOK_SECRET trong backend/.env.');
        }

        return Webhook::constructEvent($payload, $signature, $webhookSecret);
    }
}
