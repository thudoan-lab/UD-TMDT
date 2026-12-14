/*
 * Flappy Bird "Cà Phê" – bản cơ bản theo hướng dẫn freetuts (HTML, CSS, jQuery)
 * Đoàn Thị Anh Thư – 88234020329
 *
 * Yêu cầu đã làm:
 *  - Hình bird (chim Cà Phê) và ống khói (ống tre) tự vẽ: images/bird.svg, images/bamboo.svg
 *  - Level hiển thị góc trên bên trái
 *  - 5 điểm → Level 2, 20 điểm → Level 3, 40 điểm → Level 4, 50 điểm → dừng game, chiến thắng
 *  - Interval: Level 1 = 40, Level 2 = 30, Level 3 = 25, Level 4 = 20 (ms mỗi nhịp game)
 *  - Bỏ sự kiện mousedown/mouseup, thay bằng keydown/keyup phím mũi tên xuống (ArrowDown)
 */
$(function () {
  var container = $("#container");
  var bird = $("#bird");
  var pole = $(".pole");
  var pole_1 = $("#pole_1");
  var pole_2 = $("#pole_2");
  var score_el = $("#score span");
  var level_el = $("#level span");

  var container_width = parseInt(container.width(), 10);
  var container_height = parseInt(container.height(), 10);
  var pole_initial_position = parseInt(pole.css("right"), 10);
  var pole_initial_height = parseInt(pole.css("height"), 10);
  var bird_left = parseInt(bird.css("left"), 10);
  var bird_height = parseInt(bird.height(), 10);
  var speed = 10;                       // ống dịch 10px mỗi nhịp (như bài gốc)

  var go_up = false;
  var score_updated = false;
  var game_over = false;
  var playing = false;
  var score = 0;
  var level = 1;

  /* ---- Bảng Level: mốc điểm và Interval (ms) ---- */
  var LEVELS = [
    { level: 1, minScore: 0,  interval: 40 },
    { level: 2, minScore: 5,  interval: 30 },
    { level: 3, minScore: 20, interval: 25 },
    { level: 4, minScore: 40, interval: 20 }
  ];
  var WIN_SCORE = 50;

  var the_game = null;                  // id của setInterval vòng lặp chính
  var fly_timer = null;                 // id của setInterval khi giữ phím bay lên

  function levelFor(s) {
    var found = LEVELS[0];
    $.each(LEVELS, function (i, l) { if (s >= l.minScore) found = l; });
    return found;
  }

  function startLoop() {
    clearInterval(the_game);
    the_game = setInterval(gameTick, levelFor(score).interval);
  }

  function gameTick() {
    if (collision(bird, pole_1) || collision(bird, pole_2) ||
        parseInt(bird.css("top"), 10) <= 0 ||
        parseInt(bird.css("top"), 10) > container_height - bird_height) {
      stop_the_game();
      return;
    }

    var pole_current_position = parseInt(pole.css("right"), 10);

    // Tính điểm khi ống đi qua chim
    if (pole_current_position > container_width - bird_left) {
      if (score_updated === false) {
        score++;
        score_el.text(score);
        score_updated = true;
        checkLevel();
        if (game_over) return;
      }
    }

    // Ống ra khỏi khung → tạo lại với chiều cao ngẫu nhiên
    if (pole_current_position > container_width) {
      var new_height = parseInt(Math.random() * 100, 10);
      pole_1.css("height", pole_initial_height + new_height);
      pole_2.css("height", pole_initial_height - new_height);
      pole_current_position = pole_initial_position;
      score_updated = false;
    }

    pole.css("right", pole_current_position + speed);

    if (go_up === false) {
      go_down();
    }
  }

  /* ---- Lên Level / chiến thắng ---- */
  function checkLevel() {
    if (score >= WIN_SCORE) {
      win_the_game();
      return;
    }
    var l = levelFor(score);
    if (l.level !== level) {
      level = l.level;
      level_el.text(level);
      $('<div class="level-up">Level ' + level + '!</div>').appendTo(container)
        .delay(1000).queue(function () { $(this).remove(); });
      startLoop();                      // chạy lại vòng lặp với Interval mới
    }
  }

  /* ---- Điều khiển bằng phím mũi tên xuống (thay cho mousedown) ---- */
  $(document).on("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.which !== 40) return;
    e.preventDefault();                 // không cuộn trang
    if (!playing || game_over) return;
    if (go_up === false) {              // giữ phím: keydown lặp lại nhưng chỉ tạo 1 timer
      go_up = true;
      fly_timer = setInterval(up, 40);
    }
  });
  $(document).on("keyup", function (e) {
    if (e.key !== "ArrowDown" && e.which !== 40) return;
    clearInterval(fly_timer);
    go_up = false;
  });

  function go_down() {
    bird.css("top", parseInt(bird.css("top"), 10) + 10);
    bird.css("transform", "rotate(50deg)");
  }

  function up() {
    bird.css("top", parseInt(bird.css("top"), 10) - 20);
    bird.css("transform", "rotate(-10deg)");
  }

  function stopTimers() {
    clearInterval(the_game);            // bài gốc gọi clearInterval(playGame()) nên game không dừng hẳn
    clearInterval(fly_timer);
    go_up = false;
    game_over = true;
  }

  function stop_the_game() {
    stopTimers();
    $("#over-score").text(score);
    $("#over-level").text(level);
    $("#game_over").fadeIn(200);
  }

  function win_the_game() {
    stopTimers();
    $("#win").fadeIn(200);
  }

  function collision($div1, $div2) {
    var x1 = $div1.offset().left;
    var y1 = $div1.offset().top;
    var h1 = $div1.outerHeight(true);
    var w1 = $div1.outerWidth(true);
    var b1 = y1 + h1;
    var r1 = x1 + w1;
    var x2 = $div2.offset().left;
    var y2 = $div2.offset().top;
    var h2 = $div2.outerHeight(true);
    var w2 = $div2.outerWidth(true);
    var b2 = y2 + h2;
    var r2 = x2 + w2;
    if (b1 < y2 || y1 > b2 || r1 < x2 || x1 > r2) return false;
    return true;
  }

  $("#play_btn").on("click", function () {
    $("#start").hide();
    playing = true;
    startLoop();
  });

  $(".restart").on("click", function () {
    location.reload();
  });
});
