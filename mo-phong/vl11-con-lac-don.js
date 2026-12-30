/* Con lắc đơn – đo chu kì, tìm g (Vật lí 11, Bài 1–2). Hình 3D trên canvas 2D (ba-chieu.js).
   Phương trình chính xác θ'' = −(g/l)·sinθ giải bằng RK4; chu kì chính xác T = 4√(l/g)·K(sin(α₀/2)).
   Với α₀ nhỏ, T ≈ 2π√(l/g). Bỏ qua sức cản không khí, dây không dãn, khối lượng dây không đáng kể. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 400, NOI = [["Trái Đất", "Earth", 9.8], ["Mặt Trăng", "Moon", 1.62], ["Sao Hoả", "Mars", 3.71]];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 260);
  const cam = BC.mayQuay(cv, { cx: 320, cy: 60, k: 220, yaw: 0.3, pitch: 0.15, f: 6 });
  cam.tuXoay = false;
  let th = 0, om = 0, t = 0, chay = false, dem = null;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tso() { return { l: +$("l").value, a0: +$("a").value * Math.PI / 180, g: NOI[$("noi").selectedIndex][2] }; }
  function K(k) { // tích phân elliptic loại 1 bằng trung bình cộng – nhân
    let a = 1, b = Math.sqrt(1 - k * k);
    for (let i = 0; i < 20; i++) { const a1 = (a + b) / 2; b = Math.sqrt(a * b); a = a1; }
    return Math.PI / (2 * a);
  }
  function chuKi(p) { return 4 * Math.sqrt(p.l / p.g) * K(Math.sin(p.a0 / 2)); }
  function buoc(p, h) {
    const fn = function (x, v) { return [v, -p.g / p.l * Math.sin(x)]; };
    const k1 = fn(th, om), k2 = fn(th + h / 2 * k1[0], om + h / 2 * k1[1]), k3 = fn(th + h / 2 * k2[0], om + h / 2 * k2[1]), k4 = fn(th + h * k3[0], om + h * k3[1]);
    th += h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); om += h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
  }
  function datLai() { const p = tso(); th = p.a0; om = 0; t = 0; chay = false; dem = null; nutChay(); }
  function ve(d) {
    const p = tso(), c = ctx;
    if (chay) {
      const tong = d * +$("toc").value, n = Math.max(1, Math.ceil(tong / 0.002));
      for (let i = 0; i < n; i++) {
        const truoc = th, hb = tong / n; buoc(p, hb); t += hb;
        if (dem && !dem.xong && truoc > 0 && th <= 0 && om < 0) {
          const tc = t - hb * (-th) / (truoc - th); // thời điểm qua vị trí cân bằng, nội suy trong bước tính
          dem.qua++; if (dem.qua === 1) dem.t0 = tc; else if (dem.qua === 11) { dem.kq = tc - dem.t0; dem.xong = true; }
        }
      }
    }
    cam.k = 300 / (p.l + 0.25);
    const P = function (x, y, z) { return cam.chieu(x, y, z || 0); };
    MP.nen(c, W, H);
    // giá thí nghiệm: đế trên mặt bàn, trụ thép đứng, khớp nối giữ thanh ngang
    const yF = -p.l - 0.14, XT = -0.42;
    const d0 = P(XT - 0.14, yF, -0.12), d1 = P(XT + 0.14, yF, -0.12), d2 = P(XT + 0.14, yF, 0.12), d3 = P(XT - 0.14, yF, 0.12);
    const e2 = P(XT + 0.14, yF - 0.035, 0.12), e3 = P(XT - 0.14, yF - 0.035, 0.12);
    c.fillStyle = "#2b333d"; c.beginPath(); [d3, d2, e2, e3].forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); c.fill();
    c.fillStyle = "#4a5664"; c.beginPath(); [d0, d1, d2, d3].forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); c.fill();
    const t0 = P(XT, yF, 0), t1 = P(XT, 0.12, 0);
    c.lineCap = "round"; c.strokeStyle = "#7d8996"; c.lineWidth = Math.max(3, 9 * t0.s); c.beginPath(); c.moveTo(t0.X, t0.Y); c.lineTo(t1.X, t1.Y); c.stroke();
    c.strokeStyle = "#e9eef3"; c.lineWidth = Math.max(1, 3 * t0.s); c.beginPath(); c.moveTo(t0.X - 1, t0.Y); c.lineTo(t1.X - 1, t1.Y); c.stroke(); c.lineCap = "butt"; c.lineWidth = 1;
    const kn = P(XT, 0.02, 0); c.fillStyle = "#2a5d8f"; c.beginPath(); c.roundRect(kn.X - 9, kn.Y - 8, 18, 16, 3); c.fill();
    // thanh ngang giữ điểm treo
    const g0 = P(XT, 0.02, -0.03), g1 = P(0.12, 0.02, -0.03), g2 = P(0.12, 0.02, 0.03), g3 = P(XT, 0.02, 0.03);
    void g2; void g3; c.lineCap = "round"; c.strokeStyle = "#6b7682"; c.lineWidth = Math.max(3, 7 * g0.s); c.beginPath(); c.moveTo(g0.X, g0.Y); c.lineTo(g1.X, g1.Y); c.stroke();
    c.strokeStyle = "#d7dee6"; c.lineWidth = Math.max(1, 2 * g0.s); c.beginPath(); c.moveTo(g0.X, g0.Y - 1); c.lineTo(g1.X, g1.Y - 1); c.stroke(); c.lineCap = "butt"; c.lineWidth = 1;
    // thước đo góc
    const O = P(0, 0, 0);
    c.strokeStyle = "rgba(23,40,59,.35)"; c.font = "10px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6877"; c.textAlign = "center";
    const R0 = 0.3 * p.l; // thước đo góc tỉ lệ với chiều dài dây
    for (let a = -30; a <= 30; a += 2) { const r = a * Math.PI / 180, d = a % 10 ? 0.06 : 0.1, A = P(R0 * Math.sin(r), -R0 * Math.cos(r)), B = P(R0 * (1 + d) * Math.sin(r), -R0 * (1 + d) * Math.cos(r)); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); if (a && Math.abs(a) % 10 === 0 && Math.abs(a) !== 20) { const T2 = P(R0 * 1.25 * Math.sin(r), -R0 * 1.25 * Math.cos(r)); c.fillText(Math.abs(a) + "°", T2.X, T2.Y + 3); } }
    // đường thẳng đứng qua điểm treo
    const V = P(0, -p.l - 0.05); c.setLineDash([4, 4]); c.beginPath(); c.moveTo(O.X, O.Y); c.lineTo(V.X, V.Y); c.stroke(); c.setLineDash([]);
    // dây và quả nặng
    const bx = p.l * Math.sin(th), by = -p.l * Math.cos(th), Q = P(bx, by), S = P(bx, yF, 0);
    if (!cam.phang) { c.fillStyle = "rgba(0,0,0,.15)"; c.beginPath(); c.ellipse(S.X, S.Y, 14 * S.s, 4 * S.s, 0, 0, 7); c.fill(); }
    c.strokeStyle = "#17283b"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(O.X, O.Y); c.lineTo(Q.X, Q.Y); c.stroke(); c.lineWidth = 1;
    BC.cau(c, Q.X, Q.Y, 12 * Q.s, "#c9ced6", "#4a5562", cam.phang);
    BC.cau(c, O.X, O.Y, 4, "#f4f6f8", "#3f444c", cam.phang);
    c.fillStyle = "#17283b"; c.font = "italic 600 13px Cambria, serif"; c.textAlign = "left";
    const M = P(bx / 2, by / 2); c.fillText("l = " + f(p.l, 2) + " m", M.X + 8, M.Y);
    // đồng hồ bấm giây đếm 10 dao động
    c.fillStyle = "#17283b"; c.beginPath(); c.roundRect(470, 40, 150, 62, 8); c.fill();
    c.fillStyle = "#7df0c8"; c.font = "600 20px 'Courier New', monospace"; c.textAlign = "center";
    const tg = dem ? (dem.xong ? dem.kq : dem.qua >= 1 ? t - dem.t0 : 0) : 0;
    c.fillText(f(tg, 2) + " s", 545, 72);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(dem ? (function (n) { return MP.t("Dao động: " + n, "Swings: " + n); })(Math.max(0, Math.min(10, dem.qua - 1)) + "/10") : MP.t("Đồng hồ chưa bật", "Timer off"), 545, 92);
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Đồng hồ tự bấm khi quả nặng qua vị trí cân bằng. Kéo trên hình để xoay.", "The timer starts and stops as the bob passes the lowest point. Drag to turn."), 12, 390, 616);
    soLieu(p);
  }
  function soLieu(p) {
    const T0 = 2 * Math.PI * Math.sqrt(p.l / p.g);
    const ds = [["θ", f(th * 180 / Math.PI, 1) + "°"], ["t", f(t, 2) + " s"], ["2π√(l/g)", f(T0, 3) + " s"], [MP.t("T chính xác", "Exact T"), f(chuKi(p), 3) + " s"]];
    const el = $("so-lieu"); el.textContent = "";
    ds.forEach(function (q) { const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); el.appendChild(d); });
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr"), T = z.t10 / 10;
      [String(i + 1), MP.t(z.noi[0], z.noi[1]), f(z.l, 2), String(z.a), f(z.t10, 2), f(T, 3), f(T * T, 3), f(4 * Math.PI * Math.PI * z.l / (T * T), 2)]
        .forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    let vi = "Bấm Thả con lắc, rồi Đo 10 dao động. Ghi lại thời gian và đổi chiều dài dây.", en = "Press Release, then Time 10 swings. Record the time and change the string length.";
    if (du.length) { const z = du[du.length - 1], T = z.t10 / 10; vi = "T = " + f(T, 3) + " s, g = 4π²l/T² = " + f(4 * Math.PI * Math.PI * z.l / (T * T), 2) + " m/s². Góc nhỏ (≤ 10°) cho g sát giá trị thật hơn."; en = "T = " + f(T, 3) + " s, g = 4π²l/T² = " + f(4 * Math.PI * Math.PI * z.l / (T * T), 2) + " m/s². Small angles (≤ 10°) give g closer to the true value."; }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
    doThi();
  }
  function doThi() {
    const p = tso(), cac = [{ kieu: "duong", diem: [[0, 0], [2, 4 * Math.PI * Math.PI * 2 / p.g]], mau: "#2a5d8f", day: 1.5 }];
    const d = du.filter(function (z) { return z.noi[2] === p.g; });
    if (d.length) cac.push({ kieu: "diem", diem: d.map(function (z) { return [z.l, Math.pow(z.t10 / 10, 2)]; }), mau: "#c8441b", r: 5 });
    const yM = Math.ceil(4 * Math.PI * Math.PI * 2 / p.g * 1.05);
    MP.nenDoThi(ctxDt, W, 260);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 200 }, { xMin: 0, xMax: 2, yMin: 0, yMax: yM, soLeX: 1, soLeY: 0, tenX: "l (m)", tenY: "T² (s²)" }, cac);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Đường xanh: T² = (4π²/g)·l. Hệ số góc = 4π²/g. Chấm đỏ: các lần đo.", "Blue line: T² = (4π²/g)·l. Gradient = 4π²/g. Red dots: your readings."), 64, 250, 556);
  }
  function nutChay() { $("tha").innerHTML = chay ? "<span class='vi'>Dừng</span><span class='en'>Stop</span>" : "<span class='vi'>Thả con lắc</span><span class='en'>Release</span>"; }
  function nhan() { $("l-ra").textContent = f(+$("l").value, 2) + " m"; $("a-ra").textContent = $("a").value + "°"; }
  ["l", "a"].forEach(function (id) { $(id).addEventListener("input", function () { nhan(); datLai(); doThi(); }); });
  $("noi").addEventListener("change", function () { datLai(); doThi(); });
  $("tha").addEventListener("click", function () { if (!chay && th === 0 && om === 0) datLai(); chay = !chay; nutChay(); });
  $("dem").addEventListener("click", function () { if (!chay) { chay = true; nutChay(); } dem = { qua: 0, t0: 0, kq: 0, xong: false }; });
  $("ghi").addEventListener("click", function () {
    if (!dem || !dem.xong) { $("kq-dt").innerHTML = "<span class='vi'>Bấm Đo 10 dao động và chờ đồng hồ dừng rồi mới ghi.</span><span class='en'>Press Time 10 swings and wait for the timer to stop before recording.</span>"; return; }
    const p = tso(); du.push({ noi: NOI[$("noi").selectedIndex], l: p.l, a: +$("a").value, t10: Math.round(dem.kq * 100) / 100 }); bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); nutChay(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 260); doThi(); });
  let truoc = 0;
  function vong(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(vong); }
  nhan(); datLai(); nut2D(); bang(); requestAnimationFrame(vong);
})();
