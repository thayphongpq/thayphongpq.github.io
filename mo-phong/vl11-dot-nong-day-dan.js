/* Đốt nóng cuộn dây trong mạch – điện trở phụ thuộc nhiệt độ (Vật lí 11, Bài 23). Tự viết cho Góc Lý - Tin.
   Kim loại: R = R0·(1 + α·Δt). Nhiệt điện trở NTC: R = R0·e^(B(1/T − 1/T0)). Mạch: pin E = 6 V nối tiếp bóng đèn 12 Ω và cuộn dây. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, E = 6, RD = 12, T0 = 25, TAU = 3;
  const VL = { thep: { R0: 3, a: 0.005, ten: ["Dây thép", "Steel wire"] }, dong: { R0: 3, a: 0.0043, ten: ["Dây đồng", "Copper wire"] }, ntc: { R0: 20, B: 3500, ten: ["Nhiệt điện trở NTC", "NTC thermistor"] } };
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), t = T0, lua = false, da = false, tg = 0, truoc = performance.now(), diem = [];
  const vl = function () { return VL[$("vl").value]; };
  function R(tc) { const m = vl(); if (m.B) return m.R0 * Math.exp(m.B * (1 / (tc + 273) - 1 / (T0 + 273))); return m.R0 * (1 + m.a * (tc - T0)); }
  const I = function () { return E / (RD + R(t)); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function tDich() { const m = vl(); if (lua) return m.B ? 150 : 650; if (da) return 0; return T0; }
  function lap(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now; tg += h;
    const td = tDich(); t += (td - t) * (1 - Math.exp(-h / TAU));
    if (Math.abs(t - td) > 0.5 && (diem.length === 0 || Math.abs(diem[diem.length - 1][0] - t) > (vl().B ? 4 : 15))) diem.push([t, R(t)]);
    ve(); if (tg % 0.25 < h) { capNhat(); veDo(); }
    requestAnimationFrame(lap);
  }
  function day(c, pts, mau) { c.strokeStyle = mau; c.lineWidth = 3; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.lineWidth = 1; }
  function ve() {
    const c = ctx, m = vl();
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 60, 160, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 19px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 110, 102);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    // dây nối: pin (trái dưới) – ampe kế – bóng đèn (trên) – cuộn dây (phải)
    day(c, [[110, 330], [110, 190], [250, 190]], "#c92a2a"); day(c, [[350, 190], [470, 190], [470, 250]], "#c92a2a");
    day(c, [[470, 330], [470, 350], [300, 350]], "#212529"); day(c, [[230, 350], [110, 350], [110, 340]], "#212529");
    // pin
    MP.bong(c, .5); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(70, 300, 80, 46, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fab005"; c.fillRect(70, 300, 80, 10); c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText("6 V", 110, 334);
    // bóng đèn
    const P = I() * I() * RD, sang = Math.min(1, Math.max(0, (P - 0.3) / 1.8));
    if (sang > 0.02) { const gl = c.createRadialGradient(300, 160, 4, 300, 160, 90); gl.addColorStop(0, "rgba(255,236,150," + (0.9 * sang) + ")"); gl.addColorStop(1, "rgba(255,236,150,0)"); c.fillStyle = gl; c.beginPath(); c.arc(300, 160, 90, 0, 7); c.fill(); }
    c.fillStyle = "rgba(" + Math.round(240 + 15 * sang) + "," + Math.round(240 + 10 * sang) + "," + Math.round(230 - 90 * sang) + ",.9)"; c.beginPath(); c.arc(300, 155, 30, 0, 7); c.fill(); c.strokeStyle = "#868e96"; c.stroke();
    c.strokeStyle = sang > 0.1 ? "#f08c00" : "#495057"; c.lineWidth = 2; c.beginPath(); c.moveTo(290, 175); c.lineTo(292, 150); c.lineTo(296, 160); c.lineTo(300, 148); c.lineTo(304, 160); c.lineTo(308, 150); c.lineTo(310, 175); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#868e96"; c.fillRect(286, 180, 28, 16); c.fillStyle = "#495057"; c.fillRect(250, 186, 100, 8);
    // ampe kế
    MP.bong(c, .5); c.fillStyle = "#f8f9fa"; c.beginPath(); c.arc(265, 350, 36, 0, 7); c.fill(); MP.bong(c, 0); c.strokeStyle = "#343a40"; c.lineWidth = 3; c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "#adb5bd"; for (let k = 0; k <= 5; k++) { const q = Math.PI * (1.15 + 0.7 * k / 5); c.beginPath(); c.moveTo(265 + 28 * Math.cos(q), 352 + 28 * Math.sin(q)); c.lineTo(265 + 22 * Math.cos(q), 352 + 22 * Math.sin(q)); c.stroke(); }
    const qk = Math.PI * (1.15 + 0.7 * Math.min(1, I() / 0.5)); c.strokeStyle = "#c92a2a"; c.lineWidth = 2; c.beginPath(); c.moveTo(265, 352); c.lineTo(265 + 26 * Math.cos(qk), 352 + 26 * Math.sin(qk)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#132a4a"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.fillText("A", 265, 374);
    // cuộn dây / nhiệt điện trở trên giá cách điện
    const nong = Math.min(1, Math.max(0, (t - 300) / 350));
    if (m.B) { c.fillStyle = "#1c2b3a"; c.beginPath(); c.ellipse(470, 290, 16, 26, 0, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = "9px 'Be Vietnam Pro', Arial"; c.fillText("NTC", 470, 293); day(c, [[470, 250], [470, 264]], "#868e96"); day(c, [[470, 316], [470, 330]], "#868e96"); }
    else { c.strokeStyle = "rgb(" + Math.round(110 + 145 * nong) + "," + Math.round(110 - 30 * nong) + "," + Math.round(110 - 90 * nong) + ")"; c.lineWidth = 3;
      c.beginPath(); for (let k = 0; k <= 80; k++) { const y = 250 + k, x = 470 + 14 * Math.sin(k / 80 * Math.PI * 14); if (k) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); c.lineWidth = 1;
      if (nong > 0.05) { c.fillStyle = "rgba(255,120,30," + 0.35 * nong + ")"; c.beginPath(); c.ellipse(470, 290, 30, 48, 0, 0, 7); c.fill(); } }
    // đèn cồn hoặc cốc nước đá
    if (lua) { MP.bong(c, .5); c.fillStyle = "rgba(220,240,255,.7)"; c.beginPath(); c.roundRect(445, 362, 50, 18, 4); c.fill(); MP.bong(c, 0);
      for (let k = 0; k < 3; k++) { const hh = 34 + 8 * Math.sin(tg * 11 + k * 2); const gf = c.createLinearGradient(0, 362 - hh, 0, 362); gf.addColorStop(0, "rgba(120,170,255,0)"); gf.addColorStop(.5, "rgba(255,170,60,.8)"); gf.addColorStop(1, "rgba(60,110,255,.9)");
        c.fillStyle = gf; c.beginPath(); c.moveTo(460 + k * 10 - 7, 362); c.quadraticCurveTo(460 + k * 10 - 5, 362 - hh * .6, 460 + k * 10, 362 - hh); c.quadraticCurveTo(460 + k * 10 + 5, 362 - hh * .6, 460 + k * 10 + 7, 362); c.fill(); } }
    if (da) { c.fillStyle = "rgba(140,200,240,.5)"; c.fillRect(440, 270, 60, 75); c.strokeStyle = "rgba(60,110,105,.9)"; c.strokeRect(440, 260, 60, 85);
      c.fillStyle = "rgba(255,255,255,.8)"; [[446, 276], [474, 290], [452, 310]].forEach(function (p) { c.fillRect(p[0], p[1], 18, 14); }); }
    // bảng số
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.9)"; c.beginPath(); c.roundRect(516, 230, 112, 96, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    ["t = " + chu(t, 0) + " °C", "R = " + chu(R(t), 2) + " Ω", "I = " + chu(I(), 3) + " A", "P = " + chu(P, 2) + " W"].forEach(function (s, i) { c.fillText(s, 524, 252 + i * 21, 98); });
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Điện trở và nhiệt độ", "Resistance and temperature"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 14, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText(m.B ? "R giảm khi t tăng" : "R = R₀(1 + α·Δt)", W - 116, 38, 186); c.fillText("I = E/(R_đ + R)", W - 116, 64, 186);
  }
  function veDo() {
    const c = ctd, m = vl(); MP.nenDoThi(c, 640, 220);
    const xMax = m.B ? 160 : 700, yMax = m.B ? 70 : 14, duong = [];
    for (let x = 0; x <= xMax; x += xMax / 50) duong.push([x, R(x)]);
    MP.doThi(c, { x: 56, y: 16, w: 560, h: 170 }, { xMin: 0, xMax: xMax, yMin: 0, yMax: yMax, tenX: "t (°C)", tenY: "R (Ω)" },
      [{ diem: duong, mau: "#adb5bd", day: 1.5, net: [6, 4] }, { diem: diem, mau: "#e8590c", kieu: "diem" }, { diem: [[t, R(t)]], mau: "#1c7ed6", kieu: "diem" }]);
  }
  function capNhat() {
    const m = vl();
    $("so-lieu").innerHTML = ["<div><small>" + hai("Điện trở ở 25 °C", "Resistance at 25 °C") + "</small><b>" + chu(m.R0, 1) + " Ω</b></div>",
      "<div><small>" + (m.B ? hai("Hệ số B", "B constant") : hai("Hệ số nhiệt điện trở α", "Temperature coefficient α")) + "</small><b>" + (m.B ? chu(m.B, 0) + " K" : chu(m.a * 1000, 1) + "·10⁻³ K⁻¹") + "</b></div>",
      "<div><small>" + hai("Cường độ dòng điện", "Current") + "</small><b>" + chu(I(), 3) + " A</b></div>"].join("");
    let s;
    if (lua && !m.B) s = hai("Dây kim loại nóng lên, các ion dao động mạnh hơn cản trở electron nhiều hơn: điện trở tăng, dòng điện giảm, đèn mờ đi.", "The metal heats up and its ions vibrate harder, getting in the way of the electrons more: the resistance rises, the current falls and the lamp dims.");
    else if (lua) s = hai("Nhiệt điện trở NTC nóng lên thì có thêm hạt mang điện tự do: điện trở giảm, dòng điện tăng, đèn sáng hơn.", "When the NTC thermistor warms, more charge carriers are freed: its resistance falls, the current rises and the lamp gets brighter.");
    else if (da) s = hai("Làm lạnh bằng nước đá: điện trở thay đổi theo chiều ngược lại.", "Cooling with ice water changes the resistance the other way.");
    else s = hai("Mạch gồm pin 6 V, bóng đèn 12 Ω và cuộn dây nối tiếp. Đốt nóng hoặc làm lạnh cuộn dây và theo dõi độ sáng của đèn.", "The circuit has a 6 V battery, a 12 Ω lamp and the coil in series. Heat or cool the coil and watch the lamp.");
    $("kq").innerHTML = s;
  }
  $("vl").addEventListener("change", function () { t = T0; lua = false; da = false; diem = []; trangThai(); capNhat(); veDo(); });
  function trangThai() { $("lua").setAttribute("aria-pressed", lua); $("da").setAttribute("aria-pressed", da); }
  $("lua").addEventListener("click", function () { lua = !lua; if (lua) da = false; trangThai(); capNhat(); });
  $("da").addEventListener("click", function () { da = !da; if (da) lua = false; trangThai(); capNhat(); });
  $("lai").addEventListener("click", function () { t = T0; lua = false; da = false; diem = []; trangThai(); capNhat(); veDo(); });
  MP.khiDoiNgu(function () { capNhat(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); veDo(); });
  capNhat(); veDo(); requestAnimationFrame(lap);
})();
