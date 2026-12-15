# CSS nâng cao – Lab 07: Advanced CSS Layout

Bài thực hành Chương 5 (Advanced CSS – Layout), thuộc bài tập cá nhân Chương 6 Advanced FrontEnd (Nhóm 1), học phần **Phát triển ứng dụng TMĐT**, UEH.

## 1. Thông tin sinh viên

| | |
|---|---|
| Họ và tên | Đoàn Thị Anh Thư |
| MSSV | 88234020329 |
| Lớp học phần | 26C3INF50902701 |
| GitHub | https://github.com/thudoan-lab |
| Repository | https://github.com/thudoan-lab/UD-TMDT |

## 2. Mục tiêu thực hiện Lab 07

- Điều khiển document flow và đổi cách hiển thị bằng `display`.
- Định vị phần tử bằng `position: relative / absolute`, xếp lớp bằng `z-index`.
- Dùng `float` và `clear`, dựng bố cục hai cột và ba cột.
- Thiết kế responsive bằng media query và viewport.
- Dùng CSS3 transforms, transitions, filters, animations.
- Dùng Bootstrap grid và các thành phần có sẵn.

## 3. Cấu trúc thư mục

```text
CSS-NangCao/
├── index.html           # Trang chủ: thông tin cá nhân, giới thiệu, liên kết Exercise, kiến thức, tự đánh giá
├── README.md
├── css/style.css        # CSS cho trang chủ và trang danh sách Lab 07
├── images/avatar.jpg
└── Lab07/
    ├── index.html       # Bảng mô tả 19 Exercise
    ├── bootstrap/       # Bootstrap 3 (css, fonts, js) từ bộ file của Lab
    ├── images/          # Ảnh dùng chung (tiny/, travel/, new-banner.png, menu.png, ...)
    ├── Exercise01/ lab07-exercise01.html + lab07-exercise01.css
    ├── ...
    ├── Exercise12/ lab07-exercise12.html + -desktop.css + -mobile.css
    ├── ...
    └── Exercise19/ lab07-exercise19.html  (Bootstrap)
```

## 4. Nội dung các nhóm Exercise

| Nhóm | Exercise | Nội dung |
|---|---|---|
| 1 | 7.1–7.4 | Document flow, relative/absolute positioning, z-index |
| 2 | 7.5–7.9 | Float, float trong container, nhiều phần tử float, clear, caption và banner chồng lên ảnh |
| 3 | 7.10–7.13 | Bố cục 2 cột (float), 3 cột (absolute), media query desktop/mobile, viewport và menu select |
| 4 | 7.14–7.18 | Transform, transition, transition nhiều thuộc tính, 12 filter, animation keyframes |
| 5 | 7.19 | Bootstrap grid, navbar, panel, list-group, jumbotron, button, nested columns |

Ghi chú: bộ ZIP gốc không có `lab07-exercise13.html` nên theo hướng dẫn của thầy, Exercise 7.13 được làm tiếp ngay trên bộ file của 7.12 (`Exercise12/`), không tạo trang HTML riêng; các phần thêm cho 7.13 có chú thích `7.13` trong code. Bộ file đã đối chiếu với ZIP của thầy (Lab CSS nâng cao.zip): đủ toàn bộ file HTML/CSS mẫu (kể cả `lab07-exercise12.css`), thư mục `images/` và `bootstrap/` giữ nguyên. Chỉ sửa những lỗi trong file gốc làm trang không chạy đúng: link CSS `lab05-exercise06/07.css` → `lab07-…` (7.6, 7.7), dòng `font-family { … }` viết sai cú pháp (7.10–7.12), thiếu `filter:` ở `.huerotate` (7.17), `sns-serif` (7.17), thẻ `<button>` chưa đóng (7.19).

## 5. GitHub Pages

- Trang chủ CSS-NangCao: https://thudoan-lab.github.io/UD-TMDT/CSS-NangCao/
- Danh sách Exercise Lab 07: https://thudoan-lab.github.io/UD-TMDT/CSS-NangCao/Lab07/
- Ví dụ một Exercise: https://thudoan-lab.github.io/UD-TMDT/CSS-NangCao/Lab07/Exercise09/lab07-exercise09.html

## 6. Hướng dẫn truy cập

1. Mở trang chủ CSS-NangCao, chọn nhóm bài và bấm số Exercise (7.1 … 7.19), hoặc bấm “Xem bảng mô tả chi tiết”.
2. Với 7.7, 7.10–7.13 và 7.19: thu nhỏ/phóng to cửa sổ trình duyệt (hoặc bật chế độ thiết bị di động trong DevTools) để xem bố cục thay đổi.
3. Với 7.15–7.17: rê chuột lên nút/ảnh để xem transition và ảnh gốc khi bỏ filter.
4. Chạy cục bộ: mở `CSS-NangCao/index.html` trực tiếp bằng trình duyệt, không cần server.
