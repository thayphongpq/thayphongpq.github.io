/* Ống lửa Rubens – sóng dừng âm làm các ngọn lửa cao thấp (Vật lí 11, Bài 13: sóng dừng; Bài 15: tốc độ truyền âm). Tự viết cho Góc Lý - Tin.
   Ống dài L = 1,20 m chứa khí đốt (propan, tốc độ âm v ≈ 258 m/s), một đầu có loa, đầu kia bịt kín. Hai đầu kín là bụng áp suất.
   Sóng dừng có biên độ áp suất tỉ lệ |cos(kx)| với k = 2πf/v. Khi f gần tần số cộng hưởng f_n = n·v/(2L) biên độ lớn.
   Ở chỗ biên độ áp suất lớn, khí phụt ra qua lỗ nhiều hơn nên ngọn lửa cao hơn (gần đúng khi biên độ nhỏ). Khoảng cách hai ngọn cao liền kề = λ/2. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, L = 1.2, V = 258, SO_LO = 72, X0 = 70, X1 = 600, YO = 300;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now(), lua = [];
  for (let i = 0; i < SO_LO; i++) lua.push(14);
  const f = function () { return +$("f").value; };
  const loa = function () { return $("bat").checked; };
  function bienDo() { let a = 0, nn = 1; for (let n = 1; n <= 12; n++) { const fn = n * V / (2 * L), x = 1 / (1 + Math.pow((f() - fn) / (0.035 * fn), 2)); if (x > a) { a = x; nn = n; } } return { a: loa() ? a : 0, n: nn }; }
  const px = function (x) { return X0 + x / L * (X1 - X0); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    const b = bienDo(), k = 2 * Math.PI * f() / V;
    for (let i = 0; i < SO_LO; i++) { const x = (i + 0.5) / SO_LO * L, muc = 14 + 62 * b.a * Math.abs(Math.cos(k * x)) + (Math.random() - 0.5) * 4; lua[i] += (muc - lua[i]) * Math.min(1, h * 8); }
    ve(b, k); veDo(b, k); capNhat(b);
    requestAnimationFrame(lap);
  }
  function ve(b, k) {
    const c = ctx, tg = performance.now() / 1000;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0d1117"); g.addColorStop(1, "#1c2230"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // ngọn lửa
    for (let i = 0; i < SO_LO; i++) {
      const x = X0 + (i + 0.5) / SO_LO * (X1 - X0), hl = lua[i] * (1 + 0.06 * Math.sin(tg * 23 + i * 1.7)), w = 3.4;
      const gl = c.createLinearGradient(0, YO - 14 - hl, 0, YO - 14); gl.addColorStop(0, "rgba(255,200,60,0)"); gl.addColorStop(0.35, "rgba(255,170,40,.85)"); gl.addColorStop(0.8, "rgba(255,110,20,.95)"); gl.addColorStop(1, "rgba(70,130,255,.95)");
      c.fillStyle = gl; c.beginPath(); c.moveTo(x - w, YO - 14); c.quadraticCurveTo(x - w * 1.3, YO - 14 - hl * 0.45, x + Math.sin(tg * 9 + i) * 1.5, YO - 14 - hl); c.quadraticCurveTo(x + w * 1.3, YO - 14 - hl * 0.45, x + w, YO - 14); c.fill();
    }
    // quầng sáng
    c.globalCompositeOperation = "lighter"; const gq = c.createLinearGradient(0, YO - 90, 0, YO); gq.addColorStop(0, "rgba(255,140,40,0)"); gq.addColorStop(1, "rgba(255,140,40,.12)"); c.fillStyle = gq; c.fillRect(X0, YO - 90, X1 - X0, 90); c.globalCompositeOperation = "source-over";
    // ống kim loại
    const go = c.createLinearGradient(0, YO - 14, 0, YO + 14); go.addColorStop(0, "#ced4da"); go.addColorStop(0.35, "#f1f3f5"); go.addColorStop(1, "#6c757d");
    c.fillStyle = go; c.fillRect(X0, YO - 14, X1 - X0, 28); c.fillStyle = "#495057"; c.fillRect(X1, YO - 17, 8, 34);
    for (let i = 0; i < SO_LO; i++) { c.fillStyle = "#343a40"; c.fillRect(X0 + (i + 0.5) / SO_LO * (X1 - X0) - 1, YO - 14, 2, 3); }
    // loa
    const rl = loa() ? 1.5 * Math.sin(tg * 60) : 0;
    c.fillStyle = "#212529"; c.beginPath(); c.moveTo(X0, YO - 14); c.lineTo(X0 - 26, YO - 34); c.lineTo(X0 - 26, YO + 34); c.lineTo(X0, YO + 14); c.fill();
    c.fillStyle = "#495057"; c.beginPath(); c.ellipse(X0 - 26 + rl, YO, 6, 30, 0, 0, 7); c.fill();
    c.strokeStyle = "#adb5bd"; c.lineWidth = 2; c.beginPath(); c.moveTo(X0 - 30, YO); c.lineTo(X0 - 48, YO); c.lineTo(X0 - 48, YO + 70); c.stroke(); c.lineWidth = 1;
    // giá đỡ, ống dẫn khí
    c.fillStyle = "#5c4a3a"; [X0 + 40, X1 - 40].forEach(function (x) { c.fillRect(x - 4, YO + 14, 8, 60); });
    c.strokeStyle = "#e67700"; c.lineWidth = 3; c.beginPath(); c.moveTo((X0 + X1) / 2, YO + 14); c.lineTo((X0 + X1) / 2, YO + 50); c.quadraticCurveTo((X0 + X1) / 2, YO + 70, (X0 + X1) / 2 + 40, YO + 70); c.stroke(); c.lineWidth = 1;
    // thước
    const yt = YO + 86; c.fillStyle = "rgba(255,243,191,.95)"; c.fillRect(X0, yt, X1 - X0, 24); c.strokeStyle = "#5c4a3a"; c.strokeRect(X0, yt, X1 - X0, 24);
    c.fillStyle = "#3b2f20"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let cm = 0; cm <= 120; cm += 2) { const x = px(cm / 100), dai = cm % 10 === 0 ? 10 : 5; c.fillRect(x - 0.5, yt, 1, dai); if (cm % 10 === 0) { c.textAlign = cm === 0 ? "left" : cm === 120 ? "right" : "center"; c.fillText(cm === 120 ? "120 cm" : String(cm), x + (cm === 0 ? 2 : cm === 120 ? -2 : 0), yt + 21); } }
    // sóng áp suất
    if ($("song").checked && b.a > 0.02) { c.strokeStyle = "rgba(116,192,252,.9)"; c.lineWidth = 2; c.beginPath();
      for (let i = 0; i <= 300; i++) { const x = i / 300 * L, y = YO - 14 - 110 - 40 * b.a * Math.cos(k * x) * Math.cos(tg * 7); if (i) c.lineTo(px(x), y); else c.moveTo(px(x), y); } c.stroke(); c.lineWidth = 1;
      c.fillStyle = "#74c0fc"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("sóng áp suất (chậm lại)", "pressure wave (slowed)"), X0, YO - 180);
    }
    // nhãn
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Ống lửa Rubens", "Rubens tube"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(20, 14, 200, 64, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "15px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("f = " + chu(f(), 0) + " Hz", 32, 40); c.fillText("λ = v/f = " + chu(V / f() * 100, 1) + " cm", 32, 64);
  }
  function veDo(b, k) {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const d = []; for (let i = 0; i <= 240; i++) { const x = i / 240 * L; d.push([x * 100, b.a * Math.abs(Math.cos(k * x))]); }
    const hl = lua.map(function (v, i) { return [(i + 0.5) / SO_LO * L * 100, (v - 14) / 62]; });
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: 120, yMin: 0, yMax: 1.1, tenX: "x (cm)", tenY: MP.t("biên độ áp suất (tương đối)", "pressure amplitude (relative)"), soLeY: 1 },
      [{ diem: d, mau: "#1971c2", day: 2.5 }, { diem: hl, mau: "#e8590c", kieu: "diem" }]);
  }
  function capNhat(b) {
    $("f-ra").textContent = chu(f(), 0) + " Hz";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const fn = b.n * V / (2 * L);
    $("so-lieu").innerHTML = o(hai("Bước sóng λ = v/f", "Wavelength λ = v/f"), chu(V / f() * 100, 1) + " cm") + o(hai("Cộng hưởng gần nhất", "Nearest resonance"), "f" + b.n + " = " + chu(fn, 0) + " Hz") +
      o(hai("Khoảng cách 2 ngọn cao", "Gap between tall flames"), chu(V / f() / 2 * 100, 1) + " cm");
    $("kq").innerHTML = !loa() ? hai("Loa đang tắt: các ngọn lửa cao bằng nhau. Bật loa để tạo sóng âm trong ống.", "The speaker is off, so all flames are the same height. Turn it on to send sound into the tube.")
      : b.a < 0.2 ? hai("Tần số chưa gần tần số cộng hưởng nên sóng dừng yếu, ngọn lửa gần như đều. Chỉnh f tới một trong các nút cộng hưởng.", "The frequency is not near a resonance, so the standing wave is weak and the flames look even. Move f to one of the resonance buttons.")
      : hai("Sóng dừng âm trong ống: ở bụng áp suất ngọn lửa cao, ở nút áp suất ngọn lửa thấp. Đo khoảng cách hai ngọn cao liền kề d = λ/2 rồi tính v = 2·d·f.", "A standing sound wave in the tube: tall flames at the pressure antinodes, short flames at the nodes. Measure the gap between neighbouring tall flames, d = λ/2, then v = 2·d·f.");
  }
  const nut = $("cong-huong");
  for (let n = 1; n <= 8; n++) { const fn = Math.round(n * V / (2 * L)); const bt = document.createElement("button"); bt.type = "button"; bt.className = "nut nut--phu"; bt.textContent = "f" + n + " = " + fn + " Hz"; bt.addEventListener("click", function () { $("f").value = fn; }); nut.appendChild(bt); }
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  requestAnimationFrame(lap);
})();
