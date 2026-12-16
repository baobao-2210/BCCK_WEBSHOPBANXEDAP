<?php

namespace Database\Seeders;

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
        $customer = User::where('email', 'customer@bikeshop.local')->first();
        if (! $customer) {
            return;
        }

        $talon = ProductVariant::where('sku', 'GIANT-TL2-BLK-M')->first();
        $domane = ProductVariant::where('sku', 'TREK-DM2-RED-52')->first();
        $escape = ProductVariant::where('sku', 'GIANT-ESC2-GRY-M')->first();

        if ($talon && $domane && $escape) {
            $order1 = Order::updateOrCreate(
                ['order_code' => 'VZ-20261201-0001'],
                [
                    'user_id' => $customer->id,
                    'receiver_name' => $customer->name,
                    'receiver_phone' => $customer->phone ?? '0900000002',
                    'shipping_address' => $customer->address ?? 'Quận 1, TP. Hồ Chí Minh',
                    'note' => 'Giao giờ hành chính',
                    'subtotal' => 12490000,
                    'shipping_fee' => 0,
                    'total_amount' => 12490000,
                    'payment_method' => 'stripe',
                    'payment_status' => 'paid',
                    'status' => 'completed',
                ]
            );

            OrderItem::updateOrCreate(
                ['order_id' => $order1->id, 'variant_id' => $talon->id],
                [
                    'product_name' => $talon->product->name,
                    'variant_info' => "{$talon->color} - {$talon->size}",
                    'unit_price' => 12490000,
                    'quantity' => 1,
                    'total_price' => 12490000,
                ]
            );

            Payment::updateOrCreate(
                ['order_id' => $order1->id, 'session_id' => 'cs_test_seed_0001'],
                [
                    'provider' => 'stripe',
                    'transaction_id' => 'pi_test_seed_0001',
                    'amount' => 12490000,
                    'currency' => 'vnd',
                    'status' => 'succeeded',
                    'raw_response' => ['seeded' => true],
                ]
            );

            $order2 = Order::updateOrCreate(
                ['order_code' => 'VZ-20261210-0002'],
                [
                    'user_id' => $customer->id,
                    'receiver_name' => $customer->name,
                    'receiver_phone' => '0900000002',
                    'shipping_address' => 'Quận 3, TP. Hồ Chí Minh',
                    'note' => null,
                    'subtotal' => 23500000,
                    'shipping_fee' => 0,
                    'total_amount' => 23500000,
                    'payment_method' => 'stripe',
                    'payment_status' => 'paid',
                    'status' => 'shipping',
                ]
            );

            OrderItem::updateOrCreate(
                ['order_id' => $order2->id, 'variant_id' => $domane->id],
                [
                    'product_name' => $domane->product->name,
                    'variant_info' => "{$domane->color} - {$domane->size}",
                    'unit_price' => 23500000,
                    'quantity' => 1,
                    'total_price' => 23500000,
                ]
            );

            $order3 = Order::updateOrCreate(
                ['order_code' => 'VZ-20261215-0003'],
                [
                    'user_id' => $customer->id,
                    'receiver_name' => $customer->name,
                    'receiver_phone' => '0900000002',
                    'shipping_address' => 'TP. Thủ Đức, TP. Hồ Chí Minh',
                    'note' => 'Gọi trước khi giao',
                    'subtotal' => 10990000,
                    'shipping_fee' => 0,
                    'total_amount' => 10990000,
                    'payment_method' => 'cod',
                    'payment_status' => 'unpaid',
                    'status' => 'pending',
                ]
            );

            OrderItem::updateOrCreate(
                ['order_id' => $order3->id, 'variant_id' => $escape->id],
                [
                    'product_name' => $escape->product->name,
                    'variant_info' => "{$escape->color} - {$escape->size}",
                    'unit_price' => 10990000,
                    'quantity' => 1,
                    'total_price' => 10990000,
                ]
            );
        }

        $talonProduct = Product::where('slug', 'giant-talon-2-2026')->first();
        if ($talonProduct) {
            Review::updateOrCreate(
                ['user_id' => $customer->id, 'product_id' => $talonProduct->id],
                [
                    'rating' => 5,
                    'comment' => 'Xe đi rất đầm, phanh thủy lực ăn và sang số Shimano Alivio mượt mà.',
                    'is_visible' => true,
                ]
            );
        }
    }
}

