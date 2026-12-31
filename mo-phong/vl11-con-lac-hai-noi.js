/* Con lắc đơn trên Trái Đất và trên Mặt Trăng (hoặc hành tinh khác) – chu kì T = 2π√(l/g) (Vật lí 11, Bài 1, 2). Tự viết cho Góc Lý - Tin.
   Giải đúng phương trình θ'' = −(g/l)·sinθ − b·θ' bằng Runge–Kutta bậc 4; chu kì đo bằng cách đếm các lần đi qua vị trí cân bằng. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 480, Y0 = 92, PX = 160, DAT = 420;
  const NOI = { trang: [1.62, "Mặt Trăng", "Moon"], hoa: [3.71, "Sao Hoả", "Mars"], moc: [24.79, "Sao Mộc", "Jupiter"] };
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220), chay = false, truoc = 0, tg = 0, cl = [], du = [[], []];
  const dai = function () { return +$("l").value; }, goc0 = function () { return +$("a").value * Math.PI / 180; };
  const noi = function () { return $("noi").value; }, tatDan = function () { return $("tat").checked; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }

  function datLai() {
    cl = [{ g: 9.8, th: goc0(), om: 0, qua: [], ten: ["Trái Đất", "Earth"] }, { g: NOI[noi()][0], th: goc0(), om: 0, qua: [], ten: [NOI[noi()][1], NOI[noi()][2]] }];
    tg = 0; du = [[], []]; chay = false; nut(); capNhat(); ve(); veDoThi();
  }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả hai con lắc"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Release both"; }
  function buoc(c, h) {
    const l = dai(), b = tatDan() ? 0.06 : 0, f = function (th, om) { return [om, -c.g / l * Math.sin(th) - b * om]; };
    const a = f(c.th, c.om), p = f(c.th + h / 2 * a[0], c.om + h / 2 * a[1]), q = f(c.th + h / 2 * p[0], c.om + h / 2 * p[1]), r = f(c.th + h * q[0], c.om + h * q[1]);
    const cu = c.th;
    c.th += h / 6 * (a[0] + 2 * p[0] + 2 * q[0] + r[0]); c.om += h / 6 * (a[1] + 2 * p[1] + 2 * q[1] + r[1]);
    if (cu < 0 && c.th >= 0) c.qua.push(tg + h * (-cu) / (c.th - cu)); // đi qua vị trí cân bằng theo một chiều: cách nhau một chu kì
  }
  function chuKiDo(c) { const n = c.qua.length; return n >= 2 ? (c.qua[n - 1] - c.qua[0]) / (n - 1) : null; }
  function chuKiLyThuyet(g) { return 2 * Math.PI * Math.sqrt(dai() / g); }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.05, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    const n = 20;
    for (let i = 0; i < n; i++) { cl.forEach(function (c) { buoc(c, h0 / n); }); tg += h0 / n; }
    cl.forEach(function (c, i) { du[i].push([tg, c.th * 180 / Math.PI]); if (du[i].length > 3000) du[i].shift(); });
    ve(); veDoThi(); capNhat();
    requestAnimationFrame(lap);
  }

  // ---- vẽ ----
  function nenTraiDat(c) {
    const g = c.createLinearGradient(0, 0, 0, DAT); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W / 2, DAT);
    c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.roundRect(150, 120, 150, 90, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.16)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 225, 150);
    const mau = ["rgba(230,90,60,.25)", "rgba(60,150,230,.22)", "rgba(250,190,60,.25)", "rgba(80,180,120,.22)"];
    c.fillStyle = "rgba(90,110,140,.22)"; c.fillRect(0, 330, W / 2, 5);
    for (let i = 0; i < 8; i++) { c.fillStyle = mau[i % 4]; c.beginPath(); c.roundRect(10 + i * 39, 302 + (i % 2) * 6, 26, 28 - (i % 2) * 6, 4); c.fill(); }
    const b = c.createLinearGradient(0, DAT, 0, H); b.addColorStop(0, "#56606c"); b.addColorStop(1, "#1d242c");
    c.fillStyle = b; c.fillRect(0, DAT, W / 2, H - DAT); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, DAT, W / 2, 2);
  }
  function nenNoiKhac(c, ma) {
    const g = c.createLinearGradient(0, 0, 0, DAT);
    if (ma === "hoa") { g.addColorStop(0, "#3a1f1a"); g.addColorStop(1, "#a0583a"); } else if (ma === "moc") { g.addColorStop(0, "#2b2238"); g.addColorStop(1, "#7a5a48"); } else { g.addColorStop(0, "#05070d"); g.addColorStop(1, "#1a2030"); }
    c.fillStyle = g; c.fillRect(W / 2, 0, W / 2, DAT);
    let s = 7; const ngau = function () { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    c.fillStyle = "#fff"; for (let i = 0; i < 60; i++) { c.globalAlpha = .3 + ngau() * .7; c.fillRect(W / 2 + ngau() * W / 2, ngau() * 300, 1.5, 1.5); } c.globalAlpha = 1;
    if (ma === "trang") { // Trái Đất nhỏ trên bầu trời
      const e = c.createRadialGradient(585, 60, 2, 590, 64, 20); e.addColorStop(0, "#bfe4ff"); e.addColorStop(.6, "#3b82c4"); e.addColorStop(1, "#163a66");
      c.fillStyle = e; c.beginPath(); c.arc(590, 64, 18, 0, 7); c.fill();
    }
    const m = c.createLinearGradient(0, DAT - 40, 0, H);
    if (ma === "hoa") { m.addColorStop(0, "#b8653f"); m.addColorStop(1, "#5e2c18"); } else if (ma === "moc") { m.addColorStop(0, "#c9a27a"); m.addColorStop(1, "#5a4030"); } else { m.addColorStop(0, "#9aa0a8"); m.addColorStop(1, "#4a4f57"); }
    c.fillStyle = m; c.beginPath(); c.moveTo(W / 2, DAT - 6);
    for (let x = W / 2; x <= W; x += 20) c.lineTo(x, DAT - 6 - Math.sin(x * .05) * 5 - Math.cos(x * .021) * 6);
    c.lineTo(W, H); c.lineTo(W / 2, H); c.closePath(); c.fill();
    c.fillStyle = "rgba(0,0,0,.18)"; [[380, 450, 18, 5], [520, 440, 24, 6], [600, 462, 14, 4]].forEach(function (k) { c.beginPath(); c.ellipse(k[0], k[1], k[2], k[3], 0, 0, 7); c.fill(); });
  }
  function the(c, x, y, chu, mau) {
    c.font = "italic 700 14px 'Cambria Math', Cambria, serif"; const w = c.measureText(chu).width + 12;
    c.fillStyle = "rgba(15,22,30,.82)"; c.beginPath(); c.roundRect(x - w / 2, y - 10, w, 20, 6); c.fill();
    c.strokeStyle = mau; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1; c.fillStyle = mau; c.textAlign = "center"; c.fillText(chu, x, y + 5);
  }
  function muiTen(c, x1, y1, x2, y2, mau) {
    const d = Math.hypot(x2 - x1, y2 - y1); if (d < 4) return; const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3.5; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * 9, y2 - uy * 9); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * 13 - uy * 6, y2 - uy * 13 + ux * 6); c.lineTo(x2 - ux * 13 + uy * 6, y2 - uy * 13 - ux * 6); c.closePath(); c.fill();
  }
  function conLac(c, x0, k, i) {
    const l = dai() * PX, th = k.th, bx = x0 + l * Math.sin(th), by = Y0 + l * Math.cos(th);
    // giá đỡ
    const xr = x0 - 95;
    c.fillStyle = "#23282e"; c.beginPath(); c.roundRect(xr - 34, DAT - 4, 68, 12, 3); c.fill();
    MP.bong(c, .6); MP.kimLoai(c, xr - 5, Y0 - 12, 10, DAT - Y0 + 10, false); MP.kimLoai(c, xr - 4, Y0 - 5, x0 - xr + 14, 9, true); MP.bong(c, 0);
    c.fillStyle = "#4b545e"; c.beginPath(); c.roundRect(x0 - 9, Y0 - 9, 18, 16, 3); c.fill();
    // cung đường đi nét đứt
    const a0 = Math.abs(goc0());
    c.strokeStyle = "rgba(255,255,255,.75)"; c.setLineDash([6, 6]); c.lineWidth = 1.6; c.beginPath(); c.arc(x0, Y0, l, Math.PI / 2 - a0, Math.PI / 2 + a0); c.stroke(); c.setLineDash([]);
    c.strokeStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.moveTo(x0, Y0); c.lineTo(x0, Y0 + l + 20); c.stroke(); c.lineWidth = 1;
    // dây, quả nặng
    c.strokeStyle = "#f1f3f5"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(x0, Y0); c.lineTo(bx, by); c.stroke(); c.lineWidth = 1;
    const rb = 13, gb = c.createRadialGradient(bx - 4, by - 5, 2, bx, by, rb); gb.addColorStop(0, "#fff4cc"); gb.addColorStop(.35, "#e2b44f"); gb.addColorStop(1, "#7a5418");
    MP.bong(c, .8); c.fillStyle = gb; c.beginPath(); c.arc(bx, by, rb, 0, 7); c.fill(); MP.bong(c, 0);
    if ($("luc").checked) {
      const s = 4.2; // px cho mỗi m/s² (vật 1 kg): P = mg
      const T = k.g * Math.cos(th) + dai() * k.om * k.om; // lực căng cho m = 1 kg
      muiTen(c, bx, by, bx, by + k.g * s, "#ff4d4d"); the(c, bx, by + Math.max(k.g * s, rb) + 16, "mg", "#ff6b6b");
      const L = Math.min(l - 20, T * s); muiTen(c, bx, by, bx - Math.sin(th) * L, by - Math.cos(th) * L, "#29d17a");
      const LT = Math.max(L, rb + 14); the(c, bx - Math.sin(th) * LT * .6 + (th > 0 ? 20 : -20), by - Math.cos(th) * LT * .6, "T", "#3ee08d");
    }
    // nhãn nơi làm thí nghiệm
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; const ten = MP.t(k.ten[0], k.ten[1]) + "  g = " + chu(k.g, 2) + " m/s²", w = c.measureText(ten).width + 22;
    MP.bong(c, .5); c.fillStyle = i ? "#3a3f48" : "#132a4a"; c.beginPath(); c.roundRect(x0 - w / 2 - 30, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, x0 - 30, 32);
    // đồng hồ
    const td = chuKiDo(k), x = x0 - 30, y = 438;
    MP.bong(c, .6); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(x - 92, y - 6, 184, 36, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(x - 84, y, 168, 24, 4); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 15px 'Courier New', monospace"; c.textAlign = "center";
    c.fillText("T = " + (td ? chu(td, 3) : "-,---") + " s", x, y + 18);
  }
  function theCongThuc(c) {
    const x = W / 2, y = 52;
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.font = "italic 22px 'Cambria Math', Cambria, serif"; const wTh = Math.max(156, c.measureText("T = 2π").width + 78); c.beginPath(); c.roundRect(x - 78, y, wTh, 54, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.textAlign = "left"; c.font = "italic 22px 'Cambria Math', Cambria, serif"; c.fillText("T = 2π", x - 62, y + 35);
    // căn bậc hai l/g, đặt ngay sau chữ (trên điện thoại chữ được phóng to)
    const sx = Math.max(x + 6, x - 62 + c.measureText("T = 2π").width + 10); c.strokeStyle = "#17202b"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(sx - 6, y + 28); c.lineTo(sx - 2, y + 25); c.lineTo(sx + 4, y + 44); c.lineTo(sx + 10, y + 8); c.lineTo(sx + 48, y + 8); c.stroke();
    c.beginPath(); c.moveTo(sx + 14, y + 27); c.lineTo(sx + 44, y + 27); c.stroke(); c.lineWidth = 1;
    c.font = "italic 18px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("l", sx + 29, y + 23); c.fillText("g", sx + 29, y + 44);
  }
  function ve() {
    const c = ctx; c.clearRect(0, 0, W, H);
    nenTraiDat(c); nenNoiKhac(c, noi());
    c.fillStyle = "rgba(255,255,255,.6)"; c.fillRect(W / 2 - 1, 0, 2, H);
    conLac(c, 190, cl[0], 0); conLac(c, 510, cl[1], 1);
    theCongThuc(c);
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 220);
    const t1 = Math.max(10, tg), t0 = Math.max(0, t1 - 10), a = Math.ceil(Math.max(5, +$("a").value) / 5) * 5 + 5;
    MP.doThi(c, { x: 56, y: 18, w: 560, h: 160 }, { xMin: t0, xMax: t1, yMin: -a, yMax: a, tenX: "t (s)", tenY: "θ (°)", soLeX: 0, soLeY: 0 },
      [{ diem: du[1].filter(function (q) { return q[0] >= t0; }), mau: "#8a94a3", day: 2.5 }, { diem: du[0].filter(function (q) { return q[0] >= t0; }), mau: "#1f77d0", day: 2.5 }]);
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillStyle = "#1f77d0"; c.fillText("— " + MP.t("Trái Đất", "Earth"), 64, 212); c.fillStyle = "#6b7482"; c.fillText("— " + MP.t(NOI[noi()][1], NOI[noi()][2]), 220, 212);
    if (tatDan()) { c.fillStyle = "#c0392b"; c.fillText(MP.t("có lực cản nhẹ: dao động tắt dần", "light damping: the swing dies away"), 400, 212); }
  }
  function capNhat() {
    $("l-ra").textContent = chu(dai(), 2) + " m"; $("a-ra").textContent = chu(+$("a").value, 0) + "°";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    const t1 = chuKiLyThuyet(cl[0].g), t2 = chuKiLyThuyet(cl[1].g), d1 = chuKiDo(cl[0]), d2 = chuKiDo(cl[1]);
    $("so-lieu").innerHTML =
      o(hai("T lí thuyết – Trái Đất", "Theory T – Earth"), chu(t1, 3) + " s", d1 ? hai("đo: ", "measured: ") + chu(d1, 3) + " s" : "") +
      o(hai("T lí thuyết – " + NOI[noi()][1], "Theory T – " + NOI[noi()][2]), chu(t2, 3) + " s", d2 ? hai("đo: ", "measured: ") + chu(d2, 3) + " s" : "") +
      o(hai("Tỉ số T₂/T₁", "Ratio T₂/T₁"), chu(t2 / t1, 2), "√(g₁/g₂) = " + chu(Math.sqrt(cl[0].g / cl[1].g), 2));
    const lech = d1 ? (d1 / t1 - 1) * 100 : 0;
    $("kq").innerHTML = d1 && Math.abs(lech) > 1
      ? hai("Biên độ " + chu(+$("a").value, 0) + "° khá lớn nên chu kì đo dài hơn công thức khoảng " + chu(lech, 1) + "%. Công thức T = 2π√(l/g) chỉ đúng với góc nhỏ (dưới khoảng 10°).", "With an amplitude of " + chu(+$("a").value, 0) + "° the measured period is about " + chu(lech, 1) + "% longer than the formula. T = 2π√(l/g) only holds for small angles (below about 10°).")
      : hai("Cùng chiều dài dây, con lắc ở nơi có g nhỏ dao động chậm hơn: chu kì tỉ lệ với 1/√g, không phụ thuộc khối lượng quả nặng.", "With the same length, the pendulum where g is smaller swings more slowly: the period is proportional to 1/√g and does not depend on the mass of the bob.");
  }
  $("chay").addEventListener("click", function () { chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  ["l", "a"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("noi").addEventListener("change", datLai); $("tat").addEventListener("change", function () { if (!chay) datLai(); });
  $("luc").addEventListener("change", ve);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  datLai();
})();
