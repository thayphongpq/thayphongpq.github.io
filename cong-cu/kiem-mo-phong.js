/* Kiểm tra phần vật lí của các mô phỏng tự viết (mo-phong/loi/*.js).
   Chạy: node cong-cu/kiem-mo-phong.js  — in "ĐẠT" hoặc "LỖI" cho từng phép thử. */
"use strict";
const path = require("path");
const goc = path.join(__dirname, "..", "mo-phong", "loi");
const R = require(path.join(goc, "roi-tu-do.js"));
const D = require(path.join(goc, "dao-dong.js"));
const P = require(path.join(goc, "phong-xa.js"));
let loi = 0;
function kiem(ten, dk, chiTiet) { console.log((dk ? "ĐẠT " : "LỖI ") + ten + (chiTiet ? "  (" + chiTiet + ")" : "")); if (!dk) loi++; }
const gan = function (a, b, e) { return Math.abs(a - b) <= e; };

// Rơi tự do
const g = 9.78;
for (const s of [0.1, 0.5, 0.9]) {
  const t = R.thoiGianRoi(s, g, R.VAT.bi, false);
  kiem("Rơi trong chân không s = " + s + " m: t = √(2s/g)", gan(t, Math.sqrt(2 * s / g), 1e-12), t.toFixed(5) + " s");
  kiem("g tính lại từ s, t đúng bằng g", gan(R.gTuPhepDo(s, t), g, 1e-9));
}
{
  // RK4 khi k = 0 phải khớp công thức
  const vatKhongCan = { m: 1, d: 0, cd: 0 }, t = 0.3;
  const tt = R.trangThai(t, g, vatKhongCan, true);
  kiem("RK4 không lực cản khớp y = gt²/2, v = gt", gan(tt.y, g * t * t / 2, 1e-9) && gan(tt.v, g * t, 1e-9));
  const tBi = R.thoiGianRoi(0.9, g, R.VAT.bi, true), tBong = R.thoiGianRoi(0.9, g, R.VAT.bong, true), t0 = R.tKhongCan(0.9, g);
  kiem("Có lực cản: rơi lâu hơn, bóng bàn lâu hơn bi thép", tBong > tBi && tBi > t0, "t0 = " + t0.toFixed(4) + ", bi = " + tBi.toFixed(4) + ", bóng = " + tBong.toFixed(4));
  const vGioiHan = Math.sqrt(R.VAT.bong.m * g / R.heSoCan(R.VAT.bong));
  kiem("Bóng bàn tiến tới tốc độ giới hạn √(mg/k)", gan(R.trangThai(20, g, R.VAT.bong, true).v, vGioiHan, 1e-3), vGioiHan.toFixed(2) + " m/s");
  const ss = R.saiSo([9.7, 9.8, 9.9]);
  kiem("Sai số: ḡ = 9,8; Δg = 0,0667", gan(ss.tb, 9.8, 1e-12) && gan(ss.d, 0.2 / 3, 1e-12));
}

// Dao động điều hoà
{
  const A = 6, T = 2, phi = Math.PI / 3, h = 1e-6;
  let maxV = 0, maxA = 0, maxE = 0;
  const w = D.omega(T), E0 = 0.5 * w * w * A * A;
  for (let i = 0; i <= 400; i++) {
    const t = i * 0.01;
    const vSo = (D.x(A, T, phi, t + h) - D.x(A, T, phi, t - h)) / (2 * h);
    maxV = Math.max(maxV, Math.abs(vSo - D.v(A, T, phi, t)));
    maxA = Math.max(maxA, Math.abs(D.a(A, T, phi, t) + w * w * D.x(A, T, phi, t)));
    const E = 0.5 * D.v(A, T, phi, t) ** 2 + 0.5 * w * w * D.x(A, T, phi, t) ** 2;
    maxE = Math.max(maxE, Math.abs(E - E0) / E0);
  }
  kiem("v(t) bằng đạo hàm số của x(t)", maxV < 1e-5, "sai lệch lớn nhất " + maxV.toExponential(1));
  kiem("a = −ω²x", maxA < 1e-9);
  kiem("Cơ năng (trên một đơn vị khối lượng) không đổi", maxE < 1e-12);
  kiem("x(T) = x(0): tuần hoàn với chu kì T", gan(D.x(A, T, phi, T), D.x(A, T, phi, 0), 1e-12));
  kiem("vmax = ωA, amax = ω²A", gan(D.vMax(A, T), w * A, 1e-12) && gan(D.aMax(A, T), w * w * A, 1e-12));
  kiem("Viết pha theo π", D.phaChu(-Math.PI / 3) === "−π/3" && D.phaChu(Math.PI) === "π" && D.phaChu(0) === "0" && D.phaChu(5 * Math.PI / 6) === "5π/6");
}

// Phóng xạ
{
  kiem("N(T) = N0/2, N(2T) = N0/4", gan(P.nConLai(1000, 8.02, 8.02), 500, 1e-9) && gan(P.nConLai(1000, 8.02, 16.04), 250, 1e-9));
  kiem("λ = ln2/T", gan(P.lambda(5730), Math.LN2 / 5730, 1e-15));
  // Monte Carlo: trung bình nhiều lần chạy tại t = T phải gần N0/2 (sai lệch < 2 %); bước nhỏ hay lớn đều đúng
  let tong = 0; const lan = 200, N0 = 2500;
  for (let k = 0; k < lan; k++) {
    const m = new Array(N0).fill(true); const T = 3.82;
    for (let i = 0; i < 37; i++) P.buoc(m, T, T / 37);
    tong += m.filter(Boolean).length;
  }
  const tb = tong / lan;
  kiem("Mô phỏng ngẫu nhiên: N tại t = T ≈ N0/2", Math.abs(tb - N0 / 2) / (N0 / 2) < 0.02, "trung bình " + tb.toFixed(1) + " / " + N0 / 2);
  let tong2 = 0;
  for (let k = 0; k < lan; k++) { const m = new Array(N0).fill(true); P.buoc(m, 1, 2); tong2 += m.filter(Boolean).length; }
  kiem("Một bước dài 2T cho N ≈ N0/4", Math.abs(tong2 / lan - N0 / 4) / (N0 / 4) < 0.02, (tong2 / lan).toFixed(1));
}

console.log(loi ? "\nCó " + loi + " phép thử LỖI." : "\nTất cả phép thử ĐẠT.");
process.exitCode = loi ? 1 : 0;
