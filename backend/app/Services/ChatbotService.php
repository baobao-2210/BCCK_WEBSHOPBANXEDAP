<?php

namespace App\Services;

class ChatbotService
{
    // TODO (AI): Implement FAQ matching, product search recommendation (BR-BOT-02), and optional LLM integration
    public function reply(string $message, ?string $sessionToken = null): array
    {
        return [
            'reply' => 'Xin chào! Chức năng Chatbot tư vấn đang được đội ngũ AI hoàn thiện.',
            'suggested_products' => [],
        ];
    }
}
