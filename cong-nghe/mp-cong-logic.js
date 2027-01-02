(function () {
  "use strict";
  var A = 0, B = 0, K = 0, N = 0;
  var CONG = [["NOT A", "Y = Ā", function (a) { return a ? 0 : 1; }], ["AND", "Y = A·B", function (a, b) { return a & b; }], ["OR", "Y = A + B", function (a, b) { return a | b; }],
    ["NAND", "Y = NOT(A·B)", function (a, b) { return (a & b) ? 0 : 1; }], ["NOR", "Y = NOT(A + B)", function (a, b) { return (a | b) ? 0 : 1; }], ["XOR", "Y = A ⊕ B", function (a, b) { return a ^ b; }]];
  function nut(id, v, ten) { var e = document.getElementById(id); e.className = v ? "bat" : "tat"; e.textContent = ten + v; }
  function ve() {
    nut("A", A, "A = "); nut("B", B, "B = ");
    document.getElementById("luoi").innerHTML = CONG.map(function (g) { var y = g[2](A, B); return '<div class="cong"><b>' + g[0] + "</b>" + g[1] + '<div>Y = ' + y + ' <span class="den' + (y ? " sang" : "") + '"></span></div></div>'; }).join("");
    var h = "<table><tr><th>A</th><th>B</th>" + CONG.map(function (g) { return "<th>" + g[0] + "</th>"; }).join("") + "</tr>";
    [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (p) { h += '<tr class="' + (p[0] === A && p[1] === B ? "hien" : "") + '"><td>' + p[0] + "</td><td>" + p[1] + "</td>" + CONG.map(function (g) { return "<td>" + g[2](p[0], p[1]) + "</td>"; }).join("") + "</tr>"; });
    document.getElementById("bang").innerHTML = h + "</table>";
    nut("khoi", K, "Cảm biến khói: "); nut("nhiet", N, "Cảm biến nhiệt: ");
    var g = document.querySelector("input[name=cong]:checked").value, y = g === "OR" ? (K | N) : (K & N);
    document.getElementById("chuong").className = "den" + (y ? " sang" : "");
    document.getElementById("tb").textContent = y ? "ĐANG KÊU" : "im lặng";
  }
  document.getElementById("A").addEventListener("click", function () { A ^= 1; ve(); });
  document.getElementById("B").addEventListener("click", function () { B ^= 1; ve(); });
  document.getElementById("khoi").addEventListener("click", function () { K ^= 1; ve(); });
  document.getElementById("nhiet").addEventListener("click", function () { N ^= 1; ve(); });
  document.querySelectorAll("input[name=cong]").forEach(function (r) { r.addEventListener("change", ve); });
  ve();
})();
