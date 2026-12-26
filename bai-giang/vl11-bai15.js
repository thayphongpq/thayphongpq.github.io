/* Bài giảng song ngữ – Vật lí 11 – Bài 15. Thực hành: Đo tốc độ truyền âm
   NGUỒN ĐÃ ĐỐI CHIẾU:
   - PowerPoint của thầy Lâm Thế Phong: "VL11 Bài 15. Thực hành đo tốc độ truyền âm.pptx" (Drive, 1,6 MB) – đã đọc phần chữ
     (10 slide): Khởi động (câu hỏi mở bài SGK); I. Dụng cụ thí nghiệm (máy phát tần số, bộ thí nghiệm đo tốc độ truyền âm);
     II. Thiết kế phương án (lắp ống trụ lồng pit-tông lên giá, ghép loa sát đầu dưới; có thể dùng âm thoa thay loa;
     3 câu hỏi a, b, c); III. Tiến hành (3 bước, tần số 500 Hz, đo l₁, l₂ mỗi vị trí 3 lần); IV. Kết quả (Bảng 15.1);
     link mẫu báo cáo thực hành (rút gọn bom.so – không chép vào bài, thầy tự phát mẫu). Hình trong PowerPoint bị mất khi đọc → vẽ lại SVG.
     PowerPoint không có trò chơi, đáp án câu hỏi thiết kế, xử lí số liệu chi tiết, luyện tập, vận dụng → soạn thêm theo SGK, phụ lục.
   - SGK Vật lí 11 trang 58–59 (chữ OCR): câu mở bài, mục I (5 dụng cụ (1)–(5), Hình 15.1), mục II (3 câu hỏi), mục III
     (3 bước), mục IV (Bảng 15.1: chiều dài cột không khí khi âm to nhất (mm), lần 1–3, giá trị trung bình, sai số; xử lí kết quả
     a–d: d = l₂ − l₁, v = λf = 2df, sai số, giải thích vì sao không dùng riêng l₁ hay l₂), Em đã học, Em có thể (đàn K'lông pút),
     Em có biết (Bảng 15.2 tốc độ âm: không khí 340, nước 1 500, gỗ 3 400, thuỷ tinh 5 500, thép 6 100 m/s).
   - Phụ lục III Vật lí 11: Bài 15 – 2 tiết, tuần 16, 17, phòng thực hành; thiết bị: KHBD, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ;
     năng lực số 1.3.NC1a (tổ chức, lưu trữ, truy xuất số liệu tần số, bước sóng từ thí nghiệm cộng hưởng âm để tính tốc độ truyền âm),
     5.1.NC1a (vấn đề kĩ thuật khi vận hành thiết bị đo: nhiễu âm, lỗi cảm biến, máy phát tần số), 5.2.NC1b (thiết bị thực hành hiện đại,
     công cụ số thu thập số liệu, tính sai số thay phương pháp thủ công); mục tiêu AI: quy trình xử lí dữ liệu tự động (lọc nhiễu,
     xác định đỉnh sóng) trong ứng dụng đo đạc tương đương các bước huấn luyện, đánh giá của AI; khung 3439: NLc (quy trình của ứng dụng
     đo tốc độ âm: micro thu tín hiệu → thuật toán tính thời gian trễ → xuất vận tốc), NLd (kiểm thử, điều chỉnh tham số đầu vào như
     khoảng cách nguồn âm để tối ưu độ chính xác).
   - Yêu cầu cần đạt (CT GDPT 2018 – Vật lí 11, Phụ lục I): thực hiện thí nghiệm đo được tốc độ truyền âm (thiết kế/lựa chọn phương án
     và thực hiện); năng lực thực nghiệm, xử lí sai số; phẩm chất chăm học, trách nhiệm, trung thực.
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh – Tập 2, Lớp 11 (Bộ GD&ĐT), "Lesson 15 – Measuring speed of sound in air": có bản
     tiếng Anh (Apparatus, Experimental Setup, câu hỏi a–c, Procedure, Table 15.1, Analysis a–d) nhưng KHÔNG có bảng từ vựng cho
     Lesson 15 → bảng từ (slide 4, khbd.clil.tuVung) do tổ tự soạn theo mẫu bảng của Bộ; câu lệnh tiếng Anh các bước lấy theo bản của Bộ.
     Bài tập E3 của tài liệu (ống cộng hưởng, âm thoa 512 Hz, 16,0 cm và 49,5 cm) dùng ở slide 17 và phiếu bài tập (đáp số tính lại).
   - Trang tóm tắt bai/vl11-b15-thuc-hanh-toc-do-am.json (tên tiếng Anh, thuật ngữ, nguyên tắc sóng dừng l = (2n + 1)λ/4,
     số liệu mẫu 500 Hz: l₁ = 168/170/169 mm, l₂ = 510/512/511 mm → v = 342 ± 2 m/s, câu hỏi tự kiểm tra).
   Hình (thư mục vl11-bai15/, tự vẽ): bo-thi-nghiem.svg (bộ thí nghiệm, số (1)–(5) như SGK Hình 15.1), song-dung-cot-khi.svg
   (sóng dừng trong cột khí ở hai vị trí âm to nhất: l₁ ≈ λ/4, l₂ ≈ 3λ/4, d = λ/2).
   ĐÃ BỎ / ĐÃ SỬA:
   - PowerPoint ghi "Âm thah truyền trong một moi trường", "ổng thuỷ tinh", "pít-tông" → sửa theo SGK: "Âm thanh", "môi trường",
     "ống", "pit-tông"; PowerPoint gọi là "ống thuỷ tinh", SGK ghi "ống trụ bằng thuỷ tinh hữu cơ" → dùng cách gọi của SGK.
   - Slide cuối PowerPoint ghi "III. KẾT QUẢ THÍ NGHIỆM" (đúng ra là IV) → dùng IV như SGK.
   THẦY CẦN XEM LẠI:
   - Số liệu ở slide 16 là SỐ LIỆU MINH HOẠ (khớp trang tóm tắt), không phải số liệu SGK; sai số chỉ tính phần ngẫu nhiên (bỏ qua sai
     số dụng cụ của thước) như trang tóm tắt. Số liệu "ứng dụng đo tốc độ âm" ở slide 20 cũng là số liệu minh hoạ.
   - Slide 22: chiều dài ống cho nốt La, Đô tính theo mô hình ống MỘT ĐẦU KÍN (l = λ/4, v = 340 m/s, bỏ qua hiệu chỉnh đầu ống);
     ống của đàn K'lông pút thật có thể khác (cách thổi/vỗ, hai đầu hở…) – thầy chỉnh theo cách làm của trường.
   - Video slide 13 (kênh UniServeScienceVIDEO) chỉ kiểm tra được tiêu đề và kênh qua oEmbed – thầy xem trước để chọn đoạn.
   - Bộ thí nghiệm của trường có thể đặt ống thẳng đứng (loa ở đầu dưới, như SGK) hoặc nằm ngang; thước có thể chia mm hoặc cm.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến (mỗi tiết các slide chính ≈ 45 phút).
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Soạn 14/12/2026 theo hướng dẫn bài giảng song ngữ VL11 (cùng cấu trúc với VL10, VL12 và vl11-bai10): 26 slide, 2 tiết, khbd + clil đầy đủ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (5'), HĐ2.1. (17'), HĐ2.2. (23'), HĐ2.3. (22'), HĐ3.1. (10'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai15",
 "tomTat": "../#/bai/bai-15-thuc-hanh-do-toc-do-truyen-am",
 "tieuDe": {
  "vi": "Bài 15. Thực hành: Đo tốc độ truyền âm",
  "en": "Lesson 15. Practical: measuring the speed of sound"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 16, 17 theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu chiếu video, mô phỏng (slide 13).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the video and simulation (slide 13)."
    },
    {
     "vi": "Mỗi nhóm một bộ thí nghiệm đo tốc độ truyền âm (Hình 15.1): ống trụ thuỷ tinh hữu cơ có thước chia 0 – 660 mm, pit-tông có vạch dấu nối dây kéo và ròng rọc, máy phát tần số, loa nhỏ, giá đỡ; có thể thay loa bằng âm thoa (ghi rõ tần số) và búa cao su.",
     "en": "One set per group (Figure 15.1): an acrylic tube with a 0 – 660 mm scale, a piston with a marker line on a string and pulley, a signal generator, a small loudspeaker and a stand; a tuning fork (frequency marked) and a rubber mallet can replace the loudspeaker."
    },
    {
     "vi": "Mẫu báo cáo thực hành, Bảng 15.1 in sẵn; tệp bảng tính mẫu; phiếu từ vựng, phiếu bài tập (nút “Phiếu cho học sinh”).",
     "en": "Lab report forms, printed Table 15.1; a sample spreadsheet file; vocabulary list and worksheet (the “Student worksheets” button)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, máy tính cầm tay, vở ghi, giấy nháp.",
     "en": "Physics 11 textbook, calculator, notebook, scrap paper."
    },
    {
     "vi": "Ôn Bài 8 (v = λf), Bài 13 (sóng dừng: nút, bụng, điều kiện có sóng dừng) và cách tính sai số (Vật lí 10, Bài 3); đọc trước Bài 15; mỗi nhóm một điện thoại có ứng dụng phát tần số nếu được phép.",
     "en": "Review Lesson 8 (v = λf), Lesson 13 (standing waves: nodes, antinodes, conditions) and measurement errors (Physics 10, Lesson 3); read Lesson 15; one phone with a tone-generator app per group, if allowed."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2), câu lệnh thí nghiệm bằng tiếng Anh (theo bản tiếng Anh Lesson 15 của Bộ) và một phần phiếu bài tập tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài lệnh thí nghiệm tiếng Anh. Lớp khá: Mức 3 – nhóm đọc các bước bằng tiếng Anh, viết phần nhận xét của báo cáo bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2), lab instructions in English (from the English version of Lesson 15) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English lab instructions. Stronger classes: Level 3 – groups read the steps in English and write the evaluation of the lab report in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT, Tập 2 – Lớp 11); Lesson 15 trong tài liệu không có bảng từ, các từ lấy từ bản tiếng Anh của bài (acrylic tube, piston, string and pulley, signal generator, loudspeaker, air column, maximum loudness…) và Bài 13 (standing wave, node, antinode).",
   "tuVung": [
    {
     "tu": "speed of sound",
     "am": "/spiːd əv saʊnd/",
     "nghia": "tốc độ truyền âm",
     "cau": "The speed of sound in air is about 340 metres per second."
    },
    {
     "tu": "air column",
     "am": "/eə ˈkɒləm/",
     "nghia": "cột không khí",
     "cau": "Measure the length of the air column when the sound is loudest."
    },
    {
     "tu": "piston",
     "am": "/ˈpɪstən/",
     "nghia": "pit-tông",
     "cau": "Pull the string to move the piston slowly along the tube."
    },
    {
     "tu": "signal generator",
     "am": "/ˈsɪɡnəl ˈdʒenəreɪtə(r)/",
     "nghia": "máy phát tần số",
     "cau": "Set the frequency of the signal generator to 500 Hz."
    },
    {
     "tu": "loudspeaker",
     "am": "/ˌlaʊdˈspiːkə(r)/",
     "nghia": "loa",
     "cau": "The loudspeaker is placed at the open end of the tube."
    },
    {
     "tu": "standing wave",
     "am": "/ˈstændɪŋ weɪv/",
     "nghia": "sóng dừng",
     "cau": "A standing wave forms when the reflected wave meets the incoming wave."
    },
    {
     "tu": "node",
     "am": "/nəʊd/",
     "nghia": "nút sóng",
     "cau": "There is always a node at the surface of the piston."
    },
    {
     "tu": "antinode",
     "am": "/ˈæntinəʊd/",
     "nghia": "bụng sóng",
     "cau": "There is an antinode near the open end of the tube."
    },
    {
     "tu": "resonance",
     "am": "/ˈrezənəns/",
     "nghia": "cộng hưởng",
     "cau": "At resonance the air column vibrates strongly and the sound is loudest."
    },
    {
     "tu": "wavelength",
     "am": "/ˈweɪvleŋθ/",
     "nghia": "bước sóng",
     "cau": "Two successive loudest positions are half a wavelength apart."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Đưa và làm theo lệnh thí nghiệm (trình tự các bước)",
       "en": "Giving and following lab instructions (sequencing)"
      },
      "mau": [
       "First, set the signal generator to 500 Hz. Next, pull the string slowly. Then stop when the sound is loudest.",
       "Read the position of the marker line at eye level and record it in Table 15.1."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hiện tượng và giải thích bằng sóng dừng",
       "en": "Describing what happens and explaining it with standing waves"
      },
      "mau": [
       "As the piston moves, the sound gets louder and quieter in turn.",
       "The sound is loudest because a standing wave forms in the air column."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả đo có đơn vị và sai số",
       "en": "Reporting a measurement with its unit and uncertainty"
      },
      "mau": [
       "The mean length of the first air column is … millimetres.",
       "The speed of sound is … plus or minus … metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, đánh giá kết quả và giải thích sai số",
       "en": "Comparing, evaluating and explaining errors"
      },
      "mau": [
       "Our value is close to 340 metres per second.",
       "We used the difference l₂ − l₁ because the antinode is slightly outside the tube."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên dụng cụ, đọc các bước cho nhóm, mô tả “louder – quieter”, đọc vị trí pit-tông, đọc kết quả v ± Δv, nêu nguồn sai số và cách khắc phục sự cố, trả lời phiếu ra lớp.",
     "en": "Ss use English when they name the apparatus, read the steps to their group, describe “louder – quieter”, read the piston positions, read out v ± Δv, give sources of error and ways to fix problems, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Sóng dừng trong cột khí một đầu kín (nút ở pit-tông), một đầu hở (bụng gần loa): l = (2n + 1)λ/4; hai vị trí âm to nhất liên tiếp cách nhau d = λ/2; v = λf = 2df; sai số δv = δd + δf.",
     "en": "Standing waves in an air column closed at one end (node at the piston) and open at the other (antinode near the loudspeaker): l = (2n + 1)λ/4; two successive loudest positions are d = λ/2 apart; v = λf = 2df; δv = δd + δf."
    },
    "communication": {
     "vi": "Dùng từ khoá và lệnh thí nghiệm tiếng Anh khi làm việc nhóm; đọc kết quả có đơn vị và sai số; trình bày phương án theo mẫu câu.",
     "en": "Use the key words and English lab instructions in group work; read results with units and uncertainties; present the method with the sentence frames."
    },
    "cognition": {
     "vi": "Liên hệ độ to của âm với sóng dừng, suy ra cách đo bước sóng; vận hành thiết bị, xử lí số liệu, giải thích vì sao dùng hiệu l₂ − l₁; đánh giá độ tin cậy, khắc phục sự cố.",
     "en": "Link the loudness to standing waves and work out how to measure the wavelength; operate the equipment, process data, explain why l₂ − l₁ is used; judge reliability and fix problems."
    },
    "culture": {
     "vi": "Trung thực với số liệu, bảo quản thiết bị dùng chung; nhạc cụ hơi dân tộc (đàn K'lông pút của Tây Nguyên), tốc độ âm trong các môi trường.",
     "en": "Honesty with data and care of shared equipment; Vietnamese wind instruments (the K'long put of the Central Highlands) and the speed of sound in different media."
    }
   },
   "phieu": {
    "tomTat": [
     "A loudspeaker sends sound into a tube. The sound is reflected at the piston and a standing wave can form in the air column.",
     "The piston is a closed end (a node); the end near the loudspeaker is open (an antinode). The sound is loudest when l = (2n + 1)λ/4.",
     "Two successive loudest positions of the piston are half a wavelength apart: d = l₂ − l₁ = λ/2, so λ = 2d and v = λf = 2df.",
     "Take three readings of each position, find the means and the errors: Δd = Δl₁ + Δl₂, δv = δd + δf, Δv = δv · v̄. Write v = v̄ ± Δv."
    ],
    "viDu": {
     "de": "A signal generator is set to 600 ± 1 Hz. The first loudest position is read as 14.0, 14.2 and 14.1 cm; the second as 42.6, 42.8 and 42.7 cm. Find the speed of sound and its uncertainty (ignore the instrument error of the scale).",
     "buoc": [
      "Step 1 – Means and errors: l̄₁ = 14.1 cm, Δl₁ = (0.1 + 0.1 + 0)/3 ≈ 0.07 cm; l̄₂ = 42.7 cm, Δl₂ ≈ 0.07 cm.",
      "Step 2 – Distance and speed: d = 42.7 − 14.1 = 28.6 cm = 0.286 m; λ = 2d = 0.572 m; v̄ = λf = 0.572 × 600 ≈ 343 m/s.",
      "Step 3 – Uncertainty: Δd ≈ 0.13 cm, δd = 0.13/28.6 ≈ 0.47%; δf = 1/600 ≈ 0.17%; δv ≈ 0.64%; Δv ≈ 0.0064 × 343 ≈ 2 m/s. So v = 343 ± 2 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In the resonance tube, what is there at the surface of the piston?",
      "chon": [
       "An antinode",
       "A node",
       "A compression only",
       "No wave at all"
      ],
      "dung": 1,
      "dap": "B. The piston is a closed end, so the air cannot move there: it is a node."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "air column",
        "cột không khí"
       ],
       [
        "signal generator",
        "máy phát tần số"
       ],
       [
        "antinode",
        "bụng sóng"
       ],
       [
        "resonance",
        "cộng hưởng"
       ]
      ],
      "dap": "1 – cột không khí; 2 – máy phát tần số; 3 – bụng sóng; 4 – cộng hưởng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with pull, set or record: First, ______ the signal generator to 500 Hz. Then ______ the string slowly until the sound is loudest. Finally, ______ the length of the air column in Table 15.1.",
      "dap": "set; pull; record."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "As the piston moves away from the loudspeaker, the sound gets louder and quieter in turn.",
        "dung": true
       },
       {
        "en": "Two successive loudest positions of the piston are one wavelength apart.",
        "dung": false
       },
       {
        "en": "If the frequency is increased, the distance between two loudest positions becomes smaller.",
        "dung": true
       },
       {
        "en": "The first loudest length l₁ is exactly equal to a quarter of the wavelength.",
        "dung": false
       }
      ],
      "dap": "a True. b False: they are half a wavelength apart. c True: d = v/(2f). d False: the antinode is slightly outside the open end, so l₁ is a little shorter than λ/4."
     },
     {
      "loai": "tinh",
      "de": "A 440 Hz tuning fork is used (ignore the error of f). l₁ = 18.6, 18.8, 18.7 cm and l₂ = 57.8, 58.0, 57.9 cm. Find the speed of sound and its uncertainty.",
      "dap": "l̄₁ = 18.7 cm, l̄₂ = 57.9 cm, d = 39.2 cm, v̄ = 2df = 2 × 0.392 × 440 ≈ 345 m/s. Δl₁ = Δl₂ ≈ 0.067 cm, Δd ≈ 0.13 cm, δv = δd ≈ 0.34%, Δv ≈ 1 m/s. v = 345 ± 1 m/s."
     },
     {
      "loai": "tinh",
      "de": "In a resonance-tube experiment with a 512 Hz tuning fork, the first two loudest positions are at air-column lengths of 16.0 cm and 49.5 cm. Calculate the speed of sound and the end correction.",
      "dap": "λ/2 = 49.5 − 16.0 = 33.5 cm, λ = 67.0 cm, v = λf = 0.670 × 512 ≈ 343 m/s. λ/4 = 16.75 cm, so the end correction is 16.75 − 16.0 ≈ 0.8 cm."
     },
     {
      "loai": "giaiThich",
      "de": "A student calculates the speed of sound from l₁ alone, using v = 4l₁f, and gets a value that is too small. Explain why, and say how the textbook method avoids this error.",
      "dap": "The antinode near the open end is slightly outside the tube, so the real quarter wavelength is l₁ + e, longer than l₁; using l₁ alone gives λ and v too small. In l₂ − l₁ the same end correction e appears in both lengths and cancels, so d = λ/2 exactly."
     }
    ],
    "nguon": "Phiếu do tổ soạn theo mẫu Worksheet trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Summary – Worked example – Questions); câu tính 512 Hz theo bài E3 của tài liệu; mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "l = (2n + 1)λ/4",
     "l equals two n plus one, times lambda over four",
     "The length of the air column when the sound is loudest (closed at one end)."
    ],
    [
     "d = l₂ − l₁ = λ/2",
     "d equals l two minus l one, which equals lambda over two",
     "Two successive loudest positions are half a wavelength apart."
    ],
    [
     "v = λf = 2df",
     "v equals lambda f, which equals two d f",
     "The speed of sound is the wavelength times the frequency."
    ],
    [
     "Δd = Δl₁ + Δl₂",
     "delta d equals delta l one plus delta l two",
     "The error of a difference is the sum of the errors."
    ],
    [
     "δv = δd + δf",
     "delta v equals delta d plus delta f",
     "The relative error of a product is the sum of the relative errors."
    ],
    [
     "342 ± 2 m/s",
     "three hundred and forty-two plus or minus two metres per second",
     "How to read a measured speed with its uncertainty."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích được vì sao âm to nhất ở một số vị trí của pit-tông (sóng dừng: nút ở pit-tông, bụng ở đầu hở); nêu được d = λ/2.",
      "en": "Explains why the sound is loudest at certain piston positions (standing wave: node at the piston, antinode at the open end); states d = λ/2."
     },
     {
      "vi": "Lắp và vận hành đúng bộ thí nghiệm, đọc đúng vị trí pit-tông; tính đúng l̄₁, l̄₂, d, v̄, Δv và ghi v = v̄ ± Δv; so sánh với khoảng 340 m/s.",
      "en": "Sets up and runs the apparatus correctly, reads the piston positions correctly; calculates l̄₁, l̄₂, d, v̄ and Δv and writes v = v̄ ± Δv; compares it with about 340 m/s."
     },
     {
      "vi": "Giải thích được vì sao dùng hiệu l₂ − l₁; nêu được nguồn sai số và cách khắc phục sự cố.",
      "en": "Explains why the difference l₂ − l₁ is used; gives sources of error and ways to fix problems."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Gọi đúng tên dụng cụ: tube, piston, string, pulley, signal generator, loudspeaker, stand.",
      "en": "Names the apparatus correctly: tube, piston, string, pulley, signal generator, loudspeaker, stand."
     },
     {
      "vi": "Đọc đúng “The sound is loudest because…”, “v equals … plus or minus … metres per second”.",
      "en": "Reads “The sound is loudest because…” and “v equals … plus or minus … metres per second” correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "f = 500 Hz, hai vị trí âm to nhất liên tiếp cách nhau 35 cm. Tính λ và v.",
      "en": "f = 500 Hz and two successive loudest positions are 35 cm apart. Find λ and v."
     },
     {
      "vi": "Vì sao không tính tốc độ âm từ riêng l₁?",
      "en": "Why do we not calculate the speed of sound from l₁ alone?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: air column, node, antinode.",
      "en": "Write the Vietnamese meaning of three words: air column, node, antinode."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Âm truyền nhanh đến mức nào? (5 phút)",
     "en": "Activity 1. Warm-up: how fast does sound travel? (5 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Đặt vấn đề từ thực tế",
     "en": "Posing a problem from real life"
    },
    "mucTieu": {
     "vi": "Ổn định nhóm thực hành; làm quen từ vựng; nêu vấn đề “đo tốc độ truyền âm trong không khí bằng dụng cụ thí nghiệm thế nào?”.",
     "en": "Organise lab groups; meet the key words; raise the question “how can we measure the speed of sound in air with lab equipment?”."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; bảng từ vựng; câu hỏi mở bài SGK; câu hỏi tiếng vang; ô chữ 4 hàng, từ khoá ECHO.",
     "en": "Objectives, digital skills and AI; vocabulary list; the textbook opening question; an echo question; a 4-row crossword, keyword ECHO."
    },
    "sanPham": {
     "vi": "Dự đoán của học sinh về cách đo tốc độ âm; từ khoá ECHO; công thức v = λf được nhắc lại.",
     "en": "Students' predictions of how to measure the speed of sound; the keyword ECHO; the formula v = λf recalled."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4–5 học sinh, mỗi nhóm một bộ dụng cụ, nhắc chưa bật máy phát tần số (slide 1); giới thiệu mục tiêu và năng lực số (slide 2–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4); nêu câu hỏi mở bài và câu hỏi tiếng vang (slide 5); tổ chức ô chữ (slide 6).",
      "en": "T divides the class into groups of 4–5, one set per group, and reminds Ss not to switch on the signal generator yet (slide 1); T introduces the objectives and digital skills (slides 2–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T asks the opening question and the echo question (slide 5); T runs the crossword (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we are in the lab. We will measure the speed of sound in air.",
        "Chào cả lớp. Hôm nay chúng ta ở phòng thực hành. Chúng ta sẽ đo tốc độ truyền âm trong không khí."
       ],
       [
        "Please do not switch on the signal generator until I tell you.",
        "Các em chưa bật máy phát tần số cho đến khi thầy/cô hướng dẫn."
       ],
       [
        "Sound is very fast. How can we measure its speed in a small lab?",
        "Âm thanh rất nhanh. Làm sao đo tốc độ của nó trong phòng thí nghiệm nhỏ?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; thảo luận cặp đôi câu hỏi mở bài, tính khoảng cách vách núi; các nhóm chọn hàng ô chữ, trả lời bằng tiếng Anh.",
      "en": "Ss read the vocabulary list and repeat after T; they discuss the opening question in pairs and work out the distance to the cliff; groups choose rows of the crossword and answer in English.",
      "noi": [
       [
        "Listen and repeat: piston, resonance, antinode.",
        "Nghe và nhắc lại: piston, resonance, antinode."
       ],
       [
        "Each group chooses a row. Spell the word, please.",
        "Mỗi nhóm chọn một hàng. Em đánh vần từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài học sinh nêu dự đoán (đo thời gian tiếng vang, dùng hai micro, đo bước sóng rồi nhân tần số…); nhóm trả lời đúng ô chữ đọc to từ khoá.",
      "en": "Some Ss give their predictions (time an echo, use two microphones, measure the wavelength and multiply by the frequency…); the group with the right answer reads the keyword aloud.",
      "noi": [
       [
        "What is your idea? What do we need to measure?",
        "Ý tưởng của em là gì? Ta cần đo những gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: trong phòng thí nghiệm, đo thời gian rất khó vì âm quá nhanh; ta đo bước sóng λ nhờ sóng dừng rồi tính v = λf.",
      "en": "T concludes: in the lab, timing is hard because sound is so fast; we measure the wavelength λ with a standing wave and calculate v = λf.",
      "noi": [
       [
        "We will not use a stopwatch. We will measure the wavelength.",
        "Ta sẽ không dùng đồng hồ bấm giây. Ta sẽ đo bước sóng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thiết kế phương án thí nghiệm (17 phút)",
     "en": "Activity 2.1. Planning the experiment (17 min)"
    },
    "slide": [
     7,
     12
    ],
    "tiet": 1,
    "phut": 17,
    "phuongPhap": {
     "vi": "Thảo luận nhóm, giải quyết vấn đề",
     "en": "Group discussion, problem solving"
    },
    "mucTieu": {
     "vi": "Nhắc lại điều kiện có sóng dừng trong ống một đầu kín, một đầu hở; nhận ra d = λ/2 giữa hai vị trí cộng hưởng liên tiếp. Liệt kê được dụng cụ; biết cách dùng máy phát tần số; thiết kế được phương án đo tốc độ truyền âm; trả lời 3 câu hỏi SGK (5.2.NC1b). Nắm được 3 bước tiến hành, cách xác định vị trí âm to nhất và quy tắc an toàn, bảo quản thiết bị.",
     "en": "Recall the condition for a standing wave in a tube closed at one end; see that two successive resonance positions are λ/2 apart. List the apparatus; know how to use the signal generator; design a method to measure the speed of sound; answer the 3 textbook questions. Know the 3 steps, how to find the loudest position, and the safety and care rules."
    },
    "noiDung": {
     "vi": "Nút ở đầu kín, bụng ở đầu hở; l = (2n + 1)λ/4; hình sóng dừng hai vị trí; câu hỏi nhanh với f = 500 Hz. 5 dụng cụ (Hình 15.1); máy phát tần số, loa, âm thoa, ứng dụng phát tần số; 3 câu hỏi thiết kế; nguyên tắc d = λ/2, v = 2df. 3 bước (SGK); mẹo tìm vị trí to nhất (kéo qua lại quanh vị trí, đọc vạch dấu ngang tầm mắt); âm lượng vừa phải, kéo dây nhẹ.",
     "en": "A node at the closed end, an antinode at the open end; l = (2n + 1)λ/4; the diagram of the two positions; a quick question with f = 500 Hz. The 5 items of apparatus (Figure 15.1); the signal generator, loudspeaker, tuning fork, tone-generator apps; the 3 design questions; the principle d = λ/2, v = 2df. The 3 steps (textbook); tips for finding the loudest position (move back and forth around it, read the marker at eye level); moderate volume, pull the string gently."
    },
    "sanPham": {
     "vi": "Học sinh vẽ được hình sóng dừng với l₁ ≈ λ/4, l₂ ≈ 3λ/4; đáp án câu hỏi nhanh (17 cm). Phương án của mỗi nhóm; câu trả lời 3 câu hỏi SGK; công thức v = 2df. Nhóm trưởng đọc lại đúng các bước; nhóm phân công nhiệm vụ cho tiết 2.",
     "en": "Ss draw the standing waves with l₁ ≈ λ/4 and l₂ ≈ 3λ/4; the answer to the quick question (17 cm). Each group's method; answers to the 3 textbook questions; the formula v = 2df. Group leaders read the steps correctly; groups share out jobs for period 2."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình sóng dừng, hỏi “Where is the node? Where is the antinode?”, giao câu hỏi nhanh. GV yêu cầu nhóm đối chiếu dụng cụ thật với danh sách (slide 8), giới thiệu máy phát tần số (slide 9); giao 3 câu hỏi thiết kế, cho nhóm thử nghe âm khi kéo pit-tông (máy phát ở âm lượng nhỏ), thảo luận 5 phút (slide 10). GV yêu cầu nhóm trưởng đọc 3 bước bằng tiếng Anh/tiếng Việt cho nhóm, phân công: 1 bạn chỉnh máy phát, 1 bạn kéo pit-tông, 1–2 bạn nghe và báo vị trí to nhất, 1 bạn đọc thước và ghi số liệu.",
      "en": "T shows the standing-wave diagram, asks “Where is the node? Where is the antinode?” and gives the quick question. T asks groups to check their apparatus against the list (slide 8) and introduces the signal generator (slide 9); T gives the 3 design questions and lets groups listen while moving the piston (low volume), 5 minutes of discussion (slide 10). T asks group leaders to read the 3 steps in English or Vietnamese and to share the jobs: one sets the generator, one pulls the piston, one or two listen and call the loudest position, one reads the scale and records.",
      "noi": [
       [
        "At the closed end there is always a node. At the open end there is an antinode.",
        "Ở đầu kín luôn là nút. Ở đầu hở là bụng."
       ],
       [
        "Check your apparatus. Is anything missing?",
        "Kiểm tra dụng cụ. Có thiếu gì không?"
       ],
       [
        "Move the piston slowly and listen. What happens to the sound?",
        "Kéo pit-tông từ từ và lắng nghe. Âm thay đổi thế nào?"
       ],
       [
        "Group leaders, read the steps to your group.",
        "Nhóm trưởng đọc các bước cho nhóm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Cá nhân vẽ lại hình vào vở, tính l₁ cho f = 500 Hz. Nhóm thử nghe, thảo luận, ghi câu trả lời; GV đi các nhóm gợi ý “Where is the node?”. Nhóm đọc, hỏi lại chỗ chưa rõ, ghi phân công vào báo cáo.",
      "en": "Each S copies the diagram and calculates l₁ for f = 500 Hz. Groups listen, discuss and write their answers; T visits the groups and prompts “Where is the node?”. Groups read, ask about unclear points and write the jobs in the report.",
      "noi": [
       [
        "Draw the two air columns in your notebook.",
        "Vẽ hai cột khí vào vở."
       ],
       [
        "Where is the node? Where is the antinode?",
        "Nút ở đâu? Bụng ở đâu?"
       ],
       [
        "Who will pull the piston?",
        "Bạn nào sẽ kéo pit-tông?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng vẽ và đọc kết quả. Hai nhóm trình bày câu trả lời a, b, c; nhóm khác nhận xét, bổ sung. GV gọi ngẫu nhiên học sinh nêu thứ tự bước và một quy tắc an toàn.",
      "en": "Two Ss draw on the board and read their answers. Two groups present their answers to a, b and c; other groups comment and add ideas. T calls random Ss to say the order of the steps and one safety rule.",
      "noi": [
       [
        "Read your answer with the unit, please.",
        "Đọc đáp án kèm đơn vị nhé."
       ],
       [
        "Group two, please answer question b.",
        "Nhóm hai trả lời câu b."
       ],
       [
        "What do we do when the sound is loudest?",
        "Khi âm to nhất ta làm gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hai vị trí âm to nhất liên tiếp cách nhau nửa bước sóng – đây là cơ sở của phép đo. GV chốt (slide 11): âm to nhất khi có sóng dừng (cộng hưởng); d = l₂ − l₁ = λ/2; cần đo l₁, l₂ và biết f; v = 2df. GV chốt các bước, nhắc để âm lượng vừa phải, không kéo dây mạnh; tiết 2 các nhóm đo.",
      "en": "T concludes: two successive loudest positions are half a wavelength apart – this is the basis of the measurement. T concludes (slide 11): the sound is loudest when there is a standing wave (resonance); d = l₂ − l₁ = λ/2; we measure l₁ and l₂ and know f; v = 2df. T sums up the steps and reminds Ss to keep the volume moderate and not to pull the string hard; in period 2 the groups measure.",
      "noi": [
       [
        "Half a wavelength between two loud positions. Remember this!",
        "Giữa hai vị trí âm to là nửa bước sóng. Nhớ nhé!"
       ],
       [
        "v equals two d f. We need d and the frequency.",
        "v bằng hai d f. Ta cần d và tần số."
       ],
       [
        "Next period, you will do the experiment.",
        "Tiết sau các em sẽ làm thí nghiệm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tiến hành đo (23 phút)",
     "en": "Activity 2.2. Taking measurements (23 min)"
    },
    "slide": [
     13,
     14
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Thực hành theo nhóm hoặc luân phiên theo trạm",
     "en": "Group practical or station rotation"
    },
    "mucTieu": {
     "vi": "Lắp ráp, vận hành bộ thí nghiệm, đo l₁, l₂ mỗi vị trí 3 lần, ghi số liệu trung thực (1.3.NC1a, 5.1.NC1a).",
     "en": "Set up and run the apparatus, measure l₁ and l₂ three times each, record data honestly."
    },
    "noiDung": {
     "vi": "Video thí nghiệm thật, mô phỏng sóng dừng trong ống (slide 13, phần thêm); Bảng 15.1.",
     "en": "A real-experiment video and a simulation of standing waves in a tube (slide 13, optional); Table 15.1."
    },
    "sanPham": {
     "vi": "Bảng 15.1 có 3 giá trị l₁, 3 giá trị l₂ của mỗi nhóm; ghi chú sự cố và cách xử lí.",
     "en": "Table 15.1 with three readings of l₁ and three of l₂ per group; notes on problems and how they were fixed."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "Nếu có mạng, GV chiếu 2 phút video (slide 13); giao nhiệm vụ đo trong 14 phút, mỗi vị trí đo 3 lần, ghi Bảng 15.1, nhập bảng tính nếu có máy (slide 14).",
      "en": "With Internet, T plays the video for 2 minutes (slide 13); groups have 14 minutes to read each position three times, fill in Table 15.1 and type the data into a spreadsheet if possible (slide 14).",
      "noi": [
       [
        "You have fourteen minutes. Three readings for each position.",
        "Các em có mười bốn phút. Mỗi vị trí đo ba lần."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lắp thiết bị, đặt máy phát 500 Hz, kéo pit-tông tìm vị trí âm to nhất lần 1, lần 2, đọc thước, ghi số liệu; GV hỗ trợ xử lí sự cố.",
      "en": "Groups set up, set the generator to 500 Hz, pull the piston to find the first and second loudest positions, read the scale and record; T helps with problems.",
      "noi": [
       [
        "Move the piston back and forth to find the loudest point.",
        "Kéo pit-tông qua lại để tìm điểm âm to nhất."
       ],
       [
        "Keep quiet while another group is listening.",
        "Giữ trật tự khi nhóm khác đang nghe."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo số liệu thô trên bảng chung của lớp.",
      "en": "Groups write their raw data on the class board.",
      "noi": [
       [
        "Write your readings on the board.",
        "Ghi số đo của nhóm lên bảng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét thao tác, nêu sự cố hay gặp; chuyển sang xử lí số liệu.",
      "en": "T comments on the work, mentions common problems and moves on to data processing.",
      "noi": [
       [
        "Good work. Now let's process the data.",
        "Làm tốt lắm. Giờ ta xử lí số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Xử lí số liệu, đánh giá kết quả (22 phút)",
     "en": "Activity 2.3. Processing data and judging the results (22 min)"
    },
    "slide": [
     15,
     20
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Tính toán theo nhóm, so sánh kết quả",
     "en": "Calculating in groups, comparing results"
    },
    "mucTieu": {
     "vi": "Tính được l̄₁, l̄₂, d, v̄ và sai số; ghi v = v̄ ± Δv; giải thích vì sao dùng l₂ − l₁; hoàn thành báo cáo. Tổ chức số liệu trên bảng tính (1.3.NC1a); xử lí sự cố kĩ thuật (5.1.NC1a); dùng ứng dụng phát tần số (5.2.NC1b); trình bày quy trình micro → thời gian trễ → vận tốc, kiểm thử tham số khoảng cách (NLc, NLd).",
     "en": "Calculate l̄₁, l̄₂, d, v̄ and the uncertainty; write v = v̄ ± Δv; explain why l₂ − l₁ is used; complete the lab report. Organise data in a spreadsheet; fix technical problems; use tone-generator apps; describe the process microphone → time delay → speed and test the distance setting (NLc, NLd)."
    },
    "noiDung": {
     "vi": "Công thức trung bình, sai số; δv = δd + δf; ví dụ số liệu minh hoạ 500 Hz; hiệu chỉnh đầu ống (bài E3 của Bộ); mẫu báo cáo. Bảng tính 5 cột; bảng sự cố – cách khắc phục; ứng dụng đo tốc độ âm bằng hai micro; bảng kết quả minh hoạ ở 3 khoảng cách (làm trên giấy, không cần mạng).",
     "en": "Means and errors; δv = δd + δf; a worked example with sample data at 500 Hz; the end correction (exercise E3); the report template. A 5-column spreadsheet; a problem–solution table; a speed-of-sound app with two microphones; sample results at 3 distances (on paper, no Internet needed)."
    },
    "sanPham": {
     "vi": "Kết quả v = v̄ ± Δv của mỗi nhóm; câu trả lời câu d SGK; phần nhận xét trong báo cáo. Bảng tính (hoặc bảng giấy) có công thức; nhận xét của nhóm về khoảng cách tối ưu.",
     "en": "Each group's result v = v̄ ± Δv; the answer to textbook question d; the evaluation part of the report. A spreadsheet (or a paper table) with formulas; each group's conclusion about the best distance."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn công thức (slide 15), làm mẫu với số liệu minh hoạ (slide 16), đặt câu hỏi d và phân tích bài 512 Hz (slide 17), giao nhóm xử lí số liệu của mình, viết nhận xét (slide 18). GV chiếu bảng tính mẫu và bảng sự cố (slide 19); giao nhóm tính v ở 3 khoảng cách và chọn khoảng cách tốt nhất trong 3 phút (slide 20).",
      "en": "T explains the formulas (slide 15), works through the sample data (slide 16), asks question d and analyses the 512 Hz example (slide 17), then asks groups to process their own data and write an evaluation (slide 18). T shows the sample spreadsheet and the problem table (slide 19); groups calculate v at 3 distances and choose the best distance in 3 minutes (slide 20).",
      "noi": [
       [
        "Use your own data. Find the mean lengths first.",
        "Dùng số liệu của nhóm. Tìm chiều dài trung bình trước."
       ],
       [
        "Calculate v for each distance. Which distance gives the best result?",
        "Tính v cho mỗi khoảng cách. Khoảng cách nào cho kết quả tốt nhất?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính bằng máy tính cầm tay hoặc bảng tính; so sánh với khoảng 340 m/s. Nhóm nhập công thức (hoặc kẻ bảng giấy), tính v = L/Δt.",
      "en": "Groups calculate with calculators or a spreadsheet and compare with about 340 m/s. Groups type the formulas (or draw a paper table) and calculate v = L/Δt.",
      "noi": [
       [
        "Is your value close to three hundred and forty metres per second?",
        "Giá trị của nhóm có gần 340 m/s không?"
       ],
       [
        "Divide the distance by the time delay. Remember to change milliseconds into seconds.",
        "Chia khoảng cách cho thời gian trễ. Nhớ đổi mili giây ra giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2–3 nhóm đọc kết quả “v equals … plus or minus … metres per second” và nhận xét. Một nhóm trình bày kết quả và lí do chọn khoảng cách lớn.",
      "en": "Two or three groups read “v equals … plus or minus … metres per second” and give their evaluation. One group presents its results and why it chose the larger distance.",
      "noi": [
       [
        "Read your result in English, please.",
        "Đọc kết quả bằng tiếng Anh nhé."
       ],
       [
        "Why is the result at half a metre less reliable?",
        "Vì sao kết quả ở nửa mét kém tin cậy hơn?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách ghi kết quả, nguyên nhân sai số, vai trò của hiệu l₂ − l₁; giao hoàn thiện báo cáo. GV chốt: ứng dụng đo đạc tự động thu dữ liệu, lọc nhiễu, tìm đỉnh tín hiệu rồi tính; cũng như AI, cần kiểm thử và chọn tham số đầu vào phù hợp; luôn đối chiếu với phép đo chuẩn.",
      "en": "T sums up how to write the result, the sources of error and why l₂ − l₁ is used, and asks Ss to finish the report. T concludes: measuring apps collect data, filter noise, find the signal peaks and calculate; like AI, they must be tested and given good input settings; always check them against a standard measurement.",
      "noi": [
       [
        "Remember: be honest with your data.",
        "Nhớ: trung thực với số liệu."
       ],
       [
        "An app can be wrong. We test it and check it.",
        "Ứng dụng có thể sai. Ta kiểm thử và đối chiếu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập (10 phút)",
     "en": "Activity 3.1. Practice (10 min)"
    },
    "slide": [
     21,
     21
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân",
     "en": "A–B–C–D answer cards; individual"
    },
    "mucTieu": {
     "vi": "Củng cố cách tính bước sóng, tốc độ âm, sai số; vận dụng vào nhạc cụ và tốc độ âm trong các môi trường.",
     "en": "Practise calculating the wavelength, the speed of sound and errors; apply them to musical instruments and the speed of sound in different media."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà 6 ô; Em có thể (đàn K'lông pút), Em có biết (Bảng 15.2).",
     "en": "A 6-box gift game; “You can” (the K'long put), “Did you know” (Table 15.2)."
    },
    "sanPham": {
     "vi": "Đáp án trò chơi; chiều dài ống ứng với nốt La, Đô; câu trả lời về tốc độ âm trong thép, không khí.",
     "en": "Game answers; tube lengths for the notes A and C; answers about the speed of sound in steel and air."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức hộp quà theo đội (slide 21); giao nhóm tính chiều dài ống, đọc Bảng 15.2 và trả lời câu hỏi (slide 22).",
      "en": "T runs the gift-box game in teams (slide 21); groups calculate the tube lengths, read Table 15.2 and answer the question (slide 22).",
      "noi": [
       [
        "Team one, choose a box.",
        "Đội một chọn hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội trả lời; nhóm tính toán.",
      "en": "Teams answer; groups calculate.",
      "noi": [
       [
        "Use lambda over four for a tube closed at one end.",
        "Dùng lambda chia bốn cho ống một đầu kín."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm đọc kết quả, giải thích.",
      "en": "Groups read and explain their answers.",
      "noi": [
       [
        "Which tube gives the higher note?",
        "Ống nào cho âm cao hơn?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ống càng ngắn, âm càng cao; âm truyền nhanh nhất trong chất rắn, chậm nhất trong chất khí.",
      "en": "T concludes: the shorter the tube, the higher the note; sound travels fastest in solids and slowest in gases.",
      "noi": [
       [
        "Shorter tube, higher note.",
        "Ống ngắn hơn, âm cao hơn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (13 phút)",
     "en": "Activity 4. Application and summary (13 min)"
    },
    "slide": [
     22,
     26
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Exchanging products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Củng cố cách tính bước sóng, tốc độ âm, sai số; vận dụng vào nhạc cụ và tốc độ âm trong các môi trường. Kiểm tra nhanh kiến thức và từ vựng; tổng kết bài; giao báo cáo thực hành.",
     "en": "Practise calculating the wavelength, the speed of sound and errors; apply them to musical instruments and the speed of sound in different media. Quick check of knowledge and vocabulary; summary; lab report homework."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà 6 ô; Em có thể (đàn K'lông pút), Em có biết (Bảng 15.2). Đúng/sai (phần thêm); ghép thẻ từ vựng; ghi nhớ; phiếu ra lớp; về nhà.",
     "en": "A 6-box gift game; “You can” (the K'long put), “Did you know” (Table 15.2). True/false (optional); vocabulary card matching; key points; exit ticket; homework."
    },
    "sanPham": {
     "vi": "Đáp án trò chơi; chiều dài ống ứng với nốt La, Đô; câu trả lời về tốc độ âm trong thép, không khí. Kết quả ghép thẻ, phiếu ra lớp; báo cáo nộp sau.",
     "en": "Game answers; tube lengths for the notes A and C; answers about the speed of sound in steel and air. Matching results and exit tickets; the report handed in later."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức hộp quà theo đội (slide 21); giao nhóm tính chiều dài ống, đọc Bảng 15.2 và trả lời câu hỏi (slide 22). GV tổ chức đúng/sai nếu còn giờ (slide 23), ghép thẻ (slide 24), tổng kết và giao về nhà (slide 25).",
      "en": "T runs the gift-box game in teams (slide 21); groups calculate the tube lengths, read Table 15.2 and answer the question (slide 22). T runs the true/false game if there is time (slide 23), the card matching (slide 24), then the summary and homework (slide 25).",
      "noi": [
       [
        "Team one, choose a box.",
        "Đội một chọn hộp."
       ],
       [
        "Who wants to come to the board and match the cards?",
        "Em nào lên bảng ghép thẻ?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội trả lời; nhóm tính toán. Học sinh chơi, làm phiếu ra lớp; nhóm tắt máy phát, cất dụng cụ.",
      "en": "Teams answer; groups calculate. Ss play and do the exit ticket; groups switch off the generator and put the equipment away.",
      "noi": [
       [
        "Use lambda over four for a tube closed at one end.",
        "Dùng lambda chia bốn cho ống một đầu kín."
       ],
       [
        "Switch off the signal generator and put the piston back at zero.",
        "Tắt máy phát tần số và đưa pit-tông về vạch 0."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm đọc kết quả, giải thích. Học sinh nộp phiếu ra lớp và bảng số liệu gốc.",
      "en": "Groups read and explain their answers. Ss hand in the exit ticket and the raw data table.",
      "noi": [
       [
        "Which tube gives the higher note?",
        "Ống nào cho âm cao hơn?"
       ],
       [
        "Hand in your exit ticket, please.",
        "Các em nộp phiếu ra lớp."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ống càng ngắn, âm càng cao; âm truyền nhanh nhất trong chất rắn, chậm nhất trong chất khí. GV nhận xét tiết học, giao báo cáo, đọc trước Bài 16. Lực tương tác giữa các điện tích.",
      "en": "T concludes: the shorter the tube, the higher the note; sound travels fastest in solids and slowest in gases. T comments on the lesson, sets the report and asks Ss to read Lesson 16. Forces between electric charges.",
      "noi": [
       [
        "Shorter tube, higher note.",
        "Ống ngắn hơn, âm cao hơn."
       ],
       [
        "Thank you, class. See you next lesson.",
        "Cảm ơn cả lớp. Hẹn gặp ở bài sau."
       ]
      ]
     }
    }
   }
  ]
 },
 "slides": [
  {
   "bia": true,
   "phut": 1,
   "hd": {
    "vi": "Chương II. Sóng",
    "en": "Chapter II. Waves"
   },
   "tieu": {
    "vi": "Bài 15. Thực hành: Đo tốc độ truyền âm",
    "en": "Lesson 15. Practical: measuring the speed of sound"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 11",
      "en": "Physics 11"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 16, 17 (theo kế hoạch giáo dục) · Phòng thực hành",
      "en": "Time: 2 periods · Weeks 16 and 17 (school teaching plan) · Physics lab"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we are in the physics lab.",
     "Chào cả lớp. Hôm nay chúng ta ở phòng thực hành Vật lí."
    ],
    [
     "We will measure the speed of sound in air with a tube and a piston.",
     "Chúng ta sẽ đo tốc độ truyền âm trong không khí bằng một ống và một pit-tông."
    ],
    [
     "Please sit in your groups and do not switch on the signal generator yet.",
     "Các em ngồi theo nhóm và chưa bật máy phát tần số."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 58, please.",
     "Các em mở sách trang 58."
    ],
    [
     "Sit in your practical groups.",
     "Các em ngồi theo nhóm thực hành."
    ]
   ],
   "tu": [
    [
     "speed of sound",
     "/spiːd əv saʊnd/",
     "tốc độ truyền âm"
    ],
    [
     "tube",
     "/tjuːb/",
     "ống"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đặt vấn đề từ thực tế — Bài 2 tiết (Phụ lục III: tuần 16, 17, phòng thực hành; thiết bị: KHBD, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ). Tiết 1 (slide 1–12): từ vựng, khởi động, ôn sóng dừng trong cột khí, I. Dụng cụ, II. Thiết kế phương án, III. Tiến hành. Tiết 2 (slide 13–26): các nhóm đo (Bảng 15.1), xử lí số liệu, báo cáo, năng lực số/AI, luyện tập, vận dụng, củng cố. Trước giờ học: kiểm tra từng bộ (pit-tông trượt nhẹ, dây kéo không rối, máy phát và loa hoạt động); thử trước ở 500 Hz để chắc chắn nghe được 2 vị trí to nhất trong ống 660 mm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Sau bài học này, em sẽ…",
    "en": "After this lesson, you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Kiến thức:** Nêu được dụng cụ và nguyên tắc đo tốc độ truyền âm trong không khí nhờ hiện tượng sóng dừng trong cột không khí.",
       "en": "**Knowledge:** State the apparatus and the principle for measuring the speed of sound in air using standing waves in an air column."
      },
      {
       "vi": "**Kiến thức:** Thiết kế (hoặc lựa chọn) và thực hiện được phương án đo tốc độ truyền âm: xác định hai vị trí liên tiếp của pit-tông mà âm nghe được to nhất.",
       "en": "**Knowledge:** Design (or choose) and carry out a method to measure the speed of sound: find two successive piston positions where the sound is loudest."
      },
      {
       "vi": "**Năng lực:** Lắp ráp, vận hành dụng cụ, thu thập dữ liệu; tính bước sóng, tốc độ truyền âm và sai số; giải thích kết quả bằng kiến thức về sóng dừng.",
       "en": "**Skills:** Set up and run the apparatus and collect data; calculate the wavelength, the speed of sound and the uncertainty; explain the results using standing waves."
      },
      {
       "vi": "**Phẩm chất:** Chăm học; có trách nhiệm phối hợp trong nhóm, bảo quản thiết bị dùng chung; trung thực khi ghi chép kết quả đo.",
       "en": "**Attitudes:** Study hard; work responsibly in your group and take care of shared equipment; record your results honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Dụng cụ thí nghiệm · II. Thiết kế phương án thí nghiệm · III. Tiến hành thí nghiệm · IV. Kết quả thí nghiệm · Vận dụng",
      "en": "Outline: I. Apparatus · II. Designing the experiment · III. Procedure · IV. Results · Application"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "Sound is too fast to time with a stopwatch in a small room. So we will measure its wavelength instead.",
     "Âm quá nhanh để bấm giờ trong một phòng nhỏ. Vì vậy ta sẽ đo bước sóng của nó."
    ],
    [
     "Please take care of the equipment and record your data honestly.",
     "Các em giữ gìn thiết bị và ghi số liệu trung thực."
    ]
   ],
   "hoiGV": [
    [
     "Which formula links speed, wavelength and frequency?",
     "Công thức nào liên hệ tốc độ, bước sóng và tần số?",
     "v = λf (Lesson 8)."
    ]
   ],
   "lenh": [
    [
     "Read after me, please.",
     "Các em đọc theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "principle",
     "/ˈprɪnsəpl/",
     "nguyên tắc"
    ],
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "bộ dụng cụ thí nghiệm"
    ],
    [
     "uncertainty",
     "/ʌnˈsɜːtnti/",
     "sai số (độ bất định)"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt (CT GDPT 2018, Phụ lục I: thực hiện thí nghiệm đo được tốc độ truyền âm) và mục tiêu của trang tóm tắt, rút gọn câu chữ. Nội dung các mục theo PowerPoint của thầy (I. Dụng cụ; II. Thiết kế phương án; III. Tiến hành; IV. Kết quả) và SGK trang 58–59."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số & AI trong bài",
    "en": "Digital skills & AI in this lesson"
   },
   "tieu": {
    "vi": "Năng lực số và trí tuệ nhân tạo (AI)",
    "en": "Digital competence and artificial intelligence (AI)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Mã",
        "en": "Code"
       },
       {
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu trữ số liệu (tần số, chiều dài cột khí, bước sóng) trên bảng tính hoặc bảng giấy để tính tốc độ truyền âm một cách hệ thống.",
         "en": "Organise and save the data (frequency, air-column lengths, wavelength) in a spreadsheet or a paper table to calculate the speed of sound step by step."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Nhận ra vấn đề kĩ thuật khi vận hành thiết bị (tiếng ồn, loa rè, máy phát tần số không ổn định, pit-tông kẹt) và tìm cách khắc phục.",
         "en": "Spot technical problems with the equipment (noise, a buzzing loudspeaker, an unstable signal generator, a stuck piston) and fix them."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng thiết bị thực hành hiện đại, ứng dụng phát tần số và bảng tính để thu thập số liệu, tính sai số thay cho cách làm thủ công.",
         "en": "Use modern lab equipment, tone-generator apps and spreadsheets to collect data and calculate errors instead of doing it by hand."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình của ứng dụng đo tốc độ âm: micro thu tín hiệu → thuật toán tìm thời gian trễ → xuất kết quả vận tốc.",
         "en": "Explain how a speed-of-sound app works: microphones record the signal → an algorithm finds the time delay → the app shows the speed."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số đầu vào (khoảng cách nguồn âm – micro) để kết quả chính xác nhất.",
         "en": "Test the app and adjust the input setting (the distance between the source and the microphone) to get the most accurate result."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: thấy được quy trình xử lí dữ liệu tự động (lọc nhiễu, xác định đỉnh sóng) trong ứng dụng đo đạc hiện đại giống các bước huấn luyện và đánh giá của AI.",
      "en": "AI goal: see that automatic data processing (noise filtering, finding the wave peaks) in modern measuring apps is like the training and testing steps of AI."
     }
    }
   ],
   "giang": [
    [
     "Today we use a resonance tube instead of a stopwatch.",
     "Hôm nay ta dùng ống cộng hưởng thay cho đồng hồ bấm giây."
    ],
    [
     "We will also see how a phone app can measure the speed of sound, and how to test it.",
     "Ta cũng xem một ứng dụng điện thoại đo tốc độ âm thế nào và cách kiểm thử nó."
    ]
   ],
   "hoiGV": [
    [
     "How long does sound take to travel 3.4 m across the lab?",
     "Âm đi hết 3,4 m qua phòng thí nghiệm mất bao lâu?",
     "t = 3.4/340 = 0.01 s – far too short for a stopwatch (0,01 s, quá ngắn để bấm giờ)."
    ]
   ],
   "tu": [
    [
     "time delay",
     "/taɪm dɪˈleɪ/",
     "thời gian trễ"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 của Bài 15 trong Phụ lục III. Hoạt động cụ thể: slide 9 (5.2.NC1b – ứng dụng phát tần số), slide 14, 19 (1.3.NC1a, 5.1.NC1a), slide 20 (NLc, NLd – làm được trên giấy khi không có mạng). 3,4/340 = 0,01 s."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ vựng của bài – đọc thầm cột “Dùng trong câu”",
    "en": "Key words of the lesson – read the “Word in context” column"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word(s)"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       },
       {
        "vi": "Dùng trong câu",
        "en": "Word in context"
       }
      ],
      "hang": [
       [
        "speed of sound",
        "tốc độ truyền âm",
        "The speed of sound in air is about 340 metres per second."
       ],
       [
        "air column",
        "cột không khí",
        "Measure the length of the air column when the sound is loudest."
       ],
       [
        "piston",
        "pit-tông",
        "Pull the string to move the piston slowly along the tube."
       ],
       [
        "signal generator",
        "máy phát tần số",
        "Set the frequency of the signal generator to 500 Hz."
       ],
       [
        "loudspeaker",
        "loa",
        "The loudspeaker is placed at the open end of the tube."
       ],
       [
        "standing wave",
        "sóng dừng",
        "A standing wave forms when the reflected wave meets the incoming wave."
       ],
       [
        "node",
        "nút sóng",
        "There is always a node at the surface of the piston."
       ],
       [
        "antinode",
        "bụng sóng",
        "There is an antinode near the open end of the tube."
       ],
       [
        "resonance",
        "cộng hưởng",
        "At resonance the air column vibrates strongly and the sound is loudest."
       ],
       [
        "wavelength",
        "bước sóng",
        "Two successive loudest positions are half a wavelength apart."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Khi pit-tông dịch chuyển, âm lúc to lúc nhỏ.”",
       "en": "Useful language: “As the piston moves, the sound gets louder and quieter in turn.”"
      },
      {
       "vi": "Mẫu câu: “Âm to nhất vì có sóng dừng trong cột không khí.”",
       "en": "Useful language: “The sound is loudest because a standing wave forms in the air column.”"
      },
      {
       "vi": "Mẫu câu: “Tốc độ truyền âm đo được là … cộng trừ … mét trên giây.”",
       "en": "Useful language: “The measured speed of sound is … plus or minus … metres per second.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: piston, resonance, antinode, wavelength.",
     "Nghe và nhắc lại: piston, resonance, antinode, wavelength."
    ],
    [
     "Keep the list on your desk. You will use these words in your group work.",
     "Để bảng từ trên bàn. Các em sẽ dùng các từ này khi làm việc nhóm."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “bụng sóng”?",
     "Từ nào có nghĩa là “bụng sóng”?",
     "Antinode."
    ],
    [
     "What is the stress in “resonance”?",
     "Trọng âm của “resonance” ở đâu?",
     "On the first syllable: RES-o-nance (âm tiết thứ nhất)."
    ]
   ],
   "lenh": [
    [
     "Read the third column silently.",
     "Đọc thầm cột thứ ba."
    ],
    [
     "Listen and repeat after me.",
     "Nghe và nhắc lại theo thầy/cô."
    ],
    [
     "Keep this list on your desk.",
     "Để bảng từ này trên bàn."
    ]
   ],
   "tu": [
    [
     "resonance",
     "/ˈrezənəns/",
     "cộng hưởng"
    ],
    [
     "antinode",
     "/ˈæntinəʊd/",
     "bụng sóng"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ],
    [
     "generator",
     "/ˈdʒenəreɪtə(r)/",
     "máy phát"
    ]
   ],
   "meo": "Tài liệu tập huấn Tập 2 – Lớp 11 có bản tiếng Anh của Lesson 15 nhưng KHÔNG có bảng từ vựng cho bài này → bảng 10 từ do tổ soạn theo mẫu (Key word(s) – Meaning – Word in context), từ lấy trong bản tiếng Anh của Bộ (piston, signal generator, loudspeaker, air column) và Bài 13 (standing wave, node, antinode). Theo tài liệu tập huấn: phát phiếu từ vựng đầu bài, học sinh đọc thầm, GV đọc mẫu 2–3 từ khó (resonance /ˈrezənəns/, antinode, piston /ˈpɪstən/ – chữ t đọc nhẹ); không bắt học thuộc; cuối bài kiểm tra bằng ghép thẻ (slide 24)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Âm truyền nhanh đến mức nào?",
    "en": "Period 1 · Activity 1. Warm-up: how fast does sound travel?"
   },
   "tieu": {
    "vi": "Đo tốc độ truyền âm trong không khí bằng cách nào?",
    "en": "How can we measure the speed of sound in air?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mở bài (SGK tr.58):** Âm thanh truyền trong một môi trường có tốc độ xác định. Làm thế nào để đo được tốc độ truyền âm trong không khí bằng dụng cụ thí nghiệm?",
      "en": "**Opening question (p.58):** Sound travels through a medium at a definite speed. How can we measure the speed of sound in air with lab equipment?"
     }
    },
    {
     "p": {
      "vi": "**Gợi ý:** Âm đi 340 m mỗi giây – qua phòng học chỉ mất vài phần trăm giây. Bấm đồng hồ không kịp!",
      "en": "**Hint:** sound travels 340 m every second – it crosses a classroom in a few hundredths of a second. A stopwatch is far too slow!"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đứng trước vách núi, em hét lên và nghe tiếng vang sau 2,0 s. Lấy tốc độ âm 340 m/s. Vách núi cách em",
       "en": "You shout in front of a cliff and hear the echo 2.0 s later. Take the speed of sound as 340 m/s. The cliff is"
      },
      "chon": [
       {
        "vi": "340 m",
        "en": "340 m away"
       },
       {
        "vi": "680 m",
        "en": "680 m away"
       },
       {
        "vi": "170 m",
        "en": "170 m away"
       },
       {
        "vi": "85 m",
        "en": "85 m away"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Âm đi tới vách núi rồi quay lại: 2s = vt ⇒ s = 340 · 2,0/2 = 340 m. Cách này cần quãng đường rất xa – trong phòng thí nghiệm phải dùng cách khác.",
       "en": "The sound goes to the cliff and back: 2s = vt, so s = 340 × 2.0/2 = 340 m. This needs a very long distance – in the lab we need another method."
      }
     }
    }
   ],
   "giang": [
    [
     "Sound travels about three hundred and forty metres every second.",
     "Âm truyền khoảng ba trăm bốn mươi mét mỗi giây."
    ],
    [
     "Outdoors, we can time an echo. But our lab is only a few metres long.",
     "Ngoài trời, ta có thể bấm giờ tiếng vang. Nhưng phòng thí nghiệm chỉ dài vài mét."
    ],
    [
     "So how can we measure the speed of sound here?",
     "Vậy làm sao đo tốc độ âm ở đây?"
    ]
   ],
   "hoiGV": [
    [
     "Why do we divide by two in the echo problem?",
     "Vì sao trong bài tiếng vang ta chia cho hai?",
     "The sound goes there and back (âm đi và về)."
    ],
    [
     "If we know the frequency, what else do we need to find the speed?",
     "Nếu đã biết tần số, ta cần thêm gì để tìm tốc độ?",
     "The wavelength, because v = λf (bước sóng)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for thirty seconds.",
     "Thảo luận với bạn bên cạnh trong ba mươi giây."
    ],
    [
     "Write your idea on a sticky note.",
     "Viết ý tưởng lên giấy nhớ."
    ]
   ],
   "tu": [
    [
     "echo",
     "/ˈekəʊ/",
     "tiếng vang"
    ],
    [
     "cliff",
     "/klɪf/",
     "vách đá"
    ],
    [
     "medium",
     "/ˈmiːdiəm/",
     "môi trường (truyền sóng)"
    ]
   ],
   "meo": "Câu mở bài theo SGK trang 58 và slide “Khởi động” trong PowerPoint của thầy (PowerPoint ghi “Âm thah truyền trong một moi trường” – đã sửa chính tả). Câu tiếng vang soạn thêm để học sinh thấy đo thời gian cần quãng đường dài → dẫn sang ý tưởng đo bước sóng (v = λf). Chưa cần trả lời đầy đủ."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Âm truyền nhanh đến mức nào?",
    "en": "Period 1 · Activity 1. Warm-up: how fast does sound travel?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "ECHO",
      "hang": [
       {
        "dap": "WAVELENGTH",
        "vt": 3,
        "goiY": {
         "vi": "Bước sóng – quãng đường sóng truyền trong một chu kì, λ = v/f (Bài 8).",
         "en": "The distance the wave travels in one period, λ = v/f (Lesson 8)."
        }
       },
       {
        "dap": "RESONANCE",
        "vt": 7,
        "goiY": {
         "vi": "Cộng hưởng – biên độ dao động lớn nhất khi tần số cưỡng bức bằng tần số riêng (Bài 6).",
         "en": "The amplitude is largest when the driving frequency equals the natural frequency (Lesson 6)."
        }
       },
       {
        "dap": "HERTZ",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị của tần số.",
         "en": "The unit of frequency."
        }
       },
       {
        "dap": "NODE",
        "vt": 1,
        "goiY": {
         "vi": "Điểm đứng yên trong sóng dừng (Bài 13).",
         "en": "A point that does not move in a standing wave (Lesson 13)."
        }
       }
      ],
      "loiKet": {
       "vi": "ECHO – tiếng vang: âm phản xạ. Trong ống, âm phản xạ ở pit-tông gặp âm tới tạo ra sóng dừng – chìa khoá của bài hôm nay.",
       "en": "ECHO – a reflected sound. In the tube, the sound reflected at the piston meets the incoming sound and makes a standing wave – the key to today's lesson."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with four rows.",
     "Chơi ô chữ bốn hàng nhé."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "ECHO (tiếng vang)."
    ],
    [
     "What happens when a reflected wave meets the incoming wave?",
     "Sóng phản xạ gặp sóng tới thì xảy ra gì?",
     "They interfere and can make a standing wave (giao thoa, có thể tạo sóng dừng)."
    ]
   ],
   "lenh": [
    [
     "Each group chooses a row.",
     "Mỗi nhóm chọn một hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "reflect",
     "/rɪˈflekt/",
     "phản xạ"
    ],
    [
     "node",
     "/nəʊd/",
     "nút sóng"
    ],
    [
     "hertz",
     "/hɜːts/",
     "héc (Hz)"
    ]
   ],
   "meo": "Trò chơi soạn thêm (PowerPoint không có) để ôn Bài 6, 8, 13 – kiến thức nền của bài thực hành. Kiểm tra từ khoá: WAVELENGTH chữ thứ 4 là E, RESONANCE chữ thứ 8 là C, HERTZ chữ đầu là H, NODE chữ thứ 2 là O → ECHO. Chốt v = λf và sóng phản xạ tạo sóng dừng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "Sóng dừng trong cột không khí một đầu kín, một đầu hở",
    "en": "Standing waves in an air column closed at one end"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai15/song-dung-cot-khi.svg",
        "w": 800,
        "h": 400,
        "alt": "Hai cột không khí: loa ở đầu hở (bụng A), pit-tông ở đầu kín (nút N); lần 1 dài khoảng λ/4, lần 2 dài khoảng 3λ/4, hai vị trí cách nhau d = λ/2",
        "chu": {
         "vi": "Âm to nhất khi trong cột khí có sóng dừng: l₁ ≈ λ/4, l₂ ≈ 3λ/4.",
         "en": "The sound is loudest when there is a standing wave in the air column: l₁ ≈ λ/4, l₂ ≈ 3λ/4."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Mặt pit-tông (đầu kín): luôn là **nút** N.",
          "en": "The piston (closed end) is always a **node** N."
         },
         {
          "vi": "Đầu hở (phía loa): là **bụng** A.",
          "en": "The open end (near the loudspeaker) is an **antinode** A."
         },
         {
          "vi": "Có sóng dừng (âm to nhất) khi **l = (2n + 1)λ/4**, n = 0, 1, 2…",
          "en": "A standing wave (loudest sound) forms when **l = (2n + 1)λ/4**, n = 0, 1, 2…"
         },
         {
          "vi": "Hai vị trí âm to nhất liên tiếp: **d = l₂ − l₁ = λ/2**",
          "en": "Two successive loudest positions: **d = l₂ − l₁ = λ/2**"
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "f = 500 Hz, v = 340 m/s. Cột khí ngắn nhất cho âm to nhất dài khoảng",
          "en": "f = 500 Hz, v = 340 m/s. The shortest air column that gives the loudest sound is about"
         },
         "chon": [
          {
           "vi": "17 cm",
           "en": "17 cm"
          },
          {
           "vi": "34 cm",
           "en": "34 cm"
          },
          {
           "vi": "68 cm",
           "en": "68 cm"
          },
          {
           "vi": "8,5 cm",
           "en": "8.5 cm"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "λ = v/f = 340/500 = 0,68 m; l₁ = λ/4 = 0,17 m = 17 cm (vị trí thứ hai: 3λ/4 = 51 cm).",
          "en": "λ = v/f = 340/500 = 0.68 m; l₁ = λ/4 = 0.17 m = 17 cm (the second position: 3λ/4 = 51 cm)."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Remember Lesson 13. At a closed end there is always a node. At an open end there is an antinode.",
     "Nhớ lại Bài 13. Ở đầu kín luôn là nút. Ở đầu hở là bụng."
    ],
    [
     "The shortest tube that fits is a quarter of a wavelength. The next one is three quarters.",
     "Ống ngắn nhất vừa khớp dài một phần tư bước sóng. Ống tiếp theo dài ba phần tư."
    ],
    [
     "So the piston moves half a wavelength between two loud positions.",
     "Vậy giữa hai vị trí âm to, pit-tông dịch chuyển nửa bước sóng."
    ]
   ],
   "hoiGV": [
    [
     "Where is the node? Where is the antinode?",
     "Nút ở đâu? Bụng ở đâu?",
     "Node at the piston, antinode at the open end (nút ở pit-tông, bụng ở đầu hở)."
    ],
    [
     "Why is the sound loudest when there is a standing wave?",
     "Vì sao có sóng dừng thì âm to nhất?",
     "The air column resonates and vibrates strongly (cột khí cộng hưởng, dao động mạnh)."
    ],
    [
     "The tube is 66 cm long. Can we find a third loud position at 500 Hz?",
     "Ống dài 66 cm. Ở 500 Hz có tìm được vị trí to thứ ba không?",
     "No: 5λ/4 = 85 cm > 66 cm (không, 85 cm vượt chiều dài ống)."
    ]
   ],
   "lenh": [
    [
     "Draw the two air columns in your notebook.",
     "Vẽ hai cột khí vào vở."
    ],
    [
     "Label the nodes N and the antinodes A.",
     "Ghi N ở nút và A ở bụng."
    ]
   ],
   "tu": [
    [
     "closed end",
     "/kləʊzd end/",
     "đầu kín"
    ],
    [
     "open end",
     "/ˈəʊpən end/",
     "đầu hở"
    ],
    [
     "antinode",
     "/ˈæntinəʊd/",
     "bụng sóng"
    ],
    [
     "quarter",
     "/ˈkwɔːtə(r)/",
     "một phần tư"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thảo luận nhóm, giải quyết vấn đề — Soạn thêm (PowerPoint không có) để học sinh có cơ sở trả lời câu hỏi thiết kế: theo trang tóm tắt mục II (nguyên tắc đo) và Bài 13 (sóng dừng). Hình tự vẽ (đường bao biên độ dao động của phần tử khí, không phải hình dạng ống). Đã tính lại: λ = 0,68 m; λ/4 = 17 cm; 3λ/4 = 51 cm; 5λ/4 = 85 cm > 66 cm nên ống 660 mm chỉ cho 2 vị trí – lí do SGK chọn 500 Hz. Ở 250 Hz, 3λ/4 = 102 cm > 66 cm: chỉ còn 1 vị trí, không đo được d."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "I. Dụng cụ thí nghiệm",
    "en": "I. Apparatus"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai15/bo-thi-nghiem.svg",
        "w": 800,
        "h": 440,
        "alt": "Bộ thí nghiệm đo tốc độ truyền âm: ống trụ có thước (1), pit-tông nối dây kéo qua ròng rọc (2), máy phát tần số 500 Hz (3), loa sát đầu dưới ống (4), giá đỡ (5)",
        "chu": {
         "vi": "Bộ thí nghiệm (minh hoạ, như Hình 15.1 SGK); l là chiều dài cột khí từ miệng ống phía loa đến pit-tông.",
         "en": "The apparatus (diagram, like Figure 15.1); l is the length of the air column from the loudspeaker end to the piston."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "(1) Ống trụ bằng thuỷ tinh hữu cơ trong suốt, đường kính trong 40 mm, dài 670 mm, có chia độ 0 – 660 mm.",
          "en": "(1) A transparent acrylic tube, inner diameter 40 mm, length 670 mm, with a scale from 0 to 660 mm."
         },
         {
          "vi": "(2) Pit-tông bằng thép bọc nhựa, có vạch dấu, nối với dây kéo và ròng rọc, di chuyển dễ dàng trong ống.",
          "en": "(2) A plastic-coated steel piston with a marker line, on a string and pulley, which moves freely in the tube."
         },
         {
          "vi": "(3) Máy phát tần số phát ra tín hiệu có dạng sin.",
          "en": "(3) A signal generator that produces a sine wave."
         },
         {
          "vi": "(4) Một loa nhỏ.",
          "en": "(4) A small loudspeaker."
         },
         {
          "vi": "(5) Giá đỡ ống trụ.",
          "en": "(5) A stand for the tube."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at your apparatus. There are five items.",
     "Quan sát bộ dụng cụ. Có năm thứ."
    ],
    [
     "The loudspeaker sends sound into the tube. The piston reflects it.",
     "Loa phát âm vào ống. Pit-tông phản xạ âm."
    ],
    [
     "The marker line on the piston shows the length of the air column on the scale.",
     "Vạch dấu trên pit-tông cho biết chiều dài cột khí trên thước."
    ]
   ],
   "hoiGV": [
    [
     "What does the piston do in this experiment?",
     "Pit-tông có vai trò gì trong thí nghiệm?",
     "It reflects the sound and changes the length of the air column (phản xạ âm, thay đổi chiều dài cột khí)."
    ],
    [
     "Why is the tube transparent and marked with a scale?",
     "Vì sao ống trong suốt và có thước chia?",
     "So we can see the piston and read the length of the air column (để thấy pit-tông và đọc chiều dài cột khí)."
    ]
   ],
   "lenh": [
    [
     "Check your apparatus against the list.",
     "Đối chiếu dụng cụ với danh sách."
    ],
    [
     "Point to the marker line on the piston.",
     "Chỉ vào vạch dấu trên pit-tông."
    ]
   ],
   "tu": [
    [
     "acrylic tube",
     "/əˈkrɪlɪk tjuːb/",
     "ống thuỷ tinh hữu cơ"
    ],
    [
     "pulley",
     "/ˈpʊli/",
     "ròng rọc"
    ],
    [
     "marker line",
     "/ˈmɑːkə laɪn/",
     "vạch dấu"
    ],
    [
     "stand",
     "/stænd/",
     "giá đỡ"
    ]
   ],
   "meo": "Theo SGK trang 58, mục “I. Dụng cụ thí nghiệm” (5 dụng cụ, đánh số (1)–(5) như Hình 15.1) và slide “I. Dụng cụ thí nghiệm” trong PowerPoint của thầy (máy phát tần số, bộ thí nghiệm đo tốc độ truyền âm). Hình tự vẽ thay Hình 15.1 (ảnh trong PowerPoint không đọc được). Cho nhóm kiểm tra pit-tông trượt nhẹ, dây kéo không rối, vạch 0 của thước ở miệng ống phía loa."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "Nguồn âm: máy phát tần số và loa – có thể thay bằng gì?",
    "en": "The sound source: signal generator and loudspeaker – what else can we use?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Cách dùng máy phát tần số:**",
         "en": "**Using the signal generator:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Nối hai dây của loa vào lối ra của máy phát.",
          "en": "Connect the two leads of the loudspeaker to the output of the generator."
         },
         {
          "vi": "Vặn núm biên độ về nhỏ nhất rồi mới bật công tắc nguồn.",
          "en": "Turn the amplitude knob to minimum, then switch on."
         },
         {
          "vi": "Chọn tần số 500 Hz (đọc trên màn hình).",
          "en": "Set the frequency to 500 Hz (read it on the display)."
         },
         {
          "vi": "Tăng dần biên độ đến khi nghe rõ âm – không để quá to.",
          "en": "Turn up the amplitude until the sound is clear – not too loud."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Có thể thay thế (SGK):**",
         "en": "**Alternatives (textbook):**"
        }
       },
       {
        "ds": [
         {
          "vi": "**Âm thoa** có tần số xác định (vd. 440 Hz, 512 Hz) và búa cao su: gõ nhẹ, đặt nhánh âm thoa sát miệng ống.",
          "en": "A **tuning fork** of known frequency (e.g. 440 Hz, 512 Hz) and a rubber mallet: strike it gently and hold a prong close to the mouth of the tube."
         },
         {
          "vi": "**Phần mềm phát tần số** trên điện thoại hoặc máy tính thay cho máy phát tần số (5.2.NC1b).",
          "en": "A **tone-generator app** on a phone or computer instead of the signal generator."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Dùng âm thoa 512 Hz (v ≈ 340 m/s). Hai vị trí âm to nhất liên tiếp cách nhau khoảng",
          "en": "With a 512 Hz tuning fork (v ≈ 340 m/s), two successive loudest positions are about"
         },
         "chon": [
          {
           "vi": "33 cm",
           "en": "33 cm apart"
          },
          {
           "vi": "66 cm",
           "en": "66 cm apart"
          },
          {
           "vi": "17 cm",
           "en": "17 cm apart"
          },
          {
           "vi": "1,5 m",
           "en": "1.5 m apart"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "λ = 340/512 ≈ 0,664 m; d = λ/2 ≈ 0,33 m = 33 cm.",
          "en": "λ = 340/512 ≈ 0.664 m; d = λ/2 ≈ 0.33 m = 33 cm."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Always start with the amplitude at minimum. Then turn it up slowly.",
     "Luôn bắt đầu với biên độ nhỏ nhất. Rồi tăng từ từ."
    ],
    [
     "A loud sound is not better. A clear, soft sound is easier to judge.",
     "Âm to không tốt hơn. Âm rõ, vừa phải dễ nhận biết hơn."
    ],
    [
     "If there is no signal generator, use a tuning fork or a phone app.",
     "Nếu không có máy phát tần số, dùng âm thoa hoặc ứng dụng điện thoại."
    ]
   ],
   "hoiGV": [
    [
     "Which knob changes the loudness? Which changes the pitch?",
     "Núm nào thay đổi độ to? Núm nào thay đổi độ cao?",
     "Amplitude – loudness; frequency – pitch (biên độ – độ to; tần số – độ cao)."
    ],
    [
     "Does a louder sound change the wavelength?",
     "Âm to hơn có làm thay đổi bước sóng không?",
     "No, only the frequency and the medium matter (không, chỉ phụ thuộc tần số và môi trường)."
    ]
   ],
   "lenh": [
    [
     "Turn the amplitude knob to zero before you switch on.",
     "Vặn núm biên độ về 0 trước khi bật máy."
    ],
    [
     "Keep the volume low.",
     "Để âm lượng nhỏ."
    ]
   ],
   "tu": [
    [
     "amplitude knob",
     "/ˈæmplɪtjuːd nɒb/",
     "núm biên độ"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "lối ra"
    ],
    [
     "tone generator app",
     "/təʊn ˈdʒenəreɪtə(r) æp/",
     "ứng dụng phát tần số"
    ]
   ],
   "meo": "PowerPoint của thầy (slide II): “Có thể sử dụng âm thoa thay cho loa”; SGK trang 59: “Có thể sử dụng một số phần mềm trên điện thoại hay máy tính để thay thế cho máy phát tần số” – năng lực số 5.2.NC1b. Thao tác vặn biên độ về nhỏ nhất là quy tắc an toàn chung với loa (soạn thêm); tên núm có thể khác theo máy của trường (AMPL/LEVEL, FREQ). Đã tính lại: 340/512 = 0,664 m → d ≈ 33,2 cm. Nếu dùng âm thoa 440 Hz: λ ≈ 0,773 m, l₂ ≈ 3λ/4 ≈ 58 cm < 66 cm – vẫn đo được 2 vị trí."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "II. Thiết kế phương án thí nghiệm – thảo luận nhóm",
    "en": "II. Designing the experiment – group discussion"
   },
   "khoi": [
    {
     "p": {
      "vi": "Lắp ống trụ đã lồng pit-tông lên giá đỡ, ghép loa sát đầu dưới của ống (Hình 15.1). Nối máy phát tần số với loa, bật nguồn, điều chỉnh biên độ và tần số để nghe rõ âm (hoặc gõ nhẹ âm thoa), đồng thời dịch chuyển dần pit-tông ra xa loa. Trả lời:",
      "en": "Mount the tube, with the piston inside, on the stand and place the loudspeaker against the lower end of the tube (Figure 15.1). Connect the signal generator to the loudspeaker, switch on, adjust the amplitude and frequency until the sound is clear (or strike the tuning fork gently), and at the same time move the piston slowly away from the loudspeaker. Answer:"
     }
    },
    {
     "ds": [
      {
       "vi": "a) Khi pit-tông di chuyển, độ to của âm thanh nghe được thay đổi như thế nào?",
       "en": "a) As the piston moves, how does the loudness of the sound change?"
      },
      {
       "vi": "b) Khoảng cách giữa hai vị trí liên tiếp của pit-tông mà âm thanh nghe được to nhất cho phép xác định đại lượng nào của sóng âm?",
       "en": "b) What property of the sound wave can be found from the distance between two successive piston positions at which the sound is loudest?"
      },
      {
       "vi": "c) Cần đo đại lượng nào để tính được tốc độ truyền âm?",
       "en": "c) Which quantities must be measured to calculate the speed of sound?"
      }
     ]
    },
    {
     "p": {
      "vi": "Gợi ý: dùng hình sóng dừng ở slide 7; nút ở đâu, bụng ở đâu?",
      "en": "Hint: use the standing-wave diagram on slide 7; where is the node, where is the antinode?"
     }
    }
   ],
   "giang": [
    [
     "Set the volume low. Move the piston slowly and listen carefully.",
     "Để âm lượng nhỏ. Kéo pit-tông từ từ và lắng nghe kĩ."
    ],
    [
     "Discuss the three questions in your group. You have five minutes.",
     "Thảo luận ba câu hỏi trong nhóm. Các em có năm phút."
    ]
   ],
   "hoiGV": [
    [
     "What do you hear as the piston moves?",
     "Khi pit-tông dịch chuyển em nghe thấy gì?",
     "The sound gets louder and quieter in turn (âm lúc to lúc nhỏ)."
    ],
    [
     "If you know the wavelength, what else do you need to find the speed?",
     "Nếu biết bước sóng, cần thêm gì để tính tốc độ?",
     "The frequency of the source (tần số của nguồn âm)."
    ]
   ],
   "lenh": [
    [
     "Work in your groups. Five minutes.",
     "Làm việc nhóm. Năm phút."
    ],
    [
     "Write your answers on the group sheet.",
     "Ghi câu trả lời vào phiếu nhóm."
    ]
   ],
   "tu": [
    [
     "loudness",
     "/ˈlaʊdnəs/",
     "độ to (của âm)"
    ],
    [
     "successive",
     "/səkˈsesɪv/",
     "liên tiếp"
    ],
    [
     "property",
     "/ˈprɒpəti/",
     "đặc trưng, tính chất"
    ]
   ],
   "meo": "Đúng 3 câu hỏi của SGK trang 58–59 và PowerPoint của thầy (slide “II. Thiết kế phương án thí nghiệm”); bản tiếng Anh theo tài liệu tập huấn Lesson 15. Cho các nhóm bật thử máy phát ở âm lượng nhỏ, kéo pit-tông và lắng nghe – trải nghiệm trực tiếp giúp trả lời câu a. PowerPoint không có đáp án → đáp án ở slide 11."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "Nguyên tắc đo: d = λ/2 ⇒ v = 2df",
    "en": "The principle: d = λ/2, so v = 2df"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**a)** Độ to của âm tăng, giảm xen kẽ: to nhất ở những vị trí trong cột khí có sóng dừng (cộng hưởng), nhỏ ở các vị trí khác.",
       "en": "**a)** The loudness rises and falls in turn: it is loudest at the positions where a standing wave forms in the air column (resonance), and quieter elsewhere."
      },
      {
       "vi": "**b)** Hai vị trí liên tiếp âm to nhất cách nhau **nửa bước sóng**: d = l₂ − l₁ = λ/2 ⇒ λ = 2d.",
       "en": "**b)** Two successive loudest positions are **half a wavelength** apart: d = l₂ − l₁ = λ/2, so λ = 2d."
      },
      {
       "vi": "**c)** Đo chiều dài cột khí **l₁, l₂** ở hai vị trí âm to nhất liên tiếp và biết **tần số f** của nguồn âm.",
       "en": "**c)** Measure the air-column lengths **l₁ and l₂** at two successive loudest positions, and know the **frequency f** of the source."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**v = λf = 2df = 2(l₂ − l₁)f**",
       "en": "**v = λf = 2df = 2(l₂ − l₁)f**"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "f = 440 Hz, hai vị trí âm to nhất liên tiếp cách nhau 39 cm. Tốc độ truyền âm là",
       "en": "f = 440 Hz and two successive loudest positions are 39 cm apart. The speed of sound is"
      },
      "chon": [
       {
        "vi": "343 m/s",
        "en": "343 m/s"
       },
       {
        "vi": "172 m/s",
        "en": "172 m/s"
       },
       {
        "vi": "686 m/s",
        "en": "686 m/s"
       },
       {
        "vi": "11,3 m/s",
        "en": "11.3 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 2df = 2 · 0,39 · 440 ≈ 343 m/s.",
       "en": "v = 2df = 2 × 0.39 × 440 ≈ 343 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "The sound is loudest when the air column resonates.",
     "Âm to nhất khi cột khí cộng hưởng."
    ],
    [
     "Between two loud positions, the piston moves half a wavelength. So the wavelength is two d.",
     "Giữa hai vị trí âm to, pit-tông đi nửa bước sóng. Vậy bước sóng bằng hai d."
    ],
    [
     "Then v equals lambda f, which is two d f.",
     "Rồi v bằng lambda f, tức là hai d f."
    ]
   ],
   "hoiGV": [
    [
     "Why don't we need a stopwatch in this method?",
     "Vì sao phương pháp này không cần đồng hồ bấm giây?",
     "We measure a length and know the frequency; v = λf (ta đo chiều dài, biết tần số)."
    ],
    [
     "Read the formula aloud.",
     "Đọc to công thức.",
     "v equals two d f."
    ]
   ],
   "lenh": [
    [
     "Copy the formula into your report.",
     "Chép công thức vào báo cáo."
    ]
   ],
   "tu": [
    [
     "half a wavelength",
     "/hɑːf ə ˈweɪvleŋθ/",
     "nửa bước sóng"
    ],
    [
     "resonate",
     "/ˈrezəneɪt/",
     "cộng hưởng"
    ],
    [
     "distance",
     "/ˈdɪstəns/",
     "khoảng cách"
    ]
   ],
   "meo": "Đáp án 3 câu hỏi SGK theo trang tóm tắt (mục II, câu hỏi tự kiểm tra 1, 2, 3). Câu hỏi nhanh theo câu tự kiểm tra 3 của trang tóm tắt: 2 · 0,39 · 440 = 343,2 m/s. Nhấn mạnh: phương pháp đo gián tiếp – đo độ dài và tần số thay cho đo thời gian (5.2.NC1b: chọn giải pháp đo chính xác hơn)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Planning the experiment"
   },
   "tieu": {
    "vi": "III. Tiến hành thí nghiệm",
    "en": "III. Procedure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Điều chỉnh máy phát tần số đến giá trị 500 Hz.",
          "en": "Set the frequency of the signal generator to 500 Hz."
         },
         {
          "vi": "Dùng dây kéo pit-tông di chuyển trong ống cho đến lúc âm nghe được to nhất (lần 1). Đo chiều dài cột khí l₁, ghi vào Bảng 15.1. Thực hiện thêm hai lần nữa.",
          "en": "Pull the string to move the piston in the tube until the sound is loudest (first time). Measure the length of the air column l₁ and record it in Table 15.1. Repeat two more times."
         },
         {
          "vi": "Tiếp tục kéo pit-tông cho đến lúc lại nghe được âm to nhất (lần 2). Đo chiều dài cột khí l₂, ghi vào Bảng 15.1. Thực hiện thêm hai lần nữa.",
          "en": "Keep pulling the piston until the sound is loudest again (second time). Measure the length of the air column l₂ and record it in Table 15.1. Repeat two more times."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Mẹo tìm vị trí to nhất:** kéo chậm qua vị trí to nhất rồi kéo ngược lại; vị trí to nhất nằm giữa hai điểm âm bắt đầu nhỏ đi. Đọc vạch dấu của pit-tông ngang tầm mắt.",
         "en": "**Finding the loudest point:** move slowly past it, then back again; the loudest point is midway between the two points where the sound starts to fade. Read the marker line at eye level."
        }
       },
       {
        "p": {
         "vi": "**An toàn – bảo quản:** để âm lượng vừa phải (bảo vệ tai, không làm hỏng loa); kéo dây nhẹ, không giật mạnh; không gõ âm thoa vào vật cứng; giữ trật tự khi nhóm khác nghe; tắt máy, đưa pit-tông về vị trí ban đầu khi xong.",
         "en": "**Safety and care:** keep the volume moderate (protect your ears and the loudspeaker); pull the string gently, never jerk it; never hit a tuning fork on hard objects; keep quiet while other groups listen; switch off and return the piston to its starting point at the end."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Follow these three steps in order.",
     "Làm theo ba bước này đúng thứ tự."
    ],
    [
     "Move the piston slowly. Go past the loudest point and come back to find it exactly.",
     "Kéo pit-tông chậm. Đi qua điểm to nhất rồi quay lại để tìm chính xác."
    ],
    [
     "Next period, each group will read each position three times.",
     "Tiết sau, mỗi nhóm sẽ đọc mỗi vị trí ba lần."
    ]
   ],
   "hoiGV": [
    [
     "What do we do when the sound is loudest?",
     "Khi âm to nhất ta làm gì?",
     "Stop and read the length of the air column (dừng lại và đọc chiều dài cột khí)."
    ],
    [
     "Why do we repeat each reading three times?",
     "Vì sao mỗi vị trí đo ba lần?",
     "To find a mean value and the random error (để tính giá trị trung bình và sai số ngẫu nhiên)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, read the steps to your group.",
     "Nhóm trưởng đọc các bước cho nhóm."
    ],
    [
     "Share the jobs in your group.",
     "Phân công công việc trong nhóm."
    ]
   ],
   "tu": [
    [
     "procedure",
     "/prəˈsiːdʒə(r)/",
     "các bước tiến hành"
    ],
    [
     "eye level",
     "/aɪ ˈlevl/",
     "ngang tầm mắt"
    ],
    [
     "fade",
     "/feɪd/",
     "nhỏ dần"
    ]
   ],
   "meo": "Theo SGK trang 59 (3 bước) và PowerPoint của thầy, mục “III. Tiến hành thí nghiệm” (PowerPoint ghi “ổng thuỷ tinh”, “pít-tông” – đã sửa); bản tiếng Anh theo tài liệu tập huấn Lesson 15 (Procedure). Mẹo tìm vị trí to nhất và quy tắc an toàn soạn thêm. Phân công: 1 bạn chỉnh máy phát, 1 bạn kéo pit-tông, 1–2 bạn nghe và báo, 1 bạn đọc thước và ghi số liệu; nên đổi vai giữa các lần đo. Kết thúc tiết 1 tại đây; còn thời gian thì cho nhóm thử tìm vị trí to nhất lần 1."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "Xem ống cộng hưởng hoạt động trước khi đo",
    "en": "See a resonance tube in action before you measure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Ống cộng hưởng âm – đo tốc độ âm (video thí nghiệm, UniServe Science)",
          "en": "Sound resonance tube – calculating the speed of sound (lab video, UniServe Science)"
         },
         "yt": "cthCLX_9rRQ",
         "nguon": "YouTube – kênh UniServeScienceVIDEO, miễn phí",
         "ghi": {
          "vi": "Video thí nghiệm, không phải bài giảng; thiết bị có thể khác bộ của trường. Chiếu 1–2 phút, tắt tiếng thuyết minh nếu cần.",
          "en": "A lab video, not a lecture; the equipment may differ from ours. Show 1–2 minutes; mute the narration if needed."
         },
         "kiem": "14/12/2026: YouTube oEmbed (https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=cthCLX_9rRQ&format=json) trả 200, tiêu đề “PH WV SO LAB 70040A V0811 Sound Resonance Tube Calculate Speed of Sound”, kênh UniServeScienceVIDEO",
         "ds": [
          {
           "vi": "Quan sát: khi cột khí thay đổi chiều dài, độ to của âm thay đổi thế nào?",
           "en": "Observe: as the length of the air column changes, how does the loudness change?"
          },
          {
           "vi": "Họ đo những đại lượng nào? Có giống phương án của nhóm em không?",
           "en": "Which quantities do they measure? Is it like your group's method?"
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Ống cộng hưởng âm – đo tốc độ âm (video thí nghiệm, UniServe Science)",
          "en": "Góc Lý Tin Real experiments: Sound resonance tube – calculating the speed of sound (lab video, UniServe Science)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/cthCLX_9rRQ",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video cthCLX_9rRQ có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo tốc độ truyền âm bằng ống cộng hưởng (mô phỏng của Góc Lý Tin)",
          "en": "Speed of sound with a resonance tube (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl11-toc-do-am.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; 25 °C, 500 Hz cho cộng hưởng ở l₁ ≈ 16,1 cm, l₂ ≈ 50,7 cm",
         "ds": [
          {
           "vi": "Đặt t = 25 °C, f = 500 Hz. Kéo pit-tông từ 0 ra, tìm vị trí âm to nhất thứ nhất l₁ và thứ hai l₂.",
           "en": "Set t = 25 °C, f = 500 Hz. Pull the piston out from 0; find the first loudest position l₁ and the second l₂."
          },
          {
           "vi": "Lặp lại với f = 800 Hz.",
           "en": "Repeat with f = 800 Hz."
          },
          {
           "vi": "Đổi nhiệt độ phòng sang 10 °C và 40 °C với f = 500 Hz.",
           "en": "Change the room temperature to 10 °C and 40 °C at f = 500 Hz."
          }
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Before we measure, let's watch a resonance tube in a real lab.",
     "Trước khi đo, cùng xem ống cộng hưởng trong một phòng thí nghiệm thật."
    ],
    [
     "Listen: the sound is loud, then quiet, then loud again.",
     "Lắng nghe: âm to, rồi nhỏ, rồi lại to."
    ],
    [
     "In the simulation, the closed end is always a node and the open end is an antinode.",
     "Trong mô phỏng, đầu kín luôn là nút còn đầu hở là bụng."
    ]
   ],
   "hoiGV": [
    [
     "In the simulation, a closed tube of 0.17 m gives about 505 Hz. Why not exactly 500 Hz?",
     "Trong mô phỏng, ống một đầu kín dài 0,17 m cho khoảng 505 Hz. Vì sao không đúng 500 Hz?",
     "The app uses v = 343.5 m/s, not 340 m/s: f = 343.5/(4 × 0.17) ≈ 505 Hz (ứng dụng lấy v = 343,5 m/s)."
    ],
    [
     "Where should you listen for the loudest sound?",
     "Nên nghe âm to nhất ở đâu?",
     "Near the open end of the tube (gần miệng ống)."
    ]
   ],
   "lenh": [
    [
     "Watch carefully and take notes.",
     "Quan sát kĩ và ghi chép."
    ],
    [
     "Tell your group one thing you noticed.",
     "Kể cho nhóm một điều em nhận thấy."
    ]
   ],
   "tu": [
    [
     "resonance tube",
     "/ˈrezənəns tjuːb/",
     "ống cộng hưởng"
    ],
    [
     "harmonic",
     "/hɑːˈmɒnɪk/",
     "hoạ âm"
    ],
    [
     "longitudinal",
     "/ˌlɒŋɡɪˈtjuːdɪnl/",
     "dọc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thực hành theo nhóm hoặc luân phiên theo trạm — Slide thêm đầu tiết 2, trước khi các nhóm đo. Video là thí nghiệm trong phòng thí nghiệm (kênh UniServe Science – thư viện video thí nghiệm của các trường đại học Úc), không phải bài giảng của người khác – chỉ kiểm tra được tiêu đề, kênh qua oEmbed, thầy xem trước để chọn đoạn. Mô phỏng Walter Fendt (bản tiếng Anh, không có bản tiếng Việt) lấy v = 343,5 m/s ở 20 °C, bỏ qua đường kính ống: 343,5/(4 · 0,17) = 505 Hz. Không có mạng hoặc thiếu giờ: bỏ qua, GV làm mẫu tìm vị trí to nhất lần 1 trên bộ dụng cụ thật. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 14,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành đo",
    "en": "Period 1 · Activity 2.2. Taking measurements"
   },
   "tieu": {
    "vi": "Các nhóm đo và ghi Bảng 15.1",
    "en": "Groups measure and fill in Table 15.1"
   },
   "khoi": [
    {
     "p": {
      "vi": "Tần số nguồn âm: f = … ± … Hz",
      "en": "Frequency of the sound source: f = … ± … Hz"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Chiều dài cột khí khi âm to nhất (mm)",
        "en": "Air-column length at maximum loudness (mm)"
       },
       {
        "vi": "Lần 1",
        "en": "Trial 1"
       },
       {
        "vi": "Lần 2",
        "en": "Trial 2"
       },
       {
        "vi": "Lần 3",
        "en": "Trial 3"
       },
       {
        "vi": "Giá trị trung bình",
        "en": "Mean value"
       },
       {
        "vi": "Sai số",
        "en": "Uncertainty"
       }
      ],
      "hang": [
       [
        {
         "vi": "l₁",
         "en": "l₁"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "l̄₁ = …",
         "en": "l̄₁ = …"
        },
        {
         "vi": "Δl₁ = …",
         "en": "Δl₁ = …"
        }
       ],
       [
        {
         "vi": "l₂",
         "en": "l₂"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "l̄₂ = …",
         "en": "l̄₂ = …"
        },
        {
         "vi": "Δl₂ = …",
         "en": "Δl₂ = …"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Ghi tần số đúng như đã đặt trên máy phát (hoặc ghi trên âm thoa); sai số của f theo độ chia nhỏ nhất của màn hình máy phát.",
       "en": "Write the frequency exactly as set on the generator (or marked on the fork); the error of f is the smallest step on the generator display."
      },
      {
       "vi": "Mỗi lần đo nên đưa pit-tông về gần loa rồi kéo lại từ đầu, để ba lần đo độc lập.",
       "en": "Before each trial, push the piston back near the loudspeaker and pull it again, so that the three trials are independent."
      },
      {
       "vi": "Sự cố nào gặp phải và đã khắc phục thế nào? Ghi vào báo cáo (xem slide 19).",
       "en": "Which problems did you meet and how did you fix them? Write them in your report (see slide 19)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now it's your turn. You have fourteen minutes.",
     "Đến lượt các em. Các em có mười bốn phút."
    ],
    [
     "Find the first loudest position three times, then the second loudest position three times.",
     "Tìm vị trí to nhất lần 1 ba lần, rồi vị trí to nhất lần 2 ba lần."
    ],
    [
     "Write every reading honestly, even a strange one.",
     "Ghi mọi số đo trung thực, kể cả số lạ."
    ]
   ],
   "hoiGV": [
    [
     "Are your three readings exactly the same? Why not?",
     "Ba lần đo của nhóm có giống hệt nhau không? Vì sao?",
     "Slightly different: it is hard to judge the loudest point by ear (hơi khác vì khó nghe chính xác điểm to nhất)."
    ],
    [
     "Roughly how long is l₁ at 500 Hz? Does your reading agree?",
     "Ở 500 Hz, l₁ khoảng bao nhiêu? Số đo của nhóm có phù hợp không?",
     "About 17 cm, i.e. 170 mm (khoảng 170 mm)."
    ]
   ],
   "lenh": [
    [
     "Start measuring now. Fourteen minutes!",
     "Bắt đầu đo. Mười bốn phút!"
    ],
    [
     "Change roles after each trial.",
     "Đổi vai sau mỗi lần đo."
    ],
    [
     "Keep quiet while other groups are listening.",
     "Giữ trật tự khi nhóm khác đang nghe."
    ]
   ],
   "tu": [
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo"
    ],
    [
     "maximum loudness",
     "/ˈmæksɪməm ˈlaʊdnəs/",
     "độ to cực đại"
    ],
    [
     "data table",
     "/ˈdeɪtə ˈteɪbl/",
     "bảng số liệu"
    ]
   ],
   "meo": "Theo Bảng 15.1 SGK (chiều dài cột không khí khi âm to nhất (mm); Lần 1, 2, 3; Giá trị trung bình; Sai số; dòng “Tần số nguồn âm f = … ± … Hz”) và slide “IV. Kết quả thí nghiệm” trong PowerPoint của thầy. Năng lực số 1.3.NC1a: khuyến khích nhập số liệu vào bảng tính ngay (slide 19); 5.1.NC1a: ghi sự cố. Ồn là khó khăn lớn nhất của bài: các nhóm thay nhau nghe, hoặc đo lần lượt từng nhóm; có thể áp tai gần miệng ống."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Tính bước sóng, tốc độ truyền âm và sai số",
    "en": "Calculating the wavelength, the speed of sound and the uncertainty"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**l̄₁ = (l₁ + l₁′ + l₁″)/3**; Δl₁ = trung bình các |l̄₁ − l₁ᵢ| (tương tự với l₂)",
          "en": "**l̄₁ = (l₁ + l₁′ + l₁″)/3**; Δl₁ = the mean of |l̄₁ − l₁ᵢ| (the same for l₂)"
         },
         {
          "vi": "a) **d = l̄₂ − l̄₁**",
          "en": "a) **d = l̄₂ − l̄₁**"
         },
         {
          "vi": "b) **v̄ = λf = 2df**",
          "en": "b) **v̄ = λf = 2df**"
         }
        ]
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "c) **Δd = Δl₁ + Δl₂**; δd = Δd/d",
          "en": "c) **Δd = Δl₁ + Δl₂**; δd = Δd/d"
         },
         {
          "vi": "**δv = δd + δf**; **Δv = δv · v̄**",
          "en": "**δv = δd + δf**; **Δv = δv · v̄**"
         },
         {
          "vi": "Ghi kết quả: **v = v̄ ± Δv**; so sánh với khoảng 340 m/s.",
          "en": "Write the result: **v = v̄ ± Δv**; compare it with about 340 m/s."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "Δv viết 1 chữ số có nghĩa; v̄ làm tròn đến cùng hàng với Δv. Nếu tổ quy ước tính cả sai số dụng cụ của thước (vd. nửa độ chia nhỏ nhất 0,5 mm) thì cộng vào Δl₁, Δl₂.",
      "en": "Write Δv with 1 significant figure; round v̄ to the same place as Δv. If the department includes the instrument error of the scale (e.g. half the smallest division, 0.5 mm), add it to Δl₁ and Δl₂."
     }
    }
   ],
   "giang": [
    [
     "First find the mean lengths and their errors.",
     "Trước hết tìm chiều dài trung bình và sai số."
    ],
    [
     "The error of a difference is the sum of the errors.",
     "Sai số của một hiệu bằng tổng các sai số."
    ],
    [
     "The relative error of v is the relative error of d plus the relative error of f.",
     "Sai số tỉ đối của v bằng sai số tỉ đối của d cộng sai số tỉ đối của f."
    ]
   ],
   "hoiGV": [
    [
     "Why do we add the errors of l₁ and l₂ when we subtract them?",
     "Vì sao lấy hiệu l₂ − l₁ mà sai số lại cộng?",
     "In the worst case both errors push d the same way, so they add (trường hợp xấu nhất hai sai số cùng làm d lệch một phía)."
    ]
   ],
   "lenh": [
    [
     "Copy the formulas into your report.",
     "Chép các công thức vào báo cáo."
    ]
   ],
   "tu": [
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
    ],
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tỉ đối"
    ],
    [
     "absolute error",
     "/ˈæbsəluːt ˈerə(r)/",
     "sai số tuyệt đối"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Tính toán theo nhóm, so sánh kết quả — Theo phần “Xử lí kết quả thí nghiệm” SGK trang 59 (a: d = l₂ − l₁; b: v = λf = 2df; c: sai số; d: câu giải thích – slide 17) và trang tóm tắt mục IV; công thức sai số theo Vật lí 10 Bài 3 (sai số của tổng/hiệu, tích/thương). Số 2 trong v = 2df là số chính xác, không có sai số."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Ví dụ: f = 500 ± 1 Hz (số liệu minh hoạ)",
    "en": "Example: f = 500 ± 1 Hz (sample data)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Chiều dài cột khí (mm)",
        "en": "Air-column length (mm)"
       },
       {
        "vi": "Lần 1",
        "en": "Trial 1"
       },
       {
        "vi": "Lần 2",
        "en": "Trial 2"
       },
       {
        "vi": "Lần 3",
        "en": "Trial 3"
       },
       {
        "vi": "Trung bình",
        "en": "Mean"
       },
       {
        "vi": "Sai số",
        "en": "Uncertainty"
       }
      ],
      "hang": [
       [
        {
         "vi": "l₁",
         "en": "l₁"
        },
        {
         "vi": "168",
         "en": "168"
        },
        {
         "vi": "170",
         "en": "170"
        },
        {
         "vi": "169",
         "en": "169"
        },
        {
         "vi": "169",
         "en": "169"
        },
        {
         "vi": "0,7",
         "en": "0.7"
        }
       ],
       [
        {
         "vi": "l₂",
         "en": "l₂"
        },
        {
         "vi": "510",
         "en": "510"
        },
        {
         "vi": "512",
         "en": "512"
        },
        {
         "vi": "511",
         "en": "511"
        },
        {
         "vi": "511",
         "en": "511"
        },
        {
         "vi": "0,7",
         "en": "0.7"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "d = 511 − 169 = 342 mm = 0,342 m ⇒ λ = 2d = 0,684 m; v̄ = 2df = 2 · 0,342 · 500 = 342 m/s.",
       "en": "d = 511 − 169 = 342 mm = 0.342 m, so λ = 2d = 0.684 m; v̄ = 2df = 2 × 0.342 × 500 = 342 m/s."
      },
      {
       "vi": "Δd = 0,7 + 0,7 = 1,4 mm ⇒ δd = 1,4/342 ≈ 0,4%; δf = 1/500 = 0,2%; δv ≈ 0,6%.",
       "en": "Δd = 0.7 + 0.7 = 1.4 mm, so δd = 1.4/342 ≈ 0.4%; δf = 1/500 = 0.2%; δv ≈ 0.6%."
      },
      {
       "vi": "Δv = 0,006 · 342 ≈ 2 m/s. **Kết quả: v = 342 ± 2 m/s.**",
       "en": "Δv = 0.006 × 342 ≈ 2 m/s. **Result: v = 342 ± 2 m/s.**"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với số liệu trên, tỉ số l̄₂/l̄₁ gần bằng bao nhiêu? Điều này phù hợp với lí thuyết vì",
       "en": "With these data, l̄₂/l̄₁ is close to which value? This agrees with the theory because"
      },
      "chon": [
       {
        "vi": "3, vì l₂ ≈ 3λ/4 và l₁ ≈ λ/4",
        "en": "3, because l₂ ≈ 3λ/4 and l₁ ≈ λ/4"
       },
       {
        "vi": "2, vì l₂ = 2l₁",
        "en": "2, because l₂ = 2l₁"
       },
       {
        "vi": "4, vì l₂ = λ",
        "en": "4, because l₂ = λ"
       },
       {
        "vi": "1,5, vì l₂ = λ/2",
        "en": "1.5, because l₂ = λ/2"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "511/169 ≈ 3,02 ≈ 3: đúng với l₁ ≈ λ/4, l₂ ≈ 3λ/4 (hơi lệch do hiệu chỉnh đầu ống – slide 17).",
       "en": "511/169 ≈ 3.02 ≈ 3: this matches l₁ ≈ λ/4 and l₂ ≈ 3λ/4 (the small difference is due to the end correction – slide 17)."
      }
     }
    }
   ],
   "giang": [
    [
     "Here is an example with sample data at five hundred hertz.",
     "Đây là ví dụ với số liệu minh hoạ ở năm trăm héc."
    ],
    [
     "The distance between the two loud positions is three hundred and forty-two millimetres.",
     "Khoảng cách giữa hai vị trí âm to là ba trăm bốn mươi hai mi-li-mét."
    ],
    [
     "So v equals three hundred and forty-two plus or minus two metres per second.",
     "Vậy v bằng 342 cộng trừ 2 mét trên giây."
    ]
   ],
   "hoiGV": [
    [
     "Check: what is the mean of 168, 170 and 169?",
     "Kiểm tra: trung bình của 168, 170 và 169 là bao nhiêu?",
     "169 mm."
    ],
    [
     "Read the result aloud in English.",
     "Đọc to kết quả bằng tiếng Anh.",
     "v equals three hundred and forty-two plus or minus two metres per second."
    ]
   ],
   "lenh": [
    [
     "Now process your own data in the same way.",
     "Giờ xử lí số liệu của nhóm theo cách tương tự."
    ]
   ],
   "tu": [
    [
     "sample data",
     "/ˈsɑːmpl ˈdeɪtə/",
     "số liệu minh hoạ"
    ],
    [
     "millimetre",
     "/ˈmɪlimiːtə(r)/",
     "mi-li-mét"
    ],
    [
     "round",
     "/raʊnd/",
     "làm tròn"
    ]
   ],
   "meo": "SỐ LIỆU MINH HOẠ, lấy đúng như trang tóm tắt (bai/vl11-b15-thuc-hanh-toc-do-am.json), không phải số liệu SGK. Đã tính lại: l̄₁ = 507/3 = 169 mm, Δl₁ = (1 + 1 + 0)/3 = 0,67 ≈ 0,7 mm; l̄₂ = 1533/3 = 511 mm, Δl₂ ≈ 0,7 mm; d = 342 mm; v̄ = 342 m/s; Δd = 1,4 mm (dùng giá trị đã làm tròn như trang tóm tắt; tính chính xác 1,33 mm); δd = 0,41%; δf = 0,2%; δv ≈ 0,6%; Δv = 2,05 ≈ 2 m/s. 511/169 = 3,02."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "d) Vì sao không tính tốc độ âm từ riêng l₁ hay l₂ mà phải dùng l₂ − l₁?",
    "en": "d) Why not use l₁ or l₂ alone? Why use l₂ − l₁?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bụng sóng ở đầu hở **không nằm đúng tại miệng ống** mà hơi lệch ra ngoài một đoạn e (hiệu chỉnh đầu ống).",
       "en": "The antinode at the open end is **not exactly at the mouth of the tube** but a small distance e outside it (the end correction)."
      },
      {
       "vi": "Vì vậy l₁ + e = λ/4 và l₂ + e = 3λ/4: dùng riêng l₁ (hay l₂) sẽ cho λ và v **nhỏ hơn** thực tế.",
       "en": "So l₁ + e = λ/4 and l₂ + e = 3λ/4: using l₁ (or l₂) alone gives a λ and a v that are **too small**."
      },
      {
       "vi": "Lấy hiệu: (l₂ + e) − (l₁ + e) = l₂ − l₁ = λ/2 – đoạn e **bị triệt tiêu**, kết quả chính xác hơn.",
       "en": "Take the difference: (l₂ + e) − (l₁ + e) = l₂ − l₁ = λ/2 – e **cancels out**, so the result is more accurate."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Âm thoa 512 Hz cho hai vị trí âm to nhất ở l₁ = 16,0 cm và l₂ = 49,5 cm. Tốc độ truyền âm và hiệu chỉnh đầu ống e lần lượt khoảng",
       "en": "A 512 Hz tuning fork gives loudest positions at l₁ = 16.0 cm and l₂ = 49.5 cm. The speed of sound and the end correction e are about"
      },
      "chon": [
       {
        "vi": "343 m/s và 0,8 cm",
        "en": "343 m/s and 0.8 cm"
       },
       {
        "vi": "328 m/s và 0 cm",
        "en": "328 m/s and 0 cm"
       },
       {
        "vi": "343 m/s và 16,0 cm",
        "en": "343 m/s and 16.0 cm"
       },
       {
        "vi": "686 m/s và 0,8 cm",
        "en": "686 m/s and 0.8 cm"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "λ/2 = 49,5 − 16,0 = 33,5 cm ⇒ λ = 67,0 cm; v = 0,670 · 512 ≈ 343 m/s; λ/4 = 16,75 cm ⇒ e = 16,75 − 16,0 ≈ 0,8 cm. (Nếu dùng riêng l₁: v = 4 · 0,160 · 512 ≈ 328 m/s – nhỏ hơn thực tế.)",
       "en": "λ/2 = 49.5 − 16.0 = 33.5 cm, so λ = 67.0 cm; v = 0.670 × 512 ≈ 343 m/s; λ/4 = 16.75 cm, so e = 16.75 − 16.0 ≈ 0.8 cm. (Using l₁ alone: v = 4 × 0.160 × 512 ≈ 328 m/s – too small.)"
      }
     }
    }
   ],
   "giang": [
    [
     "The antinode is not exactly at the mouth of the tube. It is a little outside.",
     "Bụng sóng không nằm đúng ở miệng ống. Nó hơi lệch ra ngoài."
    ],
    [
     "This small extra length is the same for both positions, so it cancels when we subtract.",
     "Đoạn dư nhỏ này như nhau ở cả hai vị trí, nên bị triệt tiêu khi trừ."
    ]
   ],
   "hoiGV": [
    [
     "In the sample data, λ/4 is 171 mm but l₁ is 169 mm. What is e?",
     "Trong số liệu mẫu, λ/4 = 171 mm còn l₁ = 169 mm. e bằng bao nhiêu?",
     "e ≈ 2 mm (171 − 169)."
    ],
    [
     "Is the speed calculated from l₁ alone too big or too small?",
     "Tốc độ tính từ riêng l₁ lớn hơn hay nhỏ hơn thực tế?",
     "Too small, because l₁ is shorter than λ/4 (nhỏ hơn, vì l₁ ngắn hơn λ/4)."
    ]
   ],
   "lenh": [
    [
     "Explain question d to your partner in one minute.",
     "Giải thích câu d cho bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "end correction",
     "/end kəˈrekʃn/",
     "hiệu chỉnh đầu ống"
    ],
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ],
    [
     "mouth of the tube",
     "/maʊθ əv ðə tjuːb/",
     "miệng ống"
    ]
   ],
   "meo": "Câu d của phần xử lí kết quả SGK trang 59 (PowerPoint không có đáp án); đáp án theo trang tóm tắt (“Vì sao không tính tốc độ truyền âm từ riêng l₁?”). Câu hỏi nhanh theo bài E3 của tài liệu tập huấn (Lesson 15, 512 Hz, 16,0 cm và 49,5 cm), đáp số tính lại: λ = 67,0 cm, v = 343,0 m/s, e = 0,75 ≈ 0,8 cm; dùng riêng l₁: 327,7 ≈ 328 m/s. Không cần đưa công thức e theo đường kính ống – chỉ cần hiểu e bị triệt tiêu."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Báo cáo thực hành và nhận xét kết quả",
    "en": "Lab report and evaluation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mục đích; cơ sở lí thuyết (sóng dừng trong cột khí, l = (2n + 1)λ/4, d = λ/2, v = 2df).",
       "en": "Aim; theory (standing waves in an air column, l = (2n + 1)λ/4, d = λ/2, v = 2df)."
      },
      {
       "vi": "Dụng cụ; sơ đồ bố trí; các bước tiến hành.",
       "en": "Apparatus; set-up diagram; procedure."
      },
      {
       "vi": "Bảng 15.1 (f, l₁, l₂ của 3 lần đo); tính l̄₁, l̄₂, d, v̄, Δv; ghi v = v̄ ± Δv.",
       "en": "Table 15.1 (f, l₁ and l₂ for three trials); calculate l̄₁, l̄₂, d, v̄ and Δv; write v = v̄ ± Δv."
      },
      {
       "vi": "Nhận xét: so sánh với khoảng 340 m/s (ở 20 °C khoảng 343 m/s); trả lời câu d; nguyên nhân sai số (nghe vị trí to nhất bằng tai, tiếng ồn, đọc thước, sai số tần số); sự cố và cách khắc phục.",
       "en": "Evaluation: compare with about 340 m/s (about 343 m/s at 20 °C); answer question d; sources of error (judging the loudest point by ear, noise, reading the scale, the error of f); problems and how you fixed them."
      },
      {
       "vi": "Đề xuất cải tiến: phòng yên tĩnh hơn, dùng micro và ứng dụng đo độ to thay cho tai, đo ở nhiều tần số rồi lấy trung bình…",
       "en": "Improvements: a quieter room, a microphone and a sound-level app instead of ears, several frequencies and an average…"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Mẫu câu nhận xét: “Our value is close to 340 metres per second.” · “The main source of error was judging the loudest point by ear.”",
      "en": "Sentence frames: “Our value is close to 340 metres per second.” · “The main source of error was judging the loudest point by ear.”"
     }
    }
   ],
   "giang": [
    [
     "Each group writes one lab report.",
     "Mỗi nhóm viết một báo cáo thực hành."
    ],
    [
     "In the evaluation, compare your result with three hundred and forty metres per second and give the main source of error.",
     "Trong phần nhận xét, so sánh kết quả với 340 m/s và nêu nguồn sai số chính."
    ]
   ],
   "hoiGV": [
    [
     "What was the main source of error in your group?",
     "Nguồn sai số chính của nhóm em là gì?",
     "Judging the loudest point by ear; background noise (nghe điểm to nhất bằng tai; tiếng ồn)."
    ],
    [
     "Why might your value be a little different from 340 m/s?",
     "Vì sao giá trị của nhóm có thể hơi khác 340 m/s?",
     "The speed of sound depends on temperature; and measurement errors (tốc độ âm phụ thuộc nhiệt độ; sai số đo)."
    ]
   ],
   "lenh": [
    [
     "Write the evaluation in English if you can.",
     "Viết phần nhận xét bằng tiếng Anh nếu có thể."
    ]
   ],
   "tu": [
    [
     "lab report",
     "/læb rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "evaluation",
     "/ɪˌvæljuˈeɪʃn/",
     "nhận xét, đánh giá"
    ],
    [
     "temperature",
     "/ˈtemprətʃə(r)/",
     "nhiệt độ"
    ]
   ],
   "meo": "PowerPoint của thầy có slide “Link tải Mẫu Báo cáo thực hành” (liên kết rút gọn – không đưa vào bài giảng; thầy phát mẫu của trường). Mẫu báo cáo theo cấu trúc chung các bài thực hành. Tốc độ âm trong không khí tăng theo nhiệt độ (khoảng 331 m/s ở 0 °C, 343 m/s ở 20 °C) – chỉ nêu định tính; phòng học khoảng 30 °C có thể cho khoảng 349 m/s. Lớp khá (Mức 3 CLIL): viết phần nhận xét bằng tiếng Anh. Phẩm chất trung thực: nộp bảng số liệu gốc cuối tiết."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Bảng tính số liệu và xử lí sự cố kĩ thuật",
    "en": "A data spreadsheet and fixing technical problems"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**1.3.NC1a – Bảng tính** (hoặc kẻ trên giấy nếu không có máy); hàng 2–4: lần 1–3, hàng 5: trung bình; f = 500 Hz:",
         "en": "**1.3.NC1a – Spreadsheet** (or a paper table if there is no computer); rows 2–4: trials 1–3, row 5: mean; f = 500 Hz:"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "A: Lần",
           "en": "A: Trial"
          },
          {
           "vi": "B: l₁ (m)",
           "en": "B: l₁ (m)"
          },
          {
           "vi": "C: l₂ (m)",
           "en": "C: l₂ (m)"
          },
          {
           "vi": "D: d (m)",
           "en": "D: d (m)"
          },
          {
           "vi": "E: v (m/s)",
           "en": "E: v (m/s)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,168",
            "en": "0.168"
           },
           {
            "vi": "0,510",
            "en": "0.510"
           },
           {
            "vi": "=C2-B2",
            "en": "=C2-B2"
           },
           {
            "vi": "=2*D2*500",
            "en": "=2*D2*500"
           }
          ],
          [
           {
            "vi": "TB",
            "en": "Mean"
           },
           {
            "vi": "=AVERAGE(B2:B4)",
            "en": "=AVERAGE(B2:B4)"
           },
           {
            "vi": "=AVERAGE(C2:C4)",
            "en": "=AVERAGE(C2:C4)"
           },
           {
            "vi": "=C5-B5",
            "en": "=C5-B5"
           },
           {
            "vi": "=2*D5*500",
            "en": "=2*D5*500"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**5.1.NC1a – Sự cố thường gặp:**",
         "en": "**5.1.NC1a – Common problems:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Khó nghe ra vị trí to nhất → giảm tiếng ồn, giảm âm lượng, áp tai gần miệng ống, thay nhau nghe.",
          "en": "Hard to hear the loudest point → reduce noise, lower the volume, put your ear near the mouth of the tube, take turns to listen."
         },
         {
          "vi": "Loa rè, âm méo → giảm biên độ; kiểm tra dây nối loa.",
          "en": "The loudspeaker buzzes, the sound is distorted → reduce the amplitude; check the leads."
         },
         {
          "vi": "Số tần số trên màn hình nhảy, không ổn định → kiểm tra nguồn, chờ máy ổn định, ghi đúng giá trị.",
          "en": "The frequency display keeps changing → check the power supply, wait for it to settle, record the right value."
         },
         {
          "vi": "Pit-tông kẹt, dây kéo rối → kéo nhẹ, kiểm tra ròng rọc.",
          "en": "The piston sticks or the string tangles → pull gently, check the pulley."
         },
         {
          "vi": "Chỉ tìm được 1 vị trí to nhất → tần số quá thấp, chọn f khoảng 400 Hz trở lên.",
          "en": "Only one loudest position → the frequency is too low; choose about 400 Hz or more."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Type your data into a spreadsheet. The computer calculates d and v for you.",
     "Nhập số liệu vào bảng tính. Máy tính sẽ tính d và v giúp các em."
    ],
    [
     "Enter the lengths in metres, so that v comes out in metres per second.",
     "Nhập chiều dài bằng mét để v ra đơn vị mét trên giây."
    ],
    [
     "If something goes wrong, use this table to find the problem.",
     "Nếu có trục trặc, dùng bảng này để tìm lỗi."
    ]
   ],
   "hoiGV": [
    [
     "What formula do you type in cell E2?",
     "Ô E2 gõ công thức gì?",
     "=2*D2*500."
    ],
    [
     "At 250 Hz a group finds only one loud position. Why?",
     "Ở 250 Hz một nhóm chỉ tìm được một vị trí to. Vì sao?",
     "λ = 1.36 m, so 3λ/4 = 1.02 m is longer than the tube (3λ/4 dài hơn ống)."
    ]
   ],
   "lenh": [
    [
     "Type the formulas and check the results with your calculator.",
     "Gõ công thức và kiểm tra kết quả bằng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "cell",
     "/sel/",
     "ô (bảng tính)"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "troubleshoot",
     "/ˈtrʌblʃuːt/",
     "xử lí sự cố"
    ]
   ],
   "meo": "Hoạt động năng lực số theo Phụ lục III Bài 15: 1.3.NC1a (tổ chức, lưu trữ, truy xuất số liệu tần số, bước sóng), 5.1.NC1a (nhiễu âm, lỗi máy phát tần số). Làm được khi không có mạng: bảng tính offline (Excel, LibreOffice) hoặc kẻ bảng giấy cùng cột. Đã tính lại: điều kiện có 2 vị trí trong ống 0,66 m: 3λ/4 ≤ 0,66 m ⇒ λ ≤ 0,88 m ⇒ f ≥ 340/0,88 ≈ 386 Hz; ở 250 Hz: λ = 1,36 m, 3λ/4 = 1,02 m. Hàng 1 bảng tính dùng số liệu mẫu slide 16 (0,168 m; 0,510 m → d = 0,342 m, v = 342 m/s)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 2 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Ứng dụng đo tốc độ âm hoạt động thế nào? Kiểm thử khoảng cách",
    "en": "How does a speed-of-sound app work? Testing the distance"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**NLc – Quy trình xử lí tự động** (hai micro cách nhau L, vỗ tay ở phía micro 1):",
         "en": "**NLc – Automatic processing** (two microphones L apart, a clap near microphone 1):"
        }
       },
       {
        "ds": [
         {
          "vi": "**Thu dữ liệu:** hai micro ghi âm hàng chục nghìn mẫu mỗi giây.",
          "en": "**Collect data:** the two microphones record tens of thousands of samples per second."
         },
         {
          "vi": "**Lọc nhiễu:** bỏ tiếng ồn nền.",
          "en": "**Filter noise:** remove the background noise."
         },
         {
          "vi": "**Tìm đỉnh tín hiệu** ở mỗi micro ⇒ thời gian trễ Δt.",
          "en": "**Find the signal peak** at each microphone, which gives the time delay Δt."
         },
         {
          "vi": "**Tính và hiển thị:** v = L/Δt.",
          "en": "**Calculate and display:** v = L/Δt."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**NLd – Kiểm thử tham số L** (số liệu minh hoạ; sai số đo thời gian khoảng 0,1 ms):",
         "en": "**NLd – Testing the setting L** (sample data; the timing error is about 0.1 ms):"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "L (m)",
           "en": "L (m)"
          },
          {
           "vi": "Δt (ms)",
           "en": "Δt (ms)"
          },
          {
           "vi": "v = L/Δt (m/s)",
           "en": "v = L/Δt (m/s)"
          },
          {
           "vi": "0,1 ms/Δt",
           "en": "0.1 ms/Δt"
          }
         ],
         "hang": [
          [
           {
            "vi": "0,50",
            "en": "0.50"
           },
           {
            "vi": "1,6",
            "en": "1.6"
           },
           {
            "vi": "313",
            "en": "313"
           },
           {
            "vi": "6%",
            "en": "6%"
           }
          ],
          [
           {
            "vi": "1,00",
            "en": "1.00"
           },
           {
            "vi": "2,9",
            "en": "2.9"
           },
           {
            "vi": "345",
            "en": "345"
           },
           {
            "vi": "3%",
            "en": "3%"
           }
          ],
          [
           {
            "vi": "2,00",
            "en": "2.00"
           },
           {
            "vi": "5,9",
            "en": "5.9"
           },
           {
            "vi": "339",
            "en": "339"
           },
           {
            "vi": "2%",
            "en": "2%"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Nhóm thảo luận: chọn L nào? Vì sao? Kiểm tra kết quả của ứng dụng bằng cách nào?",
         "en": "Discuss: which L would you choose? Why? How can you check the app's result?"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A phone app can measure the speed of sound with two microphones.",
     "Một ứng dụng điện thoại có thể đo tốc độ âm bằng hai micro."
    ],
    [
     "It collects data, filters the noise, finds the peaks and calculates the time delay.",
     "Nó thu dữ liệu, lọc nhiễu, tìm đỉnh và tính thời gian trễ."
    ],
    [
     "Like an AI system, it must be tested. A bigger distance gives a smaller relative error.",
     "Giống hệ thống AI, nó phải được kiểm thử. Khoảng cách lớn hơn cho sai số tỉ đối nhỏ hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why is the result at half a metre less reliable?",
     "Vì sao kết quả ở nửa mét kém tin cậy?",
     "Δt is very short, so a 0.1 ms timing error is about 6% (Δt rất ngắn, sai số 0,1 ms chiếm khoảng 6%)."
    ],
    [
     "How can we check the app?",
     "Kiểm tra ứng dụng bằng cách nào?",
     "Compare it with our resonance-tube result or the known value (so với kết quả ống cộng hưởng hoặc giá trị đã biết)."
    ]
   ],
   "lenh": [
    [
     "Calculate v for each row and choose the best distance.",
     "Tính v cho từng hàng và chọn khoảng cách tốt nhất."
    ],
    [
     "Present your choice in one minute.",
     "Trình bày lựa chọn trong một phút."
    ]
   ],
   "tu": [
    [
     "time delay",
     "/taɪm dɪˈleɪ/",
     "thời gian trễ"
    ],
    [
     "peak",
     "/piːk/",
     "đỉnh (tín hiệu)"
    ],
    [
     "test",
     "/test/",
     "kiểm thử"
    ]
   ],
   "meo": "Theo Phụ lục III Bài 15: mục tiêu AI (quy trình xử lí dữ liệu tự động: lọc nhiễu, xác định đỉnh sóng ~ các bước huấn luyện, đánh giá của AI), NLc (micro → thuật toán tính thời gian trễ → vận tốc), NLd (kiểm thử, điều chỉnh tham số đầu vào – khoảng cách nguồn âm). SỐ LIỆU MINH HOẠ, đã tính lại: 0,50/0,0016 = 312,5 ≈ 313; 1,00/0,0029 = 344,8 ≈ 345; 2,00/0,0059 = 339,0 m/s; 0,1/1,6 = 6,3%, 0,1/2,9 = 3,4%, 0,1/5,9 = 1,7%. Kết luận mong đợi: chọn L lớn (2 m) vì sai số tỉ đối của Δt nhỏ nhất; đối chiếu với phép đo chuẩn. Hoạt động làm trên giấy, không cần mạng; nếu có ứng dụng thật (vd. các ứng dụng thí nghiệm trên điện thoại) thì cho nhóm thử."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3.1. Luyện tập",
    "en": "Period 2 · Activity 3.1. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật",
    "en": "Game: Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "f = 500 Hz, hai vị trí âm to nhất liên tiếp cách nhau 34 cm. Tốc độ truyền âm là bao nhiêu?",
         "en": "f = 500 Hz and two successive loudest positions are 34 cm apart. What is the speed of sound?"
        },
        "chon": [
         "340 m/s",
         "170 m/s",
         "680 m/s",
         "17 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v = 2df = 2 · 0,34 · 500 = 340 m/s.",
         "en": "v = 2df = 2 × 0.34 × 500 = 340 m/s."
        }
       },
       {
        "cau": {
         "vi": "Vì sao khi kéo pit-tông, ở một số vị trí âm nghe được to nhất?",
         "en": "Why is the sound loudest at certain positions of the piston?"
        },
        "dap": {
         "vi": "Ở các vị trí đó cột khí có sóng dừng (cộng hưởng): l = (2n + 1)λ/4, nút ở pit-tông, bụng ở đầu hở.",
         "en": "At those positions there is a standing wave in the air column (resonance): l = (2n + 1)λ/4, a node at the piston and an antinode at the open end."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.",
         "en": "Lucky box! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Âm 680 Hz, tốc độ 340 m/s. Hai vị trí liên tiếp của pit-tông cho âm to nhất cách nhau bao nhiêu?",
         "en": "A 680 Hz sound travels at 340 m/s. How far apart are two successive loudest piston positions?"
        },
        "dap": {
         "vi": "λ = 340/680 = 0,5 m; d = λ/2 = 0,25 m = 25 cm.",
         "en": "λ = 340/680 = 0.5 m; d = λ/2 = 0.25 m = 25 cm."
        }
       },
       {
        "cau": {
         "vi": "Tăng tần số của máy phát thì khoảng cách d giữa hai vị trí âm to nhất thay đổi thế nào?",
         "en": "If the frequency of the generator is increased, how does the distance d between two loudest positions change?"
        },
        "chon": [
         "Giảm · decreases",
         "Tăng · increases",
         "Không đổi · stays the same",
         "Tăng gấp đôi · doubles"
        ],
        "dung": 0,
        "dap": {
         "vi": "d = λ/2 = v/(2f): f tăng thì d giảm.",
         "en": "d = λ/2 = v/(2f): when f increases, d decreases."
        }
       },
       {
        "cau": {
         "vi": "δd = 0,4%, δf = 0,2%, v̄ = 342 m/s. Tính Δv và ghi kết quả.",
         "en": "δd = 0.4%, δf = 0.2%, v̄ = 342 m/s. Find Δv and write the result."
        },
        "dap": {
         "vi": "δv = 0,4% + 0,2% = 0,6%; Δv = 0,006 · 342 ≈ 2 m/s; v = 342 ± 2 m/s.",
         "en": "δv = 0.4% + 0.2% = 0.6%; Δv = 0.006 × 342 ≈ 2 m/s; v = 342 ± 2 m/s."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play a game. Each team chooses a box.",
     "Cùng chơi trò chơi. Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Explain your answer in one sentence.",
     "Giải thích đáp án trong một câu.",
     "For example: d is half a wavelength, so the wavelength is 0.68 m and v is 340 m/s."
    ]
   ],
   "lenh": [
    [
     "Team two, choose a box.",
     "Đội hai chọn hộp."
    ],
    [
     "You have thirty seconds.",
     "Các em có ba mươi giây."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp bí mật"
    ],
    [
     "team",
     "/tiːm/",
     "đội"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân — Soạn thêm (PowerPoint không có phần luyện tập). Đáp số đã tính lại: 2 · 0,34 · 500 = 340 m/s; 340/680 = 0,5 m → 25 cm (câu tự kiểm tra 4 của trang tóm tắt); d = v/(2f); 0,006 · 342 = 2,05 ≈ 2 m/s. Ô 2 ôn câu hỏi thiết kế a."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Ống nhạc và tốc độ âm trong các môi trường",
    "en": "Musical tubes and the speed of sound in different media"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Em có thể (SGK):** chế tạo đàn K'lông pút bằng các ống nứa hoặc ống nhựa rỗng có độ dài khác nhau, phát ra âm có tần số bằng tần số các nốt nhạc cơ bản. Ví dụ ống một đầu kín (âm cơ bản l = λ/4 = v/4f, v = 340 m/s): nốt La 440 Hz cần ống dài khoảng 19 cm; nốt Đô 262 Hz khoảng 32 cm.",
      "en": "**You can (textbook):** make a K'long put from bamboo or plastic tubes of different lengths that give the frequencies of the basic notes. For a tube closed at one end (fundamental l = λ/4 = v/4f, v = 340 m/s): the note A (440 Hz) needs a tube about 19 cm long; the note C (262 Hz) about 32 cm."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Môi trường",
        "en": "Medium"
       },
       {
        "vi": "Không khí",
        "en": "Air"
       },
       {
        "vi": "Nước",
        "en": "Water"
       },
       {
        "vi": "Gỗ",
        "en": "Wood"
       },
       {
        "vi": "Thuỷ tinh",
        "en": "Glass"
       },
       {
        "vi": "Thép",
        "en": "Steel"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tốc độ (m/s)",
         "en": "Speed (m/s)"
        },
        {
         "vi": "340",
         "en": "340"
        },
        {
         "vi": "1 500",
         "en": "1 500"
        },
        {
         "vi": "3 400",
         "en": "3 400"
        },
        {
         "vi": "5 500",
         "en": "5 500"
        },
        {
         "vi": "6 100",
         "en": "6 100"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo Bảng 15.2, âm truyền dọc một thanh ray thép dài 1 km mất khoảng",
       "en": "From Table 15.2, sound travels along a 1 km steel rail in about"
      },
      "chon": [
       {
        "vi": "0,16 s",
        "en": "0.16 s"
       },
       {
        "vi": "2,9 s",
        "en": "2.9 s"
       },
       {
        "vi": "6,1 s",
        "en": "6.1 s"
       },
       {
        "vi": "1,6 s",
        "en": "1.6 s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "t = 1 000/6 100 ≈ 0,16 s, còn trong không khí 1 000/340 ≈ 2,9 s – vì vậy áp tai vào đường ray nghe được tàu từ rất sớm.",
       "en": "t = 1 000/6 100 ≈ 0.16 s, while in air it takes 1 000/340 ≈ 2.9 s – that is why you can hear a train early by listening to the rail."
      }
     }
    }
   ],
   "giang": [
    [
     "A shorter tube gives a higher note. Musicians use this idea in wind instruments.",
     "Ống ngắn hơn cho âm cao hơn. Nhạc công dùng ý tưởng này trong nhạc cụ hơi."
    ],
    [
     "Sound travels fastest in solids and slowest in gases.",
     "Âm truyền nhanh nhất trong chất rắn và chậm nhất trong chất khí."
    ]
   ],
   "hoiGV": [
    [
     "Which tube gives the higher note, 19 cm or 32 cm?",
     "Ống nào cho âm cao hơn, 19 cm hay 32 cm?",
     "The 19 cm tube (ống 19 cm)."
    ],
    [
     "In which medium does sound travel fastest? Slowest?",
     "Âm truyền nhanh nhất, chậm nhất trong môi trường nào?",
     "Fastest in steel, slowest in air (nhanh nhất trong thép, chậm nhất trong không khí)."
    ]
   ],
   "lenh": [
    [
     "Calculate the tube length for the note E, 330 hertz.",
     "Tính chiều dài ống cho nốt Mi, 330 héc."
    ]
   ],
   "tu": [
    [
     "bamboo",
     "/ˌbæmˈbuː/",
     "tre, nứa"
    ],
    [
     "wind instrument",
     "/ˈwɪnd ˈɪnstrəmənt/",
     "nhạc cụ hơi"
    ],
    [
     "rail",
     "/reɪl/",
     "đường ray"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Theo SGK trang 59, mục “Em có thể” (đàn K'lông pút) và “Em có biết” (Bảng 15.2 – số liệu đúng như SGK và trang tóm tắt). Đã tính lại: 340/(4 · 440) = 0,193 m ≈ 19 cm; 340/(4 · 262) = 0,324 m ≈ 32 cm; nốt Mi 330 Hz: 340/1320 = 0,258 m ≈ 26 cm; 1000/6100 = 0,164 s; 1000/340 = 2,94 s. THẦY XEM LẠI: phép tính theo mô hình ống một đầu kín, bỏ qua hiệu chỉnh đầu ống; ống của đàn K'lông pút thật có cách tạo âm riêng (vỗ tay đẩy hơi vào miệng ống) – thầy điều chỉnh khi hướng dẫn học sinh làm thật."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Đúng hay sai?",
    "en": "True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Khi pit-tông dịch chuyển ra xa loa, âm nghe được lúc to lúc nhỏ.",
        "en": "As the piston moves away from the loudspeaker, the sound gets louder and quieter in turn.",
        "dung": true,
        "giai": {
         "vi": "Đúng: âm to nhất ở các vị trí có sóng dừng.",
         "en": "True: it is loudest where a standing wave forms."
        }
       },
       {
        "vi": "Mặt pit-tông là một bụng sóng.",
        "en": "The surface of the piston is an antinode.",
        "dung": false,
        "giai": {
         "vi": "Sai: pit-tông là đầu kín nên là nút sóng.",
         "en": "False: the piston is a closed end, so it is a node."
        }
       },
       {
        "vi": "Hai vị trí âm to nhất liên tiếp cách nhau một bước sóng.",
        "en": "Two successive loudest positions are one wavelength apart.",
        "dung": false,
        "giai": {
         "vi": "Sai: cách nhau nửa bước sóng, d = λ/2.",
         "en": "False: they are half a wavelength apart, d = λ/2."
        }
       },
       {
        "vi": "Tốc độ truyền âm tính bằng v = 2df.",
        "en": "The speed of sound is found from v = 2df.",
        "dung": true,
        "giai": {
         "vi": "Đúng: λ = 2d, v = λf = 2df.",
         "en": "True: λ = 2d, v = λf = 2df."
        }
       },
       {
        "vi": "Vặn biên độ của máy phát to hơn thì bước sóng của âm tăng.",
        "en": "Turning up the amplitude of the generator increases the wavelength.",
        "dung": false,
        "giai": {
         "vi": "Sai: chỉ độ to tăng; bước sóng phụ thuộc tần số và môi trường.",
         "en": "False: only the loudness increases; the wavelength depends on the frequency and the medium."
        }
       },
       {
        "vi": "Dùng hiệu l₂ − l₁ giúp loại bỏ ảnh hưởng của hiệu chỉnh đầu ống.",
        "en": "Using l₂ − l₁ removes the effect of the end correction.",
        "dung": true,
        "giai": {
         "vi": "Đúng: đoạn e có mặt ở cả l₁ và l₂ nên bị triệt tiêu.",
         "en": "True: e appears in both l₁ and l₂, so it cancels."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "True or false? You have fifteen seconds for each statement.",
     "Đúng hay sai? Mỗi câu các em có mười lăm giây."
    ],
    [
     "Say “true” or “false” and give a reason.",
     "Nói “true” hoặc “false” và nêu lí do."
    ]
   ],
   "hoiGV": [
    [
     "Why is the sixth statement true?",
     "Vì sao câu thứ sáu đúng?",
     "The same end correction appears in l₁ and l₂, so it cancels (đoạn e như nhau ở l₁ và l₂)."
    ]
   ],
   "lenh": [
    [
     "Hands up for true!",
     "Giơ tay nếu đúng!"
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu"
    ],
    [
     "true",
     "/truː/",
     "đúng"
    ],
    [
     "false",
     "/fɔːls/",
     "sai"
    ]
   ],
   "meo": "Phần thêm – bỏ qua nếu thiếu giờ. Các câu ôn: câu hỏi thiết kế a, b (SGK), nút/bụng, công thức v = 2df, biên độ – bước sóng, câu d (hiệu chỉnh đầu ống)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Ghép thẻ Anh – Việt",
    "en": "Match the English and Vietnamese cards"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "speed of sound",
        "tốc độ truyền âm"
       ],
       [
        "air column",
        "cột không khí"
       ],
       [
        "piston",
        "pit-tông"
       ],
       [
        "signal generator",
        "máy phát tần số"
       ],
       [
        "loudspeaker",
        "loa"
       ],
       [
        "node",
        "nút sóng"
       ],
       [
        "antinode",
        "bụng sóng"
       ],
       [
        "resonance",
        "cộng hưởng"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Come to the board and match the cards.",
     "Lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between a node and an antinode?",
     "Nút và bụng khác nhau thế nào?",
     "A node does not move; an antinode vibrates with the largest amplitude (nút đứng yên; bụng dao động mạnh nhất)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép"
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 8 cặp lấy từ bảng từ vựng (slide 4). Mỗi đội cử 1 bạn lên ghép; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Hết giờ thì dùng câu từ vựng của phiếu ra lớp."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Đo tốc độ truyền âm trong không khí nhờ **sóng dừng** trong cột khí: nút ở pit-tông, bụng ở đầu hở; âm to nhất khi **l = (2n + 1)λ/4**.",
       "en": "We measure the speed of sound in air with a **standing wave** in an air column: a node at the piston, an antinode at the open end; the sound is loudest when **l = (2n + 1)λ/4**."
      },
      {
       "vi": "Hai vị trí âm to nhất liên tiếp: **d = l₂ − l₁ = λ/2** ⇒ **v = 2df**.",
       "en": "Two successive loudest positions: **d = l₂ − l₁ = λ/2**, so **v = 2df**."
      },
      {
       "vi": "Sai số: **Δd = Δl₁ + Δl₂**; **δv = δd + δf**; ghi **v = v̄ ± Δv**.",
       "en": "Uncertainty: **Δd = Δl₁ + Δl₂**; **δv = δd + δf**; write **v = v̄ ± Δv**."
      },
      {
       "vi": "Dùng hiệu l₂ − l₁ để loại bỏ hiệu chỉnh đầu ống.",
       "en": "Use the difference l₂ − l₁ to remove the end correction."
      }
     ]
    },
    {
     "p": {
      "vi": "**Phiếu ra lớp:** (1) f = 500 Hz, d = 35 cm: tính λ, v. (2) Vì sao không tính v từ riêng l₁? (3) Nghĩa của air column, node, antinode.",
      "en": "**Exit ticket:** (1) f = 500 Hz, d = 35 cm: find λ and v. (2) Why not calculate v from l₁ alone? (3) The meanings of air column, node, antinode."
     }
    },
    {
     "p": {
      "vi": "**Về nhà:** hoàn thành báo cáo thực hành và tệp bảng tính, chia sẻ vào thư mục lớp; thử làm một ống nhạc phát nốt La; đọc trước Bài 16. Lực tương tác giữa các điện tích.",
      "en": "**Homework:** finish the lab report and the spreadsheet and share them in the class folder; try making a tube that plays the note A; read Lesson 16. Forces between electric charges."
     }
    }
   ],
   "giang": [
    [
     "Today you measured the speed of sound by yourselves. Well done!",
     "Hôm nay các em đã tự đo được tốc độ truyền âm. Rất tốt!"
    ],
    [
     "Please do the exit ticket now. Then switch off the generators and put the equipment back.",
     "Các em làm phiếu ra lớp. Sau đó tắt máy phát và cất dụng cụ."
    ]
   ],
   "hoiGV": [
    [
     "What did your group get for the speed of sound?",
     "Nhóm em đo được tốc độ âm bao nhiêu?",
     "Close to 340 m/s, e.g. 342 ± 2 m/s (gần 340 m/s)."
    ],
    [
     "Exit ticket question 1: what are λ and v?",
     "Câu 1 phiếu ra lớp: λ và v bằng bao nhiêu?",
     "λ = 2 × 0.35 = 0.70 m; v = 0.70 × 500 = 350 m/s."
    ]
   ],
   "lenh": [
    [
     "Tidy up your table, please.",
     "Các em dọn dẹp bàn."
    ],
    [
     "Hand in your raw data table and exit ticket before you leave.",
     "Nộp bảng số liệu gốc và phiếu ra lớp trước khi về."
    ]
   ],
   "tu": [
    [
     "exit ticket",
     "/ˈeksɪt ˈtɪkɪt/",
     "phiếu ra lớp"
    ],
    [
     "tidy up",
     "/ˈtaɪdi ʌp/",
     "dọn dẹp"
    ]
   ],
   "meo": "Ghi nhớ theo mục “Em đã học” của SGK (cách đo tốc độ truyền âm trong không khí nhờ hiện tượng sóng dừng) và tóm tắt bài. Phiếu ra lớp theo khbd.clil.danhGia.exit (đáp án câu 1: λ = 0,70 m, v = 350 m/s; câu 2: hiệu chỉnh đầu ống). Kiểm tra lại dụng cụ (pit-tông, dây kéo, loa, máy phát) trước khi học sinh rời phòng – phẩm chất trách nhiệm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 16. Lực tương tác giữa các điện tích.",
      "en": "See you in Lesson 16. Forces between electric charges."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your hard work today. Goodbye, class!",
     "Cảm ơn các em đã làm việc chăm chỉ hôm nay. Chào cả lớp!"
    ]
   ],
   "lenh": [
    [
     "Please tidy up your desks before you leave.",
     "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
