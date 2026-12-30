/* Cường độ dòng điện: I = Δq/Δt = S n e v (Vật lí 11, Bài 22). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const E = 1.6e-19, VL = [{ n: 8.5e28, mau: ["#f3b98a", "#c06a2c", "#7d3d12"] }, { n: 6.0e28, mau: ["#eef2f6", "#a9b4bf", "#6c7782"] }];
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 300), ctxDt = MP.ve(dt, 640, 240), hat = [];
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const SUP = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
  function mu(x, n) { const k = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, k); return f(m, n) + "·10" + String(k).split("").map(function (c) { return SUP[c]; }).join(""); }
  function so() {
    const k = $("vl").selectedIndex, I = +$("i").value, S = +$("s").value, n = VL[k].n;
    const v = I / (n * S * 1e-6 * E) * 1000; // mm/s
    return { k: k, I: I, S: S, n: n, v: v, ten: $("vl").options[k].text };
  }
  function taoHat(s) {
    const N = Math.round(26 * s.S * s.n / 8.5e28) + 12;
    while (hat.length < N) hat.push({ x: Math.random(), y: Math.random() * 2 - 1, p: Math.random() * 7 });
    hat.length = N;
  }
  function ve(dtg) {
    const c = ctx, s = so(); taoHat(s);
    MP.nen(c, 640, 300);
    const XA = 40, XB = 540, YC = 112, H = 34 + 54 * Math.sqrt(s.S / 4), m = VL[s.k].mau;
    // dây dẫn
    const g = c.createLinearGradient(0, YC - H / 2, 0, YC + H / 2); g.addColorStop(0, m[2]); g.addColorStop(0.3, m[0]); g.addColorStop(0.65, m[1]); g.addColorStop(1, m[2]);
    MP.bong(c); c.fillStyle = g; c.beginPath(); c.roundRect(XA, YC - H / 2, XB - XA, H, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(XA + 4, YC - H / 2 + 3, XB - XA - 8, 4);
    // electron (hình phóng to, chậm)
    const tl = 120; // px/s cho 1 mm/s
    c.save(); c.beginPath(); c.rect(XA, YC - H / 2, XB - XA, H); c.clip();
    hat.forEach(function (h) {
      h.x -= dtg * s.v * tl / (XB - XA); if (h.x < 0) h.x += 1; h.p += dtg * 9;
      const x = XA + h.x * (XB - XA) + 2.2 * Math.cos(h.p), y = YC + h.y * (H / 2 - 7) + 2.2 * Math.sin(1.3 * h.p);
      c.fillStyle = "#1f6fd1"; c.beginPath(); c.arc(x, y, 5.5, 0, 7); c.fill();
      c.strokeStyle = "#fff"; c.lineWidth = 1.4; c.beginPath(); c.moveTo(x - 2.8, y); c.lineTo(x + 2.8, y); c.stroke();
    });
    c.restore();
    // tiết diện S
    const XS = 300;
    c.fillStyle = "rgba(11,122,117,.28)"; c.strokeStyle = "#0b7a75"; c.lineWidth = 2; c.setLineDash([5, 4]);
    c.beginPath(); c.ellipse(XS, YC, 12, H / 2, 0, 0, 7); c.fill(); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#0b7a75"; c.font = "italic 700 18px Cambria, serif"; c.textAlign = "center"; c.fillText("S", XS, YC - H / 2 - 8);
    // ampe kế
    c.strokeStyle = "#5b6b7a"; c.lineWidth = 4; c.beginPath(); c.moveTo(XB, YC); c.lineTo(572, YC); c.stroke();
    MP.bong(c); c.fillStyle = "#fff"; c.beginPath(); c.arc(596, YC, 26, 0, 7); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#17283b"; c.lineWidth = 2.5; c.beginPath(); c.arc(596, YC, 26, 0, 7); c.stroke();
    c.fillStyle = "#17283b"; c.font = "700 20px Arial"; c.fillText("A", 596, YC + 7);
    c.font = "700 13px 'Be Vietnam Pro', Arial"; c.fillText(f(s.I, 1) + " A", 596, YC + 46);
    // mũi tên chiều dòng điện và chiều electron
    function muiTen(x1, x2, y, mau, chu) {
      c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(x1, y); c.lineTo(x2, y); c.stroke();
      const d = Math.sign(x2 - x1); c.beginPath(); c.moveTo(x2, y); c.lineTo(x2 - d * 11, y - 6); c.lineTo(x2 - d * 11, y + 6); c.fill();
      c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(chu, (x1 + x2) / 2, y - 9);
    }
    muiTen(90, 230, 32, "#c8441b", MP.t("Chiều dòng điện I", "Current I"));
    muiTen(510, 370, 32, "#1f6fd1", MP.t("Chiều chuyển động của electron", "Electron drift"));
    // số đo trên hình
    const N1 = s.I / E, t1 = 1000 / s.v; // electron/s; s để trôi 1 m
    c.textAlign = "left"; c.fillStyle = "#17283b"; c.font = "700 15px 'Be Vietnam Pro', Arial";
    c.fillText(MP.t("Tốc độ trôi", "Drift speed") + ": v = I / (Sne) = " + f(s.v, 3) + " mm/s", 40, 208);
    c.fillText(MP.t("Mỗi giây qua S có", "Electrons through S each second") + ": N = I/e = " + mu(N1, 2), 40, 234);
    c.font = "13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a";
    const gio = t1 / 3600;
    c.fillText(MP.t("Để electron trôi được 1 m cần khoảng " + MP.so(gio, 1) + " giờ", "To drift 1 m an electron needs about " + MP.so(gio, 1).replace(",", ".") + " hours"), 40, 264, 590);
    c.fillText(MP.t("Hình phóng to và chậm hơn thực", "Picture enlarged and slowed down"), 40, 286, 590);
    $("so-lieu").innerHTML = "<div><small>I</small><b>" + f(s.I, 1) + " A</b></div><div><small>S</small><b>" + f(s.S, 1) + " mm²</b></div>" +
      "<div><small>n</small><b>" + mu(s.n, 1) + " m⁻³</b></div><div><small>v</small><b>" + f(s.v, 3) + " mm/s</b></div>" +
      "<div><small>" + MP.t("Số e qua S / giây", "Electrons / s") + "</small><b>" + mu(N1, 2) + "</b></div><div><small>" + MP.t("Điện lượng 1 phút", "Charge in 1 min") + "</small><b>" + f(s.I * 60, 0) + " C</b></div>";
    return s;
  }
  function doThi(s) {
    const vS = function (k, S) { return s.I / (VL[k].n * S * 1e-6 * E) * 1000; };
    const ymx = vS(1, 0.5) * 1.05, bc = MP.buocDep(ymx, 4), yM = Math.ceil(ymx / bc) * bc;
    const dong = [0, 1].map(function (k) { const d = []; for (let S = 0.5; S <= 4.0001; S += 0.05) d.push([S, vS(k, S)]); return d; });
    MP.nen(ctxDt, 640, 234);
    MP.doThi(ctxDt, { x: 64, y: 14, w: 556, h: 190 }, { xMin: 0, xMax: 4, yMin: 0, yMax: yM, soLeX: 1, soLeY: bc < 0.1 ? 2 : 1, tenX: "S (mm²)", tenY: "v (mm/s)" }, [
      { kieu: "duong", diem: dong[1 - s.k], mau: "#9aa7b4", day: 2, net: [6, 5] },
      { kieu: "duong", diem: dong[s.k], mau: "#c8441b", day: 3 },
      { kieu: "diem", diem: [[s.S, s.v]], mau: "#0b7a75", r: 6 }]);
    $("kq-dt").innerHTML = "<span class='vi'>Đường liền: " + ["đồng", "nhôm"][s.k] + "; nét đứt: " + ["nhôm", "đồng"][s.k] + " (cùng I = " + MP.so(s.I, 1) + " A). Tiết diện càng lớn, electron trôi càng chậm: v tỉ lệ nghịch với S.</span><span class='en'>Solid line: " + ["copper", "aluminium"][s.k] + "; dashed: " + ["aluminium", "copper"][s.k] + " (same I = " + f(s.I, 1) + " A). The thicker the wire, the slower the drift: v is inversely proportional to S.</span>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.motNgu(z.ten), f(z.I, 1), f(z.S, 1), f(z.v, 3)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("i-ra").textContent = f(+$("i").value, 1) + " A"; $("s-ra").textContent = f(+$("s").value, 1) + " mm²"; doThi(ve(0)); }
  ["i", "s"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  $("vl").addEventListener("change", nhan);
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 300); ctxDt = MP.ve(dt, 640, 234); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhan(); bang(); requestAnimationFrame(chay);
})();
