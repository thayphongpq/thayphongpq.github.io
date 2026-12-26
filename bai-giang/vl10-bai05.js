/* Bài giảng song ngữ – Vật lí 10 – Bài 5. Tốc độ và vận tốc
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 5 Tốc độ và vận tốc.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     mọi đề bài lấy đúng chữ trong PowerPoint, mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 4;
     năng lực số 1.3.NC1b, 3.2.NC1a, 5.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b05-toc-do-van-toc.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: tự vẽ trong thư mục vl10-bai05/ (sơ đồ minh hoạ, không phải hình SGK); toc-ke.svg và cong-van-toc.svg là bản sao
   song ngữ, đã sửa lỗi bố cục của ../bai/hinh/vl10-b05-toc-ke.svg và ../bai/hinh/vl10-b05-cong-van-toc.svg.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Bảng 5.1 (100 m 9,98 s; 200 m 19,94 s; 400 m 43,45 s) và Bảng 5.2 (100 m nữ: 11,64 s; 11,56 s; 11,54 s) lấy theo
     lời giải SGK trên vietjack.com và loigiaihay.com (PowerPoint mất số liệu) → đối chiếu lại với SGK in.
   - Hình 5.1 (ngã tư) và Hình 5.2 (lộ trình ABC) của SGK được vẽ lại; nhãn điểm ở hình ngã tư có thể khác SGK
     (ở đây điểm E nằm phía Bắc, cách ngã tư 1,5 km – khớp đáp án "E" của PowerPoint).
   - Ô chữ khởi động: PowerPoint là ô chữ tiếng Việt 6 câu ôn Bài 4; ở đây chuyển sang tiếng Anh, thêm 2 hàng
     (DISTANCE, SYSTEM) để đủ 8 chữ của từ khoá VELOCITY.
   - Kí hiệu v_tb (tốc độ trung bình), v_t (vận tốc tức thời) theo cách viết thông dụng; nếu SGK in khác, sửa theo SGK.
   Rà soát 13/12/2026: thay số liệu minh hoạ ở slide 6, 8 bằng số liệu Bảng 5.1, 5.2 SGK (tính lại mọi phép tính);
   thay 2 hình dùng chung bằng bản sao song ngữ đã sửa (tốc kế: số 0/120 bị khuất, kim đè số 60, chú thích tràn khung;
   cộng vận tốc: nhãn đè mũi tên, trường hợp vuông góc vẽ theo quy tắc hình bình hành); bỏ kí tự ∝, ⊥ không hiển thị
   trong 2 hình; "size" → "magnitude"; thêm đáp án mẫu cho câu hỏi hộp quà; làm rõ câu hỏi trung bình cộng ở slide 24.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Chỉnh phút: Tiết 1 – slide 2 (2→1), 3 (2→1), 5 ô chữ (5→3); Tiết 2 đang 66 phút → 45 phút: slide 20 (Bài 2 máy bay), 24 (con kiến – người bơi),
     25 (xe A–B–C), 27 (vận dụng) chuyển thành phần thêm (them: true), slide 26 hộp quà (6→4). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (19'), HĐ2.2. (19'), HĐ2.3. (22'), HĐ3. (14'), HĐ4. (9'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai05",
 "tomTat": "../#/bai/bai-5-toc-do-va-van-toc",
 "tieuDe": {
  "vi": "Bài 5. Tốc độ và vận tốc",
  "en": "Lesson 5. Speed and velocity"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 4 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng và video.",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the simulation and the video."
    },
    {
     "vi": "Phiếu học tập số 1, số 2; bảng phụ vẽ trục Ox và ngã tư (Hình 5.1).",
     "en": "Worksheets 1 and 2; a board with an Ox axis and the crossroads (Figure 5.1)."
    },
    {
     "vi": "Thước dây 10 m, đồng hồ bấm giây hoặc điện thoại có camera cho hoạt động đo tốc độ đi bộ.",
     "en": "A 10 m tape measure, a stopwatch or a phone camera for the walking-speed activity."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 4 (độ dịch chuyển, quãng đường đi được); mỗi nhóm một điện thoại có bảng tính (Excel/Google Trang tính).",
     "en": "Review Lesson 4 (displacement, distance travelled); one phone with a spreadsheet app per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương Động học – Động lực học (Project 1: Master of Motion – The Physics of Road Safety). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 1: Master of Motion – The Physics of Road Safety). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "average speed",
     "am": "/ˈævərɪdʒ spiːd/",
     "nghia": "tốc độ trung bình",
     "cau": "A car travels 180 km in 3 hours, so its average speed is 60 km/h."
    },
    {
     "tu": "instantaneous speed",
     "am": "/ˌɪnstənˈteɪniəs spiːd/",
     "nghia": "tốc độ tức thời",
     "cau": "Traffic police use a radar gun to check a vehicle's instantaneous speed."
    },
    {
     "tu": "velocity",
     "am": "/vəˈlɒsəti/",
     "nghia": "vận tốc",
     "cau": "An aircraft can have a speed of 200 m/s and a velocity of 200 m/s due north."
    },
    {
     "tu": "average velocity",
     "am": "/ˈævərɪdʒ vəˈlɒsəti/",
     "nghia": "vận tốc trung bình",
     "cau": "An object completing one full circuit of a circular track has zero average velocity because its displacement is zero."
    },
    {
     "tu": "instantaneous velocity",
     "am": "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
     "nghia": "vận tốc tức thời",
     "cau": "At a particular instant, a car is travelling east at 20 m/s, so its instantaneous velocity is 20 m/s east."
    },
    {
     "tu": "vector addition",
     "am": "/ˈvektər əˈdɪʃn/",
     "nghia": "phép cộng vectơ",
     "cau": "Vector addition is used to combine two velocities that act in different directions into a single resultant velocity."
    },
    {
     "tu": "vector addition of velocities",
     "am": "/ˈvektər əˈdɪʃn əv vəˈlɒsətiz/",
     "nghia": "tổng hợp vận tốc",
     "cau": "When a boat moves across a flowing river, vector addition of velocities is used to determine its velocity relative to the riverbank."
    },
    {
     "tu": "relative to",
     "am": "/ˈrelətɪv tə/",
     "nghia": "tương đối so với / so với",
     "cau": "A passenger's velocity relative to the train is different from their velocity relative to the ground."
    },
    {
     "tu": "speedometer",
     "am": "/spiːˈdɒmɪtə(r)/",
     "nghia": "đồng hồ tốc độ (tốc kế)",
     "cau": "A speedometer shows the instantaneous speed of a moving car."
    },
    {
     "tu": "same direction / opposite direction",
     "am": "/seɪm dəˈrekʃn/ · /ˈɒpəzɪt dəˈrekʃn/",
     "nghia": "cùng chiều / ngược chiều",
     "cau": "Two velocities in the same direction can be added directly, whereas velocities in opposite directions are combined by subtraction."
    },
    {
     "tu": "convert … from (unit) to (unit)",
     "am": "/kənˈvɜːt frəm … tə …/",
     "nghia": "đổi … từ (đơn vị) sang (đơn vị)",
     "cau": "Convert the speed from kilometres per hour to metres per second before using the formula."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "Average speed is the total distance travelled divided by the total time taken.",
       "Average velocity is the displacement divided by the time taken."
      ]
     },
     {
      "chucNang": {
       "vi": "Đổi đơn vị, tính toán, nêu kết quả",
       "en": "Converting units, calculating and giving a result"
      },
      "mau": [
       "First, convert 72 kilometres per hour to metres per second: it is 20 metres per second.",
       "The average speed of the swimmer is about 1.8 metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả chuyển động tương đối",
       "en": "Describing relative motion"
      },
      "mau": [
       "The velocity of the passenger relative to the train is 2 metres per second.",
       "Relative to the ground, the passenger moves at 22 metres per second in the direction of the train."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, đánh giá một nhận định",
       "en": "Comparing and evaluating a claim"
      },
      "mau": [
       "Speed is a scalar, whereas velocity is a vector.",
       "The claim is not necessarily correct because the displacement is smaller than the distance."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi đánh vần từ trong ô chữ, đọc kết quả có đơn vị (“minus eighty kilometres per hour”), trình bày bài cộng vận tốc, đọc to công thức v⃗₁₃ = v⃗₁₂ + v⃗₂₃ trong trò chơi hộp quà và chỉ ra lỗi trong câu trả lời của AI.",
     "en": "Ss produce English when they spell the crossword words, read results with units (“minus eighty kilometres per hour”), present velocity addition problems, read v⃗₁₃ = v⃗₁₂ + v⃗₂₃ aloud in the mystery-box game and point out the mistakes in the AI answer."
    }
   },
   "c4": {
    "content": {
     "vi": "Tốc độ trung bình v = s/t, tốc độ tức thời (tốc kế); vận tốc trung bình v⃗ = d⃗/t, vận tốc tức thời; tốc độ là đại lượng vô hướng, vận tốc là đại lượng vectơ; công thức cộng vận tốc v⃗₁₃ = v⃗₁₂ + v⃗₂₃ (cùng phương, vuông góc).",
     "en": "Average speed v = s/t and instantaneous speed (speedometer); average velocity v⃗ = d⃗/t and instantaneous velocity; speed is a scalar, velocity is a vector; velocity addition v⃗₁₃ = v⃗₁₂ + v⃗₂₃ (along one line, at right angles)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, đổi đơn vị, nêu kết quả có đơn vị và hướng, mô tả vận tốc “so với” một vật mốc.",
     "en": "Use the key words and the sentence frames in b) to define, convert units, give results with units and directions, and describe a velocity “relative to” a reference object."
    },
    "cognition": {
     "vi": "Phân biệt tốc độ – vận tốc; chọn vật (1), (2), (3) và lập luận bằng giản đồ vectơ; xử lí số liệu đo bằng bảng tính; đánh giá một nhận định và một câu trả lời của AI.",
     "en": "Tell speed from velocity; choose objects (1), (2), (3) and reason with vector diagrams; process measured data in a spreadsheet; evaluate a claim and an AI answer."
    },
    "culture": {
     "vi": "An toàn giao thông: biển báo tốc độ, tốc kế, máy bắn tốc độ của cảnh sát giao thông; đò, phà qua sông ở Việt Nam; dùng AI có kiểm chứng.",
     "en": "Road safety: speed limit signs, speedometers and police radar guns; boats and ferries crossing rivers in Viet Nam; using AI with checking."
    }
   },
   "phieu": {
    "tomTat": [
     "Average speed (v = s/t) is a scalar quantity equal to the total distance travelled divided by the total time taken. Instantaneous speed is the speed of an object at a particular instant. 1 m/s = 3.6 km/h.",
     "Average velocity (v⃗ = d⃗/t) is a vector quantity equal to the displacement of an object divided by the time taken. Instantaneous velocity is the velocity of an object at a particular instant.",
     "Velocity addition formula: v⃗₁₃ = v⃗₁₂ + v⃗₂₃, where v⃗₁₂ is the velocity of object (1) relative to object (2), v⃗₂₃ is the velocity of object (2) relative to object (3), and v⃗₁₃ is the velocity of object (1) relative to object (3)."
    ],
    "viDu": {
     "de": "A train travels at a constant velocity of 72 km/h relative to the ground. A passenger walks toward the front of the train at a velocity of 2.0 m/s relative to the train. Find the passenger's velocity relative to the ground.",
     "buoc": [
      "Step 1 – Identify the known values: object (1) is the passenger, object (2) the train, object (3) the ground. Convert the train's velocity from km/h to m/s: v₂₃ = 72 km/h = 72 ÷ 3.6 = 20 m/s; v₁₂ = 2.0 m/s. Both velocities act in the same direction.",
      "Step 2 – Write the formula: v⃗₁₃ = v⃗₁₂ + v⃗₂₃; in the same direction, v₁₃ = v₁₂ + v₂₃.",
      "Step 3 – Substitute and conclude: v₁₃ = 2.0 + 20 = 22 m/s. The passenger's velocity relative to the ground is 22 m/s in the direction of the moving train."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A student walks 1.2 km to school in 20 minutes. What is the student's average speed?",
      "chon": [
       "0.06 m/s",
       "1.0 m/s",
       "3.6 m/s",
       "60 m/s"
      ],
      "dung": 1,
      "dap": "B. Convert to SI units: s = 1200 m, t = 20 × 60 = 1200 s, so v = s/t = 1200/1200 = 1.0 m/s."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "average velocity",
        "vận tốc trung bình"
       ],
       [
        "instantaneous speed",
        "tốc độ tức thời"
       ],
       [
        "relative to",
        "so với"
       ],
       [
        "speedometer",
        "đồng hồ tốc độ (tốc kế)"
       ]
      ],
      "dap": "1 – vận tốc trung bình; 2 – tốc độ tức thời; 3 – so với; 4 – đồng hồ tốc độ (tốc kế)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: To convert a speed from km/h to m/s, divide by ______. So 54 km/h = ______ m/s. Two velocities in the ______ direction can be added directly.",
      "dap": "3.6; 54 ÷ 3.6 = 15 m/s; same."
     },
     {
      "loai": "dungSai",
      "de": "An aircraft is flying due north with a velocity of 250 m/s relative to the air. A uniform wind is blowing from north to south (a headwind) at 50 m/s.",
      "y": [
       {
        "en": "The resultant velocity of the aircraft relative to the ground is 200 m/s due north.",
        "dung": true
       },
       {
        "en": "If the aircraft turns around and flies due south, its speed relative to the ground will be 300 m/s.",
        "dung": true
       },
       {
        "en": "The wind velocity and the aircraft's initial velocity act in the same direction.",
        "dung": false
       }
      ],
      "dap": "a True: opposite directions, so v = 250 − 50 = 200 m/s due north. b True: flying south, the wind is in the same direction: v = 250 + 50 = 300 m/s. c False: the wind blows south, the aircraft flies north – opposite directions."
     },
     {
      "loai": "tinh",
      "de": "A motorboat moves at 6.0 m/s relative to the water. The river current flows east at 8.0 m/s. The boat is steered directly north, perpendicular to the current. Determine the boat's velocity relative to the riverbank.",
      "dap": "(1) boat, (2) water, (3) bank: v₁₂ = 6.0 m/s north, v₂₃ = 8.0 m/s east, at right angles. v₁₃ = √(6.0² + 8.0²) = 10 m/s; tan θ = 8.0/6.0, θ ≈ 53° east of north."
     },
     {
      "loai": "tinh",
      "de": "A swimmer swims from one end of a 50 m long pool to the other end in 25 s, then immediately turns around and swims back to the starting point in 30 s. (a) Calculate the swimmer's average speed for the whole journey. (b) State the average velocity for the whole journey. Explain your reasoning.",
      "dap": "(a) s = 50 + 50 = 100 m, t = 25 + 30 = 55 s, v = 100/55 ≈ 1.8 m/s. (b) Zero: the swimmer finishes at the starting point, so the displacement is zero and v⃗ = d⃗/t = 0."
     },
     {
      "loai": "giaiThich",
      "de": "On sports day, a 100 m sprint is run along a straight track and a 200 m race is run around a curved track. A student claims: “If the 200 m runner has a greater average speed than the 100 m sprinter, the 200 m runner must also have a greater average velocity.” Evaluate the claim using the ideas of distance and displacement. (Example data: 100 m in 12.5 s; 200 m in 24.0 s, with the finish line 120 m in a straight line from the start.)",
      "dap": "The claim is not necessarily correct. Average speed uses the distance, average velocity uses the displacement. The sprinter runs straight without turning back, so displacement = distance: v = 100/12.5 = 8.0 m/s for both. On the curved track the displacement (120 m) is much smaller than the distance (200 m): average speed = 200/24.0 ≈ 8.3 m/s, but average velocity = 120/24.0 = 5.0 m/s, which is smaller than 8.0 m/s."
     },
     {
      "loai": "tinh",
      "de": "A ferry must cross a river that is 200 m wide. The river flows at a constant velocity of 1.5 m/s. The ferry travels at 4.0 m/s relative to the water. The operator wants the ferry to land directly opposite the starting point. (a) Explain why steering the ferry directly across the river will cause it to miss the target. (b) Calculate the angle to the bank at which the ferry must be steered. (c) How long does the crossing take?",
      "dap": "(a) The current carries the ferry downstream: its velocity relative to the bank is v⃗₁₃ = v⃗₁₂ + v⃗₂₃, which is not perpendicular to the bank, so it lands downstream. (b) The upstream component must cancel the current: 4.0 cos θ = 1.5, cos θ = 0.375, θ ≈ 68° to the bank, pointing upstream. (c) Speed across the river: √(4.0² − 1.5²) ≈ 3.7 m/s, so t = 200/3.7 ≈ 54 s."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã chỉnh câu 4 của tài liệu (người chạy 200 m về đích trong thời gian ngắn hơn người chạy 100 m là không sát thực tế) thành so sánh tốc độ trung bình, có số liệu minh hoạ; dùng “the swimmer” thay đại từ; thêm câu trắc nghiệm, nối cột, điền khuyết và ý (c) thời gian qua sông. Đã kiểm tra lại mọi đáp số."
   },
   "docCongThuc": [
    [
     "v = s/t",
     "v equals s over t",
     "Average speed equals the distance travelled divided by the time taken."
    ],
    [
     "v⃗ = d⃗/t",
     "vector v equals vector d over t",
     "Average velocity equals the displacement divided by the time taken."
    ],
    [
     "v⃗₁₃ = v⃗₁₂ + v⃗₂₃",
     "vector v one three equals vector v one two plus vector v two three",
     "The velocity of object 1 relative to object 3 equals the velocity of 1 relative to 2 plus the velocity of 2 relative to 3."
    ],
    [
     "v₁₃ = √(v₁₂² + v₂₃²)",
     "v one three equals the square root of v one two squared plus v two three squared",
     "The magnitude of the resultant of two perpendicular velocities."
    ],
    [
     "1 m/s = 3.6 km/h",
     "one metre per second equals three point six kilometres per hour",
     "Divide by 3.6 to convert km/h to m/s; multiply by 3.6 to convert m/s to km/h."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính đúng tốc độ trung bình, vận tốc trung bình; đổi km/h – m/s đúng.",
      "en": "Calculates average speed and average velocity correctly and converts between km/h and m/s correctly."
     },
     {
      "vi": "Phân biệt tốc độ (vô hướng) và vận tốc (vectơ); biết vận tốc trung bình bằng 0 khi vật về chỗ cũ.",
      "en": "Tells speed (a scalar) from velocity (a vector); knows that the average velocity is zero when an object returns to its start."
     },
     {
      "vi": "Vận dụng v⃗₁₃ = v⃗₁₂ + v⃗₂₃ cho hai vận tốc cùng phương và vuông góc, gọi đúng vật (1), (2), (3).",
      "en": "Uses v⃗₁₃ = v⃗₁₂ + v⃗₂₃ for two velocities along one line and at right angles, naming objects (1), (2), (3) correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: average speed, velocity, relative to, speedometer, convert.",
      "en": "Uses the key words correctly: average speed, velocity, relative to, speedometer, convert."
     },
     {
      "vi": "Đọc đúng đơn vị và công thức (“metres per second”, “v one three equals …”).",
      "en": "Reads units and formulas correctly (“metres per second”, “v one three equals …”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Đổi 90 km/h ra m/s và đọc kết quả bằng tiếng Anh.",
      "en": "Convert 90 km/h to m/s and say the result in English."
     },
     {
      "vi": "Chạy đúng một vòng sân 400 m hết 80 s: tính tốc độ trung bình và vận tốc trung bình.",
      "en": "You run exactly one 400 m lap in 80 s: find your average speed and your average velocity."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: velocity, relative to, instantaneous speed.",
      "en": "Write the Vietnamese meaning of 3 words: velocity, relative to, instantaneous speed."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vận động viên chạy nhanh nhất ở cự li nào? (7 phút)",
     "en": "Activity 1. Warm-up: over which distance do runners run fastest? (7 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn lại độ dịch chuyển, quãng đường (Bài 4); tạo hứng thú; làm quen với các từ speed, velocity. Nêu được hai cách so sánh độ nhanh chậm; định nghĩa, công thức, đơn vị tốc độ trung bình; khái niệm tốc độ tức thời.",
     "en": "Review displacement and distance; get interested; meet the words speed and velocity. Give two ways to compare how fast objects move; define average speed (formula, unit) and instantaneous speed."
    },
    "noiDung": {
     "vi": "Giới thiệu mục tiêu, năng lực số và AI; bảng từ vựng (slide 4); trò chơi ô chữ 8 hàng, từ khoá VELOCITY. Hoạt động Bảng 5.1; công thức v_tb = s/t = Δs/Δt; đổi km/h – m/s; tốc kế; Phiếu học tập 1 và 2.",
     "en": "Objectives, digital skills and AI; the vocabulary list; an 8-row crossword with the keyword VELOCITY. Table 5.1 activity; v_tb = s/t = Δs/Δt; converting km/h and m/s; the speedometer; Worksheets 1 and 2."
    },
    "sanPham": {
     "vi": "Các từ khoá ô chữ, từ khoá VELOCITY; học sinh đoán được speed hay velocity là đại lượng vectơ. Bảng tính hai cột cách 1, cách 2; công thức trong vở; lời giải Phiếu học tập 1, 2 (30 km/h; 45 km/h; 0).",
     "en": "The crossword answers and the keyword VELOCITY; a guess about which word is a vector. The completed table; the formula in notebooks; answers to Worksheets 1 and 2 (30 km/h; 45 km/h; 0)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài và mục tiêu (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chia lớp 4 đội, phổ biến luật ô chữ (slide 5): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. GV nêu câu hỏi “Làm sao biết ai nhanh hơn?”, giao học sinh làm theo cặp hoạt động Bảng 5.1 (slide 6), sau đó Phiếu học tập 1 theo nhóm 4 (slide 8) và Phiếu học tập 2 cá nhân (slide 10).",
      "en": "T greets the class and introduces the lesson and the objectives (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T divides the class into 4 teams and explains the crossword rules (slide 5): an answer in English scores 2 points, in Vietnamese 1 point. T asks “How do we know who is faster?” and asks Ss to work in pairs on the Table 5.1 activity (slide 6), then on Worksheet 1 in groups of four (slide 8) and Worksheet 2 individually (slide 10).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 5: speed and velocity.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 5: Tốc độ và vận tốc."
       ],
       [
        "First, here is the vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Let's play a crossword. Answer in English to get two points.",
        "Chúng ta chơi ô chữ. Trả lời bằng tiếng Anh được hai điểm."
       ],
       [
        "How do we know who is faster?",
        "Làm sao biết ai nhanh hơn?"
       ],
       [
        "Work in pairs and complete the table.",
        "Làm theo cặp và hoàn thành bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, nghe gợi ý tiếng Anh (máy đọc), thảo luận 15 giây và giơ tay trả lời; đánh vần từ bằng tiếng Anh. Ô chữ còn 3 phút: mở khoảng 4 hàng rồi cho đoán từ khoá. Học sinh dùng máy tính cầm tay điền bảng, đổi đơn vị; GV đi quanh lớp hỗ trợ bằng các câu lệnh tiếng Anh ngắn.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a row, listen to the English clue (read by the computer), discuss for 15 seconds and raise their hands; they spell the word in English. The crossword now takes 3 minutes: open about 4 rows, then let Ss guess the keyword. Ss use their calculators to complete the table and convert units; T walks around and helps with short English instructions.",
      "noi": [
       [
        "Listen and repeat: velocity, instantaneous velocity, speedometer.",
        "Nghe và nhắc lại: velocity, instantaneous velocity, speedometer."
       ],
       [
        "Which row do you choose? Can you spell the word?",
        "Đội em chọn hàng nào? Em đánh vần từ đó được không?"
       ],
       [
        "Convert the speed from kilometres per hour to metres per second.",
        "Đổi tốc độ từ ki-lô-mét trên giờ sang mét trên giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời đúng đánh vần từ; GV mở hàng, cộng điểm; đội đoán được từ khoá VELOCITY được thưởng điểm. Đại diện cặp/nhóm trình bày kết quả; học sinh khác nhận xét; một học sinh lên bảng giải Phiếu 2.",
      "en": "The team with the right answer spells the word; T opens the row and gives points; the team that guesses the keyword VELOCITY gets bonus points. A representative of each pair or group presents the results; other Ss comment; one student solves Worksheet 2 on the board.",
      "noi": [
       [
        "What is the keyword?",
        "Từ khoá là gì?"
       ],
       [
        "Who would like to present your answer?",
        "Em nào muốn trình bày kết quả?"
       ],
       [
        "Do you agree with your friend?",
        "Em có đồng ý với bạn không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: từ khoá VELOCITY (vận tốc); nêu câu hỏi “speed và velocity khác nhau thế nào?” để vào bài. GV chốt định nghĩa và công thức tốc độ trung bình, 1 m/s = 3,6 km/h; tốc kế chỉ tốc độ tức thời; học sinh chép phần Ghi nhớ.",
      "en": "T concludes: the keyword is VELOCITY; T asks “How are speed and velocity different?” to lead into the lesson. T finalises the definition and the formula of average speed, 1 m/s = 3.6 km/h; a speedometer shows the instantaneous speed; Ss copy the summary box.",
      "noi": [
       [
        "In physics, speed and velocity are different. Let's find out why.",
        "Trong vật lí, tốc độ và vận tốc khác nhau. Cùng tìm hiểu vì sao."
       ],
       [
        "Average speed equals the distance travelled divided by the time taken.",
        "Tốc độ trung bình bằng quãng đường đi được chia cho thời gian."
       ],
       [
        "A speedometer shows the instantaneous speed.",
        "Tốc kế chỉ tốc độ tức thời."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tốc độ trung bình và tốc độ tức thời (19 phút)",
     "en": "Activity 2.1. Average speed and instantaneous speed (19 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 19,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được hai cách so sánh độ nhanh chậm; định nghĩa, công thức, đơn vị tốc độ trung bình; khái niệm tốc độ tức thời.",
     "en": "Give two ways to compare how fast objects move; define average speed (formula, unit) and instantaneous speed."
    },
    "noiDung": {
     "vi": "Hoạt động Bảng 5.1; công thức v_tb = s/t = Δs/Δt; đổi km/h – m/s; tốc kế; Phiếu học tập 1 và 2.",
     "en": "Table 5.1 activity; v_tb = s/t = Δs/Δt; converting km/h and m/s; the speedometer; Worksheets 1 and 2."
    },
    "sanPham": {
     "vi": "Bảng tính hai cột cách 1, cách 2; công thức trong vở; lời giải Phiếu học tập 1, 2 (30 km/h; 45 km/h; 0).",
     "en": "The completed table; the formula in notebooks; answers to Worksheets 1 and 2 (30 km/h; 45 km/h; 0)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu câu hỏi “Làm sao biết ai nhanh hơn?”, giao học sinh làm theo cặp hoạt động Bảng 5.1 (slide 6), sau đó Phiếu học tập 1 theo nhóm 4 (slide 8) và Phiếu học tập 2 cá nhân (slide 10).",
      "en": "T asks “How do we know who is faster?” and asks Ss to work in pairs on the Table 5.1 activity (slide 6), then on Worksheet 1 in groups of four (slide 8) and Worksheet 2 individually (slide 10).",
      "noi": [
       [
        "How do we know who is faster?",
        "Làm sao biết ai nhanh hơn?"
       ],
       [
        "Work in pairs and complete the table.",
        "Làm theo cặp và hoàn thành bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh dùng máy tính cầm tay điền bảng, đổi đơn vị; GV đi quanh lớp hỗ trợ bằng các câu lệnh tiếng Anh ngắn.",
      "en": "Ss use their calculators to complete the table and convert units; T walks around and helps with short English instructions.",
      "noi": [
       [
        "Convert the speed from kilometres per hour to metres per second.",
        "Đổi tốc độ từ ki-lô-mét trên giờ sang mét trên giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp/nhóm trình bày kết quả; học sinh khác nhận xét; một học sinh lên bảng giải Phiếu 2.",
      "en": "A representative of each pair or group presents the results; other Ss comment; one student solves Worksheet 2 on the board.",
      "noi": [
       [
        "Who would like to present your answer?",
        "Em nào muốn trình bày kết quả?"
       ],
       [
        "Do you agree with your friend?",
        "Em có đồng ý với bạn không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa và công thức tốc độ trung bình, 1 m/s = 3,6 km/h; tốc kế chỉ tốc độ tức thời; học sinh chép phần Ghi nhớ.",
      "en": "T finalises the definition and the formula of average speed, 1 m/s = 3.6 km/h; a speedometer shows the instantaneous speed; Ss copy the summary box.",
      "noi": [
       [
        "Average speed equals the distance travelled divided by the time taken.",
        "Tốc độ trung bình bằng quãng đường đi được chia cho thời gian."
       ],
       [
        "A speedometer shows the instantaneous speed.",
        "Tốc kế chỉ tốc độ tức thời."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Vận tốc (19 phút)",
     "en": "Activity 2.2. Velocity (19 min)"
    },
    "slide": [
     11,
     16
    ],
    "tiet": 1,
    "phut": 19,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Thấy được cần hướng chuyển động để xác định vị trí; định nghĩa vận tốc trung bình, tức thời; phân biệt tốc độ (vô hướng) và vận tốc (vectơ). Tính tốc độ trung bình và vận tốc trung bình trên đường gấp khúc; tính vận tốc từ độ dốc đồ thị d–t; vận dụng công thức cộng vận tốc cho hai vận tốc cùng phương và vuông góc.",
     "en": "See why we need direction; define average and instantaneous velocity; tell speed (scalar) from velocity (vector). Find average speed and velocity on a bent path; find velocity from the slope of a d–t graph; add two velocities along one line and at right angles."
    },
    "noiDung": {
     "vi": "Bài toán ngã tư (Hình 5.1); v⃗ = d⃗/t, v = Δd/Δt trên trục Ox; biểu diễn vectơ vận tốc; bảng so sánh tốc độ – vận tốc. Ví dụ Hình 5.2; đồ thị d–t; công thức v⃗₁₃ = v⃗₁₂ + v⃗₂₃; bài tàu – ca nô, phương pháp giải và Bài 1; (phần thêm) máy bay gặp gió, mô phỏng thuyền qua sông và video bóng bắn từ xe tải.",
     "en": "The crossroads problem (Figure 5.1); v⃗ = d⃗/t and v = Δd/Δt on Ox; drawing a velocity vector; the speed–velocity table. Figure 5.2 example; the d–t graph; v⃗₁₃ = v⃗₁₂ + v⃗₂₃; train and boat problems, the method and Problem 1; (extra) the plane problem, the boat simulation and the truck video."
    },
    "sanPham": {
     "vi": "Câu trả lời “đến điểm E”; vectơ vận tốc vẽ theo tỉ xích; câu hỏi nhanh −80 km/h; câu dùng đúng từ velocity. Lời giải 1,17 m/s và 0,83 m/s; vận tốc 2,5 m/s từ đồ thị; lời giải các bài cộng vận tốc; dự đoán 5 m/s được mô phỏng xác nhận.",
     "en": "The answer “point E”; a velocity vector drawn to scale; the quick question answer −80 km/h; correct use of velocity. Answers 1.17 m/s and 0.83 m/s; 2.5 m/s from the graph; answers to the addition problems; the 5 m/s prediction checked by the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bài toán ngã tư (slide 11), hỏi “Sau 3 phút xe ở đâu?”; giao học sinh vẽ vectơ vận tốc (slide 12) và hoàn thành bảng so sánh (slide 14). GV giao học sinh tự giải ví dụ lộ trình ABC (slide 15), đọc độ dốc đồ thị (slide 16); giới thiệu công thức cộng vận tốc (slide 17) và giao bài theo nhóm (slide 18–19); Bài 2 máy bay gặp gió ngang (slide 20) và góc thí nghiệm (slide 21) là phần thêm: nếu còn giờ, yêu cầu dự đoán trước khi chạy mô phỏng và xem video.",
      "en": "T shows the crossroads problem (slide 11) and asks “Where is the motorbike after 3 minutes?”; T asks Ss to draw a velocity vector (slide 12) and complete the comparison table (slide 14). T asks Ss to solve the ABC route example on their own (slide 15) and to read the slope of the graph (slide 16); T introduces the velocity addition formula (slide 17) and gives problems to groups (slides 18–19); Problem 2 with a crosswind (slide 20) and the experiment corner (slide 21) are extra: if there is time, Ss predict before T runs the simulation and the video.",
      "noi": [
       [
        "Where is the motorbike after three minutes?",
        "Sau ba phút xe ở đâu?"
       ],
       [
        "Draw the velocity vector to scale.",
        "Vẽ vectơ vận tốc theo tỉ xích."
       ],
       [
        "Name the objects first: one is the moving object, two is the moving frame, three is the ground.",
        "Gọi tên các vật trước: một là vật chuyển động, hai là hệ quy chiếu chuyển động, ba là mặt đất."
       ],
       [
        "Work in groups and draw the vector diagram.",
        "Làm theo nhóm và vẽ giản đồ vectơ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 30 giây, tính s = 1,5 km, tìm vị trí khi biết hướng Bắc; vẽ vectơ vào vở; trả lời câu hỏi nhanh trên slide. Học sinh giải cá nhân rồi so với bạn; nhóm vẽ giản đồ vectơ; (phần thêm) ghi dự đoán, quan sát mô phỏng (thay đổi hướng thuyền) và video.",
      "en": "Ss discuss in pairs for 30 seconds, calculate s = 1.5 km and find the position when the direction is north; they draw the vector in their notebooks and answer the quick question on the slide. Ss solve the problems individually and compare with a partner; the groups draw vector diagrams; (extra) Ss write their predictions and watch the simulation (changing the direction of the boat) and the video.",
      "noi": [
       [
        "Discuss with your partner for thirty seconds.",
        "Thảo luận với bạn trong ba mươi giây."
       ],
       [
        "Compare your answer with your partner.",
        "So sánh đáp án với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời bằng tiếng Anh ngắn (“At point E”, “minus eighty kilometres per hour”); lớp bấm chọn đáp án câu hỏi nhanh. Đại diện nhóm trình bày lời giải trên bảng; nếu dùng góc thí nghiệm, cả lớp so sánh dự đoán với kết quả mô phỏng và video.",
      "en": "Ss answer in short English phrases (“At point E”, “minus eighty kilometres per hour”); the class chooses the answer to the quick question. Group representatives present their solutions on the board; if the experiment corner is used, the class compares the predictions with the simulation and the video.",
      "noi": [
       [
        "Say the answer with the unit, please.",
        "Em nói đáp án kèm đơn vị nhé."
       ],
       [
        "The velocity of the passenger relative to the ground is … metres per second.",
        "Vận tốc của hành khách so với mặt đất là … mét trên giây."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vận tốc là đại lượng vectơ (độ lớn và hướng), tốc độ là đại lượng vô hướng; độ lớn bằng nhau khi vật chuyển động thẳng, không đổi chiều. Giao đọc trước mục II.3. GV chốt các bước giải bài toán cộng vận tốc: chọn vật (1), (2), (3) – viết công thức vectơ – xét cùng phương / vuông góc; nhấn mạnh tốc độ trung bình ≥ độ lớn vận tốc trung bình.",
      "en": "T concludes: velocity is a vector quantity (magnitude and direction), speed is a scalar quantity; their magnitudes are equal when an object moves in a straight line without changing direction. Ss read Part II.3 before the next period. T sums up the steps for velocity addition problems: choose objects (1), (2), (3) – write the vector formula – consider the same line or right angles; T stresses that the average speed is greater than or equal to the magnitude of the average velocity.",
      "noi": [
       [
        "Speed is a scalar. Velocity is a vector: it has a magnitude and a direction.",
        "Tốc độ là đại lượng vô hướng. Vận tốc là đại lượng vectơ: có độ lớn và hướng."
       ],
       [
        "Same direction: add. Opposite directions: subtract. At right angles: use the Pythagorean theorem.",
        "Cùng chiều: cộng. Ngược chiều: trừ. Vuông góc: dùng định lí Pythagore."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Tổng hợp vận tốc (22 phút)",
     "en": "Activity 2.3. Adding velocities (22 min)"
    },
    "slide": [
     17,
     21
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, think – pair – share."
    },
    "mucTieu": {
     "vi": "Tính tốc độ trung bình và vận tốc trung bình trên đường gấp khúc; tính vận tốc từ độ dốc đồ thị d–t; vận dụng công thức cộng vận tốc cho hai vận tốc cùng phương và vuông góc.",
     "en": "Find average speed and velocity on a bent path; find velocity from the slope of a d–t graph; add two velocities along one line and at right angles."
    },
    "noiDung": {
     "vi": "Ví dụ Hình 5.2; đồ thị d–t; công thức v⃗₁₃ = v⃗₁₂ + v⃗₂₃; bài tàu – ca nô, phương pháp giải và Bài 1; (phần thêm) máy bay gặp gió, mô phỏng thuyền qua sông và video bóng bắn từ xe tải.",
     "en": "Figure 5.2 example; the d–t graph; v⃗₁₃ = v⃗₁₂ + v⃗₂₃; train and boat problems, the method and Problem 1; (extra) the plane problem, the boat simulation and the truck video."
    },
    "sanPham": {
     "vi": "Lời giải 1,17 m/s và 0,83 m/s; vận tốc 2,5 m/s từ đồ thị; lời giải các bài cộng vận tốc; dự đoán 5 m/s được mô phỏng xác nhận.",
     "en": "Answers 1.17 m/s and 0.83 m/s; 2.5 m/s from the graph; answers to the addition problems; the 5 m/s prediction checked by the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao học sinh tự giải ví dụ lộ trình ABC (slide 15), đọc độ dốc đồ thị (slide 16); giới thiệu công thức cộng vận tốc (slide 17) và giao bài theo nhóm (slide 18–19); Bài 2 máy bay gặp gió ngang (slide 20) và góc thí nghiệm (slide 21) là phần thêm: nếu còn giờ, yêu cầu dự đoán trước khi chạy mô phỏng và xem video.",
      "en": "T asks Ss to solve the ABC route example on their own (slide 15) and to read the slope of the graph (slide 16); T introduces the velocity addition formula (slide 17) and gives problems to groups (slides 18–19); Problem 2 with a crosswind (slide 20) and the experiment corner (slide 21) are extra: if there is time, Ss predict before T runs the simulation and the video.",
      "noi": [
       [
        "Name the objects first: one is the moving object, two is the moving frame, three is the ground.",
        "Gọi tên các vật trước: một là vật chuyển động, hai là hệ quy chiếu chuyển động, ba là mặt đất."
       ],
       [
        "Work in groups and draw the vector diagram.",
        "Làm theo nhóm và vẽ giản đồ vectơ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải cá nhân rồi so với bạn; nhóm vẽ giản đồ vectơ; (phần thêm) ghi dự đoán, quan sát mô phỏng (thay đổi hướng thuyền) và video.",
      "en": "Ss solve the problems individually and compare with a partner; the groups draw vector diagrams; (extra) Ss write their predictions and watch the simulation (changing the direction of the boat) and the video.",
      "noi": [
       [
        "Compare your answer with your partner.",
        "So sánh đáp án với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày lời giải trên bảng; nếu dùng góc thí nghiệm, cả lớp so sánh dự đoán với kết quả mô phỏng và video.",
      "en": "Group representatives present their solutions on the board; if the experiment corner is used, the class compares the predictions with the simulation and the video.",
      "noi": [
       [
        "The velocity of the passenger relative to the ground is … metres per second.",
        "Vận tốc của hành khách so với mặt đất là … mét trên giây."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các bước giải bài toán cộng vận tốc: chọn vật (1), (2), (3) – viết công thức vectơ – xét cùng phương / vuông góc; nhấn mạnh tốc độ trung bình ≥ độ lớn vận tốc trung bình.",
      "en": "T sums up the steps for velocity addition problems: choose objects (1), (2), (3) – write the vector formula – consider the same line or right angles; T stresses that the average speed is greater than or equal to the magnitude of the average velocity.",
      "noi": [
       [
        "Same direction: add. Opposite directions: subtract. At right angles: use the Pythagorean theorem.",
        "Cùng chiều: cộng. Ngược chiều: trừ. Vuông góc: dùng định lí Pythagore."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (14 phút)",
     "en": "Activity 3. Practice (14 min)"
    },
    "slide": [
     22,
     26
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tổ chức số liệu đo vào bảng tính, vẽ đồ thị d–t, tìm vận tốc (1.3.NC1b, 3.2.NC1a, 5.1.NC1b); đánh giá độ chính xác câu trả lời của AI, mô tả hệ thống đo tốc độ tự động (NLc, NLd). Vận dụng công thức tốc độ, vận tốc, cộng vận tốc vào bài tập; củng cố từ vựng tiếng Anh.",
     "en": "Put data in a spreadsheet, draw a d–t graph, find velocity; judge an AI answer; describe an automatic speed-measuring system. Use the speed, velocity and addition formulas in problems; practise the English words."
    },
    "noiDung": {
     "vi": "Đo thời gian đi bộ qua các mốc 2 m; nhập bảng tính, vẽ đồ thị, đường xu hướng; so sánh với câu trả lời của trợ lí AI; sơ đồ cảm biến → thuật toán → hiển thị. Trò chơi hộp quà bí mật; bài con kiến – người bơi, bài xe A–B–C dưới mưa (phần thêm).",
     "en": "Time a walk past 2 m marks; enter data, draw the graph and trend line; compare with an AI answer; sensor → algorithm → display. The mystery-box game; the ant and the swimmer, a car in the rain (extra)."
    },
    "sanPham": {
     "vi": "Bảng tính và đồ thị d–t của nhóm; nhận xét đúng/sai về câu trả lời của AI; sơ đồ hệ thống đo tự động. Lời giải các bài tập; điểm của các đội trong trò chơi.",
     "en": "Each group's spreadsheet and d–t graph; comments on the AI answer; a diagram of an automatic speed-measuring system. Answers to the problems; team scores in the game."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn quy trình đo (slide 22) và nhiệm vụ đánh giá AI (slide 23); lớp không có mạng thì dùng số liệu mẫu trên slide. GV tổ chức trò chơi hộp quà (slide 26) theo 4 đội, 4 phút; bài con kiến – người bơi và bài xe A–B–C (slide 24–25) là phần thêm: làm theo cặp nếu còn giờ, nếu không thì giao về nhà.",
      "en": "T explains the measuring procedure (slide 22) and the task of checking an AI answer (slide 23); classes without Internet use the sample data on the slide. T runs the mystery-box game (slide 26) with 4 teams for 4 minutes; the ant-and-swimmer problem and the car A–B–C problem (slides 24–25) are extra: pairs do them if there is time, otherwise they are homework.",
      "noi": [
       [
        "Walk past the marks and record the time at each mark.",
        "Đi qua các vạch và ghi thời gian tại mỗi vạch."
       ],
       [
        "Read the AI answer. Is it correct? Check it with the formula.",
        "Đọc câu trả lời của AI. Có đúng không? Kiểm tra bằng công thức."
       ],
       [
        "Choose a box. You have twenty seconds to discuss.",
        "Chọn một hộp. Các em có hai mươi giây thảo luận."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, nhập số liệu, vẽ đồ thị trên điện thoại; hỏi AI cùng một câu và đối chiếu bằng công thức v = Δd/Δt. Các đội chọn hộp, trả lời câu hỏi trong thời gian quy định; (phần thêm) học sinh giải bài slide 24–25 vào vở.",
      "en": "The groups measure, enter the data and draw a graph on a phone; they ask an AI the same question and check the answer with v = Δd/Δt. The teams choose boxes and answer within the time limit; (extra) Ss solve the problems on slides 24–25 in their notebooks.",
      "noi": [
       [
        "Enter your data in the spreadsheet and draw the graph.",
        "Nhập số liệu vào bảng tính và vẽ đồ thị."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm chiếu hoặc giơ đồ thị, đọc vận tốc tìm được; chỉ ra chỗ AI đúng/sai. Đội trả lời bằng tiếng Anh được điểm thưởng; học sinh lên bảng trình bày bài tập (nếu làm).",
      "en": "The groups show their graphs and read out the velocity they found; they point out where the AI is right or wrong. Teams answering in English get bonus points; Ss present the problems on the board (if done).",
      "noi": [
       [
        "What is your walking speed?",
        "Tốc độ đi bộ của nhóm em là bao nhiêu?"
       ],
       [
        "Which part of the AI answer is wrong?",
        "Phần nào trong câu trả lời của AI bị sai?"
       ],
       [
        "Can you read the formula aloud in English?",
        "Em đọc to công thức bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét sai số, nhắc: luôn kiểm chứng kết quả của AI bằng kiến thức vật lí. Nếu thiếu giờ giao phần đo làm ở nhà theo nhóm. GV sửa lỗi thường gặp (quên đổi đơn vị, nhầm quãng đường với độ dịch chuyển). Bài slide 24–25 giao về nhà nếu chưa làm.",
      "en": "T comments on the errors and reminds Ss to always check AI results with physics. If time is short, the measurement is done at home in groups. T corrects common mistakes (forgetting to convert units, mixing up distance and displacement). The problems on slides 24–25 are homework if not done in class.",
      "noi": [
       [
        "Always check the answer of an AI with physics.",
        "Luôn kiểm chứng câu trả lời của AI bằng kiến thức vật lí."
       ],
       [
        "Don't forget to convert the units.",
        "Đừng quên đổi đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: tốc độ khi tham gia giao thông (9 phút)",
     "en": "Activity 4. Application: speed in traffic (9 min)"
    },
    "slide": [
     27,
     31
    ],
    "tiet": 2,
    "phut": 9,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Liên hệ tốc độ, vận tốc với đời sống (biển báo, tốc kế, dự báo thời gian đi đường). Hệ thống kiến thức, từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.",
     "en": "Link speed and velocity to everyday life. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Các tình huống thực tế trên slide 27 và câu hỏi nhanh (phần thêm). Trò chơi ghép thẻ Anh – Việt, đúng/sai; phần Ghi nhớ; nhiệm vụ về nhà.",
     "en": "The real-life situations and quick question on slide 27 (extra). Match the cards, true or false; Remember box; homework."
    },
    "sanPham": {
     "vi": "Câu trả lời của học sinh cho các tình huống. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Students' answers to the situations. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "Phần thêm: nếu còn giờ, GV nêu các tình huống thực tế (slide 27), yêu cầu học sinh trả lời bằng một câu tiếng Anh ngắn; nếu hết giờ, giao về nhà. GV tổ chức trò chơi ghép thẻ (slide 28) – kiểm tra nhanh các từ khoá của bảng từ vựng – và đúng/sai nếu còn giờ (slide 29, phần thêm), sau đó chiếu phần tổng kết (slide 30).",
      "en": "Extra part: if there is time, T presents the real-life situations (slide 27) and asks Ss to answer in one short English sentence; otherwise they are set as homework. T runs the card-matching game (slide 28) – a quick check of the key words in the vocabulary list – and true or false if there is time (slide 29, extra), then shows the summary (slide 30).",
      "noi": [
       [
        "Answer in one short English sentence.",
        "Trả lời bằng một câu tiếng Anh ngắn."
       ],
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút. Học sinh chơi theo đội; đọc to các từ khoá tiếng Anh.",
      "en": "Ss discuss in pairs for 1 minute. Ss play in teams and read the English key words aloud.",
      "noi": [
       [
        "Read the word aloud before you match it.",
        "Đọc to từ trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời; lớp chọn đáp án câu hỏi nhanh. Đội nhanh và đúng nhất được khen.",
      "en": "Some Ss answer; the class chooses the answer to the quick question. The fastest correct team is praised.",
      "noi": [
       [
        "Is it speed or velocity?",
        "Đó là tốc độ hay vận tốc?"
       ],
       [
        "Well done, team two!",
        "Đội hai làm tốt lắm!"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách dùng đúng từ speed/velocity trong đời sống. GV tổng kết bài, giao bài tập SGK và sản phẩm nhóm (bảng tính, đồ thị d–t); chào lớp (slide 31).",
      "en": "T sums up how to use the words speed and velocity correctly in everyday life. T sums up the lesson and gives homework: textbook exercises and the group product (spreadsheet, d–t graph); T says goodbye (slide 31).",
      "noi": [
       [
        "A speed limit sign gives a speed, not a velocity.",
        "Biển báo tốc độ cho biết tốc độ, không phải vận tốc."
       ],
       [
        "To sum up, speed is a scalar and velocity is a vector.",
        "Tóm lại, tốc độ là đại lượng vô hướng, vận tốc là đại lượng vectơ."
       ],
       [
        "For homework, finish your spreadsheet and your graph. See you next time.",
        "Về nhà, hoàn thành bảng tính và đồ thị. Hẹn gặp lại."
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
    "vi": "Bài 5. Tốc độ và vận tốc",
    "en": "Lesson 5. Speed and velocity"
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
      "vi": "Thời lượng: 2 tiết · Tuần 4 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 4 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start Lesson 5: speed and velocity.",
     "Hôm nay chúng ta học Bài 5: Tốc độ và vận tốc."
    ],
    [
     "In everyday English, speed and velocity sound the same. In physics, they are different. Let's find out why.",
     "Trong tiếng Anh hằng ngày, speed và velocity nghe như nhau. Trong vật lí, chúng khác nhau. Cùng tìm hiểu vì sao."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 5, please.",
     "Các em mở sách đến Bài 5."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "speed",
     "/spiːd/",
     "tốc độ"
    ],
    [
     "velocity",
     "/vəˈlɒsəti/",
     "vận tốc"
    ],
    [
     "kinematics",
     "/ˌkɪnɪˈmætɪks/",
     "động học"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 4). Tiết 1: từ vựng (slide 4), khởi động (ô chữ ôn Bài 4), I. Tốc độ (trung bình, tức thời), II.1–2 Vận tốc trung bình, vận tốc tức thời, phân biệt tốc độ – vận tốc (slide 1–14). Tiết 2: ví dụ lộ trình ABC, tốc độ từ đồ thị d–t, II.3 Tổng hợp vận tốc, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 15–30; slide 20, 21, 24, 25, 27, 29 là phần thêm). Nếu thiếu giờ: hoạt động đo tốc độ (slide 22–23) giao làm ở nhà theo nhóm; bài con kiến – người bơi, xe A–B–C (slide 24–25, phần thêm) giao về nhà. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Trình bày được khái niệm tốc độ trung bình, tốc độ tức thời, vận tốc trung bình, vận tốc tức thời.",
       "en": "Explain average speed, instantaneous speed, average velocity and instantaneous velocity."
      },
      {
       "vi": "Rút ra được công thức tính tốc độ trung bình và vận tốc; phân biệt tốc độ (vô hướng) và vận tốc (vectơ).",
       "en": "Derive the formulas for average speed and velocity; tell speed (a scalar) from velocity (a vector)."
      },
      {
       "vi": "Tính được tốc độ từ độ dốc của đồ thị độ dịch chuyển – thời gian; vận dụng công thức vào bài tập thực tế.",
       "en": "Find speed from the slope of a displacement–time graph; use the formulas in real-life problems."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: tự xác định tốc độ của bản thân; dùng đúng từ “tốc độ”, “vận tốc”; tổng hợp hai vận tốc cùng phương và vuông góc; đọc, phân tích số liệu thực tế.",
      "en": "**Skills**: measure your own speed; use the words “speed” and “velocity” correctly; add two velocities along the same line or at right angles; read and analyse real data."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú, chủ động liên hệ thực tế; khách quan, trung thực khi xử lí số liệu.",
      "en": "**Attitudes**: be curious and link physics to real life; be objective and honest with your data."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn four quantities: average speed, instantaneous speed, average velocity and instantaneous velocity.",
     "Chúng ta học bốn đại lượng: tốc độ trung bình, tốc độ tức thời, vận tốc trung bình và vận tốc tức thời."
    ],
    [
     "We will also add two velocities, for example a boat on a river.",
     "Chúng ta cũng sẽ tổng hợp hai vận tốc, ví dụ chiếc thuyền trên sông."
    ]
   ],
   "hoiGV": [
    [
     "Which word is a vector: speed or velocity? Make a guess.",
     "Từ nào là đại lượng vectơ: speed hay velocity? Em thử đoán.",
     "Velocity (vận tốc) – we will check it today."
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
     "average",
     "/ˈævərɪdʒ/",
     "trung bình"
    ],
    [
     "instantaneous",
     "/ˌɪnstənˈteɪniəs/",
     "tức thời"
    ],
    [
     "scalar",
     "/ˈskeɪlə(r)/",
     "vô hướng"
    ],
    [
     "vector",
     "/ˈvektə(r)/",
     "vectơ"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Chỉ cần đọc lướt; cuối bài quay lại kiểm tra."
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
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Quản lí dữ liệu: sắp xếp số liệu tốc độ, vận tốc đo được vào bảng tính có cấu trúc.",
         "en": "Manage data: organise measured speed and velocity data in a structured spreadsheet."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Tích hợp nội dung số: đưa số liệu đo vào đồ thị độ dịch chuyển – thời gian, rút ra tính chất chuyển động.",
         "en": "Integrate digital content: put measured data into a displacement–time graph and find out how the object moves."
        }
       ],
       [
        {
         "vi": "5.1.NC1b",
         "en": "5.1.NC1b"
        },
        {
         "vi": "Giải quyết vấn đề kĩ thuật: xử lí sự cố khi dùng phần mềm phân tích video hoặc cảm biến đo tốc độ.",
         "en": "Solve technical problems: fix problems with video analysis software or speed sensors."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Đánh giá độ chính xác của công cụ AI khi phân tích dữ liệu chuyển động; so sánh với cách đo, tính thủ công; xác định vận tốc tức thời từ mô hình dữ liệu.",
         "en": "Judge how accurate an AI tool is with motion data; compare it with measuring and calculating by hand; find instantaneous velocity from a data model."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả hệ thống đo tốc độ tự động: cảm biến (đầu vào) → thuật toán (xử lí) → hiển thị (đầu ra).",
         "en": "Describe an automatic speed-measuring system: sensor (input) → algorithm (processing) → display (output)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use digital tools: a phone camera, a spreadsheet and an AI chatbot.",
     "Trong bài này, chúng ta còn dùng công cụ số: camera điện thoại, bảng tính và trợ lí AI."
    ],
    [
     "AI can be fast, but it can be wrong. We always check its answers with physics formulas.",
     "AI có thể nhanh nhưng có thể sai. Chúng ta luôn kiểm chứng câu trả lời bằng công thức vật lí."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever used a spreadsheet to draw a graph?",
     "Em đã từng dùng bảng tính để vẽ đồ thị chưa?",
     "Yes/No – Excel or Google Sheets (Excel hoặc Google Trang tính)."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "algorithm",
     "/ˈælɡərɪðəm/",
     "thuật toán"
    ],
    [
     "accuracy",
     "/ˈækjərəsi/",
     "độ chính xác"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Các năng lực này được thực hiện ở slide 16 (đồ thị d–t), slide 22 (đo tốc độ bằng video/bảng tính) và slide 23 (đánh giá AI, hệ thống đo tự động)."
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
        "average speed",
        "tốc độ trung bình",
        "A car travels 180 km in 3 hours, so its average speed is 60 km/h."
       ],
       [
        "instantaneous speed",
        "tốc độ tức thời",
        "Traffic police use a radar gun to check a vehicle's instantaneous speed."
       ],
       [
        "velocity",
        "vận tốc",
        "An aircraft can have a speed of 200 m/s and a velocity of 200 m/s due north."
       ],
       [
        "average velocity",
        "vận tốc trung bình",
        "An object completing one full circuit of a circular track has zero average velocity because its displacement is zero."
       ],
       [
        "instantaneous velocity",
        "vận tốc tức thời",
        "At a particular instant, a car is travelling east at 20 m/s, so its instantaneous velocity is 20 m/s east."
       ],
       [
        "vector addition",
        "phép cộng vectơ",
        "Vector addition is used to combine two velocities that act in different directions into a single resultant velocity."
       ],
       [
        "vector addition of velocities",
        "tổng hợp vận tốc",
        "When a boat moves across a flowing river, vector addition of velocities is used to determine its velocity relative to the riverbank."
       ],
       [
        "relative to",
        "tương đối so với / so với",
        "A passenger's velocity relative to the train is different from their velocity relative to the ground."
       ],
       [
        "speedometer",
        "đồng hồ tốc độ (tốc kế)",
        "A speedometer shows the instantaneous speed of a moving car."
       ],
       [
        "same direction / opposite direction",
        "cùng chiều / ngược chiều",
        "Two velocities in the same direction can be added directly, whereas velocities in opposite directions are combined by subtraction."
       ],
       [
        "convert … from (unit) to (unit)",
        "đổi … từ (đơn vị) sang (đơn vị)",
        "Convert the speed from kilometres per hour to metres per second before using the formula."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Tốc độ trung bình bằng quãng đường đi được chia cho thời gian.”",
       "en": "Useful language: “The average speed equals the distance travelled divided by the time taken.”"
      },
      {
       "vi": "Mẫu câu: “Vận tốc của hành khách so với mặt đất là … mét trên giây, theo chiều chuyển động của tàu.”",
       "en": "Useful language: “The velocity of the passenger relative to the ground is … metres per second in the direction of the train.”"
      },
      {
       "vi": "Mẫu câu: “Trước hết, đổi tốc độ từ ki-lô-mét trên giờ sang mét trên giây.”",
       "en": "Useful language: “First, convert the speed from kilometres per hour to metres per second.”"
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
     "Listen and repeat: velocity, instantaneous velocity, speedometer.",
     "Nghe và nhắc lại: velocity, instantaneous velocity, speedometer."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “vận tốc”?",
     "Từ nào có nghĩa là “vận tốc”?",
     "Velocity."
    ],
    [
     "What does a speedometer show: average speed or instantaneous speed?",
     "Tốc kế chỉ tốc độ trung bình hay tốc độ tức thời?",
     "Instantaneous speed (tốc độ tức thời)."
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
     "velocity",
     "/vəˈlɒsəti/",
     "vận tốc"
    ],
    [
     "instantaneous",
     "/ˌɪnstənˈteɪniəs/",
     "tức thời"
    ],
    [
     "speedometer",
     "/spiːˈdɒmɪtə(r)/",
     "đồng hồ tốc độ (tốc kế)"
    ],
    [
     "relative to",
     "/ˈrelətɪv tə/",
     "so với"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (velocity, instantaneous, speedometer); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 28: average speed, instantaneous speed, average velocity, speedometer). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 2 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vận động viên chạy nhanh nhất ở cự li nào?",
    "en": "Period 1 · Activity 1. Warm-up: over which distance do runners run fastest?"
   },
   "tieu": {
    "vi": "Trò chơi ô chữ: ôn Bài 4",
    "en": "Crossword: review Lesson 4"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "VELOCITY",
      "hang": [
       {
        "dap": "VECTOR",
        "vt": 0,
        "goiY": {
         "vi": "Để tổng hợp các độ dịch chuyển, ta dùng phép cộng … (6 chữ cái).",
         "en": "To add displacements, we use … addition (6 letters)."
        }
       },
       {
        "dap": "EQUAL",
        "vt": 0,
        "goiY": {
         "vi": "Vật chuyển động thẳng, không đổi chiều: độ lớn độ dịch chuyển và quãng đường đi được … nhau.",
         "en": "Moving in a straight line without turning back: the magnitude of the displacement and the distance travelled are …"
        }
       },
       {
        "dap": "DISPLACEMENT",
        "vt": 4,
        "goiY": {
         "vi": "Đại lượng cho biết cả độ dài và hướng của sự thay đổi vị trí.",
         "en": "The quantity that gives both the length and the direction of a change in position."
        }
       },
       {
        "dap": "POSITION",
        "vt": 1,
        "goiY": {
         "vi": "Chuyển động là sự thay đổi … của vật này so với vật khác.",
         "en": "Motion is a change in the … of an object relative to another object."
        }
       },
       {
        "dap": "REFERENCE",
        "vt": 7,
        "goiY": {
         "vi": "Cột cây số ghi “Đồng Nai 790 km” đóng vai trò là vật mốc: … object.",
         "en": "A kilometre post that says “Dong Nai 790 km” is a … object."
        }
       },
       {
        "dap": "DIFFERENT",
        "vt": 1,
        "goiY": {
         "vi": "Độ dịch chuyển và quãng đường đi được là hai đại lượng … nhau.",
         "en": "Displacement and distance travelled are two … quantities."
        }
       },
       {
        "dap": "DISTANCE",
        "vt": 3,
        "goiY": {
         "vi": "Độ dài đường đi của vật: … travelled (quãng đường).",
         "en": "The length of the path of an object: … travelled."
        }
       },
       {
        "dap": "SYSTEM",
        "vt": 1,
        "goiY": {
         "vi": "Hệ quy chiếu gồm vật mốc, hệ toạ độ (coordinate …), gốc thời gian và đồng hồ.",
         "en": "A frame of reference has a reference object, a coordinate …, a time origin and a clock."
        }
       }
      ],
      "loiKet": {
       "vi": "VELOCITY – vận tốc, đại lượng chính của bài hôm nay!",
       "en": "VELOCITY – the key quantity of today's lesson!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are eight rows and one secret keyword.",
     "Chúng ta chơi ô chữ. Có tám hàng ngang và một từ khoá bí mật."
    ],
    [
     "All the words come from Lesson 4: displacement and distance travelled.",
     "Tất cả các từ đều thuộc Bài 4: độ dịch chuyển và quãng đường đi được."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which row do you choose?",
     "Đội em chọn hàng số mấy?",
     ""
    ],
    [
     "Can you spell it, please?",
     "Em đánh vần từ đó được không?",
     "P-O-S-I-T-I-O-N…"
    ],
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "VELOCITY (vận tốc)."
    ]
   ],
   "lenh": [
    [
     "Let's divide the class into four teams.",
     "Cả lớp chia thành bốn đội."
    ],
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
    ],
    [
     "reference object",
     "/ˈrefrəns ˈɒbdʒɪkt/",
     "vật mốc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Trò chơi ô chữ” (6 câu hỏi ôn Bài 4: cộng vectơ, vật mốc, bằng nhau, vị trí, độ dịch chuyển, khác nhau). Ở đây chuyển sang tiếng Anh, thêm 2 hàng (DISTANCE, SYSTEM) để đủ 8 chữ VELOCITY. Bấm số hàng → máy đọc gợi ý tiếng Anh; đội đúng bấm “✓ Mở hàng” và cộng điểm. Rà soát theo tài liệu tập huấn (13/12/2026): ô chữ còn 3 phút (mở khoảng 4 hàng rồi cho đoán từ khoá VELOCITY), mục tiêu và năng lực số mỗi slide 1 phút, để dành 4 phút cho slide từ vựng (slide 4), Tiết 1 đúng 45 phút; Tiết 2 trước đây 66 phút, nay 45 phút: slide 20, 24, 25, 27 chuyển thành phần thêm, hộp quà (slide 26) còn 4 phút."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vận động viên chạy nhanh nhất ở cự li nào?",
    "en": "Period 1 · Activity 1. Warm-up: over which distance do runners run fastest?"
   },
   "tieu": {
    "vi": "Làm sao biết vật chuyển động nhanh hay chậm?",
    "en": "How do we know if something moves fast or slowly?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Cách 1:** So sánh quãng đường đi được trong cùng một khoảng thời gian (ví dụ trong 1 s).",
       "en": "**Way 1:** Compare the distances travelled in the same time (for example, in 1 s)."
      },
      {
       "vi": "**Cách 2:** So sánh thời gian để đi cùng một quãng đường (ví dụ 100 m).",
       "en": "**Way 2:** Compare the times taken to travel the same distance (for example, 100 m)."
      }
     ]
    },
    {
     "p": {
      "vi": "Hoạt động (SGK, Bảng 5.1): một vận động viên chạy ba cự li. Dùng hai cách trên để tìm cự li vận động viên chạy nhanh nhất. Số liệu theo Bảng 5.1 SGK.",
      "en": "Activity (textbook, Table 5.1): one athlete runs three distances. Use both ways to find the distance where the athlete runs fastest. The data are from Table 5.1 in the textbook."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cự li",
        "en": "Distance"
       },
       {
        "vi": "Thời gian",
        "en": "Time"
       },
       {
        "vi": "Cách 1: quãng đường trong 1 s",
        "en": "Way 1: distance in 1 s"
       },
       {
        "vi": "Cách 2: thời gian chạy 100 m",
        "en": "Way 2: time for 100 m"
       }
      ],
      "hang": [
       [
        {
         "vi": "100 m",
         "en": "100 m"
        },
        {
         "vi": "9,98 s",
         "en": "9.98 s"
        },
        {
         "vi": "100 : 9,98 ≈ 10,02 m",
         "en": "100 ÷ 9.98 ≈ 10.02 m"
        },
        {
         "vi": "9,98 s",
         "en": "9.98 s"
        }
       ],
       [
        {
         "vi": "200 m",
         "en": "200 m"
        },
        {
         "vi": "19,94 s",
         "en": "19.94 s"
        },
        {
         "vi": "200 : 19,94 ≈ 10,03 m",
         "en": "200 ÷ 19.94 ≈ 10.03 m"
        },
        {
         "vi": "19,94 : 2 = 9,97 s",
         "en": "19.94 ÷ 2 = 9.97 s"
        }
       ],
       [
        {
         "vi": "400 m",
         "en": "400 m"
        },
        {
         "vi": "43,45 s",
         "en": "43.45 s"
        },
        {
         "vi": "400 : 43,45 ≈ 9,21 m",
         "en": "400 ÷ 43.45 ≈ 9.21 m"
        },
        {
         "vi": "43,45 : 4 ≈ 10,86 s",
         "en": "43.45 ÷ 4 ≈ 10.86 s"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "→ Vận động viên chạy nhanh nhất ở cự li **200 m** (đi được xa nhất trong 1 s, cần ít thời gian nhất cho 100 m).",
      "en": "→ The athlete runs fastest over **200 m** (the longest distance in 1 s, the shortest time for 100 m)."
     }
    }
   ],
   "giang": [
    [
     "How do we know who is faster? There are two ways.",
     "Làm sao biết ai nhanh hơn? Có hai cách."
    ],
    [
     "Way one: compare the distance in one second. Way two: compare the time for the same distance.",
     "Cách một: so sánh quãng đường trong một giây. Cách hai: so sánh thời gian đi cùng một quãng đường."
    ],
    [
     "Both ways give the same answer: the athlete is fastest in the 200-metre race, but only just faster than in the 100-metre race.",
     "Cả hai cách cho cùng kết quả: vận động viên chạy nhanh nhất ở cự li 200 mét, chỉ nhỉnh hơn cự li 100 mét một chút."
    ]
   ],
   "hoiGV": [
    [
     "In way one, what do we divide?",
     "Ở cách 1, ta chia cái gì cho cái gì?",
     "Distance divided by time (quãng đường chia thời gian)."
    ],
    [
     "Why is the athlete slower in the 400-metre race?",
     "Vì sao ở cự li 400 m vận động viên chạy chậm hơn?",
     "The athlete gets tired over a long distance – free answer (mệt khi chạy xa)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Use your calculators.",
     "Làm theo cặp. Dùng máy tính cầm tay."
    ],
    [
     "Fill in the last two columns.",
     "Điền hai cột cuối."
    ]
   ],
   "tu": [
    [
     "athlete",
     "/ˈæθliːt/",
     "vận động viên"
    ],
    [
     "distance",
     "/ˈdɪstəns/",
     "quãng đường, cự li"
    ],
    [
     "compare",
     "/kəmˈpeə(r)/",
     "so sánh"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Xác định độ nhanh chậm của chuyển động” và hoạt động Bảng 5.1 (vận động viên Nam Phi, kết luận: nhanh nhất ở cự li 200 m). PowerPoint không còn số liệu; rà soát 13/12/2026 đã thay số liệu minh hoạ bằng số liệu Bảng 5.1 SGK (100 m: 9,98 s; 200 m: 19,94 s; 400 m: 43,45 s – theo lời giải SGK trên vietjack.com và loigiaihay.com, hai nguồn trùng nhau; thầy/cô đối chiếu lại với SGK in). Đã tính lại: 10,02 – 10,03 – 9,21 m/s; 9,98 – 9,97 – 10,86 s cho 100 m (vietjack in nhầm 10,68 s). Hai cự li 100 m và 200 m chênh nhau rất ít: kết luận 200 m nhanh nhất chỉ hơn 0,01 m/s, nên nhắc học sinh giữ 2 chữ số thập phân. Cách 1 dẫn tới khái niệm tốc độ = quãng đường / thời gian."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tốc độ trung bình và tốc độ tức thời",
    "en": "Period 1 · Activity 2.1. Average speed and instantaneous speed"
   },
   "tieu": {
    "vi": "1. Tốc độ trung bình",
    "en": "1. Average speed"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Tốc độ trung bình** = quãng đường đi được : thời gian đi hết quãng đường đó. Tốc độ trung bình cho biết độ nhanh, chậm của chuyển động.",
      "en": "**Average speed** = distance travelled ÷ time taken. Average speed tells us how fast or slowly an object moves."
     }
    },
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**v_tb = s / t**",
          "en": "**v_tb = s / t**"
         },
         {
          "vi": "Nếu tại t₁ vật đã đi được s₁, tại t₂ đã đi được s₂: **v_tb = Δs / Δt = (s₂ − s₁) / (t₂ − t₁)**",
          "en": "If the object has travelled s₁ at t₁ and s₂ at t₂: **v_tb = Δs / Δt = (s₂ − s₁) / (t₂ − t₁)**"
         }
        ]
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "s: quãng đường đi được (m); t: thời gian (s).",
          "en": "s: distance travelled (m); t: time (s)."
         },
         {
          "vi": "Đơn vị SI: m/s; thường dùng: km/h.",
          "en": "SI unit: m/s; we also use km/h."
         },
         {
          "vi": "1 m/s = 3,6 km/h; ví dụ 72 km/h = 72 : 3,6 = 20 m/s.",
          "en": "1 m/s = 3.6 km/h; for example, 72 km/h = 72 ÷ 3.6 = 20 m/s."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đổi 54 km/h ra m/s.",
       "en": "Convert 54 km/h to m/s."
      },
      "chon": [
       {
        "vi": "15 m/s",
        "en": "15 m/s"
       },
       {
        "vi": "194,4 m/s",
        "en": "194.4 m/s"
       },
       {
        "vi": "5,4 m/s",
        "en": "5.4 m/s"
       },
       {
        "vi": "54 m/s",
        "en": "54 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "54 km/h = 54 000 m / 3 600 s = 15 m/s (hay 54 : 3,6 = 15).",
       "en": "54 km/h = 54 000 m / 3 600 s = 15 m/s (or 54 ÷ 3.6 = 15)."
      }
     }
    }
   ],
   "giang": [
    [
     "Average speed is distance travelled divided by time taken.",
     "Tốc độ trung bình bằng quãng đường đi được chia cho thời gian."
    ],
    [
     "The SI unit is metres per second. On the road, we often use kilometres per hour.",
     "Đơn vị SI là mét trên giây. Trên đường, ta thường dùng ki-lô-mét trên giờ."
    ],
    [
     "To change kilometres per hour to metres per second, divide by three point six.",
     "Để đổi km/h ra m/s, ta chia cho 3,6."
    ]
   ],
   "hoiGV": [
    [
     "Why is one metre per second equal to three point six kilometres per hour?",
     "Vì sao 1 m/s bằng 3,6 km/h?",
     "1 m/s = 0.001 km / (1/3600 h) = 3.6 km/h."
    ],
    [
     "How do you read “m/s” in English?",
     "Đọc “m/s” bằng tiếng Anh thế nào?",
     "Metres per second."
    ]
   ],
   "lenh": [
    [
     "Copy the formula into your notebook.",
     "Chép công thức vào vở."
    ]
   ],
   "tu": [
    [
     "average speed",
     "/ˈævərɪdʒ spiːd/",
     "tốc độ trung bình"
    ],
    [
     "distance travelled",
     "/ˈdɪstəns ˈtrævld/",
     "quãng đường đi được"
    ],
    [
     "metre per second",
     "/ˈmiːtə pə ˈsekənd/",
     "mét trên giây"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “1. Tốc độ trung bình” (tốc độ trung bình = quãng đường đi được / thời gian; s₁ tại t₁, s₂ tại t₂). Công thức trong PowerPoint bị mất khi đọc, đã viết lại theo SGK. Nhấn mạnh: tốc độ trung bình luôn dương (hoặc bằng 0), không có hướng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tốc độ trung bình và tốc độ tức thời",
    "en": "Period 1 · Activity 2.1. Average speed and instantaneous speed"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1",
    "en": "Worksheet 1"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Tại sao tốc độ trong công thức (5.1b) được gọi là tốc độ trung bình?",
      "en": "**Question 1.** Why is the speed in formula (5.1b) called the average speed?"
     }
    },
    {
     "p": {
      "vi": "→ Vì nó được tính cho cả một khoảng thời gian Δt: trong khoảng đó vật có lúc nhanh, lúc chậm; v_tb chỉ cho biết “trung bình” mỗi giây vật đi được bao nhiêu mét.",
      "en": "→ Because we calculate it for a whole time interval Δt. In that time the object can be faster or slower; v_tb only tells us how many metres it travels in each second “on average”."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Bảng 5.2 SGK: thành tích chạy 100 m của một nữ vận động viên Việt Nam. Tính tốc độ trung bình ra m/s và km/h:",
      "en": "**Question 2.** Table 5.2 in the textbook: a Vietnamese woman athlete's times in the 100 m race. Find the average speed in m/s and km/h:"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Giải đấu (100 m)",
        "en": "Competition (100 m)"
       },
       {
        "vi": "Thời gian",
        "en": "Time"
       },
       {
        "vi": "v_tb (m/s)",
        "en": "v_tb (m/s)"
       },
       {
        "vi": "v_tb (km/h)",
        "en": "v_tb (km/h)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Giải điền kinh quốc gia 2016",
         "en": "National athletics championships 2016"
        },
        {
         "vi": "11,64 s",
         "en": "11.64 s"
        },
        {
         "vi": "100 : 11,64 ≈ 8,59",
         "en": "100 ÷ 11.64 ≈ 8.59"
        },
        {
         "vi": "8,59 × 3,6 ≈ 30,9",
         "en": "8.59 × 3.6 ≈ 30.9"
        }
       ],
       [
        {
         "vi": "SEA Games 29 (2017)",
         "en": "SEA Games 29 (2017)"
        },
        {
         "vi": "11,56 s",
         "en": "11.56 s"
        },
        {
         "vi": "100 : 11,56 ≈ 8,65",
         "en": "100 ÷ 11.56 ≈ 8.65"
        },
        {
         "vi": "8,65 × 3,6 ≈ 31,1",
         "en": "8.65 × 3.6 ≈ 31.1"
        }
       ],
       [
        {
         "vi": "SEA Games 30 (2019)",
         "en": "SEA Games 30 (2019)"
        },
        {
         "vi": "11,54 s",
         "en": "11.54 s"
        },
        {
         "vi": "100 : 11,54 ≈ 8,67",
         "en": "100 ÷ 11.54 ≈ 8.67"
        },
        {
         "vi": "8,67 × 3,6 ≈ 31,2",
         "en": "8.67 × 3.6 ≈ 31.2"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Work in groups of four. You have four minutes.",
     "Làm việc nhóm bốn người. Các em có bốn phút."
    ],
    [
     "Divide the distance, one hundred metres, by the time in seconds.",
     "Chia quãng đường 100 mét cho thời gian tính bằng giây."
    ],
    [
     "Multiply by three point six to get kilometres per hour.",
     "Nhân với 3,6 để được km/h."
    ]
   ],
   "hoiGV": [
    [
     "In which competition did she run fastest? How do you know?",
     "Ở giải nào chị ấy chạy nhanh nhất? Vì sao em biết?",
     "SEA Games 30 (2019): the shortest time, 11.54 s, gives the highest average speed, about 8.67 m/s (thời gian ngắn nhất, tốc độ lớn nhất)."
    ],
    [
     "Is the runner's speed the same at every moment?",
     "Tốc độ của người chạy có như nhau ở mọi thời điểm không?",
     "No – that is why it is an average (không, nên gọi là trung bình)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four.",
     "Làm việc nhóm bốn người."
    ],
    [
     "Time's up! Group 2, show your answers.",
     "Hết giờ! Nhóm 2 trình bày đáp án."
    ]
   ],
   "tu": [
    [
     "worksheet",
     "/ˈwɜːkʃiːt/",
     "phiếu học tập"
    ],
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi (đơn vị)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 1” (Câu 1 và Câu 2 – Bảng 5.2). PowerPoint không còn số liệu Bảng 5.2; rà soát 13/12/2026 đã thay số liệu minh hoạ bằng số liệu Bảng 5.2 SGK (100 m nữ: 11,64 s – giải quốc gia 2016; 11,56 s – SEA Games 29 năm 2017; 11,54 s – SEA Games 30 năm 2019; theo lời giải SGK trên vietjack.com và loigiaihay.com, thầy/cô đối chiếu lại với SGK in). Đã tính lại: 360/11,64 ≈ 30,93; 360/11,56 ≈ 31,14; 360/11,54 ≈ 31,20 km/h (làm tròn 1 chữ số thập phân). Công thức (5.1b) là v_tb = Δs/Δt (câu hỏi SGK nhắc đúng số hiệu này)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tốc độ trung bình và tốc độ tức thời",
    "en": "Period 1 · Activity 2.1. Average speed and instantaneous speed"
   },
   "tieu": {
    "vi": "2. Tốc độ tức thời",
    "en": "2. Instantaneous speed"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai05/toc-ke.svg",
        "w": 520,
        "h": 390,
        "alt": "Tốc kế của xe chỉ tốc độ tức thời",
        "chu": {
         "vi": "Tốc kế chỉ tốc độ tức thời của xe.",
         "en": "A speedometer shows the instantaneous speed of a vehicle."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Số chỉ của tốc kế cho biết tốc độ của xe **vào thời điểm** người lái đọc số chỉ.",
         "en": "The reading on a speedometer tells us the speed of the vehicle **at the moment** the driver reads it."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "**Tốc độ tức thời** là tốc độ tại một thời điểm xác định (tốc độ trung bình trong khoảng thời gian rất nhỏ).",
          "en": "**Instantaneous speed** is the speed at a particular moment (the average speed over a very short time)."
         },
         {
          "vi": "Chuyển động đều: tốc độ tức thời không đổi và bằng tốc độ trung bình.",
          "en": "In uniform motion, the instantaneous speed is constant and equals the average speed."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Tốc kế của xe máy chỉ đại lượng nào?",
          "en": "What does the speedometer of a motorbike show?"
         },
         "chon": [
          {
           "vi": "Tốc độ tức thời",
           "en": "Instantaneous speed"
          },
          {
           "vi": "Tốc độ trung bình",
           "en": "Average speed"
          },
          {
           "vi": "Quãng đường đi được",
           "en": "Distance travelled"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Tốc kế chỉ tốc độ tại thời điểm đọc số – tốc độ tức thời.",
          "en": "It shows the speed at the moment we read it – the instantaneous speed."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the speedometer. What does the number tell us?",
     "Nhìn tốc kế. Con số cho ta biết điều gì?"
    ],
    [
     "It tells us the speed at this moment. We call it the instantaneous speed.",
     "Nó cho biết tốc độ tại thời điểm này. Ta gọi là tốc độ tức thời."
    ],
    [
     "When a car moves at a constant speed, the instantaneous speed equals the average speed.",
     "Khi xe chạy với tốc độ không đổi, tốc độ tức thời bằng tốc độ trung bình."
    ]
   ],
   "hoiGV": [
    [
     "Is the speed on a speed limit sign an average or an instantaneous speed?",
     "Tốc độ ghi trên biển báo tốc độ tối đa là tốc độ trung bình hay tức thời?",
     "Instantaneous speed – you must not go faster at any moment (tức thời)."
    ]
   ],
   "lenh": [
    [
     "Look at the picture.",
     "Các em nhìn hình."
    ]
   ],
   "tu": [
    [
     "instantaneous speed",
     "/ˌɪnstənˈteɪniəs spiːd/",
     "tốc độ tức thời"
    ],
    [
     "speedometer",
     "/spiːˈdɒmɪtə(r)/",
     "tốc kế"
    ],
    [
     "uniform motion",
     "/ˈjuːnɪfɔːm ˈməʊʃn/",
     "chuyển động đều"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Hãy quan sát và cho biết ý nghĩa của con số trên tốc kế” và “2. Tốc độ tức thời”. Hình tốc kế dùng lại từ trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tốc độ trung bình và tốc độ tức thời",
    "en": "Period 1 · Activity 2.1. Average speed and instantaneous speed"
   },
   "tieu": {
    "vi": "Phiếu học tập số 2: Bố chở bạn A đi học",
    "en": "Worksheet 2: Going to school by motorbike"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bố đưa bạn A đi học bằng xe máy lúc 7 giờ. Sau 5 phút, xe đạt tốc độ 30 km/h. Sau 10 phút nữa, xe tăng tốc thêm 15 km/h. Đến gần trường, xe giảm dần tốc độ và dừng trước cổng trường lúc 7 giờ 30 phút. a) Tính tốc độ trung bình của xe, biết quãng đường từ nhà đến trường dài 15 km. b) Tính tốc độ của xe lúc 7 giờ 15 phút và 7 giờ 30 phút. Đó là tốc độ gì?",
      "en": "At 7:00, A's father takes A to school by motorbike. After 5 minutes, the speed is 30 km/h. 10 minutes later, the bike speeds up by 15 km/h more. Near the school, it slows down and stops at the gate at 7:30. a) Find the average speed. The distance from home to school is 15 km. b) Find the speed at 7:15 and at 7:30. What kind of speed is it?"
     }
    },
    {
     "ds": [
      {
       "vi": "a) Δt = 7 h 30 min − 7 h = 30 min = 0,5 h → **v_tb = s / t = 15 / 0,5 = 30 km/h**.",
       "en": "a) Δt = 7:30 − 7:00 = 30 min = 0.5 h → **v_tb = s / t = 15 / 0.5 = 30 km/h**."
      },
      {
       "vi": "b) Lúc 7 h 15 min (5 + 10 = 15 phút sau khi xuất phát): v₁ = 30 + 15 = **45 km/h**.",
       "en": "b) At 7:15 (5 + 10 = 15 minutes after starting): v₁ = 30 + 15 = **45 km/h**."
      },
      {
       "vi": "Lúc 7 h 30 min xe dừng trước cổng trường: v₂ = **0 km/h**.",
       "en": "At 7:30 the bike stops at the gate: v₂ = **0 km/h**."
      },
      {
       "vi": "v₁, v₂ là **tốc độ tức thời** (tốc độ tại một thời điểm).",
       "en": "v₁ and v₂ are **instantaneous speeds** (speeds at a moment)."
      }
     ]
    }
   ],
   "giang": [
    [
     "The trip takes thirty minutes, that is zero point five hours.",
     "Chuyến đi mất 30 phút, tức là 0,5 giờ."
    ],
    [
     "So the average speed is fifteen divided by zero point five: thirty kilometres per hour.",
     "Vậy tốc độ trung bình là 15 chia 0,5: 30 km/h."
    ],
    [
     "At seven thirty the bike stops, so its instantaneous speed is zero.",
     "Lúc 7 giờ 30 xe dừng, nên tốc độ tức thời bằng 0."
    ]
   ],
   "hoiGV": [
    [
     "Is the average speed thirty kilometres per hour at every moment?",
     "Có phải lúc nào xe cũng chạy 30 km/h không?",
     "No. At 7:15 it is 45 km/h, at 7:30 it is 0 (không)."
    ],
    [
     "Why must we change thirty minutes into hours?",
     "Vì sao phải đổi 30 phút ra giờ?",
     "Because the distance is in km and we want km/h."
    ]
   ],
   "lenh": [
    [
     "Read the problem carefully.",
     "Đọc kĩ đề bài."
    ],
    [
     "Who can come to the board?",
     "Em nào lên bảng?"
    ]
   ],
   "tu": [
    [
     "speed up",
     "/spiːd ʌp/",
     "tăng tốc"
    ],
    [
     "slow down",
     "/sləʊ daʊn/",
     "giảm tốc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 2” (lời giải trong PowerPoint: Δt = 0,5 h; v₁ = 45 km/h; v₂ = 0; là tốc độ tức thời). Đã tính lại: 15 / 0,5 = 30 km/h. Dùng ví dụ để thấy tốc độ trung bình khác tốc độ tức thời."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận tốc",
    "en": "Period 1 · Activity 2.2. Velocity"
   },
   "tieu": {
    "vi": "II. Vận tốc – Chỉ biết tốc độ đã đủ chưa?",
    "en": "II. Velocity – Is speed enough?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai05/nga-tu.svg",
        "w": 800,
        "h": 460,
        "alt": "Ngã tư O, đường tròn bán kính 1,5 km; bốn điểm E (Bắc), F, G, H cách O 1,5 km",
        "chu": {
         "vi": "Mọi điểm trên đường tròn đều cách ngã tư 1,5 km (hình tự vẽ, ý theo Hình 5.1 SGK).",
         "en": "Every point on the circle is 1.5 km from the crossroads (diagram based on Figure 5.1)."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Người đi xe máy rời ngã tư O với tốc độ trung bình 30 km/h. Sau 3 phút, người đó ở đâu?",
         "en": "A motorbike leaves crossroads O at an average speed of 30 km/h. Where is it after 3 minutes?"
        }
       },
       {
        "p": {
         "vi": "3 min = 0,05 h → s = v·t = 30 · 0,05 = **1,5 km**. Nhưng có rất nhiều điểm cách O 1,5 km!",
         "en": "3 min = 0.05 h → s = v·t = 30 × 0.05 = **1.5 km**. But there are many points 1.5 km from O!"
        }
       },
       {
        "p": {
         "vi": "Nếu biết thêm **hướng Bắc** → người đó đến **E**.",
         "en": "If we also know the direction is **north** → the bike reaches **E**."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Để biết vị trí của vật, cần biết: tốc độ, **hướng chuyển động** và thời gian → cần đại lượng **vận tốc**.",
          "en": "To find the position, we need the speed, the **direction of motion** and the time → we need **velocity**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The motorbike travels one point five kilometres. But in which direction?",
     "Xe máy đi được 1,5 km. Nhưng theo hướng nào?"
    ],
    [
     "Speed alone is not enough. We also need the direction.",
     "Chỉ biết tốc độ thì chưa đủ. Ta còn cần biết hướng."
    ],
    [
     "Speed together with direction gives us velocity.",
     "Tốc độ cùng với hướng cho ta vận tốc."
    ]
   ],
   "hoiGV": [
    [
     "Can you find the position after three minutes?",
     "Em xác định được vị trí sau 3 phút không?",
     "No, only that it is 1.5 km from O (chỉ biết cách O 1,5 km)."
    ],
    [
     "If the bike goes north, where is it?",
     "Nếu xe đi theo hướng Bắc thì đến đâu?",
     "At point E."
    ]
   ],
   "lenh": [
    [
     "Point to the north on the map.",
     "Chỉ hướng Bắc trên bản đồ."
    ]
   ],
   "tu": [
    [
     "crossroads",
     "/ˈkrɒsrəʊdz/",
     "ngã tư"
    ],
    [
     "direction",
     "/dəˈrekʃn/",
     "hướng"
    ],
    [
     "north",
     "/nɔːθ/",
     "hướng Bắc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, hai slide “Một người đi xe máy đi từ ngã tư (Hình 5.1)…”: lần 1 không cho hướng, lần 2 thêm “theo hướng Bắc” (đáp án: điểm E). Hình được vẽ lại; nếu dùng Hình 5.1 SGK thì đối chiếu lại tên điểm."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận tốc",
    "en": "Period 1 · Activity 2.2. Velocity"
   },
   "tieu": {
    "vi": "1. Vận tốc trung bình",
    "en": "1. Average velocity"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Vận tốc trung bình** là đại lượng vectơ, bằng thương số giữa độ dịch chuyển của vật và thời gian thực hiện độ dịch chuyển đó.",
      "en": "**Average velocity** is a vector quantity. It is the displacement of an object divided by the time taken for that displacement."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**v⃗ = d⃗ / t**",
       "en": "**v⃗ = d⃗ / t**"
      },
      {
       "vi": "Chuyển động thẳng theo trục Ox: **v = Δd / Δt = (d₂ − d₁) / (t₂ − t₁)**; v > 0: vật đi theo chiều dương, v < 0: đi theo chiều âm.",
       "en": "Motion along the Ox axis: **v = Δd / Δt = (d₂ − d₁) / (t₂ − t₁)**; v > 0: the object moves in the positive direction, v < 0: in the negative direction."
      }
     ]
    },
    {
     "hinh": "vl10-bai05/bieu-dien-vecto.svg",
     "w": 800,
     "h": 320,
     "alt": "Vectơ vận tốc 30 km/h vẽ từ chiếc xe, gồm 3 đoạn, mỗi đoạn ứng với 10 km/h",
     "chu": {
      "vi": "Biểu diễn vectơ vận tốc: gốc trên vật, hướng là hướng của độ dịch chuyển, độ dài tỉ lệ với độ lớn vận tốc.",
      "en": "A velocity vector: it starts on the object, points in the direction of the displacement, and its length shows the magnitude."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một xe chạy trên trục Ox từ toạ độ 60 km đến toạ độ 20 km trong 0,5 h. Vận tốc trung bình của xe là",
       "en": "A car moves along Ox from the 60 km mark to the 20 km mark in 0.5 h. Its average velocity is"
      },
      "chon": [
       {
        "vi": "80 km/h",
        "en": "80 km/h"
       },
       {
        "vi": "−80 km/h",
        "en": "−80 km/h"
       },
       {
        "vi": "40 km/h",
        "en": "40 km/h"
       },
       {
        "vi": "−40 km/h",
        "en": "−40 km/h"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "v = (20 − 60) / 0,5 = −80 km/h: xe chạy ngược chiều dương với tốc độ 80 km/h.",
       "en": "v = (20 − 60) / 0.5 = −80 km/h: the car moves in the negative direction at 80 km/h."
      }
     }
    }
   ],
   "giang": [
    [
     "Average velocity is displacement divided by time.",
     "Vận tốc trung bình bằng độ dịch chuyển chia cho thời gian."
    ],
    [
     "Velocity is a vector. We draw it as an arrow.",
     "Vận tốc là một vectơ. Ta vẽ nó bằng một mũi tên."
    ],
    [
     "On a straight line, a minus sign means the object moves in the negative direction.",
     "Trên đường thẳng, dấu trừ nghĩa là vật chuyển động theo chiều âm."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between the two formulas, s over t and d over t?",
     "Hai công thức s/t và d/t khác nhau ở đâu?",
     "s is distance travelled; d is displacement (quãng đường / độ dịch chuyển)."
    ],
    [
     "Where does the velocity arrow start?",
     "Mũi tên vận tốc bắt đầu ở đâu?",
     "On the moving object (đặt trên vật)."
    ]
   ],
   "lenh": [
    [
     "Draw a velocity vector in your notebook. Use the scale one centimetre for ten kilometres per hour.",
     "Vẽ một vectơ vận tốc vào vở, tỉ xích 1 cm ứng với 10 km/h."
    ]
   ],
   "tu": [
    [
     "average velocity",
     "/ˈævərɪdʒ vəˈlɒsəti/",
     "vận tốc trung bình"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "độ dịch chuyển"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "scale",
     "/skeɪl/",
     "tỉ xích"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Vận tốc trung bình = độ dịch chuyển / thời gian” và “Cách biểu diễn vectơ vận tốc” (gốc nằm trên vật, hướng là hướng của độ dịch chuyển, độ dài tỉ lệ với độ lớn). Công thức dựng lại theo SGK."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận tốc",
    "en": "Period 1 · Activity 2.2. Velocity"
   },
   "tieu": {
    "vi": "2. Vận tốc tức thời",
    "en": "2. Instantaneous velocity"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Vận tốc tức thời** là vận tốc tại một thời điểm xác định (hay vận tốc trung bình tính trong khoảng thời gian rất nhỏ).",
      "en": "**Instantaneous velocity** is the velocity at a particular moment (the average velocity over a very short time)."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**v_t = Δd / Δt** với Δt rất nhỏ.",
       "en": "**v_t = Δd / Δt** with a very small Δt."
      },
      {
       "vi": "Độ lớn của vận tốc tức thời bằng tốc độ tức thời; hướng là hướng chuyển động tại thời điểm đó.",
       "en": "The magnitude of the instantaneous velocity is the instantaneous speed; its direction is the direction of motion at that moment."
      },
      {
       "vi": "Tốc độ và vận tốc có độ lớn bằng nhau khi vật chuyển động thẳng và không đổi chiều.",
       "en": "Speed and velocity have the same magnitude when the object moves in a straight line and does not turn back."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi nào độ lớn vận tốc trung bình bằng tốc độ trung bình?",
       "en": "When is the magnitude of the average velocity equal to the average speed?"
      },
      "chon": [
       {
        "vi": "Khi vật chuyển động thẳng và không đổi chiều",
        "en": "When the object moves in a straight line and does not turn back"
       },
       {
        "vi": "Khi vật chuyển động tròn",
        "en": "When the object moves in a circle"
       },
       {
        "vi": "Khi vật quay về vị trí xuất phát",
        "en": "When the object returns to its starting point"
       },
       {
        "vi": "Không bao giờ",
        "en": "Never"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khi đó quãng đường đi được bằng độ lớn độ dịch chuyển (s = d).",
       "en": "Then the distance travelled equals the magnitude of the displacement (s = d)."
      }
     }
    }
   ],
   "giang": [
    [
     "Instantaneous velocity is the velocity at one moment.",
     "Vận tốc tức thời là vận tốc tại một thời điểm."
    ],
    [
     "We find it with a very, very short time interval.",
     "Ta tìm nó bằng một khoảng thời gian rất, rất ngắn."
    ],
    [
     "Its magnitude is the instantaneous speed, and its direction is the direction of motion.",
     "Độ lớn của nó là tốc độ tức thời, còn hướng là hướng chuyển động."
    ]
   ],
   "hoiGV": [
    [
     "A car goes around a bend at a constant speed. Does its velocity change?",
     "Ô tô chạy qua khúc cua với tốc độ không đổi. Vận tốc có thay đổi không?",
     "Yes – the direction changes (có, vì hướng thay đổi)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for thirty seconds.",
     "Thảo luận với bạn bên cạnh 30 giây."
    ]
   ],
   "tu": [
    [
     "instantaneous velocity",
     "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
     "vận tốc tức thời"
    ],
    [
     "time interval",
     "/taɪm ˈɪntəvl/",
     "khoảng thời gian"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “2. Vận tốc tức thời” (vận tốc tại một thời điểm, Δt rất nhỏ; tốc độ và vận tốc có độ lớn bằng nhau khi vật chuyển động thẳng, không đổi chiều). Kí hiệu v_t: nếu SGK in khác thì sửa theo SGK."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận tốc",
    "en": "Period 1 · Activity 2.2. Velocity"
   },
   "tieu": {
    "vi": "Phân biệt tốc độ và vận tốc",
    "en": "Speed or velocity?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tiêu chí",
        "en": "Feature"
       },
       {
        "vi": "Tốc độ",
        "en": "Speed"
       },
       {
        "vi": "Vận tốc",
        "en": "Velocity"
       }
      ],
      "hang": [
       [
        {
         "vi": "Loại đại lượng",
         "en": "Type of quantity"
        },
        {
         "vi": "Vô hướng (chỉ có độ lớn)",
         "en": "Scalar (magnitude only)"
        },
        {
         "vi": "Vectơ (độ lớn và hướng)",
         "en": "Vector (magnitude and direction)"
        }
       ],
       [
        {
         "vi": "Tính theo",
         "en": "Based on"
        },
        {
         "vi": "Quãng đường đi được s",
         "en": "Distance travelled s"
        },
        {
         "vi": "Độ dịch chuyển d",
         "en": "Displacement d"
        }
       ],
       [
        {
         "vi": "Công thức trung bình",
         "en": "Average"
        },
        {
         "vi": "v_tb = s / t",
         "en": "v_tb = s / t"
        },
        {
         "vi": "v⃗ = d⃗ / t",
         "en": "v⃗ = d⃗ / t"
        }
       ],
       [
        {
         "vi": "Dấu",
         "en": "Sign"
        },
        {
         "vi": "Luôn ≥ 0",
         "en": "Always ≥ 0"
        },
        {
         "vi": "Trên trục Ox: có thể dương, âm hoặc bằng 0",
         "en": "Along Ox: positive, negative or zero"
        }
       ],
       [
        {
         "vi": "Đi một vòng về chỗ cũ",
         "en": "One lap back to the start"
        },
        {
         "vi": "Khác 0",
         "en": "Not zero"
        },
        {
         "vi": "Bằng 0",
         "en": "Zero"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu nào dùng từ đúng theo nghĩa vật lí?",
       "en": "Which sentence uses the words correctly in physics?"
      },
      "chon": [
       {
        "vi": "“Xe chạy với vận tốc 40 km/h theo hướng Bắc.”",
        "en": "“The car moves with a velocity of 40 km/h north.”"
       },
       {
        "vi": "“Vận tốc của xe là 40 km/h nên không có hướng.”",
        "en": "“The velocity of the car is 40 km/h, so it has no direction.”"
       },
       {
        "vi": "“Tốc độ của xe là −40 km/h.”",
        "en": "“The speed of the car is −40 km/h.”"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vận tốc phải có hướng; tốc độ không âm.",
       "en": "Velocity has a direction; speed is never negative."
      }
     }
    }
   ],
   "giang": [
    [
     "Speed is a scalar. Velocity is a vector.",
     "Tốc độ là đại lượng vô hướng. Vận tốc là đại lượng vectơ."
    ],
    [
     "Speed uses distance travelled. Velocity uses displacement.",
     "Tốc độ dùng quãng đường đi được. Vận tốc dùng độ dịch chuyển."
    ],
    [
     "If you run one lap and come back to the start, your average velocity is zero.",
     "Nếu em chạy một vòng và về chỗ xuất phát, vận tốc trung bình của em bằng 0."
    ]
   ],
   "hoiGV": [
    [
     "A runner finishes one lap of the track. Why is the average velocity zero?",
     "Một người chạy hết một vòng sân. Vì sao vận tốc trung bình bằng 0?",
     "The final position is the start, so d = 0 (độ dịch chuyển bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Say the sentence again with the correct word.",
     "Nói lại câu đó với từ đúng."
    ]
   ],
   "tu": [
    [
     "scalar quantity",
     "/ˈskeɪlə ˈkwɒntəti/",
     "đại lượng vô hướng"
    ],
    [
     "vector quantity",
     "/ˈvektə ˈkwɒntəti/",
     "đại lượng vectơ"
    ],
    [
     "lap",
     "/læp/",
     "vòng (chạy)"
    ]
   ],
   "meo": "Phụ lục I: “Phân biệt được khái niệm tốc độ và vận tốc dựa trên tính chất đại lượng (vô hướng và vectơ)” và “sử dụng đúng các thuật ngữ”. Kết thúc tiết 1 ở slide này; giao học sinh đọc trước mục II.3 Tổng hợp vận tốc."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận tốc",
    "en": "Period 1 · Activity 2.2. Velocity"
   },
   "tieu": {
    "vi": "Ví dụ: Đường từ nhà đến trường",
    "en": "Example: From home to school"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bạn A đi học từ nhà đến trường theo lộ trình ABC (Hình 5.2). Đoạn AB = 400 m hết 6 phút, đoạn BC = 300 m hết 4 phút. Xác định tốc độ trung bình và vận tốc trung bình của bạn A.",
      "en": "A walks from home to school along the route ABC (Figure 5.2). AB = 400 m takes 6 minutes, BC = 300 m takes 4 minutes. Find A's average speed and average velocity."
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai05/lo-trinh-abc.svg",
        "w": 800,
        "h": 420,
        "alt": "Lộ trình A đến B 400 m, B đến C 300 m vuông góc; độ dịch chuyển AC 500 m",
        "chu": {
         "vi": "AB ⊥ BC; độ dịch chuyển d = AC (hình vẽ lại theo Hình 5.2 SGK).",
         "en": "AB ⊥ BC; the displacement is d = AC (redrawn from Figure 5.2)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "s = AB + BC = 400 + 300 = 700 m; t = 6 + 4 = 10 min = 600 s.",
          "en": "s = AB + BC = 400 + 300 = 700 m; t = 6 + 4 = 10 min = 600 s."
         },
         {
          "vi": "**v_tb = s / t = 700 / 600 ≈ 1,17 m/s**.",
          "en": "**v_tb = s / t = 700 / 600 ≈ 1.17 m/s**."
         },
         {
          "vi": "d = AC = √(AB² + BC²) = √(400² + 300²) = 500 m.",
          "en": "d = AC = √(AB² + BC²) = √(400² + 300²) = 500 m."
         },
         {
          "vi": "**v = d / t = 500 / 600 ≈ 0,83 m/s**, hướng từ A đến C (hợp với AB góc α, tan α = 3/4, α ≈ 37°).",
          "en": "**v = d / t = 500 / 600 ≈ 0.83 m/s**, from A towards C (at angle α to AB, tan α = 3/4, α ≈ 37°)."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The distance is seven hundred metres, but the displacement is only five hundred metres.",
     "Quãng đường là 700 m, nhưng độ dịch chuyển chỉ là 500 m."
    ],
    [
     "So the average speed is bigger than the magnitude of the average velocity.",
     "Vì vậy tốc độ trung bình lớn hơn độ lớn vận tốc trung bình."
    ],
    [
     "Remember to change minutes into seconds.",
     "Nhớ đổi phút ra giây."
    ]
   ],
   "hoiGV": [
    [
     "How do we find AC?",
     "Tính AC bằng cách nào?",
     "Pythagoras' theorem (định lí Pythagore): √(400² + 300²) = 500 m."
    ],
    [
     "Which is bigger: the average speed or the average velocity? Why?",
     "Đại lượng nào lớn hơn: tốc độ trung bình hay độ lớn vận tốc trung bình? Vì sao?",
     "Average speed, because the path is longer than the displacement (quãng đường dài hơn độ dịch chuyển)."
    ]
   ],
   "lenh": [
    [
     "Solve it in your notebook first, then compare with your partner.",
     "Tự giải vào vở trước, rồi so với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "route",
     "/ruːt/",
     "lộ trình"
    ],
    [
     "Pythagoras' theorem",
     "/paɪˈθæɡərəsɪz ˈθɪərəm/",
     "định lí Pythagore"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, bài “01 – Bạn A đi học theo lộ trình ABC” (xuất hiện ba lần trong PowerPoint: mở đầu, sau phần vận tốc và ở luyện tập; lời giải PowerPoint: S = 700 m, t = 10 phút). Đã tính lại bằng đơn vị SI: 1,17 m/s và 0,83 m/s (nếu tính theo m/phút: 70 m/min và 50 m/min). Hình 5.2 SGK có AB ⊥ BC."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận tốc",
    "en": "Period 1 · Activity 2.2. Velocity"
   },
   "tieu": {
    "vi": "Tìm vận tốc từ độ dốc của đồ thị độ dịch chuyển – thời gian",
    "en": "Velocity from the slope of a displacement–time graph"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai05/do-thi-d-t.svg",
        "w": 800,
        "h": 440,
        "alt": "Đồ thị d theo t: 6 điểm đo và đường thẳng xu hướng, tam giác Δt, Δd",
        "chu": {
         "vi": "Đồ thị d – t của một bạn đi bộ thẳng (số liệu đo minh hoạ).",
         "en": "The d–t graph of a student walking in a straight line (sample measured data)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Vật chuyển động thẳng, không đổi chiều, đều: đồ thị d – t là **đường thẳng**.",
          "en": "Uniform motion in a straight line: the d–t graph is a **straight line**."
         },
         {
          "vi": "**v = độ dốc (hệ số góc) = Δd / Δt**: đồ thị càng dốc, vật chuyển động càng nhanh.",
          "en": "**v = slope = Δd / Δt**: the steeper the graph, the faster the object moves."
         },
         {
          "vi": "Đồ thị đi xuống (d giảm): v < 0, vật chuyển động theo chiều âm.",
          "en": "A graph going down (d decreases): v < 0, the object moves in the negative direction."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Đồ thị d – t là đường thẳng đi qua (0 s; 0 m) và (4 s; 10 m). Vận tốc của vật là",
          "en": "A d–t graph is a straight line through (0 s, 0 m) and (4 s, 10 m). The velocity is"
         },
         "chon": [
          {
           "vi": "2,5 m/s",
           "en": "2.5 m/s"
          },
          {
           "vi": "0,4 m/s",
           "en": "0.4 m/s"
          },
          {
           "vi": "40 m/s",
           "en": "40 m/s"
          },
          {
           "vi": "14 m/s",
           "en": "14 m/s"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "v = Δd / Δt = (10 − 0) / (4 − 0) = 2,5 m/s.",
          "en": "v = Δd / Δt = (10 − 0) / (4 − 0) = 2.5 m/s."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "This graph shows displacement against time.",
     "Đồ thị này biểu diễn độ dịch chuyển theo thời gian."
    ],
    [
     "The slope of the line is the velocity: delta d over delta t.",
     "Độ dốc của đường thẳng là vận tốc: Δd chia Δt."
    ],
    [
     "A steeper line means a faster object.",
     "Đường càng dốc thì vật càng nhanh."
    ]
   ],
   "hoiGV": [
    [
     "Two students walk. One graph is steeper. Who is faster?",
     "Hai bạn đi bộ. Đồ thị của một bạn dốc hơn. Ai nhanh hơn?",
     "The student with the steeper graph (bạn có đồ thị dốc hơn)."
    ]
   ],
   "lenh": [
    [
     "Read the values of delta t and delta d on the graph.",
     "Đọc giá trị Δt và Δd trên đồ thị."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "độ dốc, hệ số góc"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ],
    [
     "steep",
     "/stiːp/",
     "dốc"
    ]
   ],
   "meo": "Phụ lục I yêu cầu “Nắm vững cách tính tốc độ dựa vào độ dốc của đồ thị độ dịch chuyển – thời gian” (PowerPoint không có slide này; nội dung đầy đủ ở Bài 7). Ở đây chỉ giới thiệu ngắn để chuẩn bị cho hoạt động năng lực số (slide 22). Số liệu trên hình là số liệu minh hoạ: đường xu hướng có độ dốc ≈ 1,36 m/s."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tổng hợp vận tốc",
    "en": "Period 2 · Activity 2.3. Adding velocities"
   },
   "tieu": {
    "vi": "3. Tổng hợp vận tốc",
    "en": "3. Adding velocities"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Gọi: (1) vật chuyển động; (2) hệ quy chiếu chuyển động; (3) hệ quy chiếu đứng yên.",
         "en": "Let (1) be the moving object, (2) the moving frame of reference, (3) the stationary frame of reference."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Công thức cộng vận tốc: **v⃗₁₃ = v⃗₁₂ + v⃗₂₃**",
          "en": "Velocity addition: **v⃗₁₃ = v⃗₁₂ + v⃗₂₃**"
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "v⃗₁₂: vận tốc của (1) đối với (2) – vận tốc tương đối.",
          "en": "v⃗₁₂: velocity of (1) relative to (2) – relative velocity."
         },
         {
          "vi": "v⃗₂₃: vận tốc của (2) đối với (3) – vận tốc kéo theo.",
          "en": "v⃗₂₃: velocity of (2) relative to (3) – velocity of the moving frame."
         },
         {
          "vi": "v⃗₁₃: vận tốc của (1) đối với (3) – vận tốc tuyệt đối.",
          "en": "v⃗₁₃: velocity of (1) relative to (3) – resultant (absolute) velocity."
         }
        ]
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "Trường hợp",
           "en": "Case"
          },
          {
           "vi": "Độ lớn v₁₃",
           "en": "Magnitude v₁₃"
          }
         ],
         "hang": [
          [
           {
            "vi": "Cùng chiều",
            "en": "Same direction"
           },
           {
            "vi": "v₁₃ = v₁₂ + v₂₃",
            "en": "v₁₃ = v₁₂ + v₂₃"
           }
          ],
          [
           {
            "vi": "Ngược chiều",
            "en": "Opposite directions"
           },
           {
            "vi": "v₁₃ = |v₁₂ − v₂₃| (theo chiều của vận tốc lớn hơn)",
            "en": "v₁₃ = |v₁₂ − v₂₃| (in the direction of the bigger one)"
           }
          ],
          [
           {
            "vi": "Vuông góc",
            "en": "At right angles"
           },
           {
            "vi": "v₁₃ = √(v₁₂² + v₂₃²)",
            "en": "v₁₃ = √(v₁₂² + v₂₃²)"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai05/cong-van-toc.svg",
        "w": 560,
        "h": 600,
        "alt": "Ba trường hợp cộng vận tốc của thuyền: xuôi dòng, ngược dòng, vuông góc",
        "chu": {
         "vi": "Thuyền (1), nước (2), bờ (3): xuôi dòng, ngược dòng, hướng sang bờ bên kia.",
         "en": "Boat (1), water (2), bank (3): downstream, upstream, heading across."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thuyền có vận tốc 10 km/h so với nước, nước chảy 2 km/h so với bờ. Khi thuyền đi ngược dòng, vận tốc của thuyền so với bờ là",
       "en": "A boat moves at 10 km/h relative to the water. The water flows at 2 km/h relative to the bank. Going upstream, the boat's velocity relative to the bank is"
      },
      "chon": [
       {
        "vi": "12 km/h",
        "en": "12 km/h"
       },
       {
        "vi": "8 km/h",
        "en": "8 km/h"
       },
       {
        "vi": "10,2 km/h",
        "en": "10.2 km/h"
       },
       {
        "vi": "5 km/h",
        "en": "5 km/h"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Ngược chiều: v₁₃ = 10 − 2 = 8 km/h.",
       "en": "Opposite directions: v₁₃ = 10 − 2 = 8 km/h."
      }
     }
    }
   ],
   "giang": [
    [
     "The boat moves on the water, and the water moves relative to the bank.",
     "Thuyền chuyển động trên nước, còn nước chuyển động so với bờ."
    ],
    [
     "So the velocity of the boat relative to the bank is the vector sum: v one three equals v one two plus v two three.",
     "Vì vậy vận tốc của thuyền so với bờ là tổng vectơ: v₁₃ = v₁₂ + v₂₃."
    ],
    [
     "Same direction: add. Opposite directions: subtract. At right angles: use Pythagoras.",
     "Cùng chiều: cộng. Ngược chiều: trừ. Vuông góc: dùng định lí Pythagore."
    ]
   ],
   "hoiGV": [
    [
     "In the boat example, what are objects one, two and three?",
     "Trong ví dụ thuyền, (1), (2), (3) là gì?",
     "1 = boat (thuyền), 2 = water (nước), 3 = bank (bờ)."
    ],
    [
     "Why is a boat faster downstream?",
     "Vì sao thuyền xuôi dòng đi nhanh hơn?",
     "The water carries it in the same direction (nước đẩy cùng chiều)."
    ]
   ],
   "lenh": [
    [
     "Read the formula aloud in English.",
     "Đọc to công thức bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "relative velocity",
     "/ˈrelətɪv vəˈlɒsəti/",
     "vận tốc tương đối"
    ],
    [
     "resultant velocity",
     "/rɪˈzʌltənt vəˈlɒsəti/",
     "vận tốc tổng hợp"
    ],
    [
     "frame of reference",
     "/freɪm əv ˈrefrəns/",
     "hệ quy chiếu"
    ],
    [
     "downstream / upstream",
     "/ˌdaʊnˈstriːm/ /ˌʌpˈstriːm/",
     "xuôi dòng / ngược dòng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ. — Theo PowerPoint của thầy, slide “3. Tổng hợp vận tốc – Công thức cộng vận tốc” (vật chuyển động 1, HQC chuyển động 2, HQC đứng yên 3; vận tốc tương đối, kéo theo, tuyệt đối). Tên gọi “tương đối, kéo theo, tuyệt đối” theo PowerPoint; SGK chủ yếu dùng kí hiệu v⃗₁₂, v⃗₂₃, v⃗₁₃. Hình dùng lại từ trang bài học."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tổng hợp vận tốc",
    "en": "Period 2 · Activity 2.3. Adding velocities"
   },
   "tieu": {
    "vi": "Vận dụng: Hành khách trên tàu và ca nô qua sông",
    "en": "Practice: A passenger on a train and a boat crossing a river"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài A.** Tàu chạy thẳng với vận tốc trung bình 36 km/h so với mặt đường; một hành khách đi về phía đầu tàu với vận tốc 1 m/s so với sàn tàu. a) Hành khách tham gia mấy chuyển động? b) Xác định vận tốc của hành khách đối với mặt đường.",
         "en": "**Problem A.** A train moves in a straight line at 36 km/h relative to the road. A passenger walks towards the front at 1 m/s relative to the floor. a) How many motions does the passenger take part in? b) Find the passenger's velocity relative to the road."
        }
       },
       {
        "ds": [
         {
          "vi": "a) Hai chuyển động: đi trên sàn tàu (so với tàu) và chuyển động cùng tàu (so với mặt đường).",
          "en": "a) Two motions: walking on the floor (relative to the train) and moving with the train (relative to the road)."
         },
         {
          "vi": "b) (1) người, (2) tàu, (3) mặt đường; v₂₃ = 36 km/h = 10 m/s; cùng chiều: **v₁₃ = 1 + 10 = 11 m/s**, hướng về phía đầu tàu.",
          "en": "b) (1) passenger, (2) train, (3) road; v₂₃ = 36 km/h = 10 m/s; same direction: **v₁₃ = 1 + 10 = 11 m/s**, towards the front of the train."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài B.** Ca nô chạy trong hồ nước yên lặng có vận tốc tối đa 18 km/h. Nếu ca nô chạy ngang một con sông có dòng chảy theo hướng Bắc – Nam với vận tốc 5 m/s thì vận tốc tối đa so với bờ là bao nhiêu và theo hướng nào?",
         "en": "**Problem B.** In still water, a motorboat has a top speed of 18 km/h. It crosses a river (heading straight across). The water flows from north to south at 5 m/s. Find the boat's top velocity relative to the bank and its direction."
        }
       },
       {
        "ds": [
         {
          "vi": "v₁₂ = 18 km/h = 5 m/s (vuông góc với bờ); v₂₃ = 5 m/s (dọc bờ, về phía Nam).",
          "en": "v₁₂ = 18 km/h = 5 m/s (across the river); v₂₃ = 5 m/s (along the bank, towards the south)."
         },
         {
          "vi": "Vuông góc: **v₁₃ = √(5² + 5²) = 5√2 ≈ 7,07 m/s**.",
          "en": "At right angles: **v₁₃ = √(5² + 5²) = 5√2 ≈ 7.07 m/s**."
         },
         {
          "vi": "tan α = v₂₃ / v₁₂ = 1 → **α = 45°**: hướng chếch 45° về phía hạ lưu (phía Nam) so với hướng ngang sông.",
          "en": "tan α = v₂₃ / v₁₂ = 1 → **α = 45°**: 45° downstream (towards the south) from the direction straight across."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First, name the objects: one, two and three.",
     "Trước hết, gọi tên các vật: một, hai và ba."
    ],
    [
     "Change all speeds to the same unit: metres per second.",
     "Đổi tất cả về cùng một đơn vị: m/s."
    ],
    [
     "The passenger and the train move in the same direction, so we add. The boat and the river are at right angles, so we use Pythagoras.",
     "Người và tàu chuyển động cùng chiều nên ta cộng. Ca nô và dòng nước vuông góc nên ta dùng định lí Pythagore."
    ]
   ],
   "hoiGV": [
    [
     "What is thirty-six kilometres per hour in metres per second?",
     "36 km/h bằng bao nhiêu m/s?",
     "10 m/s."
    ],
    [
     "If the passenger walks towards the back of the train, what is the velocity relative to the road?",
     "Nếu hành khách đi về phía cuối tàu thì vận tốc so với mặt đường là bao nhiêu?",
     "10 − 1 = 9 m/s, in the direction of the train (cùng chiều tàu)."
    ]
   ],
   "lenh": [
    [
     "Group A solves problem A. Group B solves problem B.",
     "Nhóm A giải bài A. Nhóm B giải bài B."
    ]
   ],
   "tu": [
    [
     "passenger",
     "/ˈpæsɪndʒə(r)/",
     "hành khách"
    ],
    [
     "motorboat",
     "/ˈməʊtəbəʊt/",
     "ca nô"
    ],
    [
     "at right angles",
     "/æt raɪt ˈæŋɡlz/",
     "vuông góc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, hai slide “BTVD” (tàu 36 km/h – hành khách 1 m/s; ca nô 18 km/h – sông chảy hướng Bắc – Nam 5 m/s). Đã tính lại: 11 m/s; 5√2 ≈ 7,07 m/s, α = 45°. Lưu ý: “vận tốc tối đa” hiểu là khi ca nô chạy hết tốc lực và hướng mũi thẳng sang bờ bên kia (đề nói “chạy ngang”); nếu cho xuôi dòng thì có thể đạt 10 m/s – thầy/cô có thể dùng để mở rộng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tổng hợp vận tốc",
    "en": "Period 2 · Activity 2.3. Adding velocities"
   },
   "tieu": {
    "vi": "Phương pháp giải bài toán cộng vận tốc",
    "en": "How to solve velocity addition problems"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Bước 1: Xác định hệ quy chiếu đứng yên và hệ quy chiếu chuyển động.",
          "en": "Step 1: Find the stationary frame and the moving frame."
         },
         {
          "vi": "Bước 2: Gọi tên: (1) vật chuyển động, (2) HQC chuyển động, (3) HQC đứng yên.",
          "en": "Step 2: Name them: (1) moving object, (2) moving frame, (3) stationary frame."
         },
         {
          "vi": "Bước 3: Xác định các vectơ v⃗₁₂, v⃗₂₃, v⃗₁₃.",
          "en": "Step 3: Identify the vectors v⃗₁₂, v⃗₂₃, v⃗₁₃."
         },
         {
          "vi": "Bước 4: Áp dụng v⃗₁₃ = v⃗₁₂ + v⃗₂₃ và các trường hợp đặc biệt.",
          "en": "Step 4: Use v⃗₁₃ = v⃗₁₂ + v⃗₂₃ and the special cases."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 1.** Thuyền chuyển động thẳng đều với v = 10 m/s so với mặt biển (mặt biển tĩnh lặng). Một người đi đều trên sàn thuyền với v = 1 m/s so với thuyền. Tìm vận tốc của người so với mặt nước biển khi người và thuyền chuyển động: a) cùng chiều; b) ngược chiều; c) vuông góc.",
         "en": "**Problem 1.** A boat moves uniformly at 10 m/s relative to the calm sea. A person walks on the deck at 1 m/s relative to the boat. Find the person's velocity relative to the sea when the person moves: a) in the same direction as the boat; b) in the opposite direction; c) at right angles to the boat."
        }
       },
       {
        "ds": [
         {
          "vi": "(1) người, (2) thuyền, (3) mặt biển: v₁₂ = 1 m/s, v₂₃ = 10 m/s.",
          "en": "(1) person, (2) boat, (3) sea: v₁₂ = 1 m/s, v₂₃ = 10 m/s."
         },
         {
          "vi": "a) **v₁₃ = 1 + 10 = 11 m/s**.",
          "en": "a) **v₁₃ = 1 + 10 = 11 m/s**."
         },
         {
          "vi": "b) **v₁₃ = 10 − 1 = 9 m/s** (cùng chiều thuyền).",
          "en": "b) **v₁₃ = 10 − 1 = 9 m/s** (in the boat's direction)."
         },
         {
          "vi": "c) **v₁₃ = √(1² + 10²) = √101 ≈ 10,05 m/s**, lệch khỏi hướng chuyển động của thuyền góc α với tan α = 1/10, α ≈ 5,7°.",
          "en": "c) **v₁₃ = √(1² + 10²) = √101 ≈ 10.05 m/s**, at angle α to the boat's direction, tan α = 1/10, α ≈ 5.7°."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Follow four steps. First, find the frames of reference.",
     "Làm theo bốn bước. Trước hết, xác định các hệ quy chiếu."
    ],
    [
     "Here, the person is object one, the boat is two and the sea is three.",
     "Ở đây, người là vật (1), thuyền là (2), mặt biển là (3)."
    ],
    [
     "At right angles, the answer is the square root of one hundred and one: about ten point zero five metres per second.",
     "Khi vuông góc, đáp số là căn bậc hai của 101: khoảng 10,05 m/s."
    ]
   ],
   "hoiGV": [
    [
     "In part c, why is the answer only a little bigger than ten?",
     "Ở câu c, vì sao đáp số chỉ lớn hơn 10 một chút?",
     "1 m/s is very small compared with 10 m/s (1 m/s rất nhỏ so với 10 m/s)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator for part c.",
     "Dùng máy tính cầm tay cho câu c."
    ]
   ],
   "tu": [
    [
     "step",
     "/step/",
     "bước"
    ],
    [
     "square root",
     "/skweə ruːt/",
     "căn bậc hai"
    ],
    [
     "deck",
     "/dek/",
     "sàn (boong) thuyền"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “PHƯƠNG PHÁP GIẢI” (4 bước) và “Bài 1” (thuyền 10 m/s, người 1 m/s; lời giải PowerPoint: 11 m/s, 9 m/s, câu c mất công thức). Đã tính lại câu c: √101 ≈ 10,05 m/s."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tổng hợp vận tốc",
    "en": "Period 2 · Activity 2.3. Adding velocities"
   },
   "tieu": {
    "vi": "Bài 2. Máy bay gặp gió ngang",
    "en": "Problem 2. A plane in a crosswind"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một máy bay đang bay theo hướng Bắc với vận tốc 200 m/s thì bị gió từ hướng Tây thổi vào với vận tốc 20 m/s. Xác định vận tốc tổng hợp của máy bay lúc này.",
      "en": "A plane flies north at 200 m/s. A wind from the west blows at 20 m/s. Find the resultant velocity of the plane."
     }
    },
    {
     "hinh": "vl10-bai05/may-bay-gio.svg",
     "w": 800,
     "h": 420,
     "alt": "Vectơ v12 hướng Bắc 200 m/s, v23 hướng Đông 20 m/s, v13 là đường chéo hình chữ nhật",
     "chu": {
      "vi": "(1) máy bay, (2) gió (không khí), (3) mặt đất. Gió từ hướng Tây thổi sang hướng Đông.",
      "en": "(1) plane, (2) wind (air), (3) ground. A wind from the west blows towards the east."
     }
    },
    {
     "p": {
      "vi": "Đáp số: **v₁₃ = √(200² + 20²) ≈ 201 m/s**, hướng Bắc lệch về phía Đông góc **α ≈ 5,7°** (tan α = 0,1).",
      "en": "Answer: **v₁₃ = √(200² + 20²) ≈ 201 m/s**, about **5.7° east of north** (tan α = 0.1)."
     }
    }
   ],
   "giang": [
    [
     "The plane flies north. The wind blows from the west, so it pushes the plane to the east.",
     "Máy bay bay về hướng Bắc. Gió thổi từ hướng Tây nên đẩy máy bay về phía Đông."
    ],
    [
     "The two velocities are at right angles, so we use Pythagoras.",
     "Hai vận tốc vuông góc nên ta dùng định lí Pythagore."
    ],
    [
     "The plane moves at about two hundred and one metres per second, a little east of north.",
     "Máy bay chuyển động với vận tốc khoảng 201 m/s, lệch một chút về phía Đông so với hướng Bắc."
    ]
   ],
   "hoiGV": [
    [
     "A wind “from the west” blows towards which direction?",
     "Gió “từ hướng Tây” thổi về hướng nào?",
     "Towards the east (về hướng Đông)."
    ],
    [
     "What must the pilot do to fly exactly north?",
     "Phi công phải làm gì để bay đúng hướng Bắc?",
     "Turn the nose a little to the west, into the wind (hướng mũi máy bay chếch về phía Tây)."
    ]
   ],
   "lenh": [
    [
     "Draw the vectors in your notebook.",
     "Vẽ các vectơ vào vở."
    ]
   ],
   "tu": [
    [
     "crosswind",
     "/ˈkrɒswɪnd/",
     "gió ngang"
    ],
    [
     "east of north",
     "/iːst əv nɔːθ/",
     "lệch về phía Đông so với hướng Bắc"
    ],
    [
     "pilot",
     "/ˈpaɪlət/",
     "phi công"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Bài 2” (máy bay 200 m/s hướng Bắc, gió từ hướng Tây 20 m/s; PowerPoint mất công thức). Đã tính lại: √40 400 ≈ 200,998 ≈ 201 m/s; α = arctan 0,1 ≈ 5,7°. Hình không theo tỉ lệ (để nhìn rõ v₂₃). Rà soát 13/12/2026: chuyển thành phần thêm để Tiết 2 không quá 45 phút (trường hợp vuông góc đã có ở bài ca nô slide 18)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tổng hợp vận tốc",
    "en": "Period 2 · Activity 2.3. Adding velocities"
   },
   "tieu": {
    "vi": "Kiểm chứng công thức cộng vận tốc: mô phỏng và video thật",
    "en": "Check velocity addition: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thuyền qua sông (oPhysics)",
          "en": "Relative velocity: boat crossing a river (oPhysics)"
         },
         "url": "https://ophysics.com/k11.html",
         "nguon": "oPhysics – Tom Walsh, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề “Relative Velocity: Boat Crossing a River”",
         "ds": [
          {
           "vi": "Đặt vận tốc thuyền so với nước 4 m/s, hướng thẳng sang bờ bên kia; vận tốc nước 3 m/s.",
           "en": "Set the boat's velocity relative to the water to 4 m/s, pointing straight across; set the river's velocity to 3 m/s."
          },
          {
           "vi": "Dự đoán: vận tốc thuyền so với bờ = √(4² + 3²) = 5 m/s. Bấm Run và kiểm tra.",
           "en": "Predict: the boat's velocity relative to the bank = √(4² + 3²) = 5 m/s. Press Run and check."
          },
          {
           "vi": "Đổi hướng mũi thuyền chếch ngược dòng để thuyền sang thẳng bờ bên kia.",
           "en": "Aim the boat a little upstream so that it goes straight across."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bóng bắn ngược chiều từ xe tải đang chạy (MythBusters)",
          "en": "A ball fired backwards from a moving truck (MythBusters)"
         },
         "yt": "BLuI118nhzc",
         "nguon": "YouTube – kênh Frank Noschese (trích MythBusters)",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Mythbusters - Soccer Ball Shot from Truck”",
         "ds": [
          {
           "vi": "Xe tải chạy 50 mph về phía trước, bóng bắn ra phía sau với 50 mph so với xe.",
           "en": "The truck moves forward at 50 mph; the ball is fired backwards at 50 mph relative to the truck."
          },
          {
           "vi": "Hỏi trước khi xem: vận tốc của bóng so với mặt đất bằng bao nhiêu? (v⃗₁₃ = v⃗₁₂ + v⃗₂₃ → 50 − 50 = 0).",
           "en": "Ask before watching: what is the ball's velocity relative to the ground? (v⃗₁₃ = v⃗₁₂ + v⃗₂₃ → 50 − 50 = 0)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Bóng bắn ngược chiều từ xe tải đang chạy (MythBusters)",
          "en": "Góc Lý Tin Real experiments: A ball fired backwards from a moving truck (MythBusters)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/BLuI118nhzc",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video BLuI118nhzc có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now let's check the velocity addition formula with a simulation and a real video.",
     "Bây giờ chúng ta kiểm chứng công thức cộng vận tốc bằng một mô phỏng và một video thật."
    ],
    [
     "The boat moves at four metres per second across the river, and the water moves at three metres per second.",
     "Thuyền đi 4 m/s sang ngang, nước chảy 3 m/s."
    ],
    [
     "Predict the boat's speed relative to the bank before we press Run.",
     "Hãy dự đoán tốc độ của thuyền so với bờ trước khi bấm Run."
    ],
    [
     "In the video, watch the ball carefully. Does it move relative to the ground?",
     "Trong video, quan sát kĩ quả bóng. Nó có chuyển động so với mặt đất không?"
    ]
   ],
   "hoiGV": [
    [
     "What is the boat's speed relative to the bank?",
     "Tốc độ của thuyền so với bờ là bao nhiêu?",
     "Five metres per second: √(4² + 3²) = 5 m/s (5 m/s)."
    ],
    [
     "Why does the ball just drop straight down?",
     "Vì sao quả bóng chỉ rơi thẳng xuống?",
     "Its velocity relative to the ground is zero: 50 − 50 = 0 (vận tốc so với đất bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. I will play it again in slow motion.",
     "Quan sát kĩ. Thầy/cô sẽ chiếu lại chậm."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "relative to",
     "/ˈrelətɪv tə/",
     "so với"
    ],
    [
     "upstream",
     "/ˌʌpˈstriːm/",
     "ngược dòng"
    ]
   ],
   "meo": "Slide thêm để kiểm chứng công thức cộng vận tốc (Phụ lục I: tổng hợp hai vận tốc cùng phương và vuông góc). Cần mạng: bấm “▶ Mở ngay trên slide” (video) hoặc “↗ Mở tab mới” (mô phỏng oPhysics). Không có mạng: dùng Bài 2 slide 20 và cho học sinh vẽ vectơ. Đoạn video MythBusters ngắn; nếu thiếu giờ chỉ chiếu đoạn bóng rơi.",
   "them": true
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Đo tốc độ đi bộ của em bằng video và bảng tính",
    "en": "Activity: Measure your walking speed with a video and a spreadsheet"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Dán băng dính đánh dấu trên hành lang, cứ 1 m một vạch (dùng thước dây); đặt một thước 1 m trong khung hình để làm thang đo.",
          "en": "Mark the corridor with tape every 1 m (use a tape measure). Put a 1 m ruler in the picture as a scale."
         },
         {
          "vi": "Một bạn đi bộ thẳng, đều; một bạn quay video bằng điện thoại đặt cố định, vuông góc với đường đi.",
          "en": "One student walks straight at a steady pace. Another films with a phone that does not move, at right angles to the path."
         },
         {
          "vi": "Xem video từng khung hình (hoặc phần mềm phân tích video như Tracker): ghi thời điểm t khi đi qua mỗi vạch; nhập cột t (s), d (m) vào bảng tính. **[1.3.NC1b]**",
          "en": "Play the video frame by frame (or use video analysis software such as Tracker). Write the time t at each mark. Type t (s) and d (m) into a spreadsheet. **[1.3.NC1b]**"
         },
         {
          "vi": "Vẽ biểu đồ phân tán d theo t, thêm đường xu hướng tuyến tính; hệ số góc = vận tốc, ví dụ `=SLOPE(B2:B7, A2:A7)` (máy cài tiếng Việt dùng dấu ;). **[3.2.NC1a]**",
          "en": "Draw a scatter chart of d against t and add a linear trendline. The slope is the velocity, for example `=SLOPE(B2:B7, A2:A7)`. **[3.2.NC1a]**"
         },
         {
          "vi": "Gặp sự cố? Video nhoè → thêm ánh sáng, quay 60 khung hình/s; hình rung → kê điện thoại cố định; phần mềm không mở được video → đổi sang MP4 hoặc dùng đồng hồ bấm giây. **[5.1.NC1b]**",
          "en": "Problems? Blurry video → more light, film at 60 frames per second. Shaky video → keep the phone still. The software cannot open the video → change it to MP4, or use a stopwatch. **[5.1.NC1b]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "d (m)",
           "en": "d (m)"
          }
         ],
         "hang": [
          [
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "0",
            "en": "0"
           }
          ],
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "1,3",
            "en": "1.3"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "2,7",
            "en": "2.7"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "4,1",
            "en": "4.1"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "5,4",
            "en": "5.4"
           }
          ],
          [
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "6,8",
            "en": "6.8"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Số liệu mẫu → hệ số góc ≈ **1,36 m/s ≈ 4,9 km/h**; v_tb = 6,8 / 5 = 1,36 m/s.",
         "en": "Sample data → slope ≈ **1.36 m/s ≈ 4.9 km/h**; v_tb = 6.8 / 5 = 1.36 m/s."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Today you will measure your own walking speed.",
     "Hôm nay các em sẽ đo tốc độ đi bộ của chính mình."
    ],
    [
     "Put your data in a spreadsheet: time in column A, displacement in column B.",
     "Nhập số liệu vào bảng tính: thời gian ở cột A, độ dịch chuyển ở cột B."
    ],
    [
     "The slope of the trendline is your velocity.",
     "Hệ số góc của đường xu hướng chính là vận tốc của em."
    ]
   ],
   "hoiGV": [
    [
     "Why do we put a one-metre ruler in the video?",
     "Vì sao phải đặt thước 1 m trong video?",
     "To give the software a scale, so it can change pixels into metres (để phần mềm có thang đo)."
    ],
    [
     "Are your points exactly on a straight line? Why not?",
     "Các điểm của em có nằm đúng trên một đường thẳng không? Vì sao?",
     "Not exactly – we don't walk perfectly evenly and there are reading errors (sai số đo)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four: one walker, one camera operator, one timekeeper, one recorder.",
     "Nhóm 4 bạn: một bạn đi, một bạn quay, một bạn bấm giờ, một bạn ghi chép."
    ],
    [
     "Save your file with your group's name.",
     "Lưu tệp bằng tên nhóm."
    ]
   ],
   "tu": [
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "biểu đồ phân tán"
    ],
    [
     "frame by frame",
     "/freɪm baɪ freɪm/",
     "từng khung hình"
    ],
    [
     "stopwatch",
     "/ˈstɒpwɒtʃ/",
     "đồng hồ bấm giây"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Hoạt động theo năng lực số của Phụ lục I/III (1.3.NC1b, 3.2.NC1a, 5.1.NC1b) và yêu cầu “tự xác định được tốc độ chuyển động của bản thân”. Không có mạng/máy tính: dùng đồng hồ bấm giây đo thời gian qua 5 vạch, vẽ đồ thị trên giấy kẻ ô, tính độ dốc bằng máy tính cầm tay. Nếu thiếu giờ: làm mẫu 3 phút trên lớp với số liệu mẫu, giao nhóm làm ở nhà, nộp tệp bảng tính + ảnh đồ thị. Số liệu mẫu đã tính lại: hồi quy tuyến tính cho hệ số góc 1,3629 m/s. Hàm SLOPE có trong Excel và Google Trang tính (SLOPE(dữ liệu y, dữ liệu x))."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Kiểm chứng AI và hệ thống đo tốc độ tự động",
    "en": "Checking AI and automatic speed measurement"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Đưa bảng số liệu ở slide trước cho một trợ lí AI và hỏi: “Tính vận tốc trung bình trong 5 s và vận tốc tức thời tại t = 3 s.” Câu trả lời mẫu (giáo viên soạn để minh hoạ):",
         "en": "Give the data table from the last slide to an AI assistant and ask: “Find the average velocity over 5 s and the instantaneous velocity at t = 3 s.” A sample answer (written by the teacher for practice):"
        }
       },
       {
        "p": {
         "vi": "“Có 6 số liệu nên v_tb = 6,8 / 6 ≈ 1,13 m/s. Vận tốc tức thời tại t = 3 s là 4,1 / 3 ≈ 1,37 m/s.”",
         "en": "“There are 6 data points, so v_tb = 6.8 / 6 ≈ 1.13 m/s. The instantaneous velocity at t = 3 s is 4.1 / 3 ≈ 1.37 m/s.”"
        }
       },
       {
        "ds": [
         {
          "vi": "Lỗi 1: chia cho số điểm đo, không chia cho Δt. Đúng: v_tb = 6,8 / 5 = **1,36 m/s**.",
          "en": "Error 1: it divides by the number of points, not by Δt. Correct: v_tb = 6.8 / 5 = **1.36 m/s**."
         },
         {
          "vi": "Lỗi 2: 4,1 / 3 là vận tốc trung bình từ 0 đến 3 s. Gần đúng vận tốc tức thời: v_t ≈ (5,4 − 2,7) / (4 − 2) = **1,35 m/s**. **[NLc]**",
          "en": "Error 2: 4.1 / 3 is the average velocity from 0 to 3 s. A better estimate: v_t ≈ (5.4 − 2.7) / (4 − 2) = **1.35 m/s**. **[NLc]**"
         },
         {
          "vi": "Luôn hỏi: đơn vị đúng chưa? Có khớp với hệ số góc trong bảng tính không? AI dựa vào giả thiết nào?",
          "en": "Always ask: Are the units right? Does it match the slope in the spreadsheet? What does the AI assume?"
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai05/he-thong-do-toc-do.svg",
        "w": 800,
        "h": 330,
        "alt": "Sơ đồ khối: cảm biến, thuật toán, hiển thị; ví dụ hai cổng quang cách 0,5 m, Δt = 0,4 s, v = 1,25 m/s",
        "chu": {
         "vi": "Hệ thống đo tốc độ tự động: cảm biến → thuật toán → hiển thị. **[NLd]**",
         "en": "An automatic speed-measuring system: sensor → algorithm → display. **[NLd]**"
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "AI chỉ được xem một video, trong hình không có thước hay vật có kích thước đã biết. AI có tính chắc chắn được tốc độ theo m/s không?",
          "en": "An AI only sees a video with no ruler and no object of known size. Can it reliably find the speed in m/s?"
         },
         "chon": [
          {
           "vi": "Không, vì thiếu thang đo độ dài",
           "en": "No, because it has no length scale"
          },
          {
           "vi": "Có, AI luôn đúng",
           "en": "Yes, AI is always right"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Video chỉ cho vị trí theo điểm ảnh; cần thang đo (thước) để đổi ra mét.",
          "en": "A video only gives positions in pixels; we need a scale (a ruler) to change them into metres."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "AI answers can look clever but still be wrong.",
     "Câu trả lời của AI trông có vẻ thông minh nhưng vẫn có thể sai."
    ],
    [
     "Here the AI divides by the number of points. That is a mistake. We divide by the time.",
     "Ở đây AI chia cho số điểm đo. Đó là lỗi sai. Ta phải chia cho thời gian."
    ],
    [
     "A speed camera or a light gate works in three parts: a sensor, an algorithm and a display.",
     "Camera đo tốc độ hay cổng quang hoạt động gồm ba phần: cảm biến, thuật toán và hiển thị."
    ]
   ],
   "hoiGV": [
    [
     "Which is faster, the AI or measuring by hand? Which is more reliable?",
     "AI hay đo thủ công nhanh hơn? Cách nào đáng tin hơn?",
     "AI is faster; by hand we understand and can check each step – we should use both and check (AI nhanh hơn, thủ công dễ kiểm soát)."
    ],
    [
     "In a light gate system, what is the sensor and what is the algorithm?",
     "Trong hệ thống cổng quang, đâu là cảm biến, đâu là thuật toán?",
     "Sensor: the light gates; algorithm: v = s / Δt (cảm biến: cổng quang; thuật toán: v = s/Δt)."
    ]
   ],
   "lenh": [
    [
     "Find the mistakes in the AI answer.",
     "Tìm lỗi sai trong câu trả lời của AI."
    ],
    [
     "Do not upload videos of your classmates without permission.",
     "Không tải video có hình bạn bè lên mạng khi chưa được đồng ý."
    ]
   ],
   "tu": [
    [
     "AI assistant",
     "/ˌeɪ ˈaɪ əˈsɪstənt/",
     "trợ lí AI"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang"
    ],
    [
     "assumption",
     "/əˈsʌmpʃn/",
     "giả thiết"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (đánh giá tính chính xác của công cụ AI khi phân tích dữ liệu chuyển động) và khung 3439 NLc, NLd trong Phụ lục I/III. Câu trả lời “AI” là mẫu do giáo viên soạn có cài 2 lỗi để học sinh phát hiện – không cần mạng. Nếu lớp có mạng: cho học sinh hỏi một trợ lí AI thật rồi đối chiếu với kết quả bảng tính, ghi lại sai lệch (%). Ví dụ cổng quang: 0,50 / 0,40 = 1,25 m/s (đã tính lại); Bài 6 sẽ thực hành đo bằng cổng quang."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Con kiến và người bơi",
    "en": "Practice: The ant and the swimmer"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài 3.** Một con kiến bò quanh miệng một cái chén được một vòng hết 3 s. Bán kính miệng chén là 3 cm. a) Tính quãng đường đi được và độ dịch chuyển của kiến. b) Tính tốc độ trung bình và vận tốc trung bình (cm/s).",
         "en": "**Problem 3.** An ant crawls once around the rim of a bowl in 3 s. The radius of the rim is 3 cm. a) Find the distance travelled and the displacement. b) Find the average speed and the average velocity (cm/s)."
        }
       },
       {
        "ds": [
         {
          "vi": "a) s = 2πr = 2π · 3 = 6π **≈ 18,85 cm**; kiến về vị trí ban đầu nên **d = 0**.",
          "en": "a) s = 2πr = 2π × 3 = 6π **≈ 18.85 cm**; the ant comes back to its start, so **d = 0**."
         },
         {
          "vi": "b) v_tb = s / t = 6π / 3 = 2π **≈ 6,28 cm/s**; v = d / t = **0**.",
          "en": "b) v_tb = s / t = 6π / 3 = 2π **≈ 6.28 cm/s**; v = d / t = **0**."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 4.** Một người bơi dọc chiều dài 50 m của bể bơi hết 40 s, rồi quay về chỗ xuất phát trong 42 s. Tìm vận tốc trung bình và tốc độ trung bình: a) lần bơi đi; b) lần bơi về; c) cả đi và về.",
         "en": "**Problem 4.** A swimmer swims the 50 m length of a pool in 40 s, then swims back to the start in 42 s. Find the average velocity and average speed: a) for the first length; b) for the way back; c) for the whole swim."
        }
       },
       {
        "p": {
         "vi": "Chọn chiều dương là chiều bơi đi.",
         "en": "Take the first direction as positive."
        }
       },
       {
        "ds": [
         {
          "vi": "a) Bơi một chiều nên s = d = 50 m: **v_tb = v = 50 / 40 = 1,25 m/s**.",
          "en": "a) One direction, so s = d = 50 m: **v_tb = v = 50 / 40 = 1.25 m/s**."
         },
         {
          "vi": "b) **v_tb = 50 / 42 ≈ 1,19 m/s**; d = −50 m nên **v ≈ −1,19 m/s** (ngược chiều dương).",
          "en": "b) **v_tb = 50 / 42 ≈ 1.19 m/s**; d = −50 m, so **v ≈ −1.19 m/s** (negative direction)."
         },
         {
          "vi": "c) **v_tb = 100 / 82 ≈ 1,22 m/s**; về chỗ cũ nên d = 0, **v = 0**.",
          "en": "c) **v_tb = 100 / 82 ≈ 1.22 m/s**; back to the start, so d = 0 and **v = 0**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The ant goes once around a circle. The distance is the circumference, two pi r.",
     "Con kiến bò một vòng tròn. Quãng đường bằng chu vi, 2πr."
    ],
    [
     "The ant ends where it started, so the displacement is zero.",
     "Con kiến dừng ở chỗ xuất phát nên độ dịch chuyển bằng 0."
    ],
    [
     "On the way back, the swimmer's velocity is negative because the swimmer moves in the negative direction.",
     "Ở lượt về, vận tốc của người bơi âm vì người đó bơi theo chiều âm."
    ]
   ],
   "hoiGV": [
    [
     "Is the average speed for the whole swim the mean of 1.25 and 1.19?",
     "Tốc độ trung bình cả đi và về có bằng trung bình cộng của 1,25 và 1,19 không?",
     "Not in general: we must divide the total distance by the total time, 100 / 82 ≈ 1.2195 m/s. Here the mean (1.25 + 1.1905) / 2 ≈ 1.2202 m/s is very close only because 40 s and 42 s are almost equal; compare Problem 5, where the two give 54.5 and 52.5 km/h (không phải luôn đúng; phải lấy tổng quãng đường chia tổng thời gian, ở đây hai số gần bằng nhau vì hai thời gian gần bằng nhau)."
    ],
    [
     "Why is the average velocity zero for the whole swim?",
     "Vì sao vận tốc trung bình cả đi và về bằng 0?",
     "The swimmer comes back to the start (về chỗ xuất phát)."
    ]
   ],
   "lenh": [
    [
     "Half of the class does problem 3, the other half does problem 4.",
     "Một nửa lớp làm bài 3, nửa còn lại làm bài 4."
    ]
   ],
   "tu": [
    [
     "circumference",
     "/səˈkʌmfərəns/",
     "chu vi đường tròn"
    ],
    [
     "radius",
     "/ˈreɪdiəs/",
     "bán kính"
    ],
    [
     "swimming pool",
     "/ˈswɪmɪŋ puːl/",
     "bể bơi"
    ],
    [
     "round trip",
     "/raʊnd trɪp/",
     "đi và về"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, bài “02 – con kiến” và “03/04 – người bơi” (PowerPoint đánh số không thống nhất: bài bơi là 04 ở trang đề, 03 ở trang hướng dẫn). Đã tính lại: 6π ≈ 18,85 cm; 2π ≈ 6,28 cm/s; 1,25 m/s; 50/42 ≈ 1,19 m/s; 100/82 ≈ 1,22 m/s. Rà soát 13/12/2026: chuyển thành phần thêm (làm nếu còn giờ hoặc giao về nhà) để Tiết 2 không quá 45 phút."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Xe gặp mưa trên đường về",
    "en": "Practice: A car in the rain"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài 5.** Một người lái xe chuyển động trên đường thẳng từ A đến B rồi quay trở lại A; AB = 63 km. Khi đi, xe chạy với vận tốc 60 km/h. Lúc quay lại, do gặp mưa, vận tốc giảm còn 45 km/h. Do đường bị sạt lở, xe phải dừng ở C cách B 27 km. Tính tốc độ trung bình và vận tốc trung bình của xe trên cả chặng đường từ A đến C.",
      "en": "**Problem 5.** A driver goes in a straight line from A to B and then turns back towards A; AB = 63 km. On the way there, the car moves at 60 km/h. On the way back it rains, so the car slows down to 45 km/h. A landslide blocks the road, so the car stops at C, 27 km from B. Find the average speed and the average velocity for the whole trip from A to C."
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Chọn trục Ox trùng AB, gốc tại A, chiều dương từ A đến B.",
          "en": "Take the Ox axis along AB, origin at A, positive from A to B."
         },
         {
          "vi": "t₁ = 63 / 60 = 1,05 h; t₂ = 27 / 45 = 0,6 h; t = 1,05 + 0,6 = 1,65 h.",
          "en": "t₁ = 63 / 60 = 1.05 h; t₂ = 27 / 45 = 0.6 h; t = 1.05 + 0.6 = 1.65 h."
         },
         {
          "vi": "s = 63 + 27 = 90 km → **v_tb = 90 / 1,65 ≈ 54,5 km/h**.",
          "en": "s = 63 + 27 = 90 km → **v_tb = 90 / 1.65 ≈ 54.5 km/h**."
         }
        ]
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "x_C = 63 − 27 = 36 km → d = AC = 36 km.",
          "en": "x_C = 63 − 27 = 36 km → d = AC = 36 km."
         },
         {
          "vi": "**v = d / t = 36 / 1,65 ≈ 21,8 km/h**, theo chiều dương (từ A về phía B).",
          "en": "**v = d / t = 36 / 1.65 ≈ 21.8 km/h**, in the positive direction (from A towards B)."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First, find the time for each part of the trip.",
     "Trước hết, tính thời gian của từng đoạn đường."
    ],
    [
     "The distance is ninety kilometres, but the displacement is only thirty-six kilometres.",
     "Quãng đường là 90 km, nhưng độ dịch chuyển chỉ là 36 km."
    ],
    [
     "So the average speed is about fifty-four point five, and the average velocity is about twenty-one point eight kilometres per hour.",
     "Vậy tốc độ trung bình khoảng 54,5 km/h, còn vận tốc trung bình khoảng 21,8 km/h."
    ]
   ],
   "hoiGV": [
    [
     "Is the average speed the mean of sixty and forty-five?",
     "Tốc độ trung bình có bằng trung bình cộng của 60 và 45 không?",
     "No: (60 + 45)/2 = 52.5 km/h is wrong; v_tb = 90 / 1.65 ≈ 54.5 km/h."
    ],
    [
     "Where is point C on the axis?",
     "Điểm C ở toạ độ nào trên trục Ox?",
     "x = 36 km."
    ]
   ],
   "lenh": [
    [
     "Draw the axis and mark A, B and C first.",
     "Vẽ trục toạ độ và đánh dấu A, B, C trước."
    ]
   ],
   "tu": [
    [
     "landslide",
     "/ˈlændslaɪd/",
     "sạt lở đất"
    ],
    [
     "turn back",
     "/tɜːn bæk/",
     "quay lại"
    ],
    [
     "origin",
     "/ˈɒrɪdʒɪn/",
     "gốc toạ độ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, bài “04/03 – người lái xe từ A đến B rồi quay về, dừng ở C” (hướng dẫn trong PowerPoint: chọn Ox trùng AB, gốc tại A; mất các con số). Đã tính lại: t₁ = 1,05 h; t₂ = 0,6 h; v_tb = 54,545… ≈ 54,5 km/h; v = 21,818… ≈ 21,8 km/h. Rà soát 13/12/2026: chuyển thành phần thêm, giao về nhà nếu thiếu giờ."
  },
  {
   "phut": 4,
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
         "vi": "Đổi 72 km/h ra m/s.",
         "en": "Convert 72 km/h to m/s."
        },
        "chon": [
         "20 m/s",
         "7,2 m/s / 7.2 m/s",
         "259,2 m/s / 259.2 m/s",
         "36 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "72 : 3,6 = 20 m/s.",
         "en": "72 ÷ 3.6 = 20 m/s."
        }
       },
       {
        "cau": {
         "vi": "Đại lượng nào là đại lượng vectơ?",
         "en": "Which quantity is a vector?"
        },
        "chon": [
         "tốc độ / speed",
         "vận tốc / velocity",
         "quãng đường / distance",
         "thời gian / time"
        ],
        "dung": 1,
        "dap": {
         "vi": "Vận tốc có độ lớn và hướng.",
         "en": "Velocity has a magnitude and a direction."
        }
       },
       {
        "cau": {
         "vi": "Chạy đúng một vòng sân 400 m hết 80 s. Tính tốc độ trung bình và vận tốc trung bình.",
         "en": "You run exactly one 400 m lap in 80 s. Find your average speed and average velocity."
        },
        "dap": {
         "vi": "v_tb = 400 / 80 = 5 m/s; về chỗ xuất phát nên vận tốc trung bình bằng 0.",
         "en": "v_tb = 400 / 80 = 5 m/s; you finish at the start, so the average velocity is 0."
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
         "vi": "Đi nửa quãng đường đầu với tốc độ 12 km/h, nửa sau với 6 km/h. Tốc độ trung bình cả quãng đường là",
         "en": "You ride the first half of a distance at 12 km/h and the second half at 6 km/h. The average speed is"
        },
        "chon": [
         "9 km/h",
         "8 km/h",
         "18 km/h",
         "6 km/h"
        ],
        "dung": 1,
        "dap": {
         "vi": "t = s/12 + s/6 = s/4 → v_tb = 2s / (s/4) = 8 km/h (không phải 9 km/h).",
         "en": "t = s/12 + s/6 = s/4 → v_tb = 2s ÷ (s/4) = 8 km/h (not 9 km/h)."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: v⃗₁₃ = v⃗₁₂ + v⃗₂₃",
         "en": "Read aloud in English: v⃗₁₃ = v⃗₁₂ + v⃗₂₃"
        },
        "dap": {
         "vi": "“The velocity of one relative to three equals the velocity of one relative to two plus the velocity of two relative to three.”",
         "en": "“The velocity of one relative to three equals the velocity of one relative to two plus the velocity of two relative to three.”"
        }
       },
       {
        "cau": {
         "vi": "Hai vận tốc vuông góc: 3 m/s và 4 m/s. Vận tốc tổng hợp là",
         "en": "Two velocities are at right angles: 3 m/s and 4 m/s. The resultant velocity is"
        },
        "chon": [
         "7 m/s",
         "1 m/s",
         "5 m/s",
         "12 m/s"
        ],
        "dung": 2,
        "dap": {
         "vi": "√(3² + 4²) = 5 m/s.",
         "en": "√(3² + 4²) = 5 m/s."
        }
       },
       {
        "cau": {
         "vi": "Kể tên ba bộ phận của một hệ thống đo tốc độ tự động.",
         "en": "Name the three parts of an automatic speed-measuring system."
        },
        "dap": {
         "vi": "Cảm biến (đầu vào) – thuật toán (xử lí) – hiển thị (đầu ra).",
         "en": "Sensor (input) – algorithm (processing) – display (output)."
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
    ],
    [
     "One box is a lucky box. Good luck!",
     "Có một hộp may mắn. Chúc các em may mắn!"
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Free choice – any box from 1 to 8 (tuỳ đội chọn); open the box and read the question aloud."
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds to discuss with your team.",
     "Các em có 20 giây để bàn với đội."
    ],
    [
     "Can you say it in English?",
     "Em nói bằng tiếng Anh được không?"
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Hộp 5 (12 km/h và 6 km/h → 8 km/h) lấy từ ví dụ của trang bài học; các hộp khác ôn các ý chính của bài. Đã tính lại mọi đáp số. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”. Rà soát 13/12/2026: còn 4 phút – mở khoảng 5 hộp (nên có hộp 6 đọc công thức cộng vận tốc)."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tốc độ khi tham gia giao thông",
    "en": "Period 2 · Activity 4. Application: speed in traffic"
   },
   "tieu": {
    "vi": "Vận dụng: Tốc độ và vận tốc quanh em",
    "en": "Speed and velocity around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Biển báo tốc độ tối đa** giới hạn tốc độ tức thời: không lúc nào được chạy nhanh hơn số ghi trên biển (đọc trên tốc kế).",
       "en": "**A speed limit sign** limits the instantaneous speed: you must never go faster than the number on the sign (check the speedometer)."
      },
      {
       "vi": "**Tốc độ đi học của em:** nhà cách trường 3 km, đi xe đạp hết 12 min = 0,2 h → v_tb = 3 / 0,2 = 15 km/h ≈ 4,2 m/s.",
       "en": "**Your speed to school:** home is 3 km from school; you cycle for 12 min = 0.2 h → v_tb = 3 / 0.2 = 15 km/h ≈ 4.2 m/s."
      },
      {
       "vi": "**Qua sông bằng thuyền:** muốn sang đúng bến đối diện, phải hướng mũi thuyền chếch ngược dòng để v⃗₁₃ vuông góc với bờ.",
       "en": "**Crossing a river by boat:** to reach the point straight opposite, point the boat a little upstream, so that v⃗₁₃ is at right angles to the bank."
      },
      {
       "vi": "**Máy bay:** bay xuôi gió nhanh hơn, ngược gió chậm hơn – thời gian bay đi và về giữa hai thành phố có thể khác nhau.",
       "en": "**Planes:** they are faster with a tailwind and slower with a headwind, so a flight there and back can take different times."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một chiếc xuồng muốn sang thẳng bến đối diện trên sông có nước chảy. Mũi xuồng phải hướng thế nào?",
       "en": "A boat wants to reach the point straight across a flowing river. Where should it point?"
      },
      "chon": [
       {
        "vi": "Chếch về phía thượng nguồn (ngược dòng)",
        "en": "A little upstream"
       },
       {
        "vi": "Thẳng sang bờ bên kia",
        "en": "Straight across"
       },
       {
        "vi": "Chếch về phía hạ lưu (xuôi dòng)",
        "en": "A little downstream"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thành phần ngược dòng của v⃗₁₂ bù lại v⃗₂₃ của nước, nên v⃗₁₃ vuông góc với bờ.",
       "en": "The upstream part of v⃗₁₂ cancels the water's velocity v⃗₂₃, so v⃗₁₃ is at right angles to the bank."
      }
     }
    }
   ],
   "giang": [
    [
     "Physics is all around us. Look at a speed limit sign: it is about instantaneous speed.",
     "Vật lí ở quanh ta. Biển báo tốc độ tối đa nói về tốc độ tức thời."
    ],
    [
     "How fast do you travel to school? Calculate it tonight.",
     "Em đi học nhanh cỡ nào? Tối nay hãy tính thử."
    ],
    [
     "To cross a river straight, point the boat a little upstream.",
     "Muốn qua sông theo đường thẳng, hướng mũi thuyền chếch ngược dòng một chút."
    ]
   ],
   "hoiGV": [
    [
     "How long does it take you to get to school? How far is it?",
     "Em đi học mất bao lâu? Nhà cách trường bao xa?",
     "Free answer – then calculate v_tb (học sinh tự trả lời rồi tính)."
    ],
    [
     "Is a tailwind good or bad for a plane?",
     "Gió xuôi (thổi từ phía sau) có lợi hay có hại cho máy bay?",
     "Good – the plane moves faster relative to the ground (có lợi, nhanh hơn so với mặt đất)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner your speed to school.",
     "Nói cho bạn bên cạnh biết tốc độ đi học của em."
    ]
   ],
   "tu": [
    [
     "speed limit",
     "/spiːd ˈlɪmɪt/",
     "giới hạn tốc độ"
    ],
    [
     "tailwind",
     "/ˈteɪlwɪnd/",
     "gió xuôi"
    ],
    [
     "headwind",
     "/ˈhedwɪnd/",
     "gió ngược"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Liên hệ thực tế theo Phụ lục I (sử dụng đúng thuật ngữ trong đời sống, tự xác định tốc độ của bản thân) và phần “Tổng hợp vận tốc” trong PowerPoint. Số liệu đi học là ví dụ minh hoạ (3 / 0,2 = 15 km/h, 15 : 3,6 ≈ 4,17 m/s). Rà soát 13/12/2026: chuyển thành phần thêm để Tiết 2 không quá 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tốc độ khi tham gia giao thông",
    "en": "Period 2 · Activity 4. Application: speed in traffic"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ Anh – Việt",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.",
      "en": "Choose an English word, then choose its Vietnamese meaning."
     }
    },
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "average speed",
        "tốc độ trung bình"
       ],
       [
        "instantaneous speed",
        "tốc độ tức thời"
       ],
       [
        "average velocity",
        "vận tốc trung bình"
       ],
       [
        "displacement",
        "độ dịch chuyển"
       ],
       [
        "distance travelled",
        "quãng đường đi được"
       ],
       [
        "speedometer",
        "tốc kế"
       ],
       [
        "resultant velocity",
        "vận tốc tổng hợp"
       ],
       [
        "scalar quantity",
        "đại lượng vô hướng"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between distance travelled and displacement?",
     "Quãng đường đi được và độ dịch chuyển khác nhau thế nào?",
     "Distance is the length of the path (scalar); displacement is the change in position (vector)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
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
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tốc độ khi tham gia giao thông",
    "en": "Period 2 · Activity 4. Application: speed in traffic"
   },
   "tieu": {
    "vi": "Ôn tập: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.",
      "en": "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Tốc độ là đại lượng vô hướng, vận tốc là đại lượng vectơ.",
        "en": "Speed is a scalar; velocity is a vector.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Tốc độ trung bình có thể có giá trị âm.",
        "en": "Average speed can be negative.",
        "dung": false,
        "giai": {
         "vi": "Sai. v_tb = s / t với s ≥ 0 nên v_tb ≥ 0.",
         "en": "False. v_tb = s / t and s ≥ 0, so v_tb ≥ 0."
        }
       },
       {
        "vi": "Tốc kế của xe chỉ tốc độ trung bình.",
        "en": "A speedometer shows the average speed.",
        "dung": false,
        "giai": {
         "vi": "Sai. Tốc kế chỉ tốc độ tức thời.",
         "en": "False. It shows the instantaneous speed."
        }
       },
       {
        "vi": "Vật quay về đúng vị trí xuất phát thì vận tốc trung bình bằng 0.",
        "en": "If an object comes back to its starting point, its average velocity is zero.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì độ dịch chuyển bằng 0.",
         "en": "True, because the displacement is zero."
        }
       },
       {
        "vi": "Đi hai nửa quãng đường với hai tốc độ thì tốc độ trung bình luôn bằng trung bình cộng hai tốc độ đó.",
        "en": "If you travel two halves of a distance at two speeds, the average speed is always the mean of the two speeds.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ví dụ 12 km/h và 6 km/h cho v_tb = 8 km/h, không phải 9 km/h.",
         "en": "False. For example, 12 km/h and 6 km/h give v_tb = 8 km/h, not 9 km/h."
        }
       },
       {
        "vi": "Vật chuyển động thẳng, không đổi chiều thì tốc độ trung bình bằng độ lớn vận tốc trung bình.",
        "en": "For straight-line motion without turning back, the average speed equals the magnitude of the average velocity.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì khi đó s = d.",
         "en": "True, because then s = d."
        }
       },
       {
        "vi": "1 m/s = 3,6 km/h.",
        "en": "1 m/s = 3.6 km/h.",
        "dung": true,
        "giai": {
         "vi": "Đúng: 1 m/s = 3 600 m/h = 3,6 km/h.",
         "en": "True: 1 m/s = 3 600 m/h = 3.6 km/h."
        }
       },
       {
        "vi": "Hai vận tốc vuông góc thì v₁₃ = v₁₂ + v₂₃.",
        "en": "For two velocities at right angles, v₁₃ = v₁₂ + v₂₃.",
        "dung": false,
        "giai": {
         "vi": "Sai. v₁₃ = √(v₁₂² + v₂₃²).",
         "en": "False. v₁₃ = √(v₁₂² + v₂₃²)."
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
     "Vì sao sai? Em sửa lại cho đúng được không?",
     "Students say the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
    ],
    [
     "Time's up! Show your answers.",
     "Hết giờ! Giơ đáp án lên."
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
    ],
    [
     "statement",
     "/ˈsteɪtmənt/",
     "câu phát biểu"
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh để được cộng điểm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tốc độ khi tham gia giao thông",
    "en": "Period 2 · Activity 4. Application: speed in traffic"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tốc độ trung bình: **v_tb = s / t** (m/s; 1 m/s = 3,6 km/h). Tốc độ tức thời: tốc độ tại một thời điểm (số chỉ tốc kế).",
       "en": "Average speed: **v_tb = s / t** (m/s; 1 m/s = 3.6 km/h). Instantaneous speed: the speed at a moment (the speedometer reading)."
      },
      {
       "vi": "Vận tốc trung bình: **v⃗ = d⃗ / t** (vectơ). Vận tốc tức thời: **v_t = Δd / Δt** với Δt rất nhỏ.",
       "en": "Average velocity: **v⃗ = d⃗ / t** (a vector). Instantaneous velocity: **v_t = Δd / Δt** with a very small Δt."
      },
      {
       "vi": "Trên đồ thị d – t: vận tốc = độ dốc Δd / Δt.",
       "en": "On a d–t graph: velocity = slope Δd / Δt."
      },
      {
       "vi": "Cộng vận tốc: **v⃗₁₃ = v⃗₁₂ + v⃗₂₃** – cùng chiều cộng, ngược chiều trừ, vuông góc dùng √(v₁₂² + v₂₃²).",
       "en": "Adding velocities: **v⃗₁₃ = v⃗₁₂ + v⃗₂₃** – same direction: add; opposite: subtract; at right angles: √(v₁₂² + v₂₃²)."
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
       "vi": "Hoàn thành sản phẩm nhóm: bảng tính + đồ thị d – t đo tốc độ đi bộ, nhận xét câu trả lời của AI (slide 22–23).",
       "en": "Finish your group product: a spreadsheet and a d–t graph of your walking speed, with comments on the AI answer (slides 22–23)."
      },
      {
       "vi": "Bài con kiến – người bơi và bài xe A – B – C (slide 24–25) nếu chưa làm trên lớp; tính tốc độ trung bình của em từ nhà đến trường.",
       "en": "The ant-and-swimmer problem and the car A – B – C problem (slides 24–25) if you have not done them in class; find your own average speed from home to school."
      },
      {
       "vi": "Ô tô chạy 2 h đầu với tốc độ 50 km/h, 3 h sau với 40 km/h. Tính tốc độ trung bình cả chuyến. (Đáp số: 44 km/h)",
       "en": "A car travels for 2 h at 50 km/h and then for 3 h at 40 km/h. Find the average speed. (Answer: 44 km/h)"
      },
      {
       "vi": "Đọc trước Bài 6. Thực hành: Đo tốc độ của vật chuyển động.",
       "en": "Read Lesson 6. Practical: Measuring the speed of a moving object."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Speed is a scalar, velocity is a vector.",
     "Cùng tổng kết. Tốc độ là đại lượng vô hướng, vận tốc là đại lượng vectơ."
    ],
    [
     "To add velocities, use v one three equals v one two plus v two three.",
     "Để tổng hợp vận tốc, dùng v₁₃ = v₁₂ + v₂₃."
    ],
    [
     "Next lesson, we will measure speed in the lab. Thank you, class. See you next time!",
     "Bài sau chúng ta sẽ đo tốc độ trong phòng thực hành. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What does a speedometer show?",
     "Tốc kế chỉ đại lượng gì?",
     "Instantaneous speed (tốc độ tức thời)."
    ],
    [
     "How do you find velocity from a d–t graph?",
     "Tìm vận tốc từ đồ thị d – t thế nào?",
     "Find the slope: Δd / Δt (tính độ dốc)."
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
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Em đã học” (tốc độ trung bình, tốc độ tức thời, vận tốc trung bình, vận tốc tức thời, công thức cộng vận tốc). Bài ô tô đã tính lại: (2·50 + 3·40) / 5 = 220 / 5 = 44 km/h. Trang bai/vl10-b05-toc-do-van-toc có câu tự kiểm tra và đề luyện tập Bài 5 để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 6. Thực hành: Đo tốc độ của vật chuyển động.",
      "en": "See you in Lesson 6. Practical: measuring the speed of a moving object."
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
