/* Mô phỏng rơi tự do – đo g (Vật lí 10, Bài 10, 11). Phần vật lí ở loi/roi-tu-do.js. */
(function () {
  "use strict";
  const R = window.RoiTuDo, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, SAI_SO_T = 0.002, W = 640, H = 460, Y0 = 70, TL = 400; // TL: số điểm ảnh cho 1 m
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, 640, 300);
  const du = []; // các lần đo: {s, t}
  let dangRoi = null; // {batDau, tThat, tDo, s, vat, can, cham}

  function s() { return parseFloat($("s").value); }
  function vat() { return R.VAT[$("vat").value]; }
  function rVat() { return $("vat").value === "bong" ? 10 : 7; }

  function veBo(yVat, tHien) {
    MP.nen(ctx, W, H, 446);
    const xG = 260;
    // giá đỡ kim loại, chân đế và thước
    MP.bong(ctx); MP.kimLoai(ctx, xG - 70, 20, 12, 420); MP.bong(ctx, 0);
    MP.bong(ctx); ctx.fillStyle = "#26384c"; ctx.beginPath(); ctx.roundRect(xG - 140, 437, 220, 10, 4); ctx.fill(); MP.bong(ctx, 0);
    MP.bong(ctx, .5); ctx.fillStyle = "#fff8e6"; ctx.fillRect(xG - 58, Y0, 22, 0.9 * TL); MP.bong(ctx, 0);
    ctx.strokeStyle = "#c9b48a"; ctx.strokeRect(xG - 58, Y0, 22, 0.9 * TL);
    ctx.fillStyle = "#5b6877"; ctx.font = "11px 'Be Vietnam Pro', Arial"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let i = 0; i <= 90; i++) {
      const y = Y0 + i / 100 * TL; ctx.strokeStyle = "#5b6877"; ctx.beginPath();
      ctx.moveTo(xG - 36, y); ctx.lineTo(xG - 36 - (i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4), y); ctx.stroke();
      if (i % 10 === 0) ctx.fillText(MP.so(i / 100, 1), xG - 74, y);
    }
    // nam châm điện
    MP.bong(ctx); MP.kimLoai(ctx, xG - 70, 30, 100, 10, true);
    const gNc = ctx.createLinearGradient(xG - 14, 0, xG + 14, 0); gNc.addColorStop(0, "#8e1f1f"); gNc.addColorStop(.5, "#e04848"); gNc.addColorStop(1, "#8e1f1f");
    ctx.fillStyle = gNc; ctx.beginPath(); ctx.roundRect(xG - 14, 36, 28, 22, 3); ctx.fill(); MP.bong(ctx, 0);
    ctx.strokeStyle = "rgba(255,210,120,.8)"; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(xG - 14, 41 + i * 4.5); ctx.lineTo(xG + 14, 41 + i * 4.5); ctx.stroke(); }
    ctx.fillStyle = "#17283b"; ctx.textAlign = "left"; ctx.font = "12px 'Be Vietnam Pro', Arial";
    ctx.fillText(MP.t("Nam châm điện", "Electromagnet"), xG + 22, 46);
    // cổng quang E và F: hộp chữ U ôm đường rơi, kẹp vào cọc giá, dây nối về đồng hồ đo thời gian
    const BX = 446, BY = 300, BW = 170, BH = 66;
    function cong(y, ten, sang) {
      MP.bong(ctx, .6); MP.kimLoai(ctx, xG - 66, y - 3, 36, 6, true);
      ctx.fillStyle = "#3a4652"; ctx.beginPath(); ctx.roundRect(xG - 72, y - 7, 10, 14, 2); ctx.fill();
      ctx.fillStyle = "#1a2b3d"; ctx.beginPath(); ctx.roundRect(xG - 34, y + 4, 68, 7, 2); ctx.fill();
      ctx.fillStyle = "#22364d"; ctx.beginPath(); ctx.roundRect(xG - 34, y - 9, 14, 20, 3); ctx.roundRect(xG + 20, y - 9, 14, 20, 3); ctx.fill(); MP.bong(ctx, 0);
      // đèn báo trên cổng: sáng vàng khi vật chắn tia
      ctx.fillStyle = sang ? "#ffd34d" : "#56e07a"; if (sang) { ctx.shadowColor = "#ffcc33"; ctx.shadowBlur = 14; }
      ctx.beginPath(); ctx.arc(xG + 27, y - 4, 2.6, 0, 7); ctx.fill(); MP.bong(ctx, 0);
      ctx.strokeStyle = sang ? "#ffbf2e" : "rgba(235,60,40,.85)"; ctx.lineWidth = sang ? 2.5 : 1.5; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(xG - 20, y); ctx.lineTo(xG + 20, y); ctx.stroke(); ctx.setLineDash([]); ctx.lineWidth = 1;
      // dây cáp
      ctx.strokeStyle = "#2d3a48"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(xG + 34, y + 2);
      ctx.bezierCurveTo(xG + 90, y + 2, BX - 50, BY + BH / 2 + (y < BY ? -10 : 10), BX, BY + BH / 2 + (ten === "E" ? -10 : 10)); ctx.stroke(); ctx.lineWidth = 1;
      ctx.fillStyle = "#17283b"; ctx.font = "600 13px 'Be Vietnam Pro', Arial"; ctx.textAlign = "right"; ctx.fillText(MP.t("Cổng " + ten, "Gate " + ten), xG - 112, y + 1); ctx.textAlign = "left";
    }
    const yF = Y0 + s() * TL;
    cong(Y0, "E", false);
    cong(yF, "F", dangRoi && yVat >= yF);
    // đồng hồ đo thời gian hiện số
    MP.bong(ctx, .6); ctx.fillStyle = "#2e4a66"; ctx.beginPath(); ctx.roundRect(BX, BY, BW, BH, 6); ctx.fill(); MP.bong(ctx, 0);
    ctx.fillStyle = "#16202b"; ctx.beginPath(); ctx.roundRect(BX + 12, BY + 12, BW - 24, 28, 3); ctx.fill();
    ctx.fillStyle = "#9fe8a8"; ctx.font = "700 18px 'Courier New', monospace"; ctx.textAlign = "right"; ctx.fillText(MP.so(tHien || 0, 3) + " s", BX + BW - 20, BY + 27);
    ctx.fillStyle = "#cfe0ee"; ctx.font = "10px 'Be Vietnam Pro', Arial"; ctx.textAlign = "center"; ctx.fillText(MP.t("đồng hồ đo thời gian – chế độ E ↔ F", "timer – mode E ↔ F"), BX + BW / 2, BY + 56);
    ctx.textAlign = "left";
    // mũi tên s
    ctx.strokeStyle = "#c8441b"; ctx.fillStyle = "#c8441b"; ctx.lineWidth = 1.5; const xs = xG + 120;
    ctx.beginPath(); ctx.moveTo(xs, Y0); ctx.lineTo(xs, yF); ctx.stroke();
    [[Y0, 1], [yF, -1]].forEach(function (p) { ctx.beginPath(); ctx.moveTo(xs, p[0]); ctx.lineTo(xs - 5, p[0] + 8 * p[1]); ctx.lineTo(xs + 5, p[0] + 8 * p[1]); ctx.fill(); });
    ctx.font = "600 14px 'Be Vietnam Pro', Arial"; ctx.fillText("s = " + MP.so(s(), 2) + " m", xs + 8, (Y0 + yF) / 2);
    ctx.lineWidth = 1;
    // vật rơi
    const r = rVat(), yv = Math.min(yVat, 432 - r); ctx.beginPath(); ctx.arc(xG, yv, r, 0, 2 * Math.PI);
    const gr = ctx.createRadialGradient(xG - r / 3, yv - r / 3, 1, xG, yv, r);
    if ($("vat").value === "bong") { gr.addColorStop(0, "#fff"); gr.addColorStop(.5, "#ffc27a"); gr.addColorStop(1, "#e2801f"); } else { gr.addColorStop(0, "#ffffff"); gr.addColorStop(.35, "#c9d2db"); gr.addColorStop(1, "#4d5865"); }
    MP.bong(ctx, .8); ctx.fillStyle = gr; ctx.fill(); MP.bong(ctx, 0); ctx.strokeStyle = "rgba(30,40,55,.6)"; ctx.stroke();
  }

  let tCuoi = 0;
  function veLai() { if (!dangRoi) veBo(Y0, tCuoi); }
  veLai(); veDoThi();

  function dongHo(t) { $("dongho").textContent = MP.so(t, 3) + " s"; }

  function tha() {
    if (dangRoi) return;
    const sv = s(), v = vat(), can = $("can").checked;
    const tThat = R.thoiGianRoi(sv, G, v, can);
    const tDo = Math.max(0.001, Math.round(MP.gauss(tThat, SAI_SO_T) * 1000) / 1000);
    dangRoi = { batDau: performance.now(), tThat: tThat, tDo: tDo, s: sv, v: v, can: can, cham: $("cham").checked ? 10 : 1 };
    $("tha").disabled = true;
    requestAnimationFrame(khung);
  }
  function khung(now) {
    const d = dangRoi, tt = (now - d.batDau) / 1000 / d.cham;
    const tHet = d.tThat + 0.12;
    const trang = R.trangThai(Math.min(tt, tHet), G, d.v, d.can);
    veBo(Y0 + trang.y * TL, tt < d.tThat ? tt : d.tDo);
    dongHo(tt < d.tThat ? tt : d.tDo);
    if (tt < tHet) { requestAnimationFrame(khung); return; }
    dongHo(d.tDo);
    du.push({ s: d.s, t: d.tDo }); tCuoi = d.tDo;
    dangRoi = null; $("tha").disabled = false;
    capNhatBang(); veLai();
  }

  function capNhatBang() {
    $("bang").innerHTML = "";
    du.forEach(function (p, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(p.s, 2), MP.so(p.t, 3), MP.so(p.t * p.t, 4), MP.so(R.gTuPhepDo(p.s, p.t), 2)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      $("bang").appendChild(tr);
    });
    const kq = $("kq"); kq.textContent = "";
    if (du.length >= 2) {
      const ss = R.saiSo(du.map(function (p) { return R.gTuPhepDo(p.s, p.t); }));
      kq.innerHTML = "<b>g = " + MP.so(ss.tb, 2) + " ± " + MP.so(ss.d, 2) + " m/s²</b> &nbsp; (δg = " + MP.so(ss.tiDoi, 1) + " %)" +
        "<span class='vi'><br>Sai số tuyệt đối Δg lấy bằng trung bình độ lệch |g<sub>i</sub> − ḡ|.</span><span class='en dong'>Δg is the mean of the deviations |g<sub>i</sub> − ḡ|.</span>";
    }
    veDoThi();
  }

  function veDoThi() {
    MP.nenDoThi(ctxDt, 640, 300);
    const x = du.map(function (p) { return p.t * p.t; }), y = du.map(function (p) { return p.s; });
    const xMax = Math.max(0.2, Math.max.apply(null, x.concat([0])) * 1.1);
    const day = [{ kieu: "diem", diem: du.map(function (p) { return [p.t * p.t, p.s]; }), mau: "#c8441b" }];
    const kq = $("kq-dt"); kq.textContent = "";
    const cacS = {}; du.forEach(function (p) { cacS[p.s] = 1; });
    if (du.length >= 2 && Object.keys(cacS).length >= 2) {
      const k = MP.hoiQuyGoc(x, y);
      day.unshift({ kieu: "duong", diem: [[0, 0], [xMax, k * xMax]], mau: "#0b7a75", net: [6, 4] });
      kq.innerHTML = "<span class='vi'>Đường thẳng qua gốc: s = a·t² với </span><span class='en'>Line through the origin: s = a·t², </span> a = " + MP.so(k, 3) +
        " m/s² → <b>g = 2a = " + MP.so(2 * k, 2) + " m/s²</b>";
    } else {
      kq.innerHTML = "<span class='vi'>Đo ở ít nhất 2 khoảng cách s khác nhau để vẽ đường thẳng.</span><span class='en dong'>Measure at two or more distances s to draw the line.</span>";
    }
    MP.doThi(ctxDt, { x: 50, y: 18, w: 570, h: 240 }, { xMin: 0, xMax: xMax, yMin: 0, yMax: 1, tenX: "t² (s²)", tenY: "s (m)", soLeX: 2, soLeY: 1 }, day);
  }

  $("s").addEventListener("input", function () { $("s-ra").textContent = MP.so(s(), 2) + " m"; veLai(); });
  $("vat").addEventListener("change", veLai);
  $("tha").addEventListener("click", tha);
  $("xoa").addEventListener("click", function () { du.length = 0; tCuoi = 0; dongHo(0); capNhatBang(); veLai(); });
  MP.khiDoiNgu(function () { $("s-ra").textContent = MP.so(s(), 2) + " m"; dongHo(0); capNhatBang(); veLai(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, 640, 300); capNhatBang(); veLai(); });
})();
