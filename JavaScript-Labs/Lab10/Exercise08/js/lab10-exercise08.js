/* Exercise 10.8 - Complex animations
   Buoc 2: animate({left}) ; Buoc 3: animate 3 thuoc tinh cung luc
   Buoc 4 (hien tai): chuoi 3 animation chay noi tiep nhau */
$(function() {
    $("button").click(function(){
        $("#box")
            .animate({
                left: '495px',
                opacity: '1',
                height: '50px'
            })
            .animate({top: '400px', opacity: '0.2'})
            .animate({height: '200px'}, 2000);
    });
});
