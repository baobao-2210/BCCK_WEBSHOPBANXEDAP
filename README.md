<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="frontend/public/brand/velozone-logo-light.png" />
  <source media="(prefers-color-scheme: light)" srcset="frontend/public/brand/velozone-logo-dark.png" />
  <img alt="VeloZone Cycling" src="frontend/public/brand/velozone-logo-dark.png" width="320" />
</picture>

<h3>Nền tảng Thương mại Điện tử Bán Xe Đạp &amp; Linh Kiện Chính Hãng</h3>

<p>
  Hệ thống E-Commerce Full-Stack xây dựng theo mô hình <strong>Monorepo</strong> tách biệt
  <strong>Laravel 13 REST API</strong> và <strong>React 19 SPA</strong>, tích hợp đầy đủ
  <strong>Stripe Checkout + Webhook</strong>, <strong>Google / Facebook OAuth 2.0</strong>,
  <strong>Mailtrap SMTP</strong> và <strong>Chatbot tư vấn xe đạp 24/7</strong>.
</p>

<p>
  <img src="https://img.shields.io/badge/Laravel-13.17-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 13" />
  <img src="https://img.shields.io/badge/PHP-8.3%2B-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP 8.3+" />
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=111214" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8.4-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/MySQL-8.4_LTS-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL 8.4" />
  <img src="https://img.shields.io/badge/Stripe-Test_Mode-635BFF?style=for-the-badge&logo=stripe&logoColor=white" alt="Stripe" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

<p>
  <a href="#-tổng-quan-dự-án">Tổng quan</a> •
  <a href="#-kiến-trúc-hệ-thống">Kiến trúc</a> •
  <a href="#-tính-năng-nổi-bật">Tính năng</a> •
  <a href="#-cài-đặt--chạy-local">Cài đặt</a> •
  <a href="#-cấu-hình-dịch-vụ-bên-ngoài">Stripe &amp; OAuth</a> •
  <a href="#-tổng-quan-rest-api">API</a> •
  <a href="#-kiểm-thử--chất-lượng-mã-nguồn">Kiểm thử</a> •
  <a href="#-tài-liệu-dự-án">Tài liệu</a>
</p>

</div>

---

## 📌 Tổng quan dự án

**VeloZone** là hệ thống thương mại điện tử B2C chuyên kinh doanh **xe đạp nguyên chiếc** *(MTB địa hình, Road đua, City/Hybrid phố, xe gấp)* và **linh kiện / phụ tùng xe đạp chính hãng** *(bộ truyền động Shimano, đĩa phanh, bánh xe, yên, túi phụ kiện...)*.

Dự án được thiết kế bám sát quy chuẩn kỹ thuật phần mềm (**IEEE 830 SRS**, **ERD**, **Business Rules**, **API Specification**) với đầy đủ vòng đời nghiệp vụ thực tế:

- **Kiến trúc tách biệt rõ ràng:** Backend API chuẩn JSON `/api/v1` dùng **Laravel Sanctum** + Frontend SPA hiện đại dùng **React 19 + Zustand + Tailwind CSS 4**.
- **Nghiệp vụ chặt chẽ & an toàn giao dịch:** Quản lý tồn kho theo từng biến thể (`color`, `size`, `SKU`), thanh toán trực tuyến **Stripe Checkout** kèm cơ chế chống trùng lặp (**Idempotency**) bằng `lockForUpdate()`, và gửi email tự động qua **Mailtrap**.
- **Phân quyền 2 lớp (RBAC):** Bảo vệ đồng thời tại Backend Middleware (`auth:sanctum`, `active`, `admin`) và Frontend Route Guard (`AuthGuard`, `AdminGuard`).

---

## 🏗 Kiến trúc hệ thống

```mermaid
flowchart LR
    User["👤 Khách hàng / Admin\n(Browser)"] --> FE["⚛️ Frontend SPA\nReact 19 + Vite 8 + Zustand\n(localhost:5173)"]
    FE -->|REST API /api/v1 + Bearer Token| BE["🔴 Backend API\nLaravel 13 + Sanctum + Socialite\n(localhost:8000)"]
    BE --> DB[("🐬 MySQL 8.4 LTS\nwebshop_xedap")]
    BE <-->|Checkout Session & Webhook| Stripe["💳 Stripe Gateway\n(Test Mode / Sandbox)"]
    BE -->|SMTP Transactions & OTP| Mail["✉️ Mailtrap SMTP\n(Sandbox Inbox)"]
    BE <-->|OAuth 2.0| Social["🔐 Google & Facebook\nOAuth 2.0"]
    BE <-->|Tư vấn sản phẩm & FAQ| Bot["🤖 Chatbot Engine\n(Rule-based / LLM)"]
```

---

## ✨ Tính năng nổi bật

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🛒 Phân hệ Khách hàng (Storefront)</h3>
      <ul>
        <li><strong>Khám phá &amp; Lọc sản phẩm:</strong> Tìm kiếm tức thì, lọc đa tiêu chí (danh mục, thương hiệu, khoảng giá, kích cỡ), sắp xếp và phân trang.</li>
        <li><strong>Chi tiết &amp; Biến thể:</strong> Bộ sưu tập ảnh, thông số kỹ thuật JSON, chọn biến thể màu sắc/kích cỡ cập nhật giá bán &amp; tồn kho thời gian thực.</li>
        <li><strong>Xác thực toàn diện:</strong> Đăng ký + xác thực email OTP, đăng nhập, <strong>Google &amp; Facebook OAuth 2.0</strong>, quên mật khẩu bằng <strong>OTP 6 chữ số</strong>, quản lý hồ sơ &amp; đổi mật khẩu.</li>
        <li><strong>Giỏ hàng &amp; Đặt hàng:</strong> Đồng bộ giỏ hàng DB, tự động miễn phí vận chuyển cho đơn từ <code>5.000.000đ</code>, theo dõi lịch sử đơn hàng, thanh toán lại hoặc hủy đơn đang chờ xác nhận.</li>
        <li><strong>Thanh toán Stripe &amp; COD:</strong> Tích hợp <strong>Stripe Hosted Checkout (VNĐ)</strong>, xác thực phiên phía server và xử lý Webhook tự động trừ kho &amp; gửi biên lai.</li>
        <li><strong>Đánh giá &amp; Chatbot 24/7:</strong> Đánh giá sản phẩm đã mua (1–5 sao) và trợ lý Chatbot tư vấn chọn xe theo chiều cao, ngân sách, kèm gợi ý sản phẩm còn hàng.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>⚙️ Phân hệ Quản trị (Admin Portal)</h3>
      <ul>
        <li><strong>Dashboard thống kê:</strong> Tổng quan doanh thu, biểu đồ theo thời gian, tổng đơn hàng, tổng người dùng, top sản phẩm bán chạy và cảnh báo sản phẩm sắp hết hàng.</li>
        <li><strong>Quản lý Danh mục &amp; Thương hiệu:</strong> CRUD đầy đủ kèm trạng thái ẩn/hiện.</li>
        <li><strong>Quản lý Sản phẩm &amp; Kho:</strong> CRUD sản phẩm, upload/xóa nhiều hình ảnh, quản lý biến thể (<code>SKU</code>, màu, size, giá gốc, giá khuyến mãi, tồn kho).</li>
        <li><strong>Quản lý Đơn hàng:</strong> Lọc theo trạng thái đơn/thanh toán, xem chi tiết giao dịch, duyệt và chuyển trạng thái (<code>pending → confirmed → shipping → completed</code>) kèm gửi email thông báo tự động.</li>
        <li><strong>Quản lý Người dùng:</strong> Tìm kiếm, khóa/mở khóa tài khoản vi phạm (chặn tức thì bằng middleware <code>active</code>), phân quyền <code>user</code> / <code>admin</code>.</li>
        <li><strong>Kiểm duyệt &amp; Tri thức Bot:</strong> Ẩn/xóa đánh giá spam và CRUD dữ liệu FAQ phục vụ Chatbot.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 💳 Luồng thanh toán Stripe Checkout & Idempotency

Hệ thống triển khai thanh toán **Stripe Test Mode** hỗ trợ song song **Server-side Verify** *(chạy local không cần Stripe CLI)* và **Stripe Webhook** *(xác thực chữ ký `Stripe-Signature`)*, sử dụng `DB::transaction` + `lockForUpdate()` để đảm bảo **không bao giờ trừ tồn kho hoặc gửi email trùng lặp** (`BR-PAY-02`).

```mermaid
sequenceDiagram
    autonumber
    actor Customer as Khách hàng
    participant FE as Frontend (React)
    participant BE as Backend (Laravel)
    participant Stripe as Stripe Checkout (Test)
    participant Mail as Mailtrap SMTP

    Customer->>FE: Chọn sản phẩm & bấm "Đặt hàng (Stripe)"
    FE->>BE: POST /api/v1/orders (payment_method: "stripe")
    BE-->>FE: 201 Created (order_code, status: pending, payment_status: unpaid)
    FE->>BE: POST /api/v1/payments/stripe/checkout
    BE->>Stripe: Tạo Checkout Session (VND, metadata: order_id/order_code)
    Stripe-->>BE: session_id + checkout_url
    BE-->>FE: Trả về checkout_url (lưu Payment: pending)
    FE->>Stripe: Chuyển hướng sang trang Stripe Checkout
    Customer->>Stripe: Thanh toán bằng thẻ test (4242...)
    Stripe-->>FE: Redirect /checkout/success?order_code=...&session_id=...
    par Xác thực trực tiếp (Local / Fallback)
        FE->>BE: POST /api/v1/payments/stripe/verify
        BE->>Stripe: retrieveCheckoutSession(session_id)
    and Xác thực bất đồng bộ (Webhook)
        Stripe->>BE: POST /api/v1/payments/stripe/webhook (Stripe-Signature)
    end
    BE->>BE: lockForUpdate() → Kiểm tra Idempotency → Trừ tồn kho → paid & confirmed
    BE->>Mail: Gửi email xác nhận đơn hàng
    BE-->>FE: Trả về trạng thái đơn đã xác nhận
```

---

## 🧰 Công nghệ sử dụng (Tech Stack)

| Lớp hệ thống | Công nghệ & Thư viện | Mục đích |
| :--- | :--- | :--- |
| **Backend** | Laravel `^13.17`, PHP `^8.3` | RESTful API `/api/v1`, Eloquent ORM, Validation, Queue/Mail |
| **Xác thực** | Laravel Sanctum `^4.0`, Laravel Socialite `^5.33` | Bearer Token SPA Auth, Google & Facebook OAuth 2.0 |
| **Thanh toán** | `stripe/stripe-php ^23.1` | Stripe Checkout Session & Webhook Signature Verification |
| **Frontend** | React `^19.3`, Vite `^8.4`, Tailwind CSS `^4.3` | Single Page Application, Responsive UI |
| **State & Routing** | React Router `^7.18`, Zustand `^5.1`, Axios `^1.22`, Lucide React | Định tuyến có Guard, quản lý Auth/Cart state, HTTP Client |
| **Cơ sở dữ liệu** | MySQL `8.4 LTS` + phpMyAdmin (`docker-compose.yml`) | Lưu trữ quan hệ, Migrations, Seeders & SQL Dump |
| **Email & Test** | Mailtrap SMTP, PHPUnit `^12.5`, Oxlint | Kiểm thử email giao dịch, Feature Tests & Static Lint |

---

## 📂 Cấu trúc Monorepo

```text
KTHP_webxedap/
├── backend/                          # Laravel 13 REST API (/api/v1)
│   ├── app/
│   │   ├── Http/Controllers/Api/V1/  # Auth, Social, Product, Cart, Order, Stripe, Chatbot, Admin/*
│   │   ├── Http/Middleware/          # EnsureUserIsActive, EnsureUserIsAdmin
│   │   ├── Models/                   # 16 Eloquent Models (User, Product, Variant, Order, Payment...)
│   │   └── Services/                 # StripeService, MailService, ChatbotService
│   ├── database/
│   │   ├── migrations/               # Toàn bộ schema bảng quan hệ
│   │   ├── seeders/                  # Dữ liệu mẫu (Users, Catalog, Orders, Reviews, FAQs)
│   │   └── webshop_xedap.sql         # File SQL dump sẵn sàng import
│   ├── routes/api.php                # Khai báo toàn bộ route /api/v1
│   └── tests/Feature/                # ApiV1ScaffoldTest, AuthOtpAndSocialTest, StripePaymentTest
├── frontend/                         # React 19 + Vite 8 + Tailwind CSS 4 (pnpm)
│   ├── public/                       # Logo thương hiệu VeloZone & ảnh sản phẩm
│   └── src/
│       ├── api/                      # axiosClient, authApi, productApi, cartApi, orderApi, adminApi
│       ├── components/               # common/, product/, shop/, chatbot/, admin/
│       ├── layouts/                  # MainLayout, AdminLayout
│       ├── pages/                    # auth/, shop/, admin/
│       ├── router/                   # Route config + AuthGuard / AdminGuard
│       └── store/                    # useAuthStore, useCartStore, useMockStore
├── docs/                             # Bộ tài liệu đặc tả chuẩn dự án (SRS, ERD, API, Business Rules)
├── docker-compose.yml                # Khởi chạy MySQL 8.4 LTS & phpMyAdmin
└── README.md
```

---

## 🚀 Cài đặt & Chạy Local

### Yêu cầu môi trường

| Công cụ | Phiên bản tối thiểu | Ghi chú |
| :--- | :--- | :--- |
| **PHP** | `>= 8.3` *(khuyến nghị 8.5)* | Cần bật extension `pdo_mysql`, `mbstring`, `openssl`, `curl` |
| **Composer** | `>= 2.8` | Quản lý gói Backend |
| **Node.js & pnpm** | Node `>= 20`, pnpm `>= 10` | Quản lý gói & build Frontend |
| **MySQL / Docker** | MySQL `>= 8.0` hoặc Docker Desktop | Dùng `docker compose up -d` cho nhanh nhất |

### Bước 1 — Clone dự án & Khởi chạy MySQL (Docker)

```bash
git clone https://github.com/baobao-2210/BCCK_WEBSHOPBANXEDAP.git
cd BCCK_WEBSHOPBANXEDAP

# Khởi chạy MySQL 8.4 LTS & phpMyAdmin
docker compose up -d
```

- **MySQL Host:** `127.0.0.1:3306` (`DB_DATABASE=webshop_xedap`, `DB_USERNAME=webshop_user`, `DB_PASSWORD=webshop_secret`)
- **phpMyAdmin:** [http://localhost:8080](http://localhost:8080)

> 💡 *Nếu dùng XAMPP / Laragon có sẵn MySQL, bạn chỉ cần tạo database `webshop_xedap` và chỉnh lại `DB_*` trong `backend/.env`.*

### Bước 2 — Cài đặt & Chạy Backend (Laravel)

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

- **API Base URL:** `http://localhost:8000/api/v1`
- **Health Check:** `GET http://localhost:8000/api/v1/health`

**Tài khoản mẫu (có sẵn sau khi chạy `migrate --seed`):**

| Vai trò | Email | Mật khẩu |
| :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@bikeshop.local` | `Admin@123456` |
| **Khách hàng (User)** | `customer@bikeshop.local` | `User@123456` |

### Bước 3 — Cài đặt & Chạy Frontend (ReactJS)

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

- **Storefront & Admin Portal:** [http://localhost:5173](http://localhost:5173)

---

## 🔐 Cấu hình dịch vụ bên ngoài

> ⚠️ **Nguyên tắc bảo mật:** Tuyệt đối **không commit** file `backend/.env` và `frontend/.env` lên Git. Mọi khóa bí mật chỉ cấu hình trên máy cục bộ từ `.env.example`.

<details open>
<summary><strong>1. Stripe Payment (Test Mode / Sandbox)</strong></summary>

1. Đăng nhập **Stripe Dashboard** ở chế độ **Test mode / Sandbox** → mở mục **Developers → API keys**.
2. Điền khóa vào `backend/.env`:
   ```env
   STRIPE_PUBLIC_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```
3. Điền Publishable key vào `frontend/.env`:
   ```env
   VITE_STRIPE_PUBLIC_KEY=pk_test_...
   ```
4. **Test nhanh trên Local:**
   - Chọn phương thức **Stripe Checkout**, thanh toán trên trang Stripe bằng thẻ test `4242 4242 4242 4242` *(hạn dùng bất kỳ trong tương lai, CVC 3 chữ số bất kỳ)*.
   - Khi chuyển về `/checkout/success`, hệ thống tự gọi `POST /api/v1/payments/stripe/verify` xác thực trực tiếp với Stripe API để chuyển đơn sang `paid` / `confirmed`, trừ tồn kho và gửi email xác nhận.
   - *(Tùy chọn)* Để kiểm thử luồng **Webhook** thật trên local bằng **Stripe CLI**:
     ```bash
     stripe listen --forward-to http://localhost:8000/api/v1/payments/stripe/webhook
     ```
     sau đó dán `whsec_...` vào `STRIPE_WEBHOOK_SECRET` và chạy `php artisan config:clear`.

</details>

<details>
<summary><strong>2. Mailtrap SMTP (Email xác thực, OTP 6 số &amp; Biên lai đơn hàng)</strong></summary>

Cập nhật thông tin SMTP Sandbox từ Mailtrap trong `backend/.env`:

```env
MAIL_MAILER=smtp
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USERNAME=your_mailtrap_username
MAIL_PASSWORD=your_mailtrap_password
MAIL_FROM_ADDRESS="no-reply@bikeshop.local"
```

</details>

<details>
<summary><strong>3. Google &amp; Facebook OAuth 2.0 (Social Login)</strong></summary>

Cấu hình Client ID / Secret trong `backend/.env` với Callback URI tương ứng trên Google Cloud Console & Meta Developers:

```env
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI="http://localhost:8000/api/v1/auth/google/callback"

FACEBOOK_CLIENT_ID=...
FACEBOOK_CLIENT_SECRET=...
FACEBOOK_REDIRECT_URI="http://localhost:8000/api/v1/auth/facebook/callback"
```

</details>

<details>
<summary><strong>4. AI / Rule-based Chatbot</strong></summary>

Mặc định dự án chạy `CHATBOT_PROVIDER=rule_based` (tư vấn trực tiếp dựa trên sản phẩm còn hàng & FAQ trong MySQL). Để kết nối LLM bên ngoài:

```env
CHATBOT_PROVIDER=gemini   # hoặc openai / rule_based
CHATBOT_API_KEY=...
CHATBOT_MODEL=...
```

</details>

---

## 📡 Tổng quan REST API

Toàn bộ API sử dụng tiền tố `/api/v1`, chuẩn phản hồi `{ success, message, data, meta }` và xác thực bằng `Authorization: Bearer <token>`.

| Nhóm API | Endpoint tiêu biểu | Phân quyền |
| :--- | :--- | :--- |
| **Auth & Profile** | `POST /auth/register`, `/auth/login`, `/auth/verify-email`, `/auth/forgot-password`, `GET /auth/{google\|facebook}`, `GET/PUT /profile` | Public / User |
| **Storefront** | `GET /categories`, `GET /brands`, `GET /products`, `GET /products/{slug}`, `GET/POST /products/{id}/reviews` | Public / User |
| **Giỏ hàng & Đơn hàng** | `GET/POST/PUT/DELETE /cart*`, `POST /orders`, `GET /orders/{order_code}`, `POST /orders/{order_code}/cancel` | User |
| **Thanh toán Stripe** | `POST /payments/stripe/checkout`, `POST /payments/stripe/verify`, `POST /payments/stripe/webhook` | User / Stripe |
| **Chatbot** | `POST /chatbot/message`, `GET /chatbot/history/{session_token}` | Public |
| **Admin Portal** | `GET /admin/dashboard`, CRUD `/admin/{categories\|brands\|products\|faqs}`, `/admin/orders*`, `/admin/users*`, `/admin/reviews*` | Admin (`RBAC`) |

👉 Xem đặc tả đầy đủ từng request/response tại [docs/API_SPECIFICATION.md](docs/API_SPECIFICATION.md).

---

## ✅ Kiểm thử & Chất lượng mã nguồn

### Backend (PHPUnit & Security Audit)
```bash
cd backend
php artisan test                     # Chạy toàn bộ Feature & Unit Tests (Auth, OAuth, Catalog, Stripe, Admin)
composer audit                       # Kiểm tra lỗ hổng thư viện PHP
php artisan route:list --path=api/v1 # Kiểm tra danh sách route API
```

### Frontend (Oxlint, Production Build & Audit)
```bash
cd frontend
pnpm lint                            # Kiểm tra static lint (Oxlint)
pnpm build                           # Build bundle production với Vite 8
pnpm audit                           # Kiểm tra lỗ hổng gói npm
```

---

## 🌿 Quy trình Git & Phân công nhóm

Dự án áp dụng mô hình **GitFlow rút gọn**:
- `main` — Mã nguồn ổn định dùng cho demo & bàn giao cuối kỳ.
- `develop` — Nhánh tích hợp chính cho toàn đội ngũ.
- `feature/<ten-chuc-nang>` — Nhánh phát triển tính năng riêng lẻ, tạo Pull Request vào `develop` sau khi kiểm thử pass.

| Vai trò | Phạm vi phụ trách chính |
| :--- | :--- |
| **BE / Lead** | Hạ tầng MySQL/Docker, Laravel API, Auth/OAuth, Mailtrap, Stripe Checkout + Webhook, PHPUnit & review merge |
| **FE 1 (Storefront & Auth)** | Trang chủ, Danh sách/Lọc sản phẩm, Chi tiết biến thể, Đánh giá, Đăng nhập/Đăng ký/OAuth/OTP |
| **FE 2 (Checkout & Admin)** | Giỏ hàng, Checkout Stripe/COD, Lịch sử đơn hàng, Hồ sơ cá nhân & toàn bộ Admin Portal |
| **AI (Chatbot)** | Logic tư vấn chọn xe & linh kiện tương thích (`ChatbotService`), đồng bộ FAQ và `ChatbotWidget` |
| **BA / QA** | Đặc tả SRS (IEEE 830), sơ đồ ERD/Use Case/Sequence, kiểm thử E2E & tổng hợp Báo cáo PDF |

---

## 📚 Tài liệu dự án

| Tài liệu | Mô tả |
| :--- | :--- |
| [docs/SRS.md](docs/SRS.md) | Đặc tả yêu cầu phần mềm theo chuẩn **IEEE Std 830** |
| [docs/YEU_CAU_CHUC_NANG.md](docs/YEU_CAU_CHUC_NANG.md) | Tổng hợp yêu cầu chức năng, tích hợp dịch vụ & lộ trình |
| [docs/BUSINESS_RULES.md](docs/BUSINESS_RULES.md) | Quy tắc nghiệp vụ cốt lõi (Auth, Đơn hàng, Tồn kho, Stripe Idempotency, Mailtrap) |
| [docs/ERD.md](docs/ERD.md) | Sơ đồ thực thể kết hợp & thiết kế cơ sở dữ liệu MySQL |
| [docs/API_SPECIFICATION.md](docs/API_SPECIFICATION.md) | Đặc tả chi tiết các endpoint REST API `/api/v1` |
| [docs/PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md) | Kiến trúc thư mục Monorepo Backend & Frontend |
| [docs/TASK_ASSIGNMENT.md](docs/TASK_ASSIGNMENT.md) | Kế hoạch phân công công việc & quy tắc phối hợp nhóm |

---

<div align="center">
  <sub>Phát triển bởi đội ngũ <strong>VeloZone Cycling</strong> • Đồ án Kết thúc Học phần (Laravel 13 + React 19 + MySQL 8.4)</sub>
</div>
