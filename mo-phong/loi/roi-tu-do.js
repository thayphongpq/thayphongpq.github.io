/* Phần tính toán của mô phỏng "Rơi tự do – Đo gia tốc rơi tự do" (Vật lí 10, Bài 10, 11).
   Không có lực cản: s = g·t²/2  →  t = √(2s/g).
   Có lực cản không khí (quả bóng bàn): m·dv/dt = m·g − k·v², k = ½·ρ·Cd·S; giải số bằng Runge–Kutta bậc 4. */
(function (goc, tao) { if (typeof module === "object" && module.exports) module.exports = tao(); else goc.RoiTuDo = tao(); })(this, function () {
  "use strict";
  const VAT = {
    bi: { m: 0.0165, d: 0.016, cd: 0.47 },   // bi thép đường kính 16 mm (khoảng 16,5 g)
    bong: { m: 0.0027, d: 0.040, cd: 0.47 }  // bóng bàn đường kính 40 mm, 2,7 g
  };
  const RHO = 1.2; // khối lượng riêng không khí (kg/m³)
  function heSoCan(vat) { return 0.5 * RHO * vat.cd * Math.PI * vat.d * vat.d / 4; }
  function tKhongCan(s, g) { return Math.sqrt(2 * s / g); }
  /* Trạng thái sau thời gian t (đã rơi được quãng y, tốc độ v); coCan = false thì dùng công thức chính xác */
  function trangThai(t, g, vat, coCan) {
    if (!coCan) return { y: g * t * t / 2, v: g * t };
    const kM = heSoCan(vat) / vat.m, h = 1e-4;
    let y = 0, v = 0, tt = 0;
    const f = function (vv) { return g - kM * vv * vv; };
    while (tt < t - 1e-12) {
      const dt = Math.min(h, t - tt);
      const k1v = f(v), k1y = v;
      const k2v = f(v + dt / 2 * k1v), k2y = v + dt / 2 * k1v;
      const k3v = f(v + dt / 2 * k2v), k3y = v + dt / 2 * k2v;
      const k4v = f(v + dt * k3v), k4y = v + dt * k3v;
      v += dt / 6 * (k1v + 2 * k2v + 2 * k3v + k4v);
      y += dt / 6 * (k1y + 2 * k2y + 2 * k3y + k4y);
      tt += dt;
    }
    return { y: y, v: v };
  }
  /* Thời gian rơi hết quãng s (tìm bằng chia đôi) */
  function thoiGianRoi(s, g, vat, coCan) {
    if (!coCan) return tKhongCan(s, g);
    let a = 0, b = 2 * tKhongCan(s, g) + 1;
    for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (trangThai(m, g, vat, true).y < s) a = m; else b = m; }
    return (a + b) / 2;
  }
  function gTuPhepDo(s, t) { return 2 * s / (t * t); }
  /* Giá trị trung bình, sai số tuyệt đối trung bình, sai số tỉ đối (%) – theo cách tính của SGK Vật lí 10 Bài 3 */
  function saiSo(ds) {
    const n = ds.length, tb = ds.reduce(function (a, b) { return a + b; }, 0) / n;
    const d = ds.reduce(function (a, b) { return a + Math.abs(b - tb); }, 0) / n;
    return { tb: tb, d: d, tiDoi: d / tb * 100 };
  }
  return { VAT: VAT, heSoCan: heSoCan, tKhongCan: tKhongCan, trangThai: trangThai, thoiGianRoi: thoiGianRoi, gTuPhepDo: gTuPhepDo, saiSo: saiSo };
});
