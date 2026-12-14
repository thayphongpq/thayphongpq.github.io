# Bài giảng song ngữ Vật lí 10, 11, 12 – bài nào ở tệp nào, sửa ở đâu

Khi thầy muốn chỉnh, chỉ cần nói "Lí 10 Bài 14, slide về ..., sửa ..." là tìm đúng tệp.

## Quy ước tên tệp

| Phần | Tệp | Sửa gì ở đây |
|---|---|---|
| Nội dung slide | `bai-giang/vl10-baiNN.js`, `bai-giang/vl11-baiNN.js`, `bai-giang/vl12-baiNN.js` (NN luôn 2 chữ số) | Chữ, công thức, câu hỏi, trò chơi, lời giảng, mẹo dạy |
| Trang mở bài giảng | `bai-giang/vl10-baiNN.html` | Gần như không cần sửa (chỉ có tiêu đề và đường dẫn) |
| Hình mới của bài giảng | `bai-giang/vl10-baiNN/*.svg` | Sơ đồ, đồ thị, hình thí nghiệm |
| Hình dùng lại của trang bài học | `bai/hinh/vl10-bNN-*.svg` | Sửa ở đây thì cả trang bài học và bài giảng đều đổi |
| Dòng hiện bài trên trang Vật lí 10/12 | `noi-dung.js`, các dòng `loai: "Bài giảng song ngữ"` có `mon: "Vật lý"` | Tên bài, ẩn/hiện bài |

Mỗi tệp `.js` mở đầu bằng một đoạn chú thích ghi: đã đọc tệp PowerPoint nào, phụ lục I/III (số tiết, tuần, năng lực số, AI, khung 3439), và **những chỗ thầy nên kiểm tra lại**. Trong mỗi slide:
- `hd`, `tieu`: đầu đề nhỏ và tiêu đề slide (`vi` tiếng Việt, `en` tiếng Anh);
- `khoi`: nội dung trên slide (đoạn `p`, danh sách `ds`, bảng `bang`, hình `hinh`, câu hỏi nhanh `hoi`, ghi nhớ `ghiNho`, trò chơi `troChoi`);
- `giang`: câu thầy/cô nói bằng tiếng Anh kèm nghĩa; `hoiGV`: câu hỏi cho học sinh kèm gợi ý trả lời; `lenh`: câu lệnh lớp học; `tu`: thuật ngữ, phiên âm, nghĩa; `meo`: gợi ý dạy học (chỉ giáo viên thấy);
- `phut`: số phút dự kiến; `them: true`: slide thêm ngoài kế hoạch, có thể bỏ qua khi thiếu giờ.
Trong chữ chỉ dùng `**đậm**`; công thức viết bằng kí tự thường (v₀, x², √, Δ, v⃗). Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.

Trò chơi: `oChu` (ô chữ, từ khoá tiếng Anh in hoa, chữ thứ `vt` của mỗi hàng ghép thành từ khoá), `hopQua` (hộp quà), `ghepThe` (ghép thẻ Anh–Việt), `dungSai` (đúng/sai tính giờ). Câu hỏi `hoi`: `dung` là số thứ tự đáp án đúng, đếm từ 0.

## Cách soạn

- Lí 10: dựa trên PowerPoint của thầy trong thư mục "LÝ 10" và Phụ lục I, III năm học 2026–2027. Công thức và hình trong PowerPoint không đọc ra được nên được dựng lại theo SGK; mọi đề bài lấy theo chữ trong PowerPoint, mọi đáp số đã tính lại. Chỗ PowerPoint sai được sửa và ghi rõ ở đầu tệp.
- Lí 12: gộp hai bộ PowerPoint (bộ KGV và bộ "PPTVL 12") thành một bài, theo Phụ lục I, III.
- Mỗi bài có slide "Năng lực số và AI" theo phụ lục và một hoạt động năng lực số/AI làm được cả khi lớp không có mạng.
- Không video; hình là SVG nhẹ vẽ riêng.

## Kiểm tra trước khi đưa lên

Bộ kiểm tra bài giảng nằm ở `cong-cu/kiem-bai-giang.js`:

```
node cong-cu/kiem-bai-giang.js bai-giang/vl10-bai14.js     # báo lỗi cấu trúc, câu hỏi, trò chơi, hình thiếu
python3 cong-cu/svgcheck.py bai-giang/vl10-bai14/*.svg       # ước lượng chữ tràn khung trong hình
```

## Thí nghiệm (mô phỏng, video) và kế hoạch bài dạy (thêm ngày 13/12/2026)

- Mỗi bài có một slide **thí nghiệm** (đánh dấu "Phần thêm"): khối `thiNghiem` gồm mô phỏng miễn phí (PhET, oPhysics, Walter Fendt, GeoGebra) hoặc video YouTube thí nghiệm thật. Nút **▶ Mở ngay trên slide** nhúng PhET/YouTube vào slide (cần mạng); **↗ Mở tab mới** mở trang gốc. Trường `kiem` ghi ngày và cách đã kiểm tra liên kết. Nên xem trước video để chọn đoạn chiếu.
- Mỗi tệp bài có đối tượng `khbd` (ngay trước `slides`): thời lượng, thiết bị, các hoạt động (mục tiêu, nội dung, sản phẩm, 4 bước tổ chức, dải slide). Lời giảng từng slide lấy từ `giang`, `hoiGV`, `lenh`, `tu`, `meo` của slide đó.
- Xem/in kế hoạch bài dạy: `bai-giang/ke-hoach.html?b=<mã bài>` (nút **📘 Kế hoạch bài dạy** trên thanh công cụ bài giảng, nút **📘 KHBD** ở trang lớp). Có nút In/Lưu PDF, Tải Word, tô ẩn tiếng Việt để tập nói, 🔊 nghe đọc mẫu.
- Tệp Word: `bai-giang/khbd/<mã bài>.docx`, sinh lại sau khi sửa bài bằng `python3 cong-cu/tao-khbd.py bai-giang/<mã bài>.js` (cần python-docx).
- Đọc nhanh nội dung một bài dạng chữ: `node cong-cu/doc-bai-giang.js bai-giang/<mã bài>.js [số slide]`.
- Sau khi sửa tệp bài `.js`, tăng số `?v=` của tệp đó trong `<mã bài>.html` để trình duyệt tải bản mới.
- Nhật kí rà soát và các điểm cần thầy xem lại ghi ở chú thích đầu mỗi tệp `.js` (dòng "Rà soát 13/12/2026").

## Theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (thêm tối 13/12/2026)

Cả 59 bài đã được rà theo tài liệu của Bộ GD&ĐT (Tập 1 – Lớp 10, Tập 3 – Lớp 12) và mẫu kế hoạch bài dạy minh hoạ trong tài liệu:

- **Slide Từ vựng · Vocabulary** (thường là slide 4): bảng từ khoá lấy đúng bảng từ vựng của Bộ (cột Key word(s) / Meaning / Word in context) để cả tổ dùng thống nhất. Đầu bài học sinh đọc thầm, GV đọc mẫu 2–3 từ khó; cuối bài kiểm tra 3–5 từ bằng trò chơi ghép thẻ hoặc phiếu ra lớp. Bài Lí 10 Bài 1, 2, 3, 6, 11, 20, 22, 30 tài liệu không có, tổ tự soạn theo mẫu.
- **khbd.clil** trong tệp bài: mucDo (gợi ý mức 1–4), tuVung (từ, phiên âm, nghĩa, câu), ngonNgu (mục tiêu ngôn ngữ, mẫu câu), c4 (4C), phieu (Summary, Worked example 3 bước, câu hỏi nhiều dạng có đáp án), docCongThuc (cách đọc công thức), danhGia (vật lí và tiếng Anh chấm riêng, phiếu ra lớp).
- **khbd.hoatDong[].toChuc**: mỗi bước có vi, en và noi (câu GV nói trên lớp kèm nghĩa).
- **Trang kế hoạch bài dạy** `ke-hoach.html?b=<mã bài>`: theo mẫu của Bộ (I Objectives, II Equipment, III Procedures có bảng phân bổ thời gian và bảng 2 cột Step 1–4, IV Assessment, Phụ lục 1–5). Nút **📝 Phiếu cho học sinh** (`&hs=1`) in phiếu từ vựng và phiếu bài tập không có đáp án.
- **Tệp Word**: `khbd/<mã bài>.docx` (kế hoạch bài dạy) và `khbd/<mã bài>-phieu-hoc-sinh.docx` (phiếu học sinh). Tạo lại sau khi sửa: `python3 cong-cu/tao-khbd.py bai-giang/<mã bài>.js`.
- Kiểm tra: `node cong-cu/kiem-bai-giang.js bai-giang/<mã bài>.js` (đã kiểm cả các trường mới).

## Danh sách bài (cập nhật 14/12/2026: đủ Lí 10, Lí 11, Lí 12)

| Lớp | Bài | Tệp | Số slide |
|---|---|---|---|
| 10 | Bài 1. Làm quen với Vật lí | `bai-giang/vl10-bai01.js` | 24 |
| 10 | Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí | `bai-giang/vl10-bai02.js` | 18 |
| 10 | Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo | `bai-giang/vl10-bai03.js` | 21 |
| 10 | Bài 4. Độ dịch chuyển và quãng đường đi được | `bai-giang/vl10-bai04.js` | 26 |
| 10 | Bài 5. Tốc độ và vận tốc | `bai-giang/vl10-bai05.js` | 30 |
| 10 | Bài 6. Thực hành: Đo tốc độ của vật chuyển động | `bai-giang/vl10-bai06.js` | 25 |
| 10 | Bài 7. Đồ thị độ dịch chuyển – thời gian | `bai-giang/vl10-bai07.js` | 21 |
| 10 | Bài 8. Chuyển động biến đổi. Gia tốc | `bai-giang/vl10-bai08.js` | 22 |
| 10 | Bài 9. Chuyển động thẳng biến đổi đều | `bai-giang/vl10-bai09.js` | 23 |
| 10 | Bài 10. Sự rơi tự do | `bai-giang/vl10-bai10.js` | 18 |
| 10 | Bài 11. Thực hành: Đo gia tốc rơi tự do | `bai-giang/vl10-bai11.js` | 22 |
| 10 | Bài 12. Chuyển động ném | `bai-giang/vl10-bai12.js` | 25 |
| 10 | Bài 13. Tổng hợp và phân tích lực. Cân bằng lực | `bai-giang/vl10-bai13.js` | 21 |
| 10 | Bài 14. Định luật 1 Newton | `bai-giang/vl10-bai14.js` | 24 |
| 10 | Bài 15. Định luật 2 Newton | `bai-giang/vl10-bai15.js` | 25 |
| 10 | Bài 16. Định luật 3 Newton | `bai-giang/vl10-bai16.js` | 20 |
| 10 | Bài 17. Trọng lực và lực căng | `bai-giang/vl10-bai17.js` | 27 |
| 10 | Bài 18. Lực ma sát | `bai-giang/vl10-bai18.js` | 25 |
| 10 | Bài 19. Lực cản và lực nâng | `bai-giang/vl10-bai19.js` | 24 |
| 10 | Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học | `bai-giang/vl10-bai20.js` | 22 |
| 10 | Bài 21. Moment lực. Cân bằng của vật rắn | `bai-giang/vl10-bai21.js` | 23 |
| 10 | Bài 22. Thực hành: Tổng hợp lực | `bai-giang/vl10-bai22.js` | 22 |
| 10 | Bài 23. Năng lượng. Công cơ học | `bai-giang/vl10-bai23.js` | 26 |
| 10 | Bài 24. Công suất | `bai-giang/vl10-bai24.js` | 22 |
| 10 | Bài 25. Động năng, thế năng | `bai-giang/vl10-bai25.js` | 24 |
| 10 | Bài 26. Cơ năng và định luật bảo toàn cơ năng | `bai-giang/vl10-bai26.js` | 24 |
| 10 | Bài 27. Hiệu suất | `bai-giang/vl10-bai27.js` | 23 |
| 10 | Bài 28. Động lượng | `bai-giang/vl10-bai28.js` | 24 |
| 10 | Bài 29. Định luật bảo toàn động lượng | `bai-giang/vl10-bai29.js` | 23 |
| 10 | Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm | `bai-giang/vl10-bai30.js` | 23 |
| 10 | Bài 31. Động học của chuyển động tròn đều | `bai-giang/vl10-bai31.js` | 23 |
| 10 | Bài 32. Lực hướng tâm và gia tốc hướng tâm | `bai-giang/vl10-bai32.js` | 25 |
| 10 | Bài 33. Biến dạng của vật rắn | `bai-giang/vl10-bai33.js` | 26 |
| 10 | Bài 34. Khối lượng riêng. Áp suất chất lỏng | `bai-giang/vl10-bai34.js` | 26 |
| 11 | Bài 1. Dao động điều hoà | `bai-giang/vl11-bai01.js` | 25 |
| 11 | Bài 2. Mô tả dao động điều hoà | `bai-giang/vl11-bai02.js` | 29 |
| 11 | Bài 3. Vận tốc, gia tốc trong dao động điều hoà | `bai-giang/vl11-bai03.js` | 25 |
| 11 | Bài 4. Bài tập về dao động điều hoà | `bai-giang/vl11-bai04.js` | 27 |
| 11 | Bài 5. Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà | `bai-giang/vl11-bai05.js` | 23 |
| 11 | Bài 6. Dao động tắt dần. Dao động cưỡng bức. Hiện tượng cộng hưởng | `bai-giang/vl11-bai06.js` | 26 |
| 11 | Bài 7. Bài tập về sự chuyển hoá năng lượng trong dao động điều hoà | `bai-giang/vl11-bai07.js` | 25 |
| 11 | Bài 8. Mô tả sóng | `bai-giang/vl11-bai08.js` | 24 |
| 11 | Bài 9. Sóng ngang. Sóng dọc. Sự truyền năng lượng của sóng cơ | `bai-giang/vl11-bai09.js` | 25 |
| 11 | Bài 10. Thực hành: Đo tần số của sóng âm | `bai-giang/vl11-bai10.js` | 26 |
| 11 | Bài 11. Sóng điện từ | `bai-giang/vl11-bai11.js` | 26 |
| 11 | Bài 12. Giao thoa sóng | `bai-giang/vl11-bai12.js` | 24 |
| 11 | Bài 13. Sóng dừng | `bai-giang/vl11-bai13.js` | 26 |
| 11 | Bài 14. Bài tập về sóng | `bai-giang/vl11-bai14.js` | 24 |
| 11 | Bài 15. Thực hành: Đo tốc độ truyền âm | `bai-giang/vl11-bai15.js` | 26 |
| 11 | Bài 16. Lực tương tác giữa các điện tích | `bai-giang/vl11-bai16.js` | 27 |
| 11 | Bài 17. Khái niệm điện trường | `bai-giang/vl11-bai17.js` | 28 |
| 11 | Bài 18. Điện trường đều | `bai-giang/vl11-bai18.js` | 24 |
| 11 | Bài 19. Thế năng điện | `bai-giang/vl11-bai19.js` | 26 |
| 11 | Bài 20. Điện thế | `bai-giang/vl11-bai20.js` | 24 |
| 11 | Bài 21. Tụ điện | `bai-giang/vl11-bai21.js` | 28 |
| 11 | Bài 22. Cường độ dòng điện | `bai-giang/vl11-bai22.js` | 23 |
| 11 | Bài 23. Điện trở. Định luật Ohm | `bai-giang/vl11-bai23.js` | 24 |
| 11 | Bài 24. Nguồn điện | `bai-giang/vl11-bai24.js` | 25 |
| 11 | Bài 25. Năng lượng và công suất điện | `bai-giang/vl11-bai25.js` | 24 |
| 11 | Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá | `bai-giang/vl11-bai26.js` | 25 |
| 12 | Bài 1. Cấu trúc của chất. Sự chuyển thể | `bai-giang/vl12-bai01.js` | 29 |
| 12 | Bài 2. Nội năng. Định luật I của nhiệt động lực học | `bai-giang/vl12-bai02.js` | 27 |
| 12 | Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế | `bai-giang/vl12-bai03.js` | 26 |
| 12 | Bài 4. Nhiệt dung riêng | `bai-giang/vl12-bai04.js` | 24 |
| 12 | Bài 5. Nhiệt nóng chảy riêng | `bai-giang/vl12-bai05.js` | 24 |
| 12 | Bài 6. Nhiệt hoá hơi riêng | `bai-giang/vl12-bai06.js` | 24 |
| 12 | Bài 7. Bài tập về vật lí nhiệt | `bai-giang/vl12-bai07.js` | 23 |
| 12 | Bài 8. Mô hình động học phân tử chất khí | `bai-giang/vl12-bai08.js` | 22 |
| 12 | Bài 9. Định luật Boyle | `bai-giang/vl12-bai09.js` | 26 |
| 12 | Bài 10. Định luật Charles | `bai-giang/vl12-bai10.js` | 26 |
| 12 | Bài 11. Phương trình trạng thái của khí lí tưởng | `bai-giang/vl12-bai11.js` | 24 |
| 12 | Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ | `bai-giang/vl12-bai12.js` | 27 |
| 12 | Bài 13. Bài tập về khí lí tưởng | `bai-giang/vl12-bai13.js` | 23 |
| 12 | Bài 14. Từ trường | `bai-giang/vl12-bai14.js` | 23 |
| 12 | Bài 15. Lực từ tác dụng lên đoạn dây dẫn mang dòng điện. Cảm ứng từ | `bai-giang/vl12-bai15.js` | 26 |
| 12 | Bài 16. Từ thông. Hiện tượng cảm ứng điện từ | `bai-giang/vl12-bai16.js` | 30 |
| 12 | Bài 17. Máy phát điện xoay chiều | `bai-giang/vl12-bai17.js` | 26 |
| 12 | Bài 18. Ứng dụng hiện tượng cảm ứng điện từ | `bai-giang/vl12-bai18.js` | 19 |
| 12 | Bài 19. Điện từ trường. Mô hình sóng điện từ | `bai-giang/vl12-bai19.js` | 21 |
| 12 | Bài 20. Bài tập về từ trường | `bai-giang/vl12-bai20.js` | 21 |
| 12 | Bài 21. Cấu trúc hạt nhân | `bai-giang/vl12-bai21.js` | 19 |
| 12 | Bài 22. Phản ứng hạt nhân và năng lượng liên kết | `bai-giang/vl12-bai22.js` | 26 |
| 12 | Bài 23. Hiện tượng phóng xạ | `bai-giang/vl12-bai23.js` | 34 |
| 12 | Bài 24. Công nghiệp hạt nhân | `bai-giang/vl12-bai24.js` | 23 |
| 12 | Bài 25. Bài tập về vật lí hạt nhân | `bai-giang/vl12-bai25.js` | 25 |

Mọi bài có slide cuối “Cảm ơn các em!” và dòng `tomTat` trỏ tới trang tóm tắt (bai/*.json), như bài Tin học. Vật lí 11 (26 bài) soạn từ giáo án tích hợp AI + năng lực số của thầy, phân phối chương trình của trường và tài liệu tập huấn dạy học bằng tiếng Anh (Tập 2 Lớp 11), vì không có bản PowerPoint đọc được; nguồn của từng phần ghi ở đầu mỗi tệp. Word KHBD và phiếu học sinh ở `bai-giang/khbd/vl11-baiNN*.docx`.

## Bài chưa đối chiếu được đúng tệp PowerPoint trong thư mục LÝ 10

Các tệp quá lớn (60–140 MB) không đọc được chữ. Đã soạn theo nguồn khác của thầy, ghi rõ ở đầu tệp:
- Bài 1, 14, 18: dùng bản PowerPoint cùng bài của thầy (bản cũ hơn, nhẹ hơn) trên Drive.
- Bài 10, 26: soạn theo SGK và phụ lục (chưa đối chiếu PowerPoint).
- Bài 12, 24: soạn theo kế hoạch bài dạy (.docx) của thầy, SGK và phụ lục.
- Bài 19, 28: thư mục LÝ 10 không có PowerPoint. Bài 19 dùng bản "Bai 19 - Lực cản và lực nâng.pptx" tìm được ở thư mục khác; Bài 28 soạn theo SGK và phụ lục.
- Bài 16: tệp .ppt cũ, đã chuyển định dạng để đọc.


## Vật lí 12: bài chưa đối chiếu được PowerPoint

- Bài 6 (Nhiệt hoá hơi riêng): các tệp PowerPoint đọc ra rỗng; soạn theo SGK, phụ lục và giáo án Word của thầy.
- Bài 14 (Từ trường), Bài 21 (Cấu trúc hạt nhân): tệp quá lớn, không đọc được; soạn theo SGK, phụ lục và trang bài học.
- Bài 16: chỉ đọc được bộ KGV; bộ PPTVL 12 đọc ra rỗng.
- Bài 7: chỉ có bộ KGV.
