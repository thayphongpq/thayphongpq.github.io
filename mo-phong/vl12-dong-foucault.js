/* Con lắc Waltenhofen: tấm nhôm dao động qua khe nam châm – dòng điện Foucault (Vật lí 12, Bài 16, 18). Tự viết cho Góc Lý - Tin.
   Tấm nhôm treo trên thanh cứng, dao động như con lắc vật lí: θ'' = −(g/l)·sinθ − b·f(θ)·θ'.
   Khi tấm đi qua khe nam châm, từ thông qua tấm biến thiên, sinh dòng điện Foucault; lực từ tác dụng lên dòng điện này cản chuyển động
   (định luật Lenz), mô hình bằng lực cản tỉ lệ vận tốc. f(θ) là phần diện tích tấm nằm trong khe. Tấm có xẻ rãnh: dòng Foucault bị chặn, b nhỏ. */
(function () {
  "use strict";
  const $ = function (id) { return document.getElementById(id); };
  const W = 640, H = 440, PX = 320, PY = 60, LP = 250, BAN = 396, G = 9.8, L = 0.45;
  const B = { dac: 3.2, ranh: 0.25, nhua: 0 };
  const cv = $("cv"), dt = $("dt");
  let ctx = MP.ve(cv, W, H), ctxD = MP.ve(dt, 640, 200), th = 0, om = 0, chay = false, truoc = 0, tg = 0, du = [], nhiet = 0;
  const tam = function () { return $("tam").value; }, bat = function () { return $("nc").checked; }, goc0 = function () { return +$("a").value * Math.PI / 180; };
  function chu(x, n) { const s = MP.so(x, n); return MP.ngu() === "en" ? s.replace(/,/g, ".") : s; }
  function hai(vi, en) { return "<span class='vi'>" + vi + "</span><span class='en'>" + en + "</span>"; }
  const trong = function (t) { return Math.exp(-Math.pow(t / 0.16, 2)); };
  const bHe = function () { return bat() ? B[tam()] * (+$("b").value) : 0; };
  function datLai() { th = goc0(); om = 0; tg = 0; du = [[0, th * 180 / Math.PI]]; nhiet = 0; chay = false; nut(); capNhat(); ve(); veDoThi(); }
  function nut() { $("chay").querySelector(".vi").textContent = chay ? "Tạm dừng" : "Thả con lắc"; $("chay").querySelector(".en").textContent = chay ? "Pause" : "Release"; }
  function buoc(h) {
    const b = bHe(), f = function (t, w) { return [w, -G / L * Math.sin(t) - b * trong(t) * w - 0.03 * w]; };
    const a = f(th, om), p = f(th + h / 2 * a[0], om + h / 2 * a[1]), q = f(th + h / 2 * p[0], om + h / 2 * p[1]), r = f(th + h * q[0], om + h * q[1]);
    th += h / 6 * (a[0] + 2 * p[0] + 2 * q[0] + r[0]); om += h / 6 * (a[1] + 2 * p[1] + 2 * q[1] + r[1]);
    nhiet = nhiet * Math.exp(-h / 0.8) + b * trong(th) * om * om * h * 2;
  }
  function lap(t) {
    if (!chay) return;
    const h0 = Math.min(0.04, (t - truoc) / 1000) * +$("toc").value; truoc = t;
    for (let i = 0; i < 20; i++) { buoc(h0 / 20); tg += h0 / 20; }
    du.push([tg, th * 180 / Math.PI]); if (du.length > 4000) du.shift();
    ve(); veDoThi(); capNhat();
    if (tg > 30) { chay = false; nut(); return; }
    requestAnimationFrame(lap);
  }
  function ve() {
    const c = ctx;
    const g = c.createLinearGradient(0, 0, 0, BAN); g.addColorStop(0, "#d9e7f6"); g.addColorStop(1, "#aac2dc");
    c.fillStyle = g; c.fillRect(0, 0, W, BAN);
    c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.roundRect(440, 150, 170, 90, 6); c.fill();
    c.fillStyle = "rgba(40,90,170,.17)"; c.font = "italic 700 20px 'Segoe Script', 'Brush Script MT', cursive"; c.textAlign = "center"; c.fillText("Physics Lab", 525, 186);
    const bb = c.createLinearGradient(0, BAN, 0, H); bb.addColorStop(0, "#56606c"); bb.addColorStop(1, "#1d242c");
    c.fillStyle = bb; c.fillRect(0, BAN, W, H - BAN); c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(0, BAN, W, 2);
    // giá đỡ
    MP.bong(c, .8); MP.kimLoai(c, 150, PY - 12, 12, BAN - PY + 8, false); MP.kimLoai(c, 150, PY - 14, 190, 12, true); MP.bong(c, 0);
    c.fillStyle = "#1f2733"; c.beginPath(); c.roundRect(120, BAN - 12, 80, 14, 4); c.fill();
    // nam châm chữ U (nhìn nghiêng: hai cực trước sau, khe ở giữa), phần sau
    const yN = PY + LP + 50;
    const veNC = function (truoc) {
      c.globalAlpha = bat() ? 1 : .35;
      const x = PX - 40, y = yN - 26, w = 80, h = 44;
      if (!truoc) { c.fillStyle = "#8f1d1d"; c.beginPath(); c.roundRect(x + 8, y - 8, w, h, 6); c.fill(); }
      else {
        c.globalAlpha = bat() ? .82 : .3; MP.bong(c, .8); const gN = c.createLinearGradient(x, 0, x + w, 0); gN.addColorStop(0, "#c62828"); gN.addColorStop(.5, "#ef5350"); gN.addColorStop(1, "#b71c1c");
        c.fillStyle = gN; c.beginPath(); c.roundRect(x, y, w, h, 6); c.fill(); MP.bong(c, 0);
        c.fillStyle = "#fff"; c.font = "800 18px 'Be Vietnam Pro', Arial"; c.textAlign = "center"; c.fillText("N", x + w / 2, y + h / 2 + 7); c.globalAlpha = bat() ? 1 : .35;
        c.fillStyle = "#37474f"; c.fillRect(PX - 30, y + h, 60, BAN - y - h);
      }
      c.globalAlpha = 1;
    };
    veNC(false);
    // con lắc: thanh và tấm
    const ex = PX + Math.sin(th) * LP, ey = PY + Math.cos(th) * LP;
    c.save(); c.translate(PX, PY); c.rotate(-th);
    MP.kimLoai(c, -3, 0, 6, LP - 30, false);
    const loai = tam();
    const gT = c.createLinearGradient(-50, 0, 50, 0);
    if (loai === "nhua") { gT.addColorStop(0, "rgba(120,200,255,.55)"); gT.addColorStop(1, "rgba(80,160,230,.55)"); }
    else { gT.addColorStop(0, "#9aa6b2"); gT.addColorStop(.45, "#eef2f6"); gT.addColorStop(1, "#8793a0"); }
    MP.bong(c, .6); c.fillStyle = gT; c.beginPath(); c.roundRect(-50, LP - 34, 100, 66, 5); c.fill(); MP.bong(c, 0);
    if (loai === "ranh") { c.fillStyle = "#c7d6e6"; for (let k = -36; k <= 36; k += 12) c.fillRect(k - 2.5, LP - 18, 5, 52); }
    // dòng điện Foucault: các vòng xoáy khi tấm chuyển động trong khe
    const cuong = bat() && loai !== "nhua" ? Math.min(1, Math.abs(om) * trong(th) * 0.9) : 0;
    if (cuong > 0.03) {
      const r = loai === "ranh" ? 4 : 14, vong = loai === "ranh" ? [-30, -18, -6, 6, 18, 30] : [-22, 22];
      c.strokeStyle = "rgba(255,170,40," + cuong + ")"; c.lineWidth = 2.2;
      vong.forEach(function (x0) {
        c.beginPath(); c.arc(x0, LP + 12, r, 0.3, 2 * Math.PI - 0.3, (om > 0) === (x0 < 0)); c.stroke();
      });
      c.lineWidth = 1;
      if (nhiet > 0.02) { c.fillStyle = "rgba(255,120,40," + Math.min(.35, nhiet * .5) + ")"; c.beginPath(); c.roundRect(-50, LP - 34, 100, 66, 5); c.fill(); }
    }
    c.restore();
    veNC(true);
    c.fillStyle = "#132a4a"; c.beginPath(); c.arc(PX, PY, 6, 0, 7); c.fill();
    // mũi tên vận tốc của tấm
    if (Math.abs(om) > 0.05) { const v = Math.max(-90, Math.min(90, om * 40)) * Math.cos(th); c.strokeStyle = "#29d17a"; c.lineWidth = 3; c.beginPath(); c.moveTo(ex, ey - 46); c.lineTo(ex + v, ey - 46); c.stroke(); c.lineWidth = 1; }
    // thẻ công thức
    c.font = "700 14px 'Be Vietnam Pro', Arial"; c.textAlign = "center";
    const ten = MP.t("Dòng điện Foucault", "Eddy currents"), w = c.measureText(ten).width + 28;
    MP.bong(c, .6); c.fillStyle = "#132a4a"; c.beginPath(); c.roundRect(W - 16 - w, 14, w, 26, 13); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#e3b04b"; c.lineWidth = 1.5; c.stroke(); c.lineWidth = 1; c.fillStyle = "#fff"; c.fillText(ten, W - 16 - w / 2, 32);
    MP.bong(c, .7); c.fillStyle = "#f6efdc"; c.beginPath(); c.roundRect(W - 236, 46, 220, 62, 8); c.fill(); MP.bong(c, 0);
    c.strokeStyle = "#132a4a"; c.lineWidth = 2; c.stroke(); c.lineWidth = 1;
    c.fillStyle = "#17202b"; c.font = "italic 17px 'Cambria Math', Cambria, serif"; c.fillText("e_c = −ΔΦ/Δt", W - 126, 72); c.font = "italic 14px 'Cambria Math', Cambria, serif"; c.fillText(MP.t("lực từ cản chuyển động", "magnetic force opposes motion"), W - 126, 96, 204);
  }
  function veDoThi() {
    const c = ctxD; MP.nenDoThi(c, 640, 200);
    const a = +$("a").value;
    MP.doThi(c, { x: 56, y: 14, w: 560, h: 150 }, { xMin: 0, xMax: 12, yMin: -a - 2, yMax: a + 2, tenX: "t (s)", tenY: "θ (°)" }, [{ diem: du.filter(function (p) { return p[0] <= 12; }), mau: "#2e6fb0", day: 2, kieu: "duong" }]);
  }
  function capNhat() {
    $("a-ra").textContent = chu(+$("a").value, 0) + "°"; $("b-ra").textContent = chu(+$("b").value, 1) + "×";
    const o = function (nhan, gt, ghi) { return "<div><small>" + nhan + "</small><b>" + gt + "</b>" + (ghi ? "<small>" + ghi + "</small>" : "") + "</div>"; };
    const co = 1 - Math.cos(th) + om * om * L / (2 * G), co0 = 1 - Math.cos(goc0());
    $("so-lieu").innerHTML = o(hai("Thời gian", "Time"), chu(tg, 1) + " s") + o(hai("Góc lệch", "Angle"), chu(th * 180 / Math.PI, 1) + "°") +
      o(hai("Cơ năng còn lại", "Mechanical energy left"), chu(Math.max(0, co / co0 * 100), 0) + " %");
    const t = tam();
    $("kq").innerHTML = !bat() || t === "nhua"
      ? hai(t === "nhua" && bat() ? "Tấm nhựa không dẫn điện nên không có dòng điện Foucault: con lắc dao động gần như không bị cản." : "Không có từ trường: con lắc chỉ chịu lực cản không khí rất nhỏ, dao động rất lâu mới tắt.", t === "nhua" && bat() ? "Plastic does not conduct, so there are no eddy currents: the pendulum swings almost freely." : "With no magnetic field, only a tiny air drag acts and the swing dies away very slowly.")
      : t === "dac" ? hai("Tấm nhôm đặc đi vào khe nam châm, từ thông qua tấm biến thiên sinh ra dòng điện Foucault xoáy trong tấm. Theo định luật Lenz, lực từ tác dụng lên dòng điện này cản chuyển động: con lắc dừng lại sau vài dao động, cơ năng biến thành nhiệt.", "As the solid aluminium plate enters the gap, the changing flux makes eddy currents swirl in it. By Lenz's law the magnetic force on these currents opposes the motion: the pendulum stops after a few swings and its energy becomes heat.")
      : hai("Các rãnh cắt đứt đường đi của dòng điện Foucault, chỉ còn những vòng nhỏ yếu nên lực cản nhỏ hẳn. Vì vậy lõi máy biến áp, động cơ được ghép từ các lá thép mỏng cách điện.", "The slots break the eddy current paths, leaving only small weak loops, so the braking is much weaker. That is why transformer and motor cores are made of thin insulated steel sheets.");
  }
  ["tam", "nc", "a", "b"].forEach(function (id) { $(id).addEventListener("input", datLai); });
  $("chay").addEventListener("click", function () { chay = !chay; nut(); if (chay) { truoc = performance.now(); requestAnimationFrame(lap); } });
  $("lai").addEventListener("click", datLai);
  MP.khiDoiNgu(function () { nut(); capNhat(); ve(); veDoThi(); });
  window.addEventListener("resize", function () { ctx = MP.ve(cv, W, H); ctxD = MP.ve(dt, 640, 200); ve(); veDoThi(); });
  datLai();
})();
