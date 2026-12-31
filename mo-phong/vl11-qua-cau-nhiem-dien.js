/* Quả cầu nhẹ và thanh nhiễm điện – nhiễm điện do hưởng ứng, do tiếp xúc (Vật lí 11, Bài 16). Tự viết cho Góc Lý - Tin.
   Quả cầu nhẹ bọc giấy nhôm treo bằng sợi chỉ. Thanh nhiễm điện đưa lại gần: các electron trong quả cầu dịch chuyển (hưởng ứng),
   phía gần thanh mang điện trái dấu nên quả cầu bị hút. Khi chạm vào thanh, quả cầu nhận điện tích cùng dấu và bị đẩy ra (tiếp xúc).
   Mô hình định tính: lực hút hưởng ứng tỉ lệ 1/d³, lực đẩy Coulomb tỉ lệ 1/d²; con lắc chịu thêm lực cản của không khí. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, PX = 300, PY = 56, L = 230, R = 11, BAN = 380, GL = 39;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), th = 0, om = 0, q = 0, truoc = 0, cham = 0;
  const dau = function () { return $("thanh").value === "thuy" ? 1 : -1; }, kc = function () { return +$("d").value; };
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const viTri = function () { return [PX + L * Math.sin(th), PY + L * Math.cos(th)]; };
  const dinh = function () { return [PX + kc(), PY + L]; };
  function luc() {
    const b = viTri(), t = dinh(), dx = t[0] - b[0], dy = t[1] - b[1], d = Math.max(R + 6, Math.hypot(dx, dy));
    let f;
    if (q === 0) f = 0.85 * Math.pow(55 / d, 3); // hút do hưởng ứng
    else f = -1.1 * Math.pow(60 / d, 2) * q * dau(); // q cùng dấu với thanh: đẩy
    return { f: f, ux: dx / d, uy: dy / d, d: d };
  }
  function buoc(h) {
    const F = luc();
    const a = GL * (F.f * (F.ux * Math.cos(th) - F.uy * Math.sin(th)) - Math.sin(th)) - 2.2 * om;
    om += a * h; th += om * h;
    if (th > 1.25) { th = 1.25; om = 0; }
    if (th < -1.25) { th = -1.25; om = 0; }
    const b = viTri(), t = dinh();
    if (Math.hypot(t[0] - b[0], t[1] - b[1]) < R + 7 && q === 0) { q = dau(); cham = 0.6; om = -Math.abs(om) - 1.5; }
    // quả cầu không đi xuyên qua thanh
    if (b[0] > t[0] - R - 6 && Math.abs(b[1] - t[1]) < 14 && q === 0) { th = Math.asin(Math.min(1, (t[0] - R - 6 - PX) / L)); om = 0; }
    if (cham > 0) cham -= h;
  }
  function lap(t) {
    const h0 = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    for (let i = 0; i < 20; i++) buoc(h0 / 20);
    ve(); capNhat();
    requestAnimationFrame(lap);
  }
  function dauDien(c, x, y, s, mau) { c.fillStyle = mau; c.font = "800 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(s, x, y + 4); }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(40, 250, 150, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 115, 284);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    // giá treo
    MP.bong(c, .8); MP.kimLoai(c, PX - 110, PY - 14, 12, BAN - PY + 10, false); MP.kimLoai(c, PX - 110, PY - 16, 126, 10, true); MP.bong(c, 0);
    c.fillStyle = "#1f2733"; c.beginPath(); c.roundRect(PX - 140, BAN - 12, 72, 14, 4); c.fill();
    // thanh nhiễm điện (cầm ở tay phải)
    const t = dinh(), d0 = dau();
    const gr = c.createLinearGradient(0, t[1] - 9, 0, t[1] + 9);
    if (d0 > 0) { gr.addColorStop(0, "rgba(235,248,255,.95)"); gr.addColorStop(.5, "rgba(170,210,235,.85)"); gr.addColorStop(1, "rgba(120,170,205,.9)"); }
    else { gr.addColorStop(0, "#5a4636"); gr.addColorStop(.5, "#2f241b"); gr.addColorStop(1, "#1a130e"); }
    MP.bong(c, .7); c.fillStyle = gr; c.beginPath(); c.roundRect(t[0], t[1] - 9, W - t[0] + 20, 18, 9); c.fill(); MP.bong(c, 0);
    for (let x = t[0] + 14; x < Math.min(W, t[0] + 160); x += 22) dauDien(c, x, t[1], d0 > 0 ? "+" : "−", d0 > 0 ? "#d6336c" : "#74c0fc");
    c.fillStyle = "#f0c27b"; c.beginPath(); c.ellipse(Math.min(W - 30, t[0] + 210), t[1] + 2, 26, 16, 0, 0, 7); c.fill();
    // sợi chỉ và quả cầu
    const b = viTri();
    c.strokeStyle = "#f2f4f7"; c.lineWidth = 1.3; c.beginPath(); c.moveTo(PX, PY); c.lineTo(b[0], b[1]); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .6); const gq = c.createRadialGradient(b[0] - 4, b[1] - 4, 1, b[0], b[1], R); gq.addColorStop(0, "#ffffff"); gq.addColorStop(.6, "#c8d0d8"); gq.addColorStop(1, "#7f8a96");
    c.fillStyle = gq; c.beginPath(); c.arc(b[0], b[1], R, 0, 7); c.fill(); MP.bong(c, 0);
    if (cham > 0) { c.strokeStyle = "rgba(255,230,80," + cham + ")"; c.lineWidth = 2; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.beginPath(); c.moveTo(b[0] + Math.cos(a) * 14, b[1] + Math.sin(a) * 14); c.lineTo(b[0] + Math.cos(a) * 22, b[1] + Math.sin(a) * 22); c.stroke(); } c.lineWidth = 1; }
    // điện tích trên quả cầu
    const F = luc(), gan = d0 > 0 ? "−" : "+", xa = d0 > 0 ? "+" : "−";
    if (q === 0) {
      const tach = Math.min(1, 50 / F.d);
      if (tach > 0.25) { dauDien(c, b[0] + F.ux * 6, b[1] + F.uy * 6 - 1, gan, gan === "+" ? "#d6336c" : "#1c7ed6"); dauDien(c, b[0] - F.ux * 6, b[1] - F.uy * 6 - 1, xa, xa === "+" ? "#d6336c" : "#1c7ed6"); }
      else { dauDien(c, b[0] - 3, b[1] - 1, "±", "#495057"); }
    } else dauDien(c, b[0], b[1] - 1, q > 0 ? "+" : "−", q > 0 ? "#d6336c" : "#1c7ed6");
    // mũi tên lực điện
    if (Math.abs(F.f) > 0.05) {
      const Ld = Math.min(70, 40 * Math.abs(F.f)), sx = Math.sign(F.f) * F.ux, sy = Math.sign(F.f) * F.uy;
      c.strokeStyle = "#ffb020"; c.fillStyle = "#ffb020"; c.lineWidth = 3; c.beginPath(); c.moveTo(b[0], b[1] + 22); c.lineTo(b[0] + sx * Ld, b[1] + 22 + sy * Ld); c.stroke(); c.lineWidth = 1;
      c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(F.f > 0 ? MP.t("hút", "attract") : MP.t("đẩy", "repel"), b[0] + sx * Ld / 2, b[1] + 40);
    }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Sự nhiễm điện", "Charging"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 236, 46, 220, 60, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("F = k·|q₁q₂| / (εr²)", W - 126, 70); c.font = "italic 14px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("cùng dấu đẩy, trái dấu hút", "like charges repel, unlike attract"), W - 126, 94, 206);
  }
  function capNhat() {
    $("d-ra").textContent = MP.so(kc() * 0.11, 1) + " cm";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const tt = q === 0 ? hai("trung hoà (điện tích bị tách ra do hưởng ứng)", "neutral (charges separated by induction)") : (q > 0 ? hai("mang điện dương", "positively charged") : hai("mang điện âm", "negatively charged"));
    $("so-lieu").innerHTML = o(hai("Quả cầu", "The ball"), tt) + o(hai("Góc lệch của dây", "Thread angle"), MP.so(Math.abs(th) * 180 / Math.PI, 0) + "°");
    $("kq").innerHTML = q === 0
      ? hai("Quả cầu trung hoà vẫn bị hút: thanh làm các electron trong quả cầu dịch chuyển, phía gần thanh tích điện trái dấu với thanh nên lực hút lớn hơn lực đẩy ở phía xa. Đưa thanh lại gần cho đến khi quả cầu chạm vào thanh.", "A neutral ball is still attracted: the rod moves the electrons in the ball, so the side near the rod has the opposite charge and the attraction beats the repulsion on the far side. Bring the rod closer until the ball touches it.")
      : hai("Sau khi chạm, quả cầu nhiễm điện cùng dấu với thanh (nhiễm điện do tiếp xúc) nên bị đẩy ra. Bấm Chạm tay vào quả cầu để nối đất, quả cầu lại trung hoà.", "After touching, the ball has the same charge as the rod (charging by contact), so it is pushed away. Press Touch the ball to earth it, and it becomes neutral again.");
  }
  $("dat").addEventListener("click", function () { q = 0; });
  $("thanh").addEventListener("change", function () { q = 0; th = 0; om = 0; });
  $("d").addEventListener("input", capNhat);
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
