/* Điện trường của điện tích điểm, nguyên lí chồng chất, đường sức điện (Vật lí 11, Bài 17).
   Hình 3D: điện tích là quả cầu, đường sức quay quanh trục Ox (trục đối xứng); nút Xem 2D vẽ mặt phẳng Oxy. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const K = 9e9, PX = 20, W = 640, H = 320, OX = 320, OY = 160; // 20 px = 1 cm
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, 640, 260);
  const cam = BC.mayQuay(cv, { cx: OX, cy: OY, k: PX, yaw: 0.55, pitch: 0.38, f: 48 });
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
  /* Đường sức theo cm, vạch trong mặt phẳng Oxy. Hệ có trục đối xứng Ox nên ở 3D quay mỗi đường quanh Ox. */
  let dsDuong = [], khoaDuong = "";
  function vachDuong(ds, nuaTren) {
    const ra = [], coDuong = ds.some(function (d) { return d.q > 0; });
    ds.forEach(function (d) {
      if ((d.q > 0) !== coDuong) return;
      const n = Math.max(6, Math.round(Math.abs(d.q) * 1.6)), dau = coDuong ? 1 : -1, nn = Math.ceil(n / 2);
      for (let k = 0; k < (nuaTren ? nn + 1 : n); k++) {
        const g = nuaTren ? Math.PI * k / nn : 2 * Math.PI * (k + .5) / n;
        let x = d.x + 0.6 * Math.cos(g), y = d.y + 0.6 * Math.sin(g);
        if (nuaTren && Math.abs(y) < 1e-9) y = 0;
        const pt = [[x, y]];
        for (let i = 0; i < 900; i++) {
          const e = E(ds, x, y), m = Math.hypot(e[0], e[1]) || 1;
          x += dau * 0.15 * e[0] / m; y += dau * 0.15 * e[1] / m; pt.push([x, y]);
          if (Math.abs(x) > 17 || Math.abs(y) > 9) break;
          if (ds.some(function (o) { return o !== d && Math.hypot(x - o.x, y - o.y) < 0.5; })) break;
        }
        ra.push(pt);
      }
    });
    return ra;
  }
  function layDuong(ds) {
    const khoa = JSON.stringify(ds) + (cam.phang ? "p" : "3");
    if (khoa !== khoaDuong) { khoaDuong = khoa; dsDuong = ds.length ? vachDuong(ds, !cam.phang) : []; }
    return dsDuong;
  }
  function veDuongSuc(c, ds) {
    const quay = cam.phang ? [0] : [0, 1, 2, 3, 4, 5].map(function (k) { return k * Math.PI / 3; });
    const coDuong = ds.some(function (d) { return d.q > 0; });
    c.lineWidth = 1.4;
    layDuong(ds).forEach(function (pt) {
      const trenTruc = pt.every(function (q) { return Math.abs(q[1]) < 1e-6; });
      (trenTruc ? [0] : quay).forEach(function (phi) {
        const cp = Math.cos(phi), sp = Math.sin(phi), P = pt.map(function (q) { return cam.chieu(q[0], q[1] * cp, q[1] * sp); });
        const mo = cam.phang || phi === 0 ? .6 : Math.max(.12, .38 - P[Math.min(20, P.length - 1)].z * .015);
        c.strokeStyle = "rgba(42,93,143," + mo + ")"; c.fillStyle = "rgba(42,93,143," + Math.min(.85, mo + .2) + ")";
        c.beginPath(); c.moveTo(P[0].X, P[0].Y); for (let i = 1; i < P.length; i++) c.lineTo(P[i].X, P[i].Y); c.stroke();
        const i = Math.min(14, P.length - 2);
        if (i > 0) { const g = Math.atan2(P[i + 1].Y - P[i].Y, P[i + 1].X - P[i].X) + (coDuong ? 0 : Math.PI); c.save(); c.translate(P[i].X, P[i].Y); c.rotate(g); c.beginPath(); c.moveTo(6, 0); c.lineTo(-4, -4); c.lineTo(-4, 4); c.fill(); c.restore(); }
      });
    });
    c.lineWidth = 1;
  }
  function luoiMatPhang(c) { // mặt phẳng Oxy chứa M, ô 2 cm
    c.strokeStyle = "rgba(23,40,59,.10)"; c.lineWidth = 1;
    for (let x = -16; x <= 16; x += 2) { const A = cam.chieu(x, -8, 0), B = cam.chieu(x, 8, 0); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); }
    for (let y = -8; y <= 8; y += 2) { const A = cam.chieu(-16, y, 0), B = cam.chieu(16, y, 0); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); }
    c.strokeStyle = "rgba(23,40,59,.35)";
    [[-16, 0, 16, 0], [0, -8, 0, 8]].forEach(function (t) { const A = cam.chieu(t[0], t[1], 0), B = cam.chieu(t[2], t[3], 0); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); });
    const Ox = cam.chieu(16.6, 0, 0), Oy = cam.chieu(0, 8.6, 0);
    c.fillStyle = "rgba(23,40,59,.6)"; c.font = "italic 13px Cambria, serif"; c.textAlign = "center"; c.fillText("x", Ox.X, Ox.Y + 4); c.fillText("y", Oy.X, Oy.Y);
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
    luoiMatPhang(c);
    if ($("ds").checked && s.ds.length) veDuongSuc(c, s.ds);
    [{ q: s.q1, x: -4, ten: "q₁" }].concat($("hai").checked ? [{ q: s.q2, x: 4, ten: "q₂" }] : []).forEach(function (d) {
      const P = cam.chieu(d.x, 0, 0), r = 14 * P.s;
      MP.bong(c); BC.cau(c, P.X, P.Y, r, d.q > 0 ? "#e0623a" : d.q < 0 ? "#3f78b0" : "#a3adb8", d.q > 0 ? "#8f2a0c" : d.q < 0 ? "#173f66" : "#5d6773", false); MP.bong(c, 0);
      c.fillStyle = "#fff"; c.font = "700 " + Math.round(18 * P.s) + "px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(d.q > 0 ? "+" : d.q < 0 ? "−" : "0", P.X, P.Y + 6 * P.s);
      c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(d.ten + " = " + f(d.q, 1) + " nC", P.X, P.Y + r + 18);
    });
    const M = cam.chieu(s.x, s.y, 0);
    if (s.gan) { c.fillStyle = "#c8441b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("M trùng điện tích: dời M ra xa hơn", "M is on a charge: move M away"), 14, 44, 400); }
    else if (s.Em > 0) {
      const L = Math.min(110, 18 + 26 * Math.log10(1 + s.Em / 1e3)) / PX, N = cam.chieu(s.x + L * s.e[0] / s.Em, s.y + L * s.e[1] / s.Em, 0);
      muiTen(c, M.X, M.Y, N.X, N.Y, "#0b7a75", 3.5);
    }
    c.fillStyle = "#17283b"; c.beginPath(); c.arc(M.X, M.Y, 5, 0, 7); c.fill();
    c.font = "italic 700 15px Cambria, serif"; c.textAlign = "left"; c.fillText("M", M.X + 8, M.Y + 16);
    c.fillStyle = "#0b7a75"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText("E = " + dep(s.Em) + " V/m", 14, 22);
    c.fillStyle = "#5d6773"; c.font = "600 11px 'Be Vietnam Pro', Arial";
    c.fillText(cam.phang ? MP.t("Ô lưới 2 cm", "Grid squares: 2 cm") : MP.t("Ô lưới 2 cm · kéo trên hình để xoay", "Grid squares: 2 cm · drag to rotate"), 14, H - 12);
    $("so-lieu").innerHTML = "<div><small>r₁ = q₁M</small><b>" + f(s.r1, 2) + " cm</b></div><div><small>E₁ = k|q₁|/r₁²</small><b>" + dep(s.E1) + " V/m</b></div><div><small>" + MP.t("E tổng hợp tại M", "Resultant E at M") + "</small><b>" + dep(s.Em) + " V/m</b></div>";
    return s;
  }
  function doThi(s) {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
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
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); nhan(); });
  let truoc = 0;
  function vong(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; if (!cam.phang && cam.tuXoay) { cam.buoc(d); ve(); } requestAnimationFrame(vong); }
  cv.addEventListener("pointermove", function () { if (!cam.phang && !cam.tuXoay) ve(); });
  $("ds").checked = true;
  nhan(); bang(); nut2D(); requestAnimationFrame(vong);
})();
