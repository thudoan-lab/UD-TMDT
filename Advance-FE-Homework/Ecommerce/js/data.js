/* Dữ liệu cửa hàng Thư Roastery – cà phê rang xay đặc sản Việt Nam */
var CATEGORIES = [
  { id: "hat", name: "Cà phê hạt rang", count: 4 },
  { id: "blend", name: "Cà phê blend", count: 2 },
  { id: "dungcu", name: "Dụng cụ pha", count: 2 },
  { id: "uong", name: "Cà phê pha sẵn", count: 1 },
  { id: "combo", name: "Combo quà tặng", count: 0 },
  { id: "tra", name: "Trà & cacao", count: 0 }
];

/* stock: tổng số lượng mở bán; sold: đã bán -> thanh progress trạng thái kho
   tag: "new" | "best" | "" ; oldPrice = 0 nghĩa là không giảm giá */
var PRODUCTS = [
  { id: "arabica-cau-dat", cat: "hat", name: "Arabica Cầu Đất", short: "Hạt Arabica trồng ở độ cao 1.500 m, chua thanh, hậu ngọt, hương trái cây chín.",
    price: 185000, oldPrice: 229000, rating: 4.5, reviews: 128, sold: 172, stock: 200, tag: "best" },
  { id: "robusta-bmt", cat: "hat", name: "Robusta Buôn Ma Thuột", short: "Đậm, đắng dịu, nhiều caffeine – hợp pha phin truyền thống và cà phê sữa đá.",
    price: 159000, oldPrice: 195000, rating: 4.7, reviews: 342, sold: 188, stock: 200, tag: "best" },
  { id: "culi-dac-biet", cat: "hat", name: "Culi Đặc Biệt", short: "Hạt tròn culi chọn lọc, vị mạnh, hương sô-cô-la đen, thể chất dày.",
    price: 179000, oldPrice: 199000, rating: 4.3, reviews: 64, sold: 41, stock: 150, tag: "" },
  { id: "moka-cau-dat", cat: "hat", name: "Moka Cầu Đất", short: "Giống Moka hiếm của Đà Lạt, thơm hoa, vị chua nhẹ, rất ít đắng.",
    price: 245000, oldPrice: 0, rating: 4.8, reviews: 23, sold: 4, stock: 60, tag: "new" },
  { id: "house-blend", cat: "blend", name: "House Blend 1kg", short: "70% Robusta + 30% Arabica, cân bằng đậm và thơm, dùng cho quán và văn phòng.",
    price: 289000, oldPrice: 350000, rating: 4.6, reviews: 211, sold: 96, stock: 120, tag: "" },
  { id: "espresso-blend", cat: "blend", name: "Espresso Blend", short: "Rang medium-dark cho máy espresso, crema dày, hậu caramel.",
    price: 315000, oldPrice: 0, rating: 4.4, reviews: 12, sold: 9, stock: 80, tag: "new" },
  { id: "phin-nhom", cat: "dungcu", name: "Phin nhôm truyền thống", short: "Phin nhôm nhẹ, giữ nhiệt tốt, pha 1 ly 25–30 g cà phê.",
    price: 39000, oldPrice: 49000, rating: 4.2, reviews: 87, sold: 230, stock: 250, tag: "" },
  { id: "phin-inox", cat: "dungcu", name: "Phin inox 304", short: "Inox 304 không gỉ, lỗ lọc đều, dễ vệ sinh, bền nhiều năm.",
    price: 89000, oldPrice: 109000, rating: 4.5, reviews: 45, sold: 57, stock: 120, tag: "" },
  { id: "cold-brew", cat: "uong", name: "Cold Brew Arabica 500ml", short: "Ủ lạnh 18 giờ, vị êm, ít chua – bảo quản ngăn mát 7 ngày.",
    price: 99000, oldPrice: 120000, rating: 4.6, reviews: 58, sold: 37, stock: 40, tag: "new" }
];

var REVIEWS = [
  { name: "Ngọc Anh", from: "TP. Hồ Chí Minh", rating: 5, ago: "1 ngày trước", text: "Hạt rang đều, mở túi đã thơm. Pha phin buổi sáng rất hợp, sẽ mua tiếp gói 500g." },
  { name: "Minh Khoa", from: "Hà Nội", rating: 4, ago: "2 ngày trước", text: "Giao nhanh, đóng gói kỹ có van một chiều. Mình thích vị hơi chua nhẹ." },
  { name: "Thảo Vy", from: "Đà Nẵng", rating: 4, ago: "5 ngày trước", text: "Giá hợp lý so với chất lượng. Nên ghi thêm ngày rang trên mặt trước túi." }
];

function formatVND(n) {
  return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " ₫";
}
function discountPercent(p) {
  return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
}
function findProduct(id) {
  for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return PRODUCTS[0];
}
