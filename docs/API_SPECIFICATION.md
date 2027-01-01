# ĐẶC TẢ API (API SPECIFICATION)
**Dự án:** Shop Bán Xe Đạp  
**Base URL:** `/api/v1`  
**Định dạng dữ liệu:** JSON (`Content-Type: application/json`)  
**Xác thực:** Bearer Token (`Authorization: Bearer <access_token>`)

---

## 1. Quy ước phản hồi chuẩn (Standard Response)

### Thành công (`200 OK`, `201 Created`)
```json
{
  "success": true,
  "message": "Thành công",
  "data": {},
  "meta": {
    "page": 1,
    "limit": 12,
    "total": 48
  }
}
```

### Lỗi (`400`, `401`, `403`, `404`, `422`, `500`)
```json
{
  "success": false,
  "message": "Dữ liệu không hợp lệ",
  "errors": {
    "email": ["Email đã tồn tại trong hệ thống"]
  }
}
```

---

## 2. Nhóm API Xác thực & Tài khoản (`/auth`, `/profile`)

| Method | Endpoint | Quyền | Mô tả |
| :--- | :--- | :--- | :--- |
| `POST` | `/auth/register` | Public | Đăng ký tài khoản, gửi email xác thực qua Mailtrap |
| `POST` | `/auth/verify-email` | Public | Xác thực email bằng token |
| `POST` | `/auth/login` | Public | Đăng nhập bằng email & password |
| `GET` | `/auth/google` | Public | Chuyển hướng tới Google OAuth |
| `GET` | `/auth/google/callback` | Public | Xử lý callback Google & trả về token |
| `GET` | `/auth/facebook` | Public | Chuyển hướng tới Facebook OAuth |
| `GET` | `/auth/facebook/callback` | Public | Xử lý callback Facebook & trả về token |
| `POST` | `/auth/forgot-password` | Public | Gửi link reset mật khẩu qua Mailtrap |
| `POST` | `/auth/reset-password` | Public | Đặt lại mật khẩu mới bằng token |
| `POST` | `/auth/logout` | User/Admin | Đăng xuất |
| `GET` | `/profile` | User/Admin | Lấy thông tin cá nhân |
| `PUT` | `/profile` | User/Admin | Cập nhật thông tin cá nhân |
| `PUT` | `/profile/password` | User/Admin | Đổi mật khẩu |

---

## 3. Nhóm API Storefront – Sản phẩm & Đánh giá

| Method | Endpoint | Quyền | Mô tả |
| :--- | :--- | :--- | :--- |
| `GET` | `/categories` | Public | Lấy danh sách danh mục đang hoạt động |
| `GET` | `/brands` | Public | Lấy danh sách thương hiệu đang hoạt động |
| `GET` | `/products` | Public | Lấy danh sách sản phẩm (hỗ trợ `?search=&category_id=&brand_id=&min_price=&max_price=&size=&sort=&page=&limit=`) |
| `GET` | `/products/{slug}` | Public | Xem chi tiết sản phẩm, ảnh, thông số kỹ thuật, biến thể |
| `GET` | `/products/{id}/reviews` | Public | Lấy danh sách đánh giá của sản phẩm |
| `POST` | `/products/{id}/reviews` | User | Gửi đánh giá (rating 1-5, comment) cho sản phẩm đã mua |

---

## 4. Nhóm API Giỏ hàng, Đặt hàng & Thanh toán Stripe

| Method | Endpoint | Quyền | Mô tả |
| :--- | :--- | :--- | :--- |
| `GET` | `/cart` | User | Lấy danh sách sản phẩm trong giỏ hàng |
| `POST` | `/cart/items` | User | Thêm biến thể vào giỏ (`variant_id`, `quantity`) |
| `PUT` | `/cart/items/{id}` | User | Cập nhật số lượng item trong giỏ |
| `DELETE` | `/cart/items/{id}` | User | Xóa item khỏi giỏ |
| `POST` | `/orders` | User | Tạo đơn hàng từ giỏ hàng (`receiver_name`, `receiver_phone`, `shipping_address`, `payment_method`) |
| `GET` | `/orders` | User | Xem danh sách đơn hàng của bản thân |
| `GET` | `/orders/{order_code}` | User | Xem chi tiết đơn hàng |
| `POST` | `/orders/{order_code}/cancel` | User | Hủy đơn hàng (chỉ khi `status = pending`) |
| `POST` | `/payments/stripe/checkout` | User | Tạo Stripe Checkout Session cho đơn hàng, trả về `checkout_url` |
| `POST` | `/payments/stripe/verify` | User | Xác thực `session_id` trực tiếp với Stripe API sau khi thanh toán, cập nhật đơn & trừ tồn kho (idempotent) |
| `POST` | `/payments/stripe/webhook` | Stripe | Nhận Webhook từ Stripe (`Stripe-Signature`), xác nhận thanh toán, trừ kho & gửi mail qua Mailtrap |

---

## 5. Nhóm API Chatbot (`/chatbot`)

| Method | Endpoint | Quyền | Mô tả |
| :--- | :--- | :--- | :--- |
| `POST` | `/chatbot/message` | Public | Gửi tin nhắn (`session_token`, `message`), trả về câu trả lời của Bot + danh sách sản phẩm gợi ý (nếu có) |
| `GET` | `/chatbot/history/{session_token}` | Public | Lấy lịch sử hội thoại của phiên chat |

---

## 6. Nhóm API Quản trị (`/admin`)
*Tất cả endpoint dưới đây yêu cầu quyền `Admin` (`role = admin`).*

| Method | Endpoint | Mô tả |
| :--- | :--- | :--- |
| `GET` | `/admin/dashboard` | Thống kê doanh thu, số đơn hàng, top sản phẩm bán chạy, cảnh báo hết hàng |
| `GET/POST/PUT/DELETE` | `/admin/categories` | CRUD danh mục xe đạp |
| `GET/POST/PUT/DELETE` | `/admin/brands` | CRUD thương hiệu |
| `GET/POST/PUT/DELETE` | `/admin/products` | CRUD sản phẩm xe đạp |
| `POST/DELETE` | `/admin/products/{id}/images` | Upload / xóa ảnh sản phẩm |
| `POST/PUT/DELETE` | `/admin/products/{id}/variants` | Thêm / sửa / xóa biến thể sản phẩm & tồn kho |
| `GET` | `/admin/orders` | Danh sách toàn bộ đơn hàng (lọc theo trạng thái, ngày) |
| `GET` | `/admin/orders/{id}` | Xem chi tiết đơn hàng |
| `PATCH` | `/admin/orders/{id}/status` | Cập nhật trạng thái đơn hàng & gửi email thông báo qua Mailtrap |
| `GET` | `/admin/users` | Danh sách người dùng |
| `PATCH` | `/admin/users/{id}/status` | Khóa / mở khóa tài khoản người dùng |
| `PATCH` | `/admin/users/{id}/role` | Cập nhật vai trò (`user` / `admin`) |
| `GET/PATCH/DELETE` | `/admin/reviews` | Quản lý, ẩn/hiện hoặc xóa đánh giá |
| `GET/POST/PUT/DELETE` | `/admin/faqs` | Quản lý dữ liệu FAQ cho Chatbot |

