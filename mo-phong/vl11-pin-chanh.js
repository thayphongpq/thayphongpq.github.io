/* Pin quả chanh thắp sáng đèn LED – suất điện động và điện trở trong (Vật lí 11, Bài 24, 26). Tự viết cho Góc Lý - Tin.
   Mỗi quả chanh cắm một thanh kẽm (cực âm) và một miếng đồng (cực dương) là một pin: E ≈ 0,9 V, điện trở trong r ≈ 600 Ω (giá trị gần đúng).
   Ghép nối tiếp n pin: E_b = nE, r_b = nr. Ghép song song m pin: E_b = E, r_b = r/m.
   Đèn LED đỏ cần hiệu điện thế khoảng 1,8 V mới sáng: I = (E_b − 1,8)/(r_b + R_LED) khi E_b > 1,8 V. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, BAN = 360, E1 = 0.9, VF = 1.8, RL = 40;
  const DIEN_CUC = { cu: { e: 0.9, ten: ["kẽm – đồng", "zinc – copper"] }, fe: { e: 0.5, ten: ["sắt – đồng", "iron – copper"] }, cc: { e: 0, ten: ["đồng – đồng", "copper – copper"] } };
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), truoc = 0, tg = 0;
  const n = function () { return +$("n").value; }, kieu = function () { return $("kieu").value; }, r1 = function () { return +$("r").value; }, dc = function () { return DIEN_CUC[$("dc").value]; };
  function chu(x, d) { const s = MP.so(x, d); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function bo() {
    const e = dc().e, N = n();
    const Eb = kieu() === "nt" ? N * e : e, rb = kieu() === "nt" ? N * r1() : r1() / N;
    const I = $("led").checked && Eb > VF ? (Eb - VF) / (rb + RL) : 0;
    const U = $("led").checked ? (I > 0 ? Eb - I * rb : Eb) : Eb;
    return { Eb: Eb, rb: rb, I: I, U: U };
  }
  function lap(t) { const h = Math.min(0.05, (t - truoc) / 1000); truoc = t; tg += h; ve(); requestAnimationFrame(lap); }
  function chanh(c, x, y, i) {
    MP.bong(c, .7);
    const g = c.createRadialGradient(x - 12, y - 10, 4, x, y, 40); g.addColorStop(0, "#fff9a8"); g.addColorStop(.6, "#f5d90a"); g.addColorStop(1, "#c9a400");
    c.fillStyle = g; c.beginPath(); c.ellipse(x, y, 38, 28, 0, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#c9a400"; c.beginPath(); c.ellipse(x + 38, y, 5, 4, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x - 38, y, 5, 4, 0, 0, 7); c.fill();
    // điện cực
    const loai = $("dc").value;
    c.fillStyle = loai === "cc" ? "#d9480f" : loai === "fe" ? "#5c636a" : "#adb5bd"; c.fillRect(x - 18, y - 46, 6, 34);
    c.fillStyle = "#d9480f"; c.fillRect(x + 10, y - 46, 10, 34);
    c.fillStyle = "#132a4a"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText("−", x - 15, y - 50); c.fillText("+", x + 15, y - 50);
  }
  function day(c, pts, mau) { c.strokeStyle = mau; c.lineWidth = 2.5; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); c.lineWidth = 1; }
  function ve() {
    const c = ctx, b = bo(), N = n();
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 30, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 105, 70);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#8a6a45"); bb.addColorStop(1, "#5a4128");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    // các quả chanh
    const xs = [], y = BAN - 32, buoc = Math.min(96, 560 / N), x0 = 320 - buoc * (N - 1) / 2;
    for (let i = 0; i < N; i++) xs.push(x0 + i * buoc);
    // dây nối giữa các quả
    const yT = y - 46, yDay = 228;
    if (kieu() === "nt") {
      for (let i = 0; i < N - 1; i++) day(c, [[xs[i] + 15, yT], [xs[i] + 15, yT - 16 - (i % 2) * 6], [xs[i + 1] - 15, yT - 16 - (i % 2) * 6], [xs[i + 1] - 15, yT]], "#c92a2a");
      day(c, [[xs[0] - 15, yT], [xs[0] - 15, yDay], [270, yDay]], "#212529");
      day(c, [[xs[N - 1] + 15, yT], [xs[N - 1] + 15, yDay + 0], [370, yDay]], "#c92a2a");
    } else {
      day(c, [[xs[0] - 15, yT - 30], [xs[N - 1] - 15, yT - 30]], "#212529"); day(c, [[xs[0] + 15, yT - 18], [xs[N - 1] + 15, yT - 18]], "#c92a2a");
      for (let i = 0; i < N; i++) { day(c, [[xs[i] - 15, yT], [xs[i] - 15, yT - 30]], "#212529"); day(c, [[xs[i] + 15, yT], [xs[i] + 15, yT - 18]], "#c92a2a"); }
      day(c, [[xs[0] - 15, yT - 30], [xs[0] - 15, yDay], [270, yDay]], "#212529");
      day(c, [[xs[N - 1] + 15, yT - 18], [xs[N - 1] + 15, yDay], [370, yDay]], "#c92a2a");
    }
    for (let i = 0; i < N; i++) chanh(c, xs[i], y, i);
    // đèn LED
    const coLed = $("led").checked;
    if (coLed) {
      day(c, [[270, yDay], [306, yDay], [306, 192]], "#212529"); day(c, [[370, yDay], [334, yDay], [334, 192]], "#c92a2a");
      const sang = Math.min(1, b.I / 0.002);
      if (sang > 0.02) { const gl = c.createRadialGradient(320, 162, 2, 320, 162, 70 * Math.sqrt(sang)); gl.addColorStop(0, "rgba(255,60,60," + (0.75 * sang) + ")"); gl.addColorStop(1, "rgba(255,60,60,0)"); c.fillStyle = gl; c.beginPath(); c.arc(320, 162, 70 * Math.sqrt(sang), 0, 7); c.fill(); }
      c.fillStyle = sang > 0.02 ? "rgb(255," + Math.round(120 - 80 * sang) + "," + Math.round(120 - 80 * sang) + ")" : "rgba(200,60,60,.55)";
      c.beginPath(); c.moveTo(304, 190); c.lineTo(304, 162); c.arc(320, 162, 16, Math.PI, 0); c.lineTo(336, 190); c.closePath(); c.fill();
      c.strokeStyle = "rgba(255,255,255,.6)"; c.stroke(); c.fillStyle = "#adb5bd"; c.fillRect(302, 190, 36, 5);
      c.fillStyle = "#132a4a"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText("LED", 296, 168);
    } else {
      day(c, [[270, yDay], [290, yDay]], "#212529"); day(c, [[370, yDay], [350, yDay]], "#c92a2a");
    }
    // vôn kế
    MP.bong(c, .7); c.fillStyle = "#ffd43b"; c.beginPath(); c.roundRect(430, 110, 150, 96, 10); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#1b1f24"; c.beginPath(); c.roundRect(442, 122, 126, 44, 5); c.fill();
    c.fillStyle = "#7CFC9A"; c.font = "700 26px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(chu(b.U, 2), 540, 154); c.font = "700 14px 'Be Vietnam Pro', Arial"; c.fillText("V", 558, 154);
    c.fillStyle = "#1b1f24"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("U giữa hai cực bộ pin", "U across the battery"), 505, 186, 140);
    c.fillText("I = " + chu(b.I * 1000, 2) + " mA", 505, 200);
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Pin quả chanh", "Lemon battery"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 46, 200, 56, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("I = E_b / (R + r_b)", W - 116, 70, 186); c.fillText("U = E_b − I·r_b", W - 116, 94, 186);
  }
  function capNhat() {
    $("n-ra").textContent = String(n()); $("r-ra").textContent = chu(r1(), 0) + " Ω";
    const b = bo(), o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML = o(hai("Suất điện động của bộ pin", "EMF of the battery"), "E_b = " + chu(b.Eb, 2) + " V") +
      o(hai("Điện trở trong của bộ pin", "Internal resistance"), "r_b = " + chu(b.rb, 0) + " Ω") +
      o(hai("Dòng điện qua LED", "Current through the LED"), chu(b.I * 1000, 2) + " mA");
    const led = $("led").checked;
    $("kq").innerHTML = dc().e === 0
      ? hai("Hai điện cực cùng là đồng thì không có suất điện động: cần hai kim loại khác nhau cắm vào dung dịch điện phân (nước chanh) mới tạo thành pin.", "Two copper electrodes give no EMF: a cell needs two different metals in an electrolyte (the lemon juice).")
      : !led ? hai("Chưa nối đèn: vôn kế chỉ đúng suất điện động của bộ pin vì gần như không có dòng điện chạy qua.", "No LED connected: the voltmeter reads the battery's EMF, because almost no current flows.")
      : b.I > 0 ? hai("Đèn LED sáng. Khi có dòng điện, hiệu điện thế giữa hai cực U = E_b − I·r_b nhỏ hơn suất điện động vì một phần bị giảm trên điện trở trong. Điện trở trong của pin chanh rất lớn nên dòng điện chỉ cỡ miliampe.", "The LED lights. With a current flowing, the terminal voltage U = E_b − I·r_b is less than the EMF because some is lost across the internal resistance. A lemon cell's internal resistance is large, so the current is only about a milliampere.")
      : hai("Đèn chưa sáng vì suất điện động của bộ pin nhỏ hơn khoảng 1,8 V mà LED đỏ cần. Hãy ghép thêm quả chanh nối tiếp.", "The LED stays off because the battery's EMF is below the roughly 1.8 V a red LED needs. Add more lemons in series.");
  }
  ["n", "kieu", "r", "dc", "led"].forEach(function (id) { $(id).addEventListener("input", capNhat); $(id).addEventListener("change", capNhat); });
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
