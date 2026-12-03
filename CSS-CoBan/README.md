# CSS cơ bản – Lab 04: Introduction to CSS

Bài thực hành Chương 3 (CSS) – học phần **Phát triển ứng dụng TMĐT**, UEH.

## 1. Thông tin sinh viên

| | |
|---|---|
| Họ và tên | Đoàn Thị Anh Thư |
| MSSV | 88234020329 |
| Lớp học phần | 26C3INF50902701 |
| GitHub | https://github.com/thudoan-lab |
| Repository | https://github.com/thudoan-lab/UD-TMDT |

## 2. Đường dẫn GitHub Pages

- Trang chủ CSS-CoBan: https://thudoan-lab.github.io/UD-TMDT/CSS-CoBan/
- Bảng danh sách Exercise: https://thudoan-lab.github.io/UD-TMDT/CSS-CoBan/Lab04/
- Ví dụ một Exercise: https://thudoan-lab.github.io/UD-TMDT/CSS-CoBan/Lab04/Exercise09/lab04-exercise09.html

## 3. Mục tiêu thực hiện Lab 04

- Dùng CSS để định dạng và trình bày tài liệu HTML.
- Phân biệt inline style, embedded style sheet và external style sheet.
- Sử dụng các bộ chọn: element, class, id, attribute, pseudo-class, contextual.
- Hiểu cascade, specificity và thứ tự áp dụng quy tắc CSS.
- Vận dụng CSS Box Model (content, padding, border, margin).
- Định dạng nền, ảnh nền, sprite, cỡ chữ, font chữ và đoạn văn.

## 4. Cấu trúc thư mục

```text
CSS-CoBan/
├── index.html            # Trang chủ: thông tin cá nhân, giới thiệu, liên kết Exercise, tự đánh giá
├── README.md
├── css/
│   └── home.css          # CSS dùng chung cho index.html và Lab04/index.html
├── images/
│   └── avatar.jpg        # Ảnh đại diện
└── Lab04/
    ├── index.html        # Bảng danh sách 13 Exercise
    ├── images/           # Tài nguyên ảnh của bài Lab (dùng chung cho các Exercise)
    ├── Exercise01/  lab04-exercise01.html
    ├── Exercise02/  lab04-exercise02.html            # tự tạo từ 4.1 (file ZIP không có)
    ├── Exercise03/  lab04-exercise03.html + .css      # tự tạo file .css
    ├── Exercise04/  lab04-exercise04.html + .css
    ├── ...
    └── Exercise13/  lab04-exercise13.html + .css
```

Mỗi Exercise nằm trong thư mục riêng, đường dẫn ảnh dùng `../images/...` để trỏ về thư mục ảnh chung.

## 5. Nội dung các nhóm Exercise

| Nhóm | Exercise | Nội dung chính |
|---|---|---|
| 1. Thêm CSS vào trang | 4.1 – 4.3 | Inline style (`style="..."`), embedded style (`<style>`), external style (`<link>`). Exercise 4.2 cho thấy inline style ghi đè embedded style. |
| 2. CSS Selectors | 4.4 – 4.7 | `h3#reviews`, `.first`; `[title]`, `[title="Calgary"]`, `[title*=]`, `[title^=]`; `a:link`, `a:visited`, `a:hover`, menu ngang; `section p`, `div p`, `section>p`, `h3+p`, `h3~p`. |
| 3. Cascade, Box Model, Background | 4.8 – 4.10 | Kế thừa và specificity (element < class < id); CSS reset, margin – border – padding, margin collapsing; hộp bo góc, ảnh nền, sprite với `background-position: -120px -72px`. |
| 4. Font & đoạn văn | 4.11 – 4.13 | Cỡ chữ px/rem; Google Fonts Lobster & Lato; `text-align`, `text-indent`, `line-height`, `text-transform`, `letter-spacing`, `text-shadow`. |

Trong mỗi file CSS có chú thích từng bước của Lab04.pdf. Với các bước “thay đổi selector rồi test” (4.5, 4.7), file giữ kết quả bước cuối và ghi các selector đã thử trong chú thích.

## 6. Hướng dẫn truy cập

1. Mở trang chủ https://thudoan-lab.github.io/UD-TMDT/CSS-CoBan/.
2. Kéo xuống mục **Exercises** và bấm vào từng bài, hoặc bấm **Xem bảng tổng hợp Lab 04**.
3. Trong bảng tổng hợp, cột **Liên kết** có nút **Xem** (kết quả) và **Mã nguồn** (thư mục trên GitHub).
4. Chạy trên máy: mở `CSS-CoBan/index.html` bằng trình duyệt hoặc Live Server, không cần cài đặt gì thêm.

## 7. Ghi chú

- File ZIP mẫu không có `lab04-exercise02.html` và `images/share.png`. Em tự tạo Exercise 4.2 từ Exercise 4.1, và tạo `share.png` bằng cách cắt biểu tượng share trong `glyphicons-halflings.png`.
- Link Google Fonts dùng `https://` để không bị trình duyệt chặn khi chạy trên GitHub Pages.
