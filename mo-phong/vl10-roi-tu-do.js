/* Mô phỏng rơi tự do – đo g (Vật lí 10, Bài 10, 11). Phần vật lí ở loi/roi-tu-do.js. */
(function () {
  "use strict";
  const R = window.RoiTuDo, $ = function (id) { return document.getElementById(id); };
  const G = 9.78, SAI_SO_T = 0.0015, W = 640, H = 460, Y0 = 70, TL = 400; // TL: số điểm ảnh cho 1 m
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxDt = MP.ve(dt, 640, 300);
  const du = []; // các lần đo: {s, t}
  let dangRoi = null; // {batDau, tThat, tDo, s, vat, can, cham}

  function s() { return parseFloat($("s").value); }
  function vat() { return R.VAT[$("vat").value]; }
  function rVat() { return $("vat").value === "bong" ? 10 : 7; }

  function veBo(yVat, tHien) {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);
    const xG = 260;
    // giá đỡ và thước
    ctx.fillStyle = "#8a6a43"; ctx.fillRect(xG - 70, 20, 12, 420); ctx.fillRect(xG - 130, 436, 200, 10);
    ctx.fillStyle = "#fff7e0"; ctx.fillRect(xG - 58, Y0, 22, 0.9 * TL); ctx.strokeStyle = "#b9a47a"; ctx.strokeRect(xG - 58, Y0, 22, 0.9 * TL);
    ctx.fillStyle = "#5b6877"; ctx.font = "11px 'Be Vietnam Pro', Arial"; ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let i = 0; i <= 90; i++) {
      const y = Y0 + i / 100 * TL; ctx.strokeStyle = "#5b6877"; ctx.beginPath();
      ctx.moveTo(xG - 36, y); ctx.lineTo(xG - 36 - (i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 4), y); ctx.stroke();
      if (i % 10 === 0) ctx.fillText(MP.so(i / 100, 1), xG - 74, y);
    }
    // nam châm điện
    ctx.fillStyle = "#555"; ctx.fillRect(xG - 70, 30, 100, 10); ctx.fillStyle = "#b33"; ctx.fillRect(xG - 14, 36, 28, 22);
    ctx.fillStyle = "#17283b"; ctx.textAlign = "left"; ctx.font = "12px 'Be Vietnam Pro', Arial";
    ctx.fillText(MP.t("Nam châm điện", "Electromagnet"), xG + 22, 46);
    // cổng quang E và F
    function cong(y, ten, sang) {
      ctx.fillStyle = sang ? "#f2b632" : "#2b4a6b"; ctx.fillRect(xG - 30, y - 6, 12, 12); ctx.fillRect(xG + 18, y - 6, 12, 12);
      ctx.fillStyle = "#2b4a6b"; ctx.fillRect(xG + 30, y - 2, 60, 4);
      ctx.strokeStyle = sang ? "#f2b632" : "#e05a3a"; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(xG - 18, y); ctx.lineTo(xG + 18, y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#17283b"; ctx.font = "600 13px 'Be Vietnam Pro', Arial"; ctx.fillText(ten, xG + 96, y + 1);
    }
    const yF = Y0 + s() * TL;
    cong(Y0, MP.t("Cổng E", "Gate E"), false);
    cong(yF, MP.t("Cổng F", "Gate F"), dangRoi && yVat >= yF);
    // mũi tên s
    ctx.strokeStyle = "#c8441b"; ctx.fillStyle = "#c8441b"; ctx.lineWidth = 1.5; const xs = xG + 200;
    ctx.beginPath(); ctx.moveTo(xs, Y0); ctx.lineTo(xs, yF); ctx.stroke();
    [[Y0, 1], [yF, -1]].forEach(function (p) { ctx.beginPath(); ctx.moveTo(xs, p[0]); ctx.lineTo(xs - 5, p[0] + 8 * p[1]); ctx.lineTo(xs + 5, p[0] + 8 * p[1]); ctx.fill(); });
    ctx.font = "600 14px 'Be Vietnam Pro', Arial"; ctx.fillText("s = " + MP.so(s(), 2) + " m", xs + 8, (Y0 + yF) / 2);
    ctx.lineWidth = 1;
    // vật rơi
    const r = rVat(), yv = Math.min(yVat, 432 - r); ctx.beginPath(); ctx.arc(xG, yv, r, 0, 2 * Math.PI);
    const gr = ctx.createRadialGradient(xG - r / 3, yv - r / 3, 1, xG, yv, r);
    if ($("vat").value === "bong") { gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#f0a04b"); } else { gr.addColorStop(0, "#fff"); gr.addColorStop(1, "#6d7a88"); }
    ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = "#333"; ctx.stroke();
    if (tHien !== undefined) {
      ctx.fillStyle = "#17283b"; ctx.font = "12px 'Be Vietnam Pro', Arial"; ctx.textAlign = "left";
      ctx.fillText(MP.t("Đồng hồ đo thời gian hiện số: đo từ khi thả (E) đến khi vật chắn F", "Digital timer: from release at E until the object blocks F"), 12, 452);
    }
  }

  function veLai() { if (!dangRoi) veBo(Y0, 0); }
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
    veBo(Y0 + trang.y * TL, tt);
    dongHo(tt < d.tThat ? tt : d.tDo);
    if (tt < tHet) { requestAnimationFrame(khung); return; }
    dongHo(d.tDo);
    du.push({ s: d.s, t: d.tDo });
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
    ctxDt.clearRect(0, 0, 640, 300); ctxDt.fillStyle = "#fff"; ctxDt.fillRect(0, 0, 640, 300);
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
  $("xoa").addEventListener("click", function () { du.length = 0; dongHo(0); capNhatBang(); });
  MP.khiDoiNgu(function () { $("s-ra").textContent = MP.so(s(), 2) + " m"; dongHo(0); capNhatBang(); veLai(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxDt = MP.ve(dt, 640, 300); capNhatBang(); veLai(); });
})();
