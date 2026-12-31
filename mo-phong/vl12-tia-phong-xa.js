/* Tia phóng xạ α, β, γ: khả năng đâm xuyên và độ lệch trong điện trường (Vật lí 12, Bài 23, 25). Tự viết cho Góc Lý - Tin.
   α (hạt nhân ⁴₂He, điện tích +2e) bị tờ giấy chặn; β⁻ (electron) bị tấm nhôm vài milimét chặn; γ (phôtôn năng lượng cao) chỉ bị tấm chì dày làm yếu đi.
   Trong điện trường giữa hai bản kim loại: α lệch về bản âm, β⁻ lệch mạnh về bản dương, γ không lệch. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, XN = 70, YN = 210, XC = 520, XD = 590;
  // khả năng đi qua mỗi tấm chắn (xác suất)
  const QUA = { khong: { a: 1, b: 1, g: 1 }, giay: { a: 0, b: 0.97, g: 1 }, nhom: { a: 0, b: 0.02, g: 0.97 }, chi: { a: 0, b: 0, g: 0.12 } };
  const MAU = { a: "#ff6b4a", b: "#4aa3ff", g: "#c77dff" };
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), hat = [], dem = { a: 0, b: 0, g: 0 }, tg = 0, truoc = 0, chay = true, s = 7;
  const chan = function () { return $("chan").value; }, dien = function () { return $("dien").checked; };
  const bat = function (k) { return $("k" + k).checked; };
  function ngau() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
  function chu(x, n) { const t = MP.so(x, n); return MP.ngu() === "en" ? t.replace(/,/g, ".") : t; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function phat() {
    ["a", "b", "g"].forEach(function (k) {
      if (!bat(k) || ngau() > 0.55) return;
      const goc = (ngau() - .5) * 0.08, v = k === "a" ? 170 : k === "b" ? 300 : 420;
      hat.push({ k: k, x: XN + 18, y: YN + (ngau() - .5) * 6, vx: v * Math.cos(goc), vy: v * Math.sin(goc), qua: ngau() < QUA[chan()][k], song: true, t: 0 });
    });
  }
  function buoc(h) {
    tg += h; if (Math.floor(tg / 0.05) !== Math.floor((tg - h) / 0.05)) phat();
    const xChan = 300;
    hat.forEach(function (p) {
      if (!p.song) { p.t += h; return; }
      // điện trường giữa hai bản (x từ 170 đến 270): bản trên dương, bản dưới âm, E hướng xuống
      if (dien() && p.x > 170 && p.x < 270) { const ay = p.k === "a" ? 45 : p.k === "b" ? -700 : 0; p.vy += ay * h; }
      const x0 = p.x; p.x += p.vx * h; p.y += p.vy * h;
      if (x0 < xChan && p.x >= xChan && chan() !== "khong" && Math.abs(p.y - YN) < 110 && !p.qua) { p.song = false; p.x = xChan; return; }
      if (p.x >= XC - 10 && Math.abs(p.y - YN) < 34) { dem[p.k]++; p.song = false; p.t = 0.6; return; }
      if (p.x > W || p.y < 0 || p.y > H) p.song = false, p.t = 1;
      if (p.y < 108 || p.y > 312) { if (p.x > 170 && p.x < 270) { p.song = false; p.t = .3; } }
    });
    hat = hat.filter(function (p) { return p.song || p.t < 0.6; });
  }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    if (chay) { for (let i = 0; i < 4; i++) buoc(h / 4); ve(); capNhat(); }
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#0b1324"); g.addColorStop(1, "#16243f");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // nguồn phóng xạ trong hộp chì
    c.fillStyle = "#4b5563"; c.beginPath(); c.roundRect(XN - 46, YN - 40, 64, 80, 6); c.fill();
    c.fillStyle = "#1f2937"; c.fillRect(XN - 6, YN - 8, 26, 16);
    const nl = c.createRadialGradient(XN + 4, YN, 1, XN + 4, YN, 10); nl.addColorStop(0, "#fff7a8"); nl.addColorStop(1, "rgba(255,200,40,0)"); c.fillStyle = nl; c.beginPath(); c.arc(XN + 4, YN, 10, 0, 7); c.fill();
    c.fillStyle = "#ffd23f"; c.font = "700 18px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("☢", XN - 14, YN - 50);
    c.fillStyle = "#cfd8e3"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("nguồn phóng xạ", "radioactive source"), 8, YN + 58, 130); c.textAlign = "center";
    // hai bản tụ
    const gb = c.createLinearGradient(0, 100, 0, 108); gb.addColorStop(0, "#d0d6dd"); gb.addColorStop(1, "#7d8996");
    c.globalAlpha = dien() ? 1 : .35;
    c.fillStyle = gb; c.fillRect(170, 98, 100, 10); c.fillRect(170, 312, 100, 10);
    c.font = "700 16px 'Be Vietnam Pro', Arial"; c.fillStyle = "#ff8a80"; c.fillText("+", 160, 108); c.fillStyle = "#82b1ff"; c.fillText("−", 160, 322);
    if (dien()) { c.strokeStyle = "rgba(255,220,120,.35)"; c.setLineDash([4, 6]); for (let x = 180; x < 270; x += 18) { c.beginPath(); c.moveTo(x, 110); c.lineTo(x, 310); c.stroke(); } c.setLineDash([]); c.fillStyle = "#ffe08a"; c.font = "italic 700 14px 'Cambria Math', Cambria, serif"; c.fillText("E ↓", 292, 128); }
    c.globalAlpha = 1;
    // tấm chắn
    if (chan() !== "khong") {
      const ten = { giay: ["Tờ giấy", "Paper", "#f5f0e1", 3], nhom: ["Nhôm 3 mm", "Aluminium 3 mm", "#c3ccd5", 8], chi: ["Chì 2 cm", "Lead 2 cm", "#5c6670", 18] }[chan()];
      c.fillStyle = ten[2]; c.fillRect(300, YN - 110, ten[3], 220);
      c.fillStyle = "#cfd8e3"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t(ten[0], ten[1]), 300 + ten[3] / 2, YN + 128);
    }
    // ống đếm Geiger
    c.fillStyle = "#30394a"; c.beginPath(); c.roundRect(XC - 10, YN - 34, 70, 68, 8); c.fill(); c.strokeStyle = "#90a4ae"; c.stroke();
    c.fillStyle = "#cfd8e3"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("ống đếm", "counter"), XC + 25, YN + 52);
    // hạt
    hat.forEach(function (p) {
      const a = p.song ? 1 : Math.max(0, 1 - p.t / 0.6);
      c.globalAlpha = a;
      if (p.k === "g") { c.strokeStyle = MAU.g; c.lineWidth = 2; c.beginPath(); for (let i = 0; i < 6; i++) { const xx = p.x - 18 + i * 3; c.lineTo(xx, p.y + Math.sin(xx * .9) * 3); } c.stroke(); c.lineWidth = 1; }
      else { c.fillStyle = MAU[p.k]; c.beginPath(); c.arc(p.x, p.y, p.k === "a" ? 4.5 : 2.6, 0, 7); c.fill(); }
      if (!p.song && p.x >= XC - 12) { c.fillStyle = "rgba(255,255,255,.6)"; c.beginPath(); c.arc(XC, p.y, 8 * a, 0, 7); c.fill(); }
    });
    c.globalAlpha = 1;
    // thẻ công thức
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const tt = MP.t("Ba loại tia phóng xạ", "Three kinds of radiation"), w = c.measureText(tt).width + 24;
    c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 12, w, 24, 12); c.fill(); c.strokeStyle = "#e3b04b"; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(tt, 16 + w / 2, 29);
    c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16 + w + 8, 10, 300, 28, 7); c.fill(); c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.font = "italic 15px 'Cambria Math', Cambria, serif"; c.fillStyle = "#17202b"; c.fillText("α = ⁴₂He²⁺    β⁻ = ⁰₋₁e    γ: " + MP.t("phôtôn", "photon"), 16 + w + 158, 29, 290);
    // số đếm
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [["a", "α"], ["b", "β⁻"], ["g", "γ"]].forEach(function (q, i) { c.fillStyle = MAU[q[0]]; c.fillText(q[1] + ": " + dem[q[0]], 470 + i * 56, H - 16); });
  }
  function capNhat() {
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Ống đếm ghi được α", "Counter: α"), String(dem.a)) + o(hai("Ống đếm ghi được β⁻", "Counter: β⁻"), String(dem.b)) + o(hai("Ống đếm ghi được γ", "Counter: γ"), String(dem.g));
    const ch = chan();
    $("kq").innerHTML = dien() ? hai("Trong điện trường, α (điện tích dương, nặng) lệch ít về bản âm; β⁻ (electron, rất nhẹ) lệch mạnh về bản dương; γ không mang điện nên đi thẳng.", "In the electric field, α (positive, heavy) bends a little towards the negative plate; β⁻ (electrons, very light) bends strongly towards the positive plate; γ has no charge and goes straight.")
      : ch === "giay" ? hai("Tờ giấy chặn hết tia α; β⁻ và γ vẫn đi qua.", "A sheet of paper stops all the α; β⁻ and γ still get through.")
      : ch === "nhom" ? hai("Tấm nhôm vài milimét chặn gần hết β⁻; chỉ γ đi qua.", "A few millimetres of aluminium stop almost all the β⁻; only γ gets through.")
      : ch === "chi" ? hai("Tấm chì dày chỉ làm tia γ yếu đi nhiều, không chặn hẳn. Vì vậy nguồn γ phải cất trong hộp chì dày.", "Thick lead only weakens γ a lot; it does not stop it completely. That is why γ sources are kept in thick lead boxes.")
      : hai("Không có tấm chắn: cả ba loại tia tới được ống đếm (α đi chậm nhất).", "With no absorber, all three kinds reach the counter (α is the slowest).");
  }
  ["chan", "dien", "ka", "kb", "kg"].forEach(function (id) { $(id).addEventListener("change", function () { dem = { a: 0, b: 0, g: 0 }; hat = []; capNhat(); }); });
  $("dung").addEventListener("click", function () { chay = !chay; $("dung").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Chạy tiếp"; $("dung").querySelector(".en").textContent = chay ? "Pause" : "Resume"; });
  $("xoa").addEventListener("click", function () { dem = { a: 0, b: 0, g: 0 }; capNhat(); });
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
