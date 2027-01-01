/* Tia nước bị thước nhựa nhiễm điện hút cong (Vật lí 11, Bài 16: lực tương tác giữa hai điện tích). Tự viết cho Góc Lý - Tin.
   Thước nhiễm điện (dương hay âm) đặt gần dòng nước chảy. Điện trường của thước làm các phân tử nước (phân tử có cực) quay và dồn điện tích trái dấu
   về phía gần thước, nên dòng nước luôn bị HÚT, dù thước nhiễm điện dương hay âm. Lực hút tỉ lệ với bình phương điện tích của thước và giảm rất nhanh theo khoảng cách
   (ở đây lấy a = K·q²/r³). Dầu hoả gồm phân tử không có cực nên bị hút rất yếu. Toạ độ tính bằng mét, gốc ở miệng vòi, trục y hướng xuống. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, K = 1.5e-5, YR = 0.10, DAI = 0.2, X0 = 230, Y0 = 60, TL = 1500; // TL: px/m
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now(), giot = [], hen = 0;
  const q = function () { return +$("q").value; }, d = function () { return +$("d").value / 100; }, v0 = function () { return +$("v").value; };
  const dau = function () { return $("dau").checked; };
  function gia(x, y, qq) { const dx = d() - x, dy = YR - y, r = Math.max(0.006, Math.hypot(dx, dy)), a = K * qq * qq * (dau() ? 0.06 : 1) / Math.pow(r, 3); return { ax: a * dx / r, ay: a * dy / r }; }
  function duong(qq) { let x = 0, y = 0, vx = 0, vy = v0(); const dt = 2e-4, ds = []; ds.push([x, y]);
    while (y < DAI) { const a = gia(x, y, qq); vx += a.ax * dt; vy += (9.8 + a.ay) * dt; x += vx * dt; y += vy * dt; if (x > d() - 0.004) { x = d() - 0.004; vx = 0; } ds.push([x, y]); }
    return ds; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    hen += h * 260; while (hen > 1) { hen -= 1; giot.push({ x: (Math.random() - 0.5) * 0.0008, y: 0, vx: 0, vy: v0() }); }
    const dt = h / 6;
    for (let k = 0; k < 6; k++) giot.forEach(function (g) { const a = gia(g.x, g.y, q()); g.vx += a.ax * dt; g.vy += (9.8 + a.ay) * dt; g.x += g.vx * dt; g.y += g.vy * dt; if (g.x > d() - 0.004) { g.x = d() - 0.004; g.vx = 0; } });
    giot = giot.filter(function (g) { return g.y < 0.226; });
    const ds = duong(q());
    ve(ds); veDo(ds); capNhat(ds);
    requestAnimationFrame(lap);
  }
  const px = function (x) { return X0 + x * TL; }, py = function (y) { return Y0 + y * TL; };
  function ve(ds) {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e7eef6"); g.addColorStop(1, "#c9d6e4"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 6; i++) c.fillRect(0, 60 + i * 60, W, 1); // gạch men
    // chậu
    c.fillStyle = "#adb5bd"; c.fillRect(X0 - 90, py(0.226), 180, 14); c.fillStyle = "#74c0fc"; c.fillRect(X0 - 86, py(0.226) - 4, 172, 6);
    // vòi
    c.fillStyle = "#868e96"; c.fillRect(X0 - 80, 14, 90, 18); c.fillStyle = "#ced4da"; c.fillRect(X0 - 7, 28, 14, Y0 - 28); c.fillStyle = "#495057"; c.fillRect(X0 - 9, Y0 - 4, 18, 5);
    // dòng nước (đường liền) và giọt
    const mauN = dau() ? "rgba(230,180,40,.85)" : "rgba(51,154,240,.85)";
    c.strokeStyle = mauN; c.lineCap = "round"; c.lineJoin = "round"; c.lineWidth = 5; c.beginPath(); ds.forEach(function (p, i) { if (i) c.lineTo(px(p[0]), py(p[1])); else c.moveTo(px(p[0]), py(p[1])); }); c.stroke();
    c.strokeStyle = "rgba(255,255,255,.55)"; c.lineWidth = 1.5; c.beginPath(); ds.forEach(function (p, i) { if (i) c.lineTo(px(p[0]) - 1, py(p[1])); else c.moveTo(px(p[0]) - 1, py(p[1])); }); c.stroke(); c.lineWidth = 1;
    c.fillStyle = dau() ? "rgba(250,200,60,.9)" : "rgba(165,216,255,.95)"; giot.forEach(function (p) { c.fillRect(px(p.x) - 1, py(p.y) - 1, 2, 3); });
    // thước nhựa
    const xt = px(d()), yt = py(YR);
    c.save(); c.translate(xt, yt); c.rotate(-0.12);
    const gt = c.createLinearGradient(0, -10, 0, 10); gt.addColorStop(0, "#d0bfff"); gt.addColorStop(1, "#9775fa"); c.fillStyle = gt; c.beginPath(); c.roundRect(0, -10, 260, 20, 4); c.fill();
    c.strokeStyle = "rgba(255,255,255,.7)"; for (let i = 10; i < 250; i += 10) { c.beginPath(); c.moveTo(i, -10); c.lineTo(i, i % 50 ? -4 : 0); c.stroke(); }
    const n = Math.round(Math.abs(q()) / 2); c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillStyle = q() >= 0 ? "#c92a2a" : "#1864ab";
    for (let i = 0; i < n; i++) c.fillText(q() >= 0 ? "+" : "−", 14 + i * 22, 5);
    c.restore();
    // điện tích hưởng ứng trên dòng nước gần thước
    if (Math.abs(q()) > 0.5) { let gan = ds[0]; ds.forEach(function (p) { if (Math.abs(p[1] - YR) < Math.abs(gan[1] - YR)) gan = p; });
      c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      for (let k = -1; k <= 1; k++) { const p = ds[Math.max(0, Math.min(ds.length - 1, ds.indexOf(gan) + k * 30))]; c.fillStyle = q() >= 0 ? "#1864ab" : "#c92a2a"; c.fillText(q() >= 0 ? "−" : "+", px(p[0]) + 10, py(p[1]) + 4); c.fillStyle = q() >= 0 ? "#c92a2a" : "#1864ab"; c.fillText(q() >= 0 ? "+" : "−", px(p[0]) - 10, py(p[1]) + 4); }
    }
    // thước đo độ lệch
    const cuoi = ds[ds.length - 1]; c.strokeStyle = "#343a40"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X0, py(DAI)); c.stroke(); c.setLineDash([]);
    if (cuoi[0] > 0.002) { c.strokeStyle = c.fillStyle = "#e8590c"; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, py(DAI) + 8); c.lineTo(px(cuoi[0]), py(DAI) + 8); c.stroke(); c.lineWidth = 1; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu(cuoi[0] * 100, 1) + " cm", (X0 + px(cuoi[0])) / 2, py(DAI) + 24); }
    // nhãn
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Tia nước bị hút cong", "A bending water stream"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
  }
  function veDo(ds) {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const dl = []; for (let qq = -10; qq <= 10; qq += 1) { const p = duong(qq); dl.push([qq, p[p.length - 1][0] * 100]); }
    const cuoi = ds[ds.length - 1];
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: -10, xMax: 10, yMin: 0, yMax: 4, tenX: MP.t("điện tích của thước (đơn vị tương đối)", "charge on the ruler (relative units)"), tenY: MP.t("độ lệch ở đáy (cm)", "deflection at the bottom (cm)"), soLeY: 1 },
      [{ diem: dl, mau: dau() ? "#e67700" : "#1971c2", day: 2.5 }, { diem: [[q(), cuoi[0] * 100]], mau: "#e8590c", kieu: "diem" }]);
  }
  function capNhat(ds) {
    $("q-ra").textContent = (q() > 0 ? "+" : "") + chu(q(), 0); $("d-ra").textContent = chu(d() * 100, 1) + " cm"; $("v-ra").textContent = chu(v0(), 1) + " m/s";
    const cuoi = ds[ds.length - 1], cham = cuoi[0] >= d() - 0.0041;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Độ lệch ở đáy", "Deflection at the bottom"), chu(cuoi[0] * 100, 1) + " cm") + o(hai("Thước nhiễm điện", "Ruler charge"), q() === 0 ? hai("không", "none") : q() > 0 ? hai("dương", "positive") : hai("âm", "negative")) + o(hai("Chất lỏng", "Liquid"), dau() ? hai("dầu hoả", "kerosene") : hai("nước", "water"));
    $("kq").innerHTML = q() === 0 ? hai("Thước chưa nhiễm điện: dòng nước rơi thẳng. Kéo thanh điện tích sang dương hoặc âm (như cọ thước vào tóc khô).", "The ruler is not charged, so the water falls straight. Move the charge slider to positive or negative (like rubbing the ruler on dry hair).")
      : dau() ? hai("Dầu hoả gồm phân tử không có cực nên hầu như không bị hút. So sánh với nước.", "Kerosene molecules have no poles, so it is hardly pulled at all. Compare with water.")
      : (cham ? hai("Dòng nước bị hút dính vào thước! ", "The water is pulled right onto the ruler! ", "") : "") + hai("Dòng nước luôn bị hút về phía thước, dù thước nhiễm điện dương hay âm: điện trường của thước làm phía gần thước của dòng nước mang điện tích trái dấu với thước.", "The water is always pulled towards the ruler, whether its charge is positive or negative: the ruler's field makes the near side of the stream carry the opposite charge.");
  }
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  requestAnimationFrame(lap);
})();
