/* Vòng xiếc (đường ray có vòng tròn) – bảo toàn cơ năng và điều kiện qua đỉnh vòng (Vật lí 10, Bài 25, 26, 32). Tự viết cho Góc Lý - Tin.
   Viên bi thả không vận tốc đầu từ độ cao h, đường ray không ma sát. Bảo toàn cơ năng: v² = 2g(h − y) (trượt) hoặc v² = (10/7)g(h − y) (lăn không trượt).
   Trong vòng tròn bán kính R, phản lực N/m = v²/R + g·cosφ (φ đo từ điểm thấp nhất). Khi N giảm về 0 ở nửa trên, bi rời đường ray và chuyển động như vật bị ném.
   Điều kiện qua được đỉnh vòng (trượt): v²(đỉnh) ≥ gR ⇔ h ≥ 2,5R. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 440, K = 280, G = 9.8, X0 = 40, XB = 290, XL = 440, DAT = 400, RB = 9;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), duong = [], s = 0, chieu = 1, pha = "cho", bx = 0, by = 0, vx = 0, vy = 0, truoc = 0, chay = false, vDinh = null, nDinh = null, ketQua = "", vet = [];
  const h = function () { return +$("h").value; }, R = function () { return +$("r").value; }, k = function () { return $("lan").checked ? 5 / 7 : 1; };
  function chu(x, n) { const t = MP.so(x, n); return MP.ngu() === "en" ? t.replace(/,/g, ".") : t; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  // đường ray tính theo mét: x từ 0, y là độ cao; mỗi điểm [x, y, loại, φ]
  function taoDuong() {
    duong = []; const xb = (XB - X0) / K, xl = (XL - X0) / K, hh = h(), r = R();
    for (let i = 0; i <= 200; i++) { const u = i / 200; duong.push([xb * u, hh * (1 - u) * (1 - u), "doc", 0]); }
    for (let i = 1; i <= 60; i++) duong.push([xb + (xl - xb) * i / 60, 0, "phang", 0]);
    for (let i = 1; i <= 400; i++) { const p = 2 * Math.PI * i / 400; duong.push([xl + r * Math.sin(p), r - r * Math.cos(p), "vong", p]); }
    for (let i = 1; i <= 80; i++) duong.push([xl + 0.8 * i / 80, 0, "ra", 0]);
    let c = 0; duong[0].push(0);
    for (let i = 1; i < duong.length; i++) { c += Math.hypot(duong[i][0] - duong[i - 1][0], duong[i][1] - duong[i - 1][1]); duong[i].push(c); }
  }
  function tai(sv) {
    let lo = 0, hi = duong.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (duong[m][4] < sv) lo = m; else hi = m; }
    const a = duong[lo], b = duong[hi], f = Math.max(0, Math.min(1, (sv - a[4]) / ((b[4] - a[4]) || 1)));
    return { x: a[0] + (b[0] - a[0]) * f, y: a[1] + (b[1] - a[1]) * f, loai: b[2], p: a[3] + (b[3] - a[3]) * f, tx: (b[0] - a[0]) / ((b[4] - a[4]) || 1), ty: (b[1] - a[1]) / ((b[4] - a[4]) || 1) };
  }
  const v2 = function (y) { return 2 * G * k() * (h() - y); };
  function datLai() { taoDuong(); s = 0; chieu = 1; pha = "cho"; vDinh = null; nDinh = null; ketQua = ""; vet = []; chay = false; nut(); capNhat(); ve(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả viên bi"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Release the ball"; }
  function buoc(dt) {
    if (pha === "ray") {
      const p = tai(s), vv = v2(p.y);
      if (vv <= 1e-6 && s > 0.01) { chieu = -chieu; }
      const v = Math.sqrt(Math.max(vv, 1e-6));
      if (p.loai === "vong") {
        const N = vv / R() + G * Math.cos(p.p);
        if (p.p > Math.PI * 0.96 && p.p < Math.PI * 1.04 && vDinh === null && chieu > 0) { vDinh = v; nDinh = N / G; }
        if (N < 0 && chieu > 0) { pha = "nem"; const q = tai(s); bx = q.x; by = q.y; vx = q.tx * v; vy = q.ty * v; ketQua = "roi"; return; }
      }
      s += chieu * v * dt; if (s < 0) { s = 0; chieu = 1; }
      const end = duong[duong.length - 1][4]; if (s >= end) { s = end; pha = "xong"; ketQua = "qua"; }
    } else if (pha === "nem") {
      vy -= G * dt; bx += vx * dt; by += vy * dt;
      const xl = (XL - X0) / K, d = Math.hypot(bx - xl, by - R());
      if ((d >= R() - RB / K && by < R() && vy < 0) || by <= 0) { by = Math.max(by, 0); pha = "xong"; }
    }
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 40; i++) buoc(h0 / 40);
    const q = viTri(); vet.push(q); if (vet.length > 400) vet.shift();
    ve(); capNhat();
    if (pha === "xong") { chay = false; nut(); return; }
    requestAnimationFrame(lap);
  }
  function viTri() { if (pha === "nem" || (pha === "xong" && ketQua === "roi")) return [bx, by]; const p = tai(s); return [p.x, p.y]; }
  const X = function (x) { return X0 + x * K; }, Y = function (y) { return DAT - y * K; };
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, DAT); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, DAT);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(300, 30, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 375, 70);
    const bb = c.createLinearGradient(0, DAT, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, DAT, W, H - DAT); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, DAT, W, 2);
    // vạch độ cao tối thiểu
    const hMin = (k() < 1 ? 2.7 : 2.5) * R();
    c.strokeStyle = "rgba(224,49,49,.6)"; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(20, Y(hMin)); c.lineTo(W - 20, Y(hMin)); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#c92a2a"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText("h_min = " + (k() < 1 ? "2,7R" : "2,5R"), W - 22, Y(hMin) - 4);
    // đường ray
    c.lineCap = "round";
    const veRay = function (mau, day) { c.strokeStyle = mau; c.lineWidth = day; c.beginPath(); duong.forEach(function (p, i) { if (i === 0) c.moveTo(X(p[0]), Y(p[1]) + RB); else if (p[2] === "vong") c.lineTo(X(p[0]) + RB * Math.sin(p[3]), Y(p[1]) + RB * Math.cos(p[3])); else c.lineTo(X(p[0]), Y(p[1]) + RB); }); c.stroke(); };
    // trong vòng tròn, ray nằm phía ngoài bi
    c.save(); MP.bong(c, .5); veRay("#5f6b78", 7); MP.bong(c, 0); veRay("#c3ccd5", 3); c.restore(); c.lineCap = "butt"; c.lineWidth = 1;
    // cột đỡ
    c.fillStyle = "#7d8996"; c.fillRect(X(0) - 3, Y(h()) + RB, 6, DAT - Y(h()) - RB);
    // vết chuyển động
    c.strokeStyle = "rgba(255,120,40,.45)"; c.lineWidth = 2; c.beginPath(); vet.forEach(function (q, i) { if (i === 0) c.moveTo(X(q[0]), Y(q[1])); else c.lineTo(X(q[0]), Y(q[1])); }); c.stroke(); c.lineWidth = 1;
    // viên bi
    const q = viTri();
    MP.bong(c, .6); const gb = c.createRadialGradient(X(q[0]) - 3, Y(q[1]) - 3, 1, X(q[0]), Y(q[1]), RB); gb.addColorStop(0, "#fff"); gb.addColorStop(.4, "#d9dee4"); gb.addColorStop(1, "#5d6976");
    c.fillStyle = gb; c.beginPath(); c.arc(X(q[0]), Y(q[1]), RB, 0, 7); c.fill(); MP.bong(c, 0);
    // thanh năng lượng
    const Wt = G * q[1], Wtot = G * h(), Wd = Math.max(0, Wtot - Wt);
    const bx0 = 532, bH = 110, by0 = 336;
    c.fillStyle = "rgba(15,25,40,.8)"; c.beginPath(); c.roundRect(bx0 - 22, by0 - bH - 30, 116, bH + 54, 8); c.fill();
    c.fillStyle = "#4dabf7"; c.fillRect(bx0, by0 - bH * Wt / Wtot, 22, bH * Wt / Wtot);
    c.fillStyle = "#ff8a4d"; c.fillRect(bx0 + 50, by0 - bH * Wd / Wtot, 22, bH * Wd / Wtot);
    c.fillStyle = "#cfd8e3"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Wt", "PE"), bx0 + 11, by0 + 16, 50); c.fillText(MP.t("Wđ", "KE"), bx0 + 61, by0 + 16, 50);
    c.fillText(MP.t("năng lượng", "energy"), bx0 + 36, by0 - bH - 14, 104);
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Vòng xiếc", "Loop-the-loop"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 46, 180, 60, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("mgh = ½mv² + mgy", W - 106, 70, 166); c.fillText(MP.t("đỉnh vòng: v² ≥ gR", "top: v² ≥ gR"), W - 106, 96, 166);
    if (ketQua) { c.font = "800 16px 'Be Vietnam Pro', Arial"; c.fillStyle = ketQua === "qua" ? "#2f9e44" : "#e03131"; c.textAlign = "center"; c.fillText(ketQua === "qua" ? MP.t("Bi qua được vòng", "The ball loops the loop") : MP.t("Bi rời đường ray", "The ball leaves the track"), 300, 140, 300); }
  }
  function capNhat() {
    $("h-ra").textContent = chu(h(), 2) + " m"; $("r-ra").textContent = chu(R() * 100, 0) + " cm";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    const hMin = (k() < 1 ? 2.7 : 2.5) * R(), vT = v2(2 * R());
    $("so-lieu").innerHTML = o(hai("Độ cao thả nhỏ nhất", "Minimum release height"), chu(hMin, 2) + " m", k() < 1 ? "2,7R" : "2,5R") +
      o(hai("Tốc độ ở chân dốc", "Speed at the bottom"), chu(Math.sqrt(v2(0)), 2) + " m/s") +
      o(hai("Tốc độ ở đỉnh vòng (nếu tới được)", "Speed at the top (if reached)"), vT > 0 ? chu(Math.sqrt(vT), 2) + " m/s" : "–", hai("cần ≥ √(gR) = ", "needs ≥ √(gR) = ") + chu(Math.sqrt(G * R()), 2) + " m/s") +
      o(hai("Phản lực ở đỉnh vòng", "Normal force at the top"), vT > 0 ? chu(vT / R() / G - 1, 2) + " mg" : "–");
    $("kq").innerHTML = h() >= hMin
      ? hai("Thả đủ cao: ở đỉnh vòng v² ≥ gR nên phản lực N ≥ 0, đường ray vẫn đỡ được bi và bi đi hết vòng. Cơ năng luôn bảo toàn: thế năng (xanh) giảm bao nhiêu thì động năng (cam) tăng bấy nhiêu.", "Released high enough: at the top v² ≥ gR, so N ≥ 0, the track keeps pushing on the ball and it goes all the way round. Mechanical energy is conserved: whatever potential energy (blue) is lost becomes kinetic energy (orange).")
      : hai("Thả thấp hơn h_min: trước khi tới đỉnh, phản lực N giảm về 0 nên bi rời đường ray và chuyển động như vật bị ném xiên. Thả thấp hơn nữa (h ≤ R) thì bi chỉ lên đến độ cao h rồi trượt ngược lại.", "Released below h_min: before the top, N drops to zero, so the ball leaves the track and moves like a projectile. Released even lower (h ≤ R), the ball only rises to height h and slides back.");
  }
  ["h", "r", "lan"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (pha === "xong") datLai(); if (pha === "cho") pha = "ray"; chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
