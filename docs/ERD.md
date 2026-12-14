# SƠ ĐỒ CƠ SỞ DỮ LIỆU (ERD)
**Dự án:** Shop Bán Xe Đạp  
**Hệ quản trị CSDL:** MySQL 8.0+

---

## 1. Sơ đồ quan hệ thực thể (Mermaid ERD)

```mermaid
erDiagram
    users ||--o{ social_accounts : has
    users ||--o{ carts : owns
    users ||--o{ orders : places
    users ||--o{ reviews : writes
    users ||--o{ chat_sessions : initiates

    categories ||--o{ products : contains
    brands ||--o{ products : manufactures

    products ||--o{ product_images : has
    products ||--o{ product_variants : has
    products ||--o{ reviews : receives

    carts ||--o{ cart_items : contains
    product_variants ||--o{ cart_items : referenced_in

    orders ||--o{ order_items : contains
    orders ||--o{ payments : has
    product_variants ||--o{ order_items : ordered_as

    chat_sessions ||--o{ chat_messages : contains

    users {
        bigint id PK
        string name
        string email UK
        string password_hash
        string phone
        string address
        string avatar_url
        enum role "user | admin"
        boolean is_active
        timestamp email_verified_at
        timestamp created_at
        timestamp updated_at
    }

    social_accounts {
        bigint id PK
        bigint user_id FK
        enum provider "google | facebook"
        string provider_id
        timestamp created_at
    }

    categories {
        bigint id PK
        string name
        string slug UK
        text description
        string image_url
        boolean is_active
        timestamp created_at
    }

    brands {
        bigint id PK
        string name
        string slug UK
        string logo_url
        boolean is_active
        timestamp created_at
    }

    products {
        bigint id PK
        bigint category_id FK
        bigint brand_id FK
        string name
        string slug UK
        text description
        json specifications "frame, brake, gear, weight..."
        boolean is_active
        timestamp created_at
        timestamp updated_at
    }

    product_images {
        bigint id PK
        bigint product_id FK
        string image_url
        boolean is_primary
        int sort_order
    }

    product_variants {
        bigint id PK
        bigint product_id FK
        string sku UK
        string color
        string size "S, M, L, XL / 26in, 27.5in, 29in"
        decimal price
        decimal sale_price
        int stock
        boolean is_active
    }

    carts {
        bigint id PK
        bigint user_id FK
        timestamp updated_at
    }

    cart_items {
        bigint id PK
        bigint cart_id FK
        bigint variant_id FK
        int quantity
    }

    orders {
        bigint id PK
        bigint user_id FK
        string order_code UK
        string receiver_name
        string receiver_phone
        string shipping_address
        text note
        decimal subtotal
        decimal shipping_fee
        decimal total_amount
        enum payment_method "stripe | cod"
        enum payment_status "unpaid | paid | failed | refunded"
        enum status "pending | confirmed | shipping | completed | cancelled"
        timestamp created_at
        timestamp updated_at
    }

    order_items {
        bigint id PK
        bigint order_id FK
        bigint variant_id FK
        string product_name
        string variant_info
        decimal unit_price
        int quantity
        decimal total_price
    }

    payments {
        bigint id PK
        bigint order_id FK
        string provider "stripe"
        string session_id
        string transaction_id
        decimal amount
        string currency
        enum status "pending | succeeded | failed"
        json raw_response
        timestamp created_at
    }

    reviews {
        bigint id PK
        bigint user_id FK
        bigint product_id FK
        int rating "1-5"
        text comment
        boolean is_visible
        timestamp created_at
    }

    chat_sessions {
        bigint id PK
        bigint user_id FK "nullable for guest"
        string session_token UK
        timestamp created_at
    }

    chat_messages {
        bigint id PK
        bigint chat_session_id FK
        enum sender "user | bot"
        text message
        json suggested_product_ids
        timestamp created_at
    }

    faqs {
        bigint id PK
        string question
        text answer
        boolean is_active
        timestamp created_at
    }
```

---

## 2. Mô tả chi tiết các bảng chính

1. **`users` & `social_accounts`:**
   - Tách `social_accounts` để một user có thể liên kết cả Google và Facebook mà không ghi đè nhau.
   - Có thể bổ sung bảng `password_resets` (`email`, `token`, `expires_at`) để xử lý quên mật khẩu qua Mailtrap.
2. **`categories`, `brands`, `products`, `product_images`, `product_variants`:**
   - Trường `specifications` dạng `JSON` lưu thông số kỹ thuật xe đạp (khung sườn, bộ đề, phanh, cỡ bánh, trọng lượng) linh hoạt theo từng loại xe.
   - Quản lý giá và tồn kho ở cấp `product_variants` (theo màu sắc + kích thước).
3. **`carts` & `cart_items`:**
   - Lưu giỏ hàng của User đã đăng nhập trên DB để đồng bộ giữa các thiết bị.
4. **`orders`, `order_items`, `payments`:**
   - `order_items` lưu snapshot `product_name`, `variant_info`, `unit_price` tại thời điểm mua.
   - `payments` lưu `session_id`, `transaction_id` và `raw_response` từ Stripe Webhook để đối soát.
5. **`reviews`:**
   - Ràng buộc `UNIQUE (user_id, product_id)` nếu mỗi user chỉ đánh giá 1 lần cho mỗi sản phẩm.
6. **`chat_sessions`, `chat_messages`, `faqs`:**
   - Lưu lịch sử hội thoại Chatbot cho cả Guest (qua `session_token`) và User; bảng `faqs` phục vụ Admin quản lý kịch bản/tri thức hỏi đáp.

---

## 3. Chỉ mục (Indexes) khuyến nghị
- `users(email)` — Unique Index
- `products(slug)`, `products(category_id)`, `products(brand_id)`
- `product_variants(sku)`, `product_variants(product_id)`
- `orders(user_id)`, `orders(order_code)`, `orders(status)`
- `payments(session_id)`, `payments(transaction_id)`

