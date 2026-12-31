/* Chuông điện trong bình hút chân không – âm cần môi trường để truyền (Vật lí 11, Bài 8, 10). Tự viết cho Góc Lý - Tin.
   Mỗi lần bơm, áp suất trong bình giảm 15 %. Âm từ chuông truyền qua lớp khí loãng kém dần: mức cường độ âm đo ngoài bình
   lấy gần đúng L = L0 + 20·lg(p/p0) (không nhỏ hơn tiếng ồn nền 20 dB). Chuông vẫn rung, ta vẫn thấy búa gõ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, P0 = 101.3, L0 = 75, NEN = 20;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), p = P0, bat = false, pha = 0, truoc = performance.now(), pit = 0, soLan = 0, xa = 0;
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function L() { return Math.max(NEN, L0 + 20 * Math.log10(Math.max(p, 1e-6) / P0)); }
  function lap(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    if (bat) pha += h * 14;
    if (pit > 0) pit = Math.max(0, pit - h * 2.5);
    if (xa > 0) { p += (P0 - p) * (1 - Math.exp(-h * 2)); if (P0 - p < 0.05) { p = P0; xa = 0; } capNhat(); }
    ve(); requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 60, 160, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 19px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 110, 102);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const cx = 270, day = H - 60;
    // sóng âm lan ra ngoài bình (biên độ theo mức âm)
    if (bat) { const a = Math.max(0, (L() - NEN) / (L0 - NEN));
      for (let k = 0; k < 5; k++) { const r = 150 + ((pha * 9 + k * 40) % 200), al = a * (1 - (r - 150) / 200) * 0.7;
        if (al > 0.02) { c.strokeStyle = "rgba(19,42,74," + al + ")"; c.lineWidth = 2.5; c.beginPath(); c.arc(cx, day - 110, r, -0.6, 0.6); c.stroke(); c.beginPath(); c.arc(cx, day - 110, r, Math.PI - 0.6, Math.PI + 0.6); c.stroke(); c.lineWidth = 1; } } }
    // đế bơm
    MP.bong(c, .5); c.fillStyle = "#495057"; c.beginPath(); c.roundRect(cx - 150, day, 300, 20, 6); c.fill(); MP.bong(c, 0);
    // khí trong bình (độ đậm theo áp suất)
    c.save(); c.beginPath(); c.moveTo(cx - 120, day); c.lineTo(cx - 120, day - 170); c.bezierCurveTo(cx - 120, day - 250, cx + 120, day - 250, cx + 120, day - 170); c.lineTo(cx + 120, day); c.closePath();
    c.fillStyle = "rgba(150,200,240," + (0.05 + 0.3 * p / P0) + ")"; c.fill(); c.clip();
    c.fillStyle = "rgba(30,80,160,.5)"; const n = Math.round(60 * p / P0);
    for (let i = 0; i < n; i++) { const ax = (i * 73.13) % 1, ay = (i * 41.7) % 1; c.beginPath(); c.arc(cx - 115 + ax * 230 + 4 * Math.sin(pha + i), day - 10 - ay * 220 + 4 * Math.cos(pha * 1.3 + i), 2, 0, 7); c.fill(); }
    c.restore();
    // chuông điện
    c.fillStyle = "#343a40"; c.fillRect(cx - 6, day - 140, 12, 140); c.fillRect(cx - 40, day - 30, 80, 30);
    const gb = c.createRadialGradient(cx - 10, day - 175, 4, cx, day - 160, 46); gb.addColorStop(0, "#fff3bf"); gb.addColorStop(.5, "#f2c94c"); gb.addColorStop(1, "#a07f17");
    MP.bong(c, .5); c.fillStyle = gb; c.beginPath(); c.arc(cx, day - 150, 40, Math.PI, 0); c.lineTo(cx + 44, day - 148); c.lineTo(cx - 44, day - 148); c.closePath(); c.fill(); MP.bong(c, 0);
    const lech = bat ? 8 * Math.sin(pha * 3.3) : 0;
    c.strokeStyle = "#495057"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx + 26, day - 60); c.lineTo(cx + 52 + lech, day - 140); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#212529"; c.beginPath(); c.arc(cx + 52 + lech, day - 144, 7, 0, 7); c.fill();
    c.strokeStyle = bat ? "#c92a2a" : "#868e96"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx - 30, day); c.lineTo(cx - 30, day + 30); c.lineTo(cx - 200, day + 30); c.stroke(); c.lineWidth = 1;
    // chuông thuỷ tinh
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 120, day); c.lineTo(cx - 120, day - 170); c.bezierCurveTo(cx - 120, day - 250, cx + 120, day - 250, cx + 120, day - 170); c.lineTo(cx + 120, day); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(cx - 108, day - 165, 6, 150);
    c.fillStyle = "#495057"; c.beginPath(); c.arc(cx, day - 236, 8, 0, 7); c.fill();
    // bơm tay và áp kế
    c.strokeStyle = "#495057"; c.lineWidth = 6; c.beginPath(); c.moveTo(cx + 150, day + 10); c.lineTo(cx + 205, day + 10); c.stroke(); c.lineWidth = 1;
    MP.kimLoai(c, cx + 195, day - 120, 22, 130, false);
    const yc = day - 150 - 30 * pit; c.fillStyle = "#212529"; c.fillRect(cx + 204, yc - 50, 4, 50); c.fillRect(cx + 186, yc - 56, 40, 8);
    MP.bong(c, .5); c.fillStyle = "#f8f9fa"; c.beginPath(); c.arc(cx + 290, day - 60, 40, 0, 7); c.fill(); MP.bong(c, 0); c.strokeStyle = "#343a40"; c.lineWidth = 3; c.stroke(); c.lineWidth = 1;
    const qk = Math.PI * (0.75 + 1.5 * p / P0); c.strokeStyle = "#c92a2a"; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 290, day - 60); c.lineTo(cx + 290 + 30 * Math.cos(qk), day - 60 + 30 * Math.sin(qk)); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#132a4a"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu(p, 1) + " kPa", cx + 290, day - 32);
    // máy đo âm
    MP.bong(c, .5); c.fillStyle = "#212529"; c.beginPath(); c.roundRect(20, 210, 70, 110, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#8ce99a"; c.fillRect(28, 220, 54, 26); c.fillStyle = "#132a4a"; c.font = "700 14px 'Courier New', monospace"; c.fillText(bat ? chu(L(), 0) : "--", 55, 238);
    c.fillStyle = "#f8f9fa"; c.font = "11px 'Be Vietnam Pro', Arial"; c.fillText("dB", 55, 262); c.fillStyle = "#868e96"; c.beginPath(); c.arc(55, 296, 14, 0, 7); c.fill();
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Chuông trong chân không", "Bell in a vacuum"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 14, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 15px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("Âm là sóng cơ", "Sound is a mechanical wave"), W - 116, 38, 186); c.fillText(MP.t("cần môi trường để truyền", "it needs a medium"), W - 116, 62, 186);
  }
  function capNhat() {
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Áp suất trong bình", "Pressure in the jar"), chu(p, p < 1 ? 3 : 1) + " kPa") + o(hai("Số lần bơm", "Pump strokes"), String(soLan)) + o(hai("Mức cường độ âm ngoài bình", "Sound level outside"), bat ? chu(L(), 0) + " dB" : "–");
    let s;
    if (!bat) s = hai("Bật chuông điện đặt trong bình thuỷ tinh. Sau đó bơm dần không khí ra ngoài.", "Switch on the electric bell inside the glass jar. Then pump the air out bit by bit.");
    else if (p > 50) s = hai("Chuông kêu to. Âm truyền qua không khí trong bình, qua thành bình rồi tới tai.", "The bell is loud. The sound travels through the air in the jar, through the glass and to your ear.");
    else if (L() > NEN + 3) s = hai("Không khí càng loãng, tiếng chuông càng nhỏ dù búa vẫn gõ mạnh như cũ.", "The thinner the air, the fainter the bell, although the hammer strikes just as hard.");
    else s = hai("Gần như không còn nghe thấy gì, chỉ thấy búa vẫn gõ: âm không truyền được trong chân không. Mở van cho khí vào lại để nghe tiếng chuông.", "You can hardly hear anything, but you still see the hammer striking: sound cannot travel through a vacuum. Open the valve to let the air back and hear the bell again.");
    $("kq").innerHTML = s;
  }
  $("bat").addEventListener("click", function () { bat = !bat; $("bat").querySelector(".vi").textContent = bat ? "Tắt chuông" : "Bật chuông"; $("bat").querySelector(".en").textContent = bat ? "Switch the bell off" : "Switch the bell on"; capNhat(); });
  $("bom").addEventListener("click", function () { xa = 0; p *= 0.85; soLan++; pit = 1; capNhat(); });
  $("bom10").addEventListener("click", function () { xa = 0; p *= Math.pow(0.85, 10); soLan += 10; pit = 1; capNhat(); });
  $("van").addEventListener("click", function () { xa = 1; soLan = 0; });
  MP.khiDoiNgu(function () { capNhat(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); });
  capNhat(); requestAnimationFrame(lap);
})();
