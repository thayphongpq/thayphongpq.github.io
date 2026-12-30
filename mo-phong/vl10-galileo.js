/* Thí nghiệm hai máng nghiêng của Galilei (Vật lí 10, Bài 14 – định luật I Newton).
   Toạ độ: mét. s là toạ độ dọc đường máng, gốc ở chân máng trái; s < 0 trên máng trái, 0..NGANG đoạn ngang, > NGANG máng phải. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 360, S = 230, TY = 300, BX = 214, G = 9.8, K = 5 / 7, A1 = 30 * Math.PI / 180, NGANG = 0.3, R = 8;
  const L1 = 0.45 / Math.sin(A1);
  const cv = $("cv"), du = [];
  let ctx = MP.ve(cv, W, H), s, v, t, chay = false, truoc = 0, hLen, sPhai, ra = null, dung = false, quaPhai = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const h = function () { return +$("h").value / 100; }, al = function () { return +$("a").value * Math.PI / 180; }, mu = function () { return +$("mat").value; };
  function LR() { const a = al(); return a < 1e-6 ? (W - 14 - BX) / S - NGANG : Math.min((W - 40 - BX) / S / Math.cos(a) - NGANG / Math.cos(a), 0.5 / Math.sin(a)); }
  // vị trí (x, y) theo mét và góc nghiêng của máng tại s (góc dương: +s đi xuống)
  function viTri(q) {
    if (q < 0) return { x: q * Math.cos(A1), y: -q * Math.sin(A1), goc: A1 };
    if (q <= NGANG) return { x: q, y: 0, goc: 0 };
    const a = al(), d = q - NGANG; return { x: NGANG + d * Math.cos(a), y: d * Math.sin(a), goc: -a };
  }
  function px(x, y) { return [BX + S * x, TY - S * y]; }
  function datLai() { s = -h() / Math.sin(A1); v = 0; t = 0; hLen = 0; sPhai = 0; ra = null; dung = false; quaPhai = false; chay = false; }

  function buoc(dt) {
    const p = viTri(s), gt = K * G * Math.sin(p.goc), gc = K * mu() * G * Math.cos(p.goc);
    if (Math.abs(v) < 1e-9) {
      if (Math.abs(gt) <= gc) { v = 0; if (p.goc === 0 || mu() > 0) { dung = true; } return; }
      v += (gt - Math.sign(gt) * gc) * dt;
    } else {
      const a = gt - Math.sign(v) * gc, vm = v + a * dt;
      v = (Math.sign(vm) !== Math.sign(v) && Math.abs(gt) <= gc) ? 0 : vm;
    }
    s += v * dt; t += dt;
    if (s < -L1) { s = -L1; v = 0; }
    if (s > NGANG) { quaPhai = true; const q = viTri(s); if (q.y > hLen) hLen = q.y; if (s - NGANG > sPhai) sPhai = s - NGANG; }
    if (s > NGANG + LR() && v > 0) { ra = { v: v, y: viTri(NGANG + LR()).y }; s = NGANG + LR(); }
  }

  function vong(now) {
    const dt = truoc ? Math.min(0.05, (now - truoc) / 1000) : 0.016; truoc = now;
    if (chay) { for (let i = 0; i < 40; i++) { buoc(dt / 40); if (ra || dung) break; } if (ra || dung) chay = false; }
    ve();
    if (chay) requestAnimationFrame(vong);
  }

  function chan(c, x, yTren, cao) { // giá đỡ: đế, trụ thép, khớp kẹp
    c.fillStyle = "#3b4654"; c.beginPath(); c.roundRect(x - 26, TY - 7, 52, 7, 2); c.fill();
    MP.kimLoai(c, x - 3, yTren, 6, TY - 7 - yTren, false);
    c.fillStyle = "#2a5d8f"; c.beginPath(); c.roundRect(x - 8, yTren - 4, 16, 12, 3); c.fill();
    c.fillStyle = "#c9d2db"; c.beginPath(); c.arc(x + 10, yTren + 2, 3, 0, 2 * Math.PI); c.fill();
  }
  function mang(c, x1, y1, x2, y2) { // máng nhôm có rãnh, vẽ dưới đường lăn
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy); if (d < 1) return;
    c.save(); c.translate(x1, y1); c.rotate(Math.atan2(dy, dx));
    const g = c.createLinearGradient(0, 0, 0, 9); g.addColorStop(0, "#e9eef3"); g.addColorStop(.5, "#aab6c2"); g.addColorStop(1, "#6b7682");
    MP.bong(c, .5); c.fillStyle = g; c.fillRect(0, 0, d, 9); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(0, 0, d, 1.5);
    const m = +$("mat").value;
    if (m >= 0.03) { // khăn hoặc cát trải trên mặt máng
      c.fillStyle = m >= 0.08 ? "rgba(214,184,120,.9)" : "rgba(120,150,200,.55)"; c.fillRect(0, -2.5, d, 3);
      if (m >= 0.08) { c.fillStyle = "rgba(150,115,60,.8)"; for (let i = 3; i < d; i += 7) c.fillRect(i, -2.5 + (i % 3), 1.5, 1.5); }
    }
    c.restore();
  }

  function ve() {
    const c = ctx, a = al(), lr = LR();
    MP.nen(c, W, H, TY);
    // máng trái
    const T1 = px(-L1 * Math.cos(A1), L1 * Math.sin(A1)), B1 = px(0, 0), B2 = px(NGANG, 0), T2 = px(NGANG + lr * Math.cos(a), lr * Math.sin(a));
    chan(c, T1[0] + 10, T1[1] + 6);
    if (a > 0.01) chan(c, T2[0] - 10, T2[1] + 6);
    mang(c, T1[0], T1[1], B1[0], B1[1]); mang(c, B1[0], B1[1], B2[0], B2[1]); mang(c, B2[0], B2[1], T2[0], T2[1]);
    // thước đứng đo độ cao
    const XT = W - 26;
    c.fillStyle = "#f2d9a6"; c.fillRect(XT, TY - S * 0.5 - 6, 16, S * 0.5 + 6); c.strokeStyle = "#5a4630"; c.strokeRect(XT, TY - S * 0.5 - 6, 16, S * 0.5 + 6);
    c.fillStyle = "#3d2f20"; c.font = "9px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    for (let i = 0; i <= 50; i++) { const y = TY - S * i / 100; c.fillRect(XT, y, i % 5 ? 4 : 8, 1); if (i % 10 === 0) c.fillText(String(i), XT - 2, y + 3); }
    c.textAlign = "center"; c.fillText("cm", XT + 8, TY - S * 0.5 - 10);
    // độ cao thả h (nét đứt đỏ) và độ cao lên được (xanh)
    const yh = TY - S * h();
    c.strokeStyle = "rgba(200,68,27,.75)"; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(T1[0] - 6, yh); c.lineTo(XT, yh); c.stroke(); c.setLineDash([]);
    c.textAlign = "left"; c.font = "600 12px 'Be Vietnam Pro', Arial";
    const nh = MP.t("độ cao thả h", "release height h") + " = " + f(h() * 100, 0) + " cm";
    c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(B2[0], yh - 18, c.measureText(nh).width + 8, 16); c.fillStyle = "#c8441b"; c.fillText(nh, B2[0] + 4, yh - 6);
    if (quaPhai && hLen > 0.002) {
      const p = viTri(NGANG + sPhai), q = px(p.x, p.y), yl = TY - S * hLen;
      c.strokeStyle = "#2a5d8f"; c.beginPath(); c.moveTo(q[0], yl); c.lineTo(XT, yl); c.stroke();
      c.fillStyle = "#2a5d8f"; c.beginPath(); c.moveTo(q[0], q[1] - 16); c.lineTo(q[0], q[1] - 34); c.lineTo(q[0] + 12, q[1] - 29); c.lineTo(q[0], q[1] - 24); c.fill();
      c.fillRect(q[0] - 1, q[1] - 34, 2, 22);
    }
    // viên bi thép
    const p = viTri(s), b = px(p.x, p.y), bx = b[0] + Math.sin(p.goc) * R, byy = b[1] - Math.cos(p.goc) * R;
    const gb = c.createRadialGradient(bx - 3, byy - 3, 1, bx, byy, R); gb.addColorStop(0, "#ffffff"); gb.addColorStop(.35, "#c9d2db"); gb.addColorStop(1, "#4d5865");
    MP.bong(c, .5); c.fillStyle = gb; c.beginPath(); c.arc(bx, byy, R, 0, 2 * Math.PI); c.fill(); MP.bong(c, 0);
    // chữ trên hình
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    let tt = chay ? MP.t("Bi đang lăn", "The ball is rolling") : dung ? MP.t("Bi đã dừng lại", "The ball has stopped") : ra ? MP.t("Bi chạy ra khỏi hình", "The ball has run out of the picture") : MP.t("Bấm Thả bi", "Press Release");
    c.fillText(tt, 14, 22);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    c.fillText(MP.t("máng trái 30°", "left ramp 30°"), T1[0] + 34, T1[1] - 4);
    c.fillText(MP.t("máng phải", "right ramp") + " α = " + $("a").value + "°", Math.min(T2[0] - 120, W - 190), Math.min(T2[1] - 10, TY - 16));
    soLieu();
  }

  function conDi() { // quãng đường còn đi thêm nếu máng phải đủ dài
    if (!ra) return null;
    const a = al(), dec = K * G * (Math.sin(a) + mu() * Math.cos(a));
    return dec < 1e-9 ? Infinity : ra.v * ra.v / (2 * dec);
  }
  function soLieu() {
    const p = viTri(s);
    $("so-lieu").innerHTML =
      "<div><small>t</small><b>" + f(t, 2) + " s</b></div>" +
      "<div><small>" + MP.t("Tốc độ bi", "Ball speed") + "</small><b>" + f(Math.abs(v), 2) + " m/s</b></div>" +
      "<div><small>" + MP.t("Độ cao của bi", "Ball height") + "</small><b>" + f(p.y * 100, 1) + " cm</b></div>" +
      "<div><small>" + MP.t("Độ cao lên được ở máng phải", "Height reached on the right ramp") + "</small><b>" + f(hLen * 100, 1) + " cm</b></div>" +
      "<div><small>" + MP.t("Quãng đường trên máng phải", "Distance along the right ramp") + "</small><b>" + f(sPhai * 100, 0) + " cm</b></div>";
    let vi, en;
    const d = conDi();
    if (ra && d === Infinity) {
      vi = "Máng phải nằm ngang và không có lực cản: không có lực nào làm vận tốc của bi thay đổi, bi chuyển động thẳng đều mãi với tốc độ " + f(ra.v, 2) + " m/s. Đó là nội dung định luật I Newton.";
      en = "The right ramp is level and there is no resistance: no force changes the ball's velocity, so it keeps moving in a straight line at " + f(ra.v, 2).replace(/,/g, ".") + " m/s forever. This is Newton's first law.";
    } else if (ra) {
      vi = "Bi ra khỏi hình với tốc độ " + f(ra.v, 2) + " m/s. Nếu máng phải đủ dài, bi còn đi thêm khoảng " + f(d * 100, 0) + " cm nữa mới dừng.";
      en = "The ball leaves the picture at " + f(ra.v, 2).replace(/,/g, ".") + " m/s. On a long enough ramp it would go about " + f(d * 100, 0).replace(/,/g, ".") + " cm further before stopping.";
    } else if (quaPhai) {
      const ti = hLen / h() * 100;
      vi = "Bi lên được " + f(hLen * 100, 1) + " cm, bằng " + f(ti, 0) + "% độ cao thả. " + (mu() === 0 ? "Không có cản thì bi lên lại đúng độ cao thả, dù máng phải nghiêng ít hay nhiều." : "Lực cản làm bi mất một phần năng lượng nên không lên tới độ cao thả.");
      en = "The ball reached " + f(hLen * 100, 1).replace(/,/g, ".") + " cm, " + f(ti, 0) + "% of the release height. " + (mu() === 0 ? "With no resistance the ball climbs back to the release height, whatever the slope of the right ramp." : "Resistance takes away some of the ball's energy, so it does not get back to the release height.");
    } else {
      vi = "Thả bi ở độ cao h trên máng trái, quan sát độ cao bi lên được ở máng phải.";
      en = "Release the ball at height h on the left ramp and watch how high it climbs on the right ramp.";
    }
    $("kq").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), String(d.h), d.a + "°", d.mat, d.ra === Infinity ? MP.t("đi mãi", "forever") : f(d.hl, 1), d.ra === Infinity ? "∞" : f(d.sp, 0) + (d.ra ? " + " + f(d.ra * 100, 0) : "")].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
  }
  function tenMat() { const o = $("mat").selectedOptions[0].textContent.split(" · "); return MP.ngu() === "en" ? o[1].split(" (")[0] : o[0].split(" (")[0]; }

  $("tha").addEventListener("click", function () { datLai(); chay = true; truoc = 0; requestAnimationFrame(vong); });
  $("lai").addEventListener("click", function () { datLai(); ve(); });
  ["h", "a"].forEach(function (id) { $(id).addEventListener("input", function () { $("h-ra").textContent = $("h").value + " cm"; $("a-ra").textContent = $("a").value + "°"; datLai(); ve(); }); });
  $("mat").addEventListener("change", function () { datLai(); ve(); });
  $("ghi").addEventListener("click", function () {
    const d = conDi();
    du.push({ h: +$("h").value, a: +$("a").value, mat: tenMat(), hl: hLen * 100, sp: sPhai * 100, ra: d }); bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai(); ve(); bang();
})();
