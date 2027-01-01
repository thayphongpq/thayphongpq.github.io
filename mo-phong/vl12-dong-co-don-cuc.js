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
    const cx = 250, day = H - 40, kx = 9000; // 1 m = 9000 px theo chiều ngang của khung (phóng to)
    // nam châm (đĩa)
    const mr = 60, mh = 22, my = day - mh;
    c.fillStyle = "#adb5bd"; c.fillRect(cx - mr, my, 2 * mr, mh); c.beginPath(); c.ellipse(cx, my + mh, mr, 10, 0, 0, Math.PI); c.fill();
    c.fillStyle = "#ced4da"; c.beginPath(); c.ellipse(cx, my, mr, 10, 0, 0, 7); c.fill(); c.strokeStyle = "#868e96"; c.stroke();
    c.fillStyle = "#495057"; c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText(chieu() > 0 ? "N" : "S", cx + mr - 14, my + 16);
    // đường sức từ tỏa ra hai bên (thành phần ngang)
    if ($("hien").checked) { c.strokeStyle = "rgba(25,113,194,.6)"; c.lineWidth = 1.5;
      [-1, 1].forEach(function (s) { for (let k = 0; k < 3; k++) { const y0 = my - 6 - k * 14; c.beginPath(); c.moveTo(cx + s * 18, y0); c.quadraticCurveTo(cx + s * (mr + 20 + k * 20), y0 - 20 - k * 10, cx + s * (mr + 50 + k * 25), y0 + 30); c.stroke(); } });
      c.lineWidth = 1; }
    // pin
    const ph = 92 * soPin(), py = my - ph;
    for (let i = 0; i < soPin(); i++) { const y0 = my - 92 * (i + 1); const gp = c.createLinearGradient(cx - 13, 0, cx + 13, 0); gp.addColorStop(0, "#2b2b2b"); gp.addColorStop(0.5, "#5c5c5c"); gp.addColorStop(1, "#1f1f1f");
      c.fillStyle = gp; c.fillRect(cx - 13, y0 + 8, 26, 84); c.fillStyle = "#f08c00"; c.fillRect(cx - 13, y0 + 8, 26, 26); c.fillStyle = "#adb5bd"; c.fillRect(cx - 5, y0, 10, 8);
      c.fillStyle = "#fff"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.fillText("+", cx, y0 + 24); c.fillText("1,5V", cx, y0 + 60); }
    // khung dây đồng hình chữ nhật, quay quanh trục pin: hai nhánh đối xứng
    const rx = RK * kx, yTop = py - 4, yDay = my + 6;
    const cs = Math.cos(goc), sn = Math.sin(goc);
    const nhanh = [1, -1].map(function (s) { return { x: cx + s * rx * cs, sau: s * sn < 0 }; });
    nhanh.sort(function (a, b) { return a.sau ? -1 : 1; });
    nhanh.forEach(function (n) {
      c.strokeStyle = n.sau ? "#a0522d" : "#e8590c"; c.lineWidth = n.sau ? 3 : 4;
      c.beginPath(); c.moveTo(cx, yTop); c.lineTo(n.x, yTop + 10); c.lineTo(n.x, yDay); c.quadraticCurveTo(n.x, yDay + 6, n.x + (n.x > cx ? -6 : 6), yDay + 6); c.stroke();
      if (on && $("hien").checked && !n.sau) { // dòng điện (xanh) và lực từ (đỏ) trên nhánh phía trước
        c.strokeStyle = c.fillStyle = "#2f9e44"; c.lineWidth = 2; const yy = (yTop + yDay) / 2; c.beginPath(); c.moveTo(n.x + 10, yy - 20); c.lineTo(n.x + 10, yy + 20); c.stroke(); c.beginPath(); c.moveTo(n.x + 10, yy + 26); c.lineTo(n.x + 5, yy + 16); c.lineTo(n.x + 15, yy + 16); c.fill();
        c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText("I", n.x + 22, yy);
      }
    });
    c.lineWidth = 1;
    if (on && $("hien").checked) { // mũi tên cong chỉ chiều quay
      const yq = yDay - 50, rq = rx + 22; c.strokeStyle = c.fillStyle = "#c92a2a"; c.lineWidth = 3;
      c.beginPath(); c.ellipse(cx, yq, rq, 14, 0, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
      const a0 = chieu() > 0 ? Math.PI * 0.85 : Math.PI * 0.15, xa = cx + rq * Math.cos(a0), ya = yq + 14 * Math.sin(a0), s2 = chieu() > 0 ? -1 : 1;
      c.beginPath(); c.moveTo(xa + s2 * 8, ya - 2); c.lineTo(xa - s2 * 4, ya - 9); c.lineTo(xa - s2 * 2, ya + 7); c.fill(); c.lineWidth = 1;
      c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("lực từ làm khung quay", "magnetic force turns the frame"), cx, yq + 34);
    }
    // bảng số liệu
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(448, 56, 180, 100, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    ["I = " + (on ? chu(I(), 1) : "0") + " A", "B = " + chu(B(), 2) + " T", "F = BIℓ = " + (on ? chu(F() * 1000, 1) : "0") + " mN", MP.t("Tốc độ", "Speed") + ": " + chu(Math.abs(w) / (2 * Math.PI), 1) + MP.t(" vòng/s", " rev/s")].forEach(function (d, i) { c.fillText(d, 458, 78 + i * 22, 162); });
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
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: t0, xMax: t0 + 20, yMin: -15, yMax: 15, tenX: "t (s)", tenY: MP.t("vòng/s", "rev/s"), soLeX: 0 },
      [{ diem: diem.filter(function (p) { return p[0] >= t0; }), mau: "#e8590c", day: 2.5 }]);
  }
  function capNhat(on) {
    $("b-ra").textContent = chu(B(), 2) + " T"; $("pin-ra").textContent = soPin() + MP.t(" pin", soPin() > 1 ? " cells" : " cell");
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Cường độ dòng điện", "Current"), (on ? chu(I(), 1) : "0") + " A") + o(hai("Lực từ lên mỗi nhánh", "Magnetic force on each side"), (on ? chu(F() * 1000, 1) : "0") + " mN") +
      o(hai("Tốc độ quay ổn định", "Steady speed"), chu(on ? Math.abs(M()) / C / (2 * Math.PI) : 0, 1) + MP.t(" vòng/s", " rev/s"));
    $("kq").innerHTML = !on ? hai("Khung dây chưa chạm nam châm nên không có dòng điện, khung quay chậm dần rồi dừng. Đánh dấu Nối mạch.", "The wire frame is not touching the magnet, so no current flows; it slows down and stops. Tick Close the circuit.")
      : hai("Dòng điện chạy trong dây đặt trong từ trường của nam châm nên dây chịu lực từ F = BIℓ. Các lực này vuông góc với dây và cùng làm khung quay theo một chiều. Đảo nam châm thì lực từ đổi chiều, khung quay ngược lại.", "Current flows in the wire inside the magnet's field, so the wire feels a magnetic force F = BIℓ. The forces are at right angles to the wire and all turn the frame the same way. Flip the magnet and the force reverses, so the frame spins the other way.");
  }
  MP.khiDoiNgu(function () { veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); veDo(); });
  requestAnimationFrame(lap);
})();
