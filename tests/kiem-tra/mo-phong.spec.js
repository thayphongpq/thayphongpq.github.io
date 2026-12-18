// Mở từng mô phỏng trong mục Mô phỏng: trang chạy không lỗi, có hình, kéo thanh trượt và bấm nút được.
const fs = require("fs");
const path = require("path");
const { test, expect } = require("./chung");

const index = fs.readFileSync(path.join(__dirname, "..", "..", "mo-phong", "index.html"), "utf8");
const DS = [...new Set([...index.matchAll(/href="(v[l][^"]+\.html)"/g)].map((m) => m[1]))];

test("Danh sách mô phỏng không rỗng", () => {
  expect(DS.length).toBeGreaterThan(30);
});

for (const tep of DS) {
  test("Mô phỏng: " + tep, async ({ page, daChan, loiTrang }) => {
    const tl = await page.goto("/mo-phong/" + tep);
    expect(tl.status()).toBe(200);
    const canvas = page.locator("canvas").first();
    await expect(canvas).toBeVisible();

    // Hình đã vẽ: canvas có điểm ảnh không trong suốt.
    const coHinh = await canvas.evaluate((c) => {
      const d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data;
      for (let i = 3; i < d.length; i += 400) if (d[i] > 0) return true;
      return false;
    });
    expect(coHinh, "canvas phải có hình").toBe(true);

    // Kéo mỗi thanh trượt về giữa rồi về cuối.
    const truot = page.locator("input[type=range]");
    for (let i = 0; i < await truot.count(); i++) {
      await truot.nth(i).evaluate((o) => {
        for (const v of [(+o.min + +o.max) / 2, +o.max]) {
          o.value = v;
          o.dispatchEvent(new Event("input", { bubbles: true }));
          o.dispatchEvent(new Event("change", { bubbles: true }));
        }
      });
    }
    // Bấm các nút điều khiển (trừ nút đổi ngôn ngữ và liên kết quay lại).
    const nut = page.locator("main button:visible");
    for (let i = 0; i < await nut.count(); i++) await nut.nth(i).click();
    await page.waitForTimeout(800);

    // Số liệu không bị NaN hay Infinity.
    const chu = await page.locator("main").innerText();
    expect(chu).not.toMatch(/NaN|Infinity|undefined/);
    expect(loiTrang).toEqual([]);
  });
}
