/* Đun nước và dầu bằng hai bếp giống nhau – nhiệt dung riêng (Vật lí 12, Bài 4). Tự viết cho Góc Lý - Tin.
   Mỗi cốc nhận cùng công suất P (coi như không hao phí): Q = P·t = m·c·Δt. c nước 4200, dầu ăn 2000, rượu 2500 J/(kg·K). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, T0 = 25;
  const CH = { nuoc: [4200, "#4dabf7", "Nước", "Water", 100], dau: [2000, "#f2c94c", "Dầu ăn", "Cooking oil", 230], ruou: [2500, "#e9ecef", "Rượu", "Alcohol", 78] };
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), tg = 0, chay = false, truoc = 0, ghi = [[], []];
  const P = function () { return +$("p").value; }, m = function () { return +$("m").value / 1000; };
  const ch = function (i) { return CH[$(i ? "c2" : "c1").value]; };
  function nhiet(i) { const c = ch(i); return Math.min(c[4], T0 + P() * tg / (m() * c[0])); }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { tg = 0; chay = false; ghi = [[[0, T0]], [[0, T0]]]; nut(); capNhat(); ve(); veDo(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Tạm dừng" : "Bật hai bếp"; b.querySelector(".en").textContent = chay ? "Pause" : "Switch both heaters on"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.05, (t - truoc) / 1000) * +$("toc").value; truoc = t; tg += h;
    if (Math.floor(tg / 5) >= ghi[0].length) { ghi[0].push([tg, nhiet(0)]); ghi[1].push([tg, nhiet(1)]); }
    if (tg >= 300) { tg = 300; chay = false; nut(); }
    ve(); capNhat(); if (ghi[0].length % 2 === 0 || !chay) veDo();
    if (chay) requestAnimationFrame(lap);
  }
  function coc(c, x, i) {
    const day = H - 70, cc = ch(i), t = nhiet(i), soi = t >= cc[4] - 0.01;
    // bếp điện
    MP.bong(c, .5); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(x - 70, day, 140, 30, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = chay ? "#ff6b6b" : "#495057"; c.beginPath(); c.arc(x + 52, day + 15, 5, 0, 7); c.fill();
    c.strokeStyle = chay ? "#ff8787" : "#868e96"; c.lineWidth = 3; c.beginPath(); c.ellipse(x, day + 2, 46, 5, 0, 0, 7); c.stroke(); c.lineWidth = 1;
    // cốc + chất lỏng
    c.fillStyle = cc[1]; c.globalAlpha = 0.7; c.fillRect(x - 48, day - 120, 96, 118); c.globalAlpha = 1;
    if (chay && (soi || t > cc[4] - 15)) { c.fillStyle = "rgba(255,255,255,.8)"; for (let k = 0; k < (soi ? 10 : 3); k++) { const bx = x - 40 + ((k * 37 + tg * 60) % 80), by = day - 10 - ((tg * 90 + k * 23) % 105); c.beginPath(); c.arc(bx, by, 2 + (k % 3), 0, 7); c.fill(); } }
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 52, day - 160); c.lineTo(x - 52, day); c.lineTo(x + 52, day); c.lineTo(x + 52, day - 160); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "rgba(255,255,255,.4)"; c.fillRect(x - 46, day - 150, 5, 140);
    // nhiệt kế
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x + 18, day - 200, 10, 190, 5); c.fill(); c.strokeStyle = "#868e96"; c.stroke();
    const hT = (t - 0) / 250 * 170; c.fillStyle = "#e03131"; c.fillRect(x + 21, day - 22 - hT, 4, hT + 6); c.beginPath(); c.arc(x + 23, day - 16, 7, 0, 7); c.fill();
    // nhãn
    c.fillStyle = "#132a4a"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t(cc[2], cc[3]), x, day + 52);
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(x - 50, day - 236, 100, 30, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#c92a2a"; c.font = "700 16px 'Be Vietnam Pro', Arial"; c.fillText(chu(t, 1) + " °C", x, day - 215);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(240, 70, 160, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 19px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 320, 112);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    coc(c, 170, 0); coc(c, 470, 1);
    // đồng hồ bấm giây
    MP.bong(c, .5); c.fillStyle = "#212529"; c.beginPath(); c.roundRect(270, 300, 100, 40, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#8ce99a"; c.fillRect(278, 307, 84, 26); c.fillStyle = "#132a4a"; c.font = "700 16px 'Courier New', monospace";
    const ph = Math.floor(tg / 60), gi = Math.floor(tg % 60); c.fillText(ph + ":" + String(gi).padStart(2, "0"), 320, 326);
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Nhiệt dung riêng", "Specific heat capacity"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 14, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("Q = m·c·Δt", W - 106, 38); c.fillText("Q = P·t", W - 106, 64);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 220);
    MP.doThi(c, { x: 56, y: 16, w: 560, h: 170 }, { xMin: 0, xMax: 300, yMin: 0, yMax: 250, tenX: "t (s)", tenY: "t (°C)" },
      [{ diem: ghi[0], mau: ch(0)[1] === "#e9ecef" ? "#868e96" : ch(0)[1], day: 3 }, { diem: ghi[1], mau: ch(1)[1] === "#e9ecef" ? "#868e96" : ch(1)[1], day: 3 }]);
  }
  function capNhat() {
    $("p-ra").textContent = chu(P(), 0) + " W"; $("m-ra").textContent = chu(m() * 1000, 0) + " g";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const Q = P() * tg;
    $("so-lieu").innerHTML = o(hai("Nhiệt lượng mỗi cốc đã nhận", "Heat given to each beaker"), chu(Q / 1000, 1) + " kJ")
      + o(MP.t(ch(0)[2], ch(0)[3]) + ": c", chu(ch(0)[0], 0) + " J/(kg·K)") + o(MP.t(ch(1)[2], ch(1)[3]) + ": c", chu(ch(1)[0], 0) + " J/(kg·K)");
    let s;
    if (tg === 0) s = hai("Hai cốc chứa cùng khối lượng chất lỏng ở 25 °C, đặt trên hai bếp điện giống hệt nhau. Chất nào nóng nhanh hơn?", "Two beakers hold the same mass of liquid at 25 °C on two identical heaters. Which one heats up faster?");
    else s = hai("Cùng nhận một nhiệt lượng nhưng chất có nhiệt dung riêng nhỏ hơn thì nóng lên nhanh hơn: Δt = Q/(m·c). Nước có nhiệt dung riêng lớn nên nóng lên chậm và cũng nguội chậm.", "Both get the same heat, but the liquid with the smaller specific heat capacity warms faster: Δt = Q/(m·c). Water has a large specific heat capacity, so it warms slowly and also cools slowly.");
    $("kq").innerHTML = s;
  }
  ["c1", "c2"].forEach(function (id) { $(id).addEventListener("change", datLai); });
  ["p", "m"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (tg >= 300) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); ve(); veDo(); });
  datLai();
})();
