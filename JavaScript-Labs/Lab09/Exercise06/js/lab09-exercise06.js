
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* Exercise 9.6 - Debugging events
   Dat breakpoint tai dong alert() trong tab Sources (Chrome DevTools),
   re chuot vao tung div de xem bien e va e.target */
window.addEventListener("load", function(){
    var divs = document.querySelectorAll(".movingDiv");
    for (i = 0; i < divs.length; i++)
    {
        divs[i].addEventListener("mouseover", function (e) {
            alert("triggered by " + e.target.id);
        });
    }
});
