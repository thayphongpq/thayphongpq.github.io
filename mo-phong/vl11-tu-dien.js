/* Tụ điện: điện dung, ghép tụ, năng lượng (Vật lí 11, Bài 21). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const C1 = function () { return +$("c1").value; }, C2 = function () { return +$("c2").value; }, U = function () { return +$("u").value; }, kieu = function () { return $("kieu").selectedIndex; };
  const TEN = [["Một tụ C₁", "C₁ only"], ["C₁ nối tiếp C₂", "C₁ and C₂ in series"], ["C₁ song song C₂", "C₁ and C₂ in parallel"]];
  function tinh(k, c1, c2, u) {
    const cb = k === 0 ? c1 : k === 1 ? c1 * c2 / (c1 + c2) : c1 + c2, q = cb * u;
    const t = k === 0 ? [{ c: c1, q: q, u: u }] : k === 1 ? [{ c: c1, q: q, u: q / c1 }, { c: c2, q: q, u: q / c2 }] : [{ c: c1, q: c1 * u, u: u }, { c: c2, q: c2 * u, u: u }];
    return { cb: cb, q: q, w: cb * u * u / 2, tu: t };
  }
  function tu(c, x, y, ten, z, ben) {
    // hai bản thẳng đứng, bản trái nối về phía cực dương
    c.strokeStyle = "#17283b"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(x - 30, y); c.lineTo(x - 10, y); c.moveTo(x + 10, y); c.lineTo(x + 30, y); c.stroke(); c.lineWidth = 1;
    [[-13, "#c8441b"], [7, "#2a5d8f"]].forEach(function (b) { const g = c.createLinearGradient(x + b[0], 0, x + b[0] + 6, 0); g.addColorStop(0, "#dfe6ee"); g.addColorStop(1, b[1]); c.fillStyle = g; c.fillRect(x + b[0], y - 34, 6, 68); });
    const n = z.q <= 0 ? 0 : Math.min(9, Math.max(1, Math.round(z.q / 12)));
    c.font = "700 13px Arial"; c.textAlign = "center";
    for (let i = 0; i < n; i++) { const yy = y - 28 + 56 * (i + 0.5) / n; c.fillStyle = "#c8441b"; c.fillText("+", x - 20, yy + 4); c.fillStyle = "#2a5d8f"; c.fillText("−", x + 20, yy + 4); }
    if (z.q > 0) { c.strokeStyle = "rgba(200,68,27,.45)"; for (let i = 0; i < 3; i++) { const yy = y - 20 + 20 * i; c.beginPath(); c.moveTo(x - 6, yy); c.lineTo(x + 5, yy); c.stroke(); c.beginPath(); c.moveTo(x + 6, yy); c.lineTo(x + 2, yy - 3); c.lineTo(x + 2, yy + 3); c.fillStyle = "rgba(200,68,27,.6)"; c.fill(); } }
    c.fillStyle = "#17283b"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif";
    const l1 = ten + " = " + f(z.c, 1) + " μF", l2 = "Q = " + f(z.q, 1) + " μC", l3 = "U = " + f(z.u, 2) + " V";
    if (ben) { c.textAlign = "left"; c.fillText(l1, x + 60, y - 12); c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#4a5866"; c.fillText(l2, x + 60, y + 6); c.fillText(l3, x + 60, y + 21); return; }
    c.fillText(l1, x, y - 44); c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#4a5866";
    c.fillText(l2, x, y + 50); c.fillText(l3, x, y + 65);
  }
  function day(c, pts) { c.strokeStyle = "#17283b"; c.lineWidth = 3; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.lineWidth = 1; }
  function ve() {
    const c = ctx, k = kieu(), r = tinh(k, C1(), C2(), U()), T = 64, B = 278, L = 70, R = 600, M = (T + B) / 2;
    MP.nen(c, 640, 300);
    // nguồn: bộ pin ở cạnh trái, cực dương phía trên
    day(c, [[L, T], [L, M - 22]]); day(c, [[L, M + 22], [L, B]]);
    c.strokeStyle = "#17283b";
    [[-14, 4, 22], [-4, 8, 11], [6, 4, 22], [16, 8, 11]].forEach(function (v) { c.lineWidth = v[1]; c.beginPath(); c.moveTo(L - v[2], M + v[0]); c.lineTo(L + v[2], M + v[0]); c.stroke(); });
    c.lineWidth = 1; c.fillStyle = "#c8441b"; c.font = "700 16px Arial"; c.textAlign = "center"; c.fillText("+", L - 30, M - 12);
    c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("U = " + f(U(), 1) + " V", L + 28, M + 6);
    day(c, [[L, B], [R, B], [R, T]]);
    if (k === 0) { day(c, [[L, T], [300, T]]); day(c, [[360, T], [R, T]]); tu(c, 330, T, "C₁", r.tu[0]); }
    else if (k === 1) { day(c, [[L, T], [210, T]]); day(c, [[270, T], [370, T]]); day(c, [[430, T], [R, T]]); tu(c, 240, T, "C₁", r.tu[0]); tu(c, 400, T, "C₂", r.tu[1]); }
    else {
      const y1 = 130, y2 = 222, A = 220, Bn = 380;
      day(c, [[L, T], [A, T], [A, y2], [270, y2]]); day(c, [[A, y1], [270, y1]]);
      day(c, [[330, y1], [Bn, y1]]); day(c, [[330, y2], [Bn, y2], [Bn, T], [R, T]]);
      tu(c, 300, y1, "C₁", r.tu[0], true); tu(c, 300, y2, "C₂", r.tu[1], true);
    }
  }
  function doThi() {
    const c = ctxDt, k = kieu(), r = tinh(k, C1(), C2(), 12), yMax = Math.max(10, r.q * 1.08), b = MP.buocDep(yMax, 5);
    const ds = [{ kieu: "duong", diem: [[0, 0], [12, r.q]], mau: "#2a5d8f", day: 2 }];
    const cung = du.filter(function (z) { return z.k === k && z.c1 === C1() && (k === 0 || z.c2 === C2()); });
    if (cung.length) ds.push({ kieu: "diem", diem: cung.map(function (z) { return [z.u, z.q]; }), mau: "#0b7a75", r: 5 });
    ds.push({ kieu: "diem", diem: [[U(), tinh(k, C1(), C2(), U()).q]], mau: "#c8441b", r: 6 });
    MP.doThi(c, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: 12, yMin: 0, yMax: Math.ceil(yMax / b) * b, tenX: "U (V)", tenY: "Q (μC)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>Q tỉ lệ thuận với U; độ dốc của đường thẳng là điện dung của bộ tụ C<sub>b</sub> = " + f(r.cb, 2) + " μF.</span><span class='en'>Q is proportional to U; the slope of the line is the capacitance of the combination, C = " + MP.so(r.cb, 2).replace(",", ".") + " μF.</span>";
  }
  function soLieu() {
    const r = tinh(kieu(), C1(), C2(), U());
    $("so-lieu").innerHTML = "<div><small>" + MP.t("Điện dung bộ tụ", "Total capacitance") + "</small><b>" + f(r.cb, 2) + " μF</b></div><div><small>" + MP.t("Điện tích lấy từ nguồn", "Charge from the supply") + "</small><b>" + f(r.q, 1) + " μC</b></div>" +
      "<div><small>W = C<sub>b</sub>U²/2</small><b>" + f(r.w, 1) + " μJ</b></div>";
  }
  function ghi() { const r = tinh(kieu(), C1(), C2(), U()); du.push({ k: kieu(), c1: C1(), c2: C2(), u: U(), cb: r.cb, q: r.q, w: r.w }); bang(); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(TEN[z.k][0], TEN[z.k][1]), f(z.cb, 2), f(z.u, 1), f(z.q, 1), f(z.w, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function nhan() {
    $("c1-ra").textContent = f(C1(), 1) + " μF"; $("c2-ra").textContent = f(C2(), 1) + " μF"; $("u-ra").textContent = f(U(), 1) + " V";
    $("c2").disabled = kieu() === 0; ve(); soLieu(); doThi();
  }
  ["c1", "c2", "u"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("kieu").addEventListener("change", nhan);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  nhan(); bang();
})();
