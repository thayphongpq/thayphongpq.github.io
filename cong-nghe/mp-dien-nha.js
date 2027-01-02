(function () {
  "use strict";
  var TB = [["Đèn LED", 20], ["Quạt", 60], ["Ti vi", 120], ["Tủ lạnh", 150], ["Máy giặt", 500], ["Nồi cơm điện", 700], ["Bàn là", 1000], ["Ấm siêu tốc", 1800], ["Điều hoà", 1200], ["Bình nóng lạnh", 2500]];
  var bat = TB.map(function (t, i) { return i < 4; }), ngat = "", ro = false, t = 0;
  var cv = document.getElementById("cv"), c = cv.getContext("2d"), tb = document.getElementById("tb");
  function veNut() {
    tb.innerHTML = "";
    TB.forEach(function (x, i) {
      var b = document.createElement("button"); b.className = bat[i] ? "bat" : "tat";
      b.textContent = x[0] + " " + x[1] + " W" + (bat[i] ? " · bật" : " · tắt");
      b.addEventListener("click", function () { bat[i] = !bat[i]; kiem(); veNut(); });
      tb.appendChild(b);
    });
  }
  function tong() { var P = 0; TB.forEach(function (x, i) { if (bat[i]) P += x[1]; }); return P; }
  function kiem() {
    var P = tong(), I = P / 220, Idm = Number(document.getElementById("cb").value);
    if (!ngat && I > Idm) ngat = "quá tải";
    if (!ngat && ro) ngat = "dòng rò";
    var kq = document.getElementById("kq");
    if (ngat === "quá tải") kq.textContent = "Aptomat đã NGẮT do quá tải: I = " + (I).toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " A > " + Idm + " A. Tắt bớt thiết bị rồi đóng lại aptomat.";
    else if (ngat === "dòng rò") kq.textContent = "Thiết bị chống dòng rò đã NGẮT: có dòng điện đi qua người xuống đất. Sửa chỗ rò điện rồi mới đóng lại.";
    else kq.textContent = "Tổng công suất " + P.toLocaleString("vi-VN") + " W · dòng điện tổng I = " + I.toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + " A (aptomat " + Idm + " A) · còn chịu thêm được " + Math.max(0, Idm * 220 - P).toLocaleString("vi-VN") + " W";
  }
  function ve() {
    var P = tong(), I = P / 220, Idm = Number(document.getElementById("cb").value), co = !ngat;
    c.clearRect(0, 0, cv.width, cv.height);
    c.fillStyle = "#0f172a"; c.font = "bold 15px Segoe UI, Arial";
    c.fillStyle = "#64748b"; c.fillRect(20, 90, 70, 90); c.fillStyle = "#fff"; c.fillText("Lưới", 35, 130); c.fillText("220 V", 30, 150);
    c.fillStyle = "#e2e8f0"; c.fillRect(110, 100, 70, 70); c.fillStyle = "#0f172a"; c.fillText("Công tơ", 113, 140);
    c.fillStyle = co ? "#16a34a" : "#dc2626"; c.fillRect(200, 100, 80, 70); c.fillStyle = "#fff"; c.fillText("Aptomat", 205, 128); c.fillText(co ? "ĐÓNG" : "NGẮT", 215, 150);
    c.strokeStyle = co ? "#dc2626" : "#94a3b8"; c.lineWidth = 4; c.beginPath(); c.moveTo(90, 120); c.lineTo(110, 120); c.moveTo(180, 120); c.lineTo(200, 120); c.moveTo(280, 120); c.lineTo(960, 120); c.stroke();
    c.strokeStyle = "#2563eb"; c.beginPath(); c.moveTo(90, 160); c.lineTo(110, 160); c.moveTo(180, 160); c.lineTo(200, 160); c.moveTo(280, 160); c.lineTo(960, 160); c.stroke();
    c.fillStyle = "#dc2626"; c.fillText("Dây pha", 880, 110); c.fillStyle = "#2563eb"; c.fillText("Dây trung tính", 845, 185);
    var n = 0;
    TB.forEach(function (x, i) {
      if (!bat[i]) return;
      var px = 310 + n * 66, lb = n % 2 ? 266 : 248; n++;
      c.strokeStyle = "#475569"; c.lineWidth = 2; c.beginPath(); c.moveTo(px, 120); c.lineTo(px, 200); c.moveTo(px, 160); c.stroke();
      c.fillStyle = co ? "#fde047" : "#cbd5e1"; c.beginPath(); c.arc(px, 215, 16, 0, 7); c.fill();
      if (co) { c.fillStyle = "rgba(253,224,71,0.35)"; c.beginPath(); c.arc(px, 215, 22 + 3 * Math.sin(t / 8 + i), 0, 7); c.fill(); }
      c.fillStyle = "#0f172a"; c.font = "12px Segoe UI, Arial"; c.fillText(x[0], px - c.measureText(x[0]).width / 2, lb);
      c.font = "bold 15px Segoe UI, Arial";
    });
    var tl = Math.min(I / Idm, 1.3);
    c.fillStyle = "#e2e8f0"; c.fillRect(310, 296, 600, 16); c.fillStyle = tl > 1 ? "#dc2626" : tl > 0.8 ? "#f59e0b" : "#16a34a"; c.fillRect(310, 296, 600 * Math.min(tl, 1), 16);
    c.fillStyle = "#0f172a"; c.font = "13px Segoe UI, Arial"; c.fillText("Mức tải của aptomat", 310, 290);
    if (ro) { c.fillStyle = "#dc2626"; c.font = "bold 16px Segoe UI, Arial"; c.fillText("⚡ Rò điện ra vỏ máy giặt!", 560, 60); }
    if (co && P > 0) { c.fillStyle = "#facc15"; for (var k = 0; k < 10; k++) { var s = ((t * Math.min(I / 3 + 1, 8) + k * 68) % 680); c.beginPath(); c.arc(280 + s, 120, 4, 0, 7); c.fill(); } }
  }
  document.getElementById("cb").addEventListener("change", function () { kiem(); });
  document.getElementById("ro").addEventListener("click", function () { ro = !ro; this.className = ro ? "bat" : "tat"; this.textContent = ro ? "Đã sửa chỗ rò điện" : "Giả lập vỏ máy giặt bị rò điện, có người chạm vào"; if (!ro && ngat === "dòng rò") {} kiem(); });
  document.getElementById("dl").addEventListener("click", function () { ngat = ""; kiem(); });
  function vong() { t++; ve(); requestAnimationFrame(vong); }
  veNut(); kiem(); vong();
})();
