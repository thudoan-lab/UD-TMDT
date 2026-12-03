# Bài tập HTML – Phát triển ứng dụng WEB/TMĐT

Bài tập cá nhân học phần **Phát triển ứng dụng WEB/TMĐT** – Trường Đại học Kinh tế TP.HCM (UEH).
Giảng viên: TS. Nguyễn Mạnh Tuấn.

- **Xem trực tiếp:** https://thudoan-lab.github.io/UD-TMDT/HTML-CoBan/
- **Mã nguồn:** https://github.com/thudoan-lab/UD-TMDT/tree/main/HTML-CoBan

---

## 1. Cấu trúc thư mục

```
HTML-CoBan/
├── index.html            # Câu 1 – 7 (gộp trong một trang)
├── html4_to_html5.html   # Câu 8 – HTML5 layout
├── HTML5 Quiz_S.html     # Câu 9 – HTML5 form
├── images/               # Hình minh họa dùng cho câu 2, 4, 5, 8
│   ├── cong-nghe-phan-mem.jpg
│   ├── thuong-mai-dien-tu.jpg
│   ├── he-thong-thong-tin.jpg
│   ├── httt-kinh-doanh.jpg
│   ├── erp.jpg
│   └── logo-bit.jpg
└── audio/
    └── nhac-nen.wav      # Nhạc nền cho câu 2
```

## 2. Cách chạy

Không cần cài đặt gì. Có thể:

- Mở link GitHub Pages ở trên, **hoặc**
- Tải repo về và mở `index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari).

Từ `index.html` có liên kết sang câu 8 và câu 9.

> Lưu ý: nhiều trình duyệt chặn tự phát nhạc khi vừa mở trang. Nếu nhạc nền chưa phát, bấm nút ▶ trên thanh audio.

---

## 3. Nội dung từng câu

### Câu 1 – Tiêu đề (`index.html`)

| Nội dung | Thẻ | Định dạng |
|---|---|---|
| Chào mừng bạn đến website của trường ĐHKT TP.HCM | `<h1>` | canh giữa, chữ xanh (blue), in đậm |
| Khoa Công Nghệ Thông Tin Kinh Doanh | `<h2>` | canh phải, chữ đỏ (red), in nghiêng |

Định dạng bằng CSS: `text-align`, `color`, `font-weight`, `font-style`.

### Câu 2 – Hình nền, nhạc nền, chữ chạy (`index.html`)

- **Hình nền:** `background-image` của thẻ `body`, có lớp phủ trắng mờ để chữ dễ đọc, `background-attachment: fixed`.
- **Nhạc nền:** thẻ `<audio controls autoplay loop>` với `<source type="audio/wav">` (theo hướng dẫn w3schools HTML5 Audio).
- **Chữ chạy:** thẻ `<marquee>` chạy dòng "Chào mừng bạn đến website của trường ĐHKT TP.HCM".

### Câu 3 – Danh sách (`index.html`, mục `#cau3`)

- Danh sách Introdution / Developement / Climax: `<ol type="I">` (số La Mã) lồng `<ol type="1">`.
- Danh sách chuyên ngành đào tạo: `<ul>` lồng `<ul>`; cấp 1 dấu chấm tròn đặc, cấp 2 vòng tròn rỗng (`list-style-type: circle`).

### Câu 4 – Nội dung đào tạo (`index.html`, mục `#cau4`)

Hai khối tin xếp dọc: hình, tiêu đề, đoạn mô tả – "Công nghệ Phần mềm" và "Ngành Thương mại điện tử".

### Câu 5 – Các chuyên ngành có liên kết (`index.html`, mục `#cau5`)

- Ba thẻ xếp ngang (CSS flexbox): hình + tiêu đề + mô tả. Hình và tiêu đề đều là liên kết.
- Danh sách liên kết:
  - CÔNG NGHỆ PHẦN MỀM → http://bit.ueh.edu.vn/cong-nghe-phan-mem/
  - Thương mại điện tử → http://bit.ueh.edu.vn/chuyen-nganh-thuong-mai-dien-tu/
  - HỆ THỐNG THÔNG TIN KINH DOANH → http://bit.ueh.edu.vn/chuyen-nganh-he-thong-thong-tin-kinh-doanh/
- Liên kết ra ngoài mở ở tab mới (`target="_blank"`).

### Câu 6 – Liên kết trong trang (`index.html`)

Liên kết neo (anchor) tới `id` của từng mục:

| Liên kết | `href` |
|---|---|
| Câu 3 | `#cau3` |
| Câu 4 | `#cau4` |
| Câu 5 | `#cau5` |
| Về đầu trang | `#top` |

Ngoài ra có thêm nút "↑ Về đầu trang" cố định ở góc phải màn hình (`position: fixed`).

### Câu 7 – Bảng (`index.html`, mục `#cau7`)

Bảng "Mạng nghệ thuật & giải trí":

- Dòng tiêu đề gộp 2 cột bằng `colspan="2"`, chữ xanh, cỡ lớn.
- Hàng tiêu đề cột dùng `<th>`: Phim, Ngày chiếu.
- Dữ liệu: Sherlock Holmes – Thứ hai; Lovejoy – Thứ hai.

### Câu 8 – HTML5 layout (`html4_to_html5.html`)

Dựa trên file mẫu `html4_to_html5.html`, thay các thẻ `div` bằng thẻ ngữ nghĩa HTML5 tương ứng:

| Thẻ `div` cũ (theo class) | Thẻ HTML5 |
|---|---|
| `.header` | `<header>` |
| `.pagehgroup` | `<hgroup>` |
| `.nav` | `<nav>` |
| `.section` | `<section>` |
| `.article` (và các `div` bài viết không có class) | `<article>` |
| `.aside` | `<aside>` |
| `.figure` | `<figure>` |
| `.figcaption` | `<figcaption>` |
| `.footer` | `<footer>` |

Nội dung được điền theo hình mẫu của đề:

- **Header:** tiêu đề "HTML5 Structure", logo Khoa Công Nghệ Thông Tin Kinh Doanh, thanh điều hướng gồm Chương trình Đại học, CT Liên thông Đại học, Chương trình Sau đại học, Chương trình quốc tế.
- **Section "Chương trình Đại học":** bài viết về Hệ thống hoạch định nguồn lực doanh nghiệp (ERP) có hình minh họa; thêm bài viết về Ngành Thương mại điện tử.
- **Aside "Liên kết":** Hệ thống thông tin kinh doanh (có hình), Công nghệ phần mềm, Thương mại điện tử.
- **Footer** của trang.

Phần CSS của file mẫu được giữ nguyên; chỉ bổ sung vài dòng CSS cuối file để căn chỉnh nội dung giống hình mẫu.

### Câu 9 – HTML5 form (`HTML5 Quiz_S.html`)

Dựa trên file mẫu `HTML5 Quiz_S.html`:

| Yêu cầu | Cách làm |
|---|---|
| Placeholder cho tất cả câu hỏi | thuộc tính `placeholder` ở cả 5 ô nhập |
| Tất cả câu hỏi phải nhập liệu | thuộc tính `required` ở cả 5 ô nhập |
| Câu 1 chỉ chấp nhận màu hợp lệ | `type="text"` + `pattern` chỉ nhận tên màu tiếng Anh (red, orange, blue, …) hoặc mã hex (`#fa0`, `#ffa500`); có `datalist` gợi ý màu |
| Câu 2 chỉ nhận số nguyên ≥ 20 | `type="number" min="20" step="1"` |
| Câu 4 chỉ chấp nhận ngày hợp lệ | `type="date"` |
| Câu 5 chỉ chấp nhận URL hợp lệ | `type="url"` |

Bổ sung:

- Câu 3 có `pattern` chỉ cho nhập chữ số 9 và các phép toán `+ - * /`, không khoảng trắng.
- Mỗi ô có `title` hiển thị thông báo khi nhập sai; ô hợp lệ viền xanh, ô sai viền đỏ (CSS `:valid` / `:invalid`).

*Lý do câu 1 không dùng `type="color"`:* ô chọn màu luôn có sẵn giá trị mặc định (`#000000`) nên `required` không có tác dụng, và ô này không hiển thị được `placeholder`. Dùng `pattern` đáp ứng được cả ba yêu cầu: bắt buộc nhập, có placeholder, chỉ nhận màu hợp lệ.

---

## 4. Ghi chú

- Trang nguồn https://bit.ueh.edu.vn/dao-tao hiện không truy cập được (lỗi 404). Vì vậy hình ảnh và nội dung mô tả ở câu 4, 5, 8 được lấy từ hình minh họa trong đề bài.
- Nhạc nền (`audio/nhac-nen.wav`) là một đoạn giai điệu ngắn tự tạo, không vi phạm bản quyền.
- Đã kiểm tra hiển thị trên Google Chrome.
