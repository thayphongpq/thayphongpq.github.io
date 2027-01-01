/* Con lắc quả bowling chạm mũi – thử lòng tin vào định luật bảo toàn cơ năng (Vật lí 10, Bài 25, 26). Tự viết cho Góc Lý - Tin.
   Quả bowling 7 kg treo bằng dây dài 4 m. Người đứng kéo quả cầu sát mũi rồi thả tay (không đẩy). Bỏ qua ma sát thì cơ năng bảo toàn:
   quả cầu quay về đúng độ cao ban đầu, dừng ngay trước mũi. Lực cản không khí làm cơ năng giảm chút ít nên quả cầu dừng cách mũi vài cm.
   Nếu lỡ đẩy thêm vận tốc v0 thì cơ năng lớn hơn: quả cầu lên cao hơn điểm thả và chạm mặt. Góc lệch tính theo phương trình con lắc đơn đầy đủ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, L = 4, M = 7, R = 0.11, PX = 320, PY = -250, KX = 110; // PX, PY: điểm treo (px); KX px/m
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let th, w, t, chay, cham, vet, xMin, gan;
  const goc0 = function () { return +$("goc").value * Math.PI / 180; }, v0 = function () { return +$("v0").value; }, can = function () { return $("can").checked ? 0.006 : 0; };
  function datLai() { th = goc0(); w = 0; t = 0; chay = false; cham = false; vet = []; xMin = 0; gan = null; }
  const xMui = function () { return L * Math.sin(goc0()) + R + 0.005; }; // vị trí mũi theo phương ngang (m, tính từ điểm treo)
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const Wt = function (a) { return M * G * L * (1 - Math.cos(a)); }, Wd = function () { return 0.5 * M * Math.pow(w * L, 2); };
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (chay && !cham) { const n = 40; for (let i = 0; i < n; i++) { const dt = h / n; const w1 = w; w += (-G / L * Math.sin(th) - can() * w * Math.abs(w) * L) * dt; th += w * dt; t += dt; if (t > 0.5 && th > 0 && w1 > 0 && w <= 0) { const k = (xMui() - (L * Math.sin(th) + R)) * 100; gan = gan === null ? k : Math.min(gan, k); } }
      const x = L * Math.sin(th) + R; if (t > 0.5 && w > 0 && x >= xMui()) cham = true; xMin = Math.max(xMin, t > 0.5 ? x : 0);
      vet.push([t, Wt(th), Wd()]); if (vet.length > 3000) vet.shift(); }
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#e9ecef"); g.addColorStop(1, "#ced4da"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#adb5bd"; c.fillRect(0, H - 24, W, 24);
    const bx = PX + L * Math.sin(th) * KX, by = PY + L * Math.cos(th) * KX;
    // dây
    c.strokeStyle = "#495057"; c.lineWidth = 2; c.beginPath(); c.moveTo(PX + (PY < 0 ? Math.tan(th) * -PY : 0), 0); c.lineTo(bx, by); c.stroke(); c.lineWidth = 1;
    // người (nhìn nghiêng), mũi ở xMui
    const mx = PX + xMui() * KX, my = PY + L * Math.cos(goc0()) * KX;
    c.fillStyle = "#f1c8a5"; c.beginPath(); c.moveTo(mx, my); c.lineTo(mx - 12, my - 8); c.lineTo(mx - 14, my + 10); c.fill(); // mũi
    c.beginPath(); c.ellipse(mx + 30, my - 6, 44, 56, 0, 0, 7); c.fill();
    c.fillStyle = "#343a40"; c.beginPath(); c.ellipse(mx + 42, my - 48, 46, 26, 0.2, 0, 7); c.fill();
    c.fillStyle = "#212529"; c.beginPath(); c.arc(mx + 12, my - 14, 3.5, 0, 7); c.fill();
    c.strokeStyle = "#212529"; c.lineWidth = 2; c.beginPath(); if (cham) { c.arc(mx + 14, my + 22, 8, 0, 7); } else { c.moveTo(mx + 6, my + 24); c.quadraticCurveTo(mx + 14, my + 28, mx + 22, my + 24); } c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#4dabf7"; c.fillRect(mx + 0, my + 48, 80, H - 24 - my - 48);
    // quả bowling
    const r = Math.max(14, R * KX), gb = c.createRadialGradient(bx - r * 0.4, by - r * 0.4, 2, bx, by, r); gb.addColorStop(0, "#9775fa"); gb.addColorStop(1, "#3b1f8c");
    c.fillStyle = gb; c.beginPath(); c.arc(bx, by, r, 0, 7); c.fill(); c.fillStyle = "#1c0f4a"; [[-6, -5], [4, -7], [0, 4]].forEach(function (q) { c.beginPath(); c.arc(bx + q[0], by + q[1], 3, 0, 7); c.fill(); });
    // khoảng cách tới mũi
    const kc = (xMui() - (L * Math.sin(th) + R)) * 100;
    if (chay && !cham && t > 0.5 && kc < 60) { c.fillStyle = "#132a4a"; c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; const d = chu(Math.max(0, kc), 1) + " cm"; c.fillText(MP.t("cách mũi " + d, d + " from the nose"), mx - 30, my - 74); }
    if (cham) { c.fillStyle = "#c92a2a"; c.font = "800 26px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("BỐP! Chạm mặt rồi", "BONK! It hit the face"), W / 2 - 40, 84); }
    // thanh năng lượng
    const E0 = Wt(goc0()) + 0.5 * M * v0() * v0(), wt = Wt(th), wd = Wd(), k = 150 / Math.max(E0, 1);
    c.fillStyle = "rgba(255,255,255,.93)"; c.beginPath(); c.roundRect(14, 186, 170, 206, 8); c.fill();
    const song = MP.ngu() === "song";
    [["#1971c2", wt, "thế năng", "potential"], ["#e8590c", wd, "động năng", "kinetic"], ["#2f9e44", wt + wd, "cơ năng", "total"]].forEach(function (q, i) {
      const x = 30 + i * 52, hh = q[1] * k; c.fillStyle = q[0]; c.fillRect(x, 352 - hh, 34, hh); c.fillStyle = "#132a4a"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      c.fillText(MP.ngu() === "en" ? q[3] : q[2], x + 17, 368); if (song) { c.fillStyle = "#1c4f8a"; c.fillText(q[3], x + 17, 381); c.fillStyle = "#132a4a"; }
      c.fillText(chu(q[1], 0) + " J", x + 17, 348 - hh); });
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Con lắc bowling chạm mũi", "Bowling-ball nose test"), wtn = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wtn, 14, wtn, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wtn / 2, 32);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240); const tM = Math.max(10, Math.ceil(t / 5) * 5), E0 = Wt(goc0()) + 0.5 * M * v0() * v0();
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: tM, yMin: 0, yMax: Math.ceil(E0 * 1.15 / 10) * 10 + 10, tenX: "t (s)", tenY: MP.t("năng lượng (J)", "energy (J)") },
      [{ diem: vet.map(function (q) { return [q[0], q[1]]; }), mau: "#1971c2", day: 2 }, { diem: vet.map(function (q) { return [q[0], q[2]]; }), mau: "#e8590c", day: 2 }, { diem: vet.map(function (q) { return [q[0], q[1] + q[2]]; }), mau: "#2f9e44", day: 2.5 }]);
  }
  function capNhat() {
    $("goc-ra").textContent = $("goc").value + "°"; $("v0-ra").textContent = chu(v0(), 1) + " m/s";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    const hThem = v0() * v0() / (2 * G) * 100;
    $("so-lieu").innerHTML = o(hai("Độ cao khi thả (so với thấp nhất)", "Release height above lowest point"), chu(L * (1 - Math.cos(goc0())) * 100, 0) + " cm") + o(hai("Cơ năng ban đầu", "Starting energy"), chu(Wt(goc0()) + 0.5 * M * v0() * v0(), 0) + " J") + o(hai("Lên cao thêm nếu đẩy", "Extra height from a push"), chu(hThem, 1) + " cm") + o(hai("Lần quay về gần mũi nhất", "Closest return to the nose"), cham ? "0 cm" : gan === null ? "—" : chu(Math.max(0, gan), 1) + " cm");
    $("kq").innerHTML = !chay ? hai("Quả bowling được kéo sát mũi. Bấm Thả tay (để vận tốc đẩy bằng 0) và đừng nhúc nhích!", "The bowling ball is pulled up to the nose. Press Let go (with zero push) and don't move!")
      : cham ? hai("Đẩy thêm " + chu(v0(), 1) + " m/s làm cơ năng lớn hơn ban đầu, quả cầu lên cao hơn chỗ thả " + chu(hThem, 1) + " cm nên chạm mặt. Khi thả, tuyệt đối không được đẩy.", "A push of " + chu(v0(), 1) + " m/s adds energy, so the ball rises " + chu(hThem, 1) + " cm above the release point and hits the face. When you let go, never push.")
      : hai("Thế năng chuyển thành động năng rồi ngược lại. Cơ năng không tăng nên quả cầu không thể lên cao hơn chỗ thả: nó dừng trước mũi. Có lực cản thì cơ năng giảm dần, quả cầu dừng càng xa mũi.", "Potential energy turns into kinetic energy and back. The total cannot grow, so the ball can never rise above where it was released: it stops in front of the nose. With air resistance the total slowly drops and the ball stops further away.");
  }
  $("tha").addEventListener("click", function () { datLai(); w = -v0() / L; chay = true; });
  $("lai").addEventListener("click", datLai);
  ["goc", "v0"].forEach(function (id) { $(id).addEventListener("input", function () { if (!chay) datLai(); }); });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  datLai(); requestAnimationFrame(lap);
})();
