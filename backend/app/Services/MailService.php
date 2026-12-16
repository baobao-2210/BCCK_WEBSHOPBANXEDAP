<?php

namespace App\Services;

use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Throwable;

class MailService
{
    public function sendVerificationEmail(User $user, string $token): void
    {
        $frontendUrl = rtrim((string) config('app.frontend_url', env('FRONTEND_URL', 'http://localhost:5173')), '/');
        $verifyUrl = "{$frontendUrl}/verify-email?email=" . urlencode($user->email) . "&token={$token}";

        $body = "Xin chào {$user->name},\n\n"
            . "Cảm ơn bạn đã đăng ký tài khoản tại BikeShop (VeloZone).\n"
            . "Vui lòng xác thực email bằng liên kết sau (hoặc nhập mã: {$token}):\n{$verifyUrl}\n\n"
            . "Trân trọng,\nĐội ngũ BikeShop";

        $this->safeSend($user->email, 'Xác thực tài khoản BikeShop', $body);
    }

    public function sendPasswordResetEmail(User $user, string $token): void
    {
        $frontendUrl = rtrim((string) config('app.frontend_url', env('FRONTEND_URL', 'http://localhost:5173')), '/');
        $resetUrl = "{$frontendUrl}/reset-password?email=" . urlencode($user->email) . "&token={$token}";

        $body = "Xin chào {$user->name},\n\n"
            . "Bạn vừa yêu cầu đặt lại mật khẩu tài khoản BikeShop.\n"
            . "Liên kết đặt lại mật khẩu (hiệu lực 15 phút):\n{$resetUrl}\n\n"
            . "Mã xác nhận: {$token}\n\n"
            . "Nếu bạn không thực hiện yêu cầu này, vui lòng bỏ qua email này.";

        $this->safeSend($user->email, 'Đặt lại mật khẩu tài khoản BikeShop', $body);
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

    private function safeSend(string $to, string $subject, string $body): void
    {
        try {
            Mail::raw($body, function ($message) use ($to, $subject): void {
                $message->to($to)->subject($subject);
            });
        } catch (Throwable $e) {
            // BR-MAIL-02: Lỗi gửi mail không được làm gián đoạn luồng chính
            Log::warning('Mailtrap send failed', [
                'to' => $to,
                'subject' => $subject,
                'error' => $e->getMessage(),
            ]);
        }
    }
}

