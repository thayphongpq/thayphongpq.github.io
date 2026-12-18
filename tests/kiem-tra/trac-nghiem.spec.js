// Làm thử một đề trắc nghiệm từ đầu đến khi nộp bài.
// Điểm KHÔNG gửi vào Sheet thật: yêu cầu gửi bị chặn trong chung.js, và tên luôn là TEST.
const { test, expect } = require("./chung");

test("Làm thử đề Tin học 10 Bài 1 và nộp bài", async ({ page, daChan, loiTrang }) => {
  await page.goto("/#/tin-hoc/10");
  const de = page.locator("#app a[href^='#/lam-bai/']").first();
  await expect(de).toBeVisible();
  await de.click();

  await page.fill("#ten-hs", "TEST");
  await page.fill("#lop-hs", "TEST");
  await page.locator("[data-bai='batdau']").click();
  await expect(page.locator("[data-bai='nop']")).toBeVisible();

  // Chọn phương án đầu cho mỗi câu nhiều lựa chọn, "Đúng" cho mỗi ý đúng/sai, điền 1 cho câu ngắn.
  const nhom = await page.locator("#app input[type=radio]").evaluateAll((ds) => [...new Set(ds.map((x) => x.name))]);
  for (const ten of nhom) await page.locator(`#app input[type=radio][name="${ten}"]`).first().check();
  const ngan = page.locator("#app .cau input[type=text], #app .cau input:not([type])");
  for (let i = 0; i < await ngan.count(); i++) await ngan.nth(i).fill("1");

  await page.locator("[data-bai='nop']").click();
  await page.locator("[data-bai='xacnhan']").click();

  await expect(page.locator("#app")).toContainText(/điểm/i);
  await expect(page.locator("#gui-diem")).toContainText("Đã gửi điểm", { timeout: 20000 });

  const gui = daChan.filter((x) => x.method === "POST");
  expect(gui.length, "trang phải cố gửi điểm (và yêu cầu đó đã bị chặn)").toBe(1);
  expect(JSON.parse(gui[0].body).ten).toBe("TEST");
  expect(loiTrang).toEqual([]);
});
