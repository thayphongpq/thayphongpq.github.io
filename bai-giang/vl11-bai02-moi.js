/* Bài giảng song ngữ – Bài 2. Mô tả dao động điều hoà – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai02.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: T ≈ 2π√(l/g) (góc nhỏ). Trái Đất g = 9,8: l = 1 m → T ≈ 2,01 s (t₁₀ ≈ 20,1 s), f ≈ 0,50 Hz, ω ≈ 3,13 rad/s; l = 0,25 m → T ≈ 1,00 s; l = 0,5 m → 1,42 s; l = 2 m → 2,84 s. Mặt Trăng l = 1 m → T ≈ 4,94 s. g = 4π²l/T² ≈ 9,8 m/s². x₁ = 4cos(πt), x₂ = 4cos(πt + π) ngược pha. AI sai: chiều dài gấp đôi thì chu kì gấp đôi.
   Bài cũ vl11-bai02 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai02-moi",
 "tomTat": "../#/bai/bai-2-mo-ta-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 2. Mô tả dao động điều hoà (khung Góc Lý Tin)",
  "en": "Lesson 2. Describing simple harmonic motion (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 2 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Sợi dây dài khoảng 1 m, chùm chìa khoá hoặc đai ốc, thước dây, đồng hồ bấm giây trên điện thoại.",
     "en": "A string about 1 m long, a bunch of keys or a nut, a tape measure and a phone stopwatch."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, đọc công thức và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm trình bày bảng các đại lượng đặc trưng và lời giải Ví dụ 1 bằng tiếng Anh (2 phút), làm cả Worksheet 2. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, reading formulas aloud and a few English questions. Stronger classes: Level 3 – groups present the table of characteristic quantities and the solution of Example 1 in English (2 minutes) and do the whole of Worksheet 2. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Sáu từ khoá đầu (period, frequency, angular frequency, phase difference, in phase, antiphase), nghĩa và câu ví dụ theo bảng từ vựng Lesson 2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hai câu bị mất số đã điền (4π rad/s, π radians). Bốn từ cuối (amplitude, displacement, initial phase, phase) tổ bổ sung theo SGK, ghi rõ là bổ sung.",
   "tuVung": [
    {
     "tu": "period",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The pendulum has a period of 2.0 s, so it completes one oscillation every 2 seconds."
    },
    {
     "tu": "frequency",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "A tuning fork with a frequency of 256 Hz produces 256 oscillations every second."
    },
    {
     "tu": "angular frequency",
     "am": "/ˈæŋɡjələ ˈfriːkwənsi/",
     "nghia": "tần số góc",
     "cau": "The oscillator has an angular frequency of 4π rad/s."
    },
    {
     "tu": "phase difference",
     "am": "/feɪz ˈdɪfrəns/",
     "nghia": "độ lệch pha",
     "cau": "Phase difference describes how far one oscillation is ahead of or behind another."
    },
    {
     "tu": "in phase",
     "am": "/ɪn feɪz/",
     "nghia": "cùng pha",
     "cau": "Two objects oscillating in phase reach their maximum displacement at the same time."
    },
    {
     "tu": "antiphase",
     "am": "/ˈæntifeɪz/",
     "nghia": "ngược pha",
     "cau": "Two objects oscillating in antiphase move in opposite directions and have a phase difference of π radians."
    },
    {
     "tu": "amplitude (bổ sung)",
     "am": "/ˈæmplɪtjuːd/",
     "nghia": "biên độ",
     "cau": "The amplitude is the maximum displacement of the object from the equilibrium position."
    },
    {
     "tu": "displacement (bổ sung)",
     "am": "/dɪsˈpleɪsmənt/",
     "nghia": "li độ",
     "cau": "The displacement x tells us where the object is, measured from the equilibrium position."
    },
    {
     "tu": "initial phase (bổ sung)",
     "am": "/ɪˈnɪʃl feɪz/",
     "nghia": "pha ban đầu",
     "cau": "The initial phase tells us where the object is and which way it moves at t = 0."
    },
    {
     "tu": "phase (bổ sung)",
     "am": "/feɪz/",
     "nghia": "pha (dao động)",
     "cau": "The phase ωt + φ describes the state of the oscillation at time t."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "The period is the time taken for one complete oscillation.",
       "Frequency is the number of complete oscillations per second."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc đồ thị li độ – thời gian",
       "en": "Reading a displacement–time graph"
      },
      "mau": [
       "From the graph, the amplitude is 20 centimetres and the period is 2 seconds.",
       "At t = 0, the object is at the positive extreme position."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc công thức, tính toán có đơn vị",
       "en": "Reading formulas and calculating with units"
      },
      "mau": [
       "Omega equals two pi f, so omega is four pi radians per second.",
       "The phase at t = 2.5 s is 2.5 pi radians."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh hai dao động",
       "en": "Comparing two oscillations"
      },
      "mau": [
       "Oscillation A leads oscillation B by a quarter of a period.",
       "The two oscillations are in antiphase: when one is at +A, the other is at −A."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi ghép mảnh vào bảng đại lượng, đọc đồ thị (vị trí 1–5, Hình 2.1, Ví dụ 1), đọc công thức ω = 2πf, so sánh pha hai con lắc, đánh giá “mô hình AI” và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they match the puzzle pieces, read graphs (positions 1–5, Figure 2.1, Example 1), read ω = 2πf aloud, compare the phases of two pendulums, judge the “AI models” and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Li độ, biên độ, chu kì, tần số, tần số góc (ω = 2πf = 2π/T); pha, pha ban đầu; độ lệch pha của hai dao động cùng chu kì; cùng pha, ngược pha, sớm pha, trễ pha.",
     "en": "Displacement, amplitude, period, frequency, angular frequency (ω = 2πf = 2π/T); phase and initial phase; the phase difference of two oscillations with the same period; in phase, antiphase, leading, lagging."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa đại lượng, đọc đồ thị, đọc công thức và so sánh hai dao động khi làm nhóm, báo cáo và chơi trò chơi.",
     "en": "Use the key words and the sentence frames in b) to define quantities, read graphs, read formulas aloud and compare two oscillations in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ đồ thị và phương trình rút ra các đại lượng đặc trưng; suy luận ω từ tính tuần hoàn của hàm cos; chứng minh độ lệch pha không đổi; đánh giá độ tin cậy của mô hình dự báo li độ.",
     "en": "Get the characteristic quantities from graphs and equations; derive ω from the periodicity of the cosine function; prove that the phase difference is constant; judge how reliable a model that predicts displacement is."
    },
    "culture": {
     "vi": "Con lắc đồng hồ, động cơ đốt trong; nhịp tim trên điện tâm đồ; trung thực khi dùng kết quả AI trong báo cáo.",
     "en": "Pendulum clocks and engines; the heartbeat on an electrocardiogram (ECG); honesty when using AI results in reports."
    }
   },
   "phieu": {
    "tomTat": [
     "Period T is the time taken for one complete oscillation. Frequency f is the number of complete oscillations per unit time; its unit is the hertz (Hz) or 1/s.",
     "The angular frequency (in rad/s) is given by ω = 2πf = 2π/T.",
     "The phase ωt + φ gives the state of the oscillation at time t; the initial phase φ gives the state at t = 0.",
     "The phase difference between two simple harmonic motions of the same frequency is constant: Δφ = φ₁ − φ₂."
    ],
    "viDu": {
     "de": "The displacement (in cm) of an oscillating particle is x = 5cos(4πt + π/3), where t is the time in seconds. Determine: (a) the amplitude, angular frequency, frequency and period; (b) the initial phase and the phase at t = 0.5 s; (c) the displacement of the particle at t = 0.5 s.",
     "buoc": [
      "Step 1 – Compare with x = A cos(ωt + φ): A = 5 cm, ω = 4π rad/s, φ = π/3 rad.",
      "Step 2 – Use the formulas: f = ω/(2π) = 4π/(2π) = 2 Hz; T = 1/f = 0.5 s. The phase at t = 0.5 s is 4π × 0.5 + π/3 = 2π + π/3 = 7π/3 rad.",
      "Step 3 – Substitute t = 0.5 s: x = 5cos(7π/3) = 5cos(π/3) = 2.5 cm (after one full period the particle is back in the same state as at t = 0)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which quantity describes the time lag between two simple harmonic motions with the same period?",
      "chon": [
       "Displacement.",
       "Phase.",
       "Initial phase.",
       "Phase difference."
      ],
      "dung": 3,
      "dap": "D. The phase difference Δφ = 2πΔt/T is constant and tells us how far one oscillation is ahead of the other."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "period",
        "chu kì"
       ],
       [
        "angular frequency",
        "tần số góc"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ],
       [
        "antiphase",
        "ngược pha"
       ]
      ],
      "dap": "1 – chu kì; 2 – tần số góc; 3 – độ lệch pha; 4 – ngược pha."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The period is the time taken for one ______ oscillation. Frequency is the number of complete oscillations per ______.",
      "dap": "complete; second (unit time)."
     },
     {
      "loai": "dungSai",
      "de": "A mass on a spring oscillates up and down. The highest point is 0.10 m above the lowest point. The mass completes 200 oscillations in 20 s.",
      "y": [
       {
        "en": "The amplitude of the oscillation is 10 cm.",
        "dung": false
       },
       {
        "en": "The period of the oscillation is 100 ms.",
        "dung": true
       },
       {
        "en": "The frequency of the oscillation is 0.1 Hz.",
        "dung": false
       },
       {
        "en": "A graph showing 2.5 complete oscillations covers 0.25 s.",
        "dung": true
       }
      ],
      "dap": "a False: A = 0.10/2 = 0.05 m = 5 cm. b True: T = 20/200 = 0.1 s = 100 ms. c False: f = 1/T = 10 Hz. d True: 2.5 × 0.1 s = 0.25 s."
     },
     {
      "loai": "tinh",
      "de": "A particle undergoes simple harmonic motion with an amplitude of 12 cm and a frequency of 4.0 Hz. At t = 0 it is at its maximum negative displacement. Determine the period, the angular frequency, the initial phase and the equation of the oscillation.",
      "dap": "T = 1/f = 0.25 s; ω = 2πf = 8π rad/s ≈ 25.1 rad/s; at t = 0, x = −A so cos φ = −1 and φ = π rad; x = 12cos(8πt + π) (cm)."
     },
     {
      "loai": "tinh",
      "de": "The first particle oscillates according to x₁ = 4cos(2πt) (cm). A second particle has the same amplitude and frequency but leads the first by one-sixth of a period. Write the equation of motion of the second particle.",
      "dap": "Δφ = 2π × (1/6) = π/3 rad; the second particle leads, so φ₂ = 0 + π/3: x₂ = 4cos(2πt + π/3) (cm)."
     },
     {
      "loai": "giaiThich",
      "de": "Why do scientists and engineers use the phase difference rather than the phase itself?",
      "dap": "The phase ωt + φ changes with time, but for two oscillations with the same period the phase difference (ωt + φ₁) − (ωt + φ₂) = φ₁ − φ₂ does not depend on the moment of observation, so it is a fixed, useful number."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 2, Lesson 2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): câu 1 (lò xo, 200 dao động trong 20 s) viết thành câu đúng/sai; câu 2 giữ nguyên số (T = 0,25 s, ω = 8π rad/s, φ = π); câu 3 bản chữ mất phương trình hạt thứ nhất nên chọn x₁ = 4cos(2πt) cm; câu 4 (Figure 2.1) mất hình nên bỏ; ví dụ mẫu mất công thức nên soạn lại. Thêm câu chọn (SGK câu hỏi 1), nối cột, điền khuyết, câu giải thích."
   },
   "docCongThuc": [
    [
     "x = A cos(ωt + φ)",
     "x equals A cos of omega t plus phi",
     "The equation of simple harmonic motion."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "Frequency is the reciprocal of the period."
    ],
    [
     "ω = 2πf = 2π/T",
     "omega equals two pi f, which equals two pi over T",
     "Angular frequency in radians per second."
    ],
    [
     "Δφ = φ₁ − φ₂",
     "delta phi equals phi one minus phi two",
     "The phase difference of two oscillations with the same period."
    ],
    [
     "Δφ = 2πΔt/T",
     "delta phi equals two pi delta t over T",
     "A time lag of a quarter of a period gives a phase difference of pi over two."
    ],
    [
     "1 Hz = 1 s⁻¹",
     "one hertz equals one per second",
     "One complete oscillation every second."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng định nghĩa, kí hiệu, đơn vị của biên độ, chu kì, tần số, tần số góc, pha ban đầu, độ lệch pha.",
      "en": "Gives correct definitions, symbols and units of amplitude, period, frequency, angular frequency, initial phase and phase difference."
     },
     {
      "vi": "Đọc được A, T, f, ω, φ từ đồ thị li độ – thời gian hoặc phương trình; viết được phương trình dao động.",
      "en": "Reads A, T, f, ω and φ from a displacement–time graph or an equation; writes the equation of an oscillation."
     },
     {
      "vi": "Xác định được độ lệch pha, nhận biết hai dao động cùng pha, ngược pha, sớm pha, trễ pha.",
      "en": "Finds the phase difference and recognises oscillations that are in phase, in antiphase, leading or lagging."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: period, frequency, angular frequency, phase difference, in phase, antiphase.",
      "en": "Uses the key words correctly: period, frequency, angular frequency, phase difference, in phase, antiphase."
     },
     {
      "vi": "Đọc đúng công thức “omega equals two pi f” và nêu kết quả có đơn vị (“two hertz”, “four pi radians per second”).",
      "en": "Reads “omega equals two pi f” correctly and gives results with units (“two hertz”, “four pi radians per second”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Một vật thực hiện 10 dao động trong 5 s. Tính T, f, ω. (Đáp số: 0,5 s; 2 Hz; 4π rad/s)",
      "en": "An object makes 10 oscillations in 5 s. Find T, f and ω. (Answer: 0.5 s; 2 Hz; 4π rad/s)"
     },
     {
      "vi": "Hai dao động x₁ = 3cos(πt) cm và x₂ = 3cos(πt + π) cm cùng pha hay ngược pha? (Ngược pha)",
      "en": "Are x₁ = 3cos(πt) cm and x₂ = 3cos(πt + π) cm in phase or in antiphase? (In antiphase)"
     },
     {
      "vi": "Viết nghĩa của period, angular frequency, phase difference.",
      "en": "Give the meaning of period, angular frequency and phase difference."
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
     "vi": "Gợi tò mò về đồng hồ quả lắc; làm con lắc thật; dự đoán.",
     "en": "Spark curiosity about pendulum clocks; make a real pendulum; predict."
    },
    "noiDung": {
     "vi": "Con lắc chìa khoá; câu dự đoán.",
     "en": "Key pendulum; prediction question."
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
     "vi": "Đo t₁₀, T khi đổi l, biên độ và nơi làm thí nghiệm.",
     "en": "Measure t₁₀ and T while changing l, amplitude and location."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-con-lac-don; bảng số liệu.",
     "en": "Simulation vl11-con-lac-don; data table."
    },
    "sanPham": {
     "vi": "Bảng l, T, T².",
     "en": "A table of l, T, T²."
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
     "vi": "Vẽ T² theo l, tìm g từ hệ số góc.",
     "en": "Plot T² against l and find g from the slope."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
    },
    "sanPham": {
     "vi": "Đồ thị, giá trị g.",
     "en": "Graph and value of g."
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
     "vi": "Kiến thức: các đại lượng mô tả dao động điều hoà",
     "en": "Explain: the quantities that describe SHM"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu T, f, ω, pha, độ lệch pha song ngữ; giải ví dụ.",
     "en": "State T, f, ω, phase and phase difference in both languages; solve an example."
    },
    "noiDung": {
     "vi": "T = 1/f; ω = 2π/T = 2πf; Δφ = 0 cùng pha, Δφ = π ngược pha.",
     "en": "T = 1/f; ω = 2π/T = 2πf; Δφ = 0 in phase, Δφ = π antiphase."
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
     "vi": "Phản biện lời giải AI nói T tỉ lệ với l.",
     "en": "Question an AI claim that T is proportional to l."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số đo.",
     "en": "The mistake shown with readings."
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
     "vi": "Luyện tập, vận dụng vào đồng hồ, xích đu; củng cố từ vựng.",
     "en": "Practise and apply to clocks and swings; review vocabulary."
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
    "vi": "Bài 2. Mô tả dao động điều hoà",
    "en": "Lesson 2. Describing simple harmonic motion"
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
      "vi": "Con lắc làm bằng dây và chùm chìa khoá → đo chu kì con lắc đơn trên mô phỏng → tự tìm T, f, ω và quan hệ T với chiều dài → kiểm chứng, phản biện cùng AI",
      "en": "A pendulum made of string and a bunch of keys → measure the simple pendulum's period on the simulation → find T, f, ω and how T depends on length yourself → check and question it with AI"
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
     "Good morning, class. A grandfather clock ticks once every second. How does it keep such good time?",
     "Chào cả lớp. Đồng hồ quả lắc tích tắc đúng mỗi giây một lần. Vì sao nó chạy chính xác như vậy?"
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
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-con-lac-don (l 0,2–2 m, biên độ góc 2–30°, Trái Đất/Mặt Trăng/Sao Hoả; chu kì tính đúng theo tích phân elliptic; bảng t₁₀, T, T², g). Bài cũ (vl11-bai02) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** chu kì, tần số, tần số góc, pha và độ lệch pha của dao động điều hoà.",
       "en": "**Recognise** the period, frequency, angular frequency, phase and phase difference of SHM."
      },
      {
       "vi": "**Đo chu kì con lắc đơn trên mô phỏng** bằng cách đo 10 dao động, xử lí T² theo l bằng bảng tính.",
       "en": "**Measure a simple pendulum's period on the simulation** by timing 10 swings and analyse T² against l in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** các đại lượng T, f, ω và khái niệm cùng pha, ngược pha.",
       "en": "**State T, f, ω and the ideas of in phase and antiphase in Vietnamese and in English**."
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
         "vi": "Làm con lắc bằng chìa khoá; dự đoán",
         "en": "Make a key pendulum; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo chu kì trên mô phỏng",
         "en": "Measure the period on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: T² theo l",
         "en": "Spreadsheet: T² against l"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Chu kì, tần số, pha song ngữ",
         "en": "Period, frequency, phase in two languages"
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
         "vi": "Đề có lời giải trên trang, đồng hồ, xích đu",
         "en": "Practice test with solutions on the site, clocks, swings"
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu số từ đồ thị li độ – thời gian, kiểm tra trạng thái dao động tại các thời điểm khác nhau có đúng không.",
         "en": "Evaluate digital data from a displacement–time graph and check the state of the oscillation at different times."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ số (Google Docs, Padlet) để nhóm cùng thảo luận, viết báo cáo về độ lệch pha.",
         "en": "Suggest digital tools (Google Docs, Padlet) for the group to discuss and write a report on phase difference together."
        }
       ],
       [
        {
         "vi": "5.4.NC1a",
         "en": "5.4.NC1a"
        },
        {
         "vi": "Tự đánh giá năng lực số của mình cần cải thiện ở điểm nào (ví dụ: đọc đồ thị số hoá).",
         "en": "Decide which digital skill you need to improve (for example, reading digital graphs)."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu AI dùng dữ liệu để “huấn luyện” mô hình dự báo li độ; đánh giá độ tin cậy của mô hình so với số đo thật.",
         "en": "Understand that AI uses data to “train” a model that predicts displacement; judge how reliable the model is compared with real measurements."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Trung thực, liêm chính khi dùng kết quả phân tích độ lệch pha của AI trong báo cáo học tập.",
         "en": "Be honest when you use AI results about phase difference in your reports."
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
       ],
       [
        {
         "vi": "angular frequency",
         "en": "angular frequency"
        },
        {
         "vi": "/ˈæŋɡjələ ˈfriːkwənsi/",
         "en": "/ˈæŋɡjələ ˈfriːkwənsi/"
        },
        {
         "vi": "tần số góc",
         "en": "tần số góc"
        }
       ],
       [
        {
         "vi": "phase difference",
         "en": "phase difference"
        },
        {
         "vi": "/feɪz ˈdɪfrəns/",
         "en": "/feɪz ˈdɪfrəns/"
        },
        {
         "vi": "độ lệch pha",
         "en": "độ lệch pha"
        }
       ],
       [
        {
         "vi": "in phase",
         "en": "in phase"
        },
        {
         "vi": "/ɪn feɪz/",
         "en": "/ɪn feɪz/"
        },
        {
         "vi": "cùng pha",
         "en": "cùng pha"
        }
       ],
       [
        {
         "vi": "antiphase",
         "en": "antiphase"
        },
        {
         "vi": "/ˈæntifeɪz/",
         "en": "/ˈæntifeɪz/"
        },
        {
         "vi": "ngược pha",
         "en": "ngược pha"
        }
       ],
       [
        {
         "vi": "amplitude (bổ sung)",
         "en": "amplitude (bổ sung)"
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
         "vi": "displacement (bổ sung)",
         "en": "displacement (bổ sung)"
        },
        {
         "vi": "/dɪsˈpleɪsmənt/",
         "en": "/dɪsˈpleɪsmənt/"
        },
        {
         "vi": "li độ",
         "en": "li độ"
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
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ],
    [
     "angular frequency",
     "/ˈæŋɡjələ ˈfriːkwənsi/",
     "tần số góc"
    ],
    [
     "phase difference",
     "/feɪz ˈdɪfrəns/",
     "độ lệch pha"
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
    "vi": "Thí nghiệm thật tại lớp: con lắc chìa khoá",
    "en": "Real experiment in class: a key pendulum"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Buộc chùm chìa khoá vào sợi dây dài khoảng 1 m, treo lên mép bàn.",
       "en": "Tie a bunch of keys to a string about 1 m long and hang it from the edge of a desk."
      },
      {
       "vi": "Kéo lệch một góc nhỏ rồi thả. Bấm giờ 10 dao động.",
       "en": "Pull it aside a little and let go. Time 10 swings."
      },
      {
       "vi": "Rút ngắn dây còn khoảng 25 cm, đo lại.",
       "en": "Shorten the string to about 25 cm and time again."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dây ngắn hơn thì con lắc",
       "en": "With a shorter string the pendulum"
      },
      "chon": [
       {
        "vi": "dao động nhanh hơn (chu kì nhỏ hơn).",
        "en": "swings faster (shorter period)."
       },
       {
        "vi": "dao động chậm hơn.",
        "en": "swings more slowly."
       },
       {
        "vi": "không đổi.",
        "en": "is unchanged."
       },
       {
        "vi": "không dao động.",
        "en": "stops swinging."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dây 1 m: khoảng 2 s một dao động; dây 25 cm: khoảng 1 s.",
       "en": "A 1 m string: about 2 s per swing; 25 cm: about 1 s."
      }
     }
    }
   ],
   "giang": [
    [
     "Time ten swings, then divide by ten.",
     "Bấm giờ 10 dao động rồi chia 10."
    ]
   ],
   "meo": "Đo 10 dao động để giảm sai số do phản xạ bấm giờ."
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
      "vi": "Tăng chiều dài dây lên gấp 4 lần thì chu kì",
      "en": "If the string is made 4 times longer, the period"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp 4 lần.",
       "en": "A. becomes 4 times longer."
      },
      {
       "vi": "B. gấp 2 lần.",
       "en": "B. doubles."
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
   "meo": "Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo chu kì trên mô phỏng",
    "en": "Measure the period on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Con lắc đơn (mô phỏng của Góc Lý Tin)",
       "en": "Simple pendulum (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-con-lac-don.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; Trái Đất, l = 1 m, α₀ = 8° cho T ≈ 2,01 s",
      "ds": [
       {
        "vi": "Trái Đất, α₀ = 8°. Đổi l = 0,25; 0,5; 1; 2 m, đo thời gian 10 dao động, tính T.",
        "en": "Earth, α₀ = 8°. Try l = 0.25, 0.5, 1, 2 m; time 10 swings and work out T."
       },
       {
        "vi": "Giữ l = 1 m, đổi α₀ = 4° và 8°: T có đổi không?",
        "en": "Keep l = 1 m and try α₀ = 4° and 8°: does T change?"
       },
       {
        "vi": "Chuyển sang Mặt Trăng với l = 1 m: T bằng bao nhiêu?",
        "en": "Switch to the Moon with l = 1 m: what is T?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change only one quantity at a time.",
     "Mỗi lần chỉ đổi một đại lượng."
    ]
   ],
   "lenh": [
    [
     "Work out the frequency from the period.",
     "Tính tần số từ chu kì."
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
        "vi": "l (m)",
        "en": "l (m)"
       },
       {
        "vi": "T (s)",
        "en": "T (s)"
       },
       {
        "vi": "T² (s²)",
        "en": "T² (s²)"
       },
       {
        "vi": "f (Hz)",
        "en": "f (Hz)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,25",
         "en": "0.25"
        },
        {
         "vi": "1,00",
         "en": "1.00"
        },
        {
         "vi": "1,01",
         "en": "1.01"
        },
        {
         "vi": "1,00",
         "en": "1.00"
        }
       ],
       [
        {
         "vi": "0,5",
         "en": "0.5"
        },
        {
         "vi": "1,42",
         "en": "1.42"
        },
        {
         "vi": "2,02",
         "en": "2.02"
        },
        {
         "vi": "0,70",
         "en": "0.70"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "2,01",
         "en": "2.01"
        },
        {
         "vi": "4,04",
         "en": "4.04"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "2,84",
         "en": "2.84"
        },
        {
         "vi": "8,07",
         "en": "8.07"
        },
        {
         "vi": "0,35",
         "en": "0.35"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Four times the length gives twice the period.",
     "Chiều dài gấp bốn thì chu kì gấp đôi."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng. Mặt Trăng: T ≈ 4,94 s."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị T² theo l bằng bảng tính",
    "en": "T² against l in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thêm cột T² = T^2. Vẽ T² theo l, thêm đường xu hướng qua gốc.",
       "en": "Add a column T² = T^2. Plot T² against l with a trendline through the origin."
      },
      {
       "vi": "Hệ số góc k = 4π²/g, nên g = 4*PI()^2/k.",
       "en": "The slope k = 4π²/g, so g = 4*PI()^2/k."
      },
      {
       "vi": "So g tìm được với 9,8 m/s².",
       "en": "Compare your g with 9.8 m/s²."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: T² tỉ lệ thuận với l, hệ số góc ≈ 4,03 s²/m, g ≈ 9,8 m/s².",
      "en": "Sample result: T² is proportional to l, slope ≈ 4.03 s²/m, g ≈ 9.8 m/s²."
     }
    }
   ],
   "giang": [
    [
     "A straight line through the origin shows direct proportion.",
     "Đường thẳng qua gốc cho thấy tỉ lệ thuận."
    ]
   ],
   "meo": "Năng lực số: biến đổi dữ liệu (T → T²) để được đường thẳng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Các đại lượng mô tả dao động",
    "en": "Quantities that describe an oscillation"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chu kì T: thời gian thực hiện một dao động toàn phần (s). Tần số f = 1/T: số dao động trong 1 s (Hz). Tần số góc ω = 2π/T = 2πf (rad/s).",
       "en": "Period T: the time for one full oscillation (s). Frequency f = 1/T: oscillations per second (Hz). Angular frequency ω = 2π/T = 2πf (rad/s)."
      },
      {
       "vi": "Pha (ωt + φ) cho biết trạng thái dao động. Độ lệch pha của hai dao động cùng tần số: Δφ = φ₂ − φ₁.",
       "en": "The phase (ωt + φ) tells the state of the oscillation. Phase difference of two oscillations with the same frequency: Δφ = φ₂ − φ₁."
      },
      {
       "vi": "Δφ = 0: cùng pha; Δφ = π: ngược pha; Δφ = π/2: vuông pha. Con lắc đơn dao động nhỏ: T = 2π√(l/g).",
       "en": "Δφ = 0: in phase; Δφ = π: antiphase; Δφ = π/2: in quadrature. A simple pendulum with small swings: T = 2π√(l/g)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Two oscillations in antiphase are always moving in opposite directions.",
     "Hai dao động ngược pha luôn chuyển động ngược chiều nhau."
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
     "phase difference",
     "/feɪz ˈdɪfrəns/",
     "độ lệch pha"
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
      "vi": "Hai dao động x₁ = 4cos(πt) cm và x₂ = 4cos(πt + π) cm. Tìm T, f và độ lệch pha. Khi x₁ = 4 cm thì x₂ bằng bao nhiêu?",
      "en": "Two oscillations x₁ = 4cos(πt) cm and x₂ = 4cos(πt + π) cm. Find T, f and the phase difference. When x₁ = 4 cm, what is x₂?"
     }
    },
    {
     "ds": [
      {
       "vi": "ω = π rad/s → T = 2 s, f = 0,5 Hz.",
       "en": "ω = π rad/s → T = 2 s, f = 0.5 Hz."
      },
      {
       "vi": "Δφ = π: ngược pha.",
       "en": "Δφ = π: antiphase."
      },
      {
       "vi": "x₁ = 4 cm thì x₂ = −4 cm.",
       "en": "When x₁ = 4 cm, x₂ = −4 cm."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "In antiphase, one is at the top when the other is at the bottom.",
     "Ngược pha: một vật ở biên trên thì vật kia ở biên dưới."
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
      "vi": "Câu hỏi: con lắc dài 1 m có chu kì 2 s. Dây dài 2 m thì chu kì bao nhiêu? Chatbot: “Chu kì tỉ lệ với chiều dài nên T = 4 s.”",
      "en": "Question: a 1 m pendulum has a period of 2 s. What is the period for 2 m? A chatbot: “The period is proportional to the length, so T = 4 s.”"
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
        "vi": "T tỉ lệ với căn bậc hai của l: T = 2·√2 ≈ 2,83 s.",
        "en": "T is proportional to the square root of l: T = 2 × √2 ≈ 2.83 s."
       },
       {
        "vi": "T không phụ thuộc l.",
        "en": "T does not depend on l."
       },
       {
        "vi": "T tỉ lệ nghịch với l.",
        "en": "T is inversely proportional to l."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: l = 2 m cho T ≈ 2,84 s, không phải 4 s.",
       "en": "Simulation: l = 2 m gives T ≈ 2.84 s, not 4 s."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the claim against your table.",
     "Đối chiếu khẳng định với bảng số liệu."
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
       "vi": "Một vật thực hiện 30 dao động trong 15 s. Tần số góc là",
       "en": "An object makes 30 oscillations in 15 s. Its angular frequency is"
      },
      "chon": [
       {
        "vi": "4π rad/s.",
        "en": "4π rad/s."
       },
       {
        "vi": "2 rad/s.",
        "en": "2 rad/s."
       },
       {
        "vi": "π rad/s.",
        "en": "π rad/s."
       },
       {
        "vi": "0,5 rad/s.",
        "en": "0.5 rad/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 15/30 = 0,5 s; f = 2 Hz; ω = 2πf = 4π rad/s.",
       "en": "T = 15/30 = 0.5 s; f = 2 Hz; ω = 2πf = 4π rad/s."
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
    "vi": "Con lắc quanh ta",
    "en": "Pendulums around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đồng hồ quả lắc dùng con lắc dài khoảng 1 m, mỗi lần qua vị trí cân bằng mất 1 s.",
       "en": "Pendulum clocks use a pendulum about 1 m long, taking 1 s per swing through the middle."
      },
      {
       "vi": "Đồng hồ chạy chậm thì rút ngắn quả lắc một chút.",
       "en": "If the clock runs slow, the pendulum is shortened a little."
      },
      {
       "vi": "Đẩy xích đu đúng nhịp, tức cùng pha với dao động, thì xích đu lên cao dần.",
       "en": "Pushing a swing at the right moment, in phase with its motion, makes it go higher."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: đồng hồ quả lắc mang lên Mặt Trăng chạy nhanh hay chậm?",
      "en": "Discuss: would a pendulum clock run fast or slow on the Moon?"
     }
    }
   ],
   "giang": [
    [
     "Push the swing in phase with its motion.",
     "Đẩy xích đu cùng pha với dao động."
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
        "period",
        "chu kì"
       ],
       [
        "frequency",
        "tần số"
       ],
       [
        "angular frequency",
        "tần số góc"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ],
       [
        "in phase",
        "cùng pha"
       ],
       [
        "antiphase",
        "ngược pha"
       ],
       [
        "amplitude (bổ sung)",
        "biên độ"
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
       "vi": "Viết quan hệ giữa T, f và ω, đọc bằng tiếng Anh.",
       "en": "Write the relation between T, f and ω and read it in English."
      },
      {
       "vi": "Hai dao động ngược pha có độ lệch pha bằng bao nhiêu?",
       "en": "What is the phase difference of two oscillations in antiphase?"
      },
      {
       "vi": "f = 5 Hz. Tính T và ω.",
       "en": "f = 5 Hz. Find T and ω."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: T = 0,2 s, ω = 10π rad/s.",
      "en": "Answer to question 3: T = 0.2 s, ω = 10π rad/s."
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
      "vi": "Bài sau: vận tốc, gia tốc trong dao động điều hoà. Về nhà làm đề tự luyện Bài 2 trên Góc Lý Tin.",
      "en": "Next lesson: velocity and acceleration in SHM. At home, do the Lesson 2 practice test on Góc Lý Tin."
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
