<?php

namespace Database\Seeders;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\ChatMessage;
use App\Models\ChatSession;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;

class OrderAndReviewSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::whereIn('email', [
            'customer@bikeshop.local',
            'tranminh@bikeshop.local',
            'lehoang@bikeshop.local',
            'phamthao@bikeshop.local',
            'vuduc@bikeshop.local',
        ])->get()->keyBy('email');

        if ($users->isEmpty()) {
            return;
        }

        $variants = ProductVariant::with('product')->get()->keyBy('sku');
        $products = Product::all()->keyBy('slug');

        // ---------------------------------------------------------------------
        // 1. Seed 5 Carts & 7 Cart Items
        // ---------------------------------------------------------------------
        $cartSeeds = [
            'customer@bikeshop.local' => [
                ['sku' => 'GIANT-TL2-BLK-M', 'quantity' => 1],
                ['sku' => 'SHM-M5100-11S', 'quantity' => 1],
            ],
            'tranminh@bikeshop.local' => [
                ['sku' => 'TREK-MR6-GRN-M', 'quantity' => 1],
                ['sku' => 'TRINX-FR2-BLK-M', 'quantity' => 1],
            ],
            'lehoang@bikeshop.local' => [
                ['sku' => 'SPEC-ALZ-WHT-52', 'quantity' => 1],
            ],
            'phamthao@bikeshop.local' => [
                ['sku' => 'CAN-FOLD20-SLV', 'quantity' => 1],
            ],
            'vuduc@bikeshop.local' => [
                ['sku' => 'GIANT-XTC20-ORG', 'quantity' => 1],
            ],
        ];

        foreach ($cartSeeds as $email => $items) {
            $user = $users->get($email);
            if (! $user) {
                continue;
            }
            $cart = Cart::firstOrCreate(['user_id' => $user->id]);
            foreach ($items as $row) {
                $variant = $variants->get($row['sku']);
                if ($variant) {
                    CartItem::updateOrCreate(
                        ['cart_id' => $cart->id, 'variant_id' => $variant->id],
                        ['quantity' => $row['quantity']]
                    );
                }
            }
        }

        // ---------------------------------------------------------------------
        // 2. Seed 8 Orders, 10 Order Items & 6 Payments
        // ---------------------------------------------------------------------
        $orderSeeds = [
            [
                'order_code' => 'VZ-20261201-0001',
                'email' => 'customer@bikeshop.local',
                'address' => '245 Hai Bà Trưng, Quận 3, TP. Hồ Chí Minh',
                'note' => 'Giao giờ hành chính',
                'payment_method' => 'stripe',
                'payment_status' => 'paid',
                'status' => 'completed',
                'items' => [
                    ['sku' => 'GIANT-TL2-BLK-M', 'quantity' => 1],
                    ['sku' => 'SHM-M5100-11S', 'quantity' => 1],
                ],
                'payment' => ['session_id' => 'cs_test_seed_0001', 'transaction_id' => 'pi_test_seed_0001', 'status' => 'succeeded'],
            ],
            [
                'order_code' => 'VZ-20261205-0002',
                'email' => 'tranminh@bikeshop.local',
                'address' => '88 Phan Xích Long, Phú Nhuận, TP. Hồ Chí Minh',
                'note' => 'Lắp ráp sẵn giúp mình',
                'payment_method' => 'stripe',
                'payment_status' => 'paid',
                'status' => 'completed',
                'items' => [
                    ['sku' => 'TREK-DM2-RED-52', 'quantity' => 1],
                ],
                'payment' => ['session_id' => 'cs_test_seed_0002', 'transaction_id' => 'pi_test_seed_0002', 'status' => 'succeeded'],
            ],
            [
                'order_code' => 'VZ-20261208-0003',
                'email' => 'lehoang@bikeshop.local',
                'address' => '12 Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh',
                'note' => null,
                'payment_method' => 'cod',
                'payment_status' => 'paid',
                'status' => 'completed',
                'items' => [
                    ['sku' => 'TREK-MR6-GRN-M', 'quantity' => 1],
                    ['sku' => 'TRINX-JR16-PNK', 'quantity' => 1],
                ],
                'payment' => null,
            ],
            [
                'order_code' => 'VZ-20261212-0004',
                'email' => 'phamthao@bikeshop.local',
                'address' => '76 Xuân Thủy, TP. Thủ Đức, TP. Hồ Chí Minh',
                'note' => 'Gọi trước 30 phút',
                'payment_method' => 'stripe',
                'payment_status' => 'paid',
                'status' => 'completed',
                'items' => [
                    ['sku' => 'GIANT-ESC2-GRY-M', 'quantity' => 1],
                ],
                'payment' => ['session_id' => 'cs_test_seed_0004', 'transaction_id' => 'pi_test_seed_0004', 'status' => 'succeeded'],
            ],
            [
                'order_code' => 'VZ-20261216-0005',
                'email' => 'vuduc@bikeshop.local',
                'address' => '102 Hoàng Hoa Thám, Ba Đình, Hà Nội',
                'note' => 'Đóng thùng kỹ giúp mình',
                'payment_method' => 'stripe',
                'payment_status' => 'paid',
                'status' => 'shipping',
                'items' => [
                    ['sku' => 'SPEC-ALZ-WHT-52', 'quantity' => 1],
                ],
                'payment' => ['session_id' => 'cs_test_seed_0005', 'transaction_id' => 'pi_test_seed_0005', 'status' => 'succeeded'],
            ],
            [
                'order_code' => 'VZ-20261220-0006',
                'email' => 'customer@bikeshop.local',
                'address' => '245 Hai Bà Trưng, Quận 3, TP. Hồ Chí Minh',
                'note' => null,
                'payment_method' => 'cod',
                'payment_status' => 'unpaid',
                'status' => 'confirmed',
                'items' => [
                    ['sku' => 'CAN-FOLD20-SLV', 'quantity' => 1],
                ],
                'payment' => null,
            ],
            [
                'order_code' => 'VZ-20261224-0007',
                'email' => 'tranminh@bikeshop.local',
                'address' => '88 Phan Xích Long, Phú Nhuận, TP. Hồ Chí Minh',
                'note' => 'Đơn dưới 5 triệu có phí ship 50k',
                'payment_method' => 'stripe',
                'payment_status' => 'unpaid',
                'status' => 'pending',
                'items' => [
                    ['sku' => 'SHM-M5100-11S', 'quantity' => 1],
                ],
                'payment' => ['session_id' => 'cs_test_seed_0007', 'transaction_id' => null, 'status' => 'pending'],
            ],
            [
                'order_code' => 'VZ-20261228-0008',
                'email' => 'phamthao@bikeshop.local',
                'address' => '76 Xuân Thủy, TP. Thủ Đức, TP. Hồ Chí Minh',
                'note' => 'Khách đổi mẫu khác',
                'payment_method' => 'stripe',
                'payment_status' => 'failed',
                'status' => 'cancelled',
                'items' => [
                    ['sku' => 'TRINX-FR2-BLK-M', 'quantity' => 1],
                ],
                'payment' => ['session_id' => 'cs_test_seed_0008', 'transaction_id' => null, 'status' => 'failed'],
            ],
        ];

        foreach ($orderSeeds as $oData) {
            $user = $users->get($oData['email']);
            if (! $user) {
                continue;
            }

            $subtotal = 0;
            $resolvedItems = [];
            foreach ($oData['items'] as $it) {
                $variant = $variants->get($it['sku']);
                if (! $variant) {
                    continue;
                }
                $unitPrice = $variant->effective_price;
                $lineTotal = $unitPrice * $it['quantity'];
                $subtotal += $lineTotal;
                $resolvedItems[] = [
                    'variant' => $variant,
                    'quantity' => $it['quantity'],
                    'unit_price' => $unitPrice,
                    'total_price' => $lineTotal,
                ];
            }

            if ($resolvedItems === []) {
                continue;
            }

            $shippingFee = $subtotal >= 5000000 ? 0 : 50000;
            $totalAmount = $subtotal + $shippingFee;

            $order = Order::updateOrCreate(
                ['order_code' => $oData['order_code']],
                [
                    'user_id' => $user->id,
                    'receiver_name' => $user->name,
                    'receiver_phone' => $user->phone ?? '0900000002',
                    'shipping_address' => $oData['address'],
                    'note' => $oData['note'],
                    'subtotal' => $subtotal,
                    'shipping_fee' => $shippingFee,
                    'total_amount' => $totalAmount,
                    'payment_method' => $oData['payment_method'],
                    'payment_status' => $oData['payment_status'],
                    'status' => $oData['status'],
                ]
            );

            foreach ($resolvedItems as $ri) {
                $v = $ri['variant'];
                OrderItem::updateOrCreate(
                    ['order_id' => $order->id, 'variant_id' => $v->id],
                    [
                        'product_name' => $v->product->name,
                        'variant_info' => trim("{$v->color} - {$v->size}", ' -'),
                        'unit_price' => $ri['unit_price'],
                        'quantity' => $ri['quantity'],
                        'total_price' => $ri['total_price'],
                    ]
                );
            }

            if ($oData['payment']) {
                Payment::updateOrCreate(
                    ['order_id' => $order->id, 'session_id' => $oData['payment']['session_id']],
                    [
                        'provider' => 'stripe',
                        'transaction_id' => $oData['payment']['transaction_id'],
                        'amount' => $totalAmount,
                        'currency' => 'vnd',
                        'status' => $oData['payment']['status'],
                        'raw_response' => ['seeded' => true, 'order_code' => $oData['order_code']],
                    ]
                );
            }
        }

        // ---------------------------------------------------------------------
        // 3. Seed 7 Reviews (khớp với người mua đã hoàn thành đơn hàng)
        // ---------------------------------------------------------------------
        $reviewSeeds = [
            [
                'email' => 'customer@bikeshop.local',
                'slug' => 'giant-talon-2-2026',
                'rating' => 5,
                'comment' => 'Xe đi rất đầm, phanh đĩa thủy lực ăn và sang số Shimano Alivio mượt mà.',
                'is_visible' => true,
            ],
            [
                'email' => 'customer@bikeshop.local',
                'slug' => 'shimano-deore-m5100-11s-groupset',
                'rating' => 5,
                'comment' => 'Bộ truyền động chính hãng, đóng gói cẩn thận, lên líp 51T leo dốc rất nhẹ.',
                'is_visible' => true,
            ],
            [
                'email' => 'tranminh@bikeshop.local',
                'slug' => 'trek-domane-al-2-gen-4',
                'rating' => 5,
                'comment' => 'Phuộc carbon giảm rung tốt, đạp đường dài 60km vẫn rất êm tay.',
                'is_visible' => true,
            ],
            [
                'email' => 'lehoang@bikeshop.local',
                'slug' => 'trek-marlin-6-gen-3',
                'rating' => 4,
                'comment' => 'Khung đẹp, bánh 29 inch lướt tốt. Giao hàng nhanh, kỹ thuật viên tư vấn nhiệt tình.',
                'is_visible' => true,
            ],
            [
                'email' => 'lehoang@bikeshop.local',
                'slug' => 'trinx-junior-16-kids',
                'rating' => 5,
                'comment' => 'Bé nhà mình rất thích màu hồng pastel, bánh phụ chắc chắn và dễ tháo.',
                'is_visible' => true,
            ],
            [
                'email' => 'phamthao@bikeshop.local',
                'slug' => 'giant-escape-2-disc-city',
                'rating' => 5,
                'comment' => 'Tư thế ngồi thoải mái để đi làm mỗi sáng, phanh dầu rất an tâm khi trời mưa.',
                'is_visible' => true,
            ],
            [
                'email' => 'vuduc@bikeshop.local',
                'slug' => 'specialized-allez-e5-sport',
                'rating' => 3,
                'comment' => 'Đánh giá ẩn mẫu để kiểm thử tính năng kiểm duyệt của Admin.',
                'is_visible' => false,
            ],
        ];

        foreach ($reviewSeeds as $rev) {
            $user = $users->get($rev['email']);
            $product = $products->get($rev['slug']);
            if ($user && $product) {
                Review::updateOrCreate(
                    ['user_id' => $user->id, 'product_id' => $product->id],
                    [
                        'rating' => $rev['rating'],
                        'comment' => $rev['comment'],
                        'is_visible' => $rev['is_visible'],
                    ]
                );
            }
        }

        // ---------------------------------------------------------------------
        // 4. Seed 5 Chat Sessions & 10 Chat Messages
        // ---------------------------------------------------------------------
        $chatSeeds = [
            [
                'token' => 'seed-session-mtb-001',
                'email' => 'customer@bikeshop.local',
                'user_msg' => 'Tư vấn giúp mình xe đạp địa hình dưới 15 triệu',
                'bot_msg' => 'Dựa trên nhu cầu của bạn, BikeShop gợi ý mẫu Giant Talon 2 2026 đang còn hàng với giá ưu đãi 12.490.000đ.',
                'slugs' => ['giant-talon-2-2026'],
            ],
            [
                'token' => 'seed-session-road-002',
                'email' => 'tranminh@bikeshop.local',
                'user_msg' => 'Mình muốn tìm xe đạp đua của Trek hoặc Specialized',
                'bot_msg' => 'Hai mẫu Road nổi bật đang có sẵn tại showroom là Trek Domane AL 2 Gen 4 và Specialized Allez E5 Sport.',
                'slugs' => ['trek-domane-al-2-gen-4', 'specialized-allez-e5-sport'],
            ],
            [
                'token' => 'seed-session-city-003',
                'email' => 'phamthao@bikeshop.local',
                'user_msg' => 'Xe đạp phố đi làm tầm 10 triệu có mẫu nào?',
                'bot_msg' => 'Bạn có thể tham khảo Giant Escape 2 Disc hoặc Trinx Free 2.0 City — tư thế ngồi thẳng, đi phố rất nhẹ.',
                'slugs' => ['giant-escape-2-disc-city', 'trinx-free-2-0-city'],
            ],
            [
                'token' => 'seed-session-size-004',
                'email' => 'lehoang@bikeshop.local',
                'user_msg' => 'Tôi cao 1m70 thì nên chọn xe đạp size nào?',
                'bot_msg' => 'Với chiều cao 1m65 – 1m76, bạn phù hợp nhất với khung size M (bánh 27.5in/29in cho MTB hoặc 52–54cm cho Road).',
                'slugs' => [],
            ],
            [
                'token' => 'seed-session-guest-005',
                'email' => null,
                'user_msg' => 'Chính sách bảo hành xe đạp như thế nào?',
                'bot_msg' => 'BikeShop bảo hành khung sườn 5 năm và phụ tùng truyền động 12 tháng chính hãng trên toàn quốc.',
                'slugs' => [],
            ],
        ];

        foreach ($chatSeeds as $cs) {
            $user = $cs['email'] ? $users->get($cs['email']) : null;
            $session = ChatSession::firstOrCreate(
                ['session_token' => $cs['token']],
                ['user_id' => $user?->id]
            );

            if ($session->messages()->count() === 0) {
                $suggestedIds = collect($cs['slugs'])
                    ->map(fn ($slug) => $products->get($slug)?->id)
                    ->filter()
                    ->values()
                    ->all();

                ChatMessage::create([
                    'chat_session_id' => $session->id,
                    'sender' => 'user',
                    'message' => $cs['user_msg'],
                ]);

                ChatMessage::create([
                    'chat_session_id' => $session->id,
                    'sender' => 'bot',
                    'message' => $cs['bot_msg'],
                    'suggested_product_ids' => $suggestedIds,
                ]);
            }
        }
    }
}
