/* Nén nhanh không khí trong ống – miếng bông bốc cháy (bật lửa khí nén). Thực hiện công làm tăng nội năng (Vật lí 12, Bài 2). Tự viết cho Góc Lý - Tin.
   Khí lí tưởng hai nguyên tử, γ = 1,4. Khi nén: dT = (γ − 1)·T·(−dV/V); khí còn mất nhiệt ra thành ống theo dT = −(T − T0)·dt/τ, τ = 0,25 s.
   Nén nhanh thì gần như không kịp mất nhiệt (đoạn nhiệt); nén chậm thì nhiệt độ gần như không đổi. Bông tẩm hoá chất bắt cháy ở khoảng 230 °C. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, GA = 1.4, T0 = 300, TAU = 0.25, TCH = 230 + 273, L0 = 0.12;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 220), Lk = L0, T = T0, tg = 0, chay = false, truoc = 0, chay2 = 0, ghi = [], Tmax = T0, daChay = false;
  const tsn = function () { return +$("ts").value; }, tN = function () { return +$("tn").value; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() { Lk = L0; T = T0; tg = 0; chay = false; chay2 = 0; ghi = [[0, 27]]; Tmax = T0; daChay = false; nut(); capNhat(); ve(); veDo(); }
  function nut() { const b = $("chay"); b.querySelector(".vi").textContent = "Ấn pít-tông"; b.querySelector(".en").textContent = "Push the piston"; b.disabled = chay; }
  function buoc(h) {
    const Lcuoi = L0 / tsn(), v = (L0 - Lcuoi) / tN();
    let dL = 0; if (tg < tN()) { dL = -v * h; if (Lk + dL < Lcuoi) dL = Lcuoi - Lk; }
    const dV = dL / Lk;
    T += (GA - 1) * T * (-dV) - (T - T0) * h / TAU;
    Lk += dL; tg += h;
    if (T > Tmax) Tmax = T;
    if (!daChay && T >= TCH) { daChay = true; chay2 = 1.2; }
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    const h = h0 * (tN() < 0.3 ? 0.15 : 1);
    for (let i = 0; i < 50; i++) buoc(h / 50);
    if (chay2 > 0) chay2 = Math.max(0, chay2 - h0);
    ghi.push([tg, T - 273]);
    if (tg > tN() + 1.2) { chay = false; nut(); }
    ve(); capNhat(); veDo();
    if (chay) requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = "rgba(255,255,255,.45)"; c.beginPath(); c.roundRect(30, 60, 160, 70, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.15)"; c.font = "italic 700 19px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 110, 102);
    c.fillStyle = "#3a2a1c"; c.fillRect(0, H - 40, W, 40); c.fillStyle = "#5b4330"; c.fillRect(0, H - 40, W, 6);
    const cx = 300, day = H - 52, K = 2000, top = day - L0 * K - 10;
    // đế
    MP.bong(c, .5); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(cx - 50, day, 100, 12, 4); c.fill(); MP.bong(c, 0);
    // khí bên trong (màu theo nhiệt độ)
    const yP = day - Lk * K, nong = Math.min(1, (T - T0) / 450);
    c.fillStyle = "rgba(" + Math.round(150 + 105 * nong) + "," + Math.round(200 - 90 * nong) + "," + Math.round(240 - 200 * nong) + ",.45)"; c.fillRect(cx - 18, yP, 36, day - yP);
    // miếng bông
    c.fillStyle = daChay ? "#495057" : "#f8f9fa"; c.beginPath(); c.ellipse(cx - 4, day - 8, 12, 7, 0, 0, 7); c.ellipse(cx + 8, day - 9, 9, 6, 0, 0, 7); c.fill();
    if (chay2 > 0) { const a = Math.min(1, chay2); const gf = c.createRadialGradient(cx, day - 20, 2, cx, day - 20, 60); gf.addColorStop(0, "rgba(255,240,180," + a + ")"); gf.addColorStop(.4, "rgba(255,150,40," + 0.8 * a + ")"); gf.addColorStop(1, "rgba(255,80,0,0)");
      c.fillStyle = gf; c.fillRect(cx - 60, day - 80, 120, 80); }
    // ống trong suốt dày
    c.strokeStyle = "rgba(60,110,105,.9)"; c.lineWidth = 3; c.strokeRect(cx - 22, top, 44, day - top); c.lineWidth = 1;
    c.fillStyle = "rgba(220,245,240,.25)"; c.fillRect(cx - 22, top, 44, day - top);
    c.fillStyle = "rgba(255,255,255,.5)"; c.fillRect(cx - 16, top + 6, 4, day - top - 12);
    // vạch chia trên ống
    c.fillStyle = "#132a4a"; c.font = "9px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let k = 0; k <= 12; k += 2) { const y = day - k / 100 * K; c.fillRect(cx + 22, y, 6, 1); c.fillText(k + " cm", cx + 32, y + 3); }
    // pít-tông và tay ấn
    c.fillStyle = "#212529"; c.fillRect(cx - 18, yP - 10, 36, 10); c.fillStyle = "#c92a2a"; c.fillRect(cx - 18, yP - 3, 36, 3);
    MP.kimLoai(c, cx - 4, yP - 120, 8, 110, false);
    MP.bong(c, .5); c.fillStyle = "#343a40"; c.beginPath(); c.roundRect(cx - 28, yP - 134, 56, 16, 6); c.fill(); MP.bong(c, 0);
    if (chay && tg < tN()) { c.fillStyle = "#c92a2a"; c.beginPath(); c.moveTo(cx - 8, yP - 170); c.lineTo(cx + 8, yP - 170); c.lineTo(cx + 8, yP - 152); c.lineTo(cx + 15, yP - 152); c.lineTo(cx, yP - 138); c.lineTo(cx - 15, yP - 152); c.lineTo(cx - 8, yP - 152); c.fill(); }
    // nhiệt kế số
    MP.bong(c, .5); c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(430, 160, 190, 92, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [MP.t("Nhiệt độ khí", "Air temperature") + ": " + chu(T - 273, 0) + " °C", MP.t("Cao nhất", "Highest") + ": " + chu(Tmax - 273, 0) + " °C", MP.t("Cột khí", "Air column") + ": " + chu(Lk * 100, 1) + " cm"].forEach(function (s, i) { c.fillText(s, 440, 184 + i * 24, 172); });
    // thẻ tiêu đề + công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Bật lửa khí nén", "Fire syringe"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 216, 14, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("ΔU = A + Q", W - 116, 38); c.fillText(MP.t("nén nhanh: Q ≈ 0", "fast: Q ≈ 0"), W - 116, 64, 186);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 220);
    const xM = Math.max(1, Math.ceil((tN() + 1.2) * 10) / 10);
    MP.doThi(c, { x: 56, y: 16, w: 560, h: 170 }, { xMin: 0, xMax: xM, yMin: 0, yMax: 600, tenX: "t (s)", tenY: "t (°C)", soLeX: 1 },
      [{ diem: [[0, 230], [xM, 230]], mau: "#e8590c", day: 1.5, net: [6, 4] }, { diem: ghi, mau: "#c92a2a", day: 2.5 }]);
    c.fillStyle = "#e8590c"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(MP.t("Bông bắt cháy ≈ 230 °C", "Cotton ignites ≈ 230 °C"), 610, 186 - 170 * 230 / 600 - 6);
  }
  function capNhat() {
    $("ts-ra").textContent = chu(tsn(), 0) + " : 1"; $("tn-ra").textContent = chu(tN(), 2) + " s";
    const lt = T0 * Math.pow(tsn(), GA - 1) - 273;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Nhiệt độ nếu nén đoạn nhiệt lí tưởng", "Temperature for a perfect adiabatic push"), chu(lt, 0) + " °C") + o(hai("Nhiệt độ cao nhất đạt được", "Highest temperature reached"), chu(Tmax - 273, 0) + " °C");
    let s;
    if (!chay && tg === 0) s = hai("Ống thuỷ tinh dày, đáy có mẩu bông nhỏ. Ấn pít-tông thật nhanh để nén khí.", "A thick glass tube with a small piece of cotton at the bottom. Push the piston in hard and fast.");
    else if (daChay) s = hai("Bông bốc cháy! Công ấn pít-tông biến thành nội năng của khí; nén nhanh nên khí không kịp truyền nhiệt ra ngoài, nhiệt độ vọt lên quá 230 °C.", "The cotton bursts into flame! The work done on the piston becomes internal energy of the air; the push is so fast that hardly any heat escapes, so the temperature shoots past 230 °C.");
    else if (chay) s = hai("Khí bị nén, nội năng tăng, nhiệt độ tăng…", "The air is squeezed, its internal energy rises and it heats up…");
    else s = hai("Bông không cháy. Nén chậm thì nhiệt kịp truyền qua thành ống ra ngoài; tỉ số nén nhỏ thì công nhận được ít.", "The cotton does not light. A slow push gives the heat time to escape through the wall, and a small compression gives too little work.");
    $("kq").innerHTML = s;
  }
  ["ts", "tn"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { datLai(); chay = true; nut(); truoc = performance.now(); requestAnimationFrame(lap); });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 220); ve(); veDo(); });
  datLai();
})();
