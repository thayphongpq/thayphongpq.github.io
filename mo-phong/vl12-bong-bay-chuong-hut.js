/* Quả bóng bay trong chuông hút chân không – định luật Boyle (Vật lí 12, Bài 9). Tự viết cho Góc Lý - Tin.
   Lượng khí trong quả bóng không đổi, nhiệt độ không đổi: p·V = hằng số. Bơm hút làm áp suất trong chuông giảm,
   quả bóng nở ra cho đến khi áp suất khí trong bóng bằng áp suất ngoài (bỏ qua lực đàn hồi của vỏ bóng). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, P0 = 100, V0 = 0.5, CX = 250, DAY = 360;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 200), p = P0, pDich = P0, diem = [], truoc = 0, cang = 0;
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const theTich = function (pp) { return V0 * P0 / pp; };
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000); truoc = t;
    const cu = p; p += (pDich - p) * Math.min(1, h * 3);
    if (Math.abs(p - cu) > 1e-4) { ve(); capNhat(); }
    if (cang > 0) { cang -= h; ve(); }
    requestAnimationFrame(lap);
  }
  function dongHo(c, x, y, r) {
    MP.bong(c, .6); c.fillStyle = "#f8f9fa"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#495057"; c.lineWidth = 3; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#212529"; c.font = "600 9px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let k = 0; k <= 10; k++) { const a = Math.PI * (0.75 + 1.5 * k / 10); c.beginPath(); c.moveTo(x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4)); c.lineTo(x + Math.cos(a) * (r - 10), y + Math.sin(a) * (r - 10)); c.stroke(); if (k % 2 === 0) c.fillText(String(k * 10), x + Math.cos(a) * (r - 19), y + Math.sin(a) * (r - 19) + 3); }
    const a = Math.PI * (0.75 + 1.5 * p / 100); c.strokeStyle = "#e03131"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#212529"; c.beginPath(); c.arc(x, y, 3, 0, 7); c.fill(); c.font = "700 10px 'Be Vietnam Pro', Arial"; c.fillText("kPa", x, y + 18);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, DAY); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, DAY);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(460, 220, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 535, 260);
    const bb = c.createLinearGradient(0, DAY, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, DAY, W, H - DAY); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, DAY, W, 2);
    // đế chuông
    MP.kimLoai(c, CX - 140, DAY - 16, 280, 16, true);
    // quả bóng (bán kính ∝ V^(1/3))
    const r = 46 * Math.cbrt(theTich(p) / V0), yb = DAY - 16 - r - 20;
    c.strokeStyle = "#868e96"; c.beginPath(); c.moveTo(CX, yb + r); c.quadraticCurveTo(CX + 6, yb + r + 10, CX, DAY - 16); c.stroke();
    MP.bong(c, .6); const gb = c.createRadialGradient(CX - r * .35, yb - r * .4, r * .1, CX, yb, r); gb.addColorStop(0, "#ff8787"); gb.addColorStop(.6, "#e03131"); gb.addColorStop(1, "#a51111");
    c.fillStyle = gb; c.beginPath(); c.ellipse(CX, yb, r * .92, r, 0, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.ellipse(CX - r * .35, yb - r * .45, r * .18, r * .1, -.6, 0, 7); c.fill();
    c.fillStyle = "#c92a2a"; c.beginPath(); c.moveTo(CX - 5, yb + r); c.lineTo(CX + 5, yb + r); c.lineTo(CX, yb + r + 7); c.closePath(); c.fill();
    // chuông thuỷ tinh
    const yc = DAY - 16, hc = 250, wc = 120;
    c.fillStyle = "rgba(220,240,255,.18)"; c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(CX - wc, yc); c.lineTo(CX - wc, yc - hc + 70); c.quadraticCurveTo(CX - wc, yc - hc, CX, yc - hc); c.quadraticCurveTo(CX + wc, yc - hc, CX + wc, yc - hc + 70); c.lineTo(CX + wc, yc); c.fill(); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#adb5bd"; c.beginPath(); c.arc(CX, yc - hc - 6, 10, 0, 7); c.fill();
    c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(CX - wc + 10, yc - hc + 60, 8, hc - 80);
    // ống nối và bơm
    c.strokeStyle = "#495057"; c.lineWidth = 6; c.beginPath(); c.moveTo(CX + 140, DAY - 8); c.lineTo(440, DAY - 8); c.lineTo(440, 300); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .7); const gp = c.createLinearGradient(420, 0, 470, 0); gp.addColorStop(0, "#1c4f8a"); gp.addColorStop(.5, "#4a8fd8"); gp.addColorStop(1, "#173f6e"); c.fillStyle = gp; c.beginPath(); c.roundRect(418, 230, 50, 74, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("bơm", "pump"), 443, 272, 44);
    if (cang > 0) { c.strokeStyle = "rgba(255,255,255," + cang * 2 + ")"; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(443, 222 - k * 10, 6 + k * 5, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); } c.lineWidth = 1; }
    dongHo(c, 520, 120, 52);
    c.fillStyle = "#132a4a"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("áp kế", "pressure gauge"), 520, 190);
    c.strokeStyle = "#495057"; c.lineWidth = 3; c.beginPath(); c.moveTo(520, 172); c.lineTo(520, 200); c.lineTo(440, 200); c.lineTo(440, 230); c.stroke(); c.lineWidth = 1;
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Định luật Boyle", "Boyle's law"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 46, 150, 56, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText("p₁V₁ = p₂V₂", 91, 70); c.font = "italic 13px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("(T không đổi)", "(constant T)"), 91, 92);
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 200);
    const cong = []; for (let V = 0.45; V <= 2.6; V += 0.02) cong.push([V, V0 * P0 / V]);
    MP.doThi(c, { x: 56, y: 14, w: 560, h: 150 }, { xMin: 0.4, xMax: 2.6, yMin: 0, yMax: 110, tenX: "V (L)", tenY: "p (kPa)", soLeX: 1 },
      [{ diem: cong, mau: "#9aa7b4", day: 1.5, net: [5, 4], kieu: "duong" }, { diem: diem, mau: "#e03131", day: 0, kieu: "diem" }]);
  }
  function capNhat() {
    const V = theTich(p);
    $("p-ra").textContent = chu(pDich, 0) + " kPa";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Áp suất", "Pressure"), "p = " + chu(p, 1) + " kPa") + o(hai("Thể tích quả bóng", "Balloon volume"), "V = " + chu(V, 2) + " L") + o("p·V", chu(p * V, 1) + " kPa·L");
    $("kq").innerHTML = hai("Áp suất trong chuông giảm thì quả bóng nở ra: p giảm một nửa, V tăng gấp đôi. Tích p·V luôn bằng " + chu(P0 * V0, 0) + " kPa·L. Bấm Ghi điểm ở vài áp suất để vẽ đường đẳng nhiệt (hypebol) trên đồ thị p–V.", "As the pressure in the jar falls, the balloon swells: halve p and V doubles. The product p·V always equals " + chu(P0 * V0, 0) + " kPa·L. Press Record at a few pressures to plot the isotherm (a hyperbola) on the p–V graph.");
  }
  $("p").addEventListener("input", function () { pDich = +$("p").value; capNhat(); });
  $("bom").addEventListener("click", function () { pDich = Math.max(20, Math.round(pDich * 0.85)); $("p").value = pDich; cang = 0.5; capNhat(); });
  $("van").addEventListener("click", function () { pDich = P0; $("p").value = P0; capNhat(); });
  $("ghi").addEventListener("click", function () { diem.push([theTich(p), p]); veDoThi(); });
  $("xoa").addEventListener("click", function () { diem = []; veDoThi(); });
  MP.khiDoiNgu(function () { capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 200); ve(); veDoThi(); });
  capNhat(); ve(); veDoThi(); truoc = performance.now(); requestAnimationFrame(lap);
})();
