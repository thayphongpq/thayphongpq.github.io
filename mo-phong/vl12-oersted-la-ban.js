/* Thí nghiệm Oersted – dây dẫn căng theo hướng Bắc – Nam ngay trên la bàn (Vật lí 12, Bài 14). Tự viết cho Góc Lý - Tin.
   Dòng điện thẳng dài tạo từ trường B = 2·10⁻⁷·I/r. Dưới dây, từ trường hướng Đông hoặc Tây (quy tắc nắm tay phải).
   Kim la bàn chỉ theo tổng hợp với thành phần nằm ngang của từ trường Trái Đất Bₑ ≈ 4·10⁻⁵ T: tanθ = B/Bₑ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, BE = 4e-5, CX = 300, CY = 225, RK = 120;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), dong = false, chieu = 1, goc = 0, w = 0, truoc = performance.now();
  const I = function () { return dong ? +$("i").value : 0; }, r = function () { return +$("r").value / 100; };
  const B = function () { return 2e-7 * I() / r(); };
  // chiều dương: dòng điện từ Nam lên Bắc; dưới dây (dây ở trên la bàn) từ trường hướng về phía Tây
  const gocDich = function () { return -chieu * Math.atan2(B(), BE); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    const a = -18 * Math.sin(goc - gocDich()) - 2.2 * w; w += a * h; goc += w * h;
    ve(); requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#5a3d27"); g.addColorStop(1, "#3a2a1c");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.06)"; for (let y = 0; y < H; y += 26) c.fillRect(0, y, W, 1);
    c.fillStyle = "rgba(255,255,255,.12)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 540, 400);
    // la bàn
    MP.bong(c, .7); c.fillStyle = "#e9ecef"; c.beginPath(); c.arc(CX, CY, RK + 14, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fdfaf1"; c.beginPath(); c.arc(CX, CY, RK, 0, 7); c.fill(); c.strokeStyle = "#868e96"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "#495057"; for (let k = 0; k < 72; k++) { const q = k * Math.PI / 36, l = k % 9 === 0 ? 14 : 6; c.beginPath(); c.moveTo(CX + (RK - 2) * Math.sin(q), CY - (RK - 2) * Math.cos(q)); c.lineTo(CX + (RK - 2 - l) * Math.sin(q), CY - (RK - 2 - l) * Math.cos(q)); c.stroke(); }
    c.fillStyle = "#132a4a"; c.font = "700 16px 'Be Vietnam Pro', Arial";
    [["N", 0], ["E", 90], ["S", 180], ["W", 270]].forEach(function (d) { const q = d[1] * Math.PI / 180; c.fillText(MP.ngu() === "en" ? d[0] : { N: "B", E: "Đ", S: "N", W: "T" }[d[0]], CX + (RK - 30) * Math.sin(q), CY - (RK - 30) * Math.cos(q) + 6); });
    // kim
    c.save(); c.translate(CX, CY); c.rotate(goc);
    MP.bong(c, .5); c.fillStyle = "#c92a2a"; c.beginPath(); c.moveTo(0, -RK + 34); c.lineTo(9, 0); c.lineTo(-9, 0); c.fill();
    c.fillStyle = "#1c2b3a"; c.beginPath(); c.moveTo(0, RK - 34); c.lineTo(9, 0); c.lineTo(-9, 0); c.fill(); MP.bong(c, 0);
    c.restore(); c.fillStyle = "#adb5bd"; c.beginPath(); c.arc(CX, CY, 6, 0, 7); c.fill();
    // dây dẫn trên la bàn (Bắc – Nam), hai giá
    MP.bong(c, .6); c.globalAlpha = 0.85; c.fillStyle = "#b87333"; c.fillRect(CX - 3, 14, 6, H - 28); c.globalAlpha = 1; MP.bong(c, 0);
    c.fillStyle = "#e5a46a"; c.fillRect(CX - 1, 14, 2, H - 28);
    [18, H - 18].forEach(function (y) { MP.kimLoai(c, CX - 22, y - 10, 44, 20, true); });
    // dây nối, pin, khoá
    c.strokeStyle = "#c92a2a"; c.lineWidth = 3; c.beginPath(); c.moveTo(CX + 22, 18); c.lineTo(560, 18); c.lineTo(560, 160); c.stroke();
    c.strokeStyle = "#212529"; c.beginPath(); c.moveTo(CX + 22, H - 18); c.lineTo(560, H - 18); c.lineTo(560, 290); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .5); c.fillStyle = "#495057"; c.beginPath(); c.roundRect(520, 160, 80, 60, 6); c.fill(); MP.bong(c, 0); c.strokeStyle = "#ced4da"; c.stroke();
    c.fillStyle = "#fab005"; c.fillRect(520, 160, 80, 10); c.fillStyle = "#fff"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Nguồn", "Supply"), 560, 192); c.fillText(chu(+$("i").value, 1) + " A", 560, 210);
    c.fillStyle = "#495057"; c.fillRect(540, 270, 40, 20); c.strokeStyle = dong ? "#2f9e44" : "#c92a2a"; c.lineWidth = 4; c.beginPath(); c.moveTo(545, 268); c.lineTo(575, dong ? 268 : 245); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#f8f9fa"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Khoá K", "Switch"), 560, 305);
    // mũi tên dòng điện và từ trường
    if (dong) { c.fillStyle = "#ffd43b"; const y0 = chieu > 0 ? 110 : 340, d = chieu > 0 ? -1 : 1;
      c.beginPath(); c.moveTo(CX + 16, y0); c.lineTo(CX + 26, y0 + 18 * d); c.lineTo(CX + 36, y0); c.fill(); c.fillRect(CX + 24, y0 - (d < 0 ? 0 : 36), 4, 36);
      c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("I", CX + 40, y0 + 4); c.textAlign = "center";
      const L = Math.min(110, B() / BE * 50); c.strokeStyle = "#74c0fc"; c.fillStyle = "#74c0fc"; c.lineWidth = 3; const s = -chieu;
      c.beginPath(); c.moveTo(CX, CY + 60); c.lineTo(CX + s * L, CY + 60); c.stroke(); c.beginPath(); c.moveTo(CX + s * (L + 10), CY + 60); c.lineTo(CX + s * L, CY + 54); c.lineTo(CX + s * L, CY + 66); c.fill(); c.lineWidth = 1;
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText("B", CX + s * (L / 2), CY + 82); }
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Thí nghiệm Oersted", "Oersted's experiment"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 52, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("B = 2·10⁻⁷·I/r", 106, 76); c.fillText("tanθ = B/Bₑ", 106, 102);
  }
  function capNhat() {
    $("i-ra").textContent = chu(+$("i").value, 1) + " A"; $("r-ra").textContent = chu(+$("r").value, 1) + " cm";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Từ trường của dòng điện tại kim", "Field from the wire at the needle"), chu(B() * 1e6, 1) + " μT") + o(hai("Từ trường Trái Đất (nằm ngang)", "Earth's field (horizontal)"), "40 μT")
      + o(hai("Góc lệch của kim", "Needle turns by"), chu(Math.abs(gocDich()) * 180 / Math.PI, 0) + "°");
    let s;
    if (!dong) s = hai("Kim la bàn nằm dọc theo dây dẫn, chỉ hướng Bắc – Nam. Đóng khoá K cho dòng điện chạy qua dây.", "The compass needle lies along the wire, pointing north–south. Close switch K to send a current through the wire.");
    else s = hai("Kim lệch khỏi hướng Bắc – Nam: dòng điện sinh ra từ trường. Dưới dây, từ trường hướng về phía " + (chieu > 0 ? "Tây" : "Đông") + " theo quy tắc nắm tay phải. Đảo chiều dòng điện thì kim lệch theo chiều ngược lại.", "The needle swings away from north–south: the current makes a magnetic field. Below the wire the field points " + (chieu > 0 ? "west" : "east") + ", by the right-hand grip rule. Reverse the current and the needle swings the other way.");
    $("kq").innerHTML = s;
  }
  $("k").addEventListener("click", function () { dong = !dong; $("k").querySelector(".vi").textContent = dong ? "Ngắt khoá K" : "Đóng khoá K"; $("k").querySelector(".en").textContent = dong ? "Open switch K" : "Close switch K"; capNhat(); });
  $("dao").addEventListener("click", function () { chieu = -chieu; capNhat(); });
  ["i", "r"].forEach(function (id) { $(id).addEventListener("input", capNhat); });
  MP.khiDoiNgu(function () { capNhat(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); });
  capNhat(); requestAnimationFrame(lap);
})();
