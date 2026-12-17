/* Phần tính toán của mô phỏng "Hiện tượng phóng xạ" (Vật lí 12, Bài 23).
   Định luật phóng xạ: N = N0·e^(−λt) = N0·2^(−t/T), λ = ln2/T; độ phóng xạ H = λN.
   Mô phỏng ngẫu nhiên: trong khoảng dt mỗi hạt nhân chưa phân rã có xác suất p = 1 − e^(−λ·dt) phân rã. */
(function (goc, tao) { if (typeof module === "object" && module.exports) module.exports = tao(); else goc.PhongXa = tao(); })(this, function () {
  "use strict";
  /* Chu kì bán rã theo số liệu hạt nhân (làm tròn) */
  const CHAT = [
    { ma: "i131", ten: "Iodine-131", me: "¹³¹₅₃I", con: "¹³¹₅₄Xe", loai: "β⁻", T: 8.02, dv: "ngày", dvEn: "days" },
    { ma: "rn222", ten: "Radon-222", me: "²²²₈₆Rn", con: "²¹⁸₈₄Po", loai: "α", T: 3.82, dv: "ngày", dvEn: "days" },
    { ma: "co60", ten: "Cobalt-60", me: "⁶⁰₂₇Co", con: "⁶⁰₂₈Ni", loai: "β⁻", T: 5.27, dv: "năm", dvEn: "years" },
    { ma: "c14", ten: "Carbon-14", me: "¹⁴₆C", con: "¹⁴₇N", loai: "β⁻", T: 5730, dv: "năm", dvEn: "years" }
  ];
  function lambda(T) { return Math.LN2 / T; }
  function nConLai(N0, T, t) { return N0 * Math.pow(2, -t / T); }
  function xacSuat(T, dt) { return 1 - Math.exp(-lambda(T) * dt); }
  /* Một bước: mảng conLai[i] = true nếu hạt nhân i chưa phân rã; trả về số hạt vừa phân rã */
  function buoc(conLai, T, dt, ngauNhien) {
    const p = xacSuat(T, dt), r = ngauNhien || Math.random; let n = 0;
    for (let i = 0; i < conLai.length; i++) if (conLai[i] && r() < p) { conLai[i] = false; n++; }
    return n;
  }
  return { CHAT: CHAT, lambda: lambda, nConLai: nConLai, xacSuat: xacSuat, buoc: buoc };
});
