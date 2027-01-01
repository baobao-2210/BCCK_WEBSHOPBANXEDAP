<?php

namespace Database\Seeders;

use App\Models\SocialAccount;
use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'email' => 'admin@bikeshop.local',
                'name' => 'Quản trị viên BikeShop',
                'password' => 'Admin@123456',
                'phone' => '0900000001',
                'address' => '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh',
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'email' => 'manager@bikeshop.local',
                'name' => 'Trần Quốc Bảo (Quản lý)',
                'password' => 'Admin@123456',
                'phone' => '0900000009',
                'address' => '45 Lê Lợi, Quận 1, TP. Hồ Chí Minh',
                'role' => 'admin',
                'is_active' => true,
            ],
            [
                'email' => 'customer@bikeshop.local',
                'name' => 'Nguyễn Văn An',
                'password' => 'User@123456',
                'phone' => '0900000002',
                'address' => '245 Hai Bà Trưng, Quận 3, TP. Hồ Chí Minh',
                'role' => 'user',
                'is_active' => true,
            ],
            [
                'email' => 'tranminh@bikeshop.local',
                'name' => 'Trần Minh Quân',
                'password' => 'User@123456',
                'phone' => '0901234567',
                'address' => '88 Phan Xích Long, Phú Nhuận, TP. Hồ Chí Minh',
                'role' => 'user',
                'is_active' => true,
            ],
            [
                'email' => 'lehoang@bikeshop.local',
                'name' => 'Lê Hoàng Nam',
                'password' => 'User@123456',
                'phone' => '0912345678',
                'address' => '12 Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh',
                'role' => 'user',
                'is_active' => true,
            ],
            [
                'email' => 'phamthao@bikeshop.local',
                'name' => 'Phạm Thu Thảo',
                'password' => 'User@123456',
                'phone' => '0987654321',
                'address' => '76 Xuân Thủy, TP. Thủ Đức, TP. Hồ Chí Minh',
                'role' => 'user',
                'is_active' => true,
            ],
            [
                'email' => 'vuduc@bikeshop.local',
                'name' => 'Vũ Đức Hải',
                'password' => 'User@123456',
                'phone' => '0933445566',
                'address' => '102 Hoàng Hoa Thám, Ba Đình, Hà Nội',
                'role' => 'user',
                'is_active' => true,
            ],
            [
                'email' => 'locked@bikeshop.local',
                'name' => 'Đặng Gia Huy',
                'password' => 'User@123456',
                'phone' => '0944556677',
                'address' => '19 Bạch Đằng, Hải Châu, Đà Nẵng',
                'role' => 'user',
                'is_active' => false,
            ],
        ];

        $userMap = [];
        foreach ($users as $data) {
            $userMap[$data['email']] = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name' => $data['name'],
                    'password' => $data['password'],
                    'phone' => $data['phone'],
                    'address' => $data['address'],
                    'role' => $data['role'],
                    'is_active' => $data['is_active'],
                    'email_verified_at' => now(),
                ]
            );
        }

        $socialLinks = [
            ['email' => 'customer@bikeshop.local', 'provider' => 'google', 'provider_id' => 'google_uid_10001'],
            ['email' => 'tranminh@bikeshop.local', 'provider' => 'google', 'provider_id' => 'google_uid_10002'],
            ['email' => 'lehoang@bikeshop.local', 'provider' => 'facebook', 'provider_id' => 'fb_uid_20001'],
            ['email' => 'phamthao@bikeshop.local', 'provider' => 'google', 'provider_id' => 'google_uid_10003'],
            ['email' => 'vuduc@bikeshop.local', 'provider' => 'facebook', 'provider_id' => 'fb_uid_20002'],
        ];

        foreach ($socialLinks as $link) {
            $user = $userMap[$link['email']] ?? null;
            if ($user) {
                SocialAccount::updateOrCreate(
                    [
                        'provider' => $link['provider'],
                        'provider_id' => $link['provider_id'],
                    ],
                    ['user_id' => $user->id]
                );
            }
        }
    }
}
