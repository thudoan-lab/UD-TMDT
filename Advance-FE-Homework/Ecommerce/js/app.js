/* Thư Roastery – các hàm dùng chung cho 3 trang ecommerce (jQuery) */

/* ---------- Thanh trạng thái kho (Bootstrap progress) ---------- */
function stockBar(p) {
  var percent = Math.round(p.sold / p.stock * 100);
  var left = p.stock - p.sold;
  var almostOut = left / p.stock <= 0.15;              // còn ≤ 15% hàng
  var label = almostOut
    ? '<span class="glyphicon glyphicon-fire"></span> Sắp bán hết'
    : 'Đã bán ' + p.sold;
  var cls = almostOut ? "progress-bar-hot" : "progress-bar-sold";
  return '' +
    '<div class="stock">' +
    '  <div class="progress" title="Còn ' + left + ' / ' + p.stock + ' sản phẩm">' +
    '    <div class="progress-bar ' + cls + '" role="progressbar" aria-valuenow="' + percent + '"' +
    '         aria-valuemin="0" aria-valuemax="100" style="width: ' + Math.max(percent, 12) + '%"></div>' +
    '    <span class="progress-label">' + label + '</span>' +
    '  </div>' +
    '  <span class="countdown" data-countdown></span>' +
    '</div>';
}

/* ---------- Nhãn giảm giá (trái) và New / Best seller (phải) ---------- */
function productBadges(p) {
  var html = "";
  var d = discountPercent(p);
  if (d > 0) html += '<span class="badge-discount">-' + d + '%</span>';
  if (p.tag === "new") html += '<span class="badge-tag badge-new">New</span>';
  if (p.tag === "best") html += '<span class="badge-tag badge-best">Best seller</span>';
  return html;
}

function priceHtml(p, tag) {
  tag = tag || "h4";
  return '<' + tag + ' class="price">' + formatVND(p.price) +
    (p.oldPrice ? ' <small><del>' + formatVND(p.oldPrice) + '</del></small>' : '') + '</' + tag + '>';
}

/* ---------- Thẻ sản phẩm (thumbnail Bootstrap) ---------- */
function productCard(p, colClass) {
  return '' +
    '<div class="' + (colClass || "col-sm-6 col-md-4") + '">' +
    '  <div class="thumbnail product">' +
    '    <a class="product-img" href="ecommerce-detail.html?id=' + p.id + '">' +
    '      <img src="images/' + p.id + '-1.svg" alt="' + p.name + '">' + productBadges(p) +
    '    </a>' +
    '    <div class="add-to-cart">' +
    '      <a href="#" class="glyphicon glyphicon-plus-sign js-add" data-id="' + p.id + '"' +
    '         data-toggle="tooltip" data-placement="top" title="Thêm vào giỏ"></a>' +
    '    </div>' +
    '    <div class="caption">' +
    '      <h4 class="name"><a href="ecommerce-detail.html?id=' + p.id + '">' + p.name + '</a></h4>' +
           priceHtml(p) +
    '      <p class="desc">' + p.short + '</p>' +
    '      <div class="ratings">' +
    '        <a class="pull-right" href="ecommerce-detail.html?id=' + p.id + '#comments">' + p.reviews + ' đánh giá</a>' +
    '        <input class="kv-rating rating-loading" value="' + p.rating + '">' +
    '      </div>' +
           stockBar(p) +
    '    </div>' +
    '  </div>' +
    '</div>';
}

/* ---------- Danh mục (list-group + badge) ---------- */
function renderCategories($target, active) {
  var html = "";
  $.each(CATEGORIES, function (i, c) {
    html += '<a href="ecommerce.html?cat=' + c.id + '" class="list-group-item' + (c.id === active ? " active" : "") + '">' +
      '<span class="badge">' + c.count + '</span>' + c.name + '</a>';
  });
  $target.html(html);
}

/* ---------- Thư viện bootstrap-star-rating thay cho glyphicon-star ---------- */
function initRatings($scope) {
  $scope.find(".kv-rating").rating({
    theme: "krajee-svg",
    displayOnly: true,
    size: "xs",
    step: 0.5,
    showCaption: false
  });
}

/* ---------- Đếm ngược đến hết ngày khuyến mãi: "0 ngày 02:36:10" ---------- */
function startCountdown() {
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var now = new Date();
    var end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
    var s = Math.max(0, Math.floor((end - now) / 1000));
    var text = Math.floor(s / 86400) + " ngày " + pad(Math.floor(s % 86400 / 3600)) + ":" +
      pad(Math.floor(s % 3600 / 60)) + ":" + pad(s % 60);
    $("[data-countdown]").text(text);
  }
  tick();
  setInterval(tick, 1000);
}

/* ---------- Giỏ hàng đơn giản bằng localStorage ---------- */
function cartCount() {
  return parseInt(localStorage.getItem("thu-roastery-cart") || "0", 10);
}
function updateCartBadge() { $(".cart-count").text(cartCount()); }
function addToCart(qty, name) {
  localStorage.setItem("thu-roastery-cart", cartCount() + qty);
  updateCartBadge();
  var $t = $('<div class="toast-msg"><span class="glyphicon glyphicon-ok-sign"></span> Đã thêm ' + qty + ' × ' + name + ' vào giỏ</div>');
  $("body").append($t);
  setTimeout(function () { $t.addClass("show"); }, 20);
  setTimeout(function () { $t.removeClass("show"); setTimeout(function () { $t.remove(); }, 400); }, 2200);
}

function getParam(name) {
  var m = new RegExp("[?&]" + name + "=([^&#]*)").exec(location.search);
  return m ? decodeURIComponent(m[1]) : null;
}

$(function () {
  updateCartBadge();
  $(document).on("click", ".js-add", function (e) {
    e.preventDefault();
    addToCart(1, findProduct($(this).data("id")).name);
  });
  $("#signin-form").on("submit", function (e) {
    e.preventDefault();
    $("#myModal").modal("hide");
  });
});
