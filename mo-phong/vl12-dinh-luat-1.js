/* Nội năng – định luật I của nhiệt động lực học (Vật lí 12, Bài 2). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const R = 8.31, N = 1, T1 = 300, CV = 1.5 * N * R;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), tien = 1, hat = [];
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const dau = function (x) { return (x < 0 ? "−" : x > 0 ? "+" : "") + f(Math.abs(x), 0); };
  for (let i = 0; i < 40; i++) hat.push({ x: Math.random(), y: Math.random(), g: Math.random() * 7 });
  function so() {
    const Q = +$("q").value, A = +$("a").value, dU = A + Q, T2 = T1 + dU / CV;
    return { Q: Q, A: A, dU: dU, T2: T2, U1: CV * T1, U2: CV * T2 };
  }
  function muiTen(c, x1, y1, x2, y2, mau, day) {
    c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = day; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    const g = Math.atan2(y2 - y1, x2 - x1), k = 6 + day * 2; c.beginPath(); c.moveTo(x2 + Math.cos(g) * 4, y2 + Math.sin(g) * 4);
    c.lineTo(x2 - k * Math.cos(g - 0.45), y2 - k * Math.sin(g - 0.45)); c.lineTo(x2 - k * Math.cos(g + 0.45), y2 - k * Math.sin(g + 0.45)); c.fill();
  }
  function ve(d) {
    const c = ctx, s = so();
    if (tien < 1) tien = Math.min(1, tien + d / 2.5);
    const T = T1 + (s.T2 - T1) * tien, Wp = 260 - 60 * (s.A / 800) * tien;
    MP.nen(c, 640, 300);
    const X0 = 70, Y0 = 60, H = 140;
    // xi lanh
    c.fillStyle = "rgba(" + Math.round(42 + Math.max(0, T - 300) * 0.5) + ",93," + Math.round(143 - Math.max(0, T - 300) * 0.3) + ",.10)";
    c.fillRect(X0, Y0, Wp, H);
    c.strokeStyle = "#3a4652"; c.lineWidth = 6; c.beginPath(); c.moveTo(X0 + 340, Y0 - 3); c.lineTo(X0 - 3, Y0 - 3); c.lineTo(X0 - 3, Y0 + H + 3); c.lineTo(X0 + 340, Y0 + H + 3); c.stroke();
    const v = 40 * Math.sqrt(Math.max(30, T) / 300);
    hat.forEach(function (h) {
      h.x += Math.cos(h.g) * v * d / Wp; h.y += Math.sin(h.g) * v * d / H;
      if (h.x < 0 || h.x > 1) { h.g = Math.PI - h.g; h.x = Math.min(1, Math.max(0, h.x)); }
      if (h.y < 0 || h.y > 1) { h.g = -h.g; h.y = Math.min(1, Math.max(0, h.y)); }
      c.fillStyle = "#2a5d8f"; c.beginPath(); c.arc(X0 + 5 + h.x * (Wp - 10), Y0 + 5 + h.y * (H - 10), 4, 0, 7); c.fill();
    });
    MP.kimLoai(c, X0 + Wp, Y0, 14, H, false);
    c.fillStyle = "#8995a2"; c.fillRect(X0 + Wp + 14, Y0 + H / 2 - 6, 110, 12);
    // công A
    if (s.A !== 0) {
      const xa = X0 + Wp + 70, L = 20 + 40 * Math.abs(s.A) / 800;
      if (s.A > 0) muiTen(c, xa + L, Y0 - 22, xa, Y0 - 22, "#0b7a75", 4); else muiTen(c, xa, Y0 - 22, xa + L, Y0 - 22, "#0b7a75", 4);
      c.fillStyle = "#0b7a75"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      c.fillText("A = " + dau(s.A) + " J", xa + 30, Y0 - 32);
      c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText(s.A > 0 ? MP.t("khí nhận công (bị nén)", "work done on gas") : MP.t("khí thực hiện công", "gas does work"), xa + 30, Y0 + H + 22);
    }
    // nhiệt Q
    const xq = X0 + 120, yq = Y0 + H + 30;
    if (s.Q > 0) {
      for (let i = -2; i <= 2; i++) { const g = c.createLinearGradient(0, yq + 40, 0, yq); g.addColorStop(0, "#f2a516"); g.addColorStop(1, "rgba(200,68,27,.2)"); c.fillStyle = g; c.beginPath(); c.moveTo(xq + i * 22 - 9, yq + 40); c.quadraticCurveTo(xq + i * 22, yq - 4 - 10 * Math.random() * Math.min(1, s.Q / 400), xq + i * 22 + 9, yq + 40); c.fill(); }
      muiTen(c, xq - 70, yq + 30, xq - 70, Y0 + H + 8, "#c8441b", 4);
    } else if (s.Q < 0) {
      c.fillStyle = "#d8eef7"; c.strokeStyle = "#7fb3cc"; c.lineWidth = 2;
      for (let i = -2; i <= 2; i++) { c.fillRect(xq + i * 24 - 10, yq + 8, 20, 20); c.strokeRect(xq + i * 24 - 10, yq + 8, 20, 20); }
      muiTen(c, xq - 70, Y0 + H + 8, xq - 70, yq + 30, "#2a5d8f", 4);
    }
    if (s.Q !== 0) { c.fillStyle = s.Q > 0 ? "#c8441b" : "#2a5d8f"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText("Q = " + dau(s.Q) + " J", xq - 78, yq + 26); }
    // nhiệt kế
    const tx = 590, ty0 = 40, th = 170, tm = Math.min(1, Math.max(0, (T - 200) / 200));
    c.fillStyle = "#fff"; c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.roundRect ? c.roundRect(tx - 8, ty0, 16, th, 8) : c.rect(tx - 8, ty0, 16, th); c.fill(); c.stroke();
    c.beginPath(); c.arc(tx, ty0 + th + 10, 14, 0, 7); c.fillStyle = "#c8441b"; c.fill(); c.stroke();
    c.fillStyle = "#c8441b"; c.fillRect(tx - 4, ty0 + th * (1 - tm), 8, th * tm + 4);
    c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(f(T, 1) + " K", tx, ty0 + th + 44);
    c.font = "10px Arial"; c.fillStyle = "#5b6b7a"; c.fillText("200–400 K", tx, ty0 - 6);
    // dòng ΔU
    c.textAlign = "left"; c.fillStyle = "#17283b"; c.font = "700 15px 'Be Vietnam Pro', Arial";
    c.fillText("ΔU = A + Q = " + dau(s.A) + " + (" + dau(s.Q) + ") = " + dau(s.dU) + " J", 300, 262, 250);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(s.dU > 0 ? MP.t("Nội năng tăng, khí nóng lên", "Internal energy rises; the gas warms up") : s.dU < 0 ? MP.t("Nội năng giảm, khí nguội đi", "Internal energy falls; the gas cools down") : MP.t("Nội năng không đổi", "Internal energy unchanged"), 300, 282, 250);
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#17283b"; c.fillText(MP.t("1 mol khí đơn nguyên tử", "1 mol of monatomic gas"), X0, 26);
    $("so-lieu").innerHTML = "<div><small>ΔU = A + Q</small><b>" + dau(s.dU) + " J</b></div><div><small>" + MP.t("Nhiệt độ đầu T₁", "Initial temperature T₁") + "</small><b>" + f(T1, 0) + " K</b></div>" +
      "<div><small>ΔT = ΔU / (1,5nR)</small><b>" + ((s.T2 - T1) < 0 ? "−" : (s.T2 - T1) > 0 ? "+" : "") + f(Math.abs(s.T2 - T1), 1) + " K</b></div><div><small>" + MP.t("Nhiệt độ cuối T₂", "Final temperature T₂") + "</small><b>" + f(s.T2, 1) + " K</b></div>" +
      "<div><small>U₁ = 1,5nRT₁</small><b>" + f(s.U1, 0) + " J</b></div><div><small>U₂ = U₁ + ΔU</small><b>" + f(s.U2, 0) + " J</b></div>";
    return s;
  }
  function doThi(s) {
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: -800, xMax: 800, yMin: -1600, yMax: 1600, soLeX: 0, soLeY: 0, tenX: "Q (J)", tenY: "ΔU (J)" }, [
      { kieu: "duong", diem: [[-800, -800], [800, 800]], mau: "#9aa7b4", day: 2, net: [6, 5] },
      { kieu: "duong", diem: [[-800, s.A - 800], [800, s.A + 800]], mau: "#0b7a75", day: 3 },
      { kieu: "diem", diem: [[s.Q, s.dU]], mau: "#c8441b", r: 6 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Đường xanh: ΔU = Q + A với A = " + dau(s.A).replace(/\./g, ",") + " J; nét đứt xám: A = 0 (ΔU = Q). Chấm đỏ: trạng thái đang chọn. Công dịch cả đường lên (A &gt; 0) hoặc xuống (A &lt; 0).</span><span class='en'>Green line: ΔU = Q + A with A = " + dau(s.A) + " J; grey dashed: A = 0 (ΔU = Q). Red dot: the chosen state. Work shifts the whole line up (A &gt; 0) or down (A &lt; 0).</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), dau(z.Q), dau(z.A), dau(z.dU), f(T1, 0), f(z.T2, 1)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("q-ra").textContent = dau(+$("q").value) + " J"; $("a-ra").textContent = dau(+$("a").value) + " J"; doThi(ve(0)); }
  ["q", "a"].forEach(function (id) { $(id).addEventListener("input", function () { tien = 1; nhan(); }); });
  $("lam").addEventListener("click", function () { tien = 0; });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
