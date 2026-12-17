/* Mô phỏng dao động điều hoà (Vật lí 11, Bài 1–3). Phần vật lí ở loi/dao-dong.js. Đơn vị: cm, s. */
(function () {
  "use strict";
  const D = window.DaoDong, $ = function (id) { return document.getElementById(id); };
  const PX = 11; // điểm ảnh cho 1 cm
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, 640, 290), ctxDt = MP.ve(dt, 640, 460);
  let t = 0, chay = true, truoc = null, thuThach = null;

  function A() { return thuThach ? thuThach.A : +$("A").value; }
  function T() { return thuThach ? thuThach.T : +$("T").value; }
  function phi() { return thuThach ? thuThach.phi : +$("phi").value * Math.PI / 6; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function omegaChu(Tv) { // ω = 2π/T viết theo π
    let n = 4, d = Math.round(2 * Tv); const g = gcd(n, d); n /= g; d /= g;
    return (n === 1 ? "" : n) + "π" + (d === 1 ? "" : "/" + d);
  }
  function phuongTrinh() {
    const p = D.phaChu(phi());
    const pha = p === "0" ? "" : p.charAt(0) === "−" ? " − " + p.slice(1) : " + " + p;
    return "x = " + A() + "cos(" + omegaChu(T()) + "t" + pha + ") (cm)";
  }
  function capNhatNhan() {
    $("A-ra").textContent = $("A").value + " cm";
    $("T-ra").textContent = MP.so(+$("T").value, 1) + " s";
    $("phi-ra").textContent = D.phaChu(+$("phi").value * Math.PI / 6) + " rad";
  }

  function muiTen(c, x1, y1, x2, y2, mau, nhan) {
    if (Math.abs(x2 - x1) < 2 && Math.abs(y2 - y1) < 2) return;
    const g = Math.atan2(y2 - y1, x2 - x1);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - 10 * Math.cos(g - 0.4), y2 - 10 * Math.sin(g - 0.4)); c.lineTo(x2 - 10 * Math.cos(g + 0.4), y2 - 10 * Math.sin(g + 0.4)); c.fill();
    c.font = "italic 600 14px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText(nhan, x2, y2 + (nhan === "v" ? -10 : 18));
    c.lineWidth = 1;
  }

  function veTren() {
    const c = ctx; MP.nen(c, 640, 290);
    if (thuThach) {
      c.fillStyle = "#5b6877"; c.font = "16px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.textBaseline = "middle";
      const n = MP.ngu(), vi = "Thử thách: hình chuyển động được ẩn, chỉ đọc đồ thị x(t)", en = "Challenge: the motion is hidden – use only the x–t graph";
      if (n !== "en") c.fillText(vi, 320, n === "song" ? 130 : 145);
      if (n !== "vi") { c.fillStyle = "#2a5d8f"; c.fillText(en, 320, n === "song" ? 160 : 145); }
      return;
    }
    const a = A(), Tv = T(), p = phi(), th = D.omega(Tv) * t + p, xv = D.x(a, Tv, p, t);
    const cx = 150, cy = 145, R = a * PX;
    c.textBaseline = "alphabetic";
    // trục Ox
    c.strokeStyle = "#17283b"; c.beginPath(); c.moveTo(20, cy); c.lineTo(285, cy); c.stroke();
    c.fillStyle = "#17283b"; c.font = "italic 14px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("x", 288, cy + 4);
    c.textAlign = "center"; c.font = "12px 'Be Vietnam Pro', Arial";
    [[-a, "−A"], [0, "O"], [a, "A"]].forEach(function (k) { c.beginPath(); c.moveTo(cx + k[0] * PX, cy - 4); c.lineTo(cx + k[0] * PX, cy + 4); c.stroke(); c.fillText(k[1], cx + k[0] * PX + (k[0] ? 0 : -8), cy + 18); });
    // đường tròn
    c.strokeStyle = "#9fb3c8"; c.setLineDash([4, 4]); c.beginPath(); c.arc(cx, cy, R, 0, 2 * Math.PI); c.stroke(); c.setLineDash([]);
    const mx = cx + R * Math.cos(th), my = cy - R * Math.sin(th), px = cx + xv * PX;
    c.strokeStyle = "#9fb3c8"; c.beginPath(); c.moveTo(cx, cy); c.lineTo(mx, my); c.stroke();
    // cung góc pha
    c.strokeStyle = "#0b7a75"; c.beginPath(); const goc = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); c.arc(cx, cy, 18, 0, -goc, true); c.stroke();
    c.strokeStyle = "#c8441b"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(mx, my); c.lineTo(px, cy); c.stroke(); c.setLineDash([]);
    // điểm M và P phát sáng nhẹ
    c.shadowBlur = 12; c.shadowColor = "rgba(11,122,117,.7)"; c.fillStyle = "#0b7a75"; c.beginPath(); c.arc(mx, my, 7, 0, 2 * Math.PI); c.fill();
    c.shadowColor = "rgba(200,68,27,.7)"; c.fillStyle = "#c8441b"; c.beginPath(); c.arc(px, cy, 7, 0, 2 * Math.PI); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#fff"; c.beginPath(); c.arc(mx - 2, my - 2, 2, 0, 7); c.arc(px - 2, cy - 2, 2, 0, 7); c.fill();
    c.font = "600 14px 'Be Vietnam Pro', Arial"; c.fillStyle = "#0b7a75"; c.fillText("M", mx + 12 * Math.cos(th), my - 12 * Math.sin(th) + 4);
    c.fillStyle = "#c8441b"; c.fillText("P", px, cy - 12);
    if ($("vecto").checked) {
      // độ dài vectơ tỉ lệ với giá trị so với giá trị cực đại của chính dao động này
      const sv = D.v(a, Tv, p, t) / D.vMax(a, Tv) * Math.max(40, 0.9 * R), sa = D.a(a, Tv, p, t) / D.aMax(a, Tv) * Math.max(40, 0.9 * R);
      muiTen(c, px, cy - 28, px + sv, cy - 28, "#2a5d8f", "v");
      muiTen(c, px, cy + 30, px + sa, cy + 30, "#8a3fb0", "a");
    }
    // con lắc lò xo nằm ngang
    const x0 = 490, xm = x0 + xv * PX, yb = 175;
    // tường gạch có gạch chéo và mặt sàn nhẵn
    MP.bong(c); MP.kimLoai(c, 320, 190, 310, 7, true); c.fillStyle = "#3a4f66"; c.fillRect(318, 92, 12, 100); MP.bong(c, 0);
    c.strokeStyle = "rgba(255,255,255,.35)"; c.beginPath(); for (let i = 0; i < 6; i++) { c.moveTo(318, 100 + i * 16); c.lineTo(330, 92 + i * 16); } c.stroke();
    const gLx = c.createLinearGradient(0, yb - 26, 0, yb - 4); gLx.addColorStop(0, "#9aa7b4"); gLx.addColorStop(.5, "#3c4a59"); gLx.addColorStop(1, "#9aa7b4");
    c.strokeStyle = gLx; c.lineWidth = 2.6; c.lineJoin = "round"; c.beginPath(); c.moveTo(330, yb - 15);
    const dauLx = 330, cuoiLx = xm - 18, vong = 12;
    for (let i = 1; i <= vong * 2; i++) c.lineTo(dauLx + (cuoiLx - dauLx) * i / (vong * 2 + 1), yb - 15 + (i % 2 ? -9 : 9));
    c.lineTo(cuoiLx, yb - 15); c.stroke(); c.lineWidth = 1;
    const gV = c.createLinearGradient(xm - 18, yb - 33, xm + 18, yb + 3); gV.addColorStop(0, "#f07a4f"); gV.addColorStop(1, "#a3320f");
    MP.bong(c); c.fillStyle = gV; c.beginPath(); c.roundRect(xm - 18, yb - 33, 36, 36, 5); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.3)"; c.beginPath(); c.roundRect(xm - 14, yb - 30, 28, 7, 3); c.fill();
    c.fillStyle = "#fff"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("m", xm, yb - 10);
    c.strokeStyle = "#17283b"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x0, 80); c.lineTo(x0, 205); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#17283b"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.t("Vị trí cân bằng O", "Equilibrium position O"), x0, 222);
    c.fillText(MP.t("Hình chiếu P của M dao động giống hệt vật nặng", "The projection P of M moves exactly like the block"), 320, 270);
  }

  function khoang(m) { const b = MP.buocDep(m * 1.15, 2); return Math.ceil(m * 1.15 / b) * b; }

  function veDuoi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 460);
    const a = A(), Tv = T(), p = phi();
    if (thuThach) {
      veLuoiMin(c, { x: 50, y: 20, w: 570, h: 400 }, 0, 6, -11, 11);
      return;
    }
    const W = 2 * Tv, tc = t % W, ds = [
      { f: D.x, ten: "x (cm)", m: a, mau: "#c8441b" },
      { f: D.v, ten: "v (cm/s)", m: D.vMax(a, Tv), mau: "#2a5d8f" },
      { f: D.a, ten: "a (cm/s²)", m: D.aMax(a, Tv), mau: "#8a3fb0" }
    ];
    ds.forEach(function (d, k) {
      const mo = [], dam = []; for (let i = 0; i <= 300; i++) { const tt = W * i / 300, y = d.f(a, Tv, p, tt); mo.push([tt, y]); if (tt <= tc) dam.push([tt, y]); }
      dam.push([tc, d.f(a, Tv, p, tc)]);
      const yM = khoang(d.m);
      const ham = MP.doThi(c, { x: 60, y: 12 + k * 150, w: 560, h: 115 }, { xMin: 0, xMax: W, yMin: -yM, yMax: yM, tenX: "t (s)", tenY: d.ten, soLeX: 1, soLeY: yM < 5 ? 1 : 0 },
        [{ kieu: "duong", diem: mo, mau: "#d9dee4", day: 1.5 }, { kieu: "duong", diem: dam, mau: d.mau }]);
      c.strokeStyle = "#17283b"; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(ham.X(tc), 12 + k * 150); c.lineTo(ham.X(tc), 127 + k * 150); c.stroke(); c.setLineDash([]);
    });
  }
  function veLuoiMin(c, k, x0, x1, y0, y1) { // lưới mịn 0,25 s × 1 cm cho thử thách
    c.save(); c.strokeStyle = "#f3eee4"; c.lineWidth = 0.6;
    for (let v = x0; v <= x1 + 1e-9; v += 0.25) { const X = k.x + (v - x0) / (x1 - x0) * k.w; c.beginPath(); c.moveTo(X, k.y); c.lineTo(X, k.y + k.h); c.stroke(); }
    for (let v = y0; v <= y1; v += 1) { const Y = k.y + k.h - (v - y0) / (y1 - y0) * k.h; c.beginPath(); c.moveTo(k.x, Y); c.lineTo(k.x + k.w, Y); c.stroke(); }
    c.restore();
    const day = []; for (let i = 0; i <= 600; i++) { const tt = i / 100; day.push([tt, D.x(A(), T(), phi(), tt)]); }
    MP.doThi(c, k, { xMin: x0, xMax: x1, yMin: y0, yMax: y1, tenX: "t (s)", tenY: "x (cm)", soLeX: 1 }, [{ kieu: "duong", diem: day, mau: "#c8441b" }]);
  }

  function soLieu() {
    const o = $("so-lieu"); o.textContent = "";
    if (thuThach) { $("pt").textContent = ""; return; }
    const a = A(), Tv = T(), p = phi();
    [["t", MP.so(t, 2) + " s"], ["x", MP.so(D.x(a, Tv, p, t), 2) + " cm"], ["v", MP.so(D.v(a, Tv, p, t), 1) + " cm/s"], ["a", MP.so(D.a(a, Tv, p, t), 1) + " cm/s²"],
      ["ω", MP.so(D.omega(Tv), 2) + " rad/s"], ["v<sub>max</sub> = ωA", MP.so(D.vMax(a, Tv), 1) + " cm/s"]].forEach(function (k) {
      const d = document.createElement("div"), s = document.createElement("small"), b = document.createElement("b");
      s.innerHTML = k[0]; b.textContent = k[1]; d.appendChild(s); d.appendChild(b); o.appendChild(d);
    });
    $("pt").textContent = phuongTrinh();
  }

  function vong(now) {
    if (truoc !== null && chay && !thuThach) t += (now - truoc) / 1000 * +$("toc").value;
    truoc = now;
    veTren(); veDuoi(); soLieu();
    requestAnimationFrame(vong);
  }

  ["A", "T", "phi"].forEach(function (id) { $(id).addEventListener("input", capNhatNhan); });
  $("chay").addEventListener("click", function () {
    chay = !chay;
    $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : "<span class='vi'>Chạy tiếp</span><span class='en'>Play</span>";
  });
  $("dau").addEventListener("click", function () { t = 0; });

  // Thử thách
  const sel = $("tt-phi");
  for (let k = -5; k <= 6; k++) { const o = document.createElement("option"); o.value = k; o.textContent = D.phaChu(k * Math.PI / 6); sel.appendChild(o); }
  sel.value = "0";
  function chon(m) { return m[Math.floor(Math.random() * m.length)]; }
  $("tt-bat").addEventListener("click", function () {
    thuThach = { A: chon([2, 3, 4, 5, 6, 7, 8, 9, 10]), T: chon([1, 1.5, 2, 2.5, 3]), phi: chon([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]) * Math.PI / 6 };
    $("tt-o").classList.remove("an"); $("bang-dk").classList.add("an"); $("tt-kq").textContent = ""; $("tt-A").value = ""; $("tt-T").value = ""; sel.value = "0";
  });
  $("tt-thoi").addEventListener("click", function () { thuThach = null; $("tt-o").classList.add("an"); $("bang-dk").classList.remove("an"); });
  function doc(id) { return parseFloat(String($(id).value).replace(",", ".")); }
  $("tt-kiem").addEventListener("click", function () {
    if (!thuThach) return;
    const dA = Math.abs(doc("tt-A") - thuThach.A) <= 0.25, dT = Math.abs(doc("tt-T") - thuThach.T) <= 0.05;
    const dP = Math.abs(((+sel.value * Math.PI / 6 - thuThach.phi) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI)) < 1e-6;
    const kq = $("tt-kq"); kq.textContent = "";
    [["A", dA], ["T", dT], ["φ", dP]].forEach(function (k) {
      const s = document.createElement("span"); s.className = k[1] ? "dung" : "sai";
      s.textContent = k[0] + (k[1] ? " ✓  " : " ✗  "); kq.appendChild(s);
    });
    if (dA && dT && dP) {
      const p = document.createElement("div"); p.textContent = phuongTrinh(); kq.appendChild(p);
    } else {
      const p = document.createElement("div");
      p.innerHTML = "<span class='vi'>Gợi ý: A là độ lệch lớn nhất; T là thời gian giữa hai đỉnh liên tiếp; tại t = 0 có x = A cos φ, và x đang tăng thì φ &lt; 0.</span><span class='en dong'>Hint: A is the largest displacement; T is the time between two successive peaks; at t = 0, x = A cos φ, and if x is increasing then φ &lt; 0.</span>";
      kq.appendChild(p);
    }
  });

  MP.khiDoiNgu(capNhatNhan);
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 290); ctxDt = MP.ve(dt, 640, 460); });
  capNhatNhan();
  requestAnimationFrame(vong);
})();
