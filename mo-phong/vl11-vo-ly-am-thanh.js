/* Dùng âm thanh làm vỡ ly thuỷ tinh – cộng hưởng (Vật lí 11, Bài 6). Tự viết cho Góc Lý - Tin.
   Thành ly dao động cưỡng bức dưới áp suất âm: biên độ ổn định A = A0·10^((L−100)/20) / √((1 − r²)² + (r/Q)²), r = f/f0, Q = 400.
   Biên độ đạt dần tới giá trị ổn định với hằng số thời gian τ = Q/(π·f0). Vượt 60 µm thì thành ly nứt vỡ.
   Rót nước vào ly làm tần số riêng giảm: f0 = f_rỗng / √(1 + 1,2·(h/H)⁴) (mô hình gần đúng). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 380, Q = 400, FR = 800, A0 = 0.2, NGUONG = 60; // A0 µm ở 100 dB khi ngoài cộng hưởng
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let A = 0, pha = 0, vo = false, manh = [], bat = false;
  const f = function () { return +$("tan").value; }, L = function () { return +$("am").value; }, nuoc = function () { return +$("nuoc").value / 100; };
  const f0 = function () { return FR / Math.sqrt(1 + 1.2 * Math.pow(nuoc(), 4)); };
  function Aon(fx) { const r = fx / f0(); return A0 * Math.pow(10, (L() - 100) / 20) / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(r / Q, 2)); }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { A = 0; vo = false; manh = []; }
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (bat && !vo) { const tau = Q / (Math.PI * f0()); A += (Aon(f()) - A) * (1 - Math.exp(-h / tau)); if (A > NGUONG) { vo = true; bat = false; taoManh(); } }
    else if (!vo) A *= Math.exp(-h * Math.PI * f0() / Q);
    pha += h * 14;
    manh.forEach(function (m) { m.vy += 900 * h; m.x += m.vx * h; m.y += m.vy * h; m.g += m.w * h; if (m.y > H - 34) { m.y = H - 34; m.vy *= -0.2; m.vx *= 0.6; m.w *= 0.5; } });
    ve(); veDo(); capNhat(); requestAnimationFrame(lap);
  }
  const GX = 400, GY = 240; // chân bầu ly
  function taoManh() { for (let i = 0; i < 26; i++) manh.push({ x: GX + (Math.random() - 0.5) * 90, y: GY - 40 - Math.random() * 90, vx: (Math.random() - 0.5) * 260, vy: -Math.random() * 200, g: Math.random() * 6, w: (Math.random() - 0.5) * 12, s: 6 + Math.random() * 10 }); }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#17202e"); g.addColorStop(1, "#2b3a52"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#5c4433"; c.fillRect(0, H - 30, W, 30);
    // loa
    c.fillStyle = "#212529"; c.beginPath(); c.roundRect(40, 150, 90, 150, 8); c.fill();
    c.fillStyle = "#495057"; c.beginPath(); c.arc(85, 225, 34, 0, 7); c.fill(); c.fillStyle = "#868e96"; c.beginPath(); c.arc(85, 225, 12, 0, 7); c.fill();
    if (bat) { c.strokeStyle = "rgba(116,192,252,.55)"; c.lineWidth = 2; const bl = f() / 100; for (let i = 0; i < 6; i++) { const rr = 40 + ((pha * 20 * bl / 8 + i * 30) % 180); c.globalAlpha = Math.max(0, 1 - rr / 220) * (L() - 70) / 50; c.beginPath(); c.arc(130, 225, rr, -0.5, 0.5); c.stroke(); } c.globalAlpha = 1; c.lineWidth = 1; }
    if (!vo) {
      // ly: thành bầu dao động (phóng đại)
      const k = Math.min(18, A * 0.3), s = Math.sin(pha * 6);
      const trai = -48 - k * s, phai = 48 + k * s;
      c.fillStyle = "rgba(210,230,255,.16)"; c.strokeStyle = "rgba(225,238,255,.85)"; c.lineWidth = 2;
      c.beginPath(); c.moveTo(GX + trai, GY - 130); c.bezierCurveTo(GX + trai * 1.05, GY - 30, GX - 20, GY - 8, GX - 4, GY); c.lineTo(GX + 4, GY);
      c.bezierCurveTo(GX + 20, GY - 8, GX + phai * 1.05, GY - 30, GX + phai, GY - 130); c.fill(); c.stroke();
      // nước
      if (nuoc() > 0) { const hy = GY - 10 - nuoc() * 110; c.fillStyle = "rgba(77,171,247,.35)"; c.beginPath(); c.moveTo(GX - 40, hy); c.lineTo(GX + 40, hy); c.lineTo(GX + 10, GY - 6); c.lineTo(GX - 10, GY - 6); c.fill(); }
      c.beginPath(); c.moveTo(GX, GY); c.lineTo(GX, GY + 76); c.moveTo(GX - 36, GY + 80); c.quadraticCurveTo(GX, GY + 70, GX + 36, GY + 80); c.stroke(); c.lineWidth = 1;
    } else {
      c.strokeStyle = "rgba(225,238,255,.85)"; c.lineWidth = 2; c.beginPath(); c.moveTo(GX, GY + 20); c.lineTo(GX, GY + 76); c.moveTo(GX - 36, GY + 80); c.quadraticCurveTo(GX, GY + 70, GX + 36, GY + 80); c.stroke(); c.lineWidth = 1;
      c.fillStyle = "rgba(210,230,255,.5)"; manh.forEach(function (m) { c.save(); c.translate(m.x, m.y); c.rotate(m.g); c.beginPath(); c.moveTo(0, -m.s / 2); c.lineTo(m.s / 2, m.s / 3); c.lineTo(-m.s / 3, m.s / 2); c.closePath(); c.fill(); c.restore(); });
      c.fillStyle = "#ff6b6b"; c.font = "800 22px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("CHOANG! Ly vỡ", "SMASH! The glass broke"), 280, 80);
    }
    // nhìn từ trên xuống: miệng ly méo hình elip (mode n = 2)
    const cx = 560, cy = 110, R0 = 38, e = vo ? 0 : Math.min(14, A * 0.25) * Math.sin(pha * 6);
    c.fillStyle = "rgba(255,255,255,.08)"; c.beginPath(); c.roundRect(cx - 62, cy - 70, 124, 150, 10); c.fill();
    c.strokeStyle = "#a5d8ff"; c.lineWidth = 2; c.beginPath(); c.ellipse(cx, cy, R0 + e, R0 - e, 0, 0, 7); c.stroke(); c.lineWidth = 1;
    c.strokeStyle = "rgba(165,216,255,.3)"; c.setLineDash([3, 3]); c.beginPath(); c.arc(cx, cy, R0, 0, 7); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#dee2e6"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("miệng ly nhìn từ trên", "rim seen from above"), cx, cy + 62);
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Âm thanh làm vỡ ly", "Breaking a glass with sound"), wtn = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, wtn, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.textAlign = "center"; c.fillText(ten, 16 + wtn / 2, 32);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240); const d = [];
    const zoom = Math.abs(f() - f0()) < 10, a = zoom ? f0() - 12 : 600, b = zoom ? f0() + 12 : 900;
    for (let x = a; x <= b; x += zoom ? 0.05 : 0.1) d.push([x, Math.min(Aon(x), 150)]);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: a, xMax: b, yMin: 0, yMax: 150, tenX: "f (Hz)", tenY: MP.t("biên độ ổn định (µm)", "steady amplitude (µm)") },
      [{ diem: d, mau: "#1971c2", day: 2 }, { diem: [[a, NGUONG], [b, NGUONG]], mau: "#e03131", day: 1.5, net: [6, 4] }, { diem: [[f(), 0], [f(), 150]], mau: "#e8590c", day: 2 }]);
  }
  function capNhat() {
    $("tan-ra").textContent = chu(f(), 1) + " Hz"; $("am-ra").textContent = L() + " dB"; $("nuoc-ra").textContent = $("nuoc").value + " %";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Tần số riêng của ly", "Glass's natural frequency"), vo ? "—" : "?") + o(hai("Biên độ thành ly", "Wall amplitude"), chu(vo ? NGUONG : A, 1) + " µm") + o(hai("Ngưỡng vỡ", "Breaking point"), NGUONG + " µm");
    $("kq").innerHTML = vo ? hai("Tần số loa trùng tần số riêng của ly (" + chu(f0(), 1) + " Hz): cộng hưởng, biên độ tăng vọt quá ngưỡng nên ly vỡ.", "The speaker matched the glass's natural frequency (" + chu(f0(), 1) + " Hz): resonance made the amplitude shoot past the limit and the glass broke.")
      : !bat ? hai("Bật loa rồi dò tần số chậm rãi. Theo dõi biên độ và đường cong cộng hưởng.", "Switch the speaker on and tune the frequency slowly. Watch the amplitude and the resonance curve.")
      : A > 20 ? hai("Đang gần cộng hưởng: thành ly rung mạnh. Chỉnh thêm từng 0,1 Hz.", "Close to resonance: the wall shakes hard. Fine-tune by 0.1 Hz.")
      : hai("Ly rung rất ít vì tần số loa còn xa tần số riêng. Dù âm to, ngoài cộng hưởng ly vẫn an toàn.", "The glass barely moves because the speaker is far from its natural frequency. Even when loud, it is safe away from resonance.");
  }
  $("bat").addEventListener("click", function () { if (vo) datLai(); bat = !bat; });
  $("lai").addEventListener("click", function () { bat = false; datLai(); });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  datLai(); requestAnimationFrame(lap);
})();
