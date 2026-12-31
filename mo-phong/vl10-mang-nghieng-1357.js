/* Viên bi lăn trên máng nghiêng, chụp ảnh hoạt nghiệm – chuyển động thẳng nhanh dần đều, quãng đường trong các khoảng thời gian bằng nhau tỉ lệ 1 : 3 : 5 : 7 (Vật lí 10, Bài 8, 9). Tự viết cho Góc Lý - Tin.
   Bi trượt không ma sát: a = g·sinα; bi lăn không trượt: a = (5/7)·g·sinα. Thả không vận tốc đầu: s = ½at². */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, L = 2.0, K = 260, X0 = 60, Y0 = 70, RB = 10;
  const MAU = ["#e8590c", "#f08c00", "#2f9e44", "#1c7ed6", "#7048e8", "#c2255c", "#0ca678", "#5c940d"];
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), tg = 0, chay = false, xong = false, truoc = 0, anh = [];
  const goc = function () { return +$("goc").value * Math.PI / 180; }, dT = function () { return +$("dt").value; };
  const a = function () { return ($("lan").checked ? 5 / 7 : 1) * G * Math.sin(goc()); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { tg = 0; chay = false; xong = false; anh = [0]; nut(); capNhat(); ve(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả viên bi"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Release the ball"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    tg += h;
    while (anh.length * dT() <= tg && 0.5 * a() * Math.pow(anh.length * dT(), 2) <= L) anh.push(0.5 * a() * Math.pow(anh.length * dT(), 2));
    if (0.5 * a() * tg * tg >= L) { tg = Math.sqrt(2 * L / a()); chay = false; xong = true; nut(); }
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function viTri(s) { const al = goc(), ux = Math.cos(al), uy = Math.sin(al); return [X0 + s * K * ux + RB * uy, Y0 + s * K * uy - RB * ux]; }
  function ve() {
    const c = ctx, al = goc(), ux = Math.cos(al), uy = Math.sin(al);
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(470, 250, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 545, 290);
    // máng nghiêng
    const xE = X0 + L * K * ux, yE = Y0 + L * K * uy;
    c.fillStyle = "#7a5430"; c.beginPath(); c.moveTo(X0, Y0); c.lineTo(xE, yE); c.lineTo(xE, yE + 16); c.lineTo(X0, Y0 + 16); c.closePath(); c.fill();
    c.fillStyle = "#c89a63"; c.beginPath(); c.moveTo(X0, Y0 - 4); c.lineTo(xE, yE - 4); c.lineTo(xE, yE + 2); c.lineTo(X0, Y0 + 2); c.closePath(); c.fill();
    MP.kimLoai(c, X0 - 6, Y0 + 10, 10, H - Y0 - 10, false);
    c.fillStyle = "#1f2733"; c.fillRect(0, H - 10, W, 10);
    // vạch thước trên máng
    c.fillStyle = "#3b2a14"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let d = 0; d <= L + 1e-9; d += 0.1) { const x = X0 + d * K * ux, y = Y0 + d * K * uy; c.save(); c.translate(x, y); c.rotate(al); c.fillRect(0, 2, 1, Math.round(d * 10) % 5 === 0 ? 10 : 5); if (Math.round(d * 10) % 5 === 0) c.fillText(chu(d * 100, 0), 0, 24); c.restore(); }
    // ảnh hoạt nghiệm
    anh.forEach(function (s, i) {
      const p = viTri(s); c.globalAlpha = 0.45; c.fillStyle = MAU[i % MAU.length]; c.beginPath(); c.arc(p[0], p[1], RB, 0, 7); c.fill(); c.globalAlpha = 1;
      if (i > 0) { const q = viTri(anh[i - 1]); c.strokeStyle = MAU[(i - 1) % MAU.length]; c.lineWidth = 3; c.beginPath(); c.moveTo(q[0] + 14 * uy, q[1] - 14 * ux); c.lineTo(p[0] + 14 * uy, p[1] - 14 * ux); c.stroke(); c.lineWidth = 1;
        c.fillStyle = MAU[(i - 1) % MAU.length]; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText("s" + i, (p[0] + q[0]) / 2 + 26 * uy, (p[1] + q[1]) / 2 - 26 * ux); }
    });
    // viên bi
    const p = viTri(Math.min(L, 0.5 * a() * tg * tg));
    MP.bong(c, .6); const gb = c.createRadialGradient(p[0] - 3, p[1] - 3, 1, p[0], p[1], RB); gb.addColorStop(0, "#fff"); gb.addColorStop(.4, "#d9dee4"); gb.addColorStop(1, "#5d6976"); c.fillStyle = gb; c.beginPath(); c.arc(p[0], p[1], RB, 0, 7); c.fill(); MP.bong(c, 0);
    // góc nghiêng
    c.strokeStyle = "#132a4a"; c.beginPath(); c.moveTo(xE - 70, yE + 16); c.lineTo(xE + 10, yE + 16); c.stroke();
    c.beginPath(); c.arc(xE, yE + 16, 50, Math.PI, Math.PI + al); c.stroke();
    c.fillStyle = "#132a4a"; c.font = "italic 15px 'Cambria Math', Cambria, serif"; c.textAlign = "right"; c.fillText("α", xE - 54, yE + 10);
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Ảnh hoạt nghiệm", "Strobe photo"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 46, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("s = ½·a·t²", W - 116, 70); c.fillText("s₁ : s₂ : s₃ … = 1 : 3 : 5 …", W - 116, 96, 186);
  }
  function capNhat() {
    $("goc-ra").textContent = chu(+$("goc").value, 0) + "°";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Gia tốc", "Acceleration"), chu(a(), 2) + " m/s²") + o(hai("Thời gian", "Time"), chu(tg, 2) + " s");
    let bang = "<table><thead><tr><th>" + hai("Khoảng", "Interval") + "</th><th>s (cm)</th><th>s : s₁</th></tr></thead><tbody>";
    for (let i = 1; i < anh.length; i++) { const si = anh[i] - anh[i - 1], s1 = anh[1]; bang += "<tr><td>s" + i + "</td><td>" + chu(si * 100, 1) + "</td><td>" + chu(si / s1, 2) + "</td></tr>"; }
    bang += "</tbody></table>";
    $("bang").innerHTML = anh.length > 1 ? bang : "<p>" + hai("Thả viên bi để ghi các quãng đường.", "Release the ball to record the distances.") + "</p>";
  }
  $("kq").innerHTML = hai("Cứ sau mỗi khoảng thời gian Δt bằng nhau, máy ảnh chụp một lần. Quãng đường bi đi được trong các khoảng liên tiếp tăng theo tỉ lệ các số lẻ 1 : 3 : 5 : 7…, đúng như Galilei đã đo, vì s = ½at² nên tổng quãng đường sau 1, 2, 3, 4 khoảng tỉ lệ 1 : 4 : 9 : 16.", "The camera takes a picture after every equal interval Δt. The distances covered in successive intervals grow as the odd numbers 1 : 3 : 5 : 7…, just as Galileo measured, because s = ½at², so the total distances after 1, 2, 3, 4 intervals are in the ratio 1 : 4 : 9 : 16.");
  ["goc", "dt", "lan"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (xong) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
