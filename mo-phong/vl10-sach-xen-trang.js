/* Hai cuốn sách xen kẽ từng trang – kéo không rời ra (Vật lí 10, Bài 18: lực ma sát). Tự viết cho Góc Lý - Tin.
   Hai cuốn sách nằm trên bàn, các tờ giấy của hai cuốn xếp xen kẽ nhau. Tờ thứ k (đếm từ trên) bị các tờ phía trên đè với áp lực N_k = k·m·g.
   Mỗi mặt tiếp xúc giữa hai tờ thuộc hai cuốn khác nhau có lực ma sát nghỉ tối đa μ·N_k. Cộng tất cả các mặt tiếp xúc:
   F_max = μ·m·g·(1 + 2 + … + (2n − 1)) = μ·m·g·n(2n − 1), tăng theo bình phương số tờ. Khi chỉ chồng cuốn này lên cuốn kia: F_max = μ·M·g (M là khối lượng cuốn trên). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, MS = 0.004, CX = 320, CY = 250;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now(), tach = 0, vTach = 0;
  const n = function () { return +$("n").value; }, mu = function () { return +$("mu").value; }, F = function () { return +$("f").value; }, xen = function () { return $("xen").checked; };
  const Fmax = function (nn) { nn = nn === undefined ? n() : nn; return xen() ? mu() * MS * G * nn * (2 * nn - 1) : mu() * MS * nn * G; };
  function chu(x, k) { const s = MP.so(x, k); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    if (F() > Fmax()) { vTach += (F() - Fmax() * 0.7) / (2 * MS * n()) * h * 0.02; tach += vTach * h * 60; } else { vTach = 0; tach = Math.max(0, tach - h * 400); }
    if (tach > 160) tach = 160;
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f8f1e5"); g.addColorStop(1, "#e3d3b6"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#8d6e4f"; c.fillRect(0, CY + 50, W, H - CY - 50); c.fillStyle = "#a47f5b"; c.fillRect(0, CY + 50, W, 6);
    const so = Math.min(26, Math.max(4, Math.round(n() / 10))), day = 80 / so, d = tach / 2;
    // bìa và gáy hai cuốn
    const trai = CX - 150 - d, phai = CX + 150 + d;
    c.fillStyle = "#c92a2a"; c.beginPath(); c.roundRect(trai - 30, CY - 42, 34, 92, 6); c.fill();
    c.fillStyle = "#1864ab"; c.beginPath(); c.roundRect(phai - 4, CY - 42, 34, 92, 6); c.fill();
    c.fillStyle = "#fff"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("A", trai - 13, CY + 8); c.fillText("B", phai + 13, CY + 8);
    // các tờ giấy
    if (xen()) { for (let i = 0; i < 2 * so; i++) { const y = CY - 40 + i * day * 0.5 + day * 0.25, tuA = i % 2 === 0;
      c.strokeStyle = tuA ? "#f1a8a8" : "#a5c8f0"; c.lineWidth = Math.max(1.2, day * 0.38);
      c.beginPath(); if (tuA) { c.moveTo(trai, y); c.lineTo(CX + 90 - d, y); } else { c.moveTo(phai, y); c.lineTo(CX - 90 + d, y); } c.stroke(); } }
    else { c.fillStyle = "#f8f0f0"; c.fillRect(trai, CY - 40, 240, 40); c.fillStyle = "#eef4fb"; c.fillRect(phai - 240, CY + 2, 240, 46); c.strokeStyle = "#adb5bd"; c.strokeRect(trai, CY - 40, 240, 40); c.strokeRect(phai - 240, CY + 2, 240, 46); }
    c.lineWidth = 1;
    // dây và người kéo
    const dai = Math.min(110, 20 + F() / 12);
    [[trai - 30, -1, "#c92a2a"], [phai + 30, 1, "#1864ab"]].forEach(function (q) {
      c.strokeStyle = "#5c4a3a"; c.lineWidth = 3; c.beginPath(); c.moveTo(q[0], CY + 4); c.lineTo(q[0] + q[1] * 60, CY + 4); c.stroke();
      c.strokeStyle = c.fillStyle = "#e8590c"; c.lineWidth = 4; c.beginPath(); c.moveTo(q[0] + q[1] * 64, CY - 60); c.lineTo(q[0] + q[1] * (64 + dai), CY - 60); c.stroke();
      c.beginPath(); c.moveTo(q[0] + q[1] * (76 + dai), CY - 60); c.lineTo(q[0] + q[1] * (62 + dai), CY - 68); c.lineTo(q[0] + q[1] * (62 + dai), CY - 52); c.fill(); c.lineWidth = 1;
      c.font = "700 14px 'Be Vietnam Pro', Arial"; c.fillText("F = " + chu(F(), 0) + " N", q[0] + q[1] * (64 + dai / 2), CY - 72);
    });
    // số người cần kéo
    const nguoi = Math.max(1, Math.ceil(Fmax() / 300));
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(20, 56, 330, 84, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Số tờ mỗi cuốn", "Sheets per book") + ": " + n(), 32, 80);
    c.fillText(MP.t("Lực ma sát nghỉ tối đa", "Max static friction") + ": " + chu(Fmax(), 0) + " N", 32, 104, 306);
    c.fillText(MP.t("Cần khoảng " + nguoi + " người kéo mỗi bên", "About " + nguoi + " people pulling each side"), 32, 128, 306);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Sách xen kẽ trang", "Interleaved books"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    if (tach > 20) { c.fillStyle = "#b2f2bb"; c.font = "800 20px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Hai cuốn đã rời ra!", "The books came apart!"), CX, CY + 110); }
    else if (F() > 0) { c.fillStyle = "#ffe3e3"; c.font = "800 18px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Chưa kéo rời được", "Still stuck together"), CX, CY + 110); }
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const d = []; for (let k = 10; k <= 250; k += 5) d.push([k, Fmax(k)]);
    const yM = Math.max(500, Math.ceil(Math.max(Fmax(250), F()) / 500) * 500);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: 250, yMin: 0, yMax: yM, tenX: MP.t("số tờ mỗi cuốn", "sheets per book"), tenY: "F_max (N)" },
      [{ diem: d, mau: "#1971c2", day: 2.5 }, { diem: [[0, F()], [250, F()]], mau: "#e8590c", day: 1.5, net: [6, 5] }, { diem: [[n(), Fmax()]], mau: "#c92a2a", kieu: "diem" }]);
  }
  function capNhat() {
    $("n-ra").textContent = n(); $("mu-ra").textContent = chu(mu(), 2); $("f-ra").textContent = chu(F(), 0) + " N";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Lực ma sát nghỉ tối đa", "Maximum static friction"), chu(Fmax(), 0) + " N") + o(hai("Số mặt tiếp xúc", "Surfaces in contact"), xen() ? String(2 * n() - 1) : "1") + o(hai("Khối lượng mỗi cuốn", "Mass of each book"), chu(MS * n() * 1000, 0) + " g");
    $("kq").innerHTML = !xen() ? hai("Chồng cuốn này lên cuốn kia: chỉ có một mặt tiếp xúc, áp lực bằng trọng lượng cuốn trên nên kéo ra rất dễ.", "One book on top of the other: only one contact surface, pressed by the weight of the top book, so they pull apart easily.")
      : hai("Mỗi tờ giấy bị các tờ phía trên đè xuống. Có " + (2 * n() - 1) + " mặt tiếp xúc, lực ma sát ở các mặt cộng lại thành " + chu(Fmax(), 0) + " N, tăng theo bình phương số tờ. Vì vậy chỉ vài trăm tờ giấy nhẹ đã cần nhiều người mới kéo ra được.",
        "Each sheet is pressed down by the sheets above it. There are " + (2 * n() - 1) + " contact surfaces, and their friction adds up to " + chu(Fmax(), 0) + " N, which grows with the square of the number of sheets. That is why a few hundred light sheets need several people to pull apart.");
  }
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  requestAnimationFrame(lap);
})();
