/* Giao thoa sóng trên mặt nước (Vật lí 11, Bài 12). Hai nguồn kết hợp cùng pha S1, S2. */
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
    ve(); requestAnimationFrame(vong);
  }
  function datM(e) {
    const r = cv.getBoundingClientRect();
    M = [Math.max(8, Math.min(W - 8, (e.clientX - r.left) * W / r.width)), Math.max(8, Math.min(H - 8, (e.clientY - r.top) * H / r.height))];
    soLieu();
  }
  cv.addEventListener("pointerdown", function (e) { datM(e); cv.setPointerCapture(e.pointerId); });
  cv.addEventListener("pointermove", function (e) { if (e.buttons) datM(e); });
  cv.style.touchAction = "none"; cv.style.cursor = "crosshair";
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
  nhan(); bang(); truoc = performance.now(); requestAnimationFrame(vong);
})();
