/* Chim thăng bằng trên đầu ngón tay (Vật lí 10, Bài 21: moment lực, cân bằng của vật rắn). Tự viết cho Góc Lý - Tin.
   Chim chỉ tựa trên một điểm là đầu mỏ. Thân chim nằm phía sau và phía trên mỏ; hai đầu cánh vươn ra trước, thấp hơn mỏ, có gắn đồng xu.
   Khi trọng tâm chung nằm dưới điểm tựa, chim ở cân bằng bền: bị đẩy nghiêng thì moment của trọng lực kéo về. Khi trọng tâm ở trên điểm tựa,
   cân bằng không bền: chim lật và rơi khỏi ngón tay. Toạ độ tính bằng mm trong hệ gắn với chim, gốc ở mỏ, trục y hướng xuống. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, PX = 250, PY = 178, TL = 1.9; // TL: px/mm
  const THAN = { m: 16, x: -35, y: -15 }, CANH = { m: 4, x: 5, y: 35 }, XU = { x: 45, y: 85 };
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let phi = 0, w = 0, roi = false, yRoi = 0, vRoi = 0, t = 0, vet = [];
  const mXu = function () { return +$("xu").value; };
  function trongTam() { const m = THAN.m + CANH.m + 2 * mXu(); return { m: m, x: (THAN.m * THAN.x + CANH.m * CANH.x + 2 * mXu() * XU.x) / m, y: (THAN.m * THAN.y + CANH.m * CANH.y + 2 * mXu() * XU.y) / m }; }
  function quanTinh() { const r2 = function (p) { return p.x * p.x + p.y * p.y; }; return (THAN.m * r2(THAN) + CANH.m * r2(CANH) + 2 * mXu() * r2(XU)) * 1e-9 + 2e-7; } // kg·m²
  const xoay = function (x, y, a) { return { x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) }; };
  function goc() { const g = trongTam(); return Math.atan2(g.x, g.y); } // góc lệch của trọng tâm so với phương thẳng đứng xuống
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { phi = (Math.random() - 0.5) * 0.02; w = 0; roi = false; yRoi = 0; vRoi = 0; t = 0; vet = []; }
  function lap(tt) {
    const h = Math.min(0.04, (tt - truoc) / 1000); truoc = tt; t += h;
    const g = trongTam(), I = quanTinh();
    if (!roi) { for (let i = 0; i < 20; i++) { const dt = h / 20, p = xoay(g.x, g.y, phi), tq = g.m * 1e-3 * G * p.x * 1e-3; w += (tq / I - 1.2 * w) * dt; phi += w * dt; }
      if (Math.abs(phi) > 1.2) roi = true; }
    else if (yRoi < H) { vRoi += G * 1000 * TL * h; yRoi += vRoi * h * 0.3; w *= 0.98; phi += w * h; }
    if (!roi) vet.push([t, phi * 180 / Math.PI]); while (vet.length && vet[0][0] < t - 10) vet.shift();
    ve(g); veDo(); capNhat(g);
    requestAnimationFrame(lap);
  }
  function ve(g) {
    const c = ctx;
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#fdf6e9"); gr.addColorStop(1, "#ead9bd"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    // ngón tay
    c.fillStyle = "#e7b98f"; c.beginPath(); c.moveTo(PX - 22, H); c.lineTo(PX - 20, PY + 24); c.quadraticCurveTo(PX, PY - 4, PX + 20, PY + 24); c.lineTo(PX + 22, H); c.fill();
    c.fillStyle = "#f4d4b4"; c.beginPath(); c.ellipse(PX, PY + 16, 11, 7, 0, Math.PI, 0); c.fill();
    c.save(); c.translate(PX, PY + yRoi); c.rotate(phi); c.scale(TL, TL);
    // cánh xa (phía sau)
    c.fillStyle = "#1c7ed6"; c.beginPath(); c.moveTo(-30, -20); c.quadraticCurveTo(24, 4, XU.x + 4, XU.y - 4); c.quadraticCurveTo(6, 26, -38, -8); c.fill();
    // thân, đuôi
    c.fillStyle = "#339af0"; c.beginPath(); c.ellipse(-38, -18, 26, 15, -0.3, 0, 7); c.fill();
    c.beginPath(); c.moveTo(-58, -26); c.lineTo(-92, -48); c.lineTo(-86, -30); c.lineTo(-60, -14); c.fill();
    // đầu, mỏ, mắt
    c.fillStyle = "#4dabf7"; c.beginPath(); c.arc(-14, -20, 10, 0, 7); c.fill();
    c.fillStyle = "#f59f00"; c.beginPath(); c.moveTo(-6, -22); c.quadraticCurveTo(0, -10, 0, 0); c.quadraticCurveTo(-5, -10, -9, -14); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(-12, -23, 3, 0, 7); c.fill(); c.fillStyle = "#212529"; c.beginPath(); c.arc(-11.5, -23, 1.6, 0, 7); c.fill();
    // cánh gần
    c.fillStyle = "#74c0fc"; c.beginPath(); c.moveTo(-36, -14); c.quadraticCurveTo(20, 12, XU.x, XU.y); c.quadraticCurveTo(2, 30, -44, -4); c.fill(); c.strokeStyle = "#1971c2"; c.lineWidth = 0.6; c.stroke();
    // đồng xu
    if (mXu() > 0) { const r = 4 + mXu() * 0.5; c.fillStyle = "#fab005"; c.strokeStyle = "#e67700"; c.lineWidth = 0.8; c.beginPath(); c.arc(XU.x, XU.y, r, 0, 7); c.fill(); c.stroke(); }
    // trọng tâm
    if ($("hien").checked) { c.fillStyle = "#c92a2a"; c.beginPath(); c.arc(g.x, g.y, 3.4, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(g.x, g.y, 1.4, 0, 7); c.fill(); }
    c.restore();
    if ($("hien").checked && !roi) { // phương thẳng đứng qua điểm tựa và trọng lực
      c.strokeStyle = "rgba(33,37,41,.45)"; c.setLineDash([5, 5]); c.beginPath(); c.moveTo(PX, 40); c.lineTo(PX, H - 20); c.stroke(); c.setLineDash([]);
      const p = xoay(g.x, g.y, phi), gx = PX + p.x * TL, gy = PY + p.y * TL;
      c.strokeStyle = c.fillStyle = "#c92a2a"; c.lineWidth = 3; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx, gy + 60); c.stroke(); c.beginPath(); c.moveTo(gx, gy + 70); c.lineTo(gx - 7, gy + 56); c.lineTo(gx + 7, gy + 56); c.fill(); c.lineWidth = 1;
      c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("P", gx + 10, gy + 62);
    }
    if (roi) { c.fillStyle = "#c92a2a"; c.font = "800 22px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Chim lật và rơi!", "The bird tips over!"), 250, 200); }
    // bảng
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(W - 262, 56, 246, 84, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Khối lượng", "Mass") + ": " + chu(g.m, 0) + " g", W - 250, 80);
    c.fillText(MP.t("Trọng tâm", "Centre of gravity") + ": " + (g.y > 0 ? MP.t("dưới mỏ ", "below beak ") + chu(g.y, 0) + " mm" : MP.t("trên mỏ ", "above beak ") + chu(-g.y, 0) + " mm"), W - 250, 104, 226);
    c.fillText(MP.t("Góc nghiêng", "Tilt") + ": " + (roi ? "—" : chu(phi * 180 / Math.PI, 0) + "°"), W - 250, 128);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Chim thăng bằng", "Balancing bird"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240); const t0 = Math.max(0, t - 10);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: t0, xMax: t0 + 10, yMin: -70, yMax: 70, tenX: "t (s)", tenY: MP.t("góc nghiêng (°)", "tilt (°)") },
      [{ diem: vet, mau: "#1971c2", day: 2.5 }]);
  }
  function capNhat(g) {
    $("xu-ra").textContent = chu(mXu(), 0) + " g";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const gc = goc() * 180 / Math.PI;
    $("so-lieu").innerHTML = o(hai("Trọng tâm so với mỏ", "Centre of gravity vs beak"), g.y > 0 ? hai("dưới", "below") + " " + chu(g.y, 0) + " mm" : hai("trên", "above") + " " + chu(-g.y, 0) + " mm") +
      o(hai("Góc nghiêng khi cân bằng", "Tilt at balance"), g.y > 0 && Math.abs(gc) < 65 ? chu(-gc, 0) + "°" : "—") + o(hai("Loại cân bằng", "Type of balance"), g.y > 0 ? hai("bền", "stable") : hai("không bền", "unstable"));
    $("kq").innerHTML = roi ? hai("Trọng tâm nằm trên điểm tựa nên khi hơi lệch, moment trọng lực làm chim lật thêm: cân bằng không bền. Thêm đồng xu ở đầu cánh rồi bấm Đặt lại.", "The centre of gravity is above the support, so any small tilt makes the weight's moment turn the bird further: unstable balance. Add coins to the wing tips and press Reset.")
      : g.y > 0 ? hai("Trọng tâm nằm dưới đầu mỏ. Đẩy nghiêng, moment của trọng lực P kéo chim về: cân bằng bền. Chim dừng khi trọng tâm nằm đúng trên đường thẳng đứng qua điểm tựa.", "The centre of gravity is below the beak. Tip the bird and the moment of its weight P swings it back: stable balance. It settles when the centre of gravity is straight below the support.")
      : hai("Trọng tâm đang ở trên mỏ. Chim khó đứng yên.", "The centre of gravity is above the beak. The bird cannot stay still.");
  }
  $("day").addEventListener("click", function () { if (!roi) w += 3; });
  $("lai").addEventListener("click", datLai);
  $("xu").addEventListener("input", function () { if (roi) datLai(); });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  datLai(); requestAnimationFrame(lap);
})();
