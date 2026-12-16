<?php

namespace App\Http\Controllers\Api\V1\Admin;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    use ApiResponse;

    public function index(): JsonResponse
    {
        return $this->success(Faq::latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'question' => ['required', 'string', 'max:255'],
            'answer' => ['required', 'string'],
            'is_active' => ['boolean'],
        ]);

        $faq = Faq::create($validated);

        return $this->success($faq, 'Tạo FAQ thành công.', 201);
    }

    public function update(int $id, Request $request): JsonResponse
    {
        $faq = Faq::find($id);
        if (! $faq) {
            return $this->error('Không tìm thấy FAQ.', 404);
        }

        $validated = $request->validate([
            'question' => ['sometimes', 'required', 'string', 'max:255'],
            'answer' => ['sometimes', 'required', 'string'],
            'is_active' => ['boolean'],
        ]);

        $faq->update($validated);

        return $this->success($faq->fresh(), 'Cập nhật FAQ thành công.');
    }

    public function destroy(int $id): JsonResponse
    {
        $faq = Faq::find($id);
        if (! $faq) {
            return $this->error('Không tìm thấy FAQ.', 404);
        }

        $faq->delete();

        return $this->success(null, 'Xóa FAQ thành công.');
    }
}
