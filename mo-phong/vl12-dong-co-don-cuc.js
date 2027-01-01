/* Động cơ đơn cực – pin, nam châm và khung dây đồng tự quay (Vật lí 12, Bài 15: lực từ tác dụng lên dây dẫn mang dòng điện). Tự viết cho Góc Lý - Tin.
   Pin đặt thẳng đứng trên nam châm đất hiếm. Khung dây đồng chạm cực dương ở đỉnh pin và chạm mép nam châm ở dưới.
   Dòng điện chạy ngang qua đoạn dây nằm trong từ trường có thành phần hướng ra ngoài của nam châm nên chịu lực từ F = B·I·ℓ nằm ngang, vuông góc với dây:
   các lực này tạo mômen làm khung quay quanh trục pin. Lực ma sát và lực cản tỉ lệ tốc độ quay nên khung đạt tốc độ ổn định. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, R_TRONG = 0.15, R_DAY = 0.05, RK = 0.012, J = 3e-6, C = 6.4e-6;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240);
  let goc = 0, w = 0, tg = 0, truoc = performance.now(), diem = [];
  const soPin = function () { return +$("pin").value; };
  const B = function () { return +$("b").value / 1000; }; // T
  const chieu = function () { return $("dao").checked ? -1 : 1; };
  const I = function () { return 1.5 * soPin() / (R_TRONG * soPin() + R_DAY); };
  const F = function () { return B() * I() * RK; }; // lực lên mỗi nhánh (đoạn nằm ngang dài RK)
  const M = function () { return 2 * F() * RK / 2 * chieu(); }; // hai nhánh, cánh tay đòn trung bình RK/2
  function dv() { return MP.ngu() === "en" ? " rev/s" : " vòng/s"; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t; tg += h;
    const on = $("noi").checked;
    for (let i = 0; i < 10; i++) { const dt = h / 10, tq = (on ? M() : 0) - C * w; w += tq / J * dt; goc += w * dt; }
    if (!diem.length || tg - diem[diem.length - 1][0] >= 0.1) { diem.push([tg, w / (2 * Math.PI)]); if (diem.length > 200) diem.shift(); }
    ve(on); veDo(); capNhat(on);
    requestAnimationFrame(lap);
  }
  function ve(on) {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e8ecf3"); g.addColorStop(1, "#bac6d6"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(24, 22, 170, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 109, 64);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const cx = 250, day = H - 40, mr = 88, mh = 28, my = day - mh, ph = soPin() > 1 ? 112 : 150;
    const cs = Math.cos(goc), sn = Math.sin(goc), rx = mr + 22, yTop = my - ph * soPin() - 14, yCham = my + 12;
    // đường sức từ tỏa ra từ nam châm (vẽ phía sau)
    if ($("hien").checked) { c.strokeStyle = "rgba(25,113,194,.55)"; c.lineWidth = 1.5;
      [-1, 1].forEach(function (s) { for (let k = 0; k < 3; k++) { const y0 = my + 4; c.beginPath(); c.moveTo(cx + s * (30 + k * 18), y0); c.bezierCurveTo(cx + s * (40 + k * 30), y0 - 70 - k * 40, cx + s * (mr + 60 + k * 40), y0 - 50 - k * 30, cx + s * (mr + 80 + k * 40), y0 + 16); c.stroke(); } });
      c.lineWidth = 1; }
    function veNhanh(sgn, sau) {
      const x = cx + sgn * rx * cs, xc = cx + sgn * (mr + 3) * cs;
      c.strokeStyle = sau ? "#9c5a33" : "#e8590c"; c.lineWidth = sau ? 3.5 : 5; c.lineJoin = "round";
      c.beginPath(); c.moveTo(cx, yTop); c.lineTo(x, yTop + 12); c.lineTo(x, my - 6); c.quadraticCurveTo(x, yCham, xc, yCham); c.stroke();
      if (!sau && on && $("hien").checked && Math.abs(cs) > 0.35) { const yy = (yTop + my) / 2, xi = x + (x > cx ? 14 : -14);
        c.strokeStyle = c.fillStyle = "#2f9e44"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(xi, yy - 26); c.lineTo(xi, yy + 18); c.stroke();
        c.beginPath(); c.moveTo(xi, yy + 28); c.lineTo(xi - 6, yy + 16); c.lineTo(xi + 6, yy + 16); c.fill();
        c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText("I", xi + (x > cx ? 12 : -12), yy); }
      c.lineWidth = 1;
    }
    const sauTruoc = sn >= 0 ? [1, -1] : [-1, 1]; // nhánh có sin>0 đang ở phía sau pin
    veNhanh(sauTruoc[0], true);
    // nam châm
    c.fillStyle = "#adb5bd"; c.fillRect(cx - mr, my, 2 * mr, mh); c.beginPath(); c.ellipse(cx, my + mh, mr, 12, 0, 0, Math.PI); c.fill();
    const gm = c.createLinearGradient(cx - mr, 0, cx + mr, 0); gm.addColorStop(0, "#dee2e6"); gm.addColorStop(0.5, "#f8f9fa"); gm.addColorStop(1, "#ced4da");
    c.fillStyle = gm; c.beginPath(); c.ellipse(cx, my, mr, 12, 0, 0, 7); c.fill(); c.strokeStyle = "#868e96"; c.stroke();
    c.fillStyle = "#495057"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chieu() > 0 ? "N" : "S", cx + mr - 18, my + 22);
    // pin
    for (let i = 0; i < soPin(); i++) { const y0 = my - ph * (i + 1) - 4; const gp = c.createLinearGradient(cx - 18, 0, cx + 18, 0); gp.addColorStop(0, "#1f1f1f"); gp.addColorStop(0.45, "#6a6a6a"); gp.addColorStop(1, "#1a1a1a");
      c.fillStyle = gp; c.fillRect(cx - 18, y0 + 10, 36, ph - 10); c.fillStyle = "#f08c00"; c.fillRect(cx - 18, y0 + 10, 36, 40); c.fillStyle = "#adb5bd"; c.fillRect(cx - 7, y0, 14, 10);
      c.fillStyle = "#fff"; c.font = "700 16px 'Be Vietnam Pro', Arial"; c.fillText("+", cx, y0 + 36); c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText("1,5 V", cx, y0 + ph * 0.62); }
    veNhanh(sauTruoc[1], false);
    if (on && $("hien").checked) { // mũi tên cong chỉ chiều quay, phía trên khung
      const yq = yTop - 26, rq = rx; c.strokeStyle = c.fillStyle = "#c92a2a"; c.lineWidth = 3;
      c.beginPath(); c.ellipse(cx, yq, rq, 12, 0, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      const a0 = chieu() > 0 ? Math.PI * 0.85 : Math.PI * 0.15, xa = cx + rq * Math.cos(a0), ya = yq + 12 * Math.sin(a0), s2 = chieu() > 0 ? -1 : 1;
      c.beginPath(); c.moveTo(xa + s2 * 10, ya - 1); c.lineTo(xa - s2 * 3, ya - 9); c.lineTo(xa - s2 * 1, ya + 8); c.fill(); c.lineWidth = 1;
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("lực từ làm khung quay", "magnetic force turns the frame"), cx, yq - 8);
    }
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(448, 56, 180, 100, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    ["I = " + (on ? chu(I(), 1) : "0") + " A", "B = " + chu(B(), 2) + " T", "F = BIℓ = " + (on ? chu(F() * 1000, 1) : "0") + " mN", "n = " + chu(Math.abs(w) / (2 * Math.PI), 1) + dv()].forEach(function (d, i) { c.fillText(d, 458, 78 + i * 22, 162); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Động cơ đơn cực", "Homopolar motor"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 196, 176, 180, 40, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1; c.fillStyle = "#17202b"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText("F = B·I·ℓ·sinα", W - 106, 202);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const t0 = Math.max(0, tg - 20);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: t0, xMax: t0 + 20, yMin: -15, yMax: 15, tenX: "t (s)", tenY: "n (" + dv().trim() + ")", soLeX: 0 },
      [{ diem: diem.filter(function (p) { return p[0] >= t0; }), mau: "#e8590c", day: 2.5 }]);
  }
  function capNhat(on) {
    $("b-ra").textContent = chu(B(), 2) + " T"; $("pin-ra").textContent = soPin() + (MP.ngu() === "en" ? (soPin() > 1 ? " cells" : " cell") : " pin");
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Cường độ dòng điện", "Current"), (on ? chu(I(), 1) : "0") + " A") + o(hai("Lực từ lên mỗi nhánh", "Magnetic force on each side"), (on ? chu(F() * 1000, 1) : "0") + " mN") +
      o(hai("Tốc độ quay ổn định", "Steady speed"), chu(on ? Math.abs(M()) / C / (2 * Math.PI) : 0, 1) + dv());
    $("kq").innerHTML = !on ? hai("Khung dây chưa chạm nam châm nên không có dòng điện, khung quay chậm dần rồi dừng. Đánh dấu Nối mạch.", "The wire frame is not touching the magnet, so no current flows; it slows down and stops. Tick Close the circuit.")
      : hai("Dòng điện chạy trong dây đặt trong từ trường của nam châm nên dây chịu lực từ F = BIℓ. Các lực này vuông góc với dây và cùng làm khung quay theo một chiều. Đảo nam châm thì lực từ đổi chiều, khung quay ngược lại.", "Current flows in the wire inside the magnet's field, so the wire feels a magnetic force F = BIℓ. The forces are at right angles to the wire and all turn the frame the same way. Flip the magnet and the force reverses, so the frame spins the other way.");
  }
  MP.khiDoiNgu(function () { veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); veDo(); });
  requestAnimationFrame(lap);
})();
