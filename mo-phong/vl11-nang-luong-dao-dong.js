/* Năng lượng trong dao động điều hoà (Vật lí 11, Bài 5 và Bài 7). Con lắc lò xo nằm ngang, bỏ qua ma sát.
   x = A cos(ωt), v = −ωA sin(ωt), ω = √(k/m); Wđ = ½mv², Wt = ½kx², W = ½kA². Đơn vị SI, hiển thị cm và mJ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), t = 0, chay = true, truoc = null;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function k() { return +$("k").value; }
  function m() { return +$("m").value; }
  function A() { return +$("A").value / 100; }
  function w() { return Math.sqrt(k() / m()); }
  function T() { return 2 * Math.PI / w(); }
  function trangThai(tt) {
    const om = w(), a = A(), x = a * Math.cos(om * tt), v = -om * a * Math.sin(om * tt);
    return { x: x, v: v, Wd: 0.5 * m() * v * v, Wt: 0.5 * k() * x * x, W: 0.5 * k() * a * a };
  }
  const MAU = { Wd: "#2a5d8f", Wt: "#c8441b", W: "#0b7a75" };
  function veTren() {
    const c = ctx, s = trangThai(t), a = A();
    MP.nen(c, 640, 300);
    // con lắc lò xo, 1 cm = 12 px
    const PX = 1200, x0 = 230, yb = 110, xm = x0 + s.x * PX;
    MP.bong(c); MP.kimLoai(c, 20, yb + 18, 400, 7, true); c.fillStyle = "#3a4f66"; c.fillRect(20, 40, 12, 86); MP.bong(c, 0);
    const gL = c.createLinearGradient(0, yb - 26, 0, yb - 4); gL.addColorStop(0, "#9aa7b4"); gL.addColorStop(.5, "#3c4a59"); gL.addColorStop(1, "#9aa7b4");
    c.strokeStyle = gL; c.lineWidth = 2.6; c.lineJoin = "round"; c.beginPath(); c.moveTo(32, yb - 2);
    const cuoi = xm - 20, vong = 12;
    for (let i = 1; i <= vong * 2; i++) c.lineTo(32 + (cuoi - 32) * i / (vong * 2 + 1), yb - 2 + (i % 2 ? -9 : 9));
    c.lineTo(cuoi, yb - 2); c.stroke(); c.lineWidth = 1;
    const gV = c.createLinearGradient(xm - 20, yb - 22, xm + 20, yb + 18); gV.addColorStop(0, "#f07a4f"); gV.addColorStop(1, "#a3320f");
    MP.bong(c); c.fillStyle = gV; c.beginPath(); c.roundRect(xm - 20, yb - 22, 40, 40, 5); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("m", xm, yb + 3);
    c.strokeStyle = "#17283b"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x0, 40); c.lineTo(x0, 150); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#17283b"; c.font = "12px 'Be Vietnam Pro', Arial";
    [[-a, "−A"], [0, "O"], [a, "A"]].forEach(function (q) { c.fillRect(x0 + q[0] * PX, 138, 1, 8); c.fillText(q[1], x0 + q[0] * PX, 160); });
    // vectơ vận tốc
    if (Math.abs(s.v) > 1e-6) {
      const L = s.v / (w() * a) * 50, y = yb - 34;
      c.strokeStyle = c.fillStyle = "#2a5d8f"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(xm, y); c.lineTo(xm + L, y); c.stroke(); c.lineWidth = 1;
      if (Math.abs(L) > 6) { const d = Math.sign(L); c.beginPath(); c.moveTo(xm + L, y); c.lineTo(xm + L - d * 9, y - 5); c.lineTo(xm + L - d * 9, y + 5); c.fill(); }
      c.font = "italic 600 14px Cambria, serif"; c.fillText("v", xm + L + Math.sign(L) * 10, y - 6);
    }
    // thế năng theo li độ: parabol Wt = ½kx², đường W nằm ngang
    const g = { x: 40, y: 180, w: 380, h: 100 }, Wm = s.W;
    const X = function (x) { return g.x + g.w / 2 + x / a * (g.w / 2 - 10); }, Y = function (E) { return g.y + g.h - E / (Wm * 1.15) * g.h; };
    c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(g.x, g.y + g.h); c.lineTo(g.x + g.w, g.y + g.h); c.moveTo(X(0), g.y + g.h); c.lineTo(X(0), g.y); c.stroke();
    c.strokeStyle = MAU.Wt; c.lineWidth = 2; c.beginPath();
    for (let i = 0; i <= 100; i++) { const x = -a + 2 * a * i / 100, E = 0.5 * k() * x * x; if (i) c.lineTo(X(x), Y(E)); else c.moveTo(X(x), Y(E)); }
    c.stroke();
    c.strokeStyle = MAU.W; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(X(-a), Y(Wm)); c.lineTo(X(a), Y(Wm)); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
    // đoạn Wt (đỏ) và Wđ (xanh) tại li độ hiện tại
    c.lineWidth = 5; c.strokeStyle = MAU.Wt; c.beginPath(); c.moveTo(X(s.x), Y(0)); c.lineTo(X(s.x), Y(s.Wt)); c.stroke();
    c.strokeStyle = MAU.Wd; c.beginPath(); c.moveTo(X(s.x), Y(s.Wt)); c.lineTo(X(s.x), Y(s.W)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.beginPath(); c.arc(X(s.x), Y(s.Wt), 4, 0, 7); c.fill();
    c.font = "italic 13px Cambria, serif"; c.textAlign = "left"; c.fillText("x", g.x + g.w + 4, g.y + g.h + 4); c.fillText("E", X(0) + 6, g.y + 8);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText("−A", X(-a), g.y + g.h + 14); c.fillText("A", X(a), g.y + g.h + 14);
    // cột năng lượng
    const cot = [["Wđ", s.Wd, MAU.Wd, MP.t("Động năng", "Kinetic")], ["Wt", s.Wt, MAU.Wt, MP.t("Thế năng", "Potential")], ["W", s.W, MAU.W, MP.t("Cơ năng", "Total")]];
    const bx = 460, bw = 44, by = 270, bh = 210;
    c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(bx - 10, by); c.lineTo(bx + 3 * (bw + 14), by); c.stroke();
    cot.forEach(function (q, i) {
      const h = q[1] / (Wm * 1.1) * bh, x = bx + i * (bw + 14);
      MP.bong(c); c.fillStyle = q[2]; c.fillRect(x, by - h, bw, h); MP.bong(c, 0);
      c.fillStyle = "#17283b"; c.font = "italic 600 14px Cambria, serif"; c.fillText(q[0], x + bw / 2, by + 16);
      c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(f(q[1] * 1000, 1), x + bw / 2, by - h - 6);
    });
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Năng lượng (mJ)", "Energy (mJ)"), bx - 10, 30);
    c.fillText(MP.t("Hình lò xo phóng to: 1 cm vẽ thành 12 px", "Spring drawn enlarged: 1 cm = 12 px"), 40, 20);
  }
  function veDuoi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 240);
    const P = T(), W = 2 * P, tc = t % W, Wm = trangThai(0).W * 1000, ds = { Wd: [], Wt: [], W: [] }, mo = { Wd: [], Wt: [] };
    for (let i = 0; i <= 300; i++) {
      const tt = W * i / 300, s = trangThai(tt);
      mo.Wd.push([tt, s.Wd * 1000]); mo.Wt.push([tt, s.Wt * 1000]);
      if (tt <= tc) { ds.Wd.push([tt, s.Wd * 1000]); ds.Wt.push([tt, s.Wt * 1000]); }
    }
    const sc = trangThai(tc); ds.Wd.push([tc, sc.Wd * 1000]); ds.Wt.push([tc, sc.Wt * 1000]);
    const yM = Math.ceil(Wm * 1.15 / MP.buocDep(Wm * 1.15, 2)) * MP.buocDep(Wm * 1.15, 2);
    const ham = MP.doThi(c, { x: 60, y: 14, w: 560, h: 186 }, { xMin: 0, xMax: W, yMin: 0, yMax: yM, tenX: "t (s)", tenY: "E (mJ)", soLeX: 2, soLeY: yM < 10 ? 1 : 0 },
      [{ kieu: "duong", diem: mo.Wd, mau: "#d9dee4", day: 1.5 }, { kieu: "duong", diem: mo.Wt, mau: "#eedcd4", day: 1.5 },
       { kieu: "duong", diem: [[0, Wm], [W, Wm]], mau: MAU.W, day: 2 },
       { kieu: "duong", diem: ds.Wd, mau: MAU.Wd }, { kieu: "duong", diem: ds.Wt, mau: MAU.Wt }]);
    c.strokeStyle = "#17283b"; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(ham.X(tc), 14); c.lineTo(ham.X(tc), 200); c.stroke(); c.setLineDash([]);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    let x = 70; [["Wđ", MAU.Wd], ["Wt", MAU.Wt], ["W", MAU.W]].forEach(function (q) { c.fillStyle = q[1]; c.fillRect(x, 226, 14, 4); c.fillStyle = "#17283b"; c.fillText(q[0], x + 18, 232); x += 70; });
    c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("T = " + f(P, 3) + " s; Wđ và Wt biến đổi với chu kì T/2", "T = " + f(P, 3) + " s; KE and PE change with period T/2"), x + 10, 232);
  }
  function soLieu() {
    const s = trangThai(t), o = $("so-lieu"); o.textContent = "";
    [["t", f(t, 3) + " s"], ["x", f(s.x * 100, 2) + " cm"], ["v", f(s.v, 3) + " m/s"], ["Wđ = ½mv²", f(s.Wd * 1000, 2) + " mJ"], ["Wt = ½kx²", f(s.Wt * 1000, 2) + " mJ"], ["W = ½kA²", f(s.W * 1000, 2) + " mJ"]].forEach(function (q) {
      const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b");
      sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); o.appendChild(d);
    });
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.t, 3), f(z.x * 100, 2), f(z.v, 3), f(z.Wd * 1000, 2), f(z.Wt * 1000, 2), f((z.Wd + z.Wt) * 1000, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    let vi, en;
    if (!du.length) { vi = "Bấm Tạm dừng ở vài vị trí khác nhau rồi Ghi số đo. So sánh cột Wđ + Wt."; en = "Pause at a few different positions and record each one. Compare the KE + PE column."; }
    else {
      const z = du[du.length - 1], W = 0.5 * z.k * z.A * z.A * 1000;
      vi = "Wđ + Wt = " + f((z.Wd + z.Wt) * 1000, 2) + " mJ, bằng W = ½kA² = " + f(W, 2) + " mJ: bỏ qua ma sát thì cơ năng được bảo toàn.";
      en = "KE + PE = " + f((z.Wd + z.Wt) * 1000, 2) + " mJ, equal to W = ½kA² = " + f(W, 2) + " mJ: with no friction, mechanical energy is conserved.";
    }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  function nhan() {
    $("k-ra").textContent = $("k").value + " N/m"; $("m-ra").textContent = f(m(), 2) + " kg"; $("A-ra").textContent = $("A").value + " cm";
  }
  ["k", "m", "A"].forEach(function (id) { $(id).addEventListener("input", function () { nhan(); t = 0; }); });
  $("chay").addEventListener("click", function () {
    chay = !chay;
    $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : "<span class='vi'>Chạy tiếp</span><span class='en'>Play</span>";
  });
  $("ghi").addEventListener("click", function () { const s = trangThai(t); s.t = t; s.k = k(); s.A = A(); du.push(s); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); });
  function vong(ms) {
    if (truoc !== null && chay) t += Math.min(0.05, (ms - truoc) / 1000) * +$("toc").value;
    truoc = ms; veTren(); veDuoi(); soLieu(); requestAnimationFrame(vong);
  }
  nhan(); bang(); requestAnimationFrame(vong);
})();
