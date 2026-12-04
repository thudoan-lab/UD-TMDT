/* ==========================================================
   JavaScript-Labs – tương tác cho trang chủ
   Vận dụng DOM và sự kiện đã học ở Lab 09
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* 1. Tab "Kiến thức" theo từng Lab */
    var tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            tabs.forEach(function (t) {
                t.setAttribute("aria-selected", "false");
                document.getElementById(t.getAttribute("aria-controls")).hidden = true;
            });
            tab.setAttribute("aria-selected", "true");
            document.getElementById(tab.getAttribute("aria-controls")).hidden = false;
        });
    });

    /* 2. Đánh dấu mục menu tương ứng với phần đang xem */
    var links = document.querySelectorAll('.site-nav a[href^="#"]');
    var sections = [];
    links.forEach(function (a) {
        var sec = document.querySelector(a.getAttribute("href"));
        if (sec) sections.push({ link: a, section: sec });
    });

    var toTop = document.getElementById("toTop");

    function onScroll() {
        var y = window.scrollY + 120;
        sections.forEach(function (item) {
            var top = item.section.offsetTop;
            var bottom = top + item.section.offsetHeight;
            item.link.classList.toggle("active", y >= top && y < bottom);
        });
        toTop.classList.toggle("show", window.scrollY > 500);
    }
    window.addEventListener("scroll", onScroll);
    onScroll();

    /* 3. Nút lên đầu trang */
    toTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    /* 4. Hiệu ứng đếm số ở phần thống kê */
    document.querySelectorAll("[data-count]").forEach(function (el) {
        var target = parseInt(el.getAttribute("data-count"), 10);
        var current = 0;
        el.textContent = "0";
        var timer = setInterval(function () {
            current++;
            el.textContent = current;
            if (current >= target) clearInterval(timer);
        }, 900 / target);
    });

    /* 5. Đếm số từ đoạn tự đánh giá (yêu cầu 100–150 từ) */
    var text = document.getElementById("reflection-text").innerText.trim();
    var words = text.split(/\s+/).length;
    document.getElementById("word-count").textContent = "· " + words + " từ";
});
