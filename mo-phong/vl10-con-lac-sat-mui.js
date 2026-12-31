/* Con lắc quả bowling thả sát mũi – bảo toàn cơ năng (Vật lí 10, Bài 25, 26). Tự viết cho Góc Lý - Tin.
   Quả nặng 7 kg treo dây dài 3 m, thả không vận tốc đầu từ sát mũi người đứng yên. Cơ năng không tăng, lại hao một ít do lực cản,
   nên quả nặng quay về không vượt quá chỗ thả. Nếu đẩy thêm lúc thả (có động năng ban đầu) thì quả nặng sẽ vượt qua chỗ cũ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, L = 3, M = 7, G = 9.8, PX = 360, PY = 20, K = 80;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), th = 0, w = 0, chay = false, truoc = 0, tg = 0, cham = false, thMin = 0, daQua = false, daSang = false;
  const th0 = function () { return +$("goc").value * Math.PI / 180; }, v0 = function () { return +$("day").value; }, k = function () { return +$("can").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const hTu = function (a) { return L * (1 - Math.cos(a)); };
  function datLai() { th = -th0(); w = 0; chay = false; tg = 0; cham = false; thMin = th; daQua = false; daSang = false; nut(); capNhat(); ve(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả quả nặng"; b.querySelector(".en").textContent = chay ? "Pause" : "Let go"; }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    for (let i = 0; i < 20; i++) { const d = h / 20; const a = -G / L * Math.sin(th) - k() * w * Math.abs(w); w += a * d; th += w * d; tg += d;
      if (th > 0) daSang = true; if (daSang && !daQua && th < 0 && w >= 0) { daQua = true; thMin = th; } }
    if (tg > 0.5 && th <= -th0() - 0.003) { cham = true; chay = false; th = -th0(); nut(); }
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function nguoi(c, x, y) {
    c.save(); c.translate(x, y); c.scale(0.6, 0.6); c.translate(-x, -y);
    c.fillStyle = "#f1c27d"; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x + 18, y - 2); c.lineTo(x + 30, y + 6); c.lineTo(x + 18, y + 10); c.fill();
    c.fillStyle = "#3b2a14"; c.beginPath(); c.arc(x - 4, y - 8, 22, Math.PI, Math.PI * 1.95); c.fill();
    c.fillStyle = "#212529"; c.beginPath(); c.arc(x + 10, y - 4, 2.5, 0, 7); c.fill();
    c.fillStyle = "#1c7ed6"; c.beginPath(); c.roundRect(x - 26, y + 26, 46, 120, 10); c.fill();
    c.fillStyle = "#343a40"; c.fillRect(x - 22, y + 146, 16, 60); c.fillRect(x - 2, y + 146, 16, 60);
    c.restore();
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(430, 260, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 515, 302);
    MP.kimLoai(c, PX - 80, PY - 12, 160, 12, true);
    // người đứng, mũi ở chỗ thả; sàn đặt sao cho mũi cao khoảng 1,55 m
    const xT = PX + K * L * Math.sin(-th0()), yT = PY + K * L * Math.cos(th0()), yS = yT + 120;
    c.fillStyle = "#3a2a1c"; c.fillRect(0, yS, W, H - yS); c.fillStyle = "#5b4330"; c.fillRect(0, yS, W, 5);
    nguoi(c, xT - 42, yT - 3.6);
    // vạch độ cao chỗ thả
    c.strokeStyle = "rgba(201,42,42,.5)"; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(xT - 10, yT); c.lineTo(W - 20, yT); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#c92a2a"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(MP.t("độ cao lúc thả", "release height"), W - 22, yT - 4);
    // dây + quả nặng
    const bx = PX + K * L * Math.sin(th), by = PY + K * L * Math.cos(th);
    c.strokeStyle = "#495057"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(PX, PY); c.lineTo(bx, by); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .6); const gb = c.createRadialGradient(bx - 8, by - 8, 3, bx, by, 26); gb.addColorStop(0, "#9775fa"); gb.addColorStop(1, "#3b1f8f"); c.fillStyle = gb; c.beginPath(); c.arc(bx, by, 24, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#1a1040"; [[-6, -8], [4, -10], [0, 0]].forEach(function (p) { c.beginPath(); c.arc(bx + p[0], by + p[1], 3, 0, 7); c.fill(); });
    if (cham && v0() > 0) { c.fillStyle = "#c92a2a"; c.font = "900 26px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("ỐI!", "OUCH!"), xT - 60, yT - 50); }
    // cột năng lượng
    const Wt = M * G * hTu(th), Wd = 0.5 * M * Math.pow(L * w, 2), W0 = M * G * hTu(th0()) + 0.5 * M * v0() * v0(), sc = 160 / Math.max(1, W0);
    const x0 = 30, y0 = 210;
    [[Wt, "#e8590c", "Wt"], [Wd, "#1c7ed6", "Wđ"], [Wt + Wd, "#2f9e44", "W"]].forEach(function (b, i) {
      const hh = b[0] * sc; c.fillStyle = b[1]; c.fillRect(x0 + i * 34, y0 - hh, 24, hh); c.fillStyle = "#132a4a"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(b[2], x0 + 12 + i * 34, y0 + 14); });
    c.strokeStyle = "#132a4a"; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(x0 - 4, y0 - W0 * sc); c.lineTo(x0 + 96, y0 - W0 * sc); c.stroke(); c.setLineDash([]);
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Con lắc sát mũi", "Pendulum to the nose"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 48, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("W = Wđ + Wt", W - 106, 72); c.fillText("Wt = m·g·h", W - 106, 98);
  }
  function capNhat() {
    $("goc-ra").textContent = chu(+$("goc").value, 0) + "°"; $("day-ra").textContent = chu(v0(), 1) + " m/s";
    const W0 = M * G * hTu(th0()) + 0.5 * M * v0() * v0();
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const hVe = hTu(Math.abs(thMin));
    $("so-lieu").innerHTML = o(hai("Cơ năng lúc thả", "Energy at release"), chu(W0, 1) + " J") + o(hai("Độ cao lúc thả", "Release height"), chu(hTu(th0()) * 100, 1) + " cm")
      + o(hai("Tốc độ ở điểm thấp nhất", "Speed at the bottom"), chu(Math.sqrt(2 * W0 / M), 2) + " m/s") + o(hai("Độ cao khi quay về", "Height on the way back"), daQua ? chu(hVe * 100, 1) + " cm" : "–");
    let s;
    if (tg === 0) s = hai("Một bạn đứng yên, quả nặng 7 kg chạm nhẹ vào mũi rồi được thả ra. Bạn ấy có nên lùi lại không?", "A student stands still while a 7 kg ball touches their nose and is let go. Should they step back?");
    else if (cham) s = hai("Quả nặng bị đẩy thêm lúc thả nên có thêm động năng: cơ năng lớn hơn, nó quay về cao hơn chỗ thả và đập vào mặt!", "The ball was given a push, so it had extra kinetic energy: more total energy, so it comes back higher than where it started and hits the face!");
    else if (daQua) s = hai("Quả nặng quay về thấp hơn chỗ thả một chút (" + chu((hTu(th0()) - hVe) * 100, 1) + " cm) vì lực cản không khí làm hao cơ năng. Cơ năng không thể tự tăng nên mũi an toàn.", "The ball comes back a little lower than where it started (" + chu((hTu(th0()) - hVe) * 100, 1) + " cm lower) because air drag takes some energy. Energy cannot appear from nowhere, so the nose is safe.");
    else s = hai("Thế năng chuyển dần thành động năng, ở điểm thấp nhất quả nặng nhanh nhất…", "Potential energy turns into kinetic energy; the ball is fastest at the bottom…");
    $("kq").innerHTML = s;
  }
  ["goc", "day", "can"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { if (tg === 0) { w = v0() / L; } if (cham) { datLai(); w = v0() / L; } chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
