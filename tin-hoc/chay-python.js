/* Ô chạy Python trên trang tóm tắt Tin học (Pyodide 0.26.4, nạp khi bấm Chạy lần đầu).
   Cách dùng trong HTML:
   <div class="py" data-vao="dữ liệu vào, mỗi dòng một giá trị">
     <p class="py__de">Đề bài…</p>
     <textarea class="py__ma" rows="6">mã Python</textarea>
   </div> */
(function () {
  "use strict";
  var PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";
  var hua = null;
  var hangDoi = Promise.resolve(); // các ô chạy lần lượt (Python dùng chung một bộ vào/ra)
  function napPython() {
    if (!hua) {
      hua = new Promise(function (ok, loi) {
        var s = document.createElement("script");
        s.src = PYODIDE + "pyodide.js";
        s.integrity = "sha384-i3R37b3tF+HWudsUf1VSEOY2YxwSNMqY8DQa9Z0O3xh+NkJ9o+yjcGyIi5huj+nB";
        s.crossOrigin = "anonymous";
        s.onload = function () { window.loadPyodide({ indexURL: PYODIDE }).then(ok, loi); };
        s.onerror = function () { loi(new Error("Không tải được Python")); };
        document.head.appendChild(s);
      });
      hua.catch(function () { hua = null; });
    }
    return hua;
  }
  function tao(the, lop, chu) {
    var e = document.createElement(the);
    if (lop) e.className = lop;
    if (chu != null) e.textContent = chu;
    return e;
  }
  function ganKhung(k) {
    var ma = k.querySelector(".py__ma");
    if (!ma) return;
    ma.spellcheck = false;
    ma.setAttribute("autocapitalize", "off");
    ma.setAttribute("aria-label", "Mã Python");
    var macDinh = ma.value;
    var vaoK = tao("div", "py__vao");
    vaoK.appendChild(tao("div", "", "Dữ liệu vào cho lệnh input() (mỗi dòng một giá trị):"));
    var vao = tao("textarea");
    vao.rows = 2;
    vao.spellcheck = false;
    vao.setAttribute("aria-label", "Dữ liệu vào");
    vao.value = (k.getAttribute("data-vao") || "").replace(/\\n/g, "\n");
    vaoK.appendChild(vao);
    var hang = tao("div", "py__nut");
    var nutChay = tao("button", "", "▶ Chạy");
    var nutLai = tao("button", "phu", "↺ Mã ban đầu");
    nutChay.type = nutLai.type = "button";
    hang.appendChild(nutChay);
    hang.appendChild(nutLai);
    var kq = tao("pre", "py__kq");
    kq.hidden = true;
    kq.setAttribute("aria-live", "polite");
    ma.insertAdjacentElement("afterend", vaoK);
    vaoK.insertAdjacentElement("afterend", hang);
    hang.insertAdjacentElement("afterend", kq);

    // Phím Tab trong ô mã: chèn 4 dấu cách.
    ma.addEventListener("keydown", function (e) {
      if (e.key !== "Tab" || e.shiftKey) return;
      e.preventDefault();
      var a = ma.selectionStart, b = ma.selectionEnd;
      ma.value = ma.value.slice(0, a) + "    " + ma.value.slice(b);
      ma.selectionStart = ma.selectionEnd = a + 4;
    });
    nutLai.addEventListener("click", function () { ma.value = macDinh; kq.hidden = true; });
    nutChay.addEventListener("click", function () {
      var dong = vao.value.replace(/\r/g, "").replace(/\n+$/, "");
      dong = dong ? dong.split("\n") : [];
      var i = 0;
      kq.hidden = false;
      kq.className = "py__kq";
      kq.textContent = hua ? "Đang chạy…" : "Đang tải Python về máy (chỉ lần đầu, khoảng 10–30 giây)…";
      nutChay.disabled = true;
      var lan = hangDoi.then(function () { return napPython(); }).then(function (py) {
        var ra = "";
        // Nhận chữ ngay khi Python in (kể cả dòng chưa xuống dòng như print(..., end=" ") hay dòng nhắc của input()).
        var giai1 = new TextDecoder(), giai2 = new TextDecoder();
        py.setStdout({ write: function (b) { ra += giai1.decode(b, { stream: true }); return b.length; } });
        py.setStderr({ write: function (b) { ra += giai2.decode(b, { stream: true }); return b.length; } });
        // In lại giá trị "gõ vào" ngay sau dòng nhắc, giống màn hình Python thật.
        py.setStdin({ stdin: function () {
          if (i >= dong.length) return undefined;
          ra += dong[i] + "\n";
          return dong[i++];
        } });
        function dayHet() { try { py.runPython("import sys\nsys.stdout.flush()\nsys.stderr.flush()"); } catch (e) { /* bỏ qua */ } }
        // Bài SQL (Tin 11 Bài 14 trở đi): nạp mô-đun sqlite3 của Pyodide khi chương trình có import sqlite3.
        var napGoi = /^\s*(import|from)\s+sqlite3\b/m.test(ma.value) ? py.loadPackage("sqlite3") : Promise.resolve();
        return napGoi.then(function () { return py.runPythonAsync(ma.value, { globals: py.toPy({}) }); }).then(function () {
          dayHet();
          kq.textContent = ra || "(Chương trình chạy xong, không in ra gì.)";
        }, function (e) {
          dayHet();
          if (ra && !/\n$/.test(ra)) ra += "\n";
          var d = String(e && e.message || e).trim().split("\n");
          var tu = d.findIndex(function (x) { return /File "<exec>"/.test(x); });
          var tb = tu >= 0 ? d.slice(tu).join("\n") : d.join("\n");
          kq.className = "py__kq loi";
          kq.textContent = ra + tb + (/EOFError/.test(tb) ? "\n\n→ Chương trình cần dữ liệu vào: em gõ vào ô \"Dữ liệu vào\", mỗi dòng một giá trị." : "");
        });
      }).catch(function () {
        kq.className = "py__kq loi";
        kq.textContent = "Chưa tải được Python. Em kiểm tra kết nối mạng rồi bấm Chạy lại.";
      }).then(function () { nutChay.disabled = false; });
      hangDoi = lan;
    });
  }
  function ganHet() {
    document.querySelectorAll(".py").forEach(function (k) {
      if (k.getAttribute("data-da-gan")) return;
      k.setAttribute("data-da-gan", "1");
      ganKhung(k);
    });
  }
  ganHet();
  // Trang dựng ô Python muộn (bài giảng trình chiếu) gọi lại hàm này.
  window.chayPythonGanLai = ganHet;
})();
