// Bấm các mục menu chính, ô tìm kiếm và nút đổi ngôn ngữ.
const { test, expect } = require("./chung");

const MENU = [
  ["#/", "Trang chủ"], ["#/vat-ly", "Vật lý"], ["#/tin-hoc", "Tin học"], ["#/thi-nghiem", "Mô phỏng"], ["#/thi-nghiem-thuc-te", "Thí nghiệm thật"], ["#/trang-hay", "Trang web hay"],
  ["#/hsg", "Ôn thi HSG"], ["#/song-ngu", "Song ngữ"], ["#/giao-vien", "Dạy bằng tiếng Anh"],
  ["#/video", "Video"], ["#/tro-choi", "Trò chơi"], ["#/hoi-dap", "Hỏi – Đáp"], ["#/lien-he", "Liên hệ"]
];

test("Trang chủ mở được, không lỗi", async ({ page, daChan, loiTrang }) => {
  await page.goto("/");
  await expect(page.locator("#app")).not.toBeEmpty();
  await expect(page.locator("nav.menu a")).toHaveCount(MENU.length);
  expect(loiTrang).toEqual([]);
});

for (const [duong, ten] of MENU) {
  test("Menu: " + ten, async ({ page, daChan, loiTrang }) => {
    await page.goto("/");
    await page.locator("nav.menu a", { hasText: ten }).first().click();
    await expect(page).toHaveURL(new RegExp(duong.replace(/[/#]/g, "\\$&") + "$"));
    await expect(page.locator("#app")).not.toBeEmpty();
    await expect(page.locator("#app")).not.toContainText("Không tìm thấy trang");
    expect(loiTrang).toEqual([]);
  });
}

test("Tìm kiếm ra kết quả", async ({ page, daChan, loiTrang }) => {
  await page.goto("/");
  await page.fill("#o-tim", "điện");
  await page.press("#o-tim", "Enter");
  await expect(page).toHaveURL(/#\/tim\//);
  await expect(page.locator("#app a").first()).toBeVisible();
  expect(loiTrang).toEqual([]);
});

test("Lớp 10, 11, 12 của mỗi môn đều có bài", async ({ page, daChan, loiTrang }) => {
  for (const mon of ["vat-ly", "tin-hoc"]) {
    for (const lop of ["10", "11", "12"]) {
      await page.goto("/#/" + mon + "/" + lop);
      await expect(page.locator("#app")).not.toBeEmpty();
      await expect(page.locator("#app a[href^='#/']").first()).toBeVisible();
    }
  }
  expect(loiTrang).toEqual([]);
});

test("Mỗi khối lớp có mục Kiểm tra định kì", async ({ page, daChan, loiTrang }) => {
  for (const mon of ["vat-ly", "tin-hoc"]) {
    for (const lop of ["10", "11", "12"]) {
      await page.goto("/#/" + mon + "/" + lop);
      await expect(page.locator(".muc-luc button[data-cuon='kiem-tra-dinh-ki']")).toBeVisible();
      // Mỗi lớp có ít nhất 10 đề (kiểm tra cuối kì 1); đề đã chuyển lên trang mở bằng #/lam-bai/, đề còn lại mở trên Azota.
      if (mon === "vat-ly") {
        const nut = page.locator("#kiem-tra-dinh-ki a.nut-de[href^='https://thptanthoi.azota.vn/de-thi/'], #kiem-tra-dinh-ki a.nut-de[href^='#/lam-bai/']");
        await expect(nut.first()).toBeVisible();
        expect(await nut.count()).toBeGreaterThanOrEqual(10);
      }
      else if (lop === "10") {
        // Tin 10: 5 đề cuối kì 1 làm trên trang.
        const nut = page.locator("#kiem-tra-dinh-ki a.nut-de[href^='#/lam-bai/']");
        expect(await nut.count()).toBeGreaterThanOrEqual(5);
      }
      else await expect(page.locator("#kiem-tra-dinh-ki")).toContainText("sắp có");
    }
  }
  expect(loiTrang).toEqual([]);
});
