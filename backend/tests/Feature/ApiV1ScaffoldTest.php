<?php

namespace Tests\Feature;

use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ApiV1ScaffoldTest extends TestCase
{
    use RefreshDatabase;

    public function test_health_endpoint_returns_standard_success_payload(): void
    {
        $this->getJson('/api/v1/health')
            ->assertOk()
            ->assertJson([
                'success' => true,
            ])
            ->assertJsonStructure([
                'success',
                'message',
                'data' => ['service', 'laravel', 'php', 'database', 'timestamp'],
            ]);
    }

    public function test_migrations_seeders_and_public_catalog_endpoints_work(): void
    {
        $this->seed(DatabaseSeeder::class);

        $this->getJson('/api/v1/categories')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonCount(6, 'data');

        $this->getJson('/api/v1/brands')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonCount(6, 'data');

        $this->getJson('/api/v1/products')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('meta.total', 10);

        $this->getJson('/api/v1/products?category=xe-dap-dia-hinh')
            ->assertOk()
            ->assertJsonPath('meta.total', 2);

        $this->getJson('/api/v1/products/giant-talon-2-2026')
            ->assertOk()
            ->assertJsonPath('data.name', 'Giant Talon 2 2026')
            ->assertJsonCount(2, 'data.variants');
    }

    public function test_auth_cart_chatbot_and_admin_endpoints_work(): void
    {
        $this->seed(DatabaseSeeder::class);

        $loginRes = $this->postJson('/api/v1/auth/login', [
            'email' => 'customer@bikeshop.local',
            'password' => 'User@123456',
        ])->assertOk()->assertJsonPath('success', true);

        $token = $loginRes->json('data.token');
        $this->assertNotEmpty($token);

        $this->withToken($token)
            ->getJson('/api/v1/cart')
            ->assertOk()
            ->assertJsonCount(2, 'data.items');

        $this->getJson('/api/v1/chatbot/history/seed-session-mtb-001')
            ->assertOk()
            ->assertJsonCount(2, 'data.messages')
            ->assertJsonPath('data.messages.1.suggested_products.0.slug', 'giant-talon-2-2026');

        $admin = User::where('email', 'admin@bikeshop.local')->firstOrFail();
        Sanctum::actingAs($admin);

        $this->getJson('/api/v1/admin/dashboard')
            ->assertOk()
            ->assertJsonPath('data.total_orders', 8)
            ->assertJsonPath('data.total_users', 6);

        $this->getJson('/api/v1/admin/users')
            ->assertOk()
            ->assertJsonPath('meta.total', 8);
    }

    public function test_admin_routes_require_authentication(): void
    {
        $this->getJson('/api/v1/admin/dashboard')->assertUnauthorized();
    }
}
