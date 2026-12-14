# ĐẶC TẢ YÊU CẦU PHẦN MỀM (SRS)
**Dự án:** Website Thương mại điện tử – Shop Bán Xe Đạp  
**Thời hạn bàn giao:** 11/01/2027  
**Sản phẩm bàn giao:** Source Code + File Báo cáo (PDF)  
**Quy mô nhóm:** 6 thành viên

---

## 1. Giới thiệu

### 1.1. Mục đích tài liệu
Tài liệu này mô tả chi tiết các yêu cầu chức năng, yêu cầu phi chức năng, tác nhân hệ thống và phạm vi tích hợp cho hệ thống **Shop Bán Xe Đạp**, làm cơ sở thống nhất giữa các thành viên phát triển (Backend, Frontend, Database, QA/Báo cáo).

### 1.2. Phạm vi hệ thống
Hệ thống gồm 2 phân hệ chính:
- **Storefront (Khách hàng):** Duyệt/tìm kiếm/lọc xe đạp, xem chi tiết & biến thể, sử dụng Chatbot tư vấn, quản lý giỏ hàng, đặt hàng, thanh toán trực tuyến qua **Stripe**, nhận email qua **Mailtrap**, quản lý đơn hàng và đánh giá sản phẩm.
- **Admin Portal (Quản trị):** Thống kê doanh thu/đơn hàng, quản lý danh mục, thương hiệu, sản phẩm & biến thể tồn kho, xử lý đơn hàng, quản lý người dùng, kiểm duyệt đánh giá và dữ liệu Chatbot.

### 1.3. Công nghệ sử dụng (Đã chốt)
- **Backend:** Laravel (PHP) – RESTful API (Sanctum / JWT)
- **Frontend:** ReactJS – Single Page Application (SPA)
- **Database:** MySQL 8.0+
- **Dịch vụ bên ngoài:**
  - Google OAuth 2.0 & Facebook OAuth 2.0
  - Mailtrap (SMTP / Email API)
  - Stripe (Checkout Session / Payment Intent + Webhook)
  - Chatbot AI (LLM API / Rule-based kết hợp dữ liệu sản phẩm)

---

## 2. Tác nhân hệ thống (Actors)

| Tác nhân | Mô tả | Quyền hạn chính |
| :--- | :--- | :--- |
| **Guest** | Khách chưa đăng nhập | Xem trang chủ, danh mục, chi tiết sản phẩm, tìm kiếm, chat với Chatbot, đăng ký, đăng nhập (Email/Google/Facebook), quên mật khẩu. |
| **User** | Khách hàng đã đăng nhập | Toàn bộ quyền của Guest + quản lý hồ sơ, quản lý giỏ hàng, đặt hàng, thanh toán Stripe, xem/hủy đơn hàng, đánh giá sản phẩm đã mua. |
| **Admin** | Quản trị viên | Đăng nhập trang quản trị, xem Dashboard thống kê, CRUD danh mục/thương hiệu/sản phẩm/biến thể, cập nhật trạng thái đơn hàng, quản lý tài khoản, kiểm duyệt đánh giá, quản lý FAQ/Chatbot. |

---

## 3. Yêu cầu chức năng (Functional Requirements)

### 3.1. Xác thực & Tài khoản (`AUTH`)
- **FR-AUTH-01 (Đăng ký):** Nhập họ tên, email, mật khẩu; kiểm tra trùng email; băm mật khẩu; gửi email xác thực tài khoản qua **Mailtrap**.
- **FR-AUTH-02 (Đăng nhập):** Xác thực email + mật khẩu; cấp Access Token (JWT/Sanctum) kèm role (`user` / `admin`).
- **FR-AUTH-03 (Social Login):** Đăng nhập nhanh bằng **Google** và **Facebook**. Tự động tạo tài khoản nếu email chưa tồn tại hoặc liên kết với tài khoản sẵn có.
- **FR-AUTH-04 (Quên mật khẩu):** Yêu cầu reset qua email -> gửi link chứa token có thời hạn qua **Mailtrap** -> đặt lại mật khẩu mới.
- **FR-AUTH-05 (Hồ sơ cá nhân):** Xem/cập nhật họ tên, số điện thoại, địa chỉ mặc định, ảnh đại diện, đổi mật khẩu.

### 3.2. Khám phá & Mua sắm (`USER`)
- **FR-USR-01 (Trang chủ):** Banner, danh mục nổi bật, sản phẩm mới, sản phẩm bán chạy.
- **FR-USR-02 (Tìm kiếm & Lọc):** Tìm theo từ khóa; lọc theo danh mục, thương hiệu, khoảng giá, kích thước bánh/khung, màu sắc; sắp xếp theo giá/mới nhất; phân trang.
- **FR-USR-03 (Chi tiết sản phẩm):** Nhiều hình ảnh, giá gốc/giá khuyến mãi, thông số kỹ thuật (khung, phanh, bộ truyền động, trọng lượng), chọn biến thể (màu sắc, size), trạng thái tồn kho, đánh giá.
- **FR-USR-04 (Đánh giá sản phẩm):** Cho phép User đã mua và hoàn thành đơn hàng gửi đánh giá (1–5 sao) + bình luận.
- **FR-USR-05 (Giỏ hàng):** Thêm biến thể vào giỏ, cập nhật số lượng, xóa item, tự động tính tổng tiền và kiểm tra tồn kho.
- **FR-USR-06 (Đặt hàng & Thanh toán Stripe):** Nhập địa chỉ giao hàng, chọn thanh toán **Stripe** (hoặc COD nếu bật). Tạo phiên thanh toán Stripe, xử lý callback & **Stripe Webhook** để xác nhận thanh toán thành công.
- **FR-USR-07 (Email thông báo đơn hàng):** Tự động gửi email xác nhận đơn hàng & biên lai qua **Mailtrap** sau khi đặt hàng/thanh toán thành công.
- **FR-USR-08 (Quản lý đơn hàng cá nhân):** Xem lịch sử đơn, chi tiết từng đơn, theo dõi trạng thái, hủy đơn khi đơn ở trạng thái `pending`.
- **FR-USR-09 (Chatbot tư vấn):** Widget chat nổi; hỗ trợ hỏi đáp chính sách và tư vấn chọn xe đạp theo nhu cầu (địa hình, đua, đi phố, trẻ em), chiều cao và ngân sách; trả về link sản phẩm gợi ý.

### 3.3. Quản trị hệ thống (`ADMIN`)
- **FR-ADM-01 (Dashboard):** Thống kê tổng doanh thu, doanh thu theo thời gian (biểu đồ), tổng số đơn hàng theo trạng thái, số khách hàng mới, top sản phẩm bán chạy, cảnh báo hết hàng.
- **FR-ADM-02 (Quản lý Danh mục & Thương hiệu):** CRUD danh mục xe đạp và thương hiệu.
- **FR-ADM-03 (Quản lý Sản phẩm & Biến thể):** CRUD sản phẩm, thông số kỹ thuật, upload nhiều ảnh, quản lý biến thể (size, màu, SKU, giá riêng, tồn kho), ẩn/hiện sản phẩm.
- **FR-ADM-04 (Quản lý Đơn hàng):** Xem danh sách, lọc theo trạng thái/ngày, xem chi tiết, cập nhật trạng thái đơn (`pending` -> `confirmed` -> `shipping` -> `completed` / `cancelled`). Tự động gửi email thông báo cập nhật qua **Mailtrap**.
- **FR-ADM-05 (Quản lý Người dùng):** Xem danh sách, tìm kiếm, khóa/mở khóa tài khoản, thay đổi vai trò (`user` / `admin`).
- **FR-ADM-06 (Quản lý Đánh giá):** Xem danh sách đánh giá, ẩn/xóa đánh giá vi phạm.
- **FR-ADM-07 (Quản lý Chatbot / FAQ):** Thêm/sửa/xóa các câu hỏi thường gặp (FAQ) hoặc cấu hình dữ liệu gợi ý cho Chatbot.

---

## 4. Yêu cầu phi chức năng (Non-Functional Requirements)

| Nhóm | Yêu cầu |
| :--- | :--- |
| **Bảo mật** | Băm mật khẩu (Bcrypt/Argon2); xác thực JWT/Token; phân quyền RBAC trên API & UI; xác thực chữ ký Stripe Webhook (`Stripe-Signature`); không lộ secret keys trong source code. |
| **Hiệu năng** | Thời gian phản hồi API thông thường < 500ms; hỗ trợ phân trang danh sách sản phẩm và đơn hàng. |
| **Khả dụng & UI/UX** | Giao diện Responsive (Desktop, Tablet, Mobile); hiển thị trạng thái loading và thông báo lỗi/thành công rõ ràng. |
| **Khả năng bảo trì** | Code chia module rõ ràng (Controller/Router, Service, Repository/Model), có tài liệu API và hướng dẫn cài đặt (`README.md`). |
| **Bàn giao** | Source code chạy được trên môi trường local + File **Báo cáo PDF** hoàn chỉnh trước ngày **11/01/2027**. |

