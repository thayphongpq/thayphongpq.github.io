/* Lon nhôm bẹp khi úp vào nước lạnh – hơi nước ngưng tụ làm áp suất trong lon giảm (Vật lí 12, Bài 6 và Bài 9). Tự viết cho Góc Lý - Tin.
   Lon 350 mL có ít nước đun sôi: trong lon gần như chỉ còn hơi nước ở 100 °C, áp suất bằng áp suất khí quyển.
   Úp miệng lon xuống chậu nước: thành lon lạnh nhanh, hơi ngưng tụ nên áp suất trong lon bằng áp suất hơi bão hoà ở nhiệt độ thành lon
   (công thức Tetens), cộng chút không khí còn sót. Chênh lệch áp suất vượt khoảng 40 kPa thì thành lon bị bẹp.
   Lon khô chỉ có không khí nóng: áp suất giảm theo p/T = hằng số nên chênh lệch nhỏ, lon không bẹp. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, PA = 101.3, NGUONG = 40, R = 0.033, CAO = 0.12;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240);
  let pha = 0, tg = 0, truoc = 0, T = 100, bep = 0, nuocVao = 0, diem = [], chay = false, pMin = PA;
  const Tw = function () { return +$("nuoc").value; };
  const hoi = function () { return $("che-do").value === "hoi"; };
  const pBH = function (t) { return 0.61078 * Math.exp(17.27 * t / (t + 237.3)); };
  function pTrong() {
    if (hoi()) return Math.min(PA, pBH(T) + 3 * (T + 273) / 373);
    return PA * (T + 273) / 373;
  }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.03, (t - truoc) / 1000); truoc = t; tg += h;
    if (pha === 1) { // lật lon và đưa xuống chậu trong 0,5 s
      if (tg >= 0.5) { pha = 2; tg = 0; diem = [[0, pTrong()]]; }
    } else if (pha === 2) {
      const tau = hoi() ? 0.25 : 1.2;
      T = Tw() + (T - Tw()) * Math.exp(-h / tau);
      const dp = PA - pTrong(); pMin = Math.min(pMin, pTrong());
      if (dp > NGUONG) bep = Math.min(1, bep + h / 0.12);
      if (bep > 0) nuocVao = Math.min(0.35, nuocVao + h * 0.5);
      if (diem.length === 0 || tg - diem[diem.length - 1][0] >= 0.05) diem.push([tg, pTrong()]);
      if (tg > 3) { chay = false; pha = 3; }
    }
    ve(); veDo(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function veLon(c, x, y, lat, hs) { // x,y: tâm đáy (khi thẳng) ; lat: góc xoay; hs: hệ số bẹp 0..1
    c.save(); c.translate(x, y); c.rotate(lat);
    const w = 58, hLon = 128, r = w / 2;
    // thân lon: bẹp thì co ngang và có nếp gấp
    c.beginPath();
    const n = 14;
    for (let i = 0; i <= n; i++) { const yy = -i / n * hLon, lom = hs * (14 + 8 * Math.sin(i * 1.9)) * Math.sin(Math.PI * i / n); c.lineTo(r - lom, yy); }
    for (let i = n; i >= 0; i--) { const yy = -i / n * hLon, lom = hs * (12 + 9 * Math.cos(i * 2.3)) * Math.sin(Math.PI * i / n); c.lineTo(-r + lom, yy); }
    c.closePath();
    const g = c.createLinearGradient(-r, 0, r, 0); g.addColorStop(0, "#8a99a8"); g.addColorStop(0.35, "#eef3f7"); g.addColorStop(0.6, "#b9c5d0"); g.addColorStop(1, "#6d7b89");
    c.fillStyle = g; c.fill(); c.strokeStyle = "#4a5866"; c.lineWidth = 1.5; c.stroke();
    // nhãn lon
    c.save(); c.clip(); c.fillStyle = hs > 0 ? "rgba(201,42,42,.75)" : "rgba(201,42,42,.9)"; c.fillRect(-r, -hLon * 0.7, w, hLon * 0.36);
    c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("LÝ TIN", 0, -hLon * 0.49); c.restore();
    if (hs > 0) { c.strokeStyle = "rgba(40,50,60,.5)"; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(-r + 10 * hs, -i * hLon / 5); c.quadraticCurveTo(0, -i * hLon / 5 + 10 * hs * (i % 2 ? 1 : -1), r - 10 * hs, -i * hLon / 5); c.stroke(); } }
    // nắp lon có lỗ (ở phía đỉnh)
    c.fillStyle = "#a3b0bd"; c.beginPath(); c.ellipse(0, -hLon, r - 3, 6, 0, 0, 7); c.fill(); c.strokeStyle = "#4a5866"; c.stroke();
    c.fillStyle = "#1c2630"; c.beginPath(); c.ellipse(6, -hLon, 8, 3, 0, 0, 7); c.fill();
    c.fillStyle = "#c3ccd5"; c.beginPath(); c.ellipse(0, 0, r - 2, 5, 0, 0, 7); c.fill(); c.stroke();
    c.restore();
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#dfe9f3"); g.addColorStop(1, "#b3c7da"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(24, 22, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 109, 64);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const day = H - 40;
    // bếp điện bên trái
    const bx = 130;
    c.fillStyle = "#2b2f36"; c.beginPath(); c.roundRect(bx - 70, day - 40, 140, 40, 6); c.fill();
    c.fillStyle = pha === 0 ? "#f76707" : "#495057"; c.beginPath(); c.ellipse(bx, day - 42, 52, 8, 0, 0, 7); c.fill();
    c.fillStyle = "#adb5bd"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Bếp điện", "Hot plate"), bx, day - 14);
    // chậu nước bên phải
    const cx = 420, lanh = Tw() < 25;
    c.fillStyle = lanh ? "rgba(110,180,235,.5)" : "rgba(150,195,230,.35)"; c.fillRect(cx - 140, day - 120, 280, 118);
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 142, day - 160); c.lineTo(cx - 142, day); c.lineTo(cx + 142, day); c.lineTo(cx + 142, day - 160); c.stroke(); c.lineWidth = 1;
    if (Tw() <= 5) { c.fillStyle = "rgba(255,255,255,.8)"; [[-110, 112], [95, 108], [60, 114], [-70, 110]].forEach(function (p) { c.beginPath(); c.roundRect(cx + p[0] - 13, day - p[1] - 10, 26, 20, 4); c.fill(); }); }
    // lon
    let x, y, goc;
    if (pha === 0) { x = bx; y = day - 48; goc = 0; }
    else if (pha === 1) { const k = Math.min(1, tg / 0.5); x = bx + (cx - bx) * k; y = day - 48 + (-180) * k - 90 * Math.sin(Math.PI * k); goc = Math.PI * k; }
    else { x = cx; y = day - 228; goc = Math.PI; } // úp ngược: miệng lon ngập 20 px dưới mặt nước
    if (pha === 0 && hoi()) { // hơi nước bốc lên
      c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const ph = performance.now() / 400 + i * 2, x0 = bx + 6 + (i - 1) * 8; c.beginPath(); c.moveTo(x0, day - 180); c.bezierCurveTo(x0 + 8 * Math.sin(ph), day - 200, x0 - 8 * Math.sin(ph), day - 215, x0 + 3, day - 235); c.stroke(); }
      c.lineWidth = 1;
    }
    veLon(c, x, y, goc, bep);
    // nước tràn vào lon sau khi bẹp
    if (pha >= 2 && nuocVao > 0) { c.fillStyle = "rgba(110,180,235,.6)"; c.fillRect(x - 24 + 12 * bep, y + 128 - 128 * nuocVao, 48 - 24 * bep, 128 * nuocVao - 4); }
    // kẹp gắp
    if (pha >= 1) { c.strokeStyle = "#343a40"; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 30, y + 40); c.lineTo(x - 70, y - 40); c.moveTo(x + 30, y + 40); c.lineTo(x - 50, y - 45); c.stroke(); c.lineWidth = 1; }
    // mũi tên áp suất khí quyển nén vào thành lon
    if (pha >= 2) {
      const dp = Math.max(0, PA - pTrong()), dai = Math.min(46, dp * 0.5);
      if (dai > 4) { c.strokeStyle = "#1971c2"; c.fillStyle = "#1971c2"; c.lineWidth = 2.5;
        [[-1, 30], [-1, 80], [1, 30], [1, 80]].forEach(function (a) { const xs = x + a[0] * (34 + dai), xe = x + a[0] * 34, yy = y + a[1];
          c.beginPath(); c.moveTo(xs, yy); c.lineTo(xe, yy); c.stroke(); c.beginPath(); c.moveTo(xe, yy); c.lineTo(xe + a[0] * 8, yy - 5); c.lineTo(xe + a[0] * 8, yy + 5); c.fill(); });
        c.lineWidth = 1; }
    }
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(448, 56, 180, 100, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [MP.t("Trong lon", "Inside") + ": " + chu(T, 0) + " °C", "p " + MP.t("trong", "in") + " = " + chu(pTrong(), 1) + " kPa", "p " + MP.t("ngoài", "out") + " = " + chu(PA, 1) + " kPa", "Δp = " + chu(PA - pTrong(), 1) + " kPa"].forEach(function (d, i) { c.fillText(d, 458, 78 + i * 22, 162); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Lon nhôm bẹp trong nước lạnh", "Crushing a can in cold water"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    if (bep >= 1) { c.fillStyle = "#c92a2a"; c.font = "900 26px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.ngu() === "en" ? "CRUNCH!" : "BỤP!", x - 130, y + 60); }
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: 3, yMin: 0, yMax: 110, tenX: "t (s)", tenY: "p (kPa)", soLeX: 1 },
      [{ diem: [[0, PA], [3, PA]], mau: "#1971c2", day: 1.5, net: [6, 4] }, { diem: [[0, PA - NGUONG], [3, PA - NGUONG]], mau: "#e8590c", day: 1.2, net: [3, 4] }, { diem: diem, mau: "#c92a2a", day: 2.5 }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Xanh: áp suất khí quyển. Cam: dưới mức này thì thành lon bị bẹp. Đỏ: áp suất trong lon.", "Blue: air pressure outside. Orange: below this line the can is crushed. Red: pressure inside the can."), 64, 230, 560);
  }
  function capNhat() {
    $("nuoc-ra").textContent = chu(Tw(), 0) + " °C";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const dp = Math.max(0, PA - pTrong()), S = 2 * Math.PI * R * CAO;
    $("so-lieu").innerHTML = o(hai("Áp suất trong lon", "Pressure inside"), chu(pTrong(), 1) + " kPa") + o(hai("Chênh lệch áp suất", "Pressure difference"), chu(dp, 1) + " kPa") +
      o(hai("Lực ép lên thành lon", "Force on the can wall"), chu(dp * 1000 * S, 0) + " N");
    let t;
    if (pha === 0) t = hoi() ? hai("Lon có một ít nước đang sôi: hơi nước đẩy gần hết không khí ra ngoài, áp suất trong lon bằng áp suất khí quyển. Bấm Úp lon vào chậu.", "A little water boils in the can: the steam pushes almost all the air out, so the pressure inside equals the air pressure outside. Press Turn the can over.")
      : hai("Lon khô chỉ chứa không khí nóng 100 °C. Bấm Úp lon vào chậu để so với lon có hơi nước.", "A dry can holds only hot air at 100 °C. Press Turn the can over to compare with the can full of steam.");
    else if (pha === 1) t = hai("Lật nhanh lon, úp miệng lon xuống nước để nước bịt kín miệng lon.", "Turn the can over quickly so that the water seals its mouth.");
    else if (bep > 0) t = hai("Hơi nước gặp thành lon lạnh thì ngưng tụ thành vài giọt nước, áp suất trong lon tụt xuống chỉ còn vài kPa. Không khí bên ngoài ép bẹp lon trong chưa tới một giây.", "The steam touches the cold wall and condenses into a few drops, so the pressure inside drops to only a few kPa. The air outside crushes the can in less than a second.");
    else if (!hoi()) t = hai("Không khí nguội đi nên áp suất giảm theo p/T = hằng số, chỉ còn khoảng " + chu(pMin, 0) + " kPa. Chênh lệch quá nhỏ nên lon không bẹp.", "The air cools, so its pressure falls as p/T = constant, only to about " + chu(pMin, 0) + " kPa. The difference is too small to crush the can.");
    else t = hai("Nước trong chậu còn nóng nên hơi ngưng tụ ít, áp suất trong lon chưa giảm đủ để làm bẹp lon. Thử nước lạnh hơn.", "The water is still warm, so little steam condenses and the pressure inside does not fall enough. Try colder water.");
    $("kq").innerHTML = t;
  }
  function lai() { pha = 0; tg = 0; T = 100; bep = 0; nuocVao = 0; diem = []; chay = false; pMin = PA; capNhat(); ve(); veDo(); }
  $("nuoc").addEventListener("input", function () { capNhat(); ve(); });
  $("che-do").addEventListener("change", lai);
  $("chay").addEventListener("click", function () { if (pha !== 0) lai(); pha = 1; tg = 0; chay = true; truoc = performance.now(); requestAnimationFrame(lap); });
  $("lai").addEventListener("click", lai);
  (function hoiNuoc() { if (pha === 0) ve(); requestAnimationFrame(hoiNuoc); })();
  MP.khiDoiNgu(function () { MP.dichLuaChon(); capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); ve(); veDo(); });
  MP.dichLuaChon(); capNhat(); ve(); veDo();
})();
