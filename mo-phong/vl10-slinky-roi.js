/* Lò xo Slinky rơi – đầu dưới đứng yên giữa không trung (Vật lí 10, Bài 15: định luật II Newton; Bài 33: định luật Hooke). Tự viết cho Góc Lý - Tin.
   Lò xo nhẹ mềm, khối lượng 0,25 kg, chia thành 40 đoạn lò xo nhỏ. Treo đầu trên thì lò xo giãn dài khoảng 1 m dưới trọng lượng của chính nó.
   Thả tay: đầu trên rơi nhanh hơn g vì lực đàn hồi kéo xuống; đầu dưới vẫn chịu lực đàn hồi cân bằng trọng lực nên đứng yên
   cho tới khi "tin" đầu trên đã thả truyền xuống tới (các vòng xếp chồng lên). Khối tâm của cả lò xo luôn rơi với gia tốc g. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, N = 40, M = 0.25, G = 9.8, K = 1.32, L0 = 0.07, Y0 = 46, KX = 300;
  const mn = M / (N + 1), ks = K * N, l0 = L0 / N, kc = ks * 150;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let y = [], v = [], t = 0, tha = false, xong = false, tChop = null, vet = [], lien = false;
  function treo() { // cân bằng khi treo: đoạn j (từ trên) chịu lực căng bằng trọng lượng các nút phía dưới
    y = [0]; v = [0];
    for (let j = 0; j < N; j++) { const T = (N - j) * mn * G; y.push(y[j] + l0 + T / ks); v.push(0); }
    t = 0; tha = false; xong = false; tChop = null; vet = []; lien = false;
  }
  function buoc(dt) {
    if (lien) { for (let i = 0; i <= N; i++) { v[i] += G * dt; y[i] += v[i] * dt; } return; } // đã chập: rơi như một vật
    const a = y.map(function () { return G; });
    for (let j = 0; j < N; j++) { const d = y[j + 1] - y[j]; let F = 0;
      if (d > l0) F = ks * (d - l0); else F = -kc * (l0 - d) + 2 * Math.sqrt(kc * mn) * (v[j + 1] - v[j]) * 0.6;
      a[j] += F / mn; a[j + 1] -= F / mn; }
    if (!tha) { a[0] = 0; v[0] = 0; }
    for (let i = 0; i <= N; i++) { v[i] += a[i] * dt; y[i] += v[i] * dt; }
  }
  const khoiTam = function () { return y.reduce(function (s, q) { return s + q; }, 0) / (N + 1); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(tt) {
    const h = Math.min(0.04, (tt - truoc) / 1000); truoc = tt;
    if (tha && !xong) { const cham = +$("cham").value, dtT = h / cham, n = Math.ceil(dtT / 2e-5);
      for (let i = 0; i < n; i++) { buoc(dtT / n); if (!lien && y[N] - y[0] < L0 * 1.25) { lien = true; const vk = v.reduce(function (a, b) { return a + b; }, 0) / (N + 1); v = v.map(function () { return vk; }); } } t += dtT;
      if (tChop === null && y[N] - vet0 > 0.002) tChop = t;
      vet.push([t * 1000, y[0], y[N], khoiTam()]);
      if (y[0] > 1.6) xong = true; }
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#f3f0ea"); g.addColorStop(1, "#d9d2c4"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // thước độ cao
    c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.strokeStyle = "rgba(91,104,119,.35)";
    for (let m = 0; m <= 1.2; m += 0.1) { const yy = Y0 + m * KX; c.beginPath(); c.moveTo(52, yy); c.lineTo(W - 20, yy); c.stroke(); c.fillText(chu(m * 100, 0) + " cm", 48, yy + 4); }
    // vạch ban đầu của đầu dưới
    const yDuoi0 = Y0 + vet0 * KX; c.strokeStyle = "#e8590c"; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(200, yDuoi0); c.lineTo(440, yDuoi0); c.stroke(); c.setLineDash([]);
    // lò xo: mỗi nút một vòng (hình elip), tô cầu vồng
    const cx = 320;
    for (let i = N; i >= 0; i--) { const yy = Y0 + y[i] * KX; if (yy > H + 40) continue;
      c.strokeStyle = "hsl(" + (i / N * 300) + ",75%,48%)"; c.lineWidth = 3; c.beginPath(); c.ellipse(cx, yy, 46, 9, 0, 0, 7); c.stroke(); }
    c.lineWidth = 1;
    // tay
    if (!tha) { c.fillStyle = "#e0b58a"; c.beginPath(); c.roundRect(cx - 26, Y0 - 34, 52, 30, 12); c.fill(); c.fillStyle = "#c9955f"; c.fillRect(cx - 22, Y0 - 10, 44, 8); }
    else { c.fillStyle = "#e0b58a"; c.beginPath(); c.roundRect(cx - 80, Y0 - 44, 52, 30, 12); c.fill(); }
    // khối tâm
    const yk = Y0 + khoiTam() * KX; c.fillStyle = "#212529"; c.beginPath(); c.arc(cx + 70, yk, 6, 0, 7); c.fill(); c.strokeStyle = "#212529"; c.beginPath(); c.moveTo(cx + 50, yk); c.lineTo(cx + 64, yk); c.stroke();
    c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("khối tâm", "centre of mass"), cx + 80, yk + 4);
    // đồng hồ
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(W - 200, 56, 184, 84, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("t = " + chu(t * 1000, 0) + " ms", W - 188, 80);
    c.fillText(MP.t("Đầu dưới đi", "Bottom moved") + ": " + chu((y[N] - vet0) * 100, 1) + " cm", W - 188, 104, 164);
    c.fillText(MP.t("Đầu dưới rơi lúc", "Bottom starts at") + ": " + (tChop === null ? "—" : chu(tChop * 1000, 0) + " ms"), W - 188, 128, 164);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Lò xo Slinky rơi", "Falling Slinky"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
    const cham = +$("cham").value; if (tha && !xong && cham > 1) { c.fillStyle = "#c92a2a"; c.font = "700 15px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Quay chậm ×" + cham, "Slow motion ×" + cham), 70, H - 14); }
  }
  let vet0 = 0;
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const tM = 500;
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 0, xMax: tM, yMin: -1.6, yMax: 0.1, tenX: "t (ms)", tenY: MP.t("vị trí (m), gốc ở tay", "position (m), zero at the hand"), soLeY: 1 },
      [{ diem: vet.map(function (q) { return [q[0], -q[1]]; }), mau: "#7048e8", day: 2.5 }, { diem: vet.map(function (q) { return [q[0], -q[2]]; }), mau: "#e8590c", day: 2.5 }, { diem: vet.map(function (q) { return [q[0], -q[3]]; }), mau: "#212529", day: 2, net: [5, 4] }]);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    [["#7048e8", MP.t("đầu trên", "top")], ["#e8590c", MP.t("đầu dưới", "bottom")], ["#212529", MP.t("khối tâm", "centre of mass")]].forEach(function (d, i) { c.fillStyle = d[0]; c.fillRect(470, 150 + i * 16, 14, 3); c.fillText(d[1], 490, 155 + i * 16); });
  }
  function capNhat() {
    $("cham-ra").textContent = "×" + $("cham").value;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Chiều dài khi treo", "Hanging length"), chu(vet0 * 100, 0) + " cm") + o(hai("Thời gian đầu dưới đứng yên", "Time the bottom stays still"), tChop === null ? "—" : chu(tChop * 1000, 0) + " ms") + o(hai("Gia tốc khối tâm", "Centre-of-mass acceleration"), "g = 9,8 m/s²".replace("9,8", chu(9.8, 1)));
    $("kq").innerHTML = !tha ? hai("Lò xo treo đứng yên: mỗi đoạn lò xo chịu lực căng bằng trọng lượng phần phía dưới nó. Bấm Thả tay.", "The Slinky hangs still: each part carries the weight of everything below it. Press Let go.")
      : tChop === null ? hai("Đầu trên rơi rất nhanh (lực đàn hồi kéo thêm xuống). Đầu dưới vẫn đứng yên vì lực đàn hồi phía trên nó chưa đổi, vẫn cân bằng trọng lực.", "The top falls very fast (the spring pulls it down as well). The bottom stays put because the spring force above it has not changed yet and still balances its weight.")
      : hai("Sau khoảng " + chu(tChop * 1000, 0) + " ms các vòng chập lại rồi cả lò xo rơi cùng nhau. Đường khối tâm trên đồ thị là một parabol: khối tâm rơi tự do với gia tốc g.", "After about " + chu(tChop * 1000, 0) + " ms the coils meet and the whole Slinky falls together. The centre-of-mass curve is a parabola: it falls freely with acceleration g.");
  }
  $("tha").addEventListener("click", function () { if (!tha) tha = true; });
  $("lai").addEventListener("click", function () { treo(); vet0 = y[N]; });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  treo(); vet0 = y[N];
  requestAnimationFrame(lap);
})();
