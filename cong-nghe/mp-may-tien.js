(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d");
  var iN = document.getElementById("n"), iT = document.getElementById("t"), iS = document.getElementById("s");
  var D0 = 40, L = 120, tron = [], dao = null, goc = 0, phoi = [], luot = 0, nham = 0.2;
  var K = 4.2, X0 = 250, Y0 = 170; // 1 mm = 4.2 px
  function moi() { tron = []; for (var i = 0; i <= L; i++) tron.push(D0); dao = null; luot = 0; phoi = []; ghi(); }
  function ghi() {
    var n = Number(iN.value), D = Math.min.apply(null, tron), Dl = tron[0];
    document.getElementById("nv").textContent = n + " vòng/phút";
    var v = Math.PI * Dl * n / 1000, s = Number(iS.value), tg = L / (s * n);
    document.getElementById("kq").textContent = "Đường kính hiện tại Ø" + Dl.toLocaleString("vi-VN") + " mm · tốc độ cắt v = " + v.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) +
      " m/phút · thời gian một lượt dài " + L + " mm: " + (tg * 60).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " giây · số lượt đã cắt: " + luot;
  }
  function ve() {
    c.clearRect(0, 0, cv.width, cv.height);
    // ụ trước, mâm cặp, ụ sau
    c.fillStyle = "#475569"; c.fillRect(60, 80, 150, 180); c.fillStyle = "#334155"; c.fillRect(200, Y0 - 70, 50, 140);
    c.fillStyle = "#fff"; c.font = "bold 14px Segoe UI, Arial"; c.fillText("Ụ trước", 100, 100); c.fillStyle = "#0f172a"; c.fillText("Mâm cặp", 192, Y0 + 92);
    c.fillStyle = "#475569"; c.fillRect(X0 + L * K + 20, Y0 - 30, 110, 60); c.beginPath(); c.moveTo(X0 + L * K + 20, Y0 - 12); c.lineTo(X0 + L * K, Y0); c.lineTo(X0 + L * K + 20, Y0 + 12); c.fill();
    c.fillStyle = "#0f172a"; c.fillText("Ụ sau", X0 + L * K + 50, Y0 + 50);
    // phôi (nhìn cạnh), vạch xoay biểu thị quay
    for (var i = 0; i < L; i++) {
      var r = tron[i] / 2 * K, x = X0 + i * K;
      var g = c.createLinearGradient(0, Y0 - r, 0, Y0 + r); g.addColorStop(0, "#cbd5e1"); g.addColorStop(0.45, "#f8fafc"); g.addColorStop(1, "#64748b");
      c.fillStyle = g; c.fillRect(x, Y0 - r, K + 0.5, 2 * r);
      if (tron[i] < D0 && ((i + Math.floor(goc)) % Math.max(2, Math.round(Number(iS.value) * 20))) === 0) { c.fillStyle = "rgba(15,23,42,0.18)"; c.fillRect(x, Y0 - r, 1, 2 * r); }
    }
    c.strokeStyle = "rgba(15,23,42,0.35)"; c.lineWidth = 1; c.setLineDash([8, 4, 2, 4]); c.beginPath(); c.moveTo(X0 - 10, Y0); c.lineTo(X0 + L * K + 10, Y0); c.stroke(); c.setLineDash([]);
    // mũi tên quay
    c.strokeStyle = "#dc2626"; c.lineWidth = 3; c.beginPath(); c.arc(X0 + 90, Y0, D0 / 2 * K + 14, -2.4, -0.8); c.stroke(); var ga = -0.8; c.beginPath(); c.moveTo(X0 + 90 + (D0 / 2 * K + 14) * Math.cos(ga), Y0 + (D0 / 2 * K + 14) * Math.sin(ga)); c.lineTo(X0 + 90 + (D0 / 2 * K + 6) * Math.cos(ga - 0.15), Y0 + (D0 / 2 * K + 6) * Math.sin(ga - 0.15)); c.lineTo(X0 + 90 + (D0 / 2 * K + 22) * Math.cos(ga - 0.15), Y0 + (D0 / 2 * K + 22) * Math.sin(ga - 0.15)); c.fillStyle = "#dc2626"; c.fill();
    c.fillStyle = "#dc2626"; c.font = "bold 14px Segoe UI, Arial"; c.fillText("n (phôi quay)", X0 + 60, Y0 - D0 / 2 * K - 22);
    // dao tiện
    var dx = dao ? dao.x : L + 2, rd = (dao ? dao.D : Math.min.apply(null, tron)) / 2 * K;
    var tx = X0 + dx * K, ty = Y0 + rd;
    c.fillStyle = "#b45309"; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + 18, ty + 30); c.lineTo(tx + 18, ty + 70); c.lineTo(tx - 12, ty + 70); c.lineTo(tx - 12, ty + 22); c.closePath(); c.fill();
    c.fillStyle = "#0f172a"; c.fillText("Dao tiện", tx + 26, ty + 45);
    if (dao) { c.strokeStyle = "#2563eb"; c.lineWidth = 3; c.beginPath(); c.moveTo(tx + 30, ty + 64); c.lineTo(tx - 30, ty + 64); c.stroke(); c.fillStyle = "#2563eb"; c.fillText("s (dao tiến)", tx - 118, ty + 68); }
    // phoi
    c.strokeStyle = "#a16207"; c.lineWidth = 2;
    phoi.forEach(function (p) { c.beginPath(); c.arc(p.x, p.y, 6, p.a, p.a + 4); c.stroke(); });
  }
  function buoc() {
    var n = Number(iN.value);
    goc += n / 300;
    if (dao) {
      var buocX = Number(iS.value) * n / 600; // mm mỗi khung (giả lập nhanh)
      for (var k = 0; k < buocX && dao.x > 0; k += 0.5) { dao.x -= 0.5; var j = Math.max(0, Math.floor(dao.x)); if (tron[j] > dao.D) tron[j] = dao.D; }
      if (Math.random() < 0.5) phoi.push({ x: X0 + dao.x * K, y: Y0 + dao.D / 2 * K + 10, a: Math.random() * 6, vy: 1 + Math.random() * 2, vx: Math.random() * 2 - 1 });
      if (dao.x <= 0) { dao = null; luot++; ghi(); }
    }
    phoi.forEach(function (p) { p.y += p.vy; p.x += p.vx; p.a += 0.2; });
    phoi = phoi.filter(function (p) { return p.y < 335; }).slice(-60);
    ve(); requestAnimationFrame(buoc);
  }
  document.getElementById("chay").addEventListener("click", function () {
    if (dao) return;
    var D = Math.min.apply(null, tron) - 2 * Number(iT.value);
    if (D < 10) { document.getElementById("kq").textContent = "Phôi đã quá nhỏ (dưới Ø10 mm). Bấm \"Phôi mới Ø40\"."; return; }
    dao = { x: L, D: D };
  });
  document.getElementById("moi").addEventListener("click", moi);
  [iN, iT, iS].forEach(function (e) { e.addEventListener("input", ghi); e.addEventListener("change", ghi); });
  moi(); buoc();
})();
