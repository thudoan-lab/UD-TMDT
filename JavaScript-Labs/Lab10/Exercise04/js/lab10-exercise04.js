/* Exercise 10.4 - jQuery listeners
   Buoc 2: $(".panel").click(...)          - phuong thuc rut gon
   Buoc 3: $(".panel").on("click", ...)    - on() dung cho moi su kien
   Buoc 4: boc trong $(function () {...})  - su kien document ready
   Buoc 5 (hien tai): noi chuoi nhieu handler, click thi tat mousemove */
$(function () {
    // chaining handlers
    $(".panel")
        .on("mousemove", function (e) {
           $("#message").html("x=" + e.pageX + " y=" + e.pageY);
        })
        .on("mouseleave", function (e) {
           $("#message").html("goodbye!");
        })
        .on("click", function () {
           $("#message").html("stopped move reporting");
           $(".panel").off("mousemove");
        });
});
