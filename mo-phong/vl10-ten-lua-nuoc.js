/* Tên lửa nước – chai nhựa bơm khí nén, nước phụt xuống, chai bay lên (Vật lí 10, Bài 29: định luật bảo toàn động lượng, chuyển động bằng phản lực). Tự viết cho Góc Lý - Tin.
   Chai 1,5 L, miệng phun đường kính 21 mm, vỏ chai và cánh 100 g. Khí trong chai giãn đoạn nhiệt (p·V^1,4 = hằng số) đẩy nước ra với tốc độ u = √(2(p − pa)/ρ).
   Lực đẩy F = ρ·A·u² (động lượng nước phụt ra mỗi giây). Sau khi hết nước, chai bay tiếp như vật ném lên có lực cản không khí (Cd = 0,3). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, PA = 101325, RHO = 1000, V = 1.5e-3, A = Math.PI * 0.0105 * 0.0105, M0 = 0.1, AB = Math.PI * 0.045 * 0.045, CD = 0.3, RA = 1.2, G = 9.8;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240);
  let qd = null, tg = 0, truoc = 0, chay = false, lan = [];
  const p0 = function () { return +$("ap").value; };
  const f = function () { return +$("nuoc").value / 100; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function tinh(pb, ff, luu) { // tích phân chuyển động; trả về quỹ đạo nếu luu
    let Vw = V * ff, pp = PA + pb * 1e5; const P0 = pp, Va0 = V * (1 - ff);
    let y = 0, v = 0, t = 0, vmax = 0, Fmax = 0; const d = luu ? [[0, 0, 0, Vw, 0]] : null;
    while (Vw > 0 && Va0 > 0) {
      const dt = 2e-4, Va = V - Vw; pp = P0 * Math.pow(Va0 / Va, 1.4); if (pp <= PA) break;
      const u = Math.sqrt(2 * (pp - PA) / RHO), m = M0 + RHO * Vw, F = RHO * A * u * u;
      v += (F - m * G - Math.sign(v) * 0.5 * RA * CD * AB * v * v) / m * dt; y += v * dt; if (y < 0) { y = 0; if (v < 0) v = 0; }
      Vw -= A * u * dt; t += dt; vmax = Math.max(vmax, v); Fmax = Math.max(Fmax, F);
      if (luu && t - d[d.length - 1][0] >= 0.002) d.push([t, y, v, Math.max(0, Vw), F]);
    }
    const tDay = t; let yMax = y;
    while (y >= 0 && t < 30) {
      const dt = 2e-3; v += (-M0 * G - Math.sign(v) * 0.5 * RA * CD * AB * v * v) / M0 * dt; y += v * dt; t += dt; if (y > yMax) yMax = y;
      if (luu && t - d[d.length - 1][0] >= 0.02) d.push([t, Math.max(0, y), v, 0, 0]);
    }
    return { d: d, tDay: tDay, yMax: yMax, vmax: vmax, Fmax: Fmax, tBay: t };
  }
  function vitri() { // nội suy trạng thái tại thời điểm tg
    if (!qd) return [0, 0, 0, V * f(), 0];
    const d = qd.d; if (tg >= d[d.length - 1][0]) return d[d.length - 1];
    let i = 1; while (d[i][0] < tg) i++;
    const a = d[i - 1], b = d[i], k = (tg - a[0]) / (b[0] - a[0] || 1);
    return a.map(function (x, j) { return x + (b[j] - x) * k; });
  }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    tg += tg < qd.tDay + 0.02 ? h * 0.05 : h; // quay chậm 20 lần khi nước đang phụt
    if (tg >= qd.tBay) { tg = qd.tBay; chay = false; lan.push([f() * 100, qd.yMax, p0()]); veDo(); }
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, s = vitri(), y = s[1];
    const tam = Math.max(0, y - 14); // camera bám theo khi lên cao
    const k = 11; // px mỗi mét
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#74c0fc"); g.addColorStop(1, "#d0ebff"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const dat = H - 40 + tam * k;
    // mây
    c.fillStyle = "rgba(255,255,255,.8)"; [[90, 20], [470, 35], [260, 60], [560, 80]].forEach(function (m) { const yy = H - 40 - m[1] * k + tam * k; if (yy > -30 && yy < H) { c.beginPath(); c.ellipse(m[0], yy, 46, 14, 0, 0, 7); c.ellipse(m[0] + 30, yy - 8, 30, 12, 0, 0, 7); c.fill(); } });
    // thước độ cao
    c.fillStyle = "rgba(19,42,74,.75)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    for (let m = 0; m <= 80; m += 5) { const yy = dat - m * k; if (yy < 10 || yy > H - 30) continue; c.fillRect(44, yy, 10, 1); c.fillText(m + " m", 40, yy + 4); }
    if (dat < H + 60) { c.fillStyle = "#5c940d"; c.fillRect(0, dat, W, H); c.fillStyle = "#868e96"; c.fillRect(300, dat - 10, 40, 10); }
    // tên lửa
    const rx = 320, ry = dat - y * k - 10;
    c.save(); c.translate(rx, ry);
    const nuocCon = s[3] / V;
    c.fillStyle = "rgba(230,245,255,.9)"; c.strokeStyle = "#1c7ed6"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(-9, 0); c.lineTo(-11, -14); c.lineTo(-11, -58); c.quadraticCurveTo(0, -80, 11, -58); c.lineTo(11, -14); c.lineTo(9, 0); c.closePath(); c.fill(); c.stroke();
    if (nuocCon > 0) { c.fillStyle = "rgba(34,139,230,.6)"; c.fillRect(-10, -14, 20, -44 * nuocCon); c.fillRect(-9, -14, 18, 14); }
    c.fillStyle = "#e03131"; [[-11, -16], [11, -16]].forEach(function (p) { c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0] * 2, 4); c.lineTo(p[0], -2); c.fill(); });
    c.fillStyle = "#e03131"; c.beginPath(); c.moveTo(-8, -66); c.quadraticCurveTo(0, -84, 8, -66); c.fill();
    if (s[4] > 0) { const dai = Math.min(90, s[4] * 0.5); const gj = c.createLinearGradient(0, 0, 0, dai); gj.addColorStop(0, "rgba(34,139,230,.85)"); gj.addColorStop(1, "rgba(34,139,230,0)"); c.fillStyle = gj; c.beginPath(); c.moveTo(-5, 0); c.lineTo(5, 0); c.lineTo(16, dai); c.lineTo(-16, dai); c.fill(); }
    c.restore(); c.lineWidth = 1;
    // mũi tên vận tốc
    if (Math.abs(s[2]) > 0.5) { const dv = Math.min(70, Math.abs(s[2]) * 2) * Math.sign(s[2]); c.strokeStyle = c.fillStyle = "#2b8a3e"; c.lineWidth = 3; c.beginPath(); c.moveTo(rx + 34, ry - 40); c.lineTo(rx + 34, ry - 40 - dv); c.stroke(); c.beginPath(); c.moveTo(rx + 34, ry - 46 - dv); c.lineTo(rx + 28, ry - 36 - dv + (dv < 0 ? 12 : 0)); c.lineTo(rx + 40, ry - 36 - dv + (dv < 0 ? 12 : 0)); c.fill(); c.lineWidth = 1; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("v", rx + 42, ry - 40 - dv / 2); }
    if (chay && tg < (qd ? qd.tDay + 0.02 : 0)) { c.fillStyle = "#c92a2a"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Quay chậm ×20", "Slow motion ×20"), 80, 60); }
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(448, 56, 180, 122, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    ["t = " + chu(tg, 2) + " s", "h = " + chu(y, 1) + " m", "v = " + chu(s[2], 1) + " m/s", MP.t("Nước còn", "Water left") + ": " + chu(s[3] * 1e6, 0) + " mL", MP.t("Lực đẩy", "Thrust") + ": " + chu(s[4], 0) + " N"].forEach(function (d, i) { c.fillText(d, 458, 78 + i * 22, 162); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Tên lửa nước", "Water rocket"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
  }
  function veDo() { // độ cao cực đại theo lượng nước (đường tính + các lần phóng)
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const duong = []; for (let x = 5; x <= 95; x += 2.5) duong.push([x, tinh(p0(), x / 100, false).yMax]);
    const ym = Math.max(20, Math.ceil(Math.max.apply(null, duong.map(function (p) { return p[1]; })) / 10) * 10 + 10);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: 100, yMin: 0, yMax: ym, tenX: MP.t("lượng nước (% thể tích chai)", "water (% of bottle volume)"), tenY: "h_max (m)", soLeX: 0 },
      [{ diem: duong, mau: "#868e96", day: 1.5, net: [5, 4] }, { diem: lan.filter(function (l) { return l[2] === p0(); }).map(function (l) { return [l[0], l[1]]; }), mau: "#e8590c", kieu: "diem" }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Nét đứt: độ cao tính trước ở áp suất đang chọn. Chấm cam: các lần em phóng.", "Dashed: predicted height at the chosen pressure. Orange dots: your launches."), 64, 230, 560);
  }
  function capNhat() {
    $("ap-ra").textContent = chu(p0(), 1) + " bar"; $("nuoc-ra").textContent = chu(f() * 100, 0) + " %";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    if (qd) $("so-lieu").innerHTML = o(hai("Độ cao cực đại", "Maximum height"), chu(qd.yMax, 1) + " m") + o(hai("Tốc độ lớn nhất", "Top speed"), chu(qd.vmax, 1) + " m/s") + o(hai("Thời gian phụt nước", "Thrust time"), chu(qd.tDay * 1000, 0) + " ms");
    else $("so-lieu").innerHTML = o(hai("Độ cao cực đại", "Maximum height"), "—") + o(hai("Tốc độ lớn nhất", "Top speed"), "—") + o(hai("Thời gian phụt nước", "Thrust time"), "—");
    let t;
    if (!qd) t = hai("Chọn áp suất bơm và lượng nước rồi bấm Phóng. Tìm lượng nước cho tên lửa bay cao nhất.", "Choose the pump pressure and the amount of water, then press Launch. Find the amount of water that sends the rocket highest.");
    else if (chay && tg < qd.tDay) t = hai("Khí nén đẩy nước phụt xuống rất nhanh. Nước nhận động lượng hướng xuống thì chai nhận động lượng bằng như thế hướng lên (bảo toàn động lượng).", "The compressed air forces the water down very fast. The water gains downward momentum, so the bottle gains the same momentum upwards (conservation of momentum).");
    else if (chay) t = hai("Hết nước, tên lửa bay tiếp nhờ quán tính, chậm dần vì trọng lực và lực cản không khí.", "The water is gone; the rocket coasts on, slowing down under gravity and air drag.");
    else t = hai("Đạt " + chu(qd.yMax, 1) + " m. Quá ít nước thì lực đẩy ngắn; quá nhiều nước thì chai nặng và khí ít, không đủ đẩy hết nước. Thử các lượng nước khác.", "It reached " + chu(qd.yMax, 1) + " m. Too little water gives a short push; too much makes the bottle heavy and leaves too little air to push it all out. Try other amounts.");
    $("kq").innerHTML = t;
  }
  $("ap").addEventListener("input", function () { if (!chay) { qd = null; tg = 0; } capNhat(); ve(); veDo(); });
  $("nuoc").addEventListener("input", function () { if (!chay) { qd = null; tg = 0; } capNhat(); ve(); });
  $("chay").addEventListener("click", function () { qd = tinh(p0(), f(), true); tg = 0; chay = true; truoc = performance.now(); requestAnimationFrame(lap); });
  $("xoa").addEventListener("click", function () { lan = []; veDo(); });
  MP.khiDoiNgu(function () { capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); ve(); veDo(); });
  capNhat(); ve(); veDo();
})();
