/* Kế hoạch bài dạy song ngữ – dựng từ dữ liệu bài giảng bai-giang/<ma>.js (window.BAI_GIANG, phần khbd + lời giảng từng slide).
   Mở: ke-hoach.html?b=vl10-bai05 . Tệp Word cùng nội dung: khbd/<ma>.docx (tạo bằng cong-cu/tao-khbd.py). */
(function () {
  "use strict";
  var qs = new URLSearchParams(location.search), ma = (qs.get("b") || "").trim(), hs = qs.get("hs") === "1";
  var main = document.getElementById("kh");
  if (!/^(vl|tin)1[0-2]-bai\d\d(-moi)?$/.test(ma) && !/^vl10-cd\d\d-moi$/.test(ma)) { main.textContent = "Thiếu hoặc sai mã bài (ví dụ: ke-hoach.html?b=vl10-bai05)."; return; }
  var tin = ma.slice(0, 3) === "tin", lop = tin ? ma.slice(3, 5) : ma.slice(2, 4);
  var MON = tin ? "Tin học" : "Vật lí", MONTHUONG = tin ? "tin học" : "vật lí";
  document.querySelector(".ve").href = "../#/" + (tin ? "tin-hoc/" : "vat-ly/") + lop;
  if (tin) document.querySelector(".ve").textContent = "← Trang Tin học";
  document.getElementById("day").href = ma + ".html";
  document.getElementById("word").href = "khbd/" + ma + ".docx";
  document.getElementById("word").setAttribute("download", "KHBD-song-ngu-" + ma + ".docx");
  document.getElementById("phieu").href = "ke-hoach.html?b=" + ma + "&hs=1";
  document.getElementById("in").addEventListener("click", function () { window.print(); });
  document.getElementById("chi-anh").addEventListener("change", function (e) { document.body.classList.toggle("chi-anh", e.target.checked); });
  var sc = document.createElement("script");
  sc.src = ma + ".js?v=4&t=" + new Date().toISOString().slice(0, 10);
  sc.onload = function () { if (window.BAI_GIANG) dung(window.BAI_GIANG); else main.textContent = "Không đọc được bài giảng."; };
  sc.onerror = function () { main.textContent = "Không tải được bài " + ma + "."; };
  document.head.appendChild(sc);

  function tao(the, lop, chu) { var e = document.createElement(the); if (lop) e.className = lop; if (chu != null) e.textContent = chu; return e; }
  // Vectơ viết bằng dấu kết hợp U+20D7 hay hiện thành ô vuông: vẽ mũi tên bằng CSS (.vec)
  function themChu(cha, s) {
    var re = /(\S)\u20D7/g, cuoi = 0, r;
    while ((r = re.exec(s))) {
      if (r.index > cuoi) cha.appendChild(document.createTextNode(s.slice(cuoi, r.index)));
      cha.appendChild(tao("span", "vec", r[1])); cuoi = re.lastIndex;
    }
    if (cuoi < s.length) cha.appendChild(document.createTextNode(s.slice(cuoi)));
    return cha;
  }
  function chuGiau(chu, cha) {
    String(chu).split(/(`[^`]+`|\*\*[^*]+\*\*)/).forEach(function (m) {
      if (!m) return;
      if (m[0] === "`") cha.appendChild(tao("code", "", m.slice(1, -1)));
      else if (m.slice(0, 2) === "**") themChu(cha.appendChild(tao("b")), m.slice(2, -2));
      else themChu(cha, m);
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

  // Ô hai ngôn ngữ dạng khối: dòng EN trên, dòng VI dưới
  function khoi2(t, lop) {
    var d = tao("div", lop || "");
    if (typeof t === "string") { chuGiau(t, d); return d; }
    var a = tao("div", "en"); chuGiau(t.en, a); d.appendChild(a);
    if (t.vi && t.vi !== t.en) { var b = tao("div", "vi"); chuGiau(t.vi, b); d.appendChild(b); }
    return d;
  }
  function h(the, en, vi) { var e = tao(the); e.appendChild(chuGiau(en, tao("span", "en"))); if (vi) { e.appendChild(document.createTextNode(" – ")); e.appendChild(chuGiau(vi, tao("span", "vi"))); } return e; }
  function phutHD(S, hd) { var p = 0; for (var i = hd.slide[0] - 1; i <= hd.slide[1] - 1; i++) p += S[i] && !S[i].them && S[i].phut || 0; return p; }
  var LOAI = { chon: "Multiple choice – Trắc nghiệm", dungSai: "True or false – Đúng/Sai", ghep: "Matching – Nối cột", dien: "Fill in the blanks – Điền khuyết", giaiThich: "Explain – Giải thích", tinh: "Calculate – Tính toán" };

  // Phụ lục 2: phiếu từ vựng; Phụ lục 3: phiếu bài tập (dùng chung cho bản GV và bản HS)
  function phieuTuVung(C, cha, hs) {
    var tb = tao("table", "tu-vung"), tr = tao("tr");
    ["No.", "Key word(s)", "IPA", "Meaning", "Word in context"].forEach(function (d) { tr.appendChild(tao("th", "", d)); }); tb.appendChild(tr);
    (C.tuVung || []).forEach(function (t, i) {
      var r = tao("tr"); r.appendChild(tao("td", "", (i + 1) + "."));
      var a = tao("td", "en"); a.appendChild(tao("b", "", t.tu)); if (!hs) a.appendChild(loa(t.tu)); r.appendChild(a);
      r.appendChild(tao("td", "chu-nho", t.am || ""));
      r.appendChild(tao("td", "vi", t.nghia || ""));
      var c = tao("td", "en"); chuGiau(t.cau || "", c); if (!hs && t.cau) c.appendChild(loa(t.cau)); r.appendChild(c);
      tb.appendChild(r);
    });
    cha.appendChild(tb);
  }
  function phieuBaiTap(C, cha, hs) {
    var P = C.phieu || {};
    if (P.tomTat && P.tomTat.length) { var bx = tao("div", "tom-tat"); bx.appendChild(tao("b", "", "Summary")); var ul = tao("ul"); P.tomTat.forEach(function (t) { var li = tao("li"); chuGiau(t, li); ul.appendChild(li); }); bx.appendChild(ul); cha.appendChild(bx); }
    if (P.viDu) {
      var v = tao("div", "vi-du"); var p = tao("p"); p.appendChild(tao("b", "", "Worked example: ")); chuGiau(P.viDu.de, p); v.appendChild(p);
      (P.viDu.buoc || []).forEach(function (s) { var q = tao("p", "buoc-giai"); chuGiau(s, q); v.appendChild(q); });
      cha.appendChild(v);
    }
    cha.appendChild(tao("p", "", "Questions"));
    var ol = tao("ol", "cau-hoi");
    (P.cau || []).forEach(function (c) {
      var li = tao("li"); var nhan = tao("span", "loai", "[" + (LOAI[c.loai] || c.loai) + "] "); if (!hs) li.appendChild(nhan);
      chuGiau(c.de, li);
      if (c.chon) { var o = tao("ol", "abcd"); c.chon.forEach(function (x, i) { var oi = tao("li"); chuGiau(x, oi); if (!hs && i === c.dung) oi.appendChild(tao("b", "", "  ✔")); o.appendChild(oi); }); li.appendChild(o); }
      if (c.y) { var tb = tao("table"), tr = tao("tr"); ["", "Statement", "True", "False"].forEach(function (d) { tr.appendChild(tao("th", "", d)); }); tb.appendChild(tr);
        c.y.forEach(function (y, i) { var r = tao("tr"); r.appendChild(tao("td", "", "abcdefgh"[i])); var td = tao("td"); chuGiau(y.en, td); r.appendChild(td); r.appendChild(tao("td", "", !hs && y.dung ? "✔" : "")); r.appendChild(tao("td", "", !hs && !y.dung ? "✔" : "")); tb.appendChild(r); });
        li.appendChild(tb); }
      if (c.cap) { var tb2 = tao("table"); var hang = c.cap.map(function (x) { return x; }); var phai = hs ? hang.map(function (x) { return x[1]; }).sort() : null;
        hang.forEach(function (x, i) { var r = tao("tr"); var a = tao("td"); chuGiau((i + 1) + ". " + x[0], a); r.appendChild(a); var b = tao("td"); chuGiau("abcdefghij"[i] + ". " + (hs ? phai[i] : x[1]), b); r.appendChild(b); tb2.appendChild(r); });
        li.appendChild(tb2); }
      if (hs && (c.loai === "giaiThich" || c.loai === "tinh")) li.appendChild(tao("div", "cho-viet"));
      ol.appendChild(li);
    });
    cha.appendChild(ol);
    if (!hs) {
      cha.appendChild(tao("h4", "", "Answer key – Đáp án"));
      var ol2 = tao("ol"); (P.cau || []).forEach(function (c) { var li = tao("li"); chuGiau(c.dap || "", li); ol2.appendChild(li); }); cha.appendChild(ol2);
    }
    if (P.nguon && !hs) cha.appendChild(tao("p", "chu-nho", P.nguon));
  }

  function banHocSinh(B) {
    var C = (B.khbd || {}).clil || {};
    document.title = "Phiếu học tập – " + B.tieuDe.en;
    document.body.classList.add("ban-hs");
    main.textContent = "";
    var dt = tao("div", "dau-trang"); ["Name: ..............................................", "Class: ............", "Date: ..... /..... /.........."].forEach(function (x) { dt.appendChild(tao("div", "", x)); }); main.appendChild(dt);
    main.appendChild(tao("h1", "", B.tieuDe.en)); main.appendChild(tao("p", "phu", B.tieuDe.vi));
    main.appendChild(tao("h2", "", "Vocabulary – Từ vựng")); phieuTuVung(C, main, true);
    var F = (C.ngonNgu || {}).for || [];
    if (F.length) { main.appendChild(tao("h2", "", "Useful language – Mẫu câu")); var ul = tao("ul"); F.forEach(function (f) { (f.mau || []).forEach(function (m) { var li = tao("li"); chuGiau(m, li); ul.appendChild(li); }); }); main.appendChild(ul); }
    main.appendChild(tao("h2", "", "Worksheet – Phiếu bài tập")); phieuBaiTap(C, main, true);
  }

  function dung(B) {
    var K = B.khbd || {}, S = B.slides || [], C = K.clil || {};
    if (!B.khbd) { main.textContent = "Bài này đang được soạn kế hoạch bài dạy, thầy/cô vui lòng quay lại sau."; return; }
    if (hs) { if (C.phieu) return banHocSinh(B); main.textContent = "Bài này chưa có phiếu học tập."; return; }
    document.title = "KHBD song ngữ – " + B.tieuDe.vi + " – " + MON + " " + lop;
    main.textContent = "";
    var dt = tao("div", "dau-trang");
    ["Trường: ..............................................", "Họ và tên giáo viên: ...........................................", "Tổ: ..............................................", "Ngày soạn: ..... /..... /.........."].forEach(function (x) { dt.appendChild(tao("div", "", x)); });
    main.appendChild(dt);
    main.appendChild(tao("h1", "", "Kế hoạch bài dạy song ngữ · Bilingual lesson plan (CLIL)"));
    main.appendChild(tao("p", "phu", MON + " " + lop + " (chương trình GDPT 2018) · theo mẫu kế hoạch bài dạy minh hoạ trong tài liệu dạy học " + (tin ? "các môn khoa học" : "Vật lí") + " bằng tiếng Anh của Bộ GD&ĐT"));
    var tb = tao("div", "giua"); tb.appendChild(khoi2({ en: B.tieuDe.en.toUpperCase(), vi: B.tieuDe.vi.toUpperCase() }, "ten-bai"));
    if (K.thoiLuong) tb.appendChild(tao("p", "", "Duration – Thời lượng: " + K.thoiLuong));
    main.appendChild(tb);
    main.appendChild(tao("p", "chu-nho", "T = Teacher (giáo viên) · S / Ss = Student / Students (học sinh) · » câu giáo viên nói trên lớp (classroom English), dòng dưới là nghĩa tiếng Việt."));
    if (C.mucDo) { var md = tao("div", "muc-do"); md.appendChild(tao("b", "", "Mức độ dạy bằng tiếng Anh gợi ý – Suggested level")); md.appendChild(khoi2(C.mucDo)); main.appendChild(md); }

    main.appendChild(h("h2", "I. Objectives", "Mục tiêu"));
    S.forEach(function (s) {
      var hd = (s.hd && s.hd.vi) || "";
      if (/^Mục tiêu|^Năng lực số và AI/i.test(hd)) { var d = tao("div"); s.khoi.forEach(function (k) { noiDung(k, d); }); main.appendChild(d); }
    });
    if (K.phamChat) { main.appendChild(tao("h4", "", "Phẩm chất")); var ulp = tao("ul"); K.phamChat.forEach(function (t) { ulp.appendChild(sn(t, "li")); }); main.appendChild(ulp); }
    var NN = C.ngonNgu;
    if (NN) {
      main.appendChild(h("h4", "Language objectives", "Mục tiêu ngôn ngữ"));
      var p1 = tao("div", "buoc"); p1.appendChild(tao("b", "", "a) Language of learning (thuật ngữ bắt buộc): ")); p1.appendChild(tao("span", "en", (C.tuVung || []).map(function (t) { return t.tu; }).join(", "))); p1.appendChild(tao("span", "chu-nho", " (xem Phụ lục 2)")); main.appendChild(p1);
      var p2 = tao("div", "buoc"); p2.appendChild(tao("b", "", "b) Language for learning (chức năng ngôn ngữ và mẫu câu):")); main.appendChild(p2);
      var t2 = tao("table"), r0 = tao("tr"); ["Function – Chức năng", "Sentence frames – Mẫu câu"].forEach(function (d) { r0.appendChild(tao("th", "", d)); }); t2.appendChild(r0);
      (NN.for || []).forEach(function (f) { var r = tao("tr"); var a = tao("td"); a.appendChild(khoi2(f.chucNang)); r.appendChild(a); var b = tao("td", "en"); (f.mau || []).forEach(function (m) { var x = tao("div"); chuGiau(m, x); x.appendChild(loa(m)); b.appendChild(x); }); r.appendChild(b); t2.appendChild(r); });
      main.appendChild(t2);
      if (NN.through) { var p3 = tao("div", "buoc"); p3.appendChild(tao("b", "", "c) Language through learning (ngôn ngữ học sinh tạo ra): ")); p3.appendChild(khoi2(NN.through)); main.appendChild(p3); }
    }
    if (C.c4) {
      main.appendChild(h("h4", "The 4Cs of this lesson", "4C trong bài"));
      var t4 = tao("table"); [["Content – Nội dung", "content"], ["Communication – Giao tiếp", "communication"], ["Cognition – Tư duy", "cognition"], ["Culture / Community – Văn hoá, cộng đồng", "culture"]].forEach(function (x) { var r = tao("tr"); r.appendChild(tao("th", "", x[0])); var td = tao("td"); if (C.c4[x[1]]) td.appendChild(khoi2(C.c4[x[1]])); r.appendChild(td); t4.appendChild(r); });
      main.appendChild(t4);
    }

    main.appendChild(h("h2", "II. Teaching equipment and learning materials", "Thiết bị dạy học và học liệu"));
    [["gv", "1. Teacher – Giáo viên"], ["hs", "2. Students – Học sinh"]].forEach(function (x) {
      main.appendChild(tao("h4", "", x[1])); var ul = tao("ul"); ((K.thietBi || {})[x[0]] || []).forEach(function (t) { ul.appendChild(sn(t, "li")); });
      if (x[0] === "gv" && C.phieu) ul.appendChild(sn({ en: "Vocabulary handout and practice worksheet (Appendices 2 and 3; print the student copy with the “Phiếu cho học sinh” button).", vi: "Phiếu từ vựng và phiếu bài tập (Phụ lục 2, 3; in bản cho học sinh bằng nút “Phiếu cho học sinh”)." }, "li"));
      main.appendChild(ul);
    });
    var tnAll = []; (function tim(ds) { ds.forEach(function (k) { if (!k) return; if (k.thiNghiem) tnAll.push(k.thiNghiem); if (k.cot) k.cot.forEach(tim); }); })([].concat.apply([], S.map(function (s) { return s.khoi || []; })));
    if (tnAll.length) {
      main.appendChild(tao("h4", "", "3. Free simulations and real-experiment videos – Mô phỏng và video thí nghiệm (cần mạng)"));
      var ul2 = tao("ul"); tnAll.forEach(function (tn) { var li = tao("li"); noiDung({ thiNghiem: { ten: tn.ten, yt: tn.yt, bd: tn.bd, url: tn.url, nguon: tn.nguon, dai: tn.dai } }, li); ul2.appendChild(li); }); main.appendChild(ul2);
    }

    main.appendChild(h("h2", "III. Procedures", "Tiến trình dạy học"));
    main.appendChild(h("h4", "Suggested time allocation", "Phân bổ thời gian gợi ý"));
    var tg = tao("table"), rg = tao("tr"); ["Period – Tiết", "Activity – Hoạt động", "Slides", "Time – Thời gian"].forEach(function (d) { rg.appendChild(tao("th", "", d)); }); tg.appendChild(rg);
    (K.hoatDong || []).forEach(function (hd, n) { var r = tao("tr"); r.appendChild(tao("td", "", hd.tiet || "")); var a = tao("td"); a.appendChild(khoi2({ en: (/^Activity\s/.test(hd.ten.en) ? "" : "Activity " + (n + 1) + ". ") + hd.ten.en, vi: hd.ten.vi })); r.appendChild(a); r.appendChild(tao("td", "", hd.slide[0] + "–" + hd.slide[1])); r.appendChild(tao("td", "", (hd.phut || phutHD(S, hd)) + " min")); tg.appendChild(r); });
    main.appendChild(tg);
    (K.hoatDong || []).forEach(function (hd, n) {
      var tt = tao("h3"); tt.appendChild(document.createTextNode((n + 1) + ". " + (/^Activity\s/.test(hd.ten.en) ? "" : "Activity " + (n + 1) + ". "))); tt.appendChild(chuGiau(hd.ten.en, tao("span", "en"))); tt.appendChild(document.createTextNode(" – ")); tt.appendChild(chuGiau(hd.ten.vi, tao("span", "vi")));
      main.appendChild(tt);
      main.appendChild(tao("p", "chu-nho", (hd.tiet ? "Period " + hd.tiet + " · " : "") + "Slides " + hd.slide[0] + "–" + hd.slide[1] + " · about " + (hd.phut || phutHD(S, hd)) + " min (kịch bản từng slide: Phụ lục 1)"));
      [["a. Objectives – Mục tiêu", hd.mucTieu], ["b. Content – Nội dung", hd.noiDung]].concat(hd.phuongPhap ? [["Teaching methods – Phương pháp, kĩ thuật dạy học", hd.phuongPhap]] : []).forEach(function (x) { var p = tao("div", "buoc"); p.appendChild(tao("b", "", x[0] + ": ")); p.appendChild(khoi2(x[1])); main.appendChild(p); });
      var p = tao("div", "buoc"); p.appendChild(tao("b", "", "c. Implementation – Tổ chức thực hiện:")); main.appendChild(p);
      var t = tao("table", "to-chuc"), r1 = tao("tr"); ["Teacher and student activities – Hoạt động của GV và HS", "Expected student outputs – Sản phẩm dự kiến"].forEach(function (d) { r1.appendChild(tao("th", "", d)); }); t.appendChild(r1);
      var r2 = tao("tr"), c1 = tao("td"), c2 = tao("td"), tc = hd.toChuc || {};
      [["Step 1: Task assignment – Giao nhiệm vụ", tc.chuyenGiao], ["Step 2: Task execution – Thực hiện nhiệm vụ", tc.thucHien], ["Step 3: Reporting and discussion – Báo cáo, thảo luận", tc.baoCao], ["Step 4: Evaluation and conclusion – Kết luận, nhận định", tc.ketLuan]].forEach(function (x) {
        c1.appendChild(tao("div", "ten-buoc", x[0]));
        var v = x[1] || ""; c1.appendChild(khoi2(typeof v === "string" ? v : { en: v.en, vi: v.vi }));
        (v.noi || []).forEach(function (l) { var q = tao("div", "noi"); var e = tao("div", "en"); e.appendChild(document.createTextNode("» ")); chuGiau(l[0], e); e.appendChild(loa(l[0])); q.appendChild(e); if (l[1]) { var vv = tao("div", "vi"); chuGiau(l[1], vv); q.appendChild(vv); } c1.appendChild(q); });
      });
      c2.appendChild(khoi2(hd.sanPham));
      r2.appendChild(c1); r2.appendChild(c2); t.appendChild(r2); main.appendChild(t);
    });

    var DG = C.danhGia;
    if (DG) {
      main.appendChild(h("h2", "IV. Assessment", "Đánh giá"));
      main.appendChild(tao("p", "", "Hai tiêu chí tách riêng: đúng về " + MONTHUONG + " và rõ ràng về tiếng Anh – học sinh không bị trừ điểm " + MONTHUONG + " vì lỗi ngữ pháp (" + (tin ? "Informatics" : "Physics") + " and English are assessed separately)."));
      var td2 = tao("table"), rr = tao("tr"); [(tin ? "Informatics content" : "Physics content") + " – Nội dung " + MONTHUONG, "Use of English – Ngôn ngữ (động viên, không trừ điểm " + MONTHUONG + ")"].forEach(function (d) { rr.appendChild(tao("th", "", d)); }); td2.appendChild(rr);
      var rb = tao("tr"), x1 = tao("td"), x2 = tao("td"); var u1 = tao("ul"), u2 = tao("ul");
      (DG.vatLi || []).forEach(function (t) { var li = tao("li"); li.appendChild(khoi2(t)); u1.appendChild(li); }); (DG.ngonNgu || []).forEach(function (t) { var li = tao("li"); li.appendChild(khoi2(t)); u2.appendChild(li); });
      x1.appendChild(u1); x2.appendChild(u2); rb.appendChild(x1); rb.appendChild(x2); td2.appendChild(rb); main.appendChild(td2);
      if (DG.exit && DG.exit.length) { main.appendChild(h("h4", "Exit ticket (3 min)", "Phiếu ra lớp")); var ol = tao("ol"); DG.exit.forEach(function (t) { var li = tao("li"); li.appendChild(khoi2(t)); ol.appendChild(li); }); main.appendChild(ol); }
    }

    main.appendChild(h("h2", "Appendices", "Phụ lục"));
    main.appendChild(h("h3", "Appendix 1. Slide-by-slide bilingual script", "Kịch bản dạy song ngữ từng slide"));
    S.forEach(function (s, j) { kichBan(s, j, main); });
    if (C.tuVung) { main.appendChild(h("h3", "Appendix 2. Vocabulary handout", "Phiếu từ vựng")); main.appendChild(tao("p", "chu-nho", "Phát đầu bài (5–7 phút), học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó; chiếu suốt tiết; cuối bài kiểm tra nhanh 3–5 từ. Lớp đã quen: che cột Meaning cho học sinh đoán nghĩa." + (C.nguonTu ? " " + C.nguonTu : ""))); phieuTuVung(C, main, false); }
    if (C.phieu) { main.appendChild(h("h3", "Appendix 3. Practice worksheet", "Phiếu bài tập")); phieuBaiTap(C, main, false); }
    if (C.docCongThuc && C.docCongThuc.length) { main.appendChild(h("h3", "Appendix 4. Reading the formulas aloud", "Cách đọc công thức")); main.appendChild(tao("p", "chu-nho", "Đọc kí hiệu trước, rồi đọc lại bằng tên đại lượng để học sinh hiểu ý nghĩa.")); var tf = tao("table"), rf = tao("tr"); ["Formula", "How to read it", "Meaning in words"].forEach(function (d) { rf.appendChild(tao("th", "", d)); }); tf.appendChild(rf); C.docCongThuc.forEach(function (f) { var r = tao("tr"); r.appendChild(tao("td", "", f[0])); var a = tao("td", "en"); chuGiau(f[1], a); a.appendChild(loa(f[1])); r.appendChild(a); var b = tao("td", "en"); chuGiau(f[2] || "", b); if (f[2]) b.appendChild(loa(f[2])); r.appendChild(b); tf.appendChild(r); }); main.appendChild(tf); }
    var tu = {}, lenh = {};
    S.forEach(function (s) { (s.tu || []).forEach(function (t) { var k = t[0].toLowerCase(); if (!tu[k]) tu[k] = t; }); (s.lenh || []).forEach(function (l) { if (!lenh[l[0]]) lenh[l[0]] = l; }); });
    main.appendChild(h("h3", "Appendix 5. Classroom language and glossary of the whole lesson", "Câu lệnh lớp học và từ vựng cả bài"));
    main.appendChild(bangCau(["English", "Tiếng Việt"], Object.keys(lenh).map(function (k) { return lenh[k]; }), true));
    main.appendChild(bangCau(["Từ (word)", "Phiên âm (IPA)", "Nghĩa"], Object.keys(tu).sort().map(function (k) { return tu[k]; }), true));
    if (K.ghiChu) { main.appendChild(tao("h4", "", "Ghi chú")); main.appendChild(sn(K.ghiChu, "p")); }
  }
})();
