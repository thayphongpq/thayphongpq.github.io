/* Bài giảng song ngữ – Vật lí 10 – Bài 8. Chuyển động biến đổi. Gia tốc
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 8 Chuyển động biến đổi. Gia tốc.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     mọi đề bài lấy đúng chữ trong PowerPoint, mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 7;
     năng lực số 1.2.NC1b, 2.4.NC1a, 5.4.NC1a; mục tiêu tích hợp AI (giám sát, điều chỉnh gia tốc của phương tiện
     giao thông thông minh); khung 3439 NLc, NLb. (Dòng Phụ lục III bị lệch cột – đã đọc theo nội dung.)
   - Trang bài học bai/vl10-b08-gia-toc.json (tên tiếng Anh của bài, thuật ngữ, ví dụ bóng đập tường).
   Hình: dùng lại ../bai/hinh/vl10-b08-nhanh-cham-dan.svg, ../bai/hinh/vl10-b08-bong-dap-tuong.svg;
   hình mới tự vẽ trong thư mục vl10-bai08/: o-to-4-doan.svg (vẽ lại Hình 8.1 SGK theo số liệu trong PowerPoint),
   do-thi-v-t-o-to.svg (vẽ lại Hình 8.2 SGK theo lời giải trong PowerPoint) – sơ đồ minh hoạ, không phải hình SGK.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Phiếu số 4, Câu 1 (Hình 8.1): số liệu 5 – 29 – 49 – 30 km/h và các mốc t = 0, 1, 4, 6, 7 s suy ra từ lời giải trong
     PowerPoint (hình gốc bị mất). PowerPoint ghi gia tốc đoạn 2 ≈ 2,28 m/s²; tính lại: (29 − 5) : 3,6 : 3 ≈ 2,22 m/s²
     → slide ghi 2,22 m/s². Đoạn 4 PowerPoint ghi công thức chưa đúng số nhưng đáp số −5,28 m/s² là đúng.
   - Phiếu số 1, Câu 1: PowerPoint viết "a = 12,5/8 = 1,5625" cho "độ biến thiên vận tốc sau 8 s"; ở đây tách rõ
     Δv = 12,5 m/s và (trung bình mỗi giây) 1,56 m/s.
   - Khởi động: PowerPoint là "Vòng quay may mắn" (9 ô, 3 ô may mắn); ở đây chuyển thành trò Hộp quà bí mật 8 hộp
     (5 câu hỏi của PowerPoint + 3 hộp may mắn).
   Rà soát 13/12/2026: đối chiếu lời giải SGK (vietjack.com): Bảng 8.1 (Phiếu số 1: 5,28 m/s; 12,5 m/s; 1,32 và 1,805 m/s²),
     Hình 8.1 (0 – 1 – 4 – 6 – 7 s; 5 – 29 – 49 – 30 km/h; a = 1,39; 2,22; 2,78; −5,28 m/s²), Hình 8.2 (5; 0; −2,5; −2,5 m/s²) – khớp
     slide, không phải sửa số liệu. Sửa tiếng Anh: “size” → “magnitude” (5 chỗ); hộp quà 2: “Xe” → “Xe máy” cho khớp bản tiếng Anh.
     Hình: sửa nhãn “20” chồng điểm trên do-thi-v-t-o-to.svg; thêm vl10-bai08/do-thi-phieu-1.svg (slide 7, đồ thị v – t Phiếu số 1).
     Thêm slide 12 (thí nghiệm, them): mô phỏng oPhysics k4 + video Mr Simon Science NiaoU2UX8mg (xe lăn, cổng quang); slide sau lùi
     1 số (tổng 22 slide). Chỉnh phut slide 6 (5→6), 7 (6→7), 17 (6→5) để mỗi tiết đủ 45 phút. Thêm khbd 8 hoạt động.
     Thầy xem lại: số liệu đo trong video cổng quang (chưa xem được nội dung video, giáo viên xem trước để có đáp số).
   - Số liệu cảm biến (slide 13) và phanh khẩn cấp AEB (slide 14) là SỐ LIỆU MINH HOẠ do giáo viên soạn. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (5'), HĐ2.1. (17'), HĐ2.2. (8'), HĐ3. (10'), HĐ4. (5'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai08",
 "tomTat": "../#/bai/bai-8-chuyen-dong-bien-doi-gia-toc",
 "tieuDe": {
  "vi": "Bài 8. Chuyển động biến đổi. Gia tốc",
  "en": "Lesson 8. Non-uniform motion. Acceleration"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 7 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng oPhysics, video xe lăn – cổng quang (slide 12) và bảng tính trực tuyến (slide 13).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the oPhysics simulation, the light-gate video (slide 12) and the online spreadsheet (slide 13)."
    },
    {
     "vi": "Phiếu học tập số 1, số 3, số 4 (in theo slide 7, 11, 15–17); bảng phụ chép bảng số liệu cảm biến cho lớp không có mạng.",
     "en": "Worksheets 1, 3 and 4 (from slides 7, 11, 15–17); a board with the sensor data table for classes without Internet."
    },
    {
     "vi": "Nếu trường có: máng nghiêng, xe lăn hoặc viên bi, đồng hồ đo thời gian hiện số với cổng quang (bộ thí nghiệm Vật lí 10) để đo gia tốc thật.",
     "en": "If available: a ramp, a trolley or a ball, a digital timer with light gates (Physics 10 kit) to measure a real acceleration."
    },
    {
     "vi": "Thẻ ✔/✘ cho trò chơi Đúng hay sai; tệp Google Trang tính mẫu chia sẻ cho các nhóm.",
     "en": "✔/✘ cards for True or false; a template Google Sheet shared with the groups."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay, thước.",
     "en": "Physics 10 textbook, notebook, calculator, ruler."
    },
    {
     "vi": "Ôn Bài 5 (tốc độ, vận tốc, đổi km/h ra m/s); mỗi nhóm một điện thoại hoặc máy tính có tài khoản để mở bảng tính, Google Docs dùng chung (nếu có).",
     "en": "Review Lesson 5 (speed, velocity, km/h to m/s); one phone or computer per group to open a shared spreadsheet and Google Docs (if available)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 4, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "non-uniform motion",
     "am": "/ˌnɒn ˈjuːnɪfɔːm ˈməʊʃn/",
     "nghia": "chuyển động biến đổi",
     "cau": "Motion in which the velocity changes over time is called non-uniform motion."
    },
    {
     "tu": "uniform motion",
     "am": "/ˈjuːnɪfɔːm ˈməʊʃn/",
     "nghia": "chuyển động thẳng đều",
     "cau": "In uniform motion, an object's velocity remains constant in both magnitude and direction."
    },
    {
     "tu": "acceleration",
     "am": "/əkˌseləˈreɪʃn/",
     "nghia": "gia tốc",
     "cau": "A cyclist increases his velocity from 5 m/s to 15 m/s in 4 s, so his acceleration is 2.5 m/s²."
    },
    {
     "tu": "speed up",
     "am": "/spiːd ʌp/",
     "nghia": "chuyển động nhanh dần",
     "cau": "The car is speeding up as it pulls away from the traffic light."
    },
    {
     "tu": "slow down",
     "am": "/sləʊ daʊn/",
     "nghia": "chuyển động chậm dần",
     "cau": "The cart is slowing down as it approaches the wall at the end of the track."
    },
    {
     "tu": "change in velocity",
     "am": "/tʃeɪndʒ ɪn vəˈlɒsəti/",
     "nghia": "độ biến thiên vận tốc",
     "cau": "The change in velocity is the final velocity minus the initial velocity."
    },
    {
     "tu": "in the same direction as / opposite to",
     "am": "/seɪm dəˈrekʃn/ · /ˈɒpəzɪt tə/",
     "nghia": "cùng chiều với / ngược chiều với",
     "cau": "When the acceleration points in the same direction as the velocity, the object speeds up."
    },
    {
     "tu": "average acceleration",
     "am": "/ˈævərɪdʒ əkˌseləˈreɪʃn/",
     "nghia": "gia tốc trung bình",
     "cau": "Average acceleration is the change in velocity divided by the total time taken for that change."
    },
    {
     "tu": "instantaneous acceleration",
     "am": "/ˌɪnstənˈteɪniəs əkˌseləˈreɪʃn/",
     "nghia": "gia tốc tức thời",
     "cau": "Instantaneous acceleration is the acceleration of an object at a particular instant."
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
       "Acceleration is the change in velocity divided by the time taken.",
       "Non-uniform motion is motion in which the velocity changes with time."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The change in velocity is … metres per second.",
       "The acceleration of the car is … metres per second squared."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nhanh dần, chậm dần",
       "en": "Explaining speeding up and slowing down"
      },
      "mau": [
       "The object speeds up because the acceleration is in the same direction as the velocity.",
       "The object slows down because the acceleration is opposite to the velocity."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Car X has a greater acceleration than car Y because it stops in a shorter time."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu giải thích bằng tiếng Anh khi báo cáo Phiếu 1, chữa câu Đúng hay sai, viết lí do loại số liệu trong bảng tính và trả lời phiếu ra lớp.",
     "en": "Ss produce English explanations when they present Worksheet 1, correct the true-or-false statements, write why they remove a data point in the spreadsheet and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Chuyển động biến đổi; gia tốc a = Δv/Δt, đơn vị m/s², là đại lượng vectơ; nhanh dần khi a·v > 0, chậm dần khi a·v < 0.",
     "en": "Non-uniform motion; acceleration a = Δv/Δt, unit m/s², a vector quantity; speeding up when a·v > 0, slowing down when a·v < 0."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nêu kết quả có đơn vị, giải thích chiều của gia tốc.",
     "en": "Use the key words and the sentence frames in b) to define, give results with units and explain the direction of acceleration."
    },
    "cognition": {
     "vi": "Tính toán từ bảng số liệu, đọc đồ thị v – t, phát hiện số liệu đáng nghi, lập luận bằng dấu của a và v.",
     "en": "Calculate from a data table, read a v–t graph, spot a suspicious value and reason with the signs of a and v."
    },
    "culture": {
     "vi": "An toàn giao thông: xe càng nhanh càng cần nhiều thời gian để dừng; AI trong ô tô và trách nhiệm của con người.",
     "en": "Road safety: the faster a vehicle moves, the longer it takes to stop; AI in cars and human responsibility."
    }
   },
   "phieu": {
    "tomTat": [
     "Non-uniform motion is motion in which an object's velocity changes with time.",
     "Acceleration is the rate of change of velocity with time: a = Δv/Δt. It is a vector quantity. The SI unit of acceleration is metres per second squared (m/s²).",
     "If the acceleration is in the same direction as the velocity, the object speeds up. If it is opposite to the velocity, the object slows down."
    ],
    "viDu": {
     "de": "A motorcycle is travelling in a straight line at 10 m/s when it begins to accelerate. Five seconds later, its velocity is 12 m/s. (a) Calculate its acceleration. (b) The motorcycle then slows down with an acceleration of the same magnitude until it stops. Calculate the time it takes to stop.",
     "buoc": [
      "Step 1 – Identify the known values: (a) v₀ = 10 m/s, v = 12 m/s, Δt = 5 s. (b) v₀ = 12 m/s, v = 0, a = −0.4 m/s² (slowing down, so a is opposite to v).",
      "Step 2 – Write the formula: a = Δv/Δt = (v − v₀)/Δt, so Δt = (v − v₀)/a.",
      "Step 3 – Substitute and conclude: (a) a = (12 − 10)/5 = 0.4 m/s². (b) Δt = (0 − 12)/(−0.4) = 30 s. The motorcycle stops after 30 s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "An object is moving with a velocity of −5 m/s and has an acceleration of +2 m/s². What is happening to the object?",
      "chon": [
       "It is speeding up in the negative direction.",
       "It is slowing down.",
       "It is moving at a constant speed.",
       "It is instantly reversing its direction."
      ],
      "dung": 1,
      "dap": "B. The acceleration is opposite to the velocity (a·v < 0), so the object is slowing down."
     },
     {
      "loai": "dungSai",
      "de": "A car is travelling at 20 m/s. The driver brakes and the car slows down uniformly until it stops 5 s later. Take the direction of motion as positive.",
      "y": [
       {
        "en": "The car's acceleration during braking is negative.",
        "dung": true
       },
       {
        "en": "The magnitude of the car's acceleration is 4 m/s².",
        "dung": true
       },
       {
        "en": "Since the car is slowing down, its acceleration is in the same direction as its velocity.",
        "dung": false
       }
      ],
      "dap": "a True: a = (0 − 20)/5 = −4 m/s². b True: |a| = 4 m/s². c False: when slowing down, the acceleration is opposite to the velocity."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "acceleration",
        "gia tốc"
       ],
       [
        "change in velocity",
        "độ biến thiên vận tốc"
       ],
       [
        "slow down",
        "chuyển động chậm dần"
       ],
       [
        "instantaneous acceleration",
        "gia tốc tức thời"
       ]
      ],
      "dap": "1 – gia tốc; 2 – độ biến thiên vận tốc; 3 – chuyển động chậm dần; 4 – gia tốc tức thời."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The SI unit of acceleration is metres per second ______. When the acceleration points in the ______ direction as the velocity, the object speeds up.",
      "dap": "squared; same."
     },
     {
      "loai": "tinh",
      "de": "A cheetah running at 30 m/s slows down as it approaches a stream. In 3 s, its velocity decreases to 9 m/s. Calculate its acceleration and state whether it is speeding up or slowing down.",
      "dap": "a = (9 − 30)/3 = −7 m/s². The acceleration is opposite to the velocity, so the cheetah is slowing down."
     },
     {
      "loai": "tinh",
      "de": "An ambulance pulls away from traffic lights. Its velocity is: t = 0 s, v = 5 m/s; t = 1 s, v = 8 m/s; t = 4 s, v = 14 m/s; t = 7 s, v = 10 m/s. (a) Calculate the average acceleration in each time interval. (b) Which interval is different? Explain using the sign of the acceleration.",
      "dap": "(a) 0–1 s: a = 3 m/s²; 1–4 s: a = 2 m/s²; 4–7 s: a ≈ −1.33 m/s². (b) In 4–7 s the acceleration is negative, opposite to the velocity, so the ambulance slows down; in the first two intervals it speeds up."
     },
     {
      "loai": "giaiThich",
      "de": "Car X and car Y both slow down from the same speed to rest, but car X stops in a shorter time. Which car has the greater magnitude of acceleration? Which car probably needs a shorter braking distance on the same road? Explain.",
      "dap": "Car X: the same change in velocity happens in a shorter time, so |a| = |Δv|/Δt is greater. Car X loses speed faster, so it probably travels a shorter distance before stopping."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 4, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); số liệu câu xe cứu thương đã được chỉnh cho sát thực tế, thêm câu nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "a = Δv/Δt",
     "a equals delta v over delta t",
     "Acceleration equals the change in velocity divided by the time taken."
    ],
    [
     "a = (v − v₀)/(t − t₀)",
     "a equals v minus v nought, over t minus t nought",
     "Acceleration equals the final velocity minus the initial velocity, divided by the time interval."
    ],
    [
     "m/s²",
     "metres per second squared",
     "The SI unit of acceleration."
    ],
    [
     "a·v > 0",
     "a times v is greater than zero",
     "a and v have the same sign: the object speeds up."
    ],
    [
     "a·v < 0",
     "a times v is less than zero",
     "a and v have opposite signs: the object slows down."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính đúng Δv và a, có đơn vị m/s², đổi km/h ra m/s đúng.",
      "en": "Calculates Δv and a correctly with the unit m/s² and converts km/h to m/s correctly."
     },
     {
      "vi": "Xác định nhanh dần hay chậm dần bằng dấu của a·v, không chỉ dựa vào dấu của a.",
      "en": "Decides speeding up or slowing down from the sign of a·v, not only the sign of a."
     },
     {
      "vi": "Đọc được đồ thị v – t, phát hiện và giải thích số liệu đáng nghi.",
      "en": "Reads a v–t graph and spots and explains a suspicious value."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: acceleration, change in velocity, speed up, slow down.",
      "en": "Uses the key words correctly: acceleration, change in velocity, speed up, slow down."
     },
     {
      "vi": "Đọc đúng đơn vị “metres per second squared”, nói được câu giải thích theo mẫu.",
      "en": "Says “metres per second squared” correctly and gives an explanation using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức tính gia tốc và đơn vị của gia tốc (đọc bằng tiếng Anh).",
      "en": "Write the formula for acceleration and its unit, and say them in English."
     },
     {
      "vi": "Một xe có v = −5 m/s, a = +2 m/s². Xe nhanh dần hay chậm dần? Vì sao?",
      "en": "A car has v = −5 m/s and a = +2 m/s². Is it speeding up or slowing down? Why?"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “acceleration”.",
      "en": "Write one English sentence with the word “acceleration”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vận tốc của xe thay đổi thế nào? (5 phút)",
     "en": "Activity 1. Warm-up: how does the car's velocity change? (5 min)"
    },
    "slide": [
     1,
     7
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Ôn tốc độ, vận tốc (Bài 5); tạo hứng thú; đặt vấn đề “vận tốc thay đổi nhanh hay chậm?”. Nêu được chuyển động biến đổi; tìm được ví dụ thực tế về chuyển động nhanh dần, chậm dần. Lập luận từ sự biến đổi vận tốc để rút ra ý nghĩa của gia tốc; phát biểu định nghĩa, viết công thức, nêu đơn vị m/s²; phân biệt nhanh dần, chậm dần bằng dấu của a·v; giải bài toán gia tốc đơn giản.",
     "en": "Review speed and velocity; get interested; ask “how fast does the velocity change?”. Say what non-uniform motion is; give real examples of speeding up and slowing down. Reason from changing velocity to the meaning of acceleration; state its definition, formula and unit m/s²; tell speeding up from slowing down by a·v; solve simple problems."
    },
    "noiDung": {
     "vi": "Mục tiêu bài học, năng lực số và AI; trò chơi Hộp quà may mắn 8 hộp (5 câu ôn Bài 5, 3 hộp may mắn). Định nghĩa chuyển động biến đổi; hai loại nhanh dần, chậm dần; tốc kế đo tốc độ tức thời. Phiếu số 1 (Bảng 8.1: 0 – 9 – 19 – 30 – 45 km/h); a = Δv/Δt = (v − v₀)/(t − t₀); vectơ gia tốc, a·v > 0 nhanh dần, a·v < 0 chậm dần; mở rộng bóng đập tường (thêm); Phiếu số 3 (xe máy).",
     "en": "Objectives, digital skills and AI; the 8-box lucky-box game (5 questions on Lesson 5, 3 lucky boxes). Definition; speeding up and slowing down; the speedometer shows instantaneous speed. Worksheet 1 (Table 8.1); a = Δv/Δt; the acceleration vector and the sign of a·v; the ball and the wall (extra); Worksheet 3 (motorbike)."
    },
    "sanPham": {
     "vi": "Câu trả lời về tốc độ trung bình, tốc độ tức thời, độ dịch chuyển, vận tốc trung bình, vận tốc tức thời; điểm các đội. Ví dụ của học sinh (xe buýt rời bến, xe phanh khi gặp đèn đỏ, máy bay cất cánh…); đáp án câu hỏi nhanh: tốc kế. Lời giải Phiếu 1: Δv = 12,5 m/s; 1,32 và 1,81 m/s mỗi giây; câu hỏi nhanh 2 m/s², “nhanh dần” (v = −5, a = −2); Phiếu 3: 0,4 m/s² và 30 s; (thêm) −350 m/s².",
     "en": "Answers about average and instantaneous speed, displacement, average and instantaneous velocity; team scores. Students' examples (a bus leaving, braking at a red light, a plane taking off…); quick question answer: the speedometer. Worksheet 1: 12.5 m/s; 1.32 and 1.81 m/s per second; quick questions 2 m/s² and “speeding up”; Worksheet 3: 0.4 m/s² and 30 s; (extra) −350 m/s²."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chia lớp 2 đội, phổ biến luật hộp quà (slide 5): trả lời sai thì đội bạn giành quyền; tiếng Anh 2 điểm, tiếng Việt 1 điểm. GV hỏi “Khi xe buýt rời bến, vận tốc thay đổi thế nào?”, giao học sinh trao đổi cặp 1 phút tìm một ví dụ nhanh dần, một ví dụ chậm dần (slide 6). GV giao Phiếu số 1 theo nhóm 4 (slide 7, 5 phút); từ kết quả, giới thiệu khái niệm gia tốc (slide 8) và vectơ gia tốc (slide 9); giao Phiếu số 3 cá nhân (slide 11); học sinh khá làm bài bóng đập tường (slide 10) nếu còn giờ.",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T divides the class into 2 teams and explains the lucky-box rules (slide 5): a wrong answer passes the turn to the other team; an answer in English scores 2 points, in Vietnamese 1 point. T asks “How does the velocity of a bus change when it leaves the bus stop?” and asks Ss to work in pairs for 1 minute to find one example of speeding up and one of slowing down (slide 6). T gives Worksheet 1 to groups of four (slide 7, 5 minutes); from the results, T introduces the concept of acceleration (slide 8) and the acceleration vector (slide 9); T gives Worksheet 3 to individual Ss (slide 11); stronger Ss do the ball-and-wall problem (slide 10) if there is time.",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 8: non-uniform motion and acceleration.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 8: Chuyển động biến đổi và gia tốc."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's play a game. Two teams. Choose a box and answer the question.",
        "Bây giờ chơi trò chơi. Hai đội. Chọn một hộp và trả lời câu hỏi."
       ],
       [
        "When a bus leaves the bus stop, how does its velocity change?",
        "Khi xe buýt rời bến, vận tốc của nó thay đổi thế nào?"
       ],
       [
        "Work in pairs. Find one example of speeding up and one example of slowing down.",
        "Làm việc theo cặp. Tìm một ví dụ nhanh dần và một ví dụ chậm dần."
       ],
       [
        "Work in groups of four. Look at Table 8.1 and calculate the change in velocity.",
        "Làm việc nhóm bốn. Xem Bảng 8.1 và tính độ biến thiên vận tốc."
       ],
       [
        "Convert kilometres per hour into metres per second first.",
        "Đổi kilômét trên giờ ra mét trên giây trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội lần lượt chọn hộp, thảo luận 15 giây và trả lời; GV đọc câu hỏi tiếng Anh, học sinh có thể trả lời song ngữ. Học sinh thảo luận cặp, ghi ví dụ vào vở; trả lời câu hỏi nhanh trên slide. Nhóm đổi km/h ra m/s, tính Δv, so sánh hai giai đoạn trên bảng và đồ thị; học sinh chép công thức, đọc to “metres per second squared”; dùng hai tay chỉ chiều v và a; hai học sinh lên bảng giải Phiếu 3.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams take turns to choose a box, discuss for 15 seconds and answer; T reads the questions in English and Ss may answer in English or Vietnamese. Ss discuss in pairs and write the examples in their notebooks; they answer the quick question on the slide. Groups convert km/h to m/s, calculate Δv and compare the two stages using the table and the graph; Ss copy the formula and say “metres per second squared” aloud; they use two hands to show the directions of v and a; two Ss solve Worksheet 3 on the board.",
      "noi": [
       [
        "Listen and repeat: acceleration, instantaneous acceleration.",
        "Nghe và nhắc lại: acceleration, instantaneous acceleration."
       ],
       [
        "You have fifteen seconds. Discuss with your team.",
        "Các em có mười lăm giây. Thảo luận với đội."
       ],
       [
        "You have one minute. Please start now.",
        "Các em có một phút. Bắt đầu nào."
       ],
       [
        "Read the formula aloud: a equals delta v over delta t.",
        "Đọc to công thức: a bằng delta v chia delta t."
       ],
       [
        "Show me the direction of the velocity with your right hand and the acceleration with your left hand.",
        "Tay phải chỉ chiều vận tốc, tay trái chỉ chiều gia tốc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời; GV mở đáp án, cộng điểm; đội bạn bổ sung nếu chưa đủ. 3–4 học sinh nêu ví dụ bằng câu tiếng Anh ngắn theo mẫu “A bus speeds up when it leaves the bus stop.”. Đại diện nhóm trình bày Phiếu 1; cả lớp chọn đáp án hai câu hỏi nhanh; lớp nhận xét bài giải Phiếu 3 trên bảng.",
      "en": "A team answers; T shows the answer and gives points; the other team adds to an incomplete answer. 3–4 Ss give their examples in short English sentences, following the frame “A bus speeds up when it leaves the bus stop.”. A group representative presents Worksheet 1; the class chooses the answers to two quick questions; the class comments on the Worksheet 3 solutions on the board.",
      "noi": [
       [
        "Is that right? Team B, can you add anything?",
        "Đúng chưa? Đội B có bổ sung gì không?"
       ],
       [
        "Can you give me an example of non-uniform motion?",
        "Em hãy cho một ví dụ về chuyển động biến đổi."
       ],
       [
        "Use this sentence: “… speeds up when …” or “… slows down when …”.",
        "Dùng mẫu câu: “… nhanh dần khi …” hoặc “… chậm dần khi …”."
       ],
       [
        "Group 1, what is the change in velocity in the first stage?",
        "Nhóm 1, độ biến thiên vận tốc ở giai đoạn đầu là bao nhiêu?"
       ],
       [
        "Do you agree with his answer? Why or why not?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vận tốc tức thời có thể thay đổi theo thời gian – vậy thay đổi nhanh hay chậm? → vào phần I. GV chốt định nghĩa chuyển động biến đổi; muốn biết vận tốc thay đổi thế nào phải biết vận tốc tức thời ở các thời điểm. GV chốt: gia tốc đặc trưng cho độ biến thiên của vận tốc theo thời gian, a = Δv/Δt, đơn vị m/s², là đại lượng vectơ; nhanh dần a·v > 0, chậm dần a·v < 0 – không chỉ nhìn dấu của a. Hết tiết 1.",
      "en": "T concludes: the instantaneous velocity can change with time – but how fast does it change? → Part I. T finalises the definition of non-uniform motion; to know how the velocity changes, we need the instantaneous velocity at different instants. T concludes: acceleration describes how fast the velocity changes with time, a = Δv/Δt, unit m/s², and it is a vector quantity; speeding up when a·v > 0, slowing down when a·v < 0 – not just the sign of a. End of period 1.",
      "noi": [
       [
        "Velocity can change with time. How fast does it change? Let's find out.",
        "Vận tốc có thể thay đổi theo thời gian. Thay đổi nhanh hay chậm? Cùng tìm hiểu."
       ],
       [
        "Motion in which the velocity changes is called non-uniform motion.",
        "Chuyển động có vận tốc thay đổi gọi là chuyển động biến đổi."
       ],
       [
        "Acceleration is defined as the change in velocity divided by the time taken.",
        "Gia tốc bằng độ biến thiên vận tốc chia cho thời gian."
       ],
       [
        "Remember: in accelerated motion, a and v have the same sign; in decelerated motion, they have opposite signs.",
        "Nhớ: nhanh dần thì a và v cùng dấu; chậm dần thì a và v trái dấu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Khái niệm gia tốc (17 phút)",
     "en": "Activity 2.1. Acceleration (17 min)"
    },
    "slide": [
     8,
     8
    ],
    "tiet": 1,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Lập luận từ sự biến đổi vận tốc để rút ra ý nghĩa của gia tốc; phát biểu định nghĩa, viết công thức, nêu đơn vị m/s²; phân biệt nhanh dần, chậm dần bằng dấu của a·v; giải bài toán gia tốc đơn giản.",
     "en": "Reason from changing velocity to the meaning of acceleration; state its definition, formula and unit m/s²; tell speeding up from slowing down by a·v; solve simple problems."
    },
    "noiDung": {
     "vi": "Phiếu số 1 (Bảng 8.1: 0 – 9 – 19 – 30 – 45 km/h); a = Δv/Δt = (v − v₀)/(t − t₀); vectơ gia tốc, a·v > 0 nhanh dần, a·v < 0 chậm dần; mở rộng bóng đập tường (thêm); Phiếu số 3 (xe máy).",
     "en": "Worksheet 1 (Table 8.1); a = Δv/Δt; the acceleration vector and the sign of a·v; the ball and the wall (extra); Worksheet 3 (motorbike)."
    },
    "sanPham": {
     "vi": "Lời giải Phiếu 1: Δv = 12,5 m/s; 1,32 và 1,81 m/s mỗi giây; câu hỏi nhanh 2 m/s², “nhanh dần” (v = −5, a = −2); Phiếu 3: 0,4 m/s² và 30 s; (thêm) −350 m/s².",
     "en": "Worksheet 1: 12.5 m/s; 1.32 and 1.81 m/s per second; quick questions 2 m/s² and “speeding up”; Worksheet 3: 0.4 m/s² and 30 s; (extra) −350 m/s²."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu số 1 theo nhóm 4 (slide 7, 5 phút); từ kết quả, giới thiệu khái niệm gia tốc (slide 8) và vectơ gia tốc (slide 9); giao Phiếu số 3 cá nhân (slide 11); học sinh khá làm bài bóng đập tường (slide 10) nếu còn giờ.",
      "en": "T gives Worksheet 1 to groups of four (slide 7, 5 minutes); from the results, T introduces the concept of acceleration (slide 8) and the acceleration vector (slide 9); T gives Worksheet 3 to individual Ss (slide 11); stronger Ss do the ball-and-wall problem (slide 10) if there is time.",
      "noi": [
       [
        "Work in groups of four. Look at Table 8.1 and calculate the change in velocity.",
        "Làm việc nhóm bốn. Xem Bảng 8.1 và tính độ biến thiên vận tốc."
       ],
       [
        "Convert kilometres per hour into metres per second first.",
        "Đổi kilômét trên giờ ra mét trên giây trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đổi km/h ra m/s, tính Δv, so sánh hai giai đoạn trên bảng và đồ thị; học sinh chép công thức, đọc to “metres per second squared”; dùng hai tay chỉ chiều v và a; hai học sinh lên bảng giải Phiếu 3.",
      "en": "Groups convert km/h to m/s, calculate Δv and compare the two stages using the table and the graph; Ss copy the formula and say “metres per second squared” aloud; they use two hands to show the directions of v and a; two Ss solve Worksheet 3 on the board.",
      "noi": [
       [
        "Read the formula aloud: a equals delta v over delta t.",
        "Đọc to công thức: a bằng delta v chia delta t."
       ],
       [
        "Show me the direction of the velocity with your right hand and the acceleration with your left hand.",
        "Tay phải chỉ chiều vận tốc, tay trái chỉ chiều gia tốc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày Phiếu 1; cả lớp chọn đáp án hai câu hỏi nhanh; lớp nhận xét bài giải Phiếu 3 trên bảng.",
      "en": "A group representative presents Worksheet 1; the class chooses the answers to two quick questions; the class comments on the Worksheet 3 solutions on the board.",
      "noi": [
       [
        "Group 1, what is the change in velocity in the first stage?",
        "Nhóm 1, độ biến thiên vận tốc ở giai đoạn đầu là bao nhiêu?"
       ],
       [
        "Do you agree with his answer? Why or why not?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: gia tốc đặc trưng cho độ biến thiên của vận tốc theo thời gian, a = Δv/Δt, đơn vị m/s², là đại lượng vectơ; nhanh dần a·v > 0, chậm dần a·v < 0 – không chỉ nhìn dấu của a. Hết tiết 1.",
      "en": "T concludes: acceleration describes how fast the velocity changes with time, a = Δv/Δt, unit m/s², and it is a vector quantity; speeding up when a·v > 0, slowing down when a·v < 0 – not just the sign of a. End of period 1.",
      "noi": [
       [
        "Acceleration is defined as the change in velocity divided by the time taken.",
        "Gia tốc bằng độ biến thiên vận tốc chia cho thời gian."
       ],
       [
        "Remember: in accelerated motion, a and v have the same sign; in decelerated motion, they have opposite signs.",
        "Nhớ: nhanh dần thì a và v cùng dấu; chậm dần thì a và v trái dấu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Chuyển động nhanh dần và chậm dần (8 phút)",
     "en": "Activity 2.2. Speeding up and slowing down (8 min)"
    },
    "slide": [
     9,
     14
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Lập luận từ sự biến đổi vận tốc để rút ra ý nghĩa của gia tốc; phát biểu định nghĩa, viết công thức, nêu đơn vị m/s²; phân biệt nhanh dần, chậm dần bằng dấu của a·v; giải bài toán gia tốc đơn giản. Dùng mô phỏng, thí nghiệm (hoặc số liệu cho trước) để khảo sát sự thay đổi vận tốc và tính gia tốc; đánh giá độ tin cậy của số liệu cảm biến (1.2.NC1b); hợp tác qua bảng tính, Google Docs (2.4.NC1a); tự đánh giá kĩ năng số (5.4.NC1a). Tìm hiểu ứng dụng AI giám sát, điều chỉnh gia tốc của phương tiện giao thông thông minh; hiểu quy trình huấn luyện AI nhận diện nhanh dần/chậm dần (NLc); đánh giá trách nhiệm giải trình khi AI quyết định (NLb).",
     "en": "Reason from changing velocity to the meaning of acceleration; state its definition, formula and unit m/s²; tell speeding up from slowing down by a·v; solve simple problems. Use a simulation, an experiment or given data to study changing velocity and find acceleration; judge sensor data (1.2.NC1b); work together online (2.4.NC1a); assess your digital skills (5.4.NC1a). Learn how AI monitors and controls vehicle acceleration; understand how an AI is trained to recognise speeding up and slowing down (NLc); discuss accountability (NLb)."
    },
    "noiDung": {
     "vi": "Phiếu số 1 (Bảng 8.1: 0 – 9 – 19 – 30 – 45 km/h); a = Δv/Δt = (v − v₀)/(t − t₀); vectơ gia tốc, a·v > 0 nhanh dần, a·v < 0 chậm dần; mở rộng bóng đập tường (thêm); Phiếu số 3 (xe máy). Mô phỏng oPhysics (v₀ = 10 m/s, a = −2 m/s²; v₀ = −5 m/s, a = −2 m/s²); video xe lăn xuống máng nghiêng với cổng quang; bảng số liệu cảm biến có một số liệu bất thường, hàm SLOPE. Ga tự động thích ứng (ACC), phanh khẩn cấp tự động (AEB, ví dụ 20 m/s, −8 m/s² → 2,5 s); quy trình thu dữ liệu – gắn nhãn – huấn luyện – kiểm thử; đoạn chương trình Python tính a và nhận diện trạng thái.",
     "en": "Worksheet 1 (Table 8.1); a = Δv/Δt; the acceleration vector and the sign of a·v; the ball and the wall (extra); Worksheet 3 (motorbike). The oPhysics simulation; the light-gate video; the sensor table with one outlier and the SLOPE function. ACC, AEB (20 m/s, −8 m/s² → 2.5 s); collect – label – train – test; a short Python program."
    },
    "sanPham": {
     "vi": "Lời giải Phiếu 1: Δv = 12,5 m/s; 1,32 và 1,81 m/s mỗi giây; câu hỏi nhanh 2 m/s², “nhanh dần” (v = −5, a = −2); Phiếu 3: 0,4 m/s² và 30 s; (thêm) −350 m/s². Dự đoán t = 5 s được mô phỏng xác nhận; gia tốc tính từ số liệu video; bảng tính nhóm: a ≈ 0,60 m/s² sau khi loại số liệu lạ (có lí do); mỗi học sinh ghi một kĩ năng số cần cải thiện. Kết quả chương trình −4.0 “cham dan”; câu trả lời thảo luận về trách nhiệm khi xe tự phanh gây tai nạn.",
     "en": "Worksheet 1: 12.5 m/s; 1.32 and 1.81 m/s per second; quick questions 2 m/s² and “speeding up”; Worksheet 3: 0.4 m/s² and 30 s; (extra) −350 m/s². The 5 s prediction checked; an acceleration from the video data; group spreadsheet a ≈ 0.60 m/s² after removing the outlier (with a reason); one digital skill to improve per student. The program output −4.0 “cham dan”; the class discussion on responsibility."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu số 1 theo nhóm 4 (slide 7, 5 phút); từ kết quả, giới thiệu khái niệm gia tốc (slide 8) và vectơ gia tốc (slide 9); giao Phiếu số 3 cá nhân (slide 11); học sinh khá làm bài bóng đập tường (slide 10) nếu còn giờ. GV yêu cầu ghi dự đoán rồi chạy mô phỏng và chiếu video (slide 12, phần thêm); chia nhóm, chia sẻ tệp bảng tính mẫu, giao nhiệm vụ tính gia tốc và tìm số liệu đáng nghi (slide 13, 8 phút). GV giới thiệu ACC, AEB và quy trình huấn luyện AI (slide 14); giao học sinh “chạy tay” chương trình và thảo luận cặp câu hỏi “Ai chịu trách nhiệm?”.",
      "en": "T gives Worksheet 1 to groups of four (slide 7, 5 minutes); from the results, T introduces the concept of acceleration (slide 8) and the acceleration vector (slide 9); T gives Worksheet 3 to individual Ss (slide 11); stronger Ss do the ball-and-wall problem (slide 10) if there is time. T asks Ss to write a prediction, then runs the simulation and plays the video (slide 12, extra); T divides Ss into groups, shares the template spreadsheet and asks them to calculate the acceleration and find the suspicious data point (slide 13, 8 minutes). T introduces ACC, AEB and how an AI is trained (slide 14); Ss run the program by hand and discuss in pairs “Who is responsible?”.",
      "noi": [
       [
        "Work in groups of four. Look at Table 8.1 and calculate the change in velocity.",
        "Làm việc nhóm bốn. Xem Bảng 8.1 và tính độ biến thiên vận tốc."
       ],
       [
        "Convert kilometres per hour into metres per second first.",
        "Đổi kilômét trên giờ ra mét trên giây trước."
       ],
       [
        "Let's make a prediction before we run the simulation.",
        "Hãy dự đoán trước khi chạy mô phỏng."
       ],
       [
        "Open the shared spreadsheet. Calculate the acceleration and find the strange value.",
        "Mở bảng tính dùng chung. Tính gia tốc và tìm số liệu lạ."
       ],
       [
        "Read the program and work out the output by hand.",
        "Đọc chương trình và tự tính kết quả in ra."
       ],
       [
        "Discuss in pairs: if a self-driving car brakes and causes an accident, who is responsible?",
        "Thảo luận cặp: nếu xe tự lái phanh gây tai nạn thì ai chịu trách nhiệm?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đổi km/h ra m/s, tính Δv, so sánh hai giai đoạn trên bảng và đồ thị; học sinh chép công thức, đọc to “metres per second squared”; dùng hai tay chỉ chiều v và a; hai học sinh lên bảng giải Phiếu 3. Học sinh quan sát đồ thị v – t, giải thích bằng dấu a·v; ghi số liệu từ video; nhóm nhập công thức =(B3-B2)/(A3-A2), phát hiện số liệu 1,52 m/s, dùng SLOPE; viết lí do loại số liệu vào Google Docs. Học sinh tính a = (12 − 20)/2, xét dấu a·v; lớp có máy tính thử đổi v0, v, dt (kể cả v âm); thảo luận cặp 2 phút.",
      "en": "Groups convert km/h to m/s, calculate Δv and compare the two stages using the table and the graph; Ss copy the formula and say “metres per second squared” aloud; they use two hands to show the directions of v and a; two Ss solve Worksheet 3 on the board. Ss watch the v–t graph and explain it with the sign of a·v; they record data from the video; groups type the formula =(B3-B2)/(A3-A2), spot the value 1.52 m/s and use SLOPE; they write the reason for removing that value in Google Docs. Ss calculate a = (12 − 20)/2 and check the sign of a·v; classes with computers try other values of v0, v and dt (including negative v); pairs discuss for 2 minutes.",
      "noi": [
       [
        "Read the formula aloud: a equals delta v over delta t.",
        "Đọc to công thức: a bằng delta v chia delta t."
       ],
       [
        "Show me the direction of the velocity with your right hand and the acceleration with your left hand.",
        "Tay phải chỉ chiều vận tốc, tay trái chỉ chiều gia tốc."
       ],
       [
        "Is your group doing okay? Do you need any help with the spreadsheet?",
        "Nhóm em làm ổn chứ? Có cần giúp gì với bảng tính không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày Phiếu 1; cả lớp chọn đáp án hai câu hỏi nhanh; lớp nhận xét bài giải Phiếu 3 trên bảng. Nhóm báo cáo gia tốc tìm được (có và không có số liệu lạ); chọn đáp án câu hỏi nhanh; học sinh đọc kĩ năng số mình cần cải thiện. Một học sinh đọc kết quả chương trình; 2–3 cặp nêu ý kiến, lớp chọn đáp án câu hỏi nhanh.",
      "en": "A group representative presents Worksheet 1; the class chooses the answers to two quick questions; the class comments on the Worksheet 3 solutions on the board. Groups report the acceleration with and without the strange value; they answer the quick question; Ss read out one digital skill they need to improve. One S reads the output of the program; 2–3 pairs share their opinions; the class answers the quick question.",
      "noi": [
       [
        "Group 1, what is the change in velocity in the first stage?",
        "Nhóm 1, độ biến thiên vận tốc ở giai đoạn đầu là bao nhiêu?"
       ],
       [
        "Do you agree with his answer? Why or why not?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ],
       [
        "What acceleration did you get? Why did you remove that value?",
        "Các em tìm được gia tốc bao nhiêu? Vì sao loại số liệu đó?"
       ],
       [
        "What does the program print? Is the car speeding up or slowing down?",
        "Chương trình in ra gì? Xe đang nhanh dần hay chậm dần?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: gia tốc đặc trưng cho độ biến thiên của vận tốc theo thời gian, a = Δv/Δt, đơn vị m/s², là đại lượng vectơ; nhanh dần a·v > 0, chậm dần a·v < 0 – không chỉ nhìn dấu của a. Hết tiết 1. GV chốt: chỉ loại số liệu khi có lí do rõ ràng, không sửa số liệu để có kết quả đẹp; gia tốc là độ dốc của đồ thị v – t (học kĩ ở Bài 9). Báo cáo nhóm hoàn thành ở nhà. Không có mạng: chép bảng lên bảng phụ, tính bằng máy tính cầm tay. GV chốt: AI giúp điều chỉnh gia tốc an toàn hơn nhưng có thể sai; người lái và nhà sản xuất phải chịu trách nhiệm giải trình.",
      "en": "T concludes: acceleration describes how fast the velocity changes with time, a = Δv/Δt, unit m/s², and it is a vector quantity; speeding up when a·v > 0, slowing down when a·v < 0 – not just the sign of a. End of period 1. T concludes: remove a data point only with a clear reason, never change data to get a nice result; acceleration is the gradient of the v–t graph (Lesson 9). Groups finish the report at home. Without Internet: copy the table on the board and use calculators. T concludes: AI helps control acceleration more safely, but it can make mistakes; drivers and manufacturers remain accountable.",
      "noi": [
       [
        "Acceleration is defined as the change in velocity divided by the time taken.",
        "Gia tốc bằng độ biến thiên vận tốc chia cho thời gian."
       ],
       [
        "Remember: in accelerated motion, a and v have the same sign; in decelerated motion, they have opposite signs.",
        "Nhớ: nhanh dần thì a và v cùng dấu; chậm dần thì a và v trái dấu."
       ],
       [
        "We only remove a value when we have a clear reason. Be honest with your data.",
        "Chỉ loại số liệu khi có lí do rõ ràng. Hãy trung thực với số liệu."
       ],
       [
        "AI can help, but people are still responsible.",
        "AI có thể giúp, nhưng con người vẫn phải chịu trách nhiệm."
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
     15,
     18
    ],
    "tiet": 1,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Giải bài toán gia tốc trong các tình huống chuyển động thẳng biến đổi; tính gia tốc từ đồ thị v – t; củng cố tiêu chí a·v.",
     "en": "Solve acceleration problems; find acceleration from a v–t graph; practise the a·v rule."
    },
    "noiDung": {
     "vi": "Câu 1: ô tô trên 4 đoạn (Hình 8.1); Câu 2: con báo; Câu 3: ô tô thể thao (Hình 8.2); hộp quà 8 hộp.",
     "en": "Q1: the car on 4 segments (Figure 8.1); Q2: the cheetah; Q3: the sports car (Figure 8.2); 8 mystery boxes."
    },
    "sanPham": {
     "vi": "Câu 1: 1,39; 2,22; 2,78; −5,28 m/s²; Câu 2: −7 m/s²; Câu 3: 5; 0; −2,5; −2,5 m/s² (đoạn cuối chạy về phía Nam, nhanh dần); điểm các đội.",
     "en": "Q1: 1.39; 2.22; 2.78; −5.28 m/s²; Q2: −7 m/s²; Q3: 5; 0; −2.5; −2.5 m/s² (last part: south, speeding up); team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát Phiếu số 4: câu 1 mỗi nhóm một đoạn (slide 15, 7 phút), câu 2 cá nhân (slide 16, 3 phút), câu 3 theo cặp (slide 17, 6 phút); tổ chức hộp quà 2 đội (slide 18, 5 phút).",
      "en": "T gives out Worksheet 4: question 1, one segment per group (slide 15, 7 minutes); question 2, individually (slide 16, 3 minutes); question 3, in pairs (slide 17, 6 minutes); then the mystery-box game for 2 teams (slide 18, 5 minutes).",
      "noi": [
       [
        "Take out Worksheet 4 and look at question 1. Each group does one segment.",
        "Lấy Phiếu số 4, xem câu 1. Mỗi nhóm làm một đoạn."
       ],
       [
        "Show the formula, the substitution, the answer and the unit.",
        "Viết công thức, thay số, đáp số và đơn vị."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi km/h ra m/s, tính a, làm tròn hai chữ số thập phân; đọc đồ thị v – t; các đội chọn hộp, bàn 20 giây và trả lời.",
      "en": "Ss convert km/h to m/s, calculate a and round to two decimal places; they read the v–t graph; the teams choose a box, discuss for 20 seconds and answer.",
      "noi": [
       [
        "One minute left.",
        "Còn một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm điền bảng câu 1 trên bảng; một học sinh trình bày câu 3d; đội trả lời hộp quà bằng tiếng Anh được thêm điểm.",
      "en": "Group representatives fill in the table for question 1 on the board; one S presents question 3d; teams answering the box questions in English get extra points.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết câu trả lời nhé."
       ],
       [
        "Almost right – check your units.",
        "Gần đúng rồi – kiểm tra lại đơn vị."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên đổi đơn vị, quên dấu “−” khi chậm dần, kết luận chậm dần chỉ vì a < 0.",
      "en": "T corrects common mistakes: forgetting to convert units, forgetting the minus sign when slowing down, and deciding “slowing down” only because a < 0.",
      "noi": [
       [
        "Be careful: a negative acceleration does not always mean slowing down.",
        "Cẩn thận: gia tốc âm không phải lúc nào cũng là chậm dần."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: vì sao phải giữ khoảng cách? (5 phút)",
     "en": "Activity 4. Application: why keep a safe distance? (5 min)"
    },
    "slide": [
     19,
     23
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Giải thích hiện tượng thực tế bằng khái niệm gia tốc; ý thức an toàn giao thông. Hệ thống kiến thức, từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.",
     "en": "Explain real situations with acceleration; think about road safety. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Xe máy dừng đèn đỏ, ô tô bắt đầu di chuyển; thời gian dừng xe phụ thuộc vận tốc; câu hỏi hai xe hãm phanh. Ghép thẻ Anh – Việt; Đúng hay sai (thêm); ghi nhớ; bài về nhà (ô tô 36 → 72 km/h trong 5 s), báo cáo nhóm, tìm hiểu hệ thống AI hỗ trợ lái xe.",
     "en": "A motorbike at a red light, a car starting; stopping time and speed; the two braking cars. Matching cards; True or false (extra); key points; homework (36 → 72 km/h in 5 s), group report, an AI driver-assistance system."
    },
    "sanPham": {
     "vi": "Câu trả lời “gấp đôi” (2 s và 4 s); ví dụ thực tế của học sinh. Kết quả trò chơi; học sinh ghi nhiệm vụ; tiết sau nộp báo cáo nhóm và đáp số 2 m/s².",
     "en": "The answer “twice as long” (2 s and 4 s); students' examples. Game results; homework written down; next lesson: the group report and the answer 2 m/s²."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu hai ví dụ, yêu cầu học sinh giải thích chiều của a⃗ so với v⃗ và trả lời câu hỏi hai xe (slide 19). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 20, 3 phút); còn giờ thì chơi Đúng hay sai (slide 21); chiếu phần tổng kết và phiếu ra lớp (slide 22).",
      "en": "T gives two examples and asks Ss to explain the direction of a⃗ compared with v⃗ and to answer the two-car question (slide 19). T runs the card-matching game as a quick vocabulary check (slide 20, 3 minutes); if there is time, the True-or-false game (slide 21); T shows the summary and the exit ticket (slide 22).",
      "noi": [
       [
        "A motorbike stops at a red light. Is the acceleration in the same direction as the velocity?",
        "Xe máy dừng ở đèn đỏ. Gia tốc có cùng chiều với vận tốc không?"
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, kể cho bạn một ví dụ bằng tiếng Anh. Mỗi đội cử một bạn lên ghép và đọc to từ tiếng Anh; cả lớp giơ thẻ ✔/✘ và sửa câu sai bằng tiếng Anh; học sinh viết phiếu ra lớp.",
      "en": "Ss discuss in pairs for 1 minute and tell their partner one example in English. Each team sends one S to match the cards and read the English words aloud; the class holds up ✔/✘ cards and corrects the false statements in English; Ss write the exit ticket.",
      "noi": [
       [
        "Tell your partner one example in English.",
        "Kể cho bạn bên cạnh một ví dụ bằng tiếng Anh."
       ],
       [
        "Thumbs up if you agree, thumbs down if you don't.",
        "Giơ ngón cái lên nếu đồng ý, chúc xuống nếu không."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời; lớp chọn đáp án. Đội nhanh, đúng được khen; học sinh đọc to các ý ghi nhớ; nộp phiếu ra lớp.",
      "en": "Some Ss answer; the class chooses the answer. The fastest correct team is praised; Ss read the key points aloud and hand in the exit ticket.",
      "noi": [
       [
        "Which car needs more time to stop? How do you know?",
        "Xe nào cần nhiều thời gian hơn để dừng? Vì sao em biết?"
       ],
       [
        "What are the three key ideas of today's lesson?",
        "Ba ý chính của bài hôm nay là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: xe càng nhanh càng cần nhiều thời gian để dừng – giữ khoảng cách an toàn, không chạy quá tốc độ. GV tổng kết, giao bài về nhà, dặn đọc trước Bài 9. Chuyển động thẳng biến đổi đều; chào lớp (slide 23).",
      "en": "T concludes: the faster a vehicle moves, the longer it takes to stop – keep a safe distance and do not speed. T sums up, gives homework and asks Ss to read Lesson 9 (uniformly accelerated motion) before the next lesson; T says goodbye (slide 23).",
      "noi": [
       [
        "Keep a safe distance and never drive too fast.",
        "Giữ khoảng cách an toàn và không chạy quá nhanh."
       ],
       [
        "To sum up, acceleration tells us how fast the velocity changes.",
        "Tóm lại, gia tốc cho biết vận tốc thay đổi nhanh hay chậm."
       ],
       [
        "For homework, please do the exercise on the slide. See you next time.",
        "Về nhà làm bài tập trên slide. Hẹn gặp lại."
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
    "vi": "Bài 8. Chuyển động biến đổi. Gia tốc",
    "en": "Lesson 8. Non-uniform motion. Acceleration"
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
      "vi": "Thời lượng: 1 tiết · Tuần 7 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 7 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start Lesson 8: non-uniform motion and acceleration.",
     "Hôm nay chúng ta học Bài 8: Chuyển động biến đổi và gia tốc."
    ],
    [
     "A bus leaves the bus stop. Its velocity changes. How fast does it change? Let's find out.",
     "Xe buýt rời bến. Vận tốc của nó thay đổi. Thay đổi nhanh hay chậm? Cùng tìm hiểu."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 8, please.",
     "Các em mở sách đến Bài 8."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "acceleration",
     "/əkˌseləˈreɪʃn/",
     "gia tốc"
    ],
    [
     "non-uniform motion",
     "/ˌnɒn ˈjuːnɪfɔːm ˈməʊʃn/",
     "chuyển động biến đổi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 2 tiết (Phụ lục III: tuần 7). Tiết 1: khởi động (hộp quà ôn Bài 5), I. Chuyển động biến đổi, II. Gia tốc (Phiếu số 1, khái niệm, đơn vị, nhanh dần – chậm dần, Phiếu số 3) (slide 1–11). Tiết 2: hoạt động năng lực số (số liệu cảm biến, bảng tính nhóm), tích hợp AI (xe thông minh), luyện tập Phiếu số 4, hộp quà, vận dụng, củng cố (slide 12–22; slide 12 là góc thí nghiệm, phần thêm). Slide bóng đập tường và Đúng/Sai là phần thêm. Tiến trình bám theo PowerPoint của thầy (I. Chuyển động biến đổi – II. Gia tốc – III. Luyện tập, vận dụng)."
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
     "p": {
      "vi": "**Kiến thức**",
      "en": "**Knowledge**"
     }
    },
    {
     "ds": [
      {
       "vi": "Tìm được ví dụ thực tế về chuyển động nhanh dần và chậm dần.",
       "en": "Give real-life examples of speeding up and slowing down."
      },
      {
       "vi": "Phát biểu được định nghĩa gia tốc, viết được công thức và nêu đúng đơn vị của gia tốc (m/s²).",
       "en": "State the definition of acceleration, write its formula and give its unit (m/s²)."
      },
      {
       "vi": "Lập luận để rút ra ý nghĩa của gia tốc: đặc trưng cho độ biến thiên của vận tốc theo thời gian.",
       "en": "Explain the meaning of acceleration: it describes how fast the velocity changes with time."
      },
      {
       "vi": "Phân biệt chuyển động nhanh dần và chậm dần dựa vào tích a·v.",
       "en": "Tell speeding up from slowing down by the sign of a·v."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: viết biểu thức gia tốc và đơn vị; dùng số liệu thí nghiệm (hoặc cho trước) để khảo sát sự thay đổi vận tốc và tính gia tốc; giải bài toán về gia tốc.",
      "en": "**Skills**: write the acceleration formula and unit; use experimental (or given) data to study how velocity changes and calculate acceleration; solve problems about acceleration."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú tìm hiểu chuyển động thực tế; trung thực, khách quan khi xử lí số liệu; cẩn thận, chính xác.",
      "en": "**Attitudes**: enjoy exploring real motion; be honest and objective with data; be careful and accurate."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "The key word is acceleration. It tells us how fast the velocity changes.",
     "Từ khoá là gia tốc. Nó cho biết vận tốc thay đổi nhanh hay chậm."
    ],
    [
     "You will also learn to tell speeding up from slowing down.",
     "Các em cũng sẽ học cách phân biệt nhanh dần và chậm dần."
    ]
   ],
   "hoiGV": [
    [
     "When a car speeds up, does its velocity change?",
     "Khi ô tô tăng tốc, vận tốc của nó có thay đổi không?",
     "Yes, its velocity increases (có, vận tốc tăng)."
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
     "speed up",
     "/spiːd ʌp/",
     "nhanh dần, tăng tốc"
    ],
    [
     "slow down",
     "/sləʊ daʊn/",
     "chậm dần, giảm tốc"
    ],
    [
     "unit",
     "/ˈjuːnɪt/",
     "đơn vị"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Đọc lướt; cuối bài quay lại kiểm tra."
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu: kiểm tra số liệu vận tốc thu từ cảm biến, xác định độ tin cậy của giá trị gia tốc tính được.",
         "en": "Evaluate data: check velocity data from a sensor and decide how reliable the calculated acceleration is."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Hợp tác qua công nghệ số: đề xuất công cụ (Google Docs, bảng tính trực tuyến) để nhóm cùng làm báo cáo về sự thay đổi vận tốc.",
         "en": "Collaborate with digital tools: suggest tools (Google Docs, an online spreadsheet) so your group can write a report on changing velocity together."
        }
       ],
       [
        {
         "vi": "5.4.NC1a",
         "en": "5.4.NC1a"
        },
        {
         "vi": "Tự đánh giá: chỉ ra kĩ năng số của bản thân cần cải thiện khi xử lí số liệu gia tốc.",
         "en": "Self-assessment: show which digital skills you need to improve when you process acceleration data."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Tìm hiểu AI giám sát và điều chỉnh gia tốc của phương tiện giao thông thông minh để bảo đảm an toàn.",
         "en": "Learn how AI monitors and controls the acceleration of smart vehicles to keep people safe."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Dùng công cụ lập trình hoặc mô phỏng để tính gia tốc từ dữ liệu vận tốc; hiểu quy trình huấn luyện AI nhận diện nhanh dần/chậm dần.",
         "en": "Use a simple program or simulation to calculate acceleration from velocity data; understand how an AI is trained to recognise speeding up and slowing down."
        }
       ],
       [
        {
         "vi": "NLb",
         "en": "NLb"
        },
        {
         "vi": "Đánh giá nguyên tắc đạo đức, an toàn (trách nhiệm giải trình) khi để AI quyết định thay đổi gia tốc của xe tự hành.",
         "en": "Evaluate ethics and safety (accountability) when an AI decides to change the acceleration of a self-driving vehicle."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use a spreadsheet and learn about AI in smart cars.",
     "Trong bài này, chúng ta còn dùng bảng tính và tìm hiểu AI trên ô tô thông minh."
    ],
    [
     "Sensor data can have errors. We must check the data before we trust the result.",
     "Số liệu cảm biến có thể có lỗi. Phải kiểm tra số liệu trước khi tin kết quả."
    ]
   ],
   "hoiGV": [
    [
     "Have you heard of cars that can brake by themselves?",
     "Em đã nghe về ô tô tự phanh được chưa?",
     "Free answer – automatic emergency braking (phanh khẩn cấp tự động)."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "accountability",
     "/əˌkaʊntəˈbɪləti/",
     "trách nhiệm giải trình"
    ],
    [
     "self-driving",
     "/ˌself ˈdraɪvɪŋ/",
     "tự hành, tự lái"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLb). Thực hiện ở slide 13 (số liệu cảm biến, bảng tính nhóm, tự đánh giá) và slide 14 (AI trên xe thông minh)."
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
        "non-uniform motion",
        "chuyển động biến đổi",
        "Motion in which the velocity changes over time is called non-uniform motion."
       ],
       [
        "uniform motion",
        "chuyển động thẳng đều",
        "In uniform motion, an object's velocity remains constant in both magnitude and direction."
       ],
       [
        "acceleration",
        "gia tốc",
        "A cyclist increases his velocity from 5 m/s to 15 m/s in 4 s, so his acceleration is 2.5 m/s²."
       ],
       [
        "speed up",
        "chuyển động nhanh dần",
        "The car is speeding up as it pulls away from the traffic light."
       ],
       [
        "slow down",
        "chuyển động chậm dần",
        "The cart is slowing down as it approaches the wall at the end of the track."
       ],
       [
        "change in velocity",
        "độ biến thiên vận tốc",
        "The change in velocity is the final velocity minus the initial velocity."
       ],
       [
        "in the same direction as / opposite to",
        "cùng chiều với / ngược chiều với",
        "When the acceleration points in the same direction as the velocity, the object speeds up."
       ],
       [
        "average acceleration",
        "gia tốc trung bình",
        "Average acceleration is the change in velocity divided by the total time taken for that change."
       ],
       [
        "instantaneous acceleration",
        "gia tốc tức thời",
        "Instantaneous acceleration is the acceleration of an object at a particular instant."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Vật chuyển động nhanh dần vì gia tốc cùng chiều với vận tốc.”",
       "en": "Useful language: “The object speeds up because the acceleration is in the same direction as the velocity.”"
      },
      {
       "vi": "Mẫu câu: “Gia tốc bằng độ biến thiên vận tốc chia cho thời gian.”",
       "en": "Useful language: “The acceleration equals the change in velocity divided by the time taken.”"
      },
      {
       "vi": "Mẫu câu: “Gia tốc của xe là … mét trên giây bình phương.”",
       "en": "Useful language: “The acceleration of the car is … metres per second squared.”"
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
     "Listen and repeat: acceleration, instantaneous acceleration, non-uniform motion.",
     "Nghe và nhắc lại: acceleration, instantaneous acceleration, non-uniform motion."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “gia tốc”?",
     "Từ nào có nghĩa là “gia tốc”?",
     "Acceleration."
    ],
    [
     "Is a car leaving a traffic light speeding up or slowing down?",
     "Ô tô rời đèn giao thông đang nhanh dần hay chậm dần?",
     "It is speeding up (nhanh dần)."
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
     "acceleration",
     "/əkˌseləˈreɪʃn/",
     "gia tốc"
    ],
    [
     "instantaneous",
     "/ˌɪnstənˈteɪniəs/",
     "tức thời"
    ],
    [
     "non-uniform motion",
     "/ˌnɒn ˈjuːnɪfɔːm ˈməʊʃn/",
     "chuyển động biến đổi"
    ],
    [
     "opposite to",
     "/ˈɒpəzɪt tə/",
     "ngược chiều với"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (acceleration, instantaneous); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 20). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 4 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vận tốc của xe thay đổi thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how does the car's velocity change?"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà may mắn – ôn Bài 5",
    "en": "Game: Lucky boxes – review Lesson 5"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chia lớp thành 2 đội. Mỗi đội chọn một hộp và trả lời. Sai hoặc chưa đủ → đội bạn được giành quyền trả lời. Hộp may mắn: được điểm mà không cần trả lời.",
      "en": "Two teams. Each team chooses a box and answers. If the answer is wrong or not complete, the other team can answer. A lucky box gives points with no question."
     }
    },
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Tốc độ trung bình là gì? Viết công thức.",
         "en": "What is average speed? Write the formula."
        },
        "dap": {
         "vi": "Đại lượng đặc trưng cho độ nhanh, chậm của chuyển động, bằng thương số giữa quãng đường đi được và thời gian đi hết quãng đường đó: v_tb = s / t.",
         "en": "It describes how fast an object moves. It is the distance travelled divided by the time taken: v_tb = s / t."
        }
       },
       {
        "qua": {
         "vi": "Chúc mừng! Hộp may mắn – đội em được điểm mà không cần trả lời.",
         "en": "Congratulations! A lucky box – your team gets the points with no question."
        }
       },
       {
        "cau": {
         "vi": "Tốc độ tức thời là gì? Ý nghĩa? Đơn vị?",
         "en": "What is instantaneous speed? What does it tell us? What is its unit?"
        },
        "dap": {
         "vi": "Tốc độ tại một thời điểm xác định, cho biết độ nhanh, chậm của chuyển động tại thời điểm đó; đơn vị m/s.",
         "en": "The speed at a particular moment. It tells us how fast the object moves at that moment. Unit: m/s."
        }
       },
       {
        "cau": {
         "vi": "Độ dịch chuyển được xác định như thế nào?",
         "en": "How do we find displacement?"
        },
        "dap": {
         "vi": "Bằng độ biến thiên toạ độ của vật: d = x₂ − x₁.",
         "en": "It is the change in the coordinate of the object: d = x₂ − x₁."
        }
       },
       {
        "qua": {
         "vi": "Chúc mừng! Hộp may mắn – đội em được điểm mà không cần trả lời.",
         "en": "Congratulations! A lucky box – your team gets the points with no question."
        }
       },
       {
        "cau": {
         "vi": "Vận tốc trung bình là gì?",
         "en": "What is average velocity?"
        },
        "dap": {
         "vi": "Đại lượng vectơ, bằng độ dịch chuyển chia cho thời gian thực hiện độ dịch chuyển đó: v⃗ = d⃗ / t.",
         "en": "A vector quantity: the displacement divided by the time taken: v⃗ = d⃗ / t."
        }
       },
       {
        "cau": {
         "vi": "Vận tốc tức thời là gì? Độ lớn vận tốc tức thời có bằng tốc độ tức thời không?",
         "en": "What is instantaneous velocity? Is its magnitude equal to the instantaneous speed?"
        },
        "dap": {
         "vi": "Vận tốc tại một thời điểm xác định: v = Δd / Δt với Δt rất nhỏ. Độ lớn vận tốc tức thời bằng tốc độ tức thời.",
         "en": "The velocity at a particular moment: v = Δd / Δt with a very small Δt. Its magnitude equals the instantaneous speed."
        }
       },
       {
        "qua": {
         "vi": "Chúc mừng! Hộp may mắn – đội em được điểm mà không cần trả lời.",
         "en": "Congratulations! A lucky box – your team gets the points with no question."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play a game. There are eight boxes. Three of them are lucky boxes.",
     "Chúng ta chơi trò chơi. Có tám hộp. Ba hộp là hộp may mắn."
    ],
    [
     "All the questions come from Lesson 5: speed and velocity.",
     "Tất cả câu hỏi thuộc Bài 5: tốc độ và vận tốc."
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
    ],
    [
     "Can the other team answer?",
     "Đội bạn trả lời được không?",
     ""
    ]
   ],
   "lenh": [
    [
     "Let's divide the class into two teams.",
     "Cả lớp chia thành hai đội."
    ],
    [
     "Send one student to the board.",
     "Cử một bạn lên bảng."
    ]
   ],
   "tu": [
    [
     "lucky box",
     "/ˈlʌki bɒks/",
     "hộp may mắn"
    ],
    [
     "instantaneous velocity",
     "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
     "vận tốc tức thời"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “Vòng quay may mắn” (2 nhóm, 9 ô, 3 ô “Chúc mừng em là người may mắn”; 5 câu hỏi ôn Bài 5). Ở đây chuyển thành 8 hộp quà (5 câu của PowerPoint + 3 hộp may mắn). Chuyển ý: “Vận tốc tức thời có thể thay đổi theo thời gian – vậy thay đổi nhanh hay chậm?” → vào bài. Rà soát theo tài liệu tập huấn (13/12/2026): giảm còn 4 phút để dành 4 phút cho slide từ vựng – mở khoảng 5 hộp (3 câu hỏi, 2 hộp may mắn) rồi chuyển ý."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vận tốc của xe thay đổi thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how does the car's velocity change?"
   },
   "tieu": {
    "vi": "I. Chuyển động biến đổi",
    "en": "I. Non-uniform motion"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chuyển động có vận tốc thay đổi được gọi là **chuyển động biến đổi**.",
       "en": "Motion with a changing velocity is called **non-uniform motion**."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "**Nhanh dần:** vận tốc tăng dần – ví dụ xe buýt rời bến, ô tô bắt đầu chạy.",
       "en": "**Speeding up:** the velocity increases – for example, a bus leaves the bus stop, a car starts to move."
      },
      {
       "vi": "**Chậm dần:** vận tốc giảm dần – ví dụ xe máy hãm phanh khi gặp đèn đỏ.",
       "en": "**Slowing down:** the velocity decreases – for example, a motorbike brakes at a red light."
      }
     ]
    },
    {
     "p": {
      "vi": "Muốn biết vận tốc thay đổi thế nào theo thời gian, phải biết vận tốc tức thời ở các thời điểm khác nhau.",
      "en": "To see how the velocity changes with time, we need the instantaneous velocity at different times."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thiết bị nào trên phương tiện giao thông đo trực tiếp tốc độ tức thời?",
       "en": "Which device on a vehicle measures the instantaneous speed directly?"
      },
      "chon": [
       {
        "vi": "Tốc kế",
        "en": "The speedometer"
       },
       {
        "vi": "Đồng hồ đo nhiên liệu",
        "en": "The fuel gauge"
       },
       {
        "vi": "Đồng hồ treo tường",
        "en": "A wall clock"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tốc kế chỉ tốc độ tức thời; ghi số chỉ tốc kế ở nhiều thời điểm → thấy vận tốc thay đổi.",
       "en": "The speedometer shows the instantaneous speed. Read it at many moments to see how the velocity changes."
      }
     }
    }
   ],
   "giang": [
    [
     "When the velocity changes, we call it non-uniform motion.",
     "Khi vận tốc thay đổi, ta gọi là chuyển động biến đổi."
    ],
    [
     "There are two kinds: speeding up and slowing down.",
     "Có hai loại: nhanh dần và chậm dần."
    ],
    [
     "A speedometer shows the instantaneous speed at each moment.",
     "Tốc kế chỉ tốc độ tức thời tại mỗi thời điểm."
    ]
   ],
   "hoiGV": [
    [
     "Give one example of speeding up and one of slowing down.",
     "Nêu một ví dụ nhanh dần và một ví dụ chậm dần.",
     "A plane taking off; a train coming into a station (máy bay cất cánh; tàu vào ga)."
    ],
    [
     "On your way to school, when does your bike speed up?",
     "Trên đường đến trường, khi nào xe đạp của em nhanh dần?",
     "When I start or go downhill (khi xuất phát hoặc xuống dốc)."
    ]
   ],
   "lenh": [
    [
     "Talk to your partner for one minute.",
     "Trao đổi với bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "non-uniform motion",
     "/ˌnɒn ˈjuːnɪfɔːm ˈməʊʃn/",
     "chuyển động biến đổi"
    ],
    [
     "speedometer",
     "/spiːˈdɒmɪtə(r)/",
     "tốc kế"
    ],
    [
     "brake",
     "/breɪk/",
     "phanh, hãm phanh"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “I. Chuyển động biến đổi” (định nghĩa; hai loại nhanh dần, chậm dần; câu hỏi “Thiết bị nào dùng để đo trực tiếp vận tốc tức thời ở các phương tiện giao thông? – Tốc kế”). Yêu cầu học sinh tự tìm ví dụ thực tế (Phụ lục I)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vận tốc của xe thay đổi thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how does the car's velocity change?"
   },
   "tieu": {
    "vi": "Phiếu số 1: Vận tốc thay đổi nhanh hay chậm?",
    "en": "Worksheet 1: How fast does the velocity change?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Bảng ghi vận tốc tức thời của một xe đang tăng tốc (đọc trên tốc kế):",
         "en": "The table shows the instantaneous velocity of a car that is speeding up (read on the speedometer):"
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
           "vi": "0",
           "en": "0"
          },
          {
           "vi": "2",
           "en": "2"
          },
          {
           "vi": "4",
           "en": "4"
          },
          {
           "vi": "6",
           "en": "6"
          },
          {
           "vi": "8",
           "en": "8"
          }
         ],
         "hang": [
          [
           {
            "vi": "v (km/h)",
            "en": "v (km/h)"
           },
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "9",
            "en": "9"
           },
           {
            "vi": "19",
            "en": "19"
           },
           {
            "vi": "30",
            "en": "30"
           },
           {
            "vi": "45",
            "en": "45"
           }
          ],
          [
           {
            "vi": "v (m/s)",
            "en": "v (m/s)"
           },
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "2,50",
            "en": "2.50"
           },
           {
            "vi": "5,28",
            "en": "5.28"
           },
           {
            "vi": "8,33",
            "en": "8.33"
           },
           {
            "vi": "12,5",
            "en": "12.5"
           }
          ]
         ]
        }
       },
       {
        "ds": [
         {
          "vi": "**Câu 1.** Độ biến thiên vận tốc sau 8 s? → Δv = 12,5 − 0 = **12,5 m/s** (trung bình mỗi giây tăng 12,5 : 8 ≈ 1,56 m/s).",
          "en": "**Q1.** The change in velocity after 8 s? → Δv = 12.5 − 0 = **12.5 m/s** (on average 12.5 ÷ 8 ≈ 1.56 m/s more each second)."
         },
         {
          "vi": "**Câu 2.** Độ biến thiên vận tốc sau mỗi giây: 4 s đầu: 5,28 : 4 ≈ **1,32 m/s**; 4 s cuối: (12,50 − 5,28) : 4 ≈ **1,81 m/s**.",
          "en": "**Q2.** The change in velocity each second: first 4 s: 5.28 ÷ 4 ≈ **1.32 m/s**; last 4 s: (12.50 − 5.28) ÷ 4 ≈ **1.81 m/s**."
         },
         {
          "vi": "**Câu 3.** Vận tốc của xe tăng dần, và trong 4 s sau tăng **nhanh hơn** 4 s đầu. → Cần một đại lượng đo “vận tốc thay đổi nhanh hay chậm”: **gia tốc**.",
          "en": "**Q3.** The velocity increases, and it increases **faster** in the last 4 s than in the first 4 s. → We need a quantity for “how fast the velocity changes”: **acceleration**."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai08/do-thi-phieu-1.svg",
        "w": 800,
        "h": 430,
        "alt": "Đồ thị v theo t từ bảng Phiếu số 1: 0; 2,50; 5,28; 8,33; 12,5 m/s tại 0, 2, 4, 6, 8 s; 4 s đầu Δv ≈ 5,28 m/s, 4 s cuối Δv ≈ 7,22 m/s",
        "chu": {
         "vi": "Vận tốc tăng nhanh hơn trong 4 s cuối (đồ thị dốc hơn).",
         "en": "The velocity increases faster in the last 4 s (the graph is steeper)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the table. The car is speeding up.",
     "Nhìn bảng. Xe đang nhanh dần."
    ],
    [
     "First, change kilometres per hour to metres per second: divide by three point six.",
     "Trước hết, đổi km/h ra m/s: chia cho 3,6."
    ],
    [
     "In the last four seconds, the velocity changes faster. We need a new quantity to describe this.",
     "Trong 4 giây cuối, vận tốc thay đổi nhanh hơn. Ta cần một đại lượng mới để mô tả điều này."
    ],
    [
     "Look at the graph: the steeper part shows a faster change in velocity.",
     "Nhìn đồ thị: đoạn dốc hơn cho thấy vận tốc thay đổi nhanh hơn."
    ]
   ],
   "hoiGV": [
    [
     "What is nineteen kilometres per hour in metres per second?",
     "19 km/h bằng bao nhiêu m/s?",
     "19 ÷ 3.6 ≈ 5.28 m/s."
    ],
    [
     "In which part does the velocity change faster?",
     "Ở giai đoạn nào vận tốc thay đổi nhanh hơn?",
     "In the last 4 s (trong 4 s cuối)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. You have five minutes.",
     "Làm việc nhóm bốn người. Các em có năm phút."
    ],
    [
     "Group 1, show your answers, please.",
     "Nhóm 1 trình bày đáp án."
    ]
   ],
   "tu": [
    [
     "change in velocity",
     "/tʃeɪndʒ ɪn vəˈlɒsəti/",
     "độ biến thiên vận tốc"
    ],
    [
     "table",
     "/ˈteɪbl/",
     "bảng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu số 1” (bảng t = 0, 2, 4, 6, 8 s; 0 – 9 – 19 – 30 – 45 km/h; 3 câu hỏi). Đã tính lại: 9 : 3,6 = 2,50; 19 : 3,6 ≈ 5,28; 30 : 3,6 ≈ 8,33; 45 : 3,6 = 12,5 m/s; 5,278 : 4 ≈ 1,32; (12,5 − 5,278) : 4 ≈ 1,81 (PowerPoint ghi 1,805). PowerPoint viết “a = 12,5/8 = 1,5625” cho Câu 1 – ở đây tách rõ Δv = 12,5 m/s và giá trị trung bình mỗi giây để dẫn sang khái niệm gia tốc."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khái niệm gia tốc",
    "en": "Period 1 · Activity 2.1. Acceleration"
   },
   "tieu": {
    "vi": "1. Khái niệm gia tốc",
    "en": "1. What is acceleration?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Gia tốc** là đại lượng cho biết vận tốc thay đổi nhanh hay chậm. Gia tốc được tính bằng độ biến thiên vận tốc chia cho khoảng thời gian xảy ra sự biến thiên đó.",
      "en": "**Acceleration** tells us how fast the velocity changes. It is the change in velocity divided by the time taken for the change."
     }
    },
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**a⃗ = Δv⃗ / Δt = (v⃗ − v⃗₀) / (t − t₀)**",
          "en": "**a⃗ = Δv⃗ / Δt = (v⃗ − v⃗₀) / (t − t₀)**"
         },
         {
          "vi": "Chuyển động thẳng (trục Ox): **a = (v − v₀) / (t − t₀)** (a, v có dấu).",
          "en": "Straight-line motion (axis Ox): **a = (v − v₀) / (t − t₀)** (a and v have signs)."
         }
        ]
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "v₀: vận tốc ở thời điểm đầu t₀; v: vận tốc ở thời điểm t.",
          "en": "v₀: velocity at the start time t₀; v: velocity at time t."
         },
         {
          "vi": "Đơn vị SI: **m/s²** (mét trên giây bình phương), còn viết m·s⁻².",
          "en": "SI unit: **m/s²** (metres per second squared), also written m·s⁻²."
         },
         {
          "vi": "a = 2 m/s²: mỗi giây vận tốc thay đổi 2 m/s.",
          "en": "a = 2 m/s²: the velocity changes by 2 m/s every second."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một ô tô tăng tốc từ 10 m/s lên 20 m/s trong 5 s. Gia tốc của ô tô là",
       "en": "A car speeds up from 10 m/s to 20 m/s in 5 s. Its acceleration is"
      },
      "chon": [
       {
        "vi": "2 m/s²",
        "en": "2 m/s²"
       },
       {
        "vi": "4 m/s²",
        "en": "4 m/s²"
       },
       {
        "vi": "6 m/s²",
        "en": "6 m/s²"
       },
       {
        "vi": "50 m/s²",
        "en": "50 m/s²"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a = (20 − 10) / 5 = 2 m/s².",
       "en": "a = (20 − 10) ÷ 5 = 2 m/s²."
      }
     }
    }
   ],
   "giang": [
    [
     "Acceleration is the change in velocity divided by the time.",
     "Gia tốc bằng độ biến thiên vận tốc chia cho thời gian."
    ],
    [
     "The unit is metres per second squared.",
     "Đơn vị là mét trên giây bình phương."
    ],
    [
     "Two metres per second squared means the velocity changes by two metres per second every second.",
     "Hai mét trên giây bình phương nghĩa là mỗi giây vận tốc thay đổi hai mét trên giây."
    ]
   ],
   "hoiGV": [
    [
     "Why is the unit metres per second squared?",
     "Vì sao đơn vị là m/s²?",
     "(m/s) ÷ s = m/s² (đơn vị vận tốc chia đơn vị thời gian)."
    ],
    [
     "How do you read “m/s²” in English?",
     "Đọc “m/s²” bằng tiếng Anh thế nào?",
     "Metres per second squared."
    ]
   ],
   "lenh": [
    [
     "Copy the formula into your notebook.",
     "Chép công thức vào vở."
    ],
    [
     "Repeat after me: metres per second squared.",
     "Nhắc lại theo thầy/cô: metres per second squared."
    ]
   ],
   "tu": [
    [
     "acceleration",
     "/əkˌseləˈreɪʃn/",
     "gia tốc"
    ],
    [
     "metres per second squared",
     "/ˈmiːtəz pə ˈsekənd skweəd/",
     "mét trên giây bình phương"
    ],
    [
     "initial velocity",
     "/ɪˈnɪʃl vəˈlɒsəti/",
     "vận tốc ban đầu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “II. Gia tốc chuyển động biến đổi – 1. Khái niệm gia tốc” (gia tốc cho biết sự thay đổi nhanh hay chậm của vận tốc; đơn vị m/s² (m.s⁻²)). Công thức trong PowerPoint bị mất khi đọc, đã viết lại theo SGK. Nhấn mạnh: luôn đổi km/h ra m/s trước khi tính."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động nhanh dần và chậm dần",
    "en": "Period 1 · Activity 2.2. Speeding up and slowing down"
   },
   "tieu": {
    "vi": "2. Vectơ gia tốc. Nhanh dần và chậm dần",
    "en": "2. The acceleration vector. Speeding up and slowing down"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b08-nhanh-cham-dan.svg",
        "w": 520,
        "h": 390,
        "alt": "Nhanh dần: a cùng chiều v; chậm dần: a ngược chiều v",
        "chu": {
         "vi": "Nhanh dần: a⃗ cùng chiều v⃗. Chậm dần: a⃗ ngược chiều v⃗.",
         "en": "Speeding up: a⃗ in the same direction as v⃗. Slowing down: a⃗ opposite to v⃗."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Gia tốc là **đại lượng vectơ**, cùng hướng với Δv⃗.",
          "en": "Acceleration is a **vector quantity**; it has the same direction as Δv⃗."
         },
         {
          "vi": "a⃗ cùng chiều v⃗ → **nhanh dần**: **a·v > 0**.",
          "en": "a⃗ in the same direction as v⃗ → **speeding up**: **a·v > 0**."
         },
         {
          "vi": "a⃗ ngược chiều v⃗ → **chậm dần**: **a·v < 0**.",
          "en": "a⃗ opposite to v⃗ → **slowing down**: **a·v < 0**."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Trên trục Ox, một vật có v = −5 m/s và a = −2 m/s². Vật chuyển động",
          "en": "On the axis Ox, an object has v = −5 m/s and a = −2 m/s². The object is"
         },
         "chon": [
          {
           "vi": "nhanh dần",
           "en": "speeding up"
          },
          {
           "vi": "chậm dần",
           "en": "slowing down"
          },
          {
           "vi": "đều",
           "en": "moving at constant velocity"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "a·v = (−2)·(−5) = 10 > 0 → nhanh dần (vật chạy theo chiều âm ngày càng nhanh). Không chỉ nhìn dấu của a!",
          "en": "a·v = (−2)·(−5) = 10 > 0 → speeding up (it moves in the negative direction faster and faster). Do not look only at the sign of a!"
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Acceleration is a vector. It has a magnitude and a direction.",
     "Gia tốc là vectơ. Nó có độ lớn và hướng."
    ],
    [
     "If acceleration and velocity point the same way, the object speeds up.",
     "Nếu gia tốc và vận tốc cùng chiều, vật nhanh dần."
    ],
    [
     "If they point opposite ways, the object slows down.",
     "Nếu chúng ngược chiều, vật chậm dần."
    ]
   ],
   "hoiGV": [
    [
     "Does a negative acceleration always mean slowing down?",
     "Gia tốc âm có luôn là chậm dần không?",
     "No – look at a·v. If v is also negative, it speeds up (không, xét dấu a·v)."
    ],
    [
     "A car brakes. Which way does the acceleration point?",
     "Ô tô hãm phanh. Gia tốc hướng về phía nào?",
     "Opposite to the motion (ngược chiều chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Show me with your hands: velocity this way, acceleration that way.",
     "Dùng tay chỉ: vận tốc chiều này, gia tốc chiều kia."
    ]
   ],
   "tu": [
    [
     "vector quantity",
     "/ˈvektə ˈkwɒntəti/",
     "đại lượng vectơ"
    ],
    [
     "same direction",
     "/seɪm dəˈrekʃn/",
     "cùng chiều"
    ],
    [
     "opposite direction",
     "/ˈɒpəzɪt dəˈrekʃn/",
     "ngược chiều"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy (a⃗ cùng chiều v⃗: chuyển động nhanh dần, a.v > 0; a⃗ ngược chiều v⃗: chậm dần, a.v < 0) và yêu cầu Phụ lục I “phân biệt nhanh dần, chậm dần dựa vào tích số giữa gia tốc và vận tốc”. Hình dùng lại từ trang bài học. Trò chơi tay: giáo viên nói “speeding up/slowing down”, học sinh dùng hai tay chỉ chiều v và a."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động nhanh dần và chậm dần",
    "en": "Period 1 · Activity 2.2. Speeding up and slowing down"
   },
   "tieu": {
    "vi": "Mở rộng: Tốc độ không đổi nhưng vẫn có gia tốc?",
    "en": "Extension: Same speed, but still accelerating?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b08-bong-dap-tuong.svg",
        "w": 520,
        "h": 425,
        "alt": "Bóng 8 m/s đập vào tường, bật lại 6 m/s, gia tốc −350 m/s²",
        "chu": {
         "vi": "Vận tốc đổi chiều: chú ý dấu.",
         "en": "The velocity changes direction: be careful with signs."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Bóng bay vuông góc tới tường với tốc độ 8 m/s, bật ngược lại với 6 m/s; thời gian va chạm 0,04 s. Tính gia tốc trung bình.",
         "en": "A ball hits a wall at right angles at 8 m/s and bounces back at 6 m/s. The contact time is 0.04 s. Find the average acceleration."
        }
       },
       {
        "ds": [
         {
          "vi": "Chiều dương: chiều bóng bay tới. v₀ = 8 m/s; v = −6 m/s.",
          "en": "Positive direction: towards the wall. v₀ = 8 m/s; v = −6 m/s."
         },
         {
          "vi": "Δv = −6 − 8 = −14 m/s → a = −14 / 0,04 = **−350 m/s²** (hướng ra xa tường).",
          "en": "Δv = −6 − 8 = −14 m/s → a = −14 ÷ 0.04 = **−350 m/s²** (away from the wall)."
         },
         {
          "vi": "Sai lầm: lấy 6 − 8 = −2 m/s → a = −50 m/s² (quên vận tốc đổi chiều).",
          "en": "Common mistake: 6 − 8 = −2 m/s → a = −50 m/s² (forgetting that the velocity changes direction)."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Velocity has a direction. When the direction changes, the velocity changes.",
     "Vận tốc có hướng. Khi hướng thay đổi, vận tốc thay đổi."
    ],
    [
     "So the ball has an acceleration, even if its speed stays the same.",
     "Vì vậy bóng có gia tốc, kể cả khi tốc độ không đổi."
    ]
   ],
   "hoiGV": [
    [
     "If the ball bounces back at 8 m/s, does it have an acceleration?",
     "Nếu bóng bật lại với tốc độ 8 m/s thì có gia tốc không?",
     "Yes: Δv = −16 m/s, a = −400 m/s² (có)."
    ]
   ],
   "tu": [
    [
     "bounce back",
     "/baʊns bæk/",
     "bật ngược trở lại"
    ],
    [
     "contact time",
     "/ˈkɒntækt taɪm/",
     "thời gian va chạm"
    ]
   ],
   "meo": "Phần thêm (lấy từ trang bài học vl10-b08, không có trong PowerPoint) – minh hoạ gia tốc là vectơ. Có thể bỏ qua hoặc giao cho học sinh khá. Đã tính lại: −14 : 0,04 = −350; câu hỏi giáo viên: (−8 − 8) : 0,04 = −400 m/s²."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động nhanh dần và chậm dần",
    "en": "Period 1 · Activity 2.2. Speeding up and slowing down"
   },
   "tieu": {
    "vi": "Phiếu số 3: Xe máy tăng tốc rồi chậm dần",
    "en": "Worksheet 3: A motorbike speeds up, then slows down"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một xe máy đang chuyển động thẳng với vận tốc 10 m/s thì tăng tốc. Sau 5 s kể từ khi tăng tốc, xe đạt vận tốc 12 m/s. a) Tính gia tốc của xe. b) Sau khi đạt 12 m/s, xe chuyển động chậm dần với gia tốc có độ lớn bằng gia tốc trên. Sau bao lâu xe dừng lại?",
      "en": "A motorbike moves in a straight line at 10 m/s and then speeds up. 5 s later, its velocity is 12 m/s. a) Find its acceleration. b) After reaching 12 m/s, it slows down with an acceleration of the same magnitude. How long does it take to stop?"
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Tóm tắt:** v₀ = 10 m/s; v = 12 m/s; Δt = 5 s. b) v₀' = 12 m/s; v' = 0; a' = −0,4 m/s².",
         "en": "**Given:** v₀ = 10 m/s; v = 12 m/s; Δt = 5 s. b) v₀' = 12 m/s; v' = 0; a' = −0.4 m/s²."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "a) a = (v − v₀) / Δt = (12 − 10) / 5 = **0,4 m/s²**.",
          "en": "a) a = (v − v₀) ÷ Δt = (12 − 10) ÷ 5 = **0.4 m/s²**."
         },
         {
          "vi": "b) Chậm dần nên a' ngược chiều v: a' = −0,4 m/s². Δt' = (v' − v₀') / a' = (0 − 12) / (−0,4) = **30 s**.",
          "en": "b) Slowing down, so a' is opposite to v: a' = −0.4 m/s². Δt' = (v' − v₀') ÷ a' = (0 − 12) ÷ (−0.4) = **30 s**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First, write down what you know and what you need to find.",
     "Trước hết, tóm tắt đề: biết gì, cần tìm gì."
    ],
    [
     "In part b, the motorbike slows down, so the acceleration is negative.",
     "Ở câu b, xe chậm dần nên gia tốc mang dấu âm."
    ],
    [
     "The motorbike stops after thirty seconds.",
     "Xe dừng lại sau ba mươi giây."
    ]
   ],
   "hoiGV": [
    [
     "What is the final velocity when the motorbike stops?",
     "Khi xe dừng lại, vận tốc cuối bằng bao nhiêu?",
     "Zero (bằng 0)."
    ],
    [
     "Why is a' negative in part b?",
     "Vì sao ở câu b, a' âm?",
     "It is opposite to the velocity – slowing down (ngược chiều v)."
    ]
   ],
   "lenh": [
    [
     "Write the given data first.",
     "Viết tóm tắt trước."
    ],
    [
     "Check your units.",
     "Kiểm tra đơn vị."
    ]
   ],
   "tu": [
    [
     "final velocity",
     "/ˈfaɪnl vəˈlɒsəti/",
     "vận tốc lúc sau"
    ],
    [
     "stop",
     "/stɒp/",
     "dừng lại"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu số 3” (đáp số: a = 0,4 m/s²; xe dừng lại sau 30 s). Đã tính lại. Gọi 2 học sinh lên bảng giải câu a, b; nhấn mạnh cách chọn chiều dương và dấu của a."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động nhanh dần và chậm dần",
    "en": "Period 1 · Activity 2.2. Speeding up and slowing down"
   },
   "tieu": {
    "vi": "Quan sát gia tốc: mô phỏng nhanh dần – chậm dần và thí nghiệm xe lăn với cổng quang",
    "en": "Seeing acceleration: a speeding-up / slowing-down simulation and a trolley with light gates"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đồ thị chuyển động có gia tốc (oPhysics)",
          "en": "Motion graphs with acceleration (oPhysics)"
         },
         "url": "https://ophysics.com/k4.html",
         "nguon": "oPhysics – Tom Walsh, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, mô phỏng “Uniform Acceleration in One Dimension: Motion Graphs” (thanh trượt vị trí đầu, vận tốc đầu, gia tốc; đồ thị x – t, v – t, a – t)",
         "ds": [
          {
           "vi": "Đặt vận tốc đầu 10 m/s, gia tốc −2 m/s². Dự đoán: sau bao lâu v = 0? ((0 − 10) / (−2) = 5 s).",
           "en": "Set the initial velocity to 10 m/s and the acceleration to −2 m/s². Predict: when is v = 0? ((0 − 10) ÷ (−2) = 5 s)."
          },
          {
           "vi": "Chạy, quan sát đồ thị v – t: 0 – 5 s chậm dần (a·v < 0); sau 5 s v < 0, nhanh dần theo chiều âm (a·v > 0).",
           "en": "Run it and watch the v–t graph: 0 – 5 s slowing down (a·v < 0); after 5 s v < 0, speeding up in the negative direction (a·v > 0)."
          },
          {
           "vi": "Đổi: vận tốc đầu −5 m/s, gia tốc −2 m/s² → nhanh dần dù a < 0.",
           "en": "Change to an initial velocity of −5 m/s and an acceleration of −2 m/s² → speeding up although a < 0."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo gia tốc xe lăn xuống máng nghiêng bằng cổng quang (Mr Simon Science)",
          "en": "Acceleration of a trolley down a ramp with light gates (Mr Simon Science)"
         },
         "yt": "NiaoU2UX8mg",
         "nguon": "YouTube – kênh Mr Simon Science, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Acceleration of a trolley down a ramp with light gates - GCSE Physics Demo”, tác giả Mr Simon Science",
         "ds": [
          {
           "vi": "Quan sát: cổng quang đo vận tốc xe ở hai vị trí và thời gian đi giữa hai cổng.",
           "en": "Watch: the light gates measure the trolley's velocity at two points and the time between the gates."
          },
          {
           "vi": "Ghi số liệu từ video, tính a = (v − v₀) / Δt; so sánh với kết quả máy đo.",
           "en": "Write down the data from the video, find a = (v − v₀) ÷ Δt and compare with the meter's result."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh (chương trình GCSE của Anh): bật phụ đề nếu cần.",
          "en": "The video is in English (UK GCSE course): turn on subtitles if needed."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo gia tốc xe lăn xuống máng nghiêng bằng cổng quang (Mr Simon Science)",
          "en": "Góc Lý Tin Real experiments: Acceleration of a trolley down a ramp with light gates (Mr Simon Science)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/NiaoU2UX8mg",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video NiaoU2UX8mg có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's see acceleration in a simulation and in a real experiment.",
     "Cùng quan sát gia tốc trong một mô phỏng và một thí nghiệm thật."
    ],
    [
     "The velocity starts at ten metres per second and the acceleration is minus two. Predict when the object stops.",
     "Vận tốc ban đầu 10 m/s, gia tốc −2 m/s². Hãy dự đoán khi nào vật dừng lại."
    ],
    [
     "In the video, two light gates measure the velocity of a trolley. Then we can calculate its acceleration.",
     "Trong video, hai cổng quang đo vận tốc của xe lăn. Từ đó ta tính được gia tốc."
    ]
   ],
   "hoiGV": [
    [
     "With v₀ = 10 m/s and a = −2 m/s², when does the object stop?",
     "Với v₀ = 10 m/s, a = −2 m/s², khi nào vật dừng?",
     "t = (0 − 10) / (−2) = 5 s."
    ],
    [
     "After 5 s, is it speeding up or slowing down? Why?",
     "Sau 5 s, vật nhanh dần hay chậm dần? Vì sao?",
     "Speeding up: v < 0 and a < 0, so a·v > 0 (nhanh dần vì a·v > 0)."
    ],
    [
     "Does the trolley speed up or slow down on the ramp?",
     "Xe lăn nhanh dần hay chậm dần trên máng nghiêng?",
     "It speeds up: the second gate shows a bigger velocity (nhanh dần)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Write down the two velocities and the time from the video.",
     "Ghi hai vận tốc và thời gian từ video."
    ]
   ],
   "tu": [
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang (điện)"
    ],
    [
     "ramp",
     "/ræmp/",
     "máng nghiêng"
    ],
    [
     "trolley",
     "/ˈtrɒli/",
     "xe lăn (thí nghiệm)"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ]
   ],
   "meo": "Slide thêm (đầu tiết 2) để học sinh thấy gia tốc “thật” và kiểm chứng tiêu chí a·v (Phụ lục I: phân biệt nhanh dần, chậm dần dựa vào tích a·v; thực hiện thí nghiệm hoặc dùng số liệu để tính gia tốc). Video xe lăn và cổng quang dẫn sang hoạt động số liệu cảm biến (slide 13). Đã tính: (0 − 10) : (−2) = 5 s. Cần mạng: mô phỏng mở tab mới, video bấm “▶ Mở ngay trên slide”. Không có mạng: thả viên bi lăn trên máng nghiêng, bấm giờ qua hai mốc. Số trên video do thiết bị đo hiển thị – học sinh tự đọc và tính, giáo viên xem trước video để có đáp số.",
   "them": true
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động nhanh dần và chậm dần",
    "en": "Period 1 · Activity 2.2. Speeding up and slowing down"
   },
   "tieu": {
    "vi": "Hoạt động: Tính gia tốc từ số liệu cảm biến – dữ liệu có đáng tin?",
    "en": "Activity: Acceleration from sensor data – can we trust the data?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Số liệu vận tốc của một xe lăn thả trên máng nghiêng, đo bằng cảm biến (số liệu minh hoạ). Nhóm mở **một bảng tính trực tuyến chung**, mỗi bạn nhập/kiểm tra một cột. **[2.4.NC1a]**",
          "en": "Velocity data of a trolley rolling down a ramp, measured by a sensor (illustrative data). Your group opens **one shared online spreadsheet**; each student types or checks one column. **[2.4.NC1a]**"
         },
         {
          "vi": "Tính gia tốc giữa hai lần đo liên tiếp: ô C3 `=(B3-B2)/(A3-A2)`, kéo xuống.",
          "en": "Find the acceleration between two readings: cell C3 `=(B3-B2)/(A3-A2)`, then fill down."
         },
         {
          "vi": "Có một số liệu “lạ” làm a nhảy lên 1,84 rồi xuống −0,62 m/s² → kiểm tra lại, loại bỏ (ghi rõ lí do trong báo cáo). **[1.2.NC1b]**",
          "en": "One strange reading makes a jump to 1.84, then −0.62 m/s² → check it, remove it and write the reason in your report. **[1.2.NC1b]**"
         },
         {
          "vi": "Sau khi loại: a ≈ 1,49 / 2,5 ≈ **0,60 m/s²**; đường xu hướng `=SLOPE(...)` ≈ 0,60 m/s² (nếu giữ số liệu lạ: 0,63 m/s²).",
          "en": "After removing it: a ≈ 1.49 ÷ 2.5 ≈ **0.60 m/s²**; trendline `=SLOPE(...)` ≈ 0.60 m/s² (with the strange reading: 0.63 m/s²)."
         },
         {
          "vi": "Mỗi bạn ghi 1 kĩ năng số mình còn yếu (ví dụ: viết công thức, vẽ đồ thị, chia sẻ tệp) và cách cải thiện. **[5.4.NC1a]**",
          "en": "Each student writes one digital skill to improve (for example: writing formulas, drawing charts, sharing files) and how to improve it. **[5.4.NC1a]**"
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
           "vi": "v (m/s)",
           "en": "v (m/s)"
          },
          {
           "vi": "a (m/s²)",
           "en": "a (m/s²)"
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
           },
           {
            "vi": "–",
            "en": "–"
           }
          ],
          [
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "0,31",
            "en": "0.31"
           },
           {
            "vi": "0,62",
            "en": "0.62"
           }
          ],
          [
           {
            "vi": "1,0",
            "en": "1.0"
           },
           {
            "vi": "0,60",
            "en": "0.60"
           },
           {
            "vi": "0,58",
            "en": "0.58"
           }
          ],
          [
           {
            "vi": "1,5",
            "en": "1.5"
           },
           {
            "vi": "**1,52 ?**",
            "en": "**1.52 ?**"
           },
           {
            "vi": "1,84",
            "en": "1.84"
           }
          ],
          [
           {
            "vi": "2,0",
            "en": "2.0"
           },
           {
            "vi": "1,21",
            "en": "1.21"
           },
           {
            "vi": "−0,62",
            "en": "−0.62"
           }
          ],
          [
           {
            "vi": "2,5",
            "en": "2.5"
           },
           {
            "vi": "1,49",
            "en": "1.49"
           },
           {
            "vi": "0,56",
            "en": "0.56"
           }
          ]
         ]
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Vì sao số liệu v = 1,52 m/s tại t = 1,5 s đáng nghi?",
          "en": "Why is the reading v = 1.52 m/s at t = 1.5 s suspicious?"
         },
         "chon": [
          {
           "vi": "Nó lớn hơn cả vận tốc lúc 2,0 s, trong khi xe đang nhanh dần",
           "en": "It is bigger than the velocity at 2.0 s, but the trolley is speeding up"
          },
          {
           "vi": "Vì nó có hai chữ số thập phân",
           "en": "Because it has two decimal places"
          },
          {
           "vi": "Số liệu cảm biến luôn đúng",
           "en": "Sensor data are always correct"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Xe nhanh dần thì v phải tăng dần; giá trị hợp lí khoảng 0,9 m/s.",
          "en": "When speeding up, v must keep increasing; a sensible value is about 0.9 m/s."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Here is some data from a sensor. Let's calculate the acceleration in a spreadsheet.",
     "Đây là số liệu từ cảm biến. Cùng tính gia tốc bằng bảng tính."
    ],
    [
     "Look at the acceleration column. One value is very strange.",
     "Nhìn cột gia tốc. Có một giá trị rất lạ."
    ],
    [
     "Never change data to get a nice result. Remove a bad reading only with a clear reason.",
     "Không bao giờ sửa số liệu để có kết quả đẹp. Chỉ loại số liệu sai khi có lí do rõ ràng."
    ]
   ],
   "hoiGV": [
    [
     "What could cause a wrong sensor reading?",
     "Điều gì có thể làm cảm biến đo sai?",
     "The trolley was hit, the sensor moved, a bad signal (xe bị va, cảm biến lệch, nhiễu tín hiệu)."
    ],
    [
     "Which tool will your group use to write the report together?",
     "Nhóm em dùng công cụ nào để cùng viết báo cáo?",
     "Google Docs / Google Sheets – share with edit rights (chia sẻ quyền chỉnh sửa)."
    ]
   ],
   "lenh": [
    [
     "Share the file with your group.",
     "Chia sẻ tệp cho cả nhóm."
    ],
    [
     "Write the reason why you removed a reading.",
     "Ghi lí do loại bỏ số liệu."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "số liệu, dữ liệu"
    ],
    [
     "outlier",
     "/ˈaʊtlaɪə(r)/",
     "số liệu bất thường"
    ],
    [
     "shared spreadsheet",
     "/ʃeəd ˈspredʃiːt/",
     "bảng tính dùng chung"
    ],
    [
     "trolley",
     "/ˈtrɒli/",
     "xe lăn (thí nghiệm)"
    ]
   ],
   "meo": "Hoạt động theo năng lực Phụ lục I (“thực hiện thí nghiệm hoặc sử dụng số liệu cho trước để khảo sát sự thay đổi vận tốc, tính gia tốc”) và năng lực số 1.2.NC1b, 2.4.NC1a, 5.4.NC1a. SỐ LIỆU MINH HOẠ do giáo viên soạn (có cài 1 số liệu sai). Đã tính lại: các a liên tiếp 0,62; 0,58; 1,84; −0,62; 0,56; hồi quy tuyến tính: có số liệu lạ 0,633, bỏ số liệu lạ 0,597 m/s². Không có mạng: chép bảng lên bảng phụ, tính bằng máy tính cầm tay. Nếu trường có bộ cảm biến/xe lăn hoặc điện thoại có ứng dụng đo gia tốc, cho nhóm đo thật. Sản phẩm: tệp bảng tính + báo cáo ngắn (Google Docs) nộp sau tiết."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động nhanh dần và chậm dần",
    "en": "Period 1 · Activity 2.2. Speeding up and slowing down"
   },
   "tieu": {
    "vi": "AI điều chỉnh gia tốc của xe thông minh",
    "en": "AI controls the acceleration of smart vehicles"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Ga tự động thích ứng** (ACC): radar, camera đo khoảng cách và vận tốc xe phía trước → AI quyết định tăng tốc (a > 0) hay giảm tốc (a < 0).",
          "en": "**Adaptive cruise control** (ACC): radar and cameras measure the distance and velocity of the car in front → the AI decides to speed up (a > 0) or slow down (a < 0)."
         },
         {
          "vi": "**Phanh khẩn cấp tự động** (AEB): ví dụ minh hoạ – xe 72 km/h = 20 m/s, AI phanh với a = −8 m/s² → dừng sau t = 20 / 8 = **2,5 s**.",
          "en": "**Automatic emergency braking** (AEB): an illustrative example – a car at 72 km/h = 20 m/s; the AI brakes with a = −8 m/s² → it stops after t = 20 ÷ 8 = **2.5 s**."
         },
         {
          "vi": "**Huấn luyện AI nhận diện nhanh dần/chậm dần** **[NLc]**: thu dữ liệu (v, a) → gắn nhãn “nhanh dần/chậm dần” → huấn luyện → kiểm thử trên dữ liệu mới → sử dụng. Quy luật AI cần học: a·v > 0 là nhanh dần.",
          "en": "**Training an AI to spot speeding up or slowing down** **[NLc]**: collect data (v, a) → label it “speeding up / slowing down” → train → test on new data → use it. The rule the AI must learn: a·v > 0 means speeding up."
         },
         {
          "vi": "**Đạo đức [NLb]:** AI phanh nhầm gây tai nạn – ai chịu trách nhiệm? Người lái vẫn phải giám sát; nhà sản xuất phải giải thích được quyết định của hệ thống.",
          "en": "**Ethics [NLb]:** if the AI brakes wrongly and causes a crash, who is responsible? The driver must still watch the road; the maker must be able to explain the system's decisions."
         }
        ]
       }
      ],
      [
       {
        "ma": "# Tinh gia toc va nhan dien trang thai\nv0, v, dt = 20, 12, 2      # m/s, m/s, s\na = (v - v0) / dt\nif a * v > 0:\n    trang_thai = 'nhanh dan'\nelif a * v < 0:\n    trang_thai = 'cham dan'\nelse:\n    trang_thai = 'deu'\nprint(a, trang_thai)"
       },
       {
        "kq": "-4.0 cham dan"
       },
       {
        "hoi": {
         "cau": {
          "vi": "Theo em, ai chịu trách nhiệm chính khi xe có hệ thống phanh tự động gây tai nạn?",
          "en": "Who is mainly responsible when a car with automatic braking causes a crash?"
         },
         "chon": [
          {
           "vi": "Phải xem xét cả người lái và nhà sản xuất; không thể đổ hết cho “AI”",
           "en": "Both the driver and the maker must be considered; we cannot just blame “the AI”"
          },
          {
           "vi": "Không ai, vì AI tự quyết định",
           "en": "Nobody, because the AI decided"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "AI là công cụ do con người làm ra và sử dụng; con người phải chịu trách nhiệm giải trình.",
          "en": "AI is a tool made and used by people; people must be accountable."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Smart cars use sensors and AI to control their acceleration.",
     "Ô tô thông minh dùng cảm biến và AI để điều khiển gia tốc."
    ],
    [
     "To train an AI, we give it many examples with labels: speeding up or slowing down.",
     "Để huấn luyện AI, ta đưa cho nó nhiều ví dụ có nhãn: nhanh dần hay chậm dần."
    ],
    [
     "AI can make mistakes. People must still be responsible.",
     "AI có thể sai. Con người vẫn phải chịu trách nhiệm."
    ]
   ],
   "hoiGV": [
    [
     "In the program, v₀ = 20 and v = 12. Is the car speeding up or slowing down?",
     "Trong chương trình, v₀ = 20, v = 12. Xe nhanh dần hay chậm dần?",
     "a = −4 m/s², a·v < 0 → slowing down (chậm dần)."
    ],
    [
     "Why must we test the AI on new data, not the training data?",
     "Vì sao phải kiểm thử AI trên dữ liệu mới, không dùng dữ liệu huấn luyện?",
     "To see if it really learnt the rule (để biết AI có thật sự học được quy luật)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs: who is responsible?",
     "Thảo luận cặp đôi: ai chịu trách nhiệm?"
    ]
   ],
   "tu": [
    [
     "adaptive cruise control",
     "/əˈdæptɪv kruːz kənˈtrəʊl/",
     "ga tự động thích ứng"
    ],
    [
     "emergency braking",
     "/iˈmɜːdʒənsi ˈbreɪkɪŋ/",
     "phanh khẩn cấp"
    ],
    [
     "label",
     "/ˈleɪbl/",
     "nhãn, gắn nhãn"
    ],
    [
     "train",
     "/treɪn/",
     "huấn luyện"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI và khung 3439 NLc, NLb của Phụ lục I/III. Số liệu AEB (−8 m/s²) là SỐ LIỆU MINH HOẠ; đã tính lại 72 : 3,6 = 20; 20 : 8 = 2,5 s; chương trình: (12 − 20) : 2 = −4,0, a·v = −48 < 0 → chậm dần. Có máy tính: cho học sinh sửa v0, v, dt để thử các trường hợp (kể cả v âm). Không có máy: học sinh “chạy tay” chương trình trên giấy."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Phiếu số 4 – Câu 1: Gia tốc của ô tô trên 4 đoạn đường",
    "en": "Worksheet 4 – Q1: The car's acceleration on 4 segments"
   },
   "khoi": [
    {
     "hinh": "vl10-bai08/o-to-4-doan.svg",
     "w": 800,
     "h": 330,
     "alt": "Tốc độ ô tô: t = 0 s 0 km/h; 1 s 5 km/h; 4 s 29 km/h; 6 s 49 km/h; 7 s 30 km/h",
     "chu": {
      "vi": "Vẽ lại theo số liệu Hình 8.1 (SGK). a) Tính gia tốc trên 4 đoạn. b) Đoạn 4 có gì đặc biệt?",
      "en": "Redrawn from the data in Figure 8.1 (textbook). a) Find the acceleration on each segment. b) What is special about segment 4?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Đoạn",
        "en": "Segment"
       },
       {
        "vi": "Δv",
        "en": "Δv"
       },
       {
        "vi": "Δt",
        "en": "Δt"
       },
       {
        "vi": "a = Δv / Δt",
        "en": "a = Δv / Δt"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "5 km/h ≈ 1,39 m/s",
         "en": "5 km/h ≈ 1.39 m/s"
        },
        {
         "vi": "1 s",
         "en": "1 s"
        },
        {
         "vi": "≈ 1,39 m/s²",
         "en": "≈ 1.39 m/s²"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "24 km/h ≈ 6,67 m/s",
         "en": "24 km/h ≈ 6.67 m/s"
        },
        {
         "vi": "3 s",
         "en": "3 s"
        },
        {
         "vi": "≈ 2,22 m/s²",
         "en": "≈ 2.22 m/s²"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "20 km/h ≈ 5,56 m/s",
         "en": "20 km/h ≈ 5.56 m/s"
        },
        {
         "vi": "2 s",
         "en": "2 s"
        },
        {
         "vi": "≈ 2,78 m/s²",
         "en": "≈ 2.78 m/s²"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "−19 km/h ≈ −5,28 m/s",
         "en": "−19 km/h ≈ −5.28 m/s"
        },
        {
         "vi": "1 s",
         "en": "1 s"
        },
        {
         "vi": "≈ −5,28 m/s²",
         "en": "≈ −5.28 m/s²"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "b) Đoạn 4: a < 0, trái dấu với v (a·v < 0) → ô tô **chậm dần**; ba đoạn đầu a > 0 → nhanh dần.",
      "en": "b) Segment 4: a < 0, opposite in sign to v (a·v < 0) → the car is **slowing down**; on the first three segments a > 0 → speeding up."
     }
    }
   ],
   "giang": [
    [
     "Change every speed to metres per second first.",
     "Đổi mọi tốc độ ra m/s trước."
    ],
    [
     "Then divide the change in velocity by the time for each segment.",
     "Sau đó lấy độ biến thiên vận tốc chia cho thời gian của từng đoạn."
    ],
    [
     "On segment four, the acceleration is negative. The car slows down.",
     "Ở đoạn 4, gia tốc âm. Ô tô chậm dần."
    ]
   ],
   "hoiGV": [
    [
     "On which segment does the velocity increase fastest?",
     "Trên đoạn nào vận tốc tăng nhanh nhất?",
     "Segment 3 (a ≈ 2.78 m/s²)."
    ],
    [
     "What is 49 minus 30?",
     "49 trừ 30 bằng bao nhiêu?",
     "19 km/h, so Δv = −19 km/h (vận tốc giảm)."
    ]
   ],
   "lenh": [
    [
     "Each group does one segment.",
     "Mỗi nhóm làm một đoạn."
    ],
    [
     "Round to two decimal places.",
     "Làm tròn đến hai chữ số thập phân."
    ]
   ],
   "tu": [
    [
     "segment",
     "/ˈseɡmənt/",
     "đoạn (đường)"
    ],
    [
     "round",
     "/raʊnd/",
     "làm tròn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint của thầy, “Phiếu số 4 – Câu 1” (Hình 8.1 SGK, đổi 5 km/h = 25/18 m/s; 29 km/h = 145/18 m/s; 49 km/h = 245/18 m/s; 30 km/h = 25/3 m/s). Hình bị mất, vẽ lại theo các mốc thời gian suy từ lời giải (0 – 1 – 4 – 6 – 7 s) – thầy/cô đối chiếu Hình 8.1 SGK. Đã tính lại: đoạn 2 = (120/18) : 3 ≈ 2,22 m/s² (PowerPoint ghi 2,28 – sai số tính); đoạn 4 = (25/3 − 245/18) : 1 = −95/18 ≈ −5,28 m/s²."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Phiếu số 4 – Câu 2: Con báo",
    "en": "Worksheet 4 – Q2: The cheetah"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một con báo đang chạy với vận tốc 30 m/s thì chuyển động chậm dần khi tới gần một con suối. Trong 3 giây, vận tốc của nó giảm còn 9 m/s. Tính gia tốc của con báo.",
      "en": "A cheetah is running at 30 m/s. It slows down as it comes near a stream. In 3 seconds, its velocity falls to 9 m/s. Find the cheetah's acceleration."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Tóm tắt:** v₀ = 30 m/s; v = 9 m/s; Δt = 3 s; a = ?",
         "en": "**Given:** v₀ = 30 m/s; v = 9 m/s; Δt = 3 s; a = ?"
        }
       }
      ],
      [
       {
        "p": {
         "vi": "a = (v − v₀) / Δt = (9 − 30) / 3 = **−7 m/s²**. Dấu “−”: a⃗ ngược chiều v⃗, con báo chậm dần; mỗi giây vận tốc giảm 7 m/s.",
         "en": "a = (v − v₀) ÷ Δt = (9 − 30) ÷ 3 = **−7 m/s²**. The minus sign: a⃗ is opposite to v⃗, so the cheetah slows down; its velocity falls by 7 m/s every second."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The cheetah slows down, so the answer should be negative.",
     "Con báo chậm dần nên đáp số phải âm."
    ],
    [
     "Nine minus thirty is minus twenty-one. Divide by three: minus seven.",
     "9 trừ 30 bằng −21. Chia cho 3: −7."
    ]
   ],
   "hoiGV": [
    [
     "What does minus seven metres per second squared mean?",
     "−7 m/s² có nghĩa là gì?",
     "The velocity decreases by 7 m/s every second (mỗi giây vận tốc giảm 7 m/s)."
    ]
   ],
   "tu": [
    [
     "cheetah",
     "/ˈtʃiːtə/",
     "con báo (săn)"
    ],
    [
     "stream",
     "/striːm/",
     "con suối"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu số 4 – Câu 2” (con báo). Đã tính lại: (9 − 30) : 3 = −7 m/s²."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Phiếu số 4 – Câu 3: Ô tô thể thao chạy thử về phía Bắc",
    "en": "Worksheet 4 – Q3: A sports car on a test drive to the north"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai08/do-thi-v-t-o-to.svg",
        "w": 800,
        "h": 400,
        "alt": "Đồ thị v – t: 0 đến 20 m/s trong 4 s, không đổi đến 12 s, giảm về 0 lúc 20 s, đến −20 m/s lúc 28 s",
        "chu": {
         "vi": "Vẽ lại Hình 8.2 (SGK): v – t của ô tô; chiều dương: hướng Bắc.",
         "en": "Figure 8.2 (textbook) redrawn: v–t graph of the car; positive direction: north."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "a) 0 – 4 s: a = (20 − 0) / 4 = **5 m/s²**.",
          "en": "a) 0 – 4 s: a = (20 − 0) ÷ 4 = **5 m/s²**."
         },
         {
          "vi": "b) 4 – 12 s: Δv = 0 → **a = 0** (chuyển động thẳng đều).",
          "en": "b) 4 – 12 s: Δv = 0 → **a = 0** (constant velocity)."
         },
         {
          "vi": "c) 12 – 20 s: a = (0 − 20) / 8 = **−2,5 m/s²** (chậm dần).",
          "en": "c) 12 – 20 s: a = (0 − 20) ÷ 8 = **−2.5 m/s²** (slowing down)."
         },
         {
          "vi": "d) 20 – 28 s: a = (−20 − 0) / 8 = **−2,5 m/s²**; v < 0, a < 0 → a·v > 0: xe **chạy về phía Nam, nhanh dần**.",
          "en": "d) 20 – 28 s: a = (−20 − 0) ÷ 8 = **−2.5 m/s²**; v < 0 and a < 0 → a·v > 0: the car **moves south and speeds up**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "On a v–t graph, the acceleration is the slope of the line.",
     "Trên đồ thị v – t, gia tốc là độ dốc của đường biểu diễn."
    ],
    [
     "A flat line means zero acceleration.",
     "Đường nằm ngang nghĩa là gia tốc bằng 0."
    ],
    [
     "After twenty seconds, the velocity is negative. The car goes south.",
     "Sau giây thứ 20, vận tốc âm. Xe chạy về phía Nam."
    ]
   ],
   "hoiGV": [
    [
     "Parts c and d have the same acceleration. Is the motion the same?",
     "Câu c và d có cùng gia tốc. Chuyển động có giống nhau không?",
     "No – c: north, slowing down; d: south, speeding up (không)."
    ],
    [
     "When does the car stop for a moment?",
     "Lúc nào xe dừng lại trong chốc lát?",
     "At t = 20 s (v = 0)."
    ]
   ],
   "lenh": [
    [
     "Read the graph carefully.",
     "Đọc đồ thị cẩn thận."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "độ dốc"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ],
    [
     "north / south",
     "/nɔːθ/ /saʊθ/",
     "phía Bắc / phía Nam"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu số 4 – Câu 3” (Hình 8.2 SGK; đáp số 5; 0; −2,5; −2,5 m/s²). Hình bị mất, vẽ lại theo các giá trị trong lời giải PowerPoint. Câu d là điểm hay để luyện tiêu chí a·v (gia tốc âm nhưng nhanh dần). Đồ thị v – t sẽ học kĩ ở Bài 9."
  },
  {
   "phut": 5,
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
         "vi": "Đơn vị của gia tốc trong hệ SI là",
         "en": "The SI unit of acceleration is"
        },
        "chon": [
         "m/s",
         "m/s²",
         "km/h",
         "m²/s"
        ],
        "dung": 1,
        "dap": {
         "vi": "m/s² – mét trên giây bình phương.",
         "en": "m/s² – metres per second squared."
        }
       },
       {
        "cau": {
         "vi": "Xe máy tăng tốc từ 18 km/h lên 54 km/h trong 8 s. Gia tốc của xe là",
         "en": "A motorbike speeds up from 18 km/h to 54 km/h in 8 s. Its acceleration is"
        },
        "chon": [
         "4,5 m/s² / 4.5 m/s²",
         "1,25 m/s² / 1.25 m/s²",
         "2,5 m/s² / 2.5 m/s²",
         "0,8 m/s² / 0.8 m/s²"
        ],
        "dung": 1,
        "dap": {
         "vi": "5 m/s → 15 m/s: a = (15 − 5) / 8 = 1,25 m/s².",
         "en": "5 m/s → 15 m/s: a = (15 − 5) ÷ 8 = 1.25 m/s²."
        }
       },
       {
        "cau": {
         "vi": "v = 4 m/s, a = −3 m/s². Vật nhanh dần hay chậm dần?",
         "en": "v = 4 m/s, a = −3 m/s². Is the object speeding up or slowing down?"
        },
        "chon": [
         "nhanh dần / speeding up",
         "chậm dần / slowing down"
        ],
        "dung": 1,
        "dap": {
         "vi": "a·v = −12 < 0 → chậm dần.",
         "en": "a·v = −12 < 0 → slowing down."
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
         "vi": "Đoàn tàu đang chạy 54 km/h thì hãm phanh, sau 30 s dừng hẳn. Tính gia tốc.",
         "en": "A train at 54 km/h brakes and stops after 30 s. Find its acceleration."
        },
        "dap": {
         "vi": "v₀ = 15 m/s: a = (0 − 15) / 30 = −0,5 m/s².",
         "en": "v₀ = 15 m/s: a = (0 − 15) ÷ 30 = −0.5 m/s²."
        }
       },
       {
        "cau": {
         "vi": "Xe đạp đang đi 6 m/s thì hãm phanh, chậm dần với gia tốc có độ lớn 1,5 m/s². Sau bao lâu xe dừng?",
         "en": "A bike at 6 m/s brakes and slows down with an acceleration of magnitude 1.5 m/s². How long does it take to stop?"
        },
        "dap": {
         "vi": "t = (0 − 6) / (−1,5) = 4 s.",
         "en": "t = (0 − 6) ÷ (−1.5) = 4 s."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: a = Δv / Δt",
         "en": "Read aloud in English: a = Δv / Δt"
        },
        "dap": {
         "vi": "“Acceleration equals the change in velocity divided by the change in time.”",
         "en": "“Acceleration equals the change in velocity divided by the change in time.”"
        }
       },
       {
        "cau": {
         "vi": "Gia tốc 3 m/s² cho biết điều gì?",
         "en": "What does an acceleration of 3 m/s² tell us?"
        },
        "dap": {
         "vi": "Mỗi giây vận tốc của vật thay đổi 3 m/s.",
         "en": "The velocity of the object changes by 3 m/s every second."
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
     "Remember: change kilometres per hour to metres per second.",
     "Nhớ đổi km/h ra m/s."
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
    ]
   ],
   "meo": "Câu hộp 2, 5, 6 lấy từ ví dụ và câu tự kiểm tra của trang bài học vl10-b08. Đã tính lại: 18 : 3,6 = 5; 54 : 3,6 = 15; (15 − 5) : 8 = 1,25; (0 − 15) : 30 = −0,5; 6 : 1,5 = 4 s."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: vì sao phải giữ khoảng cách?",
    "en": "Period 1 · Activity 4. Application: why keep a safe distance?"
   },
   "tieu": {
    "vi": "Vận dụng: Chuyển động có gia tốc quanh em",
    "en": "Real life: Accelerated motion around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Ví dụ 1. Xe máy chuẩn bị dừng đèn đỏ:** người lái hãm phanh, lực ma sát ở đĩa phanh làm xe chậm dần – vận tốc giảm trong một khoảng thời gian → có gia tốc (a⃗ ngược chiều v⃗).",
       "en": "**Example 1. A motorbike stops at a red light:** the rider brakes; friction at the brake disc makes it slow down – the velocity decreases over some time → it has an acceleration (a⃗ opposite to v⃗)."
      },
      {
       "vi": "**Ví dụ 2. Ô tô bắt đầu di chuyển:** lực kéo của động cơ làm xe tăng tốc từ 0 đến một giá trị nào đó – vận tốc thay đổi theo thời gian → có gia tốc (a⃗ cùng chiều v⃗).",
       "en": "**Example 2. A car starts to move:** the engine's pulling force makes it speed up from 0 to some value – the velocity changes with time → it has an acceleration (a⃗ in the same direction as v⃗)."
      },
      {
       "vi": "**An toàn giao thông:** xe chạy càng nhanh thì càng cần nhiều thời gian để dừng → giữ khoảng cách an toàn, không vượt tốc độ cho phép.",
       "en": "**Road safety:** the faster a vehicle goes, the more time it needs to stop → keep a safe distance and keep to the speed limit."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai xe hãm phanh với cùng gia tốc −5 m/s². Xe A đang chạy 10 m/s, xe B 20 m/s. Thời gian dừng của xe B so với xe A là",
       "en": "Two cars brake with the same acceleration −5 m/s². Car A is moving at 10 m/s, car B at 20 m/s. Car B's stopping time is"
      },
      "chon": [
       {
        "vi": "gấp đôi",
        "en": "twice as long"
       },
       {
        "vi": "bằng nhau",
        "en": "the same"
       },
       {
        "vi": "một nửa",
        "en": "half as long"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "t_A = 10 / 5 = 2 s; t_B = 20 / 5 = 4 s → gấp đôi.",
       "en": "t_A = 10 ÷ 5 = 2 s; t_B = 20 ÷ 5 = 4 s → twice as long."
      }
     }
    }
   ],
   "giang": [
    [
     "When a motorbike brakes at a red light, it slows down. It has an acceleration.",
     "Khi xe máy phanh ở đèn đỏ, nó chậm dần. Nó có gia tốc."
    ],
    [
     "When a car starts, it speeds up. It also has an acceleration.",
     "Khi ô tô khởi hành, nó nhanh dần. Nó cũng có gia tốc."
    ],
    [
     "A faster car needs more time to stop. Please keep a safe distance.",
     "Xe càng nhanh càng cần nhiều thời gian để dừng. Hãy giữ khoảng cách an toàn."
    ]
   ],
   "hoiGV": [
    [
     "Give another example of accelerated motion in your daily life.",
     "Nêu thêm một ví dụ chuyển động có gia tốc trong đời sống.",
     "A lift starting, a ball rolling downhill (thang máy khởi động, bóng lăn xuống dốc)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one example.",
     "Kể cho bạn bên cạnh một ví dụ."
    ]
   ],
   "tu": [
    [
     "red light",
     "/red laɪt/",
     "đèn đỏ"
    ],
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "safe distance",
     "/seɪf ˈdɪstəns/",
     "khoảng cách an toàn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo PowerPoint của thầy, phần “Vận dụng” (Ví dụ 1: xe máy dừng đèn đỏ; Ví dụ 2: ô tô bắt đầu di chuyển). Ý an toàn giao thông và câu hỏi hai xe là phần giáo viên thêm (đã tính lại 10 : 5 = 2 s, 20 : 5 = 4 s)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: vì sao phải giữ khoảng cách?",
    "en": "Period 1 · Activity 4. Application: why keep a safe distance?"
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
        "acceleration",
        "gia tốc"
       ],
       [
        "non-uniform motion",
        "chuyển động biến đổi"
       ],
       [
        "change in velocity",
        "độ biến thiên vận tốc"
       ],
       [
        "speeding up",
        "nhanh dần"
       ],
       [
        "slowing down",
        "chậm dần"
       ],
       [
        "metres per second squared",
        "mét trên giây bình phương"
       ],
       [
        "vector quantity",
        "đại lượng vectơ"
       ],
       [
        "speedometer",
        "tốc kế"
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
     "What is the difference between speeding up and slowing down?",
     "Nhanh dần và chậm dần khác nhau thế nào?",
     "Speeding up: a·v > 0; slowing down: a·v < 0."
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
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: vì sao phải giữ khoảng cách?",
    "en": "Period 1 · Activity 4. Application: why keep a safe distance?"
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
        "vi": "Gia tốc cho biết vận tốc thay đổi nhanh hay chậm.",
        "en": "Acceleration tells us how fast the velocity changes.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Đơn vị của gia tốc là m/s.",
        "en": "The unit of acceleration is m/s.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đơn vị là m/s².",
         "en": "False. The unit is m/s²."
        }
       },
       {
        "vi": "Gia tốc âm thì vật luôn chuyển động chậm dần.",
        "en": "A negative acceleration always means slowing down.",
        "dung": false,
        "giai": {
         "vi": "Sai. Nếu v cũng âm thì a·v > 0: nhanh dần.",
         "en": "False. If v is also negative, a·v > 0: speeding up."
        }
       },
       {
        "vi": "Chuyển động nhanh dần khi a⃗ cùng chiều v⃗.",
        "en": "An object speeds up when a⃗ is in the same direction as v⃗.",
        "dung": true,
        "giai": {
         "vi": "Đúng, khi đó a·v > 0.",
         "en": "True, then a·v > 0."
        }
       },
       {
        "vi": "Vật chuyển động thẳng đều có gia tốc bằng 0.",
        "en": "An object moving in a straight line at constant velocity has zero acceleration.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì Δv = 0.",
         "en": "True, because Δv = 0."
        }
       },
       {
        "vi": "Gia tốc là đại lượng vô hướng.",
        "en": "Acceleration is a scalar quantity.",
        "dung": false,
        "giai": {
         "vi": "Sai. Gia tốc là đại lượng vectơ.",
         "en": "False. Acceleration is a vector quantity."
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
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng: vì sao phải giữ khoảng cách?",
    "en": "Period 1 · Activity 4. Application: why keep a safe distance?"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chuyển động biến đổi: vận tốc thay đổi (nhanh dần hoặc chậm dần).",
       "en": "Non-uniform motion: the velocity changes (speeding up or slowing down)."
      },
      {
       "vi": "Gia tốc: **a⃗ = Δv⃗ / Δt**; trên trục Ox: **a = (v − v₀) / (t − t₀)**; đơn vị **m/s²**.",
       "en": "Acceleration: **a⃗ = Δv⃗ / Δt**; on the axis Ox: **a = (v − v₀) / (t − t₀)**; unit **m/s²**."
      },
      {
       "vi": "Gia tốc đặc trưng cho độ biến thiên của vận tốc theo thời gian; là đại lượng vectơ.",
       "en": "Acceleration describes how the velocity changes with time; it is a vector."
      },
      {
       "vi": "Nhanh dần: **a·v > 0** (a⃗ cùng chiều v⃗); chậm dần: **a·v < 0** (a⃗ ngược chiều v⃗).",
       "en": "Speeding up: **a·v > 0** (a⃗ same direction as v⃗); slowing down: **a·v < 0** (a⃗ opposite to v⃗)."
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
       "vi": "Hoàn thành báo cáo nhóm (bảng tính + Google Docs) về số liệu cảm biến; ghi kĩ năng số cần cải thiện (slide 13).",
       "en": "Finish your group report (spreadsheet + Google Docs) on the sensor data; write the digital skill you need to improve (slide 12)."
      },
      {
       "vi": "Một ô tô đang chạy 36 km/h thì tăng tốc, sau 5 s đạt 72 km/h. Tính gia tốc. (Đáp số: 2 m/s²)",
       "en": "A car at 36 km/h speeds up and reaches 72 km/h after 5 s. Find its acceleration. (Answer: 2 m/s²)"
      },
      {
       "vi": "Tìm hiểu thêm: một hệ thống hỗ trợ lái xe dùng AI điều chỉnh gia tốc; viết 3 câu về lợi ích và rủi ro.",
       "en": "Find out about one driver-assistance system that uses AI to control acceleration; write 3 sentences on its benefits and risks."
      },
      {
       "vi": "Đọc trước Bài 9. Chuyển động thẳng biến đổi đều.",
       "en": "Read Lesson 9. Uniformly accelerated linear motion."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Acceleration is the change in velocity divided by the time.",
     "Cùng tổng kết. Gia tốc bằng độ biến thiên vận tốc chia cho thời gian."
    ],
    [
     "If a times v is positive, the object speeds up. If it is negative, the object slows down.",
     "Nếu a nhân v dương, vật nhanh dần. Nếu âm, vật chậm dần."
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of acceleration?",
     "Đơn vị của gia tốc là gì?",
     "Metres per second squared (m/s²)."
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
   "meo": "Tổng kết theo nội dung PowerPoint và Phụ lục I. Bài về nhà ô tô đã tính lại: (20 − 10) : 5 = 2 m/s². Trang bai/vl10-b08-gia-toc có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 9. Chuyển động thẳng biến đổi đều.",
      "en": "See you in Lesson 9. Uniformly accelerated linear motion."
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
