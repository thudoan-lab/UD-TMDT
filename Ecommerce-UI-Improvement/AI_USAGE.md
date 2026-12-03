# AI Usage Log

## 1. Công cụ AI
Tên công cụ: Claude (Anthropic)

## 2. Mục đích sử dụng
- Khảo sát ban đầu 5 khu vực của Tiki (trang chủ, danh mục, chi tiết sản phẩm, tìm kiếm, giỏ hàng) và viết bảng khảo sát.
- Phân tích website theo Prompt 1.
- Đề xuất bố cục thẻ sản phẩm và viết mã HTML/CSS.
- Viết README.md và file này.

## 3. Prompt đã sử dụng

**Prompt 1 – Phân tích website**
> Bạn là chuyên gia phân tích nghiệp vụ và thiết kế trải nghiệm người dùng cho website thương mại điện tử. Tôi đang khảo sát website: Tiki – https://tiki.vn. Hãy giúp tôi lập bảng phân tích các khu vực: Trang chủ, Danh mục sản phẩm, Chi tiết sản phẩm, Tìm kiếm, Giỏ hàng. Với mỗi khu vực, hãy nêu: mục đích của chức năng, thành phần giao diện cần có, điểm thuận tiện đối với khách hàng, một vấn đề có thể phát sinh, một đề xuất cải tiến. Không khẳng định những tính năng chưa được kiểm chứng. Phân biệt rõ nhận xét dựa trên quan sát và đề xuất của AI.

**Prompt 2 – Đề xuất giao diện**
> Tôi đang thực hiện bài tập phát triển giao diện website thương mại điện tử bằng HTML5 và CSS3. Tôi muốn cải tiến khu vực: thẻ sản phẩm trong trang kết quả tìm kiếm "iphone" trên Tiki – thẻ chỉ ghi "2 Màu" mà không ghi màu gì, không ghi dung lượng. Đối tượng sử dụng: khách hàng mua sắm trực tuyến tại Việt Nam. Hãy đề xuất: bố cục giao diện, các thành phần HTML, cách tổ chức CSS, cách hiển thị trên máy tính và điện thoại, những điểm cần kiểm tra về khả năng sử dụng. Trước tiên, hãy giải thích phương án thiết kế. Chưa tạo toàn bộ mã nguồn cho đến khi tôi yêu cầu.

**Prompt 3 – Tạo mã nguồn**
> Dựa trên phương án đã thống nhất, hãy tạo một trang giao diện thương mại điện tử bằng HTML5 và CSS3. Yêu cầu: có tiêu đề và khu vực sản phẩm; tối thiểu 4 sản phẩm mẫu; mỗi sản phẩm có hình ảnh, tên, giá và nút thao tác; bố cục phù hợp máy tính và điện thoại; HTML rõ ràng; CSS tách file riêng; không backend, không cơ sở dữ liệu; không thư viện thừa. Giải thích cách chạy trang web và những phần tôi cần kiểm tra.

## 4. Kết quả AI đề xuất
- Bảng khảo sát 5 khu vực. Các điểm cần cải thiện chính: popup quảng cáo che trang chủ, sản phẩm quảng cáo chiếm vị trí đầu danh mục, thẻ danh mục thiếu giá gốc, ít đánh giá so với số đã bán, giỏ hàng bắt đăng nhập.
- Thẻ sản phẩm gồm: ảnh + nhãn % giảm, tên (tối đa 2 dòng), chấm màu + tên màu, ô dung lượng, giá khuyến mãi + giá gốc gạch ngang, đánh giá, số đã bán, thời gian giao, nút "Thêm vào giỏ".
- Bố cục CSS Grid 4 / 3 / 2 cột theo kích thước màn hình; ảnh điện thoại tự vẽ bằng SVG để tránh dùng ảnh có bản quyền.

## 5. Kiểm tra và điều chỉnh
- Đã đối chiếu bảng khảo sát với Tiki thật. Nhận xét của AI về giỏ hàng (có ô mã giảm giá, chọn từng sản phẩm) bị tạm loại vì chưa kiểm chứng được khi chưa đăng nhập.
- Đã chạy trang ở kích thước máy tính và điện thoại (Chrome DevTools): không bị tràn ngang, các thẻ cao bằng nhau, nút mua thẳng hàng.
- Điểm em tự phát hiện và sửa: [ghi vấn đề, đoạn code trước → sau]

## 6. Phần tôi hiểu và có thể giải thích
- `display: grid` + `grid-template-columns: repeat(4, 1fr)`: chia lưới sản phẩm thành 4 cột bằng nhau.
- `@media (max-width: 600px)`: khi màn hình nhỏ hơn 600px thì đổi sang 2 cột và xếp header theo chiều dọc.
- `--c` (biến CSS) + `background: var(--c)`: mỗi chấm màu lấy màu từ thuộc tính `style` trong HTML, nên thêm màu mới không cần sửa CSS.
- Thẻ `<del>`: hiển thị giá gốc gạch ngang và cho trình đọc màn hình biết đây là giá đã bị bỏ.
- `margin-top: auto` trên nút "Thêm vào giỏ": đẩy nút xuống đáy thẻ để các nút thẳng hàng dù tên sản phẩm dài ngắn khác nhau.
