/* Thang độ dài từ hạt nhân nguyên tử đến vũ trụ – tiền tố SI và lũy thừa của 10 (Vật lí 10, Bài 1, 3). Tự viết cho Góc Lý - Tin.
   Kéo thanh trượt để thay đổi bề rộng khung nhìn từ 10⁻¹⁵ m đến 10²⁶ m; mỗi vật được vẽ đúng tỉ lệ với khung nhìn. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 460, CX = 320, CY = 236;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), dich = null;
  const VAT = [
    [1.7e-15, "Prôtôn", "Proton", "proton"], [1.5e-14, "Hạt nhân urani", "Uranium nucleus", "hatnhan"], [1.1e-10, "Nguyên tử hiđrô", "Hydrogen atom", "nguyentu"],
    [2e-9, "Chuỗi ADN (bề rộng)", "DNA strand (width)", "adn"], [1.2e-7, "Vi rút cúm", "Flu virus", "virut"], [8e-6, "Hồng cầu", "Red blood cell", "hongcau"],
    [1e-4, "Sợi tóc (bề dày)", "Hair (thickness)", "toc"], [5e-3, "Con kiến", "Ant", "kien"], [1.7, "Con người", "Person", "nguoi"],
    [105, "Sân bóng đá", "Football pitch", "san"], [3.1e3, "Núi Fansipan (độ cao)", "Mount Fansipan (height)", "nui"], [1.65e6, "Chiều dài Việt Nam", "Length of Vietnam", "vietnam"],
    [1.27e7, "Trái Đất", "Earth", "traidat"], [7.7e8, "Quỹ đạo Mặt Trăng", "Moon's orbit", "quydao"], [1.39e9, "Mặt Trời", "Sun", "mattroi"],
    [9e12, "Hệ Mặt Trời (quỹ đạo Sao Hải Vương)", "Solar System (Neptune's orbit)", "hemattroi"], [9.46e15, "Một năm ánh sáng", "One light year", "namas"],
    [1e21, "Dải Ngân Hà", "Milky Way", "ngandha"], [8.8e26, "Vũ trụ quan sát được", "Observable universe", "vutru"]
  ];
  const TIEN_TO = [[-15, "f", "femto"], [-12, "p", "pico"], [-9, "n", "nano"], [-6, "µ", "micro"], [-3, "m", "milli"], [0, "", ""], [3, "k", "kilo"], [6, "M", "mega"], [9, "G", "giga"], [12, "T", "tera"], [15, "P", "peta"], [18, "E", "exa"], [21, "Z", "zetta"], [24, "Y", "yotta"]];
  const mu = function () { return +$("mu").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function viet(x) { // 1,7·10⁻¹⁵ m hoặc theo tiền tố
    const e = Math.floor(Math.log10(x) + 1e-9), t = TIEN_TO.filter(function (q) { return q[0] <= e; }).pop() || TIEN_TO[0], v = x / Math.pow(10, t[0]);
    return chu(v, v < 10 ? 1 : 0) + " " + t[1] + "m";
  }
  function soMu(e) { const sup = "⁰¹²³⁴⁵⁶⁷⁸⁹"; return "10" + (e < 0 ? "⁻" : "") + String(Math.abs(e)).split("").map(function (d) { return sup[+d]; }).join(""); }
  function vong(c, x, y, r, mau, vien) { c.fillStyle = mau; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); if (vien) { c.strokeStyle = vien; c.lineWidth = Math.max(1, r * .04); c.stroke(); c.lineWidth = 1; } }
  function veVat(c, loai, R) { // R: nửa kích thước vật trên màn hình (px)
    const x = CX, y = CY;
    if (R < 0.6) return;
    if (loai === "proton") { const g = c.createRadialGradient(x - R * .3, y - R * .3, R * .1, x, y, R); g.addColorStop(0, "#ffd0c4"); g.addColorStop(1, "#b8331f"); vong(c, x, y, R, g); [[0, -.4, "#e74c3c"], [-.35, .25, "#3498db"], [.35, .25, "#2ecc71"]].forEach(function (q) { vong(c, x + q[0] * R, y + q[1] * R, R * .22, q[2]); }); }
    else if (loai === "hatnhan") { let s = 3; for (let i = 0; i < 90; i++) { s = (s * 9301 + 49297) % 233280; const a = s / 233280 * 7, rr = Math.sqrt(((s * 7) % 1000) / 1000) * R * .82; vong(c, x + Math.cos(a) * rr, y + Math.sin(a) * rr, R * .14, i % 2 ? "#e8573c" : "#7f8c9b"); } }
    else if (loai === "nguyentu") { const g = c.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, "rgba(120,200,255,.55)"); g.addColorStop(1, "rgba(120,200,255,0)"); vong(c, x, y, R, g); vong(c, x, y, Math.max(1.5, R * .02), "#ff6b4a"); c.strokeStyle = "rgba(180,230,255,.6)"; c.beginPath(); c.ellipse(x, y, R * .6, R * .25, .6, 0, 7); c.stroke(); vong(c, x + R * .5, y + R * .2, Math.max(2, R * .04), "#7fd3ff"); }
    else if (loai === "adn") { c.lineWidth = Math.max(1, R * .12); for (let k = 0; k < 2; k++) { c.strokeStyle = k ? "#5dade2" : "#f5b041"; c.beginPath(); for (let t = -3; t <= 3; t += .05) { const px = x + t * R * 1.2, py = y + Math.sin(t * 2 + k * Math.PI) * R * .8; if (t === -3) c.moveTo(px, py); else c.lineTo(px, py); } c.stroke(); } c.lineWidth = 1; }
    else if (loai === "virut") { vong(c, x, y, R * .8, "#a569bd"); for (let k = 0; k < 16; k++) { const a = k / 16 * 2 * Math.PI; c.strokeStyle = "#d2b4de"; c.lineWidth = Math.max(1, R * .06); c.beginPath(); c.moveTo(x + Math.cos(a) * R * .8, y + Math.sin(a) * R * .8); c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); c.stroke(); vong(c, x + Math.cos(a) * R, y + Math.sin(a) * R, R * .07, "#f5eef8"); } c.lineWidth = 1; }
    else if (loai === "hongcau") { const g = c.createRadialGradient(x, y, R * .2, x, y, R); g.addColorStop(0, "#922b21"); g.addColorStop(.6, "#e74c3c"); g.addColorStop(1, "#b03a2e"); c.fillStyle = g; c.beginPath(); c.ellipse(x, y, R, R * .92, 0, 0, 7); c.fill(); }
    else if (loai === "toc") { const g = c.createLinearGradient(x, y - R, x, y + R); g.addColorStop(0, "#3e2723"); g.addColorStop(.5, "#8d6e63"); g.addColorStop(1, "#3e2723"); c.fillStyle = g; c.fillRect(x - R * 4, y - R, R * 8, R * 2); }
    else if (loai === "kien") { [[-.55, .22], [0, .18], [.5, .28]].forEach(function (q) { vong(c, x + q[0] * R, y, q[1] * R, "#2b1d16"); }); c.strokeStyle = "#2b1d16"; c.lineWidth = Math.max(1, R * .04); for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(x + k * R * .1, y); c.lineTo(x + k * R * .3, y - R * .35); c.moveTo(x + k * R * .1, y); c.lineTo(x + k * R * .3, y + R * .35); c.stroke(); } c.lineWidth = 1; }
    else if (loai === "nguoi") { vong(c, x, y - R * .82, R * .12, "#f0c27b"); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(x - R * .17, y - R * .68, R * .34, R * .75, R * .08); c.fill(); c.fillRect(x - R * .15, y + R * .05, R * .12, R * .95); c.fillRect(x + R * .03, y + R * .05, R * .12, R * .95); }
    else if (loai === "san") { c.fillStyle = "#2e8b3f"; c.fillRect(x - R, y - R * .65, 2 * R, R * 1.3); c.strokeStyle = "#fff"; c.lineWidth = Math.max(1, R * .012); c.strokeRect(x - R * .95, y - R * .6, 1.9 * R, 1.2 * R); c.beginPath(); c.moveTo(x, y - R * .6); c.lineTo(x, y + R * .6); c.stroke(); c.beginPath(); c.arc(x, y, R * .17, 0, 7); c.stroke(); c.lineWidth = 1; }
    else if (loai === "nui") { const g = c.createLinearGradient(0, y - R, 0, y + R); g.addColorStop(0, "#ffffff"); g.addColorStop(.25, "#95a5a6"); g.addColorStop(1, "#2d572c"); c.fillStyle = g; c.beginPath(); c.moveTo(x - R * 1.6, y + R); c.lineTo(x - R * .2, y - R); c.lineTo(x + R * .3, y - R * .5); c.lineTo(x + R * .6, y - R * .75); c.lineTo(x + R * 1.7, y + R); c.closePath(); c.fill(); }
    else if (loai === "vietnam") { c.fillStyle = "#3fa34d"; c.beginPath(); const p = [[-.1, -1], [.25, -.9], [.15, -.6], [-.1, -.35], [.05, -.1], [.35, .2], [.35, .5], [.1, .8], [-.25, 1], [-.15, .75], [.05, .45], [-.1, .15], [-.35, -.2], [-.2, -.55], [-.35, -.85]];
      p.forEach(function (q, i) { if (i) c.lineTo(x + q[0] * R, y + q[1] * R); else c.moveTo(x + q[0] * R, y + q[1] * R); }); c.closePath(); c.fill(); vong(c, x + .25 * R, y - .1 * R, Math.max(2, R * .02), "#e74c3c"); }
    else if (loai === "traidat") { const g = c.createRadialGradient(x - R * .35, y - R * .35, R * .1, x, y, R); g.addColorStop(0, "#bfe4ff"); g.addColorStop(.5, "#2f7fc1"); g.addColorStop(1, "#0d2c52"); vong(c, x, y, R, g); c.fillStyle = "rgba(80,170,90,.75)"; c.beginPath(); c.ellipse(x + R * .2, y - R * .1, R * .3, R * .45, .5, 0, 7); c.fill(); c.beginPath(); c.ellipse(x - R * .4, y + R * .3, R * .2, R * .25, -.3, 0, 7); c.fill(); }
    else if (loai === "quydao") { c.strokeStyle = "rgba(255,255,255,.6)"; c.setLineDash([6, 6]); c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); c.setLineDash([]); vong(c, x, y, Math.max(2, R * .017), "#2f7fc1"); vong(c, x + R, y, Math.max(2, R * .005), "#ccc"); }
    else if (loai === "mattroi") { const g = c.createRadialGradient(x, y, R * .2, x, y, R * 1.15); g.addColorStop(0, "#fff7c2"); g.addColorStop(.6, "#ffb020"); g.addColorStop(.85, "#ff7a1a"); g.addColorStop(1, "rgba(255,120,20,0)"); vong(c, x, y, R * 1.15, g); }
    else if (loai === "hemattroi") { vong(c, x, y, Math.max(2.5, R * .01), "#ffd23f"); [.013, .024, .033, .05, .17, .32, .64, 1].forEach(function (k, i) { c.strokeStyle = "rgba(255,255,255," + (.25 + i * .05) + ")"; c.beginPath(); c.arc(x, y, R * k, 0, 7); c.stroke(); vong(c, x + Math.cos(i * 1.7) * R * k, y + Math.sin(i * 1.7) * R * k, Math.max(1.5, R * .006 * (i > 3 ? 2 : 1)), ["#b0a59a", "#e6c587", "#2f7fc1", "#c1440e", "#d8ca9d", "#e3d6a5", "#9fd3e6", "#4b70dd"][i]); }); }
    else if (loai === "namas") { c.strokeStyle = "#ffe066"; c.lineWidth = 3; c.beginPath(); c.moveTo(x - R, y); c.lineTo(x + R, y); c.stroke(); c.lineWidth = 1; vong(c, x - R, y, 5, "#ffd23f"); vong(c, x + R, y, 5, "#fff"); }
    else if (loai === "ngandha") { let s = 11; for (let i = 0; i < 900; i++) { s = (s * 9301 + 49297) % 233280; const t = s / 233280, arm = i % 2, a = t * 4 * Math.PI + arm * Math.PI, rr = t * R, j = (((s * 13) % 100) / 100 - .5) * R * .12;
      c.fillStyle = "rgba(" + (200 + 55 * t | 0) + "," + (200 + 30 * (1 - t) | 0) + ",255," + (.85 - t * .5) + ")"; c.fillRect(x + Math.cos(a) * rr + j, y + Math.sin(a) * rr * .55 + j * .5, 1.6, 1.6); } vong(c, x, y, Math.max(3, R * .08), "rgba(255,240,200,.9)"); }
    else if (loai === "vutru") { let s = 5; for (let i = 0; i < 700; i++) { s = (s * 9301 + 49297) % 233280; const a = s / 233280 * 7, rr = Math.sqrt(((s * 17) % 1000) / 1000) * R; c.fillStyle = "rgba(" + (150 + (i % 5) * 20) + ",160,255,.7)"; c.fillRect(x + Math.cos(a) * rr, y + Math.sin(a) * rr, 1.8, 1.8); } c.strokeStyle = "rgba(160,180,255,.35)"; c.beginPath(); c.arc(x, y, R, 0, 7); c.stroke(); }
  }
  function ve() {
    const c = ctx, e = mu(), V = Math.pow(10, e), toi = e > 6;
    const g = c.createLinearGradient(0, 0, 0, H);
    if (toi) { g.addColorStop(0, "#03050c"); g.addColorStop(1, "#0d1428"); } else if (e < -5) { g.addColorStop(0, "#0b1324"); g.addColorStop(1, "#16243f"); } else { g.addColorStop(0, "#d7e4f3"); g.addColorStop(1, "#a9bfd8"); }
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (toi) { let s = 2; c.fillStyle = "#fff"; for (let i = 0; i < 80; i++) { s = (s * 9301 + 49297) % 233280; c.globalAlpha = .3 + (s % 70) / 100; c.fillRect((s * 3) % W, (s * 7) % H, 1.2, 1.2); } c.globalAlpha = 1; }
    // vẽ các vật có kích thước trong khoảng nhìn được, lớn trước nhỏ sau
    let chinh = null, dc = Infinity;
    VAT.slice().reverse().forEach(function (v) {
      const R = v[0] / V * (W * .42), lg = Math.log10(v[0] / V);
      if (R > W * 3 || R < 0.6) return;
      c.globalAlpha = Math.max(0, Math.min(1, 1.6 - Math.max(0, lg + .6) * 1.2));
      veVat(c, v[3], R);
      c.globalAlpha = 1;
      const d = Math.abs(Math.log10(v[0] / (V * .84))); if (d < dc) { dc = d; chinh = v; }
    });
    // nhãn vật chính
    if (chinh && dc < 0.8) {
      const ten = MP.t(chinh[1], chinh[2]) + "  ≈ " + viet(chinh[0]);
      c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; const w = c.measureText(ten).width + 26;
      MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(CX - w / 2, 16, w, 28, 14); c.fill(); MP.bong(c, 0);
      c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, CX, 35);
    }
    // thước tỉ lệ
    const e0 = Math.floor(e - 0.5), dai = Math.pow(10, e0) / V * W * .84;
    c.fillStyle = toi || e < -5 ? "#fff" : "#17283b"; c.strokeStyle = c.fillStyle; c.lineWidth = 3;
    c.beginPath(); c.moveTo(24, H - 30); c.lineTo(24 + dai, H - 30); c.moveTo(24, H - 38); c.lineTo(24, H - 22); c.moveTo(24 + dai, H - 38); c.lineTo(24 + dai, H - 22); c.stroke(); c.lineWidth = 1;
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(viet(Math.pow(10, e0)) + " = " + soMu(e0) + " m", 30 + dai, H - 25);
    // thẻ bề rộng khung nhìn
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 210, H - 56, 194, 40, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.textAlign = "center"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("khung rộng ", "view ") + "≈ " + soMu(Math.round(e)) + " m", W - 113, H - 30);
  }
  function capNhat() {
    const e = Math.round(mu()), t = TIEN_TO.filter(function (q) { return q[0] <= e; }).pop() || TIEN_TO[0];
    $("mu-ra").textContent = soMu(e) + " m";
    $("so-lieu").innerHTML = "<div><small>" + hai("Tiền tố gần nhất", "Nearest prefix") + "</small><b>" + (t[2] ? t[2] + " (" + t[1] + ") = " + soMu(t[0]) : hai("mét", "metre")) + "</b></div>" +
      "<div><small>" + hai("Lớn hơn 1 m", "Times bigger than 1 m") + "</small><b>" + (e === 0 ? hai("bằng 1 m", "equal to 1 m") : e > 0 ? soMu(e) + hai(" lần", " times") : hai("nhỏ hơn ", "smaller by ") + soMu(-e) + hai(" lần", " times")) + "</b></div>";
    $("bang").innerHTML = TIEN_TO.filter(function (q) { return q[0]; }).map(function (q) { const d = q[0] === t[0], o = function (x) { return "<td>" + (d ? "<b>▶ " + x + "</b>" : x) + "</td>"; }; return "<tr>" + o(q[2]) + o(q[1] + "m") + o(soMu(q[0]) + " m") + "</tr>"; }).join("");
  }
  function chay(den) { // trượt mượt tới một số mũ
    cancelAnimationFrame(dich); const tu = mu(), t0 = performance.now();
    const b = function (t) { const k = Math.min(1, (t - t0) / 900), s = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; $("mu").value = tu + (den - tu) * s; capNhat(); ve(); if (k < 1) dich = requestAnimationFrame(b); };
    dich = requestAnimationFrame(b);
  }
  $("mu").addEventListener("input", function () { cancelAnimationFrame(dich); capNhat(); ve(); });
  $("nho").addEventListener("click", function () { chay(Math.max(-15, mu() - 1)); });
  $("lon").addEventListener("click", function () { chay(Math.min(27, mu() + 1)); });
  $("di").addEventListener("change", function () { if (this.value) chay(Math.log10(+this.value / .84)); });
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  capNhat(); ve();
})();
