/* Nam châm dao động trên lò xo đi vào, đi ra ống dây nối điện kế (Vật lí 12, Bài 16: cảm ứng điện từ, định luật Lenz). Tự viết cho Góc Lý - Tin.
   Từ thông qua ống dây (nam châm coi là lưỡng cực, ống dây chia thành nhiều vòng): Φ(z); suất điện động e = −dΦ/dt = −Φ'(z)·v.
   Khi khoá K đóng: i = e/R, lực từ ống dây tác dụng lên nam châm F = Φ'(z)·i luôn cản chuyển động (định luật Lenz) nên dao động tắt nhanh. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const MU0 = 4e-7 * Math.PI, MOMEN = 1.5, A = 0.02, LO = 0.04, KL = 0.1, KLX = 4, ZCB = 0.035, CAN_KK = 0.004, IMAX = 0.03;
  const W = 640, H = 500, PX = 2000, XO = 220, YO = 330, BAN = 430;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220), chay = false, truoc = 0, tg = 0, z = 0, v = 0, du = [], nhiet = 0, e = 0, I = 0, w0 = 0, eMax = 0;
  const soVong = function () { return +$("n").value; }, dienTro = function () { return +$("r").value; }, dong = function () { return $("k").checked; };
  const keo = function () { return +$("a").value / 100; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function phiPhay(zz) { // dΦ/dz (Wb/m) của cả ống dây
    const S = 9; let g = 0;
    for (let i = 0; i < S; i++) { const zi = zz - (-LO / 2 + LO * (i + 0.5) / S); g += -1.5 * MU0 * MOMEN * A * A * zi / Math.pow(A * A + zi * zi, 2.5); }
    return g * soVong() / S;
  }
  function nangLuong() { return 0.5 * KL * v * v + 0.5 * KLX * (z - ZCB) * (z - ZCB); }
  function datLai() {
    z = ZCB - keo(); v = 0; tg = 0; du = []; nhiet = 0; e = 0; I = 0; eMax = 0; w0 = nangLuong(); chay = false; nut(); capNhat(); ve(); veDoThi();
  }
  function nut() { $("tha").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả nam châm"; $("tha").querySelector(".en").textContent = chay ? "Pause" : "Release the magnet"; }
  function buoc(h) {
    const g = phiPhay(z); e = -g * v; I = dong() ? e / dienTro() : 0;
    const F = -KLX * (z - ZCB) - CAN_KK * v + g * I;
    v += F / KL * h; z += v * h; nhiet += I * I * dienTro() * h; tg += h; eMax = Math.max(eMax, Math.abs(e));
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.05, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 50; i++) buoc(h0 / 50);
    du.push([tg, e * 1000, (z - ZCB) * 100]); if (du.length > 4000) du.shift();
    ve(); veDoThi(); capNhat();
    requestAnimationFrame(lap);
  }

  // ---- vẽ ----
  function nen(c) {
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d7e4f3"); g.addColorStop(1, "#a9bfd8");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.roundRect(380, 22, 240, 110, 8); c.fill();
    c.fillStyle = "rgba(40,90,170,.17)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 500, 56);
    c.strokeStyle = "rgba(40,90,170,.12)"; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(400, 78 + i * 14); c.lineTo(520 + (i % 2) * 70, 78 + i * 14); c.stroke(); } c.lineWidth = 1;
    const mau = ["rgba(230,90,60,.25)", "rgba(60,150,230,.22)", "rgba(250,190,60,.25)", "rgba(80,180,120,.22)", "rgba(255,255,255,.35)"];
    c.fillStyle = "rgba(90,110,140,.22)"; c.fillRect(0, 340, W, 6);
    for (let i = 0; i < 16; i++) { c.fillStyle = mau[i % 5]; c.beginPath(); c.roundRect(10 + i * 40, 310 + (i % 3) * 5 - (i % 2) * 6, 26 + (i % 4) * 4, 30 - (i % 3) * 5 + (i % 2) * 6, 4); c.fill(); }
    const b = c.createLinearGradient(0, BAN, 0, H); b.addColorStop(0, "#56606c"); b.addColorStop(.08, "#36404b"); b.addColorStop(1, "#1d242c");
    c.fillStyle = b; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
  }
  function loXo(c, x, y1, y2) {
    const n = 16, r = 13; c.strokeStyle = "#b9c3cd"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(x, y1); c.lineTo(x, y1 + 8);
    for (let i = 0; i <= n * 2; i++) { const y = y1 + 8 + (y2 - y1 - 16) * i / (n * 2); c.lineTo(x + (i % 2 ? r : -r) * (i === 0 || i === n * 2 ? 0 : 1), y); }
    c.lineTo(x, y2); c.stroke(); c.lineWidth = 1;
  }
  function ongDay(c, sau) { // vẽ nửa sau (sau = true) hoặc nửa trước của các vòng dây
    const h = LO * PX, r = A * PX + 8, y0 = YO - h / 2, n = 14;
    if (sau) {
      c.fillStyle = "#3c4752"; c.fillRect(XO - r - 6, YO + h / 2, 2 * r + 12, 8);
      c.fillStyle = "rgba(240,230,200,.35)"; c.fillRect(XO - r + 4, y0 - 6, 2 * r - 8, h + 12);
    }
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + .5) * h / n, gd = c.createLinearGradient(XO - r, 0, XO + r, 0);
      gd.addColorStop(0, "#7a3d17"); gd.addColorStop(.35, "#f0a868"); gd.addColorStop(.65, "#c4733a"); gd.addColorStop(1, "#6a3212");
      c.globalAlpha = sau ? 1 : 0.62; // mặt trước hơi trong để thấy nam châm bên trong ống dây
      c.strokeStyle = gd; c.lineWidth = h / n * .9; c.beginPath(); c.ellipse(XO, y, r, 7, 0, sau ? Math.PI : 0, sau ? 2 * Math.PI : Math.PI); c.stroke();
    }
    c.globalAlpha = 1; c.lineWidth = 1;
    if (!sau && Math.abs(I) > 1e-4) { // chiều dòng điện cảm ứng trên mặt trước
      const a = Math.min(1, Math.abs(I) / IMAX * 1.5 + .25), s = Math.sign(I);
      c.fillStyle = "rgba(255,210,40," + a + ")";
      for (let k = 0; k < 3; k++) { const y = y0 + h * (k + 1) / 4 + 7, x = XO + (k - 1) * 18; c.beginPath(); c.moveTo(x + s * 9, y); c.lineTo(x - s * 5, y - 6); c.lineTo(x - s * 5, y + 6); c.closePath(); c.fill(); }
    }
  }
  function namCham(c, y) {
    const w = 28, h = 46; MP.bong(c, .7);
    const g1 = c.createLinearGradient(XO - w / 2, 0, XO + w / 2, 0); g1.addColorStop(0, "#8e1c12"); g1.addColorStop(.4, "#ff6a4d"); g1.addColorStop(1, "#8e1c12");
    const g2 = c.createLinearGradient(XO - w / 2, 0, XO + w / 2, 0); g2.addColorStop(0, "#123e7a"); g2.addColorStop(.4, "#5fa4ff"); g2.addColorStop(1, "#123e7a");
    c.fillStyle = g2; c.fillRect(XO - w / 2, y - h / 2, w, h / 2); c.fillStyle = g1; c.fillRect(XO - w / 2, y, w, h / 2); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("S", XO, y - 7); c.fillText("N", XO, y + 17);
  }
  function dienKe(c) {
    const x = 500, y = 330, r = 74;
    MP.bong(c, .8); c.fillStyle = "#2a2f36"; c.beginPath(); c.roundRect(x - r - 14, y - r - 16, 2 * r + 28, r + 60, 10); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#f7f3e6"; c.beginPath(); c.moveTo(x - r, y); c.arc(x, y, r, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = "#17202b"; c.fillStyle = "#17202b"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = -6; i <= 6; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 15, d = i % 3 ? 7 : 12;
      c.beginPath(); c.moveTo(x + Math.cos(a) * (r - 4), y + Math.sin(a) * (r - 4)); c.lineTo(x + Math.cos(a) * (r - 4 - d), y + Math.sin(a) * (r - 4 - d)); c.stroke();
      if (!(i % 3)) c.fillText(String(Math.abs(i * 5)), x + Math.cos(a) * (r - 26), y + Math.sin(a) * (r - 26) + 4);
    }
    c.fillText("mA", x, y - 18);
    const lech = Math.max(-1, Math.min(1, I / IMAX)), a = -Math.PI / 2 + lech * Math.PI * 6 / 15;
    c.strokeStyle = "#d42020"; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#333"; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill();
    c.fillStyle = "#e7eef5"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Điện kế", "Galvanometer"), x, y + 24);
    c.fillStyle = "#c33"; c.beginPath(); c.arc(x - 40, y + 34, 5, 0, 7); c.fill(); c.fillStyle = "#222"; c.beginPath(); c.arc(x + 40, y + 34, 5, 0, 7); c.fill();
    return [[x - 40, y + 34], [x + 40, y + 34]];
  }
  function khoa(c, x, y) {
    c.fillStyle = "#3b434c"; c.beginPath(); c.roundRect(x - 26, y - 6, 52, 12, 3); c.fill();
    c.fillStyle = "#c9ced4"; c.beginPath(); c.arc(x - 18, y, 4, 0, 7); c.arc(x + 18, y, 4, 0, 7); c.fill();
    c.strokeStyle = "#e3b04b"; c.lineWidth = 3.5; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 18, y); c.lineTo(dong() ? x + 18 : x + 12, dong() ? y : y - 18); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("K", x, y - 14);
  }
  function theCongThuc(c) {
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Định luật Faraday – Lenz", "Faraday–Lenz law"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(24, 16, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 24 + w / 2, 34);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(24, 48, 150, 46, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 22px 'Cambria Math', Cambria, serif"; c.fillText("e = − ΔΦ/Δt", 99, 79, 138);
  }
  function ve() {
    const c = ctx; nen(c);
    // giá treo
    const xr = XO - 120; c.fillStyle = "#23282e"; c.beginPath(); c.roundRect(xr - 40, BAN - 6, 80, 14, 3); c.fill();
    MP.bong(c, .6); MP.kimLoai(c, xr - 6, 30, 12, BAN - 32, false); MP.kimLoai(c, xr, 34, XO - xr + 16, 10, true); MP.bong(c, 0);
    c.fillStyle = "#4b545e"; c.beginPath(); c.roundRect(XO - 8, 30, 16, 18, 3); c.fill();
    const yN = YO - z * PX;
    // bệ đỡ ống dây
    c.fillStyle = "#4a3a2c"; c.beginPath(); c.roundRect(XO - 60, YO + LO * PX / 2 + 8, 120, BAN - (YO + LO * PX / 2 + 8), 4); c.fill();
    ongDay(c, true);
    loXo(c, XO, 44, yN - 23); namCham(c, yN);
    ongDay(c, false);
    // dây nối: ống dây → khoá K → điện kế
    const cuc = dienKe(c), yd = YO + LO * PX / 2 - 4, xK = 370, yK = 400;
    c.strokeStyle = "#c33"; c.lineWidth = 2.2; c.beginPath(); c.moveTo(XO + A * PX + 8, yd - 30); c.bezierCurveTo(330, yd - 40, 330, yK, xK - 18, yK); c.stroke();
    c.beginPath(); c.moveTo(xK + 18, yK); c.bezierCurveTo(420, yK, cuc[0][0], yK + 10, cuc[0][0], cuc[0][1]); c.stroke();
    c.strokeStyle = "#222"; c.beginPath(); c.moveTo(XO + A * PX + 8, yd); c.bezierCurveTo(330, yd + 60, cuc[1][0], 470, cuc[1][0], cuc[1][1]); c.stroke(); c.lineWidth = 1;
    khoa(c, xK, yK);
    theCongThuc(c);
    // số đo
    MP.bong(c, .6); c.fillStyle = "rgba(15,22,30,.82)"; c.beginPath(); c.roundRect(430, 150, 150, 74, 8); c.fill(); MP.bong(c, 0);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillStyle = "#cfe3ff"; c.fillText("x = " + chu((z - ZCB) * 100, 1) + " cm", 442, 170);
    c.fillStyle = "#ffe08a"; c.fillText("e = " + chu(e * 1000, 0) + " mV", 442, 190);
    c.fillStyle = "#9ff0c2"; c.fillText("i = " + chu(I * 1000, 1) + " mA", 442, 210);
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 220);
    const t1 = Math.max(6, tg), t0 = Math.max(0, t1 - 6), ds = du.filter(function (q) { return q[0] >= t0; });
    const eM = Math.max(50, Math.ceil(eMax * 1000 / 50) * 50), xM = keo() * 100 || 1;
    MP.doThi(c, { x: 56, y: 18, w: 560, h: 160 }, { xMin: t0, xMax: t1, yMin: -eM, yMax: eM, tenX: "t (s)", tenY: "e (mV)", soLeX: 0, soLeY: 0 },
      [{ diem: ds.map(function (q) { return [q[0], q[2] / xM * eM * .9]; }), mau: "#7d8fa6", day: 1.5, net: [5, 4] }, { diem: ds.map(function (q) { return [q[0], q[1]]; }), mau: "#d98a00", day: 2.5 }]);
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillStyle = "#d98a00"; c.fillText("— " + MP.t("suất điện động cảm ứng e", "induced emf e"), 64, 212);
    c.fillStyle = "#6b7c92"; c.fillText("- - " + MP.t("li độ của nam châm (thu nhỏ cho vừa)", "position of the magnet (scaled to fit)"), 300, 212);
  }
  function capNhat() {
    $("n-ra").textContent = String(soVong()); $("r-ra").textContent = dienTro() + " Ω"; $("a-ra").textContent = chu(keo() * 100, 1) + " cm";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; }, wc = nangLuong();
    $("so-lieu").innerHTML =
      o(hai("e lớn nhất", "Largest e"), chu(eMax * 1000, 0) + " mV") +
      o(hai("Cơ năng còn lại", "Energy left"), w0 ? chu(wc / w0 * 100, 0) + " %" : "—") +
      o(hai("Nhiệt toả ra trong mạch", "Heat in the circuit"), chu(nhiet * 1000, 1) + " mJ");
    $("kq").innerHTML = dong()
      ? hai("Khoá K đóng: có dòng điện cảm ứng. Từ trường của nó luôn cản nam châm đi vào và đi ra (định luật Lenz), cơ năng chuyển dần thành nhiệt nên dao động tắt nhanh.", "Switch K closed: an induced current flows. Its magnetic field always opposes the magnet moving in and out (Lenz's law), so the mechanical energy turns into heat and the swing dies away quickly.")
      : hai("Khoá K mở: vẫn có suất điện động cảm ứng nhưng không có dòng điện, nên không có lực cản từ; dao động chỉ tắt rất chậm do không khí.", "Switch K open: there is still an induced emf but no current, so no magnetic braking; the swing only dies away very slowly because of the air.");
  }
  $("tha").addEventListener("click", function () { chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  ["n", "a"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("r").addEventListener("input", function () { capNhat(); if (!chay) ve(); });
  $("k").addEventListener("change", function () { capNhat(); ve(); });
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  datLai();
})();
