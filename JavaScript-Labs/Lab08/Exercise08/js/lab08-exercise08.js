// define functions in this file

// this variable has global scope
var boxClass = 'movingDiv';

/* Exercise 8.8 - ham co tham so va gia tri tra ve.
   Buoc 10: bo tu khoa var truoc "box" -> box thanh bien toan cuc,
   nen console.log(box) ben ngoai ham van in ra duoc (khong bao loi). */
function outputBox(num) {
   box = "<div class='" + boxClass + "' id='div" + num + "'>";
   box += "This is div " + num;
   box += "</div>";
   return box;
}
