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
  const W = 84;
  // xe lăn: khung kim loại, bánh xe, các quả nặng 0,5 kg chồng lên (số quả theo khối lượng)
  function xe(c, x, y, m, mau, ten) {
    MP.bong(c, .5);
    const gk = c.createLinearGradient(0, y - 30, 0, y - 8); gk.addColorStop(0, "#dfe6ec"); gk.addColorStop(0.5, "#a9b6c2"); gk.addColorStop(1, "#6f7d8a");
    c.fillStyle = gk; c.beginPath(); c.roundRect(x - W / 2, y - 30, W, 22, 4); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#4d5a66"; c.stroke();
    const so = Math.round(m / 0.5);
    for (let i = 0; i < so; i++) {
      const gy = y - 30 - (i + 1) * 11, gq = c.createLinearGradient(0, gy, 0, gy + 10); gq.addColorStop(0, mau[0]); gq.addColorStop(1, mau[1]);
      c.fillStyle = gq; c.beginPath(); c.roundRect(x - 26, gy, 52, 10, 2); c.fill(); c.strokeStyle = "rgba(0,0,0,.25)"; c.stroke();
    }
    [x - W / 3, x + W / 3].forEach(function (bx) {
      c.fillStyle = "#26313c"; c.beginPath(); c.arc(bx, y - 4, 7, 0, 6.3); c.fill();
      c.fillStyle = "#b9c4ce"; c.beginPath(); c.arc(bx, y - 4, 2.5, 0, 6.3); c.fill();
    });
    c.fillStyle = "#fff"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(ten, x, y + 21, W + 20); c.fillText(MP.so(m, 2) + " kg", x, y + 34); // hai dòng để nhãn hai xe sát nhau không đè lên nhau
  }
  function lcd(c, x, y, w, nhan, gt) {
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(x, y, w, 22, 3); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 12px 'Courier New', monospace"; c.textAlign = "left"; c.fillText(nhan, x + 6, y + 15);
    c.textAlign = "right"; c.fillText(gt, x + w - 6, y + 15);
  }
  function ve() {
    const c = ctx; MP.nen(c, 640, 300, 220);
    MP.kimLoai(c, 10, 210, 620, 10, true);
    // chặn hai đầu ray
    c.fillStyle = "#4d5a66"; c.fillRect(10, 192, 8, 20); c.fillRect(622, 192, 8, 20);
    const S = 220, X = 320;
    const xa = X + s.x1 * S - W / 2 - 8, xb = X + s.x2 * S + W / 2 + 8;
    xe(c, xa, 210, m1(), ["#5d8fc4", "#2a5d8f"], MP.t("Xe 1", "Cart 1")); xe(c, xb, 210, m2(), ["#3fb3ac", "#0b7a75"], MP.t("Xe 2", "Cart 2"));
    // cảm biến lực ở đầu mỗi xe, lò xo giữa hai cảm biến
    const p1 = xa + W / 2, p2 = xb - W / 2;
    [[p1, 1], [p2 - 12, -1]].forEach(function (q) {
      const g = c.createLinearGradient(0, 180, 0, 202); g.addColorStop(0, "#f05a3c"); g.addColorStop(1, "#a8321a");
      c.fillStyle = g; c.beginPath(); c.roundRect(q[0], 180, 12, 22, 2); c.fill();
    });
    const dai = p2 - p1 - 24;
    if (dai > 2 && dai < 40) {
      c.strokeStyle = "#6b7682"; c.lineWidth = 2; c.beginPath(); c.moveTo(p1 + 12, 191);
      for (let i = 0; i <= 30; i++) c.lineTo(p1 + 12 + i / 30 * dai, 191 + Math.sin(i / 30 * 10 * Math.PI) * 6);
      c.stroke(); c.lineWidth = 1;
    }
    // bộ ghi dữ liệu nối hai cảm biến
    const F = vet.length ? vet[vet.length - 1][1] : K * NEN, BX = 214, BY = 14, BW = 212, BH = 64;
    c.strokeStyle = "#2d3a48"; c.lineWidth = 2;
    [[p1 + 6, BX + 50], [p2 - 6, BX + BW - 50]].forEach(function (q) {
      c.beginPath(); c.moveTo(q[0], 180); c.bezierCurveTo(q[0], 130, q[1], 120, q[1], BY + BH); c.stroke();
    });
    c.lineWidth = 1;
    c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(BX, BY, BW, BH, 6); c.fill();
    lcd(c, BX + 8, BY + 8, BW / 2 - 12, "F₂₁", MP.so(F, 1) + " N"); lcd(c, BX + BW / 2 + 4, BY + 8, BW / 2 - 12, "F₁₂", MP.so(F, 1) + " N");
    lcd(c, BX + 8, BY + 34, BW / 2 - 12, "v₁", MP.so(Math.abs(s.v1), 3)); lcd(c, BX + BW / 2 + 4, BY + 34, BW / 2 - 12, "v₂", MP.so(Math.abs(s.v2), 3));
    c.fillStyle = "#5b6b7a"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("bộ ghi dữ liệu", "data logger"), BX + BW + 8, BY + 24); c.fillText(MP.t("v đo bằng m/s", "v in m/s"), BX + BW + 8, BY + 38);
    if (F > 0) {
      const L = Math.min(110, F * 4);
      [[p1, -1, "#2a5d8f", "F₂₁"], [p2, 1, "#0b7a75", "F₁₂"]].forEach(function (q) {
        c.strokeStyle = q[2]; c.lineWidth = 3; c.beginPath(); c.moveTo(q[0], 124); c.lineTo(q[0] + q[1] * L, 124); c.stroke();
        c.beginPath(); c.moveTo(q[0] + q[1] * (L - 9), 118); c.lineTo(q[0] + q[1] * L, 124); c.lineTo(q[0] + q[1] * (L - 9), 130); c.stroke(); c.lineWidth = 1;
        c.setLineDash([3, 3]); c.beginPath(); c.moveTo(q[0], 124); c.lineTo(q[0], 180); c.stroke(); c.setLineDash([]);
        c.fillStyle = q[2]; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(q[3], q[0] + q[1] * (L + 14), 129);
      });
    }
    c.fillStyle = "rgba(255,255,255,.85)"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Cảm biến lực (đỏ) ở đầu mỗi xe, nối với bộ ghi dữ liệu", "A force sensor (red) on each cart, wired to the data logger"), 20, 272);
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
