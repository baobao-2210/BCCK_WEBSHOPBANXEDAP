<?php

namespace App\Services;

use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class MailService
{
    public function sendVerificationEmail(User $user, string $otp): bool
    {
        $frontendUrl = $this->frontendUrl();
        $verifyUrl = "{$frontendUrl}/verify-email?email=" . urlencode($user->email) . "&token=" . urlencode($otp);

        $html = $this->wrapEmailHtml(
            'Xác thực email tài khoản',
            "Xin chào <strong>" . e($user->name) . "</strong>,",
            'Cảm ơn bạn đã đăng ký tài khoản tại <strong>BikeShop (VeloZone)</strong>. Vui lòng nhập mã OTP bên dưới (hoặc bấm nút xác thực) để kích hoạt tài khoản của bạn.',
            $otp,
            'Mã xác thực có hiệu lực trong 24 giờ.',
            'Xác thực email ngay',
            $verifyUrl
        );

        return $this->safeSendHtml($user->email, "[BikeShop] Mã OTP xác thực email: {$otp}", $html);
    }

    public function sendWelcomeSocialEmail(User $user, string $provider): bool
    {
        $providerLabel = ucfirst($provider);
        $frontendUrl = $this->frontendUrl();

        $html = $this->wrapEmailHtml(
            "Chào mừng gia nhập BikeShop qua {$providerLabel}",
            "Xin chào <strong>" . e($user->name) . "</strong>,",
            "Tài khoản của bạn đã được đăng ký thành công thông qua <strong>{$providerLabel}</strong> và đã được xác thực tự động. Bạn có thể mua sắm, lưu giỏ hàng và theo dõi đơn hàng ngay bây giờ.",
            null,
            'Nếu bạn không thực hiện đăng ký này, vui lòng liên hệ đội ngũ hỗ trợ BikeShop.',
            'Khám phá xe đạp ngay',
            "{$frontendUrl}/products"
        );

        return $this->safeSendHtml($user->email, "[BikeShop] Đăng ký thành công bằng {$providerLabel}", $html);
    }

    public function sendPasswordResetOtpEmail(User $user, string $otp): bool
    {
        $frontendUrl = $this->frontendUrl();
        $resetUrl = "{$frontendUrl}/reset-password?email=" . urlencode($user->email) . "&otp=" . urlencode($otp);

        $html = $this->wrapEmailHtml(
            'Mã OTP đặt lại mật khẩu',
            "Xin chào <strong>" . e($user->name) . "</strong>,",
            'Chúng tôi nhận được yêu cầu đặt lại mật khẩu cho tài khoản BikeShop của bạn. Hãy nhập mã OTP 6 chữ số dưới đây trên trang <strong>Quên mật khẩu</strong> để tạo mật khẩu mới:',
            $otp,
            'Mã OTP có hiệu lực tối đa 15 phút và chỉ sử dụng 1 lần. Không chia sẻ mã này cho bất kỳ ai.',
            'Đặt lại mật khẩu ngay',
            $resetUrl
        );

        return $this->safeSendHtml($user->email, "[BikeShop] Mã OTP đặt lại mật khẩu: {$otp}", $html);
    }

    public function sendPasswordResetEmail(User $user, string $token): bool
    {
        return $this->sendPasswordResetOtpEmail($user, $token);
    }

    public function sendOrderConfirmation(Order $order): void
    {
        $order->loadMissing('user', 'items');
        $email = $order->user?->email;
        if (! $email) {
            return;
        }

        $lines = $order->items->map(
            fn ($item) => "- {$item->product_name} ({$item->variant_info}) x{$item->quantity}: " . number_format((float) $item->total_price) . 'đ'
        )->implode("\n");

        $body = "Xin chào {$order->receiver_name},\n\n"
            . "Đơn hàng {$order->order_code} của bạn đã được ghi nhận thành công.\n"
            . "Phương thức thanh toán: {$order->payment_method} ({$order->payment_status})\n"
            . "Trạng thái đơn hàng: {$order->status}\n\n"
            . "Chi tiết sản phẩm:\n{$lines}\n\n"
            . 'Tổng thanh toán: ' . number_format((float) $order->total_amount) . "đ\n"
            . "Địa chỉ giao hàng: {$order->shipping_address}\n\n"
            . "Cảm ơn bạn đã mua sắm tại BikeShop!";

        $this->safeSend($email, "Xác nhận đơn hàng {$order->order_code}", $body);
    }

    public function sendOrderStatusUpdated(Order $order): void
    {
        $order->loadMissing('user');
        $email = $order->user?->email;
        if (! $email) {
            return;
        }

        $body = "Xin chào {$order->receiver_name},\n\n"
            . "Đơn hàng {$order->order_code} của bạn vừa được cập nhật trạng thái mới: {$order->status}.\n"
            . "Trạng thái thanh toán: {$order->payment_status}.\n\n"
            . "Cảm ơn bạn đã đồng hành cùng BikeShop!";

        $this->safeSend($email, "Cập nhật đơn hàng {$order->order_code}", $body);
    }

    private function frontendUrl(): string
    {
        return rtrim((string) config('app.frontend_url', env('FRONTEND_URL', 'http://localhost:5173')), '/');
    }

    private function wrapEmailHtml(
        string $title,
        string $greetingHtml,
        string $introHtml,
        ?string $otp,
        string $note,
        ?string $ctaLabel = null,
        ?string $ctaUrl = null
    ): string {
        $otpBlock = $otp !== null
            ? '<div style="margin:24px 0;padding:18px 24px;background:#111214;border-radius:12px;text-align:center;">'
                . '<div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9CA3AF;margin-bottom:8px;">MÃ OTP CỦA BẠN</div>'
                . '<div style="font-family:Consolas,Monaco,monospace;font-size:32px;font-weight:700;letter-spacing:10px;color:#D9F95F;">' . e($otp) . '</div>'
                . '</div>'
            : '';

        $ctaBlock = ($ctaLabel && $ctaUrl)
            ? '<div style="margin:24px 0;text-align:center;">'
                . '<a href="' . e($ctaUrl) . '" style="display:inline-block;padding:12px 26px;background:#111214;color:#ffffff;text-decoration:none;border-radius:8px;font-size:13px;font-weight:600;">' . e($ctaLabel) . '</a>'
                . '</div>'
            : '';

        return '<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"></head>'
            . '<body style="margin:0;padding:24px;background:#F4F6F9;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;color:#111214;">'
            . '<div style="max-width:520px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #E5E7EB;">'
            . '<div style="background:#111214;padding:20px 28px;color:#ffffff;">'
            . '<span style="font-weight:700;letter-spacing:1px;font-size:15px;">VELOZONE</span>'
            . '<span style="margin-left:8px;background:#D9F95F;color:#111214;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:700;">BIKESHOP</span>'
            . '</div>'
            . '<div style="padding:28px;">'
            . '<h1 style="margin:0 0 12px;font-size:20px;color:#111214;">' . e($title) . '</h1>'
            . '<p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:#374151;">' . $greetingHtml . '</p>'
            . '<p style="margin:0;font-size:14px;line-height:1.6;color:#4B5563;">' . $introHtml . '</p>'
            . $otpBlock
            . $ctaBlock
            . '<p style="margin:18px 0 0;font-size:12px;line-height:1.6;color:#6B7280;">' . e($note) . '</p>'
            . '</div>'
            . '<div style="padding:14px 28px;background:#F9FAFB;border-top:1px solid #F3F4F6;font-size:11px;color:#9CA3AF;">'
            . '© BikeShop / VeloZone · Email tự động từ hệ thống (Mailtrap SMTP).'
            . '</div></div></body></html>';
    }

    private function safeSendHtml(string $to, string $subject, string $html): bool
    {
        try {
            Mail::html($html, function ($message) use ($to, $subject): void {
                $message->to($to)->subject($subject);
            });

            return true;
        } catch (Throwable $e) {
            // BR-MAIL-02: Lỗi gửi mail không được làm gián đoạn luồng chính
            Log::warning('Mailtrap HTML send failed', [
                'to' => $to,
                'subject' => $subject,
                'error' => $e->getMessage(),
            ]);

            return false;
        }
    }

    private function safeSend(string $to, string $subject, string $body): bool
    {
        try {
            Mail::raw($body, function ($message) use ($to, $subject): void {
                $message->to($to)->subject($subject);
            });

            return true;
        } catch (Throwable $e) {
            // BR-MAIL-02: Lỗi gửi mail không được làm gián đoạn luồng chính
            Log::warning('Mailtrap send failed', [
                'to' => $to,
                'subject' => $subject,
                'error' => $e->getMessage(),
            ]);

            return false;
        }
    }
}
