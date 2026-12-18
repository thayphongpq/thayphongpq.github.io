/* Phần tính toán của mô phỏng "Cấu trúc của chất. Sự chuyển thể" (Vật lí 12, Bài 1).
   Đun nóng m (kg) nước đá từ t0 (°C) bằng bếp công suất P (W), bỏ qua hao phí: nhiệt lượng nhận được Q = P·t.
   Số liệu SGK Vật lí 12 (Kết nối tri thức): c nước đá 2100, c nước 4180, c hơi nước 2010 J/(kg·K);
   nhiệt nóng chảy riêng λ = 3,34·10⁵ J/kg; nhiệt hoá hơi riêng L = 2,26·10⁶ J/kg (ở 100 °C, áp suất 1 atm). */
(function (goc, tao) { if (typeof module === "object" && module.exports) module.exports = tao(); else goc.ChuyenThe = tao(); })(this, function () {
  "use strict";
  const C_DA = 2100, C_NUOC = 4180, C_HOI = 2010, LAMBDA = 3.34e5, L_HOI = 2.26e6, T_NC = 0, T_SOI = 100;

  /* Các mốc nhiệt lượng (J) tính từ lúc bắt đầu đun. */
  function moc(m, t0) {
    const q1 = m * C_DA * (T_NC - t0);          // nước đá t0 → 0 °C
    const q2 = q1 + m * LAMBDA;                  // nóng chảy hết
    const q3 = q2 + m * C_NUOC * (T_SOI - T_NC); // nước 0 → 100 °C
    const q4 = q3 + m * L_HOI;                   // hoá hơi hết
    return [q1, q2, q3, q4];
  }

  /* Trạng thái sau khi nhận nhiệt lượng Q: nhiệt độ, phần nóng chảy, phần hoá hơi, giai đoạn 0–4. */
  function trangThai(m, t0, Q) {
    const k = moc(m, t0);
    if (Q <= k[0]) return { t: t0 + Q / (m * C_DA), long: 0, hoi: 0, gd: 0 };
    if (Q <= k[1]) return { t: T_NC, long: (Q - k[0]) / (m * LAMBDA), hoi: 0, gd: 1 };
    if (Q <= k[2]) return { t: T_NC + (Q - k[1]) / (m * C_NUOC), long: 1, hoi: 0, gd: 2 };
    if (Q <= k[3]) return { t: T_SOI, long: 1, hoi: (Q - k[2]) / (m * L_HOI), gd: 3 };
    return { t: T_SOI + (Q - k[3]) / (m * C_HOI), long: 1, hoi: 1, gd: 4 };
  }

  /* Thời gian (s) đun từ đầu đến khi nhận đủ nhiệt lượng Q với công suất P. */
  function thoiGian(Q, P) { return Q / P; }

  /* Đọc nhiệt kế điện tử độ phân giải 0,1 °C (làm tròn tới vạch gần nhất). */
  function docNhietKe(t) { return Math.round(t * 10) / 10; }

  /* Tính nhiệt chuyển thể riêng từ phép đo: λ = P·Δt / m. */
  function nhietRieng(P, dt, m) { return P * dt / m; }

  return { C_DA: C_DA, C_NUOC: C_NUOC, C_HOI: C_HOI, LAMBDA: LAMBDA, L_HOI: L_HOI, moc: moc, trangThai: trangThai, thoiGian: thoiGian, docNhietKe: docNhietKe, nhietRieng: nhietRieng };
});
