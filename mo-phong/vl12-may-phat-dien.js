/* Từ thông, cảm ứng điện từ, máy phát điện xoay chiều: e = NBSω sin ωt (Vật lí 12, Bài 16, 17).
   Hình 3D: khung dây quay giữa hai cực nam châm, kéo để xoay góc nhìn; nút Xem 2D vẽ hình phẳng như cũ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const CHAM = 5; // hình quay chậm 5 lần so với thực
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260), t = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const N = +$("n").value, B = +$("b").value, S = +$("s").value, n = +$("q").value, w = 2 * Math.PI * n, E0 = N * B * S * 1e-4 * w;
    return { N: N, B: B, S: S, n: n, w: w, E0: E0, E: E0 / Math.SQRT2, P0: N * B * S * 1e-4 };
  }
  const le = function (x) { return x < 1 ? 3 : x < 10 ? 2 : x < 100 ? 1 : 0; };
  function muiTen(c, x1, y1, x2, y2, mau, day) {
    const g = Math.atan2(y2 - y1, x2 - x1);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = day; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(g) * 7, y2 - Math.sin(g) * 7); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 11 * Math.cos(g - .4), y2 - 11 * Math.sin(g - .4)); c.lineTo(x2 - 11 * Math.cos(g + .4), y2 - 11 * Math.sin(g + .4)); c.fill();
  }
  /* Hình 3D: B hướng theo trục x (từ N sang S), khung dây quay quanh trục thẳng đứng y; pháp tuyến n = (cos a, 0, sin a). */
  const cam = BC.mayQuay(cv, { cx: 270, cy: 132, k: 34, yaw: 0.5, pitch: 0.3, f: 18 });
  cam.tuXoay = false;
  function hop3(c, x0, y0, z0, a, b, d, mau, toi) {
    const P = function (i, j, k) { return cam.chieu(x0 + i * a / 2, y0 + j * b / 2, z0 + k * d / 2); };
    const mat = [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, -1], [-1, 1, -1], [-1, 1, 1], [-1, -1, 1]], [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]]];
    mat.map(function (m) { const q = m.map(function (v) { return P(v[0], v[1], v[2]); }); return { q: q, z: q.reduce(function (s, p) { return s + p.z; }, 0) / 4 }; })
      .sort(function (u, v) { return v.z - u.z; }).forEach(function (m, i) {
        c.fillStyle = i >= 3 ? mau : toi; c.beginPath(); m.q.forEach(function (p, k) { if (k) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); }); c.closePath(); c.fill();
        c.strokeStyle = "rgba(0,0,0,.25)"; c.stroke();
      });
  }
  function canh3D(c, a) { // nam châm, đường sức, khung dây, vành khuyên; trả về điểm nối dây ra đèn
    const cuc = function (x, mau, toi, chu) { hop3(c, x, 0.2, 0, 1.6, 3.6, 3.0, mau, toi); const p = cam.chieu(x, 0.2, -1.55); c.fillStyle = "#fff"; c.font = "700 22px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu, p.X, p.Y + 8); };
    const n = [Math.cos(a), Math.sin(a)], u = [-Math.sin(a), Math.cos(a)], W = 1.6, H = 1.5;
    const zN = cam.chieu(-3.4, 0, 0).z, zS = cam.chieu(3.4, 0, 0).z;
    const veN = function () { cuc(-3.4, "#e0623a", "#a8401b", "N"); }, veS = function () { cuc(3.4, "#3f78b0", "#22507d", "S"); };
    if (zN > zS) veN(); else veS();
    c.globalAlpha = .5;
    for (let y = -1.2; y <= 1.21; y += 0.8) for (let z = -1; z <= 1.01; z += 1) { const A = cam.chieu(-2.55, y, z), B = cam.chieu(2.55, y, z); muiTen(c, A.X, A.Y, B.X, B.Y, "#2a5d8f", 1.5); }
    c.globalAlpha = 1;
    // trục quay
    const T1 = cam.chieu(0, 2.2, 0), T2 = cam.chieu(0, -2.6, 0); c.strokeStyle = "#5b6b7a"; c.lineWidth = 3; c.beginPath(); c.moveTo(T1.X, T1.Y); c.lineTo(T2.X, T2.Y); c.stroke();
    // khung dây: 3 vòng
    for (let k = -1; k <= 1; k++) {
      const d = k * 0.06, q = [[W - d, H - d], [-(W - d), H - d], [-(W - d), -(H - d)], [W - d, -(H - d)]].map(function (v) { return cam.chieu(u[0] * v[0] + n[0] * d, v[1], u[1] * v[0] + n[1] * d); });
      c.strokeStyle = Math.cos(a) > 0 ? "#c47a2c" : "#8a4a12"; c.lineWidth = 3; c.beginPath(); q.forEach(function (p, i) { if (i) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); }); c.closePath(); c.stroke();
    }
    c.lineWidth = 1;
    // pháp tuyến n
    const O = cam.chieu(0, 0, 0), Nn = cam.chieu(1.3 * n[0], 0, 1.3 * n[1]); muiTen(c, O.X, O.Y, Nn.X, Nn.Y, "#0b7a75", 2.5);
    c.fillStyle = "#0b7a75"; c.font = "italic 700 14px Cambria, serif"; c.textAlign = "left"; c.fillText("n", Nn.X + 5, Nn.Y);
    if (zN <= zS) veN(); else veS();
    // hai vành khuyên dưới trục
    const vanh = function (y) { c.strokeStyle = "#8d98a4"; c.lineWidth = 3; c.beginPath(); for (let g = 0; g <= 6.3; g += 0.2) { const p = cam.chieu(0.35 * Math.cos(g), y, 0.35 * Math.sin(g)); if (g) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); } c.stroke(); c.lineWidth = 1; return cam.chieu(0.35, y, 0); };
    return [vanh(-2.0), vanh(-2.35)];
  }
  function ve() {
    const c = ctx, s = so(), a = s.w * t, phi = s.P0 * Math.cos(a), e = s.E0 * Math.sin(a);
    MP.nen(c, 640, 300);
    if (cam.phang) {
    // hai cực nam châm
    const cuc = function (x, mau, chu) { MP.bong(c); c.fillStyle = mau; c.beginPath(); c.roundRect(x, 50, 80, 150, 8); c.fill(); MP.bong(c, 0); c.fillStyle = "#fff"; c.font = "700 30px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu, x + 40, 136); };
    cuc(40, "#c8441b", "N"); cuc(440, "#2a5d8f", "S");
    for (let y = 70; y <= 180; y += 36) { c.globalAlpha = .45; muiTen(c, 128, y, 434, y, "#2a5d8f", 1.5); c.globalAlpha = 1; }
    c.fillStyle = "#2a5d8f"; c.font = "italic 700 16px Cambria, serif"; c.textAlign = "left"; c.fillText("B", 412, 60);
    // khung dây quay quanh trục thẳng đứng
    const cx = 280, w2 = 70 * Math.sin(a), sang = Math.cos(a) > 0;
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, 28); c.lineTo(cx, 238); c.stroke();
    for (let k = 0; k < 3; k++) {
      const d = (k - 1) * 3;
      c.strokeStyle = sang ? "#b5651d" : "#8a4a12"; c.lineWidth = 3;
      c.strokeRect(cx - w2 + d * Math.sign(w2 || 1), 62 + d, 2 * w2 - 2 * d * Math.sign(w2 || 1), 124 - 2 * d);
    }
    c.lineWidth = 1;
    // vành khuyên, chổi quét và đèn
    MP.kimLoai(c, cx - 16, 238, 32, 8, true); MP.kimLoai(c, cx - 16, 252, 32, 8, true);
    c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 16, 242); c.lineTo(560, 242); c.lineTo(560, 232); c.moveTo(cx + 16, 256); c.lineTo(600, 256); c.lineTo(600, 232); c.stroke(); c.lineWidth = 1;
    } else {
      const r = canh3D(c, a);
      c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.moveTo(r[0].X, r[0].Y); c.lineTo(560, r[0].Y); c.lineTo(560, 232); c.moveTo(r[1].X, r[1].Y); c.lineTo(600, r[1].Y); c.lineTo(600, 232); c.stroke(); c.lineWidth = 1;
    }
    const sang2 = Math.min(1, Math.abs(e) / Math.max(s.E0, 1e-9));
    const g = c.createRadialGradient(580, 210, 2, 580, 210, 40); g.addColorStop(0, "rgba(255,214,90," + (0.9 * sang2) + ")"); g.addColorStop(1, "rgba(255,214,90,0)");
    c.fillStyle = g; c.beginPath(); c.arc(580, 210, 40, 0, 7); c.fill();
    c.fillStyle = "rgba(255,248,220,.9)"; c.strokeStyle = "#5b6b7a"; c.beginPath(); c.arc(580, 210, 18, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#c9a227"; c.globalAlpha = .3 + .7 * sang2; c.beginPath(); c.arc(580, 210, 8, 0, 7); c.fill(); c.globalAlpha = 1;
    // hình nhỏ nhìn từ trên: góc giữa pháp tuyến n và B
    const hx = 580, hy = 80; c.fillStyle = "#fff"; c.beginPath(); c.roundRect(hx - 52, hy - 58, 104, 112, 10); c.fill(); c.strokeStyle = "#c9d3dd"; c.stroke();
    c.fillStyle = "#17283b"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Nhìn từ trên", "From above"), hx, hy - 44, 96);
    muiTen(c, hx - 40, hy + 34, hx + 40, hy + 34, "#2a5d8f", 2);
    c.strokeStyle = "#b5651d"; c.lineWidth = 4; c.beginPath(); c.moveTo(hx + 26 * Math.sin(a), hy - 4 + 26 * Math.cos(a)); c.lineTo(hx - 26 * Math.sin(a), hy - 4 - 26 * Math.cos(a)); c.stroke(); c.lineWidth = 1;
    muiTen(c, hx, hy - 4, hx + 32 * Math.cos(a), hy - 4 - 32 * Math.sin(a), "#0b7a75", 2);
    c.fillStyle = "#0b7a75"; c.font = "italic 700 13px Cambria, serif"; c.fillText("n", hx + 42 * Math.cos(a), hy - 4 - 42 * Math.sin(a) + 4);
    c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("e = " + f(e, le(s.E0)) + " V", 40, 232); c.fillText("Φ = " + f(phi * 1000, le(s.P0 * 1000)) + " mWb", 40, 254);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.fillText(MP.t("Hình quay chậm 5 lần", "Shown 5 times slower"), 40, 284, 230);
    return { a: a, e: e };
  }
  function doThi(e) {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const s = so(), T = 1 / s.n, dE = [], dP = [], bc = MP.buocDep(s.E0 * 1.1, 3), yM = Math.ceil(s.E0 * 1.1 / bc) * bc;
    for (let i = 0; i <= 200; i++) { const x = 2 * i / 200; dE.push([x, s.E0 * Math.sin(2 * Math.PI * x)]); dP.push([x, s.E0 * Math.cos(2 * Math.PI * x)]); }
    const tt = (t % (2 * T)) / T;
    MP.doThi(ctxDt, { x: 60, y: 16, w: 560, h: 210 }, { xMin: 0, xMax: 2, yMin: -yM, yMax: yM, soLeX: 1, soLeY: le(s.E0), tenX: "t/T", tenY: "e (V)" },
      [{ kieu: "duong", diem: dP, mau: "#0b7a75", day: 1.5, net: [6, 5] }, { kieu: "duong", diem: dE, mau: "#2a5d8f", day: 2.5 }, { kieu: "diem", diem: [[tt, e]], mau: "#c8441b", r: 6 }]);
  }
  function chu() {
    const s = so();
    $("so-lieu").innerHTML = "<div><small>E₀ = NBSω</small><b>" + f(s.E0, le(s.E0)) + " V</b></div><div><small>E = E₀/√2</small><b>" + f(s.E, le(s.E)) + " V</b></div><div><small>f = n</small><b>" + f(s.n, 1) + " Hz</b></div><div><small>T</small><b>" + f(1 / s.n, 2) + " s</b></div>";
    $("kq-dt").innerHTML = "<span class='vi'>Đường liền: suất điện động e = E₀ sin ωt. Đường nét đứt: từ thông Φ = NBS cos ωt (vẽ theo tỉ lệ). e lớn nhất khi Φ = 0 và ngược lại.</span><span class='en'>Solid line: e.m.f. e = E₀ sin ωt. Dashed line: flux Φ = NBS cos ωt (drawn to scale). e is largest when Φ = 0, and the other way round.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), String(z.N), f(z.B, 2), String(z.S), f(z.n, 1), f(z.E0, le(z.E0)), f(z.E, le(z.E))].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() {
    $("n-ra").textContent = $("n").value + MP.t(" vòng", " turns"); $("b-ra").textContent = f(+$("b").value, 2) + " T";
    $("s-ra").textContent = $("s").value + " cm²"; $("q-ra").textContent = f(+$("q").value, 1) + MP.t(" vòng/s", " rev/s"); chu();
  }
  ["n", "b", "s", "q"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); });
  let truoc = 0;
  function chay(ms) {
    if (truoc && !$("dung").checked) t += Math.min(0.05, (ms - truoc) / 1000) / CHAM;
    truoc = ms; const r = ve(); doThi(r.e); requestAnimationFrame(chay);
  }
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  nhan(); bang(); nut2D(); requestAnimationFrame(chay);
})();
