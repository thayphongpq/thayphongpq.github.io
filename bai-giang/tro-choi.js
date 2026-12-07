/* Trò chơi trong bài giảng song ngữ (dùng cùng trinh-chieu.js).
   Trong dữ liệu bài: một khối { troChoi: { loai: "oChu" | "hopQua" | "ghepThe" | "dungSai", ... } }.
   - oChu   : ô chữ hàng ngang, tìm từ khóa (khởi động, kiểm tra bài cũ, dẫn vào bài)
   - hopQua : hộp quà bí mật, các đội chọn hộp, trả lời câu hỏi (ôn tập)
   - ghepThe: ghép thuật ngữ tiếng Anh với nghĩa tiếng Việt
   - dungSai: đúng hay sai, cả lớp giơ thẻ
   Điểm thi đua giữa các đội dùng chung cho cả bài: trả lời đúng bằng tiếng Việt +1, bằng tiếng Anh +2.
   Mọi thao tác là một "hành động" (mảng) để cửa sổ máy chiếu làm theo đúng như cửa sổ giáo viên. */
(function () {
  "use strict";
  var DOI = { so: 4, diem: [0, 0, 0, 0, 0, 0] };
  var veLaiDiem = [];
  try { var cu = JSON.parse(localStorage.getItem("bai-giang:diem-doi")); if (cu && cu.diem) DOI = cu; } catch (e) { /* bỏ qua */ }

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
  function soNgauNhien(hat) {
    var s = (hat >>> 0) || 1;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function tron(ds, hat) {
    var r = soNgauNhien(hat), a = ds.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function chuEn(t) { return typeof t === "string" ? t : t.en; }

  /* ---------- Bảng điểm các đội (dùng chung) ---------- */
  function lamChung(hd) {
    if (hd[0] === "diem") DOI.diem[hd[1]] = Math.max(0, DOI.diem[hd[1]] + hd[2]);
    else if (hd[0] === "soDoi") DOI.so = hd[1];
    else if (hd[0] === "xoaDiem") DOI.diem = [0, 0, 0, 0, 0, 0];
    else if (hd[0] === "dat") { DOI.so = hd[1].so; DOI.diem = hd[1].diem.slice(); }
    try { localStorage.setItem("bai-giang:diem-doi", JSON.stringify(DOI)); } catch (e) { /* bỏ qua */ }
    veLaiDiem = veLaiDiem.filter(function (f) { return !f.o || f.o.isConnected; });
    veLaiDiem.forEach(function (f) { f(); });
  }
  // Bảng điểm thu nhỏ, gắn dưới câu hỏi đang chiếu: cộng điểm cho đội trả lời đúng.
  function nhoDiem(cha, api) {
    var o = tao("span", "diem-nho");
    function ve() {
      o.textContent = "";
      for (var i = 0; i < DOI.so; i++) (function (i) {
        var d = tao("span", "doi-nho doi-" + i);
        d.appendChild(tao("b", "", "Đ" + (i + 1) + ": " + DOI.diem[i]));
        var b1 = nut("+1", "Đội " + (i + 1) + " trả lời đúng bằng tiếng Việt: +1");
        var b2 = nut("+2", "Đội " + (i + 1) + " trả lời đúng bằng tiếng Anh: +2");
        b1.addEventListener("click", function () { api.chung(["diem", i, 1]); api.noi("Well done, team " + (i + 1) + "!"); });
        b2.addEventListener("click", function () { api.chung(["diem", i, 2]); api.noi("Excellent English! Two points for team " + (i + 1) + "!"); });
        d.appendChild(b1); d.appendChild(b2);
        o.appendChild(d);
      })(i);
    }
    ve.o = o;
    veLaiDiem.push(ve);
    ve();
    cha.appendChild(o);
  }
  function bangDiem(api, cha) {
    var o = tao("div", "bang-diem");
    function ve() {
      o.textContent = "";
      var max = Math.max.apply(null, DOI.diem.slice(0, DOI.so));
      for (var i = 0; i < DOI.so; i++) (function (i) {
        var d = tao("div", "doi doi-" + i + (max > 0 && DOI.diem[i] === max ? " dan-dau" : ""));
        d.appendChild(api.cap({ vi: "Đội " + (i + 1), en: "Team " + (i + 1) }, "div")).classList.add("ten-doi");
        d.appendChild(tao("div", "so-diem", String(DOI.diem[i])));
        var h = tao("div", "cong");
        [[-1, "−1", "Trừ 1 điểm"], [1, "+1 VI", "Trả lời đúng bằng tiếng Việt: +1"], [2, "+2 EN", "Trả lời đúng bằng tiếng Anh: +2"]].forEach(function (x) {
          var b = nut(x[1], x[2]);
          b.addEventListener("click", function () { api.chung(["diem", i, x[0]]); if (x[0] > 0) api.noi(x[0] === 2 ? "Excellent English! Two points for team " + (i + 1) + "!" : "Well done, team " + (i + 1) + "!"); });
          h.appendChild(b);
        });
        d.appendChild(h);
        o.appendChild(d);
      })(i);
      var c = tao("div", "chinh-doi");
      [2, 3, 4].forEach(function (n) {
        var b = nut(n + " đội", "Chia lớp thành " + n + " đội", DOI.so === n ? "bat" : "");
        b.addEventListener("click", function () { api.chung(["soDoi", n]); });
        c.appendChild(b);
      });
      var x = nut("↺ 0", "Đưa điểm các đội về 0");
      x.addEventListener("click", function () { if (confirm("Đưa điểm các đội về 0?")) api.chung(["xoaDiem"]); });
      c.appendChild(x);
      o.appendChild(c);
    }
    ve.o = o;
    veLaiDiem.push(ve);
    ve();
    cha.appendChild(o);
    return o;
  }
  function luatDiem(api) {
    return api.cap({ vi: "Trả lời đúng bằng tiếng Việt: +1 điểm · bằng tiếng Anh: +2 điểm", en: "Correct answer in Vietnamese: +1 point · in English: +2 points" }, "div");
  }

  /* ---------- 1. Ô chữ ---------- */
  function oChu(cf, api, cha) {
    var st = { mo: [], sai: [], chon: -1, khoa: false };
    var vungDiem = tao("div"), vung = tao("div", "o-chu");
    cha.appendChild(vungDiem); cha.appendChild(vung);
    bangDiem(api, vungDiem);
    var lech = Math.max.apply(null, cf.hang.map(function (h) { return h.vt; }));
    var dai = Math.max.apply(null, cf.hang.map(function (h) { return lech - h.vt + h.dap.length; }));
    function ve() {
      vung.textContent = "";
      // Gợi ý hàng đang chọn
      var goi = tao("div", "goi-y-hang");
      if (st.chon >= 0) {
        var h = cf.hang[st.chon];
        goi.appendChild(api.cap({ vi: "Hàng " + (st.chon + 1) + " · " + h.dap.length + " chữ cái", en: "Row " + (st.chon + 1) + " · " + h.dap.length + " letters" }, "div")).classList.add("nhan");
        goi.appendChild(api.cap(h.goiY, "div")).classList.add("cau");
        var hang = tao("div", "hang-nut");
        var b1 = nut("🔊 Đọc gợi ý", "Máy đọc gợi ý bằng tiếng Anh");
        b1.addEventListener("click", function () { api.noi(chuEn(h.goiY)); });
        var b2 = nut("✓ Mở hàng · Correct", "Học sinh trả lời đúng: mở hàng này", "dung");
        b2.addEventListener("click", function () { api.lam(["mo", st.chon]); });
        var b3 = nut("✗ Chưa đúng · Wrong", "Trả lời sai: hàng bị khóa (mở lại sau)", "sai");
        b3.addEventListener("click", function () { api.lam(["sai", st.chon]); });
        [b1, b2, b3].forEach(function (b) { hang.appendChild(b); });
        goi.appendChild(hang);
      } else {
        goi.appendChild(api.cap({ vi: "Các đội lần lượt chọn một hàng ngang. Mở được hàng: +1 (trả lời bằng tiếng Anh: +2). Đoán đúng từ khóa: +3.", en: "Teams take turns choosing a row. Open a row: +1 (answer in English: +2). Guess the keyword: +3." }, "div")).classList.add("cau");
      }
      vung.appendChild(goi);
      // Lưới chữ
      var luoi = tao("div", "luoi");
      cf.hang.forEach(function (h, r) {
        var dong = tao("div", "dong" + (st.mo[r] ? " da-mo" : "") + (st.sai[r] ? " bi-sai" : "") + (st.chon === r ? " dang-chon" : ""));
        var so = nut(String(r + 1), "Chọn hàng " + (r + 1), "so-hang");
        so.disabled = !!st.mo[r];
        so.addEventListener("click", function () { api.lam(["chon", r]); });
        dong.appendChild(so);
        for (var c = 0; c < dai; c++) {
          var k = c - (lech - h.vt);
          if (k < 0 || k >= h.dap.length) { dong.appendChild(tao("span", "o trong")); continue; }
          var o = tao("span", "o" + (c === lech ? " khoa" : ""), st.mo[r] || st.khoa ? h.dap[k] : "");
          dong.appendChild(o);
        }
        luoi.appendChild(dong);
      });
      vung.appendChild(luoi);
      // Từ khóa
      var tk = tao("div", "tu-khoa");
      tk.appendChild(api.cap({ vi: "Từ khóa", en: "Keyword" }, "span")).classList.add("nhan");
      var chu = tao("span", "chu-khoa");
      cf.tuKhoa.split("").forEach(function (ch, i) { chu.appendChild(tao("span", "o khoa", st.khoa || st.mo[i] ? ch : "")); });
      tk.appendChild(chu);
      var bk = nut(st.khoa ? "🎉 " + cf.tuKhoa : "🔑 Mở từ khóa", "Mở từ khóa");
      bk.disabled = st.khoa;
      bk.addEventListener("click", function () { api.lam(["khoa"]); });
      tk.appendChild(bk);
      var bl = nut("↺ Chơi lại", "Đóng hết các hàng");
      bl.addEventListener("click", function () { if (confirm("Chơi lại ô chữ từ đầu?")) api.lam(["lai"]); });
      tk.appendChild(bl);
      vung.appendChild(tk);
      if (st.khoa && cf.loiKet) vung.appendChild(api.cap(cf.loiKet, "div")).classList.add("loi-ket");
    }
    ve();
    return {
      lam: function (hd, tuXa) {
        var k = hd[0];
        if (k === "chon") { st.chon = hd[1]; if (!tuXa) api.noi("Row " + (hd[1] + 1) + ". " + chuEn(cf.hang[hd[1]].goiY)); }
        else if (k === "mo") { st.mo[hd[1]] = true; st.sai[hd[1]] = false; if (!tuXa) api.noi("Correct! " + cf.hang[hd[1]].dap); st.chon = -1; }
        else if (k === "sai") { st.sai[hd[1]] = true; st.chon = -1; if (!tuXa) api.noi("Not quite. Let's try another row."); }
        else if (k === "khoa") { st.khoa = true; st.chon = -1; if (!tuXa) api.noi("The keyword is " + cf.tuKhoa + "!"); }
        else if (k === "lai") st = { mo: [], sai: [], chon: -1, khoa: false };
        else if (k === "dat") st = JSON.parse(JSON.stringify(hd[1]));
        ve();
      },
      trangThai: function () { return st; }
    };
  }

  /* ---------- 2. Hộp quà bí mật ---------- */
  function hopQua(cf, api, cha) {
    var st = { daMo: [], dang: -1, chon: -1, dap: false };
    var vungDiem = tao("div"), vung = tao("div", "hop-qua");
    cha.appendChild(vungDiem); cha.appendChild(vung);
    bangDiem(api, vungDiem);
    var MAU = ["#ef4444", "#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6", "#f97316", "#6366f1", "#84cc16", "#06b6d4", "#e11d48"];
    function ve() {
      vung.textContent = "";
      if (st.dang < 0) {
        vung.appendChild(luatDiem(api)).classList.add("luat");
        var luoi = tao("div", "cac-hop");
        cf.o.forEach(function (x, i) {
          var b = nut("", "Mở hộp số " + (i + 1), "hop-so" + (st.daMo[i] ? " da-mo" : ""));
          b.appendChild(tao("span", "bieu", st.daMo[i] ? "✓" : "🎁"));
          b.appendChild(tao("span", "so", String(i + 1)));
          b.style.setProperty("--mau", MAU[i % MAU.length]);
          b.addEventListener("click", function () { api.lam(["mo", i]); });
          luoi.appendChild(b);
        });
        vung.appendChild(luoi);
        var bl = nut("↺ Đóng lại tất cả hộp", "Chơi lại");
        bl.className = "phu";
        bl.addEventListener("click", function () { if (confirm("Đóng lại tất cả hộp?")) api.lam(["lai"]); });
        vung.appendChild(bl);
        return;
      }
      var x = cf.o[st.dang], the = tao("div", "the-hop");
      the.style.setProperty("--mau", MAU[st.dang % MAU.length]);
      the.appendChild(api.cap({ vi: "Hộp số " + (st.dang + 1), en: "Box " + (st.dang + 1) }, "div")).classList.add("nhan");
      if (x.qua) {
        the.appendChild(tao("div", "qua-to", "🎉"));
        the.appendChild(api.cap(x.qua, "div")).classList.add("cau");
      } else {
        the.appendChild(api.cap(x.cau, "div")).classList.add("cau");
        if (x.chon) {
          var ch = tao("div", "chon");
          x.chon.forEach(function (t, j) {
            var lop = st.chon === j || st.dap ? (j === x.dung ? "dung" : st.chon === j ? "sai" : "") : "";
            var b = nut("", "Phương án " + "ABCD"[j], lop);
            b.appendChild(tao("b", "", "ABCD"[j] + ". "));
            b.appendChild(api.cap(t, "span"));
            b.addEventListener("click", function () { api.lam(["chon", j]); });
            ch.appendChild(b);
          });
          the.appendChild(ch);
        }
        if (st.dap && x.dap) the.appendChild(api.cap(x.dap, "div")).classList.add("dap-an");
      }
      var hang = tao("div", "hang-nut");
      var b1 = nut("🔊 Đọc", "Máy đọc câu hỏi bằng tiếng Anh");
      b1.addEventListener("click", function () {
        if (x.qua) { api.noi(chuEn(x.qua)); return; }
        api.noi(chuEn(x.cau) + (x.chon ? " " + x.chon.map(function (t, j) { return "ABCD"[j] + ". " + chuEn(t); }).join(". ") : ""));
      });
      hang.appendChild(b1);
      if (!x.qua) {
        var b2 = nut("💡 Đáp án · Answer", "Hiện đáp án");
        b2.addEventListener("click", function () { api.lam(["dap"]); });
        hang.appendChild(b2);
      }
      var b3 = nut("↩ Về các hộp", "Đóng hộp, quay lại chọn hộp khác");
      b3.addEventListener("click", function () { api.lam(["dong"]); });
      hang.appendChild(b3);
      the.appendChild(hang);
      vung.appendChild(the);
    }
    ve();
    return {
      lam: function (hd, tuXa) {
        var k = hd[0];
        if (k === "mo") {
          st.dang = hd[1]; st.chon = -1; st.dap = false; st.daMo[hd[1]] = true;
          var x = cf.o[hd[1]];
          if (!tuXa) api.noi(x.qua ? chuEn(x.qua) : chuEn(x.cau));
        } else if (k === "chon") {
          st.chon = hd[1];
          var y = cf.o[st.dang];
          if (!tuXa) api.noi(hd[1] === y.dung ? "Correct!" : "Sorry, that's not right.");
          if (hd[1] === y.dung) st.dap = true;
        } else if (k === "dap") { st.dap = true; var z = cf.o[st.dang]; if (!tuXa && z.dap) api.noi(chuEn(z.dap)); }
        else if (k === "dong") st.dang = -1;
        else if (k === "lai") st = { daMo: [], dang: -1, chon: -1, dap: false };
        else if (k === "dat") st = JSON.parse(JSON.stringify(hd[1]));
        ve();
      },
      trangThai: function () { return st; }
    };
  }

  /* ---------- 3. Ghép thẻ ---------- */
  function ghepThe(cf, api, cha) {
    var st = { hat: 7, da: [], en: -1, vi: -1, sai: 0, loi: false, bd: 0, xong: 0 };
    var vung = tao("div", "ghep-the");
    cha.appendChild(vung);
    var hen = null;
    function ve() {
      vung.textContent = "";
      var tt = tao("div", "trang-thai");
      tt.appendChild(api.cap({ vi: "Đã ghép " + st.da.length + "/" + cf.cap.length + " · Ghép sai: " + st.sai, en: "Matched " + st.da.length + "/" + cf.cap.length + " · Mistakes: " + st.sai }, "span"));
      var gio = tao("span", "gio");
      tt.appendChild(gio);
      var bl = nut("↺ Xáo lại", "Xáo thẻ, chơi lại");
      bl.addEventListener("click", function () { api.lam(["lai", 1 + Math.floor(Math.random() * 1e6)]); });
      tt.appendChild(bl);
      vung.appendChild(tt);
      var hai = tao("div", "hai-cot");
      var ce = tao("div", "cot-the"), cv = tao("div", "cot-the");
      tron(cf.cap.map(function (_, i) { return i; }), st.hat).forEach(function (i) {
        var b = nut(cf.cap[i][0], "Thẻ tiếng Anh: " + cf.cap[i][0], "the en" + (st.da.indexOf(i) >= 0 ? " khop" : "") + (st.en === i ? " dang-chon" : "") + (st.loi && st.en === i ? " lech" : ""));
        b.lang = "en";
        b.disabled = st.da.indexOf(i) >= 0;
        b.addEventListener("click", function () { api.lam(["en", i]); });
        ce.appendChild(b);
      });
      tron(cf.cap.map(function (_, i) { return i; }), st.hat * 31 + 5).forEach(function (i) {
        var b = nut(cf.cap[i][1], "Thẻ tiếng Việt: " + cf.cap[i][1], "the vi" + (st.da.indexOf(i) >= 0 ? " khop" : "") + (st.vi === i ? " dang-chon" : "") + (st.loi && st.vi === i ? " lech" : ""));
        b.disabled = st.da.indexOf(i) >= 0;
        b.addEventListener("click", function () { api.lam(["vi", i]); });
        cv.appendChild(b);
      });
      hai.appendChild(ce); hai.appendChild(cv);
      vung.appendChild(hai);
      if (st.da.length === cf.cap.length) vung.appendChild(api.cap({ vi: "🎉 Tuyệt vời! Cả lớp đã ghép xong.", en: "🎉 Excellent! You matched all the words." }, "div")).classList.add("loi-ket");
      clearInterval(hen);
      function dem() {
        var t = st.bd ? Math.round(((st.xong || Date.now()) - st.bd) / 1000) : 0;
        gio.textContent = "⏱ " + Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2);
      }
      dem();
      if (st.bd && !st.xong) hen = setInterval(dem, 500);
    }
    function kiem(tuXa) {
      if (st.en < 0 || st.vi < 0) return;
      if (st.en === st.vi) {
        st.da.push(st.en);
        if (!tuXa) api.noi(cf.cap[st.en][0], 0.85);
        st.en = st.vi = -1;
        if (st.da.length === cf.cap.length) { st.xong = Date.now(); if (!tuXa) setTimeout(function () { api.noi("Excellent! You matched all the words."); }, 900); }
      } else {
        st.sai++; st.loi = true;
        setTimeout(function () { st.loi = false; st.en = st.vi = -1; ve(); }, 700);
      }
    }
    ve();
    return {
      lam: function (hd, tuXa) {
        var k = hd[0];
        if (st.loi && (k === "en" || k === "vi")) return;
        if (!st.bd && (k === "en" || k === "vi")) st.bd = Date.now();
        if (k === "en") { st.en = hd[1]; if (!tuXa) api.noi(cf.cap[hd[1]][0], 0.85); kiem(tuXa); }
        else if (k === "vi") { st.vi = hd[1]; kiem(tuXa); }
        else if (k === "lai") st = { hat: hd[1], da: [], en: -1, vi: -1, sai: 0, loi: false, bd: 0, xong: 0 };
        else if (k === "dat") st = JSON.parse(JSON.stringify(hd[1]));
        ve();
      },
      trangThai: function () { return st; }
    };
  }

  /* ---------- 4. Đúng hay sai ---------- */
  function dungSai(cf, api, cha) {
    var st = { i: 0, chon: null, dungSo: 0, het: false };
    var vung = tao("div", "dung-sai");
    cha.appendChild(vung);
    var hen = null;
    function ve() {
      vung.textContent = "";
      clearInterval(hen);
      if (st.het) {
        vung.appendChild(api.cap({ vi: "🎉 Cả lớp trả lời đúng " + st.dungSo + "/" + cf.cau.length + " câu!", en: "🎉 The class got " + st.dungSo + " out of " + cf.cau.length + " right!" }, "div")).classList.add("loi-ket");
        var bl = nut("↺ Chơi lại", "Chơi lại từ câu 1");
        bl.addEventListener("click", function () { api.lam(["lai"]); });
        vung.appendChild(bl);
        return;
      }
      var c = cf.cau[st.i];
      var dau = tao("div", "dau");
      dau.appendChild(api.cap({ vi: "Câu " + (st.i + 1) + "/" + cf.cau.length + " · Lớp đúng: " + st.dungSo, en: "Statement " + (st.i + 1) + "/" + cf.cau.length + " · Correct: " + st.dungSo }, "span"));
      var vach = tao("div", "vach-gio"), vi = tao("i");
      vach.appendChild(vi);
      dau.appendChild(vach);
      vung.appendChild(dau);
      vung.appendChild(api.cap(c, "div")).classList.add("menh-de");
      var hang = tao("div", "hai-nut");
      [[true, "✔ TRUE · Đúng", "dung"], [false, "✘ FALSE · Sai", "sai"]].forEach(function (x) {
        var lop = x[2] + (st.chon !== null ? (x[0] === c.dung ? " la-dap-an" : " mo") : "");
        var b = nut(x[1], x[0] ? "Cả lớp chọn Đúng" : "Cả lớp chọn Sai", lop);
        b.disabled = st.chon !== null;
        b.addEventListener("click", function () { api.lam(["chon", x[0]]); });
        hang.appendChild(b);
      });
      vung.appendChild(hang);
      if (st.chon !== null) {
        var ok = st.chon === c.dung;
        vung.appendChild(api.cap(ok ? { vi: "Chính xác!", en: "That's right!" } : { vi: "Chưa đúng!", en: "Not quite!" }, "div")).classList.add("ket-qua", ok ? "dung" : "sai");
        if (c.giai) vung.appendChild(api.cap(c.giai, "div")).classList.add("dap-an");
        var bt = nut(st.i + 1 < cf.cau.length ? "Câu tiếp ▶ · Next" : "Xem kết quả ▶", "Sang câu tiếp theo");
        bt.className = "tiep";
        bt.addEventListener("click", function () { api.lam(["tiep"]); });
        vung.appendChild(bt);
      } else {
        var b0 = nut("🔊 Đọc", "Máy đọc câu bằng tiếng Anh");
        b0.className = "phu";
        b0.addEventListener("click", function () { api.noi(chuEn(c)); });
        vung.appendChild(b0);
        // vạch thời gian 15 giây cho cả lớp suy nghĩ
        var bd = Date.now(), T = (cf.giay || 15) * 1000;
        hen = setInterval(function () {
          var p = Math.min(1, (Date.now() - bd) / T);
          vi.style.width = (100 - p * 100) + "%";
          if (p >= 1) { clearInterval(hen); vach.classList.add("het"); }
        }, 100);
      }
    }
    ve();
    return {
      lam: function (hd, tuXa) {
        var k = hd[0], c = cf.cau[st.i];
        if (k === "chon" && st.chon === null) {
          st.chon = hd[1];
          if (hd[1] === c.dung) st.dungSo++;
          if (!tuXa) api.noi(hd[1] === c.dung ? "That's right!" : "Not quite!");
        } else if (k === "tiep") { if (st.i + 1 < cf.cau.length) { st.i++; st.chon = null; if (!tuXa) api.noi(chuEn(cf.cau[st.i])); } else st.het = true; }
        else if (k === "lai") st = { i: 0, chon: null, dungSo: 0, het: false };
        else if (k === "dat") st = JSON.parse(JSON.stringify(hd[1]));
        ve();
      },
      trangThai: function () { return st; }
    };
  }

  var LOAI = { oChu: oChu, hopQua: hopQua, ghepThe: ghepThe, dungSai: dungSai };
  window.TRO_CHOI = {
    // api: { cap(t, the), noi(chuEn, tocDo), lam(hanhDong), chung(hanhDong) }
    dung: function (cf, cha, api) {
      var f = LOAI[cf.loai];
      if (!f) return null;
      var o = tao("div", "tro-choi tro-" + cf.loai);
      cha.appendChild(o);
      return f(cf, api, o);
    },
    lamChung: lamChung,
    nhoDiem: nhoDiem,
    diem: function () { return { so: DOI.so, diem: DOI.diem.slice() }; }
  };
})();
