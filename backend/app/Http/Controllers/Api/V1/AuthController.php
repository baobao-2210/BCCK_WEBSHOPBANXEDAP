<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\MailService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AuthController extends Controller
{
    use ApiResponse;

    public function __construct(private readonly MailService $mailService) {}

    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8'],
            'phone' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:255'],
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => strtolower($validated['email']),
            'password' => $validated['password'],
            'phone' => $validated['phone'] ?? null,
            'address' => $validated['address'] ?? null,
            'role' => 'user',
            'is_active' => true,
        ]);

        $verifyToken = Str::random(40);
        Cache::put("verify_email:{$user->email}", Hash::make($verifyToken), now()->addHours(24));
        $this->mailService->sendVerificationEmail($user, $verifyToken);

        $token = $user->createToken('auth-token')->plainTextToken;

        return $this->success([
            'user' => $user,
            'token' => $token,
        ], 'Đăng ký tài khoản thành công. Vui lòng kiểm tra email để xác thực.', 201);
    }

    public function verifyEmail(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'token' => ['required', 'string'],
        ]);

        $email = strtolower($validated['email']);
        $user = User::where('email', $email)->first();

        if (! $user) {
            return $this->error('Không tìm thấy tài khoản.', 404);
        }

        if ($user->email_verified_at !== null) {
            return $this->success($user, 'Email đã được xác thực trước đó.');
        }

        $hashedToken = Cache::get("verify_email:{$email}");
        if (! $hashedToken || ! Hash::check($validated['token'], $hashedToken)) {
            return $this->error('Mã xác thực không hợp lệ hoặc đã hết hạn.', 422);
        }

        $user->forceFill(['email_verified_at' => now()])->save();
        Cache::forget("verify_email:{$email}");

        return $this->success($user, 'Xác thực email thành công.');
    }

    public function login(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        $user = User::where('email', strtolower($validated['email']))->first();

        if (! $user || ! $user->password || ! Hash::check($validated['password'], $user->password)) {
            return $this->error('Email hoặc mật khẩu không chính xác.', 401);
        }

        if (! $user->is_active) {
            return $this->error('Tài khoản đã bị khóa. Vui lòng liên hệ quản trị viên.', 403);
        }

        $token = $user->createToken('auth-token')->plainTextToken;

        return $this->success([
            'user' => $user,
            'token' => $token,
        ], 'Đăng nhập thành công.');
    }

    public function forgotPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        $email = strtolower($validated['email']);
        $user = User::where('email', $email)->first();

        if (! $user) {
            return $this->success(null, 'Nếu email tồn tại trong hệ thống, liên kết đặt lại mật khẩu đã được gửi.');
        }

        $rawToken = Str::random(40);

        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $email],
            [
                'token' => Hash::make($rawToken),
                'created_at' => now(),
            ]
        );

        $this->mailService->sendPasswordResetEmail($user, $rawToken);

        return $this->success(null, 'Nếu email tồn tại trong hệ thống, liên kết đặt lại mật khẩu đã được gửi.');
    }

    public function resetPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'token' => ['required', 'string'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $email = strtolower($validated['email']);
        $record = DB::table('password_reset_tokens')->where('email', $email)->first();

        if (! $record || ! Hash::check($validated['token'], $record->token)) {
            return $this->error('Token đặt lại mật khẩu không hợp lệ.', 422);
        }

        // BR-AUTH-04: Token hiệu lực tối đa 15 phút
        if ($record->created_at && now()->diffInMinutes($record->created_at) > 15) {
            DB::table('password_reset_tokens')->where('email', $email)->delete();

            return $this->error('Token đặt lại mật khẩu đã hết hạn.', 422);
        }

        $user = User::where('email', $email)->first();
        if (! $user) {
            return $this->error('Không tìm thấy người dùng.', 404);
        }

        $user->update(['password' => $validated['password']]);
        $user->tokens()->delete();
        DB::table('password_reset_tokens')->where('email', $email)->delete();

        return $this->success(null, 'Đặt lại mật khẩu thành công.');
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return $this->success(null, 'Đăng xuất thành công');
    }
}
