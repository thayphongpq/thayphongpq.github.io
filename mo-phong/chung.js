/* Thư viện chung cho mô phỏng tự viết – Góc Lý - Tin.
   MP.ngu(): chế độ ngôn ngữ ("vi" | "song" | "en"), lưu trong máy.
   MP.so(x, n): viết số với n chữ số thập phân (dấu phẩy khi có tiếng Việt).
   MP.ve(canvas, W, H): chuẩn bị canvas nét trên màn hình độ phân giải cao, trả về ctx vẽ theo toạ độ W×H.
   MP.doThi(ctx, khung, tuyChon, dayDuLieu): vẽ đồ thị có trục, vạch chia, tên trục.
   MP.hoiQuy(x, y), MP.hoiQuyGoc(x, y): hồi quy tuyến tính (tổng quát / qua gốc toạ độ). */
(function () {
  "use strict";
  const KHOA = "mo-phong:ngu";
  const MP = {};
  function lay() { try { return localStorage.getItem(KHOA); } catch (e) { return null; } }
  function luu(v) { try { localStorage.setItem(KHOA, v); } catch (e) { /* bỏ qua */ } }
  let ngu = lay() || "song";
  const nghe = [];
  MP.ngu = function () { return ngu; };
  MP.khiDoiNgu = function (f) { nghe.push(f); };
  function apDung() {
    document.body.classList.remove("ng-vi", "ng-en", "ng-song");
    document.body.classList.add("ng-" + ngu);
    document.documentElement.lang = ngu === "en" ? "en" : "vi";
    document.querySelectorAll(".ngu button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.ngu === ngu)); });
    nghe.forEach(function (f) { f(ngu); });
  }
  MP.datNgu = function (v) { ngu = v; luu(v); apDung(); };
  /* Chữ hai thứ tiếng cho canvas: "Thời gian" / "Time" tuỳ chế độ */
  MP.t = function (vi, en) { return ngu === "vi" ? vi : ngu === "en" ? en : vi + " / " + en; };
  MP.so = function (x, n) {
    if (!isFinite(x)) return "–";
    const s = Number(x).toFixed(n);
    return (ngu === "en" ? s : s.replace(".", ",")).replace(/^-/, "−");
  };
  /* Số ngẫu nhiên phân bố chuẩn (Box–Muller), dùng tạo sai số ngẫu nhiên của phép đo */
  MP.gauss = function (tb, lc) {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return tb + lc * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  };
  MP.hoiQuy = function (x, y) {
    const n = x.length; let sx = 0, sy = 0, sxx = 0, sxy = 0;
    for (let i = 0; i < n; i++) { sx += x[i]; sy += y[i]; sxx += x[i] * x[i]; sxy += x[i] * y[i]; }
    const a = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    return { a: a, b: (sy - a * sx) / n };
  };
  MP.hoiQuyGoc = function (x, y) {
    let sxx = 0, sxy = 0;
    for (let i = 0; i < x.length; i++) { sxx += x[i] * x[i]; sxy += x[i] * y[i]; }
    return sxy / sxx;
  };
  /* Máy cũ chưa có roundRect: vẽ hình chữ nhật thường */
  if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
  /* Trên điện thoại canvas bị thu nhỏ, nên chữ vẽ trên canvas được phóng to theo tỉ lệ (tối đa 1,4 lần) */
  const datChu = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, "font");
  MP.ve = function (cv, W, H) {
    const r = window.devicePixelRatio || 1;
    cv.width = Math.round(W * r); cv.height = Math.round(H * r);
    const ctx = cv.getContext("2d");
    ctx.setTransform(r, 0, 0, r, 0, 0);
    const rong = cv.clientWidth || W, k = Math.min(1.4, Math.max(1, 0.78 * W / rong));
    if (datChu && k > 1.01) {
      Object.defineProperty(ctx, "font", {
        configurable: true,
        get: function () { return datChu.get.call(ctx); },
        set: function (v) { datChu.set.call(ctx, String(v).replace(/(\d+(?:\.\d+)?)px/, function (m, n) { return (n * k).toFixed(1) + "px"; })); }
      });
    }
    return ctx;
  };
  /* Nền "phòng thí nghiệm": dải màu nhạt, lưới mờ, tuỳ chọn mặt bàn gỗ ở độ cao yBan */
  MP.nen = function (c, W, H, yBan) {
    c.clearRect(0, 0, W, H);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#f6f9fd"); g.addColorStop(1, "#e6eef7");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(120,150,185,.12)"; c.lineWidth = 1; c.beginPath();
    for (let x = 20; x < W; x += 20) { c.moveTo(x + .5, 0); c.lineTo(x + .5, H); }
    for (let y = 20; y < H; y += 20) { c.moveTo(0, y + .5); c.lineTo(W, y + .5); }
    c.stroke();
    if (yBan != null) {
      const b = c.createLinearGradient(0, yBan, 0, H);
      b.addColorStop(0, "#c89a63"); b.addColorStop(.12, "#a87845"); b.addColorStop(1, "#7a5430");
      c.fillStyle = b; c.fillRect(0, yBan, W, H - yBan);
      c.fillStyle = "rgba(255,255,255,.35)"; c.fillRect(0, yBan, W, 2);
    }
  };
  /* Nền đồ thị: trắng, chuyển rất nhẹ sang xanh ở đáy */
  MP.nenDoThi = function (c, W, H) {
    c.clearRect(0, 0, W, H);
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#f3f7fb");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  };
  /* Đổ bóng mềm cho vật thể; MP.bong(c) bật, MP.bong(c, 0) tắt */
  MP.bong = function (c, m) {
    if (m === 0) { c.shadowColor = "transparent"; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; return; }
    m = m || 1; c.shadowColor = "rgba(15,35,60,.28)"; c.shadowBlur = 8 * m; c.shadowOffsetX = 0; c.shadowOffsetY = 3 * m;
  };
  /* Dải kim loại (giá đỡ, thanh ngang): màu sáng ở giữa */
  MP.kimLoai = function (c, x, y, w, h, ngang) {
    const g = ngang ? c.createLinearGradient(x, y, x, y + h) : c.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, "#7d8996"); g.addColorStop(.45, "#e9eef3"); g.addColorStop(.6, "#c3ccd5"); g.addColorStop(1, "#6b7682");
    c.fillStyle = g; c.fillRect(x, y, w, h);
  };
  function buocDep(khoang, soVach) {
    const tho = khoang / soVach, mu = Math.pow(10, Math.floor(Math.log10(tho))), t = tho / mu;
    return (t < 1.5 ? 1 : t < 3 ? 2 : t < 7 ? 5 : 10) * mu;
  }
  MP.buocDep = buocDep;
  /* khung: {x, y, w, h} vùng vẽ; tc: {xMin, xMax, yMin, yMax, tenX, tenY, soLeX, soLeY}
     day: [{diem: [[x, y], ...], kieu: "duong" | "diem", mau, day}] */
  MP.doThi = function (ctx, k, tc, day) {
    const X = function (x) { return k.x + (x - tc.xMin) / (tc.xMax - tc.xMin) * k.w; };
    const Y = function (y) { return k.y + k.h - (y - tc.yMin) / (tc.yMax - tc.yMin) * k.h; };
    ctx.save();
    ctx.font = "12px 'Be Vietnam Pro', Arial, sans-serif";
    ctx.strokeStyle = "#e4ebf2"; ctx.fillStyle = "#5b6877"; ctx.lineWidth = 1;
    const bx = buocDep(tc.xMax - tc.xMin, 6), by = buocDep(tc.yMax - tc.yMin, 5);
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    for (let v = Math.ceil(tc.xMin / bx) * bx; v <= tc.xMax + 1e-9; v += bx) {
      ctx.beginPath(); ctx.moveTo(X(v), k.y); ctx.lineTo(X(v), k.y + k.h); ctx.stroke();
      ctx.textAlign = Math.abs(v - tc.xMin) < bx / 100 ? "left" : "center";
      ctx.fillText(MP.so(v, tc.soLeX || 0), X(v), k.y + k.h + 4);
    }
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    for (let v = Math.ceil(tc.yMin / by) * by; v <= tc.yMax + 1e-9; v += by) {
      ctx.beginPath(); ctx.moveTo(k.x, Y(v)); ctx.lineTo(k.x + k.w, Y(v)); ctx.stroke();
      ctx.fillText(MP.so(Math.abs(v) < 1e-12 ? 0 : v, tc.soLeY || 0), k.x - 5, Y(v));
    }
    ctx.strokeStyle = "#17283b"; ctx.lineWidth = 1.5;
    const y0 = tc.yMin <= 0 && tc.yMax >= 0 ? Y(0) : k.y + k.h;
    const x0 = tc.xMin <= 0 && tc.xMax >= 0 ? X(0) : k.x;
    ctx.beginPath(); ctx.moveTo(k.x, y0); ctx.lineTo(k.x + k.w, y0); ctx.moveTo(x0, k.y); ctx.lineTo(x0, k.y + k.h); ctx.stroke();
    ctx.fillStyle = "#17283b"; ctx.font = "600 12px 'Be Vietnam Pro', Arial, sans-serif";
    ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText(tc.tenX || "", k.x + k.w, y0 - 3);
    ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(tc.tenY || "", x0 + 5, k.y);
    ctx.beginPath(); ctx.rect(k.x, k.y - 2, k.w, k.h + 4); ctx.clip();
    (day || []).forEach(function (s) {
      ctx.strokeStyle = ctx.fillStyle = s.mau || "#c8441b"; ctx.lineWidth = s.day || 2;
      if (s.net) ctx.setLineDash(s.net); else ctx.setLineDash([]);
      if (s.kieu === "diem") {
        s.diem.forEach(function (p) { ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), s.r || 4, 0, 2 * Math.PI); ctx.fill(); });
      } else {
        ctx.beginPath();
        s.diem.forEach(function (p, i) { if (i) ctx.lineTo(X(p[0]), Y(p[1])); else ctx.moveTo(X(p[0]), Y(p[1])); });
        ctx.stroke();
      }
    });
    ctx.restore();
    return { X: X, Y: Y };
  };
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".ngu button").forEach(function (b) {
      b.addEventListener("click", function () { MP.datNgu(b.dataset.ngu); });
    });
    apDung();
  });
  window.MP = MP;
})();
