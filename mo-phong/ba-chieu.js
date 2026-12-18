/* Vẽ 3D gọn nhẹ trên canvas 2D cho các mô phỏng Góc Lý - Tin.
   Không cần WebGL nên chạy được trên mọi điện thoại. Kéo ngang/dọc trên hình để xoay;
   nút "Xem 2D" chuyển sang hình phẳng nhìn thẳng, vẽ nhẹ hơn cho máy yếu. */
(function () {
  "use strict";
  const KHOA = "mo-phong-xem-2d";
  const BC = {};
  BC.xem2D = function () { try { return localStorage.getItem(KHOA) === "1"; } catch (e) { return false; } };
  BC.datXem2D = function (v) { try { localStorage.setItem(KHOA, v ? "1" : "0"); } catch (e) { /* bỏ qua */ } };

  /* Máy quay: góc xoay quanh trục đứng (yaw), góc nghiêng (pitch), tâm và tỉ lệ trên canvas. */
  BC.mayQuay = function (cv, o) {
    const cam = { yaw: o.yaw || 0.6, pitch: o.pitch || 0.35, cx: o.cx, cy: o.cy, k: o.k, f: o.f || 7, tuXoay: true, phang: BC.xem2D() };
    let keo = null;
    cv.style.touchAction = "pan-y";
    cv.style.cursor = "grab";
    cv.addEventListener("pointerdown", function (e) { keo = { x: e.clientX, y: e.clientY, yaw: cam.yaw, pitch: cam.pitch }; cam.tuXoay = false; cv.style.cursor = "grabbing"; });
    window.addEventListener("pointermove", function (e) {
      if (!keo || cam.phang) return;
      cam.yaw = keo.yaw + (e.clientX - keo.x) * 0.01;
      cam.pitch = Math.max(-1.2, Math.min(1.2, keo.pitch + (e.clientY - keo.y) * 0.01));
    });
    window.addEventListener("pointerup", function () { keo = null; cv.style.cursor = "grab"; });
    /* Chiếu điểm (x, y, z) của thế giới (y hướng lên) lên canvas: X, Y, độ sâu z, hệ số phóng s. */
    cam.chieu = function (x, y, z) {
      if (cam.phang) return { X: cam.cx + x * cam.k, Y: cam.cy - y * cam.k, z: z, s: 1 };
      const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
      const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const s = cam.f / (cam.f + z2);
      return { X: cam.cx + x1 * cam.k * s, Y: cam.cy - y2 * cam.k * s, z: z2, s: s };
    };
    cam.buoc = function (d) { if (cam.tuXoay && !cam.phang) cam.yaw += d * 0.25; };
    return cam;
  };

  /* Quả cầu có bóng sáng. phang = true: hình tròn tô phẳng (nhẹ hơn). */
  BC.cau = function (c, X, Y, r, mau, toi, phang) {
    if (phang) { c.fillStyle = mau; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.strokeStyle = toi; c.lineWidth = 1; c.stroke(); return; }
    const g = c.createRadialGradient(X - r * 0.35, Y - r * 0.4, r * 0.1, X, Y, r);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.25, mau); g.addColorStop(1, toi);
    c.fillStyle = g; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill();
  };

  /* Khung hộp chữ nhật tâm (0, y0, 0), cạnh a × b × a. Cạnh phía sau vẽ nét đứt. */
  BC.khungHop = function (c, cam, a, b, y0) {
    const h = a / 2, d = [];
    for (const x of [-h, h]) for (const y of [y0 - b / 2, y0 + b / 2]) for (const z of [-h, h]) d.push([x, y, z]);
    const p = d.map(function (q) { return cam.chieu(q[0], q[1], q[2]); });
    const canh = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    const zMax = Math.max.apply(null, p.map(function (q) { return q.z; }));
    c.lineWidth = 1.5;
    canh.forEach(function (e) {
      const A = p[e[0]], B = p[e[1]], sau = !cam.phang && (Math.abs(A.z - zMax) < 1e-6 || Math.abs(B.z - zMax) < 1e-6);
      c.strokeStyle = sau ? "rgba(23,40,59,.25)" : "rgba(23,40,59,.6)";
      c.setLineDash(sau ? [5, 5] : []);
      c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.stroke();
    });
    c.setLineDash([]);
  };
  window.BC = BC;
})();
