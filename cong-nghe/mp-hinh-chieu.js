(function () {
  "use strict";
  var N = 4; // lưới tối đa 4 × 4 × 4
  var VAT = [
    ["Khối chữ L", 4, 3, 3, function (x, y, z) { return z === 0 || x <= 1; }],
    ["Khối có rãnh (chữ U)", 4, 3, 2, function (x, y, z) { return z === 0 || x === 0 || x === 3; }],
    ["Gối đỡ (chữ T ngược)", 4, 2, 3, function (x, y, z) { return z === 0 || x === 1 || x === 2; }],
    ["Khối bậc thang", 3, 3, 3, function (x, y, z) { return z <= y; }],
    ["Khối bậc thang góc", 3, 3, 3, function (x, y, z) { return z <= Math.min(x, y); }],
    ["Khối hộp khoét góc", 3, 3, 2, function (x, y, z) { return !(z === 1 && x === 0 && y === 0); }]
  ];
  var cv = document.getElementById("cv"), c = cv.getContext("2d");
  var sel = document.getElementById("vat"), hoi = document.getElementById("hoi");
  var che = "mau", hm = [], W, D, H, dat, doanDung = -1, anTrucDo = false;
  VAT.forEach(function (v, i) { var o = document.createElement("option"); o.value = i; o.textContent = v[0]; sel.appendChild(o); });
  function chonVat(i) { var v = VAT[i]; W = v[1]; D = v[2]; H = v[3]; dat = v[4]; che = "mau"; }
  function co(x, y, z) { return x >= 0 && y >= 0 && z >= 0 && x < W && y < D && z < H && dat(x, y, z); }
  function taoTuDo() {
    if (!hm.length) { for (var x = 0; x < N; x++) { hm.push([]); for (var y = 0; y < N; y++) hm[x].push(x === 0 || y === N - 1 ? 2 : 1); } }
    W = N; D = N; H = N; dat = function (x, y, z) { return z < hm[x][y]; }; che = "tao";
  }
  // Ba hình chiếu: trả về lưới độ sâu (null nếu trống)
  function chieu(loai) {
    var a, b, g = [], i, j, k, d;
    if (loai === "dung") { a = W; b = H; } else if (loai === "bang") { a = W; b = D; } else { a = D; b = H; }
    for (i = 0; i < a; i++) { g.push([]); for (j = 0; j < b; j++) {
      d = null;
      if (loai === "dung") { for (k = 0; k < D; k++) if (co(i, k, b - 1 - j)) { d = k; break; } }
      else if (loai === "bang") { for (k = H - 1; k >= 0; k--) if (co(i, D - 1 - j, k)) { d = H - k; break; } }
      else { for (k = 0; k < W; k++) if (co(k, D - 1 - i, b - 1 - j)) { d = k; break; } }
      g[i].push(d);
    } }
    return g;
  }
  function veHC(loai, ox, oy, s, ten) {
    var g = chieu(loai), a = g.length, b = g[0].length, i, j;
    c.fillStyle = "#f1f5f9"; c.fillRect(ox, oy, a * s, b * s);
    for (i = 0; i < a; i++) for (j = 0; j < b; j++) if (g[i][j] !== null) { c.fillStyle = "#fde68a"; c.fillRect(ox + i * s, oy + j * s, s, s); }
    c.strokeStyle = "#0f172a"; c.lineWidth = 3; c.beginPath();
    function val(p, q) { return p < 0 || q < 0 || p >= a || q >= b ? null : g[p][q]; }
    for (i = 0; i <= a; i++) for (j = 0; j < b; j++) if (val(i - 1, j) !== val(i, j)) { c.moveTo(ox + i * s, oy + j * s); c.lineTo(ox + i * s, oy + (j + 1) * s); }
    for (i = 0; i < a; i++) for (j = 0; j <= b; j++) if (val(i, j - 1) !== val(i, j)) { c.moveTo(ox + i * s, oy + j * s); c.lineTo(ox + (i + 1) * s, oy + j * s); }
    c.stroke();
    c.fillStyle = "#0b4f6c"; c.font = "bold 17px Segoe UI, Arial"; c.fillText(ten, ox, oy - 8);
  }
  function P(x, y, z, ox, oy, s) { return [ox + (x - y) * s * 0.866, oy - z * s - (x + y) * s * 0.5]; }
  function da(pts, mau) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fillStyle = mau; c.fill(); c.strokeStyle = "#0f172a"; c.lineWidth = 1.5; c.stroke(); }
  function veTrucDo(ox, oy, s) {
    var ds = [], x, y, z;
    for (x = 0; x < W; x++) for (y = 0; y < D; y++) for (z = 0; z < H; z++) if (co(x, y, z)) ds.push([x, y, z]);
    ds.sort(function (p, q) { return (q[0] + q[1]) - (p[0] + p[1]) || p[2] - q[2]; });
    ds.forEach(function (p) {
      var X = p[0], Y = p[1], Z = p[2], f = function (a, b, cc) { return P(a, b, cc, ox, oy, s); };
      if (!co(X, Y - 1, Z)) da([f(X, Y, Z), f(X + 1, Y, Z), f(X + 1, Y, Z + 1), f(X, Y, Z + 1)], "#fcd34d");
      if (!co(X - 1, Y, Z)) da([f(X, Y, Z), f(X, Y + 1, Z), f(X, Y + 1, Z + 1), f(X, Y, Z + 1)], "#f59e0b");
      if (!co(X, Y, Z + 1)) da([f(X, Y, Z + 1), f(X + 1, Y, Z + 1), f(X + 1, Y + 1, Z + 1), f(X, Y + 1, Z + 1)], "#fef3c7");
    });
    // mũi tên hướng nhìn
    muiTen(P(W / 2, -3, H / 2, ox, oy, s), P(W / 2, -0.4, H / 2, ox, oy, s), "#dc2626", "A: chiếu đứng");
    muiTen(P(W / 2, D / 2, H + 2, ox, oy, s), P(W / 2, D / 2, H + 0.3, ox, oy, s), "#2563eb", "B: chiếu bằng");
    muiTen(P(-3, D / 2, H / 2, ox, oy, s), P(-0.4, D / 2, H / 2, ox, oy, s), "#16a34a", "C: chiếu cạnh");
  }
  function muiTen(a, b, mau, chu) {
    c.strokeStyle = mau; c.fillStyle = mau; c.lineWidth = 3; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
    var g = Math.atan2(b[1] - a[1], b[0] - a[0]); c.beginPath(); c.moveTo(b[0], b[1]);
    c.lineTo(b[0] - 14 * Math.cos(g - 0.4), b[1] - 14 * Math.sin(g - 0.4)); c.lineTo(b[0] - 14 * Math.cos(g + 0.4), b[1] - 14 * Math.sin(g + 0.4)); c.fill();
    c.font = "bold 15px Segoe UI, Arial"; var w = c.measureText(chu).width;
    if (Math.abs(a[0] - b[0]) < 5) c.fillText(chu, a[0] - w / 2, a[1] - 8);
    else c.fillText(chu, a[0] > b[0] ? a[0] + 6 : a[0] - w - 6, a[1] + 6);
  }
  function ve() {
    c.clearRect(0, 0, cv.width, cv.height);
    var s = 40, ox = 60, oy = 60;
    veHC("dung", ox, oy, s, "Hình chiếu đứng (A)");
    veHC("bang", ox, oy + H * s + 50, s, "Hình chiếu bằng (B)");
    veHC("canh", ox + W * s + 50, oy, s, "Hình chiếu cạnh (C)");
    c.strokeStyle = "#94a3b8"; c.setLineDash([6, 5]); c.lineWidth = 1; c.beginPath();
    c.moveTo(ox, oy + H * s); c.lineTo(ox, oy + H * s + 50); c.moveTo(ox + W * s, oy + H * s); c.lineTo(ox + W * s, oy + H * s + 50);
    c.moveTo(ox + W * s, oy); c.lineTo(ox + W * s + 50, oy); c.moveTo(ox + W * s, oy + H * s); c.lineTo(ox + W * s + 50, oy + H * s); c.stroke(); c.setLineDash([]);
    c.fillStyle = "#0b4f6c"; c.font = "bold 17px Segoe UI, Arial";
    if (anTrucDo) { c.fillText("Hình chiếu trục đo đang ẩn – hãy đoán vật thể", 560, 60); }
    else { c.fillText(che === "tao" ? "Vật thể em tự tạo (hình chiếu trục đo)" : "Hình chiếu trục đo: " + VAT[Number(sel.value)][0], 560, 60); veTrucDo(700, 470, 46); }
    if (che === "tao") veLuoiTao();
  }
  // chế độ tự tạo: bấm vào ô của hình chiếu bằng để tăng chiều cao cột (0 → 4 → 0)
  function veLuoiTao() { c.fillStyle = "#b45309"; c.font = "15px Segoe UI, Arial"; c.fillText("Bấm vào từng ô của hình chiếu bằng để tăng chiều cao cột (0 đến 4 khối).", 60, 580); }
  cv.addEventListener("click", function (e) {
    if (che !== "tao") return;
    var r = cv.getBoundingClientRect(), k = cv.width / r.width, px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k;
    var s = 40, ox = 60, oy = 60 + H * s + 50, i = Math.floor((px - ox) / s), j = Math.floor((py - oy) / s);
    if (i < 0 || j < 0 || i >= W || j >= D) return;
    var y = D - 1 - j; hm[i][y] = (hm[i][y] + 1) % (N + 1); ve();
  });
  sel.addEventListener("change", function () { anTrucDo = false; hoi.textContent = ""; chonVat(Number(sel.value)); ve(); });
  document.getElementById("tao").addEventListener("click", function () { anTrucDo = false; hoi.textContent = ""; taoTuDo(); ve(); });
  document.getElementById("doan").addEventListener("click", function () {
    doanDung = Math.floor(Math.random() * VAT.length); anTrucDo = true; chonVat(doanDung); sel.value = doanDung; ve();
    hoi.innerHTML = "";
    VAT.forEach(function (v, i) {
      var b = document.createElement("button"); b.textContent = v[0]; b.className = "tat";
      b.addEventListener("click", function () {
        if (i === doanDung) { b.className = "bat"; anTrucDo = false; sel.value = String(doanDung); ve(); hoi.insertAdjacentText("beforeend", " Đúng rồi!"); }
        else { b.textContent = v[0] + " ✗"; }
      });
      hoi.appendChild(b); hoi.appendChild(document.createTextNode(" "));
    });
    sel.selectedIndex = -1;
  });
  chonVat(0); ve();
})();
