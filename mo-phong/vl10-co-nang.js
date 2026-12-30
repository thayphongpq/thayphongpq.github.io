/* Bảo toàn cơ năng – con lắc đơn (Vật lí 10, Bài 26). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, cv = $("cv"), dt = $("dt"), CUA_SO = 8;
  let ctx = MP.ve(cv, 640, 360), ctxDt = MP.ve(dt, 640, 260), th = 0, om = 0, t = 0, chay = false, truoc = 0, vet = [];
  const L = function () { return +$("L").value; }, th0 = function () { return +$("th0").value * Math.PI / 180; }, m = function () { return +$("m").value; };
  function ve() {
    const c = ctx, O = [210, 36], k = 240 / 1.5, R = L() * k, x = O[0] + R * Math.sin(th), y = O[1] + R * Math.cos(th);
    MP.nen(c, 640, 360, 344);
    // giá thí nghiệm: đế, trụ thép, tay ngang có khớp treo
    c.fillStyle = "#3b4654"; c.beginPath(); c.roundRect(58, 334, 96, 10, 3); c.fill();
    MP.kimLoai(c, 100, 22, 9, 314, false);
    MP.kimLoai(c, 90, 22, 280, 12, true);
    c.fillStyle = "#2a5d8f"; c.beginPath(); c.roundRect(94, 18, 22, 20, 4); c.fill();
    c.fillStyle = "#2a5d8f"; c.beginPath(); c.roundRect(O[0] - 8, 30, 16, 10, 3); c.fill();
    // vị trí thấp nhất (mốc thế năng) và độ cao h
    const yThap = O[1] + R, h = L() * (1 - Math.cos(th));
    c.strokeStyle = "#9aa7b4"; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(O[0], yThap + 20); c.stroke();
    c.beginPath(); c.moveTo(60, yThap); c.lineTo(400, yThap); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#5b6877"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Mốc thế năng", "Zero of PE"), 62, yThap + 16);
    // quỹ đạo
    c.strokeStyle = "rgba(42,93,143,.25)"; c.beginPath(); c.arc(O[0], O[1], R, Math.PI / 2 - th0(), Math.PI / 2 + th0()); c.stroke();
    if (h > 0.005) {
      const b = th > 0 ? -1 : 1, hx = x + b * 26;
      c.strokeStyle = "#8a3fb0"; c.beginPath(); c.moveTo(hx, y); c.lineTo(hx, yThap); c.stroke();
      c.fillStyle = "#8a3fb0"; c.font = "italic 600 14px 'Cambria Math', Cambria, serif"; c.textAlign = b < 0 ? "right" : "left"; c.fillText("h = " + MP.so(h * 100, 1) + " cm", hx + b * 6, (y + yThap) / 2 + 5); c.textAlign = "left";
    }
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(x, y); c.stroke(); c.lineWidth = 1;
    const r = 10 + m() * 16, g = c.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r); g.addColorStop(0, "#fff"); g.addColorStop(.35, "#c9d2db"); g.addColorStop(1, "#4d5865");
    MP.bong(c); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.beginPath(); c.arc(O[0], O[1], 4, 0, 7); c.fill();
    // cột năng lượng
    const e = C.nangLuong(th, om, m(), L(), G), W0 = C.nangLuong(th0(), 0, m(), L(), G).w, H = 250, day = 330;
    [[e.wd, "#c8441b", MP.t("Động năng", "KE"), "W_đ"], [e.wt, "#2a5d8f", MP.t("Thế năng", "PE"), "W_t"], [e.w, "#0b7a75", MP.t("Cơ năng", "Total"), "W"]].forEach(function (b, i) {
      const bx = 445 + i * 62, bh = W0 > 0 ? b[0] / W0 * H : 0;
      c.fillStyle = "#e4ebf2"; c.fillRect(bx, day - H, 40, H);
      c.fillStyle = b[1]; c.beginPath(); c.roundRect(bx, day - bh, 40, bh, 4); c.fill();
      c.fillStyle = "#17283b"; c.textAlign = "center"; c.font = "italic 700 14px 'Cambria Math', Cambria, serif"; c.fillText(b[3], bx + 20, day + 16);
      c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(MP.so(b[0] * 1000, 0) + " mJ", bx + 20, day - H - 6);
    });
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 260);
    const W0 = C.nangLuong(th0(), 0, m(), L(), G).w * 1000, t0 = Math.max(0, t - CUA_SO);
    const day = [["wd", "#c8441b"], ["wt", "#2a5d8f"], ["w", "#0b7a75"]].map(function (d) {
      return { kieu: "duong", diem: vet.map(function (p) { return [p.t, p[d[0]] * 1000]; }), mau: d[1], day: 2.5 };
    });
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 205 }, { xMin: t0, xMax: t0 + CUA_SO, yMin: 0, yMax: MP.buocDep(W0, 2) * Math.ceil(W0 * 1.1 / MP.buocDep(W0, 2)), tenX: "t (s)", tenY: "W (mJ)" }, day);
  }
  function soLieu() {
    const e = C.nangLuong(th, om, m(), L(), G), v = Math.abs(om) * L();
    $("so-lieu").innerHTML = "<div><small>t</small><b>" + MP.so(t, 2) + " s</b></div><div><small>θ</small><b>" + MP.so(th * 180 / Math.PI, 1) + "°</b></div><div><small>v</small><b>" + MP.so(v, 2) + " m/s</b></div>" +
      "<div><small>W<sub>đ</sub></small><b>" + MP.so(e.wd * 1000, 1) + " mJ</b></div><div><small>W<sub>t</sub></small><b>" + MP.so(e.wt * 1000, 1) + " mJ</b></div><div><small>W</small><b>" + MP.so(e.w * 1000, 1) + " mJ</b></div>";
  }
  function veHet() { ve(); doThi(); soLieu(); }
  function datLai() { chay = false; th = th0(); om = 0; t = 0; vet = [Object.assign({ t: 0 }, C.nangLuong(th, 0, m(), L(), G))]; nutChay(); veHet(); }
  function nhan() {
    $("L-ra").textContent = MP.so(L(), 2) + " m"; $("th0-ra").textContent = $("th0").value + "°"; $("m-ra").textContent = MP.so(m() * 1000, 0) + " g";
    const T = 2 * Math.PI * Math.sqrt(L() / G);
    $("kq-dt").innerHTML = "<span class='vi'>Chu kì dao động nhỏ T ≈ 2π√(L/g) = " + MP.so(T, 2) + " s. Khi có lực cản, cơ năng giảm dần.</span><span class='en dong'>Small-swing period T ≈ 2π√(L/g) = " + MP.so(T, 2).replace(",", ".") + " s. With drag, the total energy falls.</span>";
    datLai();
  }
  ["L", "th0", "m"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  function vong(now) {
    if (!chay) return;
    let h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    const c = $("can").checked ? 0.25 : 0, n = Math.ceil(h / 0.002);
    for (let i = 0; i < n; i++) { const r = C.buocConLac(th, om, L(), G, c, h / n); th = r[0]; om = r[1]; }
    t += h; vet.push(Object.assign({ t: t }, C.nangLuong(th, om, m(), L(), G)));
    while (vet.length && vet[0].t < t - CUA_SO) vet.shift();
    veHet(); requestAnimationFrame(vong);
  }
  function nutChay() { $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : "<span class='vi'>Thả con lắc</span><span class='en'>Release</span>"; }
  $("chay").addEventListener("click", function () { chay = !chay; nutChay(); if (chay) { truoc = performance.now(); requestAnimationFrame(vong); } });
  $("lai").addEventListener("click", datLai);
  const du = [];
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(z.t, 2), MP.so(z.th, 1), MP.so(z.v, 2), MP.so(z.wd * 1000, 1), MP.so(z.wt * 1000, 1), MP.so(z.w * 1000, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  $("ghi").addEventListener("click", function () { const e = C.nangLuong(th, om, m(), L(), G); du.push({ t: t, th: th * 180 / Math.PI, v: Math.abs(om) * L(), wd: e.wd, wt: e.wt, w: e.w }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(veHet);
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 360); ctxDt = MP.ve(dt, 640, 260); veHet(); });
  nhan();
})();
