/* Cấu trúc của chất. Sự chuyển thể (Vật lí 12, Bài 1) – mô phỏng 3D mẫu.
   Phần vật lí: mo-phong/loi/chuyen-the.js. Phần vẽ 3D: mo-phong/ba-chieu.js. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const CT = window.ChuyenThe, T0 = -20, N = 64, A = 3, Y0 = -A / 2, R = 0.2;
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 360), ctxDt = MP.ve(dt, 640, 260);
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const cam = BC.mayQuay(cv, { cx: 205, cy: 196, k: 74, yaw: 0.55, pitch: 0.38 });

  /* Phân tử: vị trí nút mạng tinh thể, vị trí, vận tốc, thể (r rắn, l lỏng, k khí). */
  const pt = [], canh = [];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) {
    pt.push({ i: i, j: j, k: k, lx: -0.75 + 0.5 * i, ly: Y0 + 0.25 + 0.5 * j, lz: -0.75 + 0.5 * k, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, th: "r",
      p: [Math.random() * 7, Math.random() * 7, Math.random() * 7], w: [9 + Math.random() * 4, 9 + Math.random() * 4, 9 + Math.random() * 4] });
  }
  pt.forEach(function (a, ia) { pt.forEach(function (b, ib) { if (ib > ia && Math.abs(a.i - b.i) + Math.abs(a.j - b.j) + Math.abs(a.k - b.k) === 1) canh.push([ia, ib]); }); });
  // Phân tử ở mặt ngoài tinh thể tan trước.
  const thuTuTan = pt.map(function (_, i) { return i; }).sort(function (a, b) {
    const d = function (q) { return Math.max(Math.abs(q.i - 1.5), Math.abs(q.j - 1.5), Math.abs(q.k - 1.5)) + 0.01 * (3 - q.j); };
    return d(pt[b]) - d(pt[a]);
  });

  let Q = 0, ts = 0, dang = false, tau = 0, vet = [], moc = {}, tt = null;
  function m() { return +$("m").value / 1000; }
  function P() { return +$("p").value; }
  function datLai() {
    Q = 0; ts = 0; dang = false; vet = [[0, T0]]; moc = {};
    pt.forEach(function (q) { q.th = "r"; q.x = q.lx; q.y = q.ly; q.z = q.lz; q.vx = q.vy = q.vz = 0; });
    tt = CT.trangThai(m(), T0, 0);
    nutChay();
  }
  function nutChay() {
    $("chay").innerHTML = dang ? "<span class='vi'>Tắt bếp</span><span class='en'>Heater off</span>" : "<span class='vi'>Bật bếp đun</span><span class='en'>Heater on</span>";
  }
  function capNhatThe() {
    const nl = Math.round(tt.long * N), nk = Math.round(tt.hoi * N);
    let dangLong = pt.filter(function (q) { return q.th !== "r"; }).length;
    for (let n = 0; dangLong < nl && n < N; n++) { const q = pt[thuTuTan[n]]; if (q.th === "r") { q.th = "l"; q.vx = q.vy = q.vz = 0; dangLong++; } }
    let dangKhi = pt.filter(function (q) { return q.th === "k"; }).length;
    while (dangKhi < nk) {
      let cao = null; pt.forEach(function (q) { if (q.th === "l" && (!cao || q.y > cao.y)) cao = q; });
      if (!cao) break;
      const th = Math.random() * 7, ph = Math.acos(2 * Math.random() - 1);
      cao.th = "k"; cao.vx = Math.sin(ph) * Math.cos(th); cao.vy = Math.abs(Math.cos(ph)); cao.vz = Math.sin(ph) * Math.sin(th); dangKhi++;
    }
  }
  function chuyenDong(d) {
    const Tk = tt.t + 273.15, h = A / 2 - R;
    const biendo = 0.035 * Math.sqrt(Tk / 273), vk = 1.3 * Math.sqrt(Tk / 373), sigma = 2.2 * Math.sqrt(Tk / 273);
    const nl = pt.filter(function (q) { return q.th === "l"; }).length, mucLong = Y0 + Math.max(0.55, nl * 0.125 / (A * A) * 1.6 + 0.35);
    pt.forEach(function (q) {
      if (q.th === "r") {
        q.x = q.lx + biendo * Math.sin(q.w[0] * tau + q.p[0]); q.y = q.ly + biendo * Math.sin(q.w[1] * tau + q.p[1]); q.z = q.lz + biendo * Math.sin(q.w[2] * tau + q.p[2]);
      } else if (q.th === "l") {
        q.vx += MP.gauss(0, sigma) * d; q.vy += MP.gauss(0, sigma) * d - 1.5 * d; q.vz += MP.gauss(0, sigma) * d;
        q.vx *= 0.97; q.vy *= 0.97; q.vz *= 0.97;
        q.x += q.vx * d; q.y += q.vy * d; q.z += q.vz * d;
        if (q.x < -h || q.x > h) { q.x = Math.max(-h, Math.min(h, q.x)); q.vx *= -0.5; }
        if (q.z < -h || q.z > h) { q.z = Math.max(-h, Math.min(h, q.z)); q.vz *= -0.5; }
        if (q.y < Y0 + R) { q.y = Y0 + R; q.vy = Math.abs(q.vy) * 0.5; }
        if (q.y > mucLong) { q.y = mucLong; q.vy = -Math.abs(q.vy) * 0.5; }
      } else {
        const v = Math.hypot(q.vx, q.vy, q.vz) || 1;
        q.vx *= vk / v; q.vy *= vk / v; q.vz *= vk / v;
        q.x += q.vx * d; q.y += q.vy * d; q.z += q.vz * d;
        if (q.x < -h || q.x > h) { q.x = Math.max(-h, Math.min(h, q.x)); q.vx = -q.vx; }
        if (q.z < -h || q.z > h) { q.z = Math.max(-h, Math.min(h, q.z)); q.vz = -q.vz; }
        if (q.y < Y0 + R || q.y > -Y0 - R) { q.y = Math.max(Y0 + R, Math.min(-Y0 - R, q.y)); q.vy = -q.vy; }
      }
    });
    // Phân tử lỏng không chồng lên nhau và lên tinh thể (lực đẩy khi quá gần).
    for (let a = 0; a < N; a++) {
      const p = pt[a]; if (p.th !== "l") continue;
      for (let b = 0; b < N; b++) {
        if (a === b) continue; const q = pt[b]; if (q.th === "k") continue;
        const dx = p.x - q.x, dy = p.y - q.y, dz = p.z - q.z, r2 = dx * dx + dy * dy + dz * dz;
        if (r2 < 0.18 && r2 > 1e-9) { const r = Math.sqrt(r2), day = (0.43 - r) * 0.5 / r; p.x += dx * day; p.y += dy * day; p.z += dz * day; }
      }
    }
  }
  const MAU = { r: ["#a9d1f5", "#2f5f8f"], l: ["#3b82d6", "#123e78"], k: ["#f39a6b", "#a3401b"] };
  function ve3D() {
    const c = ctx, phang = cam.phang;
    BC.khungHop(c, cam, A, A, 0);
    // mặt thoáng chất lỏng
    const ds = pt.map(function (q, i) { const s = cam.chieu(q.x, q.y, q.z); return { i: i, q: q, s: s }; });
    c.strokeStyle = "rgba(47,95,143,.55)"; c.lineWidth = 2;
    canh.forEach(function (e) {
      const a = pt[e[0]], b = pt[e[1]]; if (a.th !== "r" || b.th !== "r") return;
      const A1 = ds[e[0]].s, B1 = ds[e[1]].s; c.beginPath(); c.moveTo(A1.X, A1.Y); c.lineTo(B1.X, B1.Y); c.stroke();
    });
    ds.sort(function (a, b) { return b.s.z - a.s.z; });
    ds.forEach(function (o) { BC.cau(c, o.s.X, o.s.Y, R * cam.k * o.s.s, MAU[o.q.th][0], MAU[o.q.th][1], phang); });
  }
  function dongHo(c, x, y, w, ten, gt, ghiChu) {
    MP.bong(c); c.fillStyle = "#fff"; c.beginPath(); c.roundRect(x, y, w, 50, 10); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#d5dee8"; c.lineWidth = 1; c.stroke();
    c.textAlign = "left"; c.fillStyle = "#5b6b7a"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillText(ten, x + 10, y + 15, w - 20);
    c.fillStyle = "#0f2a44"; c.font = "700 20px 'Be Vietnam Pro', Arial"; c.fillText(gt, x + 10, y + 39, w - 20);
    if (ghiChu) {
      c.font = "700 20px 'Be Vietnam Pro', Arial"; const rong = c.measureText(gt).width;
      c.textAlign = "right"; c.fillStyle = "#8995a2"; c.font = "10px 'Be Vietnam Pro', Arial";
      c.fillText(ghiChu, x + w - 10, y + 39, Math.max(30, w - 34 - rong));
    }
  }
  function ve(d) {
    const c = ctx;
    if (dang) {
      const buoc = d * +$("toc").value;
      Q += P() * buoc; ts += buoc;
      const truoc = tt.gd;
      tt = CT.trangThai(m(), T0, Q);
      if (tt.gd !== truoc) {
        // thời điểm chuyển giai đoạn tính đúng theo ngưỡng Q, không phụ thuộc bước khung hình
        const k = CT.moc(m(), T0);
        for (let g = truoc + 1; g <= tt.gd; g++) moc[g] = { t: ts - (Q - k[g - 1]) / P(), Q: k[g - 1] };
      }
      if (!vet.length || ts - vet[vet.length - 1][0] >= 0.5) vet.push([ts, tt.t]);
      if (tt.gd === 4 && tt.t >= 110) { dang = false; nutChay(); }
      doThi();
    }
    tau += d; cam.buoc(d); capNhatThe(); chuyenDong(Math.min(d, 0.04));
    MP.nen(c, 640, 360);
    ve3D();
    // bảng dụng cụ đo bên phải
    const x = 420, w = 200;
    dongHo(c, x, 16, w, MP.t("Nhiệt kế điện tử", "Digital thermometer"), f(CT.docNhietKe(tt.t), 1) + " °C", MP.t("độ chia 0,1 °C", "0.1 °C steps"));
    dongHo(c, x, 74, w, MP.t("Đồng hồ bấm giây", "Stopwatch"), f(Math.floor(ts * 10) / 10, 1) + " s", MP.t("độ chia 0,1 s", "0.1 s steps"));
    dongHo(c, x, 132, w, MP.t("Nhiệt lượng đã cấp", "Heat supplied") + " Q = Pt", f(Math.round(Q), 0) + " J");
    // thanh tỉ lệ ba thể
    const nr = pt.filter(function (q) { return q.th === "r"; }).length, nl = pt.filter(function (q) { return q.th === "l"; }).length, nk = N - nr - nl;
    c.fillStyle = "#5b6b7a"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Rắn · lỏng · khí (theo khối lượng)", "Solid · liquid · gas (by mass)"), x, 204, w);
    const fr = 1 - tt.long, fl = tt.long - tt.hoi, fk = tt.hoi;
    [[fr, MAU.r[0]], [fl, MAU.l[0]], [fk, MAU.k[0]]].reduce(function (x0, o) { c.fillStyle = o[1]; c.fillRect(x0, 212, w * o[0], 16); return x0 + w * o[0]; }, x);
    c.strokeStyle = "#17283b"; c.lineWidth = 1; c.strokeRect(x, 212, w, 16);
    c.fillStyle = "#17283b"; c.font = "12px 'Be Vietnam Pro', Arial";
    c.fillText(f(fr * 100, 0) + "% · " + f(fl * 100, 0) + "% · " + f(fk * 100, 0) + "%", x, 244);
    // bếp
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Bếp", "Heater") + " P = " + f(P(), 0) + " W" + (dang ? "  🔥" : ""), x, 270);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText((function (g) { return MP.t("Khối lượng nước đá m = " + g, "Mass of ice m = " + g); })(f(m() * 1000, 0) + " g"), x, 290, w);
    c.fillText(MP.t("Nhiệt độ đầu: −20 °C", "Start: −20 °C"), x, 308, w);
    // chú giải
    c.textAlign = "left"; c.font = "12px 'Be Vietnam Pro', Arial";
    let xc = 26;
    [["r", MP.t("rắn", "solid")], ["l", MP.t("lỏng", "liquid")], ["k", MP.t("khí", "gas")]].forEach(function (o) {
      BC.cau(c, xc, 344, 7, MAU[o[0]][0], MAU[o[0]][1], cam.phang); c.fillStyle = "#17283b"; c.fillText(o[1], xc + 12, 348);
      xc += 12 + c.measureText(o[1]).width + 18;
    });
    c.textAlign = "left"; c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial";
    c.fillText(tenGiaiDoan(), 16, 22, 390);
    c.fillStyle = "#8995a2"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(cam.phang ? MP.t("Hình phẳng (2D)", "Flat view (2D)") : MP.t("Kéo trên hình để xoay", "Drag the picture to rotate"), 16, 38, 390);
    soLieu();
  }
  function tenGiaiDoan() {
    return [MP.t("Nước đá nóng lên (rắn)", "Ice warms up (solid)"), MP.t("Đang nóng chảy ở 0 °C", "Melting at 0 °C"), MP.t("Nước nóng lên (lỏng)", "Water warms up (liquid)"),
      MP.t("Đang sôi ở 100 °C: hoá hơi", "Boiling at 100 °C: vaporising"), MP.t("Hơi nước nóng lên (khí)", "Steam warms up (gas)")][tt.gd];
  }
  function soLieu() {
    $("so-lieu").innerHTML = "<div><small>" + MP.t("Thời gian", "Time") + " t</small><b>" + f(Math.floor(ts * 10) / 10, 1) + " s</b></div>" +
      "<div><small>" + MP.t("Số chỉ nhiệt kế", "Thermometer") + "</small><b>" + f(CT.docNhietKe(tt.t), 1) + " ± 0,1 °C".replace(",", MP.ngu() === "en" ? "." : ",") + "</b></div>" +
      "<div><small>Q = Pt</small><b>" + f(Math.round(Q), 0) + " J</b></div>" +
      "<div><small>" + MP.t("Đã nóng chảy", "Melted") + "</small><b>" + f(tt.long * 100, 1) + " %</b></div>" +
      "<div><small>" + MP.t("Đã hoá hơi", "Vaporised") + "</small><b>" + f(tt.hoi * 100, 1) + " %</b></div>";
  }
  function doThi() {
    const k = CT.moc(m(), T0), tMax = Math.max(k[3] / P() * 1.08, ts * 1.05, 60);
    MP.nen(ctxDt, 640, 260);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 206 }, { xMin: 0, xMax: tMax, yMin: -30, yMax: 120, soLeX: 0, soLeY: 0, tenX: "t (s)", tenY: "t (°C)" }, [
      { kieu: "duong", diem: vet, mau: "#c8441b", day: 2.5 },
      { kieu: "diem", diem: du.map(function (z) { return [z.t, z.T]; }), mau: "#2a5d8f", r: 4 }]);
    const vi = [], en = [];
    if (moc[2]) { const lam = (moc[2].Q - moc[1].Q) / m(); vi.push("Nóng chảy kéo dài " + MP.so(moc[2].t - moc[1].t, 1) + " s, nhiệt độ giữ 0 °C. λ = Q/m = " + MP.so(lam / 1e5, 3) + "·10⁵ J/kg (SGK: 3,34·10⁵)."); en.push("Melting took " + (moc[2].t - moc[1].t).toFixed(1) + " s at a steady 0 °C. λ = Q/m = " + (lam / 1e5).toFixed(3) + "×10⁵ J/kg (textbook: 3.34×10⁵)."); }
    if (moc[4]) { const L = (moc[4].Q - moc[3].Q) / m(); vi.push("Sôi kéo dài " + MP.so(moc[4].t - moc[3].t, 1) + " s ở 100 °C. L = Q/m = " + MP.so(L / 1e6, 3) + "·10⁶ J/kg (SGK: 2,26·10⁶)."); en.push("Boiling took " + (moc[4].t - moc[3].t).toFixed(1) + " s at 100 °C. L = Q/m = " + (L / 1e6).toFixed(3) + "×10⁶ J/kg (textbook: 2.26×10⁶)."); }
    if (!vi.length) { vi.push("Đồ thị nhiệt độ theo thời gian khi đun. Hai đoạn nằm ngang là lúc chuyển thể: nhiệt độ không đổi dù vẫn nhận nhiệt."); en.push("Temperature against time while heating. The two flat parts are the changes of state: the temperature stays the same although heat is still supplied."); }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi.join(" ") + "</span><span class='en'>" + en.join(" ") + "</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(z.t, 1), f(z.T, 1), f(z.Q, 0), z.the].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("m-ra").textContent = f(+$("m").value, 0) + " g"; $("p-ra").textContent = f(P(), 0) + " W"; }
  $("m").addEventListener("input", function () { nhan(); datLai(); doThi(); });
  $("p").addEventListener("input", function () { nhan(); doThi(); });
  $("chay").addEventListener("click", function () { if (tt.gd === 4 && tt.t >= 110) datLai(); dang = !dang; nutChay(); });
  $("lai").addEventListener("click", function () { datLai(); doThi(); });
  $("ghi").addEventListener("click", function () { du.push({ t: Math.floor(ts * 10) / 10, T: CT.docNhietKe(tt.t), Q: Math.round(Q), the: tenGiaiDoan() }); bang(); doThi(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); doThi(); });
  function nut2D() { $("xem2d").innerHTML = cam.phang ? "<span class='vi'>Xem 3D</span><span class='en'>3D view</span>" : "<span class='vi'>Xem 2D (máy yếu)</span><span class='en'>2D view (slow devices)</span>"; }
  $("xem2d").addEventListener("click", function () { cam.phang = !cam.phang; BC.datXem2D(cam.phang); nut2D(); });
  MP.khiDoiNgu(function () { nutChay(); nut2D(); bang(); doThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 360); ctxDt = MP.ve(dt, 640, 260); doThi(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); datLai(); nut2D(); bang(); doThi(); requestAnimationFrame(chay);
})();
