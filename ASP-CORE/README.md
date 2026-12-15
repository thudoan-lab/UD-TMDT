# AniLib – ASP.NET Core MVC (.NET 10)

**Sinh viên:** Đoàn Thị Anh Thư – MSSV 88234020329  
**Học phần:** Phát triển ứng dụng TMĐT – 26C3INF50902701

## Mục tiêu
Website bán phim hoạt hình/anime trực tuyến: quản lý phim và thể loại, upload ảnh poster, giỏ hàng lưu trong Session, đặt hàng (Checkout) lưu đơn vào SQL Server và gửi email xác nhận qua Gmail.

## Công nghệ
- ASP.NET Core MVC .NET 10 (LTS), C#, Razor, Bootstrap 5
- Entity Framework Core 10 + SQL Server (MS SQL 2025 Express trên Somee.com; bản chạy local và bản hosting dùng chung CSDL này)
- ASP.NET Core Identity (đăng ký/đăng nhập)
- Session + Newtonsoft.Json cho giỏ hàng; SmtpClient + Gmail App Password gửi email

## Chức năng
| Chức năng | Đường dẫn |
|---|---|
| Cửa hàng: lưới phim dạng vé, tìm theo tên/nội dung, lọc theo thể loại, nút Mua | `/`, `/Movies?q=...&genreId=...` |
| Quản lý phim: bảng poster, giá, đường dẫn ảnh; sửa / xem / xóa | `/Movies/Manage` |
| Thêm / sửa phim: chọn thể loại từ danh sách, xem trước poster, upload ảnh (mặc định `no-image.jpg`, sửa không chọn ảnh thì giữ ảnh cũ) | `/Movies/Create`, `/Movies/Edit/{id}` |
| Quản lý thể loại (đếm số phim; xóa thể loại thì bỏ liên kết phim) | `/Genres` |
| Giỏ hàng: thêm, tăng/giảm số lượng, xóa, tổng tiền; thanh menu luôn hiện giỏ | `/Movies/AddToCart/{id}`, `/Movies/Cart`, `/Movies/UpdateQuantity`, `/Movies/RemoveFromCart` |
| Checkout: kiểm tra thông tin giao hàng, lưu HoaDon/ChiTietHoaDon/ShippingDetail, gửi email, trang cảm ơn có mã đơn | `/Movies/Checkout` |
| Validation tự viết: ngày phát hành ≥ hôm nay, thể loại phải tồn tại | `Validation/` |

## Cấu trúc thư mục
```
ASP-CORE/
├── README.md
├── SourceCode/
│   ├── 88234020329_DoanThiAnhThu/      # dự án MVC
│   │   ├── Controllers/  (MoviesController, GenresController, HomeController)
│   │   ├── Models/       (Movie, Genre, HoaDon, ChiTietHoaDon, ShippingDetail)
│   │   ├── Data/         (ApplicationDbContext)
│   │   ├── Migrations/   (InitialCreate, Movie, HoaDon, Shipping)
│   │   ├── Validation/   (CheckDateGreaterThanTodayAttribute, GenreAttribute)
│   │   ├── Extension/    (SessionExtensions, EmailServiceNew)
│   │   ├── Views/        (Movies, Genres, Shared)
│   │   ├── wwwroot/images/no-image.jpg
│   │   └── appsettings.example.json
│   └── sample-images/                  # 6 poster tự thiết kế để upload khi nhập dữ liệu
└── Report/
    ├── BaiTap_CaNhan_ASP_CORE_LMS.docx
    └── images/
```

## Giao diện
Chủ đề "bầu trời mùa hè": xanh trời `#2F80ED`, vàng hướng dương `#FFC83D`, navy `#15233D`; font Paytone One (tiêu đề) và Be Vietnam Pro (nội dung). Thẻ phim thiết kế như vé xem phim. Responsive từ 390 px (điện thoại) đến màn hình lớn. Thông báo kiểm tra dữ liệu bằng tiếng Việt.

## Cấu hình cơ sở dữ liệu
1. Copy `appsettings.example.json` thành `appsettings.json` (file này **không** commit, đã có trong `.gitignore`).
2. Điền `DefaultConnection` bằng connection string của Somee, giữ `;TrustServerCertificate=True` ở cuối.
3. Điền `Email:Address` và `Email:AppPassword` (Gmail App Password 16 ký tự).

Nếu muốn thử với SQL Server local bằng Docker (tùy chọn, không bắt buộc):
```bash
docker run -d --name mssql-lab -e ACCEPT_EULA=Y -e 'MSSQL_SA_PASSWORD=<MatKhau>' -p 1434:1433 mcr.microsoft.com/mssql/server:2022-latest
# DefaultConnection: Server=localhost,1434;Database=PTUDW_88234020329;User Id=sa;Password=<MatKhau>;TrustServerCertificate=True
```

## Cách chạy
```bash
cd SourceCode/88234020329_DoanThiAnhThu
dotnet tool install --global dotnet-ef --version 10.0.*
dotnet restore
dotnet ef database update          # tạo bảng
dotnet run --launch-profile http   # mở địa chỉ ở dòng "Now listening on"
```
Publish lên Somee: `dotnet publish -c Release -o ./publish`, nén **nội dung** thư mục publish thành `publish.zip`, upload vào File manager của Somee và chọn *Upload and Extract*. File `.csproj` đã cấu hình để bản Release không kèm gói scaffold, bản dịch và runtime Linux/macOS (khoảng 51 MB, dưới hạn mức 150 MB của gói free). Khi upload lại mà file `.dll` bị khóa, tải `app_offline.htm` lên thư mục gốc trước, xong thì xóa đi.

## Website triển khai
- URL: http://uehanilib88234020329.somee.com (Somee, gói free – chỉ HTTP, có banner quảng cáo)
- GitHub: https://github.com/thudoan-lab/UD-TMDT/tree/main/ASP-CORE
