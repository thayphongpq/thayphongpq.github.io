/* Thanh có bản lề giữ được nhờ cây búa treo – cân bằng của vật rắn có trục quay cố định (Vật lí 10, Bài 21). Tự viết cho Góc Lý - Tin.
   Thanh nhôm dài 30 cm (150 g) nối với giá bằng bản lề (trục quay). Búa 700 g luồn cán qua vòng dây buộc trên thanh,
   đầu cán tì vào mặt dưới thanh, đầu búa nằm phía dưới, gần trục. Thanh và búa thành một vật rắn quay quanh bản lề.
   Quy tắc moment: ΣM_thuận = ΣM_nghịch. Hệ đứng yên khi trọng tâm chung nằm đúng dưới trục quay: tanφ = U/V,
   với U, V là toạ độ trọng tâm chung dọc thanh và vuông góc thanh. Không có búa thì thanh rơi thõng xuống. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 400, G = 9.8, L = 0.30, MA = 0.15, LB = 0.33, DT = 0.015, DAY = 0.03, KX = 700, HX = 400, HY = 150;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), truoc = performance.now();
  let phi = 0, w = 0, tha = false;
  const s = function () { return +$("vong").value / 100; }, mh = function () { return +$("bua").value / 1000; }, coBua = function () { return $("cobua").checked; };
  const rb = function () { return +$("tam").value / 100; }; // trọng tâm búa tính từ đầu cán, theo phần chiều dài
  function chu(x, n) { const t = MP.so(x, n); return MP.ngu() === "en" ? t.replace(/,/g, ".") : t; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  // toạ độ trong hệ thanh: u dọc thanh (từ trục ra đầu thanh), v vuông góc hướng xuống
  function hinh() {
    const c = Math.min(L - 0.005, s() + 0.06), P = [c, DT], Q = [s(), DT + DAY];
    const dx = Q[0] - P[0], dy = Q[1] - P[1], n = Math.hypot(dx, dy), d = [dx / n, dy / n];
    const gB = [P[0] + d[0] * LB * rb(), P[1] + d[1] * LB * rb()], cuoi = [P[0] + d[0] * LB, P[1] + d[1] * LB];
    const m = MA + (coBua() ? mh() : 0);
    const U = (MA * L / 2 + (coBua() ? mh() * gB[0] : 0)) / m, V = (coBua() ? mh() * gB[1] : 0) / m;
    return { P: P, Q: Q, d: d, gB: gB, cuoi: cuoi, U: U, V: V, m: m };
  }
  function the(p, f) { const e = [-Math.cos(f), Math.sin(f)], nn = [Math.sin(f), Math.cos(f)]; return [HX + (p[0] * e[0] + p[1] * nn[0]) * KX, HY + (p[0] * e[1] + p[1] * nn[1]) * KX]; }
  function xThe(p, f) { return -p[0] * Math.cos(f) + p[1] * Math.sin(f); } // hoành độ thật so với trục (m), dương: bên phải trục
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (tha) { const g = hinh(), I = MA * L * L / 3 + (coBua() ? mh() * (g.gB[0] * g.gB[0] + g.gB[1] * g.gB[1]) : 0);
      for (let i = 0; i < 30; i++) { const dt = h / 30, X = xThe([g.U, g.V], phi); w += (-g.m * G * X / I - 2.5 * w) * dt; phi += w * dt; }
      if (phi > Math.PI / 2) { phi = Math.PI / 2; w = 0; } if (phi < -Math.PI / 3) { phi = -Math.PI / 3; w = 0; } }
    ve(); capNhat(); requestAnimationFrame(lap);
  }
  function muiTen(c, x, y, dai, mau, nhan) { c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 2.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + dai); c.stroke();
    c.beginPath(); c.moveTo(x, y + dai + 8); c.lineTo(x - 5, y + dai - 2); c.lineTo(x + 5, y + dai - 2); c.fill(); c.lineWidth = 1;
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(nhan, x, y + dai + 22); }
  function ve() {
    const c = ctx, g = hinh();
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#1f3b34"); gr.addColorStop(1, "#16302a"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    // giá cố định
    c.fillStyle = "#adb5bd"; c.fillRect(HX + 18, HY - 11, 230, 22); c.fillStyle = "#868e96"; c.fillRect(W - 40, HY - 30, 12, H - HY + 30);
    c.fillStyle = "#343a40"; c.fillRect(HX + 6, HY - 14, 22, 28);
    // thanh quay
    const A = the([0, 0], phi), B = the([L, 0], phi);
    c.save(); c.translate(A[0], A[1]); c.rotate(Math.atan2(B[1] - A[1], B[0] - A[0])); c.fillStyle = "#ced4da"; c.fillRect(8, -10, L * KX - 8, 20); c.strokeStyle = "#868e96"; c.strokeRect(8, -10, L * KX - 8, 20);
    c.fillStyle = "#343a40"; c.fillRect(6, -14, 22, 28); c.restore();
    c.fillStyle = "#fcc419"; c.beginPath(); c.arc(A[0], A[1], 5, 0, 7); c.fill();
    if (coBua()) {
      const P = the(g.P, phi), Q = the(g.Q, phi), Qt = the([g.Q[0], 0], phi), E = the(g.cuoi, phi);
      c.strokeStyle = "#f8f9fa"; c.lineWidth = 2; c.beginPath(); c.moveTo(Qt[0], Qt[1]); c.lineTo(Q[0], Q[1]); c.stroke();
      // cán búa
      c.lineCap = "round"; c.strokeStyle = "#212529"; c.lineWidth = 11; c.beginPath(); c.moveTo(P[0], P[1]); c.lineTo(E[0], E[1]); c.stroke();
      const M1 = [P[0] + (E[0] - P[0]) * 0.55, P[1] + (E[1] - P[1]) * 0.55]; c.strokeStyle = "#1c7ed6"; c.beginPath(); c.moveTo(M1[0], M1[1]); c.lineTo(E[0], E[1]); c.stroke();
      c.strokeStyle = "#e03131"; c.lineWidth = 11; c.beginPath(); c.moveTo(P[0], P[1]); c.lineTo(P[0] + (E[0] - P[0]) * 0.04, P[1] + (E[1] - P[1]) * 0.04); c.stroke(); c.lineCap = "butt";
      // đầu búa vuông góc cán
      const ang = Math.atan2(E[1] - P[1], E[0] - P[0]); c.save(); c.translate(E[0], E[1]); c.rotate(ang); c.fillStyle = "#8d6e63"; c.fillRect(-10, -34, 20, 52); c.fillStyle = "#6d4c41"; c.beginPath(); c.moveTo(-10, -34); c.quadraticCurveTo(-4, -50, 14, -52); c.lineTo(10, -34); c.fill(); c.restore();
      c.lineWidth = 1;
    }
    // trọng lực, cánh tay đòn
    const GA = the([L / 2, 0], phi), GBw = the(g.gB, phi), k = 90;
    c.setLineDash([4, 4]); c.strokeStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.moveTo(A[0], 20); c.lineTo(A[0], H - 10); c.stroke();
    c.beginPath(); c.moveTo(GA[0], GA[1] + 60); c.lineTo(A[0], GA[1] + 60); if (coBua()) { c.moveTo(GBw[0], GBw[1] + 40); c.lineTo(A[0], GBw[1] + 40); } c.stroke(); c.setLineDash([]);
    muiTen(c, GA[0], GA[1], MA * k + 10, "#ffa94d", "P₁");
    if (coBua()) muiTen(c, GBw[0], GBw[1], mh() * k, "#74c0fc", "P₂");
    c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#ffa94d"; c.textAlign = "center"; c.fillText("d₁", (GA[0] + A[0]) / 2, GA[1] + 54);
    if (coBua()) { c.fillStyle = "#74c0fc"; c.fillText("d₂", (GBw[0] + A[0]) / 2, GBw[1] + 34); }
    const Gc = the([g.U, g.V], phi); c.fillStyle = "#ff6b6b"; c.beginPath(); c.arc(Gc[0], Gc[1], 6, 0, 7); c.fill(); c.fillStyle = "#ffc9c9"; c.textAlign = "left"; c.fillText(MP.t("trọng tâm chung", "common centre of mass"), Gc[0] + 9, Gc[1] + 4);
    if (!tha) { c.fillStyle = "#f1c8a5"; c.beginPath(); c.ellipse(B[0] - 6, B[1] - 16, 16, 10, 0, 0, 7); c.fill(); c.fillStyle = "#dee2e6"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("tay giữ", "hand holding"), B[0], B[1] - 32); }
    c.font = "700 14px 'Be Vietnam Pro', Arial"; const ten = MP.t("Thanh bản lề và cây búa", "Hinged bar and hammer"), wtn = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, wtn, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.textAlign = "center"; c.fillText(ten, 16 + wtn / 2, 32);
  }
  function capNhat() {
    $("vong-ra").textContent = $("vong").value + " cm"; $("bua-ra").textContent = $("bua").value + " g"; $("tam-ra").textContent = $("tam").value + " %";
    const g = hinh(), d1 = Math.abs(xThe([L / 2, 0], phi)), x2 = xThe(g.gB, phi), M1 = MA * G * d1, M2 = coBua() ? mh() * G * Math.abs(x2) : 0;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const phiCB = coBua() ? Math.atan2(g.U, g.V) * 180 / Math.PI : 90;
    $("so-lieu").innerHTML = o(hai("Góc nghiêng của thanh", "Bar tilt"), chu(phi * 180 / Math.PI, 1) + "°") + o(hai("Moment trọng lực thanh P₁·d₁", "Bar weight moment P₁·d₁"), chu(M1 * 100, 1) + " N·cm") + o(hai("Moment trọng lực búa P₂·d₂", "Hammer weight moment P₂·d₂"), chu(M2 * 100, 1) + " N·cm" + (coBua() && x2 < 0 ? MP.t(" (cùng chiều)", " (same way)") : "")) + o(hai("Góc cân bằng dự đoán", "Predicted balance tilt"), chu(phiCB, 1) + "°");
    $("kq").innerHTML = !tha ? hai("Tay đang giữ đầu thanh nằm ngang. Bấm Thả tay xem thanh có đứng được không.", "A hand holds the bar level. Press Let go to see whether it stays up.")
      : !coBua() ? hai("Không có búa: chỉ có moment của trọng lực thanh nên thanh quay quanh bản lề và rơi thõng xuống.", "No hammer: only the bar's weight has a moment, so the bar swings down on the hinge.")
      : Math.abs(w) > 0.02 ? hai("Thanh đang quay vì hai moment chưa cân nhau.", "The bar is turning because the two moments are not yet equal.")
      : hai("Đứng yên: moment của trọng lực búa cân bằng moment của trọng lực thanh, trọng tâm chung nằm đúng dưới bản lề. Dời vòng dây gần bản lề hơn thì thanh nằm ngang hơn.", "At rest: the hammer's weight moment balances the bar's, and the common centre of mass sits right below the hinge. Move the loop closer to the hinge and the bar sits more level.");
  }
  $("tha").addEventListener("click", function () { phi = 0; w = 0; tha = true; });
  $("lai").addEventListener("click", function () { phi = 0; w = 0; tha = false; });
  ["vong", "bua", "tam", "cobua"].forEach(function (id) { $(id).addEventListener("input", function () { if (!tha) { phi = 0; } }); });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); });
  requestAnimationFrame(lap);
})();
