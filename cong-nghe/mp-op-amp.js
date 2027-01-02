(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d");
  function so(x, n) { return x.toFixed(n).replace(".", ","); }
  function ve() {
    var dao = document.querySelector("input[name=kieu]:checked").value === "dao", r1 = Number(document.getElementById("r1").value), r2 = Number(document.getElementById("r2").value), uv = Number(document.getElementById("uv").value) / 10;
    document.getElementById("v1").textContent = r1; document.getElementById("v2").textContent = r2; document.getElementById("vv").textContent = so(uv, 1);
    var K = dao ? -r2 / r1 : 1 + r2 / r1, Umax = 11;
    document.getElementById("k").textContent = so(K, 2);
    document.getElementById("ul").textContent = so(Math.abs(K * uv), 2) + " V";
    document.getElementById("bh").textContent = Math.abs(K * uv) > Umax ? "CÓ bão hoà – tín hiệu ra bị xén đỉnh" : "không bão hoà";
    c.clearRect(0, 0, 1000, 380);
    var y0 = 190, s = 15;
    c.strokeStyle = "#e2e8f0"; c.lineWidth = 1;
    for (var v = -12; v <= 12; v += 4) { c.beginPath(); c.moveTo(50, y0 - v * s); c.lineTo(980, y0 - v * s); c.stroke(); c.fillStyle = "#64748b"; c.font = "12px sans-serif"; c.fillText(v + " V", 8, y0 - v * s + 4); }
    c.strokeStyle = "#f59e0b"; c.setLineDash([6, 4]); [Umax, -Umax].forEach(function (u) { c.beginPath(); c.moveTo(50, y0 - u * s); c.lineTo(980, y0 - u * s); c.stroke(); }); c.setLineDash([]);
    function duong(f, mau) { c.strokeStyle = mau; c.lineWidth = 2.5; c.beginPath(); for (var i = 0; i <= 930; i++) { var y = y0 - f(i / 930 * 4 * Math.PI) * s; if (i) c.lineTo(50 + i, y); else c.moveTo(50, y); } c.stroke(); }
    duong(function (p) { return uv * Math.sin(p); }, "#2563eb");
    duong(function (p) { return Math.max(-Umax, Math.min(Umax, K * uv * Math.sin(p))); }, "#dc2626");
  }
  document.querySelectorAll("input").forEach(function (x) { x.addEventListener("input", ve); });
  ve();
})();
