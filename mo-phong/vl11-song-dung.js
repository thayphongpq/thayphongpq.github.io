/* Sóng dừng trên dây (Vật lí 11, Bài 13). Dây hai đầu cố định, một đầu nối cần rung. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.78, MU = 0.004, L = 1.0, A0 = 1.0, BETA = 0.035, X0 = 70, PX = 470, YD = 150;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260), pha = 0, truoc = 0, dungLai = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const tanSo = function () { return +$("f").value; }, khoi = function () { return +$("m").value / 1000; };
  const vSong = function () { return Math.sqrt(khoi() * G / MU); };
  // sin của số phức (a + ib)
  function sinC(a, b) { return [Math.sin(a) * Math.cosh(b), Math.cos(a) * Math.sinh(b)]; }
  function chia(p, q) { const d = q[0] * q[0] + q[1] * q[1]; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; }
  // tỉ số biên độ phức tại vị trí x (m): sin(k(L − x)) / sin(kL), k = ω/v − iβ
  function tiSo(x, fr, v) { const kr = 2 * Math.PI * fr / v; return chia(sinC(kr * (L - x), -BETA * (L - x)), sinC(kr * L, -BETA * L)); }
  function bienDoMax(fr, v) { let m = 0; for (let i = 0; i <= 120; i++) { const q = tiSo(i / 120 * L, fr, v); m = Math.max(m, Math.hypot(q[0], q[1])); } return A0 * m; }
  function trangThai() {
    const fr = tanSo(), v = vSong(), lam = v / fr, n = Math.round(2 * L / lam), Am = bienDoMax(fr, v);
    return { fr: fr, v: v, lam: lam, n: n, Am: Am, ro: n >= 1 && Am > 8 * A0 };
  }
  function ve() {
    const c = ctx, s = trangThai(), tl = Math.min(3, 95 / Math.max(s.Am, 1));
    MP.nen(c, 640, 300);
    // cần rung
    MP.bong(c, .6); const g = c.createLinearGradient(0, YD - 40, 0, YD + 60); g.addColorStop(0, "#43607f"); g.addColorStop(1, "#22364d");
    c.fillStyle = g; c.beginPath(); c.roundRect(14, YD - 30, 46, 120, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#56e07a"; c.font = "700 12px Consolas, monospace"; c.textAlign = "center"; c.fillText(f(s.fr, 1), 37, YD + 52); c.fillText("Hz", 37, YD + 68);
    // ròng rọc, quả nặng
    const xp = X0 + L * PX;
    // bàn gỗ ở đầu dây, giá kẹp ròng rọc ở mép bàn
    const gb = c.createLinearGradient(0, 248, 0, 262); gb.addColorStop(0, "#d1a36b"); gb.addColorStop(1, "#8f6237"); c.fillStyle = gb; c.fillRect(xp - 90, 248, 108, 12);
    MP.kimLoai(c, xp + 6, YD + 10, 8, 240 - YD, false); c.fillStyle = "#3b434c"; c.fillRect(xp + 2, 240, 16, 8);
    const gw = c.createRadialGradient(xp + 6, YD + 6, 2, xp + 10, YD + 10, 12); gw.addColorStop(0, "#f2f5f8"); gw.addColorStop(1, "#6b7682");
    c.fillStyle = gw; c.beginPath(); c.arc(xp + 10, YD + 10, 11, 0, 7); c.fill();
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.arc(xp + 10, YD + 10, 10, -Math.PI / 2, 0); c.stroke();
    c.beginPath(); c.moveTo(xp + 20, YD + 10); c.lineTo(xp + 20, YD + 60); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .5); const q = c.createLinearGradient(xp + 6, 0, xp + 36, 0); q.addColorStop(0, "#7d8996"); q.addColorStop(.45, "#eef2f6"); q.addColorStop(1, "#6b7682");
    c.fillStyle = q; c.beginPath(); c.roundRect(xp + 6, YD + 60, 28, 34, 4); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(f(khoi() * 1000, 0) + " g", xp + 40, YD + 82);
    c.fillStyle = "#3b434c"; c.beginPath(); c.arc(xp + 10, YD + 10, 4, 0, 7); c.fill();
    // thước dưới dây
    c.fillStyle = "rgba(23,40,59,.55)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 10; i++) { const u = X0 + i / 10 * PX; c.fillRect(u, 268, 1, i % 5 ? 5 : 9); if (i % 5 === 0) c.fillText(f(i / 10, 1) + " m", u, 290); }
    c.fillRect(X0, 268, PX, 1);
    // đường bao (biên độ) nét đứt
    c.strokeStyle = "rgba(42,93,143,.35)"; c.setLineDash([5, 5]);
    [1, -1].forEach(function (dau) {
      c.beginPath(); for (let i = 0; i <= 200; i++) { const x = i / 200 * L, r = tiSo(x, s.fr, s.v), yy = YD - dau * A0 * Math.hypot(r[0], r[1]) * tl; if (i) c.lineTo(X0 + x * PX, yy); else c.moveTo(X0 + x * PX, yy); } c.stroke();
    });
    c.setLineDash([]);
    // dây
    const cs = Math.cos(pha), sn = Math.sin(pha);
    c.strokeStyle = "#c8441b"; c.lineWidth = 3; c.beginPath();
    for (let i = 0; i <= 300; i++) { const x = i / 300 * L, r = tiSo(x, s.fr, s.v), yy = YD - A0 * (r[0] * cs - r[1] * sn) * tl; if (i) c.lineTo(X0 + x * PX, yy); else c.moveTo(X0 + x * PX, yy); }
    c.lineTo(xp + 10, YD); c.stroke(); c.lineWidth = 1;
    { const r0 = tiSo(0, s.fr, s.v), y0 = YD - A0 * (r0[0] * cs - r0[1] * sn) * tl;
      c.strokeStyle = "#8a95a1"; c.lineWidth = 4; c.beginPath(); c.moveTo(60, YD); c.lineTo(X0, y0); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "#3b434c"; c.beginPath(); c.arc(X0, y0, 3.5, 0, 7); c.fill(); }
    // nút sóng khi có sóng dừng rõ
    if (s.ro) {
      c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      for (let j = 0; j <= s.n; j++) { const x = L - j * L / s.n, u = X0 + x * PX; c.beginPath(); c.arc(u, YD, 4.5, 0, 7); c.fill(); }
      c.fillStyle = "#0b7a75"; c.fillText(MP.t("N: nút · B: bụng", "N: node · B: antinode"), 320, 30);
      for (let j = 0; j < s.n && s.n <= 8; j++) { const u = X0 + (L - (j + 0.5) * L / s.n) * PX; c.fillText("B", u, YD - Math.min(95, s.Am * tl) - 8); }
    }
    c.textAlign = "left";
    $("so-lieu").innerHTML = "<div><small>v</small><b>" + f(s.v, 1) + " m/s</b></div><div><small>λ = v/f</small><b>" + f(s.lam, 3) + " m</b></div><div><small>2L/λ</small><b>" + f(2 * L / s.lam, 2) + "</b></div><div><small>" + MP.t("Biên độ bụng", "Antinode amplitude") + "</small><b>" + f(s.Am, 0) + " mm</b></div>";
  }
  function doThi() {
    const c = ctxDt, v = vSong(), d = [], fNow = tanSo();
    MP.nenDoThi(c, 640, 260);
    for (let fr = 5; fr <= 60.001; fr += 0.1) d.push([fr, Math.min(40, bienDoMax(fr, v))]);
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 200 }, { xMin: 5, xMax: 60, yMin: 0, yMax: 40, tenX: "f (Hz)", tenY: MP.t("A bụng (mm)", "A (mm)") },
      [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }, { kieu: "diem", diem: [[fNow, Math.min(40, bienDoMax(fNow, v))]], mau: "#c8441b", r: 6 }]);
    const f1 = v / (2 * L);
    $("kq-dt").innerHTML = "<span class='vi'>Các đỉnh nằm ở f<sub>n</sub> = n·v/(2L) = n × " + f(f1, 2) + " Hz.</span><span class='en'>The peaks are at f<sub>n</sub> = n v/(2L) = n × " + MP.so(f1, 2).replace(",", ".") + " Hz.</span>";
  }
  function ghi() {
    const s = trangThai();
    if (!s.ro) { $("kq").innerHTML = "<span class='vi'>Chưa có sóng dừng rõ. Chỉnh tần số tới khi bụng sóng rung mạnh nhất rồi ghi.</span><span class='en'>There is no clear standing wave yet. Adjust the frequency until the antinodes vibrate most strongly, then record.</span>"; return; }
    du.push({ m: khoi() * 1000, f: s.fr, n: s.n }); $("kq").textContent = ""; bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const lam = 2 * L / d.n, tr = document.createElement("tr");
      [String(i + 1), f(d.m, 0), f(d.f, 1), String(d.n), f(lam, 3), f(lam * d.f, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("f-ra").textContent = f(tanSo(), 1) + " Hz"; $("m-ra").textContent = f(khoi() * 1000, 0) + " g"; doThi(); if (dungLai) ve(); }
  function vong(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    if (!dungLai) { pha += h * 2 * Math.PI * 0.8; ve(); }
    requestAnimationFrame(vong);
  }
  ["f", "m"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("dung").addEventListener("click", function () { dungLai = !dungLai; });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); nhan(); ve(); });
  nhan(); bang(); ve(); truoc = performance.now(); requestAnimationFrame(vong);
})();
