(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d");
  var ip = document.getElementById("p"), iu = document.getElementById("u"), ir = document.getElementById("r"), t = 0;
  function so(x, n) { return x.toLocaleString("vi-VN", { maximumFractionDigits: n }); }
  function tinh() {
    var P = Number(ip.value) * 1e6, U = Number(iu.value) * 1e3, R = Number(ir.value);
    var I = P / U, dP = I * I * R, tl = Math.min(dP / P, 1);
    return { P: P, U: U, R: R, I: I, dP: dP, tl: tl, du: I * R };
  }
  function ve() {
    var k = tinh();
    document.getElementById("pv").textContent = ip.value + " MW";
    document.getElementById("rv").textContent = ir.value + " Ω";
    document.getElementById("kq").textContent = "I = " + so(k.I, 1) + " A · ΔP = " + (k.dP >= 1e6 ? so(k.dP / 1e6, 2) + " MW" : so(k.dP / 1e3, 1) + " kW") +
      " · hao phí " + (k.tl >= 1 ? "≥ 100 % (không truyền được!)" : so(k.tl * 100, 2) + " %") + " · nơi tiêu thụ nhận " + (k.tl >= 1 ? "0" : so((k.P - k.dP) / 1e6, 2)) + " MW";
    c.clearRect(0, 0, cv.width, cv.height);
    // nhà máy
    c.fillStyle = "#64748b"; c.fillRect(30, 150, 110, 90); c.fillRect(55, 90, 22, 60); c.fillRect(95, 105, 22, 45);
    c.fillStyle = "#0f172a"; c.font = "bold 15px Segoe UI, Arial"; c.fillText("Nhà máy điện", 35, 265);
    // biến áp tăng áp, giảm áp
    maBA(180, 170, "Tăng áp"); maBA(780, 170, "Hạ áp");
    // cột và dây
    c.strokeStyle = "#334155"; c.lineWidth = 4;
    for (var x = 300; x <= 700; x += 200) { c.beginPath(); c.moveTo(x, 250); c.lineTo(x, 110); c.moveTo(x - 25, 125); c.lineTo(x + 25, 125); c.stroke(); }
    var nong = Math.min(k.tl * 3, 1), mau = "rgb(" + Math.round(30 + 225 * nong) + "," + Math.round(64 * (1 - nong)) + "," + Math.round(175 * (1 - nong)) + ")";
    c.strokeStyle = mau; c.lineWidth = 3 + 9 * nong; c.beginPath(); c.moveTo(230, 160);
    for (x = 300; x <= 700; x += 200) c.quadraticCurveTo(x - 100, 165, x, 125);
    c.quadraticCurveTo(740, 165, 780, 160); c.stroke();
    // các chấm dòng điện chạy, tốc độ theo I
    var v = Math.min(k.I / 50, 8), n = 12;
    c.fillStyle = "#facc15";
    for (var i = 0; i < n; i++) { var s = ((t * v + i * 550 / n) % 550) / 550, px = 230 + s * 550, py = 150 + 12 * Math.sin(s * Math.PI * 6); c.beginPath(); c.arc(px, py, 5, 0, 7); c.fill(); }
    // nhiệt toả ra trên dây
    if (nong > 0.05) { c.fillStyle = "rgba(239,68,68," + (0.2 + 0.5 * nong) + ")"; c.font = "bold 18px Segoe UI, Arial"; for (i = 0; i < 4; i++) c.fillText("〰", 330 + i * 110, 95 - 8 * Math.sin(t / 10 + i)); }
    // khu dân cư
    c.fillStyle = k.tl >= 1 ? "#cbd5e1" : "#fde68a"; c.fillRect(860, 170, 45, 70); c.fillRect(915, 150, 55, 90);
    c.fillStyle = "#0f172a"; c.font = "bold 15px Segoe UI, Arial"; c.fillText("Nơi tiêu thụ", 860, 265);
    // thanh hao phí
    c.fillStyle = "#e2e8f0"; c.fillRect(230, 290, 550, 22); c.fillStyle = "#16a34a"; c.fillRect(230, 290, 550 * (1 - k.tl), 22); c.fillStyle = "#dc2626"; c.fillRect(230 + 550 * (1 - k.tl), 290, 550 * k.tl, 22);
    c.fillStyle = "#0f172a"; c.font = "14px Segoe UI, Arial"; c.fillText("Xanh: phần đến nơi tiêu thụ · Đỏ: phần hao phí trên dây", 235, 285);
    c.fillText("U = " + iu.value + " kV", 470, 60); c.fillText("R dây = " + ir.value + " Ω", 470, 80);
  }
  function maBA(x, y, ten) { c.fillStyle = "#0e7490"; c.fillRect(x, y, 50, 60); c.fillStyle = "#fff"; c.font = "bold 13px Segoe UI, Arial"; c.fillText("MBA", x + 10, y + 35); c.fillStyle = "#0f172a"; c.fillText(ten, x - 2, y + 80); }
  [ip, iu, ir].forEach(function (e) { e.addEventListener("input", ve); e.addEventListener("change", ve); });
  function vong() { t++; ve(); requestAnimationFrame(vong); }
  vong();
})();
