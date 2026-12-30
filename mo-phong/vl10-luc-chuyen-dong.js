/* Lực và chuyển động: 8 tình huống ΣF = ma (Vật lí 10, Bài 15–20). Phần vật lí ở loi/luc-chuyen-dong.js.
   Mũi tên lực vẽ đúng tỉ lệ trong từng tình huống (thước tỉ lệ ở góc trên). */
(function () {
  "use strict";
  const L = window.LucCD, g = L.g, $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 380, YD = 300, cv = $("cv");
  const ctx = MP.ve(cv, W, H);
  const MAU = { P: "#c8441b", N: "#2a64a0", ms: "#d98a00", F: "#0b7a75", T: "#7a4fb0" };
  const tt = function (vi, en) { return nguGiai === "en" ? en : vi; };
  const so = function (x, n) { return MP.so(x, n == null ? 2 : n); };
  let nguGiai = "vi", chon = 0, dangChay = false, xong = false, t0 = 0, tHien = 0, kTiLe = 4;

  /* ---------- vẽ chung ---------- */
  function vat(c, x, y, w, h, mau, nhan) {
    MP.bong(c, .8); const gr = c.createLinearGradient(0, y, 0, y + h);
    gr.addColorStop(0, mau[0]); gr.addColorStop(1, mau[1]); c.fillStyle = gr;
    c.beginPath(); c.roundRect(x, y, w, h, 6); c.fill(); MP.bong(c, 0);
    if (nhan) { c.fillStyle = "#fff"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(nhan, x + w / 2, y + h / 2 + 5); }
  }
  const XANH = ["#3d7fc1", "#1d4f80"], CAM = ["#f07a4f", "#a3320f"], XAM = ["#8a96a3", "#4f5b68"];
  /* Mũi tên lực: gốc (x, y), hướng góc goc (độ, 0 = sang phải, 90 = lên), độ lớn F (N). */
  function luc(c, x, y, goc, F, mau, nhan, lech) {
    if (F < 1e-6) return;
    const L2 = F * kTiLe, r = goc * Math.PI / 180, dx = Math.cos(r) * L2, dy = -Math.sin(r) * L2;
    c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y + dy); c.stroke();
    const a = Math.atan2(dy, dx), s = Math.min(12, 4 + L2 * .25);
    c.beginPath(); c.moveTo(x + dx, y + dy); c.lineTo(x + dx - s * Math.cos(a - .4), y + dy - s * Math.sin(a - .4)); c.lineTo(x + dx - s * Math.cos(a + .4), y + dy - s * Math.sin(a + .4)); c.closePath(); c.fill();
    c.lineWidth = 1;
    if (nhan) {
      c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      const w = c.measureText(nhan).width + 6, ngang = Math.abs(dx) > Math.abs(dy);
      let tx, ty;
      if (lech) { tx = x + dx + lech[0]; ty = y + dy + lech[1] + (dy > 0 ? 16 : dy < 0 ? -6 : 0); }
      else if (ngang) { tx = x + dx + (dx > 0 ? 1 : -1) * (w / 2 + 6); ty = y + dy + 5; }
      else { tx = x + dx + (dx >= 0 ? 34 : -34); ty = y + dy + (dy > 0 ? 16 : dy < 0 ? -6 : 0); }
      tx = Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, tx)); ty = Math.max(14, Math.min(H - 6, ty));
      c.fillStyle = "rgba(255,255,255,.8)"; c.fillRect(tx - w / 2, ty - 12, w, 16);
      c.fillStyle = mau; c.fillText(nhan, tx, ty);
    }
  }
  function nhanLuc(ten, F) { return ten + " = " + so(F, F >= 100 ? 0 : 1) + " N"; }
  /* Chọn tỉ lệ px/N để lực lớn nhất dài khoảng dai px; vẽ thước tỉ lệ. */
  function tiLe(c, Fmax, dai) {
    const buoc = [1, 2, 5, 10, 20, 50, 100, 200, 500];
    kTiLe = (dai || 110) / Math.max(Fmax, 1);
    let mot = buoc.find(function (b) { return b * kTiLe >= 40; }) || 500;
    c.fillStyle = "#17283b"; c.fillRect(W - 20 - mot * kTiLe, 22, mot * kTiLe, 3);
    c.font = "12px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.fillText(MP.t("Tỉ lệ", "Scale") + " " + mot + " N", W - 20, 18);
  }
  function san(c, cuon) {
    MP.nen(c, W, H, YD);
    c.fillStyle = "rgba(255,255,255,.25)";
    const k = ((cuon || 0) * 60) % 60;
    for (let x = -k; x < W; x += 60) c.fillRect(x, YD + 10, 30, 4);
  }
  function chu(c, dong, x, y) {
    c.fillStyle = "#17283b"; c.font = "600 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    dong.forEach(function (d, i) { c.fillText(d, x, y + i * 19); });
  }

  /* ---------- 8 tình huống ---------- */
  const TH = [
    { vi: "Áp lực", en: "Normal force", sub: ["Đặt thêm tấm 1 kg", "Add 1 kg plates"],
      dk: [["m", "Khối lượng vật", "Mass of block", 1, 5, .5, 2, "kg"], ["n", "Số tấm 1 kg đặt thêm", "Number of 1 kg plates", 0, 5, 1, 0, ""]],
      tinh: function (v) { return L.apLuc(v.m, v.n); }, dong: false,
      ve: function (c, v, s) {
        san(c); tiLe(c, Math.max(s.P, 40), 120);
        // vật đặt trên cân bàn điện tử: số chỉ của cân bằng áp lực vật nén lên mặt cân (= N)
        const cx = 230, w = 120, h = 44, yc = YD - 20, x = cx - w / 2, y = yc - h;
        const gc = c.createLinearGradient(0, yc, 0, YD); gc.addColorStop(0, "#c9d3dc"); gc.addColorStop(1, "#7d8996");
        c.fillStyle = gc; c.beginPath(); c.roundRect(cx - 95, yc, 190, 20, 3); c.fill();
        c.fillStyle = "#16202b"; c.beginPath(); c.roundRect(cx + 22, yc + 3, 66, 14, 2); c.fill();
        c.fillStyle = "#9fe8a8"; c.font = "600 11px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(so(s.N, 1) + " N", cx + 84, yc + 14);
        vat(c, x, y, w, h, XANH, so(v.m, 1) + " kg");
        for (let i = 0; i < v.n; i++) vat(c, x + 10, y - 12 * (i + 1), w - 20, 11, XAM);
        // sơ đồ lực: coi vật là chất điểm, các lực vẽ đúng tỉ lệ
        const fx = 470, fy = 160;
        c.fillStyle = "rgba(255,255,255,.9)"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Sơ đồ lực (bên trên)", "Force diagram (above)"), fx, YD + 40);
        luc(c, fx, fy, -90, s.P, MAU.P, null); luc(c, fx, fy, 90, s.N, MAU.N, null);
        c.fillStyle = "#17283b"; c.beginPath(); c.arc(fx, fy, 4, 0, 2 * Math.PI); c.fill();
        c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
        c.fillStyle = MAU.N; c.fillText(nhanLuc("N", s.N), fx + 12, fy - s.N * kTiLe / 2);
        c.fillStyle = MAU.P; c.fillText(nhanLuc("P", s.P), fx + 12, fy + s.P * kTiLe / 2 + 5);
        chu(c, [MP.t("Vật đứng yên: N = P = (m + n)g", "At rest: N = P = (m + n)g")], 20, 40);
      },
      giai: function (v, s) { return ["P = (m + n)g = (" + so(v.m, 1) + " + " + v.n + ")·9,8 = " + so(s.P) + " N",
        tt("Vật đứng yên nên ΣF = 0: N = P = ", "The block is at rest, so ΣF = 0: N = P = ") + so(s.N) + " N"]; } },

    { vi: "Kéo trên sàn", en: "Pull on a floor", sub: ["Có ma sát trượt", "With kinetic friction"],
      dk: [["m", "Khối lượng vật", "Mass", 1, 5, .5, 2, "kg"], ["F", "Lực kéo (1,5 s rồi thả)", "Pull (for 1.5 s, then released)", 0, 30, 1, 12, "N"], ["mu", "Hệ số ma sát μ", "Friction coefficient μ", 0, .6, .05, .3, ""]],
      tinh: function (v) { return L.keoNgang(v.m, v.F, v.mu); }, dong: true,
      ve: function (c, v, s, t) {
        const T1 = 1.5, a1 = s.a, a2 = -L.hamNgang(v.mu);
        let x, vv, keo = t < T1;
        if (keo) { x = a1 * t * t / 2; vv = a1 * t; }
        else { const v1 = a1 * T1, tt = t - T1, tDung = a2 < 0 ? -v1 / a2 : Infinity, u = Math.min(tt, tDung); x = a1 * T1 * T1 / 2 + v1 * u + a2 * u * u / 2; vv = v1 + a2 * u; }
        if (s.dungYen) vv = 0;
        san(c, x); tiLe(c, Math.max(v.F, v.m * g, 10), 85);
        const w = 90 + v.m * 6, h = 50, bx = W / 2 - w / 2, by = YD - h, cx = W / 2;
        vat(c, bx, by, w, h, XANH, so(v.m, 1) + " kg");
        if (keo) luc(c, bx + w, by + h / 2, 0, v.F, MAU.F, nhanLuc("F", v.F));
        const fms = keo ? s.Fms : (vv > 1e-6 ? v.mu * v.m * g : 0);
        luc(c, bx, YD - 4, 180, fms, MAU.ms, nhanLuc("Fms", fms));
        luc(c, cx - 20, by + h / 2, -90, s.P, MAU.P, nhanLuc("P", s.P), [-46, 0]);
        luc(c, cx + 20, by + h / 2, 90, s.N, MAU.N, nhanLuc("N", s.N), [46, 0]);
        const a = keo ? a1 : (vv > 1e-6 ? a2 : 0);
        chu(c, [MP.t(keo ? "Đang kéo" : "Đã thả lực kéo", keo ? "Pulling" : "Pull released") + "  ·  t = " + so(t, 1) + " s", "v = " + so(vv) + " m/s   a = " + so(a) + " m/s²"], 20, 40);
        return !keo && vv <= 1e-6 && t > T1 + .8;
      },
      giai: function (v, s) {
        const r = ["N = P = mg = " + so(s.N) + " N;  Fms = μN = " + so(v.mu * s.N) + " N"];
        if (s.dungYen) r.push(tt("F ≤ μN nên vật đứng yên: ma sát nghỉ cân bằng F = ", "F ≤ μN so the block stays put: static friction balances F = ") + so(v.F, 1) + " N");
        else r.push(tt("Khi kéo: a = (F − μmg)/m = ", "While pulling: a = (F − μmg)/m = ") + so(s.a) + " m/s²");
        r.push(tt("Sau khi thả: a = −μg = ", "After release: a = −μg = ") + so(-L.hamNgang(v.mu)) + tt(" m/s², vật chậm dần rồi dừng", " m/s², the block slows down and stops"));
        return r; } },

    { vi: "Mặt phẳng nghiêng", en: "Inclined plane", sub: ["a = g(sinθ − μcosθ)", "a = g(sinθ − μcosθ)"],
      dk: [["m", "Khối lượng vật", "Mass", 1, 5, .5, 2, "kg"], ["th", "Góc nghiêng θ", "Angle θ", 10, 50, 1, 30, "°"], ["mu", "Hệ số ma sát μ (0 = nhẵn)", "Friction μ (0 = smooth)", 0, .6, .05, 0, ""]],
      tinh: function (v) { return L.mpNghieng(v.m, v.th, v.mu); }, dong: true,
      ve: function (c, v, s, t) {
        MP.nen(c, W, H, YD); tiLe(c, s.P, 85);
        const r = v.th * Math.PI / 180, x0 = 90, dai = 470, xA = x0 + dai * Math.cos(r) > W - 30 ? (W - 30 - x0) / Math.cos(r) : dai;
        const xd = x0 + xA * Math.cos(r), yd = YD - xA * Math.sin(r);
        c.fillStyle = "#c99a63"; c.beginPath(); c.moveTo(x0, YD); c.lineTo(xd, YD); c.lineTo(xd, yd); c.closePath(); c.fill();
        c.strokeStyle = "#17283b"; c.beginPath(); c.arc(x0, YD, 40, -r, 0); c.stroke(); c.fillStyle = "#17283b"; c.font = "13px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText("θ = " + v.th + "°", x0 + 46, YD - 8);
        const p0 = xA * 0.7; let d = s.a * t * t / 2 * 60; const dMax = p0 - 70;
        const het = d >= dMax; d = Math.min(d, dMax);
        const pos = p0 - d; // khoảng cách từ chân dốc tới tâm đáy vật, theo mặt dốc
        const cx0 = x0 + pos * Math.cos(r), cy0 = YD - pos * Math.sin(r);
        c.save(); c.translate(cx0, cy0); c.rotate(-r); vat(c, -35, -40, 70, 40, XANH, so(v.m, 1) + " kg"); c.restore();
        const gx = cx0 - Math.sin(r) * 20, gy = cy0 - Math.cos(r) * 20; // tâm vật
        luc(c, gx, gy, -90, s.P, MAU.P, nhanLuc("P", s.P), [-48, 4]);
        luc(c, gx + 8 * Math.cos(r), gy - 8 * Math.sin(r), 90 - v.th, s.N, MAU.N, nhanLuc("N", s.N));
        luc(c, cx0 + 30 * Math.cos(r), cy0 - 30 * Math.sin(r), v.th, s.Fms, MAU.ms, s.Fms > 0 ? nhanLuc("Fms", s.Fms) : "");
        chu(c, [s.dungYen ? MP.t("tanθ ≤ μ: vật đứng yên", "tanθ ≤ μ: the block stays put") : "a = " + so(s.a) + " m/s²  ·  v = " + so(s.a * Math.min(t, Math.sqrt(2 * dMax / 60 / Math.max(s.a, 1e-9)))) + " m/s"], 20, 40);
        return het && t > .1;
      },
      giai: function (v, s) { return ["N = mg·cosθ = " + so(s.N) + " N;  P·sinθ = " + so(s.Px) + " N",
        s.dungYen ? tt("P·sinθ ≤ μN nên vật đứng yên, ma sát nghỉ = P·sinθ", "P·sinθ ≤ μN so the block stays put; static friction = P·sinθ") : "a = g(sinθ − μcosθ) = " + so(s.a) + " m/s²"]; } },

    { vi: "Kéo xiên", en: "Angled pull", sub: ["N = mg − F·sinα", "N = mg − F·sinα"],
      dk: [["m", "Khối lượng vật", "Mass", 1, 5, .5, 2, "kg"], ["F", "Lực kéo F", "Pull F", 0, 30, 1, 12, "N"], ["al", "Góc α so với phương ngang", "Angle α above horizontal", 0, 60, 5, 30, "°"], ["mu", "Hệ số ma sát μ", "Friction μ", 0, .6, .05, .3, ""]],
      tinh: function (v) { return L.keoXien(v.m, v.F, v.al, v.mu); }, dong: true,
      ve: function (c, v, s, t) {
        const x = s.a * t * t / 2; san(c, x); tiLe(c, Math.max(s.P, v.F), 85);
        const w = 100, h = 50, bx = W / 2 - w / 2 - 40, by = YD - h, cx = bx + w / 2;
        vat(c, bx, by, w, h, XANH, so(v.m, 1) + " kg");
        luc(c, bx + w, by + 14, v.al, v.F, MAU.F, nhanLuc("F", v.F));
        if (v.al > 0 && v.F > 0) { c.setLineDash([5, 4]); c.strokeStyle = MAU.F; c.beginPath(); c.moveTo(bx + w, by + 14); c.lineTo(bx + w + s.Fx * kTiLe, by + 14); c.stroke(); c.setLineDash([]); }
        luc(c, bx, YD - 4, 180, s.Fms, MAU.ms, nhanLuc("Fms", s.Fms));
        luc(c, cx - 20, by + h / 2, -90, s.P, MAU.P, nhanLuc("P", s.P), [-46, 0]);
        luc(c, cx + 20, by + h / 2, 90, s.N, MAU.N, nhanLuc("N", s.N), [46, 0]);
        chu(c, [s.dungYen ? MP.t("F·cosα ≤ μN: vật đứng yên", "F·cosα ≤ μN: the block stays put") : "a = " + so(s.a) + " m/s²  ·  v = " + so(s.a * t) + " m/s"], 20, 40);
        return t > 4;
      },
      giai: function (v, s) { return ["N = mg − F·sinα = " + so(s.P) + " − " + so(s.Fy) + " = " + so(s.N) + " N",
        s.dungYen ? tt("F·cosα = ", "F·cosα = ") + so(s.Fx) + " N ≤ μN = " + so(v.mu * s.N) + tt(" N: đứng yên", " N: at rest") : "a = (F·cosα − μN)/m = (" + so(s.Fx) + " − " + so(s.Fms) + ")/" + so(v.m, 1) + " = " + so(s.a) + " m/s²"]; } },

    { vi: "Hai vật nối dây", en: "Two blocks on a string", sub: ["Lực căng dây T", "String tension T"],
      dk: [["m1", "Khối lượng vật sau m₁", "Rear mass m₁", .5, 4, .5, 1, "kg"], ["m2", "Khối lượng vật trước m₂", "Front mass m₂", .5, 4, .5, 2, "kg"], ["F", "Lực kéo F (kéo vật trước)", "Pull F (on front block)", 0, 30, 1, 9, "N"], ["mu", "Hệ số ma sát μ", "Friction μ", 0, .4, .05, 0, ""]],
      tinh: function (v) { return L.haiVat(v.m1, v.m2, v.F, v.mu); }, dong: true,
      ve: function (c, v, s, t) {
        const x = s.a * t * t / 2; san(c, x); tiLe(c, Math.max(v.F, 5), 100);
        const h = 46, w1 = 70 + v.m1 * 8, w2 = 70 + v.m2 * 8, x1 = 70, x2 = x1 + w1 + 110;
        c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(x1 + w1, YD - h / 2); c.lineTo(x2, YD - h / 2); c.stroke(); c.lineWidth = 1;
        vat(c, x1, YD - h, w1, h, XANH, "m₁ = " + so(v.m1, 1)); vat(c, x2, YD - h, w2, h, CAM, "m₂ = " + so(v.m2, 1));
        luc(c, x2 + w2, YD - h / 2, 0, v.F, MAU.F, nhanLuc("F", v.F));
        luc(c, x1 + w1, YD - h / 2 - 8, 0, s.T, MAU.T, nhanLuc("T", s.T), [0, -12]);
        luc(c, x2, YD - h / 2 + 8, 180, s.T, MAU.T, nhanLuc("T", s.T), [0, 30]);
        if (v.mu > 0) { luc(c, x1, YD - 4, 180, s.dungYen ? 0 : s.Fms1, MAU.ms, s.dungYen ? "" : nhanLuc("Fms₁", s.Fms1), [0, 30]); luc(c, x2, YD - 4, 180, s.dungYen ? 0 : s.Fms2, MAU.ms, "", null); }
        chu(c, [MP.t("Hai vật cùng gia tốc", "Shared acceleration") + ": a = " + so(s.a) + " m/s²", "T = " + so(s.T) + " N"], 20, 40);
        return t > 4;
      },
      giai: function (v, s) { return ["a = (F − μ(m₁ + m₂)g)/(m₁ + m₂) = " + so(s.a) + " m/s²",
        tt("Xét riêng m₁: T − μm₁g = m₁a ⇒ T = ", "Block m₁ alone: T − μm₁g = m₁a ⇒ T = ") + so(s.T) + " N",
        tt("Để ý: T = F·m₁/(m₁ + m₂) không phụ thuộc μ (khi hai vật trượt).", "Note: T = F·m₁/(m₁ + m₂) does not depend on μ (while sliding).")]; } },

    { vi: "Máy Atwood", en: "Atwood machine", sub: ["Hai vật qua ròng rọc", "Two masses over a pulley"],
      dk: [["m1", "Khối lượng vật trái m₁", "Left mass m₁", .5, 5, .5, 2, "kg"], ["m2", "Khối lượng vật phải m₂", "Right mass m₂", .5, 5, .5, 3, "kg"]],
      tinh: function (v) { return L.atwood(v.m1, v.m2); }, dong: true,
      ve: function (c, v, s, t) {
        MP.nen(c, W, H, 340); tiLe(c, Math.max(s.P1, s.P2), 90);
        const px = W / 2, py = 60, R = 40, dMax = 110;
        let d = s.a * t * t / 2 * 80; const het = Math.abs(d) >= dMax; d = Math.max(-dMax, Math.min(dMax, d));
        c.fillStyle = "#5b6877"; c.fillRect(px - 4, 20, 8, py - 20); c.fillRect(px - 120, 16, 240, 6);
        const gr = c.createRadialGradient(px - 8, py - 8, 2, px, py, R); gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#6b7682");
        c.fillStyle = gr; c.beginPath(); c.arc(px, py, R, 0, 7); c.fill();
        const y1 = 170 - d, y2 = 170 + d, h1 = 30 + v.m1 * 8, h2 = 30 + v.m2 * 8;
        c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(px - R, py); c.lineTo(px - R, y1); c.moveTo(px + R, py); c.lineTo(px + R, y2); c.stroke(); c.lineWidth = 1;
        vat(c, px - R - 32, y1, 64, h1, XANH, so(v.m1, 1) + " kg"); vat(c, px + R - 32, y2, 64, h2, CAM, so(v.m2, 1) + " kg");
        luc(c, px - R - 32, y1 + 2, 90, s.T, MAU.T, nhanLuc("T", s.T), [-40, 0]);
        luc(c, px + R + 32, y2 + 2, 90, s.T, MAU.T, nhanLuc("T", s.T), [40, 0]);
        luc(c, px - R, y1 + h1, -90, s.P1, MAU.P, nhanLuc("P₁", s.P1), [-48, 0]);
        luc(c, px + R, y2 + h2, -90, s.P2, MAU.P, nhanLuc("P₂", s.P2), [48, 0]);
        chu(c, ["a = " + so(Math.abs(s.a)) + " m/s²", "T = " + so(s.T) + " N"], 20, 40);
        return (het || s.a === 0) && t > .5;
      },
      giai: function (v, s) { return ["a = |m₂ − m₁|·g/(m₁ + m₂) = " + so(Math.abs(s.a)) + " m/s²",
        "T = 2m₁m₂g/(m₁ + m₂) = " + so(s.T) + " N",
        s.a > 0 ? tt("m₂ nặng hơn nên đi xuống.", "m₂ is heavier, so it goes down.") : s.a < 0 ? tt("m₁ nặng hơn nên đi xuống.", "m₁ is heavier, so it goes down.") : tt("Hai vật bằng nhau: cân bằng.", "Equal masses: balanced.")]; } },

    { vi: "Thang máy", en: "Lift (elevator)", sub: ["Cân chỉ N = m(g + a)", "Scale reads N = m(g + a)"],
      dk: [["m", "Khối lượng người", "Rider's mass", 40, 80, 5, 60, "kg"], ["a", "Độ lớn gia tốc thang", "Lift acceleration (size)", 0, 3, .5, 2, "m/s²"]],
      tinh: function (v) { return L.thangMay(v.m, v.a); }, dong: true,
      ve: function (c, v, s, t) {
        const chu2 = 7, tt = t % chu2; let a, pha;
        if (tt < 2) { a = v.a; pha = MP.t("Đi lên nhanh dần", "Speeding up, going up"); }
        else if (tt < 4) { a = 0; pha = MP.t("Đi lên đều", "Steady speed, going up"); }
        else if (tt < 6) { a = -v.a; pha = MP.t("Đi lên chậm dần", "Slowing down, going up"); }
        else { a = 0; pha = MP.t("Đứng yên", "At rest"); }
        const q = tt < 2 ? v.a * tt * tt / 2 : tt < 4 ? 2 * v.a + 2 * v.a * (tt - 2) : tt < 6 ? 6 * v.a + 2 * v.a * (tt - 4) - v.a * (tt - 4) * (tt - 4) / 2 : 8 * v.a;
        const st = L.thangMay(v.m, a); MP.nen(c, W, H); tiLe(c, L.thangMay(80, 3).N, 120);
        c.fillStyle = "#cfd9e4"; c.fillRect(250, 0, 200, H);
        c.fillStyle = "#b5c2d0"; for (let y = -40 + (q * 6) % 40; y < H; y += 40) c.fillRect(250, y, 200, 2);
        const kx = 270, ky = 70, kw = 160, kh = 260;
        MP.bong(c); c.fillStyle = "#eef3f8"; c.fillRect(kx, ky, kw, kh); MP.bong(c, 0); c.strokeStyle = "#4f5b68"; c.lineWidth = 3; c.strokeRect(kx, ky, kw, kh); c.lineWidth = 1;
        c.fillStyle = "#4f5b68"; c.fillRect(kx + kw / 2 - 2, 0, 4, ky);
        c.fillStyle = "#22364d"; c.fillRect(kx + 40, ky + kh - 22, 80, 14);
        c.fillStyle = "#ffd84d"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(so(st.N / g, 1) + " kg", kx + 80, ky + kh - 11);
        const nx = kx + 80, ny = ky + kh - 22; vat(c, nx - 20, ny - 110, 40, 110, ["#8fb39a", "#4d7058"]);
        c.fillStyle = "#f0c9a8"; c.beginPath(); c.arc(nx, ny - 124, 15, 0, 7); c.fill();
        luc(c, nx - 34, ny - 55, -90, st.P, MAU.P, nhanLuc("P", st.P), [-56, 0]);
        luc(c, nx + 34, ny, 90, st.N, MAU.N, nhanLuc("N", st.N), [56, 20]);
        chu(c, [pha, "a = " + (a > 0 ? "+" : "") + so(a, 1) + " m/s²", MP.t("Cân chỉ", "Scale reads") + ": " + so(st.N, 0) + " N"], 20, 40);
        return false;
      },
      giai: function (v) { const u = L.thangMay(v.m, v.a), d = L.thangMay(v.m, -v.a);
        return [tt("Chọn chiều dương hướng lên: N − mg = ma ⇒ N = m(g + a)", "Take up as positive: N − mg = ma ⇒ N = m(g + a)"),
          tt("Lên nhanh dần: N = ", "Speeding up upwards: N = ") + so(u.N, 0) + " N;  " + tt("đều: N = ", "steady: N = ") + so(u.P, 0) + " N;  " + tt("lên chậm dần: N = ", "slowing upwards: N = ") + so(d.N, 0) + " N"]; } },

    { vi: "Ép vật vào tường", en: "Block against a wall", sub: ["F tối thiểu = mg/μ", "Minimum F = mg/μ"],
      dk: [["m", "Khối lượng vật", "Mass", .5, 3, .25, 1.5, "kg"], ["F", "Lực ép F", "Push F", 0, 60, 1, 30, "N"], ["mu", "Hệ số ma sát μ", "Friction μ", .2, .8, .05, .6, ""]],
      tinh: function (v) { return L.epTuong(v.m, v.F, v.mu); }, dong: true,
      ve: function (c, v, s, t) {
        MP.nen(c, W, H, 340); tiLe(c, Math.max(v.F, s.P, 10), 110);
        c.fillStyle = "#9aa7b4"; c.fillRect(120, 0, 40, 340); c.fillStyle = "#7d8996"; for (let y = 10; y < 340; y += 28) c.fillRect(120, y, 40, 2);
        let d = s.a * t * t / 2 * 60; const het = d >= 170; d = Math.min(d, 170);
        const bw = 70, bh = 70, bx = 160, by = 120 + d;
        vat(c, bx, by, bw, bh, XANH, so(v.m, 2) + " kg");
        luc(c, bx + bw + v.F * kTiLe, by + 18, 180, v.F, MAU.F, nhanLuc("F", v.F), [0, -14]);
        luc(c, bx + bw, by + bh - 16, 0, s.N, MAU.N, nhanLuc("N", s.N), [0, 34]);
        luc(c, bx + bw / 2, by + bh / 2, -90, s.P, MAU.P, nhanLuc("P", s.P), [52, 0]);
        luc(c, bx + 6, by, 90, s.Fms, MAU.ms, nhanLuc("Fms", s.Fms), [-44, 0]);
        chu(c, [s.dungYen ? MP.t("Vật đứng yên", "The block holds") : MP.t("Vật trượt xuống", "Sliding down") + ": a = " + so(s.a) + " m/s²", MP.t("F tối thiểu", "Minimum F") + " = mg/μ = " + so(s.Fmin, 1) + " N"], 300, 40);
        return het;
      },
      giai: function (v, s) { return ["N = F = " + so(v.F, 1) + " N;  " + tt("ma sát lớn nhất μN = ", "largest friction μN = ") + so(v.mu * v.F) + " N;  P = " + so(s.P) + " N",
        s.dungYen ? tt("μN ≥ P nên vật đứng yên.", "μN ≥ P so the block holds.") : "a = g − μF/m = " + so(s.a) + " m/s²",
        tt("Muốn giữ vật: F ≥ mg/μ = ", "To hold the block: F ≥ mg/μ = ") + so(s.Fmin, 1) + " N"]; } }
  ];

  /* ---------- giao diện ---------- */
  const hop = $("chon"), vungDk = $("dk"), vungGiai = $("giai");
  TH.forEach(function (th, i) {
    const b = document.createElement("button"); b.type = "button"; b.dataset.i = i;
    b.innerHTML = (i + 1) + ". <span class=\"vi\">" + th.vi + "</span><span class=\"en\">" + th.en + "</span><small>" + (th.sub[0] === th.sub[1] ? th.sub[0] : "<span class=\"vi\">" + th.sub[0] + "</span><span class=\"en\">" + th.sub[1] + "</span>") + "</small>"; // công thức giống nhau ở hai thứ tiếng thì ghi một lần
    b.addEventListener("click", function () { datTH(i); });
    hop.appendChild(b);
  });
  function gt() { const v = {}; TH[chon].dk.forEach(function (d) { v[d[0]] = +$("dk-" + d[0]).value; }); return v; }
  function ra(d, x) { return so(x, d[5] >= 1 ? 0 : d[5] >= .1 ? 1 : 2) + (d[7] ? " " + d[7] : ""); }
  function datTH(i) {
    chon = i; dangChay = false; xong = false; tHien = 0;
    Array.prototype.forEach.call(hop.children, function (b, k) { b.setAttribute("aria-pressed", k === i ? "true" : "false"); });
    vungDk.innerHTML = TH[i].dk.map(function (d) {
      return '<div class="dk-dong"><label for="dk-' + d[0] + '"><span><span class="vi">' + d[1] + '</span><span class="en">' + d[2] + '</span></span><output id="ra-' + d[0] + '"></output></label>' +
        '<input type="range" id="dk-' + d[0] + '" min="' + d[3] + '" max="' + d[4] + '" step="' + d[5] + '" value="' + d[6] + '"></div>';
    }).join("");
    TH[i].dk.forEach(function (d) { $("dk-" + d[0]).addEventListener("input", function () { tHien = 0; xong = false; capNhat(); }); });
    $("chay").hidden = !TH[i].dong; $("lai").hidden = !TH[i].dong;
    capNhat();
  }
  function capNhat() {
    const th = TH[chon], v = gt(), s = th.tinh(v);
    th.dk.forEach(function (d) { $("ra-" + d[0]).textContent = ra(d, v[d[0]]); });
    const het = th.ve(ctx, v, s, tHien);
    const ng = MP.ngu(), dong = function (n) { nguGiai = n; const r = th.giai(v, s); nguGiai = "vi"; return r; };
    const dv = dong("vi"), de = dong("en");
    vungGiai.innerHTML = dv.map(function (d, i) {
      return ng === "vi" ? "<p>" + d + "</p>" : ng === "en" ? "<p>" + de[i] + "</p>" : "<p>" + d + (de[i] !== d ? '<span class="en dong">' + de[i] + "</span>" : "") + "</p>";
    }).join("");
    $("chay").querySelector(".vi").textContent = dangChay ? "Tạm dừng" : "Chạy"; $("chay").querySelector(".en").textContent = dangChay ? "Pause" : "Run";
    return het;
  }
  function khung(now) {
    if (!dangChay) return;
    tHien = (now - t0) / 1000;
    if (capNhat()) { dangChay = false; xong = true; capNhat(); return; }
    requestAnimationFrame(khung);
  }
  $("chay").addEventListener("click", function () {
    dangChay = !dangChay;
    if (dangChay && xong) { tHien = 0; xong = false; }
    if (dangChay) { t0 = performance.now() - tHien * 1000; requestAnimationFrame(khung); }
    capNhat();
  });
  $("lai").addEventListener("click", function () { dangChay = false; xong = false; tHien = 0; capNhat(); });
  // bảng số liệu: mỗi lần ghi lưu tình huống, số liệu và dòng kết quả đầu của lời giải ở cả hai thứ tiếng
  const CHINH = [[1], [1], [1], [0, 1], [0, 1], [0, 1], [1], [1]]; // dòng lời giải chứa kết quả chính của từng tình huống
  const du = [], KH = { m: "m", n: "n", F: "F", mu: "μ", th: "θ", al: "α", m1: "m_1", m2: "m_2", a: "a" };
  function chuTho(h) { const d = document.createElement("div"); d.innerHTML = h; return d.textContent; }
  function bang() {
    const b = $("bang"); b.textContent = "";
    const ng = MP.ngu();
    du.forEach(function (z, k) {
      const th = TH[z.i], tr = document.createElement("tr");
      const so1 = th.dk.map(function (d) { return (KH[d[0]] || d[0]) + " = " + ra(d, z.v[d[0]]); }).join("; ");
      const ten = (z.i + 1) + ". " + (ng === "en" ? th.en : ng === "vi" ? th.vi : th.vi + " · " + th.en);
      const kq = ng === "en" ? z.en : ng === "vi" ? z.vi : (z.vi === z.en ? z.vi : z.vi + " · " + z.en);
      [String(k + 1), ten, so1, kq].forEach(function (x) { const td = document.createElement("td"); td.textContent = x; tr.appendChild(td); });
      b.appendChild(tr);
    });
  }
  $("ghi").addEventListener("click", function () {
    const th = TH[chon], v = gt(), s = th.tinh(v);
    nguGiai = "vi"; const gv = th.giai(v, s); nguGiai = "en"; const ge = th.giai(v, s); nguGiai = "vi";
    const ch = CHINH[chon], gon = function (x) { // giữ phần kết quả: sau "⇒", hoặc sau dấu ":" đầu tiên nếu phần sau không có ";"
      const i = x.lastIndexOf("⇒ "); if (i >= 0) return x.slice(i + 2);
      const j = x.indexOf(": "); return j >= 0 && x.slice(j + 2).indexOf(";") < 0 ? x.slice(j + 2) : x; };
    const lay = function (g) { return ch.map(function (k) { return gon(chuTho(g[k])); }).join("; "); };
    du.push({ i: chon, v: v, vi: lay(gv), en: lay(ge) }); bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { capNhat(); bang(); });
  datTH(0);
})();
