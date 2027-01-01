<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UserController extends Controller
{
    use ApiResponse;

    public function index(Request $request): JsonResponse
    {
        $limit = min(max((int) $request->integer('limit', 15), 1), 50);
        $query = User::query()
            ->withCount('orders')
            ->withSum(['orders as total_spent' => fn ($q) => $q->where('status', '!=', 'cancelled')], 'total_amount')
            ->latest();

        if ($search = trim((string) $request->query('search', ''))) {
            $query->where(function ($q) use ($search): void {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%");
            });
        }

        if ($role = $request->query('role')) {
            $query->where('role', $role);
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

    public function updateStatus(int $id, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'is_active' => ['required', 'boolean'],
        ]);

        $user = User::find($id);
        if (! $user) {
            return $this->error('Không tìm thấy người dùng.', 404);
        }

        if ($user->id === $request->user()->id && ! $validated['is_active']) {
            return $this->error('Không thể tự khóa tài khoản của chính mình.', 422);
        }

        $user->update(['is_active' => $validated['is_active']]);

        // BR-AUTH-02: Thu hồi toàn bộ token khi khóa tài khoản
        if (! $validated['is_active']) {
            $user->tokens()->delete();
        }

        return $this->success($user->fresh(), 'Cập nhật trạng thái tài khoản thành công.');
    }

    public function updateRole(int $id, Request $request): JsonResponse
    {
        $validated = $request->validate([
            'role' => ['required', 'in:user,admin'],
        ]);

        $user = User::find($id);
        if (! $user) {
            return $this->error('Không tìm thấy người dùng.', 404);
        }

        if ($user->id === $request->user()->id && $validated['role'] !== 'admin') {
            return $this->error('Không thể tự hạ quyền quản trị của chính mình.', 422);
        }

        $user->update(['role' => $validated['role']]);

        return $this->success($user->fresh(), 'Cập nhật vai trò thành công.');
    }
}
