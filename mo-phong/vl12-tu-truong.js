/* Từ trường của nam châm thẳng, dòng điện thẳng dài và ống dây (Vật lí 12, Bài 14).
   Hình phẳng: 40 px = 1 cm, gốc toạ độ ở giữa hình, trục x sang phải, trục y hướng lên.
   Dây thẳng: B = 2·10⁻⁷·I/r (T). Ống dây: mặt cắt dọc gồm hai hàng 10 dây (mỗi hàng dài 8 cm, cách nhau 3 cm),
   cộng từ trường của từng dây thẳng. Nam châm: mô hình hai cực từ ở hai đầu thanh, chỉ xem hướng. Bỏ qua từ trường Trái Đất. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), W = 640, H = 400, K = 40, du = [];
  const ctx = MP.ve(cv, W, H);
  cv.style.touchAction = "none";
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  let dau = { x: 2, y: 0 }; // vị trí kim dò (cm)
  const PX = function (x) { return W / 2 + x * K; }, PY = function (y) { return H / 2 - y * K; };
  function tt() { return { che: $("che").value, I: +$("i").value, dao: $("dao").checked }; }
  function cacDay(s) { // [x, y, I] với I > 0: dòng điện hướng ra phía người xem (⊙)
    if (s.che === "day") return [[0, 0, s.dao ? -s.I : s.I]];
    if (s.che === "ong") {
      const d = [], c = s.dao ? -1 : 1;
      for (let i = 0; i < 10; i++) { const x = -3.6 + i * 0.8; d.push([x, 1.5, -c * s.I], [x, -1.5, c * s.I]); }
      return d;
    }
    return [];
  }
  function B(x, y, s) { // trả về [Bx, By] (T); nam châm: đơn vị tuỳ ý
    if (s.che === "nam") {
      const c = s.dao ? -1 : 1, cuc = [[3 * c, 1], [-3 * c, -1]]; let bx = 0, by = 0;
      cuc.forEach(function (p) { const dx = x - p[0], dy = y, r = Math.hypot(dx, dy) + 1e-6; bx += p[1] * dx / (r * r * r); by += p[1] * dy / (r * r * r); });
      return [bx, by];
    }
    let bx = 0, by = 0;
    cacDay(s).forEach(function (d) {
      const dx = (x - d[0]) / 100, dy = (y - d[1]) / 100, r2 = dx * dx + dy * dy + 1e-10, k = 2e-7 * d[2] / r2;
      bx += -k * dy; by += k * dx;
    });
    return [bx, by];
  }
  function trong(x, y, s) { // điểm nằm trong vật (không vẽ kim)
    if (s.che === "nam") return Math.abs(x) < 3.2 && Math.abs(y) < 0.8;
    return cacDay(s).some(function (d) { return Math.hypot(x - d[0], y - d[1]) < 0.45; });
  }
  function muiTen(c, x, y, g, mau) {
    c.fillStyle = mau; c.beginPath(); c.moveTo(x + 7 * Math.cos(g), y - 7 * Math.sin(g));
    c.lineTo(x + 7 * Math.cos(g + 2.5), y - 7 * Math.sin(g + 2.5)); c.lineTo(x + 7 * Math.cos(g - 2.5), y - 7 * Math.sin(g - 2.5)); c.fill();
  }
  function veDuongSuc(c, s) {
    c.strokeStyle = "rgba(42,93,143,.75)"; c.lineWidth = 1.6;
    let dau0 = [];
    if (s.che === "day") { const r = [1, 2, 3, 4, 5, 6]; dau0 = r.map(function (v) { return [v, 0]; }); }
    else if (s.che === "ong") { [-1.0, -0.6, -0.25, 0.25, 0.6, 1.0].forEach(function (y) { dau0.push([0, y]); }); }
    else { const c0 = s.dao ? -1 : 1; for (let i = 0; i < 14; i++) { const g = (i + 0.5) / 14 * 2 * Math.PI; dau0.push([3 * c0 + 0.25 * Math.cos(g), 0.25 * Math.sin(g)]); } }
    function di(p0, chieu) { // lần theo đường sức; trả về [các điểm, có khép kín không]
      let x = p0[0], y = p0[1]; const h = 0.05 * chieu, diem = [[x, y]];
      for (let n = 0; n < 3000; n++) {
        let b = B(x, y, s), m = Math.hypot(b[0], b[1]); if (!m) break;
        const x1 = x + h * b[0] / m / 2, y1 = y + h * b[1] / m / 2; b = B(x1, y1, s); m = Math.hypot(b[0], b[1]); if (!m) break;
        x += h * b[0] / m; y += h * b[1] / m; diem.push([x, y]);
        if (Math.abs(x) > 9 || Math.abs(y) > 6) return [diem, false];
        if (s.che === "nam" && Math.hypot(x + 3 * chieu * (s.dao ? -1 : 1), y) < 0.2) return [diem, false, true];
        if (s.che !== "nam" && n > 60 && Math.hypot(x - p0[0], y - p0[1]) < 0.06) { diem.push(p0); return [diem, true]; }
      }
      return [diem, false];
    }
    if (s.che === "nam") { // đường đi ra xa khỏi hình ở phía cực Nam: lần ngược từ cực Nam
      const c0 = s.dao ? -1 : 1;
      for (let i = 0; i < 14; i++) {
        const g = (i + 0.5) / 14 * 2 * Math.PI, t = di([-3 * c0 + 0.25 * Math.cos(g), 0.25 * Math.sin(g)], -1);
        if (t[2]) continue; const diem = t[0];
        c.beginPath(); diem.forEach(function (p, k) { if (k) c.lineTo(PX(p[0]), PY(p[1])); else c.moveTo(PX(p[0]), PY(p[1])); }); c.stroke();
        const q = diem[Math.floor(diem.length * 0.5)]; if (q) { const bq = B(q[0], q[1], s); muiTen(c, PX(q[0]), PY(q[1]), Math.atan2(bq[1], bq[0]), "#2a5d8f"); }
      }
    }
    dau0.forEach(function (p0) {
      const t = di(p0, 1); let diem = t[0];
      if (!t[1] && s.che !== "nam") diem = di(p0, -1)[0].reverse().concat(diem.slice(1));
      c.beginPath(); diem.forEach(function (p, i) { if (i) c.lineTo(PX(p[0]), PY(p[1])); else c.moveTo(PX(p[0]), PY(p[1])); }); c.stroke();
      const g = diem[Math.floor(diem.length * (t[1] ? 0.37 : 0.5))]; if (g) { const b = B(g[0], g[1], s); muiTen(c, PX(g[0]), PY(g[1]), Math.atan2(b[1], b[0]), "#2a5d8f"); }
    });
    c.lineWidth = 1;
  }
  function kim(c, x, y, g, to) { // kim nam châm: đầu đỏ (cực Bắc) chỉ theo hướng từ trường
    const L = to ? 22 : 10, w = to ? 5 : 2.6;
    c.save(); c.translate(x, y); c.rotate(-g);
    if (to) { c.fillStyle = "rgba(255,255,255,.9)"; c.strokeStyle = "#5c6670"; c.beginPath(); c.arc(0, 0, L + 5, 0, 2 * Math.PI); c.fill(); c.stroke(); }
    c.fillStyle = "#d4442a"; c.beginPath(); c.moveTo(L, 0); c.lineTo(0, w); c.lineTo(0, -w); c.fill();
    c.fillStyle = "#e9eef3"; c.strokeStyle = "#7d8996"; c.beginPath(); c.moveTo(-L, 0); c.lineTo(0, w); c.lineTo(0, -w); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }
  function kyHieu(c, x, y, ra, r) {
    c.fillStyle = "#f2c27b"; c.strokeStyle = "#8a5a12"; c.lineWidth = 2; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill(); c.stroke();
    c.fillStyle = c.strokeStyle = "#2b3440";
    if (ra) { c.beginPath(); c.arc(x, y, r * 0.28, 0, 2 * Math.PI); c.fill(); }
    else { const a = r * 0.55; c.beginPath(); c.moveTo(x - a, y - a); c.lineTo(x + a, y + a); c.moveTo(x + a, y - a); c.lineTo(x - a, y + a); c.stroke(); }
    c.lineWidth = 1;
  }
  function chu(c, t, x, y, mau, co) { c.fillStyle = mau || "#2b3440"; c.font = "bold " + (co || 15) + "px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(t, x, y); }
  function veVat(c, s) {
    if (s.che === "nam") {
      const cP = s.dao ? -1 : 1; // cực Bắc ở x = 3·cP
      [[1, "#e0623a", "N"], [-1, "#3f78b0", "S"]].forEach(function (m) {
        const x0 = m[0] * cP > 0 ? PX(0) : PX(-3); c.fillStyle = m[1]; c.fillRect(x0, PY(0.6), 3 * K, 1.2 * K);
        chu(c, m[2], x0 + 1.5 * K, PY(0), "#fff", 20);
      });
      c.strokeStyle = "rgba(0,0,0,.3)"; c.strokeRect(PX(-3), PY(0.6), 6 * K, 1.2 * K);
    } else {
      if (s.che === "ong") { c.strokeStyle = "rgba(181,101,29,.6)"; c.lineWidth = 2; c.strokeRect(PX(-4), PY(1.5), 8 * K, 3 * K); c.lineWidth = 1; }
      cacDay(s).forEach(function (d) { kyHieu(c, PX(d[0]), PY(d[1]), d[2] > 0, s.che === "day" ? 12 : 8); });
      if (s.che === "ong") {
        const bx = B(0, 0, s)[0], ph = bx > 0;
        chu(c, ph ? "N" : "S", PX(4.6), PY(0), ph ? "#c8441b" : "#2a5d8f", 22); chu(c, ph ? "S" : "N", PX(-4.6), PY(0), ph ? "#2a5d8f" : "#c8441b", 22);
      }
    }
  }
  function doc(s) {
    const b = B(dau.x, dau.y, s), g = Math.atan2(b[1], b[0]) * 180 / Math.PI, r = Math.hypot(dau.x, dau.y);
    return { che: s.che, I: s.I, x: dau.x, y: dau.y, r: r, goc: (g + 360) % 360, B: s.che === "nam" ? null : Math.hypot(b[0], b[1]) * 1e6, dao: s.dao, trong: trong(dau.x, dau.y, s) };
  }
  function huong(g) {
    const vi = ["sang phải", "chéo lên phải", "lên trên", "chéo lên trái", "sang trái", "chéo xuống trái", "xuống dưới", "chéo xuống phải"],
      en = ["to the right", "up and right", "upwards", "up and left", "to the left", "down and left", "downwards", "down and right"], i = Math.round(g / 45) % 8;
    return [vi[i], en[i]];
  }
  function ve() {
    const c = ctx, s = tt();
    MP.nen(c, W, H);
    c.strokeStyle = "rgba(0,0,0,.05)"; for (let x = -8; x <= 8; x++) { c.beginPath(); c.moveTo(PX(x), 0); c.lineTo(PX(x), H); c.stroke(); }
    for (let y = -5; y <= 5; y++) { c.beginPath(); c.moveTo(0, PY(y)); c.lineTo(W, PY(y)); c.stroke(); }
    if ($("ds").checked) veDuongSuc(c, s);
    veVat(c, s);
    if ($("kim").checked) for (let x = -7.2; x <= 7.3; x += 1.2) for (let y = -4.2; y <= 4.3; y += 1.2) {
      if (trong(x, y, s)) continue; const b = B(x, y, s); kim(c, PX(x), PY(y), Math.atan2(b[1], b[0]), false);
    }
    const d = doc(s);
    if (!d.trong) { kim(c, PX(d.x), PY(d.y), d.goc * Math.PI / 180, true); }
    c.strokeStyle = "rgba(43,52,64,.5)"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(PX(0), PY(0)); c.lineTo(PX(d.x), PY(d.y)); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#2b3440"; c.font = "12px system-ui, sans-serif"; c.textAlign = "left"; c.fillText(MP.t("1 ô = 1 cm · kéo kim to để dò", "1 square = 1 cm · drag the big compass to probe"), 8, H - 10);
    const h = huong(d.goc);
    $("so-lieu").innerHTML = d.trong ? "<span class='vi'>Kim đang nằm trong vật – kéo ra ngoài.</span><span class='en'>The compass is inside the object – drag it out.</span>" :
      "<span class='vi'>Vị trí kim: x = " + f(d.x, 1) + " cm; y = " + f(d.y, 1) + " cm (cách tâm r = " + f(d.r, 1) + " cm). Cực Bắc của kim chỉ " + h[0] + " (" + f(d.goc, 0) + "°).</span><span class='en'>Compass at x = " + f(d.x, 1) + " cm, y = " + f(d.y, 1) + " cm (r = " + f(d.r, 1) + " cm from the centre). Its north end points " + h[1] + " (" + f(d.goc, 0) + "°).</span>" +
      (d.B === null ? "<br><span class='vi'>Nam châm: chỉ xem hướng của từ trường.</span><span class='en'>Magnet: direction only.</span>" : "<br><span class='vi'>Cảm biến từ trường đọc: " + f(d.B, 1) + " μT.</span><span class='en'>The field sensor reads " + f(d.B, 1) + " μT.</span>");
    $("i-ra").textContent = f(s.I, 0) + " A";
    $("dong-i").style.display = s.che === "nam" ? "none" : "";
    $("r-ra").textContent = f(+$("r").value, 1) + " cm";
  }
  function bang() {
    const ten = { nam: ["Nam châm", "Magnet"], day: ["Dây thẳng", "Straight wire"], ong: ["Ống dây", "Solenoid"] };
    $("bang").innerHTML = du.map(function (d, i) {
      const h = huong(d.goc);
      return "<tr><td>" + (i + 1) + "</td><td><span class='vi'>" + ten[d.che][0] + "</span><span class='en'>" + ten[d.che][1] + "</span></td><td>" + (d.che === "nam" ? "–" : f(d.I, 0)) + "</td><td>" + f(d.r, 1) + "</td><td><span class='vi'>" + h[0] + "</span><span class='en'>" + h[1] + "</span></td><td>" + (d.B === null ? "–" : f(d.B, 1)) + "</td><td>" + (d.B === null ? "–" : f(d.B * d.r, 0)) + "</td></tr>";
    }).join("");
    const day = du.filter(function (d) { return d.che === "day"; });
    let kq = "";
    if (day.length >= 2) {
      const tich = day.map(function (d) { return d.B * d.r / d.I; }), tb = tich.reduce(function (a, b) { return a + b; }, 0) / tich.length;
      kq = "<span class='vi'>Dây thẳng: B·r/I ≈ " + f(tb, 1) + " μT·cm/A ở mọi lần đo, nên B tỉ lệ thuận với I và tỉ lệ nghịch với r. (Độ lớn cảm ứng từ và đơn vị tesla học ở Bài 15.)</span><span class='en'>Straight wire: B·r/I ≈ " + f(tb, 1) + " μT·cm/A in every trial, so B is proportional to I and inversely proportional to r. (Flux density and the tesla come in Lesson 15.)</span>";
    }
    $("kq").innerHTML = kq;
  }
  function viTri(e) { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width * W - W / 2) / K, y: -((e.clientY - r.top) / r.height * H - H / 2) / K }; }
  let keo = false;
  cv.addEventListener("pointerdown", function (e) { keo = true; cv.setPointerCapture(e.pointerId); const p = viTri(e); dau = { x: Math.round(p.x * 10) / 10, y: Math.round(p.y * 10) / 10 }; ve(); });
  cv.addEventListener("pointermove", function (e) { if (!keo) return; const p = viTri(e); dau = { x: Math.max(-7.8, Math.min(7.8, Math.round(p.x * 10) / 10)), y: Math.max(-4.8, Math.min(4.8, Math.round(p.y * 10) / 10)) }; ve(); });
  cv.addEventListener("pointerup", function () { keo = false; });
  $("che").addEventListener("change", function () { if (trong(dau.x, dau.y, tt())) dau = { x: 4.5, y: 1.5 }; });
  $("r").addEventListener("input", function () { dau = { x: +$("r").value, y: 0 }; ve(); });
  ["che", "i", "dao", "ds", "kim"].forEach(function (id) { $(id).addEventListener("input", ve); $(id).addEventListener("change", ve); });
  $("ghi").addEventListener("click", function () { const d = doc(tt()); if (!d.trong) { du.push(d); bang(); } });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(); bang(); });
  ve();
})();
