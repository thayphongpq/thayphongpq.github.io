/* Áp suất khí theo mô hình động học phân tử; động năng phân tử và nhiệt độ (Vật lí 12, Bài 12). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const R = 8.31, NA = 6.02e23, KB = 1.38e-23, NMOL = 0.1;
  const KHI = [{ M: 0.004, mau: "#e0a100", ten: "He" }, { M: 0.028, mau: "#2a5d8f", ten: "N₂" }, { M: 0.032, mau: "#c8441b", ten: "O₂" }];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), hat = [], Tcu = 0, kcu = -1, dap = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function mu(x, n) { const k = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, k); return f(m, n) + "·10" + String(k).split("").map(function (c) { return SUP[c]; }).join(""); }
  function gauss() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); }
  function so() {
    const k = $("khi").selectedIndex, T = +$("t").value, V = +$("v").value, M = KHI[k].M;
    return { k: k, T: T, V: V, M: M, p: NMOL * R * T / (V / 1000), vrms: Math.sqrt(3 * R * T / M), Wd: 1.5 * KB * T, mu: NMOL * NA / (V / 1000), ten: $("khi").options[k].text };
  }
  function capNhatHat(s) {
    const sig = Math.sqrt(R * s.T / s.M);
    if (!hat.length || kcu !== s.k) {
      hat = [];
      for (let i = 0; i < 70; i++) {
        const v = sig * Math.hypot(gauss(), gauss(), gauss()), g = Math.random() * 2 * Math.PI;
        hat.push({ x: Math.random(), y: Math.random(), v: v, g: g });
      }
    } else if (Tcu !== s.T) { const r = Math.sqrt(s.T / Tcu); hat.forEach(function (h) { h.v *= r; }); }
    Tcu = s.T; kcu = s.k;
  }
  function ve(d) {
    const c = ctx, s = so(); capNhatHat(s);
    MP.nen(c, 640, 300);
    const X0 = 40, Y0 = 50, H = 200, W = 120 + 60 * s.V, TL = 0.15; // px/s cho 1 m/s
    // bình
    c.fillStyle = "rgba(42,93,143,.06)"; c.fillRect(X0, Y0, W, H);
    c.strokeStyle = "#3a4652"; c.lineWidth = 6; c.beginPath(); c.moveTo(X0 + W + 30, Y0 - 3); c.lineTo(X0 - 3, Y0 - 3); c.lineTo(X0 - 3, Y0 + H + 3); c.lineTo(X0 + W + 30, Y0 + H + 3); c.stroke();
    // phân tử
    const r = 5;
    hat.forEach(function (h) {
      let x = X0 + r + h.x * (W - 2 * r), y = Y0 + r + h.y * (H - 2 * r);
      x += Math.cos(h.g) * h.v * TL * d; y += Math.sin(h.g) * h.v * TL * d;
      if (x < X0 + r) { x = 2 * (X0 + r) - x; h.g = Math.PI - h.g; }
      if (x > X0 + W - r) { x = 2 * (X0 + W - r) - x; h.g = Math.PI - h.g; dap = Math.min(1, dap + 0.12); }
      if (y < Y0 + r) { y = 2 * (Y0 + r) - y; h.g = -h.g; }
      if (y > Y0 + H - r) { y = 2 * (Y0 + H - r) - y; h.g = -h.g; }
      h.x = Math.min(1, Math.max(0, (x - X0 - r) / (W - 2 * r))); h.y = Math.min(1, Math.max(0, (y - Y0 - r) / (H - 2 * r)));
      c.fillStyle = KHI[s.k].mau; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
    });
    // pít-tông
    dap = Math.max(0, dap - d * 6);
    MP.kimLoai(c, X0 + W, Y0, 14, H, false);
    if (dap > 0) { c.fillStyle = "rgba(255,200,60," + (0.5 * dap) + ")"; c.fillRect(X0 + W, Y0, 4, H); }
    c.fillStyle = "#8995a2"; c.fillRect(X0 + W + 14, Y0 + H / 2 - 6, 520 - (X0 + W + 14), 12);
    // áp kế
    const cx = 570, cy = 110, rr = 44;
    MP.bong(c); c.fillStyle = "#fff"; c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#17283b"; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, rr, 0, 7); c.stroke();
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 2;
    for (let k = 0; k <= 10; k++) { const g = Math.PI * 0.75 + k * Math.PI * 1.5 / 10; c.beginPath(); c.moveTo(cx + (rr - 4) * Math.cos(g), cy + (rr - 4) * Math.sin(g)); c.lineTo(cx + (rr - 11) * Math.cos(g), cy + (rr - 11) * Math.sin(g)); c.stroke(); }
    const ga = Math.PI * 0.75 + Math.min(1, s.p / 5e5) * Math.PI * 1.5;
    c.strokeStyle = "#c8441b"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + (rr - 10) * Math.cos(ga), cy + (rr - 10) * Math.sin(ga)); c.stroke();
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText("p = " + mu(s.p, 2) + " Pa", cx, cy + rr + 20);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.font = "10px Arial"; c.fillText("0 – 5·10⁵ Pa", cx, cy + 32);
    // nhãn
    c.textAlign = "left"; c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Khí", "Gas") + " " + KHI[s.k].ten + ", n = 0,1 mol, T = " + f(s.T, 0) + " K, V = " + f(s.V, 1) + " L", X0, 30);
    c.fillText("v_rms = √(3RT/M) = " + f(s.vrms, 0) + " m/s", X0, Y0 + H + 26);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(MP.t("Hình chỉ vẽ 70 phân tử, chuyển động chậm hơn thực", "Only 70 molecules drawn, moving slower than real"), X0, Y0 + H + 46, 560);
    $("so-lieu").innerHTML = "<div><small>p = nRT/V</small><b>" + mu(s.p, 3) + " Pa</b></div><div><small>" + MP.t("Mật độ phân tử μ", "Number density μ") + "</small><b>" + mu(s.mu, 2) + " m⁻³</b></div>" +
      "<div><small>v_rms = √(v̄²)</small><b>" + f(s.vrms, 0) + " m/s</b></div><div><small>W_đ = 3kT/2</small><b>" + mu(s.Wd, 2) + " J</b></div>" +
      "<div><small>p = ⅔ μ W_đ</small><b>" + mu(2 / 3 * s.mu * s.Wd, 3) + " Pa</b></div><div><small>" + MP.t("Khối lượng 1 phân tử", "Mass of a molecule") + "</small><b>" + mu(s.M / NA, 2) + " kg</b></div>";
    return s;
  }
  function doThi(s) {
    const fM = function (M, T, v) { const a = M / (2 * R * T); return 4 * Math.PI * Math.pow(a / Math.PI, 1.5) * v * v * Math.exp(-a * v * v); };
    const vp = Math.sqrt(2 * R * s.T / s.M), xr = 3.2 * Math.max(vp, Math.sqrt(2 * R * 300 / s.M)), bx = MP.buocDep(xr, 5), xM = Math.ceil(xr / bx) * bx;
    const d1 = [], d0 = [];
    for (let i = 0; i <= 200; i++) { const v = xM * i / 200; d1.push([v, fM(s.M, s.T, v) * 1000]); d0.push([v, fM(s.M, 300, v) * 1000]); }
    const yr = Math.max(fM(s.M, s.T, vp), fM(s.M, 300, Math.sqrt(2 * R * 300 / s.M))) * 1000 * 1.12, by = MP.buocDep(yr, 4), yM = Math.ceil(yr / by) * by;
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: 0, xMax: xM, yMin: 0, yMax: yM, soLeX: 0, soLeY: by < 0.1 ? 2 : (by < 1 ? 1 : 0), tenX: "v (m/s)", tenY: MP.t("tỉ lệ (‰ mỗi m/s)", "fraction (‰ per m/s)") }, [
      { kieu: "duong", diem: d0, mau: "#9aa7b4", day: 2, net: [6, 5] },
      { kieu: "duong", diem: d1, mau: KHI[s.k].mau, day: 3 },
      { kieu: "duong", diem: [[s.vrms, 0], [s.vrms, yM * 0.92]], mau: "#0b7a75", day: 2, net: [3, 3] }]);
    $("kq-dt").innerHTML = "<span class='vi'>Đường liền: phân bố tốc độ phân tử ở " + MP.so(s.T, 0) + " K; " + (s.T === 300 ? "" : "nét đứt xám: ở 300 K để so sánh; ") + "vạch xanh: v_rms = " + MP.so(s.vrms, 0) + " m/s. Nhiệt độ càng cao, phân tử chạy càng nhanh, đường càng thấp và trải rộng.</span><span class='en'>Solid line: spread of molecular speeds at " + f(s.T, 0) + " K; " + (s.T === 300 ? "" : "grey dashed: at 300 K for comparison; ") + "green mark: v_rms = " + f(s.vrms, 0) + " m/s. The hotter the gas, the faster the molecules and the lower and wider the curve.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), KHI[z.k].ten, f(z.T, 0), f(z.V, 1), mu(z.p, 3), f(z.vrms, 0)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("t-ra").textContent = f(+$("t").value, 0) + " K"; $("v-ra").textContent = f(+$("v").value, 1) + " L"; doThi(ve(0)); }
  ["t", "v"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("khi").addEventListener("change", nhan);
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  $("khi").selectedIndex = 1; nhan(); bang(); requestAnimationFrame(chay);
})();
