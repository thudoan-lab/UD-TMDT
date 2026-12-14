/*
 * Flappy Bird "Cà Phê" – bản mượt (chức năng nâng cao)
 * Đoàn Thị Anh Thư – 88234020329
 *
 * Vì sao bản gốc khó chơi và đã sửa thế nào:
 *  1. setInterval + bước nhảy cố định (rơi 10px, bay 20px mỗi nhịp) → chim giật cục, và khi Interval
 *     giảm thì trọng lực cũng mạnh gấp đôi.  → Dùng requestAnimationFrame + delta time, vị trí tính
 *     theo vận tốc và gia tốc (vật lý thật), nên chuyển động mượt ở mọi tốc độ khung hình.
 *  2. Giữ phím để bay lên đều → khó canh. → Mỗi lần nhấn ↓ là một cú vỗ cánh (vận tốc hướng lên),
 *     giữ phím không lặp lại.
 *  3. Va chạm theo khung hình chữ nhật cả ảnh → chạm “oan”. → Hitbox của chim thu nhỏ 7px mỗi phía.
 *  4. Chạm mép trên là thua. → Mép trên chỉ chặn lại, chỉ rơi xuống đất mới thua.
 *  5. Chỉ 1 cặp ống, khoảng trống ngẫu nhiên quá lớn → Nhiều cặp ống cách đều, khe hở giảm dần theo Level.
 *  Interval của từng Level vẫn được giữ: ống đi 4px sau mỗi “Interval” ms (40/30/25/20).
 */
$(function () {
  var $c = $("#container"), $bird = $("#bird");
  var W = $c.width(), H = $c.height();
  var BIRD_X = 90, BIRD_W = 50, BIRD_H = 38, HIT = 7;
  var PIPE_W = 64, PIPE_SPACING = 270, GROUND = 18;

  var LEVELS = [
    { level: 1, minScore: 0,  interval: 40, gap: 170 },
    { level: 2, minScore: 5,  interval: 30, gap: 160 },
    { level: 3, minScore: 20, interval: 25, gap: 150 },
    { level: 4, minScore: 40, interval: 20, gap: 140 }
  ];
  var WIN_SCORE = 50;
  var GRAVITY = 1500, FLAP_V = -430, MAX_FALL = 620;   // px/s², px/s

  var state = "ready";                 // ready | playing | paused | over | win
  var y, vy, score, level, pipes, last, rafId, distSinceSpawn;
  var best = parseInt(localStorage.getItem("thu-flappy-best") || "0", 10);
  $("#best span").text(best);

  /* ---------- Âm thanh nhỏ bằng Web Audio (không cần file mp3) ---------- */
  var audio = null;
  function beep(freq, dur, type) {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      var o = audio.createOscillator(), g = audio.createGain();
      o.type = type || "square"; o.frequency.value = freq;
      g.gain.setValueAtTime(0.06, audio.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + dur);
      o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
    } catch (e) { /* trình duyệt chặn âm thanh: bỏ qua */ }
  }

  function levelInfo() {
    var f = LEVELS[0];
    $.each(LEVELS, function (i, l) { if (score >= l.minScore) f = l; });
    return f;
  }

  function reset() {
    $(".pole").remove();
    y = H / 2 - BIRD_H / 2; vy = 0; score = 0; level = 1; pipes = [];
    distSinceSpawn = PIPE_SPACING - 120;     // ống đầu tiên xuất hiện sớm
    $("#score span").text(0); $("#level span").text(1);
    draw(0);
  }

  function spawnPipe() {
    var gap = levelInfo().gap;
    var minTop = 50, maxTop = H - GROUND - gap - 50;
    var top = Math.round(minTop + Math.random() * (maxTop - minTop));
    var $t = $('<div class="pole top"></div>').css({ height: top, right: "auto", left: 0 }).appendTo($c);
    var $b = $('<div class="pole bottom"></div>').css({ height: H - top - gap, right: "auto", left: 0 }).appendTo($c);
    pipes.push({ x: W, top: top, gap: gap, $t: $t, $b: $b, passed: false });
  }

  function flap() {
    if (state === "ready") { start(); }
    if (state !== "playing") return;
    vy = FLAP_V;
    beep(660, 0.08);
  }

  function start() {
    state = "playing";
    $(".overlay").hide();
    last = performance.now();
    rafId = requestAnimationFrame(loop);
  }

  function loop(now) {
    if (state !== "playing") return;
    var dt = Math.min((now - last) / 1000, 0.035);      // giới hạn khi tab bị dừng
    last = now;
    update(dt);
    draw(dt);
    if (state === "playing") rafId = requestAnimationFrame(loop);
  }

  function update(dt) {
    var info = levelInfo();
    var speed = 4 / info.interval * 1000;               // 4px mỗi Interval ms → px/giây
    // chim
    vy = Math.min(vy + GRAVITY * dt, MAX_FALL);
    y += vy * dt;
    if (y < 0) { y = 0; vy = 0; }                        // mép trên chỉ chặn
    if (y + BIRD_H >= H - GROUND) { return gameOver(); }
    // ống
    distSinceSpawn += speed * dt;
    if (distSinceSpawn >= PIPE_SPACING) { distSinceSpawn = 0; spawnPipe(); }
    for (var i = pipes.length - 1; i >= 0; i--) {
      var p = pipes[i];
      p.x -= speed * dt;
      if (p.x + PIPE_W < -10) { p.$t.remove(); p.$b.remove(); pipes.splice(i, 1); continue; }
      // va chạm với hitbox thu nhỏ
      var bx1 = BIRD_X + HIT, bx2 = BIRD_X + BIRD_W - HIT, by1 = y + HIT, by2 = y + BIRD_H - HIT;
      if (bx2 > p.x && bx1 < p.x + PIPE_W && (by1 < p.top || by2 > p.top + p.gap)) { return gameOver(); }
      // tính điểm
      if (!p.passed && p.x + PIPE_W < BIRD_X) {
        p.passed = true; score++;
        $("#score span").text(score);
        beep(990, 0.07, "triangle");
        if (score >= WIN_SCORE) { return win(); }
        var nl = levelInfo().level;
        if (nl !== level) {
          level = nl; $("#level span").text(level);
          $('<div class="level-up">Level ' + level + '!</div>').appendTo($c).delay(1000).queue(function () { $(this).remove(); });
          beep(523, 0.12, "triangle"); setTimeout(function () { beep(784, 0.15, "triangle"); }, 120);
        }
      }
    }
  }

  function draw() {
    var angle = Math.max(-25, Math.min(70, vy / 9));     // nghiêng theo vận tốc
    $bird[0].style.transform = "translate(" + BIRD_X + "px," + y + "px) rotate(" + angle + "deg)";
    for (var i = 0; i < pipes.length; i++) {
      pipes[i].$t[0].style.transform = "translateX(" + pipes[i].x + "px)";
      pipes[i].$b[0].style.transform = "translateX(" + pipes[i].x + "px)";
    }
  }

  function saveBest() {
    if (score > best) { best = score; localStorage.setItem("thu-flappy-best", best); $("#best span").text(best); }
  }
  function gameOver() {
    state = "over"; cancelAnimationFrame(rafId); saveBest();
    beep(160, 0.35, "sawtooth");
    $("#over-score").text(score); $("#over-level").text(level); $("#over-best").text(best);
    $("#game_over").fadeIn(150);
  }
  function win() {
    state = "win"; cancelAnimationFrame(rafId); saveBest();
    [523, 659, 784, 1046].forEach(function (f, i) { setTimeout(function () { beep(f, 0.18, "triangle"); }, i * 140); });
    $("#win").fadeIn(150);
  }
  function togglePause() {
    if (state === "playing") { state = "paused"; cancelAnimationFrame(rafId); $("#paused").show(); }
    else if (state === "paused") { $("#paused").hide(); start(); }
  }

  /* ---------- Điều khiển ---------- */
  $(document).on("keydown", function (e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!e.originalEvent.repeat) flap();               // giữ phím không vỗ liên tục
    } else if (e.key === "p" || e.key === "P" || e.key === "Escape") {
      togglePause();
    } else if (e.key === "Enter" && (state === "over" || state === "win")) {
      restart();
    }
  });
  // đề xuất thêm: chạm màn hình trên điện thoại
  $c.on("touchstart", function (e) { if (state === "ready" || state === "playing") { e.preventDefault(); flap(); } });
  $("#play_btn").on("click", function () { flap(); });
  $(".restart").on("click", restart);

  function restart() {
    $(".overlay").hide(); reset(); state = "ready"; $("#start").show();
  }

  // bird và ống định vị bằng transform (GPU) thay vì top/right
  $bird.css({ left: 0, top: 0 });
  reset();
});
