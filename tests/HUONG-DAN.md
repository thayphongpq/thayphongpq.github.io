# Kiểm tra tự động Góc Lý - Tin (Playwright)

Thư mục này chỉ dùng để kiểm tra, học sinh vào trang không thấy gì khác.

## Kiểm tra những gì
- **menu.spec.js**: mở trang chủ, bấm từng mục menu, tìm kiếm, mở Lớp 10, 11, 12 của Vật lý và Tin học.
- **trac-nghiem.spec.js**: làm thử một đề Tin học 10 với tên TEST rồi nộp. Yêu cầu gửi điểm bị chặn ngay trong máy kiểm tra, nên **không có dòng nào ghi vào Sheet thật**.
- **mo-phong.spec.js**: mở từng mô phỏng ở mục Mô phỏng, xem có hình, kéo thanh trượt, bấm nút, không lỗi, không ra NaN.
- **dien-thoai.spec.js**: mở các trang ở khổ điện thoại (Pixel 7), xem có bị tràn ngang không, chụp ảnh từng trang.

Mọi yêu cầu tới Google Apps Script (điểm, Hỏi – Đáp, đếm lượt xem) đều bị chặn và trả lời giả.

## Xem kết quả
GitHub tự chạy mỗi khi có thay đổi trên nhánh main, và 8 giờ sáng thứ Hai chạy trên trang thật.
Vào tab **Actions** của kho, chọn lần chạy "Kiểm tra tự động (Playwright)": dấu xanh là đạt, đỏ là có lỗi.
Báo cáo chi tiết kèm ảnh chụp điện thoại nằm ở mục **Artifacts → bao-cao-kiem-tra** (tải về, mở index.html).
Muốn chạy lại ngay: tab Actions → Kiểm tra tự động → **Run workflow**.

## Chạy trên máy
```
cd tests
npm install
npx playwright install chromium
npx playwright test            # chạy trên bản sao cục bộ
npm run test:that              # chạy trên trang thật
npx playwright show-report     # xem báo cáo
```
