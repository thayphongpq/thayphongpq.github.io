/* Xi lanh – áp kế – đồ thị p-V (Vật lí 12, Bài 9–11: định luật Boyle, Charles, phương trình trạng thái). Hình 3D (ba-chieu.js).
   Lượng khí n = 0,01 mol trong xi lanh bán kính 3 cm: pV = nRT. Ba quá trình: đẳng nhiệt (đổi V, giữ T), đẳng tích (khoá pít-tông, đổi T),
   đẳng áp (pít-tông tự do, đổi T). Phân tử khí vẽ tượng trưng, tốc độ tỉ lệ √T. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, n = 0.01, Rk = 8.31, RC = 3, A = Math.PI * RC * RC, HC = 22;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, W, 300);
  const cam = BC.mayQuay(cv, { cx: 300, cy: 220, k: 12.5, yaw: 0.5, pitch: 0.28, f: 90 });
  cam.tuXoay = false;
  let V = 0.25, T = 300, tach = 0, tachDich = 0, vet = [], diem = [];
  const f = function (q, k) { const r = MP.so(q, k); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const P = function (x, y, z) { return cam.chieu(x, y, z); };
  const pTinh = function (v, t) { return n * Rk * t / (v * 1e-3); };
  let p = pTinh(V, T), pDat = p;
  const ht = function () { return V * 1000 / A; }; // chiều cao cột khí (cm)
  // phân tử khí: toạ độ trụ (r, góc, độ cao tỉ lệ)
  const pt = [];
  for (let i = 0; i < 70; i++) pt.push({ x: (Math.random() * 2 - 1) * RC * 0.8, z: (Math.random() * 2 - 1) * RC * 0.8, y: Math.random(), vx: Math.random() * 2 - 1, vy: Math.random() * 2 - 1, vz: Math.random() * 2 - 1 });

  function cheDo() { return $("qt").value; }
  function voiTay() {
    const m = cheDo();
    $("V").disabled = m !== "nhiet"; $("T").disabled = m === "nhiet";
    $("dong-V").style.opacity = m === "nhiet" ? 1 : 0.5; $("dong-T").style.opacity = m === "nhiet" ? 0.5 : 1;
  }
  function capNhat() {
    const m = cheDo();
    if (m === "nhiet") {
      const V0 = V, V1 = +$("V").value; T = +$("T").value;
      for (let k = 1; k < 12 && Math.abs(V1 - V0) > 0.01; k++) { const v = V0 + (V1 - V0) * k / 12; vet.push([v, pTinh(v, T) / 1000]); }
      V = V1; p = pTinh(V, T);
    }
    else if (m === "tich") { T = +$("T").value; p = pTinh(V, T); }
    else { T = +$("T").value; V = n * Rk * T / pDat * 1e3; V = Math.max(0.05, Math.min(0.6, V)); $("V").value = V; p = pTinh(V, T); }
    if (!vet.length || Math.abs(vet[vet.length - 1][0] - V) > 0.002 || Math.abs(vet[vet.length - 1][1] - p / 1000) > 0.5) vet.push([V, p / 1000]);
    if (vet.length > 400) vet.shift();
    nhan();
  }
  function veOng(c, y0, y1, r, mauCanh, sau) {
    // nửa sau hoặc nửa trước của thành ống trụ đứng
    const N = 28; c.strokeStyle = mauCanh; c.lineWidth = 1.4;
    const q = [];
    for (let i = 0; i <= N; i++) { const a = i / N * Math.PI * 2; q.push([r * Math.cos(a), r * Math.sin(a)]); }
    [y0, y1].forEach(function (y) {
      c.beginPath();
      q.forEach(function (o, i) { const A1 = P(o[0], y, o[1]); if (i) c.lineTo(A1.X, A1.Y); else c.moveTo(A1.X, A1.Y); });
      c.stroke();
    });
    // hai đường sinh ở mép hình
    let trai = null, phai = null;
    q.forEach(function (o) { const A1 = P(o[0], y0, o[1]); if (!trai || A1.X < trai.X) trai = { X: A1.X, o: o }; if (!phai || A1.X > phai.X) phai = { X: A1.X, o: o }; });
    [trai, phai].forEach(function (g) { const a = P(g.o[0], y0, g.o[1]), b = P(g.o[0], y1, g.o[1]); c.beginPath(); c.moveTo(a.X, a.Y); c.lineTo(b.X, b.Y); c.stroke(); });
    if (sau) return;
  }
  function dia(c, y, r, mau, vien) {
    c.fillStyle = mau; c.strokeStyle = vien || "rgba(23,40,59,.6)"; c.beginPath();
    for (let i = 0; i <= 32; i++) { const a = i / 32 * Math.PI * 2, A1 = P(r * Math.cos(a), y, r * Math.sin(a)); if (i) c.lineTo(A1.X, A1.Y); else c.moveTo(A1.X, A1.Y); }
    c.closePath(); c.fill(); c.stroke();
  }
  function nhanChu(c, q, vi, en) {
    const A1 = P(q[0], q[1], q[2]); c.font = "bold 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const s = MP.t(vi, en), w = c.measureText(s).width + 10;
    c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(A1.X - w / 2, A1.Y - 16, w, 18); c.fillStyle = "#17283b"; c.fillText(s, A1.X, A1.Y - 3);
  }
  function apKe(c, X, Y, r) {
    c.fillStyle = "#fff"; c.strokeStyle = "#17283b"; c.lineWidth = 3; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.stroke(); c.lineWidth = 1;
    const pMax = 500, g0 = Math.PI * 0.75, g1 = Math.PI * 2.25;
    c.font = "9px Arial"; c.fillStyle = "#17283b"; c.textAlign = "center"; c.textBaseline = "middle";
    for (let k = 0; k <= 5; k++) {
      const g = g0 + (g1 - g0) * k / 5; c.beginPath(); c.moveTo(X + Math.cos(g) * r * 0.8, Y + Math.sin(g) * r * 0.8); c.lineTo(X + Math.cos(g) * r * 0.95, Y + Math.sin(g) * r * 0.95); c.stroke();
      c.fillText(String(k * 100), X + Math.cos(g) * r * 0.62, Y + Math.sin(g) * r * 0.62);
    }
    const g = g0 + (g1 - g0) * Math.min(1, p / 1000 / pMax);
    c.strokeStyle = "#c8441b"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X, Y); c.lineTo(X + Math.cos(g) * r * 0.85, Y + Math.sin(g) * r * 0.85); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.beginPath(); c.arc(X, Y, 3, 0, 7); c.fill();
    c.font = "bold 9px Arial"; c.fillText("kPa", X, Y + r * 0.74); // dưới hẳn hai số 0 và 500 c.textBaseline = "alphabetic";
  }
  function ve(d) {
    const c = ctx; tach += (tachDich - tach) * Math.min(1, d * 6);
    MP.nen(c, W, H);
    const e = tach, y0 = -9, h = ht(), yPit = y0 + h, dPit = 7 * e, dBep = 3.5 * e, dAk = 6 * e;
    // bếp điện dưới đáy, sáng theo nhiệt độ
    const nong = Math.max(0, Math.min(1, (T - 250) / 350));
    dia(c, y0 - 1.6 - dBep, RC + 1.5, "rgb(" + Math.round(70 + 185 * nong) + "," + Math.round(70 + 40 * nong) + ",60)");
    dia(c, y0 - 0.6 - dBep, RC + 1.5, "#4a525b");
    // đáy xi lanh và thành sau
    dia(c, y0, RC, "rgba(200,215,230,.6)");
    veOng(c, y0, y0 + HC, RC, "rgba(23,40,59,.35)", true);
    // phân tử khí
    const tocPT = Math.sqrt(T / 300) * 9;
    pt.forEach(function (q) {
      q.x += q.vx * tocPT * d; q.z += q.vz * tocPT * d; q.y += q.vy * tocPT * d / Math.max(2, h);
      if (Math.hypot(q.x, q.z) > RC * 0.85) { q.vx = -q.vx; q.vz = -q.vz; q.x *= 0.97; q.z *= 0.97; }
      if (q.y < 0.02) { q.y = 0.02; q.vy = Math.abs(q.vy); } if (q.y > 0.98) { q.y = 0.98; q.vy = -Math.abs(q.vy); }
      const A1 = P(q.x, y0 + q.y * h, q.z); BC.cau(c, A1.X, A1.Y, 3.2 * A1.s, "#3f78ad", "#1f4b75", cam.phang);
    });
    // pít-tông và cán
    const yp = yPit + dPit;
    dia(c, yp, RC - 0.1, "#9aa5b1"); dia(c, yp + 1.2, RC - 0.1, "#c3cbd4");
    const a1 = P(0, yp + 1.2, 0), a2 = P(0, yp + 9 + dPit * 0.3, 0);
    c.strokeStyle = "#6b7682"; c.lineWidth = 6; c.beginPath(); c.moveTo(a1.X, a1.Y); c.lineTo(a2.X, a2.Y); c.stroke(); c.lineWidth = 1;
    if (cheDo() === "tich") { c.fillStyle = "#c8441b"; c.font = "bold 12px Arial"; c.textAlign = "left"; c.fillText(MP.t("khoá", "locked"), a2.X + 8, a2.Y + 4); }
    // thành trước (mờ)
    veOng(c, y0, y0 + HC, RC, "rgba(23,40,59,.7)", false);
    // ống nối và áp kế
    const ak = P(RC + 3 + dAk, y0 + 3, 0), oc = P(RC, y0 + 3, 0);
    c.strokeStyle = "#6b7682"; c.lineWidth = 4; c.beginPath(); c.moveTo(oc.X, oc.Y); c.lineTo(ak.X, ak.Y); c.stroke(); c.lineWidth = 1;
    apKe(c, ak.X + 30, ak.Y - 10, 34);
    // nhiệt kế
    const nk = P(-RC - 3 - dAk, y0 + 6, 0);
    c.fillStyle = "#fff"; c.strokeStyle = "#17283b"; c.fillRect(nk.X - 30, nk.Y - 12, 60, 24); c.strokeRect(nk.X - 30, nk.Y - 12, 60, 24);
    c.fillStyle = "#c8441b"; c.font = "bold 12px Arial"; c.textAlign = "center"; c.fillText(f(T, 0) + " K", nk.X, nk.Y + 4);
    if (tach > 0.35) {
      nhanChu(c, [0, yp + 10, 0], "Pít-tông và cán", "Piston and rod");
      nhanChu(c, [-RC - 5, y0 + HC - 6, 0], "Xi lanh chứa khí", "Cylinder of gas");
      nhanChu(c, [RC + 7 + dAk, y0 + 10, 0], "Áp kế", "Pressure gauge");
      nhanChu(c, [-RC - 4 - dAk, y0 + 9, 0], "Nhiệt kế", "Thermometer");
      nhanChu(c, [RC + 7, y0 - 1 - dBep, 0], "Bếp điện", "Heater");
    }
    soLieu();
  }
  function soLieu() {
    const el = $("so-lieu"); el.textContent = "";
    [["V", f(V, 3) + " L"], ["p", f(p / 1000, 1) + " kPa"], ["T", f(T, 0) + " K (" + f(T - 273, 0) + " °C)"], ["pV/T", f(p * V * 1e-3 / T, 4) + " J/K"]]
      .forEach(function (q) { const dv = document.createElement("div"), sm = document.createElement("small"), b = document.createElement("b"); sm.textContent = q[0]; b.textContent = q[1]; dv.appendChild(sm); dv.appendChild(b); el.appendChild(dv); });
  }
  function doThi() {
    MP.nenDoThi(ctxDt, W, 300);
    const day = [];
    [200, 300, 400, 500].forEach(function (tt) {
      const d = []; for (let v = 0.05; v <= 0.6001; v += 0.01) d.push([v, pTinh(v, tt) / 1000]);
      day.push({ kieu: "duong", diem: d, mau: tt === Math.round(T) ? "#2e8b3d" : "rgba(91,104,119,.35)", day: tt === Math.round(T) ? 2 : 1, net: [5, 5] });
    });
    const dT = []; for (let v = 0.05; v <= 0.6001; v += 0.01) dT.push([v, pTinh(v, T) / 1000]);
    day.push({ kieu: "duong", diem: dT, mau: "#2e8b3d", day: 1.5, net: [2, 3] });
    if (vet.length > 1) day.push({ kieu: "duong", diem: vet, mau: "#c8441b", day: 2.5 });
    if (diem.length) day.push({ kieu: "diem", diem: diem.map(function (z) { return [z.V, z.p / 1000]; }), mau: "#17283b", r: 4 });
    day.push({ kieu: "diem", diem: [[V, p / 1000]], mau: "#c8441b", r: 6 });
    MP.doThi(ctxDt, { x: 70, y: 14, w: 550, h: 236 }, { xMin: 0, xMax: 0.6, yMin: 0, yMax: 600, soLeX: 1, soLeY: 0, tenX: "V (L)", tenY: "p (kPa)" }, day);
    ctxDt.fillStyle = "#5b6877"; ctxDt.font = "11px 'Be Vietnam Pro', Arial"; ctxDt.textAlign = "left";
    ctxDt.fillText(MP.t("Nét đứt: đường đẳng nhiệt 200, 300, 400, 500 K. Đỏ: đường đi của trạng thái khí.", "Dashed: isotherms at 200, 300, 400, 500 K. Red: path of the gas state."), 70, 290, 550);
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    diem.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(z.ten[0], z.ten[1]), f(z.V, 3), f(z.p / 1000, 1), f(z.T, 0), f(z.p * z.V / 1000, 1)].forEach(function (q) { const td = document.createElement("td"); td.textContent = q; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  const TEN = { nhiet: ["đẳng nhiệt", "isothermal"], tich: ["đẳng tích", "isochoric"], ap: ["đẳng áp", "isobaric"] };
  function nhan() {
    $("V-ra").textContent = f(+$("V").value, 3) + " L"; $("T-ra").textContent = f(+$("T").value, 0) + " K";
    $("tach-ra").textContent = Math.round(+$("tach").value * 100) + " %";
  }
  function goiY() {
    const m = cheDo();
    const vi = { nhiet: "Đẳng nhiệt: kéo thanh V để nén hay giãn khí, giữ nguyên T. Tích pV không đổi (định luật Boyle).", tich: "Đẳng tích: pít-tông bị khoá, kéo thanh T để đun nóng hay làm lạnh. p tỉ lệ thuận với T (định luật Charles).", ap: "Đẳng áp: pít-tông tự do, kéo thanh T. Thể tích tăng theo nhiệt độ, áp suất giữ nguyên." }[m];
    const en = { nhiet: "Isothermal: move the V slider to compress or expand the gas at constant T. The product pV stays the same (Boyle's law).", tich: "Isochoric: the piston is locked; move the T slider to heat or cool. p is proportional to T (Charles's law).", ap: "Isobaric: the piston is free; move the T slider. The volume rises with temperature while the pressure stays the same." }[m];
    $("kq").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  $("V").addEventListener("input", capNhat);
  $("T").addEventListener("input", capNhat);
  $("tach").addEventListener("input", function () { tachDich = +$("tach").value; nhan(); });
  $("qt").addEventListener("change", function () { pDat = p; vet = [[V, p / 1000]]; voiTay(); goiY(); doThi(); });
  $("ghi").addEventListener("click", function () { diem.push({ V: V, p: p, T: T, ten: TEN[cheDo()] }); bang(); doThi(); });
  $("xoa").addEventListener("click", function () { diem.length = 0; vet = [[V, p / 1000]]; bang(); doThi(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nhan(); nut2D(); goiY(); bang(); doThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, W, 300); doThi(); });
  let truoc = 0, dem = 0;
  function vong(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); if (dem++ % 6 === 0) doThi(); requestAnimationFrame(vong); }
  vet = [[V, p / 1000]]; nhan(); voiTay(); nut2D(); goiY(); bang(); requestAnimationFrame(vong);
})();
