# PHÂN CÔNG CÔNG VIỆC NHÓM (5 THÀNH VIÊN)
**Dự án:** Website Bán Xe Đạp (`Laravel + ReactJS + MySQL`)  
**Cập nhật:** 29/12/2026 — **Hạn nộp:** 11/01/2027 (Còn 13 ngày)  
**Mô hình chia team:** **1 BE/Lead + 2 FE + 1 AI + 1 BA/QA** (5 thành viên)

> **Lưu ý hiện trạng (29/12/2026):** Toàn bộ khung Database (`webshop_xedap.sql`, Migrations, Seeders), Code API Backend (`20 Controllers`) và Giao diện Mock Frontend đã có sẵn trên nhánh `develop`. Trọng tâm từ nay đến 11/01/2027 là **chạy thật Backend + MySQL, tháo Mock Data để ghép API thật, kiểm thử E2E và hoàn thiện Báo cáo PDF**.

---

## 1. Bảng phân công chi tiết (5 thành viên)

| Thành viên | Vai trò | Công việc trọng tâm còn lại | Đầu ra (Deliverables) |
| :--- | :---: | :--- | :--- |
| **Thành viên 1** | **BE / Lead** | - Bật MySQL (`docker compose up -d` hoặc XAMPP/Laragon), chạy `composer install`, `php artisan migrate --seed` (hoặc import `webshop_xedap.sql`), chạy `php artisan serve`.<br>- Cấu hình key thật trong `backend/.env` và test: **Mailtrap**, **Google/Facebook OAuth**, **Stripe Checkout + Webhook** (Stripe CLI).<br>- Fix bug Backend phát sinh khi FE ghép API, chạy `php artisan test`.<br>- Review PR, merge `develop` → `main` & hoàn thiện `README.md`. | - Backend + MySQL chạy thật ổn định.<br>- Mailtrap, OAuth, Stripe test thành công End-to-End.<br>- Nhánh `main` sạch để nộp bài. |
| **Thành viên 2** | **FE 1** *(Storefront & Auth)* | - Gỡ Mock Store (`useMockStore`) ở phần Auth & Khách hàng.<br>- Nối `authApi.js` cho: `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `OAuthCallbackPage`.<br>- Nối `productApi.js` cho: `HomePage`, `ProductListPage` (tìm kiếm, lọc giá/hãng/size, phân trang), `ProductDetailPage` (biến thể, gửi/xem đánh giá thật).<br>- Xử lý hiển thị lỗi thật từ API (`401`, `422`) và trạng thái loading. | - Toàn bộ luồng Auth + Xem/Tìm/Lọc/Đánh giá xe đạp chạy dữ liệu thật từ MySQL. |
| **Thành viên 3** | **FE 2** *(Checkout & Admin)* | - Gỡ Mock Store ở phần Mua sắm & Quản trị (`useMockStore`, `useAdminMockStore`).<br>- Nối `cartApi.js` & `orderApi.js`: `CartPage`, `CheckoutPage` (chuyển hướng `checkout_url` **Stripe**, trang Success/Cancel), `OrderHistoryPage`, `ProfilePage`.<br>- Nối `adminApi.js` cho toàn bộ **Admin Portal**: `DashboardPage`, `ProductManagePage` (upload ảnh, biến thể), `OrderManagePage` (duyệt đơn), `UserManagePage`, `ReviewManagePage`, `FaqManagePage`. | - Luồng Giỏ hàng → Stripe → Đơn hàng chạy thật.<br>- Toàn bộ trang Admin thao tác trực tiếp trên MySQL. |
| **Thành viên 4** | **AI** *(Chatbot)* | - Nâng cấp [ChatbotService.php](../backend/app/Services/ChatbotService.php): kết nối LLM API (Gemini/OpenAI qua `.env`) hoặc tối ưu logic gợi ý xe từ bảng `products` & `faqs` trong MySQL.<br>- Gỡ Mock ở [ChatbotWidget.jsx](../frontend/src/components/chatbot/ChatbotWidget.jsx), nối `chatbotApi.js` (`POST /chatbot/message`, `GET /chatbot/history/{session_token}`).<br>- Test tư vấn chọn xe theo nhu cầu/tầm giá/chiều cao & viết phần **Giải pháp AI/Chatbot** cho Báo cáo. | - Chatbot trả lời thông minh và gợi ý đúng sản phẩm thật đang còn hàng trong DB. |
| **Thành viên 5** | **BA / QA & Báo cáo** | - Vẽ đầy đủ sơ đồ hệ thống (Use Case, ERD, Sequence Diagram) đưa vào báo cáo.<br>- Viết bộ **Test Case E2E** bám theo `SRS.md` & `BUSINESS_RULES.md`.<br>- Điều phối test E2E cả nhóm, ghi nhận bug và kiểm tra lại sau khi fix.<br>- Tổng hợp ảnh chụp chạy thật + nội dung kỹ thuật từ 4 thành viên, biên tập và xuất **File Báo cáo PDF**. | - Bộ Test Case & Biên bản test.<br>- **File Báo cáo PDF** hoàn chỉnh đúng chuẩn nộp bài. |

---

## 2. Lộ trình nước rút 13 ngày (29/12/2026 – 11/01/2027)

### Giai đoạn 1 (29/12 – 02/01): Chạy thật Backend & Tháo Mock phần Khách hàng
- **TV 1 (BE/Lead):** Dựng xong MySQL + Laravel chạy thật; test xong Mailtrap, OAuth và Stripe CLI Webhook.
- **TV 2 (FE 1):** Ghép xong `authApi.js` & `productApi.js` (Auth + Trang chủ + Danh sách/Lọc + Chi tiết).
- **TV 3 (FE 2):** Ghép xong `cartApi.js` & `orderApi.js` (Giỏ hàng + Checkout + Stripe + Lịch sử đơn + Profile).
- **TV 4 (AI):** Ghép xong `ChatbotWidget.jsx` với `chatbotApi.js` + hoàn thiện `ChatbotService.php`.
- **TV 5 (BA/QA):** Hoàn thiện Use Case, ERD, Sequence Diagram + Bộ Test Case + Khung Báo cáo PDF.

### Giai đoạn 2 (03/01 – 06/01): Ghép Admin thật & Fix lỗi chéo
- **TV 3 (FE 2):** Ghép xong toàn bộ `adminApi.js` cho Admin Portal (Dashboard, Sản phẩm, Đơn hàng, User, Review, FAQ).
- **TV 1 (BE/Lead) & TV 2 (FE 1):** Hỗ trợ fix bug API/UI khi ghép Admin và Storefront; viết thêm PHPUnit test.
- **TV 4 (AI):** Test đa dạng kịch bản hỏi đáp Chatbot và đồng bộ FAQ với Admin.
- **TV 5 (BA/QA):** Bắt đầu test từng phân hệ đã ghép xong, log bug cho các thành viên sửa.

### Giai đoạn 3 (07/01 – 11/01/2027): Kiểm thử E2E & Đóng gói Báo cáo PDF
- **07/01 – 08/01:** Cả nhóm test E2E toàn bộ luồng *(Login Social → Lọc xe → Hỏi Chatbot → Giỏ hàng → Stripe → Mailtrap → Admin duyệt đơn → Đánh giá)* và sửa dứt điểm mọi lỗi.
- **09/01:** Mỗi thành viên chụp ảnh màn hình chạy thật (Web + MySQL + Mailtrap + Stripe) gửi về cho **TV 5 (BA)**.
- **10/01:** **TV 5 (BA)** hoàn thiện & xuất **File Báo cáo PDF**; **TV 1 (BE/Lead)** merge `develop` → `main` và kiểm tra lần cuối `README.md`.
- **11/01/2027:** Nộp Source Code + Báo cáo PDF đúng hạn.

---

## 3. Quy tắc Git cho 5 thành viên
1. Luôn kéo code mới nhất từ `develop` trước khi làm: `git checkout develop` → `git pull origin develop`.
2. Tách nhánh riêng theo việc: `feature/be-stripe-oauth`, `feature/fe1-auth-product`, `feature/fe2-checkout-admin`, `feature/ai-chatbot`.
3. Tạo Pull Request vào `develop` để **TV 1 (BE/Lead)** review rồi mới merge; **không push thẳng lên `main`**.
