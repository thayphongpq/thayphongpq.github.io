/* Đun nóng nước đá đến khi hoá hơi hết: nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng (Vật lí 12, Bài 4, 5, 6). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const CD = 2100, CN = 4200, LAM = 3.4e5, LH = 2.3e6, T0 = -20, TUA = 20; // J/kg.K, J/kg; tua nhanh 20 lần
  const cv = $("cv"), dt = $("dt"), du = [], vet = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260), Q = 0, tg = 0, chay = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const m = function () { return +$("m").value; }, P = function () { return +$("p").value; };
  function moc() { const k = m(); const a = k * CD * (0 - T0), b = a + k * LAM, c = b + k * CN * 100, d = c + k * LH; return [a, b, c, d]; }
  function trang(q) {
    const k = m(), M = moc();
    if (q < M[0]) return { t: T0 + q / (k * CD), da: k, nuoc: 0, hoi: 0, pha: 0 };
    if (q < M[1]) { const x = (q - M[0]) / LAM; return { t: 0, da: k - x, nuoc: x, hoi: 0, pha: 1 }; }
    if (q < M[2]) return { t: (q - M[1]) / (k * CN), da: 0, nuoc: k, hoi: 0, pha: 2 };
    if (q < M[3]) { const x = (q - M[2]) / LH; return { t: 100, da: 0, nuoc: k - x, hoi: x, pha: 3 }; }
    return { t: 100, da: 0, nuoc: 0, hoi: k, pha: 4 };
  }
  const TEN = [["Nước đá nóng lên", "Ice warming"], ["Nước đá nóng chảy (0 °C)", "Ice melting (0 °C)"], ["Nước nóng lên", "Water warming"], ["Nước sôi, hoá hơi (100 °C)", "Water boiling (100 °C)"], ["Đã hoá hơi hết", "All turned to steam"]];
  function ve() {
    const c = ctx, s = trang(Q), k = m();
    MP.nen(c, 640, 300);
    // bếp điện
    MP.bong(c); c.fillStyle = "#3a4552"; c.beginPath(); c.roundRect(150, 240, 240, 40, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = chay && s.pha < 4 ? "#e8572a" : "#6b7682"; c.fillRect(180, 236, 180, 6);
    c.fillStyle = chay ? "#ffb48a" : "#c3ccd5"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(f(P(), 0) + " W", 270, 266);
    // cốc
    const BX = 190, BY = 70, BW = 160, BH = 164;
    const hN = BH * 0.8 * (s.nuoc / 0.5) + 2, hD = BH * 0.8 * (s.da / 0.5);
    c.fillStyle = "rgba(225,238,250,.55)"; c.fillRect(BX, BY, BW, BH);
    c.fillStyle = "rgba(120,180,230,.45)"; c.fillRect(BX + 3, BY + BH - hN, BW - 6, hN);
    // đá
    const so = Math.ceil(s.da / 0.5 * 18);
    for (let i = 0; i < so; i++) { const cx = BX + 14 + (i * 37) % (BW - 62), cy = BY + BH - 22 - Math.floor(i * 37 / (BW - 62)) * 22 - Math.max(0, hN - 20) * .6; c.fillStyle = "rgba(235,247,255,.95)"; c.strokeStyle = "#8fb9dc"; c.beginPath(); c.roundRect(cx, cy, 24, 18, 4); c.fill(); c.stroke(); }
    // bọt và hơi
    if (s.pha === 3 && chay) { c.fillStyle = "rgba(255,255,255,.85)"; for (let i = 0; i < 14; i++) { const x = BX + 12 + Math.random() * (BW - 24), y = BY + BH - Math.random() * hN; c.beginPath(); c.arc(x, y, 2 + Math.random() * 3, 0, 7); c.fill(); }
      c.strokeStyle = "rgba(150,165,180,.6)"; c.lineWidth = 3; for (let i = 0; i < 4; i++) { const x = BX + 30 + i * 33, d = (tg * 3 + i) % 1; c.beginPath(); c.moveTo(x, BY - 4 - d * 20); c.bezierCurveTo(x - 10, BY - 24 - d * 20, x + 10, BY - 34 - d * 20, x, BY - 50 - d * 20); c.stroke(); } c.lineWidth = 1; }
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 3; c.beginPath(); c.moveTo(BX, BY); c.lineTo(BX, BY + BH); c.lineTo(BX + BW, BY + BH); c.lineTo(BX + BW, BY); c.stroke(); c.lineWidth = 1;
    // nhiệt kế nhúng trong cốc (bầu nằm sát đáy, trong nước đá/nước), kẹp trên giá
    const tx = BX + BW - 18, ty = 14, th = 196, y = function (T) { return ty + th - (T + 30) / 140 * th; };
    MP.kimLoai(c, 470, 10, 8, 270, false); c.fillStyle = "#3f4b57"; c.fillRect(450, 278, 48, 8);
    MP.kimLoai(c, tx, 14, 470 - tx, 6, true); c.fillStyle = "#3b434c"; c.fillRect(tx - 9, 11, 18, 12);
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(tx - 6, ty + 10, 12, th - 4, 6); c.fill(); c.strokeStyle = "#5b6b7a"; c.stroke();
    c.fillStyle = "#c8441b"; c.fillRect(tx - 2.5, y(s.t), 5, ty + th + 6 - y(s.t)); c.beginPath(); c.arc(tx, ty + th + 10, 8, 0, 7); c.fill();
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [-20, 0, 20, 40, 60, 80, 100].forEach(function (T) { c.fillRect(tx + 2, y(T), 5, 1.5); c.fillText(T, BX + BW + 8, y(T) + 4); });
    c.font = "700 15px 'Be Vietnam Pro', Arial"; c.fillText(f(s.t, 1) + " °C", 500, 60);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.fillStyle = "#0b7a75"; c.fillText(MP.t(TEN[s.pha][0], TEN[s.pha][1]), 20, 28, 380);
    $("so-lieu").innerHTML = "<div><small>" + MP.t("Thời gian", "Time") + "</small><b>" + f(tg, 0) + " s</b></div><div><small>Q = P·t</small><b>" + f(Q / 1000, 1) + " kJ</b></div><div><small>" + MP.t("Nước đá", "Ice") + "</small><b>" + f(s.da * 1000, 0) + " g</b></div><div><small>" + MP.t("Nước", "Water") + "</small><b>" + f(s.nuoc * 1000, 0) + " g</b></div><div><small>" + MP.t("Hơi", "Steam") + "</small><b>" + f(s.hoi * 1000, 0) + " g</b></div>";
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const M = moc(), tMax = M[3] / P() * 1.05, d = [];
    [0, M[0], M[1], M[2], M[3]].forEach(function (q) { d.push([q / P(), trang(Math.max(0, q - 1e-6)).t]); });
    d[0][1] = T0;
    MP.doThi(ctxDt, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: tMax, yMin: -30, yMax: 110, tenX: MP.t("thời gian (s)", "time (s)"), tenY: "t (°C)" },
      [{ kieu: "duong", diem: d, mau: "#9fb3c8", day: 1.5, net: [5, 5] }, { kieu: "duong", diem: vet.length ? vet : [[0, T0]], mau: "#c8441b", day: 3 },
       { kieu: "diem", diem: du.map(function (z) { return [z.tg, z.t]; }), mau: "#0b7a75", r: 5 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Đường đứt: dự đoán cả quá trình. Hai đoạn nằm ngang là lúc chuyển thể: nhiệt vẫn được cung cấp nhưng nhiệt độ không đổi. Đoạn sôi dài gấp " + f(LH / LAM, 1) + " lần đoạn nóng chảy vì L/λ = " + f(LH / LAM, 1) + ".</span><span class='en'>Dashed line: the whole process predicted. The two flat parts are changes of state: heat is still supplied but the temperature stays the same. The boiling part is " + MP.so(LH / LAM, 1).replace(",", ".") + " times as long as the melting part because L/λ = " + MP.so(LH / LAM, 1).replace(",", ".") + ".</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.tg, 0), f(z.Q / 1000, 1), f(z.t, 1), MP.t(TEN[z.pha][0], TEN[z.pha][1])].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function lai() { Q = 0; tg = 0; vet.length = 0; chay = false; nutChay(); ve(); doThi(); }
  function nutChay() { $("chay").innerHTML = chay ? "<span class='vi'>Tắt bếp</span><span class='en'>Switch off</span>" : "<span class='vi'>Bật bếp</span><span class='en'>Switch on</span>"; }
  function nhan() { $("m-ra").textContent = f(m() * 1000, 0) + " g"; $("p-ra").textContent = f(P(), 0) + " W"; lai(); }
  ["m", "p"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("chay").addEventListener("click", function () { chay = !chay; nutChay(); });
  $("lai").addEventListener("click", lai);
  $("ghi").addEventListener("click", function () { const s = trang(Q); du.push({ tg: tg, Q: Q, t: s.t, pha: s.pha }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nutChay(); ve(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); ve(); doThi(); });
  let truoc = 0, dem = 0;
  function buoc(ms) {
    const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms;
    if (chay) {
      const M = moc(); tg += d * TUA; Q = Math.min(M[3], P() * tg);
      if (Q >= M[3]) { chay = false; nutChay(); }
      if (++dem % 4 === 0 || !chay) { vet.push([tg, trang(Q).t]); doThi(); }
    }
    ve(); requestAnimationFrame(buoc);
  }
  $("m-ra").textContent = f(m() * 1000, 0) + " g"; $("p-ra").textContent = f(P(), 0) + " W"; nutChay(); ve(); bang(); requestAnimationFrame(buoc);
})();
