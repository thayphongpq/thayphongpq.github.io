/* Phần tính toán cho các mô phỏng Vật lí 10 tự viết (Kết nối tri thức).
   Mỗi nhóm hàm ghi rõ công thức dùng. Kiểm tra: node cong-cu/kiem-mo-phong.js */
(function (goc, tao) { if (typeof module === "object" && module.exports) module.exports = tao(); else goc.CoHoc10 = tao(); })(this, function () {
  "use strict";
  const C = {};

  /* Bài 6 – Đo tốc độ: viên bi lăn không trượt trên máng nghiêng góc α, thả nghỉ tại x = 0.
     Bi đặc lăn không trượt: a = (5/7)·g·sinα. x = a·t²/2, v = √(2a·x).
     Bi chắn tia sáng khi tâm bi cách cổng ≤ d/2  →  Δt = t(x + d/2) − t(x − d/2). */
  C.aLan = function (g, alpha) { return 5 / 7 * g * Math.sin(alpha); };
  C.tToi = function (x, a) { return x <= 0 ? 0 : Math.sqrt(2 * x / a); };
  C.vTai = function (x, a) { return Math.sqrt(2 * a * Math.max(0, x)); };
  C.tChan = function (x, d, a) { return C.tToi(x + d / 2, a) - C.tToi(x - d / 2, a); };

  /* Bài 8, 9 – Chuyển động thẳng biến đổi đều: v = v0 + a·t; d = v0·t + a·t²/2; v² − v0² = 2a·d. */
  C.vBdd = function (v0, a, t) { return v0 + a * t; };
  C.dBdd = function (v0, a, t) { return v0 * t + 0.5 * a * t * t; };

  /* Bài 15 – Định luật 2 Newton: xe khối lượng M trên đệm khí, kéo bằng dây qua ròng rọc nhẹ bởi vật treo m.
     Hệ (M + m) chịu lực kéo m·g (bỏ qua ma sát, khối lượng ròng rọc và dây): a = m·g / (M + m). */
  C.aNewton = function (M, m, g) { return m * g / (M + m); };

  /* Bài 18 – Ma sát trên mặt phẳng nghiêng: khối gỗ trượt khi tanα > μ.
     a = g(sinα − μ·cosα); từ quãng đường s và thời gian t: μ = tanα − 2s / (g·t²·cosα). */
  C.aNghieng = function (g, alpha, mu) { return Math.max(0, g * (Math.sin(alpha) - mu * Math.cos(alpha))); };
  C.muTuPhepDo = function (g, alpha, s, t) { return Math.tan(alpha) - 2 * s / (g * t * t * Math.cos(alpha)); };

  /* Bài 33 – Định luật Hooke: F = k·Δl; treo vật m cân bằng: k·Δl = m·g. */
  C.dlHooke = function (m, g, k) { return m * g / k; };

  /* Bài 26 – Con lắc đơn (dây nhẹ, góc lệch bất kì): θ'' = −(g/L)·sinθ − c·θ' (c: hệ số cản tuỳ chọn).
     Giải bằng Runge–Kutta 4. Thế năng mốc ở vị trí thấp nhất: Wt = m·g·L(1 − cosθ); Wđ = ½·m·(L·θ')². */
  C.buocConLac = function (th, om, L, g, c, h) {
    function f(a, b) { return [b, -(g / L) * Math.sin(a) - c * b]; }
    const k1 = f(th, om), k2 = f(th + h / 2 * k1[0], om + h / 2 * k1[1]),
      k3 = f(th + h / 2 * k2[0], om + h / 2 * k2[1]), k4 = f(th + h * k3[0], om + h * k3[1]);
    return [th + h / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]), om + h / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])];
  };
  C.nangLuong = function (th, om, m, L, g) {
    const wt = m * g * L * (1 - Math.cos(th)), wd = 0.5 * m * L * L * om * om;
    return { wt: wt, wd: wd, w: wt + wd };
  };

  /* Bài 29, 30 – Va chạm trên đệm khí (một chiều). Hệ số phục hồi e: 1 = đàn hồi, 0 = mềm (hai xe dính nhau).
     v1' = (m1v1 + m2v2 − m2·e·(v1 − v2)) / (m1 + m2);  v2' = (m1v1 + m2v2 + m1·e·(v1 − v2)) / (m1 + m2). */
  C.vaCham = function (m1, v1, m2, v2, e) {
    const p = m1 * v1 + m2 * v2, M = m1 + m2;
    return [(p - m2 * e * (v1 - v2)) / M, (p + m1 * e * (v1 - v2)) / M];
  };

  /* Bài 31, 32 – Chuyển động tròn đều: ω = 2π/T, v = ω·r, a_ht = v²/r = ω²·r, F_ht = m·a_ht. */
  C.tron = function (r, T, m) {
    const w = 2 * Math.PI / T, v = w * r;
    return { w: w, v: v, aht: v * v / r, fht: m * v * v / r };
  };

  /* Bài 3 – Sai số: giá trị trung bình, sai số ngẫu nhiên ΔĀ = trung bình |Ai − Ā|, sai số dụng cụ (nửa độ chia nhỏ nhất),
     sai số tuyệt đối ΔA = ΔĀ + ΔA_dc; sai số tỉ đối δA = ΔA/Ā·100 %. */
  C.saiSo = function (ds, dc) {
    const n = ds.length, tb = ds.reduce(function (s, x) { return s + x; }, 0) / n;
    const nn = ds.reduce(function (s, x) { return s + Math.abs(x - tb); }, 0) / n, d = nn + dc;
    return { tb: tb, nn: nn, dc: dc, d: d, tiDoi: d / tb * 100 };
  };
  return C;
});
