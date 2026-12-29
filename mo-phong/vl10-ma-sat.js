/* Lực ma sát trên mặt phẳng nghiêng (Vật lí 10, Bài 18). Phần vật lí ở loi/co-hoc-10.js. */
(function () {
  "use strict";
  const C = window.CoHoc10, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, PX = 400, BX = 590, BY = 292, DAI = 0.12, CAO = 0.06, cv = $("cv"), du = [];
  const MAT = { go: 0.32, nhom: 0.21, nhua: 0.16 }, TEN = { go: ["gỗ", "wood"], nhom: ["nhôm", "aluminium"], nhua: ["nhựa", "plastic"] };
  let ctx = MP.ve(cv, 640, 330), chay = null;
  const goc = function () { return +$("goc").value * Math.PI / 180; }, s = function () { return +$("s").value; }, mat = function () { return $("mat").value; };
  function ve(u) {
    const c = ctx, a = goc(), cs = Math.cos(a), sn = Math.sin(a), L = 1.05;
    const top = [BX - L * PX * cs, BY - L * PX * sn], P = function (d, h) { return [top[0] + d * PX * cs + h * PX * sn, top[1] + d * PX * sn - h * PX * cs]; };
    MP.nen(c, 640, 330, 300);
    // giá đỡ và mặt nghiêng
    c.fillStyle = "#5b6877"; c.fillRect(top[0] - 4, top[1] + 8, 8, BY - top[1] - 2);
    c.save(); c.translate(top[0], top[1]); c.rotate(a);
    const vg = c.createLinearGradient(0, 0, 0, 14); vg.addColorStop(0, mat() === "go" ? "#c99a63" : mat() === "nhom" ? "#dfe5ea" : "#f3e3a5"); vg.addColorStop(1, mat() === "go" ? "#8a5a2b" : mat() === "nhom" ? "#7d8996" : "#c9a84b");
    MP.bong(c, .7); c.fillStyle = vg; c.fillRect(-6, 0, L * PX + 12, 14); MP.bong(c, 0);
    c.fillStyle = "rgba(23,40,59,.55)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= 10; i++) { c.fillRect(0.05 * PX + i * 0.1 * PX, 14, 1, 5); if (i % 2 === 0) c.fillText(MP.so(i / 10, 1), 0.05 * PX + i * 0.1 * PX, 30); }
    c.restore();
    // góc α ở chân
    c.strokeStyle = "#17283b"; c.beginPath(); c.arc(BX + 6, BY, 46, Math.PI, Math.PI + a); c.stroke();
    c.fillStyle = "#fff"; c.font = "italic 600 15px 'Cambria Math', Cambria, serif"; c.textAlign = "right"; c.fillText("α = " + $("goc").value + "°", BX - 50, 322); c.textAlign = "center";
    // cổng quang
    const g = P(0.05 + s(), 0);
    c.save(); c.translate(g[0], g[1]); c.rotate(a); c.fillStyle = "#22364d"; c.beginPath(); c.roundRect(-7, -80, 14, 80, 4); c.fill();
    const chan = u != null && u + DAI > 0.05 + s() - 0.01 && u < 0.05 + s();
    c.fillStyle = chan ? "#ffd84d" : "#6cf08a"; MP.bong(c, chan ? 1.5 : .6); c.beginPath(); c.arc(0, -70, 4, 0, 7); c.fill(); MP.bong(c, 0); c.restore();
    // cáp nối cổng quang với đồng hồ đo thời gian hiện số
    const dau = [g[0] + 76 * sn, g[1] - 76 * cs], BXd = 470, BYd = 18, BWd = 150, BHd = 58;
    c.strokeStyle = "#2d3a48"; c.lineWidth = 2; c.beginPath(); c.moveTo(dau[0], dau[1]);
    c.bezierCurveTo(dau[0] + 10, dau[1] - 60, BXd - 40, BYd + BHd + 20, BXd + 30, BYd + BHd); c.stroke(); c.lineWidth = 1;
    MP.bong(c, .6); c.fillStyle = "#2e4a66"; c.beginPath(); c.roundRect(BXd, BYd, BWd, BHd, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(BXd + 10, BYd + 9, BWd - 20, 26, 3); c.fill();
    c.fillStyle = "#9fe8a8"; c.font = "700 17px 'Courier New', monospace"; c.textAlign = "right"; c.fillText($("dongho").textContent, BXd + BWd - 18, BYd + 28);
    c.fillStyle = "#cfe0ee"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText((MP.ngu() === "en" ? "Digital timer" : MP.ngu() === "vi" ? "Đồng hồ đo thời gian" : "Đồng hồ · Timer"), BXd + BWd / 2, BYd + 50);
    // khối gỗ (mép trước ở d = u + DAI)
    const d = u == null ? 0.05 - DAI : u;
    c.save(); const q = P(d, 0); c.translate(q[0], q[1]); c.rotate(a);
    MP.bong(c); const kg = c.createLinearGradient(0, -CAO * PX, 0, 0); kg.addColorStop(0, "#e2a35b"); kg.addColorStop(1, "#9c5d1e");
    c.fillStyle = kg; c.beginPath(); c.roundRect(0, -CAO * PX, DAI * PX, CAO * PX, 3); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "rgba(255,255,255,.25)"; for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(4, -i * 6); c.lineTo(DAI * PX - 4, -i * 6 - 2); c.stroke(); }
    c.restore();
    if ($("luc").checked) {
      const tam = P(d + DAI / 2, CAO / 2), k = 9, mu = MAT[mat()], dung = Math.tan(a) <= mu;
      const fms = dung ? G * sn : mu * G * cs;
      function mt(dx, dy, mau, nhan) {
        const e = [tam[0] + dx * k, tam[1] + dy * k]; c.strokeStyle = c.fillStyle = mau; c.lineWidth = 3;
        c.beginPath(); c.moveTo(tam[0], tam[1]); c.lineTo(e[0], e[1]); c.stroke();
        const g2 = Math.atan2(dy, dx); c.beginPath(); c.moveTo(e[0], e[1]); c.lineTo(e[0] - 10 * Math.cos(g2 - .4), e[1] - 10 * Math.sin(g2 - .4)); c.lineTo(e[0] - 10 * Math.cos(g2 + .4), e[1] - 10 * Math.sin(g2 + .4)); c.fill();
        c.lineWidth = 1; c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.fillText(nhan, e[0] + 12 * Math.cos(g2), e[1] + 12 * Math.sin(g2) + 5);
      }
      mt(0, G, "#c8441b", "P"); mt(G * cs * sn, -G * cs * cs, "#0b7a75", "N"); mt(-fms * cs, -fms * sn, "#8a3fb0", "Fms");
    }
  }
  function nhan() {
    $("goc-ra").textContent = $("goc").value + "°"; $("s-ra").textContent = MP.so(s(), 2) + " m";
    if (!chay) ve(null);
  }
  ["goc", "s"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  ["mat", "luc"].forEach(function (id) { $(id).addEventListener("change", function () { if (!chay) ve(null); }); });
  function tha() {
    if (chay) return;
    const mu = MAT[mat()], a = C.aNghieng(G, goc(), mu);
    if (a <= 0) {
      $("kq").innerHTML = "<span class='vi'>Khối gỗ đứng yên: tanα = " + MP.so(Math.tan(goc()), 2) + " chưa lớn hơn hệ số ma sát. Tăng góc nghiêng.</span><span class='en'>The block stays at rest: tan α = " + MP.so(Math.tan(goc()), 2) + " is not larger than the coefficient of friction. Make the slope steeper.</span>";
      return;
    }
    const t = C.tToi(s(), a);
    chay = { goc: +$("goc").value, s: s(), mat: mat(), a: a, tDo: Math.round(MP.gauss(t, 0.003) * 1000) / 1000, bd: performance.now() };
    $("tha").disabled = true; requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = chay, t = (now - d.bd) / 1000, x = Math.min(0.98 - DAI, 0.05 - DAI + d.a * t * t / 2);
    $("dongho").textContent = MP.so(Math.min(t, d.tDo), 3) + " s"; ve(x);
    if (x < 0.98 - DAI) { requestAnimationFrame(khung); return; }
    $("dongho").textContent = MP.so(d.tDo, 3) + " s"; ve(x);
    du.push(d); chay = null; $("tha").disabled = false; bang(); setTimeout(function () { if (!chay) ve(null); }, 700);
  }
  function muDo(d) { return C.muTuPhepDo(G, d.goc * Math.PI / 180, d.s, d.tDo); }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.t(TEN[d.mat][0], TEN[d.mat][1]), d.goc + "°", MP.so(d.s, 2), MP.so(d.tDo, 3), MP.so(2 * d.s / (d.tDo * d.tDo), 3), MP.so(muDo(d), 3)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = MP.ngu() === "en" ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    const cuoi = du[du.length - 1]; if (!cuoi) { $("kq").textContent = ""; return; }
    const cung = du.filter(function (d) { return d.mat === cuoi.mat; });
    if (cung.length >= 2) {
      const ss = C.saiSo(cung.map(muDo), 0);
      $("kq").innerHTML = "<b>μ = " + MP.so(ss.tb, 3) + " ± " + MP.so(ss.nn, 3) + "</b> <span class='vi'>(mặt " + TEN[cuoi.mat][0] + ", " + cung.length + " lần đo)</span><span class='en'>(" + TEN[cuoi.mat][1] + " surface, " + cung.length + " trials)</span>";
    } else $("kq").textContent = "";
  }
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { bang(); if (!chay) ve(null); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 330); if (!chay) ve(null); });
  nhan(); bang();
})();
