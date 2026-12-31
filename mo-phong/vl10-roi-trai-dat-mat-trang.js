/* Rơi tự do trên Trái Đất và trên Mặt Trăng – búa và lông chim (Vật lí 10, Bài 10). Tự viết cho Góc Lý - Tin.
   Trên Mặt Trăng không có không khí: mọi vật rơi cùng gia tốc g = 1,62 m/s², búa và lông chim chạm đất cùng lúc (như thí nghiệm của phi hành gia Apollo 15).
   Trên Trái Đất có không khí: lực cản F = k·v² làm lông chim nhanh chóng rơi đều với tốc độ giới hạn khoảng 0,6 m/s; búa gần như rơi tự do. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 480, PX = 150, DAT = 420;
  const NOI = { trang: [1.62, "Mặt Trăng", "Moon"], hoa: [3.71, "Sao Hoả", "Mars"], moc: [24.79, "Sao Mộc", "Jupiter"] };
  const VT = { bua: 45, long: 0.6 }; // tốc độ giới hạn trong không khí (m/s)
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), chay = false, truoc = 0, tg = 0, vat = [];
  const cao = function () { return +$("h").value; }, noi = function () { return $("noi").value; }, coKhi = function () { return $("khi").checked; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() {
    vat = [];
    [[9.8, coKhi()], [NOI[noi()][0], false]].forEach(function (q, i) {
      ["bua", "long"].forEach(function (loai) { vat.push({ ben: i, loai: loai, g: q[0], khi: q[1], y: 0, v: 0, tCham: null }); });
    });
    tg = 0; chay = false; nut(); capNhat(); ve();
  }
  function nut() { $("tha").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả cùng lúc"; $("tha").querySelector(".en").textContent = chay ? "Pause" : "Drop together"; }
  function buoc(h) {
    tg += h;
    vat.forEach(function (o) {
      if (o.tCham !== null) return;
      const a = o.g * (1 - (o.khi ? (o.v * o.v) / (VT[o.loai] * VT[o.loai]) : 0));
      o.v += a * h; o.y += o.v * h;
      if (o.y >= cao()) { o.tCham = tg - (o.y - cao()) / Math.max(o.v, 1e-6); o.y = cao(); }
    });
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 40; i++) buoc(h0 / 40);
    ve(); capNhat();
    if (vat.every(function (o) { return o.tCham !== null; }) || tg > 30) { chay = false; nut(); capNhat(); return; }
    requestAnimationFrame(lap);
  }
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
  function bua(c, x, y) { // búa: cán gỗ, đầu thép
    MP.bong(c, .6); c.fillStyle = "#a0703d"; c.fillRect(x - 3, y - 34, 6, 30);
    const g = c.createLinearGradient(x - 16, 0, x + 16, 0); g.addColorStop(0, "#5b6670"); g.addColorStop(.45, "#e3e8ed"); g.addColorStop(1, "#4a545e");
    c.fillStyle = g; c.beginPath(); c.roundRect(x - 16, y - 8, 32, 12, 3); c.fill(); MP.bong(c, 0);
  }
  function longChim(c, x, y, lac) {
    c.save(); c.translate(x + Math.sin(lac) * 10, y); c.rotate(-0.5 + Math.sin(lac * 1.3) * .35);
    c.strokeStyle = "#e8e4d8"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 10); c.lineTo(0, -26); c.stroke();
    c.fillStyle = "rgba(250,248,240,.92)"; c.beginPath(); c.moveTo(0, -26); c.quadraticCurveTo(13, -14, 3, 6); c.lineTo(0, 6); c.quadraticCurveTo(-12, -12, 0, -26); c.fill();
    c.strokeStyle = "rgba(190,180,160,.7)"; c.lineWidth = .8; for (let i = -20; i < 4; i += 4) { c.beginPath(); c.moveTo(0, i); c.lineTo(8, i - 4); c.moveTo(0, i); c.lineTo(-7, i - 4); c.stroke(); }
    c.restore(); c.lineWidth = 1;
  }
  function dongHo(c, x, y, ten, t) {
    MP.bong(c, .6); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(x - 60, y - 16, 120, 44, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#e7eef5"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten, x, y - 4);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(x - 52, y + 1, 104, 22, 4); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 15px 'Courier New', monospace"; c.fillText(chu(t, 2) + " s", x, y + 18);
  }
  function theCongThuc(c) {
    const x = W / 2, y = 50;
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(x - 74, y, 148, 40, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.textAlign = "center"; c.font = "italic 20px 'Cambria Math', Cambria, serif"; c.fillText("h = ½ g t²", x, y + 27, 136);
  }
  function ben(c, i) {
    const x0 = i ? 480 : 160, yTha = DAT - cao() * PX, k = vat.filter(function (o) { return o.ben === i; });
    // giá thả có hai kẹp
    c.fillStyle = "#23282e"; c.beginPath(); c.roundRect(x0 - 120, DAT - 4, 50, 12, 3); c.fill();
    MP.bong(c, .6); MP.kimLoai(c, x0 - 100, yTha - 50, 10, DAT - yTha + 48, false); MP.kimLoai(c, x0 - 100, yTha - 50, 150, 8, true); MP.bong(c, 0);
    // thước đo độ cao
    c.strokeStyle = i ? "rgba(255,255,255,.6)" : "rgba(23,40,59,.55)"; c.fillStyle = c.strokeStyle; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.beginPath(); c.moveTo(x0 + 66, yTha); c.lineTo(x0 + 66, DAT); c.stroke();
    for (let m = 0.5; m <= cao() + 1e-9; m += 0.5) { const y = DAT - m * PX; c.beginPath(); c.moveTo(x0 + 66, y); c.lineTo(x0 + 72, y); c.stroke(); c.fillText(chu(m, 1) + " m", x0 + 75, y + 3); }
    // nhãn nơi làm thí nghiệm
    const ten = (i ? MP.t(NOI[noi()][1], NOI[noi()][2]) : MP.t("Trái Đất", "Earth")) + "  g = " + chu(k[0].g, 2) + " m/s²";
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; const w = c.measureText(ten).width + 22;
    MP.bong(c, .5); c.fillStyle = i ? "#3a3f48" : "#132a4a"; c.beginPath(); c.roundRect(x0 - w / 2, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, x0, 32);
    const khi = i ? false : coKhi();
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillStyle = i ? "#cfd8e3" : "#17283b";
    c.fillText(khi ? MP.t("có không khí", "with air") : MP.t("chân không", "vacuum"), x0, 56);
    k.forEach(function (o) {
      const x = x0 + (o.loai === "bua" ? -22 : 34), y = DAT - (cao() - o.y) * PX - (o.loai === "bua" ? 4 : 8);
      if (o.loai === "bua") bua(c, x, y); else longChim(c, x, y, o.y * 6 + tg * (o.khi ? 2 : 0));
    });
    dongHo(c, x0 - 40, 446, MP.t("búa", "hammer"), k[0].tCham !== null ? k[0].tCham : (chay || tg ? tg : 0));
    dongHo(c, x0 + 90 - (i ? 10 : 0), 446, MP.t("lông chim", "feather"), k[1].tCham !== null ? k[1].tCham : (chay || tg ? tg : 0));
  }
  function ve() {
    const c = ctx; c.clearRect(0, 0, W, H);
    nenTraiDat(c); nenNoiKhac(c, noi());
    c.fillStyle = "rgba(255,255,255,.6)"; c.fillRect(W / 2 - 1, 0, 2, H);
    ben(c, 0); ben(c, 1); theCongThuc(c);
  }
  function capNhat() {
    $("h-ra").textContent = chu(cao(), 2) + " m";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    const t1 = Math.sqrt(2 * cao() / 9.8), t2 = Math.sqrt(2 * cao() / NOI[noi()][0]);
    $("so-lieu").innerHTML =
      o(hai("Rơi tự do – Trái Đất", "Free fall – Earth"), chu(t1, 2) + " s", "t = √(2h/g)") +
      o(hai("Rơi tự do – " + NOI[noi()][1], "Free fall – " + NOI[noi()][2]), chu(t2, 2) + " s", "t = √(2h/g)") +
      o(hai("Vận tốc chạm đất (rơi tự do)", "Landing speed (free fall)"), chu(Math.sqrt(2 * 9.8 * cao()), 2) + " / " + chu(Math.sqrt(2 * NOI[noi()][0] * cao()), 2) + " m/s");
    const xong = vat.length && vat.every(function (q) { return q.tCham !== null; });
    $("kq").innerHTML = !xong ? "" : coKhi()
      ? hai("Trên Trái Đất, lực cản của không khí làm lông chim rơi chậm hơn búa rất nhiều (" + chu(vat[1].tCham, 2) + " s so với " + chu(vat[0].tCham, 2) + " s). Trên " + NOI[noi()][1] + " không có không khí, búa và lông chim chạm đất cùng lúc sau " + chu(vat[2].tCham, 2) + " s.", "On Earth, air resistance makes the feather fall much more slowly than the hammer (" + chu(vat[1].tCham, 2) + " s compared with " + chu(vat[0].tCham, 2) + " s). On the " + NOI[noi()][2] + " there is no air, so the hammer and the feather land together after " + chu(vat[2].tCham, 2) + " s.")
      : hai("Khi bỏ qua không khí, ở cùng một nơi mọi vật rơi với cùng gia tốc g, không phụ thuộc khối lượng. Nơi có g nhỏ hơn thì rơi lâu hơn.", "Without air, everything at the same place falls with the same acceleration g, whatever its mass. Where g is smaller the fall takes longer.");
  }
  $("tha").addEventListener("click", function () {
    if (!chay && vat.length && vat.every(function (o) { return o.tCham !== null; })) datLai();
    chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); }
  });
  $("lai").addEventListener("click", datLai);
  $("h").addEventListener("input", datLai); $("noi").addEventListener("change", datLai); $("khi").addEventListener("change", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
