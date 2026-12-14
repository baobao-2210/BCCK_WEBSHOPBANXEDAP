# QUY TẮC NGHIỆP VỤ (BUSINESS RULES)
**Dự án:** Shop Bán Xe Đạp

Tài liệu này định nghĩa các quy tắc bắt buộc mà Backend và Frontend phải tuân thủ để đảm bảo tính nhất quán dữ liệu và logic nghiệp vụ.

---

## 1. Tài khoản & Xác thực (`BR-AUTH`)

- **BR-AUTH-01 (Email duy nhất):** Mỗi tài khoản có một `email` duy nhất trong hệ thống.
- **BR-AUTH-02 (Trạng thái tài khoản):** Tài khoản bị Admin khóa (`is_active = false`) không thể đăng nhập, không thể đặt hàng và mọi token đang hoạt động phải bị từ chối.
- **BR-AUTH-03 (Social Login):**
  - Khi đăng nhập bằng Google/Facebook, nếu `email` đã tồn tại trong bảng `users` (dù trước đó đăng ký bằng mật khẩu), hệ thống liên kết `provider` + `provider_id` và cho phép đăng nhập vào cùng tài khoản đó.
  - Tài khoản tạo qua Social Login có thể chưa có mật khẩu (`password_hash = NULL`) và được đánh dấu đã xác thực email (`email_verified_at != NULL`).
- **BR-AUTH-04 (Reset mật khẩu):** Link/token đặt lại mật khẩu gửi qua Mailtrap chỉ có hiệu lực **15 phút** và chỉ sử dụng được **1 lần**.

---

## 2. Sản phẩm, Biến thể & Tồn kho (`BR-PROD`)

- **BR-PROD-01 (Biến thể sản phẩm):** Mỗi sản phẩm xe đạp phải có ít nhất 1 biến thể (`product_variants`, ví dụ: Màu Đen - Size M) chứa `sku`, `price`, `stock`.
- **BR-PROD-02 (Giá hiển thị):** Nếu biến thể có `sale_price` (> 0 và < `price`), giá áp dụng khi tính giỏ hàng và đặt hàng là `sale_price`; ngược lại dùng `price`.
- **BR-PROD-03 (Kiểm tra tồn kho):**
  - Không cho phép thêm vào giỏ hàng hoặc đặt hàng với số lượng vượt quá `stock` hiện tại của biến thể.
  - Sản phẩm có `is_active = false` hoặc danh mục bị ẩn không hiển thị trên Storefront và không thể đặt mua.
- **BR-PROD-04 (Xóa danh mục / sản phẩm):** Không xóa cứng (hard delete) sản phẩm đã từng nằm trong đơn hàng (`order_items`); sử dụng xóa mềm (`deleted_at` hoặc `is_active = false`) để bảo toàn lịch sử đơn hàng.

---

## 3. Giỏ hàng & Đặt hàng (`BR-ORD`)

- **BR-ORD-01 (Snapshot giá khi đặt hàng):** Khi tạo đơn hàng, bảng `order_items` phải lưu lại `product_name`, `variant_info` và `unit_price` tại thời điểm đặt. Việc Admin đổi giá sản phẩm sau này không làm thay đổi giá trị đơn hàng cũ.
- **BR-ORD-02 (Vòng đời trạng thái đơn hàng):**
  - Trạng thái đơn hàng (`status`):
    1. `pending` (Chờ xác nhận)
    2. `confirmed` (Đã xác nhận)
    3. `shipping` (Đang giao hàng)
    4. `completed` (Hoàn thành)
    5. `cancelled` (Đã hủy)
  - Quy tắc chuyển trạng thái hợp lệ:
    - `pending` -> `confirmed` hoặc `cancelled`
    - `confirmed` -> `shipping` hoặc `cancelled`
    - `shipping` -> `completed`
    - `completed` và `cancelled` là trạng thái cuối, không thể chuyển ngược lại.
- **BR-ORD-03 (Hủy đơn hàng):**
  - User chỉ được tự hủy đơn hàng khi `status == 'pending'`.
  - Khi đơn hàng chuyển sang `cancelled` (và trước đó đã trừ kho), hệ thống phải **hoàn trả lại `stock`** cho từng biến thể tương ứng.
- **BR-ORD-04 (Phí vận chuyển):** Có thể cấu hình miễn phí vận chuyển cho đơn hàng từ một mức giá trị nhất định (ví dụ: >= 5.000.000 VNĐ) hoặc phí cố định.

---

## 4. Thanh toán Stripe (`BR-PAY`)

- **BR-PAY-01 (Xác nhận qua Webhook):** Trạng thái thanh toán (`payment_status`: `unpaid`, `paid`, `failed`, `refunded`) chỉ được chuyển sang `paid` khi nhận và xác thực thành công **Stripe Webhook** (`checkout.session.completed` hoặc `payment_intent.succeeded`). Không tin tưởng tuyệt đối vào URL redirect thành công từ trình duyệt.
- **BR-PAY-02 (Idempotency):** Nếu Stripe gửi lại cùng một sự kiện Webhook nhiều lần, hệ thống kiểm tra `transaction_id` / `payment_status` để không trừ tồn kho hoặc gửi email trùng lặp.
- **BR-PAY-03 (Trừ tồn kho):**
  - Với đơn thanh toán Stripe: trừ `stock` khi thanh toán thành công (hoặc giữ chỗ tạm thời và hoàn lại nếu thanh toán thất bại/hết hạn).
  - Với đơn COD (nếu hỗ trợ): trừ `stock` ngay khi tạo đơn thành công.

---

## 5. Email qua Mailtrap (`BR-MAIL`)

- **BR-MAIL-01 (Các sự kiện gửi mail bắt buộc):**
  1. Đăng ký tài khoản mới (Email xác thực / chào mừng).
  2. Yêu cầu quên mật khẩu (Link/OTP đặt lại mật khẩu).
  3. Đặt hàng / Thanh toán Stripe thành công (Chi tiết đơn hàng, mã đơn, tổng tiền).
  4. Admin cập nhật trạng thái đơn hàng (`confirmed`, `shipping`, `completed`, `cancelled`).
- **BR-MAIL-02 (Không chặn luồng chính):** Lỗi tạm thời khi gửi email không được làm sập API đặt hàng hoặc thanh toán; hệ thống cần ghi log lỗi gửi mail để kiểm tra.

---

## 6. Đánh giá sản phẩm (`BR-REV`)

- **BR-REV-01 (Điều kiện đánh giá):** Chỉ tài khoản `user` có đơn hàng chứa sản phẩm đó ở trạng thái `completed` mới được phép gửi đánh giá.
- **BR-REV-02 (Giới hạn số lần):** Mỗi User chỉ được đánh giá 1 lần cho mỗi sản phẩm trong một đơn hàng (hoặc 1 lần/sản phẩm).
- **BR-REV-03 (Kiểm duyệt):** Admin có quyền ẩn (`is_visible = false`) các đánh giá chứa nội dung không phù hợp.

---

## 7. Chatbot (`BR-BOT`)

- **BR-BOT-01 (Phạm vi trả lời):** Chatbot chỉ tư vấn về sản phẩm xe đạp, thông số kỹ thuật, chính sách bảo hành/giao hàng/thanh toán của shop; từ chối lịch sự các câu hỏi ngoài phạm vi.
- **BR-BOT-02 (Dữ liệu chính xác):** Khi gợi ý sản phẩm, Chatbot chỉ đề xuất các sản phẩm đang kinh doanh (`is_active = true`, còn hàng) và đính kèm đường dẫn tới trang chi tiết sản phẩm.

