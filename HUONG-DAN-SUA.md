# Hướng dẫn sửa trang Góc Lý Tin

Tệp này ghi bài nào nằm ở tệp nào và sửa ở đâu. Khi thầy muốn chỉnh một bài, chỉ cần nói "Tin 11 Bài 14, sửa ..." là đủ để tìm đúng tệp.

## 1. Mỗi bài có tối đa 4 phần, đặt tên giống nhau

Ví dụ với Tin 11 Bài 14 (thay `11` và `14` cho bài khác, số bài luôn có 2 chữ số):

| Phần | Tệp | Sửa gì ở đây |
|---|---|---|
| Trang bài học (Lý thuyết) | `tin-hoc/tin11-bai14.html` | Chữ, ví dụ, bảng, câu hỏi của bài |
| Hình của trang bài học | `tin-hoc/hinh/tin11-h14-1.svg`, `tin11-h14-2.svg`, ... | Sơ đồ, hình minh hoạ |
| Đề luyện tập | `de/tin11-bai14-de1.txt`, `de/tin11-bai14-de2.txt` | Câu hỏi, đáp án, lời giải |
| Bài giảng song ngữ (trình chiếu), ví dụ Tin 10 Bài 18 | `bai-giang/tin10-bai18.html` + `bai-giang/tin10-bai18.js` | Nội dung từng slide nằm trong tệp `.js` |
| Hình của bài giảng | `bai-giang/tin10-bai18/*.svg` | Hình trên slide |

Phần giao diện dùng chung, ít khi cần sửa:
- `tin-hoc/tin-hoc.css`: kiểu chữ, màu của mọi trang bài học.
- `bai-giang/trinh-chieu.js`, `trinh-chieu.css`, `tro-choi.js`, `trinh-chieu-pptx.js`: bộ máy trình chiếu và trò chơi.
- `trac-nghiem.js`: bộ đọc và chấm đề luyện tập.

## 2. Danh sách trên trang chủ: `noi-dung.js`

Mọi bài hiện trên trang chủ là nhờ một dòng trong `noi-dung.js`. Thêm bài mới thì thêm một dòng, xoá bài thì xoá dòng đó. Mỗi dòng có dạng:

```
{ ten: "Bài 14. SQL – ...", mon: "Tin học", lop: "11", loai: "Lý thuyết", link: "https://thayphongpq.github.io/tin-hoc/tin11-bai14.html", ngay: "2026-12-11" },
```

`loai` là một trong: `Lý thuyết` (trang bài học), `Luyện tập` (đề), `Bài giảng song ngữ` (trình chiếu), `Chuyên đề`, `Thi thử TN THPT`.

Đề thi thử trên Azota nằm ở mục `DE_AZOTA` trong `noi-dung.js` (mỗi đề một dòng: số đề, tên, mã Azota). Đề hiện ở Vật lý 12 và ở trang `#/vat-ly/thi-thu`.

Đề kiểm tra định kì (giữa kì, cuối kì) trên Azota nằm ở mục `DE_DINH_KI` trong `noi-dung.js`: mỗi kì kiểm tra của một lớp là một khối, mỗi đề ghi số đề và mã Azota. Đề hiện ở mục "Kiểm tra định kì" của từng khối lớp.

## 3. Cách viết đề luyện tập (`de/*.txt`)

- Dòng đầu: `Thời gian: 45`
- `PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn`: mỗi câu `Câu N.`, rồi 4 dòng A, B, C, D. Đánh dấu `*` trước đáp án đúng. Sau đó là `Lời giải: ...`
- `PHẦN II. Câu trắc nghiệm đúng sai`: mỗi ý a, b, c, d ghi `(Đ)` hoặc `(S)` ở cuối.
- Trang tự xáo thứ tự phương án, nên lời giải không ghi "chọn A" mà nói nội dung đúng.

## 4. Bài giảng song ngữ (`bai-giang/*.js`)

Mỗi tệp có `window.BAI_GIANG = { ma, tieuDe, slides: [...] }`. Mỗi phần tử trong `slides` là một slide. Muốn sửa slide nào thì tìm câu chữ trên slide đó trong tệp `.js`.

- Bài Tin 10 cũ có dòng `pptx` và slide kiểu `ppt: N` (lấy từ tệp PowerPoint của thầy).
- Bài Tin 10 tự soạn (Bài 2, 12, 15, 18, 29, 30) không có video và không dùng PowerPoint; mọi slide viết trực tiếp trong `.js`.
- Bài giảng Tin 11 theo mẫu mới (chữ tiếng Anh to, tiếng Việt nhỏ, không video) đang ở máy PC của thầy, chưa có trong kho này.

## 5. Tình trạng hiện tại (cập nhật 11/12/2026)

- Tin 10: đủ 34 bài trang bài học, đủ đề luyện tập, đủ 34 bài giảng song ngữ.
- Tin 11: đủ 31 bài trang bài học và đề luyện tập. Bài giảng song ngữ Tin 11 chưa đưa lên.
- Tin 12 (Tin học ứng dụng): đủ 28 bài trang bài học và đề luyện tập (tệp tin12-baiXX). Chưa có bài giảng song ngữ.

## 6. Kiểm tra trước khi đưa lên (thư mục `cong-cu/`)

Chạy từ thư mục gốc của kho:

```
node cong-cu/kiem-de.js . de/tin11-bai14-de1.txt          # đọc đề bằng chính trac-nghiem.js, báo câu lỗi
python3 cong-cu/kiem-html.py tin-hoc/tin11-bai10.html tin-hoc/tin11-bai14.html   # tệp đầu là mẫu; kiểm tra thẻ HTML, ảnh có tồn tại
python3 cong-cu/svgcheck.py tin-hoc/hinh/tin11-h14-*.svg  # ước lượng chữ tràn khung trong hình
cd bai-giang && node ../cong-cu/chay.js "$PWD" tin10-bai18 # dựng thử toàn bộ slide, báo lỗi nếu có
```

## 7. Vật lí

Bài giảng song ngữ Vật lí 10, 12 (tệp `bai-giang/vl10-baiNN.js`, `vl12-baiNN.js`): xem `bai-giang/HUONG-DAN-VAT-LI.md`. Kiểm tra bài giảng: `node cong-cu/kiem-bai-giang.js bai-giang/vl10-bai14.js`.

## 8. Cỡ chữ to trên slide (thêm 17/12/2026, đang bật cho Tin học 10)

Thầy yêu cầu: tiếng Anh 26–28 pt cho nội dung, 30–32 pt cho tiêu đề và đề mục, tiếng Việt nhỏ hơn.

**Quy đổi pt sang trang web.** Slide PowerPoint 16:9 rộng 13,333 inch = 960 pt. Trang web đặt cỡ chữ theo
bề rộng slide đang hiện: `1 pt = bề rộng slide / 960`. Vì vậy chữ trên máy chiếu luôn đúng tỉ lệ như
28 pt trong PowerPoint, dù màn hình to hay nhỏ. (Slide lấy từ PowerPoint gốc được vẽ trong khung
1280 × 720 px, tức 1 pt = 4/3 px rồi thu phóng cả khung.)

**Bật/tắt.** Lớp `chu-to` trên thẻ `<body>`. Tự bật cho mọi bài có mã bắt đầu `tin10-`
(`bai-giang/trinh-chieu.js`, dòng có `body.classList.add("chu-to")`). Muốn bật/tắt riêng một bài:
thêm `chuTo: true` hoặc `chuTo: false` vào `window.BAI_GIANG` trong tệp `.js` của bài.
Muốn bật cho Tin 11: sửa `/^tin10-/` thành `/^tin1[01]-/`.

**Đổi cỡ chữ.**
- Slide thầy soạn trên web: `bai-giang/trinh-chieu.css`, khối "Chữ to cho học sinh ngồi xa".
  Số `28` trong `* 28 / 960` là cỡ chữ nội dung (pt). Tiêu đề `h2` = `1.11em` (≈ 31 pt).
  Bảng, câu hỏi, khung Python = `.93em` (≈ 26 pt). Tiếng Việt song ngữ = `.7em` (tiêu đề `.6em`).
- Slide từ PowerPoint gốc: `bai-giang/trinh-chieu-pptx.js`, hàm `themDich`, dòng
  `var muon = Math.max(pt, pt >= 28 ? 31 : 28);` (chữ gốc từ 28 pt coi là tiêu đề → 31 pt, còn lại → 28 pt).
  Ô bảng của PowerPoint giữ cỡ gốc để không vỡ cột.

**Khi chữ không vừa slide.** Trang tự làm theo thứ tự: thu nhỏ tiếng Việt → thu cả slide nhưng tiếng Anh
không dưới 26 pt → nếu vẫn dài thì để slide cuộn xuống (đánh dấu `tran`). Với slide PowerPoint gốc,
khung chữ có kích thước cố định nên trang lùi dần cỡ tiếng Anh về cỡ gốc của PowerPoint cho vừa khung
(đánh dấu `nho` nếu dưới 26 pt). Muốn chữ to hơn ở những slide đó thì sửa khung chữ trong tệp PowerPoint gốc.

**Kiểm tra.** Mở bài với `?kiem-chu`, ví dụ `bai-giang/tin10-bai05.html?kiem-chu`: trang tự lật hết các slide
rồi ghi ở cuối trang slide nào còn tràn và slide PowerPoint nào tiếng Anh dưới 26 pt.
`?kiem-chu=tat-ca` mở ở Bài 1 thì kiểm lần lượt cả khối, gom kết quả ở bài cuối.

**Slide dài tự chia phần (17/12/2026).** Slide web nào vẫn dài hơn khung 16:9 sau khi thu tiếng Việt thì trang tự chia thành các *phần* vừa khung: bảng chia theo hàng (lặp lại hàng tiêu đề), danh sách chia theo mục, hộp “Ghi nhớ” lặp lại nhãn ở mỗi phần; có hình thì thu hình trước (tới 24vh), không thu chữ. Phím → / ← lật từng phần rồi mới sang slide khác; góc dưới hiện “phần k/n”. **Số slide không đổi**, nên KHBD và bản Word giữ nguyên số slide. Slide trò chơi không chia (giữ nguyên một trang). Mã nằm ở `vuaSlide`, `chiaTrang`, `tachKhoi` trong `bai-giang/trinh-chieu.js`. `?kiem-chu=dbg` in thêm số đo của slide còn tràn.

**Bổ sung 17/12/2026 tối.** Trò chơi quá cao thì gọn lại (bảng điểm một dòng, thu ô chữ/thẻ theo `--tc`, thẻ ghép xếp 2 cột) thay vì chia. Hai cột quá cao thì tách thành từng cột rồi chia phần. Khối không tách được (ô chạy Python, đoạn mã, hình to) thì thu riêng mã lệnh (`--ma`, tới 0,65) và hình, tiếng Anh không dưới 26 pt, ô chạy Python rộng cả slide xếp mã bên trái, dữ liệu vào và nút bên phải (lớp `py-ngang`). Bài dựng từ PowerPoint tự tải lại tệp khi mạng chập chờn (`taiXml` trong `trinh-chieu-pptx.js`). Kiểm tra cả khối: mở `tin10-bai01.html?kiem-chu=tat-ca`, chờ khoảng 15 phút, kết quả gom ở Bài 34.
