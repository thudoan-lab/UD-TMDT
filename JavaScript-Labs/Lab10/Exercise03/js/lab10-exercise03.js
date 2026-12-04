/* Exercise 10.3 - Advanced selectors */

// buoc 2: chon tat ca o password (da comment o buoc 3)
//$(':password').css('background-color', 'yellow');

// buoc 4: moi phan tu con thu 4, 8, ... trong form
$('form :nth-child(4n)').css('background-color', 'yellow');

// buoc 5: label co chua chu "word"
$('label:contains("word")').css("color", "black");
