/* Đồ thị độ dịch chuyển – thời gian (Vật lí 10, Bài 4, 5, 7). */
(function () {
  "use strict";
  const le = function (b) { for (let d = 0; d < 4; d++) if (Math.abs(b * Math.pow(10, d) - Math.round(b * Math.pow(10, d))) < 1e-9) return d; return 3; };
  const $ = function (id) { return document.getElementById(id); };
  const DT = 3, L = 40, R = 600, DUONG = 120, cv = $("cv"), dt = $("dt"), du = [];
  const MAU = ["#c8441b", "#2a5d8f", "#0b7a75"];
  let ctx = MP.ve(cv, 640, 200), ctxDt = MP.ve(dt, 640, 280), chay = null, t = 0, vet = [{ t: 0, d: 0 }];
  const v = function () { return [+$("v1").value, +$("v2").value, +$("v3").value]; };
  const f = function (x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; };
  let XMIN = -10, XMAX = 20;
  const X = function (d) { return L + (d - XMIN) / (XMAX - XMIN) * (R - L); };
  function khung0(vs) {
    const ds = [0, DT, 2 * DT, 3 * DT].map(function (tt) { return trang(tt, vs).d; });
    let a = Math.floor((Math.min.apply(null, ds) - 3) / 5) * 5, b = Math.ceil((Math.max.apply(null, ds) + 3) / 5) * 5;
    if (b - a < 20) { const c = (a + b) / 2; a = Math.floor((c - 10) / 5) * 5; b = a + 20; }
    XMIN = a; XMAX = b;
  }
  function trang(tt, vs) {
    let d = 0, s = 0;
    for (let i = 0; i < 3; i++) { const h = Math.max(0, Math.min(DT, tt - i * DT)); d += vs[i] * h; s += Math.abs(vs[i]) * h; }
    const k = Math.min(2, Math.floor(Math.min(tt, 3 * DT - 1e-9) / DT));
    return { d: d, s: s, v: vs[k], k: k };
  }
  function ve() {
    const c = ctx, vs = chay ? chay.v : v(); khung0(vs); const st = trang(t, vs), px = X(st.d), buoc = XMAX - XMIN > 40 ? 10 : 5;
    MP.nen(c, 640, 200, DUONG + 26);
    // đường và vạch mét
    c.fillStyle = "#4a535d"; c.fillRect(0, DUONG + 8, 640, 18);
    c.fillStyle = "#f4f1e6"; for (let x = 10; x < 640; x += 40) c.fillRect(x, DUONG + 16, 20, 2);
    c.fillStyle = "rgba(23,40,59,.7)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let d = XMIN; d <= XMAX; d += buoc) { c.fillRect(X(d), DUONG + 26, 1, 6); c.fillText(f(d, 0), X(d), DUONG + 44); }
    c.textAlign = "right"; c.fillText("x (m)", 636, DUONG + 58);
    // gốc O
    c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("O", X(0), DUONG - 90);
    c.strokeStyle = "#17283b"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X(0), DUONG - 84); c.lineTo(X(0), DUONG + 26); c.stroke(); c.setLineDash([]);
    // vết đã đi
    c.strokeStyle = "rgba(138,63,176,.5)"; c.lineWidth = 3; c.beginPath();
    vet.forEach(function (p, i) { const yy = DUONG - 44 + Math.min(8, p.t); if (i) c.lineTo(X(p.d), yy); else c.moveTo(X(p.d), yy); }); c.stroke(); c.lineWidth = 1;
    // vectơ độ dịch chuyển
    if (Math.abs(st.d) > 0.2) {
      const y = DUONG - 62, e = px, g = st.d > 0 ? 1 : -1;
      c.strokeStyle = c.fillStyle = "#2a5d8f"; c.lineWidth = 3; c.beginPath(); c.moveTo(X(0), y); c.lineTo(e, y); c.stroke(); c.lineWidth = 1;
      c.beginPath(); c.moveTo(e, y); c.lineTo(e - g * 10, y - 6); c.lineTo(e - g * 10, y + 6); c.fill();
      c.font = "italic 700 14px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("d = " + f(st.d, 1) + " m", (X(0) + e) / 2, y - 8);
    }
    // xe
    const hg = st.v < 0 ? -1 : 1;
    c.save(); c.translate(px, DUONG); c.scale(hg, 1);
    MP.bong(c); c.fillStyle = MAU[st.k]; c.beginPath(); c.roundRect(-22, -22, 44, 16, 5); c.fill(); c.beginPath(); c.roundRect(-12, -34, 24, 14, 5); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(-8, -31, 9, 8); c.fillRect(3, -31, 7, 8);
    c.fillStyle = "#1f2933"; [-12, 12].forEach(function (w) { c.beginPath(); c.arc(w, -5, 6, 0, 7); c.fill(); });
    c.restore();
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 280);
    const vs = chay ? chay.v : v(), xs = [0, DT, 2 * DT, 3 * DT].map(function (tt) { return trang(tt, vs).d; });
    const m = Math.max(4, Math.max.apply(null, xs.map(Math.abs))), b = MP.buocDep(m, 2), yM = b * Math.ceil(m * 1.1 / b);
    const day = [];
    for (let i = 0; i < 3; i++) day.push({ kieu: "duong", diem: vet.filter(function (p) { return p.t >= i * DT - 1e-9 && p.t <= (i + 1) * DT + 1e-9; }).map(function (p) { return [p.t, p.d]; }), mau: MAU[i], day: 3 });
    if (!chay && t === 0) for (let i = 0; i < 3; i++) day.push({ kieu: "duong", diem: [[i * DT, xs[i]], [(i + 1) * DT, xs[i + 1]]], mau: MAU[i], day: 1.5, net: [6, 5] });
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 225 }, { xMin: 0, xMax: 3 * DT, yMin: -yM, yMax: yM, soLeY: le(MP.buocDep(2 * yM, 5)), tenX: "t (s)", tenY: "d (m)" }, day);
  }
  function soLieu() {
    const vs = chay ? chay.v : v(), st = trang(t, vs);
    $("so-lieu").innerHTML = "<div><small>t</small><b>" + f(t, 1) + " s</b></div><div><small>v</small><b>" + f(st.v, 1) + " m/s</b></div><div><small>d</small><b>" + f(st.d, 1) + " m</b></div><div><small>s</small><b>" + f(st.s, 1) + " m</b></div>" +
      "<div><small><span class='vi'>Vận tốc TB</span><span class='en'>Average velocity</span> = d/t</small><b>" + (t > 0 ? f(st.d / t, 2) : "–") + " m/s</b></div><div><small><span class='vi'>Tốc độ TB</span><span class='en'>Average speed</span> = s/t</small><b>" + (t > 0 ? f(st.s / t, 2) : "–") + " m/s</b></div>";
  }
  function veHet() { ve(); doThi(); soLieu(); }
  function nhan() {
    ["v1", "v2", "v3"].forEach(function (id) { $(id + "-ra").textContent = f(+$(id).value, 1) + " m/s"; });
    if (!chay) { t = 0; vet = [{ t: 0, d: 0 }]; veHet(); }
  }
  ["v1", "v2", "v3"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  function batDau() {
    if (chay) return;
    chay = { v: v(), bd: performance.now() }; t = 0; vet = [{ t: 0, d: 0 }]; $("chay").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    t = Math.min(3 * DT, (now - chay.bd) / 1000);
    const stg = Math.floor(t / DT); if (vet.length && Math.floor(vet[vet.length - 1].t / DT) < stg && stg < 3) vet.push({ t: stg * DT, d: trang(stg * DT, chay.v).d });
    vet.push({ t: t, d: trang(t, chay.v).d }); veHet();
    if (t < 3 * DT) { requestAnimationFrame(khung); return; }
    const st = trang(t, chay.v); du.push({ v: chay.v, d: st.d, s: st.s }); const xong = chay; chay = null; $("chay").disabled = false; bang(); ketQua(xong.v, st);
  }
  function ketQua(vs, st) {
    const tong = 3 * DT, g = function (x, n) { return MP.so(x, n); }, e = function (x, n) { return MP.so(x, n).replace(/,/g, "."); };
    const doan = vs.map(function (x, i) { return [i * DT, (i + 1) * DT, x]; });
    $("kq").innerHTML = "<span class='vi'>Độ dốc của mỗi đoạn đồ thị bằng vận tốc: " + doan.map(function (o) { return g(o[0], 0) + "–" + g(o[1], 0) + " s: v = " + g(o[2], 1) + " m/s"; }).join("; ") +
      ". Độ dịch chuyển d = " + g(st.d, 1) + " m, quãng đường s = " + g(st.s, 1) + " m. Vận tốc trung bình d/t = " + g(st.d / tong, 2) + " m/s; tốc độ trung bình s/t = " + g(st.s / tong, 2) + " m/s.</span>" +
      "<span class='en dong'>The slope of each part of the graph is the velocity: " + doan.map(function (o) { return e(o[0], 0) + "–" + e(o[1], 0) + " s: v = " + e(o[2], 1) + " m/s"; }).join("; ") +
      ". Displacement d = " + e(st.d, 1) + " m, distance travelled s = " + e(st.s, 1) + " m. Average velocity d/t = " + e(st.d / tong, 2) + " m/s; average speed s/t = " + e(st.s / tong, 2) + " m/s.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(d.v[0], 1), f(d.v[1], 1), f(d.v[2], 1), f(d.d, 1), f(d.s, 1), f(d.d / (3 * DT), 2), f(d.s / (3 * DT), 2)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
  }
  $("chay").addEventListener("click", batDau);
  $("lai").addEventListener("click", function () { if (!chay) { t = 0; vet = [{ t: 0, d: 0 }]; veHet(); } });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); $("kq").textContent = ""; });
  MP.khiDoiNgu(function () { bang(); ["v1", "v2", "v3"].forEach(function (id) { $(id + "-ra").textContent = f(+$(id).value, 1) + " m/s"; }); veHet(); if (du.length && !chay && t > 0) { const l = du[du.length - 1]; ketQua(l.v, l); } });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 200); ctxDt = MP.ve(dt, 640, 280); veHet(); });
  nhan(); bang();
})();
