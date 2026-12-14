# PHÂN CÔNG CÔNG VIỆC NHÓM (6 THÀNH VIÊN)
**Dự án:** Shop Bán Xe Đạp  
**Thời gian thực hiện:** 14/12/2026 – 11/01/2027 (4 Tuần)  
**Quy mô:** 6 thành viên (3 Backend / Database + 3 Frontend / QA & Báo cáo)

---

## 1. Bảng phân công vai trò & đầu việc chính

| Thành viên | Vai trò chính | Module phụ trách | Đầu ra (Deliverables) |
| :--- | :--- | :--- | :--- |
| **Thành viên 1 (Team Lead / BE 1)** | Kiến trúc hệ thống, Auth & Security | - Khởi tạo Repo, cấu trúc BE, Database Migration & Seeder.<br>- API Đăng ký, Đăng nhập, JWT/RBAC, Hồ sơ cá nhân.<br>- Tích hợp **Google & Facebook OAuth**.<br>- Tích hợp **Mailtrap** (xác thực email, quên mật khẩu, gửi mail đơn hàng).<br>- Review code & merge nhánh `develop`/`main`. | - DB Schema hoàn chỉnh.<br>- Hệ thống Auth + Social Login + Mailtrap hoạt động ổn định. |
| **Thành viên 2 (BE 2)** | Core E-commerce & Thanh toán | - API Danh mục, Thương hiệu, Sản phẩm, Biến thể, Tồn kho.<br>- API Tìm kiếm, lọc, phân trang, Đánh giá sản phẩm.<br>- API Giỏ hàng & Đặt hàng.<br>- Tích hợp thanh toán **Stripe** (Checkout Session + Webhook xác nhận & trừ kho). | - Toàn bộ API mua sắm & thanh toán Stripe test thành công End-to-End. |
| **Thành viên 3 (BE 3)** | Admin API & Chatbot | - API Admin Dashboard (doanh thu, top sản phẩm, cảnh báo tồn kho).<br>- API Admin CRUD sản phẩm (upload ảnh), đơn hàng (đổi trạng thái + kích hoạt Mailtrap), người dùng, đánh giá.<br>- Xây dựng **Chatbot Service** (kết nối LLM/FAQ + gợi ý sản phẩm từ DB) & API `/chatbot/*`. | - Bộ API `/admin/*` đầy đủ.<br>- API Chatbot trả lời đúng ngữ cảnh & gợi ý xe đạp chính xác. |
| **Thành viên 4 (FE 1)** | Storefront & Auth UI | - Dựng khung FE (`MainLayout`, Router, Axios Interceptor, Auth Guard).<br>- Giao diện Đăng nhập, Đăng ký, Quên mật khẩu, nút Login Google/Facebook.<br>- Trang chủ, Danh sách sản phẩm (Bộ lọc, Tìm kiếm, Phân trang), Chi tiết sản phẩm (Chọn màu/size, Đánh giá). | - Giao diện khách hàng mượt mà, Responsive trên Desktop/Mobile. |
| **Thành viên 5 (FE 2)** | Checkout, Profile & Chatbot UI | - Giao diện Giỏ hàng, Trang Đặt hàng (Checkout) & tích hợp luồng chuyển hướng **Stripe** (Success/Cancel page).<br>- Trang Hồ sơ cá nhân, Lịch sử đơn hàng, Hủy đơn.<br>- Giao diện **Chatbot Widget** nổi (gửi/nhận tin nhắn, hiển thị thẻ sản phẩm gợi ý). | - Luồng mua hàng -> thanh toán Stripe -> xem đơn hoàn chỉnh.<br>- Chatbot Widget hoạt động trực quan. |
| **Thành viên 6 (FE 3 / QA & Docs)** | Admin UI, Kiểm thử & Báo cáo PDF | - Dựng `AdminLayout` & toàn bộ trang Quản trị (Dashboard biểu đồ, Quản lý Sản phẩm, Đơn hàng, Người dùng, Đánh giá, FAQ).<br>- Viết Test Case, kiểm thử toàn bộ hệ thống (E2E) & log bug.<br>- Tổng hợp tài liệu, vẽ sơ đồ (Use Case, ERD, Sequence) và hoàn thiện **File Báo cáo PDF** + `README.md`. | - Trang Admin hoàn chỉnh.<br>- Hệ thống đã test kỹ.<br>- **File Báo cáo PDF** đúng chuẩn nộp bài. |

---

## 2. Lộ trình thực hiện theo tuần (14/12/2026 – 11/01/2027)

### Tuần 1 (14/12 – 20/12): Khởi tạo & Nền tảng
- **Cả nhóm:** Thống nhất Tech Stack (**Laravel + ReactJS + MySQL**), rà soát `ERD.md` và `API_SPECIFICATION.md`.
- **BE 1:** Dựng repo Laravel (Sanctum, Socialite), thiết lập MySQL migrations, seed dữ liệu mẫu, làm Auth + Mailtrap + Google/Facebook OAuth.
- **BE 2 & BE 3:** Dựng models và API cơ bản cho Sản phẩm, Danh mục, Thương hiệu.
- **FE 1, FE 2, FE 3:** Dựng khung Frontend, cấu hình Router/Store/Axios, làm trang Login/Register/AdminLayout.

### Tuần 2 (21/12 – 27/12): Chức năng cốt lõi (Core Features)
- **BE 2:** Hoàn thiện API lọc/tìm kiếm sản phẩm, giỏ hàng, đặt hàng.
- **BE 3:** Hoàn thiện API Admin CRUD sản phẩm, upload ảnh, quản lý đơn hàng & người dùng.
- **FE 1:** Hoàn thiện Trang chủ, Danh sách sản phẩm + Bộ lọc, Chi tiết sản phẩm.
- **FE 2:** Hoàn thiện Giỏ hàng, Hồ sơ cá nhân, Lịch sử đơn hàng.
- **FE 3:** Hoàn thiện Admin CRUD Sản phẩm, Danh mục, Người dùng.

### Tuần 3 (28/12 – 03/01): Tích hợp nâng cao (Stripe, Chatbot, Dashboard)
- **BE 2:** Tích hợp **Stripe Checkout + Webhook** (test kỹ luồng thành công/thất bại/trừ kho/gửi mail).
- **BE 3:** Hoàn thiện **Chatbot API** & API Dashboard thống kê doanh thu.
- **FE 2:** Ghép API Checkout + Stripe redirect + Chatbot Widget.
- **FE 3:** Hoàn thiện Admin Dashboard (biểu đồ), Quản lý Đơn hàng, Đánh giá, FAQ; bắt đầu soạn khung **Báo cáo PDF**.

### Tuần 4 (04/01 – 11/01): Kiểm thử, Sửa lỗi & Đóng gói Báo cáo
- **04/01 – 07/01:** Toàn nhóm chạy kiểm thử tích hợp (Auth Social -> Mua hàng -> Stripe -> Mailtrap -> Admin duyệt đơn -> Chatbot). Sửa toàn bộ lỗi phát sinh.
- **08/01 – 09/01:** Chụp ảnh màn hình các chức năng đã chạy thật để đưa vào báo cáo; rà soát `README.md` và hướng dẫn cài đặt.
- **10/01:** Hoàn thiện và xuất **File Báo cáo PDF**, kiểm tra lại toàn bộ source code trên nhánh `main`.
- **11/01/2027:** Bàn giao / Nộp bài đúng hạn.

---

## 3. Quy tắc phối hợp nhóm
1. **Họp nhanh (Daily/Weekly Sync):** Cập nhật tiến độ 2–3 lần/tuần để xử lý kịp thời các vướng mắc giữa BE và FE.
2. **Tuân thủ API Contract:** Mọi thay đổi về endpoint hoặc cấu trúc JSON phải cập nhật vào `API_SPECIFICATION.md` và thông báo cho nhóm FE.
3. **Pull Request:** Không push trực tiếp vào `main`; mọi tính năng làm trên nhánh `feature/*`, tạo PR để Team Lead review trước khi merge vào `develop`.

