/* Con lắc nón – lực hướng tâm do hợp lực của lực căng và trọng lực (Vật lí 10, Bài 32). Tự viết cho Góc Lý - Tin.
   Quả cầu buộc dây dài L quay đều trên đường tròn nằm ngang với tốc độ góc ω: cosα = g/(ω²L), bán kính r = L·sinα,
   lực hướng tâm F = m·ω²·r = m·g·tanα, lực căng T = m·ω²·L. Khi ω² < g/L dây không thể nghiêng, quả cầu chỉ quay tại chỗ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.8, W = 640, H = 500, CX = 300, Y0 = 70, PX = 200, NGHIENG = 0.32, BAN = 455;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), chay = true, truoc = 0, phi = 0, vet = [];
  const dai = function () { return +$("l").value; }, n = function () { return +$("n").value; }, m = function () { return +$("m").value; };
  function chu(x, k) { const s = MP.so(x, k); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function soLieu() {
    const w = 2 * Math.PI * n(), L = dai(), c = G / (w * w * L), nghieng = c < 1, a = nghieng ? Math.acos(c) : 0;
    return { w: w, a: a, r: L * Math.sin(a), h: L * Math.cos(a), T: m() * w * w * L * (nghieng ? 1 : 0) + (nghieng ? 0 : m() * G), F: m() * G * Math.tan(a), nghieng: nghieng };
  }
  function muiTen(c, x1, y1, x2, y2, mau, net) {
    const d = Math.hypot(x2 - x1, y2 - y1); if (d < 4) return; const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 4; c.lineCap = "round"; if (net) c.setLineDash([7, 6]);
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * 10, y2 - uy * 10); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * 14 - uy * 7, y2 - uy * 14 + ux * 7); c.lineTo(x2 - ux * 14 + uy * 7, y2 - uy * 14 - ux * 7); c.closePath(); c.fill();
  }
  function the(c, x, y, chu, mau) {
    c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; const w = c.measureText(chu).width + 14;
    c.fillStyle = "rgba(15,22,30,.82)"; c.beginPath(); c.roundRect(x - w / 2, y - 11, w, 22, 6); c.fill();
    c.strokeStyle = mau; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = mau; c.textAlign = "center"; c.fillText(chu, x, y + 5);
  }
  function nen(c) {
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d7e4f3"); g.addColorStop(1, "#a9bfd8");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.roundRect(420, 24, 200, 100, 8); c.fill();
    c.fillStyle = "rgba(40,90,170,.17)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 520, 58);
    const mau = ["rgba(230,90,60,.25)", "rgba(60,150,230,.22)", "rgba(250,190,60,.25)", "rgba(80,180,120,.22)", "rgba(255,255,255,.35)"];
    c.fillStyle = "rgba(90,110,140,.22)"; c.fillRect(0, 380, W, 6);
    for (let i = 0; i < 16; i++) { c.fillStyle = mau[i % 5]; c.beginPath(); c.roundRect(10 + i * 40, 350 + (i % 3) * 5 - (i % 2) * 6, 26 + (i % 4) * 4, 30 - (i % 3) * 5 + (i % 2) * 6, 4); c.fill(); }
    const b = c.createLinearGradient(0, BAN, 0, H); b.addColorStop(0, "#56606c"); b.addColorStop(1, "#1d242c");
    c.fillStyle = b; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
  }
  function ve() {
    const c = ctx, s = soLieu(), r = s.r * PX, yP = Y0 + s.h * PX; // tâm quỹ đạo trên màn hình
    nen(c);
    // giá treo
    MP.bong(c, .6); MP.kimLoai(c, CX + 200, 40, 12, BAN - 42, false); MP.kimLoai(c, CX - 6, 42, 212, 10, true); MP.bong(c, 0);
    c.fillStyle = "#23282e"; c.beginPath(); c.roundRect(CX + 160, BAN - 6, 90, 14, 3); c.fill();
    c.fillStyle = "#4b545e"; c.beginPath(); c.roundRect(CX - 10, Y0 - 22, 20, 22, 3); c.fill();
    // trục thẳng đứng và quỹ đạo tròn (nửa sau)
    c.strokeStyle = "rgba(23,40,59,.35)"; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(CX, Y0); c.lineTo(CX, yP + 30); c.stroke(); c.setLineDash([]);
    const x = CX + r * Math.cos(phi), y = yP + r * NGHIENG * Math.sin(phi), truocMat = Math.sin(phi) > 0;
    const vongTron = function (tu, den) { c.strokeStyle = "rgba(255,255,255,.9)"; c.lineWidth = 2; c.setLineDash([8, 7]); c.beginPath(); c.ellipse(CX, yP, Math.max(r, 1), Math.max(r * NGHIENG, 1), 0, tu, den); c.stroke(); c.setLineDash([]); c.lineWidth = 1; };
    vongTron(Math.PI, 2 * Math.PI);
    // bóng của quả cầu trên bàn
    c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(CX + r * Math.cos(phi), BAN + 14 + 8 * Math.sin(phi), 12, 4, 0, 0, 7); c.fill();
    const veQua = function () {
      c.strokeStyle = "#f1f3f5"; c.lineWidth = 1.8; c.beginPath(); c.moveTo(CX, Y0); c.lineTo(x, y); c.stroke(); c.lineWidth = 1;
      const rb = (11 + m() * 14) * (1 + 0.12 * Math.sin(phi)), g = c.createRadialGradient(x - rb * .35, y - rb * .4, rb * .15, x, y, rb);
      g.addColorStop(0, "#fff4cc"); g.addColorStop(.35, "#e2b44f"); g.addColorStop(1, "#7a5418");
      MP.bong(c, .8); c.fillStyle = g; c.beginPath(); c.arc(x, y, rb, 0, 7); c.fill(); MP.bong(c, 0);
    };
    if (!truocMat) veQua();
    vongTron(0, Math.PI);
    if (truocMat) veQua();
    // bán kính và góc α
    if (s.nghieng) {
      c.strokeStyle = "rgba(23,40,59,.55)"; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(CX, yP); c.lineTo(x, y); c.stroke(); c.setLineDash([]);
      const a1 = Math.PI / 2, a2 = Math.atan2(y - Y0, x - CX); c.strokeStyle = "#132a4a"; c.lineWidth = 1.5; c.beginPath(); c.arc(CX, Y0, 40, Math.min(a1, a2), Math.max(a1, a2)); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "#132a4a"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("α", CX + (x > CX ? 14 : -14), Y0 + 58);
    }
    if ($("luc").checked) {
      const k = 46 / (m() * G), mg = m() * G * k, dX = CX - x, dY = Y0 - y, d = Math.hypot(dX, dY) || 1;
      muiTen(c, x, y, x, y + mg, "#ff4d4d"); the(c, x + 22, y + mg - 4, "mg", "#ff6b6b");
      const LT = Math.min(d - 18, s.T * k); muiTen(c, x, y, x + dX / d * LT, y + dY / d * LT, "#29d17a"); the(c, x + dX / d * LT * .6 + (x > CX ? 22 : -22), y + dY / d * LT * .6, "T", "#3ee08d");
      if (s.nghieng && r > 6) { const LF = s.F * k, ux = (CX - x), uy = (yP - y), dd = Math.hypot(ux, uy) || 1; muiTen(c, x, y, x + ux / dd * LF, y + uy / dd * LF, "#ffb020", true); the(c, x + ux / dd * LF * .5, y + uy / dd * LF * .5 - 18, "F_ht", "#ffc24d"); }
    }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Con lắc nón", "Conical pendulum"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 346, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 364);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 378, 190, 64, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText("F_ht = mg·tanα = mω²r", 111, 404, 176); c.fillText("cosα = g/(ω²L)", 111, 430);
  }
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    if (chay) { phi += soLieu().w * h; ve(); }
    requestAnimationFrame(lap);
  }
  function capNhat() {
    const s = soLieu();
    $("l-ra").textContent = chu(dai(), 2) + " m"; $("n-ra").textContent = chu(n(), 2) + " Hz"; $("m-ra").textContent = chu(m(), 2) + " kg";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML =
      o(hai("Góc lệch của dây", "String angle"), "α = " + chu(s.a * 180 / Math.PI, 1) + "°") +
      o(hai("Bán kính quỹ đạo", "Radius of the circle"), "r = " + chu(s.r * 100, 1) + " cm") +
      o(hai("Lực căng dây", "Tension"), "T = " + chu(s.T, 2) + " N") +
      o(hai("Lực hướng tâm", "Centripetal force"), "F = " + chu(s.F, 2) + " N", "mω²r = " + chu(m() * s.w * s.w * s.r, 2) + " N");
    $("kq").innerHTML = s.nghieng
      ? hai("Quay càng nhanh, dây càng nghiêng và bán kính quỹ đạo càng lớn. Chu kì quay T = 2π√(h/g) chỉ phụ thuộc độ sâu h = L·cosα = " + chu(s.h * 100, 1) + " cm, không phụ thuộc khối lượng quả cầu.", "The faster it turns, the more the string tilts and the bigger the circle. The period T = 2π√(h/g) depends only on the depth h = L·cosα = " + chu(s.h * 100, 1) + " cm, not on the mass of the ball.")
      : hai("Quay quá chậm (ω² &lt; g/L = " + chu(G / dai(), 1) + " rad²/s²): trọng lực không thể cùng lực căng tạo ra lực hướng tâm, dây vẫn thẳng đứng.", "Turning too slowly (ω² &lt; g/L = " + chu(G / dai(), 1) + " rad²/s²): the weight and tension cannot provide a centripetal force, so the string stays vertical.");
  }
  ["l", "n", "m"].forEach(function (id) { $(id).addEventListener("input", function () { capNhat(); ve(); }); });
  $("luc").addEventListener("change", ve);
  $("dung").addEventListener("click", function () { chay = !chay; $("dung").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Chạy tiếp"; $("dung").querySelector(".en").textContent = chay ? "Pause" : "Resume"; });
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
