<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\SocialAccount;
use App\Models\User;
use App\Services\MailService;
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

    public function __construct(private readonly MailService $mailService) {}

    public function redirect(string $provider, Request $request): JsonResponse|RedirectResponse
    {
        $clientId = (string) config("services.{$provider}.client_id");
        $clientSecret = (string) config("services.{$provider}.client_secret");

        if ($clientId === '' || $clientSecret === '') {
            $envPrefix = strtoupper($provider);
            $msg = "Chưa cấu hình {$envPrefix}_CLIENT_ID và {$envPrefix}_CLIENT_SECRET trong backend/.env.";

            if ($request->expectsJson()) {
                return $this->error($msg, 503);
            }

            return $this->redirectFrontendError($provider, 'missing_config', $msg);
        }

        try {
            $driver = Socialite::driver($provider)->stateless();

            if ($provider === 'google') {
                $driver->scopes(['openid', 'profile', 'email'])
                    ->with(['prompt' => 'select_account']);
            } elseif ($provider === 'facebook') {
                $driver->scopes(['email']);
            }

            $url = $driver->redirect()->getTargetUrl();

            if ($request->expectsJson()) {
                return $this->success(['url' => $url]);
            }

            return redirect()->away($url);
        } catch (Throwable $e) {
            $msg = "Không thể khởi tạo đăng ký/đăng nhập {$provider}: {$e->getMessage()}";

            if ($request->expectsJson()) {
                return $this->error($msg, 500);
            }

            return $this->redirectFrontendError($provider, 'oauth_init_failed', $msg);
        }
    }

    public function callback(string $provider, Request $request): JsonResponse|RedirectResponse
    {
        if ($request->filled('error')) {
            $msg = 'Bạn đã hủy xác thực hoặc từ chối cấp quyền từ ' . ucfirst($provider) . '.';

            if ($request->expectsJson()) {
                return $this->error($msg, 400);
            }

            return $this->redirectFrontendError($provider, 'cancelled', $msg);
        }

        try {
            $socialUser = Socialite::driver($provider)->stateless()->user();
        } catch (Throwable $e) {
            $msg = "Xác thực {$provider} thất bại: {$e->getMessage()}";

            if ($request->expectsJson()) {
                return $this->error($msg, 401);
            }

            return $this->redirectFrontendError($provider, 'oauth_failed', $msg);
        }

        $email = $socialUser->getEmail() ? strtolower($socialUser->getEmail()) : null;
        if (! $email) {
            $msg = 'Tài khoản ' . ucfirst($provider) . ' không chia sẻ địa chỉ email. Vui lòng cấp quyền email và thử lại.';

            if ($request->expectsJson()) {
                return $this->error($msg, 422);
            }

            return $this->redirectFrontendError($provider, 'missing_email', $msg);
        }

        $isNewUser = false;

        $user = DB::transaction(function () use ($provider, $socialUser, $email, &$isNewUser): User {
            $socialAccount = SocialAccount::where('provider', $provider)
                ->where('provider_id', (string) $socialUser->getId())
                ->first();

            if ($socialAccount && $socialAccount->user) {
                return $socialAccount->user;
            }

            // BR-AUTH-03: Nếu email đã tồn tại thì liên kết cùng tài khoản
            $user = User::where('email', $email)->first();

            if (! $user) {
                $isNewUser = true;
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
            $msg = 'Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.';

            if ($request->expectsJson()) {
                return $this->error($msg, 403);
            }

            return $this->redirectFrontendError($provider, 'account_locked', $msg);
        }

        if ($isNewUser) {
            $this->mailService->sendWelcomeSocialEmail($user, $provider);
        }

        $token = $user->createToken("oauth-{$provider}")->plainTextToken;

        $needsSetup = $user->password === null;

        if ($request->expectsJson()) {
            return $this->success([
                'user' => $user,
                'token' => $token,
                'is_new_user' => $isNewUser,
                'needs_setup' => $needsSetup,
                'provider' => $provider,
            ], $isNewUser ? 'Đăng ký mạng xã hội thành công.' : 'Đăng nhập mạng xã hội thành công.');
        }

        $frontendUrl = rtrim((string) env('FRONTEND_URL', 'http://localhost:5173'), '/');
        $query = http_build_query([
            'token' => $token,
            'provider' => $provider,
            'is_new' => $isNewUser ? '1' : '0',
            'needs_setup' => $needsSetup ? '1' : '0',
        ]);

        return redirect()->away("{$frontendUrl}/oauth/callback?{$query}");
    }

    private function redirectFrontendError(string $provider, string $code, string $message): RedirectResponse
    {
        $frontendUrl = rtrim((string) env('FRONTEND_URL', 'http://localhost:5173'), '/');
        $query = http_build_query([
            'error' => $code,
            'provider' => $provider,
            'message' => $message,
        ]);

        return redirect()->away("{$frontendUrl}/oauth/callback?{$query}");
    }
}
