/* Đo suất điện động và điện trở trong của pin (Vật lí 11, Bài 26). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const PIN = [{ E: 1.55, r: 0.80 }, { E: 1.45, r: 2.60 }, { E: 3.10, r: 1.60 }], R0 = 4.0, MAU = ["#c8441b", "#2a5d8f", "#0b7a75"];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 340), ctxDt = MP.ve(dt, 640, 280), pha = 0, truoc = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const pin = function () { return $("pin").selectedIndex; }, R = function () { return +$("R").value; }, dong = function () { return $("K").checked; };
  function doc() {
    const p = PIN[pin()], I = dong() ? p.E / (R() + R0 + p.r) : 0;
    return { I: I, U: dong() ? p.E - I * p.r : p.E };
  }
  // khung mạch: trái 70, phải 430, trên 110, dưới 280
  const L = 70, P = 430, T = 110, D = 280;
  function day(c, pts) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); }
  function dongHoTron(c, x, y, chu, mau) {
    MP.bong(c, .6); const g = c.createRadialGradient(x - 6, y - 6, 2, x, y, 22); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#dfe6ee");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 21, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = mau; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 21, 0, 7); c.stroke(); c.lineWidth = 1;
    c.fillStyle = mau; c.font = "700 20px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu, x, y + 7);
  }
  function lcd(c, x, y, ten, gt, donVi, mau) {
    MP.bong(c, .5); c.fillStyle = "#2b3440"; c.beginPath(); c.roundRect(x, y, 170, 92, 12); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#c9d8b6"; c.beginPath(); c.roundRect(x + 12, y + 26, 146, 52, 6); c.fill();
    c.fillStyle = "#e7edf3"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(ten, x + 14, y + 18, 128);
    c.fillStyle = mau; c.beginPath(); c.arc(x + 154, y + 13, 5, 0, 7); c.fill();
    c.fillStyle = "#1d2a1a"; c.font = "700 30px Consolas, 'Courier New', monospace"; c.textAlign = "right"; c.fillText(gt, x + 122, y + 63, 106);
    c.font = "700 16px 'Be Vietnam Pro', Arial"; c.fillText(donVi, x + 150, y + 62);
  }
  function ve() {
    const c = ctx, d = doc(), p = PIN[pin()];
    MP.nen(c, 640, 340);
    c.strokeStyle = "#3b434c"; c.lineWidth = 3; c.lineCap = "round";
    // dây chính: pin ở trên, khoá K bên trái, ampe kế + R0 + biến trở ở dưới
    day(c, [[245, T], [L, T], [L, 175]]); day(c, [[L, 215], [L, D], [128, D]]); day(c, [[172, D], [210, D]]);
    day(c, [[270, D], [310, D]]); day(c, [[390, D], [P, D], [P, T], [275, T]]);
    // vôn kế mắc hai cực pin
    day(c, [[200, T], [200, 50], [238, 50]]); day(c, [[282, 50], [320, 50], [320, T]]);
    c.fillStyle = "#3b434c"; [[200, T], [320, T]].forEach(function (q) { c.beginPath(); c.arc(q[0], q[1], 5, 0, 7); c.fill(); });
    // pin: vạch dài (+) bên trái, vạch ngắn (−) bên phải
    c.lineWidth = 3; day(c, [[250, T - 22], [250, T + 22]]); c.lineWidth = 7; day(c, [[268, T - 11], [268, T + 11]]); c.lineWidth = 3;
    c.fillStyle = "#17283b"; c.font = "600 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText("+", 240, T - 26); c.fillText("−", 278, T - 26);
    c.font = "italic 700 16px 'Cambria Math', Cambria, serif"; c.fillText("E, r", 259, T + 44);
    // khoá K
    c.beginPath(); c.arc(L, 175, 4, 0, 7); c.fill(); c.beginPath(); c.arc(L, 215, 4, 0, 7); c.fill();
    if (dong()) day(c, [[L, 175], [L, 215]]); else day(c, [[L, 215], [L - 24, 181]]);
    c.font = "italic 700 16px 'Cambria Math', Cambria, serif"; c.textAlign = "right"; c.fillText("K", L - 14, 202);
    // ampe kế, R0, biến trở
    dongHoTron(c, 150, D, "A", "#c8441b"); dongHoTron(c, 260, 50, "V", "#2a5d8f");
    c.fillStyle = "#f6efe0"; c.strokeStyle = "#3b434c"; c.lineWidth = 3;
    c.beginPath(); c.rect(210, D - 12, 60, 24); c.fill(); c.stroke(); c.beginPath(); c.rect(310, D - 12, 80, 24); c.fill(); c.stroke();
    c.lineWidth = 2.5; c.strokeStyle = "#8a3fb0"; c.fillStyle = "#8a3fb0"; day(c, [[300, D + 30], [398, D - 26]]);
    c.beginPath(); c.moveTo(404, D - 30); c.lineTo(388, D - 26); c.lineTo(397, D - 15); c.fill();
    c.fillStyle = "#17283b"; c.textAlign = "center"; c.font = "italic 700 16px 'Cambria Math', Cambria, serif";
    c.fillText("R₀ = " + f(R0, 1) + " Ω", 240, D + 36); c.fillText("R = " + f(R(), 0) + " Ω", 350, D - 22);
    c.lineWidth = 1; c.lineCap = "butt";
    // electron/dòng điện chạy theo chiều quy ước: từ cực + qua mạch ngoài về cực −
    if (dong()) {
      const vong = [[245, T], [L, T], [L, D], [P, D], [P, T], [275, T]], dai = [];
      let tong = 0; for (let i = 1; i < vong.length; i++) { const l = Math.hypot(vong[i][0] - vong[i - 1][0], vong[i][1] - vong[i - 1][1]); dai.push(l); tong += l; }
      c.fillStyle = "#f2b233";
      for (let s = pha % 34; s < tong; s += 34) {
        let k = 0, u = s; while (u > dai[k]) { u -= dai[k]; k++; }
        const a = vong[k], b = vong[k + 1], t = u / dai[k];
        c.beginPath(); c.arc(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 3.5, 0, 7); c.fill();
      }
    }
    // hai đồng hồ số
    lcd(c, 458, 60, MP.t("Vôn kế", "Voltmeter"), f(d.U, 2), "V", "#2a5d8f");
    lcd(c, 458, 172, MP.t("Ampe kế", "Ammeter"), f(d.I, 3), "A", "#c8441b");
    c.fillStyle = "#4a5a6b"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    MP.t(dong() ? "Khoá K đóng: có dòng điện" : "Khoá K mở: vôn kế chỉ ≈ E", dong() ? "Switch K closed: current flows" : "Switch K open: voltmeter reads ≈ E").split(" / ").forEach(function (dong1, i) { c.fillText(dong1, 458, 286 + i * 16, 176); });
    c.textAlign = "left";
  }
  function vong(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    if (dong()) pha += h * doc().I * 260;
    ve(); requestAnimationFrame(vong);
  }
  function ghi() {
    if (!dong()) { $("kq").innerHTML = "<span class='vi'>Đóng khoá K trước khi ghi số đo.</span><span class='en'>Close switch K before recording a reading.</span>"; return; }
    const d = doc(), I = Math.round(MP.gauss(d.I, d.I * 0.004) * 1000) / 1000, U = Math.round(MP.gauss(d.U, 0.004) * 100) / 100;
    du.push({ pin: pin(), R: R(), I: I, U: U }); $("kq").textContent = ""; bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), String(d.pin + 1), f(d.R, 0), f(d.I, 3), f(d.U, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 280);
    const ds = [], chu = [];
    let iMax = 0.2, uMax = 1.8;
    du.forEach(function (d) { iMax = Math.max(iMax, d.I * 1.15); uMax = Math.max(uMax, PIN[d.pin].E * 1.12); });
    iMax = Math.ceil(iMax * 20) / 20; uMax = Math.ceil(uMax * 2) / 2;
    [0, 1, 2].forEach(function (k) {
      const r = du.filter(function (d) { return d.pin === k; }); if (!r.length) return;
      const xs = r.map(function (d) { return d.I; }), ys = r.map(function (d) { return d.U; });
      ds.push({ kieu: "diem", diem: xs.map(function (x, i) { return [x, ys[i]]; }), mau: MAU[k], r: 5 });
      const khac = xs.some(function (x) { return Math.abs(x - xs[0]) > 0.005; });
      if (r.length >= 2 && khac) {
        const q = MP.hoiQuy(xs, ys), iCat = Math.min(iMax, Math.max(0, q.b / -q.a));
        ds.unshift({ kieu: "duong", diem: [[0, q.b], [iCat, q.b + q.a * iCat]], mau: MAU[k], net: [6, 4] });
        chu.push(MP.t("Pin " + (k + 1), "Cell " + (k + 1)) + ": E ≈ " + f(q.b, 2) + " V; r ≈ " + f(-q.a, 2) + " Ω");
      }
    });
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 222 }, { xMin: 0, xMax: iMax, soLeX: 2, yMin: 0, yMax: uMax, soLeY: 1, tenX: "I (A)", tenY: "U (V)" }, ds);
    $("kq-dt").innerHTML = chu.length ? "<b>" + chu.join("<br>") + "</b><br><span class='vi'>E là giao điểm của đường thẳng với trục U (I = 0); r là độ lớn hệ số góc.</span><span class='en'>E is where the line meets the U axis (I = 0); r is the size of the gradient.</span>"
      : "<span class='vi'>Ghi ít nhất hai số đo với hai giá trị R khác nhau để vẽ đường U = E − r·I.</span><span class='en'>Record at least two readings with different values of R to draw the line U = E − r I.</span>";
  }
  function nhan() { $("R-ra").textContent = f(R(), 0) + " Ω"; }
  $("R").addEventListener("input", nhan);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 340); ctxDt = MP.ve(dt, 640, 280); bang(); });
  nhan(); bang(); truoc = performance.now(); requestAnimationFrame(vong);
})();
