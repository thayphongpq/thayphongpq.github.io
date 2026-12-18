/* Định luật Boyle và định luật Charles (Vật lí 12, Bài 9, 10). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const NR = 0.01, PC = 1e5; // nR (J/K): 30 cm³ khí ở 300 K, 1,0·10⁵ Pa; áp suất giữ không đổi trong quá trình đẳng áp
  const cv = $("cv"), dt = $("dt"), du = [], ht = [];
  let ctx = MP.ve(cv, 640, 280), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const boyle = function () { return $("qt").selectedIndex === 0; }, tC = function () { return +$("t").value; };
  function trangThai() { const T = tC() + 273; if (boyle()) { const V = +$("v").value; return { V: V, T: T, p: NR * T / (V * 1e-6) }; } return { p: PC, T: T, V: NR * T / PC * 1e6 }; }
  for (let i = 0; i < 46; i++) ht.push({ x: Math.random(), y: Math.random(), a: Math.random() * 6.283 });
  function ve(dtg) {
    const c = ctx, s = trangThai(), X0 = 150, Y0 = 60, H = 150, Lp = s.V * 7.6, vt = Math.sqrt(s.T / 300);
    MP.nen(c, 640, 280);
    // xi lanh nằm ngang, pit-tông bên phải
    MP.bong(c, .4); c.fillStyle = "rgba(220,235,248,.9)"; c.fillRect(X0, Y0, 400, H); MP.bong(c, 0);
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 4; c.beginPath(); c.moveTo(X0 + 400, Y0); c.lineTo(X0, Y0); c.lineTo(X0, Y0 + H); c.lineTo(X0 + 400, Y0 + H); c.stroke(); c.lineWidth = 1;
    const nong = Math.min(1, Math.max(0, tC() / 100)); c.fillStyle = "rgba(" + Math.round(120 + 135 * nong) + "," + Math.round(180 - 60 * nong) + "," + Math.round(240 - 180 * nong) + ",.22)"; c.fillRect(X0, Y0, Lp, H);
    // phân tử khí
    ht.forEach(function (h) {
      h.x += Math.cos(h.a) * vt * dtg * 0.9; h.y += Math.sin(h.a) * vt * dtg * 0.9 * 400 / H;
      if (h.x < 0) { h.x = -h.x; h.a = Math.PI - h.a; } if (h.x > 1) { h.x = 2 - h.x; h.a = Math.PI - h.a; }
      if (h.y < 0) { h.y = -h.y; h.a = -h.a; } if (h.y > 1) { h.y = 2 - h.y; h.a = -h.a; }
      c.fillStyle = "#2a5d8f"; c.beginPath(); c.arc(X0 + 6 + h.x * (Lp - 12), Y0 + 6 + h.y * (H - 12), 3.5, 0, 7); c.fill();
    });
    MP.kimLoai(c, X0 + Lp, Y0 + 2, 16, H - 4, false); MP.kimLoai(c, X0 + Lp + 16, Y0 + H / 2 - 6, 90, 12, true);
    // vạch chia thể tích
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let v = 10; v <= 50; v += 10) { const x = X0 + v * 7.6; c.fillRect(x, Y0 + H, 1.5, 8); c.fillText(v, x, Y0 + H + 20); }
    c.textAlign = "left"; c.fillText("cm³", X0 + 400 + 4, Y0 + H + 20);
    // áp kế
    const ax = 70, ay = 92, r = 40, goc = Math.PI * (0.75 + 1.5 * Math.min(1, s.p / 4e5));
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 4; c.beginPath(); c.moveTo(ax + r, ay); c.lineTo(X0, ay); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .4); c.fillStyle = "#fff"; c.beginPath(); c.arc(ax, ay, r, 0, 7); c.fill(); MP.bong(c, 0); c.strokeStyle = "#2b3440"; c.lineWidth = 3; c.stroke(); c.lineWidth = 1;
    for (let k = 0; k <= 4; k++) { const g = Math.PI * (0.75 + 1.5 * k / 4); c.strokeStyle = "#2b3440"; c.beginPath(); c.moveTo(ax + Math.cos(g) * (r - 8), ay + Math.sin(g) * (r - 8)); c.lineTo(ax + Math.cos(g) * (r - 2), ay + Math.sin(g) * (r - 2)); c.stroke(); }
    c.strokeStyle = "#c8441b"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + Math.cos(goc) * (r - 10), ay + Math.sin(goc) * (r - 10)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(f(s.p / 1e5, 2) + "·10⁵ Pa", ax, ay + r + 18);
    // nhiệt kế
    const tx = 90, ty0 = 170, th = 80, muc = th * tC() / 100;
    c.fillStyle = "#fff"; c.beginPath(); c.roundRect(tx - 6, ty0, 12, th + 8, 6); c.fill(); c.strokeStyle = "#5b6b7a"; c.stroke();
    c.fillStyle = "#c8441b"; c.fillRect(tx - 3, ty0 + th - muc + 4, 6, muc + 4); c.beginPath(); c.arc(tx, ty0 + th + 12, 9, 0, 7); c.fill();
    c.fillStyle = "#17283b"; c.textAlign = "right"; c.fillText(f(tC(), 0) + " °C", tx - 14, ty0 + th);
    c.textAlign = "left"; c.font = "600 13px 'Be Vietnam Pro', Arial";
    c.fillText(boyle() ? MP.t("Đẳng nhiệt: giữ T, đẩy pit-tông", "Isothermal: T fixed, move the piston") : MP.t("Đẳng áp: giữ p, đun nóng khí", "Isobaric: p fixed, heat the gas"), X0, 30, 470);
    $("so-lieu").innerHTML = "<div><small>p</small><b>" + f(s.p / 1e5, 3) + "·10⁵ Pa</b></div><div><small>V</small><b>" + f(s.V, 1) + " cm³</b></div><div><small>T</small><b>" + f(s.T, 0) + " K</b></div>" +
      (boyle() ? "<div><small>p·V</small><b>" + f(s.p * s.V * 1e-6, 2) + " J</b></div>" : "<div><small>V/T</small><b>" + f(s.V / s.T, 4) + " cm³/K</b></div>");
  }
  function doThi() {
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
  nhan(); bang(); requestAnimationFrame(chay);
})();
