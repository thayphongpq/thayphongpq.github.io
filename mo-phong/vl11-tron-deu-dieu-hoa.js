/* Hình chiếu của chuyển động tròn đều là dao động điều hoà (Vật lí 11, Bài 1, 2, 3). Tự viết cho Góc Lý - Tin.
   Điểm M chuyển động tròn đều trên đường tròn bán kính A với tốc độ góc ω. Hình chiếu của M lên trục Ox dao động điều hoà:
   x = A·cos(ωt + φ), v = −ωA·sin(ωt + φ), a = −ω²x. Con lắc lò xo có cùng biên độ và tần số chuyển động trùng khớp với hình chiếu. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 440, CX = 260, CY = 140, YL = 352, PXM = 2.4; // 1 cm = 2,4 px
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220), tg = 0, chay = true, truoc = 0, du = [];
  const A = function () { return +$("a").value; }, f = function () { return +$("f").value; }, phi = function () { return +$("phi").value * Math.PI / 180; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const w = function () { return 2 * Math.PI * f(); };
  function trangThai() { const g = w() * tg + phi(); return { g: g, x: A() * Math.cos(g), v: -w() * A() * Math.sin(g), a: -w() * w() * A() * Math.cos(g) }; }
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    if (chay) { tg += h; const s = trangThai(); du.push([tg, s.x, s.v / w(), s.a / (w() * w())]); while (du.length && du[0][0] < tg - 3 / f()) du.shift(); ve(); veDoThi(); capNhat(); }
    requestAnimationFrame(lap);
  }
  function muiTen(c, x1, y1, x2, y2, mau, nhan) {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 4) return;
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * 8, y2 - uy * 8); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * 11 - uy * 6, y2 - uy * 11 + ux * 6); c.lineTo(x2 - ux * 11 + uy * 6, y2 - uy * 11 - ux * 6); c.closePath(); c.fill();
    if (nhan) { c.font = "italic 700 14px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText(nhan, x2 + ux * 12, y2 + uy * 12 + 4); }
  }
  function ve() {
    const c = ctx, s = trangThai(), R = A() * PXM;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(470, 160, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 545, 200);
    // đường tròn và điểm M
    c.strokeStyle = "rgba(19,42,74,.35)"; c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, R, 0, 7); c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "rgba(19,42,74,.25)"; c.beginPath(); c.moveTo(CX - R - 30, CY); c.lineTo(CX + R + 30, CY); c.stroke();
    const mx = CX + s.x * PXM, my = CY - A() * Math.sin(s.g) * PXM;
    c.strokeStyle = "rgba(19,42,74,.6)"; c.beginPath(); c.moveTo(CX, CY); c.lineTo(mx, my); c.stroke();
    c.strokeStyle = "#132a4a"; c.lineWidth = 1.5; const gm = ((s.g % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); c.beginPath(); c.arc(CX, CY, 22, -gm, 0); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#132a4a"; c.font = "italic 14px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("ωt + φ", CX + 26, CY - 8);
    MP.bong(c, .6); c.fillStyle = "#e8590c"; c.beginPath(); c.arc(mx, my, 9, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText("M", mx + 12, my - 8);
    // đường chiếu xuống
    c.strokeStyle = "rgba(232,89,12,.6)"; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(mx, my); c.lineTo(mx, YL - 22); c.stroke(); c.setLineDash([]);
    // con lắc lò xo
    const xT = 40; MP.kimLoai(c, xT - 14, YL - 60, 14, 80, false);
    c.fillStyle = "#56606c"; c.fillRect(xT - 14, YL + 20, W - 40, 8);
    const xv = mx - 22, n = 14; c.strokeStyle = "#495057"; c.lineWidth = 2; c.beginPath(); c.moveTo(xT, YL);
    for (let k = 1; k < n; k++) c.lineTo(xT + (xv - xT) * k / n, YL + (k % 2 ? -12 : 12)); c.lineTo(xv, YL); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .7); const gk = c.createLinearGradient(0, YL - 22, 0, YL + 20); gk.addColorStop(0, "#e7b75a"); gk.addColorStop(1, "#8a5a12"); c.fillStyle = gk; c.beginPath(); c.roundRect(xv, YL - 22, 44, 42, 5); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#1b2430"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("m", xv + 22, YL + 4);
    // trục toạ độ dưới con lắc
    c.strokeStyle = "#132a4a"; c.beginPath(); c.moveTo(CX - R - 20, YL + 44); c.lineTo(CX + R + 30, YL + 44); c.stroke();
    c.fillStyle = "#132a4a"; c.font = "11px 'Be Vietnam Pro', Arial";
    [[-1, "−A"], [0, "O"], [1, "A"]].forEach(function (q) { const x = CX + q[0] * R; c.fillRect(x, YL + 40, 1, 8); c.fillText(q[1], x, YL + 60); });
    c.fillText("x", CX + R + 36, YL + 48);
    c.fillStyle = "#e8590c"; c.beginPath(); c.arc(mx, YL + 44, 4, 0, 7); c.fill();
    // vectơ
    if ($("vec").checked) {
      const kv = 0.9 / w() * PXM * 1.0, ka = 0.6 / (w() * w()) * PXM;
      const vx = -w() * A() * Math.sin(s.g), vy = -w() * A() * Math.cos(s.g); // vận tốc của M (toạ độ màn hình y hướng xuống)
      muiTen(c, mx, my, mx + vx * kv, my + vy * kv, "#2f9e44", "v");
      muiTen(c, mx, my, mx + (CX - mx) * ka * w() * w() / PXM, my + (CY - my) * ka * w() * w() / PXM, "#c92a2a", "a");
      muiTen(c, xv + 22, YL - 34, xv + 22 + s.v * kv, YL - 34, "#2f9e44", "");
      muiTen(c, xv + 22, YL - 46, xv + 22 + s.a * ka, YL - 46, "#c92a2a", "");
    }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Tròn đều ↔ điều hoà", "Circular ↔ harmonic"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 206, 46, 190, 80, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("x = A·cos(ωt + φ)", W - 111, 70, 176); c.fillText("v = −ωA·sin(ωt + φ)", W - 111, 94, 176); c.fillText("a = −ω²x", W - 111, 118, 176);
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 220);
    const T0 = Math.max(0, tg - 3 / f());
    const a = A();
    MP.doThi(c, { x: 56, y: 14, w: 560, h: 170 }, { xMin: T0, xMax: T0 + 3 / f(), yMin: -a * 1.15, yMax: a * 1.15, tenX: "t (s)", tenY: MP.t("x, v/ω, a/ω² (cm)", "x, v/ω, a/ω² (cm)"), soLeX: 1 },
      [{ diem: du.map(function (p) { return [p[0], p[1]]; }), mau: "#e8590c", day: 2.2, kieu: "duong" }, { diem: du.map(function (p) { return [p[0], p[2]]; }), mau: "#2f9e44", day: 1.6, kieu: "duong" }, { diem: du.map(function (p) { return [p[0], p[3]]; }), mau: "#c92a2a", day: 1.6, net: [5, 4], kieu: "duong" }]);
    c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillStyle = "#e8590c"; c.fillText("x", 600, 26); c.fillStyle = "#2f9e44"; c.fillText("v/ω", 584, 40); c.fillStyle = "#c92a2a"; c.fillText("a/ω²", 580, 54);
  }
  function capNhat() {
    $("a-ra").textContent = chu(A(), 0) + " cm"; $("f-ra").textContent = chu(f(), 2) + " Hz"; $("phi-ra").textContent = chu(+$("phi").value, 0) + "°";
    const s = trangThai(), o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Tần số góc", "Angular frequency"), "ω = " + chu(w(), 2) + " rad/s", "T = " + chu(1 / f(), 2) + " s") +
      o(hai("Li độ", "Displacement"), "x = " + chu(s.x, 1) + " cm") + o(hai("Vận tốc", "Velocity"), "v = " + chu(s.v, 0) + " cm/s", hai("lớn nhất ωA = ", "max ωA = ") + chu(w() * A(), 0) + " cm/s") +
      o(hai("Gia tốc", "Acceleration"), "a = " + chu(s.a / 100, 2) + " m/s²");
  }
  $("kq").innerHTML = hai("Hình chiếu của điểm chuyển động tròn đều lên một đường kính chuyển động giống hệt vật nặng của con lắc lò xo: đó là dao động điều hoà. Bán kính là biên độ A, tốc độ góc ω là tần số góc, góc ωt + φ là pha dao động. Gia tốc hướng tâm chiếu xuống trục cho a = −ω²x, luôn hướng về vị trí cân bằng.", "The shadow of a point in uniform circular motion on a diameter moves exactly like the mass on the spring: that is simple harmonic motion. The radius is the amplitude A, the angular speed ω is the angular frequency, and the angle ωt + φ is the phase. Projecting the centripetal acceleration onto the axis gives a = −ω²x, always pointing back to the centre.");
  ["a", "f", "phi"].forEach(function (id) { $(id).addEventListener("input", function () { du = []; capNhat(); ve(); veDoThi(); }); });
  $("vec").addEventListener("change", ve);
  $("dung").addEventListener("click", function () { chay = !chay; $("dung").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Chạy tiếp"; $("dung").querySelector(".en").textContent = chay ? "Pause" : "Resume"; });
  MP.khiDoiNgu(function () { capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
