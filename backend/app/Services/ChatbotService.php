<?php

namespace App\Services;

use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Faq;
use App\Models\Product;
use Illuminate\Support\Str;

class ChatbotService
{
    public function reply(string $message, ?string $sessionToken = null, ?int $userId = null): array
    {
        $token = $sessionToken ?: (string) Str::uuid();
        $session = ChatSession::firstOrCreate(
            ['session_token' => $token],
            ['user_id' => $userId]
        );

        ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender' => 'user',
            'message' => $message,
        ]);

        $normalized = mb_strtolower(trim($message));
        $suggestedProducts = $this->findMatchingProducts($normalized);
        $faqAnswer = $this->findMatchingFaq($normalized);

        if ($faqAnswer !== null) {
            $replyText = $faqAnswer;
        } elseif ($suggestedProducts !== []) {
            $names = collect($suggestedProducts)->pluck('name')->implode(', ');
            $replyText = "Dựa trên nhu cầu của bạn, BikeShop gợi ý các mẫu xe đang còn hàng sau: {$names}. Bạn có thể bấm trực tiếp vào từng sản phẩm để xem thông số chi tiết!";
        } elseif (Str::contains($normalized, ['xin chào', 'hello', 'hi', 'chào', 'tư vấn'])) {
            $replyText = 'Xin chào! Tôi là trợ lý ảo BikeShop. Bạn đang tìm xe đạp địa hình, xe đua, xe đạp phố hay xe trẻ em? Hãy cho tôi biết ngân sách hoặc chiều cao của bạn nhé!';
        } else {
            $replyText = 'Cảm ơn bạn đã nhắn tin! Tôi có thể tư vấn chọn xe đạp theo loại xe, tầm giá, chiều cao hoặc giải đáp chính sách bảo hành, vận chuyển và thanh toán Stripe của BikeShop.';
        }

        $suggestedIds = collect($suggestedProducts)->pluck('id')->values()->all();

        ChatMessage::create([
            'chat_session_id' => $session->id,
            'sender' => 'bot',
            'message' => $replyText,
            'suggested_product_ids' => $suggestedIds,
        ]);

        return [
            'session_token' => $session->session_token,
            'reply' => $replyText,
            'suggested_products' => $suggestedProducts,
        ];
    }

    private function findMatchingFaq(string $normalized): ?string
    {
        $faqs = Faq::where('is_active', true)->get();

        foreach ($faqs as $faq) {
            $question = mb_strtolower($faq->question);
            $keywords = array_filter(explode(' ', preg_replace('/[^\p{L}\p{N}\s]/u', '', $question)));
            $hits = 0;

            foreach ($keywords as $word) {
                if (mb_strlen($word) >= 3 && str_contains($normalized, $word)) {
                    $hits++;
                }
            }

            if ($hits >= 2) {
                return $faq->answer;
            }
        }

        return null;
    }

    private function findMatchingProducts(string $normalized): array
    {
        $query = Product::query()
            ->where('is_active', true)
            ->whereHas('variants', fn ($q) => $q->where('is_active', true)->where('stock', '>', 0))
            ->with(['category:id,name,slug', 'brand:id,name,slug', 'images', 'variants' => fn ($q) => $q->where('is_active', true)->where('stock', '>', 0)]);

        $matched = false;

        if (Str::contains($normalized, ['địa hình', 'mtb', 'núi', 'talon', 'marlin'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', 'xe-dap-dia-hinh'));
            $matched = true;
        } elseif (Str::contains($normalized, ['đua', 'road', 'tốc độ', 'domane', 'allez'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', 'xe-dap-dua'));
            $matched = true;
        } elseif (Str::contains($normalized, ['phố', 'city', 'đi làm', 'đi học', 'escape', 'free'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', 'xe-dap-pho'));
            $matched = true;
        } elseif (Str::contains($normalized, ['trẻ em', 'bé', 'junior', 'kids'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', 'xe-dap-tre-em'));
            $matched = true;
        } elseif (Str::contains($normalized, ['gấp', 'gập', 'folding', 'compact'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', 'xe-dap-gap'));
            $matched = true;
        } elseif (Str::contains($normalized, ['phụ kiện', 'linh kiện', 'groupset', 'deore', 'shimano'])) {
            $query->whereHas('category', fn ($q) => $q->where('slug', 'phu-kien-xe-dap'));
            $matched = true;
        }

        foreach (['giant', 'trek', 'specialized', 'trinx', 'cannondale', 'shimano'] as $brand) {
            if (str_contains($normalized, $brand)) {
                $query->whereHas('brand', fn ($q) => $q->where('slug', $brand));
                $matched = true;
                break;
            }
        }

        if (preg_match('/dưới\s*(\d+)\s*(triệu|tr)/u', $normalized, $matches)) {
            $maxPrice = ((int) $matches[1]) * 1000000;
            $query->whereHas('variants', fn ($q) => $q->where('is_active', true)->where('stock', '>', 0)->whereRaw('COALESCE(NULLIF(sale_price, 0), price) <= ?', [$maxPrice]));
            $matched = true;
        }

        if (! $matched) {
            return [];
        }

        return $query->take(3)->get()->map(function (Product $product): array {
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
        })->all();
    }
}
