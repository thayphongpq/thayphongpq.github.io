/* Con lắc Newton (5 quả cầu thép treo sát nhau) – bảo toàn động lượng trong va chạm (Vật lí 10, Bài 28, 29). Tự viết cho Góc Lý - Tin.
   Mỗi quả là một con lắc đơn, giải θ'' = −(g/L)·sinθ bằng Runge–Kutta bậc 4 với bước nhỏ.
   Khi hai quả chạm nhau và đang lại gần, đổi vận tốc theo va chạm trực diện hai vật bằng nhau, hệ số phục hồi e:
   v1' = (v1 + v2)/2 − e(v1 − v2)/2,  v2' = (v1 + v2)/2 + e(v1 − v2)/2  (động lượng luôn bảo toàn; e = 1 thì động năng cũng bảo toàn). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 460, N = 5, L = 0.30, R = 0.025, M = 0.5, G = 9.8, K = 640, Y0 = 130, BAN = 384, CX = 320;
  const KHE = 0.0002, PX = []; for (let i = 0; i < N; i++) PX.push((i - (N - 1) / 2) * (2 * R + KHE));
  const MAU = ["#ffd166", "#cfd8e3", "#cfd8e3", "#cfd8e3", "#8ecae6"];
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), th = [], om = [], chay = false, truoc = 0, tg = 0, lan = null, soVa = 0, tVa = -1;
  const kieu = function () { return $("kieu").value; }, eP = function () { return +$("e").value; }, goc = function () { return +$("a").value * Math.PI / 180; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function datLai() {
    th = []; om = []; for (let i = 0; i < N; i++) { th.push(0); om.push(0); }
    const a = goc(), k = kieu();
    if (k === "1+1") { th[0] = -a; th[N - 1] = a; } else if (k === "2+1") { th[0] = th[1] = -a; th[N - 1] = a; } else { for (let i = 0; i < +k; i++) th[i] = -a; }
    tg = 0; lan = null; soVa = 0; tVa = -1; chay = false; nut(); capNhat(); ve();
  }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả quả cầu"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Release"; }
  function rk(i, h) {
    const f = function (t, w) { return [w, -G / L * Math.sin(t) - 0.015 * w]; };
    const a = f(th[i], om[i]), b = f(th[i] + h / 2 * a[0], om[i] + h / 2 * a[1]), c = f(th[i] + h / 2 * b[0], om[i] + h / 2 * b[1]), d = f(th[i] + h * c[0], om[i] + h * c[1]);
    th[i] += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); om[i] += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
  }
  const xq = function (i) { return PX[i] + L * Math.sin(th[i]); };
  const pTong = function () { let p = 0; for (let i = 0; i < N; i++) p += M * L * om[i]; return p; };
  const kTong = function () { let k = 0; for (let i = 0; i < N; i++) k += M * Math.pow(L * om[i], 2) / 2; return k; };
  function vaCham() {
    let co = false, p0 = 0, k0 = 0;
    for (let lap = 0; lap < 40; lap++) {
      let moi = false;
      for (let i = 0; i < N - 1; i++) {
        const v1 = L * om[i], v2 = L * om[i + 1];
        if (xq(i + 1) - xq(i) < 2 * R + KHE * 0.5 && v1 > v2 + 1e-9) {
          if (!co) { co = true; p0 = pTong(); k0 = kTong(); }
          const tb = (v1 + v2) / 2, hs = eP() * (v1 - v2) / 2;
          om[i] = (tb - hs) / L; om[i + 1] = (tb + hs) / L; moi = true;
        }
      }
      if (!moi) break;
    }
    if (co && k0 > 1e-3) { lan = { p0: p0, p1: pTong(), k0: k0, k1: kTong() }; if (tg - tVa > 0.08) soVa++; tVa = tg; }
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    const n = 60;
    for (let s = 0; s < n; s++) { for (let i = 0; i < N; i++) rk(i, h0 / n); vaCham(); tg += h0 / n; }
    ve(); capNhat();
    requestAnimationFrame(lap);
  }
  // ---- vẽ ----
  function nen(c) {
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.roundRect(236, 18, 170, 84, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.17)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 321, 66);
    c.fillStyle = "rgba(90,110,140,.22)"; c.fillRect(0, 300, 150, 5);
    const mau = ["rgba(230,90,60,.25)", "rgba(60,150,230,.22)", "rgba(250,190,60,.25)"];
    for (let i = 0; i < 4; i++) { c.fillStyle = mau[i % 3]; c.beginPath(); c.roundRect(10 + i * 34, 272 + (i % 2) * 6, 24, 28 - (i % 2) * 6, 4); c.fill(); }
    const b = c.createLinearGradient(0, BAN, 0, H); b.addColorStop(0, "#56606c"); b.addColorStop(1, "#1d242c");
    c.fillStyle = b; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
  }
  function qua(c, x, y, r, i) {
    MP.bong(c, .8);
    const g = c.createRadialGradient(x - r * .4, y - r * .45, r * .1, x, y, r);
    g.addColorStop(0, "#ffffff"); g.addColorStop(.25, "#e6ebf0"); g.addColorStop(.7, "#8a96a3"); g.addColorStop(1, "#3c4652");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.ellipse(x - r * .35, y - r * .4, r * .28, r * .16, -.6, 0, 7); c.fill();
    c.strokeStyle = MAU[i]; c.lineWidth = i === 0 || i === N - 1 ? 2.5 : 0; if (c.lineWidth) { c.beginPath(); c.arc(x, y, r + 1.5, 0, 7); c.stroke(); } c.lineWidth = 1;
  }
  function ve() {
    const c = ctx; nen(c);
    // khung giá
    const xT = CX - 190, xP = CX + 190;
    MP.bong(c, .8); MP.kimLoai(c, xT, Y0 - 10, 12, BAN - Y0 + 4, false); MP.kimLoai(c, xP - 12, Y0 - 10, 12, BAN - Y0 + 4, false); MP.kimLoai(c, xT, Y0 - 12, xP - xT, 12, true); MP.bong(c, 0);
    c.fillStyle = "#1f2733"; c.beginPath(); c.roundRect(xT - 30, BAN - 14, xP - xT + 60, 16, 4); c.fill();
    // dây (treo chữ V: hai dây gần nhau) và quả cầu
    for (let i = 0; i < N; i++) {
      const xp = CX + PX[i] * K, x = CX + xq(i) * K, y = Y0 + L * Math.cos(th[i]) * K;
      c.strokeStyle = "rgba(240,244,248,.95)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(xp - 5, Y0); c.lineTo(x, y); c.moveTo(xp + 5, Y0); c.lineTo(x, y); c.stroke(); c.lineWidth = 1;
    }
    for (let i = 0; i < N; i++) qua(c, CX + xq(i) * K, Y0 + L * Math.cos(th[i]) * K, R * K, i);
    // thanh vận tốc dưới mỗi quả
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i < N; i++) {
      const x = CX + PX[i] * K, v = L * om[i], dai = Math.max(-60, Math.min(60, v * 40));
      c.fillStyle = "rgba(255,255,255,.12)"; c.fillRect(x - 12, BAN + 14, 24, 52);
      c.fillStyle = v >= 0 ? "#29d17a" : "#ff8a4d"; c.fillRect(x - 6, BAN + 40, 12, -dai * .4);
    }
    c.fillStyle = "#cfd8e3"; c.textAlign = "left"; c.fillText(MP.t("vận tốc", "velocity"), CX + 120, BAN + 44);
    c.textAlign = "center";
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial";
    const ten = MP.t("Con lắc Newton", "Newton's cradle"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(16, 46, 200, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif";
    c.fillText("m·v₁ + m·v₂ = m·v₁' + m·v₂'", 116, 72, 186); c.fillText("e = " + chu(eP(), 2), 116, 98);
    if (lan) {
      c.fillStyle = "rgba(15,25,40,.82)"; c.beginPath(); c.roundRect(436, 14, 190, 96, 8); c.fill();
      c.font = "700 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
      c.fillStyle = "#ffd166"; c.fillText(MP.t("Va chạm gần nhất", "Latest collision"), 448, 34, 170);
      c.fillStyle = "#9ad6ff"; c.fillText("p: " + chu(lan.p0, 3) + " → " + chu(lan.p1, 3) + " kg·m/s", 448, 56, 170);
      c.fillStyle = "#ffb4a2"; c.fillText(MP.t("Wđ", "KE") + ": " + chu(lan.k0 * 1000, 1) + " → " + chu(lan.k1 * 1000, 1) + " mJ", 448, 78, 170);
      c.fillStyle = "#cfd8e3"; c.fillText(MP.t("Số lần va chạm: ", "Collisions: ") + soVa, 448, 100, 170);
    }
  }
  function capNhat() {
    $("e-ra").textContent = chu(eP(), 2); $("a-ra").textContent = chu(+$("a").value, 0) + "°";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    let dd = 0; for (let i = 0; i < N; i++) if (Math.abs(th[i]) > 0.02 || Math.abs(om[i]) > 0.1) dd++;
    const v0 = Math.sqrt(2 * G * L * (1 - Math.cos(goc())));
    $("so-lieu").innerHTML =
      o(hai("Tốc độ quả kéo ra khi tới vị trí thấp nhất", "Speed of a pulled ball at the bottom"), "v = " + chu(v0, 2) + " m/s", "√(2gL(1 − cosα))") +
      o(hai("Động lượng hệ ngay trước / sau va chạm", "Momentum just before / after"), lan ? chu(lan.p0, 3) + " / " + chu(lan.p1, 3) : "–", "kg·m/s") +
      o(hai("Động năng ngay trước / sau va chạm", "Kinetic energy just before / after"), lan ? chu(lan.k0 * 1000, 1) + " / " + chu(lan.k1 * 1000, 1) : "–", "mJ") +
      o(hai("Số quả đang dao động", "Balls swinging"), String(dd));
    const e = eP();
    $("kq").innerHTML = e >= 0.995
      ? hai("Với e = 1 (va chạm đàn hồi), cả động lượng và động năng đều bảo toàn, nên kéo bao nhiêu quả ở một đầu thì có đúng bấy nhiêu quả văng ra ở đầu kia với cùng tốc độ.", "With e = 1 (elastic collisions) both momentum and kinetic energy are conserved, so the number of balls that fly out at the far end equals the number pulled back, with the same speed.")
      : hai("Động lượng luôn bảo toàn trong mỗi va chạm, nhưng với e &lt; 1 một phần động năng biến thành nhiệt và âm thanh. Dần dần cả dãy quả cầu đung đưa cùng nhau, rồi dừng hẳn.", "Momentum is conserved in every collision, but with e &lt; 1 some kinetic energy turns into heat and sound. Gradually the whole row swings together, then stops.");
  }
  ["kieu", "a"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("e").addEventListener("input", function () { capNhat(); ve(); });
  $("chay").addEventListener("click", function () { chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  datLai();
})();
