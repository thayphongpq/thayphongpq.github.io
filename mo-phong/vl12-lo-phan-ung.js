/* Lò phản ứng hạt nhân – thanh điều khiển (Vật lí 12, Bài 22: phản ứng phân hạch, phản ứng dây chuyền). Hình 3D (ba-chieu.js).
   Mô hình đơn giản cho học sinh: hệ số nhân nơtron k = k_thanh + k_nhiệt, với k_thanh = 1,06 − 0,12·(độ cắm sâu) và
   k_nhiệt = −0,0003·(T − 290 °C) (nước nóng lên làm giảm phản ứng). Số nơtron N: dN/dt = (k − 1)/Λ·N với Λ = 0,1 s (đã làm chậm để dễ quan sát).
   Công suất P = 100·N (MW). Nhiệt độ: C·dT/dt = P − 5·q·(T − 280) với C = 50 MW·s/°C, q là lưu lượng bơm (0–1). Tự dập lò khi T ≥ 380 °C. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, LAM = 0.1, C = 50;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 260);
  const cam = BC.mayQuay(cv, { cx: 320, cy: 230, k: 12, yaw: 0.6, pitch: 0.3, f: 80 });
  cam.tuXoay = false;
  let N = 0.5, T = 290, ins = 0.5, insDich = 0.5, dap = false, tach = 0, tachDich = 0, t = 0, vet = [], ntr = [], loe = [];
  const f = function (q, k) { const r = MP.so(q, k); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const P = function (x, y, z) { return cam.chieu(x, y, z); };
  const NHIEN = [], DK = [];
  for (const x of [-3.2, 0, 3.2]) for (const z of [-3.2, 0, 3.2]) NHIEN.push([x, z]);
  for (const x of [-1.6, 1.6]) for (const z of [-1.6, 1.6]) DK.push([x, z]);
  function heSo() { return 1.06 - 0.12 * ins - 0.0003 * (T - 290); }

  function veOng(c, y0, y1, r, mau) {
    const q = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2; q.push([r * Math.cos(a), r * Math.sin(a)]); }
    c.strokeStyle = mau; c.lineWidth = 1.5;
    [y0, y1].forEach(function (y) { c.beginPath(); q.forEach(function (o, i) { const A = P(o[0], y, o[1]); if (i) c.lineTo(A.X, A.Y); else c.moveTo(A.X, A.Y); }); c.stroke(); });
    let tr = null, ph = null;
    q.forEach(function (o) { const A = P(o[0], y0, o[1]); if (!tr || A.X < tr.X) tr = { X: A.X, o: o }; if (!ph || A.X > ph.X) ph = { X: A.X, o: o }; });
    [tr, ph].forEach(function (g) { const a = P(g.o[0], y0, g.o[1]), b = P(g.o[0], y1, g.o[1]); c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.stroke(); });
  }
  function dia(c, y, r, mau) {
    c.fillStyle = mau; c.strokeStyle = "rgba(23,40,59,.5)"; c.beginPath();
    for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2, A = P(r * Math.cos(a), y, r * Math.sin(a)); if (i) c.lineTo(A.X, A.Y); else c.moveTo(A.X, A.Y); }
    c.closePath(); c.fill(); c.stroke();
  }
  function thanh(c, x, z, y0, y1, mau, ro) {
    const a = P(x, y0, z), b = P(x, y1, z);
    return { z: (a.z + b.z) / 2, ve: function () { c.strokeStyle = mau; c.lineWidth = Math.max(2, ro * a.s * cam.k * 0.9); c.lineCap = "round"; c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.stroke(); c.lineCap = "butt"; c.lineWidth = 1; } };
  }
  function nhanChu(c, q, vi, en) {
    const A = P(q[0], q[1], q[2]); c.font = "bold 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const s = MP.t(vi, en), w = c.measureText(s).width + 10;
    c.fillStyle = "rgba(255,255,255,.88)"; c.fillRect(A.X - w / 2, A.Y - 16, w, 18); c.fillStyle = "#17283b"; c.fillText(s, A.X, A.Y - 3);
  }
  function buoc(d) {
    if (dap) insDich = 1;
    ins += Math.sign(insDich - ins) * Math.min(Math.abs(insDich - ins), (dap ? 0.8 : 0.25) * d);
    const q = +$("bom").value / 100;
    for (let i = 0; i < 5; i++) {
      const h = d / 5, k = heSo();
      N += ((k - 1) / LAM * N + 1e-4) * h; N = Math.max(1e-4, Math.min(30, N));
      T += (100 * N - 5 * q * (T - 280)) / C * h;
    }
    if (T >= 380 && !dap) { dap = true; thongBao("tu"); }
    t += d; if (!vet.length || t - vet[vet.length - 1][0] > 0.2) { vet.push([t, 100 * N, T]); if (vet.length > 300) vet.shift(); }
  }
  function ve(d) {
    const c = ctx; buoc(d); tach += (tachDich - tach) * Math.min(1, d * 6);
    MP.nen(c, W, H);
    const e = tach, Pw = 100 * N, sang = Math.min(1, Math.log10(1 + Pw) / 2.8);
    const yNap = 7 + 7 * e, dDK = 6 * e, gian = 1 + 0.7 * e;
    // đáy và thành sau của thùng lò
    dia(c, -7, 6, "rgba(160,175,190,.8)");
    veOng(c, -7, 7, 6, "rgba(23,40,59,.3)");
    // nước làm mát phát sáng xanh (bức xạ Cherenkov) theo công suất
    c.fillStyle = "rgba(" + Math.round(80 - 40 * sang) + "," + Math.round(160 + 60 * sang) + ",255," + (0.12 + 0.35 * sang) + ")";
    const t1 = P(-6, 5, 0), t2 = P(6, 5, 0), b1 = P(-6, -7, 0), b2 = P(6, -7, 0);
    c.beginPath(); c.moveTo(t1.X, t1.Y); c.lineTo(t2.X, t2.Y); c.lineTo(b2.X, b2.Y); c.lineTo(b1.X, b1.Y); c.closePath(); c.fill();
    // thanh nhiên liệu và thanh điều khiển, vẽ từ xa đến gần
    const ds = [];
    NHIEN.forEach(function (o) { ds.push(thanh(c, o[0] * gian, o[1] * gian, -6, 4, "rgb(" + Math.round(200 + 55 * sang) + "," + Math.round(120 + 60 * sang) + ",40)", 0.7)); });
    const yDay = -6 + 10 * (1 - ins) + dDK;
    DK.forEach(function (o) { ds.push(thanh(c, o[0] * gian, o[1] * gian, yDay, yDay + 11, "#2f3640", 0.45)); });
    ds.sort(function (a, b) { return b.z - a.z; }).forEach(function (q) { q.ve(); });
    // nơtron bay ra từ thanh nhiên liệu; bị thanh điều khiển hấp thụ
    const sinh = Math.min(40, Pw * 0.12) * d * 6;
    for (let i = 0; i < sinh; i++) {
      if (ntr.length > 260) break;
      const o = NHIEN[Math.floor(Math.random() * NHIEN.length)], a = Math.random() * Math.PI * 2, b = Math.random() * 2 - 1;
      ntr.push({ x: o[0] * gian, y: -6 + Math.random() * 10, z: o[1] * gian, vx: Math.cos(a) * 6, vy: b * 3, vz: Math.sin(a) * 6, s: 0.6 });
      if (Math.random() < 0.15) loe.push({ x: o[0] * gian, y: -6 + Math.random() * 10, z: o[1] * gian, s: 0.25 });
    }
    ntr = ntr.filter(function (q) {
      q.x += q.vx * d; q.y += q.vy * d; q.z += q.vz * d; q.s -= d;
      const hut = DK.some(function (o) { return Math.hypot(q.x - o[0] * gian, q.z - o[1] * gian) < 0.6 && q.y > yDay && q.y < yDay + 11; });
      if (hut || q.s <= 0 || Math.hypot(q.x, q.z) > 6) return false;
      const A = P(q.x, q.y, q.z); c.fillStyle = "#e8f0ff"; c.strokeStyle = "#3f78ad"; c.beginPath(); c.arc(A.X, A.Y, 2.2, 0, 7); c.fill(); c.stroke();
      return true;
    });
    loe = loe.filter(function (q) { q.s -= d; if (q.s <= 0) return false; const A = P(q.x, q.y, q.z); c.fillStyle = "rgba(255,220,80," + (q.s * 3) + ")"; c.beginPath(); c.arc(A.X, A.Y, 6 * (1 - q.s * 2) + 3, 0, 7); c.fill(); return true; });
    // thành trước, nắp lò, cơ cấu kéo thanh điều khiển
    veOng(c, -7, 7, 6, "rgba(23,40,59,.75)");
    dia(c, yNap, 6.3, "rgba(150,165,180,.55)");
    const k1 = P(0, yNap, 0), k2 = P(0, yDay + 11 + 1.5, 0);
    c.strokeStyle = "#6b7682"; c.lineWidth = 5; c.beginPath(); c.moveTo(k2.X, k2.Y); c.lineTo(k1.X, k1.Y); c.stroke(); c.lineWidth = 1;
    // ống nước làm mát vào (lạnh) và ra (nóng)
    const nongMau = "rgb(" + Math.round(Math.min(255, 120 + (T - 280) * 1.6)) + ",80,60)";
    let a = P(-6, -4, 0), b = P(-11, -4, 0); c.strokeStyle = "#3f78ad"; c.lineWidth = 6; c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.stroke();
    a = P(6, 4, 0); b = P(11, 4, 0); c.strokeStyle = nongMau; c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.stroke(); c.lineWidth = 1;
    if (tach > 0.35) {
      nhanChu(c, [0, yNap + 1.5, 0], "Nắp lò", "Vessel lid");
      nhanChu(c, [DK[3][0] * gian, yDay + 12.5, 0], "Thanh điều khiển (hấp thụ nơtron)", "Control rods (absorb neutrons)");
      nhanChu(c, [3.2 * gian + 1, -7.5, 3.2 * gian], "Thanh nhiên liệu urani", "Uranium fuel rods");
      nhanChu(c, [-11, -2.5, 0], "Nước lạnh vào", "Cold water in");
      nhanChu(c, [11, 5.5, 0], "Nước nóng ra", "Hot water out");
    }
    if (dap) { c.fillStyle = "#c8441b"; c.font = "bold 16px Arial"; c.textAlign = "left"; c.fillText(MP.t("ĐÃ DẬP LÒ", "SCRAM"), 14, 26); }
    soLieu();
  }
  function trangThai(k) { return k > 1.0005 ? MP.t("vượt hạn (công suất tăng)", "supercritical (power rising)") : k < 0.9995 ? MP.t("dưới hạn (công suất giảm)", "subcritical (power falling)") : MP.t("tới hạn (ổn định)", "critical (steady)"); }
  function soLieu() {
    const el = $("so-lieu"), k = heSo(); el.textContent = "";
    [[MP.t("Hệ số nhân nơtron k", "Neutron multiplication factor k"), f(k, 4)], [MP.t("Trạng thái", "State"), trangThai(k)],
      [MP.t("Công suất", "Power"), f(100 * N, 0) + " MW"], [MP.t("Nhiệt độ nước", "Water temperature"), f(T, 0) + " °C"]]
      .forEach(function (q) { const dv = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; dv.appendChild(sm); dv.appendChild(b); el.appendChild(dv); });
  }
  function doThi() {
    MP.nenDoThi(ctxDt, W, 260);
    if (vet.length < 2) return;
    const t0 = vet[0][0], t1 = Math.max(t0 + 10, vet[vet.length - 1][0]);
    MP.doThi(ctxDt, { x: 70, y: 14, w: 550, h: 200 }, { xMin: t0, xMax: t1, yMin: 0, yMax: 600, soLeX: 0, soLeY: 0, tenX: "t (s)", tenY: MP.t("P (MW) · T (°C)", "P (MW) · T (°C)") },
      [{ kieu: "duong", diem: vet.map(function (q) { return [q[0], Math.min(600, q[1])]; }), mau: "#c8441b", day: 2.5 },
        { kieu: "duong", diem: vet.map(function (q) { return [q[0], q[2]]; }), mau: "#2a5d8f", day: 2 },
        { kieu: "duong", diem: [[t0, 380], [t1, 380]], mau: "rgba(200,68,27,.5)", day: 1, net: [6, 4] }]);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Đỏ: công suất P (MW). Xanh: nhiệt độ nước (°C). Nét đứt: 380 °C, lò tự dập.", "Red: power P (MW). Blue: water temperature (°C). Dashed: 380 °C, automatic shutdown."), 70, 250, 550);
  }
  function thongBao(k) {
    const m = {
      tu: ["Nước quá nóng (380 °C): hệ thống an toàn tự cắm hết thanh điều khiển để dập lò.", "The water reached 380 °C: the safety system dropped all control rods to shut the reactor down."],
      dap: ["Dập lò khẩn cấp: thanh điều khiển cắm hết vào lõi, hấp thụ nơtron, k < 1 nên phản ứng dây chuyền tắt dần.", "Emergency shutdown: the control rods drop fully into the core and absorb neutrons; k < 1 so the chain reaction dies out."],
      lai: ["Đã khởi động lại. Kéo từ từ thanh điều khiển lên để k vượt 1 một chút.", "Restarted. Raise the control rods slowly so that k just exceeds 1."]
    }[k];
    $("kq").innerHTML = "<span class='vi'>" + m[0] + "</span><span class='en'>" + m[1] + "</span>";
  }
  function nhan() {
    $("ins-ra").textContent = Math.round(+$("ins").value * 100) + " %"; $("bom-ra").textContent = $("bom").value + " %";
    $("tach-ra").textContent = Math.round(+$("tach").value * 100) + " %";
  }
  $("ins").addEventListener("input", function () { if (!dap) insDich = +$("ins").value; nhan(); });
  $("bom").addEventListener("input", nhan);
  $("tach").addEventListener("input", function () { tachDich = +$("tach").value; nhan(); });
  $("dap").addEventListener("click", function () { dap = true; thongBao("dap"); });
  $("lai").addEventListener("click", function () { dap = false; $("ins").value = 0.6; insDich = 0.6; T = Math.min(T, 300); thongBao("lai"); nhan(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); doThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 260); doThi(); });
  let truoc = 0, dem = 0;
  function vong(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); if (dem++ % 10 === 0) doThi(); requestAnimationFrame(vong); }
  nhan(); nut2D(); requestAnimationFrame(vong);
})();
