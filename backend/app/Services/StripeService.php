<?php

namespace App\Services;

use Stripe\StripeClient;

class StripeService
{
    public function client(): StripeClient
    {
        return new StripeClient((string) config('services.stripe.secret_key'));
    }

    // TODO (BE 2): Implement createCheckoutSession() and verifyWebhookSignature()
}
