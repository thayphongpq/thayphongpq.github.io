/* Hình Chladni – cát trên tấm kim loại rung xếp theo đường nút của sóng dừng (Vật lí 11, Bài 13: sóng dừng; Bài 6: cộng hưởng). Tự viết cho Góc Lý - Tin.
   Tấm vuông được loa kích thích rung. Mỗi kiểu dao động riêng (n, m) có dạng Z = cos(nπx)cos(mπy) − cos(mπx)cos(nπy) và tần số riêng f = 62·(n² + m²) Hz (ước lượng).
   Tần số loa gần tần số riêng thì tấm cộng hưởng, biên độ lớn. Hạt cát ở chỗ rung mạnh bị hất đi, dồn về nơi không rung (đường nút). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 420, N = 3200, L = 340, X0 = 40, Y0 = 50;
  const KIEU = [[1, 2], [1, 3], [2, 3], [1, 4], [2, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [3, 6], [5, 6], [2, 7]];
  KIEU.forEach(function (k) { k.push(62 * (k[0] * k[0] + k[1] * k[1])); });
  const cv = $("cv"), cd = $("cd");
  let ctx = MP.ve(cv, W, H), ctd = MP.ve(cd, 640, 240), truoc = performance.now();
  const cat = []; function rai() { cat.length = 0; for (let i = 0; i < N; i++) cat.push([Math.random(), Math.random()]); }
  const f = function () { return +$("tan-so").value; };
  function gan() { // kiểu dao động gần nhất và biên độ cộng hưởng
    let tot = KIEU[0], bd = 0;
    KIEU.forEach(function (k) { const a = 1 / (1 + Math.pow((f() - k[2]) / (0.025 * k[2]), 2)); if (a > bd) { bd = a; tot = k; } });
    return { k: tot, a: bd };
  }
  const Z = function (k, x, y) { const n = k[0], m = k[1]; return Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y) - Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y); };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  function lap(t) {
    const h = Math.min(0.04, (t - truoc) / 1000); truoc = t;
    const g = gan(), buoc = g.a * 0.03 * h * 30;
    if (g.a > 0.05) cat.forEach(function (p) { const z = Math.abs(Z(g.k, p[0], p[1])); if (z > 0.02) { p[0] += (Math.random() - 0.5) * buoc * z; p[1] += (Math.random() - 0.5) * buoc * z; if (p[0] < 0) p[0] = -p[0]; if (p[0] > 1) p[0] = 2 - p[0]; if (p[1] < 0) p[1] = -p[1]; if (p[1] > 1) p[1] = 2 - p[1]; } });
    ve(g); capNhat(g);
    requestAnimationFrame(lap);
  }
  function ve(g) {
    const c = ctx;
    const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#1f2a3a"); gr.addColorStop(1, "#111822"); c.fillStyle = gr; c.fillRect(0, 0, W, H);
    // tấm kim loại
    const rung = g.a > 0.05 ? g.a * 1.5 * Math.sin(performance.now() / 8) : 0;
    c.save(); c.translate(rung, 0);
    const gk = c.createLinearGradient(X0, Y0, X0 + L, Y0 + L); gk.addColorStop(0, "#2b2f36"); gk.addColorStop(0.5, "#3b4250"); gk.addColorStop(1, "#23272e");
    c.fillStyle = gk; c.fillRect(X0, Y0, L, L); c.strokeStyle = "#868e96"; c.lineWidth = 2; c.strokeRect(X0, Y0, L, L); c.lineWidth = 1;
    c.fillStyle = "#f4d58d"; cat.forEach(function (p) { c.fillRect(X0 + p[0] * L, Y0 + p[1] * L, 1.6, 1.6); });
    c.fillStyle = "#adb5bd"; c.beginPath(); c.arc(X0 + L / 2, Y0 + L / 2, 5, 0, 7); c.fill();
    c.restore();
    // máy phát tần số
    MP.bong(c, .5); c.fillStyle = "#0b0f14"; c.beginPath(); c.roundRect(420, 60, 200, 86, 10); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#495057"; c.stroke();
    c.fillStyle = "#63e6be"; c.font = "700 30px 'Consolas', 'Courier New', monospace"; c.textAlign = "right"; c.fillText(chu(f(), 0) + " Hz", 606, 104);
    c.fillStyle = "#adb5bd"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Máy phát tần số → loa", "Signal generator → speaker"), 432, 132, 176);
    // thanh biên độ
    c.fillStyle = "#e9ecef"; c.font = "13px 'Be Vietnam Pro', Arial"; c.fillText(MP.t("Biên độ rung", "Vibration amplitude"), 420, 178);
    c.fillStyle = "#343a40"; c.fillRect(420, 186, 200, 14); c.fillStyle = g.a > 0.6 ? "#fa5252" : "#fcc419"; c.fillRect(420, 186, 200 * g.a, 14);
    c.fillStyle = "#e9ecef"; c.fillText(MP.t("Kiểu dao động", "Mode") + " (n, m) = (" + g.k[0] + ", " + g.k[1] + ")", 420, 226);
    c.fillText(MP.t("Tần số riêng", "Natural frequency") + ": " + chu(g.k[2], 0) + " Hz", 420, 248);
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Hình Chladni", "Chladni figures"), w = c.measureText(ten).width + 28;
    c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    c.fillStyle = "#ced4da"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Cát dồn về đường nút: nơi tấm không rung.", "Sand gathers on the nodal lines, where the plate does not move."), 420, 290, 210);
  }
  function veDo() { // đường cộng hưởng: biên độ theo tần số
    const c = ctd; MP.nenDoThi(c, 640, 240);
    const d = []; for (let x = 100; x <= 3300; x += 5) { let a = 0; KIEU.forEach(function (k) { a = Math.max(a, 1 / (1 + Math.pow((x - k[2]) / (0.025 * k[2]), 2))); }); d.push([x, a]); }
    MP.doThi(c, { x: 60, y: 16, w: 556, h: 180 }, { xMin: 100, xMax: 3300, yMin: 0, yMax: 1.1, tenX: "f (Hz)", tenY: MP.t("biên độ", "amplitude"), soLeX: 0, soLeY: 1 },
      [{ diem: d, mau: "#1971c2", day: 2 }, { diem: [[f(), 0], [f(), 1.1]], mau: "#e8590c", day: 1.5, net: [5, 4] }]);
    c.fillStyle = "#495057"; c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Mỗi đỉnh là một tần số riêng của tấm. Vạch cam: tần số loa.", "Each peak is a natural frequency of the plate. Orange line: speaker frequency."), 64, 230, 560);
  }
  function capNhat(g) {
    $("tan-so-ra").textContent = chu(f(), 0) + " Hz";
    const o = function (nhan, gt) { return "<div><small>" + nhan + "</small><b>" + gt + "</b></div>"; };
    $("so-lieu").innerHTML = o(hai("Kiểu dao động gần nhất", "Nearest mode"), "(" + g.k[0] + ", " + g.k[1] + ")") + o(hai("Tần số riêng", "Natural frequency"), chu(g.k[2], 0) + " Hz") + o(hai("Biên độ", "Amplitude"), chu(g.a * 100, 0) + " %");
    $("kq").innerHTML = g.a > 0.6 ? hai("Cộng hưởng: tần số loa gần đúng tần số riêng " + chu(g.k[2], 0) + " Hz, tấm rung mạnh, trên tấm hình thành sóng dừng. Cát bị hất khỏi chỗ bụng sóng và dồn về các đường nút.", "Resonance: the speaker frequency is close to the natural frequency " + chu(g.k[2], 0) + " Hz, the plate vibrates strongly and a standing wave forms on it. Sand is thrown off the antinodes and gathers on the nodal lines.")
      : g.a > 0.1 ? hai("Gần cộng hưởng: tấm rung vừa phải, hình cát hình thành chậm. Chỉnh tần số thêm một chút.", "Near resonance: the plate vibrates a little and the pattern forms slowly. Adjust the frequency a bit more.")
      : hai("Tần số loa xa các tần số riêng nên tấm gần như không rung, cát đứng yên. Kéo thanh trượt hoặc bấm một kiểu dao động.", "The speaker frequency is far from every natural frequency, so the plate hardly moves and the sand stays still. Move the slider or pick a mode.");
  }
  const nut = $("cac-kieu");
  KIEU.forEach(function (k) { const b = document.createElement("button"); b.type = "button"; b.className = "nut nut--phu"; b.textContent = chu(k[2], 0) + " Hz"; b.addEventListener("click", function () { $("tan-so").value = k[2]; veDo(); }); nut.appendChild(b); });
  $("tan-so").addEventListener("input", veDo);
  $("rai").addEventListener("click", rai);
  MP.khiDoiNgu(function () { veDo(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctd = MP.ve(cd, 640, 240); veDo(); });
  rai(); veDo(); requestAnimationFrame(lap);
})();
