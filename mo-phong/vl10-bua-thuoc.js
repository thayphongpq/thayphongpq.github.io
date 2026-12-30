/* Búa treo trên thước ở mép bàn – trọng tâm thấp hơn điểm tựa, cân bằng bền (Vật lí 10, Bài 21).
   Đơn vị trong tính toán: cm, kg. Gốc toạ độ O ở mép bàn, trục x hướng ra ngoài bàn, trục y hướng lên. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const DAI = 30, MT = 0.03, MC = 0.1, MD = 0.5, CAN = 30, G = 9.8, S = 8, OX = 330, OY = 150, W = 640, H = 400, SAN = 380;
  const cv = $("cv"), du = [];
  let ctx = MP.ve(cv, W, H), goc = 0, truoc = 0, chay = false;
  const f = function (x, n) { const r = MP.so(x, n); return MP.ngu() === "en" ? r.replace(/,/g, ".") : r; };
  const p = function () { return +$("p").value; }, l = function () { return +$("l").value; }, coBua = function () { return $("bua").checked; };

  // Hình học của hệ trong hệ toạ độ gắn với thước (chưa quay).
  function hinh() {
    const x0 = -p(), x5 = 5 - p(), x20 = 20 - p();
    const thuoc = { m: MT, x: x0 + DAI / 2, y: 0.4 };
    const ds = [thuoc];
    let C = null, u = null, Lp = null, cg = null, dau = null;
    if (coBua()) {
      C = [x20, 0]; Lp = [x5, -l()];
      const dx = Lp[0] - C[0], dy = Lp[1] - C[1], d = Math.hypot(dx, dy);
      u = [dx / d, dy / d];
      cg = { m: MC, x: C[0] + u[0] * CAN / 2, y: C[1] + u[1] * CAN / 2 };
      dau = { m: MD, x: C[0] + u[0] * (CAN + 1.75), y: C[1] + u[1] * (CAN + 1.75) };
      ds.push(cg, dau);
    }
    const M = ds.reduce(function (s, v) { return s + v.m; }, 0);
    const xG = ds.reduce(function (s, v) { return s + v.m * v.x; }, 0) / M, yG = ds.reduce(function (s, v) { return s + v.m * v.y; }, 0) / M;
    let trang, gocCB;
    // p > 0: phần thước trên bàn chặn không cho đầu ngoài nâng lên, nên G ở phía trong thì thước nằm yên.
    // p = 0: chỉ đầu vạch 0 tựa lên mép bàn, hệ quay được cả hai phía tới khi G ở ngay dưới O.
    if (yG < 0 && (p() === 0 || xG > 1e-6)) { trang = "can"; gocCB = Math.atan2(xG, -yG); }
    else if (xG <= 1e-6 && p() > 0) { trang = "yen"; gocCB = 0; }
    else { trang = "roi"; gocCB = xG >= 0 ? 1.2 : -1.2; }
    const mB = coBua() ? MC + MD : 0, xB = coBua() ? (MC * cg.x + MD * dau.x) / mB : 0, yB = coBua() ? (MC * cg.y + MD * dau.y) / mB : 0;
    return { x0: x0, x5: x5, x20: x20, thuoc: thuoc, C: C, u: u, Lp: Lp, dau: dau, M: M, xG: xG, yG: yG, trang: trang, gocCB: gocCB, mB: mB, xB: xB, yB: yB };
  }
  // Toạ độ ngang (cm) của một điểm sau khi hệ quay góc a theo chiều kim đồng hồ quanh O.
  function xQuay(x, y, a) { return x * Math.cos(a) + y * Math.sin(a); }
  function man(x, y, a) { return [OX + S * (x * Math.cos(a) + y * Math.sin(a)), OY - S * (-x * Math.sin(a) + y * Math.cos(a))]; }

  function muiTen(c, x, y, dai, mau, nhan, ben) {
    if (dai < 2) return;
    c.strokeStyle = c.fillStyle = mau; c.lineWidth = 2.5;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + dai); c.stroke();
    c.beginPath(); c.moveTo(x, y + dai); c.lineTo(x - 5, y + dai - 9); c.lineTo(x + 5, y + dai - 9); c.fill(); c.lineWidth = 1;
    c.font = "600 12px 'Be Vietnam Pro', Arial"; c.textAlign = ben < 0 ? "right" : "left";
    c.fillStyle = "rgba(255,255,255,.85)"; const w = c.measureText(nhan).width + 6;
    const yc = Math.min(y + Math.max(dai, 30), SAN - 6);
    c.fillRect(ben < 0 ? x - 8 - w : x + 6, yc - 14, w, 16);
    c.fillStyle = mau; c.fillText(nhan, ben < 0 ? x - 11 : x + 9, yc - 2);
  }

  function ve() {
    const c = ctx, h = hinh(), a = goc;
    MP.nen(c, W, H, SAN);
    // bàn: mặt gỗ mỏng, chân bàn ở xa phía trong, gầm bàn để trống
    const gm = c.createLinearGradient(0, OY, 0, OY + 24); gm.addColorStop(0, "#c98f55"); gm.addColorStop(1, "#8a5528");
    MP.bong(c, .6); c.fillStyle = gm; c.fillRect(0, OY, OX, 24); MP.bong(c, 0);
    c.fillStyle = "#7a4a22"; c.fillRect(0, OY + 24, OX - 70, 10);
    const gc = c.createLinearGradient(30, 0, 54, 0); gc.addColorStop(0, "#6e4220"); gc.addColorStop(.5, "#a56d3b"); gc.addColorStop(1, "#6e4220");
    c.fillStyle = gc; c.fillRect(30, OY + 34, 24, SAN - OY - 34);
    c.fillStyle = "#17283b"; c.font = "italic 700 14px Cambria, serif"; c.textAlign = "left"; c.fillText("O", OX + 4, OY + 18);
    c.font = "11px 'Be Vietnam Pro', Arial"; c.fillStyle = "#5b6b7a"; c.textAlign = "right"; c.fillText(MP.t("O: mép bàn (điểm tựa)", "O: table edge (pivot)"), OX - 8, OY - 14);

    // hệ thước – búa quay quanh O
    c.save(); c.translate(OX, OY); c.rotate(a);
    if (h.C) {
      // vòng dây
      c.strokeStyle = "#5a4630"; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(S * (h.x5 - 0.5), -S * 0.8); c.quadraticCurveTo(S * (h.x5 - 1.6), S * l() / 2, S * h.Lp[0], -S * h.Lp[1]);
      c.moveTo(S * (h.x5 + 0.5), -S * 0.8); c.quadraticCurveTo(S * (h.x5 + 1.6), S * l() / 2, S * h.Lp[0], -S * h.Lp[1]); c.stroke();
      // cán búa
      const e = [h.C[0] + h.u[0] * CAN, h.C[1] + h.u[1] * CAN];
      c.lineCap = "round"; c.strokeStyle = "#6e4220"; c.lineWidth = S * 2.4; c.beginPath(); c.moveTo(S * h.C[0], -S * h.C[1]); c.lineTo(S * e[0], -S * e[1]); c.stroke();
      c.strokeStyle = "#c28a52"; c.lineWidth = S * 1.4; c.beginPath(); c.moveTo(S * h.C[0], -S * h.C[1]); c.lineTo(S * e[0], -S * e[1]); c.stroke();
      c.lineCap = "butt"; c.lineWidth = 1;
      // đầu búa: khối thép vuông góc với cán
      c.save(); c.translate(S * h.dau.x, -S * h.dau.y); c.rotate(Math.atan2(-h.u[1], h.u[0]));
      const gd = c.createLinearGradient(-S * 1.75, 0, S * 1.75, 0); gd.addColorStop(0, "#4d5865"); gd.addColorStop(.45, "#e9eef3"); gd.addColorStop(1, "#5f6b78");
      MP.bong(c, .6); c.fillStyle = gd; c.beginPath(); c.roundRect(-S * 1.75, -S * 5.5, S * 3.5, S * 11, 4); c.fill(); MP.bong(c, 0);
      c.fillStyle = "#3a4652"; c.fillRect(-S * 1.75, -S * 5.5, S * 3.5, S * 0.8);
      c.restore();
    }
    // thước gỗ có vạch chia
    const gt = c.createLinearGradient(0, -S * 0.8, 0, 0); gt.addColorStop(0, "#f2d9a6"); gt.addColorStop(1, "#c79a5a");
    MP.bong(c, .5); c.fillStyle = gt; c.fillRect(S * h.x0, -S * 0.8, S * DAI, S * 0.8); MP.bong(c, 0);
    c.strokeStyle = "#5a4630"; c.strokeRect(S * h.x0, -S * 0.8, S * DAI, S * 0.8);
    c.fillStyle = "#3d2f20"; c.font = "9px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    for (let i = 0; i <= DAI; i++) { const x = S * (h.x0 + i); c.fillRect(x, -S * 0.8, 1, i % 5 ? 2 : 4); if (i % 5 === 0 && i > 0 && i < DAI) c.fillText(String(i), x, -1); }
    c.restore();

    // trọng tâm G và trọng lực
    if ($("hienG").checked) {
      const k = 10; // px trên 1 N
      const pT = man(h.thuoc.x, h.thuoc.y, a);
      muiTen(c, pT[0], pT[1], MT * G * k, "#2a5d8f", MP.t("P thước", "W ruler") + " = " + f(MT * G, 2) + " N", 1);
      if (h.C) { const pB = man(h.xB, h.yB, a); muiTen(c, pB[0], pB[1], h.mB * G * k, "#8a3fb0", MP.t("P búa", "W hammer") + " = " + f(h.mB * G, 2) + " N", -1); }
      const pG = man(h.xG, h.yG, a);
      c.strokeStyle = "rgba(200,68,27,.7)"; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(OX, 20); c.lineTo(OX, SAN); c.stroke(); c.setLineDash([]);
      c.fillStyle = "#c8441b"; c.strokeStyle = "#fff"; c.lineWidth = 2; c.beginPath(); c.arc(pG[0], pG[1], 6, 0, 2 * Math.PI); c.fill(); c.stroke(); c.lineWidth = 1;
      c.font = "italic 700 15px Cambria, serif"; c.textAlign = "left"; c.fillStyle = "rgba(255,255,255,.85)"; c.fillRect(pG[0] + 8, pG[1] - 8, 14, 17); c.fillStyle = "#c8441b"; c.fillText("G", pG[0] + 9, pG[1] + 5);
    }
    // dòng trạng thái
    c.textAlign = "left"; c.font = "600 13px 'Be Vietnam Pro', Arial"; c.fillStyle = "#17283b";
    const tt = { yen: MP.t("Thước nằm yên trên mặt bàn", "The ruler lies still on the table"), can: MP.t("Cân bằng trên mép bàn, G ở ngay dưới O", "Balanced on the edge, G straight below O"), roi: MP.t("Hệ quay quanh mép bàn và rơi", "The system turns about the edge and falls") }[h.trang];
    c.fillText(tt, 16, 24);
    soLieu(h);
  }

  function soLieu(h) {
    const a = goc, xg = xQuay(h.xG, h.yG, a), mT = MT * G * xQuay(h.thuoc.x, h.thuoc.y, a) / 100, mB = h.C ? h.mB * G * xQuay(h.xB, h.yB, a) / 100 : 0;
    $("so-lieu").innerHTML =
      "<div><small>x<sub>G</sub> " + MP.t("(lúc thước nằm ngang)", "(ruler level)") + "</small><b>" + f(h.xG, 1) + " cm</b></div>" +
      "<div><small>y<sub>G</sub></small><b>" + f(h.yG, 1) + " cm</b></div>" +
      "<div><small>M<sub>" + MP.t("thước", "ruler") + "</sub> " + MP.t("quanh O", "about O") + "</small><b>" + f(mT, 3) + " N·m</b></div>" +
      "<div><small>M<sub>" + MP.t("búa", "hammer") + "</sub> " + MP.t("quanh O", "about O") + "</small><b>" + f(mB, 3) + " N·m</b></div>" +
      "<div><small>" + MP.t("Góc nghiêng (↑ đầu ngoài nâng, ↓ chúc)", "Tilt (↑ outer end up, ↓ down)") + "</small><b>" + f(Math.abs(a) * 180 / Math.PI, 1) + "°" + (Math.abs(a) < 0.002 ? "" : a > 0 ? " ↓" : " ↑") + "</b></div>" +
      "<div><small>" + MP.t("Hoành độ G hiện tại", "G's horizontal position now") + "</small><b>" + f(xg, 1) + " cm</b></div>";
    const vi = { yen: "Trọng tâm G nằm phía trong mép bàn (x_G < 0): tổng moment của trọng lực quanh O kéo thước ép xuống mặt bàn, nên thước nằm yên.", can: "G thấp hơn điểm tựa O: hệ quay một góc nhỏ tới khi G ở ngay dưới O. Khi đó tổng moment của trọng lực quanh O bằng 0 (moment của búa cân bằng moment của thước) và hệ cân bằng bền: lệch đi một chút thì moment lại kéo hệ trở về.", roi: "G lệch ra ngoài mép bàn và không thấp hơn O: moment của trọng lực làm hệ quay mãi, không có vị trí cân bằng nên hệ rơi." }[h.trang];
    const en = { yen: "G is on the table side of the edge (x_G < 0): the total moment of the weights about O presses the ruler onto the table, so it lies still.", can: "G is below the pivot O: the system turns a little until G is straight below O. The total moment of the weights about O is then zero (the hammer's moment balances the ruler's) and the equilibrium is stable: tip it a little and the moment pulls it back.", roi: "G is beyond the edge and not below O: the moment of the weight keeps turning the system outwards, so there is no balanced position." }[h.trang];
    $("kq").innerHTML = "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>";
  }

  function vong(now) {
    const dt = truoc ? Math.min(0.05, (now - truoc) / 1000) : 0.016; truoc = now;
    const h = hinh(), dich = h.gocCB;
    goc += (dich - goc) * Math.min(1, dt * (h.trang === "roi" ? 2.5 : 5));
    ve();
    if (Math.abs(dich - goc) > 1e-4) requestAnimationFrame(vong); else { goc = dich; ve(); chay = false; }
  }
  function doi() {
    $("p-ra").textContent = p() + " cm"; $("l-ra").textContent = l() + " cm";
    $("l").disabled = !coBua();
    if (!chay) { chay = true; truoc = 0; requestAnimationFrame(vong); }
  }
  function bang() {
    const b = $("bang"); b.textContent = "";
    du.forEach(function (d, i) {
      const tr = document.createElement("tr");
      const kq = { yen: MP.t("nằm yên trên bàn", "lies on the table"), can: MP.t("cân bằng trên mép", "balances on the edge"), roi: MP.t("rơi", "falls") }[d.trang];
      [String(i + 1), String(d.p), d.bua ? String(d.l) : "–", d.bua ? MP.t("có", "yes") : MP.t("không", "no"), f(d.xG, 1), f(d.yG, 1), d.trang === "roi" ? "–" : f(Math.abs(d.goc), 1) + "°" + (Math.abs(d.goc) < 0.05 ? "" : d.goc > 0 ? " ↓" : " ↑"), kq].forEach(function (x) {
        const td = document.createElement("td"); td.textContent = x; tr.appendChild(td);
      });
      b.appendChild(tr);
    });
  }
  ["p", "l"].forEach(function (id) { $(id).addEventListener("input", doi); });
  ["bua", "hienG"].forEach(function (id) { $(id).addEventListener("change", doi); });
  $("ghi").addEventListener("click", function () {
    const h = hinh(); du.push({ p: p(), l: l(), bua: coBua(), xG: h.xG, yG: h.yG, goc: h.gocCB * 180 / Math.PI, trang: h.trang }); bang();
  });
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  MP.khiDoiNgu(function () { ve(); bang(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ve(); });
  goc = hinh().gocCB; doi(); ve(); bang();
})();
