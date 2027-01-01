/* Cốc nước úp ngược có tấm bìa – áp suất khí quyển (Vật lí 10, Bài 34). Tự viết cho Góc Lý - Tin.
   Cốc trụ bán kính 3,5 cm, cao 10 cm, tấm bìa 2 g. Khi lật ngược, nước trượt xuống một đoạn δ rất nhỏ làm phần khí trong cốc giãn ra,
   áp suất khí giảm tới p = pa − ρgh − mg/S thì tấm bìa cân bằng (định luật Boyle cho phần khí: pa·Va = p·(Va + Sδ)).
   Cốc thủng đáy: khí bên ngoài lọt vào, áp suất trên mặt nước bằng pa nên nước và tấm bìa rơi xuống. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, PA = 101300, RHO = 1000, G = 9.8, R = 0.035, HC = 0.10, MB = 0.002;
  const S = Math.PI * R * R;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240);
  let pha = 0, tg = 0, truoc = 0, chay = false, roi = 0;
  const f = function () { return +$("day").value / 100; };
  const thung = function () { return $("thung").checked; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function tinh() { // áp suất khí trên mặt nước khi cốc úp, độ tụt δ
    const hw = f() * HC, Va = S * HC * (1 - f()), q = RHO * G * hw + MB * G / S;
    if (thung()) return { hw: hw, p: PA, d: Infinity, q: q };
    if (Va < 1e-9) return { hw: hw, p: PA - q, d: 0, q: q };
    const d = q * Va / (S * (PA - q));
    return { hw: hw, p: PA * Va / (Va + S * d), d: d, q: q };
  }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.03, (t - truoc) / 1000); truoc = t; tg += h;
    if (pha === 1 && tg >= 0.7) { pha = 2; tg = 0; }
    if (pha === 2 && thung()) roi += h;
    if (pha === 2 && (!thung() ? tg > 0.5 : roi > 1.6)) chay = false;
    ve(); veDo(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, k = tinh();
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e3ecf5"); g.addColorStop(1, "#b8cadc"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(24, 22, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 109, 64);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    // khay hứng nước
    const day = H - 40; c.fillStyle = "#adb5bd"; c.beginPath(); c.roundRect(150, day - 22, 240, 22, 6); c.fill();
    if (pha === 2 && thung() && roi > 0.2) { c.fillStyle = "rgba(110,180,235,.6)"; c.fillRect(156, day - 18, 228, Math.min(14, roi * 14)); }
    const cx = 270, cy = 190, px = 4 / 3 * 1000; // px trên mét: 1 cm = 13,3 px
    const rc = R * px * 1.0 * 1.0, hc = HC * px;
    const goc = pha === 0 ? 0 : pha === 1 ? Math.PI * Math.min(1, tg / 0.7) : Math.PI;
    c.save(); c.translate(cx, cy); c.rotate(goc);
    // hệ toạ độ của cốc khi đứng: đáy ở y = -hc/2, miệng ở y = +hc/2? (cốc đứng: miệng ở trên) -> đặt miệng ở y = -hc/2
    const mieng = -hc / 2, dayCoc = hc / 2;
    // nước
    const mucNuoc = f() * hc; let dNuoc = 0;
    if (pha === 2 && !thung()) dNuoc = Math.min(6, k.d * px);
    if (!(pha === 2 && thung() && roi > 0.15)) {
      c.fillStyle = "rgba(90,165,230,.55)";
      const sat = goc > Math.PI / 2 ? mieng + 1 - dNuoc : dayCoc - mucNuoc; // úp ngược thì nước dồn về phía miệng cốc (tấm bìa)
      c.fillRect(-rc + 3, sat, 2 * rc - 6, mucNuoc - 3);
    }
    // thành cốc thuỷ tinh
    c.strokeStyle = "rgba(60,110,105,.95)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-rc, mieng); c.lineTo(-rc + 4, dayCoc); c.lineTo(rc - 4, dayCoc); c.lineTo(rc, mieng); c.stroke();
    const gk = c.createLinearGradient(-rc, 0, rc, 0); gk.addColorStop(0, "rgba(255,255,255,.35)"); gk.addColorStop(.3, "rgba(255,255,255,.05)"); gk.addColorStop(1, "rgba(255,255,255,.3)");
    c.fillStyle = gk; c.beginPath(); c.moveTo(-rc, mieng); c.lineTo(-rc + 4, dayCoc); c.lineTo(rc - 4, dayCoc); c.lineTo(rc, mieng); c.closePath(); c.fill();
    if (thung()) { c.fillStyle = "#1c2630"; c.beginPath(); c.arc(0, dayCoc, 4, 0, 7); c.fill(); }
    c.lineWidth = 1; c.restore();
    // tấm bìa (vẽ trong hệ toạ độ màn hình)
    let yB = cy + (pha === 0 ? -hc / 2 - 2 : hc / 2 * -Math.cos(goc)) , xB = cx;
    if (pha === 1) { const a = goc; xB = cx + Math.sin(a) * (hc / 2 + 2); yB = cy - Math.cos(a) * (hc / 2 + 2); }
    if (pha === 2) { yB = cy + hc / 2 + 2 + (thung() ? Math.min(day - 30 - (cy + hc / 2), 0.5 * 9.8 * roi * roi * 300) : Math.min(6, k.d * px)); xB = cx; }
    c.save(); c.translate(xB, yB); c.rotate(pha === 1 ? goc : 0);
    c.fillStyle = "#e9c46a"; c.strokeStyle = "#a47e1b"; c.beginPath(); c.roundRect(-rc - 10, -2, 2 * rc + 20, 5, 2); c.fill(); c.stroke(); c.restore();
    // nước rơi khi thủng đáy
    if (pha === 2 && thung() && roi > 0.05 && roi < 1.1) { c.fillStyle = "rgba(90,165,230,.55)"; const dai = Math.min(day - 24 - (cy + hc / 2), roi * 400); c.beginPath(); c.moveTo(cx - rc + 6, cy + hc / 2); c.lineTo(cx + rc - 6, cy + hc / 2); c.lineTo(cx + rc - 14, cy + hc / 2 + dai); c.lineTo(cx - rc + 14, cy + hc / 2 + dai); c.fill(); }
    // mũi tên lực lên tấm bìa khi cốc úp
    if (pha === 2 && !(thung() && roi > 0.1)) {
      const yb = cy + hc / 2 + 6;
      c.strokeStyle = "#1971c2"; c.fillStyle = "#1971c2"; c.lineWidth = 3;
      [-24, 0, 24].forEach(function (dx) { c.beginPath(); c.moveTo(cx + dx, yb + 60); c.lineTo(cx + dx, yb + 10); c.stroke(); c.beginPath(); c.moveTo(cx + dx, yb + 4); c.lineTo(cx + dx - 6, yb + 14); c.lineTo(cx + dx + 6, yb + 14); c.fill(); });
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("pₐ·S ≈ " + chu(PA * S, 0) + " N", cx + rc + 18, yb + 44);
      if (!thung()) { c.strokeStyle = "#c92a2a"; c.fillStyle = "#c92a2a"; c.beginPath(); c.moveTo(cx - rc - 30, cy - hc / 2 + 10); c.lineTo(cx - rc - 30, cy + hc / 2 - 10); c.stroke(); c.beginPath(); c.moveTo(cx - rc - 30, cy + hc / 2 - 4); c.lineTo(cx - rc - 36, cy + hc / 2 - 14); c.lineTo(cx - rc - 24, cy + hc / 2 - 14); c.fill();
        c.textAlign = "right"; c.fillText("(p + ρgh)·S", cx - rc - 38, cy + 6); }
      c.lineWidth = 1;
    }
    // tay cầm cốc
    if (pha >= 1) { c.fillStyle = "#f1c8a5"; c.beginPath(); c.ellipse(cx, cy - (pha === 2 ? hc / 2 + 14 : 0), 30, 14, 0, 0, 7); c.fill(); c.strokeStyle = "#c49a7a"; c.stroke(); }
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(448, 56, 180, 100, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [MP.t("Nước", "Water") + ": h = " + chu(k.hw * 100, 1) + " cm", MP.t("Đáy cốc", "Cup bottom") + ": p = " + (thung() ? "pₐ" : chu(k.p / 1000, 2) + " kPa"), "pₐ = " + chu(PA / 1000, 1) + " kPa",
      "δ = " + (thung() ? "—" : chu(k.d * 1000, 3) + " mm")].forEach(function (d, i) { c.fillText(d, 458, 78 + i * 22, 162); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Cốc nước úp ngược có tấm bìa", "Upside-down cup with a card"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
  }
  function veDo() { // so sánh các lực tác dụng lên tấm bìa
    const c = ctd, k = tinh(); MP.nenDoThi(c, 640, 240);
    const len = PA * S, xuong = (thung() ? PA : k.p) * S + RHO * G * k.hw * S + MB * G;
    const muc = [[MP.t("Khí quyển đẩy lên pₐS", "Air pushes up pₐS"), len, "#1971c2"], [MP.t("Phía trên ép xuống pS", "Pressure above pushes down pS"), (thung() ? PA : k.p) * S, "#868e96"],
      [MP.t("Nước và bìa ρghS + mg", "Water and card ρghS + mg"), RHO * G * k.hw * S + MB * G, "#c92a2a"]];
    const x0 = 250, rong = 330, maxF = 420;
    c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    muc.forEach(function (m, i) { const y = 30 + i * 46; c.fillStyle = "#212529"; c.fillText(m[0], x0 - 10, y + 16, 235);
      c.fillStyle = m[2]; c.fillRect(x0, y, Math.max(2, m[1] / maxF * rong), 24); c.fillStyle = "#212529"; c.textAlign = "left"; c.fillText(chu(m[1], m[1] < 10 ? 2 : 1) + " N", x0 + Math.max(2, m[1] / maxF * rong) + 6, y + 17); c.textAlign = "right"; });
    c.textAlign = "left"; c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial";
    const du = len - xuong;
    c.fillText(thung() ? MP.t("Thủng đáy: hai lực khí gần bằng nhau, trọng lượng nước kéo bìa rơi xuống.", "A hole at the bottom: the two air forces are almost equal, so the water's weight pulls the card down.")
      : MP.t("Tổng lực lên bìa gần bằng 0: áp suất khí trong cốc tự giảm đúng bằng ρgh để giữ bìa.", "The forces on the card add up to almost zero: the air pressure in the cup drops by just ρgh to hold the card."), 20, 190, 600);
    c.fillText(MP.t("Lực khí quyển lớn gấp " + chu(len / (RHO * G * k.hw * S + MB * G), 0) + " lần trọng lượng nước.", "The air force is " + chu(len / (RHO * G * k.hw * S + MB * G), 0) + " times the weight of the water."), 20, 212, 600);
  }
  function capNhat() {
    $("day-ra").textContent = chu(f() * 100, 0) + " %";
    const k = tinh(), o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Diện tích miệng cốc S", "Mouth area S"), chu(S * 1e4, 1) + " cm²") + o(hai("Trọng lượng nước", "Weight of water"), chu(RHO * G * k.hw * S, 2) + " N") +
      o(hai("Áp suất ở đáy cốc khi úp", "Pressure at the cup bottom when upturned"), thung() ? "pₐ" : chu(k.p / 1000, 2) + " kPa");
    let t;
    if (pha === 0) t = hai("Rót nước vào cốc, đặt tấm bìa lên miệng cốc rồi bấm Lật ngược cốc. Tay chỉ cầm cốc, không giữ tấm bìa.", "Pour water into the cup, lay a card on top and press Turn the cup over. The hand holds only the cup, not the card.");
    else if (pha === 1) t = hai("Lật nhanh cốc, giữ tấm bìa áp sát miệng cốc trong lúc lật.", "Turn the cup over quickly, keeping the card flat against the mouth while turning.");
    else if (thung()) t = hai("Đáy cốc thủng nên không khí lọt vào, áp suất trên mặt nước bằng áp suất khí quyển. Nước và tấm bìa rơi xuống khay.", "The cup has a hole, so air gets in and the pressure above the water equals the outside air pressure. The water and the card fall into the tray.");
    else if (f() >= 0.999) t = hai("Tấm bìa không rơi. Cốc đầy nước, không có khí nên nước không tụt xuống; áp suất ở đáy cốc chỉ còn pₐ − ρgh = " + chu(k.p / 1000, 2) + " kPa. Áp suất khí quyển bên dưới đẩy tấm bìa lên, giữ cả cốc nước.", "The card does not fall. The cup is full and holds no air, so the water does not slip; the pressure at the bottom of the cup is only pₐ − ρgh = " + chu(k.p / 1000, 2) + " kPa. The air pressure below pushes the card up and holds the whole cup of water.");
    else t = hai("Tấm bìa không rơi. Nước chỉ tụt xuống khoảng " + chu(k.d * 1000, 3) + " mm làm khí trong cốc giãn ra, áp suất giảm còn " + chu(k.p / 1000, 2) + " kPa. Áp suất khí quyển bên dưới đẩy tấm bìa lên, giữ cả cốc nước.", "The card does not fall. The water slips down only about " + chu(k.d * 1000, 3) + " mm, the air in the cup expands and its pressure drops to " + chu(k.p / 1000, 2) + " kPa. The air pressure below pushes the card up and holds the whole cup of water.");
    $("kq").innerHTML = t;
  }
  function lai() { pha = 0; tg = 0; roi = 0; chay = false; capNhat(); ve(); veDo(); }
  $("day").addEventListener("input", function () { if (pha === 2) lai(); capNhat(); ve(); veDo(); });
  $("thung").addEventListener("change", lai);
  $("chay").addEventListener("click", function () { if (pha !== 0) lai(); pha = 1; tg = 0; chay = true; truoc = performance.now(); requestAnimationFrame(lap); });
  $("lai").addEventListener("click", lai);
  MP.khiDoiNgu(function () { capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); ve(); veDo(); });
  capNhat(); ve(); veDo();
})();
