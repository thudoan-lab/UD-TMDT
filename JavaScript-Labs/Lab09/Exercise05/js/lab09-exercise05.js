
// this variable has global scope
var boxClass = 'movingDiv';

function outputBox(num) {
   var box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}

/* Exercise 9.5 - Responding to load events
   Buoc 2: goi truc tiep -> loi vi script trong <head> chay truoc khi DOM tao xong div1:
     var divToGet = document.getElementById("div1");
     alert(divToGet.innerHTML);   // TypeError: Cannot read properties of null
   Buoc 4: dua code vao su kien load cua window */
window.addEventListener("load", function(){
    var divToGet = document.getElementById("div1");
    alert(divToGet.innerHTML);
});
