(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d");
  var th = 0, chay = true, toc = 30, t0 = performance.now();
  var R = 60, L = 170, cx = 330, cy = 430, eps = 9;
  var KY = ["Nạp", "Nén", "Cháy – giãn nở (sinh công)", "Thải"];
  function ky(a) { return Math.floor(((a % 720) + 720) % 720 / 180); }
  function yPit(a) { var r = a * Math.PI / 180; return cy - (R * Math.cos(r) + Math.sqrt(L * L - Math.pow(R * Math.sin(r), 2))); }
  function theTich(a) { var yT = yPit(0), yD = yPit(180); var s = (yPit(a) - yT) / (yD - yT); return 1 + (eps - 1) * s; } /* V/Vc */
  function apSuat(a) { /* áp suất tương đối theo chu trình Otto đơn giản */
    var k = ky(a), V = theTich(a), g = 1.35;
    if (k === 0) return 0.9; if (k === 3) return 1.1;
    if (k === 1) return 0.9 * Math.pow(eps / V, g);
    var p3 = 0.9 * Math.pow(eps, g) * 3.2; return Math.max(1.1, p3 * Math.pow(1 / V, g));
  }
  function moNap(a) { var x = ((a % 720) + 720) % 720; return x > 0 && x < 180 ? Math.sin(x / 180 * Math.PI) : 0; }
  function moThai(a) { var x = ((a % 720) + 720) % 720; return x > 540 && x < 720 ? Math.sin((x - 540) / 180 * Math.PI) : 0; }
  function ve() {
    c.clearRect(0, 0, 1000, 560);
    var a = th, r = a * Math.PI / 180, yp = yPit(a), k = ky(a);
    var px = cx + R * Math.sin(r), py = cy - R * Math.cos(r);
    var yT = yPit(0), xl = 70, top = yT - 70;
    /* khí trong xi lanh */
    var mau = ["#bfdbfe", "#93c5fd", "#fdba74", "#d6d3d1"][k];
    if (k === 2 && ((a % 720) + 720) % 720 < 380) mau = "#f97316";
    c.fillStyle = mau; c.fillRect(cx - xl, top, 2 * xl, yp - 25 - top);
    /* thành xi lanh, nắp */
    c.strokeStyle = "#334155"; c.lineWidth = 8; c.beginPath(); c.moveTo(cx - xl - 4, top - 4); c.lineTo(cx - xl - 4, yPit(180) + 40); c.moveTo(cx + xl + 4, top - 4); c.lineTo(cx + xl + 4, yPit(180) + 40); c.stroke();
    c.fillStyle = "#475569"; c.fillRect(cx - xl - 8, top - 26, 2 * xl + 16, 22);
    /* xupap */
    function xupap(x, mo, ten, mauV, lx) { var h = mo * 16; c.fillStyle = mauV; c.fillRect(x - 3, top - 60 + h, 6, 40); c.beginPath(); c.moveTo(x - 20, top - 4 + h); c.lineTo(x + 20, top - 4 + h); c.lineTo(x + 6, top - 16 + h); c.lineTo(x - 6, top - 16 + h); c.fill(); c.fillStyle = "#0f172a"; c.font = "15px sans-serif"; c.fillText(ten + (mo > 0.02 ? " (mở)" : " (đóng)"), lx, top - 68); }
    xupap(cx - 38, moNap(a), "Xupap nạp", "#2563eb", cx - 200); xupap(cx + 38, moThai(a), "Xupap thải", "#78716c", cx + 30);
    /* bugi */
    c.fillStyle = "#1e293b"; c.fillRect(cx - 4, top - 44, 8, 22);
    var x720 = ((a % 720) + 720) % 720;
    if (x720 > 350 && x720 < 372) { c.fillStyle = "#facc15"; c.beginPath(); c.arc(cx, top - 2, 14, 0, 7); c.fill(); }
    /* pít-tông */
    c.fillStyle = "#64748b"; c.fillRect(cx - xl + 2, yp - 25, 2 * xl - 4, 50);
    c.fillStyle = "#334155"; for (var i = 0; i < 3; i++) c.fillRect(cx - xl + 2, yp - 20 + i * 8, 2 * xl - 4, 2);
    /* thanh truyền */
    c.strokeStyle = "#0f766e"; c.lineWidth = 14; c.beginPath(); c.moveTo(cx, yp); c.lineTo(px, py); c.stroke();
    /* trục khuỷu */
    c.strokeStyle = "#1e293b"; c.lineWidth = 18; c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
    c.fillStyle = "#1e293b"; c.beginPath(); c.arc(cx, cy, 16, 0, 7); c.fill();
    c.strokeStyle = "#94a3b8"; c.lineWidth = 1; c.setLineDash([4, 4]); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#0f172a"; c.font = "14px sans-serif";
    c.strokeStyle = "#f59e0b"; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(cx + xl + 6, yT - 25); c.lineTo(cx + xl + 30, yT - 25); c.moveTo(cx + xl + 6, yPit(180) - 25); c.lineTo(cx + xl + 30, yPit(180) - 25); c.stroke(); c.setLineDash([]); c.fillText("ĐCT", cx + xl + 34, yT - 20); c.fillText("ĐCD", cx + xl + 34, yPit(180) - 20);
    c.fillText("Pít-tông", cx - xl - 75, yp + 5); c.fillText("Thanh truyền", cx + 40, (yp + py) / 2); c.fillText("Trục khuỷu", cx - 40, cy + 40);
    /* đồ thị p theo góc 0–720 */
    var gx = 560, gy = 80, gw = 400, gh = 300, pm = 45;
    c.strokeStyle = "#334155"; c.lineWidth = 1; c.strokeRect(gx, gy, gw, gh);
    for (var j = 0; j < 4; j++) { c.fillStyle = ["#dbeafe55", "#bfdbfe55", "#fed7aa88", "#e7e5e455"][j]; c.fillRect(gx + j * gw / 4, gy, gw / 4, gh); c.fillStyle = "#0f172a"; c.fillText(KY[j].split(" ")[0], gx + j * gw / 4 + 8, gy + gh + 20); }
    c.strokeStyle = "#dc2626"; c.lineWidth = 2; c.beginPath();
    for (var d = 0; d <= 720; d += 3) { var X = gx + d / 720 * gw, Y = gy + gh - Math.min(apSuat(d), pm) / pm * gh; if (d === 0) c.moveTo(X, Y); else c.lineTo(X, Y); }
    c.stroke();
    var Xa = gx + x720 / 720 * gw; c.fillStyle = "#0f172a"; c.beginPath(); c.arc(Xa, gy + gh - Math.min(apSuat(x720), pm) / pm * gh, 6, 0, 7); c.fill();
    c.fillText("Áp suất trong xi lanh (tương đối) theo góc quay trục khuỷu 0° → 720°", gx, gy - 12);
    document.getElementById("ky").textContent = KY[k];
    document.getElementById("goc").textContent = Math.round(x720) + "°";
    document.getElementById("vong").textContent = (x720 / 360).toFixed(2);
  }
  function loop(t) { var dt = (t - t0) / 1000; t0 = t; if (chay) th += toc * 6 * dt; ve(); requestAnimationFrame(loop); }
  document.getElementById("chay").addEventListener("click", function () { chay = !chay; this.textContent = chay ? "⏸ Dừng" : "▶ Chạy"; });
  document.getElementById("buoc").addEventListener("click", function () { chay = false; document.getElementById("chay").textContent = "▶ Chạy"; th = Math.round(th / 45) * 45 + 45; });
  var o = document.getElementById("toc"); function dt() { toc = Number(o.value); document.getElementById("vtoc").textContent = toc; } o.addEventListener("input", dt); dt();
  requestAnimationFrame(loop);
})();
