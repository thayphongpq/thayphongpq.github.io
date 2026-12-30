/* Động cơ điện một chiều – tách lớp từng bộ phận (Vật lí 12, Bài 15: Lực từ tác dụng lên dây dẫn mang dòng điện). Hình 3D (ba-chieu.js).
   Khung dây N vòng, dài L = 10 cm, rộng w = 8 cm quay quanh trục nằm ngang trong từ trường đều B của hai cực nam châm.
   Lực từ lên mỗi cạnh dài: F = N·B·I·L. Mômen: M = N·B·I·L·w·|cos θ| (θ: góc giữa mặt khung và đường sức), cổ góp đảo chiều dòng mỗi nửa vòng.
   Chuyển động quay: J·dω/dt = M − c·ω (J = 2·10⁻⁴ kg·m², c = 4·10⁻³ N·m·s). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, L = 0.10, WK = 0.08, J = 2e-4, C = 4e-3, R = 4;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H);
  const cam = BC.mayQuay(cv, { cx: 350, cy: 210, k: 9.5, yaw: 0.55, pitch: 0.3, f: 90 });
  cam.tuXoay = false;
  let th = 0.3, om = 0, chay = false, chieuI = 1, chieuB = 1, tach = 0, tachDich = 0;
  const f = function (q, n) { const r = MP.so(q, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tso() { return { I: +$("I").value, N: +$("N").value, B: +$("B").value }; }
  const P = function (x, y, z) { return cam.chieu(x, y, z); };

  /* Đa giác có bóng: gom các mặt rồi vẽ từ xa đến gần. */
  let mat = [];
  function themMat(diem, mau, vien) {
    const p = diem.map(function (q) { return P(q[0], q[1], q[2]); });
    const z = p.reduce(function (s, q) { return s + q.z; }, 0) / p.length;
    mat.push({ p: p, z: z, mau: mau, vien: vien || "rgba(23,40,59,.45)" });
  }
  function hop(x0, x1, y0, y1, z0, z1, mau) {
    const v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]].forEach(function (m, i) {
      themMat(m.map(function (k) { return v[k]; }), mau[i % mau.length]);
    });
  }
  function veMat(c) {
    mat.sort(function (a, b) { return b.z - a.z; });
    mat.forEach(function (m) {
      c.fillStyle = m.mau; c.strokeStyle = m.vien; c.lineWidth = 1;
      c.beginPath(); m.p.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); c.fill(); c.stroke();
    });
    mat = [];
  }
  function muiTen(c, a, b, mau, day) {
    const A = P(a[0], a[1], a[2]), B = P(b[0], b[1], b[2]), g = Math.atan2(B.Y - A.Y, B.X - A.X);
    c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = day || 3;
    c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke();
    c.beginPath(); c.moveTo(B.X, B.Y); c.lineTo(B.X - 11 * Math.cos(g - 0.4), B.Y - 11 * Math.sin(g - 0.4)); c.lineTo(B.X - 11 * Math.cos(g + 0.4), B.Y - 11 * Math.sin(g + 0.4)); c.closePath(); c.fill();
    c.lineWidth = 1;
  }
  function nhanChu(c, q, vi, en, mau) {
    const A = P(q[0], q[1], q[2]);
    c.font = "bold 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const s = MP.t(vi, en), w = c.measureText(s).width + 10;
    c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(A.X - w / 2, A.Y - 16, w, 18);
    c.fillStyle = mau || "#17283b"; c.fillText(s, A.X, A.Y - 3);
  }

  function ve(dtg) {
    const p = tso(), c = ctx, toc = +$("toc").value;
    tach += (tachDich - tach) * Math.min(1, dtg * 6);
    // động lực học
    const cosT = Math.cos(th), Fm = p.N * p.B * p.I * L;
    const M = chay ? -Fm * WK * Math.abs(cosT) * chieuI * chieuB : 0;
    const buoc = dtg * toc;
    for (let i = 0; i < 4; i++) { om += (M - C * om) / J * buoc / 4; th += om * buoc / 4; }
    if (th > Math.PI * 2) th -= Math.PI * 2; if (th < 0) th += Math.PI * 2;

    MP.nen(c, W, H);
    const e = tach, yN = 7.5 + 7 * e, xGop = -8 - 6 * e, xChoi = xGop, yChoi = 2.2 + 3 * e, xPin = -18 - 3 * e;
    const nCuc = chieuB > 0 ? ["#c8441b", "#e0623a"] : ["#2a5d8f", "#3f78ad"], sCuc = chieuB > 0 ? ["#2a5d8f", "#3f78ad"] : ["#c8441b", "#e0623a"];
    // nam châm: cực trên và dưới
    hop(-6, 6, yN, yN + 3, -4, 4, nCuc);
    hop(-6, 6, -yN - 3, -yN, -4, 4, sCuc);
    // trục quay
    hop(-14 - 6 * e, 9, -0.35, 0.35, -0.35, 0.35, ["#9aa5b1", "#c3cbd4"]);
    // cổ góp: hai nửa vành khuyên quay cùng khung dây
    for (let h = 0; h < 2; h++) {
      const mau = h ? "#b87333" : "#d08a45";
      for (let k = 0; k < 8; k++) {
        const a0 = th + h * Math.PI + 0.12 + k * (Math.PI - 0.24) / 8, a1 = a0 + (Math.PI - 0.24) / 8, r = 1.4;
        themMat([[xGop - 1.2, r * Math.cos(a0), r * Math.sin(a0)], [xGop + 1.2, r * Math.cos(a0), r * Math.sin(a0)], [xGop + 1.2, r * Math.cos(a1), r * Math.sin(a1)], [xGop - 1.2, r * Math.cos(a1), r * Math.sin(a1)]], mau, "rgba(80,50,20,.5)");
      }
    }
    // chổi quét (than) tì lên cổ góp
    hop(xChoi - 0.7, xChoi + 0.7, yChoi, yChoi + 1.6, -0.6, 0.6, ["#3a3f45", "#555c63"]);
    hop(xChoi - 0.7, xChoi + 0.7, -yChoi - 1.6, -yChoi, -0.6, 0.6, ["#3a3f45", "#555c63"]);
    // nguồn điện
    hop(xPin - 2, xPin + 2, -2.5, 2.5, -1.5, 1.5, ["#2f3b48", "#465668"]);
    veMat(c);
    // dây nối nguồn với chổi quét
    c.strokeStyle = "#c8441b"; c.lineWidth = 2;
    let a = P(xPin, 2.5, 0), b = P(xPin, yChoi + 4, 0), d = P(xChoi, yChoi + 4, 0), g = P(xChoi, yChoi + 1.6, 0);
    c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.lineTo(d.X, d.Y); c.lineTo(g.X, g.Y); c.stroke();
    c.strokeStyle = "#2a5d8f";
    a = P(xPin, -2.5, 0); b = P(xPin, -yChoi - 4, 0); d = P(xChoi, -yChoi - 4, 0); g = P(xChoi, -yChoi - 1.6, 0);
    c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.lineTo(d.X, d.Y); c.lineTo(g.X, g.Y); c.stroke();
    c.lineWidth = 1;
    const pa = P(xPin, 0, 1.6); c.fillStyle = "#fff"; c.font = "bold 12px Arial"; c.textAlign = "center";
    c.fillText(chieuI > 0 ? "+  −" : "−  +", pa.X, pa.Y + 4);
    // đường sức từ giữa hai cực
    if ($("ds").checked) {
      for (let x = -4; x <= 4; x += 4) for (let z = -2.5; z <= 2.5; z += 2.5)
        muiTen(c, [x, chieuB * (yN - 0.5), z], [x, -chieuB * (yN - 2), z], "rgba(11,122,117,.35)", 1.5);
    }
    // khung dây: hai cạnh dài song song trục, nối với cổ góp
    const u = [0, R * Math.cos(th), R * Math.sin(th)], vt = [0, -u[1], -u[2]];
    const kdai = [[-5, u[1], u[2]], [5, u[1], u[2]], [5, vt[1], vt[2]], [-5, vt[1], vt[2]]];
    const s = kdai.map(function (q) { return P(q[0], q[1], q[2]); });
    c.strokeStyle = "#b87333"; c.lineWidth = 2 + p.N / 25;
    c.beginPath(); s.forEach(function (q, i) { if (i) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); c.stroke();
    // dây ra từ khung vào cổ góp
    c.lineWidth = 2;
    [[u, 0], [vt, Math.PI]].forEach(function (z) {
      const A = P(-5, z[0][1], z[0][2]), B = P(xGop + 1.2, 1.4 * Math.cos(th + z[1] + Math.PI / 2), 1.4 * Math.sin(th + z[1] + Math.PI / 2));
      c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke();
    });
    c.lineWidth = 1;
    // chiều dòng điện trong khung (cổ góp giữ chiều dòng ở cạnh phía trên cố định) và lực từ
    if (chay && p.I > 0) {
      const tren = u[1] >= 0 ? u : vt, duoi = u[1] >= 0 ? vt : u, sI = chieuI;
      if ($("dd").checked) {
        muiTen(c, [-2.5 * sI, tren[1], tren[2]], [2.5 * sI, tren[1], tren[2]], "#e0a800", 3);
        muiTen(c, [2.5 * sI, duoi[1], duoi[2]], [-2.5 * sI, duoi[1], duoi[2]], "#e0a800", 3);
      }
      if ($("luc").checked) {
        // F = I·L × B: dòng theo +x, B theo −y·chieuB ⇒ F theo −z·chieuB
        const dF = 1.8 + 3.5 * Math.min(1, Fm / 1.5), fz = -sI * chieuB;
        muiTen(c, [0, tren[1], tren[2]], [0, tren[1], tren[2] + fz * dF], "#2e8b3d", 4);
        muiTen(c, [0, duoi[1], duoi[2]], [0, duoi[1], duoi[2] - fz * dF], "#2e8b3d", 4);
      }
    }
    // tên các bộ phận khi tách lớp
    if (tach > 0.35) {
      nhanChu(c, [0, yN + 4.5, 0], chieuB > 0 ? "Cực Bắc (N) của nam châm" : "Cực Nam (S) của nam châm", chieuB > 0 ? "Magnet north pole (N)" : "Magnet south pole (S)");
      nhanChu(c, [0, -yN - 4, 0], chieuB > 0 ? "Cực Nam (S)" : "Cực Bắc (N)", chieuB > 0 ? "South pole (S)" : "North pole (N)");
      nhanChu(c, [5.5, -R - 1.5, 0], "Khung dây (rôto)", "Coil (rotor)", "#8a4b12");
      nhanChu(c, [xGop + 1, -3.6, 0], "Cổ góp", "Commutator", "#8a4b12");
      nhanChu(c, [xChoi, yChoi + 2.8, 0], "Chổi quét", "Brush");
      nhanChu(c, [xPin, -4, 0], "Nguồn điện", "Power supply");
      nhanChu(c, [9, 1.5, 0], "Trục quay", "Shaft");
    }
    soLieu(p, M, Fm);
  }
  function soLieu(p, M, Fm) {
    const el = $("so-lieu"); el.textContent = "";
    const vq = Math.abs(om) * 60 / (2 * Math.PI);
    const ds = [[MP.t("Lực từ lên mỗi cạnh F = NBIL", "Force on each side F = NBIL"), chay ? f(Fm, 2) + " N" : "0 N"],
      [MP.t("Moment lực lúc này", "Torque now"), f(Math.abs(M), 3) + " N·m"],
      [MP.t("Tốc độ quay", "Speed"), f(vq, 0) + MP.t(" vòng/phút", " rpm")],
      [MP.t("Chiều quay (nhìn từ cổ góp)", "Direction (seen from commutator)"), Math.abs(om) < 0.5 ? MP.t("đứng yên", "at rest") : (om > 0 ? MP.t("cùng kim đồng hồ", "clockwise") : MP.t("ngược kim đồng hồ", "anticlockwise"))]];
    ds.forEach(function (q) { const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); el.appendChild(d); });
  }
  function nhan() {
    $("I-ra").textContent = f(+$("I").value, 1) + " A"; $("N-ra").textContent = $("N").value + MP.t(" vòng", " turns"); $("B-ra").textContent = f(+$("B").value, 2) + " T";
    $("tach-ra").textContent = Math.round(+$("tach").value * 100) + " %";
    $("bat").innerHTML = chay ? "<span class='vi'>Ngắt điện</span><span class='en'>Switch off</span>" : "<span class='vi'>Đóng điện</span><span class='en'>Switch on</span>";
  }
  ["I", "N", "B"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("tach").addEventListener("input", function () { tachDich = +$("tach").value; nhan(); });
  $("bat").addEventListener("click", function () { chay = !chay; nhan(); });
  $("doiI").addEventListener("click", function () { chieuI = -chieuI; ketLuan("I"); });
  $("doiB").addEventListener("click", function () { chieuB = -chieuB; ketLuan("B"); });
  function ketLuan(k) {
    const vi = k === "I" ? "Đã đổi chiều dòng điện: lực từ lên hai cạnh khung đổi chiều nên moment đổi chiều, động cơ chậm dần, dừng rồi quay ngược lại." : "Đã đổi hai cực nam châm: từ trường đổi chiều nên lực từ và chiều quay đổi theo.";
    const en = k === "I" ? "Current reversed: the forces on the two sides reverse, so the torque reverses; the motor slows, stops and turns the other way." : "Magnet poles swapped: the field reverses, so the forces and the direction of rotation reverse.";
    $("kq").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); });
  let truoc = 0;
  function vong(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(vong); }
  nhan(); nut2D(); requestAnimationFrame(vong);
})();
