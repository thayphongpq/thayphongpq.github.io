/* Tổng hợp hai lực đồng quy – quy tắc hình bình hành (Vật lí 10, Bài 13; thực hành Bài 22). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), O = [320, 240], du = [];
  let ctx = MP.ve(cv, 640, 480);
  const F1 = function () { return +$("F1").value; }, F2 = function () { return +$("F2").value; }, al = function () { return +$("al").value * Math.PI / 180; };
  function hop() {
    const a = al(), fx = F1() + F2() * Math.cos(a), fy = F2() * Math.sin(a);
    return { F: Math.hypot(fx, fy), goc: Math.atan2(fy, fx), fx: fx, fy: fy };
  }
  function muiTen(c, x, y, dx, dy, mau, nhan, day) {
    const L = Math.hypot(dx, dy); if (L < 2) return; const g = Math.atan2(dy, dx), ex = x + dx, ey = y + dy, m = Math.min(14, L * .45);
    c.save(); MP.bong(c, .5); c.strokeStyle = c.fillStyle = mau; c.lineWidth = day || 3.5; c.lineCap = "round";
    c.beginPath(); c.moveTo(x, y); c.lineTo(ex - (m * .6) * Math.cos(g), ey - (m * .6) * Math.sin(g)); c.stroke();
    c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - m * Math.cos(g - .38), ey - m * Math.sin(g - .38)); c.lineTo(ex - m * Math.cos(g + .38), ey - m * Math.sin(g + .38)); c.closePath(); c.fill();
    MP.bong(c, 0); c.font = "italic 700 18px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    const tx = ex + 20 * Math.cos(g), ty = ey + 20 * Math.sin(g);
    c.fillStyle = "rgba(255,255,255,.85)"; c.beginPath(); c.arc(tx, ty, 13, 0, 7); c.fill();
    c.fillStyle = mau; c.fillText(nhan, tx, ty + 1); c.restore();
  }
  /* Lực kế gắn đế nam châm trên bảng thép, đặt theo phương của dây; số chỉ hiện trên mặt lực kế */
  function lucKe(c, g, R, F, mau, nhan) {
    c.save(); c.translate(O[0] + R * Math.cos(g), O[1] + R * Math.sin(g)); c.rotate(g);
    MP.bong(c, .6);
    c.fillStyle = "#3a3f46"; c.beginPath(); c.roundRect(58, -15, 22, 30, 4); c.fill();           // đế nam châm
    const v = c.createLinearGradient(0, -11, 0, 11); v.addColorStop(0, "#f3f6f9"); v.addColorStop(.5, "#ffffff"); v.addColorStop(1, "#cfd8e1");
    c.fillStyle = v; c.beginPath(); c.roundRect(0, -11, 60, 22, 5); c.fill(); MP.bong(c, 0);
    c.strokeStyle = mau; c.lineWidth = 2; c.stroke();
    c.strokeStyle = "#5b6877"; c.lineWidth = 1;
    for (let k = 0; k <= 10; k++) { const x = 6 + k * 4.8; c.beginPath(); c.moveTo(x, -10); c.lineTo(x, k % 5 ? -6 : -3); c.stroke(); }
    const kim = 6 + Math.min(F, 10) / 10 * 48;
    c.fillStyle = mau; c.fillRect(kim - 1.2, -11, 2.4, 13);                                       // kim chỉ
    c.strokeStyle = "#8a6d3b"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(-14, 0); c.lineTo(0, 0); c.stroke(); // móc
    c.restore();
    c.save(); const tx = O[0] + (R + 44) * Math.cos(g) - 26 * Math.sin(g), ty = O[1] + (R + 44) * Math.sin(g) + 26 * Math.cos(g);
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    const chu = nhan + " = " + MP.so(F, 1) + " N", w = c.measureText(chu).width + 14;
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(tx - w / 2, ty - 11, w, 22, 11); c.fill();
    c.strokeStyle = mau; c.lineWidth = 1.5; c.stroke(); c.fillStyle = mau; c.fillText(chu, tx, ty + 1); c.restore();
  }
  function ve() {
    const c = ctx, a = al(), h = hop(), R = 122;
    MP.nen(c, 640, 480);
    // bảng thép từ tính có vạch chia góc quanh vòng nhẫn
    const b = c.createLinearGradient(0, 20, 0, 460); b.addColorStop(0, "#e9edf1"); b.addColorStop(1, "#cdd5dd");
    MP.bong(c); c.fillStyle = b; c.beginPath(); c.roundRect(20, 14, 600, 452, 14); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#aeb9c4"; c.lineWidth = 1; c.stroke();
    c.strokeStyle = "rgba(60,80,100,.35)"; c.beginPath(); c.arc(O[0], O[1], 104, 0, 7); c.stroke();
    for (let d = 0; d < 360; d += 10) {
      const t = -d * Math.PI / 180, r1 = d % 30 ? 99 : 93;
      c.beginPath(); c.moveTo(O[0] + r1 * Math.cos(t), O[1] + r1 * Math.sin(t)); c.lineTo(O[0] + 104 * Math.cos(t), O[1] + 104 * Math.sin(t)); c.stroke();
    }
    c.fillStyle = "rgba(60,80,100,.55)"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.textBaseline = "middle";
    for (let d = 0; d < 360; d += 30) { const t = -d * Math.PI / 180; c.fillText(d + "°", O[0] + 82 * Math.cos(t), O[1] + 82 * Math.sin(t)); }
    // tỉ lệ tự chọn để mũi tên dài nhất vừa trong vòng chia độ
    const K = Math.min(24, 96 / Math.max(F1(), F2(), h.F, 0.5));
    const g1 = 0, g2 = -a, g3 = Math.atan2(h.fy, -h.fx);
    // dây từ vòng nhẫn tới lực kế
    c.strokeStyle = "#6b5a3e"; c.lineWidth = 1.6;
    [g1, g2, g3].forEach(function (g) { c.beginPath(); c.moveTo(O[0] + 7 * Math.cos(g), O[1] + 7 * Math.sin(g)); c.lineTo(O[0] + (R - 14) * Math.cos(g), O[1] + (R - 14) * Math.sin(g)); c.stroke(); });
    lucKe(c, g1, R, F1(), "#c8441b", "F₁"); lucKe(c, g2, R, F2(), "#2a5d8f", "F₂"); lucKe(c, g3, R, h.F, "#8a3fb0", "F₃");
    const p1 = [O[0] + F1() * K, O[1]], p2 = [O[0] + F2() * K * Math.cos(a), O[1] - F2() * K * Math.sin(a)], pF = [O[0] + h.fx * K, O[1] - h.fy * K];
    if ($("hbh").checked) {
      c.fillStyle = "rgba(11,122,117,.08)"; c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(p1[0], p1[1]); c.lineTo(pF[0], pF[1]); c.lineTo(p2[0], p2[1]); c.closePath(); c.fill();
      c.strokeStyle = "#7f8c99"; c.lineWidth = 1.2; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(pF[0], pF[1]); c.lineTo(p2[0], p2[1]); c.stroke(); c.setLineDash([]);
      muiTen(c, O[0], O[1], h.fx * K, -h.fy * K, "#0b7a75", "F", 4.5);
    }
    // lực cân bằng F₃: cùng độ lớn với F, ngược chiều (vẽ đúng tỉ lệ)
    muiTen(c, O[0], O[1], -h.fx * K, h.fy * K, "#8a3fb0", "F₃");
    muiTen(c, O[0], O[1], F1() * K, 0, "#c8441b", "F₁"); muiTen(c, O[0], O[1], F2() * K * Math.cos(a), -F2() * K * Math.sin(a), "#2a5d8f", "F₂");
    if (a > 0.05) {
      c.strokeStyle = "#17283b"; c.lineWidth = 1.2; c.beginPath(); c.arc(O[0], O[1], 30, -a, 0); c.stroke();
      c.fillStyle = "#17283b"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("α", O[0] + 42 * Math.cos(a / 2), O[1] - 42 * Math.sin(a / 2));
    }
    // vòng nhẫn
    c.strokeStyle = "#3b434c"; c.lineWidth = 3; c.beginPath(); c.arc(O[0], O[1], 7, 0, 7); c.stroke(); c.lineWidth = 1;
    // thước tỉ lệ: đoạn ứng với 1 N
    c.strokeStyle = c.fillStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.moveTo(40, 450); c.lineTo(40 + K, 450); c.moveTo(40, 445); c.lineTo(40, 455); c.moveTo(40 + K, 445); c.lineTo(40 + K, 455); c.stroke(); c.lineWidth = 1;
    c.textAlign = "left"; c.textBaseline = "middle"; c.font = "12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("1 N", "1 N"), 48 + K, 450);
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
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 480); ve(); });
  $("hbh").checked = true; nhan(); bang();
})();
