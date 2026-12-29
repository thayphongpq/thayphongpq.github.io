/* Lực cản của chất lưu – vật rơi trong ống (Vật lí 10, Bài 19). */
(function () {
  "use strict";
  const le = function (b) { for (let d = 0; d < 4; d++) if (Math.abs(b * Math.pow(10, d) - Math.round(b * Math.pow(10, d))) < 1e-9) return d; return 3; };
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.78, CAO = 1.0, Y0 = 34, PX = 270, TX = 250, M1 = 0.50, M2 = 0.90, cv = $("cv"), dt = $("dt"), du = [];
  const MT = { khi: { rho: 1.2, eta: 1.8e-5, mau: "rgba(220,235,250,.35)", ten: ["không khí", "air"] },
    nuoc: { rho: 1000, eta: 1.0e-3, mau: "rgba(90,160,225,.35)", ten: ["nước", "water"] },
    gly: { rho: 1260, eta: 1.41, mau: "rgba(235,200,90,.45)", ten: ["glixerin", "glycerol"] } };
  const VL = { thep: { rho: 7800, mau: ["#fff", "#c9d2db", "#4d5865"], ten: ["thép", "steel"] },
    nhom: { rho: 2700, mau: ["#fff", "#e3e7ea", "#8d969e"], ten: ["nhôm", "aluminium"] },
    tt: { rho: 2500, mau: ["#fff", "#bfe6e0", "#4f9a90"], ten: ["thuỷ tinh", "glass"] } };
  let ctx = MP.ve(cv, 640, 340), ctxDt = MP.ve(dt, 640, 260), chay = null, cuoi = null;
  const r = function () { return +$("r").value / 1000; }, mt = function () { return MT[$("mt").value]; }, vl = function () { return VL[$("vl").value]; };
  const f = function (x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; };
  function luc(v, R, a, b) {
    const V = 4 / 3 * Math.PI * R * R * R, S = Math.PI * R * R, m = b.rho * V;
    return { m: m, P: m * G, FA: a.rho * V * G, Fc: 6 * Math.PI * a.eta * R * v + 0.5 * a.rho * 0.47 * S * v * v };
  }
  function vGioiHan(R, a, b) { let lo = 0, hi = 500; for (let i = 0; i < 80; i++) { const mid = (lo + hi) / 2, l = luc(mid, R, a, b); if (l.P - l.FA - l.Fc > 0) lo = mid; else hi = mid; } return lo; }
  function tinh(R, a, b) {
    const h = 0.0002, ds = [{ t: 0, y: 0, v: 0 }]; let t = 0, y = 0, v = 0;
    while (y < CAO && t < 400) { const l = luc(v, R, a, b); v += (l.P - l.FA - l.Fc) / l.m * h; y += v * h; t += h; if (t - ds[ds.length - 1].t >= 0.004 * (1 + t) || y >= CAO) ds.push({ t: t, y: Math.min(y, CAO), v: v }); }
    return ds;
  }
  function tai(ds, y) { for (let i = 1; i < ds.length; i++) if (ds[i].y >= y) { const p = ds[i - 1], q = ds[i]; return p.t + (q.t - p.t) * (y - p.y) / Math.max(1e-9, q.y - p.y); } return ds[ds.length - 1].t; }
  function ve(y, v) {
    const c = ctx, a = mt(), b = vl(), R = r(), rv = Math.max(6, R * 1000 * 1.6), by = Y0 + y * PX;
    MP.nen(c, 640, 340, 330);
    // giá đỡ: đế, cọc thép, hai kẹp giữ ống
    const DAY = Y0 + CAO * PX + 10;
    MP.kimLoai(c, TX - 150, 318, 90, 12, true); MP.kimLoai(c, TX - 115, 24, 9, 296, false);
    [Y0 + 0.22 * PX, Y0 + 0.78 * PX].forEach(function (yk) {
      MP.kimLoai(c, TX - 112, yk - 4, 76, 8, true);
      c.fillStyle = "#3a4652"; c.beginPath(); c.roundRect(TX - 40, yk - 9, 10, 18, 2); c.fill();
      c.beginPath(); c.roundRect(TX - 119, yk - 8, 16, 16, 3); c.fill();
    });
    // đế ống
    const gd = c.createLinearGradient(0, DAY, 0, 330); gd.addColorStop(0, "#5c6873"); gd.addColorStop(1, "#2f3a44");
    c.fillStyle = gd; c.beginPath(); c.roundRect(TX - 54, DAY, 108, 330 - DAY, 3); c.fill();
    // chất lưu và thành ống thuỷ tinh
    c.fillStyle = a.mau; c.fillRect(TX - 32, Y0 - 10, 64, CAO * PX + 20);
    const gk = c.createLinearGradient(TX - 34, 0, TX + 34, 0);
    gk.addColorStop(0, "rgba(255,255,255,.55)"); gk.addColorStop(0.12, "rgba(255,255,255,.12)"); gk.addColorStop(0.8, "rgba(255,255,255,0)"); gk.addColorStop(1, "rgba(120,140,160,.25)");
    c.fillStyle = gk; c.fillRect(TX - 34, Y0 - 22, 68, CAO * PX + 32);
    c.strokeStyle = "rgba(23,40,59,.55)"; c.lineWidth = 2; c.beginPath(); c.moveTo(TX - 34, Y0 - 22); c.lineTo(TX - 34, DAY); c.lineTo(TX + 34, DAY); c.lineTo(TX + 34, Y0 - 22); c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "rgba(23,40,59,.35)"; c.beginPath(); c.ellipse(TX, Y0 - 22, 34, 4, 0, 0, 2 * Math.PI); c.stroke();
    // mặt thoáng chất lưu
    if (a.ten[1] !== "air") { c.strokeStyle = "rgba(23,40,59,.35)"; c.beginPath(); c.ellipse(TX, Y0 - 10, 32, 3.5, 0, 0, 2 * Math.PI); c.stroke(); }
    c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(TX - 27, Y0 - 6, 4, CAO * PX + 12);
    // thước
    c.fillStyle = "rgba(23,40,59,.65)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    for (let i = 0; i <= 10; i++) { const yy = Y0 + i * 0.1 * PX; c.fillRect(TX - 46, yy, i % 5 ? 6 : 10, 1); if (i % 5 === 0) c.fillText(f(i / 10, 1) + " m", TX - 50, yy + 4); }
    // hai vạch đo: vòng dây chun quấn quanh ống tại A và B
    [[M1, "A"], [M2, "B"]].forEach(function (g) {
      const yy = Y0 + g[0] * PX;
      c.strokeStyle = "#b8321e"; c.lineWidth = 3; c.beginPath(); c.ellipse(TX, yy, 35, 4, 0, 0, Math.PI); c.stroke();
      c.lineWidth = 1.5; c.globalAlpha = 0.5; c.beginPath(); c.ellipse(TX, yy, 35, 4, 0, Math.PI, 2 * Math.PI); c.stroke(); c.globalAlpha = 1; c.lineWidth = 1;
      c.strokeStyle = "#c8441b"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(TX + 36, yy); c.lineTo(TX + 52, yy); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#c8441b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(g[1] + " (" + f(g[0], 2) + " m)", TX + 56, yy + 4);
    });
    // nhãn chất lưu
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t(a.ten[0], a.ten[1]), TX + 44, Y0 + 6);
    // bi
    const g = c.createRadialGradient(TX - rv / 3, by - rv / 3, 1, TX, by, rv); g.addColorStop(0, b.mau[0]); g.addColorStop(.35, b.mau[1]); g.addColorStop(1, b.mau[2]);
    MP.bong(c); c.fillStyle = g; c.beginPath(); c.arc(TX, by, rv, 0, 7); c.fill(); MP.bong(c, 0);
    if ($("luc").checked) {
      const l = luc(v, R, a, b), k = 80 / l.P;
      muiTen(c, TX, by, 0, l.P * k, "#2a5d8f", "P", 1);
      if (l.FA * k > 2) muiTen(c, TX - 10, by, 0, -l.FA * k, "#0b7a75", "FA", -1);
      if (l.Fc * k > 2) muiTen(c, TX + 10, by, 0, -l.Fc * k, "#8a3fb0", "Fc", 1);
    }
    // bảng tóm tắt bên phải
    const l = luc(v, R, a, b), x0 = 400; c.textAlign = "left";
    [[MP.t("Trọng lực", "Weight"), "P", l.P, "#2a5d8f"], [MP.t("Lực đẩy Ác-si-mét", "Upthrust"), "F_A", l.FA, "#0b7a75"], [MP.t("Lực cản", "Drag"), "F_c", l.Fc, "#8a3fb0"]].forEach(function (d, i) {
      const yy = 70 + i * 52; c.fillStyle = d[3]; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillText(d[0], x0, yy);
      const ps = d[1].split("_"); c.fillStyle = "#17283b"; c.font = "italic 15px 'Cambria Math', Cambria, serif"; c.fillText(ps[0], x0, yy + 20);
      let xx = x0 + c.measureText(ps[0]).width; if (ps[1]) { c.font = "italic 11px 'Cambria Math', Cambria, serif"; c.fillText(ps[1], xx, yy + 24); xx += c.measureText(ps[1]).width; }
      c.font = "15px 'Cambria Math', Cambria, serif"; c.fillText(" = " + f(d[2] * 1000, 2) + " mN", xx, yy + 20);
    });
  }
  function muiTen(c, x, y, dx, dy, mau, nhan, ben) {
    const e = [x + dx, y + dy], g = Math.atan2(dy, dx);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(e[0], e[1]); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(e[0] - 10 * Math.cos(g - .4), e[1] - 10 * Math.sin(g - .4)); c.lineTo(e[0] - 10 * Math.cos(g + .4), e[1] - 10 * Math.sin(g + .4)); c.fill();
    c.font = "italic 700 14px 'Cambria Math', Cambria, serif"; c.textAlign = ben < 0 ? "right" : "left"; c.fillText(nhan, e[0] + ben * 8, e[1] + (dy > 0 ? -2 : 12));
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 260);
    const R = r(), a = mt(), b = vl(), vt = vGioiHan(R, a, b), ds = chay ? chay.ds : cuoi ? cuoi.ds : tinh(R, a, b), tMax = ds[ds.length - 1].t;
    const hien = chay ? ds.filter(function (p) { return p.t <= chay.tHien; }) : cuoi ? ds : [];
    const vMax = Math.max(ds[ds.length - 1].v, Math.min(vt, ds[ds.length - 1].v * 1.5)), xMax = MP.buocDep(tMax, 1) * Math.ceil(tMax * 1.05 / MP.buocDep(tMax, 1));
    const day = [{ kieu: "duong", diem: hien.map(function (p) { return [p.t, p.v]; }), mau: "#c8441b", day: 2.5 }];
    if (vt <= vMax * 1.2) day.push({ kieu: "duong", diem: [[0, vt], [xMax, vt]], mau: "#0b7a75", day: 1.5, net: [6, 5] });
    const yMax = MP.buocDep(vMax, 2) * Math.ceil(vMax * 1.15 / MP.buocDep(vMax, 2));
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 205 }, { xMin: 0, xMax: xMax, soLeX: le(MP.buocDep(xMax, 6)), yMin: 0, yMax: yMax, soLeY: le(MP.buocDep(yMax, 5)), tenX: "t (s)", tenY: "v (m/s)" }, day);
  }
  function nhan() {
    $("r-ra").textContent = $("r").value + " mm";
    const vt = vGioiHan(r(), mt(), vl());
    $("kq-dt").innerHTML = "<span class='vi'>Đường nét đứt: tốc độ giới hạn khi P = F<sub>A</sub> + F<sub>c</sub>, v<sub>gh</sub> ≈ " + MP.so(vt, 2) + " m/s" + (vt > 5 ? " (ống quá ngắn, bi chưa đạt tới)" : "") + ".</span><span class='en dong'>Dashed line: terminal speed, when weight = upthrust + drag, about " + MP.so(vt, 2).replace(",", ".") + " m/s" + (vt > 5 ? " (the tube is too short for the ball to reach it)" : "") + ".</span>";
    if (!chay) { cuoi = null; ve(0, 0); doThi(); }
  }
  ["r"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  ["mt", "vl"].forEach(function (id) { $(id).addEventListener("change", nhan); });
  $("luc").addEventListener("change", function () { if (!chay) ve(cuoi ? CAO : 0, cuoi ? cuoi.ds[cuoi.ds.length - 1].v : 0); });
  function tha() {
    if (chay) return;
    const ds = tinh(r(), mt(), vl()), T = ds[ds.length - 1].t, cham = T < 1.5 ? 4 : T > 8 ? 8 / T : 1;
    const dT = tai(ds, M2) - tai(ds, M1);
    chay = { ds: ds, T: T, cham: cham, bd: performance.now(), tHien: 0, mt: $("mt").value, vl: $("vl").value, r: +$("r").value,
      dT: Math.max(0.001, Math.round(MP.gauss(dT, 0.0008) * 1000) / 1000) };
    $("tha").disabled = true; ghiCham(cham); requestAnimationFrame(khung);
  }
  function ghiCham(k) {
    const g = $("ghi-cham"); g.hidden = k === 1; if (k === 1) return;
    g.innerHTML = k > 1 ? "<span class='vi'>Hình chạy chậm " + MP.so(k, 0) + " lần.</span><span class='en'>Shown " + MP.so(k, 0) + " times slower.</span>"
      : "<span class='vi'>Hình chạy nhanh " + MP.so(1 / k, 0) + " lần.</span><span class='en'>Shown " + MP.so(1 / k, 0) + " times faster.</span>";
  }
  function khung(now) {
    const d = chay, t = Math.min(d.T, (now - d.bd) / 1000 / d.cham); d.tHien = t;
    let i = 0; while (i < d.ds.length - 1 && d.ds[i + 1].t <= t) i++;
    const p = d.ds[i]; ve(p.y, p.v); doThi(); $("dongho").textContent = MP.so(t, 3) + " s";
    if (t < d.T) { requestAnimationFrame(khung); return; }
    cuoi = d; chay = null; du.push(d); $("tha").disabled = false; bang(); doThi();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(MT[d.mt].ten[0], MT[d.mt].ten[1]), MP.t(VL[d.vl].ten[0], VL[d.vl].ten[1]), String(d.r), f(d.dT, 3), f((M2 - M1) / d.dT, 3)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const d = du[du.length - 1]; if (!d) { $("kq").textContent = ""; return; }
    const vt = vGioiHan(d.r / 1000, MT[d.mt], VL[d.vl]), vd = (M2 - M1) / d.dT;
    $("kq").innerHTML = "<span class='vi'>Lần " + du.length + ": tốc độ trung bình giữa A và B v = AB/Δt = " + MP.so(vd, 3) + " m/s; tốc độ giới hạn lí thuyết ≈ " + MP.so(vt, 3) + " m/s" + (Math.abs(vd - vt) / vt < 0.03 ? ". Bi đã rơi đều trên đoạn AB." : ". Bi vẫn còn tăng tốc trên đoạn AB.") + "</span>" +
      "<span class='en dong'>Trial " + du.length + ": average speed from A to B = AB/Δt = " + MP.so(vd, 3).replace(",", ".") + " m/s; theoretical terminal speed ≈ " + MP.so(vt, 3).replace(",", ".") + " m/s" + (Math.abs(vd - vt) / vt < 0.03 ? ". The ball falls at a steady speed between A and B." : ". The ball is still speeding up between A and B.") + "</span>";
  }
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { bang(); nhan(); if (!chay && cuoi) { ve(CAO, cuoi.ds[cuoi.ds.length - 1].v); doThi(); } });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 340); ctxDt = MP.ve(dt, 640, 260); if (!chay) { ve(cuoi ? CAO : 0, cuoi ? cuoi.ds[cuoi.ds.length - 1].v : 0); doThi(); } });
  nhan(); bang();
})();
