/* Chai nước thủng ba lỗ – áp suất chất lỏng tăng theo độ sâu (Vật lí 10, Bài 34). Tự viết cho Góc Lý - Tin.
   Áp suất tại lỗ ở độ sâu d dưới mặt chất lỏng: p = p₀ + ρgd. Tia chất lỏng phun ra với tốc độ v = √(2gd) (định luật Torricelli),
   rồi chuyển động như vật ném ngang từ độ cao y của lỗ: tầm xa L = v·√(2y/g) = 2√(d·y). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, K = 500, G = 9.8, DAY = 380, BX = 150, BW = 0.12, BH = 0.3, DE = 0.3, P0 = 101.3;
  const LO = [0.05, 0.13, 0.21], MAU = ["#1c7ed6", "#1098ad", "#37b24d"];
  const CL = { nuoc: { rho: 1000, ten: ["nước", "water"], mau: "rgba(80,160,230,.55)" }, dau: { rho: 800, ten: ["dầu ăn", "cooking oil"], mau: "rgba(240,190,60,.6)" }, muoi: { rho: 1200, ten: ["nước muối đặc", "strong salt water"], mau: "rgba(120,190,230,.65)" } };
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), muc = 0.28, mo = [false, false, false], truoc = 0, tg = 0, giot = [];
  const cl = function () { return CL[$("cl").value]; }, giu = function () { return $("giu").checked; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const X = function (x) { return BX + x * K; }, Y = function (y) { return DAY - y * K; };
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000); truoc = t; tg += h;
    let q = 0;
    LO.forEach(function (y, i) { const d = muc - y; if (mo[i] && d > 0) { q += 0.0016 * Math.sqrt(2 * G * d); if (Math.random() < 0.9) giot.push({ i: i, t: 0, v: Math.sqrt(2 * G * d), y0: DE + y }); } });
    if (!giu()) muc = Math.max(0.02, muc - q * h); else muc = 0.28;
    giot.forEach(function (g) { g.t += h; });
    giot = giot.filter(function (g) { return g.y0 - G * g.t * g.t / 2 > 0; });
    if (giot.length > 900) giot.splice(0, giot.length - 900);
    ve(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, DAY); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, DAY);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(470, 150, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 545, 190);
    const bb = c.createLinearGradient(0, DAY, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, DAY, W, H - DAY);
    // khay hứng và thước tầm xa
    c.fillStyle = "rgba(80,160,230,.25)"; c.fillRect(X(BW) + 4, DAY - 8, 420, 8); c.strokeStyle = "#495057"; c.strokeRect(X(BW) + 4, DAY - 8, 420, 8);
    c.fillStyle = "#fff"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let d = 0; d <= 0.8; d += 0.1) { const x = X(BW) + d * K; if (x < W - 6) { c.fillRect(x, DAY + 2, 1, 6); c.fillText(chu(d * 100, 0), x, DAY + 18); } }
    c.textAlign = "left"; c.fillText("cm", W - 26, DAY + 18);
    // giá đỡ
    MP.bong(c, .6); MP.kimLoai(c, X(0) - 10, Y(DE), BW * K + 20, 10, true); MP.kimLoai(c, X(0), Y(DE) + 10, 10, DE * K - 10, false); MP.kimLoai(c, X(BW) - 10, Y(DE) + 10, 10, DE * K - 10, false); MP.bong(c, 0);
    // chất lỏng trong chai
    const l = cl();
    c.fillStyle = l.mau; c.fillRect(X(0) + 3, Y(DE + muc), BW * K - 6, muc * K - 3);
    c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(X(0) + 3, Y(DE + muc), BW * K - 6, 2);
    // vỏ chai
    c.strokeStyle = "rgba(255,255,255,.95)"; c.lineWidth = 3; c.beginPath();
    c.moveTo(X(0) + 22, Y(DE + BH + 0.05)); c.lineTo(X(0) + 22, Y(DE + BH + 0.02)); c.quadraticCurveTo(X(0), Y(DE + BH), X(0), Y(DE + BH - 0.03));
    c.lineTo(X(0), Y(DE)); c.lineTo(X(BW), Y(DE)); c.lineTo(X(BW), Y(DE + BH - 0.03)); c.quadraticCurveTo(X(BW), Y(DE + BH), X(BW) - 22, Y(DE + BH + 0.02)); c.lineTo(X(BW) - 22, Y(DE + BH + 0.05)); c.stroke(); c.lineWidth = 1;
    // lỗ, tia nước
    LO.forEach(function (y, i) {
      const d = muc - y, yy = Y(DE + y);
      if (mo[i] && d > 0) {
        const v = Math.sqrt(2 * G * d), y0 = DE + y, tf = Math.sqrt(2 * y0 / G);
        c.strokeStyle = l.mau.replace(/[\d.]+\)$/, ".9)"); c.lineWidth = 4; c.beginPath();
        for (let k = 0; k <= 40; k++) { const t = tf * k / 40; const x = X(BW) + v * t * K, yv = Y(y0 - G * t * t / 2); if (k === 0) c.moveTo(x, yv); else c.lineTo(x, yv); }
        c.stroke(); c.lineWidth = 1;
        c.fillStyle = MAU[i]; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu(2 * Math.sqrt(d * y0) * 100, 1) + " cm", X(BW) + v * tf * K, DAY - 14 - i * 14);
      }
      c.fillStyle = mo[i] ? "#212529" : "#e8590c"; c.beginPath(); c.arc(X(BW), yy, 4, 0, 7); c.fill();
      c.fillStyle = MAU[i]; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText((i + 1) + "", X(0) - 16, yy + 4);
      if (d > 0) { c.font = "600 10px 'Be Vietnam Pro', Arial"; c.fillText("p = " + chu(P0 + l.rho * G * d / 1000, 2) + " kPa", X(0) - 28, yy + 4); }
    });
    giot.forEach(function (g) { const x = X(BW) + g.v * g.t * K, y = Y(g.y0 - G * g.t * g.t / 2); c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(x, y, 2, 2); });
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Áp suất chất lỏng", "Liquid pressure"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 46, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText("p = p₀ + ρgd", W - 106, 72); c.fillText("v = √(2gd)", W - 106, 98);
  }
  function capNhat() {
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    let html = o(hai("Mực chất lỏng (tính từ đáy chai)", "Liquid level (above the bottom)"), chu(muc * 100, 1) + " cm");
    LO.forEach(function (y, i) { const d = muc - y; html += o(hai("Lỗ " + (i + 1) + ": độ sâu", "Hole " + (i + 1) + ": depth"), d > 0 ? chu(d * 100, 1) + " cm" : "–", d > 0 ? "v = " + chu(Math.sqrt(2 * G * d), 2) + " m/s" : ""); });
    $("so-lieu").innerHTML = html;
    $("kq").innerHTML = hai("Lỗ càng sâu dưới mặt chất lỏng thì áp suất càng lớn, tia phun ra càng mạnh. Tốc độ tia v = √(2gd) không phụ thuộc chất lỏng là " + cl().ten[0] + " hay chất khác, dù áp suất p = p₀ + ρgd thì có phụ thuộc khối lượng riêng ρ. Tầm xa L = 2√(d·y) còn phụ thuộc độ cao y của lỗ so với khay hứng.", "The deeper a hole is below the surface, the greater the pressure and the stronger the jet. The jet speed v = √(2gd) does not depend on whether the liquid is " + cl().ten[1] + " or something else, although the pressure p = p₀ + ρgd does depend on the density ρ. The range L = 2√(d·y) also depends on the height y of the hole above the tray.");
  }
  [0, 1, 2].forEach(function (i) { $("lo" + i).addEventListener("change", function () { mo[i] = $("lo" + i).checked; }); });
  $("cl").addEventListener("change", capNhat);
  $("day").addEventListener("click", function () { muc = 0.28; });
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  [0, 1, 2].forEach(function (i) { mo[i] = $("lo" + i).checked; });
  capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
