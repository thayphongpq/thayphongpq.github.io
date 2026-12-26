/* Bài giảng song ngữ – Bài 2. Nội năng. Định luật I của nhiệt động lực học – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai02.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: ΔU = A + Q; A > 0 khí nhận công, Q > 0 khí nhận nhiệt. C_V = 1,5·8,31 ≈ 12,47 J/K. Q = 600, A = −200 → ΔU = 400 J, T₂ ≈ 332 K; Q = 0, A = 400 (nén nhanh) → ΔU = 400 J, T₂ ≈ 332 K; Q = −300, A = 0 → ΔU = −300 J, T₂ ≈ 276 K; Q = 500, A = −500 → ΔU = 0, T₂ = 300 K. AI sai: ΔU = Q − A với A là công khí nhận.
   Bài cũ vl12-bai02 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai02-moi",
 "tomTat": "../#/bai/bai-2-noi-nang-dinh-luat-i-cua-nhiet-dong-luc-hoc",
 "tieuDe": {
  "vi": "Bài 2. Nội năng. Định luật I của nhiệt động lực học (khung Góc Lý Tin)",
  "en": "Lesson 2. Internal energy. The first law of thermodynamics (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 2–3 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Bơm xe đạp (bịt đầu ra, bơm nhanh rồi sờ thân bơm), dây kẽm uốn đi uốn lại.",
     "en": "A bicycle pump (block the outlet, pump fast, then feel the barrel) and a piece of wire to bend back and forth."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit” của tài liệu, ôn chương Vật lí nhiệt: phân tích năng lượng của ấm đun nước, nước đá, điều hoà…; báo cáo bằng tiếng Anh). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit”, reviewing the thermal physics chapter: an energy audit of a kettle, melting ice, cooling a room…, presented in English). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "molecular kinetic energy",
     "am": "/məˈlekjələ kɪˈnetɪk ˈenədʒi/",
     "nghia": "động năng phân tử",
     "cau": "The molecular kinetic energy depends on the speed of the continuously moving molecules."
    },
    {
     "tu": "intermolecular potential energy",
     "am": "/ˌɪntəməˈlekjələ pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng tương tác phân tử",
     "cau": "The intermolecular potential energy depends on the distance between the interacting molecules."
    },
    {
     "tu": "increase in internal energy",
     "am": "/ˈɪŋkriːs ɪn ɪnˈtɜːnl ˈenədʒi/",
     "nghia": "độ biến thiên nội năng",
     "cau": "The increase in internal energy equals the sum of the work done on the system and the thermal energy transferred to the system by heating."
    },
    {
     "tu": "first law of thermodynamics",
     "am": "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/",
     "nghia": "định luật I nhiệt động lực học",
     "cau": "The first law of thermodynamics is an application of the principle of conservation of energy to processes involving internal energy changes."
    },
    {
     "tu": "work done",
     "am": "/wɜːk dʌn/",
     "nghia": "công thực hiện",
     "cau": "Work done on the system transfers energy to the gas by compressing it."
    },
    {
     "tu": "heat",
     "am": "/hiːt/",
     "nghia": "nhiệt lượng",
     "cau": "When two objects are placed in thermal contact, heat is transferred from the one at a higher temperature to the one at a lower temperature."
    },
    {
     "tu": "thermal equilibrium",
     "am": "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "nghia": "trạng thái cân bằng nhiệt",
     "cau": "Two objects in physical contact that no longer exchange heat are in thermal equilibrium."
    },
    {
     "tu": "heat engine",
     "am": "/hiːt ˈendʒɪn/",
     "nghia": "động cơ nhiệt",
     "cau": "A heat engine converts part of the internal energy of fuel into mechanical energy."
    },
    {
     "tu": "hot/cold reservoir",
     "am": "/hɒt kəʊld ˈrezəvwɑː(r)/",
     "nghia": "nguồn nóng/lạnh",
     "cau": "The hot reservoir supplies a certain amount of heat to the heat engine."
    },
    {
     "tu": "joule",
     "am": "/dʒuːl/",
     "nghia": "jun",
     "cau": "Work, heat and internal energy are all measured in the SI unit, the joule (J)."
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
       "Internal energy is the sum of the kinetic and potential energies of the molecules of a system.",
       "Heat is the energy transferred from a hotter object to a colder one."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách làm thay đổi nội năng",
       "en": "Describing how internal energy changes"
      },
      "mau": [
       "The internal energy of the air increases because work is done on it when we push the piston.",
       "The water cools down because it gives heat to the surroundings."
      ]
     },
     {
      "chucNang": {
       "vi": "Xác định dấu và tính toán có đơn vị",
       "en": "Stating signs and calculating with units"
      },
      "mau": [
       "The gas receives heat, so Q is positive: Q = +400 J.",
       "The gas expands and does work, so A is negative. The increase in internal energy is 250 joules."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng bảo toàn năng lượng",
       "en": "Explaining with conservation of energy"
      },
      "mau": [
       "The mechanical energy lost is converted into internal energy of the block and the ramp."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo số liệu hai thí nghiệm, nêu dấu của A và Q trong bảng câu hỏi SGK tr.12, giải thích lỗi dấu trong câu trả lời của AI, trình bày ý tưởng ấm đun nước thông minh, giải thích tình huống búa đập miếng sắt và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report the data of the two experiments, state the signs of A and Q in the table of textbook questions on p.12, explain the sign error in an AI answer, present the smart-kettle idea, explain the hammer-and-iron situation and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Nội năng U = tổng động năng và thế năng tương tác của các phân tử, phụ thuộc T và V, đơn vị J; hai cách làm biến đổi nội năng: thực hiện công và truyền nhiệt; nhiệt lượng; định luật I ΔU = A + Q với quy ước dấu (nhận – dương, cho – âm).",
     "en": "Internal energy U = the sum of the kinetic and potential energies of the molecules, depending on T and V, unit J; two ways to change internal energy: doing work and heat transfer; heat; the first law ΔU = A + Q with sign rules (received – positive, given out – negative)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa nội năng, mô tả cách làm thay đổi nội năng, nêu dấu và kết quả có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to define internal energy, describe how it changes, and state signs and results with units."
    },
    "cognition": {
     "vi": "Thí nghiệm, ghi và xử lí số liệu (lặp 3 lần, tính trung bình); xác định dấu A, Q trong từng tình huống; vận dụng bảo toàn năng lượng; phát hiện lỗi dấu trong câu trả lời của AI.",
     "en": "Experiment, record and process data (3 trials, averages); decide the signs of A and Q in each situation; apply conservation of energy; spot a sign error in an AI answer."
    },
    "culture": {
     "vi": "Thí nghiệm của Joule (1818–1889) và đơn vị jun; thợ rèn; tiết kiệm điện khi đun nước; động cơ xe máy, ô tô ở Việt Nam.",
     "en": "Joule's experiments (1818–1889) and the unit joule; blacksmiths; saving electricity when boiling water; motorbike and car engines in Viet Nam."
    }
   },
   "phieu": {
    "tomTat": [
     "Internal energy depends on the state of the system. It is the sum of the kinetic and potential energies of the randomly moving molecules of the system.",
     "Internal energy can be changed in two ways: by doing work and by heat transfer. Heat is the energy transferred from a hotter object to a colder one.",
     "The first law of thermodynamics: ΔU = A + Q (in the MOET guide: ΔU = q + W). Q is the heat transferred to the system and A is the work done on the system: they are positive when the system receives energy and negative when it gives energy out."
    ],
    "viDu": {
     "de": "A gas is enclosed in a cylinder with a movable piston. The gas is heated by supplying 400 J of thermal energy. As a result, the gas expands and does 150 J of work on its surroundings. Calculate the increase in the internal energy of the gas.",
     "buoc": [
      "Step 1 – Identify the known values and signs: the gas receives heat, so Q = +400 J; the gas expands and does work on its surroundings, so the work done on the gas is A = −150 J.",
      "Step 2 – Write the formula: the first law of thermodynamics, ΔU = A + Q.",
      "Step 3 – Substitute and conclude: ΔU = (−150) + 400 = 250 J. The internal energy of the gas increases by 250 J."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The internal energy of a fixed amount of gas depends on",
      "chon": [
       "its temperature and volume.",
       "the speed of the container.",
       "the height of the container above the ground.",
       "the colour of the container."
      ],
      "dung": 0,
      "dap": "A. Internal energy is the energy of the molecules: the kinetic energy depends on the temperature and the potential energy depends on the distance between molecules (the volume). The motion or position of the whole container does not change it."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "heat",
        "nhiệt lượng"
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt"
       ],
       [
        "heat engine",
        "động cơ nhiệt"
       ],
       [
        "work done",
        "công thực hiện"
       ]
      ],
      "dap": "1 – nhiệt lượng; 2 – trạng thái cân bằng nhiệt; 3 – động cơ nhiệt; 4 – công thực hiện."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In ΔU = A + Q, Q is positive when the system ______ heat. A is negative when the gas ______ and does work on its surroundings. Both are measured in ______.",
      "dap": "receives (absorbs); expands; joules (J)."
     },
     {
      "loai": "dungSai",
      "de": "A gas in a cylinder receives 300 J of heat and, at the same time, pushes the piston out, doing 100 J of work on its surroundings.",
      "y": [
       {
        "en": "Q = +300 J.",
        "dung": true
       },
       {
        "en": "A = +100 J.",
        "dung": false
       },
       {
        "en": "The increase in internal energy of the gas is 200 J.",
        "dung": true
       },
       {
        "en": "The internal energy of the gas decreases.",
        "dung": false
       }
      ],
      "dap": "a True: the gas receives heat. b False: the gas does work, so the work done on it is A = −100 J. c True: ΔU = −100 + 300 = 200 J. d False: ΔU > 0, so the internal energy increases."
     },
     {
      "loai": "tinh",
      "de": "A closed system receives 500 J of heat from its surroundings, and external forces compressing it do 200 J of work on it. Calculate the increase in internal energy of the system.",
      "dap": "Q = +500 J, A = +200 J. ΔU = A + Q = 200 + 500 = 700 J. The internal energy increases by 700 J."
     },
     {
      "loai": "tinh",
      "de": "A block of mass 1 kg slides from rest down a ramp 21 m long, inclined at 30° to the horizontal. Its speed at the bottom is 4.1 m/s. Take g = 9.8 m/s². (a) Calculate the work done by the friction force. (b) Calculate the total increase in internal energy of the block and the ramp.",
      "dap": "(a) Loss of potential energy: mgh = 1 × 9.8 × 21 × sin 30° = 102.9 J. Kinetic energy at the bottom: ½ × 1 × 4.1² ≈ 8.4 J. Work done by friction = 8.4 − 102.9 ≈ −94.5 J. (b) The mechanical energy lost becomes internal energy: ΔU ≈ 94.5 J (shared between the block and the ramp)."
     },
     {
      "loai": "tinh",
      "de": "In one cycle of a heat engine, the working substance absorbs 1200 J of heat from the hot reservoir and does 400 J of useful mechanical work. Its internal energy is the same at the end of the cycle. Calculate the heat transferred to the cold reservoir.",
      "dap": "Over one cycle ΔU = 0, so the energy in equals the energy out: Q₁ = Q₂ + A, so Q₂ = 1200 − 400 = 800 J."
     },
     {
      "loai": "giaiThich",
      "de": "A blacksmith hammers a piece of iron until it is hot, then drops it into a bucket of cold water. (a) In each stage, how does the internal energy of the iron change, and in which way (doing work or heat transfer)? (b) When does the heat transfer stop?",
      "dap": "(a) Hammering: work is done on the iron (A > 0), so its internal energy increases. In the water: the iron gives heat to the water (Q < 0 for the iron), so its internal energy decreases and that of the water increases. (b) The heat transfer stops when the iron and the water reach the same temperature: they are in thermal equilibrium."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 2, Lesson 12.2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); viết định luật I theo kí hiệu SGK ΔU = A + Q (tài liệu: ΔU = q + W, cùng quy ước dấu); câu vật trượt dốc đổi g = 9,81 thành 9,8 m/s² cho khớp SGK tr.14 (đáp số −94,5 J) và hỏi độ tăng nội năng của cả vật và mặt dốc (tài liệu giả sử toàn bộ vào vật – chưa sát thực tế); thêm câu trắc nghiệm, nối cột, điền khuyết, đúng/sai và câu giải thích thợ rèn. Câu động cơ nhiệt dùng cho học sinh đã học slide mở rộng."
   },
   "docCongThuc": [
    [
     "ΔU = A + Q",
     "delta U equals A plus Q",
     "The increase in internal energy equals the work done on the system plus the heat transferred to the system."
    ],
    [
     "ΔU = q + W",
     "delta U equals q plus W",
     "The same law in the MOET guide: q is the heat transferred to the system, W is the work done on the system."
    ],
    [
     "Q > 0, A < 0",
     "Q is greater than zero, A is less than zero",
     "The system receives heat and does work on its surroundings (for example, a heated gas expands)."
    ],
    [
     "Q₁ = Q₂ + A",
     "Q one equals Q two plus A",
     "In a heat engine, the heat from the hot reservoir equals the heat given to the cold reservoir plus the useful work."
    ],
    [
     "J",
     "joule / joules",
     "The SI unit of work, heat and internal energy."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng nội năng là tổng động năng và thế năng tương tác của các phân tử, phụ thuộc T và V; phân biệt nội năng với cơ năng.",
      "en": "States that internal energy is the sum of the kinetic and potential energies of the molecules and depends on T and V; tells internal energy from mechanical energy."
     },
     {
      "vi": "Nêu được hai cách làm biến đổi nội năng, lấy ví dụ; ghi và xử lí số liệu thí nghiệm trung thực.",
      "en": "Names the two ways to change internal energy with examples; records and processes experimental data honestly."
     },
     {
      "vi": "Xác định đúng dấu A, Q và tính ΔU = A + Q có đơn vị J.",
      "en": "Gives A and Q the correct signs and calculates ΔU = A + Q with the unit J."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: heat, work done, increase in internal energy, first law of thermodynamics.",
      "en": "Uses the key words correctly: heat, work done, increase in internal energy, first law of thermodynamics."
     },
     {
      "vi": "Đọc đúng công thức “delta U equals A plus Q” và nói được câu theo mẫu “… because work is done on it”.",
      "en": "Reads the formula “delta U equals A plus Q” correctly and makes a sentence with the frame “… because work is done on it”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức định luật I và đọc to bằng tiếng Anh; nêu quy ước dấu của A và Q.",
      "en": "Write the first law and read it aloud in English; state the sign rules for A and Q."
     },
     {
      "vi": "Khí nhận 300 J nhiệt lượng và thực hiện công 100 J. Tính ΔU.",
      "en": "A gas receives 300 J of heat and does 100 J of work. Calculate ΔU."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: heat, thermal equilibrium, heat engine; đặt một câu tiếng Anh với một từ.",
      "en": "Write the Vietnamese meaning of 3 words: heat, thermal equilibrium, heat engine; write one English sentence with one of them."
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
     "vi": "Gợi tò mò: nén khí làm nóng; dự đoán.",
     "en": "Spark curiosity: compressing a gas heats it; predict."
    },
    "noiDung": {
     "vi": "Video ống nén đốt bông; câu dự đoán.",
     "en": "Fire syringe video; prediction question."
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
     "vi": "Đổi Q, A theo bốn trường hợp, ghi ΔU, T₂.",
     "en": "Set Q and A for four cases; record ΔU and T₂."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-dinh-luat-1; bảng số liệu.",
     "en": "Simulation vl12-dinh-luat-1; data table."
    },
    "sanPham": {
     "vi": "Bảng Q, A, ΔU, T₂.",
     "en": "A table of Q, A, ΔU, T₂."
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
     "vi": "Kiểm tra ΔU = A + Q, tính T₂ = T₁ + ΔU/C_V.",
     "en": "Check ΔU = A + Q and work out T₂ = T₁ + ΔU/C_V."
    },
    "noiDung": {
     "vi": "Bảng tính, công thức.",
     "en": "Spreadsheet, formulas."
    },
    "sanPham": {
     "vi": "Bảng kết quả, kết luận.",
     "en": "Results table and conclusion."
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
     "vi": "Kiến thức: nội năng và định luật I của nhiệt động lực học",
     "en": "Explain: internal energy and the first law of thermodynamics"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu nội năng, định luật I, quy ước dấu song ngữ; giải ví dụ.",
     "en": "State internal energy, the first law and the sign rules in both languages; solve an example."
    },
    "noiDung": {
     "vi": "ΔU = A + Q; A > 0 vật nhận công, Q > 0 vật nhận nhiệt.",
     "en": "ΔU = A + Q; A > 0 work done on the system, Q > 0 heat into the system."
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
     "vi": "Phản biện lời giải AI dùng sai dấu.",
     "en": "Question an AI solution with the wrong signs."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, ΔU = 400 J.",
     "en": "The mistake named and ΔU = 400 J."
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào bơm xe, động cơ nhiệt; củng cố từ vựng.",
     "en": "Practise and apply to pumps and heat engines; review vocabulary."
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
    "vi": "Chương I. Vật lí nhiệt",
    "en": "Chapter I. Thermal physics"
   },
   "tieu": {
    "vi": "Bài 2. Nội năng. Định luật I của nhiệt động lực học",
    "en": "Lesson 2. Internal energy. The first law of thermodynamics"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Nén khí thật nhanh làm bông bốc cháy → đổi nhiệt lượng và công trên mô phỏng, đọc độ biến thiên nội năng → tự rút ra ΔU = A + Q và quy ước dấu → kiểm chứng, phản biện cùng AI",
      "en": "Fast compression sets cotton alight → change heat and work on the simulation and read the change in internal energy → find ΔU = A + Q and the sign rules yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Rub your hands together quickly. Why do they get warm?",
     "Chào cả lớp. Xoa nhanh hai bàn tay vào nhau. Vì sao tay ấm lên?"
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
     "molecular kinetic energy",
     "/məˈlekjələ kɪˈnetɪk ˈenədʒi/",
     "động năng phân tử"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-dinh-luat-1 (1 mol khí lí tưởng đơn nguyên tử, T₁ = 300 K, C_V = 1,5R ≈ 12,5 J/K; Q và A từ −800 đến 800 J; hiện ΔU = A + Q và T₂). Bài cũ (vl12-bai02) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** nội năng, hai cách làm thay đổi nội năng: thực hiện công và truyền nhiệt.",
       "en": "**Recognise** internal energy and the two ways to change it: doing work and heating."
      },
      {
       "vi": "**Đổi Q, A trên mô phỏng và đọc ΔU, nhiệt độ**, xử lí bằng bảng tính.",
       "en": "**Change Q and A on the simulation and read ΔU and temperature**, analysing them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật I của nhiệt động lực học và quy ước dấu.",
       "en": "**State the first law of thermodynamics and the sign rules in Vietnamese and in English**."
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
         "vi": "Xem ống nén đốt bông; dự đoán",
         "en": "Watch the fire syringe; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đổi Q, A, đọc ΔU",
         "en": "Change Q and A, read ΔU"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: ΔU, T₂",
         "en": "Spreadsheet: ΔU and T₂"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật I song ngữ",
         "en": "The first law in two languages"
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
         "vi": "Đề có lời giải trên trang, bơm xe, động cơ nhiệt",
         "en": "Practice test with solutions on the site, bike pumps, heat engines"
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Nhập, sắp xếp, lưu trữ dữ liệu nhiệt độ từ thí nghiệm vào bảng tính để rút ra mối liên hệ giữa nội năng và năng lượng phân tử.",
         "en": "Enter, organise and save temperature data from the experiments in a spreadsheet to find the link between internal energy and molecular energy."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Phát hiện và xử lí các trục trặc kĩ thuật khi dùng bộ thí nghiệm và cảm biến nhiệt độ nối máy tính để số liệu chính xác.",
         "en": "Find and fix technical problems with the apparatus and the temperature sensor connected to a computer, so the data are accurate."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ kết quả vận dụng định luật I qua công cụ số phù hợp để thảo luận nhóm.",
         "en": "Share your results of using the first law with a suitable digital tool for group discussion."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng bảng tính / công cụ AI hoặc mô phỏng để tính ΔU từ tập dữ liệu về công A và nhiệt lượng Q; kiểm tra quy ước dấu.",
         "en": "Use a spreadsheet, an AI tool or a simulation to calculate ΔU from a data set of work A and heat Q; check the sign rules."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Đề xuất ý tưởng giải pháp AI giúp thiết bị gia dụng truyền nhiệt hợp lí, tiết kiệm năng lượng, vì con người và lối sống bền vững.",
         "en": "Suggest an AI idea that helps home appliances use heat wisely and save energy, for people and a sustainable lifestyle."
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
         "vi": "molecular kinetic energy",
         "en": "molecular kinetic energy"
        },
        {
         "vi": "/məˈlekjələ kɪˈnetɪk ˈenədʒi/",
         "en": "/məˈlekjələ kɪˈnetɪk ˈenədʒi/"
        },
        {
         "vi": "động năng phân tử",
         "en": "động năng phân tử"
        }
       ],
       [
        {
         "vi": "intermolecular potential energy",
         "en": "intermolecular potential energy"
        },
        {
         "vi": "/ˌɪntəməˈlekjələ pəˈtenʃl ˈenədʒi/",
         "en": "/ˌɪntəməˈlekjələ pəˈtenʃl ˈenədʒi/"
        },
        {
         "vi": "thế năng tương tác phân tử",
         "en": "thế năng tương tác phân tử"
        }
       ],
       [
        {
         "vi": "increase in internal energy",
         "en": "increase in internal energy"
        },
        {
         "vi": "/ˈɪŋkriːs ɪn ɪnˈtɜːnl ˈenədʒi/",
         "en": "/ˈɪŋkriːs ɪn ɪnˈtɜːnl ˈenədʒi/"
        },
        {
         "vi": "độ biến thiên nội năng",
         "en": "độ biến thiên nội năng"
        }
       ],
       [
        {
         "vi": "first law of thermodynamics",
         "en": "first law of thermodynamics"
        },
        {
         "vi": "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/",
         "en": "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/"
        },
        {
         "vi": "định luật I nhiệt động lực học",
         "en": "định luật I nhiệt động lực học"
        }
       ],
       [
        {
         "vi": "work done",
         "en": "work done"
        },
        {
         "vi": "/wɜːk dʌn/",
         "en": "/wɜːk dʌn/"
        },
        {
         "vi": "công thực hiện",
         "en": "công thực hiện"
        }
       ],
       [
        {
         "vi": "heat",
         "en": "heat"
        },
        {
         "vi": "/hiːt/",
         "en": "/hiːt/"
        },
        {
         "vi": "nhiệt lượng",
         "en": "nhiệt lượng"
        }
       ],
       [
        {
         "vi": "thermal equilibrium",
         "en": "thermal equilibrium"
        },
        {
         "vi": "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
         "en": "/ˈθɜːml ˌiːkwɪˈlɪbriəm/"
        },
        {
         "vi": "trạng thái cân bằng nhiệt",
         "en": "trạng thái cân bằng nhiệt"
        }
       ],
       [
        {
         "vi": "heat engine",
         "en": "heat engine"
        },
        {
         "vi": "/hiːt ˈendʒɪn/",
         "en": "/hiːt ˈendʒɪn/"
        },
        {
         "vi": "động cơ nhiệt",
         "en": "động cơ nhiệt"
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
     "molecular kinetic energy",
     "/məˈlekjələ kɪˈnetɪk ˈenədʒi/",
     "động năng phân tử"
    ],
    [
     "intermolecular potential energy",
     "/ˌɪntəməˈlekjələ pəˈtenʃl ˈenədʒi/",
     "thế năng tương tác phân tử"
    ],
    [
     "increase in internal energy",
     "/ˈɪŋkriːs ɪn ɪnˈtɜːnl ˈenədʒi/",
     "độ biến thiên nội năng"
    ],
    [
     "first law of thermodynamics",
     "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/",
     "định luật I nhiệt động lực học"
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
    "vi": "Thí nghiệm thật: ống nén đốt bông",
    "en": "Real experiment: the fire syringe"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Nén khí thật nhanh làm bông bốc cháy (ống nén đốt)",
       "en": "Fast compression sets cotton on fire (fire syringe)"
      },
      "yt": "ElRq5v8GZEg",
      "nguon": "YouTube – kênh Williams College Physics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một mẩu bông nhỏ đặt trong ống nhựa trong, pít-tông được ấn xuống thật nhanh.",
        "en": "A wisp of cotton sits in a clear tube and the piston is pushed down very fast."
       },
       {
        "vi": "Không có lửa từ bên ngoài, vì sao bông cháy?",
        "en": "There is no outside flame, so why does the cotton catch fire?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bông cháy vì",
       "en": "The cotton burns because"
      },
      "chon": [
       {
        "vi": "công nén khí làm nội năng và nhiệt độ khí tăng rất nhanh.",
        "en": "the work done compressing the gas raises its internal energy and temperature very quickly."
       },
       {
        "vi": "ma sát của bông.",
        "en": "friction from the cotton."
       },
       {
        "vi": "không khí có lửa sẵn.",
        "en": "the air already has fire in it."
       },
       {
        "vi": "ánh sáng chiếu vào.",
        "en": "light shining on it."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nén nhanh, nhiệt chưa kịp thoát ra ngoài nên toàn bộ công làm tăng nội năng.",
       "en": "Compressed fast, no heat escapes, so all the work goes into internal energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Work done on the gas raises its temperature.",
     "Công thực hiện lên khí làm nhiệt độ khí tăng."
    ]
   ],
   "meo": "Làm thật: bịt đầu bơm xe đạp, bơm nhanh 10 lần rồi sờ thân bơm."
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
      "vi": "Khí nhận 600 J nhiệt nhưng đồng thời đẩy pít-tông, thực hiện công 200 J. Nội năng của khí",
      "en": "A gas takes in 600 J of heat but pushes a piston, doing 200 J of work. Its internal energy"
     }
    },
    {
     "ds": [
      {
       "vi": "A. tăng 800 J.",
       "en": "A. rises by 800 J."
      },
      {
       "vi": "B. tăng 400 J.",
       "en": "B. rises by 400 J."
      },
      {
       "vi": "C. tăng 600 J.",
       "en": "C. rises by 600 J."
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
   "meo": "Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đổi nhiệt và công trên mô phỏng",
    "en": "Change heat and work on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định luật I của nhiệt động lực học (mô phỏng của Góc Lý Tin)",
       "en": "The first law of thermodynamics (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-dinh-luat-1.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; Q = 600 J, A = −200 J cho ΔU = 400 J, T₂ ≈ 332 K",
      "ds": [
       {
        "vi": "Q = 600 J, A = −200 J: ghi ΔU và T₂.",
        "en": "Q = 600 J, A = −200 J: record ΔU and T₂."
       },
       {
        "vi": "Q = 0, A = 400 J (nén nhanh, không trao đổi nhiệt).",
        "en": "Q = 0, A = 400 J (fast compression, no heat exchange)."
       },
       {
        "vi": "Q = −300 J, A = 0 (làm lạnh, thể tích không đổi).",
        "en": "Q = −300 J, A = 0 (cooling at constant volume)."
       },
       {
        "vi": "Q = 500 J, A = −500 J: nhiệt độ có đổi không?",
        "en": "Q = 500 J, A = −500 J: does the temperature change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Positive means energy goes into the gas.",
     "Dấu dương nghĩa là năng lượng đi vào khí."
    ]
   ],
   "lenh": [
    [
     "Explain the sign of A in each case.",
     "Giải thích dấu của A trong mỗi trường hợp."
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
        "vi": "Q (J)",
        "en": "Q (J)"
       },
       {
        "vi": "A (J)",
        "en": "A (J)"
       },
       {
        "vi": "ΔU (J)",
        "en": "ΔU (J)"
       },
       {
        "vi": "T₂ (K)",
        "en": "T₂ (K)"
       }
      ],
      "hang": [
       [
        {
         "vi": "600",
         "en": "600"
        },
        {
         "vi": "−200",
         "en": "−200"
        },
        {
         "vi": "400",
         "en": "400"
        },
        {
         "vi": "332",
         "en": "332"
        }
       ],
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "400",
         "en": "400"
        },
        {
         "vi": "400",
         "en": "400"
        },
        {
         "vi": "332",
         "en": "332"
        }
       ],
       [
        {
         "vi": "−300",
         "en": "−300"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "−300",
         "en": "−300"
        },
        {
         "vi": "276",
         "en": "276"
        }
       ],
       [
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "−500",
         "en": "−500"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "300",
         "en": "300"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Heat and work can both change internal energy.",
     "Cả nhiệt và công đều làm thay đổi nội năng."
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
    "vi": "Kiểm tra định luật bằng bảng tính",
    "en": "Check the law in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột ΔU_tính = A + Q, so với ΔU đọc được.",
       "en": "Column ΔU_calc = A + Q; compare with the ΔU you read."
      },
      {
       "vi": "Cột T₂_tính = 300 + ΔU/(1,5*8,31).",
       "en": "Column T₂_calc = 300 + ΔU/(1.5*8.31)."
      },
      {
       "vi": "Nhận xét: hai cách khác nhau (cách 1 và cách 2) có cho cùng ΔU không?",
       "en": "Comment: do two different routes (cases 1 and 2) give the same ΔU?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: ΔU = A + Q ở mọi trường hợp; cách 1 (truyền nhiệt là chính) và cách 2 (chỉ thực hiện công) cho cùng ΔU = 400 J và cùng T₂.",
      "en": "Sample result: ΔU = A + Q every time; case 1 (mostly heating) and case 2 (work only) give the same ΔU = 400 J and the same T₂."
     }
    }
   ],
   "giang": [
    [
     "Different routes can give the same change in internal energy.",
     "Các cách khác nhau có thể cho cùng độ biến thiên nội năng."
    ]
   ],
   "meo": "Năng lực số: công thức có số âm, so sánh hai cột."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nội năng và định luật I",
    "en": "Internal energy and the first law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nội năng U của vật là tổng động năng và thế năng của các phân tử cấu tạo nên vật; phụ thuộc nhiệt độ và thể tích.",
       "en": "The internal energy U is the total kinetic and potential energy of the particles; it depends on temperature and volume."
      },
      {
       "vi": "Hai cách làm thay đổi nội năng: thực hiện công (cọ xát, nén khí) và truyền nhiệt (đun nóng, làm lạnh).",
       "en": "Two ways to change internal energy: doing work (rubbing, compressing) and heating or cooling."
      },
      {
       "vi": "Định luật I: ΔU = A + Q. Quy ước: A > 0 vật nhận công, A < 0 vật thực hiện công; Q > 0 vật nhận nhiệt, Q < 0 vật toả nhiệt.",
       "en": "First law: ΔU = A + Q. Signs: A > 0 work done on the system, A < 0 work done by it; Q > 0 heat in, Q < 0 heat out."
      }
     ]
    }
   ],
   "giang": [
    [
     "Energy in is positive; energy out is negative.",
     "Năng lượng vào mang dấu dương; ra mang dấu âm."
    ]
   ],
   "lenh": [
    [
     "State the first law in English.",
     "Phát biểu định luật I bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "internal energy",
     "/ɪnˈtɜːnl ˈenədʒi/",
     "nội năng"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 6,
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
      "vi": "Người ta truyền cho khí trong xi lanh 100 J nhiệt. Khí nở ra, đẩy pít-tông thực hiện công 70 J. Tính độ biến thiên nội năng.",
      "en": "100 J of heat goes into the gas in a cylinder. The gas expands and does 70 J of work on the piston. Find the change in internal energy."
     }
    },
    {
     "ds": [
      {
       "vi": "Q = +100 J (khí nhận nhiệt); A = −70 J (khí thực hiện công).",
       "en": "Q = +100 J (heat in); A = −70 J (work done by the gas)."
      },
      {
       "vi": "ΔU = A + Q = −70 + 100 = 30 J: nội năng tăng 30 J.",
       "en": "ΔU = A + Q = −70 + 100 = 30 J: internal energy rises by 30 J."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Decide the signs before you add.",
     "Xác định dấu trước khi cộng."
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
      "vi": "Đề: khí nhận 600 J nhiệt và thực hiện công 200 J. Tìm ΔU (quy ước A là công khí nhận). Chatbot: “A = −200 J, ΔU = Q − A = 600 − (−200) = 800 J.”",
      "en": "Problem: a gas takes in 600 J of heat and does 200 J of work. Find ΔU (A is work done on the gas). A chatbot: “A = −200 J, ΔU = Q − A = 600 − (−200) = 800 J.”"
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
        "vi": "Trộn hai quy ước: với A là công khí nhận thì ΔU = A + Q = 400 J.",
        "en": "It mixed two conventions: with A as work done on the gas, ΔU = A + Q = 400 J."
       },
       {
        "vi": "Sai dấu của Q.",
        "en": "Wrong sign for Q."
       },
       {
        "vi": "Phải nhân Q với A.",
        "en": "It should multiply Q by A."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: Q = 600 J, A = −200 J cho ΔU = 400 J.",
       "en": "Simulation: Q = 600 J, A = −200 J gives ΔU = 400 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Pick one sign convention and stick to it.",
     "Chọn một quy ước dấu và giữ nguyên."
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
       "vi": "Nén khí, thực hiện công 300 J lên khí; khí toả ra 100 J nhiệt. Nội năng của khí",
       "en": "Work of 300 J is done compressing a gas; it gives out 100 J of heat. Its internal energy"
      },
      "chon": [
       {
        "vi": "tăng 200 J.",
        "en": "rises by 200 J."
       },
       {
        "vi": "tăng 400 J.",
        "en": "rises by 400 J."
       },
       {
        "vi": "giảm 200 J.",
        "en": "falls by 200 J."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ΔU = A + Q = 300 + (−100) = 200 J.",
       "en": "ΔU = A + Q = 300 + (−100) = 200 J."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 2 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 2 practice test with solutions on Góc Lý Tin."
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
    "vi": "Nội năng quanh ta",
    "en": "Internal energy around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bơm xe đạp nóng lên vì công nén khí làm tăng nội năng.",
       "en": "A bike pump warms up because the work of compressing the air raises its internal energy."
      },
      {
       "vi": "Động cơ diesel không cần bugi: nén khí thật mạnh làm nhiên liệu tự bốc cháy.",
       "en": "A diesel engine needs no spark plug: strong compression makes the fuel ignite by itself."
      },
      {
       "vi": "Bình xịt phun lâu bị lạnh: khí nở ra thực hiện công nên nội năng giảm.",
       "en": "A spray can gets cold after spraying: the expanding gas does work, so its internal energy falls."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao xoa tay làm tay ấm lên? Đó là thực hiện công hay truyền nhiệt?",
      "en": "Discuss: why does rubbing your hands warm them? Is it work or heating?"
     }
    }
   ],
   "giang": [
    [
     "Expanding gas cools; compressed gas warms.",
     "Khí nở ra thì lạnh; khí bị nén thì nóng."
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
        "molecular kinetic energy",
        "động năng phân tử"
       ],
       [
        "intermolecular potential energy",
        "thế năng tương tác phân tử"
       ],
       [
        "increase in internal energy",
        "độ biến thiên nội năng"
       ],
       [
        "first law of thermodynamics",
        "định luật I nhiệt động lực học"
       ],
       [
        "work done",
        "công thực hiện"
       ],
       [
        "heat",
        "nhiệt lượng"
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt"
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
       "vi": "Viết định luật I và quy ước dấu, đọc bằng tiếng Anh.",
       "en": "Write the first law and the sign rules and read them in English."
      },
      {
       "vi": "Nêu hai cách làm thay đổi nội năng.",
       "en": "Name two ways to change internal energy."
      },
      {
       "vi": "Q = 200 J, A = −50 J. Tính ΔU.",
       "en": "Q = 200 J, A = −50 J. Find ΔU."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: ΔU = 150 J.",
      "en": "Answer to question 3: ΔU = 150 J."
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
      "vi": "Bài sau: nhiệt độ, thang nhiệt độ. Về nhà làm đề tự luyện Bài 2 trên Góc Lý Tin.",
      "en": "Next lesson: temperature and temperature scales. At home, do the Lesson 2 practice test on Góc Lý Tin."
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
