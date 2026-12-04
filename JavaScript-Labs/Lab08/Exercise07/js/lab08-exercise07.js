/* Exercise 8.7 - Arrays */

var daysOfWeek = new Array("Mon", "Tues", "Wed", "Thur", "Fri");
daysOfWeek.push("Sat");      // them vao cuoi mang
daysOfWeek.unshift("Sun");   // them vao dau mang
//document.write(daysOfWeek + "<br/>");

document.write("<table border=1>");

// hang tieu de: ngay dai hon 3 ky tu duoc in nghieng (Tues, Thur)
document.write("<tr>");
var day;
for (var i = 0; i < daysOfWeek.length; i++) {
    if (daysOfWeek[i].length < 4)
        day = daysOfWeek[i];
    else
        day = "<em>" + daysOfWeek[i] + "</em>";
    document.write("<th>" + day + "</th>");
}
document.write("</tr>");

// cac hang ngay 1 - 30, thang bat dau vao Chu nhat
var daysInMonth = 30;
for (var date = 1; date <= daysInMonth; date += 7) {
    document.write("<tr>");
    for (var col = 0; col < daysOfWeek.length; col++) {
        var value = date + col;
        if (value <= daysInMonth)
            document.write("<td>" + value + "</td>");
        else
            document.write("<td></td>");
    }
    document.write("</tr>");
}

document.write("</table>");
