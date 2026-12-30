/* Định luật II Newton (Vật lí 10, Bài 15): xe trên máng đệm khí kéo bởi quả nặng qua ròng rọc. Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, PX = 400, X0 = 100, YM = 100, H = 480, VUOT = 0.03, cv = $("cv"), dt = $("dt"), du = [];
  let tHien = 0, ctx = MP.ve(cv, 640, H), ctxDt = MP.ve(dt, 640, 280), chay = null;
  const M = function () { return +$("M").value; }, m = function () { return +$("m").value; }, s = function () { return +$("s").value; };
  // x: quãng đường xe đã đi (m), tính từ mũi xe lúc thả (vạch 0 của thước). Quả nặng đi xuống đúng bằng x (dây không dãn).
  function ve(x) {
    const c = ctx, san = 466; MP.nen(c, 640, H, san);
    x = x || 0;
    const rx = X0 + 0.9 * PX, ry = YM - 4, banY = YM + 26;
    // bàn thí nghiệm: mặt gỗ, hai chân; ròng rọc kẹp ở mép bàn
    MP.bong(c); const gb = c.createLinearGradient(0, banY, 0, banY + 14); gb.addColorStop(0, "#d1a36b"); gb.addColorStop(1, "#8f6237");
    c.fillStyle = gb; c.fillRect(0, banY, rx - 6, 14); MP.bong(c, 0);
    c.fillStyle = "#7a5430"; c.fillRect(20, banY + 14, 14, san - banY - 14); c.fillRect(rx - 34, banY + 14, 14, san - banY - 14);
    // máng đệm khí đặt trên bàn
    c.fillStyle = "#4c5865"; c.fillRect(X0 - 70, YM + 14, 8, banY - YM - 14); c.fillRect(rx - 40, YM + 14, 8, banY - YM - 14);
    MP.kimLoai(c, X0 - 80, YM, rx - X0 + 64, 14, true);
    c.fillStyle = "#6c7884"; for (let i = 0; i < 41; i++) c.fillRect(X0 - 72 + i * 10.2, YM + 3, 2.5, 2.5);
    c.fillStyle = "#2f3d4b"; c.fillRect(X0 - 86, YM - 6, 7, 22);
    // thước gắn dọc máng, vạch 0 tại mũi xe lúc thả
    c.fillStyle = "#f4f0e2"; c.fillRect(X0 - 4, YM + 15, 0.82 * PX + 8, 11); c.fillStyle = "#17283b"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 80; i++) { const u = X0 + i * 0.01 * PX; c.fillRect(u, YM + 15, 1, i % 10 ? (i % 5 ? 2 : 4) : 6); }
    for (let i = 0; i <= 8; i++) c.fillText(MP.so(i / 10, 1), X0 + i * 0.1 * PX, banY + 26);
    // ròng rọc
    c.fillStyle = "#4c5865"; c.fillRect(rx - 20, ry + 4, 20, 8); c.fillRect(rx - 13, ry + 4, 8, banY - ry + 10); c.fillRect(rx - 22, banY + 14, 18, 6);
    const gr = c.createRadialGradient(rx - 4, ry - 4, 1, rx, ry, 14); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#6b7682");
    c.fillStyle = gr; c.beginPath(); c.arc(rx, ry, 14, 0, 7); c.fill(); c.strokeStyle = "#4c5865"; c.stroke(); c.fillStyle = "#17283b"; c.beginPath(); c.arc(rx, ry, 3, 0, 7); c.fill();
    // cổng quang điện đặt tại vạch s, nối với đồng hồ đo thời gian
    const gx = X0 + s() * PX, chan = x >= s() - 0.005 && x < s() + 0.1;
    MP.kimLoai(c, gx - 3, YM - 80, 6, 82, false);
    c.fillStyle = "rgba(34,54,77,.82)"; c.beginPath(); c.roundRect(gx - 13, YM - 74, 26, 30, 4); c.fill();
    c.fillStyle = chan ? "#ffd84d" : "#ff5a4a"; MP.bong(c, chan ? 1.5 : .4); c.beginPath(); c.arc(gx, YM - 60, 3.5, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Cổng quang", "Light gate"), gx, YM - 86);
    // đồng hồ đo thời gian hiện số dưới bàn, dây nối từ cổng quang
    const ox = 150, oy = 300;
    c.strokeStyle = "#1f2a35"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx + 6, YM + 2); c.bezierCurveTo(gx + 20, banY + 60, ox + 200, oy - 60, ox + 180, oy); c.stroke(); c.lineWidth = 1;
    MP.bong(c); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(ox, oy, 210, 64, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#e7eef5"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.ngu() === "en" ? "Digital timer (release → gate)" : "Đồng hồ đo thời gian (thả xe → cổng)", ox + 105, oy + 14);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(ox + 14, oy + 22, 182, 32, 4); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 20px 'Courier New', monospace"; c.textAlign = "right";
    const so = MP.so(tHien, 3) + " s"; c.fillText(MP.ngu() === "en" ? so.replace(",", ".") : so, ox + 186, oy + 46); c.textAlign = "center";
    // xe trượt: mũi xe (có tấm chắn sáng) tại vạch x
    const kx = X0 + x * PX, w = 84, l = kx - w, top = YM - 22;
    MP.bong(c); const th = c.createLinearGradient(0, top, 0, YM); th.addColorStop(0, "#3d7fc1"); th.addColorStop(1, "#1d4f80");
    c.fillStyle = th; c.beginPath(); c.moveTo(l + 4, top); c.lineTo(kx - 4, top); c.lineTo(kx, YM + 4); c.lineTo(l, YM + 4); c.closePath(); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(l + 5, top + 2, w - 10, 3);
    const soGt = Math.round((M() - 0.2) / 0.05);
    for (let i = 0; i < soGt; i++) {
      MP.kimLoai(c, l + 12, top - 5 - i * 5, 46, 4.5, true);
    }
    c.fillStyle = "#1b2a3a"; c.fillRect(kx - 6, top - 34, 2, 34); c.fillStyle = "rgba(27,42,58,.88)"; c.fillRect(kx - 10, top - 46, 8, 16);
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("M = " + MP.so(M(), 2) + " kg", kx - 50, top - 10 - soGt * 5);
    // dây vắt qua ròng rọc, móc treo và các quả nặng 10 g có rãnh
    const moc = ry + 18 + x * PX, n = Math.round(m() / 0.01);
    c.strokeStyle = "#3b434c"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(kx, ry - 14); c.lineTo(rx, ry - 14); c.arc(rx, ry, 14, -Math.PI / 2, 0); c.lineTo(rx + 14, moc); c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "#5b6877"; c.lineWidth = 2; c.beginPath(); c.arc(rx + 14, moc + 4, 4, -Math.PI / 2, Math.PI / 2); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#5b6877"; c.fillRect(rx + 13, moc + 8, 2, 8 + n * 7);
    for (let i = 0; i < n; i++) {
      const y = moc + 14 + i * 7, gq = c.createLinearGradient(rx, 0, rx + 28, 0); gq.addColorStop(0, "#8a5a10"); gq.addColorStop(.5, "#e8b04a"); gq.addColorStop(1, "#8a5a10");
      MP.bong(c, .4); c.fillStyle = gq; c.beginPath(); c.roundRect(rx, y, 28, 6, 2); c.fill(); MP.bong(c, 0);
    }
    c.fillStyle = "#5b6877"; c.fillRect(rx + 2, moc + 14 + n * 7, 24, 4);
    c.fillStyle = "#17283b"; c.textAlign = "left"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText("m = " + MP.so(m() * 1000, 0) + " g", rx + 36, moc + 24 + n * 3);
    c.textAlign = "center";
  }
  function nhan() {
    $("M-ra").textContent = MP.so(M(), 2) + " kg"; $("m-ra").textContent = MP.so(m() * 1000, 0) + " g"; $("s-ra").textContent = MP.so(s(), 2) + " m";
    if (!chay) ve(0);
  }
  ["M", "m", "s"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  function tha() {
    if (chay) return;
    const a = C.aNewton(M(), m(), G), t = C.tToi(s(), a);
    chay = { M: M(), m: m(), s: s(), a: a, tDo: Math.round(MP.gauss(t, 0.004) * 1000) / 1000, bd: performance.now() };
    $("tha").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, t = (now - d.bd) / 1000 * 0.6, x = Math.min(d.s + VUOT, d.a * t * t / 2);
    tHien = Math.min(t, d.tDo); ve(x); $("dongho").textContent = MP.so(tHien, 3) + " s";
    if (x < d.s + VUOT) { requestAnimationFrame(khung); return; }
    tHien = d.tDo; ve(x); $("dongho").textContent = MP.so(d.tDo, 3) + " s";
    du.push(d); chay = null; $("tha").disabled = false; bang(); setTimeout(function () { if (!chay) ve(0); }, 700);
  }
  function aDo(d) { return 2 * d.s / (d.tDo * d.tDo); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(d.M, 2), MP.so(d.m, 3), MP.so(d.m * G, 3), MP.so(d.M + d.m, 3), MP.so(d.tDo, 3), MP.so(aDo(d), 3), MP.so(d.m * G / (d.M + d.m), 3)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const cuoi = du[du.length - 1];
    $("kq").innerHTML = cuoi ? "<span class='vi'>Lần cuối: a đo = " + MP.so(aDo(cuoi), 3) + " m/s², F/(M + m) = " + MP.so(cuoi.a, 3) + " m/s² (lệch " + MP.so(Math.abs(aDo(cuoi) / cuoi.a - 1) * 100, 1) + " %).</span>" +
      "<span class='en'>Last trial: measured a = " + MP.so(aDo(cuoi), 3) + " m/s², F/(M + m) = " + MP.so(cuoi.a, 3) + " m/s² (" + MP.so(Math.abs(aDo(cuoi) / cuoi.a - 1) * 100, 1) + " % apart).</span>" : "";
    doThi();
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 280);
    const theoF = $("truc").value === "F", tong = M() + m();
    const ds = du.filter(function (d) { return theoF ? Math.abs(d.M + d.m - tong) < 1e-6 : Math.abs(d.m - m()) < 1e-6; });
    const xs = ds.map(function (d) { return theoF ? d.m * G : 1 / (d.M + d.m); }), ys = ds.map(aDo);
    const day = [{ kieu: "diem", diem: xs.map(function (x, i) { return [x, ys[i]]; }), mau: "#c8441b", r: 5 }];
    const xMax = theoF ? 0.6 : 5, k = xs.length >= 2 ? MP.hoiQuyGoc(xs, ys) : null;
    if (k) day.unshift({ kieu: "duong", diem: [[0, 0], [xMax, k * xMax]], mau: "#0b7a75", net: [6, 4] });
    MP.doThi(c, { x: 50, y: 16, w: 570, h: 225 }, { xMin: 0, xMax: xMax, yMin: 0, yMax: 2, tenX: theoF ? "F = mg (N)" : "1/(M + m) (kg⁻¹)", tenY: "a (m/s²)", soLeX: 1, soLeY: 1 }, day);
    let chu = theoF ? ["Các lần đo có cùng tổng khối lượng M + m = " + MP.so(tong, 2) + " kg.", "Trials with the same total mass M + m = " + MP.so(tong, 2) + " kg."]
      : ["Các lần đo có cùng lực kéo (m = " + MP.so(m() * 1000, 0) + " g).", "Trials with the same pulling force (m = " + MP.so(m() * 1000, 0) + " g)."];
    if (k) chu = [chu[0] + " Đường thẳng qua gốc: hệ số góc " + MP.so(k, 3) + (theoF ? " kg⁻¹ ≈ 1/(M + m) = " + MP.so(1 / tong, 3) : " N ≈ F = " + MP.so(m() * G, 3)) + ".",
      chu[1] + " Line through the origin: gradient " + MP.so(k, 3) + (theoF ? " kg⁻¹ ≈ 1/(M + m) = " + MP.so(1 / tong, 3) : " N ≈ F = " + MP.so(m() * G, 3)) + "."];
    $("kq-dt").innerHTML = "<span class='vi'>" + chu[0] + "</span><span class='en dong'>" + chu[1].replace(/(\d),(\d)/g, "$1.$2") + "</span>";
  }
  $("truc").addEventListener("change", doThi);
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { bang(); if (!chay) ve(0); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, H); ctxDt = MP.ve(dt, 640, 280); bang(); if (!chay) ve(0); });
  nhan(); bang();
})();
