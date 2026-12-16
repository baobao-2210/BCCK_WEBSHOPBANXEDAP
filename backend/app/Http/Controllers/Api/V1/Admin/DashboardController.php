<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\ProductVariant;
use App\Models\User;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        $totalRevenue = (float) Order::where(function ($q): void {
            $q->where('payment_status', 'paid')->orWhere('status', 'completed');
        })->where('status', '!=', 'cancelled')->sum('total_amount');

        $ordersByStatus = Order::select('status', DB::raw('COUNT(*) as count'))
            ->groupBy('status')
            ->pluck('count', 'status');

        $totalOrders = Order::count();
        $totalUsers = User::where('role', 'user')->count();

        $topProducts = OrderItem::select('product_name', DB::raw('SUM(quantity) as total_sold'), DB::raw('SUM(total_price) as revenue'))
            ->groupBy('product_name')
            ->orderByDesc('total_sold')
            ->limit(5)
            ->get();

        $lowStockVariants = ProductVariant::with('product:id,name,slug')
            ->where('stock', '<=', 5)
            ->orderBy('stock')
            ->limit(10)
            ->get();

        return $this->success([
            'total_revenue' => $totalRevenue,
            'total_orders' => $totalOrders,
            'total_users' => $totalUsers,
            'orders_by_status' => $ordersByStatus,
            'top_products' => $topProducts,
            'low_stock_variants' => $lowStockVariants,
        ]);
    }
}
