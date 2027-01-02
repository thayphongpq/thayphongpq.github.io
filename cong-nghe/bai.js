/* Bài giảng Công nghệ: bai.html?b=11-18 (trình chiếu 16:9, bấm để hiện từng bước); thêm &khbd=1 để xem kế hoạch bài dạy. */
(function () {
  "use strict";
  var q = new URLSearchParams(location.search), ma = String(q.get("b") || ""), m = ma.match(/^(10|11|12)-(\d{1,2})$/);
  var goc = document.getElementById("goc");
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  if (!m || !CONG_NGHE[m[1]]) { goc.innerHTML = '<div class="khbd"><p>Không tìm thấy bài. <a href="../#/cong-nghe">Về mục Công nghệ</a></p></div>'; return; }
  var lop = m[1], so = Number(m[2]), khoi = CONG_NGHE[lop], bai = null, chuong = null;
  khoi.chuong.forEach(function (c) { c.bai.forEach(function (b) { if (b.so === so) { bai = b; chuong = c; } }); });
  if (!bai) { goc.innerHTML = '<div class="khbd"><p>Bài này đang soạn. <a href="../#/cong-nghe/' + lop + '">Về Công nghệ ' + lop + "</a></p></div>"; return; }
  var mp = bai.mp && typeof CN_MO_PHONG !== "undefined" && CN_MO_PHONG[bai.mp] ? CN_MO_PHONG[bai.mp] : null;
  document.title = "Công nghệ " + lop + " – Bài " + so + ". " + bai.ten + " | Góc Lý - Tin";
  var ve = "../#/cong-nghe/" + lop;
  function muc(y) { var i = y.search(/[:;.]/); return i > 10 && i < 90 ? y.slice(0, i) : y.split(" ").slice(0, 10).join(" ") + (y.split(" ").length > 10 ? "…" : ""); }

  if (q.get("khbd")) {
    var hd = function (ten, mt, nd, sp, th) { return "<h3>" + ten + "</h3><table><tr><th>Mục tiêu</th><td>" + mt + "</td></tr><tr><th>Nội dung</th><td>" + nd + "</td></tr><tr><th>Sản phẩm</th><td>" + sp + "</td></tr><tr><th>Tổ chức thực hiện</th><td>" + th + "</td></tr></table>"; };
    goc.innerHTML = '<div class="thanh"><a href="' + ve + '">‹ Công nghệ ' + lop + '</a><a href="bai.html?b=' + ma + '">▶ Vào dạy</a><button type="button" id="in">In / Lưu PDF</button></div>' +
      '<div class="khbd"><h1>KẾ HOẠCH BÀI DẠY<br>' + esc(khoi.ten.toUpperCase()) + "<br>Bài " + so + ". " + esc(bai.ten.toUpperCase()) + "</h1><p><i>" + esc(chuong.ten) + "</i> · Thời lượng: " + (bai.tiet ? bai.tiet + " tiết (theo kế hoạch dạy học của tổ)" : "1–2 tiết") + ".</p>" +
      "<h2>I. MỤC TIÊU</h2><h3>1. Kiến thức (yêu cầu cần đạt)</h3><ul>" + (bai.yc || bai.y.map(function (y) { return "Trình bày được: " + muc(y).charAt(0).toLowerCase() + muc(y).slice(1) + "."; })).map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ul>" +
      "<h3>2. Năng lực</h3><ul><li>Năng lực công nghệ: nhận thức công nghệ, giao tiếp công nghệ (đọc, trình bày bằng thuật ngữ, sơ đồ), sử dụng và đánh giá công nghệ.</li><li>Năng lực chung: tự chủ và tự học, giao tiếp và hợp tác, giải quyết vấn đề và sáng tạo.</li><li>Năng lực số: tìm kiếm, đánh giá thông tin trên Internet; sử dụng mô phỏng, công cụ AI có trách nhiệm (kiểm chứng kết quả, ghi nguồn).</li></ul>" +
      "<h3>3. Phẩm chất</h3><ul><li>Chăm chỉ, trách nhiệm, trung thực; có ý thức an toàn lao động và bảo vệ môi trường.</li></ul>" +
      "<h2>II. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU</h2><ul><li>Bài giảng trình chiếu của Góc Lý Tin (bai.html?b=" + ma + "), máy chiếu.</li>" + (mp ? "<li>Mô phỏng: " + esc(mp.ten) + ".</li>" : "") + (typeof CN_VIDEO !== "undefined" && CN_VIDEO[ma] ? CN_VIDEO[ma].map(function (v) { return "<li>Video: " + esc(v[1]) + " (" + esc(v[2]) + ", YouTube).</li>"; }).join("") : "") + "<li>Hình ảnh, video, vật mẫu thực tế liên quan; phiếu học tập.</li></ul>" +
      "<h2>III. TIẾN TRÌNH DẠY HỌC</h2>" +
      hd("Hoạt động 1. Mở đầu (5 phút)", "Tạo hứng thú, gợi vấn đề của bài.", "GV nêu câu hỏi: " + esc(bai.hoi[0][0]), "Câu trả lời ban đầu của HS.", "GV chiếu câu hỏi, HS suy nghĩ cá nhân, chia sẻ; GV chưa chốt, dẫn vào bài.") +
      hd("Hoạt động 2. Hình thành kiến thức mới (20–25 phút)", "Đạt các mục tiêu kiến thức ở mục I.", "<ol>" + bai.y.map(function (y) { return "<li>" + esc(y) + "</li>"; }).join("") + "</ol>", "Phiếu học tập, sơ đồ tóm tắt của nhóm.", "GV chia nhóm, giao nhiệm vụ theo từng nội dung; HS đọc tài liệu, quan sát hình, video" + (mp ? ", thao tác mô phỏng" : "") + ", thảo luận; đại diện nhóm trình bày; GV nhận xét, chốt kiến thức (slide từng ý).") +
      hd("Hoạt động 3. Luyện tập (10 phút)", "Củng cố kiến thức.", "<ol>" + bai.hoi.map(function (h) { return "<li>" + esc(h[0]) + "<br><i>Đáp án: " + esc(h[1]) + "</i></li>"; }).join("") + "</ol>", "Câu trả lời đúng của HS.", "HS trả lời cá nhân hoặc chơi theo đội trên slide câu hỏi nhanh; GV nhận xét.") +
      hd("Hoạt động 4. Vận dụng (về nhà)", "Liên hệ thực tế.", "Tìm một ví dụ thực tế ở gia đình hoặc địa phương liên quan đến bài; có thể dùng công cụ AI để tìm hiểu thêm rồi kiểm chứng bằng tài liệu tin cậy.", "Bài viết ngắn hoặc ảnh chụp kèm chú thích.", "HS thực hiện ở nhà, nộp ở tiết sau.") +
      "<p><i>Kế hoạch tự soạn bởi Góc Lý Tin theo chương trình GDPT 2018; thầy cô chỉnh theo phụ lục của tổ chuyên môn.</i></p></div>";
    document.getElementById("in").addEventListener("click", function () { window.print(); });
    return;
  }

  /* Mỗi slide: { html, buoc } – buoc là số phần tử .an sẽ hiện lần lượt khi bấm. */
  var sl = [];
  sl.push({ cls: "bia", html: '<div class="nhan">' + esc(khoi.ten) + "</div><h1>Bài " + so + ". " + esc(bai.ten) + "</h1><p>" + esc(chuong.ten) + '</p><p class="goc-duoi">Góc Lý Tin · bấm chuột hoặc phím → để tiếp tục</p>' });
  sl.push({ html: "<h2>Mục tiêu bài học</h2><ul>" + (bai.yc || bai.y.map(muc)).map(function (y) { return '<li class="an">' + esc(y) + "</li>"; }).join("") + "</ul>" });
  sl.push({ html: '<div class="nhan">Khởi động</div><h2>Em nghĩ sao?</h2><p class="to">' + esc(bai.hoi[0][0]) + '</p><div class="dap an">Gợi ý: ' + esc(bai.hoi[0][1]) + "</div>" });
  bai.y.forEach(function (y, i) {
    var p = y.split(/;\s+/);
    sl.push({ html: '<div class="nhan">Kiến thức · ' + (i + 1) + "/" + bai.y.length + '</div><h2><span class="so-y">' + (i + 1) + "</span>" + esc(muc(y)) + "</h2>" +
      (p.length > 1 ? "<ul>" + p.map(function (x) { return '<li class="an">' + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="to an">' + esc(y) + "</p>") });
  });
  if (mp) sl.push({ html: '<div class="nhan">Mô phỏng</div><h2>' + esc(mp.ten) + "</h2><p>" + esc(mp.moTa) + '</p><a class="nut-mp" href="' + esc(mp.tep) + '" target="_blank" rel="noopener">Mở mô phỏng ↗</a>' });
  var vd = typeof CN_VIDEO !== "undefined" ? CN_VIDEO[ma] || [] : [];
  vd.forEach(function (v) {
    sl.push({ html: '<div class="nhan">Video thực tế</div><h2>' + esc(v[1]) + '</h2><div class="vd"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(v[0]) + '?cc_load_policy=1&cc_lang_pref=vi&hl=vi&rel=0" title="' + esc(v[1]) + '" allow="fullscreen" allowfullscreen></iframe></div><p class="goc-duoi">Nguồn: ' + esc(v[2]) + " (YouTube). Chưa có phụ đề tiếng Việt: bánh răng ⚙ → Phụ đề → Tự động dịch → Tiếng Việt.</p>" });
  });
  bai.hoi.forEach(function (h, i) {
    sl.push({ html: '<div class="nhan">Câu hỏi nhanh ' + (i + 1) + '</div><h2>Luyện tập</h2><p class="to">' + esc(h[0]) + '</p><div class="dap an">' + esc(h[1]) + "</div>" });
  });
  sl.push({ html: "<h2>Tổng kết</h2><ul>" + bai.y.map(function (y) { return "<li>" + esc(muc(y)) + "</li>"; }).join("") + '</ul><p class="goc-duoi">Góc Lý Tin – Công nghệ ' + lop + "</p>" });

  goc.innerHTML = '<div class="thanh"><a href="' + ve + '">‹ Công nghệ ' + lop + '</a><a href="bai.html?b=' + ma + '&khbd=1">📘 KHBD</a><button type="button" id="truoc">‹ Trước</button><button type="button" id="sau">Sau ›</button><button type="button" id="tm">Toàn màn hình</button><span class="so" id="so"></span></div><div class="san"><div class="slide" id="slide"></div></div>';
  var i = 0, b = 0, el = document.getElementById("slide");
  function ve_() { var s = sl[i]; el.className = "slide" + (s.cls ? " " + s.cls : ""); el.innerHTML = s.html; b = 0; document.getElementById("so").textContent = (i + 1) + " / " + sl.length; }
  function tiep() { var an = el.querySelectorAll(".an"); if (b < an.length) { an[b].classList.remove("an"); b++; return; } if (i < sl.length - 1) { i++; ve_(); } }
  function lui() { if (i > 0) { i--; ve_(); el.querySelectorAll(".an").forEach(function (x) { x.classList.remove("an"); }); } }
  el.addEventListener("click", function (e) { if (e.target.closest("a")) return; tiep(); });
  document.getElementById("sau").addEventListener("click", tiep);
  document.getElementById("truoc").addEventListener("click", lui);
  document.getElementById("tm").addEventListener("click", function () { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); });
  document.addEventListener("keydown", function (e) { if (["ArrowRight", " ", "PageDown", "Enter"].indexOf(e.key) >= 0) { e.preventDefault(); tiep(); } else if (["ArrowLeft", "PageUp"].indexOf(e.key) >= 0) { e.preventDefault(); lui(); } });
  ve_();
})();
