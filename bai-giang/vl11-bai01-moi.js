/* Bài giảng song ngữ – Bài 1. Dao động điều hoà – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai01.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: x = A·cos(ωt + φ), ω = 2π/T: A = 6 cm, T = 2 s, φ = 0 → x(0) = 6; x(0,5) = 0; x(1) = −6; x(1,5) = 0; x(2) = 6 cm; ω = π rad/s; v_max = Aω ≈ 18,8 cm/s; a_max = Aω² ≈ 59,2 cm/s². AI nhầm tần số góc với tần số: ω = 1/T = 0,5 rad/s (sai, đúng π ≈ 3,14). Ví dụ x = 5cos(4πt + π/3) cm: A = 5 cm, ω = 4π rad/s, T = 0,5 s, f = 2 Hz, x(0) = 2,5 cm.
   Bài cũ vl11-bai01 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai01-moi",
 "tomTat": "../#/bai/bai-1-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 1. Dao động điều hoà (khung Góc Lý Tin)",
  "en": "Lesson 1. Simple harmonic motion (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Quả nặng treo vào lò xo hoặc dây chun; đèn pin chiếu bóng lên tường (minh hoạ hình chiếu).",
     "en": "A mass on a spring or rubber band; a torch to cast a shadow on the wall (to show the projection)."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (chạy nhẹ cả trên máy yếu).",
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh (đây là bài đầu tiên của lớp 11, nên bắt đầu ở Mức 1–2). Lớp khá: Mức 3 – nhóm làm sơ đồ tư duy song ngữ (amplitude, phase, initial phase) và trình bày 2 phút bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions (this is the first lesson of grade 11, so start at Level 1–2). Stronger classes: Level 3 – groups make a bilingual mind map (amplitude, phase, initial phase) and give a 2-minute talk in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 1 – Simple harmonic motion, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "oscillation",
     "am": "/ˌɒsɪˈleɪʃn/",
     "nghia": "dao động",
     "cau": "The oscillation repeats at regular intervals."
    },
    {
     "tu": "periodic motion",
     "am": "/ˌpɪəriˈɒdɪk ˈməʊʃn/",
     "nghia": "chuyển động tuần hoàn",
     "cau": "Periodic motion is motion that repeats itself after equal intervals of time."
    },
    {
     "tu": "simple harmonic motion (SHM)",
     "am": "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "nghia": "dao động điều hoà",
     "cau": "Simple harmonic motion (SHM) is a periodic motion in which the displacement varies sinusoidally with time."
    },
    {
     "tu": "equilibrium position",
     "am": "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "nghia": "vị trí cân bằng",
     "cau": "The object passes through the equilibrium position."
    },
    {
     "tu": "displacement",
     "am": "/dɪsˈpleɪsmənt/",
     "nghia": "li độ",
     "cau": "Displacement is measured from the equilibrium position and can be positive or negative."
    },
    {
     "tu": "amplitude",
     "am": "/ˈæmplɪtjuːd/",
     "nghia": "biên độ",
     "cau": "The amplitude is the maximum displacement of the oscillating object from its equilibrium position."
    },
    {
     "tu": "period",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The period is the time taken for one complete oscillation."
    },
    {
     "tu": "frequency",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "The frequency is the number of complete oscillations per second."
    },
    {
     "tu": "phase",
     "am": "/feɪz/",
     "nghia": "pha",
     "cau": "The two oscillations have different phases."
    },
    {
     "tu": "initial phase",
     "am": "/ɪˈnɪʃl feɪz/",
     "nghia": "pha ban đầu",
     "cau": "The initial phase determines the starting position."
    },
    {
     "tu": "sinusoidal graph",
     "am": "/ˌsaɪnəˈsɔɪdl ɡrɑːf/",
     "nghia": "đồ thị hình sin",
     "cau": "The displacement–time graph of an object in simple harmonic motion is a sinusoidal graph."
    },
    {
     "tu": "uniform circular motion",
     "am": "/ˈjuːnɪfɔːm ˈsɜːkjələ ˈməʊʃn/",
     "nghia": "chuyển động tròn đều",
     "cau": "Simple harmonic motion can be modelled using uniform circular motion."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một khái niệm",
       "en": "Defining a concept"
      },
      "mau": [
       "Mechanical oscillation is a back-and-forth motion about an equilibrium position.",
       "Simple harmonic motion is a periodic motion in which the displacement is a cosine function of time."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả chuyển động, đồ thị",
       "en": "Describing motion and graphs"
      },
      "mau": [
       "At t = 0, the bob is at the positive extreme position.",
       "The displacement–time graph is a sinusoidal graph.",
       "The object moves back and forth between −A and +A."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu các đại lượng từ phương trình",
       "en": "Reading quantities from an equation"
      },
      "mau": [
       "The amplitude is … centimetres.",
       "The initial phase is … radians.",
       "x equals A cos of omega t plus phi."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại, so sánh",
       "en": "Classifying and comparing"
      },
      "mau": [
       "The motion of a clock pendulum is periodic, but the motion of a branch in the wind is not.",
       "This is a free oscillation because only internal forces act after the start."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả thí nghiệm con lắc, phân loại ví dụ dao động, đọc phương trình x = A cos(ωt + φ), mô tả đồ thị Hình 1.3, đọc bảng số liệu cảm biến, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the pendulum experiment, classify examples of oscillations, read the equation x = A cos(ωt + φ), describe the graph in Figure 1.3, read the sensor data table, play the crossword, the mystery boxes and the card game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Dao động cơ, dao động tuần hoàn, dao động tự do; đồ thị li độ – thời gian hình sin; phương trình x = A cos(ωt + φ): li độ, biên độ, pha, pha ban đầu; quỹ đạo dài 2A; liên hệ với chuyển động tròn đều.",
     "en": "Mechanical, periodic and free oscillations; the sinusoidal displacement–time graph; the equation x = A cos(ωt + φ): displacement, amplitude, phase, initial phase; path length 2A; the link with uniform circular motion."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả đồ thị và đọc phương trình trong làm việc cặp, nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to define, describe graphs and read equations in pair work, group work, reports and games."
    },
    "cognition": {
     "vi": "Từ quan sát thí nghiệm đến khái quát đặc điểm chung (dao động cơ); phân loại tuần hoàn – không tuần hoàn; liên hệ đồ thị với phương trình; suy luận hình học (hình chiếu của chuyển động tròn đều); nhận diện mẫu hình sin trong dữ liệu số.",
     "en": "From observing experiments to generalising the common feature (mechanical oscillation); classifying periodic and non-periodic motion; linking graphs to equations; geometric reasoning (the projection of uniform circular motion); recognising a sine pattern in digital data."
    },
    "culture": {
     "vi": "Thuyền nhấp nhô ở cảng An Thới (Phú Quốc), võng và chiếc đu, dây đàn ghi ta, pit-tông động cơ xe máy, con lắc đồng hồ treo tường.",
     "en": "Boats bobbing in An Thoi harbour (Phu Quoc), hammocks and swings, guitar strings, the piston in a motorbike engine, the pendulum of a wall clock."
    }
   },
   "phieu": {
    "tomTat": [
     "Mechanical oscillation is a back-and-forth motion about an equilibrium position. If the motion repeats itself after equal intervals of time, it is periodic motion.",
     "Simple harmonic motion (SHM) is a periodic motion in which the displacement of an object varies as a cosine (or sine) function of time. Its displacement–time graph is a sinusoidal graph.",
     "The equation of simple harmonic motion is x = A cos(ωt + φ), where x is the displacement, A is the amplitude (A > 0), (ωt + φ) is the phase at time t and φ is the initial phase (in rad). The path length is 2A."
    ],
    "viDu": {
     "de": "An object undergoes simple harmonic motion described by the equation x = 4 cos(2πt + π/3) (cm). Determine (a) the amplitude and the initial phase, (b) the phase and the displacement at t = 0.5 s.",
     "buoc": [
      "Step 1 – Compare with the standard form x = A cos(ωt + φ): A = 4 cm, ω = 2π rad/s, φ = π/3 rad.",
      "Step 2 – Find the phase at t = 0.5 s: ωt + φ = 2π × 0.5 + π/3 = π + π/3 = 4π/3 rad.",
      "Step 3 – Find the displacement: x = 4 cos(4π/3) = 4 × (−0.5) = −2 cm. The object is 2 cm from the equilibrium position, on the negative side."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A particle undergoes simple harmonic motion along a straight path 10 cm long. What is its amplitude?",
      "chon": [
       "5 cm",
       "−5 cm",
       "10 cm",
       "20 cm"
      ],
      "dung": 0,
      "dap": "A. The path length is 2A, so A = 10/2 = 5 cm (the amplitude is always positive)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "displacement",
        "li độ"
       ],
       [
        "amplitude",
        "biên độ"
       ],
       [
        "initial phase",
        "pha ban đầu"
       ],
       [
        "equilibrium position",
        "vị trí cân bằng"
       ]
      ],
      "dap": "1 – li độ; 2 – biên độ; 3 – pha ban đầu; 4 – vị trí cân bằng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Simple harmonic motion is a ______ motion in which the displacement is a ______ (or sine) function of time. The maximum displacement is called the ______.",
      "dap": "periodic; cosine; amplitude."
     },
     {
      "loai": "dungSai",
      "de": "An object oscillates with x = 10 cos(4πt − π/6) (cm).",
      "y": [
       {
        "en": "The amplitude is 10 cm.",
        "dung": true
       },
       {
        "en": "The initial phase is π/6 rad.",
        "dung": false
       },
       {
        "en": "At t = 0, the displacement is about 8.7 cm.",
        "dung": true
       },
       {
        "en": "The object moves along a path 20 cm long.",
        "dung": true
       }
      ],
      "dap": "a True: A = 10 cm. b False: φ = −π/6 rad. c True: x = 10 cos(−π/6) = 10 × 0.866 ≈ 8.7 cm. d True: L = 2A = 20 cm."
     },
     {
      "loai": "tinh",
      "de": "An object undergoes SHM with x = 2 cos(4πt + π/2) (cm). Find (a) the amplitude and the initial phase, (b) the phase and the displacement at t = 2 s.",
      "dap": "(a) A = 2 cm, φ = π/2 rad. (b) Phase = 4π × 2 + π/2 = 8π + π/2 = 17π/2 rad; x = 2 cos(17π/2) = 2 cos(π/2) = 0: the object is at the equilibrium position."
     },
     {
      "loai": "tinh",
      "de": "The displacement of a simple pendulum is x = 40 cos(πt/2) (mm), as in Figure 1.3. Find the displacement at t = 0, t = 0.5 s and t = 2.0 s.",
      "dap": "t = 0: x = 40 mm (positive extreme position). t = 0.5 s: x = 40 cos(π/4) ≈ 28.3 mm. t = 2.0 s: x = 40 cos π = −40 mm (negative extreme position)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the motion of a clock pendulum is periodic but the motion of a tree branch in the wind is not.",
      "dap": "The clock pendulum returns to the same position, moving in the same direction, after equal intervals of time. The wind changes all the time, so the branch does not repeat its motion after equal time intervals."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 1, Lesson 1 – Simple harmonic motion, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11). Công thức trong bản tài liệu đọc được bị mất, nên ví dụ mẫu và các câu tính được soạn lại cùng dạng (xác định A, φ; pha và li độ tại một thời điểm; đọc đồ thị li độ – thời gian) theo câu hỏi SGK tr.7–8; thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích. Mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "x = A cos(ωt + φ)",
     "x equals A cos of omega t plus phi",
     "The equation of simple harmonic motion."
    ],
    [
     "ωt + φ",
     "omega t plus phi",
     "The phase of the oscillation at time t, in radians."
    ],
    [
     "φ",
     "phi",
     "The initial phase: the phase at t = 0."
    ],
    [
     "−A ≤ x ≤ A",
     "x is between minus A and plus A",
     "The displacement never exceeds the amplitude."
    ],
    [
     "L = 2A",
     "L equals two A",
     "The path length is twice the amplitude."
    ],
    [
     "x = 2 cos(4πt + π/2)",
     "x equals two cos of four pi t plus pi over two",
     "The textbook example on page 7."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được thế nào là dao động cơ, dao động tuần hoàn, dao động tự do; lấy được ví dụ thực tế.",
      "en": "States what mechanical, periodic and free oscillations are; gives real examples."
     },
     {
      "vi": "Mô tả được đồ thị li độ – thời gian hình sin; nêu được định nghĩa dao động điều hoà.",
      "en": "Describes the sinusoidal displacement–time graph; states the definition of simple harmonic motion."
     },
     {
      "vi": "Xác định được biên độ, pha ban đầu, pha và li độ từ phương trình hoặc đồ thị; tính được biên độ từ chiều dài quỹ đạo.",
      "en": "Finds the amplitude, initial phase, phase and displacement from an equation or a graph; finds the amplitude from the path length."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: oscillation, equilibrium position, displacement, amplitude, initial phase, sinusoidal graph.",
      "en": "Uses the key words correctly: oscillation, equilibrium position, displacement, amplitude, initial phase, sinusoidal graph."
     },
     {
      "vi": "Đọc được phương trình “x equals A cos of omega t plus phi” và mô tả đồ thị bằng câu “At t = 0, the bob is at …”.",
      "en": "Reads the equation “x equals A cos of omega t plus phi” and describes a graph with “At t = 0, the bob is at …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Định nghĩa dao động điều hoà bằng tiếng Anh.",
      "en": "Define simple harmonic motion in English."
     },
     {
      "vi": "Cho x = 6 cos(πt + π/3) (cm). Nêu biên độ, pha ban đầu và tính li độ tại t = 0. (Đáp số: 6 cm; π/3 rad; 3 cm)",
      "en": "Given x = 6 cos(πt + π/3) (cm), state the amplitude and the initial phase and find the displacement at t = 0. (Answer: 6 cm; π/3 rad; 3 cm)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của amplitude, displacement, equilibrium position.",
      "en": "Give the Vietnamese meaning of amplitude, displacement and equilibrium position."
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
     "vi": "Gợi tò mò về chuyển động lặp lại; dự đoán.",
     "en": "Spark curiosity about repeating motion; predict."
    },
    "noiDung": {
     "vi": "Video chuyển động tròn đều và con lắc lò xo; câu dự đoán.",
     "en": "Circular-motion and spring video; prediction question."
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
     "vi": "Đọc x theo t; đổi A, T, φ; giải trò tìm đồ thị bí ẩn.",
     "en": "Read x against t; change A, T, φ; solve the mystery graph."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-dao-dong-dieu-hoa; bảng số liệu.",
     "en": "Simulation vl11-dao-dong-dieu-hoa; data table."
    },
    "sanPham": {
     "vi": "Bảng x theo t.",
     "en": "A table of x against t."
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
     "vi": "Vẽ x – t, so với hàm cos; tính v_max, a_max.",
     "en": "Plot x – t, compare with cosine; work out v_max and a_max."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm COS, PI.",
     "en": "Spreadsheet, COS and PI functions."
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
     "vi": "Kiến thức: dao động điều hoà và phương trình li độ",
     "en": "Explain: SHM and the displacement equation"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu phương trình dao động điều hoà song ngữ; giải ví dụ.",
     "en": "State the SHM equation in both languages; solve an example."
    },
    "noiDung": {
     "vi": "x = A·cos(ωt + φ), ω = 2π/T = 2πf; ví dụ x = 5cos(4πt + π/3).",
     "en": "x = A·cos(ωt + φ), ω = 2π/T = 2πf; the example x = 5cos(4πt + π/3)."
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
     "vi": "Phản biện lời giải AI nhầm ω với f.",
     "en": "Question an AI solution that confuses ω with f."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, ω = π rad/s.",
     "en": "The mistake named and ω = π rad/s."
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
     "vi": "Luyện tập, vận dụng vào nhịp tim, địa chấn; củng cố từ vựng.",
     "en": "Practise and apply to heartbeats and seismographs; review vocabulary."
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
    "vi": "Bài 1. Dao động điều hoà",
    "en": "Lesson 1. Simple harmonic motion"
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
      "vi": "Chuyển động tròn và lò xo thật → đọc li độ trên mô phỏng chiếu chuyển động tròn → tự rút ra x = A·cos(ωt + φ) → kiểm chứng, phản biện cùng AI",
      "en": "Real circular motion and a spring → read displacement on the simulation's projected circle → find x = A·cos(ωt + φ) yourself → check and question it with AI"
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
     "Good morning, class. What do a swing, a guitar string and your heartbeat have in common?",
     "Chào cả lớp. Cái xích đu, dây đàn và nhịp tim có điểm gì chung?"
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
     "oscillation",
     "/ˌɒsɪˈleɪʃn/",
     "dao động"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-dao-dong-dieu-hoa (x = A·cos(2πt/T + φ), A 1–10 cm, T 0,5–4 s, φ theo bội của π/6; có hình chiếu chuyển động tròn và trò tự tìm A, T, φ từ đồ thị bí ẩn). Bài cũ (vl11-bai01) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** dao động, dao động tuần hoàn, dao động điều hoà.",
       "en": "**Recognise** oscillations, periodic motion and simple harmonic motion."
      },
      {
       "vi": "**Đọc li độ theo thời gian trên mô phỏng**, vẽ đồ thị x – t bằng bảng tính, tìm A, T, φ từ đồ thị.",
       "en": "**Read displacement against time on the simulation**, plot x – t in a spreadsheet and find A, T and φ from a graph."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** phương trình x = A·cos(ωt + φ) và ý nghĩa các đại lượng.",
       "en": "**State x = A·cos(ωt + φ) and the meaning of each quantity in Vietnamese and in English**."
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
         "vi": "Xem chuyển động tròn và lò xo; dự đoán",
         "en": "Watch circular motion and a spring; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc li độ trên mô phỏng",
         "en": "Read displacement on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị x – t, hàm COS",
         "en": "Spreadsheet: x – t graph, COS function"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Dao động điều hoà song ngữ",
         "en": "SHM in two languages"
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
         "vi": "Đề có lời giải trên trang, nhịp tim, động đất",
         "en": "Practice test with solutions on the site, heartbeats, earthquakes"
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm có chọn lọc dữ liệu, hình ảnh, video về các ví dụ dao động tự do trong thực tế.",
         "en": "Search carefully for data, photos and videos of free oscillations in real life."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức dữ liệu số thu được từ thí nghiệm (vị trí theo thời gian, biên độ, chu kì) thành bảng thông số dao động.",
         "en": "Organise digital data from an experiment (position against time, amplitude, period) into a table of oscillation parameters."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo sản phẩm số: sơ đồ tư duy hệ thống hoá biên độ, pha dao động, pha ban đầu.",
         "en": "Make a digital product: a mind map of amplitude, phase and initial phase."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Biết phần mềm có thuật toán (hoặc công cụ AI cơ bản) có thể tự xác định biên độ và chu kì từ dữ liệu thí nghiệm.",
         "en": "Know that software with an algorithm (or a basic AI tool) can find the amplitude and the period from experimental data automatically."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả hệ thống AI giả lập dao động: dữ liệu vị trí (đầu vào) → mô hình toán học hình sin → kết quả hiển thị.",
         "en": "Describe a simple AI system that models oscillations: position data (input) → sine model → displayed result."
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
         "vi": "oscillation",
         "en": "oscillation"
        },
        {
         "vi": "/ˌɒsɪˈleɪʃn/",
         "en": "/ˌɒsɪˈleɪʃn/"
        },
        {
         "vi": "dao động",
         "en": "dao động"
        }
       ],
       [
        {
         "vi": "periodic motion",
         "en": "periodic motion"
        },
        {
         "vi": "/ˌpɪəriˈɒdɪk ˈməʊʃn/",
         "en": "/ˌpɪəriˈɒdɪk ˈməʊʃn/"
        },
        {
         "vi": "chuyển động tuần hoàn",
         "en": "chuyển động tuần hoàn"
        }
       ],
       [
        {
         "vi": "simple harmonic motion (SHM)",
         "en": "simple harmonic motion (SHM)"
        },
        {
         "vi": "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
         "en": "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/"
        },
        {
         "vi": "dao động điều hoà",
         "en": "dao động điều hoà"
        }
       ],
       [
        {
         "vi": "equilibrium position",
         "en": "equilibrium position"
        },
        {
         "vi": "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
         "en": "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/"
        },
        {
         "vi": "vị trí cân bằng",
         "en": "vị trí cân bằng"
        }
       ],
       [
        {
         "vi": "displacement",
         "en": "displacement"
        },
        {
         "vi": "/dɪsˈpleɪsmənt/",
         "en": "/dɪsˈpleɪsmənt/"
        },
        {
         "vi": "li độ",
         "en": "li độ"
        }
       ],
       [
        {
         "vi": "amplitude",
         "en": "amplitude"
        },
        {
         "vi": "/ˈæmplɪtjuːd/",
         "en": "/ˈæmplɪtjuːd/"
        },
        {
         "vi": "biên độ",
         "en": "biên độ"
        }
       ],
       [
        {
         "vi": "period",
         "en": "period"
        },
        {
         "vi": "/ˈpɪəriəd/",
         "en": "/ˈpɪəriəd/"
        },
        {
         "vi": "chu kì",
         "en": "chu kì"
        }
       ],
       [
        {
         "vi": "frequency",
         "en": "frequency"
        },
        {
         "vi": "/ˈfriːkwənsi/",
         "en": "/ˈfriːkwənsi/"
        },
        {
         "vi": "tần số",
         "en": "tần số"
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
     "oscillation",
     "/ˌɒsɪˈleɪʃn/",
     "dao động"
    ],
    [
     "periodic motion",
     "/ˌpɪəriˈɒdɪk ˈməʊʃn/",
     "chuyển động tuần hoàn"
    ],
    [
     "simple harmonic motion (SHM)",
     "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "dao động điều hoà"
    ],
    [
     "equilibrium position",
     "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "vị trí cân bằng"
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
    "vi": "Thí nghiệm thật: chuyển động tròn và lò xo",
    "en": "Real experiment: circular motion and a spring"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Chuyển động tròn đều và con lắc lò xo",
       "en": "Uniform circular motion and a mass on a spring"
      },
      "yt": "ZlleypTKfGY",
      "nguon": "YouTube – Harvard Natural Sciences Lecture Demonstrations, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Bóng của một quả cầu quay tròn đều và bóng của quả nặng trên lò xo được chiếu cạnh nhau lên màn.",
        "en": "The shadow of a ball moving in a circle and the shadow of a mass on a spring are projected side by side."
       },
       {
        "vi": "Hai bóng chuyển động thế nào so với nhau?",
        "en": "How do the two shadows move compared with each other?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai bóng chuyển động khớp nhau cho thấy dao động của lò xo",
       "en": "The two shadows moving together shows that the spring's oscillation"
      },
      "chon": [
       {
        "vi": "là hình chiếu của một chuyển động tròn đều.",
        "en": "is the projection of uniform circular motion."
       },
       {
        "vi": "nhanh dần đều.",
        "en": "speeds up uniformly."
       },
       {
        "vi": "không tuần hoàn.",
        "en": "is not periodic."
       },
       {
        "vi": "chỉ đi một chiều.",
        "en": "goes one way only."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vì thế ta mô tả được dao động bằng hàm cos, giống hình chiếu của điểm quay tròn.",
       "en": "So we can describe the oscillation with a cosine, like the projection of a point moving in a circle."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the two shadows. Do they move together?",
     "Xem hai bóng. Chúng chuyển động cùng nhau không?"
    ]
   ],
   "meo": "Làm thật: chiếu đèn pin lên một vật gắn mép đĩa quay để thấy bóng dao động trên tường."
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
      "vi": "Vật dao động có tốc độ lớn nhất ở đâu?",
      "en": "Where does an oscillating object move fastest?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Ở biên.",
       "en": "A. At the ends."
      },
      {
       "vi": "B. Ở vị trí cân bằng.",
       "en": "B. At the equilibrium position."
      },
      {
       "vi": "C. Như nhau ở mọi chỗ.",
       "en": "C. The same everywhere."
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
    "vi": "Đọc li độ trên mô phỏng",
    "en": "Read displacement on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Dao động điều hoà – hình chiếu chuyển động tròn (mô phỏng của Góc Lý Tin)",
       "en": "SHM – the projection of circular motion (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-dao-dong-dieu-hoa.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "20/12/2026: mở thử trên trang; x = A·cos(2πt/T + φ): A = 6 cm, T = 2 s, φ = 0 cho x(0,5 s) = 0, x(1 s) = −6 cm",
      "ds": [
       {
        "vi": "Đặt A = 6 cm, T = 2 s, φ = 0. Chạy rồi dừng ở t = 0; 0,5; 1; 1,5; 2 s, ghi li độ x.",
        "en": "Set A = 6 cm, T = 2 s, φ = 0. Run and pause at t = 0, 0.5, 1, 1.5, 2 s; record x."
       },
       {
        "vi": "Quan sát mũi tên vận tốc: ở đâu dài nhất, ở đâu bằng 0?",
        "en": "Watch the velocity arrow: where is it longest and where is it zero?"
       },
       {
        "vi": "Đổi φ, A, T và xem đồ thị thay đổi.",
        "en": "Change φ, A and T and watch the graph change."
       },
       {
        "vi": "Bấm Bắt đầu thử thách: tìm A, T, φ của đồ thị bí ẩn rồi bấm Kiểm tra.",
        "en": "Press Start challenge: find A, T and φ of the mystery graph, then press Check."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Pause the motion and read the displacement.",
     "Dừng chuyển động và đọc li độ."
    ]
   ],
   "lenh": [
    [
     "Find A, T and phi of the mystery graph.",
     "Tìm A, T, φ của đồ thị bí ẩn."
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
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "x (cm)",
        "en": "x (cm)"
       },
       {
        "vi": "Vận tốc",
        "en": "Velocity"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "0 (ở biên)",
         "en": "0 (at the end)"
        }
       ],
       [
        {
         "vi": "0,5",
         "en": "0.5"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "lớn nhất, hướng âm",
         "en": "largest, negative"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "−6",
         "en": "−6"
        },
        {
         "vi": "0 (ở biên)",
         "en": "0 (at the end)"
        }
       ],
       [
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "lớn nhất, hướng dương",
         "en": "largest, positive"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "0",
         "en": "0"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The motion repeats every two seconds.",
     "Chuyển động lặp lại sau mỗi hai giây."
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
    "vi": "Đồ thị x – t bằng bảng tính",
    "en": "Plot x – t in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tạo cột t từ 0 đến 4 s, bước 0,1 s. Cột x = 6*COS(2*PI()*t/2).",
       "en": "Make a column t from 0 to 4 s in steps of 0.1 s. Column x = 6*COS(2*PI()*t/2)."
      },
      {
       "vi": "Vẽ đồ thị, chấm thêm 5 số đo của nhóm: có nằm trên đường cong không?",
       "en": "Plot it and add your 5 readings: do they lie on the curve?"
      },
      {
       "vi": "Tính v_max = Aω và a_max = Aω² với A = 6 cm, ω = π rad/s.",
       "en": "Work out v_max = Aω and a_max = Aω² with A = 6 cm, ω = π rad/s."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: các số đo nằm đúng trên đường cos; v_max ≈ 18,8 cm/s; a_max ≈ 59,2 cm/s².",
      "en": "Sample result: the readings lie on the cosine curve; v_max ≈ 18.8 cm/s; a_max ≈ 59.2 cm/s²."
     }
    }
   ],
   "giang": [
    [
     "The graph of x against t is a cosine curve.",
     "Đồ thị x theo t là đường hình cos."
    ]
   ],
   "meo": "Năng lực số: hàm COS, PI, vẽ đồ thị hàm số."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Dao động điều hoà",
    "en": "Simple harmonic motion"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Dao động điều hoà là dao động mà li độ là hàm cos (hay sin) của thời gian: x = A·cos(ωt + φ).",
       "en": "SHM is an oscillation whose displacement is a cosine (or sine) of time: x = A·cos(ωt + φ)."
      },
      {
       "vi": "A: biên độ; ω = 2π/T = 2πf: tần số góc (rad/s); T: chu kì (s); f: tần số (Hz); (ωt + φ): pha; φ: pha ban đầu.",
       "en": "A: amplitude; ω = 2π/T = 2πf: angular frequency (rad/s); T: period (s); f: frequency (Hz); (ωt + φ): phase; φ: initial phase."
      }
     ]
    },
    {
     "p": {
      "vi": "Ở vị trí cân bằng tốc độ lớn nhất; ở biên tốc độ bằng 0.",
      "en": "Speed is greatest at equilibrium and zero at the ends."
     }
    }
   ],
   "giang": [
    [
     "Displacement is a cosine function of time.",
     "Li độ là hàm cos của thời gian."
    ]
   ],
   "lenh": [
    [
     "Name each quantity in English.",
     "Gọi tên từng đại lượng bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "angular frequency",
     "/ˈæŋɡjələ ˈfriːkwənsi/",
     "tần số góc"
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
      "vi": "Một vật dao động theo x = 5cos(4πt + π/3) cm. Tìm A, ω, T, f và li độ lúc t = 0.",
      "en": "An object oscillates as x = 5cos(4πt + π/3) cm. Find A, ω, T, f and x at t = 0."
     }
    },
    {
     "ds": [
      {
       "vi": "A = 5 cm; ω = 4π rad/s.",
       "en": "A = 5 cm; ω = 4π rad/s."
      },
      {
       "vi": "T = 2π/ω = 0,5 s; f = 1/T = 2 Hz.",
       "en": "T = 2π/ω = 0.5 s; f = 1/T = 2 Hz."
      },
      {
       "vi": "x(0) = 5cos(π/3) = 2,5 cm.",
       "en": "x(0) = 5cos(π/3) = 2.5 cm."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Read A and omega straight from the equation.",
     "Đọc A và ω ngay từ phương trình."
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
      "vi": "Đề: dao động có chu kì 2 s, biên độ 6 cm. Viết phương trình (φ = 0). Chatbot: “ω = 1/T = 0,5 rad/s, nên x = 6cos(0,5t) cm.”",
      "en": "Problem: an oscillation has period 2 s and amplitude 6 cm. Write its equation (φ = 0). A chatbot: “ω = 1/T = 0.5 rad/s, so x = 6cos(0.5t) cm.”"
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
        "vi": "Nhầm tần số góc với tần số: ω = 2π/T = π rad/s.",
        "en": "It confused angular frequency with frequency: ω = 2π/T = π rad/s."
       },
       {
        "vi": "Sai biên độ.",
        "en": "Wrong amplitude."
       },
       {
        "vi": "Phải dùng sin.",
        "en": "It should use sine."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Với ω = 0,5 rad/s chu kì là 4π ≈ 12,6 s, không phải 2 s. Đặt T = 2 s trên mô phỏng: phương trình hiện ra là x = 6cos(πt).",
       "en": "With ω = 0.5 rad/s the period would be 4π ≈ 12.6 s, not 2 s. Set T = 2 s on the simulation: it shows x = 6cos(πt)."
      }
     }
    }
   ],
   "giang": [
    [
     "Omega is two pi over T.",
     "ω bằng 2π chia T."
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
       "vi": "Vật dao động điều hoà với A = 4 cm, f = 5 Hz. Tốc độ cực đại là",
       "en": "An object in SHM has A = 4 cm and f = 5 Hz. Its maximum speed is"
      },
      "chon": [
       {
        "vi": "≈ 126 cm/s.",
        "en": "≈ 126 cm/s."
       },
       {
        "vi": "20 cm/s.",
        "en": "20 cm/s."
       },
       {
        "vi": "≈ 3950 cm/s.",
        "en": "≈ 3950 cm/s."
       },
       {
        "vi": "0,8 cm/s.",
        "en": "0.8 cm/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ω = 2πf = 10π rad/s; v_max = Aω = 40π ≈ 126 cm/s.",
       "en": "ω = 2πf = 10π rad/s; v_max = Aω = 40π ≈ 126 cm/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 1 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 1 practice test with solutions on Góc Lý Tin."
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
    "vi": "Dao động quanh ta",
    "en": "Oscillations around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhịp tim 72 lần/phút: chu kì khoảng 0,83 s, tần số 1,2 Hz.",
       "en": "A heart rate of 72 beats per minute: period about 0.83 s, frequency 1.2 Hz."
      },
      {
       "vi": "Máy đo địa chấn ghi dao động của mặt đất để biết động đất mạnh yếu.",
       "en": "Seismographs record ground oscillations to measure earthquakes."
      },
      {
       "vi": "Đồng hồ quả lắc, thạch anh trong đồng hồ điện tử dao động với tần số rất ổn định.",
       "en": "Pendulum clocks and the quartz crystal in a digital watch oscillate at very steady frequencies."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: em đếm nhịp tim của mình trong 15 s rồi tính chu kì và tần số.",
      "en": "Discuss: count your heartbeat for 15 s, then work out its period and frequency."
     }
    }
   ],
   "giang": [
    [
     "Count your pulse for fifteen seconds.",
     "Đếm mạch của em trong 15 giây."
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
        "oscillation",
        "dao động"
       ],
       [
        "periodic motion",
        "chuyển động tuần hoàn"
       ],
       [
        "simple harmonic motion (SHM)",
        "dao động điều hoà"
       ],
       [
        "equilibrium position",
        "vị trí cân bằng"
       ],
       [
        "displacement",
        "li độ"
       ],
       [
        "amplitude",
        "biên độ"
       ],
       [
        "period",
        "chu kì"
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
       "vi": "Viết phương trình dao động điều hoà và gọi tên các đại lượng bằng tiếng Anh.",
       "en": "Write the SHM equation and name each quantity in English."
      },
      {
       "vi": "Ở đâu vật dao động có tốc độ lớn nhất?",
       "en": "Where is an oscillating object fastest?"
      },
      {
       "vi": "T = 0,2 s. Tính f và ω.",
       "en": "T = 0.2 s. Find f and ω."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: f = 5 Hz, ω = 10π rad/s.",
      "en": "Answer to question 3: f = 5 Hz, ω = 10π rad/s."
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
      "vi": "Bài sau: mô tả dao động điều hoà, con lắc đơn. Về nhà làm đề tự luyện Bài 1 trên Góc Lý Tin.",
      "en": "Next lesson: describing SHM and the simple pendulum. At home, do the Lesson 1 practice test on Góc Lý Tin."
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
