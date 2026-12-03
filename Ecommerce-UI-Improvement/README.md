# E-commerce UI Improvement

## 1. Giới thiệu
Bài tập cá nhân Chương 1 môn Phát triển ứng dụng WEB/TMĐT (UEH).
Sau khi khảo sát website Tiki, em chọn cải tiến **thẻ sản phẩm trong trang kết quả tìm kiếm "iphone"**: thẻ hiện rõ màu sắc, dung lượng và giá gốc để khách so sánh ngay trên danh sách.

## 2. Website tham khảo
- Tên website: Tiki
- URL: https://tiki.vn
- Khu vực đã khảo sát: Trang chủ, Danh mục sản phẩm, Chi tiết sản phẩm, Tìm kiếm, Giỏ hàng

## 3. Chức năng
- Hiển thị danh sách 4 sản phẩm mẫu và dòng "Kết quả cho 'iphone'".
- Mỗi thẻ hiển thị: ảnh, nhãn % giảm, tên, màu sắc (chấm màu + tên màu), các dung lượng, giá khuyến mãi, giá gốc gạch ngang, đánh giá, số đã bán, thời gian giao, nút "Thêm vào giỏ".
- Bố cục hỗ trợ nhiều kích thước màn hình: máy tính 4 cột, máy tính bảng 3 cột, điện thoại 2 cột.

## 4. Công nghệ
- HTML5
- CSS3 (Flexbox, CSS Grid, Media Query, CSS Variables)

## 5. Cách chạy
Mở file `index.html` bằng trình duyệt.
Hoặc xem bản online tại GitHub Pages: https://thudoan-lab.github.io/UD-TMDT/Ecommerce-UI-Improvement/

## 6. Cải tiến đã thực hiện
**Vấn đề ban đầu:** Trên Tiki, khi tìm "iphone", thẻ sản phẩm chỉ ghi số lượng màu (ví dụ "2 Màu"), không ghi màu gì và không ghi dung lượng. Khách phải bấm vào từng sản phẩm mới biết, khó so sánh.

**Thay đổi đã thực hiện:**
- Thêm hàng **Màu**: chấm tròn đúng màu kèm tên màu (Đen | Trắng | Xanh lưu ly).
- Thêm hàng **Dung lượng**: các ô 128GB | 256GB | 512GB.
- Hiện **giá gốc gạch ngang** cạnh giá khuyến mãi.
- Thêm dòng "Kết quả cho 'iphone'" để khách biết hệ thống đã hiểu đúng từ khoá.

## 7. Hỗ trợ từ AI
AI (Claude) hỗ trợ khảo sát ban đầu, phân tích các khu vực, đề xuất bố cục và viết mã HTML/CSS. Em đã kiểm tra lại kết quả khảo sát trên Tiki, chạy thử trang ở kích thước máy tính và điện thoại, và tự chỉnh sửa: [ghi điểm em tự sửa]. Chi tiết xem file `AI_USAGE.md`.
