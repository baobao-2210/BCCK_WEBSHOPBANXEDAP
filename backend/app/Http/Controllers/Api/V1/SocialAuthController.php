<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\SocialAccount;
use App\Models\User;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Laravel\Socialite\Facades\Socialite;
use Throwable;

class SocialAuthController extends Controller
{
    use ApiResponse;

    public function redirect(string $provider, Request $request): JsonResponse|RedirectResponse
    {
        try {
            $url = Socialite::driver($provider)->stateless()->redirect()->getTargetUrl();

            if ($request->expectsJson()) {
                return $this->success(['url' => $url]);
            }

            return redirect()->away($url);
        } catch (Throwable $e) {
            return $this->error("Không thể khởi tạo đăng nhập {$provider}: {$e->getMessage()}", 500);
        }
    }

    public function callback(string $provider, Request $request): JsonResponse|RedirectResponse
    {
        try {
            $socialUser = Socialite::driver($provider)->stateless()->user();
        } catch (Throwable $e) {
            return $this->error("Xác thực {$provider} thất bại: {$e->getMessage()}", 401);
        }

        $email = $socialUser->getEmail() ? strtolower($socialUser->getEmail()) : null;
        if (! $email) {
            return $this->error("Tài khoản {$provider} không cung cấp email.", 422);
        }

        $user = DB::transaction(function () use ($provider, $socialUser, $email): User {
            $socialAccount = SocialAccount::where('provider', $provider)
                ->where('provider_id', (string) $socialUser->getId())
                ->first();

            if ($socialAccount) {
                return $socialAccount->user;
            }

            // BR-AUTH-03: Nếu email đã tồn tại thì liên kết cùng tài khoản
            $user = User::where('email', $email)->first();

            if (! $user) {
                $user = User::create([
                    'name' => $socialUser->getName() ?: $socialUser->getNickname() ?: 'Khách hàng BikeShop',
                    'email' => $email,
                    'avatar_url' => $socialUser->getAvatar(),
                    'role' => 'user',
                    'is_active' => true,
                    'email_verified_at' => now(),
                ]);
            } elseif (! $user->email_verified_at) {
                $user->forceFill(['email_verified_at' => now()])->save();
            }

            SocialAccount::updateOrCreate(
                [
                    'provider' => $provider,
                    'provider_id' => (string) $socialUser->getId(),
                ],
                ['user_id' => $user->id]
            );

            return $user;
        });

        if (! $user->is_active) {
            return $this->error('Tài khoản đã bị khóa.', 403);
        }

        $token = $user->createToken("oauth-{$provider}")->plainTextToken;

        if ($request->expectsJson()) {
            return $this->success([
                'user' => $user,
                'token' => $token,
            ], 'Đăng nhập mạng xã hội thành công.');
        }

        $frontendUrl = rtrim((string) env('FRONTEND_URL', 'http://localhost:5173'), '/');

        return redirect()->away("{$frontendUrl}/oauth/callback?token=" . urlencode($token));
    }
}
