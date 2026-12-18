/* Máy biến áp (Vật lí 12, Bài 18). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const FT = 50;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), pha = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const U1 = +$("u").value, N1 = +$("n1").value, N2 = +$("n2").value, R = +$("r").value;
    const U2 = U1 * N2 / N1, I2 = U2 / R, I1 = I2 * N2 / N1;
    return { U1: U1, N1: N1, N2: N2, R: R, U2: U2, I2: I2, I1: I1, P: U2 * I2, k: N2 / N1 };
  }
  function cuon(c, x, y0, y1, n, mau) {
    const so = Math.max(4, Math.min(22, Math.round(n / 90))), h = (y1 - y0) / so;
    c.strokeStyle = mau; c.lineWidth = 3;
    for (let i = 0; i < so; i++) { const y = y0 + i * h + h / 2; c.beginPath(); c.ellipse(x, y, 26, h / 2.2, 0, 0, Math.PI * 2); c.stroke(); }
  }
  function dongHo(c, x, y, chu, gt) {
    MP.bong(c); c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 24, 0, 7); c.stroke();
    c.fillStyle = "#17283b"; c.font = "700 15px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu, x, y + 5);
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText(gt, x, y + 42);
  }
  function ve(d) {
    const c = ctx, s = so();
    pha += d * 2 * Math.PI * 0.5;
    MP.nen(c, 640, 300);
    // lõi sắt
    const lx = 200, ly = 50, lw = 240, lh = 190, dd = 34;
    c.fillStyle = "#6f7c88"; c.fillRect(lx, ly, lw, lh); c.fillStyle = "#eef3f6"; c.fillRect(lx + dd, ly + dd, lw - 2 * dd, lh - 2 * dd);
    c.strokeStyle = "rgba(255,255,255,.25)"; c.lineWidth = 1; for (let i = 4; i < dd; i += 5) { c.strokeRect(lx + i, ly + i, lw - 2 * i, lh - 2 * i); }
    // từ thông chạy trong lõi
    if (s.U1 > 0) {
      const a = Math.sin(pha), L = 2 * (lw - dd) + 2 * (lh - dd);
      c.fillStyle = "rgba(242,165,22," + (0.35 + 0.6 * Math.abs(a)) + ")";
      for (let i = 0; i < 14; i++) {
        let p = ((i / 14 + 0.08 * Math.cos(pha)) % 1 + 1) % 1 * L, x, y; const w = lw - dd, h = lh - dd, o = dd / 2;
        if (p < w) { x = lx + o + p; y = ly + o; } else if ((p -= w) < h) { x = lx + o + w; y = ly + o + p; } else if ((p -= h) < w) { x = lx + o + w - p; y = ly + o + h; } else { p -= w; x = lx + o; y = ly + o + h - p; }
        c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill();
      }
    }
    cuon(c, lx + dd / 2, ly + 20, ly + lh - 20, s.N1, "#c8441b");
    cuon(c, lx + lw - dd / 2, ly + 20, ly + lh - 20, s.N2, "#2a5d8f");
    // dây và nguồn
    c.strokeStyle = "#17283b"; c.lineWidth = 2;
    c.beginPath(); c.moveTo(lx - 10, ly + 30); c.lineTo(70, ly + 30); c.lineTo(70, 120); c.moveTo(70, 172); c.lineTo(70, ly + lh - 30); c.lineTo(lx - 10, ly + lh - 30); c.stroke();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(70, 146, 24, 0, 7); c.fill(); c.stroke();
    c.beginPath(); for (let i = 0; i <= 30; i++) { const x = 56 + i * 28 / 30, y = 146 - 9 * Math.sin(i / 30 * 2 * Math.PI); if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke();
    c.beginPath(); c.moveTo(lx + lw + 10, ly + 30); c.lineTo(575, ly + 30); c.lineTo(575, 118); c.moveTo(575, 170); c.lineTo(575, ly + lh - 30); c.lineTo(lx + lw + 10, ly + lh - 30); c.stroke();
    // đèn
    const sang = Math.min(1, s.P / 60) * (0.75 + 0.25 * Math.abs(Math.sin(pha)));
    if (sang > 0.01) { const g = c.createRadialGradient(575, 140, 2, 575, 140, 55); g.addColorStop(0, "rgba(255,220,90," + sang + ")"); g.addColorStop(1, "rgba(255,220,90,0)"); c.fillStyle = g; c.beginPath(); c.arc(575, 140, 55, 0, 7); c.fill(); }
    c.fillStyle = sang > 0.01 ? "rgba(255,236,150," + (0.4 + 0.6 * sang) + ")" : "#f4f6f8"; c.strokeStyle = "#17283b"; c.beginPath(); c.arc(575, 138, 20, 0, 7); c.fill(); c.stroke();
    c.fillStyle = "#8995a2"; c.fillRect(566, 156, 18, 14);
    dongHo(c, 128, 146, "V", f(s.U1, 0) + " V"); dongHo(c, 510, 146, "V", f(s.U2, s.U2 < 10 ? 2 : 1) + " V");
    c.fillStyle = "#c8441b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("N₁ = " + f(s.N1, 0), lx + dd / 2, ly - 10);
    c.fillStyle = "#2a5d8f"; c.fillText("N₂ = " + f(s.N2, 0), lx + lw - dd / 2, ly - 10);
    c.fillStyle = "#17283b"; c.fillText(MP.t("Lõi thép", "Steel core"), lx + lw / 2, ly + lh / 2 + 4);
    c.fillText("R = " + f(s.R, 0) + " Ω", 575, 196);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText((s.k > 1.0001 ? MP.t("Máy tăng áp", "Step-up") : s.k < 0.9999 ? MP.t("Máy hạ áp", "Step-down") : MP.t("U₂ = U₁", "U₂ = U₁")) + ": U₂/U₁ = N₂/N₁ = " + f(s.k, 3), 30, 278, 560);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.textAlign = "left";
    c.fillText(MP.t("Chấm vàng: từ thông biến thiên trong lõi", "Yellow dots: changing magnetic flux in the core"), 30, 22, 560);
    $("so-lieu").innerHTML = "<div><small>U₂ = U₁N₂/N₁</small><b>" + f(s.U2, 2) + " V</b></div><div><small>I₂ = U₂/R</small><b>" + f(s.I2, 3) + " A</b></div><div><small>I₁ = I₂N₂/N₁</small><b>" + f(s.I1, 3) + " A</b></div>" +
      "<div><small>P₁ = U₁I₁</small><b>" + f(s.U1 * s.I1, 1) + " W</b></div><div><small>P₂ = U₂I₂</small><b>" + f(s.P, 1) + " W</b></div><div><small>N₂/N₁</small><b>" + f(s.k, 3) + "</b></div>";
    return s;
  }
  function doThi(s) {
    const d1 = [], d2 = [], A1 = s.U1 * Math.SQRT2, A2 = s.U2 * Math.SQRT2;
    for (let i = 0; i <= 200; i++) { const t = 40 * i / 200; d1.push([t, A1 * Math.sin(2 * Math.PI * FT * t / 1000)]); d2.push([t, A2 * Math.sin(2 * Math.PI * FT * t / 1000)]); }
    const m = Math.max(A1, A2, 10) * 1.1, by = MP.buocDep(2 * m, 4), yM = Math.ceil(m / by) * by;
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: 0, xMax: 40, yMin: -yM, yMax: yM, soLeX: 0, soLeY: 0, tenX: "t (ms)", tenY: "u (V)" }, [
      { kieu: "duong", diem: d1, mau: "#c8441b", day: 2.5 },
      { kieu: "duong", diem: d2, mau: "#2a5d8f", day: 2.5 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Đỏ: u₁ (biên độ " + MP.so(A1, 0) + " V); xanh: u₂ (biên độ " + MP.so(A2, 1) + " V). Hai điện áp cùng tần số 50 Hz (chu kì 20 ms), tỉ số biên độ bằng N₂/N₁ = " + MP.so(s.k, 3) + ".</span><span class='en'>Red: u₁ (peak " + f(A1, 0) + " V); blue: u₂ (peak " + f(A2, 1) + " V). Both have the same frequency, 50 Hz (period 20 ms), and their peaks are in the ratio N₂/N₁ = " + f(s.k, 3) + ".</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.U1, 0), f(z.N1, 0), f(z.N2, 0), f(z.U2, 2), f(z.I1, 3), f(z.I2, 3)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() {
    $("u-ra").textContent = f(+$("u").value, 0) + " V"; $("n1-ra").textContent = f(+$("n1").value, 0); $("n2-ra").textContent = f(+$("n2").value, 0); $("r-ra").textContent = f(+$("r").value, 0) + " Ω";
    doThi(ve(0));
  }
  ["u", "n1", "n2", "r"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
