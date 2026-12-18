/* Lực từ tác dụng lên đoạn dây dẫn mang dòng điện: F = BIL sinθ (Vật lí 12, Bài 14). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const P = 0.2; // trọng lượng khung dây (N)
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const I = +$("i").value, B = +$("b").value, L = +$("l").value, th = +$("th").value, nguoc = $("dao").checked;
    const F = B * I * L / 100 * Math.sin(th * Math.PI / 180), len = !nguoc; // dòng sang phải, B hướng vào trong: lực hướng lên
    return { I: I, B: B, L: L, th: th, F: F, len: len, doc: len ? P - F : P + F };
  }
  function muiTen(c, x1, y1, x2, y2, mau, day) {
    const g = Math.atan2(y2 - y1, x2 - x1);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = day; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(g) * 8, y2 - Math.sin(g) * 8); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 13 * Math.cos(g - .4), y2 - 13 * Math.sin(g - .4)); c.lineTo(x2 - 13 * Math.cos(g + .4), y2 - 13 * Math.sin(g + .4)); c.fill();
  }
  function ve() {
    const c = ctx, s = so(), dich = (s.len ? -1 : 1) * s.F * 260; // độ dãn lò xo thêm
    MP.nen(c, 640, 300);
    // vùng từ trường giữa hai cực (nhìn chính diện: B hướng vào trong)
    const VX = 150, VY = 150, VW = 260, VH = 120;
    c.fillStyle = "rgba(42,93,143,.08)"; c.fillRect(VX, VY, VW, VH);
    c.strokeStyle = "rgba(42,93,143,.6)"; c.lineWidth = 2;
    for (let x = VX + 20; x < VX + VW; x += 40) for (let y = VY + 20; y < VY + VH; y += 40) { c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x + 6, y + 6); c.moveTo(x + 6, y - 6); c.lineTo(x - 6, y + 6); c.stroke(); }
    c.lineWidth = 1; c.fillStyle = "#2a5d8f"; c.font = "italic 700 16px Cambria, serif"; c.textAlign = "right"; c.fillText("B", VX - 10, VY + 18);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("hướng vào trong", "into the page"), VX - 10, VY + 36, 135);
    // lực kế treo từ giá
    MP.kimLoai(c, 120, 12, 330, 10, true);
    const kx = 280, lo = 60 + dich; // chiều dài lò xo
    c.fillStyle = "#e8ecf1"; c.fillRect(kx - 16, 22, 32, 40); c.strokeStyle = "#5b6b7a"; c.strokeRect(kx - 16, 22, 32, 40);
    c.strokeStyle = "#2b3440"; c.lineWidth = 2; c.beginPath(); c.moveTo(kx, 62);
    for (let k = 1; k <= 12; k++) c.lineTo(kx + (k % 2 ? 8 : -8), 62 + lo * k / 12);
    c.lineTo(kx, 62 + lo); c.stroke(); c.lineWidth = 1;
    // khung dây
    const ky = 62 + lo, dx = s.L * 12, day = ky + 110;
    c.strokeStyle = "#b5651d"; c.lineWidth = 4; c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx - dx, ky + 20); c.lineTo(kx - dx, day); c.lineTo(kx + dx, day); c.lineTo(kx + dx, ky + 20); c.closePath(); c.stroke(); c.lineWidth = 1;
    // dòng điện trên cạnh dưới
    if (s.I > 0) muiTen(c, s.len ? kx - 30 : kx + 30, day + 14, s.len ? kx + 30 : kx - 30, day + 14, "#c8441b", 3);
    c.fillStyle = "#c8441b"; c.font = "italic 700 15px Cambria, serif"; c.textAlign = "center"; c.fillText("I", kx, day + 34);
    // lực từ
    if (s.F > 1e-4) { const d = Math.min(60, 12 + s.F * 500); muiTen(c, kx + dx + 22, day, kx + dx + 22, s.len ? day - d : day + d, "#0b7a75", 4); c.fillStyle = "#0b7a75"; c.textAlign = "left"; c.fillText("F", kx + dx + 30, s.len ? day - d / 2 : day + d / 2); }
    // mặt số lực kế
    c.fillStyle = "#17283b"; c.textAlign = "left"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Lực kế", "Spring balance") + ": " + f(s.doc, 3) + " N", 330, 48, 300);
    // hình nhỏ nhìn từ trên: góc θ giữa dây và B
    const hx = 540, hy = 210; c.fillStyle = "#fff"; c.beginPath(); c.roundRect(hx - 80, hy - 62, 160, 124, 10); c.fill(); c.strokeStyle = "#c9d3dd"; c.stroke();
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Nhìn từ trên", "Seen from above"), hx, hy - 46, 150);
    c.strokeStyle = "#b5651d"; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - 55, hy + 10); c.lineTo(hx + 55, hy + 10); c.stroke(); c.lineWidth = 1;
    const g = -s.th * Math.PI / 180; muiTen(c, hx - 30, hy + 10, hx - 30 + Math.cos(g) * 70, hy + 10 + Math.sin(g) * 70, "#2a5d8f", 2.5);
    c.strokeStyle = "#0b7a75"; c.beginPath(); c.arc(hx - 30, hy + 10, 22, g, 0); c.stroke();
    c.fillStyle = "#0b7a75"; c.font = "italic 700 14px Cambria, serif"; c.fillText("θ = " + s.th + "°", hx + 25, hy + 40);
    $("so-lieu").innerHTML = "<div><small>F = BIL sinθ</small><b>" + f(s.F * 1000, 1) + " mN</b></div><div><small>" + MP.t("Chiều lực", "Direction") + "</small><b>" + (s.F < 1e-6 ? "–" : (s.len ? MP.t("lên", "up") : MP.t("xuống", "down"))) + "</b></div><div><small>" + MP.t("Lực kế", "Balance") + "</small><b>" + f(s.doc, 3) + " N</b></div>";
  }
  function doThi() {
    const s = so(), ds = [{ kieu: "duong", diem: [[0, 0], [5, s.B * 5 * s.L / 100 * Math.sin(s.th * Math.PI / 180) * 1000]], mau: "#2a5d8f", day: 2 }];
    if (du.length) ds.push({ kieu: "diem", diem: du.map(function (z) { return [z.I, z.F * 1000]; }), mau: "#0b7a75", r: 5 });
    ds.push({ kieu: "diem", diem: [[s.I, s.F * 1000]], mau: "#c8441b", r: 6 });
    MP.doThi(ctxDt, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: 5, yMin: 0, yMax: 100, soLeX: 0, tenX: "I (A)", tenY: "F (mN)" }, ds);
    const k = s.B * s.L / 100 * Math.sin(s.th * Math.PI / 180);
    $("kq-dt").innerHTML = "<span class='vi'>Với B, L, θ cố định, F tỉ lệ thuận với I: hệ số góc = BL sinθ = " + MP.so(k * 1000, 1) + " mN/A.</span><span class='en'>With B, L and θ fixed, F is proportional to I: slope = BL sinθ = " + MP.so(k * 1000, 1).replace(",", ".") + " mN/A.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.I, 1), f(z.B, 2), f(z.L, 0), String(z.th), f(z.F * 1000, 1), f(z.I > 0 && z.F > 0 ? z.F / (z.I * z.L / 100 * Math.sin(z.th * Math.PI / 180)) : 0, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function nhan() {
    $("i-ra").textContent = f(+$("i").value, 1) + " A"; $("b-ra").textContent = f(+$("b").value, 2) + " T";
    $("l-ra").textContent = f(+$("l").value, 0) + " cm"; $("th-ra").textContent = $("th").value + "°";
    ve(); doThi();
  }
  ["i", "b", "l", "th"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("dao").addEventListener("change", nhan);
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  nhan(); bang();
})();
