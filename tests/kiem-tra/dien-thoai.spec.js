// Khổ điện thoại: trang không bị tràn ngang, chữ không bị cắt. Có ảnh chụp từng trang trong báo cáo.
const fs = require("fs");
const path = require("path");
const { test, expect } = require("./chung");

const index = fs.readFileSync(path.join(__dirname, "..", "..", "mo-phong", "index.html"), "utf8");
const MO_PHONG = [...new Set([...index.matchAll(/href="(v[l][^"]+\.html)"/g)].map((m) => "/mo-phong/" + m[1]))];

const TRANG = [
  "/", "/#/vat-ly", "/#/vat-ly/10", "/#/vat-ly/11", "/#/vat-ly/12", "/#/tin-hoc", "/#/tin-hoc/10",
  "/#/tin-hoc/11", "/#/tin-hoc/12", "/#/thi-nghiem", "/#/thi-nghiem-thuc-te", "/#/trang-hay", "/#/xem-diem", "/#/hsg", "/#/song-ngu", "/#/giao-vien",
  "/#/video", "/#/tro-choi", "/#/hoi-dap", "/#/lien-he", "/#/ket-qua", "/mo-phong/"
].concat(MO_PHONG);

async function choTranRong(page) {
  return page.evaluate(() => {
    const rong = document.documentElement.clientWidth;
    const tran = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      const cs = getComputedStyle(el);
      if (cs.position === "fixed" || cs.visibility === "hidden") continue;
      // Bỏ qua phần nằm trong khung có thanh cuộn ngang riêng (bảng, khối mã).
      let p = el.parentElement, cuon = false;
      while (p && p !== document.body) {
        const s = getComputedStyle(p);
        if (/(auto|scroll|hidden)/.test(s.overflowX)) { cuon = true; break; }
        p = p.parentElement;
      }
      if (!cuon && r.right > rong + 2) tran.push((el.id ? "#" + el.id : el.tagName.toLowerCase() + "." + [...el.classList].join(".")) + " (" + Math.round(r.right - rong) + "px)");
    }
    return { cuonNgang: document.documentElement.scrollWidth - rong, tran: tran.slice(0, 8) };
  });
}

for (const url of TRANG) {
  test("Điện thoại: " + url, async ({ page, daChan, loiTrang }, info) => {
    await page.goto(url);
    await expect(page.locator("body")).not.toBeEmpty();
    await page.waitForTimeout(600);
    let anh;
    try { anh = await page.screenshot({ fullPage: true }); } catch (e) { anh = await page.screenshot(); } // trang quá dài thì chụp một màn hình
    await info.attach("anh-dien-thoai", { body: anh, contentType: "image/png" });
    const kq = await choTranRong(page);
    expect(kq.cuonNgang, "trang tràn ngang: " + kq.tran.join(", ")).toBeLessThanOrEqual(2);
    expect(kq.tran, "phần tử tràn ra ngoài màn hình").toEqual([]);
    expect(loiTrang).toEqual([]);
  });
}
