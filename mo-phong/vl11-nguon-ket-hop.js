/* Hai nguồn kết hợp và không kết hợp – điều kiện có giao thoa ổn định (Vật lí 11, Bài 12). Tự viết cho Góc Lý - Tin.
   Li độ tại mỗi điểm: u = A·cos(ωt − k·d1) + A·cos(ωt − k·d2 + φ). Hai nguồn kết hợp: φ không đổi, vân giao thoa đứng yên.
   Hai nguồn không kết hợp: φ thay đổi ngẫu nhiên nhiều lần mỗi giây, vân chạy lung tung và ảnh trung bình theo thời gian đều màu. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 400, NX = 320, NY = 200, S = W / NX, F = 1.2;
  const cv = $("cv"), tb = $("tb");
  let ctx = MP.ve(cv, W, H), ctxT = MP.ve(tb, 640, 400), chay = true, truoc = 0, tg = 0, pha = 0, doiPha = 0, tong = null, dem = 0;
  const anh = document.createElement("canvas"); anh.width = NX; anh.height = NY; const cA = anh.getContext("2d"), du = cA.createImageData(NX, NY);
  const anhT = document.createElement("canvas"); anhT.width = NX; anhT.height = NY; const cT = anhT.getContext("2d"), duT = cT.createImageData(NX, NY);
  const ketHop = function () { return $("kh").checked; }, lamda = function () { return +$("lam").value; }, kc = function () { return +$("d").value; };
  const lech = function () { return +$("phi").value * Math.PI; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function nguon() { const d = kc() * 10 / S; return [[NX / 2 - d / 2, NY / 2], [NX / 2 + d / 2, NY / 2]]; } // 1 cm = 10 px trên hình
  function datLai() { tong = new Float32Array(NX * NY); dem = 0; pha = lech(); capNhat(); }
  function tinh() {
    const ng = nguon(), k = 2 * Math.PI / (lamda() * 10 / S), w = 2 * Math.PI * F * tg, p = du.data, pt = duT.data;
    let max = 0; for (let i = 0; i < tong.length; i++) if (tong[i] > max) max = tong[i];
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const d1 = Math.hypot(x - ng[0][0], y - ng[0][1]), d2 = Math.hypot(x - ng[1][0], y - ng[1][1]);
      const u = (Math.cos(w - k * d1) + Math.cos(w - k * d2 + pha)) / 2, i = (y * NX + x) * 4, j = y * NX + x;
      tong[j] += u * u;
      // mặt nước: xanh đậm ở hõm, xanh nhạt sáng ở đỉnh sóng
      const s = (u + 1) / 2;
      p[i] = 10 + s * 120; p[i + 1] = 60 + s * 170; p[i + 2] = 120 + s * 135; p[i + 3] = 255;
      const m = max ? tong[j] / max : 0;
      pt[i] = 20 + m * 235; pt[i + 1] = 30 + m * 190; pt[i + 2] = 60 + m * 60; pt[i + 3] = 255;
    }
    dem++;
    cA.putImageData(du, 0, 0); cT.putImageData(duT, 0, 0);
  }
  function ve() {
    const c = ctx; c.imageSmoothingEnabled = true; c.drawImage(anh, 0, 0, W, H);
    nguon().forEach(function (q, i) {
      const x = q[0] * S, y = q[1] * S, g = c.createRadialGradient(x - 2, y - 2, 1, x, y, 8);
      g.addColorStop(0, "#fff"); g.addColorStop(1, i ? "#ff7a59" : "#ffd23f");
      c.fillStyle = g; c.beginPath(); c.arc(x, y, 7, 0, 7); c.fill();
      c.fillStyle = "#fff"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(i ? "S₂" : "S₁", x, y - 12);
    });
    // thẻ công thức
    const tx = 16, ty = 14; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = ketHop() ? MP.t("Hai nguồn kết hợp", "Two coherent sources") : MP.t("Hai nguồn không kết hợp", "Two incoherent sources"), w = c.measureText(ten).width + 24;
    c.fillStyle = ketHop() ? "#132a4a" : "#6b1d1d"; c.beginPath(); c.roundRect(tx, ty, w, 24, 12); c.fill(); c.strokeStyle = "#e3b04b"; c.lineWidth = 1.4; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#fff"; c.fillText(ten, tx + w / 2, ty + 17);
    c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(tx, ty + 30, 200, 32, 7); c.fill(); c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 16px 'Cambria Math', Cambria, serif"; c.fillText("Δφ = " + (ketHop() ? MP.t("không đổi", "constant") : MP.t("thay đổi", "changing")), tx + 100, ty + 52, 188);
    const c2 = ctxT; c2.imageSmoothingEnabled = true; c2.drawImage(anhT, 0, 0, 640, 400); // ảnh trung bình
    c2.fillStyle = "rgba(15,22,30,.8)"; c2.beginPath(); c2.roundRect(10, 10, 250, 24, 6); c2.fill();
    c2.fillStyle = "#fff"; c2.font = "600 12px 'Be Vietnam Pro', Arial"; c2.textAlign = "left"; c2.fillText(MP.t("Năng lượng trung bình (sáng = mạnh)", "Average energy (bright = strong)"), 18, 26, 236);
  }
  function lap(t) {
    const h = Math.min(0.05, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    if (chay) {
      tg += h;
      if (!ketHop()) { doiPha += h; if (doiPha > 0.25) { doiPha = 0; pha = Math.random() * 2 * Math.PI; } } else pha = lech();
      tinh(); ve();
    }
    requestAnimationFrame(lap);
  }
  function capNhat() {
    $("lam-ra").textContent = chu(lamda(), 1) + " cm"; $("d-ra").textContent = chu(kc(), 1) + " cm"; $("phi-ra").textContent = (+$("phi").value === 0 ? "0" : +$("phi").value === 1 ? "π" : chu(+$("phi").value, 2) + "π");
    const r = kc() / lamda(), a0 = +$("phi").value / 2 - r, b0 = +$("phi").value / 2 + r, soCD = Math.ceil(b0 - 1e-9) - Math.floor(a0 + 1e-9) - 1;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Tỉ số S₁S₂/λ", "Ratio S₁S₂/λ"), chu(r, 2)) +
      o(hai("Số đường cực đại giữa S₁S₂", "Maximum lines between S₁S₂"), ketHop() ? String(soCD) : "—");
    $("kq").innerHTML = ketHop()
      ? hai("Hai nguồn cùng tần số, độ lệch pha không đổi: các vân cực đại (sáng) và cực tiểu (tối) đứng yên, ảnh trung bình có các dải rõ ràng.", "Same frequency and a constant phase difference: the bright maxima and dark minima stay still, and the average picture shows clear bands.")
      : hai("Độ lệch pha thay đổi ngẫu nhiên: vân chạy liên tục, ảnh trung bình gần như đều màu nên không quan sát được giao thoa. Vì vậy hai bóng đèn thường không cho vân giao thoa.", "The phase difference changes at random: the pattern keeps moving and the average picture is almost even, so no interference can be seen. That is why two ordinary lamps give no interference fringes.");
  }
  $("kh").addEventListener("change", function () { $("phi").disabled = !ketHop(); datLai(); });
  ["lam", "d", "phi"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("dung").addEventListener("click", function () { chay = !chay; $("dung").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Chạy tiếp"; $("dung").querySelector(".en").textContent = chay ? "Pause" : "Resume"; });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { capNhat(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxT = MP.ve(tb, 640, 400); ve(); });
  datLai(); truoc = performance.now(); requestAnimationFrame(lap);
})();
