/* Exercise 10.10 - jqXHR handling: done() -> fail() -> always() */
$(function() {
    $('.animLoading').hide();

    function consume(url) {
        $('.animLoading').show();
        $("div#results ul").empty();

        $.get(url)
            // done will happen first
            .done(function(data) {
                $.each(data, function(index, value) {
                    var li = $('<li/>').html(value.name);
                    li.appendTo("div#results ul");
                });
            })
            // if error occurs will execute, but before always()
            .fail(function(xhr, status, error) {
                alert("failed loading data - status=" + status +
                      " error=" + error);
                $("div#results ul").html("<li class='error'>failed loading data - status=" +
                      status + " error=" + error + "</li>");
            })
            // always should be last
            .always(function(data) {
                $('.animLoading').fadeOut("slow");
            });
    }

    // URL goc (randyconnolly.com) khong con hoat dong -> dung file JSON trong repository
    $("#consume").click(function() {
        consume("../data/cities.json");
    });

    // nut thu nghiem: goi URL khong ton tai de kiem tra nhanh fail()
    $("#consumeBad").click(function() {
        consume("../data/khong-ton-tai.json");
    });
});
