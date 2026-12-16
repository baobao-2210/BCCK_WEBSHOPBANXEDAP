<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class ProfileController extends Controller
{
    use ApiResponse;

    public function show(Request $request): JsonResponse
    {
        return $this->success($request->user());
    }

    public function update(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:255'],
            'phone' => ['nullable', 'string', 'max:20'],
            'address' => ['nullable', 'string', 'max:255'],
            'avatar_url' => ['nullable', 'url', 'max:500'],
        ]);

        $user = $request->user();
        $user->update($validated);

        return $this->success($user->fresh(), 'Cập nhật hồ sơ thành công.');
    }

    public function updatePassword(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'current_password' => [$user->password ? 'required' : 'nullable', 'string'],
            'new_password' => ['required', 'string', 'min:8'],
        ]);

        if ($user->password && ! Hash::check($validated['current_password'] ?? '', $user->password)) {
            return $this->error('Mật khẩu hiện tại không chính xác.', 422);
        }

        $user->update(['password' => $validated['new_password']]);

        return $this->success(null, 'Đổi mật khẩu thành công.');
    }
}
