/* Tổng hợp hai lực song song cùng chiều (Vật lí 10, Bài 22). */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const PQ = 0.50, LT = 60, cv = $("cv"), du = [];
  let ctx = MP.ve(cv, 640, 400), goc = 0, gocDich = 0, dang = false;
  const v = function (id) { return +$(id).value; };
  function momen() { return v("n1") * PQ * (v("xA") - v("xO")) + v("n2") * PQ * (v("xB") - v("xO")); } // N.cm, dương: nghiêng phải xuống
  function thangBang() { return Math.abs(momen()) < 0.26 * (v("n1") + v("n2")) * PQ; } // O lệch điểm đúng dưới 0,26 cm
  function ve() {
    const c = ctx; MP.nen(c, 640, 400, 360);
    const X0 = 50, S = 9, xO = X0 + v("xO") * S, yO = 150;
    // giá treo và lực kế
    MP.kimLoai(c, 20, 14, 600, 12, true);
    const F = v("n1") * PQ + v("n2") * PQ, dan = 18 + F * 6;
    c.fillStyle = "#3b434c"; c.fillRect(xO - 2, 26, 4, 10);
    MP.bong(c, .5); c.fillStyle = "#e9eef3"; c.beginPath(); c.roundRect(xO - 14, 36, 28, 70, 6); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#6b7682"; c.lineWidth = 2; c.beginPath(); c.moveTo(xO, 42);
    for (let i = 0; i <= 40; i++) c.lineTo(xO + Math.sin(i / 40 * 12 * Math.PI) * 6, 42 + i / 40 * (dan));
    c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#c8441b"; c.fillRect(xO - 12, 42 + dan, 24, 2);
    c.strokeStyle = "#3b434c"; c.lineWidth = 2; c.beginPath(); c.moveTo(xO, 44 + dan); c.lineTo(xO, yO - 6); c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17283b"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(MP.t("Lực kế", "Balance") + ": " + MP.so(docF(), 2) + " N", xO + 20, 70);
    // thước quay quanh O
    c.save(); c.translate(xO, yO); c.rotate(goc);
    const L0 = -v("xO") * S, L1 = (LT - v("xO")) * S;
    MP.bong(c, .6); c.fillStyle = "#fbf3d9"; c.fillRect(L0, -8, L1 - L0, 16); MP.bong(c, 0);
    c.fillStyle = "#17283b"; c.font = "10px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let cm = 0; cm <= LT; cm++) { const xx = L0 + cm * S, d = cm % 10 === 0 ? 8 : cm % 5 === 0 ? 6 : 3; c.fillRect(xx, -8, 1, d); if (cm % 10 === 0) c.fillText(String(cm), xx, 6); }
    c.fillStyle = "#c8441b"; c.beginPath(); c.arc(0, 0, 3.5, 0, 6.3); c.fill();
    // quả nặng
    [["A", v("xA"), v("n1"), "#2a5d8f"], ["B", v("xB"), v("n2"), "#0b7a75"]].forEach(function (q) {
      const xx = L0 + q[1] * S;
      c.restore(); c.save();
      // quả nặng luôn treo thẳng đứng: tính toạ độ điểm móc sau khi quay
      const px = xO + Math.cos(goc) * (xx) - Math.sin(goc) * 8, py = yO + Math.sin(goc) * (xx) + Math.cos(goc) * 8;
      c.strokeStyle = "#3b434c"; c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + 24); c.stroke();
      for (let i = 0; i < q[2]; i++) {
        const g = c.createLinearGradient(px - 13, 0, px + 13, 0); g.addColorStop(0, "#7d8996"); g.addColorStop(.45, "#eef2f6"); g.addColorStop(1, "#6b7682");
        MP.bong(c, .4); c.fillStyle = g; c.beginPath(); c.roundRect(px - 13, py + 24 + i * 15, 26, 13, 3); c.fill(); MP.bong(c, 0);
      }
      c.fillStyle = q[3]; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      c.fillText(q[0] + " (" + MP.so(q[2] * PQ, 2) + " N)", px, py + 24 + q[2] * 15 + 16);
      // mũi tên lực
      c.strokeStyle = q[3]; c.lineWidth = 2.5; c.beginPath(); c.moveTo(px + 20, py); c.lineTo(px + 20, py + 20 + q[2] * 12); c.stroke();
      c.beginPath(); c.moveTo(px + 14, py + 12 + q[2] * 12); c.lineTo(px + 20, py + 22 + q[2] * 12); c.lineTo(px + 26, py + 12 + q[2] * 12); c.stroke(); c.lineWidth = 1;
      c.restore(); c.save(); c.translate(xO, yO); c.rotate(goc);
    });
    c.restore();
    // ống thăng bằng
    c.fillStyle = thangBang() ? "#0b7a75" : "#c8441b"; c.beginPath(); c.roundRect(16, 368, 330, 26, 8); c.fill();
    c.fillStyle = "#fff"; c.font = "600 14px 'Be Vietnam Pro', Arial"; c.textAlign = "left";
    c.fillText(thangBang() ? MP.t("Thước nằm ngang – thăng bằng", "Ruler level – balanced") : MP.t("Thước bị nghiêng – dịch điểm O", "Ruler tilted – move O"), 26, 386, 312);
  }
  let fDoc = null;
  function docF() { return fDoc == null ? v("n1") * PQ + v("n2") * PQ : fDoc; }
  function vong() {
    goc += (gocDich - goc) * 0.18; ve();
    if (Math.abs(gocDich - goc) > 1e-4) requestAnimationFrame(vong); else { goc = gocDich; ve(); dang = false; }
  }
  function capNhat() {
    ["n1", "n2"].forEach(function (id) { $(id + "-ra").textContent = $(id).value; });
    ["xA", "xB", "xO"].forEach(function (id) { $(id + "-ra").textContent = MP.so(v(id), 1) + " cm"; });
    fDoc = Math.round(MP.gauss(v("n1") * PQ + v("n2") * PQ, 0.02) * 100) / 100;
    const M = momen(); gocDich = Math.max(-0.2, Math.min(0.2, M * 0.012));
    $("trang-thai").textContent = thangBang() ? MP.t("Thăng bằng: đọc lực kế và ghi số đo.", "Balanced: read the balance and record.") : MP.t("Chưa thăng bằng.", "Not balanced yet.");
    if (!dang) { dang = true; requestAnimationFrame(vong); }
  }
  function ghi() {
    if (!thangBang()) { $("trang-thai").textContent = MP.t("Thước còn nghiêng. Dịch điểm O cho thước nằm ngang rồi mới ghi.", "The ruler is still tilted. Move O until it is level, then record."); return; }
    du.push({ F1: v("n1") * PQ, d1: Math.abs(v("xO") - v("xA")), F2: v("n2") * PQ, d2: Math.abs(v("xB") - v("xO")), F: docF() }); bang();
  }
  function bang() {
    const b = $("bang"), en = MP.ngu() === "en"; b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      [String(i + 1), MP.so(d.F1, 2), MP.so(d.d1, 1), MP.so(d.F2, 2), MP.so(d.d2, 1), MP.so(d.F, 2), MP.so(d.F1 + d.F2, 2), MP.so(d.F1 * d.d1, 1), MP.so(d.F2 * d.d2, 1)].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = en ? x.replace(/,/g, ".") : x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
    $("kq").textContent = du.length ? MP.t("F₁d₁ và F₂d₂ tính bằng N.cm. So sánh hai cột cuối, và cột lực kế với F₁ + F₂.", "F₁d₁ and F₂d₂ are in N.cm. Compare the last two columns, and the balance column with F₁ + F₂.") : "";
  }
  ["n1", "n2", "xA", "xB", "xO"].forEach(function (id) { $(id).addEventListener("input", capNhat); });
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { capNhat(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, 640, 400); ve(); });
  capNhat(); bang();
})();
