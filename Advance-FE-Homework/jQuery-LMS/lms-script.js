/*
 * jQuery cho trang LMS-UEH (Moodle) – Đoàn Thị Anh Thư, 88234020329
 * Cách dùng: mở trang môn học trên LMS → F12 → Console → dán toàn bộ file này → Enter.
 * (Trang demo lms-demo.html trong cùng thư mục chạy script này trên giao diện mô phỏng.)
 *
 *  Yêu cầu 1: In ra bài nộp thứ 5 của môn học.
 *  Yêu cầu 2: Liệt kê tất cả chủ đề; mỗi chủ đề có bài tập hay không và deadline ngày mấy.
 */
(function () {
  function run($) {
    /* ---------- Đoạn code gốc của thầy: in tên tất cả bài tập ---------- */
    console.log("%cTất cả bài tập trên trang", "font-weight:bold;color:#2f5d50");
    $(".modtype_assign").each(function (index, value) {
      $(value).find(".instancename").each(function (index_Instancename, value_Instancename) {
        console.log($(value_Instancename).text());
      });
    });

    /* Lấy tên bài tập, bỏ phần chữ ẩn " Assignment" / " Bài tập" mà Moodle chèn trong .accesshide */
    function assignName(el) {
      var $n = $(el).find(".instancename").first().clone();
      $n.find(".accesshide").remove();
      return $.trim($n.text());
    }

    /* Tìm deadline ngay trên trang môn học (Moodle 4 hiện "Due:/Hạn chót:" dưới mỗi hoạt động) */
    var DUE = /(Due|Hạn chót|Hạn nộp|Đến hạn|Ngày hết hạn)\s*:?\s*/i;
    function dueOnCoursePage(el) {
      var due = "";
      $(el).find('[data-region="activity-dates"] div, .activity-dates div, .description .dates div').each(function () {
        var t = $.trim($(this).text());
        if (DUE.test(t)) { due = $.trim(t.replace(DUE, "")); return false; }
      });
      return due;
    }

    /* Nếu trang môn học không hiện ngày, mở trang bài tập để đọc dòng "Due date / Hạn chót" */
    function dueFromAssignPage(url) {
      return $.get(url).then(function (html) {
        var due = "";
        $("<div>").append($.parseHTML(html)).find("tr, .activity-dates div, [data-region='activity-dates'] div").each(function () {
          var t = $.trim($(this).text()).replace(/\s+/g, " ");
          if (DUE.test(t)) { due = $.trim(t.replace(DUE, "").replace(/^date\s*/i, "")); return false; }
        });
        return due || "(không ghi hạn nộp)";
      }, function () { return "(không đọc được trang bài tập)"; });
    }

    /* ---------- Yêu cầu 1: bài nộp thứ 5 ---------- */
    var $assigns = $(".modtype_assign");
    var fifth = $assigns.eq(4);                       // index bắt đầu từ 0 → phần tử thứ 5
    console.log("%cYêu cầu 1 – Bài nộp thứ 5", "font-weight:bold;color:#b0533c");
    if (fifth.length) {
      console.log("Bài nộp thứ 5:", assignName(fifth), "| Hạn:", dueOnCoursePage(fifth) || "(xem trang bài tập)");
    } else {
      console.log("Môn học chỉ có " + $assigns.length + " bài nộp, chưa có bài thứ 5.");
    }

    /* ---------- Yêu cầu 2: chủ đề → có bài tập không, deadline ---------- */
    var rows = [], waits = [];
    $("li.section.main, li.section.course-section, li[id^='section-']").each(function () {
      var $sec = $(this);
      if ($sec.parents("li.section").length) return;          // bỏ section lồng
      var topic = $.trim($sec.find(".sectionname, h3.course-section-header, h3").first().text()) || $sec.attr("aria-label");
      if (!topic) return;
      var $a = $sec.find(".modtype_assign");
      if (!$a.length) {
        rows.push({ "Chủ đề": topic, "Có bài tập?": "Không", "Bài tập": "–", "Deadline": "–" });
        return;
      }
      $a.each(function () {
        var row = { "Chủ đề": topic, "Có bài tập?": "Có", "Bài tập": assignName(this), "Deadline": dueOnCoursePage(this) };
        rows.push(row);
        var href = $(this).find("a").first().attr("href");
        if (!row.Deadline && href) {
          waits.push(dueFromAssignPage(href).then(function (d) { row.Deadline = d; }));
        }
      });
    });
    // bỏ trùng khi selector bắt cùng một section nhiều lần
    var seen = {};
    rows = $.grep(rows, function (r) { var k = r["Chủ đề"] + "|" + r["Bài tập"]; return seen[k] ? false : (seen[k] = true); });

    $.when.apply($, waits).always(function () {
      console.log("%cYêu cầu 2 – Chủ đề và bài tập", "font-weight:bold;color:#b0533c");
      console.table(rows);
      showPanel(fifth.length ? assignName(fifth) : null, rows);
    });

    /* ---------- Hiển thị kết quả thành một bảng nổi trên trang ---------- */
    function showPanel(fifthName, rows) {
      $("#thu-lms-panel").remove();
      var $p = $('<div id="thu-lms-panel"></div>').css({
        position: "fixed", right: "16px", bottom: "16px", width: "560px", maxHeight: "70vh", overflow: "auto",
        background: "#fff", border: "2px solid #2f5d50", borderRadius: "10px", boxShadow: "0 10px 30px rgba(0,0,0,.25)",
        zIndex: 99999, font: "14px/1.45 Arial, sans-serif", color: "#222"
      });
      var html = '<div style="background:#2f5d50;color:#fff;padding:10px 14px;font-weight:bold">jQuery LMS – kết quả' +
        '<span id="thu-close" style="float:right;cursor:pointer">✕</span></div><div style="padding:12px 14px">' +
        '<p style="margin:0 0 10px"><b>Bài nộp thứ 5:</b> ' + (fifthName || "(chưa có)") + '</p>' +
        '<table style="width:100%;border-collapse:collapse"><tr style="background:#e4eadf">' +
        '<th style="text-align:left;padding:6px">Chủ đề</th><th style="padding:6px">Bài tập?</th><th style="text-align:left;padding:6px">Tên bài</th><th style="text-align:left;padding:6px">Deadline</th></tr>';
      $.each(rows, function (i, r) {
        var no = r["Có bài tập?"] === "Không";
        html += '<tr style="border-top:1px solid #eee"><td style="padding:6px">' + $("<i>").text(r["Chủ đề"]).html() + '</td>' +
          '<td style="padding:6px;text-align:center;color:' + (no ? "#b0533c" : "#2f5d50") + ';font-weight:bold">' + r["Có bài tập?"] + '</td>' +
          '<td style="padding:6px">' + $("<i>").text(r["Bài tập"]).html() + '</td><td style="padding:6px">' + $("<i>").text(r["Deadline"]).html() + '</td></tr>';
      });
      $p.html(html + '</table></div>').appendTo("body");
      $("#thu-close").on("click", function () { $p.remove(); });
    }
  }

  /* Moodle không phải lúc nào cũng để jQuery ở biến toàn cục → tự nạp nếu thiếu */
  if (window.jQuery) {
    run(window.jQuery);
  } else {
    var s = document.createElement("script");
    s.src = "https://code.jquery.com/jquery-3.7.1.min.js";
    s.onload = function () { run(window.jQuery); };
    document.head.appendChild(s);
  }
})();
