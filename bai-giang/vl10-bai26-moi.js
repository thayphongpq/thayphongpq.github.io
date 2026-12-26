/* Bài giảng song ngữ – Bài 26. Cơ năng và định luật bảo toàn cơ năng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai26.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng W = mgL(1 − cosθ₀), v ở vị trí thấp nhất = √(2gL(1 − cosθ₀)); L = 1,00 m, m = 200 g: θ₀ = 10°: W = 29,7 mJ, v = 0,545 m/s; 20°: 118,0 mJ, 1,086; 30°: 262,1 mJ, 1,619; 40°: 457,6 mJ, 2,139. Ở θ = 20° khi θ₀ = 30°: Wt = 118 mJ, Wđ = 144 mJ. AI dùng h = L: v = √(2·9,78·1) = 4,42 m/s (sai, đúng 1,62). Ví dụ rơi 5,0 m, g = 9,8: v ≈ 9,9 m/s. Ném lên 10 m/s: h = 100/19,6 ≈ 5,1 m.
   Bài cũ vl10-bai26 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai26-moi",
 "tomTat": "../#/bai/bai-26-co-nang-va-dinh-luat-bao-toan-co-nang",
 "tieuDe": {
  "vi": "Bài 26. Cơ năng và định luật bảo toàn cơ năng (khung Góc Lý Tin)",
  "en": "Lesson 26. Mechanical energy and the law of conservation of mechanical energy (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 25 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Quả nặng (chai nước) buộc dây treo lên khung; thước đo góc.",
     "en": "A weight (a water bottle) tied to a string hung from a frame; a protractor."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về năng lượng của con lắc; dự đoán.",
     "en": "Spark curiosity about a pendulum's energy; predict."
    },
    "noiDung": {
     "vi": "Video con lắc bowling; câu hỏi dự đoán.",
     "en": "Bowling-ball pendulum video; prediction question."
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
     "vi": "Đo cơ năng và tốc độ cực đại theo góc lệch; xét ảnh hưởng của khối lượng và lực cản.",
     "en": "Measure energy and top speed against starting angle; test mass and drag."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-co-nang; bảng số liệu.",
     "en": "Simulation vl10-co-nang; data table."
    },
    "sanPham": {
     "vi": "Bảng 4 góc lệch.",
     "en": "A table for 4 starting angles."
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
     "vi": "Tính W, v bằng bảng tính; đọc đồ thị Wđ, Wt, W theo thời gian.",
     "en": "Work out W and v in a spreadsheet; read the energy–time graphs."
    },
    "noiDung": {
     "vi": "Công thức W = mgL(1 − cosθ₀), v = √(2gh).",
     "en": "Formulas W = mgL(1 − cos θ₀), v = √(2gh)."
    },
    "sanPham": {
     "vi": "Bảng tính và kết luận.",
     "en": "Spreadsheet and conclusion."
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
     "vi": "Kiến thức: định luật bảo toàn cơ năng",
     "en": "Explain: conservation of mechanical energy"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định luật bảo toàn cơ năng song ngữ; giải ví dụ.",
     "en": "State the law in both languages; solve an example."
    },
    "noiDung": {
     "vi": "W = Wđ + Wt không đổi khi chỉ có trọng lực sinh công; ví dụ vật rơi 5 m.",
     "en": "W = KE + PE is constant when only gravity does work; the 5 m example."
    },
    "sanPham": {
     "vi": "Vở ghi, lời giải.",
     "en": "Notes and solution."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI lấy h = L.",
     "en": "Question an AI solution that takes h = L."
    },
    "noiDung": {
     "vi": "Lời giải AI và mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, đáp số đúng 1,62 m/s.",
     "en": "The mistake named and the right answer 1.62 m/s."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào tàu lượn, búa máy; củng cố từ vựng.",
     "en": "Practise and apply to roller coasters and pile drivers; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, real-life examples, card game, exit ticket."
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
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Con lắc bowling thật → đo năng lượng của con lắc trên mô phỏng → tự rút ra định luật bảo toàn cơ năng → kiểm chứng, phản biện cùng AI",
      "en": "A real bowling-ball pendulum → measure the pendulum's energy on the simulation → find the conservation law yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết (90 phút)",
      "en": "Time: 2 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Would you stand still while a bowling ball swings back towards your face?",
     "Chào cả lớp. Các em có dám đứng yên khi quả bóng bowling đung đưa quay về phía mặt mình không?"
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
     "mechanical energy",
     "/mɪˈkænɪkl ˈenədʒi/",
     "cơ năng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-co-nang (con lắc đơn giải θ'' = −(g/L)sinθ không gần đúng góc nhỏ, g = 9,78 m/s², mốc thế năng ở vị trí thấp nhất; có thể bật lực cản). Bài cũ (vl10-bai26) vẫn giữ để so sánh."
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
       "vi": "**Mô tả** sự chuyển hoá giữa động năng và thế năng trọng trường.",
       "en": "**Describe** how kinetic and gravitational potential energy change into each other."
      },
      {
       "vi": "**Đo cơ năng của con lắc trên mô phỏng** ở các góc lệch, tính tốc độ ở vị trí thấp nhất bằng bảng tính.",
       "en": "**Measure the pendulum's energy on the simulation** at several angles and work out the speed at the lowest point in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật bảo toàn cơ năng và điều kiện áp dụng.",
       "en": "**State the law of conservation of mechanical energy** and when it applies, in Vietnamese and in English."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, kiểm chứng trên mô phỏng.",
       "en": "**Judge an AI solution**: find the mistake and check it on the simulation."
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
         "vi": "Xem con lắc bowling thật; dự đoán",
         "en": "Watch a real bowling-ball pendulum; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo W và v trên mô phỏng",
         "en": "Measure W and v on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: W, v, đồ thị năng lượng",
         "en": "Spreadsheet: W, v, energy graphs"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Bảo toàn cơ năng song ngữ",
         "en": "Conservation of energy in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa lời giải sai của AI",
         "en": "Correct an AI solution"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, tàu lượn, búa máy",
         "en": "Practice test with solutions on the site, roller coasters, pile drivers"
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
         "vi": "mechanical energy",
         "en": "mechanical energy"
        },
        {
         "vi": "/mɪˈkænɪkl ˈenədʒi/",
         "en": "/mɪˈkænɪkl ˈenədʒi/"
        },
        {
         "vi": "cơ năng",
         "en": "cơ năng"
        }
       ],
       [
        {
         "vi": "to convert into one another / interconvert",
         "en": "to convert into one another / interconvert"
        },
        {
         "vi": "/kənˈvɜːt ˈɪntə wʌn əˈnʌðə(r)/ · /ˌɪntəkənˈvɜːt/",
         "en": "/kənˈvɜːt ˈɪntə wʌn əˈnʌðə(r)/ · /ˌɪntəkənˈvɜːt/"
        },
        {
         "vi": "chuyển hoá qua lại lẫn nhau",
         "en": "chuyển hoá qua lại lẫn nhau"
        }
       ],
       [
        {
         "vi": "law of conservation of mechanical energy",
         "en": "law of conservation of mechanical energy"
        },
        {
         "vi": "/lɔː əv ˌkɒnsəˈveɪʃn əv mɪˈkænɪkl ˈenədʒi/",
         "en": "/lɔː əv ˌkɒnsəˈveɪʃn əv mɪˈkænɪkl ˈenədʒi/"
        },
        {
         "vi": "định luật bảo toàn cơ năng",
         "en": "định luật bảo toàn cơ năng"
        }
       ],
       [
        {
         "vi": "under the action of gravity alone",
         "en": "under the action of gravity alone"
        },
        {
         "vi": "/ˈʌndə ði ˈækʃn əv ˈɡrævəti əˈləʊn/",
         "en": "/ˈʌndə ði ˈækʃn əv ˈɡrævəti əˈləʊn/"
        },
        {
         "vi": "chỉ chịu tác dụng của trọng lực",
         "en": "chỉ chịu tác dụng của trọng lực"
        }
       ],
       [
        {
         "vi": "pendulum",
         "en": "pendulum"
        },
        {
         "vi": "/ˈpendjələm/",
         "en": "/ˈpendjələm/"
        },
        {
         "vi": "con lắc",
         "en": "con lắc"
        }
       ],
       [
        {
         "vi": "pile driver / ram",
         "en": "pile driver / ram"
        },
        {
         "vi": "/ˈpaɪl ˌdraɪvə(r)/ · /ræm/",
         "en": "/ˈpaɪl ˌdraɪvə(r)/ · /ræm/"
        },
        {
         "vi": "búa máy / quả nặng của máy đóng cọc",
         "en": "búa máy / quả nặng của máy đóng cọc"
        }
       ],
       [
        {
         "vi": "roller coaster",
         "en": "roller coaster"
        },
        {
         "vi": "/ˈrəʊlə ˌkəʊstə(r)/",
         "en": "/ˈrəʊlə ˌkəʊstə(r)/"
        },
        {
         "vi": "tàu lượn siêu tốc",
         "en": "tàu lượn siêu tốc"
        }
       ],
       [
        {
         "vi": "to swing",
         "en": "to swing"
        },
        {
         "vi": "/swɪŋ/",
         "en": "/swɪŋ/"
        },
        {
         "vi": "dao động, đung đưa",
         "en": "dao động, đung đưa"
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
     "mechanical energy",
     "/mɪˈkænɪkl ˈenədʒi/",
     "cơ năng"
    ],
    [
     "to convert into one another / interconvert",
     "/kənˈvɜːt ˈɪntə wʌn əˈnʌðə(r)/ · /ˌɪntəkənˈvɜːt/",
     "chuyển hoá qua lại lẫn nhau"
    ],
    [
     "law of conservation of mechanical energy",
     "/lɔː əv ˌkɒnsəˈveɪʃn əv mɪˈkænɪkl ˈenədʒi/",
     "định luật bảo toàn cơ năng"
    ],
    [
     "under the action of gravity alone",
     "/ˈʌndə ði ˈækʃn əv ˈɡrævəti əˈləʊn/",
     "chỉ chịu tác dụng của trọng lực"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: con lắc quả bóng bowling",
    "en": "Real experiment: the bowling-ball pendulum"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Con lắc quả bowling thả sát mũi",
       "en": "A bowling-ball pendulum released at the nose"
      },
      "yt": "zBcqS9mDifk",
      "nguon": "YouTube – University of Wisconsin Press (Physics Demonstrations), miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Người làm thí nghiệm thả quả bóng sát mũi rồi đứng yên.",
        "en": "The demonstrator releases the ball touching their nose and stands still."
       },
       {
        "vi": "Quả bóng quay lại có chạm mũi không? Vì sao?",
        "en": "Does the ball hit the nose on its way back? Why?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Quả bóng quay lại không chạm mũi vì",
       "en": "The ball does not hit the nose on its way back because"
      },
      "chon": [
       {
        "vi": "cơ năng không tăng, một phần còn mất do lực cản.",
        "en": "its mechanical energy cannot increase, and some is lost to drag."
       },
       {
        "vi": "dây bị co lại.",
        "en": "the string shrinks."
       },
       {
        "vi": "Trái Đất hút yếu đi.",
        "en": "gravity gets weaker."
       },
       {
        "vi": "quả bóng nhẹ đi.",
        "en": "the ball gets lighter."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bóng không thể lên cao hơn điểm thả vì không có thêm năng lượng. Hôm nay ta đo cơ năng của con lắc.",
       "en": "The ball cannot rise above its release point without extra energy. Today we measure a pendulum's energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Would you trust physics enough to stand still?",
     "Các em có đủ tin vật lí để đứng yên không?"
    ]
   ],
   "meo": "Làm thật an toàn với chai nước treo dây, thả từ cằm của chính GV; tuyệt đối không đẩy thêm khi thả."
  },
  {
   "phut": 3,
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
      "vi": "Thay quả nặng 200 g bằng quả 400 g, giữ nguyên chiều dài dây và góc thả. Tốc độ ở vị trí thấp nhất",
      "en": "Replace the 200 g bob with a 400 g bob, same string length and starting angle. The speed at the lowest point"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. không đổi.",
       "en": "B. stays the same."
      },
      {
       "vi": "C. giảm một nửa.",
       "en": "C. halves."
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
   "meo": "Đáp án B: m bị triệt tiêu trong mgh = mv²/2."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo năng lượng của con lắc trên mô phỏng",
    "en": "Measure the pendulum's energy on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Bảo toàn cơ năng – con lắc đơn (mô phỏng của Góc Lý Tin)",
       "en": "Conservation of mechanical energy – simple pendulum (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-co-nang.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
   "giang": [
    [
     "Watch the three energy bars as the bob swings.",
     "Các em xem ba cột năng lượng khi quả nặng đung đưa."
    ]
   ],
   "lenh": [
    [
     "Record W and v for four angles.",
     "Ghi W và v cho bốn góc."
    ]
   ],
   "meo": "Mô phỏng giải phương trình chính xác, không dùng gần đúng góc nhỏ."
  },
  {
   "phut": 5,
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
        "vi": "θ₀ (°)",
        "en": "θ₀ (°)"
       },
       {
        "vi": "h = L(1 − cosθ₀) (m)",
        "en": "h = L(1 − cosθ₀) (m)"
       },
       {
        "vi": "W (mJ)",
        "en": "W (mJ)"
       },
       {
        "vi": "v lớn nhất (m/s)",
        "en": "top v (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "0,015",
         "en": "0.015"
        },
        {
         "vi": "29,7",
         "en": "29.7"
        },
        {
         "vi": "0,545",
         "en": "0.545"
        }
       ],
       [
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "0,060",
         "en": "0.060"
        },
        {
         "vi": "118,0",
         "en": "118.0"
        },
        {
         "vi": "1,086",
         "en": "1.086"
        }
       ],
       [
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "0,134",
         "en": "0.134"
        },
        {
         "vi": "262,1",
         "en": "262.1"
        },
        {
         "vi": "1,619",
         "en": "1.619"
        }
       ],
       [
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "0,234",
         "en": "0.234"
        },
        {
         "vi": "457,6",
         "en": "457.6"
        },
        {
         "vi": "2,139",
         "en": "2.139"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu với L = 1,00 m, m = 200 g, không lực cản. Khi m = 400 g, θ₀ = 30°: W gấp đôi (524 mJ) nhưng v vẫn 1,619 m/s.",
      "en": "Sample readings with L = 1.00 m, m = 200 g, no drag. With m = 400 g, θ₀ = 30°: W doubles (524 mJ) but v is still 1.619 m/s."
     }
    }
   ],
   "giang": [
    [
     "The mass changes the energy, but not the speed.",
     "Khối lượng làm đổi năng lượng nhưng không đổi tốc độ."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Kiểm chứng bằng bảng tính",
    "en": "Check with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập θ₀, W, v. Thêm cột h = 1*(1-COS(RADIANS(θ₀))), cột mgh = 0,2*9,78*h và cột mv²/2.",
       "en": "Enter θ₀, W and v. Add columns h = 1*(1-COS(RADIANS(θ₀))), mgh = 0.2*9.78*h and mv²/2."
      },
      {
       "vi": "So sánh ba cột W, mgh và mv²/2.",
       "en": "Compare the columns W, mgh and mv²/2."
      },
      {
       "vi": "Đọc đồ thị năng lượng theo thời gian trên mô phỏng: đường W nằm ngang hay dốc?",
       "en": "Read the energy–time graph on the simulation: is the W line flat or sloping?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bật lực cản, sau 10 s cơ năng còn khoảng 80 %. Phần mất đi đã",
       "en": "With drag, after 10 s about 80 % of the energy is left. The lost part has"
      },
      "chon": [
       {
        "vi": "chuyển thành nhiệt năng của không khí và quả nặng.",
        "en": "turned into thermal energy of the air and the bob."
       },
       {
        "vi": "biến mất hoàn toàn.",
        "en": "vanished completely."
       },
       {
        "vi": "chuyển thành khối lượng.",
        "en": "turned into mass."
       },
       {
        "vi": "trở lại dây treo.",
        "en": "gone back into the string."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Năng lượng không mất đi, chỉ chuyển thành dạng khác; cơ năng chỉ bảo toàn khi không có lực cản, ma sát.",
       "en": "Energy is not destroyed, only changed into other forms; mechanical energy is conserved only without drag or friction."
      }
     }
    }
   ],
   "giang": [
    [
     "The three columns are equal: W equals m g h equals one half m v squared.",
     "Ba cột bằng nhau: W = mgh = mv²/2."
    ]
   ],
   "meo": "Năng lực số: hàm COS, RADIANS, so sánh cột."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật bảo toàn cơ năng",
    "en": "Conservation of mechanical energy"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Cơ năng W = Wđ + Wt = mv²/2 + mgh.",
       "en": "Mechanical energy W = KE + PE = mv²/2 + mgh."
      },
      {
       "vi": "Khi vật chỉ chịu tác dụng của trọng lực (hoặc các lực khác không sinh công), cơ năng được bảo toàn: động năng và thế năng chuyển hoá qua lại.",
       "en": "When only gravity does work on an object, its mechanical energy is conserved: kinetic and potential energy change into each other."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Vị trí cao nhất: Wt lớn nhất, Wđ nhỏ nhất. Vị trí thấp nhất: Wđ lớn nhất.",
       "en": "Highest point: PE largest, KE smallest. Lowest point: KE largest."
      },
      {
       "vi": "Từ mgh = mv²/2 suy ra v = √(2gh), không phụ thuộc khối lượng.",
       "en": "From mgh = mv²/2, v = √(2gh), independent of mass."
      },
      {
       "vi": "Có ma sát, lực cản: cơ năng giảm, chuyển thành nhiệt năng.",
       "en": "With friction or drag, mechanical energy falls and turns into thermal energy."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Mechanical energy is conserved when only gravity does work.",
     "Cơ năng bảo toàn khi chỉ có trọng lực sinh công."
    ]
   ],
   "lenh": [
    [
     "Say the law in English with your partner.",
     "Nói định luật bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 5,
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
      "vi": "Thả một vật từ độ cao 5,0 m (bỏ qua lực cản, g = 9,8 m/s²). Tính tốc độ khi chạm đất.",
      "en": "An object is dropped from 5.0 m (no drag, g = 9.8 m/s²). Find its landing speed."
     }
    },
    {
     "ds": [
      {
       "vi": "Mốc thế năng ở mặt đất. Lúc thả: W = mgh. Lúc chạm đất: W = mv²/2.",
       "en": "Zero PE at the ground. At release: W = mgh. At landing: W = mv²/2."
      },
      {
       "vi": "mgh = mv²/2 → v = √(2gh) = √(2 · 9,8 · 5,0) ≈ 9,9 m/s.",
       "en": "mgh = mv²/2 → v = √(2gh) = √(2 × 9.8 × 5.0) ≈ 9.9 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Choose the zero level first.",
     "Chọn mốc thế năng trước."
    ]
   ]
  },
  {
   "phut": 7,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate with AI",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời giải này của AI đúng hay sai?",
    "en": "Is this AI solution right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đề: con lắc dây dài 1,0 m, thả từ góc 30°. Tìm tốc độ ở vị trí thấp nhất. Chatbot: “Độ cao h = L = 1,0 m nên v = √(2gh) = √(2 · 9,78 · 1,0) ≈ 4,4 m/s.”",
      "en": "Problem: a 1.0 m pendulum released from 30°. Find the speed at the lowest point. A chatbot: “The height h = L = 1.0 m, so v = √(2gh) = √(2 × 9.78 × 1.0) ≈ 4.4 m/s.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lỗi của AI là gì?",
       "en": "What is the AI's mistake?"
      },
      "chon": [
       {
        "vi": "Lấy h = L thay vì h = L(1 − cos 30°) ≈ 0,134 m.",
        "en": "It took h = L instead of h = L(1 − cos 30°) ≈ 0.134 m."
       },
       {
        "vi": "Dùng sai công thức v = √(2gh).",
        "en": "It used v = √(2gh) wrongly."
       },
       {
        "vi": "Quên khối lượng.",
        "en": "It forgot the mass."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "h là độ cao quả nặng hạ xuống, không phải chiều dài dây. Đúng: v = √(2 · 9,78 · 0,134) ≈ 1,62 m/s, khớp số đo mô phỏng.",
       "en": "h is how far the bob drops, not the string length. Correct: v = √(2 × 9.78 × 0.134) ≈ 1.62 m/s, matching the simulation."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: vẽ hình con lắc, đánh dấu h; viết câu lệnh yêu cầu AI vẽ hình mô tả trước khi tính.",
      "en": "Task: sketch the pendulum and mark h; write a prompt asking the AI to describe a diagram before calculating."
     }
    }
   ],
   "giang": [
    [
     "Draw a diagram before you calculate.",
     "Vẽ hình trước khi tính."
    ]
   ],
   "meo": "AI: kiểm chứng bằng mô phỏng."
  },
  {
   "phut": 6,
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
       "vi": "Ném một quả bóng thẳng đứng lên với tốc độ 10 m/s (g = 9,8 m/s², bỏ qua lực cản). Độ cao cực đại khoảng",
       "en": "A ball is thrown straight up at 10 m/s (g = 9.8 m/s², no drag). Its maximum height is about"
      },
      "chon": [
       {
        "vi": "5,1 m.",
        "en": "5.1 m."
       },
       {
        "vi": "10 m.",
        "en": "10 m."
       },
       {
        "vi": "1,0 m.",
        "en": "1.0 m."
       },
       {
        "vi": "98 m.",
        "en": "98 m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "mv²/2 = mgh → h = v²/(2g) = 100/19,6 ≈ 5,1 m.",
       "en": "mv²/2 = mgh → h = v²/(2g) = 100/19.6 ≈ 5.1 m."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Con lắc không lực cản đi từ vị trí cao nhất xuống vị trí thấp nhất. Phát biểu đúng là",
       "en": "A pendulum without drag swings from its highest to its lowest point. Which is true?"
      },
      "chon": [
       {
        "vi": "Wt giảm, Wđ tăng, W không đổi.",
        "en": "PE falls, KE rises, W stays the same."
       },
       {
        "vi": "Wt và Wđ cùng tăng.",
        "en": "PE and KE both rise."
       },
       {
        "vi": "W giảm.",
        "en": "W falls."
       },
       {
        "vi": "Wđ không đổi.",
        "en": "KE stays the same."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Thế năng chuyển dần thành động năng, tổng không đổi.",
       "en": "Potential energy turns into kinetic energy; the total stays the same."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 26 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 26 practice test with solutions on Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try these two questions on your own first.",
     "Các em tự làm hai câu này trước."
    ]
   ]
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Tàu lượn siêu tốc và búa máy",
    "en": "Roller coasters and pile drivers"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tàu lượn: đỉnh dốc đầu tiên cao nhất vì sau đó tàu không có động cơ kéo; mỗi đỉnh sau phải thấp hơn do ma sát.",
       "en": "Roller coaster: the first hill is the highest because the cars are not pulled after it; every later hill must be lower because of friction."
      },
      {
       "vi": "Búa máy đóng cọc: kéo quả nặng lên cao để tích thế năng, thả xuống chuyển thành động năng đóng cọc.",
       "en": "Pile driver: lifting the ram stores potential energy, which becomes kinetic energy that drives the pile."
      },
      {
       "vi": "Thuỷ điện: thế năng của nước trên hồ chuyển thành động năng làm quay tua-bin.",
       "en": "Hydropower: the potential energy of water in the reservoir becomes kinetic energy that turns the turbines."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao đỉnh dốc thứ hai của tàu lượn luôn thấp hơn đỉnh thứ nhất?",
      "en": "Discuss: why is a roller coaster's second hill always lower than the first?"
     }
    }
   ],
   "giang": [
    [
     "Energy is changed from one form to another.",
     "Năng lượng chuyển từ dạng này sang dạng khác."
    ]
   ]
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
        "mechanical energy",
        "cơ năng"
       ],
       [
        "to convert into one another / interconvert",
        "chuyển hoá qua lại lẫn nhau"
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
        "pendulum",
        "con lắc"
       ],
       [
        "pile driver / ram",
        "búa máy / quả nặng của máy đóng cọc"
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
       "vi": "Viết định luật bảo toàn cơ năng bằng tiếng Anh.",
       "en": "Write the law of conservation of mechanical energy in English."
      },
      {
       "vi": "Khi nào cơ năng không bảo toàn?",
       "en": "When is mechanical energy not conserved?"
      },
      {
       "vi": "Vật rơi tự do từ 20 m (g = 10 m/s²). Tốc độ chạm đất?",
       "en": "An object falls freely from 20 m (g = 10 m/s²). Landing speed?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: v = √(2 · 10 · 20) = 20 m/s.",
      "en": "Answer to question 3: v = √(2 × 10 × 20) = 20 m/s."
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
      "vi": "Bài sau: hiệu suất. Về nhà làm đề tự luyện Bài 26 trên Góc Lý Tin.",
      "en": "Next lesson: efficiency. At home, do the Lesson 26 practice test on Góc Lý Tin."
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
