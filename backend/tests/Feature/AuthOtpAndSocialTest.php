<?php

namespace Tests\Feature;

use App\Models\SocialAccount;
use App\Models\User;
use App\Services\MailService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Laravel\Socialite\Contracts\User as SocialiteUser;
use Laravel\Socialite\Facades\Socialite;
use Mockery;
use Tests\TestCase;

class AuthOtpAndSocialTest extends TestCase
{
    use RefreshDatabase;

    public function test_forgot_password_sends_6_digit_otp_and_resets_password(): void
    {
        $user = User::create([
            'name' => 'Test Rider',
            'email' => 'rider@bikeshop.local',
            'password' => 'OldPass@123',
            'role' => 'user',
            'is_active' => true,
        ]);

        $capturedOtp = null;
        $mailMock = Mockery::mock(MailService::class);
        $mailMock->shouldReceive('sendPasswordResetOtpEmail')
            ->once()
            ->withArgs(function (User $u, string $otp) use ($user, &$capturedOtp): bool {
                $capturedOtp = $otp;

                return $u->id === $user->id && preg_match('/^\d{6}$/', $otp) === 1;
            })
            ->andReturn(true);

        $this->app->instance(MailService::class, $mailMock);

        $this->postJson('/api/v1/auth/forgot-password', [
            'email' => 'rider@bikeshop.local',
        ])->assertOk()->assertJsonPath('success', true);

        $this->assertNotNull($capturedOtp);
        $this->assertSame(6, strlen($capturedOtp));

        // Wrong OTP should fail
        $this->postJson('/api/v1/auth/verify-reset-otp', [
            'email' => 'rider@bikeshop.local',
            'otp' => '000000',
        ])->assertStatus(422);

        // Correct OTP passes verification
        $this->postJson('/api/v1/auth/verify-reset-otp', [
            'email' => 'rider@bikeshop.local',
            'otp' => $capturedOtp,
        ])->assertOk()->assertJsonPath('data.verified', true);

        // Reset password with OTP
        $this->postJson('/api/v1/auth/reset-password', [
            'email' => 'rider@bikeshop.local',
            'otp' => $capturedOtp,
            'password' => 'NewPass@1234',
        ])->assertOk()->assertJsonPath('success', true);

        // Token row removed after reset
        $this->assertDatabaseMissing('password_reset_tokens', ['email' => 'rider@bikeshop.local']);

        // Login with new password succeeds
        $this->postJson('/api/v1/auth/login', [
            'email' => 'rider@bikeshop.local',
            'password' => 'NewPass@1234',
        ])->assertOk()->assertJsonPath('data.user.email', 'rider@bikeshop.local');
    }

    public function test_expired_otp_is_rejected(): void
    {
        User::create([
            'name' => 'Expired OTP User',
            'email' => 'expired@bikeshop.local',
            'password' => 'OldPass@123',
            'role' => 'user',
            'is_active' => true,
        ]);

        DB::table('password_reset_tokens')->insert([
            'email' => 'expired@bikeshop.local',
            'token' => bcrypt('123456'),
            'created_at' => now()->subMinutes(20),
        ]);

        $this->postJson('/api/v1/auth/verify-reset-otp', [
            'email' => 'expired@bikeshop.local',
            'otp' => '123456',
        ])->assertStatus(422);
    }

    public function test_register_sends_verification_otp_and_verifies_email(): void
    {
        $capturedOtp = null;
        $mailMock = Mockery::mock(MailService::class);
        $mailMock->shouldReceive('sendVerificationEmail')
            ->once()
            ->withArgs(function (User $u, string $otp) use (&$capturedOtp): bool {
                $capturedOtp = $otp;

                return $u->email === 'newuser@bikeshop.local' && preg_match('/^\d{6}$/', $otp) === 1;
            })
            ->andReturn(true);

        $this->app->instance(MailService::class, $mailMock);

        $this->postJson('/api/v1/auth/register', [
            'name' => 'New Rider',
            'email' => 'newuser@bikeshop.local',
            'password' => 'Secret@1234',
        ])->assertCreated()->assertJsonPath('data.verification_mail_sent', true);

        $this->assertNotNull($capturedOtp);

        $this->postJson('/api/v1/auth/verify-email', [
            'email' => 'newuser@bikeshop.local',
            'otp' => $capturedOtp,
        ])->assertOk()->assertJsonPath('success', true);

        $this->assertNotNull(User::where('email', 'newuser@bikeshop.local')->first()->email_verified_at);
    }

    public function test_google_and_facebook_oauth_register_and_login_work(): void
    {
        foreach (['google', 'facebook'] as $provider) {
            $email = "social.{$provider}@bikeshop.local";

            $socialUser = Mockery::mock(SocialiteUser::class);
            $socialUser->shouldReceive('getId')->andReturn("{$provider}_id_999");
            $socialUser->shouldReceive('getEmail')->andReturn($email);
            $socialUser->shouldReceive('getName')->andReturn("User {$provider}");
            $socialUser->shouldReceive('getNickname')->andReturn("nick_{$provider}");
            $socialUser->shouldReceive('getAvatar')->andReturn('https://example.com/avatar.png');

            $driver = Mockery::mock();
            $driver->shouldReceive('stateless')->andReturnSelf();
            $driver->shouldReceive('user')->andReturn($socialUser);

            Socialite::shouldReceive('driver')->with($provider)->andReturn($driver);

            // First callback registers new user
            $res = $this->getJson("/api/v1/auth/{$provider}/callback")
                ->assertOk()
                ->assertJsonPath('data.is_new_user', true)
                ->assertJsonPath('data.provider', $provider)
                ->assertJsonPath('data.user.email', $email);

            $this->assertNotEmpty($res->json('data.token'));
            $this->assertTrue(
                SocialAccount::where('provider', $provider)
                    ->where('provider_id', "{$provider}_id_999")
                    ->exists()
            );

            // Second callback logs in existing user
            $this->getJson("/api/v1/auth/{$provider}/callback")
                ->assertOk()
                ->assertJsonPath('data.is_new_user', false);
        }
    }

    public function test_missing_oauth_credentials_redirects_with_clear_error(): void
    {
        config(['services.google.client_id' => '', 'services.google.client_secret' => '']);

        $this->get('/api/v1/auth/google')
            ->assertRedirect();

        $this->getJson('/api/v1/auth/google')
            ->assertStatus(503)
            ->assertJsonPath('success', false);
    }
}
