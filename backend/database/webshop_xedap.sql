-- =============================================================================
-- CSDL: Website Thương Mại Điện Tử - Shop Bán Xe Đạp (VeloZone / BikeShop)
-- Hệ quản trị: MySQL 8.0+ (utf8mb4_unicode_ci)
-- Khớp 100% với Laravel Migrations trong backend/database/migrations/
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `webshop_xedap`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `webshop_xedap`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------------------------
-- 1. Bảng users, password_reset_tokens, sessions, personal_access_tokens
-- -----------------------------------------------------------------------------
DROP TABLE IF EXISTS `personal_access_tokens`;
DROP TABLE IF EXISTS `sessions`;
DROP TABLE IF EXISTS `password_reset_tokens`;
DROP TABLE IF EXISTS `chat_messages`;
DROP TABLE IF EXISTS `chat_sessions`;
DROP TABLE IF EXISTS `faqs`;
DROP TABLE IF EXISTS `reviews`;
DROP TABLE IF EXISTS `payments`;
DROP TABLE IF EXISTS `order_items`;
DROP TABLE IF EXISTS `orders`;
DROP TABLE IF EXISTS `cart_items`;
DROP TABLE IF EXISTS `carts`;
DROP TABLE IF EXISTS `product_variants`;
DROP TABLE IF EXISTS `product_images`;
DROP TABLE IF EXISTS `products`;
DROP TABLE IF EXISTS `brands`;
DROP TABLE IF EXISTS `categories`;
DROP TABLE IF EXISTS `social_accounts`;
DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `password` VARCHAR(255) NULL,
  `phone` VARCHAR(20) NULL,
  `address` VARCHAR(255) NULL,
  `avatar_url` VARCHAR(255) NULL,
  `role` ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `email_verified_at` TIMESTAMP NULL,
  `remember_token` VARCHAR(100) NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `users_email_unique` (`email`),
  KEY `users_role_index` (`role`),
  KEY `users_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `password_reset_tokens` (
  `email` VARCHAR(255) NOT NULL,
  `token` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `sessions` (
  `id` VARCHAR(255) NOT NULL,
  `user_id` BIGINT UNSIGNED NULL,
  `ip_address` VARCHAR(45) NULL,
  `user_agent` TEXT NULL,
  `payload` LONGTEXT NOT NULL,
  `last_activity` INT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `sessions_user_id_index` (`user_id`),
  KEY `sessions_last_activity_index` (`last_activity`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `personal_access_tokens` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `tokenable_type` VARCHAR(255) NOT NULL,
  `tokenable_id` BIGINT UNSIGNED NOT NULL,
  `name` TEXT NOT NULL,
  `token` VARCHAR(64) NOT NULL,
  `abilities` TEXT NULL,
  `last_used_at` TIMESTAMP NULL,
  `expires_at` TIMESTAMP NULL,
  `created_at` TIMESTAMP NULL,
  `updated_at` TIMESTAMP NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`, `tokenable_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. Bảng social_accounts (Google / Facebook OAuth)
-- -----------------------------------------------------------------------------
CREATE TABLE `social_accounts` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `provider` ENUM('google', 'facebook') NOT NULL,
  `provider_id` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `social_accounts_provider_provider_id_unique` (`provider`, `provider_id`),
  KEY `social_accounts_user_id_provider_index` (`user_id`, `provider`),
  CONSTRAINT `social_accounts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. Bảng categories, brands, products, product_images, product_variants
-- -----------------------------------------------------------------------------
CREATE TABLE `categories` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `image_url` VARCHAR(255) NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `categories_slug_unique` (`slug`),
  KEY `categories_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `brands` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `logo_url` VARCHAR(255) NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `brands_slug_unique` (`slug`),
  KEY `brands_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `products` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `category_id` BIGINT UNSIGNED NOT NULL,
  `brand_id` BIGINT UNSIGNED NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `specifications` JSON NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `deleted_at` TIMESTAMP NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `products_slug_unique` (`slug`),
  KEY `products_is_active_index` (`is_active`),
  KEY `products_category_id_is_active_index` (`category_id`, `is_active`),
  KEY `products_brand_id_is_active_index` (`brand_id`, `is_active`),
  CONSTRAINT `products_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `products_brand_id_foreign` FOREIGN KEY (`brand_id`) REFERENCES `brands` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `product_images` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `product_id` BIGINT UNSIGNED NOT NULL,
  `image_url` VARCHAR(255) NOT NULL,
  `is_primary` TINYINT(1) NOT NULL DEFAULT 0,
  `sort_order` INT UNSIGNED NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `product_images_product_id_sort_order_index` (`product_id`, `sort_order`),
  CONSTRAINT `product_images_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `product_variants` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `product_id` BIGINT UNSIGNED NOT NULL,
  `sku` VARCHAR(255) NOT NULL,
  `color` VARCHAR(60) NOT NULL,
  `size` VARCHAR(60) NOT NULL,
  `price` DECIMAL(14, 2) NOT NULL,
  `sale_price` DECIMAL(14, 2) NULL,
  `stock` INT UNSIGNED NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `product_variants_sku_unique` (`sku`),
  KEY `product_variants_product_id_is_active_index` (`product_id`, `is_active`),
  CONSTRAINT `product_variants_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 4. Bảng carts, cart_items
-- -----------------------------------------------------------------------------
CREATE TABLE `carts` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `carts_user_id_unique` (`user_id`),
  CONSTRAINT `carts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `cart_items` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `cart_id` BIGINT UNSIGNED NOT NULL,
  `variant_id` BIGINT UNSIGNED NOT NULL,
  `quantity` INT UNSIGNED NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cart_items_cart_id_variant_id_unique` (`cart_id`, `variant_id`),
  CONSTRAINT `cart_items_cart_id_foreign` FOREIGN KEY (`cart_id`) REFERENCES `carts` (`id`) ON DELETE CASCADE,
  CONSTRAINT `cart_items_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 5. Bảng orders, order_items, payments
-- -----------------------------------------------------------------------------
CREATE TABLE `orders` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `order_code` VARCHAR(50) NOT NULL,
  `receiver_name` VARCHAR(255) NOT NULL,
  `receiver_phone` VARCHAR(20) NOT NULL,
  `shipping_address` VARCHAR(255) NOT NULL,
  `note` TEXT NULL,
  `subtotal` DECIMAL(14, 2) NOT NULL,
  `shipping_fee` DECIMAL(14, 2) NOT NULL DEFAULT 0.00,
  `total_amount` DECIMAL(14, 2) NOT NULL,
  `payment_method` ENUM('stripe', 'cod') NOT NULL DEFAULT 'stripe',
  `payment_status` ENUM('unpaid', 'paid', 'failed', 'refunded') NOT NULL DEFAULT 'unpaid',
  `status` ENUM('pending', 'confirmed', 'shipping', 'completed', 'cancelled') NOT NULL DEFAULT 'pending',
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `orders_order_code_unique` (`order_code`),
  KEY `orders_payment_status_index` (`payment_status`),
  KEY `orders_status_index` (`status`),
  KEY `orders_user_id_created_at_index` (`user_id`, `created_at`),
  CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `order_items` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_id` BIGINT UNSIGNED NOT NULL,
  `variant_id` BIGINT UNSIGNED NULL,
  `product_name` VARCHAR(255) NOT NULL,
  `variant_info` VARCHAR(255) NOT NULL,
  `unit_price` DECIMAL(14, 2) NOT NULL,
  `quantity` INT UNSIGNED NOT NULL,
  `total_price` DECIMAL(14, 2) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE,
  CONSTRAINT `order_items_variant_id_foreign` FOREIGN KEY (`variant_id`) REFERENCES `product_variants` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `payments` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `order_id` BIGINT UNSIGNED NOT NULL,
  `provider` VARCHAR(50) NOT NULL DEFAULT 'stripe',
  `session_id` VARCHAR(255) NULL,
  `transaction_id` VARCHAR(255) NULL,
  `amount` DECIMAL(14, 2) NOT NULL,
  `currency` VARCHAR(10) NOT NULL DEFAULT 'vnd',
  `status` ENUM('pending', 'succeeded', 'failed') NOT NULL DEFAULT 'pending',
  `raw_response` JSON NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `payments_session_id_index` (`session_id`),
  KEY `payments_transaction_id_index` (`transaction_id`),
  KEY `payments_status_index` (`status`),
  CONSTRAINT `payments_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 6. Bảng reviews, chat_sessions, chat_messages, faqs
-- -----------------------------------------------------------------------------
CREATE TABLE `reviews` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NOT NULL,
  `product_id` BIGINT UNSIGNED NOT NULL,
  `rating` TINYINT UNSIGNED NOT NULL,
  `comment` TEXT NULL,
  `is_visible` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `reviews_user_id_product_id_unique` (`user_id`, `product_id`),
  KEY `reviews_is_visible_index` (`is_visible`),
  KEY `reviews_product_id_is_visible_index` (`product_id`, `is_visible`),
  CONSTRAINT `reviews_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `reviews_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `chat_sessions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` BIGINT UNSIGNED NULL,
  `session_token` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `chat_sessions_session_token_unique` (`session_token`),
  CONSTRAINT `chat_sessions_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `chat_messages` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `chat_session_id` BIGINT UNSIGNED NOT NULL,
  `sender` ENUM('user', 'bot') NOT NULL,
  `message` TEXT NOT NULL,
  `suggested_product_ids` JSON NULL,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `chat_messages_chat_session_id_created_at_index` (`chat_session_id`, `created_at`),
  CONSTRAINT `chat_messages_chat_session_id_foreign` FOREIGN KEY (`chat_session_id`) REFERENCES `chat_sessions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `faqs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `question` VARCHAR(255) NOT NULL,
  `answer` TEXT NOT NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `faqs_is_active_index` (`is_active`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =============================================================================
-- DỮ LIỆU MẪU (SEED DATA: 5 - 10 DÒNG MỖI BẢNG)
-- Mật khẩu tài khoản Admin: Admin@123456
-- Mật khẩu tài khoản Customer: User@123456
-- =============================================================================

-- 1. users (8 dòng)
INSERT INTO `users` (`id`, `name`, `email`, `password`, `phone`, `address`, `role`, `is_active`, `email_verified_at`) VALUES
(1, 'Quản trị viên BikeShop', 'admin@bikeshop.local', '$2y$12$/IvU5a.YCWBoWQFlQMrEf./PXGpDTvxC02FoDC1HmrUmBLLcwinT.', '0900000001', '128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh', 'admin', 1, NOW()),
(2, 'Trần Quốc Bảo (Quản lý)', 'manager@bikeshop.local', '$2y$12$/IvU5a.YCWBoWQFlQMrEf./PXGpDTvxC02FoDC1HmrUmBLLcwinT.', '0900000009', '45 Lê Lợi, Quận 1, TP. Hồ Chí Minh', 'admin', 1, NOW()),
(3, 'Nguyễn Văn An', 'customer@bikeshop.local', '$2y$12$juTa4lQwuMfYogkThUgr4emAsmTdjAxLT.Ux2xtsbnoRNnuHXPoSW', '0900000002', '245 Hai Bà Trưng, Quận 3, TP. Hồ Chí Minh', 'user', 1, NOW()),
(4, 'Trần Minh Quân', 'tranminh@bikeshop.local', '$2y$12$juTa4lQwuMfYogkThUgr4emAsmTdjAxLT.Ux2xtsbnoRNnuHXPoSW', '0901234567', '88 Phan Xích Long, Phú Nhuận, TP. Hồ Chí Minh', 'user', 1, NOW()),
(5, 'Lê Hoàng Nam', 'lehoang@bikeshop.local', '$2y$12$juTa4lQwuMfYogkThUgr4emAsmTdjAxLT.Ux2xtsbnoRNnuHXPoSW', '0912345678', '12 Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh', 'user', 1, NOW()),
(6, 'Phạm Thu Thảo', 'phamthao@bikeshop.local', '$2y$12$juTa4lQwuMfYogkThUgr4emAsmTdjAxLT.Ux2xtsbnoRNnuHXPoSW', '0987654321', '76 Xuân Thủy, TP. Thủ Đức, TP. Hồ Chí Minh', 'user', 1, NOW()),
(7, 'Vũ Đức Hải', 'vuduc@bikeshop.local', '$2y$12$juTa4lQwuMfYogkThUgr4emAsmTdjAxLT.Ux2xtsbnoRNnuHXPoSW', '0933445566', '102 Hoàng Hoa Thám, Ba Đình, Hà Nội', 'user', 1, NOW()),
(8, 'Đặng Gia Huy', 'locked@bikeshop.local', '$2y$12$juTa4lQwuMfYogkThUgr4emAsmTdjAxLT.Ux2xtsbnoRNnuHXPoSW', '0944556677', '19 Bạch Đằng, Hải Châu, Đà Nẵng', 'user', 0, NOW());

-- 2. social_accounts (5 dòng)
INSERT INTO `social_accounts` (`id`, `user_id`, `provider`, `provider_id`) VALUES
(1, 3, 'google', 'google_uid_10001'),
(2, 4, 'google', 'google_uid_10002'),
(3, 5, 'facebook', 'fb_uid_20001'),
(4, 6, 'google', 'google_uid_10003'),
(5, 7, 'facebook', 'fb_uid_20002');

-- 3. categories (6 dòng)
INSERT INTO `categories` (`id`, `name`, `slug`, `description`, `is_active`) VALUES
(1, 'Xe đạp địa hình (MTB)', 'xe-dap-dia-hinh', 'Chinh phục đường đồi núi và địa hình gồ ghề.', 1),
(2, 'Xe đạp đua (Road)', 'xe-dap-dua', 'Trọng lượng nhẹ, tối ưu tốc độ trên đường nhựa.', 1),
(3, 'Xe đạp phố (City)', 'xe-dap-pho', 'Thoải mái đi làm, đi học và dạo phố hằng ngày.', 1),
(4, 'Xe đạp trẻ em', 'xe-dap-tre-em', 'An toàn, nhiều kích thước cho bé từ 4 đến 12 tuổi.', 1),
(5, 'Xe đạp gấp (Folding)', 'xe-dap-gap', 'Gấp gọn trong 15 giây, tiện mang lên tàu điện hoặc cốp ô tô.', 1),
(6, 'Phụ kiện & Linh kiện', 'phu-kien-xe-dap', 'Bộ truyền động, mũ bảo hiểm, đèn chiếu sáng và phụ kiện chính hãng.', 1);

-- 4. brands (6 dòng)
INSERT INTO `brands` (`id`, `name`, `slug`, `is_active`) VALUES
(1, 'Giant', 'giant', 1),
(2, 'Trek', 'trek', 1),
(3, 'Specialized', 'specialized', 1),
(4, 'Trinx', 'trinx', 1),
(5, 'Cannondale', 'cannondale', 1),
(6, 'Shimano', 'shimano', 1);

-- 5. products (10 dòng)
INSERT INTO `products` (`id`, `category_id`, `brand_id`, `name`, `slug`, `description`, `specifications`, `is_active`) VALUES
(1, 1, 1, 'Giant Talon 2 2026', 'giant-talon-2-2026', 'Xe đạp địa hình khung nhôm ALUXX bền nhẹ, phanh đĩa thủy lực an toàn cho cung đường đồi núi.', '{"frame":"ALUXX-Grade Aluminum","gear":"Shimano Alivio 2x9","brake":"Tektro HDC M275 Hydraulic Disc","wheel_size":"27.5 inch","weight":"13.4 kg"}', 1),
(2, 2, 2, 'Trek Domane AL 2 Gen 4', 'trek-domane-al-2-gen-4', 'Xe đạp đua đường trường êm ái, phuộc carbon hấp thụ rung chấn tốt cho hành trình dài.', '{"frame":"100 Series Alpha Aluminum","gear":"Shimano Claris R2000 2x8","brake":"Tektro C550 Mechanical Disc","wheel_size":"700c","weight":"10.5 kg"}', 1),
(3, 1, 2, 'Trek Marlin 6 Gen 3', 'trek-marlin-6-gen-3', 'Mẫu MTB đa dụng với phuộc Suntour khóa hành trình và bộ truyền động Shimano Deore 1x10.', '{"frame":"Alpha Silver Aluminum","gear":"Shimano Deore M4120 1x10","brake":"Tektro HD-M275 Hydraulic Disc","wheel_size":"29 inch","weight":"14.1 kg"}', 1),
(4, 2, 3, 'Specialized Allez E5 Sport', 'specialized-allez-e5-sport', 'Khung hợp kim E5 siêu nhẹ kết hợp phuộc FACT Carbon cho khả năng bứt tốc vượt trội.', '{"frame":"Specialized E5 Premium Aluminum","gear":"Shimano Tiagra 2x10","brake":"Tektro Axis Caliper","wheel_size":"700c","weight":"9.4 kg"}', 1),
(5, 3, 1, 'Giant Escape 2 Disc', 'giant-escape-2-disc-city', 'Xe đạp thành phố tư thế ngồi thẳng thoải mái, phù hợp đi làm và tập thể dục hằng ngày.', '{"frame":"ALUXX-Grade Aluminum","gear":"Shimano Altus 2x8","brake":"Tektro HD-R280 Hydraulic Disc","wheel_size":"700x38c","weight":"11.6 kg"}', 1),
(6, 3, 4, 'Trinx Free 2.0 City', 'trinx-free-2-0-city', 'Xe đạp đường phố tầm trung giá tốt, truyền động Shimano 24 tốc độ mượt mà.', '{"frame":"Trinx Alloy 6061","gear":"Shimano Tourney TX 3x8","brake":"Trinx Mechanical Disc","wheel_size":"700x32c","weight":"12.3 kg"}', 1),
(7, 4, 1, 'Giant XTC Jr 20 Lite', 'giant-xtc-jr-20-kids', 'Xe đạp địa hình cho bé 6–10 tuổi, khung nhôm nhẹ dễ kiểm soát, có chân chống an toàn.', '{"frame":"ALUXX-Grade Aluminum","gear":"Shimano Tourney 7-Speed","brake":"Alloy Linear Pull","wheel_size":"20 inch","weight":"10.2 kg"}', 1),
(8, 4, 4, 'Trinx Junior 16', 'trinx-junior-16-kids', 'Xe đạp cho bé 4–7 tuổi kèm bánh phụ tháo rời và chắn bùn đầy đủ.', '{"frame":"Hi-Ten Steel","gear":"Single Speed","brake":"Front Caliper / Rear Band","wheel_size":"16 inch","weight":"9.5 kg"}', 1),
(9, 5, 5, 'Cannondale Compact Fold 20', 'cannondale-compact-fold-20', 'Xe đạp gấp đô thị khung nhôm SmartForm C3 siêu bền, chốt gập 2 lớp an toàn, kèm baga sau.', '{"frame":"SmartForm C3 Alloy Folding","gear":"Shimano Sora 9-Speed","brake":"Tektro Hydraulic Disc","wheel_size":"20 inch","weight":"11.8 kg"}', 1),
(10, 6, 6, 'Bộ truyền động Shimano Deore M5100 11S', 'shimano-deore-m5100-11s-groupset', 'Bộ groupset MTB 1x11 chính hãng Shimano gồm củ đề Shadow RD+, tay đề, líp 11-51T và xích HG601.', '{"frame":"Tương thích khung MTB 135/142/148mm","gear":"1x11 Speed (11-51T)","brake":"Không bao gồm cụm phanh","wheel_size":"Tương thích 26 / 27.5 / 29 inch","weight":"1.15 kg"}', 1);

-- 6. product_images (10 dòng)
INSERT INTO `product_images` (`id`, `product_id`, `image_url`, `is_primary`, `sort_order`) VALUES
(1, 1, 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=1000&q=80', 1, 0),
(2, 2, 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80', 1, 0),
(3, 3, 'https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?auto=format&fit=crop&w=1000&q=80', 1, 0),
(4, 4, 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1000&q=80', 1, 0),
(5, 5, 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=1000&q=80', 1, 0),
(6, 6, 'https://images.unsplash.com/photo-1505705694340-019e1e335916?auto=format&fit=crop&w=1000&q=80', 1, 0),
(7, 7, 'https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=1000&q=80', 1, 0),
(8, 8, 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=1000&q=80', 1, 0),
(9, 9, 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1000&q=80', 1, 0),
(10, 10, 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=1000&q=80', 1, 0);

-- 7. product_variants (14 dòng)
INSERT INTO `product_variants` (`id`, `product_id`, `sku`, `color`, `size`, `price`, `sale_price`, `stock`, `is_active`) VALUES
(1, 1, 'GIANT-TL2-BLK-M', 'Đen nhám', 'M (27.5in)', 13500000.00, 12490000.00, 15, 1),
(2, 1, 'GIANT-TL2-BLU-L', 'Xanh dương', 'L (29in)', 13900000.00, NULL, 8, 1),
(3, 2, 'TREK-DM2-RED-52', 'Đỏ Crimson', 'S (52cm)', 24900000.00, 23500000.00, 6, 1),
(4, 2, 'TREK-DM2-BLK-54', 'Đen Carbon', 'M (54cm)', 24900000.00, NULL, 4, 1),
(5, 3, 'TREK-MR6-GRN-M', 'Xanh rêu', 'M (29in)', 17900000.00, 16500000.00, 10, 1),
(6, 3, 'TREK-MR6-BLK-L', 'Đen mờ', 'L (29in)', 17900000.00, NULL, 5, 1),
(7, 4, 'SPEC-ALZ-WHT-52', 'Trắng ngọc', 'S (52cm)', 28500000.00, 26900000.00, 7, 1),
(8, 4, 'SPEC-ALZ-SLV-54', 'Bạc Titan', 'M (54cm)', 28500000.00, NULL, 3, 1),
(9, 5, 'GIANT-ESC2-GRY-M', 'Xám xi măng', 'M (700c)', 11900000.00, 10990000.00, 12, 1),
(10, 6, 'TRINX-FR2-BLK-M', 'Đen đỏ', 'M (700c)', 6800000.00, 6290000.00, 20, 1),
(11, 7, 'GIANT-XTC20-ORG', 'Cam thể thao', '20 inch', 6900000.00, 6490000.00, 2, 1),
(12, 8, 'TRINX-JR16-PNK', 'Hồng Pastel', '16 inch', 2950000.00, 2690000.00, 18, 1),
(13, 9, 'CAN-FOLD20-SLV', 'Bạc ánh kim', '20 inch', 14200000.00, 13490000.00, 4, 1),
(14, 10, 'SHM-M5100-11S', 'Đen Anthracite', '11-51T', 4200000.00, 3690000.00, 9, 1);

-- 8. carts (5 dòng) & cart_items (7 dòng)
INSERT INTO `carts` (`id`, `user_id`) VALUES
(1, 3),
(2, 4),
(3, 5),
(4, 6),
(5, 7);

INSERT INTO `cart_items` (`id`, `cart_id`, `variant_id`, `quantity`) VALUES
(1, 1, 1, 1),
(2, 1, 14, 1),
(3, 2, 5, 1),
(4, 2, 10, 1),
(5, 3, 7, 1),
(6, 4, 13, 1),
(7, 5, 11, 1);

-- 9. orders (8 dòng) & order_items (10 dòng)
INSERT INTO `orders` (`id`, `user_id`, `order_code`, `receiver_name`, `receiver_phone`, `shipping_address`, `note`, `subtotal`, `shipping_fee`, `total_amount`, `payment_method`, `payment_status`, `status`) VALUES
(1, 3, 'VZ-20261201-0001', 'Nguyễn Văn An', '0900000002', '245 Hai Bà Trưng, Quận 3, TP. Hồ Chí Minh', 'Giao giờ hành chính', 16180000.00, 0.00, 16180000.00, 'stripe', 'paid', 'completed'),
(2, 4, 'VZ-20261205-0002', 'Trần Minh Quân', '0901234567', '88 Phan Xích Long, Phú Nhuận, TP. Hồ Chí Minh', 'Lắp ráp sẵn giúp mình', 23500000.00, 0.00, 23500000.00, 'stripe', 'paid', 'completed'),
(3, 5, 'VZ-20261208-0003', 'Lê Hoàng Nam', '0912345678', '12 Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh', NULL, 19190000.00, 0.00, 19190000.00, 'cod', 'paid', 'completed'),
(4, 6, 'VZ-20261212-0004', 'Phạm Thu Thảo', '0987654321', '76 Xuân Thủy, TP. Thủ Đức, TP. Hồ Chí Minh', 'Gọi trước 30 phút', 10990000.00, 0.00, 10990000.00, 'stripe', 'paid', 'completed'),
(5, 7, 'VZ-20261216-0005', 'Vũ Đức Hải', '0933445566', '102 Hoàng Hoa Thám, Ba Đình, Hà Nội', 'Đóng thùng kỹ giúp mình', 26900000.00, 0.00, 26900000.00, 'stripe', 'paid', 'shipping'),
(6, 3, 'VZ-20261220-0006', 'Nguyễn Văn An', '0900000002', '245 Hai Bà Trưng, Quận 3, TP. Hồ Chí Minh', NULL, 13490000.00, 0.00, 13490000.00, 'cod', 'unpaid', 'confirmed'),
(7, 4, 'VZ-20261224-0007', 'Trần Minh Quân', '0901234567', '88 Phan Xích Long, Phú Nhuận, TP. Hồ Chí Minh', 'Đơn dưới 5 triệu có phí ship 50k', 3690000.00, 50000.00, 3740000.00, 'stripe', 'unpaid', 'pending'),
(8, 6, 'VZ-20261228-0008', 'Phạm Thu Thảo', '0987654321', '76 Xuân Thủy, TP. Thủ Đức, TP. Hồ Chí Minh', 'Khách đổi mẫu khác', 6290000.00, 0.00, 6290000.00, 'stripe', 'failed', 'cancelled');

INSERT INTO `order_items` (`id`, `order_id`, `variant_id`, `product_name`, `variant_info`, `unit_price`, `quantity`, `total_price`) VALUES
(1, 1, 1, 'Giant Talon 2 2026', 'Đen nhám - M (27.5in)', 12490000.00, 1, 12490000.00),
(2, 1, 14, 'Bộ truyền động Shimano Deore M5100 11S', 'Đen Anthracite - 11-51T', 3690000.00, 1, 3690000.00),
(3, 2, 3, 'Trek Domane AL 2 Gen 4', 'Đỏ Crimson - S (52cm)', 23500000.00, 1, 23500000.00),
(4, 3, 5, 'Trek Marlin 6 Gen 3', 'Xanh rêu - M (29in)', 16500000.00, 1, 16500000.00),
(5, 3, 12, 'Trinx Junior 16', 'Hồng Pastel - 16 inch', 2690000.00, 1, 2690000.00),
(6, 4, 9, 'Giant Escape 2 Disc', 'Xám xi măng - M (700c)', 10990000.00, 1, 10990000.00),
(7, 5, 7, 'Specialized Allez E5 Sport', 'Trắng ngọc - S (52cm)', 26900000.00, 1, 26900000.00),
(8, 6, 13, 'Cannondale Compact Fold 20', 'Bạc ánh kim - 20 inch', 13490000.00, 1, 13490000.00),
(9, 7, 14, 'Bộ truyền động Shimano Deore M5100 11S', 'Đen Anthracite - 11-51T', 3690000.00, 1, 3690000.00),
(10, 8, 10, 'Trinx Free 2.0 City', 'Đen đỏ - M (700c)', 6290000.00, 1, 6290000.00);

-- 10. payments (6 dòng)
INSERT INTO `payments` (`id`, `order_id`, `provider`, `session_id`, `transaction_id`, `amount`, `currency`, `status`, `raw_response`) VALUES
(1, 1, 'stripe', 'cs_test_seed_0001', 'pi_test_seed_0001', 16180000.00, 'vnd', 'succeeded', '{"seeded":true,"order_code":"VZ-20261201-0001"}'),
(2, 2, 'stripe', 'cs_test_seed_0002', 'pi_test_seed_0002', 23500000.00, 'vnd', 'succeeded', '{"seeded":true,"order_code":"VZ-20261205-0002"}'),
(3, 4, 'stripe', 'cs_test_seed_0004', 'pi_test_seed_0004', 10990000.00, 'vnd', 'succeeded', '{"seeded":true,"order_code":"VZ-20261212-0004"}'),
(4, 5, 'stripe', 'cs_test_seed_0005', 'pi_test_seed_0005', 26900000.00, 'vnd', 'succeeded', '{"seeded":true,"order_code":"VZ-20261216-0005"}'),
(5, 7, 'stripe', 'cs_test_seed_0007', NULL, 3740000.00, 'vnd', 'pending', '{"seeded":true,"order_code":"VZ-20261224-0007"}'),
(6, 8, 'stripe', 'cs_test_seed_0008', NULL, 6290000.00, 'vnd', 'failed', '{"seeded":true,"order_code":"VZ-20261228-0008"}');

-- 11. reviews (7 dòng)
INSERT INTO `reviews` (`id`, `user_id`, `product_id`, `rating`, `comment`, `is_visible`) VALUES
(1, 3, 1, 5, 'Xe đi rất đầm, phanh đĩa thủy lực ăn và sang số Shimano Alivio mượt mà.', 1),
(2, 3, 10, 5, 'Bộ truyền động chính hãng, đóng gói cẩn thận, lên líp 51T leo dốc rất nhẹ.', 1),
(3, 4, 2, 5, 'Phuộc carbon giảm rung tốt, đạp đường dài 60km vẫn rất êm tay.', 1),
(4, 5, 3, 4, 'Khung đẹp, bánh 29 inch lướt tốt. Giao hàng nhanh, kỹ thuật viên tư vấn nhiệt tình.', 1),
(5, 5, 8, 5, 'Bé nhà mình rất thích màu hồng pastel, bánh phụ chắc chắn và dễ tháo.', 1),
(6, 6, 5, 5, 'Tư thế ngồi thoải mái để đi làm mỗi sáng, phanh dầu rất an tâm khi trời mưa.', 1),
(7, 7, 4, 3, 'Đánh giá ẩn mẫu để kiểm thử tính năng kiểm duyệt của Admin.', 0);

-- 12. faqs (8 dòng)
INSERT INTO `faqs` (`id`, `question`, `answer`, `is_active`) VALUES
(1, 'Chính sách bảo hành xe đạp như thế nào?', 'BikeShop bảo hành khung sườn 5 năm và phụ tùng truyền động 12 tháng chính hãng trên toàn quốc.', 1),
(2, 'Shop hỗ trợ những hình thức thanh toán nào?', 'Khách hàng có thể thanh toán trực tuyến an toàn qua thẻ quốc tế (Stripe) hoặc thanh toán khi nhận hàng (COD).', 1),
(3, 'Phí vận chuyển và thời gian giao hàng là bao lâu?', 'Miễn phí vận chuyển cho đơn hàng từ 5.000.000đ trở lên (dưới 5 triệu phí đồng giá 50.000đ). Giao nội thành 1–2 ngày, toàn quốc 3–5 ngày.', 1),
(4, 'Tôi cao 1m70 thì nên chọn xe đạp size nào?', 'Với chiều cao 1m65 – 1m76, bạn phù hợp nhất với khung size M (bánh 27.5in/29in cho MTB hoặc 52–54cm cho Road).', 1),
(5, 'Chính sách đổi trả sản phẩm ra sao?', 'Hỗ trợ đổi mới trong 7 ngày nếu có lỗi kỹ thuật từ nhà sản xuất, sản phẩm còn nguyên tem và chưa qua sử dụng ngoài trời.', 1),
(6, 'Xe giao tới đã được lắp ráp sẵn chưa?', 'Đơn nội thành TP.HCM được kỹ thuật viên lắp ráp, căn chỉnh phanh và đề hoàn chỉnh 100%. Đơn tỉnh được lắp sẵn 85% kèm bộ lục giác hướng dẫn.', 1),
(7, 'BikeShop có bảo dưỡng định kỳ miễn phí không?', 'Mọi mẫu xe mua tại BikeShop đều được tặng gói bảo dưỡng, căn chỉnh phanh/đề và tra dầu miễn phí trong 12 tháng đầu.', 1),
(8, 'Địa chỉ showroom xem và chạy thử xe ở đâu?', 'Showroom chính tọa lạc tại 128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh, mở cửa từ 08:30 đến 21:00 tất cả các ngày trong tuần.', 1);

-- 13. chat_sessions (5 dòng) & chat_messages (10 dòng)
INSERT INTO `chat_sessions` (`id`, `user_id`, `session_token`) VALUES
(1, 3, 'seed-session-mtb-001'),
(2, 4, 'seed-session-road-002'),
(3, 6, 'seed-session-city-003'),
(4, 5, 'seed-session-size-004'),
(5, NULL, 'seed-session-guest-005');

INSERT INTO `chat_messages` (`id`, `chat_session_id`, `sender`, `message`, `suggested_product_ids`) VALUES
(1, 1, 'user', 'Tư vấn giúp mình xe đạp địa hình dưới 15 triệu', NULL),
(2, 1, 'bot', 'Dựa trên nhu cầu của bạn, BikeShop gợi ý mẫu Giant Talon 2 2026 đang còn hàng với giá ưu đãi 12.490.000đ.', '[1]'),
(3, 2, 'user', 'Mình muốn tìm xe đạp đua của Trek hoặc Specialized', NULL),
(4, 2, 'bot', 'Hai mẫu Road nổi bật đang có sẵn tại showroom là Trek Domane AL 2 Gen 4 và Specialized Allez E5 Sport.', '[2,4]'),
(5, 3, 'user', 'Xe đạp phố đi làm tầm 10 triệu có mẫu nào?', NULL),
(6, 3, 'bot', 'Bạn có thể tham khảo Giant Escape 2 Disc hoặc Trinx Free 2.0 City — tư thế ngồi thẳng, đi phố rất nhẹ.', '[5,6]'),
(7, 4, 'user', 'Tôi cao 1m70 thì nên chọn xe đạp size nào?', NULL),
(8, 4, 'bot', 'Với chiều cao 1m65 – 1m76, bạn phù hợp nhất với khung size M (bánh 27.5in/29in cho MTB hoặc 52–54cm cho Road).', '[]'),
(9, 5, 'user', 'Chính sách bảo hành xe đạp như thế nào?', NULL),
(10, 5, 'bot', 'BikeShop bảo hành khung sườn 5 năm và phụ tùng truyền động 12 tháng chính hãng trên toàn quốc.', '[]');

SET FOREIGN_KEY_CHECKS = 1;

