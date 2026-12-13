/* Kế hoạch bài dạy song ngữ – dựng từ dữ liệu bài giảng bai-giang/<ma>.js (window.BAI_GIANG, phần khbd + lời giảng từng slide).
   Mở: ke-hoach.html?b=vl10-bai05 . Tệp Word cùng nội dung: khbd/<ma>.docx (tạo bằng cong-cu/tao-khbd.py). */
(function () {
  "use strict";
  var ma = (new URLSearchParams(location.search).get("b") || "").trim();
  var main = document.getElementById("kh");
  if (!/^vl1[0-2]-bai\d\d$/.test(ma)) { main.textContent = "Thiếu hoặc sai mã bài (ví dụ: ke-hoach.html?b=vl10-bai05)."; return; }
  var lop = ma.slice(2, 4);
  document.querySelector(".ve").href = "../#/vat-ly/" + lop;
  document.getElementById("day").href = ma + ".html";
  document.getElementById("word").href = "khbd/" + ma + ".docx";
  document.getElementById("word").setAttribute("download", "KHBD-song-ngu-" + ma + ".docx");
  document.getElementById("in").addEventListener("click", function () { window.print(); });
  document.getElementById("chi-anh").addEventListener("change", function (e) { document.body.classList.toggle("chi-anh", e.target.checked); });
  var sc = document.createElement("script");
  sc.src = ma + ".js";
  sc.onload = function () { if (window.BAI_GIANG) dung(window.BAI_GIANG); else main.textContent = "Không đọc được bài giảng."; };
  sc.onerror = function () { main.textContent = "Không tải được bài " + ma + "."; };
  document.head.appendChild(sc);

  function tao(the, lop, chu) { var e = document.createElement(the); if (lop) e.className = lop; if (chu != null) e.textContent = chu; return e; }
  function chuGiau(chu, cha) {
    String(chu).split(/(`[^`]+`|\*\*[^*]+\*\*)/).forEach(function (m) {
      if (!m) return;
      if (m[0] === "`") cha.appendChild(tao("code", "", m.slice(1, -1)));
      else if (m.slice(0, 2) === "**") cha.appendChild(tao("b", "", m.slice(2, -2)));
      else cha.appendChild(document.createTextNode(m));
    });
    return cha;
  }
  function boDau(s) { return String(s).replace(/`|\*\*/g, ""); }
  var tts = window.speechSynthesis, giong = null;
  function chonGiong() { if (!tts) return; var ds = tts.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); }); giong = ds.filter(function (v) { return /en-US/i.test(v.lang); })[0] || ds[0] || null; }
  if (tts) { chonGiong(); tts.onvoiceschanged = chonGiong; }
  function loa(en) {
    var b = tao("button", "loa", "🔊"); b.type = "button"; b.title = "Nghe đọc mẫu";
    b.addEventListener("click", function () { if (!tts) return; tts.cancel(); var u = new SpeechSynthesisUtterance(boDau(en)); u.lang = "en-US"; if (giong) u.voice = giong; u.rate = 0.85; tts.speak(u); });
    return b;
  }
  // song ngữ: dòng EN (xanh) + dòng VI
  function sn(t, the, coLoa) {
    var e = tao(the || "div");
    if (typeof t === "string") { chuGiau(t, e); return e; }
    var a = chuGiau(t.en, tao("span", "en")); e.appendChild(a); if (coLoa) e.appendChild(loa(t.en));
    e.appendChild(document.createTextNode(" — ")); e.appendChild(chuGiau(t.vi, tao("span", "vi")));
    return e;
  }
  function hai(t) { return typeof t === "string" ? { en: t, vi: t } : t; }

  // Nội dung trên slide (tóm gọn)
  function noiDung(k, cha) {
    if (k.p) cha.appendChild(sn(k.p, "div"));
    if (k.ds) { var ul = tao(k.so ? "ol" : "ul"); k.ds.forEach(function (t) { ul.appendChild(sn(t, "li")); }); cha.appendChild(ul); }
    if (k.ghiNho) { var g = tao("div"); g.appendChild(tao("b", "", "Ghi nhớ / Remember: ")); var u = tao("ul"); k.ghiNho.forEach(function (t) { u.appendChild(sn(t, "li")); }); g.appendChild(u); cha.appendChild(g); }
    if (k.bang) {
      var tb = tao("table"), tr = tao("tr");
      k.bang.dau.forEach(function (t) { tr.appendChild(sn(hai(t), "th")); }); tb.appendChild(tr);
      k.bang.hang.forEach(function (h) { var r = tao("tr"); h.forEach(function (t) { r.appendChild(sn(hai(t), "td")); }); tb.appendChild(r); });
      cha.appendChild(tb);
    }
    if (k.hinh) { var f = tao("div", "chu-nho"); f.appendChild(document.createTextNode("[Hình] " + (k.alt || ""))); if (k.chu) f.appendChild(sn(k.chu, "div")); cha.appendChild(f); }
    if (k.hoi) {
      var h = tao("div"); h.appendChild(tao("b", "", "Câu hỏi nhanh / Quick question: ")); h.appendChild(sn(k.hoi.cau, "span"));
      var o = tao("ol"); o.type = "A";
      k.hoi.chon.forEach(function (t, i) { var li = sn(hai(t), "li"); if (i === k.hoi.dung) { li.appendChild(tao("b", "", "  ✔ đáp án")); } o.appendChild(li); });
      h.appendChild(o); if (k.hoi.giai) h.appendChild(sn(k.hoi.giai, "div", false)).classList.add("chu-nho"); cha.appendChild(h);
    }
    if (k.troChoi) {
      var t = k.troChoi, ten = { oChu: "Ô chữ (crossword)", hopQua: "Hộp quà bí ẩn (mystery boxes)", ghepThe: "Ghép thẻ Anh – Việt (match the cards)", dungSai: "Đúng hay sai (true or false)" }[t.loai] || t.loai;
      var d = tao("div"); d.appendChild(tao("b", "", "Trò chơi: " + ten + ". "));
      if (t.loai === "oChu") { d.appendChild(document.createTextNode("Từ khoá: " + t.tuKhoa + ". Các hàng: ")); var ol = tao("ol"); (t.hang || []).forEach(function (r) { var li = sn(r.goiY, "li"); li.appendChild(tao("b", "", " → " + r.dap)); ol.appendChild(li); }); d.appendChild(ol); }
      else if (t.loai === "hopQua") { var ol2 = tao("ol"); (t.o || []).forEach(function (x) { if (x.qua) { ol2.appendChild(sn(x.qua, "li")); return; } var li = sn(x.cau, "li"); var da = tao("div", "chu-nho"); da.appendChild(document.createTextNode("Đáp án: ")); da.appendChild(sn(x.dap, "span")); li.appendChild(da); ol2.appendChild(li); }); d.appendChild(ol2); }
      else if (t.loai === "ghepThe") { d.appendChild(document.createTextNode((t.cap || []).map(function (c) { return c[0] + " = " + c[1]; }).join("; "))); }
      else if (t.loai === "dungSai") { var ol3 = tao("ol"); (t.cau || []).forEach(function (c) { var li = sn(c, "li"); li.appendChild(tao("b", "", c.dung ? "  (True / Đúng)" : "  (False / Sai)")); ol3.appendChild(li); }); d.appendChild(ol3); }
      cha.appendChild(d);
    }
    if (k.thiNghiem) {
      var tn = k.thiNghiem, x = tao("div", "tn");
      x.appendChild(tao("b", "", tn.yt ? "Video thí nghiệm / Real experiment: " : "Mô phỏng / Simulation: ")); x.appendChild(sn(tn.ten, "span"));
      var url = tn.yt ? "https://www.youtube.com/watch?v=" + tn.yt + (tn.bd ? "&t=" + tn.bd + "s" : "") : tn.url;
      var a = tao("a", "", url); a.href = url; a.target = "_blank"; a.rel = "noopener"; x.appendChild(tao("br")); x.appendChild(a);
      if (tn.nguon) x.appendChild(tao("span", "chu-nho", " · " + tn.nguon + (tn.dai ? " · " + tn.dai : "")));
      if (tn.ds) { var ol4 = tao("ol"); tn.ds.forEach(function (s) { ol4.appendChild(sn(s, "li")); }); x.appendChild(ol4); }
      cha.appendChild(x);
    }
    if (k.cot) k.cot.forEach(function (ds) { ds.forEach(function (y) { noiDung(y, cha); }); });
  }
  function bangCau(dau, hang, coLoa) {
    var tb = tao("table"), tr = tao("tr"); dau.forEach(function (d) { tr.appendChild(tao("th", "", d)); }); tb.appendChild(tr);
    hang.forEach(function (h) {
      var r = tao("tr");
      h.forEach(function (c, i) { var td = tao("td", i === 0 ? "en" : (i === 1 ? "vi" : "")); chuGiau(c, td); if (i === 0 && coLoa) td.appendChild(loa(c)); r.appendChild(td); });
      tb.appendChild(r);
    });
    return tb;
  }
  function kichBan(s, i, cha) {
    var o = tao("div", "slide");
    var t = tao("div", "tieu"); t.appendChild(document.createTextNode("Slide " + (i + 1) + (s.phut ? " (" + s.phut + " phút)" : "") + (s.them ? " – phần thêm, có thể bỏ qua: " : ": ")));
    if (s.tieu) { t.appendChild(chuGiau(s.tieu.en, tao("span", "en"))); t.appendChild(document.createTextNode(" — ")); t.appendChild(chuGiau(s.tieu.vi, tao("span", "vi"))); }
    o.appendChild(t);
    if (s.khoi && s.khoi.length) { var nd = tao("div", "nd"); s.khoi.forEach(function (k) { noiDung(k, nd); }); o.appendChild(nd); }
    if (s.giang && s.giang.length) { o.appendChild(tao("h4", "", "Lời giảng (Teacher talk)")); o.appendChild(bangCau(["Giáo viên nói (English)", "Nghĩa tiếng Việt"], s.giang, true)); }
    if (s.hoiGV && s.hoiGV.length) { o.appendChild(tao("h4", "", "Câu hỏi cho học sinh (Questions) và gợi ý trả lời")); o.appendChild(bangCau(["Câu hỏi (English)", "Nghĩa", "Gợi ý trả lời"], s.hoiGV.map(function (q) { return [q[0], q[1], q[2] || ""]; }), true)); }
    if (s.lenh && s.lenh.length) { o.appendChild(tao("h4", "", "Câu lệnh lớp học (Classroom language)")); o.appendChild(bangCau(["English", "Tiếng Việt"], s.lenh, true)); }
    if (s.tu && s.tu.length) { o.appendChild(tao("h4", "", "Từ vựng (Vocabulary)")); o.appendChild(bangCau(["Từ (word)", "Phiên âm (IPA)", "Nghĩa"], s.tu, true)); }
    if (s.meo) { var m = tao("div", "meo"); m.appendChild(tao("b", "", "Lưu ý cho giáo viên: ")); chuGiau(s.meo, m); o.appendChild(m); }
    cha.appendChild(o);
  }

  function dung(B) {
    var K = B.khbd || {}, S = B.slides || [];
    if (!B.khbd) { main.textContent = "Bài này đang được soạn kế hoạch bài dạy, thầy/cô vui lòng quay lại sau."; return; }
    document.title = "KHBD song ngữ – " + B.tieuDe.vi + " – Vật lí " + lop;
    main.textContent = "";
    var dt = tao("div", "dau-trang");
    ["Trường: ..............................................", "Họ và tên giáo viên: ...........................................", "Tổ: ..............................................", "Ngày soạn: ..... /..... /.........."].forEach(function (x) { dt.appendChild(tao("div", "", x)); });
    main.appendChild(dt);
    main.appendChild(tao("h1", "", "Kế hoạch bài dạy song ngữ"));
    main.appendChild(tao("p", "phu", "Bilingual lesson plan · Vật lí " + lop + " (Kết nối tri thức với cuộc sống)"));
    var tb = tao("div"); tb.appendChild(sn(B.tieuDe, "h2"));
    if (K.thoiLuong) tb.appendChild(tao("p", "", "Thời lượng: " + K.thoiLuong));
    main.appendChild(tb);

    main.appendChild(tao("h2", "", "I. Mục tiêu (Objectives)"));
    S.forEach(function (s) {
      var hd = (s.hd && s.hd.vi) || "";
      if (/^Mục tiêu|^Năng lực số và AI/i.test(hd)) { var d = tao("div"); s.khoi.forEach(function (k) { noiDung(k, d); }); main.appendChild(d); }
    });
    if (K.phamChat) { main.appendChild(tao("h4", "", "Phẩm chất")); var ulp = tao("ul"); K.phamChat.forEach(function (t) { ulp.appendChild(sn(t, "li")); }); main.appendChild(ulp); }

    main.appendChild(tao("h2", "", "II. Thiết bị dạy học và học liệu (Teaching aids)"));
    [["gv", "1. Giáo viên (Teacher)"], ["hs", "2. Học sinh (Students)"]].forEach(function (x) {
      main.appendChild(tao("h4", "", x[1])); var ul = tao("ul"); ((K.thietBi || {})[x[0]] || []).forEach(function (t) { ul.appendChild(sn(t, "li")); }); main.appendChild(ul);
    });
    var tnAll = []; (function tim(ds) { ds.forEach(function (k) { if (!k) return; if (k.thiNghiem) tnAll.push(k.thiNghiem); if (k.cot) k.cot.forEach(tim); }); })([].concat.apply([], S.map(function (s) { return s.khoi || []; })));
    if (tnAll.length) {
      main.appendChild(tao("h4", "", "3. Mô phỏng và video thí nghiệm miễn phí (cần mạng)"));
      var ul2 = tao("ul"); tnAll.forEach(function (tn) { var li = tao("li"); noiDung({ thiNghiem: { ten: tn.ten, yt: tn.yt, bd: tn.bd, url: tn.url, nguon: tn.nguon, dai: tn.dai } }, li); ul2.appendChild(li); }); main.appendChild(ul2);
    }

    main.appendChild(tao("h2", "", "III. Tiến trình dạy học (Lesson procedure)"));
    (K.hoatDong || []).forEach(function (h, n) {
      var a = h.slide[0] - 1, b = h.slide[1] - 1, phut = 0;
      for (var i = a; i <= b; i++) phut += S[i] && S[i].phut || 0;
      var tt = tao("h3"); tt.appendChild(document.createTextNode("Hoạt động " + (n + 1) + ". ")); tt.appendChild(chuGiau(h.ten.vi, tao("span", "vi"))); tt.appendChild(document.createTextNode(" (")); tt.appendChild(chuGiau(h.ten.en, tao("span", "en"))); tt.appendChild(document.createTextNode(")"));
      main.appendChild(tt);
      main.appendChild(tao("p", "chu-nho", (h.tiet ? "Tiết " + h.tiet + " · " : "") + "Slide " + h.slide[0] + "–" + h.slide[1] + (phut ? " · khoảng " + phut + " phút" : "")));
      [["a) Mục tiêu", h.mucTieu], ["b) Nội dung", h.noiDung], ["c) Sản phẩm", h.sanPham]].forEach(function (x) { var p = tao("div", "buoc"); p.appendChild(tao("b", "", x[0] + ": ")); p.appendChild(sn(x[1], "span")); main.appendChild(p); });
      var d = tao("div", "buoc"); d.appendChild(tao("b", "", "d) Tổ chức thực hiện:")); main.appendChild(d);
      var tc = h.toChuc || {}, ul = tao("ul");
      [["Bước 1. Giao nhiệm vụ học tập", tc.chuyenGiao], ["Bước 2. Thực hiện nhiệm vụ", tc.thucHien], ["Bước 3. Báo cáo, thảo luận", tc.baoCao], ["Bước 4. Kết luận, nhận định", tc.ketLuan]].forEach(function (x) { var li = tao("li"); li.appendChild(tao("b", "", x[0] + ": ")); chuGiau(x[1] || "", li); ul.appendChild(li); });
      main.appendChild(ul);
      main.appendChild(tao("p", "chu-nho", "Kịch bản dạy song ngữ từng slide (Bilingual script):"));
      for (var j = a; j <= b; j++) if (S[j]) kichBan(S[j], j, main);
    });

    // Phụ lục: từ vựng và câu lệnh cả bài
    var tu = {}, lenh = {};
    S.forEach(function (s) { (s.tu || []).forEach(function (t) { var k = t[0].toLowerCase(); if (!tu[k]) tu[k] = t; }); (s.lenh || []).forEach(function (l) { if (!lenh[l[0]]) lenh[l[0]] = l; }); });
    main.appendChild(tao("h2", "", "IV. Phụ lục: Từ vựng và câu lệnh lớp học của cả bài"));
    main.appendChild(tao("h4", "", "1. Bảng từ vựng (Glossary)"));
    main.appendChild(bangCau(["Từ (word)", "Phiên âm (IPA)", "Nghĩa"], Object.keys(tu).sort().map(function (k) { return tu[k]; }), true));
    main.appendChild(tao("h4", "", "2. Câu lệnh lớp học (Classroom language)"));
    main.appendChild(bangCau(["English", "Tiếng Việt"], Object.keys(lenh).map(function (k) { return lenh[k]; }), true));
    if (K.ghiChu) { main.appendChild(tao("h4", "", "3. Ghi chú")); main.appendChild(sn(K.ghiChu, "p")); }
  }
})();
