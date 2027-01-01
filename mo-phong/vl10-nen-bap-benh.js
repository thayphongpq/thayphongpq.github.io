/* Cây nến bập bênh đốt hai đầu – moment lực và cân bằng (Vật lí 10, Bài 21). Tự viết cho Góc Lý - Tin.
   Cây nến 20 cm (40 g) xuyên kim ngang, gác lên hai cốc; trọng tâm thấp hơn kim 2 mm nên có moment hồi phục nhỏ.
   Đầu nào thấp hơn thì ngọn lửa liếm vào sáp nhiều hơn, sáp chảy nhỏ giọt nhanh hơn: đầu đó nhẹ đi, moment đảo chiều.
   I·θ'' = g·a·(mT − mP)·cosθ − κ·θ − c·θ'; tốc độ mất sáp mỗi đầu = r·(1 + k·độ hạ thấp). Vòng phản hồi này làm dao động lớn dần. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 380, G = 9.8, A = 0.1, M0 = 0.04, D = 0.002, C = 5e-6, K = 3, KX = 1500, CX = 320, CY = 150;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), truoc = performance.now();
  let th, w, mT, mP, t, chay, giot, nho, vet;
  const r = function () { return +$("toc").value * 1e-5; }, haiDau = function () { return $("hai").checked; }, nhanh = function () { return $("nhanh").checked ? 4 : 1; };
  function datLai() { th = +$("lech").value * Math.PI / 180; w = 0; mT = mP = M0 / 2; t = 0; chay = false; giot = []; nho = [0, 0]; vet = []; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const I = function () { return (mT + mP) * A * A / 3; };
  function lap(ts) {
    let h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (chay) { h *= nhanh(); const n = 40;
      for (let i = 0; i < n; i++) { const dt = h / n;
        const kap = (mT + mP) * G * D, tq = G * A * (mT - mP) * Math.cos(th) - kap * Math.sin(th) - C * w;
        w += tq / I() * dt; th += w * dt;
        if (Math.abs(th) > 0.55) { th = Math.sign(th) * 0.55; w = -0.3 * w; }
        const haT = Math.max(0, Math.sin(th)), haP = Math.max(0, -Math.sin(th));
        const dT = r() * (1 + K * haT) * dt, dP = haiDau() ? r() * (1 + K * haP) * dt : 0;
        if (mT > 0.002) { mT -= dT; nho[0] += dT; } if (mP > 0.002 && haiDau()) { mP -= dP; nho[1] += dP; }
        t += dt; }
      [0, 1].forEach(function (i) { if (nho[i] > 4e-5) { nho[i] = 0; const p = dau(i ? 1 : -1); giot.push({ x: p[0], y: p[1], v: 0 }); } });
      giot.forEach(function (g) { g.v += 900 * h / nhanh(); g.y += g.v * h / nhanh(); }); giot = giot.filter(function (g) { return g.y < H - 40; });
      vet.push([t, th * 180 / Math.PI]); if (vet.length > 4000) vet.shift(); }
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  // đầu nến: s = -1 đầu trái, +1 đầu phải; chiều dài còn lại theo khối lượng
  function dai(s) { return A * ((s < 0 ? mT : mP) / (M0 / 2)); }
  function dau(s) { const L = dai(s) * KX; return [CX + s * L * Math.cos(th), CY - s * L * Math.sin(th)]; }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1b1f2a"); g.addColorStop(1, "#343a4a"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "#6b4f3a"; c.fillRect(0, H - 40, W, 40);
    // hai cốc
    [CX - 60, CX + 60].forEach(function (x) { c.fillStyle = "rgba(200,225,255,.22)"; c.strokeStyle = "rgba(220,235,255,.7)"; c.beginPath(); c.moveTo(x - 26, CY + 6); c.lineTo(x + 26, CY + 6); c.lineTo(x + 20, H - 40); c.lineTo(x - 20, H - 40); c.closePath(); c.fill(); c.stroke(); });
    // kim
    c.strokeStyle = "#ced4da"; c.lineWidth = 2; c.beginPath(); c.moveTo(CX - 90, CY + 4); c.lineTo(CX + 90, CY + 4); c.stroke(); c.lineWidth = 1;
    // nến: quay quanh (CX, CY); góc dương: đầu trái hạ xuống
    c.save(); c.translate(CX, CY); c.rotate(-th);
    const lT = dai(-1) * KX, lP = dai(1) * KX, day = 16;
    const gn = c.createLinearGradient(0, -day / 2, 0, day / 2); gn.addColorStop(0, "#fff8e1"); gn.addColorStop(1, "#e9d8a6");
    c.fillStyle = gn; c.fillRect(-lT, -day / 2, lT + lP, day);
    c.fillStyle = "#212529"; c.fillRect(-lT - 4, -1, 4, 2); if (haiDau()) c.fillRect(lP, -1, 4, 2);
    c.restore();
    // ngọn lửa luôn hướng lên
    function lua(x, y, to) { const gl = c.createRadialGradient(x, y - 10, 1, x, y - 8, 16 * to); gl.addColorStop(0, "#fff3bf"); gl.addColorStop(0.5, "#ffa94d"); gl.addColorStop(1, "rgba(255,120,0,0)");
      c.fillStyle = gl; c.beginPath(); c.ellipse(x, y - 10 * to, 6 * to, 14 * to, 0, 0, 7); c.fill(); }
    const pT = [CX - (lT + 4) * Math.cos(th), CY + (lT + 4) * Math.sin(th)], pP = [CX + (lP + 4) * Math.cos(th), CY - (lP + 4) * Math.sin(th)];
    const nh = 1 + 0.08 * Math.sin(performance.now() / 70);
    if (mT > 0.002) lua(pT[0], pT[1], nh * (1 + Math.max(0, Math.sin(th)))); if (haiDau() && mP > 0.002) lua(pP[0], pP[1], nh * (1 + Math.max(0, -Math.sin(th))));
    c.fillStyle = "#fff8e1"; giot.forEach(function (d) { c.beginPath(); c.arc(d.x, d.y, 2.5, 0, 7); c.fill(); });
    // mũi tên moment
    const mTq = G * A * mT * Math.cos(th) * 1000, mPq = G * A * mP * Math.cos(th) * 1000;
    c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillStyle = "#ffd8a8";
    c.fillText(MP.t("M trái ≈ " + chu(mTq, 1) + " mN·m", "M left ≈ " + chu(mTq, 1) + " mN·m"), CX - 190, 40);
    c.fillText(MP.t("M phải ≈ " + chu(mPq, 1) + " mN·m", "M right ≈ " + chu(mPq, 1) + " mN·m"), CX + 190, 40);
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Nến bập bênh", "Candle seesaw"), wtn = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W / 2 - wtn / 2, 8, wtn, 24, 12); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W / 2, 25);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 220); const tM = Math.max(20, Math.ceil(t / 10) * 10);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 160 }, { xMin: 0, xMax: tM, yMin: -35, yMax: 35, tenX: "t (s)", tenY: MP.t("góc nghiêng (°)", "tilt (°)") }, [{ diem: vet, mau: "#e8590c", day: 2 }]);
  }
  function capNhat() {
    $("lech-ra").textContent = $("lech").value + "°"; $("toc-ra").textContent = chu(+$("toc").value / 100, 2) + " g/s";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Góc nghiêng", "Tilt"), chu(th * 180 / Math.PI, 1) + "°") + o(hai("Sáp đầu trái / phải", "Wax left / right"), chu(mT * 1000, 1) + " / " + chu(mP * 1000, 1) + " g") + o(hai("Thời gian", "Time"), chu(t, 0) + " s");
    $("kq").innerHTML = !chay ? hai("Bấm Châm lửa. Thử đốt một đầu trước, rồi đốt cả hai đầu.", "Press Light. Try burning one end first, then both ends.")
      : !haiDau() ? hai("Chỉ một đầu cháy nên đầu đó nhẹ dần: moment bên kia lớn hơn, nến nghiêng hẳn về phía đầu không cháy và nằm yên.", "Only one end burns, so it gets lighter: the other side's moment wins and the candle tips over to the unlit end and stays there.")
      : hai("Đầu thấp bị lửa liếm nên chảy sáp nhanh hơn và nhẹ đi, moment của nó giảm, nến bật lên rồi đầu kia hạ xuống. Vòng lặp này làm nến bập bênh mạnh dần.", "The lower end melts faster and gets lighter, so its moment shrinks and it swings up while the other end goes down. This loop makes the seesaw swing harder and harder.");
  }
  $("chay").addEventListener("click", function () { datLai(); chay = true; });
  $("lai").addEventListener("click", datLai);
  ["lech", "toc", "hai"].forEach(function (id) { $(id).addEventListener("input", function () { if (!chay) datLai(); }); });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); });
  datLai(); requestAnimationFrame(lap);
})();
