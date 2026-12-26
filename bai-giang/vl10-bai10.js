/* Bài giảng song ngữ – Vật lí 10 – Bài 10. Sự rơi tự do
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 10 Su roi tu do.pptx" (Google Drive) – CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT:
     công cụ đọc trả về nội dung rỗng (đã thử 2 lần) và tệp lớn hơn 10 MB nên không tải về được. Bài giảng soạn theo
     SGK Vật lí 10 và Phụ lục I/III; mọi đáp số đã tính lại. Thầy/cô đối chiếu với PowerPoint của mình
     (khởi động, ví dụ, bài tập) và bổ sung nếu cần.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 1 tiết, tuần 9;
     năng lực số 4.1.NC1a, 1.3.NC1a, 5.3.NC1a; mục tiêu tích hợp AI (mô hình lí thuyết và thực tế có lực cản);
     khung 3439 NLc, NLb.
   - Trang bài học bai/vl10-b10-roi-tu-do.json (tên tiếng Anh của bài, thuật ngữ, ví dụ ảnh hoạt nghiệm).
   Hình (thư mục vl10-bai10/): ong-newton.svg, hoat-nghiem.svg (bản song ngữ chép từ ../bai/hinh/vl10-b10-*.svg),
   bo-do-g.svg (sơ đồ bộ đo g), roi-co-can.svg (đồ thị mô hình) – sơ đồ minh hoạ.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Toàn bộ tiến trình (chưa đối chiếu PowerPoint). Khởi động dùng ô chữ GRAVITY ôn Bài 8–9 do người soạn đặt.
   - Bảng số liệu slide 12 lấy theo Bảng 10.1 SGK (t = 0,1 … 0,5 s; s = 0,049 … 1,227 m – đối chiếu lời giải SGK trên loigiaihay.com);
     mô hình lực cản (slide 13, hệ số cản k = 0,1 m⁻¹) là MÔ HÌNH MINH HOẠ.
   - Giá trị g ở xích đạo ≈ 9,78 m/s², ở hai cực ≈ 9,83 m/s² là giá trị phổ biến; nếu SGK in bảng khác, dùng số liệu SGK.
   Rà soát 13/12/2026: rà lại vật lí, tiếng Anh, IPA, đáp số (đúng); mục tiêu bổ sung 2 ý năng lực còn thiếu so với Phụ lục I;
     slide 12 thay số liệu minh hoạ bằng Bảng 10.1 SGK (g ≈ 9,82 ± 0,01 m/s², kèm cột Δs từng 0,1 s); về nhà thêm bài tập SGK
     (rơi 3,1 s, g = 9,8 m/s²: 47,1 m; 30,4 m/s; 14,0 m trong 0,5 s cuối); hình ống Newton, ảnh hoạt nghiệm làm bản song ngữ
     (dùng kí hiệu s như bài); thêm slide 8 thí nghiệm (video BBC buồng chân không E43-CfukEgs + mô phỏng PhET Projectile
     Motion, màn hình Drag); thêm khbd (1 tiết, 7 hoạt động); khởi động 4′ → 3′ để tổng phút phần chính = 45′.
     Thầy xem lại: mốc thời gian đoạn thả bóng trong video BBC (chưa đặt bd/kt); bộ đo g ở slide 12 là sơ đồ minh hoạ,
     số liệu là của SGK (không nói rõ đo bằng bộ nào).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (5'), HĐ2.1. (13'), HĐ2.2. (11'), HĐ3. (10'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai10",
 "tomTat": "../#/bai/bai-10-su-roi-tu-do",
 "tieuDe": {
  "vi": "Bài 10. Sự rơi tự do",
  "en": "Lesson 10. Free fall"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 9 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng video và mô phỏng (slide 8).",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the video and the simulation (slide 8)."
    },
    {
     "vi": "Dụng cụ thí nghiệm sự rơi trong không khí: giấy A4, đồng xu hoặc hòn sỏi, viên bi nhỏ, tấm bìa phẳng; dây dọi.",
     "en": "Equipment for falling in air: A4 paper, coins or small stones, a small marble, a flat piece of card; a plumb line."
    },
    {
     "vi": "Ống Newton và bơm chân không (nếu trường có); bộ thí nghiệm đo g (nam châm điện, cổng quang, đồng hồ hiện số, hộp công tắc) để giới thiệu.",
     "en": "Newton's tube and a vacuum pump (if available); the g-measuring set (electromagnet, light gate, digital timer, switch box) to show the class."
    },
    {
     "vi": "Phiếu học tập: Bảng 10.1 (t, s, Δs, g) để học sinh điền; thẻ Đúng/Sai; bộ thẻ từ vựng Anh – Việt.",
     "en": "Worksheet: Table 10.1 (t, s, Δs, g) for students to complete; True/False cards; English–Vietnamese word cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Mỗi cặp: hai tờ giấy giống nhau và một đồng xu (hoặc hòn sỏi); mỗi nhóm một điện thoại có bảng tính (Excel/Google Trang tính) nếu được phép.",
     "en": "Each pair: two identical sheets of paper and a coin (or a small stone); one phone with a spreadsheet app per group, if allowed."
    },
    {
     "vi": "Ôn Bài 9 (chuyển động thẳng biến đổi đều: v = v₀ + at; d = v₀t + ½at²; v² − v₀² = 2ad).",
     "en": "Review Lesson 9 (uniformly accelerated motion: v = v₀ + at; d = v₀t + ½at²; v² − v₀² = 2ad)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “Master of Motion – The Physics of Road Safety” (Project 1, có phần đo thời gian phản xạ bằng thước rơi). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Master of Motion – The Physics of Road Safety” (Project 1, which includes measuring reaction time with a falling ruler). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 6, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "free fall",
     "am": "/ˌfriː ˈfɔːl/",
     "nghia": "sự rơi tự do",
     "cau": "An object is in free fall when gravity is the only force acting on it."
    },
    {
     "tu": "air resistance (drag)",
     "am": "/eə rɪˈzɪstəns/ · /dræɡ/",
     "nghia": "lực cản không khí",
     "cau": "In a vacuum, there is no air resistance to slow down a falling object."
    },
    {
     "tu": "vacuum tube",
     "am": "/ˈvækjuːm tjuːb/",
     "nghia": "ống chân không",
     "cau": "A feather and a coin reach the bottom of a vacuum tube at the same time because there is no air resistance."
    },
    {
     "tu": "acceleration of free fall",
     "am": "/əkˌseləˈreɪʃn əv ˌfriː ˈfɔːl/",
     "nghia": "gia tốc rơi tự do",
     "cau": "Near the Earth's surface, the acceleration of free fall has a value of about 9.8 m/s²."
    },
    {
     "tu": "vertically downward",
     "am": "/ˈvɜːtɪkli ˈdaʊnwəd/",
     "nghia": "theo phương thẳng đứng, chiều từ trên xuống",
     "cau": "The ball falls vertically downward after it is released."
    },
    {
     "tu": "plumb line",
     "am": "/ˈplʌm laɪn/",
     "nghia": "dây dọi",
     "cau": "Use a plumb line to check that the guide track is vertical."
    },
    {
     "tu": "stroboscopic photograph",
     "am": "/ˌstrəʊbəˈskɒpɪk ˈfəʊtəɡrɑːf/",
     "nghia": "ảnh chụp hoạt nghiệm",
     "cau": "A stroboscopic photograph records the successive positions of a falling object at equal time intervals."
    },
    {
     "tu": "latitude and altitude",
     "am": "/ˈlætɪtjuːd/ · /ˈæltɪtjuːd/",
     "nghia": "vĩ độ và độ cao",
     "cau": "The value of g varies slightly with latitude and altitude on the Earth's surface."
    },
    {
     "tu": "release / drop",
     "am": "/rɪˈliːs/ · /drɒp/",
     "nghia": "thả (vật) rơi",
     "cau": "Release the ball from a fixed height and measure the time it takes to reach the ground."
    },
    {
     "tu": "negligible",
     "am": "/ˈneɡlɪdʒəbl/",
     "nghia": "không đáng kể",
     "cau": "When air resistance is negligible compared with gravity, the motion can be treated as free fall."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "Free fall is the motion of an object falling under gravity alone.",
       "An object is in free fall when gravity is the only force acting on it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích kết quả thí nghiệm",
       "en": "Explaining an experiment"
      },
      "mau": [
       "The sheet of paper falls more slowly because air resistance is not negligible.",
       "In a vacuum tube, the feather and the coin land together because there is no air resistance."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The time of fall is the square root of two s over g, which is … seconds.",
       "The stone hits the ground at … metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo số liệu đo",
       "en": "Reporting a measured value"
      },
      "mau": [
       "Our value of g is nine point eight two plus or minus nought point nought one metres per second squared."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo ba thí nghiệm thả vật, mô tả ống Newton, đọc ba công thức rơi tự do, báo cáo giá trị g kèm sai số và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report the three dropping experiments, describe Newton's tube, read the three free-fall equations aloud, report their value of g with its error and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Sự rơi trong không khí và lực cản; định nghĩa rơi tự do; đặc điểm (thẳng đứng, từ trên xuống, nhanh dần đều); v = gt, s = ½gt², v² = 2gs; g ≈ 9,8 m/s², thay đổi theo vĩ độ và độ cao.",
     "en": "Falling in air and air resistance; the definition of free fall; its features (vertically downward, uniformly accelerated); v = gt, s = ½gt², v² = 2gs; g ≈ 9.8 m/s², varying with latitude and altitude."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, giải thích thí nghiệm, nêu kết quả có đơn vị và báo cáo số đo kèm sai số.",
     "en": "Use the key words and the sentence frames in b) to define, explain experiments, give results with units and report a measurement with its error."
    },
    "cognition": {
     "vi": "Dự đoán – quan sát – giải thích (thả vật, ống Newton); suy ra công thức từ Bài 9; xử lí số liệu Bảng 10.1, so sánh mô hình rơi tự do với thực tế có lực cản.",
     "en": "Predict – observe – explain (dropping objects, Newton's tube); derive the equations from Lesson 9; process the data in Table 10.1 and compare the free-fall model with reality."
    },
    "culture": {
     "vi": "Thí nghiệm của Galilei và Newton; búa và lông chim trên Mặt Trăng (Apollo 15, 1971); an toàn lao động trên cao – không thả, ném đồ vật từ trên cao.",
     "en": "Galileo's and Newton's experiments; the hammer and the feather on the Moon (Apollo 15, 1971); safety at height – never drop or throw things from a height."
    }
   },
   "phieu": {
    "tomTat": [
     "Free fall is the motion of an object falling under the effect of gravity alone (air resistance is ignored). It is a straight-line motion with constant acceleration, directed vertically downward.",
     "At a given location on Earth, all objects in free fall have the same acceleration g (near the Earth's surface, g ≈ 9.8 m/s²), regardless of their mass.",
     "Equations of free fall (from rest): v = gt; s = ½gt²; v² = 2gs."
    ],
    "viDu": {
     "de": "A stone is dropped from a cliff and takes 3.1 s to reach the ground. Ignoring air resistance and taking g = 9.8 m/s²: (a) calculate the height of the cliff; (b) calculate the speed of the stone the moment it hits the ground.",
     "buoc": [
      "Step 1 – Identify the known values: v₀ = 0 (dropped from rest), t = 3.1 s, g = 9.8 m/s².",
      "Step 2 – Write the formulas: (a) s = ½gt²; (b) v = gt.",
      "Step 3 – Substitute and conclude: (a) s = ½ × 9.8 × 3.1² ≈ 47.1 m, so the cliff is about 47 m high. (b) v = 9.8 × 3.1 ≈ 30.4 m/s, so the stone hits the ground at about 30 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of these falls can best be treated as free fall in air?",
      "chon": [
       "A small steel ball dropped from a desk",
       "A feather dropped from a desk",
       "A skydiver with an open parachute",
       "A flat sheet of paper dropped from a desk"
      ],
      "dung": 0,
      "dap": "A. For a small, heavy ball falling a short distance, air resistance is negligible compared with gravity."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "plumb line",
        "dây dọi"
       ],
       [
        "stroboscopic photograph",
        "ảnh chụp hoạt nghiệm"
       ],
       [
        "negligible",
        "không đáng kể"
       ],
       [
        "vertically downward",
        "theo phương thẳng đứng, chiều từ trên xuống"
       ]
      ],
      "dap": "1 – dây dọi; 2 – ảnh chụp hoạt nghiệm; 3 – không đáng kể; 4 – theo phương thẳng đứng, chiều từ trên xuống."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In a ______ tube, a feather and a coin reach the bottom at the same time because there is no air ______.",
      "dap": "vacuum; resistance."
     },
     {
      "loai": "dungSai",
      "de": "A tennis ball and a bowling ball are dropped from the same height at the same instant. Assume that air resistance is negligible.",
      "y": [
       {
        "en": "The bowling ball will hit the ground first because it is heavier.",
        "dung": false
       },
       {
        "en": "Both balls have the same acceleration during the fall.",
        "dung": true
       },
       {
        "en": "Both balls hit the ground at the same time.",
        "dung": true
       },
       {
        "en": "If the experiment were repeated in air with significant air resistance, the bowling ball would probably hit the ground first.",
        "dung": true
       }
      ],
      "dap": "a False: in free fall the acceleration does not depend on mass. b True: both fall with acceleration g. c True: same height, same acceleration, both start from rest. d True: air resistance affects the light tennis ball much more than the heavy bowling ball."
     },
     {
      "loai": "tinh",
      "de": "Stroboscopic data for a ball falling from rest: s = 0.049 m at t = 0.1 s; s = 0.197 m at t = 0.2 s; s = 0.441 m at t = 0.3 s. (a) Use the data to show that the motion is uniformly accelerated. (b) Calculate the acceleration of the ball.",
      "dap": "(a) Distances in successive 0.1 s intervals: 0.049 m, 0.148 m, 0.244 m; they increase by almost the same amount (0.099 m and 0.096 m), so the motion is uniformly accelerated. (Or: s/t² ≈ 4.9 m/s² in every row.) (b) g = 2s/t²: 2 × 0.049/0.01 = 9.80 m/s²; 2 × 0.197/0.04 ≈ 9.85 m/s²; 2 × 0.441/0.09 = 9.80 m/s²; mean ≈ 9.82 m/s²."
     },
     {
      "loai": "tinh",
      "de": "A construction company is reviewing safety procedures for work on a platform 20 m above the ground. Assuming free fall (ignore air resistance, g = 9.8 m/s²), estimate (a) how long a dropped tool takes to reach the ground and (b) its speed on impact. (c) Explain why this supports safety measures such as tool lanyards or exclusion zones.",
      "dap": "(a) t = √(2s/g) = √(2 × 20/9.8) ≈ 2.0 s. (b) v = gt ≈ 9.8 × 2.02 ≈ 19.8 m/s (about 71 km/h). (c) People below have only about 2 s – far too little time to react – and the tool hits at a high speed, so tools must be tied (lanyards) and nobody should stand underneath (exclusion zones)."
     },
     {
      "loai": "giaiThich",
      "de": "In 1971, during the Apollo 15 mission, astronaut David Scott dropped a hammer and a feather at the same time on the Moon, and they landed together. Explain why the same experiment in the open air on Earth would not give the same result, and describe the conditions needed on Earth for both objects to fall freely and land together.",
      "dap": "The Moon has almost no atmosphere, so there is no air resistance and both objects fall with the same acceleration. On Earth, air resistance on the feather is large compared with its weight, so it falls much more slowly. To land together on Earth, the objects must fall in a vacuum (for example in a vacuum tube or a vacuum chamber), so that gravity is the only force acting on them."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 6, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); ví dụ mẫu dùng kí hiệu v₀ (tài liệu dùng u) và s như SGK; câu công trường xây dựng thêm ý tính vận tốc chạm đất; thêm câu trắc nghiệm, nối cột, điền khuyết. Số liệu câu ảnh hoạt nghiệm trùng Bảng 10.1 SGK (slide 12); ví dụ mẫu trùng bài tập SGK (3,1 s) giao về nhà – có thể dùng ví dụ mẫu để chữa."
   },
   "docCongThuc": [
    [
     "v = gt",
     "v equals g t",
     "The velocity of a falling object equals the acceleration of free fall times the time."
    ],
    [
     "s = ½gt²",
     "s equals a half g t squared",
     "The distance fallen equals half the acceleration of free fall times the time squared."
    ],
    [
     "v² = 2gs",
     "v squared equals two g s",
     "The square of the velocity equals two times g times the distance fallen."
    ],
    [
     "t = √(2s/g)",
     "t equals the square root of two s over g",
     "The time of fall from rest through a height s."
    ],
    [
     "g ≈ 9.8 m/s²",
     "g is approximately equal to nine point eight metres per second squared",
     "The acceleration of free fall near the Earth's surface."
    ],
    [
     "g = 9.82 ± 0.01 m/s²",
     "g equals nine point eight two plus or minus nought point nought one metres per second squared",
     "A measured value of g with its error (Table 10.1)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích đúng vì sao vật rơi nhanh chậm khác nhau trong không khí (lực cản), nêu đúng định nghĩa rơi tự do.",
      "en": "Explains correctly why objects fall at different rates in air (air resistance) and states the definition of free fall."
     },
     {
      "vi": "Vận dụng đúng v = gt, s = ½gt², v² = 2gs, có đơn vị; phân biệt quãng đường trong giây thứ n với quãng đường sau n giây.",
      "en": "Uses v = gt, s = ½gt² and v² = 2gs correctly with units; tells the distance in the nth second from the distance after n seconds."
     },
     {
      "vi": "Tính g từ Bảng 10.1, ghi kết quả kèm sai số; báo cáo trung thực số liệu.",
      "en": "Calculates g from Table 10.1, gives the result with its error and reports data honestly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: free fall, air resistance, vacuum tube, acceleration of free fall, negligible.",
      "en": "Uses the key words correctly: free fall, air resistance, vacuum tube, acceleration of free fall, negligible."
     },
     {
      "vi": "Đọc đúng “s equals a half g t squared”, “nine point eight metres per second squared”; giải thích thí nghiệm theo mẫu câu.",
      "en": "Says “s equals a half g t squared” and “nine point eight metres per second squared” correctly and explains an experiment using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Thả một viên bi từ độ cao 5 m (g = 10 m/s²). Tính thời gian rơi và vận tốc chạm đất (đáp số: 1 s; 10 m/s).",
      "en": "A marble is dropped from a height of 5 m (g = 10 m/s²). Calculate the time of fall and the speed on impact (answer: 1 s; 10 m/s)."
     },
     {
      "vi": "Viết một câu tiếng Anh giải thích vì sao tờ giấy phẳng rơi chậm hơn hòn sỏi.",
      "en": "Write one English sentence explaining why a flat sheet of paper falls more slowly than a small stone."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: free fall, negligible, vacuum tube.",
      "en": "Write the Vietnamese meaning of: free fall, negligible, vacuum tube."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Lông chim và búa trên Mặt Trăng (5 phút)",
     "en": "Activity 1. Warm-up: a feather and a hammer on the Moon (5 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn công thức chuyển động thẳng biến đổi đều (Bài 9); tạo hứng thú; nêu vấn đề “vật nặng có luôn rơi nhanh hơn vật nhẹ?”.",
     "en": "Review uniformly accelerated motion; get interested; raise the question “do heavy objects always fall faster?”."
    },
    "noiDung": {
     "vi": "Giới thiệu mục tiêu, năng lực số và AI; bảng từ vựng của bài (10 từ khoá theo tài liệu tập huấn); ô chữ 7 hàng ôn Bài 8–9, từ khoá GRAVITY.",
     "en": "Objectives, digital skills and AI; the vocabulary list (10 key words from the MOET guide); a 7-row crossword reviewing Lessons 8–9, keyword GRAVITY."
    },
    "sanPham": {
     "vi": "Các từ của ô chữ và từ khoá GRAVITY; dự đoán của học sinh cho câu hỏi mở đầu.",
     "en": "The crossword answers and the keyword GRAVITY; students' predictions for the opening question."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, nêu câu hỏi “Vật nặng có luôn rơi nhanh hơn vật nhẹ không?” (slide 1), giới thiệu mục tiêu và năng lực số (slide 2–3, 2 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia lớp 4 đội, phổ biến luật ô chữ: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 5).",
      "en": "T greets the class, asks “Does a heavy object always fall faster than a light one?” (slide 1) and introduces the objectives and digital skills (slides 2–3, 2 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams and explains the crossword rules: an answer in English scores 2 points, in Vietnamese 1 point (slide 5).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 10: free fall. Does a heavy object always fall faster than a light one?",
        "Chào cả lớp. Hôm nay chúng ta học Bài 10: Sự rơi tự do. Vật nặng có luôn rơi nhanh hơn vật nhẹ không?"
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Let's play a crossword. Four teams. Choose a row and listen to the clue.",
        "Chơi ô chữ nhé. Bốn đội. Chọn một hàng và nghe gợi ý."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, nghe gợi ý tiếng Anh, thảo luận 10–15 giây, giơ tay trả lời và đánh vần từ bằng tiếng Anh (khoảng 2 phút).",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the teams choose a row, listen to the English clue, discuss for 10–15 seconds, put up their hands and spell the word in English (about 2 minutes).",
      "noi": [
       [
        "Listen and repeat: stroboscopic, negligible, latitude.",
        "Nghe và nhắc lại: stroboscopic, negligible, latitude."
       ],
       [
        "Spell the word, please.",
        "Em đánh vần từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời đúng đọc to từ; GV mở hàng, cộng điểm; đội đoán được từ khoá GRAVITY được thưởng điểm.",
      "en": "The team with the right answer reads the word aloud; T opens the row and gives points; the team that guesses the keyword GRAVITY gets bonus points.",
      "noi": [
       [
        "Can anyone guess the keyword?",
        "Có ai đoán được từ khoá không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: trọng lực (gravity) làm các vật rơi; ghi các dự đoán của học sinh lên góc bảng để kiểm tra ở hoạt động sau.",
      "en": "T concludes: gravity makes objects fall; T writes Ss' predictions in the corner of the board to check them in the next activity.",
      "noi": [
       [
        "Gravity makes things fall. Let's test your predictions.",
        "Trọng lực làm các vật rơi. Cùng kiểm tra dự đoán của các em."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Sự rơi trong không khí. Sự rơi tự do (13 phút)",
     "en": "Activity 2.1. Falling in air. Free fall (13 min)"
    },
    "slide": [
     6,
     8
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Qua thí nghiệm, nhận biết ảnh hưởng của lực cản không khí; phát biểu định nghĩa sự rơi tự do; biết khi nào sự rơi được coi là rơi tự do.",
     "en": "Through experiments, see the effect of air resistance; define free fall; know when a fall can be treated as free fall."
    },
    "noiDung": {
     "vi": "Ba thí nghiệm thả vật (tờ giấy – hòn sỏi, giấy phẳng – giấy vo tròn, viên bi – tấm bìa); ống Newton; video buồng chân không và mô phỏng có/không có lực cản (slide 8, phần thêm).",
     "en": "Three dropping experiments; Newton's tube; a vacuum-chamber video and a simulation with and without air resistance (slide 8, optional)."
    },
    "sanPham": {
     "vi": "Bảng kết quả thí nghiệm; kết luận: vật rơi nhanh chậm khác nhau do lực cản không khí; định nghĩa rơi tự do; đáp án câu hỏi nhanh (hòn sỏi rơi từ bàn).",
     "en": "The results table; the conclusion about air resistance; the definition of free fall; the quick-question answer (a stone falling from a desk)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao các cặp làm 3 thí nghiệm thả vật từ độ cao khoảng 1,5 m (slide 6); sau đó chiếu hình ống Newton (slide 7) và hỏi “Khi không có không khí thì sao?”.",
      "en": "T asks pairs to do 3 dropping experiments from a height of about 1.5 m (slide 6); then T shows Newton's tube (slide 7) and asks “What happens without air?”.",
      "noi": [
       [
        "Drop them at the same time. Which one lands first?",
        "Thả hai vật cùng lúc. Vật nào chạm đất trước?"
       ],
       [
        "What happens without air?",
        "Khi không có không khí thì sao?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm thí nghiệm theo cặp 3 phút, ghi kết quả; quan sát hình ống Newton, mô tả bằng một câu tiếng Anh; nếu có mạng, xem video BBC và chạy mô phỏng PhET (slide 8, phần thêm), ghi dự đoán trước mỗi lần thả.",
      "en": "Ss do the experiments in pairs for 3 minutes and record the results; they look at Newton's tube and describe it in one English sentence; with Internet, they watch the BBC video and run the PhET simulation (slide 8, extra), writing a prediction before each drop.",
      "noi": [
       [
        "Release both objects from the same height.",
        "Thả hai vật từ cùng một độ cao."
       ],
       [
        "Make a prediction first. Write it down.",
        "Dự đoán trước. Ghi lại dự đoán."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2–3 cặp báo cáo kết quả từng thí nghiệm; lớp chọn đáp án câu hỏi nhanh slide 6, slide 7; so sánh dự đoán với video.",
      "en": "2–3 pair representatives report the result of each experiment; the class answers the quick questions on slides 6 and 7 and compares the predictions with the video.",
      "noi": [
       [
        "Which one landed first? Why?",
        "Vật nào chạm đất trước? Vì sao?"
       ],
       [
        "Use this sentence: “… falls more slowly because air resistance is not negligible.”",
        "Dùng mẫu câu: “… rơi chậm hơn vì lực cản không khí không thể bỏ qua.”"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vật nặng không phải lúc nào cũng rơi nhanh hơn; nguyên nhân là lực cản không khí; rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực; trong không khí, vật nhỏ, nặng rơi từ độ cao không lớn coi như rơi tự do. Học sinh chép định nghĩa.",
      "en": "T concludes: heavy objects do not always fall faster; the reason is air resistance; free fall is falling under gravity alone; in air, a small heavy object falling from a small height can be treated as in free fall. Ss copy the definition.",
      "noi": [
       [
        "An object is in free fall when gravity is the only force acting on it.",
        "Vật rơi tự do khi trọng lực là lực duy nhất tác dụng lên nó."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Đặc điểm và công thức của rơi tự do (11 phút)",
     "en": "Activity 2.2. Features and equations of free fall (11 min)"
    },
    "slide": [
     9,
     11
    ],
    "tiet": 1,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Mô tả phương, chiều, tính chất của rơi tự do; viết và vận dụng v = gt, s = ½gt², v² = 2gs; nêu đặc điểm của g và sự thay đổi theo vị trí địa lí.",
     "en": "Describe the line, direction and type of motion; write and use v = gt, s = ½gt², v² = 2gs; describe g and how it changes with place."
    },
    "noiDung": {
     "vi": "Dây dọi, ảnh hoạt nghiệm (5 – 15 – 25 m); ba công thức suy ra từ Bài 9 với v₀ = 0, a = g; g theo vĩ độ, độ cao; ví dụ hòn đá rơi từ 45 m.",
     "en": "The plumb line, the stroboscopic photo; three equations from Lesson 9 with v₀ = 0, a = g; g and latitude, height; the 45 m example."
    },
    "sanPham": {
     "vi": "Ba công thức trong vở; câu hỏi nhanh 19,6 m/s; lời giải ví dụ: 3 s; 30 m/s; 25 m.",
     "en": "The three equations in notebooks; the quick question 19.6 m/s; the example answers 3 s, 30 m/s, 25 m."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho học sinh cầm dây dọi, quan sát ảnh hoạt nghiệm (slide 9) và hỏi “Vì sao khoảng cách giữa các vị trí lớn dần?”; giao nhiệm vụ: từ công thức Bài 9, thay v₀ = 0, a = g để viết công thức rơi tự do (slide 10); giao ví dụ 45 m làm cá nhân (slide 11).",
      "en": "T lets Ss hold a plumb line, shows the stroboscopic photograph (slide 9) and asks “Why do the gaps get bigger?”; T asks Ss to substitute v₀ = 0 and a = g into the equations of Lesson 9 to write the free-fall equations (slide 10); T gives the 45 m example as individual work (slide 11).",
      "noi": [
       [
        "Look at the stroboscopic photograph. Why do the gaps get bigger?",
        "Nhìn ảnh hoạt nghiệm. Vì sao khoảng cách lớn dần?"
       ],
       [
        "Put v nought equals zero and a equals g into the equations of Lesson 9.",
        "Thay v₀ = 0 và a = g vào các công thức của Bài 9."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút về ảnh hoạt nghiệm; tự suy ra ba công thức (2 phút); giải ví dụ cá nhân 3 phút rồi so với bạn bên cạnh.",
      "en": "Ss discuss the photograph in pairs for 1 minute, derive the three equations themselves (2 minutes), solve the example individually in 3 minutes and then compare with a partner.",
      "noi": [
       [
        "Swap notebooks with your partner and check the answers.",
        "Đổi vở với bạn bên cạnh và kiểm tra đáp án."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng viết ba công thức và đọc bằng tiếng Anh (“v equals g t…”); một học sinh trình bày lời giải ví dụ; lớp chọn đáp án câu hỏi nhanh.",
      "en": "One S writes the three equations on the board and reads them in English (“v equals g t…”); another S presents the solution of the example; the class answers the quick question.",
      "noi": [
       [
        "Read the equations aloud, please.",
        "Em đọc to các công thức nhé."
       ],
       [
        "How long does the stone take to reach the ground?",
        "Hòn đá rơi bao lâu thì chạm đất?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đặc điểm (thẳng đứng, từ trên xuống, nhanh dần đều, cùng gia tốc g tại một nơi), ba công thức và giá trị g ≈ 9,8 m/s² (lớn nhất ở hai cực, nhỏ nhất ở xích đạo, giảm khi lên cao). Nhắc đổi đơn vị và chọn chiều dương hướng xuống.",
      "en": "T sums up the features (vertically downward, uniformly accelerated, the same acceleration g at one place), the three equations and g ≈ 9.8 m/s² (largest at the poles, smallest at the equator, smaller at higher altitude). T reminds Ss to convert units and to take the downward direction as positive.",
      "noi": [
       [
        "Near the Earth's surface, the acceleration of free fall is about nine point eight metres per second squared.",
        "Gần mặt đất, gia tốc rơi tự do khoảng 9,8 m/s²."
       ],
       [
        "The value of g varies slightly with latitude and altitude.",
        "Giá trị g thay đổi chút ít theo vĩ độ và độ cao."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (10 phút)",
     "en": "Activity 3. Practice (10 min)"
    },
    "slide": [
     12,
     14
    ],
    "tiet": 1,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: thẻ A, B, C, D (trả lời nhanh), cặp đôi kiểm tra chéo.",
     "en": "Methods: practice. Techniques: A–B–C–D answer cards (quick response), pair cross-checking."
    },
    "mucTieu": {
     "vi": "Vận hành an toàn thiết bị đo (4.1.NC1a); tổ chức bảng số liệu, tính g trung bình và sai số (1.3.NC1a); phân biệt mô hình rơi tự do với thực tế có lực cản, hiểu cách AI phân tích video, trung thực với số liệu (5.3.NC1a, NLc, NLb). Vận dụng định nghĩa, công thức rơi tự do và đặc điểm của g vào câu hỏi ngắn; luyện nói thuật ngữ tiếng Anh.",
     "en": "Use the measuring devices safely; organise data, find mean g and its error; compare the free-fall model with reality; understand AI video analysis; be honest with data. Use the definition, the equations and facts about g in short questions; practise the English terms."
    },
    "noiDung": {
     "vi": "Sơ đồ bộ đo g và quy tắc an toàn; Bảng 10.1 SGK: tính Δs và g = 2s/t² bằng bảng tính; đồ thị mô hình v – t có lực cản; quy trình AI phân tích video; câu hỏi về trung thực số liệu. Trò chơi hộp quà bí mật 8 hộp, chơi khoảng 4 hộp (định nghĩa, thời gian rơi 2 s, vận tốc 10 m/s, quãng đường từng giây, g ở xích đạo và hai cực, đọc công thức).",
     "en": "The g-measuring set and safety rules; Table 10.1: Δs and g = 2s/t² in a spreadsheet; the v–t model with air resistance; AI video analysis; a question on honest data. An 8-box mystery game, about 4 boxes played (definition, a 2 s fall, 10 m/s, distance in each second, g at the equator and poles, reading a formula aloud)."
    },
    "sanPham": {
     "vi": "Phiếu Bảng 10.1 đã điền: g ≈ 9,82 ± 0,01 m/s²; nhận xét Δs tăng đều ≈ 0,1 m; câu trả lời đúng “báo cáo đúng 9,1 m/s² và giải thích”. Câu trả lời của các đội; điểm của các đội.",
     "en": "The completed Table 10.1: g ≈ 9.82 ± 0.01 m/s²; the comment that Δs grows by ≈ 0.1 m; the correct answer “report 9.1 m/s² and explain”. Team answers and scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bộ đo g và quy tắc an toàn (slide 12), phát phiếu Bảng 10.1, giao nhóm 4 tính Δs và g (bằng máy tính cầm tay hoặc bảng tính) trong 3 phút; sau đó chiếu đồ thị mô hình và quy trình AI (slide 13). GV tổ chức trò chơi theo 4 đội (slide 14, khoảng 4 hộp): mỗi đội chọn một hộp, có 20 giây thảo luận; trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
      "en": "T introduces the g-measuring set and the safety rules (slide 12), hands out Table 10.1 and asks groups of four to calculate Δs and g (with calculators or a spreadsheet) in 3 minutes; then T shows the model graph and the AI process (slide 13). T runs the game with 4 teams (slide 14, about 4 boxes): each team chooses a box and has 20 seconds to discuss; an answer in English scores 2 points, in Vietnamese 1 point.",
      "noi": [
       [
        "Work in groups of four. Calculate g for each row of the table.",
        "Làm việc nhóm bốn. Tính g cho từng hàng của bảng."
       ],
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có hai mươi giây để bàn với đội."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm chia nhau tính, nhập công thức `=2*B2/A2^2`, tính trung bình và sai số; quan sát hai đường trên đồ thị, trả lời câu hỏi “Lúc đầu vì sao hai đường gần trùng nhau?”. Các đội lần lượt chọn hộp, giải nhanh trên nháp, cử một bạn trả lời.",
      "en": "Groups share the calculations, type the formula `=2*B2/A2^2` and find the mean and the error; they look at the two lines on the graph and answer “At the start, why are the two lines almost the same?”. Teams take turns to choose a box, solve it quickly on scrap paper and send one S to answer.",
      "noi": [
       [
        "At the start, why are the two lines almost the same?",
        "Lúc đầu vì sao hai đường gần trùng nhau?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm đọc kết quả g và sai số; cả lớp so sánh; lớp chọn đáp án câu hỏi về trung thực số liệu. Đội trả lời; GV mở đáp án và lời giải trên slide; đội khác bổ sung nếu sai.",
      "en": "Two groups read out their value of g and its error; the class compares; the class answers the question about honest data. A team answers; T shows the answer and the solution on the slide; another team corrects a wrong answer.",
      "noi": [
       [
        "What value of g did you get? What is the error?",
        "Nhóm em tính được g bằng bao nhiêu? Sai số bao nhiêu?"
       ],
       [
        "Is that right? Can another team help?",
        "Đúng chưa? Đội khác giúp bạn được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: rơi tự do là nhanh dần đều (Δs tăng đều), g ≈ 9,8 m/s²; kết quả đo phải ghi kèm sai số; mô hình lí thuyết khác thực tế khi lực cản lớn; luôn báo cáo đúng số liệu và ghi rõ phần do AI tính. Lớp không có mạng/thiết bị: chỉ dùng phiếu và đồ thị trên slide. GV sửa lỗi thường gặp: quên v₀ = 0, nhầm quãng đường trong giây thứ n với quãng đường sau n giây, quên căn bậc hai khi tính t.",
      "en": "T concludes: free fall is uniformly accelerated (Δs increases steadily), g ≈ 9.8 m/s²; a measured result must be given with its error; the theoretical model differs from reality when air resistance is large; always report real data and say which parts the AI calculated. Classes without Internet or devices use only the worksheet and the graph on the slide. T corrects common mistakes: forgetting that v₀ = 0, confusing the distance in the nth second with the distance after n seconds, forgetting the square root when finding t.",
      "noi": [
       [
        "Always report your real results, even if they are not nice.",
        "Luôn báo cáo đúng kết quả thật, kể cả khi không đẹp."
       ],
       [
        "Be careful: the distance in the third second is not the distance after three seconds.",
        "Cẩn thận: quãng đường trong giây thứ ba khác quãng đường sau ba giây."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: đo độ sâu giếng cạn (6 phút)",
     "en": "Activity 4. Application: measuring the depth of a dry well (6 min)"
    },
    "slide": [
     15,
     19
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Liên hệ sự rơi tự do với đời sống: đo độ sâu giếng, nhảy dù, thí nghiệm trên Mặt Trăng, an toàn khi ở trên cao. Hệ thống kiến thức và từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà và chuẩn bị Bài 11.",
     "en": "Link free fall to real life: well depth, skydiving, the Moon experiment, safety at heights. Sum up knowledge and vocabulary; quick check; give homework and prepare Lesson 11."
    },
    "noiDung": {
     "vi": "Các tình huống thực tế trên slide 15 (phần thêm) và câu hỏi vì sao không thả đồ vật từ tầng cao. Ghép thẻ Anh – Việt 8 cặp; Đúng/Sai 5 câu (phần thêm); phần Ghi nhớ; bài tập về nhà (bài 80 m, bài SGK 3,1 s, quay video chậm), đọc trước Bài 11.",
     "en": "The real-life situations on slide 15 (optional) and why we never drop things from high floors. Match 8 card pairs; 5 true/false statements (optional); the Remember box; homework (80 m problem, textbook 3.1 s problem, slow-motion video); read Lesson 11."
    },
    "sanPham": {
     "vi": "Câu trả lời của học sinh; phép tính độ sâu giếng ≈ 19,6 m và vận tốc ≈ 19,8 m/s khi rơi từ 20 m. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà (đáp số: 4 s; 40 m/s; 35 m và 47,1 m; 30,4 m/s; 14,0 m).",
     "en": "Students' answers; the well depth ≈ 19.6 m and the speed ≈ 19.8 m/s for a 20 m fall. Game results; homework written down (answers: 4 s; 40 m/s; 35 m and 47.1 m; 30.4 m/s; 14.0 m)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu từng tình huống, yêu cầu học sinh giải thích bằng một câu tiếng Anh ngắn (slide 15, phần thêm). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 16), nếu còn thời gian chơi Đúng/Sai (slide 17), sau đó chiếu phần tổng kết và phiếu ra lớp (slide 18).",
      "en": "T presents each situation and asks Ss to explain it in one short English sentence (slide 15, extra). T runs the card-matching game as a quick vocabulary check (slide 16); if there is time, the True/False game (slide 17); then T shows the summary and the exit ticket (slide 18).",
      "noi": [
       [
        "Explain it in one short English sentence.",
        "Giải thích bằng một câu tiếng Anh ngắn."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, tính nhanh độ sâu giếng. Mỗi đội cử một bạn lên ghép thẻ và đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai; học sinh viết phiếu ra lớp.",
      "en": "Ss discuss in pairs for 1 minute and quickly calculate the depth of the well. Each team sends one S to match the cards and read the English words aloud; the class holds up True/False cards; Ss write the exit ticket.",
      "noi": [
       [
        "Read it aloud, please.",
        "Em đọc to nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời; GV gọi thêm học sinh nhận xét. Đội nhanh và đúng nhất được khen; học sinh sửa lại câu sai bằng tiếng Anh; nộp phiếu ra lớp.",
      "en": "Some Ss answer; T asks other Ss to comment. The fastest correct team is praised; Ss correct the false statements in English and hand in the exit ticket.",
      "noi": [
       [
        "Do you agree with her answer? Why or why not?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: người nhảy dù đã bung dù không rơi tự do; trên Mặt Trăng mọi vật rơi như nhau; nhắc an toàn – không ném, thả đồ vật từ trên cao. Nếu hết giờ, giao slide này về nhà. GV tổng kết ba ý chính và ba công thức, giao bài tập về nhà, dặn đọc Bài 11 và chuẩn bị mẫu báo cáo thực hành; chào lớp (slide 19).",
      "en": "T concludes: a skydiver with an open parachute is not in free fall; on the Moon all objects fall in the same way; safety reminder – never throw or drop things from a height. If there is no time, this slide is homework. T sums up the three key ideas and the three equations, gives homework and asks Ss to read Lesson 11 and prepare the practical report form; T says goodbye (slide 19).",
      "noi": [
       [
        "Never drop things from a high floor. It is very dangerous.",
        "Không bao giờ thả đồ vật từ tầng cao. Rất nguy hiểm."
       ],
       [
        "To sum up, in free fall all objects fall with the same acceleration g.",
        "Tóm lại, khi rơi tự do mọi vật rơi với cùng gia tốc g."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây thôi. Hẹn gặp lại."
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
    "vi": "Bài 10. Sự rơi tự do",
    "en": "Lesson 10. Free fall"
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
      "vi": "Thời lượng: 1 tiết · Tuần 9 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 9 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we learn Lesson 10: free fall.",
     "Hôm nay chúng ta học Bài 10: Sự rơi tự do."
    ],
    [
     "Does a heavy object always fall faster than a light one? Let's find out.",
     "Vật nặng có luôn rơi nhanh hơn vật nhẹ không? Cùng tìm hiểu."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 10, please.",
     "Các em mở sách đến Bài 10."
    ],
    [
     "Take out two sheets of paper and a small stone or a coin.",
     "Các em lấy hai tờ giấy và một hòn sỏi nhỏ hoặc đồng xu."
    ]
   ],
   "tu": [
    [
     "free fall",
     "/friː fɔːl/",
     "sự rơi tự do"
    ],
    [
     "fall",
     "/fɔːl/",
     "rơi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 1 tiết (Phụ lục III: tuần 9). Tiến trình (45′): mục tiêu, năng lực số (2′) → từ vựng (4′) → khởi động (2′) → I. Sự rơi trong không khí (5′) → II. Rơi tự do: định nghĩa, ống Newton (4′), đặc điểm (4′), công thức và g (5′), ví dụ (4′) → xử lí số liệu Bảng 10.1 (5′) → AI: lí thuyết và thực tế (3′) → luyện tập hộp quà (3′) → củng cố (2′) → về nhà (2′). Slide thí nghiệm (video, mô phỏng – slide 8), vận dụng và Đúng/Sai là phần thêm. CHƯA ĐỐI CHIẾU ĐƯỢC PowerPoint của thầy (tệp không đọc được) – soạn theo SGK và Phụ lục I/III. Bài 11 (thực hành đo g) sẽ làm thí nghiệm thật."
  },
  {
   "phut": 1,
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
     "p": {
      "vi": "**Kiến thức**",
      "en": "**Knowledge**"
     }
    },
    {
     "ds": [
      {
       "vi": "Phát biểu định nghĩa: rơi tự do là sự rơi chỉ dưới tác dụng của trọng lực.",
       "en": "State the definition: free fall is falling under the force of gravity only."
      },
      {
       "vi": "Mô tả đặc điểm: phương thẳng đứng, chiều từ trên xuống, chuyển động thẳng nhanh dần đều.",
       "en": "Describe its features: vertical, downwards, uniformly accelerated linear motion."
      },
      {
       "vi": "Viết và vận dụng: v = gt; s = ½gt²; v² = 2gs. Nêu đặc điểm của g và sự thay đổi của g theo vị trí địa lí.",
       "en": "Write and use: v = gt; s = ½gt²; v² = 2gs. Describe g and how it changes from place to place on Earth."
      },
      {
       "vi": "Nhận biết ảnh hưởng của lực cản không khí; biết khi nào sự rơi được coi là rơi tự do.",
       "en": "Recognise the effect of air resistance; know when a fall can be treated as free fall."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: nhận biết, nêu được khái niệm và quy luật của sự rơi tự do; làm thí nghiệm đơn giản về các yếu tố ảnh hưởng đến sự rơi; giải bài tập rơi tự do, giải thích định tính sự khác nhau giữa rơi tự do và rơi có lực cản; tính g và sai số từ số liệu thực nghiệm. **Phẩm chất**: hứng thú; tỉ mỉ, khách quan, trung thực khi xử lí số liệu; bảo quản thiết bị.",
      "en": "**Skills**: identify and state the concepts and laws of free fall; do simple experiments on what affects falling; solve free-fall problems and explain how free fall differs from falling with air resistance; calculate g and its error from data. **Attitudes**: be curious; be careful, objective and honest with data; take care of the equipment."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn three equations of free fall and the value of g.",
     "Chúng ta sẽ học ba công thức rơi tự do và giá trị của g."
    ]
   ],
   "hoiGV": [
    [
     "What do you think g stands for?",
     "Theo em g là kí hiệu của đại lượng nào?",
     "The acceleration due to gravity (gia tốc rơi tự do)."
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
     "gravity",
     "/ˈɡrævəti/",
     "trọng lực, lực hấp dẫn"
    ],
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "lực cản không khí"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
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
         "vi": "4.1.NC1a",
         "en": "4.1.NC1a"
        },
        {
         "vi": "Bảo vệ thiết bị: vận hành an toàn nam châm điện, hộp công tắc, đồng hồ đo thời gian hiện số.",
         "en": "Protect devices: use the electromagnet, the switch box and the digital timer safely."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Quản lí dữ liệu: tổ chức bảng số liệu quãng đường – thời gian rơi, tính giá trị trung bình của g.",
         "en": "Manage data: organise a table of falling distance and time; calculate the mean value of g."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Sáng tạo với công nghệ số: dùng mô phỏng hoặc video quay chậm minh hoạ sự khác nhau giữa rơi tự do và rơi có lực cản.",
         "en": "Be creative with technology: use a simulation or a slow-motion video to show free fall and falling with air resistance."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Phân tích sự khác nhau giữa mô hình lí thuyết (rơi tự do) và thực tế (có lực cản) bằng mô phỏng.",
         "en": "Analyse the difference between the theory (free fall) and reality (with air resistance) with a simulation."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Biết dùng phần mềm phân tích video có AI để tách ảnh hưởng của trọng lực và lực cản; hiểu cách AI xử lí hình ảnh để tính g.",
         "en": "Use AI video analysis software to separate the effects of gravity and air resistance; understand how the AI uses images to find g."
        }
       ],
       [
        {
         "vi": "NLb",
         "en": "NLb"
        },
        {
         "vi": "Trung thực, có trách nhiệm khi dùng kết quả từ AI; không sửa số liệu để có g “đẹp”.",
         "en": "Be honest and responsible with AI results; never change data to get a “nice” g."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we work with real data and a computer model.",
     "Trong bài này, chúng ta làm việc với số liệu thật và một mô hình máy tính."
    ],
    [
     "Honest data is more important than a nice answer.",
     "Số liệu trung thực quan trọng hơn một đáp số đẹp."
    ]
   ],
   "hoiGV": [
    [
     "Why should we never change our data?",
     "Vì sao không bao giờ được sửa số liệu?",
     "Science needs honest results; changed data hides real errors (khoa học cần kết quả trung thực)."
    ]
   ],
   "tu": [
    [
     "digital timer",
     "/ˈdɪdʒɪtl ˈtaɪmə(r)/",
     "đồng hồ đo thời gian hiện số"
    ],
    [
     "electromagnet",
     "/ɪˈlektrəʊmæɡnət/",
     "nam châm điện"
    ],
    [
     "slow motion",
     "/sləʊ ˈməʊʃn/",
     "quay chậm"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLb). Thực hiện ở slide 8 (mô phỏng, video – 5.3.NC1a), slide 12 (đo g, bảng số liệu, an toàn thiết bị) và slide 13 (mô hình lực cản, AI phân tích video)."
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
        "free fall",
        "sự rơi tự do",
        "An object is in free fall when gravity is the only force acting on it."
       ],
       [
        "air resistance (drag)",
        "lực cản không khí",
        "In a vacuum, there is no air resistance to slow down a falling object."
       ],
       [
        "vacuum tube",
        "ống chân không",
        "A feather and a coin reach the bottom of a vacuum tube at the same time because there is no air resistance."
       ],
       [
        "acceleration of free fall",
        "gia tốc rơi tự do",
        "Near the Earth's surface, the acceleration of free fall has a value of about 9.8 m/s²."
       ],
       [
        "vertically downward",
        "theo phương thẳng đứng, chiều từ trên xuống",
        "The ball falls vertically downward after it is released."
       ],
       [
        "plumb line",
        "dây dọi",
        "Use a plumb line to check that the guide track is vertical."
       ],
       [
        "stroboscopic photograph",
        "ảnh chụp hoạt nghiệm",
        "A stroboscopic photograph records the successive positions of a falling object at equal time intervals."
       ],
       [
        "latitude and altitude",
        "vĩ độ và độ cao",
        "The value of g varies slightly with latitude and altitude on the Earth's surface."
       ],
       [
        "release / drop",
        "thả (vật) rơi",
        "Release the ball from a fixed height and measure the time it takes to reach the ground."
       ],
       [
        "negligible",
        "không đáng kể",
        "When air resistance is negligible compared with gravity, the motion can be treated as free fall."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Tờ giấy rơi chậm hơn vì lực cản không khí không thể bỏ qua.”",
       "en": "Useful language: “The sheet of paper falls more slowly because air resistance is not negligible.”"
      },
      {
       "vi": "Mẫu câu: “Trong ống chân không, mọi vật rơi với cùng một gia tốc.”",
       "en": "Useful language: “In a vacuum tube, all objects fall with the same acceleration.”"
      },
      {
       "vi": "Mẫu câu: “Gia tốc rơi tự do khoảng chín phẩy tám mét trên giây bình phương.”",
       "en": "Useful language: “The acceleration of free fall is about nine point eight metres per second squared.”"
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
     "Listen and repeat: stroboscopic, negligible, latitude, altitude.",
     "Nghe và nhắc lại: stroboscopic, negligible, latitude, altitude."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “không đáng kể”?",
     "Từ nào có nghĩa là “không đáng kể”?",
     "Negligible."
    ],
    [
     "Is there air resistance in a vacuum tube?",
     "Trong ống chân không có lực cản không khí không?",
     "No (không)."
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
     "stroboscopic",
     "/ˌstrəʊbəˈskɒpɪk/",
     "hoạt nghiệm"
    ],
    [
     "negligible",
     "/ˈneɡlɪdʒəbl/",
     "không đáng kể"
    ],
    [
     "latitude",
     "/ˈlætɪtjuːd/",
     "vĩ độ"
    ],
    [
     "altitude",
     "/ˈæltɪtjuːd/",
     "độ cao"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (stroboscopic, negligible, latitude); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 16: free fall, air resistance, vacuum tube, acceleration of free fall, latitude and altitude). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 6 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Lông chim và búa trên Mặt Trăng",
    "en": "Period 1 · Activity 1. Warm-up: a feather and a hammer on the Moon"
   },
   "tieu": {
    "vi": "Ô chữ: ôn Bài 8 – 9",
    "en": "Crossword: review Lessons 8 – 9"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "GRAVITY",
      "hang": [
       {
        "dap": "GRAPH",
        "vt": 0,
        "goiY": {
         "vi": "Đồ thị v – t (velocity–time …) giúp tìm gia tốc và độ dịch chuyển (5 chữ cái).",
         "en": "A velocity–time … helps us find acceleration and displacement (5 letters)."
        }
       },
       {
        "dap": "TRAPEZIUM",
        "vt": 1,
        "goiY": {
         "vi": "Diện tích dưới đồ thị v – t của chuyển động biến đổi đều là diện tích hình …",
         "en": "The area under the v–t graph of uniformly accelerated motion is the area of a …"
        }
       },
       {
        "dap": "DISPLACEMENT",
        "vt": 5,
        "goiY": {
         "vi": "d = v₀t + ½at² là công thức tính … (độ dịch chuyển).",
         "en": "d = v₀t + ½at² gives the …"
        }
       },
       {
        "dap": "VELOCITY",
        "vt": 0,
        "goiY": {
         "vi": "v = v₀ + at là công thức tính … tức thời.",
         "en": "v = v₀ + at gives the instantaneous …"
        }
       },
       {
        "dap": "INITIAL",
        "vt": 0,
        "goiY": {
         "vi": "v₀ là vận tốc ban đầu: … velocity.",
         "en": "v₀ is the … velocity."
        }
       },
       {
        "dap": "STRAIGHT",
        "vt": 1,
        "goiY": {
         "vi": "Chuyển động thẳng biến đổi đều có quỹ đạo là đường …",
         "en": "Uniformly accelerated linear motion has a … path."
        }
       },
       {
        "dap": "UNIFORMLY",
        "vt": 8,
        "goiY": {
         "vi": "Gia tốc không đổi: chuyển động … accelerated (biến đổi đều).",
         "en": "Constant acceleration: … accelerated motion."
        }
       }
      ],
      "loiKet": {
       "vi": "GRAVITY – trọng lực: nguyên nhân làm mọi vật rơi!",
       "en": "GRAVITY – the force that makes everything fall!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. The words come from Lessons 8 and 9.",
     "Chúng ta chơi ô chữ. Các từ thuộc Bài 8 và Bài 9."
    ],
    [
     "The keyword is the reason why things fall.",
     "Từ khoá là nguyên nhân làm các vật rơi."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "GRAVITY (trọng lực)."
    ]
   ],
   "lenh": [
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "crossword",
     "/ˈkrɒswɜːd/",
     "ô chữ"
    ],
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ]
   ],
   "meo": "Không đối chiếu được phần khởi động trong PowerPoint của thầy; ô chữ do người soạn đặt, ôn Bài 8–9 và dẫn vào bài (GRAVITY). Có thể thay bằng tình huống: thả cùng lúc một tờ giấy và một hòn sỏi – vật nào chạm đất trước? Rà soát theo tài liệu tập huấn (13/12/2026): khởi động giảm 3′ → 2′ (mở khoảng 4 hàng rồi cho đoán từ khoá GRAVITY), slide AI 4′ → 3′, hộp quà luyện tập 5′ → 3′ (chơi 4 hộp) để dành 4 phút cho slide từ vựng (slide 4); tổng phần chính vẫn 45′."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sự rơi trong không khí. Sự rơi tự do",
    "en": "Period 1 · Activity 2.1. Falling in air. Free fall"
   },
   "tieu": {
    "vi": "I. Sự rơi trong không khí – Thí nghiệm",
    "en": "I. Falling in air – Experiments"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thả cùng lúc, từ cùng một độ cao:",
      "en": "Drop at the same time, from the same height:"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thí nghiệm",
        "en": "Experiment"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Một tờ giấy phẳng và một hòn sỏi (đồng xu)",
         "en": "1. A flat sheet of paper and a small stone (a coin)"
        },
        {
         "vi": "Hòn sỏi rơi nhanh hơn",
         "en": "The stone falls faster"
        }
       ],
       [
        {
         "vi": "2. Hai tờ giấy giống nhau, một tờ vo tròn",
         "en": "2. Two identical sheets of paper, one screwed up into a ball"
        },
        {
         "vi": "Tờ vo tròn rơi nhanh hơn (cùng khối lượng!)",
         "en": "The paper ball falls faster (same mass!)"
        }
       ],
       [
        {
         "vi": "3. Một viên bi nhỏ và một tấm bìa phẳng nặng hơn viên bi",
         "en": "3. A small marble and a flat piece of card that is heavier than the marble"
        },
        {
         "vi": "Viên bi (nhẹ hơn) vẫn có thể rơi nhanh hơn",
         "en": "The lighter marble can still fall faster"
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Vật nặng **không phải lúc nào** cũng rơi nhanh hơn vật nhẹ. Nguyên nhân làm các vật rơi nhanh, chậm khác nhau trong không khí là **lực cản của không khí**.",
       "en": "Heavy objects do **not always** fall faster than light ones. Objects fall at different rates in air because of **air resistance**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở thí nghiệm 2, vì sao tờ giấy vo tròn rơi nhanh hơn?",
       "en": "In experiment 2, why does the paper ball fall faster?"
      },
      "chon": [
       {
        "vi": "Diện tích bề mặt nhỏ hơn nên lực cản không khí nhỏ hơn",
        "en": "It has a smaller surface area, so less air resistance"
       },
       {
        "vi": "Nó nặng hơn",
        "en": "It is heavier"
       },
       {
        "vi": "Trọng lực của nó lớn hơn",
        "en": "Gravity on it is bigger"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hai tờ giấy cùng khối lượng; chỉ khác hình dạng → khác lực cản không khí.",
       "en": "Both sheets have the same mass; only their shape differs → different air resistance."
      }
     }
    }
   ],
   "giang": [
    [
     "Drop the two objects at the same time. Which one hits the floor first?",
     "Thả hai vật cùng lúc. Vật nào chạm sàn trước?"
    ],
    [
     "The two sheets of paper have the same mass, but they fall differently.",
     "Hai tờ giấy có cùng khối lượng nhưng rơi khác nhau."
    ],
    [
     "Air resistance makes the difference.",
     "Lực cản không khí tạo nên sự khác nhau."
    ]
   ],
   "hoiGV": [
    [
     "Do heavy objects always fall faster?",
     "Vật nặng có luôn rơi nhanh hơn không?",
     "No (không) – look at experiment 3."
    ],
    [
     "What does air resistance depend on?",
     "Lực cản không khí phụ thuộc vào gì?",
     "Shape, surface area and speed (hình dạng, diện tích bề mặt, tốc độ)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Drop them from the same height.",
     "Làm theo cặp. Thả từ cùng một độ cao."
    ],
    [
     "Listen: which one lands first?",
     "Nghe xem: vật nào chạm sàn trước?"
    ]
   ],
   "tu": [
    [
     "drop",
     "/drɒp/",
     "thả rơi"
    ],
    [
     "surface area",
     "/ˈsɜːfɪs ˈeəriə/",
     "diện tích bề mặt"
    ],
    [
     "marble",
     "/ˈmɑːbl/",
     "viên bi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo SGK, phần I. Sự rơi trong không khí (các thí nghiệm thả vật) và Phụ lục I (“qua thí nghiệm nhận biết ảnh hưởng của sức cản không khí”). Học sinh làm ngay tại chỗ với giấy và đồng xu/hòn sỏi; thả từ độ cao khoảng 1,5 m. Với thí nghiệm 3, giáo viên chuẩn bị tấm bìa đủ rộng."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sự rơi trong không khí. Sự rơi tự do",
    "en": "Period 1 · Activity 2.1. Falling in air. Free fall"
   },
   "tieu": {
    "vi": "1. Định nghĩa sự rơi tự do – Ống Newton",
    "en": "1. What is free fall? – Newton's tube"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai10/ong-newton.svg",
        "w": 560,
        "h": 470,
        "alt": "Ống Newton: có không khí bi rơi trước; hút hết không khí bi và lông chim rơi như nhau",
        "chu": {
         "vi": "Hút hết không khí → viên bi và lông chim rơi nhanh như nhau.",
         "en": "Remove the air → the marble and the feather fall at the same rate."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Sự rơi tự do** là sự rơi chỉ dưới tác dụng của **trọng lực**.",
          "en": "**Free fall** is falling under the force of **gravity** only."
         },
         {
          "vi": "Trong không khí, nếu lực cản rất nhỏ so với trọng lực (hòn đá, viên bi sắt rơi từ độ cao không lớn), coi như rơi tự do.",
          "en": "In air, if air resistance is very small compared with gravity (a stone or an iron ball dropped from a small height), we can treat the fall as free fall."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Trường hợp nào có thể coi là rơi tự do?",
          "en": "Which fall can be treated as free fall?"
         },
         "chon": [
          {
           "vi": "Hòn sỏi rơi từ bàn xuống sàn",
           "en": "A stone falling from a desk to the floor"
          },
          {
           "vi": "Chiếc lá rơi từ cành cây",
           "en": "A leaf falling from a tree"
          },
          {
           "vi": "Người nhảy dù đã bung dù",
           "en": "A skydiver with an open parachute"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Hòn sỏi nhỏ, nặng, rơi từ độ cao nhỏ: lực cản không đáng kể so với trọng lực.",
          "en": "A small, heavy stone over a short height: air resistance is tiny compared with gravity."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In Newton's tube with air, the marble falls first.",
     "Trong ống Newton còn không khí, viên bi rơi trước."
    ],
    [
     "When we pump out the air, the marble and the feather fall together.",
     "Khi hút hết không khí, viên bi và lông chim rơi cùng nhau."
    ],
    [
     "Free fall means falling under gravity only.",
     "Rơi tự do là rơi chỉ dưới tác dụng của trọng lực."
    ]
   ],
   "hoiGV": [
    [
     "Why does the feather fall as fast as the marble in a vacuum?",
     "Vì sao trong chân không lông chim rơi nhanh như viên bi?",
     "No air resistance – only gravity acts (không còn lực cản)."
    ]
   ],
   "lenh": [
    [
     "Look at the picture and describe it in English.",
     "Nhìn hình và mô tả bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ],
    [
     "feather",
     "/ˈfeðə(r)/",
     "lông chim"
    ],
    [
     "Newton's tube",
     "/ˈnjuːtnz tjuːb/",
     "ống Newton"
    ]
   ],
   "meo": "Theo SGK, II.1 (định nghĩa) và thí nghiệm ống Newton. Hình: bản song ngữ của hình trang bài học. Nếu trường có ống Newton và bơm chân không: làm thí nghiệm thật; nếu không, chiếu video buồng chân không ở slide 8."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sự rơi trong không khí. Sự rơi tự do",
    "en": "Period 1 · Activity 2.1. Falling in air. Free fall"
   },
   "tieu": {
    "vi": "Rơi trong không khí và trong chân không: video thật và mô phỏng",
    "en": "Falling in air and in a vacuum: a real video and a simulation"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bóng bowling và lông vũ rơi trong buồng chân không lớn nhất thế giới (BBC)",
          "en": "A bowling ball and feathers in the world's biggest vacuum chamber (BBC)"
         },
         "yt": "E43-CfukEgs",
         "nguon": "YouTube – kênh BBC (Human Universe, Brian Cox), miễn phí",
         "dai": "~5 phút",
         "ghi": {
          "vi": "Video tiếng Anh; nếu thiếu giờ chỉ chiếu hai lần thả (có không khí, rồi chân không).",
          "en": "The video is in English; if time is short, show only the two drops (with air, then in a vacuum)."
         },
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Brian Cox visits the world's biggest vacuum | Human Universe - BBC”, tác giả BBC",
         "ds": [
          {
           "vi": "Lần 1, buồng còn không khí: thả cùng lúc bóng bowling và chùm lông vũ. Dự đoán: vật nào chạm đất trước?",
           "en": "Drop 1, with air in the chamber: the bowling ball and the feathers are released together. Predict: which lands first?"
          },
          {
           "vi": "Lần 2, đã hút hết không khí: dự đoán lại trước khi xem.",
           "en": "Drop 2, after the air is pumped out: predict again before you watch."
          },
          {
           "vi": "Kết luận: trong chân không hai vật chạm đất cùng lúc → chỉ còn trọng lực → rơi tự do, cùng gia tốc g.",
           "en": "Conclude: in a vacuum they land together → only gravity acts → free fall with the same acceleration g."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Bóng bowling và lông vũ rơi trong buồng chân không lớn nhất thế giới (BBC)",
          "en": "Góc Lý Tin Real experiments: A bowling ball and feathers in the world's biggest vacuum chamber (BBC)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/E43-CfukEgs",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video E43-CfukEgs có trong thi-nghiem-thuc-te.js"
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Rơi tự do – đo gia tốc rơi tự do (mô phỏng của Góc Lý Tin)",
          "en": "Free fall – measuring g (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-roi-tu-do.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; không lực cản cho t = √(2s/g) với g = 9,78 m/s², sai số đồng hồ ± 0,002 s",
         "ds": [
          {
           "vi": "Chọn Viên bi thép, tắt lực cản. Đặt s = 0,20; 0,40; 0,60; 0,80 m, mỗi lần thả và ghi t.",
           "en": "Choose the steel ball with no air resistance. Set s = 0.20, 0.40, 0.60, 0.80 m; drop and record t each time."
          },
          {
           "vi": "Bật lực cản, đặt s = 0,80 m, thả bi thép rồi quả bóng bàn. So sánh t.",
           "en": "Turn on air resistance, set s = 0.80 m and drop the steel ball, then the table-tennis ball. Compare t."
          },
          {
           "vi": "Bật chế độ chậm để quan sát.",
           "en": "Use slow motion to watch."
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
     "Now let's watch a real experiment in a huge vacuum chamber.",
     "Bây giờ chúng ta xem một thí nghiệm thật trong một buồng chân không khổng lồ."
    ],
    [
     "First, there is air in the chamber. Then the air is pumped out.",
     "Lần đầu, buồng còn không khí. Sau đó không khí được hút hết."
    ],
    [
     "Predict what will happen before each drop.",
     "Hãy dự đoán điều sẽ xảy ra trước mỗi lần thả."
    ],
    [
     "In the simulation, we switch air resistance off and on and compare the two paths.",
     "Trong mô phỏng, chúng ta tắt rồi bật lực cản không khí và so sánh hai quỹ đạo."
    ]
   ],
   "hoiGV": [
    [
     "In a vacuum, which lands first: the bowling ball or the feathers?",
     "Trong chân không, bóng bowling hay lông vũ chạm đất trước?",
     "They land at the same time; only gravity acts (chạm đất cùng lúc vì chỉ có trọng lực)."
    ],
    [
     "In the simulation, what happens to the path when air resistance is on?",
     "Trong mô phỏng, quỹ đạo thay đổi thế nào khi bật lực cản?",
     "It is lower and shorter (thấp hơn, ngắn hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. Who can describe what happened?",
     "Quan sát kĩ. Ai mô tả được điều vừa xảy ra?"
    ]
   ],
   "tu": [
    [
     "vacuum chamber",
     "/ˈvækjuːm ˈtʃeɪmbə(r)/",
     "buồng chân không"
    ],
    [
     "pump out",
     "/pʌmp aʊt/",
     "hút ra"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ]
   ],
   "meo": "Slide thêm, đặt ngay sau phần ống Newton (SGK: sự rơi trong không khí và trong chân không; Phụ lục I: “qua thí nghiệm nhận biết ảnh hưởng của sức cản không khí”; năng lực số 5.3.NC1a – dùng mô phỏng, video). Cần mạng: bấm “▶ Mở ngay trên slide” (video) hoặc mở mô phỏng PhET. Không có mạng: dùng hình ống Newton (slide 7) và thí nghiệm tờ giấy (slide 6). Video quay tại buồng chân không của NASA (Mỹ). — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm và công thức của rơi tự do",
    "en": "Period 1 · Activity 2.2. Features and equations of free fall"
   },
   "tieu": {
    "vi": "2. Đặc điểm của chuyển động rơi tự do",
    "en": "2. Features of free fall"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Phương:** thẳng đứng (phương của dây dọi).",
          "en": "**Line:** vertical (the line of a plumb line)."
         },
         {
          "vi": "**Chiều:** từ trên xuống dưới.",
          "en": "**Direction:** downwards."
         },
         {
          "vi": "**Tính chất:** chuyển động thẳng nhanh dần đều.",
          "en": "**Type:** uniformly accelerated linear motion (speeding up)."
         },
         {
          "vi": "**Gia tốc:** tại một nơi gần mặt đất, mọi vật rơi tự do với cùng gia tốc **g ≈ 9,8 m/s²** (tính gần đúng lấy 10 m/s²).",
          "en": "**Acceleration:** at one place near the Earth's surface, all objects in free fall have the same acceleration **g ≈ 9.8 m/s²** (often rounded to 10 m/s²)."
         }
        ]
       },
       {
        "p": {
         "vi": "Ảnh hoạt nghiệm: quãng đường rơi trong các giây liên tiếp 5 m, 15 m, 25 m – hiệu luôn bằng 10 m → nhanh dần đều.",
         "en": "Stroboscopic photo: the distances in each second are 5 m, 15 m, 25 m – they always differ by 10 m → uniform acceleration."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai10/hoat-nghiem.svg",
        "w": 540,
        "h": 560,
        "alt": "Ảnh hoạt nghiệm vật rơi tự do tại t = 0, 1, 2, 3 s với g = 10 m/s²",
        "chu": {
         "vi": "Ảnh hoạt nghiệm (g = 10 m/s²).",
         "en": "A stroboscopic photo (g = 10 m/s²)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A freely falling object moves vertically downwards.",
     "Vật rơi tự do chuyển động theo phương thẳng đứng, chiều từ trên xuống."
    ],
    [
     "It speeds up uniformly. Its acceleration is g, about nine point eight metres per second squared.",
     "Nó nhanh dần đều. Gia tốc là g, khoảng 9,8 m/s²."
    ],
    [
     "In each second, it falls ten metres more than in the second before.",
     "Mỗi giây sau, vật rơi được thêm 10 m so với giây trước."
    ]
   ],
   "hoiGV": [
    [
     "Why do the gaps between the balls in the photo get bigger?",
     "Vì sao khoảng cách giữa các vị trí trong ảnh tăng dần?",
     "The ball speeds up (vật rơi nhanh dần)."
    ]
   ],
   "lenh": [
    [
     "Hold a string with a weight. That is a plumb line.",
     "Cầm sợi dây có treo vật nặng. Đó là dây dọi."
    ]
   ],
   "tu": [
    [
     "vertical",
     "/ˈvɜːtɪkl/",
     "thẳng đứng"
    ],
    [
     "downwards",
     "/ˈdaʊnwədz/",
     "hướng xuống"
    ],
    [
     "plumb line",
     "/plʌm laɪn/",
     "dây dọi"
    ],
    [
     "stroboscopic photo",
     "/ˌstrəʊbəˈskɒpɪk ˈfəʊtəʊ/",
     "ảnh hoạt nghiệm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo SGK, II. Đặc điểm của chuyển động rơi tự do (phương, chiều, tính chất, gia tốc) và Phụ lục I. Hình ảnh hoạt nghiệm: bản song ngữ của hình trang bài học (g = 10 m/s²: 5 – 15 – 25 m). Số liệu thật của SGK (Bảng 10.1) dùng ở slide 12."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm và công thức của rơi tự do",
    "en": "Period 1 · Activity 2.2. Features and equations of free fall"
   },
   "tieu": {
    "vi": "3. Công thức rơi tự do. Gia tốc rơi tự do g",
    "en": "3. Free-fall equations. The acceleration g"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Rơi tự do là chuyển động nhanh dần đều với v₀ = 0, a = g (chọn chiều dương hướng xuống, gốc thời gian lúc thả):",
         "en": "Free fall is uniformly accelerated motion with v₀ = 0 and a = g (positive direction downwards, t = 0 when released):"
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Vận tốc: **v = g·t**",
          "en": "Velocity: **v = g·t**"
         },
         {
          "vi": "Quãng đường rơi (độ cao): **s = ½·g·t²**",
          "en": "Distance fallen (height): **s = ½·g·t²**"
         },
         {
          "vi": "Không chứa t: **v² = 2·g·s**",
          "en": "Without t: **v² = 2·g·s**"
         }
        ]
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "g phụ thuộc **vĩ độ**: ở xích đạo ≈ 9,78 m/s²; ở hai cực ≈ 9,83 m/s².",
          "en": "g depends on **latitude**: about 9.78 m/s² at the equator and about 9.83 m/s² at the poles."
         },
         {
          "vi": "g giảm khi lên **cao**.",
          "en": "g gets smaller at greater **heights**."
         },
         {
          "vi": "Thường lấy g = 9,8 m/s² (hoặc 10 m/s² nếu đề cho).",
          "en": "We usually take g = 9.8 m/s² (or 10 m/s² if the problem says so)."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Thả rơi tự do một vật, lấy g = 9,8 m/s². Vận tốc sau 2 s là",
          "en": "An object falls freely, g = 9.8 m/s². Its velocity after 2 s is"
         },
         "chon": [
          {
           "vi": "19,6 m/s",
           "en": "19.6 m/s"
          },
          {
           "vi": "9,8 m/s",
           "en": "9.8 m/s"
          },
          {
           "vi": "39,2 m/s",
           "en": "39.2 m/s"
          },
          {
           "vi": "4,9 m/s",
           "en": "4.9 m/s"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "v = g·t = 9,8 · 2 = 19,6 m/s.",
          "en": "v = g·t = 9.8 × 2 = 19.6 m/s."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Free fall starts from rest, so v nought is zero and a is g.",
     "Rơi tự do bắt đầu từ nghỉ nên v₀ = 0 và a = g."
    ],
    [
     "So v equals g t, and s equals one half g t squared.",
     "Vì vậy v = gt và s = ½gt²."
    ],
    [
     "The value of g is a little bigger at the poles than at the equator.",
     "Giá trị g ở hai cực lớn hơn một chút so với ở xích đạo."
    ]
   ],
   "hoiGV": [
    [
     "Which equation from Lesson 9 becomes v² = 2gs?",
     "Công thức nào ở Bài 9 trở thành v² = 2gs?",
     "v² − v₀² = 2ad with v₀ = 0, a = g, d = s."
    ],
    [
     "Is g bigger in Ha Noi or at the North Pole?",
     "g ở Hà Nội hay ở Bắc Cực lớn hơn?",
     "At the North Pole (ở Bắc Cực)."
    ]
   ],
   "lenh": [
    [
     "Copy the three equations.",
     "Chép ba công thức."
    ]
   ],
   "tu": [
    [
     "acceleration due to gravity",
     "/əkˌseləˈreɪʃn djuː tə ˈɡrævəti/",
     "gia tốc rơi tự do"
    ],
    [
     "latitude",
     "/ˈlætɪtjuːd/",
     "vĩ độ"
    ],
    [
     "equator",
     "/ɪˈkweɪtə(r)/",
     "xích đạo"
    ],
    [
     "pole",
     "/pəʊl/",
     "cực"
    ]
   ],
   "meo": "Theo SGK và Phụ lục I (v = gt; s = ½gt²; v² = 2gs; đặc điểm của g và sự thay đổi theo vị trí địa lí). Phụ lục ghi v² = 2gs; một số tài liệu dùng h thay s. Giá trị g ở xích đạo, hai cực là giá trị phổ biến – nếu SGK in khác, dùng số SGK."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Đặc điểm và công thức của rơi tự do",
    "en": "Period 1 · Activity 2.2. Features and equations of free fall"
   },
   "tieu": {
    "vi": "Ví dụ: Thả hòn đá từ độ cao 45 m",
    "en": "Example: A stone dropped from 45 m"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thả rơi tự do một hòn đá từ độ cao 45 m. Lấy g = 10 m/s². a) Sau bao lâu hòn đá chạm đất? b) Vận tốc khi chạm đất? c) Quãng đường hòn đá rơi trong giây cuối cùng?",
      "en": "A stone is dropped from a height of 45 m. Take g = 10 m/s². a) How long does it take to hit the ground? b) What is its velocity when it hits the ground? c) How far does it fall in the last second?"
     }
    },
    {
     "ds": [
      {
       "vi": "a) s = ½gt² → t = √(2s / g) = √(2·45 / 10) = √9 = **3 s**.",
       "en": "a) s = ½gt² → t = √(2s / g) = √(2 × 45 ÷ 10) = √9 = **3 s**."
      },
      {
       "vi": "b) v = g·t = 10 · 3 = **30 m/s** (kiểm tra: v² = 2gs = 900 → v = 30 m/s ✔).",
       "en": "b) v = g·t = 10 × 3 = **30 m/s** (check: v² = 2gs = 900 → v = 30 m/s ✔)."
      },
      {
       "vi": "c) Sau 2 s rơi được s₂ = ½·10·2² = 20 m → giây cuối: Δs = 45 − 20 = **25 m**.",
       "en": "c) In the first 2 s it falls s₂ = ½ × 10 × 2² = 20 m → in the last second: Δs = 45 − 20 = **25 m**."
      }
     ]
    }
   ],
   "giang": [
    [
     "To find the time, rearrange s equals one half g t squared.",
     "Để tìm thời gian, biến đổi s = ½gt²."
    ],
    [
     "For the last second, subtract the distance in the first two seconds from the total.",
     "Với giây cuối, lấy tổng quãng đường trừ quãng đường rơi trong 2 giây đầu."
    ]
   ],
   "hoiGV": [
    [
     "Look at the stroboscopic photo. Does 25 m match?",
     "Nhìn ảnh hoạt nghiệm. 25 m có khớp không?",
     "Yes – 5, 15, 25 m (khớp)."
    ]
   ],
   "lenh": [
    [
     "Try it yourself first, then compare.",
     "Tự làm trước, rồi so sánh."
    ]
   ],
   "tu": [
    [
     "hit the ground",
     "/hɪt ðə ɡraʊnd/",
     "chạm đất"
    ],
    [
     "rearrange",
     "/ˌriːəˈreɪndʒ/",
     "biến đổi (công thức)"
    ]
   ],
   "meo": "Ví dụ do người soạn đặt theo dạng bài SGK (thời gian rơi, vận tốc chạm đất, quãng đường giây cuối) vì chưa đối chiếu được PowerPoint. Đã tính lại: √9 = 3 s; 30 m/s; 45 − 20 = 25 m. Nếu lấy g = 9,8 m/s²: t = √(90/9,8) ≈ 3,03 s; v ≈ 29,7 m/s."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Đo gia tốc rơi tự do và xử lí số liệu (Bảng 10.1 SGK)",
    "en": "Measuring g and processing the data (Table 10.1)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai10/bo-do-g.svg",
        "w": 800,
        "h": 460,
        "alt": "Bộ đo g: nam châm điện giữ bi thép, cổng quang cách quãng s, đồng hồ hiện số, hộp công tắc",
        "chu": {
         "vi": "Ngắt công tắc → nam châm nhả bi, đồng hồ bắt đầu đếm; bi qua cổng quang → đồng hồ dừng.",
         "en": "Turn off the switch → the magnet releases the ball and the timer starts; the ball passes the light gate → the timer stops."
        }
       },
       {
        "ds": [
         {
          "vi": "**An toàn thiết bị [4.1.NC1a]:** kiểm tra điện áp nguồn, cắm đúng cổng; không để bi rơi trúng cổng quang; tắt nguồn nam châm khi không dùng.",
          "en": "**Device safety [4.1.NC1a]:** check the supply voltage and plug into the right socket; do not let the ball hit the light gate; switch off the magnet when not in use."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Bảng 10.1 (SGK):** quãng đường rơi s của một viên bi sau các khoảng thời gian t.",
         "en": "**Table 10.1 (textbook):** the distance s fallen by a ball after time t."
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "s (m)",
           "en": "s (m)"
          },
          {
           "vi": "Δs mỗi 0,1 s (m)",
           "en": "Δs in each 0.1 s (m)"
          },
          {
           "vi": "g = 2s / t² (m/s²)",
           "en": "g = 2s / t² (m/s²)"
          }
         ],
         "hang": [
          [
           {
            "vi": "0,1",
            "en": "0.1"
           },
           {
            "vi": "0,049",
            "en": "0.049"
           },
           {
            "vi": "0,049",
            "en": "0.049"
           },
           {
            "vi": "9,80",
            "en": "9.80"
           }
          ],
          [
           {
            "vi": "0,2",
            "en": "0.2"
           },
           {
            "vi": "0,197",
            "en": "0.197"
           },
           {
            "vi": "0,148",
            "en": "0.148"
           },
           {
            "vi": "9,85",
            "en": "9.85"
           }
          ],
          [
           {
            "vi": "0,3",
            "en": "0.3"
           },
           {
            "vi": "0,441",
            "en": "0.441"
           },
           {
            "vi": "0,244",
            "en": "0.244"
           },
           {
            "vi": "9,80",
            "en": "9.80"
           }
          ],
          [
           {
            "vi": "0,4",
            "en": "0.4"
           },
           {
            "vi": "0,785",
            "en": "0.785"
           },
           {
            "vi": "0,344",
            "en": "0.344"
           },
           {
            "vi": "9,81",
            "en": "9.81"
           }
          ],
          [
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "1,227",
            "en": "1.227"
           },
           {
            "vi": "0,442",
            "en": "0.442"
           },
           {
            "vi": "9,82",
            "en": "9.82"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Δs tăng đều thêm khoảng 0,1 m (≈ g·τ² = 9,8·0,1² = 0,098 m) → **nhanh dần đều**. **Bảng tính [1.3.NC1a]:** D2 `=2*B2/A2^2`; trung bình `=AVERAGE(D2:D6)` ≈ **9,82 m/s²**; sai số tuyệt đối trung bình Δg ≈ 0,014 ≈ 0,01 m/s² → **g = 9,82 ± 0,01 m/s²**.",
         "en": "Δs grows by about 0.1 m each time (≈ g·τ² = 9.8 × 0.1² = 0.098 m) → **uniformly accelerated**. **Spreadsheet [1.3.NC1a]:** D2 `=2*B2/A2^2`; mean `=AVERAGE(D2:D6)` ≈ **9.82 m/s²**; mean absolute error Δg ≈ 0.014 ≈ 0.01 m/s² → **g = 9.82 ± 0.01 m/s²**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at Table 10.1. In each tenth of a second, the ball falls a little further.",
     "Nhìn Bảng 10.1. Sau mỗi 0,1 giây, viên bi rơi được xa hơn một chút."
    ],
    [
     "The ball starts from rest, so g equals two s over t squared.",
     "Bi bắt đầu từ nghỉ nên g = 2s/t²."
    ],
    [
     "Put the data in a spreadsheet and find the mean value of g.",
     "Nhập số liệu vào bảng tính và tính giá trị trung bình của g."
    ],
    [
     "Handle the electromagnet and the timer with care.",
     "Sử dụng nam châm điện và đồng hồ cẩn thận."
    ]
   ],
   "hoiGV": [
    [
     "Why do we measure several times and at several distances?",
     "Vì sao phải đo nhiều lần, ở nhiều quãng đường?",
     "To reduce random errors and check the result (giảm sai số ngẫu nhiên)."
    ],
    [
     "The values of g in the table are not all the same. Why?",
     "Các giá trị g trong bảng không hoàn toàn bằng nhau. Vì sao?",
     "Random errors in measuring s and t; also a little air resistance (sai số ngẫu nhiên khi đo s, t; lực cản nhỏ)."
    ],
    [
     "How does the Δs column show uniform acceleration?",
     "Cột Δs cho thấy chuyển động nhanh dần đều như thế nào?",
     "In equal times, Δs increases by almost the same amount, about 0.1 m (trong các khoảng thời gian bằng nhau, Δs tăng thêm gần như không đổi)."
    ]
   ],
   "lenh": [
    [
     "Do not drop the ball on the light gate.",
     "Không để bi rơi trúng cổng quang."
    ],
    [
     "Write your results in the shared table.",
     "Ghi kết quả vào bảng chung."
    ]
   ],
   "tu": [
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang"
    ],
    [
     "mean value",
     "/miːn ˈvæljuː/",
     "giá trị trung bình"
    ],
    [
     "absolute error",
     "/ˈæbsəluːt ˈerə(r)/",
     "sai số tuyệt đối"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: thẻ A, B, C, D (trả lời nhanh), cặp đôi kiểm tra chéo. — Theo Phụ lục I (“tính g và xác định sai số từ số liệu thực nghiệm”) và năng lực số 4.1.NC1a, 1.3.NC1a. Số liệu: Bảng 10.1 SGK (Câu hỏi 2 mục II: chứng tỏ rơi tự do nhanh dần đều, tính gia tốc) – đối chiếu lời giải SGK trên loigiaihay.com (13/12/2026). Đã tính lại: 2·0,049/0,01 = 9,80; 2·0,197/0,04 = 9,85; 2·0,441/0,09 = 9,80; 2·0,785/0,16 = 9,8125; 2·1,227/0,25 = 9,816; trung bình 9,816 ≈ 9,82; Δg trung bình (0,016 + 0,034 + 0,016 + 0,003 + 0,000)/5 ≈ 0,014 ≈ 0,01 m/s². Δs: 0,049; 0,148; 0,244; 0,344; 0,442 (hiệu 0,099; 0,096; 0,100; 0,098). Sơ đồ bộ đo g là minh hoạ thiết bị (Bài 11 thực hành đo thật). Thiếu giờ: chỉ tính g ở 2 hàng đầu (SGK) rồi giao phần bảng tính về nhà."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Lí thuyết (rơi tự do) và thực tế (có lực cản)",
    "en": "Theory (free fall) and reality (with air resistance)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai10/roi-co-can.svg",
        "w": 800,
        "h": 420,
        "alt": "Đồ thị v – t: rơi tự do là đường thẳng; có lực cản thì vận tốc tiến tới khoảng 9,9 m/s",
        "chu": {
         "vi": "Mô hình máy tính (minh hoạ): có lực cản, vận tốc tăng chậm dần rồi gần như không đổi.",
         "en": "A computer model (illustration): with air resistance, the velocity rises more slowly and then becomes almost constant."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**AI phân tích video [NLc]:** tách từng khung hình → nhận diện vị trí vật (điểm ảnh) → đổi ra mét nhờ thước chuẩn → vẽ s theo t → khớp với s = ½gt² để tìm g. Nếu số liệu lệch khỏi đường lí thuyết → có lực cản.",
          "en": "**AI video analysis [NLc]:** split the video into frames → find the object's position (pixels) → change to metres with a reference ruler → plot s against t → fit s = ½gt² to find g. If the data move away from the theory → there is air resistance."
         },
         {
          "vi": "**Mô phỏng [5.3.NC1a]:** đổi hình dạng vật (bi sắt, quả cầu lông, tờ giấy) → so sánh với đường rơi tự do.",
          "en": "**Simulation [5.3.NC1a]:** change the object (iron ball, shuttlecock, sheet of paper) → compare with the free-fall line."
         },
         {
          "vi": "**Trung thực [NLb]:** báo cáo đúng g đo được (kể cả khi “xấu”), ghi rõ phần nào do AI tính.",
          "en": "**Honesty [NLb]:** report the g you really measured (even if it is not “nice”), and say which parts the AI calculated."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Một nhóm đo được g = 9,1 m/s² với quả cầu lông. Cách làm đúng là",
          "en": "A group measures g = 9.1 m/s² with a shuttlecock. The right thing to do is"
         },
         "chon": [
          {
           "vi": "Báo cáo đúng 9,1 m/s² và giải thích do lực cản không khí lớn",
           "en": "Report 9.1 m/s² and explain that air resistance is large"
          },
          {
           "vi": "Sửa thành 9,8 m/s² cho “đẹp”",
           "en": "Change it to 9.8 m/s² so it looks nice"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Không gian lận số liệu; độ lệch chính là bằng chứng về lực cản.",
          "en": "Never fake data; the difference is evidence of air resistance."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The red line is the theory. The blue line is closer to real life for a light object.",
     "Đường đỏ là lí thuyết. Đường xanh gần với thực tế hơn đối với vật nhẹ."
    ],
    [
     "An AI video tool finds the object in each frame and calculates its position.",
     "Công cụ AI phân tích video tìm vật trong từng khung hình và tính vị trí."
    ],
    [
     "Always report your real results.",
     "Luôn báo cáo đúng kết quả thật."
    ]
   ],
   "hoiGV": [
    [
     "At the start, the two lines are almost the same. Why?",
     "Lúc đầu hai đường gần trùng nhau. Vì sao?",
     "The speed is small, so air resistance is small (vận tốc nhỏ nên lực cản nhỏ)."
    ],
    [
     "Why does the AI need a ruler in the video?",
     "Vì sao AI cần thước trong video?",
     "To change pixels into metres (đổi điểm ảnh ra mét)."
    ]
   ],
   "lenh": [
    [
     "Compare the two lines.",
     "So sánh hai đường."
    ]
   ],
   "tu": [
    [
     "frame",
     "/freɪm/",
     "khung hình"
    ],
    [
     "pixel",
     "/ˈpɪksl/",
     "điểm ảnh"
    ],
    [
     "shuttlecock",
     "/ˈʃʌtlkɒk/",
     "quả cầu lông"
    ],
    [
     "honest",
     "/ˈɒnɪst/",
     "trung thực"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (phân tích khác biệt lí thuyết – thực tế) và khung 3439 NLc, NLb; năng lực số 5.3.NC1a (Phụ lục I/III). Đồ thị là MÔ HÌNH MINH HOẠ a = g − k·v², k = 0,1 m⁻¹ (vận tốc giới hạn √(g/k) ≈ 9,9 m/s; tại 1 s: 7,5 m/s; 2 s: 9,5 m/s; 3 s: 9,85 m/s – đã tính lại). Có máy tính: dùng phần mềm phân tích video (ví dụ Tracker – có chế độ tự bám vật) với video điện thoại quay chậm; không có máy: chỉ phân tích đồ thị. Giá trị 9,1 m/s² ở câu hỏi là ví dụ."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
         "vi": "Sự rơi tự do là gì?",
         "en": "What is free fall?"
        },
        "dap": {
         "vi": "Sự rơi chỉ dưới tác dụng của trọng lực.",
         "en": "Falling under the force of gravity only."
        }
       },
       {
        "cau": {
         "vi": "Thả rơi tự do từ độ cao 20 m, g = 10 m/s². Thời gian rơi là",
         "en": "An object is dropped from 20 m, g = 10 m/s². The time of fall is"
        },
        "chon": [
         "2 s",
         "4 s",
         "1 s",
         "√2 s"
        ],
        "dung": 0,
        "dap": {
         "vi": "t = √(2·20/10) = √4 = 2 s.",
         "en": "t = √(2 × 20 ÷ 10) = √4 = 2 s."
        }
       },
       {
        "cau": {
         "vi": "Vật rơi tự do 5 m (g = 10 m/s²). Vận tốc lúc đó là",
         "en": "An object falls freely through 5 m (g = 10 m/s²). Its velocity then is"
        },
        "chon": [
         "10 m/s",
         "50 m/s",
         "5 m/s",
         "100 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v² = 2gs = 100 → v = 10 m/s.",
         "en": "v² = 2gs = 100 → v = 10 m/s."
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
         "vi": "Trong không khí, vì sao lông chim rơi chậm hơn viên bi?",
         "en": "In air, why does a feather fall more slowly than a marble?"
        },
        "dap": {
         "vi": "Lực cản không khí tác dụng lên lông chim đáng kể so với trọng lượng của nó.",
         "en": "Air resistance on the feather is large compared with its weight."
        }
       },
       {
        "cau": {
         "vi": "Quãng đường vật rơi tự do được trong giây thứ 1, 2, 3 (g = 10 m/s²)?",
         "en": "How far does a freely falling object travel in the 1st, 2nd and 3rd second (g = 10 m/s²)?"
        },
        "dap": {
         "vi": "5 m, 15 m, 25 m (s sau 1, 2, 3 s là 5, 20, 45 m).",
         "en": "5 m, 15 m, 25 m (s after 1, 2, 3 s is 5, 20, 45 m)."
        }
       },
       {
        "cau": {
         "vi": "g ở đâu lớn hơn: xích đạo hay hai cực?",
         "en": "Where is g bigger: at the equator or at the poles?"
        },
        "chon": [
         "xích đạo / the equator",
         "hai cực / the poles"
        ],
        "dung": 1,
        "dap": {
         "vi": "Hai cực (≈ 9,83 m/s²) lớn hơn xích đạo (≈ 9,78 m/s²).",
         "en": "At the poles (≈ 9.83 m/s²), bigger than at the equator (≈ 9.78 m/s²)."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: s = ½gt²",
         "en": "Read aloud in English: s = ½gt²"
        },
        "dap": {
         "vi": "“s equals one half g t squared.”",
         "en": "“s equals one half g t squared.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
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
     "You have twenty seconds to discuss with your team.",
     "Các em có 20 giây để bàn với đội."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Đã tính lại mọi đáp số: √4 = 2 s; √100 = 10 m/s; 5 – 15 – 25 m. Rà soát theo tài liệu tập huấn (13/12/2026): còn 3 phút – chơi khoảng 4 hộp; còn giờ mới mở thêm."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: đo độ sâu giếng cạn",
    "en": "Period 1 · Activity 4. Application: measuring the depth of a dry well"
   },
   "tieu": {
    "vi": "Vận dụng: Rơi tự do quanh em",
    "en": "Real life: Free fall around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Đo độ sâu giếng (hoặc độ cao):** thả hòn sỏi, đo thời gian đến khi nghe tiếng chạm. t = 2 s → s ≈ ½·9,8·2² ≈ 19,6 m (bỏ qua thời gian âm truyền lên, nên kết quả hơi lớn hơn thực tế).",
       "en": "**Measuring the depth of a well (or a height):** drop a stone and time it until you hear it land. t = 2 s → s ≈ ½ × 9.8 × 2² ≈ 19.6 m (we ignore the time for the sound to come back, so this is a little too big)."
      },
      {
       "vi": "**Nhảy dù:** khi chưa bung dù, người rơi nhanh dần; bung dù → lực cản lớn, rơi chậm lại và chạm đất an toàn – không còn là rơi tự do.",
       "en": "**Skydiving:** before the parachute opens, the skydiver speeds up; when it opens, air resistance is large, so they slow down and land safely – this is not free fall."
      },
      {
       "vi": "**Trên Mặt Trăng** (không có không khí), búa và lông chim thả cùng lúc chạm đất cùng lúc – đã được phi hành gia Apollo 15 (1971) làm thử.",
       "en": "**On the Moon** (no air), a hammer and a feather dropped together land together – an Apollo 15 astronaut tried it in 1971."
      },
      {
       "vi": "**An toàn:** vật rơi từ trên cao có vận tốc lớn khi chạm đất – không ném, thả đồ vật từ tầng cao.",
       "en": "**Safety:** an object falling from a great height hits the ground very fast – never throw or drop things from high floors."
      }
     ]
    }
   ],
   "giang": [
    [
     "You can measure the depth of a well with a stone and a stopwatch.",
     "Em có thể đo độ sâu giếng bằng một hòn sỏi và đồng hồ bấm giây."
    ],
    [
     "On the Moon there is no air, so a hammer and a feather fall together.",
     "Trên Mặt Trăng không có không khí nên búa và lông chim rơi cùng nhau."
    ]
   ],
   "hoiGV": [
    [
     "Why is it dangerous to drop things from a high floor?",
     "Vì sao thả đồ vật từ tầng cao là nguy hiểm?",
     "v² = 2gs: from 20 m, v ≈ 20 m/s (vận tốc chạm đất rất lớn)."
    ]
   ],
   "lenh": [
    [
     "Never drop things from a balcony.",
     "Không bao giờ thả đồ vật từ ban công."
    ]
   ],
   "tu": [
    [
     "well",
     "/wel/",
     "cái giếng"
    ],
    [
     "parachute",
     "/ˈpærəʃuːt/",
     "dù"
    ],
    [
     "astronaut",
     "/ˈæstrənɔːt/",
     "phi hành gia"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Phần thêm. Đã tính lại: ½·9,8·4 = 19,6 m; từ 20 m: v = √(2·9,8·20) ≈ 19,8 m/s. Sự kiện búa và lông chim trên Mặt Trăng do phi hành gia David Scott thực hiện trong chuyến Apollo 15 (1971)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: đo độ sâu giếng cạn",
    "en": "Period 1 · Activity 4. Application: measuring the depth of a dry well"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ Anh – Việt",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "free fall",
        "sự rơi tự do"
       ],
       [
        "air resistance (drag)",
        "lực cản không khí"
       ],
       [
        "vacuum tube",
        "ống chân không"
       ],
       [
        "acceleration of free fall",
        "gia tốc rơi tự do"
       ],
       [
        "latitude and altitude",
        "vĩ độ và độ cao"
       ],
       [
        "gravity",
        "trọng lực"
       ],
       [
        "vertical",
        "thẳng đứng"
       ],
       [
        "light gate",
        "cổng quang"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between free fall and falling in air?",
     "Rơi tự do khác rơi trong không khí thế nào?",
     "Free fall: gravity only; in air: gravity and air resistance."
    ]
   ],
   "lenh": [
    [
     "Read it aloud, please.",
     "Em đọc to nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Theo tài liệu tập huấn: đây là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp đầu là từ khoá của bảng từ vựng (slide 4): free fall, air resistance (drag), vacuum tube, acceleration of free fall, latitude and altitude."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: đo độ sâu giếng cạn",
    "en": "Period 1 · Activity 4. Application: measuring the depth of a dry well"
   },
   "tieu": {
    "vi": "Ôn tập: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Vật nặng luôn rơi nhanh hơn vật nhẹ.",
        "en": "Heavy objects always fall faster than light ones.",
        "dung": false,
        "giai": {
         "vi": "Sai. Trong chân không mọi vật rơi nhanh như nhau.",
         "en": "False. In a vacuum all objects fall at the same rate."
        }
       },
       {
        "vi": "Rơi tự do là chuyển động thẳng nhanh dần đều.",
        "en": "Free fall is uniformly accelerated linear motion.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Gia tốc rơi tự do như nhau ở mọi nơi trên Trái Đất.",
        "en": "g is the same everywhere on Earth.",
        "dung": false,
        "giai": {
         "vi": "Sai. g thay đổi theo vĩ độ và độ cao.",
         "en": "False. g changes with latitude and height."
        }
       },
       {
        "vi": "Người nhảy dù đã bung dù đang rơi tự do.",
        "en": "A skydiver with an open parachute is in free fall.",
        "dung": false,
        "giai": {
         "vi": "Sai. Lực cản không khí rất lớn.",
         "en": "False. Air resistance is very large."
        }
       },
       {
        "vi": "Vật rơi tự do có v² = 2gs.",
        "en": "For free fall, v² = 2gs.",
        "dung": true,
        "giai": {
         "vi": "Đúng (v₀ = 0, a = g).",
         "en": "True (v₀ = 0, a = g)."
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
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "câu phát biểu"
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: đo độ sâu giếng cạn",
    "en": "Period 1 · Activity 4. Application: measuring the depth of a dry well"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Rơi trong không khí: các vật rơi nhanh, chậm khác nhau do **lực cản không khí**.",
       "en": "In air, objects fall at different rates because of **air resistance**."
      },
      {
       "vi": "**Rơi tự do**: rơi chỉ dưới tác dụng của trọng lực; phương thẳng đứng, chiều từ trên xuống, nhanh dần đều.",
       "en": "**Free fall**: falling under gravity only; vertical, downwards, uniformly accelerated."
      },
      {
       "vi": "**v = gt; s = ½gt²; v² = 2gs**; g ≈ 9,8 m/s², thay đổi theo vĩ độ và độ cao.",
       "en": "**v = gt; s = ½gt²; v² = 2gs**; g ≈ 9.8 m/s², it changes with latitude and height."
      }
     ]
    },
    {
     "p": {
      "vi": "**Về nhà:**",
      "en": "**Homework:**"
     }
    },
    {
     "ds": [
      {
       "vi": "Thả rơi một vật từ độ cao 80 m (g = 10 m/s²). Tính thời gian rơi, vận tốc chạm đất và quãng đường rơi trong giây cuối. (Đáp số: 4 s; 40 m/s; 35 m)",
       "en": "An object is dropped from 80 m (g = 10 m/s²). Find the time of fall, the velocity on impact and the distance in the last second. (Answers: 4 s; 40 m/s; 35 m)"
      },
      {
       "vi": "Bài tập SGK: thả một vật rơi tự do, sau 3,1 s vật chạm đất (g = 9,8 m/s²). a) Tính độ cao thả vật và vận tốc khi chạm đất. b) Tính quãng đường vật rơi trong 0,5 s cuối. (Đáp số: 47,1 m; 30,4 m/s; 14,0 m)",
       "en": "Textbook exercise: an object falls freely and hits the ground after 3.1 s (g = 9.8 m/s²). a) Find the height and the velocity on impact. b) Find the distance it falls in the last 0.5 s. (Answers: 47.1 m; 30.4 m/s; 14.0 m)"
      },
      {
       "vi": "Quay video chậm hai vật (bi và tờ giấy) rơi; viết 3 câu so sánh với mô hình rơi tự do.",
       "en": "Film two falling objects (a marble and a sheet of paper) in slow motion; write 3 sentences comparing them with the free-fall model."
      },
      {
       "vi": "Đọc trước Bài 11. Thực hành: Đo gia tốc rơi tự do; chuẩn bị mẫu báo cáo.",
       "en": "Read Lesson 11. Practical: measuring free-fall acceleration; prepare the report form."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Free fall is falling under gravity only.",
     "Cùng tổng kết. Rơi tự do là rơi chỉ dưới tác dụng của trọng lực."
    ],
    [
     "Next lesson, we will measure g in the lab. Thank you, class!",
     "Bài sau chúng ta đo g trong phòng thực hành. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What are the three equations of free fall?",
     "Ba công thức rơi tự do là gì?",
     "v = gt; s = ½gt²; v² = 2gs."
    ]
   ],
   "lenh": [
    [
     "Write down your homework.",
     "Ghi bài tập về nhà."
    ],
    [
     "See you next lesson!",
     "Hẹn gặp lại buổi sau!"
    ]
   ],
   "tu": [
    [
     "on impact",
     "/ɒn ˈɪmpækt/",
     "lúc chạm đất"
    ],
    [
     "report form",
     "/rɪˈpɔːt fɔːm/",
     "mẫu báo cáo"
    ]
   ],
   "meo": "Bài về nhà đã tính lại: t = √(2·80/10) = 4 s; v = 40 m/s; giây cuối: 80 − ½·10·3² = 80 − 45 = 35 m. Bài SGK: s = ½·9,8·3,1² = 47,089 ≈ 47,1 m; v = 9,8·3,1 = 30,38 ≈ 30,4 m/s; 2,6 s đầu: ½·9,8·2,6² = 33,124 m → 0,5 s cuối: 47,089 − 33,124 = 13,965 ≈ 14,0 m. Trang bai/vl10-b10-roi-tu-do có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 11. Thực hành: Đo gia tốc rơi tự do.",
      "en": "See you in Lesson 11. Practical: measuring the acceleration of free fall."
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
