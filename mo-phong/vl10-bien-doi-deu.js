/* Chuyển động thẳng biến đổi đều (Vật lí 10, Bài 8, 9). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const TMAX = 10, cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, 640, 200), ctxDt = MP.ve(dt, 640, 420), t = 0, chay = false, truoc = 0;
  const v0 = function () { return +$("v0").value; }, a = function () { return +$("a").value; };
  function khoangD() {
    let lo = 0, hi = 0;
    for (let i = 0; i <= 200; i++) { const d = C.dBdd(v0(), a(), TMAX * i / 200); lo = Math.min(lo, d); hi = Math.max(hi, d); }
    const b = MP.buocDep(Math.max(10, hi - lo), 5); return [Math.floor(lo / b) * b, Math.ceil(hi / b) * b || b];
  }
  function veXe() {
    const c = ctx, [lo, hi] = khoangD(), X = function (d) { return 40 + (d - lo) / (hi - lo) * 560; };
    MP.nen(c, 640, 200);
    // mặt đường nhựa và vạch kẻ
    const g = c.createLinearGradient(0, 110, 0, 170); g.addColorStop(0, "#56606b"); g.addColorStop(1, "#3b434c");
    c.fillStyle = g; c.fillRect(0, 110, 640, 60); c.fillStyle = "#f4f1e6"; for (let x = 0; x < 640; x += 40) c.fillRect(x, 138, 22, 3);
    c.fillStyle = "#17283b"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const b = MP.buocDep(hi - lo, 8);
    for (let d = lo; d <= hi + 1e-9; d += b) { c.fillRect(X(d), 170, 1, 6); c.fillText(MP.so(d, 0), X(d), 190); }
    c.fillText("O", X(0), 104); c.fillRect(X(0) - 1, 106, 2, 64);
    // ô tô (hướng theo dấu v)
    const d = C.dBdd(v0(), a(), t), v = C.vBdd(v0(), a(), t), x = X(d), h = v < 0 ? -1 : 1;
    c.save(); c.translate(x, 128); c.scale(h, 1);
    MP.bong(c); const th = c.createLinearGradient(0, -30, 0, 0); th.addColorStop(0, "#f07a4f"); th.addColorStop(1, "#a3320f");
    c.fillStyle = th; c.beginPath(); c.roundRect(-30, -22, 60, 18, 6); c.fill(); c.beginPath(); c.roundRect(-16, -36, 30, 16, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#cfe6f7"; c.fillRect(-12, -33, 11, 10); c.fillRect(1, -33, 10, 10);
    c.fillStyle = "#1c2530"; [-18, 18].forEach(function (u) { c.beginPath(); c.arc(u, -4, 7, 0, 7); c.fill(); });
    c.fillStyle = "#c9d2db"; [-18, 18].forEach(function (u) { c.beginPath(); c.arc(u, -4, 3, 0, 7); c.fill(); });
    c.fillStyle = "#ffe27a"; c.fillRect(27, -18, 4, 5);
    c.restore();
    // vectơ v và a
    function muiTen(y, gt, k, mau, nhan) {
      if (Math.abs(gt) < 1e-9) return; const L = gt * k, e = x + L;
      c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(e, y); c.stroke();
      c.beginPath(); c.moveTo(e, y); c.lineTo(e - Math.sign(L) * 10, y - 6); c.lineTo(e - Math.sign(L) * 10, y + 6); c.fill(); c.lineWidth = 1;
      c.font = "italic 600 15px 'Cambria Math', Cambria, serif"; c.fillText(nhan, e + Math.sign(L) * 12, y + 5);
    }
    muiTen(36, v, 10, "#2a5d8f", "v"); muiTen(62, a(), 25, "#8a3fb0", "a");
  }
  function veDt() {
    const c = ctxDt; MP.nenDoThi(c, 640, 420);
    const vs = [], ds = [], vsH = [], dsH = [];
    let vlo = 0, vhi = 0, dlo = 0, dhi = 0;
    for (let i = 0; i <= 200; i++) {
      const tt = TMAX * i / 200, v = C.vBdd(v0(), a(), tt), d = C.dBdd(v0(), a(), tt);
      vlo = Math.min(vlo, v); vhi = Math.max(vhi, v); dlo = Math.min(dlo, d); dhi = Math.max(dhi, d);
      (tt <= t ? vs : vsH).push([tt, v]); (tt <= t ? ds : dsH).push([tt, d]);
    }
    vs.push([t, C.vBdd(v0(), a(), t)]); ds.push([t, C.dBdd(v0(), a(), t)]);
    const bv = MP.buocDep(Math.max(2, vhi - vlo), 4), bd = MP.buocDep(Math.max(5, dhi - dlo), 4);
    const kv = { x: 50, y: 14, w: 570, h: 165 }, kd = { x: 50, y: 226, w: 570, h: 165 };
    const tcV = { xMin: 0, xMax: TMAX, yMin: Math.floor(vlo / bv) * bv, yMax: Math.ceil(vhi / bv) * bv || bv, tenX: "t (s)", tenY: "v (m/s)" };
    const tcD = { xMin: 0, xMax: TMAX, yMin: Math.floor(dlo / bd) * bd, yMax: Math.ceil(dhi / bd) * bd || bd, tenX: "t (s)", tenY: "d (m)" };
    const tr = MP.doThi(c, kv, tcV, []);
    if ($("dien-tich").checked && t > 0) {
      c.save(); c.beginPath(); c.moveTo(tr.X(0), tr.Y(0)); vs.forEach(function (p) { c.lineTo(tr.X(p[0]), tr.Y(p[1])); }); c.lineTo(tr.X(t), tr.Y(0)); c.closePath();
      c.fillStyle = "rgba(11,122,117,.22)"; c.fill(); c.restore();
    }
    MP.doThi(c, kv, tcV, [{ kieu: "duong", diem: vsH, mau: "#d7dde4" }, { kieu: "duong", diem: vs, mau: "#2a5d8f", day: 3 }]);
    MP.doThi(c, kd, tcD, [{ kieu: "duong", diem: dsH, mau: "#d7dde4" }, { kieu: "duong", diem: ds, mau: "#c8441b", day: 3 }]);
    [kv, kd].forEach(function (k) { const X = k.x + t / TMAX * k.w; c.strokeStyle = "#17283b"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(X, k.y); c.lineTo(X, k.y + k.h); c.stroke(); c.setLineDash([]); });
    $("kq-dt").innerHTML = $("dien-tich").checked
      ? "<span class='vi'>Diện tích (có dấu) dưới đồ thị v–t từ 0 đến t = </span><span class='en'>Signed area under the v–t graph from 0 to t = </span>" + MP.so(C.dBdd(v0(), a(), t), 2) + " m = d"
      : "<span class='vi'>Độ dốc đồ thị v–t bằng gia tốc a.</span><span class='en dong'>The gradient of the v–t graph is the acceleration a.</span>";
  }
  function soLieu() {
    const v = C.vBdd(v0(), a(), t), d = C.dBdd(v0(), a(), t), kieu = Math.abs(v) < 1e-9 || a() === 0 ? (a() === 0 ? ["thẳng đều", "uniform"] : ["dừng tức thời", "momentarily at rest"]) : a() * v > 0 ? ["nhanh dần đều", "speeding up"] : ["chậm dần đều", "slowing down"];
    $("so-lieu").innerHTML = "<div><small>t</small><b>" + MP.so(t, 2) + " s</b></div><div><small>v</small><b>" + MP.so(v, 2) + " m/s</b></div><div><small>d</small><b>" + MP.so(d, 2) + " m</b></div>" +
      "<div><small><span class='vi'>Kiểu chuyển động</span><span class='en'>Motion</span></small><b><span class='vi'>" + kieu[0] + "</span><span class='en dong'>" + kieu[1] + "</span></b></div>";
    $("pt").textContent = "v = " + MP.so(v0(), 0) + (a() < 0 ? " − " : " + ") + MP.so(Math.abs(a()), 1) + "t (m/s);  d = " + MP.so(v0(), 0) + "t" + (a() < 0 ? " − " : " + ") + MP.so(Math.abs(a()) / 2, 2) + "t² (m)";
  }
  function veHet() { veXe(); veDt(); soLieu(); }
  function nhan() { $("v0-ra").textContent = $("v0").value + " m/s"; $("a-ra").textContent = MP.so(a(), 1) + " m/s²"; veHet(); }
  ["v0", "a"].forEach(function (id) { $(id).addEventListener("input", function () { t = 0; nhan(); }); });
  $("dien-tich").addEventListener("change", veDt);
  function vong(now) {
    if (!chay) return;
    t = Math.min(TMAX, t + Math.min(0.1, (now - truoc) / 1000)); truoc = now; veHet();
    if (t >= TMAX) { chay = false; nutChay(); return; }
    requestAnimationFrame(vong);
  }
  function nutChay() { $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : "<span class='vi'>Chạy</span><span class='en'>Run</span>"; }
  $("chay").addEventListener("click", function () { if (t >= TMAX) t = 0; chay = !chay; nutChay(); if (chay) { truoc = performance.now(); requestAnimationFrame(vong); } });
  $("lai").addEventListener("click", function () { chay = false; t = 0; nutChay(); veHet(); });
  const du = [];
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(z.v0, 1), MP.so(z.a, 1), MP.so(z.t, 2), MP.so(z.v, 2), MP.so(z.d, 2), MP.so(z.v * z.v - z.v0 * z.v0, 2), MP.so(2 * z.a * z.d, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  $("ghi").addEventListener("click", function () { du.push({ v0: v0(), a: a(), t: t, v: C.vBdd(v0(), a(), t), d: C.dBdd(v0(), a(), t) }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(veHet);
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 200); ctxDt = MP.ve(dt, 640, 420); veHet(); });
  nhan();
})();
