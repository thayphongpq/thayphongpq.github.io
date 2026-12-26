/* Bài giảng song ngữ – Bài 5. Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai05.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: ω = √(k/m); W = ½kA². k = 40 N/m, m = 0,4 kg: ω = 10 rad/s, T ≈ 0,63 s; A = 5 cm → W = 50 mJ, v_max = 0,5 m/s; x = 0 → Wđ = 50, Wt = 0; x = 2,5 cm → Wt = 12,5, Wđ = 37,5 mJ; x ≈ 3,54 cm (A/√2) → Wđ = Wt = 25 mJ; x = 5 cm → Wđ = 0, Wt = 50 mJ. A = 10 cm → W = 200 mJ. AI sai: tại x = A/2 thì Wđ = Wt.
   Bài cũ vl11-bai05 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai05-moi",
 "tomTat": "../#/bai/bai-5-dong-nang-the-nang-su-chuyen-hoa-nang-luong-trong-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 5. Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà (khung Góc Lý Tin)",
  "en": "Lesson 5. Kinetic energy. Potential energy. Energy transfer in simple harmonic motion (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 5–6 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Lò xo (hoặc dây chun) treo một quả nặng nhỏ, thước đo.",
     "en": "A spring (or rubber band) with a small mass and a ruler."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần phiếu bài tập tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm làm infographic tiếng Anh “Energy in SHM” (năng lực số 3.1.NC1a) và trình bày 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4) and part of the English worksheet, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – groups make an English infographic “Energy in SHM” (digital skill 3.1.NC1a) and give a 2-minute talk. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 5, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "kinetic energy",
     "am": "/kɪˈnetɪk ˈenədʒi/",
     "nghia": "động năng",
     "cau": "The kinetic energy is maximum as the object passes through the equilibrium position."
    },
    {
     "tu": "potential energy",
     "am": "/pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng",
     "cau": "As the object moves away from equilibrium, its potential energy increases."
    },
    {
     "tu": "gravitational potential energy",
     "am": "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng trọng trường",
     "cau": "The pendulum has maximum gravitational potential energy at its highest point."
    },
    {
     "tu": "elastic potential energy",
     "am": "/ɪˈlæstɪk pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng đàn hồi",
     "cau": "The spring stores elastic potential energy when it is compressed."
    },
    {
     "tu": "mechanical energy",
     "am": "/məˈkænɪkl ˈenədʒi/",
     "nghia": "cơ năng",
     "cau": "The mechanical energy remains constant in the absence of friction."
    },
    {
     "tu": "simple pendulum",
     "am": "/ˈsɪmpl ˈpendjələm/",
     "nghia": "con lắc đơn",
     "cau": "A simple pendulum undergoes approximately simple harmonic motion for small angles."
    },
    {
     "tu": "spring–mass system (spring pendulum)",
     "am": "/sprɪŋ mæs ˈsɪstəm/",
     "nghia": "con lắc lò xo",
     "cau": "The spring–mass system oscillates with a period that depends on the mass and spring constant."
    },
    {
     "tu": "reference point",
     "am": "/ˈrefrəns pɔɪnt/",
     "nghia": "gốc thế năng",
     "cau": "The floor is chosen as the reference point for gravitational potential energy."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả sự thay đổi",
       "en": "Describing changes"
      },
      "mau": [
       "As the object moves towards the equilibrium position, its kinetic energy increases and its potential energy decreases.",
       "At the extreme positions, the kinetic energy is zero."
      ]
     },
     {
      "chucNang": {
       "vi": "Phát biểu sự bảo toàn",
       "en": "Stating a conservation law"
      },
      "mau": [
       "The mechanical energy remains constant in the absence of friction.",
       "Kinetic energy is transferred into potential energy and back again."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc và dùng công thức",
       "en": "Reading and using formulas"
      },
      "mau": [
       "W equals one half m omega squared A squared.",
       "The energy is proportional to the square of the amplitude."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The mechanical energy is … joules.",
       "When the amplitude doubles, the energy becomes four times larger."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả đồ thị năng lượng theo li độ và theo thời gian, đọc công thức, giải thích mô phỏng PhET, trình bày bài vận dụng, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the energy graphs against displacement and time, read formulas, explain the PhET simulation, present the problems, play the crossword, the mystery boxes and the matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Động năng Wđ = ½mv² = ½mω²(A² − x²); thế năng Wt = ½mω²x²; cơ năng W = ½mω²A² bảo toàn; Wđ, Wt biến thiên với chu kì T/2; cơ năng con lắc lò xo (½kA², T = 2π√(m/k)) và con lắc đơn (T = 2π√(l/g) khi α nhỏ).",
     "en": "Kinetic energy Wd = ½mv² = ½mω²(A² − x²); potential energy Wt = ½mω²x²; mechanical energy W = ½mω²A² is conserved; Wd and Wt vary with period T/2; energy of a spring–mass system (½kA², T = 2π√(m/k)) and of a simple pendulum (T = 2π√(l/g) for small angles)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả đồ thị, giải thích sự chuyển hoá năng lượng trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe graphs and explain energy transfer in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ công thức v, x suy ra Wđ, Wt; đọc và so sánh đồ thị; suy luận bảo toàn cơ năng; đánh giá độ tin cậy của mô phỏng so với lí thuyết; vận dụng giải bài toán nhiều bước (Wđ = nWt).",
     "en": "Derive Wd and Wt from the equations for v and x; read and compare graphs; reason about conservation of energy; judge how reliable a simulation is compared with theory; solve multi-step problems (Wd = nWt)."
    },
    "culture": {
     "vi": "Xích đu, đồng hồ quả lắc, giảm xóc xe máy; tàu thuyền dập dềnh trên sóng ở Phú Quốc; nhà khoa học Christiaan Huygens chế tạo đồng hồ quả lắc (1656).",
     "en": "Swings, pendulum clocks, motorbike suspension; boats rocking on the waves in Phu Quoc; Christiaan Huygens built the first pendulum clock (1656)."
    }
   },
   "phieu": {
    "tomTat": [
     "For an object of mass m in simple harmonic motion with angular frequency ω and amplitude A, at displacement x: the kinetic energy is Wd = ½mv² = ½mω²(A² − x²).",
     "The potential energy of the oscillator (reference point at the equilibrium position) is Wt = ½mω²x²; for a spring–mass system Wt = ½kx².",
     "The total mechanical energy W = Wd + Wt = ½mω²A² = ½kA² stays constant in the absence of friction. Kinetic and potential energy change into each other with period T/2."
    ],
    "viDu": {
     "de": "A spring–mass system consists of a spring with spring constant 80 N/m and a mass of 0.20 kg. The mass oscillates with an amplitude of 5.0 cm. (a) Calculate the total mechanical energy of the oscillator. (b) Determine the kinetic energy and the elastic potential energy when the displacement is 3.0 cm.",
     "buoc": [
      "Step 1 – List the data in SI units: k = 80 N/m, m = 0.20 kg, A = 5.0 cm = 0.050 m, x = 3.0 cm = 0.030 m.",
      "Step 2 – Write the formulas: W = ½kA²; Wt = ½kx²; Wd = W − Wt (conservation of mechanical energy).",
      "Step 3 – Substitute and conclude: W = ½ × 80 × 0.050² = 0.10 J; Wt = ½ × 80 × 0.030² = 0.036 J; Wd = 0.10 − 0.036 = 0.064 J."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The mechanical energy of an object in simple harmonic motion",
      "chon": [
       "varies with a period equal to half the period of the oscillation.",
       "doubles when the amplitude doubles.",
       "is equal to the kinetic energy of the object at the equilibrium position.",
       "varies with a period equal to the period of the oscillation."
      ],
      "dung": 2,
      "dap": "C. At the equilibrium position Wt = 0, so W = Wd max. The mechanical energy is constant (A, D wrong) and is proportional to A², so it becomes 4 times larger when A doubles (B wrong)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "kinetic energy",
        "động năng"
       ],
       [
        "elastic potential energy",
        "thế năng đàn hồi"
       ],
       [
        "mechanical energy",
        "cơ năng"
       ],
       [
        "simple pendulum",
        "con lắc đơn"
       ],
       [
        "reference point",
        "gốc thế năng"
       ]
      ],
      "dap": "1 – động năng; 2 – thế năng đàn hồi; 3 – cơ năng; 4 – con lắc đơn; 5 – gốc thế năng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: At the equilibrium position the ______ energy is maximum and the potential energy is ______. The mechanical energy remains ______ in the absence of friction.",
      "dap": "kinetic; zero; constant."
     },
     {
      "loai": "tinh",
      "de": "A simple pendulum oscillates with an amplitude of 8.0 cm. The total mechanical energy of the pendulum is 0.032 J. (a) Determine the potential energy and the kinetic energy when the displacement is 4.0 cm. (b) At what displacement are the kinetic energy and the potential energy equal? (c) Determine the ratio of kinetic energy to potential energy when the displacement is 2.0 cm.",
      "dap": "Wt is proportional to x²: Wt = W·x²/A². (a) Wt = 0.032 × (4/8)² = 0.008 J; Wd = 0.032 − 0.008 = 0.024 J. (b) Wd = Wt = W/2 → x = ±A/√2 = ±5.66 cm. (c) Wt = W/16, Wd = 15W/16 → Wd : Wt = 15."
     },
     {
      "loai": "tinh",
      "de": "A spring–mass system consists of a spring with spring constant 50 N/m and a mass of 0.50 kg oscillating with an amplitude of 6.0 cm. (a) Determine the displacement of the mass when its kinetic energy is twice its elastic potential energy. (b) Determine the speed of the mass as it passes through the equilibrium position. (c) Calculate the elastic potential energy when the displacement is 3.0 cm.",
      "dap": "(a) W = Wd + Wt = 3Wt → x = ±A/√3 = ±3.46 cm. (b) ω = √(k/m) = √(50/0.50) = 10 rad/s; vmax = ωA = 10 × 0.060 = 0.60 m/s. (c) Wt = ½ × 50 × 0.030² = 0.0225 J."
     },
     {
      "loai": "dungSai",
      "de": "An object oscillates with amplitude A and period T = 2 s.",
      "y": [
       {
        "en": "Its kinetic energy varies with a period of 1 s.",
        "dung": true
       },
       {
        "en": "Its potential energy is maximum at the equilibrium position.",
        "dung": false
       },
       {
        "en": "At x = A/2 the potential energy is one quarter of the mechanical energy.",
        "dung": true
       },
       {
        "en": "If the amplitude doubles, the mechanical energy doubles.",
        "dung": false
       }
      ],
      "dap": "a True: Wd and Wt vary with period T/2 = 1 s. b False: Wt is zero at equilibrium and maximum at the extreme positions. c True: Wt = W·(1/2)² = W/4. d False: W is proportional to A², so it becomes 4 times larger."
     },
     {
      "loai": "giaiThich",
      "de": "Explain, using energy, why a child on a swing moves fastest at the lowest point and stops for a moment at the highest point.",
      "dap": "At the highest point all the mechanical energy is gravitational potential energy and the kinetic energy is zero, so the child stops for a moment. As the swing goes down, potential energy changes into kinetic energy; at the lowest point the potential energy is minimum (reference point), so the kinetic energy and the speed are maximum."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 5, Lesson 5, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ dạng ví dụ mẫu và 3 câu hỏi của tài liệu (câu 2 về đồ thị v – t chính là Vận dụng 1 SGK, làm trên slide 15); số liệu trong tài liệu bị mất khi đọc nên tự đặt số và đã tính lại (0,10 J; 0,036 J; 0,064 J; 0,008 J; 0,024 J; 5,66 cm; 15; 3,46 cm; 0,60 m/s; 0,0225 J). Thêm câu chọn (Câu 1 trắc nghiệm của PPT), nối cột, điền khuyết, đúng/sai và câu giải thích."
   },
   "docCongThuc": [
    [
     "Wđ = ½mv²",
     "W d equals one half m v squared",
     "Kinetic energy of the oscillating object."
    ],
    [
     "Wt = ½mω²x²",
     "W t equals one half m omega squared x squared",
     "Potential energy at displacement x (reference point at equilibrium)."
    ],
    [
     "W = ½mω²A² = ½kA²",
     "W equals one half m omega squared A squared, equals one half k A squared",
     "The total mechanical energy is constant and proportional to the square of the amplitude."
    ],
    [
     "T = 2π√(m/k)",
     "T equals two pi root m over k",
     "Period of a spring–mass system."
    ],
    [
     "T = 2π√(l/g)",
     "T equals two pi root l over g",
     "Period of a simple pendulum for small angles (α ≤ 10°)."
    ],
    [
     "Wđ = 3Wt",
     "W d equals three times W t",
     "Then W = 4Wt, so x = ±A/2."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết đúng biểu thức Wđ, Wt, W của vật dao động điều hoà; chỉ ra vị trí Wđ, Wt cực đại, bằng 0.",
      "en": "Writes Wd, Wt and W correctly; says where Wd and Wt are maximum and zero."
     },
     {
      "vi": "Đọc đồ thị năng lượng theo li độ và theo thời gian, mô tả sự chuyển hoá; nêu được chu kì của Wđ, Wt là T/2.",
      "en": "Reads the energy graphs against displacement and time, describes the transfer; states that Wd and Wt have period T/2."
     },
     {
      "vi": "Vận dụng bảo toàn cơ năng, công thức chu kì con lắc lò xo, con lắc đơn giải bài tập, có đơn vị.",
      "en": "Uses conservation of energy and the period formulas of the spring–mass system and the simple pendulum to solve problems with units."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: kinetic energy, potential energy, mechanical energy, simple pendulum, spring–mass system, reference point.",
      "en": "Uses the key words correctly: kinetic energy, potential energy, mechanical energy, simple pendulum, spring–mass system, reference point."
     },
     {
      "vi": "Mô tả sự thay đổi bằng “increases/decreases”, “is transferred into”; đọc công thức “W equals one half k A squared”.",
      "en": "Describes changes with “increases/decreases”, “is transferred into”; reads “W equals one half k A squared”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Ở vị trí nào động năng của vật dao động điều hoà cực đại? Trả lời bằng tiếng Anh.",
      "en": "Where is the kinetic energy of an object in SHM maximum? Answer in English."
     },
     {
      "vi": "Con lắc lò xo k = 100 N/m dao động với biên độ 4 cm. Tính cơ năng. (Đáp số: 0,08 J)",
      "en": "A spring–mass system with k = 100 N/m oscillates with an amplitude of 4 cm. Find its mechanical energy. (Answer: 0.08 J)"
     },
     {
      "vi": "Viết nghĩa của reference point và elastic potential energy.",
      "en": "Give the meaning of reference point and elastic potential energy."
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
     "vi": "Quan sát vật dao động; dự đoán chỗ nhanh nhất, chỗ dừng.",
     "en": "Watch an oscillating mass; predict where it is fastest and where it stops."
    },
    "noiDung": {
     "vi": "Lò xo và quả nặng tại lớp; câu dự đoán.",
     "en": "A spring and mass in class; prediction question."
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
     "vi": "Ghi x, v, Wđ, Wt tại nhiều thời điểm.",
     "en": "Record x, v, Ek and Ep at several moments."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-nang-luong-dao-dong; bảng số liệu.",
     "en": "Simulation vl11-nang-luong-dao-dong; data table."
    },
    "sanPham": {
     "vi": "Bảng số liệu.",
     "en": "A data table."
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
     "vi": "Tính Wđ + Wt, vẽ Wđ, Wt theo x.",
     "en": "Work out Ek + Ep and plot Ek and Ep against x."
    },
    "noiDung": {
     "vi": "Bảng tính, biểu đồ.",
     "en": "Spreadsheet, chart."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận.",
     "en": "Graph and conclusion."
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
     "vi": "Kiến thức: năng lượng trong dao động điều hoà",
     "en": "Explain: energy in simple harmonic motion"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu Wđ, Wt, W song ngữ; giải ví dụ.",
     "en": "State Ek, Ep and W in both languages; solve an example."
    },
    "noiDung": {
     "vi": "Wđ = ½mv²; Wt = ½kx²; W = ½kA² = ½mω²A² không đổi.",
     "en": "Ek = ½mv²; Ep = ½kx²; W = ½kA² = ½mω²A², constant."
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
     "vi": "Phản biện lời giải AI cho Wđ = Wt tại x = A/2.",
     "en": "Question an AI claim that Ek = Ep at x = A/2."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, x = A/√2.",
     "en": "The mistake named and x = A/√2."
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
     "vi": "Luyện tập, vận dụng vào xích đu, giảm xóc; củng cố từ vựng.",
     "en": "Practise and apply to swings and suspension; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, examples, card game, exit ticket."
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
    "vi": "Chương I. Dao động",
    "en": "Chapter I. Oscillations"
   },
   "tieu": {
    "vi": "Bài 5. Động năng. Thế năng. Sự chuyển hoá năng lượng trong dao động điều hoà",
    "en": "Lesson 5. Kinetic energy. Potential energy. Energy transfer in simple harmonic motion"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Quả nặng trên lò xo lên xuống tại lớp → đọc động năng, thế năng theo li độ trên mô phỏng → tự rút ra W = ½kA² không đổi → kiểm chứng, phản biện cùng AI",
      "en": "A mass bouncing on a spring in class → read kinetic and potential energy against displacement on the simulation → find that W = ½kA² stays constant yourself → check and question it with AI"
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
     "Good morning, class. A child on a swing goes fastest at the bottom and stops for a moment at the top. Where does the energy go?",
     "Chào cả lớp. Em bé trên xích đu nhanh nhất ở điểm thấp nhất và dừng một chút ở điểm cao nhất. Năng lượng đi đâu?"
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
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-nang-luong-dao-dong (con lắc lò xo nằm ngang không ma sát; k 10–100 N/m, m 0,1–1 kg, A 2–10 cm; bảng t, x, v, Wđ, Wt, Wđ + Wt; đồ thị năng lượng). Bài cũ (vl11-bai05) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** động năng, thế năng, cơ năng của vật dao động điều hoà.",
       "en": "**Recognise** the kinetic, potential and total energy of an object in SHM."
      },
      {
       "vi": "**Đọc Wđ, Wt theo li độ trên mô phỏng**, xử lí bằng bảng tính để thấy cơ năng không đổi.",
       "en": "**Read Ek and Ep against displacement on the simulation** and use a spreadsheet to see that the total stays constant."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** sự chuyển hoá năng lượng và công thức W = ½kA² = ½mω²A².",
       "en": "**Describe the energy changes and state W = ½kA² = ½mω²A² in Vietnamese and in English**."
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
         "vi": "Quan sát quả nặng trên lò xo; dự đoán",
         "en": "Watch a mass on a spring; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc Wđ, Wt trên mô phỏng",
         "en": "Read Ek and Ep on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: năng lượng theo x",
         "en": "Spreadsheet: energy against x"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Năng lượng dao động song ngữ",
         "en": "Energy in oscillations in two languages"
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
         "vi": "Đề có lời giải trên trang, xích đu, giảm xóc",
         "en": "Practice test with solutions on the site, swings, suspension"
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
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.2.NC1a",
         "en": "1.2.NC1a"
        },
        {
         "vi": "Đánh giá độ tin cậy của số liệu năng lượng từ thí nghiệm ảo so với lí thuyết bảo toàn cơ năng.",
         "en": "Judge how reliable the energy data from a virtual lab are, compared with the theory of energy conservation."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Đưa số liệu động năng, thế năng vào biểu đồ số để minh hoạ sự chuyển hoá qua lại.",
         "en": "Put kinetic and potential energy data into a digital chart to show how they change into each other."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo slide hoặc infographic mô tả sự biến đổi năng lượng của hệ dao động theo thời gian.",
         "en": "Make slides or an infographic showing how the energy of an oscillator changes with time."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu quy trình: thu thập x, v → tính qua mô hình năng lượng → xuất đồ thị; đánh giá hiệu quả của công cụ số.",
         "en": "Understand the process: collect x and v → calculate with an energy model → output a graph; judge how useful the digital tool is."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số (biên độ, tần số) trong mô phỏng, quan sát đồ thị năng lượng thay đổi; so sánh với lí thuyết.",
         "en": "Test and change parameters (amplitude, frequency) in a simulation, watch the energy graph change and compare it with theory."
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
         "vi": "kinetic energy",
         "en": "kinetic energy"
        },
        {
         "vi": "/kɪˈnetɪk ˈenədʒi/",
         "en": "/kɪˈnetɪk ˈenədʒi/"
        },
        {
         "vi": "động năng",
         "en": "động năng"
        }
       ],
       [
        {
         "vi": "potential energy",
         "en": "potential energy"
        },
        {
         "vi": "/pəˈtenʃl ˈenədʒi/",
         "en": "/pəˈtenʃl ˈenədʒi/"
        },
        {
         "vi": "thế năng",
         "en": "thế năng"
        }
       ],
       [
        {
         "vi": "gravitational potential energy",
         "en": "gravitational potential energy"
        },
        {
         "vi": "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/",
         "en": "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/"
        },
        {
         "vi": "thế năng trọng trường",
         "en": "thế năng trọng trường"
        }
       ],
       [
        {
         "vi": "elastic potential energy",
         "en": "elastic potential energy"
        },
        {
         "vi": "/ɪˈlæstɪk pəˈtenʃl ˈenədʒi/",
         "en": "/ɪˈlæstɪk pəˈtenʃl ˈenədʒi/"
        },
        {
         "vi": "thế năng đàn hồi",
         "en": "thế năng đàn hồi"
        }
       ],
       [
        {
         "vi": "mechanical energy",
         "en": "mechanical energy"
        },
        {
         "vi": "/məˈkænɪkl ˈenədʒi/",
         "en": "/məˈkænɪkl ˈenədʒi/"
        },
        {
         "vi": "cơ năng",
         "en": "cơ năng"
        }
       ],
       [
        {
         "vi": "simple pendulum",
         "en": "simple pendulum"
        },
        {
         "vi": "/ˈsɪmpl ˈpendjələm/",
         "en": "/ˈsɪmpl ˈpendjələm/"
        },
        {
         "vi": "con lắc đơn",
         "en": "con lắc đơn"
        }
       ],
       [
        {
         "vi": "spring–mass system (spring pendulum)",
         "en": "spring–mass system (spring pendulum)"
        },
        {
         "vi": "/sprɪŋ mæs ˈsɪstəm/",
         "en": "/sprɪŋ mæs ˈsɪstəm/"
        },
        {
         "vi": "con lắc lò xo",
         "en": "con lắc lò xo"
        }
       ],
       [
        {
         "vi": "reference point",
         "en": "reference point"
        },
        {
         "vi": "/ˈrefrəns pɔɪnt/",
         "en": "/ˈrefrəns pɔɪnt/"
        },
        {
         "vi": "gốc thế năng",
         "en": "gốc thế năng"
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
     "gravitational potential energy",
     "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/",
     "thế năng trọng trường"
    ],
    [
     "elastic potential energy",
     "/ɪˈlæstɪk pəˈtenʃl ˈenədʒi/",
     "thế năng đàn hồi"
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
    "vi": "Thí nghiệm thật tại lớp: quả nặng trên lò xo",
    "en": "Real experiment in class: a mass on a spring"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Treo quả nặng vào lò xo, kéo xuống khoảng 3 cm rồi thả.",
       "en": "Hang a mass on a spring, pull it down about 3 cm and let go."
      },
      {
       "vi": "Quan sát: vật chuyển động nhanh nhất ở đâu, dừng lại ở đâu?",
       "en": "Watch: where does it move fastest and where does it stop?"
      },
      {
       "vi": "Lò xo bị dãn nhiều nhất khi nào?",
       "en": "When is the spring stretched most?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở hai biên, vật dừng lại và lò xo biến dạng nhiều nhất, nên ở đó",
       "en": "At the two ends the mass stops and the spring is most deformed, so there"
      },
      "chon": [
       {
        "vi": "động năng bằng 0, thế năng lớn nhất.",
        "en": "kinetic energy is zero and potential energy is greatest."
       },
       {
        "vi": "động năng lớn nhất.",
        "en": "kinetic energy is greatest."
       },
       {
        "vi": "cả hai bằng 0.",
        "en": "both are zero."
       },
       {
        "vi": "cả hai lớn nhất.",
        "en": "both are greatest."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Năng lượng chuyển qua lại giữa động năng và thế năng.",
       "en": "Energy passes back and forth between kinetic and potential."
      }
     }
    }
   ],
   "giang": [
    [
     "Where does the mass stop for a moment?",
     "Vật dừng lại một chút ở đâu?"
    ]
   ],
   "meo": "Có thể dùng dây chun nếu không có lò xo."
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
      "vi": "Tăng biên độ lên gấp đôi thì cơ năng dao động",
      "en": "If the amplitude doubles, the total energy"
     }
    },
    {
     "ds": [
      {
       "vi": "A. không đổi.",
       "en": "A. stays the same."
      },
      {
       "vi": "B. gấp đôi.",
       "en": "B. doubles."
      },
      {
       "vi": "C. gấp bốn.",
       "en": "C. quadruples."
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
   "meo": "Đáp án C."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc năng lượng trên mô phỏng",
    "en": "Read energy on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Năng lượng trong dao động điều hoà (mô phỏng của Góc Lý Tin)",
       "en": "Energy in SHM (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-nang-luong-dao-dong.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; k = 40 N/m, m = 0,4 kg, A = 5 cm cho W = 50 mJ",
      "ds": [
       {
        "vi": "Đặt k = 40 N/m, m = 0,4 kg, A = 5 cm, tốc độ 0,1×. Bấm Ghi ở 5–6 thời điểm khác nhau, đọc x, v, Wđ, Wt.",
        "en": "Set k = 40 N/m, m = 0.4 kg, A = 5 cm, speed 0.1×. Press Record at 5–6 moments; read x, v, Ek, Ep."
       },
       {
        "vi": "Quan sát cột Wđ + Wt.",
        "en": "Look at the Ek + Ep column."
       },
       {
        "vi": "Đổi A = 10 cm: cơ năng thay đổi thế nào?",
        "en": "Set A = 10 cm: how does the total change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at the total energy column.",
     "Nhìn cột tổng năng lượng."
    ]
   ],
   "lenh": [
    [
     "Where are the kinetic and potential energies equal?",
     "Ở đâu động năng bằng thế năng?"
    ]
   ]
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
        "vi": "x (cm)",
        "en": "x (cm)"
       },
       {
        "vi": "Wđ (mJ)",
        "en": "Ek (mJ)"
       },
       {
        "vi": "Wt (mJ)",
        "en": "Ep (mJ)"
       },
       {
        "vi": "Wđ + Wt (mJ)",
        "en": "Ek + Ep (mJ)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "50",
         "en": "50"
        }
       ],
       [
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "37,5",
         "en": "37.5"
        },
        {
         "vi": "12,5",
         "en": "12.5"
        },
        {
         "vi": "50",
         "en": "50"
        }
       ],
       [
        {
         "vi": "3,54",
         "en": "3.54"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "50",
         "en": "50"
        }
       ],
       [
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "50",
         "en": "50"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The total stays at fifty millijoules.",
     "Tổng luôn là 50 mJ."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng (A = 10 cm cho 200 mJ)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Năng lượng theo li độ bằng bảng tính",
    "en": "Energy against displacement in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột x từ −5 đến 5 cm, bước 0,5. Cột Wt = 0,5*40*(x/100)^2*1000 (mJ), cột Wđ = 50 − Wt.",
       "en": "Column x from −5 to 5 cm in steps of 0.5. Column Ep = 0.5*40*(x/100)^2*1000 (mJ), column Ek = 50 − Ep."
      },
      {
       "vi": "Vẽ Wt và Wđ theo x trên cùng biểu đồ, chấm thêm số đo của nhóm.",
       "en": "Plot Ep and Ek against x on one chart and add your readings."
      },
      {
       "vi": "Hai đường cắt nhau ở đâu?",
       "en": "Where do the two curves cross?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: Wt là parabol hướng lên, Wđ là parabol hướng xuống; cắt nhau ở x = ±A/√2 ≈ ±3,54 cm.",
      "en": "Sample result: Ep is an upward parabola, Ek a downward one; they cross at x = ±A/√2 ≈ ±3.54 cm."
     }
    }
   ],
   "giang": [
    [
     "The curves cross at A over root two.",
     "Hai đường cắt nhau ở A chia căn hai."
    ]
   ],
   "meo": "Năng lực số: vẽ hai chuỗi trên cùng biểu đồ, tìm giao điểm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Năng lượng trong dao động điều hoà",
    "en": "Energy in SHM"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Động năng Wđ = ½mv²; thế năng đàn hồi Wt = ½kx² (con lắc lò xo).",
       "en": "Kinetic energy Ek = ½mv²; elastic potential energy Ep = ½kx² (spring)."
      },
      {
       "vi": "Cơ năng W = Wđ + Wt = ½kA² = ½mω²A², không đổi nếu bỏ qua ma sát; tỉ lệ với bình phương biên độ.",
       "en": "Total energy W = Ek + Ep = ½kA² = ½mω²A², constant without friction; proportional to the amplitude squared."
      },
      {
       "vi": "Khi vật đi về vị trí cân bằng, thế năng chuyển dần thành động năng; khi ra biên thì ngược lại. Wđ = Wt khi x = ±A/√2.",
       "en": "Moving towards equilibrium, potential energy turns into kinetic; moving outwards, the reverse. Ek = Ep at x = ±A/√2."
      }
     ]
    }
   ],
   "giang": [
    [
     "The total energy is constant without friction.",
     "Không có ma sát thì cơ năng không đổi."
    ]
   ],
   "lenh": [
    [
     "Describe the energy changes in one swing.",
     "Mô tả sự chuyển hoá năng lượng trong một lần dao động."
    ]
   ],
   "tu": [
    [
     "mechanical energy",
     "/mɪˈkænɪkl ˈenədʒi/",
     "cơ năng"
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
      "vi": "Con lắc lò xo k = 100 N/m dao động với biên độ 4 cm. Tính cơ năng và động năng khi x = 2 cm.",
      "en": "A spring with k = 100 N/m oscillates with amplitude 4 cm. Find the total energy and the kinetic energy at x = 2 cm."
     }
    },
    {
     "ds": [
      {
       "vi": "W = ½kA² = ½·100·0,04² = 0,08 J.",
       "en": "W = ½kA² = ½ × 100 × 0.04² = 0.08 J."
      },
      {
       "vi": "Wt = ½·100·0,02² = 0,02 J; Wđ = 0,08 − 0,02 = 0,06 J.",
       "en": "Ep = ½ × 100 × 0.02² = 0.02 J; Ek = 0.08 − 0.02 = 0.06 J."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Use metres, not centimetres.",
     "Dùng mét, không dùng xentimét."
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
      "vi": "Câu hỏi: ở li độ nào thì động năng bằng thế năng? Chatbot: “Tại x = A/2, vì khi đó vật ở giữa vị trí cân bằng và biên.”",
      "en": "Question: at what displacement are kinetic and potential energy equal? A chatbot: “At x = A/2, because the mass is halfway between equilibrium and the end.”"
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
        "vi": "Thế năng tỉ lệ với x² nên Wt = W/2 khi x = A/√2 ≈ 0,71A.",
        "en": "Ep goes as x², so Ep = W/2 when x = A/√2 ≈ 0.71A."
       },
       {
        "vi": "Wđ luôn bằng Wt.",
        "en": "Ek always equals Ep."
       },
       {
        "vi": "Không bao giờ bằng nhau.",
        "en": "They are never equal."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: tại x = 2,5 cm (A/2), Wt = 12,5 mJ, Wđ = 37,5 mJ, không bằng nhau.",
       "en": "Simulation: at x = 2.5 cm (A/2), Ep = 12.5 mJ and Ek = 37.5 mJ, not equal."
      }
     }
    }
   ],
   "giang": [
    [
     "Halfway in distance is not halfway in energy.",
     "Nửa quãng đường không phải nửa năng lượng."
    ]
   ]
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
       "vi": "Vật 0,2 kg dao động điều hoà, tốc độ khi qua vị trí cân bằng 1 m/s. Cơ năng là",
       "en": "A 0.2 kg object in SHM passes equilibrium at 1 m/s. Its total energy is"
      },
      "chon": [
       {
        "vi": "0,1 J.",
        "en": "0.1 J."
       },
       {
        "vi": "0,2 J.",
        "en": "0.2 J."
       },
       {
        "vi": "1 J.",
        "en": "1 J."
       },
       {
        "vi": "0,05 J.",
        "en": "0.05 J."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ở vị trí cân bằng Wt = 0, nên W = ½mv² = 0,1 J.",
       "en": "At equilibrium Ep = 0, so W = ½mv² = 0.1 J."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 5 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 5 practice test with solutions on Góc Lý Tin."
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
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Năng lượng dao động quanh ta",
    "en": "Oscillation energy around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xích đu: thế năng ở điểm cao nhất chuyển thành động năng ở điểm thấp nhất.",
       "en": "A swing: potential energy at the top turns into kinetic energy at the bottom."
      },
      {
       "vi": "Giảm xóc xe máy hấp thụ năng lượng dao động khi xe đi qua ổ gà.",
       "en": "Motorbike shock absorbers soak up oscillation energy over potholes."
      },
      {
       "vi": "Đồng hồ quả lắc cần lên dây cót để bù phần năng lượng mất do ma sát.",
       "en": "A pendulum clock needs winding to replace the energy lost to friction."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: nếu không đẩy, xích đu có dao động mãi không? Vì sao?",
      "en": "Discuss: without pushing, would a swing go on forever? Why?"
     }
    }
   ],
   "giang": [
    [
     "Friction slowly takes energy away.",
     "Ma sát lấy dần năng lượng đi."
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
        "kinetic energy",
        "động năng"
       ],
       [
        "potential energy",
        "thế năng"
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
        "mechanical energy",
        "cơ năng"
       ],
       [
        "simple pendulum",
        "con lắc đơn"
       ],
       [
        "spring–mass system (spring pendulum)",
        "con lắc lò xo"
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
       "vi": "Viết công thức cơ năng con lắc lò xo, đọc bằng tiếng Anh.",
       "en": "Write the total energy of a spring oscillator and read it in English."
      },
      {
       "vi": "Ở vị trí nào động năng lớn nhất?",
       "en": "Where is the kinetic energy greatest?"
      },
      {
       "vi": "k = 50 N/m, A = 0,1 m. Tính cơ năng.",
       "en": "k = 50 N/m, A = 0.1 m. Find the total energy."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: W = 0,25 J.",
      "en": "Answer to question 3: W = 0.25 J."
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
      "vi": "Bài sau: dao động tắt dần, dao động cưỡng bức, cộng hưởng. Về nhà làm đề tự luyện Bài 5 trên Góc Lý Tin.",
      "en": "Next lesson: damped and forced oscillations, resonance. At home, do the Lesson 5 practice test on Góc Lý Tin."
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
