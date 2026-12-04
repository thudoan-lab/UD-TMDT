/* Exercise 9.2 - DOM family relations
   Buoc 2-5 go trong Console:
     document.getElementById("first")
     document.getElementById("first").firstChild              -> #text (khoang trang)
     document.getElementById("first").firstChild.nextSibling  -> <h1>
     document.getElementById("first").parentNode              -> div.container */

var stories = document.getElementById("stories");
for (i = 0; i < stories.childNodes.length; i++)
{
    var node = stories.childNodes[i];
    console.log("child " + i + " =" + node + " nodeType=" + node.nodeType);

    // buoc 7: chi to mau cac node phan tu (nodeType = 1), bo qua node van ban (nodeType = 3)
    if (node.nodeType == 1) {
        node.style.backgroundColor = "#dff0d8";
    }
}
