/* Quả trứng chui vào chai – khí trong chai nguội đi ở thể tích không đổi, áp suất giảm, chênh lệch áp suất đẩy trứng vào (Vật lí 12, Bài 9, 10). Tự viết cho Góc Lý - Tin.
   Khi trứng bịt kín miệng chai: p = p0·T/Tn (đẳng tích). Lực đẩy F = (p0 − p)·S, S là tiết diện miệng chai. Trứng lọt khi F vượt lực giữ F0. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, P0 = 101.3, T0 = 300, TAU = 4, F0 = 8;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), tg = 0, chay = false, truoc = 0, trangThai = 0, yTrung = 0, vTrung = 0, ghi = [], luaT = 0;
  const Tn = function () { return +$("tn").value + 273; }, dKinh = function () { return +$("dk").value / 100; };
  const S = function () { return Math.PI * dKinh() * dKinh() / 4; };
  function T() { return trangThai === 0 ? Tn() : T0 + (Tn() - T0) * Math.exp(-tg / TAU); }
  function p() { return trangThai >= 2 ? P0 : P0 * T() / Tn(); }
  function F() { return (P0 - p()) * 1000 * S(); }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { tg = 0; chay = false; trangThai = 0; yTrung = 0; vTrung = 0; ghi = []; nut(); capNhat(); ve(); veDo(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Tạm dừng" : "Đặt trứng lên miệng chai"; b.querySelector(".en").textContent = chay ? "Pause" : "Put the egg on the bottle"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t; luaT += h;
    if (trangThai === 0) trangThai = 1;
    tg += h;
    if (trangThai === 1) {
      if (F() > F0) { trangThai = 2; vTrung = 0.05; }
      if (Math.floor(tg / 0.1) >= ghi.length) ghi.push([tg, p(), F()]);
      if (tg > 20) { chay = false; trangThai = 3; nut(); }
    } else if (trangThai === 2) {
      vTrung += 4 * h; yTrung += vTrung * h * 400;
      if (yTrung > 230) { yTrung = 230; chay = false; trangThai = 4; nut(); }
    }
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap); else veDo();
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 30, 170, 80, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 115, 76);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    // chai thuỷ tinh
    const cx = 300, day = H - 40, rc = 75, cao = 190, ry = day - cao, rm = Math.max(14, dKinh() * 600) / 2, coDai = 70;
    const kh = T() > T0 + 1 ? Math.min(1, (T() - T0) / 100) : 0;
    c.save(); c.beginPath();
    c.moveTo(cx - rc, day - 8); c.quadraticCurveTo(cx - rc, day, cx - rc + 10, day); c.lineTo(cx + rc - 10, day); c.quadraticCurveTo(cx + rc, day, cx + rc, day - 8);
    c.lineTo(cx + rc, ry + 40); c.bezierCurveTo(cx + rc, ry, cx + rm + 4, ry - 20, cx + rm, ry - coDai + 10); c.lineTo(cx + rm, ry - coDai);
    c.lineTo(cx - rm, ry - coDai); c.lineTo(cx - rm, ry - coDai + 10); c.bezierCurveTo(cx - rm - 4, ry - 20, cx - rc, ry, cx - rc, ry + 40); c.closePath();
    const gk = c.createLinearGradient(cx - rc, 0, cx + rc, 0); gk.addColorStop(0, "rgba(160,210,200,.55)"); gk.addColorStop(.25, "rgba(235,250,248,.35)"); gk.addColorStop(.6, "rgba(170,215,205,.3)"); gk.addColorStop(1, "rgba(120,180,170,.55)");
    c.fillStyle = gk; c.fill();
    if (kh > 0) { c.fillStyle = "rgba(255,140,40," + (0.25 * kh) + ")"; c.fill(); }
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 2.5; c.stroke(); c.lineWidth = 1;
    c.clip();
    // giấy cháy trong chai
    if (trangThai < 2 && kh > 0.05) { const n = trangThai === 0 ? 1 : Math.max(0, 1 - tg / 1.5);
      c.fillStyle = "#2b2b2b"; c.fillRect(cx - 26, day - 10, 52, 6);
      if (n > 0) for (let i = 0; i < 5; i++) { const h = (30 + 20 * Math.sin(luaT * 9 + i * 2)) * n, x = cx - 20 + i * 10;
        const gl = c.createLinearGradient(0, day - 10 - h, 0, day - 10); gl.addColorStop(0, "rgba(255,230,120,0)"); gl.addColorStop(.5, "rgba(255,170,40,.85)"); gl.addColorStop(1, "rgba(230,70,20,.95)");
        c.fillStyle = gl; c.beginPath(); c.moveTo(x - 6, day - 10); c.quadraticCurveTo(x - 4, day - 10 - h * .6, x, day - 10 - h); c.quadraticCurveTo(x + 4, day - 10 - h * .6, x + 6, day - 10); c.fill(); } }
    // phân tử khí (mật độ không đổi khi bịt kín, tốc độ theo nhiệt độ)
    c.fillStyle = "rgba(30,80,160,.55)";
    const vt = Math.sqrt(T() / T0);
    for (let i = 0; i < 46; i++) { const ax = (i * 73.1) % 1, ay = (i * 37.7) % 1, ph = luaT * vt * (0.6 + ax);
      const x = cx - rc + 10 + ((ax * 2 * (rc - 10) + 40 * Math.sin(ph + i)) % (2 * (rc - 10)) + 2 * (rc - 10)) % (2 * (rc - 10)), y = ry + 30 + ((ay * (cao - 50) + 30 * Math.cos(ph * 1.3 + i)) % (cao - 50) + (cao - 50)) % (cao - 50);
      c.beginPath(); c.arc(x, y, 2.2, 0, 7); c.fill(); }
    c.restore();
    // quả trứng
    const ty = ry - coDai - 26 + yTrung, ep = trangThai === 2 && yTrung < 60 ? 1 - 0.28 * Math.sin(Math.PI * Math.min(1, yTrung / 60)) : 1;
    if (trangThai > 0) {
      MP.bong(c, .6); const ge = c.createRadialGradient(cx - 8, ty - 10, 2, cx, ty, 34); ge.addColorStop(0, "#fff4e6"); ge.addColorStop(.6, "#f1d2ac"); ge.addColorStop(1, "#b98a5a");
      c.fillStyle = ge; c.beginPath(); c.ellipse(cx, ty, 24 * ep, 32 / Math.sqrt(ep), 0, 0, 7); c.fill(); MP.bong(c, 0);
    } else {
      const ge = c.createRadialGradient(470, day - 40, 2, 478, day - 32, 34); ge.addColorStop(0, "#fff4e6"); ge.addColorStop(.6, "#f1d2ac"); ge.addColorStop(1, "#b98a5a");
      MP.bong(c, .6); c.fillStyle = ge; c.beginPath(); c.ellipse(478, day - 32, 24, 32, 0, 0, 7); c.fill(); MP.bong(c, 0);
    }
    // mũi tên lực
    if (trangThai === 1 || trangThai === 2) { const L = Math.min(110, F() * 5);
      if (L > 4) { c.strokeStyle = "#c92a2a"; c.fillStyle = "#c92a2a"; c.lineWidth = 4; const y1 = ty - 80; c.beginPath(); c.moveTo(cx + 46, y1); c.lineTo(cx + 46, y1 + L); c.stroke();
        c.beginPath(); c.moveTo(cx + 38, y1 + L); c.lineTo(cx + 54, y1 + L); c.lineTo(cx + 46, y1 + L + 12); c.fill(); c.lineWidth = 1;
        c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("F = " + chu(F(), 1) + " N", cx + 60, y1 + L / 2 + 4); } }
    // nhiệt kế + áp kế
    c.textAlign = "left"; c.font = "13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#132a4a";
    const dong = [MP.t("Nhiệt độ khí", "Air temperature") + ": " + chu(T() - 273, 0) + " °C", MP.t("Áp suất trong chai", "Pressure inside") + ": " + chu(p(), 1) + " kPa", MP.t("Áp suất ngoài", "Outside") + ": " + chu(P0, 1) + " kPa"];
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.88)"; c.beginPath(); c.roundRect(400, 150, 226, 74, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; dong.forEach(function (d, i) { c.fillText(d, 410, 172 + i * 22, 208); });
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Trứng chui vào chai", "Egg into a bottle"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 48, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("p/T = hằng số", W - 116, 72); c.fillText("F = (p₀ − p)·S", W - 116, 98);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 220);
    const pp = ghi.map(function (r) { return [r[0], r[2]]; });
    MP.doThi(c, { x: 56, y: 16, w: 560, h: 160 }, { xMin: 0, xMax: Math.max(5, Math.ceil(tg)), yMin: 0, yMax: Math.max(20, Math.ceil(F() / 5) * 5 + 5), tenX: "t (s)", tenY: "F (N)" },
      [{ diem: [[0, F0], [Math.max(5, Math.ceil(tg)), F0]], mau: "#868e96", day: 1.5, net: [6, 4] }, { diem: pp, mau: "#c92a2a", day: 2.5 }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Lực giữ trứng F₀ = 8 N", "Holding force F₀ = 8 N"), 70, 206);
  }
  function capNhat() {
    $("tn-ra").textContent = chu(+$("tn").value, 0) + " °C"; $("dk-ra").textContent = chu(+$("dk").value, 1) + " cm";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Tiết diện miệng chai", "Neck area"), chu(S() * 1e4, 1) + " cm²") + o(hai("Lực đẩy lớn nhất có thể", "Largest possible push"), chu((P0 - P0 * T0 / Tn()) * 1000 * S(), 1) + " N");
    let kq;
    if (trangThai === 0) kq = hai("Không khí trong chai đã được giấy cháy làm nóng tới " + chu(Tn() - 273, 0) + " °C. Đặt trứng lên để bịt kín miệng chai.", "Burning paper has heated the air in the bottle to " + chu(Tn() - 273, 0) + " °C. Put the egg on to seal the neck.");
    else if (trangThai === 1) kq = hai("Lửa tắt, khí nguội dần nhưng không thoát ra được nên áp suất trong chai giảm. Không khí bên ngoài ép trứng xuống.", "The flame goes out and the air cools, but it cannot escape, so the pressure inside drops. The outside air pushes the egg down.");
    else if (trangThai === 2 || trangThai === 4) kq = hai("Lực đẩy vượt quá lực giữ, quả trứng bị ép dài ra và chui tọt vào chai.", "The push beats the holding force, so the egg squeezes and pops into the bottle.");
    else kq = hai("Khí nguội hẳn mà lực đẩy vẫn nhỏ hơn 8 N, trứng nằm yên trên miệng chai. Hãy làm nóng khí nhiều hơn hoặc dùng chai miệng rộng hơn.", "The air has cooled but the push stays below 8 N, so the egg stays on the neck. Heat the air more or use a wider neck.");
    $("kq").innerHTML = kq;
  }
  ["tn", "dk"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (trangThai >= 3) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); ve(); veDo(); });
  (function hoat() { luaT += 0.016; if (!chay) ve(); requestAnimationFrame(hoat); })();
  datLai();
})();
