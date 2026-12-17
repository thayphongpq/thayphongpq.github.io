/* Phần tính toán của mô phỏng "Dao động điều hoà" (Vật lí 11, Bài 1, 2, 3).
   x = A·cos(ωt + φ);  v = −ωA·sin(ωt + φ);  a = −ω²A·cos(ωt + φ) = −ω²x;  ω = 2π/T = 2πf. */
(function (goc, tao) { if (typeof module === "object" && module.exports) module.exports = tao(); else goc.DaoDong = tao(); })(this, function () {
  "use strict";
  function omega(T) { return 2 * Math.PI / T; }
  function x(A, T, phi, t) { return A * Math.cos(omega(T) * t + phi); }
  function v(A, T, phi, t) { return -omega(T) * A * Math.sin(omega(T) * t + phi); }
  function a(A, T, phi, t) { const w = omega(T); return -w * w * A * Math.cos(w * t + phi); }
  function vMax(A, T) { return omega(T) * A; }
  function aMax(A, T) { const w = omega(T); return w * w * A; }
  /* Pha ban đầu viết theo π: 0, π/6, −π/3, π, ... (bội số của π/6) */
  function phaChu(phi) {
    let k = Math.round(phi / (Math.PI / 6));
    while (k > 6) k -= 12; while (k <= -6) k += 12;
    if (k === 0) return "0";
    if (k === 6) return "π";
    const g = function (p, q) { return q ? g(q, p % q) : p; }, u = g(Math.abs(k), 6);
    const tu = Math.abs(k) / u, mau = 6 / u;
    return (k < 0 ? "−" : "") + (tu === 1 ? "" : tu) + "π" + (mau === 1 ? "" : "/" + mau);
  }
  return { omega: omega, x: x, v: v, a: a, vMax: vMax, aMax: aMax, phaChu: phaChu };
});
