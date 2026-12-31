/* Hiển thị bài PowerPoint (.pptx đã giải nén thành thư mục) ngay trên trang web:
   hình nền, khối hình, chữ, ảnh, video, bảng, SmartArt và hiệu ứng (theo đúng thứ tự bấm của tệp gốc).
   Dùng: PPTX.nap("tin10-bai16/").then(...); PPTX.trinhChieu(soSlide, oChua, tuyChon) -> bộ điều khiển.
   Không dùng innerHTML / eval (trang có CSP chặn), chỉ tạo phần tử DOM và đặt style bằng JS. */
(function () {
  "use strict";
  var EMU = 9525;                     // 1 px (khung 1280 x 720 với slide 16:9)
  var R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  var SVG = "http://www.w3.org/2000/svg";
  var G = null;                       // gói bài đã nạp

  /* ================= Tiện ích XML ================= */
  function con(e, ten) {
    if (!e) return null;
    for (var c = e.firstElementChild; c; c = c.nextElementSibling) if (c.localName === ten) return c;
    return null;
  }
  function cac(e, ten) {
    var r = [];
    if (!e) return r;
    for (var c = e.firstElementChild; c; c = c.nextElementSibling) if (!ten || c.localName === ten) r.push(c);
    return r;
  }
  function theo(e) { for (var i = 1; i < arguments.length && e; i++) e = con(e, arguments[i]); return e; }
  function tim(e, ten) { if (!e) return null; var l = e.getElementsByTagNameNS("*", ten); return l.length ? l[0] : null; }
  function timHet(e, ten) { return e ? Array.prototype.slice.call(e.getElementsByTagNameNS("*", ten)) : []; }
  function at(e, k) { return e ? e.getAttribute(k) : null; }
  function so(v, md) { var n = parseFloat(v); return isNaN(n) ? md : n; }
  function rid(e, k) { return e ? (e.getAttributeNS(R, k) || e.getAttribute("r:" + k)) : null; }
  function bat(v) { return v === "1" || v === "true" || v === "on"; }
  // Bỏ qua mc:AlternateContent: lấy nhánh mc:Choice (nếu có) để đọc các phần tử con.
  function conThat(e) {
    var r = [];
    cac(e).forEach(function (c) {
      if (c.localName === "AlternateContent") {
        var ch = con(c, "Choice") || con(c, "Fallback");
        if (ch) r = r.concat(cac(ch));
      } else r.push(c);
    });
    return r;
  }

  /* ================= Nạp gói ================= */
  var boNho = {};
  function taiXml(duongDan) {
    if (!boNho[duongDan]) {
      var url = G.goc + duongDan.split("/").map(encodeURIComponent).join("/");
      var thu = function (lan) { // mạng chập chờn / máy chủ tạm từ chối: thử lại tối đa 3 lần
        return fetch(url).then(function (r) {
          if (!r.ok) throw new Error("Không tải được " + duongDan);
          return r.text();
        }).catch(function (loi) {
          if (lan >= 3) throw loi;
          return new Promise(function (ok) { setTimeout(ok, 800 * (lan + 1)); }).then(function () { return thu(lan + 1); });
        });
      };
      boNho[duongDan] = thu(0).then(function (t) { return new DOMParser().parseFromString(t, "application/xml"); });
    }
    return boNho[duongDan];
  }
  function thuMuc(p) { return p.slice(0, p.lastIndexOf("/") + 1); }
  function giaiDuong(goc, dich) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(dich)) return dich;
    var ds = (dich.charAt(0) === "/" ? dich.slice(1) : goc + dich).split("/"), kq = [];
    ds.forEach(function (x) { if (x === "..") kq.pop(); else if (x !== "." && x !== "") kq.push(x); });
    return kq.join("/");
  }
  function taiRels(p) {
    var f = thuMuc(p) + "_rels/" + p.slice(p.lastIndexOf("/") + 1) + ".rels";
    return taiXml(f).then(function (d) {
      var m = {};
      cac(d.documentElement, "Relationship").forEach(function (r) {
        var ngoai = at(r, "TargetMode") === "External";
        m[at(r, "Id")] = { dich: ngoai ? at(r, "Target") : giaiDuong(thuMuc(p), at(r, "Target")), loai: (at(r, "Type") || "").split("/").pop(), ngoai: ngoai };
      });
      return m;
    }).catch(function () { return {}; });
  }
  function url(p) { return /^[a-z][a-z0-9+.-]*:/i.test(p) ? p : G.goc + p.split("/").map(encodeURIComponent).join("/"); }
  function relTheoLoai(rels, loai) { for (var k in rels) if (rels[k].loai === loai) return rels[k]; return null; }

  function nap(goc) {
    G = { goc: goc, slides: [], W: 1280, H: 720 };
    var phan = { mau: {} };
    return Promise.all([taiXml("ppt/presentation.xml"), taiRels("ppt/presentation.xml")]).then(function (kq) {
      var pres = kq[0].documentElement, rels = kq[1];
      var sz = con(pres, "sldSz");
      if (sz) { G.W = so(at(sz, "cx"), 12192000) / EMU; G.H = so(at(sz, "cy"), 6858000) / EMU; }
      var ts = relTheoLoai(rels, "tableStyles");
      var dsSlide = cac(con(pres, "sldIdLst"), "sldId").map(function (s) { return rels[rid(s, "id")].dich; });
      G.slides = dsSlide.map(function (p) { return { path: p }; });
      return Promise.all([
        ts ? taiXml(ts.dich).catch(function () { return null; }) : null,
        Promise.all(G.slides.map(napSlide))
      ]);
    }).then(function (kq) {
      G.tableStyles = kq[0];
      return G;
    });
  }
  function napSlide(S) {
    return Promise.all([taiXml(S.path), taiRels(S.path)]).then(function (kq) {
      S.doc = kq[0]; S.rels = kq[1];
      var lay = relTheoLoai(S.rels, "slideLayout");
      return napPhan(lay.dich).then(function (L) {
        S.layout = L;
        return napPhan(relTheoLoai(L.rels, "slideMaster").dich);
      }).then(function (M) {
        S.master = M;
        if (!M.theme) {
          var th = relTheoLoai(M.rels, "theme");
          return taiXml(th.dich).then(function (d) { M.theme = docTheme(d); M.clrMap = docClrMap(con(M.doc.documentElement, "clrMap")); });
        }
      }).then(function () { return napSoDo(S); });
    });
  }
  var phanDaNap = {};
  function napPhan(p) {
    if (!phanDaNap[p]) phanDaNap[p] = Promise.all([taiXml(p), taiRels(p)]).then(function (kq) { return { path: p, doc: kq[0], rels: kq[1] }; });
    return phanDaNap[p];
  }
  // SmartArt: nạp tệp drawing (hình đã dựng sẵn) và data (để biết hình nào thuộc nút nào).
  function napSoDo(S) {
    S.soDo = {};
    var viec = [];
    timHet(S.doc.documentElement, "relIds").forEach(function (ri) {
      var dm = rid(ri, "dm");
      if (!dm || !S.rels[dm]) return;
      var o = { dataPath: S.rels[dm].dich };
      S.soDo[dm] = o;
      var cs = rid(ri, "cs");
      if (cs && S.rels[cs]) viec.push(taiXml(S.rels[cs].dich).then(function (d) { o.mau = d; }).catch(function () { /* bỏ qua */ }));
      viec.push(taiXml(o.dataPath).then(function (d) {
        o.data = d;
        var ext = tim(d.documentElement, "dataModelExt"), rDr = ext && at(ext, "relId");
        var drP = rDr && S.rels[rDr] ? S.rels[rDr].dich : null;
        if (!drP) return;
        return Promise.all([taiXml(drP), taiRels(drP)]).then(function (k) { o.drawing = k[0]; o.drawPath = drP; o.drawRels = k[1]; });
      }).catch(function () { /* bỏ qua sơ đồ lỗi */ }));
    });
    return Promise.all(viec);
  }

  /* ================= Theme, màu ================= */
  function docTheme(d) {
    var t = { mau: {}, font: {}, fill: [], bgFill: [], ln: [], eff: [] };
    var cs = tim(d.documentElement, "clrScheme");
    cac(cs).forEach(function (c) {
      var x = cac(c)[0];
      if (!x) return;
      t.mau[c.localName] = x.localName === "sysClr" ? (at(x, "lastClr") || "000000") : (at(x, "val") || "000000");
    });
    var fs = tim(d.documentElement, "fontScheme");
    t.font.mj = at(theo(fs, "majorFont", "latin"), "typeface") || "Calibri";
    t.font.mn = at(theo(fs, "minorFont", "latin"), "typeface") || "Calibri";
    var fm = tim(d.documentElement, "fmtScheme");
    t.fill = cac(con(fm, "fillStyleLst"));
    t.bgFill = cac(con(fm, "bgFillStyleLst"));
    t.ln = cac(con(fm, "lnStyleLst"));
    t.eff = cac(con(fm, "effectStyleLst")).map(function (e) { return con(e, "effectLst"); });
    return t;
  }
  function docClrMap(e) {
    var m = { bg1: "dk1", tx1: "lt1", bg2: "dk2", tx2: "lt2" };
    if (e) ["bg1", "tx1", "bg2", "tx2", "accent1", "accent2", "accent3", "accent4", "accent5", "accent6", "hlink", "folHlink"].forEach(function (k) { if (at(e, k)) m[k] = at(e, k); });
    return m;
  }
  var TEN_MAU = { black: "000000", white: "FFFFFF", red: "FF0000", green: "008000", lime: "00FF00", blue: "0000FF", yellow: "FFFF00", cyan: "00FFFF", aqua: "00FFFF", magenta: "FF00FF", gray: "808080", grey: "808080", orange: "FFA500", navy: "000080", purple: "800080", darkBlue: "00008B", darkRed: "8B0000", darkGreen: "006400", lightGray: "D3D3D3", silver: "C0C0C0", maroon: "800000", olive: "808000", teal: "008080", gold: "FFD700", pink: "FFC0CB", brown: "A52A2A" };
  function tuHex(h) { h = (h || "000000") + ""; return { r: parseInt(h.substr(0, 2), 16) || 0, g: parseInt(h.substr(2, 2), 16) || 0, b: parseInt(h.substr(4, 2), 16) || 0, a: 1 }; }
  function sangHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return { h: h, s: s, l: l };
  }
  function tuHsl(h, s, l, a) {
    function f(n) { var k = (n + h / 30) % 12, x = s * Math.min(l, 1 - l); return l - x * Math.max(-1, Math.min(k - 3, 9 - k, 1)); }
    return { r: Math.round(255 * f(0)), g: Math.round(255 * f(8)), b: Math.round(255 * f(4)), a: a };
  }
  function kep(x, a, b) { return Math.max(a, Math.min(b, x)); }
  // e: phần tử màu (srgbClr, schemeClr...). mc: { ph: màu thay cho phClr }
  function mauTu(e, mc) {
    if (!e) return null;
    var c, ten = e.localName, v = at(e, "val");
    if (ten === "srgbClr") c = tuHex(v);
    else if (ten === "sysClr") c = tuHex(at(e, "lastClr") || (v === "window" ? "FFFFFF" : "000000"));
    else if (ten === "prstClr") c = tuHex(TEN_MAU[v] || "000000");
    else if (ten === "scrgbClr") c = { r: Math.round(255 * so(at(e, "r"), 0) / 100000), g: Math.round(255 * so(at(e, "g"), 0) / 100000), b: Math.round(255 * so(at(e, "b"), 0) / 100000), a: 1 };
    else if (ten === "hslClr") c = tuHsl(so(at(e, "hue"), 0) / 60000, so(at(e, "sat"), 0) / 100000, so(at(e, "lum"), 0) / 100000, 1);
    else if (ten === "schemeClr") {
      if (v === "phClr") c = mc && mc.ph ? { r: mc.ph.r, g: mc.ph.g, b: mc.ph.b, a: mc.ph.a } : tuHex("000000");
      else {
        var th = G.theme || {}, map = G.clrMap || {};
        c = tuHex(th.mau ? th.mau[map[v] || v] : "000000");
      }
    } else return null;
    cac(e).forEach(function (m) {
      var x = so(at(m, "val"), 0) / 100000, k = m.localName, hsl;
      if (k === "alpha") c.a = x;
      else if (k === "alphaMod") c.a *= x;
      else if (k === "alphaOff") c.a += x;
      else if (k === "tint") { c.r = 255 - (255 - c.r) * x; c.g = 255 - (255 - c.g) * x; c.b = 255 - (255 - c.b) * x; }
      else if (k === "shade") { c.r *= x; c.g *= x; c.b *= x; }
      else if (/^(lumMod|lumOff|satMod|satOff|hueOff|hueMod)$/.test(k)) {
        hsl = sangHsl(c);
        if (k === "lumMod") hsl.l *= x; else if (k === "lumOff") hsl.l += x;
        else if (k === "satMod") hsl.s *= x; else if (k === "satOff") hsl.s += x;
        else if (k === "hueOff") hsl.h += so(at(m, "val"), 0) / 60000; else if (k === "hueMod") hsl.h *= x;
        var n = tuHsl(((hsl.h % 360) + 360) % 360, kep(hsl.s, 0, 1), kep(hsl.l, 0, 1), c.a);
        c.r = n.r; c.g = n.g; c.b = n.b;
      } else if (k === "gray") { var gr = 0.3 * c.r + 0.59 * c.g + 0.11 * c.b; c.r = c.g = c.b = gr; }
      else if (k === "inv") { c.r = 255 - c.r; c.g = 255 - c.g; c.b = 255 - c.b; }
    });
    c.a = kep(c.a, 0, 1);
    return c;
  }
  function mauTrong(e, mc) {
    if (!e) return null;
    var cs = cac(e);
    for (var i = 0; i < cs.length; i++) { var m = mauTu(cs[i], mc); if (m) return m; }
    return null;
  }
  function css(c) { return c ? "rgba(" + Math.round(kep(c.r, 0, 255)) + "," + Math.round(kep(c.g, 0, 255)) + "," + Math.round(kep(c.b, 0, 255)) + "," + (+c.a.toFixed(3)) + ")" : "transparent"; }

  /* ================= Tô nền, đường viền, hiệu ứng bóng ================= */
  // Đọc một phần tử tô (solidFill, gradFill, noFill, blipFill, pattFill)
  function docTo(e, mc, ngCanh) {
    if (!e) return null;
    var k = e.localName;
    if (k === "noFill") return { loai: "none" };
    if (k === "solidFill") return { loai: "solid", mau: mauTrong(e, mc) };
    if (k === "gradFill") {
      var stops = cac(con(e, "gsLst"), "gs").map(function (g) { return { pos: so(at(g, "pos"), 0) / 100000, mau: mauTrong(g, mc) }; }).sort(function (a, b) { return a.pos - b.pos; });
      var lin = con(e, "lin"), path = con(e, "path");
      return { loai: "grad", stops: stops, goc: lin ? so(at(lin, "ang"), 0) / 60000 : 90, tron: !!path && !lin };
    }
    if (k === "blipFill") {
      var blip = con(e, "blip"), r = rid(blip, "embed");
      var anh = ngCanh && ngCanh.rels && ngCanh.rels[r] ? url(ngCanh.rels[r].dich) : null;
      var mo = blip ? con(blip, "alphaModFix") : null;
      return anh ? { loai: "img", anh: anh, mo: mo ? so(at(mo, "amt"), 100000) / 100000 : 1, tile: !!con(e, "tile") } : { loai: "none" };
    }
    if (k === "pattFill") return { loai: "solid", mau: mauTrong(con(e, "fgClr"), mc) || mauTrong(con(e, "bgClr"), mc) };
    if (k === "grpFill") return { loai: "grp" };
    return null;
  }
  function timTo(cha, mc, ngCanh) {
    var cs = cac(cha);
    for (var i = 0; i < cs.length; i++) { var t = docTo(cs[i], mc, ngCanh); if (t) return t; }
    return null;
  }
  function toTheme(idx, mau, ngCanh) {
    idx = +idx;
    if (!idx) return { loai: "none" };
    var th = G.theme, e = idx >= 1000 ? th.bgFill[idx - 1001] : th.fill[idx - 1];
    return e ? docTo(e, { ph: mau }, ngCanh) : { loai: "solid", mau: mau };
  }
  function docVien(ln, mc, macDinh) {
    // macDinh: {w, to} từ style lnRef
    var v = { w: macDinh ? macDinh.w : 0, to: macDinh ? macDinh.to : null, net: null, dau: null, duoi: null, mu: "butt" };
    if (ln) {
      if (at(ln, "w") != null) v.w = so(at(ln, "w"), 0) / EMU;
      var t = timTo(ln, mc);
      if (t) v.to = t;
      var d = con(ln, "prstDash");
      if (d) v.net = at(d, "val");
      if (at(ln, "cap") === "rnd") v.mu = "round"; else if (at(ln, "cap") === "sq") v.mu = "square";
      var he = con(ln, "headEnd"), te = con(ln, "tailEnd");
      if (he && at(he, "type") && at(he, "type") !== "none") v.dau = { loai: at(he, "type"), w: at(he, "w"), len: at(he, "len") };
      if (te && at(te, "type") && at(te, "type") !== "none") v.duoi = { loai: at(te, "type"), w: at(te, "w"), len: at(te, "len") };
    }
    if (!v.to || v.to.loai === "none" || v.w <= 0) return null;
    if (v.w < 0.75) v.w = 0.75;
    return v;
  }
  function vienTheme(idx, mau) {
    idx = +idx;
    var e = G.theme.ln[idx - 1];
    if (!idx || !e) return null;
    var w = so(at(e, "w"), 9525) / EMU;
    return { w: w, to: docTo(cac(e).filter(function (c) { return /Fill$/.test(c.localName); })[0], { ph: mau }) || { loai: "solid", mau: mau } };
  }
  // effectLst -> CSS filter (bóng đổ, phát sáng)
  function locBong(eff, mc) {
    if (!eff) return "";
    var r = [];
    cac(eff).forEach(function (e) {
      var k = e.localName, c = mauTrong(e, mc);
      if (k === "outerShdw") {
        var dist = so(at(e, "dist"), 0) / EMU, dir = so(at(e, "dir"), 0) / 60000 * Math.PI / 180, blur = so(at(e, "blurRad"), 0) / EMU;
        r.push("drop-shadow(" + (dist * Math.cos(dir)).toFixed(1) + "px " + (dist * Math.sin(dir)).toFixed(1) + "px " + (blur / 2).toFixed(1) + "px " + css(c) + ")");
      } else if (k === "glow") {
        // phát sáng của PowerPoint là một dải đặc dần mờ: chồng hai lớp bóng để dày như bản gốc
        var rad = so(at(e, "rad"), 0) / EMU;
        r.push("drop-shadow(0 0 " + (rad / 3).toFixed(1) + "px " + css(c) + ") drop-shadow(0 0 " + (rad / 3).toFixed(1) + "px " + css(c) + ")");
      }
    });
    return r.join(" ");
  }
  function bongChu(eff, mc) {
    if (!eff) return "";
    var r = [];
    cac(eff).forEach(function (e) {
      var c = mauTrong(e, mc);
      if (e.localName === "outerShdw") {
        var dist = so(at(e, "dist"), 0) / EMU, dir = so(at(e, "dir"), 0) / 60000 * Math.PI / 180, blur = so(at(e, "blurRad"), 0) / EMU;
        r.push((dist * Math.cos(dir)).toFixed(1) + "px " + (dist * Math.sin(dir)).toFixed(1) + "px " + (blur / 2).toFixed(1) + "px " + css(c));
      } else if (e.localName === "glow") r.push("0 0 " + (so(at(e, "rad"), 0) / EMU / 2).toFixed(1) + "px " + css(c));
    });
    return r.join(", ");
  }

  /* ================= Hình học (preset + custGeom) -> đường SVG ================= */
  function dieuChinh(geo) {
    var m = {};
    cac(con(geo, "avLst"), "gd").forEach(function (g) {
      var f = (at(g, "fmla") || "").split(/\s+/);
      if (f[0] === "val") m[at(g, "name")] = so(f[1], 0);
    });
    return m;
  }
  function f2(x) { return +x.toFixed(2); }
  function da(pts) { return "M" + pts.map(function (p) { return f2(p[0]) + "," + f2(p[1]); }).join(" L") + " Z"; }
  function hinhSao(n, w, h, trong) {
    var p = [];
    for (var i = 0; i < 2 * n; i++) {
      var a = -Math.PI / 2 + i * Math.PI / n, r = i % 2 ? trong : 1;
      p.push([w / 2 + r * w / 2 * Math.cos(a), h / 2 + r * h / 2 * Math.sin(a)]);
    }
    return da(p);
  }
  function hinhPreset(ten, a, w, h) {
    var ss = Math.min(w, h), x, y, t, bh;
    function adj(k, md) { return (a[k] != null ? a[k] : md) / 100000; }
    function chuNhatTron(r) {
      r = Math.min(r, w / 2, h / 2);
      return "M" + f2(r) + ",0 H" + f2(w - r) + " A" + f2(r) + "," + f2(r) + " 0 0 1 " + f2(w) + "," + f2(r) + " V" + f2(h - r) + " A" + f2(r) + "," + f2(r) + " 0 0 1 " + f2(w - r) + "," + f2(h) + " H" + f2(r) + " A" + f2(r) + "," + f2(r) + " 0 0 1 0," + f2(h - r) + " V" + f2(r) + " A" + f2(r) + "," + f2(r) + " 0 0 1 " + f2(r) + ",0 Z";
    }
    function elip(cx, cy, rx, ry) { return "M" + f2(cx - rx) + "," + f2(cy) + " A" + f2(rx) + "," + f2(ry) + " 0 1 0 " + f2(cx + rx) + "," + f2(cy) + " A" + f2(rx) + "," + f2(ry) + " 0 1 0 " + f2(cx - rx) + "," + f2(cy) + " Z"; }
    switch (ten) {
      case "roundRect": case "flowChartAlternateProcess": return { d: chuNhatTron(ss * adj("adj", 16667)) };
      case "flowChartTerminator": return { d: chuNhatTron(h / 2) };
      case "round2SameRect": x = ss * adj("adj1", 16667); y = ss * adj("adj2", 0);
        return { d: "M" + f2(x) + ",0 H" + f2(w - x) + " Q" + f2(w) + ",0 " + f2(w) + "," + f2(x) + " V" + f2(h - y) + " Q" + f2(w) + "," + f2(h) + " " + f2(w - y) + "," + f2(h) + " H" + f2(y) + " Q0," + f2(h) + " 0," + f2(h - y) + " V" + f2(x) + " Q0,0 " + f2(x) + ",0 Z" };
      case "round1Rect": x = ss * adj("adj", 16667);
        return { d: "M0,0 H" + f2(w - x) + " Q" + f2(w) + ",0 " + f2(w) + "," + f2(x) + " V" + f2(h) + " H0 Z" };
      case "snip1Rect": x = ss * adj("adj", 16667); return { d: da([[0, 0], [w - x, 0], [w, x], [w, h], [0, h]]) };
      case "snip2SameRect": x = ss * adj("adj1", 16667); return { d: da([[x, 0], [w - x, 0], [w, x], [w, h], [0, h], [0, x]]) };
      case "snipRoundRect": x = ss * adj("adj1", 16667); y = ss * adj("adj2", 16667);
        return { d: "M" + f2(x) + ",0 H" + f2(w - y) + " L" + f2(w) + "," + f2(y) + " V" + f2(h) + " H0 V" + f2(x) + " Q0,0 " + f2(x) + ",0 Z" };
      case "ellipse": case "flowChartConnector": case "circle": case "cloud": case "cloudCallout": case "smileyFace": case "heart": case "teardrop": case "noSmoking": case "blockArc": case "flowChartOr": case "flowChartSummingJunction":
        return { d: elip(w / 2, h / 2, w / 2, h / 2) };
      case "donut": x = ss * adj("adj", 25000);
        return { d: elip(w / 2, h / 2, w / 2, h / 2) + " " + elip(w / 2, h / 2, w / 2 - x, h / 2 - x), chanLe: true };
      case "frame": x = ss * adj("adj1", 12500);
        return { d: da([[0, 0], [w, 0], [w, h], [0, h]]) + " " + da([[x, x], [x, h - x], [w - x, h - x], [w - x, x]]), chanLe: true };
      case "line": case "straightConnector1": case "curvedConnector3": case "curvedConnector2":
        return { d: "M0,0 L" + f2(w) + "," + f2(h), mo: true };
      case "bentConnector2": return { d: "M0,0 L" + f2(w) + ",0 L" + f2(w) + "," + f2(h), mo: true };
      case "bentConnector3": x = w * adj("adj1", 50000); return { d: "M0,0 L" + f2(x) + ",0 L" + f2(x) + "," + f2(h) + " L" + f2(w) + "," + f2(h), mo: true };
      case "bentConnector4": x = w * adj("adj1", 50000); y = h * adj("adj2", 50000); return { d: "M0,0 L" + f2(x) + ",0 L" + f2(x) + "," + f2(y) + " L" + f2(w) + "," + f2(y) + " L" + f2(w) + "," + f2(h), mo: true };
      case "triangle": case "flowChartExtract": x = w * adj("adj", 50000); return { d: da([[x, 0], [w, h], [0, h]]) };
      case "flowChartMerge": return { d: da([[0, 0], [w, 0], [w / 2, h]]) };
      case "rtTriangle": return { d: da([[0, 0], [w, h], [0, h]]) };
      case "diamond": case "flowChartDecision": return { d: da([[w / 2, 0], [w, h / 2], [w / 2, h], [0, h / 2]]) };
      case "parallelogram": case "flowChartInputOutput": x = ten === "parallelogram" ? ss * adj("adj", 25000) : w / 5; return { d: da([[x, 0], [w, 0], [w - x, h], [0, h]]) };
      case "trapezoid": case "flowChartManualOperation": x = ten === "trapezoid" ? ss * adj("adj", 25000) : w / 5;
        return { d: ten === "trapezoid" ? da([[0, h], [x, 0], [w - x, 0], [w, h]]) : da([[0, 0], [w, 0], [w - x, h], [x, h]]) };
      case "hexagon": case "flowChartPreparation": x = ss * adj("adj", 25000); return { d: da([[0, h / 2], [x, 0], [w - x, 0], [w, h / 2], [w - x, h], [x, h]]) };
      case "octagon": x = ss * adj("adj", 29289); return { d: da([[x, 0], [w - x, 0], [w, x], [w, h - x], [w - x, h], [x, h], [0, h - x], [0, x]]) };
      case "pentagon": return { d: da([[w / 2, 0], [w, 0.382 * h], [0.809 * w, h], [0.191 * w, h], [0, 0.382 * h]]) };
      case "homePlate": case "flowChartOffpageConnector": x = w - ss * adj("adj", 50000);
        return { d: ten === "homePlate" ? da([[0, 0], [x, 0], [w, h / 2], [x, h], [0, h]]) : da([[0, 0], [w, 0], [w, 0.8 * h], [w / 2, h], [0, 0.8 * h]]) };
      case "chevron": x = ss * adj("adj", 50000); return { d: da([[0, 0], [w - x, 0], [w, h / 2], [w - x, h], [0, h], [x, h / 2]]) };
      case "rightArrow": case "notchedRightArrow": case "stripedRightArrow": case "curvedRightArrow":
        bh = h * adj("adj1", 50000); t = ss * adj("adj2", 50000); x = w - t;
        return { d: da([[0, h / 2 - bh / 2], [x, h / 2 - bh / 2], [x, 0], [w, h / 2], [x, h], [x, h / 2 + bh / 2], [0, h / 2 + bh / 2]]) };
      case "leftArrow": case "curvedLeftArrow":
        bh = h * adj("adj1", 50000); t = ss * adj("adj2", 50000);
        return { d: da([[w, h / 2 - bh / 2], [t, h / 2 - bh / 2], [t, 0], [0, h / 2], [t, h], [t, h / 2 + bh / 2], [w, h / 2 + bh / 2]]) };
      case "upArrow": case "curvedUpArrow":
        bh = w * adj("adj1", 50000); t = ss * adj("adj2", 50000);
        return { d: da([[w / 2 - bh / 2, h], [w / 2 - bh / 2, t], [0, t], [w / 2, 0], [w, t], [w / 2 + bh / 2, t], [w / 2 + bh / 2, h]]) };
      case "downArrow": case "curvedDownArrow":
        bh = w * adj("adj1", 50000); t = ss * adj("adj2", 50000); y = h - t;
        return { d: da([[w / 2 - bh / 2, 0], [w / 2 + bh / 2, 0], [w / 2 + bh / 2, y], [w, y], [w / 2, h], [0, y], [w / 2 - bh / 2, y]]) };
      case "leftRightArrow":
        bh = h * adj("adj1", 50000); t = ss * adj("adj2", 50000);
        return { d: da([[0, h / 2], [t, 0], [t, h / 2 - bh / 2], [w - t, h / 2 - bh / 2], [w - t, 0], [w, h / 2], [w - t, h], [w - t, h / 2 + bh / 2], [t, h / 2 + bh / 2], [t, h]]) };
      case "upDownArrow":
        bh = w * adj("adj1", 50000); t = ss * adj("adj2", 50000);
        return { d: da([[w / 2, 0], [w, t], [w / 2 + bh / 2, t], [w / 2 + bh / 2, h - t], [w, h - t], [w / 2, h], [0, h - t], [w / 2 - bh / 2, h - t], [w / 2 - bh / 2, t], [0, t]]) };
      case "plus": case "mathPlus": x = ss * adj("adj", 25000);
        return { d: da([[x, 0], [w - x, 0], [w - x, x], [w, x], [w, h - x], [w - x, h - x], [w - x, h], [x, h], [x, h - x], [0, h - x], [0, x], [x, x]]) };
      case "corner": x = ss * adj("adj2", 50000); y = ss * adj("adj1", 50000);
        return { d: da([[0, 0], [x, 0], [x, h - y], [w, h - y], [w, h], [0, h]]) };
      case "star4": return { d: hinhSao(4, w, h, 0.25) };
      case "star5": return { d: hinhSao(5, w, h, 0.382) };
      case "star6": return { d: hinhSao(6, w, h, 0.5) };
      case "star7": case "star8": return { d: hinhSao(8, w, h, 0.6) };
      case "star10": case "star12": case "star16": case "star24": case "star32": case "irregularSeal1": case "irregularSeal2": return { d: hinhSao(12, w, h, 0.7) };
      case "flowChartDocument": return { d: "M0,0 H" + f2(w) + " V" + f2(0.83 * h) + " C" + f2(0.7 * w) + "," + f2(0.6 * h) + " " + f2(0.4 * w) + "," + f2(1.12 * h) + " 0," + f2(0.9 * h) + " Z" };
      case "flowChartPredefinedProcess": return { d: da([[0, 0], [w, 0], [w, h], [0, h]]) + " M" + f2(w / 8) + ",0 V" + f2(h) + " M" + f2(7 * w / 8) + ",0 V" + f2(h) };
      case "wedgeRectCallout": case "wedgeRoundRectCallout": case "wedgeEllipseCallout": case "borderCallout1": case "callout1":
        x = w / 2 + w * adj("adj1", -20833); y = h / 2 + h * adj("adj2", 62500);
        var than = ten === "wedgeEllipseCallout" ? elip(w / 2, h / 2, w / 2, h / 2) : ten === "wedgeRoundRectCallout" ? chuNhatTron(ss * 0.16667) : da([[0, 0], [w, 0], [w, h], [0, h]]);
        var bx = kep(x, 0, w), by = kep(y, 0, h), duoi;
        if (y > h || y < 0) duoi = [[w / 2 - w * 0.08, by], [x, y], [w / 2 + w * 0.08, by]];
        else duoi = [[bx, h / 2 - h * 0.1], [x, y], [bx, h / 2 + h * 0.1]];
        return { d: than + " " + da(duoi) };
      case "leftBracket": return { d: "M" + f2(w) + ",0 Q0,0 0," + f2(h * 0.1) + " V" + f2(h * 0.9) + " Q0," + f2(h) + " " + f2(w) + "," + f2(h), mo: true, khongTo: true };
      case "rightBracket": return { d: "M0,0 Q" + f2(w) + ",0 " + f2(w) + "," + f2(h * 0.1) + " V" + f2(h * 0.9) + " Q" + f2(w) + "," + f2(h) + " 0," + f2(h), mo: true, khongTo: true };
      case "leftBrace": return { d: "M" + f2(w) + ",0 Q" + f2(w / 2) + ",0 " + f2(w / 2) + "," + f2(h * 0.1) + " V" + f2(h * 0.4) + " Q" + f2(w / 2) + "," + f2(h / 2) + " 0," + f2(h / 2) + " Q" + f2(w / 2) + "," + f2(h / 2) + " " + f2(w / 2) + "," + f2(h * 0.6) + " V" + f2(h * 0.9) + " Q" + f2(w / 2) + "," + f2(h) + " " + f2(w) + "," + f2(h), mo: true, khongTo: true };
      case "rightBrace": return { d: "M0,0 Q" + f2(w / 2) + ",0 " + f2(w / 2) + "," + f2(h * 0.1) + " V" + f2(h * 0.4) + " Q" + f2(w / 2) + "," + f2(h / 2) + " " + f2(w) + "," + f2(h / 2) + " Q" + f2(w / 2) + "," + f2(h / 2) + " " + f2(w / 2) + "," + f2(h * 0.6) + " V" + f2(h * 0.9) + " Q" + f2(w / 2) + "," + f2(h) + " 0," + f2(h), mo: true, khongTo: true };
      case "can": case "flowChartMagneticDisk": t = h * 0.12;
        return { d: "M0," + f2(t) + " A" + f2(w / 2) + "," + f2(t) + " 0 0 1 " + f2(w) + "," + f2(t) + " V" + f2(h - t) + " A" + f2(w / 2) + "," + f2(t) + " 0 0 1 0," + f2(h - t) + " Z M0," + f2(t) + " A" + f2(w / 2) + "," + f2(t) + " 0 0 0 " + f2(w) + "," + f2(t) };
      default: return { d: da([[0, 0], [w, 0], [w, h], [0, h]]) };
    }
  }
  // Công thức hướng dẫn trong custGeom (gdLst)
  function giaTriHinh(w, h) {
    var ss = Math.min(w, h);
    return { w: w, h: h, l: 0, t: 0, r: w, b: h, ss: ss, ls: Math.max(w, h), hc: w / 2, vc: h / 2, wd2: w / 2, hd2: h / 2, wd4: w / 4, hd4: h / 4, wd8: w / 8, hd8: h / 8, wd3: w / 3, hd3: h / 3, wd6: w / 6, hd6: h / 6, wd10: w / 10, ssd2: ss / 2, ssd4: ss / 4, ssd6: ss / 6, ssd8: ss / 8, ssd16: ss / 16, ssd32: ss / 32, cd2: 10800000, cd4: 5400000, cd8: 2700000, "3cd4": 16200000, "3cd8": 8100000, "5cd8": 13500000, "7cd8": 18900000 };
  }
  function tinhGd(f, v) {
    var p = (f || "").split(/\s+/), g = function (i) { var x = p[i]; return x in v ? v[x] : so(x, 0); }, a = g(1), b = g(2), c = g(3);
    var rad = function (x) { return x / 60000 * Math.PI / 180; };
    switch (p[0]) {
      case "val": return a;
      case "*/": return c ? a * b / c : 0;
      case "+-": return a + b - c;
      case "+/": return c ? (a + b) / c : 0;
      case "?:": return a > 0 ? b : c;
      case "abs": return Math.abs(a);
      case "sqrt": return Math.sqrt(Math.max(0, a));
      case "max": return Math.max(a, b);
      case "min": return Math.min(a, b);
      case "mod": return Math.sqrt(a * a + b * b + c * c);
      case "pin": return b < a ? a : b > c ? c : b;
      case "sin": return a * Math.sin(rad(b));
      case "cos": return a * Math.cos(rad(b));
      case "tan": return a * Math.tan(rad(b));
      case "at2": return Math.atan2(b, a) * 180 / Math.PI * 60000;
      case "cat2": return a * Math.cos(Math.atan2(c, b));
      case "sat2": return a * Math.sin(Math.atan2(c, b));
      default: return 0;
    }
  }
  function hinhTuVe(geo, w, h) {
    var v = giaTriHinh(w, h);
    cac(con(geo, "avLst"), "gd").concat(cac(con(geo, "gdLst"), "gd")).forEach(function (g) { v[at(g, "name")] = tinhGd(at(g, "fmla"), v); });
    var kq = [], khongTo = false;
    cac(con(geo, "pathLst"), "path").forEach(function (p) {
      var pw = so(at(p, "w"), 0), ph = so(at(p, "h"), 0), sx = pw ? w / pw : 1, sy = ph ? h / ph : 1, d = [], cx = 0, cy = 0, x0 = 0, y0 = 0;
      if (at(p, "fill") === "none") khongTo = true;
      function gt(x) { return x in v ? v[x] : so(x, 0); }
      function diem(pt) { return [gt(at(pt, "x")) * sx, gt(at(pt, "y")) * sy]; }
      cac(p).forEach(function (c) {
        var k = c.localName, pts = cac(c, "pt").map(diem);
        if (k === "moveTo") { cx = pts[0][0]; cy = pts[0][1]; x0 = cx; y0 = cy; d.push("M" + f2(cx) + "," + f2(cy)); }
        else if (k === "lnTo") { cx = pts[0][0]; cy = pts[0][1]; d.push("L" + f2(cx) + "," + f2(cy)); }
        else if (k === "cubicBezTo") { d.push("C" + pts.map(function (q) { return f2(q[0]) + "," + f2(q[1]); }).join(" ")); cx = pts[2][0]; cy = pts[2][1]; }
        else if (k === "quadBezTo") { d.push("Q" + pts.map(function (q) { return f2(q[0]) + "," + f2(q[1]); }).join(" ")); cx = pts[1][0]; cy = pts[1][1]; }
        else if (k === "arcTo") {
          var wr = gt(at(c, "wR")) * sx, hr = gt(at(c, "hR")) * sy, st = gt(at(c, "stAng")) / 60000 * Math.PI / 180, sw = gt(at(c, "swAng")) / 60000 * Math.PI / 180;
          var tx = cx - wr * Math.cos(st), ty = cy - hr * Math.sin(st), ex = tx + wr * Math.cos(st + sw), ey = ty + hr * Math.sin(st + sw);
          d.push("A" + f2(wr) + "," + f2(hr) + " 0 " + (Math.abs(sw) > Math.PI ? 1 : 0) + " " + (sw > 0 ? 1 : 0) + " " + f2(ex) + "," + f2(ey));
          cx = ex; cy = ey;
        } else if (k === "close") { d.push("Z"); cx = x0; cy = y0; }
      });
      kq.push(d.join(" "));
    });
    return { d: kq.join(" "), khongTo: khongTo };
  }

  /* ================= Vẽ SVG cho một khối ================= */
  var demId = 0;
  function taoSvg(ten) { return document.createElementNS(SVG, ten); }
  function datSvg(e, o) { for (var k in o) if (o[k] != null) e.setAttribute(k, o[k]); return e; }
  function veKhoi(cha, w, h, hinh, to, vien, loc, lat) {
    // hinh: {d, mo, chanLe, khongTo}; to: fill desc; vien: line desc
    if ((!to || to.loai === "none" || hinh.khongTo || hinh.mo) && !vien) return null;
    var svg = datSvg(taoSvg("svg"), { width: f2(Math.max(w, 1)), height: f2(Math.max(h, 1)), viewBox: "0 0 " + f2(Math.max(w, 1)) + " " + f2(Math.max(h, 1)), "class": "ppt-svg" });
    svg.style.overflow = "visible";
    if (lat) svg.style.transform = lat;
    var defs = taoSvg("defs"), path = datSvg(taoSvg("path"), { d: hinh.d });
    if (hinh.chanLe) path.setAttribute("fill-rule", "evenodd");
    svg.appendChild(defs);
    // Tô
    if (to && to.loai !== "none" && !hinh.mo && !hinh.khongTo) {
      if (to.loai === "solid") path.setAttribute("fill", css(to.mau));
      else if (to.loai === "grad") path.setAttribute("fill", "url(#" + taoGradient(defs, to, w, h) + ")");
      else if (to.loai === "img") {
        var id = "ppt-a" + (++demId), cp = datSvg(taoSvg("clipPath"), { id: id });
        cp.appendChild(datSvg(taoSvg("path"), { d: hinh.d }));
        defs.appendChild(cp);
        var im = datSvg(taoSvg("image"), { x: 0, y: 0, width: f2(w), height: f2(h), href: to.anh, preserveAspectRatio: to.tile ? "xMidYMid slice" : "none", "clip-path": "url(#" + id + ")" });
        if (to.mo < 1) im.setAttribute("opacity", to.mo);
        svg.appendChild(im);
        path.setAttribute("fill", "none");
      } else path.setAttribute("fill", "none");
    } else path.setAttribute("fill", "none");
    // Viền
    if (vien) {
      var mv = vien.to.loai === "solid" ? css(vien.to.mau) : vien.to.loai === "grad" ? css(vien.to.stops[0] && vien.to.stops[0].mau) : "#000";
      datSvg(path, { stroke: mv, "stroke-width": f2(vien.w), "stroke-linecap": vien.mu, "stroke-linejoin": "round" });
      var net = { dash: [4, 3], sysDash: [3, 1], sysDot: [1, 1], dot: [1, 2], dashDot: [4, 3, 1, 3], lgDash: [8, 3], lgDashDot: [8, 3, 1, 3], lgDashDotDot: [8, 3, 1, 3, 1, 3], sysDashDot: [3, 1, 1, 1], sysDashDotDot: [3, 1, 1, 1, 1, 1] }[vien.net];
      // Đầu nét tròn/vuông làm mỗi gạch dài thêm 1 lần độ dày: rút gạch, nới khoảng trống để giống PowerPoint.
      var bu = vien.mu === "butt" ? 0 : vien.w;
      if (net) path.setAttribute("stroke-dasharray", net.map(function (x, i) { return f2(i % 2 ? x * vien.w + bu : Math.max(0.01, x * vien.w - bu)); }).join(" "));
      if (vien.dau) path.setAttribute("marker-start", "url(#" + taoMui(defs, vien.dau, mv, true) + ")");
      if (vien.duoi) path.setAttribute("marker-end", "url(#" + taoMui(defs, vien.duoi, mv, false) + ")");
    }
    svg.appendChild(path);
    if (loc) svg.style.filter = loc;
    cha.appendChild(svg);
    return svg;
  }
  function taoGradient(defs, to, w, h) {
    var id = "ppt-g" + (++demId), g;
    if (to.tron) g = datSvg(taoSvg("radialGradient"), { id: id, cx: "50%", cy: "50%", r: "70%" });
    else {
      var a = to.goc * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a);
      // Hướng gradient theo góc trong khung w x h
      var L = Math.abs(w * dx) + Math.abs(h * dy) || 1;
      g = datSvg(taoSvg("linearGradient"), { id: id, gradientUnits: "userSpaceOnUse", x1: f2(w / 2 - dx * L / 2), y1: f2(h / 2 - dy * L / 2), x2: f2(w / 2 + dx * L / 2), y2: f2(h / 2 + dy * L / 2) });
    }
    to.stops.forEach(function (s) {
      var st = datSvg(taoSvg("stop"), { offset: f2(s.pos * 100) + "%", "stop-color": css({ r: s.mau.r, g: s.mau.g, b: s.mau.b, a: 1 }) });
      if (s.mau.a < 1) st.setAttribute("stop-opacity", s.mau.a);
      g.appendChild(st);
    });
    defs.appendChild(g);
    return id;
  }
  function taoMui(defs, m, mau, dau) {
    var id = "ppt-m" + (++demId), k = { sm: 2, med: 3, lg: 5 };
    var mw = k[m.w] || 3, ml = k[m.len] || 3;
    var mk = datSvg(taoSvg("marker"), { id: id, viewBox: "0 0 10 10", refX: m.loai === "oval" || m.loai === "diamond" ? 5 : 9, refY: 5, markerWidth: ml, markerHeight: mw, orient: dau ? "auto-start-reverse" : "auto", markerUnits: "strokeWidth" });
    var hinh;
    if (m.loai === "oval") hinh = datSvg(taoSvg("circle"), { cx: 5, cy: 5, r: 4.5 });
    else if (m.loai === "diamond") hinh = datSvg(taoSvg("path"), { d: "M5,0 L10,5 L5,10 L0,5 Z" });
    else if (m.loai === "arrow") hinh = datSvg(taoSvg("path"), { d: "M0,0 L10,5 L0,10", fill: "none", stroke: mau, "stroke-width": 1.6 });
    else hinh = datSvg(taoSvg("path"), { d: m.loai === "stealth" ? "M0,0 L10,5 L0,10 L3,5 Z" : "M0,0 L10,5 L0,10 Z" });
    if (m.loai !== "arrow") hinh.setAttribute("fill", mau);
    mk.appendChild(hinh);
    defs.appendChild(mk);
    return id;
  }

  /* ================= Chữ ================= */
  var MAU_PHONG = /Times|Roman|Cambria|Georgia|Garamond|Book Antiqua|Palatino|VNI-Times|\.VnTime/i;
  function phong(ten, ctx) {
    if (!ten) return null;
    if (ten === "+mn-lt" || ten === "+mn-ea" || ten === "+mn-cs") ten = G.theme.font.mn;
    else if (ten === "+mj-lt" || ten === "+mj-ea" || ten === "+mj-cs") ten = G.theme.font.mj;
    return '"' + ten.replace(/"/g, "") + '", ' + (MAU_PHONG.test(ten) ? '"Times New Roman", serif' : /Consolas|Courier|Mono/i.test(ten) ? "Consolas, monospace" : 'Arial, "Segoe UI", sans-serif');
  }
  // Gộp thuộc tính đoạn (pPr) và chữ (rPr) theo thứ tự kế thừa.
  var chuCtx = null; // ngữ cảnh (rels) của khối chữ đang dựng, để đọc ảnh tô chữ
  function apRPr(e, o, mc) {
    if (!e) return o;
    ["sz", "b", "i", "u", "strike", "cap", "spc", "baseline"].forEach(function (k) { if (at(e, k) != null) o[k] = at(e, k); });
    cac(e).forEach(function (c) {
      var k = c.localName;
      if (/Fill$/.test(k)) o.to = docTo(c, mc, chuCtx);
      else if (k === "latin") o.font = at(c, "typeface");
      else if (k === "ea" && !o.font) o.fontEa = at(c, "typeface");
      else if (k === "highlight") o.nenChu = mauTrong(c, mc);
      else if (k === "ln") o.vienChu = docVien(c, mc);
      else if (k === "effectLst") o.bong = bongChu(c, mc);
    });
    return o;
  }
  function apPPr(e, o, mc) {
    if (!e) return o;
    ["algn", "marL", "indent", "rtl"].forEach(function (k) { if (at(e, k) != null) o[k] = at(e, k); });
    cac(e).forEach(function (c) {
      var k = c.localName;
      if (k === "lnSpc" || k === "spcBef" || k === "spcAft") {
        var p = con(c, "spcPct"), t = con(c, "spcPts");
        o[k] = p ? { pct: so(at(p, "val"), 100000) / 100000 } : t ? { pt: so(at(t, "val"), 0) / 100 } : null;
      } else if (k === "buNone") { o.bu = null; }
      else if (k === "buChar") o.bu = { kt: at(c, "char") };
      else if (k === "buAutoNum") o.bu = { so: at(c, "type"), batDau: so(at(c, "startAt"), 1) };
      else if (k === "buBlip") o.bu = { kt: "•" };
      else if (k === "buFont") o.buFont = at(c, "typeface");
      else if (k === "buFontTx") o.buFont = null;
      else if (k === "buClr") o.buClr = mauTrong(c, mc);
      else if (k === "buClrTx") o.buClr = null;
      else if (k === "buSzPct") o.buSz = so(at(c, "val"), 100000) / 100000;
      else if (k === "buSzPts") o.buSzPt = so(at(c, "val"), 1800) / 100;
      else if (k === "defRPr") o.r = apRPr(c, Object.assign({}, o.r || {}), mc);
    });
    return o;
  }
  function kieuCap(ds, lvl, mc) {
    // ds: các phần tử dạng lstStyle (có lvlNpPr), thứ tự ưu tiên tăng dần
    var o = { r: {} };
    ds.forEach(function (st) {
      if (!st) return;
      if (st.nodeType) {
        apPPr(con(st, "defPPr"), o, mc);
        apPPr(con(st, "lvl" + (lvl + 1) + "pPr"), o, mc);
      } else if (st.rFn) st.rFn(o);       // lớp chèn bằng hàm (ví dụ fontRef của style)
    });
    return o;
  }
  var SO_LA_MA = [[1000, "m"], [900, "cm"], [500, "d"], [400, "cd"], [100, "c"], [90, "xc"], [50, "l"], [40, "xl"], [10, "x"], [9, "ix"], [5, "v"], [4, "iv"], [1, "i"]];
  function laMa(n) { var s = ""; SO_LA_MA.forEach(function (p) { while (n >= p[0]) { s += p[1]; n -= p[0]; } }); return s; }
  function kyHieuSo(loai, n) {
    var m = /^(arabic|alphaLc|alphaUc|romanLc|romanUc)(.*)$/.exec(loai || "arabicPeriod") || [0, "arabic", "Period"];
    var x = m[1] === "arabic" ? String(n) : m[1] === "alphaLc" ? String.fromCharCode(96 + ((n - 1) % 26) + 1) : m[1] === "alphaUc" ? String.fromCharCode(64 + ((n - 1) % 26) + 1) : m[1] === "romanLc" ? laMa(n) : laMa(n).toUpperCase();
    var d = m[2];
    if (/ParenBoth/.test(d)) return "(" + x + ")";
    if (/ParenR/.test(d)) return x + ")";
    if (/Plain/.test(d)) return x;
    if (/Minus/.test(d)) return "- " + x + " -";
    return x + ".";
  }
  function pxCo(sz) { return so(sz, 1800) / 100 * 4 / 3; }
  function datKieuChu(e, r, mc) {
    var co = pxCo(r.sz);
    e.style.fontSize = (co / 10) + "em";
    if (r.b != null) e.style.fontWeight = bat(r.b) ? "700" : "400";
    if (r.i != null) e.style.fontStyle = bat(r.i) ? "italic" : "normal";
    var gach = [];
    if (r.u && r.u !== "none") gach.push("underline");
    if (r.strike && r.strike !== "noStrike") gach.push("line-through");
    if (gach.length) e.style.textDecoration = gach.join(" ");
    if (r.cap === "all") e.style.textTransform = "uppercase";
    else if (r.cap === "small") e.style.fontVariant = "small-caps";
    if (r.spc) e.style.letterSpacing = (so(r.spc, 0) / 100 * 4 / 3 / co) + "em"; // em ở đây theo cỡ chữ của chính đoạn
    var f = phong(r.font || r.fontEa, mc);
    if (f) e.style.fontFamily = f;
    if (r.to) {
      if (r.to.loai === "solid") e.style.color = css(r.to.mau);
      else if (r.to.loai === "grad" && r.to.stops.length) {
        var s = r.to.stops, giua = s.reduce(function (a, b) { return Math.abs(b.pos - 0.5) < Math.abs(a.pos - 0.5) ? b : a; });
        e.style.color = css(giua.mau);
      } else if (r.to.loai === "img") {
        e.style.backgroundImage = 'url("' + r.to.anh + '")';
        e.style.backgroundSize = "cover";
        e.style.backgroundPosition = "center";
        e.style.webkitBackgroundClip = "text";
        e.style.backgroundClip = "text";
        e.style.color = "transparent";
      } else if (r.to.loai === "none") e.style.color = "transparent";
    }
    if (r.nenChu) e.style.backgroundColor = css(r.nenChu);
    if (r.vienChu) { e.style.webkitTextStroke = Math.max(0.5, r.vienChu.w * 0.6).toFixed(1) + "px " + (r.vienChu.to.loai === "solid" ? css(r.vienChu.to.mau) : "#000"); }
    if (r.bong) e.style.textShadow = r.bong;
    if (r.baseline && so(r.baseline, 0)) {
      e.style.verticalAlign = so(r.baseline, 0) > 0 ? "super" : "sub";
      e.style.fontSize = (co * 0.66 / 10) + "em";
    }
    return co;
  }
  function chuanChu(s) { return String(s || "").replace(/[\s ​]+/g, " ").trim().normalize("NFC"); }

  // Dựng phần chữ. kieu: { lst: [lstStyle...], fontRef: {font, mau}, tcTx: {...} }
  function dungChu(txBody, ctx, kieu, khoa) {
    chuCtx = ctx;
    var bp = con(txBody, "bodyPr") || txBody.ownerDocument.createElement("x");
    var o = document.createElement("div");
    o.className = "ppt-chu";
    var trong = document.createElement("div");
    trong.className = "ppt-chu-trong";
    o.appendChild(trong);
    var ins = { l: so(at(bp, "lIns"), 91440) / EMU, t: so(at(bp, "tIns"), 45720) / EMU, r: so(at(bp, "rIns"), 91440) / EMU, b: so(at(bp, "bIns"), 45720) / EMU };
    o.style.padding = f2(ins.t) + "px " + f2(ins.r) + "px " + f2(ins.b) + "px " + f2(ins.l) + "px";
    var neo = at(bp, "anchor") || (kieu.neo || "t");
    o.style.justifyContent = neo === "ctr" ? "center" : neo === "b" ? "flex-end" : "flex-start";
    if (at(bp, "wrap") === "none") o.classList.add("khong-xuong");
    var vert = at(bp, "vert");
    if (vert === "vert" || vert === "eaVert" || vert === "wordArtVert") o.classList.add("doc");
    else if (vert === "vert270") o.classList.add("doc270");
    var nf = con(bp, "normAutofit"), coTL = 1, giamDong = 0;
    if (nf) { coTL = so(at(nf, "fontScale"), 100000) / 100000; giamDong = so(at(nf, "lnSpcReduction"), 0) / 100000; }
    trong.style.fontSize = (10 * coTL) + "px";
    trong._co = 10 * coTL;
    var lst = (kieu.lst || []).concat([con(txBody, "lstStyle")]);
    var doan = [], demSo = {};
    cac(txBody, "p").forEach(function (p, chiSo) {
      var pPr = con(p, "pPr"), lvl = so(at(pPr, "lvl"), 0);
      var k = kieuCap(lst, lvl, ctx.mc);
      apPPr(pPr, k, ctx.mc);
      var e = document.createElement("div");
      e.className = "ppt-dv";
      e.style.textAlign = { l: "left", ctr: "center", r: "right", just: "justify", dist: "justify" }[k.algn || "l"] || "left";
      var marL = so(k.marL, 0) / EMU, indent = so(k.indent, 0) / EMU;
      if (marL) e.style.paddingLeft = f2(marL / 10) + "em";
      if (indent) e.style.textIndent = f2(indent / 10) + "em";
      var goc = document.createElement("span");
      goc.className = "goc";
      e.appendChild(goc);
      var coMax = 0, chu = [], dauTien = null;
      var runs = cac(p).filter(function (c) { return c.localName === "r" || c.localName === "br" || c.localName === "fld"; });
      runs.forEach(function (rEl) {
        if (rEl.localName === "br") { goc.appendChild(document.createElement("br")); chu.push("\n"); return; }
        var r = Object.assign({}, k.r);
        apRPr(con(rEl, "rPr"), r, ctx.mc);
        var t = theo(rEl, "t"), s = t ? t.textContent : "";
        if (rEl.localName === "fld" && at(rEl, "type") === "slidenum") s = String((ctx.soSlide || 0) + 1);
        var sp = document.createElement("span");
        sp.textContent = s;
        var co = datKieuChu(sp, r, ctx.mc);
        if (r.baseline && so(r.baseline, 0)) co = co / 0.66;
        coMax = Math.max(coMax, co);
        goc.appendChild(sp);
        chu.push(s);
        if (!dauTien && s.trim()) dauTien = sp;
      });
      if (!runs.length || !chu.join("").length) {
        var r0 = Object.assign({}, k.r);
        apRPr(con(p, "endParaRPr"), r0, ctx.mc);
        var sp0 = document.createElement("span");
        sp0.textContent = "​";
        coMax = Math.max(coMax, datKieuChu(sp0, r0, ctx.mc));
        goc.appendChild(sp0);
      }
      if (!coMax) coMax = pxCo(k.r.sz);
      // Dấu đầu dòng
      var coChu = chu.join("").trim().length > 0;
      if (k.bu && coChu) {
        var kt;
        if (k.bu.so) {
          var khoaSo = lvl + ":" + k.bu.so;
          demSo[khoaSo] = (demSo[khoaSo] || k.bu.batDau - 1) + 1;
          kt = kyHieuSo(k.bu.so, demSo[khoaSo]);
        } else kt = k.bu.kt;
        var bu = document.createElement("span");
        bu.className = "ppt-dau";
        bu.textContent = kt;
        var coBu = k.buSzPt ? k.buSzPt * 4 / 3 : coMax * (k.buSz || 1);
        bu.style.fontSize = (coBu / 10) + "em";
        var mau1 = k.buClr || (k.r.to && k.r.to.loai === "solid" ? k.r.to.mau : null);
        if (dauTien && !k.buClr) bu.style.color = dauTien.style.color;
        else if (mau1) bu.style.color = css(mau1);
        var fb = k.buFont ? phong(k.buFont) : null;
        if (fb && !/Wingdings|Symbol/i.test(k.buFont)) bu.style.fontFamily = fb;
        if (/Wingdings/i.test(k.buFont || "")) bu.textContent = { "§": "■", "Ø": "➢", "ü": "✓", "q": "❑", "v": "❖", "n": "■", "l": "●", "Ü": "➤", "è": "➔", "à": "→" }[kt] || "•";
        if (indent < 0) bu.style.minWidth = f2(-indent / (coBu / 10) / 10) + "em";
        else bu.style.marginRight = "0.4em";
        e.insertBefore(bu, goc);
      } else demSo = {};
      // Giãn dòng
      var heSo = (1 - giamDong);
      if (k.lnSpc && k.lnSpc.pct != null) e.style.lineHeight = String(+(1.2 * k.lnSpc.pct * heSo).toFixed(3));
      else if (k.lnSpc && k.lnSpc.pt != null) e.style.lineHeight = f2(k.lnSpc.pt * 4 / 3 / 10) + "em";
      else e.style.lineHeight = String(+(1.2 * heSo).toFixed(3));
      ["spcBef", "spcAft"].forEach(function (x) {
        var v = k[x];
        if (!v) return;
        var px = v.pt != null ? v.pt * 4 / 3 : v.pct * coMax * 1.2;
        if (px) e.style[x === "spcBef" ? "marginTop" : "marginBottom"] = f2(px / 10) + "em";
      });
      e._vi = chuanChu(chu.join(""));
      e._mau = dauTien;
      if (khoa != null && ctx.reg) dangKy(ctx.reg, khoa + "@" + chiSo, e);
      doan.push(e);
      trong.appendChild(e);
    });
    o._doan = doan;
    return o;
  }

  /* ================= Dựng từng loại phần tử ================= */
  function dangKy(reg, k, e) { (reg[k] = reg[k] || []).push(e); }
  function hop(xfrm) {
    var off = con(xfrm, "off"), ext = con(xfrm, "ext");
    return {
      x: so(at(off, "x"), 0) / EMU, y: so(at(off, "y"), 0) / EMU, w: so(at(ext, "cx"), 0) / EMU, h: so(at(ext, "cy"), 0) / EMU,
      rot: so(at(xfrm, "rot"), 0) / 60000, lx: bat(at(xfrm, "flipH")), ly: bat(at(xfrm, "flipV"))
    };
  }
  function taoDong(cha, b, ctx) {
    var d = document.createElement("div");
    d.className = "ppt-dong";
    d.style.left = f2(b.x) + "px"; d.style.top = f2(b.y) + "px";
    d.style.width = f2(b.w) + "px"; d.style.height = f2(b.h) + "px";
    d._hop = { x: b.x + (ctx.dx || 0), y: b.y + (ctx.dy || 0), w: b.w, h: b.h };
    var xoay = document.createElement("div");
    xoay.className = "ppt-xoay";
    if (b.rot) xoay.style.transform = "rotate(" + f2(b.rot) + "deg)";
    d.appendChild(xoay);
    cha.appendChild(d);
    return { d: d, x: xoay };
  }
  function lat(b) { var t = []; if (b.lx) t.push("scaleX(-1)"); if (b.ly) t.push("scaleY(-1)"); return t.join(" ") || null; }
  function lienKet(nv, d, ctx) {
    var h = nv ? con(nv, "hlinkClick") : null;
    if (!h) return;
    var hd = at(h, "action") || "", r = rid(h, "id"), dich = r && ctx.rels[r];
    if (/ppaction:\/\/media/.test(hd)) return;
    var den = null;
    if (/hlinksldjump/.test(hd) && dich) den = { slide: dich.dich };
    else if (/hlinkshowjump\?jump=(\w+)/.test(hd)) den = { nhay: /jump=(\w+)/.exec(hd)[1] };
    else if (dich && dich.ngoai && /^https?:/i.test(dich.dich)) den = { url: dich.dich };
    if (!den) return;
    d.classList.add("ppt-lien-ket");
    d.title = den.url || "";
    d.addEventListener("click", function (ev) {
      ev.stopPropagation();
      if (den.url) window.open(den.url, "_blank", "noopener");
      else if (ctx.chuyen) ctx.chuyen(den);
    });
  }
  function timPh(ph, phan) {
    if (!ph || !phan) return null;
    var loai = at(ph, "type") || "body", idx = at(ph, "idx"), kq = null;
    timHet(phan.doc.documentElement, "sp").forEach(function (sp) {
      var p2 = tim(con(sp, "nvSpPr"), "ph");
      if (!p2 || kq) return;
      if ((idx != null && at(p2, "idx") === idx) || (idx == null && (at(p2, "type") || "body") === loai)) kq = sp;
    });
    if (!kq && idx != null) timHet(phan.doc.documentElement, "sp").forEach(function (sp) {
      var p2 = tim(con(sp, "nvSpPr"), "ph");
      if (p2 && !kq && (at(p2, "type") || "body") === loai) kq = sp;
    });
    return kq;
  }
  function kieuStyle(st, ctx) {
    // p:style / dsp:style -> {to, vien, loc, fontRef}
    if (!st) return {};
    var kq = {}, fr = con(st, "fillRef"), lr = con(st, "lnRef"), er = con(st, "effectRef"), fo = con(st, "fontRef");
    if (fr) kq.to = toTheme(at(fr, "idx"), mauTrong(fr, ctx.mc), ctx);
    if (lr) kq.vien = vienTheme(at(lr, "idx"), mauTrong(lr, ctx.mc));
    if (er && +at(er, "idx")) kq.loc = locBong(G.theme.eff[+at(er, "idx") - 1], { ph: mauTrong(er, ctx.mc) });
    if (fo) kq.font = { font: at(fo, "idx") === "major" ? "+mj-lt" : "+mn-lt", mau: mauTrong(fo, ctx.mc) };
    return kq;
  }
  function lopFont(f) {
    return { rFn: function (o) { if (f.mau) o.r.to = { loai: "solid", mau: f.mau }; if (f.font) o.r.font = f.font; } };
  }
  function styleMau(ph) {
    var M = G.master.doc.documentElement, tx = con(M, "txStyles");
    var loai = ph ? (at(ph, "type") || "body") : null;
    if (!ph) return con(tx, "otherStyle");
    if (loai === "title" || loai === "ctrTitle") return con(tx, "titleStyle");
    if (loai === "body" || loai === "subTitle" || loai === "obj") return con(tx, "bodyStyle");
    return con(tx, "otherStyle");
  }

  function veSp(sp, cha, ctx, laDsp) {
    var nv = con(sp, laDsp ? "nvSpPr" : "nvSpPr") || con(sp, "nvCxnSpPr");
    var cNv = con(nv, "cNvPr"), ph = tim(con(nv, "nvPr"), "ph");
    var spPr = con(sp, "spPr");
    var xfrm = con(spPr, "xfrm"), phL = null, phM = null;
    if (ph && ctx.laSlide) { phL = timPh(ph, ctx.slide.layout); phM = timPh(ph, ctx.slide.master); }
    if (!xfrm) xfrm = con(con(phL, "spPr"), "xfrm") || con(con(phM, "spPr"), "xfrm");
    if (!xfrm) return;
    var b = hop(xfrm);
    var st = kieuStyle(con(sp, "style"), ctx);
    var geo = con(spPr, "prstGeom") || con(spPr, "custGeom") || con(con(phL, "spPr"), "prstGeom") || con(con(phM, "spPr"), "prstGeom");
    var hinh = !geo ? hinhPreset("rect", {}, b.w, b.h) : geo.localName === "custGeom" ? hinhTuVe(geo, b.w, b.h) : hinhPreset(at(geo, "prst"), dieuChinh(geo), b.w, b.h);
    var to = timTo(spPr, ctx.mc, ctx);
    if (!to && ph) to = timTo(con(phL, "spPr"), ctx.mc, ctx) || timTo(con(phM, "spPr"), ctx.mc, ctx);
    if (!to) to = st.to || null;
    var ln = con(spPr, "ln");
    var vien = ln ? docVien(ln, ctx.mc, st.vien) : st.vien ? docVien(null, ctx.mc, st.vien) : null;
    if (ln && con(ln, "noFill")) vien = null;
    var eff = con(spPr, "effectLst");
    var loc = eff ? locBong(eff, ctx.mc) : (st.loc || "");
    var o = taoDong(cha, b, ctx);
    veKhoi(o.x, b.w, b.h, hinh, to, vien, loc, lat(b));
    // Vẽ lại hình theo cỡ mới (dùng khi nới khung chữ có nền/viền để chữ to vừa khung).
    o.d._veLai = function (W, H) {
      Array.prototype.slice.call(o.x.querySelectorAll(":scope > .ppt-svg")).forEach(function (x) { x.remove(); });
      var h2 = !geo ? hinhPreset("rect", {}, W, H) : geo.localName === "custGeom" ? hinhTuVe(geo, W, H) : hinhPreset(at(geo, "prst"), dieuChinh(geo), W, H);
      var sv = veKhoi(o.x, W, H, h2, to, vien, loc, lat(b));
      if (sv && sv.parentNode === o.x) o.x.insertBefore(sv, o.x.firstChild);
    };
    var id = laDsp ? at(sp, "modelId") : at(cNv, "id");
    var tx = con(sp, "txBody");
    if (tx && cac(tx, "p").some(function (p) { return theo(p, "r") || theo(p, "fld"); })) {
      var lst = [styleMau(ph)];
      if (phM) lst.push(con(con(phM, "txBody"), "lstStyle"));
      if (phL) lst.push(con(con(phL, "txBody"), "lstStyle"));
      if (laDsp && ctx.mauChuSoDo && (!st.font || !st.font.mau)) {
        var mc2 = ctx.mauChuSoDo(at(sp, "modelId"));
        if (mc2) st.font = { font: st.font ? st.font.font : "+mn-lt", mau: mc2 };
      }
      if (st.font) lst.push(lopFont(st.font));
      var c = dungChu(tx, ctx, { lst: lst, neo: ph && /title/i.test(at(ph, "type") || "") ? "ctr" : "t" }, laDsp ? null : id);
      var tb = con(sp, "txXfrm");
      if (tb) {
        var b2 = hop(tb);
        c.style.left = f2(b2.x - b.x) + "px"; c.style.top = f2(b2.y - b.y) + "px";
        c.style.width = f2(b2.w) + "px"; c.style.height = f2(b2.h) + "px";
        if (b2.rot !== b.rot) c.style.transform = "rotate(" + f2(b2.rot - b.rot) + "deg)";
      }
      o.x.appendChild(c);
      // Khung chữ trong suốt (không nền, không viền, không xoay, không thuộc nhóm): có thể nới rộng khi chữ to.
      if (!laDsp && !tb && !b.rot && !(ctx.dx || ctx.dy) && (!lat(b))) c._noiDuoc = true;
      if (laDsp) c._doan.forEach(function (e) { e._soDo = true; });
    }
    if (!laDsp && id) dangKy(ctx.reg, id, o.d);
    if (laDsp) o.d._modelId = id;
    lienKet(cNv, o.d, ctx);
    return o.d;
  }

  function vePic(pic, cha, ctx) {
    var nv = con(pic, "nvPicPr"), cNv = con(nv, "cNvPr"), nvPr = con(nv, "nvPr");
    var spPr = con(pic, "spPr"), xfrm = con(spPr, "xfrm");
    if (!xfrm) return;
    var b = hop(xfrm), o = taoDong(cha, b, ctx);
    var bf = con(pic, "blipFill"), blip = con(bf, "blip");
    var r = rid(blip, "embed"), svgB = tim(blip, "svgBlip");
    if (svgB && rid(svgB, "embed")) r = rid(svgB, "embed");
    var anh = r && ctx.rels[r] ? url(ctx.rels[r].dich) : null;
    var geo = con(spPr, "prstGeom") || con(spPr, "custGeom");
    var hinh = !geo ? null : geo.localName === "custGeom" ? hinhTuVe(geo, b.w, b.h) : hinhPreset(at(geo, "prst"), dieuChinh(geo), b.w, b.h);
    var khung = document.createElement("div");
    khung.className = "ppt-anh";
    if (geo && geo.localName === "prstGeom" && at(geo, "prst") === "ellipse") khung.style.clipPath = "ellipse(50% 50% at 50% 50%)";
    else if (geo && geo.localName === "prstGeom" && at(geo, "prst") === "roundRect") khung.style.clipPath = "inset(0 round " + f2(Math.min(b.w, b.h) * (dieuChinh(geo).adj != null ? dieuChinh(geo).adj : 16667) / 100000) + "px)";
    var lt = lat(b);
    if (lt) khung.style.transform = lt;
    // Video / âm thanh
    var media = tim(nvPr, "media"), vf = con(nvPr, "videoFile"), af = con(nvPr, "audioFile");
    var rm = media ? rid(media, "embed") : null;
    if (!rm && vf) rm = rid(vf, "link");
    var duongMedia = rm && ctx.rels[rm] ? ctx.rels[rm].dich : null;
    var phan;
    if (duongMedia && (vf || (media && !af))) {
      phan = document.createElement("video");
      phan.src = url(duongMedia);
      if (anh) phan.poster = anh;
      phan.preload = "none"; phan.controls = true; phan.playsInline = true;
      phan.className = "ppt-video";
      o.d.classList.add("ppt-co-video");
    } else if (duongMedia && af) {
      phan = document.createElement("img");
      if (anh) phan.src = anh;
      var au = document.createElement("audio");
      au.src = url(duongMedia); au.preload = "none";
      o.d.appendChild(au);
      o.d.classList.add("ppt-am-thanh");
      o.d.addEventListener("click", function (ev) { ev.stopPropagation(); if (au.paused) au.play(); else au.pause(); });
      o.d._media = au;
    } else {
      phan = document.createElement("img");
      if (anh) phan.src = anh;
      phan.alt = at(cNv, "descr") || "";
      phan.draggable = false;
    }
    if (phan.tagName === "VIDEO") o.d._media = phan;
    // Cắt ảnh (srcRect)
    var sr = con(bf, "srcRect");
    if (sr && phan.tagName === "IMG") {
      var l = so(at(sr, "l"), 0) / 100000, t = so(at(sr, "t"), 0) / 100000, rr = so(at(sr, "r"), 0) / 100000, bb = so(at(sr, "b"), 0) / 100000;
      var ww = 1 - l - rr, hh = 1 - t - bb;
      if (ww > 0 && hh > 0) {
        phan.style.position = "absolute";
        phan.style.width = f2(100 / ww) + "%"; phan.style.height = f2(100 / hh) + "%";
        phan.style.left = f2(-l / ww * 100) + "%"; phan.style.top = f2(-t / hh * 100) + "%";
        phan.style.maxWidth = "none";
      }
    }
    var mo = blip ? con(blip, "alphaModFix") : null;
    if (mo) phan.style.opacity = so(at(mo, "amt"), 100000) / 100000;
    if (blip && con(blip, "grayscl")) phan.style.filter = "grayscale(1)";
    khung.appendChild(phan);
    o.x.appendChild(khung);
    var st = kieuStyle(con(pic, "style"), ctx);
    var ln = con(spPr, "ln"), vien = ln ? docVien(ln, ctx.mc, st.vien) : null;
    if (ln && con(ln, "noFill")) vien = null;
    if (vien) veKhoi(o.x, b.w, b.h, hinh || hinhPreset("rect", {}, b.w, b.h), null, vien, "", null);
    var eff = con(spPr, "effectLst"), loc = eff ? locBong(eff, ctx.mc) : (st.loc || "");
    if (loc) o.x.style.filter = loc;
    dangKy(ctx.reg, at(cNv, "id"), o.d);
    lienKet(cNv, o.d, ctx);
  }

  function veNhom(g, cha, ctx) {
    var gp = con(g, "grpSpPr"), xfrm = con(gp, "xfrm"), cNv = theo(g, "nvGrpSpPr", "cNvPr");
    if (!xfrm) return;
    var b = hop(xfrm), o = taoDong(cha, b, ctx);
    var chOff = con(xfrm, "chOff"), chExt = con(xfrm, "chExt");
    var cx = so(at(chOff, "x"), 0) / EMU, cy = so(at(chOff, "y"), 0) / EMU, cw = so(at(chExt, "cx"), 0) / EMU || b.w, chh = so(at(chExt, "cy"), 0) / EMU || b.h;
    var trong = document.createElement("div");
    trong.className = "ppt-nhom";
    trong.style.width = f2(cw) + "px"; trong.style.height = f2(chh) + "px";
    trong.style.transform = "scale(" + (b.w / cw).toFixed(5) + "," + (b.h / chh).toFixed(5) + ") translate(" + f2(-cx) + "px," + f2(-cy) + "px)";
    trong.style.transformOrigin = "0 0";
    var lt = lat(b);
    if (lt) o.x.style.transform = (o.x.style.transform || "") + " " + lt;
    o.x.appendChild(trong);
    var ctx2 = Object.create(ctx);
    ctx2.dx = (ctx.dx || 0) + b.x - cx; ctx2.dy = (ctx.dy || 0) + b.y - cy;
    veCay(g, trong, ctx2);
    if (cNv) dangKy(ctx.reg, at(cNv, "id"), o.d);
  }

  function veKhung(gf, cha, ctx) {
    var cNv = theo(gf, "nvGraphicFramePr", "cNvPr"), id = at(cNv, "id");
    var xf = con(gf, "xfrm");
    if (!xf) return;
    var b = hop(xf);
    var gd = theo(gf, "graphic", "graphicData");
    var tbl = con(gd, "tbl"), ri = con(gd, "relIds");
    if (tbl) { veBang(tbl, cha, b, ctx, id); return; }
    if (ri) { veSoDo(ri, cha, b, ctx, id); return; }
    // OLE / biểu đồ: dùng ảnh thay thế nếu có
    var pic = tim(gd, "pic");
    if (pic) {
      var o = taoDong(cha, b, ctx);
      var blip = tim(pic, "blip"), r = rid(blip, "embed");
      if (r && ctx.rels[r]) { var im = document.createElement("img"); im.src = url(ctx.rels[r].dich); im.className = "ppt-anh-don"; o.x.appendChild(im); }
      dangKy(ctx.reg, id, o.d);
    }
  }

  function veSoDo(ri, cha, b, ctx, id) {
    var sd = ctx.slide.soDo[rid(ri, "dm")];
    var o = taoDong(cha, b, ctx);
    dangKy(ctx.reg, id, o.d);
    if (!sd || !sd.drawing) return;
    // Ánh xạ hình -> nút dữ liệu (để hiệu ứng "lần lượt từng nút" chạy đúng)
    var gan = {}, dich = {}, nhanKieu = {}, mauChu = {};
    // Màu chữ mặc định của từng kiểu nút (colorsN.xml)
    if (sd.mau) timHet(sd.mau.documentElement, "styleLbl").forEach(function (s) {
      var t = con(s, "txFillClrLst");
      mauChu[at(s, "name")] = t && cac(t)[0] ? cac(t)[0] : null;
    });
    timHet(sd.data.documentElement, "cxn").forEach(function (c) {
      if (at(c, "parTransId")) dich[at(c, "parTransId")] = at(c, "destId");
      if (at(c, "sibTransId")) dich[at(c, "sibTransId")] = at(c, "srcId");
    });
    timHet(sd.data.documentElement, "pt").forEach(function (p) {
      if (at(p, "type") !== "pres") return;
      var ps = con(p, "prSet"), a = ps && at(ps, "presAssocID");
      if (a) gan[at(p, "modelId")] = dich[a] || a;
      if (ps && at(ps, "presStyleLbl")) nhanKieu[at(p, "modelId")] = at(ps, "presStyleLbl");
    });
    var ctx2 = Object.create(ctx);
    ctx2.rels = sd.drawRels || {};
    ctx2.mauChuSoDo = function (modelId) {
      var lbl = nhanKieu[modelId];
      if (!sd.mau) return null;
      var e = lbl && lbl in mauChu ? mauChu[lbl] : null;
      return e ? mauTu(e.cloneNode(true), ctx.mc) : tuHex(G.theme.mau.lt1 || "FFFFFF");
    };
    ctx2.dx = (ctx.dx || 0) + b.x; ctx2.dy = (ctx.dy || 0) + b.y;
    var tree = tim(sd.drawing.documentElement, "spTree");
    var dsHinh = [];
    (function duyet(cay, chua) {
      conThat(cay).forEach(function (c) {
        if (c.localName === "sp") { var e = veSp(c, chua, ctx2, true); if (e) dsHinh.push(e); }
        else if (c.localName === "grpSp") duyet(c, chua);
      });
    })(tree, o.x);
    // Hiệu ứng có thể nhắm nút dữ liệu (dữ liệu gốc) hoặc chính nút trình bày (modelId trong drawing): đăng kí cả hai.
    dsHinh.forEach(function (e) {
      var ds = [gan[e._modelId], e._modelId].filter(function (x, i, a) { return x && a.indexOf(x) === i; });
      ds.forEach(function (nut) {
        dangKy(ctx.reg, id + "#" + nut, e);
        e.querySelectorAll(".ppt-dv").forEach(function (p) { dangKy(ctx.reg, id + "#" + nut + "@chu", p); });
      });
    });
  }

  function kieuBang(tbl, ctx) {
    var tp = con(tbl, "tblPr"), sid = theo(tp, "tableStyleId");
    var s = null, ma = sid ? sid.textContent.trim() : null;
    if (G.tableStyles && ma) cac(G.tableStyles.documentElement, "tblStyle").forEach(function (t) { if (at(t, "styleId") === ma) s = t; });
    return { pr: tp, st: s };
  }
  function phanBang(s, ten, ctx) {
    var e = con(s, ten);
    if (!e) return null;
    var tc = con(e, "tcStyle"), tx = con(e, "tcTxStyle"), kq = {};
    if (tc) {
      var fill = con(tc, "fill"), fr = con(tc, "fillRef");
      if (fill) kq.to = timTo(fill, ctx.mc, ctx);
      else if (fr) kq.to = toTheme(at(fr, "idx"), mauTrong(fr, ctx.mc), ctx);
      var bd = con(tc, "tcBdr");
      if (bd) {
        kq.vien = {};
        cac(bd).forEach(function (x) {
          var ln = con(x, "ln"), lr = con(x, "lnRef");
          kq.vien[x.localName] = ln ? docVien(ln, ctx.mc) : lr ? vienTheme(at(lr, "idx"), mauTrong(lr, ctx.mc)) : null;
        });
      }
    }
    if (tx) {
      kq.b = at(tx, "b");
      kq.i = at(tx, "i");
      var c = mauTrong(tx, ctx.mc);
      var frf = con(tx, "fontRef");
      if (!c && frf) c = mauTrong(frf, ctx.mc);
      kq.mau = c;
    }
    return kq;
  }
  function cssVien(v) { return v ? f2(v.w) + "px solid " + (v.to.loai === "solid" ? css(v.to.mau) : "#000") : null; }
  function veBang(tbl, cha, b, ctx, id) {
    var o = taoDong(cha, b, ctx);
    dangKy(ctx.reg, id, o.d);
    var kb = kieuBang(tbl, ctx), tp = kb.pr;
    var phan = {};
    if (kb.st) ["wholeTbl", "band1H", "band2H", "band1V", "firstRow", "lastRow", "firstCol", "lastCol"].forEach(function (k) { phan[k] = phanBang(kb.st, k, ctx); });
    var t = document.createElement("table");
    t.className = "ppt-bang";
    var cols = cac(con(tbl, "tblGrid"), "gridCol").map(function (c) { return so(at(c, "w"), 0) / EMU; });
    var cg = document.createElement("colgroup");
    cols.forEach(function (w) { var c = document.createElement("col"); c.style.width = f2(w) + "px"; cg.appendChild(c); });
    t.appendChild(cg);
    t.style.width = f2(cols.reduce(function (a, x) { return a + x; }, 0)) + "px";
    var hangs = cac(tbl, "tr"), nHang = hangs.length;
    hangs.forEach(function (tr, ri) {
      var r = document.createElement("tr");
      r.style.height = f2(so(at(tr, "h"), 0) / EMU) + "px";
      var ci = 0;
      cac(tr, "tc").forEach(function (tc) {
        var myCi = ci;
        ci++;
        if (bat(at(tc, "hMerge")) || bat(at(tc, "vMerge"))) return;
        var td = document.createElement("td");
        if (at(tc, "gridSpan")) td.colSpan = +at(tc, "gridSpan");
        if (at(tc, "rowSpan")) td.rowSpan = +at(tc, "rowSpan");
        // lớp kiểu bảng
        var lop = [phan.wholeTbl];
        if (bat(at(tp, "bandRow"))) lop.push((ri - (bat(at(tp, "firstRow")) ? 1 : 0)) % 2 === 0 ? phan.band1H : phan.band2H);
        if (bat(at(tp, "bandCol"))) lop.push(myCi % 2 === 0 ? phan.band1V : null);
        if (bat(at(tp, "firstCol")) && myCi === 0) lop.push(phan.firstCol);
        if (bat(at(tp, "lastCol")) && myCi === cols.length - 1) lop.push(phan.lastCol);
        if (bat(at(tp, "firstRow")) && ri === 0) lop.push(phan.firstRow);
        if (bat(at(tp, "lastRow")) && ri === nHang - 1) lop.push(phan.lastRow);
        var mauChu = null, dam = null;
        lop.forEach(function (l) {
          if (!l) return;
          if (l.to) td.style.background = l.to.loai === "solid" ? css(l.to.mau) : l.to.loai === "none" ? "transparent" : (l.to.stops && l.to.stops[0] ? css(l.to.stops[0].mau) : "");
          if (l.vien) {
            var v = l.vien;
            if (v.left || v.insideV) td.style.borderLeft = cssVien(myCi === 0 ? v.left : (v.insideV || v.left)) || "";
            if (v.right || v.insideV) td.style.borderRight = cssVien(myCi === cols.length - 1 ? v.right : (v.insideV || v.right)) || "";
            if (v.top || v.insideH) td.style.borderTop = cssVien(ri === 0 ? v.top : (v.insideH || v.top)) || "";
            if (v.bottom || v.insideH) td.style.borderBottom = cssVien(ri === nHang - 1 ? v.bottom : (v.insideH || v.bottom)) || "";
          }
          if (l.mau) mauChu = l.mau;
          if (l.b) dam = l.b;
        });
        var tcPr = con(tc, "tcPr");
        var to = timTo(tcPr, ctx.mc, ctx);
        if (to) td.style.background = to.loai === "solid" ? css(to.mau) : to.loai === "none" ? "transparent" : (to.stops && to.stops[0] ? css(to.stops[0].mau) : "");
        [["lnL", "borderLeft"], ["lnR", "borderRight"], ["lnT", "borderTop"], ["lnB", "borderBottom"]].forEach(function (x) {
          var ln = con(tcPr, x[0]);
          if (!ln) return;
          var v = docVien(ln, ctx.mc);
          td.style[x[1]] = v ? cssVien(v) : "none";
        });
        td.style.padding = f2(so(at(tcPr, "marT"), 45720) / EMU) + "px " + f2(so(at(tcPr, "marR"), 91440) / EMU) + "px " + f2(so(at(tcPr, "marB"), 45720) / EMU) + "px " + f2(so(at(tcPr, "marL"), 91440) / EMU) + "px";
        td.style.verticalAlign = { ctr: "middle", b: "bottom" }[at(tcPr, "anchor")] || "top";
        var tx = con(tc, "txBody");
        if (tx) {
          var lst = [styleMau(null), { rFn: function (k) { if (mauChu) k.r.to = { loai: "solid", mau: mauChu }; if (dam === "on") k.r.b = "1"; } }];
          var c = dungChu(tx, ctx, { lst: lst }, null);
          c.classList.add("trong-o");
          c.style.padding = "0";
          td.appendChild(c);
        }
        r.appendChild(td);
      });
      t.appendChild(r);
    });
    o.x.appendChild(t);
  }

  function veCay(cay, cha, ctx) {
    conThat(cay).forEach(function (c) {
      var k = c.localName;
      try {
        if (k === "sp" || k === "cxnSp") veSp(c, cha, ctx, false);
        else if (k === "pic") vePic(c, cha, ctx);
        else if (k === "grpSp") veNhom(c, cha, ctx);
        else if (k === "graphicFrame") veKhung(c, cha, ctx);
      } catch (e) { if (window.console) console.warn("PPTX: lỗi vẽ", k, e); }
    });
  }
  function veNen(trang, S, ctx) {
    var ds = [S.doc, S.layout.doc, S.master.doc], bg = null, nguon = null;
    for (var i = 0; i < ds.length && !bg; i++) { bg = theo(ds[i].documentElement, "cSld", "bg"); nguon = [S, S.layout, S.master][i]; }
    if (!bg) { trang.style.background = "#fff"; return; }
    var pr = con(bg, "bgPr"), ref = con(bg, "bgRef");
    var c2 = Object.create(ctx);
    c2.rels = nguon.rels;
    var to = pr ? timTo(pr, ctx.mc, c2) : ref ? toTheme(at(ref, "idx"), mauTrong(ref, ctx.mc), c2) : null;
    if (!to) return;
    if (to.loai === "solid") trang.style.background = css(to.mau);
    else if (to.loai === "grad") trang.style.background = (to.tron ? "radial-gradient(circle, " : "linear-gradient(" + f2(to.goc + 90) + "deg, ") + to.stops.map(function (s) { return css(s.mau) + " " + f2(s.pos * 100) + "%"; }).join(", ") + ")";
    else if (to.loai === "img") { trang.style.backgroundImage = 'url("' + to.anh + '")'; trang.style.backgroundSize = "100% 100%"; }
  }
  function dungTrang(si, tuyChon) {
    var S = G.slides[si];
    G.theme = S.master.theme; G.clrMap = S.master.clrMap; G.master = S.master;
    var trang = document.createElement("div");
    trang.className = "ppt-trang";
    trang.style.width = G.W + "px"; trang.style.height = G.H + "px";
    var reg = {};
    var ctx = { reg: reg, mc: {}, slide: S, soSlide: si, chuyen: tuyChon && tuyChon.chuyen, laSlide: true };
    veNen(trang, S, ctx);
    var hienMau = at(S.doc.documentElement, "showMasterSp") !== "0";
    if (hienMau) {
      [S.master, S.layout].forEach(function (P) {
        if (P === S.master && at(S.layout.doc.documentElement, "showMasterSp") === "0") return;
        var c2 = Object.create(ctx);
        c2.rels = P.rels; c2.reg = {}; c2.laSlide = false;
        var cay = theo(P.doc.documentElement, "cSld", "spTree");
        // chỉ vẽ hình trang trí, bỏ các ô giữ chỗ (placeholder)
        var tam = cay.cloneNode(true);
        cac(tam).forEach(function (c) { if (tim(c, "ph")) tam.removeChild(c); });
        veCay(tam, trang, c2);
      });
    }
    var c3 = Object.create(ctx);
    c3.rels = S.rels;
    veCay(theo(S.doc.documentElement, "cSld", "spTree"), trang, c3);
    return { trang: trang, reg: reg };
  }

  /* ================= Hiệu ứng (p:timing) ================= */
  function tre(ctn) {
    var t = 0;
    cac(con(ctn, "stCondLst"), "cond").forEach(function (c) {
      var d = at(c, "delay");
      if (d && d !== "indefinite" && !at(c, "evt")) t = so(d, 0);
    });
    return t;
  }
  function soLap(v) { return v == null ? 1 : v === "indefinite" ? Infinity : so(v, 1000) / 1000; }
  function docHieuUng(ctn, t) {
    var hu = { lop: at(ctn, "presetClass"), id: at(ctn, "presetID"), batDau: t, lap: soLap(at(ctn, "repeatCount")), hv: [] };
    // Hiệu ứng theo từng chữ cái / từng từ (Animate text: By letter / By word)
    var it = con(ctn, "iterate");
    if (it && (at(it, "type") === "lt" || at(it, "type") === "wd")) {
      var pct = con(it, "tmPct"), abs = con(it, "tmAbs");
      hu.lanLuot = { loai: at(it, "type"), pct: pct ? so(at(pct, "val"), 10000) / 100000 : null, abs: abs ? so(at(abs, "val"), 0) : null, nguoc: bat(at(it, "backwards")) };
    }
    var giam = so(at(ctn, "decel"), 0), tang = so(at(ctn, "accel"), 0);
    hu.easing = giam && tang ? "ease-in-out" : giam ? "ease-out" : tang ? "ease-in" : "linear";
    cac(con(ctn, "childTnLst")).forEach(function (b) {
      var cb = con(b, "cBhvr") || (con(b, "cMediaNode") ? con(b, "cMediaNode") : null);
      if (!cb) return;
      var bc = con(cb, "cTn"), tg = con(cb, "tgtEl"), sp = con(tg, "spTgt");
      if (!sp) return;
      var dgm = tim(sp, "dgm"), prg = tim(sp, "pRg");
      var d = at(bc, "dur");
      var hv = {
        loai: b.localName, el: b, spid: at(sp, "spid"), dgm: dgm ? at(dgm, "id") : null,
        st: prg ? so(at(prg, "st"), 0) : null, end: prg ? so(at(prg, "end"), 0) : null,
        tre: tre(bc), dur: d === "indefinite" || d == null ? 1 : so(d, 1), lap: soLap(at(bc, "repeatCount")), daoNguoc: bat(at(bc, "autoRev")),
        attr: cac(con(cb, "attrNameLst"), "attrName").map(function (a) { return a.textContent.trim(); })
      };
      var g2 = so(at(bc, "decel"), 0), t2 = so(at(bc, "accel"), 0);
      hv.easing = g2 && t2 ? "ease-in-out" : g2 ? "ease-out" : t2 ? "ease-in" : null;
      // "Bounce end" (PowerPoint 2010+): phần cuối nảy lên nảy xuống
      var nay = b.getAttribute("p14:bounceEnd") || b.getAttributeNS("http://schemas.microsoft.com/office/powerpoint/2010/main", "bounceEnd");
      if (nay) hv.nay = so(nay, 0) / 100000;
      hu.hv.push(hv);
    });
    return hu;
  }
  function duyetTn(ctn, t0, ds) {
    var t = t0 + tre(ctn);
    if (at(ctn, "presetClass")) { ds.push(docHieuUng(ctn, t)); return; }
    cac(con(ctn, "childTnLst")).forEach(function (ch) {
      var c2 = con(ch, "cTn");
      if (c2) duyetTn(c2, t, ds);
    });
  }
  function doDai(hu) {
    var m = 0;
    hu.hv.forEach(function (h) { m = Math.max(m, h.tre + h.dur * (h.lap === Infinity ? 1 : h.lap) * (h.daoNguoc ? 2 : 1)); });
    return m * (hu.lap === Infinity ? 1 : hu.lap);
  }
  function ketThuc(hu) {
    // hiệu ứng từng chữ cái: cộng thêm khoảng chờ giữa các chữ (ước lượng 10 chữ)
    var them = hu.lanLuot ? 9 * (hu.lanLuot.abs != null ? hu.lanLuot.abs : (hu.lanLuot.pct || 0.1) * doDai(hu)) : 0;
    return hu.batDau + doDai(hu) + them;
  }
  function docNhom(par) {
    var ctn = con(par, "cTn"), conds = cac(con(ctn, "stCondLst"), "cond");
    var tuDong = conds.some(function (c) { return at(c, "evt") === "onBegin"; }) || !conds.some(function (c) { return at(c, "delay") === "indefinite"; });
    var ds = [];
    cac(con(ctn, "childTnLst")).forEach(function (ch) { var c2 = con(ch, "cTn"); if (c2) duyetTn(c2, 0, ds); });
    return { tuDong: tuDong, hu: ds, dai: ds.reduce(function (a, h) { return Math.max(a, ketThuc(h)); }, 0) };
  }
  function docTiming(S) {
    if (S.tl) return S.tl;
    var kq = { nhom: [], tt: [] };
    var tm = tim(S.doc.documentElement, "timing");
    timHet(tm, "seq").forEach(function (seq) {
      var ctn = con(seq, "cTn"), nt = at(ctn, "nodeType");
      var ds = cac(con(ctn, "childTnLst"), "par").map(docNhom);
      if (nt === "mainSeq") kq.nhom = ds;
      else if (nt === "interactiveSeq") {
        var c = cac(con(ctn, "stCondLst"), "cond").filter(function (x) { return at(x, "evt") === "onClick"; })[0];
        var sp = c ? tim(c, "spTgt") : null;
        // bỏ chuỗi chỉ bật/tắt video (đã có nút điều khiển của video)
        var chiMedia = ds.every(function (n) { return n.hu.every(function (h) { return h.lop === "mediacall"; }); });
        if (sp && !chiMedia) kq.tt.push({ kichHoat: at(sp, "spid"), nhom: ds });
      }
    });
    S.tl = kq;
    return kq;
  }
  function khoaHv(h) {
    var k = h.spid + (h.dgm ? "#" + h.dgm : "");
    if (h.st == null) return [k];
    var r = [];
    for (var i = h.st; i <= h.end; i++) r.push(k + "@" + i);
    return r;
  }

  // Bộ tính biểu thức của hiệu ứng (#ppt_x, sin, cos, $ ...)
  function tinh(bt, bien) {
    var s = String(bt).replace(/#/g, ""), i = 0;
    function bo() { while (s[i] === " ") i++; }
    function expr() { var v = term(); bo(); while (s[i] === "+" || s[i] === "-") { var o = s[i++]; var w = term(); v = o === "+" ? v + w : v - w; bo(); } return v; }
    function term() { var v = mu(); bo(); while (s[i] === "*" || s[i] === "/") { var o = s[i++]; var w = mu(); v = o === "*" ? v * w : (w ? v / w : 0); bo(); } return v; }
    function mu() { var v = unary(); bo(); if (s[i] === "^") { i++; v = Math.pow(v, mu()); } return v; }
    function unary() { bo(); if (s[i] === "-") { i++; return -unary(); } if (s[i] === "+") { i++; return unary(); } return prim(); }
    function prim() {
      bo();
      if (s[i] === "(") { i++; var v = expr(); bo(); i++; return v; }
      var m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i.exec(s.slice(i));
      if (m) { i += m[0].length; return parseFloat(m[0]); }
      m = /^[a-zA-Z_$][a-zA-Z0-9_]*/.exec(s.slice(i));
      if (m) {
        i += m[0].length;
        var ten = m[0];
        bo();
        if (s[i] === "(") {
          i++;
          var args = [expr()];
          bo();
          while (s[i] === ",") { i++; args.push(expr()); bo(); }
          i++;
          var F = { sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan, sqrt: Math.sqrt, abs: Math.abs, ln: Math.log, exp: Math.exp, floor: Math.floor, ceil: Math.ceil, max: Math.max, min: Math.min, rand: function (x) { return Math.random() * x; } }[ten];
          return F ? F.apply(null, args) : 0;
        }
        if (ten === "pi") return Math.PI;
        if (ten === "e") return Math.E;
        return ten in bien ? bien[ten] : 0;
      }
      i++;
      return 0;
    }
    try { var v = expr(); return isFinite(v) ? v : 0; } catch (e) { return 0; }
  }
  function giaTriTav(tav, bien) {
    var v = con(tav, "val"), x = v ? cac(v)[0] : null;
    if (!x) return null;
    var val = at(x, "val");
    if (x.localName === "strVal") return /^[-+.\d\s]+$/.test(val) ? parseFloat(val) : (/ppt_|[+\-*/()]/.test(val) ? tinh(val, bien) : val);
    if (x.localName === "boolVal") return bat(val) ? 1 : 0;
    return so(val, 0);
  }
  function khungAnim(h, bien) {
    // -> [{t: 0..1, v}]
    var tavs = cac(con(h.el, "tavLst"), "tav");
    if (!tavs.length) {
      var tu = at(h.el, "from"), den = at(h.el, "to"), them = at(h.el, "by"), goc = bien[h.attr[0] && h.attr[0].replace("style.", "")] || 0;
      var a = tu != null ? tinh(tu, bien) : goc, b = den != null ? tinh(den, bien) : them != null ? a + tinh(them, bien) : a;
      return [{ t: 0, v: a }, { t: 1, v: b }];
    }
    var ds = tavs.map(function (tv, i) {
      var tm = at(tv, "tm");
      return { t: tm == null || tm === "indefinite" ? i / Math.max(1, tavs.length - 1) : so(tm, 0) / 100000, v: giaTriTav(tv, bien), f: at(tv, "fmla") };
    });
    if (!ds.some(function (d) { return d.f; })) return ds;
    var kq = [];
    for (var i = 0; i < ds.length - 1; i++) {
      for (var j = 0; j < 12; j++) {
        var p = j / 12, $ = ds[i].v + (ds[i + 1].v - ds[i].v) * p, b2 = Object.assign({ $: $ }, bien);
        kq.push({ t: ds[i].t + (ds[i + 1].t - ds[i].t) * p, v: ds[i].f ? tinh(ds[i].f, b2) : $ });
      }
    }
    var cuoi = ds[ds.length - 1];
    kq.push({ t: cuoi.t, v: cuoi.f ? tinh(cuoi.f, Object.assign({ $: cuoi.v }, bien)) : cuoi.v });
    return kq;
  }
  function locKhungLoc(loc, vao) {
    var m = /^(\w+)(?:\(([^)]*)\))?/.exec(loc || "fade") || [0, "fade", ""], k = m[1], h = m[2] || "", a, b;
    // Lề 60px để đường kẻ mỏng (cao 0) và bóng đổ không bị cắt sau khi hiệu ứng xong
    var L = "-60px", H = "calc(100% + 60px)", N = "calc(50% + 30px)";
    b = "inset(" + L + " " + L + " " + L + " " + L + ")";
    if (k === "wipe") {
      a = { down: [L, L, H, L], up: [H, L, L, L], right: [L, H, L, L], left: [L, L, L, H] }[h] || [L, L, H, L];
      a = "inset(" + a.join(" ") + ")";
    } else if (k === "barn" || k === "box") {
      a = /Horizontal/.test(h) ? [N, L, N, L] : /Vertical/.test(h) ? [L, N, L, N] : [N, N, N, N];
      a = "inset(" + a.join(" ") + ")";
    } else if (k === "wheel" || k === "wedge") {
      // quét như kim đồng hồ (wheel: n nan hoa; wedge: mở đều hai bên từ đỉnh)
      var n = k === "wheel" ? Math.max(1, parseInt(h, 10) || 1) : 1, kf = [], M = 24, R = 85;
      for (var q = 0; q <= 12; q++) {
        var tien = q / 12, pts = [];
        for (var s = 0; s < n; s++) {
          var goc0 = k === "wedge" ? -180 * tien : 360 * s / n, quet = (k === "wedge" ? 360 : 360 / n) * tien;
          pts.push("50% 50%");
          for (var j = 0; j <= M / n; j++) {
            var g = (goc0 + quet * j / (M / n)) * Math.PI / 180;
            pts.push(f2(50 + R * Math.sin(g)) + "% " + f2(50 - R * Math.cos(g)) + "%");
          }
        }
        kf.push({ offset: tien * 0.999, clipPath: "polygon(" + pts.join(", ") + ")" });
      }
      kf.push({ offset: 1, clipPath: "none" }); // xong thì bỏ cắt (không che bóng/viền)
      if (!vao) kf = kf.map(function (x) { return { offset: 1 - x.offset, clipPath: x.clipPath }; }).reverse();
      return kf;
    } else if (k === "circle" || k === "plus") { a = "circle(0px at 50% 50%)"; b = "circle(calc(75% + 60px) at 50% 50%)"; }
    else if (k === "diamond") { a = "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)"; b = "polygon(50% -50%, 150% 50%, 50% 150%, -50% 50%)"; }
    else return vao ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: 0 }];
    return vao ? [{ clipPath: a }, { clipPath: b }] : [{ clipPath: b }, { clipPath: a }];
  }
  // đường cong "nảy" khi chạm đích (bounce)
  function nayRa(x) {
    var n1 = 7.5625, d1 = 2.75;
    if (x < 1 / d1) return n1 * x * x;
    if (x < 2 / d1) { x -= 1.5 / d1; return n1 * x * x + 0.75; }
    if (x < 2.5 / d1) { x -= 2.25 / d1; return n1 * x * x + 0.9375; }
    x -= 2.625 / d1; return n1 * x * x + 0.984375;
  }
  function duongChuyenDong(p) {
    var t = String(p || "").match(/[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?|[A-Za-z]/g) || [], pts = [], i = 0, cx = 0, cy = 0, lenh = "M";
    function n() { return parseFloat(t[i++]) || 0; }
    while (i < t.length) {
      if (/^[A-Za-z]$/.test(t[i])) {
        lenh = t[i++].toUpperCase();
        if (lenh === "Z" && pts.length) pts.push(pts[0].slice());
      }
      if (lenh === "E" || lenh === "Z") { if (i < t.length && !/^[A-Za-z]$/.test(t[i])) i++; continue; }
      if (i >= t.length) break;
      if (lenh === "M" || lenh === "L") { cx = n(); cy = n(); pts.push([cx, cy]); }
      else if (lenh === "C") {
        var x1 = n(), y1 = n(), x2 = n(), y2 = n(), x3 = n(), y3 = n(), x0 = cx, y0 = cy;
        for (var j = 1; j <= 10; j++) {
          var u = j / 10, w = 1 - u;
          pts.push([w * w * w * x0 + 3 * w * w * u * x1 + 3 * w * u * u * x2 + u * u * u * x3, w * w * w * y0 + 3 * w * w * u * y1 + 3 * w * u * u * y2 + u * u * u * y3]);
        }
        cx = x3; cy = y3;
      } else i++;
    }
    if (!pts.length) pts = [[0, 0]];
    // chia theo độ dài để chuyển động đều
    var L = [0];
    for (var k = 1; k < pts.length; k++) L.push(L[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]));
    var tong = L[L.length - 1] || 1;
    return pts.map(function (q, k) { return { t: L[k] / tong, x: q[0], y: q[1] }; });
  }

  /* ================= Bộ điều khiển trình chiếu một slide ================= */
  function trinhChieu(si, oChua, tuyChon) {
    tuyChon = tuyChon || {};
    var S = G.slides[si], tl = docTiming(S);
    var D, buoc = 0, dang = [], hen = [];
    var tuDien = tuyChon.tuDien || {};

    function dung() {
      if (D) { D.trang.querySelectorAll("video,audio").forEach(function (v) { try { v.pause(); } catch (e) { /* bỏ qua */ } }); }
      hen.forEach(clearTimeout); hen = [];
      dang.forEach(function (a) { try { a.cancel(); } catch (e) { /* bỏ qua */ } });
      dang = [];
      D = dungTrang(si, tuyChon);
      themDich(D.trang, tuDien);
      // Ẩn sẵn các phần sẽ "xuất hiện" khi bấm
      var daThay = {};
      function xet(nhom) {
        nhom.forEach(function (n) {
          n.hu.slice().sort(function (a, b) { return a.batDau - b.batDau; }).forEach(function (h) {
            h.hv.forEach(function (v) {
              if (v.loai !== "set" || v.attr.indexOf("style.visibility") < 0) return;
              var gt = giaTriSet(v);
              khoaHv(v).forEach(function (k) {
                if (k in daThay) return;
                daThay[k] = gt;
                if (gt === "visible") (D.reg[k] || []).forEach(function (e) { e.style.visibility = "hidden"; });
              });
            });
          });
        });
      }
      xet(tl.nhom);
      tl.tt.forEach(function (x) { xet(x.nhom); });
      // Kích hoạt theo hình (trigger)
      tl.tt.forEach(function (x) {
        (D.reg[x.kichHoat] || []).forEach(function (e) {
          e.classList.add("ppt-kich-hoat");
          var lan = 0;
          e.addEventListener("click", function (ev) {
            ev.stopPropagation();
            var n = x.nhom[lan % x.nhom.length];
            lan++;
            chayNhom(n, false, 0);
          });
        });
      });
      oChua.textContent = "";
      oChua.appendChild(D.trang);
      coGian();
      buoc = 0;
    }
    function giaTriSet(v) { var s = theo(v.el, "to", "strVal"); return s ? at(s, "val") : "visible"; }
    function coGian() {
      var w = oChua.clientWidth, h = oChua.clientHeight;
      if (!w || !h) return;
      var tl2 = Math.min(w / G.W, h / G.H);
      D.trang.style.transform = "translate(" + f2((w - G.W * tl2) / 2) + "px," + f2((h - G.H * tl2) / 2) + "px) scale(" + tl2.toFixed(5) + ")";
    }
    function chayNhom(n, tucThi, lech) {
      var moi = [];
      n.hu.forEach(function (h) { chayHieuUng(h, moi, tucThi, lech || 0); });
      if (tucThi) moi.forEach(function (a) { try { if (a.effect.getComputedTiming().endTime !== Infinity) a.finish(); } catch (e) { /* bỏ qua */ } });
      dang = dang.concat(moi);
    }
    // Tách chữ của một hình thành từng chữ cái/từ (mỗi phần là một span riêng để chạy hiệu ứng lần lượt)
    function tachPhan(e, loai) {
      if (e._phan) return e._phan;
      var x = e.querySelector(".ppt-xoay") || e, nen = [], chu = [], cuoi = [];
      [].slice.call(x.children).forEach(function (c) { if (!c.classList.contains("ppt-chu")) nen.push(c); });
      e.querySelectorAll(".goc").forEach(function (g) {
        var nut = [], w = document.createTreeWalker(g, NodeFilter.SHOW_TEXT);
        while (w.nextNode()) nut.push(w.currentNode);
        nut.forEach(function (t) {
          var cha = t.parentNode, manh = loai === "wd" ? t.data.split(/(\s+)/) : Array.from(t.data);
          var f = document.createDocumentFragment(), dich = f, tu = null;
          manh.forEach(function (m) {
            if (!m) return;
            if (/^\s+$/.test(m)) { tu = null; dich = f; f.appendChild(document.createTextNode(m)); return; }
            // hiệu ứng từng chữ cái: các chữ cái của một từ nằm chung một khối không ngắt dòng, để từ không bị bẻ đôi (THANK YO / U!)
            if (loai !== "wd" && !tu) { tu = document.createElement("span"); tu.className = "ppt-tu"; tu.style.whiteSpace = "nowrap"; f.appendChild(tu); dich = tu; }
            var s = document.createElement("span");
            s.className = "ppt-tach";
            s.textContent = m;
            // chữ tô bằng ảnh: mỗi chữ cái tự mang ảnh
            if (cha.style && cha.style.backgroundImage) {
              ["backgroundImage", "backgroundSize", "backgroundPosition"].forEach(function (k) { s.style[k] = cha.style[k]; });
              s.style.webkitBackgroundClip = "text"; s.style.backgroundClip = "text"; s.style.color = "transparent";
            }
            dich.appendChild(s);
            chu.push(s);
          });
          cha.replaceChild(f, t);
        });
      });
      e.querySelectorAll(".dich-en").forEach(function (d) { cuoi.push(d); });
      e._phan = { nen: nen, chu: chu, cuoi: cuoi };
      return e._phan;
    }
    function chayTrenMot(h, e, moi, tucThi, lech) {
      var w = null, hh = null;
      h.hv.forEach(function (v) { if (v.loai === "anim" && v.attr[0] === "ppt_w") w = v; else if (v.loai === "anim" && v.attr[0] === "ppt_h") hh = v; });
      if (w || hh) chayCoGian(e, { ppt_w: w, ppt_h: hh }, h, moi, lech);
      h.hv.forEach(function (v) { if (!(v.loai === "anim" && /^ppt_[wh]$/.test(v.attr[0]))) chayHanhVi(e, v, h, moi, tucThi, lech); });
    }
    function chayLanLuot(h, moi, tucThi, lech) {
      var ll = h.lanLuot, buocT = ll.abs != null ? ll.abs : (ll.pct || 0.1) * doDai(h), da = {};
      h.hv.forEach(function (v) {
        khoaHv(v).forEach(function (k) {
          if (da[k]) return;
          da[k] = 1;
          (D.reg[k] || []).forEach(function (e) {
            var p = tachPhan(e, ll.loai), chu = ll.nguoc ? p.chu.slice().reverse() : p.chu;
            p.nen.forEach(function (x) { chayTrenMot(h, x, moi, tucThi, lech); });
            chu.forEach(function (x, i) { chayTrenMot(h, x, moi, tucThi, lech + i * buocT); });
            p.cuoi.forEach(function (x) { chayTrenMot(h, x, moi, tucThi, lech + Math.max(0, chu.length - 1) * buocT); });
          });
        });
      });
    }
    function chayHieuUng(h, moi, tucThi, lech) {
      if (h.lanLuot) { chayLanLuot(h, moi, tucThi, lech); return; }
      // gom ppt_w + ppt_h thành một hiệu ứng phóng to
      var wh = {};
      h.hv.forEach(function (v) {
        if (v.loai === "anim" && (v.attr[0] === "ppt_w" || v.attr[0] === "ppt_h")) {
          khoaHv(v).forEach(function (k) { (wh[k] = wh[k] || {})[v.attr[0]] = v; });
        }
      });
      h.hv.forEach(function (v) {
        khoaHv(v).forEach(function (k) {
          var ds = D.reg[k] || [];
          ds.forEach(function (e) {
            if (v.loai === "anim" && (v.attr[0] === "ppt_w" || v.attr[0] === "ppt_h")) {
              if (v.attr[0] === "ppt_h" && wh[k].ppt_w) return; // đã gộp vào ppt_w
              chayCoGian(e, wh[k], h, moi, lech);
              return;
            }
            chayHanhVi(e, v, h, moi, tucThi, lech);
          });
        });
      });
    }
    function bienCua(e) {
      var b = e._hop || { x: 0, y: 0, w: 0, h: 0 };
      var p = e.closest && e.closest(".ppt-dong");
      if (!e._hop && p && p._hop) b = p._hop;
      return { ppt_x: (b.x + b.w / 2) / G.W, ppt_y: (b.y + b.h / 2) / G.H, ppt_w: b.w / G.W, ppt_h: b.h / G.H, ppt_r: 0, ppt_c: 0 };
    }
    function thoiGian(v, h, lech) {
      var lap = (v.lap === Infinity || h.lap === Infinity) ? Infinity : v.lap * h.lap;
      var o = { delay: lech + h.batDau + v.tre, duration: Math.max(1, v.dur), iterations: v.daoNguoc && lap !== Infinity ? lap * 2 : lap, fill: "forwards", easing: v.easing || h.easing || "linear" };
      if (v.daoNguoc) o.direction = "alternate";
      return o;
    }
    function them(e, kf, tg, moi, gop) {
      try {
        if (gop) tg.composite = gop;
        var a = e.animate(kf, tg);
        moi.push(a);
      } catch (er) { /* trình duyệt cũ */ }
    }
    function chayCoGian(e, cap2, h, moi, lech) {
      var vw = cap2.ppt_w, vh = cap2.ppt_h, chinh = vw || vh, bien = bienCua(e);
      var kw = vw ? khungAnim(vw, bien) : null, kh = vh ? khungAnim(vh, bien) : null;
      var ts = [];
      (kw || []).concat(kh || []).forEach(function (x) { if (ts.indexOf(x.t) < 0) ts.push(x.t); });
      ts.sort(function (a, b) { return a - b; });
      function noiSuy(ds, t, goc) {
        if (!ds) return goc;
        for (var i = 0; i < ds.length - 1; i++) if (t >= ds[i].t && t <= ds[i + 1].t) { var d = ds[i + 1].t - ds[i].t || 1; return ds[i].v + (ds[i + 1].v - ds[i].v) * (t - ds[i].t) / d; }
        return t <= ds[0].t ? ds[0].v : ds[ds.length - 1].v;
      }
      var kf = ts.map(function (t) {
        var sx = noiSuy(kw, t, bien.ppt_w) / (bien.ppt_w || 1e-4), sy = noiSuy(kh, t, bien.ppt_h) / (bien.ppt_h || 1e-4);
        return { offset: t, scale: Math.max(0, sx).toFixed(4) + " " + Math.max(0, sy).toFixed(4) };
      });
      if (kf.length < 2) return;
      kf[0].offset = 0; kf[kf.length - 1].offset = 1;
      them(e, kf, thoiGian(chinh, h, lech), moi);
    }
    function chayHanhVi(e, v, h, moi, tucThi, lech) {
      var tg = thoiGian(v, h, lech), bien = bienCua(e), a0 = v.attr[0] || "";
      if (v.loai === "set") {
        var gt = giaTriSet(v);
        if (a0 === "style.visibility") them(e, [{ visibility: gt }, { visibility: gt }], tg, moi);
        else if (a0 === "style.opacity") them(e, [{ opacity: gt }, { opacity: gt }], tg, moi);
        return;
      }
      if (v.loai === "animEffect") {
        them(e, locKhungLoc(at(v.el, "filter"), at(v.el, "transition") !== "out"), tg, moi);
        return;
      }
      if (v.loai === "anim") {
        var ds = khungAnim(v, bien);
        if (!ds.length) return;
        if (v.nay && ds.length === 2 && typeof ds[0].v === "number" && typeof ds[1].v === "number") {
          var v0 = ds[0].v, v1 = ds[1].v;
          ds = [];
          for (var q = 0; q <= 30; q++) ds.push({ t: q / 30, v: v0 + (v1 - v0) * nayRa(q / 30) });
          tg.easing = "linear";
        }
        var kf;
        if (a0 === "ppt_x") kf = ds.map(function (d) { return { offset: d.t, translate: f2((d.v - bien.ppt_x) * G.W) + "px 0px" }; });
        else if (a0 === "ppt_y") kf = ds.map(function (d) { return { offset: d.t, translate: "0px " + f2((d.v - bien.ppt_y) * G.H) + "px" }; });
        else if (a0 === "style.rotation" || a0 === "r") kf = ds.map(function (d) { return { offset: d.t, rotate: f2(d.v) + "deg" }; });
        else if (a0 === "style.opacity") kf = ds.map(function (d) { return { offset: d.t, opacity: kep(+d.v, 0, 1) }; });
        else if (a0 === "style.visibility") kf = ds.map(function (d) { return { offset: d.t, visibility: d.v === "hidden" ? "hidden" : "visible" }; });
        else return;
        kf[0].offset = 0; kf[kf.length - 1].offset = 1;
        if (at(v.el, "calcmode") === "discrete") tg.easing = "steps(" + Math.max(1, kf.length - 1) + ", end)";
        them(e, kf, tg, moi, /ppt_x|ppt_y|rotation|^r$/.test(a0) ? "add" : null);
        return;
      }
      if (v.loai === "animMotion") {
        var pts = duongChuyenDong(at(v.el, "path"));
        them(e, pts.map(function (q) { return { offset: q.t, translate: f2(q.x * G.W) + "px " + f2(q.y * G.H) + "px" }; }), tg, moi, "add");
        return;
      }
      if (v.loai === "animRot") {
        var by = so(at(v.el, "by"), 0) / 60000, tu = at(v.el, "from"), den = at(v.el, "to");
        var a = tu != null ? so(tu, 0) / 60000 : 0, b = den != null ? so(den, 0) / 60000 : a + by;
        them(e, [{ rotate: f2(a) + "deg" }, { rotate: f2(b) + "deg" }], tg, moi, "add");
        return;
      }
      if (v.loai === "animScale") {
        var byE = con(v.el, "by"), toE = con(v.el, "to"), fromE = con(v.el, "from");
        var f0 = fromE ? [so(at(fromE, "x"), 100000) / 100000, so(at(fromE, "y"), 100000) / 100000] : [1, 1];
        var f1 = toE ? [so(at(toE, "x"), 100000) / 100000, so(at(toE, "y"), 100000) / 100000] : byE ? [f0[0] * so(at(byE, "x"), 100000) / 100000, f0[1] * so(at(byE, "y"), 100000) / 100000] : f0;
        them(e, [{ scale: f0[0] + " " + f0[1] }, { scale: f1[0] + " " + f1[1] }], tg, moi);
        return;
      }
      if (v.loai === "cmd" && !tucThi) {
        var m = e._media || (e.querySelector && e.querySelector("video,audio"));
        if (!m) return;
        var lenh = at(v.el, "cmd") || "";
        hen.push(setTimeout(function () {
          try {
            if (/^playFrom/.test(lenh)) { m.currentTime = so((/\(([\d.]+)\)/.exec(lenh) || [0, 0])[1], 0); m.play(); }
            else if (lenh === "togglePause") { if (m.paused) m.play(); else m.pause(); }
            else if (lenh === "pause") m.pause();
            else if (lenh === "resume" || lenh === "play") m.play();
            else if (lenh === "stop") { m.pause(); m.currentTime = 0; }
          } catch (er) { /* trình duyệt chặn tự phát */ }
        }, tg.delay));
      }
    }
    function dangChay() {
      return dang.some(function (a) {
        try { return a.playState === "running" && a.effect.getComputedTiming().endTime !== Infinity; } catch (e) { return false; }
      });
    }
    function hoanTat() { dang.forEach(function (a) { try { if (a.playState === "running" && a.effect.getComputedTiming().endTime !== Infinity) a.finish(); } catch (e) { /* bỏ qua */ } }); }
    function chayTiep(tucThi) {
      // chạy nhóm hiện tại và các nhóm tự chạy liền sau
      var lech = 0;
      do {
        var n = tl.nhom[buoc++];
        chayNhom(n, tucThi, lech);
        lech += n.dai;
      } while (buoc < tl.nhom.length && tl.nhom[buoc].tuDong);
    }
    function batDau(tucThi) {
      if (tl.nhom.length && tl.nhom[0].tuDong) chayTiep(tucThi);
    }
    var dk = {
      get buoc() { return buoc; },
      get soBuoc() { return tl.nhom.length; },
      get trang() { return D.trang; },
      // Bấm tiếp: trả về false nếu đã hết hiệu ứng (để sang slide sau)
      tien: function () {
        if (dangChay()) { hoanTat(); return true; }
        if (buoc >= tl.nhom.length) return false;
        chayTiep(false);
        return true;
      },
      lui: function () {
        if (buoc <= 0 || (buoc === 1 && tl.nhom[0].tuDong)) return false;
        dk.denBuoc(buoc - 1);
        return true;
      },
      denBuoc: function (n) {
        dung();
        if (n > 0 || (tl.nhom[0] && tl.nhom[0].tuDong)) {
          if (tl.nhom.length && tl.nhom[0].tuDong) chayTiep(true);
          while (buoc < Math.min(n, tl.nhom.length)) chayTiep(true);
        }
        vuaChu(D.trang);
      },
      hetBuoc: function () { dk.denBuoc(tl.nhom.length); },
      huy: function () { dung(); oChua.textContent = ""; },
      coGian: function () { if (D) coGian(); },
      vuaChu: function () { if (D) vuaChu(D.trang); },
      // các câu tiếng Anh đang hiện trên slide (để máy đọc)
      chuEn: function () {
        var r = [];
        D.trang.querySelectorAll(".ppt-dv.co-dich").forEach(function (p) {
          if (dangAn(p)) return;
          r.push(p._en);
        });
        return r;
      }
    };
    dung();
    if (tuyChon.hetBuoc) dk.hetBuoc();
    else { batDau(false); requestAnimationFrame(function () { vuaChu(D.trang); }); }
    return dk;
  }
  function dangAn(e) {
    for (var x = e; x && !(x.classList && x.classList.contains("ppt-trang")); x = x.parentElement) {
      var cs = getComputedStyle(x);
      if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity < 0.05) return true;
    }
    return false;
  }

  /* ================= Song ngữ trên slide ================= */
  function themDich(trang, tuDien) {
    trang.querySelectorAll(".ppt-dv").forEach(function (p) {
      var en = p._vi && tuDien[p._vi];
      if (!en || en === p._vi) return;
      var o = document.createElement("span");
      o.className = "dich-en";
      o.lang = "en";
      var t = document.createElement("span");
      t.className = "dich-noi";
      String(en).split("\n").forEach(function (dong, i) {
        if (i) t.appendChild(document.createElement("br"));
        t.appendChild(document.createTextNode(dong));
      });
      var m = p._mau;
      if (m) ["fontSize", "fontWeight", "fontStyle", "color", "fontFamily", "letterSpacing", "textShadow", "webkitTextStroke", "textDecoration"].forEach(function (k) { if (m.style[k]) t.style[k] = m.style[k]; });
      // Chữ to (body.chu-to): tiếng Anh tối thiểu 28 pt, tiêu đề (cỡ gốc từ 28 pt) tối thiểu 31 pt.
      // Khung 1280 px = 960 pt, nên 1 pt = 4/3 px; cỡ thật = cỡ em × cỡ khung chữ (10 px × tỉ lệ autofit).
      if (document.body.classList.contains("chu-to")) {
        var kh = p.closest(".ppt-chu-trong"), heSo = kh && kh._co ? kh._co / 10 : 1;
        var goc = (parseFloat(t.style.fontSize) || 1.8 * 4 / 3) * 10 * heSo, pt = goc * 3 / 4;
        var muon = Math.max(pt, pt >= 28 ? 31 : 28);
        // Chỉ phóng chữ trong khung chữ (bảng của PowerPoint giữ cỡ gốc để không vỡ cột); vuaChu() lùi dần về cỡ gốc nếu khung chật.
        if (muon > pt && p.closest(".ppt-chu")) {
          t._gocEm = goc / 10 / heSo; t._mucEm = muon * 4 / 3 / 10 / heSo;
          // Ô trong bảng: giữ cỡ gốc ở đây, vuaBang() thử phóng sau khi đo bảng.
          if (!p.closest(".trong-o")) t.style.fontSize = t._mucEm + "em";
        }
      }
      o.appendChild(t);
      // Tiếng Anh là chủ đạo: đặt bản tiếng Anh lên trước, tiếng Việt của slide xuống dưới để giải nghĩa.
      var g = p.querySelector(":scope > .goc");
      p.insertBefore(o, g || null);
      p.classList.add("co-dich");
      p._en = String(en).replace(/\n/g, " ");
      var ch = p.closest(".ppt-chu");
      if (ch) ch.classList.add("co-dich");
    });
  }
  // Thu nhỏ chữ khi bản tiếng Anh dài hơn khung (so với bản tiếng Việt gốc).
  function vuaChu(trang) {
    if (!trang || !trang.isConnected) return;
    var chuTo = document.body.classList.contains("chu-to");
    var ds = Array.prototype.slice.call(trang.querySelectorAll(".ppt-chu.co-dich")).filter(function (o) { return !chuTo || !o.classList.contains("trong-o"); });
    if (chuTo) vuaBang(trang);
    if (!ds.length) return;
    ds.forEach(function (o) { var t = o.firstChild; t.style.fontSize = t._co + "px"; o.classList.remove("vi-nho", "tran", "nho", "noi-rong"); traKhung(o); });
    trang.classList.add("do-vi");
    var goc = ds.map(function (o) { var t = o.firstChild; return { h: t.scrollHeight, w: t.scrollWidth }; });
    trang.classList.remove("do-vi");
    ds.forEach(function (o, i) {
      var t = o.firstChild, cs = getComputedStyle(o);
      var caoKhung = o.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var rongKhung = o.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var choH = Math.max(caoKhung, goc[i].h) + 1, choW = Math.max(rongKhung, goc[i].w) + 1;
      var tl = 1;
      if (chuTo) {
        // Chữ to: phóng tiếng Anh tới cỡ đích (28/31 pt) nếu khung đủ chỗ; chật thì thu nhỏ tiếng Việt rồi lùi dần
        // cỡ tiếng Anh về cỡ gốc của PowerPoint (không bao giờ vỡ khung). Chưa tới 26 pt thì đánh dấu .nho để báo cáo.
        var vua = function () {
          var cH = Math.max(o.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom), goc[i].h) + 1;
          var cW = Math.max(o.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight), goc[i].w) + 1;
          if (t.scrollHeight > cH || t.scrollWidth > cW) return false;
          // Khung chữ đặt lấn ra ngoài mép slide (toạ độ âm trong PowerPoint, ví dụ nhãn tiêu đề hình viên thuốc):
          // chữ tiếng Anh phóng to không được tràn qua mép slide, kẻo mất chữ đầu ("xample 2…").
          // Chỉ đo phần chữ thật (từng nút chữ), không đo hộp khối bao quanh vì hộp có thể rộng ra ngoài slide.
          var rs = trang.getBoundingClientRect(), trai = Infinity, phai = -Infinity, vung = document.createRange();
          var di = document.createTreeWalker(t, NodeFilter.SHOW_TEXT), nut;
          while ((nut = di.nextNode())) {
            if (!/\S/.test(nut.data) || !nut.parentNode.offsetParent) continue;
            vung.selectNodeContents(nut);
            var rc = vung.getBoundingClientRect();
            if (rc.width) { trai = Math.min(trai, rc.left); phai = Math.max(phai, rc.right); }
          }
          return trai === Infinity || !rs.width || (trai >= rs.left - 2 && phai <= rs.right + 2);
        };
        var noi = Array.prototype.slice.call(o.querySelectorAll(".dich-noi")).filter(function (x) { return x._mucEm; });
        var dat = function (k) { noi.forEach(function (x) { x.style.fontSize = (x._gocEm + (x._mucEm - x._gocEm) * k) + "em"; }); };
        var buocK = [1, 0.8, 0.6, 0.4, 0.2, 0], ok = false;
        dat(1);
        if (vua()) ok = true;
        // Khung chật: nới khung chữ trong suốt sang khoảng trống bên dưới (và bên phải) mà không đè hình khác,
        // rồi thu khung về nhỏ nhất vẫn vừa, để tiếng Anh giữ được cỡ đích 28/31 pt.
        var thuNoi = function () { if (o._noiDuoc && noiKhung(o, trang, vua)) { o.classList.add("noi-rong"); return true; } return false; };
        if (!ok && !thuNoi()) {
          o.classList.add("vi-nho");
          for (var j = 0; j < buocK.length; j++) { dat(buocK[j]); if (vua() || thuNoi()) { ok = true; break; } }
        }
        else ok = true;
        for (var l2 = 0; l2 < 8 && !ok; l2++) {
          tl *= Math.max(0.6, Math.min(0.95, Math.sqrt(choH / t.scrollHeight)));
          t.style.fontSize = (t._co * tl) + "px";
          ok = vua();
        }
        if (!ok) o.classList.add("tran");
        var nhoNhat = Infinity;
        o.querySelectorAll(".dich-noi").forEach(function (x) { if (x.offsetParent) nhoNhat = Math.min(nhoNhat, parseFloat(getComputedStyle(x).fontSize)); });
        if (nhoNhat < 26 * 4 / 3 - 0.5) { o.classList.add("nho"); o._lyDoNho = (o._noiDuoc ? "" : "khong-noi ") + (o._lyDo || "") + " pt" + Math.round(nhoNhat * 0.75); }
        return;
      }
      for (var lan = 0; lan < 8; lan++) {
        if (t.scrollHeight <= choH && t.scrollWidth <= choW) break;
        tl *= Math.max(0.6, Math.min(0.95, Math.sqrt(choH / t.scrollHeight)));
        t.style.fontSize = (t._co * tl) + "px";
        if (tl < 0.4) break;
      }
    });
  }
  // Chữ to trong bảng PowerPoint: phóng tiếng Anh trong mọi ô tới cỡ lớn nhất mà không ô nào phải ngắt giữa từ
  // và bảng không lấn xuống hình bên dưới; không được thì giữ cỡ gốc.
  function vuaBang(trang) {
    Array.prototype.forEach.call(trang.querySelectorAll(".ppt-bang"), function (tbl) {
      var o = Array.prototype.slice.call(tbl.querySelectorAll(".ppt-chu.trong-o.co-dich"));
      var noi = Array.prototype.slice.call(tbl.querySelectorAll(".dich-noi")).filter(function (x) { return x._mucEm; });
      o.forEach(function (c) { c.classList.remove("vi-nho", "nho"); });
      if (!noi.length) return;
      var dat = function (k) { noi.forEach(function (x) { x.style.fontSize = (x._gocEm + (x._mucEm - x._gocEm) * k) + "em"; }); };
      dat(0);
      var cao0 = tbl.offsetHeight, choCao = cao0, d = tbl.closest(".ppt-dong");
      if (!cao0) return; // bảng chưa được dàn trang (slide đang ẩn): giữ cỡ gốc, lần đo sau sẽ phóng
      if (d && d._hop && d.parentElement === trang) {
        var b0 = d._hop, day = trang.offsetHeight - 6, duoi = b0.y + Math.max(b0.h, cao0);
        Array.prototype.forEach.call(trang.children, function (e) {
          if (e === d || !e._hop || !e.classList.contains("ppt-dong")) return;
          var b = e._hopNay || e._hop;
          if (b.w < 2 || b.h < 2) return;
          var chua = b.x <= b0.x + 1 && b.y <= b0.y + 1 && b.x + b.w >= b0.x + b0.w - 1 && b.y + b.h >= duoi - 1;
          if (!chua && b.x < b0.x + b0.w && b0.x < b.x + b.w && b.y >= duoi - 1) day = Math.min(day, b.y - 6);
        });
        choCao = Math.max(cao0, day - b0.y);
      }
      var vua = function () {
        tbl.classList.add("do-tu");
        var ok = tbl.offsetHeight <= choCao + 1 && o.every(function (c) {
          if (c.scrollWidth > c.clientWidth + 1) return false;
          // không từ nào được dài hơn bề ngang ô
          return Array.prototype.every.call(c.querySelectorAll(".dich-noi, .goc"), function (x) { return x.getBoundingClientRect().width <= c.getBoundingClientRect().width + 1; });
        });
        tbl.classList.remove("do-tu");
        return ok;
      };
      var buoc = [1, 0.8, 0.6, 0.4, 0.2], xong = false;
      [false, true].some(function (viNho) {
        o.forEach(function (c) { c.classList.toggle("vi-nho", viNho); });
        for (var j = 0; j < buoc.length; j++) { dat(buoc[j]); if (vua()) { xong = true; return true; } }
        return false;
      });
      // Không cỡ nào vừa: giữ cỡ gốc tiếng Anh, thu nhỏ tiếng Việt để bảng bớt dài.
      if (!xong) { o.forEach(function (c) { c.classList.add("vi-nho"); }); dat(0); }
      o.forEach(function (c) {
        var nhoNhat = Infinity;
        c.querySelectorAll(".dich-noi").forEach(function (x) { if (x.offsetParent) nhoNhat = Math.min(nhoNhat, parseFloat(getComputedStyle(x).fontSize)); });
        if (nhoNhat < 26 * 4 / 3 - 0.5) { c.classList.add("nho"); c._lyDoNho = "bang pt" + Math.round(nhoNhat * 0.75); }
      });
    });
  }
  function traKhung(o) {
    var d = o._dongNoi;
    if (!d || !d._gocKhung) return;
    var g = d._gocKhung;
    d.style.left = g.x + "px"; d.style.top = g.y + "px"; d.style.width = g.w + "px"; d.style.height = g.h + "px";
    if (d._hopNay && d._veLai) d._veLai(g.w, g.h);
    d._hopNay = null;
  }
  function hopNay(e) { return e._hopNay || e._hop; }
  // Nới khung (phần tử .ppt-dong chứa o) trong slide; trả về true nếu tìm được cỡ khung để chữ vừa ở cỡ đích.
  function noiKhung(o, trang, vua) {
    var d = o.closest(".ppt-dong");
    if (!d || !d._hop || d.parentElement !== trang) { o._lyDo = "ngoai-trang"; return false; }
    var h0 = d._hop, x = h0.x, y = h0.y, w = h0.w, h = h0.h, LE = 6;
    if (Math.abs(parseFloat(d.style.left) - x) > 0.5 || Math.abs(parseFloat(d.style.top) - y) > 0.5) return false;
    var giao = function (a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; };
    var chua = function (a, b) { return a.x <= b.x + 1 && a.y <= b.y + 1 && a.x + a.w >= b.x + b.w - 1 && a.y + a.h >= b.y + b.h - 1; };
    var goc = { x: x, y: y, w: w, h: h };
    var vat = Array.prototype.filter.call(trang.children, function (e) {
      if (e === d || !e._hop || !e.classList.contains("ppt-dong")) return false;
      var b = hopNay(e);
      if (b.w < 2 || b.h < 2) return false;
      return !chua(b, goc) && !giao(b, goc);  // bỏ nền phủ cả khung và hình vốn đã chồng lên khung
    }).map(hopNay);
    var day = trang.offsetHeight - LE, phai = trang.offsetWidth - LE;
    vat.forEach(function (b) { if (b.x < x + w && x < b.x + b.w && b.y >= y + h - 1) day = Math.min(day, b.y - LE); });
    if (day < y + h) day = y + h;
    vat.forEach(function (b) { if (b.y < day && y < b.y + b.h && b.x >= x + w - 1) phai = Math.min(phai, b.x - LE); });
    if (phai < x + w) phai = x + w;
    // Không nới quá gấp đôi chiều cao và quá 40% chiều rộng gốc, để giữ bố cục của thầy.
    day = Math.min(day, y + Math.max(h * 2, h + 120));
    phai = Math.min(phai, x + w * 1.4);
    o._lyDo = "x" + Math.round(x) + " y" + Math.round(y) + " w" + Math.round(w) + " h" + Math.round(h) + " day" + Math.round(day) + " phai" + Math.round(phai);
    if (day - (y + h) < 4 && phai - (x + w) < 4) return false;
    d._gocKhung = { x: x, y: y, w: w, h: h };
    o._dongNoi = d;
    var dat = function (W, H) { d.style.width = W + "px"; d.style.height = H + "px"; d._coVe = [W, H]; };
    dat(phai - x, day - y);
    if (!vua()) { traKhung(o); return false; }
    // thu chiều cao rồi chiều rộng về nhỏ nhất vẫn vừa
    var lo = h, hi = day - y;
    for (var k = 0; k < 7; k++) { var m = (lo + hi) / 2; dat(phai - x, m); if (vua()) hi = m; else lo = m; }
    var Hm = Math.ceil(hi) + 1;
    lo = w; hi = phai - x;
    for (var k2 = 0; k2 < 7; k2++) { var m2 = (lo + hi) / 2; dat(m2, Hm); if (vua()) hi = m2; else lo = m2; }
    dat(Math.ceil(hi) + 1, Hm);
    if (!vua()) dat(phai - x, Hm);
    if (!vua()) dat(phai - x, day - y);
    d._hopNay = { x: x, y: y, w: parseFloat(d.style.width), h: parseFloat(d.style.height) };
    if (d._veLai) d._veLai(d._hopNay.w, d._hopNay.h);
    return true;
  }
  // Danh sách chữ của mọi slide (để soạn bản dịch)
  function chuCacSlide() {
    return G.slides.map(function (S, i) {
      var d = dungTrang(i, {}), r = [];
      d.trang.querySelectorAll(".ppt-dv").forEach(function (p) { if (p._vi && r.indexOf(p._vi) < 0) r.push(p._vi); });
      return r;
    });
  }

  window.PPTX = { nap: nap, trinhChieu: trinhChieu, chuCacSlide: chuCacSlide, chuanChu: chuanChu, get goi() { return G; }, slideCuaDuong: function (p) { for (var i = 0; i < G.slides.length; i++) if (G.slides[i].path === p) return i; return -1; } };
})();
