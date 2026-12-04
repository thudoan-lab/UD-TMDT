/* Exercise 10.9 - GET requests
   URL goc trong Lab10.pdf: http://www.randyconnolly.com/funwebdev/services/travel/cities.php
   Dich vu nay hien tra ve noi dung rong va chi chay tren http (GitHub Pages dung https
   nen trinh duyet se chan). Vi vay dung file JSON cung cau truc dat trong repository. */
$(function() {
    $("#consume").click(function() {
        var url = "../data/cities.json";

        $("#results").html("<ul></ul>");
        $.get(url, function (data, status) {
            // buoc 4: chi xu ly khi request thanh cong
            if (status == "success") {
                // buoc 5: duyet du lieu JSON bang $.each()
                $.each(data, function(index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            }
        });
    });
});
