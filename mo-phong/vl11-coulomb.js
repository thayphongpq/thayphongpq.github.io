/* Định luật Coulomb (Vật lí 11, Bài 16). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const K = 9e9, EPS = [1, 2.1, 81], CY = 140, X1 = 150, PX = 14; // PX: px/cm
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 280), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const q1 = function () { return +$("q1").value; }, q2 = function () { return +$("q2").value; }, r = function () { return +$("r").value; }, eps = function () { return EPS[$("mt").selectedIndex]; };
  const luc = function (a, b, rr, e) { return K * Math.abs(a * b) * 1e-12 / (e * rr * rr * 1e-4); };
  function cau(c, x, q) {
    MP.bong(c, .7);
    const g = c.createRadialGradient(x - 8, CY - 10, 3, x, CY, 26), m = q > 0 ? ["#ffb59c", "#c8441b"] : q < 0 ? ["#a9c8ea", "#2a5d8f"] : ["#eef2f6", "#7d8996"];
    g.addColorStop(0, m[0]); g.addColorStop(1, m[1]); c.fillStyle = g; c.beginPath(); c.arc(x, CY, 24, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 22px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(q > 0 ? "+" : q < 0 ? "−" : "0", x, CY + 8);
    // giá cách điện
    c.fillStyle = "#d9c9a3"; c.fillRect(x - 4, CY + 24, 8, 78); MP.kimLoai(c, x - 30, CY + 100, 60, 10, true);
  }
  function muiTen(c, x, dx, mau, nhan) {
    if (Math.abs(dx) < 2) return;
    const y = CY - 44, s = Math.sign(dx);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx - s * 10, y); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x + dx, y); c.lineTo(x + dx - s * 14, y - 8); c.lineTo(x + dx - s * 14, y + 8); c.fill();
    c.font = "italic 700 16px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText(nhan, x + dx / 2, y - 12);
  }
  function ve() {
    const c = ctx, x2 = X1 + r() * PX, F = luc(q1(), q2(), r(), eps()), day = q1() * q2() > 0, L0 = q1() * q2() === 0 ? 0 : 130 * F / (F + 2), L = day ? Math.min(L0, X1 - 20, 620 - x2) : Math.min(L0, r() * PX / 2 - 8);
    MP.nen(c, 640, 280, 250);
    if (eps() > 1) { c.fillStyle = eps() > 10 ? "rgba(90,160,220,.18)" : "rgba(220,180,90,.18)"; c.fillRect(0, 0, 640, 250); }
    // thước khoảng cách
    c.strokeStyle = "#17283b"; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(X1, CY); c.lineTo(x2, CY); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#17283b"; c.font = "italic 600 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("r = " + f(r(), 1) + " cm", (X1 + x2) / 2, CY - 8);
    cau(c, X1, q1()); cau(c, x2, q2());
    c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.fillStyle = "#17283b";
    c.textAlign = "left"; c.fillText("q₁ = " + f(q1(), 1) + " μC", X1 + 10, CY + 46); c.fillText("q₂ = " + f(q2(), 1) + " μC", x2 + 10, CY + 46);
    // lực: đẩy thì hướng ra xa nhau, hút thì hướng vào nhau
    muiTen(c, X1, day ? -L : L, "#8a3fb0", "F₂₁"); muiTen(c, x2, day ? L : -L, "#0b7a75", "F₁₂");
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    c.fillText($("mt").options[$("mt").selectedIndex].text.split(" · ")[MP.ngu() === "en" ? 1 : 0] + ", ε = " + f(eps(), 1), 628, 22);
    c.textAlign = "left";
    $("so-lieu").innerHTML = "<div><small>F</small><b>" + f(F, F < 1 ? 3 : 2) + " N</b></div><div><small>F·r²</small><b>" + f(F * r() * r() / 1e4, 5) + " N·m²</b></div><div><small>" + MP.t("Tương tác", "Interaction") + "</small><b>" +
      (q1() * q2() === 0 ? MP.t("không có", "none") : day ? MP.t("đẩy", "repulsion") : MP.t("hút", "attraction")) + "</b></div>";
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const c = ctxDt, F = function (rr) { return luc(q1(), q2(), rr, eps()); }, d = [];
    for (let rr = 4; rr <= 30.01; rr += 0.25) d.push([rr, F(rr)]);
    const yMax = Math.max(0.1, F(4) * 1.05), ds = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    const cung = du.filter(function (x) { return x.q1 === q1() && x.q2 === q2() && x.e === eps(); });
    if (cung.length) ds.push({ kieu: "diem", diem: cung.map(function (x) { return [x.r, x.F]; }), mau: "#0b7a75", r: 5 });
    ds.push({ kieu: "diem", diem: [[r(), F(r())]], mau: "#c8441b", r: 6 });
    const b = MP.buocDep(yMax, 5), le = b >= 1 ? 0 : b >= .1 ? 1 : b >= .01 ? 2 : 3;
    MP.doThi(c, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: 30, yMin: 0, yMax: Math.ceil(yMax / b) * b, soLeY: le, tenX: "r (cm)", tenY: "F (N)" }, ds);
    $("kq-dt").innerHTML = "<span class='vi'>Khi r tăng 2 lần, F giảm 4 lần: F tỉ lệ nghịch với r².</span><span class='en'>When r doubles, F falls to a quarter: F is inversely proportional to r².</span>";
  }
  function ghi() { du.push({ q1: q1(), q2: q2(), e: eps(), r: r(), F: luc(q1(), q2(), r(), eps()) }); bang(); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(d.q1, 1), f(d.q2, 1), f(d.e, 1), f(d.r, 1), f(d.F, d.F < 1 ? 3 : 2), f(d.F * d.r * d.r / 1e4, 5)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function nhan() { $("q1-ra").textContent = f(q1(), 1) + " μC"; $("q2-ra").textContent = f(q2(), 1) + " μC"; $("r-ra").textContent = f(r(), 1) + " cm"; ve(); doThi(); }
  ["q1", "q2", "r"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("mt").addEventListener("change", nhan);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 280); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  nhan(); bang();
})();
