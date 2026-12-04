/* Exercise 9.1 - Basic DOM selection */

// buoc 2: chon <textarea> theo id va gan gia tri
var msg = document.getElementById("msgArea");
msg.value = "here is some text";

// buoc 3-4: doi noi dung tieu de
var title = document.getElementById("pageTitle");
title.innerHTML = "New Title";
document.getElementById("pageTitle").innerHTML = "Even newer title";

// buoc 5-6: innerHTML (giu the) va innerText (chi lay chu)
msg.value = document.getElementById("first").innerHTML;
msg.value = document.getElementById("first").innerText;

// buoc 7: doc thuoc tinh class
msg.value = "My class is " + msg.getAttribute("class");

// buoc 8: chon theo ten the
var elem = document.getElementsByTagName("textarea");
elem[0].value = "selected by tag name";

// buoc 9: lay noi dung tat ca <span>
elem = document.getElementsByTagName("span");
for (i = 0; i < elem.length; i++) {
    document.getElementById("msgArea").value += "\n" + elem[i].innerText;
}

// buoc 10: chon theo class
document.getElementById("msgArea").value = "";
var counts = document.getElementsByClassName("count-number");
for (i = 0; i < counts.length; i++) {
    document.getElementById("msgArea").value += "\n" + counts[i].innerText;
}

// buoc 11-12: querySelector va querySelectorAll voi CSS selector
var ps = document.querySelector("#first p");
document.getElementById("msgArea").value = ps.innerHTML;

ps = document.querySelectorAll("#first p");
for (i = 0; i < ps.length; i++) {
    document.getElementById("msgArea").value += ps[i].innerHTML + "\n";
}

// buoc 13: an textarea bang class "hidden" cua Bootstrap
document.getElementById("msgArea").setAttribute("class", "hidden");

// buoc 14: doi mau nen vung features
document.getElementById("features").style.backgroundColor = "green";
