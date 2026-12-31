/* Con lắc Barton – cộng hưởng (Vật lí 11, Bài 6). Tự viết cho Góc Lý - Tin.
   Một con lắc nặng (con lắc điều khiển) và sáu con lắc nhẹ dài khác nhau cùng treo trên một sợi dây căng.
   Con lắc nặng dao động với tần số f = (1/2π)√(g/L_đk) và làm điểm treo rung nhẹ, tác dụng ngoại lực tuần hoàn lên các con lắc nhẹ:
   φ'' = −(g/L)·φ − γ·φ' + ε·L_đk·ω²·θ_đk(t)/L.  Con lắc nhẹ có chiều dài bằng con lắc nặng (tần số riêng bằng tần số ngoại lực) dao động mạnh nhất. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, Y0 = 52, K = 330, BAN = 392, G = 9.8, EPS = 0.06, A0 = 12 * Math.PI / 180;
  const LN = [0.30, 0.42, 0.54, 0.66, 0.78, 0.90], XN = [170, 250, 330, 410, 490, 570], XD = 84;
  const MAU = ["#ff6b6b", "#ffa94d", "#ffd43b", "#69db7c", "#4dabf7", "#b197fc"];
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 200), ph = [], pv = [], bien = [], chay = false, truoc = 0, tg = 0;
  const Ld = function () { return +$("l").value; }, gam = function () { return +$("c").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const wd = function () { return Math.sqrt(G / Ld()); };
  const thD = function (t) { return A0 * Math.sin(wd() * t); };
  function datLai() { ph = LN.map(function () { return 0; }); pv = LN.map(function () { return 0; }); bien = LN.map(function () { return 0; }); tg = 0; chay = false; nut(); capNhat(); ve(); veDoThi(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Cho con lắc nặng dao động"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Swing the heavy pendulum"; }
  function buoc(h) {
    const w = wd(), F = EPS * Ld() * w * w * thD(tg), g = gam();
    for (let i = 0; i < LN.length; i++) {
      const a = -G / LN[i] * ph[i] - g * pv[i] + F / LN[i];
      pv[i] += a * h; ph[i] += pv[i] * h;
      bien[i] = Math.max(Math.abs(ph[i]), bien[i] * Math.exp(-h / 3));
    }
    tg += h;
  }
  function lyThuyet(L) { const w = wd(), w0 = G / L; return EPS * Ld() * w * w * A0 / L / Math.sqrt(Math.pow(w0 - w * w, 2) + Math.pow(gam() * w, 2)); }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 40; i++) buoc(h0 / 40);
    ve(); veDoThi(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(470, 250, 150, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 545, 284);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    MP.bong(c, .8); MP.kimLoai(c, 30, Y0 - 16, 12, BAN - Y0 + 12, false); MP.kimLoai(c, W - 42, Y0 - 16, 12, BAN - Y0 + 12, false); MP.bong(c, 0);
    // sợi dây căng ngang, rung nhẹ theo con lắc nặng
    const run = thD(tg) * 6 * (chay || tg > 0 ? 1 : 0);
    c.strokeStyle = "#3b4654"; c.lineWidth = 2; c.beginPath(); c.moveTo(36, Y0 - 10);
    c.quadraticCurveTo(W / 2 + run, Y0 + 10, W - 36, Y0 - 10); c.stroke(); c.lineWidth = 1;
    const yTreo = function (x) { const u = (x - 36) / (W - 72); return Y0 - 10 + 2 * u * (1 - u) * 20; };
    // con lắc nặng
    const ld = Ld(), td = thD(tg) * (chay || tg > 0 ? 1 : 0), yd0 = yTreo(XD), xd = XD + Math.sin(td) * ld * K, yd = yd0 + Math.cos(td) * ld * K;
    c.strokeStyle = "#e8edf2"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(XD, yd0); c.lineTo(xd, yd); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .8); const gq = c.createRadialGradient(xd - 6, yd - 7, 2, xd, yd, 18); gq.addColorStop(0, "#fff4c2"); gq.addColorStop(.4, "#d9a640"); gq.addColorStop(1, "#7a5212");
    c.fillStyle = gq; c.beginPath(); c.arc(xd, yd, 17, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("con lắc nặng", "heavy pendulum"), Math.max(104, xd), Math.min(BAN - 8, yd + 34), 120);
    // các con lắc nhẹ (nón giấy)
    for (let i = 0; i < LN.length; i++) {
      const x0 = XN[i], y0 = yTreo(x0), x = x0 + Math.sin(ph[i]) * LN[i] * K, y = y0 + Math.cos(ph[i]) * LN[i] * K;
      c.strokeStyle = "#e8edf2"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x, y); c.stroke(); c.lineWidth = 1;
      c.save(); c.translate(x, y); c.rotate(-ph[i]); MP.bong(c, .5);
      c.fillStyle = MAU[i]; c.beginPath(); c.moveTo(0, -4); c.lineTo(-11, 16); c.quadraticCurveTo(0, 21, 11, 16); c.closePath(); c.fill(); MP.bong(c, 0);
      c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.moveTo(0, -4); c.lineTo(-4, 17); c.lineTo(-9, 15); c.closePath(); c.fill();
      c.restore();
      c.fillStyle = "#132a4a"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.fillText(chu(LN[i] * 100, 0) + " cm", x0, Math.min(BAN - 8, y0 + LN[i] * K + 36));
    }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Cộng hưởng", "Resonance"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(140, 290, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 140 + w / 2, 308);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(140, 322, 230, 56, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("f_0 = f  ⇒  A = A_max", 255, 346, 216);
    c.fillText("f = (1/2π)·√(g/L)", 255, 368);
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 200);
    const ds = []; for (let L = 0.25; L <= 0.951; L += 0.005) ds.push([L * 100, Math.min(40, lyThuyet(L) * 180 / Math.PI)]);
    const td = LN.map(function (L, i) { return [L * 100, bien[i] * 180 / Math.PI]; });
    const yM = Math.max(5, Math.min(40, lyThuyet(Ld()) * 180 / Math.PI * 1.15));
    MP.doThi(c, { x: 56, y: 14, w: 560, h: 150 }, { xMin: 25, xMax: 95, yMin: 0, yMax: yM, tenX: MP.t("chiều dài con lắc nhẹ L (cm)", "light pendulum length L (cm)"), tenY: MP.t("biên độ (°)", "amplitude (°)") },
      [{ diem: ds, mau: "#9aa7b4", day: 1.5, net: [5, 4], kieu: "duong" }, { diem: td, mau: "#e8590c", day: 0, kieu: "diem" }]);
  }
  function capNhat() {
    $("l-ra").textContent = chu(Ld() * 100, 0) + " cm"; $("c-ra").textContent = chu(gam(), 2) + " s⁻¹";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    let im = 0; bien.forEach(function (b, i) { if (b > bien[im]) im = i; });
    $("so-lieu").innerHTML = o(hai("Tần số ngoại lực (con lắc nặng)", "Driving frequency (heavy pendulum)"), "f = " + chu(wd() / (2 * Math.PI), 2) + " Hz") +
      o(hai("Thời gian", "Time"), chu(tg, 1) + " s") +
      o(hai("Con lắc nhẹ dao động mạnh nhất", "Light pendulum swinging most"), tg > 1 ? chu(LN[im] * 100, 0) + " cm" : "–", tg > 1 ? "f₀ = " + chu(Math.sqrt(G / LN[im]) / (2 * Math.PI), 2) + " Hz" : "");
    $("kq").innerHTML = hai("Con lắc nhẹ có chiều dài gần bằng con lắc nặng có tần số riêng gần bằng tần số ngoại lực nên dao động mạnh nhất: đó là hiện tượng cộng hưởng. Lực cản càng nhỏ, đỉnh cộng hưởng càng cao và càng nhọn. Trên hình, f₀ là tần số riêng của con lắc nhẹ, f là tần số ngoại lực. Đường nét đứt là biên độ tính theo lí thuyết, chấm cam là biên độ đo được.", "The light pendulum whose length is closest to the heavy one has a natural frequency closest to the driving frequency, so it swings the most: that is resonance. The smaller the damping, the higher and sharper the peak. In the picture, f₀ is the natural frequency of a light pendulum and f is the driving frequency. The dashed curve is the theoretical amplitude; the orange dots are the measured amplitudes.");
  }
  ["l", "c"].forEach(function (id) { $(id).addEventListener("input", function () { capNhat(); ve(); veDoThi(); }); });
  $("chay").addEventListener("click", function () { chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 200); ve(); veDoThi(); });
  datLai();
})();
