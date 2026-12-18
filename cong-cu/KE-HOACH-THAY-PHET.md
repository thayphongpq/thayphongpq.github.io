# Kế hoạch thay mô phỏng PhET bằng mô phỏng tự viết (18/12/2026)

## Chỗ còn dùng PhET
- Trang **Mô phỏng – Thí nghiệm ảo** (`#/thi-nghiem`): 33 mục PhET trong `noi-dung.js` (danh sách thí nghiệm, trường `phet:`), gồm 28 mục THPT và 5 mục HSG THCS. Ảnh và link lấy từ phet.colorado.edu (`app.js`, hằng `PHET`).
- 2 đường link: "Mô phỏng PhET (tiếng Việt)" (Liên kết) và "PhET Simulations (English)" (Học thêm bằng tiếng Anh).
- Các trang bài giảng `bai-giang/*.html` chỉ có phet.colorado.edu trong danh sách cho phép (CSP), không nhúng mô phỏng PhET nào.

## Đợt 1: thay ngay bằng mô phỏng đã có (không cần viết mới)
| PhET | Bài | Thay bằng |
|---|---|---|
| collision-lab | L10 B29 | vl10-va-cham |
| energy-skate-park-basics | L10 B26 | vl10-co-nang |
| forces-and-motion-basics | L10 B15 | vl10-newton-2 |
| masses-and-springs | L10 B33 | vl10-hooke |
| vector-addition | L10 B4 | vl10-tong-hop-luc |
| gravity-and-orbits | L10 B32 | vl10-tron-deu |
| pendulum-lab, masses-and-springs | L11 B1, B5 | vl11-dao-dong-dieu-hoa |
| waves-intro | L11 B8 | vl11-song-co |
| wave-interference | L11 B12 | vl11-giao-thoa |
| wave-on-a-string | L11 B13 | vl11-song-dung |
| charges-and-fields | L11 B17 | vl11-dien-truong |
| capacitor-lab-basics | L11 B21 | vl11-tu-dien |
| ohms-law, resistance-in-a-wire | L11 B23 | vl11-dinh-luat-ohm |
| states-of-matter-basics | L12 B1 | vl12-cau-truc-chat (3D) |
| energy-forms-and-changes | L12 B4 | vl12-chuyen-the |
| gases-intro | L12 B9 | vl12-khi-li-tuong |
| gas-properties | L12 B11 | vl12-phuong-trinh-trang-thai |
| build-an-atom, isotopes-and-atomic-mass | L12 B21 | vl12-cau-truc-hat-nhan (3D) |
| circuit-construction-kit-ac | L12 B17 | vl12-may-phat-dien |

## Đợt 2: cần viết mới
1. Chuyển động ném ngang, ném xiên (L10 B12) – thay projectile-motion.
2. Moment lực, cân bằng vật rắn (L10 B21) – thay balancing-act.
3. Khối lượng riêng, áp suất chất lỏng (L10 B34) – thay under-pressure, density.
4. Bàn lắp mạch điện một chiều có ampe kế, vôn kế (L11 B22–23) – thay circuit-construction-kit-dc.
5. Từ trường nam châm, đường sức từ (L12 B14) – thay magnets-and-electromagnets.
6. Cảm ứng điện từ, định luật Faraday (L12 B16) – thay faradays-law.
7. HSG THCS: lực đẩy Archimedes (buoyancy) và cơ năng (dùng lại vl10-co-nang).

## Đợt 3: dọn trang
Khi đợt 2 xong: bỏ danh sách PhET khỏi `#/thi-nghiem`, giữ 1 đường link PhET ở mục Liên kết để tham khảo (nếu thầy muốn bỏ hẳn thì xoá luôn).

## Kiểu 3D
Mẫu: vl12-cau-truc-chat và vl12-cau-truc-hat-nhan dùng `mo-phong/ba-chieu.js` (3D trên canvas 2D, không cần WebGL, có nút Xem 2D cho máy yếu). Chờ thầy duyệt mẫu rồi mới chuyển các mô phỏng khác sang 3D, ưu tiên bài mà không gian 3D giúp hiểu rõ hơn (điện trường, từ trường, sóng giao thoa, chất khí).

## Tham khảo: How It's Wired (18/12/2026, thầy gửi qua reel)

- https://how-its-wired.vercel.app/ — 37 bài mô phỏng 3D điện trong nhà (thiết kế: Dilum Sanjaya). Miễn phí, không đăng nhập, có tiếng Việt; cần WebGL. Chưa thấy giấy phép, nên chỉ đặt liên kết (đã thêm ở Học thêm bằng tiếng Anh, mục Vật lý), không nhúng, không chép mã.
- Điểm hay nên học cho mô phỏng tự làm:
  - Bố cục: cảnh 3D bên trái, bảng bên phải có 4 thẻ Tổng quan / Linh kiện / Mạch / Toán; dải bài học có tiến độ (0/4) bên dưới.
  - Có sơ đồ mạch 2D song song với cảnh 3D; bấm vào nguồn, công tắc trên sơ đồ để đổi giá trị; nút "đặt lại giá trị".
  - Dòng điện vẽ bằng chấm sáng chạy theo chiều dòng, mật độ theo độ lớn; dây quá tải đổi màu, aptomat nhảy.
  - Thẻ Toán đưa số liệu thật vào công thức (I = P/U = 60 W / 230 V = 0,26 A), nhấn mạnh dòng điện như nhau ở mọi điểm của mạch nối tiếp.
  - Khi máy không có WebGL vẫn học được phần chữ và toán.
- Áp dụng cho đợt 2: bộ lắp mạch điện một chiều (Lí 11 Bài 22–23) nên có cảnh 3D + sơ đồ 2D, chấm sáng chỉ dòng điện, ampe kế/vôn kế đọc số đúng theo định luật Ohm, cảnh báo quá tải.

## Kết quả (19/12/2026)
- Cả 33 mục PhET trên trang Mô phỏng đã có trường `thay` trỏ tới mô phỏng của trang; trang không còn hiện thẻ PhET, link cũ `#/thi-nghiem/<tên>` tự chuyển sang mô phỏng mới.
- Mô phỏng 3D mới (có nút Xem 2D): vl10-chuyen-dong-nem (B12), vl10-moment-luc (B21), vl10-ap-suat-chat-long (B34, HSG THCS khối lượng riêng, Archimedes, áp suất), vl11-con-lac-don (B1–2), vl11-mach-dien (B22–23, điện trở dây, HSG THCS mạch), vl12-cam-ung-dien-tu (B14, B16).
- Còn giữ: link "Mô phỏng PhET (tiếng Việt)" ở mục Liên kết và "PhET Simulations (English)" ở Học thêm bằng tiếng Anh, để tham khảo. Bỏ nếu thầy muốn.
