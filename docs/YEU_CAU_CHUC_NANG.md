# TÀI LIỆU YÊU CẦU CHỨC NĂNG (SRS)
**Đề tài:** Website Thương mại điện tử – Shop Bán Xe Đạp  
**Thời hạn hoàn thành:** 11/01/2027  
**Sản phẩm bàn giao:** Source Code + File Báo cáo (PDF)

---

## 1. Tổng quan dự án

### 1.1. Mục tiêu
Xây dựng hệ thống website bán xe đạp trực tuyến hỗ trợ khách hàng tìm kiếm, được tư vấn qua Chatbot, đặt mua và thanh toán trực tuyến qua Stripe; đồng thời cung cấp trang quản trị (Admin) để quản lý sản phẩm, đơn hàng, người dùng và theo dõi doanh thu.

### 1.2. Công nghệ sử dụng (Đã chốt)
- **Backend:** Laravel (PHP)
- **Frontend:** ReactJS
- **Database:** MySQL 8.0+
- **Dịch vụ tích hợp:**
  - **Authentication:** OAuth 2.0 (Google, Facebook) + JWT / Session
  - **Email:** Mailtrap (SMTP / API)
  - **Thanh toán:** Stripe (Checkout Session / Payment Intent + Webhook)
  - **Chatbot:** AI Chatbot tư vấn sản phẩm (LLM API hoặc Rule-based kết hợp dữ liệu sản phẩm)

### 1.3. Đối tượng sử dụng (Actors)
1. **Khách vãng lai (Guest):** Xem sản phẩm, tìm kiếm, sử dụng Chatbot, đăng ký/đăng nhập.
2. **Khách hàng (User):** Toàn bộ quyền của Guest + quản lý giỏ hàng, đặt hàng, thanh toán, xem lịch sử đơn hàng, đánh giá sản phẩm, quản lý hồ sơ cá nhân.
3. **Quản trị viên (Admin):** Toàn quyền quản lý hệ thống (sản phẩm, danh mục, đơn hàng, người dùng, thống kê, nội dung hỗ trợ Chatbot).

---

## 2. Yêu cầu chức năng chi tiết

### 2.1. Phân hệ Xác thực & Tài khoản (Authentication & Authorization)

| Mã | Tên chức năng | Mô tả chi tiết | Đối tượng |
| :--- | :--- | :--- | :--- |
| **FR-AUTH-01** | Đăng ký tài khoản | Đăng ký bằng Email, Họ tên, Mật khẩu. Kiểm tra định dạng email, độ mạnh mật khẩu, mã hóa mật khẩu trước khi lưu DB. Gửi email xác nhận tài khoản qua Mailtrap. | Guest |
| **FR-AUTH-02** | Đăng nhập truyền thống | Đăng nhập bằng Email và Mật khẩu. Trả về Token (JWT/Sanctum) và thông tin phân quyền (`user` / `admin`). | Guest |
| **FR-AUTH-03** | Đăng nhập mạng xã hội | Tích hợp **Google OAuth** và **Facebook OAuth**. Nếu email chưa tồn tại thì tự động tạo tài khoản mới; nếu đã tồn tại thì liên kết và đăng nhập. | Guest |
| **FR-AUTH-04** | Quên & Đặt lại mật khẩu | Người dùng nhập email -> Hệ thống tạo token reset có thời hạn -> Gửi link đặt lại mật khẩu qua **Mailtrap** -> Người dùng nhập mật khẩu mới. | Guest |
| **FR-AUTH-05** | Đăng xuất | Hủy phiên đăng nhập / vô hiệu hóa token hiện tại. | User, Admin |
| **FR-AUTH-06** | Quản lý hồ sơ cá nhân | Xem/cập nhật họ tên, số điện thoại, địa chỉ giao hàng, ảnh đại diện, đổi mật khẩu. | User |

---

### 2.2. Phân hệ Khách hàng (User / Storefront)

#### A. Khám phá & Tìm kiếm sản phẩm
| Mã | Tên chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR-USR-01** | Trang chủ | Hiển thị banner khuyến mãi, danh mục xe đạp nổi bật (Xe đạp đua, Xe địa hình, Xe đạp phố, Xe trẻ em, Phụ kiện...), sản phẩm mới nhất / bán chạy. |
| **FR-USR-02** | Danh sách & Lọc sản phẩm | Phân trang sản phẩm; lọc theo danh mục, thương hiệu, khoảng giá, kích thước khung/bánh xe, màu sắc; sắp xếp theo giá tăng/giảm, mới nhất. |
| **FR-USR-03** | Tìm kiếm sản phẩm | Tìm kiếm theo tên xe, hãng sản xuất, từ khóa mô tả (hỗ trợ gợi ý hoặc tìm kiếm gần đúng). |
| **FR-USR-04** | Chi tiết sản phẩm | Hiển thị bộ ảnh sản phẩm, giá bán/giá khuyến mãi, mô tả, thông số kỹ thuật (khung sườn, bộ truyền động, phanh, trọng lượng...), chọn biến thể (màu sắc, size), trạng thái còn hàng/hết hàng, danh sách đánh giá. |
| **FR-USR-05** | Đánh giá & Bình luận | Khách hàng đã mua sản phẩm có thể chấm sao (1–5) và viết bình luận đánh giá. |

#### B. Giỏ hàng & Thanh toán
| Mã | Tên chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR-USR-06** | Quản lý giỏ hàng | Thêm sản phẩm (kèm biến thể, số lượng) vào giỏ; tăng/giảm số lượng; xóa từng sản phẩm; tự động tính tạm tính và kiểm tra tồn kho. |
| **FR-USR-07** | Đặt hàng (Checkout) | Nhập/chọn thông tin người nhận (Tên, SĐT, Địa chỉ, Ghi chú), chọn phương thức thanh toán (**Stripe** hoặc COD nếu hỗ trợ). |
| **FR-USR-08** | Thanh toán qua **Stripe** | Tạo Stripe Checkout Session hoặc Payment Intent; chuyển hướng/hiển thị form nhập thẻ; xử lý **Stripe Webhook** để cập nhật trạng thái thanh toán (`paid` / `failed`) và trừ tồn kho chính xác. |
| **FR-USR-09** | Gửi Email đơn hàng | Sau khi đặt hàng / thanh toán thành công, tự động gửi email xác nhận chi tiết đơn hàng tới khách qua **Mailtrap**. |

#### C. Quản lý đơn hàng cá nhân
| Mã | Tên chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR-USR-10** | Lịch sử đơn hàng | Xem danh sách đơn hàng đã đặt, lọc theo trạng thái (`Chờ xác nhận`, `Đã thanh toán`, `Đang giao`, `Hoàn thành`, `Đã hủy`). |
| **FR-USR-11** | Chi tiết & Hủy đơn | Xem chi tiết sản phẩm trong đơn, trạng thái giao hàng/thanh toán. Cho phép hủy đơn khi đơn hàng đang ở trạng thái `Chờ xác nhận`. |

#### D. Chatbot hỗ trợ
| Mã | Tên chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR-USR-12** | Widget Chatbot | Cửa sổ chat nổi ở góc dưới màn hình trên toàn bộ trang khách hàng, lưu lịch sử hội thoại trong phiên làm việc. |
| **FR-USR-13** | Tư vấn chọn xe & Hỏi đáp | Trả lời câu hỏi về sản phẩm (tư vấn xe theo chiều cao, mục đích đi lại, tầm giá), chính sách bảo hành/vận chuyển, và gợi ý link dẫn trực tiếp tới sản phẩm phù hợp. |

---

### 2.3. Phân hệ Quản trị viên (Admin Dashboard)

| Mã | Tên chức năng | Mô tả chi tiết |
| :--- | :--- | :--- |
| **FR-ADM-01** | Dashboard thống kê | Hiển thị tổng quan: Doanh thu theo ngày/tháng (biểu đồ), tổng số đơn hàng, số lượng người dùng mới, top sản phẩm bán chạy, cảnh báo sản phẩm sắp hết hàng. |
| **FR-ADM-02** | Quản lý Danh mục & Thương hiệu | Thêm, xem, sửa, xóa (CRUD) danh mục xe đạp và thương hiệu. |
| **FR-ADM-03** | Quản lý Sản phẩm | CRUD sản phẩm xe đạp: thông tin cơ bản, thông số kỹ thuật, giá, số lượng tồn kho, biến thể (màu/size), upload nhiều hình ảnh, ẩn/hiện sản phẩm. |
| **FR-ADM-04** | Quản lý Đơn hàng | Xem danh sách đơn hàng, lọc theo trạng thái/ngày/phương thức thanh toán; xem chi tiết đơn; cập nhật trạng thái đơn hàng. Khi đổi trạng thái đơn -> gửi email thông báo cho khách qua **Mailtrap**. |
| **FR-ADM-05** | Quản lý Người dùng | Xem danh sách khách hàng/tài khoản, tìm kiếm, khóa/mở khóa tài khoản vi phạm, phân quyền Admin/User. |
| **FR-ADM-06** | Quản lý Đánh giá | Xem danh sách đánh giá sản phẩm, ẩn/xóa các bình luận spam hoặc vi phạm. |
| **FR-ADM-07** | Quản lý dữ liệu Chatbot | Cấu hình các câu hỏi thường gặp (FAQ) hoặc đồng bộ dữ liệu sản phẩm cho Chatbot (tùy theo kiến trúc Chatbot lựa chọn). |

---

## 3. Yêu cầu tích hợp dịch vụ bên ngoài

1. **Google & Facebook OAuth:**
   - Cấu hình Client ID / Client Secret, Redirect URI rõ ràng cho môi trường Local và Production.
2. **Mailtrap:**
   - Cấu hình SMTP (`MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD`) hoặc Mailtrap API.
   - Các mẫu email cần có: Xác nhận đăng ký, Quên mật khẩu, Xác nhận đơn hàng thành công, Thông báo cập nhật trạng thái đơn hàng.
3. **Stripe:**
   - Sử dụng Stripe Test Mode (`pk_test_...`, `sk_test_...`, `whsec_...`).
   - Bắt buộc xử lý Webhook (`checkout.session.completed` hoặc `payment_intent.succeeded`) để đảm bảo đơn hàng chỉ được xác nhận thanh toán từ phía server.
4. **Chatbot:**
   - Kết nối API AI (ví dụ: Gemini / OpenAI) kèm system prompt & dữ liệu sản phẩm từ DB, hoặc xây dựng luồng hỏi đáp kịch bản (rule-based) nếu muốn tối ưu chi phí/tốc độ.

---

## 4. Yêu cầu phi chức năng (Non-Functional Requirements)

- **Bảo mật:**
  - Mật khẩu băm bằng Bcrypt/Argon2.
  - Phân quyền chặt chẽ (RBAC) ở cả Backend Middleware và Frontend Route Guard.
  - Validate dữ liệu đầu vào, chống SQL Injection, XSS, CSRF.
  - Bảo mật các API key (Stripe, OAuth, Mailtrap, AI) trong file `.env`, không commit lên Git.
- **Giao diện (UI/UX):**
  - Thiết kế Responsive, tương thích tốt trên Desktop và Mobile.
  - Thông báo lỗi/thành công rõ ràng (Toast/Alert).
- **Hiệu năng:**
  - Phân trang dữ liệu danh sách sản phẩm, đơn hàng ở Backend.
  - Tối ưu kích thước ảnh sản phẩm.
- **Tài liệu & Báo cáo (PDF):**
  - Có đầy đủ: Tổng quan đề tài, Phân tích thiết kế hệ thống (Use Case, ERD, Sequence Diagram), Kiến trúc công nghệ, Kết quả triển khai (ảnh chụp màn hình các chức năng chính), Hướng dẫn cài đặt và Kết luận.

---

## 5. Lộ trình thực hiện dự kiến (14/12/2026 – 11/01/2027)

| Giai đoạn | Thời gian | Công việc chính |
| :--- | :--- | :--- |
| **Tuần 1** | 14/12 – 20/12 | Chốt Tech Stack (BE/FE/DB), thiết kế Database (ERD), dựng khung dự án, làm Auth + Social Login (Google, Facebook) + Mailtrap. |
| **Tuần 2** | 21/12 – 27/12 | Xây dựng CRUD Danh mục/Thương hiệu/Sản phẩm (Admin) và giao diện xem/lọc/tìm kiếm/chi tiết sản phẩm (User). |
| **Tuần 3** | 28/12 – 03/01 | Xây dựng Giỏ hàng, Đặt hàng, tích hợp thanh toán **Stripe** (+ Webhook), gửi email đơn hàng, Dashboard thống kê Admin và **Chatbot**. |
| **Tuần 4** | 04/01 – 11/01 | Kiểm thử toàn bộ luồng (End-to-End), fix bug, hoàn thiện giao diện, viết và xuất **Báo cáo PDF**, đóng gói Source Code. |

