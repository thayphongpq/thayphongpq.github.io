/* Moment lực – quy tắc moment (Vật lí 10, Bài 21 – Kết nối tri thức). Hình 3D trên canvas 2D (ba-chieu.js).
   Thanh nhẹ quay quanh trục ở giữa, lỗ treo cách nhau 5 cm. Quả nặng 50 g, g = 9,8 m/s². M = F·d. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.8, M0 = 0.05, W = 640, H = 380;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 240), goc = 0;
  const cam = BC.mayQuay(cv, { cx: 320, cy: 150, k: 7.6, yaw: 0.12, pitch: 0.14, f: 160 });
  cam.tuXoay = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tinh() {
    const n1 = +$("n1").value, d1 = +$("d1").value / 100, n2 = +$("n2").value, d2 = +$("d2").value / 100, lk = $("phai").selectedIndex === 1;
    const F1 = n1 * M0 * G, M1 = F1 * d1;
    const F2 = lk ? M1 / d2 : n2 * M0 * G, M2 = F2 * d2;
    return { n1: n1, d1: d1, n2: n2, d2: d2, lk: lk, F1: F1, M1: M1, F2: F2, M2: M2, cb: Math.abs(M1 - M2) < 1e-9 };
  }
  function hop(c, P, x0, x1, y0, y1, z0, z1, mau) {
    [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]]]
      .map(function (m, i) { const p = m.map(function (r) { return P(r[0], r[1], r[2]); }); return { p: p, z: p.reduce(function (s, r) { return s + r.z; }, 0) / 4, i: i }; })
      .sort(function (a, b) { return b.z - a.z; })
      .forEach(function (m) { c.beginPath(); m.p.forEach(function (r, j) { if (j) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y); }); c.closePath(); c.fillStyle = mau[Math.min(m.i, 2)]; c.fill(); c.strokeStyle = "rgba(0,0,0,.2)"; c.stroke(); });
  }
  function ve(dtg) {
    const s = tinh(), c = ctx;
    const dich = s.cb ? 0 : (s.M1 > s.M2 ? 1 : -1) * 12 * Math.PI / 180; // lệch về bên có moment lớn hơn, tới chốt chặn 12°
    goc += (dich - goc) * Math.min(1, dtg * 4);
    const P = function (x, y, z) { return cam.chieu(x, y, z || 0); };
    const cs = Math.cos(goc), sn = Math.sin(goc);
    const T = function (x) { return [-x * cs, -x * sn]; }; // điểm cách trục x (cm) trên thanh; x > 0 ở bên trái
    MP.nen(c, W, H);
    // đế và giá đỡ
    hop(c, P, -14, 14, -24, -22, -6, 6, ["#6c8299", "#8fa3b8", "#55697e"]);
    hop(c, P, -1, 1, -22, 0, -1, 1, ["#8fa3b8", "#b7c6d4", "#6c8299"]);
    // thanh có lỗ treo, quay quanh trục O
    const L = 30, day = 0.8, sau = 0.6;
    const g4 = [T(L), T(-L)];
    const A = P(g4[0][0], g4[0][1] + day, -sau), B = P(g4[1][0], g4[1][1] + day, -sau), C2 = P(g4[1][0], g4[1][1] - day, -sau), D = P(g4[0][0], g4[0][1] - day, -sau);
    const A2 = P(g4[0][0], g4[0][1] + day, sau), B2 = P(g4[1][0], g4[1][1] + day, sau);
    c.fillStyle = "#c9ced6"; c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.lineTo(B2.X, B2.Y); c.lineTo(A2.X, A2.Y); c.closePath(); c.fill();
    const gt = c.createLinearGradient(0, A.Y, 0, D.Y); gt.addColorStop(0, "#e6eaef"); gt.addColorStop(1, "#9aa7b4");
    c.fillStyle = gt; c.beginPath(); c.moveTo(A.X, A.Y); c.lineTo(B.X, B.Y); c.lineTo(C2.X, C2.Y); c.lineTo(D.X, D.Y); c.closePath(); c.fill(); c.strokeStyle = "rgba(0,0,0,.3)"; c.stroke();
    c.fillStyle = "#17283b"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let x = -25; x <= 25; x += 5) { const q = T(x), r = P(q[0], q[1], -sau); c.beginPath(); c.arc(r.X, r.Y, 2.2, 0, 7); c.fill(); if (x) { const r2 = P(q[0], q[1] + 2.4, -sau); c.fillText(String(Math.abs(x)), r2.X, r2.Y); } }
    const O = P(0, 0, -sau - 0.5); BC.cau(c, O.X, O.Y, 5, "#f4f6f8", "#3f444c", cam.phang); c.fillText("O", O.X, O.Y - 10);
    // quả nặng bên trái
    treo(c, P, T(s.d1 * 100), s.n1, "#c8441b");
    // bên phải: quả nặng hoặc lực kế kéo thẳng đứng xuống
    const q2 = T(-s.d2 * 100);
    if (!s.lk) treo(c, P, q2, s.n2, "#2a5d8f");
    else {
      const top = P(q2[0], q2[1], 0), k0 = P(q2[0], q2[1] - 6, 0), k1 = P(q2[0], q2[1] - 20, 0);
      c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(top.X, top.Y); c.lineTo(k0.X, k0.Y); c.stroke();
      c.fillStyle = "#e9edf2"; c.beginPath(); c.roundRect(k0.X - 9, k0.Y, 18, k1.Y - k0.Y, 4); c.fill(); c.stroke();
      c.fillStyle = "#c8441b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("F₂ = " + f(s.F2, 2) + " N", k0.X + 14, (k0.Y + k1.Y) / 2);
      const tay = P(q2[0], q2[1] - 23, 0); c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(k1.X, k1.Y); c.lineTo(tay.X, tay.Y); c.stroke();
    }
    // nhãn cánh tay đòn
    c.font = "italic 600 13px Cambria, serif"; c.textAlign = "center"; c.fillStyle = "#c8441b";
    const n1p = P(T(s.d1 * 50)[0], T(s.d1 * 50)[1] + 7.5, 0); c.fillText("d₁ = " + f(s.d1 * 100, 0) + " cm", n1p.X, n1p.Y);
    c.fillStyle = "#2a5d8f"; const n2p = P(T(-s.d2 * 50)[0], T(-s.d2 * 50)[1] + 7.5, 0); c.fillText("d₂ = " + f(s.d2 * 100, 0) + " cm", n2p.X, n2p.Y);
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillStyle = s.cb ? "#0b7a75" : "#c8441b";
    c.fillText(s.cb ? MP.t("Thanh cân bằng: M₁ = M₂", "The bar balances: M₁ = M₂") : MP.t("Thanh quay về phía moment lớn hơn", "The bar turns towards the larger moment"), 320, 370);
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Mỗi quả nặng 50 g. Số trên thanh là khoảng cách tới trục O (cm). Kéo trên hình để xoay.", "Each mass is 50 g. Numbers on the bar are distances from the pivot O (cm). Drag to turn."), 12, 18, 616);
    soLieu(s);
  }
  function treo(c, P, q, n, mau) {
    const top = P(q[0], q[1], 0), day = 4;
    const bot = P(q[0], q[1] - day, 0);
    c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(top.X, top.Y); c.lineTo(bot.X, bot.Y); c.stroke();
    for (let i = 0; i < n; i++) {
      const y = q[1] - day - i * 3.2;
      hop(c, P, q[0] - 1.5, q[0] + 1.5, y - 3, y, -1.5, 1.5, [mau, "rgba(255,255,255,.35)", "rgba(0,0,0,.25)"]);
    }
  }
  function soLieu(s) {
    const ds = [["F₁ = n₁mg", f(s.F1, 3) + " N"], ["M₁ = F₁d₁", f(s.M1, 4) + " N·m"], ["F₂", f(s.F2, 3) + " N"], ["M₂ = F₂d₂", f(s.M2, 4) + " N·m"]];
    const el = $("so-lieu"); el.textContent = "";
    ds.forEach(function (q) { const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); el.appendChild(d); });
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.F1, 2), f(z.d1, 2), f(z.M1, 3), f(z.F2, 2), f(z.d2, 2), f(z.M2, 3), z.cb ? MP.t("Có", "Yes") : MP.t("Không", "No")]
        .forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    let vi = "Treo quả nặng hai bên, tìm vị trí để thanh nằm ngang rồi ghi số đo. So sánh M₁ và M₂.", en = "Hang masses on both sides, find where the bar stays level and record it. Compare M₁ and M₂.";
    const cb = du.filter(function (z) { return z.cb; });
    if (cb.length) { const z = cb[cb.length - 1]; vi = "Khi thanh cân bằng: M₁ = " + f(z.M1, 3) + " N·m = M₂. Quy tắc moment: tổng moment làm thanh quay theo chiều kim đồng hồ bằng tổng moment làm thanh quay ngược lại."; en = "When the bar balances: M₁ = " + f(z.M1, 3) + " N·m = M₂. The principle of moments: total clockwise moment equals total anticlockwise moment."; }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
    doThi();
  }
  function doThi() {
    // lực kế cần dùng F₂ theo d₂ để cân bằng moment M₁ hiện tại: F₂ = M₁/d₂ (hypebol)
    const s = tinh(), d = [];
    for (let x = 5; x <= 25; x += 0.25) d.push([x, s.M1 / (x / 100)]);
    const yM = Math.ceil(s.M1 / 0.05 * 1.1 * 10) / 10 || 1;
    const cac = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    const ds = du.filter(function (z) { return z.cb && Math.abs(z.M1 - s.M1) < 1e-9; });
    if (ds.length) cac.push({ kieu: "diem", diem: ds.map(function (z) { return [z.d2 * 100, z.F2]; }), mau: "#c8441b", r: 5 });
    MP.nenDoThi(ctxDt, W, 240);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 180 }, { xMin: 0, xMax: 25, yMin: 0, yMax: yM, soLeX: 0, soLeY: 1, tenX: "d₂ (cm)", tenY: "F₂ (N)" }, cac);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Lực F₂ cần để cân bằng M₁ = " + f(s.M1, 3) + " N·m: F₂ = M₁/d₂. Chấm đỏ: lần đo cân bằng.", "Force F₂ needed to balance M₁ = " + f(s.M1, 3) + " N·m: F₂ = M₁/d₂. Red dots: balanced readings."), 64, 230, 556);
  }
  function nhan() { $("n1-ra").textContent = $("n1").value; $("d1-ra").textContent = $("d1").value + " cm"; $("n2-ra").textContent = $("n2").value; $("d2-ra").textContent = $("d2").value + " cm"; }
  ["n1", "d1", "n2", "d2"].forEach(function (id) { $(id).addEventListener("input", function () { nhan(); doThi(); }); });
  $("phai").addEventListener("change", doThi);
  $("ghi").addEventListener("click", function () { const s = tinh(); du.push(s); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 240); doThi(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); nut2D(); bang(); requestAnimationFrame(chay);
})();
