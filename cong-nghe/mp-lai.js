(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d"), $ = function (id) { return document.getElementById(id); };
  var L = 2.6, B = 1.5, K = 40, chay = false, goc = 0;
  function so(x, n) { return x.toLocaleString("vi-VN", { maximumFractionDigits: n }); }
  function tinh() {
    var g = Number($("g").value), i = Number($("i").value), d = g / i * Math.PI / 180;
    var R = Math.abs(d) < 0.002 ? Infinity : L / Math.tan(Math.abs(d));
    var dt = Math.abs(d) < 0.002 ? 0 : Math.atan(L / (R - B / 2)), dn = Math.abs(d) < 0.002 ? 0 : Math.atan(L / (R + B / 2));
    return { g: g, i: i, d: d, R: R, dt: dt, dn: dn, ray: g / 360 * 2 * Math.PI * 8 };
  }
  function banh(x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = "#0f172a"; c.fillRect(-7, -18, 14, 36); c.restore(); }
  function ve() {
    var k = tinh(); $("gv").textContent = k.g + "°";
    $("kq").textContent = "Góc đánh lái trung bình δ = " + so(Math.abs(k.d) * 180 / Math.PI, 1) + "° · bánh trong " + so(k.dt * 180 / Math.PI, 1) + "°, bánh ngoài " + so(k.dn * 180 / Math.PI, 1) + "° · bán kính quay vòng " + (isFinite(k.R) ? so(k.R, 1) + " m" : "∞ (đi thẳng)") + " · thanh răng dịch " + so(Math.abs(k.ray), 0) + " mm";
    c.clearRect(0, 0, 1000, 460);
    // vô lăng
    c.save(); c.translate(140, 140); c.rotate(k.g * Math.PI / 180);
    c.strokeStyle = "#0f172a"; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.stroke();
    c.lineWidth = 8; c.beginPath(); c.moveTo(-70, 0); c.lineTo(70, 0); c.moveTo(0, 0); c.lineTo(0, 70); c.stroke();
    c.fillStyle = "#dc2626"; c.fillRect(-6, -78, 12, 14); c.restore();
    c.fillStyle = "#0f172a"; c.font = "bold 14px Segoe UI, Arial"; c.fillText("Vô lăng", 110, 240);
    // bánh răng – thanh răng
    var dx = k.ray / 6;
    c.fillStyle = "#94a3b8"; c.fillRect(40 + dx, 300, 220, 18);
    c.fillStyle = "#475569"; for (var t = 0; t < 22; t++) c.fillRect(44 + dx + t * 10, 296, 5, 4);
    c.save(); c.translate(150, 282); c.rotate(k.g * Math.PI / 180); c.fillStyle = "#0e7490"; c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fill();
    for (t = 0; t < 10; t++) { c.rotate(Math.PI / 5); c.fillRect(-3, 14, 6, 6); } c.restore();
    c.fillStyle = "#0f172a"; c.fillText("Bánh răng", 110, 265); c.fillText("Thanh răng", 110, 340);
    // xe nhìn từ trên
    var ox = 650, oy = 330;
    c.fillStyle = "#dbeafe"; c.fillRect(ox - B / 2 * K - 14, oy - L * K - 30, B * K + 28, L * K + 60);
    c.strokeStyle = "#2563eb"; c.lineWidth = 2; c.strokeRect(ox - B / 2 * K - 14, oy - L * K - 30, B * K + 28, L * K + 60);
    banh(ox - B / 2 * K, oy, 0); banh(ox + B / 2 * K, oy, 0);
    var s = Math.sign(k.d);
    banh(ox - B / 2 * K, oy - L * K, s > 0 ? k.dt : -k.dn); banh(ox + B / 2 * K, oy - L * K, s > 0 ? k.dn : -k.dt);
    c.fillStyle = "#0f172a"; c.fillText("Xe nhìn từ trên (bánh trước ở trên)", ox - 110, 440);
    // tâm quay và quỹ đạo
    if (isFinite(k.R) && k.R < 40) {
      var cx = ox + s * k.R * K, cy = oy;
      c.strokeStyle = "rgba(220,38,38,0.6)"; c.setLineDash([6, 6]); c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, k.R * K, 0, 7); c.stroke(); c.setLineDash([]);
      c.beginPath(); c.moveTo(ox - B / 2 * K, oy); c.lineTo(cx, cy); c.stroke();
      c.fillStyle = "#dc2626"; c.beginPath(); c.arc(cx, cy, 5, 0, 7); c.fill(); if (cx > 0 && cx < 1000) c.fillText("Tâm quay", cx - 30, cy + 22);
      if (chay) { var a = goc, px = cx - s * k.R * K * Math.cos(a), py = cy - k.R * K * Math.sin(a); c.fillStyle = "#16a34a"; c.beginPath(); c.arc(px, py, 9, 0, 7); c.fill(); goc += 0.02 * 6 / k.R; }
    }
  }
  function vong() { ve(); requestAnimationFrame(vong); }
  ["g", "i"].forEach(function (id) { $(id).addEventListener("input", function () { goc = 0; }); });
  $("chay").addEventListener("click", function () { chay = !chay; goc = 0; this.textContent = chay ? "Dừng xe" : "Cho xe chạy"; });
  vong();
})();
