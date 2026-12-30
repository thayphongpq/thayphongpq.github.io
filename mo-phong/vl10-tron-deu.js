/* Chuyển động tròn đều – gia tốc và lực hướng tâm (Vật lí 10, Bài 31, 32). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), O = [220, 200], PX = 300;
  let ctx = MP.ve(cv, 640, 400), ctxDt = MP.ve($("dt"), 640, 240), du = [], phi = 0, chay = true, truoc = performance.now(), vet = [];
  const r = function () { return +$("r").value; }, T = function () { return +$("T").value; }, m = function () { return +$("m").value; };
  function muiTen(c, x, y, dx, dy, mau, nhan) {
    const L = Math.hypot(dx, dy); if (L < 2) return; const g = Math.atan2(dy, dx), ex = x + dx, ey = y + dy;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3.5; c.lineCap = "round"; c.beginPath(); c.moveTo(x, y); c.lineTo(ex - 6 * Math.cos(g), ey - 6 * Math.sin(g)); c.stroke();
    c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 13 * Math.cos(g - .38), ey - 13 * Math.sin(g - .38)); c.lineTo(ex - 13 * Math.cos(g + .38), ey - 13 * Math.sin(g + .38)); c.closePath(); c.fill(); c.lineWidth = 1;
    c.font = "italic 700 17px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    const tx = ex + 14 * Math.cos(g) - 14 * Math.sin(g), ty = ey + 14 * Math.sin(g) + 14 * Math.cos(g);
    c.save(); c.fillStyle = "rgba(255,255,255,.85)"; c.beginPath(); c.arc(tx, ty, 11, 0, 7); c.fill(); c.restore(); c.fillText(nhan, tx, ty + 1); c.textBaseline = "alphabetic";
  }
  function ve() {
    const c = ctx, R = r() * PX, k = C.tron(r(), T(), m()), x = O[0] + R * Math.cos(phi), y = O[1] - R * Math.sin(phi);
    MP.nen(c, 640, 400);
    // mặt đĩa
    const g = c.createRadialGradient(O[0], O[1], 10, O[0], O[1], 175); g.addColorStop(0, "#f4f7fb"); g.addColorStop(1, "#cfd9e4");
    MP.bong(c, .6); c.fillStyle = g; c.beginPath(); c.arc(O[0], O[1], 175, 0, 7); c.fill(); MP.bong(c, 0);
    // nan đĩa quay cùng đĩa để thấy đĩa đang quay; trục ở tâm
    c.strokeStyle = "rgba(90,110,130,.18)"; c.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const t = phi + i * Math.PI / 3; c.beginPath(); c.moveTo(O[0] + 14 * Math.cos(t), O[1] - 14 * Math.sin(t)); c.lineTo(O[0] + 170 * Math.cos(t), O[1] - 170 * Math.sin(t)); c.stroke(); }
    c.lineWidth = 1; c.strokeStyle = "#9aa7b4"; c.setLineDash([5, 5]); c.beginPath(); c.arc(O[0], O[1], R, 0, 7); c.stroke(); c.setLineDash([]);
    MP.kimLoai(c, O[0] - 9, O[1] - 9, 18, 18, false);
    // vệt
    c.strokeStyle = "rgba(200,68,27,.35)"; c.lineWidth = 4; c.beginPath(); c.arc(O[0], O[1], R, -phi, -phi + Math.min(2 * Math.PI, 1.2)); c.stroke(); c.lineWidth = 1;
    // bán kính và góc quay
    c.strokeStyle = "rgba(23,40,59,.55)"; c.lineWidth = 1.2; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(O[0], O[1]); c.lineTo(x, y); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.beginPath(); c.arc(O[0], O[1], 4, 0, 7); c.fill(); c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText("O", O[0] - 13, O[1] + 22);
    c.textAlign = "center"; c.font = "italic 600 14px 'Cambria Math', Cambria, serif"; c.fillText("r", O[0] + .5 * (x - O[0]) - 16 * Math.sin(phi), O[1] + .5 * (y - O[1]) - 16 * Math.cos(phi) + 5);
    // vật
    const gv = c.createRadialGradient(x - 4, y - 4, 1, x, y, 11); gv.addColorStop(0, "#fff"); gv.addColorStop(.4, "#f07a4f"); gv.addColorStop(1, "#a3320f");
    MP.bong(c); c.fillStyle = gv; c.beginPath(); c.arc(x, y, 11, 0, 7); c.fill(); MP.bong(c, 0);
    // vectơ v (tiếp tuyến, chiều quay ngược kim đồng hồ) và a_ht (hướng tâm)
    const kv = 80, ka = 40;
    if ($("vec").checked) {
      muiTen(c, x, y, -Math.sin(phi) * Math.min(150, k.v * kv), -Math.cos(phi) * Math.min(150, k.v * kv), "#2a5d8f", "v");
      muiTen(c, x, y, -Math.cos(phi) * Math.min(150, k.aht * ka), Math.sin(phi) * Math.min(150, k.aht * ka), "#0b7a75", "a");
    }
    // chú thích bên phải: mỗi màu một dòng, tiếng Anh xuống dòng riêng
    const ngu = MP.ngu(), dong = [[MP.t("Đĩa quay đều", "Uniform rotation"), "#17283b", "600 14px"]];
    [["v: vận tốc", "v: velocity", "#2a5d8f"], ["a: gia tốc hướng tâm", "a: centripetal acceleration", "#0b7a75"]].forEach(function (d) {
      if (ngu !== "en") dong.push([d[0], d[2], "13px"]);
      if (ngu !== "vi") dong.push([ngu === "song" ? d[1].replace(/^.: /, "     ") : d[1], d[2], ngu === "song" ? "12px" : "13px"]);
    });
    c.textAlign = "left";
    dong.forEach(function (d, i) { c.fillStyle = d[1]; c.font = d[2] + " 'Be Vietnam Pro', Arial"; c.fillText(d[0], 425, 60 + i * 22 + (i ? 8 : 0)); });
  }
  function soLieu() {
    const k = C.tron(r(), T(), m());
    $("so-lieu").innerHTML = "<div><small>ω</small><b>" + MP.so(k.w, 2) + " rad/s</b></div><div><small>f</small><b>" + MP.so(1 / T(), 2) + " Hz</b></div><div><small>v</small><b>" + MP.so(k.v, 2) + " m/s</b></div>" +
      "<div><small>a<sub>ht</sub></small><b>" + MP.so(k.aht, 2) + " m/s²</b></div><div><small>F<sub>ht</sub></small><b>" + MP.so(k.fht, 3) + " N</b></div><div><small>" + MP.t("Góc quay", "Angle") + "</small><b>" + MP.so((phi * 180 / Math.PI) % 360, 0) + "°</b></div>";
  }
  // đồ thị a_ht theo r: đường a = ω²r với chu kì đang chọn, chấm là các lần đã ghi
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 240);
    const w = 2 * Math.PI / T(), yM = Math.max(2, Math.ceil(Math.max(w * w * 0.55, du.reduce(function (a, z) { return Math.max(a, z.aht); }, 0)) * 1.15));
    const ds = [{ kieu: "duong", diem: [[0, 0], [0.55, w * w * 0.55]], mau: "#0b7a75", day: 2 }];
    if (du.length) ds.push({ kieu: "diem", diem: du.map(function (z) { return [z.r, z.aht]; }), mau: "#c8441b" });
    ds.push({ kieu: "diem", diem: [[r(), w * w * r()]], mau: "#2a5d8f" });
    MP.doThi(ctxDt, { x: 60, y: 14, w: 560, h: 180 }, { xMin: 0, xMax: 0.55, yMin: 0, yMax: yM, soLeX: 1, soLeY: yM <= 4 ? 1 : 0, tenX: "r (m)", tenY: "a_ht (m/s²)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>Đường xanh: a_ht = ω²r với T = " + MP.so(T(), 1) + " s (ω = " + MP.so(w, 2) + " rad/s), đi qua gốc toạ độ. Chấm xanh dương: vật đang quay; chấm cam: các lần đã ghi.</span>" +
      "<span class='en dong'>Green line: a = ω²r for T = " + MP.so(T(), 1) + " s (ω = " + MP.so(w, 2) + " rad/s), through the origin. Blue dot: the object now; orange dots: your recorded readings.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(z.r, 2), MP.so(z.T, 1), MP.so(z.v, 2), MP.so(z.aht, 2), MP.so(z.v * z.v / z.r, 2), MP.so(z.fht, 3)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  $("ghi").addEventListener("click", function () { const k = C.tron(r(), T(), m()); du.push({ r: r(), T: T(), v: k.v, aht: k.aht, fht: k.fht }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function nhan() {
    $("r-ra").textContent = MP.so(r(), 2) + " m"; $("T-ra").textContent = MP.so(T(), 1) + " s"; $("m-ra").textContent = MP.so(m() * 1000, 0) + " g";
    ve(); soLieu(); doThi();
  }
  ["r", "T", "m"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("vec").addEventListener("change", ve);
  function vong(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    if (chay) { phi += 2 * Math.PI / T() * h; ve(); soLieu(); }
    requestAnimationFrame(vong);
  }
  $("chay").addEventListener("click", function () { chay = !chay; $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : "<span class='vi'>Quay tiếp</span><span class='en'>Resume</span>"; });
  MP.khiDoiNgu(function () { ve(); soLieu(); doThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ctxDt = MP.ve($("dt"), 640, 240); ve(); doThi(); });
  $("vec").checked = true; nhan(); requestAnimationFrame(vong);
})();
