(function () {
  "use strict";
  var cv = document.getElementById("cv"), c = cv.getContext("2d");
  var U0 = 12, f = 50, R = 100;
  function tinh(kieu, C) {
    var n = 2000, T = 3 / f, dt = T / n, u = [], v = [], vc = 0;
    for (var i = 0; i <= n; i++) {
      var t = i * dt, ui = U0 * Math.sin(2 * Math.PI * f * t), ur;
      ur = kieu === "cau" ? Math.max(0, Math.abs(ui) - 1.4) : Math.max(0, ui - 0.7);
      if (C > 0) { if (ur > vc) vc = ur; else vc = vc * Math.exp(-dt / (R * C)); ur = vc; }
      u.push(ui); v.push(ur);
    }
    return { u: u, v: v };
  }
  function ve() {
    var kieu = document.querySelector("input[name=kieu]:checked").value, Cu = Number(document.getElementById("tu").value) * 10;
    document.getElementById("vtu").textContent = Cu;
    var d = tinh(kieu, Cu * 1e-6);
    c.clearRect(0, 0, 1000, 460);
    function truc(y0, ten) { c.strokeStyle = "#94a3b8"; c.lineWidth = 1; c.beginPath(); c.moveTo(40, y0); c.lineTo(980, y0); c.stroke(); c.fillStyle = "#0f172a"; c.font = "15px sans-serif"; c.fillText(ten, 46, y0 - 88); }
    function duong(arr, y0, mau) { c.strokeStyle = mau; c.lineWidth = 2.5; c.beginPath(); arr.forEach(function (x, i) { var X = 40 + i / (arr.length - 1) * 940, Y = y0 - x / U0 * 80; if (i) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.stroke(); }
    truc(115, "Điện áp vào u (xoay chiều, ±12 V)"); duong(d.u, 115, "#2563eb");
    truc(345, "Điện áp ra trên tải"); duong(d.v, 345, "#dc2626");
    var sau = d.v.slice(Math.floor(d.v.length / 3)), tb = sau.reduce(function (a, b) { return a + b; }, 0) / sau.length;
    document.getElementById("tb").textContent = tb.toFixed(1) + " V";
    document.getElementById("gon").textContent = (Math.max.apply(null, sau) - Math.min.apply(null, sau)).toFixed(1) + " V";
  }
  document.querySelectorAll("input").forEach(function (x) { x.addEventListener("input", ve); });
  ve();
})();
