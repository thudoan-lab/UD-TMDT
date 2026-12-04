# JavaScript Labs – Lab 08, 09, 10

Bài thực hành Chương 4 (JavaScript) – học phần **Phát triển ứng dụng TMĐT**, UEH.

## 1. Thông tin sinh viên

| | |
|---|---|
| Họ và tên | Đoàn Thị Anh Thư |
| MSSV | 88234020329 |
| Lớp học phần | 26C3INF50902701 |
| GitHub | https://github.com/thudoan-lab |
| Repository | https://github.com/thudoan-lab/UD-TMDT |

## 2. Đường dẫn GitHub Pages

- Trang chủ JavaScript-Labs: https://thudoan-lab.github.io/UD-TMDT/JavaScript-Labs/
- Lab 08: https://thudoan-lab.github.io/UD-TMDT/JavaScript-Labs/Lab08/
- Lab 09: https://thudoan-lab.github.io/UD-TMDT/JavaScript-Labs/Lab09/
- Lab 10: https://thudoan-lab.github.io/UD-TMDT/JavaScript-Labs/Lab10/

## 3. Mục tiêu thực hiện 03 bài Lab

- **Lab 08** – nắm cú pháp JavaScript: nhúng script, biến, kiểu dữ liệu, String/Date/Math, mảng, hàm, đối tượng, Browser Console.
- **Lab 09** – dùng DOM để đọc/sửa/tạo/xóa phần tử, xử lý sự kiện (click, mouseover, load, focus/blur, submit), kiểm tra form và gỡ lỗi bằng DevTools.
- **Lab 10** – dùng thư viện jQuery: selector, sự kiện, chèn phần tử, hiệu ứng, GET request và xử lý jqXHR.

## 4. Cấu trúc thư mục

```text
JavaScript-Labs/
├── index.html            # Trang chủ: thông tin cá nhân, giới thiệu, liên kết 3 Lab, kiến thức, tự đánh giá
├── README.md
├── css/style.css         # CSS cho trang chủ và 3 trang danh sách Lab
├── js/main.js            # Tab kiến thức, menu theo vị trí cuộn, nút lên đầu trang, đếm số
├── images/avatar.jpg
├── Lab08/
│   ├── index.html        # Bảng 12 Exercise
│   ├── css/  images/  flags/          # tài nguyên dùng chung của Lab 08
│   ├── Exercise01/ lab08-exercise01.html
│   ├── Exercise03/ lab08-exercise03.html + hello.js
│   ├── Exercise05/ lab08-exercise05.html (+ bản lỗi) + js/hello.js
│   ├── Exercise06/ … Exercise11/  lab08-exerciseXX.html + js/lab08-exerciseXX.js
│   └── Exercise12/ lab08-exercise12.html + js/travel-data.js + js/lab08-exercise12.js
├── Lab09/
│   ├── index.html        # Bảng 8 Exercise
│   ├── css/  images/
│   └── Exercise01/ … Exercise08/  lab09-exerciseXX.html + js/lab09-exerciseXX.js
└── Lab10/
    ├── index.html        # Bảng 10 Exercise
    ├── css/  images/  data/cities.json
    ├── js/jquery-3.1.1.min.js        # bản jQuery dự phòng khi CDN lỗi
    └── Exercise01/ … Exercise10/  lab10-exerciseXX.html + js/lab10-exerciseXX.js
```

Mỗi Exercise nằm trong thư mục riêng; tài nguyên (CSS, ảnh) dùng chung của từng Lab được tham chiếu bằng `../css/…`, `../images/…`.

## 5. Nội dung từng Lab

| Lab | Exercise | Nội dung chính |
|---|---|---|
| 08 | 8.1 – 8.5 | Bật/tắt JavaScript, script nhúng và file ngoài, `<noscript>`, Browser Console (`console.log/warn/error`). |
| 08 | 8.6 – 8.7 | String object và literal, `==` / `===`, Date, Math; mảng với `push()`, `unshift()`, vẽ bảng lịch bằng vòng lặp. |
| 08 | 8.8 – 8.12 | Hàm, phạm vi biến, hàm là object, hàm ẩn danh; object literal, constructor, mảng đối tượng, `for...in`; bài Test Your Knowledge (`exercise.html`). |
| 09 | 9.1 – 9.3 | `getElementById`, `querySelector(All)`, `innerHTML/innerText`, quan hệ node, `createElement`, `appendChild`, `removeChild`. |
| 09 | 9.4 – 9.6 | `addEventListener` cho click, mouseover/mouseout, sự kiện `load`, breakpoint trong DevTools. |
| 09 | 9.7 – 9.8 | focus/blur trên form, kiểm tra ô trống khi submit và hiện thông báo lỗi. |
| 10 | 10.1 – 10.3 | jQuery CDN + bản dự phòng, `val()`, `html()`, `attr()`, `css()`, `addClass()`, selector nâng cao. |
| 10 | 10.4 – 10.5 | `on()`, `off()`, document ready, nối chuỗi handler; `after`, `before`, `append`, `prepend`, `insertBefore`. |
| 10 | 10.6 – 10.8 | fade, slide, popup xem ảnh lớn, `animate()` nhiều bước. |
| 10 | 10.9 – 10.10 | `$.get()`, `$.each()`, jqXHR `done()` / `fail()` / `always()`. |

## 6. Hướng dẫn truy cập

1. Mở trang chủ https://thudoan-lab.github.io/UD-TMDT/JavaScript-Labs/.
2. Ở mục **Bài Lab**, bấm **Vào Lab 08 / 09 / 10** để mở bảng danh sách Exercise.
3. Trong bảng, cột **Liên kết** có **Xem** (chạy trên trình duyệt) và **Mã nguồn** (thư mục trên GitHub).
4. Một số bài cần mở DevTools (F12) để xem kết quả: 8.5, 8.8, 9.2, 9.6.
5. Chạy trên máy: mở thư mục bằng Live Server (VS Code). Bài 10.9, 10.10 dùng `$.get()` nên cần chạy qua http, không mở trực tiếp bằng `file://`.

## 7. Ghi chú

- Bài 8.1: trang `examples.funwebdev.com/JavaScriptTest.php` không còn dùng được nên em tự viết trang kiểm tra tương tự.
- Bài 8.12 là file `exercise.html` trong bộ mã nguồn Lab 08: thay các danh sách viết cứng bằng hàm JavaScript.
- Bài 10.9, 10.10: web service `randyconnolly.com/funwebdev/services/travel/cities.php` hiện trả về nội dung rỗng và chỉ chạy qua http (GitHub Pages dùng https nên bị chặn), vì vậy em dùng `Lab10/data/cities.json` có cùng cấu trúc. Bài 10.10 có thêm nút gọi URL sai để kiểm tra nhánh `fail()`.
- jQuery tải từ `https://code.jquery.com/jquery-3.1.1.min.js`, nếu CDN lỗi thì tự dùng `Lab10/js/jquery-3.1.1.min.js`.
