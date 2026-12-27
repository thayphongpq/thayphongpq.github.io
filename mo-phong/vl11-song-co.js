/* Mô tả sóng; sóng ngang, sóng dọc (Vật lí 11, Bài 8, 9). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const PX = 10, X0 = 20, NX = 60, du = []; // 1 cm = 10 px, dây dài 60 cm
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, 640, 280), ctxDt = MP.ve(dt, 640, 260), t = 0, tr = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const F = function () { return +$("f").value; }, V = function () { return +$("v").value; }, A = function () { return +$("a").value; }, doc = function () { return $("kieu").selectedIndex === 1; };
  function li(x) { const v = V(), w = 2 * Math.PI * F(); if (x > v * t) return 0; return A() * Math.sin(w * (t - x / v)); }
  function ve() {
    const c = ctx, lam = V() / F(), ad = doc() ? Math.min(1, 0.8 * lam / (2 * Math.PI) / A()) : 1, D = doc();
    MP.nen(c, 640, 280);
    // nguồn dao động
    c.fillStyle = "#2b3440"; c.beginPath(); c.roundRect(4, 120, 14, 40, 4); c.fill();
    const hang = D ? [86, 110, 134, 158, 182] : [140];
    for (let i = 0; i <= NX; i += D ? 1.5 : 1) {
      const u = li(i) * ad, x = X0 + (D ? i + u : i) * PX;
      hang.forEach(function (y0, h) {
        const y = D ? y0 : y0 - u * PX * 2, mau = Math.abs(i - 30) < 0.01 ? "#c8441b" : "#2a5d8f";
        c.fillStyle = mau; c.beginPath(); c.arc(x, y, D ? 4 : 4.5, 0, 7); c.fill();
        if (!D && i < NX) { const u2 = li(i + 1), y2 = y0 - u2 * PX * 2; c.strokeStyle = "rgba(42,93,143,.35)"; c.beginPath(); c.moveTo(x, y); c.lineTo(x + PX, y2); c.stroke(); }
      });
    }
    // phần tử được đánh dấu: hướng dao động
    c.strokeStyle = "rgba(200,68,27,.6)"; c.setLineDash([4, 4]); c.beginPath();
    if (D) { c.moveTo(X0 + (30 - A() * ad) * PX, 70); c.lineTo(X0 + (30 + A() * ad) * PX, 70); } else { c.moveTo(X0 + 30 * PX, 140 - A() * 2 * PX - 8); c.lineTo(X0 + 30 * PX, 140 + A() * 2 * PX + 8); }
    c.stroke(); c.setLineDash([]);
    // mũi tên truyền sóng
    c.strokeStyle = c.fillStyle = "#0b7a75"; c.lineWidth = 3; c.beginPath(); c.moveTo(420, 30); c.lineTo(560, 30); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(572, 30); c.lineTo(558, 22); c.lineTo(558, 38); c.fill();
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(MP.t("Phương truyền sóng", "Direction of travel"), 410, 35);
    c.fillStyle = "#17283b"; c.textAlign = "left"; c.font = "600 13px 'Be Vietnam Pro', Arial";
    (D ? MP.t("Sóng dọc: phần tử dao động dọc phương truyền", "Longitudinal: particles move along the direction of travel") : MP.t("Sóng ngang: phần tử dao động vuông góc phương truyền", "Transverse: particles move at right angles to the direction of travel")).split(" / ").forEach(function (l, i, m) { c.fillText(l, 20, 272 - 16 * (m.length - 1 - i), 600); });
    // thước λ dưới hình (khi sóng đã lan đủ dài)
    if (V() * t > lam + 2 && lam < 58) {
      const x1 = X0 + 2 * PX, x2 = x1 + lam * PX, y = D ? 214 : 228;
      c.strokeStyle = c.fillStyle = "#8a3fb0"; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.moveTo(x1, y - 6); c.lineTo(x1, y + 6); c.moveTo(x2, y - 6); c.lineTo(x2, y + 6); c.stroke();
      c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("λ = " + f(lam, 1) + " cm", (x1 + x2) / 2, y - 6);
    }
    $("so-lieu").innerHTML = "<div><small>" + MP.t("Chu kì", "Period") + " T = 1/f</small><b>" + f(1 / F(), 2) + " s</b></div><div><small>" + MP.t("Bước sóng", "Wavelength") + " λ = v/f</small><b>" + f(lam, 1) + " cm</b></div>" +
      "<div><small>" + MP.t("Li độ phần tử đỏ", "Displacement of the red particle") + "</small><b>" + f(li(30), 2) + " cm</b></div>";
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const c = ctxDt, d = [];
    for (let x = 0; x <= NX; x += 0.2) d.push([x, li(x)]);
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 200 }, { xMin: 0, xMax: 60, yMin: -2.5, yMax: 2.5, soLeY: 1, tenX: "x (cm)", tenY: "u (cm)" }, [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }, { kieu: "diem", diem: [[30, li(30)]], mau: "#c8441b", r: 6 }]);
  }
  function ghi() { const lam = V() / F(); du.push({ f: F(), v: V(), l: lam }); bang(); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.f, 2), f(z.v, 0), f(z.l, 1), f(z.l * z.f, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("f-ra").textContent = f(F(), 2) + " Hz"; $("v-ra").textContent = f(V(), 0) + " cm/s"; $("a-ra").textContent = f(A(), 1) + " cm"; ve(); doThi(); }
  ["f", "v", "a"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("kieu").addEventListener("change", nhan);
  $("lai").addEventListener("click", function () { t = 0; tr = 0; nhan(); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 280); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  let truoc = 0;
  function chay(ms) { const dtm = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; if (!$("dung").checked) { t += dtm; $("kq-dt").innerHTML = "<span class='vi'>Hình dạng sóng lúc t = " + f(t, 1) + " s. Hai đỉnh sóng liên tiếp cách nhau một bước sóng λ.</span><span class='en'>Shape of the wave at t = " + MP.so(t, 1).replace(",", ".") + " s. Two neighbouring crests are one wavelength λ apart.</span>"; ve(); doThi(); } requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
