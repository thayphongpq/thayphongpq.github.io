/* Thế năng điện, điện thế, hiệu điện thế trong điện trường đều (Vật lí 11, Bài 19, 20). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const D = 10, XA = 90, XB = 510, PX = (XB - XA) / D, YM = 100, YN = 210; // d = 10 cm
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), u = -1, Acong = 0, xTruoc = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const U = +$("u").value, q = +$("q").value, xm = +$("xm").value, xn = +$("xn").value, E = U / (D / 100);
    const VM = U * (1 - xm / D), VN = U * (1 - xn / D);
    return { U: U, q: q, xm: xm, xn: xn, E: E, VM: VM, VN: VN, UMN: VM - VN, A: q * (VM - VN), WM: q * VM, WN: q * VN, kieu: $("duong").selectedIndex };
  }
  function diem(s, k) { // điểm trên đường đi, k từ 0 đến 1 → [x (cm), y (px)]
    if (s.kieu === 0) return [s.xm + (s.xn - s.xm) * k, YM + (YN - YM) * k];
    if (s.kieu === 1) return k < 0.5 ? [s.xm, YM + (YN - YM) * 2 * k] : [s.xm + (s.xn - s.xm) * (2 * k - 1), YN];
    const xa = s.xm, xb = s.xn, xc = Math.min(D, Math.max(0, xb + (xb >= xa ? 1.5 : -1.5))), yc = 20, a = 1 - k; // đường cong vòng
    return [a * a * xa + 2 * a * k * xc + k * k * xb, a * a * YM + 2 * a * k * yc + k * k * YN];
  }
  function ve(d) {
    const c = ctx, s = so();
    MP.nen(c, 640, 300);
    // hai bản
    c.fillStyle = "rgba(200,68,27,.07)"; c.fillRect(XA, 30, XB - XA, 230);
    c.strokeStyle = "rgba(200,68,27,.55)"; c.lineWidth = 1.5;
    for (let y = 50; y <= 250; y += 40) { c.beginPath(); c.moveTo(XA + 8, y); c.lineTo(XB - 8, y); c.stroke(); c.fillStyle = "rgba(200,68,27,.55)"; c.beginPath(); c.moveTo(XB - 8, y); c.lineTo(XB - 18, y - 5); c.lineTo(XB - 18, y + 5); c.fill(); }
    MP.bong(c); c.fillStyle = "#c8441b"; c.fillRect(XA - 14, 24, 14, 242); c.fillStyle = "#2a5d8f"; c.fillRect(XB, 24, 14, 242); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.font = "700 18px Arial"; c.textAlign = "center"; c.fillText("+", XA - 7, 150); c.fillText("−", XB + 7, 150);
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial";
    c.fillText("V = " + f(s.U, 0) + " V", XA - 7, 288); c.fillText("V = 0", XB + 7, 288);
    c.fillStyle = "#c8441b"; c.font = "italic 700 18px Cambria, serif"; c.fillText("E", 300, 22);
    // đường đi
    c.strokeStyle = "#0b7a75"; c.lineWidth = 2.5; c.setLineDash([7, 5]); c.beginPath();
    for (let i = 0; i <= 60; i++) { const p = diem(s, i / 60), x = XA + p[0] * PX; if (i) c.lineTo(x, p[1]); else c.moveTo(x, p[1]); }
    c.stroke(); c.setLineDash([]);
    // M, N
    [["M", s.xm, YM], ["N", s.xn, YN]].forEach(function (z) { const x = XA + z[1] * PX; c.fillStyle = "#17283b"; c.beginPath(); c.arc(x, z[2], 4, 0, 7); c.fill(); c.font = "italic 700 17px Cambria, serif"; c.fillText(z[0], x + (z[0] === "M" ? -14 : 14), z[2] - 8); });
    // điện tích chuyển động
    if (u >= 0) {
      u = Math.min(1, u + d / 3);
      const p = diem(s, u); Acong += s.q * s.E * (p[0] - xTruoc) / 100; xTruoc = p[0];
      const x = XA + p[0] * PX; MP.bong(c); c.fillStyle = s.q >= 0 ? "#c8441b" : "#2a5d8f"; c.beginPath(); c.arc(x, p[1], 12, 0, 7); c.fill(); MP.bong(c, 0);
      c.fillStyle = "#fff"; c.font = "700 16px Arial"; c.fillText(s.q >= 0 ? "+" : "−", x, p[1] + 6);
      c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial";
      c.fillText(MP.t("Công đã thực hiện", "Work done so far") + ": " + f(Acong, 1) + " µJ", 300, 278, 320);
      if (u >= 1) { u = -2; }
    } else if (u === -2) {
      c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial";
      c.fillText(MP.t("Công trên cả đường đi", "Work over the whole path") + ": A_MN = " + f(Acong, 1) + " µJ", 300, 278, 320);
    }
    c.textAlign = "left";
    $("so-lieu").innerHTML = "<div><small>E = U/d</small><b>" + f(s.E, 0) + " V/m</b></div><div><small>V_M</small><b>" + f(s.VM, 1) + " V</b></div><div><small>V_N</small><b>" + f(s.VN, 1) + " V</b></div>" +
      "<div><small>U_MN = V_M − V_N</small><b>" + f(s.UMN, 1) + " V</b></div><div><small>A_MN = qU_MN</small><b>" + f(s.A, 1) + " µJ</b></div><div><small>W_M − W_N</small><b>" + f(s.WM, 1) + " − " + f(s.WN, 1) + " µJ</b></div>";
    return s;
  }
  function doThi(s) {
    const bc = MP.buocDep(Math.max(10, s.U), 4), yM = Math.max(bc, Math.ceil(Math.max(10, s.U) * 1.15 / bc) * bc); // chừa chỗ trên cho tên trục
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 60, y: 14, w: 560, h: 190 }, { xMin: 0, xMax: D, yMin: 0, yMax: yM, soLeX: 0, soLeY: 0, tenX: "x (cm)", tenY: "V (V)" }, [
      { kieu: "duong", diem: [[0, s.U], [D, 0]], mau: "#c8441b", day: 3 },
      { kieu: "duong", diem: [[s.xm, 0], [s.xm, s.VM]], mau: "#0b7a75", day: 1.5, net: [4, 4] },
      { kieu: "duong", diem: [[s.xn, 0], [s.xn, s.VN]], mau: "#0b7a75", day: 1.5, net: [4, 4] },
      { kieu: "diem", diem: [[s.xm, s.VM], [s.xn, s.VN]], mau: "#0b7a75", r: 6 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Điện thế giảm đều theo chiều đường sức: V = U(1 − x/d), với x tính từ bản dương. Hai chấm là M (V = " + MP.so(s.VM, 1) + " V) và N (V = " + MP.so(s.VN, 1) + " V).</span><span class='en'>The potential falls steadily along the field lines: V = U(1 − x/d), with x measured from the positive plate. The two dots are M (V = " + f(s.VM, 1) + " V) and N (V = " + f(s.VN, 1) + " V).</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.q, 1), f(z.VM, 1), f(z.VN, 1), $("duong").options[z.kieu].text.split(" · ")[MP.ngu() === "en" ? 1 : 0], f(z.A, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() {
    $("u-ra").textContent = f(+$("u").value, 0) + " V"; $("q-ra").textContent = f(+$("q").value, 1) + " µC";
    $("xm-ra").textContent = f(+$("xm").value, 1) + " cm"; $("xn-ra").textContent = f(+$("xn").value, 1) + " cm";
    if (u === -2) u = -1; doThi(ve(0));
  }
  ["u", "q", "xm", "xn"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("duong").addEventListener("change", nhan);
  $("chay").addEventListener("click", function () { u = 0; Acong = 0; xTruoc = +$("xm").value; });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
