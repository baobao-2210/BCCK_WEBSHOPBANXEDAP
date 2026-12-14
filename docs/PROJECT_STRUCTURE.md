# CẤU TRÚC SOURCE CODE (PROJECT STRUCTURE)
**Dự án:** Shop Bán Xe Đạp  
**Kiến trúc:** Tách biệt Backend (REST API) và Frontend (SPA) theo mô hình Monorepo.

---

## 1. Cấu trúc thư mục tổng thể

```text
BBCK/
├── docs/                           # Tài liệu dự án & file báo cáo PDF
│   ├── SRS.md
│   ├── BUSINESS_RULES.md
│   ├── ERD.md
│   ├── API_SPECIFICATION.md
│   ├── PROJECT_STRUCTURE.md
│   ├── TASK_ASSIGNMENT.md
│   └── Bao_Cao_Do_An.pdf           # File báo cáo cuối kỳ (nộp trước 11/01/2027)
├── backend/                        # Mã nguồn Backend (Laravel - PHP)
├── frontend/                       # Mã nguồn Frontend (ReactJS)
├── .gitignore
└── README.md                       # Hướng dẫn cài đặt & chạy dự án
```

---

## 2. Cấu trúc Backend (`backend/` - Laravel)

```text
backend/
├── app/
│   ├── Http/
│   │   ├── Controllers/Api/V1/
│   │   │   ├── AuthController.php
│   │   │   ├── SocialAuthController.php    # Google & Facebook OAuth (Laravel Socialite)
│   │   │   ├── ProductController.php
│   │   │   ├── CartController.php
│   │   │   ├── OrderController.php
│   │   │   ├── StripePaymentController.php # Checkout + Webhook
│   │   │   ├── ChatbotController.php
│   │   │   └── Admin/                      # Dashboard, Product, Order, User, FAQ
│   │   ├── Middleware/
│   │   │   └── EnsureUserIsAdmin.php
│   │   └── Requests/                       # Form Request Validation
│   ├── Mail/                               # Mailable templates (Mailtrap)
│   ├── Models/                             # Eloquent Models
│   └── Services/                           # Business logic (StripeService, ChatbotService...)
├── database/
│   ├── migrations/
│   └── seeders/
├── routes/
│   └── api.php
├── .env.example
└── composer.json
```

---

## 3. Cấu trúc Frontend (`frontend/` - ReactJS)

```text
frontend/
├── public/
├── src/
│   ├── api/                        # Axios instance & API modules (auth, product, order, admin...)
│   ├── assets/                     # Hình ảnh, CSS/Tailwind global
│   ├── components/
│   │   ├── common/                 # Header, Footer, Pagination, Modal, Toast
│   │   ├── product/                # ProductCard, ProductFilter, VariantSelector
│   │   ├── chatbot/                # ChatbotWidget.jsx
│   │   └── admin/                  # Sidebar, StatCard, RevenueChart
│   ├── layouts/
│   │   ├── MainLayout.jsx          # Layout trang khách hàng
│   │   └── AdminLayout.jsx         # Layout trang quản trị
│   ├── pages/
│   │   ├── auth/                   # Login, Register, ForgotPassword, OAuthCallback
│   │   ├── shop/                   # Home, ProductList, ProductDetail, Cart, Checkout, OrderHistory
│   │   └── admin/                  # Dashboard, ProductManage, OrderManage, UserManage, FaqManage
│   ├── router/                     # React Router config + AuthGuard / AdminGuard
│   ├── store/                      # State management (Zustand / Redux Toolkit / Context)
│   ├── utils/                      # Format tiền tệ, ngày tháng, validate
│   └── main.jsx
├── .env.example
└── package.json
```

---

## 4. Quy ước Git & Môi trường
- **Branching:**
  - `main`: Code ổn định dùng để demo/nộp bài.
  - `develop`: Nhánh tích hợp chính.
  - `feature/<ten-chuc-nang>`: Nhánh phát triển từng tính năng (ví dụ: `feature/stripe-payment`, `feature/chatbot`).
- **Biến môi trường (`.env`):** Tuyệt đối không commit file `.env` lên Git; chỉ commit `.env.example` để các thành viên tự điền key (`DB_*`, `MAIL_*`, `STRIPE_*`, `GOOGLE_*`, `FACEBOOK_*`).

