/* Điện trường của điện tích điểm, nguyên lí chồng chất, đường sức điện (Vật lí 11, Bài 17). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const K = 9e9, PX = 20, W = 640, H = 320, OX = 320, OY = 160; // 20 px = 1 cm
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function dien() {
    const ds = [{ q: +$("q1").value, x: -4, y: 0 }];
    if ($("hai").checked) ds.push({ q: +$("q2").value, x: 4, y: 0 });
    return ds.filter(function (d) { return d.q !== 0; });
  }
  function E(ds, x, y) { // x, y theo cm; trả về V/m
    let ex = 0, ey = 0;
    ds.forEach(function (d) { const rx = (x - d.x) / 100, ry = (y - d.y) / 100, r2 = rx * rx + ry * ry, r = Math.sqrt(r2), e = K * d.q * 1e-9 / r2; ex += e * rx / r; ey += e * ry / r; });
    return [ex, ey];
  }
  const cm = function (px, py) { return [(px - OX) / PX, (OY - py) / PX]; };
  function duongSuc(c, ds) {
    c.strokeStyle = "rgba(42,93,143,.55)"; c.fillStyle = "rgba(42,93,143,.75)"; c.lineWidth = 1.4;
    const coDuong = ds.some(function (d) { return d.q > 0; });
    ds.forEach(function (d) {
      if ((d.q > 0) !== coDuong) return;
      const n = Math.max(6, Math.round(Math.abs(d.q) * 1.6)), dau = coDuong ? 1 : -1;
      for (let k = 0; k < n; k++) {
        const g = 2 * Math.PI * (k + .5) / n; let px = OX + d.x * PX + 12 * Math.cos(g), py = OY - d.y * PX - 12 * Math.sin(g);
        c.beginPath(); c.moveTo(px, py); let muiTen = null;
        for (let i = 0; i < 700; i++) {
          const p = cm(px, py), e = E(ds, p[0], p[1]), m = Math.hypot(e[0], e[1]) || 1;
          px += dau * 3 * e[0] / m; py -= dau * 3 * e[1] / m; c.lineTo(px, py);
          if (i === 30) muiTen = [px, py, Math.atan2(-e[1], e[0])];
          if (px < -10 || px > W + 10 || py < -10 || py > H + 10) break;
          if (ds.some(function (o) { return o !== d && Math.hypot(px - (OX + o.x * PX), py - (OY - o.y * PX)) < 10; })) break;
        }
        c.stroke();
        if (muiTen) { c.save(); c.translate(muiTen[0], muiTen[1]); c.rotate(muiTen[2]); c.beginPath(); c.moveTo(6, 0); c.lineTo(-4, -4); c.lineTo(-4, 4); c.fill(); c.restore(); }
      }
    });
    c.lineWidth = 1;
  }
  function muiTen(c, x1, y1, x2, y2, mau, day) {
    const g = Math.atan2(y2 - y1, x2 - x1);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = day; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(g) * 8, y2 - Math.sin(g) * 8); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 13 * Math.cos(g - .4), y2 - 13 * Math.sin(g - .4)); c.lineTo(x2 - 13 * Math.cos(g + .4), y2 - 13 * Math.sin(g + .4)); c.fill();
  }
  function soLieu() {
    const ds = dien(), x = +$("x").value, y = +$("y").value, e = E(ds, x, y), Em = Math.hypot(e[0], e[1]);
    const r1 = Math.hypot(x + 4, y), E1 = K * Math.abs(+$("q1").value) * 1e-9 / Math.pow(r1 / 100, 2);
    const gan = [-4].concat($("hai").checked ? [4] : []).some(function (cx) { return Math.hypot(x - cx, y) < 0.6; });
    return { gan: gan, ds: ds, x: x, y: y, e: e, Em: gan ? NaN : Em, r1: r1, E1: E1, q1: +$("q1").value, q2: $("hai").checked ? +$("q2").value : 0 };
  }
  const dep = function (v) { if (!isFinite(v)) return "–"; if (v === 0) return "0"; const mu = Math.floor(Math.log10(Math.abs(v))); return f(v / Math.pow(10, mu), 2) + "·10" + String(mu).split("").map(function (ch) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"["0123456789".indexOf(ch)] || "⁻"; }).join(""); };
  function ve() {
    const c = ctx, s = soLieu();
    MP.nen(c, W, H);
    if ($("ds").checked && s.ds.length) duongSuc(c, s.ds);
    // điện tích
    [{ q: s.q1, x: -4, ten: "q₁" }].concat($("hai").checked ? [{ q: s.q2, x: 4, ten: "q₂" }] : []).forEach(function (d) {
      const X = OX + d.x * PX, g = c.createRadialGradient(X - 4, OY - 4, 2, X, OY, 14);
      g.addColorStop(0, "#fff"); g.addColorStop(1, d.q > 0 ? "#c8441b" : d.q < 0 ? "#2a5d8f" : "#8a96a3");
      MP.bong(c); c.fillStyle = g; c.beginPath(); c.arc(X, OY, 14, 0, 7); c.fill(); MP.bong(c, 0);
      c.fillStyle = "#fff"; c.font = "700 18px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(d.q > 0 ? "+" : d.q < 0 ? "−" : "0", X, OY + 6);
      c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(d.ten + " = " + f(d.q, 1) + " nC", X, OY + 34);
    });
    // điểm M và vectơ E
    const MX = OX + s.x * PX, MY = OY - s.y * PX;
    if (s.gan) { c.fillStyle = "#c8441b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("M trùng điện tích: dời M ra xa hơn", "M is on a charge: move M away"), 14, 44, 400); }
    else if (s.Em > 0) { const L = Math.min(110, 18 + 26 * Math.log10(1 + s.Em / 1e3)); muiTen(c, MX, MY, MX + L * s.e[0] / s.Em, MY - L * s.e[1] / s.Em, "#0b7a75", 3.5); }
    c.fillStyle = "#17283b"; c.beginPath(); c.arc(MX, MY, 5, 0, 7); c.fill();
    c.font = "italic 700 15px Cambria, serif"; c.textAlign = "left"; c.fillText("M", MX + 8, MY + 16);
    c.fillStyle = "#0b7a75"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText("E = " + dep(s.Em) + " V/m", 14, 22);
    // thước 1 cm
    c.fillStyle = "#17283b"; c.fillRect(W - 60, H - 16, PX * 2, 2); c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("2 cm", W - 40, H - 22);
    $("so-lieu").innerHTML = "<div><small>r₁ = q₁M</small><b>" + f(s.r1, 2) + " cm</b></div><div><small>E₁ = k|q₁|/r₁²</small><b>" + dep(s.E1) + " V/m</b></div><div><small>" + MP.t("E tổng hợp tại M", "Resultant E at M") + "</small><b>" + dep(s.Em) + " V/m</b></div>";
    return s;
  }
  function doThi(s) {
    const q = Math.abs(s.q1), d = [];
    for (let r = 1; r <= 15; r += 0.1) d.push([r, K * q * 1e-9 / Math.pow(r / 100, 2) / 1e3]);
    const yM = Math.max(10, K * q * 1e-9 / 0.0004 / 1e3);
    const ds = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    if (du.length) ds.push({ kieu: "diem", diem: du.filter(function (z) { return z.q2 === 0 && Math.abs(z.q1) === q; }).map(function (z) { return [z.r1, z.Em / 1e3]; }), mau: "#0b7a75", r: 5 });
    if (s.q2 === 0 && s.r1 >= 1 && !s.gan) ds.push({ kieu: "diem", diem: [[s.r1, s.Em / 1e3]], mau: "#c8441b", r: 6 });
    MP.doThi(ctxDt, { x: 70, y: 16, w: 550, h: 200 }, { xMin: 0, xMax: 15, yMin: 0, yMax: yM, tenX: "r (cm)", tenY: "E₁ (10³ V/m)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>Đường cong E = k|q₁|/r²: khoảng cách tăng gấp đôi thì cường độ điện trường giảm 4 lần." + (s.q2 !== 0 ? " Khi có q₂, E tại M là tổng vectơ E₁ + E₂ nên điểm M không nằm trên đường này." : "") + "</span><span class='en'>The curve E = k|q₁|/r²: doubling the distance makes the field strength 4 times smaller." + (s.q2 !== 0 ? " With q₂ present, E at M is the vector sum E₁ + E₂, so M is not on this curve." : "") + "</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.q1, 1), f(z.q2, 1), f(z.r1, 2), dep(z.E1), dep(z.Em)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() {
    $("q1-ra").textContent = f(+$("q1").value, 1) + " nC"; $("q2-ra").textContent = f(+$("q2").value, 1) + " nC";
    $("x-ra").textContent = f(+$("x").value, 1) + " cm"; $("y-ra").textContent = f(+$("y").value, 1) + " cm";
    $("q2").disabled = !$("hai").checked; doThi(ve());
  }
  ["q1", "q2", "x", "y"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  ["hai", "ds"].forEach(function (id) { $(id).addEventListener("change", nhan); });
  $("ghi").addEventListener("click", function () { const s = soLieu(); if (!s.gan) du.push(s); bang(); nhan(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); nhan(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  $("ds").checked = true;
  nhan(); bang();
})();
