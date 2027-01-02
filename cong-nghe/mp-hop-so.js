(function () {
  "use strict";
  var SO = [["1", 14, 50], ["2", 20, 42], ["3", 26, 34], ["4", 30, 30], ["5", 35, 25], ["R", 13, 46]];
  var chon = 0, goc = 0, t0 = performance.now(), cv = document.getElementById("cv"), c = cv.getContext("2d");
  document.getElementById("so").innerHTML = SO.map(function (s, i) { return '<button data-i="' + i + '">' + (s[0] === "R" ? "Lùi" : "Số " + s[0]) + "</button>"; }).join(" ");
  document.querySelectorAll("#so button").forEach(function (b) { b.addEventListener("click", function () { chon = Number(b.dataset.i); }); });
  function banhRang(x, y, z, r, a, mau) {
    c.fillStyle = mau; c.beginPath();
    for (var k = 0; k < z * 2; k++) { var t = a + k * Math.PI / z, rr = k % 2 ? r : r + 10; c.lineTo(x + rr * Math.cos(t), y + rr * Math.sin(t)); }
    c.closePath(); c.fill(); c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, 8, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (r - 6) * Math.cos(a), y + (r - 6) * Math.sin(a)); c.stroke();
  }
  function ve(now) {
    var dt = (now - t0) / 1000; t0 = now;
    var s = SO[chon], n = Number(document.getElementById("n").value), i = s[2] / s[1], lui = s[0] === "R";
    document.getElementById("vn").textContent = n;
    document.querySelectorAll("#so button").forEach(function (b, k) { b.className = k === chon ? "bat" : ""; });
    var nRa = n / i, v = nRa / 4.1 * 2 * Math.PI * 0.3 * 60 / 1000, M = 150 * i;
    document.getElementById("bang").innerHTML = "<tr><th>Bánh răng dẫn z₁</th><th>Bánh răng bị dẫn z₂</th><th>Tỉ số truyền i</th><th>Tốc độ trục ra</th><th>Mô men trục ra</th><th>Tốc độ xe (ước tính)</th></tr><tr><td>" + s[1] + "</td><td>" + s[2] + "</td><td>" + i.toFixed(2).replace(".", ",") + "</td><td>" + Math.round(nRa) + " vòng/phút" + (lui ? " (ngược chiều)" : "") + "</td><td>" + Math.round(M) + " N·m</td><td>" + Math.round(v) + " km/h</td></tr>";
    goc += n / 60 * 2 * Math.PI * dt * 0.05;
    c.clearRect(0, 0, 1000, 380);
    var r1 = s[1] * 2.3, r2 = s[2] * 2.3, y = 190, x1 = 300, x2;
    banhRang(x1, y, s[1], r1, goc, "#0e7490");
    c.fillStyle = "#0f172a"; c.font = "15px sans-serif"; c.fillText("Trục sơ cấp (từ li hợp)", x1 - 80, 360);
    if (lui) {
      var rt = 12 * 2.3, xt = x1 + r1 + rt + 10; banhRang(xt, y, 12, rt, -goc * s[1] / 12 + Math.PI / 12, "#64748b"); c.fillText("bánh răng trung gian", xt - 70, y + rt + 30);
      x2 = xt + rt + r2 + 10; banhRang(x2, y, s[2], r2, goc / i + Math.PI / s[2], "#ca8a04");
    } else {
      x2 = x1 + r1 + r2 + 10; banhRang(x2, y, s[2], r2, -goc / i + Math.PI / s[2], "#ca8a04");
    }
    c.fillStyle = "#0f172a"; c.fillText("Trục thứ cấp (ra truyền lực các đăng)", x2 - 60, 30);
    requestAnimationFrame(ve);
  }
  requestAnimationFrame(ve);
})();
