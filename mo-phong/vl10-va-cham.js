/* Va chạm trên đệm khí – bảo toàn động lượng (Vật lí 10, Bài 29, 30). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const PX = 500, X0 = 50, YM = 170, RONG = 0.10, D = 0.020, cv = $("cv"), du = [];
  let ctx = MP.ve(cv, 640, 300), chay = null;
  const m1 = function () { return +$("m1").value; }, m2 = function () { return +$("m2").value; }, v1 = function () { return +$("v1").value; };
  const e = function () { return $("kieu").value === "dh" ? 1 : 0; };
  function xe(c, x, m, mau, nhan, ben) {
    const w = RONG * PX, h = 26 + m * 30, l = X0 + x * PX - w / 2;
    MP.bong(c); const g = c.createLinearGradient(0, YM - h, 0, YM); g.addColorStop(0, mau[0]); g.addColorStop(1, mau[1]);
    c.fillStyle = g; c.beginPath(); c.roundRect(l, YM - h, w, h, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#22364d"; c.fillRect(X0 + x * PX - 2, YM - h - 22, 4, 22);
    c.fillStyle = "#fff"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(nhan, X0 + x * PX, YM - h / 2 + 5);
    // đầu va chạm: lò xo lá (đàn hồi) hoặc băng dính gai (mềm)
    const bx = ben > 0 ? l + w : l;
    if (e()) { c.strokeStyle = "#6b7682"; c.lineWidth = 2; c.beginPath(); c.arc(bx + ben * 2, YM - h / 2, 8, -Math.PI / 2, Math.PI / 2, ben < 0); c.stroke(); c.lineWidth = 1; }
    else { c.fillStyle = "#3b434c"; c.fillRect(ben > 0 ? bx : bx - 4, YM - h / 2 - 9, 4, 18); }
  }
  function ve(x1, x2) {
    const c = ctx; MP.nen(c, 640, 300, 270);
    MP.kimLoai(c, X0 - 20, YM, 560, 16, true);
    c.fillStyle = "#9aa7b4"; for (let i = 0; i < 54; i++) c.fillRect(X0 - 10 + i * 10.2, YM + 6, 3, 3);
    c.fillStyle = "#5b6877"; c.fillRect(X0, YM + 16, 10, 254 - YM); c.fillRect(X0 + 500, YM + 16, 10, 254 - YM);
    c.fillStyle = "#17283b"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 10; i++) { c.fillRect(X0 + i * 0.1 * PX, YM + 18, 1, 5); c.fillText(MP.so(i / 10, 1), X0 + i * 0.1 * PX, YM + 36); }
    [[0.30, "1"], [0.85, "2"]].forEach(function (g) {
      const gx = X0 + g[0] * PX; c.fillStyle = "#22364d"; c.beginPath(); c.roundRect(gx - 7, YM - 110, 14, 40, 4); c.fill();
      c.fillStyle = "#6cf08a"; c.beginPath(); c.arc(gx, YM - 100, 3.5, 0, 7); c.fill();
      c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Cổng " + g[1], "Gate " + g[1]), gx, YM - 116);
    });
    xe(c, x1, m1(), ["#3d7fc1", "#1d4f80"], "1", 1); xe(c, x2, m2(), ["#f07a4f", "#a3320f"], "2", -1);
  }
  function nhan() {
    $("m1-ra").textContent = MP.so(m1() * 1000, 0) + " g"; $("m2-ra").textContent = MP.so(m2() * 1000, 0) + " g"; $("v1-ra").textContent = MP.so(v1(), 2) + " m/s";
    if (!chay) ve(0.12, 0.62);
  }
  ["m1", "m2", "v1"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("kieu").addEventListener("change", nhan);
  function doV(v) { if (Math.abs(v) < 1e-6) return 0; const t = Math.round(D / Math.abs(MP.gauss(v, 0.002 * Math.abs(v))) * 1000) / 1000; return Math.sign(v) * D / t; }
  function tha() {
    if (chay) return;
    const s = C.vaCham(m1(), v1(), m2(), 0, e());
    chay = { m1: m1(), m2: m2(), v1: v1(), e: e(), sau: s, x1: 0.12, x2: 0.62, u1: v1(), u2: 0, cham: false, truoc: performance.now(),
      d1: doV(v1()), d1s: doV(s[0]), d2s: doV(s[1]) };
    $("tha").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, h = Math.min(0.05, (now - d.truoc) / 1000); d.truoc = now;
    d.x1 += d.u1 * h; d.x2 += d.u2 * h;
    if (!d.cham && d.x2 - d.x1 <= RONG) { d.cham = true; d.x1 = d.x2 - RONG; d.u1 = d.sau[0]; d.u2 = d.sau[1]; }
    ve(d.x1, d.x2);
    const het = d.x2 > 1.0 - RONG / 2 || d.x1 < RONG / 2 || (d.cham && Math.abs(d.u2) < 1e-6 && Math.abs(d.u1) < 1e-6);
    if (!het) { requestAnimationFrame(khung); return; }
    du.push(d); chay = null; $("tha").disabled = false; bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const pT = d.m1 * d.d1, pS = d.m1 * d.d1s + d.m2 * d.d2s, wT = d.m1 * d.d1 * d.d1 / 2, wS = (d.m1 * d.d1s * d.d1s + d.m2 * d.d2s * d.d2s) / 2;
      const tr = document.createElement("tr");
      [String(i + 1), d.e ? MP.t("đàn hồi", "elastic") : MP.t("mềm", "inelastic"), MP.so(d.m1, 2), MP.so(d.m2, 2), MP.so(d.d1, 3), MP.so(d.d1s, 3), MP.so(d.d2s, 3), MP.so(pT, 4), MP.so(pS, 4), MP.so(wT * 1000, 1), MP.so(wS * 1000, 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/(\d),(\d)/g, "$1.$2") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const d = du[du.length - 1];
    if (!d) { $("kq").textContent = ""; return; }
    const pT = d.m1 * d.d1, pS = d.m1 * d.d1s + d.m2 * d.d2s, wT = d.m1 * d.d1 * d.d1 / 2, wS = (d.m1 * d.d1s * d.d1s + d.m2 * d.d2s * d.d2s) / 2;
    $("kq").innerHTML = "<span class='vi'>Lần cuối: động lượng lệch " + MP.so(Math.abs(pS / pT - 1) * 100, 1) + " %; động năng sau / trước = " + MP.so(wS / wT * 100, 0) + " %.</span>" +
      "<span class='en'>Last trial: momentum differs by " + MP.so(Math.abs(pS / pT - 1) * 100, 1).replace(",", ".") + " %; kinetic energy after / before = " + MP.so(wS / wT * 100, 0) + " %.</span>";
  }
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { bang(); if (!chay) ve(0.12, 0.62); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); if (!chay) ve(0.12, 0.62); });
  nhan(); bang();
})();
