/* Chuyển động ném ngang và ném xiên (Vật lí 10, Bài 12). Hình 3D trên canvas 2D (ba-chieu.js).
   Bỏ qua sức cản không khí, g = 9,8 m/s². x = v₀cosα·t; y = h + v₀sinα·t − ½gt². Đơn vị SI. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.8, W = 640, H = 380;
  const cv = $("cv"), dt = $("dt"), du = [], cu = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 260);
  const cam = BC.mayQuay(cv, { cx: 320, cy: 230, k: 10, yaw: -0.45, pitch: 0.32, f: 60 });
  cam.tuXoay = false; // không tự xoay để hướng ném luôn từ trái sang phải
  let t = 0, bay = false, xong = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tso() { return { a: +$("a").value * Math.PI / 180, v: +$("v").value, h: +$("h").value }; }
  function tinh(p) {
    const vx = p.v * Math.cos(p.a), vy = p.v * Math.sin(p.a);
    const tf = (vy + Math.sqrt(vy * vy + 2 * G * p.h)) / G;
    const tDinh = Math.max(0, vy / G);
    return { vx: vx, vy: vy, tf: tf, L: vx * tf, Hd: p.h + vy * tDinh - 0.5 * G * tDinh * tDinh, tDinh: tDinh, vCham: Math.sqrt(vx * vx + Math.pow(vy - G * tf, 2)) };
  }
  function viTri(p, k, tt) { return { x: k.vx * tt, y: Math.max(0, p.h + k.vy * tt - 0.5 * G * tt * tt), vy: k.vy - G * tt }; }
  // Khung nhìn: canh để cả quỹ đạo nằm gọn trong hình.
  function khung(p, k) {
    const rong = Math.max(k.L, 4), cao = Math.max(k.Hd, 2);
    cam.k = Math.min(500 / (rong + 4), 250 / (cao + 1));
    return { Xc: rong / 2, Yc: cao / 2 };
  }
  function buocDep(m) { const s = [0.5, 1, 2, 5, 10, 20]; for (const b of s) if (m / b <= 12) return b; return 50; }
  function ve(d) {
    const p = tso(), k = tinh(p), c = ctx, kh = khung(p, k);
    cam.buoc(d);
    if (bay) { t += d * +$("toc").value; if (t >= k.tf) { t = k.tf; bay = false; xong = true; ketQua(); } }
    const P = function (x, y, z) { return cam.chieu(x - kh.Xc, y - kh.Yc, z || 0); };
    MP.nen(c, W, H);
    // mặt đất có lưới, vạch chia theo mét
    const b = buocDep(Math.max(k.L, 4) + 4), xMax = Math.ceil((Math.max(k.L, 4) + 2) / b) * b, zM = 3 * b;
    c.lineWidth = 1;
    const san = [P(-b, 0, -zM), P(xMax, 0, -zM), P(xMax, 0, zM), P(-b, 0, zM)];
    c.fillStyle = cam.phang ? "rgba(0,0,0,0)" : "rgba(120,170,110,.18)"; c.beginPath(); san.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); c.fill();
    c.strokeStyle = "rgba(23,40,59,.15)";
    for (let x = -b; x <= xMax + 1e-9; x += b) { const A = P(x, 0, -zM), B = P(x, 0, zM); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); }
    if (!cam.phang) for (let z = -zM; z <= zM + 1e-9; z += b) { const A = P(-b, 0, z), B = P(xMax, 0, z); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); }
    // thước dây trên mặt đất (trục Ox) có số mét
    const T0 = P(0, 0, 0), T1 = P(xMax, 0, 0);
    c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.moveTo(T0.X, T0.Y); c.lineTo(T1.X, T1.Y); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let x = 0; x <= xMax + 1e-9; x += b) { const q = P(x, 0, 0); c.fillRect(q.X - 0.5, q.Y - 4, 1, 8); c.fillText(f(x, b < 1 ? 1 : 0), q.X, q.Y + 16); }
    const T2 = P(xMax + b * 0.8, 0, 0); c.fillText("x (m)", T2.X, T2.Y + 4);
    // tháp ném cao h
    if (p.h > 0) {
      const w = b * 0.3;
      const mat = [[[-w, 0, -w], [0, 0, -w], [0, p.h, -w], [-w, p.h, -w]], [[0, 0, -w], [0, 0, w], [0, p.h, w], [0, p.h, -w]], [[-w, p.h, -w], [0, p.h, -w], [0, p.h, w], [-w, p.h, w]]];
      ["#8fa3b8", "#6c8299", "#b7c6d4"].forEach(function (mau, i) {
        c.fillStyle = mau; c.beginPath(); mat[i].forEach(function (q, j) { const r = P(q[0], q[1], q[2]); if (j) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y); }); c.closePath(); c.fill();
      });
      const g1 = P(0, 0, 0), g2 = P(0, p.h, 0);
      c.fillStyle = "#17283b"; c.textAlign = "right"; c.fillText("h = " + f(p.h, 1) + " m", Math.min(g1.X, g2.X) - 8, (g1.Y + g2.Y) / 2);
    }
    // quỹ đạo các lần ném trước (mờ) và quỹ đạo dự kiến (nét đứt)
    cu.forEach(function (q) { duong(c, P, q.p, q.k, q.k.tf, "rgba(42,93,143,.35)", []); });
    if ($("dk").checked) duong(c, P, p, k, k.tf, "rgba(200,68,27,.45)", [4, 5]);
    if (bay || xong) duong(c, P, p, k, t, "#c8441b", []);
    // vị trí cao nhất
    const o = viTri(p, k, bay || xong ? t : 0);
    if ((bay || xong) && k.tDinh > 0 && t >= k.tDinh) {
      const D = viTri(p, k, k.tDinh), A = P(D.x, D.y, 0), B = P(D.x, 0, 0);
      c.strokeStyle = "#0b7a75"; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#0b7a75"; c.textAlign = "left"; c.fillText("H = " + f(k.Hd, 2) + " m", A.X + 6, A.Y - 6);
    }
    // bóng của quả bóng trên mặt đất và quả bóng
    const S = P(o.x, 0, 0), Bq = P(o.x, o.y, 0);
    if (!cam.phang) { c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(S.X, S.Y, 7 * S.s, 3 * S.s, 0, 0, 7); c.fill(); }
    BC.cau(c, Bq.X, Bq.Y, 8, "#f07a4f", "#8a2a0c", cam.phang);
    // vectơ vận tốc và hai thành phần
    if ($("vt").checked && !xong) {
      const sc = 60 / (Math.max(p.v, 1) * cam.k); // vectơ dài 60 px khi v = v₀
      muiTen(c, P, o.x, o.y, k.vx * sc, 0, "#2a5d8f", "vₓ");
      muiTen(c, P, o.x, o.y, 0, o.vy * sc, "#0b7a75", "vᵧ");
      muiTen(c, P, o.x, o.y, k.vx * sc, o.vy * sc, "#c8441b", "v");
    }
    if (xong) {
      const Q = P(k.L, 0, 0);
      c.fillStyle = "#c8441b"; c.beginPath(); c.moveTo(Q.X, Q.Y); c.lineTo(Q.X - 6, Q.Y - 14); c.lineTo(Q.X + 6, Q.Y - 14); c.fill();
      c.textAlign = "center"; c.fillText("L = " + f(k.L, 2) + " m", Q.X, Q.Y - 20);
    }
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Kéo trên hình để xoay. Bỏ qua sức cản không khí, g = 9,8 m/s².", "Drag the picture to turn it. Air resistance ignored, g = 9.8 m/s²."), 12, 18, 616);
    soLieu(p, k, o);
  }
  function duong(c, P, p, k, tMax, mau, net) {
    c.strokeStyle = mau; c.lineWidth = 2.5; c.setLineDash(net); c.beginPath();
    const n = 80;
    for (let i = 0; i <= n; i++) { const q = viTri(p, k, tMax * i / n), r = P(q.x, q.y, 0); if (i) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y); }
    c.stroke(); c.setLineDash([]); c.lineWidth = 1;
  }
  function muiTen(c, P, x, y, dx, dy, mau, nhan) {
    const A = P(x, y, 0), B = P(x + dx, y + dy, 0), L = Math.hypot(B.X - A.X, B.Y - A.Y);
    if (L < 4) return;
    const g = Math.atan2(B.Y - A.Y, B.X - A.X);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 2.2; c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(B.X, B.Y); c.lineTo(B.X - 9 * Math.cos(g - 0.4), B.Y - 9 * Math.sin(g - 0.4)); c.lineTo(B.X - 9 * Math.cos(g + 0.4), B.Y - 9 * Math.sin(g + 0.4)); c.fill();
    c.font = "italic 600 13px Cambria, serif"; c.textAlign = "center"; c.fillText(nhan, B.X + 10 * Math.cos(g), B.Y + 10 * Math.sin(g) - 2);
  }
  function soLieu(p, k, o) {
    const ds = [["t", f(bay || xong ? t : 0, 3) + " s"], ["x", f(o.x, 2) + " m"], ["y", f(xong ? 0 : o.y, 2) + " m"],
      ["vₓ = v₀cosα", f(k.vx, 2) + " m/s"], ["vᵧ", f(xong ? k.vy - G * k.tf : o.vy, 2) + " m/s"], [MP.t("Thời gian bay", "Flight time"), xong ? f(k.tf, 3) + " s" : "–"]];
    const el = $("so-lieu"); el.textContent = "";
    ds.forEach(function (q) { const d = document.createElement("div"), s = document.createElement("small"), b = document.createElement("b"); s.textContent = q[0]; b.textContent = q[1]; d.appendChild(s); d.appendChild(b); el.appendChild(d); });
  }
  function nhan() {
    $("a-ra").textContent = $("a").value + "°"; $("v-ra").textContent = f(+$("v").value, 1) + " m/s"; $("h-ra").textContent = f(+$("h").value, 1) + " m";
  }
  function ketQua() {
    const p = tso(), k = tinh(p);
    let vi, en;
    if (!xong) { vi = "Chọn α, v₀, h rồi bấm Ném. Đo thời gian bay, tầm xa L, độ cao cực đại H và ghi lại."; en = "Choose α, v₀ and h, then press Launch. Measure the flight time, range L and maximum height H and record them."; }
    else if (p.a === 0) {
      vi = "Ném ngang: t = √(2h/g) = " + f(Math.sqrt(2 * p.h / G), 3) + " s, L = v₀t = " + f(k.L, 2) + " m. Thời gian rơi không phụ thuộc v₀.";
      en = "Horizontal launch: t = √(2h/g) = " + f(Math.sqrt(2 * p.h / G), 3) + " s, L = v₀t = " + f(k.L, 2) + " m. The fall time does not depend on v₀.";
    } else {
      vi = "Thời gian bay " + f(k.tf, 3) + " s, tầm xa L = " + f(k.L, 2) + " m, độ cao cực đại H = " + f(k.Hd, 2) + " m. " + (p.h === 0 ? "Với h = 0: L = v₀²sin2α/g = " + f(p.v * p.v * Math.sin(2 * p.a) / G, 2) + " m." : "");
      en = "Flight time " + f(k.tf, 3) + " s, range L = " + f(k.L, 2) + " m, maximum height H = " + f(k.Hd, 2) + " m. " + (p.h === 0 ? "With h = 0: L = v₀²sin2α/g = " + f(p.v * p.v * Math.sin(2 * p.a) / G, 2) + " m." : "");
    }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), String(z.a), f(z.v, 1), f(z.h, 1), f(z.tf, 3), f(z.L, 2), f(z.H, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function doThi() {
    // đồ thị tầm xa theo góc ném với v₀, h hiện tại; chấm đỏ là các lần đo
    const p = tso(), d = [];
    for (let a = 0; a <= 90; a += 1) { const k = tinh({ a: a * Math.PI / 180, v: p.v, h: p.h }); d.push([a, k.L]); }
    const m = Math.max.apply(null, d.map(function (q) { return q[1]; })), yM = Math.max(1, Math.ceil(m * 1.15 / MP.buocDep(m * 1.15, 2)) * MP.buocDep(m * 1.15, 2));
    const cac = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    const cung = du.filter(function (z) { return z.v === p.v && z.h === p.h; });
    if (cung.length) cac.push({ kieu: "diem", diem: cung.map(function (z) { return [z.a, z.L]; }), mau: "#c8441b", r: 5 });
    MP.nenDoThi(ctxDt, W, 260);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 200 }, { xMin: 0, xMax: 90, yMin: 0, yMax: yM, soLeX: 0, soLeY: yM < 10 ? 1 : 0, tenX: "α (°)", tenY: "L (m)" }, cac);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText((function (g) { return MP.t("Đường xanh: tầm xa tính theo công thức với " + g, "Blue line: range from the formula with " + g); })("v₀ = " + f(p.v, 1) + " m/s, h = " + f(p.h, 1) + " m"), 64, 250, 560);
  }
  function nem() { t = 0; bay = true; xong = false; ketQua(); }
  function datLai() { bay = false; xong = false; t = 0; nhan(); ketQua(); doThi(); }
  ["a", "v", "h"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("nem").addEventListener("click", nem);
  $("ghi").addEventListener("click", function () {
    if (!xong) { $("kq-dt").innerHTML = "<span class='vi'>Bấm Ném và chờ bóng chạm đất rồi mới ghi số đo.</span><span class='en'>Press Launch and wait for the ball to land before recording.</span>"; return; }
    const p = tso(), k = tinh(p);
    du.push({ a: +$("a").value, v: p.v, h: p.h, tf: k.tf, L: k.L, H: k.Hd });
    cu.push({ p: p, k: k }); if (cu.length > 6) cu.shift();
    bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; cu.length = 0; bang(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); ketQua(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 260); doThi(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); nut2D(); ketQua(); bang(); requestAnimationFrame(chay);
})();
