/* Tên lửa bóng bay chạy trên sợi dây – chuyển động bằng phản lực (Vật lí 10, Bài 29). Tự viết cho Góc Lý - Tin.
   Khí trong bóng có áp suất dư Δp ≈ 2 kPa phụt ra qua miệng tiết diện S với tốc độ u = √(2Δp/ρ); lực đẩy F = ρSu² = 2Δp·S.
   Bóng chịu thêm lực cản không khí ½ρC·A·v² và ma sát của ống hút trên dây. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, RHO = 1.2, DP = 2000, CD = 0.5, MV = 0.006, MS = 0.3, G = 9.8, LDAY = 8, X0 = 40, XK = 600, YD = 150;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), x = 0, v = 0, Vk = 0, tg = 0, chay = false, truoc = 0, ghi = [], khoi = [], pMax = 0, mKhiDau = 0;
  const Vb = function () { return +$("vb").value / 1000; }, dm = function () { return +$("dm").value / 1000; };
  const S = function () { return Math.PI * dm() * dm() / 4; }, u = function () { return Math.sqrt(2 * DP / RHO); };
  const rB = function (V) { return Math.cbrt(3 * Math.max(V, 2e-5) / (4 * Math.PI)); };
  function chu(z, n) { const s = MP.so(z, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { x = 0; v = 0; Vk = Vb(); tg = 0; chay = false; ghi = []; khoi = []; pMax = 0; mKhiDau = RHO * 1.03 * Vb(); nut(); capNhat(); ve(); veDo(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả miệng bóng"; b.querySelector(".en").textContent = chay ? "Pause" : "Let go of the balloon"; }
  function buoc(h) {
    const conKhi = Vk > 0, m = MV + RHO * 1.03 * Vk, A = Math.max(Math.PI * Math.pow(rB(Vk), 2), 0.008); // bóng xẹp vẫn bị gió cản
    let F = conKhi ? 2 * DP * S() : 0;
    if (conKhi) Vk = Math.max(0, Vk - S() * u() * h);
    const ma = MS * m * G, can = 0.5 * RHO * CD * A * v * v;
    let a = (F - can) / m;
    if (v > 0 || F > ma) a -= ma / m; else a = 0;
    v = Math.max(0, v + a * h); x += v * h; tg += h;
    if (x >= LDAY - 0.15) { x = LDAY - 0.15; v = 0; }
  }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 20; i++) buoc(h / 20);
    pMax = Math.max(pMax, (MV + RHO * 1.03 * Vk) * v);
    if (Vk > 0 && Math.random() < 0.8) khoi.push([x, 0]);
    khoi.forEach(function (k) { k[1] += h; }); khoi = khoi.filter(function (k) { return k[1] < 0.5; });
    if (Math.floor(tg / 0.05) >= ghi.length) ghi.push([tg, v]);
    if ((v === 0 && Vk === 0 && tg > 0.1) || tg > 12) { chay = false; nut(); veDo(); }
    ve(); capNhat(); if (ghi.length % 4 === 0) veDo();
    if (chay) requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, K = (XK - X0) / LDAY;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(240, 250, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 325, 292);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    // hai giá và sợi dây
    MP.kimLoai(c, X0 - 14, YD - 6, 8, H - 40 - YD + 6, false); MP.kimLoai(c, XK + 6, YD - 6, 8, H - 40 - YD + 6, false);
    c.strokeStyle = "#495057"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(X0 - 10, YD); c.lineTo(XK + 10, YD); c.stroke(); c.lineWidth = 1;
    // thước trên sàn
    c.fillStyle = "#f2d16b"; c.fillRect(X0, H - 64, XK - X0, 16); c.fillStyle = "#3b2a14"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let d = 0; d <= LDAY + 1e-9; d += 0.25) { const px = X0 + d * K; c.fillRect(px, H - 64, 1, Math.round(d * 4) % 4 === 0 ? 10 : 5); if (Math.round(d * 4) % 4 === 0 && d < LDAY - 0.1) c.fillText(chu(d, 0) + " m", px + 3, H - 50); }
    // luồng khí phụt ra
    khoi.forEach(function (k) { const px = X0 + k[0] * K - 30 - k[1] * 160, a = 0.35 * (1 - k[1] / 0.5); c.fillStyle = "rgba(255,255,255," + a + ")"; c.beginPath(); c.arc(px, YD + 30 + (Math.random() - 0.5) * 8, 4 + k[1] * 20, 0, 7); c.fill(); });
    // bóng bay + ống hút
    const r = Math.max(14, rB(Vk) * 300), bx = X0 + x * K, by = YD + 10 + r * 0.6;
    c.fillStyle = "#fab005"; c.fillRect(bx - 40, YD - 3, 60, 6);
    c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(bx - 20, YD); c.lineTo(bx - 20, by - r * 0.5); c.moveTo(bx, YD); c.lineTo(bx, by - r * 0.5); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .5); const gb = c.createRadialGradient(bx - r * 0.3, by - r * 0.4, 2, bx - 10, by, r * 1.3); gb.addColorStop(0, "#74c0fc"); gb.addColorStop(1, "#1864ab");
    c.fillStyle = gb; c.beginPath(); c.ellipse(bx - 10, by, r * 1.25, r, 0, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#1864ab"; c.beginPath(); c.moveTo(bx - 10 - r * 1.2, by - 5); c.lineTo(bx - 10 - r * 1.25 - 12, by - 6); c.lineTo(bx - 10 - r * 1.25 - 12, by + 6); c.lineTo(bx - 10 - r * 1.2, by + 5); c.fill();
    // mũi tên lực đẩy và vận tốc khí
    if (Vk > 0 && chay) { c.strokeStyle = "#2f9e44"; c.fillStyle = "#2f9e44"; c.lineWidth = 3; c.beginPath(); c.moveTo(bx + r * 1.1, by); c.lineTo(bx + r * 1.1 + 50, by); c.stroke(); c.beginPath(); c.moveTo(bx + r * 1.1 + 58, by); c.lineTo(bx + r * 1.1 + 48, by - 6); c.lineTo(bx + r * 1.1 + 48, by + 6); c.fill(); c.lineWidth = 1;
      c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("F", bx + r * 1.1 + 22, by - 8); }
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Tên lửa bóng bay", "Balloon rocket"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 14, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("m·v = m_k·u", W - 116, 38, 186); c.fillText("F = ρ·S·u²", W - 116, 64);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 220);
    const vm = Math.max(4, Math.ceil(Math.max.apply(null, ghi.map(function (r) { return r[1]; }).concat([0])) + 1));
    MP.doThi(c, { x: 56, y: 16, w: 560, h: 170 }, { xMin: 0, xMax: Math.max(2, Math.ceil(tg)), yMin: 0, yMax: vm, tenX: "t (s)", tenY: "v (m/s)" }, [{ diem: ghi, mau: "#1c7ed6", day: 2.5 }]);
  }
  function capNhat() {
    $("vb-ra").textContent = chu(+$("vb").value, 1) + " L"; $("dm-ra").textContent = chu(+$("dm").value, 0) + " mm";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Tốc độ khí phụt ra", "Air jet speed"), chu(u(), 0) + " m/s") + o(hai("Lực đẩy", "Thrust"), chu(2 * DP * S(), 2) + " N")
      + o(hai("Khối lượng khí ban đầu", "Air mass at start"), chu(mKhiDau * 1000, 1) + " g") + o(hai("Tốc độ bóng", "Balloon speed"), chu(v, 2) + " m/s")
      + o(hai("Quãng đường", "Distance"), chu(x, 2) + " m") + o(hai("Thời gian phụt khí", "Jet time"), chu(Vb() / (S() * u()), 2) + " s");
    let t;
    if (tg === 0) t = hai("Bóng bay được dán vào ống hút luồn trên sợi dây căng ngang. Thả miệng bóng để khí phụt ra phía sau.", "The balloon is taped to a straw threaded on a tight string. Let go of the neck so the air rushes out backwards.");
    else if (Vk > 0) t = hai("Khí bị đẩy ra phía sau thì bóng bị đẩy về phía trước: tổng động lượng của bóng và khí phụt ra vẫn bằng 0.", "Air is pushed backwards, so the balloon is pushed forwards: the total momentum of the balloon and the jet stays zero.");
    else if (x >= LDAY - 0.16) t = hai("Bóng chạy hết sợi dây và đập vào giá bên kia.", "The balloon reaches the end of the string and hits the far stand.");
    else t = hai("Hết khí, không còn lực đẩy. Lực cản không khí và ma sát làm bóng chậm dần rồi dừng sau " + chu(x, 2) + " m.", "The air has run out, so there is no thrust. Air drag and friction slow the balloon until it stops after " + chu(x, 2) + " m.");
    $("kq").innerHTML = t;
  }
  ["vb", "dm"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (!chay && tg > 0 && Vk === 0) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); ve(); veDo(); });
  datLai();
})();
