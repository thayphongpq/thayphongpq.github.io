/* Phần tính toán cho mô phỏng "Lực và chuyển động: 8 tình huống ΣF = ma" (Vật lí 10, Bài 15–20).
   Mỗi hàm trả về các lực (N), gia tốc (m/s²) theo định luật II Newton. Kiểm tra: node cong-cu/kiem-mo-phong.js */
(function (goc, tao) { if (typeof module === "object" && module.exports) module.exports = tao(); else goc.LucCD = tao(); })(this, function () {
  "use strict";
  const L = { g: 9.8 };
  const rad = function (d) { return d * Math.PI / 180; };

  /* 1. Vật nằm yên trên mặt ngang, đặt thêm n tấm 1 kg: N = (m + n)·g. */
  L.apLuc = function (m, n, g) { g = g || L.g; const P = (m + n) * g; return { P: P, N: P, a: 0 }; };

  /* 2. Kéo vật trên sàn có ma sát bằng lực F nằm ngang.
     Khi đang kéo: a = (F − μmg)/m nếu F > μmg, ngược lại vật đứng yên (ma sát nghỉ = F).
     Bỏ lực kéo khi vật đang chạy: a = −μg cho tới khi dừng. */
  L.keoNgang = function (m, F, mu, g) {
    g = g || L.g; const N = m * g, Fms = mu * N;
    if (F <= Fms) return { N: N, P: N, Fms: F, a: 0, dungYen: true };
    return { N: N, P: N, Fms: Fms, a: (F - Fms) / m, dungYen: false };
  };
  L.hamNgang = function (mu, g) { return mu * (g || L.g); };

  /* 3. Mặt phẳng nghiêng góc θ, hệ số ma sát μ (μ = 0: nhẵn).
     N = mg·cosθ. Trượt xuống khi tanθ > μ: a = g(sinθ − μcosθ); ngược lại đứng yên, ma sát nghỉ = mg·sinθ. */
  L.mpNghieng = function (m, theta, mu, g) {
    g = g || L.g; const t = rad(theta), P = m * g, N = P * Math.cos(t), Px = P * Math.sin(t);
    if (Px <= mu * N + 1e-12) return { P: P, N: N, Px: Px, Fms: Px, a: 0, dungYen: true };
    return { P: P, N: N, Px: Px, Fms: mu * N, a: (Px - mu * N) / m, dungYen: false };
  };

  /* 4. Lực kéo F hợp với phương ngang góc α (hướng lên): N = mg − F·sinα (không âm).
     a = (F·cosα − μN)/m nếu dương, ngược lại đứng yên. */
  L.keoXien = function (m, F, alpha, mu, g) {
    g = g || L.g; const t = rad(alpha), P = m * g, Fx = F * Math.cos(t), Fy = F * Math.sin(t);
    const N = Math.max(0, P - Fy), Fmax = mu * N;
    if (Fx <= Fmax) return { P: P, N: N, Fx: Fx, Fy: Fy, Fms: Fx, a: 0, dungYen: true };
    return { P: P, N: N, Fx: Fx, Fy: Fy, Fms: Fmax, a: (Fx - Fmax) / m, dungYen: false };
  };

  /* 5. Hai vật m1 (sau), m2 (trước) nối dây nhẹ, lực F kéo m2, cùng hệ số ma sát μ.
     a = (F − μ(m1 + m2)g)/(m1 + m2);  dây kéo m1: T = m1(a + μg). */
  L.haiVat = function (m1, m2, F, mu, g) {
    g = g || L.g; const M = m1 + m2, Fms = mu * M * g;
    if (F <= Fms) return { a: 0, T: Math.max(0, F - mu * m2 * g), Fms1: mu * m1 * g, Fms2: mu * m2 * g, dungYen: true };
    const a = (F - Fms) / M;
    return { a: a, T: m1 * (a + mu * g), Fms1: mu * m1 * g, Fms2: mu * m2 * g, dungYen: false };
  };

  /* 6. Máy Atwood: hai vật m1, m2 treo hai đầu dây qua ròng rọc nhẹ.
     a = |m2 − m1|·g/(m1 + m2);  T = 2·m1·m2·g/(m1 + m2). Dấu a > 0: m2 đi xuống. */
  L.atwood = function (m1, m2, g) {
    g = g || L.g; return { a: (m2 - m1) * g / (m1 + m2), T: 2 * m1 * m2 * g / (m1 + m2), P1: m1 * g, P2: m2 * g };
  };

  /* 7. Người đứng trong thang máy, gia tốc a (chiều dương hướng lên): N = m(g + a). */
  L.thangMay = function (m, a, g) { g = g || L.g; return { P: m * g, N: m * (g + a), a: a }; };

  /* 8. Ép vật vào tường thẳng đứng bằng lực F nằm ngang: N = F.
     Đứng yên khi μ·F ≥ mg (ma sát nghỉ = mg); F tối thiểu = mg/μ. Nếu trượt: a = g − μF/m (hướng xuống). */
  L.epTuong = function (m, F, mu, g) {
    g = g || L.g; const P = m * g, N = F, Fmax = mu * N, Fmin = P / mu;
    if (Fmax >= P - 1e-9) return { P: P, N: N, Fms: P, Fmin: Fmin, a: 0, dungYen: true };
    return { P: P, N: N, Fms: Fmax, Fmin: Fmin, a: (P - Fmax) / m, dungYen: false };
  };
  return L;
});
