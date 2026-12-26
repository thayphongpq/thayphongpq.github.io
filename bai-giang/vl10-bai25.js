/* Bài giảng song ngữ – Vật lí 10 – Bài 25. Động năng, thế năng
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 25 Dong nang va the nang.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     đề bài lấy theo chữ trong PowerPoint (vòng quay may mắn kiểm tra bài cũ, tàu lượn, phiếu học tập 1–4,
     trò chơi lật mảnh ghép 10 câu), mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 24;
     năng lực số 1.2.NC1b, 3.2.NC1a, 5.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - Trang bài học bai/vl10-b25-dong-nang-the-nang.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b25-phanh-xe.svg, ../bai/hinh/vl10-b25-moc-the-nang.svg;
   hình mới tự vẽ vl10-bai25/tau-luon.svg (sơ đồ tàu lượn, không phải hình SGK).
   Kí hiệu: tiếng Việt Wđ (động năng), Wt (thế năng) như PowerPoint; tiếng Anh KE, PE.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Kiểm tra bài cũ câu 4 (máy bay lên thẳng): PowerPoint chỉ còn “A. 108 (J)” (mất luỹ thừa) → tính lại:
     a) 1,6·10⁸ J; b) (nhanh dần đều từ nghỉ) ≈ 1,64·10⁸ J.
   - Phiếu học tập 1 câu 4 (lướt sóng): đáp án PowerPoint chỉ dựa vào định luật III; ở đây bổ sung ý chính: người
     lướt sóng chuyển động cùng sóng nên sóng ít sinh công làm đổ người.
   - Phiếu học tập 2 câu 1: PowerPoint ghi “động năng chuyển hoá thành thế năng” → ghi rõ là thế năng đàn hồi (bóng biến
     dạng), một phần thành nhiệt năng, năng lượng âm.
   - Phiếu học tập 3 câu 2a: PowerPoint ghi năng lượng của búa “có được là do việc chọn mốc tính độ cao” → sửa: do máy
     thực hiện công nâng búa lên (giá trị thế năng mới phụ thuộc mốc).
   - Bảng khảo sát vật rơi (slide 17) là SỐ LIỆU MINH HOẠ. Độ cao 40 m ở phiếu học tập 4 lấy theo lời giải PowerPoint (Hình 25.6).
   Rà soát 13/12/2026: đối chiếu Phiếu học tập 4 với lời giải SGK trên vietjack.com (500 kg, 40 m, g = 9,8 → 196 000 J, khớp);
   thay 2 hình dùng chung bằng bản sao song ngữ trong vl10-bai25/ (phanh-xe.svg, moc-the-nang.svg: chỉ số dưới bằng tspan
   làm lệch/đè chữ, dòng cuối tràn khung, chỉ có tiếng Việt); thêm hình cong-trong-luc.svg (slide 14, công của trọng lực
   không phụ thuộc đường đi) và mat-phang-nghieng.svg (slide 15); sửa “A_W” → “A_g”, tiếng Anh dùng P cho trọng lượng
   cho khớp tiếng Việt; thêm slide 16 thí nghiệm (PhET Energy Skate Park: Basics + video Bruce Yeany bóng lăn đẩy cốc,
   phần thêm), đánh số lại slide 17–25; thêm khbd (7 hoạt động), lenh cho slide 3, 11, 14; chỉnh phút tiết 1 (40 phút).
   Thầy xem lại: câu lướt sóng (slide 8); video tiếng Anh, nên tắt tiếng và tự giảng.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (7'), HĐ2.1. (18'), HĐ2.2. (20'), HĐ2.3. (17'), HĐ2.4. (10'), HĐ3. (10'), HĐ4. (8'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai25",
 "tomTat": "../#/bai/bai-25-dong-nang-the-nang",
 "tieuDe": {
  "vi": "Bài 25. Động năng, thế năng",
  "en": "Lesson 25. Kinetic energy and potential energy"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 24 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Phiếu học tập số 1–4; vòng quay may mắn (kiểm tra bài cũ); thẻ Đúng/Sai cho cả lớp.",
     "en": "Worksheets 1–4; a lucky wheel for the review; TRUE/FALSE cards for the class."
    },
    {
     "vi": "Dụng cụ thí nghiệm nhanh: thước có rãnh làm máng nghiêng, 2 viên bi khác khối lượng, cốc giấy cắt khe, thước đo; quả bóng nhỏ để thả rơi.",
     "en": "A quick experiment kit: a grooved ruler as a ramp, two marbles of different mass, a paper cup with a slot, a ruler; a small ball to drop."
    },
    {
     "vi": "Điện thoại quay video (60 khung hình/s) hoặc cảm biến, cổng quang nếu trường có, cho hoạt động khảo sát vật rơi.",
     "en": "A phone that films at 60 frames per second, or a sensor and light gates if the school has them, for the falling-ball investigation."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 23 (công cơ học); mỗi nhóm một điện thoại có bảng tính (Excel/Google Trang tính).",
     "en": "Review Lesson 23 (work); one phone with a spreadsheet app per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “The Water Rocket Challenge” (Project 2 của tài liệu, chương Năng lượng – Công – Công suất). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “The Water Rocket Challenge” (Project 2 in the guide, chapter Energy – Work – Power). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 18, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "kinetic energy (KE)",
     "am": "/kɪˈnetɪk ˈenədʒi/",
     "nghia": "động năng",
     "cau": "Kinetic energy is the energy an object has because of its motion: KE = ½mv²."
    },
    {
     "tu": "potential energy (PE)",
     "am": "/pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng",
     "cau": "Potential energy is the energy an object has stored because of its position."
    },
    {
     "tu": "gravitational potential energy",
     "am": "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng trọng trường",
     "cau": "The gravitational potential energy of an object at height h above a reference level is PE = mgh."
    },
    {
     "tu": "reference level (datum)",
     "am": "/ˈrefrəns ˈlevl/ · /ˈdeɪtəm/",
     "nghia": "gốc thế năng",
     "cau": "Potential energy is measured relative to a chosen reference level, often taken as the ground."
    },
    {
     "tu": "to accelerate from rest",
     "am": "/əkˈseləreɪt frəm rest/",
     "nghia": "tăng tốc từ trạng thái đứng yên (nghỉ)",
     "cau": "The kinetic energy gained by an object is equal to the work done by the force that accelerates it from rest to that speed."
    },
    {
     "tu": "speed squared",
     "am": "/spiːd skweəd/",
     "nghia": "bình phương của tốc độ",
     "cau": "Kinetic energy depends on speed squared, so doubling an object's speed quadruples its kinetic energy."
    },
    {
     "tu": "elevated position",
     "am": "/ˈelɪveɪtɪd pəˈzɪʃn/",
     "nghia": "vị trí ở trên cao",
     "cau": "An object in an elevated position has gravitational potential energy relative to the ground below."
    },
    {
     "tu": "to store energy",
     "am": "/stɔː(r) ˈenədʒi/",
     "nghia": "dự trữ / tích trữ năng lượng",
     "cau": "Water held behind a dam stores energy in the form of gravitational potential energy."
    },
    {
     "tu": "reservoir",
     "am": "/ˈrezəvwɑː(r)/",
     "nghia": "hồ chứa (nước)",
     "cau": "The reservoir of the Hoa Binh hydroelectric plant holds a huge amount of water high above the turbines."
    },
    {
     "tu": "turbine",
     "am": "/ˈtɜːbaɪn/",
     "nghia": "tua-bin",
     "cau": "As water falls from a height, its potential energy is transformed into kinetic energy, which turns the turbine to generate electricity."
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
       "Kinetic energy is the energy an object has because of its motion.",
       "Gravitational potential energy is the energy an object has because of its height above a reference level."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The kinetic energy of the ball is … joules.",
       "Taking the ground as the reference level, the potential energy is … joules."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả quan hệ, so sánh",
       "en": "Describing relationships and comparing"
      },
      "mau": [
       "Kinetic energy is proportional to speed squared, so doubling the speed quadruples the kinetic energy.",
       "Object 1 has eight times as much kinetic energy as object 2."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả chuyển hoá năng lượng",
       "en": "Describing energy changes"
      },
      "mau": [
       "As the car goes down, its potential energy decreases and its kinetic energy increases.",
       "The potential energy of the water is transformed into kinetic energy, which turns the turbine."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi mô tả tàu lượn bằng ba câu, trình bày Phiếu học tập 1–4, đọc kết quả thế năng với các gốc khác nhau, nêu kết luận khảo sát vật rơi, chỉ ra lỗi trong câu trả lời của AI và nêu ví dụ động năng, thế năng quanh em.",
     "en": "Ss produce English sentences when they describe the roller coaster in three sentences, present Worksheets 1–4, read out PE values for different reference levels, state the conclusion of the falling-ball investigation, point out the AI's mistake and give examples of KE and PE around them."
    }
   },
   "c4": {
    "content": {
     "vi": "Động năng Wđ = ½mv² (vô hướng, không âm, đơn vị J); định lí động năng A = Wđ₂ − Wđ₁; thế năng trọng trường Wt = mgh, phụ thuộc gốc thế năng; công của trọng lực không phụ thuộc đường đi.",
     "en": "Kinetic energy KE = ½mv² (a scalar, never negative, unit J); the work–energy theorem A = KE₂ − KE₁; gravitational potential energy PE = mgh, which depends on the reference level; the work done by gravity does not depend on the path."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa động năng, thế năng, nêu kết quả có đơn vị, so sánh và mô tả chuyển hoá năng lượng.",
     "en": "Use the key words and the sentence frames in b) to define KE and PE, give results with units, compare and describe energy changes."
    },
    "cognition": {
     "vi": "Suy luận Wđ = A từ định luật II Newton; giải thích vai trò của bình phương tốc độ; chọn gốc thế năng; xử lí số liệu vật rơi bằng bảng tính; phát hiện lỗi thiếu căn bậc hai trong câu trả lời của AI.",
     "en": "Derive KE = A from Newton's second law; explain why speed squared matters; choose a reference level; process falling-ball data in a spreadsheet; spot the missing square root in an AI answer."
    },
    "culture": {
     "vi": "An toàn giao thông (chạy quá tốc độ, quãng đường phanh); không ném đồ từ trên cao; thuỷ điện và năng lượng tái tạo ở Việt Nam.",
     "en": "Road safety (speeding, braking distance); never throwing things from a height; hydropower and renewable energy in Viet Nam."
    }
   },
   "phieu": {
    "tomTat": [
     "Kinetic energy is the energy an object has because of its motion: KE = ½mv². It is equal to the work done by the force that accelerates the object from rest to that speed.",
     "Gravitational potential energy is the energy stored in an object because of its height above a chosen reference level: PE = mgh. It is equal to the work done by a force to raise the object steadily from the reference level to that height.",
     "Both are scalar quantities measured in joules (J). KE is never negative; PE can be negative when the object is below the reference level."
    ],
    "viDu": {
     "de": "Footballer Roberto Carlos once struck a free kick so that the ball reached a speed of 121 km/h. The ball has a mass of 450 g. Calculate the kinetic energy of the ball immediately after it was struck.",
     "buoc": [
      "Step 1 – Identify the known values and convert units: v = 121 km/h = 121/3.6 ≈ 33.6 m/s; m = 450 g = 0.45 kg.",
      "Step 2 – Write the formula for kinetic energy: KE = ½mv².",
      "Step 3 – Substitute and conclude: KE = ½ × 0.45 × 33.6² ≈ 254 J. The ball has about 254 J of kinetic energy."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "reference level (datum)",
        "gốc thế năng"
       ],
       [
        "elevated position",
        "vị trí ở trên cao"
       ],
       [
        "to store energy",
        "dự trữ / tích trữ năng lượng"
       ],
       [
        "turbine",
        "tua-bin"
       ]
      ],
      "dap": "1 – gốc thế năng; 2 – vị trí ở trên cao; 3 – dự trữ / tích trữ năng lượng; 4 – tua-bin."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Kinetic energy depends on speed ______, so doubling an object's speed ______ its kinetic energy. The gravitational potential energy of an object depends on the choice of the ______ level.",
      "dap": "squared; quadruples; reference."
     },
     {
      "loai": "tinh",
      "de": "A suitcase weighing 150 N is lying on the floor. A person lifts it straight up at a steady speed to a height of 0.8 m. What is the minimum amount of energy the person needs to provide?",
      "dap": "The minimum energy equals the work done against gravity: A = P·h = 150 × 0.8 = 120 J."
     },
     {
      "loai": "chon",
      "de": "Two objects, 1 and 2 (m₁ = 2m₂), are moving in opposite directions with speeds v₁ and v₂ (v₁ = 2v₂). What is the ratio of the kinetic energy of object 1 to that of object 2?",
      "chon": [
       "2",
       "4",
       "8",
       "16"
      ],
      "dung": 2,
      "dap": "C. KE₁/KE₂ = (m₁/m₂) × (v₁/v₂)² = 2 × 2² = 8. The directions do not matter: kinetic energy is a scalar and is never negative."
     },
     {
      "loai": "tinh",
      "de": "A roller coaster car of mass 500 kg is at the top of the first hill, 40 m above the ground, moving at 2 m/s. Take the ground as the reference level and g = 10 m/s². Calculate its kinetic energy and its gravitational potential energy at this point.",
      "dap": "KE = ½mv² = ½ × 500 × 2² = 1 000 J; PE = mgh = 500 × 10 × 40 = 200 000 J = 2 × 10⁵ J."
     },
     {
      "loai": "dungSai",
      "de": "A 0.5 kg book rests on a shelf 2 m above the floor. A table top is 0.8 m above the floor and the ceiling is 3 m above the floor. Take g = 10 m/s².",
      "y": [
       {
        "en": "Taking the floor as the reference level, the potential energy of the book is 10 J.",
        "dung": true
       },
       {
        "en": "Taking the table top as the reference level, the potential energy of the book is 6 J.",
        "dung": true
       },
       {
        "en": "Taking the ceiling as the reference level, the potential energy of the book is positive.",
        "dung": false
       },
       {
        "en": "If the book falls to the floor, gravity does 10 J of work, whichever reference level is chosen.",
        "dung": true
       }
      ],
      "dap": "a True: PE = 0.5 × 10 × 2 = 10 J. b True: h = 2 − 0.8 = 1.2 m, PE = 0.5 × 10 × 1.2 = 6 J. c False: the book is 1 m below the ceiling, PE = 0.5 × 10 × (−1) = −5 J. d True: A_g = PE₁ − PE₂ = mg × 2 m = 10 J; the work depends only on the difference in height."
     },
     {
      "loai": "giaiThich",
      "de": "Two objects hang from the ends of a light, inextensible string over a light, frictionless pulley: object 1 (m₁ = 1 kg) on one side and object 2 (m₂ = 3 kg) on the other. The system is released and moves through a distance s = 0.5 m. Take g = 9.8 m/s². Explain why the tension does no net work on the system, then calculate the change in kinetic energy of the system.",
      "dap": "The tension has the same magnitude on both objects; it does positive work on object 1 (moving up) and an equal amount of negative work on object 2 (moving down), so the net work of the tension is zero. Only gravity does net work: A = m₂gs − m₁gs = (3 − 1) × 9.8 × 0.5 = 9.8 J. By the work–energy theorem, ΔKE = 9.8 J (in general ΔKE = (m₂ − m₁)gs)."
     },
     {
      "loai": "tinh",
      "de": "An object of mass m is launched horizontally with an initial speed v₀ (ignore air resistance). Find the change in its kinetic energy, in terms of m and v₀, at the moment its velocity makes an angle of 30° with the horizontal.",
      "dap": "The horizontal component stays v₀, so v = v₀/cos 30°, v² = v₀²/(3/4) = 4v₀²/3. ΔKE = ½m(v² − v₀²) = ½m × v₀²/3 = mv₀²/6."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 18, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã chỉnh: câu 1 của tài liệu (m₁ = 2m₂, v₁ = 2v₂) có các phương án 2; −2; ½; −½ đều sai (đúng là 8) → đổi phương án thành 2; 4; 8; 16; câu 3 (hình bị mất) viết rõ là hai vật treo hai bên ròng rọc, thêm số liệu (ΔWđ = 9,8 J); câu 5 (hình bị mất độ cao) cho độ cao 0,8 m (120 J); kí hiệu tiếng Anh KE, PE thay cho Wđ, Wt; câu ví dụ hồ Hoà Bình bỏ con số 120 m; thêm câu nối cột, điền khuyết và đúng/sai về gốc thế năng."
   },
   "docCongThuc": [
    [
     "KE = ½mv²",
     "K E equals a half m v squared",
     "Kinetic energy equals half the mass times the speed squared."
    ],
    [
     "PE = mgh",
     "P E equals m g h",
     "Gravitational potential energy equals mass times g times the height above the reference level."
    ],
    [
     "A = KE₂ − KE₁",
     "A equals K E two minus K E one",
     "The work done on an object equals the change in its kinetic energy (the work–energy theorem)."
    ],
    [
     "A_g = PE₁ − PE₂",
     "A g equals P E one minus P E two",
     "The work done by gravity equals the decrease in potential energy; it does not depend on the path."
    ],
    [
     "v = √(2gh)",
     "v equals the square root of two g h",
     "The speed of an object after falling a height h from rest, ignoring air resistance."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính đúng động năng Wđ = ½mv², đổi đơn vị g → kg, km/h → m/s; giải thích được vì sao tốc độ gấp đôi thì động năng gấp bốn.",
      "en": "Calculates KE = ½mv² correctly, converting g to kg and km/h to m/s; explains why doubling the speed quadruples the kinetic energy."
     },
     {
      "vi": "Tính đúng thế năng Wt = mgh với gốc thế năng đã chọn, kể cả trường hợp thế năng âm.",
      "en": "Calculates PE = mgh correctly for a chosen reference level, including negative values."
     },
     {
      "vi": "Vận dụng định lí động năng và công của trọng lực; xử lí số liệu vật rơi, nhận xét trung thực sai số.",
      "en": "Uses the work–energy theorem and the work done by gravity; processes falling-ball data and comments honestly on errors."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: kinetic energy, potential energy, gravitational potential energy, reference level, speed squared.",
      "en": "Uses the key words correctly: kinetic energy, potential energy, gravitational potential energy, reference level, speed squared."
     },
     {
      "vi": "Đọc đúng “K E equals a half m v squared”, “P E equals m g h”; mô tả chuyển hoá năng lượng theo mẫu câu.",
      "en": "Says “K E equals a half m v squared” and “P E equals m g h” correctly; describes energy changes using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức động năng và thế năng trọng trường (đọc bằng tiếng Anh).",
      "en": "Write the formulas for kinetic energy and gravitational potential energy, and say them in English."
     },
     {
      "vi": "Một quả bóng 0,4 kg bay với tốc độ 10 m/s. Tính động năng của quả bóng.",
      "en": "A 0.4 kg ball moves at 10 m/s. Calculate its kinetic energy."
     },
     {
      "vi": "Viết một câu tiếng Anh dùng cụm từ “reference level” hoặc “kinetic energy”.",
      "en": "Write one English sentence with the words “reference level” or “kinetic energy”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vì sao tàu lượn ở chỗ cao nhất lại chậm nhất? (7 phút)",
     "en": "Activity 1. Warm-up: why is a roller coaster slowest at the top? (7 min)"
    },
    "slide": [
     1,
     8
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn công cơ học (Bài 23); tạo hứng thú; nêu vấn đề: vì sao tàu lượn ở cao thì chậm, ở thấp thì nhanh. Phát biểu định nghĩa động năng, nêu yếu tố đặc trưng (m, v); viết Wđ = ½mv²; suy ra Wđ = A khi vật bắt đầu từ nghỉ; vận dụng định lí động năng (bài toán phanh xe).",
     "en": "Review work (Lesson 23); get interested; raise the question: why is a roller coaster slow when high and fast when low? Define kinetic energy and its factors (m, v); write KE = ½mv²; show KE = A for an object starting at rest; use the work–energy theorem (braking problem)."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; vòng quay may mắn 4 câu; sơ đồ tàu lượn A – B – C. Phiếu học tập 1 (sóng thần, thiên thạch, lướt sóng, mũi tên); khái niệm, công thức, nhận xét; suy luận A = ½mv²; ví dụ phanh xe; Phiếu học tập 2 (bóng chạm sàn).",
     "en": "Objectives, digital skills and AI; the 4-question lucky wheel; the roller coaster diagram A – B – C. Worksheet 1 (tsunami, meteorite, surfer, arrow); definition, formula, notes; deriving A = ½mv²; the braking example; Worksheet 2 (a ball hits the floor)."
    },
    "sanPham": {
     "vi": "Đáp án vòng quay (2,1 J; 1,6·10⁸ J); câu trả lời “tàu nhanh nhất ở B”; dự đoán ban đầu về chuyển hoá năng lượng. Phiếu học tập 1, 2 hoàn chỉnh; Wđ mũi tên = 2,4 J; xe máy 5 000 J; lực phanh 5 000 N; quãng đường phanh 160 m khi v gấp đôi.",
     "en": "Lucky wheel answers (2.1 J; 1.6 × 10⁸ J); the answer “fastest at B”; a first guess about energy changes. Completed Worksheets 1 and 2; arrow KE = 2.4 J; motorbike 5 000 J; braking force 5 000 N; braking distance 160 m at double speed."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút). GV quay vòng quay may mắn, gọi học sinh trả lời 4 câu ôn Bài 23 (slide 5, 6 phút); chiếu sơ đồ tàu lượn, yêu cầu: “Describe the motion in three sentences” (slide 6). GV chia nhóm 4, giao Phiếu học tập 1 (slide 7–8, 10 phút); sau đó giảng khái niệm, công thức (slide 9), hướng dẫn suy luận A = ½mv² trên bảng và giao ví dụ phanh xe (slide 10); giao Phiếu học tập 2 cá nhân (slide 11).",
      "en": "T greets the class and introduces the lesson, the objectives and digital skills (slides 1–3, 3 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). T spins the lucky wheel and asks Ss to answer 4 review questions on Lesson 23 (slide 5, 6 minutes); T shows the roller coaster diagram and asks: “Describe the motion in three sentences” (slide 6). T divides the class into groups of four and gives Worksheet 1 (slides 7–8, 10 minutes); then T presents the concept and the formula (slide 9), guides Ss to derive A = ½mv² on the board and gives the braking example (slide 10); T gives Worksheet 2 to individual Ss (slide 11).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 25: kinetic energy and potential energy.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 25: Động năng, thế năng."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Look at the roller coaster. Describe its motion in three sentences.",
        "Nhìn tàu lượn. Mô tả chuyển động của nó bằng ba câu."
       ],
       [
        "Work in groups of four. Look at Figures 25.1 and 25.2 and answer the questions.",
        "Làm việc nhóm bốn. Xem Hình 25.1, 25.2 và trả lời câu hỏi."
       ],
       [
        "Kinetic energy is the energy an object has because of its motion.",
        "Động năng là năng lượng mà vật có được do chuyển động."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; trả lời cá nhân câu 1–3, câu 4 làm theo cặp với máy tính cầm tay; thảo luận cặp 1 phút về tàu lượn, chọn đáp án câu hỏi nhanh. Nhóm đọc Hình 25.1, 25.2 trong SGK, trả lời phiếu; cá nhân tính động năng mũi tên, xe máy; cùng GV suy luận công thức; giải bài phanh xe theo cặp; thả bóng xuống bàn, nghe và trả lời Phiếu 2.",
      "en": "Ss read the vocabulary list and repeat the words after T; they answer questions 1–3 individually and question 4 in pairs with a calculator; they discuss the roller coaster in pairs for 1 minute and choose the answer to the quick question. The groups read Figures 25.1 and 25.2 in the textbook and complete the worksheet; Ss calculate the kinetic energy of the arrow and the motorbike individually; they derive the formula with T; pairs solve the braking problem; Ss drop a ball on the desk, listen and answer Worksheet 2.",
      "noi": [
       [
        "Listen and repeat: kinetic, potential, gravitational, reservoir.",
        "Nghe và nhắc lại: kinetic, potential, gravitational, reservoir."
       ],
       [
        "Where is the car fastest? Discuss with your partner for one minute.",
        "Tàu chạy nhanh nhất ở đâu? Thảo luận với bạn một phút."
       ],
       [
        "Convert grams to kilograms first.",
        "Đổi gam ra kilôgam trước."
       ],
       [
        "If the speed doubles, what happens to the kinetic energy?",
        "Nếu tốc độ tăng gấp đôi thì động năng thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu đáp án, giải thích cách tính h = 1,2 + 3 = 4,2 m; 2–3 học sinh mô tả chuyển động tàu lượn bằng câu tiếng Anh ngắn. Đại diện nhóm trình bày Phiếu 1; một học sinh lên bảng giải bài phanh xe; lớp chọn đáp án câu hỏi nhanh (5 000 J; 160 m; thế năng đàn hồi).",
      "en": "Ss give their answers and explain how to find h = 1.2 + 3 = 4.2 m; 2–3 Ss describe the roller coaster's motion in short English sentences. Group representatives present Worksheet 1; one S solves the braking problem on the board; the class chooses the answers to the quick questions (5 000 J; 160 m; elastic potential energy).",
      "noi": [
       [
        "The car is slowest at the top and fastest at the bottom. Who agrees?",
        "Tàu chậm nhất ở đỉnh và nhanh nhất ở đáy. Ai đồng ý?"
       ],
       [
        "Can you read the formula aloud? K E equals a half m v squared.",
        "Em đọc to công thức được không? Động năng bằng một nửa m v bình phương."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đáp án, nêu câu hỏi “Năng lượng của tàu ở A, B, C tồn tại dưới dạng nào?” để vào bài: động năng và thế năng. GV chốt: Wđ = ½mv², vô hướng, không âm, đơn vị J; Wđ tỉ lệ với v² nên chạy quá tốc độ rất nguy hiểm; định lí động năng A = Wđ₂ − Wđ₁. Học sinh chép phần ghi nhớ.",
      "en": "T confirms the answers and asks “In what forms is the car's energy at A, B and C?” to lead into the lesson: kinetic energy and potential energy. T concludes: KE = ½mv² is a scalar, never negative, measured in joules; KE is proportional to speed squared, so speeding is very dangerous; work–energy theorem A = KE₂ − KE₁. Ss copy the summary box.",
      "noi": [
       [
        "What form of energy does the car have at A, B and C? Let's find out.",
        "Ở A, B, C tàu có năng lượng dạng nào? Cùng tìm hiểu nhé."
       ],
       [
        "Kinetic energy depends on speed squared. Doubling the speed quadruples the kinetic energy.",
        "Động năng phụ thuộc bình phương tốc độ. Tốc độ gấp đôi thì động năng gấp bốn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Khái niệm động năng (18 phút)",
     "en": "Activity 2.1. Kinetic energy (18 min)"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu định nghĩa động năng, nêu yếu tố đặc trưng (m, v); viết Wđ = ½mv²; suy ra Wđ = A khi vật bắt đầu từ nghỉ; vận dụng định lí động năng (bài toán phanh xe).",
     "en": "Define kinetic energy and its factors (m, v); write KE = ½mv²; show KE = A for an object starting at rest; use the work–energy theorem (braking problem)."
    },
    "noiDung": {
     "vi": "Phiếu học tập 1 (sóng thần, thiên thạch, lướt sóng, mũi tên); khái niệm, công thức, nhận xét; suy luận A = ½mv²; ví dụ phanh xe; Phiếu học tập 2 (bóng chạm sàn).",
     "en": "Worksheet 1 (tsunami, meteorite, surfer, arrow); definition, formula, notes; deriving A = ½mv²; the braking example; Worksheet 2 (a ball hits the floor)."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1, 2 hoàn chỉnh; Wđ mũi tên = 2,4 J; xe máy 5 000 J; lực phanh 5 000 N; quãng đường phanh 160 m khi v gấp đôi.",
     "en": "Completed Worksheets 1 and 2; arrow KE = 2.4 J; motorbike 5 000 J; braking force 5 000 N; braking distance 160 m at double speed."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4, giao Phiếu học tập 1 (slide 7–8, 10 phút); sau đó giảng khái niệm, công thức (slide 9), hướng dẫn suy luận A = ½mv² trên bảng và giao ví dụ phanh xe (slide 10); giao Phiếu học tập 2 cá nhân (slide 11).",
      "en": "T divides the class into groups of four and gives Worksheet 1 (slides 7–8, 10 minutes); then T presents the concept and the formula (slide 9), guides Ss to derive A = ½mv² on the board and gives the braking example (slide 10); T gives Worksheet 2 to individual Ss (slide 11).",
      "noi": [
       [
        "Work in groups of four. Look at Figures 25.1 and 25.2 and answer the questions.",
        "Làm việc nhóm bốn. Xem Hình 25.1, 25.2 và trả lời câu hỏi."
       ],
       [
        "Kinetic energy is the energy an object has because of its motion.",
        "Động năng là năng lượng mà vật có được do chuyển động."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc Hình 25.1, 25.2 trong SGK, trả lời phiếu; cá nhân tính động năng mũi tên, xe máy; cùng GV suy luận công thức; giải bài phanh xe theo cặp; thả bóng xuống bàn, nghe và trả lời Phiếu 2.",
      "en": "The groups read Figures 25.1 and 25.2 in the textbook and complete the worksheet; Ss calculate the kinetic energy of the arrow and the motorbike individually; they derive the formula with T; pairs solve the braking problem; Ss drop a ball on the desk, listen and answer Worksheet 2.",
      "noi": [
       [
        "Convert grams to kilograms first.",
        "Đổi gam ra kilôgam trước."
       ],
       [
        "If the speed doubles, what happens to the kinetic energy?",
        "Nếu tốc độ tăng gấp đôi thì động năng thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày Phiếu 1; một học sinh lên bảng giải bài phanh xe; lớp chọn đáp án câu hỏi nhanh (5 000 J; 160 m; thế năng đàn hồi).",
      "en": "Group representatives present Worksheet 1; one S solves the braking problem on the board; the class chooses the answers to the quick questions (5 000 J; 160 m; elastic potential energy).",
      "noi": [
       [
        "Can you read the formula aloud? K E equals a half m v squared.",
        "Em đọc to công thức được không? Động năng bằng một nửa m v bình phương."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: Wđ = ½mv², vô hướng, không âm, đơn vị J; Wđ tỉ lệ với v² nên chạy quá tốc độ rất nguy hiểm; định lí động năng A = Wđ₂ − Wđ₁. Học sinh chép phần ghi nhớ.",
      "en": "T concludes: KE = ½mv² is a scalar, never negative, measured in joules; KE is proportional to speed squared, so speeding is very dangerous; work–energy theorem A = KE₂ − KE₁. Ss copy the summary box.",
      "noi": [
       [
        "Kinetic energy depends on speed squared. Doubling the speed quadruples the kinetic energy.",
        "Động năng phụ thuộc bình phương tốc độ. Tốc độ gấp đôi thì động năng gấp bốn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Liên hệ giữa động năng và công của lực (20 phút)",
     "en": "Activity 2.2. Kinetic energy and work done by a force (20 min)"
    },
    "slide": [
     10,
     12
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu định nghĩa động năng, nêu yếu tố đặc trưng (m, v); viết Wđ = ½mv²; suy ra Wđ = A khi vật bắt đầu từ nghỉ; vận dụng định lí động năng (bài toán phanh xe). Phát biểu định nghĩa thế năng trọng trường, viết Wt = mgh; giải thích sự phụ thuộc vào mốc thế năng; nêu công của trọng lực không phụ thuộc đường đi; vận dụng cho cần cẩu, mặt phẳng nghiêng.",
     "en": "Define kinetic energy and its factors (m, v); write KE = ½mv²; show KE = A for an object starting at rest; use the work–energy theorem (braking problem). Define gravitational PE and write PE = mgh; explain the zero level; state that the work done by gravity does not depend on the path; apply it to a crane and a ramp."
    },
    "noiDung": {
     "vi": "Phiếu học tập 1 (sóng thần, thiên thạch, lướt sóng, mũi tên); khái niệm, công thức, nhận xét; suy luận A = ½mv²; ví dụ phanh xe; Phiếu học tập 2 (bóng chạm sàn). Phiếu học tập 3 (máy đóng cọc, sách trên giá); công thức Wt = P·h = mgh và hình ba mốc thế năng; A = Wt, A_P = Wt₁ − Wt₂ (hình ba đường đi); Phiếu học tập 4 (cần cẩu 500 kg lên 40 m, mặt phẳng nghiêng).",
     "en": "Worksheet 1 (tsunami, meteorite, surfer, arrow); definition, formula, notes; deriving A = ½mv²; the braking example; Worksheet 2 (a ball hits the floor). Worksheet 3 (pile driver, book on a shelf); PE = P·h = mgh and the three-zero-level figure; A = PE, A_g = PE₁ − PE₂ (three-path figure); Worksheet 4 (a 500 kg load lifted 40 m, a ramp)."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1, 2 hoàn chỉnh; Wđ mũi tên = 2,4 J; xe máy 5 000 J; lực phanh 5 000 N; quãng đường phanh 160 m khi v gấp đôi. Phiếu học tập 3, 4; Wt = 150 J; Wt(B) = 1,96·10⁵ J; chứng minh F = P·h/l < P.",
     "en": "Completed Worksheets 1 and 2; arrow KE = 2.4 J; motorbike 5 000 J; braking force 5 000 N; braking distance 160 m at double speed. Worksheets 3 and 4; PE = 150 J; PE at B = 1.96 × 10⁵ J; proof that F = P·h/l < P."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4, giao Phiếu học tập 1 (slide 7–8, 10 phút); sau đó giảng khái niệm, công thức (slide 9), hướng dẫn suy luận A = ½mv² trên bảng và giao ví dụ phanh xe (slide 10); giao Phiếu học tập 2 cá nhân (slide 11). GV giao Phiếu học tập 3 theo cặp (slide 12, 3 phút); giảng thế năng trọng trường, cho học sinh tính thế năng với 3 mốc (slide 13); chiếu hình ba đường đi, hỏi “On which path does gravity do the most work?” (slide 14); giao Phiếu học tập 4: nhóm 1, 2 câu 1; nhóm 3, 4 câu 2 (slide 15).",
      "en": "T divides the class into groups of four and gives Worksheet 1 (slides 7–8, 10 minutes); then T presents the concept and the formula (slide 9), guides Ss to derive A = ½mv² on the board and gives the braking example (slide 10); T gives Worksheet 2 to individual Ss (slide 11). T gives Worksheet 3 to pairs (slide 12, 3 minutes); T presents gravitational potential energy and asks Ss to calculate it for 3 reference levels (slide 13); T shows the three-path figure and asks “On which path does gravity do the most work?” (slide 14); T gives Worksheet 4: groups 1 and 2 do question 1, groups 3 and 4 do question 2 (slide 15).",
      "noi": [
       [
        "Work in groups of four. Look at Figures 25.1 and 25.2 and answer the questions.",
        "Làm việc nhóm bốn. Xem Hình 25.1, 25.2 và trả lời câu hỏi."
       ],
       [
        "Kinetic energy is the energy an object has because of its motion.",
        "Động năng là năng lượng mà vật có được do chuyển động."
       ],
       [
        "Work in pairs. Why can the hammer of a pile driver do work?",
        "Làm việc theo cặp. Vì sao búa máy đóng cọc có thể sinh công?"
       ],
       [
        "Calculate the potential energy of the book. Take the ground, the balcony and the roof as reference levels.",
        "Tính thế năng của cuốn sách. Lấy mặt đất, ban công và nóc nhà làm gốc thế năng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc Hình 25.1, 25.2 trong SGK, trả lời phiếu; cá nhân tính động năng mũi tên, xe máy; cùng GV suy luận công thức; giải bài phanh xe theo cặp; thả bóng xuống bàn, nghe và trả lời Phiếu 2. Học sinh thảo luận cặp, tính Wt với mốc đất, ban công, nóc nhà; dự đoán công trên 3 đường; nhóm giải Phiếu 4 vào bảng phụ.",
      "en": "The groups read Figures 25.1 and 25.2 in the textbook and complete the worksheet; Ss calculate the kinetic energy of the arrow and the motorbike individually; they derive the formula with T; pairs solve the braking problem; Ss drop a ball on the desk, listen and answer Worksheet 2. Ss discuss in pairs and calculate PE with the ground, the balcony and the roof as reference levels; they predict the work on the 3 paths; the groups solve Worksheet 4 on a mini-board.",
      "noi": [
       [
        "Convert grams to kilograms first.",
        "Đổi gam ra kilôgam trước."
       ],
       [
        "If the speed doubles, what happens to the kinetic energy?",
        "Nếu tốc độ tăng gấp đôi thì động năng thế nào?"
       ],
       [
        "Can potential energy be negative? When?",
        "Thế năng có thể âm không? Khi nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày Phiếu 1; một học sinh lên bảng giải bài phanh xe; lớp chọn đáp án câu hỏi nhanh (5 000 J; 160 m; thế năng đàn hồi). Học sinh đọc kết quả 200 J, 120 J, −100 J; đại diện nhóm trình bày Phiếu 4; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Group representatives present Worksheet 1; one S solves the braking problem on the board; the class chooses the answers to the quick questions (5 000 J; 160 m; elastic potential energy). Ss read out the results 200 J, 120 J and −100 J; group representatives present Worksheet 4; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Can you read the formula aloud? K E equals a half m v squared.",
        "Em đọc to công thức được không? Động năng bằng một nửa m v bình phương."
       ],
       [
        "Read your results, please. Which reference level did you choose?",
        "Đọc kết quả nhé. Em chọn gốc thế năng ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: Wđ = ½mv², vô hướng, không âm, đơn vị J; Wđ tỉ lệ với v² nên chạy quá tốc độ rất nguy hiểm; định lí động năng A = Wđ₂ − Wđ₁. Học sinh chép phần ghi nhớ. GV chốt: Wt = mgh, giá trị phụ thuộc mốc (có thể âm); công của trọng lực chỉ phụ thuộc hiệu độ cao; thế năng bằng công nâng đều vật lên độ cao đó.",
      "en": "T concludes: KE = ½mv² is a scalar, never negative, measured in joules; KE is proportional to speed squared, so speeding is very dangerous; work–energy theorem A = KE₂ − KE₁. Ss copy the summary box. T concludes: PE = mgh, and its value depends on the reference level (it can be negative); the work done by gravity depends only on the difference in height; PE equals the work done to lift the object steadily to that height.",
      "noi": [
       [
        "Kinetic energy depends on speed squared. Doubling the speed quadruples the kinetic energy.",
        "Động năng phụ thuộc bình phương tốc độ. Tốc độ gấp đôi thì động năng gấp bốn."
       ],
       [
        "The work done by gravity does not depend on the path. It depends only on the difference in height.",
        "Công của trọng lực không phụ thuộc đường đi, chỉ phụ thuộc hiệu độ cao."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Thế năng trọng trường (17 phút)",
     "en": "Activity 2.3. Gravitational potential energy (17 min)"
    },
    "slide": [
     13,
     13
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu định nghĩa thế năng trọng trường, viết Wt = mgh; giải thích sự phụ thuộc vào mốc thế năng; nêu công của trọng lực không phụ thuộc đường đi; vận dụng cho cần cẩu, mặt phẳng nghiêng.",
     "en": "Define gravitational PE and write PE = mgh; explain the zero level; state that the work done by gravity does not depend on the path; apply it to a crane and a ramp."
    },
    "noiDung": {
     "vi": "Phiếu học tập 3 (máy đóng cọc, sách trên giá); công thức Wt = P·h = mgh và hình ba mốc thế năng; A = Wt, A_P = Wt₁ − Wt₂ (hình ba đường đi); Phiếu học tập 4 (cần cẩu 500 kg lên 40 m, mặt phẳng nghiêng).",
     "en": "Worksheet 3 (pile driver, book on a shelf); PE = P·h = mgh and the three-zero-level figure; A = PE, A_g = PE₁ − PE₂ (three-path figure); Worksheet 4 (a 500 kg load lifted 40 m, a ramp)."
    },
    "sanPham": {
     "vi": "Phiếu học tập 3, 4; Wt = 150 J; Wt(B) = 1,96·10⁵ J; chứng minh F = P·h/l < P.",
     "en": "Worksheets 3 and 4; PE = 150 J; PE at B = 1.96 × 10⁵ J; proof that F = P·h/l < P."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập 3 theo cặp (slide 12, 3 phút); giảng thế năng trọng trường, cho học sinh tính thế năng với 3 mốc (slide 13); chiếu hình ba đường đi, hỏi “On which path does gravity do the most work?” (slide 14); giao Phiếu học tập 4: nhóm 1, 2 câu 1; nhóm 3, 4 câu 2 (slide 15).",
      "en": "T gives Worksheet 3 to pairs (slide 12, 3 minutes); T presents gravitational potential energy and asks Ss to calculate it for 3 reference levels (slide 13); T shows the three-path figure and asks “On which path does gravity do the most work?” (slide 14); T gives Worksheet 4: groups 1 and 2 do question 1, groups 3 and 4 do question 2 (slide 15).",
      "noi": [
       [
        "Work in pairs. Why can the hammer of a pile driver do work?",
        "Làm việc theo cặp. Vì sao búa máy đóng cọc có thể sinh công?"
       ],
       [
        "Calculate the potential energy of the book. Take the ground, the balcony and the roof as reference levels.",
        "Tính thế năng của cuốn sách. Lấy mặt đất, ban công và nóc nhà làm gốc thế năng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, tính Wt với mốc đất, ban công, nóc nhà; dự đoán công trên 3 đường; nhóm giải Phiếu 4 vào bảng phụ.",
      "en": "Ss discuss in pairs and calculate PE with the ground, the balcony and the roof as reference levels; they predict the work on the 3 paths; the groups solve Worksheet 4 on a mini-board.",
      "noi": [
       [
        "Can potential energy be negative? When?",
        "Thế năng có thể âm không? Khi nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh đọc kết quả 200 J, 120 J, −100 J; đại diện nhóm trình bày Phiếu 4; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Ss read out the results 200 J, 120 J and −100 J; group representatives present Worksheet 4; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Read your results, please. Which reference level did you choose?",
        "Đọc kết quả nhé. Em chọn gốc thế năng ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: Wt = mgh, giá trị phụ thuộc mốc (có thể âm); công của trọng lực chỉ phụ thuộc hiệu độ cao; thế năng bằng công nâng đều vật lên độ cao đó.",
      "en": "T concludes: PE = mgh, and its value depends on the reference level (it can be negative); the work done by gravity depends only on the difference in height; PE equals the work done to lift the object steadily to that height.",
      "noi": [
       [
        "The work done by gravity does not depend on the path. It depends only on the difference in height.",
        "Công của trọng lực không phụ thuộc đường đi, chỉ phụ thuộc hiệu độ cao."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Liên hệ giữa thế năng và công của lực thế (10 phút)",
     "en": "Activity 2.4. Potential energy and work done by a conservative force (10 min)"
    },
    "slide": [
     14,
     18
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Phát biểu định nghĩa thế năng trọng trường, viết Wt = mgh; giải thích sự phụ thuộc vào mốc thế năng; nêu công của trọng lực không phụ thuộc đường đi; vận dụng cho cần cẩu, mặt phẳng nghiêng. Quan sát sự chuyển hoá thế năng – động năng (mô phỏng, thí nghiệm thật); lập kế hoạch và xử lí số liệu khảo sát vật rơi bằng bảng tính (3.2.NC1a, 5.1.NC1b); đánh giá nội dung số và câu trả lời AI (1.2.NC1b, NLc, NLd).",
     "en": "Define gravitational PE and write PE = mgh; explain the zero level; state that the work done by gravity does not depend on the path; apply it to a crane and a ramp. See PE change into KE (simulation, real experiment); plan a falling-ball investigation and process the data in a spreadsheet; judge digital content and an AI answer."
    },
    "noiDung": {
     "vi": "Phiếu học tập 3 (máy đóng cọc, sách trên giá); công thức Wt = P·h = mgh và hình ba mốc thế năng; A = Wt, A_P = Wt₁ − Wt₂ (hình ba đường đi); Phiếu học tập 4 (cần cẩu 500 kg lên 40 m, mặt phẳng nghiêng). PhET Energy Skate Park: Basics (thay độ cao, khối lượng); video bóng lăn đẩy cốc; bảng Wt, Wđ, Wt + Wđ theo h và biểu đồ đường; câu trả lời AI cài lỗi (quên căn bậc hai); sơ đồ dữ liệu vào – mô hình – hiển thị.",
     "en": "Worksheet 3 (pile driver, book on a shelf); PE = P·h = mgh and the three-zero-level figure; A = PE, A_g = PE₁ − PE₂ (three-path figure); Worksheet 4 (a 500 kg load lifted 40 m, a ramp). PhET Energy Skate Park: Basics (change height and mass); the ball-and-cup video; a table and line chart of PE, KE and PE + KE against h; an AI answer with a mistake (no square root); input – model – display."
    },
    "sanPham": {
     "vi": "Phiếu học tập 3, 4; Wt = 150 J; Wt(B) = 1,96·10⁵ J; chứng minh F = P·h/l < P. Dự đoán và kết luận ghi trong vở; bảng tính, biểu đồ của nhóm; chỉ ra lỗi AI, v = √(2gh) ≈ 6,26 m/s.",
     "en": "Worksheets 3 and 4; PE = 150 J; PE at B = 1.96 × 10⁵ J; proof that F = P·h/l < P. Predictions and conclusions in notebooks; each group's spreadsheet and chart; the AI mistake found, v = √(2gh) ≈ 6.26 m/s."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập 3 theo cặp (slide 12, 3 phút); giảng thế năng trọng trường, cho học sinh tính thế năng với 3 mốc (slide 13); chiếu hình ba đường đi, hỏi “On which path does gravity do the most work?” (slide 14); giao Phiếu học tập 4: nhóm 1, 2 câu 1; nhóm 3, 4 câu 2 (slide 15). GV yêu cầu dự đoán trước khi chạy mô phỏng và xem video (slide 16, phần thêm, 6 phút – lớp không có mạng thì làm thí nghiệm bi lăn – cốc giấy); giao nhóm lập kế hoạch khảo sát vật rơi, nhập bảng số liệu mẫu vào bảng tính (slide 17); giao nhiệm vụ tìm lỗi câu trả lời AI (slide 18).",
      "en": "T gives Worksheet 3 to pairs (slide 12, 3 minutes); T presents gravitational potential energy and asks Ss to calculate it for 3 reference levels (slide 13); T shows the three-path figure and asks “On which path does gravity do the most work?” (slide 14); T gives Worksheet 4: groups 1 and 2 do question 1, groups 3 and 4 do question 2 (slide 15). T asks Ss to predict before running the simulation and showing the video (slide 16, extra, 6 minutes – classes without Internet do the marble-and-paper-cup experiment); T asks the groups to plan a falling-ball investigation and enter the sample data in a spreadsheet (slide 17); T asks Ss to find the error in an AI answer (slide 18).",
      "noi": [
       [
        "Work in pairs. Why can the hammer of a pile driver do work?",
        "Làm việc theo cặp. Vì sao búa máy đóng cọc có thể sinh công?"
       ],
       [
        "Calculate the potential energy of the book. Take the ground, the balcony and the roof as reference levels.",
        "Tính thế năng của cuốn sách. Lấy mặt đất, ban công và nóc nhà làm gốc thế năng."
       ],
       [
        "Predict first: what happens to the kinetic energy when the skater goes down?",
        "Dự đoán trước: động năng thay đổi thế nào khi người trượt đi xuống?"
       ],
       [
        "Enter the data in the spreadsheet and draw a line chart.",
        "Nhập số liệu vào bảng tính và vẽ biểu đồ đường."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, tính Wt với mốc đất, ban công, nóc nhà; dự đoán công trên 3 đường; nhóm giải Phiếu 4 vào bảng phụ. Học sinh ghi dự đoán; quan sát cột năng lượng khi đổi độ cao, khối lượng; nhóm nhập công thức =0.5*9.8*A2, =0.5*0.5*B2^2, vẽ biểu đồ; kiểm tra đơn vị của 2gh để tìm lỗi AI.",
      "en": "Ss discuss in pairs and calculate PE with the ground, the balcony and the roof as reference levels; they predict the work on the 3 paths; the groups solve Worksheet 4 on a mini-board. Ss write down their predictions; they watch the energy bars as the height and mass change; the groups enter the formulas =0.5*9.8*A2 and =0.5*0.5*B2^2 and draw a chart; they check the unit of 2gh to find the AI's mistake.",
      "noi": [
       [
        "Can potential energy be negative? When?",
        "Thế năng có thể âm không? Khi nào?"
       ],
       [
        "Check the unit. Is it metres per second?",
        "Kiểm tra đơn vị. Có phải mét trên giây không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh đọc kết quả 200 J, 120 J, −100 J; đại diện nhóm trình bày Phiếu 4; lớp chọn đáp án câu hỏi nhanh. Nhóm đọc kết luận “thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu”; giơ biểu đồ; chỉ ra lỗi AI và đáp số đúng.",
      "en": "Ss read out the results 200 J, 120 J and −100 J; group representatives present Worksheet 4; the class chooses the answer to the quick question. The groups read their conclusion “the decrease in potential energy equals the increase in kinetic energy”; they show their charts; they point out the AI's mistake and give the correct answer.",
      "noi": [
       [
        "Read your results, please. Which reference level did you choose?",
        "Đọc kết quả nhé. Em chọn gốc thế năng ở đâu?"
       ],
       [
        "What is your conclusion? Use this sentence: the potential energy decreases and the kinetic energy increases by the same amount.",
        "Kết luận của nhóm là gì? Dùng câu: thế năng giảm và động năng tăng một lượng như nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: Wt = mgh, giá trị phụ thuộc mốc (có thể âm); công của trọng lực chỉ phụ thuộc hiệu độ cao; thế năng bằng công nâng đều vật lên độ cao đó. GV chốt: khi chỉ có trọng lực, lượng tăng động năng bằng lượng giảm thế năng (học kĩ ở Bài 26); số liệu thật hao hụt nhỏ do lực cản – báo cáo trung thực; luôn kiểm chứng kết quả AI bằng công thức và đơn vị.",
      "en": "T concludes: PE = mgh, and its value depends on the reference level (it can be negative); the work done by gravity depends only on the difference in height; PE equals the work done to lift the object steadily to that height. T concludes: when only gravity acts, the increase in kinetic energy equals the decrease in potential energy (studied in detail in Lesson 26); real data show a small loss because of air resistance – report it honestly; always check AI results with formulas and units.",
      "noi": [
       [
        "The work done by gravity does not depend on the path. It depends only on the difference in height.",
        "Công của trọng lực không phụ thuộc đường đi, chỉ phụ thuộc hiệu độ cao."
       ],
       [
        "Always check an AI answer with the formula and the unit.",
        "Luôn kiểm chứng câu trả lời của AI bằng công thức và đơn vị."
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
     19,
     20
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Củng cố khái niệm, công thức động năng, thế năng; vận dụng định lí động năng cho vật trượt, viên đạn.",
     "en": "Practise the KE and PE ideas and formulas; use the work–energy theorem for a sliding block and a bullet."
    },
    "noiDung": {
     "vi": "Trò chơi lật mảnh ghép (7 câu + ô may mắn); bài vật trượt dốc 0,8 m và viên đạn xuyên gỗ.",
     "en": "The mystery-box game (7 questions + a lucky box); the 0.8 m slope and the bullet through wood."
    },
    "sanPham": {
     "vi": "Điểm các đội; lời giải v = 4 m/s; F_c = 8 000 N.",
     "en": "Team scores; answers v = 4 m/s and F_r = 8 000 N."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trò chơi lật mảnh ghép theo 4 đội (slide 19, 6 phút); giao bài 1 cá nhân, bài 2 theo cặp (slide 20).",
      "en": "T runs the mystery-box game with 4 teams (slide 19, 6 minutes); T gives exercise 1 to individual Ss and exercise 2 to pairs (slide 20).",
      "noi": [
       [
        "Now, the mystery boxes! Each team chooses a box.",
        "Bây giờ là hộp quà bí mật! Mỗi đội chọn một hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, bàn 20 giây, trả lời; học sinh giải vào vở, đối chiếu với bạn.",
      "en": "The teams choose boxes, discuss for 20 seconds and answer; Ss solve the exercises in their notebooks and compare with a partner.",
      "noi": [
       [
        "You have twenty seconds. Discuss with your team.",
        "Các em có hai mươi giây. Thảo luận với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời bằng tiếng Anh được 2 điểm; một học sinh lên bảng giải bài 1.",
      "en": "A team answering in English gets 2 points; one S solves exercise 1 on the board.",
      "noi": [
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp (quên đổi g → kg, cm → m; quên dấu âm của công cản). Bài 2 có thể giao về nhà.",
      "en": "T corrects common mistakes (forgetting to convert g to kg and cm to m; forgetting the minus sign of resistive work). Exercise 2 may be set as homework.",
      "noi": [
       [
        "Be careful with units: grams to kilograms, centimetres to metres.",
        "Cẩn thận đơn vị: gam ra kilôgam, xentimét ra mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: máy đóng cọc và tàu lượn (8 phút)",
     "en": "Activity 4. Application: pile drivers and roller coasters (8 min)"
    },
    "slide": [
     21,
     25
    ],
    "tiet": 2,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: STEM teaching (problem solving with the engineering design process). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Phân tích sự thay đổi năng lượng trong đời sống (xích đu, thuỷ điện, an toàn giao thông, vật rơi từ trên cao). Hệ thống kiến thức, thuật ngữ Anh – Việt; kiểm tra nhanh; giao nhiệm vụ về nhà.",
     "en": "Analyse energy changes in everyday life (swings, hydropower, road safety, falling objects). Sum up knowledge and English terms; quick check; give homework."
    },
    "noiDung": {
     "vi": "Các ví dụ thực tế; câu hỏi chậu cây 2 kg rơi từ 15 m. Trò chơi ghép thẻ, Đúng/Sai (phần thêm); phần Ghi nhớ; bài tập về nhà; chào lớp.",
     "en": "Real-life examples; the 2 kg flower pot falling 15 m. Match the cards, true or false (extra); the Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Đáp án 300 J; mỗi học sinh nêu thêm một ví dụ. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà (bảng tính, bài viên đạn, bài ô tô 1,8·10⁵ J).",
     "en": "The answer 300 J; one more example from each student. Game results; homework written down (spreadsheet, bullet problem, car problem 1.8 × 10⁵ J)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu các tình huống (slide 21), yêu cầu học sinh cho thêm một ví dụ bằng tiếng Anh. GV tổ chức ghép thẻ (slide 22) – kiểm tra nhanh 3 từ khoá kinetic energy, gravitational potential energy, reference level của bảng từ vựng; đúng/sai nếu còn giờ (slide 23), chiếu tổng kết (slide 24).",
      "en": "T presents the situations (slide 21) and asks Ss to give one more example in English. T runs the card-matching game (slide 22) – a quick check of the key words kinetic energy, gravitational potential energy and reference level from the vocabulary list; True or false if there is time (slide 23); T shows the summary (slide 24).",
      "noi": [
       [
        "Can you give me one more example of kinetic or potential energy around you?",
        "Em cho thêm một ví dụ về động năng hoặc thế năng quanh em?"
       ],
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, chọn đáp án câu hỏi nhanh. Đội cử bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai trong 15 giây.",
      "en": "Ss discuss in pairs for 1 minute and choose the answer to the quick question. Each team sends a student to match the cards and read the English words aloud; the class shows True/False cards within 15 seconds.",
      "noi": [
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 học sinh nêu ví dụ; lớp nhận xét. Đội nhanh, đúng được khen; học sinh sửa lại câu sai.",
      "en": "2–3 Ss give examples; the class comments. The fastest team with correct answers is praised; Ss correct the false statements.",
      "noi": [
       [
        "Water in a reservoir stores gravitational potential energy. Can you explain why?",
        "Nước trong hồ chứa dự trữ thế năng trọng trường. Em giải thích vì sao?"
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt và giáo dục an toàn: không ném đồ từ trên cao, không chạy quá tốc độ. GV tổng kết Wđ = ½mv², Wt = mgh, định lí động năng; giao bài tập, dặn đọc trước Bài 26; chào lớp (slide 25).",
      "en": "T sums up and gives safety advice: never throw things from a height and never drive too fast. T sums up KE = ½mv², PE = mgh and the work–energy theorem; T gives homework and asks Ss to read Lesson 26 before the next lesson; T says goodbye (slide 25).",
      "noi": [
       [
        "Never throw things from a high place, and never drive too fast.",
        "Không bao giờ ném đồ từ trên cao và không chạy quá tốc độ."
       ],
       [
        "To sum up, K E equals a half m v squared and P E equals m g h.",
        "Tóm lại, động năng bằng ½mv² và thế năng bằng mgh."
       ],
       [
        "Please read Lesson 26 before the next lesson. See you next time.",
        "Đọc trước Bài 26 nhé. Hẹn gặp lại."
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
    "vi": "Chương IV. Năng lượng, công, công suất",
    "en": "Chapter 4. Energy, work and power"
   },
   "tieu": {
    "vi": "Bài 25. Động năng, thế năng",
    "en": "Lesson 25. Kinetic energy and potential energy"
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
      "vi": "Thời lượng: 2 tiết · Tuần 24 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 24 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we learn about two forms of mechanical energy: kinetic energy and potential energy.",
     "Hôm nay ta học hai dạng cơ năng: động năng và thế năng."
    ],
    [
     "Kinetic energy comes from motion. Potential energy comes from position.",
     "Động năng do chuyển động. Thế năng do vị trí."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 25, please.",
     "Các em mở sách đến Bài 25."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "potential energy",
     "/pəˈtenʃl ˈenədʒi/",
     "thế năng"
    ],
    [
     "mechanical energy",
     "/məˈkænɪkl ˈenədʒi/",
     "cơ năng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 24). Tiết 1: kiểm tra bài cũ (vòng quay may mắn), tàu lượn, I. Động năng (phiếu học tập 1, khái niệm, công thức, liên hệ động năng – công, định lí động năng), phiếu học tập 2 (slide 1–11). Tiết 2: II. Thế năng (phiếu học tập 3, công thức Wt = mgh, mốc thế năng, công của lực thế, phiếu học tập 4), góc thí nghiệm (mô phỏng PhET, video thật – phần thêm), khảo sát động năng – thế năng bằng bảng tính, mô phỏng và AI, trò chơi lật mảnh ghép, luyện tập, vận dụng, củng cố (slide 12–25). Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Phát biểu được định nghĩa và nêu được các yếu tố đặc trưng của động năng, thế năng.",
       "en": "State the definitions of kinetic energy and potential energy and the factors they depend on."
      },
      {
       "vi": "Dùng hình ảnh, ví dụ thực tiễn để phân biệt hai dạng năng lượng này.",
       "en": "Use pictures and real examples to tell these two forms of energy apart."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: vận dụng công thức động năng, thế năng cho vật rơi, vật trượt; dùng định lí biến thiên động năng giải bài toán về công và tốc độ; lập kế hoạch tìm hiểu mối quan hệ giữa lượng tăng động năng và lượng giảm thế năng; phân tích sự thay đổi năng lượng trong đời sống.",
      "en": "**Skills**: use the formulas for KE and PE for falling and sliding objects; use the work–energy theorem to find work and speed; plan an investigation of how the gain in KE compares with the loss in PE; analyse energy changes in everyday life."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú liên hệ thực tế (tàu lượn, xích đu); trung thực khi xử lí số liệu; tỉ mỉ khi tính toán, vẽ đồ thị năng lượng.",
      "en": "**Attitudes**: enjoy linking physics to real life (roller coasters, swings); be honest with your data; be careful when you calculate and draw energy graphs."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will calculate kinetic energy and potential energy, and see how one changes into the other.",
     "Ta sẽ tính động năng, thế năng và xem dạng này chuyển thành dạng kia thế nào."
    ]
   ],
   "hoiGV": [
    [
     "A ball is held still on a high shelf. Does it have kinetic energy? Potential energy?",
     "Quả bóng nằm yên trên giá cao. Nó có động năng không? Có thế năng không?",
     "No KE (it is not moving); it has PE (it is high up) – không có động năng, có thế năng."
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
     "work–energy theorem",
     "/wɜːk ˈenədʒi ˈθɪərəm/",
     "định lí động năng"
    ],
    [
     "swing",
     "/swɪŋ/",
     "xích đu"
    ],
    [
     "roller coaster",
     "/ˈrəʊlə ˌkəʊstə(r)/",
     "tàu lượn siêu tốc"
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu, nội dung số từ video mô phỏng (tàu lượn, xích đu): sự thay đổi động năng, thế năng có đúng thực tế không?",
         "en": "Judge data and digital content from simulation videos (roller coasters, swings): are the changes in KE and PE realistic?"
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Tích hợp số liệu thực nghiệm vào biểu đồ số để thấy lượng tăng động năng bằng lượng giảm thế năng.",
         "en": "Put experimental data into digital charts to show that the gain in KE equals the loss in PE."
        }
       ],
       [
        {
         "vi": "5.1.NC1b",
         "en": "5.1.NC1b"
        },
        {
         "vi": "Xử lí lỗi kĩ thuật khi dùng cảm biến hoặc phần mềm thí nghiệm ảo khảo sát vật rơi.",
         "en": "Fix technical problems with sensors or virtual lab software when you study a falling object."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Dùng mô hình mô phỏng để trực quan hoá sự phụ thuộc của năng lượng vào tốc độ, độ cao; dự đoán kết quả va chạm.",
         "en": "Use simulations to see how energy depends on speed and height, and to predict the result of an impact."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Dùng phần mềm mô phỏng (như PhET) khảo sát động năng, thế năng; hiểu cách hệ thống xử lí dữ liệu đầu vào (khối lượng, tốc độ) để dự báo chuyển động.",
         "en": "Use simulation software (such as PhET) to study KE and PE; understand how a system uses input data (mass, speed) to predict motion."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả cấu trúc hệ thống mô phỏng vật lí: dữ liệu toạ độ, tốc độ → mô hình toán học → kết quả hiển thị.",
         "en": "Describe a physics simulation system: position and speed data → mathematical model → display."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today we use a simulation, a spreadsheet and an AI chatbot.",
     "Hôm nay ta dùng mô phỏng, bảng tính và trợ lí AI."
    ],
    [
     "A simulation is only as good as its model. We check it with physics.",
     "Mô phỏng chỉ tốt khi mô hình của nó đúng. Ta kiểm tra bằng vật lí."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever used a PhET simulation?",
     "Em đã dùng mô phỏng PhET bao giờ chưa?",
     "Yes/No – PhET is a free simulation website (trang mô phỏng miễn phí)."
    ]
   ],
   "lenh": [
    [
     "Read the codes. Which activity uses a spreadsheet?",
     "Đọc các mã. Hoạt động nào dùng bảng tính?"
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "input data",
     "/ˈɪnpʊt ˈdeɪtə/",
     "dữ liệu đầu vào"
    ],
    [
     "chart",
     "/tʃɑːt/",
     "biểu đồ"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLd). Thực hiện ở slide 16 (mô phỏng PhET, thí nghiệm thật), slide 17 (khảo sát bằng bảng tính, xử lí lỗi cảm biến) và slide 18 (mô phỏng, AI, đánh giá video)."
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
        "kinetic energy (KE)",
        "động năng",
        "Kinetic energy is the energy an object has because of its motion: KE = ½mv²."
       ],
       [
        "potential energy (PE)",
        "thế năng",
        "Potential energy is the energy an object has stored because of its position."
       ],
       [
        "gravitational potential energy",
        "thế năng trọng trường",
        "The gravitational potential energy of an object at height h above a reference level is PE = mgh."
       ],
       [
        "reference level (datum)",
        "gốc thế năng",
        "Potential energy is measured relative to a chosen reference level, often taken as the ground."
       ],
       [
        "to accelerate from rest",
        "tăng tốc từ trạng thái đứng yên (nghỉ)",
        "The kinetic energy gained by an object is equal to the work done by the force that accelerates it from rest to that speed."
       ],
       [
        "speed squared",
        "bình phương của tốc độ",
        "Kinetic energy depends on speed squared, so doubling an object's speed quadruples its kinetic energy."
       ],
       [
        "elevated position",
        "vị trí ở trên cao",
        "An object in an elevated position has gravitational potential energy relative to the ground below."
       ],
       [
        "to store energy",
        "dự trữ / tích trữ năng lượng",
        "Water held behind a dam stores energy in the form of gravitational potential energy."
       ],
       [
        "reservoir",
        "hồ chứa (nước)",
        "The reservoir of the Hoa Binh hydroelectric plant holds a huge amount of water high above the turbines."
       ],
       [
        "turbine",
        "tua-bin",
        "As water falls from a height, its potential energy is transformed into kinetic energy, which turns the turbine to generate electricity."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Động năng của quả bóng là … jun.”",
       "en": "Useful language: “The kinetic energy of the ball is … joules.”"
      },
      {
       "vi": "Mẫu câu: “Khi tốc độ tăng gấp đôi, động năng tăng gấp bốn.”",
       "en": "Useful language: “When the speed doubles, the kinetic energy becomes four times greater.”"
      },
      {
       "vi": "Mẫu câu: “Lấy mặt đất làm gốc thế năng, thế năng của vật là … jun.”",
       "en": "Useful language: “Taking the ground as the reference level, the potential energy of the object is … joules.”"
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
     "Listen and repeat: kinetic energy, potential energy, gravitational, reservoir, turbine.",
     "Nghe và nhắc lại: kinetic energy, potential energy, gravitational, reservoir, turbine."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “gốc thế năng”?",
     "Từ nào có nghĩa là “gốc thế năng”?",
     "Reference level (datum) – mốc thế năng trong SGK."
    ],
    [
     "If the speed of a car doubles, what happens to its kinetic energy?",
     "Nếu tốc độ ô tô tăng gấp đôi thì động năng thế nào?",
     "It becomes four times greater (tăng gấp bốn)."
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
     "kinetic",
     "/kɪˈnetɪk/",
     "động (năng)"
    ],
    [
     "potential",
     "/pəˈtenʃl/",
     "thế (năng)"
    ],
    [
     "gravitational",
     "/ˌɡrævɪˈteɪʃənl/",
     "(thuộc) trọng trường"
    ],
    [
     "reservoir",
     "/ˈrezəvwɑː(r)/",
     "hồ chứa (nước)"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (kinetic, potential, reservoir); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3 từ khoá (kinetic energy, gravitational potential energy, reference level) bằng trò chơi ghép thẻ (slide 22). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 18 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất. “Reference level (datum) – gốc thế năng” chính là “mốc thế năng” trong SGK (trong bài vẫn gọi là zero level); kí hiệu tiếng Anh KE, PE ứng với Wđ, Wt. Câu ví dụ hồ Hoà Bình đã bỏ con số “khoảng 120 m” của tài liệu vì có thể lớn hơn cột nước thực tế của nhà máy (chưa kiểm chứng được)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao tàu lượn ở chỗ cao nhất lại chậm nhất?",
    "en": "Period 1 · Activity 1. Warm-up: why is a roller coaster slowest at the top?"
   },
   "tieu": {
    "vi": "Vòng quay may mắn: Kiểm tra bài cũ",
    "en": "Lucky wheel: Review of Lesson 23"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Câu 1.** Lực tác dụng càng lớn thì sinh công càng … → **lớn**.",
       "en": "**Question 1.** The bigger the force, the … the work → **bigger**."
      },
      {
       "vi": "**Câu 2.** Độ dịch chuyển theo phương của lực càng lớn thì công thực hiện càng … → **lớn**.",
       "en": "**Question 2.** The bigger the displacement along the force, the … the work → **bigger**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 3.** Thả rơi một hòn sỏi khối lượng 50 g từ độ cao 1,2 m (so với miệng giếng) xuống một giếng sâu 3 m. Công của trọng lực khi sỏi chạm đáy giếng là (g = 10 m/s²)",
       "en": "**Question 3.** A 50 g pebble is dropped from 1.2 m above the top of a well that is 3 m deep. The work done by gravity when it reaches the bottom is (g = 10 m/s²)"
      },
      "chon": [
       {
        "vi": "60 J",
        "en": "60 J"
       },
       {
        "vi": "1,5 J",
        "en": "1.5 J"
       },
       {
        "vi": "21 J",
        "en": "21 J"
       },
       {
        "vi": "2,1 J",
        "en": "2.1 J"
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "h = 1,2 + 3 = 4,2 m; A = mgh = 0,05·10·4,2 = 2,1 J.",
       "en": "h = 1.2 + 3 = 4.2 m; A = mgh = 0.05 × 10 × 4.2 = 2.1 J."
      }
     }
    },
    {
     "p": {
      "vi": "**Câu 4.** Máy bay lên thẳng khối lượng 8·10³ kg, sau 2 phút lên được độ cao 2 000 m (g = 10 m/s²). Công của động cơ khi: a) chuyển động thẳng đều: A = mgh = 8 000·10·2 000 = **1,6·10⁸ J**; b) nhanh dần đều từ nghỉ: a = 2h/t² = 4 000/120² ≈ 0,278 m/s², F = m(g + a) ≈ 82 222 N, A = F·h ≈ **1,64·10⁸ J**.",
      "en": "**Question 4.** An 8 × 10³ kg helicopter rises 2 000 m in 2 minutes (g = 10 m/s²). Work done by the engine: a) at constant speed: A = mgh = 8 000 × 10 × 2 000 = **1.6 × 10⁸ J**; b) speeding up uniformly from rest: a = 2h/t² = 4 000/120² ≈ 0.278 m/s², F = m(g + a) ≈ 82 222 N, A = F·h ≈ **1.64 × 10⁸ J**."
     }
    }
   ],
   "giang": [
    [
     "Let's spin the lucky wheel and review Lesson 23.",
     "Cùng quay vòng quay may mắn để ôn Bài 23."
    ],
    [
     "In question three, the pebble falls one point two metres plus three metres.",
     "Ở câu 3, hòn sỏi rơi 1,2 mét cộng 3 mét."
    ]
   ],
   "hoiGV": [
    [
     "Why is the work bigger when the helicopter speeds up?",
     "Vì sao khi máy bay tăng tốc thì công lớn hơn?",
     "The engine also gives the helicopter kinetic energy (động cơ còn cung cấp động năng)."
    ]
   ],
   "lenh": [
    [
     "Spin the wheel! Which number did you get?",
     "Quay đi! Em được số mấy?"
    ]
   ],
   "tu": [
    [
     "pebble",
     "/ˈpebl/",
     "hòn sỏi"
    ],
    [
     "well",
     "/wel/",
     "cái giếng"
    ],
    [
     "helicopter",
     "/ˈhelɪkɒptə(r)/",
     "máy bay lên thẳng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Vòng quay may mắn – Kiểm tra bài cũ” (4 câu). Câu 3 đáp án D (2,1 J – đã tính lại). Câu 4: PowerPoint chỉ còn “A. 108 (J)” (mất luỹ thừa, mất ý b) → đã tính lại: a) 1,6·10⁸ J; b) 1,644·10⁸ J (giả thiết nhanh dần đều từ nghỉ). Ý b có thể bỏ nếu thiếu giờ. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút) trong tiết 1; slide 3 giảm 2 → 1 phút (slide 1–3 còn 3 phút); tiết 1 từ 40 lên 43 phút (không quá 45 phút), tiết 2 giữ 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao tàu lượn ở chỗ cao nhất lại chậm nhất?",
    "en": "Period 1 · Activity 1. Warm-up: why is a roller coaster slowest at the top?"
   },
   "tieu": {
    "vi": "Hãy mô tả hoạt động của tàu lượn",
    "en": "Describe how a roller coaster works"
   },
   "khoi": [
    {
     "hinh": "vl10-bai25/tau-luon.svg",
     "w": 800,
     "h": 380,
     "alt": "Sơ đồ đường ray tàu lượn: A cao nhất, B thấp nhất, C đỉnh thứ hai",
     "chu": {
      "vi": "Tàu được kéo lên A rồi thả: ở cao thì chậm, ở thấp thì nhanh.",
      "en": "The car is pulled up to A and then released: slow when high, fast when low."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tàu chạy nhanh nhất ở điểm nào?",
       "en": "Where does the car move fastest?"
      },
      "chon": [
       {
        "vi": "B (thấp nhất)",
        "en": "B (the lowest point)"
       },
       {
        "vi": "A (cao nhất)",
        "en": "A (the highest point)"
       },
       {
        "vi": "C",
        "en": "C"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Càng xuống thấp, thế năng giảm, động năng tăng → tốc độ lớn nhất ở B.",
       "en": "Going down, PE decreases and KE increases → the speed is greatest at B."
      }
     }
    }
   ],
   "giang": [
    [
     "A motor pulls the car up to the top. Then the car rolls down by itself.",
     "Động cơ kéo tàu lên đỉnh. Sau đó tàu tự lăn xuống."
    ],
    [
     "When it goes down, it speeds up. When it goes up, it slows down.",
     "Khi đi xuống, tàu nhanh dần. Khi đi lên, tàu chậm dần."
    ],
    [
     "Why? Today we find the answer: energy changes form.",
     "Vì sao? Hôm nay ta tìm câu trả lời: năng lượng chuyển hoá."
    ]
   ],
   "hoiGV": [
    [
     "Why is hill C lower than hill A?",
     "Vì sao đỉnh C thấp hơn đỉnh A?",
     "Some energy is lost to friction and air, so the car cannot go as high (một phần năng lượng mất do ma sát)."
    ]
   ],
   "lenh": [
    [
     "Describe the motion in three sentences.",
     "Mô tả chuyển động trong ba câu."
    ]
   ],
   "tu": [
    [
     "track",
     "/træk/",
     "đường ray"
    ],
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
   "meo": "Theo PowerPoint của thầy, slide “Hãy mô tả hoạt động của tàu lượn” (mở đầu bài). Hình SGK/video bị mất → vẽ lại sơ đồ. Chỉ gợi, chưa giải thích bằng công thức."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao tàu lượn ở chỗ cao nhất lại chậm nhất?",
    "en": "Period 1 · Activity 1. Warm-up: why is a roller coaster slowest at the top?"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: Sóng thần và thiên thạch",
    "en": "Worksheet 1: Tsunamis and meteorites"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi",
        "en": "Question"
       },
       {
        "vi": "Trả lời",
        "en": "Answer"
       }
      ],
      "hang": [
       [
        {
         "vi": "Năng lượng của con sóng tồn tại dưới dạng nào?",
         "en": "What form of energy does a moving wave have?"
        },
        {
         "vi": "**Động năng** (nước đang chuyển động).",
         "en": "**Kinetic energy** (the water is moving)."
        }
       ],
       [
        {
         "vi": "Vì sao sóng thần tàn phá mạnh hơn sóng thường?",
         "en": "Why does a tsunami cause much more damage than a normal wave?"
        },
        {
         "vi": "Khối nước rất lớn, chuyển động nhanh → động năng rất lớn.",
         "en": "A huge mass of water moves fast → a very large kinetic energy."
        }
       ],
       [
        {
         "vi": "Vì sao sóng thần chỉ tàn phá khi xô vào vật cản?",
         "en": "Why does a tsunami only cause damage when it hits something?"
        },
        {
         "vi": "Khi xô vào vật cản, sóng tác dụng lực và sinh công lên vật → động năng lớn cho khả năng sinh công lớn.",
         "en": "When it hits an object, it pushes and does work on it → a large KE means it can do a lot of work."
        }
       ],
       [
        {
         "vi": "Thiên thạch đang bay có năng lượng dạng nào? Vì sao rất lớn?",
         "en": "What energy does a flying meteorite have? Why is it so large?"
        },
        {
         "vi": "Động năng; khối lượng và tốc độ rất lớn so với vật thường gặp.",
         "en": "Kinetic energy; its mass and speed are much larger than those of everyday objects."
        }
       ],
       [
        {
         "vi": "Khi va vào Trái Đất, năng lượng thiên thạch chuyển thành dạng nào?",
         "en": "When it hits the Earth, what does its energy become?"
        },
        {
         "vi": "Nhiệt năng, quang năng, năng lượng âm, động năng của đất đá văng ra (tạo hố).",
         "en": "Thermal energy, light, sound, and kinetic energy of flying rocks (making a crater)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Moving things have kinetic energy.",
     "Vật đang chuyển động có động năng."
    ],
    [
     "A tsunami is very dangerous because a huge mass of water moves very fast.",
     "Sóng thần rất nguy hiểm vì một khối nước khổng lồ chuyển động rất nhanh."
    ],
    [
     "Kinetic energy depends on mass and speed.",
     "Động năng phụ thuộc khối lượng và tốc độ."
    ]
   ],
   "hoiGV": [
    [
     "Which two quantities make kinetic energy large?",
     "Hai đại lượng nào làm động năng lớn?",
     "Mass and speed (khối lượng và tốc độ)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Answer the questions on Worksheet 1.",
     "Làm việc nhóm bốn bạn. Trả lời Phiếu học tập số 1."
    ]
   ],
   "tu": [
    [
     "tsunami",
     "/tsuːˈnɑːmi/",
     "sóng thần"
    ],
    [
     "meteorite",
     "/ˈmiːtiəraɪt/",
     "thiên thạch"
    ],
    [
     "crater",
     "/ˈkreɪtə(r)/",
     "hố va chạm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 1” câu 2, 3 (Hình 25.1 sóng thần, Hình 25.2 thiên thạch – hình bị mất, cho học sinh xem SGK). Câu 3 ý cuối: PowerPoint ghi “động năng, nhiệt năng, quang năng”; bổ sung năng lượng âm."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao tàu lượn ở chỗ cao nhất lại chậm nhất?",
    "en": "Period 1 · Activity 1. Warm-up: why is a roller coaster slowest at the top?"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: Lướt sóng và mũi tên",
    "en": "Worksheet 1: Surfing and an arrow"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 4.** Sóng đổ vào bờ sinh công, có thể xô đổ các vật trên bờ, nhưng người lướt sóng không bị xô ngã. Tại sao?",
      "en": "**Question 4.** A wave reaching the shore does work and can knock things over, but a surfer is not knocked over. Why?"
     }
    },
    {
     "p": {
      "vi": "→ Người lướt sóng chuyển động **cùng với sóng**, nên tốc độ của nước so với người nhỏ, sóng ít sinh công lên người. Người ngả về sau, đạp ván nghiêng với mặt nước; nước tác dụng phản lực lên ván (định luật III Newton) đỡ người không chìm.",
      "en": "→ The surfer moves **with the wave**, so the water's speed relative to the surfer is small and the wave does little work on the surfer. The surfer leans back and pushes the board at an angle to the water; the water pushes back on the board (Newton's third law) and holds the surfer up."
     }
    },
    {
     "p": {
      "vi": "**Câu 5.** Một mũi tên nặng 48 g đang chuyển động với tốc độ 10 m/s. Tính động năng của mũi tên.",
      "en": "**Question 5.** A 48 g arrow moves at 10 m/s. Find its kinetic energy."
     }
    },
    {
     "p": {
      "vi": "→ m = 48 g = 0,048 kg; Wđ = ½mv² = ½·0,048·10² = **2,4 J**.",
      "en": "→ m = 48 g = 0.048 kg; KE = ½mv² = ½ × 0.048 × 10² = **2.4 J**."
     }
    }
   ],
   "giang": [
    [
     "The surfer moves together with the wave, so the wave does not push the surfer over.",
     "Người lướt sóng chuyển động cùng sóng nên sóng không xô ngã người."
    ],
    [
     "For the arrow, change grams to kilograms first.",
     "Với mũi tên, trước hết đổi gam ra ki-lô-gam."
    ]
   ],
   "hoiGV": [
    [
     "If the arrow is twice as fast, what happens to its kinetic energy?",
     "Nếu mũi tên nhanh gấp đôi thì động năng thế nào?",
     "It becomes four times bigger: 9.6 J (tăng 4 lần)."
    ]
   ],
   "lenh": [
    [
     "Calculate the kinetic energy of the arrow.",
     "Tính động năng của mũi tên."
    ]
   ],
   "tu": [
    [
     "surfer",
     "/ˈsɜːfə(r)/",
     "người lướt sóng"
    ],
    [
     "arrow",
     "/ˈærəʊ/",
     "mũi tên"
    ],
    [
     "relative",
     "/ˈrelətɪv/",
     "tương đối (so với)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 1” câu 4, 5. Câu 4: đáp án PowerPoint chỉ giải thích bằng định luật III (phản lực đỡ người); đã bổ sung ý chính về chuyển động cùng sóng – thầy/cô xem lại. Câu 5 đã tính lại: 2,4 J. Công thức chính thức ở slide sau; có thể làm câu 5 sau slide 9."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khái niệm động năng",
    "en": "Period 1 · Activity 2.1. Kinetic energy"
   },
   "tieu": {
    "vi": "1. Khái niệm động năng",
    "en": "1. Kinetic energy"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Động năng** của một vật là năng lượng mà vật có được do chuyển động.",
       "en": "The **kinetic energy** of an object is the energy it has because it is moving."
      },
      {
       "vi": "**Wđ = ½·m·v²**   (m: kg; v: m/s; Wđ: J)",
       "en": "**KE = ½·m·v²**   (m: kg; v: m/s; KE: J)"
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Động năng là đại lượng vô hướng, **không âm** (Wđ ≥ 0); đơn vị jun (J) = kg·m²/s².",
       "en": "KE is a scalar and is **never negative** (KE ≥ 0); unit: joule (J) = kg·m²/s²."
      },
      {
       "vi": "Wđ tỉ lệ với m và với **bình phương** tốc độ: v tăng 2 lần → Wđ tăng 4 lần.",
       "en": "KE is proportional to m and to the **square** of the speed: double v → four times the KE."
      },
      {
       "vi": "Tốc độ phụ thuộc hệ quy chiếu nên động năng cũng phụ thuộc hệ quy chiếu (thường chọn mặt đất).",
       "en": "Speed depends on the frame of reference, so KE does too (we usually use the ground)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Xe máy 100 kg chạy 10 m/s. Động năng của xe là",
       "en": "A 100 kg motorbike moves at 10 m/s. Its kinetic energy is"
      },
      "chon": [
       {
        "vi": "5 000 J",
        "en": "5 000 J"
       },
       {
        "vi": "1 000 J",
        "en": "1 000 J"
       },
       {
        "vi": "10 000 J",
        "en": "10 000 J"
       },
       {
        "vi": "500 J",
        "en": "500 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Wđ = ½·100·10² = 5 000 J.",
       "en": "KE = ½ × 100 × 10² = 5 000 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Kinetic energy is the energy of motion.",
     "Động năng là năng lượng của chuyển động."
    ],
    [
     "KE equals one half m v squared.",
     "Động năng bằng một phần hai m v bình phương."
    ],
    [
     "If the speed doubles, the kinetic energy becomes four times bigger.",
     "Nếu tốc độ tăng gấp đôi, động năng tăng gấp bốn."
    ]
   ],
   "hoiGV": [
    [
     "Can kinetic energy be negative? Why?",
     "Động năng có thể âm không? Vì sao?",
     "No – m > 0 and v² ≥ 0 (không, vì m > 0, v² ≥ 0)."
    ],
    [
     "Why is speeding very dangerous?",
     "Vì sao chạy quá tốc độ rất nguy hiểm?",
     "KE grows with v²; a crash releases much more energy (động năng tăng theo v²)."
    ]
   ],
   "lenh": [
    [
     "Copy the formula and read it aloud.",
     "Chép công thức và đọc to."
    ]
   ],
   "tu": [
    [
     "square",
     "/skweə(r)/",
     "bình phương"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ"
    ],
    [
     "frame of reference",
     "/freɪm əv ˈrefrəns/",
     "hệ quy chiếu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “1. Khái niệm động năng” (năng lượng vật có do chuyển động; nhận xét: vô hướng, đơn vị J). PowerPoint ghi “luôn dương” – chính xác là không âm (Wđ ≥ 0, bằng 0 khi vật đứng yên), khớp đáp án B trò chơi lật mảnh ghép. Công thức bị mất khi đọc, viết lại theo SGK."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Liên hệ giữa động năng và công của lực",
    "en": "Period 1 · Activity 2.2. Kinetic energy and work done by a force"
   },
   "tieu": {
    "vi": "2. Liên hệ giữa động năng và công của lực",
    "en": "2. Kinetic energy and work"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Vật ban đầu đứng yên, chịu lực F không đổi cùng hướng chuyển động: a = F/m, v² = 2as → A = F·s = m·a·s = ½mv².",
          "en": "An object starts at rest; a constant force F acts in the direction of motion: a = F/m, v² = 2as → A = F·s = m·a·s = ½mv²."
         },
         {
          "vi": "→ Nếu ban đầu vật đứng yên: **Wđ = A** (động năng bằng công của lực tác dụng).",
          "en": "→ If the object starts at rest: **KE = A** (the KE equals the work done by the force)."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "**Định lí động năng:** A = Wđ₂ − Wđ₁ = ½mv₂² − ½mv₁². Công dương → động năng tăng; công âm → động năng giảm.",
          "en": "**Work–energy theorem:** A = KE₂ − KE₁ = ½mv₂² − ½mv₁². Positive work → KE increases; negative work → KE decreases."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai25/phanh-xe.svg",
        "w": 560,
        "h": 360,
        "alt": "Xe 1 000 kg đang chạy 20 m/s phanh, dừng sau 40 m",
        "chu": {
         "vi": "Phanh xe: m = 1 000 kg, v₀ = 20 m/s, dừng sau 40 m.",
         "en": "Braking: m = 1 000 kg, v₀ = 20 m/s, stops after 40 m."
        }
       },
       {
        "p": {
         "vi": "A_phanh = 0 − ½·1 000·20² = −200 000 J → F_phanh = 200 000 : 40 = **5 000 N**.",
         "en": "A_brake = 0 − ½ × 1 000 × 20² = −200 000 J → F_brake = 200 000 ÷ 40 = **5 000 N**."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cùng lực phanh, xe chạy nhanh gấp đôi (40 m/s) thì quãng đường phanh là",
       "en": "With the same braking force, the car moves twice as fast (40 m/s). The braking distance is"
      },
      "chon": [
       {
        "vi": "160 m",
        "en": "160 m"
       },
       {
        "vi": "80 m",
        "en": "80 m"
       },
       {
        "vi": "40 m",
        "en": "40 m"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Wđ tăng 4 lần → công cản cần lớn gấp 4 → s = 4·40 = 160 m.",
       "en": "KE is four times bigger → four times more work is needed → s = 4 × 40 = 160 m."
      }
     }
    }
   ],
   "giang": [
    [
     "If an object starts at rest, its kinetic energy equals the work done on it.",
     "Nếu vật bắt đầu từ trạng thái nghỉ, động năng bằng công của lực tác dụng lên nó."
    ],
    [
     "In general, the work done equals the change in kinetic energy.",
     "Tổng quát, công bằng độ biến thiên động năng."
    ],
    [
     "Brakes do negative work, so the car's kinetic energy decreases.",
     "Phanh sinh công âm nên động năng của xe giảm."
    ]
   ],
   "hoiGV": [
    [
     "Where does the car's kinetic energy go when it brakes?",
     "Khi phanh, động năng của xe đi đâu?",
     "It becomes thermal energy in the brakes and tyres (thành nhiệt năng ở phanh, lốp)."
    ],
    [
     "Why must drivers keep a bigger distance at high speed?",
     "Vì sao chạy nhanh phải giữ khoảng cách lớn hơn?",
     "Braking distance grows with v² (quãng đường phanh tăng theo v²)."
    ]
   ],
   "lenh": [
    [
     "Follow the steps on the board and derive the formula with me.",
     "Theo dõi bảng và cùng suy ra công thức."
    ]
   ],
   "tu": [
    [
     "brake",
     "/breɪk/",
     "phanh"
    ],
    [
     "braking distance",
     "/ˈbreɪkɪŋ ˈdɪstəns/",
     "quãng đường phanh"
    ],
    [
     "change in",
     "/tʃeɪndʒ ɪn/",
     "độ biến thiên"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “2. Liên hệ giữa động năng và công của lực” (ban đầu đứng yên: Wđ = A). Định lí biến thiên động năng bổ sung theo Phụ lục I (“sử dụng định lí biến thiên động năng để giải các bài toán về công và tốc độ”). Hình: bản sao song ngữ của hình trang bài học; đã tính lại: ½·1 000·400 = 200 000 J; 200 000/40 = 5 000 N."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Liên hệ giữa động năng và công của lực",
    "en": "Period 1 · Activity 2.2. Kinetic energy and work done by a force"
   },
   "tieu": {
    "vi": "Phiếu học tập số 2: Quả bóng chạm sàn",
    "en": "Worksheet 2: A ball hits the floor"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thả một quả bóng từ độ cao h xuống sàn nhà. Ngay khi chạm sàn, động năng của bóng chuyển hoá thành những dạng năng lượng nào?",
      "en": "A ball is dropped from a height h onto the floor. Just as it hits the floor, what does its kinetic energy change into?"
     }
    },
    {
     "p": {
      "vi": "→ Bóng bị nén, biến dạng: động năng → **thế năng đàn hồi** (sau đó bóng bật lên, thế năng đàn hồi lại thành động năng); một phần thành **nhiệt năng** và **năng lượng âm** (tiếng “bộp”).",
      "en": "→ The ball is squashed: KE → **elastic potential energy** (then the ball bounces up and this changes back into KE); part becomes **thermal energy** and **sound energy** (the “bang”)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dạng thế năng nào xuất hiện khi quả bóng bị nén lại?",
       "en": "Which kind of potential energy appears when the ball is squashed?"
      },
      "chon": [
       {
        "vi": "Thế năng đàn hồi",
        "en": "Elastic potential energy"
       },
       {
        "vi": "Thế năng trọng trường",
        "en": "Gravitational potential energy"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vật biến dạng đàn hồi có thế năng đàn hồi.",
       "en": "An object that is elastically deformed has elastic potential energy."
      }
     }
    }
   ],
   "giang": [
    [
     "When the ball is squashed, it stores elastic potential energy.",
     "Khi quả bóng bị nén, nó dự trữ thế năng đàn hồi."
    ],
    [
     "Next, we study potential energy.",
     "Tiếp theo, ta học về thế năng."
    ]
   ],
   "hoiGV": [
    [
     "Why does the ball bounce back up?",
     "Vì sao bóng nảy lên?",
     "Elastic PE changes back into KE (thế năng đàn hồi chuyển lại thành động năng)."
    ]
   ],
   "lenh": [
    [
     "Drop a ball on your desk and listen. Then discuss in pairs.",
     "Thả một quả bóng xuống bàn và lắng nghe. Sau đó thảo luận theo cặp."
    ]
   ],
   "tu": [
    [
     "elastic potential energy",
     "/ɪˈlæstɪk pəˈtenʃl ˈenədʒi/",
     "thế năng đàn hồi"
    ],
    [
     "squash",
     "/skwɒʃ/",
     "nén, ép bẹp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 2” câu 1 – chuyển tiếp sang II. Thế năng. Đáp án PowerPoint ghi “động năng chuyển hoá thành thế năng” → ghi rõ là thế năng đàn hồi, kèm nhiệt năng, năng lượng âm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Liên hệ giữa động năng và công của lực",
    "en": "Period 1 · Activity 2.2. Kinetic energy and work done by a force"
   },
   "tieu": {
    "vi": "Phiếu học tập số 3: Máy đóng cọc và cuốn sách trên giá",
    "en": "Worksheet 3: A pile driver and a book on a shelf"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 2.** Máy đóng cọc: búa máy được nâng lên một độ cao rồi thả rơi xuống cọc.",
      "en": "**Question 2.** A pile driver: the hammer is lifted to a height and then dropped onto a post."
     }
    },
    {
     "ds": [
      {
       "vi": "a) Ở trên cao, búa có **thế năng** (trọng trường); năng lượng này có được do máy đã **thực hiện công nâng búa lên**.",
       "en": "a) High up, the hammer has (gravitational) **potential energy**; it comes from the **work done by the machine to lift it**."
      },
      {
       "vi": "b) Khi rơi: thế năng → động năng.",
       "en": "b) While falling: PE → KE."
      },
      {
       "vi": "c) Chạm cọc: búa sinh công đóng cọc ngập vào đất.",
       "en": "c) Hitting the post: the hammer does work and drives the post into the ground."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu 3.** Cuốn sách trên giá: độ cao so với sàn lớn hơn độ cao so với mặt bàn → thế năng khi chọn mốc ở sàn **lớn hơn** khi chọn mốc ở mặt bàn.",
      "en": "**Question 3.** A book on a shelf: its height above the floor is bigger than its height above the table → its PE with the floor as zero level is **bigger** than with the table as zero level."
     }
    }
   ],
   "giang": [
    [
     "A machine does work to lift the hammer. The hammer stores this energy as potential energy.",
     "Máy thực hiện công nâng búa. Búa dự trữ năng lượng này dưới dạng thế năng."
    ],
    [
     "The value of potential energy depends on where we put the zero level.",
     "Giá trị thế năng phụ thuộc vào vị trí ta chọn làm mốc."
    ]
   ],
   "hoiGV": [
    [
     "Why is the hammer lifted high before it is dropped?",
     "Vì sao búa được nâng thật cao rồi mới thả?",
     "Higher → more PE → more KE → more work on the post (cao hơn → thế năng lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs for two minutes.",
     "Thảo luận theo cặp trong hai phút."
    ]
   ],
   "tu": [
    [
     "pile driver",
     "/paɪl ˈdraɪvə(r)/",
     "máy đóng cọc"
    ],
    [
     "zero level",
     "/ˈzɪərəʊ ˈlevl/",
     "mốc thế năng"
    ],
    [
     "shelf",
     "/ʃelf/",
     "giá sách"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 3” câu 2 (Hình 25.3 máy đóng cọc) và câu 3 (Hình 25.5 sách trên giá). Câu 2a: PowerPoint ghi năng lượng “có được là do việc chọn mốc tính độ cao” → đã sửa: do máy thực hiện công nâng búa; mốc chỉ quyết định giá trị thế năng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Thế năng trọng trường",
    "en": "Period 2 · Activity 2.3. Gravitational potential energy"
   },
   "tieu": {
    "vi": "1. Thế năng trọng trường",
    "en": "1. Gravitational potential energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Vật ở độ cao h so với mặt đất lưu trữ năng lượng dạng **thế năng**. Thế năng liên quan đến trọng lực nên gọi là **thế năng trọng trường**.",
          "en": "An object at a height h above the ground stores energy as **potential energy**. Because it is linked to gravity, we call it **gravitational potential energy**."
         },
         {
          "vi": "**Wt = P·h = m·g·h**   (đơn vị J)",
          "en": "**PE = m·g·h**   (unit: J; mg is the weight)"
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "h: độ cao so với **mốc thế năng** (thường chọn mặt đất, Wt = 0).",
          "en": "h: the height above the **zero level** (usually the ground, where PE = 0)."
         },
         {
          "vi": "Giá trị Wt phụ thuộc cách chọn mốc; vật ở dưới mốc thì Wt < 0.",
          "en": "The value of PE depends on the zero level; below the zero level, PE < 0."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai25/moc-the-nang.svg",
        "w": 560,
        "h": 540,
        "alt": "Vật 2 kg ở độ cao 10 m với ba mốc thế năng: mặt đất, ban công 4 m, nóc nhà 15 m",
        "chu": {
         "vi": "m = 2 kg ở độ cao 10 m: mốc đất Wt = 200 J; mốc ban công (4 m) 120 J; mốc nóc nhà (15 m) −100 J.",
         "en": "m = 2 kg at 10 m: ground as zero PE = 200 J; balcony (4 m) 120 J; roof (15 m) −100 J."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật 3 kg ở độ cao 5 m so với mặt đất (g = 10 m/s², mốc tại mặt đất). Thế năng là",
       "en": "A 3 kg object is 5 m above the ground (g = 10 m/s², zero level at the ground). Its PE is"
      },
      "chon": [
       {
        "vi": "150 J",
        "en": "150 J"
       },
       {
        "vi": "15 J",
        "en": "15 J"
       },
       {
        "vi": "1 500 J",
        "en": "1 500 J"
       },
       {
        "vi": "30 J",
        "en": "30 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Wt = 3·10·5 = 150 J.",
       "en": "PE = 3 × 10 × 5 = 150 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Potential energy is the energy of position.",
     "Thế năng là năng lượng do vị trí."
    ],
    [
     "PE equals m g h. h is the height above the zero level.",
     "Thế năng bằng m g h. h là độ cao so với mốc."
    ],
    [
     "If we change the zero level, the value of potential energy changes.",
     "Nếu đổi mốc, giá trị thế năng thay đổi."
    ]
   ],
   "hoiGV": [
    [
     "Can potential energy be negative?",
     "Thế năng có thể âm không?",
     "Yes – when the object is below the zero level (có, khi vật ở dưới mốc)."
    ],
    [
     "Does PE depend on the object's speed?",
     "Thế năng có phụ thuộc tốc độ của vật không?",
     "No – only on m, g and h (không)."
    ]
   ],
   "lenh": [
    [
     "Choose the zero level first, then calculate.",
     "Chọn mốc trước, rồi tính."
    ]
   ],
   "tu": [
    [
     "gravitational potential energy",
     "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/",
     "thế năng trọng trường"
    ],
    [
     "height",
     "/haɪt/",
     "độ cao"
    ],
    [
     "balcony",
     "/ˈbælkəni/",
     "ban công"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “II. 1. Khái niệm thế năng trọng trường” (Wt = P.h = mgh; lưu ý độ lớn thế năng phụ thuộc việc chọn mốc). Hình: bản sao song ngữ của hình trang bài học (2·10·10 = 200 J; 2·10·6 = 120 J; 2·10·(−5) = −100 J). SGK viết Wt = P·h = mgh; một số tài liệu viết mgz (z là độ cao) – hộp quà số 6 dùng cách viết này."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Liên hệ giữa thế năng và công của lực thế",
    "en": "Period 2 · Activity 2.4. Potential energy and work done by a conservative force"
   },
   "tieu": {
    "vi": "2. Liên hệ giữa thế năng và công",
    "en": "2. Potential energy and work"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Thế năng của vật ở độ cao h có độ lớn bằng công của lực dùng để **nâng đều** vật lên độ cao đó: **A = Wt = mgh**.",
          "en": "The PE of an object at height h equals the work done to **lift it steadily** to that height: **A = PE = mgh**."
         },
         {
          "vi": "Công của trọng lực khi vật đi từ độ cao h₁ xuống h₂: **A_P = mgh₁ − mgh₂ = Wt₁ − Wt₂** – chỉ phụ thuộc vị trí đầu, cuối, **không phụ thuộc đường đi**.",
          "en": "Work done by gravity from height h₁ to h₂: **A_g = mgh₁ − mgh₂ = PE₁ − PE₂**. It depends only on the start and end positions, **not on the path**."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai25/cong-trong-luc.svg",
        "w": 560,
        "h": 380,
        "alt": "Ba đường đi khác nhau từ cùng độ cao h xuống mặt đất: rơi thẳng, máng cong, đường gấp khúc",
        "chu": {
         "vi": "Ba đường đi khác nhau, cùng hiệu độ cao h → công của trọng lực bằng nhau: A = mgh.",
         "en": "Three different paths, the same drop in height h → the same work done by gravity: A = mgh."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai viên bi giống nhau từ cùng độ cao: một rơi thẳng, một lăn theo máng cong xuống đất. Công của trọng lực",
       "en": "Two identical marbles start at the same height: one falls straight down, one rolls down a curved track to the ground. The work done by gravity is"
      },
      "chon": [
       {
        "vi": "bằng nhau",
        "en": "the same"
       },
       {
        "vi": "lớn hơn với máng cong",
        "en": "bigger on the curved track"
       },
       {
        "vi": "lớn hơn khi rơi thẳng",
        "en": "bigger for the straight fall"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Công của trọng lực chỉ phụ thuộc hiệu độ cao, không phụ thuộc đường đi.",
       "en": "The work done by gravity depends only on the change in height, not on the path."
      }
     }
    }
   ],
   "giang": [
    [
     "To lift an object steadily, the work we do is stored as potential energy.",
     "Khi nâng đều một vật, công ta thực hiện được dự trữ dưới dạng thế năng."
    ],
    [
     "The work done by gravity does not depend on the path. It only depends on the heights.",
     "Công của trọng lực không phụ thuộc đường đi, chỉ phụ thuộc độ cao."
    ]
   ],
   "hoiGV": [
    [
     "When an object falls, is the work done by gravity positive or negative?",
     "Khi vật rơi xuống, công của trọng lực dương hay âm?",
     "Positive, and PE decreases (dương, thế năng giảm)."
    ],
    [
     "Look at paths 1, 2 and 3. On which path does gravity do the most work?",
     "Nhìn ba đường 1, 2, 3. Trên đường nào trọng lực sinh công lớn nhất?",
     "The same on all three: A = mgh (bằng nhau)."
    ]
   ],
   "lenh": [
    [
     "Point to the start and the end of each path.",
     "Chỉ điểm đầu và điểm cuối của mỗi đường đi."
    ]
   ],
   "tu": [
    [
     "conservative force",
     "/kənˈsɜːvətɪv fɔːs/",
     "lực thế"
    ],
    [
     "path",
     "/pɑːθ/",
     "đường đi"
    ],
    [
     "steadily",
     "/ˈstedəli/",
     "đều"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “II. 2. Liên hệ giữa thế năng và công của lực thế” (A_thế = Wt; công của lực thế không phụ thuộc quãng đường, chỉ phụ thuộc chênh lệch độ cao). Hình tự vẽ (minh hoạ): chỉ vào từng đường 1, 2, 3, hỏi lớp công nào lớn nhất trước khi chốt. Tiếng Anh: A_g = work done by gravity (tiếng Việt A_P)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Liên hệ giữa thế năng và công của lực thế",
    "en": "Period 2 · Activity 2.4. Potential energy and work done by a conservative force"
   },
   "tieu": {
    "vi": "Phiếu học tập số 4: Cần cẩu và mặt phẳng nghiêng",
    "en": "Worksheet 4: A crane and a ramp"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 1.** Cần cẩu đưa khối vật liệu 500 kg từ A (mặt đất) lên B ở độ cao 40 m (Hình 25.6), g = 9,8 m/s². Tính thế năng tại B và công cần cẩu đã thực hiện.",
         "en": "**Question 1.** A crane lifts 500 kg of building material from A (on the ground) to B, 40 m high (Figure 25.6), g = 9.8 m/s². Find the PE at B and the work done by the crane."
        }
       },
       {
        "ds": [
         {
          "vi": "Chọn mốc thế năng tại A.",
          "en": "Take A as the zero level."
         },
         {
          "vi": "Wt(B) = mgh = 500·9,8·40 = **1,96·10⁵ J**.",
          "en": "PE at B = mgh = 500 × 9.8 × 40 = **1.96 × 10⁵ J**."
         },
         {
          "vi": "Công tối thiểu (nâng đều): A = Wt = **1,96·10⁵ J**.",
          "en": "Minimum work (lifting steadily): A = PE = **1.96 × 10⁵ J**."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu 2.** Chứng minh có thể dùng mặt phẳng nghiêng dài l, cao h (không ma sát) để đưa vật lên với lực nhỏ hơn trọng lượng P.",
         "en": "**Question 2.** Show that a frictionless ramp of length l and height h lets us raise an object with a force smaller than its weight P."
        }
       },
       {
        "hinh": "vl10-bai25/mat-phang-nghieng.svg",
        "w": 560,
        "h": 340,
        "alt": "Kéo vật lên mặt phẳng nghiêng dài l, cao h bằng lực F song song mặt nghiêng",
        "chu": {
         "vi": "Kéo đều vật lên dốc: F·l = P·h.",
         "en": "Pulling the object steadily up the ramp: F·l = P·h."
        }
       },
       {
        "ds": [
         {
          "vi": "Công của lực kéo: A_F = F·l; thế năng vật nhận được: Wt = P·h.",
          "en": "Work done by the pulling force: A_F = F·l. PE gained: PE = P·h."
         },
         {
          "vi": "F·l = P·h, mà l > h ⇒ **F < P**.",
          "en": "F·l = P·h, and l > h ⇒ **F < P**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The crane does work, and the material gains the same amount of potential energy.",
     "Cần cẩu thực hiện công, khối vật liệu nhận được lượng thế năng bằng đúng công đó."
    ],
    [
     "On a ramp, the distance is longer, so the force is smaller.",
     "Trên mặt phẳng nghiêng, quãng đường dài hơn nên lực nhỏ hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why do we choose the zero level at A?",
     "Vì sao chọn mốc thế năng tại A?",
     "Then PE at A is zero and the calculation is simple (Wt tại A bằng 0, dễ tính)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Group 1 and 2: Question 1. Group 3 and 4: Question 2.",
     "Làm nhóm. Nhóm 1, 2: câu 1. Nhóm 3, 4: câu 2."
    ]
   ],
   "tu": [
    [
     "building material",
     "/ˈbɪldɪŋ məˈtɪəriəl/",
     "vật liệu xây dựng"
    ],
    [
     "ramp",
     "/ræmp/",
     "mặt phẳng nghiêng"
    ],
    [
     "prove",
     "/pruːv/",
     "chứng minh"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 4” (cần cẩu 500 kg, h = 40 m, g = 9,8 → 1,96·10⁵ J – đã tính lại; mặt phẳng nghiêng Hình 25.7). Độ cao 40 m lấy theo lời giải PowerPoint (Hình 25.6 bị mất), khớp lời giải SGK trên vietjack.com (Wt = 196 000 J). Hình mặt phẳng nghiêng tự vẽ (minh hoạ cho Hình 25.7); tiếng Anh dùng P cho trọng lượng cho khớp tiếng Việt."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Liên hệ giữa thế năng và công của lực thế",
    "en": "Period 2 · Activity 2.4. Potential energy and work done by a conservative force"
   },
   "tieu": {
    "vi": "Động năng, thế năng phụ thuộc vào gì? Mô phỏng và thí nghiệm thật",
    "en": "What do KE and PE depend on? A simulation and a real experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Công viên trượt ván – năng lượng (PhET)",
          "en": "Energy Skate Park: Basics (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Energy Skate Park: Basics”",
         "ds": [
          {
           "vi": "Mở màn hình Intro, chọn đường trượt hình chữ U, bật Bar Graph (biểu đồ cột) và Speed (tốc độ).",
           "en": "Open the Intro screen. Choose the U-shaped track. Turn on Bar Graph and Speed."
          },
          {
           "vi": "Thả người trượt ở độ cao thấp, rồi ở độ cao gấp đôi. Dự đoán: ở đáy, động năng tăng thế nào?",
           "en": "Release the skater from a low point, then from twice the height. Predict: how does the KE at the bottom change?"
          },
          {
           "vi": "Quan sát cột PE ở đỉnh và cột KE ở đáy: thế năng giảm bao nhiêu thì động năng tăng bấy nhiêu.",
           "en": "Watch the PE bar at the top and the KE bar at the bottom: the PE lost equals the KE gained."
          },
          {
           "vi": "Kéo thanh Mass sang lớn hơn, thả lại ở cùng độ cao: thế năng ở đỉnh và động năng ở đáy đều lớn hơn.",
           "en": "Move the Mass slider to a bigger mass and release from the same height: the PE at the top and the KE at the bottom are both bigger."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bóng lăn từ máng nghiêng đẩy cốc (thí nghiệm thật)",
          "en": "A ball rolls down a ramp and pushes a cup (real experiment)"
         },
         "yt": "Hqfg7eDzXt8",
         "nguon": "YouTube – kênh Homemade Science with Bruce Yeany, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Potential Kinetic Energy Investigation /// Homemade Science with Bruce Yeany”",
         "ds": [
          {
           "vi": "Trước khi xem: thả bóng ở vị trí cao hơn trên máng thì cốc bị đẩy xa hơn hay gần hơn?",
           "en": "Before watching: if the ball starts higher on the ramp, will the cup move farther or less far?"
          },
          {
           "vi": "Quan sát: bóng có thế năng lớn hơn → ở chân máng có động năng lớn hơn → đẩy cốc đi xa hơn.",
           "en": "Watch: more PE at the start → more KE at the bottom → the cup moves farther."
          },
          {
           "vi": "Giải thích bằng định lí động năng: động năng của bóng bằng công thắng ma sát khi đẩy cốc.",
           "en": "Explain with the work–energy theorem: the ball's KE does work against friction as it pushes the cup."
          }
         ],
         "ghi": {
          "vi": "Làm lại ở lớp: thước có rãnh kê nghiêng, viên bi, cốc giấy cắt một khe; đo quãng đường cốc trượt.",
          "en": "Repeat it in class: a grooved ruler as a ramp, a marble and a paper cup with a slot; measure how far the cup slides."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Bóng lăn từ máng nghiêng đẩy cốc (thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: A ball rolls down a ramp and pushes a cup (real experiment)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/Hqfg7eDzXt8",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video Hqfg7eDzXt8 có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's see how kinetic energy and potential energy change, first in a simulation, then in a real experiment.",
     "Cùng xem động năng và thế năng thay đổi thế nào, trước hết bằng mô phỏng, sau đó bằng thí nghiệm thật."
    ],
    [
     "The higher the skater starts, the more potential energy he or she has.",
     "Người trượt xuất phát càng cao thì thế năng càng lớn."
    ],
    [
     "At the bottom, this potential energy has become kinetic energy.",
     "Ở đáy, thế năng này đã chuyển thành động năng."
    ],
    [
     "In the video, a ball with more energy pushes the cup farther.",
     "Trong video, quả bóng có năng lượng lớn hơn đẩy cốc đi xa hơn."
    ]
   ],
   "hoiGV": [
    [
     "If we release the skater from twice the height, what happens to the KE at the bottom?",
     "Thả người trượt từ độ cao gấp đôi thì động năng ở đáy thế nào?",
     "It doubles, because the PE lost doubles: KE = mgh (tăng gấp đôi)."
    ],
    [
     "Why does a heavier skater have more KE at the bottom?",
     "Vì sao người trượt nặng hơn có động năng ở đáy lớn hơn?",
     "PE = mgh is bigger, so more PE changes into KE (thế năng ban đầu lớn hơn)."
    ],
    [
     "Why does the cup stop in the end?",
     "Vì sao cuối cùng cốc dừng lại?",
     "Friction does negative work and takes away the KE (ma sát sinh công âm)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Change only one thing at a time: the height or the mass.",
     "Mỗi lần chỉ thay đổi một yếu tố: độ cao hoặc khối lượng."
    ]
   ],
   "tu": [
    [
     "bar graph",
     "/bɑː ɡrɑːf/",
     "biểu đồ cột"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả"
    ],
    [
     "skater",
     "/ˈskeɪtə(r)/",
     "người trượt ván"
    ],
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ]
   ],
   "meo": "Slide thêm (Phụ lục I: dùng hình ảnh, ví dụ thực tiễn phân biệt động năng – thế năng; lập kế hoạch tìm hiểu mối quan hệ giữa lượng tăng động năng và lượng giảm thế năng; khung 3439 NLc: dùng PhET). Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video, tiếng Anh, không cần nghe hết – tắt tiếng và tự giảng). Mô phỏng ở màn hình Intro không có ma sát nên tổng năng lượng không đổi; màn hình Friction dùng cho Bài 26. Không có mạng: làm thí nghiệm bi lăn – cốc giấy ngay tại lớp, rồi chuyển sang slide 17 (khảo sát bằng bảng tính).",
   "them": true
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Khảo sát: Động năng tăng bao nhiêu khi thế năng giảm?",
    "en": "Investigation: How much KE is gained when PE is lost?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Câu hỏi: khi vật rơi, lượng tăng động năng có bằng lượng giảm thế năng không?",
          "en": "Question: when an object falls, is the gain in KE equal to the loss in PE?"
         },
         {
          "vi": "Kế hoạch: thả quả bóng 0,5 kg từ 2,0 m; đo tốc độ ở các độ cao bằng cảm biến/cổng quang hoặc phân tích video.",
          "en": "Plan: drop a 0.5 kg ball from 2.0 m; measure its speed at several heights with a sensor, light gates or video analysis."
         },
         {
          "vi": "Nhập vào bảng tính: Wt = `=0.5*9.8*A2`, Wđ = `=0.5*0.5*B2^2`, W = Wt + Wđ; vẽ biểu đồ đường ba đại lượng theo h. **[3.2.NC1a]**",
          "en": "Type into a spreadsheet: PE `=0.5*9.8*A2`, KE `=0.5*0.5*B2^2`, total = PE + KE; draw a line chart of the three against h. **[3.2.NC1a]**"
         },
         {
          "vi": "Sự cố: cảm biến không nhận → kiểm tra cáp, pin, cổng kết nối; số liệu nhảy bất thường → đo lại, lấy trung bình nhiều lần. **[5.1.NC1b]**",
          "en": "Problems: the sensor is not detected → check the cable, battery and port; strange jumps in data → measure again and take the mean. **[5.1.NC1b]**"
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
           "vi": "h (m)",
           "en": "h (m)"
          },
          {
           "vi": "v (m/s)",
           "en": "v (m/s)"
          },
          {
           "vi": "Wt (J)",
           "en": "PE (J)"
          },
          {
           "vi": "Wđ (J)",
           "en": "KE (J)"
          },
          {
           "vi": "Wt + Wđ (J)",
           "en": "PE + KE (J)"
          }
         ],
         "hang": [
          [
           {
            "vi": "2,0",
            "en": "2.0"
           },
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "9,80",
            "en": "9.80"
           },
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "9,80",
            "en": "9.80"
           }
          ],
          [
           {
            "vi": "1,5",
            "en": "1.5"
           },
           {
            "vi": "3,10",
            "en": "3.10"
           },
           {
            "vi": "7,35",
            "en": "7.35"
           },
           {
            "vi": "2,40",
            "en": "2.40"
           },
           {
            "vi": "9,75",
            "en": "9.75"
           }
          ],
          [
           {
            "vi": "1,0",
            "en": "1.0"
           },
           {
            "vi": "4,40",
            "en": "4.40"
           },
           {
            "vi": "4,90",
            "en": "4.90"
           },
           {
            "vi": "4,84",
            "en": "4.84"
           },
           {
            "vi": "9,74",
            "en": "9.74"
           }
          ],
          [
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "5,38",
            "en": "5.38"
           },
           {
            "vi": "2,45",
            "en": "2.45"
           },
           {
            "vi": "7,24",
            "en": "7.24"
           },
           {
            "vi": "9,69",
            "en": "9.69"
           }
          ],
          [
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "6,20",
            "en": "6.20"
           },
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "9,61",
            "en": "9.61"
           },
           {
            "vi": "9,61",
            "en": "9.61"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Số liệu minh hoạ → Wđ tăng gần bằng Wt giảm; tổng giảm nhẹ (≈ 2%) do lực cản không khí.",
         "en": "Illustrative data → the gain in KE is almost equal to the loss in PE; the total falls a little (≈ 2%) because of air resistance."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's test an idea: the gain in kinetic energy equals the loss in potential energy.",
     "Cùng kiểm tra một giả thuyết: động năng tăng bao nhiêu thì thế năng giảm bấy nhiêu."
    ],
    [
     "Put the data in a spreadsheet and draw a line chart.",
     "Nhập số liệu vào bảng tính và vẽ biểu đồ đường."
    ],
    [
     "The total is almost constant. The small loss is due to air resistance.",
     "Tổng gần như không đổi. Phần hao hụt nhỏ là do lực cản không khí."
    ]
   ],
   "hoiGV": [
    [
     "Why is the total energy a little smaller at the bottom?",
     "Vì sao tổng năng lượng ở dưới hơi nhỏ hơn?",
     "Air resistance turns some energy into thermal energy (lực cản biến một phần thành nhiệt)."
    ],
    [
     "Is it honest to change the data so that the total is exactly 9.80 J?",
     "Sửa số liệu cho tổng đúng bằng 9,80 J có trung thực không?",
     "No – report the real data and explain the error (không, báo cáo số liệu thật và giải thích sai số)."
    ]
   ],
   "lenh": [
    [
     "Plan your experiment in groups: what to measure and with what.",
     "Lập kế hoạch thí nghiệm theo nhóm: đo gì, bằng gì."
    ],
    [
     "Save your spreadsheet with your group name.",
     "Lưu bảng tính bằng tên nhóm."
    ]
   ],
   "tu": [
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "lực cản không khí"
    ],
    [
     "line chart",
     "/laɪn tʃɑːt/",
     "biểu đồ đường"
    ],
    [
     "hypothesis",
     "/haɪˈpɒθəsɪs/",
     "giả thuyết"
    ]
   ],
   "meo": "Theo Phụ lục I (năng lực: đề xuất vấn đề, lập kế hoạch tìm hiểu mối quan hệ giữa lượng tăng động năng và lượng giảm thế năng; phẩm chất trung thực, vẽ đồ thị biến thiên năng lượng) và năng lực số 3.2.NC1a, 5.1.NC1b. Bảng là số liệu minh hoạ (lí thuyết không cản: v = 3,13; 4,43; 5,42; 6,26 m/s), đã tính lại Wt = 0,5·9,8·h, Wđ = 0,25·v². Không có thiết bị: dùng bảng mẫu này vẽ đồ thị trên giấy. Bảo toàn cơ năng học kĩ ở Bài 26."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Liên hệ giữa thế năng và công của lực thế",
    "en": "Period 2 · Activity 2.4. Potential energy and work done by a conservative force"
   },
   "tieu": {
    "vi": "Mô phỏng, AI dự đoán va chạm và kiểm chứng",
    "en": "Simulations, AI predictions and checking"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Mô phỏng (ví dụ PhET “Energy Skate Park”) [NLc]:** thay khối lượng, độ cao, ma sát; quan sát cột Wđ, Wt thay đổi. Đánh giá video mô phỏng tàu lượn, xích đu: tàu có lên cao hơn điểm xuất phát không? Nếu có → video không đúng vật lí. **[1.2.NC1b]**",
         "en": "**Simulation (for example PhET “Energy Skate Park”) [NLc]:** change the mass, height and friction; watch the KE and PE bars change. Judge simulation videos of roller coasters and swings: does the car go higher than its start? If yes → the video is not realistic. **[1.2.NC1b]**"
        }
       },
       {
        "p": {
         "vi": "**Cấu trúc hệ thống mô phỏng [NLd]:** dữ liệu vào (m, toạ độ, vận tốc) → mô hình toán học (Wđ = ½mv², Wt = mgh, định luật Newton) → kết quả hiển thị (hình chuyển động, biểu đồ năng lượng).",
         "en": "**Structure of a simulation [NLd]:** input data (m, position, velocity) → mathematical model (KE = ½mv², PE = mgh, Newton's laws) → display (moving picture, energy bar chart)."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Hỏi AI: “Bóng rơi tự do từ 2 m chạm đất với tốc độ bao nhiêu? (g = 9,8 m/s²)”. Câu trả lời mẫu (giáo viên soạn để minh hoạ): “v = 2gh = 2 × 9,8 × 2 = 39,2 m/s.”",
         "en": "Ask an AI: “A ball falls freely from 2 m. How fast does it hit the ground? (g = 9.8 m/s²)” Sample answer (written by the teacher for practice): “v = 2gh = 2 × 9.8 × 2 = 39.2 m/s.”"
        }
       },
       {
        "p": {
         "vi": "Lỗi: quên căn bậc hai. Từ mgh = ½mv² ⇒ v = √(2gh) = √39,2 ≈ **6,26 m/s**. Kiểm tra độ hợp lí: 39,2 m/s ≈ 141 km/h – quá lớn cho độ cao 2 m.",
         "en": "Error: it forgot the square root. From mgh = ½mv² ⇒ v = √(2gh) = √39.2 ≈ **6.26 m/s**. Sense check: 39.2 m/s ≈ 141 km/h – far too fast for a 2 m drop."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Đơn vị của 2gh là gì?",
          "en": "What is the unit of 2gh?"
         },
         "chon": [
          {
           "vi": "m²/s²",
           "en": "m²/s²"
          },
          {
           "vi": "m/s",
           "en": "m/s"
          },
          {
           "vi": "J",
           "en": "J"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "(m/s²)·m = m²/s² → phải lấy căn mới ra m/s. Kiểm tra đơn vị giúp phát hiện lỗi của AI.",
          "en": "(m/s²) × m = m²/s² → take the square root to get m/s. Checking units helps us find AI mistakes."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In the simulation, change the height and watch the energy bars.",
     "Trong mô phỏng, thay đổi độ cao và quan sát các cột năng lượng."
    ],
    [
     "A simulation has three parts: input data, a mathematical model and a display.",
     "Một hệ mô phỏng có ba phần: dữ liệu vào, mô hình toán học và hiển thị."
    ],
    [
     "The AI forgot the square root. Always check the units.",
     "AI quên lấy căn. Luôn kiểm tra đơn vị."
    ]
   ],
   "hoiGV": [
    [
     "In the skate park simulation, what happens to the total energy without friction?",
     "Trong mô phỏng không ma sát, tổng năng lượng thế nào?",
     "It stays constant (không đổi)."
    ],
    [
     "How does the simulation “predict” the motion?",
     "Mô phỏng “dự đoán” chuyển động bằng cách nào?",
     "It uses the input data and physics equations step by step (dùng dữ liệu vào và phương trình vật lí)."
    ]
   ],
   "lenh": [
    [
     "Find the mistake in the AI answer.",
     "Tìm lỗi sai trong câu trả lời của AI."
    ],
    [
     "Change only one variable at a time.",
     "Mỗi lần chỉ thay đổi một đại lượng."
    ]
   ],
   "tu": [
    [
     "square root",
     "/skweə ruːt/",
     "căn bậc hai"
    ],
    [
     "mathematical model",
     "/ˌmæθəˈmætɪkl ˈmɒdl/",
     "mô hình toán học"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ],
    [
     "realistic",
     "/ˌriːəˈlɪstɪk/",
     "đúng thực tế"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (mô hình mô phỏng trực quan hoá năng lượng theo tốc độ, độ cao; dự đoán kết quả va chạm), khung 3439 NLc (PhET), NLd (cấu trúc hệ mô phỏng) và năng lực số 1.2.NC1b. Phụ lục ghi “PhET tích hợp AI” – PhET là mô phỏng dựa trên mô hình vật lí; phần AI ở đây là trợ lí AI dự đoán tốc độ chạm đất, có câu trả lời mẫu cài lỗi (không cần mạng). Đã tính lại: √(2·9,8·2) = 6,26 m/s; 39,2·3,6 = 141 km/h. Lớp có máy: mở PhET Energy Skate Park ở slide 16 (cần mạng hoặc bản tải sẵn)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Lật mảnh ghép (Hộp quà bí mật)",
    "en": "Game: Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Động năng là đại lượng",
         "en": "Kinetic energy is"
        },
        "chon": [
         "vô hướng, luôn dương / a scalar, always positive",
         "vô hướng, có thể dương hoặc bằng không / a scalar, positive or zero",
         "vectơ, luôn dương / a vector, always positive",
         "vectơ, dương hoặc bằng không / a vector, positive or zero"
        ],
        "dung": 1,
        "dap": {
         "vi": "Wđ = ½mv² ≥ 0, bằng 0 khi vật đứng yên.",
         "en": "KE = ½mv² ≥ 0; it is zero when the object is at rest."
        }
       },
       {
        "cau": {
         "vi": "Biểu thức tính động năng là",
         "en": "The formula for kinetic energy is"
        },
        "chon": [
         "Wđ = mv / KE = mv",
         "Wđ = mv² / KE = mv²",
         "Wđ = mv²/2 / KE = mv²/2",
         "Wđ = mv/2 / KE = mv/2"
        ],
        "dung": 2,
        "dap": {
         "vi": "Wđ = ½mv².",
         "en": "KE = ½mv²."
        }
       },
       {
        "cau": {
         "vi": "Đơn vị nào **không** phải đơn vị của động năng?",
         "en": "Which unit is **not** a unit of kinetic energy?"
        },
        "chon": [
         "J",
         "kg·m²/s²",
         "N·m",
         "N·s"
        ],
        "dung": 3,
        "dap": {
         "vi": "N·s là đơn vị của động lượng (xung lượng).",
         "en": "N·s is a unit of momentum (impulse)."
        }
       },
       {
        "cau": {
         "vi": "Tìm câu sai. Động năng của vật **không đổi** khi vật",
         "en": "Find the wrong statement. The KE of an object is **constant** when it moves"
        },
        "chon": [
         "chuyển động thẳng đều / in a straight line at constant speed",
         "chuyển động tròn đều / in a circle at constant speed",
         "chuyển động cong đều / along a curve at constant speed",
         "chuyển động biến đổi đều / with constant acceleration"
        ],
        "dung": 3,
        "dap": {
         "vi": "Biến đổi đều thì tốc độ thay đổi nên động năng thay đổi.",
         "en": "With constant acceleration the speed changes, so the KE changes."
        }
       },
       {
        "qua": {
         "vi": "Xin chúc mừng! Bạn là người may mắn: +2 điểm.",
         "en": "Congratulations! You are lucky: two points."
        }
       },
       {
        "cau": {
         "vi": "Thế năng trọng trường của vật **không** phụ thuộc vào",
         "en": "Gravitational PE does **not** depend on"
        },
        "chon": [
         "khối lượng / mass",
         "động năng / kinetic energy",
         "độ cao / height",
         "gia tốc trọng trường / g"
        ],
        "dung": 1,
        "dap": {
         "vi": "Wt = mgh không chứa v.",
         "en": "PE = mgh does not contain v."
        }
       },
       {
        "cau": {
         "vi": "Phát biểu **sai** về thế năng trọng trường:",
         "en": "Which statement about gravitational PE is **wrong**?"
        },
        "chon": [
         "Có thể chọn mặt đất làm mốc / The ground can be the zero level",
         "Đơn vị là N/m² / Its unit is N/m²",
         "Wt = mgz / PE = mgz"
        ],
        "dung": 1,
        "dap": {
         "vi": "Đơn vị của thế năng là J (N/m² là đơn vị áp suất).",
         "en": "The unit of PE is J (N/m² is a unit of pressure)."
        }
       },
       {
        "cau": {
         "vi": "Một vật khối lượng m nằm yên thì nó có thể có",
         "en": "An object of mass m at rest can have"
        },
        "chon": [
         "vận tốc / velocity",
         "động năng / kinetic energy",
         "động lượng / momentum",
         "thế năng / potential energy"
        ],
        "dung": 3,
        "dap": {
         "vi": "Đứng yên thì v = 0, Wđ = 0, nhưng vẫn có thể có thế năng.",
         "en": "At rest, v = 0 and KE = 0, but it can still have PE."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play! Each team chooses a box. Behind the boxes there is a picture.",
     "Cùng chơi! Mỗi đội chọn một hộp. Phía sau các hộp là một bức tranh."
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
     "What is the hidden picture?",
     "Bức tranh ẩn là gì?",
     "An application of KE ↔ PE, e.g. a hydropower plant (ứng dụng chuyển hoá động năng – thế năng)."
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
    ],
    [
     "hidden picture",
     "/ˈhɪdn ˈpɪktʃə(r)/",
     "bức tranh ẩn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint của thầy, “Trò chơi lật mảnh ghép” (10 câu; mảnh 7 là ô may mắn; bức tranh ẩn là “một ứng dụng của việc chuyển hoá động năng và thế năng”). Chọn 7 câu + ô may mắn vào hộp quà; câu 2 và câu 8 đưa vào trò Đúng/Sai. Đáp án giữ đúng PowerPoint (B, C, D, D, B, C, D) – đã kiểm tra lại."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Vật trượt và viên đạn",
    "en": "Practice: A sliding block and a bullet"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài 1.** Vật nhỏ trượt không vận tốc đầu, không ma sát từ đỉnh dốc cao 0,8 m (g = 10 m/s²). Tìm tốc độ ở chân dốc.",
      "en": "**Problem 1.** A small block slides from rest down a frictionless slope 0.8 m high (g = 10 m/s²). Find its speed at the bottom."
     }
    },
    {
     "p": {
      "vi": "→ Định lí động năng: A_P + A_N = ½mv² − 0; A_N = 0 (phản lực vuông góc), A_P = mgh ⇒ v = √(2gh) = √(2·10·0,8) = **4 m/s**.",
      "en": "→ Work–energy theorem: A_W + A_N = ½mv² − 0; A_N = 0 (the normal force is perpendicular), A_W = mgh ⇒ v = √(2gh) = √(2 × 10 × 0.8) = **4 m/s**."
     }
    },
    {
     "p": {
      "vi": "**Bài 2.** Viên đạn 10 g bay với tốc độ 300 m/s xuyên qua tấm gỗ dày 5 cm, ra khỏi tấm gỗ với tốc độ 100 m/s. Tính lực cản trung bình của gỗ.",
      "en": "**Problem 2.** A 10 g bullet moving at 300 m/s goes through a 5 cm thick piece of wood and comes out at 100 m/s. Find the average resistive force of the wood."
     }
    },
    {
     "p": {
      "vi": "→ A_c = ½m(v₂² − v₁²) = ½·0,01·(100² − 300²) = −400 J; A_c = −F_c·s ⇒ F_c = 400 : 0,05 = **8 000 N**.",
      "en": "→ A_r = ½m(v₂² − v₁²) = ½ × 0.01 × (100² − 300²) = −400 J; A_r = −F_r·s ⇒ F_r = 400 ÷ 0.05 = **8 000 N**."
     }
    }
   ],
   "giang": [
    [
     "Use the work–energy theorem: total work equals the change in kinetic energy.",
     "Dùng định lí động năng: tổng công bằng độ biến thiên động năng."
    ],
    [
     "The resistive force does negative work, so the bullet slows down.",
     "Lực cản sinh công âm nên viên đạn chậm lại."
    ]
   ],
   "hoiGV": [
    [
     "In Problem 1, does the mass matter?",
     "Ở bài 1, khối lượng có ảnh hưởng không?",
     "No – m cancels out (không, m triệt tiêu)."
    ]
   ],
   "lenh": [
    [
     "Try Problem 1 alone, then check with your partner.",
     "Tự làm bài 1, rồi đối chiếu với bạn."
    ]
   ],
   "tu": [
    [
     "bullet",
     "/ˈbʊlɪt/",
     "viên đạn"
    ],
    [
     "resistive force",
     "/rɪˈzɪstɪv fɔːs/",
     "lực cản"
    ],
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ]
   ],
   "meo": "Bài tập do người soạn thêm theo Phụ lục I (vận dụng công thức cho vật rơi, trượt; định lí biến thiên động năng). Đã tính lại: √16 = 4 m/s; ½·0,01·(10 000 − 90 000) = −400 J; 400/0,05 = 8 000 N. Bài 2 có thể giao về nhà."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: máy đóng cọc và tàu lượn",
    "en": "Period 2 · Activity 4. Application: pile drivers and roller coasters"
   },
   "tieu": {
    "vi": "Vận dụng: Động năng, thế năng quanh em",
    "en": "Real life: KE and PE around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Xích đu:** ở vị trí cao nhất – thế năng lớn nhất, động năng bằng 0; ở vị trí thấp nhất – động năng lớn nhất.",
       "en": "**Swing:** at the highest point – maximum PE, zero KE; at the lowest point – maximum KE."
      },
      {
       "vi": "**Thuỷ điện:** nước trên hồ có thế năng → chảy xuống có động năng → làm quay tua bin → điện năng.",
       "en": "**Hydropower:** water in the lake has PE → flows down with KE → turns the turbine → electrical energy."
      },
      {
       "vi": "**An toàn giao thông:** tốc độ tăng gấp đôi, động năng tăng 4 lần, quãng đường phanh tăng 4 lần.",
       "en": "**Road safety:** double the speed → four times the KE → four times the braking distance."
      },
      {
       "vi": "**Vật rơi từ trên cao:** thế năng lớn → động năng lớn khi chạm đất → không ném đồ từ tầng cao.",
       "en": "**Falling objects:** a lot of PE → a lot of KE when they hit the ground → never throw things from high floors."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một chậu cây 2 kg rơi từ tầng 5 (cao 15 m) xuống đất (g = 10 m/s², bỏ qua lực cản). Động năng khi chạm đất là",
       "en": "A 2 kg flower pot falls from the fifth floor (15 m) to the ground (g = 10 m/s², no air resistance). Its KE when it hits the ground is"
      },
      "chon": [
       {
        "vi": "300 J",
        "en": "300 J"
       },
       {
        "vi": "30 J",
        "en": "30 J"
       },
       {
        "vi": "150 J",
        "en": "150 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Wđ = Wt mất đi = mgh = 2·10·15 = 300 J – đủ gây chấn thương nặng.",
       "en": "KE = PE lost = mgh = 2 × 10 × 15 = 300 J – enough to cause serious injury."
      }
     }
    }
   ],
   "giang": [
    [
     "On a swing, energy changes from potential to kinetic and back again.",
     "Trên xích đu, năng lượng chuyển từ thế năng sang động năng và ngược lại."
    ],
    [
     "Never throw things from a high floor. The potential energy becomes dangerous kinetic energy.",
     "Không bao giờ ném đồ từ tầng cao. Thế năng biến thành động năng nguy hiểm."
    ]
   ],
   "hoiGV": [
    [
     "Where is a child on a swing moving fastest?",
     "Bạn nhỏ trên xích đu chuyển động nhanh nhất ở đâu?",
     "At the lowest point (ở vị trí thấp nhất)."
    ]
   ],
   "lenh": [
    [
     "Give one more example from your daily life.",
     "Cho thêm một ví dụ trong đời sống của em."
    ]
   ],
   "tu": [
    [
     "hydropower",
     "/ˈhaɪdrəʊpaʊə(r)/",
     "thuỷ điện"
    ],
    [
     "turbine",
     "/ˈtɜːbaɪn/",
     "tua bin"
    ],
    [
     "injury",
     "/ˈɪndʒəri/",
     "chấn thương"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Liên hệ thực tế theo Phụ lục I (phân tích sự thay đổi năng lượng trong đời sống; tàu lượn, xích đu) và câu hỏi tàu lượn ở đầu bài. Đã tính lại: 2·10·15 = 300 J. Lồng ghép giáo dục an toàn: không ném vật từ trên cao."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: máy đóng cọc và tàu lượn",
    "en": "Period 2 · Activity 4. Application: pile drivers and roller coasters"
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
        "kinetic energy",
        "động năng"
       ],
       [
        "gravitational potential energy",
        "thế năng trọng trường"
       ],
       [
        "elastic potential energy",
        "thế năng đàn hồi"
       ],
       [
        "reference level",
        "gốc thế năng (mốc thế năng)"
       ],
       [
        "work–energy theorem",
        "định lí động năng"
       ],
       [
        "braking distance",
        "quãng đường phanh"
       ],
       [
        "conservative force",
        "lực thế"
       ],
       [
        "air resistance",
        "lực cản không khí"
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
     "What is the difference between kinetic and potential energy?",
     "Động năng và thế năng khác nhau thế nào?",
     "KE comes from motion; PE comes from position (or deformation)."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Theo tài liệu tập huấn: 3 cặp thẻ kinetic energy, gravitational potential energy, reference level (gốc thế năng – SGK gọi là mốc thế năng) là từ khoá của bảng từ vựng (slide 4) – dùng làm phần kiểm tra nhanh từ vựng cuối bài."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: máy đóng cọc và tàu lượn",
    "en": "Period 2 · Activity 4. Application: pile drivers and roller coasters"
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
        "vi": "Động năng là đại lượng vô hướng, có giá trị bằng một nửa tích khối lượng và bình phương tốc độ.",
        "en": "KE is a scalar equal to half the mass times the speed squared.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Wđ = ½mv².",
         "en": "True: KE = ½mv²."
        }
       },
       {
        "vi": "Khi vật rơi tự do từ trên xuống, thế năng của vật tăng dần.",
        "en": "When an object falls freely, its PE increases.",
        "dung": false,
        "giai": {
         "vi": "Sai. Thế năng giảm dần, động năng tăng dần.",
         "en": "False. PE decreases and KE increases."
        }
       },
       {
        "vi": "Tốc độ tăng gấp đôi thì động năng tăng gấp đôi.",
        "en": "If the speed doubles, the KE doubles.",
        "dung": false,
        "giai": {
         "vi": "Sai. Động năng tăng gấp 4.",
         "en": "False. The KE becomes four times bigger."
        }
       },
       {
        "vi": "Giá trị thế năng trọng trường phụ thuộc cách chọn mốc thế năng.",
        "en": "The value of gravitational PE depends on the choice of zero level.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Công của trọng lực phụ thuộc hình dạng đường đi.",
        "en": "The work done by gravity depends on the shape of the path.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chỉ phụ thuộc độ cao đầu và cuối.",
         "en": "False. It only depends on the start and end heights."
        }
       },
       {
        "vi": "Lực tác dụng sinh công dương thì động năng của vật tăng.",
        "en": "If the net force does positive work, the object's KE increases.",
        "dung": true,
        "giai": {
         "vi": "Đúng, theo định lí động năng.",
         "en": "True, by the work–energy theorem."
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Câu 1, 2 lấy từ câu hỏi số 2, số 8 của trò lật mảnh ghép trong PowerPoint; các câu còn lại do người soạn thêm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: máy đóng cọc và tàu lượn",
    "en": "Period 2 · Activity 4. Application: pile drivers and roller coasters"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Động năng: năng lượng do chuyển động, **Wđ = ½mv²** (≥ 0).",
       "en": "Kinetic energy: energy of motion, **KE = ½mv²** (≥ 0)."
      },
      {
       "vi": "Định lí động năng: **A = Wđ₂ − Wđ₁**; ban đầu đứng yên thì Wđ = A.",
       "en": "Work–energy theorem: **A = KE₂ − KE₁**; from rest, KE = A."
      },
      {
       "vi": "Thế năng trọng trường: **Wt = mgh**, phụ thuộc mốc thế năng.",
       "en": "Gravitational PE: **PE = mgh**; it depends on the zero level."
      },
      {
       "vi": "Công của trọng lực = Wt₁ − Wt₂, không phụ thuộc đường đi.",
       "en": "Work done by gravity = PE₁ − PE₂; it does not depend on the path."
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
       "vi": "Hoàn thành bảng tính và biểu đồ Wđ, Wt, Wđ + Wt theo h (slide 17); nhận xét sai số.",
       "en": "Finish the spreadsheet and the chart of KE, PE and KE + PE against h (slide 17); comment on the errors."
      },
      {
       "vi": "Bài 2 (viên đạn) nếu chưa làm xong.",
       "en": "Problem 2 (the bullet) if you have not finished it."
      },
      {
       "vi": "Ô tô 1,2 tấn tăng tốc từ 10 m/s lên 20 m/s. Tính công của hợp lực. (Đáp số: 1,8·10⁵ J)",
       "en": "A 1.2-tonne car speeds up from 10 m/s to 20 m/s. Find the work done by the net force. (Answer: 1.8 × 10⁵ J)"
      },
      {
       "vi": "Đọc trước Bài 26. Cơ năng và định luật bảo toàn cơ năng.",
       "en": "Read Lesson 26. Mechanical energy and the law of conservation of mechanical energy."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Kinetic energy is one half m v squared.",
     "Cùng tổng kết. Động năng bằng một phần hai m v bình phương."
    ],
    [
     "Gravitational potential energy is m g h.",
     "Thế năng trọng trường bằng m g h."
    ],
    [
     "Next lesson: mechanical energy and its conservation. Thank you, class!",
     "Bài sau: cơ năng và định luật bảo toàn cơ năng. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What happens to KE if the mass doubles?",
     "Khối lượng tăng gấp đôi thì động năng thế nào?",
     "It doubles (tăng gấp đôi)."
    ],
    [
     "Where is the PE of an object zero?",
     "Thế năng của vật bằng 0 ở đâu?",
     "At the zero level (tại mốc thế năng)."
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
   "meo": "Tổng kết theo PowerPoint (khái niệm, công thức động năng, thế năng, liên hệ với công) và Phụ lục I. Bài ô tô đã tính lại: ½·1 200·(400 − 100) = 180 000 J. Trang bai/vl10-b25-dong-nang-the-nang có câu tự kiểm tra và đề luyện tập Bài 25 để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 26. Cơ năng và định luật bảo toàn cơ năng.",
      "en": "See you in Lesson 26. Mechanical energy and its conservation."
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
