# VeloZone (BikeShop) — Website Thương mại Điện tử Bán Xe Đạp

Hệ thống thương mại điện tử bán xe đạp và phụ kiện thể thao xây dựng theo kiến trúc **Monorepo** tách biệt **Backend (Laravel REST API)** và **Frontend (ReactJS SPA)**, sử dụng **MySQL 8.4** làm cơ sở dữ liệu quan hệ.

---

## 1. Tính năng chính

### Phân hệ Khách hàng (Storefront)
* **Danh mục & Sản phẩm:** Xem, tìm kiếm, lọc theo danh mục/thương hiệu/khoảng giá/kích cỡ, sắp xếp, xem chi tiết thông số kỹ thuật, hình ảnh và chọn biến thể (màu sắc, kích cỡ, tồn kho).
* **Xác thực & Tài khoản:** Đăng ký, xác thực email, đăng nhập/đăng xuất (Laravel Sanctum), **Google & Facebook OAuth 2.0**, quên mật khẩu bằng **OTP 6 chữ số** qua Mailtrap, quản lý hồ sơ và đổi mật khẩu.
* **Giỏ hàng & Đặt hàng:** Thêm/cập nhật/xóa biến thể trong giỏ hàng, tự động tính phí vận chuyển (miễn phí vận chuyển cho đơn từ `5.000.000đ`), theo dõi lịch sử đơn hàng, thanh toán lại hoặc hủy đơn đang chờ xác nhận.
* **Thanh toán:** Hỗ trợ **Stripe Checkout (Test Mode / Sandbox)** kèm xác thực phiên thanh toán phía server (`/payments/stripe/verify`) & **Stripe Webhook** chống trùng lặp (idempotency), cùng phương thức **COD** (thanh toán khi nhận hàng).
* **Đánh giá & Chatbot tư vấn:** Đánh giá sản phẩm đã hoàn thành đơn, chatbot tư vấn chọn xe theo nhu cầu/tầm giá và lưu lịch sử hội thoại.

### Phân hệ Quản trị (Admin Portal)
* **Dashboard thống kê:** Doanh thu, tổng đơn hàng, tổng người dùng, sản phẩm bán chạy và cảnh báo tồn kho thấp.
* **Quản trị toàn diện:** CRUD Danh mục, Thương hiệu, Sản phẩm (kèm ảnh & biến thể), quản lý Đơn hàng (cập nhật trạng thái tự động gửi email thông báo), quản lý Người dùng (khóa/mở khóa, phân quyền), kiểm duyệt Đánh giá và quản lý FAQ cho Chatbot.

---

## 2. Công nghệ sử dụng (Tech Stack)

| Thành phần | Công nghệ |
| :--- | :--- |
| **Backend** | Laravel `^13.17` (PHP `>= 8.3`), Laravel Sanctum `^4.0`, Laravel Socialite `^5.33` |
| **Thanh toán** | Stripe PHP SDK `^23.1` (Stripe Checkout Session + Webhook) |
| **Frontend** | React `^19.3`, Vite `^8.4`, Tailwind CSS `^4.3`, React Router `^7.18`, Zustand `^5.1`, Axios |
| **Cơ sở dữ liệu** | MySQL `8.4 LTS` (Docker Compose) + phpMyAdmin |
| **Email (Dev)** | Mailtrap SMTP (`sandbox.smtp.mailtrap.io:2525`) |
| **Kiểm thử & Lint** | PHPUnit `^12.5` (Backend), Oxlint (Frontend) |

---

## 3. Cấu trúc dự án

```text
.
├── docs/                  # Tài liệu SRS, ERD, Business Rules, API Spec, Phân công nhóm
├── backend/               # Laravel REST API (/api/v1), migrations, seeders, tests
├── frontend/              # ReactJS SPA (quản lý gói bằng pnpm)
├── docker-compose.yml     # MySQL 8.4 LTS + phpMyAdmin
└── README.md
```

---

## 4. Yêu cầu môi trường

* **PHP** `>= 8.3` & **Composer** `>= 2.8`
* **Node.js** `>= 20` & **pnpm** `>= 10`
* **MySQL** `>= 8.0` (hoặc **Docker Desktop** để chạy `docker-compose.yml`)
* *(Tùy chọn)* **Stripe CLI** nếu muốn test forward Webhook trực tiếp về `localhost`

---

## 5. Hướng dẫn cài đặt & chạy Local

### Bước 1: Khởi chạy MySQL (Docker)

```bash
docker compose up -d
```

* **MySQL:** `127.0.0.1:3306` (`DB_DATABASE=webshop_xedap`, `DB_USERNAME=webshop_user`, `DB_PASSWORD=webshop_secret`)
* **phpMyAdmin:** `http://localhost:8080`

> Nếu dùng XAMPP / Laragon / MySQL cài sẵn trên máy, tạo database `webshop_xedap` và cập nhật lại thông tin `DB_*` trong `backend/.env`.

### Bước 2: Cài đặt & chạy Backend (Laravel)

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

* **API Base URL:** `http://localhost:8000/api/v1`
* **Health Check:** `GET http://localhost:8000/api/v1/health`

**Tài khoản mẫu (từ `DatabaseSeeder`):**
* **Admin:** `admin@bikeshop.local` / `Admin@123456`
* **Customer:** `customer@bikeshop.local` / `User@123456`

### Bước 3: Cài đặt & chạy Frontend (ReactJS)

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

* **Frontend URL:** `http://localhost:5173`

---

## 6. Cấu hình dịch vụ bên ngoài (`.env`)

> **Lưu ý bảo mật:** Không bao giờ commit file `backend/.env` hoặc `frontend/.env` lên Git. Chỉ cấu hình cục bộ theo mẫu `.env.example`.

### 6.1. Thanh toán Stripe (Test Mode / Sandbox)

1. Đăng nhập **Stripe Dashboard** ở chế độ **Test mode / Sandbox** và lấy khóa tại `Developers → API keys`.
2. Điền vào `backend/.env`:
   ```env
   STRIPE_PUBLIC_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```
3. Điền Publishable key vào `frontend/.env`:
   ```env
   VITE_STRIPE_PUBLIC_KEY=pk_test_...
   ```
4. **Kiểm thử trên local:**
   * Sau khi thanh toán bằng thẻ test Stripe (`4242 4242 4242 4242`, ngày hết hạn bất kỳ trong tương lai, CVC 3 số bất kỳ), Stripe chuyển hướng về `/checkout/success` và Frontend gọi `POST /api/v1/payments/stripe/verify` để Backend xác thực trực tiếp với Stripe API, cập nhật `payment_status = paid`, `status = confirmed`, trừ tồn kho và gửi email xác nhận.
   * Để test thêm luồng **Webhook** trên local, chạy Stripe CLI:
     ```bash
     stripe listen --forward-to http://localhost:8000/api/v1/payments/stripe/webhook
     ```
     sau đó dán giá trị `whsec_...` nhận được vào `STRIPE_WEBHOOK_SECRET` và chạy `php artisan config:clear`.

### 6.2. Mailtrap SMTP, OAuth 2.0 & Chatbot

* **Mailtrap:** Điền `MAIL_USERNAME` và `MAIL_PASSWORD` từ hộp thư Sandbox của Mailtrap trong `backend/.env`.
* **Google / Facebook OAuth:** Điền `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` với Callback URL tương ứng:
  * `http://localhost:8000/api/v1/auth/google/callback`
  * `http://localhost:8000/api/v1/auth/facebook/callback`
* **Chatbot:** Mặc định sử dụng `CHATBOT_PROVIDER=rule_based` (chạy offline với dữ liệu sản phẩm và FAQ từ DB), có thể mở rộng sang LLM bằng cách cấu hình `CHATBOT_PROVIDER`, `CHATBOT_API_KEY`, `CHATBOT_MODEL`.

---

## 7. Kiểm thử, Lint & Build

### Backend
```bash
cd backend
php artisan test
composer audit
php artisan route:list --path=api/v1
```

### Frontend
```bash
cd frontend
pnpm lint
pnpm build
pnpm audit
```

---

## 8. Tài liệu dự án

* [Yêu cầu chức năng](docs/YEU_CAU_CHUC_NANG.md)
* [Đặc tả yêu cầu phần mềm (SRS)](docs/SRS.md)
* [Quy tắc nghiệp vụ (Business Rules)](docs/BUSINESS_RULES.md)
* [Sơ đồ thực thể kết hợp (ERD)](docs/ERD.md)
* [Đặc tả REST API (API Specification)](docs/API_SPECIFICATION.md)
* [Cấu trúc mã nguồn (Project Structure)](docs/PROJECT_STRUCTURE.md)
* [Phân công công việc nhóm (Task Assignment)](docs/TASK_ASSIGNMENT.md)
