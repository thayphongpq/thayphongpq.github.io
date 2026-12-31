/* Lái drone (Vật lí 10, Bài 15–17). Phần vật lí ở loi/drone.js. */
(function () {
  "use strict";
  const D = window.Drone, $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 380, S = 12, DAT = 322, KN = 7, KCAN = 0.5;
  const cv = $("cv"), dtv = $("dt"), du = [];
  let ctx = MP.ve(cv, W, H), cdt = MP.ve(dtv, W, 200);
  let s, t, chay = false, truoc = null, vet, thu = "", treoGiu = 0, x0 = 0, xong = false, ghiCham = "";
  const m = function () { return +$("m").value; }, T = function () { return +$("T").value; };
  const goc = function () { return +$("a").value * Math.PI / 180; };
  const dk = function () { return { m: m(), T: T(), a: goc(), k: $("can").checked ? KCAN : 0 }; };
  function sp(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en dong'>" + en + "</span>"; }
  function datT(v) { $("T").value = (Math.round(v * 100) / 100).toFixed(2); }

  function lamLai() {
    thu = $("thu").value; chay = false; truoc = null; t = 0; treoGiu = 0; xong = false; ghiCham = "";
    s = { x: 0, y: 0, vx: 0, vy: 0 };
    if (thu === "ha") { s.y = 20; datT(D.treo(m())); $("a").value = 0; }
    if (thu === "ngang") { s.y = 10; datT(D.treo(m())); $("a").value = 0; }
    x0 = s.x; vet = [];
    $("thong-bao").innerHTML = thu === "treo" ? sp("Đưa drone lên độ cao 5–15 m rồi giữ cho nó đứng yên 3 giây.", "Take the drone up to 5–15 m and hold it still for 3 seconds.")
      : thu === "ha" ? sp("Drone đang treo ở 20 m. Giảm lực đẩy cho drone hạ xuống, rồi tăng lại cho kịp hãm để chạm đất dưới 1 m/s.", "The drone is hovering at 20 m. Lower the thrust to descend, then raise it in time to touch down under 1 m/s.")
      : thu === "ngang" ? sp("Drone đang treo ở 10 m. Nghiêng thân và chỉnh lực đẩy để bay sang phải 20 m mà độ cao không lệch quá 1 m.", "The drone is hovering at 10 m. Tilt it and adjust the thrust to fly 20 m to the right while staying within 1 m of 10 m.") : "";
    nhan(); nutChay(); ve();
  }
  function nutChay() { $("chay").innerHTML = chay ? "<span class='vi'>Tạm dừng</span><span class='en'>Pause</span>" : "<span class='vi'>Chạy</span><span class='en'>Run</span>"; }
  function nhan() {
    $("m-ra").textContent = MP.so(m(), 2) + " kg"; $("T-ra").textContent = MP.so(T(), 2) + " N"; $("a-ra").textContent = $("a").value + "°";
  }

  /* ---------- vẽ ---------- */
  function mui(c, x, y, dx, dy, mau, nhan, net) {
    const L = Math.hypot(dx, dy); if (L < 2) return;
    c.save(); c.strokeStyle = c.fillStyle = mau; c.lineWidth = net ? 2 : 3.5; if (net) c.setLineDash([6, 4]);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + dx, y + dy); c.stroke(); c.setLineDash([]);
    if (!net) { const ux = dx / L, uy = dy / L; c.beginPath(); c.moveTo(x + dx, y + dy); c.lineTo(x + dx - 11 * ux - 5 * uy, y + dy - 11 * uy + 5 * ux); c.lineTo(x + dx - 11 * ux + 5 * uy, y + dy - 11 * uy - 5 * ux); c.closePath(); c.fill(); }
    if (nhan) { c.font = "italic 700 15px 'Cambria Math', Cambria, serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 4; c.strokeStyle = "rgba(255,255,255,.85)"; const ox = x + dx + (dx / L) * 14, oy = y + dy + (dy / L) * 14; c.strokeText(nhan, ox, oy); c.fillText(nhan, ox, oy); }
    c.restore();
  }
  function veDrone(c, X, Y, a, T) {
    c.save(); c.translate(X, Y); c.rotate(a);
    // chân đế
    c.strokeStyle = "#2b3440"; c.lineWidth = 3; c.beginPath(); c.moveTo(-18, 0); c.lineTo(-12, -14); c.moveTo(18, 0); c.lineTo(12, -14); c.moveTo(-24, 0); c.lineTo(-8, 0); c.moveTo(8, 0); c.lineTo(24, 0); c.stroke();
    // tay đòn
    MP.bong(c, .6); c.fillStyle = "#37475a"; c.fillRect(-44, -24, 88, 6); MP.bong(c, 0);
    // thân
    const g = c.createLinearGradient(0, -34, 0, -12); g.addColorStop(0, "#f2f5f8"); g.addColorStop(1, "#a9b6c3");
    c.fillStyle = g; c.beginPath(); c.roundRect(-20, -34, 40, 20, 7); c.fill(); c.strokeStyle = "#5b6877"; c.lineWidth = 1; c.stroke();
    c.fillStyle = "#1d6fd8"; c.beginPath(); c.arc(12, -24, 3, 0, 7); c.fill();
    // động cơ và cánh quạt (nhìn ngang thấy 2)
    [-40, 40].forEach(function (px) {
      c.fillStyle = "#2b3440"; c.fillRect(px - 4, -34, 8, 12);
      const quay = T > 0.05, rong = 26;
      c.fillStyle = quay ? "rgba(120,140,160," + Math.min(.55, .15 + T / 40) + ")" : "#556372";
      c.beginPath(); c.ellipse(px, -36, rong, quay ? 3.5 : 2, 0, 0, 7); c.fill();
    });
    c.restore();
  }
  function ve() {
    const c = ctx, L = D.luc(s, dk());
    const camX = s.x, camY = Math.max(0, s.y - 17);
    const X = function (x) { return W / 2 + (x - camX) * S; }, Y = function (y) { return DAT - (y - camY) * S; };
    // trời
    const tr = c.createLinearGradient(0, 0, 0, H); tr.addColorStop(0, "#9fd0f5"); tr.addColorStop(1, "#e8f4fd");
    c.fillStyle = tr; c.fillRect(0, 0, W, H);
    // mây trôi chậm (thị sai)
    c.fillStyle = "rgba(255,255,255,.85)";
    for (let i = -2; i < 8; i++) {
      const wx = i * 23 + 7, px = W / 2 + (wx - camX * 0.4) * S * 0.6, py = 60 + ((i * 37) % 70) + camY * S * 0.3;
      const xx = ((px % (W + 200)) + W + 200) % (W + 200) - 100;
      c.beginPath(); c.ellipse(xx, py, 34, 12, 0, 0, 7); c.ellipse(xx + 22, py - 8, 22, 12, 0, 0, 7); c.fill();
    }
    // vùng mục tiêu của thử thách
    if (thu === "treo") { c.fillStyle = "rgba(108,240,138,.18)"; c.fillRect(0, Y(15), W, Y(5) - Y(15)); }
    if (thu === "ngang") {
      c.fillStyle = "rgba(108,240,138,.18)"; c.fillRect(X(x0), Y(11), 20 * S, 2 * S);
      c.strokeStyle = "#1f8a4c"; c.lineWidth = 2; c.setLineDash([6, 4]);
      [x0, x0 + 20].forEach(function (xx) { c.beginPath(); c.moveTo(X(xx), Y(11) - 20); c.lineTo(X(xx), Y(9) + 20); c.stroke(); });
      c.setLineDash([]);
    }
    // mặt đất
    const yd = Y(0);
    if (yd < H) {
      const g = c.createLinearGradient(0, yd, 0, H); g.addColorStop(0, "#6fb25a"); g.addColorStop(.15, "#4f8f3d"); g.addColorStop(1, "#3d6e2f");
      c.fillStyle = g; c.fillRect(0, yd, W, H - yd);
      c.fillStyle = "#fff"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
      for (let xx = Math.floor((camX - 30) / 5) * 5; xx <= camX + 30; xx += 5) {
        const px = X(xx); if (px < 62 || px > W + 10) continue; // không viết đè lên thước độ cao bên trái
        c.fillRect(px - 1, yd, 2, 8); c.fillText(MP.so(xx, 0) + " m", px, yd + 20);
      }
    }
    // thước độ cao bên trái
    c.fillStyle = "rgba(16,32,47,.75)"; c.fillRect(0, 0, 46, H);
    c.fillStyle = "#e8f0f8"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.textBaseline = "middle";
    for (let h = Math.ceil(camY); h <= camY + 32; h++) {
      const py = Y(h); if (py < 0 || py > H) continue;
      c.fillRect(38, py, h % 5 === 0 ? 8 : 4, 1); if (h % 5 === 0) c.fillText(h + " m", 34, py);
    }
    // vết bay
    if (vet.length > 1) {
      c.strokeStyle = "rgba(29,111,216,.45)"; c.lineWidth = 2; c.beginPath();
      vet.forEach(function (p, i) { const px = X(p.x), py = Y(p.y) - 26; if (i) c.lineTo(px, py); else c.moveTo(px, py); }); c.stroke();
    }
    // drone (hình vẽ phóng to so với thước)
    const DX = X(s.x), DY = Y(s.y), a = goc();
    veDrone(c, DX, DY, a, T());
    const tx = DX + 26 * Math.sin(a), ty = DY - 26 * Math.cos(a); // tâm thân
    // bóng trên mặt đất
    if (yd < H) { c.fillStyle = "rgba(0,0,0," + Math.max(.05, .3 - s.y * .015) + ")"; c.beginPath(); c.ellipse(DX, yd + 2, 30, 5, 0, 0, 7); c.fill(); }
    if ($("luc").checked) {
      mui(c, tx, ty, 0, L.P * KN, "#d93025", "P");
      if (L.T > 0.01) mui(c, tx, ty, L.Tx * KN, -L.Ty * KN, "#1f8a4c", "T");
      if (Math.abs(a) > 0.01 && L.T > 0.01) { mui(c, tx, ty, L.Tx * KN, 0, "#1f8a4c", "", true); mui(c, tx, ty, 0, -L.Ty * KN, "#1f8a4c", "", true); }
      if (Math.hypot(L.Cx, L.Cy) > 0.05) mui(c, tx, ty, L.Cx * KN, -L.Cy * KN, "#e8710a", "Fc");
      if (L.N > 0.01) mui(c, DX + 14, yd, 0, -L.N * KN, "#1d6fd8", "N"); // lệch sang phải để không đè lên mũi tên P
    }
    c.fillStyle = "rgba(16,32,47,.55)"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "right"; c.textBaseline = "alphabetic";
    c.fillText(MP.t("Drone vẽ phóng to · mũi tên 1 N ≈ 7 px", "Drone enlarged · arrows 1 N ≈ 7 px"), W - 8, 16);
    soDo(L); veDoThi();
  }
  function soDo(L) {
    $("dongho").textContent = "t = " + MP.so(t, 1) + " s";
    const f = MP.so;
    $("so").innerHTML = "<table><tbody>" +
      "<tr><th>" + sp("Độ cao h", "Height h") + "</th><td>" + f(s.y, 2) + " m</td><th>" + sp("Vị trí ngang x", "Position x") + "</th><td>" + f(s.x, 2) + " m</td></tr>" +
      "<tr><th>vₓ</th><td>" + f(s.vx, 2) + " m/s</td><th>v_y</th><td>" + f(s.vy, 2) + " m/s</td></tr>" +
      "<tr><th>aₓ</th><td>" + f(L.ax, 2) + " m/s²</td><th>a_y</th><td>" + f(L.ay, 2) + " m/s²</td></tr>" +
      "<tr><th>P = mg</th><td>" + f(L.P, 2) + " N</td><th>T</th><td>" + f(L.T, 2) + " N</td></tr>" +
      "<tr><th>Tₓ = T sinα</th><td>" + f(L.Tx, 2) + " N</td><th>T_y = T cosα</th><td>" + f(L.Ty, 2) + " N</td></tr>" +
      "<tr><th>Fc</th><td>" + f(Math.hypot(L.Cx, L.Cy), 2) + " N</td><th>N</th><td>" + f(L.N, 2) + " N</td></tr>" +
      "</tbody></table>" + (ghiCham ? "<p>" + ghiCham + "</p>" : "");
  }
  function veDoThi() {
    const c = cdt; MP.nenDoThi(c, W, 200);
    const t1 = Math.max(10, t), t0 = Math.max(0, t1 - 20), d = vet.filter(function (p) { return p.t >= t0; });
    let hMax = 5, vMax = 2;
    d.forEach(function (p) { hMax = Math.max(hMax, p.y * 1.15); vMax = Math.max(vMax, Math.abs(p.vy) * 1.2, Math.abs(p.vx) * 1.2); });
    MP.doThi(c, { x: 46, y: 22, w: 240, h: 140 }, { xMin: t0, xMax: t1, yMin: 0, yMax: hMax, tenX: "t (s)", tenY: "h (m)", soLeY: hMax < 8 ? 1 : 0 },
      [{ diem: d.map(function (p) { return [p.t, p.y]; }), mau: "#1d6fd8" }]);
    MP.doThi(c, { x: 376, y: 22, w: 240, h: 140 }, { xMin: t0, xMax: t1, yMin: -vMax, yMax: vMax, tenX: "t (s)", tenY: "v (m/s)", soLeY: vMax < 4 ? 1 : 0 },
      [{ diem: d.map(function (p) { return [p.t, p.vy]; }), mau: "#e8710a" }, { diem: d.map(function (p) { return [p.t, p.vx]; }), mau: "#7b3fbf", net: [5, 4] }]);
    c.fillStyle = "#5b6877"; c.font = "11px 'Be Vietnam Pro', Arial"; c.textAlign = "left"; c.textBaseline = "alphabetic";
    c.fillText(MP.t("cam: v_y (lên dương) · tím đứt: vₓ", "orange: v_y · purple: vₓ"), 300, 196);
  }

  /* ---------- chạy ---------- */
  function kiemThu(L, h) {
    if (xong) return;
    if (thu === "treo") {
      const yen = s.y >= 5 && s.y <= 15 && Math.abs(s.vy) < 0.1 && Math.abs(L.ay) < 0.05;
      treoGiu = yen ? treoGiu + h : 0;
      if (yen) $("thong-bao").innerHTML = sp("Đang giữ: " + MP.so(treoGiu, 1) + " / 3 s", "Holding: " + MP.so(treoGiu, 1) + " / 3 s");
      if (treoGiu >= 3) { xong = true; chay = false; nutChay(); $("thong-bao").innerHTML = sp("Đạt! Drone treo lơ lửng ở " + MP.so(s.y, 1) + " m với T = " + MP.so(T(), 2) + " N, gần bằng P = " + MP.so(L.P, 2) + " N.", "Done! The drone hovers at " + MP.so(s.y, 1) + " m with T = " + MP.so(T(), 2) + " N, close to P = " + MP.so(L.P, 2) + " N."); }
    }
    if (thu === "ngang") {
      if (Math.abs(s.y - 10) > 1) { xong = true; chay = false; nutChay(); $("thong-bao").innerHTML = sp("Chưa đạt: độ cao lệch quá 1 m (h = " + MP.so(s.y, 1) + " m). Bấm Làm lại để thử lại.", "Not yet: the height moved more than 1 m (h = " + MP.so(s.y, 1) + " m). Press Reset to try again."); }
      else if (s.x - x0 >= 20) { xong = true; chay = false; nutChay(); $("thong-bao").innerHTML = sp("Đạt! Bay ngang 20 m mất " + MP.so(t, 1) + " s. Kiểm tra: T·cosα = " + MP.so(L.Ty, 2) + " N so với P = " + MP.so(L.P, 2) + " N.", "Done! 20 m sideways in " + MP.so(t, 1) + " s. Check: T·cosα = " + MP.so(L.Ty, 2) + " N against P = " + MP.so(L.P, 2) + " N."); }
    }
  }
  function vong(now) {
    if (!chay) return;
    const h = Math.min(0.05, (now - (truoc || now)) / 1000); truoc = now;
    const r = D.buoc(s, dk(), h); s = r.s; t += h;
    if (r.cham != null && r.cham > 0.02) {
      ghiCham = sp("Chạm đất với tốc độ " + MP.so(r.cham, 2) + " m/s." + (r.cham > 3 ? " Drone thật sẽ hỏng khi va mạnh như vậy." : ""), "Touched down at " + MP.so(r.cham, 2) + " m/s." + (r.cham > 3 ? " A real drone would break in a crash like that." : ""));
      if (thu === "ha" && !xong) {
        xong = true; chay = false; nutChay();
        $("thong-bao").innerHTML = r.cham < 1 ? sp("Đạt! Hạ cánh êm, chạm đất " + MP.so(r.cham, 2) + " m/s.", "Done! Soft landing at " + MP.so(r.cham, 2) + " m/s.")
          : sp("Chưa đạt: chạm đất " + MP.so(r.cham, 2) + " m/s, quá 1 m/s. Gợi ý: tăng lực đẩy lớn hơn P sớm hơn để có gia tốc hướng lên mà hãm.", "Not yet: touchdown at " + MP.so(r.cham, 2) + " m/s, over 1 m/s. Hint: raise the thrust above P earlier so the upward acceleration can brake the fall.");
      }
    }
    if (!vet.length || t - vet[vet.length - 1].t > 0.05) { vet.push({ t: t, x: s.x, y: s.y, vx: s.vx, vy: s.vy }); if (vet.length > 1200) vet.shift(); }
    kiemThu(D.luc(s, dk()), h);
    ve();
    requestAnimationFrame(vong);
  }
  function ghi() {
    const L = D.luc(s, dk());
    du.push({ m: m(), T: T(), a: +$("a").value, P: L.P, ax: L.ax, ay: L.ay }); bang();
  }
  function bang() {
    $("bang").innerHTML = du.map(function (r, i) {
      return "<tr><td>" + (i + 1) + "</td><td>" + MP.so(r.m, 2) + "</td><td>" + MP.so(r.T, 2) + "</td><td>" + r.a + "°</td><td>" + MP.so(r.P, 2) + "</td><td>" + MP.so(r.ax, 2) + "</td><td>" + MP.so(r.ay, 2) + "</td></tr>";
    }).join("");
  }

  $("chay").addEventListener("click", function () { chay = !chay; truoc = null; nutChay(); if (chay) requestAnimationFrame(vong); });
  $("lai").addEventListener("click", lamLai);
  $("thu").addEventListener("change", lamLai);
  $("ghi").addEventListener("click", ghi);
  $("xoa").addEventListener("click", function () { du.length = 0; bang(); });
  ["m", "T", "a", "can", "luc"].forEach(function (id) { $(id).addEventListener("input", function () { nhan(); if (!chay) ve(); }); $(id).addEventListener("change", function () { nhan(); if (!chay) ve(); }); });
  MP.khiDoiNgu(function () { nhan(); bang(); ve(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); cdt = MP.ve(dtv, W, 200); ve(); });
  lamLai();
})();
