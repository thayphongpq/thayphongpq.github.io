/* Thực hành tính sai số – đo thời gian rơi giữa hai cổng quang (Vật lí 10, Bài 3). */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, S0 = 0.05, R = 0.012, PX = 300, X = 200, Y0 = 46, CHAM = 4;
  const cv = $("cv"), du = []; let ctx = MP.ve(cv, 640, 340), chay = null;
  const h = function () { return +$("h").value; }, dc = function () { return $("dung-cu").value; };
  const tLyThuyet = function (hh) { const vA = Math.sqrt(2 * G * S0); return (-vA + Math.sqrt(vA * vA + 2 * G * hh)) / G; };
  function yCua(s) { return Y0 + 16 + s * PX; }
  function ve(sBi, sang) {
    const c = ctx; MP.nen(c, 640, 340, 326);
    // giá đỡ, nam châm điện
    MP.bong(c); c.fillStyle = "#3a4f66"; c.fillRect(X - 70, 30, 10, 296); c.fillRect(X - 110, 316, 90, 10); MP.bong(c, 0);
    MP.kimLoai(c, X - 60, 30, 90, 8, true);
    c.fillStyle = "#7a3b1f"; c.beginPath(); c.roundRect(X - 14, 36, 28, 14, 3); c.fill();
    c.fillStyle = "#17283b"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Nam châm điện", "Electromagnet"), X + 20, 47);
    // hai cổng quang
    [[S0, "A"], [S0 + h(), "B"]].forEach(function (g, i) {
      const y = yCua(g[0]), sg = sang === i;
      MP.bong(c, .7); c.fillStyle = "#22364d"; c.beginPath(); c.roundRect(X - 64, y - 9, 30, 18, 3); c.fill(); c.beginPath(); c.roundRect(X + 34, y - 9, 30, 18, 3); c.fill(); MP.bong(c, 0);
      c.strokeStyle = sg ? "#ffbf2e" : "rgba(235,60,40,.85)"; c.lineWidth = sg ? 2.5 : 1.5; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(X - 34, y); c.lineTo(X + 34, y); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
      c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Cổng " + g[1], "Gate " + g[1]), X + 72, y + 5);
    });
    // thước đo AB
    const yA = yCua(S0), yB = yCua(S0 + h()); c.strokeStyle = "#8a3fb0"; c.beginPath(); c.moveTo(X + 150, yA); c.lineTo(X + 150, yB); c.moveTo(X + 144, yA); c.lineTo(X + 156, yA); c.moveTo(X + 144, yB); c.lineTo(X + 156, yB); c.stroke();
    c.fillStyle = "#8a3fb0"; c.font = "italic 600 14px 'Cambria Math', Cambria, serif"; c.fillText("AB = " + MP.so(h(), 2) + " m", X + 160, (yA + yB) / 2 + 5);
    // viên bi
    const cy = Y0 + 16 + (sBi == null ? 0 : sBi) * PX + 4, r = R * PX * 0.9;
    const gr = c.createRadialGradient(X - r / 3, cy - r / 3, 1, X, cy, r); gr.addColorStop(0, "#fff"); gr.addColorStop(.35, "#c9d2db"); gr.addColorStop(1, "#4d5865");
    MP.bong(c, .8); c.fillStyle = gr; c.beginPath(); c.arc(X, cy, r, 0, 7); c.fill(); MP.bong(c, 0);
    // dụng cụ đang dùng: tiếng Việt và tiếng Anh mỗi thứ một dòng để không tràn khung trên điện thoại
    const so = dc() === "so", ngu = MP.ngu(), dong = [];
    if (ngu !== "en") dong.push([so ? "Đồng hồ hiện số" : "Đồng hồ bấm tay", "600 14px", "#17283b"], ["Độ chia nhỏ nhất: " + (so ? "0,001 s" : "0,01 s"), "12px", "#4a5866"]);
    if (ngu !== "vi") dong.push([so ? "Digital timer" : "Hand stopwatch", "600 14px", "#2a5d8f"], ["Smallest division: " + (so ? "0.001 s" : "0.01 s"), "12px", "#2a5d8f"]);
    c.textAlign = "left"; dong.forEach(function (d, i) { c.font = d[1] + " 'Be Vietnam Pro', Arial"; c.fillStyle = d[2]; c.fillText(d[0], 360, 326 - (dong.length - 1 - i) * 19); });
  }
  function nhan() { $("h-ra").textContent = MP.so(h(), 2) + " m"; if (!chay) ve(null); }
  $("h").addEventListener("input", nhan); $("dung-cu").addEventListener("change", function () { if (!chay) ve(null); });
  function tha() {
    if (chay) return;
    const tt = tLyThuyet(h()), so = dc() === "so";
    const tDo = so ? Math.max(0.001, Math.round(MP.gauss(tt, 0.0006) * 1000) / 1000) : Math.max(0.01, Math.round(MP.gauss(tt + 0.02, 0.07) * 100) / 100);
    chay = { dc: dc(), h: h(), tDo: tDo, tt: tt, bd: performance.now() }; $("tha").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, t = (now - d.bd) / 1000 / CHAM, s = G * t * t / 2, tA = Math.sqrt(2 * S0 / G), tB = tA + d.tt, n = d.dc === "so" ? 3 : 2;
    ve(Math.min(s, S0 + d.h + 0.08), t < tA ? null : t < tB ? 0 : 1);
    $("dongho").textContent = MP.so(t < tA ? 0 : t < tB ? t - tA : d.tDo, n) + " s";
    if (s < S0 + d.h + 0.08) { requestAnimationFrame(khung); return; }
    du.push(d); chay = null; $("tha").disabled = false; ve(null); bang();
  }
  function nhom(d) { return du.filter(function (e) { return e.dc === d.dc && e.h === d.h; }); }
  function bang() {
    const b = $("bang"), en = MP.ngu() === "en"; b.textContent = "";
    du.forEach(function (d, i) {
      const n = d.dc === "so" ? 3 : 2, g = nhom(d), tb = g.reduce(function (s, e) { return s + e.tDo; }, 0) / g.length;
      const tr = document.createElement("tr");
      [String(i + 1), d.dc === "so" ? MP.t("hiện số", "digital") : MP.t("bấm tay", "hand"), MP.so(d.h, 2), MP.so(d.tDo, n), g.length > 1 ? MP.so(Math.abs(d.tDo - tb), n + 1) : "–"].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = en ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const kq = $("kq"), cuoi = du[du.length - 1]; kq.textContent = "";
    if (!cuoi) return;
    const g = nhom(cuoi), n = cuoi.dc === "so" ? 3 : 2, chia = cuoi.dc === "so" ? 0.001 : 0.01;
    if (g.length < 3) { kq.textContent = MP.t("Đo thêm " + (3 - g.length) + " lần nữa (cùng dụng cụ, cùng AB) để tính sai số.", "Measure " + (3 - g.length) + " more time(s) with the same timer and AB to work out the error."); return; }
    const ss = C.saiSo(g.map(function (e) { return e.tDo; }), chia), f = function (x, k) { return MP.so(x, k).replace(/,/g, "."); };
    const vi = "n = " + g.length + ": t̄ = " + MP.so(ss.tb, n + 1) + " s; Δt̄ = " + MP.so(ss.nn, n + 1) + " s; Δt<sub>dc</sub> = " + MP.so(chia, n) + " s; Δt = " + MP.so(ss.d, n + 1) + " s.<br><b>t = " + MP.so(ss.tb, n) + " ± " + MP.so(Math.ceil(ss.d / chia) * chia, n) + " s; δt ≈ " + MP.so(ss.tiDoi, 1) + " %</b>. Giá trị lí thuyết để so sánh: " + MP.so(cuoi.tt, 3) + " s.";
    const en2 = "n = " + g.length + ": t̄ = " + f(ss.tb, n + 1) + " s; Δt̄ = " + f(ss.nn, n + 1) + " s; Δt<sub>inst</sub> = " + f(chia, n) + " s; Δt = " + f(ss.d, n + 1) + " s.<br><b>t = " + f(ss.tb, n) + " ± " + f(Math.ceil(ss.d / chia) * chia, n) + " s; δt ≈ " + f(ss.tiDoi, 1) + " %</b>. Theoretical value for comparison: " + f(cuoi.tt, 3) + " s.";
    const ngu = MP.ngu();
    kq.innerHTML = ngu === "vi" ? vi : ngu === "en" ? en2 : vi + "<br><span class='en dong'>" + en2 + "</span>";
  }
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(null); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 340); ve(null); });
  nhan();
})();
