<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\ProductVariant;
use App\Services\MailService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    use ApiResponse;

    private const ALLOWED_TRANSITIONS = [
        'pending' => ['confirmed', 'cancelled'],
        'confirmed' => ['shipping', 'cancelled'],
        'shipping' => ['completed'],
        'completed' => [],
        'cancelled' => [],
    ];

    public function __construct(private readonly MailService $mailService) {}

    public function index(Request $request): JsonResponse
    {
        $limit = min(max((int) $request->integer('limit', 15), 1), 50);
        $query = Order::query()
            ->with(['user:id,name,email', 'items', 'payments'])
            ->latest();

        if ($status = $request->query('status')) {
            $query->where('status', $status);
        }

        if ($paymentStatus = $request->query('payment_status')) {
            $query->where('payment_status', $paymentStatus);
        }

        if ($from = $request->query('from_date')) {
            $query->whereDate('created_at', '>=', $from);
        }

        if ($to = $request->query('to_date')) {
            $query->whereDate('created_at', '<=', $to);
        }

        $paginator = $query->paginate($limit);

        return $this->success(
            $paginator->items(),
            'Thành công',
            200,
            [
                'page' => $paginator->currentPage(),
                'limit' => $paginator->perPage(),
                'total' => $paginator->total(),
            ]
        );
    }

    public function show(int $id): JsonResponse
    {
        $order = Order::with(['user:id,name,email,phone', 'items.variant.product.images', 'payments'])->find($id);
        if (! $order) {
            return $this->error('Không tìm thấy đơn hàng.', 404);
        }

        return $this->success($order);
    }

    public function updateStatus(int $id, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,confirmed,shipping,completed,cancelled'],
        ]);

        $order = Order::with('items')->find($id);
        if (! $order) {
            return $this->error('Không tìm thấy đơn hàng.', 404);
        }

        $nextStatus = $validated['status'];
        $allowed = self::ALLOWED_TRANSITIONS[$order->status] ?? [];

        // BR-ORD-02: Kiểm tra chuyển trạng thái hợp lệ
        if (! in_array($nextStatus, $allowed, true)) {
            return $this->error("Không thể chuyển trạng thái từ [{$order->status}] sang [{$nextStatus}].", 422);
        }

        DB::transaction(function () use ($order, $nextStatus): void {
            if ($nextStatus === 'cancelled' && ($order->payment_method === 'cod' || $order->payment_status === 'paid')) {
                foreach ($order->items as $item) {
                    if ($item->variant_id) {
                        ProductVariant::where('id', $item->variant_id)->increment('stock', $item->quantity);
                    }
                }
            }

            $updates = ['status' => $nextStatus];
            if ($nextStatus === 'completed' && $order->payment_method === 'cod') {
                $updates['payment_status'] = 'paid';
            }

            $order->update($updates);
        });

        $updatedOrder = $order->fresh(['user', 'items']);
        $this->mailService->sendOrderStatusUpdated($updatedOrder);

        return $this->success($updatedOrder, 'Cập nhật trạng thái đơn hàng thành công.');
    }
}
