(function () {
  "use strict";
  var c = document.getElementById("cv").getContext("2d"), c2 = document.getElementById("cv2").getContext("2d");
  var $ = function (id) { return document.getElementById(id); };
  var xe = null, t = 0, xong = null;
  function so(x, n) { return x.toLocaleString("vi-VN", { maximumFractionDigits: n }); }
  function ve1() {
    var F = Number($("f").value), d1 = Number($("d1").value), d2 = Number($("d2").value);
    var F1 = F * 4, S1 = Math.PI * d1 * d1 / 4, S2 = Math.PI * d2 * d2 / 4, p = F1 / S1, F2 = p * S2;
    $("fv").textContent = F + " N";
    $("kq1").textContent = "Lực lên xi lanh chính " + so(F1, 0) + " N · áp suất dầu p = " + so(p, 2) + " N/mm² (≈ " + so(p * 10, 1) + " bar) · lực ép má phanh mỗi bánh F₂ = " + so(F2, 0) + " N";
    c.clearRect(0, 0, 1000, 200);
    // bàn đạp
    c.strokeStyle = "#334155"; c.lineWidth = 8; c.beginPath(); c.moveTo(60, 40); c.lineTo(90, 150); c.stroke();
    c.fillStyle = "#0f172a"; c.fillRect(70, 145, 40, 12); c.font = "bold 14px Segoe UI, Arial"; c.fillText("Bàn đạp", 50, 185);
    c.strokeStyle = "#dc2626"; c.lineWidth = 3; c.beginPath(); c.moveTo(30, 150); c.lineTo(68, 150); c.stroke(); c.fillStyle = "#dc2626"; c.fillText("F", 18, 145);
    // xi lanh chính
    var h1 = d1 * 1.6, h2 = d2 * 1.6;
    c.fillStyle = "#cbd5e1"; c.fillRect(140, 100 - h1 / 2, 160, h1); c.fillStyle = "#64748b"; c.fillRect(150 + (F - 50) / 15, 100 - h1 / 2, 14, h1);
    c.strokeStyle = "#334155"; c.lineWidth = 4; c.beginPath(); c.moveTo(80, 100); c.lineTo(150 + (F - 50) / 15, 100); c.stroke();
    c.fillStyle = "#0f172a"; c.fillText("Xi lanh chính Ø" + d1, 150, 100 + h1 / 2 + 20);
    // ống dầu
    var dam = Math.min(p / 8, 1);
    c.fillStyle = "rgba(202,138,4," + (0.4 + 0.6 * dam) + ")"; c.fillRect(170 + (F - 50) / 15, 100 - h1 / 2 + 4, 126 - (F - 50) / 15, h1 - 8);
    c.fillRect(300, 95, 420, 10);
    // xi lanh bánh xe và đĩa
    c.fillStyle = "#cbd5e1"; c.fillRect(720, 100 - h2 / 2, 90, h2); c.fillStyle = "rgba(202,138,4," + (0.4 + 0.6 * dam) + ")"; c.fillRect(722, 100 - h2 / 2 + 4, 40, h2 - 8);
    c.fillStyle = "#b45309"; c.fillRect(762, 100 - h2 / 2, 14, h2); c.fillStyle = "#475569"; c.fillRect(780, 30, 18, 140);
    c.fillStyle = "#0f172a"; c.fillText("Xi lanh bánh xe Ø" + d2, 700, 100 + h2 / 2 + 20); c.fillText("Đĩa phanh", 805, 40); c.fillText("Má phanh", 805, 100);
    c.fillStyle = "#b45309"; c.font = "bold 15px Segoe UI, Arial"; c.fillText("p như nhau trong toàn hệ thống dầu", 360, 80);
  }
  function tinh() {
    var v = Number($("v").value) / 3.6, mu = Number($("mu").value), tp = Number($("tp").value);
    var s1 = v * tp, s2 = v * v / (2 * mu * 9.8);
    return { v: v, mu: mu, tp: tp, s1: s1, s2: s2, s: s1 + s2 };
  }
  function ve2() {
    var k = tinh(); $("vv").textContent = $("v").value + " km/h";
    if (!xe && !xong) $("kq2").textContent = "Quãng đường phản xạ " + so(k.s1, 1) + " m + quãng đường phanh " + so(k.s2, 1) + " m = quãng đường dừng " + so(k.s, 1) + " m";
    c2.clearRect(0, 0, 1000, 220);
    var tam = Math.max(40, Math.ceil(k.s * 1.25 / 20) * 20), kx = 900 / tam;
    c2.fillStyle = "#475569"; c2.fillRect(0, 140, 1000, 50); c2.strokeStyle = "#fff"; c2.setLineDash([20, 20]); c2.lineWidth = 3; c2.beginPath(); c2.moveTo(0, 165); c2.lineTo(1000, 165); c2.stroke(); c2.setLineDash([]);
    c2.fillStyle = "#0f172a"; c2.font = "12px Segoe UI, Arial";
    for (var m = 0; m <= tam; m += tam / 8) { c2.fillRect(40 + m * kx, 190, 1, 8); c2.fillText(Math.round(m) + " m", 30 + m * kx, 212); }
    // vùng
    c2.fillStyle = "rgba(245,158,11,0.5)"; c2.fillRect(40, 130, k.s1 * kx, 8); c2.fillStyle = "rgba(220,38,38,0.6)"; c2.fillRect(40 + k.s1 * kx, 130, k.s2 * kx, 8);
    c2.fillStyle = "#b45309"; c2.font = "bold 13px Segoe UI, Arial"; c2.fillText("phản xạ", 40, 124); c2.fillStyle = "#dc2626"; c2.fillText("phanh", 40 + k.s1 * kx + 4, 124);
    // chướng ngại
    c2.fillStyle = "#dc2626"; c2.font = "28px Segoe UI, Arial"; c2.fillText("⚠", 40 + k.s * kx + 4, 125);
    var x = xe ? xe.x : xong !== null ? xong : 0;
    c2.fillStyle = "#2563eb"; c2.fillRect(40 + x * kx - 50, 100, 50, 22); c2.fillRect(40 + x * kx - 40, 86, 28, 16);
    c2.fillStyle = "#0f172a"; c2.beginPath(); c2.arc(40 + x * kx - 40, 124, 6, 0, 7); c2.arc(40 + x * kx - 10, 124, 6, 0, 7); c2.fill();
    if (xe && xe.ph) { c2.fillStyle = "#ef4444"; c2.fillRect(40 + x * kx - 53, 104, 4, 8); }
  }
  function buoc() {
    if (xe) {
      var k = tinh(), dt = 1 / 30;
      xe.t += dt;
      if (xe.t > k.tp) xe.ph = true;
      if (xe.ph) { xe.vt = Math.max(0, xe.vt - k.mu * 9.8 * dt); }
      xe.x += xe.vt * dt;
      if (xe.vt <= 0) { $("kq2").textContent = "Xe dừng sau " + so(xe.x, 1) + " m, mất " + so(xe.t, 1) + " giây kể từ lúc thấy chướng ngại vật."; xong = xe.x; xe = null; ve2(); }
    }
    t++; if (xe) ve2(); requestAnimationFrame(buoc);
  }
  ["f", "d1", "d2"].forEach(function (id) { $(id).addEventListener("input", ve1); $(id).addEventListener("change", ve1); });
  ["v", "mu", "tp"].forEach(function (id) { $(id).addEventListener("input", function () { xe = null; xong = null; ve2(); }); $(id).addEventListener("change", function () { xe = null; xong = null; ve2(); }); });
  $("chay").addEventListener("click", function () { xong = null; xe = { x: 0, t: 0, vt: tinh().v, ph: false }; $("kq2").textContent = "Người lái đang phản xạ…"; });
  ve1(); ve2(); buoc();
})();
