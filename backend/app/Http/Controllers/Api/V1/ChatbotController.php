<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use App\Models\ChatSession;
use App\Models\Product;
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

        $allProductIds = $session->messages
            ->flatMap(fn ($m) => is_array($m->suggested_product_ids) ? $m->suggested_product_ids : [])
            ->unique()
            ->values();

        $productMap = $allProductIds->isNotEmpty()
            ? Product::whereIn('id', $allProductIds)
                ->with(['images', 'variants' => fn ($q) => $q->where('is_active', true)])
                ->get()
                ->keyBy('id')
            : collect();

        $messages = $session->messages->map(function ($m) use ($productMap): array {
            $ids = is_array($m->suggested_product_ids) ? $m->suggested_product_ids : [];
            $suggested = collect($ids)
                ->map(function ($id) use ($productMap): ?array {
                    $product = $productMap->get($id);
                    if (! $product) {
                        return null;
                    }
                    $firstVariant = $product->variants->first();
                    $primaryImage = $product->images->firstWhere('is_primary', true) ?? $product->images->first();

                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'slug' => $product->slug,
                        'price' => $firstVariant ? $firstVariant->effective_price : 0,
                        'image_url' => $primaryImage?->image_url,
                        'url' => "/products/{$product->slug}",
                    ];
                })
                ->filter()
                ->values()
                ->all();

            return [
                'id' => $m->id,
                'sender' => $m->sender,
                'message' => $m->message,
                'suggested_products' => $suggested,
                'created_at' => $m->created_at,
            ];
        });

        return $this->success([
            'session_token' => $session->session_token,
            'messages' => $messages,
        ]);
    }
}
