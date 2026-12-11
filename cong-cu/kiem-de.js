// Đọc đề bằng chính trac-nghiem.js trong node vm, in số câu, lỗi, và kiểm tra thêm.
const fs = require('fs'), vm = require('vm');
const goc = process.argv[2];
const ctx = vm.createContext({ window: {}, console, localStorage: { getItem() { return null; }, setItem() {} }, document: { addEventListener() {} } });
vm.runInContext(fs.readFileSync(goc + '/trac-nghiem.js', 'utf8'), ctx);
const TN = ctx.window.TracNghiem;
let tongLoi = 0;
for (const f of process.argv.slice(3)) {
  const txt = fs.readFileSync(f, 'utf8');
  const de = TN.phanTich(txt);
  const loi = [...de.loi];
  const dem = {};
  de.phan.forEach((p, ip) => p.cau.forEach(c => {
    dem[c.loai] = (dem[c.loai] || 0) + 1;
    if (!c.loiGiai) loi.push(`P${ip + 1} Câu ${c.so}: thiếu lời giải`);
    if (c.loai === 'mc' && c.luaChon.length !== 4) loi.push(`P${ip + 1} Câu ${c.so}: ${c.luaChon.length} phương án`);
    if (c.loai === 'mc' && c.luaChon.map(o => o.nhan).join('') !== 'ABCD') loi.push(`P${ip + 1} Câu ${c.so}: nhãn ${c.luaChon.map(o => o.nhan).join('')}`);
    if (c.loai === 'ds') {
      if (c.y.map(y => y.nhan).join('') !== 'abcd') loi.push(`P${ip + 1} Câu ${c.so}: ý ${c.y.map(y => y.nhan).join('')}`);
      const d = c.y.filter(y => y.dung).length;
      if (d === 0 || d === 4) loi.push(`P${ip + 1} Câu ${c.so}: cả 4 ý cùng Đ/S`);
    }
    if (/undefined/.test(c.deBai + c.loiGiai)) loi.push(`Câu ${c.so}: có chữ undefined`);
    // thử định dạng để chắc không lỗi
    TN.dinhDang(c.deBai); TN.dinhDang(c.loiGiai);
  }));
  // phân bố đáp án đúng
  const pb = {};
  de.phan.forEach(p => p.cau.forEach(c => { if (c.loai === 'mc') { const n = c.luaChon.find(o => o.dung); if (n) pb[n.nhan] = (pb[n.nhan] || 0) + 1; } }));
  if (/�/.test(txt)) loi.push('có kí tự lỗi mã hoá');
  console.log(f.split('/').pop(), 'thời gian', de.thoiGian, 'tổng', de.tongCau, JSON.stringify(dem), 'đáp án', JSON.stringify(pb), loi.length ? 'LỖI: ' + loi.join(' | ') : 'OK');
  tongLoi += loi.length;
}
process.exit(tongLoi ? 1 : 0);
