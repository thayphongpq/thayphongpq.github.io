/* Rút tấm bìa dưới đồng xu đặt trên miệng cốc – quán tính, định luật 1 Newton (Vật lí 10, Bài 14). Tự viết cho Góc Lý - Tin.
   Tấm bìa bị kéo sang phải với tốc độ không đổi u. Đồng xu chỉ chịu lực ma sát trượt μmg từ tấm bìa nên có gia tốc a = μg.
   Rút nhanh: thời gian tấm bìa còn ở dưới đồng xu rất ngắn, đồng xu gần như không kịp chuyển động và rơi thẳng vào cốc.
   Rút chậm: ma sát kịp làm đồng xu chuyển động theo tấm bìa, đồng xu rơi ra ngoài cốc. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, K = 1500, G = 9.8, CX = 300, BAN = 384, HC = 0.12, RC = 0.034, RX = 0.012, D = 0.05;
  const YM = BAN - HC * K; // miệng cốc
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), pha = "cho", tg = 0, xb = 0, xc = 0, vc = 0, yc = 0, vy = 0, ketQua = "", truoc = 0, chay = false, tR = null;
  const u = function () { return +$("u").value; }, mu = function () { return +$("mu").value; }, cham = function () { return +$("cham").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { pha = "cho"; tg = 0; tR = null; xb = 0; xc = 0; vc = 0; yc = 0; vy = 0; ketQua = ""; chay = false; nut(); capNhat(); ve(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Rút tấm bìa"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Pull the card"; }
  function buoc(h) {
    tg += h;
    if (pha === "rut") {
      xb += u() * h;
      if (vc < u()) { vc = Math.min(u(), vc + mu() * G * h); }
      xc += vc * h;
      if (xb - xc >= D) { pha = "roi"; tR = tg; } // mép trái tấm bìa đã qua tâm đồng xu
      else if (xb > 0.45) { pha = "xong"; ketQua = "theo"; }
    } else if (pha === "roi") {
      xb += u() * h; xc += vc * h; vy += G * h; yc += vy * h;
      const trong = Math.abs(xc) < RC - RX;
      if (trong && yc >= HC - 0.004) { yc = HC - 0.004; pha = "xong"; ketQua = "trong"; }
      else if (!trong && Math.abs(xc) < RC + RX && yc > 0.005) { // chạm vào thành cốc, bật ra ngoài
        vc = Math.abs(vc) * 0.4 + 0.15; xc = RC + RX; }
      else if (!trong && yc >= HC - 0.002) { yc = HC - 0.002; pha = "xong"; ketQua = "ngoai"; }
    } else if (pha === "xong") { xb += u() * h; }
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * cham(); truoc = t;
    for (let i = 0; i < 20; i++) buoc(h0 / 20);
    ve(); capNhat();
    if (pha === "xong" && xb > 0.5) { chay = false; nut(); return; }
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(460, 40, 150, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 535, 74);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    const r = RC * K;
    // thành sau của cốc
    c.fillStyle = "rgba(200,225,245,.25)"; c.fillRect(CX - r, YM, 2 * r, HC * K);
    // đồng xu
    const xx = CX + xc * K, yy = YM - 4 + yc * K, ww = RX * K;
    const veXu = function () { MP.bong(c, .5); const gx = c.createLinearGradient(0, yy - 4, 0, yy + 4); gx.addColorStop(0, "#fff1a8"); gx.addColorStop(.5, "#e0a82e"); gx.addColorStop(1, "#8a5a12"); c.fillStyle = gx; c.beginPath(); c.roundRect(xx - ww, yy - 4, 2 * ww, 7, 2); c.fill(); MP.bong(c, 0); };
    // tấm bìa
    const xt = CX + (xb - D) * K;
    MP.bong(c, .4); c.fillStyle = "#e9d8b4"; c.fillRect(xt, YM - 1 - 3, 340, 4); MP.bong(c, 0); c.fillStyle = "#c9b48a"; c.fillRect(xt, YM - 1, 340, 1);
    veXu();
    // thành trước của cốc
    c.strokeStyle = "rgba(255,255,255,.85)"; c.lineWidth = 3; c.beginPath(); c.moveTo(CX - r, YM); c.lineTo(CX - r + 3, BAN); c.lineTo(CX + r - 3, BAN); c.lineTo(CX + r, YM); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(CX - r + 6, YM + 6, 6, HC * K - 14);
    // ngón tay búng / tay kéo
    if (pha !== "cho") { c.fillStyle = "#f0c27b"; c.beginPath(); c.ellipse(Math.min(W + 30, xt + 360), YM - 2, 22, 12, 0, 0, 7); c.fill(); }
    else { c.fillStyle = "#f0c27b"; c.beginPath(); c.ellipse(xt + 360, YM - 2, 22, 12, 0, 0, 7); c.fill(); c.strokeStyle = "#ffb020"; c.lineWidth = 3; c.beginPath(); c.moveTo(xt + 300, YM - 26); c.lineTo(xt + 340, YM - 26); c.stroke(); c.beginPath(); c.moveTo(xt + 340, YM - 26); c.lineTo(xt + 330, YM - 32); c.moveTo(xt + 340, YM - 26); c.lineTo(xt + 330, YM - 20); c.stroke(); c.lineWidth = 1; }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Quán tính", "Inertia"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 46, 220, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("đồng xu: a = μg", "coin: a = μg"), 126, 72, 200); c.fillText("x = ½·a·t²", 126, 98);
    if (pha === "rut" || pha === "roi") { c.fillStyle = "#132a4a"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("chậm " + Math.round(1 / cham()) + " lần", Math.round(1 / cham()) + "× slow motion"), CX, 150); }
    if (ketQua) {
      c.font = "800 17px 'Be Vietnam Pro', Arial"; c.fillStyle = ketQua === "trong" ? "#2f9e44" : "#e03131";
      c.fillText(ketQua === "trong" ? MP.t("Đồng xu rơi vào cốc", "The coin drops into the glass") : ketQua === "theo" ? MP.t("Đồng xu đi theo tấm bìa", "The coin goes with the card") : MP.t("Đồng xu rơi ra ngoài", "The coin falls outside"), CX + 20, 150, 400);
    }
  }
  function capNhat() {
    $("u-ra").textContent = chu(u(), 1) + " m/s"; $("mu-ra").textContent = chu(mu(), 2);
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Gia tốc của đồng xu", "Coin's acceleration"), chu(mu() * G, 2) + " m/s²") +
      o(hai("Đồng xu đã dịch chuyển", "Coin has moved"), chu(xc * 1000, 1) + " mm") +
      o(hai("Thời gian tấm bìa còn dưới đồng xu", "Time the card is under the coin"), pha === "cho" ? "–" : tR !== null ? chu(tR * 1000, 0) + " ms" : ketQua === "theo" ? hai("đồng xu đi cùng tấm bìa", "coin moves with the card") : chu(tg * 1000, 0) + " ms");
    $("kq").innerHTML = hai("Đồng xu có quán tính: nó có xu hướng giữ nguyên trạng thái đứng yên. Lực duy nhất kéo nó theo tấm bìa là lực ma sát nhỏ. Rút nhanh thì thời gian tác dụng của ma sát rất ngắn, đồng xu dịch chuyển rất ít (x = ½·μg·t²) rồi rơi thẳng xuống cốc. Rút chậm thì ma sát kịp làm đồng xu chạy theo tấm bìa.", "The coin has inertia: it tends to stay at rest. The only force dragging it with the card is a small friction force. Pull quickly and the friction acts for a very short time, so the coin hardly moves (x = ½·μg·t²) and drops straight into the glass. Pull slowly and friction has time to carry the coin along with the card.");
  }
  ["u", "mu"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (pha === "xong") datLai(); if (pha === "cho") { pha = "rut"; tg = 0; } chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
