/* Quả cầu kim loại dao động giữa hai bản tụ – "chuông tĩnh điện" (Vật lí 11, Bài 18). Tự viết cho Góc Lý - Tin.
   Mỗi lần chạm một bản, quả cầu nhận điện tích q = C·U cùng dấu với bản đó và bị điện trường đều E = U/d đẩy sang bản kia (F = qE).
   C lấy gần đúng 3·10⁻¹² F (kể cả ảnh hưởng của điện tích hưởng ứng). Mỗi lượt đi về chuyển 2q qua mạch: I = 2q·f. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, L = 0.3, M = 0.0002, R = 0.01, C = 3e-12, K = 2000, CX = 300, YB = 300, YT = 70;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), x = 0, v = 0, q = 0, tg = 0, chay = false, truoc = 0, lanCham = 0, tCham = [], tiaLua = 0, tiaX = 0;
  const U = function () { return +$("u").value * 1000; }, d = function () { return +$("d").value / 100; };
  function chu(z, n) { const s = MP.so(z, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { x = 0; v = 0; q = 0; tg = 0; chay = false; lanCham = 0; tCham = []; tiaLua = 0; nut(); capNhat(); ve(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = chay ? "Tắt nguồn" : "Bật nguồn, cho quả cầu chạm bản dương"; b.querySelector(".en").textContent = chay ? "Switch off" : "Switch on, touch the ball to the + plate"; }
  function buoc(h) {
    const E = U() / d(), xm = d() / 2 - R;
    const a = -G / L * x - q * E / M - 2 * v; // E hướng từ bản dương (phải) sang bản âm (trái)
    v += a * h; x += v * h; tg += h;
    if (x >= xm || x <= -xm) {
      const s = x > 0 ? 1 : -1; x = s * xm;
      if (v * s > 0) v = -0.3 * v;
      // nhận điện tích cùng dấu với bản: bản phải nối cực dương (+), bản trái nối cực âm (−)
      if (q * s <= 0) { q = s * C * U(); lanCham++; tCham.push(tg); if (tCham.length > 12) tCham.shift(); tiaLua = 0.12; tiaX = s; }
    }
  }
  function lap(t) {
    if (!chay) return;
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    for (let i = 0; i < 40; i++) buoc(h / 40);
    tiaLua = Math.max(0, tiaLua - h);
    ve(); capNhat();
    if (chay) requestAnimationFrame(lap);
  }
  function tanSo() { if (tCham.length < 3 || tg - tCham[tCham.length - 1] > 3) return 0; return (tCham.length - 1) / (tCham[tCham.length - 1] - tCham[0]) / 2; }
  function ve() {
    const c = ctx, xm = d() / 2;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(470, 250, 150, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 18px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 545, 290);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    // đường sức điện
    if (chay) { c.strokeStyle = "rgba(201,42,42,.28)"; c.fillStyle = "rgba(201,42,42,.28)";
      for (let y = 180; y <= 360; y += 30) { const a1 = CX + xm * K - 8, a0 = CX - xm * K + 8; c.beginPath(); c.moveTo(a1, y); c.lineTo(a0, y); c.stroke(); const mx = (a0 + a1) / 2; c.beginPath(); c.moveTo(mx - 6, y); c.lineTo(mx + 2, y - 4); c.lineTo(mx + 2, y + 4); c.fill(); } }
    // hai bản kim loại trên chân cách điện
    [-1, 1].forEach(function (s) {
      const bx = CX + s * xm * K + (s > 0 ? 0 : -10);
      c.fillStyle = "#f1f3f5"; c.fillRect(bx + 2, H - 90, 6, 50); c.fillStyle = "#212529"; c.fillRect(bx - 12, H - 46, 34, 6);
      MP.kimLoai(c, bx, 160, 10, 220, false);
      if (chay) { c.fillStyle = s > 0 ? "#c92a2a" : "#1c7ed6"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
        for (let y = 175; y < 380; y += 26) c.fillText(s > 0 ? "+" : "−", bx + 5 + s * -12, y); }
    });
    // nguồn cao áp và dây nối
    c.strokeStyle = "#c92a2a"; c.lineWidth = 2; c.beginPath(); c.moveTo(CX + xm * K + 5, 165); c.lineTo(CX + xm * K + 5, 130); c.lineTo(560, 130); c.lineTo(560, 340); c.stroke();
    c.strokeStyle = "#1c7ed6"; c.beginPath(); c.moveTo(CX - xm * K - 5, 165); c.lineTo(CX - xm * K - 5, 120); c.lineTo(590, 120); c.lineTo(590, 340); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .6); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(520, 330, 100, 46, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = chay ? "#8ce99a" : "#495057"; c.fillRect(530, 338, 60, 18);
    c.fillStyle = "#132a4a"; c.font = "700 12px 'Courier New', monospace"; c.textAlign = "center"; c.fillText(chay ? chu(U() / 1000, 1) + " kV" : "OFF", 560, 351);
    c.fillStyle = "#f8f9fa"; c.font = "10px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Nguồn cao áp", "HV supply"), 570, 370, 92);
    // giá treo và quả cầu
    c.fillStyle = "#495057"; c.fillRect(CX - 70, YT - 10, 140, 8);
    const bx = CX + x * K;
    const px = bx, py = YB;
    c.strokeStyle = "#868e96"; c.beginPath(); c.moveTo(CX, YT - 2); c.lineTo(px, py - R * K); c.stroke();
    MP.bong(c, .6); const gb = c.createRadialGradient(px - 6, py - 6, 2, px, py, R * K); gb.addColorStop(0, "#fff"); gb.addColorStop(.4, "#ced4da"); gb.addColorStop(1, "#495057");
    c.fillStyle = gb; c.beginPath(); c.arc(px, py, R * K, 0, 7); c.fill(); MP.bong(c, 0);
    if (Math.abs(q) > 0) { c.fillStyle = q > 0 ? "#c92a2a" : "#1c7ed6"; c.font = "700 16px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(q > 0 ? "+" : "−", px, py + 6); }
    if (tiaLua > 0) { c.strokeStyle = "#ffd43b"; c.lineWidth = 2; const sx = CX + tiaX * (xm * K) - tiaX * 2; for (let i = 0; i < 6; i++) { const q2 = (i / 6) * Math.PI * 2; c.beginPath(); c.moveTo(sx, py); c.lineTo(sx + 14 * Math.cos(q2), py + 14 * Math.sin(q2)); c.stroke(); } c.lineWidth = 1; }
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Chuông tĩnh điện", "Electrostatic bell"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 14, 180, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("E = U/d", W - 106, 38); c.fillText("F = |q|·E", W - 106, 64);
  }
  function capNhat() {
    $("u-ra").textContent = chu(+$("u").value, 1) + " kV"; $("d-ra").textContent = chu(+$("d").value, 0) + " cm";
    const E = U() / d(), f = tanSo(), qq = C * U();
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Cường độ điện trường", "Field strength"), chu(E / 1000, 1) + " kV/m") + o(hai("Điện tích mỗi lần chạm", "Charge per touch"), chu(qq * 1e9, 2) + " nC")
      + o(hai("Lực điện lên quả cầu", "Electric force"), chu(qq * E * 1000, 2) + " mN") + o(hai("Số lần chạm bản", "Touches"), String(lanCham))
      + o(hai("Tần số đi về", "Round trips per second"), chu(f, 2) + " Hz") + o(hai("Dòng điện trung bình", "Average current"), chu(2 * qq * f * 1e9, 1) + " nA");
    let t;
    if (!chay && lanCham === 0) t = hai("Quả cầu nhẹ bọc giấy bạc treo giữa hai bản kim loại nối với nguồn cao áp. Bật nguồn và cho quả cầu chạm bản dương.", "A light foil-covered ball hangs between two metal plates joined to a high-voltage supply. Switch on and touch the ball to the positive plate.");
    else if (f > 0) t = hai("Mỗi lần chạm, quả cầu nhận điện tích cùng dấu với bản rồi bị đẩy sang bản kia, chạm, đổi dấu và quay lại. Quả cầu chở điện tích qua lại như một dòng điện nhỏ.", "Each touch gives the ball charge of the same sign as the plate, so it is pushed to the other plate, touches, changes sign and comes back. The ball ferries charge across like a tiny current.");
    else if (lanCham > 0 && tg - tCham[tCham.length - 1] > 3) t = hai("Lực điện qE quá nhỏ so với lực cản và lực kéo về của dây treo nên quả cầu không sang được bản kia. Tăng hiệu điện thế hoặc đưa hai bản lại gần.", "The electric force qE is too small against air drag and the pull of the thread, so the ball cannot reach the other plate. Raise the voltage or move the plates closer.");
    else t = hai("Quả cầu vừa chạm bản dương, nhận điện tích dương và bị đẩy ra…", "The ball has just touched the positive plate, picked up positive charge and is pushed away…");
    $("kq").innerHTML = t;
  }
  function batDau() { datLai(); chay = true; x = d() / 2 - R; q = C * U(); lanCham = 1; tCham = [0]; tiaLua = 0.12; tiaX = 1; nut(); truoc = performance.now(); requestAnimationFrame(lap); }
  ["u", "d"].forEach(function (id) { $(id).addEventListener("input", function () { if (chay) batDau(); else datLai(); }); });
  $("chay").addEventListener("click", function () { if (chay) { datLai(); return; } batDau(); });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
