/* Bài giảng song ngữ – Vật lí 10 – Bài 23. Năng lượng. Công cơ học
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 23 Năng lượng - Công cơ học.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     đề bài lấy theo chữ trong PowerPoint (phiếu học tập 1–5, 2 bài tập ví dụ, 2 câu trắc nghiệm), mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 22;
     năng lực số 1.1.NC1a, 5.3.NC1a, 4.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLa, NLc.
   - Trang bài học bai/vl10-b23-nang-luong-cong-co-hoc.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: cong-luc-xien.svg, dau-cua-cong.svg là bản sao song ngữ của ../bai/hinh/vl10-b23-cong-luc-xien.svg,
   ../bai/hinh/vl10-b23-dau-cua-cong.svg; hình tự vẽ trong thư mục vl10-bai23/ (nang-ta.svg – sơ đồ 4 động tác nâng tạ; cau-thang.svg – bài cầu thang),
   là sơ đồ minh hoạ, không phải hình SGK.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Phiếu học tập 1 (nâng tạ): hình SGK bị mất, vẽ lại dạng sơ đồ 4 vị trí. Đáp án PowerPoint ghi “động tác đứng lên
     không thực hiện công”; ở đây sửa theo vật lí: lực của người tác dụng lên tạ khi đứng lên vẫn làm tạ đi lên nên vẫn
     sinh công; chỉ khi giữ tạ đứng yên thì lực không sinh công.
   - Phiếu học tập 2: đáp án PowerPoint câu 3 ghi “trái với định luật bảo toàn năng lượng” và câu 4 ghi “pháo hoa: quang
     năng → nhiệt năng”, câu 5d lấy ví dụ pháo hoa → đã sửa: câu 3 KHÔNG trái định luật; pháo hoa: hoá năng → nhiệt năng,
     quang năng, động năng, năng lượng âm; ví dụ quang năng → hoá năng là quang hợp.
   - Câu 2 trắc nghiệm (rơi tự do 5 s): PowerPoint mất số liệu khối lượng và g → dựng lại m = 3 kg, g = 10 m/s²
     (khớp cả 4 phương án: 3750 J đúng; 7500 J quên ½; 150 J = mgt; 375 J sai bậc 10).
   - Ví dụ “nhiều lực” (slide 18), “máy cơ đơn giản” (slide 19), câu trả lời AI (slide 20) là ví dụ do người soạn thêm
     theo yêu cầu của Phụ lục I, không có trong PowerPoint.
   Rà soát 13/12/2026: đã tính lại mọi phép tính (24 kJ; 1 500 J; 304 J; 200 N; 2 598 J; 462,8 J; 3 750 J; 1 000 J; 29,4 J) – đúng.
   Kí hiệu độ dịch chuyển thống nhất là s (SGK trang 95 viết A = F.s.cosα): sửa “A = F·d·cos α” ở ví dụ cầu thang (slide 17)
   và nhãn d → s trong cau-thang.svg (dời nhãn F = P = 500 N khỏi mũi tên). Hai hình dùng chung chuyển sang bản sao song ngữ
   (tiêu đề, nhãn tiếng Anh; dau-cua-cong.svg thêm dòng tiếng Việt, viewBox cao 432). Tiếng Anh: “size of the force” → “magnitude”,
   “Does he do…” → “Does the guard do…”. Thêm slide 9 thí nghiệm (PhET Energy Skate Park: Basics + video YouTube zBcqS9mDifk
   “Bowling Ball Pendulum” – University of Wisconsin Press) → 26 slide; đã đánh số lại mọi chỗ nhắc slide. Thêm khbd (9 hoạt động).
   Thầy cần xem lại: nội dung video (mới kiểm tra tiêu đề); thuật ngữ “motive work” (sách tiếng Anh thường nói “positive work”).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ; “motive work” đổi thành “driving work” theo bảng từ vựng Lesson 16. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (22'), HĐ2.2. (16'), HĐ2.3. (18'), HĐ3. (18'), HĐ4. (9'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai23",
 "tomTat": "../#/bai/bai-23-nang-luong-cong-co-hoc",
 "tieuDe": {
  "vi": "Bài 23. Năng lượng. Công cơ học",
  "en": "Lesson 23. Energy. Mechanical work"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 22 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Phiếu học tập số 1 – 5 (in theo slide 5, 7, 8, 10, 11, 14); bảng phụ vẽ ba trường hợp góc α.",
     "en": "Worksheets 1–5 (printed from slides 5, 7, 8, 10, 11, 14); a board with the three cases of the angle α."
    },
    {
     "vi": "Dụng cụ minh hoạ: quả bóng cao su, con lắc dây (vật nặng buộc chỉ), lực kế, khúc gỗ có móc, tấm ván làm mặt phẳng nghiêng.",
     "en": "Demo items: a rubber ball, a simple pendulum (a mass on a thread), a force meter, a wooden block with a hook, a board as a ramp."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay (để chế độ độ D).",
     "en": "Physics 10 textbook, notebook, calculator (in degree mode)."
    },
    {
     "vi": "Đọc trước Bài 23; mỗi nhóm một điện thoại hoặc máy tính có mạng để tìm thông tin, làm áp phích số; vật liệu tái chế cho dự án xe thế năng (làm ở nhà).",
     "en": "Read Lesson 23; one phone or computer with Internet per group for searching and the digital poster; recycled materials for the car project (at home)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “The Water Rocket Challenge” (Project 2 của tài liệu, chương Năng lượng – Công – Công suất). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “The Water Rocket Challenge” (Project 2 in the guide, chapter Energy – Work – Power). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 16, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "energy",
     "am": "/ˈenədʒi/",
     "nghia": "năng lượng",
     "cau": "Energy is present everywhere: in people, animals, plants and many other objects and phenomena around us."
    },
    {
     "tu": "to transform (energy)",
     "am": "/trænsˈfɔːm/",
     "nghia": "chuyển hoá (năng lượng)",
     "cau": "Energy can be transformed from one form into another, such as when electrical energy is transformed into heat in an electric kettle."
    },
    {
     "tu": "to transfer (energy)",
     "am": "/trænsˈfɜː(r)/",
     "nghia": "truyền (năng lượng)",
     "cau": "Energy can also be transferred from one object to another, for example from a moving hammer to a nail."
    },
    {
     "tu": "law of conservation of energy",
     "am": "/lɔː əv ˌkɒnsəˈveɪʃn əv ˈenədʒi/",
     "nghia": "định luật bảo toàn năng lượng",
     "cau": "The law of conservation of energy states that energy is never created or destroyed; it is only transformed from one form into another or transferred from one object to another."
    },
    {
     "tu": "mechanical work (work)",
     "am": "/məˈkænɪkl wɜːk/",
     "nghia": "công cơ học",
     "cau": "Work is a measure of the amount of energy that is transferred or transformed while the work is being done."
    },
    {
     "tu": "joule (J)",
     "am": "/dʒuːl/",
     "nghia": "jun (đơn vị của công, năng lượng)",
     "cau": "The unit of work is the joule (J): 1 J = 1 N × 1 m."
    },
    {
     "tu": "driving work (positive work)",
     "am": "/ˈdraɪvɪŋ wɜːk/",
     "nghia": "công phát động (công dương)",
     "cau": "When the force and the displacement point in the same direction, the work done is positive and is called driving work."
    },
    {
     "tu": "resistive work (negative work)",
     "am": "/rɪˈzɪstɪv wɜːk/",
     "nghia": "công cản (công âm)",
     "cau": "Friction usually does negative work on a moving object because it opposes the direction of motion; this is called resistive work."
    },
    {
     "tu": "angle between the force and the displacement",
     "am": "/ˈæŋɡl bɪˈtwiːn ðə fɔːs ənd ðə dɪsˈpleɪsmənt/",
     "nghia": "góc hợp bởi lực và hướng dịch chuyển",
     "cau": "In the formula A = F·s·cos α, α is the angle between the force and the direction of the displacement."
    },
    {
     "tu": "component of a force",
     "am": "/kəmˈpəʊnənt əv ə fɔːs/",
     "nghia": "thành phần của lực",
     "cau": "Only the component of the force along the direction of motion contributes to the work done on the object."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả sự chuyển hoá, truyền năng lượng",
       "en": "Describing energy transformations and transfers"
      },
      "mau": [
       "In an electric kettle, electrical energy is transformed into thermal energy.",
       "Energy is transferred from the hammer to the nail."
      ]
     },
     {
      "chucNang": {
       "vi": "Phát biểu định luật",
       "en": "Stating a law"
      },
      "mau": [
       "The law of conservation of energy states that energy is never created or destroyed."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The work done by the force is … joules.",
       "A equals F times s times cos alpha, so A equals … joules."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích dấu của công",
       "en": "Explaining the sign of work"
      },
      "mau": [
       "The force does driving work because the angle α is less than 90 degrees.",
       "The force does no work because it is perpendicular to the displacement."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trả lời Phiếu học tập 1, 2, 4 (“Yes, work is done. / No, this is heating.”), đọc to định luật bảo toàn năng lượng và công thức tính công, giải thích đáp án trắc nghiệm, trò chơi hộp quà và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they answer Worksheets 1, 2 and 4 (“Yes, work is done. / No, this is heating.”), read aloud the law of conservation of energy and the formula for work, explain their multiple-choice and mystery-box answers and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Năng lượng và các dạng năng lượng; truyền, chuyển hoá năng lượng; định luật bảo toàn năng lượng; công cơ học A = F·s·cos α, đơn vị J; công phát động, công cản, lực không sinh công.",
     "en": "Energy and its forms; energy transfer and transformation; the law of conservation of energy; mechanical work A = F·s·cos α, unit J; driving work, resistive work and forces that do no work."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả chuyển hoá năng lượng, phát biểu định luật, nêu kết quả có đơn vị, giải thích dấu của công.",
     "en": "Use the key words and the sentence frames in b) to describe energy changes, state the law, give results with units and explain the sign of work."
    },
    "cognition": {
     "vi": "Phân biệt công cơ học với “công việc” thông thường và với truyền nhiệt; phân tích lực thành thành phần; suy luận dấu của công từ góc α; phát hiện lỗi chế độ radian trong câu trả lời của AI.",
     "en": "Tell mechanical work from everyday “work” and from heating; resolve a force into components; reason about the sign of work from the angle α; spot the radian-mode error in an AI answer."
    },
    "culture": {
     "vi": "Tiết kiệm năng lượng ở nhà và ở trường; năng lượng tái tạo; dùng AI và nguồn tin số có trách nhiệm.",
     "en": "Saving energy at home and at school; renewable energy; using AI and online sources responsibly."
    }
   },
   "phieu": {
    "tomTat": [
     "Energy can be transformed from one form into another, or transferred from one object to another, and it is always conserved (law of conservation of energy).",
     "Work is a measure of the amount of energy that is transferred or transformed while the work is being done. The unit of work is the joule (J): 1 J = 1 N × 1 m.",
     "Formula for work: A = F·s·cos α, where F is the magnitude of the force (N), s is the displacement (m) and α is the angle between the force and the displacement.",
     "Work is a scalar quantity. It can be positive (driving work, A > 0), negative (resistive work, A < 0) or zero (A = 0, when α = 90° or s = 0)."
    ],
    "viDu": {
     "de": "A ball of mass 1 kg falls freely from rest. Ignoring air resistance and taking g = 9.8 m/s², calculate the work done by gravity on the ball during the first 1 second of the fall (the ball has not yet reached the ground).",
     "buoc": [
      "Step 1 – Identify the known values: m = 1 kg, initial velocity v₀ = 0, t = 1 s, g = 9.8 m/s².",
      "Step 2 – Write the formulas: the distance fallen is s = ½gt²; the work done by gravity is A = P·s·cos α with P = mg.",
      "Step 3 – Substitute and conclude: s = ½ × 9.8 × 1² = 4.9 m. Gravity acts vertically downwards, in the same direction as the displacement, so α = 0° and cos α = 1. A = 1 × 9.8 × 4.9 × 1 ≈ 48 J. Gravity does about 48 J of driving work."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "driving work",
        "công phát động"
       ],
       [
        "resistive work",
        "công cản"
       ],
       [
        "to transform (energy)",
        "chuyển hoá (năng lượng)"
       ],
       [
        "component of a force",
        "thành phần của lực"
       ]
      ],
      "dap": "1 – công phát động; 2 – công cản; 3 – chuyển hoá (năng lượng); 4 – thành phần của lực."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Mechanical work can be ______, ______ or ______, depending on the ______ between the force and the displacement.",
      "dap": "positive (driving work); negative (resistive work); zero; angle."
     },
     {
      "loai": "chon",
      "de": "A man holds a 200 N suitcase stationary in his hand for 10 minutes without moving it. The mechanical work done by his hand on the suitcase during this time is:",
      "chon": [
       "2000 J",
       "200 J",
       "0 J",
       "Cannot be determined without knowing the time."
      ],
      "dung": 2,
      "dap": "C. The suitcase does not move (s = 0), so A = F·s·cos α = 0 J, however long he holds it."
     },
     {
      "loai": "dungSai",
      "de": "A worker pushes a 2 kg box 3 m across a horizontal floor with a horizontal force of 10 N. The friction force on the box is 4 N.",
      "y": [
       {
        "en": "The work done by the pushing force is 30 J.",
        "dung": true
       },
       {
        "en": "The work done by friction is +12 J.",
        "dung": false
       },
       {
        "en": "Gravity does no work on the box.",
        "dung": true
       },
       {
        "en": "The total work done on the box is 18 J.",
        "dung": true
       }
      ],
      "dap": "a True: A = 10 × 3 × cos 0° = 30 J. b False: friction is opposite to the motion (α = 180°), so A = 4 × 3 × cos 180° = −12 J (resistive work). c True: gravity is perpendicular to the displacement (α = 90°). d True: 30 + (−12) + 0 + 0 = 18 J (the normal force also does no work)."
     },
     {
      "loai": "tinh",
      "de": "A worker pulls a heavy suitcase by its handle with a force of 50 N directed at 30° above the horizontal floor. Calculate the work done by this force when the suitcase is pulled a distance of 6 m across the floor.",
      "dap": "A = F·s·cos α = 50 × 6 × cos 30° = 300 × 0.866 ≈ 260 J."
     },
     {
      "loai": "tinh",
      "de": "A 2 kg stone falls freely from rest. Taking g = 9.8 m/s² and ignoring air resistance, calculate the work done by gravity during the first 2 s of the fall.",
      "dap": "s = ½gt² = ½ × 9.8 × 2² = 19.6 m; A = mg·s·cos 0° = 2 × 9.8 × 19.6 ≈ 384 J."
     },
     {
      "loai": "tinh",
      "de": "A force F acts on an object in the direction of motion as it moves 14 m along segments AB, BC and CD: on AB (from s = 0 to s = 4 m) F = 15 N; on BC (from s = 4 m to s = 10 m) F = 20 N; on CD (from s = 10 m to s = 14 m) F = 10 N. (a) Compare the work done on the three segments: A. A_AB = A_BC = A_CD; B. A_AB < A_BC < A_CD; C. A_AB < A_BC > A_CD; D. A_AB < A_CD < A_BC. (b) Calculate the total work done from A to D.",
      "dap": "(a) A_AB = 15 × 4 = 60 J; A_BC = 20 × 6 = 120 J; A_CD = 10 × 4 = 40 J, so A_AB < A_BC > A_CD – answer C. (b) A = 60 + 120 + 40 = 220 J."
     },
     {
      "loai": "giaiThich",
      "de": "Student A pulls a suitcase 6 m along a horizontal floor with a 50 N force parallel to the floor. Student B pulls an identical suitcase the same distance with a 50 N force at 30° above the horizontal. Which pulling force does more work? Explain using the component of the force.",
      "dap": "Student A: A = 50 × 6 = 300 J. Student B: only the horizontal component F·cos 30° ≈ 43.3 N acts along the displacement, so A ≈ 43.3 × 6 ≈ 260 J. Student A's force does more work because all of it is along the direction of motion; the vertical component of B's force does no work."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 16, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã chỉnh: kí hiệu độ dịch chuyển d → s và công thức A = F·s·cos α theo SGK; câu 4 của tài liệu (đồ thị F – s, hình bị mất) viết lại bằng số liệu từng đoạn (60 J, 120 J, 40 J; tổng 220 J); thêm câu nối cột, đúng/sai, câu rơi tự do 2 s và câu giải thích."
   },
   "docCongThuc": [
    [
     "A = F·s·cos α",
     "A equals F s cos alpha",
     "Work equals the magnitude of the force times the displacement times the cosine of the angle between them."
    ],
    [
     "1 J = 1 N·m",
     "one joule equals one newton metre",
     "One joule is the work done by a force of one newton moving its point of application one metre along its direction."
    ],
    [
     "α = 90° ⇒ A = 0",
     "alpha equals ninety degrees, so A equals zero",
     "A force perpendicular to the displacement does no work."
    ],
    [
     "A > 0 · A < 0",
     "A is greater than zero · A is less than zero",
     "Positive work is driving work; negative work is resistive work."
    ],
    [
     "1 kWh = 3.6 × 10⁶ J",
     "one kilowatt hour equals three point six times ten to the six joules",
     "The kilowatt hour is a practical unit of energy."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được ví dụ về chuyển hoá, truyền năng lượng; phát biểu đúng định luật bảo toàn năng lượng.",
      "en": "Gives examples of energy transformations and transfers; states the law of conservation of energy correctly."
     },
     {
      "vi": "Tính đúng công A = F·s·cos α, có đơn vị J, máy tính để chế độ độ.",
      "en": "Calculates work A = F·s·cos α correctly with the unit J, with the calculator in degree mode."
     },
     {
      "vi": "Xác định đúng công phát động, công cản, lực không sinh công theo góc α.",
      "en": "Identifies driving work, resistive work and forces that do no work from the angle α."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: energy, transform, transfer, driving work, resistive work.",
      "en": "Uses the key words correctly: energy, transform, transfer, driving work, resistive work."
     },
     {
      "vi": "Đọc đúng công thức “A equals F s cos alpha” và nói được câu giải thích theo mẫu.",
      "en": "Reads the formula “A equals F s cos alpha” correctly and gives an explanation using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức tính công và đơn vị của công (đọc bằng tiếng Anh).",
      "en": "Write the formula for work and its unit, and say them in English."
     },
     {
      "vi": "Kéo vật bằng lực 20 N hợp với phương ngang 60°, vật đi 5 m. Tính công của lực kéo.",
      "en": "A 20 N force at 60° to the horizontal pulls an object 5 m. Calculate the work done by the force."
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “resistive work” hoặc “driving work”.",
      "en": "Write one English sentence with the words “resistive work” or “driving work”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vận động viên cử tạ có luôn thực hiện công không? (7 phút)",
     "en": "Activity 1. Warm-up: does a weightlifter always do work? (7 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu bài; gợi vấn đề về năng lượng và công qua động tác nâng tạ; phân biệt “công” thông thường với công cơ học.",
     "en": "Know the objectives; raise questions about energy and work with a weightlifter; tell everyday work from mechanical work."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số 1.1.NC1a, 5.3.NC1a, 4.4.NC1a, AI (NLa, NLc); Phiếu học tập 1: các quá trình truyền, chuyển hoá năng lượng; động tác nào thực hiện công.",
     "en": "Objectives, digital skills and AI; Worksheet 1: energy changes and which movements do work."
    },
    "sanPham": {
     "vi": "Câu trả lời Phiếu 1: hoá năng → động năng, thế năng của tạ + nhiệt năng; tạ đi lên → có công; giữ yên tạ → không có công.",
     "en": "Worksheet 1 answers: chemical → kinetic and potential energy of the barbell + thermal energy; moving up → work; held still → no work."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu chương IV và mục tiêu (slide 1–3), hỏi nhanh “người lính gác đứng yên có thực hiện công không?”; phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chiếu hình nâng tạ, giao Phiếu học tập 1 theo cặp (slide 5).",
      "en": "T greets the class and introduces Chapter 4 and the objectives (slides 1–3), asking quickly “Does a guard standing still do any work?”; T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T shows the weightlifter picture and gives Worksheet 1 to pairs (slide 5).",
      "noi": [
       [
        "Good morning, class. Today we start Chapter 4: energy, work and power.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu chương IV: năng lượng, công, công suất."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Look at the weightlifter and discuss the two questions with your partner.",
        "Quan sát vận động viên cử tạ và thảo luận hai câu hỏi với bạn bên cạnh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; quan sát 4 động tác, thảo luận cặp 2 phút, ghi câu trả lời vào phiếu; GV gợi ý bằng câu hỏi tiếng Anh ngắn.",
      "en": "Ss read the vocabulary list and repeat the words after T; they look at the 4 movements, discuss in pairs for 2 minutes and write their answers on the worksheet; T gives hints with short English questions.",
      "noi": [
       [
        "Listen and repeat: transform, conservation, resistive work.",
        "Nghe và nhắc lại: transform, conservation, resistive work."
       ],
       [
        "You have two minutes. Does the barbell move in this position?",
        "Các em có hai phút. Ở vị trí này quả tạ có dịch chuyển không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "2 – 3 cặp trả lời; lớp nhận xét, bổ sung.",
      "en": "2–3 pairs answer; the class comments and adds ideas.",
      "noi": [
       [
        "Which pair would like to answer? Do you agree with them?",
        "Cặp nào muốn trả lời? Các em có đồng ý với bạn không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chưa chốt định nghĩa, chỉ nêu vấn đề: năng lượng là gì, khi nào có công cơ học – vào bài (khoảng 10 phút).",
      "en": "T does not give the definitions yet but raises the questions: what is energy, and when is mechanical work done? – into the lesson (about 10 minutes).",
      "noi": [
       [
        "So what is energy, and when is work done? Let's find out.",
        "Vậy năng lượng là gì, khi nào có công? Cùng tìm hiểu nhé."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Năng lượng, sự chuyển hoá và bảo toàn năng lượng (22 phút)",
     "en": "Activity 2.1. Energy, its transfer and conservation (22 min)"
    },
    "slide": [
     6,
     9
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Hiểu năng lượng đặc trưng cho khả năng thực hiện công; nhận biết các dạng năng lượng; nêu ba cách truyền năng lượng; phát biểu định luật bảo toàn năng lượng.",
     "en": "Understand that energy describes the ability to do work; name forms of energy; give three ways to transfer energy; state the law of conservation of energy."
    },
    "noiDung": {
     "vi": "Bảng các dạng năng lượng, đơn vị J, cal, kWh; Phiếu học tập 2 (ấm điện, xoa tay, bóng nảy, pháo hoa, ví dụ chuyển hoá); định luật bảo toàn; mô phỏng PhET và video con lắc bowling (slide thêm).",
     "en": "Forms of energy, units; Worksheet 2; the law of conservation; the PhET simulation and the bowling ball pendulum video (extra slide)."
    },
    "sanPham": {
     "vi": "Bảng ví dụ các dạng năng lượng; lời giải Phiếu 2 (bóng nảy thấp dần không trái định luật); phát biểu định luật; dự đoán được mô phỏng, video xác nhận.",
     "en": "Examples of forms of energy; Worksheet 2 answers; the law in words; predictions checked by the simulation and video."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu năng lượng, các dạng năng lượng (slide 6); giao Phiếu học tập 2 theo nhóm 4 trong 4 phút (slide 7–8); nếu có mạng, giao dự đoán rồi chạy mô phỏng, chiếu video (slide 9).",
      "en": "T introduces energy and its forms (slide 6); T gives Worksheet 2 to groups of four for 4 minutes (slides 7–8); with Internet, T asks Ss to predict, then runs the simulation and shows the video (slide 9).",
      "noi": [
       [
        "Energy is everywhere. Can you name some forms of energy?",
        "Năng lượng có ở khắp nơi. Em kể tên vài dạng năng lượng?"
       ],
       [
        "Work in groups of four. You have four minutes for Worksheet 2.",
        "Làm việc nhóm bốn. Các em có bốn phút cho Phiếu học tập 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh xoa tay để cảm nhận; nhóm điền phiếu; quan sát cột năng lượng trong mô phỏng, quan sát quả bóng trong video.",
      "en": "Ss rub their hands to feel the warmth; the groups complete the worksheet; they watch the energy bars in the simulation and the ball in the video.",
      "noi": [
       [
        "Rub your hands together. What do you feel?",
        "Xoa hai tay vào nhau. Em cảm thấy gì?"
       ],
       [
        "Watch the energy bars. Does the total energy change?",
        "Quan sát các cột năng lượng. Tổng năng lượng có thay đổi không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày câu 1 – 5; lớp đọc to định luật bằng tiếng Anh; học sinh giải thích vì sao quả bóng không đập vào mặt.",
      "en": "Group representatives present questions 1–5; the class reads the law aloud in English; Ss explain why the ball does not hit the face.",
      "noi": [
       [
        "Let's read the law together: energy is never created or destroyed.",
        "Cùng đọc định luật: năng lượng không tự sinh ra, không tự mất đi."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: năng lượng là đại lượng vô hướng, đơn vị J; truyền bằng thực hiện công, truyền nhiệt, phát ra tia; năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển hoá hoặc truyền đi.",
      "en": "T concludes: energy is a scalar quantity measured in joules; it is transferred by doing work, by heating and by giving out rays; energy is never created or destroyed, it is only transformed or transferred.",
      "noi": [
       [
        "Energy is only transformed from one form into another or transferred from one object to another.",
        "Năng lượng chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thực hiện công (16 phút)",
     "en": "Activity 2.2. Doing work (16 min)"
    },
    "slide": [
     10,
     13
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được ví dụ truyền năng lượng bằng cách thực hiện công; nêu điều kiện có công cơ học; phân biệt thực hiện công với truyền nhiệt và với “công” thông thường. Xác định nhu cầu, tìm kiếm và lọc thông tin về năng lượng tái tạo (1.1.NC1a); làm sản phẩm truyền thông số về tiết kiệm năng lượng (4.4.NC1a).",
     "en": "Give examples of transferring energy by doing work; state when mechanical work is done; tell work from heating and from everyday work. Search for and filter information on renewable energy; make a digital poster about saving energy."
    },
    "noiDung": {
     "vi": "Phiếu học tập 3 (đẩy sách); công là số đo năng lượng truyền, chuyển hoá; 1 J = 1 N·m; Phiếu học tập 4 (động cơ, pít-tông, miếng đồng); tua bin gió, búa, lính gác. 4 bước: chọn nguồn năng lượng – tìm bằng từ khoá Anh/Việt – lọc nguồn tin cậy – làm áp phích “3 cách tiết kiệm điện ở nhà”; câu hỏi chọn nguồn đáng tin cậy.",
     "en": "Worksheet 3 (pushing a book); work as energy transferred; 1 J = 1 N·m; Worksheet 4; wind turbines, hammers, the guard. 4 steps: choose a source – search – filter reliable sites – make a poster; the reliable-source question."
    },
    "sanPham": {
     "vi": "Kết luận: có công cơ học khi có lực và điểm đặt của lực dịch chuyển; Phiếu 4 điền đúng (có, có, không); câu hỏi lính gác: không sinh công. Đáp án câu hỏi nguồn tin cậy; nhóm nhận nhiệm vụ, nộp áp phích số tuần sau.",
     "en": "Conclusion: work needs a force and a displacement of its point of application; Worksheet 4 (yes, yes, no); the guard does no work on the gun. The answer to the reliable-source question; posters handed in next week."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu học sinh đẩy nhẹ cuốn sách và mô tả (slide 10); giao Phiếu học tập 4 theo cặp (slide 11); nêu ví dụ đời sống và câu hỏi lính gác (slide 12). GV chia nhóm, mỗi nhóm chọn một nguồn năng lượng tái tạo, hướng dẫn 4 bước (slide 13).",
      "en": "T asks Ss to push a book gently and describe what happens (slide 10); T gives Worksheet 4 to pairs (slide 11); T gives everyday examples and asks the guard question (slide 12). T divides the class into groups; each group chooses one renewable energy source, and T explains the 4 steps (slide 13).",
      "noi": [
       [
        "Push your book gently across the desk. What happens to it?",
        "Đẩy nhẹ cuốn sách trên mặt bàn. Cuốn sách thế nào?"
       ],
       [
        "Work in pairs and fill in the last column.",
        "Làm việc theo cặp và điền cột cuối."
       ],
       [
        "Each group chooses one renewable energy source: solar, wind or hydro.",
        "Mỗi nhóm chọn một nguồn năng lượng tái tạo: mặt trời, gió hoặc thuỷ điện."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm thao tác, thảo luận cặp, điền cột cuối Phiếu 4, chọn đáp án câu hỏi nhanh. Nhóm làm câu hỏi chọn nguồn, thử tìm một từ khoá trên điện thoại nếu có mạng.",
      "en": "Ss do the action, discuss in pairs, fill in the last column of Worksheet 4 and choose the answer to the quick question. The groups answer the reliable-source question and try one keyword search on a phone if there is Internet.",
      "noi": [
       [
        "Try a keyword in English and in Vietnamese.",
        "Thử một từ khoá bằng tiếng Anh và tiếng Việt."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời bằng câu tiếng Anh ngắn (Yes, work is done. / No, this is heating.). Một nhóm nêu cách nhận biết trang web đáng tin.",
      "en": "Ss answer in short English sentences (Yes, work is done. / No, this is heating.). One group explains how to recognise a reliable website.",
      "noi": [
       [
        "Is work done here? Answer with “Yes, work is done” or “No, this is heating”.",
        "Ở đây có thực hiện công không? Trả lời “Yes, work is done” hoặc “No, this is heating”."
       ],
       [
        "How do you know this website is reliable?",
        "Làm sao em biết trang web này đáng tin cậy?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt khái niệm công, đơn vị jun; mệt chưa chắc đã thực hiện công cơ học. GV nhắc ghi nguồn, không chép hình không rõ nguồn; giao phần tìm kiếm và áp phích làm ở nhà (hết tiết 1).",
      "en": "T finalises the concept of work and its unit, the joule; feeling tired does not always mean doing mechanical work. T reminds Ss to cite their sources and not to copy pictures without a source; the search and the poster are homework (end of period 1).",
      "noi": [
       [
        "Work is done when a force moves its point of application.",
        "Có công khi lực làm điểm đặt của nó dịch chuyển."
       ],
       [
        "Always write down your sources. Finish the poster at home.",
        "Luôn ghi nguồn. Hoàn thành áp phích ở nhà."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Công thức tính công (18 phút)",
     "en": "Activity 2.3. The formula for work (18 min)"
    },
    "slide": [
     14,
     20
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Viết được A = F·s·cos α, nêu đơn vị; biết công là đại lượng vô hướng có thể dương, âm, bằng 0; vận dụng tính công khi lực cùng phương, xiên góc, nhiều lực. Giải thích máy cơ đơn giản lợi về lực, không lợi về công; phát hiện lỗi trong câu trả lời của AI, dùng bảng tính tính công (NLc); đề xuất giải pháp AI tiết kiệm năng lượng (NLa).",
     "en": "Write A = F·s·cos α and its unit; know work is a scalar that can be positive, negative or zero; calculate work for a force along the motion, at an angle, and several forces. Explain that simple machines reduce force but not work; find the error in an AI answer and use a spreadsheet (NLc); suggest AI ideas for saving energy (NLa)."
    },
    "noiDung": {
     "vi": "Phiếu học tập 5; bảng dấu của công theo α; ví dụ máy nâng ô tô (24 kJ), cầu thang (1 500 J), thùng hàng chịu nhiều lực (tổng công 304 J). So sánh nâng thẳng và đẩy lên ván nghiêng (cùng 500 J); câu trả lời AI cài lỗi radian (463 J → 2 598 J); điều hoà, lưới điện thông minh, robot.",
     "en": "Worksheet 5; the sign of work; the car lift (24 kJ), the stairs (1 500 J), the box with several forces (304 J). Lifting versus a ramp (both 500 J); an AI answer with a radian error (463 J → 2 598 J); smart air conditioners, smart grids, robots."
    },
    "sanPham": {
     "vi": "Công thức trong vở; câu hỏi nhanh 200 J, công cản khi phanh; lời giải 3 ví dụ. Kết luận “không máy nào cho lợi về công”; chỉ ra lỗi radian và đáp số đúng; một ý tưởng AI tiết kiệm năng lượng cho trường.",
     "en": "The formula in notebooks; quick answers 200 J and resistive work; solutions to the 3 examples. The conclusion about machines; the radian error and the correct answer; one AI idea for the school."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao điền Phiếu học tập 5, chiếu hình lực xiên góc (slide 14); dùng tay diễn tả ba trường hợp góc α (slide 15); giao học sinh tự giải ví dụ 1, 2 rồi so với bảng (slide 16–17), ví dụ nhiều lực theo cặp (slide 18). GV chiếu bảng máy cơ đơn giản, yêu cầu so sánh hai hàng (slide 19); chiếu câu trả lời “AI” mẫu, giao tìm lỗi và đề xuất ý tưởng 1 phút (slide 20).",
      "en": "T asks Ss to complete Worksheet 5 and shows the picture of a force at an angle (slide 14); T uses hand gestures to show the three cases of the angle α (slide 15); Ss solve examples 1 and 2 on their own and compare with the board (slides 16–17), then the several-forces example in pairs (slide 18). T shows the simple-machine table and asks Ss to compare the two rows (slide 19); T shows a sample “AI” answer and asks Ss to find the error and suggest an idea in 1 minute (slide 20).",
      "noi": [
       [
        "Look at the force at an angle. Which part of the force moves the box?",
        "Nhìn lực xiên góc. Thành phần nào của lực làm thùng dịch chuyển?"
       ],
       [
        "Solve example 1 on your own, then compare with your partner.",
        "Tự giải ví dụ 1, rồi so với bạn bên cạnh."
       ],
       [
        "Compare the two rows. Which quantity is the same?",
        "So sánh hai hàng. Đại lượng nào như nhau?"
       ],
       [
        "This is an answer from an AI chatbot. Can you find the mistake?",
        "Đây là câu trả lời của một trợ lí AI. Em tìm được lỗi sai không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh điền phiếu, giải cá nhân bằng máy tính cầm tay (chế độ độ), so kết quả với bạn; cặp điền cột công trong bảng nhiều lực. Học sinh tính lực trên ván nghiêng; bấm lại cos 30° ở chế độ DEG và RAD để thấy lỗi; thảo luận cặp ý tưởng AI.",
      "en": "Ss complete the worksheet, solve the examples individually with a calculator in degree mode and compare results with a partner; pairs fill in the work column of the several-forces table. Ss calculate the force on the ramp; they work out cos 30° in DEG and RAD modes to see the error; pairs discuss an AI idea.",
      "noi": [
       [
        "Check that your calculator is in degree mode.",
        "Kiểm tra máy tính đang ở chế độ độ (D)."
       ],
       [
        "Press cos 30 in degree mode, then in radian mode. What do you notice?",
        "Bấm cos 30 ở chế độ độ, rồi ở chế độ radian. Em thấy gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng giải; đọc to công thức bằng tiếng Anh (Work equals F times s times cos alpha). Học sinh nêu đại lượng như nhau (công); chỉ ra máy tính để chế độ radian; vài cặp nêu ý tưởng (cảm biến tắt đèn, quạt khi phòng trống).",
      "en": "Ss solve the problems on the board and read the formula aloud in English (Work equals F times s times cos alpha). Ss state the quantity that is the same (the work); they point out that the calculator was in radian mode; a few pairs share ideas (sensors that switch off lights and fans in empty rooms).",
      "noi": [
       [
        "Read the formula aloud, please: A equals F s cos alpha.",
        "Đọc to công thức nhé: A bằng F nhân s nhân cos α."
       ],
       [
        "What is your idea? How can AI help our school save energy?",
        "Ý tưởng của em là gì? AI giúp trường mình tiết kiệm năng lượng thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chỉ thành phần F·cos α theo hướng dịch chuyển sinh công; 0° ≤ α < 90° công phát động, α = 90° không sinh công, 90° < α ≤ 180° công cản; tổng công = tổng đại số. Ví dụ nhiều lực có thể giao về nhà nếu thiếu giờ. GV chốt định luật về công; nhắc luôn kiểm chứng câu trả lời của AI bằng kiến thức vật lí; AI hỗ trợ tối ưu năng lượng, phát triển bền vững.",
      "en": "T concludes: only the component F·cos α along the displacement does work; 0° ≤ α < 90°: driving work, α = 90°: no work, 90° < α ≤ 180°: resistive work; the total work is the algebraic sum. The several-forces example may be set as homework if time is short. T states the principle of work (no machine reduces the work); T reminds Ss to always check AI answers with physics; AI helps optimise energy use for sustainable development.",
      "noi": [
       [
        "If alpha is less than ninety degrees, the force does driving work.",
        "Nếu α nhỏ hơn 90°, lực sinh công phát động."
       ],
       [
        "If alpha is greater than ninety degrees, the force does resistive work.",
        "Nếu α lớn hơn 90°, lực sinh công cản."
       ],
       [
        "No simple machine saves work. And always check an AI answer.",
        "Không máy cơ đơn giản nào cho lợi về công. Và luôn kiểm chứng câu trả lời của AI."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập tính công (18 phút)",
     "en": "Activity 3. Practice: calculating work (18 min)"
    },
    "slide": [
     21,
     22
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng công thức tính công, dấu của công; củng cố từ vựng tiếng Anh.",
     "en": "Use the work formula and the sign of work; practise the English words."
    },
    "noiDung": {
     "vi": "2 câu trắc nghiệm (2 598 J; 3 750 J); 8 hộp quà ôn công thức, dấu của công, đơn vị kWh.",
     "en": "2 multiple-choice questions (2 598 J; 3 750 J); 8 mystery boxes."
    },
    "sanPham": {
     "vi": "Đáp án đúng các câu; điểm của các đội.",
     "en": "Correct answers; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao 2 câu trắc nghiệm, 2 phút (slide 21); tổ chức trò chơi hộp quà theo 4 đội (slide 22), mở khoảng 5 hộp.",
      "en": "T gives 2 multiple-choice questions, 2 minutes (slide 21); T runs the mystery-box game with 4 teams (slide 22), opening about 5 boxes.",
      "noi": [
       [
        "You have two minutes for these two questions.",
        "Các em có hai phút cho hai câu này."
       ],
       [
        "Now, the mystery boxes! Each team chooses a box.",
        "Bây giờ là hộp quà bí mật! Mỗi đội chọn một hộp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải, giơ ngón tay chọn phương án; các đội chọn hộp, bàn 20 giây rồi trả lời.",
      "en": "Ss solve the questions and show their choice with their fingers; the teams choose boxes, discuss for 20 seconds and answer.",
      "noi": [
       [
        "Show me your answer with your fingers: one, two, three or four.",
        "Giơ ngón tay chọn đáp án: một, hai, ba hoặc bốn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích đáp án; đội trả lời tiếng Anh được 2 điểm.",
      "en": "Ss explain their answers; a team answering in English gets 2 points.",
      "noi": [
       [
        "Why is C correct? Can you explain in English?",
        "Vì sao C đúng? Em giải thích bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên ½ trong s = ½gt², nhầm chế độ radian, quên đổi đơn vị.",
      "en": "T corrects common mistakes: forgetting the ½ in s = ½gt², using radian mode, forgetting to convert units.",
      "noi": [
       [
        "Be careful: a half g t squared, degree mode, and the right units.",
        "Cẩn thận: một nửa g t bình phương, chế độ độ và đúng đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: công trong đời sống (9 phút)",
     "en": "Activity 4. Application: work in everyday life (9 min)"
    },
    "slide": [
     23,
     27
    ],
    "tiet": 2,
    "phut": 9,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Thiết kế, chế tạo mô hình minh hoạ định luật bảo toàn năng lượng bằng công cụ số (5.3.NC1a), vật liệu tái chế. Hệ thống kiến thức, từ vựng; kiểm tra nhanh mức độ hiểu bài; giao nhiệm vụ về nhà.",
     "en": "Design and build a model showing energy conservation with digital tools and recycled materials. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Nhiệm vụ 4 bước (thiết kế – chế tạo – đo, tính mgh – quay video báo cáo); chuyển hoá thế năng → động năng + nhiệt năng. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); phần Ghi nhớ; bài vali 50 N, 60°, 40 m; áp phích số, dự án xe thế năng; đọc trước Bài 24.",
     "en": "4 steps: design – build – measure and calculate mgh – film and report; energy changes. Match the cards; true or false (extra); Remember box; the suitcase problem; poster and car project; read Lesson 24."
    },
    "sanPham": {
     "vi": "Nhóm, nhóm trưởng; đáp án câu hỏi “giảm ma sát ở trục”; sản phẩm nộp sau 2 tuần. Kết quả trò chơi; đáp số bài vali 1 000 J; học sinh ghi nhiệm vụ về nhà.",
     "en": "Groups and leaders; the answer “reduce friction at the axles”; products in 2 weeks. Game results; the suitcase answer 1 000 J; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu dự án, tiêu chí đánh giá, thời hạn 2 tuần (slide 23). GV tổ chức ghép thẻ (slide 24) – kiểm tra nhanh 5 từ khoá của bảng từ vựng, đúng/sai nếu còn giờ (slide 25); chiếu phần tổng kết và giao bài (slide 26); chào lớp (slide 27).",
      "en": "T introduces the project, the assessment criteria and the 2-week deadline (slide 23). T runs the card-matching game (slide 24) – a quick check of 5 key words from the vocabulary list – and True or false if there is time (slide 25); T shows the summary and gives homework (slide 26); T says goodbye (slide 27).",
      "noi": [
       [
        "Your project is a gravity-powered car. You have two weeks.",
        "Dự án của các em là xe thế năng. Các em có hai tuần."
       ],
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh lập nhóm 5 bạn, bầu nhóm trưởng, trả lời câu hỏi nhanh. Học sinh lên bảng ghép thẻ, đọc to từ tiếng Anh; giơ thẻ Đúng/Sai; ghi bài tập.",
      "en": "Ss form groups of five, choose a group leader and answer the quick question. Ss come to the board to match the cards and read the English words aloud; they show True/False cards; they write down the homework.",
      "noi": [
       [
        "Make groups of five and choose a group leader.",
        "Lập nhóm năm bạn và bầu nhóm trưởng."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo sản phẩm sau 2 tuần (video và một slide). Đội nhanh và đúng nhất được khen; học sinh trả lời “khi nào lực không sinh công”.",
      "en": "The groups report on their products after 2 weeks (a video and one slide). The fastest team with correct answers is praised; Ss answer “When does a force do no work?”.",
      "noi": [
       [
        "When does a force do no work?",
        "Khi nào lực không sinh công?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc an toàn khi dùng dao, keo nến; dùng vật liệu tái chế. GV tổng kết: năng lượng – định luật bảo toàn – công A = F·s·cos α; dặn đọc trước Bài 24. Công suất.",
      "en": "T reminds Ss to be careful with knives and hot glue and to use recycled materials. T sums up: energy – the law of conservation of energy – work A = F·s·cos α; T asks Ss to read Lesson 24 (power) before the next lesson.",
      "noi": [
       [
        "Be careful with knives and hot glue. Use recycled materials.",
        "Cẩn thận khi dùng dao và keo nến. Dùng vật liệu tái chế."
       ],
       [
        "To sum up, work equals F times s times cos alpha.",
        "Tóm lại, công bằng F nhân s nhân cos α."
       ],
       [
        "Please read Lesson 24 before the next lesson. See you next time.",
        "Đọc trước Bài 24 nhé. Hẹn gặp lại."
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
    "vi": "Bài 23. Năng lượng. Công cơ học",
    "en": "Lesson 23. Energy. Mechanical work"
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
      "vi": "Thời lượng: 2 tiết · Tuần 22 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 22 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start a new chapter: energy, work and power.",
     "Hôm nay chúng ta bắt đầu chương mới: năng lượng, công, công suất."
    ],
    [
     "In everyday English, “work” means a job. In physics, work has a special meaning. Let's find out.",
     "Trong tiếng Anh hằng ngày, “work” là công việc. Trong vật lí, công có nghĩa riêng. Cùng tìm hiểu nhé."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 23, please.",
     "Các em mở sách đến Bài 23."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "energy",
     "/ˈenədʒi/",
     "năng lượng"
    ],
    [
     "work",
     "/wɜːk/",
     "công"
    ],
    [
     "joule",
     "/dʒuːl/",
     "jun (J)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 22). Tiết 1: khởi động (phiếu học tập 1 – nâng tạ), I. Năng lượng (dạng năng lượng, truyền và chuyển hoá, định luật bảo toàn – phiếu học tập 2), II.1 Thực hiện công (phiếu học tập 3, 4), hoạt động năng lực số tìm dữ liệu năng lượng (slide 1–13; slide 9 là phần thêm). Tiết 2: II.2 Công thức tính công, dấu của công, bài tập ví dụ, công của nhiều lực, máy cơ đơn giản, AI, luyện tập, vận dụng (STEM xe thế năng), củng cố (slide 14–26). Nếu thiếu giờ: slide 18–19 (nhiều lực, máy cơ) và dự án STEM giao về nhà. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Hiểu năng lượng là đại lượng đặc trưng cho khả năng thực hiện công; nhận biết các dạng năng lượng và định luật bảo toàn năng lượng.",
       "en": "Understand that energy describes the ability to do work; name forms of energy and state the law of conservation of energy."
      },
      {
       "vi": "Nêu ví dụ về truyền năng lượng từ vật này sang vật khác bằng cách thực hiện công.",
       "en": "Give examples of transferring energy from one object to another by doing work."
      },
      {
       "vi": "Công gắn với lực F và độ dịch chuyển s của điểm đặt lực: **A = F·s·cos α**; đơn vị jun, 1 J = 1 N·m.",
       "en": "Work depends on the force F and the displacement s of its point of application: **A = F·s·cos α**; unit: joule, 1 J = 1 N·m."
      },
      {
       "vi": "Công là đại lượng vô hướng: A > 0 (công phát động), A < 0 (công cản) hoặc A = 0, tuỳ góc α.",
       "en": "Work is a scalar: A > 0 (driving work), A < 0 (resistive work) or A = 0, depending on the angle α."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: phân biệt “công” thông thường và công cơ học; biết khi nào lực sinh công; tính công trong tình huống thực tế (lực cùng phương, xiên góc, nhiều lực); giải thích máy cơ đơn giản; làm mô hình STEM minh hoạ bảo toàn năng lượng.",
      "en": "**Skills**: tell everyday “work” from mechanical work; know when a force does work; calculate work in real situations (force along the motion, at an angle, several forces); explain simple machines; build a STEM model about energy conservation."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú tìm hiểu; tỉ mỉ, khách quan khi đo và tính; sử dụng năng lượng tiết kiệm, hiệu quả.",
      "en": "**Attitudes**: be curious; be careful and objective when you measure and calculate; use energy wisely and save it."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "First, we learn about energy. Then we learn how to calculate work.",
     "Trước hết, ta tìm hiểu năng lượng. Sau đó ta học cách tính công."
    ],
    [
     "The key formula is A equals F times s times cos alpha.",
     "Công thức chính là A = F·s·cos α."
    ]
   ],
   "hoiGV": [
    [
     "A guard stands still for eight hours. Does the guard do mechanical work?",
     "Người lính gác đứng yên 8 giờ. Người đó có thực hiện công cơ học không?",
     "No – there is no displacement (không, vì không có độ dịch chuyển). We check it today."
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
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "độ dịch chuyển"
    ],
    [
     "scalar",
     "/ˈskeɪlə(r)/",
     "vô hướng"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Ví dụ “lính gác” lấy từ ý phụ lục: phân biệt công thông thường (lao động trí óc, đứng gác) và công cơ học."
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
         "vi": "1.1.NC1a",
         "en": "1.1.NC1a"
        },
        {
         "vi": "Tìm kiếm, lọc dữ liệu về nguồn năng lượng tái tạo và ví dụ thực tế về thực hiện công trên môi trường số.",
         "en": "Search for and filter data about renewable energy and real examples of doing work online."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công cụ số để thiết kế mô hình, dự án STEM (xe thế năng) minh hoạ bảo toàn năng lượng.",
         "en": "Use digital tools to design a model or a STEM project (a gravity-powered car) that shows energy conservation."
        }
       ],
       [
        {
         "vi": "4.4.NC1a",
         "en": "4.4.NC1a"
        },
        {
         "vi": "Làm sản phẩm truyền thông số về cách dùng năng lượng tiết kiệm, hiệu quả; bảo vệ môi trường.",
         "en": "Make a digital poster or post about saving energy and using it well, to protect the environment."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhận thức vai trò của AI trong tối ưu hiệu suất làm việc và quản lí năng lượng bền vững.",
         "en": "Understand how AI helps machines work better and helps manage energy in a sustainable way."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Đề xuất giải pháp AI tối ưu công năng máy móc, giảm lãng phí năng lượng, hướng tới môi trường xanh.",
         "en": "Suggest AI solutions that make machines more useful and waste less energy, for a green environment."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Dùng, cải tiến mô hình (bảng tính, mô phỏng) để tính công của lực trong hệ phức tạp; đánh giá giải pháp công nghệ.",
         "en": "Use and improve a model (a spreadsheet or a simulation) to calculate work in complex systems; judge technology solutions."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use digital tools: a search engine, a spreadsheet and an AI chatbot.",
     "Trong bài này, chúng ta dùng thêm công cụ số: công cụ tìm kiếm, bảng tính và trợ lí AI."
    ],
    [
     "AI can help us save energy, but its answers can be wrong. We always check them.",
     "AI có thể giúp tiết kiệm năng lượng nhưng câu trả lời của nó có thể sai. Ta luôn kiểm chứng."
    ]
   ],
   "hoiGV": [
    [
     "Can you name a renewable energy source?",
     "Em kể tên một nguồn năng lượng tái tạo?",
     "Solar, wind, hydro… (mặt trời, gió, thuỷ điện…)."
    ]
   ],
   "tu": [
    [
     "renewable energy",
     "/rɪˈnjuːəbl ˈenədʒi/",
     "năng lượng tái tạo"
    ],
    [
     "sustainable",
     "/səˈsteɪnəbl/",
     "bền vững"
    ],
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLa, NLc). Thực hiện ở slide 13 (tìm dữ liệu, sản phẩm truyền thông), slide 20 (AI, bảng tính tính công) và slide 23 (dự án STEM xe thế năng); mô phỏng PhET ở slide 9."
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
        "energy",
        "năng lượng",
        "Energy is present everywhere: in people, animals, plants and many other objects and phenomena around us."
       ],
       [
        "to transform (energy)",
        "chuyển hoá (năng lượng)",
        "Energy can be transformed from one form into another, such as when electrical energy is transformed into heat in an electric kettle."
       ],
       [
        "to transfer (energy)",
        "truyền (năng lượng)",
        "Energy can also be transferred from one object to another, for example from a moving hammer to a nail."
       ],
       [
        "law of conservation of energy",
        "định luật bảo toàn năng lượng",
        "The law of conservation of energy states that energy is never created or destroyed; it is only transformed from one form into another or transferred from one object to another."
       ],
       [
        "mechanical work (work)",
        "công cơ học",
        "Work is a measure of the amount of energy that is transferred or transformed while the work is being done."
       ],
       [
        "joule (J)",
        "jun (đơn vị của công, năng lượng)",
        "The unit of work is the joule (J): 1 J = 1 N × 1 m."
       ],
       [
        "driving work (positive work)",
        "công phát động (công dương)",
        "When the force and the displacement point in the same direction, the work done is positive and is called driving work."
       ],
       [
        "resistive work (negative work)",
        "công cản (công âm)",
        "Friction usually does negative work on a moving object because it opposes the direction of motion; this is called resistive work."
       ],
       [
        "angle between the force and the displacement",
        "góc hợp bởi lực và hướng dịch chuyển",
        "In the formula A = F·s·cos α, α is the angle between the force and the direction of the displacement."
       ],
       [
        "component of a force",
        "thành phần của lực",
        "Only the component of the force along the direction of motion contributes to the work done on the object."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Trong ấm điện, điện năng được chuyển hoá thành nhiệt năng.”",
       "en": "Useful language: “In an electric kettle, electrical energy is transformed into thermal energy.”"
      },
      {
       "vi": "Mẫu câu: “Công của lực là … jun.”",
       "en": "Useful language: “The work done by the force is … joules.”"
      },
      {
       "vi": "Mẫu câu: “Lực không sinh công vì nó vuông góc với hướng dịch chuyển.”",
       "en": "Useful language: “The force does no work because it is perpendicular to the displacement.”"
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
     "Listen and repeat: transform, conservation, resistive work, displacement.",
     "Nghe và nhắc lại: transform, conservation, resistive work, displacement."
    ],
    [
     "In physics, “work” is not a job. It is a measure of the energy that is transferred or transformed.",
     "Trong vật lí, “work” không phải là công việc. Đó là số đo phần năng lượng được truyền hoặc chuyển hoá."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “công cản”?",
     "Từ nào có nghĩa là “công cản”?",
     "Resistive work (negative work)."
    ],
    [
     "In an electric kettle, is energy transformed or transferred?",
     "Trong ấm điện, năng lượng được chuyển hoá hay truyền đi?",
     "Transformed – electrical energy into thermal energy (chuyển hoá)."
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
     "transform",
     "/trænsˈfɔːm/",
     "chuyển hoá"
    ],
    [
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "resistive work",
     "/rɪˈzɪstɪv wɜːk/",
     "công cản"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "độ dịch chuyển"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (transform, conservation, resistive); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 5 từ (energy, mechanical work, driving work, resistive work, law of conservation of energy) bằng trò chơi ghép thẻ (slide 24). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 16 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất; vì vậy bài dùng “driving work” (công phát động) thay cho “driving work”."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vận động viên cử tạ có luôn thực hiện công không?",
    "en": "Period 1 · Activity 1. Warm-up: does a weightlifter always do work?"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: Vận động viên nâng tạ",
    "en": "Worksheet 1: A weightlifter"
   },
   "khoi": [
    {
     "hinh": "vl10-bai23/nang-ta.svg",
     "w": 800,
     "h": 350,
     "alt": "Sơ đồ bốn động tác nâng tạ: tạ trên sàn, kéo lên ngang ngực, đứng lên, đẩy qua đầu",
     "chu": {
      "vi": "Các động tác nâng tạ từ vị trí (1) đến (4) (sơ đồ minh hoạ).",
      "en": "Lifting a barbell from position (1) to position (4) (a simple diagram)."
     }
    },
    {
     "ds": [
      {
       "vi": "Có những quá trình truyền và chuyển hoá năng lượng nào?",
       "en": "Which energy transfers and changes happen?"
      },
      {
       "vi": "Động tác nào có thực hiện công, động tác nào không?",
       "en": "In which movements is work done? In which is no work done?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "→ Hoá năng (từ thức ăn, trong cơ bắp) → động năng và thế năng của tạ (tạ lên cao) + nhiệt năng (cơ thể nóng lên). Ở mỗi động tác (1)→(2), (2)→(3), (3)→(4), lực của người làm tạ đi lên → **có thực hiện công**. Khi giữ tạ **đứng yên** trên đầu → **không thực hiện công**.",
      "en": "→ Chemical energy (from food, in the muscles) → kinetic energy and potential energy of the barbell (it goes up) + thermal energy (the body gets warm). In each movement (1)→(2), (2)→(3), (3)→(4), the person's force moves the barbell up → **work is done**. When the barbell is held **still** above the head → **no work is done**."
     }
    }
   ],
   "giang": [
    [
     "Look at the weightlifter. The barbell moves from the floor to above the head.",
     "Nhìn vận động viên cử tạ. Quả tạ đi từ sàn lên trên đầu."
    ],
    [
     "Where does the energy come from? It comes from food, stored in the muscles.",
     "Năng lượng từ đâu? Từ thức ăn, dự trữ trong cơ bắp."
    ],
    [
     "When the barbell moves up, the force does work. When the barbell stays still, no work is done.",
     "Khi tạ đi lên, lực sinh công. Khi tạ đứng yên, không có công."
    ]
   ],
   "hoiGV": [
    [
     "The athlete holds the barbell above the head for three seconds. Is work done on the barbell?",
     "Vận động viên giữ tạ trên đầu 3 giây. Có công thực hiện lên tạ không?",
     "No – the barbell does not move (không, vì tạ không dịch chuyển)."
    ],
    [
     "Why does the athlete get hot and tired?",
     "Vì sao vận động viên nóng lên và mệt?",
     "Part of the chemical energy turns into thermal energy (một phần hoá năng thành nhiệt năng)."
    ]
   ],
   "lenh": [
    [
     "Look at the picture and discuss with your partner.",
     "Nhìn hình và thảo luận với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "weightlifter",
     "/ˈweɪtlɪftə(r)/",
     "vận động viên cử tạ"
    ],
    [
     "barbell",
     "/ˈbɑːbel/",
     "quả tạ (đòn)"
    ],
    [
     "chemical energy",
     "/ˈkemɪkl ˈenədʒi/",
     "hoá năng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Khởi động – Phiếu học tập số 1” (nâng tạ từ vị trí 1 → 4). Hình SGK bị mất, vẽ lại dạng sơ đồ. Đáp án PowerPoint ghi “động tác đứng lên không thực hiện công”; ở đây sửa: khi đứng lên, tạ vẫn đi lên cùng người nên lực của người vẫn sinh công lên tạ; chỉ khi giữ yên tạ mới không sinh công – thầy/cô xem lại. Chưa cần định nghĩa công; chỉ gợi để dẫn vào bài. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút); phiếu nâng tạ giảm 5 → 3 phút (thảo luận cặp 2 phút, 1 phút cho 2 cặp trả lời), slide 3 giảm 2 → 1 phút để tiết 1 còn 44 phút; trò chơi hộp quà (slide 22) giảm 5 → 3 phút để tiết 2 còn 45 phút."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng, sự chuyển hoá và bảo toàn năng lượng",
    "en": "Period 1 · Activity 2.1. Energy, its transfer and conservation"
   },
   "tieu": {
    "vi": "1. Năng lượng và các dạng năng lượng",
    "en": "1. Energy and forms of energy"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Năng lượng** là đại lượng đặc trưng cho khả năng **thực hiện công** (hoặc làm nóng vật khác) của một vật. Năng lượng là đại lượng vô hướng, đơn vị **jun (J)**.",
       "en": "**Energy** describes the ability of an object to **do work** (or to heat other objects). Energy is a scalar; its unit is the **joule (J)**."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Dạng năng lượng",
        "en": "Form of energy"
       },
       {
        "vi": "Ví dụ",
        "en": "Example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Cơ năng (động năng, thế năng)",
         "en": "Mechanical energy (kinetic, potential)"
        },
        {
         "vi": "quả bóng đang bay, nước trên đập thuỷ điện, lò xo bị nén",
         "en": "a flying ball, water behind a dam, a compressed spring"
        }
       ],
       [
        {
         "vi": "Nhiệt năng",
         "en": "Thermal energy"
        },
        {
         "vi": "nước nóng, ngọn lửa",
         "en": "hot water, a flame"
        }
       ],
       [
        {
         "vi": "Điện năng",
         "en": "Electrical energy"
        },
        {
         "vi": "dòng điện, pin, ắc quy",
         "en": "electric current, a battery"
        }
       ],
       [
        {
         "vi": "Hoá năng",
         "en": "Chemical energy"
        },
        {
         "vi": "thức ăn, xăng dầu, khí gas",
         "en": "food, petrol, gas"
        }
       ],
       [
        {
         "vi": "Quang năng",
         "en": "Light energy"
        },
        {
         "vi": "ánh sáng Mặt Trời, đèn",
         "en": "sunlight, a lamp"
        }
       ],
       [
        {
         "vi": "Năng lượng âm, năng lượng hạt nhân…",
         "en": "Sound energy, nuclear energy…"
        },
        {
         "vi": "loa, nhà máy điện hạt nhân",
         "en": "a loudspeaker, a nuclear power plant"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Đơn vị khác: 1 cal ≈ 4,186 J (thực phẩm ghi kcal); 1 kWh = 3,6·10⁶ J (tính tiền điện).",
      "en": "Other units: 1 cal ≈ 4.186 J (food labels use kcal); 1 kWh = 3.6 × 10⁶ J (electricity bills)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Năng lượng dự trữ trong xăng là dạng năng lượng nào?",
       "en": "What form of energy is stored in petrol?"
      },
      "chon": [
       {
        "vi": "Hoá năng",
        "en": "Chemical energy"
       },
       {
        "vi": "Quang năng",
        "en": "Light energy"
       },
       {
        "vi": "Điện năng",
        "en": "Electrical energy"
       },
       {
        "vi": "Động năng",
        "en": "Kinetic energy"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Xăng cháy giải phóng hoá năng dự trữ trong nhiên liệu.",
       "en": "Burning petrol releases the chemical energy stored in the fuel."
      }
     }
    }
   ],
   "giang": [
    [
     "Energy is the ability to do work.",
     "Năng lượng là khả năng thực hiện công."
    ],
    [
     "Energy has many forms: mechanical, thermal, electrical, chemical, light, sound and nuclear energy.",
     "Năng lượng có nhiều dạng: cơ năng, nhiệt năng, điện năng, hoá năng, quang năng, năng lượng âm và năng lượng hạt nhân."
    ],
    [
     "The SI unit of energy is the joule.",
     "Đơn vị SI của năng lượng là jun."
    ]
   ],
   "hoiGV": [
    [
     "What form of energy does a moving car have?",
     "Ô tô đang chạy có dạng năng lượng nào?",
     "Kinetic energy (động năng)."
    ],
    [
     "Look at your electricity bill. What unit does it use?",
     "Hoá đơn tiền điện dùng đơn vị gì?",
     "Kilowatt-hour, kWh (ki-lô-oát giờ)."
    ]
   ],
   "lenh": [
    [
     "Give me one more example for each form.",
     "Cho thêm một ví dụ cho mỗi dạng."
    ]
   ],
   "tu": [
    [
     "thermal energy",
     "/ˈθɜːml ˈenədʒi/",
     "nhiệt năng"
    ],
    [
     "electrical energy",
     "/ɪˈlektrɪkl ˈenədʒi/",
     "điện năng"
    ],
    [
     "light energy",
     "/laɪt ˈenədʒi/",
     "quang năng"
    ],
    [
     "kilowatt-hour",
     "/ˈkɪləwɒt ˈaʊə(r)/",
     "ki-lô-oát giờ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Nội dung theo SGK và trang bài học (PowerPoint mục I đi thẳng vào phiếu học tập 2). Ý “năng lượng đặc trưng cho khả năng thực hiện công” lấy đúng Phụ lục I. Số liệu đơn vị: 1 cal ≈ 4,186 J; 1 kWh = 1000 W × 3600 s = 3,6·10⁶ J."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng, sự chuyển hoá và bảo toàn năng lượng",
    "en": "Period 1 · Activity 2.1. Energy, its transfer and conservation"
   },
   "tieu": {
    "vi": "2. Truyền và chuyển hoá năng lượng – Phiếu học tập số 2",
    "en": "2. Energy transfer and energy change – Worksheet 2"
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
         "vi": "1. Đun nước bằng ấm điện",
         "en": "1. Boiling water in an electric kettle"
        },
        {
         "vi": "Điện năng → nhiệt năng (nước nóng lên), một phần thành cơ năng (nước sôi chuyển động, nắp ấm rung).",
         "en": "Electrical energy → thermal energy (the water gets hot); a little becomes mechanical energy (moving water, the lid shakes)."
        }
       ],
       [
        {
         "vi": "2. Xoa hai tay vào nhau",
         "en": "2. Rubbing your hands together"
        },
        {
         "vi": "Cơ năng (tay chuyển động) → nhiệt năng (tay nóng lên).",
         "en": "Mechanical energy (moving hands) → thermal energy (warm hands)."
        }
       ],
       [
        {
         "vi": "3. Bóng cao su nảy thấp dần",
         "en": "3. A rubber ball bounces lower each time"
        },
        {
         "vi": "**Không trái** định luật bảo toàn năng lượng: mỗi lần va chạm, một phần cơ năng chuyển thành nhiệt năng (bóng, sàn nóng lên) và năng lượng âm. Bóng còn bị **biến dạng** (lõm) khi chạm đất.",
         "en": "It does **not** break the law of conservation of energy: at each bounce, part of the mechanical energy becomes thermal energy (the ball and floor get warm) and sound energy. The ball is also **deformed** (squashed) when it hits the ground."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Năng lượng được truyền từ vật này sang vật khác bằng: **thực hiện công**, **truyền nhiệt**, **phát ra các tia mang năng lượng** (ánh sáng…).",
      "en": "Energy is transferred from one object to another by **doing work**, by **heating**, or by **giving out rays that carry energy** (such as light)."
     }
    }
   ],
   "giang": [
    [
     "Energy can change from one form to another.",
     "Năng lượng có thể chuyển hoá từ dạng này sang dạng khác."
    ],
    [
     "When the ball bounces, it goes lower and lower. Is energy lost?",
     "Khi bóng nảy, nó lên thấp dần. Năng lượng có mất đi không?"
    ],
    [
     "No. Some mechanical energy becomes thermal energy and sound. The total energy stays the same.",
     "Không. Một phần cơ năng thành nhiệt năng và âm. Tổng năng lượng không đổi."
    ]
   ],
   "hoiGV": [
    [
     "After the ball stops, where is its mechanical energy?",
     "Khi bóng dừng hẳn, cơ năng của nó đi đâu?",
     "It has become thermal energy and sound (thành nhiệt năng và năng lượng âm)."
    ],
    [
     "How does the Sun send energy to the Earth?",
     "Mặt Trời truyền năng lượng đến Trái Đất bằng cách nào?",
     "By rays that carry energy – light (bằng các tia mang năng lượng)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. You have four minutes.",
     "Làm việc nhóm bốn người. Các em có bốn phút."
    ],
    [
     "Rub your hands together. What do you feel?",
     "Xoa hai tay vào nhau. Em cảm thấy gì?"
    ]
   ],
   "tu": [
    [
     "transfer",
     "/trænsˈfɜː(r)/",
     "truyền"
    ],
    [
     "bounce",
     "/baʊns/",
     "nảy"
    ],
    [
     "deform",
     "/dɪˈfɔːm/",
     "biến dạng"
    ],
    [
     "heating",
     "/ˈhiːtɪŋ/",
     "truyền nhiệt, làm nóng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 2” câu 1–3. Đáp án câu 3 trong PowerPoint ghi “điều này trái với định luật bảo toàn năng lượng” rồi lại giải thích phần năng lượng thành nhiệt – đã sửa thành “không trái” cho đúng vật lí. Cho học sinh xoa tay thật để cảm nhận. Ba cách truyền năng lượng theo SGK."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng, sự chuyển hoá và bảo toàn năng lượng",
    "en": "Period 1 · Activity 2.1. Energy, its transfer and conservation"
   },
   "tieu": {
    "vi": "3. Định luật bảo toàn năng lượng",
    "en": "3. The law of conservation of energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 4.** Bắn pháo hoa: hoá năng của thuốc pháo → nhiệt năng, quang năng (ánh sáng), động năng (mảnh pháo bay), năng lượng âm (tiếng nổ).",
         "en": "**Question 4.** Fireworks: the chemical energy of the powder → thermal energy, light energy, kinetic energy (flying pieces) and sound energy (the bang)."
        }
       },
       {
        "p": {
         "vi": "**Câu 5.** Ví dụ:",
         "en": "**Question 5.** Examples:"
        }
       },
       {
        "ds": [
         {
          "vi": "a) Điện năng → nhiệt năng: ấm điện, bàn là, máy sấy tóc.",
          "en": "a) Electrical → thermal: an electric kettle, an iron, a hair dryer."
         },
         {
          "vi": "b) Nhiệt năng → điện năng: nhà máy nhiệt điện, địa nhiệt.",
          "en": "b) Thermal → electrical: a thermal power plant, a geothermal power plant."
         },
         {
          "vi": "c) Quang năng → điện năng: pin mặt trời.",
          "en": "c) Light → electrical: a solar panel."
         },
         {
          "vi": "d) Quang năng → hoá năng: quang hợp ở lá cây.",
          "en": "d) Light → chemical: photosynthesis in green leaves."
         }
        ]
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Định luật bảo toàn năng lượng:** Năng lượng không tự sinh ra và không tự mất đi; nó chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác.",
          "en": "**The law of conservation of energy:** Energy cannot be created or destroyed; it only changes from one form to another or moves from one object to another."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Pin mặt trời chuyển hoá năng lượng thế nào?",
          "en": "What energy change happens in a solar panel?"
         },
         "chon": [
          {
           "vi": "Quang năng → điện năng",
           "en": "Light → electrical"
          },
          {
           "vi": "Điện năng → quang năng",
           "en": "Electrical → light"
          },
          {
           "vi": "Nhiệt năng → hoá năng",
           "en": "Thermal → chemical"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Pin mặt trời nhận ánh sáng và tạo ra dòng điện.",
          "en": "A solar panel takes in light and produces an electric current."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Energy cannot be created or destroyed.",
     "Năng lượng không tự sinh ra và không tự mất đi."
    ],
    [
     "It only changes form, or moves from one object to another.",
     "Nó chỉ chuyển hoá từ dạng này sang dạng khác hoặc truyền từ vật này sang vật khác."
    ],
    [
     "In fireworks, chemical energy becomes heat, light, motion and sound.",
     "Trong pháo hoa, hoá năng thành nhiệt, ánh sáng, chuyển động và âm thanh."
    ]
   ],
   "hoiGV": [
    [
     "Can a machine make energy from nothing?",
     "Có máy nào tự tạo ra năng lượng từ hư không không?",
     "No – it breaks the law of conservation of energy (không, trái định luật bảo toàn)."
    ],
    [
     "Give an example of light energy becoming chemical energy.",
     "Cho ví dụ quang năng chuyển thành hoá năng.",
     "Photosynthesis (quang hợp)."
    ]
   ],
   "lenh": [
    [
     "Say the law aloud together.",
     "Cả lớp đọc to định luật."
    ]
   ],
   "tu": [
    [
     "fireworks",
     "/ˈfaɪəwɜːks/",
     "pháo hoa"
    ],
    [
     "solar panel",
     "/ˈsəʊlə ˈpænl/",
     "pin mặt trời"
    ],
    [
     "photosynthesis",
     "/ˌfəʊtəʊˈsɪnθəsɪs/",
     "quang hợp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 2” câu 4–5 và slide “Kết luận”. Đáp án PowerPoint câu 4 ghi “quang năng → nhiệt năng” và câu 5d lấy ví dụ pháo hoa – đã sửa: pháo hoa là hoá năng → nhiệt, quang, động năng, âm; ví dụ quang năng → hoá năng là quang hợp. Thầy/cô xem lại."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng, sự chuyển hoá và bảo toàn năng lượng",
    "en": "Period 1 · Activity 2.1. Energy, its transfer and conservation"
   },
   "tieu": {
    "vi": "Kiểm chứng định luật bảo toàn năng lượng: mô phỏng và video thật",
    "en": "Check the law of conservation of energy: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Công viên trượt ván – năng lượng (PhET Energy Skate Park: Basics)",
          "en": "Energy Skate Park: Basics (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/energy-skate-park-basics/latest/energy-skate-park-basics_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "dai": "~3 phút",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Energy Skate Park: Basics”",
         "ds": [
          {
           "vi": "Màn Intro: bật Bar Graph (biểu đồ cột) và Speed; thả người trượt từ mép trên của máng chữ U.",
           "en": "Intro screen: tick Bar Graph and Speed; release the skater from the top edge of the U-shaped ramp."
          },
          {
           "vi": "Dự đoán: người trượt lên tới độ cao nào ở phía bên kia? Quan sát: động năng và thế năng đổi cho nhau, cột tổng năng lượng không đổi.",
           "en": "Predict: how high will the skater go on the other side? Observe: kinetic and potential energy change into each other; the total energy bar stays the same."
          },
          {
           "vi": "Màn Friction: tăng ma sát. Người trượt lên thấp dần, cột nhiệt năng (Thermal) tăng, tổng năng lượng vẫn không đổi – giống quả bóng nảy thấp dần (Phiếu học tập 2).",
           "en": "Friction screen: add friction. The skater goes lower each time, the thermal energy bar grows, and the total stays the same – like the bouncing ball (Worksheet 2)."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc quả bóng bowling (thí nghiệm thật)",
          "en": "Bowling ball pendulum (real demonstration)"
         },
         "yt": "zBcqS9mDifk",
         "nguon": "YouTube – University of Wisconsin Press (Physics Demonstrations by Sprott), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Physics Demonstrations by Sprott, Chapter 1, Motion, Demo 1.10 Bowling Ball Pendulum”, tác giả “University of Wisconsin Press”",
         "ds": [
          {
           "vi": "Quả bóng nặng treo bằng dây được kéo sát mặt người thí nghiệm rồi thả nhẹ (không đẩy).",
           "en": "A heavy ball on a rope is pulled up to the demonstrator's face and released gently (not pushed)."
          },
          {
           "vi": "Hỏi trước khi xem: khi quay lại, quả bóng có đập vào mặt không? Vì sao?",
           "en": "Ask before watching: when it swings back, will the ball hit the face? Why?"
          },
          {
           "vi": "Kết luận: quả bóng không lên cao hơn điểm thả vì năng lượng không tự sinh ra; nó lên thấp hơn một chút vì một phần cơ năng thành nhiệt năng (sức cản không khí).",
           "en": "Conclusion: the ball cannot rise above its starting point because energy is not created; it comes back a little lower because some mechanical energy becomes thermal energy (air resistance)."
          }
         ],
         "ghi": {
          "vi": "Không cho học sinh làm lại thí nghiệm này ở nhà.",
          "en": "Students must not try this at home."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Con lắc quả bóng bowling (thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Bowling ball pendulum (real demonstration)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/zBcqS9mDifk",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video zBcqS9mDifk có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check the law of conservation of energy with a simulation and a real video.",
     "Chúng ta kiểm chứng định luật bảo toàn năng lượng bằng một mô phỏng và một video thật."
    ],
    [
     "Watch the bar graph. Kinetic energy and potential energy change into each other, but the total stays the same.",
     "Quan sát biểu đồ cột. Động năng và thế năng chuyển hoá cho nhau nhưng tổng không đổi."
    ],
    [
     "With friction, some energy becomes thermal energy. The total energy is still the same.",
     "Khi có ma sát, một phần năng lượng thành nhiệt năng. Tổng năng lượng vẫn không đổi."
    ],
    [
     "In the video, the ball never comes back higher than where it started.",
     "Trong video, quả bóng không bao giờ quay lại cao hơn điểm xuất phát."
    ]
   ],
   "hoiGV": [
    [
     "Without friction, how high does the skater go on the other side?",
     "Không có ma sát, người trượt lên cao bao nhiêu ở phía bên kia?",
     "To the same height as the start (lên đúng độ cao ban đầu)."
    ],
    [
     "Why does the bowling ball not hit the demonstrator's face?",
     "Vì sao quả bóng không đập vào mặt người làm thí nghiệm?",
     "It cannot gain energy from nothing; some energy becomes heat, so it comes back a little lower (không tự sinh năng lượng, một phần thành nhiệt)."
    ],
    [
     "What would happen if the demonstrator pushed the ball?",
     "Nếu người đó đẩy quả bóng thì sao?",
     "The push does work and gives extra energy – the ball could hit the face (lực đẩy sinh công, thêm năng lượng – nguy hiểm)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the energy bars carefully.",
     "Quan sát kĩ các cột năng lượng."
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
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "sức cản không khí"
    ]
   ],
   "meo": "Slide thêm, minh hoạ định luật bảo toàn năng lượng (Phụ lục I: nhận biết các dạng năng lượng và định luật bảo toàn năng lượng; gợi ý cho dự án STEM con lắc, xe thế năng). Động năng, thế năng học kĩ ở Bài 25–27: ở đây chỉ quan sát định tính. Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Video chỉ kiểm tra được tiêu đề (oEmbed): thầy/cô xem trước. Không có mạng: thả một quả bóng cao su và một con lắc dây (vật nặng buộc chỉ) ngay trên lớp.",
   "them": true
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hiện công",
    "en": "Period 1 · Activity 2.2. Doing work"
   },
   "tieu": {
    "vi": "1. Thực hiện công – Phiếu học tập số 3",
    "en": "1. Doing work – Worksheet 3"
   },
   "khoi": [
    {
     "p": {
      "vi": "Em đẩy một cuốn sách trên mặt bàn. Mô tả trạng thái của cuốn sách. Có sự truyền năng lượng nào? Quá trình đó gọi là gì?",
      "en": "Push a book across your desk. Describe how the book moves. Is energy transferred? What do we call this process?"
     }
    },
    {
     "ds": [
      {
       "vi": "Sách từ đứng yên (v = 0, W_đ = 0) chuyển động nhanh dần (v tăng, động năng tăng).",
       "en": "The book starts at rest (v = 0, KE = 0) and speeds up (v increases, its kinetic energy increases)."
      },
      {
       "vi": "Năng lượng truyền từ tay sang sách → quá trình **thực hiện công**.",
       "en": "Energy goes from the hand to the book → this is **doing work**."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**Công** là số đo phần năng lượng được truyền hoặc chuyển hoá trong quá trình thực hiện công.",
       "en": "**Work** is the amount of energy transferred or changed when a force does work."
      },
      {
       "vi": "Đơn vị: **jun (J)**; **1 J = 1 N·m** (lực 1 N làm điểm đặt dịch chuyển 1 m theo hướng của lực).",
       "en": "Unit: **joule (J)**; **1 J = 1 N·m** (a 1 N force moves its point of application 1 m in its direction)."
      },
      {
       "vi": "Có công cơ học khi: có **lực** tác dụng và **điểm đặt của lực dịch chuyển**.",
       "en": "Mechanical work is done when there is a **force** and **its point of application moves**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Push your book. It starts to move. Its kinetic energy increases.",
     "Đẩy cuốn sách. Nó bắt đầu chuyển động. Động năng của nó tăng."
    ],
    [
     "Energy goes from your hand to the book. We say your hand does work on the book.",
     "Năng lượng truyền từ tay sang sách. Ta nói tay đã thực hiện công lên sách."
    ],
    [
     "In physics, thinking hard or standing still is not mechanical work.",
     "Trong vật lí, suy nghĩ hay đứng yên không phải là công cơ học."
    ]
   ],
   "hoiGV": [
    [
     "A student studies for three hours. Is this mechanical work?",
     "Học sinh ngồi học 3 giờ. Đó có phải công cơ học không?",
     "No – no force moves an object (không có lực làm vật dịch chuyển)."
    ],
    [
     "What two things do we need for mechanical work?",
     "Cần hai yếu tố nào để có công cơ học?",
     "A force and a displacement of its point of application (lực và độ dịch chuyển của điểm đặt)."
    ]
   ],
   "lenh": [
    [
     "Push your book gently across the desk.",
     "Đẩy nhẹ cuốn sách trên mặt bàn."
    ],
    [
     "Describe what you see.",
     "Mô tả điều em quan sát được."
    ]
   ],
   "tu": [
    [
     "do work",
     "/duː wɜːk/",
     "thực hiện công"
    ],
    [
     "point of application",
     "/pɔɪnt əv ˌæplɪˈkeɪʃn/",
     "điểm đặt (của lực)"
    ],
    [
     "at rest",
     "/ət rest/",
     "đứng yên"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “Phiếu học tập số 3” (đẩy cuốn sách) và slide “1. Thực hiện công” (công là số đo phần năng lượng được truyền hoặc chuyển hoá; 1 J = 1 N.m). Phân biệt công thông thường – công cơ học theo yêu cầu năng lực của Phụ lục I."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hiện công",
    "en": "Period 1 · Activity 2.2. Doing work"
   },
   "tieu": {
    "vi": "Phiếu học tập số 4: Có phải thực hiện công không?",
    "en": "Worksheet 4: Is work being done?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống",
        "en": "Situation"
       },
       {
        "vi": "Giải thích",
        "en": "Explanation"
       },
       {
        "vi": "Thực hiện công?",
        "en": "Work done?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1a) Động cơ điện kéo vật nặng từ mặt đất lên cao (qua ròng rọc)",
         "en": "1a) An electric motor lifts a heavy load from the ground (with a pulley)"
        },
        {
         "vi": "Lực kéo làm vật từ đứng yên chuyển động đi lên: năng lượng truyền từ động cơ sang vật.",
         "en": "The pulling force makes the load move up from rest: energy goes from the motor to the load."
        },
        {
         "vi": "Có",
         "en": "Yes"
        }
       ],
       [
        {
         "vi": "1b) Hỗn hợp xăng – không khí cháy trong xilanh đẩy pít-tông",
         "en": "1b) Burning petrol and air in a cylinder push the piston"
        },
        {
         "vi": "Khí cháy giãn nở tác dụng lực đẩy pít-tông chuyển động: nhiệt năng → động năng của pít-tông.",
         "en": "The hot gas pushes the piston and it moves: thermal energy → kinetic energy of the piston."
        },
        {
         "vi": "Có",
         "en": "Yes"
        }
       ],
       [
        {
         "vi": "2) Miếng đồng đặt trên ngọn lửa nóng lên",
         "en": "2) A piece of copper gets hot in a flame"
        },
        {
         "vi": "Không có lực làm miếng đồng dịch chuyển; năng lượng truyền bằng **truyền nhiệt**.",
         "en": "No force moves the copper; energy is transferred by **heating**."
        },
        {
         "vi": "Không",
         "en": "No"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào **không** có thực hiện công?",
       "en": "In which case is **no** work done?"
      },
      "chon": [
       {
        "vi": "Phơi nước ngoài nắng cho ấm lên",
        "en": "Leaving water in the sun to warm it"
       },
       {
        "vi": "Cần cẩu nâng container lên cao",
        "en": "A crane lifts a container"
       },
       {
        "vi": "Ngựa kéo xe chạy trên đường",
        "en": "A horse pulls a cart along a road"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nước nhận năng lượng từ ánh sáng Mặt Trời (tia mang năng lượng), không có lực làm nước dịch chuyển.",
       "en": "The water gets energy from sunlight (rays), not from a force that moves it."
      }
     }
    }
   ],
   "giang": [
    [
     "An electric motor lifts a load. The force moves the load, so work is done.",
     "Động cơ điện nâng vật. Lực làm vật dịch chuyển nên có thực hiện công."
    ],
    [
     "A flame heats a piece of copper. No force moves it. This is heating, not work.",
     "Ngọn lửa làm nóng miếng đồng. Không có lực làm nó dịch chuyển. Đó là truyền nhiệt, không phải thực hiện công."
    ]
   ],
   "hoiGV": [
    [
     "In a car engine, what pushes the piston?",
     "Trong động cơ ô tô, cái gì đẩy pít-tông?",
     "The hot burning gas (khí cháy nóng giãn nở)."
    ],
    [
     "What is the difference between doing work and heating?",
     "Thực hiện công và truyền nhiệt khác nhau thế nào?",
     "Work needs a force that moves something; heating does not (công cần lực làm vật dịch chuyển)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner and fill in the last column.",
     "Thảo luận với bạn và điền cột cuối."
    ]
   ],
   "tu": [
    [
     "piston",
     "/ˈpɪstən/",
     "pít-tông"
    ],
    [
     "cylinder",
     "/ˈsɪlɪndə(r)/",
     "xilanh"
    ],
    [
     "pulley",
     "/ˈpʊli/",
     "ròng rọc"
    ],
    [
     "copper",
     "/ˈkɒpə(r)/",
     "đồng (kim loại)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập số 4” (1a động cơ điện đưa vật lên cao, 1b xăng cháy đẩy pít-tông, 2 miếng đồng trên ngọn lửa – không phải thực hiện công). Câu hỏi nhanh do người soạn thêm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hiện công",
    "en": "Period 1 · Activity 2.2. Doing work"
   },
   "tieu": {
    "vi": "Công trong đời sống và kĩ thuật",
    "en": "Work in everyday life and technology"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Gió thổi làm quay cánh tua bin gió: không khí thực hiện công lên cánh quạt → cơ năng → điện năng.",
       "en": "Wind turns a wind turbine: the air does work on the blades → mechanical energy → electrical energy."
      },
      {
       "vi": "Nước từ hồ thuỷ điện chảy xuống làm quay tua bin: nước thực hiện công.",
       "en": "Water from a dam flows down and turns a turbine: the water does work."
      },
      {
       "vi": "Búa đóng đinh: búa đang chuyển động thực hiện công làm đinh ngập vào gỗ.",
       "en": "A hammer hits a nail: the moving hammer does work and pushes the nail into the wood."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Người lính đứng gác yên một chỗ trong 2 giờ, tay cầm súng. Lực tay của người lính có sinh công không?",
       "en": "A guard stands still for 2 hours holding a gun. Does the force of the guard's hands do work?"
      },
      "chon": [
       {
        "vi": "Không, vì súng không dịch chuyển",
        "en": "No, because the gun does not move"
       },
       {
        "vi": "Có, vì người lính rất mệt",
        "en": "Yes, because the guard is very tired"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mệt là do cơ bắp tiêu hao năng lượng bên trong cơ thể; công cơ học lên súng bằng 0 vì không có độ dịch chuyển.",
       "en": "The guard is tired because the muscles use energy inside the body; the mechanical work on the gun is zero because there is no displacement."
      }
     }
    }
   ],
   "giang": [
    [
     "Machines do work for us: wind turbines, water turbines and hammers.",
     "Máy móc thực hiện công giúp ta: tua bin gió, tua bin nước, búa."
    ],
    [
     "Being tired does not mean doing mechanical work.",
     "Mệt không có nghĩa là đã thực hiện công cơ học."
    ]
   ],
   "hoiGV": [
    [
     "Name a machine at home that does work.",
     "Kể một máy ở nhà có thực hiện công.",
     "A fan, a washing machine, a pump… (quạt, máy giặt, máy bơm…)."
    ]
   ],
   "tu": [
    [
     "wind turbine",
     "/wɪnd ˈtɜːbaɪn/",
     "tua bin gió"
    ],
    [
     "hammer",
     "/ˈhæmə(r)/",
     "búa"
    ],
    [
     "guard",
     "/ɡɑːd/",
     "lính gác"
    ]
   ],
   "meo": "Theo Phụ lục I: “phân biệt công trong ngôn ngữ thông thường (lao động trí óc, đứng gác…) và công trong vật lí” và “trình bày ví dụ truyền năng lượng bằng cách thực hiện công”. Ví dụ theo SGK/trang bài học. Có thể bỏ nếu thiếu giờ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Tìm và lọc thông tin về năng lượng tái tạo",
    "en": "Activity: Find and filter information about renewable energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Xác định nhu cầu: mỗi nhóm chọn một nguồn (mặt trời, gió, thuỷ điện, sinh khối) – nó chuyển hoá năng lượng thế nào, có thực hiện công không? **[1.1.NC1a]**",
          "en": "Decide what you need: each group chooses one source (solar, wind, hydro, biomass) – how does it change energy? Does it do work? **[1.1.NC1a]**"
         },
         {
          "vi": "Tìm kiếm bằng từ khoá tiếng Anh và tiếng Việt, ví dụ “how does a wind turbine work”.",
          "en": "Search with English and Vietnamese keywords, for example “how does a wind turbine work”."
         },
         {
          "vi": "Lọc nguồn: ưu tiên trang của cơ quan nhà nước, trường đại học, tổ chức khoa học; ghi tên trang và ngày đăng; so sánh ít nhất hai nguồn.",
          "en": "Filter your sources: choose government, university or science websites; write down the site name and date; compare at least two sources."
         },
         {
          "vi": "Làm một áp phích số hoặc bài đăng ngắn: “3 cách tiết kiệm điện ở nhà” kèm giải thích bằng chuyển hoá năng lượng. **[4.4.NC1a]**",
          "en": "Make a digital poster or a short post: “3 ways to save electricity at home”, explained with energy changes. **[4.4.NC1a]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Nguồn nào đáng tin cậy nhất về sản lượng điện mặt trời của Việt Nam?",
          "en": "Which source is the most reliable for data on solar power in Viet Nam?"
         },
         "chon": [
          {
           "vi": "Báo cáo của cơ quan quản lí năng lượng nhà nước",
           "en": "A report from the state energy authority"
          },
          {
           "vi": "Một bình luận trên mạng xã hội",
           "en": "A comment on social media"
          },
          {
           "vi": "Quảng cáo của cửa hàng bán pin mặt trời",
           "en": "An advert from a solar panel shop"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Số liệu chính thức có nguồn gốc rõ ràng; bình luận và quảng cáo có thể sai hoặc thiên lệch.",
          "en": "Official data has a clear origin; comments and adverts can be wrong or biased."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Today you are energy detectives. Find information about one renewable energy source.",
     "Hôm nay các em là thám tử năng lượng. Tìm thông tin về một nguồn năng lượng tái tạo."
    ],
    [
     "Not every website is reliable. Check who wrote it and when.",
     "Không phải trang nào cũng đáng tin. Kiểm tra ai viết và viết khi nào."
    ],
    [
     "Then make a short poster about saving energy.",
     "Sau đó làm một áp phích ngắn về tiết kiệm năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "How do you know if a website is reliable?",
     "Làm sao biết một trang web đáng tin?",
     "Check the author, the date, and compare with other sources (tác giả, ngày đăng, so sánh nguồn)."
    ],
    [
     "How can we save electricity at home?",
     "Ở nhà ta tiết kiệm điện bằng cách nào?",
     "Turn off lights, use LED bulbs, unplug chargers… (tắt đèn, dùng đèn LED, rút sạc…)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Write down your sources.",
     "Làm việc nhóm. Ghi lại nguồn thông tin."
    ],
    [
     "Do not copy pictures without saying where they come from.",
     "Không chép hình mà không ghi nguồn."
    ]
   ],
   "tu": [
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "poster",
     "/ˈpəʊstə(r)/",
     "áp phích"
    ],
    [
     "biased",
     "/ˈbaɪəst/",
     "thiên lệch"
    ]
   ],
   "meo": "Hoạt động theo năng lực số 1.1.NC1a và 4.4.NC1a của Phụ lục I/III; phẩm chất “trách nhiệm với môi trường”. Trên lớp chỉ giao nhiệm vụ và làm câu hỏi chọn nguồn (khoảng 5 phút); tìm kiếm và làm áp phích (Canva, PowerPoint…) làm ở nhà, nộp tuần sau. Không có mạng: dùng phần “Em có biết” trong SGK và tranh vẽ tay."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "2. Công thức tính công – Phiếu học tập số 5",
    "en": "2. The formula for work – Worksheet 5"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Lực F⃗ không đổi, **cùng hướng** chuyển động, điểm đặt dịch chuyển s: **A = F·s**.",
          "en": "A constant force F⃗ **in the direction of motion** moves its point of application a distance s: **A = F·s**."
         },
         {
          "vi": "Lực F⃗ không đổi, hợp với hướng chuyển động góc α: chỉ thành phần F·cos α theo hướng chuyển động sinh công.",
          "en": "A constant force F⃗ at an angle α to the motion: only the part F·cos α along the motion does work."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "**A = F·s·cos α**",
          "en": "**A = F·s·cos α**"
         },
         {
          "vi": "A: công (J); F: độ lớn lực (N); s: độ dịch chuyển (m); α: góc giữa F⃗ và hướng dịch chuyển.",
          "en": "A: work (J); F: magnitude of the force (N); s: displacement (m); α: angle between F⃗ and the displacement."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai23/cong-luc-xien.svg",
        "w": 520,
        "h": 395,
        "alt": "Lực F = 50 N xiên góc 60° kéo vật đi 10 m; A = 250 J",
        "chu": {
         "vi": "Ví dụ: F = 50 N, α = 60°, s = 10 m → A = 50·10·cos 60° = 250 J.",
         "en": "Example: F = 50 N, α = 60°, s = 10 m → A = 50 × 10 × cos 60° = 250 J."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kéo vật bằng lực 40 N theo phương ngang, vật đi 5 m theo phương ngang. Công của lực kéo là",
       "en": "You pull an object with a horizontal 40 N force. It moves 5 m horizontally. The work done by the force is"
      },
      "chon": [
       {
        "vi": "200 J",
        "en": "200 J"
       },
       {
        "vi": "8 J",
        "en": "8 J"
       },
       {
        "vi": "45 J",
        "en": "45 J"
       },
       {
        "vi": "0 J",
        "en": "0 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "α = 0°, cos 0° = 1: A = 40·5 = 200 J.",
       "en": "α = 0°, cos 0° = 1: A = 40 × 5 = 200 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Work equals force times displacement times cos alpha.",
     "Công bằng lực nhân độ dịch chuyển nhân cos α."
    ],
    [
     "Alpha is the angle between the force and the displacement.",
     "α là góc giữa lực và độ dịch chuyển."
    ],
    [
     "If the force is in the direction of motion, alpha is zero and A equals F times s.",
     "Nếu lực cùng hướng chuyển động, α bằng 0 và A = F·s."
    ]
   ],
   "hoiGV": [
    [
     "Which part of the force pulls the box forward?",
     "Thành phần nào của lực kéo thùng đi tới?",
     "F cos α – the horizontal part (thành phần nằm ngang)."
    ],
    [
     "How do you read “A = F s cos α” in English?",
     "Đọc “A = F s cos α” bằng tiếng Anh thế nào?",
     "Work equals F times s times cos alpha."
    ]
   ],
   "lenh": [
    [
     "Copy the formula into your notebook.",
     "Chép công thức vào vở."
    ],
    [
     "Fill in the blanks on Worksheet 5.",
     "Điền vào chỗ trống Phiếu học tập số 5."
    ]
   ],
   "tu": [
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "angle",
     "/ˈæŋɡl/",
     "góc"
    ],
    [
     "component",
     "/kəmˈpəʊnənt/",
     "thành phần"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “Phiếu học tập số 5” (điền: A = F.s; A = F.s.cosα) và slide “2. Công thức tính công”. Công thức bị mất khi đọc, viết lại theo SGK. Kí hiệu độ dịch chuyển dùng s theo Phụ lục I và PowerPoint (SGK có chỗ dùng d). Hình dùng lại từ trang bài học (50·10·0,5 = 250 J)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "Công phát động, công cản, lực không sinh công",
    "en": "Driving work, resistive work and zero work"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai23/dau-cua-cong.svg",
        "w": 520,
        "h": 432,
        "alt": "Ba trường hợp góc α: nhỏ hơn 90 độ, bằng 90 độ, lớn hơn 90 độ",
        "chu": {
         "vi": "Dấu của công phụ thuộc góc α.",
         "en": "The sign of the work depends on the angle α."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Góc α",
           "en": "Angle α"
          },
          {
           "vi": "Công A",
           "en": "Work A"
          },
          {
           "vi": "Tên gọi",
           "en": "Name"
          }
         ],
         "hang": [
          [
           {
            "vi": "0° ≤ α < 90°",
            "en": "0° ≤ α < 90°"
           },
           {
            "vi": "A > 0",
            "en": "A > 0"
           },
           {
            "vi": "Công phát động",
            "en": "Driving work"
           }
          ],
          [
           {
            "vi": "α = 90°",
            "en": "α = 90°"
           },
           {
            "vi": "A = 0",
            "en": "A = 0"
           },
           {
            "vi": "Lực không sinh công",
            "en": "No work done"
           }
          ],
          [
           {
            "vi": "90° < α ≤ 180°",
            "en": "90° < α ≤ 180°"
           },
           {
            "vi": "A < 0",
            "en": "A < 0"
           },
           {
            "vi": "Công cản",
            "en": "Resistive work"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Công là đại lượng **vô hướng**, có thể dương, âm hoặc bằng 0. Ví dụ: vật trượt trên sàn ngang → trọng lực, phản lực không sinh công (α = 90°); lực ma sát sinh công cản (α = 180°).",
         "en": "Work is a **scalar**; it can be positive, negative or zero. Example: a box slides on a level floor → gravity and the normal force do no work (α = 90°); friction does resistive work (α = 180°)."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Xe đang chạy, người lái phanh. Lực ma sát của mặt đường lên bánh xe sinh công gì?",
       "en": "A car brakes. What kind of work does the friction from the road do?"
      },
      "chon": [
       {
        "vi": "Công cản (A < 0)",
        "en": "Resistive work (A < 0)"
       },
       {
        "vi": "Công phát động (A > 0)",
        "en": "Driving work (A > 0)"
       },
       {
        "vi": "Không sinh công",
        "en": "No work"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực ma sát ngược hướng chuyển động: α = 180°, cos α = −1 → A < 0.",
       "en": "Friction is opposite to the motion: α = 180°, cos α = −1 → A < 0."
      }
     }
    }
   ],
   "giang": [
    [
     "When alpha is less than ninety degrees, the work is positive. We call it driving work.",
     "Khi α nhỏ hơn 90°, công dương. Ta gọi là công phát động."
    ],
    [
     "When alpha is ninety degrees, the force does no work.",
     "Khi α bằng 90°, lực không sinh công."
    ],
    [
     "When alpha is more than ninety degrees, the work is negative. Friction usually does resistive work.",
     "Khi α lớn hơn 90°, công âm. Lực ma sát thường sinh công cản."
    ]
   ],
   "hoiGV": [
    [
     "You carry a bag and walk on a level road. Does the force of your hand on the bag do work?",
     "Em xách cặp đi trên đường ngang. Lực của tay lên cặp có sinh công không?",
     "No – the force is vertical, the displacement is horizontal, α = 90° (không, α = 90°)."
    ],
    [
     "Does negative work mean less than nothing?",
     "Công âm có nghĩa là “ít hơn không có gì” không?",
     "No – it means the force takes energy away from the object (lực lấy bớt năng lượng của vật)."
    ]
   ],
   "lenh": [
    [
     "Show me with your arm: alpha less than ninety, equal to ninety, more than ninety.",
     "Dùng tay diễn tả: α nhỏ hơn 90°, bằng 90°, lớn hơn 90°."
    ]
   ],
   "tu": [
    [
     "driving work",
     "/ˈdraɪvɪŋ wɜːk/",
     "công phát động"
    ],
    [
     "resistive work",
     "/rɪˈzɪstɪv wɜːk/",
     "công cản"
    ],
    [
     "friction",
     "/ˈfrɪkʃn/",
     "lực ma sát"
    ],
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực vuông góc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, đáp án “Phiếu học tập số 5” (0 ≤ α < 90°: công phát động; α = 90°: lực không sinh công; 90° < α ≤ 180°: công cản). Hình dùng lại từ trang bài học. Nhấn mạnh công là đại lượng vô hướng (Phụ lục I)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "Ví dụ 1: Máy nâng ô tô",
    "en": "Example 1: A car lift"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khi rửa gầm xe ô tô, người ta dùng máy nâng để nâng ô tô lên độ cao h = 160 cm so với mặt sàn. Khối lượng ô tô m = 1,5 tấn, g = 10 m/s². Tính công tối thiểu mà máy nâng đã thực hiện.",
      "en": "To wash the underside of a car, a lift raises the car to h = 160 cm above the floor. The car's mass is m = 1.5 tonnes, g = 10 m/s². Find the minimum work done by the lift."
     }
    },
    {
     "p": {
      "vi": "**Giải.**",
      "en": "**Solution.**"
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi: m = 1,5 tấn = 1 500 kg; h = 160 cm = 1,6 m.",
       "en": "Convert: m = 1.5 t = 1 500 kg; h = 160 cm = 1.6 m."
      },
      {
       "vi": "Lực nâng tối thiểu bằng trọng lượng ô tô: F = P = mg = 1 500·10 = 15 000 N.",
       "en": "The minimum lifting force equals the car's weight: F = P = mg = 1 500 × 10 = 15 000 N."
      },
      {
       "vi": "Lực hướng lên, ô tô dịch chuyển lên: α = 0° → A = F·h = 15 000·1,6 = **24 000 J = 24 kJ**.",
       "en": "The force is upward and the car moves up: α = 0° → A = F·h = 15 000 × 1.6 = **24 000 J = 24 kJ**."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "First, change the units: tonnes to kilograms, centimetres to metres.",
     "Trước hết đổi đơn vị: tấn ra ki-lô-gam, xen-ti-mét ra mét."
    ],
    [
     "The lift must push up with a force at least equal to the weight.",
     "Máy nâng phải đẩy lên với lực ít nhất bằng trọng lượng."
    ],
    [
     "The work is twenty-four thousand joules.",
     "Công bằng hai mươi bốn nghìn jun."
    ]
   ],
   "hoiGV": [
    [
     "Why do we say “minimum” work?",
     "Vì sao nói công “tối thiểu”?",
     "If the force is bigger than the weight, the car speeds up and more work is done (lực lớn hơn thì công lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Try it yourself first. Then compare with the board.",
     "Tự làm trước, sau đó so với bảng."
    ]
   ],
   "tu": [
    [
     "minimum",
     "/ˈmɪnɪməm/",
     "tối thiểu"
    ],
    [
     "tonne",
     "/tʌn/",
     "tấn"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lượng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Bài tập ví dụ 1” (máy nâng ô tô, h = 160 cm, m = 1,5 tấn, g = 10 m/s²). Đáp số đã tính lại: 15 000 N × 1,6 m = 24 000 J."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "Ví dụ 2: Đi lên cầu thang",
    "en": "Example 2: Climbing the stairs"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Một học sinh khối lượng 50 kg đi lên cầu thang gồm 20 bậc, mỗi bậc cao 15 cm, dài 20 cm. Tính công tối thiểu bạn ấy phải thực hiện. Coi lực học sinh tác dụng lên mỗi bậc là không đổi; g = 10 m/s².",
         "en": "A 50 kg student climbs 20 steps. Each step is 15 cm high and 20 cm long. Find the minimum work the student does. The force on each step is constant; g = 10 m/s²."
        }
       },
       {
        "ds": [
         {
          "vi": "Lực nâng tối thiểu: F = P = mg = 50·10 = 500 N, hướng thẳng đứng lên.",
          "en": "Minimum lifting force: F = P = mg = 50 × 10 = 500 N, vertically upward."
         },
         {
          "vi": "Độ cao cần lên: h = 20·0,15 = 3 m. Chiều dài bậc chỉ làm người dịch chuyển ngang, vuông góc với F⃗ nên không làm thay đổi công.",
          "en": "Height gained: h = 20 × 0.15 = 3 m. The length of each step only moves the student sideways, at right angles to F⃗, so it does not change the work."
         },
         {
          "vi": "A = F·s·cos α = F·h = 500·3 = **1 500 J**.",
          "en": "A = F·s·cos α = F·h = 500 × 3 = **1 500 J**."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai23/cau-thang.svg",
        "w": 720,
        "h": 380,
        "alt": "Cầu thang: độ dịch chuyển s xiên, lực F thẳng đứng, độ cao h = 3 m",
        "chu": {
         "vi": "s·cos α = h: chỉ độ cao h mới quan trọng.",
         "en": "s·cos α = h: only the height h matters."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The force is vertical, but the student moves along the stairs.",
     "Lực thẳng đứng nhưng học sinh dịch chuyển theo cầu thang."
    ],
    [
     "s times cos alpha is the height h. So the work is F times h.",
     "s·cos α chính là độ cao h. Vậy công bằng F·h."
    ],
    [
     "The answer is one thousand five hundred joules.",
     "Đáp số là một nghìn năm trăm jun."
    ]
   ],
   "hoiGV": [
    [
     "Do we need the length of each step?",
     "Có cần chiều dài mỗi bậc không?",
     "No – only the height matters (không, chỉ cần độ cao)."
    ],
    [
     "Is the work bigger if you run up the stairs?",
     "Nếu chạy lên cầu thang thì công tối thiểu có lớn hơn không?",
     "The minimum work is the same, 1 500 J; you do it faster (công tối thiểu như nhau, chỉ nhanh hơn – Bài 24: công suất)."
    ]
   ],
   "lenh": [
    [
     "Look at the diagram. Find the angle alpha.",
     "Nhìn hình. Tìm góc α."
    ]
   ],
   "tu": [
    [
     "stairs",
     "/steəz/",
     "cầu thang"
    ],
    [
     "step",
     "/step/",
     "bậc thang"
    ],
    [
     "vertical",
     "/ˈvɜːtɪkl/",
     "thẳng đứng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Bài tập ví dụ 2” (50 kg, 20 bậc, cao 15 cm, dài 20 cm). Đã tính lại: 500 N × 3 m = 1 500 J. Câu hỏi “chạy lên cầu thang” dẫn sang Bài 24 (Công suất). Hình vẽ minh hoạ 5 bậc thay cho 20 bậc."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "Vật chịu tác dụng của nhiều lực",
    "en": "An object acted on by several forces"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một người kéo thùng hàng 20 kg trượt trên sàn ngang bằng lực F = 100 N nằm ngang, thùng đi được 5 m. Hệ số ma sát trượt μ = 0,2; g = 9,8 m/s². Tính công của từng lực và tổng công.",
      "en": "A person pulls a 20 kg box along a level floor with a horizontal force F = 100 N. The box moves 5 m. The coefficient of friction is μ = 0.2; g = 9.8 m/s². Find the work done by each force and the total work."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lực",
        "en": "Force"
       },
       {
        "vi": "Góc α",
        "en": "Angle α"
       },
       {
        "vi": "Công",
        "en": "Work"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lực kéo F = 100 N",
         "en": "Pull F = 100 N"
        },
        {
         "vi": "0°",
         "en": "0°"
        },
        {
         "vi": "100·5 = 500 J",
         "en": "100 × 5 = 500 J"
        }
       ],
       [
        {
         "vi": "Ma sát F_ms = μmg = 0,2·20·9,8 = 39,2 N",
         "en": "Friction F_f = μmg = 0.2 × 20 × 9.8 = 39.2 N"
        },
        {
         "vi": "180°",
         "en": "180°"
        },
        {
         "vi": "−39,2·5 = −196 J",
         "en": "−39.2 × 5 = −196 J"
        }
       ],
       [
        {
         "vi": "Trọng lực P, phản lực N",
         "en": "Weight P, normal force N"
        },
        {
         "vi": "90°",
         "en": "90°"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ],
       [
        {
         "vi": "**Tổng công**",
         "en": "**Total work**"
        },
        {
         "vi": "—",
         "en": "—"
        },
        {
         "vi": "**500 − 196 = 304 J**",
         "en": "**500 − 196 = 304 J**"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Tổng công của các lực bằng tổng đại số công của từng lực (công là đại lượng vô hướng).",
      "en": "The total work is the algebraic sum of the work done by each force (work is a scalar)."
     }
    }
   ],
   "giang": [
    [
     "Several forces act on the box. We find the work of each force.",
     "Nhiều lực tác dụng lên thùng. Ta tìm công của từng lực."
    ],
    [
     "Then we add them with their signs: plus for driving work, minus for resistive work.",
     "Rồi cộng lại có kể dấu: cộng công phát động, trừ công cản."
    ]
   ],
   "hoiGV": [
    [
     "Where does the energy from the negative work of friction go?",
     "Năng lượng ứng với công cản của ma sát đi đâu?",
     "It becomes thermal energy – the floor and box get warm (thành nhiệt năng)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Fill in the work column.",
     "Làm theo cặp. Điền cột công."
    ]
   ],
   "tu": [
    [
     "coefficient of friction",
     "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/",
     "hệ số ma sát"
    ],
    [
     "total work",
     "/ˈtəʊtl wɜːk/",
     "tổng công"
    ],
    [
     "algebraic sum",
     "/ˌældʒɪˈbreɪɪk sʌm/",
     "tổng đại số"
    ]
   ],
   "meo": "Ví dụ do người soạn thêm theo Phụ lục I (“vận dụng A = F.s.cosα … hoặc vật chịu tác dụng của nhiều lực”), không có trong PowerPoint. Đã tính lại: F_ms = 39,2 N; A_ms = −196 J; tổng 304 J. Có thể giao về nhà nếu thiếu giờ."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "Máy cơ đơn giản: lợi về lực, không lợi về công",
    "en": "Simple machines: less force, but no less work"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đưa thùng hàng 50 kg lên sàn xe tải cao 1 m (g = 10 m/s², bỏ qua ma sát):",
      "en": "Put a 50 kg box onto a truck 1 m high (g = 10 m/s², no friction):"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách làm",
        "en": "Method"
       },
       {
        "vi": "Lực cần",
        "en": "Force needed"
       },
       {
        "vi": "Quãng đường",
        "en": "Distance"
       },
       {
        "vi": "Công",
        "en": "Work"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nâng thẳng đứng",
         "en": "Lift it straight up"
        },
        {
         "vi": "500 N",
         "en": "500 N"
        },
        {
         "vi": "1 m",
         "en": "1 m"
        },
        {
         "vi": "500 J",
         "en": "500 J"
        }
       ],
       [
        {
         "vi": "Đẩy lên tấm ván nghiêng dài 2,5 m",
         "en": "Push it up a 2.5 m ramp"
        },
        {
         "vi": "500·1 / 2,5 = 200 N",
         "en": "500 × 1 ÷ 2.5 = 200 N"
        },
        {
         "vi": "2,5 m",
         "en": "2.5 m"
        },
        {
         "vi": "200·2,5 = 500 J",
         "en": "200 × 2.5 = 500 J"
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Máy cơ đơn giản (mặt phẳng nghiêng, ròng rọc, đòn bẩy) giúp **lợi về lực** nhưng **thiệt về đường đi**; **không cho lợi về công**. Năng lượng truyền cho vật vẫn là mgh.",
       "en": "Simple machines (ramps, pulleys, levers) let us use **less force** but over a **longer distance**; they **do not reduce the work**. The energy given to the object is still mgh."
      }
     ]
    }
   ],
   "giang": [
    [
     "A ramp lets us push with a smaller force.",
     "Mặt phẳng nghiêng cho phép đẩy với lực nhỏ hơn."
    ],
    [
     "But we must push over a longer distance. The work is the same.",
     "Nhưng phải đẩy trên quãng đường dài hơn. Công vẫn như cũ."
    ],
    [
     "No machine gives us more work than we put in.",
     "Không máy nào cho ta công nhiều hơn công ta bỏ vào."
    ]
   ],
   "hoiGV": [
    [
     "With friction, is the work on the ramp more or less than 500 J?",
     "Nếu có ma sát, công đẩy trên ván nghiêng lớn hơn hay nhỏ hơn 500 J?",
     "More – extra work is needed against friction (lớn hơn, vì phải thắng ma sát)."
    ]
   ],
   "lenh": [
    [
     "Compare the two rows. What is the same?",
     "So sánh hai hàng. Đại lượng nào như nhau?"
    ]
   ],
   "tu": [
    [
     "simple machine",
     "/ˈsɪmpl məˈʃiːn/",
     "máy cơ đơn giản"
    ],
    [
     "ramp",
     "/ræmp/",
     "mặt phẳng nghiêng, tấm ván nghiêng"
    ],
    [
     "lever",
     "/ˈliːvə(r)/",
     "đòn bẩy"
    ]
   ],
   "meo": "Theo Phụ lục I: “giải thích được nguyên lí hoạt động của các máy cơ đơn giản dựa trên sự truyền năng lượng và thực hiện công”. Ví dụ do người soạn thêm (không có trong PowerPoint); đã tính lại: F = mgh / l = 500·1/2,5 = 200 N. Liên hệ “định luật về công” đã học ở THCS."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức tính công",
    "en": "Period 2 · Activity 2.3. The formula for work"
   },
   "tieu": {
    "vi": "Kiểm chứng AI và AI giúp tiết kiệm năng lượng",
    "en": "Checking AI, and AI for saving energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Hỏi một trợ lí AI: “Kéo hòm bằng lực 150 N, dây hợp phương ngang 30°, hòm đi 20 m. Tính công.” Câu trả lời mẫu (giáo viên soạn để minh hoạ):",
         "en": "Ask an AI assistant: “A 150 N force pulls a box with a rope at 30° to the horizontal. The box moves 20 m. Find the work.” A sample answer (written by the teacher for practice):"
        }
       },
       {
        "p": {
         "vi": "“A = F·s·cos α = 150 × 20 × cos 30 = 150 × 20 × 0,154 ≈ 463 J.”",
         "en": "“A = F·s·cos α = 150 × 20 × cos 30 = 150 × 20 × 0.154 ≈ 463 J.”"
        }
       },
       {
        "ds": [
         {
          "vi": "Lỗi: máy tính đang để chế độ **radian** (cos 30 rad ≈ 0,154). Đúng: cos 30° ≈ 0,866 → A ≈ **2 598 J**. **[NLc]**",
          "en": "Error: the calculator is in **radian** mode (cos 30 rad ≈ 0.154). Correct: cos 30° ≈ 0.866 → A ≈ **2 598 J**. **[NLc]**"
         },
         {
          "vi": "Kiểm tra nhanh: A phải nhỏ hơn F·s = 3 000 J nhưng không nhỏ quá nhiều khi α nhỏ.",
          "en": "Quick check: A must be less than F·s = 3 000 J, but not much less when α is small."
         },
         {
          "vi": "Bảng tính: ô công `=B2*C2*COS(RADIANS(D2))` – nhập nhiều lực, mỗi lực một dòng, rồi tính tổng công. **[NLc]**",
          "en": "Spreadsheet: work cell `=B2*C2*COS(RADIANS(D2))` – one row for each force, then add up the total work. **[NLc]**"
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**AI giúp tiết kiệm năng lượng [NLa]:**",
         "en": "**AI helps save energy [NLa]:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Điều hoà, tủ lạnh “thông minh” tự điều chỉnh theo nhiệt độ, thói quen → giảm điện năng tiêu thụ.",
          "en": "“Smart” air conditioners and fridges adjust to the temperature and to our habits → they use less electricity."
         },
         {
          "vi": "Lưới điện thông minh dự báo nhu cầu, phối hợp điện mặt trời, điện gió.",
          "en": "Smart grids predict demand and combine solar and wind power."
         },
         {
          "vi": "Robot, dây chuyền tối ưu đường đi → thực hiện cùng công với ít năng lượng hao phí hơn.",
          "en": "Robots and production lines plan better paths → the same work with less wasted energy."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Câu trả lời AI cho A ≈ 463 J. Cách kiểm chứng tốt nhất là gì?",
          "en": "An AI says A ≈ 463 J. What is the best way to check it?"
         },
         "chon": [
          {
           "vi": "Tự tính lại bằng công thức, kiểm tra chế độ độ (DEG) của máy tính",
           "en": "Recalculate with the formula and check that the calculator is in degree (DEG) mode"
          },
          {
           "vi": "Hỏi lại AI, nếu nó nói giống thì đúng",
           "en": "Ask the AI again – if it says the same, it is right"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "AI có thể lặp lại cùng một lỗi; phải kiểm chứng bằng kiến thức vật lí.",
          "en": "An AI can repeat the same mistake; we must check with physics."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "AI answers can look correct but still be wrong.",
     "Câu trả lời của AI trông có vẻ đúng nhưng vẫn có thể sai."
    ],
    [
     "Here the cosine is in radians, not degrees. The correct answer is about two thousand six hundred joules.",
     "Ở đây cos tính theo radian, không phải độ. Đáp số đúng khoảng 2 600 jun."
    ],
    [
     "AI can also help us save energy at home and in factories.",
     "AI cũng giúp ta tiết kiệm năng lượng ở nhà và trong nhà máy."
    ]
   ],
   "hoiGV": [
    [
     "What is cos 30 degrees?",
     "cos 30° bằng bao nhiêu?",
     "About 0.866 (√3/2)."
    ],
    [
     "Suggest one way AI could save energy in our school.",
     "Đề xuất một cách AI có thể giúp trường ta tiết kiệm năng lượng.",
     "Sensors turn off lights and fans in empty rooms (cảm biến tắt đèn, quạt khi phòng trống)."
    ]
   ],
   "lenh": [
    [
     "Find the mistake in the AI answer.",
     "Tìm lỗi sai trong câu trả lời của AI."
    ],
    [
     "Check your calculator mode: DEG, not RAD.",
     "Kiểm tra chế độ máy tính: DEG, không phải RAD."
    ]
   ],
   "tu": [
    [
     "radian",
     "/ˈreɪdiən/",
     "ra-đi-an"
    ],
    [
     "degree",
     "/dɪˈɡriː/",
     "độ"
    ],
    [
     "smart grid",
     "/smɑːt ɡrɪd/",
     "lưới điện thông minh"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (vai trò AI trong tối ưu hiệu suất, quản lí năng lượng bền vững) và khung 3439 NLa, NLc của Phụ lục I/III. Câu trả lời “AI” là mẫu do giáo viên soạn, cài lỗi radian (rất hay gặp ở học sinh) – không cần mạng. Đã tính lại: 150·20·cos 30° = 2 598,1 J; 150·20·cos(30 rad) = 462,8 J. Hàm Excel/Google Trang tính: COS nhận radian nên cần RADIANS(). Phần NLa: cho học sinh đề xuất ý tưởng 1 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập tính công",
    "en": "Period 2 · Activity 3. Practice: calculating work"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Practice: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 1.** Một người kéo một hòm gỗ trượt trên sàn nhà bằng sợi dây hợp với phương ngang góc 30°. Lực tác dụng lên dây bằng 150 N. Công của lực đó khi hòm trượt 20 m bằng",
       "en": "**Question 1.** A person pulls a wooden box along the floor with a rope at 30° to the horizontal. The force on the rope is 150 N. The work done by this force when the box slides 20 m is"
      },
      "chon": [
       {
        "vi": "1 895 J",
        "en": "1 895 J"
       },
       {
        "vi": "2 985 J",
        "en": "2 985 J"
       },
       {
        "vi": "2 598 J",
        "en": "2 598 J"
       },
       {
        "vi": "1 985 J",
        "en": "1 985 J"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "A = 150·20·cos 30° = 3 000·0,866 ≈ 2 598 J.",
       "en": "A = 150 × 20 × cos 30° = 3 000 × 0.866 ≈ 2 598 J."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 2.** Một vật khối lượng 3 kg rơi tự do từ độ cao h không vận tốc đầu; trong 5 s đầu vật chưa chạm đất. Lấy g = 10 m/s². Công của trọng lực trong thời gian đó bằng",
       "en": "**Question 2.** A 3 kg object falls freely from rest; it has not reached the ground after 5 s. Take g = 10 m/s². The work done by gravity in this time is"
      },
      "chon": [
       {
        "vi": "3 750 J",
        "en": "3 750 J"
       },
       {
        "vi": "375 J",
        "en": "375 J"
       },
       {
        "vi": "7 500 J",
        "en": "7 500 J"
       },
       {
        "vi": "150 J",
        "en": "150 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Quãng đường rơi: s = ½gt² = ½·10·5² = 125 m. A = mg·s = 3·10·125 = 3 750 J (trọng lực cùng hướng chuyển động, α = 0°).",
       "en": "Distance fallen: s = ½gt² = ½ × 10 × 5² = 125 m. A = mg·s = 3 × 10 × 125 = 3 750 J (gravity is in the direction of motion, α = 0°)."
      }
     }
    }
   ],
   "giang": [
    [
     "Two quick questions. Use your calculators – degree mode!",
     "Hai câu hỏi nhanh. Dùng máy tính – chế độ độ nhé!"
    ],
    [
     "In question two, first find the distance fallen.",
     "Ở câu hai, trước hết tìm quãng đường rơi."
    ]
   ],
   "hoiGV": [
    [
     "In question two, what is the angle between gravity and the displacement?",
     "Ở câu 2, góc giữa trọng lực và độ dịch chuyển là bao nhiêu?",
     "0° – both point down (cùng hướng xuống)."
    ]
   ],
   "lenh": [
    [
     "You have two minutes. Then show your answer with your fingers: one, two, three or four.",
     "Các em có hai phút. Sau đó giơ ngón tay: 1, 2, 3 hoặc 4."
    ]
   ],
   "tu": [
    [
     "free fall",
     "/friː fɔːl/",
     "rơi tự do"
    ],
    [
     "gravity",
     "/ˈɡrævəti/",
     "trọng lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint của thầy, 2 câu trắc nghiệm cuối. Câu 2 bị mất số liệu (khối lượng, g) khi đọc PowerPoint → dựng lại m = 3 kg, g = 10 m/s² vì khớp cả 4 phương án (3 750 J đúng; 7 500 J = quên ½; 150 J = mgt; 375 J = sai bậc 10). Thầy/cô đối chiếu với PowerPoint gốc."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập tính công",
    "en": "Period 2 · Activity 3. Practice: calculating work"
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
         "vi": "Lực 20 N cùng hướng chuyển động, vật đi 3 m. Công của lực là",
         "en": "A 20 N force acts in the direction of motion. The object moves 3 m. The work is"
        },
        "chon": [
         "60 J",
         "23 J",
         "6,7 J / 6.7 J",
         "0 J"
        ],
        "dung": 0,
        "dap": {
         "vi": "A = 20·3 = 60 J.",
         "en": "A = 20 × 3 = 60 J."
        }
       },
       {
        "cau": {
         "vi": "Lực vuông góc với hướng dịch chuyển thì công của lực bằng bao nhiêu?",
         "en": "A force is at right angles to the displacement. How much work does it do?"
        },
        "dap": {
         "vi": "A = 0 vì cos 90° = 0.",
         "en": "A = 0 because cos 90° = 0."
        }
       },
       {
        "cau": {
         "vi": "Lực ma sát trượt thường sinh công gì?",
         "en": "What kind of work does sliding friction usually do?"
        },
        "chon": [
         "công cản / resistive work",
         "công phát động / driving work",
         "không sinh công / no work"
        ],
        "dung": 0,
        "dap": {
         "vi": "Ma sát ngược hướng chuyển động, α = 180° → A < 0.",
         "en": "Friction is opposite to the motion, α = 180° → A < 0."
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
         "vi": "1 kWh bằng bao nhiêu jun?",
         "en": "How many joules are there in 1 kWh?"
        },
        "chon": [
         "3,6·10⁶ J / 3.6 × 10⁶ J",
         "1 000 J",
         "3 600 J",
         "4,186 J / 4.186 J"
        ],
        "dung": 0,
        "dap": {
         "vi": "1 kWh = 1 000 W × 3 600 s = 3,6·10⁶ J.",
         "en": "1 kWh = 1 000 W × 3 600 s = 3.6 × 10⁶ J."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: A = F·s·cos α",
         "en": "Read aloud in English: A = F·s·cos α"
        },
        "dap": {
         "vi": "“Work equals force times displacement times cos alpha.”",
         "en": "“Work equals force times displacement times cos alpha.”"
        }
       },
       {
        "cau": {
         "vi": "Em xách cặp đi đều 10 m trên đường nằm ngang. Lực của tay lên cặp sinh công bao nhiêu?",
         "en": "You carry a bag 10 m along a level road at a steady speed. How much work does your hand's force do on the bag?"
        },
        "dap": {
         "vi": "0 J: lực thẳng đứng, dịch chuyển nằm ngang (α = 90°).",
         "en": "0 J: the force is vertical, the displacement is horizontal (α = 90°)."
        }
       },
       {
        "cau": {
         "vi": "Nâng đều vật 2 kg lên cao 1,5 m (g = 9,8 m/s²). Công tối thiểu là",
         "en": "You lift a 2 kg object 1.5 m at a steady speed (g = 9.8 m/s²). The minimum work is"
        },
        "chon": [
         "29,4 J / 29.4 J",
         "3 J",
         "13,1 J / 13.1 J",
         "19,6 J / 19.6 J"
        ],
        "dung": 0,
        "dap": {
         "vi": "A = mgh = 2·9,8·1,5 = 29,4 J.",
         "en": "A = mgh = 2 × 9.8 × 1.5 = 29.4 J."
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
   "meo": "Ôn các ý chính của bài. Đã tính lại mọi đáp số (20·3 = 60 J; 2·9,8·1,5 = 29,4 J; 1 kWh = 3,6·10⁶ J). Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”. Trò chơi 3 phút: mở khoảng 5 hộp (mỗi đội ít nhất 1 hộp); hộp chưa mở dùng ôn đầu tiết sau."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: công trong đời sống",
    "en": "Period 2 · Activity 4. Application: work in everyday life"
   },
   "tieu": {
    "vi": "Vận dụng: Dự án STEM “Xe thế năng”",
    "en": "Real life: STEM project “Gravity-powered car”"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Nhiệm vụ (làm ở nhà, theo nhóm, 2 tuần):** chế tạo xe chạy nhờ một vật nặng rơi xuống kéo dây quấn quanh trục bánh xe.",
         "en": "**Task (at home, in groups, 2 weeks):** build a car that moves when a falling weight pulls a string wound round its axle."
        }
       },
       {
        "ds": [
         {
          "vi": "Thiết kế bản vẽ bằng phần mềm (PowerPoint, Tinkercad…) hoặc giấy; ghi kích thước. **[5.3.NC1a]**",
          "en": "Draw your design with software (PowerPoint, Tinkercad…) or on paper; write the sizes. **[5.3.NC1a]**"
         },
         {
          "vi": "Chế tạo từ vật liệu tái chế: hộp sữa, ống hút, nắp chai, que xiên.",
          "en": "Build it from recycled materials: milk cartons, straws, bottle caps, skewers."
         },
         {
          "vi": "Đo: khối lượng vật nặng m, độ cao rơi h, quãng đường xe chạy. Tính thế năng ban đầu mgh, giải thích năng lượng đi đâu.",
          "en": "Measure the weight's mass m, the drop height h and the distance the car travels. Calculate mgh and explain where the energy goes."
         },
         {
          "vi": "Quay video ngắn, báo cáo bằng một slide.",
          "en": "Film a short video and report on one slide."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Chuyển hoá năng lượng:** thế năng của vật nặng → động năng của xe + nhiệt năng (ma sát ở trục, bánh xe). Tổng năng lượng được bảo toàn.",
         "en": "**Energy changes:** potential energy of the weight → kinetic energy of the car + thermal energy (friction at the axles and wheels). The total energy is conserved."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Muốn xe chạy xa hơn, nhóm em nên làm gì?",
          "en": "How can your group make the car go further?"
         },
         "chon": [
          {
           "vi": "Giảm ma sát ở trục bánh xe",
           "en": "Reduce friction at the axles"
          },
          {
           "vi": "Tăng ma sát ở trục bánh xe",
           "en": "Increase friction at the axles"
          },
          {
           "vi": "Giảm độ cao rơi của vật nặng",
           "en": "Lower the drop height of the weight"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Ít ma sát → ít năng lượng hao phí thành nhiệt → xe nhận nhiều cơ năng hơn.",
          "en": "Less friction → less energy wasted as heat → more mechanical energy for the car."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Your project is a gravity-powered car. A falling weight makes the car move.",
     "Dự án của các em là xe thế năng. Vật nặng rơi xuống làm xe chuyển động."
    ],
    [
     "Use recycled materials. Measure, calculate and explain the energy changes.",
     "Dùng vật liệu tái chế. Đo, tính và giải thích sự chuyển hoá năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "Why does the car stop in the end?",
     "Vì sao cuối cùng xe dừng lại?",
     "Friction turns its kinetic energy into thermal energy (ma sát biến động năng thành nhiệt năng)."
    ]
   ],
   "lenh": [
    [
     "Make groups of five and choose a group leader.",
     "Lập nhóm năm bạn và bầu nhóm trưởng."
    ]
   ],
   "tu": [
    [
     "axle",
     "/ˈæksl/",
     "trục bánh xe"
    ],
    [
     "recycled",
     "/ˌriːˈsaɪkld/",
     "tái chế"
    ],
    [
     "project",
     "/ˈprɒdʒekt/",
     "dự án"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Theo Phụ lục I (năng lực: dự án STEM “Xe thế năng” minh hoạ bảo toàn năng lượng; năng lực số 5.3.NC1a). Trên lớp chỉ giao nhiệm vụ 3 phút; sản phẩm báo cáo sau Bài 27. Thế năng học kĩ ở Bài 25 – ở đây chỉ nêu ý. Nhắc an toàn khi dùng dao, keo nến."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: công trong đời sống",
    "en": "Period 2 · Activity 4. Application: work in everyday life"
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
        "energy",
        "năng lượng"
       ],
       [
        "mechanical work",
        "công cơ học"
       ],
       [
        "driving work",
        "công phát động"
       ],
       [
        "resistive work",
        "công cản"
       ],
       [
        "chemical energy",
        "hoá năng"
       ],
       [
        "thermal energy",
        "nhiệt năng"
       ],
       [
        "law of conservation of energy",
        "định luật bảo toàn năng lượng"
       ],
       [
        "point of application",
        "điểm đặt của lực"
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
     "What is the difference between driving work and resistive work?",
     "Công phát động và công cản khác nhau thế nào?",
     "Driving work is positive (α < 90°); resistive work is negative (α > 90°)."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Theo tài liệu tập huấn: 5 cặp thẻ là từ khoá của bảng từ vựng (slide 4) – energy, mechanical work, driving work, resistive work, law of conservation of energy – dùng làm phần kiểm tra nhanh từ vựng cuối bài."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: công trong đời sống",
    "en": "Period 2 · Activity 4. Application: work in everyday life"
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
        "vi": "Công là đại lượng vectơ.",
        "en": "Work is a vector.",
        "dung": false,
        "giai": {
         "vi": "Sai. Công là đại lượng vô hướng.",
         "en": "False. Work is a scalar."
        }
       },
       {
        "vi": "1 J = 1 N·m.",
        "en": "1 J = 1 N·m.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khi α = 90°, lực không sinh công.",
        "en": "When α = 90°, the force does no work.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì cos 90° = 0.",
         "en": "True, because cos 90° = 0."
        }
       },
       {
        "vi": "Quả bóng nảy thấp dần chứng tỏ năng lượng bị mất đi.",
        "en": "A ball that bounces lower each time shows that energy is destroyed.",
        "dung": false,
        "giai": {
         "vi": "Sai. Cơ năng chuyển thành nhiệt năng và năng lượng âm; tổng năng lượng bảo toàn.",
         "en": "False. Mechanical energy becomes thermal and sound energy; the total energy is conserved."
        }
       },
       {
        "vi": "Miếng đồng nóng lên trên ngọn lửa là do thực hiện công.",
        "en": "A piece of copper gets hot in a flame because work is done on it.",
        "dung": false,
        "giai": {
         "vi": "Sai. Đó là truyền nhiệt.",
         "en": "False. That is heating."
        }
       },
       {
        "vi": "Dùng mặt phẳng nghiêng (không ma sát) được lợi về lực nhưng không được lợi về công.",
        "en": "A frictionless ramp needs less force but does not reduce the work.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Công của lực ma sát trượt luôn dương.",
        "en": "The work done by sliding friction is always positive.",
        "dung": false,
        "giai": {
         "vi": "Sai. Thường là công cản (âm).",
         "en": "False. It is usually resistive work (negative)."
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
    "vi": "Tiết 2 · HĐ4. Vận dụng: công trong đời sống",
    "en": "Period 2 · Activity 4. Application: work in everyday life"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Năng lượng: khả năng thực hiện công; nhiều dạng; đơn vị J. Năng lượng không tự sinh ra, không tự mất đi, chỉ chuyển hoá hoặc truyền đi.",
       "en": "Energy: the ability to do work; many forms; unit J. Energy cannot be created or destroyed; it only changes form or moves."
      },
      {
       "vi": "Truyền năng lượng: thực hiện công, truyền nhiệt, phát ra tia mang năng lượng.",
       "en": "Energy transfer: doing work, heating, giving out rays."
      },
      {
       "vi": "Công: **A = F·s·cos α** (J); 1 J = 1 N·m.",
       "en": "Work: **A = F·s·cos α** (J); 1 J = 1 N·m."
      },
      {
       "vi": "α < 90°: công phát động; α = 90°: không sinh công; α > 90°: công cản.",
       "en": "α < 90°: driving work; α = 90°: no work; α > 90°: resistive work."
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
       "vi": "Hoàn thành áp phích số “3 cách tiết kiệm điện ở nhà” (slide 13) và bắt đầu dự án xe thế năng (slide 23).",
       "en": "Finish your digital poster “3 ways to save electricity at home” (slide 13) and start the gravity-powered car project (slide 23)."
      },
      {
       "vi": "Bài tập nhiều lực (slide 18) nếu chưa làm xong.",
       "en": "Finish the several-forces problem (slide 18) if you have not done it."
      },
      {
       "vi": "Kéo vali bằng lực 50 N, tay kéo hợp phương ngang 60°, đi 40 m. Tính công của lực kéo. (Đáp số: 1 000 J)",
       "en": "You pull a suitcase with a 50 N force at 60° to the horizontal for 40 m. Find the work done. (Answer: 1 000 J)"
      },
      {
       "vi": "Đọc trước Bài 24. Công suất.",
       "en": "Read Lesson 24. Power."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Energy is the ability to do work.",
     "Cùng tổng kết. Năng lượng là khả năng thực hiện công."
    ],
    [
     "Work equals F times s times cos alpha.",
     "Công bằng F·s·cos α."
    ],
    [
     "Next lesson: power – how fast work is done. Thank you, class. See you next time!",
     "Bài sau: công suất – thực hiện công nhanh hay chậm. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "When does a force do no work?",
     "Khi nào lực không sinh công?",
     "When it is at right angles to the displacement, or when nothing moves (vuông góc với dịch chuyển hoặc không dịch chuyển)."
    ],
    [
     "What is the unit of work?",
     "Đơn vị của công là gì?",
     "The joule, J (jun)."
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
   "meo": "Tổng kết theo PowerPoint (kết luận định luật bảo toàn, công thức tính công) và Phụ lục I. Bài vali đã tính lại: 50·40·cos 60° = 1 000 J. Trang bai/vl10-b23-nang-luong-cong-co-hoc có câu tự kiểm tra và đề luyện tập Bài 23 để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 24. Công suất.",
      "en": "See you in Lesson 24. Power."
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
