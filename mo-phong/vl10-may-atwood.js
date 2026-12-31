/* Máy Atwood: hai vật nối bằng dây qua ròng rọc – định luật II Newton cho hệ vật (Vật lí 10, Bài 15, 17, 20). Tự viết cho Góc Lý - Tin.
   Dây không dãn, ròng rọc nhẹ, bỏ qua ma sát: a = (m₁ − m₂)g/(m₁ + m₂), lực căng T = 2m₁m₂g/(m₁ + m₂).
   Cổng quang điện đặt cách vị trí thả 0,50 m đo thời gian t, từ đó tính a = 2s/t². */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 460, CX = 320, PY = 62, PR = 30, Y0 = 262, BAN = 432, K = 250, G = 9.8, S_CONG = 0.5;
  const XT = CX - PR, XP = CX + PR;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 200), s = 0, v = 0, tg = 0, chay = false, xong = false, truoc = 0, tCong = null, du = [];
  const m1 = function () { return +$("m1").value; }, m2 = function () { return +$("m2").value; };
  function chu(x, n) { const t = MP.so(x, n); return MP.ngu() === "en" ? t.replace(/,/g, ".") : t; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const aLT = function () { return (m1() - m2()) * G / (m1() + m2()); };
  const tLT = function () { return 2 * m1() * m2() * G / (m1() + m2()); };
  const sMax = function () { return (BAN - 18 - 22 * Math.sqrt(Math.max(m1(), m2())) - Y0) / K; };
  function datLai() { s = 0; v = 0; tg = 0; tCong = null; du = [[0, 0]]; chay = false; xong = false; nut(); capNhat(); ve(); veDoThi(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả hệ vật"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Release"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    const a = aLT(), s0 = s;
    // s > 0: vật 1 (bên trái) đi xuống
    tg += h; v = a * tg; s = a * tg * tg / 2; // nghiệm đúng của chuyển động nhanh dần đều
    if (tCong === null && Math.abs(s) >= S_CONG && Math.abs(s0) < S_CONG) tCong = Math.sqrt(2 * S_CONG / Math.abs(a));
    if (Math.abs(s) >= sMax()) { s = Math.sign(s) * sMax(); v = 0; chay = false; xong = true; nut(); }
    du.push([tg, Math.abs(v)]);
    ve(); veDoThi(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function khoi(c, x, y, m, ten, mau) {
    const h = 18 + 22 * Math.sqrt(m), w = 34;
    MP.bong(c, .8);
    const g = c.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    g.addColorStop(0, mau[0]); g.addColorStop(.45, mau[1]); g.addColorStop(1, mau[2]);
    c.fillStyle = g; c.beginPath(); c.roundRect(x - w / 2, y, w, h, 4); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(x - w / 2 + 4, y + 3, 4, h - 6);
    c.fillStyle = "#1b2430"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten, x, y + h / 2 + 4);
    return h;
  }
  function muiTen(c, x, y, dy, mau, nhan, ben) {
    if (Math.abs(dy) < 4) return;
    c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + dy - Math.sign(dy) * 8); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x, y + dy); c.lineTo(x - 6, y + dy - Math.sign(dy) * 10); c.lineTo(x + 6, y + dy - Math.sign(dy) * 10); c.closePath(); c.fill();
    c.font = "700 12px 'Be Vietnam Pro', Arial"; const w = c.measureText(nhan).width + 12;
    const xn = ben < 0 ? x - 8 - w : x + 8;
    c.fillStyle = "rgba(15,25,40,.85)"; c.beginPath(); c.roundRect(xn, y + dy / 2 - 9, w, 18, 9); c.fill();
    c.fillStyle = mau; c.textAlign = "left"; c.fillText(nhan, xn + 6, y + dy / 2 + 4);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(450, 300, 160, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 530, 336);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    // giá và ròng rọc
    MP.bong(c, .8); MP.kimLoai(c, CX + 110, PY - 30, 12, BAN - PY + 30, false); MP.kimLoai(c, CX - 6, PY - 32, 128, 10, true); MP.bong(c, 0);
    c.fillStyle = "#1f2733"; c.beginPath(); c.roundRect(CX + 80, BAN - 12, 72, 14, 4); c.fill();
    c.strokeStyle = "#5b6774"; c.lineWidth = 4; c.beginPath(); c.moveTo(CX, PY - 24); c.lineTo(CX, PY); c.stroke(); c.lineWidth = 1;
    // thước đo
    c.fillStyle = "rgba(255,250,230,.9)"; c.fillRect(96, Y0 - 10, 26, BAN - Y0 + 4); c.strokeStyle = "#8a7a4a"; c.strokeRect(96, Y0 - 10, 26, BAN - Y0 + 4);
    c.fillStyle = "#4a3f22"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let d = 0; d <= 0.66; d += 0.05) { const y = Y0 + d * K; c.fillRect(96, y, Math.round(d * 100) % 10 === 0 ? 12 : 6, 1); if (Math.round(d * 100) % 10 === 0) c.fillText(chu(d * 100, 0), 106, y + 4); }
    c.fillText("cm", 100, Y0 - 14);
    // cổng quang điện
    const yC = Y0 + S_CONG * K, xg = aLT() >= 0 ? XT : XP;
    c.fillStyle = "#263238"; c.fillRect(xg - 34, yC - 8, 12, 16); c.fillRect(xg + 22, yC - 8, 12, 16);
    c.strokeStyle = tCong !== null ? "rgba(255,60,60,.4)" : "rgba(255,60,60,.9)"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(xg - 22, yC); c.lineTo(xg + 22, yC); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#132a4a"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = xg === XT ? "right" : "left"; c.fillText(MP.t("cổng quang", "light gate"), xg === XT ? xg - 38 : xg + 38, yC + 4);
    // dây và vật
    const y1 = Y0 + s * K, y2 = Y0 - s * K;
    c.strokeStyle = "#f2f4f7"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(XT, PY); c.lineTo(XT, y1); c.moveTo(XP, PY); c.lineTo(XP, y2); c.stroke(); c.lineWidth = 1;
    const h1 = khoi(c, XT, y1, m1(), "m₁", ["#8a5a12", "#e7b75a", "#7a4c0c"]);
    const h2 = khoi(c, XP, y2, m2(), "m₂", ["#3a5d82", "#9cc3ea", "#2c4766"]);
    // ròng rọc quay theo dây
    const goc = s * K / PR;
    MP.bong(c, .7); const gr = c.createRadialGradient(CX - 8, PY - 8, 3, CX, PY, PR); gr.addColorStop(0, "#f3f6f9"); gr.addColorStop(.7, "#a9b5c1"); gr.addColorStop(1, "#5d6976");
    c.fillStyle = gr; c.beginPath(); c.arc(CX, PY, PR, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#4b5663"; c.lineWidth = 2; for (let k = 0; k < 3; k++) { const a = goc + k * 2 * Math.PI / 3; c.beginPath(); c.moveTo(CX, PY); c.lineTo(CX + Math.cos(a) * (PR - 5), PY + Math.sin(a) * (PR - 5)); c.stroke(); } c.lineWidth = 1;
    c.fillStyle = "#2b3440"; c.beginPath(); c.arc(CX, PY, 5, 0, 7); c.fill();
    if ($("luc").checked) {
      const k = 34 / (Math.max(m1(), m2()) * G);
      muiTen(c, XT - 26, y1 + h1 / 2, m1() * G * k, "#ff6b6b", "P₁", -1); muiTen(c, XT - 26, y1 + h1 / 2, -tLT() * k, "#3ee08d", "T", -1);
      muiTen(c, XP + 26, y2 + h2 / 2, m2() * G * k, "#ff6b6b", "P₂"); muiTen(c, XP + 26, y2 + h2 / 2, -tLT() * k, "#3ee08d", "T");
    }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Máy Atwood", "Atwood machine"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 46, 214, 64, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("a = (m₁ − m₂)g / (m₁ + m₂)", 123, 72, 200); c.fillText("T = 2m₁m₂g / (m₁ + m₂)", 123, 98, 200);
    if (tCong !== null) {
      c.fillStyle = "rgba(15,25,40,.85)"; c.beginPath(); c.roundRect(W - 206, 14, 190, 58, 8); c.fill();
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillStyle = "#7CFC9A";
      c.fillText("t = " + chu(tCong, 3) + " s", W - 194, 36); c.fillStyle = "#cfd8e3"; c.fillText("a = 2s/t² = " + chu(2 * S_CONG / tCong / tCong, 2) + " m/s²", W - 194, 58, 172);
    }
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 200);
    const a = Math.abs(aLT()), tM = Math.max(1, Math.sqrt(2 * sMax() / Math.max(a, 0.05)) * 1.1);
    MP.doThi(c, { x: 56, y: 14, w: 560, h: 150 }, { xMin: 0, xMax: Math.min(tM, 6), yMin: 0, yMax: Math.max(0.5, a * Math.min(tM, 6) * 1.05), tenX: "t (s)", tenY: "v (m/s)" }, [{ diem: du, mau: "#2e6fb0", day: 2, kieu: "duong" }]);
  }
  function capNhat() {
    $("m1-ra").textContent = chu(m1(), 2) + " kg"; $("m2-ra").textContent = chu(m2(), 2) + " kg";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    const a = aLT();
    $("so-lieu").innerHTML = o(hai("Gia tốc theo lí thuyết", "Theoretical acceleration"), chu(Math.abs(a), 2) + " m/s²") +
      o(hai("Lực căng dây", "String tension"), chu(tLT(), 2) + " N", hai("trọng lượng m₁: ", "weight of m₁: ") + chu(m1() * G, 2) + " N") +
      o(hai("Gia tốc đo bằng cổng quang", "Acceleration from the light gate"), tCong !== null ? chu(2 * S_CONG / tCong / tCong, 2) + " m/s²" : "–");
    $("kq").innerHTML = Math.abs(a) < 1e-9
      ? hai("Hai vật bằng nhau: hợp lực bằng 0, hệ đứng yên (hoặc chuyển động thẳng đều nếu đang chuyển động).", "Equal masses: the net force is zero, so the system stays at rest (or keeps moving steadily).")
      : hai("Hệ chuyển động nhanh dần đều. Hợp lực (m₁ − m₂)g làm tăng tốc cả hai vật có tổng khối lượng m₁ + m₂ nên gia tốc nhỏ hơn g. Lực căng dây nằm giữa trọng lượng của hai vật.", "The system speeds up uniformly. The net force (m₁ − m₂)g accelerates the total mass m₁ + m₂, so the acceleration is less than g. The tension lies between the two weights.");
  }
  ["m1", "m2"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("luc").addEventListener("change", ve);
  $("chay").addEventListener("click", function () { if (xong) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 200); ve(); veDoThi(); });
  datLai();
})();
