/* Thả chồng bóng rổ và bóng tennis – bóng nhỏ nảy cao gấp nhiều lần (Vật lí 10, Bài 29: định luật bảo toàn động lượng). Tự viết cho Góc Lý - Tin.
   Hai quả bóng rơi cùng nhau từ độ cao h, bóng nhỏ đặt trên bóng lớn (cách nhau vài mm). Bóng lớn chạm đất nảy lên trước, rồi va chạm với bóng nhỏ đang rơi xuống.
   Va chạm giữa hai bóng theo bảo toàn động lượng, với hệ số phục hồi e (e = 1: va chạm đàn hồi). Với bóng lớn rất nặng và e = 1, bóng nhỏ bật lên với tốc độ gần 3v, cao gần 9h. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, R1 = 0.12, R2 = 0.033, M2 = 0.057, DAT = H - 30;
  const BONG = { ro: { m: 0.6, ten: ["bóng rổ", "basketball"], mau: "#e8590c" }, da: { m: 0.43, ten: ["bóng đá", "football"], mau: "#f8f9fa" }, tn: { m: 0.057, ten: ["bóng tennis", "tennis ball"], mau: "#c0eb75" } };
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let y1, y2, v1, v2, t, chay = false, bat = false, hMax, vet, tl = 60, tlDich = 60, vaCham = null;
  const RB = function () { return $("lon").value === "tn" ? R2 : $("lon").value === "da" ? 0.11 : R1; };
  const h = function () { return +$("h").value; }, e = function () { return +$("e").value; }, bl = function () { return BONG[$("lon").value]; };
  function datLai() { y1 = h(); y2 = h() + 2 * RB() + 0.004; v1 = 0; v2 = 0; t = 0; chay = false; bat = false; hMax = 0; vet = [[0, y1, y2]]; vaCham = null; tlDich = (H - 80) / Math.max(1.5, h() + 0.6); }
  function buoc(dt) {
    const m1 = bl().m;
    v1 -= G * dt; v2 -= G * dt; y1 += v1 * dt; y2 += v2 * dt;
    if (y1 < 0 && v1 < 0) { v1 = -e() * v1; y1 = 0; }
    if (y2 < 0 && v2 < 0) { v2 = -e() * v2; y2 = 0; }
    if (y2 < y1 + 2 * RB() && v2 < v1) { const P = m1 * v1 + M2 * v2, a = (P + M2 * e() * (v2 - v1)) / (m1 + M2), b = (P + m1 * e() * (v1 - v2)) / (m1 + M2);
      if (!bat) vaCham = { truoc: v2, sau: b, v1t: v1 }; v1 = a; v2 = b; bat = true; y2 = y1 + 2 * RB(); }
    if (bat && y2 > hMax) hMax = y2;
    t += dt;
  }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(tt) {
    const hh = Math.min(0.04, (tt - truoc) / 1000); truoc = tt;
    if (chay) { const gan = Math.abs(y1) < 0.15 && t < 2 * Math.sqrt(2 * h() / G) ? 10 : 1, dT = hh / (gan > 1 && $("cham").checked ? gan : 1), n = Math.ceil(dT / 1e-5);
      for (let i = 0; i < n; i++) buoc(dT / n); vet.push([t, y1, y2]); if (t > 8) chay = false;
      tlDich = Math.min(tlDich, (H - 80) / Math.max(1.5, Math.max(y2 + 2 * R2, h()) + 0.4)); }
    tl += (tlDich - tl) * Math.min(1, hh * 4);
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d0ebff"); g.addColorStop(1, "#f1f3f5"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#868e96"; c.fillRect(0, DAT, W, H - DAT); c.fillStyle = "#adb5bd"; c.fillRect(0, DAT, W, 4);
    // thước độ cao
    const buocM = tl > 45 ? 0.5 : tl > 20 ? 1 : 2; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    for (let m = 0; DAT - m * tl > 8; m += buocM) { const yy = DAT - m * tl; c.strokeStyle = "rgba(73,80,87,.25)"; c.beginPath(); c.moveTo(50, yy); c.lineTo(W - 10, yy); c.stroke(); c.fillStyle = "#495057"; c.fillText(chu(m, buocM < 1 ? 1 : 0) + " m", 46, yy + 4); }
    // vạch độ cao thả và độ cao cực đại
    c.setLineDash([6, 5]); c.strokeStyle = "#1971c2"; c.beginPath(); c.moveTo(60, DAT - h() * tl); c.lineTo(W - 10, DAT - h() * tl); c.stroke();
    if (hMax > 0) { c.strokeStyle = "#2f9e44"; c.beginPath(); c.moveTo(60, DAT - hMax * tl); c.lineTo(W - 10, DAT - hMax * tl); c.stroke(); c.setLineDash([]); c.fillStyle = "#2f9e44"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("cao nhất ", "highest ") + chu(hMax, 2) + " m", 64, DAT - hMax * tl - 6); }
    c.setLineDash([]); c.fillStyle = "#1971c2"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("độ cao thả h", "drop height h"), 64, DAT - h() * tl - 6);
    // bóng lớn (vẽ theo toạ độ đáy bóng)
    const cx = 330, b = bl(), r1 = Math.max($("lon").value === "tn" ? 8 : 24, RB() * tl), r2 = Math.max(8, R2 * tl);
    const yc1 = DAT - y1 * tl - r1, yc2 = yc1 - r1 - Math.max(0, y2 - y1 - 2 * RB()) * tl - r2;
    const g1 = c.createRadialGradient(cx - r1 * 0.35, yc1 - r1 * 0.35, r1 * 0.1, cx, yc1, r1); g1.addColorStop(0, "#fff"); g1.addColorStop(0.25, b.mau); g1.addColorStop(1, "#495057");
    c.fillStyle = g1; c.beginPath(); c.arc(cx, yc1, r1, 0, 7); c.fill();
    if ($("lon").value === "ro") { c.strokeStyle = "rgba(33,37,41,.6)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(cx - r1, yc1); c.lineTo(cx + r1, yc1); c.moveTo(cx, yc1 - r1); c.lineTo(cx, yc1 + r1); c.stroke(); c.lineWidth = 1; }
    const g2 = c.createRadialGradient(cx - r2 * 0.35, yc2 - r2 * 0.35, r2 * 0.1, cx, yc2, r2); g2.addColorStop(0, "#fff"); g2.addColorStop(0.3, "#c0eb75"); g2.addColorStop(1, "#5c940d");
    c.fillStyle = g2; c.beginPath(); c.arc(cx, yc2, r2, 0, 7); c.fill();
    // bảng
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(W - 232, 56, 216, 84, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("t = " + chu(t, 2) + " s", W - 220, 80);
    c.fillText(MP.t("Bóng nhỏ cao nhất", "Small ball top") + ": " + (hMax > 0 ? chu(hMax, 2) + " m" : "—"), W - 220, 104, 196);
    c.fillText(MP.t("Gấp", "Ratio") + " h_max/h = " + (hMax > 0 ? chu(hMax / h(), 1) : "—"), W - 220, 128, 196);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Thả chồng hai quả bóng", "Stacked ball drop"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    if (chay && $("cham").checked && Math.abs(y1) < 0.15 && t < 2 * Math.sqrt(2 * h() / G)) { c.fillStyle = "#c92a2a"; c.font = "700 15px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Quay chậm ×10", "Slow motion ×10"), 64, 30); }
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const tM = Math.max(2, Math.ceil(t)), yM = Math.max(1.5, Math.ceil(Math.max(hMax, h()) + 0.5));
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: tM, yMin: 0, yMax: yM, tenX: "t (s)", tenY: MP.t("độ cao đáy bóng (m)", "height of ball bottom (m)"), soLeY: 0 },
      [{ diem: vet.map(function (q) { return [q[0], q[1]]; }), mau: bl().mau === "#f8f9fa" ? "#495057" : bl().mau, day: 2.5 }, { diem: vet.map(function (q) { return [q[0], q[2]]; }), mau: "#5c940d", day: 2.5 }]);
  }
  function capNhat() {
    $("h-ra").textContent = chu(h(), 1) + " m"; $("e-ra").textContent = chu(e(), 2);
    const b = bl(), k = b.m / M2;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Tỉ số khối lượng M/m", "Mass ratio M/m"), chu(k, 1)) + o(hai("Vận tốc bóng nhỏ ngay sau va chạm", "Small ball just after the hit"), vaCham ? chu(vaCham.sau, 1) + " m/s" : "—") + o(hai("Bóng nhỏ cao nhất", "Small ball's top height"), hMax > 0 ? chu(hMax, 2) + " m" : "—");
    $("kq").innerHTML = !chay && t === 0 ? hai("Bấm Thả. Bóng tennis đặt trên " + b.ten[0] + ", cả hai rơi từ cùng độ cao.", "Press Drop. The tennis ball sits on the " + b.ten[1] + " and both fall from the same height.")
      : !vaCham ? hai("Hai quả bóng rơi tự do cùng gia tốc g nên luôn đi cùng nhau.", "Both balls fall freely with the same acceleration g, so they stay together.")
      : hai("Bóng lớn nảy lên với vận tốc " + chu(vaCham.v1t, 1) + " m/s và va vào bóng nhỏ đang rơi với " + chu(-vaCham.truoc, 1) + " m/s. Động lượng của hệ được bảo toàn: bóng lớn nặng mất ít tốc độ, bóng nhỏ nhẹ nhận thêm rất nhiều tốc độ nên bay lên " + chu(vaCham.sau, 1) + " m/s.",
        "The big ball bounces up at " + chu(vaCham.v1t, 1) + " m/s and hits the small ball falling at " + chu(-vaCham.truoc, 1) + " m/s. The system's momentum is conserved: the heavy ball loses a little speed, so the light ball gains a lot and flies up at " + chu(vaCham.sau, 1) + " m/s.");
  }
  $("tha").addEventListener("click", function () { datLai(); chay = true; });
  $("lai").addEventListener("click", datLai);
  ["h", "lon"].forEach(function (id) { $(id).addEventListener("input", function () { if (!chay) datLai(); }); });
  $("lon").addEventListener("change", function () { datLai(); });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  datLai(); tl = tlDich; requestAnimationFrame(lap);
})();
