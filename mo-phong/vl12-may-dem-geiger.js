/* Máy đếm Geiger – số đếm giảm theo khoảng cách tới nguồn phóng xạ γ (Vật lí 12, Bài 23, 25). Tự viết cho Góc Lý - Tin.
   Tốc độ đếm trung bình: n = A/d² + n_nền, với A = 1000 xung·cm²/s, phông nền 0,5 xung/s. Mỗi xung xuất hiện ngẫu nhiên (phân bố Poisson). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, A = 1000, NEN = 0.5, X0 = 90, KX = 8;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), dem = 0, tg = 0, chay = false, truoc = 0, nhap = 0, bang = [], tia = [];
  const d = function () { return +$("d").value; }, tD = function () { return +$("td").value; };
  const n = function () { return ($("nguon").checked ? A / (d() * d()) : 0) + NEN; };
  function chu(x, k) { const s = MP.so(x, k); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000); truoc = t;
    if (chay) {
      const k = Math.min(h, tD() - tg);
      let lam = n() * k, p = Math.exp(-lam), x = 0, s = p, u = Math.random(); while (u > s && x < 500) { x++; p *= lam / x; s += p; }
      dem += x; tg += k; if (x > 0) nhap = 0.08;
      for (let i = 0; i < Math.min(x, 6); i++) tia.push([0, (Math.random() - 0.5) * 0.4]);
      if (tg >= tD() - 1e-9) { chay = false; bang.push([d(), dem, dem / tD()]); if (bang.length > 8) bang.shift(); nut(); veDo(); }
      capNhat();
    }
    nhap = Math.max(0, nhap - h);
    tia.forEach(function (r) { r[0] += h * 3; }); tia = tia.filter(function (r) { return r[0] < 1; });
    ve(); requestAnimationFrame(lap);
  }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Đang đếm…" : "Đếm " + tD() + " s"; b.querySelector(".en").textContent = chay ? "Counting…" : "Count for " + tD() + " s"; b.disabled = chay; }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(440, 60, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 525, 102);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const y = 280;
    // thước ray
    c.fillStyle = "#f2d16b"; c.fillRect(X0 - 10, y + 40, 50 * KX + 30, 18); c.fillStyle = "#3b2a14"; c.font = "10px 'Be Vietnam Pro', Arial";
    for (let k = 0; k <= 50; k += 5) { const x = X0 + k * KX; c.fillRect(x, y + 40, 1, k % 10 === 0 ? 10 : 5); if (k % 10 === 0) c.fillText(k + " cm", x + 1, y + 56); }
    // nguồn phóng xạ trong hộp chì
    if ($("nguon").checked) { MP.bong(c, .5); c.fillStyle = "#495057"; c.beginPath(); c.roundRect(X0 - 40, y - 26, 40, 52, 4); c.fill(); MP.bong(c, 0);
      c.fillStyle = "#fab005"; c.beginPath(); c.arc(X0 - 4, y, 8, 0, 7); c.fill(); c.fillStyle = "#212529"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText("γ", X0 - 22, y + 4);
      // biểu tượng phóng xạ
      c.fillStyle = "#fab005"; c.beginPath(); c.arc(X0 - 20, y - 40, 11, 0, 7); c.fill(); c.fillStyle = "#212529";
      for (let k = 0; k < 3; k++) { const a = k * 2 * Math.PI / 3 - Math.PI / 2; c.beginPath(); c.moveTo(X0 - 20, y - 40); c.arc(X0 - 20, y - 40, 9, a - 0.5, a + 0.5); c.fill(); } c.fillStyle = "#fab005"; c.beginPath(); c.arc(X0 - 20, y - 40, 2.5, 0, 7); c.fill(); }
    // tia γ bay tới ống đếm
    const xo = X0 + d() * KX;
    c.strokeStyle = "rgba(201,42,42,.7)"; c.lineWidth = 1.5;
    tia.forEach(function (r) { const x1 = X0 + (xo - X0) * r[0], y1 = y + r[1] * 30 * r[0]; c.beginPath(); for (let k = 0; k <= 12; k++) { const xx = x1 - 20 + k * 2; const yy = y1 + 3 * Math.sin(k * 1.6); if (k) c.lineTo(xx, yy); else c.moveTo(xx, yy); } c.stroke(); });
    c.lineWidth = 1;
    // ống Geiger – Müller
    MP.kimLoai(c, xo, y - 10, 70, 20, true); c.fillStyle = "#212529"; c.fillRect(xo - 4, y - 12, 6, 24);
    c.strokeStyle = "#212529"; c.lineWidth = 2; c.beginPath(); c.moveTo(xo + 70, y); c.quadraticCurveTo(xo + 120, y - 60, 470, 230); c.stroke(); c.lineWidth = 1;
    // máy đếm
    MP.bong(c, .6); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(450, 150, 170, 80, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = nhap > 0 ? "#ff6b6b" : "#5c1f1f"; c.beginPath(); c.arc(600, 168, 6, 0, 7); c.fill();
    c.fillStyle = "#8ce99a"; c.fillRect(462, 162, 120, 34); c.fillStyle = "#132a4a"; c.font = "700 24px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(String(dem).padStart(5, "0"), 578, 188);
    c.textAlign = "center"; c.fillStyle = "#f8f9fa"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Máy đếm", "Counter") + "  " + chu(tg, 1) + " / " + tD() + " s", 535, 218, 160);
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Máy đếm Geiger", "Geiger counter"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 52, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("n − n_nền ~ 1/d²", 116, 76, 186); c.fillText("I ~ 1/d²", 116, 102);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const diem = bang.map(function (r) { return [1 / (r[0] * r[0]) * 1000, r[2]]; });
    const xM = Math.max(1, Math.ceil(Math.max.apply(null, diem.map(function (p) { return p[0]; }).concat([1])) * 1.1)), yM = Math.max(5, Math.ceil(Math.max.apply(null, diem.map(function (p) { return p[1]; }).concat([1])) * 1.1));
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: xM, yMin: 0, yMax: yM, tenX: "1000/d² (cm⁻²)", soLeX: 1, tenY: MP.t("xung/s", "counts/s") },
      [{ diem: [[0, NEN], [xM, NEN + A * xM / 1000]], mau: "#adb5bd", day: 1.5, net: [6, 4] }, { diem: diem, mau: "#c92a2a", kieu: "diem" }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Các điểm đo nằm quanh một đường thẳng: tốc độ đếm tỉ lệ với 1/d²", "The points lie close to a straight line: the count rate is proportional to 1/d²"), 70, 230, 540);
  }
  function capNhat() {
    $("d-ra").textContent = chu(d(), 0) + " cm";
    let s = "<table><thead><tr><th>d (cm)</th><th>" + hai("Số xung", "Counts") + "</th><th>" + hai("xung/s", "counts/s") + "</th></tr></thead><tbody>";
    bang.forEach(function (r) { s += "<tr><td>" + chu(r[0], 0) + "</td><td>" + r[1] + "</td><td>" + chu(r[2], 2) + "</td></tr>"; });
    $("bang").innerHTML = bang.length ? s + "</tbody></table>" : "<p>" + hai("Bấm Đếm để ghi số xung ở từng khoảng cách.", "Press Count to record the counts at each distance.") + "</p>";
    let t;
    if (!$("nguon").checked) t = hai("Không có nguồn mà máy vẫn đếm được vài xung: đó là phóng xạ nền từ đất đá, không khí và tia vũ trụ.", "With no source the counter still clicks now and then: that is background radiation from rocks, air and cosmic rays.");
    else if (bang.length >= 3) t = hai("Gấp đôi khoảng cách thì số đếm (đã trừ phông nền) giảm khoảng 4 lần. Đứng xa nguồn là cách đơn giản nhất để giảm liều chiếu.", "Doubling the distance cuts the count (after taking away the background) to about a quarter. Keeping your distance is the simplest way to cut your dose.");
    else t = hai("Đặt ống đếm ở các khoảng cách khác nhau và đếm số xung trong cùng một khoảng thời gian.", "Put the tube at different distances and count for the same time at each one.");
    $("kq").innerHTML = t;
  }
  $("d").addEventListener("input", function () { if (!chay) { dem = 0; tg = 0; } capNhat(); });
  $("td").addEventListener("change", function () { nut(); });
  $("nguon").addEventListener("change", function () { capNhat(); });
  $("chay").addEventListener("click", function () { dem = 0; tg = 0; chay = true; nut(); });
  $("lai").addEventListener("click", function () { dem = 0; tg = 0; chay = false; bang = []; nut(); capNhat(); veDo(); });
  MP.khiDoiNgu(function () { nut(); capNhat(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); veDo(); });
  nut(); capNhat(); veDo(); truoc = performance.now(); requestAnimationFrame(lap);
})();
