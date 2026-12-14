# PHÂN CÔNG CÔNG VIỆC NHÓM (6 THÀNH VIÊN)
**Dự án:** Website Bán Xe Đạp (`Laravel + ReactJS + MySQL`)  
**Thời gian thực hiện:** 14/12/2026 – 11/01/2027 (4 Tuần)  
**Mô hình chia team:** **1 BA + 2 BE + 2 FE + 1 AI** (6 thành viên)

---

## 1. Bảng phân công theo vai trò (BA – BE – FE – AI)

| Thành viên | Nhóm | Vai trò chính | Module & Công việc phụ trách | Đầu ra (Deliverables) |
| :--- | :---: | :--- | :--- | :--- |
| **Thành viên 1** | **BA** | Business Analyst, QA & Báo cáo PDF | - Quản lý yêu cầu & nghiệp vụ (`SRS`, `Business Rules`, `ERD`, `API Spec`).<br>- Vẽ sơ đồ hệ thống (Use Case, ERD, Sequence Diagram).<br>- Viết Test Case, kiểm thử E2E toàn bộ luồng ở Tuần 4 & log bug.<br>- Tổng hợp nội dung từ cả nhóm, biên tập & xuất **File Báo cáo PDF** + `README.md`. | - Bộ tài liệu phân tích thiết kế chuẩn.<br>- Test Case & **File Báo cáo PDF** hoàn chỉnh. |
| **Thành viên 2** | **BE 1** | Backend Lead (Nền tảng, Auth & Mail) | - Khởi tạo Laravel + toàn bộ MySQL Migrations & Seeders.<br>- API Đăng ký, Đăng nhập (Sanctum), Hồ sơ cá nhân, RBAC Middleware.<br>- Tích hợp **Google & Facebook OAuth** (Laravel Socialite).<br>- Xây dựng **Mailtrap Service** & các mẫu email.<br>- API Admin Quản lý Người dùng & Đánh giá.<br>- Review PR, quản lý nhánh `develop`/`main`. | - DB Schema & Seeder chạy sạch.<br>- Auth + Social Login + Mailtrap hoạt động ổn định. |
| **Thành viên 3** | **BE 2** | Backend Core (E-commerce, Stripe & Admin) | - API Public: Danh mục, Thương hiệu, Sản phẩm, Biến thể, Tìm kiếm/Lọc, Đánh giá.<br>- API Giỏ hàng & Đặt hàng.<br>- Tích hợp **Stripe** (Checkout Session + **Webhook** xác nhận, trừ kho, gọi Mailtrap).<br>- API Admin CRUD (Danh mục, Thương hiệu, Sản phẩm, Đơn hàng) & Dashboard thống kê. | - Toàn bộ API mua sắm, Admin CRUD & thanh toán **Stripe** chạy chuẩn End-to-End. |
| **Thành viên 4** | **FE 1** | Frontend Storefront & Auth | - Dựng khung ReactJS (`MainLayout`, Router, Axios Interceptor, Auth Guard).<br>- Giao diện Đăng nhập, Đăng ký, Quên mật khẩu, nút Login Google/Facebook.<br>- Trang chủ, Danh sách & Bộ lọc sản phẩm, Chi tiết sản phẩm (Chọn màu/size, Đánh giá). | - Giao diện khách hàng xem/tìm/chọn xe mượt mà, Responsive. |
| **Thành viên 5** | **FE 2** | Frontend Checkout, Profile & Admin | - Giao diện Giỏ hàng, Checkout & luồng chuyển hướng **Stripe** (Success/Cancel).<br>- Trang Hồ sơ cá nhân, Lịch sử & Hủy đơn hàng.<br>- Giao diện **Admin Portal** (`AdminLayout`, Dashboard biểu đồ, Quản lý Sản phẩm, Đơn hàng, Người dùng, Đánh giá, FAQ). | - Luồng Giỏ hàng -> Stripe -> Đơn hàng hoàn chỉnh.<br>- Trang quản trị Admin đầy đủ. |
| **Thành viên 6** | **AI** | AI Engineer (Chatbot Tư vấn) | - Thiết kế luồng & dữ liệu tri thức cho Chatbot (bảng `faqs`, đồng bộ dữ liệu xe đạp từ MySQL).<br>- Xây dựng **Chatbot Service** (kết nối LLM API / Rule-based) & API `/chatbot/*` trên Laravel.<br>- Xây dựng **Chatbot Widget** trên ReactJS (khung chat nổi, hiển thị thẻ sản phẩm gợi ý kèm link).<br>- Tối ưu prompt tư vấn chọn xe theo nhu cầu, chiều cao, ngân sách & viết phần AI trong Báo cáo. | - Chatbot tư vấn & gợi ý sản phẩm hoạt động mượt từ BE đến FE. |

---

## 2. Lộ trình phối hợp theo tuần (14/12/2026 – 11/01/2027)

### Tuần 1 (14/12 – 20/12): Khởi tạo & Nền tảng
- **BA:** Rà soát `SRS`, `ERD`, `API_SPECIFICATION`; vẽ Use Case & ERD chi tiết; lập dàn ý Báo cáo PDF.
- **BE 1:** Dựng Laravel + MySQL Migrations/Seeders, Auth + Google/Facebook OAuth + Mailtrap.
- **BE 2:** Dựng Models + API Danh mục, Thương hiệu, Sản phẩm, Biến thể, Tìm kiếm/Lọc.
- **FE 1:** Dựng ReactJS + Vite + Tailwind + Router + Axios; làm Auth UI (Login/Register/OAuth).
- **FE 2:** Dựng `AdminLayout` & khung giao diện Giỏ hàng, Hồ sơ cá nhân.
- **AI:** Thiết kế kịch bản hội thoại, chọn LLM API (hoặc Rule-based) và dựng khung `ChatbotService` + bảng `faqs`.

### Tuần 2 (21/12 – 27/12): Chức năng cốt lõi (Core Features)
- **BA:** Chuẩn bị bộ dữ liệu test mẫu & viết Test Case cho các luồng chính.
- **BE 1:** Hoàn thiện API Hồ sơ, Quên mật khẩu, Admin Users & Reviews.
- **BE 2:** Hoàn thiện API Giỏ hàng, Đặt hàng, Lịch sử/Hủy đơn, Admin CRUD Sản phẩm/Đơn hàng.
- **FE 1:** Hoàn thiện Trang chủ, Danh sách sản phẩm + Bộ lọc, Chi tiết sản phẩm.
- **FE 2:** Hoàn thiện Giỏ hàng, Checkout, Hồ sơ cá nhân, Lịch sử đơn hàng, Admin CRUD Sản phẩm/Đơn hàng.
- **AI:** Hoàn thiện API `/chatbot/message`, `/chatbot/history` & API Admin CRUD FAQ.

### Tuần 3 (28/12 – 03/01): Tích hợp nâng cao (Stripe, Dashboard, Chatbot UI)
- **BA:** Kiểm thử sớm các API đã xong, bắt đầu viết phần Phân tích thiết kế vào Báo cáo.
- **BE 1:** Review code toàn hệ thống, tối ưu bảo mật/CORS/validation, hỗ trợ test Mailtrap.
- **BE 2:** Tích hợp **Stripe Checkout + Webhook** & hoàn thiện API Admin Dashboard thống kê.
- **FE 1:** Tinh chỉnh Responsive, tối ưu UX Storefront, hỗ trợ ghép dữ liệu thật.
- **FE 2:** Ghép luồng thanh toán **Stripe** + hoàn thiện Admin Dashboard (biểu đồ), Quản lý User/Review/FAQ.
- **AI:** Hoàn thiện **Chatbot Widget** trên ReactJS, ghép API và test khả năng gợi ý sản phẩm thực tế.

### Tuần 4 (04/01 – 11/01): Kiểm thử, Sửa lỗi & Đóng gói Báo cáo PDF
- **04/01 – 07/01:** **BA** điều phối test E2E toàn hệ thống; **BE 1, BE 2, FE 1, FE 2, AI** phối hợp fix bug thuộc module mình phụ trách.
- **08/01 – 09/01:** Cả nhóm chụp ảnh màn hình chức năng chạy thật & gửi nội dung kỹ thuật phần mình làm cho **BA**.
- **10/01:** **BA** biên tập, hoàn thiện và xuất **File Báo cáo PDF**; **BE 1** kiểm tra lần cuối nhánh `main` và `README.md`.
- **11/01/2027:** Nộp Source Code + Báo cáo PDF đúng hạn.

---

## 3. Quy tắc phối hợp nhóm
1. **API là hợp đồng chung:** Mọi thay đổi endpoint/JSON phải cập nhật vào [API_SPECIFICATION.md](./API_SPECIFICATION.md) và thông báo cho nhóm FE/AI.
2. **Quản lý Git:** Không push trực tiếp vào `main`. Tạo nhánh `feature/<tên-chức-năng>` từ `develop`, mở Pull Request để BE 1 (Team Lead) review trước khi merge.
3. **Đồng bộ 2–3 buổi/tuần:** Họp nhanh kiểm tra tiến độ để kịp thời gỡ vướng giữa BA – BE – FE – AI.
