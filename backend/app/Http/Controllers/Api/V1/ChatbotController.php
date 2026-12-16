<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\ChatSession;
use App\Services\ChatbotService;
use App\Traits\ApiResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ChatbotController extends Controller
{
    use ApiResponse;

    public function __construct(private readonly ChatbotService $chatbotService) {}

    public function message(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'session_token' => ['nullable', 'string', 'max:100'],
            'message' => ['required', 'string', 'max:1000'],
        ]);

        $result = $this->chatbotService->reply(
            $validated['message'],
            $validated['session_token'] ?? null,
            $request->user('sanctum')?->id
        );

        return $this->success($result);
    }

    public function history(string $sessionToken): JsonResponse
    {
        $session = ChatSession::where('session_token', $sessionToken)
            ->with(['messages' => fn ($q) => $q->orderBy('created_at')])
            ->first();

        if (! $session) {
            return $this->success([
                'session_token' => $sessionToken,
                'messages' => [],
            ]);
        }

        return $this->success([
            'session_token' => $session->session_token,
            'messages' => $session->messages,
        ]);
    }
}
