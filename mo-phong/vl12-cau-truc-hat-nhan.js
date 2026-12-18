/* Cấu trúc hạt nhân (Vật lí 12, Bài 21) – mô phỏng 3D.
   Nuclôn xếp đặc trong một khối cầu với mật độ không đổi, nên bán kính hạt nhân
   tự tăng theo A^(1/3), đúng công thức R = R₀A^(1/3), R₀ = 1,2 fm. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const R0 = 1.2, E = 1.6e-19, U = 1.66e-27; // fm; C; kg (giá trị SGK)
  // Khoảng cách hai nuclôn gần nhau trong mạng xếp chặt có mật độ 3/(4πR₀³) nuclôn/fm³.
  const D = Math.cbrt(Math.SQRT2 * 4 * Math.PI * R0 * R0 * R0 / 3); // ≈ 2,17 fm
  const DV = [ // kí hiệu, Z, A, tên Việt, tên Anh
    ["H", 1, 1, "hiđrô", "hydrogen"], ["H", 1, 2, "đơteri", "deuterium"], ["H", 1, 3, "triti", "tritium"],
    ["He", 2, 3, "heli-3", "helium-3"], ["He", 2, 4, "heli", "helium"], ["Li", 3, 7, "liti", "lithium"],
    ["C", 6, 12, "cacbon", "carbon"], ["C", 6, 14, "cacbon-14", "carbon-14"], ["O", 8, 16, "oxi", "oxygen"],
    ["Na", 11, 23, "natri", "sodium"], ["Fe", 26, 56, "sắt", "iron"], ["Ag", 47, 107, "bạc", "silver"],
    ["U", 92, 235, "urani-235", "uranium-235"], ["U", 92, 238, "urani-238", "uranium-238"]];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 360), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const K = 20; // px cho 1 fm: giữ cố định để so sánh kích thước các hạt nhân
  const cam = BC.mayQuay(cv, { cx: 205, cy: 188, k: K, yaw: 0.5, pitch: 0.3, f: 40 });
  const MAU = { p: ["#e0603a", "#8a2a12"], n: ["#9aa7b4", "#4a5663"] };

  // Các nút mạng lập phương tâm mặt, xếp theo khoảng cách tới tâm.
  const nut = [];
  for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) for (let k = -6; k <= 6; k++) {
    if ((i + j + k) % 2 !== 0) continue;
    const x = i * D / Math.SQRT2, y = j * D / Math.SQRT2, z = k * D / Math.SQRT2;
    nut.push({ x: x + 0.13, y: y + 0.07, z: z + 0.05, r: Math.hypot(x + 0.13, y + 0.07, z + 0.05) });
  }
  nut.sort(function (a, b) { return a.r - b.r; });
  let ds = [];
  function chon() { return DV[$("dv").selectedIndex]; }
  function dung() {
    const d = chon(), Z = d[1], A = d[2], tam = { x: 0, y: 0, z: 0 };
    const pts = nut.slice(0, A);
    pts.forEach(function (q) { tam.x += q.x / A; tam.y += q.y / A; tam.z += q.z / A; });
    // rải proton đều trong khối: lấy proton theo bước A/Z
    ds = pts.map(function (q, i) { return { x: q.x - tam.x, y: q.y - tam.y, z: q.z - tam.z, loai: "n", i: i, rung: Math.random() * 7 }; });
    for (let k = 0; k < Z; k++) ds[Math.floor((k + 0.5) * A / Z)].loai = "p";
  }
  let tau = 0;
  function ve(d) {
    tau += d; cam.buoc(d);
    const c = ctx, dv = chon(), Z = dv[1], A = dv[2], N = A - Z, R = R0 * Math.cbrt(A);
    MP.nen(c, 640, 360);
    // đường tròn bán kính R = R₀A^(1/3)
    const tamC = cam.chieu(0, 0, 0);
    c.strokeStyle = "rgba(42,93,143,.55)"; c.setLineDash([6, 5]); c.lineWidth = 1.5;
    c.beginPath(); c.arc(tamC.X, tamC.Y, R * K * tamC.s, 0, 7); c.stroke(); c.setLineDash([]);
    const bk = 0.5 * D; // bán kính vẽ của một nuclôn ≈ nửa khoảng cách hai nuclôn
    const p = ds.map(function (q) {
      const a = 0.04 * Math.sin(7 * tau + q.rung);
      return { s: cam.chieu(q.x + a, q.y + a * 0.6, q.z - a * 0.4), q: q };
    }).sort(function (a, b) { return b.s.z - a.s.z; });
    p.forEach(function (o) { BC.cau(c, o.s.X, o.s.Y, bk * K * o.s.s, MAU[o.q.loai][0], MAU[o.q.loai][1], cam.phang); });
    // thước 2 fm
    c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.moveTo(26, 318); c.lineTo(26 + 2 * K, 318); c.moveTo(26, 312); c.lineTo(26, 324); c.moveTo(26 + 2 * K, 312); c.lineTo(26 + 2 * K, 324); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("2 fm", 30 + 2 * K, 322);
    // chú giải
    let xc = 26; c.font = "12px 'Be Vietnam Pro', Arial";
    [["p", MP.t("proton", "proton")], ["n", MP.t("nơtron", "neutron")]].forEach(function (o) {
      BC.cau(c, xc, 344, 7, MAU[o[0]][0], MAU[o[0]][1], cam.phang); c.fillStyle = "#17283b"; c.fillText(o[1], xc + 12, 348); xc += 12 + c.measureText(o[1]).width + 18;
    });
    c.strokeStyle = "rgba(42,93,143,.8)"; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(xc, 344); c.lineTo(xc + 22, 344); c.stroke(); c.setLineDash([]);
    c.fillText("R = R₀A^⅓", xc + 28, 348);
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Hạt nhân ", "Nucleus of ") + MP.t(dv[3], dv[4]), 16, 22, 390);
    c.fillStyle = "#8995a2"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(cam.phang ? MP.t("Hình phẳng (2D)", "Flat view (2D)") : MP.t("Kéo trên hình để xoay", "Drag the picture to rotate"), 16, 38, 390);
    // kí hiệu hạt nhân
    const x = 430;
    MP.bong(c); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x - 10, 16, 200, 112, 12); c.fill(); MP.bong(c, 0); c.strokeStyle = "#d5dee8"; c.stroke();
    c.fillStyle = "#0f2a44"; c.font = "700 56px Cambria, 'Times New Roman', serif"; c.textAlign = "left";
    const rongKi = c.measureText(dv[0]).width;
    c.fillText(dv[0], x + 70, 96);
    c.font = "700 22px Cambria, 'Times New Roman', serif"; c.textAlign = "right";
    c.fillStyle = "#2a5d8f"; c.fillText(String(A), x + 64, 56);
    c.fillStyle = "#c8441b"; c.fillText(String(Z), x + 64, 104);
    c.textAlign = "left"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(MP.t("A: số khối", "A: mass number"), x + 78 + rongKi, 52, 110 - rongKi);
    c.fillText(MP.t("Z: số proton", "Z: proton number"), x + 78 + rongKi, 104, 110 - rongKi);
    // số liệu
    const dong = [[MP.t("Số proton", "Protons") + " Z", String(Z)], [MP.t("Số nơtron", "Neutrons") + " N = A − Z", String(N)],
      [MP.t("Điện tích", "Charge") + " Q = Ze", f(Z * E * 1e19, 1) + "·10⁻¹⁹ C"], [MP.t("Bán kính", "Radius") + " R", f(R, 2) + " fm"]];
    dong.forEach(function (o, i) {
      c.fillStyle = "#5b6b7a"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(o[0], x - 10, 158 + i * 26, 120);
      c.fillStyle = "#0f2a44"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(o[1], x + 190, 158 + i * 26, 76);
    });
    c.textAlign = "left";
    soLieu();
  }
  function tinh() {
    const dv = chon(), Z = dv[1], A = dv[2], R = R0 * Math.cbrt(A), V = 4 / 3 * Math.PI * Math.pow(R * 1e-15, 3), m = A * U;
    return { Z: Z, A: A, N: A - Z, R: R, V: V, rho: m / V, ten: dv };
  }
  function soLieu() {
    const s = tinh();
    $("so-lieu").innerHTML = "<div><small>A</small><b>" + s.A + "</b></div><div><small>Z / N</small><b>" + s.Z + " / " + s.N + "</b></div>" +
      "<div><small>R = 1,2·A^⅓".replace(",", MP.ngu() === "en" ? "." : ",") + "</small><b>" + f(s.R, 2) + " fm</b></div>" +
      "<div><small>" + MP.t("Khối lượng riêng", "Density") + " ≈ Au/V</small><b>" + f(s.rho / 1e17, 2) + "·10¹⁷ kg/m³</b></div>";
  }
  function doThi() {
    const d = [[0, 0], [7, 7 * R0]];
    const cac = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    if (du.length) cac.push({ kieu: "diem", diem: du.map(function (z) { return [Math.cbrt(z.A), z.R]; }), mau: "#c8441b", r: 5 });
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 206 }, { xMin: 0, xMax: 7, yMin: 0, yMax: 8.4, soLeX: 0, soLeY: 0, tenX: "A^⅓", tenY: "R (fm)" }, cac);
    let vi = "Đồ thị R theo A^⅓ là đường thẳng qua gốc, hệ số góc R₀ = 1,2 fm. Ghi số đo vài hạt nhân để kiểm chứng.";
    let en = "R against A^⅓ is a straight line through the origin with gradient R₀ = 1.2 fm. Record a few nuclei to check.";
    if (du.length >= 2) {
      const a = du[0], b = du[du.length - 1];
      vi = "R/A^⅓ của " + a.ki + " và " + b.ki + ": " + MP.so(a.R / Math.cbrt(a.A), 2) + " fm và " + MP.so(b.R / Math.cbrt(b.A), 2) + " fm, bằng nhau. Khối lượng riêng mọi hạt nhân đều khoảng 2,3·10¹⁷ kg/m³.";
      en = "R/A^⅓ for " + a.ki + " and " + b.ki + ": " + (a.R / Math.cbrt(a.A)).toFixed(2) + " fm and " + (b.R / Math.cbrt(b.A)).toFixed(2) + " fm, the same. Every nucleus has a density of about 2.3×10¹⁷ kg/m³.";
    }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), z.ki, String(z.Z), String(z.N), String(z.A), f(z.R, 2), f(z.rho / 1e17, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function ghi() { const s = tinh(); du.push({ ki: s.ten[0] + "-" + s.A, Z: s.Z, N: s.N, A: s.A, R: s.R, rho: s.rho }); bang(); }
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("dv").addEventListener("change", function () { dung(); ve(0); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nut2D(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 360); ctxDt = MP.ve(dt, 640, 260); doThi(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  dung(); nut2D(); bang(); requestAnimationFrame(chay);
})();
