/* Nhiệt lượng kế – đo c, λ, L (Vật lí 12, Bài 4, 5, 6). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const C_NUOC = 4180, C_DA = 2100, LAM = 3.34e5, LH = 2.26e6, CK = 30, HK = 0.02, TP = 25, M_BINH = 0.1200;
  const KL = { c: [0.150, 0.200, 0.250], lam: [0.080, 0.100, 0.120], L: [0.200, 0.250, 0.300] };
  const cv = $("cv"), dt = $("dt"), du = [];
  let ctx = MP.ve(cv, 640, 400), ctxDt = MP.ve(dt, 640, 280);
  let s = {}, bat = false, truoc = 0, dangChay = false, mocTan = null, mocSoi = null;
  const bai = function () { return $("bai").value; };
  const P = function () { return +$("P").value; };

  function datLai() {
    const b = bai(), m = +$("m").value;
    s = { tau: 0, Q: 0, mDa: b === "lam" ? m : 0, mN: b === "lam" ? 0 : m, T: b === "c" ? TP : b === "lam" ? 0 : 92, m0: m };
    bat = false; mocTan = null; mocSoi = null;
    nutBat(); ve(); trangThai();
  }
  function chonBai() {
    const b = bai(), o = $("m"); o.textContent = "";
    KL[b].forEach(function (m, i) {
      const op = document.createElement("option"); op.value = m; op.textContent = MP.so(m * 1000, 0) + " g"; if (i === 1) op.selected = true; o.appendChild(op);
    });
    ["c", "lam", "L"].forEach(function (k) { $("phieu-" + k).hidden = k !== b; });
    du.length = 0; datLai(); dauBang(); bang();
  }
  function nutBat() {
    $("bat").innerHTML = bat ? "<span class='vi'>Tắt nguồn</span><span class='en'>Switch off</span>" : "<span class='vi'>Bật nguồn</span><span class='en'>Switch on</span>";
  }
  /* Một bước vật lí dài h giây */
  function buoc(h) {
    const vao = bat ? P() : 0, net = vao - HK * (s.T - TP);
    s.Q += vao * h; s.tau += h;
    if (s.mDa > 0) {
      s.mDa -= net * h / LAM;
      if (s.mDa <= 0) { s.mN += s.m0; s.mDa = 0; if (!mocTan) mocTan = { tau: s.tau, Q: s.Q }; }
      s.T = 0;
    } else if (s.T >= 100 && net > 0) {
      s.T = 100; s.mN -= net * h / LH;
      if (!mocSoi) mocSoi = { tau: s.tau, Q: s.Q };
    } else {
      s.T += net * h / (s.mN * C_NUOC + CK);
      if (s.T > 100) s.T = 100;
    }
  }
  function vong(now) {
    const thuc = Math.min(0.1, (now - truoc) / 1000); truoc = now;
    let con = thuc * +$("toc").value;
    while (con > 0) { const h = Math.min(0.5, con); buoc(h); con -= h; }
    ve(); trangThai();
    if (bat) requestAnimationFrame(vong); else dangChay = false;
  }
  function chay() { if (!dangChay) { dangChay = true; truoc = performance.now(); requestAnimationFrame(vong); } }
  const docT = function () { return Math.round(s.T * 10) / 10; };
  const docCan = function () { return Math.round((M_BINH + s.mN + s.mDa) * 1e5) / 1e5; };

  /* ---------- Vẽ dụng cụ ---------- */
  function hopSo(c, x, y, w, h, ten, dong, mau) {
    MP.bong(c, .6); c.fillStyle = "#2d3a48"; c.beginPath(); c.roundRect(x, y, w, h, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#cfd8e2"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten, x + w / 2, y + 15, w - 8);
    dong.forEach(function (d, i) {
      c.fillStyle = "#0f1a12"; c.fillRect(x + 8, y + 22 + i * 26, w - 16, 22);
      c.fillStyle = mau || "#7dff9b"; c.font = "600 15px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(d, x + w - 14, y + 38 + i * 26);
    });
  }
  function ve() {
    const c = ctx, b = bai();
    MP.nen(c, 640, 400, 330);
    // biến thế nguồn
    hopSo(c, 18, 40, 128, 76, MP.t("Biến thế nguồn", "Power supply"), [bat ? "12,0 V" : "0,0 V", bat ? "ON" : "OFF"], bat ? "#ffd66b" : "#5c6b5f");
    // oát kế
    hopSo(c, 18, 150, 128, 76, MP.t("Oát kế (joulemeter)", "Joulemeter"), [(bat ? MP.so(P(), 1) : "0,0") + " W", Math.round(s.Q) + " J"]);
    // đồng hồ
    const ph = Math.floor(s.tau / 60), gi = Math.floor(s.tau % 60);
    hopSo(c, 500, 20, 122, 50, MP.t("Thời gian τ", "Time τ"), [ph + ":" + (gi < 10 ? "0" : "") + gi]);
    // dây nối
    c.strokeStyle = "#c8441b"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(146, 70); c.bezierCurveTo(190, 70, 160, 170, 146, 175); c.stroke();
    c.strokeStyle = "#2a5d8f"; c.beginPath(); c.moveTo(146, 205); c.bezierCurveTo(230, 205, 250, 120, 300, 128); c.stroke();
    c.strokeStyle = "#c8441b"; c.beginPath(); c.moveTo(146, 195); c.bezierCurveTo(240, 190, 260, 110, 318, 128); c.stroke();
    c.lineWidth = 1;
    // cân điện tử
    const cx = 330, cy = 330;
    MP.bong(c, .6); c.fillStyle = "#dfe5ec"; c.beginPath(); c.roundRect(cx - 105, cy - 22, 210, 22, 5); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#0f1a12"; c.fillRect(cx + 30, cy - 18, 66, 15); c.fillStyle = "#7dff9b"; c.font = "600 12px 'Courier New', monospace"; c.textAlign = "right";
    c.fillText(MP.so(docCan() * 1000, 2) + " g", cx + 93, cy - 6);
    c.fillStyle = "#5b6877"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.fillText(MP.t("Cân điện tử", "Balance"), cx - 98, cy - 7);
    // nhiệt lượng kế: vỏ ngoài + bình trong
    const x0 = cx - 80, y0 = 140, w0 = 160, h0 = 168;
    const gv = c.createLinearGradient(x0, 0, x0 + w0, 0); gv.addColorStop(0, "#9aa6b2"); gv.addColorStop(.45, "#f2f5f8"); gv.addColorStop(1, "#8794a1");
    MP.bong(c, .7); c.fillStyle = gv; c.fillRect(x0, y0, w0, h0); MP.bong(c, 0);
    c.fillStyle = "#fffdf6"; c.fillRect(x0 + 12, y0 + 10, w0 - 24, h0 - 18);
    const xi = x0 + 20, wi = w0 - 40, yd = y0 + h0 - 14;
    c.strokeStyle = "#7d8996"; c.lineWidth = 2; c.strokeRect(xi, y0 + 18, wi, yd - y0 - 18); c.lineWidth = 1;
    // nước
    const mTong = s.mN + s.mDa, hMax = yd - y0 - 30, hN = Math.max(4, hMax * Math.min(1, mTong / 0.32));
    const mauN = s.T > 60 ? "rgba(120,170,230,.55)" : "rgba(90,160,230,.5)";
    if (s.mN > 1e-4) { c.fillStyle = mauN; c.fillRect(xi + 1, yd - hN, wi - 2, hN - 1); }
    // nước đá
    if (s.mDa > 0) {
      const so = Math.max(1, Math.round(14 * s.mDa / s.m0)), mo = Math.sqrt(s.mDa / s.m0);
      for (let i = 0; i < so; i++) {
        const a = 16 * (0.6 + 0.4 * mo), xx = xi + 6 + (i * 23) % (wi - a - 8), yy = yd - a - 2 - Math.floor(i * 23 / (wi - a - 8)) * (a - 3);
        c.fillStyle = "rgba(225,242,255,.95)"; c.strokeStyle = "#9cc3e4"; c.beginPath(); c.roundRect(xx, yy, a, a * .85, 3); c.fill(); c.stroke();
      }
    }
    // dây điện trở
    c.strokeStyle = bat ? "#e8590c" : "#6b7682"; c.lineWidth = 2.5; c.beginPath(); c.moveTo(xi + 14, y0 - 6); c.lineTo(xi + 14, yd - 34);
    for (let i = 0; i < 7; i++) c.arc(xi + 22 + i * 10, yd - 26, 6, Math.PI, 0, i % 2 === 1);
    c.lineTo(xi + 92, y0 - 6); c.stroke(); c.lineWidth = 1;
    // bọt khí khi sôi
    if (s.T >= 99.95 && bat && s.mN > 0) {
      c.fillStyle = "rgba(255,255,255,.85)";
      for (let i = 0; i < 18; i++) { const bx = xi + 8 + Math.random() * (wi - 16), by = yd - Math.random() * (hN - 4); c.beginPath(); c.arc(bx, by, 1.5 + Math.random() * 2.5, 0, 6.3); c.fill(); }
      c.fillStyle = "rgba(200,210,220,.5)"; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(xi + 20 + i * 20, y0 - 12 - Math.random() * 20, 8 + Math.random() * 6, 0, 6.3); c.fill(); }
    }
    // nắp, que khuấy, nhiệt kế
    c.fillStyle = "#4a5562"; c.fillRect(x0 + 4, y0 - 8, w0 - 8, 10);
    c.fillStyle = "#adb5bd"; c.fillRect(xi + wi - 22, y0 - 40, 4, yd - y0 + 20);
    c.fillStyle = "#3b434c"; c.fillRect(xi + wi - 10, y0 - 70, 6, yd - y0 + 46);
    hopSo(c, 440, 120, 124, 50, MP.t("Nhiệt kế điện tử", "Thermometer"), [MP.so(docT(), 1) + " °C"], "#ffb35c");
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(xi + wi - 7, y0 - 70); c.quadraticCurveTo(420, 80, 440, 145); c.stroke(); c.lineWidth = 1;
    // nhãn
    c.fillStyle = "#fff"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    c.fillText(MP.t("Nhiệt lượng kế có dây điện trở", "Calorimeter with heating coil"), cx, 356);
    c.textAlign = "left"; c.font = "12px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6877";
    const moTa = b === "c" ? MP.t("Nước", "Water") + " " + MP.so(s.m0 * 1000, 0) + " g"
      : b === "lam" ? MP.t("Nước đá vụn", "Crushed ice") + " " + MP.so(s.m0 * 1000, 0) + " g" : MP.t("Nước", "Water") + " " + MP.so(s.m0 * 1000, 0) + " g, " + MP.t("bình 120 g", "vessel 120 g");
    c.fillText(moTa, 440, 200, 190);
    c.fillText(MP.t("Phòng 25 °C", "Room 25 °C"), 440, 220);
  }
  function trangThai() {
    const b = bai(); let t;
    if (b === "lam") t = s.mDa > 0 ? (function (g) { return MP.t("Nước đá đang tan, còn " + g, "Ice melting, " + g + " left"); })(MP.so(s.mDa * 1000, 0) + " g") : MP.t("Nước đá đã tan hết", "All the ice has melted");
    else if (s.T >= 99.95 && bat) t = MP.t("Nước đang sôi", "The water is boiling");
    else t = bat ? MP.t("Đang đun", "Heating") : MP.t("Nguồn đang tắt", "Power off");
    $("trang-thai").textContent = t;
  }

  /* ---------- Bảng và đồ thị ---------- */
  function dauBang() {
    const tr = $("dau-bang"); tr.textContent = "";
    const cot = ["<span class='vi'>Lần</span><span class='en'>Trial</span>", "τ (s)", "t (°C)"];
    if (bai() === "L") cot.push("<span class='vi'>Cân</span><span class='en'>Balance</span> m (g)");
    cot.push("Q (J)");
    cot.forEach(function (h) { const th = document.createElement("th"); th.innerHTML = h; tr.appendChild(th); });
  }
  function ghi() {
    const d = { tau: Math.round(s.tau), T: docT(), Q: Math.round(s.Q), can: docCan(), da: s.mDa > 0, bai: bai(), m0: s.m0 };
    du.push(d); bang();
  }
  function bang() {
    const b = $("bang"), en = MP.ngu() === "en"; b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr"), o = [String(i + 1), String(d.tau), MP.so(d.T, 1)];
      if (bai() === "L") o.push(MP.so(d.can * 1000, 2));
      o.push(String(d.Q));
      o.forEach(function (x) { const td = document.createElement("td"); td.textContent = en ? x.replace(/,/g, ".") : x; tr.appendChild(td); });
      b.appendChild(tr);
    });
    doThi();
  }
  function doThi() {
    const c = ctxDt, b = bai(); MP.nenDoThi(c, 640, 280);
    const k = { x: 62, y: 16, w: 556, h: 222 }, kq = $("kq-dt"), kqb = $("kq");
    const qMax = Math.max(6000, du.length ? du[du.length - 1].Q * 1.1 : 0);
    let day = [], tc, chu = "", chuB = "";
    if (b === "L") {
      $("ten-dt").innerHTML = "<span class='vi'>Số chỉ của cân theo năng lượng nhận vào</span><span class='en'>Balance reading against energy supplied</span>";
      const ds = du.filter(function (d) { return d.T >= 99.95; });
      const ms = du.map(function (d) { return d.can * 1000; }), lo = ms.length ? Math.min.apply(null, ms) - 1 : 300, hi = ms.length ? Math.max.apply(null, ms) + 1 : 450;
      tc = { xMin: 0, xMax: qMax, yMin: Math.floor(lo), yMax: Math.ceil(hi), tenX: "Q (J)", tenY: "m (g)", soLeY: 0 };
      day.push({ kieu: "diem", diem: du.map(function (d) { return [d.Q, d.can * 1000]; }), mau: "#c8441b", r: 5 });
      if (ds.length >= 2) {
        const r = MP.hoiQuy(ds.map(function (d) { return d.Q; }), ds.map(function (d) { return d.can * 1000; }));
        const Lt = -1000 / r.a;
        day.unshift({ kieu: "duong", diem: [[ds[0].Q, r.a * ds[0].Q + r.b], [ds[ds.length - 1].Q, r.a * ds[ds.length - 1].Q + r.b]], mau: "#2a5d8f", net: [6, 4] });
        chu = MP.t("Hệ số góc các điểm lúc sôi", "Gradient of the boiling points") + " = " + MP.so(r.a * 1000, 4) + " g/kJ ⇒ L = −1/(" + MP.t("hệ số góc", "gradient") + ") ≈ <b>" + MP.so(Lt / 1e6, 3) + ".10⁶ J/kg</b>";
        chuB = (function (g) { return MP.t("Sai số so với SGK (2,26.10⁶ J/kg): " + g, "Difference from the textbook value (2.26×10⁶ J/kg): " + g); })(MP.so(Math.abs(Lt - LH) / LH * 100, 1) + "%");
      } else chu = MP.t("Ghi ít nhất 2 lần đo trong lúc nước sôi (t = 100 °C) để tính L.", "Record at least 2 readings while the water boils (t = 100 °C) to work out L.");
    } else {
      $("ten-dt").innerHTML = "<span class='vi'>Nhiệt độ theo năng lượng nhận vào</span><span class='en'>Temperature against energy supplied</span>";
      const ts = du.map(function (d) { return d.T; });
      tc = { xMin: 0, xMax: qMax, yMin: b === "lam" ? -2 : Math.floor(Math.min.apply(null, ts.concat([TP])) - 1), yMax: Math.ceil(Math.max.apply(null, ts.concat([b === "lam" ? 10 : 40])) + 2), tenX: "Q (J)", tenY: "t (°C)", soLeY: 0 };
      day.push({ kieu: "diem", diem: du.map(function (d) { return [d.Q, d.T]; }), mau: "#c8441b", r: 5 });
      if (b === "c") {
        const ds = du.filter(function (d) { return d.T < 99.9; });
        if (ds.length >= 3) {
          const r = MP.hoiQuy(ds.map(function (d) { return d.Q; }), ds.map(function (d) { return d.T; })), m = ds[0].m0, ct = 1 / (m * r.a);
          day.unshift({ kieu: "duong", diem: [[0, r.b], [qMax, r.a * qMax + r.b]], mau: "#2a5d8f", net: [6, 4] });
          chu = MP.t("Hệ số góc", "Gradient") + " = " + MP.so(r.a * 1000, 3) + " °C/kJ ⇒ c = 1/(m.a) = 1/(" + MP.so(m, 3) + " × " + MP.so(r.a, 6) + ") ≈ <b>" + MP.so(ct, 0) + " J/(kg.K)</b>";
          chuB = (function (g) { return MP.t("Sai số so với SGK (4180 J/(kg.K)): " + g, "Difference from the textbook value (4180 J/(kg.K)): " + g); })(MP.so(Math.abs(ct - C_NUOC) / C_NUOC * 100, 1) + "%") + ". " +
            MP.t("Kết quả lớn hơn vì bình nhiệt lượng kế cũng nhận nhiệt và có nhiệt toả ra ngoài.", "The result is larger because the calorimeter vessel also takes heat and some heat escapes.");
        } else chu = MP.t("Ghi ít nhất 3 lần đo để vẽ đường thẳng và tính c.", "Record at least 3 readings to draw the line and work out c.");
      } else {
        const ds = du.filter(function (d) { return d.da; }), sau = du.filter(function (d) { return !d.da; });
        if (ds.length && sau.length) {
          const qa = ds[ds.length - 1].Q, qb = sau[0].Q, m = du[0].m0;
          day.unshift({ kieu: "duong", diem: [[qa, 0], [qa, tc.yMax]], mau: "#9aa6b2", net: [3, 4] }, { kieu: "duong", diem: [[qb, 0], [qb, tc.yMax]], mau: "#9aa6b2", net: [3, 4] });
          chu = MP.t("Nước đá tan hết trong khoảng Q = " + qa + " J và " + qb + " J", "The ice finished melting between Q = " + qa + " J and " + qb + " J") + ". " +
            MP.t("Lấy Q ở giữa", "Taking the midpoint") + " ⇒ λ = Q/m ≈ <b>" + MP.so((qa + qb) / 2 / m / 1e5, 2) + ".10⁵ J/kg</b>";
          chuB = MP.t("Ghi dày hơn quanh lúc đá vừa tan hết để thu hẹp khoảng này. Giá trị SGK: 3,34.10⁵ J/kg. Không khí ấm hơn 0 °C truyền thêm nhiệt nên kết quả thường nhỏ hơn.", "Take readings more often around the moment the ice melts to narrow this range. Textbook value: 3.34×10⁵ J/kg. The air is warmer than 0 °C and adds heat, so the result is usually smaller.");
        } else chu = MP.t("Ghi số đo từ lúc bắt đầu, cả trước và sau khi nước đá vừa tan hết.", "Record readings from the start, both before and after the ice has just melted.");
      }
    }
    MP.doThi(c, k, tc, day);
    kq.innerHTML = chu; kqb.textContent = chuB.replace(/<[^>]+>/g, "");
  }

  $("bai").addEventListener("change", chonBai);
  $("m").addEventListener("change", function () { du.length = 0; datLai(); bang(); });
  $("P").addEventListener("input", function () { $("P-ra").textContent = $("P").value + " W"; ve(); });
  $("bat").addEventListener("click", function () { bat = !bat; nutBat(); trangThai(); if (bat) chay(); });
  $("lai").addEventListener("click", function () { du.length = 0; datLai(); bang(); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { nutBat(); dauBang(); bang(); ve(); trangThai(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ctxDt = MP.ve(dt, 640, 280); bang(); ve(); });
  chonBai();
})();
