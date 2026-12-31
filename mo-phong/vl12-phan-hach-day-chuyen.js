/* Phản ứng phân hạch dây chuyền – hệ số nhân nơtron k (Vật lí 12, Bài 22, 24). Tự viết cho Góc Lý - Tin.
   Mỗi hạt nhân U-235 hấp thụ một nơtron thì vỡ thành hai mảnh và phát ra 2 hoặc 3 nơtron (trung bình 2,5), toả khoảng 200 MeV.
   Nơtron có thể bị U-238 hoặc thanh điều khiển (cadimi, bo) hấp thụ, hoặc bay ra ngoài khối nhiên liệu. Số phân hạch ở thế hệ sau
   chia cho thế hệ trước là hệ số nhân k: k < 1 phản ứng tắt, k = 1 duy trì đều (lò phản ứng), k > 1 bùng nổ (bom nguyên tử). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 440, X0 = 40, Y0 = 70, COT = 17, HANG = 10, BUOC = 34, R_HN = 9, V_N = 150, MAX_N = 400;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220), chay = false, truoc = 0, tg = 0;
  let hn = [], nt = [], manh = [], loe = [], theHe = [], tongPH = 0, mat = { u238: 0, thanh: 0, ra: 0 }, hat = 1;
  const giau = function () { return +$("giau").value / 100; }, thanh = function () { return +$("thanh").value / 100; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function ngau() { hat = (hat * 16807) % 2147483647; return (hat - 1) / 2147483646; } // số ngẫu nhiên có thể lặp lại
  function xThanh(i) { return X0 + (i + 1) * (COT * BUOC) / 4 - BUOC / 2; } // ba thanh điều khiển chen giữa các cột
  function datLai() {
    hat = 12345; hn = []; nt = []; manh = []; loe = []; theHe = []; tongPH = 0; tg = 0; mat = { u238: 0, thanh: 0, ra: 0 };
    for (let j = 0; j < HANG; j++) for (let i = 0; i < COT; i++) {
      hn.push({ x: X0 + i * BUOC + (j % 2) * BUOC / 2, y: Y0 + j * BUOC, loai: ngau() < giau() ? 5 : 8, con: true });
    }
    chay = false; nut(); capNhat(); ve(); veDoThi();
  }
  function nut() { $("ban").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Bắn một nơtron"; $("ban").querySelector(".en").textContent = chay ? "Pause" : "Fire one neutron"; }
  function phatNotron(x, y, the) {
    if (nt.length >= MAX_N) return;
    const a = ngau() * 2 * Math.PI; nt.push({ x: x, y: y, vx: Math.cos(a) * V_N, vy: Math.sin(a) * V_N, the: the, tuoi: 0 });
  }
  function phanHach(h, the) {
    h.con = false; tongPH++;
    theHe[the] = (theHe[the] || 0) + 1;
    const a = ngau() * Math.PI;
    manh.push({ x: h.x, y: h.y, vx: Math.cos(a) * 60, vy: Math.sin(a) * 60, mau: "#ff9f43", t: 0 }, { x: h.x, y: h.y, vx: -Math.cos(a) * 60, vy: -Math.sin(a) * 60, mau: "#54a0ff", t: 0 });
    loe.push({ x: h.x, y: h.y, t: 0 });
    const so = ngau() < 0.5 ? 2 : 3; for (let k = 0; k < so; k++) phatNotron(h.x, h.y, the + 1);
  }
  function buoc(h) {
    tg += h;
    const conThanh = thanh(), dayThanh = 6;
    for (let i = nt.length - 1; i >= 0; i--) {
      const n = nt[i]; n.x += n.vx * h; n.y += n.vy * h; n.tuoi += h;
      if (n.x < 6 || n.x > W - 6 || n.y < 50 || n.y > H - 6) { mat.ra++; nt.splice(i, 1); continue; }
      // thanh điều khiển hạ xuống theo tỉ lệ
      let bi = false;
      for (let k = 0; k < 3 && conThanh > 0; k++) {
        const xt = xThanh(k), dayDuoi = Y0 - 14 + (HANG * BUOC) * conThanh;
        if (Math.abs(n.x - xt) < dayThanh && n.y < dayDuoi) { bi = true; break; }
      }
      if (bi) { mat.thanh++; nt.splice(i, 1); continue; }
      if (n.tuoi < 0.08) continue; // nơtron vừa sinh chưa tương tác với chính chỗ nó ra đời
      for (let j = 0; j < hn.length; j++) {
        const q = hn[j]; if (!q.con) continue;
        const dx = n.x - q.x, dy = n.y - q.y;
        if (dx * dx + dy * dy < R_HN * R_HN) {
          if (q.loai === 5) phanHach(q, n.the);
          else { mat.u238++; loe.push({ x: q.x, y: q.y, t: 0, xam: true }); }
          nt.splice(i, 1); break;
        }
      }
    }
    manh.forEach(function (m) { m.x += m.vx * h; m.y += m.vy * h; m.t += h; }); manh = manh.filter(function (m) { return m.t < 1.2; });
    loe.forEach(function (l) { l.t += h; }); loe = loe.filter(function (l) { return l.t < 0.5; });
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 4; i++) buoc(h0 / 4);
    ve(); veDoThi(); capNhat();
    if (!nt.length && !manh.length && !loe.length) { chay = false; nut(); return; }
    requestAnimationFrame(lap);
  }

  // ---- vẽ ----
  function hatNhan(c, q) {
    const g = c.createRadialGradient(q.x - 3, q.y - 3, 1, q.x, q.y, R_HN);
    if (q.loai === 5) { g.addColorStop(0, "#ffd0c4"); g.addColorStop(.5, "#e8573c"); g.addColorStop(1, "#7a1d0e"); }
    else { g.addColorStop(0, "#d6dde6"); g.addColorStop(.5, "#7f8c9b"); g.addColorStop(1, "#38424e"); }
    c.fillStyle = g; c.beginPath(); c.arc(q.x, q.y, R_HN, 0, 7); c.fill();
  }
  function theCongThuc(c) {
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Phân hạch U-235", "U-235 fission"), w = c.measureText(ten).width + 24;
    c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 12, w, 24, 12); c.fill(); c.strokeStyle = "#e3b04b"; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 29);
    const x = 24 + w, wc = 360;
    c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(x, 10, wc, 30, 7); c.fill(); c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center";
    c.fillText("n + ²³⁵U → ¹⁴¹Ba + ⁹²Kr + 3n + ≈ 200 MeV", x + wc / 2, 30, wc - 12);
  }
  function ve() {
    const c = ctx, g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#0b1324"); g.addColorStop(1, "#141f38"); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // khối nhiên liệu
    c.strokeStyle = "rgba(120,170,255,.25)"; c.lineWidth = 1.5; c.beginPath(); c.roundRect(X0 - 24, Y0 - 24, COT * BUOC + 30, HANG * BUOC + 14, 10); c.stroke(); c.lineWidth = 1;
    hn.forEach(function (q) { if (q.con) hatNhan(c, q); else { c.strokeStyle = "rgba(255,255,255,.08)"; c.beginPath(); c.arc(q.x, q.y, R_HN - 2, 0, 7); c.stroke(); } });
    // thanh điều khiển
    if (thanh() > 0) for (let k = 0; k < 3; k++) {
      const xt = xThanh(k), dai = (HANG * BUOC) * thanh() + 10, gt = c.createLinearGradient(xt - 6, 0, xt + 6, 0);
      gt.addColorStop(0, "#3d4650"); gt.addColorStop(.5, "#b9c2cc"); gt.addColorStop(1, "#3d4650");
      c.fillStyle = gt; c.fillRect(xt - 5, Y0 - 24, 10, dai);
    }
    loe.forEach(function (l) { const a = 1 - l.t / 0.5; c.fillStyle = l.xam ? "rgba(180,190,200," + a * .5 + ")" : "rgba(255,230,140," + a + ")"; c.beginPath(); c.arc(l.x, l.y, 6 + l.t * 50, 0, 7); c.fill(); });
    manh.forEach(function (m) { c.globalAlpha = Math.max(0, 1 - m.t / 1.2); c.fillStyle = m.mau; c.beginPath(); c.arc(m.x, m.y, 5, 0, 7); c.fill(); }); c.globalAlpha = 1;
    nt.forEach(function (n) { c.fillStyle = "rgba(255,255,255,.25)"; c.beginPath(); c.arc(n.x, n.y, 5, 0, 7); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(n.x, n.y, 2.4, 0, 7); c.fill(); });
    theCongThuc(c);
    // chú thích
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    const cy = H - 14; [["#e8573c", "U-235"], ["#7f8c9b", "U-238"], ["#ffffff", MP.t("nơtron", "neutron")], ["#b9c2cc", MP.t("thanh điều khiển", "control rod")]].forEach(function (q, i) {
      const x = 20 + i * 150; c.fillStyle = q[0]; c.beginPath(); c.arc(x, cy - 4, 5, 0, 7); c.fill(); c.fillStyle = "#cfd8e3"; c.fillText(q[1], x + 10, cy);
    });
  }
  function heSoK() {
    const n = theHe.length; if (n < 3) return null;
    let tu = 0, mau = 0; for (let i = 1; i < n - 1; i++) { if (theHe[i - 1]) { tu += theHe[i] || 0; mau += theHe[i - 1]; } }
    return mau ? tu / mau : null;
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 220);
    const n = Math.max(8, theHe.length), maxY = Math.max(4, Math.max.apply(null, theHe.concat([0])) * 1.15);
    MP.doThi(c, { x: 56, y: 18, w: 560, h: 160 }, { xMin: 0, xMax: n, yMin: 0, yMax: maxY, tenX: MP.t("thế hệ", "generation"), tenY: MP.t("số phân hạch", "fissions"), soLeX: 0, soLeY: 0 }, []);
    const bw = 560 / n;
    theHe.forEach(function (v, i) {
      const hgt = (v || 0) / maxY * 160; c.fillStyle = "#e8573c"; c.beginPath(); c.roundRect(56 + i * bw + bw * .15, 178 - hgt, bw * .7, hgt, 3); c.fill();
    });
  }
  function capNhat() {
    $("giau-ra").textContent = chu(giau() * 100, 0) + " %"; $("thanh-ra").textContent = chu(thanh() * 100, 0) + " %";
    const k = heSoK(), o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML =
      o(hai("Số phân hạch", "Fissions"), String(tongPH)) +
      o(hai("Năng lượng toả ra", "Energy released"), chu(tongPH * 200, 0) + " MeV") +
      o(hai("Hệ số nhân k (đo)", "Multiplication factor k (measured)"), k === null ? "—" : chu(k, 2)) +
      o(hai("Nơtron mất: U-238 / thanh / bay ra", "Neutrons lost: U-238 / rods / escaped"), mat.u238 + " / " + mat.thanh + " / " + mat.ra);
    let kq = "";
    if (k !== null && !chay && theHe.length) kq = k < 0.9 ? hai("k &lt; 1: mỗi thế hệ ít phân hạch hơn thế hệ trước, phản ứng tự tắt (dưới tới hạn).", "k &lt; 1: each generation has fewer fissions than the one before, so the reaction dies out (subcritical).")
      : k <= 1.15 ? hai("k ≈ 1: số phân hạch gần như không đổi qua các thế hệ, phản ứng được duy trì đều như trong lò phản ứng (tới hạn).", "k ≈ 1: the number of fissions stays about the same each generation, so the reaction keeps going steadily, as in a reactor (critical).")
      : hai("k &gt; 1: số phân hạch tăng nhanh theo cấp số nhân, năng lượng toả ra ồ ạt như trong bom nguyên tử (vượt hạn). Trong lò, người ta hạ thanh điều khiển để đưa k về 1.", "k &gt; 1: the number of fissions grows very fast, releasing a huge amount of energy as in an atomic bomb (supercritical). In a reactor, control rods are lowered to bring k back to 1.");
    $("kq").innerHTML = kq;
  }
  $("ban").addEventListener("click", function () {
    if (!chay && !nt.length && !manh.length && !loe.length) { if (tongPH || mat.ra || mat.u238 || mat.thanh) datLai(); const tam = hn.filter(function (q) { return q.loai === 5; }).sort(function (p, q) { return Math.hypot(p.x - 320, p.y - 220) - Math.hypot(q.x - 320, q.y - 220); })[0];
      if (tam) nt.push({ x: tam.x, y: tam.y - 50, vx: 0, vy: V_N, the: 0, tuoi: 1 }); }
    chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); }
  });
  $("lai").addEventListener("click", datLai);
  $("giau").addEventListener("input", datLai);
  $("thanh").addEventListener("input", function () { capNhat(); if (!chay) ve(); });
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  datLai();
})();
