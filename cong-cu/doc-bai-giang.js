// In bài giảng ra chữ gọn để rà soát: node cong-cu/doc-bai-giang.js bai-giang/vl10-bai05.js [số slide]
const fs = require("fs"), vm = require("vm");
const c = { window: {} }; vm.runInNewContext(fs.readFileSync(process.argv[2], "utf8"), c);
const B = c.window.BAI_GIANG, chi = process.argv[3] ? Number(process.argv[3]) : 0;
const h = t => t == null ? "" : typeof t === "string" ? t : (t.en === t.vi ? t.en : t.en + "  ‖  " + t.vi);
function k(x, ind) {
  const o = [];
  if (x.p) o.push(ind + "P: " + h(x.p));
  if (x.ds) x.ds.forEach((t, i) => o.push(ind + (x.so ? (i + 1) + ". " : "• ") + h(t)));
  if (x.ghiNho) x.ghiNho.forEach(t => o.push(ind + "NHỚ: " + h(t)));
  if (x.bang) { o.push(ind + "BẢNG: " + x.bang.dau.map(h).join(" | ")); x.bang.hang.forEach(r => o.push(ind + "  " + r.map(h).join(" | "))); }
  if (x.hinh) o.push(ind + "HÌNH " + x.hinh + " alt=" + (x.alt || "") + (x.chu ? " chú=" + h(x.chu) : ""));
  if (x.hoi) { o.push(ind + "HỎI: " + h(x.hoi.cau)); x.hoi.chon.forEach((t, i) => o.push(ind + "  " + (i === x.hoi.dung ? "✔" : " ") + " " + h(t))); if (x.hoi.giai) o.push(ind + "  GIẢI: " + h(x.hoi.giai)); }
  if (x.troChoi) { const t = x.troChoi; o.push(ind + "TRÒ CHƠI " + t.loai + (t.tuKhoa ? " " + t.tuKhoa : "")); (t.hang || []).forEach(r => o.push(ind + "  " + r.dap + " vt" + r.vt + ": " + h(r.goiY))); (t.o || []).forEach(r => o.push(ind + "  " + (r.qua ? "QUÀ " + h(r.qua) : h(r.cau) + " → " + h(r.dap)))); (t.cap || []).forEach(r => o.push(ind + "  " + r.join(" = "))); (t.cau || []).forEach(r => o.push(ind + "  [" + r.dung + "] " + h(r) + (r.giai ? " / " + h(r.giai) : ""))); }
  if (x.thiNghiem) { const t = x.thiNghiem; o.push(ind + "THÍ NGHIỆM " + (t.yt ? "yt=" + t.yt + " " + (t.bd || 0) + "-" + (t.kt || "") : t.url) + " " + h(t.ten)); (t.ds || []).forEach(s => o.push(ind + "  - " + h(s))); }
  if (x.cot) x.cot.forEach((cot, i) => { o.push(ind + "[cột " + (i + 1) + "]"); cot.forEach(y => o.push(...k(y, ind + "  "))); });
  return o;
}
console.log("# " + B.ma + " " + h(B.tieuDe) + " · " + B.slides.length + " slide" + (B.khbd ? " · có khbd" : ""));
B.slides.forEach((s, i) => {
  if (chi && i + 1 !== chi) return;
  console.log("\n== " + (i + 1) + (s.them ? " (thêm)" : "") + " · " + h(s.hd) + " · " + h(s.tieu) + (s.phut ? " · " + s.phut + "'" : ""));
  (s.khoi || []).forEach(x => k(x, "  ").forEach(l => console.log(l)));
  (s.giang || []).forEach(g => console.log("  GV: " + g[0] + "  ‖  " + g[1]));
  (s.hoiGV || []).forEach(g => console.log("  Q: " + g[0] + "  ‖  " + g[1] + "  →  " + (g[2] || "")));
  (s.lenh || []).forEach(g => console.log("  CMD: " + g[0] + "  ‖  " + g[1]));
  if (s.tu) console.log("  TỪ: " + s.tu.map(t => t.join(" ")).join("; "));
  if (s.meo) console.log("  MẸO: " + s.meo);
});
