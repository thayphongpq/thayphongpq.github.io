/* Giao thoa sóng trên mặt nước (Vật lí 11, Bài 12). Hai nguồn kết hợp cùng pha S1, S2.
   Hình 3D: mặt nước gợn sóng theo đúng li độ tổng hợp; nút Xem 2D cho hình nhìn từ trên xuống (nhẹ hơn). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 360, PX = 40, V = 30, CX = 320, CY = 180, NX = 160, NY = 90; // PX: px/cm, V: cm/s
  const cv = $("cv"), du = [], nho = document.createElement("canvas"); nho.width = NX; nho.height = NY;
  const nctx = nho.getContext("2d"), anh = nctx.createImageData(NX, NY);
  let ctx = MP.ve(cv, W, H), t = 0, truoc = 0, M = [CX + 90, CY - 110];
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const a = function () { return +$("a").value; }, tanSo = function () { return +$("f").value; }, lam = function () { return V / tanSo(); };
  function nguon() { const h = a() / 2 * PX; return [[CX - h, CY], [CX + h, CY]]; }
  function ve() {
    const c = ctx, S = nguon(), k = 2 * Math.PI / (lam() * PX), w = 2 * Math.PI * 1.2 * t, d = anh.data;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const x = (i + .5) * W / NX, y = (j + .5) * H / NY;
      const r1 = Math.hypot(x - S[0][0], y - S[0][1]), r2 = Math.hypot(x - S[1][0], y - S[1][1]);
      const u = Math.cos(w - k * r1) / Math.sqrt(1 + r1 / 60) + Math.cos(w - k * r2) / Math.sqrt(1 + r2 / 60);
      const q = (j * NX + i) * 4, s = Math.max(-1, Math.min(1, u / 1.6));
      d[q] = 70 + 120 * (s + 1) / 2 | 0; d[q + 1] = 130 + 105 * (s + 1) / 2 | 0; d[q + 2] = 180 + 70 * (s + 1) / 2 | 0; d[q + 3] = 255;
    }
    nctx.putImageData(anh, 0, 0);
    c.save(); c.imageSmoothingEnabled = true; c.drawImage(nho, 0, 0, W, H); c.restore();
    // vân cực đại (liền) và cực tiểu (nét đứt): |d2 − d1| = kλ hoặc (k + ½)λ
    if ($("van").checked) {
      const cc = a() / 2, L = lam();
      for (let n = -40; n <= 40; n++) {
        [0, .5].forEach(function (them) {
          const hieu = (n + them) * L; if (Math.abs(hieu) >= a() - 1e-6 || (them === .5 && n < 0 && n + them > 0)) return;
          if (them === .5 && n < -0.5 && false) return;
          const am = hieu / 2, bm = Math.sqrt(cc * cc - am * am);
          c.strokeStyle = them ? "rgba(255,255,255,.75)" : "rgba(200,68,27,.9)"; c.lineWidth = them ? 1.4 : 2; c.setLineDash(them ? [5, 5] : []);
          c.beginPath();
          for (let s = -3.2; s <= 3.2; s += 0.04) {
            const x = CX - (Math.abs(am) < 1e-9 ? 0 : am * Math.cosh(s)) * PX, y = CY + (Math.abs(am) < 1e-9 ? s * 3 : bm * Math.sinh(s)) * PX;
            if (s === -3.2) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.stroke();
        });
      }
      c.setLineDash([]); c.lineWidth = 1;
    }
    // hai nguồn
    S.forEach(function (p, i) {
      MP.bong(c, .6); c.fillStyle = "#17283b"; c.beginPath(); c.arc(p[0], p[1], 7, 0, 7); c.fill(); MP.bong(c, 0);
      c.fillStyle = "#fff"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("S" + (i + 1), p[0], p[1] + 26);
    });
    // điểm M và hai đoạn d1, d2
    c.strokeStyle = "rgba(23,40,59,.8)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(S[0][0], S[0][1]); c.lineTo(M[0], M[1]); c.lineTo(S[1][0], S[1][1]); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#f2b233"; c.strokeStyle = "#17283b"; c.lineWidth = 2; c.beginPath(); c.arc(M[0], M[1], 7, 0, 7); c.fill(); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("M", M[0] + 10, M[1] - 8);
    // thước 1 cm
    c.fillStyle = "rgba(255,255,255,.9)"; c.fillRect(20, H - 24, PX, 3); c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText("1 cm", 20, H - 30);
    c.textAlign = "left";
  }
  /* Hình 3D: mặt nước là lưới ô, độ cao từng đỉnh là li độ u tổng hợp của hai sóng; vẽ từ xa đến gần. */
  const cam = BC.mayQuay(cv, { cx: 320, cy: 175, k: 34, yaw: 0.25, pitch: -0.85, f: 30 });
  cam.tuXoay = false;
  const GX = 56, GZ = 32, XM = 8, ZM = 4.5, CAO = 0.28; // nửa bề rộng mặt nước (cm), độ cao vẽ của biên độ
  function liDo(x, z) { // x, z theo cm
    const h = a() / 2, k = 2 * Math.PI / lam(), w = 2 * Math.PI * 1.2 * t;
    const r1 = Math.hypot(x + h, z), r2 = Math.hypot(x - h, z);
    return Math.cos(w - k * r1) / Math.sqrt(1 + r1 / 1.5) + Math.cos(w - k * r2) / Math.sqrt(1 + r2 / 1.5);
  }
  const P3 = function (x, y, z) { return cam.chieu(x, y, -z); }; // z (cm) dương: phía người xem
  function ve3D() {
    const c = ctx, dinh = [], u = [];
    MP.nen(c, W, H);
    for (let j = 0; j <= GZ; j++) for (let i = 0; i <= GX; i++) {
      const x = -XM + 2 * XM * i / GX, z = -ZM + 2 * ZM * j / GZ, v = liDo(x, z);
      u.push(v); dinh.push(P3(x, CAO * v, z));
    }
    const o = [];
    for (let j = 0; j < GZ; j++) for (let i = 0; i < GX; i++) { const q = j * (GX + 1) + i; o.push([q, dinh[q].z + dinh[q + GX + 2].z]); }
    o.sort(function (A, B) { return B[1] - A[1]; });
    o.forEach(function (e) {
      const q = e[0], A = dinh[q], B = dinh[q + 1], C = dinh[q + GX + 2], D = dinh[q + GX + 1];
      const tb = (u[q] + u[q + 1] + u[q + GX + 2] + u[q + GX + 1]) / 4, doc = (u[q + 1] - u[q]) - (u[q + GX + 1] - u[q]) * .6;
      const s = Math.max(0, Math.min(1, .5 + tb / 3.2 + doc * .35));
      c.fillStyle = "rgb(" + (55 + 150 * s | 0) + "," + (120 + 115 * s | 0) + "," + (175 + 75 * s | 0) + ")";
      c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.lineTo(C.X, C.Y); c.lineTo(D.X, D.Y); c.closePath(); c.fill();
    });
    // vân cực đại (liền), cực tiểu (nét đứt) vẽ trên mặt nước yên lặng
    if ($("van").checked) {
      const cc = a() / 2, L = lam();
      for (let n = -40; n <= 40; n++) [0, .5].forEach(function (them) {
        const hieu = (n + them) * L; if (Math.abs(hieu) >= a() - 1e-6) return;
        const am = hieu / 2, bm = Math.sqrt(cc * cc - am * am);
        c.strokeStyle = them ? "rgba(255,255,255,.8)" : "rgba(200,68,27,.9)"; c.lineWidth = them ? 1.3 : 2; c.setLineDash(them ? [5, 5] : []);
        c.beginPath(); let dau = true;
        for (let sv = -3.2; sv <= 3.2; sv += 0.04) {
          const x = Math.abs(am) < 1e-9 ? 0 : -am * Math.cosh(sv), z = Math.abs(am) < 1e-9 ? sv * 3 : bm * Math.sinh(sv);
          if (Math.abs(x) > XM || Math.abs(z) > ZM) { dau = true; continue; }
          const p = P3(x, CAO * 2.2, z); if (dau) c.moveTo(p.X, p.Y); else c.lineTo(p.X, p.Y); dau = false;
        }
        c.stroke();
      });
      c.setLineDash([]); c.lineWidth = 1;
    }
    // hai nguồn: cần rung nhỏ
    const h = a() / 2;
    [-h, h].forEach(function (x, i) {
      const tren = P3(x, 1.2, 0), duoi = P3(x, CAO * liDo(x, 0.01), 0);
      c.strokeStyle = "#17283b"; c.lineWidth = 3; c.beginPath(); c.moveTo(tren.X, tren.Y); c.lineTo(duoi.X, duoi.Y); c.stroke(); c.lineWidth = 1;
      BC.cau(c, duoi.X, duoi.Y, 6 * duoi.s, "#3f444c", "#0d1620", false);
      c.fillStyle = "#17283b"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("S" + (i + 1), tren.X, tren.Y - 6);
    });
    // điểm M (phao nhỏ) và hai đoạn d1, d2
    const mx = (M[0] - CX) / PX, mz = (M[1] - CY) / PX, PM = P3(mx, CAO * liDo(mx, mz), mz), S1 = P3(-h, 0, 0), S2 = P3(h, 0, 0);
    c.strokeStyle = "rgba(23,40,59,.85)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(S1.X, S1.Y); c.lineTo(PM.X, PM.Y); c.lineTo(S2.X, S2.Y); c.stroke(); c.setLineDash([]);
    BC.cau(c, PM.X, PM.Y, 7 * PM.s, "#f2b233", "#9a6a07", false);
    c.fillStyle = "#17283b"; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("M", PM.X + 10, PM.Y - 8);
    // thước 1 cm trên mặt nước
    const T1 = P3(-XM + .4, 0, ZM - .3), T2 = P3(-XM + 1.4, 0, ZM - .3);
    c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.moveTo(T1.X, T1.Y); c.lineTo(T2.X, T2.Y); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText("1 cm", T1.X, T1.Y - 8);
    c.fillStyle = "#5d6773"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Chạm để đặt M · kéo để xoay", "Tap to place M · drag to rotate"), 14, 20);
  }
  function chamMatNuoc3D(e) { // tìm điểm trên mặt nước gần chỗ chạm nhất
    const r = cv.getBoundingClientRect(), X = (e.clientX - r.left) * W / r.width, Y = (e.clientY - r.top) * H / r.height;
    let tot = null, dm = 1e9;
    for (let z = -ZM; z <= ZM; z += 0.1) for (let x = -XM; x <= XM; x += 0.1) { const p = P3(x, 0, z), d = (p.X - X) * (p.X - X) + (p.Y - Y) * (p.Y - Y); if (d < dm) { dm = d; tot = [x, z]; } }
    if (tot && dm < 400) { M = [CX + tot[0] * PX, CY + tot[1] * PX]; soLieu(); }
  }
  function doM() {
    const S = nguon(), d1 = Math.hypot(M[0] - S[0][0], M[1] - S[0][1]) / PX, d2 = Math.hypot(M[0] - S[1][0], M[1] - S[1][1]) / PX, L = lam(), x = (d2 - d1) / L;
    return { d1: d1, d2: d2, hieu: d2 - d1, x: x, A: Math.abs(2 * Math.cos(Math.PI * x)) };
  }
  function ketLuan(m) {
    const k = Math.round(m.x), du2 = Math.abs(m.x - k), dc = Math.abs(Math.abs(m.x - Math.floor(m.x)) - .5);
    if (du2 < 0.08) return ["cực đại bậc " + Math.abs(k), "maximum, order " + Math.abs(k)];
    if (dc < 0.08) return ["cực tiểu", "minimum"];
    return ["không phải cực đại, cực tiểu", "neither a maximum nor a minimum"];
  }
  function soLieu() {
    const m = doM(), L = lam(), n = 2 * Math.floor(a() / L - 1e-9) + 1;
    $("so-lieu").innerHTML = "<div><small>λ = v/f</small><b>" + f(L, 2) + " cm</b></div><div><small>d₁</small><b>" + f(m.d1, 2) + " cm</b></div><div><small>d₂</small><b>" + f(m.d2, 2) + " cm</b></div>" +
      "<div><small>(d₂ − d₁)/λ</small><b>" + f(m.x, 2) + "</b></div><div><small>A<sub>M</sub>/A</small><b>" + f(m.A, 2) + "</b></div><div><small>" + MP.t("Số cực đại trên S₁S₂", "Maxima between S₁ and S₂") + "</small><b>" + n + "</b></div>";
    const kl = ketLuan(m); $("ket-luan").textContent = MP.t("Điểm M: " + kl[0], "Point M: " + kl[1]);
  }
  function vong(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    if (!$("dung").checked) t += h;
    if (cam.phang) ve(); else ve3D(); requestAnimationFrame(vong);
  }
  function datM(e) {
    const r = cv.getBoundingClientRect();
    M = [Math.max(8, Math.min(W - 8, (e.clientX - r.left) * W / r.width)), Math.max(8, Math.min(H - 8, (e.clientY - r.top) * H / r.height))];
    soLieu();
  }
  let cham0 = null;
  cv.addEventListener("pointerdown", function (e) { cham0 = [e.clientX, e.clientY]; if (cam.phang) { datM(e); cv.setPointerCapture(e.pointerId); } });
  cv.addEventListener("pointermove", function (e) { if (e.buttons && cam.phang) datM(e); });
  cv.addEventListener("pointerup", function (e) { if (!cam.phang && cham0 && Math.hypot(e.clientX - cham0[0], e.clientY - cham0[1]) < 6) chamMatNuoc3D(e); cham0 = null; });
  function kieuChuot() { cv.style.touchAction = cam.phang ? "none" : "pan-y"; cv.style.cursor = cam.phang ? "crosshair" : "grab"; }
  function nut2D() { kieuChuot(); $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  function ghi() {
    const m = doM();
    du.push({ a: a(), f: tanSo(), L: lam(), d1: m.d1, d2: m.d2, x: m.x }); bang();
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(d.f, 0), f(d.L, 2), f(d.d1, 2), f(d.d2, 2), f(d.d2 - d.d1, 2), f(d.x, 2)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("a-ra").textContent = f(a(), 1) + " cm"; $("f-ra").textContent = f(tanSo(), 0) + " Hz"; soLieu(); }
  ["a", "f"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); });
  nhan(); bang(); nut2D(); truoc = performance.now(); requestAnimationFrame(vong);
})();
