/* Va chạm trên đệm khí – bảo toàn động lượng (Vật lí 10, Bài 29, 30). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const PX = 500, X0 = 60, YM = 180, H = 340, RONG = 0.10, D = 0.020, CONG = [0.30, 0.85], cv = $("cv"), du = [];
  let ctx = MP.ve(cv, 640, H), chay = null, soDo = [[], []];
  const m1 = function () { return +$("m1").value; }, m2 = function () { return +$("m2").value; }, v1 = function () { return +$("v1").value; };
  const e = function () { return $("kieu").value === "dh" ? 1 : 0; };
  // Xe trượt đệm khí: thân hình thang ôm lấy máng, tấm chắn sáng rộng d = 2 cm trên nóc, gia trọng 50 g xếp hai bên.
  function xe(c, x, m, mau, nhan, ben) {
    const cx = X0 + x * PX, w = RONG * PX, l = cx - w / 2, h = 22, top = YM - h;
    MP.bong(c); const g = c.createLinearGradient(0, top, 0, YM); g.addColorStop(0, mau[0]); g.addColorStop(1, mau[1]);
    c.fillStyle = g; c.beginPath(); c.moveTo(l + 4, top); c.lineTo(l + w - 4, top); c.lineTo(l + w, YM + 4); c.lineTo(l, YM + 4); c.closePath(); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(l + 5, top + 2, w - 10, 3);
    // gia trọng: thân xe 100 g, mỗi miếng 50 g, chia đều hai bên tấm chắn
    const n = Math.round((m - 0.1) / 0.05), trai = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) {
      const ben2 = i < trai ? -1 : 1, k = i < trai ? i : i - trai, gx = cx + ben2 * 13 - 7;
      const gg = c.createLinearGradient(gx, 0, gx + 14, 0); gg.addColorStop(0, "#8a939c"); gg.addColorStop(.5, "#e3e8ec"); gg.addColorStop(1, "#7a838c");
      c.fillStyle = gg; c.fillRect(gx, top - 5 - k * 5, 14, 4.5);
    }
    // tấm chắn sáng
    c.fillStyle = "#1b2a3a"; c.fillRect(cx - 1, top - 34, 2, 34);
    c.fillStyle = "rgba(27,42,58,.88)"; c.fillRect(cx - D * PX / 2, top - 46, D * PX, 16);
    c.fillStyle = "#fff"; c.font = "700 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(nhan + " · " + MP.so(m * 1000, 0) + " g", cx, YM - 5);
    // đầu va chạm: lò xo lá (đàn hồi) hoặc băng dính gai (mềm)
    const bx = ben > 0 ? l + w : l;
    if (e()) { c.strokeStyle = "#6b7682"; c.lineWidth = 2; c.beginPath(); c.arc(bx + ben * 2, YM - h / 2, 8, -Math.PI / 2, Math.PI / 2, ben < 0); c.stroke(); c.lineWidth = 1; }
    else { c.fillStyle = "#3b434c"; c.fillRect(ben > 0 ? bx : bx - 4, YM - h / 2 - 9, 4, 18); for (let k = 0; k < 4; k++) { c.fillStyle = "#6d7680"; c.fillRect(ben > 0 ? bx + 4 : bx - 6, YM - h / 2 - 8 + k * 5, 2, 2); } }
  }
  function lcd(c, x, y, w, ten, giaTri) {
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(x, y, w, 30, 4); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 15px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(giaTri, x + w - 8, y + 21);
    c.fillStyle = "#cfd8e2"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten, x + w / 2, y - 4);
  }
  function ve(x1, x2) {
    const c = ctx, yBan = 312; MP.nen(c, 640, H, yBan);
    // bơm khí và ống dẫn
    c.fillStyle = "#3f5d7a"; c.beginPath(); c.roundRect(6, yBan - 40, 34, 40, 5); c.fill();
    c.fillStyle = "#cfd8e2"; c.font = "600 9px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.ngu() === "en" ? "Blower" : "Bơm", 23, yBan - 24);
    c.strokeStyle = "#2b3a48"; c.lineWidth = 7; c.lineCap = "round"; c.beginPath(); c.moveTo(23, yBan - 40); c.bezierCurveTo(23, YM - 20, X0 - 34, YM - 10, X0 - 26, YM + 8); c.stroke(); c.lineWidth = 1; c.lineCap = "butt";
    // chân máng, máng đệm khí, lỗ thổi khí, hai đầu bịt
    c.fillStyle = "#5b6877"; c.fillRect(X0 - 4, YM + 16, 10, yBan - YM - 16); c.fillRect(X0 + 494, YM + 16, 10, yBan - YM - 16);
    c.fillStyle = "#4c5865"; c.fillRect(X0 - 16, yBan - 6, 34, 6); c.fillRect(X0 + 482, yBan - 6, 34, 6);
    MP.kimLoai(c, X0 - 20, YM + 4, 540, 14, true);
    c.fillStyle = "#6c7884"; for (let i = 0; i < 52; i++) c.fillRect(X0 - 12 + i * 10.4, YM + 7, 2.5, 2.5);
    c.fillStyle = "#2f3d4b"; c.fillRect(X0 - 26, YM - 2, 8, 22); c.fillRect(X0 + 518, YM - 2, 8, 22);
    // thước chia mét dọc máng
    c.fillStyle = "#f4f0e2"; c.fillRect(X0 - 6, YM + 20, 512, 16); c.strokeStyle = "#b9ad86"; c.strokeRect(X0 - 6 + .5, YM + 20.5, 512, 16);
    c.fillStyle = "#17283b"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 100; i++) { const gx = X0 + i * 0.01 * PX; c.fillRect(gx, YM + 21, 1, i % 10 ? (i % 5 ? 3 : 5) : 7); if (i % 10 === 0) c.fillText(MP.so(i / 100, 1), gx, YM + 34); }
    // đồng hồ đo thời gian hiện số
    const ox = 190, oy = 246, ow = 260;
    MP.bong(c); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(ox, oy, ow, 62, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#e7eef5"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.ngu() === "en" ? "Digital timer – blocking time Δt (s)" : "Đồng hồ đo thời gian – thời gian chắn Δt (s)", ox + ow / 2, oy + 13);
    for (let g = 0; g < 2; g++) {
      const ds = soDo[g], gt = ds.length ? ds.map(function (t) { return MP.so(t, 3); }).join("  ") : "0,000";
      lcd(c, ox + 10 + g * 125, oy + 28, 115, MP.t("Cổng " + (g + 1), "Gate " + (g + 1)), MP.ngu() === "en" ? gt.replace(/,/g, ".") : gt);
    }
    // hai cổng quang điện: giá kẹp vào máng, đầu thu phát ngang tầm tấm chắn, dây nối về đồng hồ
    CONG.forEach(function (gx0, g) {
      const gx = X0 + gx0 * PX;
      c.strokeStyle = "#1f2a35"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx + 8, YM + 2); c.bezierCurveTo(gx + 30, YM + 70, ox + 70 + g * 125, oy - 40, ox + 70 + g * 125, oy); c.stroke(); c.lineWidth = 1;
      MP.kimLoai(c, gx - 3, YM - 100, 6, 104, false);
      c.fillStyle = "rgba(34,54,77,.82)"; c.beginPath(); c.roundRect(gx - 13, YM - 82, 26, 32, 4); c.fill();
      c.fillStyle = "#ff5a4a"; c.beginPath(); c.arc(gx, YM - 66, 3, 0, 7); c.fill();
      c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Cổng " + (g + 1), "Gate " + (g + 1)), gx, YM - 106);
    });
    xe(c, x1, m1(), ["#3d7fc1", "#1d4f80"], "1", 1); xe(c, x2, m2(), ["#f07a4f", "#a3320f"], "2", -1);
  }
  function nhan() {
    $("m1-ra").textContent = MP.so(m1() * 1000, 0) + " g"; $("m2-ra").textContent = MP.so(m2() * 1000, 0) + " g"; $("v1-ra").textContent = MP.so(v1(), 2) + " m/s";
    if (!chay) { soDo = [[], []]; ve(0.12, 0.62); }
  }
  ["m1", "m2", "v1"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("kieu").addEventListener("change", nhan);
  function doV(v) { if (Math.abs(v) < 1e-6) return 0; const t = Math.round(D / Math.abs(MP.gauss(v, 0.002 * Math.abs(v))) * 1000) / 1000; return Math.sign(v) * D / t; }
  function tha() {
    if (chay) return;
    const s = C.vaCham(m1(), v1(), m2(), 0, e());
    chay = { m1: m1(), m2: m2(), v1: v1(), e: e(), sau: s, x1: 0.12, x2: 0.62, u1: v1(), u2: 0, cham: false, truoc: performance.now(),
      d1: doV(v1()), d1s: doV(s[0]), d2s: doV(s[1]) };
    soDo = [[], []];
    $("tha").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, h = Math.min(0.05, (now - d.truoc) / 1000); d.truoc = now;
    const c1 = d.x1, c2 = d.x2;
    d.x1 += d.u1 * h; d.x2 += d.u2 * h;
    if (!d.cham && d.x2 - d.x1 <= RONG) { d.cham = true; d.x1 = d.x2 - RONG; d.u1 = d.sau[0]; d.u2 = d.sau[1]; }
    // tấm chắn đi qua cổng: đồng hồ hiện Δt = d / |v đo|
    CONG.forEach(function (g, k) {
      if ((c1 - g) * (d.x1 - g) < 0) soDo[k].push(D / Math.abs(d.cham ? d.d1s : d.d1));
      if ((c2 - g) * (d.x2 - g) < 0) soDo[k].push(D / Math.abs(d.d2s));
    });
    ve(d.x1, d.x2);
    // hai đầu máng có tấm chặn: xe chạm tới thì dừng; chạy tiếp tới khi cả hai xe đã dừng để mọi lần chắn cổng đều được ghi
    if (d.x2 >= 1.0 - RONG / 2) { d.x2 = 1.0 - RONG / 2; d.u2 = 0; }
    if (d.x1 <= RONG / 2) { d.x1 = RONG / 2; d.u1 = 0; }
    if (d.cham && d.x1 > d.x2 - RONG) { d.x1 = d.x2 - RONG; d.u1 = d.u2; }
    const het = d.cham && Math.abs(d.u2) < 1e-6 && Math.abs(d.u1) < 1e-6;
    if (!het) { requestAnimationFrame(khung); return; }
    du.push(d); chay = null; $("tha").disabled = false; bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const pT = d.m1 * d.d1, pS = d.m1 * d.d1s + d.m2 * d.d2s, wT = d.m1 * d.d1 * d.d1 / 2, wS = (d.m1 * d.d1s * d.d1s + d.m2 * d.d2s * d.d2s) / 2;
      const tr = document.createElement("tr");
      [String(i + 1), d.e ? MP.t("đàn hồi", "elastic") : MP.t("mềm", "inelastic"), MP.so(d.m1, 2), MP.so(d.m2, 2), MP.so(d.d1, 3), MP.so(d.d1s, 3), MP.so(d.d2s, 3), MP.so(pT, 4), MP.so(pS, 4), MP.so(wT * 1000, 1), MP.so(wS * 1000, 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/(\d),(\d)/g, "$1.$2") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const d = du[du.length - 1];
    if (!d) { $("kq").textContent = ""; return; }
    const pT = d.m1 * d.d1, pS = d.m1 * d.d1s + d.m2 * d.d2s, wT = d.m1 * d.d1 * d.d1 / 2, wS = (d.m1 * d.d1s * d.d1s + d.m2 * d.d2s * d.d2s) / 2;
    $("kq").innerHTML = "<span class='vi'>Lần cuối: động lượng lệch " + MP.so(Math.abs(pS / pT - 1) * 100, 1) + " %; động năng sau / trước = " + MP.so(wS / wT * 100, 0) + " %.</span>" +
      "<span class='en'>Last trial: momentum differs by " + MP.so(Math.abs(pS / pT - 1) * 100, 1).replace(",", ".") + " %; kinetic energy after / before = " + MP.so(wS / wT * 100, 0) + " %.</span>";
  }
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { bang(); if (!chay) ve(0.12, 0.62); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, H); if (!chay) ve(0.12, 0.62); });
  nhan(); bang();
})();
