/* Định luật III Newton – hai xe đẩy nhau qua lò xo, hai cảm biến lực (Vật lí 10, Bài 16). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const K = 400, NEN = 0.05, cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240);
  let s, chay = false, truoc = 0, vet = [];
  const m1 = function () { return +$("m1").value; }, m2 = function () { return +$("m2").value; };
  function datLai() {
    s = { x1: -0.03, x2: 0.03, v1: 0, v2: 0, t: 0 };
    vet = []; chay = false; ve(); doThi();
    $("trang-thai").textContent = MP.t("Lò xo đang bị nén, hai xe bị chốt giữ.", "The spring is compressed and the carts are latched.");
  }
  function buoc(h) {
    // hai xe cách nhau 6 cm khi lò xo bị nén 5 cm; lò xo dài tự nhiên 11 cm, không gắn chặt vào xe
    const nen = Math.max(0, 0.06 + NEN - (s.x2 - s.x1)), F = K * nen;
    s.v1 -= F / m1() * h; s.v2 += F / m2() * h;
    s.x1 += s.v1 * h; s.x2 += s.v2 * h; s.t += h;
    vet.push([s.t * 1000, F, -F]);
    return F;
  }
  function vong(now) {
    const thuc = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    // 0,15 s đầu chạy chậm 20 lần để thấy lực, sau đó chạy thật
    const cham = s.t < 0.15 ? 20 : 1;
    let con = thuc / cham;
    while (con > 0) { const h = Math.min(0.0002, con); buoc(h); con -= h; }
    ve(); doThi();
    if (Math.abs(s.x1) < 0.95 && Math.abs(s.x2) < 0.95) requestAnimationFrame(vong);
    else { chay = false; ketQua(); }
  }
  function tha() {
    if (chay) return; datLai(); chay = true; truoc = performance.now();
    $("trang-thai").textContent = MP.t("Đã tháo chốt: lò xo đẩy hai xe ra hai phía.", "Latch released: the spring pushes the carts apart.");
    requestAnimationFrame(vong);
  }
  function ketQua() {
    const v1 = Math.round(MP.gauss(Math.abs(s.v1), 0.003) * 1000) / 1000, v2 = Math.round(MP.gauss(Math.abs(s.v2), 0.003) * 1000) / 1000;
    const Fm = Math.max.apply(null, vet.map(function (p) { return p[1]; }));
    du.push({ m1: m1(), m2: m2(), F: Fm, v1: v1, v2: v2 }); bang();
    $("trang-thai").textContent = MP.t("Xong. Kết quả đã ghi vào bảng.", "Done. The results are in the table.");
  }
  function xe(c, x, y, m, mau, ten) {
    const w = 70 + m * 30;
    MP.bong(c, .5); c.fillStyle = mau; c.beginPath(); c.roundRect(x - w / 2, y - 34, w, 30, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#2d3a48"; [x - w / 3, x + w / 3].forEach(function (b) { c.beginPath(); c.arc(b, y - 2, 7, 0, 6.3); c.fill(); });
    c.fillStyle = "#fff"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten + " · " + MP.so(m, 2) + " kg", x, y - 15);
    return w;
  }
  function ve() {
    const c = ctx; MP.nen(c, 640, 300, 220);
    MP.kimLoai(c, 10, 210, 620, 10, true);
    const S = 220, X = 320, w1 = 70 + m1() * 30, w2 = 70 + m2() * 30;
    const xa = X + s.x1 * S - w1 / 2 - 8, xb = X + s.x2 * S + w2 / 2 + 8;
    xe(c, xa, 210, m1(), "#2a5d8f", MP.t("Xe 1", "Cart 1")); xe(c, xb, 210, m2(), "#0b7a75", MP.t("Xe 2", "Cart 2"));
    // cảm biến lực và lò xo
    const p1 = xa + w1 / 2, p2 = xb - w2 / 2;
    c.fillStyle = "#c8441b"; c.fillRect(p1, 184, 8, 16); c.fillRect(p2 - 8, 184, 8, 16);
    const dai = p2 - p1 - 16;
    if (dai > 2 && dai < 40) {
      c.strokeStyle = "#6b7682"; c.lineWidth = 2; c.beginPath(); c.moveTo(p1 + 8, 192);
      for (let i = 0; i <= 30; i++) c.lineTo(p1 + 8 + i / 30 * dai, 192 + Math.sin(i / 30 * 10 * Math.PI) * 6);
      c.stroke(); c.lineWidth = 1;
    }
    const F = vet.length ? vet[vet.length - 1][1] : 0;
    if (F > 0) {
      const L = Math.min(110, F * 4);
      [[p1, -1, "#2a5d8f", "F₂₁"], [p2, 1, "#0b7a75", "F₁₂"]].forEach(function (q) {
        c.strokeStyle = q[2]; c.lineWidth = 3; c.beginPath(); c.moveTo(q[0], 160); c.lineTo(q[0] + q[1] * L, 160); c.stroke();
        c.beginPath(); c.moveTo(q[0] + q[1] * (L - 9), 154); c.lineTo(q[0] + q[1] * L, 160); c.lineTo(q[0] + q[1] * (L - 9), 166); c.stroke(); c.lineWidth = 1;
        c.fillStyle = q[2]; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(q[3] + " = " + MP.so(F, 1) + " N", q[0] + q[1] * L / 2, 148);
      });
    }
    c.fillStyle = "#17283b"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("v₁ = " + MP.so(Math.abs(s.v1), 3) + " m/s ←", 20, 30); c.fillText("v₂ = " + MP.so(Math.abs(s.v2), 3) + " m/s →", 20, 50);
    c.fillText(MP.t("Cảm biến lực gắn ở đầu mỗi xe (đỏ)", "Force sensor on each cart (red)"), 20, 250);
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 240);
    const tMax = Math.max(40, vet.length ? Math.min(150, vet[vet.length - 1][0]) : 40), FM = K * NEN * 1.1;
    const loc = vet.filter(function (p, i) { return i % 5 === 0 && p[0] <= tMax; });
    MP.doThi(c, { x: 56, y: 14, w: 566, h: 196 }, { xMin: 0, xMax: tMax, yMin: -FM, yMax: FM, tenX: "t (ms)", tenY: "F (N)" },
      [{ kieu: "duong", diem: loc.map(function (p) { return [p[0], p[1]]; }), mau: "#0b7a75" }, { kieu: "duong", diem: loc.map(function (p) { return [p[0], p[2]]; }), mau: "#2a5d8f", net: [6, 3] }]);
    $("kq-dt").innerHTML = MP.t("Đường liền: lực xe 1 tác dụng lên xe 2 (F₁₂, chiều dương). Đường đứt: lực xe 2 tác dụng lên xe 1 (F₂₁). Hai đường đối xứng qua trục thời gian ở mọi lúc.",
      "Solid: force of cart 1 on cart 2 (F₁₂, positive). Dashed: force of cart 2 on cart 1 (F₂₁). The two curves mirror each other at every instant.");
  }
  function bang() {
    const b = $("bang"), en = MP.ngu() === "en"; b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(d.m1, 2), MP.so(d.m2, 2), MP.so(d.F, 1), MP.so(d.v1, 3), MP.so(d.v2, 3), MP.so(d.m1 * d.v1, 3), MP.so(d.m2 * d.v2, 3)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = en ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
  }
  ["m1", "m2"].forEach(function (id) { $(id).addEventListener("change", function () { if (!chay) datLai(); }); });
  $("tha").addEventListener("click", tha);
  $("lai").addEventListener("click", function () { if (!chay) datLai(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(); doThi(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); ve(); doThi(); });
  datLai(); bang();
})();
