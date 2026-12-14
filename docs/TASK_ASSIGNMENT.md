# PHÂN CÔNG CÔNG VIỆC NHÓM (6 THÀNH VIÊN)
**Dự án:** Website Bán Xe Đạp (`Laravel + ReactJS + MySQL`)  
**Thời gian thực hiện:** 14/12/2026 – 11/01/2027 (4 Tuần)  
**Nguyên tắc chia việc:** Cân bằng tải giữa 3 Backend và 3 Frontend qua từng tuần; tránh dồn việc Kiểm thử & Báo cáo PDF cho 1 người duy nhất vào tuần cuối.

---

## 1. Bảng phân công chi tiết (6 thành viên)

| Thành viên | Vai trò chính | Module phụ trách | Đầu ra (Deliverables) |
| :--- | :--- | :--- | :--- |
| **Thành viên 1** *(Team Lead / BE 1)* | Kiến trúc, Auth, Mailtrap & Admin User | - Khởi tạo Repo, cấu trúc Laravel, toàn bộ MySQL Migrations & Seeders.<br>- API Đăng ký, Đăng nhập (Sanctum), Hồ sơ cá nhân, RBAC Middleware.<br>- Tích hợp **Google & Facebook OAuth** (Laravel Socialite).<br>- Xây dựng **Mailtrap Service** & các Mailable templates.<br>- API Admin Quản lý Người dùng & Kiểm duyệt Đánh giá.<br>- Review PR, quản lý nhánh `develop`/`main`. | - DB Schema & Seeder chạy sạch.<br>- Auth + Social Login + Mailtrap hoạt động.<br>- API `/admin/users`, `/admin/reviews`. |
| **Thành viên 2** *(BE 2)* | Core E-commerce & Thanh toán Stripe | - API Public: Danh mục, Thương hiệu, Sản phẩm, Biến thể, Tìm kiếm/Lọc/Phân trang, Đánh giá.<br>- API Giỏ hàng (`GET/POST/PUT/DELETE`) & Đặt hàng (`POST /orders`, lịch sử/hủy đơn).<br>- Tích hợp **Stripe** (Checkout Session + **Webhook** xác nhận thanh toán, trừ tồn kho, gọi Mailtrap). | - Bộ API mua sắm hoàn chỉnh.<br>- Thanh toán Stripe Test Mode + Webhook chạy chuẩn End-to-End. |
| **Thành viên 3** *(BE 3)* | Admin CRUD, Dashboard & Chatbot | - API Admin CRUD: Danh mục, Thương hiệu, Sản phẩm (upload nhiều ảnh, biến thể/tồn kho), FAQ.<br>- API Admin Quản lý Đơn hàng (cập nhật trạng thái + kích hoạt Mailtrap).<br>- API Admin Dashboard (doanh thu, top sản phẩm, cảnh báo hết hàng).<br>- Xây dựng **Chatbot Service** (LLM/FAQ + gợi ý xe từ DB) & API `/chatbot/*`. | - Bộ API `/admin/*` (trừ users/reviews).<br>- API Chatbot tư vấn & gợi ý sản phẩm chính xác. |
| **Thành viên 4** *(FE 1)* | Storefront UI & Admin Sản phẩm | - Dựng khung ReactJS (`MainLayout`, React Router, Axios Interceptor, Auth Guard).<br>- Giao diện Đăng nhập, Đăng ký, Quên mật khẩu, nút Login Google/Facebook.<br>- Trang chủ, Danh sách sản phẩm (Bộ lọc, Tìm kiếm, Phân trang), Chi tiết sản phẩm (Chọn màu/size, Đánh giá).<br>- *(Tuần 3)* Giao diện Admin: **Quản lý Danh mục, Thương hiệu & Sản phẩm**. | - Toàn bộ giao diện xem/tìm/chọn xe phía khách hàng (Responsive).<br>- Trang Admin CRUD Sản phẩm/Danh mục. |
| **Thành viên 5** *(FE 2)* | Giỏ hàng, Stripe, Profile & Chatbot UI | - Giao diện Giỏ hàng, Trang Đặt hàng (Checkout) & tích hợp luồng chuyển hướng **Stripe** (Success / Cancel page).<br>- Trang Hồ sơ cá nhân, Lịch sử đơn hàng, Chi tiết & Hủy đơn.<br>- Giao diện **Chatbot Widget** nổi (gửi/nhận tin nhắn, hiển thị thẻ sản phẩm gợi ý kèm link). | - Luồng Giỏ hàng -> Stripe -> Đơn hàng hoàn chỉnh.<br>- Chatbot Widget mượt mà. |
| **Thành viên 6** *(FE 3 / QA & Biên tập Báo cáo)* | Admin Dashboard/Đơn hàng, QA & Báo cáo PDF | - Dựng `AdminLayout` + Trang **Dashboard** (biểu đồ doanh thu), **Quản lý Đơn hàng**, **Quản lý Người dùng / Đánh giá / FAQ**.<br>- Lập bộ Test Case kiểm thử E2E cho cả nhóm.<br>- Tổng hợp nội dung từ các thành viên, chuẩn hóa hình ảnh/sơ đồ và xuất **File Báo cáo PDF** + `README.md`. | - Trang Admin Dashboard & Vận hành đơn hàng.<br>- Bộ Test Case & **File Báo cáo PDF** hoàn chỉnh. |

---

## 2. Lộ trình phối hợp theo tuần (14/12/2026 – 11/01/2027)

### Tuần 1 (14/12 – 20/12): Khởi tạo & Nền tảng
- **TV 1 (BE 1):** Dựng Laravel + MySQL Migrations/Seeders, Auth + Google/Facebook OAuth + Mailtrap.
- **TV 2 (BE 2):** Dựng Models + API Danh mục, Thương hiệu, Sản phẩm, Biến thể, Tìm kiếm/Lọc.
- **TV 3 (BE 3):** Dựng API Admin CRUD Danh mục, Thương hiệu, Sản phẩm (upload ảnh).
- **TV 4 (FE 1):** Dựng ReactJS + Vite + Tailwind + Router + Axios; làm Auth UI (Login/Register/OAuth).
- **TV 5 (FE 2):** Dựng Store/Context giỏ hàng & khung giao diện Giỏ hàng, Hồ sơ cá nhân.
- **TV 6 (FE 3):** Dựng `AdminLayout`, khung Dashboard & viết dàn ý **Báo cáo PDF**.

### Tuần 2 (21/12 – 27/12): Chức năng cốt lõi (Core Features)
- **TV 1 (BE 1):** Hoàn thiện API Hồ sơ cá nhân, Quên/Đặt lại mật khẩu, Admin Users & Reviews.
- **TV 2 (BE 2):** Hoàn thiện API Giỏ hàng, Đặt hàng, Lịch sử/Hủy đơn, Đánh giá sản phẩm.
- **TV 3 (BE 3):** Hoàn thiện API Admin Đơn hàng (đổi trạng thái + Mailtrap) & Admin FAQ.
- **TV 4 (FE 1):** Hoàn thiện Trang chủ, Danh sách sản phẩm + Bộ lọc, Chi tiết sản phẩm.
- **TV 5 (FE 2):** Hoàn thiện Giỏ hàng, Checkout, Hồ sơ cá nhân, Lịch sử đơn hàng.
- **TV 6 (FE 3):** Hoàn thiện Admin Quản lý Đơn hàng, Người dùng, Đánh giá, FAQ.

### Tuần 3 (28/12 – 03/01): Tích hợp nâng cao (Stripe, Chatbot, Dashboard)
- **TV 1 (BE 1):** Review code toàn hệ thống, tối ưu bảo mật/CORS/validation, hỗ trợ test Mailtrap toàn luồng.
- **TV 2 (BE 2):** Tích hợp **Stripe Checkout + Webhook** (test kỹ luồng paid/failed, idempotency, trừ kho, gửi mail).
- **TV 3 (BE 3):** Hoàn thiện **Chatbot Service** (`/chatbot/*`) & API Admin Dashboard thống kê.
- **TV 4 (FE 1):** Làm giao diện **Admin Quản lý Danh mục, Thương hiệu & Sản phẩm** (san sẻ cho TV 6).
- **TV 5 (FE 2):** Ghép luồng thanh toán **Stripe** (Checkout -> Success/Cancel) & hoàn thiện **Chatbot Widget**.
- **TV 6 (FE 3):** Hoàn thiện **Admin Dashboard** (biểu đồ doanh thu, top sản phẩm) & viết Test Case.

### Tuần 4 (04/01 – 11/01): Kiểm thử, Sửa lỗi & Đóng gói Báo cáo PDF
- **04/01 – 07/01 (Cả nhóm kiểm thử):** TV 6 điều phối test E2E theo Test Case; mỗi thành viên tự fix bug ở module mình phụ trách.
- **08/01 – 09/01 (Chia nhau viết Báo cáo):**
  - **TV 1, 2, 3:** Viết phần Phân tích thiết kế (ERD, API, luồng Stripe Webhook, Mailtrap, Chatbot) & chụp kết quả API/DB.
  - **TV 4, 5, 6:** Chụp ảnh màn hình giao diện chạy thực tế (Storefront, Checkout, Chatbot, Admin) & viết phần Triển khai/Kiểm thử.
- **10/01:** TV 6 biên tập, căn chỉnh format và xuất **File Báo cáo PDF**; TV 1 kiểm tra lần cuối nhánh `main` và `README.md`.
- **11/01/2027:** Nộp Source Code + Báo cáo PDF đúng hạn.

---

## 3. Quy tắc làm việc nhóm
1. **API là hợp đồng chung:** Mọi thay đổi endpoint/JSON phải cập nhật ngay vào [API_SPECIFICATION.md](./API_SPECIFICATION.md) và báo trên nhóm chat.
2. **Quản lý Git:** Không push trực tiếp vào `main`. Tạo nhánh `feature/<tên-chức-năng>` từ `develop`, mở Pull Request để TV 1 review trước khi merge.
3. **Đồng bộ 2–3 buổi/tuần:** Kiểm tra tiến độ vào thứ 3, thứ 5, Chủ nhật để xử lý kịp thời các điểm nghẽn giữa BE và FE.
