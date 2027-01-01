<?php

namespace Database\Seeders;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Faq;
use App\Models\Product;
use App\Models\ProductImage;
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
            ['name' => 'Xe đạp gấp (Folding)', 'slug' => 'xe-dap-gap', 'description' => 'Gấp gọn trong 15 giây, tiện mang lên tàu điện hoặc cốp ô tô.'],
            ['name' => 'Phụ kiện & Linh kiện', 'slug' => 'phu-kien-xe-dap', 'description' => 'Bộ truyền động, mũ bảo hiểm, đèn chiếu sáng và phụ kiện chính hãng.'],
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
            ['name' => 'Cannondale', 'slug' => 'cannondale'],
            ['name' => 'Shimano', 'slug' => 'shimano'],
        ];

        $brandMap = [];
        foreach ($brands as $brand) {
            $brandMap[$brand['slug']] = Brand::updateOrCreate(['slug' => $brand['slug']], $brand);
        }

        $productsData = [
            [
                'slug' => 'giant-talon-2-2026',
                'category' => 'xe-dap-dia-hinh',
                'brand' => 'giant',
                'name' => 'Giant Talon 2 2026',
                'description' => 'Xe đạp địa hình khung nhôm ALUXX bền nhẹ, phanh đĩa thủy lực an toàn cho cung đường đồi núi.',
                'specifications' => [
                    'frame' => 'ALUXX-Grade Aluminum',
                    'gear' => 'Shimano Alivio 2x9',
                    'brake' => 'Tektro HDC M275 Hydraulic Disc',
                    'wheel_size' => '27.5 inch',
                    'weight' => '13.4 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'GIANT-TL2-BLK-M', 'color' => 'Đen nhám', 'size' => 'M (27.5in)', 'price' => 13500000, 'sale_price' => 12490000, 'stock' => 15],
                    ['sku' => 'GIANT-TL2-BLU-L', 'color' => 'Xanh dương', 'size' => 'L (29in)', 'price' => 13900000, 'sale_price' => null, 'stock' => 8],
                ],
            ],
            [
                'slug' => 'trek-domane-al-2-gen-4',
                'category' => 'xe-dap-dua',
                'brand' => 'trek',
                'name' => 'Trek Domane AL 2 Gen 4',
                'description' => 'Xe đạp đua đường trường êm ái, phuộc carbon hấp thụ rung chấn tốt cho hành trình dài.',
                'specifications' => [
                    'frame' => '100 Series Alpha Aluminum',
                    'gear' => 'Shimano Claris R2000 2x8',
                    'brake' => 'Tektro C550 Mechanical Disc',
                    'wheel_size' => '700c',
                    'weight' => '10.5 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'TREK-DM2-RED-52', 'color' => 'Đỏ Crimson', 'size' => 'S (52cm)', 'price' => 24900000, 'sale_price' => 23500000, 'stock' => 6],
                    ['sku' => 'TREK-DM2-BLK-54', 'color' => 'Đen Carbon', 'size' => 'M (54cm)', 'price' => 24900000, 'sale_price' => null, 'stock' => 4],
                ],
            ],
            [
                'slug' => 'trek-marlin-6-gen-3',
                'category' => 'xe-dap-dia-hinh',
                'brand' => 'trek',
                'name' => 'Trek Marlin 6 Gen 3',
                'description' => 'Mẫu MTB đa dụng với phuộc Suntour khóa hành trình và bộ truyền động Shimano Deore 1x10.',
                'specifications' => [
                    'frame' => 'Alpha Silver Aluminum',
                    'gear' => 'Shimano Deore M4120 1x10',
                    'brake' => 'Tektro HD-M275 Hydraulic Disc',
                    'wheel_size' => '29 inch',
                    'weight' => '14.1 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'TREK-MR6-GRN-M', 'color' => 'Xanh rêu', 'size' => 'M (29in)', 'price' => 17900000, 'sale_price' => 16500000, 'stock' => 10],
                    ['sku' => 'TREK-MR6-BLK-L', 'color' => 'Đen mờ', 'size' => 'L (29in)', 'price' => 17900000, 'sale_price' => null, 'stock' => 5],
                ],
            ],
            [
                'slug' => 'specialized-allez-e5-sport',
                'category' => 'xe-dap-dua',
                'brand' => 'specialized',
                'name' => 'Specialized Allez E5 Sport',
                'description' => 'Khung hợp kim E5 siêu nhẹ kết hợp phuộc FACT Carbon cho khả năng bứt tốc vượt trội.',
                'specifications' => [
                    'frame' => 'Specialized E5 Premium Aluminum',
                    'gear' => 'Shimano Tiagra 2x10',
                    'brake' => 'Tektro Axis Caliper',
                    'wheel_size' => '700c',
                    'weight' => '9.4 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'SPEC-ALZ-WHT-52', 'color' => 'Trắng ngọc', 'size' => 'S (52cm)', 'price' => 28500000, 'sale_price' => 26900000, 'stock' => 7],
                    ['sku' => 'SPEC-ALZ-SLV-54', 'color' => 'Bạc Titan', 'size' => 'M (54cm)', 'price' => 28500000, 'sale_price' => null, 'stock' => 3],
                ],
            ],
            [
                'slug' => 'giant-escape-2-disc-city',
                'category' => 'xe-dap-pho',
                'brand' => 'giant',
                'name' => 'Giant Escape 2 Disc',
                'description' => 'Xe đạp thành phố tư thế ngồi thẳng thoải mái, phù hợp đi làm và tập thể dục hằng ngày.',
                'specifications' => [
                    'frame' => 'ALUXX-Grade Aluminum',
                    'gear' => 'Shimano Altus 2x8',
                    'brake' => 'Tektro HD-R280 Hydraulic Disc',
                    'wheel_size' => '700x38c',
                    'weight' => '11.6 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'GIANT-ESC2-GRY-M', 'color' => 'Xám xi măng', 'size' => 'M (700c)', 'price' => 11900000, 'sale_price' => 10990000, 'stock' => 12],
                ],
            ],
            [
                'slug' => 'trinx-free-2-0-city',
                'category' => 'xe-dap-pho',
                'brand' => 'trinx',
                'name' => 'Trinx Free 2.0 City',
                'description' => 'Xe đạp đường phố tầm trung giá tốt, truyền động Shimano 24 tốc độ mượt mà.',
                'specifications' => [
                    'frame' => 'Trinx Alloy 6061',
                    'gear' => 'Shimano Tourney TX 3x8',
                    'brake' => 'Trinx Mechanical Disc',
                    'wheel_size' => '700x32c',
                    'weight' => '12.3 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'TRINX-FR2-BLK-M', 'color' => 'Đen đỏ', 'size' => 'M (700c)', 'price' => 6800000, 'sale_price' => 6290000, 'stock' => 20],
                ],
            ],
            [
                'slug' => 'giant-xtc-jr-20-kids',
                'category' => 'xe-dap-tre-em',
                'brand' => 'giant',
                'name' => 'Giant XTC Jr 20 Lite',
                'description' => 'Xe đạp địa hình cho bé 6–10 tuổi, khung nhôm nhẹ dễ kiểm soát, có chân chống an toàn.',
                'specifications' => [
                    'frame' => 'ALUXX-Grade Aluminum',
                    'gear' => 'Shimano Tourney 7-Speed',
                    'brake' => 'Alloy Linear Pull',
                    'wheel_size' => '20 inch',
                    'weight' => '10.2 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'GIANT-XTC20-ORG', 'color' => 'Cam thể thao', 'size' => '20 inch', 'price' => 6900000, 'sale_price' => 6490000, 'stock' => 2],
                ],
            ],
            [
                'slug' => 'trinx-junior-16-kids',
                'category' => 'xe-dap-tre-em',
                'brand' => 'trinx',
                'name' => 'Trinx Junior 16',
                'description' => 'Xe đạp cho bé 4–7 tuổi kèm bánh phụ tháo rời và chắn bùn đầy đủ.',
                'specifications' => [
                    'frame' => 'Hi-Ten Steel',
                    'gear' => 'Single Speed',
                    'brake' => 'Front Caliper / Rear Band',
                    'wheel_size' => '16 inch',
                    'weight' => '9.5 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'TRINX-JR16-PNK', 'color' => 'Hồng Pastel', 'size' => '16 inch', 'price' => 2950000, 'sale_price' => 2690000, 'stock' => 18],
                ],
            ],
            [
                'slug' => 'cannondale-compact-fold-20',
                'category' => 'xe-dap-gap',
                'brand' => 'cannondale',
                'name' => 'Cannondale Compact Fold 20',
                'description' => 'Xe đạp gấp đô thị khung nhôm SmartForm C3 siêu bền, chốt gập 2 lớp an toàn, kèm baga sau.',
                'specifications' => [
                    'frame' => 'SmartForm C3 Alloy Folding',
                    'gear' => 'Shimano Sora 9-Speed',
                    'brake' => 'Tektro Hydraulic Disc',
                    'wheel_size' => '20 inch',
                    'weight' => '11.8 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'CAN-FOLD20-SLV', 'color' => 'Bạc ánh kim', 'size' => '20 inch', 'price' => 14200000, 'sale_price' => 13490000, 'stock' => 4],
                ],
            ],
            [
                'slug' => 'shimano-deore-m5100-11s-groupset',
                'category' => 'phu-kien-xe-dap',
                'brand' => 'shimano',
                'name' => 'Bộ truyền động Shimano Deore M5100 11S',
                'description' => 'Bộ groupset MTB 1x11 chính hãng Shimano gồm củ đề Shadow RD+, tay đề, líp 11-51T và xích HG601.',
                'specifications' => [
                    'frame' => 'Tương thích khung MTB 135/142/148mm',
                    'gear' => '1x11 Speed (11-51T)',
                    'brake' => 'Không bao gồm cụm phanh',
                    'wheel_size' => 'Tương thích 26 / 27.5 / 29 inch',
                    'weight' => '1.15 kg',
                ],
                'images' => [
                    'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=1000&q=80',
                ],
                'variants' => [
                    ['sku' => 'SHM-M5100-11S', 'color' => 'Đen Anthracite', 'size' => '11-51T', 'price' => 4200000, 'sale_price' => 3690000, 'stock' => 9],
                ],
            ],
        ];

        foreach ($productsData as $item) {
            $product = Product::updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'category_id' => $categoryMap[$item['category']]->id,
                    'brand_id' => $brandMap[$item['brand']]->id,
                    'name' => $item['name'],
                    'description' => $item['description'],
                    'specifications' => $item['specifications'],
                    'is_active' => true,
                ]
            );

            foreach ($item['images'] as $idx => $url) {
                ProductImage::updateOrCreate(
                    ['product_id' => $product->id, 'image_url' => $url],
                    ['is_primary' => $idx === 0, 'sort_order' => $idx]
                );
            }

            foreach ($item['variants'] as $variant) {
                ProductVariant::updateOrCreate(
                    ['sku' => $variant['sku']],
                    [
                        'product_id' => $product->id,
                        'color' => $variant['color'],
                        'size' => $variant['size'],
                        'price' => $variant['price'],
                        'sale_price' => $variant['sale_price'],
                        'stock' => $variant['stock'],
                        'is_active' => true,
                    ]
                );
            }
        }

        $faqs = [
            [
                'question' => 'Chính sách bảo hành xe đạp như thế nào?',
                'answer' => 'BikeShop bảo hành khung sườn 5 năm và phụ tùng truyền động 12 tháng chính hãng trên toàn quốc.',
            ],
            [
                'question' => 'Shop hỗ trợ những hình thức thanh toán nào?',
                'answer' => 'Khách hàng có thể thanh toán trực tuyến an toàn qua thẻ quốc tế (Stripe) hoặc thanh toán khi nhận hàng (COD).',
            ],
            [
                'question' => 'Phí vận chuyển và thời gian giao hàng là bao lâu?',
                'answer' => 'Miễn phí vận chuyển cho đơn hàng từ 5.000.000đ trở lên (dưới 5 triệu phí đồng giá 50.000đ). Giao nội thành 1–2 ngày, toàn quốc 3–5 ngày.',
            ],
            [
                'question' => 'Tôi cao 1m70 thì nên chọn xe đạp size nào?',
                'answer' => 'Với chiều cao 1m65 – 1m76, bạn phù hợp nhất với khung size M (bánh 27.5in/29in cho MTB hoặc 52–54cm cho Road).',
            ],
            [
                'question' => 'Chính sách đổi trả sản phẩm ra sao?',
                'answer' => 'Hỗ trợ đổi mới trong 7 ngày nếu có lỗi kỹ thuật từ nhà sản xuất, sản phẩm còn nguyên tem và chưa qua sử dụng ngoài trời.',
            ],
            [
                'question' => 'Xe giao tới đã được lắp ráp sẵn chưa?',
                'answer' => 'Đơn nội thành TP.HCM được kỹ thuật viên lắp ráp, căn chỉnh phanh và đề hoàn chỉnh 100%. Đơn tỉnh được lắp sẵn 85% kèm bộ lục giác hướng dẫn.',
            ],
            [
                'question' => 'BikeShop có bảo dưỡng định kỳ miễn phí không?',
                'answer' => 'Mọi mẫu xe mua tại BikeShop đều được tặng gói bảo dưỡng, căn chỉnh phanh/đề và tra dầu miễn phí trong 12 tháng đầu.',
            ],
            [
                'question' => 'Địa chỉ showroom xem và chạy thử xe ở đâu?',
                'answer' => 'Showroom chính tọa lạc tại 128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, mở cửa từ 08:30 đến 21:00 tất cả các ngày trong tuần.',
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::updateOrCreate(['question' => $faq['question']], [
                'answer' => $faq['answer'],
                'is_active' => true,
            ]);
        }
    }
}
