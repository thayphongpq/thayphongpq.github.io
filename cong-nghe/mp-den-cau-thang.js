(function () {
  "use strict";
  var k1 = 0, k2 = 0, cv = document.getElementById("cv"), c = cv.getContext("2d");
  function ve() {
    var ap = document.getElementById("ap").checked, sang = ap && k1 === k2;
    c.clearRect(0, 0, 1000, 380); c.lineWidth = 4; c.font = "15px sans-serif";
    function d(pts, mau) { c.strokeStyle = mau; c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); }); c.stroke(); }
    var nong = "#dc2626", lanh = "#94a3b8";
    d([[40, 80], [120, 80]], nong); c.fillStyle = "#0f172a"; c.fillText("Pha", 40, 70);
    c.fillStyle = ap ? "#16a34a" : "#64748b"; c.fillRect(120, 62, 60, 36); c.fillStyle = "#fff"; c.fillText("CB", 138, 86);
    d([[180, 80], [260, 80], [260, 190]], ap ? nong : lanh);
    /* K1: cực chung (260,190), hai cực (330,150) (330,230) */
    var p1 = k1 === 0 ? [330, 150] : [330, 230]; d([[260, 190], p1], ap ? nong : lanh);
    c.fillStyle = "#0f172a"; c.fillText("K1 (tầng 1)", 230, 270);
    [[330, 150], [330, 230], [670, 150], [670, 230], [260, 190], [740, 190]].forEach(function (p) { c.beginPath(); c.arc(p[0], p[1], 6, 0, 7); c.fill(); });
    d([[330, 150], [670, 150]], ap && k1 === 0 ? nong : lanh); d([[330, 230], [670, 230]], ap && k1 === 1 ? nong : lanh);
    c.fillText("dây liên lạc 1", 450, 140); c.fillText("dây liên lạc 2", 450, 250);
    var p2 = k2 === 0 ? [670, 150] : [670, 230]; d([p2, [740, 190]], sang ? nong : lanh);
    c.fillText("K2 (tầng 2)", 700, 270);
    d([[740, 190], [860, 190], [860, 250]], sang ? nong : lanh);
    c.fillStyle = sang ? "#fde047" : "#e2e8f0"; c.shadowColor = "#facc15"; c.shadowBlur = sang ? 40 : 0; c.beginPath(); c.arc(860, 280, 30, 0, 7); c.fill(); c.shadowBlur = 0;
    d([[860, 310], [860, 350], [40, 350]], "#2563eb"); c.fillStyle = "#0f172a"; c.fillText("Trung tính", 40, 340);
    document.getElementById("den").className = "den" + (sang ? " sang" : "");
    document.getElementById("tt").textContent = sang ? "sáng" : "tắt";
  }
  document.getElementById("k1").addEventListener("click", function () { k1 ^= 1; ve(); });
  document.getElementById("k2").addEventListener("click", function () { k2 ^= 1; ve(); });
  document.getElementById("ap").addEventListener("change", ve);
  ve();
})();
