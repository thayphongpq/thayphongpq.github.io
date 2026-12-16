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
