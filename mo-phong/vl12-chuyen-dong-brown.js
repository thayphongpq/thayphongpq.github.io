/* Chuyển động Brown (Vật lí 12, Bài 8). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const KB = 1.38e-23, R = 8.31, N_AN = 300, T_MAX = 60;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240);
  let thoiGian = 0, hat = { x: 0, y: 0 }, tam = { x: 0, y: 0 }, vet = [], an = [], msd = [], moc = 0, phanTu = [], tTruoc = -1, dTruoc = -1;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function mu(x, n) { const k = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, k); return f(m, n) + "·10" + String(k).split("").map(function (c) { return SUP[c]; }).join(""); }
  function gauss() { return Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()); }
  function so() {
    const tc = +$("t").value, d = +$("d").value, T = tc + 273.15, a = d * 0.5e-6;
    const eta = 2.414e-5 * Math.pow(10, 247.8 / (T - 140));
    const D = KB * T / (6 * Math.PI * eta * a); // m²/s
    const Dum = D * 1e12; // µm²/s
    return { tc: tc, d: d, T: T, eta: eta, D: D, Dum: Dum, vH2O: Math.sqrt(3 * R * T / 0.018), r10: Math.sqrt(4 * Dum * 10) };
  }
  function batDau() {
    thoiGian = 0; moc = 0; hat = { x: 0, y: 0 }; tam = { x: 0, y: 0 }; vet = [{ x: 0, y: 0 }]; msd = [[0, 0]];
    an = []; for (let i = 0; i < N_AN; i++) an.push([0, 0]);
  }
  function buoc(s, h) {
    if (h <= 0) return;
    const sd = Math.sqrt(2 * s.Dum * h);
    hat.x += sd * gauss(); hat.y += sd * gauss();
    for (let i = 0; i < N_AN; i++) { an[i][0] += sd * gauss(); an[i][1] += sd * gauss(); }
    thoiGian += h;
    while (thoiGian >= moc + 1 && moc < T_MAX) {
      moc += 1; vet.push({ x: hat.x, y: hat.y });
      let tong = 0; for (let i = 0; i < N_AN; i++) tong += an[i][0] * an[i][0] + an[i][1] * an[i][1];
      msd.push([moc, tong / N_AN]);
    }
  }
  function ve(d) {
    const c = ctx, s = so();
    if (s.tc !== tTruoc || s.d !== dTruoc) { tTruoc = s.tc; dTruoc = s.d; batDau(); }
    if (thoiGian < T_MAX) buoc(s, Math.min(d, T_MAX - thoiGian));
    MP.nen(c, 640, 300);
    // thị trường kính hiển vi
    const cx = 160, cy = 155, RR = 128;
    const k = 100 / Math.sqrt(4 * s.Dum * T_MAX); // px mỗi µm
    if (Math.hypot(hat.x - tam.x, hat.y - tam.y) * k > RR - 14) { tam = { x: hat.x, y: hat.y }; vet = [{ x: hat.x, y: hat.y }]; }
    c.save(); c.beginPath(); c.arc(cx, cy, RR, 0, 7); MP.bong(c); c.fillStyle = "#eef6f8"; c.fill(); MP.bong(c, 0); c.clip();
    c.strokeStyle = "rgba(42,93,143,.12)"; c.lineWidth = 1;
    const luoi = MP.buocDep(2 * RR / k, 6) * k;
    for (let x = cx - Math.floor(RR / luoi) * luoi; x <= cx + RR; x += luoi) { c.beginPath(); c.moveTo(x, cy - RR); c.lineTo(x, cy + RR); c.stroke(); }
    for (let y = cy - Math.floor(RR / luoi) * luoi; y <= cy + RR; y += luoi) { c.beginPath(); c.moveTo(cx - RR, y); c.lineTo(cx + RR, y); c.stroke(); }
    const px = function (p) { return [cx + (p.x - tam.x) * k, cy + (p.y - tam.y) * k]; };
    c.strokeStyle = "#c8441b"; c.lineWidth = 1.6; c.beginPath();
    vet.forEach(function (p, i) { const q = px(p); if (i) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); });
    const q = px(hat); c.lineTo(q[0], q[1]); c.stroke();
    c.fillStyle = "#c8441b"; vet.forEach(function (p) { const z = px(p); c.beginPath(); c.arc(z[0], z[1], 2.6, 0, 7); c.fill(); });
    const rp = Math.max(3, s.d * k / 2);
    const g = c.createRadialGradient(q[0] - rp / 3, q[1] - rp / 3, 1, q[0], q[1], rp);
    g.addColorStop(0, "#f7d774"); g.addColorStop(1, "#b9851a"); c.fillStyle = g; c.beginPath(); c.arc(q[0], q[1], rp, 0, 7); c.fill();
    c.restore();
    c.strokeStyle = "#17283b"; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, RR + 3, 0, 7); c.stroke();
    // thước tỉ lệ
    const thuoc = MP.buocDep(80 / k, 1), lt = thuoc * k;
    c.fillStyle = "#17283b"; c.fillRect(cx - lt / 2, cy + RR - 40, lt, 4);
    c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(f(thuoc, thuoc < 1 ? 1 : 0) + " µm", cx, cy + RR - 46);
    c.textAlign = "left"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Kính hiển vi", "Microscope") + " · t = " + f(Math.min(thoiGian, T_MAX), 1) + " s", 26, 20);
    // hình phóng to
    const mx = 470, my = 150, mr = 46;
    c.fillStyle = "rgba(42,93,143,.06)"; c.fillRect(330, 40, 290, 210);
    c.strokeStyle = "#9aa7b4"; c.lineWidth = 1.5; c.strokeRect(330, 40, 290, 210);
    if (phanTu.length === 0) for (let i = 0; i < 46; i++) phanTu.push({ x: 340 + Math.random() * 270, y: 50 + Math.random() * 190, g: Math.random() * 7 });
    const tocDo = 60 * Math.sqrt(s.T / 293);
    const jx = 2.2 * Math.sqrt(s.Dum / 0.43) * gauss() * Math.min(1, d * 30), jy = 2.2 * Math.sqrt(s.Dum / 0.43) * gauss() * Math.min(1, d * 30);
    const hx = mx + Math.max(-8, Math.min(8, jx)), hy = my + Math.max(-8, Math.min(8, jy));
    phanTu.forEach(function (p) {
      p.x += Math.cos(p.g) * tocDo * d; p.y += Math.sin(p.g) * tocDo * d;
      if (p.x < 336 || p.x > 614) { p.g = Math.PI - p.g; p.x = Math.min(614, Math.max(336, p.x)); }
      if (p.y < 46 || p.y > 244) { p.g = -p.g; p.y = Math.min(244, Math.max(46, p.y)); }
      const dx = p.x - hx, dy = p.y - hy, kc = Math.hypot(dx, dy);
      if (kc < mr + 4) { const n = Math.atan2(dy, dx); p.g = 2 * n - p.g + Math.PI; p.x = hx + (mr + 5) * Math.cos(n); p.y = hy + (mr + 5) * Math.sin(n); }
      c.fillStyle = "#2a5d8f"; c.beginPath(); c.arc(p.x, p.y, 3.5, 0, 7); c.fill();
    });
    const g2 = c.createRadialGradient(hx - 14, hy - 14, 4, hx, hy, mr);
    g2.addColorStop(0, "#f7d774"); g2.addColorStop(1, "#b9851a"); c.fillStyle = g2; c.beginPath(); c.arc(hx, hy, mr, 0, 7); c.fill();
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Phóng to: hạt và phân tử nước", "Magnified: particle and water molecules"), 336, 32, 284);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(MP.t("Minh hoạ, không đúng tỉ lệ", "Illustration, not to scale"), 336, 268, 284);
    c.fillStyle = "#c8441b"; c.fillText(MP.t("Chấm đỏ: vị trí hạt sau mỗi 1 s", "Red dots: particle position every 1 s"), 336, 288, 284);
    $("so-lieu").innerHTML = "<div><small>" + MP.t("Độ nhớt nước η", "Water viscosity η") + "</small><b>" + mu(s.eta, 3) + " Pa·s</b></div>" +
      "<div><small>D = kT/(6πηa)</small><b>" + mu(s.D, 3) + " m²/s</b></div>" +
      "<div><small>√⟨r²⟩ " + MP.t("sau 10 s", "after 10 s") + "</small><b>" + f(s.r10, 2) + " µm</b></div>" +
      "<div><small>⟨r²⟩ " + MP.t("đo", "measured") + " (t = " + f(moc, 0) + " s)</small><b>" + f(msd[msd.length - 1][1], 2) + " µm²</b></div>" +
      "<div><small>4Dt (t = " + f(moc, 0) + " s)</small><b>" + f(4 * s.Dum * moc, 2) + " µm²</b></div>" +
      "<div><small>" + MP.t("v_rms phân tử nước", "v_rms of water molecules") + "</small><b>" + f(s.vH2O, 0) + " m/s</b></div>";
    return s;
  }
  function doThi(s) {
    const yr = 4 * s.Dum * T_MAX * 1.15, by = MP.buocDep(yr, 4), yM = Math.ceil(yr / by) * by;
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: 0, xMax: T_MAX, yMin: 0, yMax: yM, soLeX: 0, soLeY: by < 0.1 ? 2 : (by < 1 ? 1 : 0), tenX: "t (s)", tenY: "⟨r²⟩ (µm²)" }, [
      { kieu: "duong", diem: [[0, 0], [T_MAX, 4 * s.Dum * T_MAX]], mau: "#0b7a75", day: 2.5, net: [6, 5] },
      { kieu: "diem", diem: msd.slice(1), mau: "#c8441b", r: 3.5 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Chấm đỏ: ⟨r²⟩ đo được của 300 hạt ở " + MP.so(s.tc, 0) + " °C, d = " + MP.so(s.d, 1) + " µm; nét đứt: lí thuyết ⟨r²⟩ = 4Dt với D = " + mu(s.D, 2).replace(/\./g, ",") + " m²/s. Độ dời bình phương trung bình tăng tỉ lệ với thời gian, không tỉ lệ với t².</span><span class='en'>Red dots: measured ⟨r²⟩ of 300 particles at " + f(s.tc, 0) + " °C, d = " + f(s.d, 1) + " µm; dashed line: theory ⟨r²⟩ = 4Dt with D = " + mu(s.D, 2).replace(/,/g, ".") + " m²/s. The mean squared displacement grows in proportion to time, not to t².</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.tc, 0), f(z.d, 1), f(z.t, 0), f(z.m, 2), f(z.l, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("t-ra").textContent = f(+$("t").value, 0) + " °C"; $("d-ra").textContent = f(+$("d").value, 1) + " µm"; doThi(ve(0)); }
  ["t", "d"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("ghi").addEventListener("click", function () { const s = so(); du.push({ tc: s.tc, d: s.d, t: moc, m: msd[msd.length - 1][1], l: 4 * s.Dum * moc }); bang(); });
  $("lai").addEventListener("click", function () { batDau(); nhan(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0, mocVe = -1;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; const s = ve(d); if (moc !== mocVe) { mocVe = moc; doThi(s); } requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
