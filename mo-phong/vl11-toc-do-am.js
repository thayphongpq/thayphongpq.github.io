/* Thực hành đo tốc độ truyền âm bằng ống cộng hưởng (Vật lí 11, Bài 15). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const BAN_KINH = 2.0, E_MIENG = 0.6 * BAN_KINH, LMAX = 100; // cm; hiệu chỉnh miệng ống 0,6r
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 260), tau = 0, daQuet = null;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const tanSo = function () { return +$("f").value; }, nhietDo = function () { return +$("t").value; }, l = function () { return +$("l").value; };
  function vAm() { return 331.3 * Math.sqrt(1 + nhietDo() / 273.15); } // m/s
  function buocSong() { return vAm() / tanSo() * 100; } // cm
  // Biên độ âm trong ống kín một đầu: cực đại khi l + e = (2k + 1)λ/4. δ là hao phí làm đỉnh có độ rộng.
  function bienDo(x) { const k = 2 * Math.PI / buocSong(); return 1 / Math.sqrt(Math.pow(Math.cos(k * (x + E_MIENG)), 2) + 0.012); }
  const BD_MAX = 1 / Math.sqrt(0.012);
  function ve(d) {
    tau += d;
    const c = ctx, X0 = 110, Y0 = 92, W = 480, H = 56, px = W / LMAX, lv = l(), A = bienDo(lv) / BD_MAX, lam = buocSong();
    MP.nen(c, 640, 300);
    // loa ở đầu hở
    c.fillStyle = "#2b3440"; c.beginPath(); c.moveTo(X0 - 50, Y0 + 12); c.lineTo(X0 - 22, Y0 + 12); c.lineTo(X0 - 6, Y0 - 8); c.lineTo(X0 - 6, Y0 + H + 8); c.lineTo(X0 - 22, Y0 + H - 12); c.lineTo(X0 - 50, Y0 + H - 12); c.closePath(); c.fill();
    c.strokeStyle = "rgba(200,68,27," + (0.25 + 0.6 * A) + ")"; c.lineWidth = 2;
    for (let i = 1; i <= 3; i++) { c.beginPath(); c.arc(X0 - 6, Y0 + H / 2, 6 + i * 6 + 4 * Math.sin(tau * 12), -0.9, 0.9); c.stroke(); }
    c.lineWidth = 1;
    // ống
    // ống thuỷ tinh: nền trong, viền dày, vệt sáng phía trên
    MP.bong(c, .35); const gt = c.createLinearGradient(0, Y0, 0, Y0 + H);
    gt.addColorStop(0, "rgba(190,215,235,.95)"); gt.addColorStop(.18, "rgba(245,250,255,.95)"); gt.addColorStop(.55, "rgba(222,236,248,.9)"); gt.addColorStop(1, "rgba(170,196,220,.95)");
    c.fillStyle = gt; c.fillRect(X0, Y0, W, H); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(X0 + 6, Y0 + 5, W - 12, 3);
    c.strokeStyle = "#7f97ad"; c.lineWidth = 3; c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X0 + W, Y0); c.moveTo(X0, Y0 + H); c.lineTo(X0 + W, Y0 + H); c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "#7f97ad"; c.lineWidth = 2; c.beginPath(); c.ellipse(X0, Y0 + H / 2, 5, H / 2, 0, 0, 7); c.stroke(); c.lineWidth = 1;
    // máy phát tần số, dây nối lên loa
    c.strokeStyle = "#1f2a35"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(60, 200); c.bezierCurveTo(40, 170, 50, Y0 + H, 70, Y0 + H - 12); c.stroke(); c.lineWidth = 1;
    MP.bong(c); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(10, 196, 92, 58, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(18, 204, 76, 24, 3); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "600 14px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(tanSo() + " Hz", 90, 221);
    c.fillStyle = "#cfd8e2"; c.font = "600 9px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.ngu() === "en" ? "Signal generator" : "Máy phát tần số", 50, 245);
    c.fillStyle = "#c3ccd5"; c.beginPath(); c.arc(94, 241, 4, 0, 7); c.fill(); c.textAlign = "left";
    // sóng dừng: biên độ dao động của phần tử khí, nút ở pit-tông, bụng gần miệng ống
    const xP = X0 + lv * px, k = 2 * Math.PI / lam, dao = Math.cos(tau * 9);
    c.fillStyle = "rgba(42,93,143,.18)"; c.beginPath();
    for (let x = 0; x <= lv; x += 0.25) { const y = 22 * A * Math.abs(Math.sin(k * (lv - x))); const X = xP - x * px; if (x === 0) c.moveTo(X, Y0 + H / 2 - y); else c.lineTo(X, Y0 + H / 2 - y); }
    for (let x = lv; x >= 0; x -= 0.25) { const y = 22 * A * Math.abs(Math.sin(k * (lv - x))); c.lineTo(xP - x * px, Y0 + H / 2 + y); }
    c.fill();
    c.strokeStyle = "#2a5d8f"; c.lineWidth = 2; c.beginPath();
    for (let x = 0; x <= lv; x += 0.25) { const y = 22 * A * Math.sin(k * (lv - x)) * dao; const X = xP - x * px; if (x === 0) c.moveTo(X, Y0 + H / 2 - y); else c.lineTo(X, Y0 + H / 2 - y); }
    c.stroke(); c.lineWidth = 1;
    // pit-tông và cán
    MP.kimLoai(c, xP, Y0 + 2, 10, H - 4, false); MP.kimLoai(c, xP + 10, Y0 + H / 2 - 4, X0 + W + 30 - xP, 8, true);
    // thước chia cm
    c.fillStyle = "#f4f0e2"; c.fillRect(X0 - 4, Y0 + H + 3, W + 8, 28); c.strokeStyle = "#b9ad86"; c.strokeRect(X0 - 4 + .5, Y0 + H + 3.5, W + 8, 28);
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let v = 0; v <= LMAX; v += 1) { const x = X0 + v * px, dai = v % 10 === 0 ? 10 : v % 5 === 0 ? 7 : 4; c.fillRect(x, Y0 + H + 4, 1, dai); if (v % 10 === 0) c.fillText(v, x, Y0 + H + 26); }
    c.textAlign = "left"; c.fillText("cm", X0 + W + 8, Y0 + H + 26);
    c.fillStyle = "#c8441b"; c.beginPath(); c.moveTo(xP, Y0 + H + 2); c.lineTo(xP - 5, Y0 + H - 6); c.lineTo(xP + 5, Y0 + H - 6); c.fill();
    // máy đo mức âm
    const mx = 110, my = 210, mw = 300;
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Mức âm nghe được", "Loudness heard"), mx, my - 8);
    c.fillStyle = "#e4ebf2"; c.fillRect(mx, my, mw, 16);
    const g = c.createLinearGradient(mx, 0, mx + mw, 0); g.addColorStop(0, "#0b7a75"); g.addColorStop(0.7, "#e0a21b"); g.addColorStop(1, "#c8441b");
    c.fillStyle = g; c.fillRect(mx, my, mw * A, 16); c.strokeStyle = "#5b6b7a"; c.strokeRect(mx, my, mw, 16);
    c.fillStyle = "#17283b"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText(f(Math.min(0, Math.round(200 * Math.log10(Math.max(A, 1e-3))) / 10) || 0, 1) + " dB", mx + mw + 10, my + 13);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.fillText(MP.t("(so với âm to nhất)", "(relative to the loudest)"), mx + mw + 10, my + 30);
    c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#17283b";
    c.fillText(MP.t("Dịch pit-tông, tìm vị trí nghe âm to nhất", "Move the piston and find where the sound is loudest"), X0 - 50, 34, 520);
    c.fillStyle = "#8995a2"; c.font = "11px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Loa nối máy phát tần số", "Speaker on a signal generator"), X0 - 50, 56, 520);
    c.fillText(MP.t("Ống cộng hưởng, một đầu kín bằng pit-tông", "Resonance tube closed at one end by a piston"), 110, 280, 480);
    soLieu();
  }
  function soLieu() {
    $("so-lieu").innerHTML = "<div><small>f</small><b>" + f(tanSo(), 0) + " Hz</b></div><div><small>l</small><b>" + f(l(), 1) + " cm</b></div>" +
      "<div><small>" + MP.t("Nhiệt độ phòng", "Room temperature") + "</small><b>" + f(nhietDo(), 0) + " °C</b></div>";
  }
  function doThi() {
    MP.nenDoThi(ctxDt, 640, 260); // xoá hình cũ trước khi vẽ lại
    // Chỉ vẽ phần pit-tông đã đi qua, như khi đo thật: học sinh phải tự dò đỉnh.
    const khoa = tanSo() + "|" + nhietDo();
    if (!daQuet || daQuet.khoa !== khoa) daQuet = { khoa: khoa, a: l(), b: l() };
    daQuet.a = Math.min(daQuet.a, l()); daQuet.b = Math.max(daQuet.b, l());
    const d = []; for (let x = daQuet.a; x <= daQuet.b + 1e-9; x += 0.1) d.push([x, 20 * Math.log10(bienDo(x) / BD_MAX)]);
    const cac = [{ kieu: "duong", diem: d, mau: "#2a5d8f", day: 2 }];
    const cung = du.filter(function (z) { return z.f === tanSo() && z.t === nhietDo(); });
    if (cung.length) cac.push({ kieu: "diem", diem: cung.map(function (z) { return [z.l, 20 * Math.log10(z.A)]; }), mau: "#0b7a75", r: 5 });
    cac.push({ kieu: "diem", diem: [[l(), 20 * Math.log10(bienDo(l()) / BD_MAX)]], mau: "#c8441b", r: 6 });
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 206 }, { xMin: 0, xMax: LMAX, yMin: -30, yMax: 2, soLeX: 0, soLeY: 0, tenX: "l (cm)", tenY: MP.t("mức âm (dB)", "level (dB)") }, cac);
    const cap = cacCap();
    let vi = "Đồ thị chỉ hiện đoạn pit-tông đã đi qua. Các đỉnh là vị trí cộng hưởng, hai đỉnh liền nhau cách nhau nửa bước sóng. Ghi hai vị trí âm to liền nhau để tính v = 2f(l₂ − l₁).";
    let en = "The graph shows only the part the piston has passed over. The peaks are the resonance positions, half a wavelength apart. Record two neighbouring loud positions to work out v = 2f(l₂ − l₁).";
    if (cap.length) {
      const z = cap[cap.length - 1];
      vi = "Lần đo cuối: λ = 2(l₂ − l₁) = " + MP.so(z.lam, 1) + " cm, v = λf = " + MP.so(z.v, 0) + " m/s. Tốc độ âm trong không khí ở " + z.t + " °C khoảng " + MP.so(331.3 * Math.sqrt(1 + z.t / 273.15), 0) + " m/s.";
      en = "Last result: λ = 2(l₂ − l₁) = " + z.lam.toFixed(1) + " cm, v = λf = " + z.v.toFixed(0) + " m/s. The speed of sound in air at " + z.t + " °C is about " + (331.3 * Math.sqrt(1 + z.t / 273.15)).toFixed(0) + " m/s.";
    }
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  // Ghép hai lần ghi liên tiếp cùng f và nhiệt độ thành một cặp l₁, l₂.
  function cacCap() {
    const kq = [];
    for (let i = 1; i < du.length; i++) {
      const a = du[i - 1], b = du[i];
      if (a.f === b.f && a.t === b.t && Math.abs(b.l - a.l) > 1) { const lam = 2 * Math.abs(b.l - a.l); kq.push({ i: i, lam: lam, v: lam / 100 * b.f, t: b.t }); }
    }
    return kq;
  }
  function bang() {
    const b = $("bang"), cap = cacCap(); b.textContent = "";
    du.forEach(function (z, i) {
      const c = cap.filter(function (k) { return k.i === i; })[0], tr = document.createElement("tr");
      [String(i + 1), f(z.f, 0), f(z.t, 0), f(z.l, 1), c ? f(c.lam / 2, 1) : "", c ? f(c.lam, 1) : "", c ? f(c.v, 0) : ""].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function ghi() { du.push({ f: tanSo(), t: nhietDo(), l: l(), A: bienDo(l()) / BD_MAX }); bang(); }
  function nhan() { $("f-ra").textContent = f(tanSo(), 0) + " Hz"; $("t-ra").textContent = f(nhietDo(), 0) + " °C"; $("l-ra").textContent = f(l(), 1) + " cm"; ve(0); doThi(); }
  ["f", "t", "l"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 260); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
