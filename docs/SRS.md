# TÀI LIỆU ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS)
## Hệ thống Website Thương mại Điện tử Bán Xe Đạp & Linh Kiện – VeloZone

> **Tên hệ thống / Thương hiệu:** **VeloZone** (Website bán xe đạp & linh kiện, phụ tùng xe đạp)  
> **Người biên soạn:** Nguyễn Hữu Hưng  
> **Chuẩn biên soạn:** IEEE Std 830-1998 / ISO/IEC/IEEE 29148  
> **Phiên bản:** 2.1 (Cập nhật thương hiệu VeloZone, danh mục linh kiện xe đạp & yêu cầu công nghệ/chức năng bắt buộc)  
> **Ngày cập nhật:** 15/12/2026  
> **Thời hạn bàn giao đồ án:** 11/01/2027  
> **Sản phẩm bàn giao:** Source Code (Monorepo Backend + Frontend + Docker) & Báo cáo Đồ án (PDF)  
> **Quy mô nhóm phát triển:** 6 thành viên (1 BA, 2 BE, 2 FE, 1 AI)

---

### Lịch sử phiên bản tài liệu (Document Revision History)

| Phiên bản | Ngày | Người thực hiện | Nội dung thay đổi |
| :--- | :--- | :--- | :--- |
| 1.0 | 14/12/2026 | Nhóm dự án (BA) | Khởi tạo bản nháp yêu cầu tổng quan và danh mục FR cơ bản. |
| 2.0 | 15/12/2026 | Nguyễn Hữu Hưng | Mở rộng đặc tả đầy đủ theo chuẩn IEEE 830, bổ sung sơ đồ kiến trúc, trạng thái, tuần tự, đặc tả chi tiết toàn bộ luồng chính/thay thế/ngoại lệ, NFR và ma trận truy vết. |
| 2.1 | 15/12/2026 | Nguyễn Hữu Hưng | Chuẩn hóa tên thương hiệu **VeloZone**, mở rộng phạm vi sản phẩm bao gồm **xe đạp nguyên chiếc & linh kiện/phụ tùng xe đạp** (bánh xe, đĩa phanh, đĩa líp, bộ truyền động, săm lốp, yên, bàn đạp...), nhấn mạnh bảng Tech Stack & nhóm chức năng bắt buộc (Admin + User, Auth + Google/Facebook OAuth, Mailtrap, Stripe, Chatbot). |

---

### Mục lục
1. [Giới thiệu (Introduction)](#1-giới-thiệu-introduction)
2. [Mô tả tổng quan hệ thống (Overall Description)](#2-mô-tả-tổng-quan-hệ-thống-overall-description)
3. [Mô hình hóa hệ thống & Biểu đồ luồng nghiệp vụ](#3-mô-hình-hóa-hệ-thống--biểu-đồ-luồng-nghiệp-vụ)
4. [Đặc tả yêu cầu chức năng chi tiết (Functional Requirements)](#4-đặc-tả-yêu-cầu-chức-năng-chi-tiết-functional-requirements)
5. [Yêu cầu giao diện ngoài (External Interface Requirements)](#5-yêu-cầu-giao-diện-ngoài-external-interface-requirements)
6. [Yêu cầu dữ liệu & Cơ sở dữ liệu (Data Requirements)](#6-yêu-cầu-dữ-liệu--cơ-sở-dữ-liệu-data-requirements)
7. [Yêu cầu phi chức năng (Non-Functional Requirements)](#7-yêu-cầu-phi-chức-năng-non-functional-requirements)
8. [Tổng hợp Quy tắc nghiệp vụ cốt lõi (Business Rules)](#8-tổng-hợp-quy-tắc-nghiệp-vụ-cốt-lõi-business-rules)
9. [Ma trận truy vết yêu cầu & Lưu ý hoàn thiện triển khai](#9-ma-trận-truy-vết-yêu-cầu--lưu-ý-hoàn-thiện-triển-khai)

---

## 1. Giới thiệu (Introduction)

### 1.1. Mục đích tài liệu
Tài liệu Đặc tả Yêu cầu Phần mềm (**Software Requirements Specification – SRS**) này định nghĩa đầy đủ, rõ ràng và có thể kiểm chứng các yêu cầu chức năng, yêu cầu phi chức năng, luồng nghiệp vụ, quy tắc dữ liệu và giao diện tích hợp cho hệ thống **VeloZone – Website Thương mại điện tử bán xe đạp và linh kiện xe đạp**.

Tài liệu phục vụ 4 nhóm đối tượng chính:
- **Đội ngũ Backend (BE 1, BE 2):** Làm căn cứ thiết kế API trên Laravel, validation, xử lý transaction tồn kho, tích hợp Google/Facebook OAuth, Stripe Webhook và Mailtrap.
- **Đội ngũ Frontend (FE 1, FE 2):** Làm căn cứ xây dựng màn hình trên ReactJS, định tuyến (Router), phân quyền giao diện, trạng thái giỏ hàng và luồng thanh toán.
- **Kỹ sư AI (AI):** Làm căn cứ thiết kế luồng Chatbot tư vấn chọn xe đạp và linh kiện/phụ tùng tương thích, quản lý phiên hội thoại và tri thức FAQ.
- **BA / QA & Giảng viên hướng dẫn:** Làm căn cứ lập kịch bản kiểm thử (Test Case/E2E), nghiệm thu hệ thống và biên soạn Báo cáo Đồ án cuối kỳ.

### 1.2. Phạm vi sản phẩm & Danh mục bắt buộc (Product Scope & Mandatory Baseline)
**VeloZone** là nền tảng thương mại điện tử (B2C E-commerce) chuyên kinh doanh **xe đạp nguyên chiếc** và **linh kiện / phụ tùng xe đạp chính hãng**, xây dựng theo kiến trúc tách biệt **SPA Frontend** và **RESTful API Backend**.

#### 1.2.1. Danh mục sản phẩm kinh doanh tại VeloZone
1. **Xe đạp nguyên chiếc:**
   - Xe đạp địa hình (MTB), Xe đạp đua (Road), Xe đạp phố (City/Hybrid), Xe đạp trẻ em, Xe đạp gấp...
   - Thương hiệu tiêu biểu: Giant, Trek, Specialized, Trinx...
2. **Linh kiện & Phụ tùng xe đạp (Bike Components & Spare Parts):**
   - **Bánh xe & Vành – Lốp (Wheels & Tires):** Cặp bánh xe 26"/27.5"/29"/700c, vành nhôm/carbon, lốp, săm, căm, moay-ơ (hub).
   - **Đĩa & Hệ thống phanh (Rotors & Brakes):** Đĩa phanh (160mm, 180mm, 203mm; chuẩn 6-bolt / Centerlock), má phanh, tay phanh, cụm phanh đĩa cơ / thủy lực.
   - **Đĩa líp & Bộ truyền động (Drivetrain / Groupset):** Giò đĩa (crankset), đĩa trước, líp sau (cassette 8/9/10/11/12 tốc độ), xích (sên), củ đề trước/sau, tay đề (Shimano, SRAM...).
   - **Khung, Phuộc & Phụ tùng điều khiển:** Phuộc nhún/phuộc đơ, ghi-đông, pô-tăng, cốt yên, yên xe, bàn đạp (pedal), chén cổ, trục giữa (BB).
   - **Phụ kiện đạp xe:** Đèn, khóa, giá đỡ bình nước, đồng hồ tốc độ, bơm xe, mũ bảo hiểm.

#### 1.2.2. Tech Stack & Chức năng BẮT BUỘC phải có (Mandatory Requirements)
Mọi sản phẩm bàn giao của đồ án **VeloZone** bắt buộc đáp ứng đầy đủ các thành phần sau:

| Hạng mục | Yêu cầu bắt buộc | Ghi chú triển khai |
| :--- | :--- | :--- |
| **Backend (BE)** | **Laravel (PHP)** | RESTful API `/api/v1`, Eloquent ORM, Laravel Sanctum, Laravel Socialite |
| **Frontend (FE)** | **ReactJS** | Single Page Application (React + Vite + Tailwind CSS + React Router + Zustand) |
| **Database (DB)** | **MySQL** | MySQL 8.0+ / 8.4 LTS (Docker Compose + phpMyAdmin), quản lý qua Migrations & Seeders |
| **Phân quyền** | **Admin + User** (+ Guest) | Tách biệt Storefront cho Khách hàng & Admin Portal cho Quản trị viên, kiểm soát RBAC 2 lớp |
| **Xác thực & OAuth** | **Auth + Login Social (Google, Facebook)** | Đăng ký, xác thực email, đăng nhập, quên/đặt lại mật khẩu, hồ sơ cá nhân, đăng nhập nhanh bằng **Google** và **Facebook** |
| **Gửi Email** | **Send Mail qua Mailtrap** | Gửi email tự động qua Mailtrap SMTP cho: xác thực đăng ký, quên mật khẩu, xác nhận đơn hàng/biên lai, cập nhật trạng thái đơn |
| **Thanh toán** | **Payment qua Stripe** | Tích hợp Stripe Checkout Session + xử lý **Stripe Webhook** xác nhận thanh toán phía server (kèm hỗ trợ COD) |
| **Tư vấn thông minh** | **Chatbot (AI / Rule-based + DB)** | Widget chat nổi 24/7 tư vấn chọn xe đạp (theo chiều cao, nhu cầu, ngân sách), tư vấn chọn linh kiện tương thích (cỡ bánh, đĩa phanh, bộ truyền động) & hỏi đáp FAQ |

**Ngoài phạm vi đồ án (Out of Scope):**
- Quản lý đa kho hàng (multi-warehouse) hoặc tích hợp trực tiếp API đơn vị vận chuyển thời gian thực (GHN, GHTK).
- Hệ thống mã giảm giá chồng tầng phức tạp (voucher stacking), hoàn tiền tự động nhiều phần qua Stripe Refund API, ứng dụng di động native (iOS/Android).

### 1.3. Thuật ngữ, từ viết tắt và định nghĩa (Glossary)

| Thuật ngữ / Viết tắt | Giải thích |
| :--- | :--- |
| **VeloZone** | Tên hệ thống Website Thương mại điện tử bán xe đạp và linh kiện/phụ tùng xe đạp. |
| **SPA** | Single Page Application – Ứng dụng web trang đơn xây dựng bằng ReactJS. |
| **RESTful API** | Giao diện lập trình ứng dụng theo kiến trúc REST, trao đổi dữ liệu JSON qua HTTP/HTTPS với tiền tố `/api/v1`. |
| **Sanctum** | Laravel Sanctum – Thư viện cấp và xác thực Bearer Token (`personal_access_tokens`) cho SPA/API. |
| **RBAC** | Role-Based Access Control – Kiểm soát truy cập theo vai trò (`user`, `admin`). |
| **SKU** | Stock Keeping Unit – Mã định danh duy nhất cho từng biến thể sản phẩm (VD: `GIANT-TL2-BLK-M`, `SHM-RT66-160MM`). |
| **Variant (Biến thể)** | Phiên bản cụ thể của một sản phẩm theo tổ hợp thuộc tính **Màu sắc / Phiên bản** + **Kích thước / Thông số** (VD: Xe đạp: `Đen nhám - M (27.5in)`; Đĩa phanh: `Bạc - 160mm (6-Bolt)`; Bánh xe: `Đen - 29 inch`), có giá bán, giá khuyến mãi và tồn kho riêng. |
| **Effective Price** | Giá áp dụng thực tế của biến thể: lấy `sale_price` nếu `0 < sale_price < price`, ngược lại lấy `price`. |
| **Price Snapshot** | Lưu cứng tên sản phẩm, thông tin biến thể và đơn giá vào `order_items` tại thời điểm đặt hàng để không bị ảnh hưởng khi Admin đổi giá về sau. |
| **Webhook** | Cơ chế Stripe chủ động gửi HTTP POST kèm chữ ký `Stripe-Signature` về server Backend để xác nhận kết quả thanh toán. |
| **Idempotency** | Tính lũy đẳng – Đảm bảo xử lý lặp lại cùng một sự kiện Webhook không gây trừ tồn kho hoặc gửi email nhiều lần. |
| **Soft Delete** | Xóa mềm (đánh dấu cột `deleted_at` hoặc `is_active = false`) nhằm giữ toàn vẹn lịch sử đơn hàng. |
| **COD** | Cash On Delivery – Thanh toán tiền mặt khi nhận hàng. |
| **FAQ** | Frequently Asked Questions – Kho câu hỏi thường gặp phục vụ Chatbot tư vấn. |

### 1.4. Tài liệu tham khảo nội bộ
- [BUSINESS_RULES.md](./BUSINESS_RULES.md) – Quy tắc nghiệp vụ chi tiết (`BR-*`).
- [ERD.md](./ERD.md) – Sơ đồ quan hệ thực thể và mô tả cơ sở dữ liệu.
- [API_SPECIFICATION.md](./API_SPECIFICATION.md) – Hợp đồng API giữa Backend, Frontend và AI.
- [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) – Cấu trúc mã nguồn Monorepo và quy ước Git.
- [TASK_ASSIGNMENT.md](./TASK_ASSIGNMENT.md) – Phân công công việc nhóm 6 thành viên và lộ trình 4 tuần.
- [README.md](../README.md) – Hướng dẫn cài đặt và vận hành môi trường cục bộ.

### 1.5. Tổng quan nội dung tài liệu
- **Phần 2** trình bày kiến trúc tổng thể, danh sách tác nhân, ma trận phân quyền và công nghệ thực tế.
- **Phần 3** trực quan hóa các luồng nghiệp vụ trọng tâm bằng sơ đồ Use Case, State Diagram và Sequence Diagrams.
- **Phần 4** đặc tả chi tiết từng yêu cầu chức năng với đầy đủ tiền điều kiện, hậu điều kiện, luồng chính, luồng thay thế và luồng ngoại lệ.
- **Phần 5 – 8** quy định giao diện ngoài, cấu trúc dữ liệu (hỗ trợ cả xe đạp & linh kiện), yêu cầu phi chức năng và quy tắc nghiệp vụ.
- **Phần 9** cung cấp ma trận truy vết từ yêu cầu tới API, màn hình, bảng dữ liệu và các hạng mục cần hoàn thiện.

---

## 2. Mô tả tổng quan hệ thống (Overall Description)

### 2.1. Kiến trúc tổng thể hệ thống
Hệ thống **VeloZone** được thiết kế theo mô hình **Client – Server phân tách (Decoupled Architecture)** trong một Monorepo duy nhất:

```mermaid
flowchart LR
    subgraph Client["Trình duyệt người dùng (Web Browser)"]
        FE["VeloZone Frontend SPA\nReactJS 19 + Vite 8 + Tailwind CSS 4\nZustand + React Router 7 + Axios"]
    end

    subgraph Server["VeloZone Backend Server (Laravel 13 / PHP)"]
        API["RESTful API (/api/v1)\nMiddleware: Sanctum, Active, Admin"]
        SVC["Service Layer\nStripeService, ChatbotService, Mailer"]
        DB[("MySQL 8.4 LTS\nwebshop_xedap")]
        STORAGE[("Public Storage\nẢnh xe, linh kiện & Avatar")]
    end

    subgraph External["Dịch vụ bên ngoài bắt buộc"]
        OAUTH["Google & Facebook\nOAuth 2.0"]
        STRIPE["Stripe Payment Gateway\nCheckout Session + Webhook"]
        MAIL["Mailtrap SMTP\nsandbox.smtp.mailtrap.io"]
        LLM["Chatbot Engine\n(LLM API / Rule-based + FAQ)"]
    end

    FE -- "HTTPS JSON + Bearer Token" --> API
    API --> SVC
    API --> DB
    API --> STORAGE
    SVC -- "Laravel Socialite" --> OAUTH
    SVC -- "Create Session" --> STRIPE
    STRIPE -- "POST Webhook (Stripe-Signature)" --> API
    SVC -- "SMTP TLS" --> MAIL
    SVC -- "Prompt + Catalog Context" --> LLM
```

### 2.2. Tóm tắt các phân hệ chức năng
Hệ thống bao gồm 5 phân hệ nghiệp vụ bắt buộc và 1 nhóm tiện ích hệ thống:
1. **Phân hệ Xác thực & Tài khoản (`AUTH`):** Đăng ký, xác thực email, đăng nhập truyền thống, Social Login (**Google / Facebook**), quên/đặt lại mật khẩu qua **Mailtrap**, đăng xuất, quản lý hồ sơ cá nhân & đổi mật khẩu.
2. **Phân hệ Khám phá Sản phẩm & Đánh giá (`STOREFRONT`):** Trang chủ, danh sách/tìm kiếm/lọc/sắp xếp/phân trang cho cả **xe đạp nguyên chiếc** và **linh kiện/phụ tùng xe đạp** (bánh, đĩa phanh, líp, bộ truyền động, yên, bàn đạp...), chi tiết sản phẩm & chọn biến thể, xem và viết đánh giá đã mua hàng.
3. **Phân hệ Giỏ hàng, Đặt hàng & Thanh toán (`ORDER & PAYMENT`):** Quản lý giỏ hàng theo biến thể (mua gộp cả xe và linh kiện trong cùng đơn), checkout (**Stripe** / COD), xác nhận thanh toán qua **Stripe Webhook**, gửi email giao dịch qua **Mailtrap**, xem lịch sử & hủy đơn hàng.
4. **Phân hệ Chatbot Tư vấn (`CHATBOT`):** Widget chat nổi hoạt động 24/7, lưu phiên hội thoại cho cả Guest và User, trả lời FAQ, tư vấn chọn xe đạp theo chiều cao/nhu cầu/ngân sách và tư vấn chọn **linh kiện thay thế/nâng cấp tương thích** kèm thẻ sản phẩm gợi ý.
5. **Phân hệ Quản trị (`ADMIN`):** Dashboard thống kê, CRUD Danh mục (Xe đạp & Linh kiện)/Thương hiệu/Sản phẩm/Ảnh/Biến thể tồn kho, quản lý & cập nhật trạng thái đơn hàng (kèm gửi mail Mailtrap), quản lý tài khoản người dùng, kiểm duyệt đánh giá, quản lý FAQ cho Chatbot.
6. **Tiện ích hệ thống (`SYSTEM`):** Endpoint kiểm tra sức khỏe dịch vụ và kết nối MySQL (`/api/v1/health`).

### 2.3. Tác nhân hệ thống và Ma trận phân quyền (Actors & RBAC)

#### 2.3.1. Danh sách tác nhân
| Tác nhân | Loại | Mô tả |
| :--- | :--- | :--- |
| **Guest (Khách vãng lai)** | Người dùng | Người truy cập chưa đăng nhập. Có thể duyệt/tìm/lọc xe đạp và linh kiện, xem chi tiết & đánh giá, trò chuyện với Chatbot, đăng ký, đăng nhập (Email / Google / Facebook) hoặc khôi phục mật khẩu. |
| **User (Khách hàng)** | Người dùng | Tài khoản đã đăng nhập với `role = 'user'` và `is_active = true`. Kế thừa toàn bộ quyền của Guest, đồng thời có thể quản lý hồ sơ, giỏ hàng, đặt hàng, thanh toán Stripe/COD, quản lý đơn cá nhân và đánh giá sản phẩm đã hoàn thành mua. |
| **Admin (Quản trị viên)** | Người dùng | Tài khoản có `role = 'admin'` và `is_active = true`. Có quyền truy cập Admin Portal (`/admin/*`) và toàn bộ API quản trị (`/api/v1/admin/*`). |
| **Stripe Gateway** | Hệ thống ngoài | Khởi tạo phiên thanh toán Checkout Session và gửi sự kiện Webhook xác thực thanh toán về Backend. |
| **Google / Facebook OAuth** | Hệ thống ngoài | Cung cấp xác thực định danh OAuth 2.0 để đăng nhập/tạo tài khoản nhanh. |
| **Mailtrap SMTP** | Hệ thống ngoài | Tiếp nhận và mô phỏng gửi các email hệ thống trong môi trường phát triển/kiểm thử. |
| **AI Provider (LLM)** | Hệ thống ngoài | Hỗ trợ phân tích ngữ cảnh và sinh câu trả lời tư vấn xe đạp & linh kiện (khi cấu hình `CHATBOT_PROVIDER != rule_based`). |

#### 2.3.2. Ma trận phân quyền theo chức năng (RBAC Matrix)

| Nhóm chức năng | Guest | User (`is_active=true`) | User (`is_active=false`) | Admin (`is_active=true`) |
| :--- | :---: | :---: | :---: | :---: |
| Xem Trang chủ, Danh mục (Xe & Linh kiện), Thương hiệu, Sản phẩm, Đánh giá | Có | Có | Có (Public) | Có |
| Sử dụng Chatbot tư vấn & xem lịch sử phiên chat | Có | Có | Có (Public) | Có |
| Đăng ký, Xác thực Email, Đăng nhập, OAuth (Google/Facebook), Quên mật khẩu | Có | — | Bị chặn đăng nhập | — |
| Quản lý Hồ sơ cá nhân, Đổi mật khẩu, Đăng xuất | Không (401) | Có | Bị chặn (403) | Có |
| Giỏ hàng, Đặt hàng, Thanh toán Stripe, Quản lý đơn cá nhân | Không (401) | Có | Bị chặn (403) | Có |
| Gửi đánh giá sản phẩm đã mua (`completed`) | Không (401) | Có | Bị chặn (403) | Có |
| Dashboard & CRUD Danh mục, Thương hiệu, Sản phẩm, Biến thể, Ảnh | Không (401) | Không (403) | Không (403) | Có |
| Quản lý Đơn hàng, Người dùng, Đánh giá, FAQ hệ thống | Không (401) | Không (403) | Không (403) | Có |

### 2.4. Môi trường vận hành & Công nghệ sử dụng (Tech Stack)
Theo yêu cầu bắt buộc và mã nguồn thực tế (`backend/composer.json`, `frontend/package.json`, `docker-compose.yml`):

| Thành phần | Công nghệ / Phiên bản | Vai trò |
| :--- | :--- | :--- |
| **Backend Framework** | **Laravel `^13.17`** (PHP `>= 8.3`, khuyến nghị `8.5`) | RESTful API `/api/v1`, Eloquent ORM, Validation, Mail |
| **Xác thực API** | **Laravel Sanctum `^4.0`** | Cấp/hủy Bearer Token lưu tại `personal_access_tokens` |
| **Social Login** | **Laravel Socialite `^5.33`** | Tích hợp **Google OAuth 2.0** & **Facebook OAuth 2.0** |
| **Thanh toán** | **Stripe PHP SDK `^23.1`** | Tạo Stripe Checkout Session & xác thực chữ ký Webhook |
| **Frontend Framework** | **ReactJS `^19.3.1`** + Vite `^8.4.0` (quản lý bằng `pnpm`) | Single Page Application (SPA) |
| **UI & Styling** | Tailwind CSS `^4.3.5` + `lucide-react ^1.91.0` | Thiết kế Responsive & hệ thống icon |
| **Routing & State** | `react-router-dom ^7.18.7`, `zustand ^5.1.0`, `axios ^1.22.0` | Định tuyến, Auth/Cart store, HTTP client interceptor |
| **Cơ sở dữ liệu** | **MySQL `8.4 LTS`** (Docker) + phpMyAdmin | Lưu trữ dữ liệu quan hệ (`webshop_xedap`) |
| **Email Service** | **Mailtrap SMTP** (`sandbox.smtp.mailtrap.io:2525`) | Gửi và kiểm thử email giao dịch |
| **Kiểm thử & Lint** | PHPUnit `^12.5.12`, Laravel Pint `^1.27`, Oxlint `^1.94.0` | Feature tests, định dạng và kiểm tra chất lượng mã |

### 2.5. Ràng buộc thiết kế & triển khai
- Toàn bộ giao tiếp dữ liệu giữa FE và BE sử dụng định dạng JSON UTF-8, tiền tố `/api/v1`.
- Không lưu bất kỳ khóa bí mật nào (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `GOOGLE_CLIENT_SECRET`, `FACEBOOK_CLIENT_SECRET`, `MAIL_PASSWORD`, `CHATBOT_API_KEY`) trong mã nguồn Git; bắt buộc đọc qua `.env` và `config/services.php`.
- Đơn vị tiền tệ mặc định của hệ thống là **VNĐ (`vnd`)**, giá trị lưu `DECIMAL(14, 2)`. Vì Stripe coi `vnd` là đơn vị tiền tệ không có chữ số thập phân (zero-decimal currency), Backend phải truyền số nguyên VNĐ chính xác khi tạo Checkout Session.
- Tài khoản bị khóa (`is_active = false`) bị chặn tại mọi endpoint có middleware `active` (`EnsureUserIsActive`) và trả về HTTP `403`.
- Cấu trúc dữ liệu `products` (với cột `specifications` kiểu JSON) và `product_variants` (với `color`, `size`, `sku`, `price`, `sale_price`, `stock`) được thiết kế dùng chung linh hoạt cho cả **xe đạp nguyên chiếc** và **linh kiện/phụ tùng xe đạp**.

### 2.6. Giả định & Phụ thuộc
- Môi trường phát triển có kết nối Internet để gọi Google/Facebook OAuth, Stripe Test API, Mailtrap SMTP và AI LLM API (nếu bật).
- Để kiểm thử Stripe Webhook trên máy local (`http://localhost:8000/api/v1/payments/stripe/webhook`), lập trình viên sử dụng **Stripe CLI** (`stripe listen --forward-to ...`) hoặc tunnel (ngrok/Cloudflare Tunnel).
- Trình duyệt khách hàng bật `localStorage` để lưu `access_token`, thông tin người dùng đăng nhập và `session_token` của Chatbot.

---

## 3. Mô hình hóa hệ thống & Biểu đồ luồng nghiệp vụ

### 3.1. Sơ đồ Use Case tổng quát

```mermaid
flowchart LR
    Guest(["Khách vãng lai (Guest)"])
    User(["Khách hàng (User)"])
    Admin(["Quản trị viên (Admin)"])
    Stripe(["Stripe Gateway"])

    subgraph AUTH["Phân hệ Xác thực & Tài khoản"]
        UC1["Đăng ký & Xác thực Email (Mailtrap)"]
        UC2["Đăng nhập (Email / Google / Facebook)"]
        UC3["Quên & Đặt lại mật khẩu (Mailtrap)"]
        UC4["Quản lý hồ sơ & Đổi mật khẩu"]
    end

    subgraph SHOP["Phân hệ Mua sắm Xe đạp & Linh kiện"]
        UC5["Xem, Tìm kiếm & Lọc xe đạp / linh kiện"]
        UC6["Xem chi tiết, Thông số & Chọn biến thể"]
        UC7["Chat với Chatbot tư vấn xe & linh kiện"]
        UC8["Quản lý giỏ hàng"]
        UC9["Đặt hàng & Thanh toán (Stripe / COD)"]
        UC10["Xem lịch sử & Hủy đơn hàng"]
        UC11["Đánh giá sản phẩm đã mua"]
    end

    subgraph ADM["Phân hệ Quản trị VeloZone (Admin)"]
        UC12["Xem Dashboard thống kê"]
        UC13["Quản lý Danh mục & Thương hiệu"]
        UC14["Quản lý Sản phẩm (Xe/Linh kiện), Ảnh & Biến thể"]
        UC15["Quản lý & Cập nhật Đơn hàng"]
        UC16["Quản lý Người dùng & Phân quyền"]
        UC17["Kiểm duyệt Đánh giá"]
        UC18["Quản lý FAQ Chatbot"]
    end

    Guest --> UC1
    Guest --> UC2
    Guest --> UC3
    Guest --> UC5
    Guest --> UC6
    Guest --> UC7

    User -. "Kế thừa quyền Guest" .-> Guest
    User --> UC4
    User --> UC8
    User --> UC9
    User --> UC10
    User --> UC11

    Stripe --> UC9

    Admin --> UC2
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14
    Admin --> UC15
    Admin --> UC16
    Admin --> UC17
    Admin --> UC18
```

### 3.2. Sơ đồ máy trạng thái đơn hàng (Order State Diagram)
Tuân thủ quy tắc nghiệp vụ `BR-ORD-02`, `BR-ORD-03`, `BR-PAY-01` và `BR-PAY-03`:

```mermaid
stateDiagram-v2
    [*] --> pending : Tạo đơn hàng\n(COD: trừ kho ngay, unpaid)\n(Stripe: chờ thanh toán, unpaid)

    pending --> confirmed : Admin xác nhận đơn\n(hoặc Stripe Webhook paid + xác nhận)
    pending --> cancelled : User tự hủy đơn\nhoặc Admin hủy đơn\nhoặc Stripe session hết hạn/thất bại

    confirmed --> shipping : Admin chuyển giao vận\n(Gửi mail Mailtrap)
    confirmed --> cancelled : Admin hủy đơn trước khi giao\n(Hoàn tồn kho + Gửi mail Mailtrap)

    shipping --> completed : Giao hàng thành công\n(COD: payment_status=paid)\n(Mở quyền đánh giá sản phẩm)

    completed --> [*]
    cancelled --> [*]

    note right of cancelled
        Nếu đơn đã trừ tồn kho trước đó,
        hệ thống tự động cộng hoàn stock
        cho từng biến thể trong DB Transaction.
    end note
```

### 3.3. Các sơ đồ tuần tự luồng nghiệp vụ trọng tâm (Sequence Diagrams)

#### Luồng 1: Đăng ký tài khoản & Xác thực Email (Mailtrap)
```mermaid
sequenceDiagram
    actor G as Guest (React SPA)
    participant BE as Laravel API
    participant DB as MySQL
    participant MT as Mailtrap SMTP

    G->>BE: POST /api/v1/auth/register (name, email, password)
    BE->>DB: Kiểm tra email duy nhất (BR-AUTH-01)
    alt Email đã tồn tại
        BE-->>G: 422 Unprocessable Entity (errors.email)
    else Hợp lệ
        BE->>DB: Tạo user (password Bcrypt 12 rounds, role='user', is_active=true)
        BE->>DB: Tạo/lưu token xác thực email có thời hạn
        BE->>MT: Gửi Email xác thực VeloZone chứa link/token
        Note over BE,MT: Lỗi gửi mail được ghi log, không làm sập API (BR-MAIL-02)
        BE-->>G: 201 Created (Thông báo kiểm tra email)
        G->>G: Mở link xác thực từ Mailtrap (/verify-email?token=...)
        G->>BE: POST /api/v1/auth/verify-email (token)
        BE->>DB: Xác thực token & cập nhật email_verified_at = NOW()
        BE-->>G: 200 OK (Xác thực thành công)
    end
```

#### Luồng 2: Đăng nhập mạng xã hội (Google / Facebook OAuth 2.0)
```mermaid
sequenceDiagram
    actor G as Guest (React SPA)
    participant BE as Laravel API (Socialite)
    participant OAuth as Google / Facebook
    participant DB as MySQL

    G->>BE: GET /api/v1/auth/{provider}
    BE-->>G: 302 Redirect tới trang ủy quyền OAuth
    G->>OAuth: Đăng nhập & cấp quyền email/profile
    OAuth-->>BE: GET /api/v1/auth/{provider}/callback?code=...
    BE->>OAuth: Đổi code lấy thông tin user (provider_id, email, name, avatar)
    BE->>DB: Tìm social_accounts(provider, provider_id) hoặc users(email)
    alt Tài khoản đã tồn tại nhưng is_active = false
        BE-->>G: Redirect /login?error=account_locked (BR-AUTH-02)
    else Chưa có user
        BE->>DB: Tạo user (password=NULL, email_verified_at=NOW()) & tạo social_accounts
    else Đã có user cùng email
        BE->>DB: Liên kết thêm bản ghi social_accounts (BR-AUTH-03)
    end
    BE->>DB: Tạo Sanctum Personal Access Token
    BE-->>G: 302 Redirect tới FRONTEND_URL/oauth/callback?token=<access_token>
    G->>G: Lưu token vào localStorage (useAuthStore)
    G->>BE: GET /api/v1/profile (Authorization: Bearer token)
    BE-->>G: 200 OK (Thông tin user + role)
    G->>G: Lưu user vào store & điều hướng về "/" hoặc "/admin"
```

#### Luồng 3: Giỏ hàng -> Đặt hàng -> Thanh toán Stripe Checkout & Webhook
```mermaid
sequenceDiagram
    actor U as User (React SPA)
    participant BE as Laravel API
    participant DB as MySQL
    participant ST as Stripe Gateway
    participant MT as Mailtrap SMTP

    U->>BE: POST /api/v1/orders (receiver_info, payment_method='stripe')
    BE->>DB: BEGIN TRANSACTION + Lock product_variants (FOR UPDATE)
    BE->>DB: Kiểm tra giỏ hàng không rỗng, sản phẩm is_active=true, quantity <= stock
    alt Hết hàng hoặc giỏ rỗng
        BE->>DB: ROLLBACK
        BE-->>U: 400 / 422 Lỗi tồn kho hoặc giỏ hàng rỗng
    else Hợp lệ
        BE->>DB: Tính effective_price, subtotal, shipping_fee (>=5tr miễn phí), total_amount
        BE->>DB: Tạo orders (status='pending', payment_status='unpaid') & order_items (snapshot)
        BE->>DB: COMMIT
        BE-->>U: 201 Created (order_code, total_amount)
    end

    U->>BE: POST /api/v1/payments/stripe/checkout (order_code)
    BE->>ST: Tạo Stripe Checkout Session (metadata: order_code, line_items, success_url, cancel_url)
    ST-->>BE: Trả về session_id & checkout_url
    BE->>DB: Lưu bản ghi payments (provider='stripe', session_id, status='pending')
    BE-->>U: 200 OK (checkout_url)

    U->>ST: Chuyển hướng tới checkout_url & nhập thẻ thanh toán
    ST-->>U: Redirect về FRONTEND_URL/checkout/success?order_code=...

    par Xử lý bất đồng bộ phía Server (Tin cậy tuyệt đối - BR-PAY-01)
        ST->>BE: POST /api/v1/payments/stripe/webhook (Header: Stripe-Signature)
        BE->>BE: Xác thực chữ ký Webhook bằng STRIPE_WEBHOOK_SECRET
        alt Chữ ký không hợp lệ
            BE-->>ST: 400 Bad Request
        else Hợp lệ (checkout.session.completed)
            BE->>DB: Kiểm tra Idempotency (payment_status == 'paid'?) (BR-PAY-02)
            alt Đã xử lý trước đó
                BE-->>ST: 200 OK (Bỏ qua xử lý trùng)
            else Chưa xử lý
                BE->>DB: BEGIN TRANSACTION
                BE->>DB: Trừ stock của từng variant trong order_items (BR-PAY-03)
                BE->>DB: Cập nhật orders.payment_status = 'paid'
                BE->>DB: Cập nhật payments (status='succeeded', transaction_id, raw_response)
                BE->>DB: Xóa cart_items của user
                BE->>DB: COMMIT
                BE->>MT: Gửi email xác nhận đơn hàng & biên lai (BR-MAIL-01)
                BE-->>ST: 200 OK
            end
        end
    end
```

#### Luồng 4: Hủy đơn hàng & Hoàn trả tồn kho
```mermaid
sequenceDiagram
    actor U as User / Admin
    participant BE as Laravel API
    participant DB as MySQL
    participant MT as Mailtrap SMTP

    U->>BE: POST /api/v1/orders/{order_code}/cancel (User)\nhoặc PATCH /api/v1/admin/orders/{id}/status (Admin: cancelled)
    BE->>DB: Truy vấn đơn hàng + order_items
    alt User hủy khi status != 'pending' HOẶC Admin hủy khi status là shipping/completed/cancelled
        BE-->>U: 400 / 422 Không thể hủy đơn ở trạng thái hiện tại (BR-ORD-02, BR-ORD-03)
    else Cho phép hủy
        BE->>DB: BEGIN TRANSACTION
        BE->>DB: Cập nhật orders.status = 'cancelled'
        opt Đơn đã từng trừ tồn kho (COD hoặc Stripe đã paid)
            BE->>DB: Cộng hoàn stock cho từng product_variants (BR-ORD-03)
        end
        BE->>DB: COMMIT
        BE->>MT: Gửi email thông báo hủy đơn hàng
        BE-->>U: 200 OK (Đã hủy đơn hàng thành công)
    end
```

#### Luồng 5: Chatbot tư vấn chọn xe đạp & linh kiện tương thích
```mermaid
sequenceDiagram
    actor C as Guest / User (ChatbotWidget)
    participant BE as Laravel API (ChatbotController)
    participant CS as ChatbotService
    participant DB as MySQL (faqs, products, chat_*)
    participant LLM as AI LLM (Tùy chọn)

    C->>BE: POST /api/v1/chatbot/message (session_token?, message)
    BE->>DB: Tìm hoặc khởi tạo chat_sessions (tạo UUID session_token nếu chưa có)
    BE->>DB: Lưu tin nhắn người dùng vào chat_messages (sender='user')
    BE->>CS: reply(message, session)
    CS->>DB: Tra cứu FAQs đang hoạt động (is_active=true)
    CS->>DB: Truy vấn xe đạp & linh kiện (bánh, đĩa, bộ đề...) có is_active=true & stock > 0 (BR-BOT-02)
    alt CHATBOT_PROVIDER là LLM (Gemini / OpenAI)
        CS->>LLM: Gửi System Prompt VeloZone (BR-BOT-01) + FAQ + Sản phẩm khớp tiêu chí + Lịch sử chat
        LLM-->>CS: Trả về câu trả lời tư vấn + danh sách product_ids gợi ý
    else CHATBOT_PROVIDER là rule_based
        CS->>CS: Khớp FAQ / Trích xuất ý định (chọn xe theo chiều cao-ngân sách HOẶC chọn linh kiện bánh-đĩa-líp) -> Lọc sản phẩm
    end
    CS-->>BE: { session_token, reply, suggested_products[] }
    BE->>DB: Lưu câu trả lời Bot + suggested_product_ids vào chat_messages (sender='bot')
    BE-->>C: 200 OK (Hiển thị tin nhắn & thẻ sản phẩm có link /products/{slug})
```

---

## 4. Đặc tả yêu cầu chức năng chi tiết (Functional Requirements)

---

### 4.1. Phân hệ Xác thực & Tài khoản (`AUTH`)

#### `FR-AUTH-01`: Đăng ký tài khoản & Xác thực Email
- **Tác nhân:** Guest.
- **API & Màn hình:** `POST /api/v1/auth/register`, `POST /api/v1/auth/verify-email` | FE: `/register`, `/verify-email`.
- **Tiền điều kiện:** Người dùng chưa đăng nhập.
- **Hậu điều kiện:** Tài khoản mới được lưu trong bảng `users` với mật khẩu đã băm Bcrypt (`BCRYPT_ROUNDS=12`), `role='user'`, `is_active=true`; email xác thực được gửi qua **Mailtrap**; khi xác thực xong `email_verified_at` được cập nhật.
- **Luồng chính (Main Flow):**
  1. Guest truy cập `/register`, nhập Họ tên (`name`), Email (`email`), Mật khẩu (`password`), Xác nhận mật khẩu (`password_confirmation`).
  2. Frontend kiểm tra định dạng cơ bản và gửi `POST /api/v1/auth/register`.
  3. Backend validate dữ liệu: `name` bắt buộc (tối đa 255 ký tự), `email` đúng định dạng và duy nhất trong `users` (`BR-AUTH-01`), `password` tối thiểu 8 ký tự và khớp `password_confirmation`.
  4. Backend tạo bản ghi `users`, sinh token xác thực email và gửi email xác nhận từ **VeloZone** qua Mailtrap (`BR-MAIL-01`).
  5. Backend trả về `201 Created` cùng thông báo kiểm tra hộp thư.
  6. Guest mở link xác thực từ email -> Frontend gọi `POST /api/v1/auth/verify-email` kèm `token` -> Backend xác nhận hợp lệ và cập nhật `email_verified_at`.
- **Luồng thay thế (Alternate Flows):**
  - **A1 (Lỗi gửi mail tạm thời):** Nếu Mailtrap không phản hồi, Backend ghi log lỗi nhưng không làm sập luồng tạo tài khoản (`BR-MAIL-02`), cho phép gửi lại email xác thực.
- **Luồng ngoại lệ (Exception Flows):**
  - **E1:** Email đã tồn tại -> Trả về `422` kèm `errors.email`.
  - **E2:** Mật khẩu yếu hoặc không khớp -> Trả về `422` kèm `errors.password`.
  - **E3:** Token xác thực email sai hoặc hết hạn -> Trả về `400` kèm thông báo lỗi rõ ràng.

#### `FR-AUTH-02`: Đăng nhập bằng Email & Mật khẩu
- **Tác nhân:** Guest (đăng nhập thành User hoặc Admin).
- **API & Màn hình:** `POST /api/v1/auth/login` | FE: `/login`.
- **Tiền điều kiện:** Người dùng có tài khoản đã đăng ký mật khẩu và `is_active = true`.
- **Hậu điều kiện:** Hệ thống cấp Sanctum Bearer Token (`access_token`) và trả về thông tin người dùng kèm `role`.
- **Luồng chính:**
  1. Người dùng nhập `email` và `password` tại `/login`.
  2. Backend kiểm tra email tồn tại và đối chiếu mật khẩu đã băm (`Hash::check`).
  3. Backend kiểm tra trạng thái tài khoản `is_active == true` (`BR-AUTH-02`).
  4. Backend tạo Sanctum token và trả về `200 OK` gồm `access_token` và `user` (`id`, `name`, `email`, `role`, `avatar_url`, `phone`, `address`).
  5. Frontend lưu token và user vào `useAuthStore` (`localStorage`), đồng bộ giỏ hàng (`GET /api/v1/cart`), và điều hướng:
     - Nếu có trang trước đó (`location.state.from`): quay về trang đó.
     - Nếu `role === 'admin'`: chuyển tới `/admin`.
     - Mặc định: chuyển tới `/`.
- **Luồng ngoại lệ:**
  - **E1:** Sai email hoặc mật khẩu -> Trả về `401 Unauthorized` ("Email hoặc mật khẩu không chính xác").
  - **E2:** Tài khoản bị khóa (`is_active = false`) -> Trả về `403 Forbidden` ("Tài khoản của bạn đã bị khóa...").
  - **E3:** Tài khoản chỉ tạo qua OAuth (`password = NULL`) -> Thông báo yêu cầu đăng nhập bằng Google/Facebook hoặc dùng chức năng Quên mật khẩu để đặt mật khẩu.

#### `FR-AUTH-03`: Đăng nhập mạng xã hội (Google & Facebook OAuth 2.0)
- **Tác nhân:** Guest.
- **API & Màn hình:** `GET /api/v1/auth/google`, `GET /api/v1/auth/google/callback`, `GET /api/v1/auth/facebook`, `GET /api/v1/auth/facebook/callback` | FE: Nút OAuth tại `/login`, `/register` và trang xử lý `/oauth/callback`.
- **Tiền điều kiện:** Cấu hình hợp lệ `GOOGLE_*` / `FACEBOOK_*` trong `.env`.
- **Hậu điều kiện:** Tài khoản được tạo mới hoặc liên kết trong `social_accounts`; người dùng được đăng nhập với Sanctum token hợp lệ.
- **Luồng chính:**
  1. Guest nhấn "Đăng nhập bằng Google" hoặc "Đăng nhập bằng Facebook".
  2. Trình duyệt điều hướng tới `/api/v1/auth/{provider}`, Backend dùng Laravel Socialite chuyển hướng tới trang ủy quyền của nhà cung cấp.
  3. Sau khi người dùng đồng ý, nhà cung cấp gọi về `/api/v1/auth/{provider}/callback`.
  4. Backend truy vấn thông tin định danh (`provider_id`, `email`, `name`, `avatar`):
     - Nếu `(provider, provider_id)` đã tồn tại trong `social_accounts` -> lấy user tương ứng.
     - Nếu chưa có nhưng `email` đã tồn tại trong `users` -> liên kết thêm bản ghi `social_accounts` vào user đó (`BR-AUTH-03`).
     - Nếu email chưa tồn tại -> tạo mới `users` với `password = NULL`, `email_verified_at = now()`, `role = 'user'`, `is_active = true` và tạo `social_accounts`.
  5. Kiểm tra `user.is_active == true`; cấp Sanctum token và redirect về `{FRONTEND_URL}/oauth/callback?token=...`.
  6. Trang `OAuthCallbackPage` đọc `token`, lưu vào `useAuthStore`, gọi `GET /api/v1/profile` để nạp đầy đủ `user` (bao gồm `role`), sau đó điều hướng về `/` (hoặc `/admin` nếu là admin).
- **Luồng ngoại lệ:**
  - **E1:** Người dùng từ chối cấp quyền tại Google/Facebook -> Redirect về `/login?error=oauth_cancelled` và hiển thị thông báo.
  - **E2:** Tài khoản liên kết đang bị khóa (`is_active = false`) -> Redirect về `/login?error=account_locked`.
  - **E3:** Nhà cung cấp Facebook không trả về email -> Redirect về `/login?error=missing_email` và hướng dẫn cấp quyền email.

#### `FR-AUTH-04`: Quên mật khẩu & Đặt lại mật khẩu
- **Tác nhân:** Guest.
- **API & Màn hình:** `POST /api/v1/auth/forgot-password`, `POST /api/v1/auth/reset-password` | FE: `/forgot-password`, `/reset-password`.
- **Tiền điều kiện:** Email tồn tại trong hệ thống.
- **Hậu điều kiện:** Mật khẩu mới được cập nhật; token đặt lại bị xóa (chỉ dùng 1 lần).
- **Luồng chính:**
  1. Guest truy cập `/forgot-password`, nhập email và gửi `POST /api/v1/auth/forgot-password`.
  2. Backend kiểm tra email, sinh token ngẫu nhiên an toàn lưu vào `password_reset_tokens` (hiệu lực **15 phút** theo `BR-AUTH-04`) và gửi link `{FRONTEND_URL}/reset-password?token=...&email=...` qua **Mailtrap** (`BR-MAIL-01`).
  3. Backend trả về `200 OK` (thông báo chung tránh lộ thông tin email tồn tại hay không).
  4. Guest mở link từ email, nhập mật khẩu mới và xác nhận mật khẩu mới tại `/reset-password`.
  5. Frontend gửi `POST /api/v1/auth/reset-password` (`email`, `token`, `password`, `password_confirmation`).
  6. Backend kiểm tra token khớp và còn hạn <= 15 phút -> cập nhật `users.password`, xóa bản ghi trong `password_reset_tokens` và trả về `200 OK`.
- **Luồng ngoại lệ:**
  - **E1:** Token sai, đã sử dụng hoặc quá 15 phút -> Trả về `400 Bad Request` ("Liên kết đặt lại mật khẩu không hợp lệ hoặc đã hết hạn").
  - **E2:** Mật khẩu mới không đạt yêu cầu (< 8 ký tự hoặc không khớp xác nhận) -> Trả về `422`.

#### `FR-AUTH-05`: Đăng xuất
- **Tác nhân:** User, Admin.
- **API:** `POST /api/v1/auth/logout`.
- **Luồng chính:**
  1. Người dùng nhấn nút "Đăng xuất" trên Header hoặc Admin Sidebar.
  2. Frontend gọi `POST /api/v1/auth/logout` với Bearer Token.
  3. Backend xóa `currentAccessToken()` trong bảng `personal_access_tokens` và trả về `200 OK`.
  4. Frontend xóa `access_token`, `auth_user` khỏi `localStorage`, xóa state `useAuthStore` & `useCartStore`, và điều hướng về `/login` hoặc `/`.

#### `FR-AUTH-06`: Quản lý hồ sơ cá nhân & Đổi mật khẩu
- **Tác nhân:** User, Admin.
- **API & Màn hình:** `GET /api/v1/profile`, `PUT /api/v1/profile`, `PUT /api/v1/profile/password` | FE: `/profile`.
- **Tiền điều kiện:** Đã đăng nhập và `is_active = true`.
- **Luồng chính (Xem & Cập nhật hồ sơ):**
  1. Người dùng mở `/profile`, Frontend gọi `GET /api/v1/profile` để hiển thị `name`, `email` (chỉ đọc), `phone`, `address`, `avatar_url`, các tài khoản Google/Facebook đã liên kết.
  2. Người dùng chỉnh sửa họ tên, số điện thoại (tối đa 20 ký tự), địa chỉ mặc định, hoặc tải lên/cập nhật ảnh đại diện -> gọi `PUT /api/v1/profile`.
  3. Backend validate, lưu thay đổi và trả về thông tin user mới; Frontend đồng bộ `useAuthStore`.
- **Luồng chính (Đổi mật khẩu):**
  1. Người dùng nhập `current_password`, `password`, `password_confirmation` và gửi `PUT /api/v1/profile/password`.
  2. Backend kiểm tra `current_password` khớp với mật khẩu hiện tại (nếu tài khoản Social chưa có mật khẩu thì cho phép thiết lập mật khẩu mới không cần `current_password`), cập nhật mật khẩu mới và trả về `200 OK`.
- **Luồng ngoại lệ:**
  - **E1:** Nhập sai mật khẩu hiện tại -> Trả về `422` ("Mật khẩu hiện tại không đúng").
  - **E2:** File ảnh đại diện không đúng định dạng (`jpg`, `png`, `webp`) hoặc vượt quá 2MB -> Trả về `422`.

---

### 4.2. Phân hệ Khám phá Sản phẩm (Xe đạp & Linh kiện) & Đánh giá (`STOREFRONT`)

#### `FR-USR-01`: Xem Trang chủ (Home Page)
- **Tác nhân:** Guest, User, Admin.
- **API & Màn hình:** `GET /api/v1/categories`, `GET /api/v1/brands`, `GET /api/v1/products` | FE: `/`.
- **Luồng chính:**
  1. Người dùng truy cập `/`.
  2. Trang chủ hiển thị Hero Banner giới thiệu **VeloZone** (Xe đạp chính hãng & Linh kiện nâng cấp/thay thế), nút hành động tới `/products`, khối cam kết dịch vụ (Miễn phí vận chuyển >= 5.000.000đ, Thanh toán Stripe, Chatbot AI 24/7).
  3. Hiển thị danh mục nổi bật bao gồm cả **nhóm Xe đạp** (MTB, Road, City, Trẻ em) và **nhóm Linh kiện – Phụ tùng** (Bánh xe & Lốp, Đĩa phanh & Phanh, Đĩa líp & Bộ truyền động, Yên & Bàn đạp...), danh sách thương hiệu (Giant, Trek, Specialized, Trinx, Shimano, SRAM, Continental...).
  4. Hiển thị khu vực **Xe đạp & Linh kiện mới nhất** và **Sản phẩm bán chạy**.
  5. Nhấn vào danh mục sẽ điều hướng sang `/products?category_id=...`; nhấn vào sản phẩm điều hướng sang `/products/{slug}`.

#### `FR-USR-02`: Danh sách, Tìm kiếm, Lọc, Sắp xếp & Phân trang Sản phẩm
- **Tác nhân:** Guest, User, Admin.
- **API & Màn hình:** `GET /api/v1/products` | FE: `/products`.
- **Tham số truy vấn hỗ trợ:**
  - `search`: Từ khóa tìm kiếm theo tên xe/linh kiện, mô tả, thương hiệu hoặc mã SKU (VD: `"đĩa phanh 160"`, `"bánh 29"`, `"Giant Talon"`, `"Shimano"`).
  - `category_id` (hoặc `category_slug`): Lọc theo danh mục xe đạp hoặc danh mục linh kiện (bánh xe, đĩa phanh, bộ truyền động...).
  - `brand_id` (hoặc `brand_slug`): Lọc theo thương hiệu (hãng xe hoặc hãng linh kiện như Shimano, SRAM, Tektro, Maxxis...).
  - `min_price`, `max_price`: Khoảng giá (tính theo giá hiệu lực `effective_price` của biến thể).
  - `size`: Lọc theo kích thước / quy cách (`S`, `M`, `L`, `27.5in`, `29in`, `700c`, `160mm`, `180mm`, `11-36T`...).
  - `color`: Lọc theo màu sắc / phiên bản.
  - `sort`: Sắp xếp (`newest`, `price_asc`, `price_desc`, `bestseller`).
  - `page`, `limit`: Phân trang (mặc định `limit = 12`, giới hạn `1 <= limit <= 50`).
- **Luồng chính:**
  1. Người dùng vào `/products` hoặc nhập từ khóa trên thanh tìm kiếm Header.
  2. Hệ thống chỉ truy vấn sản phẩm đang kinh doanh (`products.is_active = true`, `deleted_at IS NULL`, thuộc danh mục & thương hiệu đang hoạt động theo `BR-PROD-03`).
  3. Mỗi thẻ sản phẩm (`ProductCard`) hiển thị: ảnh đại diện (`is_primary = true` hoặc ảnh đầu tiên), tên sản phẩm, nhãn danh mục (Xe đạp / Linh kiện), thương hiệu, giá bán / giá khuyến mãi thấp nhất và điểm đánh giá trung bình.
  4. Người dùng thay đổi bộ lọc/sắp xếp -> Frontend cập nhật URL query params và gọi lại API.
- **Luồng thay thế:**
  - **A1 (Không có kết quả):** Hiển thị trạng thái rỗng (Empty State) kèm nút "Xóa bộ lọc" và gợi ý mở Chatbot tư vấn.

#### `FR-USR-03`: Xem Chi tiết Sản phẩm & Chọn Biến thể (Xe đạp & Linh kiện)
- **Tác nhân:** Guest, User, Admin.
- **API & Màn hình:** `GET /api/v1/products/{slug}` | FE: `/products/:slug`.
- **Luồng chính:**
  1. Người dùng mở trang chi tiết sản phẩm qua `/products/{slug}`.
  2. Backend trả về thông tin chi tiết kèm: `category`, `brand`, danh sách `images` (sắp theo `sort_order`), danh sách `variants` đang hoạt động, `specifications` JSON, điểm đánh giá trung bình và tổng số lượt đánh giá:
     - *Ví dụ `specifications` cho Xe đạp:* `frame` (khung sườn), `gear` (bộ truyền động), `brake` (phanh), `wheel_size` (cỡ bánh), `weight` (trọng lượng).
     - *Ví dụ `specifications` cho Linh kiện (Bánh, Đĩa, Líp...):* `compatibility` (tương thích MTB/Road/11-speed), `mount_type` (chuẩn lắp đặt: Centerlock / 6-Bolt / Thru-Axle), `diameter_or_teeth` (đường kính 160mm/180mm hoặc số răng 11-42T), `material` (hợp kim nhôm / thép không gỉ / carbon), `weight` (trọng lượng).
  3. Frontend hiển thị thư viện ảnh, bảng thông số kỹ thuật động theo JSON, và bộ chọn biến thể (`VariantSelector`) theo **Màu sắc / Phiên bản** và **Kích thước / Quy cách**.
  4. Khi người dùng chọn biến thể:
     - Tự động cập nhật `sku`, giá gốc `price`, giá khuyến mãi `sale_price` (nếu `0 < sale_price < price`, hiển thị % giảm giá theo `BR-PROD-02`), và số lượng tồn kho `stock`.
     - Cho phép chọn số lượng mua (`1 <= quantity <= stock`).
- **Luồng thay thế & Ngoại lệ:**
  - **A1 (Biến thể hết hàng `stock == 0`):** Vô hiệu hóa nút "Thêm vào giỏ hàng", hiển thị nhãn "Hết hàng".
  - **E1 (Sản phẩm không tồn tại hoặc `is_active = false`):** Backend trả về `404 Not Found`; Frontend hiển thị trang thông báo không tìm thấy sản phẩm kèm nút quay lại `/products`.

#### `FR-USR-04`: Xem & Gửi Đánh giá Sản phẩm (Verified Purchase Review)
- **Tác nhân:** Guest (xem), User (xem & gửi).
- **API & Màn hình:** `GET /api/v1/products/{id}/reviews`, `POST /api/v1/products/{id}/reviews` | FE: Khu vực Đánh giá tại `/products/:slug`.
- **Tiền điều kiện (để gửi đánh giá):** User đã đăng nhập, có ít nhất 1 đơn hàng ở trạng thái `completed` chứa biến thể thuộc sản phẩm đó (`BR-REV-01`), và chưa từng đánh giá sản phẩm đó (`BR-REV-02`, ràng buộc DB `UNIQUE(user_id, product_id)`).
- **Luồng chính:**
  1. Khi mở trang chi tiết sản phẩm, hệ thống tải danh sách đánh giá có `is_visible = true` (phân trang, mới nhất trước), kèm điểm trung bình (1–5 sao) và phân bố số sao.
  2. User đủ điều kiện thấy biểu mẫu đánh giá: chọn số sao (`rating` nguyên từ `1` đến `5`) và nhập nhận xét (`comment`, tùy chọn, tối đa 1000 ký tự).
  3. Frontend gửi `POST /api/v1/products/{id}/reviews`.
  4. Backend kiểm tra điều kiện mua hàng hoàn thành (`BR-REV-01`) và chưa trùng đánh giá (`BR-REV-02`) -> lưu vào bảng `reviews` (`is_visible = true`) và trả về `201 Created`.
  5. Danh sách đánh giá và điểm trung bình được cập nhật ngay trên giao diện.
- **Luồng ngoại lệ:**
  - **E1:** User chưa mua sản phẩm hoặc đơn chưa `completed` -> Trả về `403 Forbidden`.
  - **E2:** User đã đánh giá sản phẩm này trước đó -> Trả về `409 Conflict` / `422`.
  - **E3:** `rating` ngoài khoảng `1..5` -> Trả về `422`.

---

### 4.3. Phân hệ Giỏ hàng, Đặt hàng & Thanh toán (`ORDER & PAYMENT`)

#### `FR-USR-05`: Quản lý Giỏ hàng (Shopping Cart)
- **Tác nhân:** User.
- **API & Màn hình:** `GET /api/v1/cart`, `POST /api/v1/cart/items`, `PUT /api/v1/cart/items/{id}`, `DELETE /api/v1/cart/items/{id}` | FE: `/cart`, badge số lượng trên Header.
- **Tiền điều kiện:** User đã đăng nhập và `is_active = true`. (Nếu Guest bấm "Thêm vào giỏ", Frontend điều hướng tới `/login` kèm `state.from` để quay lại trang sản phẩm sau khi đăng nhập).
- **Hậu điều kiện:** Dữ liệu giỏ hàng (có thể chứa đồng thời cả xe đạp và nhiều linh kiện/phụ tùng khác nhau) được lưu bền vững trong `carts` và `cart_items`.
- **Luồng chính:**
  1. **Thêm vào giỏ (`POST /cart/items`):** User chọn biến thể (`variant_id`) và `quantity >= 1`. Backend kiểm tra biến thể & sản phẩm còn hoạt động (`is_active = true`), cộng dồn số lượng nếu biến thể đã có trong giỏ và đảm bảo `total_quantity <= variant.stock` (`BR-PROD-03`).
  2. **Xem giỏ hàng (`GET /cart`):** Trả về danh sách item gồm tên sản phẩm, màu/kích cỡ-quy cách, ảnh đại diện, `unit_price` (`effective_price`), `quantity`, `line_total`, `stock` hiện tại và `subtotal`.
  3. **Cập nhật số lượng (`PUT /cart/items/{id}`):** User tăng/giảm số lượng; Backend kiểm tra quyền sở hữu giỏ và `1 <= quantity <= stock`.
  4. **Xóa sản phẩm (`DELETE /cart/items/{id}`):** Xóa item khỏi `cart_items` và tính lại `subtotal` + `totalQuantity` trong `useCartStore`.
- **Luồng ngoại lệ:**
  - **E1:** Số lượng yêu cầu vượt quá `variant.stock` -> Trả về `422` kèm tồn kho tối đa hiện có.
  - **E2:** Sản phẩm bị Admin ẩn hoặc hết hàng sau khi đã thêm vào giỏ -> Hiển thị cảnh báo trên `/cart` và chặn Checkout tới khi điều chỉnh/xóa item không hợp lệ.

#### `FR-USR-06`: Đặt hàng (Checkout – Stripe & COD)
- **Tác nhân:** User.
- **API & Màn hình:** `POST /api/v1/orders` | FE: `/checkout`.
- **Tiền điều kiện:** User đã đăng nhập, giỏ hàng có ít nhất 1 sản phẩm hợp lệ và đủ tồn kho.
- **Hậu điều kiện:**
  - Tạo bản ghi `orders` với `order_code` duy nhất (VD: `VZ-20261215-XXXXXX`), `status = 'pending'`, `payment_status = 'unpaid'`.
  - Tạo các bản ghi `order_items` lưu snapshot `product_name`, `variant_info`, `unit_price`, `quantity`, `total_price` (`BR-ORD-01`).
  - Nếu `payment_method == 'cod'`: trừ `stock` ngay trong DB Transaction (`BR-PAY-03`), xóa giỏ hàng và gửi email xác nhận qua **Mailtrap** (`BR-MAIL-01`).
  - Nếu `payment_method == 'stripe'`: trả về thông tin đơn hàng để Frontend gọi ngay `FR-USR-07` tạo phiên thanh toán Stripe.
- **Luồng chính:**
  1. User truy cập `/checkout`; form tự điền sẵn `receiver_name`, `receiver_phone`, `shipping_address` từ hồ sơ cá nhân (cho phép chỉnh sửa).
  2. User nhập ghi chú (`note`, tùy chọn – VD: yêu cầu lắp sẵn đĩa phanh/bánh xe) và chọn phương thức thanh toán: **Stripe (Thẻ quốc tế/trực tuyến)** hoặc **COD (Thanh toán khi nhận hàng)**.
  3. Hệ thống hiển thị bảng tóm tắt: `subtotal`, `shipping_fee` (**Miễn phí** nếu `subtotal >= 5.000.000 VNĐ`, ngược lại áp dụng phí chuẩn — `BR-ORD-04`), và `total_amount = subtotal + shipping_fee`.
  4. User nhấn "Đặt hàng" -> Frontend gọi `POST /api/v1/orders`.
  5. Backend mở **DB Transaction** và khóa dòng (`lockForUpdate()`) các `product_variants` tương ứng để chống bán vượt tồn kho (race condition).
  6. Backend kiểm tra lại `is_active` và `stock >= quantity`, tính lại toàn bộ số tiền phía server, tạo `orders` và `order_items`, commit Transaction và trả về `201 Created`.
- **Luồng ngoại lệ:**
  - **E1:** Giỏ hàng trống -> Trả về `400 Bad Request`.
  - **E2:** Một biến thể vừa hết hàng -> Rollback Transaction, trả về `409 Conflict` / `422`.
  - **E3:** Thiếu thông tin người nhận hoặc SĐT sai định dạng -> Trả về `422`.

#### `FR-USR-07`: Thanh toán trực tuyến qua Stripe & Xử lý Webhook
- **Tác nhân:** User, Stripe Gateway.
- **API & Màn hình:** `POST /api/v1/payments/stripe/checkout`, `POST /api/v1/payments/stripe/webhook` | FE: `/checkout`, `/checkout/success`, `/checkout/cancel`.
- **Tiền điều kiện:** Đã có đơn hàng hợp lệ thuộc User hiện tại với `payment_method = 'stripe'` và `payment_status != 'paid'`.
- **Hậu điều kiện:** Thanh toán được đối soát phía server qua Webhook; `orders.payment_status = 'paid'`, `payments.status = 'succeeded'`, tồn kho được trừ chính xác đúng 1 lần, giỏ hàng được làm sạch, email biên lai được gửi qua Mailtrap.
- **Luồng chính:**
  1. Ngay sau khi `POST /orders` trả về `order_code`, Frontend gọi `POST /api/v1/payments/stripe/checkout` kèm `order_code`.
  2. Backend kiểm tra quyền sở hữu đơn hàng, gọi `StripeService` tạo **Stripe Checkout Session** (`mode = 'payment'`, `currency = 'vnd'`, `metadata = ['order_code' => ...]`, `success_url`, `cancel_url`).
  3. Backend lưu bản ghi `payments` (`provider = 'stripe'`, `session_id`, `amount`, `currency = 'vnd'`, `status = 'pending'`) và trả về `checkout_url`.
  4. Frontend chuyển hướng trình duyệt sang `checkout_url` của Stripe.
  5. Khách hàng nhập thông tin thẻ test Stripe và xác nhận thanh toán.
  6. Stripe chuyển hướng trình duyệt về `/checkout/success?order_code=...`; Frontend gọi `GET /orders/{order_code}` để hiển thị kết quả xác nhận.
  7. Đồng thời, Stripe gửi HTTP POST sự kiện `checkout.session.completed` tới `POST /api/v1/payments/stripe/webhook` kèm header `Stripe-Signature`.
  8. Backend xác thực chữ ký bằng `STRIPE_WEBHOOK_SECRET` (`BR-PAY-01`), kiểm tra Idempotency (`BR-PAY-02`): nếu đơn chưa `paid`, mở DB Transaction -> khóa & trừ `stock` từng biến thể (`BR-PAY-03`) -> cập nhật `orders.payment_status = 'paid'` -> cập nhật `payments` (`status = 'succeeded'`, `transaction_id`, `raw_response`) -> xóa giỏ hàng -> gửi email biên lai VeloZone qua Mailtrap (`BR-MAIL-01`).
- **Luồng thay thế:**
  - **A1 (Người dùng hủy trên trang Stripe):** Stripe redirect về `/checkout/cancel?order_code=...`; đơn giữ trạng thái `pending` + `unpaid`, cho phép bấm "Thanh toán lại" hoặc xem đơn hàng.
  - **A2 (Sự kiện `checkout.session.expired` / `payment_intent.payment_failed`):** Webhook cập nhật `payments.status = 'failed'`, `orders.payment_status = 'failed'`, không trừ kho.
- **Luồng ngoại lệ:**
  - **E1 (Chữ ký `Stripe-Signature` không hợp lệ):** Trả về `400 Bad Request` và ghi log cảnh báo bảo mật.
  - **E2 (Stripe gửi lặp cùng Webhook):** Phát hiện `payment_status == 'paid'` -> Trả về `200 OK` ngay, không trừ kho lần 2, không gửi mail trùng (`BR-PAY-02`).

#### `FR-USR-08`: Gửi Email giao dịch tự động qua Mailtrap
- **Tác nhân:** Hệ thống, Mailtrap SMTP.
- **Các mẫu Email bắt buộc (`BR-MAIL-01`):**
  1. **Xác nhận đăng ký / Chào mừng tới VeloZone:** Tên khách hàng, đường dẫn xác thực email.
  2. **Quên mật khẩu:** Đường dẫn đặt lại mật khẩu kèm thông báo hiệu lực 15 phút.
  3. **Xác nhận đặt hàng / Biên lai Stripe:** Mã đơn (`order_code`), ngày đặt, thông tin người nhận, bảng chi tiết xe đạp/linh kiện đã đặt, phí vận chuyển, tổng thanh toán, trạng thái thanh toán.
  4. **Cập nhật trạng thái đơn hàng:** Mã đơn, trạng thái mới (`confirmed`, `shipping`, `completed`, `cancelled`), hướng dẫn theo dõi.
- **Quy tắc chịu lỗi (`BR-MAIL-02`):** Các lời gọi gửi mail được bọc `try/catch` (hoặc đẩy vào Laravel Database Queue) để sự cố SMTP không làm sập API nghiệp vụ chính; mọi lỗi được ghi log.

#### `FR-USR-09`: Quản lý Đơn hàng cá nhân (Lịch sử, Chi tiết & Hủy đơn)
- **Tác nhân:** User.
- **API & Màn hình:** `GET /api/v1/orders`, `GET /api/v1/orders/{order_code}`, `POST /api/v1/orders/{order_code}/cancel` | FE: `/orders`.
- **Luồng chính:**
  1. **Danh sách đơn hàng (`GET /orders`):** Hiển thị các đơn hàng của User hiện tại (mới nhất trước), hỗ trợ lọc theo `status` và phân trang.
  2. **Chi tiết đơn hàng (`GET /orders/{order_code}`):** Hiển thị thông tin giao hàng, tiến trình trạng thái đơn, trạng thái thanh toán, danh sách `order_items` (theo snapshot) và lịch sử giao dịch `payments`.
  3. **Hủy đơn hàng (`POST /orders/{order_code}/cancel`):**
     - Chỉ khả dụng khi `status == 'pending'` (`BR-ORD-03`).
     - Mở DB Transaction -> kiểm tra quyền sở hữu và `status == 'pending'` -> chuyển `status = 'cancelled'` -> hoàn trả `stock` nếu đơn đã trừ kho (COD hoặc Stripe đã `paid`) -> gửi email thông báo hủy qua Mailtrap -> trả về `200 OK`.
- **Luồng ngoại lệ:**
  - **E1:** User truy cập `order_code` của người khác -> Trả về `403` hoặc `404`.
  - **E2:** Hủy đơn khi `status != 'pending'` -> Trả về `400 Bad Request`.

---

### 4.4. Phân hệ Chatbot Tư vấn Xe đạp & Linh kiện (`CHATBOT`)

#### `FR-USR-10`: Widget Chatbot nổi & Quản lý Lịch sử Hội thoại
- **Tác nhân:** Guest, User.
- **API & Màn hình:** `GET /api/v1/chatbot/history/{session_token}` | FE: `ChatbotWidget.jsx` gắn cố định trên `MainLayout`.
- **Luồng chính:**
  1. Nút tròn nổi góc dưới bên phải xuất hiện xuyên suốt toàn bộ Storefront **VeloZone**.
  2. Khi mở khung chat, hệ thống kiểm tra `chatbot_session_token` trong `localStorage`:
     - Nếu đã có: gọi `GET /api/v1/chatbot/history/{session_token}` để khôi phục hội thoại kèm thẻ sản phẩm gợi ý.
     - Nếu chưa có: hiển thị lời chào VeloZone và các câu hỏi gợi ý nhanh (VD: *"Tư vấn xe đạp cho người cao 1m65"*, *"Tìm đĩa phanh 160mm cho xe MTB"*, *"Cặp bánh xe 29 inch dưới 3 triệu"*, *"Chính sách bảo hành"*).
  3. Nếu người dùng đã đăng nhập, `chat_sessions.user_id` được gắn với tài khoản hiện tại.

#### `FR-USR-11`: Hỏi đáp FAQ & Tư vấn chọn Xe đạp / Linh kiện thông minh
- **Tác nhân:** Guest, User.
- **API:** `POST /api/v1/chatbot/message`.
- **Đầu vào:** `session_token` (nullable, string <= 100), `message` (required, string <= 1000).
- **Luồng chính:**
  1. Người dùng nhập câu hỏi về:
     - **Chọn xe đạp:** Theo mục đích (địa hình, đua, đi phố, trẻ em), chiều cao (gợi ý size khung/cỡ bánh) và tầm giá.
     - **Chọn linh kiện & phụ tùng:** Theo loại linh kiện (bánh xe, vành, lốp, đĩa phanh 160/180mm, đĩa líp, bộ truyền động Shimano/SRAM, yên, bàn đạp...), thông số tương thích và tầm giá.
     - **Chính sách cửa hàng:** Bảo hành khung/phụ tùng, phí vận chuyển, lắp đặt, thanh toán Stripe/COD.
  2. Backend khởi tạo `chat_sessions` (nếu chưa có `session_token`) và lưu tin nhắn `sender = 'user'` vào `chat_messages`.
  3. `ChatbotService` xử lý theo cấu hình `CHATBOT_PROVIDER` (`rule_based` hoặc LLM `gemini`/`openai`):
     - Khớp câu hỏi với bảng `faqs` (`is_active = true`).
     - Phân tích ý định & tiêu chí, truy vấn các sản phẩm thực tế trong MySQL (cả xe đạp lẫn linh kiện) thỏa `is_active = true` và có ít nhất 1 biến thể `stock > 0` (`BR-BOT-02`).
     - Sinh câu trả lời đúng phạm vi VeloZone (`BR-BOT-01`).
  4. Lưu phản hồi `sender = 'bot'` kèm mảng `suggested_product_ids` vào `chat_messages`.
  5. Trả về `session_token`, `reply` và mảng `suggested_products` (`id`, `name`, `slug`, `thumbnail`, `min_price`) để Widget hiển thị thẻ sản phẩm có link trực tiếp tới `/products/{slug}`.
- **Luồng thay thế & Ngoại lệ:**
  - **A1 (Câu hỏi ngoài phạm vi):** Từ chối lịch sự và định hướng quay lại chủ đề xe đạp, linh kiện hoặc chính sách VeloZone (`BR-BOT-01`).
  - **A2 (Không có sản phẩm khớp ngân sách/thông số):** Thông báo rõ và đề xuất 2–3 mẫu gần nhất đang còn hàng.
  - **E1 (LLM API lỗi/timeout):** Tự động fallback sang cơ chế `rule_based` (FAQ + truy vấn DB trực tiếp) để không gián đoạn trải nghiệm.

---

### 4.5. Phân hệ Quản trị hệ thống (`ADMIN PORTAL`)

*Mọi chức năng trong mục 4.5 yêu cầu tài khoản đăng nhập có `role = 'admin'` và `is_active = true`, được bảo vệ bởi `AdminGuard` (FE) và middleware `['auth:sanctum', 'active', 'admin']` (BE).*

#### `FR-ADM-01`: Dashboard Thống kê & Báo cáo
- **API & Màn hình:** `GET /api/v1/admin/dashboard` | FE: `/admin`.
- **Tham số hỗ trợ:** `from_date`, `to_date`, `period` (`day` | `month` | `year`), `low_stock_threshold` (mặc định `<= 5`).
- **Luồng chính:**
  1. Tổng hợp và hiển thị các KPI (`StatCard`): Tổng doanh thu, Tổng đơn hàng phân bổ theo trạng thái, Tổng khách hàng & khách hàng mới, Số sản phẩm đang kinh doanh (xe đạp & linh kiện).
  2. Biểu đồ doanh thu & số lượng đơn theo thời gian (`RevenueChart`).
  3. Danh sách **Top sản phẩm bán chạy** (cả xe đạp và linh kiện hot).
  4. **Cảnh báo sắp hết hàng:** Danh sách các biến thể (`product_variants`) có `stock <= 5` kèm SKU, màu/quy cách để Admin nhập bổ sung kịp thời.

#### `FR-ADM-02`: Quản lý Danh mục & Thương hiệu
- **API & Màn hình:** `GET/POST/PUT/DELETE /api/v1/admin/categories`, `GET/POST/PUT/DELETE /api/v1/admin/brands` | FE: `/admin/categories`, `/admin/brands` (hoặc tab quản trị trong `/admin/products`).
- **Luồng chính:**
  1. Quản lý cả danh mục **Xe đạp** (MTB, Road, City, Trẻ em...) và danh mục **Linh kiện/Phụ tùng** (Bánh xe & Lốp, Đĩa phanh & Phanh, Đĩa líp & Bộ truyền động, Yên & Bàn đạp, Phụ kiện...); quản lý cả thương hiệu xe và thương hiệu linh kiện (Giant, Trek, Shimano, SRAM, Tektro, Maxxis...).
  2. Thêm mới / Sửa: tên, slug (duy nhất), mô tả, ảnh/logo, trạng thái `is_active`.
  3. Xóa: Kiểm tra ràng buộc `RESTRICT ON DELETE`; nếu vẫn còn sản phẩm trực thuộc -> trả về `409 Conflict` và gợi ý ẩn (`is_active = false`) (`BR-PROD-04`).

#### `FR-ADM-03`: Quản lý Sản phẩm (Xe đạp & Linh kiện), Hình ảnh & Biến thể Tồn kho
- **API & Màn hình:**
  - Sản phẩm: `GET/POST/PUT/DELETE /api/v1/admin/products`
  - Hình ảnh: `POST /api/v1/admin/products/{id}/images`, `DELETE /api/v1/admin/products/{id}/images/{imageId}`
  - Biến thể: `POST /api/v1/admin/products/{id}/variants`, `PUT/DELETE /api/v1/admin/products/{id}/variants/{variantId}`
  - FE: `/admin/products`.
- **Luồng chính:**
  1. **Danh sách sản phẩm:** Tìm kiếm theo tên/SKU, lọc theo danh mục (xe đạp / linh kiện), thương hiệu, trạng thái ẩn/hiện; phân trang.
  2. **Tạo & Sửa sản phẩm:** Nhập tên, slug duy nhất, chọn danh mục & thương hiệu, mô tả, nhập **Thông số kỹ thuật dạng cặp Key–Value (JSON)** linh hoạt cho từng loại (xe đạp hoặc linh kiện như đường kính đĩa, chuẩn lắp đặt, cỡ bánh, số tốc độ...), bật/tắt `is_active`.
  3. **Quản lý hình ảnh:** Upload một hoặc nhiều ảnh (`multipart/form-data`, `jpg/jpeg/png/webp`, <= 5MB/ảnh), đặt ảnh đại diện (`is_primary`), sắp xếp `sort_order`, xóa ảnh.
  4. **Quản lý biến thể (`BR-PROD-01`):** Thêm/sửa/xóa biến thể gồm `sku` (duy nhất), `color` (màu sắc/phiên bản), `size` (kích thước khung/cỡ bánh/đường kính đĩa/số răng...), `price > 0`, `sale_price` (`0 < sale_price < price` nếu có), `stock >= 0`, `is_active`.
  5. **Xóa sản phẩm (`BR-PROD-04`):** Áp dụng **Xóa mềm (`SoftDeletes` -> `deleted_at`)** để giữ nguyên lịch sử đơn hàng.
- **Luồng ngoại lệ:**
  - **E1:** Trùng `slug` hoặc trùng `sku` -> Trả về `422`.
  - **E2:** `sale_price >= price` hoặc `stock < 0` -> Trả về `422`.

#### `FR-ADM-04`: Quản lý & Xử lý Đơn hàng
- **API & Màn hình:** `GET /api/v1/admin/orders`, `GET /api/v1/admin/orders/{id}`, `PATCH /api/v1/admin/orders/{id}/status` | FE: `/admin/orders`.
- **Luồng chính:**
  1. Xem danh sách toàn bộ đơn hàng; lọc theo `status`, `payment_status`, `payment_method`, khoảng ngày, tìm theo `order_code` / tên / SĐT người nhận.
  2. Xem chi tiết đầy đủ một đơn hàng (thông tin giao hàng, `order_items` snapshot, thông tin `payments` từ Stripe).
  3. Cập nhật trạng thái đơn tuân thủ máy trạng thái `BR-ORD-02`:
     - `pending` -> `confirmed` hoặc `cancelled`
     - `confirmed` -> `shipping` hoặc `cancelled`
     - `shipping` -> `completed` (nếu là đơn `cod`, tự động chuyển `payment_status = 'paid'`)
     - `completed` và `cancelled` là trạng thái cuối.
  4. Nếu hủy đơn đã trừ kho -> hoàn lại `stock` trong DB Transaction (`BR-ORD-03`).
  5. Tự động gửi email thông báo cập nhật trạng thái tới khách hàng qua **Mailtrap** (`BR-MAIL-01`).
- **Luồng ngoại lệ:**
  - **E1:** Chuyển trạng thái sai quy tắc -> Trả về `422 Unprocessable Entity`.

#### `FR-ADM-05`: Quản lý Người dùng & Phân quyền
- **API & Màn hình:** `GET /api/v1/admin/users`, `PATCH /api/v1/admin/users/{id}/status`, `PATCH /api/v1/admin/users/{id}/role` | FE: `/admin/users`.
- **Luồng chính:**
  1. Xem danh sách tài khoản, tìm kiếm theo tên/email/SĐT, lọc theo vai trò (`user`/`admin`) và trạng thái (`is_active`).
  2. **Khóa / Mở khóa (`PATCH /status`):** Khi khóa (`is_active = false`), thu hồi ngay toàn bộ Sanctum tokens của user đó (`BR-AUTH-02`).
  3. **Phân quyền (`PATCH /role`):** Chuyển đổi giữa `user` và `admin`.
- **Luồng ngoại lệ:**
  - **E1:** Admin tự khóa tài khoản của chính mình hoặc tự hạ quyền Admin của chính mình -> Trả về `400 Bad Request`.

#### `FR-ADM-06`: Kiểm duyệt Đánh giá
- **API & Màn hình:** `GET /api/v1/admin/reviews`, `PATCH /api/v1/admin/reviews/{id}`, `DELETE /api/v1/admin/reviews/{id}` | FE: `/admin/reviews`.
- **Luồng chính:**
  1. Xem toàn bộ đánh giá kèm tên sản phẩm, người đánh giá, số sao, nội dung, trạng thái hiển thị (`is_visible`).
  2. Ẩn/hiện đánh giá (`is_visible = false/true`, `BR-REV-03`) hoặc xóa vĩnh viễn đánh giá spam/vi phạm.

#### `FR-ADM-07`: Quản lý Dữ liệu FAQ / Tri thức Chatbot
- **API & Màn hình:** `GET/POST/PUT/DELETE /api/v1/admin/faqs` | FE: `/admin/faqs`.
- **Luồng chính:**
  1. Xem, thêm, sửa, bật/tắt `is_active` hoặc xóa các cặp câu hỏi – trả lời (bao gồm cả FAQ chọn size xe đạp, FAQ chọn linh kiện bánh/đĩa phanh/líp tương thích, FAQ bảo hành & vận chuyển).
  2. Dữ liệu cập nhật có hiệu lực ngay với `ChatbotService`.

---

### 4.6. Tiện ích Hệ thống (`SYSTEM`)

#### `FR-SYS-01`: Kiểm tra trạng thái dịch vụ (Health Check)
- **API:** `GET /api/v1/health` (Public).
- **Mô tả:** Trả về tên dịch vụ (`VeloZone API`), phiên bản Laravel, phiên bản PHP, trạng thái kết nối MySQL (`database.connected`), và thời gian ISO 8601.

---

## 5. Yêu cầu giao diện ngoài (External Interface Requirements)

### 5.1. Giao diện người dùng (UI/UX & Bản đồ màn hình Frontend)
Giao diện **VeloZone** xây dựng bằng **ReactJS 19 + Tailwind CSS 4**, hỗ trợ Responsive trên Mobile (`< 640px`), Tablet (`640px – 1024px`) và Desktop (`>= 1024px`).

| Nhóm | Route Frontend | Layout / Guard | Mục đích & Thành phần chính |
| :--- | :--- | :--- | :--- |
| **Storefront Public** | `/` | `MainLayout` | Trang chủ VeloZone: Banner, cam kết dịch vụ, danh mục Xe đạp & Linh kiện, thương hiệu, SP mới/bán chạy |
| | `/products` | `MainLayout` | Danh sách Xe đạp & Linh kiện, tìm kiếm, `ProductFilter`, `ProductCard`, `Pagination` |
| | `/products/:slug` | `MainLayout` | Gallery ảnh, bảng thông số kỹ thuật động, `VariantSelector`, thêm vào giỏ, đánh giá |
| **Auth** | `/login` | `MainLayout` | Form đăng nhập Email/Password + nút **Google & Facebook OAuth** + link Quên mật khẩu |
| | `/register` | `MainLayout` | Form đăng ký tài khoản mới + nút OAuth |
| | `/verify-email` *(cần bổ sung)* | `MainLayout` | Tiếp nhận `token` từ email Mailtrap và gọi `POST /auth/verify-email` |
| | `/forgot-password` | `MainLayout` | Form yêu cầu gửi link đặt lại mật khẩu qua Mailtrap |
| | `/reset-password` *(cần bổ sung)* | `MainLayout` | Form nhập mật khẩu mới từ link email (`token`, `email`) |
| | `/oauth/callback` | `MainLayout` | Nhận `token` sau OAuth callback, gọi `/profile` và điều hướng |
| **Customer Protected** | `/cart` | `MainLayout` + `AuthGuard` | Bảng giỏ hàng (xe đạp & linh kiện), chỉnh SL, xóa item, tạm tính & nút Checkout |
| | `/checkout` | `MainLayout` + `AuthGuard` | Form giao hàng, chọn **Stripe** / COD, tóm tắt chi phí, tạo đơn & chuyển hướng Stripe |
| | `/checkout/success` *(cần bổ sung)* | `MainLayout` + `AuthGuard` | Trang xác nhận sau thanh toán Stripe/COD, hiển thị mã đơn & trạng thái |
| | `/checkout/cancel` *(cần bổ sung)* | `MainLayout` + `AuthGuard` | Trang thông báo hủy thanh toán Stripe, cho phép thử thanh toán lại |
| | `/orders` | `MainLayout` + `AuthGuard` | Lịch sử đơn hàng, lọc trạng thái, xem chi tiết & nút hủy đơn (`pending`) |
| | `/profile` | `MainLayout` + `AuthGuard` | Cập nhật thông tin cá nhân, avatar và đổi mật khẩu |
| **Admin Portal** | `/admin` | `AdminLayout` + `AdminGuard` | Dashboard: `StatCard`, `RevenueChart`, top bán chạy, cảnh báo sắp hết hàng |
| | `/admin/products` | `AdminLayout` + `AdminGuard` | Quản lý Sản phẩm (Xe đạp & Linh kiện), Ảnh, Biến thể (và tab/trang con Danh mục, Thương hiệu) |
| | `/admin/orders` | `AdminLayout` + `AdminGuard` | Quản lý đơn hàng, lọc đa tiêu chí, xem chi tiết, đổi trạng thái đơn |
| | `/admin/users` | `AdminLayout` + `AdminGuard` | Danh sách tài khoản, khóa/mở khóa, phân quyền `user`/`admin` |
| | `/admin/reviews` *(cần bổ sung)* | `AdminLayout` + `AdminGuard` | Kiểm duyệt, ẩn/hiện hoặc xóa đánh giá |
| | `/admin/faqs` | `AdminLayout` + `AdminGuard` | CRUD dữ liệu FAQ cho Chatbot |
| **Global Overlay** | *(Mọi trang Storefront)* | `MainLayout` | **`ChatbotWidget`** góc dưới phải + thông báo `Toast` + `Modal` |

### 5.2. Giao diện lập trình ứng dụng (REST API Interface)
- **Base URL:** `http://localhost:8000/api/v1` (cấu hình qua `VITE_API_BASE_URL`).
- **Headers chuẩn:** `Content-Type: application/json`, `Accept: application/json`, `Authorization: Bearer <access_token>` (cho route bảo vệ).
- **Cấu trúc JSON phản hồi chuẩn (`App\Traits\ApiResponse`):**
  - Thành công: `{ "success": true, "message": "...", "data": ..., "meta": { "page": 1, "limit": 12, "total": 48 } }`
  - Lỗi: `{ "success": false, "message": "...", "errors": { "field": ["..."] } }`
- **Mã trạng thái HTTP sử dụng:** `200`, `201`, `400`, `401`, `403`, `404`, `409`, `422`, `500`, `501`.

### 5.3. Giao diện tích hợp dịch vụ bên ngoài (Bắt buộc)
1. **Stripe Payment API:**
   - Khóa Test Mode (`STRIPE_PUBLIC_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`).
   - Endpoint Webhook `POST /api/v1/payments/stripe/webhook` không dùng Bearer Token mà xác thực chữ ký HMAC qua header `Stripe-Signature`.
2. **Google & Facebook OAuth 2.0:**
   - Redirect URI: `{APP_URL}/api/v1/auth/google/callback` và `{APP_URL}/api/v1/auth/facebook/callback`.
3. **Mailtrap SMTP:**
   - Kết nối qua `sandbox.smtp.mailtrap.io:2525` (`MAIL_MAILER=smtp`, `MAIL_FROM_ADDRESS=no-reply@velozone.local`).
4. **Chatbot Engine:**
   - Cấu hình qua `CHATBOT_PROVIDER` (`rule_based` hoặc `gemini` / `openai`), `CHATBOT_API_KEY`, `CHATBOT_MODEL`.

---

## 6. Yêu cầu dữ liệu & Cơ sở dữ liệu (Data Requirements)

Cơ sở dữ liệu sử dụng **MySQL 8.4 LTS** (bảng mã `utf8mb4`). Dưới đây là đặc tả đầy đủ 18 bảng được đồng bộ trực tiếp từ `backend/database/migrations/`:

| STT | Tên bảng | Cột chính & Kiểu dữ liệu | Ràng buộc & Chỉ mục (Constraints / Indexes) |
| :-: | :--- | :--- | :--- |
| 1 | `users` | `id`, `name`, `email`, `password` *(nullable)*, `phone(20)`, `address`, `avatar_url`, `role` (`user`/`admin`), `is_active`, `email_verified_at`, `remember_token`, `timestamps` | `UNIQUE(email)`, `INDEX(role)`, `INDEX(is_active)` |
| 2 | `password_reset_tokens` | `email` (PK), `token`, `created_at` | `PRIMARY(email)` — Token hết hạn sau 15 phút |
| 3 | `personal_access_tokens` | `id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at` | Bảng chuẩn Laravel Sanctum quản lý Bearer Token |
| 4 | `social_accounts` | `id`, `user_id` (FK), `provider` (`google`/`facebook`), `provider_id`, `timestamps` | `UNIQUE(provider, provider_id)`, `INDEX(user_id, provider)`, `ON DELETE CASCADE` |
| 5 | `categories` | `id`, `name`, `slug`, `description`, `image_url`, `is_active`, `timestamps` | `UNIQUE(slug)`, `INDEX(is_active)` — Chứa cả danh mục Xe đạp & Linh kiện |
| 6 | `brands` | `id`, `name`, `slug`, `logo_url`, `is_active`, `timestamps` | `UNIQUE(slug)`, `INDEX(is_active)` — Chứa hãng xe & hãng linh kiện |
| 7 | `products` | `id`, `category_id` (FK), `brand_id` (FK), `name`, `slug`, `description`, `specifications` (JSON), `is_active`, `timestamps`, `deleted_at` (SoftDelete) | `UNIQUE(slug)`, `INDEX(category_id, is_active)`, `INDEX(brand_id, is_active)`, FK `RESTRICT ON DELETE` |
| 8 | `product_images` | `id`, `product_id` (FK), `image_url`, `is_primary`, `sort_order`, `timestamps` | `INDEX(product_id, sort_order)`, `ON DELETE CASCADE` |
| 9 | `product_variants` | `id`, `product_id` (FK), `sku`, `color(60)`, `size(60)`, `price(14,2)`, `sale_price(14,2)` *(nullable)*, `stock` (unsigned int), `is_active`, `timestamps` | `UNIQUE(sku)`, `INDEX(product_id, is_active)`, `ON DELETE CASCADE` |
| 10 | `carts` | `id`, `user_id` (FK), `timestamps` | `UNIQUE(user_id)` (1 user – 1 giỏ hàng), `ON DELETE CASCADE` |
| 11 | `cart_items` | `id`, `cart_id` (FK), `variant_id` (FK), `quantity` (unsigned int), `timestamps` | `UNIQUE(cart_id, variant_id)`, `ON DELETE CASCADE` |
| 12 | `orders` | `id`, `user_id` (FK), `order_code(50)`, `receiver_name`, `receiver_phone(20)`, `shipping_address`, `note`, `subtotal(14,2)`, `shipping_fee(14,2)`, `total_amount(14,2)`, `payment_method` (`stripe`/`cod`), `payment_status` (`unpaid`/`paid`/`failed`/`refunded`), `status` (`pending`/`confirmed`/`shipping`/`completed`/`cancelled`), `timestamps` | `UNIQUE(order_code)`, `INDEX(payment_status)`, `INDEX(status)`, `INDEX(user_id, created_at)`, FK `RESTRICT ON DELETE` |
| 13 | `order_items` | `id`, `order_id` (FK), `variant_id` (FK nullable), `product_name`, `variant_info`, `unit_price(14,2)`, `quantity`, `total_price(14,2)`, `timestamps` | `order_id CASCADE`, `variant_id SET NULL` (bảo toàn lịch sử đơn hàng) |
| 14 | `payments` | `id`, `order_id` (FK), `provider(50)`, `session_id`, `transaction_id`, `amount(14,2)`, `currency(10, default 'vnd')`, `status` (`pending`/`succeeded`/`failed`), `raw_response` (JSON), `timestamps` | `INDEX(session_id)`, `INDEX(transaction_id)`, `INDEX(status)` |
| 15 | `reviews` | `id`, `user_id` (FK), `product_id` (FK), `rating` (unsigned tinyint 1–5), `comment`, `is_visible`, `timestamps` | `UNIQUE(user_id, product_id)`, `INDEX(product_id, is_visible)` |
| 16 | `chat_sessions` | `id`, `user_id` (FK nullable), `session_token(100)`, `timestamps` | `UNIQUE(session_token)`, `user_id SET NULL` |
| 17 | `chat_messages` | `id`, `chat_session_id` (FK), `sender` (`user`/`bot`), `message`, `suggested_product_ids` (JSON), `timestamps` | `INDEX(chat_session_id, created_at)` |
| 18 | `faqs` | `id`, `question`, `answer`, `is_active`, `timestamps` | `INDEX(is_active)` |

### 6.1. Dữ liệu mẫu khuyến nghị (Seed Data mở rộng cho VeloZone)
Ngoài các dòng xe đạp nguyên chiếc có sẵn trong `CatalogSeeder`, dữ liệu mẫu của **VeloZone** cần bao gồm các nhóm **linh kiện xe đạp** tiêu biểu để kiểm thử đầy đủ tìm kiếm, lọc và Chatbot:
- **Danh mục Linh kiện:** `Bánh xe & Lốp`, `Đĩa phanh & Hệ thống phanh`, `Đĩa líp & Bộ truyền động`, `Yên, Bàn đạp & Phụ kiện`.
- **Thương hiệu Linh kiện:** `Shimano`, `SRAM`, `Tektro`, `Maxxis` (bên cạnh hãng xe `Giant`, `Trek`, `Specialized`, `Trinx`).
- **Sản phẩm Linh kiện mẫu:**
  - *Đĩa phanh Shimano SM-RT66* — biến thể `160mm (6-Bolt)`, `180mm (6-Bolt)`, `203mm (6-Bolt)`.
  - *Cặp bánh xe MTB nhôm 2 lớp* — biến thể `Đen - 27.5 inch`, `Đen - 29 inch`.
  - *Líp xe đạp Shimano Deore CS-M5100 11 Speed* — biến thể `Bạc - 11-42T`, `Bạc - 11-51T`.
  - *Lốp xe đạp địa hình Maxxis Rekon Race* — biến thể `Đen viền nâu - 29x2.25`.

> **Lưu ý đồng bộ với `docs/ERD.md`:** Trong migration thực tế, cột mật khẩu của bảng `users` có tên là `password` (thay vì `password_hash`), và bảng `products` đã có cột `deleted_at` cho xóa mềm (`SoftDeletes`).

---

## 7. Yêu cầu phi chức năng (Non-Functional Requirements)

### 7.1. Bảo mật (Security – `NFR-SEC`)
- **`NFR-SEC-01` (Mã hóa mật khẩu):** Mật khẩu bắt buộc băm một chiều bằng **Bcrypt 12 vòng (`BCRYPT_ROUNDS=12`)**; không lưu hoặc ghi log mật khẩu dạng văn bản thuần.
- **`NFR-SEC-02` (Xác thực & Phân quyền hai lớp):** Mọi endpoint riêng tư xác thực qua Laravel Sanctum + middleware `active` (`EnsureUserIsActive`) + `admin` (`EnsureUserIsAdmin`). Frontend đồng thời bảo vệ route bằng `AuthGuard` và `AdminGuard`.
- **`NFR-SEC-03` (Xác thực Stripe Webhook):** Mọi request tới `/api/v1/payments/stripe/webhook` bắt buộc xác thực chữ ký `Stripe-Signature` bằng `STRIPE_WEBHOOK_SECRET` từ raw payload.
- **`NFR-SEC-04` (Chống lỗ hổng Web phổ biến):**
  - Chống **SQL Injection** (Eloquent ORM / Query Builder parameter binding).
  - Chống **XSS** (React auto-escaping, cấm `dangerouslySetInnerHTML` với nội dung người dùng).
  - Cấu hình **CORS** chỉ cho phép `FRONTEND_URL`.
  - Áp dụng **Rate Limiting** cho `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/chatbot/message`.
- **`NFR-SEC-05` (Kiểm soát file tải lên):** Chỉ chấp nhận ảnh `jpg`, `jpeg`, `png`, `webp`; giới hạn <= 5MB với ảnh sản phẩm, <= 2MB với avatar; đổi tên file ngẫu nhiên.

### 7.2. Hiệu năng (Performance – `NFR-PERF`)
- **`NFR-PERF-01` (Thời gian phản hồi):** API CRUD và truy vấn danh sách trung bình < **500ms** ở môi trường cục bộ; Chatbot LLM < **5 giây** (hiển thị chỉ báo đang nhập trên UI).
- **`NFR-PERF-02` (Phân trang & Chống N+1 Query):** Toàn bộ API danh sách phân trang (`limit` tối đa 50) và dùng Eager Loading (`with(['category', 'brand', 'images', 'variants'])`).
- **`NFR-PERF-03` (Chỉ mục CSDL):** Đánh chỉ mục đầy đủ trên khóa ngoại và cột lọc/tìm kiếm (`slug`, `sku`, `email`, `order_code`, `status`, `is_active`).

### 7.3. Độ tin cậy & Toàn vẹn dữ liệu (Reliability – `NFR-REL`)
- **`NFR-REL-01` (Giao dịch nguyên tử & Chống bán âm kho):** Tạo đơn, trừ tồn kho và hoàn tồn kho thực thi trong **MySQL Transaction** kết hợp khóa bi quan (`lockForUpdate()`).
- **`NFR-REL-02` (Idempotency):** Stripe Webhook đảm bảo lũy đẳng, không trừ kho hoặc gửi email trùng khi nhận lặp sự kiện.
- **`NFR-REL-03` (Cách ly lỗi dịch vụ ngoài):** Lỗi từ Mailtrap hoặc LLM không được làm gián đoạn luồng mua sắm cốt lõi; ghi log vào `storage/logs/laravel.log`.

### 7.4. Khả năng sử dụng & Trải nghiệm (Usability – `NFR-USA`)
- **`NFR-USA-01` (Responsive Design):** Tương thích tốt trên Desktop, Tablet và Mobile.
- **`NFR-USA-02` (Phản hồi trạng thái rõ ràng):** Có loading state, chống bấm đúp nút gửi, hiển thị thông báo `Toast` tiếng Việt rõ ràng.
- **`NFR-USA-03` (Định dạng địa phương):** Định dạng tiền tệ VNĐ (`12.490.000 ₫`) và múi giờ Việt Nam (`UTC+7`).

### 7.5. Khả năng bảo trì & Kiểm thử (Maintainability & Testability – `NFR-MNT`)
- **`NFR-MNT-01` (Kiến trúc phân tầng):** Backend chia rõ `Controllers` -> `FormRequests` -> `Services` -> `Models` -> `Mail`; Frontend chia rõ `api/` -> `store/` -> `pages/` -> `components/`.
- **`NFR-MNT-02` (Kiểm thử & Kiểm định):** Có PHPUnit Feature Tests (`php artisan test`), chạy sạch `composer audit`, `pnpm audit`, `pnpm lint` và `pnpm build`.
- **`NFR-MNT-03` (Dễ triển khai):** Dựng hoàn chỉnh qua `docker-compose.yml`, migrations và seeders trong vòng 5 phút.

---

## 8. Tổng hợp Quy tắc nghiệp vụ cốt lõi (Business Rules)

| Mã BR | Tóm tắt quy tắc bắt buộc | Áp dụng tại FR |
| :--- | :--- | :--- |
| **BR-AUTH-01** | `email` là duy nhất trong toàn bộ bảng `users`. | `FR-AUTH-01`, `FR-AUTH-03` |
| **BR-AUTH-02** | Tài khoản `is_active = false` không thể đăng nhập, không thể gọi API bảo vệ và bị thu hồi token ngay khi khóa. | `FR-AUTH-02`, `FR-AUTH-03`, `FR-ADM-05` |
| **BR-AUTH-03** | Social Login (Google/Facebook) tự động liên kết với tài khoản sẵn có nếu trùng email; tài khoản mới có `password = NULL` và `email_verified_at != NULL`. | `FR-AUTH-03` |
| **BR-AUTH-04** | Token đặt lại mật khẩu qua Mailtrap có hiệu lực đúng **15 phút** và chỉ sử dụng **1 lần**. | `FR-AUTH-04` |
| **BR-PROD-01** | Mỗi sản phẩm (xe đạp hoặc linh kiện) phải có ít nhất 1 biến thể (`product_variants`) chứa `sku`, `price`, `stock`. | `FR-USR-03`, `FR-ADM-03` |
| **BR-PROD-02** | Giá bán thực tế (`effective_price`) là `sale_price` nếu `0 < sale_price < price`, ngược lại là `price`. | `FR-USR-02`, `FR-USR-03`, `FR-USR-05`, `FR-USR-06` |
| **BR-PROD-03** | Không cho thêm vào giỏ hoặc đặt hàng vượt quá `stock`; sản phẩm/danh mục ẩn không hiển thị trên Storefront và không thể mua. | `FR-USR-02`, `FR-USR-03`, `FR-USR-05`, `FR-USR-06` |
| **BR-PROD-04** | Không xóa cứng sản phẩm đã có trong đơn hàng; áp dụng Soft Delete (`deleted_at`) hoặc ẩn (`is_active = false`). | `FR-ADM-02`, `FR-ADM-03` |
| **BR-ORD-01** | Lưu snapshot `product_name`, `variant_info`, `unit_price` vào `order_items` tại thời điểm đặt hàng. | `FR-USR-06`, `FR-USR-09`, `FR-ADM-04` |
| **BR-ORD-02** | Chuyển trạng thái hợp lệ: `pending -> confirmed/cancelled`, `confirmed -> shipping/cancelled`, `shipping -> completed`; `completed` & `cancelled` là trạng thái cuối. | `FR-USR-09`, `FR-ADM-04` |
| **BR-ORD-03** | User chỉ hủy được khi `status == 'pending'`; hủy đơn đã trừ kho phải hoàn lại `stock`. | `FR-USR-09`, `FR-ADM-04` |
| **BR-ORD-04** | Miễn phí vận chuyển cho đơn hàng từ **5.000.000 VNĐ** trở lên; đơn nhỏ hơn áp dụng phí cố định. | `FR-USR-06` |
| **BR-PAY-01** | Chỉ xác nhận `payment_status = 'paid'` qua Stripe Webhook đã xác thực chữ ký `Stripe-Signature`. | `FR-USR-07` |
| **BR-PAY-02** | Webhook phải đảm bảo Idempotency, không trừ kho hoặc gửi email trùng lặp. | `FR-USR-07` |
| **BR-PAY-03** | Đơn COD trừ tồn kho ngay khi tạo đơn; đơn Stripe trừ tồn kho khi thanh toán thành công qua Webhook. | `FR-USR-06`, `FR-USR-07` |
| **BR-MAIL-01** | Gửi email qua Mailtrap ở 4 sự kiện: Đăng ký, Quên mật khẩu, Đặt hàng/Thanh toán thành công, Cập nhật trạng thái đơn. | `FR-AUTH-01`, `FR-AUTH-04`, `FR-USR-06`, `FR-USR-07`, `FR-ADM-04` |
| **BR-MAIL-02** | Lỗi gửi mail tạm thời chỉ ghi log, không làm lỗi API chính. | `FR-USR-08` |
| **BR-REV-01/02** | Chỉ User có đơn `completed` chứa sản phẩm mới được đánh giá, tối đa 1 đánh giá/user/sản phẩm. | `FR-USR-04` |
| **BR-REV-03** | Admin có quyền ẩn (`is_visible = false`) hoặc xóa đánh giá vi phạm. | `FR-ADM-06` |
| **BR-BOT-01/02** | Chatbot chỉ tư vấn phạm vi xe đạp, linh kiện/phụ tùng và chính sách VeloZone; chỉ gợi ý sản phẩm đang bán (`is_active = true`) và còn hàng (`stock > 0`). | `FR-USR-11` |

---

## 9. Ma trận truy vết yêu cầu & Lưu ý hoàn thiện triển khai

### 9.1. Ma trận truy vết (Requirements Traceability Matrix – RTM)

| Mã FR | Chức năng | API Endpoint (`/api/v1`) | Route Frontend | Bảng CSDL chính | Trạng thái hiện tại trong Code |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FR-AUTH-01` | Đăng ký & Xác thực Email | `POST /auth/register`, `POST /auth/verify-email` | `/register`, `/verify-email` | `users` | Đã dựng khung API (501) & UI `/register`; cần thêm logic BE, Mail & trang `/verify-email` |
| `FR-AUTH-02` | Đăng nhập truyền thống | `POST /auth/login` | `/login` | `users`, `personal_access_tokens` | Đã dựng khung API (501) & UI `/login` |
| `FR-AUTH-03` | Social Login (Google/FB) | `GET /auth/{provider}`, `/callback` | `/oauth/callback` | `users`, `social_accounts` | Đã dựng khung API (501) & `OAuthCallbackPage` (cần gọi thêm `GET /profile`) |
| `FR-AUTH-04` | Quên & Đặt lại mật khẩu | `POST /auth/forgot-password`, `/reset-password` | `/forgot-password`, `/reset-password` | `users`, `password_reset_tokens` | Đã dựng khung API (501) & UI `/forgot-password`; cần bổ sung trang `/reset-password` |
| `FR-AUTH-05` | Đăng xuất | `POST /auth/logout` | Header / AdminLayout | `personal_access_tokens` | **Đã triển khai BE** (`AuthController::logout`) & store FE |
| `FR-AUTH-06` | Hồ sơ & Đổi mật khẩu | `GET/PUT /profile`, `PUT /profile/password` | `/profile` | `users` | Đã dựng khung API (501) & UI `/profile` |
| `FR-USR-01` | Trang chủ VeloZone | `GET /categories`, `/brands`, `/products` | `/` | `categories`, `brands`, `products` | **Đã triển khai API cơ bản** & khung `HomePage` (cần đổi branding sang VeloZone & hiển thị thêm linh kiện) |
| `FR-USR-02` | Tìm kiếm & Lọc (Xe & Linh kiện) | `GET /products` | `/products` | `products`, `product_variants` | API có phân trang cơ bản; cần bổ sung filter (`search`, `category_id`, `brand_id`, `min/max_price`, `size`, `color`, `sort`) |
| `FR-USR-03` | Chi tiết sản phẩm & Biến thể | `GET /products/{slug}` | `/products/:slug` | `products`, `product_images`, `product_variants` | **Đã triển khai API** (`ProductController::show`); cần ghép UI hoàn chỉnh |
| `FR-USR-04` | Đánh giá sản phẩm | `GET/POST /products/{id}/reviews` | `/products/:slug` | `reviews`, `orders`, `order_items` | Đã dựng khung API (501) & DB migration |
| `FR-USR-05` | Giỏ hàng | `GET /cart`, `POST/PUT/DELETE /cart/items` | `/cart` | `carts`, `cart_items`, `product_variants` | Đã dựng khung API (501), `useCartStore` & UI `/cart` |
| `FR-USR-06` | Đặt hàng (Checkout) | `POST /orders` | `/checkout` | `orders`, `order_items`, `product_variants` | Đã dựng khung API (501) & UI `/checkout` |
| `FR-USR-07` | Thanh toán Stripe & Webhook | `POST /payments/stripe/checkout`, `/webhook` | `/checkout/success`, `/checkout/cancel` | `payments`, `orders`, `product_variants` | Đã cài `stripe-php` & `StripeService`; cần implement Checkout/Webhook và thêm 2 trang kết quả FE |
| `FR-USR-08` | Email giao dịch Mailtrap | *(Nội bộ Mailable)* | — | `jobs` *(nếu queue)* | Đã cấu hình `.env.example` Mailtrap; cần tạo các lớp `App\Mail\*` mang thương hiệu VeloZone |
| `FR-USR-09` | Quản lý đơn hàng cá nhân | `GET /orders`, `/{code}`, `POST /{code}/cancel` | `/orders` | `orders`, `order_items`, `payments` | Đã dựng khung API (501) & UI `/orders` |
| `FR-USR-10` | Chatbot Widget & Lịch sử | `GET /chatbot/history/{token}` | `ChatbotWidget` | `chat_sessions`, `chat_messages` | Đã dựng UI `ChatbotWidget` & API khung (501) |
| `FR-USR-11` | Chatbot Tư vấn xe & linh kiện | `POST /chatbot/message` | `ChatbotWidget` | `faqs`, `products`, `chat_messages` | Đã có `ChatbotController::message` & `ChatbotService` khung; cần implement FAQ/DB/LLM matching |
| `FR-ADM-01` | Dashboard thống kê | `GET /admin/dashboard` | `/admin` | `orders`, `order_items`, `users`, `product_variants` | Đã dựng khung API (501), `StatCard`, `RevenueChart`, `DashboardPage` |
| `FR-ADM-02` | CRUD Danh mục & Thương hiệu | `/admin/categories`, `/admin/brands` | `/admin/categories`, `/admin/brands` | `categories`, `brands` | Đã có route BE & `adminApi.js`; cần bổ sung UI quản trị trong Admin Portal |
| `FR-ADM-03` | CRUD Sản phẩm, Ảnh & Biến thể | `/admin/products`, `/images`, `/variants` | `/admin/products` | `products`, `product_images`, `product_variants` | Đã dựng khung API (501) & `ProductManagePage` |
| `FR-ADM-04` | Quản lý Đơn hàng Admin | `GET /admin/orders`, `PATCH /{id}/status` | `/admin/orders` | `orders`, `order_items`, `payments` | Đã dựng khung API (501) & `OrderManagePage` |
| `FR-ADM-05` | Quản lý Người dùng | `GET /admin/users`, `PATCH /status`, `/role` | `/admin/users` | `users`, `personal_access_tokens` | Đã dựng khung API (501) & `UserManagePage` |
| `FR-ADM-06` | Kiểm duyệt Đánh giá | `GET/PATCH/DELETE /admin/reviews` | `/admin/reviews` | `reviews` | Đã có route BE & `adminApi.js`; cần bổ sung trang/menu trên Sidebar |
| `FR-ADM-07` | Quản lý FAQ Chatbot | `/admin/faqs` | `/admin/faqs` | `faqs` | Đã dựng khung API (501) & `FaqManagePage` |
| `FR-SYS-01` | Health Check | `GET /api/v1/health` | — | *(Kết nối MySQL)* | **Đã triển khai & có PHPUnit test xanh** |

### 9.2. Các điểm cần đồng bộ trong Code & Seeder theo yêu cầu VeloZone
1. **Đổi nhận diện thương hiệu trong code sang `VeloZone`:** Cập nhật tên hiển thị tại `backend/.env.example` (`APP_NAME="VeloZone API"`, `MAIL_FROM_ADDRESS="no-reply@velozone.local"`), `AdminUserSeeder.php`, `Header.jsx`, `Footer.jsx`, `HomePage.jsx`, `Sidebar.jsx`, `ChatbotWidget.jsx`.
2. **Bổ sung dữ liệu mẫu Linh kiện xe đạp trong `CatalogSeeder.php`:** Thêm danh mục linh kiện (Bánh xe & Lốp, Đĩa phanh & Phanh, Đĩa líp & Bộ truyền động, Phụ kiện), hãng linh kiện (Shimano, SRAM, Tektro, Maxxis) và các biến thể mẫu + FAQ tư vấn linh kiện.
3. **Khép kín các màn hình Frontend còn thiếu:** Bổ sung `/verify-email`, `/reset-password`, `/checkout/success`, `/checkout/cancel`, `/admin/categories`, `/admin/brands`, `/admin/reviews` và cập nhật `OAuthCallbackPage.jsx` gọi `GET /api/v1/profile` sau khi lưu token.
4. **An toàn tồn kho & Thanh toán:** Áp dụng `DB::transaction()` kèm `lockForUpdate()` khi tạo đơn COD, khi Stripe Webhook xác nhận `paid`, và khi hủy đơn hoàn kho.
