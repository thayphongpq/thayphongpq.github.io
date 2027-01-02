(function () {
  "use strict";
  var MAU = [["Đen", "#111"], ["Nâu", "#8b4513"], ["Đỏ", "#dc2626"], ["Cam", "#f97316"], ["Vàng", "#facc15"], ["Lục", "#16a34a"], ["Lam", "#2563eb"], ["Tím", "#7c3aed"], ["Xám", "#6b7280"], ["Trắng", "#f8fafc"]];
  var NHAN = MAU.slice(0, 8).concat([["Nhũ vàng", "#d4af37"], ["Nhũ bạc", "#c0c0c0"]]);
  var HS = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7, 0.1, 0.01];
  var SAI = [["Nhũ vàng", "#d4af37", "±5 %"], ["Nhũ bạc", "#c0c0c0", "±10 %"], ["Nâu", "#8b4513", "±1 %"], ["Đỏ", "#dc2626", "±2 %"]];
  var v = [1, 0, 2, 0], cv = document.getElementById("cv"), c = cv.getContext("2d"), dapAn = null;
  function dv(R) { return R >= 1e6 ? (R / 1e6).toLocaleString("vi-VN") + " MΩ" : R >= 1e3 ? (R / 1e3).toLocaleString("vi-VN") + " kΩ" : R.toLocaleString("vi-VN") + " Ω"; }
  function chonHTML(i, ds, ten) { return "<label>" + ten + ' <select data-i="' + i + '">' + ds.map(function (m, k) { return '<option value="' + k + '"' + (v[i] === k ? " selected" : "") + ">" + m[0] + "</option>"; }).join("") + "</select></label>"; }
  function ve() {
    document.getElementById("chon").innerHTML = chonHTML(0, MAU.slice(1), "Vòng 1").replace(/value="(\d)"/g, function (a, k) { return 'value="' + k + '"'; }) + chonHTML(1, MAU, "Vòng 2") + chonHTML(2, NHAN, "Vòng 3 (nhân)") + chonHTML(3, SAI, "Vòng 4 (sai số)");
    document.querySelectorAll("select").forEach(function (s) { s.addEventListener("change", function () { v[Number(s.dataset.i)] = Number(s.value); ve(); }); });
    var d1 = v[0] + 1, R = Math.round((d1 * 10 + v[1]) * HS[v[2]] * 100) / 100;
    document.getElementById("kq").textContent = "R = " + d1 + "" + v[1] + " × " + HS[v[2]].toLocaleString("vi-VN") + " = " + dv(R) + " " + SAI[v[3]][2];
    c.clearRect(0, 0, 1000, 220);
    c.strokeStyle = "#94a3b8"; c.lineWidth = 6; c.beginPath(); c.moveTo(60, 110); c.lineTo(940, 110); c.stroke();
    c.fillStyle = "#e7d3a8"; c.beginPath(); c.roundRect ? c.roundRect(260, 50, 480, 120, 50) : c.rect(260, 50, 480, 120); c.fill();
    var mau = [MAU[v[0] + 1][1], MAU[v[1]][1], NHAN[v[2]][1], SAI[v[3]][1]], x = [320, 380, 440, 660];
    mau.forEach(function (m, i) { c.fillStyle = m; c.fillRect(x[i], 52, 28, 116); c.strokeStyle = "#0002"; c.lineWidth = 1; c.strokeRect(x[i], 52, 28, 116); });
  }
  document.getElementById("doc").addEventListener("click", function () {
    v = [Math.floor(Math.random() * 9), Math.floor(Math.random() * 10), Math.floor(Math.random() * 7), Math.floor(Math.random() * 2)];
    ve(); var kq = document.getElementById("kq"); dapAn = kq.textContent; kq.textContent = "Em hãy đọc trị số rồi bấm vào đây để xem đáp án."; kq.onclick = function () { kq.textContent = dapAn; kq.onclick = null; };
  });
  ve();
})();
