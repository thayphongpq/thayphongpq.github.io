/* Úp cốc lên ngọn nến trong đĩa nước – nước dâng vào cốc (Vật lí 12, Bài 10, 11: định luật Charles, phương trình trạng thái). Tự viết cho Góc Lý - Tin.
   Cốc 300 mL úp xuống khi không khí trong cốc đã nóng lên vì ngọn nến. Nến cháy thêm khoảng 4 s rồi tắt (oxi còn khoảng 16 %).
   Đốt parafin: 38 phân tử O2 cho 25 phân tử CO2 (hơi nước ngưng tụ), nên số mol khí chỉ giảm khoảng 1,7 %.
   Phần lớn nước dâng là do khí trong cốc nguội từ nhiệt độ lúc úp về 30 °C (áp suất gần như không đổi: V/T = hằng số). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, V0 = 300, TP = 303, DN = 0.017, S = 38.5; // S: tiết diện cốc (cm²)
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240);
  let pha = 0, tg = 0, truoc = 0, T = TP, mol = 1, diem = [], chay = false;
  const Tu = function () { return +$("nhiet").value + 273; };
  const V = function () { return pha === 0 ? V0 : V0 * mol * T / Tu(); }; // mL, p không đổi
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.03, (t - truoc) / 1000); truoc = t; tg += h;
    if (tg < 4) { mol = 1 - DN * tg / 4; T = Tu() + 8 * Math.sin(Math.PI * tg / 4); } // nến còn cháy, khí hơi nóng thêm
    else { mol = 1 - DN; T = TP + (T - TP) * Math.exp(-h / 3); }
    if (!diem.length || tg - diem[diem.length - 1][0] >= 0.1) diem.push([tg, V()]);
    if (tg > 20) chay = false;
    ve(); veDo(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e6e9f2"); g.addColorStop(1, "#b9c3d6"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(24, 22, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 109, 64);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const cx = 260, day = H - 40, px = 18; // 1 cm = 18 px
    // đĩa nước
    const dV = V0 - V(), hNuoc = Math.max(0, dV / S) * px; // chiều cao nước dâng trong cốc (px)
    c.fillStyle = "#dee2e6"; c.beginPath(); c.ellipse(cx, day - 6, 170, 16, 0, 0, 7); c.fill(); c.strokeStyle = "#adb5bd"; c.stroke();
    const mat = day - 20 + Math.min(4, dV / 300 * 4); // mặt nước trong đĩa hạ nhẹ
    c.fillStyle = "rgba(90,165,230,.5)"; c.beginPath(); c.moveTo(cx - 160, mat); c.lineTo(cx + 160, mat); c.lineTo(cx + 150, day - 6); c.lineTo(cx - 150, day - 6); c.fill();
    // nến
    const nx = cx, nTop = day - 20 - 4.5 * px;
    c.fillStyle = "#fff8e7"; c.fillRect(nx - 10, nTop, 20, 4.5 * px); c.strokeStyle = "#e9d8a6"; c.strokeRect(nx - 10, nTop, 20, 4.5 * px);
    c.strokeStyle = "#343a40"; c.beginPath(); c.moveTo(nx, nTop); c.lineTo(nx, nTop - 6); c.stroke();
    const conChay = pha === 0 || tg < 4, lua = pha === 0 ? 1 : Math.max(0, 1 - tg / 4);
    if (conChay && lua > 0.02) { const fl = 1 + 0.08 * Math.sin(performance.now() / 70);
      const gf = c.createRadialGradient(nx, nTop - 14, 2, nx, nTop - 14, 16 * lua * fl); gf.addColorStop(0, "#fff3bf"); gf.addColorStop(0.5, "#ffa94d"); gf.addColorStop(1, "rgba(255,120,0,0)");
      c.fillStyle = gf; c.beginPath(); c.ellipse(nx, nTop - 14 * lua, 7 * lua * fl, 16 * lua * fl, 0, 0, 7); c.fill(); }
    else if (pha >= 1) { c.strokeStyle = "rgba(120,120,120,.5)"; c.lineWidth = 2; const ph = performance.now() / 500; c.beginPath(); c.moveTo(nx, nTop - 6); c.bezierCurveTo(nx + 8 * Math.sin(ph), nTop - 30, nx - 8 * Math.sin(ph), nTop - 50, nx + 4, nTop - 70); c.stroke(); c.lineWidth = 1; }
    // cốc thuỷ tinh úp (cao 8 cm, bán kính 3,5 cm vẽ rộng hơn cho dễ nhìn)
    const rc = 3.5 * px, hc = V0 / S * px; // cốc 300 mL: cao 7,8 cm
    let yMieng = pha === 0 ? day - 20 - 7 * px - hc : day - 18;
    if (pha === 1 && tg < 0.4) yMieng = day - 18 - (1 - tg / 0.4) * (7 * px + hc - 2);
    if (pha >= 1 && hNuoc > 0) { c.fillStyle = "rgba(90,165,230,.55)"; c.fillRect(cx - rc + 3, mat - hNuoc, 2 * rc - 6, hNuoc + (yMieng - mat)); }
    c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(cx - rc, yMieng - hc, 2 * rc, hc);
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - rc, yMieng); c.lineTo(cx - rc, yMieng - hc); c.lineTo(cx + rc, yMieng - hc); c.lineTo(cx + rc, yMieng); c.stroke(); c.lineWidth = 1;
    // vạch mực nước dâng
    if (pha >= 1 && hNuoc > 2) { c.strokeStyle = "#1971c2"; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(cx + rc + 6, mat - hNuoc); c.lineTo(cx + rc + 60, mat - hNuoc); c.moveTo(cx + rc + 6, mat); c.lineTo(cx + rc + 60, mat); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#1971c2"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("Δh = " + chu(dV / S, 2) + " cm", cx + rc + 64, mat - hNuoc / 2 + 4); }
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(448, 56, 180, 100, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [MP.t("Khí trong cốc", "Air in glass") + ": " + chu(pha === 0 ? Tu() - 273 : T - 273, 0) + " °C", "V = " + chu(V(), 0) + " mL", MP.t("Số mol khí", "Moles of gas") + ": " + chu(mol * 100, 1) + " %", MP.t("Nến", "Candle") + ": " + (conChay && lua > 0.02 ? MP.t("đang cháy", "burning") : MP.t("đã tắt", "out"))].forEach(function (d, i) { c.fillText(d, 458, 78 + i * 22, 162); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Úp cốc lên ngọn nến", "A glass over a candle"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 176, 180, 58, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1; c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif";
    c.fillText("pV = nRT", W - 106, 200); c.fillText("p ≈ pₐ ⇒ V ~ n·T", W - 106, 224);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: 20, yMin: 200, yMax: 320, tenX: "t (s)", tenY: "V (mL)", soLeX: 0 },
      [{ diem: [[0, V0 * (1 - DN)], [20, V0 * (1 - DN)]], mau: "#e8590c", day: 1.5, net: [5, 4] }, { diem: diem, mau: "#1971c2", day: 2.5 }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Cam: thể tích khí nếu chỉ tính phần oxi bị đốt. Xanh: thể tích khí thật trong cốc.", "Orange: gas volume if only the burnt oxygen counted. Blue: the real gas volume in the glass."), 64, 230, 560);
  }
  function capNhat() {
    $("nhiet-ra").textContent = chu(Tu() - 273, 0) + " °C";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const doOxi = pha === 0 ? 0 : V0 * (1 - mol) * T / Tu(), tong = V0 - V(), doNguoi = Math.max(0, tong - doOxi);
    $("so-lieu").innerHTML = o(hai("Nước dâng vào cốc", "Water drawn into the glass"), chu(Math.max(0, tong), 0) + " mL") + o(hai("Phần do oxi bị đốt", "Part due to burnt oxygen"), chu(doOxi, 0) + " mL") + o(hai("Phần do khí nguội đi", "Part due to the gas cooling"), chu(doNguoi, 0) + " mL");
    let t;
    if (pha === 0) t = hai("Ngọn nến làm không khí ngay trên nó nóng lên. Chọn nhiệt độ khí trong cốc lúc vừa úp rồi bấm Úp cốc.", "The flame warms the air just above it. Choose the air temperature in the glass at the moment it is put down, then press Put the glass over.");
    else if (tg < 4) t = hai("Nến còn cháy nhờ oxi trong cốc. Khí trong cốc còn nóng nên nước chưa dâng nhiều, có khi còn sủi vài bọt khí ra ngoài.", "The candle keeps burning on the oxygen in the glass. The air is still hot, so little water comes in; a few bubbles may even escape.");
    else t = hai("Nến tắt, khí trong cốc nguội dần về 30 °C. Áp suất gần như không đổi nên thể tích khí giảm theo V/T = hằng số, nước bị không khí bên ngoài đẩy dâng vào cốc. Phần do oxi bị đốt chỉ khoảng " + chu(V0 * DN, 0) + " mL.", "The candle goes out and the air cools towards 30 °C. The pressure stays almost the same, so the gas volume shrinks as V/T = constant and the outside air pushes water up into the glass. The burnt oxygen accounts for only about " + chu(V0 * DN, 0) + " mL.");
    $("kq").innerHTML = t;
  }
  function lai() { pha = 0; tg = 0; T = Tu(); mol = 1; diem = []; chay = false; capNhat(); ve(); veDo(); }
  $("nhiet").addEventListener("input", function () { if (pha === 0) { T = Tu(); } capNhat(); ve(); });
  $("chay").addEventListener("click", function () { lai(); pha = 1; T = Tu(); chay = true; truoc = performance.now(); requestAnimationFrame(lap); });
  $("lai").addEventListener("click", lai);
  (function lua() { if (pha === 0 || (chay && tg < 4)) ve(); requestAnimationFrame(lua); })();
  MP.khiDoiNgu(function () { capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); ve(); veDo(); });
  lai();
})();
