/* Thực hành đo tần số sóng âm bằng dao động kí (Vật lí 11, Bài 10). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const TDIV = [0.1, 0.2, 0.5, 1, 2, 5], VDIV = [0.05, 0.1, 0.2, 0.5, 1]; // ms/ô, V/ô
  const NGUON = [256, 440, 512]; // âm thoa (Hz); lựa chọn cuối: máy phát tần số
  const cv = $("cv"), du = [];
  let ctx = MP.ve(cv, 640, 400), pha = 0;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  function so() {
    const i = $("nguon").selectedIndex, tan = i < 3 ? NGUON[i] : +$("f").value;
    return { tan: tan, td: TDIV[$("td").selectedIndex], vd: VDIV[$("vd").selectedIndex], A: +$("a").value, ten: $("nguon").options[i].text };
  }
  function ve(dtg) {
    const c = ctx, s = so();
    MP.nen(c, 640, 400);
    // vỏ máy
    MP.bong(c); c.fillStyle = "#2b3440"; c.beginPath(); c.roundRect(20, 14, 600, 372, 16); c.fill(); MP.bong(c, 0);
    const X0 = 60, Y0 = 40, O = 50, NX = 10, NY = 8; // màn hình 10 × 8 ô, mỗi ô 50 px
    const HM = 280, OY = HM / NY;
    c.fillStyle = "#0d1f17"; c.fillRect(X0 - 6, Y0 - 6, NX * O + 12, HM + 12);
    // lưới
    c.strokeStyle = "rgba(120,220,160,.22)"; c.lineWidth = 1;
    for (let i = 0; i <= NX; i++) { c.beginPath(); c.moveTo(X0 + i * O, Y0); c.lineTo(X0 + i * O, Y0 + HM); c.stroke(); }
    for (let j = 0; j <= NY; j++) { c.beginPath(); c.moveTo(X0, Y0 + j * OY); c.lineTo(X0 + NX * O, Y0 + j * OY); c.stroke(); }
    c.strokeStyle = "rgba(120,220,160,.45)";
    for (let i = 0; i <= NX * 5; i++) { const x = X0 + i * O / 5; c.beginPath(); c.moveTo(x, Y0 + HM / 2 - 3); c.lineTo(x, Y0 + HM / 2 + 3); c.stroke(); }
    for (let j = 0; j <= NY * 5; j++) { const y = Y0 + j * OY / 5; c.beginPath(); c.moveTo(X0 + NX * O / 2 - 3, y); c.lineTo(X0 + NX * O / 2 + 3, y); c.stroke(); }
    // tín hiệu (đồng bộ: bắt đầu tại pha 0, hơi trôi nhẹ để giống máy thật khi tắt đồng bộ)
    if (!$("dongbo").checked) pha += dtg * 2;
    c.save(); c.beginPath(); c.rect(X0, Y0, NX * O, HM); c.clip();
    c.shadowColor = "rgba(120,255,170,.9)"; c.shadowBlur = 8; c.strokeStyle = "#7dffae"; c.lineWidth = 2.2; c.beginPath();
    for (let x = 0; x <= NX * O; x++) {
      const tms = x / O * s.td, u = s.A * Math.sin(2 * Math.PI * s.tan * tms / 1000 + pha), y = Y0 + HM / 2 - u / s.vd * OY;
      if (x) c.lineTo(X0 + x, y); else c.moveTo(X0 + x, y);
    }
    c.stroke(); c.restore();
    // nhãn núm
    c.fillStyle = "#cfe9dc"; c.font = "700 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText("TIME/DIV: " + f(s.td, 1) + " ms", X0, Y0 + HM + 30); c.fillText("VOLTS/DIV: " + f(s.vd, 2) + " V", X0 + 200, Y0 + HM + 30);
    c.fillText(MP.t("Nguồn", "Source") + ": " + s.ten, X0, Y0 + HM + 52, 480);
    for (let k = 0; k < 2; k++) { const kx = 520 + k * 50, ky = Y0 + HM + 38; c.fillStyle = "#56606c"; c.beginPath(); c.arc(kx, ky, 16, 0, 7); c.fill(); c.strokeStyle = "#cfd6dd"; c.lineWidth = 2; c.beginPath(); c.moveTo(kx, ky); const g = -Math.PI / 2 + (k ? $("vd").selectedIndex : $("td").selectedIndex) * 0.5 - 1.2; c.lineTo(kx + 13 * Math.cos(g), ky + 13 * Math.sin(g)); c.stroke(); c.lineWidth = 1; }
    const T = 1000 / s.tan, o = T / s.td;
    $("so-lieu").innerHTML = "<div><small>TIME/DIV</small><b>" + f(s.td, 1) + " ms</b></div><div><small>VOLTS/DIV</small><b>" + f(s.vd, 2) + " V</b></div>" +
      ($("dapan").checked ? "<div><small>" + MP.t("Số ô / chu kì", "Divisions / period") + "</small><b>" + f(o, 2) + "</b></div><div><small>T</small><b>" + f(T, 3) + " ms</b></div><div><small>f = 1/T</small><b>" + f(s.tan, 0) + " Hz</b></div><div><small>" + MP.t("Biên độ", "Amplitude") + "</small><b>" + f(s.A / s.vd, 1) + MP.t(" ô", " div") + "</b></div>" : "");
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (z, i) {
      const tr = document.createElement("tr"), T = 1000 / z.tan;
      [String(i + 1), MP.motNgu(z.ten), f(z.td, 1), f(T / z.td, 2), f(T, 3), f(z.tan, 0)].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  function nhan() { $("f").disabled = $("nguon").selectedIndex < 3; $("f-ra").textContent = f(+$("f").value, 0) + " Hz"; $("a-ra").textContent = f(+$("a").value, 2) + " V"; ve(0); }
  ["f", "a"].forEach(function (id) { $(id).addEventListener("input", nhan); });
  ["nguon", "td", "vd", "dapan", "dongbo"].forEach(function (id) { $(id).addEventListener("change", nhan); });
  $("ghi").addEventListener("click", function () { du.push(so()); bang(); });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nhan(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); nhan(); });
  let truoc = 0;
  function chay(ms) { const d = truoc ? Math.min(0.05, (ms - truoc) / 1000) : 0; truoc = ms; ve(d); requestAnimationFrame(chay); }
  $("dongbo").checked = true; $("td").selectedIndex = 3; $("vd").selectedIndex = 2;
  nhan(); bang(); requestAnimationFrame(chay);
})();
