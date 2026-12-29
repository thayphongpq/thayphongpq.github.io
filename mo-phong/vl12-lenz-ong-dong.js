/* Định luật Lenz – nam châm rơi trong ống nhựa và ống kim loại (Vật lí 12, Bài 16). Tự viết cho Góc Lý - Tin.
   Lực cản do dòng điện xoáy cảm ứng trong ống thành mỏng (gần đúng lưỡng cực từ): F = k·v, k = 45·μ0²·m²·σ·w / (1024·R⁴). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.78, MU0 = 4e-7 * Math.PI, L = 1.0, Y1 = 0.10, Y2 = 0.90;          // ống dài 1 m, hai cổng quang ở 10 cm và 90 cm
  const D_NC = 0.012, H_NC = 0.012, BR = 1.2, RHO_NC = 7500, R_TRONG = 0.0075;    // nam châm NdFeB 12 mm × 12 mm, ống đường kính trong 15 mm
  const V_NC = Math.PI * D_NC * D_NC / 4 * H_NC, M_NC = RHO_NC * V_NC, MOMEN = BR / MU0 * V_NC;
  const SIGMA = { dong: 5.96e7, nhom: 3.77e7 }, TEN = { dong: ["Ống đồng", "Copper tube"], nhom: ["Ống nhôm", "Aluminium tube"] };
  const W = 640, H = 460, TOP = 40, PX = 380, X_NHUA = 200, X_KL = 440, cv = $("cv"), du = [];
  let ctx = MP.ve(cv, W, H), chay = null, tg = 0, truoc = 0;
  const vatLieu = function () { return $("vl").value; }, beDay = function () { return +$("w").value / 1000; }, toc = function () { return +$("toc").value; };
  function heSo() { const w = beDay(), R = R_TRONG + w / 2; return 45 * MU0 * MU0 * MOMEN * MOMEN * SIGMA[vatLieu()] * w / (1024 * Math.pow(R, 4)); }
  function vGioiHan() { return M_NC * G / heSo(); }
  // vị trí và vận tốc theo thời gian (giải đúng): ống nhựa rơi tự do; ống kim loại v = vt(1 − e^(−t/τ))
  function nhua(t) { return { y: G * t * t / 2, v: G * t }; }
  function kimLoai(t, vt, tau) { const e = Math.exp(-t / tau); return { y: vt * (t - tau * (1 - e)), v: vt * (1 - e) }; }
  function tQua(y, vt, tau) { // thời điểm ống kim loại tới y (Newton)
    let t = y / vt; for (let i = 0; i < 30; i++) { const s = kimLoai(t, vt, tau); t -= (s.y - y) / Math.max(s.v, 1e-9); } return t;
  }
  function chu(x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; }
  function muiTen(c, x, y1, y2, mau, nhan) {
    if (Math.abs(y2 - y1) < 3) return; const s = Math.sign(y2 - y1);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y2 - s * 8); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x, y2); c.lineTo(x - 6, y2 - s * 10); c.lineTo(x + 6, y2 - s * 10); c.closePath(); c.fill();
    c.font = "italic 700 13px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText(nhan, x + 8, (y1 + y2) / 2 + 4);
  }
  function ong(c, x, kimloai) {
    const w = 34, g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    if (kimloai === "dong") { g.addColorStop(0, "#8a4a22"); g.addColorStop(.35, "#f0b07a"); g.addColorStop(.6, "#c97a45"); g.addColorStop(1, "#6e3818"); }
    else if (kimloai === "nhom") { g.addColorStop(0, "#7d8996"); g.addColorStop(.35, "#eef2f6"); g.addColorStop(.6, "#c3ccd5"); g.addColorStop(1, "#6b7682"); }
    else { g.addColorStop(0, "rgba(170,195,215,.55)"); g.addColorStop(.35, "rgba(250,252,255,.55)"); g.addColorStop(1, "rgba(150,175,200,.55)"); }
    MP.bong(c, .5); c.fillStyle = g; c.fillRect(x - w / 2, TOP, w, L * PX); MP.bong(c, 0);
    c.strokeStyle = kimloai ? "rgba(60,30,10,.35)" : "#8fa6bb"; c.strokeRect(x - w / 2 + .5, TOP + .5, w, L * PX);
    c.fillStyle = kimloai ? "#3b2a1c" : "#6d8296"; c.beginPath(); c.ellipse(x, TOP, w / 2, 5, 0, 0, 7); c.fill();
    c.fillStyle = "#2f3640"; c.fillRect(x - w / 2 - 3, TOP + L * PX, w + 6, 8);
  }
  function giaDo(c, x, ben) { // trụ giá đứng trên bàn, hai kẹp giữ ống
    const xr = x + ben * 62; MP.kimLoai(c, xr - 4, 16, 8, 424, false); c.fillStyle = "#3f4b57"; c.fillRect(xr - 26, 434, 52, 7);
    [TOP + 30, TOP + L * PX - 30].forEach(function (y) { MP.kimLoai(c, Math.min(xr, x) , y - 3, Math.abs(xr - x), 6, true); c.fillStyle = "#3b434c"; c.fillRect(x - 20, y - 6, 40, 12); });
  }
  function cong(c, x, y, sang) {
    c.fillStyle = "#22364d"; c.beginPath(); c.roundRect(x - 34, y - 8, 12, 16, 3); c.fill(); c.beginPath(); c.roundRect(x + 22, y - 8, 12, 16, 3); c.fill();
    c.strokeStyle = sang ? "#ffbf2e" : "rgba(235,60,40,.8)"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x - 22, y); c.lineTo(x + 22, y); c.stroke(); c.setLineDash([]);
  }
  function hop(c, x, y, ten, gt) {
    MP.bong(c); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(x, y, 140, 58, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#e7eef5"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten, x + 70, y + 14, 130);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(x + 10, y + 20, 120, 28, 4); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 17px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(gt, x + 124, y + 40);
  }
  function namCham(c, x, yPx) {
    const w = 22, h = 18; MP.bong(c, .6);
    c.fillStyle = "#2a5d8f"; c.fillRect(x - w / 2, yPx - h / 2, w, h / 2); c.fillStyle = "#c8441b"; c.fillRect(x - w / 2, yPx, w, h / 2); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 8px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("S", x, yPx - 2); c.fillText("N", x, yPx + 7);
  }
  function vongDong(c, x, yPx, chieu, a) { // chiều = +1: phía trước chạy sang phải (ngược chiều kim đồng hồ khi nhìn từ trên xuống)
    c.strokeStyle = "rgba(232,120,20," + a + ")"; c.lineWidth = 2.5; c.beginPath(); c.ellipse(x, yPx, 21, 6, 0, 0, 7); c.stroke(); c.lineWidth = 1;
    const ax = x + chieu * 5, ay = yPx + 6; c.fillStyle = "rgba(232,120,20," + a + ")"; c.beginPath(); c.moveTo(ax + chieu * 6, ay); c.lineTo(ax - chieu * 3, ay - 4); c.lineTo(ax - chieu * 3, ay + 4); c.closePath(); c.fill();
  }
  function ve() {
    const c = ctx, vt = vGioiHan(), tau = M_NC / heSo(), kl = vatLieu();
    MP.nen(c, W, H, 440);
    const sN = chay ? nhua(tg) : { y: 0, v: 0 }, sK = chay ? kimLoai(tg, vt, tau) : { y: 0, v: 0 };
    const yN = Math.min(sN.y, L - 0.012), yK = Math.min(sK.y, L - 0.012); // nam châm dừng trên đệm cao su ở đáy ống
    giaDo(c, X_NHUA, -1); giaDo(c, X_KL, 1);
    ong(c, X_NHUA, null); ong(c, X_KL, kl);
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.t("Ống nhựa", "Plastic tube"), X_NHUA, 26); c.fillText(MP.t(TEN[kl][0], TEN[kl][1]) + " " + chu(beDay() * 1000, 1) + " mm", X_KL, 26);
    // đồng hồ đo thời gian giữa hai cổng
    const thoi = function (s, ytq) { if (!chay || s.y < Y1) return 0; return s.y < Y2 ? tg - ytq[0] : ytq[1] - ytq[0]; };
    const tN = chay ? [Math.sqrt(2 * Y1 / G), Math.sqrt(2 * Y1 / G) + chay.dtN] : [0, 0], tK = chay ? chay.tK : [0, 0];
    [[X_NHUA, 250, 150], [X_KL, 250, 250]].forEach(function (q) {
      [Y1, Y2].forEach(function (y) { c.strokeStyle = "#1f2a35"; c.lineWidth = 1.6; c.beginPath(); const sx = q[0] + (q[0] < 320 ? 34 : -34), sy = TOP + y * PX;
        const ex = q[1] + (q[0] < 320 ? 0 : 140), ey = q[2] + (y === Y1 ? 16 : 42); c.moveTo(sx, sy); c.bezierCurveTo(q[0] < 320 ? sx + 20 : sx - 20, sy, q[0] < 320 ? ex - 30 : ex + 30, ey, ex, ey); c.stroke(); c.lineWidth = 1; });
    });
    hop(c, 250, 150, MP.t("Đồng hồ – ống nhựa", "Timer – plastic"), chu(thoi(sN, tN), 3) + " s");
    hop(c, 250, 250, MP.t("Đồng hồ – " + TEN[kl][0].toLowerCase(), "Timer – " + TEN[kl][1].toLowerCase()), chu(thoi(sK, tK), 3) + " s");
    [Y1, Y2].forEach(function (y) {
      cong(c, X_NHUA, TOP + y * PX, chay && Math.abs(sN.y - y) < 0.012); cong(c, X_KL, TOP + y * PX, chay && Math.abs(sK.y - y) < 0.012);
    });
    // nam châm (vẽ phóng to cho dễ nhìn), dòng điện xoáy và lực
    const pN = TOP + yN * PX, pK = TOP + yK * PX;
    namCham(c, X_NHUA, pN); namCham(c, X_KL, pK);
    if (chay && sK.v > 1e-4 && yK < L - 0.013) {
      const a = Math.min(1, sK.v / vt) * .95; vongDong(c, X_KL, pK + 20, 1, a); vongDong(c, X_KL, pK - 20, -1, a);
      c.fillStyle = "rgba(200,100,10," + a + ")"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(MP.t("dòng điện cảm ứng", "induced current"), X_KL - 26, pK - 26);
    }
    const kP = 46; if (yN < L - 0.013) muiTen(c, X_NHUA + 30, pN, pN + kP, "#0b7a75", "P");
    if (yK < L - 0.013) muiTen(c, X_KL + 30, pK, pK + kP, "#0b7a75", "P");
    if (chay && yK < L - 0.013) muiTen(c, X_KL + 30, pK, pK - kP * Math.min(1.2, heSo() * sK.v / (M_NC * G)), "#e07a10", "F");
    c.textAlign = "left";
    soLieu(sN, sK, vt);
  }
  function soLieu(sN, sK, vt) {
    $("so-lieu").innerHTML = "<div><small>t</small><b>" + chu(tg, 2) + " s</b></div>" +
      "<div><small>" + MP.t("v ống nhựa", "v plastic") + "</small><b>" + chu(sN.y >= L - 0.012 ? 0 : sN.v, 2) + " m/s</b></div>" +
      "<div><small>" + MP.t("v ống kim loại", "v metal") + "</small><b>" + chu(sK.y >= L - 0.012 ? 0 : sK.v, 3) + " m/s</b></div>" +
      "<div><small>" + MP.t("v giới hạn (lí thuyết)", "terminal v (theory)") + "</small><b>" + chu(vt, 3) + " m/s</b></div>";
  }
  function vong(now) {
    if (!chay) return;
    tg += Math.min(0.05, (now - truoc) / 1000) * toc(); truoc = now;
    const xongK = kimLoai(tg, chay.vt, chay.tau).y >= L - 0.012;
    ve();
    if (!xongK) { requestAnimationFrame(vong); return; }
    du.push({ vl: chay.vl, w: chay.w, tN: chay.dtN, tK: chay.dtK, vt: chay.vt }); chay.xong = true; bang(); nut();
  }
  function tha() {
    if (chay && !chay.xong) return;
    const vt = vGioiHan(), tau = M_NC / heSo(), t1 = tQua(Y1, vt, tau), t2 = tQua(Y2, vt, tau);
    const dtN = Math.round(MP.gauss(Math.sqrt(2 * Y2 / G) - Math.sqrt(2 * Y1 / G), 0.0004) * 1000) / 1000, dtK = Math.round(MP.gauss(t2 - t1, 0.002 * (t2 - t1)) * 1000) / 1000;
    chay = { vt: vt, tau: tau, tK: [t1, t1 + dtK], dtN: dtN, dtK: dtK, vl: vatLieu(), w: beDay(), xong: false }; tg = 0; truoc = performance.now(); nut(); requestAnimationFrame(vong);
  }
  function datLai() { chay = null; tg = 0; nut(); ve(); }
  function nut() { $("tha").disabled = !!(chay && !chay.xong); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(TEN[d.vl][0], TEN[d.vl][1]), chu(d.w * 1000, 1), chu(d.tN, 3), chu(d.tK, 3), chu((Y2 - Y1) / d.tK, 3), chu(d.vt, 3)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    const d = du[du.length - 1];
    $("kq").innerHTML = d ? "<span class='vi'>Lần cuối: nam châm rơi qua 80 cm trong " + TEN[d.vl][0].toLowerCase() + " chậm hơn ống nhựa " + MP.so(d.tK / d.tN, 0) + " lần. Tốc độ đo được " + MP.so((Y2 - Y1) / d.tK, 3) + " m/s gần bằng tốc độ giới hạn lí thuyết.</span><span class='en dong'>Last trial: over 80 cm the magnet took " + MP.so(d.tK / d.tN, 0) + " times longer in the " + TEN[d.vl][1].toLowerCase() + " than in the plastic one. The measured speed, " + MP.so((Y2 - Y1) / d.tK, 3).replace(",", ".") + " m/s, is close to the theoretical terminal speed.</span>" : "";
  }
  function nhan() { $("w-ra").textContent = chu(beDay() * 1000, 1) + " mm"; if (!chay || chay.xong) datLai(); }
  $("w").addEventListener("input", nhan); $("vl").addEventListener("change", nhan);
  $("tha").addEventListener("click", tha); $("lai").addEventListener("click", datLai);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  nhan(); bang();
})();
