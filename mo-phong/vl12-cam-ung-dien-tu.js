/* Từ trường nam châm và hiện tượng cảm ứng điện từ (Vật lí 12, Bài 14 và Bài 16 – Kết nối tri thức). Hình 3D (ba-chieu.js).
   Đường sức vẽ theo mô hình hai cực từ của thanh nam châm. Từ thông qua cuộn dây bán kính a tính theo lưỡng cực từ m nằm trên trục:
   Φ = μ₀·m·a² / (2(a² + d²)^{3/2}); e = −N·dΦ/dt; I = e/R (điện kế có R = 10 Ω). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const MU = 4 * Math.PI * 1e-7, A = 0.02, R = 10, LNC = 10, W = 640, H = 400;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 260);
  const cam = BC.mayQuay(cv, { cx: 320, cy: 165, k: 13, yaw: 0.35, pitch: 0.3, f: 120 });
  cam.tuXoay = false;
  let x = -18, v = 0, chieu = 0, vet = [], dinh = 0, kim = 0;
  const f = function (q, n) { const r = MP.so(q, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tso() { return { N: +$("N").value, m: +$("m").value, vt: +$("v").value }; }
  function tinh(p, xm, vm) {
    const d = (0 - xm) / 100, Phi = MU * p.m * A * A / (2 * Math.pow(A * A + d * d, 1.5));
    const e = -p.N * 1.5 * MU * p.m * A * A * d * (vm) / Math.pow(A * A + d * d, 2.5);
    return { Phi: Phi, e: e, I: e / R };
  }
  // đường sức của thanh nam châm (mô hình hai cực ở hai đầu), toạ độ cm, tâm thanh ở gốc
  const DUONG = (function () {
    const ds = [], cuc = LNC / 2 - 0.5;
    function B(px, py) {
      const a1 = px - cuc, b1 = py, r1 = Math.pow(a1 * a1 + b1 * b1, 1.5), a2 = px + cuc, b2 = py, r2 = Math.pow(a2 * a2 + b2 * b2, 1.5);
      return [a1 / r1 - a2 / r2, b1 / r1 - b2 / r2];
    }
    for (let k = 0; k < 14; k++) {
      const g = -Math.PI * 0.85 + k * (Math.PI * 1.7 / 13);
      let px = cuc + 0.6 * Math.cos(g), py = 0.6 * Math.sin(g); const d = [[px, py]];
      for (let i = 0; i < 400; i++) {
        const b = B(px, py), L = Math.hypot(b[0], b[1]); px += 0.35 * b[0] / L; py += 0.35 * b[1] / L; d.push([px, py]);
        if (Math.hypot(px + cuc, py) < 0.5 || Math.abs(px) > 40 || Math.abs(py) > 22) break;
      }
      ds.push(d);
    }
    return { ds: ds, B: B };
  })();
  function ve(dtg) {
    const p = tso(), c = ctx;
    // nam châm chuyển động đều qua cuộn dây
    if (chieu) { x += chieu * p.vt * 100 * dtg * +$("toc").value; v = chieu * p.vt; if ((chieu > 0 && x >= 18) || (chieu < 0 && x <= -18)) { x = Math.max(-18, Math.min(18, x)); chieu = 0; v = 0; } }
    const s = tinh(p, x, v);
    if (chieu) { vet.push([vet.length ? vet[vet.length - 1][0] + dtg * +$("toc").value : 0, s.e, s.Phi]); if (Math.abs(s.e) > Math.abs(dinh)) dinh = s.e; }
    const P = function (X, Y, Z) { return cam.chieu(X, Y, Z || 0); };
    MP.nen(c, W, H);
    // kim nam châm thử chỉ hướng từ trường trong mặt phẳng ngang
    if ($("kim").checked) for (let gx = -24; gx <= 24; gx += 6) for (let gy = -12; gy <= 12; gy += 6) {
      if (Math.abs(gy) < 3 && Math.abs(gx - x) < LNC / 2 + 1) continue;
      const b = DUONG.B(gx - x, gy), L = Math.hypot(b[0], b[1]), ux = b[0] / L, uy = b[1] / L;
      const T = P(gx, 0, gy), N1 = P(gx + 1.6 * ux, 0, gy + 1.6 * uy), S1 = P(gx - 1.6 * ux, 0, gy - 1.6 * uy);
      c.lineWidth = 3; c.strokeStyle = "#c8441b"; c.beginPath(); c.moveTo(T.X, T.Y); c.lineTo(N1.X, N1.Y); c.stroke(); c.strokeStyle = "#2a5d8f"; c.beginPath(); c.moveTo(T.X, T.Y); c.lineTo(S1.X, S1.Y); c.stroke(); c.lineWidth = 1;
    }
    // đường sức từ trong mặt phẳng thẳng đứng chứa trục nam châm
    if ($("ds").checked) {
      c.strokeStyle = "rgba(11,122,117,.55)"; c.lineWidth = 1.3;
      DUONG.ds.forEach(function (d) { [1, -1].forEach(function (sg) { c.beginPath(); d.forEach(function (q, i) { const r = P(q[0] + x, sg * q[1], 0); if (i) c.lineTo(r.X, r.Y); else c.moveTo(r.X, r.Y); }); c.stroke(); }); });
      c.lineWidth = 1;
    }
    // cuộn dây (phần sau), nam châm, cuộn dây (phần trước)
    const nVong = Math.round(6 + p.N / 100);
    function cuon(truoc) {
      c.strokeStyle = truoc ? "#b8742a" : "rgba(184,116,42,.45)"; c.lineWidth = 2;
      for (let i = 0; i <= nVong * 24; i++) {
        const t = i / (nVong * 24), g = t * nVong * 2 * Math.PI, X = -3 + 6 * t, Y = 2 * Math.cos(g), Z = 2 * Math.sin(g);
        const q = P(X, Y, Z); const ok = truoc ? Z < 0 : Z >= 0;
        if (i === 0 || !ok) c.moveTo(q.X, q.Y); else c.lineTo(q.X, q.Y);
      }
      c.stroke(); c.lineWidth = 1;
    }
    c.beginPath(); cuon(false);
    const hop = function (x0, x1, mau) {
      const mt = [[[x0, -1, -1], [x1, -1, -1], [x1, 1, -1], [x0, 1, -1]], [[x0, 1, -1], [x1, 1, -1], [x1, 1, 1], [x0, 1, 1]], [[x1, -1, -1], [x1, -1, 1], [x1, 1, 1], [x1, 1, -1]], [[x0, -1, -1], [x0, -1, 1], [x0, 1, 1], [x0, 1, -1]]];
      mt.forEach(function (m, i) { c.beginPath(); m.forEach(function (r, j) { const q = P(r[0], r[1], r[2]); if (j) c.lineTo(q.X, q.Y); else c.moveTo(q.X, q.Y); }); c.closePath(); c.fillStyle = mau[i === 0 ? 0 : i === 1 ? 1 : 2]; c.fill(); });
    };
    hop(x - LNC / 2, x, ["#2a5d8f", "#4a7fb5", "#1d4670"]); hop(x, x + LNC / 2, ["#c8441b", "#e0643a", "#8a2a0c"]);
    c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const qN = P(x + LNC / 4, 0, -1.05), qS = P(x - LNC / 4, 0, -1.05); c.fillText("N", qN.X, qN.Y + 5); c.fillText("S", qS.X, qS.Y + 5);
    c.beginPath(); cuon(true);
    // dây nối và điện kế
    const d0 = P(-3, -2, 0), d1 = P(3, -2, 0), G0 = P(0, -13, 0);
    c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(d0.X, d0.Y); c.lineTo(G0.X - 30, G0.Y - 10); c.moveTo(d1.X, d1.Y); c.lineTo(G0.X + 30, G0.Y - 10); c.stroke();
    const eMax = p.N * 1.5 * MU * p.m * A * A * (A / 2) * p.vt / Math.pow(1.25 * A * A, 2.5); // |e| lớn nhất lí thuyết, tại d = a/2
    const thang = Math.max(1, Math.pow(10, Math.ceil(Math.log10(eMax * 1000 / R))));
    kim += (Math.max(-1, Math.min(1, s.I * 1000 / thang)) - kim) * Math.min(1, dtg * 12);
    c.fillStyle = "#f4f6f8"; c.strokeStyle = "#17283b"; c.beginPath(); c.roundRect(G0.X - 60, G0.Y - 14, 120, 64, 8); c.fill(); c.stroke();
    c.strokeStyle = "#5b6877"; c.beginPath(); c.arc(G0.X, G0.Y + 44, 46, -Math.PI * 0.8, -Math.PI * 0.2); c.stroke();
    for (let i = -5; i <= 5; i++) { const g = -Math.PI / 2 + i * Math.PI * 0.06; c.beginPath(); c.moveTo(G0.X + 46 * Math.cos(g), G0.Y + 44 + 46 * Math.sin(g)); c.lineTo(G0.X + 40 * Math.cos(g), G0.Y + 44 + 40 * Math.sin(g)); c.stroke(); }
    const gk = -Math.PI / 2 + kim * Math.PI * 0.3;
    c.strokeStyle = "#c8441b"; c.lineWidth = 2; c.beginPath(); c.moveTo(G0.X, G0.Y + 44); c.lineTo(G0.X + 44 * Math.cos(gk), G0.Y + 44 + 44 * Math.sin(gk)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("G", G0.X, G0.Y + 38);
    c.font = "10px 'Be Vietnam Pro', Arial"; c.fillText("±" + f(thang, 0) + " mA", G0.X, G0.Y + 48);
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#c8441b"; c.textAlign = "left"; c.fillText("I = " + f(s.I * 1000, 2) + " mA", G0.X + 70, G0.Y + 20);
    c.textAlign = "left"; c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Kim đỏ chỉ hướng Bắc. Đường xanh: đường sức từ. Kéo trên hình để xoay.", "Red needle ends point north. Green lines: field lines. Drag to turn."), 12, 18, 616);
    soLieu(p, s);
  }
  function soLieu(p, s) {
    const ds = [["Φ", f(s.Phi * 1e6, 3) + " µWb"], ["e = −NΔΦ/Δt", f(s.e * 1000, 1) + " mV"], ["I = e/R", f(s.I * 1000, 2) + " mA"], [MP.t("|e| lớn nhất", "Peak |e|"), f(Math.abs(dinh) * 1000, 1) + " mV"], [MP.t("Vị trí nam châm", "Magnet position"), f(x, 1) + " cm"]];
    const el = $("so-lieu"); el.textContent = "";
    ds.forEach(function (q) { const d = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; d.appendChild(sm); d.appendChild(b); el.appendChild(d); });
  }
  function doThi() {
    MP.nenDoThi(ctxDt, W, 260);
    if (vet.length < 2) { ctxDt.fillStyle = "#5b6877"; ctxDt.font = "13px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "center"; ctxDt.fillText(MP.t("Đẩy nam châm qua cuộn dây để vẽ đồ thị e(t).", "Push the magnet through the coil to draw e(t)."), 320, 130); return; }
    const tM = vet[vet.length - 1][0], eM = Math.max.apply(null, vet.map(function (q) { return Math.abs(q[1]); })) * 1000 * 1.15 || 1;
    MP.doThi(ctxDt, { x: 70, y: 14, w: 550, h: 200 }, { xMin: 0, xMax: tM, yMin: -eM, yMax: eM, soLeX: 2, soLeY: eM < 10 ? 1 : 0, tenX: "t (s)", tenY: "e (mV)" },
      [{ kieu: "duong", diem: vet.map(function (q) { return [q[0], q[1] * 1000]; }), mau: "#c8441b", day: 2 }]);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Suất điện động cảm ứng đổi dấu khi nam châm đi qua giữa cuộn dây (định luật Lenz).", "The induced EMF changes sign as the magnet passes the middle of the coil (Lenz's law)."), 70, 250, 550);
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), String(z.N), f(z.m, 1), f(z.v, 2), MP.t(z.ch > 0 ? "đưa vào N trước" : "rút ra", z.ch > 0 ? "in, N first" : "out"), f(z.e * 1000, 1), f(z.e / R * 1000, 2)]
        .forEach(function (q) { const td = document.createElement("td"); td.textContent = q; tr.appendChild(td); });
      b.appendChild(tr);
    });
    let vi = "Bấm Đẩy nam châm qua cuộn dây. Ghi suất điện động lớn nhất, rồi đổi tốc độ v hoặc số vòng N.", en = "Press Push the magnet through. Record the peak EMF, then change the speed v or the number of turns N.";
    if (du.length >= 2) { const a = du[du.length - 2], z = du[du.length - 1]; vi = "Tỉ số |e| hai lần đo cuối: " + f(Math.abs(z.e / a.e), 2) + "; tỉ số N·m·v: " + f(z.N * z.m * z.v / (a.N * a.m * a.v), 2) + ". Suất điện động tỉ lệ với tốc độ biến thiên từ thông."; en = "Ratio of |e| for the last two readings: " + f(Math.abs(z.e / a.e), 2) + "; ratio of N·m·v: " + f(z.N * z.m * z.v / (a.N * a.m * a.v), 2) + ". The EMF is proportional to the rate of change of flux."; }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  let chieuCuoi = 1;
  function day(ch) { if (chieu) return; x = ch > 0 ? -18 : 18; chieu = ch; chieuCuoi = ch; vet = []; dinh = 0; }
  function nhan() { $("N-ra").textContent = $("N").value + MP.t(" vòng", " turns"); $("m-ra").textContent = f(+$("m").value, 1) + " A·m²"; $("v-ra").textContent = f(+$("v").value, 2) + " m/s"; }
  ["N", "m", "v"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("vao").addEventListener("click", function () { day(1); });
  $("ra").addEventListener("click", function () { day(-1); });
  $("ghi").addEventListener("click", function () {
    if (chieu || !vet.length) { $("kq-dt").innerHTML = "<span class='vi'>Chờ nam châm đi hết cuộn dây rồi mới ghi.</span><span class='en'>Wait until the magnet has passed through the coil before recording.</span>"; return; }
    const p = tso(); du.push({ N: p.N, m: p.m, v: p.vt, ch: chieuCuoi, e: dinh }); bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); bang(); doThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 260); doThi(); });
  let truoc = 0, demDt = 0;
  function vong(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); if (chieu || (demDt++ % 30 === 0)) doThi(); requestAnimationFrame(vong); }
  nhan(); nut2D(); bang(); requestAnimationFrame(vong);
})();
