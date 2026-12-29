/* Hiệu suất – động cơ điện nâng vật (Vật lí 10, Bài 27). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const G = 9.78, U = 6.0, H0 = 0.80, P_HAO = 0.40, ETA_DIEN = 0.85, cv = $("cv"), du = [];
  let ctx = MP.ve(cv, 640, 400), s, chay = false, truoc = 0;
  const m = function () { return +$("m").value; };
  const vTai = function (mm) { return 0.25 - 0.2 * mm; };                       // m/s, vật nặng thì quay chậm hơn
  const pVao = function (mm) { return (mm * G * vTai(mm) + P_HAO) / ETA_DIEN; }; // W
  function datLai() { s = { y: 0, t: 0, A: 0, xong: false }; chay = false; ve(); $("trang-thai").textContent = MP.t("Vật nằm ở sàn. Bấm Bật động cơ.", "The load is on the floor. Press Start motor."); }
  function vong(now) {
    const h = Math.min(0.05, (now - truoc) / 1000); truoc = now;
    const v = vTai(m()); s.y = Math.min(H0, s.y + v * h); s.t += h; s.A += pVao(m()) * h;
    ve();
    if (s.y < H0) requestAnimationFrame(vong);
    else { chay = false; s.xong = true; ve(); $("trang-thai").textContent = MP.t("Vật đã lên tới vạch 80 cm, động cơ tự ngắt. Bấm Ghi số đo.", "The load reached the 80 cm mark and the motor stopped. Press Record reading."); }
  }
  function bat() { if (chay) return; datLai(); chay = true; truoc = performance.now(); $("trang-thai").textContent = MP.t("Động cơ đang kéo vật lên.", "The motor is lifting the load."); requestAnimationFrame(vong); }
  function ve() {
    const c = ctx; MP.nen(c, 640, 400, 360);
    // giá, động cơ, ròng rọc
    MP.kimLoai(c, 300, 30, 14, 330, false); MP.kimLoai(c, 300, 30, 160, 12, true);
    // động cơ điện (thân trụ có gân tản nhiệt) kẹp vào trụ, trục quay mang tang cuốn dây
    MP.bong(c, .6); const gm = c.createLinearGradient(0, 50, 0, 92); gm.addColorStop(0, "#5a6b7e"); gm.addColorStop(.4, "#9fb0c2"); gm.addColorStop(1, "#33414f");
    c.fillStyle = gm; c.beginPath(); c.roundRect(232, 50, 62, 42, 6); c.fill(); MP.bong(c, 0);
    c.fillStyle = "rgba(20,30,40,.35)"; for (let i = 0; i < 6; i++) c.fillRect(240 + i * 8, 52, 2, 38);
    c.fillStyle = "#cfd8e2"; c.font = "600 10px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Động cơ", "Motor"), 263, 104);
    c.fillStyle = "#c8441b"; c.beginPath(); c.arc(232, 62, 3.5, 0, 7); c.fill(); c.fillStyle = "#1f2a35"; c.beginPath(); c.arc(232, 80, 3.5, 0, 7); c.fill();
    const tx = 307, ty = 71, goc = s.y / 0.012;
    c.fillStyle = "#b07a3c"; c.beginPath(); c.arc(tx, ty, 11, 0, 7); c.fill(); c.strokeStyle = "#5d3b17"; c.lineWidth = 2;
    for (let k = 0; k < 3; k++) { const a = goc + k * 2.094; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + 9 * Math.cos(a), ty + 9 * Math.sin(a)); c.stroke(); }
    c.lineWidth = 1; c.fillStyle = "#3b434c"; c.beginPath(); c.arc(tx, ty, 3, 0, 7); c.fill();
    const gr = c.createRadialGradient(446, 48, 2, 450, 52, 14); gr.addColorStop(0, "#f2f5f8"); gr.addColorStop(1, "#6b7682");
    c.fillStyle = gr; c.beginPath(); c.arc(450, 52, 14, 0, 6.3); c.fill(); c.fillStyle = "#3b434c"; c.beginPath(); c.arc(450, 52, 3, 0, 7); c.fill();
    // dây cuốn vào tang, vắt qua ròng rọc, treo vật (S: px cho 1 m, đỉnh vật không chạm ròng rọc khi lên 80 cm)
    const S = 300, yv = 352 - s.y * S;
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(tx, ty - 11); c.lineTo(450, 38); c.moveTo(464, 52); c.lineTo(464, yv - 34); c.stroke(); c.lineWidth = 1;
    // nguồn điện và mạch: nguồn – ampe kế – động cơ (nối tiếp), vôn kế mắc song song hai đầu động cơ
    MP.bong(c, .5); c.fillStyle = "#3f5d7a"; c.beginPath(); c.roundRect(30, 250, 130, 52, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#e7eef5"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(MP.t("Nguồn 6 V", "6 V supply"), 95, 270);
    c.fillStyle = "#c8441b"; c.beginPath(); c.arc(70, 288, 5, 0, 7); c.fill(); c.fillStyle = "#1f2a35"; c.beginPath(); c.arc(120, 288, 5, 0, 7); c.fill();
    c.fillStyle = "#e7eef5"; c.font = "700 11px 'Be Vietnam Pro', Arial"; c.fillText("+", 70, 284 - 8); c.fillText("−", 120, 284 - 8);
    c.lineWidth = 2;
    c.strokeStyle = "#c8441b"; c.beginPath(); c.moveTo(70, 288); c.bezierCurveTo(0, 270, 0, 140, 30, 128); c.stroke();
    c.beginPath(); c.moveTo(160, 128); c.bezierCurveTo(200, 128, 200, 62, 232, 62); c.stroke();
    c.strokeStyle = "#1f2a35"; c.beginPath(); c.moveTo(120, 288); c.bezierCurveTo(200, 300, 210, 80, 232, 80); c.stroke();
    c.lineWidth = 1.3; c.strokeStyle = "#8a3fb0"; c.beginPath(); c.moveTo(160, 52); c.bezierCurveTo(190, 52, 200, 58, 232, 62); c.moveTo(160, 64); c.bezierCurveTo(186, 70, 200, 78, 232, 80); c.stroke(); c.lineWidth = 1;
    const g = c.createLinearGradient(444, 0, 484, 0); g.addColorStop(0, "#7d8996"); g.addColorStop(.45, "#eef2f6"); g.addColorStop(1, "#6b7682");
    MP.bong(c, .5); c.fillStyle = g; c.fillRect(444, yv - 34, 40, 34); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.font = "600 12px 'Be Vietnam Pro', Arial"; c.fillText(MP.so(m(), 2) + " kg", 464, yv - 12);
    // thước đứng
    c.fillStyle = "#fbf3d9"; c.fillRect(500, 352 - H0 * S - 10, 40, H0 * S + 10);
    c.fillStyle = "#17283b"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    for (let cm = 0; cm <= 80; cm += 2) { const yy = 352 - cm / 100 * S; c.fillRect(500, yy, cm % 10 ? 6 : 12, 1); if (cm % 10 === 0) c.fillText(String(cm), 516, yy + 4); }
    c.fillStyle = "#c8441b"; c.fillRect(490, 352 - H0 * S, 60, 2);
    // đồng hồ đo
    const I = chay || s.xong ? pVao(m()) / U : 0;
    hop(c, 30, 30, MP.t("Vôn kế", "Voltmeter"), MP.so(chay ? U : 0, 2) + " V");
    hop(c, 30, 100, MP.t("Ampe kế", "Ammeter"), MP.so(chay ? I : 0, 3) + " A");
    hop(c, 30, 170, MP.t("Đồng hồ", "Timer"), MP.so(s.t, 2) + " s");

  }
  function hop(c, x, y, ten, so) {
    MP.bong(c, .5); c.fillStyle = "#2d3a48"; c.beginPath(); c.roundRect(x, y, 130, 56, 8); c.fill(); MP.bong(c, 0);
    c.fillStyle = "#cfd8e2"; c.font = "600 11px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText(ten, x + 65, y + 15);
    c.fillStyle = "#0f1a12"; c.fillRect(x + 8, y + 22, 114, 26); c.fillStyle = "#7dff9b"; c.font = "600 16px 'Courier New', monospace"; c.textAlign = "right"; c.fillText(so, x + 116, y + 41);
  }
  function ghi() {
    if (!s.xong) { $("trang-thai").textContent = MP.t("Chờ vật lên tới vạch 80 cm rồi mới ghi.", "Wait until the load reaches the 80 cm mark."); return; }
    const I = Math.round(MP.gauss(pVao(m()) / U, 0.002) * 1000) / 1000, t = Math.round(MP.gauss(s.t, 0.02) * 100) / 100;
    du.push({ m: m(), U: U, I: I, t: t, h: H0 }); bang();
  }
  function bang() {
    const b = $("bang"), en = MP.ngu() === "en"; b.textContent = "";
    du.forEach(function (d, i) {
      const Aci = d.m * G * d.h, Atp = d.U * d.I * d.t, tr = document.createElement("tr");
      [String(i + 1), MP.so(d.m, 2), MP.so(d.U, 2), MP.so(d.I, 3), MP.so(d.t, 2), MP.so(Aci, 2), MP.so(Atp, 2), MP.so(Aci / Atp * 100, 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = en ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    $("kq").textContent = du.length ? MP.t("A_ci = mgh là công có ích (nâng vật); A_tp = UIt là điện năng động cơ tiêu thụ; H = A_ci/A_tp.", "A_useful = mgh is the useful work (lifting the load); A_total = UIt is the electrical energy used; H = A_useful/A_total.") : "";
  }
  $("m").addEventListener("change", function () { if (!chay) datLai(); });
  $("bat").addEventListener("click", bat);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ve(); });
  datLai(); bang();
})();
