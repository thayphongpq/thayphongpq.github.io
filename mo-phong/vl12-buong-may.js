/* Buồng mây: thấy đường đi của hạt phóng xạ (Vật lí 12, Bài 23). Tự viết cho Góc Lý - Tin.
   Hơi cồn quá bão hoà trong buồng lạnh ngưng tụ thành giọt nhỏ dọc theo đường đi của hạt mang điện (hạt ion hoá các phân tử khí).
   α: vệt ngắn, dày, thẳng (ion hoá mạnh, đi được vài cm trong không khí). β⁻: vệt mảnh, dài, ngoằn ngoèo (electron nhẹ, dễ bị lệch).
   Hạt muon từ tia vũ trụ: vệt rất mảnh, thẳng, xuyên qua cả buồng. Trong từ trường, hạt mang điện chuyển động theo đường cong (β lệch mạnh, α lệch ít, ngược chiều). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, SX = 320, SY = 210;
  const cv = $("cv");
  let ctx = MP.ve(cv, W, H), vet = [], dem = { a: 0, b: 0, m: 0 }, truoc = 0, s = 11, hoi = [];
  const nguon = function () { return $("nguon").value; }, tu = function () { return $("tu").checked; };
  function ng() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  for (let i = 0; i < 70; i++) hoi.push([ng() * W, ng() * H, 20 + ng() * 50, ng() * 6.28]);
  function taoVet(loai) {
    const p = [];
    if (loai === "m") {
      const x0 = ng() * W, a = Math.PI / 2 + (ng() - .5) * 0.8; let x = x0 - Math.cos(a) * 300, y = -10;
      for (let k = 0; k < 120; k++) { p.push([x, y]); x += Math.cos(a) * 4; y += Math.sin(a) * 4; }
    } else {
      let a = ng() * 2 * Math.PI, x = SX + Math.cos(a) * 14, y = SY + Math.sin(a) * 14;
      const n = loai === "a" ? 18 + ng() * 10 : 60 + ng() * 50, buoc = loai === "a" ? 2.4 : 3.2;
      const cong = tu() ? (loai === "a" ? -0.004 : 0.035) : 0;
      for (let k = 0; k < n; k++) {
        p.push([x, y]);
        if (loai === "b") a += (ng() - .5) * 0.35 + cong * (1 + k / n); else a += cong;
        x += Math.cos(a) * buoc; y += Math.sin(a) * buoc;
      }
    }
    vet.push({ loai: loai, p: p, t: 0, len: 0 }); dem[loai]++;
  }
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000); truoc = t;
    const ng1 = nguon();
    if (ng1 === "am" && ng() < h * 6) taoVet("a");
    if (ng1 === "sr" && ng() < h * 5) taoVet("b");
    if (ng() < h * 0.5) taoVet("m");
    vet.forEach(function (v) { v.t += h; v.len = Math.min(v.p.length, v.len + h * 400); });
    vet = vet.filter(function (v) { return v.t < 2.2; });
    hoi.forEach(function (q) { q[0] += Math.cos(q[3]) * h * 6; q[1] += Math.sin(q[3]) * h * 3 + h * 4; if (q[1] > H + 60) q[1] = -60; if (q[0] > W + 60) q[0] = -60; if (q[0] < -60) q[0] = W + 60; });
    ve(); capNhat();
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createRadialGradient(SX, SY, 30, SX, SY, 380); g.addColorStop(0, "#1b2433"); g.addColorStop(1, "#06080d");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    hoi.forEach(function (q) { const gg = c.createRadialGradient(q[0], q[1], 1, q[0], q[1], q[2]); gg.addColorStop(0, "rgba(200,220,255,.05)"); gg.addColorStop(1, "rgba(200,220,255,0)"); c.fillStyle = gg; c.beginPath(); c.arc(q[0], q[1], q[2], 0, 7); c.fill(); });
    // vệt hạt
    vet.forEach(function (v) {
      const mo = Math.max(0, 1 - v.t / 2.2), n = Math.floor(v.len);
      if (n < 2) return;
      c.lineCap = "round";
      c.strokeStyle = "rgba(235,242,255," + (0.85 * mo) + ")";
      c.lineWidth = v.loai === "a" ? 5 : v.loai === "b" ? 1.6 : 1.1;
      c.shadowColor = "rgba(200,220,255," + mo + ")"; c.shadowBlur = v.loai === "a" ? 10 : 4;
      c.beginPath(); for (let k = 0; k < n; k++) { const q = v.p[k]; if (k) c.lineTo(q[0], q[1]); else c.moveTo(q[0], q[1]); } c.stroke();
      c.shadowBlur = 0; c.lineWidth = 1; c.lineCap = "butt";
      // giọt li ti hai bên vệt
      c.fillStyle = "rgba(255,255,255," + (0.5 * mo) + ")";
      for (let k = 0; k < n; k += v.loai === "a" ? 1 : 3) { const q = v.p[k]; c.fillRect(q[0] + ((k * 7) % 5) - 2, q[1] + ((k * 11) % 5) - 2, 1.5, 1.5); }
    });
    // nguồn phóng xạ
    if (nguon() !== "khong") {
      c.fillStyle = "#5c636a"; c.beginPath(); c.arc(SX, SY, 10, 0, 7); c.fill(); c.fillStyle = "#ffd43b"; c.beginPath(); c.arc(SX, SY, 4, 0, 7); c.fill();
      c.fillStyle = "#adb5bd"; c.fillRect(SX - 2, SY + 10, 4, 120);
    }
    if (tu()) { c.fillStyle = "rgba(130,180,255,.35)"; c.font = "16px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; for (let x = 40; x < W; x += 80) for (let y = 40; y < H; y += 80) c.fillText("⊗", x, y); }
    // thẻ
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Buồng mây", "Cloud chamber"), w = c.measureText(ten).width + 28;
    c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(16, 14, w, 26, 13); c.fill(); c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, 16 + w / 2, 32);
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillStyle = "rgba(255,255,255,.75)";
    c.fillText(MP.t("vệt dày, ngắn: α", "thick, short: α"), 16, H - 46, 260); c.fillText(MP.t("vệt mảnh, ngoằn ngoèo: β⁻", "thin, wiggly: β⁻"), 16, H - 30, 260); c.fillText(MP.t("vệt mảnh, thẳng, dài: muon (tia vũ trụ)", "thin, straight, long: muon (cosmic ray)"), 16, H - 14, 300);
  }
  function capNhat() {
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Vệt α", "α tracks"), String(dem.a)) + o(hai("Vệt β⁻", "β⁻ tracks"), String(dem.b)) + o(hai("Vệt muon", "Muon tracks"), String(dem.m));
  }
  function ketLuan() {
    const n = nguon();
    $("kq").innerHTML = n === "am" ? hai("Nguồn americium-241 phát hạt α: vệt dày, ngắn, gần như thẳng và dài bằng nhau vì hạt α nặng, ion hoá rất mạnh nên nhanh mất năng lượng." + (tu() ? " Trong từ trường, vệt α chỉ cong rất ít." : ""), "The americium-241 source gives out α particles: thick, short, almost straight tracks of similar length, because α particles are heavy and ionise strongly, so they lose energy quickly." + (tu() ? " In the magnetic field the α tracks bend only very slightly." : ""))
      : n === "sr" ? hai("Nguồn stronti-90 phát hạt β⁻ (electron): vệt mảnh, dài, ngoằn ngoèo vì electron rất nhẹ, va chạm là bị lệch hướng." + (tu() ? " Trong từ trường, vệt β⁻ cong mạnh và cong ngược chiều với α vì electron mang điện âm." : ""), "The strontium-90 source gives out β⁻ particles (electrons): thin, long, wiggly tracks because electrons are very light and get knocked off course." + (tu() ? " In the magnetic field the β⁻ tracks curve strongly, and the opposite way to α, because electrons are negative." : ""))
      : hai("Không có nguồn, thỉnh thoảng vẫn thấy vệt thẳng, dài xuyên qua buồng: đó là hạt muon sinh ra khi tia vũ trụ va vào khí quyển. Phóng xạ nền luôn có quanh ta.", "With no source you still see the occasional long straight track crossing the chamber: a muon made when cosmic rays hit the atmosphere. Background radiation is always around us.");
  }
  ["nguon", "tu"].forEach(function (id) { $(id).addEventListener("change", function () { dem = { a: 0, b: 0, m: 0 }; vet = []; ketLuan(); }); });
  $("xoa").addEventListener("click", function () { dem = { a: 0, b: 0, m: 0 }; });
  MP.khiDoiNgu(function () { capNhat(); ketLuan(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  ketLuan(); capNhat(); truoc = performance.now(); requestAnimationFrame(lap);
})();
