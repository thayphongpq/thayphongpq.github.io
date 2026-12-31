/* Đứng trên cân trong thang máy – trọng lượng biểu kiến (Vật lí 10, Bài 15–17: định luật II Newton, trọng lực). Tự viết cho Góc Lý - Tin.
   Số chỉ của cân bằng độ lớn phản lực N. Chọn chiều dương hướng lên: N − mg = m·a nên N = m(g + a).
   a > 0 (tăng tốc đi lên hoặc giảm tốc khi đi xuống): cân chỉ nhiều hơn; a < 0: cân chỉ ít hơn; rơi tự do a = −g: cân chỉ 0. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.8, W = 640, H = 520, TANG = 3.2, SO_TANG = 10;
  // các giai đoạn: [tên VI, tên EN, gia tốc (m/s²), thời gian (s)]
  const KICH_BAN = {
    len: [["Đứng yên", "At rest", 0, 1], ["Tăng tốc đi lên", "Speeding up, going up", 1.5, 2], ["Đi lên đều", "Going up at steady speed", 0, 4], ["Giảm tốc khi đi lên", "Slowing down, going up", -1.5, 2], ["Đứng yên", "At rest", 0, 1.5]],
    xuong: [["Đứng yên", "At rest", 0, 1], ["Tăng tốc đi xuống", "Speeding up, going down", -1.5, 2], ["Đi xuống đều", "Going down at steady speed", 0, 4], ["Giảm tốc khi đi xuống", "Slowing down, going down", 1.5, 2], ["Đứng yên", "At rest", 0, 1.5]],
    dut: [["Đứng yên ở tầng cao", "At rest high up", 0, 1], ["Cáp đứt: rơi tự do", "Cable snaps: free fall", -G, 1.1], ["Phanh an toàn hãm lại", "Safety brake stops it", 2.5 * G, 0.44], ["Đứng yên", "At rest", 0, 1.5]]
  };
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220), chay = false, truoc = 0, tg = 0, y = 0, v = 0, du = [], buocKB = 0;
  const kb = function () { return KICH_BAN[$("kb").value]; }, m = function () { return +$("m").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function giaiDoan(t) { let s = 0; const k = kb(); for (let i = 0; i < k.length; i++) { s += k[i][3]; if (t < s) return i; } return k.length - 1; }
  function giaToc(t) { return kb()[giaiDoan(t)][2]; }
  function tongTG() { return kb().reduce(function (a, q) { return a + q[3]; }, 0); }
  function datLai() {
    tg = 0; v = 0; du = []; chay = false;
    y = $("kb").value === "len" ? 1 * TANG : $("kb").value === "xuong" ? 8 * TANG : 9 * TANG; // độ cao sàn thang (m)
    nut(); capNhat(); ve(); veDoThi();
  }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Chạy thang máy"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Run the lift"; }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 20; i++) { const a = giaToc(tg), h = h0 / 20; v += a * h; y += v * h; tg += h; }
    if (giaiDoan(tg) === kb().length - 1) v = 0; // giai đoạn cuối: thang đã dừng
    const a = giaToc(tg); du.push([tg, a, m() * (G + a)]); if (du.length > 3000) du.shift();
    ve(); veDoThi(); capNhat();
    if (tg >= tongTG()) { chay = false; nut(); return; }
    requestAnimationFrame(lap);
  }
  function muiTen(c, x1, y1, x2, y2, mau) {
    const d = Math.hypot(x2 - x1, y2 - y1); if (d < 4) return; const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 4; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * 10, y2 - uy * 10); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * 14 - uy * 7, y2 - uy * 14 + ux * 7); c.lineTo(x2 - ux * 14 + uy * 7, y2 - uy * 14 - ux * 7); c.closePath(); c.fill();
  }
  function the(c, x, yy, chu, mau) {
    c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; const w = c.measureText(chu).width + 14;
    c.fillStyle = "rgba(15,22,30,.82)"; c.beginPath(); c.roundRect(x - w / 2, yy - 11, w, 22, 6); c.fill();
    c.strokeStyle = mau; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = mau; c.textAlign = "center"; c.fillText(chu, x, yy + 5);
  }
  function ve() {
    const c = ctx, a = giaToc(tg), N = Math.max(0, m() * (G + a)), PXT = 52;
    // trục thang máy: cuộn theo cabin
    const g0 = c.createLinearGradient(0, 0, W, 0); g0.addColorStop(0, "#5a6470"); g0.addColorStop(.5, "#7c8794"); g0.addColorStop(1, "#4b545e");
    c.fillStyle = g0; c.fillRect(0, 0, W, H);
    const yCab = 300; // vị trí sàn cabin trên màn hình
    for (let k = 0; k <= SO_TANG; k++) {
      const ys = yCab - (k * TANG - y) * PXT; if (ys < -40 || ys > H + 40) continue;
      c.fillStyle = "#3a424b"; c.fillRect(0, ys, W, 10);
      c.fillStyle = "#e3b04b"; c.font = "700 16px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Tầng " + (k + 1), "Floor " + (k + 1)), 14, ys - 10);
    }
    // ray dẫn và cáp
    c.fillStyle = "#2b3138"; c.fillRect(150, 0, 8, H); c.fillRect(402, 0, 8, H);
    const dut = $("kb").value === "dut" && tg > 1;
    c.strokeStyle = "#1c2126"; c.lineWidth = 3; c.beginPath(); c.moveTo(280, 0); c.lineTo(280, dut ? 60 : yCab - 250); c.stroke(); c.lineWidth = 1;
    // cabin
    const gx = c.createLinearGradient(160, 0, 400, 0); gx.addColorStop(0, "#c9d3dd"); gx.addColorStop(.5, "#f4f7fa"); gx.addColorStop(1, "#b6c1cc");
    MP.bong(c, .8); c.fillStyle = gx; c.beginPath(); c.roundRect(160, yCab - 250, 240, 262, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#dfe7ef"; c.fillRect(172, yCab - 238, 216, 238);
    c.fillStyle = "#8d96a0"; c.fillRect(160, yCab, 240, 12);
    // cân và người
    c.fillStyle = "#2f3640"; c.beginPath(); c.roundRect(230, yCab - 14, 100, 14, 3); c.fill();
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(258, yCab - 12, 44, 10, 2); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 9px 'Courier New', monospace"; c.textAlign = "center"; c.fillText(chu(N / G, 1) + " kg", 280, yCab - 4);
    const nhay = dut && a < -G + 0.1 ? -18 : 0, yy = yCab - 14 + nhay;
    c.fillStyle = "#f0c27b"; c.beginPath(); c.arc(280, yy - 150, 16, 0, 7); c.fill();
    c.fillStyle = "#2e6fb0"; c.beginPath(); c.roundRect(262, yy - 132, 36, 66, 8); c.fill();
    c.fillStyle = "#2b3a4a"; c.fillRect(264, yy - 68, 14, 68); c.fillRect(282, yy - 68, 14, 68);
    if ($("luc").checked) {
      const k = 64 / (m() * G);
      muiTen(c, 330, yy - 100, 330, yy - 100 + m() * G * k, "#ff4d4d"); the(c, 352, yy - 100 + m() * G * k - 8, "P", "#ff6b6b");
      if (N > 0.5) { muiTen(c, 232, yCab - 14, 232, yCab - 14 - N * k, "#29d17a"); the(c, 210, yCab - 14 - N * k + 10, "N", "#3ee08d"); }
      if (Math.abs(a) > 0.05) { const L = Math.max(-70, Math.min(70, a * 22)); muiTen(c, 420, 150, 420, 150 - L, "#ffb020"); the(c, 444, 150 - L / 2, "a", "#ffc24d"); }
    }
    // thẻ công thức
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(440, 24, 180, 44, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.textAlign = "center"; c.font = "italic 20px 'Cambria Math', Cambria, serif"; c.fillText("N = m(g + a)", 530, 53, 168);
    // giai đoạn và số đo
    const gd = kb()[giaiDoan(tg)]; c.font = "700 14px 'Be Vietnam Pro', Arial"; const ten = MP.t(gd[0], gd[1]), w = Math.min(208, c.measureText(ten).width + 24), xg = W - 16 - w / 2;
    c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(xg - w / 2, 80, w, 26, 13); c.fill(); c.strokeStyle = "#e3b04b"; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#fff"; c.fillText(ten, xg, 98, w - 16);
    MP.bong(c, .6); c.fillStyle = "rgba(15,22,30,.85)"; c.beginPath(); c.roundRect(440, 330, 180, 98, 8); c.fill(); MP.bong(c, 0);
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillStyle = "#ffc24d"; c.fillText("a = " + chu(a, 2) + " m/s²", 454, 354);
    c.fillStyle = "#cfe3ff"; c.fillText("v = " + chu(v, 2) + " m/s", 454, 376);
    c.fillStyle = "#9ff0c2"; c.fillText(MP.t("Cân chỉ " + chu(N / G, 1) + " kg", "Scale reads " + chu(N / G, 1) + " kg"), 454, 398, 160);
    c.fillStyle = "#ffb3b3"; c.fillText(MP.t("Khối lượng thật " + chu(m(), 0) + " kg", "Real mass " + chu(m(), 0) + " kg"), 454, 420, 160);
  }
  function veDoThi() {
    const c = ctxD, T = tongTG(); MP.nenDoThi(c, 640, 220);
    const nMax = m() * (G + (($("kb").value === "dut") ? 2.5 * G : 2));
    MP.doThi(c, { x: 56, y: 18, w: 560, h: 160 }, { xMin: 0, xMax: T, yMin: 0, yMax: Math.ceil(nMax / G / 10) * 10, tenX: "t (s)", tenY: MP.t("số chỉ của cân (kg)", "scale reading (kg)"), soLeX: 0, soLeY: 0 },
      [{ diem: [[0, m()], [T, m()]], mau: "#ff6b6b", day: 1.5, net: [6, 5] }, { diem: du.map(function (q) { return [q[0], Math.max(0, q[2]) / G]; }), mau: "#18a35a", day: 2.5 }]);
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#c0392b"; c.textAlign = "left"; c.fillText(MP.t("nét đứt: khối lượng thật", "dashed: real mass"), 64, 212);
  }
  function capNhat() {
    $("m-ra").textContent = chu(m(), 0) + " kg";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const k = kb(), lon = Math.max.apply(null, k.map(function (q) { return m() * (G + q[2]) / G; })), nho = Math.min.apply(null, k.map(function (q) { return Math.max(0, m() * (G + q[2]) / G); }));
    $("so-lieu").innerHTML = o(hai("Cân chỉ lớn nhất", "Largest reading"), chu(lon, 1) + " kg") + o(hai("Cân chỉ nhỏ nhất", "Smallest reading"), chu(nho, 1) + " kg");
    $("kq").innerHTML = $("kb").value === "dut"
      ? hai("Khi rơi tự do, người và cân cùng rơi với gia tốc g nên N = m(g − g) = 0: cân chỉ 0, người thấy như mất trọng lượng (giống phi hành gia trên trạm vũ trụ). Trọng lực P = mg vẫn không đổi.", "In free fall the person and the scale fall together with acceleration g, so N = m(g − g) = 0: the scale reads 0 and the person feels weightless (like astronauts on a space station). The weight P = mg does not change.")
      : hai("Cân chỉ độ lớn phản lực N, không phải trọng lực. Khi gia tốc hướng lên, N &gt; mg (cảm thấy nặng hơn); khi gia tốc hướng xuống, N &lt; mg (cảm thấy nhẹ hơn); khi chuyển động đều, N = mg.", "The scale shows the size of the normal force N, not the weight. With an upward acceleration N &gt; mg (you feel heavier); with a downward acceleration N &lt; mg (you feel lighter); at steady speed N = mg.");
  }
  $("chay").addEventListener("click", function () { if (!chay && tg >= tongTG()) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai); $("kb").addEventListener("change", datLai); $("m").addEventListener("input", function () { capNhat(); ve(); veDoThi(); });
  $("luc").addEventListener("change", ve);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  datLai();
})();
