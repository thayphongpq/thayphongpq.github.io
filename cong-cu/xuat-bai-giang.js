// In dữ liệu bài giảng ra JSON: node cong-cu/xuat-bai-giang.js bai-giang/vl10-bai05.js
const fs = require("fs"), vm = require("vm");
const c = { window: {} };
vm.runInNewContext(fs.readFileSync(process.argv[2], "utf8"), c);
process.stdout.write(JSON.stringify(c.window.BAI_GIANG));
