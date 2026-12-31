/* Quả bóng bay đặt trên bàn đinh – áp suất p = F/S (Vật lí 10, Bài 34). Tự viết cho Góc Lý - Tin.
   Tấm ván và quả nặng ép bóng xuống các đầu đinh. Lực chia đều cho các đầu đinh mà bóng chạm. Mũi đinh tiết diện 0,5 mm².
   Vỏ bóng thủng khi áp suất tại mũi đinh vượt khoảng 3 MPa (lực khoảng 1,5 N trên một đinh). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, SD = 0.5e-6, PMAX = 3e6, MV = 0.3;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), ep = 0, mucTieu = 0, no = false, manh = [], truoc = performance.now();
  const nDinh = function () { return +$("nd").value; }, mQ = function () { return +$("mq").value; };
  const F = function () { return (mQ() + MV) * G; }, pD = function () { return F() / (nDinh() * SD); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { ep = 0; mucTieu = 0; no = false; manh = []; capNhat(); }
  function lap(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    ep += (mucTieu - ep) * Math.min(1, h * 5);
    if (!no && mucTieu > 0 && ep > 0.6 && pD() > PMAX) { no = true; for (let i = 0; i < 24; i++) { const q = Math.random() * Math.PI * 2, v = 120 + Math.random() * 200; manh.push([320, 250, v * Math.cos(q), v * Math.sin(q) - 80, Math.random() * 6]); } capNhat(); }
    manh.forEach(function (m) { m[0] += m[2] * h; m[1] += m[3] * h; m[3] += 400 * h; m[4] += h * 8; });
    manh = manh.filter(function (m) { return m[1] < H; });
    ve(); requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, cx = 320, day = H - 40;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 60, 160, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 19px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 110, 102);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, day, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, day, W, 6);
    // bàn đinh
    const yB = day - 30; MP.bong(c, .5); c.fillStyle = "#8d6e4f"; c.fillRect(cx - 170, yB, 340, 30); MP.bong(c, 0); c.fillStyle = "#a9805a"; c.fillRect(cx - 170, yB, 340, 6);
    const n = nDinh(), hien = Math.min(n, 41), buoc = 300 / Math.max(1, hien - 1);
    for (let i = 0; i < hien; i++) { const x = hien === 1 ? cx : cx - 150 + i * buoc; c.fillStyle = "#adb5bd"; c.fillRect(x - 1.5, yB - 34, 3, 34); c.beginPath(); c.moveTo(x - 1.5, yB - 34); c.lineTo(x + 1.5, yB - 34); c.lineTo(x, yB - 40); c.fill(); }
    if (n > 41) { c.fillStyle = "#132a4a"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("(minh hoạ, thực tế " + n + " đinh)", "(drawing; really " + n + " nails)"), cx, day + 24); }
    // bóng
    const rx = 90 + 22 * ep, ry = 70 - 22 * ep, yBong = yB - 40 - ry;
    if (!no) { MP.bong(c, .5); const gb = c.createRadialGradient(cx - 30, yBong - 25, 6, cx, yBong, rx); gb.addColorStop(0, "#ff8787"); gb.addColorStop(1, "#c92a2a"); c.fillStyle = gb; c.beginPath(); c.ellipse(cx, yBong, rx, ry, 0, 0, 7); c.fill(); MP.bong(c, 0); }
    // tấm ván và quả nặng
    const yV = (no ? yB - 52 : yBong - ry) - 14;
    if (mucTieu > 0) {
      MP.bong(c, .5); c.fillStyle = "#c8a165"; c.fillRect(cx - 130, yV, 260, 14); MP.bong(c, 0);
      if (mQ() > 0) { const hk = 20 + mQ() * 6; MP.kimLoai(c, cx - 40, yV - hk, 80, hk, true); c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText(chu(mQ(), 1) + " kg", cx, yV - hk / 2 + 5); }
      c.strokeStyle = "#c92a2a"; c.fillStyle = "#c92a2a"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx + 150, yV - 40); c.lineTo(cx + 150, yV + 10); c.stroke(); c.beginPath(); c.moveTo(cx + 143, yV + 8); c.lineTo(cx + 157, yV + 8); c.lineTo(cx + 150, yV + 20); c.fill(); c.lineWidth = 1;
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("F = " + chu(F(), 1) + " N", cx + 160, yV - 14); c.textAlign = "center";
    }
    // mảnh bóng vỡ
    c.fillStyle = "#e03131"; manh.forEach(function (m) { c.save(); c.translate(m[0], m[1]); c.rotate(m[4]); c.fillRect(-7, -3, 14, 6); c.restore(); });
    if (no) { c.fillStyle = "#c92a2a"; c.font = "900 30px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("BỤP!", "POP!"), cx, 150); }
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Bóng bay trên bàn đinh", "Balloon on a bed of nails"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 14, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("p = F/S", W - 116, 38); c.fillText("S = n·S₁", W - 116, 64);
  }
  function capNhat() {
    $("mq-ra").textContent = chu(mQ(), 1) + " kg";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Tổng lực ép", "Total force"), chu(F(), 1) + " N") + o(hai("Tổng diện tích mũi đinh", "Total tip area"), chu(nDinh() * SD * 1e6, 1) + " mm²")
      + o(hai("Lực trên một đinh", "Force per nail"), chu(F() / nDinh(), 2) + " N") + o(hai("Áp suất tại mũi đinh", "Pressure at a tip"), chu(pD() / 1e6, 2) + " MPa");
    let s;
    if (mucTieu === 0) s = hai("Quả bóng bay đặt trên " + nDinh() + " cây đinh nhọn. Đặt tấm ván và quả nặng lên trên bóng.", "A balloon rests on " + nDinh() + " sharp nails. Put a board and a weight on top of it.");
    else if (no) s = hai("Bóng vỡ! Lực chia cho quá ít mũi đinh nên áp suất tại mỗi mũi lớn hơn mức vỏ bóng chịu được (khoảng 3 MPa).", "Pop! The force is shared by too few tips, so the pressure at each tip is more than the rubber can stand (about 3 MPa).");
    else s = hai("Bóng không vỡ: lực được chia cho nhiều mũi đinh, diện tích bị ép lớn nên áp suất tại mỗi mũi nhỏ hơn 3 MPa.", "The balloon survives: the force is shared by many tips, the total area is large, so the pressure at each tip stays below 3 MPa.");
    $("kq").innerHTML = s;
  }
  $("nd").addEventListener("change", datLai); $("mq").addEventListener("input", datLai);
  $("dat").addEventListener("click", function () { if (no) datLai(); mucTieu = 1; capNhat(); });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { capNhat(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); });
  datLai(); requestAnimationFrame(lap);
})();
