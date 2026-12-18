/* Độ hụt khối, năng lượng liên kết, năng lượng liên kết riêng (Vật lí 12, Bài 22). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const MP_ = 1.007276, MN = 1.008665, ME = 0.000549, UC2 = 931.5; // u, MeV
  // khối lượng nguyên tử (u) → trừ electron ra khối lượng hạt nhân
  const HN = [["²H", 1, 2, 2.014102], ["⁴He", 2, 4, 4.002603], ["⁷Li", 3, 7, 7.016003], ["¹²C", 6, 12, 12], ["¹⁶O", 8, 16, 15.994915], ["⁵⁶Fe", 26, 56, 55.934936], ["²³⁵U", 92, 235, 235.043928], ["²³⁸U", 92, 238, 238.050788]];
  const NEN = [[2, 1.112], [3, 2.827], [4, 7.074], [6, 5.332], [7, 5.606], [9, 6.463], [10, 6.475], [12, 7.680], [14, 7.476], [16, 7.976], [20, 8.032], [24, 8.261], [28, 8.448], [32, 8.493], [40, 8.551], [56, 8.790], [62, 8.795], [84, 8.717], [107, 8.554], [120, 8.505], [138, 8.393], [208, 7.868], [235, 7.591], [238, 7.570]];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const h = HN[$("hn").selectedIndex], Z = h[1], A = h[2], N = A - Z, mX = h[3] - Z * ME, tong = Z * MP_ + N * MN, dm = tong - mX, W = dm * UC2;
    return { ten: h[0], Z: Z, N: N, A: A, mX: mX, tong: tong, dm: dm, W: W, Wr: W / A };
  }
  function ngau(i) { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); }
  function hat(c, x, y, r, p) { const g = c.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r); g.addColorStop(0, p ? "#ff9c7a" : "#e3e8ee"); g.addColorStop(1, p ? "#c8441b" : "#7d8995"); c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function ve() {
    const c = ctx, s = so();
    MP.nen(c, 640, 300);
    const toiDa = 36, kp = Math.min(s.Z, Math.round(toiDa * s.Z / s.A)), kn = Math.min(s.N, Math.round(toiDa * s.N / s.A)), rut = s.A > toiDa;
    // nucleon rời nhau
    c.fillStyle = "rgba(42,93,143,.06)"; c.beginPath(); c.roundRect(24, 24, 270, 150, 14); c.fill();
    for (let i = 0; i < kp + kn; i++) hat(c, 44 + ngau(i + 1) * 230, 44 + ngau(i + 101) * 110, 9, i < kp);
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.t(s.Z + " proton + " + s.N + " nơtron" + (rut ? " (vẽ tượng trưng)" : ""), s.Z + " protons + " + s.N + " neutrons" + (rut ? " (sample)" : "")), 159, 192, 270);
    // mũi tên
    c.strokeStyle = "#0b7a75"; c.fillStyle = "#0b7a75"; c.lineWidth = 4; c.beginPath(); c.moveTo(304, 100); c.lineTo(352, 100); c.stroke(); c.beginPath(); c.moveTo(362, 100); c.lineTo(348, 92); c.lineTo(348, 108); c.fill();
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("liên kết", "bind"), 330, 86);
    // hạt nhân
    const R = 9, n = Math.min(s.A, 60), cx = 470, cy = 100;
    for (let i = n - 1; i >= 0; i--) { const r = 7.2 * Math.sqrt(i), g = i * 2.39996; hat(c, cx + r * Math.cos(g), cy + r * Math.sin(g), R, ngau(i + 7) < s.Z / s.A); }
    c.fillStyle = "#17283b"; c.font = "700 16px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Hạt nhân", "Nucleus") + " " + s.ten, cx, 192);
    // cân
    const goc = -0.07, bx = 320, by = 232, L = 190;
    c.fillStyle = "#5b6b7a"; c.beginPath(); c.moveTo(bx, by); c.lineTo(bx - 16, 290); c.lineTo(bx + 16, 290); c.fill();
    c.save(); c.translate(bx, by); c.rotate(goc); c.fillStyle = "#3a4652"; c.fillRect(-L, -4, 2 * L, 8); c.restore();
    const ya = by - L * Math.sin(goc), yb = by + L * Math.sin(goc);
    c.fillStyle = "#e8edf2"; c.strokeStyle = "#5b6b7a"; c.lineWidth = 2;
    [[bx - L * Math.cos(goc), ya], [bx + L * Math.cos(goc), yb]].forEach(function (p) { c.beginPath(); c.moveTo(p[0] - 60, p[1] + 14); c.lineTo(p[0] + 60, p[1] + 14); c.lineTo(p[0] + 48, p[1] + 26); c.lineTo(p[0] - 48, p[1] + 26); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(p[0], p[1] + 14); c.stroke(); });
    c.fillStyle = "#17283b"; c.font = "700 12px 'Be Vietnam Pro', Arial";
    c.fillText("Zm_p + Nm_n = " + f(s.tong, 4) + " u", bx - L * Math.cos(goc), ya + 46, 210);
    c.fillText("m_X = " + f(s.mX, 4) + " u", bx + L * Math.cos(goc), yb + 46, 210);
    c.fillStyle = "#c8441b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.fillText("Δm = " + f(s.dm, 5) + " u", bx, 222);
    $("so-lieu").innerHTML = "<div><small>Z, N, A</small><b>" + s.Z + ", " + s.N + ", " + s.A + "</b></div><div><small>m_X</small><b>" + f(s.mX, 5) + " u</b></div><div><small>" + MP.t("Độ hụt khối", "Mass defect") + " Δm</small><b>" + f(s.dm, 5) + " u</b></div>" +
      "<div><small>W_lk = Δm·c²</small><b>" + f(s.W, s.W < 100 ? 2 : 1) + " MeV</b></div><div><small>W_lk / A</small><b>" + f(s.Wr, 3) + " MeV</b></div><div><small>" + MP.t("Bền vững", "Stability") + "</small><b>" + (s.Wr > 8 ? MP.t("rất bền", "very stable") : (s.Wr > 7 ? MP.t("bền", "stable") : MP.t("kém bền", "less stable"))) + "</b></div>";
    return s;
  }
  function doThi(s) {
    MP.nen(ctxDt, 640, 240);
    MP.doThi(ctxDt, { x: 60, y: 14, w: 560, h: 190 }, { xMin: 0, xMax: 250, yMin: 0, yMax: 10, soLeX: 0, soLeY: 0, tenX: MP.t("Số khối A", "Mass number A"), tenY: "W_lk/A (MeV)" }, [
      { kieu: "duong", diem: NEN, mau: "#9aa7b4", day: 2 },
      { kieu: "diem", diem: NEN, mau: "#5b6b7a", r: 3 },
      { kieu: "diem", diem: [[s.A, s.Wr]], mau: "#c8441b", r: 7 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Chấm đỏ: " + s.ten + " (" + MP.so(s.Wr, 2) + " MeV/nuclôn). Năng lượng liên kết riêng lớn nhất ở vùng A ≈ 50 – 80 (sắt, niken): các hạt nhân này bền nhất.</span><span class='en'>Red dot: " + s.ten + " (" + f(s.Wr, 2) + " MeV per nucleon). The binding energy per nucleon is largest around A ≈ 50 – 80 (iron, nickel): these nuclei are the most stable.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), z.ten, f(z.dm, 5), f(z.W, z.W < 100 ? 2 : 1), f(z.Wr, 3)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { doThi(ve()); }
  $("hn").addEventListener("change", nhan);
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 240); nhan(); });
  $("hn").selectedIndex = 1; nhan(); bang();
})();
