/* Tổng hợp hai lực đồng quy – quy tắc hình bình hành (Vật lí 10, Bài 13; thực hành Bài 22). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), O = [250, 260], K = 22, du = [];
  let ctx = MP.ve(cv, 640, 400);
  const F1 = function () { return +$("F1").value; }, F2 = function () { return +$("F2").value; }, al = function () { return +$("al").value * Math.PI / 180; };
  function hop() {
    const a = al(), fx = F1() + F2() * Math.cos(a), fy = F2() * Math.sin(a);
    return { F: Math.hypot(fx, fy), goc: Math.atan2(fy, fx), fx: fx, fy: fy };
  }
  function muiTen(c, x, y, dx, dy, mau, nhan, day) {
    const L = Math.hypot(dx, dy); if (L < 2) return; const g = Math.atan2(dy, dx), ex = x + dx, ey = y + dy;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = day || 3; c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey); c.stroke();
    c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 12 * Math.cos(g - .4), ey - 12 * Math.sin(g - .4)); c.lineTo(ex - 12 * Math.cos(g + .4), ey - 12 * Math.sin(g + .4)); c.fill(); c.lineWidth = 1;
    c.font = "italic 700 17px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText(nhan, ex + 18 * Math.cos(g), ey + 18 * Math.sin(g) + 6);
  }
  function ve() {
    const c = ctx, a = al(), h = hop();
    MP.nen(c, 640, 400);
    // bảng thép và đinh
    c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.roundRect(30, 20, 580, 360, 14); c.fill();
    const p1 = [O[0] + F1() * K, O[1]], p2 = [O[0] + F2() * K * Math.cos(a), O[1] - F2() * K * Math.sin(a)], pF = [O[0] + h.fx * K, O[1] - h.fy * K];
    if ($("hbh").checked) {
      c.strokeStyle = "#9aa7b4"; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(pF[0], pF[1]); c.lineTo(p2[0], p2[1]); c.stroke(); c.setLineDash([]);
      muiTen(c, O[0], O[1], h.fx * K, -h.fy * K, "#0b7a75", "F", 4);
    }
    // lực cân bằng F3 (lực kế 3) ngược chiều hợp lực
    muiTen(c, O[0], O[1], -h.fx * K * 0.6, h.fy * K * 0.6, "#8a3fb0", "F₃");
    muiTen(c, O[0], O[1], F1() * K, 0, "#c8441b", "F₁"); muiTen(c, O[0], O[1], F2() * K * Math.cos(a), -F2() * K * Math.sin(a), "#2a5d8f", "F₂");
    // góc α
    c.strokeStyle = "#17283b"; c.beginPath(); c.arc(O[0], O[1], 34, -a, 0); c.stroke();
    c.fillStyle = "#17283b"; c.font = "italic 600 14px 'Cambria Math', Cambria, serif"; c.fillText("α", O[0] + 46 * Math.cos(a / 2), O[1] - 46 * Math.sin(a / 2) + 5);
    // vòng nhẫn tại O
    c.strokeStyle = "#3b434c"; c.lineWidth = 3; c.beginPath(); c.arc(O[0], O[1], 7, 0, 7); c.stroke(); c.lineWidth = 1;
    c.textAlign = "left"; c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6877";
    c.fillText(MP.t("Tỉ lệ: 1 N ứng với " + K + " px. F₃ vẽ thu nhỏ 0,6 lần.", "Scale: 1 N = " + K + " px. F₃ drawn at 0.6 size."), 44, 368);
  }
  function soLieu() {
    const h = hop();
    $("so-lieu").innerHTML = "<div><small>F</small><b>" + MP.so(h.F, 2) + " N</b></div><div><small>" + MP.t("Góc (F, F₁)", "Angle (F, F₁)") + "</small><b>" + MP.so(h.goc * 180 / Math.PI, 1) + "°</b></div>" +
      "<div><small>F₁ + F₂</small><b>" + MP.so(F1() + F2(), 2) + " N</b></div><div><small>|F₁ − F₂|</small><b>" + MP.so(Math.abs(F1() - F2()), 2) + " N</b></div>";
  }
  function nhan() {
    $("F1-ra").textContent = MP.so(F1(), 1) + " N"; $("F2-ra").textContent = MP.so(F2(), 1) + " N"; $("al-ra").textContent = $("al").value + "°";
    ve(); soLieu();
  }
  ["F1", "F2", "al"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("hbh").addEventListener("change", ve);
  $("ghi").addEventListener("click", function () {
    const h = hop(), doF3 = Math.round(MP.gauss(h.F, 0.03) * 10) / 10;
    du.push({ F1: F1(), F2: F2(), al: +$("al").value, F3: doF3, F: h.F }); bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(d.F1, 1), MP.so(d.F2, 1), d.al + "°", MP.so(d.F3, 1), MP.so(d.F, 2), MP.so(Math.abs(d.F3 - d.F) / d.F * 100, 1) + " %"].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/(\d),(\d)/g, "$1.$2") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
  }
  MP.khiDoiNgu(function () { ve(); soLieu(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ve(); });
  $("hbh").checked = true; nhan(); bang();
})();
