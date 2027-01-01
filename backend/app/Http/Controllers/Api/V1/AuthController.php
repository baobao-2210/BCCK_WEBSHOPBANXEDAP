<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\MailService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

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

        $verifyOtp = $this->generateOtp();
        Cache::put("verify_email:{$user->email}", Hash::make($verifyOtp), now()->addHours(24));
        $mailSent = $this->mailService->sendVerificationEmail($user, $verifyOtp);

        $token = $user->createToken('auth-token')->plainTextToken;

        return $this->success([
            'user' => $user,
            'token' => $token,
            'verification_mail_sent' => $mailSent,
        ], 'Đăng ký tài khoản thành công. Mã OTP xác thực đã được gửi tới email của bạn.', 201);
    }

    public function verifyEmail(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'otp' => ['required_without:token', 'nullable', 'string'],
            'token' => ['required_without:otp', 'nullable', 'string'],
        ]);

        $email = strtolower($validated['email']);
        $code = trim((string) ($validated['otp'] ?? $validated['token'] ?? ''));
        $user = User::where('email', $email)->first();

        if (! $user) {
            return $this->error('Không tìm thấy tài khoản.', 404);
        }

        if ($user->email_verified_at !== null) {
            return $this->success($user, 'Email đã được xác thực trước đó.');
        }

        $hashedToken = Cache::get("verify_email:{$email}");
        if (! $hashedToken || ! Hash::check($code, $hashedToken)) {
            return $this->error('Mã OTP xác thực không hợp lệ hoặc đã hết hạn.', 422);
        }

        $user->forceFill(['email_verified_at' => now()])->save();
        Cache::forget("verify_email:{$email}");

        return $this->success($user, 'Xác thực email thành công.');
    }

    public function resendVerification(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
        ]);

        $email = strtolower($validated['email']);
        $user = User::where('email', $email)->first();

        if (! $user) {
            return $this->success(null, 'Nếu email tồn tại, mã OTP xác thực mới đã được gửi.');
        }

        if ($user->email_verified_at !== null) {
            return $this->success($user, 'Email này đã được xác thực trước đó.');
        }

        $verifyOtp = $this->generateOtp();
        Cache::put("verify_email:{$email}", Hash::make($verifyOtp), now()->addHours(24));
        $this->mailService->sendVerificationEmail($user, $verifyOtp);

        return $this->success(null, 'Đã gửi lại mã OTP xác thực tới email của bạn.');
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
            return $this->success(
                ['otp_expires_in_minutes' => 15],
                'Nếu email tồn tại trong hệ thống, mã OTP 6 chữ số đặt lại mật khẩu đã được gửi về email của bạn.'
            );
        }

        $otp = $this->generateOtp();

        DB::table('password_reset_tokens')->updateOrInsert(
            ['email' => $email],
            [
                'token' => Hash::make($otp),
                'created_at' => now(),
            ]
        );

        $mailSent = $this->mailService->sendPasswordResetOtpEmail($user, $otp);

        return $this->success(
            [
                'otp_expires_in_minutes' => 15,
                'mail_sent' => $mailSent,
            ],
            'Mã OTP 6 chữ số đã được gửi về email (Mailtrap). Vui lòng kiểm tra hộp thư trong vòng 15 phút.'
        );
    }

    public function verifyResetOtp(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'otp' => ['required', 'string', 'size:6'],
        ]);

        $email = strtolower($validated['email']);
        $otp = trim($validated['otp']);
        $record = DB::table('password_reset_tokens')->where('email', $email)->first();

        if (! $record || ! Hash::check($otp, $record->token)) {
            return $this->error('Mã OTP không chính xác.', 422);
        }

        // BR-AUTH-04: OTP hiệu lực tối đa 15 phút
        if ($record->created_at && Carbon::parse($record->created_at)->addMinutes(15)->isPast()) {
            DB::table('password_reset_tokens')->where('email', $email)->delete();

            return $this->error('Mã OTP đã hết hạn (quá 15 phút). Vui lòng yêu cầu gửi lại mã mới.', 422);
        }

        return $this->success(['verified' => true], 'Xác thực mã OTP thành công. Bạn có thể đặt mật khẩu mới.');
    }

    public function resetPassword(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'email' => ['required', 'email'],
            'otp' => ['required_without:token', 'nullable', 'string'],
            'token' => ['required_without:otp', 'nullable', 'string'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $email = strtolower($validated['email']);
        $code = trim((string) ($validated['otp'] ?? $validated['token'] ?? ''));
        $record = DB::table('password_reset_tokens')->where('email', $email)->first();

        if (! $record || ! Hash::check($code, $record->token)) {
            return $this->error('Mã OTP đặt lại mật khẩu không hợp lệ.', 422);
        }

        // BR-AUTH-04: OTP hiệu lực tối đa 15 phút
        if ($record->created_at && Carbon::parse($record->created_at)->addMinutes(15)->isPast()) {
            DB::table('password_reset_tokens')->where('email', $email)->delete();

            return $this->error('Mã OTP đặt lại mật khẩu đã hết hạn (quá 15 phút).', 422);
        }

        $user = User::where('email', $email)->first();
        if (! $user) {
            return $this->error('Không tìm thấy người dùng.', 404);
        }

        $user->update(['password' => $validated['password']]);
        $user->tokens()->delete();
        DB::table('password_reset_tokens')->where('email', $email)->delete();

        return $this->success(null, 'Đặt lại mật khẩu thành công. Vui lòng đăng nhập bằng mật khẩu mới.');
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return $this->success(null, 'Đăng xuất thành công');
    }

    private function generateOtp(): string
    {
        return str_pad((string) random_int(0, 999999), 6, '0', STR_PAD_LEFT);
    }
}
