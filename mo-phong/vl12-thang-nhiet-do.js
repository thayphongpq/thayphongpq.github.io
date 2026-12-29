/* Thang nhiệt độ Celsius, Kelvin, Fahrenheit (Vật lí 12, Bài 3). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const TMIN = -273.15, TMAX = 400;
  const MOC = [{ t: 100, vi: "nước sôi", en: "water boils" }, { t: 37, vi: "thân nhiệt", en: "body" }, { t: 0, vi: "nước đá tan", en: "ice melts" }, { t: -196, vi: "nitơ lỏng sôi", en: "liquid N₂ boils" }, { t: -273.15, vi: "độ không tuyệt đối", en: "absolute zero" }, { t: 327.5, vi: "chì nóng chảy", en: "lead melts" }];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), hat = [];
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  for (let i = 0; i < 24; i++) hat.push({ x: Math.random(), y: Math.random(), g: Math.random() * 7 });
  function so() { const t = +$("t").value; return { t: t, T: t + 273.15, F: 1.8 * t + 32 }; }
  function ve(d) {
    const c = ctx, s = so();
    MP.nen(c, 640, 300);
    const yT = 240, yD = 44, yv = function (t) { return yT - (t - TMIN) / (TMAX - TMIN) * (yT - yD); };
    const cot = [{ x: 90, ten: "°C", g: function (t) { return t; }, buoc: 100, dau: -200 }, { x: 230, ten: "K", g: function (t) { return t + 273.15; }, buoc: 100, dau: 0 }, { x: 370, ten: "°F", g: function (t) { return 1.8 * t + 32; }, buoc: 200, dau: -400 }];
    // mốc
    c.setLineDash([4, 4]); c.strokeStyle = "rgba(91,107,122,.45)"; c.lineWidth = 1;
    MOC.forEach(function (m) { const y = yv(m.t); c.beginPath(); c.moveTo(60, y); c.lineTo(420, y); c.stroke(); });
    c.setLineDash([]);
    // vạch đang chọn (vẽ trước để ống nhiệt kế nằm đè lên)
    c.strokeStyle = "#c8441b"; c.lineWidth = 2; c.beginPath(); c.moveTo(60, yv(s.t)); c.lineTo(400, yv(s.t)); c.stroke();
    cot.forEach(function (k) {
      // ống thuỷ tinh có bầu, chất lỏng đỏ (rượu màu) dâng tới vạch nhiệt độ
      const xL = k.x - 10, w = 20, yB = yT + 18;
      const gk = c.createLinearGradient(xL, 0, xL + w, 0); gk.addColorStop(0, "rgba(255,255,255,.95)"); gk.addColorStop(0.5, "rgba(214,232,244,.9)"); gk.addColorStop(1, "rgba(255,255,255,.95)");
      c.fillStyle = gk; c.strokeStyle = "#7d94a8"; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(xL, yB - 8); c.lineTo(xL, yD); c.arc(k.x, yD, w / 2, Math.PI, 0); c.lineTo(xL + w, yB - 8); c.arc(k.x, yB, 13, -Math.PI / 2 + 0.85, -Math.PI / 2 - 0.85 + 2 * Math.PI, false); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = "rgba(255,255,255,.9)"; c.fillRect(k.x - 3, yD - 2, 6, yB - yD);
      const yL = Math.max(yD, yv(s.t));
      const gl = c.createLinearGradient(k.x - 3, 0, k.x + 3, 0); gl.addColorStop(0, "#9c1f12"); gl.addColorStop(0.5, "#e2452f"); gl.addColorStop(1, "#9c1f12");
      c.fillStyle = gl; c.fillRect(k.x - 3, yL, 6, yB - yL);
      const gb = c.createRadialGradient(k.x - 4, yB - 4, 1, k.x, yB, 10); gb.addColorStop(0, "#ff8a73"); gb.addColorStop(0.5, "#d8382a"); gb.addColorStop(1, "#8f1a10");
      c.fillStyle = gb; c.beginPath(); c.arc(k.x, yB, 9.5, 0, 2 * Math.PI); c.fill();
      c.strokeStyle = "rgba(255,255,255,.7)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(xL + 4, yD + 2); c.lineTo(xL + 4, yB - 14); c.stroke();
      c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.textAlign = "right"; c.strokeStyle = "#17283b"; c.lineWidth = 1;
      for (let v = k.dau; ; v += k.buoc) {
        const t = k.ten === "°C" ? v : k.ten === "K" ? v - 273.15 : (v - 32) / 1.8;
        if (t > TMAX + 0.01) break; if (t < TMIN - 0.01) continue;
        const y = yv(t); c.beginPath(); c.moveTo(xL, y); c.lineTo(xL - 7, y); c.stroke(); c.fillText(f(v, 0), xL - 9, y + 4);
        if (v + k.buoc / 2 <= (k.ten === "°C" ? TMAX : k.ten === "K" ? TMAX + 273.15 : 1.8 * TMAX + 32)) { const y2 = yv(t + (k.ten === "°F" ? k.buoc / 3.6 : k.buoc / 2)); c.beginPath(); c.moveTo(xL, y2); c.lineTo(xL - 4, y2); c.stroke(); }
      }
      c.textAlign = "center"; c.fillStyle = "#17283b"; c.font = "700 15px 'Be Vietnam Pro', Arial"; c.fillText(k.ten, k.x, yD - 16);
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#c8441b"; c.fillText(f(k.g(s.t), 2), k.x, yB + 30);
    });
    // nhãn mốc
    c.textAlign = "left"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    MOC.forEach(function (m) { c.fillText(MP.t(m.vi, m.en), 392, yv(m.t) + (m.t === 0 ? 12 : -3), 110); });
    // hộp phân tử
    const bx = 510, by = 70, bw = 110, bh = 150, v = 70 * Math.sqrt(Math.max(0, s.T) / 300);
    c.fillStyle = "rgba(42,93,143,.06)"; c.fillRect(bx, by, bw, bh); c.strokeStyle = "#3a4652"; c.lineWidth = 3; c.strokeRect(bx, by, bw, bh);
    hat.forEach(function (h) {
      h.x += Math.cos(h.g) * v * d / bw; h.y += Math.sin(h.g) * v * d / bh;
      if (h.x < 0 || h.x > 1) { h.g = Math.PI - h.g; h.x = Math.min(1, Math.max(0, h.x)); }
      if (h.y < 0 || h.y > 1) { h.g = -h.g; h.y = Math.min(1, Math.max(0, h.y)); }
      c.fillStyle = "#2a5d8f"; c.beginPath(); c.arc(bx + 6 + h.x * (bw - 12), by + 6 + h.y * (bh - 12), 4, 0, 7); c.fill();
    });
    c.fillStyle = "#17283b"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.t("Phân tử", "Molecules"), bx + bw / 2, by - 10);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(s.T < 0.01 ? MP.t("đứng yên (lí tưởng)", "at rest (ideal)") : MP.t("tốc độ ∝ √T", "speed ∝ √T"), bx + bw / 2, by + bh + 34);
    $("so-lieu").innerHTML = "<div><small>t (Celsius)</small><b>" + f(s.t, 2) + " °C</b></div><div><small>T = t + 273,15</small><b>" + f(s.T, 2) + " K</b></div><div><small>t_F = 1,8t + 32</small><b>" + f(s.F, 2) + " °F</b></div>" +
      "<div><small>" + MP.t("1 độ C bằng", "1 Celsius degree equals") + "</small><b>1 K = 1,8 °F</b></div>";
    return s;
  }
  function doThi(s) {
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: -300, xMax: 400, yMin: -500, yMax: 800, soLeX: 0, soLeY: 0, tenX: "t (°C)", tenY: "T (K), t_F (°F)" }, [
      { kieu: "duong", diem: [[TMIN, 0], [TMAX, TMAX + 273.15]], mau: "#2a5d8f", day: 3 },
      { kieu: "duong", diem: [[TMIN, 1.8 * TMIN + 32], [TMAX, 1.8 * TMAX + 32]], mau: "#c8441b", day: 3 },
      { kieu: "duong", diem: [[-300, -300], [400, 400]], mau: "#9aa7b4", day: 1.5, net: [6, 5] },
      { kieu: "diem", diem: [[s.t, s.T], [s.t, s.F]], mau: "#17283b", r: 5 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Đường xanh: T (K), song song với nét đứt t (độ dốc 1, dịch lên 273,15). Đường đỏ: t_F (°F), dốc hơn (độ dốc 1,8), cắt nét đứt tại −40 °C. Đường xanh chạm 0 tại −273,15 °C (độ không tuyệt đối).</span><span class='en'>Blue line: T (K), parallel to the dashed line t (slope 1, raised by 273.15). Red line: t_F (°F), steeper (slope 1.8), crossing the dashed line at −40 °C. The blue line reaches 0 at −273.15 °C (absolute zero).</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.t, 2), f(z.T, 2), f(z.F, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("t-ra").textContent = f(+$("t").value, 2) + " °C"; doThi(ve(0)); }
  $("t").addEventListener("input", function () { $("moc").selectedIndex = 0; nhan(); });
  $("moc").addEventListener("change", function () { const v = $("moc").value; if (v !== "") { $("t").value = v; nhan(); } });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
