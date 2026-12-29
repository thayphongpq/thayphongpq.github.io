/* Công và công suất – kéo thùng trên sàn (Vật lí 10, Bài 23–24). */
(function () {
  "use strict";
  const le = function (b) { for (let d = 0; d < 4; d++) if (Math.abs(b * Math.pow(10, d) - Math.round(b * Math.pow(10, d))) < 1e-9) return d; return 3; };
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.78, X0 = 40, PX = 120, SAN = 250, RW = 64, RH = 48, cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 320), ctxDt = MP.ve(dt, 640, 260), chay = null, vet = [];
  const F = function () { return +$("F").value; }, al = function () { return +$("al").value * Math.PI / 180; },
    m = function () { return +$("m").value; }, mu = function () { return +$("mu").value; }, s = function () { return +$("s").value; };
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function tinh(Fv, a, mv, muv) {
    const N = Math.max(0, mv * G - Fv * Math.sin(a)), Fms = muv * N, keo = Fv * Math.cos(a);
    return { N: N, Fms: Fms, keo: keo, a: keo > Fms ? (keo - Fms) / mv : 0 };
  }
  function muiTen(c, x, y, dx, dy, mau, nhan) {
    const e = [x + dx, y + dy], g = Math.atan2(dy, dx);
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(e[0], e[1]); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(e[0] - 11 * Math.cos(g - .4), e[1] - 11 * Math.sin(g - .4)); c.lineTo(e[0] - 11 * Math.cos(g + .4), e[1] - 11 * Math.sin(g + .4)); c.fill();
    c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.fillText(nhan, e[0] + 14 * Math.cos(g), e[1] + 14 * Math.sin(g) + 5);
  }
  function ve(x) {
    const c = ctx, a = al(), k = tinh(F(), a, m(), mu()), px = X0 + x * PX;
    MP.nen(c, 640, 320, SAN);
    // thước trên sàn
    c.fillStyle = "rgba(23,40,59,.6)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 6; i++) { const u = X0 + RW / 2 + i * 0.5 * PX; c.fillRect(u, SAN + 2, 1, i % 2 ? 5 : 9); if (i % 2 === 0) c.fillText(f(i / 2, 0) + " m", u, SAN + 22); }
    // vạch đích
    const dich = X0 + RW / 2 + s() * PX; c.strokeStyle = "#c8441b"; c.setLineDash([6, 5]); c.beginPath(); c.moveTo(dich, SAN - 110); c.lineTo(dich, SAN); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#c8441b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText("s = " + f(s(), 2) + " m", dich, SAN - 116);
    // thùng gỗ
    MP.bong(c); const kg = c.createLinearGradient(0, SAN - RH, 0, SAN); kg.addColorStop(0, "#e2a35b"); kg.addColorStop(1, "#9c5d1e");
    c.fillStyle = kg; c.beginPath(); c.roundRect(px, SAN - RH, RW, RH, 4); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "rgba(90,48,12,.35)"; c.lineWidth = 1; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(px + 3, SAN - RH + i * RH / 4); c.lineTo(px + RW - 3, SAN - RH + i * RH / 4); c.stroke(); }
    c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 2; c.strokeRect(px + 5, SAN - RH + 5, RW - 10, RH - 10);
    c.beginPath(); c.moveTo(px + 5, SAN - RH + 5); c.lineTo(px + RW - 5, SAN - 5); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#fff"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.fillText(f(m(), 0) + " kg", px + RW / 2, SAN - 8);
    // dây kéo
    const goc = [px + RW, SAN - RH / 2], dai = 60, tay = [goc[0] + dai * Math.cos(a), goc[1] - dai * Math.sin(a)];
    c.strokeStyle = "#6b4a1f"; c.lineWidth = 2; c.beginPath(); c.moveTo(goc[0], goc[1]); c.lineTo(tay[0], tay[1]); c.stroke(); c.lineWidth = 1;
    // lực kế lò xo móc vào đầu dây (thang 0 – 50 N), tay kéo ở vòng cuối
    c.save(); c.translate(tay[0], tay[1]); c.rotate(-a);
    const LK = 84, Fmax = +$("F").max || 50, keo = Math.min(1, F() / Fmax);
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.lineTo(8 + 10 * keo, 0); c.stroke();
    const gv = c.createLinearGradient(0, -9, 0, 9); gv.addColorStop(0, "#f4f7fa"); gv.addColorStop(0.5, "#c9d3dc"); gv.addColorStop(1, "#8d9aa6");
    c.fillStyle = gv; c.strokeStyle = "#5b6b7a"; c.beginPath(); c.roundRect(14, -8, LK - 14, 16, 4); c.fill(); c.stroke();
    c.fillStyle = "#fffdf4"; c.fillRect(22, -5, 52, 10); c.strokeStyle = "#17283b"; c.lineWidth = 0.8;
    for (let i = 0; i <= 10; i++) { const u = 24 + i * 4.8; c.beginPath(); c.moveTo(u, -5); c.lineTo(u, i % 5 ? -2 : 1); c.stroke(); }
    c.fillStyle = "#c8441b"; c.fillRect(24 + 48 * keo - 1, -5, 2.4, 10);
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 2.5; c.beginPath(); c.arc(LK + 9, 0, 7, 0, 2 * Math.PI); c.stroke();
    c.restore(); c.lineWidth = 1;
    const nh = [tay[0] + (LK / 2) * Math.cos(a), tay[1] - (LK / 2) * Math.sin(a)];
    c.fillStyle = "#17283b"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.t("lực kế", "spring balance") + ": " + f(F(), 0) + " N", nh[0] - 14 * Math.sin(a), nh[1] - 16 * Math.cos(a) - 4);
    c.strokeStyle = "#9aa7b4"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(goc[0], goc[1]); c.lineTo(goc[0] + 70, goc[1]); c.stroke(); c.setLineDash([]);
    if (a > 0.02) { c.strokeStyle = "#17283b"; c.beginPath(); c.arc(goc[0], goc[1], 34, -a, 0); c.stroke();
      c.fillStyle = "#17283b"; c.font = "italic 600 14px 'Cambria Math', Cambria, serif"; c.textAlign = "left"; c.fillText("α", goc[0] + 38, goc[1] - 6); }
    if ($("luc").checked) {
      const kk = 95 / Math.max(F(), m() * G), tam = [px + RW / 2, SAN - RH / 2];
      muiTen(c, goc[0], goc[1], F() * kk * Math.cos(a), -F() * kk * Math.sin(a), "#c8441b", "F");
      muiTen(c, tam[0], tam[1], 0, m() * G * kk, "#2a5d8f", "P");
      muiTen(c, tam[0] - 12, SAN - RH, 0, -k.N * kk, "#0b7a75", "N");
      if (k.Fms > 0.01) muiTen(c, px, SAN - 6, -k.Fms * kk, 0, "#8a3fb0", "Fms");
    }
    c.textAlign = "left";
  }
  function doThi() {
    const c = ctxDt; MP.nenDoThi(c, 640, 260);
    const k = tinh(F(), al(), m(), mu()), Amax = Math.max(1, k.keo * s()), tMax = k.a > 0 ? Math.sqrt(2 * s() / k.a) : 1;
    const day = [{ kieu: "duong", diem: vet.map(function (p) { return [p.t, p.A]; }), mau: "#c8441b", day: 2.5 }];
    if (chay && chay.xong) day.push({ kieu: "duong", diem: [[0, 0], [chay.t, chay.A]], mau: "#0b7a75", day: 1.5, net: [6, 5] });
    const xMax = MP.buocDep(tMax, 1) * Math.ceil(tMax * 1.05 / MP.buocDep(tMax, 1));
    MP.doThi(c, { x: 56, y: 16, w: 564, h: 205 }, { xMin: 0, xMax: xMax, soLeX: le(MP.buocDep(xMax, 6)), yMin: 0, yMax: MP.buocDep(Amax, 2) * Math.ceil(Amax * 1.1 / MP.buocDep(Amax, 2)), tenX: "t (s)", tenY: "A (J)" }, day);
  }
  function soLieu(t, x, v) {
    const k = tinh(F(), al(), m(), mu());
    $("so-lieu").innerHTML = "<div><small>t</small><b>" + f(t, 2) + " s</b></div><div><small>s</small><b>" + f(x, 2) + " m</b></div><div><small>v</small><b>" + f(v, 2) + " m/s</b></div>" +
      "<div><small>A<sub>F</sub></small><b>" + f(k.keo * x, 1) + " J</b></div><div><small>A<sub>ms</sub></small><b>" + f(-k.Fms * x, 1) + " J</b></div><div><small>𝒫 = Fv·cosα</small><b>" + f(k.keo * v, 1) + " W</b></div>";
  }
  function nhanRa() {
    $("F-ra").textContent = f(F(), 0) + " N"; $("al-ra").textContent = $("al").value + "°"; $("m-ra").textContent = f(m(), 0) + " kg";
    $("mu-ra").textContent = f(mu(), 2); $("s-ra").textContent = f(s(), 2) + " m";
  }
  function nhan() {
    nhanRa(); if (chay && !chay.xong) return;
    chay = null; vet = []; ve(0); doThi(); soLieu(0, 0, 0);
  }
  ["F", "al", "m", "mu", "s"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("luc").addEventListener("change", function () { if (!chay || chay.xong) ve(chay ? s() : 0); });
  function keo() {
    if (chay && !chay.xong) return;
    const k = tinh(F(), al(), m(), mu());
    if (k.a <= 0) {
      $("kq").innerHTML = "<span class='vi'>Thùng chưa chuyển động: F·cosα = " + MP.so(k.keo, 1) + " N chưa lớn hơn lực ma sát " + MP.so(k.Fms, 1) + " N. Lực kéo chưa sinh công vì s = 0.</span><span class='en'>The crate does not move: F cos α = " + f(k.keo, 1).replace(/,/g, ".") + " N is not larger than friction, " + MP.so(k.Fms, 1).replace(/,/g, ".") + " N. The pull does no work because s = 0.</span>";
      return;
    }
    const t = Math.sqrt(2 * s() / k.a);
    chay = { F: F(), al: +$("al").value, s: s(), m: m(), mu: mu(), k: k, t: t, A: k.keo * s(), nhanh: Math.max(1, t / 6), bd: performance.now(), xong: false };
    vet = [{ t: 0, A: 0 }]; $("keo").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, t = Math.min(d.t, (now - d.bd) / 1000 * d.nhanh), x = d.k.a * t * t / 2, v = d.k.a * t;
    vet.push({ t: t, A: d.k.keo * x }); ve(x); doThi(); soLieu(t, x, v); $("dongho").textContent = MP.so(t, 2) + " s";
    if (t < d.t) { requestAnimationFrame(khung); return; }
    d.xong = true; d.v = v; du.push(d); $("keo").disabled = false; doThi(); bang(); ketQua(d);
  }
  function ketQua(d) {
    const Ams = -d.k.Fms * d.s, Ptb = d.A / d.t, Pc = d.k.keo * d.v, Wd = d.m * d.v * d.v / 2, nh = d.nhanh > 1.05;
    const g = function (x, n) { return MP.so(x, n); }, e = function (x, n) { return MP.so(x, n).replace(/,/g, "."); };
    $("kq").innerHTML = "<span class='vi'>Công lực kéo A = F·s·cosα = " + g(d.A, 1) + " J; công lực ma sát A<sub>ms</sub> = " + g(Ams, 1) + " J; công của P và N bằng 0. Công suất trung bình 𝒫 = A/t = " + g(Ptb, 1) + " W; lúc về đích 𝒫 = F·v·cosα = " + g(Pc, 1) + " W. Kiểm tra: A + A<sub>ms</sub> = " + g(d.A + Ams, 1) + " J = ½mv² = " + g(Wd, 1) + " J." + (nh ? " (Hình chạy nhanh " + g(d.nhanh, 1) + " lần.)" : "") + "</span>" +
      "<span class='en dong'>Work done by the pull A = F s cos α = " + e(d.A, 1) + " J; work done by friction = " + e(Ams, 1) + " J; P and N do no work. Average power = A/t = " + e(Ptb, 1) + " W; at the finish, power = F v cos α = " + e(Pc, 1) + " W. Check: A + A(friction) = " + e(d.A + Ams, 1) + " J = ½mv² = " + e(Wd, 1) + " J." + (nh ? " (Shown " + e(d.nhanh, 1) + " times faster.)" : "") + "</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), f(d.F, 0), d.al + "°", f(d.s, 2), f(d.t, 2), f(d.A, 1), f(d.A / d.t, 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
  }
  $("keo").addEventListener("click", keo);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); $("kq").textContent = ""; });
  MP.khiDoiNgu(function () { bang(); nhanRa(); if (chay && chay.xong) { ve(chay.s); doThi(); ketQua(chay); } else if (!chay) nhan(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 320); ctxDt = MP.ve(dt, 640, 260); ve(chay && chay.xong ? chay.s : 0); doThi(); });
  nhan(); bang();
})();
