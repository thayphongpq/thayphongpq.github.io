/* Các pha của Mặt Trăng (Vật lí 10, Chuyên đề 2, Bài 5). Nhìn từ phía Bắc xuống: Mặt Trăng quay quanh Trái Đất ngược chiều kim đồng hồ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), W = 640, H = 400, E = [215, 205], R = 140, TUAN = 29.5;
  let ctx = MP.ve(cv, W, H), chay = false, truoc = performance.now();
  const TEN = [[0, "Không trăng (sóc)", "New moon"], [1, "Trăng lưỡi liềm đầu tháng", "Waxing crescent"], [2, "Bán nguyệt đầu tháng", "First quarter"], [3, "Trăng khuyết đầu tháng", "Waxing gibbous"], [4, "Trăng tròn (vọng)", "Full moon"], [5, "Trăng khuyết cuối tháng", "Waning gibbous"], [6, "Bán nguyệt cuối tháng", "Last quarter"], [7, "Trăng lưỡi liềm cuối tháng", "Waning crescent"]];
  function ngay() { return +$("ngay").value; }
  function goc() { return ((ngay() - 1) / TUAN) * 360; } // góc Mặt Trời – Trái Đất – Mặt Trăng, đo về phía đông
  function tenPha(e) { const i = Math.round(e / 45) % 8; return TEN[i]; }
  function vePha(c, x, y, r, e) {
    c.fillStyle = "#2b3440"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.save(); c.translate(x, y);
    let a = e % 360; if (a > 180) { c.scale(-1, 1); a = 360 - a; }
    const k = Math.cos(a * Math.PI / 180), rx = Math.abs(k * r);
    c.fillStyle = "#f6e8a6"; c.beginPath(); c.moveTo(0, -r); c.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false);
    if (k >= 0) c.ellipse(0, 0, Math.max(rx, .01), r, 0, Math.PI / 2, -Math.PI / 2, true);
    else c.ellipse(0, 0, Math.max(rx, .01), r, 0, Math.PI / 2, 3 * Math.PI / 2, false);
    c.fill(); c.restore();
    c.strokeStyle = "#5a6878"; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  }
  function veQuaCau(c, x, y, r, sang, toi) { // nửa bên trái (hướng Mặt Trời) sáng
    c.fillStyle = toi; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    c.fillStyle = sang; c.beginPath(); c.arc(x, y, r, Math.PI / 2, 3 * Math.PI / 2); c.fill();
  }
  function ve() {
    const c = ctx, e = goc(), th = Math.PI + e * Math.PI / 180, mx = E[0] + R * Math.cos(th), my = E[1] - R * Math.sin(th);
    c.fillStyle = "#0e1726"; c.fillRect(0, 0, W, H);
    // ánh sáng Mặt Trời từ bên trái
    c.strokeStyle = "rgba(255,214,90,.45)"; c.lineWidth = 2;
    for (let yy = 40; yy < H; yy += 50) { c.beginPath(); c.moveTo(6, yy); c.lineTo(42, yy); c.stroke(); c.beginPath(); c.moveTo(42, yy); c.lineTo(34, yy - 5); c.lineTo(34, yy + 5); c.closePath(); c.fillStyle = "rgba(255,214,90,.6)"; c.fill(); }
    c.lineWidth = 1; c.fillStyle = "#ffd65a"; c.font = "13px system-ui, sans-serif"; c.textAlign = "left";
    c.fillText(MP.t("Ánh sáng Mặt Trời", "Sunlight"), 8, 22);
    // quỹ đạo và 8 vị trí
    c.strokeStyle = "#4b5a6c"; c.setLineDash([4, 5]); c.beginPath(); c.arc(E[0], E[1], R, 0, 7); c.stroke(); c.setLineDash([]);
    for (let i = 0; i < 8; i++) { const t = Math.PI + i * Math.PI / 4; c.fillStyle = "#3a4656"; c.beginPath(); c.arc(E[0] + R * Math.cos(t), E[1] - R * Math.sin(t), 4, 0, 7); c.fill(); c.fillStyle = "#8796a8"; c.textAlign = "center"; c.fillText(String(i + 1), E[0] + (R + 16) * Math.cos(t), E[1] - (R + 16) * Math.sin(t) + 4); }
    // Trái Đất và Mặt Trăng
    veQuaCau(c, E[0], E[1], 24, "#4f9be0", "#16304d");
    c.fillStyle = "#cfe3f6"; c.textAlign = "center"; c.fillText(MP.t("Trái Đất", "Earth"), E[0], E[1] + 42);
    c.strokeStyle = "rgba(255,255,255,.25)"; c.beginPath(); c.moveTo(E[0], E[1]); c.lineTo(mx, my); c.stroke();
    veQuaCau(c, mx, my, 11, "#f6e8a6", "#2b3440");
    // chiều quay
    c.strokeStyle = "#8796a8"; c.beginPath(); c.arc(E[0], E[1], 60, -0.35, 0.35); c.stroke();
    c.beginPath(); c.moveTo(E[0] + 60 * Math.cos(-0.35), E[1] + 60 * Math.sin(-0.35)); c.lineTo(E[0] + 60 * Math.cos(-0.35) - 7, E[1] + 60 * Math.sin(-0.35) + 3); c.stroke();
    // khung bên phải: hình dạng nhìn từ Trái Đất
    c.fillStyle = "#16223a"; c.beginPath(); c.roundRect(420, 30, 200, 250, 12); c.fill();
    c.fillStyle = "#cfe3f6"; c.textAlign = "center"; c.font = "14px system-ui, sans-serif";
    c.fillText(MP.t("Nhìn từ Trái Đất", "Seen from Earth"), 520, 56);
    vePha(c, 520, 150, 66, e);
    const p = tenPha(e), ng = MP.ngu(); c.font = "600 14px system-ui, sans-serif"; c.fillStyle = "#f6e8a6";
    if (ng === "song") { c.fillText(p[1], 520, 240); c.font = "13px system-ui, sans-serif"; c.fillText(p[2], 520, 258); }
    else c.fillText(ng === "en" ? p[2] : p[1], 520, 250);
    c.font = "12px system-ui, sans-serif"; c.fillStyle = "#8796a8"; c.fillText(ng === "en" ? "(northern hemisphere)" : "(Bắc bán cầu, như Việt Nam)", 520, 274);
    c.textAlign = "left";
    so(e);
  }
  function gio(h) { h = ((h % 24) + 24) % 24; let g = Math.floor(h), p = Math.round((h - g) * 60 / 10) * 10; if (p === 60) { g = (g + 1) % 24; p = 0; } return g + " h " + (p < 10 ? "0" : "") + p; }
  function so(e) {
    const moc = 6 + e / 15, lan = moc + 12;
    $("so-lieu").innerHTML =
      "<div><small>" + MP.t("Ngày âm lịch", "Lunar day") + "</small><b>" + ngay() + "</b></div>" +
      "<div><small>" + MP.t("Góc cách Mặt Trời", "Angle from the Sun") + "</small><b>" + Math.round(e) + "°</b></div>" +
      "<div><small>" + MP.t("Trăng mọc ≈", "Moonrise ≈") + "</small><b>" + gio(moc) + "</b></div>" +
      "<div><small>" + MP.t("Trăng lặn ≈", "Moonset ≈") + "</small><b>" + gio(lan) + "</b></div>";
    $("ngay-ra").textContent = ngay();
  }
  function lap(t) {
    if (chay) { const d = (t - truoc) / 1000; const s = $("ngay"); let v = +s.value + d * 1.5; if (v > 30) v = 1; s.value = v; ve(); }
    truoc = t; requestAnimationFrame(lap);
  }
  $("ngay").addEventListener("input", ve);
  $("chay").addEventListener("click", function () { chay = !chay; this.innerHTML = chay ? '<span class="vi">Tạm dừng</span><span class="en">Pause</span>' : '<span class="vi">Chạy</span><span class="en">Play</span>'; });
  MP.khiDoiNgu(ve);
  ve(); requestAnimationFrame(lap);
})();
