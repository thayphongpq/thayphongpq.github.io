/* Nước sôi ở nhiệt độ thường trong xi lanh bịt kín (Vật lí 12, Bài 6: nhiệt hoá hơi riêng – sự sôi). Tự viết cho Góc Lý - Tin.
   Xi lanh 20 mL chứa 5 mL nước, không có không khí, đầu bịt kín. Khi kéo pittông, phía trên nước chỉ có hơi nước nên áp suất bên trong bằng
   áp suất hơi bão hoà p_bh(T) (công thức Tetens). Nước sôi khi áp suất trên mặt nước giảm xuống bằng p_bh(T): nhiệt độ sôi giảm khi áp suất giảm.
   Lực cần giữ pittông F = (p0 − p_bh)·S, S = 2 cm². Pittông đang đi ra thì nước hoá hơi mạnh (sôi sùng sục); giữ yên thì hết sôi. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, P0 = 101.3, S = 2e-4, ML = 13, X = 150, BW = 64, YD = 372, NUOC = 5;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let vKhi = 0, vTruoc = 0, soi = 0, bot = [], tha = false;
  const pBH = function (t) { return 0.61078 * Math.exp(17.27 * t / (t + 237.3)); };
  const T = function () { return +$("t").value; };
  const muc = function () { return +$("keo").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    const dich = tha ? 0 : muc(); vKhi += (dich - vKhi) * Math.min(1, h * (tha ? 10 : 4));
    if (tha && vKhi < 0.02) { tha = false; vKhi = 0; }
    const toc = (vKhi - vTruoc) / Math.max(h, 1e-3); vTruoc = vKhi;
    soi += ((toc > 0.05 ? Math.min(1, toc / 3) : 0) + (T() >= 99.5 ? 0.35 : 0) - soi) * Math.min(1, h * 6);
    const n = Math.floor(soi * 60 * h * 10 + Math.random()); // sinh bọt
    for (let i = 0; i < n; i++) bot.push({ x: X + 6 + Math.random() * (BW - 12), y: YD - 4 - Math.random() * 6, r: 1.5 + Math.random() * 2.5, v: 30 + Math.random() * 50 });
    const mat = YD - NUOC * ML;
    bot = bot.filter(function (b) { b.y -= b.v * h; b.r += h * 3; b.x += Math.sin(b.y / 6) * 0.3; return b.y > mat + 2; });
    if (toc < -0.05) bot.length = 0;
    ve(mat); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  const pTrong = function () { return vKhi > 0.01 ? Math.min(P0, pBH(T())) : null; };
  function ve(mat) {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#edf1f7"); g.addColorStop(1, "#c3ccd9"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#5b4330"; c.fillRect(0, YD + 30, W, H - YD - 30);
    // thân xi lanh
    const yP = mat - vKhi * ML; // mặt dưới pittông
    c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(X, YD - 20 * ML - 6, BW, 20 * ML + 6);
    // nước
    const gn = c.createLinearGradient(0, mat, 0, YD); gn.addColorStop(0, "rgba(116,192,252,.8)"); gn.addColorStop(1, "rgba(25,113,194,.85)");
    c.fillStyle = gn; c.fillRect(X + 2, mat, BW - 4, YD - mat);
    const sg = soi * 2 * Math.sin(performance.now() / 40); c.fillStyle = "rgba(116,192,252,.9)"; c.beginPath(); c.moveTo(X + 2, mat); for (let x = 0; x <= BW - 4; x += 4) c.lineTo(X + 2 + x, mat + Math.sin(x / 5 + performance.now() / 60) * sg); c.lineTo(X + BW - 2, mat + 4); c.lineTo(X + 2, mat + 4); c.fill();
    // hơi nước
    if (vKhi > 0.01) { c.fillStyle = "rgba(230,240,250,.7)"; c.fillRect(X + 2, yP, BW - 4, mat - yP);
      c.fillStyle = "rgba(120,140,170,.6)"; for (let i = 0; i < Math.min(40, vKhi * 4); i++) { const sx = (i * 37) % (BW - 10), sy = (i * 53) % Math.max(4, mat - yP - 4); c.beginPath(); c.arc(X + 5 + sx + Math.sin(performance.now() / 300 + i) * 3, yP + 2 + sy, 1.6, 0, 7); c.fill(); } }
    // bọt
    c.strokeStyle = "rgba(255,255,255,.95)"; c.fillStyle = "rgba(255,255,255,.35)"; bot.forEach(function (b) { c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); c.stroke(); });
    // vạch chia
    c.strokeStyle = "#343a40"; c.fillStyle = "#343a40"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let m = 0; m <= 20; m++) { const y = YD - m * ML; c.beginPath(); c.moveTo(X + BW - (m % 5 ? 8 : 16), y); c.lineTo(X + BW, y); c.stroke(); if (m % 5 === 0) c.fillText(m + " mL", X + BW + 6, y + 3); }
    c.strokeStyle = "#6c757d"; c.lineWidth = 2; c.strokeRect(X, YD - 20 * ML - 6, BW, 20 * ML + 6); c.lineWidth = 1;
    // đầu bịt
    c.fillStyle = "#c92a2a"; c.beginPath(); c.roundRect(X + BW / 2 - 12, YD, 24, 22, 4); c.fill(); c.fillStyle = "#fff"; c.font = "700 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("bịt", "cap"), X + BW / 2, YD + 15);
    // pittông và cán
    c.fillStyle = "#212529"; c.fillRect(X + 2, yP - 12, BW - 4, 12); c.fillStyle = "#adb5bd"; c.fillRect(X + BW / 2 - 5, yP - 12 - 80, 10, 80);
    c.fillStyle = "#868e96"; c.beginPath(); c.roundRect(X + BW / 2 - 34, yP - 104, 68, 12, 4); c.fill();
    // tay kéo và lực
    const p = pTrong(), F = p === null ? 0 : (P0 - p) * 1000 * S;
    if (F > 0.05) { const xF = X + BW + 78, y1 = yP - 10, dai = Math.min(y1 - 24, 10 + F * 3.5); c.strokeStyle = c.fillStyle = "#c92a2a"; c.lineWidth = 4; c.beginPath(); c.moveTo(xF, y1); c.lineTo(xF, y1 - dai); c.stroke();
      c.beginPath(); c.moveTo(xF, y1 - dai - 12); c.lineTo(xF - 8, y1 - dai + 2); c.lineTo(xF + 8, y1 - dai + 2); c.fill(); c.lineWidth = 1;
      c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("F = " + chu(F, 1) + " N", xF + 12, y1 - dai / 2); }
    // nhiệt kế nhỏ
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(X - 56, 190, 16, 170, 8); c.fill(); c.strokeStyle = "#868e96"; c.stroke();
    c.fillStyle = "#e03131"; const hn = 150 * T() / 100; c.fillRect(X - 52, 350 - hn, 8, hn); c.beginPath(); c.arc(X - 48, 356, 10, 0, 7); c.fill();
    c.fillStyle = "#212529"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu(T(), 0) + " °C", X - 48, 182);
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.94)"; c.beginPath(); c.roundRect(392, 60, 232, 122, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [MP.t("Áp suất ngoài", "Outside pressure") + ": p₀ = 101,3 kPa", MP.t("Áp suất trong", "Inside pressure") + ": " + (p === null ? MP.t("nước chưa tách khỏi pittông", "no gap yet") : chu(p, 1) + " kPa"),
      MP.t("Nhiệt độ sôi ở p đó", "Boiling point at that p") + ": " + (p === null ? "—" : chu(T(), 0) + " °C"), MP.t("Lực giữ pittông", "Force to hold the plunger") + ": " + chu(F, 1) + " N"].forEach(function (d, i) { c.fillText(d.replace("101,3", chu(101.3, 1)), 402, 86 + i * 25, 214); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Sôi khi áp suất giảm", "Boiling at low pressure"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    if (soi > 0.25) { c.fillStyle = "#c92a2a"; c.font = "800 22px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("SÔI!", "BOILING!"), 508, 230); }
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const d = []; for (let t = 0; t <= 110; t += 2) d.push([t, pBH(t)]);
    const p = pTrong();
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: 110, yMin: 0, yMax: 120, tenX: MP.t("nhiệt độ sôi (°C)", "boiling point (°C)"), tenY: "p (kPa)" },
      [{ diem: d, mau: "#1971c2", day: 2.5 }, { diem: [[0, P0], [110, P0]], mau: "#868e96", day: 1.5, net: [6, 5] }, { diem: [[T(), p === null ? P0 : p]], mau: "#e8590c", kieu: "diem" }]);
  }
  function capNhat() {
    $("t-ra").textContent = chu(T(), 0) + " °C"; $("keo-ra").textContent = chu(muc(), 0) + " mL";
    const p = pTrong(), F = p === null ? 0 : (P0 - p) * 1000 * S;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Áp suất hơi bão hoà", "Saturated vapour pressure"), chu(pBH(T()), 1) + " kPa") + o(hai("Lực giữ pittông", "Force to hold"), chu(F, 1) + " N") + o(hai("Nhiệt độ sôi", "Boiling point"), chu(T(), 0) + " °C");
    $("kq").innerHTML = soi > 0.25 ? hai("Khi kéo pittông, áp suất trên mặt nước giảm xuống bằng áp suất hơi bão hoà " + chu(pBH(T()), 1) + " kPa nên nước sôi ngay ở " + chu(T(), 0) + " °C. Giữ yên pittông thì hơi đã đủ, nước thôi sôi.", "Pulling the plunger lowers the pressure above the water to the saturated vapour pressure, " + chu(pBH(T()), 1) + " kPa, so the water boils at just " + chu(T(), 0) + " °C. Hold the plunger still and the water stops boiling.")
      : vKhi > 0.01 ? hai("Phía trên nước chỉ có hơi nước bão hoà. Kéo thêm để thấy nước sôi lại, hoặc bấm Thả tay: hơi ngưng tụ, pittông bị không khí bên ngoài đẩy về.", "Only saturated water vapour is above the water. Pull further to see it boil again, or press Let go: the vapour condenses and outside air pushes the plunger back.")
      : hai("Kéo pittông lên. Nước không giãn ra được nên phải có hơi nước tách ra: nước sôi dù chỉ âm ấm.", "Pull the plunger up. Water cannot stretch, so vapour has to form: the water boils even though it is only warm.");
  }
  $("tha").addEventListener("click", function () { tha = true; $("keo").value = 0; });
  $("keo").addEventListener("input", function () { tha = false; });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  requestAnimationFrame(lap);
})();
