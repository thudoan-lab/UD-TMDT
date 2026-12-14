# Advance FE Homework – Chương 6 Advanced FrontEnd (bài tập cá nhân)

Học phần **Phát triển ứng dụng TMĐT** – UEH · Đoàn Thị Anh Thư · MSSV 88234020329 · Lớp 26C3INF50902701

Trang tổng: https://thudoan-lab.github.io/UD-TMDT/Advance-FE-Homework/

| Nhóm | Nội dung | Thư mục |
|---|---|---|
| 1 | Lab 07 – Advanced CSS: Layout (19 Exercise) | [`../CSS-NangCao/`](../CSS-NangCao/) |
| 2.1 | E-commerce Bootstrap “Thư Roastery”: xZoom, progress trạng thái kho, nhãn % giảm giá / New / Best seller, bootstrap-star-rating | [`Ecommerce/`](Ecommerce/) |
| 2.2 | jQuery cho trang LMS-UEH: bài nộp thứ 5, chủ đề có bài tập không và deadline | [`jQuery-LMS/`](jQuery-LMS/) |
| 2.3 | Game Flappy Bird: hình riêng, Level, Interval, phím ↓; bản mượt nâng cao | [`FlappyBird/`](FlappyBird/) |
| 3 | Game: Flexbox Froggy, Grid Garden, CodeCombat – ảnh chụp và lời giải nằm trong file Word | – |
| – | Bài tập 1 trên lớp (giữ nguyên, thư mục riêng) | [`../Advance-FE/`](../Advance-FE/) |

## Cấu trúc

```text
Advance-FE-Homework/
├── index.html                 # Trang tổng bài tập Chương 6
├── Ecommerce/
│   ├── ecommerce.html         # Trang chủ: navbar, carousel, danh mục, lưới sản phẩm
│   ├── ecommerce-detail.html  # Chi tiết: xZoom, form, đánh giá (star-rating), sản phẩm khác
│   ├── ecommerce-status.html  # Trạng thái đơn hàng
│   ├── css/shop.css  js/data.js  js/app.js
│   ├── images/                # Ảnh SVG tự vẽ: túi cà phê, phin, cold brew, banner, logo
│   └── vendor/                # jQuery 1.12.4, Bootstrap 3.4.1, xZoom 1.0.15, bootstrap-star-rating 4.1.2
├── jQuery-LMS/
│   ├── lms-script.js          # Dán vào Console trang môn học trên LMS
│   └── lms-demo.html          # Trang mô phỏng cấu trúc Moodle để chạy thử
└── FlappyBird/
    ├── index.html  js/script.js   # Bản cơ bản theo hướng dẫn freetuts + yêu cầu Level/Interval/phím ↓
    ├── smooth.html js/smooth.js   # Bản mượt: requestAnimationFrame, vật lý, pause, kỷ lục, âm thanh
    ├── css/style.css  images/     # bird.svg (chim Cà Phê), bamboo.svg (ống tre), bg.svg
```

## Ghi chú

- **E-commerce:** mỗi thẻ sản phẩm có ruy-băng `-xx%` (trái), nhãn `New` / `Best seller` (phải) và thanh Bootstrap `.progress` kèm đồng hồ đếm ngược. Còn ≤ 15% hàng thì thanh hiện “Sắp bán hết”. Mọi chỗ trước đây dùng `glyphicon-star` đã chuyển sang plugin `bootstrap-star-rating` (theme `krajee-svg`); khung “Viết đánh giá” dùng plugin ở chế độ nhập.
- **jQuery LMS:** script giữ nguyên đoạn code mẫu `$(".modtype_assign").each(...)`, sau đó lấy `.eq(4)` cho bài thứ 5. Script duyệt `li.section`: chủ đề không có `.modtype_assign` thì ghi “Không”. Deadline đọc từ dòng “Hạn chót/Due” trên trang môn học; nếu trang môn học không hiện thì `$.get` trang bài tập để đọc. Kết quả in ra `console.table` và một bảng nổi trên trang.
- **Flappy Bird:** bản cơ bản sửa lỗi `clearInterval(playGame())` của bài gốc (vòng lặp không dừng khi thua).
