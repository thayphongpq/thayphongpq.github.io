/* Drone bốn cánh quạt nhìn từ bên cạnh (Vật lí 10, Bài 15–17). Phần vật lí, không đụng tới giao diện.
   Lực đẩy T của các cánh quạt vuông góc với thân; thân nghiêng góc α so với phương ngang thì T lệch α so với phương thẳng đứng.
   Lực cản không khí lấy tỉ lệ với vận tốc: Fc = −k·v. Chiều dương: x sang phải, y hướng lên. */
(function (goc, f) { const D = f(); if (typeof module === "object" && module.exports) module.exports = D; else goc.Drone = D; })(this, function () {
  "use strict";
  const g = 9.8;
  /* Các lực tác dụng lên drone ở trạng thái s = {x, y, vx, vy}; dk = {m, T, a (rad), k} */
  function luc(s, dk) {
    const sn = Math.sin(dk.a), cs = Math.cos(dk.a);
    const P = dk.m * g, Tx = dk.T * sn, Ty = dk.T * cs, Cx = -dk.k * s.vx, Cy = -dk.k * s.vy;
    let N = 0;
    const datDat = s.y <= 1e-9 && s.vy <= 1e-9;
    if (datDat && Ty + Cy < P) N = P - Ty - Cy; // mặt đất đỡ drone khi lực nâng chưa thắng trọng lực
    const Fx = datDat ? 0 : Tx + Cx; // đứng trên đất: chân đế bám đất, không trượt ngang
    const Fy = Ty + Cy + N - P;
    return { P: P, T: dk.T, Tx: Tx, Ty: Ty, Cx: Cx, Cy: Cy, N: N, Fx: Fx, Fy: Fy, ax: Fx / dk.m, ay: Fy / dk.m, datDat: datDat };
  }
  /* Một bước thời gian dt (s), chia nhỏ để ổn định. Trả về trạng thái mới và tốc độ lúc chạm đất nếu có. */
  function buoc(s, dk, dt) {
    const n = Math.max(1, Math.ceil(dt / 0.002)), h = dt / n;
    let o = { x: s.x, y: s.y, vx: s.vx, vy: s.vy }, cham = null;
    for (let i = 0; i < n; i++) {
      const L = luc(o, dk);
      o.vx += L.ax * h; o.vy += L.ay * h;
      if (L.datDat && L.Fy <= 0) { o.vx = 0; o.vy = 0; }
      o.x += o.vx * h; o.y += o.vy * h;
      if (o.y < 0) { cham = Math.hypot(o.vx, o.vy); o.y = 0; o.vy = 0; o.vx = 0; }
    }
    return { s: o, cham: cham };
  }
  /* Lực đẩy cần để drone đứng yên trên không (α = 0): T = mg */
  function treo(m) { return m * g; }
  /* Lực đẩy cần để bay ngang ở độ cao không đổi khi thân nghiêng α: T cosα = mg */
  function bayNgang(m, a) { return m * g / Math.cos(a); }
  /* Gia tốc ngang lúc bắt đầu bay ngang (v = 0): a = g tanα */
  function giaTocNgang(a) { return g * Math.tan(a); }
  /* Tốc độ ngang giới hạn khi có lực cản Fc = kv và vẫn giữ độ cao: v = mg tanα / k */
  function vGioiHan(m, a, k) { return k > 0 ? m * g * Math.tan(a) / k : Infinity; }
  return { g: g, luc: luc, buoc: buoc, treo: treo, bayNgang: bayNgang, giaTocNgang: giaTocNgang, vGioiHan: vGioiHan };
});
