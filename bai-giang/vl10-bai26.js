/* Bài giảng song ngữ – Vật lí 10 – Bài 26. Cơ năng và định luật bảo toàn cơ năng
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 26 - Cơ năng và định luật bảo toàn cơ năng.pptx" (Google Drive, thư mục LÝ 10).
     CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT: tệp nặng khoảng 64 MB, công cụ đọc Drive trả về rỗng (đã thử hai lần) và
     vượt giới hạn tải 10 MB → bài soạn theo SGK Vật lí 10, Phụ lục I/III và trang bài học đã có.
   - Một số câu hỏi ôn tập lấy từ phần khởi động "Hộp quà may mắn" trong PowerPoint Bài 27 của thầy (ôn Bài 26):
     cơ năng vật 2 kg ở độ cao 5 m; vật rơi từ 10 m; nhảy sào. Đáp án câu "con lắc tại vị trí cân bằng" trong PowerPoint
     Bài 27 ghi C (cơ năng bằng không) – sai; ở đây dùng đáp án đúng: động năng cực đại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 25;
     năng lực số 3.1.NC1a, 5.3.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLd, NLc.
   - Trang bài học bai/vl10-b26-co-nang-bao-toan.json (tên tiếng Anh của bài, thuật ngữ, ví dụ minh hoạ, câu tự kiểm tra)
     và đề de/vl10-bai26-co-nang.txt (câu 6, 7, 8).
   Hình: dùng lại ../bai/hinh/vl10-b26-con-lac.svg, ../bai/hinh/vl10-b26-vat-roi-nang-luong.svg;
   hình mới tự vẽ: vl10-bai26/thi-nghiem-mang-nghieng.svg (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: tiếng Việt W_đ, W_t, W (cơ năng); tiếng Anh E_k (KE), E_p (PE), W (mechanical energy).
   Thầy/cô nên kiểm tra lại:
   - Tiến trình, hoạt động khởi động và bài tập: do chưa đọc được PowerPoint Bài 26 nên khởi động (ô chữ ôn Bài 25,
     tình huống tàu lượn) và các ví dụ là do người soạn chọn; nếu PowerPoint có hoạt động riêng, thay vào slide 5–6.
   - Bảng số liệu thí nghiệm xe lăn – cổng quang (slide 16–17) là SỐ LIỆU MINH HOẠ (đã tính lại), không phải số đo thật.
   - Tên mục I–IV theo trang bài học của trang web; số thứ tự hình/mục trong SGK có thể khác.
   Rà soát 13/12/2026: tính lại mọi phép tính; sửa bảng xe lăn hàng h = 0,30 m (0,02/0,0086 = 2,326 → v = 2,33 m/s,
   W_đ = 1,357 J, tỉ số 92,3%; trước ghi 2,32 m/s, 1,346 J, 91,5%); thay 2 hình dùng chung bằng bản sao song ngữ
   vl10-bai26/con-lac.svg, vat-roi-nang-luong.svg (chỉ có tiếng Việt, chỉ số dưới bằng tspan, chữ đè đường mốc); thêm hình
   con-lac-do-cao.svg (slide 13, h = l(1 − cos α)) và ma-sat-may-cong.svg (slide 14); thêm slide 15 thí nghiệm (PhET
   Pendulum Lab màn hình Energy + video con lắc quả bowling của Sprott, phần thêm), đánh số lại slide 16–25 và các chỗ
   nhắc số slide; thêm khbd (7 hoạt động), lenh cho slide 3, 20.
   Thầy xem lại: PowerPoint Bài 26 vẫn chưa đối chiếu được (tệp quá lớn); kí hiệu bài này W_đ, W_t / E_k, E_p, còn Bài 25
   dùng Wđ, Wt / KE, PE – có thể thống nhất.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (20'), HĐ2.2. (18'), HĐ2.3. (17'), HĐ3. (17'), HĐ4. (11'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai26",
 "tomTat": "../#/bai/bai-26-co-nang-va-dinh-luat-bao-toan-co-nang",
 "tieuDe": {
  "vi": "Bài 26. Cơ năng và định luật bảo toàn cơ năng",
  "en": "Lesson 26. Mechanical energy and the law of conservation of mechanical energy"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 25 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Con lắc đơn: quả nặng 0,5–1 kg, dây 0,5–1 m, giá treo; thước đo độ cao.",
     "en": "A simple pendulum: a 0.5–1 kg bob, a 0.5–1 m string, a stand; a ruler to measure height."
    },
    {
     "vi": "Bộ thí nghiệm xe lăn – máng nghiêng – cổng quang – đồng hồ đo thời gian hiện số (nếu trường có), tấm chắn rộng 2,0 cm.",
     "en": "A cart, an inclined track, a light gate and a digital timer (if the school has them), a 2.0 cm card."
    },
    {
     "vi": "Phiếu học tập (bảng chuyển hoá năng lượng, bảng số liệu); thẻ Đúng/Sai; mẫu báo cáo nhóm trên Google Docs/Padlet.",
     "en": "Worksheets (energy-change table, data table); TRUE/FALSE cards; a group report template in Google Docs or Padlet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 25 (động năng, thế năng, công của trọng lực); mỗi nhóm một điện thoại có bảng tính; vật liệu dự án “Xe thế năng” (giao trước).",
     "en": "Review Lesson 25 (KE, PE, work done by gravity); one phone with a spreadsheet per group; materials for the gravity-powered car project (given earlier)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 2 – The Water Rocket Challenge, chương Năng lượng – Công – Công suất). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 2 – The Water Rocket Challenge, chapter on energy, work and power). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 19, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "mechanical energy",
     "am": "/mɪˈkænɪkl ˈenədʒi/",
     "nghia": "cơ năng",
     "cau": "The mechanical energy of an object is the sum of its kinetic energy and its potential energy: W = E_k + E_p."
    },
    {
     "tu": "to convert into one another / interconvert",
     "am": "/kənˈvɜːt ˈɪntə wʌn əˈnʌðə(r)/ · /ˌɪntəkənˈvɜːt/",
     "nghia": "chuyển hoá qua lại lẫn nhau",
     "cau": "As an object moves, its kinetic energy and potential energy can continuously convert into one another."
    },
    {
     "tu": "law of conservation of mechanical energy",
     "am": "/lɔː əv ˌkɒnsəˈveɪʃn əv mɪˈkænɪkl ˈenədʒi/",
     "nghia": "định luật bảo toàn cơ năng",
     "cau": "The law of conservation of mechanical energy states that if an object moves under the action of gravity alone, its mechanical energy remains constant."
    },
    {
     "tu": "under the action of gravity alone",
     "am": "/ˈʌndə ði ˈækʃn əv ˈɡrævəti əˈləʊn/",
     "nghia": "chỉ chịu tác dụng của trọng lực",
     "cau": "When air resistance and other forces are negligible, an object falls under the action of gravity alone."
    },
    {
     "tu": "pendulum",
     "am": "/ˈpendjələm/",
     "nghia": "con lắc",
     "cau": "As a pendulum swings, its potential energy converts to kinetic energy and back again, while its mechanical energy stays constant."
    },
    {
     "tu": "pile driver / ram",
     "am": "/ˈpaɪl ˌdraɪvə(r)/ · /ræm/",
     "nghia": "búa máy / quả nặng của máy đóng cọc",
     "cau": "The potential energy of the raised ram of a pile driver is converted to kinetic energy when the ram is released and falls."
    },
    {
     "tu": "roller coaster",
     "am": "/ˈrəʊlə ˌkəʊstə(r)/",
     "nghia": "tàu lượn siêu tốc",
     "cau": "A roller coaster car speeds up as it goes down a dip and slows down as it climbs the next hill; its mechanical energy stays nearly constant."
    },
    {
     "tu": "to swing",
     "am": "/swɪŋ/",
     "nghia": "dao động, đung đưa",
     "cau": "A pendulum bob released from one side will swing to approximately the same height on the other side."
    },
    {
     "tu": "summit / dip (of a track)",
     "am": "/ˈsʌmɪt/ · /dɪp/",
     "nghia": "đỉnh / đáy (của đường ray)",
     "cau": "The downhill dip of a roller coaster track converts potential energy into the kinetic energy needed to reach the next summit."
    },
    {
     "tu": "to strike (an object)",
     "am": "/straɪk/",
     "nghia": "va chạm, đập vào",
     "cau": "The falling ram of a pile driver uses its kinetic energy to do work as it strikes the pile."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, phát biểu định luật",
       "en": "Defining a quantity and stating a law"
      },
      "mau": [
       "Mechanical energy is the sum of kinetic energy and potential energy.",
       "If an object moves under the action of gravity alone, its mechanical energy is conserved."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sự chuyển hoá năng lượng",
       "en": "Describing energy changes"
      },
      "mau": [
       "From A to O, the height decreases, so potential energy converts into kinetic energy.",
       "At the highest point, the kinetic energy is zero and the potential energy is maximum."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The mechanical energy at the top is … joules.",
       "The speed just before the ball hits the ground is … metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích vì sao cơ năng không được bảo toàn",
       "en": "Explaining why mechanical energy is not conserved"
      },
      "mau": [
       "The mechanical energy decreases because friction does negative work.",
       "Part of the mechanical energy changes into thermal energy, so the second hill must be lower."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi mô tả con lắc, điền bảng chuyển hoá, trình bày ví dụ theo các bước (chọn mốc – viết cơ năng tại hai vị trí – áp dụng bảo toàn), giải thích hao hụt trong thí nghiệm xe lăn và trả lời câu hỏi tàu lượn.",
     "en": "Ss produce English sentences when they describe the pendulum, complete the energy-change table, present the examples step by step (choose the reference level – write the mechanical energy at two positions – apply conservation), explain the energy loss in the cart experiment and answer the roller coaster question."
    }
   },
   "c4": {
    "content": {
     "vi": "Sự chuyển hoá qua lại giữa động năng và thế năng; cơ năng W = W_đ + W_t = ½mv² + mgh; định luật bảo toàn cơ năng khi vật chỉ chịu tác dụng của trọng lực; khi có ma sát W₂ − W₁ = A_ms.",
     "en": "The interconversion of kinetic and potential energy; mechanical energy W = E_k + E_p = ½mv² + mgh; the law of conservation of mechanical energy when an object moves under gravity alone; with friction, W₂ − W₁ = A_f."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả chuyển hoá năng lượng, phát biểu định luật, trình bày lời giải có đơn vị và giải thích hao hụt năng lượng.",
     "en": "Use the key words and the sentence frames in b) to describe energy changes, state the law, present solutions with units and explain energy losses."
    },
    "cognition": {
     "vi": "Phân tích năng lượng tại các vị trí của con lắc, tàu lượn; suy luận định luật từ công của trọng lực và định lí động năng; so sánh mô hình lí tưởng với số liệu thực nghiệm có ma sát.",
     "en": "Analyse the energy at different positions of a pendulum and a roller coaster; derive the law from the work done by gravity and the work–energy theorem; compare the ideal model with real data that include friction."
    },
    "culture": {
     "vi": "Tàu lượn siêu tốc, xích đu, bập bênh, búa máy đóng cọc ở công trình xây dựng, nhà máy thuỷ điện; trung thực với số liệu thí nghiệm.",
     "en": "Roller coasters, swings, seesaws, pile drivers on building sites and hydropower plants; honesty with experimental data."
    }
   },
   "phieu": {
    "tomTat": [
     "The kinetic energy and the potential energy of an object can convert into one another.",
     "The mechanical energy of an object is the sum of its kinetic energy and its potential energy: W = E_k + E_p = ½mv² + mgh. Its SI unit is the joule (J).",
     "If an object moves in a gravitational field under the action of gravity alone, its mechanical energy is conserved: ½mv₁² + mgh₁ = ½mv₂² + mgh₂.",
     "When friction or air resistance acts, the mechanical energy decreases: W₂ − W₁ = A_f (the work done by friction, a negative value)."
    ],
    "viDu": {
     "de": "A ball of mass 2 kg is released from rest at a height of 20 m above the ground. Ignoring air resistance and taking g = 10 m/s², use the law of conservation of mechanical energy to calculate the speed of the ball just before it hits the ground.",
     "buoc": [
      "Step 1 – Identify the known values and choose the ground as the reference level: m = 2 kg, h₁ = 20 m, v₁ = 0, h₂ = 0. At release: E_k1 = 0, E_p1 = mgh₁ = 2 × 10 × 20 = 400 J, so W₁ = 400 J.",
      "Step 2 – Write the law: the ball moves under the action of gravity alone, so W₂ = W₁. Just before it hits the ground, E_p2 = 0, so E_k2 = ½mv₂² = 400 J.",
      "Step 3 – Substitute and conclude: v₂ = √(2E_k2/m) = √(2 × 400/2) = √400 = 20 m/s. The ball hits the ground at 20 m/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The mechanical energy of an object is:",
      "chon": [
       "only its kinetic energy",
       "only its potential energy",
       "the sum of its kinetic energy and its potential energy",
       "the product of its kinetic energy and its potential energy"
      ],
      "dung": 2,
      "dap": "C. W = E_k + E_p."
     },
     {
      "loai": "chon",
      "de": "The law of conservation of mechanical energy applies exactly when:",
      "chon": [
       "friction acts on the object",
       "air resistance is significant",
       "the object moves under the action of gravity alone",
       "the object is at rest"
      ],
      "dung": 2,
      "dap": "C. Only gravity does work on the object (other forces are absent or do no work), so W stays constant."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks (word bank: convert, gravity, mechanical energy, constant): As an object moves, its kinetic energy and potential energy can ______ into one another. If the object moves under the action of ______ alone, its ______, which is the sum of its kinetic and potential energy, remains ______.",
      "dap": "convert; gravity; mechanical energy; constant."
     },
     {
      "loai": "ghep",
      "de": "Match each situation with the correct description of its energy.",
      "cap": [
       [
        "A ball thrown straight up, at the top of its path (momentarily at rest)",
        "Maximum potential energy, zero kinetic energy"
       ],
       [
        "A ball just before it lands after falling from a height",
        "Minimum potential energy, maximum kinetic energy"
       ],
       [
        "A pendulum bob between its lowest and highest positions",
        "Both kinetic energy and potential energy are non-zero"
       ],
       [
        "A roller coaster car just leaving the top of the first hill, moving very slowly",
        "Large potential energy and only a small kinetic energy"
       ]
      ],
      "dap": "1 – maximum PE, zero KE; 2 – minimum PE, maximum KE; 3 – both non-zero; 4 – large PE, small KE."
     },
     {
      "loai": "giaiThich",
      "de": "A pendulum swings from point A (left, highest), through point B (lowest point), to point C (right, highest); A and C are at the same height above B. Take B as the reference level and ignore air resistance. State the type(s) of mechanical energy the bob has at A, at B and at C, and explain why C is at the same height as A.",
      "dap": "At A: only potential energy (v = 0). At B: only kinetic energy (h = 0, maximum speed). At C: only potential energy, equal to that at A. Only gravity does work (the tension is perpendicular to the velocity), so the mechanical energy is conserved and the bob rises to the same height."
     },
     {
      "loai": "dungSai",
      "de": "A 0.5 kg ball is thrown straight up from the ground at 8 m/s. Ignore air resistance, take g = 10 m/s² and the ground as the reference level.",
      "y": [
       {
        "en": "The mechanical energy of the ball is 16 J.",
        "dung": true
       },
       {
        "en": "At the highest point, the kinetic energy of the ball is 16 J.",
        "dung": false
       },
       {
        "en": "The ball rises to a maximum height of 3.2 m.",
        "dung": true
       },
       {
        "en": "At a height of 1.6 m, the kinetic energy equals the potential energy.",
        "dung": true
       }
      ],
      "dap": "a True: W = ½ × 0.5 × 8² = 16 J. b False: at the top v = 0, so E_k = 0 and E_p = 16 J. c True: 16 = 0.5 × 10 × h → h = 3.2 m. d True: E_p = 0.5 × 10 × 1.6 = 8 J, so E_k = 16 − 8 = 8 J."
     },
     {
      "loai": "tinh",
      "de": "A pendulum bob is pulled aside and released from rest at 0.45 m above its lowest point. Ignore air resistance and take g = 10 m/s². Calculate the speed of the bob at the lowest point.",
      "dap": "Reference level at the lowest point: mgh = ½mv² → v = √(2gh) = √(2 × 10 × 0.45) = √9 = 3 m/s (the mass cancels)."
     },
     {
      "loai": "tinh",
      "de": "An object is released from rest at the top of a smooth slope of height 0.6 m and slides down onto a rough horizontal surface. The coefficient of friction between the surface and the object is 0.5. Take g = 10 m/s². How far does the object travel on the horizontal surface before it stops?",
      "dap": "On the smooth slope W is conserved: E_k at the bottom = mgh. On the rough surface friction does work −μmg·s until E_k = 0: mgh = μmg·s → s = h/μ = 0.6/0.5 = 1.2 m."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 19, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã khôi phục công thức bị mất trong câu ví dụ; câu con lắc nêu rõ mốc thế năng tại B (vì thế năng tại B phụ thuộc mốc) và thêm ý giải thích; thêm câu Đúng/Sai (ném bóng) và câu tính con lắc 0,45 m. Đã kiểm tra lại mọi đáp số."
   },
   "docCongThuc": [
    [
     "W = E_k + E_p",
     "W equals E k plus E p",
     "Mechanical energy equals kinetic energy plus potential energy."
    ],
    [
     "W = ½mv² + mgh",
     "W equals a half m v squared plus m g h",
     "Mechanical energy equals half the mass times speed squared, plus mass times g times height."
    ],
    [
     "½mv₁² + mgh₁ = ½mv₂² + mgh₂",
     "a half m v one squared plus m g h one equals a half m v two squared plus m g h two",
     "The mechanical energy at position 1 equals the mechanical energy at position 2 (gravity alone)."
    ],
    [
     "ΔE_k = −ΔE_p",
     "delta E k equals minus delta E p",
     "The gain in kinetic energy equals the loss in potential energy."
    ],
    [
     "v = √(2gh)",
     "v equals the square root of two g h",
     "The speed of an object after falling a height h from rest under gravity alone."
    ],
    [
     "W₂ − W₁ = A_f",
     "W two minus W one equals A f",
     "The change in mechanical energy equals the work done by friction."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính đúng cơ năng W = ½mv² + mgh, có chọn mốc thế năng và đơn vị J.",
      "en": "Calculates W = ½mv² + mgh correctly, with a chosen reference level and the unit J."
     },
     {
      "vi": "Nêu đúng điều kiện bảo toàn cơ năng và áp dụng để tìm tốc độ, độ cao.",
      "en": "States the condition for conservation of mechanical energy and uses it to find a speed or a height."
     },
     {
      "vi": "Giải thích được hao hụt cơ năng khi có ma sát (thí nghiệm xe lăn, tàu lượn) và tính được công của lực ma sát.",
      "en": "Explains the loss of mechanical energy with friction (the cart experiment, the roller coaster) and calculates the work done by friction."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: mechanical energy, convert into one another, under the action of gravity alone, law of conservation of mechanical energy.",
      "en": "Uses the key words correctly: mechanical energy, convert into one another, under the action of gravity alone, law of conservation of mechanical energy."
     },
     {
      "vi": "Đọc đúng công thức “W equals a half m v squared plus m g h”, mô tả chuyển hoá năng lượng theo mẫu câu.",
      "en": "Reads “W equals a half m v squared plus m g h” correctly and describes energy changes using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức cơ năng và phát biểu điều kiện bảo toàn cơ năng (nói bằng tiếng Anh).",
      "en": "Write the formula for mechanical energy and state the condition for its conservation in English."
     },
     {
      "vi": "Thả vật từ độ cao 5 m (bỏ qua lực cản, g = 10 m/s²). Tính tốc độ khi chạm đất.",
      "en": "An object is dropped from 5 m (no air resistance, g = 10 m/s²). Calculate its speed when it hits the ground."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: mechanical energy, pendulum, under the action of gravity alone.",
      "en": "Write the Vietnamese meaning of 3 words: mechanical energy, pendulum, under the action of gravity alone."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vì sao nhảy sào cao hơn nhảy cao? (7 phút)",
     "en": "Activity 1. Warm-up: why does a pole vaulter go higher than a high jumper? (7 min)"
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
     "vi": "Ôn động năng, thế năng (Bài 25); tạo hứng thú; nêu vấn đề: vì sao dốc đầu tiên của tàu lượn cao nhất.",
     "en": "Review KE and PE (Lesson 25); get interested; raise the question: why is the first hill of a roller coaster the highest?"
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; bảng từ vựng 10 từ khoá; ô chữ 6 hàng, từ khoá ENERGY; tình huống tàu lượn và câu hỏi dự đoán.",
     "en": "Objectives, digital skills and AI; the 10-word vocabulary list; a 6-row crossword with the keyword ENERGY; the roller coaster situation and a prediction question."
    },
    "sanPham": {
     "vi": "Các từ trong ô chữ, từ khoá ENERGY; dự đoán ban đầu của học sinh (chưa chốt).",
     "en": "The crossword answers and the keyword ENERGY; students' first predictions (not yet confirmed)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia 4 đội chơi ô chữ (slide 5, 3 phút): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm; chiếu tình huống tàu lượn (slide 6).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams for the crossword (slide 5, 3 minutes): an answer in English scores 2 points, in Vietnamese 1 point; T shows the roller coaster situation (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 26: mechanical energy and the law of conservation of mechanical energy.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 26: Cơ năng và định luật bảo toàn cơ năng."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's play a crossword. Choose a row and listen to the clue.",
        "Bây giờ chơi ô chữ. Chọn một hàng và nghe gợi ý."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, nghe gợi ý, đánh vần từ; thảo luận cặp 1 phút về tàu lượn, chọn đáp án dự đoán.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a row, listen to the clue and spell the word; Ss discuss the roller coaster in pairs for 1 minute and choose a prediction.",
      "noi": [
       [
        "Listen and repeat: mechanical energy, conservation, pendulum.",
        "Nghe và nhắc lại: mechanical energy, conservation, pendulum."
       ],
       [
        "Let's make a prediction. Discuss with your partner for one minute.",
        "Hãy dự đoán. Thảo luận với bạn bên cạnh trong một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội đúng đánh vần từ; 2–3 học sinh nêu dự đoán “tàu lên được cao bao nhiêu nếu không có ma sát”.",
      "en": "The correct team spells the word; 2–3 Ss give their prediction of how high the train can go with no friction.",
      "noi": [
       [
        "Spell the word, please.",
        "Em đánh vần từ đó nhé."
       ],
       [
        "What do you think? How high can the train go?",
        "Em nghĩ sao? Tàu lên được cao bao nhiêu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt từ khoá ENERGY, chưa chốt dự đoán: “Cuối bài ta sẽ kiểm tra” (quay lại ở slide 21).",
      "en": "T confirms the keyword ENERGY but does not confirm the prediction yet: “We will check it at the end of the lesson” (back on slide 21).",
      "noi": [
       [
        "The keyword is ENERGY. We will check your predictions at the end of the lesson.",
        "Từ khoá là ENERGY. Cuối bài chúng ta sẽ kiểm tra dự đoán của các em."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Sự chuyển hoá giữa động năng và thế năng. Cơ năng (20 phút)",
     "en": "Activity 2.1. Kinetic and potential energy transfer. Mechanical energy (20 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Phân tích sự chuyển hoá qua lại giữa động năng và thế năng (con lắc, vật ném lên, vật trượt trên máng, vật rơi); phát biểu định nghĩa cơ năng, viết W = ½mv² + mgh.",
     "en": "Analyse how KE and PE change into each other (pendulum, thrown object, curved track, free fall); define mechanical energy, W = ½mv² + mgh."
    },
    "noiDung": {
     "vi": "Thí nghiệm con lắc đơn và hình cột năng lượng tại A, O, B; bảng chuyển hoá cho 3 chuyển động; định nghĩa, biểu thức cơ năng, sự phụ thuộc vào mốc.",
     "en": "The pendulum demo and the energy bars at A, O, B; the energy-change table for 3 motions; the definition and formula of mechanical energy; the reference level."
    },
    "sanPham": {
     "vi": "Bảng chuyển hoá năng lượng hoàn chỉnh; câu trả lời câu hỏi nhanh; W = 20 J (vật 0,2 kg).",
     "en": "The completed energy-change table; quick-question answers; W = 20 J (the 0.2 kg object)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm thí nghiệm con lắc thật, yêu cầu học sinh chỉ chỗ quả nặng nhanh nhất (slide 7); giao cặp điền bảng chuyển hoá (slide 8); giảng định nghĩa cơ năng, giao câu hỏi nhanh (slide 9).",
      "en": "T demonstrates a real pendulum and asks Ss to point to where the bob is fastest (slide 7); T asks Ss to complete the energy-change table in pairs (slide 8); T explains the definition of mechanical energy and gives a quick question (slide 9).",
      "noi": [
       [
        "Watch the pendulum carefully. Where is the bob fastest?",
        "Quan sát con lắc thật kĩ. Quả nặng nhanh nhất ở đâu?"
       ],
       [
        "Work in pairs. Fill in the table with your partner.",
        "Làm theo cặp. Cùng bạn điền bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát con lắc, mô tả bằng câu tiếng Anh ngắn (“From A to O, PE changes into KE”); điền bảng; tính cơ năng vật 0,2 kg.",
      "en": "Ss observe the pendulum and describe it in short English sentences (“From A to O, PE converts into KE”); they complete the table and calculate the mechanical energy of the 0.2 kg object.",
      "noi": [
       [
        "Use this sentence: “From A to O, potential energy converts into kinetic energy.”",
        "Dùng mẫu câu: “Từ A đến O, thế năng chuyển hoá thành động năng.”"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày từng dòng bảng; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Ss present the table row by row; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Can you read the first row for us?",
        "Em đọc dòng đầu tiên cho cả lớp nhé."
       ],
       [
        "Raise your hand if you think the answer is A.",
        "Giơ tay nếu em nghĩ đáp án là A."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: độ cao giảm thì thế năng giảm, động năng tăng và ngược lại; cơ năng W = W_đ + W_t, đơn vị J, giá trị phụ thuộc mốc thế năng.",
      "en": "T concludes: when the height decreases, PE decreases and KE increases, and the other way round; mechanical energy W = E_k + E_p, unit J, and its value depends on the reference level.",
      "noi": [
       [
        "Mechanical energy is the sum of kinetic energy and potential energy.",
        "Cơ năng là tổng động năng và thế năng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Định luật bảo toàn cơ năng (18 phút)",
     "en": "Activity 2.2. The law of conservation of mechanical energy (18 min)"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: thí nghiệm biểu diễn (trực quan), đàm thoại gợi mở. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: demonstration experiment (visual), guided questioning. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Thiết lập và phát biểu định luật bảo toàn cơ năng; nêu điều kiện áp dụng, hệ quả ΔW_đ = −ΔW_t; giải bài toán vật rơi tự do.",
     "en": "Derive and state the law; give its condition and the result ΔKE = −ΔPE; solve a free-fall problem."
    },
    "noiDung": {
     "vi": "Suy luận từ công của trọng lực và định lí động năng; phát biểu định luật, hệ quả v = √(2g(h₀ − h)); Ví dụ 1: vật 2 kg rơi từ 20 m.",
     "en": "Deriving the law from the work done by gravity and the work–energy theorem; the law and v = √(2g(h₀ − h)); Example 1: a 2 kg object falls 20 m."
    },
    "sanPham": {
     "vi": "Biểu thức ½mv₁² + mgh₁ = ½mv₂² + mgh₂ trong vở; lời giải Ví dụ 1: 400 J; 20 m/s; 10 m.",
     "en": "The expression ½mv₁² + mgh₁ = ½mv₂² + mgh₂ in notebooks; Example 1 answers: 400 J; 20 m/s; 10 m."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn học sinh viết hai biểu thức của A_P rồi so sánh (slide 10); chiếu phát biểu định luật, hỏi điều kiện áp dụng (slide 11); giao Ví dụ 1 cá nhân (slide 12).",
      "en": "T guides Ss to write two expressions for the work done by gravity and compare them (slide 10); T shows the statement of the law and asks when it applies (slide 11); T gives Example 1 to individual Ss (slide 12).",
      "noi": [
       [
        "Write the work done by gravity in two ways. What do you notice?",
        "Viết công của trọng lực theo hai cách. Em nhận thấy gì?"
       ],
       [
        "When can we use this law?",
        "Khi nào ta dùng được định luật này?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh suy luận theo gợi ý; cả lớp đọc to định luật; giải Ví dụ 1 vào vở, đối chiếu với biểu đồ cột năng lượng.",
      "en": "Ss reason step by step with T's hints; the class reads the law aloud; Ss solve Example 1 in their notebooks and check it against the energy bar chart.",
      "noi": [
       [
        "Let's read the law aloud together.",
        "Cả lớp cùng đọc to định luật."
       ],
       [
        "You have four minutes for Example 1. Please start now.",
        "Các em có bốn phút cho Ví dụ 1. Bắt đầu nào."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày suy luận; một học sinh giải Ví dụ 1; lớp chọn đáp án câu hỏi nhanh.",
      "en": "One S presents the derivation on the board; another S solves Example 1; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật: chỉ chịu tác dụng của trọng lực (hoặc lực khác không sinh công) thì W = hằng số; tốc độ không phụ thuộc khối lượng và hình dạng đường đi. Hết tiết 1.",
      "en": "T finalises the law: if an object moves under the action of gravity alone (or other forces do no work), W is constant; the speed does not depend on the mass or the shape of the path. End of period 1.",
      "noi": [
       [
        "If an object moves under the action of gravity alone, its mechanical energy is conserved.",
        "Nếu vật chỉ chịu tác dụng của trọng lực thì cơ năng của vật được bảo toàn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Vận dụng định luật bảo toàn cơ năng (17 phút)",
     "en": "Activity 2.3. Using the conservation law (17 min)"
    },
    "slide": [
     12,
     17
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Thiết lập và phát biểu định luật bảo toàn cơ năng; nêu điều kiện áp dụng, hệ quả ΔW_đ = −ΔW_t; giải bài toán vật rơi tự do. Giải bài tập bảo toàn cơ năng cho vật ném lên, con lắc; tính công của lực ma sát từ độ giảm cơ năng. Kiểm chứng định luật bằng mô phỏng, video thật và thí nghiệm xe lăn – cổng quang; trung thực với số liệu; dựng mô hình lí tưởng trên bảng tính, viết báo cáo nhóm trực tuyến, đánh giá câu trả lời AI (3.1.NC1a, 5.3.NC1a, 2.4.NC1a, NLc, NLd).",
     "en": "Derive and state the law; give its condition and the result ΔKE = −ΔPE; solve a free-fall problem. Solve conservation problems for a thrown ball and a pendulum; find the work done by friction from the loss in W. Test the law with a simulation, a real video and a cart experiment; be honest with data; build an ideal model in a spreadsheet, write an online group report, judge an AI answer."
    },
    "noiDung": {
     "vi": "Suy luận từ công của trọng lực và định lí động năng; phát biểu định luật, hệ quả v = √(2g(h₀ − h)); Ví dụ 1: vật 2 kg rơi từ 20 m. Ví dụ 2 (ném bóng 10 m/s), Ví dụ 3 (con lắc 0,8 m, 60°, hình h = l(1 − cos α)); W₂ − W₁ = A_ms; ví dụ máng cong 1,8 m (hình cột năng lượng). PhET Pendulum Lab (màn hình Energy, thay tham số, bật ma sát); video con lắc quả bowling; bảng số liệu xe lăn (tỉ số W_đ/W_t ≈ 92%); dự án “Xe thế năng”; bảng tính =SQRT(B2^2+2*9.8*A2); câu trả lời AI cài 2 lỗi.",
     "en": "Deriving the law from the work done by gravity and the work–energy theorem; the law and v = √(2g(h₀ − h)); Example 1: a 2 kg object falls 20 m. Example 2 (a ball thrown at 10 m/s), Example 3 (a 0.8 m pendulum at 60°, the h = l(1 − cos α) figure); W₂ − W₁ = A_f; the 1.8 m curved track (energy bar figure). PhET Pendulum Lab (Energy screen, change parameters, add friction); the bowling ball video; the cart data (KE/PE ≈ 92%); the gravity-powered car project; =SQRT(B2^2+2*9.8*A2); an AI answer with 2 mistakes."
    },
    "sanPham": {
     "vi": "Biểu thức ½mv₁² + mgh₁ = ½mv₂² + mgh₂ trong vở; lời giải Ví dụ 1: 400 J; 20 m/s; 10 m. h_max = 5 m; v ≈ 6,32 m/s; v ≈ 2,83 m/s; A_ms = −5,5 J; câu hỏi nhanh −36 J. Dự đoán và kết luận trong vở; bảng số liệu và nhận xét sai số; bảng tính mô hình lí tưởng; chỉ ra 2 lỗi của AI; kế hoạch dự án “Xe thế năng”.",
     "en": "The expression ½mv₁² + mgh₁ = ½mv₂² + mgh₂ in notebooks; Example 1 answers: 400 J; 20 m/s; 10 m. h_max = 5 m; v ≈ 6.32 m/s; v ≈ 2.83 m/s; A_f = −5.5 J; quick question −36 J. Predictions and conclusions; a data table with comments on errors; the ideal-model spreadsheet; the 2 AI mistakes; a plan for the gravity-powered car."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn học sinh viết hai biểu thức của A_P rồi so sánh (slide 10); chiếu phát biểu định luật, hỏi điều kiện áp dụng (slide 11); giao Ví dụ 1 cá nhân (slide 12). GV giao nhóm 1, 2 làm Ví dụ 2; nhóm 3, 4 làm Ví dụ 3 (slide 13, 6 phút); giảng trường hợp có ma sát, cho học sinh xoa tay cảm nhận nhiệt, giao ví dụ máng cong (slide 14). GV yêu cầu dự đoán trước khi chạy mô phỏng và xem video (slide 15, phần thêm, 7 phút); làm thí nghiệm xe lăn hoặc dùng bảng số liệu mẫu (slide 16); giao nhóm dựng bảng tính, tìm lỗi AI và phân công báo cáo (slide 17).",
      "en": "T guides Ss to write two expressions for the work done by gravity and compare them (slide 10); T shows the statement of the law and asks when it applies (slide 11); T gives Example 1 to individual Ss (slide 12). T asks groups 1 and 2 to do Example 2 and groups 3 and 4 to do Example 3 (slide 13, 6 minutes); T explains the case with friction, asks Ss to rub their hands to feel the heat and gives the curved-track example (slide 14). T asks Ss to predict before running the simulation and watching the video (slide 15, extra, 7 minutes); T does the cart experiment or uses the sample data table (slide 16); T asks groups to build the spreadsheet, find the AI's mistakes and share out the report (slide 17).",
      "noi": [
       [
        "Write the work done by gravity in two ways. What do you notice?",
        "Viết công của trọng lực theo hai cách. Em nhận thấy gì?"
       ],
       [
        "When can we use this law?",
        "Khi nào ta dùng được định luật này?"
       ],
       [
        "Groups one and two, do Example 2. Groups three and four, do Example 3.",
        "Nhóm 1, 2 làm Ví dụ 2. Nhóm 3, 4 làm Ví dụ 3."
       ],
       [
        "Rub your hands together. What do you feel?",
        "Xoa hai bàn tay vào nhau. Em cảm thấy gì?"
       ],
       [
        "Let's make a prediction before we run the simulation.",
        "Hãy dự đoán trước khi chạy mô phỏng."
       ],
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh suy luận theo gợi ý; cả lớp đọc to định luật; giải Ví dụ 1 vào vở, đối chiếu với biểu đồ cột năng lượng. Nhóm giải vào bảng phụ; dùng hình để tìm h = l(1 − cos α); cá nhân tính công ma sát. Học sinh ghi dự đoán, quan sát cột năng lượng, thay một tham số mỗi lần; nhóm đo/tính v = d/Δt, W_đ, W_t, tỉ số; nhập công thức bảng tính; thảo luận câu trả lời AI.",
      "en": "Ss reason step by step with T's hints; the class reads the law aloud; Ss solve Example 1 in their notebooks and check it against the energy bar chart. Groups solve the problems on a mini-board and use the figure to find h = l(1 − cos α); individual Ss calculate the work done by friction. Ss write their predictions, watch the energy bars and change one parameter at a time; groups measure or calculate v = d/Δt, E_k, E_p and the ratio; they enter the spreadsheet formula and discuss the AI answer.",
      "noi": [
       [
        "Let's read the law aloud together.",
        "Cả lớp cùng đọc to định luật."
       ],
       [
        "You have four minutes for Example 1. Please start now.",
        "Các em có bốn phút cho Ví dụ 1. Bắt đầu nào."
       ],
       [
        "First choose the reference level, then write the mechanical energy at two positions.",
        "Trước hết chọn mốc thế năng, rồi viết cơ năng tại hai vị trí."
       ],
       [
        "Change only one parameter at a time.",
        "Mỗi lần chỉ thay đổi một tham số."
       ],
       [
        "Is the AI answer correct? Find two mistakes.",
        "Câu trả lời của AI có đúng không? Tìm hai lỗi."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày suy luận; một học sinh giải Ví dụ 1; lớp chọn đáp án câu hỏi nhanh. Đại diện nhóm trình bày; lớp nhận xét, chọn đáp án câu hỏi nhanh. Nhóm đọc tỉ số W_đ/W_t và giải thích phần hao hụt; chỉ ra lời khuyên “sửa số liệu” là không trung thực, tốc độ không phụ thuộc khối lượng.",
      "en": "One S presents the derivation on the board; another S solves Example 1; the class chooses the answer to the quick question. A representative of each group presents; the class comments and chooses the answer to the quick question. Groups read out the ratio E_k/E_p and explain the energy loss; they point out that the advice to “adjust the data” is dishonest and that the speed does not depend on the mass.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ],
       [
        "Do you agree with their answer? Why or why not?",
        "Các em có đồng ý với đáp án của nhóm bạn không? Vì sao?"
       ],
       [
        "Why is the kinetic energy a little smaller than the loss in potential energy?",
        "Vì sao động năng nhỏ hơn độ giảm thế năng một chút?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật: chỉ chịu tác dụng của trọng lực (hoặc lực khác không sinh công) thì W = hằng số; tốc độ không phụ thuộc khối lượng và hình dạng đường đi. Hết tiết 1. GV chốt các bước giải: chọn mốc – viết cơ năng tại hai vị trí – áp dụng bảo toàn (hoặc W₂ − W₁ = A_ms khi có ma sát). GV chốt: mô hình lí tưởng cho W không đổi, thực tế có ma sát nên W_đ < W_t một chút; luôn ghi số liệu thật; dự án “Xe thế năng” và báo cáo số giao nhóm 1–2 tuần.",
      "en": "T finalises the law: if an object moves under the action of gravity alone (or other forces do no work), W is constant; the speed does not depend on the mass or the shape of the path. End of period 1. T sums up the steps: choose the reference level – write the mechanical energy at two positions – apply conservation (or W₂ − W₁ = A_f when there is friction). T concludes: in the ideal model W is constant; in reality there is friction, so E_k is a little less than the loss in E_p; always record real data; the gravity-powered car project and the digital report are given to groups for 1–2 weeks.",
      "noi": [
       [
        "If an object moves under the action of gravity alone, its mechanical energy is conserved.",
        "Nếu vật chỉ chịu tác dụng của trọng lực thì cơ năng của vật được bảo toàn."
       ],
       [
        "With friction, the mechanical energy decreases. The loss equals the work done by friction.",
        "Khi có ma sát, cơ năng giảm. Phần giảm bằng công của lực ma sát."
       ],
       [
        "Always record your real data. Never change it to fit the law.",
        "Luôn ghi số liệu thật. Không bao giờ sửa để khớp định luật."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (17 phút)",
     "en": "Activity 3. Practice (17 min)"
    },
    "slide": [
     18,
     20
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng định luật bảo toàn cơ năng cho vật rơi, vật ném; phân tích bài toán va chạm theo bảo toàn năng lượng (nâng cao).",
     "en": "Use conservation of mechanical energy for falling and thrown objects; analyse an impact with energy (challenge)."
    },
    "noiDung": {
     "vi": "Bài 1–3 (45 m; 8 m/s; 30 m); trò chơi hộp quà may mắn; bài nâng cao quả bóng nảy (phần thêm).",
     "en": "Problems 1–3 (45 m; 8 m/s; 30 m); the lucky-box game; the bouncing-ball challenge (extra)."
    },
    "sanPham": {
     "vi": "Lời giải 30 m/s; 3,2 m; 10 m, 20 m/s; điểm các đội; bài nâng cao 6 m/s, 5 m/s, ≈ 30,6%.",
     "en": "Answers 30 m/s; 3.2 m; 10 m, 20 m/s; team scores; challenge 6 m/s, 5 m/s, ≈ 30.6%."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bài 1–3 theo cặp (slide 18, 6 phút); tổ chức trò chơi hộp quà (slide 19, 5 phút); giao bài nâng cao cho học sinh khá giỏi (slide 20, có thể về nhà).",
      "en": "T gives Problems 1–3 to pairs (slide 18, 6 minutes); T runs the lucky-box game (slide 19, 5 minutes); T gives the challenge problem to stronger Ss (slide 20, can be homework).",
      "noi": [
       [
        "Work in pairs. You have six minutes for Problems 1 to 3.",
        "Làm theo cặp. Các em có sáu phút cho bài 1 đến 3."
       ],
       [
        "Now the lucky boxes. Choose a box, please.",
        "Bây giờ đến hộp quà may mắn. Chọn một hộp nhé."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải vào vở; các đội chọn hộp, trả lời trong 20 giây.",
      "en": "Ss solve the problems in their notebooks; the teams choose a box and answer within 20 seconds.",
      "noi": [
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có 20 giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng trình bày; đội trả lời tiếng Anh được thưởng điểm.",
      "en": "Ss present their solutions on the board; teams that answer in English get bonus points.",
      "noi": [
       [
        "Well done! Can you say it in English?",
        "Tốt lắm! Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên chọn mốc, nhầm h là độ cao còn lại với quãng đường đã rơi.",
      "en": "T corrects common mistakes: forgetting to choose the reference level, and confusing the remaining height h with the distance already fallen.",
      "noi": [
       [
        "Remember: h is the height above the reference level, not the distance fallen.",
        "Nhớ rằng: h là độ cao so với mốc, không phải quãng đường đã rơi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: tàu lượn và viên bi (11 phút)",
     "en": "Activity 4. Application: roller coasters and rolling balls (11 min)"
    },
    "slide": [
     21,
     25
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Liên hệ định luật với tàu lượn, bập bênh, xích đu, con lắc quả cầu nặng, thuỷ điện; trả lời câu hỏi khởi động. Hệ thống kiến thức, thuật ngữ Anh – Việt; kiểm tra nhanh; giao nhiệm vụ về nhà.",
     "en": "Link the law to roller coasters, seesaws, swings, the heavy-ball pendulum and hydropower; answer the warm-up question. Sum up knowledge and English terms; quick check; give homework."
    },
    "noiDung": {
     "vi": "Các ví dụ thực tế; câu hỏi “vì sao dốc thứ hai thấp hơn dốc đầu”. Trò chơi ghép thẻ, Đúng/Sai (phần thêm); phần Ghi nhớ; bài về nhà con lắc 1 m; chuẩn bị Bài 27.",
     "en": "Real-life examples; the question “why is the second hill lower?”. Match the cards, true or false (extra); the Remember box; the 1 m pendulum homework; prepare Lesson 27."
    },
    "sanPham": {
     "vi": "Câu trả lời: ma sát, lực cản làm cơ năng giảm. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà (bảng tính, báo cáo nhóm, dự án “Xe thế năng”, bài con lắc ≈ 3,16 m/s).",
     "en": "The answer: friction and drag reduce the mechanical energy. Game results; homework written down (spreadsheet, group report, gravity-powered car, pendulum ≈ 3.16 m/s)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV quay lại tình huống tàu lượn ở slide 6, yêu cầu học sinh giải thích bằng định luật. GV tổ chức ghép thẻ để kiểm tra nhanh từ khoá của bảng từ vựng (slide 22), đúng/sai nếu còn giờ (slide 23), chiếu tổng kết (slide 24).",
      "en": "T returns to the roller coaster situation on slide 6 and asks Ss to explain it with the law. T runs the card-matching game as a quick check of the key words from the vocabulary list (slide 22), the true-or-false game if there is time (slide 23), and shows the summary (slide 24).",
      "noi": [
       [
        "Let's go back to the roller coaster. Why is the first hill the highest?",
        "Quay lại tàu lượn. Vì sao dốc đầu tiên cao nhất?"
       ],
       [
        "Let's review the new words. Come to the board and match the cards.",
        "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, chọn đáp án. Đội cử bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai trong 15 giây.",
      "en": "Ss discuss in pairs for 1 minute and choose an answer. Each team sends a student to match the cards and read the English word aloud; the class shows TRUE/FALSE cards within 15 seconds.",
      "noi": [
       [
        "Let's discuss in pairs for one minute.",
        "Thảo luận cặp trong một phút."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 học sinh trả lời bằng câu tiếng Anh ngắn. Đội nhanh, đúng được khen; học sinh sửa câu sai thành câu đúng.",
      "en": "2–3 Ss answer in short English sentences. The fastest correct team is praised; Ss correct the false statements.",
      "noi": [
       [
        "Use this sentence: “The second hill is lower because …”.",
        "Dùng mẫu câu: “Dốc thứ hai thấp hơn vì …”."
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại cho đúng được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt và so sánh với dự đoán đầu giờ. GV tổng kết W = ½mv² + mgh, điều kiện bảo toàn, trường hợp có ma sát; giao bài, dặn đọc Bài 27; chào lớp (slide 25).",
      "en": "T finalises the answer and compares it with Ss' predictions at the start of the lesson. T sums up W = ½mv² + mgh, the condition for conservation and the case with friction; T gives homework and asks Ss to read Lesson 27; T says goodbye (slide 25).",
      "noi": [
       [
        "Friction and air resistance reduce the mechanical energy, so later hills must be lower.",
        "Ma sát và lực cản làm giảm cơ năng nên các dốc sau phải thấp hơn."
       ],
       [
        "To sum up, mechanical energy is conserved when only gravity does work.",
        "Tóm lại, cơ năng được bảo toàn khi chỉ có trọng lực sinh công."
       ],
       [
        "For homework, please do the pendulum problem. See you next time.",
        "Về nhà làm bài con lắc. Hẹn gặp lại."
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
    "vi": "Bài 26. Cơ năng và định luật bảo toàn cơ năng",
    "en": "Lesson 26. Mechanical energy and the law of conservation of mechanical energy"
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
      "vi": "Thời lượng: 2 tiết · Tuần 25 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 25 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "In Lesson 25 we learnt kinetic energy and potential energy.",
     "Ở Bài 25 chúng ta đã học động năng và thế năng."
    ],
    [
     "Today we add them together. The sum is called mechanical energy.",
     "Hôm nay chúng ta cộng chúng lại. Tổng đó gọi là cơ năng."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 26, please.",
     "Các em mở sách đến Bài 26."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "mechanical energy",
     "/mɪˈkænɪkl ˈenədʒi/",
     "cơ năng"
    ],
    [
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "law",
     "/lɔː/",
     "định luật"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 25). Tiết 1: từ vựng, khởi động, I. Sự chuyển hoá động năng – thế năng, II. Cơ năng, III. Định luật bảo toàn cơ năng, ví dụ 1 (slide 1–12). Tiết 2: ví dụ 2–3, IV. Trường hợp có ma sát, góc thí nghiệm (mô phỏng PhET, video thật), thí nghiệm/dự án STEM, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố (slide 13–24). Nếu thiếu giờ: dự án “Xe thế năng” và báo cáo số (slide 16–17) giao nhóm làm ở nhà; slide 15, 20 và 23 là phần thêm. Chưa đọc được PowerPoint Bài 26 của thầy (tệp quá lớn) nên tiến trình theo SGK và phụ lục."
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
       "vi": "Phát biểu được định nghĩa cơ năng và nội dung định luật bảo toàn cơ năng.",
       "en": "State the definition of mechanical energy and the law of conservation of mechanical energy."
      },
      {
       "vi": "Phân tích được sự chuyển hoá qua lại giữa động năng và thế năng: động năng tăng thì thế năng giảm và ngược lại (ví dụ vật rơi tự do).",
       "en": "Analyse how kinetic energy and potential energy change into each other: when kinetic energy goes up, potential energy goes down, and the other way round (for example, free fall)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: giải bài tập bảo toàn cơ năng cho vật rơi, con lắc, vật trượt trên máng cong không ma sát; phân tích bài toán va chạm dựa trên bảo toàn năng lượng; đề xuất vấn đề nghiên cứu về quan hệ giữa độ tăng động năng và độ giảm thế năng; thiết kế, thực hiện thí nghiệm hoặc mô hình STEM (“Xe thế năng”, con lắc đơn, xe lăn trên máng).",
      "en": "**Skills**: solve problems on falling objects, pendulums and objects sliding on frictionless curved tracks; analyse collision problems with energy conservation; ask a research question about the gain in kinetic energy and the loss in potential energy; design and do an experiment or a STEM model (a “gravity-powered car”, a simple pendulum, a cart on a track)."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú liên hệ bập bênh, tàu lượn siêu tốc; trung thực, không “làm tròn” số liệu cho khớp định luật; tỉ mỉ khi thiết kế mô hình và phân tích năng lượng.",
      "en": "**Attitudes**: link physics to seesaws and roller coasters; be honest and never change data to make it “fit” the law; work carefully when you build models and analyse energy."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will see how kinetic energy and potential energy change into each other.",
     "Chúng ta sẽ thấy động năng và thế năng chuyển hoá qua lại thế nào."
    ],
    [
     "We will also test the law with a cart and a light gate.",
     "Chúng ta cũng kiểm chứng định luật bằng xe lăn và cổng quang."
    ]
   ],
   "hoiGV": [
    [
     "What is the formula for kinetic energy? And for gravitational potential energy?",
     "Công thức động năng là gì? Thế năng trọng trường là gì?",
     "E_k = ½mv²; E_p = mgh (W_đ = ½mv², W_t = mgh)."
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
     "roller coaster",
     "/ˈrəʊlə ˌkəʊstə(r)/",
     "tàu lượn siêu tốc"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Câu hỏi nhanh ôn lại công thức Bài 25 để chuẩn bị cho bài mới."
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Phát triển nội dung số: làm slide hoặc báo cáo số trình bày quy trình chế tạo mô hình STEM “Xe thế năng” hoặc con lắc đơn.",
         "en": "Develop digital content: make slides or a digital report on how you build a STEM model (a gravity-powered car or a simple pendulum)."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Sử dụng sáng tạo công nghệ số: dùng công cụ số dựng mô hình minh hoạ kiểm chứng định luật bảo toàn cơ năng khi không có ma sát.",
         "en": "Use digital technology creatively: build a digital model that tests the conservation of mechanical energy with no friction."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Hợp tác qua công nghệ số: cùng nhóm viết báo cáo thí nghiệm “Xe thế năng” trên Google Docs hoặc Padlet.",
         "en": "Work together with digital tools: write the group report on the gravity-powered car in Google Docs or on Padlet."
        }
       ],
       [
        {
         "vi": "AI · NLd",
         "en": "AI · NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số (độ cao ban đầu, vận tốc đầu) trong mô hình mô phỏng để tối ưu mô hình bảo toàn cơ năng của vật ném hoặc con lắc.",
         "en": "Test and change parameters (starting height, starting speed) in a simulation to improve a conservation model of a thrown object or a pendulum."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Đưa số liệu thực nghiệm của dự án STEM vào công cụ số, đánh giá mô hình lí tưởng so với thực tế có ma sát.",
         "en": "Put the data from your STEM project into a digital tool and judge the ideal model against the real world with friction."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson we use a spreadsheet, an online document and a simulation.",
     "Trong bài này chúng ta dùng bảng tính, tài liệu trực tuyến và mô phỏng."
    ],
    [
     "An ideal model has no friction. The real world has friction. We compare them.",
     "Mô hình lí tưởng không có ma sát. Thực tế có ma sát. Chúng ta so sánh hai cái."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever written a report together online?",
     "Em đã từng cùng nhóm viết báo cáo trực tuyến chưa?",
     "Yes/No – Google Docs, Padlet (Google Tài liệu, Padlet)."
    ]
   ],
   "lenh": [
    [
     "Read the codes. Which activity is a group report?",
     "Đọc các mã. Hoạt động nào là báo cáo nhóm?"
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ],
    [
     "ideal model",
     "/aɪˈdiːəl ˈmɒdl/",
     "mô hình lí tưởng"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 3.1.NC1a, 5.3.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLd, NLc). Thực hiện ở slide 15 (mô phỏng điều chỉnh tham số), slide 16 (thí nghiệm, dự án STEM) và slide 17 (bảng tính, mô hình lí tưởng, kiểm chứng AI)."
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
        "mechanical energy",
        "cơ năng",
        "The mechanical energy of an object is the sum of its kinetic energy and its potential energy: W = E_k + E_p."
       ],
       [
        "to convert into one another / interconvert",
        "chuyển hoá qua lại lẫn nhau",
        "As an object moves, its kinetic energy and potential energy can continuously convert into one another."
       ],
       [
        "law of conservation of mechanical energy",
        "định luật bảo toàn cơ năng",
        "The law of conservation of mechanical energy states that if an object moves under the action of gravity alone, its mechanical energy remains constant."
       ],
       [
        "under the action of gravity alone",
        "chỉ chịu tác dụng của trọng lực",
        "When air resistance and other forces are negligible, an object falls under the action of gravity alone."
       ],
       [
        "pendulum",
        "con lắc",
        "As a pendulum swings, its potential energy converts to kinetic energy and back again, while its mechanical energy stays constant."
       ],
       [
        "pile driver / ram",
        "búa máy / quả nặng của máy đóng cọc",
        "The potential energy of the raised ram of a pile driver is converted to kinetic energy when the ram is released and falls."
       ],
       [
        "roller coaster",
        "tàu lượn siêu tốc",
        "A roller coaster car speeds up as it goes down a dip and slows down as it climbs the next hill; its mechanical energy stays nearly constant."
       ],
       [
        "to swing",
        "dao động, đung đưa",
        "A pendulum bob released from one side will swing to approximately the same height on the other side."
       ],
       [
        "summit / dip (of a track)",
        "đỉnh / đáy (của đường ray)",
        "The downhill dip of a roller coaster track converts potential energy into the kinetic energy needed to reach the next summit."
       ],
       [
        "to strike (an object)",
        "va chạm, đập vào",
        "The falling ram of a pile driver uses its kinetic energy to do work as it strikes the pile."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Từ A đến O, thế năng chuyển hoá thành động năng.”",
       "en": "Useful language: “From A to O, potential energy converts into kinetic energy.”"
      },
      {
       "vi": "Mẫu câu: “Cơ năng bằng tổng động năng và thế năng của vật.”",
       "en": "Useful language: “The mechanical energy is the sum of the kinetic energy and the potential energy.”"
      },
      {
       "vi": "Mẫu câu: “Cơ năng được bảo toàn vì vật chỉ chịu tác dụng của trọng lực.”",
       "en": "Useful language: “The mechanical energy is conserved because the object moves under the action of gravity alone.”"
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
     "Listen and repeat: mechanical energy, conservation, pendulum.",
     "Nghe và nhắc lại: mechanical energy, conservation, pendulum."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “cơ năng”?",
     "Từ nào có nghĩa là “cơ năng”?",
     "Mechanical energy."
    ],
    [
     "What does a pendulum do when you pull it to one side and let it go?",
     "Con lắc làm gì khi kéo lệch sang một bên rồi thả ra?",
     "It swings (nó dao động, đung đưa)."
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
     "mechanical",
     "/mɪˈkænɪkl/",
     "(thuộc) cơ học"
    ],
    [
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "interconvert",
     "/ˌɪntəkənˈvɜːt/",
     "chuyển hoá qua lại"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (mechanical, conservation, pendulum); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 22: mechanical energy, law of conservation of mechanical energy, under the action of gravity alone, pendulum, roller coaster). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 19 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao nhảy sào cao hơn nhảy cao?",
    "en": "Period 1 · Activity 1. Warm-up: why does a pole vaulter go higher than a high jumper?"
   },
   "tieu": {
    "vi": "Trò chơi ô chữ: ôn Bài 25",
    "en": "Crossword: review Lesson 25"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "ENERGY",
      "hang": [
       {
        "dap": "JOULE",
        "vt": 4,
        "goiY": {
         "vi": "Đơn vị của năng lượng và của công trong hệ SI (5 chữ cái).",
         "en": "The SI unit of energy and of work (5 letters)."
        }
       },
       {
        "dap": "POTENTIAL",
        "vt": 4,
        "goiY": {
         "vi": "W_t = mgh là … energy trọng trường (thế năng).",
         "en": "E_p = mgh is gravitational … energy."
        }
       },
       {
        "dap": "WEIGHT",
        "vt": 1,
        "goiY": {
         "vi": "Lực hấp dẫn Trái Đất tác dụng lên vật, P = mg: trọng lượng.",
         "en": "The pull of the Earth on an object, P = mg."
        }
       },
       {
        "dap": "REFERENCE",
        "vt": 0,
        "goiY": {
         "vi": "Thế năng phụ thuộc cách chọn mốc thế năng: … level.",
         "en": "Potential energy depends on the choice of the … level."
        }
       },
       {
        "dap": "GRAVITY",
        "vt": 0,
        "goiY": {
         "vi": "Trong W_t = mgh, g là gia tốc do … (trọng lực) gây ra.",
         "en": "In E_p = mgh, g is the acceleration due to …"
        }
       },
       {
        "dap": "VELOCITY",
        "vt": 7,
        "goiY": {
         "vi": "Động năng W_đ = ½mv², v là … (vận tốc, tốc độ) của vật.",
         "en": "In E_k = ½mv², v is the … of the object."
        }
       }
      ],
      "loiKet": {
       "vi": "ENERGY – năng lượng. Hôm nay: tổng động năng và thế năng gọi là cơ năng!",
       "en": "ENERGY! Today: kinetic energy plus potential energy is mechanical energy!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are six rows and one keyword.",
     "Chúng ta chơi ô chữ. Có sáu hàng ngang và một từ khoá."
    ],
    [
     "All the words come from Lesson 25: kinetic and potential energy.",
     "Tất cả các từ thuộc Bài 25: động năng và thế năng."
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
     "What is the keyword?",
     "Từ khoá là gì?",
     "ENERGY (năng lượng)."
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
     "reference level",
     "/ˈrefrəns ˈlevl/",
     "mốc thế năng"
    ],
    [
     "joule",
     "/dʒuːl/",
     "jun"
    ]
   ],
   "meo": "Ô chữ do người soạn thiết kế để ôn Bài 25 (chưa đọc được phần khởi động trong PowerPoint Bài 26 của thầy; nếu PowerPoint có trò chơi khác, có thể thay). Bấm số hàng → đọc gợi ý; đội đúng bấm “✓ Mở hàng” và cộng điểm. Rà soát theo tài liệu tập huấn (13/12/2026): ô chữ giảm 5 → 3 phút (mở 4 hàng, cả lớp đoán từ khoá ENERGY), tình huống tàu lượn 3 → 2 phút, slide năng lực số 2 → 1 phút để dành 4 phút cho slide từ vựng (slide 4); hộp quà ở tiết 2 giảm 6 → 5 phút để tiết 2 không quá 45 phút."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao nhảy sào cao hơn nhảy cao?",
    "en": "Period 1 · Activity 1. Warm-up: why does a pole vaulter go higher than a high jumper?"
   },
   "tieu": {
    "vi": "Tình huống: Vì sao dốc đầu tiên của tàu lượn cao nhất?",
    "en": "Why is the first hill of a roller coaster the highest?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đoàn tàu lượn được kéo lên dốc đầu tiên rồi thả ra. Sau đó tàu chạy hết hành trình mà không có động cơ đẩy. Các dốc sau luôn thấp hơn dốc đầu tiên.",
      "en": "A roller coaster train is pulled up the first hill and then let go. After that, it runs the whole ride with no engine. Every later hill is lower than the first one."
     }
    },
    {
     "ds": [
      {
       "vi": "Khi tàu lao xuống, dạng năng lượng nào tăng? Dạng nào giảm?",
       "en": "When the train goes down, which type of energy goes up? Which goes down?"
      },
      {
       "vi": "Nếu một dốc sau cao hơn dốc đầu, tàu có vượt qua được không?",
       "en": "If a later hill were higher than the first one, could the train get over it?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dự đoán: nếu không có ma sát, tàu lên được tới độ cao lớn nhất là bao nhiêu (thả từ đỉnh dốc đầu, vận tốc ban đầu bằng 0)?",
       "en": "Predict: with no friction, how high can the train go (it starts from rest at the top of the first hill)?"
      },
      "chon": [
       {
        "vi": "Đúng bằng độ cao dốc đầu tiên",
        "en": "Exactly the height of the first hill"
       },
       {
        "vi": "Cao hơn dốc đầu tiên",
        "en": "Higher than the first hill"
       },
       {
        "vi": "Chỉ bằng một nửa dốc đầu tiên",
        "en": "Only half the height of the first hill"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hôm nay ta sẽ chứng minh: không ma sát thì tổng động năng và thế năng không đổi, nên tàu lên lại đúng độ cao ban đầu. Thực tế có ma sát nên các dốc sau phải thấp hơn.",
       "en": "Today we will show it: with no friction, kinetic energy plus potential energy stays the same, so the train can reach the starting height again. In real life there is friction, so later hills must be lower."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at this roller coaster. There is no engine after the first hill.",
     "Nhìn tàu lượn này. Sau dốc đầu tiên không có động cơ."
    ],
    [
     "So where does the energy come from?",
     "Vậy năng lượng đến từ đâu?"
    ],
    [
     "Make a guess now. We will check it at the end of the lesson.",
     "Các em đoán trước. Cuối bài chúng ta sẽ kiểm tra."
    ]
   ],
   "hoiGV": [
    [
     "Where is the train fastest?",
     "Tàu chạy nhanh nhất ở đâu?",
     "At the lowest point (ở chỗ thấp nhất)."
    ],
    [
     "Why are the later hills lower?",
     "Vì sao các dốc sau thấp hơn?",
     "Friction and air resistance take away some energy (ma sát, lực cản làm mất một phần cơ năng)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "hill",
     "/hɪl/",
     "dốc, đồi"
    ],
    [
     "engine",
     "/ˈendʒɪn/",
     "động cơ"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Tình huống tàu lượn siêu tốc theo phẩm chất “hứng thú học tập” của Phụ lục I (liên hệ bập bênh, tàu lượn). Chưa đối chiếu được với PowerPoint của thầy. Không chốt đáp án ngay; quay lại ở slide 21 (vận dụng)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sự chuyển hoá giữa động năng và thế năng. Cơ năng",
    "en": "Period 1 · Activity 2.1. Kinetic and potential energy transfer. Mechanical energy"
   },
   "tieu": {
    "vi": "1. Chuyển động của con lắc đơn",
    "en": "1. The motion of a simple pendulum"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai26/con-lac.svg",
        "w": 520,
        "h": 492,
        "alt": "Con lắc đơn: thả từ A, qua vị trí thấp nhất O, lên tới B cùng độ cao với A; cột động năng và thế năng tại A, O, B",
        "chu": {
         "vi": "Mốc thế năng tại vị trí thấp nhất O.",
         "en": "The reference level is at the lowest point O."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**A → O:** độ cao giảm, tốc độ tăng: thế năng chuyển hoá thành động năng. Tại O: W_đ lớn nhất, W_t = 0.",
          "en": "**A → O:** the height goes down, the speed goes up: potential energy changes into kinetic energy. At O: E_k is the largest, E_p = 0."
         },
         {
          "vi": "**O → B:** độ cao tăng, tốc độ giảm: động năng chuyển hoá thành thế năng. Tại B (cùng độ cao với A): v = 0, W_t lớn nhất.",
          "en": "**O → B:** the height goes up, the speed goes down: kinetic energy changes into potential energy. At B (the same height as A): v = 0, E_p is the largest."
         },
         {
          "vi": "Quá trình lặp lại khi quả nặng đi từ B về O rồi về A.",
          "en": "The process repeats as the bob swings from B back to O and then to A."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Tại vị trí thấp nhất O của con lắc (bỏ qua lực cản):",
          "en": "At the lowest point O of the pendulum (no air resistance):"
         },
         "chon": [
          {
           "vi": "động năng lớn nhất, thế năng nhỏ nhất",
           "en": "kinetic energy is the largest, potential energy is the smallest"
          },
          {
           "vi": "thế năng lớn nhất",
           "en": "potential energy is the largest"
          },
          {
           "vi": "cơ năng bằng 0",
           "en": "mechanical energy is zero"
          },
          {
           "vi": "động năng bằng 0",
           "en": "kinetic energy is zero"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "O thấp nhất nên W_t nhỏ nhất, quả nặng nhanh nhất nên W_đ lớn nhất.",
          "en": "O is the lowest point, so E_p is the smallest; the bob is fastest there, so E_k is the largest."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Pull the bob to point A and let it go.",
     "Kéo quả nặng đến A rồi thả ra."
    ],
    [
     "From A to O the bob speeds up. Potential energy changes into kinetic energy.",
     "Từ A đến O quả nặng nhanh dần. Thế năng chuyển hoá thành động năng."
    ],
    [
     "From O to B the bob slows down. Kinetic energy changes back into potential energy.",
     "Từ O đến B quả nặng chậm dần. Động năng chuyển hoá ngược lại thành thế năng."
    ]
   ],
   "hoiGV": [
    [
     "Why does the bob stop for a moment at B?",
     "Vì sao quả nặng dừng lại tức thời ở B?",
     "All its kinetic energy has changed into potential energy (toàn bộ động năng đã chuyển thành thế năng)."
    ],
    [
     "Is B higher, lower or at the same height as A?",
     "B cao hơn, thấp hơn hay bằng độ cao A?",
     "The same height, if there is no air resistance (bằng nhau nếu bỏ qua lực cản)."
    ]
   ],
   "lenh": [
    [
     "Watch the pendulum carefully.",
     "Quan sát con lắc thật kĩ."
    ],
    [
     "Point to the place where the bob is fastest.",
     "Chỉ vào chỗ quả nặng nhanh nhất."
    ]
   ],
   "tu": [
    [
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "bob",
     "/bɒb/",
     "quả nặng"
    ],
    [
     "swing",
     "/swɪŋ/",
     "đung đưa, dao động"
    ],
    [
     "lowest point",
     "/ˈləʊɪst pɔɪnt/",
     "vị trí thấp nhất"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo SGK (hoạt động con lắc đơn) và trang bài học. Nên làm thí nghiệm thật với quả nặng treo dây 0,5–1 m. Phân tích theo yêu cầu “phân tích được sự chuyển hoá qua lại giữa động năng và thế năng” của Phụ lục I."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sự chuyển hoá giữa động năng và thế năng. Cơ năng",
    "en": "Period 1 · Activity 2.1. Kinetic and potential energy transfer. Mechanical energy"
   },
   "tieu": {
    "vi": "2. Vật ném thẳng đứng lên cao · 3. Vật trượt trên máng cong",
    "en": "2. An object thrown straight up · 3. An object sliding on a curved track"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Chuyển động",
        "en": "Motion"
       },
       {
        "vi": "Đi lên",
        "en": "Going up"
       },
       {
        "vi": "Đi xuống",
        "en": "Going down"
       }
      ],
      "hang": [
       [
        {
         "vi": "Hòn đá ném thẳng đứng lên",
         "en": "A stone thrown straight up"
        },
        {
         "vi": "v giảm, h tăng: W_đ → W_t. Ở điểm cao nhất v = 0.",
         "en": "v goes down, h goes up: E_k → E_p. At the top, v = 0."
        },
        {
         "vi": "v tăng, h giảm: W_t → W_đ.",
         "en": "v goes up, h goes down: E_p → E_k."
        }
       ],
       [
        {
         "vi": "Vật trượt trên máng cong (hình chữ U)",
         "en": "An object on a curved (U-shaped) track"
        },
        {
         "vi": "Lên phía bên kia: W_đ → W_t.",
         "en": "Up the other side: E_k → E_p."
        },
        {
         "vi": "Trượt xuống: W_t → W_đ.",
         "en": "Sliding down: E_p → E_k."
        }
       ],
       [
        {
         "vi": "Vật rơi tự do",
         "en": "A falling object"
        },
        {
         "vi": "—",
         "en": "—"
        },
        {
         "vi": "h giảm, v tăng: W_t → W_đ.",
         "en": "h goes down, v goes up: E_p → E_k."
        }
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Khi vật chuyển động trong trọng trường, động năng và thế năng **chuyển hoá qua lại**: độ cao giảm thì thế năng giảm, động năng tăng; độ cao tăng thì thế năng tăng, động năng giảm.",
       "en": "When an object moves in a gravitational field, kinetic energy and potential energy **change into each other**: when the height goes down, E_p goes down and E_k goes up; when the height goes up, E_p goes up and E_k goes down."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ném một quả bóng thẳng đứng lên (bỏ qua lực cản). Trong lúc bóng đi lên:",
       "en": "A ball is thrown straight up (no air resistance). While it goes up:"
      },
      "chon": [
       {
        "vi": "động năng giảm, thế năng tăng",
        "en": "E_k goes down, E_p goes up"
       },
       {
        "vi": "động năng tăng, thế năng giảm",
        "en": "E_k goes up, E_p goes down"
       },
       {
        "vi": "cả hai cùng tăng",
        "en": "both go up"
       },
       {
        "vi": "cơ năng giảm",
        "en": "mechanical energy goes down"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bóng chậm dần (W_đ giảm) và lên cao dần (W_t tăng).",
       "en": "The ball slows down (E_k goes down) and gets higher (E_p goes up)."
      }
     }
    }
   ],
   "giang": [
    [
     "When a stone goes up, it slows down. Kinetic energy changes into potential energy.",
     "Khi hòn đá đi lên, nó chậm dần. Động năng chuyển thành thế năng."
    ],
    [
     "At the top, the speed is zero for a moment.",
     "Ở điểm cao nhất, tốc độ bằng không trong chốc lát."
    ],
    [
     "On a U-shaped track, the energy changes again and again.",
     "Trên máng hình chữ U, năng lượng chuyển hoá đi chuyển hoá lại."
    ]
   ],
   "hoiGV": [
    [
     "A skateboarder rides on a U-shaped ramp. Where is the skateboarder fastest?",
     "Bạn trượt ván trên máng chữ U. Ở đâu bạn ấy nhanh nhất?",
     "At the bottom of the ramp (ở đáy máng)."
    ],
    [
     "Give another example of this energy change in your daily life.",
     "Nêu một ví dụ khác về sự chuyển hoá này trong đời sống.",
     "A swing, a seesaw, a waterfall… (xích đu, bập bênh, thác nước…)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Fill in the table with your partner.",
     "Làm theo cặp. Cùng bạn điền bảng."
    ]
   ],
   "tu": [
    [
     "throw up",
     "/θrəʊ ʌp/",
     "ném lên"
    ],
    [
     "curved track",
     "/kɜːvd træk/",
     "máng cong"
    ],
    [
     "skateboard ramp",
     "/ˈskeɪtbɔːd ræmp/",
     "máng trượt ván"
    ]
   ],
   "meo": "Theo SGK và trang bài học (ba ví dụ: con lắc, vật ném lên, vật trượt trên máng). Có thể cho học sinh tự điền bảng trước rồi mới hiện đáp án."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Sự chuyển hoá giữa động năng và thế năng. Cơ năng",
    "en": "Period 1 · Activity 2.1. Kinetic and potential energy transfer. Mechanical energy"
   },
   "tieu": {
    "vi": "II. Cơ năng",
    "en": "II. Mechanical energy"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Cơ năng** của vật là tổng động năng và thế năng của vật. Cơ năng là đại lượng vô hướng, đơn vị jun (J).",
      "en": "The **mechanical energy** of an object is the sum of its kinetic energy and its potential energy. It is a scalar; its unit is the joule (J)."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**W = W_đ + W_t = ½mv² + mgh**",
       "en": "**W = E_k + E_p = ½mv² + mgh**"
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "m: khối lượng (kg); v: tốc độ (m/s); h: độ cao so với mốc thế năng (m); g ≈ 9,8 m/s².",
       "en": "m: mass (kg); v: speed (m/s); h: height above the reference level (m); g ≈ 9.8 m/s²."
      },
      {
       "vi": "Giá trị cơ năng phụ thuộc cách chọn mốc thế năng; **độ biến thiên** cơ năng thì không phụ thuộc mốc. Thường chọn mốc tại mặt đất hoặc vị trí thấp nhất.",
       "en": "The value of W depends on the reference level, but the **change** in W does not. We usually choose the ground or the lowest point."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật 0,2 kg được ném từ độ cao 5 m so với mặt đất với tốc độ 10 m/s. Chọn mốc thế năng tại mặt đất, g = 10 m/s². Cơ năng của vật là",
       "en": "A 0.2 kg object is thrown from 5 m above the ground at 10 m/s. Take the ground as the reference level and g = 10 m/s². Its mechanical energy is"
      },
      "chon": [
       {
        "vi": "20 J",
        "en": "20 J"
       },
       {
        "vi": "10 J",
        "en": "10 J"
       },
       {
        "vi": "30 J",
        "en": "30 J"
       },
       {
        "vi": "1 J",
        "en": "1 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "W = ½ · 0,2 · 10² + 0,2 · 10 · 5 = 10 + 10 = 20 J.",
       "en": "W = ½ × 0.2 × 10² + 0.2 × 10 × 5 = 10 + 10 = 20 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Mechanical energy is kinetic energy plus potential energy.",
     "Cơ năng bằng động năng cộng thế năng."
    ],
    [
     "Like all energy, it is measured in joules.",
     "Giống mọi dạng năng lượng, nó đo bằng jun."
    ],
    [
     "Remember: potential energy depends on where we put the zero level.",
     "Nhớ rằng: thế năng phụ thuộc vào nơi ta chọn mốc bằng không."
    ]
   ],
   "hoiGV": [
    [
     "Is mechanical energy a scalar or a vector?",
     "Cơ năng là đại lượng vô hướng hay vectơ?",
     "A scalar (vô hướng)."
    ],
    [
     "Can mechanical energy be negative?",
     "Cơ năng có thể âm không?",
     "Yes, if the object is below the reference level and moves slowly (có, khi vật ở dưới mốc thế năng)."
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
     "sum",
     "/sʌm/",
     "tổng"
    ],
    [
     "scalar",
     "/ˈskeɪlə(r)/",
     "vô hướng"
    ],
    [
     "reference level",
     "/ˈrefrəns ˈlevl/",
     "mốc thế năng"
    ]
   ],
   "meo": "Theo SGK (định nghĩa cơ năng) và trang bài học. Câu hỏi nhanh lấy từ đề luyện tập Bài 26 (câu 6), đã tính lại: 10 + 10 = 20 J."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Định luật bảo toàn cơ năng",
    "en": "Period 1 · Activity 2.2. The law of conservation of mechanical energy"
   },
   "tieu": {
    "vi": "1. Thiết lập định luật (vật rơi tự do)",
    "en": "1. Deriving the law (free fall)"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật khối lượng m rơi tự do từ điểm M (độ cao h₁, tốc độ v₁) đến điểm N (độ cao h₂, tốc độ v₂).",
      "en": "An object of mass m falls freely from point M (height h₁, speed v₁) to point N (height h₂, speed v₂)."
     }
    },
    {
     "ds": [
      {
       "vi": "Công của trọng lực bằng độ giảm thế năng (Bài 25): **A_P = mgh₁ − mgh₂**",
       "en": "The work done by gravity equals the loss in potential energy (Lesson 25): **A_P = mgh₁ − mgh₂**"
      },
      {
       "vi": "Định lí động năng: công đó bằng độ tăng động năng: **A_P = ½mv₂² − ½mv₁²**",
       "en": "The work–energy theorem: this work equals the gain in kinetic energy: **A_P = ½mv₂² − ½mv₁²**"
      },
      {
       "vi": "So sánh hai biểu thức: **½mv₁² + mgh₁ = ½mv₂² + mgh₂** → W_M = W_N.",
       "en": "Compare them: **½mv₁² + mgh₁ = ½mv₂² + mgh₂** → W_M = W_N."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "→ **Độ tăng động năng = độ giảm thế năng.** Đây chính là vấn đề nghiên cứu định lượng của bài: đo ΔW_đ và ΔW_t rồi so sánh (thí nghiệm ở slide 15–16).",
      "en": "→ **Gain in kinetic energy = loss in potential energy.** This is our research question: measure ΔE_k and ΔE_p and compare them (experiments on slides 15–16)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật rơi tự do, thế năng giảm 50 J. Động năng của vật",
       "en": "A falling object loses 50 J of potential energy. Its kinetic energy"
      },
      "chon": [
       {
        "vi": "tăng 50 J",
        "en": "goes up by 50 J"
       },
       {
        "vi": "giảm 50 J",
        "en": "goes down by 50 J"
       },
       {
        "vi": "không đổi",
        "en": "stays the same"
       },
       {
        "vi": "tăng 100 J",
        "en": "goes up by 100 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ΔW_đ = −ΔW_t = 50 J.",
       "en": "ΔE_k = −ΔE_p = 50 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Gravity does work on the falling object.",
     "Trọng lực sinh công lên vật đang rơi."
    ],
    [
     "This work is the loss in potential energy. It is also the gain in kinetic energy.",
     "Công này bằng độ giảm thế năng. Nó cũng bằng độ tăng động năng."
    ],
    [
     "So the total, kinetic plus potential, is the same at M and at N.",
     "Vậy tổng động năng cộng thế năng ở M và ở N bằng nhau."
    ]
   ],
   "hoiGV": [
    [
     "What did we learn in Lesson 25 about the work done by gravity?",
     "Bài 25 cho biết gì về công của trọng lực?",
     "It equals the loss in potential energy, A_P = mgh₁ − mgh₂ (bằng độ giảm thế năng)."
    ],
    [
     "Does this result depend on the mass?",
     "Kết quả này có phụ thuộc khối lượng không?",
     "No, m cancels out (không, m triệt tiêu ở hai vế)."
    ]
   ],
   "lenh": [
    [
     "Write the two expressions for A_P, then compare them.",
     "Viết hai biểu thức của A_P rồi so sánh."
    ]
   ],
   "tu": [
    [
     "derive",
     "/dɪˈraɪv/",
     "thiết lập, rút ra"
    ],
    [
     "work–energy theorem",
     "/wɜːk ˈenədʒi ˈθɪərəm/",
     "định lí động năng"
    ],
    [
     "gain",
     "/ɡeɪn/",
     "độ tăng"
    ],
    [
     "loss",
     "/lɒs/",
     "độ giảm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thí nghiệm biểu diễn (trực quan), đàm thoại gợi mở · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo SGK và trang bài học (thiết lập từ vật rơi tự do, dùng kết quả Bài 25: công của trọng lực và định lí động năng). Gắn với yêu cầu của Phụ lục I “đề xuất vấn đề nghiên cứu về mối quan hệ định lượng giữa lượng tăng động năng và lượng giảm thế năng”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Định luật bảo toàn cơ năng",
    "en": "Period 1 · Activity 2.2. The law of conservation of mechanical energy"
   },
   "tieu": {
    "vi": "2. Định luật bảo toàn cơ năng và hệ quả",
    "en": "2. The law and its consequences"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Định luật bảo toàn cơ năng:** Khi một vật chuyển động trong trọng trường và chỉ chịu tác dụng của trọng lực thì cơ năng của vật được bảo toàn: **W = ½mv² + mgh = hằng số**.",
       "en": "**The law of conservation of mechanical energy:** When an object moves in a gravitational field and only gravity acts on it, its mechanical energy is conserved: **W = ½mv² + mgh = constant**."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Vẫn đúng khi vật chịu thêm lực **không sinh công**: lực căng dây con lắc, phản lực của máng không ma sát (vuông góc với vận tốc).",
       "en": "It is still true if other forces **do no work**: the tension in a pendulum string, the normal force of a frictionless track (at right angles to the velocity)."
      },
      {
       "vi": "Hệ quả: **ΔW_đ = −ΔW_t**; ở đâu W_đ lớn nhất thì W_t nhỏ nhất và ngược lại.",
       "en": "Consequence: **ΔE_k = −ΔE_p**; where E_k is largest, E_p is smallest, and the other way round."
      },
      {
       "vi": "Thả không vận tốc đầu từ độ cao h₀ (không ma sát), ở độ cao h: **v = √(2g(h₀ − h))** – không phụ thuộc khối lượng và hình dạng đường đi.",
       "en": "Released from rest at height h₀ (no friction), at height h: **v = √(2g(h₀ − h))** – it does not depend on the mass or on the shape of the path."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào cơ năng của vật được bảo toàn?",
       "en": "In which case is mechanical energy conserved?"
      },
      "chon": [
       {
        "vi": "Vật chỉ chịu tác dụng của trọng lực",
        "en": "Only gravity acts on the object"
       },
       {
        "vi": "Vật chịu lực ma sát",
        "en": "Friction acts on the object"
       },
       {
        "vi": "Vật chịu lực cản không khí lớn",
        "en": "Strong air resistance acts on the object"
       },
       {
        "vi": "Vật được kéo lên đều bằng dây",
        "en": "The object is pulled up at a steady speed by a rope"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chỉ có trọng lực (hoặc thêm các lực không sinh công) thì cơ năng bảo toàn. Dây kéo sinh công dương làm cơ năng tăng.",
       "en": "Only gravity (or extra forces that do no work): W is conserved. A rope pulling up does positive work, so W goes up."
      }
     }
    }
   ],
   "giang": [
    [
     "Here is the law. If only gravity acts, mechanical energy stays the same.",
     "Đây là định luật. Nếu chỉ có trọng lực, cơ năng không đổi."
    ],
    [
     "Kinetic energy goes up exactly as much as potential energy goes down.",
     "Động năng tăng đúng bằng lượng thế năng giảm."
    ],
    [
     "The speed at the bottom does not depend on the mass or on the shape of the track.",
     "Tốc độ ở chân dốc không phụ thuộc khối lượng hay hình dạng máng."
    ]
   ],
   "hoiGV": [
    [
     "Why does the tension in the string do no work?",
     "Vì sao lực căng dây không sinh công?",
     "It is always at right angles to the velocity (luôn vuông góc với vận tốc)."
    ],
    [
     "A heavy ball and a light ball slide down the same frictionless track. Which is faster at the bottom?",
     "Quả bóng nặng và quả nhẹ trượt cùng một máng không ma sát. Quả nào nhanh hơn ở chân máng?",
     "The same speed, v = √(2gh) (bằng nhau)."
    ]
   ],
   "lenh": [
    [
     "Read the law aloud together.",
     "Cả lớp cùng đọc to định luật."
    ]
   ],
   "tu": [
    [
     "conserved",
     "/kənˈsɜːvd/",
     "được bảo toàn"
    ],
    [
     "constant",
     "/ˈkɒnstənt/",
     "hằng số"
    ],
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực"
    ]
   ],
   "meo": "Theo SGK (phát biểu định luật, hệ quả) và trang bài học. Nhấn mạnh điều kiện áp dụng: chỉ trọng lực, hoặc các lực khác không sinh công."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Vận dụng định luật bảo toàn cơ năng",
    "en": "Period 2 · Activity 2.3. Using the conservation law"
   },
   "tieu": {
    "vi": "Ví dụ 1: Vật rơi tự do từ 20 m",
    "en": "Example 1: An object falls from 20 m"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật 2 kg được thả rơi tự do từ độ cao 20 m so với mặt đất; g = 10 m/s², bỏ qua sức cản, mốc thế năng tại mặt đất. Tính: a) cơ năng; b) tốc độ khi chạm đất; c) độ cao tại đó động năng bằng thế năng.",
      "en": "A 2 kg object is dropped from 20 m above the ground; g = 10 m/s², no air resistance, the ground is the reference level. Find: a) its mechanical energy; b) its speed when it hits the ground; c) the height where E_k = E_p."
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "a) Lúc thả v = 0: **W = mgh₀ = 2 · 10 · 20 = 400 J**.",
          "en": "a) At the start v = 0: **W = mgh₀ = 2 × 10 × 20 = 400 J**."
         },
         {
          "vi": "b) Chạm đất h = 0: ½mv² = 400 → v = √(2 · 400 / 2) = **20 m/s**.",
          "en": "b) At the ground h = 0: ½mv² = 400 → v = √(2 × 400 / 2) = **20 m/s**."
         },
         {
          "vi": "c) W_đ = W_t = W/2 = 200 J → mgh = 200 → **h = 200 / (2 · 10) = 10 m**; khi đó v = √200 ≈ 14,1 m/s.",
          "en": "c) E_k = E_p = W/2 = 200 J → mgh = 200 → **h = 200 / (2 × 10) = 10 m**; then v = √200 ≈ 14.1 m/s."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai26/vat-roi-nang-luong.svg",
        "w": 520,
        "h": 440,
        "alt": "Biểu đồ cột: vật 2 kg rơi từ 20 m, thế năng giảm, động năng tăng, cơ năng luôn 400 J",
        "chu": {
         "vi": "Động năng tăng bao nhiêu, thế năng giảm bấy nhiêu; W = 400 J không đổi.",
         "en": "E_k goes up as much as E_p goes down; W = 400 J all the time."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "At the top, all the energy is potential energy: four hundred joules.",
     "Ở trên cao, toàn bộ năng lượng là thế năng: 400 jun."
    ],
    [
     "At the ground, all of it is kinetic energy.",
     "Ở mặt đất, toàn bộ là động năng."
    ],
    [
     "Halfway down, at ten metres, kinetic energy equals potential energy.",
     "Ở giữa đường, độ cao 10 m, động năng bằng thế năng."
    ]
   ],
   "hoiGV": [
    [
     "Look at the chart. What happens to the total height of each bar?",
     "Nhìn biểu đồ. Chiều cao tổng của mỗi cột thay đổi thế nào?",
     "It stays at 400 J (luôn bằng 400 J)."
    ],
    [
     "At what height is the kinetic energy three times the potential energy?",
     "Ở độ cao nào động năng gấp ba thế năng?",
     "W = 4E_p → h = 20/4 = 5 m (h = 5 m)."
    ]
   ],
   "lenh": [
    [
     "Solve part a first. Then compare with your partner.",
     "Làm câu a trước, rồi so với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "drop",
     "/drɒp/",
     "thả rơi"
    ],
    [
     "hit the ground",
     "/hɪt ðə ɡraʊnd/",
     "chạm đất"
    ],
    [
     "halfway",
     "/ˌhɑːfˈweɪ/",
     "nửa đường"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Ví dụ 1 của trang bài học, đã tính lại: 400 J; 20 m/s; 10 m; √200 ≈ 14,14 m/s. Câu hỏi thêm: W_đ = 3W_t → W = 4W_t → h = 5 m (khớp cột 5 m trong hình: W_t = 100 J, W_đ = 300 J). Hết tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Vận dụng định luật bảo toàn cơ năng",
    "en": "Period 2 · Activity 2.3. Using the conservation law"
   },
   "tieu": {
    "vi": "Ví dụ 2: Ném bóng lên · Ví dụ 3: Con lắc đơn",
    "en": "Example 2: A ball thrown up · Example 3: A simple pendulum"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Quả bóng 0,5 kg được ném thẳng đứng lên từ mặt đất với vận tốc 10 m/s; g = 10 m/s², bỏ qua lực cản. Tính độ cao cực đại và tốc độ ở độ cao 3 m.",
         "en": "**Example 2.** A 0.5 kg ball is thrown straight up from the ground at 10 m/s; g = 10 m/s², no air resistance. Find the maximum height and the speed at 3 m."
        }
       },
       {
        "ds": [
         {
          "vi": "Mốc tại mặt đất: W = ½ · 0,5 · 10² = 25 J.",
          "en": "Ground as reference: W = ½ × 0.5 × 10² = 25 J."
         },
         {
          "vi": "Điểm cao nhất v = 0: mgh_max = 25 → **h_max = 25 / (0,5 · 10) = 5 m**.",
          "en": "At the top v = 0: mgh_max = 25 → **h_max = 25 / (0.5 × 10) = 5 m**."
         },
         {
          "vi": "Ở 3 m: W_t = 0,5 · 10 · 3 = 15 J → W_đ = 10 J → **v = √(2 · 10 / 0,5) = √40 ≈ 6,32 m/s** (khi lên và khi xuống như nhau).",
          "en": "At 3 m: E_p = 0.5 × 10 × 3 = 15 J → E_k = 10 J → **v = √(2 × 10 / 0.5) = √40 ≈ 6.32 m/s** (the same going up and coming down)."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 3.** Con lắc đơn dây dài 0,8 m, kéo lệch 60° so với phương thẳng đứng rồi thả nhẹ; g = 10 m/s², bỏ qua lực cản. Tính tốc độ quả nặng khi qua vị trí thấp nhất.",
         "en": "**Example 3.** A simple pendulum has a 0.8 m string. It is pulled 60° from the vertical and released; g = 10 m/s², no air resistance. Find the speed of the bob at the lowest point."
        }
       },
       {
        "ds": [
         {
          "vi": "Độ cao ban đầu so với vị trí thấp nhất: h = l(1 − cos 60°) = 0,8 · 0,5 = 0,4 m.",
          "en": "Starting height above the lowest point: h = l(1 − cos 60°) = 0.8 × 0.5 = 0.4 m."
         },
         {
          "vi": "Lực căng không sinh công → cơ năng bảo toàn: mgh = ½mv² → **v = √(2gh) = √8 ≈ 2,83 m/s**.",
          "en": "The tension does no work → W is conserved: mgh = ½mv² → **v = √(2gh) = √8 ≈ 2.83 m/s**."
         }
        ]
       },
       {
        "hinh": "vl10-bai26/con-lac-do-cao.svg",
        "w": 560,
        "h": 380,
        "alt": "Con lắc dây l lệch góc α: quả nặng ở A cao hơn vị trí thấp nhất O một đoạn h = l(1 − cos α)",
        "chu": {
         "vi": "Quả nặng thấp hơn điểm treo l·cos α lúc đầu và l ở O → h = l − l·cos α.",
         "en": "The bob is l·cos α below the pivot at the start and l below it at O → h = l − l·cos α."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The ball starts with twenty-five joules of kinetic energy.",
     "Quả bóng bắt đầu với 25 jun động năng."
    ],
    [
     "At the top, all of it has become potential energy, so the maximum height is five metres.",
     "Ở điểm cao nhất, toàn bộ đã thành thế năng, nên độ cao cực đại là 5 mét."
    ],
    [
     "For the pendulum, first find the height h from the length and the angle.",
     "Với con lắc, trước hết tính độ cao h từ chiều dài dây và góc lệch."
    ]
   ],
   "hoiGV": [
    [
     "Is the speed at 3 m the same when the ball goes up and when it comes down?",
     "Tốc độ ở độ cao 3 m khi bóng đi lên và đi xuống có bằng nhau không?",
     "Yes – the same height, the same energy (bằng nhau)."
    ],
    [
     "Why is h = l(1 − cos α)?",
     "Vì sao h = l(1 − cos α)?",
     "The bob is l·cos α below the pivot at the start and l below it at the lowest point (quả nặng thấp hơn điểm treo l·cos α lúc đầu, l ở vị trí thấp nhất)."
    ]
   ],
   "lenh": [
    [
     "Half of the class does Example 2, the other half does Example 3.",
     "Một nửa lớp làm ví dụ 2, nửa còn lại làm ví dụ 3."
    ]
   ],
   "tu": [
    [
     "maximum height",
     "/ˈmæksɪməm haɪt/",
     "độ cao cực đại"
    ],
    [
     "vertical",
     "/ˈvɜːtɪkl/",
     "phương thẳng đứng"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả ra"
    ]
   ],
   "meo": "Ví dụ 2 của trang bài học và câu tự kiểm tra 4 (con lắc 0,8 m, 60°) – đáp ứng yêu cầu “giải bài tập bảo toàn cơ năng cho vật rơi, chuyển động của con lắc” của Phụ lục I. Đã tính lại: 25 J; 5 m; √40 ≈ 6,325 m/s; h = 0,4 m; √8 ≈ 2,828 m/s."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Vận dụng định luật bảo toàn cơ năng",
    "en": "Period 2 · Activity 2.3. Using the conservation law"
   },
   "tieu": {
    "vi": "IV. Khi có lực ma sát, lực cản",
    "en": "IV. When there is friction or drag"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Ma sát, lực cản sinh **công âm**, biến một phần cơ năng thành **nhiệt năng** → cơ năng giảm.",
          "en": "Friction and drag do **negative work**. They turn part of the mechanical energy into **thermal energy** → W goes down."
         },
         {
          "vi": "**W₂ − W₁ = A_ms** (A_ms < 0). Độ giảm cơ năng = |A_ms| = nhiệt năng toả ra.",
          "en": "**W₂ − W₁ = A_f** (A_f < 0). The loss in W = |A_f| = the thermal energy produced."
         },
         {
          "vi": "Năng lượng không tự mất đi, chỉ chuyển từ dạng này sang dạng khác (định luật bảo toàn năng lượng).",
          "en": "Energy is never lost; it only changes from one form to another (the law of conservation of energy)."
         }
        ]
       },
       {
        "p": {
         "vi": "**Ví dụ.** Vật 1 kg trượt không vận tốc đầu từ đỉnh máng cong cao 1,8 m; g = 10 m/s². a) Không ma sát: tốc độ ở chân máng? b) Thực tế đo được 5 m/s: công của lực ma sát?",
         "en": "**Example.** A 1 kg object slides from rest from the top of a curved track 1.8 m high; g = 10 m/s². a) With no friction, what is its speed at the bottom? b) The measured speed is 5 m/s. Find the work done by friction."
        }
       },
       {
        "ds": [
         {
          "vi": "Mốc tại chân máng: W₁ = 1 · 10 · 1,8 = 18 J. a) ½ · 1 · v² = 18 → **v = 6 m/s**.",
          "en": "Reference at the bottom: W₁ = 1 × 10 × 1.8 = 18 J. a) ½ × 1 × v² = 18 → **v = 6 m/s**."
         },
         {
          "vi": "b) W₂ = ½ · 1 · 5² = 12,5 J → **A_ms = 12,5 − 18 = −5,5 J**: 5,5 J cơ năng đã thành nhiệt năng.",
          "en": "b) W₂ = ½ × 1 × 5² = 12.5 J → **A_f = 12.5 − 18 = −5.5 J**: 5.5 J has become thermal energy."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai26/ma-sat-may-cong.svg",
        "w": 560,
        "h": 360,
        "alt": "Vật 1 kg trượt từ đỉnh máng cong cao 1,8 m: thế năng 18 J ở đỉnh; ở chân máng động năng 12,5 J và nhiệt năng 5,5 J",
        "chu": {
         "vi": "Ở đỉnh: W₁ = 18 J (thế năng). Ở chân: 12,5 J động năng + 5,5 J thành nhiệt năng.",
         "en": "At the top: W₁ = 18 J (PE). At the bottom: 12.5 J of KE + 5.5 J turned into thermal energy."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật 2 kg trượt không vận tốc đầu từ đỉnh dốc cao 5 m, tới chân dốc có tốc độ 8 m/s; g = 10 m/s². Công của lực ma sát là",
       "en": "A 2 kg object slides from rest from the top of a 5 m high slope and reaches 8 m/s at the bottom; g = 10 m/s². The work done by friction is"
      },
      "chon": [
       {
        "vi": "−36 J",
        "en": "−36 J"
       },
       {
        "vi": "36 J",
        "en": "36 J"
       },
       {
        "vi": "−64 J",
        "en": "−64 J"
       },
       {
        "vi": "−100 J",
        "en": "−100 J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "W₁ = 2 · 10 · 5 = 100 J; W₂ = ½ · 2 · 8² = 64 J; A_ms = 64 − 100 = −36 J.",
       "en": "W₁ = 2 × 10 × 5 = 100 J; W₂ = ½ × 2 × 8² = 64 J; A_f = 64 − 100 = −36 J."
      }
     }
    }
   ],
   "giang": [
    [
     "In real life there is always some friction or air resistance.",
     "Trong thực tế luôn có ma sát hoặc lực cản không khí."
    ],
    [
     "Friction does negative work, so the mechanical energy goes down.",
     "Ma sát sinh công âm nên cơ năng giảm."
    ],
    [
     "The lost mechanical energy becomes thermal energy. The surfaces get warm.",
     "Phần cơ năng mất đi thành nhiệt năng. Các bề mặt nóng lên."
    ]
   ],
   "hoiGV": [
    [
     "Why do your hands get warm when you slide down a rope?",
     "Vì sao tay nóng lên khi tụt xuống theo dây?",
     "Friction changes mechanical energy into thermal energy (ma sát biến cơ năng thành nhiệt năng)."
    ],
    [
     "Is the law of conservation of mechanical energy wrong when there is friction?",
     "Khi có ma sát, định luật bảo toàn cơ năng có sai không?",
     "It does not apply; total energy is still conserved (không áp dụng được; năng lượng toàn phần vẫn bảo toàn)."
    ]
   ],
   "lenh": [
    [
     "Rub your hands together quickly. What do you feel?",
     "Xoa nhanh hai bàn tay vào nhau. Em cảm thấy gì?"
    ]
   ],
   "tu": [
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "drag",
     "/dræɡ/",
     "lực cản"
    ],
    [
     "thermal energy",
     "/ˈθɜːml ˈenədʒi/",
     "nhiệt năng"
    ],
    [
     "negative work",
     "/ˈneɡətɪv wɜːk/",
     "công âm"
    ]
   ],
   "meo": "Theo SGK và trang bài học (mục có ma sát, ví dụ 3, câu tự kiểm tra 5). Đã tính lại: 18 J; 6 m/s; 12,5 J; −5,5 J; −36 J. Trong tiếng Anh viết A_f (work done by friction) để tránh chữ Việt trong chỉ số. Hình máng cong tự vẽ (minh hoạ cho ví dụ): cột năng lượng ở đỉnh và ở chân máng."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Vận dụng định luật bảo toàn cơ năng",
    "en": "Period 2 · Activity 2.3. Using the conservation law"
   },
   "tieu": {
    "vi": "Kiểm chứng định luật bảo toàn cơ năng: con lắc mô phỏng và con lắc quả bowling",
    "en": "Test the conservation of mechanical energy: a simulated pendulum and a bowling ball pendulum"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Bảo toàn cơ năng – con lắc đơn (mô phỏng của Góc Lý Tin)",
          "en": "Conservation of mechanical energy – simple pendulum (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-co-nang.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; W = mgL(1 − cosθ₀) và v ở vị trí thấp nhất = √(2gL(1 − cosθ₀)), g = 9,78 m/s²",
         "ds": [
          {
           "vi": "Đặt L = 1,00 m, m = 200 g, tắt lực cản. Thả với θ₀ = 10°, 20°, 30°, 40°; ghi cơ năng W và tốc độ lớn nhất v.",
           "en": "Set L = 1.00 m, m = 200 g, no drag. Release from θ₀ = 10°, 20°, 30°, 40°; record W and the top speed v."
          },
          {
           "vi": "Giữ θ₀ = 30°, đổi m = 400 g: v có đổi không?",
           "en": "Keep θ₀ = 30° and change m to 400 g: does v change?"
          },
          {
           "vi": "Xem ba cột Wđ, Wt, W khi con lắc đung đưa. Bật lực cản: đồ thị W thay đổi ra sao?",
           "en": "Watch the KE, PE and W bars as it swings. Turn on drag: how does the W graph change?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc quả bowling thả sát mũi (thí nghiệm thật)",
          "en": "The bowling ball pendulum (real demonstration)"
         },
         "yt": "zBcqS9mDifk",
         "nguon": "YouTube – University of Wisconsin Press (Physics Demonstrations by Sprott), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Physics Demonstrations by Sprott, Chapter 1, Motion, Demo 1.10 Bowling Ball Pendulum”",
         "ds": [
          {
           "vi": "Trước khi xem: quả bowling được thả (không đẩy) từ sát mũi người làm thí nghiệm. Khi quay lại, nó có đập vào mặt không?",
           "en": "Before watching: the bowling ball is released (not pushed) from just in front of the demonstrator's nose. Will it hit the demonstrator's face when it comes back?"
          },
          {
           "vi": "Quan sát: quả cầu quay lại gần sát nhưng không chạm mặt.",
           "en": "Watch: the ball comes back very close, but it does not touch the face."
          },
          {
           "vi": "Giải thích: cơ năng không thể tăng (W = W_đ + W_t = hằng số khi bỏ qua lực cản); thực tế lực cản không khí làm cơ năng giảm một chút nên quả cầu dừng thấp hơn một chút.",
           "en": "Explain: mechanical energy cannot increase (W = KE + PE = constant with no drag). In fact, air resistance takes away a little energy, so the ball stops a little lower."
          }
         ],
         "ghi": {
          "vi": "An toàn: chỉ giáo viên làm thử ở lớp, đứng tựa lưng vào tường, chỉ thả – tuyệt đối không đẩy.",
          "en": "Safety: only the teacher tries it in class, with his or her back against a wall. Just let go – never push."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Con lắc quả bowling thả sát mũi (thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: The bowling ball pendulum (real demonstration)"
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
     "Now let's test the law of conservation of mechanical energy with a simulation and a real demonstration.",
     "Bây giờ ta kiểm chứng định luật bảo toàn cơ năng bằng một mô phỏng và một thí nghiệm thật."
    ],
    [
     "With no friction, the total energy bar does not change. Kinetic energy and potential energy just swap.",
     "Khi không có ma sát, cột năng lượng tổng không đổi. Động năng và thế năng chỉ đổi chỗ cho nhau."
    ],
    [
     "When we add friction, some energy becomes thermal energy, so the swings get smaller.",
     "Khi thêm ma sát, một phần năng lượng thành nhiệt năng nên con lắc dao động nhỏ dần."
    ],
    [
     "The bowling ball cannot come back higher than where it started.",
     "Quả bowling không thể quay lại cao hơn chỗ xuất phát."
    ]
   ],
   "hoiGV": [
    [
     "If we double the mass of the bob, does the speed at the lowest point change?",
     "Tăng gấp đôi khối lượng quả nặng thì tốc độ ở vị trí thấp nhất có thay đổi không?",
     "No – v = √(2gh) does not depend on m (không đổi)."
    ],
    [
     "Why does the bowling ball not hit the demonstrator's face?",
     "Vì sao quả bowling không đập vào mặt người làm thí nghiệm?",
     "Its mechanical energy cannot increase, so it cannot go higher than its start; drag makes it stop a little lower (cơ năng không tăng)."
    ],
    [
     "What would happen if the demonstrator pushed the ball?",
     "Nếu người đó đẩy quả cầu thì sao?",
     "The push adds energy, so the ball could come back higher and hit the demonstrator – dangerous (cung cấp thêm năng lượng, nguy hiểm)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Change only one parameter at a time.",
     "Mỗi lần chỉ thay đổi một tham số."
    ]
   ],
   "tu": [
    [
     "bob",
     "/bɒb/",
     "quả nặng (con lắc)"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả"
    ],
    [
     "demonstration",
     "/ˌdemənˈstreɪʃn/",
     "thí nghiệm biểu diễn"
    ]
   ],
   "meo": "Slide thêm, đặt sau phần định luật và trường hợp có ma sát (Phụ lục I: con lắc đơn kiểm chứng định luật; khung 3439 NLd: kiểm thử, điều chỉnh tham số trong mô phỏng; mục tiêu AI: mô hình lí tưởng không ma sát). Cần mạng: “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Mô phỏng dùng lại số liệu Ví dụ 3 (0,8 m, 60° → v ≈ 2,83 m/s ở vị trí thấp nhất). Không có mạng: treo quả nặng 0,5–1 kg bằng dây 1 m, giáo viên tự làm con lắc thả sát mũi (tựa lưng vào tường, không đẩy). Nếu thiếu giờ, chỉ chiếu video. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Vận dụng định luật bảo toàn cơ năng",
    "en": "Period 2 · Activity 2.3. Using the conservation law"
   },
   "tieu": {
    "vi": "Kiểm chứng: Độ tăng động năng có bằng độ giảm thế năng?",
    "en": "Test it: Is the gain in KE equal to the loss in PE?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai26/thi-nghiem-mang-nghieng.svg",
        "w": 800,
        "h": 380,
        "alt": "Xe lăn khối lượng m thả từ độ cao h trên máng nghiêng, qua cổng quang nối đồng hồ đo thời gian",
        "chu": {
         "vi": "Xe lăn m = 0,50 kg thả không vận tốc đầu từ độ cao h; tấm chắn rộng d = 2,0 cm đi qua cổng quang.",
         "en": "A cart (m = 0.50 kg) is released from rest at height h; a 2.0 cm card passes through the light gate."
        }
       },
       {
        "ds": [
         {
          "vi": "Đo h bằng thước; đọc Δt trên đồng hồ; v = d / Δt.",
          "en": "Measure h with a ruler; read Δt on the timer; v = d / Δt."
         },
         {
          "vi": "Tính W_t = mgh (g = 9,8 m/s²), W_đ = ½mv²; so sánh W_đ / W_t.",
          "en": "Work out E_p = mgh (g = 9.8 m/s²) and E_k = ½mv²; compare E_k / E_p."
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
           "vi": "Δt (s)",
           "en": "Δt (s)"
          },
          {
           "vi": "v (m/s)",
           "en": "v (m/s)"
          },
          {
           "vi": "W_t (J)",
           "en": "E_p (J)"
          },
          {
           "vi": "W_đ (J)",
           "en": "E_k (J)"
          },
          {
           "vi": "W_đ/W_t",
           "en": "E_k/E_p"
          }
         ],
         "hang": [
          [
           {
            "vi": "0,10",
            "en": "0.10"
           },
           {
            "vi": "0,0148",
            "en": "0.0148"
           },
           {
            "vi": "1,35",
            "en": "1.35"
           },
           {
            "vi": "0,49",
            "en": "0.49"
           },
           {
            "vi": "0,456",
            "en": "0.456"
           },
           {
            "vi": "93,0%",
            "en": "93.0%"
           }
          ],
          [
           {
            "vi": "0,20",
            "en": "0.20"
           },
           {
            "vi": "0,0105",
            "en": "0.0105"
           },
           {
            "vi": "1,90",
            "en": "1.90"
           },
           {
            "vi": "0,98",
            "en": "0.98"
           },
           {
            "vi": "0,903",
            "en": "0.903"
           },
           {
            "vi": "92,1%",
            "en": "92.1%"
           }
          ],
          [
           {
            "vi": "0,30",
            "en": "0.30"
           },
           {
            "vi": "0,0086",
            "en": "0.0086"
           },
           {
            "vi": "2,33",
            "en": "2.33"
           },
           {
            "vi": "1,47",
            "en": "1.47"
           },
           {
            "vi": "1,357",
            "en": "1.357"
           },
           {
            "vi": "92,3%",
            "en": "92.3%"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Số liệu minh hoạ. Nhận xét: W_đ hơi nhỏ hơn W_t (≈ 92%) vì có ma sát và lực cản. **Ghi đúng số đo thật, không sửa cho “tròn” 100%.**",
         "en": "Illustrative data. Comment: E_k is a little smaller than E_p (≈ 92%) because of friction and drag. **Record your real readings; never change them to get 100%.**"
        }
       },
       {
        "p": {
         "vi": "**Dự án STEM “Xe thế năng”**: xe chạy nhờ một quả nặng rơi xuống, dây buộc quả nặng quấn quanh trục bánh xe. Nhóm thiết kế, đo quãng đường xe chạy, phân tích thế năng → động năng → nhiệt năng.",
         "en": "**STEM project “Gravity-powered car”**: a falling weight drives the car; the string from the weight winds around the axle. Design it, measure how far the car goes and analyse PE → KE → thermal energy."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "We release the cart from different heights and measure its speed at the bottom.",
     "Thả xe từ các độ cao khác nhau và đo tốc độ ở chân máng."
    ],
    [
     "The light gate measures the time the card blocks the light.",
     "Cổng quang đo thời gian tấm chắn che chùm sáng."
    ],
    [
     "Kinetic energy is about ninety-two per cent of the lost potential energy. Where is the rest?",
     "Động năng khoảng 92% thế năng mất đi. Phần còn lại đi đâu?"
    ]
   ],
   "hoiGV": [
    [
     "Where did the missing eight per cent go?",
     "Khoảng 8% còn thiếu đã đi đâu?",
     "Into thermal energy and sound because of friction and drag (thành nhiệt năng, âm thanh do ma sát, lực cản)."
    ],
    [
     "How can we make the result closer to 100%?",
     "Làm sao cho kết quả gần 100% hơn?",
     "Smoother track, oiled wheels, a heavier cart… (máng nhẵn, bánh xe tra dầu…)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. One student releases the cart, one reads the timer, one measures h, one records.",
     "Nhóm 4 bạn: một bạn thả xe, một bạn đọc đồng hồ, một bạn đo h, một bạn ghi chép."
    ],
    [
     "Do not push the cart. Just let it go.",
     "Không đẩy xe. Chỉ thả nhẹ."
    ]
   ],
   "tu": [
    [
     "cart",
     "/kɑːt/",
     "xe lăn"
    ],
    [
     "light gate",
     "/laɪt ɡeɪt/",
     "cổng quang"
    ],
    [
     "axle",
     "/ˈæksl/",
     "trục bánh xe"
    ],
    [
     "illustrative data",
     "/ˈɪləstrətɪv ˈdeɪtə/",
     "số liệu minh hoạ"
    ]
   ],
   "meo": "Theo Phụ lục I: “thiết kế và thực hiện thí nghiệm hoặc mô hình STEM (Xe thế năng, con lắc đơn, xe lăn trên máng cong)” và phẩm chất trung thực. Bảng là SỐ LIỆU MINH HOẠ, đã tính lại (m = 0,50 kg; d = 0,020 m; g = 9,8 m/s²): W_t = 0,49; 0,98; 1,47 J; v = d/Δt làm tròn 1,35; 1,90; 2,33 m/s; W_đ tính từ v đã làm tròn = 0,4556; 0,9025; 1,3572 J; tỉ số 93,0%; 92,1%; 92,3% (rà soát 13/12/2026: sửa hàng 3, trước ghi v = 2,32 m/s – sai làm tròn của 0,02/0,0086 = 2,326). Không có cổng quang: dùng con lắc đơn, đo độ cao lên tới ở phía bên kia, hoặc quay video. Dự án “Xe thế năng” giao nhóm làm 1–2 tuần, báo cáo ở slide 17."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Năng lực số và AI · Digital skills and AI",
    "en": "Digital skills and AI"
   },
   "tieu": {
    "vi": "Mô hình lí tưởng trên bảng tính – báo cáo nhóm – kiểm chứng AI",
    "en": "An ideal model in a spreadsheet – a group report – checking AI"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Mô hình lí tưởng (không ma sát):** cột A là h, cột B là v₀; ô C2 tính `=SQRT(B2^2+2*9.8*A2)` = tốc độ ở chân máng. Thay đổi h, v₀ (kiểm thử tham số) và quan sát v. **[5.3.NC1a, NLd]**",
          "en": "**Ideal model (no friction):** column A is h, column B is v₀; cell C2 has `=SQRT(B2^2+2*9.8*A2)` = speed at the bottom. Change h and v₀ (test the parameters) and watch v. **[5.3.NC1a, NLd]**"
         },
         {
          "vi": "**So với thực tế:** nhập Δt đo được, tính v = 0,02 / Δt; thêm cột `=E2/D2` (W_đ/W_t) rồi vẽ biểu đồ; nhận xét độ lệch so với mô hình. **[NLc]**",
          "en": "**Compare with real life:** type in the measured Δt, work out v = 0.02 / Δt; add a column `=E2/D2` (E_k/E_p) and draw a chart; comment on the difference from the model. **[NLc]**"
         },
         {
          "vi": "**Báo cáo nhóm** trên Google Docs hoặc Padlet: mục đích, dụng cụ, quy trình chế tạo (ảnh, slide), bảng số liệu, kết luận; mỗi bạn viết một phần. **[2.4.NC1a, 3.1.NC1a]**",
          "en": "**Group report** in Google Docs or on Padlet: aim, equipment, how you built the model (photos, slides), data table, conclusion; each member writes one part. **[2.4.NC1a, 3.1.NC1a]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "Một trợ lí AI trả lời (câu trả lời mẫu do giáo viên soạn để luyện tập):",
         "en": "An AI assistant answers (a sample answer written by the teacher for practice):"
        }
       },
       {
        "p": {
         "vi": "“Theo định luật, v = √(2 · 9,8 · 0,20) ≈ 1,98 m/s. Em đo được 1,90 m/s là sai; hãy sửa số liệu thành 1,98 m/s. Ngoài ra, xe nặng hơn sẽ có tốc độ ở chân máng lớn hơn.”",
         "en": "“By the law, v = √(2 × 9.8 × 0.20) ≈ 1.98 m/s. Your 1.90 m/s is wrong; change your data to 1.98 m/s. Also, a heavier cart will be faster at the bottom.”"
        }
       },
       {
        "ds": [
         {
          "vi": "Lỗi 1: định luật chỉ đúng cho **mô hình lí tưởng**; thực tế có ma sát nên v nhỏ hơn là hợp lí. Không được sửa số liệu.",
          "en": "Error 1: the law is for the **ideal model**; real tracks have friction, so a smaller v is reasonable. Never change your data."
         },
         {
          "vi": "Lỗi 2: v = √(2gh) không chứa m – tốc độ không phụ thuộc khối lượng.",
          "en": "Error 2: v = √(2gh) has no m in it – the speed does not depend on the mass."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Trong mô hình lí tưởng, tăng h lên 4 lần (v₀ = 0) thì tốc độ ở chân máng",
          "en": "In the ideal model, if h is made 4 times larger (v₀ = 0), the speed at the bottom"
         },
         "chon": [
          {
           "vi": "tăng 2 lần",
           "en": "doubles"
          },
          {
           "vi": "tăng 4 lần",
           "en": "becomes 4 times larger"
          },
          {
           "vi": "tăng 16 lần",
           "en": "becomes 16 times larger"
          },
          {
           "vi": "không đổi",
           "en": "stays the same"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "v = √(2gh) tỉ lệ với √h; √4 = 2.",
          "en": "v = √(2gh) is proportional to √h; √4 = 2."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A model is a simple picture of the real world. Our model has no friction.",
     "Mô hình là bức tranh đơn giản của thế giới thật. Mô hình của chúng ta không có ma sát."
    ],
    [
     "Change the height and the starting speed. Watch how the speed at the bottom changes.",
     "Thay đổi độ cao và vận tốc đầu. Quan sát tốc độ ở chân máng thay đổi thế nào."
    ],
    [
     "The AI tells us to change our data. That is wrong. Good scientists never do that.",
     "AI bảo chúng ta sửa số liệu. Điều đó sai. Nhà khoa học tốt không bao giờ làm vậy."
    ]
   ],
   "hoiGV": [
    [
     "Why is the real speed smaller than the model's speed?",
     "Vì sao tốc độ thực nhỏ hơn tốc độ của mô hình?",
     "The model ignores friction and drag (mô hình bỏ qua ma sát, lực cản)."
    ],
    [
     "Which advice from the AI is dangerous for a scientist?",
     "Lời khuyên nào của AI là nguy hiểm với người làm khoa học?",
     "“Change your data” – it is dishonest (sửa số liệu là không trung thực)."
    ]
   ],
   "lenh": [
    [
     "Open the shared document and write your part.",
     "Mở tài liệu chung và viết phần của em."
    ],
    [
     "Find the two mistakes in the AI answer.",
     "Tìm hai lỗi trong câu trả lời của AI."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "shared document",
     "/ʃeəd ˈdɒkjumənt/",
     "tài liệu dùng chung"
    ],
    [
     "honest",
     "/ˈɒnɪst/",
     "trung thực"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ"
    ]
   ],
   "meo": "Theo năng lực số (3.1.NC1a, 5.3.NC1a, 2.4.NC1a), mục tiêu tích hợp AI (thiết lập mô hình lí tưởng không ma sát, điều chỉnh tham số) và khung 3439 NLd, NLc của Phụ lục I/III. Câu trả lời “AI” là mẫu do giáo viên soạn, cài 2 lỗi – không cần mạng. Có mạng: dùng thêm mô phỏng trượt ván (ví dụ PhET “Energy Skate Park”) thay đổi độ cao thả, khối lượng, ma sát. Máy cài tiếng Việt dùng dấu ; trong công thức bảng tính. Kiểm tra: √(2 · 9,8 · 0,2) = 1,9799 ≈ 1,98 m/s."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Vật rơi và vật ném",
    "en": "Practice: Falling and thrown objects"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài 1.** Vật được thả rơi tự do từ độ cao 45 m; g = 10 m/s². Dùng định luật bảo toàn cơ năng, tính tốc độ khi chạm đất.",
         "en": "**Problem 1.** An object is dropped from 45 m; g = 10 m/s². Use conservation of mechanical energy to find its speed when it hits the ground."
        }
       },
       {
        "p": {
         "vi": "mgh = ½mv² → v = √(2gh) = √(2 · 10 · 45) = **30 m/s**.",
         "en": "mgh = ½mv² → v = √(2gh) = √(2 × 10 × 45) = **30 m/s**."
        }
       },
       {
        "p": {
         "vi": "**Bài 2.** Vật ném thẳng đứng lên từ mặt đất với 8 m/s; g = 10 m/s², bỏ qua lực cản. Tính độ cao cực đại.",
         "en": "**Problem 2.** An object is thrown straight up from the ground at 8 m/s; g = 10 m/s², no air resistance. Find the maximum height."
        }
       },
       {
        "p": {
         "vi": "½mv₀² = mgh_max → h_max = v₀² / (2g) = 64 / 20 = **3,2 m**.",
         "en": "½mv₀² = mgh_max → h_max = v₀² / (2g) = 64 / 20 = **3.2 m**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 3.** Vật rơi tự do từ độ cao 30 m; mốc thế năng tại mặt đất; g = 10 m/s². a) Ở độ cao nào động năng bằng hai lần thế năng? b) Tốc độ của vật tại đó?",
         "en": "**Problem 3.** An object falls freely from 30 m; the ground is the reference level; g = 10 m/s². a) At what height is E_k twice E_p? b) What is its speed there?"
        }
       },
       {
        "ds": [
         {
          "vi": "a) W = W_đ + W_t = 3W_t → mgH = 3mgh → **h = H / 3 = 10 m**.",
          "en": "a) W = E_k + E_p = 3E_p → mgH = 3mgh → **h = H / 3 = 10 m**."
         },
         {
          "vi": "b) Vật đã rơi 20 m: v = √(2 · 10 · 20) = **20 m/s**.",
          "en": "b) It has fallen 20 m: v = √(2 × 10 × 20) = **20 m/s**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "For a falling object, use mgh equals one half m v squared.",
     "Với vật rơi, dùng mgh = ½mv²."
    ],
    [
     "Notice that the mass cancels out.",
     "Chú ý khối lượng bị triệt tiêu."
    ],
    [
     "If kinetic energy is twice potential energy, the total is three times potential energy.",
     "Nếu động năng gấp đôi thế năng thì tổng bằng ba lần thế năng."
    ]
   ],
   "hoiGV": [
    [
     "Do we need the mass in Problem 1?",
     "Bài 1 có cần khối lượng không?",
     "No, m cancels out (không cần)."
    ],
    [
     "In Problem 3, at what height are E_k and E_p equal?",
     "Ở bài 3, độ cao nào W_đ = W_t?",
     "h = 30/2 = 15 m."
    ]
   ],
   "lenh": [
    [
     "Do Problems 1 and 2 on your own. Then do Problem 3 in pairs.",
     "Tự làm bài 1, 2; bài 3 làm theo cặp."
    ]
   ],
   "tu": [
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ],
    [
     "twice",
     "/twaɪs/",
     "gấp đôi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Bài 1: câu tự kiểm tra 3 của trang bài học; bài 2, 3: đề luyện tập Bài 26 (câu 7, 8), thêm câu b. Đã tính lại: 30 m/s; 3,2 m; 10 m; 20 m/s."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà may mắn",
    "en": "Game: Lucky boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Một vật được thả rơi tự do (bỏ qua lực cản). Trong quá trình rơi:",
         "en": "An object is dropped (no air resistance). While it falls:"
        },
        "chon": [
         "động năng không đổi / KE stays the same",
         "thế năng không đổi / PE stays the same",
         "tổng động năng và thế năng không đổi / KE + PE stays the same",
         "tổng động năng và thế năng luôn thay đổi / KE + PE keeps changing"
        ],
        "dung": 2,
        "dap": {
         "vi": "Chỉ có trọng lực nên cơ năng bảo toàn.",
         "en": "Only gravity acts, so mechanical energy is conserved."
        }
       },
       {
        "cau": {
         "vi": "Con lắc đơn dao động. Tại vị trí cân bằng (thấp nhất):",
         "en": "A simple pendulum swings. At the equilibrium (lowest) position:"
        },
        "chon": [
         "động năng cực đại / KE is maximum",
         "thế năng cực đại / PE is maximum",
         "cơ năng bằng 0 / mechanical energy is zero",
         "thế năng bằng động năng / PE equals KE"
        ],
        "dung": 0,
        "dap": {
         "vi": "Thấp nhất → thế năng nhỏ nhất, động năng lớn nhất.",
         "en": "Lowest point → smallest PE, largest KE."
        }
       },
       {
        "cau": {
         "vi": "Cơ năng của vật 2 kg thả rơi từ độ cao 5 m so với mặt đất (mốc tại mặt đất, g = 10 m/s²) là",
         "en": "The mechanical energy of a 2 kg object dropped from 5 m above the ground (ground as reference, g = 10 m/s²) is"
        },
        "chon": [
         "10 J",
         "100 J",
         "5 J",
         "50 J"
        ],
        "dung": 1,
        "dap": {
         "vi": "W = mgh = 2 · 10 · 5 = 100 J.",
         "en": "W = mgh = 2 × 10 × 5 = 100 J."
        }
       },
       {
        "cau": {
         "vi": "Vật rơi tự do từ độ cao 10 m (mốc tại mặt đất, bỏ qua ma sát). Ở độ cao nào động năng bằng thế năng?",
         "en": "An object falls from 10 m (ground as reference, no friction). At what height does KE equal PE?"
        },
        "chon": [
         "5 m",
         "20 m",
         "2,5 m / 2.5 m",
         "4 m"
        ],
        "dung": 0,
        "dap": {
         "vi": "W = 2W_t → h = 10 / 2 = 5 m.",
         "en": "W = 2E_p → h = 10 / 2 = 5 m."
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
         "vi": "Vì sao vận động viên nhảy sào nhảy được hơn 6 m, còn vận động viên nhảy cao chỉ hơn 2 m?",
         "en": "Why can a pole vaulter jump over 6 m, but a high jumper only just over 2 m?"
        },
        "dap": {
         "vi": "Động năng khi chạy đà được sào (đàn hồi) tích lại thành thế năng đàn hồi rồi trả lại, đưa người lên cao: nguồn năng lượng lớn hơn nhiều so với cú bật nhảy.",
         "en": "The pole stores the runner's kinetic energy as elastic potential energy and gives it back, lifting the vaulter: much more energy than a jump from the legs alone."
        }
       },
       {
        "cau": {
         "vi": "Vật ném thẳng đứng lên từ mặt đất với 8 m/s (g = 10 m/s²). Độ cao cực đại là",
         "en": "An object is thrown straight up at 8 m/s (g = 10 m/s²). The maximum height is"
        },
        "chon": [
         "3,2 m / 3.2 m",
         "6,4 m / 6.4 m",
         "0,8 m / 0.8 m",
         "1,6 m / 1.6 m"
        ],
        "dung": 0,
        "dap": {
         "vi": "h = v₀² / (2g) = 64 / 20 = 3,2 m.",
         "en": "h = v₀² / (2g) = 64 / 20 = 3.2 m."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: W = ½mv² + mgh",
         "en": "Read aloud in English: W = ½mv² + mgh"
        },
        "dap": {
         "vi": "“Mechanical energy equals one half m v squared plus m g h.”",
         "en": "“Mechanical energy equals one half m v squared plus m g h.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the lucky boxes! Each team chooses a box.",
     "Đến trò hộp quà may mắn! Mỗi đội chọn một hộp."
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
     "pole vault",
     "/ˈpəʊl vɔːlt/",
     "nhảy sào"
    ],
    [
     "high jump",
     "/ˈhaɪ dʒʌmp/",
     "nhảy cao"
    ],
    [
     "elastic",
     "/ɪˈlæstɪk/",
     "đàn hồi"
    ]
   ],
   "meo": "Hộp 1–4 và hộp nhảy sào lấy từ trò “Hộp quà may mắn” trong PowerPoint Bài 27 của thầy (phần khởi động ôn Bài 26). Lưu ý: PowerPoint ghi đáp án câu con lắc là C (cơ năng bằng không) – sai; đáp án đúng là động năng cực đại (đã sửa). Hộp 7 từ đề luyện tập Bài 26. Đã tính lại: 100 J; 5 m; 3,2 m. Rà soát theo tài liệu tập huấn (13/12/2026): còn 5 phút – mở khoảng 6 hộp, 20 giây mỗi hộp."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Nâng cao: Quả bóng nảy – năng lượng đi đâu?",
    "en": "Challenge: A bouncing ball – where does the energy go?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thả quả bóng từ độ cao 1,8 m, sau khi va chạm với sàn, bóng nảy lên tới 1,25 m; g = 10 m/s², bỏ qua lực cản không khí. a) Tính tốc độ ngay trước và ngay sau va chạm. b) Va chạm làm mất bao nhiêu phần trăm cơ năng?",
      "en": "A ball is dropped from 1.8 m. After hitting the floor, it bounces up to 1.25 m; g = 10 m/s², no air resistance. a) Find its speed just before and just after the impact. b) What percentage of the mechanical energy is lost in the impact?"
     }
    },
    {
     "ds": [
      {
       "vi": "Khi rơi và khi bay lên chỉ có trọng lực → cơ năng bảo toàn trong từng giai đoạn.",
       "en": "While falling and rising, only gravity acts → W is conserved in each stage."
      },
      {
       "vi": "a) Trước va chạm: v₁ = √(2 · 10 · 1,8) = **6 m/s**; sau va chạm: v₂ = √(2 · 10 · 1,25) = **5 m/s**.",
       "en": "a) Before: v₁ = √(2 × 10 × 1.8) = **6 m/s**; after: v₂ = √(2 × 10 × 1.25) = **5 m/s**."
      },
      {
       "vi": "b) Phần mất = (mg · 1,8 − mg · 1,25) / (mg · 1,8) = 0,55 / 1,8 **≈ 30,6%** → thành nhiệt năng, âm thanh, biến dạng của bóng. Kết quả không phụ thuộc m.",
       "en": "b) Lost fraction = (mg × 1.8 − mg × 1.25) / (mg × 1.8) = 0.55 / 1.8 **≈ 30.6%** → thermal energy, sound and the deformation of the ball. The answer does not depend on m."
      }
     ]
    }
   ],
   "giang": [
    [
     "The ball does not bounce back to its starting height. Why?",
     "Quả bóng không nảy lên đúng độ cao ban đầu. Vì sao?"
    ],
    [
     "During the impact, part of the energy becomes heat and sound.",
     "Trong va chạm, một phần năng lượng thành nhiệt và âm thanh."
    ]
   ],
   "hoiGV": [
    [
     "Can a ball bounce higher than its starting height without a push?",
     "Không ném, bóng có thể nảy cao hơn độ cao thả không?",
     "No – it would need extra energy (không, cần thêm năng lượng)."
    ]
   ],
   "lenh": [
    [
     "Find the two speeds first, then compare the two energies.",
     "Tính hai tốc độ trước, rồi so sánh hai giá trị cơ năng."
    ]
   ],
   "tu": [
    [
     "bounce",
     "/baʊns/",
     "nảy"
    ],
    [
     "impact",
     "/ˈɪmpækt/",
     "va chạm"
    ],
    [
     "deformation",
     "/ˌdiːfɔːˈmeɪʃn/",
     "biến dạng"
    ]
   ],
   "meo": "Phần thêm theo yêu cầu Phụ lục I “phân tích các bài toán nâng cao liên quan đến va chạm phức tạp dựa trên nguyên lí bảo toàn năng lượng”; bài do người soạn đặt. Đã tính lại: 6 m/s; 5 m/s; 0,55/1,8 = 30,56%. Có thể giao học sinh khá giỏi làm ở nhà."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tàu lượn và viên bi",
    "en": "Period 2 · Activity 4. Application: roller coasters and rolling balls"
   },
   "tieu": {
    "vi": "Vận dụng: Bảo toàn cơ năng quanh em",
    "en": "Conservation of energy around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tàu lượn siêu tốc:** dốc đầu cao nhất vì cơ năng chỉ có được khi kéo tàu lên; ma sát làm cơ năng giảm dần nên các dốc sau thấp hơn.",
       "en": "**Roller coaster:** the first hill is the highest because the train gets all its mechanical energy when it is pulled up; friction takes energy away, so later hills are lower."
      },
      {
       "vi": "**Bập bênh, xích đu:** động năng ↔ thế năng; muốn đu cao hơn phải nhún (cung cấp thêm năng lượng).",
       "en": "**Seesaw and swing:** KE ↔ PE; to go higher you must pump with your legs (add energy)."
      },
      {
       "vi": "**Con lắc quả cầu nặng:** thả từ sát mũi, không đẩy – quả cầu quay lại không chạm mặt vì cơ năng không tăng.",
       "en": "**Heavy ball pendulum:** let it go from your nose without pushing – it comes back but does not hit you, because W cannot increase."
      },
      {
       "vi": "**Thuỷ điện:** thế năng của nước trên hồ → động năng → điện năng.",
       "en": "**Hydroelectric power:** PE of water in the lake → KE → electrical energy."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Quay lại tình huống tàu lượn: vì sao dốc thứ hai luôn thấp hơn dốc đầu tiên?",
       "en": "Back to the roller coaster: why is the second hill always lower than the first?"
      },
      "chon": [
       {
        "vi": "Vì ma sát, lực cản làm cơ năng của tàu giảm",
        "en": "Because friction and drag reduce the train's mechanical energy"
       },
       {
        "vi": "Vì động năng của tàu tăng",
        "en": "Because the train's kinetic energy goes up"
       },
       {
        "vi": "Vì khối lượng tàu giảm",
        "en": "Because the train's mass goes down"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Không ma sát thì tàu lên lại đúng độ cao ban đầu; có ma sát thì cơ năng giảm, tàu không thể lên tới độ cao đó.",
       "en": "With no friction it could reach the first height again; with friction W goes down, so it cannot reach that height."
      }
     }
    }
   ],
   "giang": [
    [
     "Physics is all around us: roller coasters, swings and seesaws.",
     "Vật lí ở quanh ta: tàu lượn, xích đu, bập bênh."
    ],
    [
     "Never push the heavy pendulum. If you push it, you add energy and it can hit you.",
     "Không bao giờ đẩy con lắc nặng. Nếu đẩy, em thêm năng lượng và nó có thể đập vào em."
    ]
   ],
   "hoiGV": [
    [
     "How do you make a swing go higher?",
     "Làm sao cho xích đu lên cao hơn?",
     "Pump your legs or get a push – add energy (nhún chân hoặc được đẩy)."
    ],
    [
     "Where does a hydroelectric plant get its energy?",
     "Nhà máy thuỷ điện lấy năng lượng từ đâu?",
     "From the potential energy of water held high in the lake (thế năng của nước trên hồ)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one more example.",
     "Kể cho bạn bên cạnh thêm một ví dụ."
    ]
   ],
   "tu": [
    [
     "seesaw",
     "/ˈsiːsɔː/",
     "bập bênh"
    ],
    [
     "swing",
     "/swɪŋ/",
     "xích đu"
    ],
    [
     "hydroelectric",
     "/ˌhaɪdrəʊɪˈlektrɪk/",
     "thuỷ điện"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Liên hệ thực tế theo phẩm chất của Phụ lục I (bập bênh, tàu lượn siêu tốc). Trả lời câu hỏi khởi động ở slide 6. Có thể làm thử con lắc quả cầu nặng an toàn (giáo viên làm mẫu, đứng tựa lưng vào tường, chỉ thả không đẩy)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tàu lượn và viên bi",
    "en": "Period 2 · Activity 4. Application: roller coasters and rolling balls"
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
        "mechanical energy",
        "cơ năng"
       ],
       [
        "kinetic energy",
        "động năng"
       ],
       [
        "law of conservation of mechanical energy",
        "định luật bảo toàn cơ năng"
       ],
       [
        "under the action of gravity alone",
        "chỉ chịu tác dụng của trọng lực"
       ],
       [
        "reference level",
        "mốc thế năng"
       ],
       [
        "pendulum",
        "con lắc"
       ],
       [
        "friction",
        "ma sát"
       ],
       [
        "roller coaster",
        "tàu lượn siêu tốc"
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
     "What is mechanical energy?",
     "Cơ năng là gì?",
     "The sum of kinetic energy and potential energy (tổng động năng và thế năng)."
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
   "meo": "Thuật ngữ theo trang bài học; rà soát 13/12/2026: 5 cặp là từ khoá của bảng từ vựng (slide 4) – mechanical energy, law of conservation of mechanical energy, under the action of gravity alone, pendulum, roller coaster – để kiểm tra nhanh từ vựng cuối bài. Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: tàu lượn và viên bi",
    "en": "Period 2 · Activity 4. Application: roller coasters and rolling balls"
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
        "vi": "Cơ năng bằng tổng động năng và thế năng của vật.",
        "en": "Mechanical energy is the sum of kinetic and potential energy.",
        "dung": true,
        "giai": {
         "vi": "Đúng: W = W_đ + W_t.",
         "en": "True: W = E_k + E_p."
        }
       },
       {
        "vi": "Khi có lực ma sát, cơ năng của vật vẫn được bảo toàn.",
        "en": "With friction, mechanical energy is still conserved.",
        "dung": false,
        "giai": {
         "vi": "Sai. Cơ năng giảm, phần giảm thành nhiệt năng.",
         "en": "False. W goes down; the loss becomes thermal energy."
        }
       },
       {
        "vi": "Thả hai vật khác khối lượng từ cùng độ cao (không ma sát), tốc độ khi chạm đất bằng nhau.",
        "en": "Two objects of different masses dropped from the same height (no friction) hit the ground at the same speed.",
        "dung": true,
        "giai": {
         "vi": "Đúng: v = √(2gh), không chứa m.",
         "en": "True: v = √(2gh) has no m."
        }
       },
       {
        "vi": "Giá trị cơ năng không phụ thuộc cách chọn mốc thế năng.",
        "en": "The value of mechanical energy does not depend on the reference level.",
        "dung": false,
        "giai": {
         "vi": "Sai. Giá trị phụ thuộc mốc; độ biến thiên thì không.",
         "en": "False. The value depends on it; the change does not."
        }
       },
       {
        "vi": "Lực căng dây của con lắc đơn không sinh công.",
        "en": "The tension in a pendulum string does no work.",
        "dung": true,
        "giai": {
         "vi": "Đúng: luôn vuông góc với vận tốc.",
         "en": "True: it is always at right angles to the velocity."
        }
       },
       {
        "vi": "Khi vật đi lên, động năng và thế năng cùng tăng.",
        "en": "When an object goes up, both KE and PE go up.",
        "dung": false,
        "giai": {
         "vi": "Sai. Nếu chỉ có trọng lực: động năng giảm, thế năng tăng.",
         "en": "False. If only gravity acts: KE goes down and PE goes up."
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
    "vi": "Tiết 2 · HĐ4. Vận dụng: tàu lượn và viên bi",
    "en": "Period 2 · Activity 4. Application: roller coasters and rolling balls"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Cơ năng: **W = W_đ + W_t = ½mv² + mgh** (J).",
       "en": "Mechanical energy: **W = E_k + E_p = ½mv² + mgh** (J)."
      },
      {
       "vi": "Động năng và thế năng chuyển hoá qua lại (con lắc, vật ném lên, vật trượt trên máng).",
       "en": "KE and PE change into each other (pendulum, object thrown up, object on a track)."
      },
      {
       "vi": "Chỉ chịu tác dụng của trọng lực: **W = hằng số**; động năng tăng bao nhiêu thì thế năng giảm bấy nhiêu.",
       "en": "Only gravity acts: **W = constant**; KE goes up exactly as much as PE goes down."
      },
      {
       "vi": "Có ma sát, lực cản: **W₂ − W₁ = A_ms < 0**; phần cơ năng giảm thành nhiệt năng.",
       "en": "With friction or drag: **W₂ − W₁ = A_f < 0**; the lost mechanical energy becomes thermal energy."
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
       "vi": "Hoàn thành bảng tính mô hình lí tưởng và báo cáo nhóm trên Google Docs/Padlet (slide 16–17).",
       "en": "Finish the ideal-model spreadsheet and the group report in Google Docs or on Padlet (slides 16–17)."
      },
      {
       "vi": "Dự án “Xe thế năng”: làm slide trình bày quy trình chế tạo, số liệu và nhận xét về hao phí năng lượng.",
       "en": "The gravity-powered car project: make slides on how you built it, your data and comments on wasted energy."
      },
      {
       "vi": "Bài tập: con lắc dây 1 m, kéo lệch 60° rồi thả; g = 10 m/s². Tính tốc độ ở vị trí thấp nhất. (Đáp số: √10 ≈ 3,16 m/s)",
       "en": "Problem: a pendulum with a 1 m string is pulled 60° from the vertical and released; g = 10 m/s². Find its speed at the lowest point. (Answer: √10 ≈ 3.16 m/s)"
      },
      {
       "vi": "Đọc trước Bài 27. Hiệu suất.",
       "en": "Read Lesson 27. Efficiency."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Mechanical energy is kinetic energy plus potential energy.",
     "Cùng tổng kết. Cơ năng là động năng cộng thế năng."
    ],
    [
     "If only gravity acts, mechanical energy is conserved.",
     "Nếu chỉ có trọng lực, cơ năng được bảo toàn."
    ],
    [
     "Next lesson: efficiency. Thank you, class. See you next time!",
     "Bài sau: hiệu suất. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "When is mechanical energy conserved?",
     "Khi nào cơ năng được bảo toàn?",
     "When only gravity acts, or other forces do no work (chỉ có trọng lực hoặc lực khác không sinh công)."
    ],
    [
     "Where does the lost mechanical energy go when there is friction?",
     "Khi có ma sát, cơ năng mất đi đâu?",
     "It becomes thermal energy (thành nhiệt năng)."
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
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ]
   ],
   "meo": "Tóm tắt theo trang bài học. Bài về nhà đã tính lại: h = 1 · (1 − 0,5) = 0,5 m; v = √(2 · 10 · 0,5) = √10 ≈ 3,16 m/s. Trang bai/vl10-b26-co-nang-bao-toan và các đề de/vl10-bai26-* để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 27. Hiệu suất.",
      "en": "See you in Lesson 27. Efficiency."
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
