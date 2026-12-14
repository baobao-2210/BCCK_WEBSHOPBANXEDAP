<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@bikeshop.local'],
            [
                'name' => 'Quản trị viên BikeShop',
                'password' => 'Admin@123456',
                'phone' => '0900000001',
                'address' => 'TP. Hồ Chí Minh',
                'role' => 'admin',
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );

        User::updateOrCreate(
            ['email' => 'customer@bikeshop.local'],
            [
                'name' => 'Nguyễn Văn A',
                'password' => 'User@123456',
                'phone' => '0900000002',
                'address' => 'Quận 1, TP. Hồ Chí Minh',
                'role' => 'user',
                'is_active' => true,
                'email_verified_at' => now(),
            ]
        );
    }
}
