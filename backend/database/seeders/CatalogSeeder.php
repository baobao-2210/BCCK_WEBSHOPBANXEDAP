<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Faq;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Database\Seeder;

class CatalogSeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Xe đạp địa hình (MTB)', 'slug' => 'xe-dap-dia-hinh', 'description' => 'Chinh phục đường đồi núi và địa hình gồ ghề.'],
            ['name' => 'Xe đạp đua (Road)', 'slug' => 'xe-dap-dua', 'description' => 'Trọng lượng nhẹ, tối ưu tốc độ trên đường nhựa.'],
            ['name' => 'Xe đạp phố (City)', 'slug' => 'xe-dap-pho', 'description' => 'Thoải mái đi làm, đi học và dạo phố hằng ngày.'],
            ['name' => 'Xe đạp trẻ em', 'slug' => 'xe-dap-tre-em', 'description' => 'An toàn, nhiều kích thước cho bé từ 4 đến 12 tuổi.'],
        ];

        $categoryMap = [];
        foreach ($categories as $cat) {
            $categoryMap[$cat['slug']] = Category::updateOrCreate(['slug' => $cat['slug']], $cat);
        }

        $brands = [
            ['name' => 'Giant', 'slug' => 'giant'],
            ['name' => 'Trek', 'slug' => 'trek'],
            ['name' => 'Specialized', 'slug' => 'specialized'],
            ['name' => 'Trinx', 'slug' => 'trinx'],
        ];

        $brandMap = [];
        foreach ($brands as $brand) {
            $brandMap[$brand['slug']] = Brand::updateOrCreate(['slug' => $brand['slug']], $brand);
        }

        $mtb = Product::updateOrCreate(
            ['slug' => 'giant-talon-2-2026'],
            [
                'category_id' => $categoryMap['xe-dap-dia-hinh']->id,
                'brand_id' => $brandMap['giant']->id,
                'name' => 'Giant Talon 2 2026',
                'description' => 'Xe đạp địa hình khung nhôm ALUXX bền nhẹ, phanh đĩa thủy lực an toàn.',
                'specifications' => [
                    'frame' => 'ALUXX-Grade Aluminum',
                    'gear' => 'Shimano Alivio 2x9',
                    'brake' => 'Tektro HDC M275 Hydraulic Disc',
                    'wheel_size' => '27.5 inch',
                    'weight' => '13.4 kg',
                ],
                'is_active' => true,
            ]
        );

        ProductVariant::updateOrCreate(
            ['sku' => 'GIANT-TL2-BLK-M'],
            [
                'product_id' => $mtb->id,
                'color' => 'Đen nhám',
                'size' => 'M (27.5in)',
                'price' => 13500000,
                'sale_price' => 12490000,
                'stock' => 15,
                'is_active' => true,
            ]
        );

        ProductVariant::updateOrCreate(
            ['sku' => 'GIANT-TL2-BLU-L'],
            [
                'product_id' => $mtb->id,
                'color' => 'Xanh dương',
                'size' => 'L (29in)',
                'price' => 13900000,
                'sale_price' => null,
                'stock' => 8,
                'is_active' => true,
            ]
        );

        $road = Product::updateOrCreate(
            ['slug' => 'trek-domane-al-2-gen-4'],
            [
                'category_id' => $categoryMap['xe-dap-dua']->id,
                'brand_id' => $brandMap['trek']->id,
                'name' => 'Trek Domane AL 2 Gen 4',
                'description' => 'Xe đạp đua đường trường êm ái, phuộc carbon hấp thụ rung chấn tốt.',
                'specifications' => [
                    'frame' => '100 Series Alpha Aluminum',
                    'gear' => 'Shimano Claris R2000 2x8',
                    'brake' => 'Tektro C550 Mechanical Disc',
                    'wheel_size' => '700c',
                    'weight' => '10.5 kg',
                ],
                'is_active' => true,
            ]
        );

        ProductVariant::updateOrCreate(
            ['sku' => 'TREK-DM2-RED-52'],
            [
                'product_id' => $road->id,
                'color' => 'Đỏ Crimson',
                'size' => 'S (52cm)',
                'price' => 24900000,
                'sale_price' => 23500000,
                'stock' => 6,
                'is_active' => true,
            ]
        );

        $faqs = [
            [
                'question' => 'Chính sách bảo hành xe đạp như thế nào?',
                'answer' => 'BikeShop bảo hành khung sườn 5 năm và phụ tùng truyền động 12 tháng chính hãng.',
            ],
            [
                'question' => 'Phí vận chuyển được tính ra sao?',
                'answer' => 'Miễn phí vận chuyển toàn quốc cho đơn hàng từ 5.000.000 VNĐ. Đơn dưới 5.000.000 VNĐ áp dụng phí giao hàng tiêu chuẩn.',
            ],
            [
                'question' => 'Cao 1m65 nên chọn xe đạp size nào?',
                'answer' => 'Với chiều cao 1m65, bạn phù hợp với size S hoặc M (khung 16-17 inch với xe MTB, size 49-52cm với xe Road).',
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::updateOrCreate(['question' => $faq['question']], $faq + ['is_active' => true]);
        }
    }
}
