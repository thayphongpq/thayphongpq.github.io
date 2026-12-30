/* Năng lượng điện, công suất điện, nhiệt lượng toả ra trên điện trở (Vật lí 11, Bài 25). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const C = 4200, ETA = 0.9, T0 = 25, NHANH = 20; // J/(kg·K), hiệu suất, °C ban đầu, thời gian chạy nhanh 20 lần
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240);
  let t = 0, A = 0, nhiet = T0, bat = false, vet = [[0, T0]], dia = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() { const U = +$("u").value, R = +$("r").value, m = +$("m").value; return { U: U, R: R, m: m, I: U / R, P: U * U / R }; }
  function buoc(d) {
    if (!bat) return;
    const s = so(), dd = d * NHANH;
    t += dd; A += s.P * dd; dia += s.P * dd / 3000;
    if (nhiet < 100) nhiet = Math.min(100, nhiet + ETA * s.P * dd / (s.m * C));
    if (!vet.length || t - vet[vet.length - 1][0] > 2) vet.push([t, nhiet]);
  }
  function ve() {
    const c = ctx, s = so();
    MP.nen(c, 640, 300);
    // dây nối
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 4; c.beginPath(); c.moveTo(243, 222); c.lineTo(300, 222); c.moveTo(244, 234); c.lineTo(300, 234); c.moveTo(420, 150); c.lineTo(470, 150); c.moveTo(420, 200); c.lineTo(470, 200); c.stroke();
    // ấm điện
    MP.bong(c); c.fillStyle = "#dfe6ec"; c.beginPath(); c.moveTo(60, 90); c.lineTo(230, 90); c.lineTo(245, 250); c.lineTo(45, 250); c.closePath(); c.fill(); MP.bong(c, 0);
    const hm = 40 + 70 * (s.m - 0.5) / 1.5, yn = 240 - hm;
    const gn = c.createLinearGradient(0, yn, 0, 240); gn.addColorStop(0, "rgba(120,180,230,.75)"); gn.addColorStop(1, "rgba(" + Math.round(80 + 1.6 * nhiet) + ",120," + Math.round(230 - 1.6 * nhiet) + ",.85)");
    c.fillStyle = gn; c.fillRect(56, yn, 184, 240 - yn);
    // dây đốt
    const sang = bat ? Math.min(1, s.P / 1800) : 0;
    c.strokeStyle = "rgb(" + Math.round(90 + 165 * sang) + "," + Math.round(90 + 40 * sang) + ",60)"; c.lineWidth = 4; c.beginPath();
    for (let k = 0; k <= 8; k++) { const x = 70 + k * 20, y = 232 + (k % 2 ? -8 : 0); if (k) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
    if (bat && nhiet >= 100) { c.fillStyle = "rgba(255,255,255,.85)"; for (let k = 0; k < 10; k++) { const x = 70 + (k * 37 + t * 3) % 160, y = yn + 8 + ((k * 53 + t * 20) % (240 - yn - 16)); c.beginPath(); c.arc(x, y, 3 + k % 3, 0, 7); c.fill(); } }
    c.fillStyle = "#3a4652"; c.fillRect(48, 74, 194, 18); c.fillRect(120, 60, 50, 16);
    c.strokeStyle = "#3a4652"; c.lineWidth = 10; c.lineCap = "round"; c.beginPath(); c.moveTo(233, 116); c.bezierCurveTo(292, 112, 292, 220, 242, 216); c.stroke(); c.lineCap = "butt";
    // nhiệt kế
    // nhiệt kế cắm qua nắp ấm, bầu nằm trong nước (trên dây đốt)
    { const tx = 205, y0 = 204, k = 1.44, yT = function (T) { return y0 - T * k; };
      c.fillStyle = "rgba(255,255,255,.95)"; c.strokeStyle = "#5b6b7a"; c.lineWidth = 1.5; c.beginPath(); c.roundRect(tx - 6, 40, 12, 172, 6); c.fill(); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "#c8441b"; c.fillRect(tx - 2.5, yT(nhiet), 5, 212 - yT(nhiet)); c.beginPath(); c.arc(tx, 214, 7, 0, 7); c.fill();
      c.fillStyle = "#17283b"; for (let T = 0; T <= 100; T += 10) c.fillRect(tx + 1, yT(T), T % 50 ? 4 : 6, 1.2);
      c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText("100", tx - 9, yT(100) + 4); c.fillText("0", tx - 9, yT(0) + 4); }
    c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(f(nhiet, 1) + " °C", 145, 278);
    // công tơ điện
    MP.bong(c); c.fillStyle = "#f4f1e6"; c.beginPath(); c.roundRect(300, 90, 120, 150, 10); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 2; c.beginPath(); c.roundRect(300, 90, 120, 150, 10); c.stroke();
    c.fillStyle = "#17283b"; c.fillRect(312, 104, 96, 28); c.fillStyle = "#7dffae"; c.font = "700 16px monospace"; c.fillText(f(A / 3.6e6, 4), 360, 124);
    c.fillStyle = "#17283b"; c.font = "700 12px Arial"; c.fillText("kWh", 360, 148);
    c.fillStyle = "#b8c2cc"; c.beginPath(); c.ellipse(360, 196, 40, 9, 0, 0, 7); c.fill();
    c.fillStyle = "#c8441b"; const gx = 360 + 38 * Math.cos(dia); c.fillRect(gx - 3, 188, 6, 16);
    c.fillStyle = "#5b6b7a"; c.font = "10px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Công tơ điện", "Energy meter"), 360, 228, 112);
    // nguồn
    MP.bong(c); c.fillStyle = "#2a5d8f"; c.beginPath(); c.roundRect(470, 120, 140, 110, 10); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 15px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Nguồn", "Supply"), 540, 145);
    c.font = "700 22px Arial"; c.fillText("U = " + f(s.U, 0) + " V", 540, 180);
    c.font = "700 14px Arial"; c.fillText("I = " + f(s.I, 2) + " A", 540, 210);
    // dòng tóm tắt
    c.textAlign = "left"; c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText("P = UI = U²/R = " + f(s.P, 0) + " W", 300, 30);
    c.fillText("t = " + f(t, 0) + " s    A = Pt = " + f(A / 1000, 1) + " kJ", 300, 54);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.textAlign = "center"; c.fillText(MP.t("Thời gian chạy nhanh 20 lần", "Time runs 20× faster"), 455, 282, 330);
    const Qn = s.m * C * (nhiet - T0);
    $("so-lieu").innerHTML = "<div><small>I = U/R</small><b>" + f(s.I, 2) + " A</b></div><div><small>P</small><b>" + f(s.P, 0) + " W</b></div><div><small>t</small><b>" + f(t, 0) + " s</b></div>" +
      "<div><small>" + MP.t("Điện năng A", "Energy A") + "</small><b>" + f(A / 1000, 1) + " kJ</b></div><div><small>" + MP.t("Nhiệt nước nhận", "Heat to water") + "</small><b>" + f(Qn / 1000, 1) + " kJ</b></div><div><small>" + MP.t("Nhiệt độ", "Temperature") + "</small><b>" + f(nhiet, 1) + " °C</b></div>";
    return s;
  }
  function doThi(s) {
    const tSoi = (100 - T0) * s.m * C / (ETA * s.P), xM = Math.max(60, Math.ceil(Math.max(tSoi * 1.25, t) / 60) * 60);
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 60, y: 14, w: 560, h: 190 }, { xMin: 0, xMax: xM, yMin: 0, yMax: 110, soLeX: 0, soLeY: 0, tenX: "t (s)", tenY: "t (°C)" }, [
      { kieu: "duong", diem: [[0, T0], [tSoi, 100], [xM, 100]], mau: "#9aa7b4", day: 2, net: [6, 5] },
      { kieu: "duong", diem: vet.concat([[t, nhiet]]), mau: "#c8441b", day: 3 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Nét đứt: dự đoán với hiệu suất 90 %, nước sôi sau " + MP.so(tSoi, 0) + " s. Đường đỏ: nhiệt độ đo được.</span><span class='en'>Dashed: prediction at 90 % efficiency, the water boils after " + MP.so(tSoi, 0) + " s. Red line: measured temperature.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.U, 0), f(z.R, 1), f(z.P, 0), f(z.t, 0), f(z.A / 1000, 1), f(z.nhiet, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nutChay() { $("chay").innerHTML = bat ? "<span class='vi'>Tắt ấm</span><span class='en'>Switch off</span>" : "<span class='vi'>Bật ấm</span><span class='en'>Switch on</span>"; }
  function lai() { t = 0; A = 0; nhiet = T0; vet = [[0, T0]]; bat = false; nutChay(); doThi(ve()); }
  function nhan() { $("u-ra").textContent = f(+$("u").value, 0) + " V"; $("r-ra").textContent = f(+$("r").value, 1) + " Ω"; $("m-ra").textContent = f(+$("m").value, 1) + " kg"; doThi(ve()); }
  ["u", "r", "m"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("chay").addEventListener("click", function () { bat = !bat; nutChay(); });
  $("lai").addEventListener("click", lai);
  $("ghi").addEventListener("click", function () { const s = so(); du.push({ U: s.U, R: s.R, P: s.P, t: t, A: A, nhiet: nhiet }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nutChay(); nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0, dem = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; buoc(d); const s = ve(); if (bat && (dem++ % 6 === 0)) doThi(s); requestAnimationFrame(chay); }
  nutChay(); nhan(); bang(); requestAnimationFrame(chay);
})();
