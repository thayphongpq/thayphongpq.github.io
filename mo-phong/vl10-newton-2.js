/* Định luật II Newton (Vật lí 10, Bài 15): xe trên máng đệm khí kéo bởi quả nặng qua ròng rọc. Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, PX = 520, X0 = 50, YM = 150, cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 330), ctxDt = MP.ve(dt, 640, 280), chay = null;
  const M = function () { return +$("M").value; }, m = function () { return +$("m").value; }, s = function () { return +$("s").value; };
  function ve(x) {
    const c = ctx; MP.nen(c, 640, 330, 300);
    x = x || 0;
    // máng đệm khí
    MP.kimLoai(c, X0 - 20, YM + 22, 540, 14, true);
    c.fillStyle = "#9aa7b4"; for (let i = 0; i < 52; i++) c.fillRect(X0 - 10 + i * 10.4, YM + 27, 3, 3);
    c.fillStyle = "#5b6877"; c.fillRect(X0, YM + 36, 10, 264 - YM); c.fillRect(X0 + 470, YM + 36, 10, 264 - YM);
    // ròng rọc ở mép bàn
    const rx = X0 + 535, ry = YM + 12;
    c.fillStyle = "#5b6877"; c.fillRect(rx - 3, ry, 6, 30);
    const gr = c.createRadialGradient(rx - 4, ry - 4, 1, rx, ry, 13); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#6b7682");
    c.fillStyle = gr; c.beginPath(); c.arc(rx, ry, 13, 0, 7); c.fill(); c.fillStyle = "#17283b"; c.beginPath(); c.arc(rx, ry, 3, 0, 7); c.fill();
    // cổng quang tại s
    const gx = X0 + 60 + s() * PX;
    c.fillStyle = "#22364d"; c.beginPath(); c.roundRect(gx - 8, YM - 70, 16, 96, 4); c.fill();
    const chan = x > 0 && Math.abs(x - s()) < 0.06;
    c.fillStyle = chan ? "#ffd84d" : "#6cf08a"; MP.bong(c, chan ? 1.5 : .6); c.beginPath(); c.arc(gx, YM - 60, 4, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Cổng quang", "Light gate"), gx, YM - 78);
    // thước
    c.font = "11px 'Be Vietnam Pro', Arial";
    for (let i = 0; i <= 8; i++) { const u = X0 + 60 + i * 0.1 * PX; c.fillRect(u, YM + 44, 1, 6); c.fillText(MP.so(i / 10, 1), u, YM + 62); }
    // xe (mũi xe tại X0+60+x·PX)
    const kx = X0 + 60 + x * PX, w = 70 + (M() - 0.2) * 80, xe = kx - w;
    MP.bong(c); const th = c.createLinearGradient(0, YM - 20, 0, YM + 20); th.addColorStop(0, "#3d7fc1"); th.addColorStop(1, "#1d4f80");
    c.fillStyle = th; c.beginPath(); c.roundRect(xe, YM - 8, w, 30, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillText("M = " + MP.so(M(), 2) + " kg", xe + w / 2, YM + 12);
    // gia trọng đặt trên xe
    const soGt = Math.round((M() - 0.2) / 0.05);
    for (let i = 0; i < soGt; i++) { MP.kimLoai(c, xe + 6 + i * 11, YM - 20, 9, 12, false); }
    // dây và quả nặng
    const dai = 50 + x * PX, qy = ry + dai * 0.15 + 30, cao = 14 + m() * 500;
    c.strokeStyle = "#3b434c"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(kx, ry - 13); c.lineTo(rx, ry - 13); c.arc(rx, ry, 13, -Math.PI / 2, 0); c.lineTo(rx + 13, qy); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .6); const gq = c.createLinearGradient(rx, 0, rx + 26, 0); gq.addColorStop(0, "#a3320f"); gq.addColorStop(.5, "#f07a4f"); gq.addColorStop(1, "#a3320f");
    c.fillStyle = gq; c.beginPath(); c.roundRect(rx + 2, qy, 22, cao, 3); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.textAlign = "right"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillText("m = " + MP.so(m() * 1000, 0) + " g", rx - 2, Math.min(qy + cao + 16, 296));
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
    const d = chay, t = (now - d.bd) / 1000 * 0.6, x = Math.min(d.s + 0.08, d.a * t * t / 2);
    ve(x); $("dongho").textContent = MP.so(Math.min(t, d.tDo), 3) + " s";
    if (x < d.s + 0.08) { requestAnimationFrame(khung); return; }
    $("dongho").textContent = MP.so(d.tDo, 3) + " s";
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
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 330); ctxDt = MP.ve(dt, 640, 280); bang(); if (!chay) ve(0); });
  nhan(); bang();
})();
