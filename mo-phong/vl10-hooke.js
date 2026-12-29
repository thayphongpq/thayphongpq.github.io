/* Định luật Hooke (Vật lí 10, Bài 33). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, PX = 1000, Y0 = 40, L0 = 0.100, MQ = 0.050, cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 400), ctxDt = MP.ve(dt, 640, 280), n = 0, y = 0, v = 0, truoc = 0, dang = false;
  const k = function () { return +$("lo-xo").value; };
  function ve() {
    const c = ctx, X = 250, l = L0 + y;
    MP.nen(c, 640, 400, 378);
    // giá treo
    MP.kimLoai(c, X - 150, 18, 300, 12, true); MP.kimLoai(c, X - 150, 18, 12, 352, false);
    const gd = c.createLinearGradient(0, 366, 0, 378); gd.addColorStop(0, "#5c6873"); gd.addColorStop(1, "#2f3a44"); c.fillStyle = gd; c.beginPath(); c.roundRect(X - 190, 366, 100, 12, 3); c.fill();
    c.fillStyle = "#5b6877"; c.fillRect(X - 8, 28, 16, 12);
    // thước dọc
    const tx = X + 70; c.fillStyle = "#fbf3d9"; MP.bong(c, .5); c.fillRect(tx, Y0 - 6, 46, 320); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let mm = 0; mm <= 310; mm++) { const yy = Y0 + mm, w = mm % 10 === 0 ? 14 : mm % 5 === 0 ? 9 : 5; if (mm % 1 === 0 && (mm % 5 === 0 || PX >= 1000)) c.fillRect(tx, yy, w, 1); if (mm % 20 === 0) c.fillText(String(mm / 10), tx + 18, yy + 4); }
    c.fillText("cm", tx + 18, Y0 + 316);
    // lò xo
    // lò xo xoắn: nửa vòng phía sau vẽ nhạt, nửa vòng phía trước vẽ đậm để thấy rõ từng vòng
    const vong = 14, yd = Y0, yc = Y0 + l * PX, R = 13, dau = yd + 8, cuoi = yc - 8, NB = vong * 24;
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(X, yd); c.lineTo(X, dau); c.moveTo(X, cuoi); c.lineTo(X, yc); c.stroke();
    [false, true].forEach(function (truoc) {
      c.strokeStyle = truoc ? "#4f5b67" : "#a9b4bf"; c.lineWidth = truoc ? 2 : 1.4; c.lineCap = "round";
      for (let i = 0; i < NB; i++) {
        const t0 = i / NB, t1 = (i + 1) / NB, a0 = t0 * vong * 2 * Math.PI, a1 = t1 * vong * 2 * Math.PI;
        if ((Math.cos((a0 + a1) / 2) > 0) !== truoc) continue;
        const k0 = Math.min(1, Math.min(t0, 1 - t0) * 30), k1 = Math.min(1, Math.min(t1, 1 - t1) * 30);
        c.beginPath();
        c.moveTo(X + R * k0 * Math.sin(a0), dau + t0 * (cuoi - dau) + 2.5 * Math.cos(a0));
        c.lineTo(X + R * k1 * Math.sin(a1), dau + t1 * (cuoi - dau) + 2.5 * Math.cos(a1));
        c.stroke();
      }
    });
    c.lineCap = "butt"; c.lineWidth = 1;
    // kim chỉ
    c.fillStyle = "#c8441b"; c.beginPath(); c.moveTo(X + 4, yc - 1); c.lineTo(tx + 6, yc - 1); c.lineTo(tx + 12, yc); c.lineTo(tx + 6, yc + 1); c.lineTo(X + 4, yc + 1); c.fill();
    // móc và quả nặng
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(X, yc); c.lineTo(X, yc + 10); c.stroke(); c.lineWidth = 1;
    for (let i = 0; i < n; i++) {
      const qy = yc + 10 + i * 14; MP.bong(c, .5);
      const g = c.createLinearGradient(X - 22, 0, X + 22, 0); g.addColorStop(0, "#7d8996"); g.addColorStop(.45, "#eef2f6"); g.addColorStop(1, "#6b7682");
      c.fillStyle = g; c.beginPath(); c.roundRect(X - 22, qy, 44, 12, 3); c.fill(); MP.bong(c, 0);
    }
    if (n) { c.fillStyle = "#17283b"; c.textAlign = "right"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillText(n + " × 50 g", X - 30, yc + 10 + n * 7 + 4); }
    // nhãn
    c.textAlign = "left"; c.font = "600 14px 'Be Vietnam Pro', Arial"; c.fillStyle = "#17283b";
    c.fillText(MP.t("Lò xo " + ($("lo-xo").selectedIndex + 1), "Spring " + ($("lo-xo").selectedIndex + 1)), 400, 70);
  }
  function chinh(dn) {
    n = Math.max(0, Math.min(6, n + dn)); $("so-qua").textContent = n + " × 50 g = " + n * 50 + " g";
    if (!dang) { dang = true; truoc = performance.now(); requestAnimationFrame(vong); }
  }
  function vong(now) {
    const h = Math.min(0.03, (now - truoc) / 1000); truoc = now;
    const m = 0.02 + n * MQ, can = C.dlHooke(n * MQ, G, k());
    for (let i = 0; i < 10; i++) { const a = -k() / m * (y - can) - 3 * v; v += a * h / 10; y += v * h / 10; }
    ve();
    if (Math.abs(y - can) < 2e-5 && Math.abs(v) < 1e-3) { y = can; v = 0; dang = false; ve(); return; }
    requestAnimationFrame(vong);
  }
  function ghi() {
    if (dang) return;
    const l = Math.round(MP.gauss(L0 + y, 0.0004) * 1000) / 1000;
    du.push({ k: k(), lo: $("lo-xo").selectedIndex + 1, m: n * MQ, l: l }); bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), String(d.lo), MP.so(d.m, 3), MP.so(d.m * G, 3), MP.so(d.l * 100, 1), MP.so((d.l - L0) * 100, 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    doThi();
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 280);
    const mau = ["#c8441b", "#2a5d8f"], day = [], chu = [];
    [1, 2].forEach(function (lo) {
      const ds = du.filter(function (d) { return d.lo === lo; }); if (!ds.length) return;
      const xs = ds.map(function (d) { return (d.l - L0) * 100; }), ys = ds.map(function (d) { return d.m * G; });
      day.push({ kieu: "diem", diem: xs.map(function (x, i) { return [x, ys[i]]; }), mau: mau[lo - 1], r: 5 });
      if (xs.some(function (x) { return x > 0; })) {
        const kk = MP.hoiQuyGoc(xs, ys); day.unshift({ kieu: "duong", diem: [[0, 0], [16, kk * 16]], mau: mau[lo - 1], net: [6, 4] });
        chu.push([MP.t("Lò xo " + lo, "Spring " + lo) + ": k ≈ " + MP.so(kk * 100, 1) + " N/m"]);
      }
    });
    MP.doThi(c, { x: 50, y: 16, w: 570, h: 225 }, { xMin: 0, xMax: 16, yMin: 0, yMax: 3.2, tenX: "Δl (cm)", tenY: "F (N)", soLeY: 1 }, day);
    $("kq-dt").innerHTML = chu.length ? "<b>" + chu.join("; ") + "</b> <span class='vi'>(hệ số góc đường thẳng qua gốc, đổi cm ra m)</span><span class='en'>(gradient of the line through the origin, cm changed to m)</span>"
      : "<span class='vi'>Ghi ít nhất một lần đo có treo quả nặng để vẽ đường thẳng.</span><span class='en dong'>Record at least one reading with a mass on to draw the line.</span>";
  }
  $("them").addEventListener("click", function () { chinh(1); });
  $("bot").addEventListener("click", function () { chinh(-1); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  $("lo-xo").addEventListener("change", function () { if (!dang) { dang = true; truoc = performance.now(); requestAnimationFrame(vong); } });
  MP.khiDoiNgu(function () { bang(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ctxDt = MP.ve(dt, 640, 280); bang(); ve(); });
  chinh(0); ve(); bang();
})();
