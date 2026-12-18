/* Bàn lắp mạch điện một chiều (Vật lí 11, Bài 22–23; ôn HSG THCS). Hình 3D trên canvas 2D (ba-chieu.js).
   Nguồn (E, r), khoá K, ampe kế lí tưởng ở mạch chính, điện trở R₁ và dây dẫn R₂ = ρl/S mắc nối tiếp hoặc song song;
   vôn kế lí tưởng mắc vào R₁, R₂ hoặc hai cực nguồn. Định luật Ohm cho toàn mạch: I = E/(R_N + r). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 400;
  const DAY = [["Nichrome", "Nichrome", 1.1e-6], ["Constantan", "Constantan", 0.5e-6]];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 260), pha = 0, dong = true;
  const cam = BC.mayQuay(cv, { cx: 320, cy: 190, k: 8.6, yaw: 0.35, pitch: -0.35, f: 90 });
  cam.tuXoay = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tinh() {
    const E = +$("E").value, r = +$("r").value, R1 = +$("R1").value, d = DAY[$("day").selectedIndex], l = +$("l").value, S = +$("S").value;
    const R2 = d[2] * l / (S * 1e-6), ss = $("kieu").selectedIndex === 1;
    const RN = ss ? R1 * R2 / (R1 + R2) : R1 + R2, I = dong ? E / (RN + r) : 0, U = I * RN;
    const I1 = ss ? U / R1 : I, I2 = ss ? U / R2 : I, U1 = I1 * R1, U2 = I2 * R2;
    const vk = $("vk").selectedIndex, Uv = [U1, U2, dong ? E - I * r : E][vk];
    return { E: E, r: r, R1: R1, R2: R2, l: l, S: S, d: d, ss: ss, RN: RN, I: I, I1: I1, I2: I2, U1: U1, U2: U2, Uv: Uv, vk: vk };
  }
  function hop(c, P, x0, x1, y0, y1, z0, z1, mat, vien) {
    const q = [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
      [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]],
      [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]]
      .map(function (m, i) { const p = m.map(function (r) { return P(r[0], r[1], r[2]); }); return { p: p, z: p.reduce(function (s, r) { return s + r.z; }, 0) / 4, i: i }; })
      .sort(function (a, b) { return b.z - a.z; });
    q.slice(3).forEach(function (m) {
      c.beginPath(); m.p.forEach(function (r, j) { if (j) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y); }); c.closePath();
      c.fillStyle = mat[m.i === 0 || m.i === 1 ? 0 : m.i < 4 ? 1 : 2]; c.fill(); if (vien) { c.strokeStyle = vien; c.lineWidth = 1; c.stroke(); }
    });
    return P((x0 + x1) / 2, (y0 + y1) / 2, Math.min(z0, z1));
  }
  function duongDi(s) { // các đoạn dây có dòng điện: [điểm…], cường độ
    if (!s.ss) return [[[[-20, 4], [-20, 10], [20, 10], [20, -10], [-20, -10], [-20, -4]], s.I]];
    return [[[[-20, 4], [-20, 10], [10, 10]], s.I], [[[10, 10], [20, 10], [20, -10], [10, -10]], s.I1], [[[10, 10], [10, -10]], s.I2], [[[10, -10], [-20, -10], [-20, -4]], s.I]];
  }
  function ve(d) {
    const s = tinh(), c = ctx, P = function (x, y, z) { return cam.chieu(x, y, z || 0); };
    pha += d * 6;
    MP.nen(c, W, H);
    // bảng gỗ
    hop(c, P, -27, 27, -27, 16, 0, 1.2, ["#d9b98a", "#b8945f", "#caa676"], "rgba(0,0,0,.15)");
    // dây nối
    c.strokeStyle = "#b5462a"; c.lineWidth = 3; c.lineJoin = "round";
    duongDi(s).forEach(function (o) { c.beginPath(); o[0].forEach(function (q, i) { const r = P(q[0], q[1], -0.3); if (i) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y); }); c.stroke(); });
    c.lineWidth = 1;
    // hạt chỉ chiều dòng điện quy ước, chạy nhanh khi I lớn
    if (dong) duongDi(s).forEach(function (o) {
      const p = o[0], v = o[1]; let tong = 0; const doan = [];
      for (let i = 1; i < p.length; i++) { const L = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); doan.push([p[i - 1], p[i], tong, L]); tong += L; }
      const buoc = 3, lech = (pha * v * 4) % buoc;
      for (let u = lech; u < tong; u += buoc) {
        const g = doan.find(function (q) { return u >= q[2] && u <= q[2] + q[3]; }); if (!g) continue;
        const t = (u - g[2]) / g[3], r = P(g[0][0] + (g[1][0] - g[0][0]) * t, g[0][1] + (g[1][1] - g[0][1]) * t, -0.6);
        c.fillStyle = "#ffd34d"; c.beginPath(); c.arc(r.X, r.Y, 2.4 * r.s, 0, 7); c.fill();
      }
    });
    // nguồn điện
    const nP = hop(c, P, -23, -17, -5, 5, -4, 0, ["#2a5d8f", "#1d4670", "#3a73a8"], "rgba(0,0,0,.3)");
    c.fillStyle = "#fff"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(f(s.E, 1) + " V", nP.X, nP.Y + 4);
    const cp = P(-20, 6, -2); c.fillStyle = "#c8441b"; c.fillText("+", cp.X - 12, cp.Y + 4);
    // khoá K
    const k0 = P(-14, 10, -0.5), k1 = dong ? P(-8, 10, -0.5) : P(-9.5, 14, -3);
    hop(c, P, -15, -7, 9, 11, -0.6, 0, ["#e9edf2", "#c3ccd6", "#f4f6f8"], null);
    c.strokeStyle = "#17283b"; c.lineWidth = 3; c.beginPath(); c.moveTo(k0.X, k0.Y); c.lineTo(k1.X, k1.Y); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "italic 600 13px Cambria, serif"; const kn = P(-11, 15, -1); c.fillText("K", kn.X, kn.Y);
    // ampe kế
    dongHo(c, P, 0, 10, "A", f(s.I, 2) + " A", "#0b7a75");
    // R₁ (điện trở có vạch màu)
    hop(c, P, 18.6, 21.4, -5, 5, -2, 0, ["#e6d3a8", "#c8b183", "#efe0bd"], "rgba(0,0,0,.25)");
    [["#8a4512", 3], ["#17283b", 1], ["#c8441b", -1]].forEach(function (v) { const a = P(18.6, v[1], -2.01), b = P(21.4, v[1], -2.01); c.strokeStyle = v[0]; c.lineWidth = 3; c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.stroke(); });
    c.lineWidth = 1; nhanR(c, P(24, 0, -2), "R₁ = " + f(s.R1, 1) + " Ω");
    // R₂: cuộn dây nichrome/constantan trên ống sứ
    const nam = s.ss ? [10, 0, true] : [0, -10, false];
    const xa = nam[2] ? nam[0] : nam[0] - 6, xb = nam[2] ? nam[0] : nam[0] + 6, ya = nam[2] ? nam[1] - 6 : nam[1], yb = nam[2] ? nam[1] + 6 : nam[1];
    if (nam[2]) hop(c, P, xa - 1.3, xa + 1.3, ya, yb, -2.6, 0, ["#f2efe8", "#d8d2c4", "#fbf9f4"], "rgba(0,0,0,.2)");
    else hop(c, P, xa, xb, ya - 1.3, ya + 1.3, -2.6, 0, ["#f2efe8", "#d8d2c4", "#fbf9f4"], "rgba(0,0,0,.2)");
    c.strokeStyle = "#7d8794"; c.lineWidth = 1.5; c.beginPath();
    const vong = Math.round(6 + s.l * 8);
    for (let i = 0; i <= vong * 8; i++) {
      const t = i / (vong * 8), g = t * vong * 2 * Math.PI, u = -6 + 12 * t, a = 1.35 * Math.cos(g), z = -1.3 - 1.35 * Math.sin(g);
      const r = nam[2] ? P(xa + a, nam[1] + u, z) : P(nam[0] + u, ya + a, z);
      if (i) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y);
    }
    c.stroke(); c.lineWidth = 1;
    nhanR(c, nam[2] ? P(10, 8, -2) : P(0, -14, -2), "R₂ = ρl/S = " + f(s.R2, 2) + " Ω");
    // vôn kế mắc song song với phần tử được chọn
    const dau = [[[20, 5], [20, -5]], s.ss ? [[10, 6], [10, -6]] : [[-6, -10], [6, -10]], [[-20, 5], [-20, -5]]][s.vk];
    const vx = s.vk === 2 ? -14 : s.vk === 1 && !s.ss ? 14 : 2, vy = -20, Vp = P(vx, vy + 2.5, -3);
    c.strokeStyle = "#2a5d8f"; c.lineWidth = 1.8;
    dau.forEach(function (q, i) { const a = P(q[0], q[1], -1), m = P((q[0] + vx) / 2 + (i ? 3 : -3), (q[1] + vy) / 2, -6); c.beginPath(); c.moveTo(Vp.X + (i ? 8 : -8), Vp.Y); c.quadraticCurveTo(m.X, m.Y, a.X, a.Y); c.stroke(); });
    c.lineWidth = 1;
    dongHo(c, P, vx, vy, "V", f(s.Uv, 2) + " V", "#2a5d8f");
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Chấm vàng: chiều dòng điện quy ước, chạy nhanh khi I lớn. Kéo trên hình để xoay.", "Yellow dots: conventional current, faster when I is larger. Drag to turn."), 12, 18, 616);
    soLieu(s);
  }
  function dongHo(c, P, x, y, ki, so, mau) {
    const p = hop(c, P, x - 4, x + 4, y - 3, y + 3, -3, 0, ["#f4f6f8", "#c3ccd6", "#ffffff"], "rgba(0,0,0,.3)");
    c.fillStyle = "#17283b"; c.beginPath(); c.roundRect(p.X - 26 * p.s * 1.3, p.Y - 13, 52 * p.s * 1.3, 18, 3); c.fill();
    c.fillStyle = "#7df0c8"; c.font = "600 12px 'Courier New', monospace"; c.textAlign = "center"; c.fillText(so, p.X, p.Y + 1);
    c.fillStyle = mau; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText(ki, p.X, p.Y - 18);
  }
  function nhanR(c, p, chu) { c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillStyle = "#17283b"; c.fillText(chu, p.X + 4, p.Y + 4); }
  function soLieu(s) {
    const ds = [["R_N", f(s.RN, 2) + " Ω"], ["I = E/(R_N + r)", f(s.I, 3) + " A"], ["I₁ / I₂", f(s.I1, 3) + " / " + f(s.I2, 3) + " A"],
      ["U₁ / U₂", f(s.U1, 2) + " / " + f(s.U2, 2) + " V"], [MP.t("Vôn kế", "Voltmeter"), f(s.Uv, 2) + " V"], ["P = UI (R_N)", f(s.I * s.I * s.RN, 2) + " W"]];
    const el = $("so-lieu"); el.textContent = "";
    ds.forEach(function (q) { const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); el.appendChild(d); });
  }
  const TEN_VK = [["R₁", "R₁"], ["R₂", "R₂"], ["nguồn", "source"]];
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(z.ss ? "song song" : "nối tiếp", z.ss ? "parallel" : "series"), f(z.R1, 1), f(z.R2, 2), MP.t(TEN_VK[z.vk][0], TEN_VK[z.vk][1]), f(z.Uv, 2), f(z.Ip, 2), z.vk < 2 && z.Ip > 0 ? f(z.Uv / z.Ip, 2) : "–"]
        .forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    let vi = "Đóng khoá K, đọc ampe kế và vôn kế rồi ghi lại. Đổi E để có nhiều cặp U, I.", en = "Close switch K, read the ammeter and voltmeter and record them. Change E to get several pairs of U and I.";
    if (du.length) {
      const z = du[du.length - 1];
      if (z.vk < 2 && z.Ip > 0) { vi = "U/I của " + TEN_VK[z.vk][0] + " = " + f(z.Uv / z.Ip, 2) + " Ω, đúng bằng điện trở của nó: định luật Ohm U = IR."; en = "U/I for " + TEN_VK[z.vk][1] + " = " + f(z.Uv / z.Ip, 2) + " Ω, equal to its resistance: Ohm's law U = IR."; }
      else { vi = "Hiệu điện thế giữa hai cực nguồn U = E − Ir = " + f(z.Uv, 2) + " V, nhỏ hơn E khi có dòng điện."; en = "The voltage across the source terminals U = E − Ir = " + f(z.Uv, 2) + " V, less than E while current flows."; }
    }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
    doThi();
  }
  function doThi() {
    // đặc tuyến U – I của phần tử đã đo; đường thẳng là U = IR của R₁, R₂ hiện tại
    const s = tinh(), cac = [], mau = ["#c8441b", "#2a5d8f"];
    const iMax = Math.max(0.5, Math.ceil(Math.max.apply(null, du.map(function (z) { return z.Ip; }).concat([s.I1, s.I2])) * 12) / 10);
    [s.R1, s.R2].forEach(function (R, i) { cac.push({ kieu: "duong", diem: [[0, 0], [iMax, iMax * R]], mau: mau[i], day: 1.5 }); });
    [0, 1].forEach(function (k) { const d = du.filter(function (z) { return z.vk === k; }); if (d.length) cac.push({ kieu: "diem", diem: d.map(function (z) { return [z.Ip, z.Uv]; }), mau: mau[k], r: 5 }); });
    const uMax = Math.max(1, Math.ceil(Math.max(s.E, iMax * Math.min(s.R1, s.R2)) * 1.1));
    MP.nenDoThi(ctxDt, W, 260);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 200 }, { xMin: 0, xMax: iMax, yMin: 0, yMax: uMax, soLeX: 2, soLeY: uMax < 10 ? 1 : 0, tenX: "I (A)", tenY: "U (V)" }, cac);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Đỏ: R₁, xanh: R₂. Đường thẳng U = IR; chấm là các lần đo.", "Red: R₁, blue: R₂. Lines show U = IR; dots are your readings."), 64, 250, 556);
  }
  function nhan() {
    $("E-ra").textContent = f(+$("E").value, 1) + " V"; $("r-ra").textContent = f(+$("r").value, 1) + " Ω"; $("R1-ra").textContent = f(+$("R1").value, 1) + " Ω";
    $("l-ra").textContent = f(+$("l").value, 2) + " m"; $("S-ra").textContent = f(+$("S").value, 2) + " mm²";
  }
  ["E", "r", "R1", "l", "S"].forEach(function (id) { $(id).addEventListener("input", function () { nhan(); doThi(); }); });
  ["day", "kieu", "vk"].forEach(function (id) { $(id).addEventListener("change", doThi); });
  $("K").addEventListener("click", function () { dong = !dong; $("K").innerHTML = dong ? "<span class='vi'>Mở khoá K</span><span class='en'>Open switch K</span>" : "<span class='vi'>Đóng khoá K</span><span class='en'>Close switch K</span>"; });
  $("ghi").addEventListener("click", function () { const s = tinh(); du.push({ ss: s.ss, R1: s.R1, R2: s.R2, vk: s.vk, Uv: Math.round(s.Uv * 100) / 100, Ip: s.vk === 0 ? s.I1 : s.vk === 1 ? s.I2 : s.I }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 260); doThi(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); nut2D(); bang(); requestAnimationFrame(chay);
})();
