// Cấu hình kiểm tra tự động Góc Lý - Tin.
// Mặc định chạy trên bản sao của trang (máy chủ tĩnh cục bộ), không đụng trang thật.
// Chạy trên trang thật: BASE_URL=https://thayphongpq.github.io npx playwright test
const { defineConfig, devices } = require("@playwright/test");

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:8080";
const cucBo = !process.env.BASE_URL;

module.exports = defineConfig({
  testDir: "./kiem-tra",
  timeout: 60000,
  expect: { timeout: 15000 },
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report" }]],
  use: {
    baseURL: BASE_URL,
    serviceWorkers: "block",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    locale: "vi-VN"
  },
  projects: [
    { name: "may-tinh", use: { ...devices["Desktop Chrome"] }, testIgnore: /dien-thoai/ },
    { name: "dien-thoai", use: { ...devices["Pixel 7"] }, testMatch: /dien-thoai/ }
  ],
  webServer: cucBo ? {
    command: "python3 -m http.server 8080 --bind 127.0.0.1 --directory ..",
    url: "http://127.0.0.1:8080/index.html",
    reuseExistingServer: true,
    timeout: 30000
  } : undefined
});
