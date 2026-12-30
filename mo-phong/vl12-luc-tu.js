/* Lực từ tác dụng lên đoạn dây dẫn mang dòng điện: F = BIL sinθ (Vật lí 12, Bài 14).
   Hình 3D: nam châm, đường sức, khung dây treo lực kế, góc θ trên mặt phẳng ngang; nút Xem 2D vẽ hình phẳng như cũ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const P = 0.2; // trọng lượng khung dây (N)
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const I = +$("i").value, B = +$("b").value, L = +$("l").value, th = +$("th").value, nguoc = $("dao").checked;
    const F = B * I * L / 100 * Math.sin(th * Math.PI / 180), len = !nguoc; // dòng sang phải, B hướng vào trong: lực hướng lên
    return { I: I, B: B, L: L, th: th, F: F, len: len, doc: len ? P - F : P + F };
  }
  function muiTen(c, x1, y1, x2, y2, mau, day) {
    const g = Math.atan2(y2 - y1, x2 - x1);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = day; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(g) * 8, y2 - Math.sin(g) * 8); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 13 * Math.cos(g - .4), y2 - 13 * Math.sin(g - .4)); c.lineTo(x2 - 13 * Math.cos(g + .4), y2 - 13 * Math.sin(g + .4)); c.fill();
  }
  /* Hình 3D: trục x sang phải (dọc dây dưới), y hướng lên, z hướng ra xa người xem.
     B nằm ngang, hợp với dây góc θ: B = B(cosθ, 0, sinθ); hai cực nam châm đặt dọc theo B. */
  const cam = BC.mayQuay(cv, { cx: 290, cy: 168, k: 36, yaw: 0.42, pitch: 0.28, f: 18 });
  cam.tuXoay = false;
  function hop3(c, x0, y0, z0, a, b, d, mau, toi) { // hộp tâm (x0,y0,z0) cạnh a (x) × b (y) × d (z), tô các mặt nhìn thấy
    const P = function (i, j, k) { return cam.chieu(x0 + i * a / 2, y0 + j * b / 2, z0 + k * d / 2); };
    const mat = [[[1, -1, -1], [1, 1, -1], [1, 1, 1], [1, -1, 1]], [[-1, -1, -1], [-1, 1, -1], [-1, 1, 1], [-1, -1, 1]], [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1]]];
    mat.map(function (m) { const q = m.map(function (v) { return P(v[0], v[1], v[2]); }); return { q: q, z: q.reduce(function (s, p) { return s + p.z; }, 0) / 4 }; })
      .sort(function (u, v) { return v.z - u.z; }).forEach(function (m, i) {
        c.fillStyle = i >= 3 ? mau : toi; c.beginPath(); m.q.forEach(function (p, k) { if (k) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); }); c.closePath(); c.fill();
        c.strokeStyle = "rgba(0,0,0,.25)"; c.stroke();
      });
  }
  function ve3D() {
    const c = ctx, s = so(), dich = (s.len ? -1 : 1) * s.F * 6.5; // độ dãn thêm của lò xo (đơn vị hình)
    MP.nen(c, 640, 300);
    const g = s.th * Math.PI / 180, bx = Math.cos(g), bz = Math.sin(g), yd = -1.3, dx = s.L * 0.3;
    const yk = 1.2 + dich; // móc khung dây
    // nam châm: cực N phía trước (ngược chiều B), cực S phía sau (theo chiều B)
    const sau = [[2.0, "S", "#3f78b0", "#2a5d8f"], [-2.0, "N", "#e0623a", "#b5441f"]].map(function (m) { return { d: m[0], ten: m[1], mau: m[2], toi: m[3], z: cam.chieu(bx * m[0], yd, bz * m[0]).z }; }).sort(function (u, v) { return v.z - u.z; });
    const veCuc = function (m) {
      hop3(c, bx * m.d, yd, bz * m.d, 2.6 * Math.abs(bz) + 0.8 * Math.abs(bx), 1.2, 2.6 * Math.abs(bx) + 0.8 * Math.abs(bz), m.mau, m.toi);
      const p = cam.chieu(bx * m.d * 1.15, yd + 0.85, bz * m.d * 1.15); c.fillStyle = "#17283b"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(m.ten, p.X, p.Y);
    };
    veCuc(sau[0]);
    // đường sức từ giữa hai cực
    c.strokeStyle = "rgba(42,93,143,.55)"; c.fillStyle = "rgba(42,93,143,.75)"; c.lineWidth = 1.5;
    for (let u = -1; u <= 1; u += 0.5) for (let v = -0.4; v <= 0.4; v += 0.4) {
      const ox = -bz * u, oz = bx * u, A = cam.chieu(ox - bx * 1.3, yd + v, oz - bz * 1.3), B = cam.chieu(ox + bx * 1.3, yd + v, oz + bz * 1.3);
      c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke();
      const h = Math.atan2(B.Y - A.Y, B.X - A.X); c.beginPath(); c.moveTo(B.X, B.Y); c.lineTo(B.X - 8 * Math.cos(h - .4), B.Y - 8 * Math.sin(h - .4)); c.lineTo(B.X - 8 * Math.cos(h + .4), B.Y - 8 * Math.sin(h + .4)); c.fill();
    }
    c.lineWidth = 1;
    // giá thí nghiệm: đế, trụ thép, tay ngang; lực kế ống treo ở đầu tay ngang
    const yF = -1.95, XR = -3.4;
    const q4 = [[XR - 0.7, -0.6], [XR + 0.7, -0.6], [XR + 0.7, 0.6], [XR - 0.7, 0.6]].map(function (q) { return cam.chieu(q[0], yF, q[1]); });
    c.fillStyle = "#3b4654"; c.beginPath(); q4.forEach(function (p, k) { if (k) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); }); c.closePath(); c.fill();
    const R0 = cam.chieu(XR, yF, 0), R1 = cam.chieu(XR, 4.1, 0), A1 = cam.chieu(XR, 3.9, 0), A2 = cam.chieu(0.3, 3.9, 0);
    c.lineCap = "round";
    c.strokeStyle = "#7d8996"; c.lineWidth = 7; c.beginPath(); c.moveTo(R0.X, R0.Y); c.lineTo(R1.X, R1.Y); c.stroke();
    c.strokeStyle = "#e9eef3"; c.lineWidth = 2; c.beginPath(); c.moveTo(R0.X - 1, R0.Y); c.lineTo(R1.X - 1, R1.Y); c.stroke();
    c.strokeStyle = "#6d7884"; c.lineWidth = 6; c.beginPath(); c.moveTo(A1.X, A1.Y); c.lineTo(A2.X, A2.Y); c.stroke();
    c.lineCap = "butt"; c.lineWidth = 1;
    c.fillStyle = "#2a5d8f"; c.beginPath(); c.roundRect(A1.X - 9, A1.Y - 8, 18, 16, 3); c.fill();
    const Ttop = cam.chieu(0, 3.75, 0), Tbot = cam.chieu(0, 2.25, 0), hw = 14;
    c.strokeStyle = "#2b3440"; c.lineWidth = 2; c.beginPath(); c.moveTo(Ttop.X, cam.chieu(0, 3.9, 0).Y); c.lineTo(Ttop.X, Ttop.Y); c.stroke(); c.lineWidth = 1;
    const gl = c.createLinearGradient(Ttop.X - hw, 0, Ttop.X + hw, 0); gl.addColorStop(0, "#c9d2db"); gl.addColorStop(.45, "#ffffff"); gl.addColorStop(1, "#aab6c2");
    MP.bong(c, .5); c.fillStyle = gl; c.beginPath(); c.roundRect(Ttop.X - hw, Ttop.Y, 2 * hw, Tbot.Y - Ttop.Y, 6); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#5b6877"; c.stroke();
    // vạch chia 0 – 0,25 N và kim chỉ số
    const y0 = Ttop.Y + 8, y1 = Tbot.Y - 8, doc = s.len ? P - s.F : P + s.F, yk2 = y0 + (y1 - y0) * Math.min(1, doc / 0.25);
    c.fillStyle = "#17283b"; c.font = "8px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    for (let k = 0; k <= 25; k++) { const y = y0 + (y1 - y0) * k / 25; c.fillRect(Ttop.X - 2 - (k % 5 ? 3 : 6), y, k % 5 ? 3 : 6, 1); if (k % 10 === 0) c.fillText(MP.so(k / 100, 1), Ttop.X - 9, y + 3); }
    c.fillStyle = "#c8441b"; c.fillRect(Ttop.X - 2, yk2 - 1, 12, 3);
    // móc dưới lực kế nối xuống khung dây
    const H = cam.chieu(0, yk, 0);
    c.strokeStyle = "#2b3440"; c.lineWidth = 2; c.beginPath(); c.moveTo(Tbot.X, Tbot.Y); c.lineTo(H.X, H.Y); c.stroke(); c.lineWidth = 1;
    // khung dây (trong mặt phẳng z = 0), cạnh dưới nằm giữa hai cực
    const K = [[0, yk], [-dx, yk - 0.45], [-dx, yd], [dx, yd], [dx, yk - 0.45]].map(function (q) { return cam.chieu(q[0], q[1], 0); });
    c.strokeStyle = "#b5651d"; c.lineWidth = 4; c.beginPath(); K.forEach(function (p, i) { if (i) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); }); c.closePath(); c.stroke(); c.lineWidth = 1;
    // góc θ trên mặt phẳng ngang, dòng điện, lực từ
    c.strokeStyle = "#0b7a75"; c.lineWidth = 1.5; c.beginPath();
    for (let a = 0; a <= g + 1e-9; a += 0.05) { const p = cam.chieu(0.9 * Math.cos(a), yd, 0.9 * Math.sin(a)); if (a) c.lineTo(p.X, p.Y); else c.moveTo(p.X, p.Y); }
    c.stroke(); c.lineWidth = 1;
    const Q = cam.chieu(1.1 * Math.cos(g / 2), yd, 1.1 * Math.sin(g / 2)); c.fillStyle = "#0b7a75"; c.font = "italic 700 14px Cambria, serif"; c.textAlign = "left"; c.fillText("θ", Q.X + 2, Q.Y + 4);
    if (s.I > 0) { const A = cam.chieu(s.len ? -0.8 : 0.8, yd - 0.28, 0), B = cam.chieu(s.len ? 0.8 : -0.8, yd - 0.28, 0); muiTen(c, A.X, A.Y, B.X, B.Y, "#c8441b", 3); const p = cam.chieu(0, yd - 0.65, 0); c.fillStyle = "#c8441b"; c.textAlign = "center"; c.fillText("I", p.X, p.Y); }
    if (s.F > 1e-4) { const d = Math.min(1.6, 0.3 + s.F * 12), A = cam.chieu(dx + 0.45, yd, 0), B = cam.chieu(dx + 0.45, s.len ? yd + d : yd - d, 0); muiTen(c, A.X, A.Y, B.X, B.Y, "#0b7a75", 4); c.fillStyle = "#0b7a75"; c.textAlign = "left"; c.fillText("F", B.X + 8, (A.Y + B.Y) / 2); }
    c.globalAlpha = 0.45; veCuc(sau[1]); c.globalAlpha = 1; // cực phía trước vẽ mờ để thấy dây và lực
    c.fillStyle = "#17283b"; c.textAlign = "left"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Lực kế", "Spring balance") + ": " + f(s.doc, 3) + " N", 380, 40, 250);
    c.fillStyle = "#5d6773"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Kéo trên hình để xoay", "Drag to rotate"), 14, 290);
    $("so-lieu").innerHTML = "<div><small>F = BIL sinθ</small><b>" + f(s.F * 1000, 1) + " mN</b></div><div><small>" + MP.t("Chiều lực", "Direction") + "</small><b>" + (s.F < 1e-6 ? "–" : (s.len ? MP.t("lên", "up") : MP.t("xuống", "down"))) + "</b></div><div><small>" + MP.t("Lực kế", "Balance") + "</small><b>" + f(s.doc, 3) + " N</b></div>";
  }
  function ve() {
    if (!cam.phang) return ve3D();
    const c = ctx, s = so(), dich = (s.len ? -1 : 1) * s.F * 260; // độ dãn lò xo thêm
    MP.nen(c, 640, 300);
    // vùng từ trường giữa hai cực (nhìn chính diện: B hướng vào trong)
    const VX = 150, VY = 196, VW = 260, VH = 84;
    c.fillStyle = "rgba(42,93,143,.08)"; c.fillRect(VX, VY, VW, VH);
    c.strokeStyle = "rgba(42,93,143,.6)"; c.lineWidth = 2;
    for (let x = VX + 20; x < VX + VW; x += 40) for (let y = VY + 20; y < VY + VH; y += 40) { c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x + 6, y + 6); c.moveTo(x + 6, y - 6); c.lineTo(x - 6, y + 6); c.stroke(); }
    c.lineWidth = 1; c.fillStyle = "#2a5d8f"; c.font = "italic 700 16px Cambria, serif"; c.textAlign = "right"; c.fillText("B", VX - 10, VY + 18);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("hướng vào trong", "into the page"), VX - 10, VY + 36, 135);
    // lực kế treo từ giá
    MP.kimLoai(c, 120, 12, 330, 10, true);
    const kx = 280, lo = 60 + dich; // chiều dài lò xo
    c.fillStyle = "#e8ecf1"; c.fillRect(kx - 16, 22, 32, 40); c.strokeStyle = "#5b6b7a"; c.strokeRect(kx - 16, 22, 32, 40);
    c.strokeStyle = "#2b3440"; c.lineWidth = 2; c.beginPath(); c.moveTo(kx, 62);
    for (let k = 1; k <= 12; k++) c.lineTo(kx + (k % 2 ? 8 : -8), 62 + lo * k / 12);
    c.lineTo(kx, 62 + lo); c.stroke(); c.lineWidth = 1;
    // khung dây
    const ky = 62 + lo, dx = s.L * 12, day = ky + 110;
    c.strokeStyle = "#b5651d"; c.lineWidth = 4; c.beginPath(); c.moveTo(kx, ky); c.lineTo(kx - dx, ky + 20); c.lineTo(kx - dx, day); c.lineTo(kx + dx, day); c.lineTo(kx + dx, ky + 20); c.closePath(); c.stroke(); c.lineWidth = 1;
    // dòng điện trên cạnh dưới
    if (s.I > 0) muiTen(c, s.len ? kx - 30 : kx + 30, day + 14, s.len ? kx + 30 : kx - 30, day + 14, "#c8441b", 3);
    c.fillStyle = "#c8441b"; c.font = "italic 700 15px Cambria, serif"; c.textAlign = "center"; c.fillText("I", kx, day + 34);
    // lực từ
    if (s.F > 1e-4) { const d = Math.min(60, 12 + s.F * 500); muiTen(c, kx + dx + 22, day, kx + dx + 22, s.len ? day - d : day + d, "#0b7a75", 4); c.fillStyle = "#0b7a75"; c.textAlign = "left"; c.fillText("F", kx + dx + 30, s.len ? day - d / 2 : day + d / 2); }
    // mặt số lực kế
    c.fillStyle = "#17283b"; c.textAlign = "left"; c.font = "700 14px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Lực kế", "Spring balance") + ": " + f(s.doc, 3) + " N", 330, 48, 300);
    // hình nhỏ nhìn từ trên: góc θ giữa dây và B
    const hx = 540, hy = 210; c.fillStyle = "#fff"; c.beginPath(); c.roundRect(hx - 80, hy - 62, 160, 124, 10); c.fill(); c.strokeStyle = "#c9d3dd"; c.stroke();
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Nhìn từ trên", "Seen from above"), hx, hy - 46, 150);
    c.strokeStyle = "#b5651d"; c.lineWidth = 4; c.beginPath(); c.moveTo(hx - 55, hy + 10); c.lineTo(hx + 55, hy + 10); c.stroke(); c.lineWidth = 1;
    const g = -s.th * Math.PI / 180; muiTen(c, hx - 30, hy + 10, hx - 30 + Math.cos(g) * 52, hy + 10 + Math.sin(g) * 52, "#2a5d8f", 2.5);
    c.strokeStyle = "#0b7a75"; c.beginPath(); c.arc(hx - 30, hy + 10, 22, g, 0); c.stroke();
    c.fillStyle = "#0b7a75"; c.font = "italic 700 14px Cambria, serif"; c.fillText("θ = " + s.th + "°", hx + 25, hy + 40);
    $("so-lieu").innerHTML = "<div><small>F = BIL sinθ</small><b>" + f(s.F * 1000, 1) + " mN</b></div><div><small>" + MP.t("Chiều lực", "Direction") + "</small><b>" + (s.F < 1e-6 ? "–" : (s.len ? MP.t("lên", "up") : MP.t("xuống", "down"))) + "</b></div><div><small>" + MP.t("Lực kế", "Balance") + "</small><b>" + f(s.doc, 3) + " N</b></div>";
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    const s = so(), ds = [{ kieu: "duong", diem: [[0, 0], [5, s.B * 5 * s.L / 100 * Math.sin(s.th * Math.PI / 180) * 1000]], mau: "#2a5d8f", day: 2 }];
    if (du.length) ds.push({ kieu: "diem", diem: du.map(function (z) { return [z.I, z.F * 1000]; }), mau: "#0b7a75", r: 5 });
    ds.push({ kieu: "diem", diem: [[s.I, s.F * 1000]], mau: "#c8441b", r: 6 });
    MP.doThi(ctxDt, { x: 60, y: 16, w: 560, h: 200 }, { xMin: 0, xMax: 5, yMin: 0, yMax: 100, soLeX: 0, tenX: "I (A)", tenY: "F (mN)" }, ds);
    const k = s.B * s.L / 100 * Math.sin(s.th * Math.PI / 180);
    $("kq-dt").innerHTML = "<span class='vi'>Với B, L, θ cố định, F tỉ lệ thuận với I: hệ số góc = BL sinθ = " + MP.so(k * 1000, 1) + " mN/A.</span><span class='en'>With B, L and θ fixed, F is proportional to I: slope = BL sinθ = " + MP.so(k * 1000, 1).replace(",", ".") + " mN/A.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.I, 1), f(z.B, 2), f(z.L, 0), String(z.th), f(z.F * 1000, 1), f(z.I > 0 && z.F > 0 ? z.F / (z.I * z.L / 100 * Math.sin(z.th * Math.PI / 180)) : 0, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function nhan() {
    $("i-ra").textContent = f(+$("i").value, 1) + " A"; $("b-ra").textContent = f(+$("b").value, 2) + " T";
    $("l-ra").textContent = f(+$("l").value, 0) + " cm"; $("th-ra").textContent = $("th").value + "°";
    ve(); doThi();
  }
  ["i", "b", "l", "th"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("dao").addEventListener("change", nhan);
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); ve(); });
  window.addEventListener("pointermove", function (e) { if (e.buttons && !cam.phang) ve(); });
  nhan(); bang(); nut2D();
})();
