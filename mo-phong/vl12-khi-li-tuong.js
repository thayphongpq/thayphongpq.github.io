/* Định luật Boyle và định luật Charles (Vật lí 12, Bài 9, 10).
   Hình 3D: xi lanh tròn, phân tử chuyển động trong không gian; áp kế độ chia 0,1·10⁵ Pa, thước thể tích độ chia 1 cm³. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const NR = 0.01, PC = 1e5; // nR (J/K): 30 cm³ khí ở 300 K, 1,0·10⁵ Pa; áp suất giữ không đổi trong quá trình đẳng áp
  const cv = $("cv"), dt = $("dt"), du = [], ht = [];
  let ctx = MP.ve(cv, 640, 280), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const boyle = function () { return $("qt").selectedIndex === 0; }, tC = function () { return +$("t").value; };
  function trangThai() { const T = tC() + 273; if (boyle()) { const V = +$("v").value; return { V: V, T: T, p: NR * T / (V * 1e-6) }; } return { p: PC, T: T, V: NR * T / PC * 1e6 }; }
  /* Phân tử: toạ độ x ∈ [0, 1] dọc xi lanh, (y, z) trong hình tròn bán kính 1. */
  for (let i = 0; i < 46; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * .95, g = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1); ht.push({ x: Math.random(), y: r * Math.cos(a), z: r * Math.sin(a), vx: Math.sin(b) * Math.cos(g), vy: Math.sin(b) * Math.sin(g), vz: Math.cos(b) }); }
  function chuyenDong(dtg, Lp) {
    const vt = Math.sqrt(trangThai().T / 300) * dtg * 0.9 * 400 / Math.max(60, Lp);
    ht.forEach(function (h) {
      h.x += h.vx * vt; h.y += h.vy * vt * Lp / 75; h.z += h.vz * vt * Lp / 75;
      if (h.x < 0) { h.x = -h.x; h.vx = -h.vx; } if (h.x > 1) { h.x = 2 - h.x; h.vx = -h.vx; }
      const r2 = h.y * h.y + h.z * h.z;
      if (r2 > 1) { const r = Math.sqrt(r2), ny = h.y / r, nz = h.z / r, vn = h.vy * ny + h.vz * nz; h.vy -= 2 * vn * ny; h.vz -= 2 * vn * nz; h.y = ny * (2 - r); h.z = nz * (2 - r); }
    });
  }
  /* Áp kế: thang 0 – 4·10⁵ Pa, độ chia nhỏ nhất 0,1·10⁵ Pa. */
  function veApKe(c, s, ax, ay, ongX, ongY) {
    const r = 46, g0 = Math.PI * 0.75, goc = g0 + Math.PI * 1.5 * Math.min(1, s.p / 4e5);
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 4; c.beginPath(); c.moveTo(ax + r, ay); c.lineTo(ongX, ongY); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .4); c.fillStyle = "#fff"; c.beginPath(); c.arc(ax, ay, r, 0, 7); c.fill(); MP.bong(c, 0); c.strokeStyle = "#2b3440"; c.lineWidth = 3; c.stroke(); c.lineWidth = 1;
    c.font = "600 9px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillStyle = "#2b3440";
    for (let k = 0; k <= 40; k++) {
      const g = g0 + Math.PI * 1.5 * k / 40, dai = k % 10 === 0 ? 9 : k % 5 === 0 ? 6 : 3;
      c.strokeStyle = "#2b3440"; c.lineWidth = k % 10 === 0 ? 1.6 : 1; c.beginPath(); c.moveTo(ax + Math.cos(g) * (r - 3 - dai), ay + Math.sin(g) * (r - 3 - dai)); c.lineTo(ax + Math.cos(g) * (r - 3), ay + Math.sin(g) * (r - 3)); c.stroke();
      if (k % 10 === 0) c.fillText(String(k / 10), ax + Math.cos(g) * (r - 20), ay + Math.sin(g) * (r - 20) + 3);
    }
    c.lineWidth = 1; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.fillText("×10⁵ Pa", ax, ay + r + 13);
    c.strokeStyle = "#c8441b"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + Math.cos(goc) * (r - 8), ay + Math.sin(goc) * (r - 8)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#2b3440"; c.beginPath(); c.arc(ax, ay, 3.5, 0, 7); c.fill();
  }
  function veNhietKe(c, tx, ty0) {
    const th = 80, muc = th * tC() / 100;
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(tx - 6, ty0, 12, th + 8, 6); c.fill(); c.strokeStyle = "#5b6b7a"; c.stroke();
    c.fillStyle = "#c8441b"; c.fillRect(tx - 3, ty0 + th - muc + 4, 6, muc + 4); c.beginPath(); c.arc(tx, ty0 + th + 12, 9, 0, 7); c.fill();
    c.strokeStyle = "#2b3440"; for (let k = 0; k <= 10; k++) { const y = ty0 + th + 4 - th * k / 10; c.beginPath(); c.moveTo(tx + 6, y); c.lineTo(tx + (k % 5 ? 10 : 13), y); c.stroke(); }
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(f(tC(), 0) + " °C", tx - 12, ty0 + th);
  }
  const cam = BC.mayQuay(cv, { cx: 372, cy: 130, k: 39, yaw: 0.3, pitch: 0.26, f: 42 });
  cam.tuXoay = false;
  const RX = 1.9, XV = function (v) { return v * 0.19 - 4.6; }; // bán kính xi lanh; toạ độ x theo thể tích (cm³)
  function ve(dtg) {
    const c = ctx, s = trangThai();
    MP.nen(c, 640, 280);
    c.fillStyle = "#17283b"; c.textAlign = "left"; c.font = "600 13px 'Be Vietnam Pro', Arial";
    c.fillText(boyle() ? MP.t("Đẳng nhiệt: giữ T, đẩy pit-tông", "Isothermal: T fixed, move the piston") : MP.t("Đẳng áp: giữ p, đun nóng khí", "Isobaric: p fixed, heat the gas"), 150, 24, 470);
    const nong = Math.min(1, Math.max(0, tC() / 100)), mauKhi = "rgba(" + Math.round(120 + 135 * nong) + "," + Math.round(180 - 60 * nong) + "," + Math.round(240 - 180 * nong) + ",";
    if (cam.phang) {
      const X0 = 150, Y0 = 60, H = 150, Lp = s.V * 7.6;
      chuyenDong(dtg, Lp);
      MP.bong(c, .4); c.fillStyle = "rgba(220,235,248,.9)"; c.fillRect(X0, Y0, 400, H); MP.bong(c, 0);
      c.strokeStyle = "#5b6b7a"; c.lineWidth = 4; c.beginPath(); c.moveTo(X0 + 400, Y0); c.lineTo(X0, Y0); c.lineTo(X0, Y0 + H); c.lineTo(X0 + 400, Y0 + H); c.stroke(); c.lineWidth = 1;
      c.fillStyle = mauKhi + ".22)"; c.fillRect(X0, Y0, Lp, H);
      ht.forEach(function (h) { c.fillStyle = "#2a5d8f"; c.beginPath(); c.arc(X0 + 6 + h.x * (Lp - 12), Y0 + 6 + (h.y + 1) / 2 * (H - 12), 3.5, 0, 7); c.fill(); });
      MP.kimLoai(c, X0 + Lp, Y0 + 2, 16, H - 4, false); MP.kimLoai(c, X0 + Lp + 16, Y0 + H / 2 - 6, 90, 12, true);
      c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      for (let v = 0; v <= 52; v++) { const x = X0 + v * 7.6; c.fillRect(x, Y0 + H, 1, v % 10 === 0 ? 10 : v % 5 === 0 ? 7 : 4); if (v % 10 === 0 && v) c.fillText(v, x, Y0 + H + 22); }
      c.textAlign = "left"; c.fillText("cm³", X0 + 400 + 4, Y0 + H + 22);
      veApKe(c, s, 70, 92, X0, 92); veNhietKe(c, 92, 172);
    } else {
      const xP = XV(s.V), x0 = XV(0), x1 = XV(53), N = 28, P = function (x, y, z) { return cam.chieu(x, y, z); };
      chuyenDong(dtg, s.V * 7.6);
      const vong = function (x, rr) { const ra = []; for (let i = 0; i <= N; i++) { const g = 2 * Math.PI * i / N; ra.push(P(x, rr * Math.cos(g), rr * Math.sin(g))); } return ra; };
      const A = vong(x0, RX), B = vong(x1, RX), G = vong(xP, RX);
      // thành xi lanh: các dải mặt bên, mặt sau vẽ trước
      const dai = []; for (let i = 0; i < N; i++) dai.push([i, (A[i].z + A[i + 1].z + B[i].z + B[i + 1].z) / 4]);
      dai.sort(function (u, v) { return v[1] - u[1]; });
      const zTb = (A[0].z + B[0].z) / 2;
      const veDai = function (sau) {
        dai.forEach(function (e) {
          const i = e[0]; if ((e[1] > zTb) !== sau) return;
          const kh = i * 2 * Math.PI / N, tren = Math.max(0, Math.cos(kh)); // trong khí: đoạn x0 → piston
          c.fillStyle = sau ? "rgba(205,222,238,.9)" : "rgba(220,235,248," + (.18 + .12 * tren) + ")";
          c.beginPath(); c.moveTo(A[i].X, A[i].Y); c.lineTo(B[i].X, B[i].Y); c.lineTo(B[i + 1].X, B[i + 1].Y); c.lineTo(A[i + 1].X, A[i + 1].Y); c.closePath(); c.fill();
          if (sau) { c.fillStyle = mauKhi + ".22)"; c.beginPath(); c.moveTo(A[i].X, A[i].Y); c.lineTo(G[i].X, G[i].Y); c.lineTo(G[i + 1].X, G[i + 1].Y); c.lineTo(A[i + 1].X, A[i + 1].Y); c.closePath(); c.fill(); }
        });
      };
      veDai(true);
      // đáy kín
      c.fillStyle = "#9aa7b4"; c.beginPath(); A.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.fill(); c.strokeStyle = "#5b6b7a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
      // phân tử (xa vẽ trước)
      ht.map(function (h) { return P(x0 + .12 + h.x * (xP - x0 - .24), h.y * (RX - .15), h.z * (RX - .15)); }).sort(function (u, v) { return v.z - u.z; })
        .forEach(function (q) { BC.cau(c, q.X, q.Y, 4.2 * q.s, "#3f78b0", "#173f66", false); });
      // pit-tông và cán
      c.fillStyle = "#8d98a4"; c.beginPath(); G.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.fill(); c.strokeStyle = "#4a5562"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
      const C1 = P(xP, 0, 0), C2 = P(xP + 2.6, 0, 0); c.strokeStyle = "#6d7884"; c.lineWidth = 7 * C1.s; c.beginPath(); c.moveTo(C1.X, C1.Y); c.lineTo(C2.X, C2.Y); c.stroke(); c.lineWidth = 1;
      veDai(false);
      // miệng xi lanh và vạch chia thể tích (độ chia nhỏ nhất 1 cm³) trên đường sinh phía trước
      c.strokeStyle = "#5b6b7a"; c.lineWidth = 2; c.beginPath(); B.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "#17283b"; c.strokeStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      for (let v = 0; v <= 52; v++) {
        const q1 = P(XV(v), -RX * .72, RX * .72), q2 = P(XV(v), -RX * .72 + (v % 10 === 0 ? .32 : v % 5 === 0 ? .22 : .12), RX * .72);
        c.beginPath(); c.moveTo(q1.X, q1.Y); c.lineTo(q2.X, q2.Y); c.stroke();
        if (v % 10 === 0 && v) c.fillText(v, q1.X, q1.Y + 14);
      }
      const qc = P(XV(53), -RX * .72, RX * .72); c.textAlign = "left"; c.fillText("cm³", qc.X + 6, qc.Y + 14);
      const day = P(x0, 0, 0);
      veApKe(c, s, 64, 96, day.X, day.Y); veNhietKe(c, 88, 176);
      c.fillStyle = "#5d6773"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Kéo trên hình để xoay", "Drag to rotate"), 150, 270);
    }
    const dp = 0.05, dv = 0.5;
    $("so-lieu").innerHTML = "<div><small>" + MP.t("p đọc trên áp kế", "p read from the gauge") + "</small><b>(" + f(Math.round(s.p / 1e5 * 10) / 10, 1) + " ± " + f(dp, 2) + ")·10⁵ Pa</b></div>" +
      "<div><small>" + MP.t("V đọc trên thước", "V read from the scale") + "</small><b>" + f(Math.round(s.V), 0) + " ± " + f(dv, 1) + " cm³</b></div><div><small>T</small><b>" + f(s.T, 0) + " K</b></div>" +
      "<div><small>" + MP.t("p, V tính đúng", "Exact p, V") + "</small><b>" + f(s.p / 1e5, 3) + "·10⁵ Pa; " + f(s.V, 1) + " cm³</b></div>" +
      (boyle() ? "<div><small>p·V</small><b>" + f(s.p * s.V * 1e-6, 2) + " J</b></div>" : "<div><small>V/T</small><b>" + f(s.V / s.T, 4) + " cm³/K</b></div>");
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const c = ctxDt, s = trangThai(), d = [];
    if (boyle()) {
      for (let v = 8; v <= 52; v += 0.5) d.push([v, NR * s.T / (v * 1e-6) / 1e5]);
      const ds = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }], cung = du.filter(function (z) { return z.b && z.T === s.T; });
      if (cung.length) ds.push({ kieu: "diem", diem: cung.map(function (z) { return [z.V, z.p / 1e5]; }), mau: "#0b7a75", r: 5 });
      ds.push({ kieu: "diem", diem: [[s.V, s.p / 1e5]], mau: "#c8441b", r: 6 });
      MP.doThi(c, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: 55, yMin: 0, yMax: 5, soLeY: 1, tenX: "V (cm³)", tenY: "p (10⁵ Pa)" }, ds);
      $("kq-dt").innerHTML = "<span class='vi'>Đường đẳng nhiệt ở T = " + f(s.T, 0) + " K là một nhánh hypebol: p tỉ lệ nghịch với V, pV = hằng số.</span><span class='en'>The isotherm at T = " + s.T + " K is a hyperbola: p is inversely proportional to V, pV = constant.</span>";
    } else {
      const ds = [{ kieu: "duong", diem: [[0, 0], [273, NR * 273 / PC * 1e6]], mau: "#2a5d8f", day: 1.5, net: [6, 5] }, { kieu: "duong", diem: [[273, NR * 273 / PC * 1e6], [373, NR * 373 / PC * 1e6]], mau: "#2a5d8f", day: 3 }];
      const cung = du.filter(function (z) { return !z.b; });
      if (cung.length) ds.push({ kieu: "diem", diem: cung.map(function (z) { return [z.T, z.V]; }), mau: "#0b7a75", r: 5 });
      ds.push({ kieu: "diem", diem: [[s.T, s.V]], mau: "#c8441b", r: 6 });
      MP.doThi(c, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: 400, yMin: 0, yMax: 40, tenX: "T (K)", tenY: "V (cm³)" }, ds);
      $("kq-dt").innerHTML = "<span class='vi'>Đường đẳng áp là đường thẳng; kéo dài (nét đứt) đi qua gốc T = 0 K: V tỉ lệ thuận với T.</span><span class='en'>The isobar is a straight line; extended (dashed) it passes through T = 0 K: V is proportional to T.</span>";
    }
  }
  function ghi() { const s = trangThai(); du.push({ b: boyle(), p: s.p, V: s.V, T: s.T }); bang(); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), z.b ? MP.t("đẳng nhiệt", "isothermal") : MP.t("đẳng áp", "isobaric"), f(z.p / 1e5, 3), f(z.V, 1), f(z.T, 0), f(z.p * z.V * 1e-6, 2), f(z.V / z.T, 4)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function nhan() { $("v").disabled = !boyle(); $("v-ra").textContent = f(+$("v").value, 1) + " cm³"; $("t-ra").textContent = f(tC(), 0) + " °C"; ve(0); doThi(); }
  ["v", "t"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("qt").addEventListener("change", nhan);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 280); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  nhan(); bang(); nut2D(); requestAnimationFrame(chay);
})();
