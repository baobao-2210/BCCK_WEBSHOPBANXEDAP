# Website Thương mại điện tử — Shop Bán Xe Đạp

Monorepo gồm **Backend (Laravel PHP REST API)**, **Frontend (ReactJS SPA dùng pnpm)** và **MySQL 8.4** (Docker Compose).

## 1. Cấu trúc dự án

```text
.
├── docs/                  # Tài liệu SRS, ERD, Business Rules, API Spec, Phân công nhóm
├── backend/               # Laravel 13 (PHP 8.5) — RESTful API /api/v1
├── frontend/              # ReactJS 19 + Vite 8 + Tailwind CSS 4 (quản lý bằng pnpm)
├── docker-compose.yml     # MySQL 8.4 LTS + phpMyAdmin
└── README.md
```

## 2. Yêu cầu môi trường

- **PHP** >= 8.3 (khuyến nghị PHP 8.5) & **Composer** >= 2.8
- **Node.js** >= 20 & **pnpm** >= 10
- **MySQL** >= 8.0 (hoặc **Docker Desktop** để chạy `docker-compose.yml`)

## 3. Hướng dẫn cài đặt & chạy local

### Bước 1: Khởi chạy MySQL (Docker)

```bash
docker compose up -d
```

- MySQL: `127.0.0.1:3306` (`DB_DATABASE=webshop_xedap`, `DB_USERNAME=webshop_user`, `DB_PASSWORD=webshop_secret`)
- phpMyAdmin: http://localhost:8080

> Nếu dùng XAMPP / Laragon / MySQL cài sẵn trên máy, chỉ cần tạo database `webshop_xedap` và cập nhật thông tin `DB_*` trong `backend/.env`.

### Bước 2: Cài đặt & chạy Backend (Laravel)

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

- API Base URL: `http://localhost:8000/api/v1`
- Health check: `GET http://localhost:8000/api/v1/health`

**Tài khoản mẫu (từ `AdminUserSeeder`):**
- Admin: `admin@bikeshop.local` / `Admin@123456`
- Customer: `customer@bikeshop.local` / `User@123456`

### Bước 3: Cài đặt & chạy Frontend (ReactJS + pnpm)

```bash
cd frontend
cp .env.example .env
pnpm install
pnpm dev
```

- Frontend URL: `http://localhost:5173`

## 4. Kiểm tra bảo mật & build

```bash
# Backend security audit & routes
cd backend
composer audit
php artisan route:list --path=api/v1

# Frontend security audit, lint & production build
cd frontend
pnpm audit
pnpm lint
pnpm build
```

## 5. Tài liệu tham khảo nội bộ

- [docs/SRS.md](./docs/SRS.md)
- [docs/BUSINESS_RULES.md](./docs/BUSINESS_RULES.md)
- [docs/ERD.md](./docs/ERD.md)
- [docs/API_SPECIFICATION.md](./docs/API_SPECIFICATION.md)
- [docs/PROJECT_STRUCTURE.md](./docs/PROJECT_STRUCTURE.md)
- [docs/TASK_ASSIGNMENT.md](./docs/TASK_ASSIGNMENT.md)
