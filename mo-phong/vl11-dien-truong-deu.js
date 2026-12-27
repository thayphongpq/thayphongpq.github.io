/* Điện trường đều – chuyển động của electron giữa hai bản phẳng (Vật lí 11, Bài 18). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const EM = 1.759e11, QE = 1.602e-19, PX = 40, CY = 128, X0 = 120, LP = 8, XM = 600, DM = 4; // PX: px/cm; bản dài 8 cm; màn cách mép bản 4 cm
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 280), ctxDt = MP.ve(dt, 640, 260), s = 0, tr = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const U = function () { return +$("u").value; }, D = function () { return +$("d").value; }, V0 = function () { return +$("v0").value; }, dao = function () { return $("dao").checked; };
  function mu(x, n) { if (x === 0) return "0"; const e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e); return f(m, n) + "·10" + String(e).replace(/-/g, "⁻").replace(/\d/g, function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]; }); }
  // y (cm, chiều về bản dương) theo x (cm, tính từ mép bản)
  function tinh(u, d, v0) {
    const E = u / (d / 100), a = EM * E, v = v0 * 1e7, L = LP / 100, t = L / v, yL = a * t * t / 2 * 100;
    const cham = yL > d / 2, xc = cham ? v * Math.sqrt((d / 100) / a) * 100 : LP;
    const tan = a * t / v, yM = cham ? null : yL + tan * DM;
    return { E: E, a: a, t: t, yL: yL, cham: cham, xc: xc, tan: tan, yM: yM, y: function (x) { const xx = x / 100; return x <= LP ? a * xx * xx / (2 * v * v) * 100 : yL + tan * (x - LP); } };
  }
  function ve() {
    const c = ctx, d = D(), k = tinh(U(), d, V0()), sg = dao() ? 1 : -1; // sg: hướng lệch trên màn hình (bản trên dương thì electron đi lên)
    const yT = CY - d / 2 * PX, yD = CY + d / 2 * PX, xE = X0 + LP * PX;
    MP.nen(c, 640, 280);
    // đường sức điện trường
    const an = Math.min(1, U() / 150);
    if (U() > 0) {
      c.strokeStyle = c.fillStyle = "rgba(200,68,27," + (0.25 + 0.6 * an) + ")"; c.lineWidth = 1.5;
      for (let x = X0 + 24; x < xE; x += 40) {
        const y1 = dao() ? yD : yT, y2 = dao() ? yT : yD, h = Math.sign(y2 - y1);
        c.beginPath(); c.moveTo(x, y1 + h * 4); c.lineTo(x, y2 - h * 4); c.stroke();
        const ym = y1 + (y2 - y1) * 0.8; c.beginPath(); c.moveTo(x, ym); c.lineTo(x - 5, ym - h * 9); c.lineTo(x + 5, ym - h * 9); c.fill();
      }
      c.lineWidth = 1;
      c.font = "italic 700 17px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("E", X0 + 30, (yT + yD) / 2 + 22);
    }
    // hai bản
    [[yT - 8, !dao()], [yD, dao()]].forEach(function (b) {
      const g = c.createLinearGradient(0, b[0], 0, b[0] + 8);
      g.addColorStop(0, b[1] ? "#e98d6b" : "#8fb3d9"); g.addColorStop(1, b[1] ? "#b23c16" : "#2a5d8f");
      MP.bong(c, .4); c.fillStyle = g; c.fillRect(X0, b[0], LP * PX, 8); MP.bong(c, 0);
      c.fillStyle = b[1] ? "#b23c16" : "#2a5d8f"; c.font = "700 18px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
      c.fillText(b[1] ? "+" : "−", X0 - 6, b[0] + 11);
    });
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("U = " + f(U(), 0) + " V,  d = " + f(d, 1) + " cm,  ℓ = " + LP + " cm", X0, 22);
    // súng electron
    MP.kimLoai(c, 14, CY - 18, 84, 36, false); c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    MP.t("súng electron", "electron gun").split(" / ").forEach(function (t, i) { c.fillText(t, 56, CY + 36 + 15 * i, 100); });
    // màn huỳnh quang
    c.fillStyle = "#1f3b2a"; c.fillRect(XM, 40, 12, 200); c.fillStyle = "#5fd38a"; c.fillRect(XM, 40, 3, 200);
    // quỹ đạo
    const xEnd = k.cham ? k.xc : LP + DM, n = 160;
    c.strokeStyle = "rgba(11,122,117,.85)"; c.lineWidth = 2.5; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(98, CY); c.lineTo(X0, CY);
    for (let i = 0; i <= n; i++) { const x = xEnd * i / n; c.lineTo(X0 + x * PX, CY + sg * k.y(x) * PX); }
    c.stroke(); c.setLineDash([]); c.lineWidth = 1;
    if (!k.cham && Math.abs(k.yM * PX) < 110) { const yS = CY + sg * k.yM * PX, g = c.createRadialGradient(XM + 2, yS, 1, XM + 2, yS, 16); g.addColorStop(0, "rgba(180,255,200,1)"); g.addColorStop(1, "rgba(95,211,138,0)"); c.fillStyle = g; c.beginPath(); c.arc(XM + 2, yS, 16, 0, 7); c.fill(); }
    if (k.cham) { const xh = X0 + k.xc * PX, yh = sg < 0 ? yT : yD; c.fillStyle = "#ffcc33"; c.beginPath(); c.arc(xh, yh, 7, 0, 7); c.fill(); }
    // electron chạy
    const xs = -0.5 + (xEnd + 0.5) * s, xp = X0 + xs * PX, yp = xs < 0 ? CY : CY + sg * k.y(xs) * PX;
    MP.bong(c, .5); const g2 = c.createRadialGradient(xp - 2, yp - 2, 1, xp, yp, 7); g2.addColorStop(0, "#d8ecff"); g2.addColorStop(1, "#2a5d8f"); c.fillStyle = g2; c.beginPath(); c.arc(xp, yp, 6, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 10px Arial"; c.textAlign = "center"; c.fillText("−", xp, yp + 3.5);
    // độ lệch ở mép bản
    if (!k.cham && k.yL * PX > 6) {
      const ya = CY + sg * k.yL * PX; c.strokeStyle = "#8a3fb0"; c.beginPath(); c.moveTo(xE + 10, CY); c.lineTo(xE + 10, ya); c.stroke();
      c.fillStyle = "#8a3fb0"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("y", xE + 14, (CY + ya) / 2 + 5);
    }
    c.strokeStyle = "rgba(23,40,59,.35)"; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(X0, CY); c.lineTo(XM, CY); c.stroke(); c.setLineDash([]);
    $("so-lieu").innerHTML = "<div><small>E = U/d</small><b>" + mu(k.E, 2) + " V/m</b></div><div><small>F = eE</small><b>" + mu(QE * k.E, 2) + " N</b></div>" +
      "<div><small>a = eE/m</small><b>" + mu(k.a, 2) + " m/s²</b></div><div><small>" + MP.t("Thời gian qua bản", "Time between plates") + "</small><b>" + f(k.t * 1e9, 2) + " ns</b></div>" +
      "<div><small>" + MP.t("Độ lệch khi ra khỏi bản", "Deflection at exit") + "</small><b>" + (k.cham ? MP.t("chạm bản dương", "hits the + plate") : f(k.yL * 10, 2) + " mm") + "</b></div>";
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const c = ctxDt, d = D(), v0 = V0(), gioi = d / 2 * 10, pts = [];
    for (let u = 0; u <= 300.01; u += 2) { const y = tinh(u, d, v0).yL * 10; if (y > gioi) { pts.push([u, gioi]); break; } pts.push([u, y]); }
    const ds = [{ kieu: "duong", diem: pts, mau: "#2a5d8f", day: 2 }];
    const cung = du.filter(function (z) { return z.d === d && z.v0 === v0 && !z.cham; });
    if (cung.length) ds.push({ kieu: "diem", diem: cung.map(function (z) { return [z.u, z.y]; }), mau: "#0b7a75", r: 5 });
    const k = tinh(U(), d, v0);
    if (!k.cham) ds.push({ kieu: "diem", diem: [[U(), k.yL * 10]], mau: "#c8441b", r: 6 });
    const yMax = pts[pts.length - 1][1] * 1.1 || 1, b = MP.buocDep(yMax, 5);
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 200 }, { xMin: 0, xMax: 300, yMin: 0, yMax: Math.ceil(yMax / b) * b, soLeY: b >= 1 ? 0 : 1, tenX: "U (V)", tenY: "y (mm)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>y = eUℓ²/(2mdv₀²): độ lệch tỉ lệ thuận với U (đường thẳng qua gốc), tỉ lệ nghịch với d và v₀². Khi y vượt d/2 = " + f(gioi, 1) + " mm, electron đập vào bản dương.</span>" +
      "<span class='en'>y = eUℓ²/(2mdv₀²): the deflection is proportional to U (a straight line through the origin) and inversely proportional to d and v₀². Once y passes d/2 = " + MP.so(gioi, 1).replace(",", ".") + " mm the electron hits the positive plate.</span>";
  }
  function ghi() { const k = tinh(U(), D(), V0()); du.push({ u: U(), d: D(), v0: V0(), E: k.E, y: k.yL * 10, cham: k.cham }); bang(); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.u, 0), f(z.d, 1), f(z.v0, 1), f(z.E, 0), z.cham ? MP.t("chạm bản", "hits plate") : f(z.y, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function nhan() { $("u-ra").textContent = f(U(), 0) + " V"; $("d-ra").textContent = f(D(), 1) + " cm"; $("v0-ra").textContent = f(V0(), 1) + "·10⁷ m/s"; ve(); doThi(); }
  ["u", "d", "v0"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("dao").addEventListener("change", nhan);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 280); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  function chay(t) { if (!tr) tr = t; s = ((t - tr) / 1800) % 1.25; if (s > 1) s = 1; ve(); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
