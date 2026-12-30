/* Áp suất chất lỏng và lực đẩy Archimedes (Vật lí 10, Bài 34; ôn HSG THCS). Hình 3D trên canvas 2D (ba-chieu.js).
   p = pₐ + ρgh; F_A = ρ_l·g·V_chìm. g = 9,8 m/s², pₐ = 1,013·10⁵ Pa. Bể rộng nên bỏ qua mực chất lỏng dâng lên. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.8, PA = 1.013e5, W = 640, H = 400, MAT = 26; // mặt thoáng ở độ cao 26 cm so với đáy bể
  const LONG = [["Nước", "Water", 1000, "rgba(70,150,220,"], ["Dầu ăn", "Cooking oil", 800, "rgba(225,180,40,"], ["Nước biển", "Seawater", 1030, "rgba(40,120,170,"], ["Thuỷ ngân", "Mercury", 13600, "rgba(150,155,165,"]];
  const VAT = [["Nhôm", "Aluminium", 2700, "#c9ced6", "#7d8794"], ["Sắt", "Iron", 7800, "#8a8f98", "#3f444c"], ["Đồng", "Copper", 8900, "#e08a4a", "#8a4512"], ["Gỗ", "Wood", 600, "#c89b5e", "#7a5528"]];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 260);
  const cam = BC.mayQuay(cv, { cx: 300, cy: 205, k: 5.3, yaw: 0.45, pitch: 0.3, f: 120 });
  cam.tuXoay = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tinh() {
    const L = LONG[$("cl").selectedIndex], V = VAT[$("vat").selectedIndex], Vc = +$("V").value, a = Math.cbrt(Vc), h = +$("h").value, d = +$("d").value;
    const P = V[2] * Vc * 1e-6 * G;
    let chim = Math.max(0, Math.min(a, d)), Vch = a * a * chim, FA = L[2] * G * Vch * 1e-6, noi = false;
    if (FA > P) { // vật nhẹ hơn chất lỏng: nổi lên tới vị trí cân bằng F_A = P, dây chùng
      chim = P / (L[2] * G * a * a * 1e-6); Vch = a * a * chim; FA = P; noi = true;
    }
    return { L: L, V: V, Vc: Vc, a: a, h: h, d: noi ? chim : d, P: P, Vch: Vch, FA: FA, F: Math.max(0, P - FA), noi: noi, p: PA + L[2] * G * h / 100 };
  }
  function da(c, pts, mau, net) { c.beginPath(); pts.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); if (mau) { c.fillStyle = mau; c.fill(); } if (net) { c.strokeStyle = net; c.stroke(); } }
  function hop(P, x0, x1, y0, y1, z0, z1) { // 6 mặt của hộp, mỗi mặt kèm độ sâu trung bình để vẽ từ xa tới gần
    const v = function (x, y, z) { return P(x, y, z); };
    const m = [
      [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
      [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]],
      [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]];
    return m.map(function (q, i) { const p = q.map(function (r) { return v(r[0], r[1], r[2]); }); return { p: p, z: p.reduce(function (s, r) { return s + r.z; }, 0) / 4, i: i }; });
  }
  function ve() {
    const s = tinh(), c = ctx, P = function (x, y, z) { return cam.chieu(x, y - 32, z); };
    MP.nen(c, W, H);
    // bàn
    da(c, [P(-30, 0, -16), P(30, 0, -16), P(30, 0, 16), P(-30, 0, 16)], "rgba(150,120,90,.18)", "rgba(23,40,59,.2)");
    // bể kính 40 × 30 × 20 cm: mặt sau, chất lỏng, vật, mặt trước
    const be = hop(P, -20, 20, 0, 30, -10, 10).sort(function (a, b) { return b.z - a.z; });
    const sau = be.slice(0, 3), truoc = be.slice(3);
    sau.forEach(function (m) { da(c, m.p, "rgba(200,225,240,.25)", "rgba(23,40,59,.35)"); });
    const long = hop(P, -20, 20, 0, MAT, -10, 10).sort(function (a, b) { return b.z - a.z; });
    long.slice(0, 3).forEach(function (m) { da(c, m.p, s.L[3] + ".18)", null); });
    // đầu dò áp suất ở độ sâu h, ống dẫn lên đồng hồ
    const yd = MAT - s.h, D = P(-10, yd, 0), O = P(-10, 40, 0);
    c.strokeStyle = "#3f444c"; c.lineWidth = 3; c.beginPath(); c.moveTo(D.X, D.Y); c.lineTo(O.X, O.Y); c.stroke(); c.lineWidth = 1;
    BC.cau(c, D.X, D.Y, 6 * D.s, "#2a5d8f", "#0f2c4a", cam.phang);
    // đồng hồ áp suất
    c.fillStyle = "#17283b"; c.beginPath(); c.roundRect(O.X - 46, O.Y - 30, 92, 30, 6); c.fill();
    c.fillStyle = "#7df0c8"; c.font = "600 14px 'Courier New', monospace"; c.textAlign = "center"; c.fillText(f(s.p / 1000, 2) + " kPa", O.X, O.Y - 10);
    // độ sâu h
    const M0 = P(-14, MAT, 0), M1 = P(-14, yd, 0);
    c.strokeStyle = "#0b7a75"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(M0.X, M0.Y); c.lineTo(M1.X, M1.Y); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#0b7a75"; c.font = "italic 600 13px Cambria, serif"; c.textAlign = "right"; c.fillText("h = " + f(s.h, 1) + " cm", Math.min(M0.X, M1.X) - 6, (M0.Y + M1.Y) / 2);
    // vật hình lập phương treo vào lực kế
    const a = s.a, yb = MAT - s.d, xv = 8;
    const vat = hop(P, xv - a / 2, xv + a / 2, yb, yb + a, -a / 2, a / 2).sort(function (m, n) { return n.z - m.z; });
    vat.slice(3).forEach(function (m) { da(c, m.p, m.i === 4 ? s.V[3] : s.V[4], "rgba(0,0,0,.35)"); });
    // dây và lực kế
    const T = P(xv, yb + a, 0), K0 = P(xv, 44, 0), K1 = P(xv, 58, 0);
    c.strokeStyle = s.F > 0 ? "#17283b" : "rgba(23,40,59,.4)"; c.beginPath(); c.moveTo(T.X, T.Y);
    if (s.F > 0) c.lineTo(K0.X, K0.Y); else { c.quadraticCurveTo(T.X + 10, (T.Y + K0.Y) / 2, K0.X, K0.Y); }
    c.stroke();
    c.fillStyle = "#e9edf2"; c.strokeStyle = "#17283b"; c.beginPath(); c.roundRect(K0.X - 12, K1.Y, 24, K0.Y - K1.Y, 5); c.fill(); c.stroke();
    // thang chia lực kế 0 – 1 N, vạch 0,1 N; kim chỉ số đo
    const Fmax = Math.max(1, Math.ceil(s.P * 1.2)), cao = K0.Y - K1.Y - 10;
    c.fillStyle = "#17283b"; c.font = "9px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let i = 0; i <= 10; i++) { const y = K1.Y + 5 + cao * i / 10; c.fillRect(K0.X - 6, y, i % 5 ? 5 : 9, 1); if (i % 5 === 0) c.fillText(f(Fmax * i / 10, 1), K0.X + 14, y + 3); }
    const yk = K1.Y + 5 + cao * Math.min(1, s.F / Fmax);
    c.fillStyle = "#c8441b"; c.fillRect(K0.X - 10, yk - 1.5, 20, 3);
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#c8441b"; c.fillText("F = " + f(s.F, 2) + " N", K0.X + 40, (K0.Y + K1.Y) / 2);
    c.fillStyle = "#17283b"; c.strokeStyle = "#17283b"; const Tr = P(xv, 64, 0); c.beginPath(); c.moveTo(K1.X, K1.Y); c.lineTo(Tr.X, Tr.Y); c.stroke();
    // mặt trên của chất lỏng và các mặt trước
    long.slice(3).forEach(function (m) { da(c, m.p, s.L[3] + (m.i === 4 ? ".30)" : ".22)"), m.i === 4 ? s.L[3] + ".9)" : null); });
    truoc.forEach(function (m) { da(c, m.p, "rgba(255,255,255,.06)", "rgba(23,40,59,.55)"); });
    if (s.noi) { c.fillStyle = "#0b7a75"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Vật nổi: F_A = P, dây chùng", "The block floats: F_A = W, the string is slack"), T.X, T.Y - 40); }
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Kéo trên hình để xoay. Bể kính 40 × 30 × 20 cm, g = 9,8 m/s², pₐ = 1,013·10⁵ Pa.", "Drag to turn. Glass tank 40 × 30 × 20 cm, g = 9.8 m/s², pₐ = 1.013×10⁵ Pa."), 12, 18, 616);
    soLieu(s);
  }
  function soLieu(s) {
    const ds = [["p = pₐ + ρgh", f(s.p, 0).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " Pa"], ["ρgh", f(s.L[2] * G * s.h / 100, 0) + " Pa"], [MP.t("Trọng lượng P", "Weight W"), f(s.P, 2) + " N"],
      [MP.t("Số chỉ lực kế F", "Spring balance F"), f(s.F, 2) + " N"], ["F_A = P − F", f(Math.min(s.FA, s.P), 2) + " N"], [MP.t("V chìm", "V submerged"), f(s.Vch, 1) + " cm³"]];
    const el = $("so-lieu"); el.textContent = "";
    ds.forEach(function (q) { const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); el.appendChild(d); });
  }
  function nhan() {
    $("h-ra").textContent = f(+$("h").value, 1) + " cm"; $("V-ra").textContent = $("V").value + " cm³"; $("d-ra").textContent = f(+$("d").value, 1) + " cm";
  }
  function doThi() {
    const s = tinh(), cac = [];
    LONG.forEach(function (L, i) { if (i === 3 && s.L !== L) return; cac.push({ kieu: "duong", diem: [[0, PA / 1000], [26, (PA + L[2] * G * 0.26) / 1000]], mau: i === $("cl").selectedIndex ? "#c8441b" : "#c3ccd6", day: i === $("cl").selectedIndex ? 2.5 : 1.5 }); });
    const diem = du.filter(function (z) { return z.loai === "p"; }).map(function (z) { return [z.x, z.do / 1000]; });
    if (diem.length) cac.push({ kieu: "diem", diem: diem, mau: "#2a5d8f", r: 5 });
    const yMax = s.L[2] > 2000 ? 140 : 104.5, yMin = 101;
    MP.nenDoThi(ctxDt, W, 260);
    MP.doThi(ctxDt, { x: 70, y: 14, w: 550, h: 200 }, { xMin: 0, xMax: 26, yMin: yMin, yMax: yMax, soLeX: 0, soLeY: 1, tenX: "h (cm)", tenY: "p (kPa)" }, cac);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Đường đỏ: chất lỏng đang chọn; đường xám: các chất lỏng khác. Chấm xanh: áp suất đã ghi.", "Red line: the chosen liquid; grey lines: the others. Blue dots: recorded pressures."), 70, 250, 550);
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), z.loai === "p" ? "p" : "F_A", MP.t(z.L[0], z.L[1]), f(z.x, 1) + (z.loai === "p" ? " cm" : " cm³"), z.loai === "p" ? f(z.do, 0).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " Pa" : f(z.do, 2) + " N", z.loai === "p" ? f(z.lt, 0).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " Pa" : f(z.lt, 2) + " N"]
        .forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    const fa = du.filter(function (z) { return z.loai === "F"; });
    let vi = "Ghi áp suất ở vài độ sâu, rồi nhúng vật dần vào chất lỏng và ghi lực đẩy.", en = "Record the pressure at a few depths, then lower the block step by step and record the upthrust.";
    if (fa.length) { const z = fa[fa.length - 1]; vi = "F_A = P − F = " + f(z.do, 2) + " N, bằng ρgV_chìm = " + f(z.lt, 2) + " N: lực đẩy Archimedes bằng trọng lượng phần chất lỏng bị vật chiếm chỗ."; en = "F_A = W − F = " + f(z.do, 2) + " N, equal to ρgV = " + f(z.lt, 2) + " N: the upthrust equals the weight of the liquid the block pushes aside."; }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
    doThi();
  }
  ["h", "V", "d"].forEach(function (id) { $(id).addEventListener("input", function () { nhan(); doThi(); }); });
  ["cl", "vat"].forEach(function (id) { $(id).addEventListener("change", doThi); });
  $("ghip").addEventListener("click", function () { const s = tinh(); du.push({ loai: "p", L: s.L, x: s.h, do: Math.round(s.p / 10) * 10, lt: PA + s.L[2] * G * s.h / 100 }); bang(); });
  $("ghif").addEventListener("click", function () { const s = tinh(); du.push({ loai: "F", L: s.L, x: s.Vch, do: Math.round((s.P - s.F) * 100) / 100, lt: s.FA }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 260); doThi(); });
  function chay() { ve(); requestAnimationFrame(chay); }
  nhan(); nut2D(); bang(); requestAnimationFrame(chay);
})();
