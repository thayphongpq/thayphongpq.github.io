/* Người nhái Descartes – ống nhỏ giọt lặn nổi trong chai nhựa khi bóp chai (Vật lí 12, Bài 9: định luật Boyle). Tự viết cho Góc Lý - Tin.
   Ống nhỏ giọt khối lượng 2,9 g, thể tích phần rắn 1,2 cm³, chứa 1,85 cm³ không khí ở áp suất khí quyển. Bóp chai làm áp suất nước tăng Δp,
   không khí trong ống bị nén theo p·V = hằng số (nhiệt độ không đổi) nên lực đẩy Archimedes giảm; khi lực đẩy nhỏ hơn trọng lượng, ống chìm.
   Càng xuống sâu áp suất càng tăng thêm ρgy nên ống đã chìm thì chìm luôn, phải thả tay nhiều hơn mới nổi lên. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, PA = 101300, RHO = 1000, G = 9.8, M = 0.0029, VG = 1.2e-6, V0 = 1.85e-6, B = 0.02, DAY = 0.26;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240);
  let y = 0.004, v = 0, tg = 0, truoc = performance.now(), diem = [];
  const dp = function () { return +$("bop").value * 1000; };
  const pTai = function (yy) { return PA + dp() + RHO * G * yy; };
  const Vk = function (yy) { return V0 * PA / pTai(yy); };
  const FA = function (yy) { return RHO * G * (VG + Vk(yy)); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.03, (t - truoc) / 1000); truoc = t; tg += h;
    for (let i = 0; i < 5; i++) { // bước nhỏ cho ổn định; khối lượng hiệu dụng gồm cả nước kéo theo
      const dt = h / 5, F = M * G - FA(y) - B * v, a = F / (M * 1.6);
      v += a * dt; y += v * dt;
      if (y < 0.004) { y = 0.004; if (v < 0) v = 0; }
      if (y > DAY) { y = DAY; if (v > 0) v = 0; }
    }
    if (!diem.length || tg - diem[diem.length - 1][0] >= 0.1) { diem.push([tg, (DAY - y) * 100]); if (diem.length > 300) diem.shift(); }
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, k = 1000; // 1 m = 1000 px
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e3ecf5"); g.addColorStop(1, "#b8cadc"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(24, 22, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 109, 64);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const cx = 250, y0 = 90, ep = Math.min(14, dp() / 1000 * 0.7), rw = 62 - ep; // y0: mặt nước; chai bóp thì eo lại
    // chai nhựa
    c.beginPath(); c.moveTo(cx - 14, 40); c.lineTo(cx - 14, 60); c.quadraticCurveTo(cx - 62, 70, cx - 62, 110);
    c.lineTo(cx - rw, y0 + 120); c.lineTo(cx - 62, y0 + 200); c.lineTo(cx - 62, H - 46); c.lineTo(cx + 62, H - 46); c.lineTo(cx + 62, y0 + 200); c.lineTo(cx + rw, y0 + 120); c.lineTo(cx + 62, 110); c.quadraticCurveTo(cx + 62, 70, cx + 14, 60); c.lineTo(cx + 14, 40); c.closePath();
    c.save(); c.clip(); c.fillStyle = "rgba(90,165,230,.45)"; c.fillRect(0, y0, W, H); c.restore();
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 2.5; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#1c7ed6"; c.fillRect(cx - 16, 30, 32, 14); // nắp chai
    // thước độ sâu
    c.fillStyle = "#495057"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    for (let d = 0; d <= 25; d += 5) { const yy = y0 + d / 100 * k; c.fillRect(cx - 112, yy, 8, 1); c.fillText(d + " cm", cx - 116, yy + 4); }
    // tay bóp
    if (dp() > 200) { c.fillStyle = "#f1c8a5"; c.strokeStyle = "#c49a7a"; [-1, 1].forEach(function (s) { c.beginPath(); c.ellipse(cx + s * (rw + 22), y0 + 120, 24, 40, 0, 0, 7); c.fill(); c.stroke(); }); }
    // ống nhỏ giọt: đỉnh bóng cao su đỏ ở trên, miệng hở ở dưới
    const dx = cx, dy = y0 + y * k, L = 60, r = 7;
    const phanKhi = Vk(y) / V0 * 0.82; // tỉ lệ chiều dài ống chứa khí
    c.fillStyle = "#e03131"; c.beginPath(); c.ellipse(dx, dy - 6, 9, 11, 0, 0, 7); c.fill();
    c.fillStyle = "rgba(255,255,255,.9)"; c.fillRect(dx - r, dy + 2, 2 * r, L * phanKhi);
    c.fillStyle = "rgba(90,165,230,.7)"; c.fillRect(dx - r, dy + 2 + L * phanKhi, 2 * r, L * (1 - phanKhi));
    c.strokeStyle = "rgba(60,110,105,.95)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(dx - r, dy + 2); c.lineTo(dx - r, dy + 2 + L); c.lineTo(dx - 2, dy + 10 + L); c.moveTo(dx + r, dy + 2); c.lineTo(dx + r, dy + 2 + L); c.lineTo(dx + 2, dy + 10 + L); c.stroke(); c.lineWidth = 1;
    // mũi tên lực
    const sF = 900; c.lineWidth = 2.5;
    c.strokeStyle = c.fillStyle = "#1971c2"; const la = FA(y) * sF; c.beginPath(); c.moveTo(dx + 24, dy + 30); c.lineTo(dx + 24, dy + 30 - la); c.stroke(); c.beginPath(); c.moveTo(dx + 24, dy + 24 - la); c.lineTo(dx + 19, dy + 34 - la); c.lineTo(dx + 29, dy + 34 - la); c.fill();
    c.strokeStyle = c.fillStyle = "#c92a2a"; const lp = M * G * sF; c.beginPath(); c.moveTo(dx + 36, dy + 30); c.lineTo(dx + 36, dy + 30 + lp); c.stroke(); c.beginPath(); c.moveTo(dx + 36, dy + 36 + lp); c.lineTo(dx + 31, dy + 26 + lp); c.lineTo(dx + 41, dy + 26 + lp); c.fill();
    c.lineWidth = 1; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillStyle = "#1971c2"; c.fillText("F_A", dx + 44, dy + 20); c.fillStyle = "#c92a2a"; c.fillText("P", dx + 44, dy + 44);
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(430, 56, 198, 122, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial";
    [MP.t("Độ sâu", "Depth") + ": " + chu(y * 100, 1) + " cm", "Δp = " + chu(dp() / 1000, 1) + " kPa", MP.t("Khí trong ống", "Air in dropper") + ": " + chu(Vk(y) * 1e6, 3) + " cm³",
      "F_A = " + chu(FA(y) * 1000, 2) + " mN", "P = mg = " + chu(M * G * 1000, 2) + " mN"].forEach(function (d, i) { c.fillText(d, 440, 78 + i * 22, 180); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Người nhái Descartes", "Cartesian diver"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 196, 180, 58, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1; c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif";
    c.fillText("p₁V₁ = p₂V₂", W - 106, 218); c.fillText("F_A = ρgV", W - 106, 244);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const t0 = Math.max(0, tg - 30);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: t0, xMax: t0 + 30, yMin: 0, yMax: 28, tenX: "t (s)", tenY: MP.t("độ cao trên đáy (cm)", "height above bottom (cm)"), soLeX: 0 },
      [{ diem: diem.filter(function (p) { return p[0] >= t0; }), mau: "#1971c2", day: 2.5 }]);
  }
  function capNhat() {
    $("bop-ra").textContent = chu(dp() / 1000, 1) + " kPa";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const pCan = PA * V0 / (M / RHO - VG); // áp suất để ống lơ lửng
    $("so-lieu").innerHTML = o(hai("Áp suất tại ống", "Pressure at the dropper"), chu(pTai(y) / 1000, 1) + " kPa") + o(hai("Thể tích khí trong ống", "Air volume in the dropper"), chu(Vk(y) * 1e6, 3) + " cm³") +
      o(hai("Áp suất làm ống lơ lửng", "Pressure for the dropper to hover"), chu(pCan / 1000, 1) + " kPa");
    const du = FA(y) - M * G;
    let t;
    if (dp() < 200 && y < 0.01) t = hai("Chưa bóp: không khí trong ống nhỏ giọt làm lực đẩy Archimedes lớn hơn trọng lượng nên ống nổi sát mặt nước. Kéo thanh trượt để bóp chai.", "Not squeezed: the air in the dropper makes the buoyant force larger than the weight, so it floats at the top. Move the slider to squeeze the bottle.");
    else if (du < 0 && v > 0.001) t = hai("Áp suất tăng nén khí trong ống nhỏ lại (nước dâng vào ống), lực đẩy nhỏ hơn trọng lượng nên ống chìm xuống.", "The higher pressure squeezes the air in the dropper (water moves up into it), the buoyant force drops below the weight and the dropper sinks.");
    else if (du > 0 && v < -0.001) t = hai("Bớt bóp: khí trong ống giãn ra, lực đẩy lớn hơn trọng lượng nên ống nổi lên.", "Squeezing less: the air in the dropper expands, the buoyant force beats the weight and the dropper rises.");
    else if (y >= DAY - 0.001) t = hai("Ống nằm ở đáy chai. Ở sâu, áp suất lớn hơn ρgy nên phải thả tay nhiều hơn mới nổi lên lại.", "The dropper rests on the bottom. Deep down the pressure is higher by ρgy, so you must ease off more before it rises again.");
    else t = hai("Lực đẩy gần cân bằng trọng lượng. Thử bóp nhẹ thêm hoặc thả bớt để điều khiển ống lặn, nổi.", "The buoyant force almost balances the weight. Squeeze a little more or less to make the dropper dive or rise.");
    $("kq").innerHTML = t;
  }
  $("bop").addEventListener("input", capNhat);
  $("lai").addEventListener("click", function () { $("bop").value = 0; y = 0.004; v = 0; tg = 0; diem = []; capNhat(); });
  MP.khiDoiNgu(function () { capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); ve(); veDo(); });
  capNhat(); requestAnimationFrame(lap);
})();
