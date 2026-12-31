/* Vòng nhảy Thomson – cảm ứng điện từ và định luật Lenz (Vật lí 12, Bài 16). Tự viết cho Góc Lý - Tin.
   Cuộn dây có lõi sắt nối với nguồn điện xoay chiều. Từ thông qua vòng kim loại lồng vào lõi biến thiên, sinh dòng điện cảm ứng trong vòng.
   Theo định luật Lenz, dòng điện này chống lại sự biến thiên từ thông nên vòng bị đẩy lên. Mô hình định tính:
   lực đẩy trên mỗi kg vòng ∝ (độ dẫn điện / khối lượng riêng)·U²·e^(−z/z₀); lúc vừa đóng khoá có thêm xung lực do dòng điện tăng đột ngột. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 440, K = 700, G = 9.8, Z0 = 0.06, TOP = 0.33, CX = 320, BAN = 404, YC = BAN - 20 - 0.12 * K; // đỉnh cuộn dây
  const VONG = {
    nhom: { s: 1, ten: ["Vòng nhôm", "Aluminium ring"], mau: ["#8d99a6", "#f4f7fa", "#9aa6b2"] },
    dong: { s: 0.51, ten: ["Vòng đồng", "Copper ring"], mau: ["#8a4b22", "#f0a46a", "#9a5528"] },
    lanh: { s: 3.3, ten: ["Vòng nhôm làm lạnh bằng nitơ lỏng", "Aluminium ring cooled in liquid nitrogen"], mau: ["#7f95ab", "#ffffff", "#a8c4dc"] },
    ranh: { s: 0, ten: ["Vòng nhôm xẻ rãnh", "Split aluminium ring"], mau: ["#8d99a6", "#f4f7fa", "#9aa6b2"] },
    nhua: { s: 0, ten: ["Vòng nhựa", "Plastic ring"], mau: ["#2b8a3e", "#8ce99a", "#2f9e44"] }
  };
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), z = 0, v = 0, tg = 0, tBat = 0, bat = false, bay = false, truoc = 0, zMax = 0;
  const loai = function () { return VONG[$("vong").value]; }, U = function () { return +$("u").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const lucTrenKg = function () { if (!bat) return 0; const r = U() / 220; return 8 * G * loai().s * r * r * Math.exp(-z / Z0) * (1 + 1.2 * Math.exp(-(tg - tBat) / 0.03)); };
  function datLai() { z = 0; v = 0; tg = 0; bat = false; bay = false; zMax = 0; nut(); capNhat(); ve(); }
  function nut() { $("k").querySelector(".vi").textContent = bat ? "Ngắt khoá K" : "Đóng khoá K"; $("k").querySelector(".en").textContent = bat ? "Open switch K" : "Close switch K"; }
  function buoc(h) {
    tg += h;
    if (bay) { v -= G * h; z += v * h; return; }
    const a = lucTrenKg() - G - 6 * v;
    v += a * h; z += v * h;
    if (z <= 0) { z = 0; if (v < 0) v = 0; }
    zMax = Math.max(zMax, z);
    if (z > TOP) { bay = true; v = Math.max(v, 2.2); }
  }
  function lap(t) {
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 40; i++) buoc(h0 / 40);
    ve(); capNhat();
    requestAnimationFrame(lap);
  }
  function vong(c, y, truocMat) {
    const l = loai(), rx = 40, ry = 11, ma = $("vong").value;
    const g = c.createLinearGradient(CX - rx, 0, CX + rx, 0); g.addColorStop(0, l.mau[0]); g.addColorStop(.5, l.mau[1]); g.addColorStop(1, l.mau[2]);
    c.strokeStyle = g; c.lineWidth = 9;
    c.beginPath();
    if (truocMat) c.ellipse(CX, y, rx, ry, 0, 0.05, Math.PI - 0.05); else c.ellipse(CX, y, rx, ry, 0, Math.PI + 0.05, 2 * Math.PI - 0.05);
    c.stroke(); c.lineWidth = 1;
    if (truocMat && ma === "ranh") { c.fillStyle = "#aac2dc"; c.fillRect(CX - 3, y + ry - 6, 6, 12); }
    if (truocMat && ma === "lanh") { c.fillStyle = "rgba(255,255,255,.5)"; for (let k = 0; k < 6; k++) { c.beginPath(); c.arc(CX - 36 + k * 14 + Math.sin(tg * 3 + k) * 3, y + 16 + (k % 2) * 4 + Math.sin(tg * 2 + k) * 2, 5, 0, 7); c.fill(); } }
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(460, 160, 150, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 535, 194);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    // thước đo độ cao
    c.fillStyle = "rgba(255,250,230,.9)"; c.fillRect(140, YC - TOP * K - 6, 28, TOP * K + 6); c.strokeStyle = "#8a7a4a"; c.strokeRect(140, YC - TOP * K - 6, 28, TOP * K + 6);
    c.fillStyle = "#4a3f22"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let d = 0; d <= 0.3001; d += 0.02) { const y = YC - d * K; const lon = Math.round(d * 100) % 10 === 0; c.fillRect(140, y, lon ? 12 : 6, 1); if (lon) c.fillText(chu(d * 100, 0), 154, y + 4); }
    c.fillText("cm", 144, YC - TOP * K - 10);
    // vết độ cao lớn nhất
    if (zMax > 0.005) { const y = YC - Math.min(zMax, TOP) * K; c.strokeStyle = "rgba(224,49,49,.7)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(170, y); c.lineTo(CX - 50, y); c.stroke(); c.setLineDash([]); }
    // vòng (nửa sau), lõi sắt, cuộn dây, vòng (nửa trước)
    const yv = YC - z * K - 6;
    vong(c, yv, false);
    MP.bong(c, .6); MP.kimLoai(c, CX - 14, YC - TOP * K - 10, 28, TOP * K + 0.12 * K + 10, false); MP.bong(c, 0);
    const xc = CX - 62, wc = 124, hc = 0.12 * K;
    MP.bong(c, .8); const gc = c.createLinearGradient(xc, 0, xc + wc, 0); gc.addColorStop(0, "#7a3e12"); gc.addColorStop(.45, "#e8a060"); gc.addColorStop(1, "#6a3410");
    c.fillStyle = gc; c.beginPath(); c.roundRect(xc, YC, wc, hc, 6); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "rgba(60,25,5,.35)"; for (let y = YC + 4; y < YC + hc - 2; y += 5) { c.beginPath(); c.moveTo(xc + 2, y); c.lineTo(xc + wc - 2, y + 2); c.stroke(); }
    c.fillStyle = "#263238"; c.fillRect(xc - 10, YC + hc, wc + 20, 20);
    if (bat) { c.fillStyle = "#ff6b6b"; c.beginPath(); c.arc(xc + wc + 2, YC + hc + 10, 5, 0, 7); c.fill(); }
    vong(c, yv, true);
    // nhãn
    c.fillStyle = "#132a4a"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.textAlign = "left"; c.fillText(MP.t("lõi sắt", "iron core"), CX + 22, YC - TOP * K + 130, 200); c.textAlign = "left"; c.fillText(MP.t("cuộn dây", "coil"), xc + wc + 8, YC + 40); c.textAlign = "center";
    c.fillText("~ " + U() + " V", xc + wc + 40, YC + hc + 14);
    // lực đẩy
    const f = lucTrenKg();
    if (bat && !bay && f > 0.3) { const L = Math.min(80, 10 * f / G); c.strokeStyle = "#ffb020"; c.fillStyle = "#ffb020"; c.lineWidth = 4; c.beginPath(); c.moveTo(CX - 60, yv); c.lineTo(CX - 60, yv - L); c.stroke(); c.lineWidth = 1; c.beginPath(); c.moveTo(CX - 60, yv - L - 8); c.lineTo(CX - 66, yv - L + 2); c.lineTo(CX - 54, yv - L + 2); c.closePath(); c.fill(); c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText("F", CX - 68, yv - L / 2); }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Vòng nhảy Thomson", "Thomson's jumping ring"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 236, 46, 220, 60, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText("e_c = −ΔΦ/Δt", W - 126, 70); c.font = "italic 14px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("dòng cảm ứng chống lại ΔΦ", "induced current opposes ΔΦ"), W - 126, 94, 206);
    if (bay) { c.font = "800 17px 'Be Vietnam Pro', Arial"; c.fillStyle = "#e03131"; c.fillText(MP.t("Vòng bay khỏi lõi sắt!", "The ring flies off the core!"), CX - 120, 40, 260); }
  }
  function capNhat() {
    $("u-ra").textContent = U() + " V";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Độ cao của vòng", "Height of the ring"), bay ? hai("đã bay khỏi lõi", "off the core") : chu(z * 100, 1) + " cm") +
      o(hai("Độ cao lớn nhất", "Greatest height"), chu(Math.min(zMax, TOP) * 100, 1) + " cm") +
      o(hai("Lực đẩy so với trọng lực", "Push compared with weight"), bay ? "–" : chu(lucTrenKg() / G, 2) + " P");
    const s = loai().s;
    $("kq").innerHTML = s === 0
      ? hai("Vòng xẻ rãnh hoặc vòng nhựa không có dòng điện cảm ứng chạy thành vòng kín, nên không bị đẩy và nằm yên trên cuộn dây.", "A split ring or a plastic ring has no induced current flowing round a closed loop, so it is not pushed and stays on the coil.")
      : hai("Từ thông qua vòng biến thiên liên tục nên trong vòng luôn có dòng điện cảm ứng. Theo định luật Lenz, dòng điện này sinh ra từ trường chống lại sự biến thiên từ thông, nên vòng bị đẩy lên và lơ lửng ở độ cao mà lực đẩy cân bằng trọng lực. Vòng nhôm nhẹ hơn vòng đồng nên lơ lửng cao hơn; làm lạnh vòng nhôm thì điện trở giảm, dòng điện cảm ứng mạnh hơn.", "The flux through the ring changes all the time, so there is always an induced current in it. By Lenz's law this current makes a field that opposes the change, so the ring is pushed up and floats where the push balances its weight. The aluminium ring is lighter than the copper one, so it floats higher; cooling it lowers its resistance and makes the induced current stronger.");
  }
  $("k").addEventListener("click", function () { if (bay) datLai(); bat = !bat; if (bat) tBat = tg; nut(); });
  $("vong").addEventListener("change", datLai);
  $("u").addEventListener("input", capNhat);
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai(); truoc = performance.now(); requestAnimationFrame(lap);
})();
