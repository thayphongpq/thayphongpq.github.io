/* Mô phỏng hiện tượng phóng xạ (Vật lí 12, Bài 23). Phần vật lí ở loi/phong-xa.js. */
(function () {
  "use strict";
  const P = window.PhongXa, $ = function (id) { return document.getElementById(id); };
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, 640, 330), ctxDt = MP.ve(dt, 640, 300);
  const X = { ma: "x", ten: "X", me: "X", con: "Y", loai: "?", T: 2 + Math.round(Math.random() * 100) / 10, dv: "ngày", dvEn: "days", biMat: true };
  const CAC = P.CHAT.concat([X]);
  let chat, N0, conLai, t, diem, chay = false, truoc = null, moc, hang = [];

  CAC.forEach(function (c) {
    const o = document.createElement("option"); o.value = c.ma;
    o.textContent = c.biMat ? "Chất bí ẩn X · Mystery substance X" : c.ten + " (T = " + String(c.T).replace(".", ",") + " " + c.dv + " · " + c.dvEn + ")";
    $("chat").appendChild(o);
  });

  function tCuoi() { return chat.biMat ? 60 : 5 * chat.T; }
  function dv() { return MP.ngu() === "en" ? chat.dvEn : chat.dv; }
  // kí hiệu hạt nhân: số khối và nguyên tử số xếp chồng bên trái kí hiệu (chữ Unicode nhỏ dễ lẫn ⁰ với dấu độ)
  const TREN = "⁰¹²³⁴⁵⁶⁷⁸⁹⁻", DUOI = "₀₁₂₃₄₅₆₇₈₉₋";
  function hn(chu) {
    let A = "", Z = "", ki = "";
    for (const ch of chu) { const a = TREN.indexOf(ch), z = DUOI.indexOf(ch); if (a >= 0) A += a === 10 ? "−" : a; else if (z >= 0) Z += z === 10 ? "−" : z; else ki += ch; }
    return '<span style="display:inline-flex;align-items:center;vertical-align:middle"><span style="display:inline-flex;flex-direction:column;align-items:flex-end;font-size:.62em;line-height:1.05;margin-right:1px">' +
      '<span>' + A + '</span><span>' + Z + '</span></span><span>' + ki + '</span></span>';
  }
  function phuongTrinh() {
    if (chat.biMat) return "X → Y + …";
    return hn(chat.me) + " → " + hn(chat.con) + " + " + (chat.loai === "α" ? hn("⁴₂He") + " (α)" : hn("⁰₋₁e") + " + " + hn("⁰₀ν̄") + " (β⁻)");
  }
  function lai() {
    chat = CAC.find(function (c) { return c.ma === $("chat").value; });
    N0 = +$("n0").value; conLai = new Array(N0).fill(true); t = 0; diem = [[0, N0]]; moc = 1;
    hang = []; veBang(); chay = false; datNut(); $("pu").innerHTML = phuongTrinh();
  }
  function datNut() {
    $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : t > 0 ? "<span class='vi'>Chạy tiếp</span><span class='en'>Continue</span>" : "<span class='vi'>Bắt đầu</span><span class='en'>Start</span>";
  }
  function soCon() { let n = 0; for (let i = 0; i < conLai.length; i++) if (conLai[i]) n++; return n; }

  /* Hình một hạt chưa phân rã (vẽ sẵn một lần rồi dán, để 2500 hạt vẫn chạy mượt) */
  const khoHat = {};
  function hat(r) {
    const k = Math.round(r * 4) / 4;
    if (khoHat[k]) return khoHat[k];
    const d = Math.ceil(4 * k * 2), h = document.createElement("canvas"); h.width = h.height = d;
    const c = h.getContext("2d"), m = d / 2, g = c.createRadialGradient(m - k * .35 * 2, m - k * .35 * 2, 0, m, m, m);
    g.addColorStop(0, "#fff6d0"); g.addColorStop(.22, "#ffb347"); g.addColorStop(.45, "#f0701e"); g.addColorStop(.5, "rgba(240,112,30,.35)"); g.addColorStop(1, "rgba(240,112,30,0)");
    c.fillStyle = g; c.fillRect(0, 0, d, d);
    return (khoHat[k] = h);
  }
  function veMau() {
    const c = ctx;
    // mẫu chất phóng xạ trên nền tối để hạt chưa phân rã phát sáng rõ
    c.clearRect(0, 0, 640, 330);
    const gN = c.createRadialGradient(320, 150, 20, 320, 150, 380); gN.addColorStop(0, "#1d3a57"); gN.addColorStop(1, "#0b1826");
    c.fillStyle = gN; c.fillRect(0, 0, 640, 330);
    const cot = Math.ceil(Math.sqrt(N0 * 600 / 290)), dong = Math.ceil(N0 / cot), o = Math.min(600 / cot, 290 / dong), r = Math.max(1.6, o * 0.36);
    const x0 = (640 - o * cot) / 2 + o / 2, y0 = 8 + (290 - o * dong) / 2 + o / 2;
    for (let i = 0; i < N0; i++) {
      const xi = x0 + (i % cot) * o, yi = y0 + Math.floor(i / cot) * o;
      if (conLai[i]) c.drawImage(hat(r), xi - 2 * r, yi - 2 * r, 4 * r, 4 * r);
      else { c.fillStyle = "#4a5d72"; c.beginPath(); c.arc(xi, yi, r * .8, 0, 2 * Math.PI); c.fill(); }
    }
    c.font = "13px 'Be Vietnam Pro', Arial"; c.textBaseline = "middle"; c.textAlign = "left";
    const chu1 = MP.t("chưa phân rã", "undecayed") + " (" + (chat.biMat ? "X" : chat.me) + ")", chu2 = MP.t("đã phân rã", "decayed") + " (" + (chat.biMat ? "Y" : chat.con) + ")";
    const w1 = c.measureText(chu1).width, w2 = c.measureText(chu2).width, x1 = Math.max(4, (640 - (w1 + w2 + 70)) / 2), x2 = x1 + 24 + w1 + 22;
    c.drawImage(hat(6), x1 - 12, 304, 24, 24); c.fillStyle = "#e9f1f8"; c.fillText(chu1, x1 + 12, 316);
    c.fillStyle = "#4a5d72"; c.beginPath(); c.arc(x2, 316, 5, 0, 7); c.fill(); c.fillStyle = "#e9f1f8"; c.fillText(chu2, x2 + 12, 316);
  }
  function veDoThi() {
    const tMax = tCuoi(), ly = [];
    for (let i = 0; i <= 200; i++) { const tt = tMax * i / 200; ly.push([tt, P.nConLai(N0, chat.T, tt)]); }
    const day = [{ kieu: "duong", diem: ly, mau: "#0b7a75", net: [6, 4] }, { kieu: "diem", diem: diem, mau: "#e8742a", r: 2 }];
    MP.nenDoThi(ctxDt, 640, 300);
    const dv1 = dv(), ham = MP.doThi(ctxDt, { x: 60, y: 16, w: 560, h: 245 }, { xMin: 0, xMax: tMax, yMin: 0, yMax: N0, tenX: "t (" + dv1 + ")", tenY: "N", soLeX: tMax < 10 ? 1 : 0 }, day);
    if (!chat.biMat) {
      ctxDt.strokeStyle = "#9fb3c8"; ctxDt.setLineDash([2, 3]);
      [1, 2, 3].forEach(function (k) { const x = ham.X(k * chat.T); ctxDt.beginPath(); ctxDt.moveTo(x, 16); ctxDt.lineTo(x, 261); ctxDt.stroke(); ctxDt.fillStyle = "#5b6877"; ctxDt.textAlign = "center"; ctxDt.fillText(k + "T", x, 284); });
      ctxDt.setLineDash([]);
    }
    ctxDt.textAlign = "right"; ctxDt.font = "12px 'Be Vietnam Pro', Arial";
    ctxDt.fillStyle = "#0b7a75"; ctxDt.fillText("– –  " + MP.t("lí thuyết", "theory") + "  N₀·2^(−t/T)", 612, 30);
    ctxDt.fillStyle = "#e8742a"; ctxDt.fillText("●  " + MP.t("mô phỏng", "simulation"), 612, 48);
  }
  function soLieu() {
    const n = soCon(), o = $("so-lieu"); o.textContent = "";
    const H = P.lambda(chat.T) * n, dv1 = dv();
    [["t", MP.so(t, chat.T < 10 ? 2 : 0) + " " + dv1], ["N", String(n)], [MP.t("Đã phân rã", "Decayed"), String(N0 - n)], ["N/N₀", MP.so(n / N0 * 100, 1) + " %"],
      ["H = λN", chat.biMat ? "?" : MP.so(H, H < 1 ? 3 : 1) + " " + (dv1 === "days" ? "decays/day" : dv1 === "years" ? "decays/year" : "phân rã/" + dv1)]].forEach(function (k) {
      const d = document.createElement("div"), s = document.createElement("small"), b = document.createElement("b");
      s.textContent = k[0]; b.textContent = k[1]; d.appendChild(s); d.appendChild(b); o.appendChild(d);
    });
  }
  function ghiMoc() {
    if (chat.biMat) return;
    while (moc <= 4 && t >= moc * chat.T * (1 - 1e-9)) { hang.push({ k: moc, n: soCon() }); moc++; veBang(); }
  }
  function veBang() {
    $("bang").textContent = "";
    hang.forEach(function (h) {
      const tr = document.createElement("tr");
      [(chat.biMat ? h.k + "T" : h.k + "T = " + MP.so(h.k * chat.T, chat.T < 10 ? 2 : 0) + " " + dv()), String(h.n), MP.so(P.nConLai(N0, chat.T, h.k * chat.T), 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      $("bang").appendChild(tr);
    });
  }
  function vong(now) {
    if (chay && truoc !== null) {
      // chia nhỏ bước để đồ thị mịn; mỗi bước dùng xác suất chính xác 1 − e^(−λΔt)
      const buoc = Math.min(0.05, (now - truoc) / 1000) * +$("toc").value * chat.T;
      const tDung = tCuoi(), b = Math.min(buoc, tDung - t);
      // ghi mốc đúng lúc t = kT: dừng bước tại mốc nếu bước vượt qua mốc
      const mocKe = moc <= 4 && !chat.biMat ? moc * chat.T : Infinity, b2 = Math.min(b, mocKe - t);
      P.buoc(conLai, chat.T, b2); t += b2;
      if (t - diem[diem.length - 1][0] >= tCuoi() / 250 || t >= tDung - 1e-12) diem.push([t, soCon()]);
      ghiMoc();
      if (t >= tDung - 1e-12) { chay = false; datNut(); }
    }
    truoc = now;
    veMau(); veDoThi(); soLieu();
    requestAnimationFrame(vong);
  }

  $("chay").addEventListener("click", function () { if (t >= tCuoi() - 1e-12) lai(); chay = !chay; datNut(); });
  $("lai").addEventListener("click", lai);
  $("chat").addEventListener("change", lai);
  $("n0").addEventListener("change", lai);
  $("tt-kiem").addEventListener("click", function () {
    const v = parseFloat(String($("tt-T").value).replace(",", ".")), kq = $("tt-kq"); kq.textContent = "";
    const s = document.createElement("span");
    if (!isFinite(v)) { s.className = "sai"; s.textContent = "?"; }
    else if (Math.abs(v - X.T) / X.T <= 0.1) { s.className = "dung"; s.textContent = "✓ T = " + MP.so(X.T, 1) + " " + (MP.ngu() === "en" ? "days" : "ngày"); }
    else { s.className = "sai"; s.textContent = "✗ " + (v > X.T ? MP.t("Lớn quá", "Too large") : MP.t("Nhỏ quá", "Too small")) + " – " + MP.t("tìm t lúc N = N₀/2 trên đồ thị", "find t when N = N₀/2 on the graph"); }
    kq.appendChild(s);
  });
  MP.khiDoiNgu(function () { datNut(); veBang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 330); ctxDt = MP.ve(dt, 640, 300); });
  lai();
  requestAnimationFrame(vong);
})();
