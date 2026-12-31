/* Nạp tụ điện bằng pin rồi cho tụ phóng điện qua đèn LED (Vật lí 11, Bài 21). Tự viết cho Góc Lý - Tin.
   Nạp: u = E(1 − e^(−t/RC)); phóng: u = U0·e^(−t/RC). LED đỏ sáng khi hiệu điện thế trên nó lớn hơn khoảng 1,8 V.
   Năng lượng tụ W = ½CU², điện tích Q = CU. Điện trở nạp lấy 100 Ω. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, E = 9, RN = 100, VF = 1.8;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), u = 0, khoa = 0, tg = 0, truoc = performance.now(), ghi = [[0, 0]];
  const C = function () { return +$("c").value * 1e-6; }, R = function () { return +$("r").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    if (khoa === 1) { u = E + (u - E) * Math.exp(-h / (RN * C())); tg += h; }
    else if (khoa === 2) { const ud = Math.max(0, u - VF); u = u - (ud / R()) * h / C(); if (u < VF) u = Math.max(0, u - u * h / (50 * R() * C())); tg += h; }
    if (khoa && Math.floor(tg / 0.1) >= ghi.length) ghi.push([tg, u]);
    if (khoa && tg > 30) ghi = ghi.slice(-300);
    ve(); if (khoa) { capNhat(); if (ghi.length % 3 === 0) veDo(); }
    requestAnimationFrame(lap);
  }
  function day(c, pts, mau) { c.strokeStyle = mau; c.lineWidth = 3; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.lineWidth = 1; }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(440, 300, 170, 60, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 19px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 525, 337);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 30, W, 30);
    // dây: pin (trái) – khoá đảo (giữa trên) – tụ (giữa) – LED (phải)
    day(c, [[90, 230], [90, 120], [250, 120]], "#c92a2a"); day(c, [[90, 290], [90, 360], [480, 360], [480, 290]], "#212529");
    day(c, [[320, 160], [320, 200]], "#c92a2a"); day(c, [[320, 300], [320, 360]], "#212529"); day(c, [[390, 120], [480, 120], [480, 200]], "#c92a2a");
    // pin 9 V
    MP.bong(c, .5); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(60, 230, 60, 60, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fab005"; c.fillRect(60, 230, 60, 10); c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText("9 V", 90, 272);
    // khoá đảo chiều
    c.fillStyle = "#495057"; [250, 320, 390].forEach(function (x) { c.beginPath(); c.arc(x, 120, 6, 0, 7); c.fill(); });
    const dau = khoa === 1 ? 250 : khoa === 2 ? 390 : 320; c.strokeStyle = "#212529"; c.lineWidth = 5; c.beginPath(); c.moveTo(320, 160); c.lineTo(dau === 320 ? 320 : dau + (dau < 320 ? 6 : -6), dau === 320 ? 95 : 124); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#132a4a"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("nạp", "charge"), 250, 102); c.fillText(MP.t("phóng", "discharge"), 390, 102);
    // tụ điện hoá
    MP.bong(c, .6); c.fillStyle = "#1c4e80"; c.beginPath(); c.roundRect(290, 200, 60, 100, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(296, 206, 10, 88); c.fillStyle = "#adb5bd"; c.fillRect(290, 200, 60, 10);
    c.fillStyle = "#fff"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.fillText(chu(+$("c").value, 0) + " μF", 320, 258);
    // mức điện tích
    const muc = u / E; c.fillStyle = "#8ce99a"; c.fillRect(356, 300 - 100 * muc, 8, 100 * muc); c.strokeStyle = "#495057"; c.strokeRect(356, 200, 8, 100);
    // LED + điện trở
    c.fillStyle = "#f1f3f5"; c.fillRect(470, 200, 20, 40); c.fillStyle = "#c92a2a"; [204, 214, 224].forEach(function (y) { c.fillRect(470, y, 20, 3); });
    const sang = khoa === 2 ? Math.max(0, Math.min(1, (u - VF) / 4)) : 0;
    if (sang > 0.01) { const gl = c.createRadialGradient(480, 268, 2, 480, 268, 70); gl.addColorStop(0, "rgba(255,60,60," + 0.9 * sang + ")"); gl.addColorStop(1, "rgba(255,60,60,0)"); c.fillStyle = gl; c.beginPath(); c.arc(480, 268, 70, 0, 7); c.fill(); }
    c.fillStyle = sang > 0.01 ? "rgb(255," + Math.round(120 - 60 * sang) + "," + Math.round(120 - 60 * sang) + ")" : "rgba(200,40,40,.6)"; c.beginPath(); c.arc(480, 262, 12, Math.PI, 0); c.lineTo(492, 278); c.lineTo(468, 278); c.closePath(); c.fill();
    c.fillStyle = "#adb5bd"; c.fillRect(472, 278, 3, 12); c.fillRect(485, 278, 3, 12);
    c.fillStyle = "#132a4a"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(chu(R(), 0) + " Ω", 496, 224); c.fillText("LED", 496, 270); c.textAlign = "center";
    // vôn kế
    MP.bong(c, .5); c.fillStyle = "#212529"; c.beginPath(); c.roundRect(170, 190, 90, 50, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#8ce99a"; c.fillRect(178, 198, 74, 26); c.fillStyle = "#132a4a"; c.font = "700 16px 'Courier New', monospace"; c.fillText(chu(u, 2) + " V", 215, 217);
    c.strokeStyle = "#868e96"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(260, 215); c.lineTo(290, 215); c.stroke(); c.setLineDash([]);
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Tụ điện thắp sáng LED", "A capacitor lights an LED"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 14, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("Q = C·U", W - 106, 38); c.fillText("W = ½·C·U²", W - 106, 64);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 220);
    const t0 = ghi.length ? ghi[0][0] : 0, xM = Math.max(5, Math.ceil(tg - t0));
    MP.doThi(c, { x: 56, y: 16, w: 560, h: 170 }, { xMin: t0, xMax: t0 + xM, yMin: 0, yMax: 10, tenX: "t (s)", tenY: "u (V)" },
      [{ diem: [[t0, VF], [t0 + xM, VF]], mau: "#e8590c", day: 1.5, net: [6, 4] }, { diem: ghi, mau: "#1c7ed6", day: 2.5 }]);
    c.fillStyle = "#e8590c"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(MP.t("LED tắt dưới 1,8 V", "LED goes out below 1.8 V"), 610, 186 - 170 * VF / 10 - 6);
  }
  function capNhat() {
    $("c-ra").textContent = chu(+$("c").value, 0) + " μF"; $("r-ra").textContent = chu(R(), 0) + " Ω";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Hiệu điện thế tụ", "Capacitor voltage"), chu(u, 2) + " V") + o(hai("Điện tích", "Charge"), chu(C() * u * 1000, 2) + " mC") + o(hai("Năng lượng", "Energy"), chu(0.5 * C() * u * u * 1000, 1) + " mJ");
    let s;
    if (khoa === 0 && u < 0.01) s = hai("Gạt khoá sang \"nạp\" để pin nạp điện cho tụ, rồi gạt sang \"phóng\" để tụ phóng điện qua đèn LED.", "Flip the switch to \"charge\" so the battery charges the capacitor, then to \"discharge\" so it discharges through the LED.");
    else if (khoa === 1) s = hai("Tụ đang nạp: hiệu điện thế tăng nhanh lúc đầu rồi chậm dần, tiến tới 9 V của pin.", "Charging: the voltage rises quickly at first, then more slowly, towards the battery's 9 V.");
    else if (khoa === 2 && u > VF + 0.05) s = hai("Tụ phóng điện qua LED: năng lượng tích trong tụ làm đèn sáng, đèn mờ dần khi hiệu điện thế giảm.", "The capacitor discharges through the LED: its stored energy lights the lamp, which fades as the voltage falls.");
    else if (khoa === 2) s = hai("Hiệu điện thế đã xuống dưới 1,8 V nên LED tắt dù tụ vẫn còn một ít điện tích.", "The voltage is below 1.8 V, so the LED goes out although some charge is still left.");
    else s = hai("Tụ giữ điện tích khi khoá ở giữa (hở mạch).", "With the switch in the middle (open circuit) the capacitor keeps its charge.");
    $("kq").innerHTML = s;
  }
  $("nap").addEventListener("click", function () { khoa = 1; capNhat(); });
  $("phong").addEventListener("click", function () { khoa = 2; capNhat(); });
  $("ho").addEventListener("click", function () { khoa = 0; capNhat(); });
  $("lai").addEventListener("click", function () { khoa = 0; u = 0; tg = 0; ghi = [[0, 0]]; capNhat(); veDo(); });
  ["c", "r"].forEach(function (id) { $(id).addEventListener("input", function () { capNhat(); ve(); }); });
  MP.khiDoiNgu(function () { capNhat(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); veDo(); });
  capNhat(); veDo(); requestAnimationFrame(lap);
})();
