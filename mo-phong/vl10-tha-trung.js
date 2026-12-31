/* Thả quả trứng xuống sàn cứng, thảm, gối – lực và tốc độ thay đổi động lượng F = Δp/Δt (Vật lí 10, Bài 28, 29). Tự viết cho Góc Lý - Tin.
   Trứng rơi tự do từ độ cao h: v = √(2gh). Khi chạm mặt đỡ, động lượng giảm từ mv về 0 trong thời gian va chạm Δt.
   Lực mặt đỡ tác dụng lên trứng mô hình theo nửa chu kì hình sin: lực trung bình F = Δp/Δt, lực lớn nhất π/2 lần lực trung bình.
   Trứng vỡ khi lực lớn nhất vượt khoảng 30 N (giá trị gần đúng). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 440, M = 0.06, G = 9.8, VO = 30, XE = 300, Y_DAT = 360;
  const MAT = { gach: { tau: 0.003, ten: ["Sàn gạch", "Tiled floor"], day: 6 }, tham: { tau: 0.012, ten: ["Thảm", "Carpet"], day: 12 }, goi: { tau: 0.08, ten: ["Gối bông", "Pillow"], day: 40 } };
  const MAU = ["#e8590c", "#2e6fb0", "#2f9e44"];
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220), y = 0, v = 0, tg = 0, pha = "cho", tCham = 0, vCham = 0, nen = 0, vo = false, chay = false, truoc = 0, cacLan = [];
  const cao = function () { return +$("h").value; }, mat = function () { return MAT[$("mat").value]; };
  const K = function () { return (Y_DAT - 90) / 2.0; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const ketQua = function () { const vc = Math.sqrt(2 * G * cao()), dp = M * vc, tau = mat().tau, Ftb = dp / tau; return { v: vc, dp: dp, tau: tau, Ftb: Ftb, Fmax: Ftb * Math.PI / 2 }; };
  function datLai() { y = cao(); v = 0; tg = 0; pha = "cho"; nen = 0; vo = false; chay = false; nut(); capNhat(); ve(); veDoThi(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả trứng"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Drop the egg"; }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    if (pha === "roi") {
      tg += h0; v = G * tg; y = cao() - G * tg * tg / 2;
      if (y <= 0) { y = 0; pha = "cham"; tCham = 0; vCham = Math.sqrt(2 * G * cao()); const r = ketQua(); vo = r.Fmax > VO; cacLan.unshift({ mat: $("mat").value, r: r, ten: MP.t(mat().ten[0], mat().ten[1]) }); if (cacLan.length > 3) cacLan.pop(); veDoThi(); capNhat(); }
    } else if (pha === "cham") {
      // phát chậm lại 40 lần để thấy mặt đỡ lún
      tCham += h0 / 40; const tau = mat().tau, u = Math.min(1, tCham / tau);
      nen = Math.sin(Math.PI * Math.min(u, .5)) * mat().day * (vo ? .4 : 1);
      if (u >= 1 || (vo && u > .3)) { pha = "xong"; chay = false; nut(); }
    }
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function trung(c, x, yy, ep) {
    c.save(); c.translate(x, yy); c.scale(1 + ep * .25, 1 - ep * .25);
    MP.bong(c, .7);
    const g = c.createRadialGradient(-6, -10, 2, 0, 0, 22); g.addColorStop(0, "#fffaf0"); g.addColorStop(.6, "#f3dfc1"); g.addColorStop(1, "#c9a77c");
    c.fillStyle = g; c.beginPath(); c.ellipse(0, 0, 15, 20, 0, 0, 7); c.fill(); MP.bong(c, 0);
    c.restore();
  }
  function trungVo(c, x, yy) {
    c.fillStyle = "rgba(255,200,40,.95)"; c.beginPath(); c.ellipse(x, yy - 3, 30, 7, 0, 0, 7); c.fill();
    c.fillStyle = "#ff9f1c"; c.beginPath(); c.ellipse(x + 2, yy - 5, 9, 5, 0, 0, 7); c.fill();
    c.fillStyle = "#f3dfc1"; c.strokeStyle = "#c9a77c";
    [[-26, -8, .4], [20, -10, -.5], [-8, -12, .9], [30, -4, .2]].forEach(function (p) { c.save(); c.translate(x + p[0], yy + p[1]); c.rotate(p[2]); c.beginPath(); c.moveTo(-7, 0); c.lineTo(0, -8); c.lineTo(7, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); });
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, Y_DAT); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, Y_DAT);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(460, 140, 150, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 535, 174);
    const bb = c.createLinearGradient(0, Y_DAT, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, Y_DAT, W, H - Y_DAT);
    // thước đo độ cao
    const k = K(), yS = Y_DAT - mat().day;
    c.fillStyle = "rgba(255,250,230,.9)"; c.fillRect(170, yS - 2.0 * k - 10, 30, 2.0 * k + 10); c.strokeStyle = "#8a7a4a"; c.strokeRect(170, yS - 2.0 * k - 10, 30, 2.0 * k + 10);
    c.fillStyle = "#4a3f22"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let d = 0; d <= 2.0001; d += 0.1) { const yy = yS - d * k; c.fillRect(170, yy, Math.round(d * 10) % 5 === 0 ? 12 : 6, 1); if (Math.round(d * 10) % 5 === 0) c.fillText(chu(d, 1) + " m", 174, yy - 3); }
    // mặt đỡ
    const m = mat(), ma = $("mat").value, yM = Y_DAT - m.day + nen;
    if (ma === "gach") { c.fillStyle = "#cfd5dc"; c.fillRect(220, yM, 160, m.day); c.strokeStyle = "#9aa4ae"; for (let x = 220; x < 380; x += 40) c.strokeRect(x, yM, 40, m.day); }
    else if (ma === "tham") { c.fillStyle = "#b5523b"; c.beginPath(); c.roundRect(220, yM, 160, Y_DAT - yM, 3); c.fill(); c.fillStyle = "rgba(255,255,255,.15)"; for (let x = 224; x < 378; x += 6) c.fillRect(x, yM, 2, 3); }
    else { const gp = c.createLinearGradient(0, yM, 0, Y_DAT); gp.addColorStop(0, "#ffffff"); gp.addColorStop(1, "#cdd7e6"); c.fillStyle = gp; c.beginPath(); c.moveTo(214, Y_DAT); c.quadraticCurveTo(214, yM - 6, 300, yM); c.quadraticCurveTo(386, yM - 6, 386, Y_DAT); c.closePath(); c.fill(); c.strokeStyle = "#b8c4d6"; c.stroke(); }
    // trứng
    const yT = pha === "cho" || pha === "roi" ? Y_DAT - m.day - y * k - 20 : yM - 20 + (vo ? 0 : nen * .2);
    if (pha === "xong" && vo || pha === "cham" && vo && tCham > m.tau * .15) trungVo(c, XE, yM);
    else trung(c, XE, yT, pha === "cham" ? Math.min(1, nen / (m.day + 1)) : 0);
    if (pha === "cho") { c.strokeStyle = "rgba(19,42,74,.5)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(200, yT); c.lineTo(XE - 18, yT); c.stroke(); c.setLineDash([]); }
    // mũi tên lực khi chạm
    if (pha === "cham" || pha === "xong") {
      const r = ketQua(), L = Math.min(150, 6 * Math.sqrt(r.Fmax)) * (pha === "cham" ? Math.sin(Math.PI * Math.min(1, tCham / m.tau)) : 0);
      if (L > 6) { c.strokeStyle = "#29d17a"; c.fillStyle = "#29d17a"; c.lineWidth = 4; c.beginPath(); c.moveTo(XE + 40, yM); c.lineTo(XE + 40, yM - L + 10); c.stroke(); c.lineWidth = 1; c.beginPath(); c.moveTo(XE + 40, yM - L); c.lineTo(XE + 33, yM - L + 12); c.lineTo(XE + 47, yM - L + 12); c.closePath(); c.fill(); c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("F", XE + 50, yM - L / 2); }
      if (pha === "cham") { c.fillStyle = "#132a4a"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("chậm 40 lần", "40× slow motion"), XE, 120); }
    }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Lực và động lượng", "Force and momentum"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 46, 150, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 18px 'Cambria Math', Cambria, serif"; c.fillText("F = Δp / Δt", 91, 74); c.font = "italic 15px 'Cambria Math', Cambria, serif"; c.fillText("Δp = m·√(2gh)", 91, 98);
    if (pha === "xong") {
      c.font = "800 18px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillStyle = vo ? "#e03131" : "#2f9e44";
      c.fillText(vo ? MP.t("Trứng vỡ!", "The egg breaks!") : MP.t("Trứng không vỡ", "The egg survives"), XE, 150);
    }
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 220);
    if (!cacLan.length) { c.fillStyle = "#5b6877"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Thả trứng để vẽ đồ thị lực theo thời gian khi va chạm", "Drop the egg to plot force against time during the impact"), 320, 110); return; }
    let tM = 0, fM = 0; cacLan.forEach(function (l) { tM = Math.max(tM, l.r.tau * 1000); fM = Math.max(fM, l.r.Fmax); });
    const day = cacLan.map(function (l, i) { const d = []; for (let k = 0; k <= 60; k++) { const t = l.r.tau * k / 60; d.push([t * 1000, l.r.Ftb * Math.PI / 2 * Math.sin(Math.PI * k / 60)]); } return { diem: d, mau: MAU[i], day: i ? 1.5 : 2.5, kieu: "duong" }; });
    day.push({ diem: [[0, VO], [tM * 1.1, VO]], mau: "#e03131", day: 1, net: [5, 4], kieu: "duong" });
    MP.doThi(c, { x: 56, y: 14, w: 560, h: 170 }, { xMin: 0, xMax: tM * 1.1, yMin: 0, yMax: Math.max(VO * 1.3, fM * 1.08), tenX: "t (ms)", tenY: "F (N)", soLeX: tM < 10 ? 1 : 0 }, day);
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    cacLan.forEach(function (l, i) { c.fillStyle = MAU[i]; c.fillText((i ? "" : "▶ ") + l.ten + ", h = " + chu(l.r.v * l.r.v / 2 / G, 1) + " m", 440, 30 + i * 16); });
    c.fillStyle = "#e03131"; c.fillText(MP.t("ngưỡng vỡ ≈ 30 N", "breaking limit ≈ 30 N"), 66, 178 - 170 * VO / Math.max(VO * 1.3, fM * 1.08));
  }
  function capNhat() {
    $("h-ra").textContent = chu(cao(), 1) + " m";
    const r = ketQua(), o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Tốc độ ngay trước khi chạm", "Speed just before impact"), chu(r.v, 2) + " m/s") +
      o(hai("Độ biến thiên động lượng", "Change in momentum"), "Δp = " + chu(r.dp, 3) + " kg·m/s") +
      o(hai("Thời gian va chạm", "Impact time"), "Δt = " + chu(r.tau * 1000, 0) + " ms") +
      o(hai("Lực trung bình / lớn nhất", "Average / peak force"), chu(r.Ftb, 1) + " / " + chu(r.Fmax, 1) + " N");
    $("kq").innerHTML = hai("Cùng độ cao thả thì Δp như nhau. Mặt đỡ càng mềm, thời gian va chạm Δt càng dài nên lực F = Δp/Δt càng nhỏ. Diện tích dưới đồ thị F(t) (xung lượng) gần như bằng nhau ở mọi lần thả cùng độ cao.", "From the same height Δp is the same. The softer the surface, the longer the impact time Δt, so the force F = Δp/Δt is smaller. The area under the F(t) graph (the impulse) is almost the same for every drop from the same height.");
  }
  ["h", "mat"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (pha === "xong") datLai(); if (pha === "cho") { pha = "roi"; tg = 0; } chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  $("xoa").addEventListener("click", function () { cacLan = []; veDoThi(); });
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  datLai();
})();
