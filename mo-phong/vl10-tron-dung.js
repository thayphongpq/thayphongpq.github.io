/* Chuyển động tròn trong mặt phẳng thẳng đứng – lực căng dây ở đỉnh và đáy (Vật lí 10, Bài 31, 32). Tự viết cho Góc Lý - Tin.
   Quả cầu buộc vào dây dài r quay quanh trục O. Khi dây căng: θ'' = −(g/r)·sinθ (θ tính từ điểm thấp nhất),
   lực căng T = m·v²/r − m·g·cos(φ) với φ là góc giữa bán kính và phương thẳng đứng hướng lên… viết gọn: T = m·v²/r + m·g·cosθ.
   Khi T < 0 dây chùng, quả cầu bay như vật bị ném cho tới khi dây căng lại (mất thành phần vận tốc theo phương dây). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.8, W = 640, H = 520, CX = 290, CY = 250, PX = 175, BAN = 470;
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 220);
  let st = null, chay = false, truoc = 0, tg = 0, vet = [], du = [], bang = [], vong = null;
  const r = function () { return +$("r").value; }, m = function () { return +$("m").value; }, v0 = function () { return +$("v").value; };
  const toc = function () { return +$("toc").value; }, coLuc = function () { return $("luc").checked; };
  function hai(vi, en, dong) { return "<span class='vi'>" + vi + "</span><span class='en" + (dong ? " dong" : "") + "'>" + en + "</span>"; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }

  function datLai() {
    st = { cang: true, th: 0, om: v0() / r(), x: 0, y: -r(), vx: v0(), vy: 0 };
    tg = 0; vet = []; du = []; vong = { tMin: Infinity, tMax: -Infinity, vDinh: null, tDinh: null, tDay: null, qua: 0, chung: false };
    chay = false; $("chay").querySelector(".vi").textContent = "Quay"; $("chay").querySelector(".en").textContent = "Spin";
    capNhat(); ve();
  }
  // vị trí (m), gốc tại trục O, trục y hướng lên
  function viTri() { return st.cang ? { x: r() * Math.sin(st.th), y: -r() * Math.cos(st.th) } : { x: st.x, y: st.y }; }
  function vanToc() { return st.cang ? { x: st.om * r() * Math.cos(st.th), y: st.om * r() * Math.sin(st.th) } : { x: st.vx, y: st.vy }; }
  function lucCang() { if (!st.cang) return 0; const R = r(); return m() * (st.om * st.om * R + G * Math.cos(st.th)); }

  function buoc(h) {
    const R = r();
    if (st.cang) {
      const f = function (th, om) { return [om, -G / R * Math.sin(th)]; };
      const a = f(st.th, st.om), b = f(st.th + h / 2 * a[0], st.om + h / 2 * a[1]), c = f(st.th + h / 2 * b[0], st.om + h / 2 * b[1]), d = f(st.th + h * c[0], st.om + h * c[1]);
      st.th += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); st.om += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
      if (lucCang() < 0) { // dây chùng: chuyển sang bay tự do
        const p = viTri(), v = vanToc(); st.cang = false; st.x = p.x; st.y = p.y; st.vx = v.x; st.vy = v.y; vong.chung = true;
      }
    } else {
      st.x += st.vx * h; st.y += st.vy * h - G * h * h / 2; st.vy -= G * h;
      const d = Math.hypot(st.x, st.y);
      if (d >= R) { // dây căng lại: giữ thành phần vận tốc tiếp tuyến
        const ux = st.x / d, uy = st.y / d, vt = -st.vx * uy + st.vy * ux;
        st.th = Math.atan2(ux, -uy); st.om = vt / R; st.cang = true;
      }
    }
  }
  function ghiVong(T, p) {
    vong.tMin = Math.min(vong.tMin, T); vong.tMax = Math.max(vong.tMax, T);
    const goc = ((st.th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
    if (st.cang && Math.abs(goc - Math.PI) < 0.05 && vong.tDinh === null) { vong.tDinh = T; vong.vDinh = Math.abs(st.om) * r(); }
    if (st.cang && (goc < 0.05 || goc > 2 * Math.PI - 0.05) && vong.tDay === null) vong.tDay = T;
    if (st.cang && Math.abs(st.th) >= 2 * Math.PI * (vong.qua + 1)) {
      vong.qua++;
      if (vong.qua === 1) {
        const tb = m() * (v0() * v0() / r() + G), vd = Math.sqrt(Math.max(0, v0() * v0() - 4 * G * r())), tt = m() * (vd * vd / r() - G);
        bang.unshift([r(), m(), v0(), vd, tt, tb, tb - tt, 6 * m() * G]); veBang();
      }
    }
  }
  function lap(t) {
    if (!chay) return;
    const dtThuc = Math.min(0.05, (t - truoc) / 1000) * toc(); truoc = t;
    const n = 20; for (let i = 0; i < n; i++) buoc(dtThuc / n);
    tg += dtThuc;
    const p = viTri(), T = lucCang();
    vet.push([p.x, p.y]); if (vet.length > 45) vet.shift();
    du.push([tg, T]); if (du.length > 2000) du.shift();
    ghiVong(T, p);
    capNhat(); ve(); veDoThi();
    requestAnimationFrame(lap);
  }

  // ---- vẽ ----
  function phongThiNghiem(c) {
    const g = c.createLinearGradient(0, 0, 0, BAN);
    g.addColorStop(0, "#d7e4f3"); g.addColorStop(.6, "#bfd1e6"); g.addColorStop(1, "#a9bfd8");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    // bảng trắng và kệ mờ phía sau
    c.fillStyle = "rgba(255,255,255,.55)"; c.beginPath(); c.roundRect(360, 24, 260, 120, 8); c.fill();
    c.fillStyle = "rgba(40,90,170,.18)"; c.font = "italic 700 22px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 490, 60);
    c.strokeStyle = "rgba(40,90,170,.12)"; c.lineWidth = 2;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(385, 80 + i * 14); c.lineTo(385 + 120 + (i % 2) * 70, 80 + i * 14); c.stroke(); }
    c.lineWidth = 1;
    c.fillStyle = "rgba(90,110,140,.22)"; c.fillRect(0, 330, W, 6); c.fillRect(0, 400, W, 6);
    const mau = ["rgba(230,90,60,.25)", "rgba(60,150,230,.22)", "rgba(250,190,60,.25)", "rgba(80,180,120,.22)", "rgba(255,255,255,.35)"];
    for (let i = 0; i < 16; i++) { c.fillStyle = mau[i % 5]; c.beginPath(); c.roundRect(14 + i * 40, 300 + (i % 3) * 6 - (i % 2) * 8, 26 + (i % 4) * 4, 30 - (i % 3) * 6 + (i % 2) * 8, 4); c.fill(); }
    for (let i = 0; i < 12; i++) { c.fillStyle = mau[(i + 2) % 5]; c.beginPath(); c.roundRect(30 + i * 52, 372 + (i % 2) * 6, 30, 28 - (i % 2) * 6, 4); c.fill(); }
    // mặt bàn bóng
    const b = c.createLinearGradient(0, BAN, 0, H);
    b.addColorStop(0, "#56606c"); b.addColorStop(.08, "#36404b"); b.addColorStop(1, "#1d242c");
    c.fillStyle = b; c.fillRect(0, BAN, W, H - BAN);
    c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
  }
  function giaDo(c) {
    const xr = CX + 205;
    c.fillStyle = "#23282e"; c.beginPath(); c.roundRect(xr - 50, BAN - 6, 100, 16, 3); c.fill();
    MP.bong(c, .6); MP.kimLoai(c, xr - 6, 70, 12, BAN - 72, false); MP.kimLoai(c, CX - 6, CY - 5, xr - CX + 6, 10, true); MP.bong(c, 0);
    c.fillStyle = "#4b545e"; c.beginPath(); c.roundRect(xr - 11, CY - 11, 22, 22, 3); c.fill();
    const h = c.createRadialGradient(CX - 4, CY - 4, 2, CX, CY, 13); h.addColorStop(0, "#f4f7fa"); h.addColorStop(1, "#6b7682");
    c.fillStyle = h; c.beginPath(); c.arc(CX, CY, 12, 0, 7); c.fill(); c.fillStyle = "#2c333a"; c.beginPath(); c.arc(CX, CY, 3.5, 0, 7); c.fill();
  }
  function the(c, x, y, chu, mau, nen) { // nhãn dạng viên thuốc như ảnh minh hoạ
    c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; const w = c.measureText(chu).width + 14;
    c.fillStyle = nen || "rgba(15,22,30,.82)"; c.beginPath(); c.roundRect(x - w / 2, y - 11, w, 22, 6); c.fill();
    c.strokeStyle = mau; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1;
    c.fillStyle = mau; c.textAlign = "center"; c.fillText(chu, x, y + 5);
  }
  function muiTen(c, x1, y1, x2, y2, mau) {
    const d = Math.hypot(x2 - x1, y2 - y1); if (d < 4) return; const ux = (x2 - x1) / d, uy = (y2 - y1) / d;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 4; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - ux * 10, y2 - uy * 10); c.stroke(); c.lineWidth = 1;
    c.beginPath(); c.moveTo(x2, y2); c.lineTo(x2 - ux * 14 - uy * 7, y2 - uy * 14 + ux * 7); c.lineTo(x2 - ux * 14 + uy * 7, y2 - uy * 14 - ux * 7); c.closePath(); c.fill();
  }
  function theCongThuc(c) {
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Lực căng dây", "String tension"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(24, 16, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 24 + w / 2, 34);
    c.font = "600 11px 'Be Vietnam Pro', Arial";
    const n1 = MP.t("Đỉnh", "Top"), n2 = MP.t("Đáy", "Bottom"), wn = Math.max(c.measureText(n1).width, c.measureText(n2).width);
    c.font = "italic 17px 'Cambria Math', Cambria, serif"; const wf = c.measureText("T = mv²/r + mg").width, wc = wn + wf + 34;
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(24, 48, wc, 64, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.textAlign = "left"; c.font = "600 11px 'Be Vietnam Pro', Arial";
    c.fillText(n1, 34, 72); c.fillText(n2, 34, 98);
    c.font = "italic 17px 'Cambria Math', Cambria, serif";
    c.fillText("T = mv²/r − mg", 46 + wn, 74); c.fillText("T = mv²/r + mg", 46 + wn, 100);
  }
  function ve() {
    const c = ctx, R = r() * PX, p = viTri(), v = vanToc(), T = lucCang();
    phongThiNghiem(c);
    // đường tròn quỹ đạo và vết
    c.strokeStyle = "rgba(255,255,255,.85)"; c.setLineDash([8, 7]); c.lineWidth = 2; c.beginPath(); c.arc(CX, CY, R, 0, 7); c.stroke(); c.setLineDash([]); c.lineWidth = 1;
    giaDo(c);
    vet.forEach(function (q, i) { c.fillStyle = "rgba(255,190,60," + (i / vet.length * .55).toFixed(3) + ")"; c.beginPath(); c.arc(CX + q[0] * PX, CY - q[1] * PX, 1.5 + i / vet.length * 3.5, 0, 7); c.fill(); });
    const bx = CX + p.x * PX, by = CY - p.y * PX;
    // dây
    c.strokeStyle = "#f1f3f5"; c.lineWidth = 1.8; c.beginPath(); c.moveTo(CX, CY);
    if (st.cang) c.lineTo(bx, by);
    else { const d = Math.hypot(p.x, p.y) * PX, sag = Math.max(6, (R - d) * .7); c.quadraticCurveTo((CX + bx) / 2, (CY + by) / 2 + sag, bx, by); }
    c.stroke(); c.lineWidth = 1;
    // quả cầu đồng thau
    const rb = 12 + m() * 16, gb = c.createRadialGradient(bx - rb * .35, by - rb * .4, rb * .15, bx, by, rb);
    gb.addColorStop(0, "#fff4cc"); gb.addColorStop(.35, "#e2b44f"); gb.addColorStop(1, "#7a5418");
    MP.bong(c, .8); c.fillStyle = gb; c.beginPath(); c.arc(bx, by, rb, 0, 7); c.fill(); MP.bong(c, 0);
    if (coLuc()) {
      const mg = m() * G, k = 42 / mg, d = Math.hypot(p.x, p.y) || 1; // mũi tên mg dài 42 px, các lực khác cùng tỉ lệ
      muiTen(c, bx, by, bx, by + mg * k, "#ff4d4d"); the(c, bx + 4, by + mg * k + 18, "mg", "#ff6b6b");
      if (st.cang && T > 0.02) { const L = Math.min(R - 16, T * k), ex = bx - p.x / d * L, ey = by + p.y / d * L; muiTen(c, bx, by, ex, ey, "#29d17a"); the(c, (bx + ex) / 2 - p.y / d * 22, (by + ey) / 2 - p.x / d * 22, "T", "#3ee08d"); }
      const vv = Math.hypot(v.x, v.y); if (vv > .05) { const L = Math.min(90, vv * 11); muiTen(c, bx, by, bx + v.x / vv * L, by - v.y / vv * L, "#4aa3ff"); the(c, bx + v.x / vv * (L + 16), by - v.y / vv * (L + 16), "v", "#74b9ff"); }
    }
    theCongThuc(c);
    // bảng số đo
    MP.bong(c, .6); c.fillStyle = "rgba(15,22,30,.82)"; c.beginPath(); c.roundRect(24, 384, 156, 78, 8); c.fill(); MP.bong(c, 0);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillStyle = "#cfe3ff";
    c.fillText("v = " + chu(Math.hypot(v.x, v.y), 2) + " m/s", 36, 404);
    c.fillStyle = T > 0 || !st.cang ? "#9ff0c2" : "#ff9a9a"; c.fillText("T = " + chu(Math.max(0, T), 2) + " N", 36, 424);
    c.fillStyle = "#ffb3b3"; c.fillText("mg = " + chu(m() * G, 2) + " N", 36, 444);
    if (!st.cang) {
      c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillStyle = "rgba(200,30,30,.9)"; c.beginPath(); c.roundRect(CX - 150, BAN + 12, 300, 30, 8); c.fill();
      c.fillStyle = "#fff"; c.fillText(MP.t("Dây bị chùng: T = 0, vật bay như vật bị ném", "Slack string: T = 0, the ball flies like a projectile"), CX, BAN + 32, 290);
    }
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 220);
    const t1 = Math.max(4, tg), t0 = Math.max(0, t1 - 4), ds = du.filter(function (q) { return q[0] >= t0; });
    const tMax = Math.max(m() * G * 8, ds.reduce(function (a, q) { return Math.max(a, q[1]); }, 0) * 1.1);
    MP.doThi(c, { x: 56, y: 18, w: 560, h: 160 }, { xMin: t0, xMax: t1, yMin: 0, yMax: tMax, tenX: "t (s)", tenY: "T (N)", soLeX: 1, soLeY: 1 },
      [{ diem: [[t0, m() * G], [t1, m() * G]], mau: "#ff6b6b", day: 1.5, net: [6, 5] }, { diem: ds.map(function (q) { return [q[0], Math.max(0, q[1])]; }), mau: "#18a35a", day: 2.5 }]);
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#c0392b"; c.textAlign = "left"; c.fillText(MP.t("đường nét đứt: mg", "dashed line: mg"), 64, 210);
  }
  function capNhat() {
    const vd = v0() * v0() - 4 * G * r(), vMin = Math.sqrt(5 * G * r());
    $("r-ra").textContent = chu(r(), 2) + " m"; $("m-ra").textContent = chu(m(), 2) + " kg"; $("v-ra").textContent = chu(v0(), 1) + " m/s";
    const dong = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    $("so-lieu").innerHTML =
      dong(hai("Tốc độ ở đỉnh (tính)", "Speed at the top (calculated)"), vd >= 0 ? chu(Math.sqrt(vd), 2) + " m/s" : "—") +
      dong(hai("Cần ở đáy ít nhất", "Minimum speed at the bottom"), chu(vMin, 2) + " m/s", "√(5gr)") +
      dong(hai("T lớn nhất đo được", "Largest T measured"), isFinite(vong.tMax) ? chu(vong.tMax, 2) + " N" : "—") +
      dong(hai("T nhỏ nhất đo được", "Smallest T measured"), isFinite(vong.tMin) ? chu(Math.max(0, vong.tMin), 2) + " N" : "—");
    $("kq").innerHTML = v0() < vMin
      ? hai("Với v<sub>đáy</sub> = " + chu(v0(), 1) + " m/s &lt; √(5gr) = " + chu(vMin, 2) + " m/s, quả cầu <b>không</b> quay hết vòng với dây căng.", "With v<sub>bottom</sub> = " + chu(v0(), 1) + " m/s &lt; √(5gr) = " + chu(vMin, 2) + " m/s, the ball <b>cannot</b> go all the way round with the string tight.", 1)
      : hai("Quả cầu quay hết vòng. Hiệu T<sub>đáy</sub> − T<sub>đỉnh</sub> = 6mg = " + chu(6 * m() * G, 2) + " N, không phụ thuộc v và r.", "The ball goes all the way round. T<sub>bottom</sub> − T<sub>top</sub> = 6mg = " + chu(6 * m() * G, 2) + " N, whatever v and r are.", 1);
  }
  function veBang() {
    $("bang").innerHTML = bang.slice(0, 8).map(function (h, i) {
      return "<tr><td>" + (bang.length - i) + "</td><td>" + chu(h[0], 2) + "</td><td>" + chu(h[1], 2) + "</td><td>" + chu(h[2], 1) + "</td><td>" + chu(h[3], 2) + "</td><td>" + chu(h[4], 2) + "</td><td>" + chu(h[5], 2) + "</td><td>" + chu(h[6], 2) + "</td><td>" + chu(h[7], 2) + "</td></tr>";
    }).join("");
  }
  $("chay").addEventListener("click", function () {
    chay = !chay;
    $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Quay"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Spin";
    if (chay) { truoc = performance.now(); requestAnimationFrame(lap); }
  });
  $("lai").addEventListener("click", datLai);
  $("xoa").addEventListener("click", function () { bang = []; veBang(); });
  ["r", "m", "v"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("luc").addEventListener("change", ve);
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 220); ve(); veDoThi(); });
  MP.khiDoiNgu(function () { capNhat(); ve(); veDoThi(); veBang(); });
  datLai(); veDoThi();
})();
