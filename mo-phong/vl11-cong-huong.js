/* Dao động tắt dần, dao động cưỡng bức, cộng hưởng (Vật lí 11, Bài 5). Con lắc lò xo treo vào giá rung. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const M = 1.0, K = 4 * Math.PI * Math.PI, A0 = 1.0, PX = 6, XL = 130, Y0 = 170, GX = 300; // A0, x tính bằng cm
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 330), ctxDt = MP.ve(dt, 640, 260), t = 0, x = 0, v = 0, truoc = 0, vet = [];
  const f = function (z, n) { const r = MP.so(z, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const tanSo = function () { return +$("f").value; }, b = function () { return +$("b").value; }, cb = function () { return $("cb").checked; };
  const giaTreo = function (tt) { return cb() ? A0 * Math.cos(2 * Math.PI * tanSo() * tt) : 0; };
  function bienDoLT(fr, bb) { const w = 2 * Math.PI * fr; return A0 * K / Math.sqrt(Math.pow(K - M * w * w, 2) + Math.pow(bb * w, 2)); }
  function buoc(h) {
    const n = 20, d = h / n;
    for (let i = 0; i < n; i++) { const a = (-K * (x - giaTreo(t)) - b() * v) / M; v += a * d; x += v * d; t += d; }
  }
  function ve() {
    const c = ctx, ys = giaTreo(t), top = 40 + ys * PX, yv = Y0 + x * PX;
    MP.nen(c, 640, 330);
    // động cơ và tay quay tạo dao động cưỡng bức của điểm treo
    MP.kimLoai(c, XL - 70, 14, 140, 10, true);
    c.fillStyle = "#43607f"; c.beginPath(); c.roundRect(XL + 40, 18, 60, 36, 6); c.fill();
    c.strokeStyle = "#d8dee6"; c.lineWidth = 2; c.beginPath(); c.arc(XL + 70, 36, 10, 0, 7); c.stroke();
    if (cb()) { const g = 2 * Math.PI * tanSo() * t; c.beginPath(); c.moveTo(XL + 70, 36); c.lineTo(XL + 70 + 10 * Math.sin(g), 36 - 10 * Math.cos(g)); c.stroke(); }
    c.lineWidth = 1;
    c.fillStyle = "#5b6877"; c.fillRect(XL - 20, top - 8, 40, 8); c.fillRect(XL - 3, 24, 6, top - 30);
    // lò xo
    const vong = 14, yc = yv - 24; c.strokeStyle = "#6b7682"; c.lineWidth = 3; c.beginPath(); c.moveTo(XL, top);
    for (let i = 0; i <= vong * 8; i++) { const p = i / (vong * 8); c.lineTo(XL + Math.sin(p * vong * 2 * Math.PI) * 14, top + 6 + p * (yc - top - 12)); }
    c.lineTo(XL, yc); c.stroke(); c.lineWidth = 1;
    // vật nặng
    MP.bong(c, .6); const g = c.createLinearGradient(XL - 26, 0, XL + 26, 0); g.addColorStop(0, "#9c5d1e"); g.addColorStop(.45, "#e2a35b"); g.addColorStop(1, "#9c5d1e");
    c.fillStyle = g; c.beginPath(); c.roundRect(XL - 26, yc, 52, 48, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("1 kg", XL, yc + 29);
    // vạch cân bằng
    c.strokeStyle = "#c8441b"; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(XL - 60, Y0); c.lineTo(GX - 8, Y0); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#c8441b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("O", XL - 62, Y0 - 4);
    // đồ thị x(t) cuộn trong 10 s
    c.fillStyle = "rgba(255,255,255,.85)"; c.beginPath(); c.roundRect(GX, 30, 330, 290, 8); c.fill();
    c.strokeStyle = "#c9d6e2"; c.beginPath(); c.moveTo(GX + 10, Y0); c.lineTo(GX + 320, Y0); c.stroke();
    c.fillStyle = "#4a5a6b"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText("x (cm)", GX + 8, 46); c.textAlign = "right"; c.fillText("t", GX + 320, Y0 - 6);
    const tlx = Math.min(PX, 125 / Math.max(1, ...vet.map(function (p) { return Math.abs(p[1]); })));
    c.strokeStyle = "#2a5d8f"; c.lineWidth = 2; c.beginPath();
    vet.forEach(function (p, i) { const u = GX + 320 - (t - p[0]) / 10 * 310, yy = Y0 + p[1] * tlx; if (i) c.lineTo(u, yy); else c.moveTo(u, yy); });
    c.stroke(); c.lineWidth = 1; c.textAlign = "left";
  }
  function bienDoDo() { let m = 0; vet.forEach(function (p) { if (t - p[0] < 4) m = Math.max(m, Math.abs(p[1])); }); return m; }
  function soLieu() {
    $("so-lieu").innerHTML = "<div><small>f<sub>0</sub></small><b>" + f(1, 2) + " Hz</b></div><div><small>" + MP.t("Biên độ (4 s gần nhất)", "Amplitude (last 4 s)") + "</small><b>" + f(bienDoDo(), 1) + " cm</b></div>" +
      (cb() ? "<div><small>" + MP.t("Biên độ ổn định (lí thuyết)", "Steady amplitude (theory)") + "</small><b>" + f(bienDoLT(tanSo(), b()), 1) + " cm</b></div>" : "");
  }
  function doThi() {
    const c = ctxDt, d = [], bb = b();
    const pk = Math.max(bienDoLT(1, bb), du.filter(function (z) { return Math.abs(z.b - bb) < 1e-9; }).reduce(function (m, z) { return Math.max(m, z.A); }, 0));
    const yM = Math.min(40, Math.max(5, Math.ceil(pk * 1.2 / 5) * 5));
    MP.nenDoThi(c, 640, 260);
    for (let fr = 0.2; fr <= 2.0001; fr += 0.005) d.push([fr, Math.min(yM, bienDoLT(fr, bb))]);
    const ds = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    const r = du.filter(function (z) { return Math.abs(z.b - bb) < 1e-9; });
    if (r.length) ds.push({ kieu: "diem", diem: r.map(function (z) { return [z.f, Math.min(yM, z.A)]; }), mau: "#0b7a75", r: 5 });
    if (cb()) ds.push({ kieu: "diem", diem: [[tanSo(), Math.min(yM, bienDoLT(tanSo(), bb))]], mau: "#c8441b", r: 6 });
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 200 }, { xMin: 0, xMax: 2, soLeX: 1, yMin: 0, yMax: yM, tenX: "f (Hz)", tenY: "A (cm)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>Đường cộng hưởng với lực cản b = " + f(bb, 1) + " kg/s. Đỉnh ở gần f = f<sub>0</sub> = 1 Hz; lực cản càng nhỏ, đỉnh càng cao và nhọn.</span><span class='en'>Resonance curve for damping b = " + MP.so(bb, 1).replace(",", ".") + " kg/s. The peak is near f = f<sub>0</sub> = 1 Hz; the smaller the damping, the higher and sharper the peak.</span>";
  }
  function vongLap(now) {
    const h = Math.min(0.04, (now - truoc) / 1000); truoc = now;
    buoc(h); vet.push([t, x]); while (vet.length && t - vet[0][0] > 10) vet.shift();
    ve(); soLieu(); requestAnimationFrame(vongLap);
  }
  function ghi() {
    if (!cb()) { $("kq").innerHTML = "<span class='vi'>Bật lực cưỡng bức, đợi biên độ ổn định (khoảng 10 s) rồi ghi.</span><span class='en'>Turn on the driving force, wait for the amplitude to settle (about 10 s), then record.</span>"; return; }
    du.push({ f: tanSo(), b: b(), A: Math.round(bienDoDo() * 10) / 10 }); $("kq").textContent = ""; bang();
  }
  function bang() {
    const bg = $("bang"); bg.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(d.b, 1), f(d.f, 2), f(d.A, 1)].forEach(function (z) { const td = document.createElement("td"); td.textContent = z; tr.appendChild(td); });
      bg.appendChild(tr);
    });
    doThi();
  }
  function nhan() { $("f-ra").textContent = f(tanSo(), 2) + " Hz"; $("b-ra").textContent = f(b(), 1) + " kg/s"; doThi(); }
  ["f", "b"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("cb").addEventListener("change", nhan);
  $("keo").addEventListener("click", function () { x = 15; v = 0; });
  $("lai").addEventListener("click", function () { x = 0; v = 0; vet = []; });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 330); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  nhan(); bang(); truoc = performance.now(); requestAnimationFrame(vongLap);
})();
