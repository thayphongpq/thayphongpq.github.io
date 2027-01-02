(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d"), t = 0, t0 = performance.now();
  var MAU = ["#dc2626", "#ca8a04", "#2563eb"];
  function so(x, n) { return x.toFixed(n === undefined ? 1 : n).replace(".", ","); }
  function tinh() {
    var Up = Number(document.getElementById("up").value), R = Number(document.getElementById("r").value), sao = document.querySelector("input[name=noi]:checked").value === "sao";
    document.getElementById("vup").textContent = Up; document.getElementById("vr").textContent = R;
    var Ud = Up * Math.sqrt(3), Upt = sao ? Up : Ud, Ip = Upt / R, Id = sao ? Ip : Ip * Math.sqrt(3);
    document.getElementById("bang").innerHTML = "<tr><th>Điện áp dây U_d</th><th>Điện áp pha tải</th><th>Dòng pha tải I_p</th><th>Dòng dây I_d</th><th>Công suất P</th></tr><tr><td>" + so(Ud, 0) + " V</td><td>" + so(Upt, 0) + " V</td><td>" + so(Ip, 2) + " A</td><td>" + so(Id, 2) + " A</td><td>" + so(3 * Upt * Ip / 1000, 2) + " kW</td></tr>";
    return Up;
  }
  function ve(now) {
    t += (now - t0) / 1000 * 0.5; t0 = now; var Up = tinh();
    c.clearRect(0, 0, 1000, 420);
    var x0 = 40, w = 560, y0 = 210, A = 150;
    c.strokeStyle = "#94a3b8"; c.lineWidth = 1; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + w, y0); c.stroke();
    for (var k = 0; k < 3; k++) {
      c.strokeStyle = MAU[k]; c.lineWidth = 2.5; c.beginPath();
      for (var i = 0; i <= w; i++) { var ph = i / w * 4 * Math.PI, y = y0 - A * Math.sin(ph - k * 2 * Math.PI / 3); if (i) c.lineTo(x0 + i, y); else c.moveTo(x0 + i, y); }
      c.stroke();
    }
    var xt = x0 + ((t * 2 * Math.PI) % (4 * Math.PI)) / (4 * Math.PI) * w;
    c.strokeStyle = "#0f172a"; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(xt, 40); c.lineTo(xt, 380); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#0f172a"; c.font = "15px sans-serif"; c.fillText("u_A, u_B, u_C lệch pha nhau 120° (2π/3)", x0, 30);
    /* giản đồ vectơ quay */
    var cx = 800, cy = 210, L = 140, goc = t * 2 * Math.PI;
    c.strokeStyle = "#cbd5e1"; c.beginPath(); c.arc(cx, cy, L, 0, 7); c.stroke();
    for (k = 0; k < 3; k++) {
      var a = goc - k * 2 * Math.PI / 3, ex = cx + L * Math.cos(a), ey = cy - L * Math.sin(a);
            c.strokeStyle = MAU[k]; c.lineWidth = 3; c.beginPath(); c.moveTo(cx, cy); c.lineTo(ex, ey); c.stroke();
      c.fillStyle = MAU[k]; c.fillText(["A", "B", "C"][k], ex + 6, ey); 
      var yv = y0 - A * Math.sin(a); c.beginPath(); c.arc(xt, yv, 5, 0, 7); c.fill();
    }
    c.fillStyle = "#0f172a"; c.fillText("Tải đối xứng: u_A + u_B + u_C = 0 tại mọi thời điểm", 640, 395);
    requestAnimationFrame(ve);
  }
  requestAnimationFrame(ve);
})();
