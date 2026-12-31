/* Bóng bay trên miệng chai nhúng nước nóng, nước đá – định luật Charles (Vật lí 12, Bài 10). Tự viết cho Góc Lý - Tin.
   Áp suất gần như không đổi (vỏ bóng chùng) nên V/T = hằng số. Chai 500 mL ở 27 °C, bóng còn xẹp. Khí nở ra thì bóng phồng, khí co lại thì bóng bị hút lõm vào chai. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, V0 = 500, T0 = 300, TAU = 5;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), T = T0, chay = false, truoc = 0, diem = [], tg = 0;
  const Tb = function () { return +$("nuoc").value + 273; };
  const V = function () { return V0 * T / T0; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t; tg += h;
    T += (Tb() - T) * (1 - Math.exp(-h / TAU));
    if (Math.floor(tg / 0.5) >= diem.length) diem.push([T - 273, V()]);
    if (Math.abs(T - Tb()) < 0.2) { T = Tb(); diem.push([T - 273, V()]); chay = false; }
    ve(); veDo(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function batDau() { chay = true; tg = 0; truoc = performance.now(); diem.push([T - 273, V()]); requestAnimationFrame(lap); }
  function ve() {
    const c = ctx, nong = Tb() > T0 + 5, lanh = Tb() < T0 - 5;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 30, 170, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 115, 76);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const cx = 290, day = H - 40;
    // cốc thuỷ tinh lớn chứa nước
    const mauNuoc = nong ? "rgba(240,120,60,.35)" : lanh ? "rgba(120,190,240,.45)" : "rgba(140,190,230,.3)";
    c.fillStyle = mauNuoc; c.fillRect(cx - 130, day - 150, 260, 150);
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 132, day - 200); c.lineTo(cx - 132, day); c.lineTo(cx + 132, day); c.lineTo(cx + 132, day - 200); c.stroke(); c.lineWidth = 1;
    if (lanh) { c.fillStyle = "rgba(255,255,255,.75)"; [[-100, 140], [80, 132], [-60, 128], [100, 145], [20, 136]].forEach(function (p) { c.beginPath(); c.roundRect(cx + p[0] - 14, day - p[1] - 12, 28, 22, 4); c.fill(); }); }
    if (nong) { c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 2; for (let i = 0; i < 4; i++) { const x0 = cx - 90 + i * 60, ph = tg * 3 + i; c.beginPath(); c.moveTo(x0, day - 160); c.bezierCurveTo(x0 + 10 * Math.sin(ph), day - 180, x0 - 10 * Math.sin(ph), day - 195, x0 + 4, day - 215); c.stroke(); } c.lineWidth = 1; }
    // chai thuỷ tinh 500 mL
    const rc = 62, ry = day - 175, rm = 16;
    c.beginPath(); c.moveTo(cx - rc, day - 6); c.lineTo(cx + rc, day - 6); c.lineTo(cx + rc, ry + 30); c.bezierCurveTo(cx + rc, ry, cx + rm + 2, ry - 10, cx + rm, ry - 40); c.lineTo(cx - rm, ry - 40); c.bezierCurveTo(cx - rm - 2, ry - 10, cx - rc, ry, cx - rc, ry + 30); c.closePath();
    const gk = c.createLinearGradient(cx - rc, 0, cx + rc, 0); gk.addColorStop(0, "rgba(160,210,200,.6)"); gk.addColorStop(.3, "rgba(240,252,250,.35)"); gk.addColorStop(1, "rgba(120,180,170,.6)");
    c.fillStyle = gk; c.fill(); c.strokeStyle = "rgba(60,110,105,.95)"; c.lineWidth = 2.5; c.stroke(); c.lineWidth = 1;
    // bóng bay
    const dV = V() - V0, mouth = ry - 40;
    c.fillStyle = "#e03131";
    if (dV >= 0) {
      const r = Math.max(6, Math.cbrt(3 * dV / (4 * Math.PI)) * 22);
      c.beginPath(); c.moveTo(cx - rm - 2, mouth); c.lineTo(cx + rm + 2, mouth); c.lineTo(cx + rm + 2, mouth - 12); c.lineTo(cx - rm - 2, mouth - 12); c.fill();
      MP.bong(c, .5); const gb = c.createRadialGradient(cx - r / 3, mouth - 12 - r - r / 3, 2, cx, mouth - 12 - r, r * 1.1); gb.addColorStop(0, "#ff8787"); gb.addColorStop(1, "#c92a2a");
      c.fillStyle = gb; c.beginPath(); c.ellipse(cx, mouth - 10 - r, r * 0.92, r, 0, 0, 7); c.fill(); MP.bong(c, 0);
      if (r < 10) { c.fillStyle = "#c92a2a"; c.beginPath(); c.ellipse(cx + 8, mouth - 18, 14, 5, -0.5, 0, 7); c.fill(); }
    } else {
      const sau = Math.min(120, Math.cbrt(3 * -dV / (4 * Math.PI)) * 30);
      c.fillStyle = "#e03131"; c.fillRect(cx - rm - 2, mouth - 6, 2 * rm + 4, 8);
      c.globalAlpha = 0.85; c.beginPath(); c.moveTo(cx - rm + 2, mouth); c.quadraticCurveTo(cx - rm - 4, mouth + sau * 0.7, cx, mouth + sau); c.quadraticCurveTo(cx + rm + 4, mouth + sau * 0.7, cx + rm - 2, mouth); c.closePath(); c.fill(); c.globalAlpha = 1;
    }
    // nhiệt kế trong cốc
    const nx = cx + 105; c.fillStyle = "#fff"; c.beginPath(); c.roundRect(nx - 5, day - 230, 10, 210, 5); c.fill(); c.strokeStyle = "#868e96"; c.stroke();
    const hTb = (Tb() - 263) / 110 * 190; c.fillStyle = "#e03131"; c.fillRect(nx - 2, day - 30 - hTb, 4, hTb + 8); c.beginPath(); c.arc(nx, day - 22, 8, 0, 7); c.fill();
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.9)"; c.beginPath(); c.roundRect(448, 140, 180, 78, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [MP.t("Nước", "Water") + ": " + chu(Tb() - 273, 0) + " °C", MP.t("Khí", "Air") + ": " + chu(T - 273, 1) + " °C", "V = " + chu(V(), 0) + " mL"].forEach(function (d, i) { c.fillText(d, 458, 162 + i * 22, 162); });
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Bóng bay trên miệng chai", "Balloon on a bottle"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 50, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("V/T = hằng số", W - 106, 74, 168); c.fillText("V₁/T₁ = V₂/T₂", W - 106, 100);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: -300, xMax: 100, yMin: 0, yMax: 700, tenX: "t (°C)", tenY: "V (mL)", soLeX: 0 },
      [{ diem: [[-273, 0], [100, V0 * 373 / T0]], mau: "#868e96", day: 1.5, net: [6, 4] }, { diem: diem, mau: "#e03131", kieu: "diem" }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Kéo dài đường thẳng: V = 0 ở −273 °C (0 K)", "Extend the line: V = 0 at −273 °C (0 K)"), 70, 228, 540);
  }
  function capNhat() {
    $("nuoc-ra").textContent = chu(+$("nuoc").value, 0) + " °C";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const dV = V() - V0;
    $("so-lieu").innerHTML = o(hai("Thể tích khí", "Air volume"), chu(V(), 0) + " mL") + o(hai("Thể tích bóng", "Balloon volume"), (dV >= 0 ? chu(dV, 0) : "−" + chu(-dV, 0)) + " mL") + o("V/T", chu(V() / T, 3) + " mL/K");
    let t;
    if (Math.abs(T - T0) < 1) t = hai("Chai 500 mL ở 27 °C, bóng bay xẹp bịt miệng chai. Chọn nhiệt độ nước rồi nhúng chai vào.", "A 500 mL bottle at 27 °C with a flat balloon over its neck. Choose the water temperature and put the bottle in.");
    else if (dV > 0) t = hai("Khí trong chai nóng lên và nở ra, đẩy bóng phồng lên. Thể tích tăng tỉ lệ với nhiệt độ tuyệt đối.", "The air warms and expands, blowing the balloon up. The volume grows in proportion to the absolute temperature.");
    else t = hai("Khí trong chai lạnh đi và co lại, không khí bên ngoài ép bóng lõm sâu vào trong chai.", "The air cools and shrinks, so the outside air pushes the balloon down into the bottle.");
    $("kq").innerHTML = t;
  }
  $("nuoc").addEventListener("input", function () { capNhat(); ve(); });
  $("chay").addEventListener("click", function () { if (!chay) batDau(); });
  $("lai").addEventListener("click", function () { T = T0; chay = false; diem = []; tg = 0; capNhat(); ve(); veDo(); });
  MP.khiDoiNgu(function () { capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); ve(); veDo(); });
  capNhat(); ve(); veDo();
})();
