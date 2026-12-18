// Phần dùng chung cho mọi phép kiểm tra.
const { test: goc, expect } = require("@playwright/test");

// Mọi yêu cầu tới Google Apps Script (nhận điểm, Hỏi – Đáp, đếm lượt xem) đều bị chặn
// và trả lời giả, nên kiểm tra không bao giờ ghi gì vào Sheet thật của thầy.
const GOOGLE_SCRIPT = /^https:\/\/script\.google(usercontent)?\.com\//;

const test = goc.extend({
  daChan: async ({ context }, use) => {
    const ds = [];
    await context.route(GOOGLE_SCRIPT, async (route) => {
      const r = route.request();
      ds.push({ method: r.method(), url: r.url(), body: r.postData() || "" });
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, ds: [], luot: 0 }) });
    });
    await use(ds);
  },
  loiTrang: async ({ page }, use) => {
    const loi = [];
    page.on("pageerror", (e) => loi.push("Lỗi JavaScript: " + e.message));
    page.on("console", (m) => {
      if (m.type() !== "error") return;
      const t = m.text();
      // Bỏ qua lỗi tải tài nguyên bên ngoài (YouTube, phông chữ, CDN) khi mạng chập chờn.
      if (/Failed to load resource|net::ERR_|youtube|googlevideo|doubleclick|fonts\.g/i.test(t)) return;
      loi.push("Console: " + t);
    });
    await use(loi);
  }
});

module.exports = { test, expect, GOOGLE_SCRIPT };
