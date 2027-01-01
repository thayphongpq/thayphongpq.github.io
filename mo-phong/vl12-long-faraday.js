/* Điện thoại trong hộp kim loại mất sóng – lồng Faraday chắn sóng điện từ (Vật lí 12, Bài 19; Vật lí 11, Bài 11). Tự viết cho Góc Lý - Tin.
   Giải phương trình sóng hai chiều u_tt = c²(u_xx + u_yy) trên lưới 200 × 130 ô bằng sai phân (bước Courant 0,5), u là cường độ điện trường.
   Kim loại dẫn điện tốt: điện trường trong kim loại bằng 0 (u = 0 ở các ô vách hộp). Sóng phát từ ăng-ten bên trái, có lớp hấp thụ ở mép.
   Vách kín hoặc lưới có lỗ nhỏ hơn nhiều so với bước sóng thì sóng gần như không lọt vào; lỗ rộng cỡ nửa bước sóng trở lên thì sóng lọt vào được. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 416, NX = 200, NY = 130, C2 = 0.25, VIEN = 14, BX0 = 118, BX1 = 166, BY0 = 43, BY1 = 87;
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  let u = new Float32Array(NX * NY), u0 = new Float32Array(NX * NY), kl = new Uint8Array(NX * NY), tat = new Float32Array(NX * NY), buoc = 0, rmsT = 0, rmsN = 0, vet = [];
  const anh = document.createElement("canvas"); anh.width = NX; anh.height = NY; const ac = anh.getContext("2d"), img = ac.createImageData(NX, NY);
  const lam = function () { return +$("lam").value; }, kieu = function () { return $("hop").value; };
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const d = Math.min(x, y, NX - 1 - x, NY - 1 - y); tat[y * NX + x] = d < VIEN ? 0.12 * Math.pow((VIEN - d) / VIEN, 2) : 0; }
  function dungHop() { kl.fill(0); const k = kieu(); if (k === "khong") return; const lo = k === "nho" ? 1 : k === "lon" ? 14 : 0, cach = k === "nho" ? 5 : 24;
    function vach(x, y, i) { if (lo && (i % cach) >= cach - lo) return; kl[y * NX + x] = 1; }
    for (let x = BX0; x <= BX1; x++) { vach(x, BY0, x - BX0); vach(x, BY1, x - BX0); }
    for (let y = BY0; y <= BY1; y++) { vach(BX0, y, y - BY0); vach(BX1, y, y - BY0); }
    u.fill(0); u0.fill(0); buoc = 0; rmsT = 0; rmsN = 0; vet = []; }
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function mot() {
    const w = 2 * Math.PI * Math.sqrt(C2) / lam(), un = u0; // dùng lại mảng cũ làm mảng mới
    for (let y = 1; y < NY - 1; y++) for (let x = 1; x < NX - 1; x++) { const i = y * NX + x;
      if (kl[i]) { un[i] = 0; continue; }
      const lap = u[i - 1] + u[i + 1] + u[i - NX] + u[i + NX] - 4 * u[i];
      un[i] = (2 * u[i] - u0[i] * (1 - tat[i]) + C2 * lap) / (1 + tat[i]); }
    for (let y = 60; y <= 70; y++) un[y * NX + 24] = Math.sin(w * buoc) * Math.min(1, buoc / 60); // ăng-ten phát
    u0 = u; u = un; buoc++;
    const tr = u[65 * NX + 142], ng = u[20 * NX + 142]; rmsT += (tr * tr - rmsT) * 0.01; rmsN += (ng * ng - rmsN) * 0.01;
  }
  function lap(ts) {
    const h = Math.min(0.04, (ts - truoc) / 1000); truoc = ts;
    for (let k = 0; k < 4; k++) mot();
    if (buoc % 20 < 4) vet.push([buoc, tiLe()]); if (vet.length > 300) vet.shift();
    ve(); veDo(); capNhat();
    requestAnimationFrame(lap);
  }
  const tiLe = function () { return rmsN > 1e-6 ? Math.min(1.5, Math.sqrt(rmsT / rmsN)) : 0; };
  function ve() {
    const c = ctx, d = img.data;
    for (let i = 0; i < NX * NY; i++) { const v = Math.max(-1, Math.min(1, u[i] * 1.6)), j = i * 4;
      if (kl[i]) { d[j] = 173; d[j + 1] = 181; d[j + 2] = 189; } else if (v >= 0) { d[j] = 20 + 235 * v; d[j + 1] = 24 + 60 * v; d[j + 2] = 40 + 20 * v; } else { d[j] = 20 + 20 * -v; d[j + 1] = 24 + 110 * -v; d[j + 2] = 40 + 215 * -v; }
      d[j + 3] = 255; }
    ac.putImageData(img, 0, 0); c.imageSmoothingEnabled = true; c.drawImage(anh, 0, 0, W, H);
    const sx = W / NX, sy = H / NY;
    // ăng-ten
    c.fillStyle = "#ffd43b"; c.fillRect(24 * sx - 2, 60 * sy, 4, 10 * sy); c.fillStyle = "#fff"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("ăng-ten", "antenna"), 24 * sx, 56 * sy);
    // điện thoại
    const px = 142 * sx, py = 65 * sy; c.fillStyle = "#212529"; c.beginPath(); c.roundRect(px - 10, py - 18, 20, 36, 4); c.fill(); c.fillStyle = "#4dabf7"; c.fillRect(px - 7, py - 14, 14, 24);
    const vach = Math.round(Math.min(1, tiLe()) * 4); for (let i = 0; i < 4; i++) { c.fillStyle = i < vach ? "#51cf66" : "rgba(255,255,255,.25)"; c.fillRect(px + 16 + i * 6, py + 6 - i * 5, 4, 6 + i * 5); }
    // bảng
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.roundRect(W - 250, 56, 234, 60, 8); c.fill();
    c.fillStyle = "#132a4a"; c.font = "14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Sóng lọt vào hộp", "Wave getting in") + ": " + chu(Math.min(1, tiLe()) * 100, 0) + " %", W - 238, 80, 214);
    c.fillText(MP.t("Vạch sóng điện thoại", "Phone signal bars") + ": " + vach + "/4", W - 238, 104, 214);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Lồng Faraday chắn sóng", "A Faraday cage blocks waves"), wt = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - wt, 14, wt, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - wt / 2, 32);
  }
  function veDo() {
    const c = ctd; MP.nenDoThi(c, 640, 240); const b1 = Math.max(600, buoc), b0 = Math.max(0, b1 - 1500);
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: b0, xMax: b0 + 1500, yMin: 0, yMax: 120, tenX: MP.t("bước tính", "time step"), tenY: MP.t("sóng lọt vào (%)", "wave getting in (%)") },
      [{ diem: vet.map(function (q) { return [q[0], Math.min(1.2, q[1]) * 100]; }), mau: "#e8590c", day: 2.5 }]);
  }
  function capNhat() {
    $("lam-ra").textContent = lam() + MP.t(" ô", " cells");
    const lo = kieu() === "nho" ? 1 : kieu() === "lon" ? 14 : 0;
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Bước sóng", "Wavelength"), lam() + MP.t(" ô", " cells")) + o(hai("Độ rộng lỗ", "Hole width"), kieu() === "khong" ? "—" : lo ? lo + MP.t(" ô", " cells") : hai("kín", "none")) + o(hai("Sóng lọt vào", "Getting in"), chu(Math.min(1, tiLe()) * 100, 0) + " %");
    const k = kieu();
    $("kq").innerHTML = buoc < 500 ? hai("Sóng đang lan ra từ ăng-ten…", "The wave is spreading from the antenna…")
      : k === "khong" ? hai("Không có hộp: điện thoại nhận sóng bình thường.", "No box: the phone gets a normal signal.")
      : k === "kin" ? hai("Vách kim loại dẫn điện làm điện trường trong kim loại bằng 0, sóng bị phản xạ lại: bên trong hộp gần như không có sóng.", "The metal wall keeps the electric field inside the metal at zero, so the wave is reflected: there is almost no wave inside the box.")
      : k === "nho" ? hai("Lỗ lưới nhỏ hơn nhiều so với bước sóng nên sóng vẫn bị chặn gần hết. Đó là lí do cửa lò vi sóng có lưới kim loại mà ta vẫn nhìn xuyên qua được.", "The holes are much smaller than the wavelength, so the wave is still almost blocked. That is why a microwave oven door has a metal mesh you can still see through.")
      : hai("Lỗ rộng cỡ hoặc hơn nửa bước sóng: sóng lọt qua lỗ vào trong hộp. Thử tăng bước sóng để thấy sóng dài khó lọt hơn.", "The holes are about half a wavelength or wider: the wave leaks in. Try a longer wavelength to see it get through less.");
  }
  $("hop").addEventListener("change", dungHop); $("lam").addEventListener("input", function () { u.fill(0); u0.fill(0); buoc = 0; rmsT = 0; rmsN = 0; vet = []; });
  MP.khiDoiNgu(function () {});
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); });
  dungHop(); requestAnimationFrame(lap);
})();
