/* Exercise 10.5 - Inserting DOM elements
   Da thu lan luot: panel.after(img), panel.before(img), panel.append(img),
   panel.prepend(img), img.appendTo(panel), img.prependTo(panel), img.insertBefore(panel) */
$(function () {
    // create a new DOM element
    var img = $('<img src="../images/art/thumbs/13030.jpg" >');
    // and now add the new element (phan tu tao bang jQuery)
    var panel = $('.panel');
    //panel.after(img);
    //panel.before(img);
    //panel.append(img);
    //panel.prepend(img);
    //img.appendTo(panel);
    //img.prependTo(panel);
    img.insertBefore(panel);
});
