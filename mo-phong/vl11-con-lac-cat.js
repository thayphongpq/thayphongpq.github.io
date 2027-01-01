/* Con lắc cát vẽ đồ thị dao động trên băng giấy (Vật lí 11, Bài 1–2: dao động điều hoà, các đại lượng đặc trưng). Tự viết cho Góc Lý - Tin.
   Một phễu cát treo bằng dây dài ℓ dao động nhỏ sang trái, sang phải: x = A·cos(ωt)·e^(−γt), ω = √(g/ℓ). Dưới phễu là băng giấy kéo đều với tốc độ v.
   Cát rơi xuống vẽ lại đồ thị x theo t: khoảng cách giữa hai đỉnh liên tiếp trên giấy bằng v·T. Nhìn từ trên xuống. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, G = 9.8, CM = 8, X0 = 320, YP = 110;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now(), t = 0, chay = false, giay = 0, vet = [], hat = [];
  const l = function () { return +$("l").value; }, v = function () { return +$("v").value; }, A = function () { return +$("a").value; }, tat = function () { return $("tat").checked ? 0.08 : 0; };
  const T = function () { return 2 * Math.PI * Math.sqrt(l() / G); };
  const x = function (tt) { return A() * Math.cos(2 * Math.PI / T() * tt) * Math.exp(-tat() * tt); };
  function chu(q, n) { const s = MP.so(q, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    if (chay) { const n = 6; for (let i = 0; i < n; i++) { t += h / n; giay += v() * h / n; vet.push([giay, x(t)]); }
      for (let i = 0; i < 3; i++) hat.push({ x: x(t) + (Math.random() - 0.5) * 0.3, y: 0, v: 0 });
      if (vet.length > 6000) vet.splice(0, vet.length - 6000); }
    hat.forEach(function (p) { p.v += 400 * h; p.y += p.v * h; }); hat = hat.filter(function (p) { return p.y < 30; });
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    c.fillStyle = "#6b5846"; c.fillRect(0, 0, W, H);
    // băng giấy
    const gx0 = X0 - 20 * CM, gx1 = X0 + 20 * CM; c.fillStyle = "#fffdf6"; c.fillRect(gx0, 0, gx1 - gx0, H);
    c.strokeStyle = "rgba(73,80,87,.15)"; for (let k = -20; k <= 20; k += 5) { c.beginPath(); c.moveTo(X0 + k * CM, 0); c.lineTo(X0 + k * CM, H); c.stroke(); }
    const lech = (giay * CM) % (5 * CM); for (let yy = YP + lech; yy < H; yy += 5 * CM) { c.beginPath(); c.moveTo(gx0, yy); c.lineTo(gx1, yy); c.stroke(); }
    // vệt cát (toạ độ giấy: điểm rơi lúc giấy ở vị trí s, hiện ở y = YP + (giay − s)·CM)
    c.strokeStyle = "#c19a5b"; c.lineWidth = 3.2; c.lineCap = "round"; c.beginPath(); let dau = true;
    for (let i = 0; i < vet.length; i++) { const yy = YP + (giay - vet[i][0]) * CM; if (yy > H + 5) continue; const xx = X0 + vet[i][1] * CM; if (dau) { c.moveTo(xx, yy); dau = false; } else c.lineTo(xx, yy); }
    c.stroke(); c.lineWidth = 1;
    // thước ngang
    c.fillStyle = "#343a40"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; for (let k = -20; k <= 20; k += 5) c.fillText(String(k), X0 + k * CM, H - 6);
    // phễu (nhìn từ trên) và dây
    const xb = X0 + (chay ? x(t) : A()) * CM;
    c.strokeStyle = "rgba(33,37,41,.35)"; c.beginPath(); c.moveTo(X0, 0); c.lineTo(xb, YP); c.stroke();
    c.fillStyle = "#adb5bd"; c.beginPath(); c.arc(xb, YP, 16, 0, 7); c.fill(); c.fillStyle = "#495057"; c.beginPath(); c.arc(xb, YP, 5, 0, 7); c.fill();
    c.fillStyle = "#c19a5b"; hat.forEach(function (p) { c.fillRect(X0 + p.x * CM - 1, YP + 6 + p.y * 0.2, 2, 2); });
    // mũi tên chiều giấy
    c.strokeStyle = c.fillStyle = "#1971c2"; c.lineWidth = 3; c.beginPath(); c.moveTo(gx1 + 30, 160); c.lineTo(gx1 + 30, 240); c.stroke(); c.beginPath(); c.moveTo(gx1 + 30, 252); c.lineTo(gx1 + 22, 236); c.lineTo(gx1 + 38, 236); c.fill(); c.lineWidth = 1;
    c.fillStyle = "#fff"; c.font = "12px 'Be Vietnam Pro', Arial"; c.fillText("v", gx1 + 44, 206);
    // khoảng cách vT
    if (chay && giay > v() * T() * 1.2) { const d = v() * T() * CM, y0 = YP + 40; c.strokeStyle = c.fillStyle = "#e8590c"; c.lineWidth = 2; c.beginPath(); c.moveTo(gx0 - 14, y0); c.lineTo(gx0 - 14, y0 + d); c.stroke(); c.lineWidth = 1;
      c.save(); c.translate(gx0 - 20, y0 + d / 2); c.rotate(-Math.PI / 2); c.font = "700 12px 'Be Vietnam Pro', Arial"; c.fillText("v·T = " + chu(v() * T(), 1) + " cm", 0, 0); c.restore(); }
    // bảng
    c.fillStyle = "rgba(255,255,255,.93)"; c.beginPath(); c.roundRect(12, 12, 146, 72, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("T = " + chu(T(), 2) + " s", 22, 34); c.fillText("f = " + chu(1 / T(), 2) + " Hz", 22, 54); c.fillText("t = " + chu(t, 1) + " s", 22, 74);
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Con lắc cát", "Sand pendulum"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240); const tM = Math.max(6, Math.ceil(t)), t0 = Math.max(0, tM - 12);
    const d = []; for (let tt = t0; tt <= Math.min(t, t0 + 12); tt += 0.02) d.push([tt, x(tt)]);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: t0, xMax: t0 + 12, yMin: -16, yMax: 16, tenX: "t (s)", tenY: "x (cm)" }, [{ diem: d, mau: "#c19a5b", day: 2.5 }]);
  }
  function capNhat() {
    $("l-ra").textContent = chu(l(), 2) + " m"; $("v-ra").textContent = chu(v(), 0) + " cm/s"; $("a-ra").textContent = chu(A(), 0) + " cm";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Chu kì T = 2π√(ℓ/g)", "Period T = 2π√(ℓ/g)"), chu(T(), 2) + " s") + o(hai("Khoảng cách hai đỉnh trên giấy", "Crest-to-crest on the paper"), chu(v() * T(), 1) + " cm") + o(hai("Tần số góc ω", "Angular frequency ω"), chu(2 * Math.PI / T(), 2) + " rad/s");
    $("kq").innerHTML = !chay ? hai("Bấm Thả con lắc. Phễu cát dao động, băng giấy chạy đều bên dưới.", "Press Release. The sand funnel swings while the paper moves steadily underneath.")
      : hai("Vệt cát là đồ thị li độ x theo thời gian t: một đường hình sin. Khoảng cách giữa hai đỉnh liên tiếp là v·T = " + chu(v() * T(), 1) + " cm. Dây càng dài, chu kì càng lớn nên các đỉnh càng thưa.", "The sand trail is the graph of displacement x against time t: a sine curve. The gap between neighbouring crests is v·T = " + chu(v() * T(), 1) + " cm. A longer string gives a longer period, so the crests spread out.");
  }
  $("tha").addEventListener("click", function () { t = 0; chay = true; });
  $("xoa").addEventListener("click", function () { vet = []; giay = 0; });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  requestAnimationFrame(lap);
})();
