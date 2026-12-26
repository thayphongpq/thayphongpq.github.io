/* Bài giảng song ngữ – Bài 10. Sự rơi tự do – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai10.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng không lực cản: t = √(2s/9,78): s = 0,20; 0,40; 0,60; 0,80 m → t = 0,202; 0,286; 0,350; 0,404 s, g = 2s/t² = 9,78. Có lực cản (s = 0,80 m): bi thép 0,405 s (g đo 9,77), bóng bàn 0,412 s (g đo 9,44). Ví dụ 20 m, g = 9,8: t ≈ 2,0 s, v ≈ 20 m/s. Thước bắt: d = 0,20 m → t ≈ 0,20 s. Giếng: 2,0 s → h ≈ 19,6 m.
   Bài cũ vl10-bai10 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai10-moi",
 "tomTat": "../#/bai/bai-10-su-roi-tu-do",
 "tieuDe": {
  "vi": "Bài 10. Sự rơi tự do (khung Góc Lý Tin)",
  "en": "Lesson 10. Free fall (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 9 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một tờ giấy, một quyển sách, một viên bi; thước 30 cm (trò chơi đo thời gian phản xạ).",
     "en": "A sheet of paper, a book, a marble; a 30 cm ruler (reaction-time game)."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (có nút Xem 2D cho máy yếu).",
     "en": "Computer, TV or projector, speakers; Internet for the videos and the site's simulation (with a 2D view button for slow machines)."
    }
   ],
   "hs": [
    {
     "vi": "SGK, vở, máy tính cầm tay; mỗi nhóm một điện thoại hoặc máy tính có bảng tính nếu có thể.",
     "en": "Textbook, notebook, calculator; one phone or computer with a spreadsheet per group if possible."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò: vật nặng có rơi nhanh hơn?",
     "en": "Spark curiosity: do heavy objects fall faster?"
    },
    "noiDung": {
     "vi": "Video buồng chân không của BBC; câu hỏi dự đoán.",
     "en": "BBC vacuum-chamber video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video (hoặc làm thí nghiệm), nêu câu hỏi, yêu cầu nhóm dự đoán.",
      "en": "T sets the task (slides 1–6): show the video (or do the demo), ask the question and ask groups to predict.",
      "noi": [
       [
        "Watch carefully. What do you notice?",
        "Quan sát kĩ. Các em thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS quan sát, thảo luận nhóm 1 phút, ghi dự đoán vào phiếu.",
      "en": "Ss observe, discuss in groups for 1 minute and write a prediction.",
      "noi": [
       [
        "Discuss in your group for one minute.",
        "Thảo luận nhóm một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán và lí do.",
      "en": "2–3 groups give their prediction and reason.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên bảng, chưa kết luận đúng sai.",
      "en": "T writes the predictions on the board without judging.",
      "noi": [
       [
        "We will check your predictions with data.",
        "Ta sẽ kiểm tra dự đoán bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Khám phá: thí nghiệm thật và đo trên mô phỏng của trang",
     "en": "Explore: a real experiment and measuring on the site's simulation"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Đo thời gian rơi ở các độ cao, có và không có lực cản.",
     "en": "Time falls from several heights, with and without air resistance."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-roi-tu-do; bảng số liệu.",
     "en": "Simulation vl10-roi-tu-do; data table."
    },
    "sanPham": {
     "vi": "Bảng 4 lần đo và so sánh bi thép, bóng bàn.",
     "en": "A table of 4 trials and a steel ball versus table-tennis ball comparison."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn cách đặt thông số trên mô phỏng, đọc dụng cụ, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to set the simulation, read the instruments and record.",
      "noi": [
       [
        "Change one quantity at a time.",
        "Mỗi lần chỉ đổi một đại lượng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo trên máy hoặc theo màn chiếu, ghi bảng số liệu.",
      "en": "Groups measure on a device or from the screen and fill in the table.",
      "noi": [
       [
        "Record your readings, please.",
        "Các em ghi số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm khác so sánh.",
      "en": "One group reads its table; the others compare.",
      "noi": [
       [
        "Our reading is…",
        "Số đo của nhóm em là…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy luật thấy được từ bảng số liệu.",
      "en": "T points out the pattern in the data.",
      "noi": [
       [
        "What pattern do you see?",
        "Các em thấy quy luật gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Xử lí số liệu bằng công cụ số",
     "en": "Analyse the data with digital tools"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Tính g, đánh giá sai số và ảnh hưởng của lực cản.",
     "en": "Work out g and judge uncertainty and air resistance."
    },
    "noiDung": {
     "vi": "Bảng tính g = 2s/t²; câu hỏi sai số.",
     "en": "Spreadsheet g = 2s/t²; uncertainty question."
    },
    "sanPham": {
     "vi": "Giá trị g ≈ 9,8 m/s².",
     "en": "g ≈ 9.8 m/s²."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập số liệu vào bảng tính, tính đại lượng dẫn xuất, vẽ đồ thị; nêu câu hỏi sai số.",
      "en": "T sets the task (slides 9–9): ask Ss to enter data in a spreadsheet, calculate, plot and answer the uncertainty question.",
      "noi": [
       [
        "Enter your data in the spreadsheet.",
        "Nhập số liệu vào bảng tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy (hoặc giấy kẻ ô, máy tính cầm tay).",
      "en": "Groups work on a device (or graph paper and a calculator).",
      "noi": [
       [
        "Add a trendline.",
        "Thêm đường xu hướng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày đồ thị, kết quả và đánh giá sai số.",
      "en": "Groups present the graph, the result and the uncertainty.",
      "noi": [
       [
        "Within the uncertainty, the result is the same.",
        "Trong phạm vi sai số, kết quả như nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kết luận đúng trong phạm vi sai số.",
      "en": "T concludes: the result holds within the uncertainty.",
      "noi": [
       [
        "Real data always scatter a little.",
        "Số liệu thật luôn dao động một chút."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: sự rơi tự do và gia tốc rơi tự do",
     "en": "Explain: free fall and the acceleration of free fall"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phát biểu đặc điểm rơi tự do và công thức song ngữ.",
     "en": "State the features and formulas of free fall in both languages."
    },
    "noiDung": {
     "vi": "s = gt²/2, v = gt, g ≈ 9,8 m/s²; ví dụ 20 m.",
     "en": "s = gt²/2, v = gt, g ≈ 9.8 m/s²; the 20 m example."
    },
    "sanPham": {
     "vi": "Vở ghi và lời giải ví dụ.",
     "en": "Notes and the worked example."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói lại bằng tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say it in English with your partner.",
        "Nói bằng tiếng Anh với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu bằng tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Who can solve this on the board?",
        "Ai lên bảng giải bài này?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức, nhắc lại dự đoán ở bước 1.",
      "en": "T sums up and returns to the step 1 predictions.",
      "noi": [
       [
        "Always check the units.",
        "Luôn kiểm tra đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "AI và phản biện",
     "en": "Evaluate with AI"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phản biện nhận định sai của AI về vật nặng rơi nhanh hơn.",
     "en": "Question an AI claim that heavy objects fall faster."
    },
    "noiDung": {
     "vi": "Nhận định AI và số liệu mô phỏng.",
     "en": "The AI claim and simulation data."
    },
    "sanPham": {
     "vi": "Lời giải thích đúng kèm số liệu.",
     "en": "A correct explanation backed by data."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI answer and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời này đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm chứng bằng mô phỏng hoặc thí nghiệm, viết câu lệnh mới.",
      "en": "Groups find the mistake, check it on the simulation or by experiment and write a new prompt.",
      "noi": [
       [
        "How can we check it?",
        "Ta kiểm chứng bằng cách nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và đọc câu lệnh của mình.",
      "en": "Groups name the mistake and read their prompt.",
      "noi": [
       [
        "The AI made a mistake here.",
        "AI sai ở chỗ này."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI có thể sai, luôn kiểm chứng bằng kiến thức và số liệu.",
      "en": "T concludes: AI can be wrong, so always check it with physics and data.",
      "noi": [
       [
        "We check AI with data.",
        "Ta kiểm tra AI bằng số liệu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Vận dụng, luyện tập, củng cố",
     "en": "Apply, practise and review"
    },
    "slide": [
     13,
     17
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng đo thời gian phản xạ; củng cố từ vựng.",
     "en": "Practise and apply to reaction time; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, trò bắt thước, ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, ruler-catch game, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice questions, the application, the card game and the exit ticket.",
      "noi": [
       [
        "Try these questions on your own first.",
        "Tự làm các câu này trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân rồi thảo luận cặp; chơi ghép thẻ theo đội.",
      "en": "Ss work alone, then discuss in pairs; play the matching game in teams.",
      "noi": [
       [
        "Discuss your answer with your partner.",
        "Trao đổi đáp án với bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, đội báo điểm, nộp phiếu ra lớp.",
      "en": "Ss answer, teams report scores and hand in exit tickets.",
      "noi": [
       [
        "Which team has the most points?",
        "Đội nào nhiều điểm nhất?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao đề tự luyện trên Góc Lý Tin.",
      "en": "T gives feedback and sets the practice test on Góc Lý Tin.",
      "noi": [
       [
        "Hand in your exit ticket, please.",
        "Nộp phiếu ra lớp nhé."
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
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Buồng chân không thật → đo thời gian rơi trên mô phỏng → tự tìm g → kiểm chứng, phản biện cùng AI",
      "en": "A real vacuum chamber → time falling objects on the simulation → find g yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 1 tiết (45 phút)",
      "en": "Time: 1 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Does a heavy ball fall faster than a feather?",
     "Chào cả lớp. Quả bóng nặng có rơi nhanh hơn chiếc lông không?"
    ]
   ],
   "lenh": [
    [
     "Sit in your groups of four, please.",
     "Các em ngồi theo nhóm bốn người."
    ]
   ],
   "tu": [
    [
     "free fall",
     "/ˌfriː ˈfɔːl/",
     "sự rơi tự do"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-roi-tu-do (g = 9,78 m/s², đồng hồ đo thời gian có sai số ± 0,002 s; bật lực cản không khí thì giải phương trình m·dv/dt = mg − kv²). Bài 1 tiết nên các bước làm gọn. Bài cũ (vl10-bai10) vẫn giữ để so sánh."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Hôm nay em sẽ…",
    "en": "Today you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Mô tả** sự rơi tự do: vật rơi chỉ dưới tác dụng của trọng lực, mọi vật rơi nhanh như nhau.",
       "en": "**Describe** free fall: objects falling under gravity alone all fall at the same rate."
      },
      {
       "vi": "**Đo thời gian rơi trên mô phỏng**, tính g = 2s/t² bằng bảng tính.",
       "en": "**Time falling objects on the simulation** and work out g = 2s/t² in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức s = gt²/2, v = gt.",
       "en": "**State s = gt²/2 and v = gt in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một nhận định do AI viết** bằng số liệu đo được.",
       "en": "**Judge a claim written by AI** with measured data."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Khởi động",
         "en": "1. Engage"
        },
        {
         "vi": "Xem buồng chân không thật; dự đoán",
         "en": "Watch a real vacuum chamber; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo thời gian rơi trên mô phỏng",
         "en": "Time the fall on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: g = 2s/t²",
         "en": "Spreadsheet: g = 2s/t²"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Sự rơi tự do song ngữ",
         "en": "Free fall in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa nhận định sai của AI",
         "en": "Correct an AI claim"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, đo thời gian phản xạ",
         "en": "Practice test with solutions on the site, reaction time"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "There are six steps today. Look at the table.",
     "Hôm nay có sáu bước. Các em xem bảng."
    ]
   ],
   "meo": "Cho học sinh chụp bảng 6 bước để tự theo dõi tiến độ nhóm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số · AI · Song ngữ",
    "en": "Digital skills · AI · Bilingual"
   },
   "tieu": {
    "vi": "Năng lực em rèn trong bài",
    "en": "Skills you practise today"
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
    },
    {
     "p": {
      "vi": "Song ngữ: đọc từ khoá, nói mẫu câu, viết kết luận bằng tiếng Anh.",
      "en": "Bilingual: read the key words, say the model sentences, write the conclusion in English."
     }
    }
   ],
   "giang": [
    [
     "You will use digital tools and check AI, not just copy it.",
     "Các em sẽ dùng công cụ số và kiểm tra AI, không chép lại AI."
    ]
   ],
   "meo": "Mã năng lực số, AI giữ theo Phụ lục III của tổ, như bài cũ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ khoá của bài",
    "en": "Key words"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word"
       },
       {
        "vi": "Phiên âm",
        "en": "Pronunciation"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "free fall",
         "en": "free fall"
        },
        {
         "vi": "/ˌfriː ˈfɔːl/",
         "en": "/ˌfriː ˈfɔːl/"
        },
        {
         "vi": "sự rơi tự do",
         "en": "sự rơi tự do"
        }
       ],
       [
        {
         "vi": "air resistance (drag)",
         "en": "air resistance (drag)"
        },
        {
         "vi": "/eə rɪˈzɪstəns/ · /dræɡ/",
         "en": "/eə rɪˈzɪstəns/ · /dræɡ/"
        },
        {
         "vi": "lực cản không khí",
         "en": "lực cản không khí"
        }
       ],
       [
        {
         "vi": "vacuum tube",
         "en": "vacuum tube"
        },
        {
         "vi": "/ˈvækjuːm tjuːb/",
         "en": "/ˈvækjuːm tjuːb/"
        },
        {
         "vi": "ống chân không",
         "en": "ống chân không"
        }
       ],
       [
        {
         "vi": "acceleration of free fall",
         "en": "acceleration of free fall"
        },
        {
         "vi": "/əkˌseləˈreɪʃn əv ˌfriː ˈfɔːl/",
         "en": "/əkˌseləˈreɪʃn əv ˌfriː ˈfɔːl/"
        },
        {
         "vi": "gia tốc rơi tự do",
         "en": "gia tốc rơi tự do"
        }
       ],
       [
        {
         "vi": "vertically downward",
         "en": "vertically downward"
        },
        {
         "vi": "/ˈvɜːtɪkli ˈdaʊnwəd/",
         "en": "/ˈvɜːtɪkli ˈdaʊnwəd/"
        },
        {
         "vi": "theo phương thẳng đứng, chiều từ trên xuống",
         "en": "theo phương thẳng đứng, chiều từ trên xuống"
        }
       ],
       [
        {
         "vi": "plumb line",
         "en": "plumb line"
        },
        {
         "vi": "/ˈplʌm laɪn/",
         "en": "/ˈplʌm laɪn/"
        },
        {
         "vi": "dây dọi",
         "en": "dây dọi"
        }
       ],
       [
        {
         "vi": "stroboscopic photograph",
         "en": "stroboscopic photograph"
        },
        {
         "vi": "/ˌstrəʊbəˈskɒpɪk ˈfəʊtəɡrɑːf/",
         "en": "/ˌstrəʊbəˈskɒpɪk ˈfəʊtəɡrɑːf/"
        },
        {
         "vi": "ảnh chụp hoạt nghiệm",
         "en": "ảnh chụp hoạt nghiệm"
        }
       ],
       [
        {
         "vi": "latitude and altitude",
         "en": "latitude and altitude"
        },
        {
         "vi": "/ˈlætɪtjuːd/ · /ˈæltɪtjuːd/",
         "en": "/ˈlætɪtjuːd/ · /ˈæltɪtjuːd/"
        },
        {
         "vi": "vĩ độ và độ cao",
         "en": "vĩ độ và độ cao"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and repeat the key words.",
     "Nghe và nhắc lại các từ khoá."
    ]
   ],
   "tu": [
    [
     "free fall",
     "/ˌfriː ˈfɔːl/",
     "sự rơi tự do"
    ],
    [
     "air resistance (drag)",
     "/eə rɪˈzɪstəns/ · /dræɡ/",
     "lực cản không khí"
    ],
    [
     "vacuum tube",
     "/ˈvækjuːm tjuːb/",
     "ống chân không"
    ],
    [
     "acceleration of free fall",
     "/əkˌseləˈreɪʃn əv ˌfriː ˈfɔːl/",
     "gia tốc rơi tự do"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: quả bóng bowling và lông vũ",
    "en": "Real experiment: a bowling ball and feathers"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Bóng bowling và lông vũ rơi trong buồng chân không lớn nhất thế giới",
       "en": "A bowling ball and feathers in the world's largest vacuum chamber"
      },
      "yt": "E43-CfukEgs",
      "nguon": "YouTube – kênh BBC (Human Universe, Brian Cox), miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Xem lần thả thứ nhất (có không khí) và lần thứ hai (đã hút hết không khí).",
        "en": "Watch the first drop (with air) and the second drop (air pumped out)."
       },
       {
        "vi": "Lần nào lông vũ và quả bóng chạm đất cùng lúc?",
        "en": "In which drop do the feathers and the ball land together?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi không còn không khí, quả bóng nặng và lông vũ nhẹ",
       "en": "With no air, the heavy ball and the light feathers"
      },
      "chon": [
       {
        "vi": "rơi nhanh như nhau.",
        "en": "fall at the same rate."
       },
       {
        "vi": "bóng rơi nhanh hơn nhiều.",
        "en": "the ball falls much faster."
       },
       {
        "vi": "lông vũ rơi nhanh hơn.",
        "en": "the feathers fall faster."
       },
       {
        "vi": "không rơi.",
        "en": "do not fall."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không có lực cản, mọi vật rơi như nhau. Hôm nay ta đo gia tốc chung ấy.",
       "en": "Without air resistance, everything falls the same way. Today we measure that common acceleration."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the feathers in the second drop.",
     "Các em xem lông vũ ở lần thả thứ hai."
    ]
   ],
   "meo": "Làm nhanh: thả tờ giấy phẳng và quyển sách cùng lúc, rồi đặt tờ giấy lên trên quyển sách và thả."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Dự đoán của nhóm em",
    "en": "Your group's prediction"
   },
   "khoi": [
    {
     "p": {
      "vi": "Rơi tự do từ độ cao gấp 4 lần thì thời gian rơi",
      "en": "Falling freely from 4 times the height, the fall time"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp 4 lần.",
       "en": "A. is 4 times longer."
      },
      {
       "vi": "B. gấp 2 lần.",
       "en": "B. is 2 times longer."
      },
      {
       "vi": "C. không đổi.",
       "en": "C. stays the same."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "meo": "Đáp án B (s tỉ lệ với t²)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo thời gian rơi trên mô phỏng",
    "en": "Time the fall on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Rơi tự do – đo gia tốc rơi tự do (mô phỏng của Góc Lý Tin)",
       "en": "Free fall – measuring g (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-roi-tu-do.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
   ],
   "giang": [
    [
     "Drop the ball and read the timer.",
     "Thả bi và đọc đồng hồ."
    ]
   ],
   "lenh": [
    [
     "Record four readings, please.",
     "Các em ghi bốn số đo."
    ]
   ],
   "meo": "Mô phỏng có sai số đồng hồ ± 0,002 s như đồng hồ hiện số thật."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Bảng số liệu của nhóm",
    "en": "Your group's data table"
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
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "g = 2s/t² (m/s²)",
        "en": "g = 2s/t² (m/s²)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,20",
         "en": "0.20"
        },
        {
         "vi": "0,202",
         "en": "0.202"
        },
        {
         "vi": "9,80",
         "en": "9.80"
        }
       ],
       [
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "0,286",
         "en": "0.286"
        },
        {
         "vi": "9,78",
         "en": "9.78"
        }
       ],
       [
        {
         "vi": "0,60",
         "en": "0.60"
        },
        {
         "vi": "0,350",
         "en": "0.350"
        },
        {
         "vi": "9,80",
         "en": "9.80"
        }
       ],
       [
        {
         "vi": "0,80",
         "en": "0.80"
        },
        {
         "vi": "0,404",
         "en": "0.404"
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
      "vi": "Có lực cản, s = 0,80 m: bi thép 0,405 s; bóng bàn 0,412 s.",
      "en": "With air resistance, s = 0.80 m: steel ball 0.405 s; table-tennis ball 0.412 s."
     }
    }
   ],
   "giang": [
    [
     "When the height is four times larger, the time doubles.",
     "Độ cao gấp bốn thì thời gian gấp đôi."
    ]
   ],
   "meo": "Kiểm tra dự đoán: 0,20 m → 0,80 m (gấp 4), t từ 0,202 lên 0,404 s (gấp 2)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính g bằng bảng tính",
    "en": "Work out g in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập s, t vào bảng tính; cột g = 2*s/t^2; tính trung bình.",
       "en": "Enter s and t; column g = 2*s/t^2; take the mean."
      },
      {
       "vi": "Vẽ s theo t²: có phải đường thẳng qua gốc? Hệ số góc bằng g/2.",
       "en": "Plot s against t²: a straight line through the origin? The gradient is g/2."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Sai số đồng hồ ± 0,002 s. Ở s = 0,20 m (t ≈ 0,2 s) sai số tỉ đối của g khoảng",
       "en": "The timer uncertainty is ± 0.002 s. At s = 0.20 m (t ≈ 0.2 s) the relative uncertainty in g is about"
      },
      "chon": [
       {
        "vi": "2 %, vì g tỉ lệ 1/t² nên sai số t nhân đôi.",
        "en": "2 %, because g goes as 1/t² so the timing error counts twice."
       },
       {
        "vi": "0,1 %.",
        "en": "0.1 %."
       },
       {
        "vi": "20 %.",
        "en": "20 %."
       },
       {
        "vi": "0 %.",
        "en": "0 %."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "0,002/0,2 = 1 % cho t, nhân 2 cho t² → khoảng 2 %. Thả từ cao hơn thì sai số nhỏ hơn.",
       "en": "0.002/0.2 = 1 % for t, doubled for t² → about 2 %. Dropping from higher gives a smaller uncertainty."
      }
     }
    }
   ],
   "giang": [
    [
     "Drop from a greater height to get a more accurate g.",
     "Thả từ cao hơn để g chính xác hơn."
    ]
   ],
   "meo": "Năng lực số: công thức bảng tính, đánh giá sai số."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Sự rơi tự do",
    "en": "Free fall"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Rơi tự do là chuyển động chỉ dưới tác dụng của trọng lực; là chuyển động thẳng nhanh dần đều theo phương thẳng đứng, chiều từ trên xuống.",
       "en": "Free fall is motion under gravity alone; it is uniformly accelerated, vertically downward."
      },
      {
       "vi": "Thả không vận tốc đầu: v = gt; s = gt²/2; g ≈ 9,8 m/s² (thay đổi theo vĩ độ, độ cao).",
       "en": "Dropped from rest: v = gt; s = gt²/2; g ≈ 9.8 m/s² (varies with latitude and altitude)."
      }
     ]
    },
    {
     "p": {
      "vi": "Trong không khí, vật nhẹ, to (lông, bóng bàn) chịu lực cản đáng kể nên rơi chậm hơn; vật nặng, nhỏ rơi gần như tự do.",
      "en": "In air, light, large objects (feathers, table-tennis balls) feel noticeable drag and fall more slowly; heavy, small objects fall almost freely."
     }
    }
   ],
   "giang": [
    [
     "All objects fall with the same acceleration if there is no air resistance.",
     "Mọi vật rơi với cùng gia tốc khi không có lực cản."
    ]
   ],
   "tu": [
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "lực cản không khí"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1: đáp án B."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Ví dụ mẫu",
    "en": "Worked example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thả một viên bi từ độ cao 20 m (bỏ qua lực cản, g = 9,8 m/s²). Tính thời gian rơi và tốc độ khi chạm đất.",
      "en": "A marble is dropped from 20 m (no drag, g = 9.8 m/s²). Find the fall time and the landing speed."
     }
    },
    {
     "ds": [
      {
       "vi": "t = √(2s/g) = √(40/9,8) ≈ 2,0 s.",
       "en": "t = √(2s/g) = √(40/9.8) ≈ 2.0 s."
      },
      {
       "vi": "v = gt ≈ 9,8 · 2,02 ≈ 20 m/s.",
       "en": "v = gt ≈ 9.8 × 2.02 ≈ 20 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "First find the time, then the speed.",
     "Tìm thời gian trước, rồi tốc độ."
    ]
   ]
  },
  {
   "phut": 4,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Nhận định này của AI đúng hay sai?",
    "en": "Is this AI claim right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chatbot viết: “Viên bi thép 16,5 g nặng gấp 6 lần quả bóng bàn 2,7 g nên rơi nhanh gấp 6 lần.”",
      "en": "A chatbot wrote: “The 16.5 g steel ball is 6 times heavier than the 2.7 g table-tennis ball, so it falls 6 times faster.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Số liệu mô phỏng (s = 0,80 m, có lực cản): bi 0,405 s, bóng bàn 0,412 s. Kết luận?",
       "en": "Simulation data (s = 0.80 m, with drag): ball 0.405 s, table-tennis ball 0.412 s. Conclusion?"
      },
      "chon": [
       {
        "vi": "AI sai: hai vật rơi gần như nhau, chỉ lệch khoảng 2 % do lực cản.",
        "en": "The AI is wrong: they fall almost together, only about 2 % apart because of drag."
       },
       {
        "vi": "AI đúng.",
        "en": "The AI is right."
       },
       {
        "vi": "Bóng bàn rơi nhanh hơn.",
        "en": "The table-tennis ball is faster."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khối lượng không quyết định tốc độ rơi; khác biệt nhỏ là do lực cản không khí tác dụng lên quả bóng nhẹ, to.",
       "en": "Mass does not set the falling rate; the small difference comes from air drag on the light, large ball."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the AI with your own measurements.",
     "Kiểm tra AI bằng số đo của chính mình."
    ]
   ],
   "meo": "AI có thể lặp lại quan niệm sai của Aristotle."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "6. Luyện tập · Practise",
    "en": "6. Practise"
   },
   "tieu": {
    "vi": "Luyện tập nhanh",
    "en": "Quick practice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Một vật rơi tự do (g = 9,8 m/s²) sau 3,0 s có tốc độ",
       "en": "After 3.0 s of free fall (g = 9.8 m/s²) an object's speed is"
      },
      "chon": [
       {
        "vi": "29 m/s.",
        "en": "29 m/s."
       },
       {
        "vi": "44 m/s.",
        "en": "44 m/s."
       },
       {
        "vi": "9,8 m/s.",
        "en": "9.8 m/s."
       },
       {
        "vi": "3,3 m/s.",
        "en": "3.3 m/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = gt = 9,8 · 3,0 ≈ 29 m/s.",
       "en": "v = gt = 9.8 × 3.0 ≈ 29 m/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 10 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 10 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try this on your own first.",
     "Tự làm câu này trước."
    ]
   ]
  },
  {
   "phut": 3,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Đo thời gian phản xạ bằng thước",
    "en": "Measure your reaction time with a ruler"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bạn A giữ thước 30 cm thẳng đứng, bạn B để tay ở vạch 0. A thả không báo trước, B bắt thước.",
       "en": "A holds a 30 cm ruler upright; B's fingers wait at the 0 mark. A lets go without warning and B catches it."
      },
      {
       "vi": "Đọc quãng đường rơi d. Thời gian phản xạ t = √(2d/g). Ví dụ d = 20 cm → t ≈ 0,20 s.",
       "en": "Read the distance d. Reaction time t = √(2d/g). Example: d = 20 cm → t ≈ 0.20 s."
      },
      {
       "vi": "Ngoài đời: thả hòn đá xuống giếng, nghe tiếng sau 2,0 s → giếng sâu khoảng 19,6 m (bỏ qua thời gian âm truyền lên).",
       "en": "In real life: drop a stone down a well and hear it after 2.0 s → the well is about 19.6 m deep (ignoring the time for sound)."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Catch the ruler as fast as you can.",
     "Bắt thước nhanh nhất có thể."
    ]
   ],
   "meo": "Nhắc an toàn giao thông: 0,2 s phản xạ, xe 50 km/h đã đi gần 3 m."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Trò chơi · Game",
    "en": "Game"
   },
   "tieu": {
    "vi": "Ghép thẻ Anh – Việt",
    "en": "Match the cards"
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
        "vertically downward",
        "theo phương thẳng đứng, chiều từ trên xuống"
       ],
       [
        "plumb line",
        "dây dọi"
       ],
       [
        "stroboscopic photograph",
        "ảnh chụp hoạt nghiệm"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match each English word with its Vietnamese meaning.",
     "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."
    ]
   ],
   "meo": "Đội trả lời bằng tiếng Anh được 2 điểm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Phiếu ra lớp · Exit ticket",
    "en": "Exit ticket"
   },
   "tieu": {
    "vi": "Trước khi ra về",
    "en": "Before you leave"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Viết công thức quãng đường rơi tự do và nói bằng tiếng Anh.",
       "en": "Write the free-fall distance formula and say it in English."
      },
      {
       "vi": "Vì sao lông vũ rơi chậm trong không khí?",
       "en": "Why does a feather fall slowly in air?"
      },
      {
       "vi": "Rơi tự do 1,0 s (g = 10 m/s²) được bao xa?",
       "en": "How far does an object fall freely in 1.0 s (g = 10 m/s²)?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: s = 10 · 1²/2 = 5,0 m.",
      "en": "Answer to question 3: s = 10 × 1²/2 = 5.0 m."
     }
    }
   ],
   "giang": [
    [
     "Answer the questions on your exit ticket.",
     "Trả lời các câu trên phiếu ra lớp."
    ]
   ],
   "meo": "Thu phiếu, đọc nhanh để biết lớp còn vướng chỗ nào."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bài sau: thực hành đo gia tốc rơi tự do. Về nhà làm đề tự luyện Bài 10 trên Góc Lý Tin.",
      "en": "Next lesson: measuring g in the lab. At home, do the Lesson 10 practice test on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Thank you, class. See you next time.",
     "Cảm ơn cả lớp. Hẹn gặp lại."
    ]
   ]
  }
 ]
};
