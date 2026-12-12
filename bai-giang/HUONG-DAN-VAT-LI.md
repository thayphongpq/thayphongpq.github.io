# Bài giảng song ngữ Vật lí 10, 12 – bài nào ở tệp nào, sửa ở đâu

Khi thầy muốn chỉnh, chỉ cần nói "Lí 10 Bài 14, slide về ..., sửa ..." là tìm đúng tệp.

## Quy ước tên tệp

| Phần | Tệp | Sửa gì ở đây |
|---|---|---|
| Nội dung slide | `bai-giang/vl10-baiNN.js`, `bai-giang/vl12-baiNN.js` (NN luôn 2 chữ số) | Chữ, công thức, câu hỏi, trò chơi, lời giảng, mẹo dạy |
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

## Danh sách bài (cập nhật 12/12/2026)

| Lớp | Bài | Tệp | Số slide |
|---|---|---|---|
| 10 | Bài 1. Làm quen với Vật lí | `bai-giang/vl10-bai01.js` | 22 |
| 10 | Bài 2. Các quy tắc an toàn trong phòng thực hành Vật lí | `bai-giang/vl10-bai02.js` | 16 |
| 10 | Bài 3. Thực hành tính sai số trong phép đo. Ghi kết quả đo | `bai-giang/vl10-bai03.js` | 19 |
| 10 | Bài 4. Độ dịch chuyển và quãng đường đi được | `bai-giang/vl10-bai04.js` | 24 |
| 10 | Bài 5. Tốc độ và vận tốc | `bai-giang/vl10-bai05.js` | 28 |
| 10 | Bài 6. Thực hành: Đo tốc độ của vật chuyển động | `bai-giang/vl10-bai06.js` | 23 |
| 10 | Bài 7. Đồ thị độ dịch chuyển – thời gian | `bai-giang/vl10-bai07.js` | 19 |
| 10 | Bài 8. Chuyển động biến đổi. Gia tốc | `bai-giang/vl10-bai08.js` | 20 |
| 10 | Bài 9. Chuyển động thẳng biến đổi đều | `bai-giang/vl10-bai09.js` | 21 |
| 10 | Bài 10. Sự rơi tự do | `bai-giang/vl10-bai10.js` | 16 |
| 10 | Bài 11. Thực hành: Đo gia tốc rơi tự do | `bai-giang/vl10-bai11.js` | 20 |
| 10 | Bài 12. Chuyển động ném | `bai-giang/vl10-bai12.js` | 23 |
| 10 | Bài 13. Tổng hợp và phân tích lực. Cân bằng lực | `bai-giang/vl10-bai13.js` | 19 |
| 10 | Bài 14. Định luật 1 Newton | `bai-giang/vl10-bai14.js` | 22 |
| 10 | Bài 15. Định luật 2 Newton | `bai-giang/vl10-bai15.js` | 23 |
| 10 | Bài 16. Định luật 3 Newton | `bai-giang/vl10-bai16.js` | 18 |
| 10 | Bài 17. Trọng lực và lực căng | `bai-giang/vl10-bai17.js` | 25 |
| 10 | Bài 18. Lực ma sát | `bai-giang/vl10-bai18.js` | 23 |
| 10 | Bài 19. Lực cản và lực nâng | `bai-giang/vl10-bai19.js` | 22 |
| 10 | Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học | `bai-giang/vl10-bai20.js` | 20 |
| 10 | Bài 21. Moment lực. Cân bằng của vật rắn | `bai-giang/vl10-bai21.js` | 21 |
| 10 | Bài 22. Thực hành: Tổng hợp lực | `bai-giang/vl10-bai22.js` | 20 |
| 10 | Bài 23. Năng lượng. Công cơ học | `bai-giang/vl10-bai23.js` | 24 |
| 10 | Bài 24. Công suất | `bai-giang/vl10-bai24.js` | 20 |
| 10 | Bài 25. Động năng, thế năng | `bai-giang/vl10-bai25.js` | 22 |
| 10 | Bài 26. Cơ năng và định luật bảo toàn cơ năng | `bai-giang/vl10-bai26.js` | 22 |
| 10 | Bài 27. Hiệu suất | `bai-giang/vl10-bai27.js` | 21 |
| 10 | Bài 28. Động lượng | `bai-giang/vl10-bai28.js` | 22 |
| 10 | Bài 29. Định luật bảo toàn động lượng | `bai-giang/vl10-bai29.js` | 21 |
| 10 | Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm | `bai-giang/vl10-bai30.js` | 21 |
| 10 | Bài 31. Động học của chuyển động tròn đều | `bai-giang/vl10-bai31.js` | 21 |
| 10 | Bài 32. Lực hướng tâm và gia tốc hướng tâm | `bai-giang/vl10-bai32.js` | 23 |
| 10 | Bài 33. Biến dạng của vật rắn | `bai-giang/vl10-bai33.js` | 24 |
| 10 | Bài 34. Khối lượng riêng. Áp suất chất lỏng | `bai-giang/vl10-bai34.js` | 24 |
| 12 | Bài 1. Cấu trúc của chất. Sự chuyển thể | `bai-giang/vl12-bai01.js` | 27 |

Vật lí 12 Bài 2–25 đang soạn tiếp. Vật lí 11 chờ thầy gửi bài giảng PowerPoint.

## Bài chưa đối chiếu được đúng tệp PowerPoint trong thư mục LÝ 10

Các tệp quá lớn (60–140 MB) không đọc được chữ. Đã soạn theo nguồn khác của thầy, ghi rõ ở đầu tệp:
- Bài 1, 14, 18: dùng bản PowerPoint cùng bài của thầy (bản cũ hơn, nhẹ hơn) trên Drive.
- Bài 10, 26: soạn theo SGK và phụ lục (chưa đối chiếu PowerPoint).
- Bài 12, 24: soạn theo kế hoạch bài dạy (.docx) của thầy, SGK và phụ lục.
- Bài 19, 28: thư mục LÝ 10 không có PowerPoint. Bài 19 dùng bản "Bai 19 - Lực cản và lực nâng.pptx" tìm được ở thư mục khác; Bài 28 soạn theo SGK và phụ lục.
- Bài 16: tệp .ppt cũ, đã chuyển định dạng để đọc.
