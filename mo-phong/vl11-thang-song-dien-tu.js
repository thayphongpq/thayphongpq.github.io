/* Sóng điện từ – thang sóng điện từ (Vật lí 11, Bài 11). Phạm vi bước sóng theo Bảng 11.1 SGK. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const C = 3e8;
  // [tên Việt, tên Anh, λ nhỏ nhất (m), λ lớn nhất (m), màu]
  const MIEN = [
    ["Tia gamma", "Gamma rays", 1e-14, 1e-11, "#6b3fa0"],
    ["Tia X", "X-rays", 30e-12, 3e-9, "#3f5fa0"],
    ["Tia tử ngoại", "Ultraviolet", 10e-9, 400e-9, "#7b52c7"],
    ["Ánh sáng nhìn thấy", "Visible light", 0.38e-6, 0.76e-6, "#e0a21b"],
    ["Tia hồng ngoại", "Infrared", 0.76e-6, 1e-3, "#c8441b"],
    ["Sóng vi ba", "Microwaves", 1e-3, 1, "#0b7a75"],
    ["Sóng vô tuyến", "Radio waves", 1, 1e5, "#2a5d8f"]];
  const VI_DU = [null, [1.06e-12, "tia gamma của côban-60", "gamma ray from cobalt-60"], [50e-12, "tia X chụp X quang", "medical X-ray"],
    [365e-9, "đèn tử ngoại soi tiền", "UV lamp for checking banknotes"], [650e-9, "bút laser đỏ", "red laser pointer"], [940e-9, "điều khiển ti vi", "TV remote control"],
    [C / 2.45e9, "lò vi sóng 2,45 GHz", "microwave oven, 2.45 GHz"], [C / 2.4e9, "Wi-Fi 2,4 GHz", "Wi-Fi, 2.4 GHz"], [C / 100e6, "đài FM 100 MHz", "FM radio, 100 MHz"], [C / 702e3, "đài AM 702 kHz", "AM radio, 702 kHz"]];
  const LOG_MIN = -13, LOG_MAX = 5;
  const cv = $("cv"), du = [];
  let ctx = MP.ve(cv, 640, 340), tau = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function lam() { const v = VI_DU[$("vd").selectedIndex]; return v ? v[0] : Math.pow(10, +$("l").value); }
  // Viết số dạng a·10ⁿ với 3 chữ số có nghĩa.
  const MU = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  function khoaHoc(x) {
    let n = Math.floor(Math.log10(x)), a = x / Math.pow(10, n);
    if (+a.toFixed(2) >= 10) { a /= 10; n += 1; }
    return (n === 0 ? f(a, 2) : f(a, 2) + "·10" + String(n).split("").map(function (k) { return MU[k]; }).join(""));
  }
  function cacMien(l) { return MIEN.filter(function (m) { return l >= m[2] * 0.9999 && l <= m[3] * 1.0001; }); }
  function tenMien(l) {
    const ds = cacMien(l);
    if (ds.length) return { vi: ds.map(function (m) { return m[0]; }).join(" / "), en: ds.map(function (m) { return m[1]; }).join(" / ") };
    return { vi: "khoảng giữa hai miền trong bảng", en: "between two bands in the table" };
  }
  // Màu gần đúng của ánh sáng nhìn thấy theo bước sóng (nm).
  function mauAnhSang(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = -(nm - 440) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = -(nm - 510) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = -(nm - 645) / 65; } else { r = 1; }
    const k = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (760 - nm) / 60 : 1;
    return "rgb(" + Math.round(255 * r * k) + "," + Math.round(255 * g * k) + "," + Math.round(255 * b * k) + ")";
  }
  function ve(d) {
    tau += d;
    const c = ctx, l = lam(), X0 = 30, W = 580, Y = 214, H = 30;
    MP.nen(c, 640, 340);
    // sóng điện từ vẽ phối cảnh: x là phương truyền, E dọc theo trục thẳng đứng, B dọc theo trục hướng ra phía người xem (vẽ xiên xuống trái).
    // E × B cùng chiều truyền sóng; E và B dao động cùng pha.
    const nm = l * 1e9, mauE = nm >= 380 && nm <= 760 ? mauAnhSang(nm) : "#c8441b", mauB = "#2a5d8f";
    const OX = 70, OY = 100, DAI = 520, BIEN = 50, ZX = -0.5, ZY = 0.42, pha = tau * 0.6;
    const yS = function (x) { return BIEN * Math.sin(2 * Math.PI * (x / 140 - pha)); };
    // trục z (B) và trục E ở gốc
    c.strokeStyle = "#8995a2"; c.lineWidth = 1; c.setLineDash([4, 3]);
    c.beginPath(); c.moveTo(OX - ZX * 62, OY - ZY * 62); c.lineTo(OX + ZX * 62, OY + ZY * 62); c.stroke();
    c.beginPath(); c.moveTo(OX, OY + 62); c.lineTo(OX, OY - 62); c.stroke(); c.setLineDash([]);
    // các vectơ B (que xiên) và vùng tô
    c.lineWidth = 1; c.strokeStyle = mauB; c.globalAlpha = 0.35;
    for (let x = 0; x <= DAI; x += 10) { const z = yS(x); c.beginPath(); c.moveTo(OX + x, OY); c.lineTo(OX + x + ZX * z, OY + ZY * z); c.stroke(); }
    c.globalAlpha = 1; c.lineWidth = 2.5; c.beginPath();
    for (let x = 0; x <= DAI; x += 2) { const z = yS(x); if (x === 0) c.moveTo(OX + x + ZX * z, OY + ZY * z); else c.lineTo(OX + x + ZX * z, OY + ZY * z); }
    c.stroke();
    // trục truyền sóng
    c.strokeStyle = "#17283b"; c.fillStyle = "#17283b"; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(OX, OY); c.lineTo(OX + DAI + 30, OY); c.stroke();
    c.beginPath(); c.moveTo(OX + DAI + 38, OY); c.lineTo(OX + DAI + 28, OY - 5); c.lineTo(OX + DAI + 28, OY + 5); c.fill();
    // các vectơ E (que dọc) và đường E
    c.lineWidth = 1; c.strokeStyle = mauE; c.globalAlpha = 0.45;
    for (let x = 0; x <= DAI; x += 10) { c.beginPath(); c.moveTo(OX + x, OY); c.lineTo(OX + x, OY - yS(x)); c.stroke(); }
    c.globalAlpha = 1; c.lineWidth = 2.5; c.beginPath();
    for (let x = 0; x <= DAI; x += 2) { if (x === 0) c.moveTo(OX + x, OY - yS(x)); else c.lineTo(OX + x, OY - yS(x)); }
    c.stroke(); c.lineWidth = 1;
    // nhãn trục
    c.font = "italic 700 15px Cambria, serif"; c.textAlign = "center";
    c.fillStyle = mauE; c.fillText("E", OX - 12, OY - 54);
    c.fillStyle = mauB; c.fillText("B", OX + ZX * 70 - 8, OY + ZY * 70 + 6);
    c.fillStyle = "#17283b"; c.fillText("x", OX + DAI + 40, OY - 9);
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "right";
    c.fillText(MP.t("phương truyền, v = c", "direction of travel, v = c"), OX + DAI + 30, OY + 18);
    // đánh dấu một bước sóng giữa hai đỉnh liên tiếp của E
    let x1 = 140 * (0.25 + ((pha % 1) + 1) % 1); if (x1 < 40) x1 += 140; if (x1 > DAI - 150) x1 -= 140;
    const yv = OY + BIEN + 20;
    c.strokeStyle = "#17283b"; c.setLineDash([3, 3]);
    c.beginPath(); c.moveTo(OX + x1, OY - BIEN); c.lineTo(OX + x1, yv + 4); c.moveTo(OX + x1 + 140, OY - BIEN); c.lineTo(OX + x1 + 140, yv + 4); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(OX + x1, yv); c.lineTo(OX + x1 + 140, yv); c.stroke();
    c.fillStyle = "#17283b";
    [[OX + x1, 1], [OX + x1 + 140, -1]].forEach(function (q) { c.beginPath(); c.moveTo(q[0], yv); c.lineTo(q[0] + 7 * q[1], yv - 4); c.lineTo(q[0] + 7 * q[1], yv + 4); c.fill(); });
    c.font = "italic 700 14px Cambria, serif"; c.textAlign = "center";
    c.fillStyle = "rgba(255,255,255,0.85)"; c.fillRect(OX + x1 + 70 - 62, yv + 4, 124, 16);
    c.fillStyle = "#17283b"; c.fillText("λ = " + khoaHoc(l) + " m", OX + x1 + 70, yv + 17);
    // ghi chú
    c.textAlign = "left"; c.fillStyle = "#6f7c8a"; c.font = "11px 'Be Vietnam Pro', Arial";
    const gcVi = "Hình phóng to, không theo tỉ lệ. E ⊥ B ⊥ phương truyền; E, B dao động cùng pha.", gcEn = "Enlarged, not to scale. E ⊥ B ⊥ direction of travel; E and B oscillate in phase.";
    if (MP.ngu() === "song") { c.fillText(gcVi, 16, 16); c.fillText(gcEn, 16, 29); } else c.fillText(MP.t(gcVi, gcEn), 16, 16);
    // thang sóng điện từ theo thang lôgarit
    const X = function (lg) { return X0 + (lg - LOG_MIN) / (LOG_MAX - LOG_MIN) * W; };
    MIEN.forEach(function (m, i) {
      const a = X(Math.max(LOG_MIN, Math.log10(m[2]))), b = X(Math.min(LOG_MAX, Math.log10(m[3]))), y = Y + (i % 2 ? 6 : 0);
      c.fillStyle = m[4]; c.globalAlpha = 0.85; c.fillRect(a, y, b - a, H - 6); c.globalAlpha = 1;
    });
    const g = c.createLinearGradient(X(Math.log10(380e-9)), 0, X(Math.log10(760e-9)), 0);
    [380, 450, 500, 570, 600, 700, 760].forEach(function (n) { g.addColorStop((Math.log10(n) - Math.log10(380)) / (Math.log10(760) - Math.log10(380)), mauAnhSang(n)); });
    c.fillStyle = g; c.fillRect(X(Math.log10(380e-9)), Y - 4, X(Math.log10(760e-9)) - X(Math.log10(380e-9)), H + 2);
    c.strokeStyle = "#17283b"; c.strokeRect(X0, Y - 4, W, H + 2);
    c.fillStyle = "#17283b"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let k = LOG_MIN; k <= LOG_MAX; k += 2) { c.fillRect(X(k), Y + H - 2, 1, 6); c.fillText("10" + String(k).split("").map(function (q) { return MU[q]; }).join(""), X(k), Y + H + 16); }
    c.textAlign = "left"; c.fillText("λ (m)", X0 + W - 30, Y - 10);
    const nhan = [["γ", 1e-12], ["X", 3e-10], [MP.t("tử ngoại", "UV"), 6e-8], [MP.t("hồng ngoại", "IR"), 3e-5], [MP.t("vi ba", "micro"), 3e-2], [MP.t("vô tuyến", "radio"), 3e2]];
    c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    nhan.forEach(function (o) { c.fillStyle = "#17283b"; c.fillText(o[0], X(Math.log10(o[1])), Y + H + 34); });
    // con trỏ
    const xc = X(Math.log10(l));
    c.fillStyle = "#c8441b"; c.beginPath(); c.moveTo(xc, Y - 6); c.lineTo(xc - 7, Y - 18); c.lineTo(xc + 7, Y - 18); c.fill();
    c.fillRect(xc - 1, Y - 6, 2, H + 4);
    c.textAlign = "left";
    soLieu();
  }
  function soLieu() {
    const l = lam(), t = tenMien(l);
    $("so-lieu").innerHTML = "<div><small>λ</small><b>" + khoaHoc(l) + " m</b></div><div><small>f = c/λ</small><b>" + khoaHoc(C / l) + " Hz</b></div>" +
      "<div><small>" + MP.t("Miền", "Band") + "</small><b>" + MP.t(t.vi, t.en) + "</b></div>";
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr"), t = tenMien(z.l);
      [String(i + 1), khoaHoc(z.l), khoaHoc(C / z.l), MP.t(t.vi, t.en), khoaHoc(z.l * (C / z.l))].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    const vi = du.length ? "Cột λ·f luôn bằng 3,00·10⁸ m/s = c: mọi sóng điện từ truyền trong chân không với cùng tốc độ c." : "Kéo thanh trượt hoặc chọn một nguồn bức xạ. Ghi số đo vài miền rồi so sánh cột λ·f.";
    const en = du.length ? "The λ·f column is always 3.00×10⁸ m/s = c: every electromagnetic wave travels through a vacuum at the same speed c." : "Move the slider or choose a source. Record a few bands and compare the λ·f column.";
    $("kq-dt").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }
  function nhanTruot() { $("l-ra").textContent = khoaHoc(lam()) + " m"; ve(0); }
  $("l").addEventListener("input", function () { $("vd").selectedIndex = 0; nhanTruot(); });
  $("vd").addEventListener("change", function () { const v = VI_DU[$("vd").selectedIndex]; if (v) { $("l").value = Math.log10(v[0]).toFixed(2); nhanTruot(); } });
  $("ghi").addEventListener("click", function () { du.push({ l: lam() }); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhanTruot(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 340); nhanTruot(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  nhanTruot(); bang(); requestAnimationFrame(chay);
})();
