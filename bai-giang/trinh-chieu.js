/* Bài giảng trình chiếu song ngữ (Việt – Anh) cho giáo viên dạy bằng tiếng Anh.
   Dữ liệu bài nằm trong window.BAI_GIANG (tệp bai-giang/<ma>.js), xem tin10-bai16.js làm mẫu.
   Phím tắt: ← → (chuyển slide), V / E / B (Việt / English / Song ngữ), N (lời giảng),
   S (đọc slide bằng tiếng Anh), T (đồng hồ), R (gọi số ngẫu nhiên), F (toàn màn hình). */
(function () {
  "use strict";
  var BG = window.BAI_GIANG;
  if (!BG) return;
  // Bài dựng từ PowerPoint gốc: nạp tệp slide trước rồi mới khởi động.
  if (BG.pptx && window.PPTX) {
    var choTai = document.createElement("div");
    choTai.className = "ppt-dang-tai";
    choTai.textContent = "Đang tải bài giảng…";
    document.querySelector(".san").appendChild(choTai);
    window.PPTX.nap(BG.pptx).then(function () { choTai.remove(); khoiDong(); }, function (e) {
      choTai.textContent = "Không tải được bài giảng: " + e.message;
    });
  } else khoiDong();

  function khoiDong() {
  var body = document.body;
  // Chữ to cho học sinh ngồi xa: mặc định bật cho Tin 10 và Tin 11; bài khác bật bằng chuTo: true trong tệp .js của bài.
  if (BG.chuTo != null ? BG.chuTo : /^tin1[01]-/.test(BG.ma)) body.classList.add("chu-to");
  var PP = BG.pptx ? window.PPTX : null;
  var tuDien = {};
  if (BG.dich) Object.keys(BG.dich).forEach(function (k) { tuDien[window.PPTX.chuanChu(k)] = BG.dich[k]; });
  var mayChieu = location.hash === "#may-chieu";
  var KHOA = "bai-giang:" + BG.ma;

  /* ---------- Tiện ích ---------- */
  function tao(the, lop, chu) {
    var e = document.createElement(the);
    if (lop) e.className = lop;
    if (chu != null) e.textContent = chu;
    return e;
  }
  function nut(chu, tieuDe, lop) {
    var b = tao("button", lop || "", chu);
    b.type = "button";
    if (tieuDe) { b.title = tieuDe; b.setAttribute("aria-label", tieuDe); }
    return b;
  }
  function luu(k, v) { try { localStorage.setItem(KHOA + ":" + k, v); } catch (e) { /* bỏ qua */ } }
  function lay(k) { try { return localStorage.getItem(KHOA + ":" + k); } catch (e) { return null; } }

  // Chữ có `mã` và **đậm** -> các nút DOM (không dùng innerHTML).
  function chuGiau(chu, cha) {
    // `mã` → <code>; **chữ đậm** chỉ khi dấu ** đứng sát chữ, không dính chữ số hay chữ cái (để x**2, 2**3 hiện đúng)
    String(chu).split(/(`[^`]+`)/).forEach(function (m, i) {
      if (!m) return;
      if (i % 2) { cha.appendChild(tao("code", "", m.slice(1, -1))); return; }
      var re = /(^|[^\w*])\*\*(?=\S)([^*\n]*?\S)\*\*(?![\w*])/g, cuoi = 0, r;
      while ((r = re.exec(m))) {
        var dau = r.index + r[1].length;
        if (dau > cuoi) themChu(cha, m.slice(cuoi, dau));
        themChu(cha.appendChild(tao("b")), r[2]); cuoi = re.lastIndex;
      }
      if (cuoi < m.length) themChu(cha, m.slice(cuoi));
    });
    return cha;
  }
  // Kí hiệu vectơ viết bằng dấu kết hợp U+20D7 (a⃗, F⃗₁): nhiều phông (Segoe UI, Arial) hiện thành ô vuông,
  // nên tách chữ cái đứng trước thành <span class="vec"> và vẽ mũi tên phía trên bằng CSS.
  // Bài Vật lí: chỉ số viết kiểu F_ms, v_0, a_x (1–3 kí tự sau dấu _) hiện thành chỉ số dưới.
  var CHI_SO = /^vl/.test(BG.ma || "");
  function themChu(cha, s) {
    // không dùng lookbehind (?<=…) vì Safari cũ (iPhone, iPad trước iOS 16.4) báo lỗi cú pháp và cả bài giảng không chạy
    var re = CHI_SO ? /(\S)\u20D7(?:_([A-Za-z0-9]{1,3})(?![A-Za-z0-9_]))?|([A-Za-z0-9\u0370-\u03FF])_([A-Za-z0-9]{1,3})(?![A-Za-z0-9_])/g : /(\S)\u20D7/g, cuoi = 0, r;
    while ((r = re.exec(s))) {
      if (r.index > cuoi) cha.appendChild(document.createTextNode(s.slice(cuoi, r.index)));
      if (r[1] != null) { cha.appendChild(tao("span", "vec", r[1])); if (r[2] != null) cha.appendChild(tao("sub", "", r[2])); }
      else { cha.appendChild(document.createTextNode(r[3])); cha.appendChild(tao("sub", "", r[4])); }
      cuoi = re.lastIndex;
    }
    if (cuoi < s.length) cha.appendChild(document.createTextNode(s.slice(cuoi)));
    return cha;
  }
  // Cặp song ngữ {vi, en} (hoặc chuỗi dùng chung) -> phần tử có .vi và .en
  function cap(t, the) {
    var e = tao(the || "div", "cap");
    if (typeof t === "string") { chuGiau(t, e); return e; }
    e.appendChild(chuGiau(t.en, tao("span", "en")));
    e.appendChild(chuGiau(t.vi, tao("span", "vi")));
    return e;
  }
  function chuEn(t) { return typeof t === "string" ? t : t.en; }
  function boDau(s) { return String(s).replace(/`|\*\*/g, ""); }

  /* ---------- Giọng đọc (speechSynthesis) ---------- */
  var tts = window.speechSynthesis;
  var giong = null, tocDo = parseFloat(lay("toc-do") || "0.9");
  function chonGiong() {
    if (!tts) return;
    var ds = tts.getVoices().filter(function (v) { return /^en[-_]/i.test(v.lang); });
    var ten = lay("giong");
    giong = ds.filter(function (v) { return v.name === ten; })[0] ||
      ds.filter(function (v) { return /natural|online/i.test(v.name) && /en-US/i.test(v.lang); })[0] ||
      ds.filter(function (v) { return /en-US/i.test(v.lang); })[0] || ds[0] || null;
    if (oGiong) {
      oGiong.textContent = "";
      ds.forEach(function (v) {
        var o = tao("option", "", v.name.replace(/^Microsoft /, "").replace(/ - English.*$/, "") + " (" + v.lang + ")");
        o.value = v.name;
        if (giong && v.name === giong.name) o.selected = true;
        oGiong.appendChild(o);
      });
      if (!ds.length) oGiong.appendChild(tao("option", "", "Máy chưa có giọng tiếng Anh"));
    }
  }
  function noi(chu, xong, toc) {
    if (!tts) { alert("Trình duyệt này không đọc được. Thầy/cô dùng Microsoft Edge hoặc Chrome."); return; }
    var u = new SpeechSynthesisUtterance(boDau(chu));
    u.lang = giong ? giong.lang : "en-US";
    if (giong) u.voice = giong;
    u.rate = toc || tocDo;
    if (xong) { u.onend = xong; u.onerror = xong; }
    tts.speak(u);
  }
  function dungDoc() { if (tts) tts.cancel(); boSang(); }
  function docLanLuot(ds, moiCau) {
    // ds: mảng chuỗi tiếng Anh; moiCau(i) được gọi khi bắt đầu câu i
    dungDoc();
    var i = 0;
    (function tiep() {
      if (i >= ds.length) { boSang(); return; }
      if (moiCau) moiCau(i);
      noi(ds[i++], tiep);
    })();
  }
  function boSang() { document.querySelectorAll(".dang-doc").forEach(function (e) { e.classList.remove("dang-doc"); }); }

  /* ---------- Nghe giáo viên nói (SpeechRecognition) ---------- */
  var NhanDang = window.SpeechRecognition || window.webkitSpeechRecognition;
  function chuanHoa(s) { return boDau(s).toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).filter(Boolean); }
  function soSanh(mau, nghe) {
    var a = chuanHoa(mau), b = chuanHoa(nghe), dung = 0, con = b.slice();
    a.forEach(function (w) { var k = con.indexOf(w); if (k >= 0) { dung++; con.splice(k, 1); } });
    return a.length ? Math.round(100 * dung / a.length) : 0;
  }
  // hs: "en" | "vi" = học sinh trả lời câu hỏi (không chấm theo câu mẫu, chỉ so với đáp án gợi ý)
  function luyenNoi(mau, oKq, hs) {
    if (!NhanDang) { oKq.className = "nghe-duoc chua"; oKq.textContent = "Trình duyệt này chưa nghe được giọng nói. Thầy/cô mở trang bằng Chrome hoặc Edge."; return; }
    dungDoc();
    var r = new NhanDang();
    r.lang = hs === "vi" ? "vi-VN" : "en-US"; r.interimResults = false; r.maxAlternatives = 1;
    oKq.className = "nghe-duoc";
    oKq.textContent = hs ? (hs === "vi" ? "🎤 Đang nghe… em trả lời bằng tiếng Việt." : "🎤 Listening… Please answer in English.") : "🎤 Đang nghe… thầy/cô đọc câu tiếng Anh ở trên.";
    r.onresult = function (e) {
      var nghe = e.results[0][0].transcript;
      if (hs) {
        var khop = hs === "en" && mau ? soSanh(mau, nghe) : -1;
        oKq.className = "nghe-duoc " + (khop >= 50 ? "tot" : "");
        oKq.textContent = (hs === "en" ? "Máy nghe được (EN): “" : "Máy nghe được (VI): “") + nghe + "”" +
          (khop >= 0 ? " · giống đáp án gợi ý " + khop + "%" + (khop >= 50 ? " – Great answer!" : "") : "");
        if (khop >= 50) noi("Great answer!");
        return;
      }
      var d = soSanh(mau, nghe);
      oKq.className = "nghe-duoc " + (d >= 80 ? "tot" : "chua");
      oKq.textContent = (d >= 80 ? "Rất tốt! " : "Thử lại nhé. ") + d + "% · Máy nghe được: “" + nghe + "”";
    };
    r.onerror = function (e) {
      oKq.className = "nghe-duoc chua";
      oKq.textContent = e.error === "not-allowed" ? "Thầy/cô cần cho phép trang dùng micro (biểu tượng ổ khóa cạnh địa chỉ trang)." : "Chưa nghe rõ, bấm 🎤 để thử lại.";
    };
    r.start();
  }

  /* ---------- Dựng slide ---------- */
  function dungKhoi(k, cha) {
    if (k.p) cha.appendChild(cap(k.p, "p"));
    if (k.ds) {
      var ul = tao(k.so ? "ol" : "ul");
      k.ds.forEach(function (t) { ul.appendChild(cap(t, "li")); });
      cha.appendChild(ul);
    }
    if (k.bang) {
      var tb = tao("table"), tr = tao("tr");
      k.bang.dau.forEach(function (t) { var th = tao("th"); th.appendChild(cap(t, "div")); tr.appendChild(th); });
      tb.appendChild(tr);
      k.bang.hang.forEach(function (h) {
        var r = tao("tr");
        h.forEach(function (t) { var td = tao("td"); td.appendChild(cap(t, "div")); r.appendChild(td); });
        tb.appendChild(r);
      });
      cha.appendChild(tb);
    }
    if (k.ma != null) {
      if (typeof k.ma === "string" || k.ma.vi === k.ma.en) { var pre = tao("pre"); pre.appendChild(tao("code", "", typeof k.ma === "string" ? k.ma : k.ma.en)); cha.appendChild(pre); }
      else { // mã hai bản: song ngữ và tiếng Anh hiện bản tiếng Anh, chế độ tiếng Việt hiện bản tiếng Việt
        var pe = tao("pre", "en"); pe.appendChild(tao("code", "", k.ma.en)); cha.appendChild(pe);
        var pv = tao("pre", "vi ma-vi"); pv.appendChild(tao("code", "", k.ma.vi)); cha.appendChild(pv);
      }
    }
    if (k.kq != null) cha.appendChild(tao("pre", "kq", k.kq));
    if (k.hinh) {
      var f = tao("figure"), im = tao("img");
      im.src = k.hinh; im.alt = k.alt || ""; im.loading = "lazy";
      if (k.w) { im.width = k.w; im.height = k.h; }
      f.appendChild(im);
      if (k.chu) f.appendChild(cap(k.chu, "figcaption"));
      cha.appendChild(f);
    }
    if (k.thiNghiem) dungThiNghiem(k.thiNghiem, cha);
    if (k.py != null) {
      var py = tao("div", "py");
      if (k.vao) py.setAttribute("data-vao", k.vao);
      if (k.de) py.appendChild(cap(k.de, "div")).classList.add("py__de");
      var ta = tao("textarea", "py__ma");
      ta.value = k.py; ta.rows = Math.min(10, k.py.split("\n").length + 1);
      py.appendChild(ta);
      cha.appendChild(py);
    }
    if (k.ghiNho) {
      var g = tao("div", "ghi-nho");
      g.appendChild(cap({ vi: "Ghi nhớ", en: "Remember" }, "div")).classList.add("nhan");
      var u2 = tao("ul");
      k.ghiNho.forEach(function (t) { u2.appendChild(cap(t, "li")); });
      g.appendChild(u2);
      cha.appendChild(g);
    }
    if (k.hoi) dungHoi(k.hoi, cha);
    if (k.troChoi && window.TRO_CHOI) {
      var id = troChoi.length, g = null;
      troChoi.push(null);
      g = window.TRO_CHOI.dung(k.troChoi, cha, {
        cap: cap,
        noi: function (chu, toc) { dungDoc(); noi(chu, null, toc); },
        lam: function (hd) { g.lam(hd, false); if (kenh) kenh.postMessage({ tc: [id, hd] }); },
        chung: apiChung().chung
      });
      troChoi[id] = g;
    }
    if (k.cot) {
      var c = tao("div", "cot");
      k.cot.forEach(function (ds) { var o = tao("div"); ds.forEach(function (x) { dungKhoi(x, o); }); c.appendChild(o); });
      cha.appendChild(c);
    }
  }
  /* Thí nghiệm mô phỏng / video thí nghiệm thật: chỉ nhúng từ các trang miễn phí trong danh sách (CSP frame-src khớp). */
  var NHUNG_OK = /^https:\/\/(phet\.colorado\.edu|www\.youtube-nocookie\.com|www\.geogebra\.org)\//;
  var MP_TRANG = /^\.\.\/(mo-phong\/[a-z0-9-]+|tin-hoc\/tin1[0-2]-bai\d\d)\.html$/; // mô phỏng hoặc trang tự học Tin của chính Góc Lý Tin (cần frame-src 'self' hoặc default-src 'self' trong CSP của trang bài giảng)
  function dungThiNghiem(t, cha) {
    var video = !!t.yt, o = tao("div", "thi-nghiem" + (video ? " tn-video" : " tn-mo-phong"));
    var dau = tao("div", "tn-dau");
    dau.appendChild(tao("span", "tn-loai", video ? "🎬 Video thí nghiệm · Real experiment" : /thi-nghiem-thuc-te/.test(t.url || "") ? "🔬 Thí nghiệm thật · Real experiment" : /^\.\.\/tin-hoc\//.test(t.url || "") ? "💻 Thực hành chạy mã · Hands-on coding" : "🧪 Mô phỏng · Simulation"));
    dau.appendChild(cap(t.ten, "b"));
    o.appendChild(dau);
    if (t.ds) { var ol = tao("ol", "tn-buoc"); t.ds.forEach(function (x) { ol.appendChild(cap(x, "li")); }); o.appendChild(ol); }
    var nhung = "", mo = "";
    if (video) {
      var id = String(t.yt).replace(/[^A-Za-z0-9_-]/g, ""), q = [];
      if (t.bd) q.push("start=" + (t.bd | 0)); if (t.kt) q.push("end=" + (t.kt | 0)); q.push("rel=0");
      var pd = "en"; try { if (localStorage.getItem("phu-de") === "vi") pd = "vi"; } catch (e) {}
      q.push("cc_load_policy=1", "cc_lang_pref=" + pd, "hl=" + pd); // phụ đề bật sẵn cho video thí nghiệm thật
      nhung = "https://www.youtube-nocookie.com/embed/" + id + "?" + q.join("&");
      mo = "https://www.youtube.com/watch?v=" + id + (t.bd ? "&t=" + (t.bd | 0) + "s" : "");
    } else { mo = t.url; nhung = t.url; }
    var hang = tao("div", "tn-nut");
    if (NHUNG_OK.test(nhung) || MP_TRANG.test(nhung)) {
      var b = nut("▶ Mở ngay trên slide", "Nhúng vào slide (cần mạng)");
      b.addEventListener("click", function () {
        // Slide dài bị chia phần thì hộp thí nghiệm gốc được tách thành các mảnh: gắn khung vào mảnh đang chứa nút
        var hop = b.closest(".thi-nghiem") || o, cu = hop.querySelector("iframe");
        if (cu) { cu.remove(); b.textContent = "▶ Mở ngay trên slide"; return; }
        var f = tao("iframe"); f.src = nhung; f.loading = "lazy"; f.title = boDau(chuEn(t.ten));
        f.setAttribute("allow", "fullscreen; autoplay; encrypted-media; picture-in-picture"); f.setAttribute("allowfullscreen", "");
        f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
        hop.appendChild(f); b.textContent = "✖ Đóng"; if (f.scrollIntoView) f.scrollIntoView({ block: "nearest" });
      });
      hang.appendChild(b);
    }
    if (/^https:\/\//.test(mo) || MP_TRANG.test(mo)) { var a = tao("a", "tn-tab", "↗ Mở tab mới"); a.href = mo; a.target = "_blank"; a.rel = "noopener"; hang.appendChild(a); }
    if (t.nguon) hang.appendChild(tao("span", "tn-nguon", t.nguon + (t.dai ? " · " + t.dai : "")));
    o.appendChild(hang);
    if (t.ghi) o.appendChild(cap(t.ghi, "div")).classList.add("tn-ghi");
    cha.appendChild(o);
  }
  function dungHoi(h, cha) {
    var o = tao("div", "hoi");
    o.appendChild(cap(h.cau, "div")).classList.add("cau");
    var chon = tao("div", "chon"), ph = tao("div", "phan-hoi");
    var giai = h.giai ? cap(h.giai, "div") : null;
    if (giai) { giai.classList.add("giai"); giai.hidden = true; }
    h.chon.forEach(function (t, i) {
      var b = nut("");
      b.appendChild(cap(t, "span"));
      b.addEventListener("click", function () {
        chon.querySelectorAll("button").forEach(function (x) { x.classList.remove("dung", "sai"); });
        var dung = i === h.dung;
        b.classList.add(dung ? "dung" : "sai");
        ph.className = "phan-hoi " + (dung ? "dung" : "sai");
        ph.textContent = "";
        ph.appendChild(cap(dung ? { en: "Correct! Well done.", vi: "Đúng rồi! Giỏi lắm." } : { en: "Not quite. Try again!", vi: "Chưa đúng. Thử lại nhé!" }, "span"));
        if (giai && dung) giai.hidden = false;
      });
      chon.appendChild(b);
    });
    o.appendChild(chon); o.appendChild(ph);
    if (giai) o.appendChild(giai);
    cha.appendChild(o);
  }

  // Trò chơi (tro-choi.js): mỗi trò là một mục trong troChoi; thao tác được gửi sang cửa sổ máy chiếu.
  var troChoi = [];
  function apiChung() {
    return {
      cap: cap,
      noi: function (chu, toc) { dungDoc(); noi(chu, null, toc); },
      chung: function (hd) { window.TRO_CHOI.lamChung(hd); if (kenh) kenh.postMessage({ tcChung: hd }); }
    };
  }

  var san = document.querySelector(".san");
  var slides = BG.slides.map(function (s, i) {
    if (s.ppt) {
      var p = tao("section", "slide ppt");
      p.setAttribute("aria-label", "Slide " + (i + 1));
      p.appendChild(tao("div", "ppt-khung"));
      san.appendChild(p);
      return p;
    }
    var e = tao("section", "slide" + (s.bia ? " bia" : ""));
    e.setAttribute("aria-label", "Slide " + (i + 1));
    if (s.them) e.appendChild(tao("span", "nhan-them", "➕ Phần thêm · Extra"));
    if (s.phut) e.appendChild(tao("span", "phut", "⏱ " + s.phut + "'"));
    if (s.hd) e.appendChild(cap(s.hd, "div")).classList.add("hd");
    if (s.tieu) e.appendChild(cap(s.tieu, "h2"));
    e._dau = e.children.length; /* phần đầu slide (nhãn, tiêu đề) lặp lại ở mọi trang con khi chia slide dài */
    (s.khoi || []).forEach(function (k) { dungKhoi(k, e); });
    san.appendChild(e);
    return e;
  });

  /* ---------- Thanh công cụ ---------- */
  var thanh = document.querySelector(".thanh");
  var ten = tao("span", "ten", BG.tieuDe.en + " · " + BG.tieuDe.vi);
  thanh.appendChild(ten);
  var oDs = tao("select");
  oDs.setAttribute("aria-label", "Chọn slide");
  BG.slides.forEach(function (s, i) {
    var o = tao("option", "", (i + 1) + ". " + (s.them ? "➕ " : "") + boDau(s.tieu ? (s.tieu.vi && s.ppt ? s.tieu.vi + " · " + s.tieu.en : s.tieu.en || s.tieu) : "Slide"));
    o.value = i; oDs.appendChild(o);
  });
  thanh.appendChild(oDs);
  var nhomNg = tao("span", "nhom-nut");
  var nutNg = { vi: nut("VI", "Tiếng Việt (phím V)"), en: nut("EN", "English (phím E)"), song: nut("EN+VI", "Song ngữ: tiếng Anh ở trên, tiếng Việt giải nghĩa ở dưới (phím B)"), che: nut("EN 🙈", "Che tiếng Việt: học sinh đọc tiếng Anh trước, bấm vào dòng mờ để hiện nghĩa (phím H) · Hide Vietnamese until clicked") };
  Object.keys(nutNg).forEach(function (k) { nhomNg.appendChild(nutNg[k]); nutNg[k].addEventListener("click", function () { datNgu(k); }); });
  thanh.appendChild(nhomNg);
  var nutDoc = nut("🔊 Đọc slide", "Máy đọc slide bằng tiếng Anh (phím S)");
  var nutDung = nut("⏹", "Dừng đọc");
  var oToc = tao("select");
  oToc.setAttribute("aria-label", "Tốc độ đọc");
  [["0.7", "Chậm"], ["0.9", "Vừa"], ["1", "Bình thường"]].forEach(function (x) {
    var o = tao("option", "", x[1]); o.value = x[0]; if (parseFloat(x[0]) === tocDo) o.selected = true; oToc.appendChild(o);
  });
  var oGiong = tao("select");
  oGiong.setAttribute("aria-label", "Giọng đọc tiếng Anh");
  var nutGiang = nut("🧑‍🏫 Lời giảng", "Bật/tắt lời giảng mẫu cho giáo viên (phím N)");
  var nutGio = nut("⏱", "Đồng hồ đếm ngược (phím T)");
  var nutGoi = nut("🎲", "Gọi số thứ tự ngẫu nhiên (phím R)");
  var nutChieu = nut("🖥 Máy chiếu", "Mở cửa sổ riêng để kéo sang máy chiếu; laptop vẫn xem lời giảng");
  var nutToan = nut("⛶", "Toàn màn hình (phím F)");
  [nutDoc, nutDung, oToc, oGiong, nutGiang, nutGio, nutGoi, nutChieu, nutToan].forEach(function (x) { thanh.appendChild(x); });

  // Mở nhanh các mục kế bên: trò chơi trong bài (nhảy tới slide trò chơi kế tiếp), tóm tắt bài, đề trắc nghiệm (tab mới).
  var soTro = [];
  BG.slides.forEach(function (s, i) { if (s.troChoi || (s.khoi || []).some(function (k) { return k && k.troChoi; })) soTro.push(i); });
  if (soTro.length) {
    var nutTro = nut("🎮 Trò chơi", "Nhảy tới trò chơi tiếp theo trong bài (" + soTro.length + " trò chơi)");
    thanh.appendChild(nutTro);
    nutTro.addEventListener("click", function () {
      var k = soTro.filter(function (i) { return i > hienTai; })[0];
      den(k === undefined ? soTro[0] : k);
    });
  }
  var mLop = /^tin(\d+)-bai\d+$/.exec(BG.ma || "");
  var mVl = /^vl(\d+)-(?:bai\d+|cd\d+-moi)$/.exec(BG.ma || "");
  if (mVl && !mayChieu) { /* Vật lí: Tóm tắt là trang bài học #/bai/<slug>, ghi trong BG.tomTat */
    [/^\.\.\/#\/bai\/[a-z0-9-]+$/.test(BG.tomTat || "") ? ["📄 Tóm tắt", BG.tomTat, "Tóm tắt bài học (tab mới)"] : null,
     ["📝 Trắc nghiệm", "../#/vat-ly/" + mVl[1], "Đề trắc nghiệm, trò chơi Leo tháp của các bài (tab mới)"],
     BG.khbd ? ["📘 Kế hoạch bài dạy", "ke-hoach.html?b=" + BG.ma, "Kế hoạch bài dạy song ngữ chi tiết cho giáo viên: in được, tải Word (tab mới)"] : null].forEach(function (x) {
      if (!x) return;
      var a = tao("a", "lien-ket", x[0]);
      a.href = x[1]; a.target = "_blank"; a.rel = "noopener"; a.title = x[2];
      thanh.appendChild(a);
    });
  }
  if (mLop && !mayChieu) {
    [["📄 Tóm tắt", "../tin-hoc/" + BG.ma + ".html", "Tóm tắt bài học và chạy thử Python (tab mới)"],
     ["📝 Trắc nghiệm", "../#/tin-hoc/" + mLop[1], "Đề trắc nghiệm, trò chơi Leo tháp của các bài (tab mới)"],
     BG.khbd ? ["📘 Kế hoạch bài dạy", "ke-hoach.html?b=" + BG.ma, "Kế hoạch bài dạy song ngữ chi tiết cho giáo viên: in được, tải Word (tab mới)"] : null].forEach(function (x) {
      if (!x) return;
      var a = tao("a", "lien-ket", x[0]);
      a.href = x[1]; a.target = "_blank"; a.rel = "noopener"; a.title = x[2];
      thanh.appendChild(a);
    });
  }

  oToc.addEventListener("change", function () { tocDo = parseFloat(oToc.value); luu("toc-do", oToc.value); });
  oGiong.addEventListener("change", function () { luu("giong", oGiong.value); chonGiong(); noi("Hello class. Good morning, everyone!"); });
  if (tts) { chonGiong(); tts.onvoiceschanged = chonGiong; }
  nutDoc.addEventListener("click", docSlide);
  nutDung.addEventListener("click", dungDoc);
  nutGiang.addEventListener("click", function () { batGiang(!body.classList.contains("mo-giang")); });
  nutToan.addEventListener("click", toanManHinh);
  nutChieu.addEventListener("click", function () {
    window.open(location.pathname + location.search + "#may-chieu", "may-chieu-" + BG.ma, "width=1280,height=760");
    batGiang(true);
  });
  oDs.addEventListener("change", function () { den(parseInt(oDs.value, 10)); });

  /* ---------- Bảng lời giảng ---------- */
  var giang = document.querySelector(".giang");
  function dungGiang(s) {
    giang.textContent = "";
    if (s.giang && s.giang.length) {
      giang.appendChild(tao("h3", "", "Lời giảng mẫu · Teacher talk"));
      var cacCau = [];
      var docHet = nut("▶ Đọc hết lời giảng", "Máy đọc lần lượt từng câu");
      giang.appendChild(docHet);
      s.giang.forEach(function (c) {
        var o = tao("div", "cau-giang");
        o.appendChild(chuGiau(c[0], tao("div", "en")));
        o.appendChild(chuGiau(c[1], tao("span", "vi")));
        var hang = tao("div", "nut"), kq = tao("div", "nghe-duoc");
        var b1 = nut("🔊 Nghe", "Nghe câu này"), b2 = nut("🐢 Chậm", "Nghe chậm"), b3 = nut("🎤 Nói thử", "Đọc to, máy chấm độ khớp");
        b1.addEventListener("click", function () { dungDoc(); o.classList.add("dang-doc"); noi(c[0], boSang); });
        b2.addEventListener("click", function () { dungDoc(); o.classList.add("dang-doc"); noi(c[0], boSang, 0.6); });
        b3.addEventListener("click", function () { luyenNoi(c[0], kq); });
        hang.appendChild(b1); hang.appendChild(b2); hang.appendChild(b3);
        o.appendChild(hang); o.appendChild(kq);
        giang.appendChild(o);
        cacCau.push(o);
      });
      docHet.addEventListener("click", function () {
        docLanLuot(s.giang.map(function (c) { return c[0]; }), function (i) {
          boSang(); cacCau[i].classList.add("dang-doc"); cacCau[i].scrollIntoView({ block: "nearest" });
        });
      });
    }
    if (s.hoiGV && s.hoiGV.length) {
      giang.appendChild(tao("h3", "", "Câu hỏi cho học sinh · Questions"));
      s.hoiGV.forEach(function (c, k) {
        var o = tao("div", "hoi-gv");
        o.appendChild(chuGiau(c[0], tao("div", "en")));
        o.appendChild(chuGiau(c[1], tao("span", "vi")));
        if (c[2]) o.appendChild(chuGiau("Gợi ý trả lời: " + c[2], tao("span", "goi-y")));
        var hang = tao("div", "nut"), kq = tao("div", "nghe-duoc");
        var b1 = nut("🔊 Nghe", "Nghe câu hỏi"), b2 = nut("🎤 Nói thử", "Đọc to, máy chấm độ khớp"), b3 = nut("📣 Chiếu lên", "Hiện câu hỏi to trên màn hình chiếu");
        b1.addEventListener("click", function () { dungDoc(); noi(c[0]); });
        b2.addEventListener("click", function () { luyenNoi(c[0], kq); });
        b3.addEventListener("click", function () { chieuCau(hienTai, k); });
        hang.appendChild(b1); hang.appendChild(b2); hang.appendChild(b3);
        o.appendChild(hang); o.appendChild(kq);
        giang.appendChild(o);
      });
    }
    if (s.lenh && s.lenh.length) {
      giang.appendChild(tao("h3", "", "Câu lệnh lớp học · Classroom language"));
      s.lenh.forEach(function (c) {
        var o = tao("div", "lenh"), b = nut("🔊", "Nghe");
        b.addEventListener("click", function () { dungDoc(); noi(c[0]); });
        o.appendChild(b);
        var t = tao("div");
        t.appendChild(chuGiau(c[0], tao("span", "en")));
        t.appendChild(document.createTextNode(" — "));
        t.appendChild(chuGiau(c[1], tao("span", "vi")));
        o.appendChild(t);
        giang.appendChild(o);
      });
    }
    if (s.tu && s.tu.length) {
      giang.appendChild(tao("h3", "", "Thuật ngữ · Key words"));
      s.tu.forEach(function (c) {
        var o = tao("div", "tu"), b = nut("🔊", "Nghe phát âm");
        b.addEventListener("click", function () { dungDoc(); noi(c[0], null, 0.8); });
        o.appendChild(b);
        var d = tao("div");
        d.appendChild(tao("span", "en", c[0]));
        if (c[1]) d.appendChild(tao("span", "ipa", c[1]));
        o.appendChild(d);
        o.appendChild(tao("span", "vi", c[2]));
        giang.appendChild(o);
      });
    }
    if (s.meo) {
      giang.appendChild(tao("h3", "", "Gợi ý dạy học"));
      giang.appendChild(chuGiau(s.meo, tao("div", "meo")));
    }
    if (!giang.childNodes.length) giang.appendChild(tao("div", "meo", "Slide này không có lời giảng mẫu."));
    giang.scrollTop = 0;
  }
  function batGiang(bat) {
    body.classList.toggle("mo-giang", bat);
    nutGiang.classList.toggle("bat", bat);
    luu("giang", bat ? "1" : "0");
  }

  /* ---------- Chuyển slide, ngôn ngữ, đồng bộ hai cửa sổ ---------- */
  var hienTai = 0, ngu = lay("ngu") || "song", dk = null, cauDangChieu = null;
  var kenh = "BroadcastChannel" in window ? new BroadcastChannel(KHOA) : null;
  function gui() { if (kenh) kenh.postMessage({ s: hienTai, b: dk ? dk.buoc : 0, t: slides[hienTai]._trang || 0, r: slides[hienTai]._mo || 0, ngu: ngu, cau: cauDangChieu }); }
  if (kenh) kenh.onmessage = function (e) {
    var d = e.data || {};
    if (d.hoi) {
      gui();
      if (window.TRO_CHOI && troChoi.length) kenh.postMessage({ tcDiem: window.TRO_CHOI.diem(), tcDat: troChoi.map(function (g) { return g ? g.trangThai() : null; }) });
      return;
    }
    if (typeof d.ngu === "string" && d.ngu !== ngu) datNgu(d.ngu, true);
    if (typeof d.s === "number" && d.s !== hienTai) den(d.s, true, d.b);
    if (typeof d.t === "number" && slides[hienTai]._soTrang > 1 && d.t !== slides[hienTai]._trang) { hienTrang(slides[hienTai], d.t); datMo(slides[hienTai], typeof d.r === "number" ? d.r : 0); capNhatSo(); }
    else if (dk && typeof d.b === "number" && d.b !== dk.buoc) {
      if (d.b === dk.buoc + 1) dk.tien(); else dk.denBuoc(d.b);
    }
    if (typeof d.r === "number" && slides[hienTai]._tp && d.r !== slides[hienTai]._mo) { datMo(slides[hienTai], d.r); capNhatSo(); }
    if ("cau" in d) chieuCau(d.cau ? d.cau[0] : null, d.cau ? d.cau[1] : null, true, d.cau ? d.cau[2] : false);
    if (d.tc && troChoi[d.tc[0]]) troChoi[d.tc[0]].lam(d.tc[1], true);
    if (d.tcChung && window.TRO_CHOI) window.TRO_CHOI.lamChung(d.tcChung);
    if (d.tcDat && window.TRO_CHOI) {
      window.TRO_CHOI.lamChung(["dat", d.tcDiem]);
      d.tcDat.forEach(function (x, i) { if (x && troChoi[i]) troChoi[i].lam(["dat", x], true); });
    }
  };
  /* ---------- Hiện từng phần theo cú bấm ----------
     Bật cho cả bài bằng BG.hienTungPhan = true; từng slide có thể ghi hien: "tung" (hiện từng ý) hoặc "ca" (hiện cả slide).
     Mặc định khi đã bật: hiện cả với bìa, Mục tiêu, Từ vựng, Năng lực số, Cảm ơn, slide chỉ có một bảng, slide có trò chơi
     hoặc thí nghiệm/mô phỏng, slide chỉ có một ý; các slide khác hiện từng ý: mỗi đoạn, bảng, khối mã, câu hỏi là một ý,
     mỗi dòng của danh sách và của khung Ghi nhớ là một ý. Bấm tới hiện thêm một ý, hết ý mới sang slide sau; bấm lùi ẩn ý vừa hiện. */
  function coTungPhan(i) {
    var s = BG.slides[i] || {};
    if (s.hien === "tung") return true;
    if (s.hien === "ca" || !BG.hienTungPhan || s.ppt || s.bia || !s.khoi || !s.khoi.length) return false;
    if (/^(Mục tiêu|Từ vựng|Năng lực số)/.test((s.hd && s.hd.vi) || "")) return false;
    if (s.khoi.some(function (k) { return k.troChoi || k.thiNghiem; })) return false;
    if (s.khoi.length === 1 && (s.khoi[0].bang || s.khoi[0].p || s.khoi[0].ma)) return false;
    return true;
  }
  function donVi(e) { // mỗi ý là một nhóm phần tử (khối mã hai thứ tiếng tính là một ý)
    var ra = [];
    function xet(c) {
      if (c.classList.contains("an-trang")) return;
      if (c.classList.contains("ma-vi") && ra.length) { ra[ra.length - 1].push(c); return; }
      if (/^(UL|OL)$/.test(c.tagName)) Array.prototype.forEach.call(c.children, function (li) { ra.push([li]); });
      else if (c.classList.contains("ghi-nho") && c.querySelector("ul")) Array.prototype.forEach.call(c.querySelector("ul").children, function (li) { ra.push([li]); });
      // Hai cột (hoặc một cột đã tách khi chia phần): hiện lần lượt từng ý trong cột, không hiện cả cột một lần
      else if (c.classList.contains("cot")) Array.prototype.forEach.call(c.children, function (o) { Array.prototype.forEach.call(o.children, xet); });
      else if (c.classList.contains("cot-don")) Array.prototype.forEach.call(c.children, xet);
      else ra.push([c]);
    }
    thanCon(e).forEach(xet);
    return ra;
  }
  function datMo(e, n) {
    if (!e || !e._tp) return;
    var u = donVi(e); n = Math.max(0, Math.min(u.length, n));
    e.querySelectorAll(".an-buoc").forEach(function (x) { x.classList.remove("an-buoc"); });
    u.forEach(function (nhom, j) { nhom.forEach(function (x) { x.classList.add("buoc"); if (j >= n) x.classList.add("an-buoc"); }); });
    e._mo = n; e._soMo = u.length;
  }
  function capNhatSo() {
    var e0 = slides[hienTai], phu = dk && dk.soBuoc ? " · bước " + dk.buoc + "/" + dk.soBuoc : e0._soTrang > 1 ? " · phần " + (e0._trang + 1) + "/" + e0._soTrang : "";
    if (e0._tp && e0._soMo) phu += " · ý " + e0._mo + "/" + e0._soMo;
    document.querySelector(".duoi .so").textContent = (hienTai + 1) + " / " + slides.length + phu;
  }
  // buoc: số bước hiệu ứng cần hiện sẵn (true = hiện hết, dùng khi lùi về slide trước)
  function den(i, khongGui, buoc) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    slides[hienTai].classList.remove("hien");
    if (dk) { dk.huy(); dk = null; }
    if (cauDangChieu) chieuCau(null, null, true);
    hienTai = i;
    slides[i].classList.add("hien");
    var s = BG.slides[i];
    if (s.ppt && PP) {
      var khung = slides[i].querySelector(".ppt-khung");
      dk = PP.trinhChieu(s.ppt - 1, khung, { tuDien: tuDien, chuyen: chuyenTuLienKet, hetBuoc: buoc === true });
      if (typeof buoc === "number" && buoc > 0) dk.denBuoc(buoc);
    }
    oDs.value = i;
    capNhatSo();
    document.querySelector(".duoi .tien-do i").style.width = (100 * (i + 1) / slides.length) + "%";
    dungDoc();
    dungGiang(s);
    if (!s.ppt) {
      vuaSlide(slides[i]); if (buoc === true && slides[i]._soTrang > 1) hienTrang(slides[i], slides[i]._soTrang - 1);
      slides[i]._tp = coTungPhan(i); if (slides[i]._tp) datMo(slides[i], buoc === true ? 1e9 : 0);
      capNhatSo();
    }
    san.scrollTop = 0;
    if (!mayChieu) luu("slide", String(i));
    if (!khongGui) gui();
  }
  // Chữ to: slide thường quá cao so với khung 16:9 thì thu nhỏ tiếng Việt, rồi thu cả slide
  // nhưng tiếng Anh không dưới 26 pt (28 × 0,93); còn tràn thì đánh dấu .tran (cần chia slide).
  function caoNoiDung(e) { var m = e.style.minHeight; e.style.minHeight = "0"; var h = e.scrollHeight; e.style.minHeight = m; return h; }
  function vuaSlide(e) {
    if (!body.classList.contains("chu-to") || !e || e.classList.contains("bia")) return false;
    boTrang(e);
    // Ảnh "lazy" nằm ở phần đang ẩn sẽ không tải, đo ra cao 0 nên chia sai: tải ngay ảnh của slide đang chiếu (tải xong sẽ đo lại).
    Array.prototype.forEach.call(e.querySelectorAll("img[loading=lazy]"), function (im) { im.loading = "eager"; });
    e.classList.remove("vi-nho", "tran", "gon", "gon2", "gon3", "gon4", "py-ngang"); e.style.removeProperty("--thu"); e.style.removeProperty("--anh"); e.style.removeProperty("--tc"); e.style.removeProperty("--ma");
    var gioi = e.clientWidth * 9 / 16 + 2, thu = 1;
    if (caoNoiDung(e) <= gioi) return false;
    e.classList.add("vi-nho");
    while (caoNoiDung(e) > gioi && thu > 0.93) { thu = Math.max(0.93, thu - 0.01); e.style.setProperty("--thu", thu); }
    if (caoNoiDung(e) <= gioi) return false;
    // Có hình: thu hình (không thu chữ) xuống tới 24vh trước khi chia
    if (e.querySelector("figure img")) {
      for (var a = 42; a >= 24 && caoNoiDung(e) > gioi; a -= 3) e.style.setProperty("--anh", a + "vh");
      if (caoNoiDung(e) <= gioi) return false;
      e.style.removeProperty("--anh");
    }
    // Vẫn dài: giữ chữ 28 pt, chia nội dung thành các phần (trang con) vừa khung; phím → / ← lật từng phần.
    e.style.removeProperty("--thu");
    if (e.querySelector(".tro-choi")) { // trò chơi giữ nguyên một trang: gọn bảng điểm, thu ô chữ/thẻ (không thu lời dẫn)
      e.style.setProperty("--thu", 0.93); e.classList.add("gon");
      for (var tc = 0.95; tc >= 0.6 && caoNoiDung(e) > gioi; tc -= 0.05) e.style.setProperty("--tc", tc.toFixed(2));
      if (caoNoiDung(e) <= gioi) return false;
      e.classList.add("gon2"); // còn cao: thẻ ghép xếp 2 cột mỗi bên
      for (tc = 1; tc >= 0.6 && caoNoiDung(e) > gioi; tc -= 0.05) e.style.setProperty("--tc", tc.toFixed(2));
      if (caoNoiDung(e) <= gioi + 10) return false;
      e.classList.add("gon3"); // vẫn cao: cho thẻ, ô chữ nhỏ thêm một chút (vẫn đọc được trên máy chiếu)
      for (tc = 0.8; tc >= 0.5 && caoNoiDung(e) > gioi + 10; tc -= 0.05) e.style.setProperty("--tc", tc.toFixed(2));
      if (caoNoiDung(e) <= gioi + 10) return false;
      e.classList.add("gon4"); // còn cao: thu lời dẫn trò chơi (đoạn mở đầu, câu hướng dẫn, ô từ khóa) còn 84%
      for (tc = 0.8; tc >= 0.5 && caoNoiDung(e) > gioi + 10; tc -= 0.05) e.style.setProperty("--tc", tc.toFixed(2));
      if (caoNoiDung(e) <= gioi + 10) return false;
      e.classList.add("tran"); return true;
    }
    if (chiaTrang(e, gioi)) return false;
    // Còn khối không tách được mà quá cao (đoạn mã dài, hình to): thu mã lệnh và hình, chữ tiếng Anh không dưới 26 pt, rồi chia lại
    var buoc = [[0.85, 34, 1], [0.75, 28, 0.93], [0.65, 22, 0.93]];
    for (var b = 0; b < buoc.length; b++) {
      boTrang(e);
      e.style.setProperty("--ma", buoc[b][0]); e.style.setProperty("--anh", buoc[b][1] + "vh");
      if (buoc[b][2] < 1) e.style.setProperty("--thu", buoc[b][2]);
      if (b > 0) e.classList.add("py-ngang"); // ô chạy Python: mã bên trái, dữ liệu vào + nút bên phải
      if (caoNoiDung(e) <= gioi) return false;
      if (chiaTrang(e, gioi)) { if (e._soTrang > 1 && e.querySelector("figure img")) phongAnh(e, gioi, buoc[b][1]); return false; }
    }
    e.classList.add("tran"); return true;
  }
  // Đã chia phần nhưng hình bị thu nhỏ theo bước chung: thử phóng hình lại to nhất mà mọi phần vẫn vừa khung (chữ trong hình đọc được trên máy chiếu)
  function phongAnh(e, gioi, a0) {
    for (var a = 46; a > a0; a -= 4) { boTrang(e); e.style.setProperty("--anh", a + "vh"); if (chiaTrang(e, gioi)) return; }
    boTrang(e); e.style.setProperty("--anh", a0 + "vh"); chiaTrang(e, gioi);
  }
  // ---- Chia slide dài thành phần (trang con). Số slide không đổi nên KHBD giữ nguyên số slide. ----
  function thanCon(e) { return Array.prototype.slice.call(e.children, e._dau || 0); }
  function caoKhoi(c) {
    var cs = getComputedStyle(c), r = c.getBoundingClientRect();
    return r.height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0);
  }
  function boTrang(e) {
    thanCon(e).forEach(function (c) { c.classList.remove("an-trang"); });
    if (e._goc) { // ghép lại khối đã tách: trả từng phần tử gốc về chỗ cũ (giữ nguyên nút bấm, sự kiện)
      e._goc.slice().reverse().forEach(function (g) {
        g.manh[0].parentNode.insertBefore(g.goc, g.manh[0]);
        g.tra.forEach(function (t) { t.con.forEach(function (n) { n.classList.remove("cot-don"); t.cha.appendChild(n); }); });
        g.manh.forEach(function (m) { if (!g.tra.some(function (t) { return t.con.indexOf(m) >= 0; })) m.remove(); });
      });
      e._goc = null;
    }
    e._soTrang = 0; e._trang = 0;
  }
  function laDs(c) { return /^(UL|OL)$/.test(c.tagName); }
  function bangTrong(c) { return c.tagName === "TABLE" ? c : (c.children.length === 1 && c.firstElementChild.tagName === "TABLE" ? c.firstElementChild : null); }
  function caoMuc(h) { var cs = getComputedStyle(h); return h.getBoundingClientRect().height + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0); }
  function chiaNhom(hang, coDinh, cho) {
    var nhom = [[]], cao = coDinh;
    hang.forEach(function (h) {
      var hh = caoMuc(h);
      if (nhom[nhom.length - 1].length && cao + hh > cho) { nhom.push([]); cao = coDinh; }
      nhom[nhom.length - 1].push(h); cao += hh;
    });
    return nhom;
  }
  // Tách một khối cao hơn khung thành các mảnh cao không quá cho. Phần tử gốc được chuyển (không sao chép)
  // sang các mảnh để nút bấm, trò chơi vẫn chạy. Khối có thể là: bảng (lặp lại hàng tiêu đề), danh sách,
  // hộp chứa một bảng/danh sách (nhãn đầu hộp lặp lại ở mỗi mảnh), hoặc hộp nhiều đoạn (chia theo đoạn).
  function tachKhoi(e, c, cho) {
    var con = Array.prototype.slice.call(c.children);
    if (c.classList.contains("cot") && con.length > 1) { // hai cột quá cao: xếp từng cột thành khối riêng (rồi chia tiếp)
      // cột chỉ có một hộp (vd. một hộp thí nghiệm/mô phỏng): đưa thẳng hộp ra để chia tiếp được theo các bước bên trong
      var manhCot = [], traMot = [];
      con.forEach(function (x) {
        var mot = x.children.length === 1 && x.firstElementChild.tagName === "DIV" ? x.firstElementChild : null;
        if (mot) { traMot.push({ cha: x, con: [mot] }); c.parentNode.insertBefore(mot, c); manhCot.push(mot); }
        else { x.classList.add("cot-don"); c.parentNode.insertBefore(x, c); manhCot.push(x); }
      });
      c.remove();
      (e._goc = e._goc || []).push({ goc: c, manh: manhCot, tra: traMot.concat([{ cha: c, con: con }]) });
      return manhCot;
    }
    var T = (bangTrong(c) || laDs(c)) ? c : null, truoc = [], sau = [];
    if (!T) {
      var ung = con.filter(function (x) { return bangTrong(x) || laDs(x); });
      // Chỉ coi là "nhãn đầu hộp lặp lại" khi phần còn lại nhẹ (chữ, nhãn); có hình, mã, ô Python, câu hỏi thì chia theo từng khối, không lặp hình ở mỗi phần
      var nang = ung.length === 1 && con.some(function (x) { return x !== ung[0] && (/^(FIGURE|PRE)$/.test(x.tagName) || /\b(py|thi-nghiem|hoi|tro-choi|ghi-nho)\b/.test(x.className)); });
      // phần đi kèm cao (quá 1/3 khung) cũng không lặp lại ở mỗi mảnh
      if (ung.length === 1 && !nang) nang = con.reduce(function (t, x) { return x === ung[0] ? t : t + caoMuc(x); }, 0) > cho / 3;
      if (ung.length === 1 && !nang) { T = ung[0]; var i = con.indexOf(T); truoc = con.slice(0, i); sau = con.slice(i + 1); }
    }
    var bang = T && bangTrong(T), hang, dau = null, tb = null, cha;
    if (bang) {
      tb = bang.tBodies[0] || bang; // bảng dựng bằng DOM có thể không có tbody
      hang = Array.prototype.filter.call(tb.rows, function (r) { return r.parentNode === tb; });
      if (!bang.tHead && hang.length > 1 && hang[0].querySelector("th")) { dau = hang[0]; hang = hang.slice(1); }
      cha = tb;
    } else if (T) { hang = Array.prototype.slice.call(T.children); cha = T; }
    else {
      if (con.length === 1 && con[0].tagName === "DIV" && c.parentNode === e) {
        // hộp bọc đúng một hộp con (vd. mảnh cột chứa một hộp thí nghiệm): bỏ lớp bọc rồi chia hộp con
        var mot = con[0]; e.insertBefore(mot, c); c.remove(); mot.classList.remove("cot-don");
        (e._goc = e._goc || []).push({ goc: c, manh: [mot], tra: [{ cha: c, con: [mot] }] });
        return tachKhoi(e, mot, cho);
      }
      if (con.length < 2) return [c]; hang = con; cha = c;
    }
    if (hang.length < 2) return [c];
    var tong = hang.reduce(function (t, h) { return t + caoMuc(h); }, 0);
    // phần sau danh sách (nút, nguồn) chỉ nằm ở mảnh cuối: không tính vào các mảnh trước
    var caoSau = sau.reduce(function (t, h) { return t + caoMuc(h); }, 0), coDinh = caoKhoi(c) - tong;
    var nhom = chiaNhom(hang, coDinh - caoSau, cho), cuoiN = nhom[nhom.length - 1];
    if (cuoiN.length > 1 && coDinh + cuoiN.reduce(function (t, h) { return t + caoMuc(h); }, 0) > cho) nhom.push([cuoiN.pop()]);
    if (nhom.length < 2) return [c];
    var dem = 0, cuoi = nhom.length - 1, manh = nhom.map(function (n, k) {
      var v = c.cloneNode(false); v.removeAttribute("id");
      if (T && T !== c) {
        truoc.forEach(function (x) { v.appendChild(x.cloneNode(true)); });
        var t2 = T.cloneNode(false); t2.removeAttribute("id"); v.appendChild(t2);
        var dichT = t2;
      } else var dichT = v;
      if (bang) {
        var b2 = bang === T ? dichT : (function () { var b = bang.cloneNode(false); dichT.appendChild(b); return b; })();
        if (bang.caption) b2.appendChild(bang.caption.cloneNode(true));
        if (bang.tHead) b2.appendChild(bang.tHead.cloneNode(true));
        var tb2 = document.createElement("tbody");
        if (dau) tb2.appendChild(dau.cloneNode(true));
        n.forEach(function (h) { tb2.appendChild(h); });
        b2.appendChild(tb2);
      } else {
        if (T && T.tagName === "OL") dichT.start = (T.start || 1) + dem;
        n.forEach(function (h) { dichT.appendChild(h); });
      }
      if (k === cuoi) sau.forEach(function (x) { v.appendChild(x); });
      dem += n.length;
      return v;
    });
    var tra = [{ cha: cha, con: hang }]; if (sau.length) tra.push({ cha: c, con: sau });
    manh.forEach(function (m) { c.parentNode.insertBefore(m, c); });
    c.remove();
    (e._goc = e._goc || []).push({ goc: c, manh: manh, tra: tra });
    return manh;
  }
  function chiaTrang(e, gioi) {
    var con = thanCon(e); if (!con.length) return false;
    var cs = getComputedStyle(e), duoi = parseFloat(cs.paddingBottom) || 0;
    var dau = con[0].getBoundingClientRect().top - (parseFloat(getComputedStyle(con[0]).marginTop) || 0) - e.getBoundingClientRect().top;
    var cho = (gioi - dau - duoi) * 0.97;
    if (cho < 80) { e._dbg = "cho" + Math.round(cho); return false; }
    var khoi = [];
    function tach(c, sau) { // tách khối quá cao, rồi tách tiếp mảnh vẫn quá cao (tối đa 3 lớp)
      if (sau > 2 || caoKhoi(c) <= cho) return [c];
      var m = tachKhoi(e, c, cho); if (m.length < 2) return m;
      return m.reduce(function (t, x) { return t.concat(tach(x, sau + 1)); }, []);
    }
    con.forEach(function (c) { khoi = khoi.concat(tach(c, 0)); });
    var trang = 0, cao = 0, ds = [];
    khoi.forEach(function (c) {
      var h = caoKhoi(c); ds.push(Math.round(h));
      if (cao > 0 && cao + h > cho) { trang++; cao = 0; }
      c._phan = trang; cao += h;
    });
    e._soTrang = trang + 1;
    var vua = true;
    for (var k = 0; k < e._soTrang; k++) { hienTrang(e, k); if (caoNoiDung(e) > gioi + 10) vua = false; } // dư vài px chỉ lấn vào lề dưới của slide, vẫn coi là vừa
    hienTrang(e, 0);
    e._dbg = "g" + Math.round(gioi) + " d" + Math.round(dau) + " c" + Math.round(cho) + " n" + khoi.length + " h" + ds.join("/") + " s" + caoNoiDung(e);
    return vua;
  }
  function hienTrang(e, k) {
    if (!e._soTrang) return;
    e._trang = Math.max(0, Math.min(e._soTrang - 1, k));
    thanCon(e).forEach(function (c) { c.classList.toggle("an-trang", c._phan !== e._trang); });
    if (e === slides[hienTai]) { san.scrollTop = 0; capNhatSo(); }
  }
  function vuaLai() { var e = slides[hienTai]; if (e && !BG.slides[hienTai].ppt) { var k = e._trang || 0, m = e._mo || 0; vuaSlide(e); if (k) hienTrang(e, k); if (e._tp) datMo(e, m); capNhatSo(); } }
  window.addEventListener("resize", vuaLai);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(vuaLai);
  document.addEventListener("load", function (ev) { // ảnh trong slide đang chiếu vừa tải xong: đo lại
    if (ev.target.tagName === "IMG" && slides[hienTai] && slides[hienTai].contains(ev.target)) vuaLai();
  }, true);
  // Kiểm tra tràn chữ cả bài: mở trang với ?kiem-chu (in danh sách slide tràn ở cuối trang).
  if (/[?&]kiem-chu/.test(location.search)) (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(kiem, 800); });
  function kiem() {
    var ds = [], nho = [], chia = [], i = 0;
    (function buoc() {
      if (i >= slides.length) {
        var o = tao("pre", "", "KIỂM TRA CHỮ " + BG.ma + ": " + (ds.length ? "tràn ở slide " + ds.join(", ") : "không slide nào tràn") + (chia.length ? " | chia phần: " + chia.join(", ") : "") +
          (nho.length ? " | slide PowerPoint gốc có khung chật, tiếng Anh dưới 26 pt: " + nho.join(", ") : ""));
        o.id = "bao-cao-chu"; o.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99;background:#fff;color:#000;margin:0;padding:8px;font:14px monospace;white-space:pre-wrap";
        document.body.appendChild(o);
        // ?kiem-chu=tat-ca: kiểm lần lượt mọi bài cùng khối (tin10-bai01 → bài cuối), gom kết quả ở bài cuối.
        if (/[?&]kiem-chu=tat-ca/.test(location.search)) {
          var m = /^(.*-bai)(\d+)$/.exec(BG.ma), kq = [];
          try { kq = JSON.parse(sessionStorage.getItem("kiem-chu") || "[]"); } catch (e) { kq = []; }
          if (m && +m[2] === 1) kq = [];
          kq.push(o.textContent.replace("KIỂM TRA CHỮ ", ""));
          sessionStorage.setItem("kiem-chu", JSON.stringify(kq));
          if (m) {
            var sau = m[1] + String(+m[2] + 1).padStart(m[2].length, "0") + ".html?kiem-chu=tat-ca";
            fetch(sau, { method: "HEAD" }).then(function (r) {
              if (r.ok) location.href = sau; else o.textContent = "XONG KIỂM TRA CẢ KHỐI\n" + kq.join("\n");
            });
          }
        }
        return;
      }
      den(i, true, true);
      setTimeout(function () {
        var e = slides[i];
        if (!BG.slides[i].ppt) { // chờ ảnh của slide tải xong rồi đo lại cho đúng
          var cho = [].filter.call(e.querySelectorAll("img"), function (x) { return !x.complete; });
          if (cho.length && !e._daCho) { e._daCho = 1; setTimeout(function () { vuaSlide(e); i = i; buoc2(); }, 1500); return; }
          if (e._daCho) vuaSlide(e);
        }
        buoc2();
      }, BG.slides[i].ppt ? 350 : 40);
      function buoc2() {
        var e = slides[i], tran = BG.slides[i].ppt ? e.querySelectorAll(".ppt-chu.tran").length > 0 : e.classList.contains("tran");
        if (tran) ds.push((i + 1) + (e._dbg && /[?&]kiem-chu=dbg/.test(location.search) ? "[" + e._dbg + "]" : ""));
        if (!BG.slides[i].ppt && e._soTrang > 1) chia.push((i + 1) + "(" + e._soTrang + ")");
        if (BG.slides[i].ppt && e.querySelectorAll(".ppt-chu.nho").length) nho.push((i + 1) + (/[?&]kiem-chu=dbg/.test(location.search) ? "[" + [].map.call(e.querySelectorAll(".ppt-chu.nho"), function (x) { return x._lyDoNho; }).join("; ") + "]" : ""));
        i++; buoc();
      }
    })();
  }
  function tien() {
    if (dk && dk.tien()) { capNhatSo(); gui(); return; }
    var e = slides[hienTai];
    if (e._tp && e._mo < e._soMo) { datMo(e, e._mo + 1); capNhatSo(); gui(); return; }
    if (e._soTrang > 1 && e._trang < e._soTrang - 1) { hienTrang(e, e._trang + 1); datMo(e, 0); capNhatSo(); gui(); return; }
    if (hienTai < slides.length - 1) den(hienTai + 1);
  }
  function lui() {
    if (dk && dk.lui()) { capNhatSo(); gui(); return; }
    var e = slides[hienTai];
    if (e._tp && e._mo > 0) { datMo(e, e._mo - 1); capNhatSo(); gui(); return; }
    if (e._soTrang > 1 && e._trang > 0) { hienTrang(e, e._trang - 1); datMo(e, 1e9); capNhatSo(); gui(); return; }
    if (hienTai > 0) den(hienTai - 1, false, true);
  }
  function chuyenTuLienKet(d) {
    if (d.slide) {
      var so = PP.slideCuaDuong(d.slide) + 1;
      for (var i = 0; i < BG.slides.length; i++) if (BG.slides[i].ppt === so) { den(i); return; }
    } else if (d.nhay === "nextslide") den(hienTai + 1);
    else if (d.nhay === "previousslide") den(hienTai - 1);
    else if (d.nhay === "firstslide") den(0);
    else if (d.nhay === "lastslide") den(slides.length - 1);
  }
  // Câu hỏi của giáo viên hiện to trên màn hình chiếu
  var oCau = tao("div", "cau-chieu");
  oCau.setAttribute("role", "status");
  san.appendChild(oCau);
  san.style.position = "relative";
  // Tách gợi ý trả lời thành phần tiếng Anh và phần tiếng Việt (trong ngoặc ở cuối, hoặc c[3]).
  function tachDap(c) {
    var g = c[2] || "", en = g, vi = c[3] || "";
    var m = !vi && g.match(/^(.*?)\s*\(([^()]*[à-ỹđ][^()]*)\)\s*\.?\s*$/i);
    if (m) { en = m[1].replace(/[\s–-]+$/, ""); vi = m[2]; }
    return { en: en, vi: vi };
  }
  function chieuCau(si, k, khongGui, moDap) {
    var c = si != null && BG.slides[si] && BG.slides[si].hoiGV ? BG.slides[si].hoiGV[k] : null;
    // bấm "Chiếu lên" lần nữa để ẩn (chỉ ở cửa sổ đang bấm, tin nhắn đồng bộ thì không đảo)
    if (!khongGui && moDap == null && c && cauDangChieu && cauDangChieu[0] === si && cauDangChieu[1] === k) c = null;
    oCau.textContent = "";
    if (!c) { cauDangChieu = null; oCau.classList.remove("hien"); if (!khongGui) gui(); return; }
    cauDangChieu = [si, k, !!moDap];
    var d = tachDap(c);
    oCau.appendChild(tao("div", "nhan", "Question · Câu hỏi"));
    oCau.appendChild(chuGiau(c[0], tao("span", "en")));
    oCau.appendChild(chuGiau(c[1], tao("span", "vi")));
    if (moDap && d.en) {
      var o = tao("div", "dap-chieu");
      o.appendChild(tao("span", "nhan", "💡 Answer · Đáp án"));
      o.appendChild(chuGiau(d.en, tao("span", "en")));
      if (d.vi) o.appendChild(chuGiau(d.vi, tao("span", "vi")));
      oCau.appendChild(o);
    }
    var hang = tao("div", "dk-cau"), kq = tao("div", "nghe-duoc");
    var b1 = nut("🔊 Đọc", "Máy đọc câu hỏi bằng tiếng Anh");
    b1.addEventListener("click", function () { dungDoc(); noi(c[0]); });
    hang.appendChild(b1);
    if (d.en) {
      var b2 = nut(moDap ? "🙈 Ẩn đáp án" : "💡 Đáp án", "Hiện/ẩn đáp án gợi ý trên màn hình chiếu");
      b2.addEventListener("click", function () { chieuCau(si, k, false, !moDap); if (!moDap) { dungDoc(); noi(d.en); } });
      hang.appendChild(b2);
    }
    var b3 = nut("🎤 HS trả lời (EN)", "Học sinh trả lời bằng tiếng Anh, máy nghe và so với đáp án gợi ý");
    b3.addEventListener("click", function () { luyenNoi(d.en, kq, "en"); });
    var b4 = nut("🎤 (VI)", "Học sinh trả lời bằng tiếng Việt, máy ghi lại câu trả lời");
    b4.addEventListener("click", function () { luyenNoi("", kq, "vi"); });
    hang.appendChild(b3); hang.appendChild(b4);
    if (window.TRO_CHOI) window.TRO_CHOI.nhoDiem(hang, apiChung());
    oCau.appendChild(hang);
    oCau.appendChild(kq);
    var x = nut("✕", "Ẩn câu hỏi", "dong");
    x.addEventListener("click", function (e) { e.stopPropagation(); chieuCau(null, null); });
    oCau.appendChild(x);
    oCau.classList.add("hien");
    if (!khongGui) gui();
  }
  function datNgu(k, khongGui) {
    ngu = k;
    body.classList.remove("ng-vi", "ng-en", "ng-song", "ng-che");
    if (k === "che") body.classList.add("ng-song", "ng-che"); else body.classList.add("ng-" + k);
    Object.keys(nutNg).forEach(function (x) { nutNg[x].classList.toggle("bat", x === k); });
    document.documentElement.lang = k === "vi" ? "vi" : "en";
    luu("ngu", k);
    if (dk) requestAnimationFrame(function () { if (dk) dk.vuaChu(); });
    if (slides[hienTai] && !BG.slides[hienTai].ppt) vuaSlide(slides[hienTai]);
    if (!khongGui) gui();
  }
  // Chế độ che tiếng Việt: bấm vào dòng tiếng Việt bị làm mờ thì hiện nghĩa (không chuyển slide).
  document.addEventListener("click", function (e) {
    if (!body.classList.contains("ng-che")) return;
    var v = e.target.closest && e.target.closest(".slide .cap > .vi, .ppt-dv.co-dich > .goc, .cau-chieu .vi");
    if (!v) return;
    e.stopPropagation(); e.preventDefault();
    v.classList.toggle("lo-vi");
  }, true);
  window.addEventListener("resize", function () { if (dk) dk.coGian(); });
  function docSlide() {
    var s = BG.slides[hienTai], ds = [];
    if (dk) {
      ds = dk.chuEn();
      if (!ds.length) { alert("Slide này chưa có bản tiếng Anh."); return; }
      docLanLuot(ds);
      return;
    }
    if (s.tieu) ds.push(chuEn(s.tieu));
    (function gom(kh) {
      (kh || []).forEach(function (k) {
        if (k.p) ds.push(chuEn(k.p));
        if (k.ds) k.ds.forEach(function (t) { ds.push(chuEn(t)); });
        if (k.ghiNho) k.ghiNho.forEach(function (t) { ds.push(chuEn(t)); });
        if (k.hoi) { ds.push(chuEn(k.hoi.cau)); k.hoi.chon.forEach(function (t, i) { ds.push(String.fromCharCode(65 + i) + ". " + chuEn(t)); }); }
        if (k.cot) k.cot.forEach(gom);
      });
    })(s.khoi);
    docLanLuot(ds);
  }
  function toanManHinh() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
  }
  document.querySelector(".duoi .truoc").addEventListener("click", lui);
  document.querySelector(".duoi .sau").addEventListener("click", tien);
  // Bấm vào slide PowerPoint (hoặc mọi slide ở cửa sổ máy chiếu) thì chạy bước tiếp theo.
  san.addEventListener("click", function (e) {
    if (e.target.closest("button,textarea,input,a,select,video,audio,.ppt-lien-ket,.ppt-kich-hoat,.cau-chieu,.tro-choi")) return;
    if (mayChieu || e.target.closest(".ppt-khung")) tien();
  });

  /* ---------- Đồng hồ đếm ngược ---------- */
  var phuGio = document.getElementById("phu-gio"), soGio = phuGio.querySelector(".lon"), henGio = null;
  function hienGio(giay) {
    soGio.textContent = Math.floor(giay / 60) + ":" + ("0" + (giay % 60)).slice(-2);
  }
  function chayGio(phut) {
    clearInterval(henGio);
    var het = Date.now() + phut * 60000;
    soGio.classList.remove("het");
    noi(phut === 1 ? "You have one minute. Start now!" : "You have " + phut + " minutes. Start now!");
    function nhip() {
      var con = Math.max(0, Math.round((het - Date.now()) / 1000));
      hienGio(con);
      if (!con) { clearInterval(henGio); soGio.classList.add("het"); noi("Time's up! Pens down, please."); }
    }
    nhip(); henGio = setInterval(nhip, 250);
  }
  phuGio.querySelectorAll("[data-phut]").forEach(function (b) { b.addEventListener("click", function () { chayGio(parseFloat(b.getAttribute("data-phut"))); }); });
  phuGio.querySelector(".dong").addEventListener("click", function () { clearInterval(henGio); phuGio.classList.remove("hien"); });
  nutGio.addEventListener("click", function () { hienGio(0); phuGio.classList.add("hien"); });

  /* ---------- Gọi số thứ tự ngẫu nhiên ---------- */
  var phuGoi = document.getElementById("phu-goi"), soGoi = phuGoi.querySelector(".lon"), oSi = phuGoi.querySelector("input");
  oSi.value = lay("si-so") || "40";
  var daGoi = [];
  function goi() {
    var n = Math.max(2, parseInt(oSi.value, 10) || 40);
    luu("si-so", String(n));
    if (daGoi.length >= n) daGoi = [];
    var x;
    do { x = 1 + Math.floor(Math.random() * n); } while (daGoi.indexOf(x) >= 0);
    daGoi.push(x);
    var lan = 0, quay = setInterval(function () {
      soGoi.textContent = 1 + Math.floor(Math.random() * n);
      if (++lan > 12) { clearInterval(quay); soGoi.textContent = x; noi("Number " + x + ", please."); }
    }, 60);
  }
  phuGoi.querySelector(".goi").addEventListener("click", goi);
  phuGoi.querySelector(".dong").addEventListener("click", function () { phuGoi.classList.remove("hien"); });
  nutGoi.addEventListener("click", function () { soGoi.textContent = "?"; phuGoi.classList.add("hien"); });

  /* ---------- Phím tắt ---------- */
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    var t = e.target;
    if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" || t.tagName === "SELECT")) return;
    var k = e.key;
    if (k === "Escape") { phuGio.classList.remove("hien"); phuGoi.classList.remove("hien"); dungDoc(); if (cauDangChieu) chieuCau(null, null); return; }
    if (t && t.tagName === "BUTTON" && (k === " " || k === "Enter")) return;
    if (k === "ArrowRight" || k === "PageDown" || k === "ArrowDown" || k === " " || k === "Enter") { e.preventDefault(); tien(); }
    else if (k === "ArrowLeft" || k === "PageUp" || k === "ArrowUp" || k === "Backspace") { e.preventDefault(); lui(); }
    else if (k === "Home") den(0);
    else if (k === "End") den(slides.length - 1);
    else if (/^[vV]$/.test(k)) datNgu("vi");
    else if (/^[eE]$/.test(k)) datNgu("en");
    else if (/^[bB]$/.test(k)) datNgu("song");
    else if (/^[hH]$/.test(k)) datNgu("che");
    else if (/^[nN]$/.test(k)) batGiang(!body.classList.contains("mo-giang"));
    else if (/^[sS]$/.test(k)) docSlide();
    else if (/^[tT]$/.test(k)) nutGio.click();
    else if (/^[rR]$/.test(k)) nutGoi.click();
    else if (/^[fF]$/.test(k)) toanManHinh();
  });

  /* ---------- Khởi động ---------- */
  if (mayChieu) body.classList.add("may-chieu");
  datNgu(ngu, true);
  batGiang(!mayChieu && lay("giang") !== "0");
  var batDau = parseInt(lay("slide") || "0", 10);
  den(mayChieu ? 0 : (batDau >= 0 && batDau < slides.length ? batDau : 0), mayChieu);
  if (mayChieu && kenh) kenh.postMessage({ hoi: 1 }); // xin cửa sổ giáo viên gửi slide đang mở
  document.title = BG.tieuDe.vi + " – Bài giảng song ngữ – Góc Lý - Tin";
  // Ô Python được dựng sau khi tải xong bài: báo cho chay-python.js gắn nút Chạy
  if (window.chayPythonGanLai) window.chayPythonGanLai();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (dk) dk.vuaChu(); });
  luuTruocMoPhong();
  }
  /* Tải sẵn các mô phỏng, trang tự học của bài khi còn mạng để bộ nhớ trang (sw.js) giữ lại:
     lên lớp mạng yếu hoặc mất mạng vẫn mở được "Mở ngay trên slide". Chỉ tải tệp của chính trang, chạy nền, không chặn bài giảng. */
  function luuTruocMoPhong() {
    if (location.hash === "#may-chieu" || !("serviceWorker" in navigator) || !window.fetch || navigator.onLine === false) return;
    var ds = [], chu = "";
    try { chu = JSON.stringify(BG.slides); } catch (e) { return; }
    (chu.match(/\.\.\/(?:mo-phong\/[a-z0-9-]+|tin-hoc\/tin1[0-2]-bai\d\d)\.html/g) || []).forEach(function (u) { if (ds.indexOf(u) < 0) ds.push(u); });
    if (!ds.length) return;
    setTimeout(function () {
      ds.slice(0, 12).forEach(function (u) {
        var goc = new URL(u, location.href);
        fetch(goc.href).then(function (r) { return r.ok ? r.text() : ""; }).then(function (html) {
          if (!html || !window.DOMParser) return;
          var d = new DOMParser().parseFromString(html, "text/html");
          [].forEach.call(d.querySelectorAll("script[src], link[rel=stylesheet][href], img[src]"), function (el) {
            var x = new URL(el.getAttribute("src") || el.getAttribute("href"), goc.href);
            if (x.origin === location.origin) fetch(x.href).catch(function () {});
          });
        }).catch(function () {});
      });
    }, 5000);
  }
})();

// Cho trang dùng được khi mạng yếu/mất mạng (xem sw.js)
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("../sw.js", { scope: "../" }).catch(function () {});
