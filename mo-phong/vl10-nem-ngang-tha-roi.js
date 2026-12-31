/* Ném ngang và thả rơi cùng lúc – thí nghiệm "bắn trúng mục tiêu đang rơi" (Vật lí 10, Bài 12). Tự viết cho Góc Lý - Tin.
   Chuyển động ném được tách thành hai chuyển động độc lập: theo phương ngang đều x = v0·t, theo phương đứng rơi tự do y = h − ½gt². */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, K = 150, X0 = 70, Y0 = 386;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), tg = 0, chay = false, ketThuc = false, vet = [], kq = "", vetMuc = [];
  const che = function () { return $("che").value; }, v0 = function () { return +$("v0").value; }, hh = function () { return +$("h").value; };
  const D = 2.6, YS = 0.25;
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function sx(x) { return X0 + x * K; } function sy(y) { return Y0 - y * K; }
  function goc() { return Math.atan2(hh() - YS, D); }
  // vị trí hai vật theo thời gian
  function A(t) { // vật được ném / viên đạn
    if (che() === "tha") return [v0() * t, Math.max(0, hh() - 0.5 * G * t * t)];
    const al = goc(); return [v0() * Math.cos(al) * t, YS + v0() * Math.sin(al) * t - 0.5 * G * t * t];
  }
  function B(t) { // vật thả rơi / mục tiêu
    if (che() === "tha") return [-0.12, Math.max(0, hh() - 0.5 * G * t * t)];
    return [D, Math.max(0.06, hh() - 0.5 * G * t * t)];
  }
  function datLai() { tg = 0; chay = false; ketThuc = false; vet = []; vetMuc = []; kq = ""; nut(); capNhat(); ve(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Tạm dừng" : (che() === "tha" ? "Bấm nút thả" : "Bắn"); b.querySelector(".en").textContent = chay ? "Pause" : (che() === "tha" ? "Press release" : "Fire"); }
  let truoc = 0;
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    tg += h;
    if (Math.floor(tg / 0.06) >= vet.length) { vet.push(A(vet.length * 0.06)); vetMuc.push(B(vetMuc.length * 0.06)); }
    if (che() === "tha") {
      const tr = Math.sqrt(2 * hh() / G);
      if (tg >= tr) { tg = tr; ketThuc = true; kq = "cham"; }
    } else {
      const tS = D / (v0() * Math.cos(goc()));
      if (A(Math.min(tg, tS))[1] <= 0) { ketThuc = true; kq = "chuaToi"; }
      else if (tg >= tS) { tg = tS; ketThuc = true; kq = "trung"; }
    }
    if (ketThuc) { chay = false; nut(); }
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function bi(c, x, y, mau, r) {
    MP.bong(c, .6); const g = c.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r); g.addColorStop(0, "#fff"); g.addColorStop(.35, mau); g.addColorStop(1, "#1d2733");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); MP.bong(c, 0);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // lưới ô vuông 10 cm như tấm bảng đo
    c.strokeStyle = "rgba(19,42,74,.12)";
    for (let x = 0; x <= 3.8; x += 0.1) { c.beginPath(); c.moveTo(sx(x), sy(0)); c.lineTo(sx(x), sy(2.4)); c.stroke(); }
    for (let y = 0; y <= 2.4; y += 0.1) { c.beginPath(); c.moveTo(sx(0), sy(y)); c.lineTo(sx(3.8), sy(y)); c.stroke(); }
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 540, 260);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, Y0 + 8, W, H - Y0); c.fillStyle = "#5b4330"; c.fillRect(0, Y0 + 8, W, 5);
    c.fillStyle = "#132a4a"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let y = 0.5; y <= 2.4; y += 0.5) c.fillText(chu(y, 1) + " m", sx(3.8) - 36, sy(y) - 3);
    if (che() === "tha") {
      // giá đỡ và bệ phóng
      MP.kimLoai(c, sx(0) - 40, sy(hh()) - 22, 8, Y0 + 8 - sy(hh()) + 22, false);
      c.fillStyle = "#495057"; c.fillRect(sx(0) - 40, sy(hh()) - 24, 56, 12);
      // các vạch ngang cùng độ cao
      c.strokeStyle = "rgba(201,42,42,.35)"; c.setLineDash([5, 4]);
      vetMuc.forEach(function (p, i) { if (i % 2 === 0 && i > 0) { c.beginPath(); c.moveTo(sx(p[0]) - 10, sy(p[1])); c.lineTo(sx(vet[i][0]) + 10, sy(p[1])); c.stroke(); } });
      c.setLineDash([]);
    } else {
      // súng ống, mục tiêu treo bằng nam châm điện
      const al = goc();
      c.save(); c.translate(sx(0), sy(YS)); c.rotate(-al); c.fillStyle = "#343a40"; c.fillRect(-10, -7, 56, 14); c.fillStyle = "#868e96"; c.fillRect(40, -5, 10, 10); c.restore();
      c.fillStyle = "#495057"; c.beginPath(); c.moveTo(sx(0) - 18, Y0 + 8); c.lineTo(sx(0), sy(YS)); c.lineTo(sx(0) + 18, Y0 + 8); c.closePath(); c.fill();
      c.strokeStyle = "rgba(201,42,42,.45)"; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(sx(0), sy(YS)); c.lineTo(sx(D), sy(hh())); c.stroke(); c.setLineDash([]);
      MP.kimLoai(c, sx(D) + 30, sy(hh()) - 30, 8, Y0 + 8 - sy(hh()) + 30, false);
      c.fillStyle = "#495057"; c.fillRect(sx(D) - 10, sy(hh()) - 34, 48, 10);
      c.fillStyle = "#c92a2a"; c.fillRect(sx(D) - 9, sy(hh()) - 24, 18, 8);
    }
    // ảnh hoạt nghiệm
    c.globalAlpha = 0.35;
    vet.forEach(function (p) { c.fillStyle = "#1c7ed6"; c.beginPath(); c.arc(sx(p[0]), sy(p[1]), 7, 0, 7); c.fill(); });
    vetMuc.forEach(function (p) { c.fillStyle = "#e8590c"; c.beginPath(); c.arc(sx(p[0]), sy(p[1]), 7, 0, 7); c.fill(); });
    c.globalAlpha = 1;
    const a = A(tg), b = B(tg);
    bi(c, sx(b[0]), sy(b[1]), "#f08c00", 9);
    bi(c, sx(a[0]), sy(Math.max(0, a[1])), "#339af0", 9);
    if (kq === "trung") { c.strokeStyle = "#f59f00"; c.lineWidth = 3; for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; c.beginPath(); c.moveTo(sx(a[0]) + 14 * Math.cos(q), sy(a[1]) + 14 * Math.sin(q)); c.lineTo(sx(a[0]) + 26 * Math.cos(q), sy(a[1]) + 26 * Math.sin(q)); c.stroke(); } c.lineWidth = 1; }
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = che() === "tha" ? MP.t("Ném ngang và thả rơi", "Thrown and dropped") : MP.t("Bắn mục tiêu đang rơi", "Hit the falling target"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 48, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; if (che() === "tha") { c.fillText("x = v₀·t", W - 106, 72); c.fillText("y = h − ½·g·t²", W - 106, 98); } else { c.fillText("Δy = ½·g·t²", W - 106, 72); c.font = "13px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("đạn và mục tiêu", "bullet and target"), W - 106, 97, 168); }
  }
  function capNhat() {
    $("v0-ra").textContent = chu(v0(), 1) + " m/s"; $("h-ra").textContent = chu(hh(), 2) + " m";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const tr = Math.sqrt(2 * hh() / G);
    if (che() === "tha") $("so-lieu").innerHTML = o(hai("Thời gian rơi (cả hai bi)", "Fall time (both balls)"), chu(tr, 3) + " s") + o(hai("Tầm xa của bi ném", "Range of the thrown ball"), chu(v0() * tr * 100, 1) + " cm");
    else { const tt = D / (v0() * Math.cos(goc())); $("so-lieu").innerHTML = o(hai("Thời gian đạn tới chỗ mục tiêu", "Time to reach the target"), chu(tt, 3) + " s") + o(hai("Mục tiêu đã rơi được", "Target has fallen"), chu(Math.min(0.5 * G * tt * tt, hh()) * 100, 1) + " cm"); }
    let t;
    if (kq === "cham") t = hai("Hai viên bi chạm sàn cùng một lúc sau " + chu(tr, 2) + " s. Ở mỗi lần chụp chúng luôn ở cùng độ cao: chuyển động ngang không làm thay đổi chuyển động rơi.", "Both balls hit the floor at the same moment, after " + chu(tr, 2) + " s. In every picture they are at the same height: moving sideways does not change the fall.");
    else if (kq === "trung") t = hai("Trúng! Đạn và mục tiêu cùng rơi xuống một đoạn ½gt² so với đường ngắm, nên đạn luôn gặp mục tiêu nếu kịp tới trước khi chạm đất.", "Hit! The bullet and the target both fall ½gt² below the line of aim, so the bullet always meets the target if it gets there before landing.");
    else if (kq === "chuaToi") t = hai("Đạn bay chậm quá nên chạm đất trước khi tới chỗ mục tiêu. Tăng tốc độ bắn.", "The bullet is too slow and lands before it reaches the target. Increase the speed.");
    else t = che() === "tha" ? hai("Bấm nút: bi xanh được bắn ngang, bi cam được thả rơi cùng lúc. Quan sát ảnh hoạt nghiệm.", "Press the button: the blue ball is pushed sideways and the orange ball is dropped at the same moment. Watch the strobe pictures.")
      : hai("Súng ngắm thẳng vào mục tiêu. Đúng lúc bắn, nam châm thả mục tiêu rơi. Đạn có trúng không?", "The gun aims straight at the target. When it fires, the magnet lets the target drop. Will the bullet hit it?");
    $("kq").innerHTML = t;
  }
  function doiChe() {
    const tha = che() === "tha"; $("v0").min = tha ? 0.5 : 2; $("v0").max = tha ? 3 : 9; $("v0").value = tha ? 2 : 6;
    datLai();
  }
  ["v0", "h"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("che").addEventListener("change", doiChe);
  $("chay").addEventListener("click", function () { if (ketThuc) datLai(); chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
