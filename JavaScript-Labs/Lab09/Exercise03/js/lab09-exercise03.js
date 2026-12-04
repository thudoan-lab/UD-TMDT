/* Exercise 9.3 - Modifying the DOM */

// tao <p> moi va them vao cuoi div#first
var first = document.getElementById("first");

var text = document.createTextNode("this is programmatically created");
var p = document.createElement("p");

p.appendChild(text);
first.appendChild(p);

// xoa <li id="deleteThisOne"> (o "24 chapters") khoi danh sach
var icons = document.getElementById("iconList");
icons.removeChild( document.getElementById("deleteThisOne") );
