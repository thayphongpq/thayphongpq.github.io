/* Đo tốc độ bằng cổng quang (Vật lí 10, Bài 6). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, D = 0.02, L = 1.0, PX = 540, X0 = 50, Y0 = 70; // máng dài 1 m, 540 px/m
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, 640, 320), ctxDt = MP.ve(dt, 640, 260);
  const du = []; let chay = null, soHien = 0;
  const goc = function () { return +$("goc").value * Math.PI / 180; };
  const xA = function () { return +$("xA").value; }, xB = function () { return +$("xB").value; };
  function diem(x) { const a = goc(); return [X0 + x * PX * Math.cos(a), Y0 + x * PX * Math.sin(a)]; }

  function ve(xBi) {
    const c = ctx, a = goc(); MP.nen(c, 640, 320, 296);
    // máng nhôm nghiêng và chân đỡ
    const [x1, y1] = diem(0), [x2, y2] = diem(L);
    MP.bong(c); c.fillStyle = "#3a4f66"; c.fillRect(x2 - 6, y2 + 4, 12, 296 - y2 - 4); c.fillRect(x1 - 6, y1 + 4, 12, 296 - y1 - 4); MP.bong(c, 0);
    c.save(); c.translate(x1, y1); c.rotate(a); MP.bong(c); MP.kimLoai(c, -8, 0, L * PX + 16, 9, true); MP.bong(c, 0);
    c.fillStyle = "#33475c"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 10; i++) { c.fillRect(i * PX / 10, 9, 1, i % 5 ? 4 : 7); if (i % 5 === 0) c.fillText(MP.so(i / 10, 1), i * PX / 10, 26); }
    c.restore();
    // cổng quang
    [[xA(), "A"], [xB(), "B"]].forEach(function (g) {
      const [gx, gy] = diem(g[0]), r = D / 2 * PX, chan = xBi != null && Math.abs(xBi - g[0]) <= D / 2;
      c.save(); c.translate(gx, gy); c.rotate(a);
      MP.bong(c, .7); c.fillStyle = "#22364d"; c.beginPath(); c.roundRect(-7, -2 * r - 34, 14, 2 * r + 30, 3); c.fill(); MP.bong(c, 0);
      c.fillStyle = chan ? "#ffd34d" : "#56e07a"; if (chan) { c.shadowColor = "#ffcc33"; c.shadowBlur = 14; } c.beginPath(); c.arc(0, -2 * r - 26, 3, 0, 7); c.fill(); MP.bong(c, 0);
      c.strokeStyle = chan ? "#ffbf2e" : "rgba(235,60,40,.85)"; c.lineWidth = chan ? 2.5 : 1.5; c.setLineDash([4, 3]);
      c.beginPath(); c.moveTo(0, -r); c.lineTo(10, -r); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
      c.restore();
      c.fillStyle = "#17283b"; c.font = "600 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Cổng " + g[1], "Gate " + g[1]), gx + 14 * Math.sin(a), gy - 2 * r - 44);
    });
    // đồng hồ đo thời gian hiện số, dây nối hai cổng quang
    const ox = 36, oy = 222, ow = 210, cheDo = $("che-do").value;
    [xA(), xB()].forEach(function (g, k) {
      const [gx, gy] = diem(g); c.strokeStyle = "#1f2a35"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx - 4, gy + 6);
      c.bezierCurveTo(gx - 20, gy + 60, ox + 60 + k * 90, oy - 50, ox + 60 + k * 90, oy); c.stroke(); c.lineWidth = 1;
    });
    MP.bong(c); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(ox, oy, ow, 64, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#e7eef5"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(cheDo === "AB" ? MP.t("Đồng hồ: chế độ A ↔ B", "Timer: mode A ↔ B") : MP.t("Đồng hồ: chế độ chắn cổng B", "Timer: gate B blocked"), ox + ow / 2, oy + 14);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(ox + 14, oy + 22, ow - 28, 32, 4); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 20px 'Courier New', monospace"; c.textAlign = "right";
    const so = MP.so(soHien, 3) + " s"; c.fillText(MP.ngu() === "en" ? so.replace(",", ".") : so, ox + ow - 22, oy + 46);
    // viên bi
    const x = xBi == null ? 0 : xBi, [bx, by] = diem(x), r = D / 2 * PX, cx = bx + r * Math.sin(a), cy = by - r * Math.cos(a);
    const gr = c.createRadialGradient(cx - r / 3, cy - r / 3, 1, cx, cy, r); gr.addColorStop(0, "#fff"); gr.addColorStop(.35, "#c9d2db"); gr.addColorStop(1, "#4d5865");
    MP.bong(c, .8); c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); MP.bong(c, 0);
    // chốt giữ bi
    if (xBi == null) { c.fillStyle = "#c8441b"; c.fillRect(cx + r + 1, cy - 4, 4, 8); }
  }

  function nhan() {
    $("goc-ra").textContent = $("goc").value + "°";
    if (xB() < xA() + 0.1) $("xB").value = Math.min(0.9, xA() + 0.1).toFixed(2);
    $("xA-ra").textContent = MP.so(xA(), 2) + " m"; $("xB-ra").textContent = MP.so(xB(), 2) + " m";
    if (!chay) ve(null);
  }
  ["goc", "xA", "xB"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("che-do").addEventListener("change", function () { soHien = 0; nhan(); });

  function tha() {
    if (chay) return;
    soHien = 0;
    const a = C.aLan(G, goc()), cheDo = $("che-do").value;
    const tThat = cheDo === "AB" ? C.tToi(xB(), a) - C.tToi(xA(), a) : C.tChan(xB(), D, a);
    const tDo = Math.max(0.001, Math.round(MP.gauss(tThat, 0.0004) * 1000) / 1000);
    chay = { a: a, cheDo: cheDo, tDo: tDo, bd: performance.now(), x1: cheDo === "AB" ? xA() : xB() - D / 2, x2: cheDo === "AB" ? xB() : xB() + D / 2, goc: +$("goc").value, s: xB() - xA(), xB: xB() };
    $("tha").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, t = (now - d.bd) / 1000, x = Math.min(L, d.a * t * t / 2);
    const t1 = C.tToi(d.x1, d.a), t2 = C.tToi(d.x2, d.a);
    soHien = t < t1 ? 0 : t < t2 ? t - t1 : d.tDo; ve(x);
    $("dongho").textContent = MP.so(soHien, 3) + " s";
    if (x < L) { requestAnimationFrame(khung); return; }
    soHien = d.tDo;
    du.push(d); chay = null; $("tha").disabled = false; bang(); ve(null);
  }
  function vDo(d) { return d.cheDo === "AB" ? d.s / d.tDo : D / d.tDo; }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), d.goc + "°", d.cheDo === "AB" ? "A↔B" : "B", d.cheDo === "AB" ? MP.so(d.s, 2) : "d = 0,02", MP.so(d.tDo, 3), MP.so(vDo(d), 3)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const kq = $("kq"), cuoi = du[du.length - 1]; kq.textContent = "";
    if (cuoi) {
      const cung = du.filter(function (d) { return d.cheDo === cuoi.cheDo && d.goc === cuoi.goc && d.xB === cuoi.xB && d.s === cuoi.s; });
      if (cung.length >= 2) {
        const ss = C.saiSo(cung.map(vDo), 0);
        kq.innerHTML = "<b>v = " + MP.so(ss.tb, 3) + " ± " + MP.so(ss.nn, 3) + " m/s</b> " +
          "<span class='vi'>(" + cung.length + " lần đo giống nhau gần nhất, " + (cuoi.cheDo === "AB" ? "tốc độ trung bình A→B" : "tốc độ tức thời tại B") + ")</span>" +
          "<span class='en'>(" + cung.length + " matching trials, " + (cuoi.cheDo === "AB" ? "average speed A→B" : "instantaneous speed at B") + ")</span>";
      }
    }
    doThi();
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260);
    const ds = du.filter(function (d) { return d.cheDo === "B"; });
    const day = [{ kieu: "diem", diem: ds.map(function (d) { return [d.xB, vDo(d)]; }), mau: "#c8441b" }];
    const a = C.aLan(G, goc()), ly = [];
    for (let i = 0; i <= 60; i++) ly.push([i / 60, C.vTai(i / 60, a)]);
    day.unshift({ kieu: "duong", diem: ly, mau: "#0b7a75", net: [6, 4] });
    const vMax = Math.max(1, C.vTai(1, C.aLan(G, 20 * Math.PI / 180)) * 0.85);
    MP.doThi(ctxDt, { x: 50, y: 16, w: 570, h: 210 }, { xMin: 0, xMax: 1, yMin: 0, yMax: vMax, tenX: "x (m)", tenY: "v (m/s)", soLeX: 1, soLeY: 1 }, day);
    $("kq-dt").innerHTML = "<span class='vi'>Chấm cam: đo ở Mode B. Đường nét đứt: lí thuyết v = √(2ax) với góc hiện tại.</span><span class='en dong'>Orange dots: Mode B readings. Dashed line: theory v = √(2ax) at the current angle.</span>";
  }
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { bang(); if (!chay) ve(null); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 320); ctxDt = MP.ve(dt, 640, 260); bang(); if (!chay) ve(null); });
  nhan(); bang();
})();
