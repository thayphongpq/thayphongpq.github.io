/* Giao thoa ánh sáng – thí nghiệm Young, đo bước sóng (Vật lí 11, Bài 12). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const B = 0.04, XMAX = 25, cv = $("cv"), dt = $("dt"), du = [];
  const MAU = { 650: [235, 40, 30], 532: [40, 210, 60], 405: [140, 60, 230] };
  let ctx = MP.ve(cv, 640, 400), ctxDt = MP.ve(dt, 640, 220);
  const lam = function () { return +$("laser").value; };   // nm
  const a = function () { return +$("a").value; };         // mm
  const D = function () { return +$("D").value; };         // m
  const n = function () { return +$("n").value; };
  const khoangVan = function () { return lam() * 1e-6 * D() * 1000 / a(); }; // mm: λ(mm)·D(mm)/a(mm)
  /* cường độ tương đối tại x (mm) trên màn */
  function I(x) {
    const k = Math.PI * x / (lam() * 1e-6 * D() * 1000);
    const u = k * B, s = Math.abs(u) < 1e-9 ? 1 : Math.sin(u) / u;
    return Math.pow(Math.cos(k * a()), 2) * s * s;
  }
  function ve() {
    const c = ctx, rgb = MAU[lam()], col = "rgb(" + rgb.join(",") + ")";
    MP.nen(c, 640, 400);
    // ---- nhìn từ trên xuống ----
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Nhìn từ trên xuống", "Top view"), 14, 18);
    const yb = 70, xk = 130, xm = xk + (D() - 0.5) / 1.5 * 360 + 110;
    // ray quang học có vạch chia, các con trượt giữ dụng cụ
    MP.bong(c, .5); MP.kimLoai(c, 16, yb + 24, 608, 10, true); MP.bong(c, 0);
    c.fillStyle = "rgba(40,55,70,.55)"; for (let x = 20; x < 620; x += 12) c.fillRect(x, yb + 24, 1, (x - 20) % 60 ? 3 : 6);
    function truot(x) { c.fillStyle = "#3b4654"; c.beginPath(); c.roundRect(x - 13, yb + 18, 26, 18, 3); c.fill(); c.fillStyle = "#c9d2db"; c.beginPath(); c.arc(x + 9, yb + 27, 2.5, 0, 2 * Math.PI); c.fill(); }
    // bút laser trên giá đỡ
    truot(58);
    const gl = c.createLinearGradient(0, yb - 9, 0, yb + 11); gl.addColorStop(0, "#5b6877"); gl.addColorStop(.4, "#d7dee6"); gl.addColorStop(1, "#3b4654");
    MP.bong(c, .5); c.fillStyle = gl; c.beginPath(); c.roundRect(22, yb - 9, 76, 20, 9); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#c8441b"; c.fillRect(44, yb - 9, 8, 20);
    c.fillStyle = "#2d3a48"; c.fillRect(96, yb - 5, 6, 12);
    c.fillStyle = "#17283b"; c.font = "9px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("laser", "laser") + " " + lam() + " nm", 56, yb + 4);
    c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); c.moveTo(102, yb + 1); c.lineTo(xk, yb + 1); c.stroke(); c.lineWidth = 1;
    // tấm hai khe trong khung giữ
    truot(xk);
    c.fillStyle = "#6b7682"; c.fillRect(xk - 7, yb - 30, 14, 52);
    c.fillStyle = "#1f262e"; c.fillRect(xk - 3, yb - 26, 6, 44); c.fillStyle = "#f6f9fd"; c.fillRect(xk - 3, yb - 4, 6, 2); c.fillRect(xk - 3, yb + 4, 6, 2);
    // chùm sáng toả ra
    const g = c.createLinearGradient(xk, 0, xm, 0); g.addColorStop(0, "rgba(" + rgb.join(",") + ",.45)"); g.addColorStop(1, "rgba(" + rgb.join(",") + ",.08)");
    c.fillStyle = g; c.beginPath(); c.moveTo(xk, yb - 1); c.lineTo(xm, yb - 30); c.lineTo(xm, yb + 32); c.lineTo(xk, yb + 3); c.fill();
    // màn chắn trắng trên giá
    truot(xm + 3);
    c.fillStyle = "#8a96a3"; c.fillRect(xm - 2, yb - 40, 14, 6); c.fillRect(xm - 2, yb + 32, 14, 6);
    c.fillStyle = "#fbfbf6"; MP.bong(c, .5); c.fillRect(xm, yb - 36, 8, 70); MP.bong(c, 0);
    c.strokeStyle = "#8a96a3"; c.strokeRect(xm, yb - 36, 8, 70);
    // thước đo D
    c.strokeStyle = "#5b6877"; c.lineWidth = 1; c.beginPath(); c.moveTo(xk, yb + 44); c.lineTo(xm, yb + 44); c.moveTo(xk, yb + 39); c.lineTo(xk, yb + 49); c.moveTo(xm, yb + 39); c.lineTo(xm, yb + 49); c.stroke();
    c.fillStyle = "#17283b"; c.textAlign = "center"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText("D = " + MP.so(D(), 2) + " m", (xk + xm) / 2, yb + 60);
    c.textAlign = "left"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6877";
    c.fillText(MP.t("hai khe", "slits") + ", a = " + MP.so(a(), 2) + " mm", xk - 30, yb - 32);
    // ---- màn nhìn thẳng ----
    const y0 = 160, h = 130, x0 = 40, w = 560, px = w / (2 * XMAX);
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Hệ vân trên màn (nhìn thẳng)", "Fringes on the screen (front view)"), 14, y0 - 8);
    c.fillStyle = "#05070a"; c.fillRect(x0, y0, w, h);
    for (let i = 0; i < w; i++) {
      const x = (i + 0.5) / px - XMAX, v = Math.min(1, 1.15 * Math.pow(I(x), 0.7));
      c.fillStyle = "rgba(" + rgb.join(",") + "," + v.toFixed(3) + ")"; c.fillRect(x0 + i, y0 + 8, 1, h - 16);
    }
    // thước milimét
    const yt = y0 + h + 6; c.fillStyle = "#fbf3d9"; MP.bong(c, .5); c.fillRect(x0, yt, w, 40); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.textAlign = "center"; c.font = "11px 'Be Vietnam Pro', Arial";
    for (let mm = -XMAX; mm <= XMAX; mm++) {
      const xx = x0 + (mm + XMAX) * px, dai = mm % 10 === 0 ? 16 : mm % 5 === 0 ? 11 : 6;
      c.fillRect(xx, yt, 1, dai); if (mm % 5 === 0 && mm < XMAX) c.fillText(String(mm), xx, yt + 30);
    }
    c.textAlign = "right"; c.fillText("mm", x0 + w - 4, yt + 30);
    // đánh dấu khoảng đo n khoảng vân, đối xứng quanh vân trung tâm
    const i0 = khoangVan(), kTrai = Math.floor(n() / 2), kPhai = n() - kTrai;
    if (kPhai * i0 <= XMAX) {
      const xl = x0 + (XMAX - kTrai * i0) * px, xb = x0 + (XMAX + kPhai * i0) * px;
      c.strokeStyle = "#ffd66b"; c.lineWidth = 2; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(xl, y0 + 2); c.lineTo(xl, y0 + h - 2); c.moveTo(xb, y0 + 2); c.lineTo(xb, y0 + h - 2); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
      c.fillStyle = "#ffd66b"; c.textAlign = "center"; c.font = "600 12px 'Be Vietnam Pro', Arial";
      c.fillText(n() + " " + MP.t("khoảng vân", n() > 1 ? "spacings" : "spacing"), (xl + xb) / 2, y0 + 14);
    } else {
      c.fillStyle = "#ffd66b"; c.textAlign = "center"; c.font = "600 12px 'Be Vietnam Pro', Arial";
      c.fillText(MP.t("Khoảng đo vượt quá thước, giảm n", "Too wide for the ruler, reduce n"), x0 + w / 2, y0 + 14);
    }
    c.textAlign = "left";
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 220);
    const pts = []; for (let x = -XMAX; x <= XMAX; x += 0.05) pts.push([x, I(x)]);
    MP.doThi(c, { x: 46, y: 14, w: 576, h: 170 }, { xMin: -XMAX, xMax: XMAX, yMin: 0, yMax: 1.05, tenX: "x (mm)", tenY: "I/I₀", soLeY: 1 },
      [{ kieu: "duong", diem: pts, mau: "rgb(" + MAU[lam()].join(",") + ")", day: 1.5 }]);
    $("kq-dt").innerHTML = MP.t("Vân sáng tại x = k.i; vân tối nằm giữa hai vân sáng. Đường bao giảm dần do mỗi khe có bề rộng.",
      "Bright fringes at x = k.i; dark fringes lie halfway between. The envelope falls off because each slit has a width.");
  }
  function ghi() {
    const L = n() * khoangVan(); if ((n() - Math.floor(n() / 2)) * khoangVan() > XMAX) return;
    const Ld = Math.round(MP.gauss(L, 0.3) * 10) / 10;
    du.push({ a: a(), D: D(), n: n(), L: Ld, lam: lam() }); bang();
  }
  function bang() {
    const b = $("bang"), en = MP.ngu() === "en"; b.textContent = "";
    const ls = [];
    du.forEach(function (d, i) {
      const ii = d.L / d.n, l = d.a * ii / d.D * 1000; ls.push(l);   // a(mm)·i(mm)/D(m) có đơn vị 10⁻⁶ m, nhân 1000 ra nm
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(d.a, 2), MP.so(d.D, 2), String(d.n), MP.so(d.L, 1), MP.so(ii, 3), MP.so(l, 0)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = en ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const kq = $("kq");
    if (ls.length >= 2) {
      const tb = ls.reduce(function (s, x) { return s + x; }, 0) / ls.length;
      const ss = ls.reduce(function (s, x) { return s + Math.abs(x - tb); }, 0) / ls.length;
      const cung = du.every(function (d) { return d.lam === du[0].lam; });
      kq.innerHTML = "λ = " + MP.so(tb, 0) + " ± " + MP.so(ss, 0) + " nm" + (cung ? " · " + MP.t("bước sóng danh định của laser", "nominal laser wavelength") + ": " + du[0].lam + " nm" : " · " + MP.t("bảng có nhiều loại laser, chỉ nên tính trung bình cho cùng một laser", "the table mixes lasers; average only readings from one laser"));
    } else kq.textContent = MP.t("Ghi ít nhất 2 lần đo để tính λ trung bình và sai số.", "Record at least 2 readings to work out the mean λ and its error.");
  }
  function capNhat() {
    $("D-ra").textContent = MP.so(D(), 2) + " m";
    $("n-ra").textContent = n() + " " + MP.t("khoảng vân", n() > 1 ? "spacings" : "spacing");
    ve(); doThi();
  }
  ["laser", "a", "D", "n"].forEach(function (id) { $(id).addEventListener("input", capNhat); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { capNhat(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ctxDt = MP.ve(dt, 640, 220); capNhat(); });
  capNhat(); bang();
})();
