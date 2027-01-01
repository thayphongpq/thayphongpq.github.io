/* Giọt mực loang trong nước nóng và nước lạnh (Vật lí 12, Bài 1: cấu trúc của chất – các phân tử chuyển động không ngừng). Tự viết cho Góc Lý - Tin.
   Hai cốc nước giống nhau, một cốc lạnh, một cốc nóng. Nhỏ cùng lúc một giọt mực vào mỗi cốc. Các hạt mực bị các phân tử nước va chạm hỗn loạn nên lan dần ra
   (khuếch tán). Hệ số khuếch tán D tỉ lệ với T/η: nước nóng có phân tử chuyển động nhanh hơn và độ nhớt nhỏ hơn nên mực lan nhanh hơn nhiều.
   Độ nhớt của nước lấy theo công thức gần đúng η = 2,414·10⁻⁵·10^(247,8/(T − 140)) Pa·s. Ở đây bỏ qua dòng đối lưu (trong thực tế đối lưu làm mực ở cốc nóng lan còn nhanh hơn). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, N = 1400, CW = 220, CH = 260, CY = 110, XL = 70, XR = 350;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now(), t = 0, nho = false, hL = [], hR = [], vet = [];
  const TL = function () { return +$("tl").value; }, TN = function () { return +$("tn").value; };
  const eta = function (c) { const T = c + 273.15; return 2.414e-5 * Math.pow(10, 247.8 / (T - 140)); };
  const Dtd = function (c) { return (c + 273.15) / eta(c) / ((20 + 273.15) / eta(20)); }; // so với nước 20 °C
  function rnd() { return (Math.random() + Math.random() + Math.random() - 1.5) * 2; }
  function giot() { hL = []; hR = []; for (let i = 0; i < N; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 6; hL.push([Math.cos(a) * r, 20 + Math.sin(a) * r]); hR.push([Math.cos(a) * r, 20 + Math.sin(a) * r]); } t = 0; vet = []; nho = true; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function doRong(hs) { let s = 0; hs.forEach(function (p) { s += p[0] * p[0]; }); return Math.sqrt(s / hs.length); }
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (nho) { t += h; const kL = Math.sqrt(Dtd(TL()) * h) * 7, kR = Math.sqrt(Dtd(TN()) * h) * 7;
      [[hL, kL], [hR, kR]].forEach(function (q) { q[0].forEach(function (p) { p[0] += rnd() * q[1]; p[1] += rnd() * q[1] + 6 * h; // chìm nhẹ vì mực nặng hơn nước
        if (p[0] < -CW / 2 + 3) p[0] = -CW + 6 - p[0]; if (p[0] > CW / 2 - 3) p[0] = CW - 6 - p[0]; if (p[1] < 4) p[1] = 8 - p[1]; if (p[1] > CH - 4) p[1] = 2 * CH - 8 - p[1]; }); });
      if (!vet.length || t - vet[vet.length - 1][0] > 0.2) vet.push([t, doRong(hL), doRong(hR)]); }
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function coc(c, x0, nhiet, hs, nong) {
    const g = c.createLinearGradient(x0, 0, x0 + CW, 0); g.addColorStop(0, nong ? "rgba(255,200,180,.35)" : "rgba(180,220,255,.35)"); g.addColorStop(1, nong ? "rgba(255,170,150,.25)" : "rgba(150,200,255,.25)");
    c.fillStyle = g; c.fillRect(x0, CY, CW, CH);
    c.fillStyle = "rgba(91,33,182,.55)"; hs.forEach(function (p) { c.fillRect(x0 + CW / 2 + p[0] - 1.2, CY + p[1] - 1.2, 2.4, 2.4); });
    c.strokeStyle = "rgba(73,80,87,.8)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x0 - 6, CY - 30); c.lineTo(x0, CY + CH); c.lineTo(x0 + CW, CY + CH); c.lineTo(x0 + CW + 6, CY - 30); c.stroke(); c.lineWidth = 1;
    if (nong) { c.strokeStyle = "rgba(255,255,255,.5)"; for (let i = 0; i < 3; i++) { const xx = x0 + 50 + i * 60, tt = performance.now() / 600 + i; c.beginPath(); c.moveTo(xx, CY - 8); c.bezierCurveTo(xx + 10 * Math.sin(tt), CY - 25, xx - 10 * Math.sin(tt), CY - 40, xx, CY - 55); c.stroke(); } }
    c.fillStyle = "#132a4a"; c.font = "700 15px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu(nhiet, 0) + " °C", x0 + CW / 2, CY + CH + 22);
  }
  function ve() {
    const c = ctx;
    c.fillStyle = "#f1f3f5"; c.fillRect(0, 0, W, H); c.fillStyle = "#dee2e6"; c.fillRect(0, CY + CH, W, H - CY - CH);
    coc(c, XL, TL(), hL, TL() > 45); coc(c, XR, TN(), hR, TN() > 45);
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(20, 14, 300, 62, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("t = " + chu(t, 1) + " s", 32, 38); const k = chu(Math.sqrt(Dtd(TN()) / Dtd(TL())), 1); c.fillText(MP.t("Cốc phải loang rộng gấp " + k + " lần", "Right cup spreads " + k + " times wider"), 32, 62, 280);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Mực trong nước nóng, lạnh", "Ink in hot and cold water"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240); const tM = Math.max(10, Math.ceil(t / 10) * 10);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: tM, yMin: 0, yMax: 70, tenX: "t (s)", tenY: MP.t("độ loang của vết mực (px)", "spread of the ink (px)") },
      [{ diem: vet.map(function (q) { return [q[0], q[1]]; }), mau: "#1971c2", day: 2.5 }, { diem: vet.map(function (q) { return [q[0], q[2]]; }), mau: "#e8590c", day: 2.5 }]);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [["#1971c2", MP.t("cốc trái", "left cup") + " " + chu(TL(), 0) + " °C"], ["#e8590c", MP.t("cốc phải", "right cup") + " " + chu(TN(), 0) + " °C"]].forEach(function (d, i) { c.fillStyle = d[0]; c.fillRect(420, 150 + i * 16, 14, 3); c.fillText(d[1], 440, 155 + i * 16); });
  }
  function capNhat() {
    $("tl-ra").textContent = chu(TL(), 0) + " °C"; $("tn-ra").textContent = chu(TN(), 0) + " °C";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Độ nhớt cốc trái", "Viscosity, left"), chu(eta(TL()) * 1000, 2) + " mPa·s") + o(hai("Độ nhớt cốc phải", "Viscosity, right"), chu(eta(TN()) * 1000, 2) + " mPa·s") + o(hai("Khuếch tán nhanh gấp", "Diffusion faster by"), "×" + chu(Dtd(TN()) / Dtd(TL()), 1));
    $("kq").innerHTML = !nho ? hai("Bấm Nhỏ mực để nhỏ cùng lúc một giọt mực vào mỗi cốc.", "Press Add ink to drop ink into both cups at the same moment.")
      : hai("Các phân tử nước chuyển động hỗn loạn không ngừng, va vào các hạt mực làm mực lan ra. Nhiệt độ càng cao, phân tử chuyển động càng nhanh nên mực ở cốc nóng lan nhanh hơn.", "Water molecules move about randomly all the time and knock the ink particles, so the ink spreads. The hotter the water, the faster the molecules move, so the ink in the hot cup spreads faster.");
  }
  $("nho").addEventListener("click", giot);
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  requestAnimationFrame(lap);
})();
