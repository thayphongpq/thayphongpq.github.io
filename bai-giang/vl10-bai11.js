/* Bài giảng song ngữ – Vật lí 10 – Bài 11. Thực hành: Đo gia tốc rơi tự do
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 11 TH ĐO GIA TOC ROI TU DO.pptx" (Google Drive) – đã đọc phần chữ:
     I. Dụng cụ (7 dụng cụ đánh số), II. Phương án thí nghiệm (công thức, đại lượng cần đo), III. Tiến hành (7 bước),
     bảng số liệu (5 lần đo cho mỗi quãng đường), "Dạng của đồ thị mô tả mối quan hệ s và t²".
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10.
     PowerPoint không có phần khởi động, luyện tập → soạn thêm theo SGK và phụ lục.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 9, phòng thực hành;
     năng lực số 1.3.NC1a, 5.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b11-thuc-hanh-roi-tu-do.json (tên tiếng Anh, số liệu mẫu 0,200–0,800 m, ví dụ).
   Hình (thư mục vl10-bai11/): bo-tri-thi-nghiem.svg, do-thi-s-t2.svg (bản song ngữ chép từ ../bai/hinh/vl10-b11-*.svg,
   sơ đồ bộ thí nghiệm có đánh số (1)–(7) khớp danh sách dụng cụ); do-thi-v-t.svg (đồ thị v – t từ số liệu minh hoạ), he-thong-do-tu-dong.svg (sơ đồ hệ thống đo tự động).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến (tổng các slide chính ≈ 45 phút).
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Bảng số liệu trong PowerPoint ghi quãng đường 0,400; 0,600; 0,800; 0,100; 0,120 m – hai số cuối có thể gõ nhầm
     (1,000 và 1,200 m?) → bảng mẫu giữ 0,400; 0,600; 0,800 m, hai hàng cuối để trống cho thầy/cô điền theo chiều dài giá đỡ.
   - Số liệu đo ở slide "Xử lí số liệu" là SỐ LIỆU MINH HOẠ (khớp trang bài học và hình đồ thị s – t²), không phải số liệu SGK.
   - Sai số dụng cụ của đồng hồ hiện số lấy bằng 0,001 s (một đơn vị hiển thị), của thước lấy 0,001 m; đổi nếu tổ quy ước khác.
   - Bước 7 của PowerPoint ("thực hiện lại các thao tác 3, 4, 5, 6 bốn lần nữa") được hiểu theo bảng số liệu: mỗi quãng đường đo 5 lần.
   Rà soát 13/12/2026: rà lại vật lí, sai số, đáp số (đúng: 9,80; 9,78; 9,80; 9,80 m/s²; δg ≈ 0,82%; Δg ≈ 0,08 m/s²; 9,83 m/s²),
     tiếng Anh, IPA (đúng); bảng số liệu slide 11 điền 1,000 m và 1,200 m cho hai hàng cuối (khớp dãy 0,4 – 1,2 m của bảng lời
     giải SGK trên vietjack.com – thầy kiểm tra lại với chiều dài máng); thêm câu hỏi SGK “có dùng bi thép thay trụ thép được
     không?” (slide 6); hình bộ thí nghiệm và đồ thị s – t² làm bản song ngữ; thêm slide 10 thí nghiệm (2 video: Physics Online
     esfy8_u01KA, video tiếng Việt MlOjCh3YesI); thêm khbd (1 tiết, 8 hoạt động); đánh số lại slide.
     Thầy xem lại: nội dung video tiếng Việt (chỉ kiểm tra được tiêu đề); MODE của đồng hồ (slide dùng A ↔ B).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (15'), HĐ2.2. (24'), HĐ2.3. (20'), HĐ3. (12'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai11",
 "tomTat": "../#/bai/bai-11-thuc-hanh-do-gia-toc-roi-tu-do",
 "tieuDe": {
  "vi": "Bài 11. Thực hành: Đo gia tốc rơi tự do",
  "en": "Lesson 11. Practical: measuring free-fall acceleration"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 9 theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu chiếu video (slide 10).",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the videos (slide 10)."
    },
    {
     "vi": "Mỗi nhóm một bộ thí nghiệm đo gia tốc rơi tự do: máng đứng có dây dọi, trụ thép, nam châm điện N, cổng quang điện E, giá đỡ có đế ba chân và vít chỉnh, đồng hồ đo thời gian hiện số (MC964), công tắc kép; hộp hoặc khăn mềm để hứng vật.",
     "en": "One free-fall set per group: vertical frame with plumb line, steel cylinder, electromagnet N, photogate E, stand with levelling screws, digital timer (MC964), double switch; a box or soft cloth to catch the cylinder."
    },
    {
     "vi": "Mẫu báo cáo thực hành, bảng số liệu in sẵn (5 quãng đường × 5 lần đo); tệp bảng tính mẫu.",
     "en": "Lab report forms, printed data tables (5 distances × 5 trials); a sample spreadsheet file."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, máy tính cầm tay, thước kẻ, giấy kẻ ô (vẽ đồ thị).",
     "en": "Physics 10 textbook, calculator, ruler, graph paper."
    },
    {
     "vi": "Ôn Bài 3 (sai số phép đo) và Bài 10 (sự rơi tự do, s = ½gt²); đọc trước Bài 11; mỗi nhóm một điện thoại hoặc máy tính có bảng tính nếu được phép.",
     "en": "Review Lesson 3 (measurement errors) and Lesson 10 (free fall, s = ½gt²); read Lesson 11; one phone or computer with a spreadsheet per group, if allowed."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2), lệnh thí nghiệm bằng tiếng Anh và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài lệnh thí nghiệm tiếng Anh. Lớp khá: Mức 3 – viết phần nhận xét của báo cáo thực hành bằng tiếng Anh và thêm dự án cuối chương (Project 1 “Master of Motion”, ôn Động học – Động lực học). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2), lab instructions in English and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English lab instructions. Stronger classes: Level 3 – write the evaluation part of the lab report in English and add the end-of-chapter project (Project 1 “Master of Motion”, Kinematics and Dynamics). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá do tổ biên soạn theo mẫu bảng từ vựng trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (tài liệu không có bài tương ứng).",
   "tuVung": [
    {
     "tu": "free-fall acceleration",
     "am": "/ˌfriː ˈfɔːl əkˌseləˈreɪʃn/",
     "nghia": "gia tốc rơi tự do",
     "cau": "Near the Earth's surface, the free-fall acceleration g is about 9.8 m/s²."
    },
    {
     "tu": "apparatus",
     "am": "/ˌæpəˈreɪtəs/",
     "nghia": "bộ dụng cụ thí nghiệm",
     "cau": "Set up the apparatus as shown in the diagram and check that the frame is vertical."
    },
    {
     "tu": "electromagnet",
     "am": "/ɪˈlektrəʊmæɡnət/",
     "nghia": "nam châm điện",
     "cau": "When the current is switched off, the electromagnet releases the steel cylinder."
    },
    {
     "tu": "photogate",
     "am": "/ˈfəʊtəʊɡeɪt/",
     "nghia": "cổng quang điện",
     "cau": "The timer stops when the falling cylinder blocks the beam of the photogate."
    },
    {
     "tu": "digital timer",
     "am": "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "nghia": "đồng hồ đo thời gian hiện số",
     "cau": "The digital timer shows the falling time to 0.001 s."
    },
    {
     "tu": "plumb line",
     "am": "/ˈplʌm laɪn/",
     "nghia": "dây dọi",
     "cau": "We use the plumb line to make sure that the frame is vertical."
    },
    {
     "tu": "trial",
     "am": "/ˈtraɪəl/",
     "nghia": "lần đo",
     "cau": "We measured each distance in five trials and took the average time."
    },
    {
     "tu": "reading",
     "am": "/ˈriːdɪŋ/",
     "nghia": "số đo, giá trị đọc được",
     "cau": "Record every reading in the data table, even a strange one."
    },
    {
     "tu": "systematic error",
     "am": "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "nghia": "sai số hệ thống",
     "cau": "A ruler with a wrong zero gives a systematic error in every trial."
    },
    {
     "tu": "random error",
     "am": "/ˈrændəm ˈerə(r)/",
     "nghia": "sai số ngẫu nhiên",
     "cau": "Taking the mean of several trials reduces random errors."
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
       "First, set the MODE to A ↔ B. Next, press RESET. Then press the switch.",
       "Set up the apparatus as shown in the diagram."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách đã làm thí nghiệm (thì quá khứ)",
       "en": "Describing what we did (past simple)"
      },
      "mau": [
       "We measured each distance five times and took the average.",
       "We used the plumb line to make the frame vertical."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả đo có đơn vị và sai số",
       "en": "Reporting a measurement with its unit and error"
      },
      "mau": [
       "The mean time is … seconds.",
       "Our result is g = … plus or minus … metres per second squared."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích sai số, đánh giá độ tin cậy",
       "en": "Explaining errors and judging reliability"
      },
      "mau": [
       "This is a systematic error because it is the same in every trial.",
       "Our result is reliable because 9.8 is inside our range."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh dùng tiếng Anh khi gọi tên dụng cụ, đọc các bước cho nhóm, đọc kết quả g ± Δg, nêu nguồn sai số và đề xuất cải tiến, trả lời phiếu ra lớp.",
     "en": "Ss use English when they name the apparatus, read the steps to their group, read out g ± Δg, state sources of error and suggest improvements, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Đo g bằng nam châm điện, cổng quang điện và đồng hồ hiện số: g = 2s/t²; sai số hệ thống, ngẫu nhiên; δg = δs + 2δt; đồ thị s – t² thẳng qua gốc, độ dốc g/2.",
     "en": "Measuring g with an electromagnet, a photogate and a digital timer: g = 2s/t²; systematic and random errors; δg = δs + 2δt; the s–t² graph is a straight line through the origin with gradient g/2."
    },
    "communication": {
     "vi": "Dùng từ khoá và lệnh thí nghiệm để làm việc nhóm; đọc kết quả có đơn vị và sai số; giải thích nguồn sai số theo mẫu câu ở mục b.",
     "en": "Use the key words and lab instructions in group work; read results with units and errors; explain sources of error with the sentence frames in b)."
    },
    "cognition": {
     "vi": "So sánh phương án đo, lắp ráp và vận hành thiết bị, xử lí số liệu, đọc đồ thị, đánh giá độ tin cậy và đề xuất cải tiến.",
     "en": "Compare methods, set up and run the apparatus, process data, read a graph, judge reliability and suggest improvements."
    },
    "culture": {
     "vi": "Trung thực với số liệu và an toàn trong phòng thí nghiệm; cảm biến và hệ thống đo tự động quanh em (cửa tự động, camera đo tốc độ).",
     "en": "Honesty with data and lab safety; sensors and automatic measuring systems around us (automatic doors, speed cameras)."
    }
   },
   "phieu": {
    "tomTat": [
     "For free fall from rest, s = ½gt², so g = 2s/t². We measure the falling distance s with a ruler and the falling time t with a digital timer and a photogate.",
     "In MODE A ↔ B, the timer starts when the double switch cuts the current to the electromagnet and stops when the cylinder blocks the beam of the photogate.",
     "Repeat each distance five times and find the mean: t̄ = (t₁ + … + t₅)/5. Relative error: δg = δs + 2δt; absolute error: Δg = δg·ḡ; write g = ḡ ± Δg.",
     "The s–t² graph is a straight line through the origin with a gradient of g/2, so g = 2 × gradient."
    ],
    "viDu": {
     "de": "A group drops the steel cylinder through a distance s = 0.500 m. The five readings of the timer are 0.320 s, 0.318 s, 0.319 s, 0.321 s and 0.317 s. Calculate the mean falling time and the free-fall acceleration.",
     "buoc": [
      "Step 1 – Identify the known values: s = 0.500 m; t₁ = 0.320 s, t₂ = 0.318 s, t₃ = 0.319 s, t₄ = 0.321 s, t₅ = 0.317 s.",
      "Step 2 – Write the formulas: t̄ = (t₁ + t₂ + t₃ + t₄ + t₅)/5 and g = 2s/t̄².",
      "Step 3 – Substitute and conclude: t̄ = 1.595/5 = 0.319 s; g = (2 × 0.500)/0.319² = 1.000/0.1018 ≈ 9.83 m/s². The free-fall acceleration is about 9.83 metres per second squared."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In MODE A ↔ B, what stops the digital timer?",
      "chon": [
       "Pressing the double switch.",
       "The cylinder blocking the beam of the photogate.",
       "Pressing the RESET button.",
       "The plumb line touching the frame."
      ],
      "dung": 1,
      "dap": "B. The timer starts with the signal at socket A (the switch releases the cylinder) and stops with the signal at socket B (the cylinder blocks the photogate beam)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "apparatus",
        "bộ dụng cụ thí nghiệm"
       ],
       [
        "plumb line",
        "dây dọi"
       ],
       [
        "trial",
        "lần đo"
       ],
       [
        "random error",
        "sai số ngẫu nhiên"
       ]
      ],
      "dap": "1 – bộ dụng cụ thí nghiệm; 2 – dây dọi; 3 – lần đo; 4 – sai số ngẫu nhiên."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with RESET, record or release: First, press ______ to set the display to 0.000. Then press the double switch to ______ the cylinder. Finally, ______ the time in the data table.",
      "dap": "RESET; release; record."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement about this experiment is true or false.",
      "y": [
       {
        "en": "Repeating each measurement and taking the mean reduces random errors.",
        "dung": true
       },
       {
        "en": "If the zero of the ruler is always 1 cm above the bottom of the cylinder, this is a random error.",
        "dung": false
       },
       {
        "en": "A table-tennis ball is a good falling object for this experiment.",
        "dung": false
       },
       {
        "en": "In g = 2s/t², the relative error of t counts twice.",
        "dung": true
       }
      ],
      "dap": "a True. b False: it is the same in every trial, so it is a systematic error. c False: the ball is light and air resistance is large, so it is not free fall. d True: δg = δs + 2δt because t is squared."
     },
     {
      "loai": "tinh",
      "de": "For s = 1.000 m, a group records the times 0.452 s, 0.451 s, 0.453 s, 0.452 s and 0.452 s. Calculate the mean time and g.",
      "dap": "t̄ = (0.452 + 0.451 + 0.453 + 0.452 + 0.452)/5 = 2.260/5 = 0.452 s; g = 2 × 1.000/0.452² = 2.000/0.2043 ≈ 9.79 m/s²."
     },
     {
      "loai": "tinh",
      "de": "For s = 0.800 ± 0.001 m, a group finds t̄ = 0.404 s with Δt = 0.002 s, and ḡ = 9.80 m/s². Calculate the relative error δg and the absolute error Δg, then write the result.",
      "dap": "δs = 0.001/0.800 ≈ 0.13%; δt = 0.002/0.404 ≈ 0.50%; δg = δs + 2δt ≈ 0.13% + 0.99% ≈ 1.1%; Δg ≈ 0.011 × 9.80 ≈ 0.1 m/s². Result: g = 9.8 ± 0.1 m/s²."
     },
     {
      "loai": "giaiThich",
      "de": "A group plots s against t² and gets a straight line through the origin with a gradient of 4.88 m/s². (a) What does the straight line through the origin show? (b) Calculate g. (c) Another group gets g = 8.6 ± 0.1 m/s². Is their result reliable? Suggest one possible cause.",
      "dap": "(a) s is proportional to t², so free fall is uniformly accelerated motion. (b) The gradient is g/2, so g = 2 × 4.88 = 9.76 m/s². (c) No: 9.8 is outside the range 8.5 – 8.7 m/s², so there is probably a systematic error, for example s was measured too short or the magnet released the cylinder late, so every time was too long."
     }
    ],
    "nguon": "Phiếu do tổ soạn theo mẫu Worksheet trong tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Summary – Worked example – Questions; tài liệu không có bài thực hành tương ứng); số liệu khớp số liệu minh hoạ của bài giảng, mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "g = 2s/t²",
     "g equals two s over t squared",
     "The free-fall acceleration equals twice the falling distance divided by the falling time squared."
    ],
    [
     "s = ½gt²",
     "s equals a half g t squared",
     "The distance fallen from rest equals half the free-fall acceleration times the time squared."
    ],
    [
     "t̄ = (t₁ + t₂ + … + t₅)/5",
     "t bar equals t one plus t two and so on up to t five, all over five",
     "The mean time is the sum of the five readings divided by five."
    ],
    [
     "δg = δs + 2δt",
     "delta g equals delta s plus two delta t",
     "The relative error of g equals the relative error of s plus twice the relative error of t."
    ],
    [
     "g = ḡ ± Δg",
     "g equals g bar plus or minus delta g",
     "Write the result as the mean value plus or minus the absolute error."
    ],
    [
     "9.80 ± 0.08 m/s²",
     "nine point eight oh plus or minus nought point nought eight metres per second squared",
     "How to read a measured result with its error and unit."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lắp ráp, vận hành đúng bộ thí nghiệm (MODE A ↔ B, RESET, dây dọi), an toàn; ghi số liệu trung thực.",
      "en": "Sets up and runs the apparatus correctly and safely (MODE A ↔ B, RESET, plumb line); records data honestly."
     },
     {
      "vi": "Tính đúng t̄, g = 2s/t̄², δg, Δg và ghi kết quả g = ḡ ± Δg đúng chữ số có nghĩa.",
      "en": "Calculates t̄, g = 2s/t̄², δg and Δg correctly and writes g = ḡ ± Δg with the right significant figures."
     },
     {
      "vi": "Phân biệt sai số hệ thống, ngẫu nhiên; đánh giá độ tin cậy và đề xuất được cải tiến.",
      "en": "Tells systematic from random errors, judges reliability and suggests an improvement."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Gọi đúng tên dụng cụ: apparatus, electromagnet, photogate, digital timer, plumb line.",
      "en": "Names the apparatus correctly: apparatus, electromagnet, photogate, digital timer, plumb line."
     },
     {
      "vi": "Đọc đúng kết quả “g equals … plus or minus … metres per second squared”, mô tả cách làm theo mẫu câu.",
      "en": "Reads a result as “g equals … plus or minus … metres per second squared” and describes the procedure with a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức tính g từ s và t, đọc công thức bằng tiếng Anh.",
      "en": "Write the formula for g from s and t, and say it in English."
     },
     {
      "vi": "Nêu một nguồn sai số hệ thống trong bài thực hành và một cách giảm sai số ngẫu nhiên.",
      "en": "Give one source of systematic error in this practical and one way to reduce random errors."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: photogate, plumb line, trial.",
      "en": "Write the Vietnamese meaning of three words: photogate, plumb line, trial."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vật rơi quá nhanh, đo gia tốc thế nào? (6 phút)",
     "en": "Activity 1. Warm-up: the object falls too fast – how do we measure its acceleration? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ổn định nhóm thực hành; ôn kiến thức rơi tự do (Bài 10); nêu vấn đề “vật rơi rất nhanh, đo g bằng cách nào?”. Phân tích, chọn phương án đo g tối ưu; hiểu tính năng, nguyên tắc hoạt động của đồng hồ hiện số và cổng quang điện; nắm các bước tiến hành và quy tắc an toàn (5.2.NC1b).",
     "en": "Organise lab groups; review free fall; raise the question “objects fall very fast – how can we measure g?”. Compare methods and choose the best way to measure g; understand the digital timer and the photogate; learn the procedure and safety rules."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; ô chữ 7 hàng ôn Bài 10, từ khoá GRAVITY. g = 2s/t²; bảng so sánh 3 phương án; 7 bộ phận của bộ thí nghiệm; cổng quang, MODE A ↔ B, RESET; 7 bước tiến hành; video thí nghiệm thật (slide 10, phần thêm).",
     "en": "Objectives, digital skills and AI; a 7-row crossword reviewing Lesson 10, keyword GRAVITY. g = 2s/t²; comparing three methods; the 7 parts of the set; photogate, MODE A ↔ B, RESET; the 7 steps; real-experiment videos (slide 10, optional)."
    },
    "sanPham": {
     "vi": "Từ khoá GRAVITY; công thức s = ½gt², v = gt nhắc lại. Công thức g = 2s/t²; lựa chọn phương án nam châm điện – cổng quang – đồng hồ hiện số; học sinh chỉ đúng từng bộ phận; đáp án câu hỏi nhanh slide 6, 8.",
     "en": "The keyword GRAVITY; the formulas s = ½gt² and v = gt recalled. The formula g = 2s/t²; the chosen method; students point to each part; answers to the quick questions on slides 6 and 8."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4–5 học sinh, mỗi nhóm một bộ dụng cụ, nhắc chưa chạm vào thiết bị (slide 1); giới thiệu mục tiêu và năng lực số (slide 2–3, 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); tổ chức ô chữ (slide 5). GV hỏi “Can we use a hand stopwatch?” và giao nhóm so sánh 3 phương án trong 1 phút (slide 6); yêu cầu nhóm tìm và chỉ 7 bộ phận, dùng tên trong bảng từ vựng (slide 7); giải thích cổng quang, đồng hồ (slide 8); nhóm trưởng đọc 7 bước cho nhóm (slide 9); nếu có mạng chiếu video 2–3 phút (slide 10).",
      "en": "T divides the class into groups of 4–5, one set of apparatus per group, and reminds Ss not to touch the equipment yet (slide 1); T introduces the objectives and digital skills (slides 2–3, 2 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T runs the crossword (slide 5). T asks “Can we use a hand stopwatch?” and asks groups to compare the three methods in 1 minute (slide 6); groups find and point to the 7 parts, using the names in the vocabulary list (slide 7); T explains the photogate and the timer (slide 8); group leaders read the 7 steps to their groups (slide 9); with Internet, T plays a video for 2–3 minutes (slide 10).",
      "noi": [
       [
        "Good morning, class. Today we are in the lab. We will measure the free-fall acceleration g.",
        "Chào cả lớp. Hôm nay chúng ta ở phòng thực hành. Chúng ta sẽ đo gia tốc rơi tự do g."
       ],
       [
        "Please do not touch the apparatus until I tell you.",
        "Các em chưa chạm vào bộ dụng cụ cho đến khi thầy/cô hướng dẫn."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Can we use a hand stopwatch? Discuss in your group for one minute.",
        "Có dùng đồng hồ bấm tay được không? Thảo luận nhóm trong một phút."
       ],
       [
        "Find each part in your set and point to it. Say its name in English.",
        "Tìm từng bộ phận trong bộ dụng cụ và chỉ vào nó. Nói tên bằng tiếng Anh."
       ],
       [
        "Group leaders, read the steps to your group.",
        "Nhóm trưởng đọc các bước cho nhóm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các nhóm chọn hàng ô chữ, trả lời bằng tiếng Anh, đánh vần từ; làm nhanh 2–3 hàng rồi đoán từ khoá (khoảng 2 phút). Học sinh thảo luận nhóm, đối chiếu dụng cụ thật với danh sách, báo ngay nếu thiếu; quan sát mặt trước, mặt sau đồng hồ; đọc các bước, ghi lỗi thao tác cần tránh khi xem video.",
      "en": "Ss read the vocabulary list and repeat the words after T; groups choose a row of the crossword, answer in English and spell the word; they do 2–3 rows quickly and then guess the keyword (about 2 minutes). Ss discuss in groups, check the real apparatus against the list and report any missing part at once; they look at the front and the back of the timer; they read the steps and note one mistake to avoid while watching the video.",
      "noi": [
       [
        "Listen and repeat: apparatus, electromagnet, photogate.",
        "Nghe và nhắc lại: apparatus, electromagnet, photogate."
       ],
       [
        "Each group chooses a row. Spell the word, please.",
        "Mỗi nhóm chọn một hàng. Em đánh vần từ đó nhé."
       ],
       [
        "Is anything missing from your set? Tell me now.",
        "Bộ dụng cụ của nhóm có thiếu gì không? Báo thầy/cô ngay."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trả lời đúng đọc to từ; một học sinh viết lại công thức s = ½gt² lên bảng. Đại diện nhóm nêu phương án chọn và lí do; lớp chọn đáp án câu hỏi nhanh; một nhóm nhắc lại thứ tự RESET → nhấn công tắc → ghi số.",
      "en": "The group with the correct answer reads the word aloud; one S writes the formula s = ½gt² on the board. A group representative states the chosen method and the reason; the class answers the quick questions; one group repeats the order RESET → press the switch → record the reading.",
      "noi": [
       [
        "What is the keyword? Come to the board and write the formula for the falling distance.",
        "Từ khoá là gì? Em lên bảng viết công thức quãng đường rơi."
       ],
       [
        "Which method do you choose? Why?",
        "Nhóm em chọn phương án nào? Vì sao?"
       ],
       [
        "What do you do first: press RESET or press the switch?",
        "Làm gì trước: nhấn RESET hay nhấn công tắc?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: rơi tự do không vận tốc đầu có s = ½gt² → nếu đo được s và t sẽ tính được g; dẫn vào phần phương án. GV chốt: dùng trụ thép nhỏ, nặng (lực cản không đáng kể); đồng hồ đếm từ tín hiệu ổ A (nhả vật) đến tín hiệu ổ B (vật chắn cổng quang); luôn chỉnh dây dọi và nhấn RESET trước mỗi lần đo; an toàn – không đứng dưới vật rơi.",
      "en": "T concludes: for free fall from rest, s = ½gt², so if we measure s and t we can calculate g; this leads to the planning part. T concludes: use a small, heavy steel cylinder (air resistance is negligible); the timer counts from the signal at socket A (release) to the signal at socket B (the cylinder blocks the photogate); always check the plumb line and press RESET before each trial; for safety, do not put your hand under the falling object.",
      "noi": [
       [
        "If we measure the distance and the time, we can find g. But how?",
        "Nếu đo được quãng đường và thời gian, ta tìm được g. Nhưng đo thế nào?"
       ],
       [
        "Always press RESET before each trial.",
        "Luôn nhấn RESET trước mỗi lần đo."
       ],
       [
        "Be careful! Don't put your hand under the falling cylinder.",
        "Cẩn thận! Không để tay dưới trụ thép đang rơi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Dụng cụ và phương án thí nghiệm (15 phút)",
     "en": "Activity 2.1. Equipment and plan (15 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Phân tích, chọn phương án đo g tối ưu; hiểu tính năng, nguyên tắc hoạt động của đồng hồ hiện số và cổng quang điện; nắm các bước tiến hành và quy tắc an toàn (5.2.NC1b).",
     "en": "Compare methods and choose the best way to measure g; understand the digital timer and the photogate; learn the procedure and safety rules."
    },
    "noiDung": {
     "vi": "g = 2s/t²; bảng so sánh 3 phương án; 7 bộ phận của bộ thí nghiệm; cổng quang, MODE A ↔ B, RESET; 7 bước tiến hành; video thí nghiệm thật (slide 10, phần thêm).",
     "en": "g = 2s/t²; comparing three methods; the 7 parts of the set; photogate, MODE A ↔ B, RESET; the 7 steps; real-experiment videos (slide 10, optional)."
    },
    "sanPham": {
     "vi": "Công thức g = 2s/t²; lựa chọn phương án nam châm điện – cổng quang – đồng hồ hiện số; học sinh chỉ đúng từng bộ phận; đáp án câu hỏi nhanh slide 6, 8.",
     "en": "The formula g = 2s/t²; the chosen method; students point to each part; answers to the quick questions on slides 6 and 8."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Can we use a hand stopwatch?” và giao nhóm so sánh 3 phương án trong 1 phút (slide 6); yêu cầu nhóm tìm và chỉ 7 bộ phận, dùng tên trong bảng từ vựng (slide 7); giải thích cổng quang, đồng hồ (slide 8); nhóm trưởng đọc 7 bước cho nhóm (slide 9); nếu có mạng chiếu video 2–3 phút (slide 10).",
      "en": "T asks “Can we use a hand stopwatch?” and asks groups to compare the three methods in 1 minute (slide 6); groups find and point to the 7 parts, using the names in the vocabulary list (slide 7); T explains the photogate and the timer (slide 8); group leaders read the 7 steps to their groups (slide 9); with Internet, T plays a video for 2–3 minutes (slide 10).",
      "noi": [
       [
        "Can we use a hand stopwatch? Discuss in your group for one minute.",
        "Có dùng đồng hồ bấm tay được không? Thảo luận nhóm trong một phút."
       ],
       [
        "Find each part in your set and point to it. Say its name in English.",
        "Tìm từng bộ phận trong bộ dụng cụ và chỉ vào nó. Nói tên bằng tiếng Anh."
       ],
       [
        "Group leaders, read the steps to your group.",
        "Nhóm trưởng đọc các bước cho nhóm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận nhóm, đối chiếu dụng cụ thật với danh sách, báo ngay nếu thiếu; quan sát mặt trước, mặt sau đồng hồ; đọc các bước, ghi lỗi thao tác cần tránh khi xem video.",
      "en": "Ss discuss in groups, check the real apparatus against the list and report any missing part at once; they look at the front and the back of the timer; they read the steps and note one mistake to avoid while watching the video.",
      "noi": [
       [
        "Is anything missing from your set? Tell me now.",
        "Bộ dụng cụ của nhóm có thiếu gì không? Báo thầy/cô ngay."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm nêu phương án chọn và lí do; lớp chọn đáp án câu hỏi nhanh; một nhóm nhắc lại thứ tự RESET → nhấn công tắc → ghi số.",
      "en": "A group representative states the chosen method and the reason; the class answers the quick questions; one group repeats the order RESET → press the switch → record the reading.",
      "noi": [
       [
        "Which method do you choose? Why?",
        "Nhóm em chọn phương án nào? Vì sao?"
       ],
       [
        "What do you do first: press RESET or press the switch?",
        "Làm gì trước: nhấn RESET hay nhấn công tắc?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dùng trụ thép nhỏ, nặng (lực cản không đáng kể); đồng hồ đếm từ tín hiệu ổ A (nhả vật) đến tín hiệu ổ B (vật chắn cổng quang); luôn chỉnh dây dọi và nhấn RESET trước mỗi lần đo; an toàn – không đứng dưới vật rơi.",
      "en": "T concludes: use a small, heavy steel cylinder (air resistance is negligible); the timer counts from the signal at socket A (release) to the signal at socket B (the cylinder blocks the photogate); always check the plumb line and press RESET before each trial; for safety, do not put your hand under the falling object.",
      "noi": [
       [
        "Always press RESET before each trial.",
        "Luôn nhấn RESET trước mỗi lần đo."
       ],
       [
        "Be careful! Don't put your hand under the falling cylinder.",
        "Cẩn thận! Không để tay dưới trụ thép đang rơi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tiến hành thí nghiệm (24 phút)",
     "en": "Activity 2.2. Doing the experiment (24 min)"
    },
    "slide": [
     9,
     11
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Phân tích, chọn phương án đo g tối ưu; hiểu tính năng, nguyên tắc hoạt động của đồng hồ hiện số và cổng quang điện; nắm các bước tiến hành và quy tắc an toàn (5.2.NC1b). Lắp ráp, vận hành bộ dụng cụ; thu thập số liệu s, t nhanh, chính xác; ghi số liệu trung thực (1.3.NC1a, 5.1.NC1a).",
     "en": "Compare methods and choose the best way to measure g; understand the digital timer and the photogate; learn the procedure and safety rules. Set up and run the equipment; collect s and t data quickly and accurately; record honestly."
    },
    "noiDung": {
     "vi": "g = 2s/t²; bảng so sánh 3 phương án; 7 bộ phận của bộ thí nghiệm; cổng quang, MODE A ↔ B, RESET; 7 bước tiến hành; video thí nghiệm thật (slide 10, phần thêm). Mỗi nhóm đo 5 quãng đường (0,400 – 1,200 m) × 5 lần; phân công 4 vai; tra bảng xử lí sự cố (slide 16) khi gặp lỗi.",
     "en": "g = 2s/t²; comparing three methods; the 7 parts of the set; photogate, MODE A ↔ B, RESET; the 7 steps; real-experiment videos (slide 10, optional). Each group measures 5 distances (0.400 – 1.200 m) × 5 trials; four roles; use the troubleshooting table (slide 16) if needed."
    },
    "sanPham": {
     "vi": "Công thức g = 2s/t²; lựa chọn phương án nam châm điện – cổng quang – đồng hồ hiện số; học sinh chỉ đúng từng bộ phận; đáp án câu hỏi nhanh slide 6, 8. Bảng số liệu gốc của nhóm (25 lần đo), có ghi chú lần đo lại.",
     "en": "The formula g = 2s/t²; the chosen method; students point to each part; answers to the quick questions on slides 6 and 8. Each group's raw data table (25 readings) with notes on repeated trials."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Can we use a hand stopwatch?” và giao nhóm so sánh 3 phương án trong 1 phút (slide 6); yêu cầu nhóm tìm và chỉ 7 bộ phận, dùng tên trong bảng từ vựng (slide 7); giải thích cổng quang, đồng hồ (slide 8); nhóm trưởng đọc 7 bước cho nhóm (slide 9); nếu có mạng chiếu video 2–3 phút (slide 10). GV giao nhiệm vụ: “Measure each distance five times. Write every number you read.” (slide 11), thời gian 10 phút; phân công thả vật – đọc đồng hồ – ghi số liệu – đo s, kiểm tra dây dọi.",
      "en": "T asks “Can we use a hand stopwatch?” and asks groups to compare the three methods in 1 minute (slide 6); groups find and point to the 7 parts, using the names in the vocabulary list (slide 7); T explains the photogate and the timer (slide 8); group leaders read the 7 steps to their groups (slide 9); with Internet, T plays a video for 2–3 minutes (slide 10). T sets the task: “Measure each distance five times. Write every number you read.” (slide 11), 10 minutes; Ss share the jobs: release the object, read the timer, record the data, measure s and check the plumb line.",
      "noi": [
       [
        "Can we use a hand stopwatch? Discuss in your group for one minute.",
        "Có dùng đồng hồ bấm tay được không? Thảo luận nhóm trong một phút."
       ],
       [
        "Find each part in your set and point to it. Say its name in English.",
        "Tìm từng bộ phận trong bộ dụng cụ và chỉ vào nó. Nói tên bằng tiếng Anh."
       ],
       [
        "Group leaders, read the steps to your group.",
        "Nhóm trưởng đọc các bước cho nhóm."
       ],
       [
        "You have ten minutes. Measure each distance five times.",
        "Các em có mười phút. Mỗi quãng đường đo năm lần."
       ],
       [
        "Record your readings in the table, even a strange one.",
        "Ghi số đo vào bảng, kể cả số lạ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận nhóm, đối chiếu dụng cụ thật với danh sách, báo ngay nếu thiếu; quan sát mặt trước, mặt sau đồng hồ; đọc các bước, ghi lỗi thao tác cần tránh khi xem video. Các nhóm chỉnh dây dọi, đo theo 7 bước, ghi số liệu vào bảng in sẵn hoặc bảng tính; gặp sự cố thì tra bảng slide 16 trước khi hỏi GV; GV đi quanh hỗ trợ, nhắc an toàn.",
      "en": "Ss discuss in groups, check the real apparatus against the list and report any missing part at once; they look at the front and the back of the timer; they read the steps and note one mistake to avoid while watching the video. Groups adjust the plumb line, follow the 7 steps and record the data in the printed table or a spreadsheet; if something goes wrong, they check the troubleshooting table (slide 16) before asking T; T walks around, helps and reminds Ss about safety.",
      "noi": [
       [
        "Is anything missing from your set? Tell me now.",
        "Bộ dụng cụ của nhóm có thiếu gì không? Báo thầy/cô ngay."
       ],
       [
        "Is your group doing okay? Check the troubleshooting table first.",
        "Nhóm em làm ổn chứ? Xem bảng xử lí sự cố trước nhé."
       ],
       [
        "One minute left.",
        "Còn một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm nêu phương án chọn và lí do; lớp chọn đáp án câu hỏi nhanh; một nhóm nhắc lại thứ tự RESET → nhấn công tắc → ghi số. Hết 10 phút, các nhóm dừng, tắt đồng hồ; nhóm trưởng báo số lần đo xong và sự cố đã gặp.",
      "en": "A group representative states the chosen method and the reason; the class answers the quick questions; one group repeats the order RESET → press the switch → record the reading. After 10 minutes, groups stop and switch off the timers; group leaders report how many trials they finished and any problems they had.",
      "noi": [
       [
        "Which method do you choose? Why?",
        "Nhóm em chọn phương án nào? Vì sao?"
       ],
       [
        "What do you do first: press RESET or press the switch?",
        "Làm gì trước: nhấn RESET hay nhấn công tắc?"
       ],
       [
        "Stop, please! Switch off the timer. How many trials did you finish?",
        "Dừng lại! Tắt đồng hồ. Nhóm em đo xong bao nhiêu lần?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dùng trụ thép nhỏ, nặng (lực cản không đáng kể); đồng hồ đếm từ tín hiệu ổ A (nhả vật) đến tín hiệu ổ B (vật chắn cổng quang); luôn chỉnh dây dọi và nhấn RESET trước mỗi lần đo; an toàn – không đứng dưới vật rơi. GV nhận xét tác phong làm việc, nhắc ghi đúng số liệu thật kể cả số lạ (đo lại và ghi chú); nhóm chưa xong đo tiếp 3 quãng đường đầu.",
      "en": "T concludes: use a small, heavy steel cylinder (air resistance is negligible); the timer counts from the signal at socket A (release) to the signal at socket B (the cylinder blocks the photogate); always check the plumb line and press RESET before each trial; for safety, do not put your hand under the falling object. T comments on how the groups worked and reminds them to record the real data, even a strange reading (repeat the trial and add a note); unfinished groups complete the first three distances.",
      "noi": [
       [
        "Always press RESET before each trial.",
        "Luôn nhấn RESET trước mỗi lần đo."
       ],
       [
        "Be careful! Don't put your hand under the falling cylinder.",
        "Cẩn thận! Không để tay dưới trụ thép đang rơi."
       ],
       [
        "Be honest with your data. Never change a reading.",
        "Trung thực với số liệu. Không bao giờ sửa số đo."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Xử lí kết quả và đánh giá (20 phút)",
     "en": "Activity 2.3. Processing and judging the results (20 min)"
    },
    "slide": [
     12,
     17
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, modelling (graphs), cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Phân biệt sai số hệ thống, sai số ngẫu nhiên; tính g trung bình, sai số phép đo trực tiếp (t) và gián tiếp (g); ghi kết quả đúng chữ số có nghĩa; vẽ, đọc đồ thị s – t², v – t. Tổ chức, lưu trữ số liệu bằng bảng tính (1.3.NC1a); nhận ra và khắc phục sự cố kĩ thuật (5.1.NC1a); mô tả quy trình thu thập – xử lí – đánh giá dữ liệu như hệ thống AI, đầu vào – đầu ra của hệ thống đo tự động (NLc, NLd).",
     "en": "Tell systematic from random errors; find mean g, the errors of t and g; write the result with the right significant figures; draw and read the s–t² and v–t graphs. Organise and store data in a spreadsheet; find and fix technical faults; describe data collection – processing – evaluation like an AI system, and the input and output of an automatic measuring system."
    },
    "noiDung": {
     "vi": "Δt = Δt̄ + Δt_dc; δg = δs + 2δt; Δg = δg·ḡ; ví dụ số liệu minh hoạ (g = 9,80 ± 0,08 m/s²); đồ thị s – t² (độ dốc g/2), v – t (độ dốc g). Các công thức AVERAGE, AVEDEV, =2*A2/G2^2, đồ thị phân tán và đường xu hướng; bảng 4 sự cố thường gặp; sơ đồ đầu vào → xử lí → dữ liệu → đầu ra.",
     "en": "Δt = Δt̄ + Δt_dc; δg = δs + 2δt; Δg = δg·ḡ; the worked example (g = 9.80 ± 0.08 m/s²); the s–t² graph (slope g/2) and the v–t graph (slope g). AVERAGE, AVEDEV, =2*A2/G2^2, a scatter chart and trendline; four common faults; the input → process → data → output diagram."
    },
    "sanPham": {
     "vi": "Đáp án câu hỏi nhanh (δg = 1,0%; g = 9,70 m/s²); g và Δg tính từ số liệu của nhóm. Tệp bảng tính của nhóm đặt tên đúng quy ước; câu trả lời đầu vào: tia hồng ngoại bị chắn – đầu ra: t, rồi g.",
     "en": "Quick-question answers (δg = 1.0%; g = 9.70 m/s²); g and Δg from each group's data. Each group's spreadsheet with a clear file name; the answer input = blocked beam, output = t, then g."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV trình bày sai số và công thức (slide 12), hướng dẫn ví dụ (slide 13), giới thiệu dạng đồ thị (slide 14); giao các nhóm tính t̄, g cho 2 quãng đường của nhóm mình. GV hướng dẫn nhập công thức (slide 15), nhắc dùng bảng sự cố (slide 16), chiếu sơ đồ hệ thống đo tự động và hỏi “What is the input? What is the output?” (slide 17).",
      "en": "T presents the types of error and the formulas (slide 12), goes through the worked example (slide 13) and shows the shape of the graphs (slide 14); groups calculate t̄ and g for two of their own distances. T shows how to type the formulas (slide 15), reminds Ss to use the troubleshooting table (slide 16), shows the diagram of the automatic measuring system and asks “What is the input? What is the output?” (slide 17).",
      "noi": [
       [
        "Let's look at a worked example. First find the mean time, then square it.",
        "Cùng xem ví dụ. Trước hết tìm thời gian trung bình, sau đó bình phương."
       ],
       [
        "Now do the same with your group's data.",
        "Bây giờ làm tương tự với số liệu của nhóm."
       ],
       [
        "Open a spreadsheet and type the column headings.",
        "Mở bảng tính và gõ tiêu đề các cột."
       ],
       [
        "Look at the diagram. What is the input? What is the output?",
        "Xem sơ đồ. Đầu vào là gì? Đầu ra là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh dùng máy tính cầm tay theo đúng các bước của ví dụ; một bạn kiểm tra chéo phép tính của bạn khác. Nhóm nhập số liệu vào bảng tính (hoặc tính trên giấy nếu không có máy), kiểm tra một hàng bằng máy tính cầm tay; thảo luận cặp về sơ đồ hệ thống.",
      "en": "Ss use their calculators and follow the steps of the example; one S checks another S's calculation. Groups type their data into a spreadsheet (or work on paper without a computer) and check one row with a calculator; Ss discuss the system diagram in pairs.",
      "noi": [
       [
        "Swap with your partner and check the calculation.",
        "Đổi với bạn và kiểm tra phép tính."
       ],
       [
        "Check one row with your calculator.",
        "Kiểm tra một hàng bằng máy tính cầm tay."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm đọc kết quả g ± Δg; lớp chọn đáp án câu hỏi nhanh slide 12 và 14. Một nhóm chiếu hoặc giơ bảng tính và đồ thị; học sinh trả lời đầu vào – đầu ra bằng tiếng Anh.",
      "en": "Two groups read out their results g ± Δg; the class answers the quick questions on slides 12 and 14. One group shows its spreadsheet and graph; Ss name the input and the output in English.",
      "noi": [
       [
        "Read your result: g equals … plus or minus … metres per second squared.",
        "Đọc kết quả: g bằng … cộng trừ … mét trên giây bình phương."
       ],
       [
        "The input is … and the output is …",
        "Đầu vào là … và đầu ra là …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: t có mũ 2 nên sai số tỉ đối của t tính hai lần – đo thời gian chính xác là quan trọng nhất; đồ thị s – t² là đường thẳng qua gốc → rơi tự do nhanh dần đều; g = 2 × độ dốc. GV chốt: dữ liệu đầu vào sai (quên RESET, vật không chắn tia) → kết quả sai; hệ thống AI cũng cần dữ liệu cảm biến tốt và luôn phải đánh giá kết quả. Thiếu giờ: giao phần bảng tính về nhà.",
      "en": "T concludes: t is squared, so its relative error counts twice – measuring time accurately is the most important; the s–t² graph is a straight line through the origin, so free fall is uniformly accelerated motion; g = 2 × gradient. T concludes: wrong input data (RESET forgotten, the object misses the beam) gives a wrong result; AI systems also need good sensor data, and their results must always be evaluated. Short of time: the spreadsheet part becomes homework.",
      "noi": [
       [
        "Notice that the relative error of t counts two times.",
        "Lưu ý sai số tỉ đối của t được tính hai lần."
       ],
       [
        "The gradient of the s–t² graph is g over two.",
        "Độ dốc của đồ thị s – t² bằng g/2."
       ],
       [
        "Bad data gives a bad result. Always check your data.",
        "Dữ liệu xấu cho kết quả xấu. Luôn kiểm tra số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (12 phút)",
     "en": "Activity 3. Practice (12 min)"
    },
    "slide": [
     18,
     19
    ],
    "tiet": 2,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: group work, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Đánh giá độ tin cậy của kết quả, chỉ ra nguyên nhân sai số và đề xuất cải tiến phương án thí nghiệm. Vận dụng công thức g = 2s/t², cách dùng đồng hồ, loại sai số, xử lí sự cố vào câu hỏi ngắn (phần thêm).",
     "en": "Judge how reliable the result is, find sources of error and suggest improvements. Use g = 2s/t², the timer, types of error and troubleshooting in short questions (optional)."
    },
    "noiDung": {
     "vi": "Bảng nguyên nhân sai số – cải tiến; câu hỏi so sánh kết quả nhóm A (9,79 ± 0,10) và nhóm B (8,6 ± 0,1). Trò chơi hộp quà 8 hộp (g = 10 m/s²; g ≈ 9,83 m/s²; MODE A ↔ B; đồ thị s – t²; sai số hệ thống; nam châm không nhả vật; đầu vào – đầu ra).",
     "en": "Sources of error and improvements; comparing group A (9.79 ± 0.10) and group B (8.6 ± 0.1). An 8-box mystery game (g = 10 m/s²; g ≈ 9.83 m/s²; MODE A ↔ B; the s–t² graph; systematic error; a magnet that does not release; input and output)."
    },
    "sanPham": {
     "vi": "Nhận xét độ tin cậy kết quả của nhóm; ít nhất một đề xuất cải tiến mỗi nhóm. Câu trả lời và điểm của các đội.",
     "en": "A comment on each group's reliability; at least one improvement per group. Team answers and scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Is 9.8 inside your range?” và giao mỗi nhóm nêu nguồn sai số lớn nhất và một ý cải tiến (slide 18). Nếu còn giờ, GV tổ chức trò chơi theo nhóm thực hành (slide 19): 30 giây mỗi hộp, trả lời tiếng Anh 2 điểm.",
      "en": "T asks “Is 9.8 inside your range?” and asks each group to state its biggest source of error and one improvement (slide 18). If there is time, T runs the game with the lab groups (slide 19): 30 seconds per box, 2 points for an answer in English.",
      "noi": [
       [
        "Is 9.8 inside your range?",
        "Giá trị 9,8 có nằm trong khoảng kết quả của nhóm không?"
       ],
       [
        "What is the biggest source of error in your group?",
        "Nguồn sai số lớn nhất của nhóm em là gì?"
       ],
       [
        "Let's play the mystery boxes. Each group chooses a box.",
        "Chơi trò hộp quà bí mật. Mỗi nhóm chọn một hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm so sánh khoảng ḡ ± Δg của mình với 9,8 m/s², thảo luận 1 phút. Các nhóm chọn hộp, tính bằng máy tính cầm tay, cử một bạn trả lời.",
      "en": "Groups compare their range ḡ ± Δg with 9.8 m/s² and discuss for 1 minute. Groups choose a box, calculate with a calculator and send one S to answer.",
      "noi": [
       [
        "You have one minute. Please start now.",
        "Các em có một phút. Bắt đầu nào."
       ],
       [
        "Use your calculator. You have thirty seconds.",
        "Dùng máy tính cầm tay. Các em có ba mươi giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm nêu nhận xét và đề xuất; lớp chọn đáp án câu hỏi nhóm A, B. Nhóm trả lời; GV mở đáp án và lời giải.",
      "en": "Group representatives give their comments and suggestions; the class answers the question about groups A and B. A group answers; T shows the answer and the solution.",
      "noi": [
       [
        "Our result is reliable because 9.8 is inside our range.",
        "Kết quả của nhóm đáng tin cậy vì 9,8 nằm trong khoảng kết quả."
       ],
       [
        "We could improve the experiment by …",
        "Chúng em có thể cải tiến thí nghiệm bằng cách …"
       ],
       [
        "Almost right – check your units.",
        "Gần đúng rồi – kiểm tra lại đơn vị."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kết quả tin cậy khi giá trị tham chiếu nằm trong khoảng sai số; kết quả lệch xa thường do sai số hệ thống (đo sai s, máng không thẳng đứng, nam châm nhả chậm) – cần kiểm tra lại và ghi trung thực vào báo cáo. GV sửa lỗi thường gặp (quên bình phương t, nhầm g với độ dốc k = g/2). Hết giờ: dùng ở tiết ôn tập.",
      "en": "T concludes: a result is reliable when the reference value lies within the error range; a result far from it usually comes from a systematic error (s measured wrongly, the frame not vertical, the magnet releasing late) – check again and report honestly. T corrects common mistakes (forgetting to square t, mixing up g with the gradient k = g/2). Out of time: use the game in a revision lesson.",
      "noi": [
       [
        "A result far from 9.8 usually means a systematic error.",
        "Kết quả lệch xa 9,8 thường do sai số hệ thống."
       ],
       [
        "Remember: g is two times the gradient, not the gradient.",
        "Nhớ: g bằng hai lần độ dốc, không phải bằng độ dốc."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng và báo cáo thực hành (13 phút)",
     "en": "Activity 4. Application and practical report (13 min)"
    },
    "slide": [
     20,
     23
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Hệ thống công thức, cách xử lí số liệu và từ vựng; giao báo cáo thực hành; dọn dẹp, bảo quản thiết bị.",
     "en": "Sum up formulas, data processing and vocabulary; give the lab report; tidy up and look after the equipment."
    },
    "noiDung": {
     "vi": "Ghép thẻ, Đúng/Sai (phần thêm); phần Ghi nhớ; mẫu báo cáo 5 mục; về nhà: hoàn thành báo cáo, tệp bảng tính, đọc Bài 12.",
     "en": "Match the cards, true or false (optional); the Remember box; the 5-part report form; homework: finish the report and spreadsheet, read Lesson 12."
    },
    "sanPham": {
     "vi": "Bảng số liệu gốc nộp cuối tiết; báo cáo hoàn chỉnh và tệp bảng tính nộp sau.",
     "en": "Raw data tables handed in at the end; the full report and spreadsheet handed in later."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "Nếu còn giờ GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng và Đúng/Sai (slide 20–21); chiếu phần tổng kết, mẫu báo cáo (slide 22) và cho học sinh viết phiếu ra lớp (có câu hỏi từ khoá).",
      "en": "If there is time, T runs the card-matching game as a quick vocabulary check and the True-or-false game (slides 20–21); T shows the summary and the report form (slide 22) and Ss write the exit ticket (it includes a key-word question).",
      "noi": [
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc to thuật ngữ, ghi nhiệm vụ, viết phiếu ra lớp; các nhóm tắt đồng hồ, cất dụng cụ, kiểm tra đủ bộ phận.",
      "en": "Ss read the terms aloud, write down the homework and the exit ticket; groups switch off the timers, put the apparatus away and check that every part is there.",
      "noi": [
       [
        "Switch off the timer and tidy up your table before you leave.",
        "Tắt đồng hồ và dọn bàn trước khi ra về."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trưởng nộp bảng số liệu gốc, báo cáo tình trạng thiết bị; học sinh nộp phiếu ra lớp.",
      "en": "Group leaders hand in the raw data tables and report on the state of the equipment; Ss hand in the exit ticket.",
      "noi": [
       [
        "Hand in your data table before you leave.",
        "Nộp bảng số liệu trước khi về."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết: g = 2s/t², δg = δs + 2δt, đồ thị s – t² thẳng qua gốc; khen nhóm làm tốt; dặn nộp báo cáo, chia sẻ tệp bảng tính vào thư mục lớp, đọc trước Bài 12; chào lớp (slide 23).",
      "en": "T sums up: g = 2s/t², δg = δs + 2δt, the s–t² graph is a straight line through the origin; T praises the best groups; Ss hand in the report later, share the spreadsheet in the class folder and read Lesson 12; T says goodbye (slide 23).",
      "noi": [
       [
        "To sum up, today we measured g with a photogate and a digital timer.",
        "Tóm lại, hôm nay chúng ta đo g bằng cổng quang và đồng hồ hiện số."
       ],
       [
        "Finish your lab report at home. See you next time.",
        "Về nhà hoàn thành báo cáo thực hành. Hẹn gặp lại."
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
   "hd": {
    "vi": "Chương II. Động học",
    "en": "Chapter 2. Kinematics"
   },
   "tieu": {
    "vi": "Bài 11. Thực hành: Đo gia tốc rơi tự do",
    "en": "Lesson 11. Practical: measuring free-fall acceleration"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 9 · Phòng thực hành (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 9 · In the lab (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we are in the physics lab.",
     "Chào cả lớp. Hôm nay chúng ta học ở phòng thực hành vật lí."
    ],
    [
     "We will measure the free-fall acceleration g with a digital timer and a photogate.",
     "Chúng ta sẽ đo gia tốc rơi tự do g bằng đồng hồ đo thời gian hiện số và cổng quang điện."
    ],
    [
     "Please do not touch the equipment until I tell you.",
     "Các em chưa chạm vào dụng cụ cho đến khi thầy/cô hướng dẫn."
    ]
   ],
   "lenh": [
    [
     "Sit with your group, please. One group, one set of equipment.",
     "Các em ngồi theo nhóm. Mỗi nhóm một bộ dụng cụ."
    ],
    [
     "Take out your lab report sheet and a calculator.",
     "Lấy mẫu báo cáo thực hành và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "free-fall acceleration",
     "/ˌfriː ˈfɔːl əkˌseləˈreɪʃn/",
     "gia tốc rơi tự do"
    ],
    [
     "practical",
     "/ˈpræktɪkl/",
     "bài thực hành"
    ],
    [
     "lab",
     "/læb/",
     "phòng thí nghiệm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 1 tiết (Phụ lục III: tuần 9, phòng thực hành). Gợi ý phân bố 45 phút: mục tiêu, từ vựng, khởi động, phương án, dụng cụ, các bước (khoảng 19 phút, slide 2–9, trong đó 4 phút cho bảng từ vựng ở slide 4; slide 10 video là phần thêm, chiếu nếu có mạng); các nhóm đo và ghi số liệu (10 phút, slide 11); xử lí số liệu, sai số, đồ thị, bảng tính, sự cố kĩ thuật, AI, đánh giá (khoảng 15 phút, slide 12–18); giao báo cáo (slide 22). Trò chơi slide 19–21 là phần thêm, dùng khi còn giờ hoặc ở tiết ôn tập. Nên chia nhóm và kiểm tra bộ dụng cụ trước giờ học. Tiến trình bám theo PowerPoint của thầy (Dụng cụ – Phương án – Tiến hành – Bảng số liệu – Đồ thị s theo t²)."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Sau bài thực hành này, em sẽ…",
    "en": "After this practical, you will…"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Kiến thức**",
      "en": "**Knowledge**"
     }
    },
    {
     "ds": [
      {
       "vi": "Hiểu tính năng, nguyên tắc hoạt động của đồng hồ đo thời gian hiện số và cổng quang điện.",
       "en": "Understand what a digital timer and a photogate do and how they work."
      },
      {
       "vi": "Nắm vững sai số hệ thống, sai số ngẫu nhiên và cách ghi kết quả đo theo số chữ số có nghĩa.",
       "en": "Know systematic errors, random errors and how to write a result with the right significant figures."
      },
      {
       "vi": "Củng cố kiến thức về chuyển động dưới tác dụng của trọng trường (rơi tự do).",
       "en": "Review motion under gravity (free fall)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: phân tích, lựa chọn phương án đo g tối ưu; lắp ráp bộ dụng cụ, thu thập số liệu s và t nhanh, chính xác; tính g trung bình, sai số phép đo trực tiếp và gián tiếp; vẽ đồ thị v theo t hoặc s theo t²; đánh giá độ tin cậy và đề xuất cải tiến.",
      "en": "**Skills**: analyse and choose the best way to measure g; set up the equipment and collect s and t data quickly and accurately; find the mean g and the errors of direct and indirect measurements; draw a v–t or s–t² graph; judge how reliable the result is and suggest improvements."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: khách quan, trung thực khi ghi số liệu; có trách nhiệm bảo quản thiết bị thí nghiệm.",
      "en": "**Attitudes**: be objective and honest when you record data; take care of the lab equipment."
     }
    }
   ],
   "giang": [
    [
     "Here are the goals of today's practical.",
     "Đây là mục tiêu của bài thực hành hôm nay."
    ],
    [
     "You will use modern equipment, collect data and calculate g.",
     "Các em sẽ dùng thiết bị hiện đại, thu thập số liệu và tính g."
    ],
    [
     "Remember: record your real data. Never change a number to get a nice result.",
     "Nhớ: ghi đúng số liệu thật. Không bao giờ sửa số để có kết quả đẹp."
    ]
   ],
   "hoiGV": [
    [
     "What is the value of g you know from Lesson 10?",
     "Giá trị g em đã biết ở Bài 10 là bao nhiêu?",
     "About 9.8 m/s² (khoảng 9,8 m/s²)."
    ]
   ],
   "lenh": [
    [
     "Read the objectives after me.",
     "Đọc mục tiêu theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "objective",
     "/əbˈdʒektɪv/",
     "mục tiêu; khách quan"
    ],
    [
     "honest",
     "/ˈɒnɪst/",
     "trung thực"
    ],
    [
     "equipment",
     "/ɪˈkwɪpmənt/",
     "dụng cụ, thiết bị"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý. Nhấn mạnh phẩm chất trung thực khi ghi số liệu – đây là bài thực hành."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Năng lực số và AI · Digital skills and AI",
    "en": "Digital skills and AI"
   },
   "tieu": {
    "vi": "Năng lực số và AI trong bài",
    "en": "Digital skills and AI in this lesson"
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
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Quản lí dữ liệu: tổ chức, lưu trữ số liệu t, s từ đồng hồ hiện số (bảng tính) để tính g.",
         "en": "Manage data: organise and store the t and s data from the digital timer (in a spreadsheet) to calculate g."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Giải quyết vấn đề kĩ thuật: phát hiện, khắc phục lỗi kết nối cổng quang, nam châm điện không nhả vật…",
         "en": "Solve technical problems: find and fix faults such as a bad photogate connection or an electromagnet that does not release the object."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Giải pháp công nghệ: dùng đồng hồ hiện số và cổng quang thay cách đo thủ công để giảm sai số ngẫu nhiên.",
         "en": "Technology solutions: use a digital timer and a photogate instead of measuring by hand to reduce random errors."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Trình bày quy trình như phát triển AI cơ bản: thu thập dữ liệu (cổng quang) → xử lí (đồng hồ hiện số) → đánh giá kết quả g.",
         "en": "Describe a process like basic AI development: collect data (photogate) → process it (digital timer) → evaluate the result g."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả hệ thống đo tự động: đầu vào (tia hồng ngoại bị chắn) → đầu ra (thời gian, gia tốc).",
         "en": "Describe an automatic measuring system: input (the infrared beam is blocked) → output (time, acceleration)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Our timer is a small automatic system. It collects data, processes it and shows a result.",
     "Đồng hồ của chúng ta là một hệ thống tự động nhỏ. Nó thu dữ liệu, xử lí và hiển thị kết quả."
    ],
    [
     "AI systems also start with data from sensors.",
     "Các hệ thống AI cũng bắt đầu từ dữ liệu của cảm biến."
    ]
   ],
   "hoiGV": [
    [
     "Where do you see sensors in everyday life?",
     "Em gặp cảm biến ở đâu trong đời sống?",
     "Automatic doors, phones, speed cameras… (cửa tự động, điện thoại, camera đo tốc độ…)."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "automatic",
     "/ˌɔːtəˈmætɪk/",
     "tự động"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 11 (ghi số liệu), slide 15 (bảng tính – 1.3.NC1a), slide 16 (sự cố kĩ thuật – 5.1.NC1a), slide 6 (so sánh phương án – 5.2.NC1b), slide 17 (hệ thống đo tự động và AI – NLc, NLd)."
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
        "free-fall acceleration",
        "gia tốc rơi tự do",
        "Near the Earth's surface, the free-fall acceleration g is about 9.8 m/s²."
       ],
       [
        "apparatus",
        "bộ dụng cụ thí nghiệm",
        "Set up the apparatus as shown in the diagram and check that the frame is vertical."
       ],
       [
        "electromagnet",
        "nam châm điện",
        "When the current is switched off, the electromagnet releases the steel cylinder."
       ],
       [
        "photogate",
        "cổng quang điện",
        "The timer stops when the falling cylinder blocks the beam of the photogate."
       ],
       [
        "digital timer",
        "đồng hồ đo thời gian hiện số",
        "The digital timer shows the falling time to 0.001 s."
       ],
       [
        "plumb line",
        "dây dọi",
        "We use the plumb line to make sure that the frame is vertical."
       ],
       [
        "trial",
        "lần đo",
        "We measured each distance in five trials and took the average time."
       ],
       [
        "reading",
        "số đo, giá trị đọc được",
        "Record every reading in the data table, even a strange one."
       ],
       [
        "systematic error",
        "sai số hệ thống",
        "A ruler with a wrong zero gives a systematic error in every trial."
       ],
       [
        "random error",
        "sai số ngẫu nhiên",
        "Taking the mean of several trials reduces random errors."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Chúng tôi đo s bằng thước và đo t bằng đồng hồ hiện số.”",
       "en": "Useful language: “We measure s with a ruler and t with a digital timer.”"
      },
      {
       "vi": "Mẫu câu: “Chúng tôi lặp lại mỗi phép đo năm lần và lấy giá trị trung bình.”",
       "en": "Useful language: “We repeated each measurement five times and took the average.”"
      },
      {
       "vi": "Mẫu câu: “Kết quả của nhóm là g = … ± … mét trên giây bình phương.”",
       "en": "Useful language: “Our result is g = … plus or minus … metres per second squared.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today's practical. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài thực hành hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: apparatus, electromagnet, photogate, systematic error.",
     "Nghe và nhắc lại: apparatus, electromagnet, photogate, systematic error."
    ],
    [
     "You don't have to learn them by heart now. Keep the list on your lab bench for the whole lesson.",
     "Các em chưa cần học thuộc. Để bảng từ trên bàn thí nghiệm suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “cổng quang điện”?",
     "Từ nào có nghĩa là “cổng quang điện”?",
     "Photogate."
    ],
    [
     "What do we use the plumb line for?",
     "Dây dọi dùng để làm gì?",
     "To check that the frame is vertical (kiểm tra máng thẳng đứng)."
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
     "Keep this list on your lab bench.",
     "Để bảng từ này trên bàn thí nghiệm."
    ]
   ],
   "tu": [
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "bộ dụng cụ thí nghiệm"
    ],
    [
     "electromagnet",
     "/ɪˈlektrəʊmæɡnət/",
     "nam châm điện"
    ],
    [
     "photogate",
     "/ˈfəʊtəʊɡeɪt/",
     "cổng quang điện"
    ],
    [
     "systematic error",
     "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "sai số hệ thống"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (tài liệu không có bài thực hành tương ứng; bảng từ do tổ soạn theo mẫu, tập trung ngôn ngữ thí nghiệm): phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (apparatus, electromagnet, photogate); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn thí nghiệm suốt tiết – tên dụng cụ đã có trong bảng nên phần dụng cụ (slide 7) làm nhanh hơn. Cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 20, nếu còn giờ); hết giờ thì dùng câu hỏi từ khoá trong phiếu ra lớp (mục Đánh giá của KHBD). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vật rơi quá nhanh, đo gia tốc thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: the object falls too fast – how do we measure its acceleration?"
   },
   "tieu": {
    "vi": "Ô chữ: ôn Bài 10 – Sự rơi tự do",
    "en": "Crossword: review Lesson 10 – Free fall"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "GRAVITY",
      "hang": [
       {
        "dap": "STRAIGHT",
        "vt": 5,
        "goiY": {
         "vi": "Vật rơi tự do chuyển động theo một đường … (thẳng) đứng (8 chữ cái).",
         "en": "A free-falling object moves along a vertical … line (8 letters)."
        }
       },
       {
        "dap": "RESISTANCE",
        "vt": 0,
        "goiY": {
         "vi": "Lực cản của không khí: air … (10 chữ cái).",
         "en": "The force of the air on a moving object: air … (10 letters)."
        }
       },
       {
        "dap": "VACUUM",
        "vt": 1,
        "goiY": {
         "vi": "Trong … (chân không), mọi vật rơi nhanh như nhau.",
         "en": "In a …, all objects fall at the same rate."
        }
       },
       {
        "dap": "VERTICAL",
        "vt": 0,
        "goiY": {
         "vi": "Phương của chuyển động rơi tự do: phương thẳng đứng.",
         "en": "The direction of free fall: up–down, or … (8 letters)."
        }
       },
       {
        "dap": "UNIFORMLY",
        "vt": 2,
        "goiY": {
         "vi": "Rơi tự do là chuyển động thẳng nhanh dần đều: … accelerated motion.",
         "en": "Free fall is … accelerated motion in a straight line."
        }
       },
       {
        "dap": "TIMER",
        "vt": 0,
        "goiY": {
         "vi": "Đồng hồ đo thời gian hiện số: digital … (5 chữ cái).",
         "en": "The device we use today to measure time: a digital … (5 letters)."
        }
       },
       {
        "dap": "VELOCITY",
        "vt": 7,
        "goiY": {
         "vi": "Công thức v = g·t cho biết … (vận tốc) của vật rơi tự do theo thời gian.",
         "en": "The formula v = g·t gives the … of a free-falling object at time t."
        }
       }
      ],
      "loiKet": {
       "vi": "GRAVITY – trọng lực! Hôm nay ta đo gia tốc do trọng lực gây ra: gia tốc rơi tự do g.",
       "en": "GRAVITY! Today we measure the acceleration due to gravity: the free-fall acceleration g."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's warm up with a crossword. All the words come from Lesson 10.",
     "Khởi động bằng trò ô chữ. Tất cả các từ thuộc Bài 10."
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
     "GRAVITY (trọng lực)."
    ],
    [
     "Write the formula for the distance of a free-falling object.",
     "Viết công thức quãng đường của vật rơi tự do.",
     "s = ½·g·t² (with no initial velocity – không vận tốc đầu)."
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
     "gravity",
     "/ˈɡrævəti/",
     "trọng lực, lực hấp dẫn"
    ],
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ],
    [
     "vertical",
     "/ˈvɜːtɪkl/",
     "thẳng đứng"
    ]
   ],
   "meo": "PowerPoint của thầy không có phần khởi động; ô chữ soạn thêm để ôn Bài 10 (sự rơi tự do) – kiến thức nền của bài thực hành. Làm nhanh 2–3 hàng rồi mở từ khoá. Chốt lại công thức s = ½gt² và v = gt. Rà soát theo tài liệu tập huấn (13/12/2026): giảm ô chữ từ 4 xuống 2 phút (làm 2–3 hàng rồi đoán từ khoá), phương án thí nghiệm 4 → 3 phút, dụng cụ 3 → 2 phút (tên dụng cụ đã học ở bảng từ) để dành 4 phút cho slide từ vựng (slide 4); tiết vẫn 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vật rơi quá nhanh, đo gia tốc thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: the object falls too fast – how do we measure its acceleration?"
   },
   "tieu": {
    "vi": "Đo g bằng cách nào?",
    "en": "How can we measure g?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Vật rơi tự do không vận tốc đầu: **s = ½·g·t²**",
          "en": "Free fall from rest: **s = ½·g·t²**"
         },
         {
          "vi": "⇒ **g = 2s / t²**",
          "en": "⇒ **g = 2s / t²**"
         }
        ]
       },
       {
        "p": {
         "vi": "Đại lượng cần đo: **quãng đường rơi s** (thước) và **thời gian rơi t** (đồng hồ). g là phép đo **gián tiếp**.",
         "en": "We measure: the **falling distance s** (with a ruler) and the **falling time t** (with a timer). g is an **indirect** measurement."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Phương án",
           "en": "Method"
          },
          {
           "vi": "Nhận xét",
           "en": "Comment"
          }
         ],
         "hang": [
          [
           {
            "vi": "Thước + đồng hồ bấm tay",
            "en": "Ruler + hand stopwatch"
           },
           {
            "vi": "Thời gian phản xạ của người (khoảng 0,2 s) gần bằng thời gian rơi (khoảng 0,4 s) → sai số lớn.",
            "en": "Human reaction time (about 0.2 s) is close to the falling time (about 0.4 s) → large error."
           }
          ],
          [
           {
            "vi": "Quay video + phần mềm",
            "en": "Video + software"
           },
           {
            "vi": "Được, nhưng phụ thuộc số hình/giây của camera.",
            "en": "Possible, but it depends on the frame rate of the camera."
           }
          ],
          [
           {
            "vi": "Nam châm điện + cổng quang + đồng hồ hiện số",
            "en": "Electromagnet + photogate + digital timer"
           },
           {
            "vi": "**Chọn**: thả vật và bắt đầu đếm cùng lúc, đo đến 0,001 s.",
            "en": "**Best choice**: the object is released and the timer starts at the same moment; it measures to 0.001 s."
           }
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao không nên đo thời gian rơi bằng đồng hồ bấm tay?",
       "en": "Why should we not measure the falling time with a hand stopwatch?"
      },
      "chon": [
       {
        "vi": "Thời gian phản xạ của người gần bằng thời gian rơi nên sai số rất lớn",
        "en": "Human reaction time is close to the falling time, so the error is very large"
       },
       {
        "vi": "Đồng hồ bấm tay không đo được giây",
        "en": "A hand stopwatch cannot measure seconds"
       },
       {
        "vi": "Vật rơi chậm hơn khi có người đứng gần",
        "en": "The object falls more slowly when a person is near"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vật rơi 0,8 m chỉ mất khoảng 0,4 s; người bấm chậm khoảng 0,2 s là sai gần một nửa.",
       "en": "A 0.8 m fall takes only about 0.4 s; a 0.2 s delay when you press the button is almost half of it."
      }
     }
    }
   ],
   "giang": [
    [
     "From s equals one half g t squared, we get g equals two s over t squared.",
     "Từ s = ½gt², ta có g = 2s/t²."
    ],
    [
     "So we only need two quantities: the falling distance and the falling time.",
     "Vậy ta chỉ cần hai đại lượng: quãng đường rơi và thời gian rơi."
    ],
    [
     "Which method is the best? Let's compare.",
     "Phương án nào tốt nhất? Cùng so sánh."
    ]
   ],
   "hoiGV": [
    [
     "Is g a direct or an indirect measurement?",
     "g là phép đo trực tiếp hay gián tiếp?",
     "Indirect – we calculate it from s and t (gián tiếp)."
    ],
    [
     "Why do we use a small, heavy steel cylinder?",
     "Vì sao dùng trụ thép nhỏ và nặng?",
     "Air resistance is very small, so it is almost free fall (lực cản không khí không đáng kể)."
    ],
    [
     "Can we use a steel ball instead of the cylinder?",
     "Có thể dùng viên bi thép thay cho trụ thép không?",
     "Yes, but the ball can fall a little off-centre and may not block the beam clearly; the cylinder falls straight and blocks the beam well (được, nhưng bi dễ rơi lệch, chắn tia không rõ; trụ thép rơi thẳng, chắn tia tốt)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm trong một phút."
    ]
   ],
   "tu": [
    [
     "indirect measurement",
     "/ˌɪndəˈrekt ˈmeʒəmənt/",
     "phép đo gián tiếp"
    ],
    [
     "reaction time",
     "/riˈækʃn taɪm/",
     "thời gian phản xạ"
    ],
    [
     "method",
     "/ˈmeθəd/",
     "phương án, phương pháp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, mục “II. Phương án thí nghiệm”: 1. Công thức xác định gia tốc rơi tự do; 2. Các đại lượng cần xác định: quãng đường rơi của trụ thép, thời gian rơi (công thức bị mất khi đọc, viết lại theo SGK: g = 2s/t²). Bảng so sánh phương án thêm vào theo yêu cầu Phụ lục I “phân tích các phương án, lựa chọn phương án tối ưu” và năng lực số 5.2.NC1b. Các thời gian 0,2 s và 0,4 s là giá trị gần đúng để so sánh (√(2·0,8/9,8) ≈ 0,40 s). Câu hỏi “dùng bi thép được không?” theo hoạt động SGK trang 48; SGK mục “Em có thể” gợi ý dùng camera điện thoại và phần mềm phân tích video – ứng với hàng thứ hai của bảng."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "Bộ thí nghiệm đo gia tốc rơi tự do",
    "en": "The free-fall apparatus"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai11/bo-tri-thi-nghiem.svg",
        "w": 540,
        "h": 560,
        "alt": "Sơ đồ bố trí thí nghiệm đo gia tốc rơi tự do, đánh số 7 bộ phận",
        "chu": {
         "vi": "Sơ đồ bố trí thí nghiệm (minh hoạ), số (1)–(7) như danh sách.",
         "en": "Set-up of the experiment (diagram); numbers (1)–(7) as in the list."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "(1) Máng đứng có gắn dây dọi",
          "en": "(1) A vertical frame with a plumb line"
         },
         {
          "vi": "(2) Vật bằng thép hình trụ",
          "en": "(2) A steel cylinder (the falling object)"
         },
         {
          "vi": "(3) Nam châm điện N, dùng giữ và thả trụ thép",
          "en": "(3) An electromagnet N to hold and release the cylinder"
         },
         {
          "vi": "(4) Cổng quang điện E",
          "en": "(4) A photogate E"
         },
         {
          "vi": "(5) Giá đỡ có đế ba chân, có vít chỉnh cân bằng và trụ thép",
          "en": "(5) A stand with a three-leg base, levelling screws and a steel rod"
         },
         {
          "vi": "(6) Đồng hồ đo thời gian hiện số",
          "en": "(6) A digital timer"
         },
         {
          "vi": "(7) Công tắc kép",
          "en": "(7) A double switch"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the apparatus. There are seven parts.",
     "Quan sát bộ thí nghiệm. Có bảy bộ phận."
    ],
    [
     "The electromagnet holds the steel cylinder. When we switch it off, the cylinder falls.",
     "Nam châm điện giữ trụ thép. Khi ngắt điện, trụ thép rơi xuống."
    ],
    [
     "The plumb line helps us make the frame vertical.",
     "Dây dọi giúp ta chỉnh máng thẳng đứng."
    ]
   ],
   "hoiGV": [
    [
     "What is the plumb line for?",
     "Dây dọi dùng để làm gì?",
     "To check that the frame is vertical (kiểm tra máng thẳng đứng)."
    ],
    [
     "Which part starts the timer?",
     "Bộ phận nào làm đồng hồ bắt đầu đếm?",
     "The double switch: it cuts the current to the magnet and starts the timer (công tắc kép)."
    ]
   ],
   "lenh": [
    [
     "Find each part in your set and point to it.",
     "Tìm từng bộ phận trong bộ dụng cụ của nhóm và chỉ vào nó."
    ]
   ],
   "tu": [
    [
     "electromagnet",
     "/ɪˈlektrəʊmæɡnət/",
     "nam châm điện"
    ],
    [
     "plumb line",
     "/ˈplʌm laɪn/",
     "dây dọi"
    ],
    [
     "steel cylinder",
     "/stiːl ˈsɪlɪndə(r)/",
     "trụ thép"
    ],
    [
     "double switch",
     "/ˈdʌbl swɪtʃ/",
     "công tắc kép"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint của thầy, mục “I. Dụng cụ thí nghiệm” (7 dụng cụ, đánh số như PowerPoint). Hình: bản song ngữ của hình trang bài học, thêm số (1)–(7) khớp danh sách. Cho các nhóm đối chiếu dụng cụ thật với danh sách, báo ngay nếu thiếu."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dụng cụ và phương án thí nghiệm",
    "en": "Period 1 · Activity 2.1. Equipment and plan"
   },
   "tieu": {
    "vi": "Cổng quang điện và đồng hồ đo thời gian hiện số hoạt động thế nào?",
    "en": "How do the photogate and the digital timer work?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Cổng quang điện**: một bên phát tia hồng ngoại, bên kia thu tia. Khi vật đi qua và **chắn tia**, cổng quang gửi tín hiệu về đồng hồ.",
       "en": "**Photogate**: one side sends an infrared beam, the other side receives it. When an object passes and **blocks the beam**, the photogate sends a signal to the timer."
      },
      {
       "vi": "**Đồng hồ hiện số**: đếm thời gian giữa hai tín hiệu, hiển thị đến 0,001 s.",
       "en": "**Digital timer**: counts the time between two signals and shows it to 0.001 s."
      },
      {
       "vi": "**MODE A ↔ B**: đồng hồ bắt đầu đếm khi có tín hiệu ở ổ A (công tắc ngắt điện nam châm, vật bắt đầu rơi) và dừng khi có tín hiệu ở ổ B (vật chắn cổng quang).",
       "en": "**MODE A ↔ B**: the timer starts with a signal at socket A (the switch turns off the magnet, the object starts to fall) and stops with a signal at socket B (the object blocks the photogate)."
      },
      {
       "vi": "Nút **RESET**: đưa số hiển thị về 0.000 trước mỗi lần đo.",
       "en": "**RESET** button: sets the display back to 0.000 before each measurement."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đồng hồ hiện số dừng đếm khi nào (MODE A ↔ B)?",
       "en": "When does the digital timer stop counting (MODE A ↔ B)?"
      },
      "chon": [
       {
        "vi": "Khi trụ thép chắn tia hồng ngoại của cổng quang",
        "en": "When the steel cylinder blocks the infrared beam of the photogate"
       },
       {
        "vi": "Khi nhấn công tắc kép",
        "en": "When we press the double switch"
       },
       {
        "vi": "Khi nhấn nút RESET",
        "en": "When we press RESET"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhấn công tắc → bắt đầu đếm (ổ A); vật chắn cổng quang → dừng (ổ B).",
       "en": "Pressing the switch starts the count (socket A); blocking the photogate stops it (socket B)."
      }
     }
    }
   ],
   "giang": [
    [
     "The photogate has an infrared beam. We cannot see this light.",
     "Cổng quang có một tia hồng ngoại. Mắt ta không thấy ánh sáng này."
    ],
    [
     "When the cylinder cuts the beam, the timer stops.",
     "Khi trụ thép cắt ngang tia sáng, đồng hồ dừng."
    ],
    [
     "So the timer shows the falling time, from A to B.",
     "Vậy đồng hồ chỉ thời gian rơi, từ A đến B."
    ]
   ],
   "hoiGV": [
    [
     "What is the input signal and what is the output of this system?",
     "Tín hiệu đầu vào và kết quả đầu ra của hệ thống này là gì?",
     "Input: the beam is blocked; output: the time on the display (đầu vào: tia bị chắn; đầu ra: thời gian hiển thị)."
    ]
   ],
   "tu": [
    [
     "photogate",
     "/ˈfəʊtəʊɡeɪt/",
     "cổng quang điện"
    ],
    [
     "infrared beam",
     "/ˌɪnfrəˈred biːm/",
     "tia hồng ngoại"
    ],
    [
     "digital timer",
     "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "đồng hồ đo thời gian hiện số"
    ],
    [
     "socket",
     "/ˈsɒkɪt/",
     "ổ cắm"
    ]
   ],
   "meo": "Theo yêu cầu Phụ lục I: “hiểu tính năng và nguyên tắc hoạt động của đồng hồ đo thời gian hiện số và cổng quang điện”; MODE A ↔ B, nút RESET, ổ A, ổ B lấy theo các bước trong PowerPoint (đồng hồ MC964). Cho học sinh xem mặt trước, mặt sau của đồng hồ thật. Ý “đầu vào – đầu ra” chuẩn bị cho NLd ở slide 17."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành thí nghiệm",
    "en": "Period 1 · Activity 2.2. Doing the experiment"
   },
   "tieu": {
    "vi": "Các bước tiến hành",
    "en": "Step by step"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cắm nam châm điện vào ổ A và cổng quang điện vào ổ B ở mặt sau của đồng hồ đo thời gian hiện số.",
       "en": "Plug the electromagnet into socket A and the photogate into socket B at the back of the digital timer."
      },
      {
       "vi": "Đặt MODE của đồng hồ ở chế độ thích hợp (A ↔ B).",
       "en": "Set the MODE of the timer to A ↔ B."
      },
      {
       "vi": "Đặt trụ thép tiếp xúc với nam châm điện N và bị giữ lại ở đó.",
       "en": "Put the steel cylinder against the electromagnet N so that it is held there."
      },
      {
       "vi": "Nhấn nút RESET của đồng hồ MC964 để đưa số hiển thị về 0.000.",
       "en": "Press RESET on the MC964 timer to set the display to 0.000."
      },
      {
       "vi": "Nhấn nút của hộp công tắc kép để ngắt điện vào nam châm: trụ thép rơi và đi qua cổng quang điện.",
       "en": "Press the button on the double switch to cut the current to the magnet: the cylinder falls through the photogate."
      },
      {
       "vi": "Ghi giá trị thời gian hiển thị trên đồng hồ vào bảng số liệu.",
       "en": "Write the time on the display in the data table."
      },
      {
       "vi": "Dịch chuyển cổng quang điện ra xa dần nam châm điện, lặp lại các bước 3, 4, 5, 6. Ghi thời gian t tương ứng với quãng đường s.",
       "en": "Move the photogate further from the magnet and repeat steps 3, 4, 5 and 6. Record the time t for each distance s."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**An toàn – bảo quản**: chỉnh máng thẳng đứng bằng dây dọi trước khi đo; đặt hộp đỡ hoặc khăn mềm để hứng trụ thép; không đứng dưới vật rơi; tắt đồng hồ và cất dụng cụ khi xong.",
      "en": "**Safety and care**: make the frame vertical with the plumb line before measuring; put a box or a soft cloth under it to catch the cylinder; do not put your hand under the falling object; switch off the timer and put the equipment away at the end."
     }
    }
   ],
   "giang": [
    [
     "Follow these seven steps in order.",
     "Làm theo bảy bước này đúng thứ tự."
    ],
    [
     "Always press RESET before you drop the cylinder.",
     "Luôn nhấn RESET trước khi thả trụ thép."
    ],
    [
     "Measure the distance s from the bottom of the cylinder to the beam of the photogate.",
     "Đo quãng đường s từ đáy trụ thép đến tia sáng của cổng quang."
    ]
   ],
   "hoiGV": [
    [
     "What happens if you forget to press RESET?",
     "Nếu quên nhấn RESET thì sao?",
     "The new time adds to the old one – the result is wrong (thời gian cộng dồn, kết quả sai)."
    ],
    [
     "Where do we measure s from?",
     "Đo s từ đâu?",
     "From the bottom of the cylinder to the beam (từ đáy trụ thép đến tia sáng)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, read the steps to your group.",
     "Nhóm trưởng đọc các bước cho nhóm."
    ],
    [
     "Check the plumb line before you start.",
     "Kiểm tra dây dọi trước khi bắt đầu."
    ]
   ],
   "tu": [
    [
     "procedure",
     "/prəˈsiːdʒə(r)/",
     "các bước tiến hành"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả, nhả"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, mục “III. Tiến hành thí nghiệm” (Bước 1 → Bước 7, giữ đúng thứ tự trong PowerPoint: Bước 4 RESET trước Bước 5 nhấn công tắc). Phần an toàn – bảo quản thêm theo phẩm chất “có trách nhiệm bảo quản thiết bị” của Phụ lục I."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành thí nghiệm",
    "en": "Period 1 · Activity 2.2. Doing the experiment"
   },
   "tieu": {
    "vi": "Xem thí nghiệm thật trước khi đo",
    "en": "Watch a real experiment before you measure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo g bằng phương pháp rơi tự do (Physics Online, tiếng Anh)",
          "en": "Determining g using a free-fall method (Physics Online)"
         },
         "yt": "esfy8_u01KA",
         "nguon": "YouTube – kênh Physics Online, miễn phí",
         "ghi": {
          "vi": "Thiết bị trong video có thể khác bộ MC964 của trường; chú ý cách đo độ cao và số lần đo lặp.",
          "en": "The equipment may differ from our MC964 set; watch how the height is measured and how many times each drop is repeated."
         },
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Determining 'g' Using a Free-Fall Method - PRACTICAL - A Level Physics”, kênh Physics Online",
         "ds": [
          {
           "vi": "Trước khi xem: dự đoán – cần đo những đại lượng nào để tính g?",
           "en": "Before watching, predict: which quantities do we need to measure to find g?"
          },
          {
           "vi": "Quan sát: vật được thả và thời gian được đo như thế nào; độ cao đo từ đâu đến đâu.",
           "en": "Observe: how the object is released and timed; where the height is measured from and to."
          },
          {
           "vi": "So sánh với bộ thí nghiệm của lớp: nam châm điện, công tắc kép, cổng quang, MODE A ↔ B.",
           "en": "Compare with our set: electromagnet, double switch, photogate, MODE A ↔ B."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo g bằng phương pháp rơi tự do (Physics Online, tiếng Anh)",
          "en": "Góc Lý Tin Real experiments: Determining g using a free-fall method (Physics Online)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/esfy8_u01KA",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video esfy8_u01KA có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bài 11. Thực hành: Đo gia tốc rơi tự do (Vật lí 10, tiếng Việt)",
          "en": "Lesson 11. Practical: measuring free-fall acceleration (Vietnamese)"
         },
         "yt": "MlOjCh3YesI",
         "nguon": "YouTube – kênh Luyện thi cùng cô Thu, miễn phí",
         "ghi": {
          "vi": "Video tiếng Việt theo SGK; thầy xem trước để chọn đoạn tiến hành thí nghiệm.",
          "en": "A Vietnamese video for this textbook lesson; the teacher chooses the part that shows the procedure."
         },
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “BÀI 11: THỰC HÀNH ĐO GIA TỐC RƠI TỰ DO | VẬT LÝ 10 - KẾT NỐI TRI THỨC”, kênh Luyện thi cùng cô Thu",
         "ds": [
          {
           "vi": "Đối chiếu từng bước trong video với 7 bước ở slide 9.",
           "en": "Match each step in the video with the 7 steps on slide 9."
          },
          {
           "vi": "Ghi lại một lỗi thao tác cần tránh khi nhóm em đo.",
           "en": "Write down one mistake to avoid when your group measures."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Bài 11. Thực hành: Đo gia tốc rơi tự do (Vật lí 10, tiếng Việt)",
          "en": "Góc Lý Tin Real experiments: Lesson 11. Practical: measuring free-fall acceleration (Vietnamese)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/MlOjCh3YesI",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video MlOjCh3YesI có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo gia tốc rơi tự do bằng bộ thí nghiệm có cổng quang (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Measuring free-fall acceleration with a light-gate kit (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/yBqyKOhHGpw",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video yBqyKOhHGpw có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "Before we measure, let's watch how other students do this experiment.",
     "Trước khi đo, cùng xem các bạn khác làm thí nghiệm này như thế nào."
    ],
    [
     "Watch how they release the object and how they measure the height.",
     "Quan sát cách thả vật và cách đo độ cao."
    ],
    [
     "Then compare their equipment with ours.",
     "Sau đó so sánh dụng cụ của họ với dụng cụ của lớp mình."
    ]
   ],
   "hoiGV": [
    [
     "What two quantities do they measure?",
     "Họ đo hai đại lượng nào?",
     "The falling distance (height) and the falling time (quãng đường rơi và thời gian rơi)."
    ],
    [
     "Why do they repeat each drop several times?",
     "Vì sao họ thả lặp lại nhiều lần?",
     "To reduce random errors and take the mean (giảm sai số ngẫu nhiên, lấy trung bình)."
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
     "height",
     "/haɪt/",
     "độ cao"
    ],
    [
     "repeat",
     "/rɪˈpiːt/",
     "lặp lại"
    ],
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "bộ dụng cụ"
    ]
   ],
   "meo": "Slide thêm, đặt ngay sau các bước tiến hành (slide 9), trước khi các nhóm đo (slide 11). Bài thực hành dùng bộ thí nghiệm thật nên không cần mô phỏng; video giúp học sinh thấy thao tác trước khi tự làm (năng lực số 5.2.NC1b – thiết bị số thay đo thủ công). Không có mạng hoặc thiếu giờ: bỏ qua, GV làm mẫu một lần đo trên bộ dụng cụ thật. Chỉ chiếu 2–3 phút mỗi video."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tiến hành thí nghiệm",
    "en": "Period 1 · Activity 2.2. Doing the experiment"
   },
   "tieu": {
    "vi": "Các nhóm đo và ghi bảng số liệu",
    "en": "Groups measure and fill in the data table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "s (m)",
        "en": "s (m)"
       },
       {
        "vi": "t₁ (s)",
        "en": "t₁ (s)"
       },
       {
        "vi": "t₂ (s)",
        "en": "t₂ (s)"
       },
       {
        "vi": "t₃ (s)",
        "en": "t₃ (s)"
       },
       {
        "vi": "t₄ (s)",
        "en": "t₄ (s)"
       },
       {
        "vi": "t₅ (s)",
        "en": "t₅ (s)"
       },
       {
        "vi": "t̄ (s)",
        "en": "t̄ (s)"
       },
       {
        "vi": "g = 2s/t̄² (m/s²)",
        "en": "g = 2s/t̄² (m/s²)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,400",
         "en": "0.400"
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
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "0,600",
         "en": "0.600"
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
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "0,800",
         "en": "0.800"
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
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "1,000",
         "en": "1.000"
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
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "1,200",
         "en": "1.200"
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
         "vi": "…",
         "en": "…"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Mỗi quãng đường s đo **5 lần** (Lần 1 → Lần 5); ghi đủ 3 chữ số sau dấu phẩy như đồng hồ hiển thị.",
       "en": "Measure each distance s **5 times** (trial 1 → trial 5); write all three decimal places shown on the timer."
      },
      {
       "vi": "Phân công: 1 bạn thả vật, 1 bạn đọc đồng hồ, 1 bạn ghi số liệu (giấy hoặc bảng tính), 1 bạn đo s và kiểm tra dây dọi.",
       "en": "Share the jobs: one student releases the object, one reads the timer, one records the data (on paper or in a spreadsheet), one measures s and checks the plumb line."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now it's your turn. You have ten minutes to measure.",
     "Đến lượt các em. Các em có mười phút để đo."
    ],
    [
     "Measure each distance five times. Write every number you read, even a strange one.",
     "Mỗi quãng đường đo năm lần. Ghi mọi số đọc được, kể cả số lạ."
    ],
    [
     "If a number is very different, measure again and tell me.",
     "Nếu một số khác hẳn, đo lại và báo thầy/cô."
    ]
   ],
   "hoiGV": [
    [
     "Are your five times the same? Why not?",
     "Năm lần đo của nhóm em có giống nhau không? Vì sao?",
     "Slightly different because of random errors (hơi khác nhau do sai số ngẫu nhiên)."
    ],
    [
     "When s is bigger, is t bigger or smaller?",
     "Khi s lớn hơn, t lớn hơn hay nhỏ hơn?",
     "Bigger, but not in proportion: t ∝ √s (lớn hơn, nhưng t tỉ lệ với √s)."
    ]
   ],
   "lenh": [
    [
     "Start measuring now. Ten minutes!",
     "Bắt đầu đo. Mười phút!"
    ],
    [
     "Raise your hand if your equipment does not work.",
     "Giơ tay nếu dụng cụ không hoạt động."
    ],
    [
     "Stop! Switch off the timer.",
     "Dừng lại! Tắt đồng hồ."
    ]
   ],
   "tu": [
    [
     "data table",
     "/ˈdeɪtə ˈteɪbl/",
     "bảng số liệu"
    ],
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo"
    ],
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, bảng số liệu (Quãng đường – Lần đo thời gian: Lần 1 … Lần 5 – Thời gian trung bình – Gia tốc rơi tự do). PowerPoint ghi các quãng đường 0,400; 0,600; 0,800; 0,100; 0,120 m – hai số cuối là lỗi gõ của 1,000 và 1,200 m (rà soát 13/12/2026: dãy 0,4; 0,6; 0,8; 1,0; 1,2 m khớp bảng lời giải hoạt động SGK trang 48 trên vietjack.com) → đã điền 1,000 và 1,200 m; nếu máng của trường ngắn hơn, đổi theo chiều dài máng. Thời gian dự kiến: 1,000 m ≈ 0,45 s; 1,200 m ≈ 0,49 s. Năng lực số 1.3.NC1a: khuyến khích nhóm nhập ngay số liệu vào bảng tính trên máy tính/điện thoại (slide 15)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí kết quả và đánh giá",
    "en": "Period 2 · Activity 2.3. Processing and judging the results"
   },
   "tieu": {
    "vi": "Sai số và cách ghi kết quả",
    "en": "Errors and how to write the result"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Sai số hệ thống**: lệch về một phía, như nhau ở mọi lần đo (dụng cụ, vạch 0 của thước đặt lệch, nam châm nhả vật chậm…).",
         "en": "**Systematic error**: always on one side, the same in every trial (instrument, a wrong zero on the ruler, a magnet that releases late…)."
        }
       },
       {
        "p": {
         "vi": "**Sai số ngẫu nhiên**: lúc lớn lúc nhỏ (rung động, vật lắc khi thả…). Giảm bằng cách đo nhiều lần, lấy trung bình.",
         "en": "**Random error**: sometimes bigger, sometimes smaller (vibration, the object swings when released…). Reduce it by repeating and taking the mean."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Đo trực tiếp t: **t̄ = (t₁ + … + t₅) / 5**; Δtᵢ = |t̄ − tᵢ|; **Δt = Δt̄ + Δt_dc**",
          "en": "Direct measurement t: **t̄ = (t₁ + … + t₅) / 5**; Δtᵢ = |t̄ − tᵢ|; **Δt = Δt̄ + Δt_dc**"
         },
         {
          "vi": "Đo gián tiếp g = 2s/t²: **δg = δs + 2·δt** (δs = Δs/s, δt = Δt/t̄)",
          "en": "Indirect measurement g = 2s/t²: **δg = δs + 2·δt** (δs = Δs/s, δt = Δt/t̄)"
         },
         {
          "vi": "**Δg = δg · ḡ**; ghi **g = ḡ ± Δg**",
          "en": "**Δg = δg · ḡ**; write **g = ḡ ± Δg**"
         }
        ]
       },
       {
        "p": {
         "vi": "Δg viết 1 (hoặc 2) chữ số có nghĩa; ḡ làm tròn đến cùng hàng thập phân với Δg.",
         "en": "Write Δg with 1 (or 2) significant figures; round ḡ to the same decimal place as Δg."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Biết δs = 0,2% và δt = 0,4%. Sai số tỉ đối của g là",
       "en": "δs = 0.2% and δt = 0.4%. The relative error of g is"
      },
      "chon": [
       {
        "vi": "0,6%",
        "en": "0.6%"
       },
       {
        "vi": "1,0%",
        "en": "1.0%"
       },
       {
        "vi": "0,8%",
        "en": "0.8%"
       },
       {
        "vi": "0,2%",
        "en": "0.2%"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "δg = δs + 2δt = 0,2% + 2 · 0,4% = 1,0%.",
       "en": "δg = δs + 2δt = 0.2% + 2 × 0.4% = 1.0%."
      }
     }
    }
   ],
   "giang": [
    [
     "Every measurement has errors. There are two kinds: systematic and random.",
     "Phép đo nào cũng có sai số. Có hai loại: hệ thống và ngẫu nhiên."
    ],
    [
     "t is squared in the formula, so its relative error counts two times.",
     "t có mũ hai trong công thức, nên sai số tỉ đối của t được tính hai lần."
    ],
    [
     "That is why measuring time accurately is the most important.",
     "Vì vậy đo thời gian thật chính xác là quan trọng nhất."
    ]
   ],
   "hoiGV": [
    [
     "Every time, a student reads s from 1 cm above the cylinder. Which kind of error is it?",
     "Lần nào bạn cũng đọc s từ vạch cao hơn trụ thép 1 cm. Đó là loại sai số nào?",
     "Systematic error (sai số hệ thống)."
    ],
    [
     "How can we reduce random errors?",
     "Làm thế nào giảm sai số ngẫu nhiên?",
     "Repeat many times and take the mean (đo nhiều lần, lấy trung bình)."
    ]
   ],
   "tu": [
    [
     "systematic error",
     "/ˌsɪstəˈmætɪk ˈerə(r)/",
     "sai số hệ thống"
    ],
    [
     "random error",
     "/ˈrændəm ˈerə(r)/",
     "sai số ngẫu nhiên"
    ],
    [
     "relative error",
     "/ˈrelətɪv ˈerə(r)/",
     "sai số tỉ đối"
    ],
    [
     "significant figures",
     "/sɪɡˈnɪfɪkənt ˈfɪɡəz/",
     "chữ số có nghĩa"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo yêu cầu Phụ lục I: “sai số hệ thống, sai số ngẫu nhiên, cách ghi kết quả theo số chữ số có nghĩa; sai số của phép đo trực tiếp và gián tiếp” (ôn lại Bài 3). Δt_dc là sai số dụng cụ của đồng hồ (ở đây lấy 0,001 s). Kí hiệu t̄, ḡ là giá trị trung bình."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí kết quả và đánh giá",
    "en": "Period 2 · Activity 2.3. Processing and judging the results"
   },
   "tieu": {
    "vi": "Ví dụ xử lí số liệu (số liệu minh hoạ)",
    "en": "Worked example (illustrative data)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "s (m)",
        "en": "s (m)"
       },
       {
        "vi": "5 lần đo t (s)",
        "en": "5 trials of t (s)"
       },
       {
        "vi": "t̄ (s)",
        "en": "t̄ (s)"
       },
       {
        "vi": "t̄² (s²)",
        "en": "t̄² (s²)"
       },
       {
        "vi": "g (m/s²)",
        "en": "g (m/s²)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,200",
         "en": "0.200"
        },
        {
         "vi": "0,202; 0,203; 0,201; 0,202; 0,202",
         "en": "0.202; 0.203; 0.201; 0.202; 0.202"
        },
        {
         "vi": "0,202",
         "en": "0.202"
        },
        {
         "vi": "0,0408",
         "en": "0.0408"
        },
        {
         "vi": "9,80",
         "en": "9.80"
        }
       ],
       [
        {
         "vi": "0,400",
         "en": "0.400"
        },
        {
         "vi": "0,285; 0,287; 0,286; 0,286; 0,286",
         "en": "0.285; 0.287; 0.286; 0.286; 0.286"
        },
        {
         "vi": "0,286",
         "en": "0.286"
        },
        {
         "vi": "0,0818",
         "en": "0.0818"
        },
        {
         "vi": "9,78",
         "en": "9.78"
        }
       ],
       [
        {
         "vi": "0,600",
         "en": "0.600"
        },
        {
         "vi": "0,350; 0,349; 0,351; 0,350; 0,350",
         "en": "0.350; 0.349; 0.351; 0.350; 0.350"
        },
        {
         "vi": "0,350",
         "en": "0.350"
        },
        {
         "vi": "0,1225",
         "en": "0.1225"
        },
        {
         "vi": "9,80",
         "en": "9.80"
        }
       ],
       [
        {
         "vi": "0,800",
         "en": "0.800"
        },
        {
         "vi": "0,404; 0,405; 0,403; 0,404; 0,404",
         "en": "0.404; 0.405; 0.403; 0.404; 0.404"
        },
        {
         "vi": "0,404",
         "en": "0.404"
        },
        {
         "vi": "0,1632",
         "en": "0.1632"
        },
        {
         "vi": "9,80",
         "en": "9.80"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Với s = 0,800 ± 0,001 m:** Δt̄ = (0 + 0,001 + 0,001 + 0 + 0) / 5 = 0,0004 s; Δt = 0,0004 + 0,001 = 0,0014 s. δs = 0,001 / 0,800 ≈ 0,13%; δt = 0,0014 / 0,404 ≈ 0,35%; δg = 0,13% + 2 · 0,35% ≈ 0,82%. Δg ≈ 0,0082 · 9,80 ≈ 0,08 m/s².",
      "en": "**For s = 0.800 ± 0.001 m:** Δt̄ = (0 + 0.001 + 0.001 + 0 + 0) / 5 = 0.0004 s; Δt = 0.0004 + 0.001 = 0.0014 s. δs = 0.001 / 0.800 ≈ 0.13%; δt = 0.0014 / 0.404 ≈ 0.35%; δg = 0.13% + 2 × 0.35% ≈ 0.82%. Δg ≈ 0.0082 × 9.80 ≈ 0.08 m/s²."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Kết quả: **g = 9,80 ± 0,08 m/s²**. Trung bình 4 quãng đường: ḡ = (9,80 + 9,78 + 9,80 + 9,80) / 4 ≈ 9,80 m/s².",
       "en": "Result: **g = 9.80 ± 0.08 m/s²**. Mean of the 4 distances: ḡ = (9.80 + 9.78 + 9.80 + 9.80) / 4 ≈ 9.80 m/s²."
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is an example with illustrative data.",
     "Đây là một ví dụ với số liệu minh hoạ."
    ],
    [
     "First find the mean time. Then square it. Then use g equals two s over t squared.",
     "Trước hết tìm thời gian trung bình. Sau đó bình phương. Rồi dùng g = 2s/t²."
    ],
    [
     "Now do the same with your own data.",
     "Bây giờ làm tương tự với số liệu của nhóm em."
    ]
   ],
   "hoiGV": [
    [
     "Calculate g for s equals 0.600 metres.",
     "Tính g với s = 0,600 m.",
     "g = 2 × 0.600 / 0.350² = 1.200 / 0.1225 ≈ 9.80 m/s²."
    ],
    [
     "Is our result close to 9.8 metres per second squared?",
     "Kết quả có gần 9,8 m/s² không?",
     "Yes, it is inside 9.80 ± 0.08 (có)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator. Work with your group data.",
     "Dùng máy tính cầm tay. Tính với số liệu của nhóm."
    ]
   ],
   "tu": [
    [
     "mean",
     "/miːn/",
     "trung bình"
    ],
    [
     "square",
     "/skweə(r)/",
     "bình phương"
    ],
    [
     "absolute error",
     "/ˈæbsəluːt ˈerə(r)/",
     "sai số tuyệt đối"
    ]
   ],
   "meo": "Số liệu minh hoạ (lấy theo trang bài học bai/vl10-b11, mở rộng thành 5 lần đo như bảng của PowerPoint); mọi số đã tính lại: g(0,200) = 0,400/0,0408 ≈ 9,80; g(0,400) = 0,800/0,0818 ≈ 9,78; g(0,600) = 1,200/0,1225 ≈ 9,80; g(0,800) = 1,600/0,1632 ≈ 9,80 m/s². Sai số dụng cụ đồng hồ lấy 0,001 s, của thước 0,001 m. Học sinh làm tương tự với số liệu của nhóm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí kết quả và đánh giá",
    "en": "Period 2 · Activity 2.3. Processing and judging the results"
   },
   "tieu": {
    "vi": "Dạng đồ thị: s theo t² và v theo t",
    "en": "The shape of the graphs: s against t² and v against t"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai11/do-thi-s-t2.svg",
        "w": 520,
        "h": 420,
        "alt": "Đồ thị s theo t bình phương là đường thẳng qua gốc",
        "chu": {
         "vi": "s = (g/2)·t²: đường thẳng qua gốc, độ dốc k = g/2 → g = 2k.",
         "en": "s = (g/2)·t²: a straight line through the origin, slope k = g/2 → g = 2k."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai11/do-thi-v-t.svg",
        "w": 600,
        "h": 460,
        "alt": "Đồ thị v theo t là đường thẳng qua gốc, độ dốc bằng g",
        "chu": {
         "vi": "v = 2s/t tại cổng quang; v = g·t: độ dốc = g.",
         "en": "v = 2s/t at the photogate; v = g·t: slope = g."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đồ thị s theo t² có độ dốc 4,85 m/s². Gia tốc rơi tự do là",
       "en": "The s–t² graph has a slope of 4.85 m/s². The free-fall acceleration is"
      },
      "chon": [
       {
        "vi": "4,85 m/s²",
        "en": "4.85 m/s²"
       },
       {
        "vi": "9,70 m/s²",
        "en": "9.70 m/s²"
       },
       {
        "vi": "2,43 m/s²",
        "en": "2.43 m/s²"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "k = g/2 → g = 2 · 4,85 = 9,70 m/s².",
       "en": "k = g/2 → g = 2 × 4.85 = 9.70 m/s²."
      }
     }
    }
   ],
   "giang": [
    [
     "Plot s against t squared. The points lie on a straight line through the origin.",
     "Vẽ s theo t bình phương. Các điểm nằm trên một đường thẳng qua gốc toạ độ."
    ],
    [
     "The slope is g over two, so g is two times the slope.",
     "Độ dốc bằng g/2, nên g bằng hai lần độ dốc."
    ],
    [
     "The v–t graph is also a straight line. Its slope is g.",
     "Đồ thị v – t cũng là đường thẳng. Độ dốc của nó là g."
    ]
   ],
   "hoiGV": [
    [
     "What does a straight line through the origin tell us?",
     "Đường thẳng qua gốc cho ta biết điều gì?",
     "s is proportional to t²: free fall is uniformly accelerated motion (s tỉ lệ với t², rơi tự do là chuyển động nhanh dần đều)."
    ],
    [
     "Why is v at the photogate equal to 2s/t?",
     "Vì sao vận tốc tại cổng quang bằng 2s/t?",
     "v = g·t and g = 2s/t², so v = 2s/t."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "độ dốc"
    ],
    [
     "origin",
     "/ˈɒrɪdʒɪn/",
     "gốc toạ độ"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Dạng của đồ thị mô tả mối quan hệ s và t²” (hình bị mất khi đọc; dùng bản song ngữ của hình trang bài học). Đồ thị v – t thêm theo Phụ lục I (“vẽ được đồ thị mô tả sự thay đổi vận tốc theo thời gian t hoặc quãng đường s theo t²”), vẽ từ cùng số liệu minh hoạ: v = 2s/t̄ = 1,980; 2,797; 3,429; 3,960 m/s; độ dốc (3,960 − 1,980)/(0,404 − 0,202) ≈ 9,80 m/s². Kẻ đường thẳng đi gần các điểm, không nối gấp khúc."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Xử lí số liệu bằng bảng tính (1.3.NC1a)",
    "en": "Process the data in a spreadsheet (1.3.NC1a)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột A: s (m); cột B → F: 5 lần đo t (s).",
       "en": "Column A: s (m); columns B → F: the 5 trials of t (s)."
      },
      {
       "vi": "Ô G2 (t̄): `=AVERAGE(B2:F2)`",
       "en": "Cell G2 (t̄): `=AVERAGE(B2:F2)`"
      },
      {
       "vi": "Ô H2 (g): `=2*A2/G2^2`",
       "en": "Cell H2 (g): `=2*A2/G2^2`"
      },
      {
       "vi": "Ô I2 (Δt̄): `=AVEDEV(B2:F2)` – trung bình độ lệch của các lần đo.",
       "en": "Cell I2 (Δt̄): `=AVEDEV(B2:F2)` – the mean deviation of the trials."
      },
      {
       "vi": "Kéo công thức xuống các hàng; chèn đồ thị phân tán s theo t̄² (thêm cột t̄²: `=G2^2`), thêm đường xu hướng tuyến tính qua gốc để đọc độ dốc.",
       "en": "Copy the formulas down; add a column for t̄² (`=G2^2`) and insert a scatter chart of s against t̄²; add a linear trendline through the origin and read the slope."
      },
      {
       "vi": "Đặt tên tệp rõ ràng (ví dụ: Nhom2_RoiTuDo_10A1), lưu vào thư mục chung của lớp.",
       "en": "Give the file a clear name (for example, Group2_FreeFall_10A1) and save it in the class folder."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "A spreadsheet can do the calculations for you.",
     "Bảng tính có thể tính toán thay em."
    ],
    [
     "Type your data carefully. One wrong number gives a wrong g.",
     "Nhập số liệu cẩn thận. Một số sai sẽ cho g sai."
    ],
    [
     "Then check one row with your calculator.",
     "Sau đó kiểm tra lại một hàng bằng máy tính cầm tay."
    ]
   ],
   "hoiGV": [
    [
     "The spreadsheet gives g equals 98 metres per second squared. What went wrong?",
     "Bảng tính cho g = 98 m/s². Sai ở đâu?",
     "A typing mistake, e.g. t in the wrong unit or a missing zero (nhập sai số liệu, sai đơn vị)."
    ]
   ],
   "lenh": [
    [
     "Open a new spreadsheet and type the column headings.",
     "Mở bảng tính mới và gõ tiêu đề các cột."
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
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "đồ thị phân tán"
    ],
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ]
   ],
   "meo": "Hoạt động năng lực số 1.3.NC1a (Phụ lục I/III): tổ chức, lưu trữ, truy xuất số liệu để tính g. Dùng Excel hoặc Google Trang tính (hàm AVERAGE, AVEDEV dùng được trong cả hai). Không có máy tính: làm bảng trên giấy và tính bằng máy tính cầm tay; giao phần bảng tính về nhà. Lưu ý với đường xu hướng qua gốc s = k·t², hệ số k = g/2."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Xử lí sự cố kĩ thuật (5.1.NC1a)",
    "en": "Troubleshooting (5.1.NC1a)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Hiện tượng",
        "en": "Problem"
       },
       {
        "vi": "Nguyên nhân có thể",
        "en": "Possible cause"
       },
       {
        "vi": "Cách khắc phục",
        "en": "Fix"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đồng hồ không đếm",
         "en": "The timer does not count"
        },
        {
         "vi": "Sai MODE; cắm nhầm ổ A, B; chưa bật nguồn",
         "en": "Wrong MODE; sockets A and B swapped; power is off"
        },
        {
         "vi": "Kiểm tra MODE A ↔ B, dây cắm, công tắc nguồn",
         "en": "Check MODE A ↔ B, the plugs and the power switch"
        }
       ],
       [
        {
         "vi": "Đồng hồ không dừng",
         "en": "The timer does not stop"
        },
        {
         "vi": "Vật rơi lệch, không chắn tia; cổng quang lỏng dây",
         "en": "The object misses the beam; the photogate cable is loose"
        },
        {
         "vi": "Chỉnh dây dọi cho máng thẳng đứng; cắm chặt cổng quang vào ổ B",
         "en": "Use the plumb line to make the frame vertical; plug the photogate firmly into socket B"
        }
       ],
       [
        {
         "vi": "Nam châm không nhả vật",
         "en": "The magnet does not release the object"
        },
        {
         "vi": "Công tắc kép hỏng; nam châm còn từ dư",
         "en": "The double switch is faulty; there is residual magnetism"
        },
        {
         "vi": "Kiểm tra công tắc, dây ổ A; đặt trụ thép chạm nhẹ, không ép mạnh vào nam châm",
         "en": "Check the switch and the cable to socket A; touch the cylinder gently to the magnet, do not press hard"
        }
       ],
       [
        {
         "vi": "Một số đo khác hẳn",
         "en": "One reading is very different"
        },
        {
         "vi": "Quên RESET; vật bị lắc khi thả",
         "en": "RESET was forgotten; the object swung"
        },
        {
         "vi": "Đo lại lần đó, ghi chú vào báo cáo",
         "en": "Repeat that trial and write a note in the report"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Something does not work? Don't panic. Look at the table.",
     "Có gì đó không hoạt động? Đừng hoảng. Xem bảng này."
    ],
    [
     "Check the simple things first: the power, the mode and the plugs.",
     "Kiểm tra những thứ đơn giản trước: nguồn điện, chế độ đo và dây cắm."
    ]
   ],
   "hoiGV": [
    [
     "Your timer counts but never stops. What do you check first?",
     "Đồng hồ đếm nhưng không dừng. Em kiểm tra gì trước?",
     "The photogate in socket B and whether the object passes through the beam (cổng quang ở ổ B, vật có đi qua tia không)."
    ]
   ],
   "tu": [
    [
     "troubleshoot",
     "/ˈtrʌblʃuːt/",
     "xử lí sự cố"
    ],
    [
     "residual magnetism",
     "/rɪˈzɪdjuəl ˈmæɡnətɪzəm/",
     "từ dư"
    ],
    [
     "loose",
     "/luːs/",
     "lỏng"
    ]
   ],
   "meo": "Năng lực số 5.1.NC1a (Phụ lục I/III): “đánh giá các vấn đề kĩ thuật khi vận hành bộ thí nghiệm rơi tự do (lỗi kết nối cổng quang điện, nam châm điện không nhả vật) và tìm cách khắc phục”. Dùng trong lúc các nhóm đo (slide 11): nhóm gặp sự cố tự tra bảng trước khi hỏi giáo viên."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Xử lí kết quả và đánh giá",
    "en": "Period 2 · Activity 2.3. Processing and judging the results"
   },
   "tieu": {
    "vi": "Hệ thống đo tự động – giống AI xử lí dữ liệu cảm biến",
    "en": "An automatic measuring system – like AI with sensor data"
   },
   "khoi": [
    {
     "hinh": "vl10-bai11/he-thong-do-tu-dong.svg",
     "w": 820,
     "h": 330,
     "alt": "Sơ đồ hệ thống đo tự động: đầu vào cổng quang, xử lí bằng đồng hồ, dữ liệu, kết quả g",
     "chu": {
      "vi": "Đầu vào (tia hồng ngoại bị chắn) → xử lí (đồng hồ đếm thời gian) → dữ liệu (bảng s, t) → kết quả (g ± Δg) và đánh giá.",
      "en": "Input (the infrared beam is blocked) → processing (the timer counts time) → data (a table of s and t) → output (g ± Δg) and evaluation."
     }
    },
    {
     "ds": [
      {
       "vi": "**NLc**: quy trình phát triển AI cơ bản cũng gồm: thu thập dữ liệu → xử lí → đánh giá kết quả (so với giá trị đã biết).",
       "en": "**NLc**: basic AI development has the same steps: collect data → process it → evaluate the result (compare it with a known value)."
      },
      {
       "vi": "**NLd**: dữ liệu đầu vào sai (vật không chắn đúng tia, quên RESET) → kết quả đầu ra sai. “Dữ liệu vào sai thì kết quả ra sai.”",
       "en": "**NLd**: wrong input data (the object misses the beam, RESET is forgotten) → wrong output. “Garbage in, garbage out.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Our experiment works like a small automatic system.",
     "Thí nghiệm của chúng ta hoạt động như một hệ thống tự động nhỏ."
    ],
    [
     "An AI system also needs good data from sensors. Bad data gives a bad result.",
     "Hệ thống AI cũng cần dữ liệu tốt từ cảm biến. Dữ liệu xấu cho kết quả xấu."
    ],
    [
     "We always evaluate the result. Is g close to 9.8?",
     "Ta luôn đánh giá kết quả. g có gần 9,8 không?"
    ]
   ],
   "hoiGV": [
    [
     "What is the input of our system? What is the output?",
     "Đầu vào của hệ thống là gì? Đầu ra là gì?",
     "Input: the beam is blocked; output: the time t, then g (đầu vào: tia bị chắn; đầu ra: t rồi g)."
    ],
    [
     "Name one machine that uses sensor data and AI.",
     "Kể một máy dùng dữ liệu cảm biến và AI.",
     "A self-driving car, a robot vacuum cleaner… (xe tự lái, robot hút bụi…)."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "evaluate",
     "/ɪˈvæljueɪt/",
     "đánh giá"
    ]
   ],
   "meo": "Mục tiêu tích hợp AI và khung 3439 (Phụ lục I/III): NLc – quy trình thu thập dữ liệu từ cổng quang → xử lí qua đồng hồ hiện số → đánh giá kết quả g; NLd – cấu trúc hệ thống đo tự động, mối liên hệ dữ liệu đầu vào (ngắt tín hiệu hồng ngoại) và kết quả đầu ra (thời gian, gia tốc). Hình tự vẽ (sơ đồ minh hoạ)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Kết quả có đáng tin không? Cải tiến thế nào?",
    "en": "Is the result reliable? How can we improve it?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Nguyên nhân sai số",
        "en": "Source of error"
       },
       {
        "vi": "Đề xuất cải tiến",
        "en": "Improvement"
       }
      ],
      "hang": [
       [
        {
         "vi": "Máng không thẳng đứng, vật rơi lệch",
         "en": "The frame is not vertical; the object falls off-centre"
        },
        {
         "vi": "Chỉnh vít ở đế theo dây dọi trước mỗi lượt đo",
         "en": "Adjust the base screws with the plumb line before each set of trials"
        }
       ],
       [
        {
         "vi": "Đọc s chưa chính xác",
         "en": "s is not read accurately"
        },
        {
         "vi": "Đặt mắt ngang vạch đọc; đo từ đáy trụ thép đến tia sáng",
         "en": "Keep your eye level with the mark; measure from the bottom of the cylinder to the beam"
        }
       ],
       [
        {
         "vi": "Nam châm nhả vật chậm (từ dư), vật bị lắc",
         "en": "The magnet releases late (residual magnetism); the object swings"
        },
        {
         "vi": "Không ép mạnh trụ thép vào nam châm; giữ yên bàn",
         "en": "Do not press the cylinder hard on the magnet; keep the table still"
        }
       ],
       [
        {
         "vi": "Lực cản của không khí",
         "en": "Air resistance"
        },
        {
         "vi": "Dùng vật nhỏ, nặng, thuôn",
         "en": "Use a small, heavy, streamlined object"
        }
       ],
       [
        {
         "vi": "Sai số ngẫu nhiên",
         "en": "Random errors"
        },
        {
         "vi": "Đo nhiều lần, nhiều giá trị s; dùng đồ thị để tính g",
         "en": "Repeat more, use more values of s; find g from a graph"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nhóm A được g = 9,79 ± 0,10 m/s², nhóm B được g = 8,6 ± 0,1 m/s². Nhận xét nào đúng?",
       "en": "Group A gets g = 9.79 ± 0.10 m/s², group B gets g = 8.6 ± 0.1 m/s². Which comment is correct?"
      },
      "chon": [
       {
        "vi": "Kết quả nhóm A tin cậy; nhóm B có thể có sai số hệ thống, cần kiểm tra lại",
        "en": "Group A is reliable; group B may have a systematic error and should check again"
       },
       {
        "vi": "Cả hai nhóm đều đúng vì có ghi sai số",
        "en": "Both are correct because they show errors"
       },
       {
        "vi": "Nhóm B đúng hơn vì sai số nhỏ hơn",
        "en": "Group B is better because its error is smaller"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "9,8 nằm trong khoảng 9,69 – 9,89 của nhóm A; khoảng 8,5 – 8,7 của nhóm B cách xa 9,8 → có lỗi lặp lại (ví dụ đo sai s).",
       "en": "9.8 is inside group A's range 9.69 – 9.89; group B's range 8.5 – 8.7 is far from 9.8 → a repeated mistake (for example, s was measured wrongly)."
      }
     }
    }
   ],
   "giang": [
    [
     "Compare your result with 9.8 metres per second squared.",
     "So sánh kết quả của nhóm với 9,8 m/s²."
    ],
    [
     "If 9.8 is inside your range, your result is reliable.",
     "Nếu 9,8 nằm trong khoảng kết quả của nhóm, kết quả đáng tin cậy."
    ],
    [
     "If not, look for a systematic error and suggest how to improve the experiment.",
     "Nếu không, tìm sai số hệ thống và đề xuất cách cải tiến thí nghiệm."
    ]
   ],
   "hoiGV": [
    [
     "What is the biggest source of error in your group?",
     "Nguồn sai số lớn nhất của nhóm em là gì?",
     "Free answer, e.g. the frame was not vertical (tự do, ví dụ máng chưa thẳng đứng)."
    ]
   ],
   "lenh": [
    [
     "Each group, give one idea to improve the experiment.",
     "Mỗi nhóm nêu một ý cải tiến thí nghiệm."
    ]
   ],
   "tu": [
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "improve",
     "/ɪmˈpruːv/",
     "cải tiến"
    ],
    [
     "air resistance",
     "/eə(r) rɪˈzɪstəns/",
     "lực cản không khí"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp. — Theo Phụ lục I: “đánh giá được độ tin cậy của kết quả và đề xuất các biện pháp cải tiến phương án thí nghiệm”. Nguyên nhân sai số lấy theo trang bài học. Câu hỏi nhóm A, B: số liệu giả định để luyện cách đánh giá."
  },
  {
   "them": true,
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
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
         "vi": "Vật rơi tự do không vận tốc đầu được 0,45 m trong 0,30 s. Tính g.",
         "en": "An object falls from rest 0.45 m in 0.30 s. Find g."
        },
        "chon": [
         "10 m/s²",
         "5 m/s²",
         "3 m/s²",
         "1,5 m/s² / 1.5 m/s²"
        ],
        "dung": 0,
        "dap": {
         "vi": "g = 2 · 0,45 / 0,30² = 0,90 / 0,09 = 10 m/s².",
         "en": "g = 2 × 0.45 / 0.30² = 0.90 / 0.09 = 10 m/s²."
        }
       },
       {
        "cau": {
         "vi": "s = 0,500 m, thời gian rơi trung bình t̄ = 0,319 s. Tính g.",
         "en": "s = 0.500 m and the mean falling time is t̄ = 0.319 s. Find g."
        },
        "dap": {
         "vi": "g = 1,000 / 0,319² = 1,000 / 0,1018 ≈ 9,83 m/s².",
         "en": "g = 1.000 / 0.319² = 1.000 / 0.1018 ≈ 9.83 m/s²."
        }
       },
       {
        "cau": {
         "vi": "Đồng hồ hiện số cần đặt ở MODE nào để đo thời gian rơi?",
         "en": "Which MODE of the digital timer do we use to measure the falling time?"
        },
        "chon": [
         "A",
         "B",
         "A ↔ B",
         "T"
        ],
        "dung": 2,
        "dap": {
         "vi": "MODE A ↔ B: đếm từ tín hiệu ở ổ A đến tín hiệu ở ổ B.",
         "en": "MODE A ↔ B: from the signal at socket A to the signal at socket B."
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
         "vi": "Đồ thị s theo t² có dạng gì? Độ dốc bằng bao nhiêu?",
         "en": "What is the shape of the s–t² graph? What is its slope?"
        },
        "dap": {
         "vi": "Đường thẳng qua gốc toạ độ; độ dốc = g/2.",
         "en": "A straight line through the origin; slope = g/2."
        }
       },
       {
        "cau": {
         "vi": "Mỗi lần đo, bạn đặt vạch 0 của thước cao hơn trụ thép 1 cm. Đây là sai số gì?",
         "en": "In every trial, a student puts the zero of the ruler 1 cm above the cylinder. What kind of error is it?"
        },
        "chon": [
         "sai số hệ thống / systematic error",
         "sai số ngẫu nhiên / random error"
        ],
        "dung": 0,
        "dap": {
         "vi": "Sai số hệ thống: lần nào cũng lệch một lượng như nhau, cùng chiều.",
         "en": "Systematic error: it is the same size and in the same direction every time."
        }
       },
       {
        "cau": {
         "vi": "Nam châm điện không nhả trụ thép. Em kiểm tra những gì?",
         "en": "The electromagnet does not release the cylinder. What do you check?"
        },
        "dap": {
         "vi": "Công tắc kép, dây nối ổ A; không ép trụ thép quá mạnh vào nam châm (từ dư).",
         "en": "The double switch and the cable to socket A; do not press the cylinder too hard on the magnet (residual magnetism)."
        }
       },
       {
        "cau": {
         "vi": "Kể đầu vào và đầu ra của hệ thống đo tự động trong bài.",
         "en": "Name the input and the output of the automatic measuring system in this lesson."
        },
        "dap": {
         "vi": "Đầu vào: tia hồng ngoại của cổng quang bị chắn; đầu ra: thời gian t, từ đó tính g.",
         "en": "Input: the infrared beam of the photogate is blocked; output: the time t, and then g."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play the mystery boxes. Each team chooses a box.",
     "Chơi trò hộp quà bí mật. Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "Use your calculator. You have thirty seconds.",
     "Dùng máy tính cầm tay. Các em có ba mươi giây."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Phần thêm (PowerPoint không có phần luyện tập), dùng khi còn giờ hoặc ở tiết sau. Các đáp số đã tính lại: 0,90/0,09 = 10; 0,319² = 0,10176 → 1,000/0,10176 ≈ 9,83 m/s². Câu hỏi tham khảo đề luyện tập Bài 11 của thầy (de/vl10-bai11-*.txt)."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
   },
   "tieu": {
    "vi": "Ghép thuật ngữ Anh – Việt",
    "en": "Match the words"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "free-fall acceleration",
        "gia tốc rơi tự do"
       ],
       [
        "photogate",
        "cổng quang điện"
       ],
       [
        "digital timer",
        "đồng hồ đo thời gian hiện số"
       ],
       [
        "electromagnet",
        "nam châm điện"
       ],
       [
        "plumb line",
        "dây dọi"
       ],
       [
        "systematic error",
        "sai số hệ thống"
       ],
       [
        "random error",
        "sai số ngẫu nhiên"
       ],
       [
        "significant figures",
        "chữ số có nghĩa"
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
     "What does a photogate do?",
     "Cổng quang điện làm gì?",
     "It sends a signal when an object blocks its beam (gửi tín hiệu khi vật chắn tia sáng)."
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
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Phần thêm. Mỗi đội cử 1 bạn lên ghép; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Đây là phần kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 7 cặp lấy từ bảng từ vựng (slide 4); hết giờ thì dùng câu từ khoá của phiếu ra lớp."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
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
        "vi": "Gia tốc rơi tự do được tính bằng g = 2s / t².",
        "en": "The free-fall acceleration is g = 2s / t².",
        "dung": true,
        "giai": {
         "vi": "Đúng, từ s = ½gt².",
         "en": "True, from s = ½gt²."
        }
       },
       {
        "vi": "Có thể dùng quả bóng bàn thay cho trụ thép.",
        "en": "We can use a table-tennis ball instead of the steel cylinder.",
        "dung": false,
        "giai": {
         "vi": "Sai. Bóng bàn nhẹ, lực cản không khí lớn, không còn là rơi tự do.",
         "en": "False. The ball is light; air resistance is large, so it is not free fall."
        }
       },
       {
        "vi": "Không cần nhấn RESET trước mỗi lần đo.",
        "en": "We do not need to press RESET before each trial.",
        "dung": false,
        "giai": {
         "vi": "Sai. Không RESET thì số đo mới bị cộng dồn hoặc sai.",
         "en": "False. Without RESET the new reading is wrong."
        }
       },
       {
        "vi": "Đo nhiều lần rồi lấy trung bình giúp giảm sai số ngẫu nhiên.",
        "en": "Repeating and taking the mean reduces random errors.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Sai số tỉ đối của g là δg = δs + δt.",
        "en": "The relative error of g is δg = δs + δt.",
        "dung": false,
        "giai": {
         "vi": "Sai. δg = δs + 2δt vì t có mũ 2.",
         "en": "False. δg = δs + 2δt because t is squared."
        }
       },
       {
        "vi": "Đồ thị v theo t của vật rơi tự do là đường thẳng có độ dốc bằng g.",
        "en": "The v–t graph of free fall is a straight line with a slope of g.",
        "dung": true,
        "giai": {
         "vi": "Đúng, v = g·t.",
         "en": "True, v = g·t."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen to the statement. Is it true or false?",
     "Nghe câu phát biểu. Đúng hay sai?"
    ],
    [
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Can you correct it?",
     "Vì sao sai? Em sửa lại được không?",
     "Students say the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
    ]
   ],
   "tu": [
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng và báo cáo thực hành",
    "en": "Period 2 · Activity 4. Application and practical report"
   },
   "tieu": {
    "vi": "Em đã học – Báo cáo thực hành – Nhiệm vụ về nhà",
    "en": "What we learnt – Lab report – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**g = 2s / t²**; đo s bằng thước, t bằng đồng hồ hiện số (MODE A ↔ B) và cổng quang điện.",
       "en": "**g = 2s / t²**; measure s with a ruler and t with a digital timer (MODE A ↔ B) and a photogate."
      },
      {
       "vi": "**δg = δs + 2δt**; Δg = δg · ḡ; ghi g = ḡ ± Δg.",
       "en": "**δg = δs + 2δt**; Δg = δg · ḡ; write g = ḡ ± Δg."
      },
      {
       "vi": "Đồ thị s – t²: đường thẳng qua gốc, độ dốc g/2; đồ thị v – t: độ dốc g.",
       "en": "s–t² graph: a straight line through the origin, slope g/2; v–t graph: slope g."
      }
     ]
    },
    {
     "p": {
      "vi": "**Mẫu báo cáo thực hành** (nộp theo nhóm):",
      "en": "**Lab report** (one per group):"
     }
    },
    {
     "ds": [
      {
       "vi": "Mục đích; cơ sở lí thuyết (công thức g = 2s/t²).",
       "en": "Aim; theory (the formula g = 2s/t²)."
      },
      {
       "vi": "Dụng cụ; các bước tiến hành.",
       "en": "Equipment; procedure."
      },
      {
       "vi": "Bảng số liệu (5 lần đo cho mỗi s); tính t̄, g, Δg; ghi g = ḡ ± Δg.",
       "en": "Data table (5 trials for each s); find t̄, g and Δg; write g = ḡ ± Δg."
      },
      {
       "vi": "Đồ thị s theo t² (hoặc v theo t) vẽ tay hoặc bằng bảng tính; g từ độ dốc.",
       "en": "An s–t² (or v–t) graph by hand or in a spreadsheet; g from the slope."
      },
      {
       "vi": "Nhận xét độ tin cậy, nguyên nhân sai số, đề xuất cải tiến; sự cố kĩ thuật đã gặp và cách xử lí.",
       "en": "Comments on reliability, sources of error and improvements; technical problems and how you fixed them."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Về nhà:** hoàn thành báo cáo và tệp bảng tính, chia sẻ vào thư mục lớp; đọc trước Bài 12. Chuyển động ném.",
      "en": "**Homework:** finish the report and the spreadsheet file and share them in the class folder; read Lesson 12. Projectile motion."
     }
    }
   ],
   "giang": [
    [
     "Today you measured g by yourselves. Well done!",
     "Hôm nay các em đã tự đo được g. Rất tốt!"
    ],
    [
     "Finish your lab report at home. Be honest with your data.",
     "Về nhà hoàn thành báo cáo thực hành. Trung thực với số liệu."
    ],
    [
     "Please switch off the timers and put the equipment back. Thank you, class!",
     "Các em tắt đồng hồ và cất dụng cụ. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What did your group get for g?",
     "Nhóm em đo được g bằng bao nhiêu?",
     "About 9.7 – 9.9 m/s² (khoảng 9,7 – 9,9 m/s²)."
    ]
   ],
   "lenh": [
    [
     "Tidy up your table, please.",
     "Các em dọn dẹp bàn."
    ],
    [
     "Hand in your data table before you leave.",
     "Nộp bảng số liệu trước khi về."
    ]
   ],
   "tu": [
    [
     "lab report",
     "/læb rɪˈpɔːt/",
     "báo cáo thực hành"
    ],
    [
     "tidy up",
     "/ˈtaɪdi ʌp/",
     "dọn dẹp"
    ]
   ],
   "meo": "Mẫu báo cáo theo hướng dẫn bài thực hành; các nhóm nộp bảng số liệu gốc ngay cuối tiết (trung thực), báo cáo hoàn chỉnh và tệp bảng tính nộp sau (năng lực số 1.3.NC1a – lưu trữ, chia sẻ dữ liệu). Kiểm tra lại dụng cụ trước khi học sinh rời phòng."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 12. Chuyển động ném.",
      "en": "See you in Lesson 12. Projectile motion."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your attention. Goodbye, class!",
     "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"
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
