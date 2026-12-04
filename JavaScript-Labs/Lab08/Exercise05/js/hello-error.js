/* Exercise 8.5 - buoc 4: co tinh viet sai "document" thanh "doccumment"
   de xem loi trong Browser Console. File dung la js/hello.js */
doccumment.write("this text was written from JS");
var count = 1;
document.write(" Count = " + count);

count++;
var output = "<br>Count = " + count;
document.write(output);
