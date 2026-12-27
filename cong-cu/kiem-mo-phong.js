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

// Cơ học 10 (loi/co-hoc-10.js)
{
  const C = require(path.join(goc, "co-hoc-10.js")), g = 9.78;
  const a = C.aLan(g, 10 * Math.PI / 180);
  kiem("Bi lăn: a = 5/7·g·sinα", gan(a, 5 / 7 * g * Math.sin(Math.PI / 18), 1e-12), a.toFixed(4) + " m/s²");
  const dt = C.tChan(0.5, 0.02, a);
  kiem("Bài 6: d/Δt ≈ tốc độ tức thời tại cổng (lệch < 0,1 %)", Math.abs(0.02 / dt - C.vTai(0.5, a)) / C.vTai(0.5, a) < 1e-3, (0.02 / dt).toFixed(4) + " / " + C.vTai(0.5, a).toFixed(4));
  kiem("Bài 6: tốc độ TB giữa hai cổng = s/t, bằng (vA + vB)/2", gan(0.4 / (C.tToi(0.6, a) - C.tToi(0.2, a)), (C.vTai(0.2, a) + C.vTai(0.6, a)) / 2, 1e-9));
  // biến đổi đều: diện tích dưới v–t (tích phân số) = độ dịch chuyển; v² − v0² = 2ad
  let dien = 0; const v0 = 3, ac = -0.8, T = 6, n = 6000;
  for (let i = 0; i < n; i++) dien += C.vBdd(v0, ac, (i + 0.5) * T / n) * T / n;
  kiem("Bài 8, 9: diện tích dưới đồ thị v–t = độ dịch chuyển", gan(dien, C.dBdd(v0, ac, T), 1e-9), dien.toFixed(4) + " m");
  kiem("Bài 9: v² − v0² = 2ad", gan(C.vBdd(v0, ac, T) ** 2 - v0 * v0, 2 * ac * C.dBdd(v0, ac, T), 1e-9));
  kiem("Bài 15: a = mg/(M+m); F = (M+m)a", gan(C.aNewton(0.4, 0.05, g) * 0.45, 0.05 * g, 1e-12));
  const al = 30 * Math.PI / 180, mu = 0.25, an = C.aNghieng(g, al, mu), tn = Math.sqrt(2 * 0.8 / an);
  kiem("Bài 18: tính lại μ từ s, t đúng bằng μ", gan(C.muTuPhepDo(g, al, 0.8, tn), mu, 1e-9), an.toFixed(3) + " m/s²");
  kiem("Bài 18: tanα < μ thì vật đứng yên", C.aNghieng(g, 10 * Math.PI / 180, 0.3) === 0);
  kiem("Bài 33: Δl = mg/k", gan(C.dlHooke(0.2, g, 40), 0.0489, 1e-4));
  // con lắc: không cản thì cơ năng bảo toàn; góc nhỏ thì T ≈ 2π√(L/g)
  let th = 0.1, om = 0, tg = 0, lanQua = 0, tQua = [];
  const L = 1, h = 1e-3, E0 = C.nangLuong(th, om, 1, L, g).w; let lechE = 0;
  while (tg < 10) { const truoc = th; [th, om] = C.buocConLac(th, om, L, g, 0, h); tg += h; lechE = Math.max(lechE, Math.abs(C.nangLuong(th, om, 1, L, g).w - E0) / E0); if (truoc > 0 && th <= 0) tQua.push(tg); }
  const Tdo = (tQua[tQua.length - 1] - tQua[0]) / (tQua.length - 1);
  kiem("Bài 26: không ma sát, cơ năng bảo toàn (lệch < 1e-6)", lechE < 1e-6, lechE.toExponential(1));
  kiem("Con lắc góc nhỏ: T ≈ 2π√(L/g)", Math.abs(Tdo - 2 * Math.PI * Math.sqrt(L / g)) / Tdo < 2e-3, Tdo.toFixed(4) + " s");
  th = 0.5; om = 0; for (let i = 0; i < 5000; i++) [th, om] = C.buocConLac(th, om, L, g, 0.3, h);
  kiem("Có cản: cơ năng giảm", C.nangLuong(th, om, 1, L, g).w < C.nangLuong(0.5, 0, 1, L, g).w * 0.5);
  for (const e of [0, 0.5, 1]) {
    const v = C.vaCham(0.3, 0.6, 0.5, -0.2, e);
    kiem("Bài 29, 30: e = " + e + " bảo toàn động lượng", gan(0.3 * v[0] + 0.5 * v[1], 0.3 * 0.6 + 0.5 * -0.2, 1e-12), v.map(function (x) { return x.toFixed(3); }).join(", "));
  }
  const ve = C.vaCham(0.3, 0.6, 0.5, -0.2, 1);
  kiem("Va chạm đàn hồi bảo toàn động năng", gan(0.3 * ve[0] ** 2 + 0.5 * ve[1] ** 2, 0.3 * 0.36 + 0.5 * 0.04, 1e-12));
  const ct = C.tron(0.5, 2, 0.2);
  kiem("Bài 31, 32: a_ht = ω²r = v²/r", gan(ct.aht, ct.w * ct.w * 0.5, 1e-12), ct.aht.toFixed(3) + " m/s²");
  const ss = C.saiSo([2.1, 2.3, 2.2], 0.05);
  kiem("Bài 3: Ā = 2,2; ΔĀ = 0,0667; ΔA = ΔĀ + ΔA_dc", gan(ss.tb, 2.2, 1e-12) && gan(ss.nn, 0.2 / 3, 1e-12) && gan(ss.d, 0.2 / 3 + 0.05, 1e-12));
}

// Cấu trúc chất, sự chuyển thể (Vật lí 12, Bài 1)
{
  const CT = require(path.join(goc, "chuyen-the.js"));
  const m = 0.1, t0 = -20, P = 200, k = CT.moc(m, t0);
  kiem("Nước đá −20 → 0 °C cần mcΔt = 4200 J", gan(k[0], 4200, 1e-9));
  kiem("Nóng chảy 100 g cần mλ = 33 400 J", gan(k[1] - k[0], 33400, 1e-9));
  kiem("Nước 0 → 100 °C cần 41 800 J", gan(k[2] - k[1], 41800, 1e-9));
  kiem("Hoá hơi 100 g cần mL = 226 000 J", gan(k[3] - k[2], 226000, 1e-6));
  const giua = CT.trangThai(m, t0, (k[0] + k[1]) / 2);
  kiem("Giữa lúc nóng chảy: 0 °C, tan một nửa", giua.t === 0 && gan(giua.long, 0.5, 1e-12) && giua.gd === 1);
  const sau = CT.trangThai(m, t0, k[1] + 0.1 * 4180 * 25);
  kiem("Nước nhận thêm 10 450 J: 25 °C", gan(sau.t, 25, 1e-9) && sau.gd === 2);
  const dtNc = CT.thoiGian(k[1], P) - CT.thoiGian(k[0], P);
  kiem("Bếp 200 W: nóng chảy kéo dài 167 s", gan(dtNc, 167, 1e-9));
  kiem("Đo lại λ = PΔt/m = 3,34·10⁵ J/kg", gan(CT.nhietRieng(P, dtNc, m), 3.34e5, 1e-6));
  kiem("Nhiệt kế 0,1 °C: 23,46 đọc 23,5", CT.docNhietKe(23.46) === 23.5);
  kiem("Hoá hơi hết rồi hơi nước nóng lên", CT.trangThai(m, t0, k[3] + 0.1 * 2010 * 5).t === 105);
}

// Lực và chuyển động: 8 tình huống (loi/luc-chuyen-dong.js)
{
  const LC = require(path.join(goc, "luc-chuyen-dong.js")), g8 = 9.8;
  kiem("Áp lực: 2 kg + 3 tấm 1 kg, N = 49 N", gan(LC.apLuc(2, 3, g8).N, 49, 1e-9));
  const k2 = LC.keoNgang(2, 12, 0.3, g8);
  kiem("Kéo ngang 12 N, m = 2 kg, μ = 0,3: a = 3,06 m/s²", gan(k2.a, 3.06, 1e-9), k2.a.toFixed(3));
  kiem("Kéo ngang 5 N < μmg: đứng yên, ma sát nghỉ 5 N", LC.keoNgang(2, 5, 0.3, g8).dungYen && LC.keoNgang(2, 5, 0.3, g8).Fms === 5);
  kiem("Mặt nghiêng nhẵn 30°: a = g sin30° = 4,9", gan(LC.mpNghieng(1, 30, 0, g8).a, 4.9, 1e-9));
  kiem("Mặt nghiêng 20°, μ = 0,5 (tan20° < 0,5): đứng yên", LC.mpNghieng(1, 20, 0.5, g8).dungYen);
  const k4 = LC.keoXien(2, 12, 30, 0.3, g8);
  kiem("Kéo xiên 12 N, 30°: N giảm từ 19,6 N còn 13,6 N", gan(k4.N, 13.6, 1e-9), k4.N.toFixed(2));
  const k5 = LC.haiVat(1, 2, 9, 0, g8);
  kiem("Hai vật 1 kg, 2 kg, F = 9 N, nhẵn: a = 3, T = 3", gan(k5.a, 3, 1e-9) && gan(k5.T, 3, 1e-9));
  const k5b = LC.haiVat(1, 2, 15, 0.2, g8);
  kiem("Hai vật có ma sát: T = F·m1/(m1+m2) không phụ thuộc μ", gan(k5b.T, 5, 1e-9), k5b.T.toFixed(3));
  const k6 = LC.atwood(2, 3, g8);
  kiem("Atwood 2 kg, 3 kg: a = g/5 = 1,96; T = 23,52 N", gan(k6.a, 1.96, 1e-9) && gan(k6.T, 23.52, 1e-9));
  kiem("Thang máy 60 kg: a = +2 → 708 N; a = −2 → 468 N", gan(LC.thangMay(60, 2, g8).N, 708, 1e-9) && gan(LC.thangMay(60, -2, g8).N, 468, 1e-9));
  const k8 = LC.epTuong(1.5, 24.5, 0.6, g8);
  kiem("Ép tường 1,5 kg, μ = 0,6: F tối thiểu 24,5 N, vừa đủ giữ", gan(k8.Fmin, 24.5, 1e-9) && k8.dungYen);
  kiem("Ép tường 20 N: vật trượt xuống, a = g − μF/m", !LC.epTuong(1.5, 20, 0.6, g8).dungYen && gan(LC.epTuong(1.5, 20, 0.6, g8).a, 9.8 - 0.6 * 20 / 1.5, 1e-9));
}

// Lái drone (loi/drone.js)
{
  const DR = require(path.join(goc, "drone.js"));
  const dk = function (m, T, a, k) { return { m: m, T: T, a: a * Math.PI / 180, k: k || 0 }; };
  kiem("Drone 0,8 kg trên đất, T = 5 N < P: đứng yên, N = 2,84 N", DR.luc({ x: 0, y: 0, vx: 0, vy: 0 }, dk(0.8, 5, 0)).ay === 0 && gan(DR.luc({ x: 0, y: 0, vx: 0, vy: 0 }, dk(0.8, 5, 0)).N, 2.84, 1e-9));
  const d1 = DR.luc({ x: 0, y: 0, vx: 0, vy: 0 }, dk(0.8, 10, 0));
  kiem("T = 10 N, m = 0,8 kg: a = (10 − 7,84)/0,8 = 2,7 m/s²", gan(d1.ay, 2.7, 1e-9), d1.ay.toFixed(3));
  kiem("Treo lơ lửng: T = mg = 7,84 N", gan(DR.treo(0.8), 7.84, 1e-9));
  let st = { x: 0, y: 10, vx: 0, vy: 0 };
  for (let i = 0; i < 100; i++) st = DR.buoc(st, dk(0.8, 7.84, 0), 0.05).s;
  kiem("T = mg trong 5 s: độ cao giữ 10 m", gan(st.y, 10, 1e-6), st.y.toFixed(4));
  const tn = DR.bayNgang(0.8, 20 * Math.PI / 180);
  kiem("Bay ngang α = 20°: T = mg/cos20° = 8,34 N, a = g tan20° = 3,57", gan(tn, 8.343, 1e-3) && gan(DR.giaTocNgang(20 * Math.PI / 180), 3.567, 1e-3), tn.toFixed(3));
  let s2 = { x: 0, y: 10, vx: 0, vy: 0 };
  for (let i = 0; i < 40; i++) s2 = DR.buoc(s2, dk(0.8, tn, 20), 0.05).s;
  kiem("Bay ngang 2 s không cản: x = ½·3,57·2² = 7,13 m, h vẫn 10 m", gan(s2.x, 7.134, 0.02) && gan(s2.y, 10, 1e-6), s2.x.toFixed(3));
  let s3 = { x: 0, y: 10, vx: 0, vy: 0 };
  for (let i = 0; i < 1200; i++) s3 = DR.buoc(s3, dk(0.8, tn, 20, 0.5), 0.05).s;
  kiem("Có cản k = 0,5: vₓ tiến tới mg tanα/k = 5,71 m/s", gan(s3.vx, DR.vGioiHan(0.8, 20 * Math.PI / 180, 0.5), 1e-3) && gan(s3.vx, 5.707, 2e-3), s3.vx.toFixed(3));
  let s4 = { x: 0, y: 2, vx: 0, vy: 0 }, cham = null;
  for (let i = 0; i < 100 && cham == null; i++) { const r = DR.buoc(s4, dk(0.8, 0, 0), 0.01); s4 = r.s; cham = r.cham; }
  kiem("Tắt máy ở 2 m: chạm đất v = √(2g·2) = 6,26 m/s", gan(cham, Math.sqrt(2 * 9.8 * 2), 0.05), cham && cham.toFixed(3));
}

console.log(loi ? "\nCó " + loi + " phép thử LỖI." : "\nTất cả phép thử ĐẠT.");
process.exitCode = loi ? 1 : 0;
