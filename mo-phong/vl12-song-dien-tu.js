/* Mô hình sóng điện từ (Vật lí 12, Bài 19). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const C = 3.00e8;
  const LOAI = [{ f: 1e6, vi: "AM", en: "AM" }, { f: 1e8, vi: "FM", en: "FM" }, { f: 2.45e9, vi: "Vi sóng", en: "Microwave" }, { f: 3e13, vi: "Hồng ngoại", en: "Infrared" },
    { f: 4.5e14, vi: "Ánh sáng đỏ", en: "Red light" }, { f: 7.5e14, vi: "Ánh sáng tím", en: "Violet light" }, { f: 1.5e15, vi: "Tử ngoại", en: "Ultraviolet" }, { f: 3e18, vi: "Tia X", en: "X-rays" }];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), pha = 0, dung = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function mu(x, n) { const k = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / Math.pow(10, k); if (k >= -2 && k <= 3) return f(x, Math.max(0, n - 1 - k)); return f(m, n - 1) + "·10" + String(k).split("").map(function (c) { return SUP[c]; }).join(""); }
  function so() {
    const k = $("loai").selectedIndex, E0 = +$("e").value, fr = LOAI[k].f;
    return { k: k, E0: E0, f: fr, T: 1 / fr, lam: C / fr, B0: E0 / C };
  }
  function ve(d) {
    const c = ctx, s = so();
    if (!dung) pha += d * 2 * Math.PI * 0.5; // 0,5 chu kì mỗi giây trên hình
    MP.nen(c, 640, 300);
    const x0 = 60, L = 520, y0 = 160, hE = 85 * Math.sqrt(s.E0 / 1000), dxB = 0.55, dyB = 0.35, hB = 95 * Math.sqrt(s.E0 / 1000);
    // trục
    c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.moveTo(x0 - 20, y0); c.lineTo(x0 + L + 30, y0); c.stroke();
    c.fillStyle = "#17283b"; c.beginPath(); c.moveTo(x0 + L + 34, y0); c.lineTo(x0 + L + 22, y0 - 6); c.lineTo(x0 + L + 22, y0 + 6); c.fill();
    c.font = "italic 700 15px Cambria, serif"; c.fillText("x", x0 + L + 30, y0 + 20);
    // các vectơ
    const N = 48;
    const diemE = [], diemB = [];
    for (let i = 0; i <= N; i++) {
      const xx = x0 + L * i / N, ph = pha - 2 * Math.PI * 2 * i / N, a = Math.cos(ph);
      const ex = xx, ey = y0 - hE * a, bx = xx - hB * a * dxB, by = y0 + hB * a * dyB;
      diemE.push([ex, ey]); diemB.push([bx, by]);
      c.lineWidth = 2; c.strokeStyle = "rgba(42,93,143,.55)"; c.beginPath(); c.moveTo(xx, y0); c.lineTo(bx, by); c.stroke();
      c.strokeStyle = "rgba(200,68,27,.6)"; c.beginPath(); c.moveTo(xx, y0); c.lineTo(ex, ey); c.stroke();
    }
    c.lineWidth = 3; c.strokeStyle = "#2a5d8f"; c.beginPath(); diemB.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
    c.strokeStyle = "#c8441b"; c.beginPath(); diemE.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke();
    // bộ ba vectơ ở góc trái
    const ox = 40, oy = 270;
    function mui(x1, y1, x2, y2, mau, chu) {
      c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      const g = Math.atan2(y2 - y1, x2 - x1); c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 9 * Math.cos(g - 0.4), y2 - 9 * Math.sin(g - 0.4)); c.lineTo(x2 - 9 * Math.cos(g + 0.4), y2 - 9 * Math.sin(g + 0.4)); c.fill();
      c.font = "italic 700 14px Cambria, serif"; c.fillText(chu, x2 + 5, y2 + (y2 > y1 ? 12 : -2));
    }
    mui(ox, oy, ox, oy - 34, "#c8441b", "E"); mui(ox, oy, ox - 20, oy + 13, "#2a5d8f", "B"); mui(ox, oy, ox + 38, oy, "#17283b", "v");
    // λ
    const xl = x0 + L / 2;
    c.strokeStyle = "#0b7a75"; c.fillStyle = "#0b7a75"; c.lineWidth = 1.5; c.setLineDash([4, 4]);
    c.beginPath(); c.moveTo(x0, 46); c.lineTo(x0, y0); c.moveTo(xl, 46); c.lineTo(xl, y0); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(x0, 50); c.lineTo(xl, 50); c.stroke();
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("λ = " + mu(s.lam, 3) + " m", (x0 + xl) / 2, 44);
    c.textAlign = "left"; c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText((LOAI[s.k].vi === LOAI[s.k].en ? LOAI[s.k].vi : MP.t(LOAI[s.k].vi, LOAI[s.k].en)) + ": f = " + mu(s.f, 3) + " Hz", 360, 22, 270);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(MP.t("E đỏ thẳng đứng, B xanh nằm ngang (vẽ phối cảnh)", "E red, vertical; B blue, horizontal (in perspective)"), 110, 290, 520);
    $("so-lieu").innerHTML = "<div><small>" + MP.t("Tần số f", "Frequency f") + "</small><b>" + mu(s.f, 3) + " Hz</b></div><div><small>" + MP.t("Chu kì T = 1/f", "Period T = 1/f") + "</small><b>" + mu(s.T, 3) + " s</b></div>" +
      "<div><small>λ = c/f = cT</small><b>" + mu(s.lam, 3) + " m</b></div><div><small>B₀ = E₀/c</small><b>" + mu(s.B0, 3) + " T</b></div>" +
      "<div><small>c</small><b>3,00·10⁸ m/s</b></div><div><small>" + MP.t("Pha E so với B", "Phase of E relative to B") + "</small><b>" + MP.t("cùng pha", "in phase") + "</b></div>";
    return s;
  }
  function doThi(s) {
    const d1 = [], d2 = [];
    for (let i = 0; i <= 200; i++) { const x = 2 * i / 200, a = Math.cos(pha - 2 * Math.PI * x); d1.push([x, s.E0 * a]); d2.push([x, C * s.B0 * a]); }
    const by = MP.buocDep(2.2 * s.E0, 4), yM = Math.ceil(1.1 * s.E0 / by) * by;
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: 0, xMax: 2, yMin: -yM, yMax: yM, soLeX: 1, soLeY: 0, tenX: "x / λ", tenY: "E, c·B (V/m)" }, [
      { kieu: "duong", diem: d2, mau: "#2a5d8f", day: 5 },
      { kieu: "duong", diem: d1, mau: "#c8441b", day: 2.5, net: [7, 5] }]);
    $("kq-dt").innerHTML = "<span class='vi'>Nét đứt đỏ: E; đường xanh: c·B (B nhân với c để cùng đơn vị V/m). Hai đường trùng nhau: E và B dao động cùng pha, E₀ = c·B₀ = " + MP.so(s.E0, 0) + " V/m.</span><span class='en'>Red dashed: E; blue line: c·B (B times c so that both are in V/m). The two lines coincide: E and B oscillate in phase, E₀ = c·B₀ = " + f(s.E0, 0) + " V/m.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(LOAI[z.k].vi, LOAI[z.k].en), mu(z.f, 3), mu(z.lam, 3), f(z.E0, 0), mu(z.B0, 3)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("e-ra").textContent = f(+$("e").value, 0) + " V/m"; doThi(ve(0)); }
  $("e").addEventListener("input", nhan);
  $("loai").addEventListener("change", nhan);
  $("dung").addEventListener("click", function () { dung = !dung; $("dung").innerHTML = dung ? "<span class='vi'>Chạy tiếp</span><span class='en'>Resume</span>" : "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>"; nhan(); });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; const s = ve(d); if (!dung) doThi(s); requestAnimationFrame(chay); }
  $("loai").selectedIndex = 1; nhan(); bang(); requestAnimationFrame(chay);
})();
