// Kiểm tra một tệp bài giảng: node kiem-tra.js <duong-dan/vl10-bai05.js> [...]
const fs = require("fs"), path = require("path"), vm = require("vm");
let loiTong = 0;
for (const f of process.argv.slice(2)) {
  const loi = [], canh = [];
  const src = fs.readFileSync(f, "utf8");
  const ctx = { window: {} };
  try { vm.runInNewContext(src, ctx, { filename: f }); } catch (e) { console.log(f, "LỖI CÚ PHÁP:", e.message); loiTong++; continue; }
  const BG = ctx.window.BAI_GIANG;
  const ma = path.basename(f, ".js");
  if (!BG) { console.log(f, "không có window.BAI_GIANG"); loiTong++; continue; }
  if (BG.ma !== ma) loi.push("ma khác tên tệp: " + BG.ma);
  const cap = (t, noi, batBuoc) => {
    if (t == null) { if (batBuoc) loi.push(noi + ": thiếu"); return; }
    if (typeof t === "string") { if (!t.trim()) loi.push(noi + ": chuỗi rỗng"); return; }
    if (typeof t !== "object" || typeof t.vi !== "string" || typeof t.en !== "string" || !t.vi.trim() || !t.en.trim()) loi.push(noi + ": cần {vi,en} đủ hai thứ tiếng");
    else {
      for (const k of ["vi","en"]) { const s=t[k]; if ((s.match(/`/g)||[]).length%2) canh.push(noi+"."+k+": dấu ` lẻ"); if ((s.match(/\*\*/g)||[]).length%2) canh.push(noi+"."+k+": dấu ** lẻ"); }
    }
  };
  cap(BG.tieuDe, "tieuDe", true);
  if (!Array.isArray(BG.slides) || BG.slides.length < 8) loi.push("slides quá ít");
  const dir = path.dirname(f);
  const khoiHopLe = ["p","ds","so","bang","ma","kq","hinh","alt","w","h","chu","py","vao","de","ghiNho","hoi","troChoi","cot","thiNghiem"];
  function ktKhoi(k, noi) {
    if (!k || typeof k !== "object") { loi.push(noi + ": khối rỗng"); return; }
    Object.keys(k).forEach(x => { if (!khoiHopLe.includes(x)) loi.push(noi + ": khoá lạ '" + x + "'"); });
    if (k.p) cap(k.p, noi + ".p", true);
    if (k.ds) { if (!Array.isArray(k.ds)) loi.push(noi+".ds không phải mảng"); else k.ds.forEach((t, i) => cap(t, noi + ".ds[" + i + "]", true)); }
    if (k.ghiNho) k.ghiNho.forEach((t, i) => cap(t, noi + ".ghiNho[" + i + "]", true));
    if (k.bang) { if (!k.bang.dau || !k.bang.hang) loi.push(noi + ".bang thiếu dau/hang"); else { k.bang.dau.forEach((t,i)=>{ if (t!=="" && !(t && t.vi==="" && t.en==="")) cap(t,noi+".bang.dau["+i+"]",true); }); k.bang.hang.forEach((h,r)=>{ if (h.length!==k.bang.dau.length) loi.push(noi+".bang hàng "+r+" lệch số cột"); h.forEach((t,i)=>cap(t,noi+".bang["+r+"]["+i+"]",true)); }); } }
    if (k.hinh) {
      if (/^https?:/.test(k.hinh)) loi.push(noi + ": hình ngoài trang (CSP chặn)");
      else if (!fs.existsSync(path.join(dir, k.hinh))) loi.push(noi + ": không có tệp hình " + k.hinh);
      if (!k.alt) canh.push(noi + ": hình thiếu alt");
      if (k.chu) cap(k.chu, noi + ".chu", true);
    }
    if (k.hoi) {
      const h = k.hoi; cap(h.cau, noi + ".hoi.cau", true);
      if (!Array.isArray(h.chon) || h.chon.length < 2) loi.push(noi + ".hoi.chon cần ≥2");
      else { h.chon.forEach((t,i)=>cap(t,noi+".hoi.chon["+i+"]",true)); if (!(Number.isInteger(h.dung) && h.dung>=0 && h.dung<h.chon.length)) loi.push(noi+".hoi.dung sai chỉ số"); }
      if (h.giai) cap(h.giai, noi + ".hoi.giai", true);
    }
    if (k.troChoi) {
      const t = k.troChoi;
      if (t.loai === "oChu") {
        if (!/^[A-Z]+$/.test(t.tuKhoa||"")) loi.push(noi+".oChu tuKhoa phải là chữ IN HOA không dấu, không cách");
        (t.hang||[]).forEach((h,i)=>{ if (!/^[A-Z]+$/.test(h.dap||"")) loi.push(noi+".oChu hàng "+i+" dap phải IN HOA không dấu"); cap(h.goiY,noi+".oChu.goiY["+i+"]",true);
          if (t.tuKhoa && h.dap && h.dap[h.vt] !== t.tuKhoa[i]) loi.push(noi+".oChu hàng "+i+": chữ thứ vt="+h.vt+" của "+h.dap+" là '"+h.dap[h.vt]+"', cần '"+t.tuKhoa[i]+"'"); });
        if (t.tuKhoa && (t.hang||[]).length !== t.tuKhoa.length) loi.push(noi+".oChu số hàng ≠ số chữ của từ khoá");
        cap(t.loiKet, noi+".oChu.loiKet", false);
      } else if (t.loai === "hopQua") {
        (t.o||[]).forEach((o,i)=>{ if (o.qua) cap(o.qua,noi+".hopQua["+i+"].qua",true); else { cap(o.cau,noi+".hopQua["+i+"].cau",true); cap(o.dap,noi+".hopQua["+i+"].dap",true); if (o.chon && !(o.dung>=0 && o.dung<o.chon.length)) loi.push(noi+".hopQua["+i+"].dung sai"); } });
      } else if (t.loai === "ghepThe") {
        (t.cap||[]).forEach((c,i)=>{ if (!Array.isArray(c)||c.length!==2) loi.push(noi+".ghepThe["+i+"] cần [en,vi]"); });
      } else if (t.loai === "dungSai") {
        (t.cau||[]).forEach((c,i)=>{ if (typeof c.vi!=="string"||typeof c.en!=="string"||typeof c.dung!=="boolean") loi.push(noi+".dungSai["+i+"] cần vi,en,dung(boolean)"); if (c.giai) cap(c.giai,noi+".dungSai["+i+"].giai",true); });
      } else loi.push(noi + ".troChoi loai lạ: " + t.loai);
    }
    if (k.cot) k.cot.forEach((ds, i) => ds.forEach((x, j) => ktKhoi(x, noi + ".cot[" + i + "][" + j + "]")));
    if (k.thiNghiem) {
      const t = k.thiNghiem, nn = noi + ".thiNghiem";
      Object.keys(t).forEach(x => { if (!["ten","url","yt","bd","kt","ds","nguon","dai","ghi","kiem"].includes(x)) loi.push(nn + ": khoá lạ '" + x + "'"); });
      cap(t.ten, nn + ".ten", true);
      if (t.yt) { if (!/^[A-Za-z0-9_-]{11}$/.test(t.yt)) loi.push(nn + ".yt phải là mã video YouTube 11 kí tự"); }
      else if (!/^https:\/\/(phet\.colorado\.edu|ophysics\.com|www\.geogebra\.org|www\.walter-fendt\.de)\//.test(t.url || "")) loi.push(nn + ".url phải là https của phet.colorado.edu / ophysics.com / www.geogebra.org / www.walter-fendt.de");
      if (!t.nguon) loi.push(nn + ": thiếu nguon (tên nguồn)");
      if (!t.kiem) loi.push(nn + ": thiếu kiem (ngày + cách đã kiểm tra liên kết)");
      (t.ds || []).forEach((x, i) => cap(x, nn + ".ds[" + i + "]", true));
      if (t.ghi) cap(t.ghi, nn + ".ghi", true);
      soTN++;
    }
  }
  let soTN = 0;
  const slideHopLe = ["bia","them","phut","hd","tieu","khoi","giang","hoiGV","lenh","tu","meo","ppt"];
  (BG.slides || []).forEach((s, i) => {
    const n = "slide " + (i + 1);
    Object.keys(s).forEach(x => { if (!slideHopLe.includes(x)) loi.push(n + ": khoá lạ '" + x + "'"); });
    cap(s.tieu, n + ".tieu", !s.bia); cap(s.hd, n + ".hd", false);
    (s.khoi || []).forEach((k, j) => ktKhoi(k, n + ".khoi[" + j + "]"));
    (s.giang || []).forEach((c, j) => { if (!Array.isArray(c) || c.length !== 2 || !c[0] || !c[1]) loi.push(n + ".giang[" + j + "] cần [en, vi]"); });
    (s.hoiGV || []).forEach((c, j) => { if (!Array.isArray(c) || c.length < 2 || c.length > 3) loi.push(n + ".hoiGV[" + j + "] cần [en, vi, gợi ý]"); });
    (s.lenh || []).forEach((c, j) => { if (!Array.isArray(c) || c.length !== 2) loi.push(n + ".lenh[" + j + "] cần [en, vi]"); });
    (s.tu || []).forEach((c, j) => { if (!Array.isArray(c) || c.length !== 3) loi.push(n + ".tu[" + j + "] cần [từ, IPA, nghĩa]"); });
    if (!s.bia && !(s.giang && s.giang.length)) canh.push(n + ": không có lời giảng");
    if (s.ppt) loi.push(n + ": không dùng ppt (không có tệp PowerPoint giải nén)");
  });
  // Kế hoạch bài dạy (BG.khbd) – dùng cho ke-hoach.html và tệp Word
  if (BG.khbd) {
    const K = BG.khbd, ns = (BG.slides || []).length;
    ["gv","hs"].forEach(x => { if (!K.thietBi || !Array.isArray(K.thietBi[x]) || !K.thietBi[x].length) loi.push("khbd.thietBi." + x + " cần danh sách"); else K.thietBi[x].forEach((t,i)=>cap(t,"khbd.thietBi."+x+"["+i+"]",true)); });
    if (!Array.isArray(K.hoatDong) || K.hoatDong.length < 4) loi.push("khbd.hoatDong cần ≥ 4 hoạt động");
    let truoc = 0;
    (K.hoatDong || []).forEach((h, i) => {
      const nn = "khbd.hoatDong[" + i + "]";
      ["ten","mucTieu","noiDung","sanPham"].forEach(x => cap(h[x], nn + "." + x, true));
      if (!Array.isArray(h.slide) || h.slide.length !== 2 || !(h.slide[0] >= 1 && h.slide[1] >= h.slide[0] && h.slide[1] <= ns)) loi.push(nn + ".slide cần [từ, đến] trong 1.." + ns);
      else { if (h.slide[0] !== truoc + 1 && i > 0) canh.push(nn + ": slide không nối tiếp hoạt động trước (" + truoc + " → " + h.slide[0] + ")"); truoc = h.slide[1]; }
      if (!h.toChuc || ["chuyenGiao","thucHien","baoCao","ketLuan"].some(x => typeof h.toChuc[x] !== "string" || !h.toChuc[x].trim())) loi.push(nn + ".toChuc cần đủ chuyenGiao, thucHien, baoCao, ketLuan");
      if (h.tiet != null && !Number.isInteger(h.tiet)) loi.push(nn + ".tiet phải là số nguyên");
    });
  } else canh.push("chưa có khbd (kế hoạch bài dạy)");
  if (!soTN) canh.push("chưa có khối thiNghiem (mô phỏng / video)");
  // tiếng Việt lọt vào phần en?
  const vnRe = /[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
  JSON.stringify(BG, (k, v) => { if (k === "en" && typeof v === "string" && vnRe.test(v)) canh.push("chữ Việt trong en: " + v.slice(0, 60)); return v; });
  (BG.slides||[]).forEach((s,i)=>(s.giang||[]).forEach(c=>{ if (c[0] && vnRe.test(c[0])) canh.push("slide "+(i+1)+": chữ Việt trong câu giảng tiếng Anh: "+c[0].slice(0,50)); }));
  // html đi kèm
  const html = path.join(dir, ma + ".html");
  if (!fs.existsSync(html)) loi.push("thiếu " + ma + ".html");
  else { const h = fs.readFileSync(html, "utf8"); if (!h.includes('src="' + ma + '.js')) loi.push("html không nạp " + ma + ".js"); }
  console.log((loi.length ? "✘ " : "✔ ") + ma + " · " + (BG.slides||[]).length + " slide · " + loi.length + " lỗi · " + canh.length + " cảnh báo");
  loi.slice(0, 40).forEach(x => console.log("   LỖI  " + x));
  canh.slice(0, 15).forEach(x => console.log("   chú ý " + x));
  loiTong += loi.length;
}
process.exit(loiTong ? 1 : 0);
