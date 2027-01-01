/* Bóng bay chứa nước hơ trên ngọn nến không vỡ (Vật lí 12, Bài 4: nhiệt dung riêng). Tự viết cho Góc Lý - Tin.
   Ngọn nến truyền khoảng 6 W vào một mảng cao su 2 cm² ở đáy bóng (dày 0,3 mm, nhiệt dung khoảng 0,12 J/K).
   Nếu bên trong là nước, nhiệt truyền rất nhanh từ cao su vào nước (hệ số khoảng 0,3 W/K) và nước có nhiệt dung riêng lớn (4180 J/kg·K)
   nên cao su chỉ nóng hơn nước khoảng 20 °C, còn nước ấm lên rất chậm. Nếu bên trong là không khí, nhiệt gần như ở lại trong cao su:
   cao su nóng quá khoảng 140 °C thì mềm, rách và bóng nổ. Nước trong bóng nóng tới 100 °C thì sôi, không nóng thêm. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, P = 6, CP = 0.12, KL = 0.012, T0 = 25, TNO = 140, BX = 300, BY = 170;
  const CHAT = { nuoc: { ha: 0.3, m: 0.15, c: 4180, ten: ["150 mL nước", "150 mL of water"] }, it: { ha: 0.3, m: 0.02, c: 4180, ten: ["20 mL nước", "20 mL of water"] }, khi: { ha: 0.002, m: 0.0012, c: 1000, ten: ["không khí", "air"] } };
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let tr, tn, t, hoa, no, muoi, vet, manh;
  const ch = function () { return CHAT[$("chat").value]; }, nhanh = function () { return +$("nhanh").value; };
  function datLai() { tr = T0; tn = T0; t = 0; hoa = false; no = false; muoi = 0; vet = [[0, T0, T0]]; manh = []; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (!no && (hoa || t > 0)) { const dtT = h * nhanh(), n = Math.ceil(dtT / 0.005), c = ch();
      for (let i = 0; i < n; i++) { const dt = dtT / n, vao = c.ha * (tr - tn), pin = hoa ? P : 0;
        tr += (pin - vao - KL * (tr - T0)) / CP * dt; tn += vao / (c.m * c.c) * dt; if (tn > 100 && $("chat").value !== "khi") tn = 100; }
      t += dtT; if (hoa) muoi = Math.min(1, muoi + dtT / 120);
      if (tr > TNO) { no = true; for (let i = 0; i < 40; i++) { const a = Math.random() * 6.28, v = 80 + Math.random() * 160; manh.push({ x: BX, y: BY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, r: Math.random() * 6.28 }); } }
      if (!vet.length || t - vet[vet.length - 1][0] > Math.max(0.05, nhanh() * 0.05)) vet.push([t, tr, tn]); }
    manh.forEach(function (m) { m.vy += 300 * h; m.x += m.vx * h; m.y += m.vy * h; m.r += h * 6; });
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, tg = performance.now() / 1000;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#2b2f3a"); g.addColorStop(1, "#151821"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#5c4a3a"; c.fillRect(0, H - 40, W, 40);
    // nến
    const ny = hoa ? BY + 112 : BY + 150;
    c.fillStyle = "#f8f0e3"; c.fillRect(BX - 14, ny + 20, 28, H - 40 - ny - 20); c.strokeStyle = "#212529"; c.beginPath(); c.moveTo(BX, ny + 20); c.lineTo(BX, ny + 12); c.stroke();
    const gl = c.createRadialGradient(BX, ny, 2, BX, ny, 40); gl.addColorStop(0, "rgba(255,220,120,.35)"); gl.addColorStop(1, "rgba(255,220,120,0)"); c.fillStyle = gl; c.beginPath(); c.arc(BX, ny, 40, 0, 7); c.fill();
    const lc = 26 + Math.sin(tg * 17) * 2; const gf = c.createLinearGradient(0, ny + 12 - lc, 0, ny + 12); gf.addColorStop(0, "rgba(255,240,180,.95)"); gf.addColorStop(0.6, "#ff922b"); gf.addColorStop(1, "#4dabf7");
    c.fillStyle = gf; c.beginPath(); c.moveTo(BX - 6, ny + 12); c.quadraticCurveTo(BX - 8, ny, BX + Math.sin(tg * 11) * 1.5, ny + 12 - lc); c.quadraticCurveTo(BX + 8, ny, BX + 6, ny + 12); c.fill();
    if (!no) { // bóng bay
      const gb = c.createRadialGradient(BX - 30, BY - 40, 10, BX, BY, 110); gb.addColorStop(0, "#ff8787"); gb.addColorStop(0.7, "#e03131"); gb.addColorStop(1, "#a51111");
      c.fillStyle = gb; c.beginPath(); c.ellipse(BX, BY, 92, 104, 0, 0, 7); c.fill();
      c.fillStyle = "#a51111"; c.beginPath(); c.moveTo(BX - 8, BY - 102); c.lineTo(BX + 8, BY - 102); c.lineTo(BX + 4, BY - 116); c.lineTo(BX - 4, BY - 116); c.fill();
      c.strokeStyle = "#ced4da"; c.beginPath(); c.moveTo(BX, BY - 116); c.quadraticCurveTo(BX + 20, BY - 140, BX + 6, BY - 170); c.stroke();
      // nước bên trong (nhìn xuyên)
      const c2 = ch(); if ($("chat").value !== "khi") { const mucN = $("chat").value === "nuoc" ? 70 : 26; c.save(); c.beginPath(); c.ellipse(BX, BY, 88, 100, 0, 0, 7); c.clip(); c.fillStyle = "rgba(116,192,252,.45)"; c.fillRect(BX - 100, BY + 100 - mucN, 200, mucN + 10); c.restore(); }
      // vết muội và chỗ nóng
      c.fillStyle = "rgba(20,20,20," + (0.55 * muoi) + ")"; c.beginPath(); c.ellipse(BX, BY + 100, 20, 7, 0, 0, 7); c.fill();
      const nong = Math.max(0, Math.min(1, (tr - 40) / 70)); if (nong > 0) { c.fillStyle = "rgba(255,230,120," + nong + ")"; c.beginPath(); c.ellipse(BX, BY + 100, 14, 5, 0, 0, 7); c.fill(); }
    } else { c.fillStyle = "#e03131"; manh.forEach(function (m) { c.save(); c.translate(m.x, m.y); c.rotate(m.r); c.fillRect(-6, -3, 12, 6); c.restore(); });
      c.fillStyle = "#ffd43b"; c.font = "800 34px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("BỤP!", "POP!"), BX, BY); }
    // bảng
    c.fillStyle = "rgba(255,255,255,.93)"; c.beginPath(); c.roundRect(W - 236, 56, 220, 110, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("t = " + chu(t, 0) + " s", W - 224, 80);
    c.fillText(MP.t("Cao su ở đáy", "Rubber at the bottom") + ": " + chu(tr, 0) + " °C", W - 224, 104, 200);
    c.fillText(MP.t("Bên trong", "Inside") + ": " + chu(tn, 1) + " °C", W - 224, 128, 200);
    c.fillText(MP.t("Cao su rách ở", "Rubber tears at") + " ~" + TNO + " °C", W - 224, 152, 200);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Bóng nước trên ngọn nến", "Water balloon over a candle"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    if (nhanh() > 1) { c.fillStyle = "#ffa8a8"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Tua nhanh ×" + nhanh(), "Fast forward ×" + nhanh()), 20, H - 52); }
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const tM = Math.max(10, Math.ceil(t / 10) * 10);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: tM, yMin: 0, yMax: 160, tenX: "t (s)", tenY: "T (°C)" },
      [{ diem: [[0, TNO], [tM, TNO]], mau: "#c92a2a", day: 1.5, net: [6, 5] }, { diem: vet.map(function (q) { return [q[0], q[1]]; }), mau: "#e8590c", day: 2.5 }, { diem: vet.map(function (q) { return [q[0], q[2]]; }), mau: "#1971c2", day: 2.5 }]);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [["#e8590c", MP.t("cao su ở đáy bóng", "rubber at the bottom")], ["#1971c2", MP.t("nước hoặc khí bên trong", "water or air inside")], ["#c92a2a", MP.t("cao su rách", "rubber tears")]].forEach(function (d, i) { c.fillStyle = d[0]; c.fillRect(380, 62 + i * 16, 14, 3); c.fillText(d[1], 400, 67 + i * 16); });
  }
  function capNhat() {
    $("nhanh-ra").textContent = "×" + nhanh();
    $("hoa").querySelector(".vi").textContent = hoa ? "Rút nến ra" : "Đưa nến vào"; $("hoa").querySelector(".en").textContent = hoa ? "Take the candle away" : "Bring the candle in";
    const c = ch(), o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Trong bóng", "Inside the balloon"), hai(c.ten[0], c.ten[1])) + o(hai("Nhiệt lượng đã nhận", "Heat taken in"), chu(c.m * c.c * (tn - T0), 0) + " J") + o(hai("Cao su ở đáy", "Rubber at the bottom"), chu(tr, 0) + " °C");
    $("kq").innerHTML = no ? hai("Bóng chứa không khí nổ sau " + chu(t, 1) + " s: không khí nhận nhiệt rất kém nên nhiệt dồn hết vào lớp cao su mỏng, cao su nóng quá và rách.", "The air-filled balloon popped after " + chu(t, 1) + " s: air takes in heat very poorly, so the heat stays in the thin rubber, which gets too hot and tears.")
      : !hoa ? hai("Chọn thứ chứa trong bóng rồi bấm Đưa nến vào.", "Choose what is inside the balloon, then press Bring the candle in.")
      : $("chat").value === "khi" ? hai("Cao su đang nóng lên rất nhanh…", "The rubber is heating up very fast…")
      : (tn >= 99.9 ? hai("Nước trong bóng đã sôi ở 100 °C: nhiệt nhận thêm dùng để hoá hơi nên nước không nóng hơn, cao su vẫn chưa tới mức rách. ", "The water in the balloon is boiling at 100 °C: extra heat turns water into steam, so it gets no hotter and the rubber stays below tearing point. ") : "") + hai("Nước hút nhiệt từ cao su rất nhanh và cần nhiều nhiệt để nóng lên (c = 4180 J/kg·K), nên cao su chỉ ở khoảng " + chu(tr, 0) + " °C, bóng không vỡ. Vết đen ở đáy là muội nến.", "The water draws heat from the rubber quickly and needs a lot of heat to warm up (c = 4180 J/kg·K), so the rubber stays at about " + chu(tr, 0) + " °C and the balloon does not burst. The black mark is candle soot.");
  }
  $("hoa").addEventListener("click", function () { if (no) datLai(); hoa = !hoa; });
  $("lai").addEventListener("click", datLai);
  $("chat").addEventListener("change", datLai);
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  datLai(); requestAnimationFrame(lap);
})();
