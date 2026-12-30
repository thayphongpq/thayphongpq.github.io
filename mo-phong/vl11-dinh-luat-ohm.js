/* Điện trở – định luật Ohm, đặc tuyến vôn – ampe (Vật lí 11, Bài 23). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const LK = [{ R: 20 }, { R: 40 }, { den: true }], MAU = ["#c8441b", "#2a5d8f", "#c79a12"];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 320), ctxDt = MP.ve(dt, 640, 280);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const lk = function () { return $("lk").selectedIndex; }, U = function () { return +$("U").value; };
  // đèn sợi đốt 6 V – 3 W: điện trở tăng theo nhiệt độ, lấy gần đúng I = k·U^0,6
  function dong(k, u) { return LK[k].den ? 0.5 * Math.pow(u / 6, 0.6) : u / LK[k].R; }
  function day(c, p) { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) c.lineTo(p[i][0], p[i][1]); c.stroke(); }
  function dongHoTron(c, x, y, chu, mau) {
    MP.bong(c, .6); c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 21, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = mau; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 21, 0, 7); c.stroke(); c.lineWidth = 1;
    c.fillStyle = mau; c.font = "700 20px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu, x, y + 7);
  }
  function lcd(c, x, y, ten, gt, dv, mau) {
    MP.bong(c, .5); c.fillStyle = "#2b3440"; c.beginPath(); c.roundRect(x, y, 170, 92, 12); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#c9d8b6"; c.beginPath(); c.roundRect(x + 12, y + 26, 146, 52, 6); c.fill();
    c.fillStyle = "#e7edf3"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(ten, x + 14, y + 18, 128);
    c.fillStyle = mau; c.beginPath(); c.arc(x + 154, y + 13, 5, 0, 7); c.fill();
    c.fillStyle = "#1d2a1a"; c.font = "700 30px Consolas, 'Courier New', monospace"; c.textAlign = "right"; c.fillText(gt, x + 122, y + 63, 106);
    c.font = "700 16px 'Be Vietnam Pro', Arial"; c.fillText(dv, x + 150, y + 62);
  }
  function ve() {
    const c = ctx, k = lk(), u = U(), I = dong(k, u), T = 70, D = 250, L = 60, P = 420;
    MP.nen(c, 640, 320);
    c.strokeStyle = "#3b434c"; c.lineWidth = 3; c.lineCap = "round";
    // nguồn điện một chiều điều chỉnh được ở dưới, ampe kế bên trái, linh kiện ở trên, vôn kế mắc song song linh kiện
    day(c, [[180, D], [L, D], [L, 162]]); day(c, [[L, 118], [L, T], [190, T]]); day(c, [[290, T], [P, T], [P, D], [300, D]]);
    day(c, [[170, T], [170, 26], [218, 26]]); day(c, [[262, 26], [310, 26], [310, T]]);
    c.fillStyle = "#3b434c"; [[170, T], [310, T]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], 5, 0, 7); c.fill(); });
    c.lineWidth = 1; c.lineCap = "butt";
    // bộ nguồn
    MP.bong(c, .6); const g = c.createLinearGradient(0, D - 34, 0, D + 34); g.addColorStop(0, "#43607f"); g.addColorStop(1, "#22364d");
    c.fillStyle = g; c.beginPath(); c.roundRect(180, D - 32, 120, 64, 10); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#56e07a"; c.font = "700 18px Consolas, monospace"; c.textAlign = "center"; c.fillText(f(u, 1) + " V", 225, D + 7);
    c.fillStyle = "#d8dee6"; c.beginPath(); c.arc(277, D, 12, 0, 7); c.fill(); c.strokeStyle = "#22364d"; c.lineWidth = 3; c.beginPath(); c.moveTo(277, D); c.lineTo(277 + 10 * Math.cos(-2.4 + u / 12 * 4.8), D + 10 * Math.sin(-2.4 + u / 12 * 4.8)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#e7edf3"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillText("+", 190, D - 18); c.fillText("−", 290, D - 18);
    dongHoTron(c, L, 140, "A", "#c8441b"); dongHoTron(c, 240, 26, "V", "#2a5d8f");
    // linh kiện
    if (LK[k].den) {
      const sang = Math.min(1, I * u / 3);
      const hl = c.createRadialGradient(240, T, 4, 240, T, 70); hl.addColorStop(0, "rgba(255,214,90," + (0.85 * sang) + ")"); hl.addColorStop(1, "rgba(255,214,90,0)");
      c.fillStyle = hl; c.beginPath(); c.arc(240, T, 70, 0, 7); c.fill();
      c.fillStyle = "rgba(255,255,255,.75)"; c.strokeStyle = "#3b434c"; c.lineWidth = 3; c.beginPath(); c.arc(240, T, 22, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = sang > 0.05 ? "rgb(255," + (120 + 100 * sang | 0) + ",40)" : "#5b6877"; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(225, T + 10); for (let i = 0; i <= 6; i++) c.lineTo(228 + i * 4, T + (i % 2 ? -8 : 4)); c.lineTo(255, T + 10); c.stroke();
      day(c, [[190, T], [218, T]]); day(c, [[262, T], [290, T]]); c.lineWidth = 1;
    } else {
      c.fillStyle = "#f6efe0"; c.strokeStyle = "#3b434c"; c.lineWidth = 3; c.beginPath(); c.rect(195, T - 13, 90, 26); c.fill(); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "#17283b"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("R_" + (k + 1), 240, T + 5);
    }
    lcd(c, 458, 40, MP.t("Vôn kế", "Voltmeter"), f(u, 2), "V", "#2a5d8f");
    lcd(c, 458, 150, MP.t("Ampe kế", "Ammeter"), f(I, 3), "A", "#c8441b");
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("U/I = " + (I > 0 ? f(u / I, 1) + " Ω" : "–"), 470, 272);
  }
  function ghi() {
    const k = lk(), u = U(), I = Math.round(MP.gauss(dong(k, u), dong(k, u) * 0.003) * 1000) / 1000;
    du.push({ k: k, U: u, I: I }); bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(LK[d.k].den ? "Đèn" : "R_" + (d.k + 1), LK[d.k].den ? "Lamp" : "R_" + (d.k + 1)), f(d.U, 1), f(d.I, 3), d.I > 0 ? f(d.U / d.I, 1) : "–"].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function doThi() {
    const c = ctxDt, ds = [];
    MP.nenDoThi(c, 640, 280);
    [0, 1, 2].forEach(function (k) {
      const r = du.filter(function (d) { return d.k === k; }); if (!r.length) return;
      if (r.length >= 2) { const dd = []; for (let u = 0; u <= 12.001; u += 0.1) dd.push([u, dong(k, u)]); ds.push({ kieu: "duong", diem: dd, mau: MAU[k], net: [6, 4] }); }
      ds.push({ kieu: "diem", diem: r.map(function (d) { return [d.U, d.I]; }), mau: MAU[k], r: 5 });
    });
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 222 }, { xMin: 0, xMax: 12, yMin: 0, yMax: 0.8, soLeY: 1, tenX: "U (V)", tenY: "I (A)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>Điện trở R<sub>1</sub>, R<sub>2</sub>: đường thẳng qua gốc, U/I không đổi. Đèn sợi đốt: đường cong, U/I tăng khi dây tóc nóng lên.</span><span class='en'>R<sub>1</sub> and R<sub>2</sub>: straight lines through the origin, U/I stays the same. Filament lamp: a curve, U/I rises as the filament heats up.</span>";
  }
  function nhan() { $("U-ra").textContent = f(U(), 1) + " V"; ve(); }
  $("U").addEventListener("input", nhan); $("lk").addEventListener("change", nhan);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 320); ctxDt = MP.ve(dt, 640, 280); nhan(); bang(); });
  nhan(); bang();
})();
