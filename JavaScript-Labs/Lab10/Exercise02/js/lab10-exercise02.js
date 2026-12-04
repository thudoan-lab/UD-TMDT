/* Exercise 10.2 - Basic selectors */

// chon textarea theo id va gan gia tri bang val()
var msg = $('#msgArea');
msg.val("here is some new text");

// html(): doi noi dung HTML cua phan tu
$('#first').html("new Title");

// attr(): doc thuoc tinh class
$('#msgArea').val("My class is " + $('#msgArea').attr("class"));

// css() ap dung cho ca tap hop, khong can vong lap
var buttons = $('button');
buttons.css('background-color', 'red');

var temp = $('body');
temp.css("background-color", "ivory");

// addClass(): them class "selected" (nen vang) cho cac khoi icon
$('.center-icons').addClass('selected');
