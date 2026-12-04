/* Exercise 8.12 - Test Your Knowledge (exercise.html)
   Thay cac danh sach viet cung trong HTML bang loi goi ham JavaScript.
   Du lieu lay tu js/travel-data.js: continents, countries, posts */

/* tao danh sach chau luc */
function outputContinents() {
    var html = '<ul class="list-group">';
    for (var i = 0; i < continents.length; i++) {
        html += '<li class="list-group-item"><a href="#">' + continents[i] + '</a></li>';
    }
    html += '</ul>';
    document.write(html);
}

/* tao danh sach quoc gia, quoc gia dang chon duoc danh dau active */
function outputCountries(activeCountry) {
    var html = '<ul class="list-group">';
    for (var i = 0; i < countries.length; i++) {
        if (countries[i] == activeCountry) {
            html += '<li class="list-group-item active">' + countries[i] + '</li>';
        } else {
            html += '<li class="list-group-item"><a href="#">' + countries[i] + '</a></li>';
        }
    }
    html += '</ul>';
    document.write(html);
}

/* tao mot dong tom tat bai viet tu mot object post */
function outputPostRow(post) {
    var link = 'post.php?id=' + post.id;
    var html = '<div class="row">';
    html += '<div class="col-md-2">';
    html += '<a href="' + link + '"><img src="../images/travel/' + post.thumb + '" alt="' + post.title + '" class="img-thumbnail"/></a>';
    html += '</div>';
    html += '<div class="col-md-10">';
    html += '<h2>' + post.title + '</h2>';
    html += '<div class="details">Posted by ' + post.user;
    html += '<span class="pull-right">' + post.postdate + '</span></div>';
    html += '<p class="excerpt">' + post.excerpt + '</p>';
    html += '<p><a href="' + link + '" class="btn btn-primary btn-sm">Read more</a></p>';
    html += '</div></div>';
    return html;
}

/* in tat ca bai viet, giua cac bai co duong ke <hr/> */
function outputPosts() {
    for (var i = 0; i < posts.length; i++) {
        document.write(outputPostRow(posts[i]));
        if (i < posts.length - 1) {
            document.write('<hr/>');
        }
    }
}

/* tao thanh phan trang tu 1 den totalPages, trang hien tai co class active */
function outputPagination(totalPages, currentPage) {
    var html = '<ul class="pagination">';
    html += '<li><a href="#">&laquo;</a></li>';
    for (var i = 1; i <= totalPages; i++) {
        if (i == currentPage) {
            html += '<li class="active"><a href="#">' + i + '</a></li>';
        } else {
            html += '<li><a href="#">' + i + '</a></li>';
        }
    }
    html += '<li><a href="#">&raquo;</a></li>';
    html += '</ul>';
    document.write(html);
}
