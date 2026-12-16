<?php

namespace Tests\Feature;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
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
            ->assertJsonCount(4, 'data');

        $this->getJson('/api/v1/brands')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonCount(4, 'data');

        $this->getJson('/api/v1/products')
            ->assertOk()
            ->assertJsonPath('success', true)
            ->assertJsonPath('meta.total', 8);

        $this->getJson('/api/v1/products/giant-talon-2-2026')
            ->assertOk()
            ->assertJsonPath('data.name', 'Giant Talon 2 2026')
            ->assertJsonCount(2, 'data.variants');
    }

    public function test_admin_routes_require_authentication(): void
    {
        $this->getJson('/api/v1/admin/dashboard')->assertUnauthorized();
    }
}
