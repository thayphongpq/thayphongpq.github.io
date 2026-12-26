/* Bài giảng song ngữ – Bài 25. Năng lượng và công suất điện – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai25.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: P = U²/R, A = Pt, Q = mcΔt = 0,9·A. U = 220 V, R = 48,4 Ω: P = 1000 W, I ≈ 4,55 A; 1 kg nước 25 → 100 °C: Q = 315 000 J, A = 350 000 J, t = 350 s ≈ 5,8 phút; A ≈ 0,097 kWh. U = 110 V cùng R: P = 250 W, t = 1400 s. AI sai: điện áp giảm một nửa thì công suất giảm một nửa.
   Bài cũ vl11-bai25 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai25-moi",
 "tomTat": "../#/bai/bai-25-nang-luong-va-cong-suat-dien",
 "tieuDe": {
  "vi": "Bài 25. Năng lượng và công suất điện (khung Góc Lý Tin)",
  "en": "Lesson 25. Electrical energy and power (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 31 (tiết 61–62) theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một vài thiết bị có nhãn công suất (ấm điện, bóng đèn, sạc), hoá đơn tiền điện cũ.",
     "en": "A few appliances with power labels (kettle, bulb, charger) and an old electricity bill."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 25 bằng tiếng Anh (worked example ở slide 15, câu 4 ở slide 14); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The rated power of this kettle is one thousand watts” và cách đọc “W equals U I t”. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh bảng so sánh chi phí đèn LED – đèn sợi đốt và tiền điện của lớp học. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 25 in English (the worked example on slide 15, question 4 on slide 14), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The rated power of this kettle is one thousand watts” and reading “W equals U I t” aloud. Stronger classes: Level 3 – groups present their LED versus filament cost table and their classroom electricity bill in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Lấy đúng bảng từ vựng Lesson 25 – Electrical power and energy (7 từ: electrical power, electrical work, electrical energy, rated power, kilowatt-hour (kWh), electricity meter, efficiency) và câu “Word in context” của tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); tài liệu không có phiên âm – phiên âm Anh–Anh do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "electrical power",
     "am": "/ɪˈlektrɪkl ˈpaʊə/",
     "nghia": "công suất điện",
     "cau": "Electrical power is the rate at which electrical energy is transferred or consumed."
    },
    {
     "tu": "electrical work",
     "am": "/ɪˈlektrɪkl wɜːk/",
     "nghia": "công của dòng điện",
     "cau": "Electrical work is the energy transferred when electric charges move through a potential difference."
    },
    {
     "tu": "electrical energy",
     "am": "/ɪˈlektrɪkl ˈenədʒi/",
     "nghia": "điện năng",
     "cau": "Electrical energy is converted into light, heat, or mechanical energy in electrical devices."
    },
    {
     "tu": "rated power",
     "am": "/ˈreɪtɪd ˈpaʊə/",
     "nghia": "công suất định mức",
     "cau": "Rated power is the electrical power consumed by a device when it operates normally."
    },
    {
     "tu": "kilowatt-hour (kWh)",
     "am": "/ˈkɪləwɒt ˈaʊə/",
     "nghia": "kilôoát giờ",
     "cau": "Electrical energy consumed in homes is commonly measured in kilowatt-hours (kWh)."
    },
    {
     "tu": "electricity meter",
     "am": "/ɪˌlekˈtrɪsəti ˈmiːtə/",
     "nghia": "công tơ điện",
     "cau": "An electricity meter records the electrical energy consumed by a household."
    },
    {
     "tu": "efficiency",
     "am": "/ɪˈfɪʃnsi/",
     "nghia": "hiệu suất",
     "cau": "An LED lamp has a higher energy efficiency than a filament lamp because a greater proportion of the electrical energy is converted into light."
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
       "The electrical energy used by a circuit is equal to the work done by the electric force in moving the charges.",
       "Electrical power is the electrical energy used per unit time. Its unit is the watt."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc số liệu định mức, đổi đơn vị",
       "en": "Reading ratings and converting units"
      },
      "mau": [
       "This kettle is rated at two hundred and twenty volts, one thousand watts.",
       "One kilowatt-hour is equal to three point six times ten to the six joules."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, nêu quan hệ nhân quả",
       "en": "Comparing and explaining cause and effect"
      },
      "mau": [
       "The LED lamp uses five times less energy than the filament lamp.",
       "The more electricity we use, the higher the price of each kilowatt-hour."
      ]
     },
     {
      "chucNang": {
       "vi": "Trình bày lời giải",
       "en": "Presenting a solution"
      },
      "mau": [
       "First, we find the resistance from the rated values. Then we use P equals U squared over R.",
       "The energy used is P times t, so it is zero point two five kilowatt-hours."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc hoá đơn tiền điện và nhãn thiết bị, giải thích sự chuyển hoá năng lượng, trình bày bảng so sánh chi phí trên bảng tính, chỉ ra lỗi trong lời giải của AI, giải bài tập theo nhóm, chơi ô chữ, hộp quà, đúng/sai, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they read an electricity bill and appliance labels, explain energy transfers, present their cost table from the spreadsheet, find the mistakes in an AI solution, solve problems in groups, play the crossword, mystery boxes, true/false and matching games, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Năng lượng điện tiêu thụ W = A = UIt; đơn vị J, kWh (1 kWh = 3,6·10⁶ J), công tơ điện; định luật Joule – Lenz Q = I²Rt; công suất điện P = W/t = UI = I²R = U²/R; công suất định mức; tiền điện bậc thang.",
     "en": "Electrical energy used W = A = UIt; units J and kWh (1 kWh = 3.6 × 10⁶ J), the electricity meter; Joule's law Q = I²Rt; electrical power P = W/t = UI = I²R = U²/R; rated power; tiered electricity prices."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, đọc số định mức, so sánh và trình bày lời giải trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to define, read ratings, compare and present solutions in group work, reports and games."
    },
    "cognition": {
     "vi": "Suy ra W = UIt từ A = qU và q = It; suy ra Q = I²Rt = U²t/R cho đoạn mạch thuần điện trở; lập mô hình chi phí trên bảng tính và lập luận về hiệu quả kinh tế; đánh giá lời giải của AI; phân tích ý nghĩa giá điện bậc thang.",
     "en": "Deriving W = UIt from A = qU and q = It; deriving Q = I²Rt = U²t/R for a purely resistive circuit; building a cost model in a spreadsheet and arguing about value for money; judging an AI solution; analysing why electricity prices are tiered."
    },
    "culture": {
     "vi": "Hoá đơn tiền điện, công tơ điện trong gia đình; tiết kiệm điện, đèn LED; đơn vị oát mang tên James Watt, định luật mang tên Joule và Lenz.",
     "en": "Household electricity bills and meters; saving electricity and LED lighting; the watt is named after James Watt, the law after Joule and Lenz."
    }
   },
   "phieu": {
    "tomTat": [
     "The electrical energy consumed by a circuit is equal to the work done in moving electric charges around the circuit: W = qU = UIt (J). (The worksheet writes W = qV = VIt, where V is the potential difference.)",
     "For a purely resistive circuit, the thermal energy produced is given by Joule's law: Q = I²Rt = U²t/R.",
     "The electrical power of a circuit is the rate at which it consumes electrical energy: P = W/t = UI (W). For a resistor, P = I²R = U²/R.",
     "In daily life, electrical energy is measured in kilowatt-hours: 1 kWh = 3.6 × 10⁶ J. An electricity meter records the energy used. The rated power is the power of a device at its rated voltage."
    ],
    "viDu": {
     "de": "An energy-efficient light bulb is rated at 230 V, 15 W. When connected to a 230 V mains supply, it operates at its rated power. Calculate: a) the current in the bulb; b) the resistance of the bulb.",
     "buoc": [
      "Step 1 – Known quantities: U = 230 V, P = 15 W. The bulb works at its rated power.",
      "Step 2 – Use P = UI: I = P/U = 15/230 = 0.0652 A.",
      "Step 3 – Use P = U²/R: R = U²/P = 230²/15 = 3.53 × 10³ Ω."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Electrical energy used by a household is measured with",
      "chon": [
       "an ohmmeter.",
       "a voltmeter.",
       "an electricity meter.",
       "an ammeter."
      ],
      "dung": 2,
      "dap": "C. An electricity meter records the energy used, in kWh."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "electrical power",
        "công suất điện"
       ],
       [
        "rated power",
        "công suất định mức"
       ],
       [
        "electricity meter",
        "công tơ điện"
       ],
       [
        "efficiency",
        "hiệu suất"
       ]
      ],
      "dap": "1 – công suất điện; 2 – công suất định mức; 3 – công tơ điện; 4 – hiệu suất."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: 1 kWh = ______ J. The unit of electrical power is the ______. A kettle marked 220 V – 1000 W uses 1000 W only when the voltage is ______.",
      "dap": "3.6 × 10⁶; watt (W); 220 V (its rated voltage)."
     },
     {
      "loai": "dungSai",
      "de": "A lamp is marked 220 V – 100 W.",
      "y": [
       {
        "en": "At 220 V, the current in the lamp is about 0.45 A.",
        "dung": true
       },
       {
        "en": "Its resistance (at normal brightness) is 484 Ω.",
        "dung": true
       },
       {
        "en": "If it works normally for 10 hours, it uses 10 kWh.",
        "dung": false
       },
       {
        "en": "At 110 V (same resistance), its power is 50 W.",
        "dung": false
       }
      ],
      "dap": "a True: I = P/U = 100/220 ≈ 0.45 A. b True: R = U²/P = 220²/100 = 484 Ω. c False: W = Pt = 0.1 kW × 10 h = 1 kWh. d False: P = U²/R = 110²/484 = 25 W (a quarter, not a half)."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 25, question 1) An electric heater operates for 4.0 minutes and converts 1.44 × 10⁵ J of electrical energy into thermal energy. During this time, a current of 5.0 A flows through the heater. Determine the potential difference across the heater and calculate its resistance.",
      "dap": "P = W/t = 1.44 × 10⁵/240 = 600 W; U = P/I = 600/5.0 = 120 V; R = U/I = 120/5.0 = 24 Ω."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 25, question 2 – Exercise 1, p.109) Bulb 1 is rated at 220 V, 20 W, and Bulb 2 is rated at 220 V, 10 W. Assume that the resistance of each bulb remains constant. a) Calculate the electrical energy consumed by each bulb when it operates at 200 V for 2.0 hours. b) Calculate the total power consumed by the two bulbs: (i) in parallel across 220 V; (ii) in series across 220 V. c) Which arrangement allows both bulbs to operate at their normal brightness? Explain.",
      "dap": "R₁ = 220²/20 = 2420 Ω; R₂ = 220²/10 = 4840 Ω. a) W₁ = U²t/R₁ = 200² × 7200/2420 ≈ 1.19 × 10⁵ J; W₂ ≈ 5.95 × 10⁴ J. b) (i) 20 + 10 = 30 W; (ii) P = U²/(R₁ + R₂) = 220²/7260 ≈ 6.67 W. c) In parallel: each bulb gets its rated voltage 220 V."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 25, question 4 – the textbook example) An electric kettle is rated at 220 V, 1000 W. It is connected to a 200 V supply and heats 2.0 L of water from 20 °C to 100 °C. The efficiency of the kettle is 90%, and the specific heat capacity of water is 4190 J kg⁻¹ K⁻¹. Assume that the resistance stays constant. Calculate the time required to boil the water.",
      "dap": "R = 220²/1000 = 48.4 Ω; P = 200²/48.4 ≈ 826 W; Q = mcΔT = 2.0 × 4190 × 80 = 670,400 J; 0.90 × 826 × t = 670,400 → t ≈ 901 s ≈ 15 min."
     },
     {
      "loai": "giaiThich",
      "de": "(Worksheet 25, question 3c) Suggest ways to reduce electricity consumption in your home or classroom, and explain each one with P and W = Pt.",
      "dap": "Turn off lights, fans and air conditioners when not needed (smaller t); use LED lamps and efficient appliances (smaller P for the same job); unplug chargers and devices on standby; use natural light and ventilation; keep appliances clean and maintained."
     }
    ],
    "nguon": "Phiếu theo Worksheet 25, Lesson 25 – Electrical power and energy, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ nguyên worked example và câu 1, 2, 4 của tài liệu; câu 3 (tiền điện lớp học) làm trên lớp ở slide 16, ý c đưa vào câu giải thích. Tài liệu không có đáp án – đáp án do bài giảng tính: 600 W, 120 V, 24 Ω; 2 420 Ω, 4 840 Ω, 1,19·10⁵ J, 5,95·10⁴ J, 30 W, 6,67 W; 48,4 Ω, 826 W, 670 400 J, 901 s. Thêm câu chọn, nối cột, điền khuyết, đúng/sai."
   },
   "docCongThuc": [
    [
     "W = A = UIt",
     "W equals A equals U I t",
     "The electrical energy used equals the work done by the electric force."
    ],
    [
     "Q = I²Rt",
     "Q equals I squared R t",
     "Joule's law: the heat produced in a resistor."
    ],
    [
     "P = W/t = UI",
     "P equals W over t equals U I",
     "Electrical power: energy used per unit time."
    ],
    [
     "P = I²R = U²/R",
     "P equals I squared R equals U squared over R",
     "Power in a purely resistive device."
    ],
    [
     "1 kWh = 3.6 × 10⁶ J",
     "one kilowatt-hour equals three point six times ten to the six joules",
     "Converting the everyday unit of energy into joules."
    ],
    [
     "220 V – 1000 W",
     "two hundred and twenty volts, one thousand watts",
     "Reading the rating label of an appliance."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được năng lượng điện tiêu thụ của đoạn mạch được đo bằng công của lực điện khi dịch chuyển các điện tích: W = A = UIt; đổi được J ↔ kWh.",
      "en": "States that the electrical energy used by a circuit is the work done by the electric force in moving the charges: W = A = UIt; converts between J and kWh."
     },
     {
      "vi": "Nêu được công suất điện là năng lượng điện tiêu thụ trong một đơn vị thời gian: P = W/t = UI; hiểu ý nghĩa số định mức.",
      "en": "States that electrical power is the electrical energy used per unit time: P = W/t = UI; understands rated values."
     },
     {
      "vi": "Tính được năng lượng điện, công suất điện của đoạn mạch, nhiệt lượng toả ra (Q = I²Rt), tiền điện; so sánh được chi phí dùng đèn LED và đèn sợi đốt.",
      "en": "Calculates the electrical energy and power of a circuit, the heat produced (Q = I²Rt) and the cost of electricity; compares the cost of LED and filament lamps."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electrical power, electrical work, electrical energy, rated power, kilowatt-hour, electricity meter, efficiency.",
      "en": "Uses the key words correctly: electrical power, electrical work, electrical energy, rated power, kilowatt-hour, electricity meter, efficiency."
     },
     {
      "vi": "Đọc được nhãn “220 V – 1000 W” và công thức “P equals U I”, “W equals U I t”.",
      "en": "Reads the label “220 V – 1000 W” and the formulas “P equals U I”, “W equals U I t” aloud."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “Electrical power is the electrical … used per unit … .”",
      "en": "Complete: “Electrical power is the electrical … used per unit … .”"
     },
     {
      "vi": "Một ti vi 100 W dùng 4 giờ mỗi ngày. Tính điện năng tiêu thụ trong 30 ngày theo kWh. (Đáp số: 12 kWh)",
      "en": "A 100 W TV is used for 4 hours a day. Find the energy it uses in 30 days in kWh. (Answer: 12 kWh)"
     },
     {
      "vi": "Đổi 1 kWh ra jun. (Đáp số: 3,6·10⁶ J)",
      "en": "Convert 1 kWh into joules. (Answer: 3.6 × 10⁶ J)"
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
     "vi": "Gợi tò mò về tiêu thụ điện; dự đoán.",
     "en": "Spark curiosity about electricity use; predict."
    },
    "noiDung": {
     "vi": "Video so sánh ba loại bóng đèn; câu dự đoán.",
     "en": "Light bulb comparison video; prediction question."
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
     "vi": "Đo P, thời gian đun sôi, A khi đổi U, R, m.",
     "en": "Measure P, heating time and A while changing U, R, m."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-cong-suat-dien; bảng số liệu.",
     "en": "Simulation vl11-cong-suat-dien; data table."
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
     "vi": "Kiểm tra P = U²/R, tính hiệu suất và tiền điện.",
     "en": "Check P = U²/R, work out efficiency and cost."
    },
    "noiDung": {
     "vi": "Bảng tính, công thức.",
     "en": "Spreadsheet, formulas."
    },
    "sanPham": {
     "vi": "Bảng kết quả và kết luận.",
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
     "vi": "Kiến thức: năng lượng và công suất điện",
     "en": "Explain: electrical energy and power"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu điện năng, công suất, kWh song ngữ; giải ví dụ.",
     "en": "State electrical energy, power and the kWh in both languages; solve an example."
    },
    "noiDung": {
     "vi": "A = UIt; P = UI = I²R = U²/R; 1 kWh = 3,6·10⁶ J.",
     "en": "A = UIt; P = UI = I²R = U²/R; 1 kWh = 3.6 × 10⁶ J."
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
     "vi": "Phản biện lời giải AI nói P tỉ lệ với U.",
     "en": "Question an AI claim that P is proportional to U."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, P = 250 W.",
     "en": "The mistake named and P = 250 W."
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
     "vi": "Luyện tập, vận dụng vào tiền điện, tiết kiệm điện; củng cố từ vựng.",
     "en": "Practise and apply to bills and saving energy; review vocabulary."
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
    "vi": "Chương IV. Dòng điện. Mạch điện",
    "en": "Chapter IV. Electric current. Circuits"
   },
   "tieu": {
    "vi": "Bài 25. Năng lượng và công suất điện",
    "en": "Lesson 25. Electrical energy and power"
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
      "vi": "So bóng đèn sợi đốt, compact, LED → đo công suất và thời gian đun nước của ấm điện trên mô phỏng → tự rút ra P = UI = U²/R, A = Pt → kiểm chứng, phản biện cùng AI",
      "en": "Compare incandescent, CFL and LED bulbs → measure a kettle's power and heating time on the simulation → find P = UI = U²/R and A = Pt yourself → check and question it with AI"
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
     "Good morning, class. Your family's electricity bill counts kilowatt-hours. What is a kilowatt-hour?",
     "Chào cả lớp. Hoá đơn tiền điện nhà em tính theo kWh. kWh là gì?"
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
     "electrical power",
     "/ɪˈlektrɪkl ˈpaʊə/",
     "công suất điện"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-cong-suat-dien (ấm điện: U 100–240 V, R 20–100 Ω, m 0,5–2 kg nước từ 25 °C; hiệu suất 90 %; hiện P, t, A = Pt, nhiệt độ). Bài cũ (vl11-bai25) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** điện năng, công suất điện, công suất định mức, kWh.",
       "en": "**Recognise** electrical energy, electrical power, rated power and the kWh."
      },
      {
       "vi": "**Đo công suất và thời gian đun nước trên mô phỏng**, xử lí bằng bảng tính.",
       "en": "**Measure power and heating time on the simulation** and analyse them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức A = UIt, P = UI = I²R = U²/R.",
       "en": "**State A = UIt and P = UI = I²R = U²/R in Vietnamese and in English**."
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
         "vi": "So ba loại bóng đèn; dự đoán",
         "en": "Compare three kinds of bulb; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo P, t trên mô phỏng",
         "en": "Measure P and t on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: P theo U, tiền điện",
         "en": "Spreadsheet: P against U, electricity cost"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Điện năng, công suất song ngữ",
         "en": "Energy and power in two languages"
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
         "vi": "Đề có lời giải trên trang, hoá đơn tiền điện, tiết kiệm điện",
         "en": "Practice test with solutions on the site, electricity bills, saving energy"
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
         "vi": "Quan sát, khai thác thông tin trong video (video AI khởi động, video so sánh bóng đèn); tìm kiếm công suất định mức của thiết bị trên mạng.",
         "en": "Watch videos and take information from them (the AI warm-up video, a lamp comparison video); search online for the rated power of appliances."
        }
       ],
       [
        {
         "vi": "2.1.NC1a",
         "en": "2.1.NC1a"
        },
        {
         "vi": "Dùng phần mềm trắc nghiệm (Quizizz) hoặc trò chơi trên màn hình để trả lời câu hỏi.",
         "en": "Use quiz software (Quizizz) or on-screen games to answer questions."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng bảng tính (Excel/Google Sheets) lập bảng so sánh chi phí đèn LED – đèn sợi đốt và tính tiền điện của lớp học.",
         "en": "Use a spreadsheet (Excel/Google Sheets) to compare the cost of LED and filament lamps and to work out the classroom electricity bill."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Xem video do AI tạo; kiểm tra lời giải của chatbot AI bằng phép tính và định luật vật lí.",
         "en": "Watch an AI-made video; check an AI chatbot's answers with your own calculation and the laws of physics."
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
         "vi": "electrical power",
         "en": "electrical power"
        },
        {
         "vi": "/ɪˈlektrɪkl ˈpaʊə/",
         "en": "/ɪˈlektrɪkl ˈpaʊə/"
        },
        {
         "vi": "công suất điện",
         "en": "công suất điện"
        }
       ],
       [
        {
         "vi": "electrical work",
         "en": "electrical work"
        },
        {
         "vi": "/ɪˈlektrɪkl wɜːk/",
         "en": "/ɪˈlektrɪkl wɜːk/"
        },
        {
         "vi": "công của dòng điện",
         "en": "công của dòng điện"
        }
       ],
       [
        {
         "vi": "electrical energy",
         "en": "electrical energy"
        },
        {
         "vi": "/ɪˈlektrɪkl ˈenədʒi/",
         "en": "/ɪˈlektrɪkl ˈenədʒi/"
        },
        {
         "vi": "điện năng",
         "en": "điện năng"
        }
       ],
       [
        {
         "vi": "rated power",
         "en": "rated power"
        },
        {
         "vi": "/ˈreɪtɪd ˈpaʊə/",
         "en": "/ˈreɪtɪd ˈpaʊə/"
        },
        {
         "vi": "công suất định mức",
         "en": "công suất định mức"
        }
       ],
       [
        {
         "vi": "kilowatt-hour (kWh)",
         "en": "kilowatt-hour (kWh)"
        },
        {
         "vi": "/ˈkɪləwɒt ˈaʊə/",
         "en": "/ˈkɪləwɒt ˈaʊə/"
        },
        {
         "vi": "kilôoát giờ",
         "en": "kilôoát giờ"
        }
       ],
       [
        {
         "vi": "electricity meter",
         "en": "electricity meter"
        },
        {
         "vi": "/ɪˌlekˈtrɪsəti ˈmiːtə/",
         "en": "/ɪˌlekˈtrɪsəti ˈmiːtə/"
        },
        {
         "vi": "công tơ điện",
         "en": "công tơ điện"
        }
       ],
       [
        {
         "vi": "efficiency",
         "en": "efficiency"
        },
        {
         "vi": "/ɪˈfɪʃnsi/",
         "en": "/ɪˈfɪʃnsi/"
        },
        {
         "vi": "hiệu suất",
         "en": "hiệu suất"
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
     "electrical power",
     "/ɪˈlektrɪkl ˈpaʊə/",
     "công suất điện"
    ],
    [
     "electrical work",
     "/ɪˈlektrɪkl wɜːk/",
     "công của dòng điện"
    ],
    [
     "electrical energy",
     "/ɪˈlektrɪkl ˈenədʒi/",
     "điện năng"
    ],
    [
     "rated power",
     "/ˈreɪtɪd ˈpaʊə/",
     "công suất định mức"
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
    "vi": "Thực tế: sợi đốt, compact và LED",
    "en": "Real life: incandescent, CFL and LED"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "So sánh bóng đèn sợi đốt, compact và LED (KQED QUEST)",
       "en": "Light bulb lineup: incandescent, CFL and LED (KQED QUEST)"
      },
      "yt": "8XvLc6VlpI8",
      "nguon": "YouTube – kênh KQED QUEST, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Ba bóng đèn sáng gần như nhau nhưng có công suất ghi trên vỏ rất khác nhau.",
        "en": "Three bulbs give about the same light but have very different power ratings."
       },
       {
        "vi": "Bóng nào nóng nhất? Vì sao?",
        "en": "Which bulb gets hottest? Why?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bóng LED tiết kiệm điện hơn vì",
       "en": "An LED bulb saves electricity because"
      },
      "chon": [
       {
        "vi": "chuyển phần lớn điện năng thành ánh sáng, ít thành nhiệt.",
        "en": "it turns most of the energy into light, little into heat."
       },
       {
        "vi": "dùng điện áp cao hơn.",
        "en": "it uses a higher voltage."
       },
       {
        "vi": "sáng yếu hơn nhiều.",
        "en": "it is much dimmer."
       },
       {
        "vi": "không cần điện.",
        "en": "it needs no electricity."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cùng độ sáng, LED tiêu thụ công suất nhỏ hơn nhiều so với bóng sợi đốt.",
       "en": "For the same brightness an LED uses far less power than an incandescent bulb."
      }
     }
    }
   ],
   "giang": [
    [
     "Which bulb wastes the most energy as heat?",
     "Bóng nào phí nhiều năng lượng thành nhiệt nhất?"
    ]
   ],
   "meo": "Làm thật: cho học sinh đọc nhãn công suất trên ấm, sạc, bóng đèn ở nhà."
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
      "vi": "Ấm điện 220 V – 1000 W cắm vào nguồn 110 V thì công suất còn khoảng",
      "en": "A 220 V – 1000 W kettle plugged into 110 V gives a power of about"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 1000 W.",
       "en": "A. 1000 W."
      },
      {
       "vi": "B. 500 W.",
       "en": "B. 500 W."
      },
      {
       "vi": "C. 250 W.",
       "en": "C. 250 W."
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
    "vi": "Đo trên mô phỏng ấm điện",
    "en": "Measure on the kettle simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Năng lượng và công suất điện – ấm đun nước (mô phỏng của Góc Lý Tin)",
       "en": "Electrical energy and power – a kettle (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-cong-suat-dien.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; U = 220 V, R = 48,4 Ω, m = 1 kg cho P = 1000 W, đun 25 → 100 °C mất 350 s",
      "ds": [
       {
        "vi": "Đặt U = 220 V, R = 48,4 Ω, m = 1 kg. Bật ấm, ghi P và thời gian đến khi nước sôi, ghi A.",
        "en": "Set U = 220 V, R = 48.4 Ω, m = 1 kg. Switch on; record P, the time to boil and A."
       },
       {
        "vi": "Đổi U = 110 V: P và thời gian đun thay đổi thế nào?",
        "en": "Set U = 110 V: how do P and the heating time change?"
       },
       {
        "vi": "Trở về 220 V, đổi m = 2 kg.",
        "en": "Back to 220 V, try m = 2 kg."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Record the time when the water starts to boil.",
     "Ghi thời gian khi nước bắt đầu sôi."
    ]
   ],
   "lenh": [
    [
     "How does the power change when the voltage halves?",
     "Công suất thay đổi thế nào khi điện áp giảm một nửa?"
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
        "vi": "U (V)",
        "en": "U (V)"
       },
       {
        "vi": "m (kg)",
        "en": "m (kg)"
       },
       {
        "vi": "P (W)",
        "en": "P (W)"
       },
       {
        "vi": "t đun sôi (s)",
        "en": "t to boil (s)"
       },
       {
        "vi": "A (kJ)",
        "en": "A (kJ)"
       }
      ],
      "hang": [
       [
        {
         "vi": "220",
         "en": "220"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "1000",
         "en": "1000"
        },
        {
         "vi": "350",
         "en": "350"
        },
        {
         "vi": "350",
         "en": "350"
        }
       ],
       [
        {
         "vi": "110",
         "en": "110"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "250",
         "en": "250"
        },
        {
         "vi": "1400",
         "en": "1400"
        },
        {
         "vi": "350",
         "en": "350"
        }
       ],
       [
        {
         "vi": "220",
         "en": "220"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1000",
         "en": "1000"
        },
        {
         "vi": "700",
         "en": "700"
        },
        {
         "vi": "700",
         "en": "700"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Half the voltage gives a quarter of the power.",
     "Một nửa điện áp cho một phần tư công suất."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Kiểm tra công thức và tính tiền điện",
    "en": "Check the formula and work out the cost"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột P_tính = U^2/R, so với P đo.",
       "en": "Column P_calc = U^2/R; compare with measured P."
      },
      {
       "vi": "Cột Q = m*4200*75 và hiệu suất H = Q/A.",
       "en": "Column Q = m*4200*75 and efficiency H = Q/A."
      },
      {
       "vi": "Đổi A ra kWh (chia 3 600 000) và nhân giá điện để biết tiền một lần đun.",
       "en": "Convert A to kWh (divide by 3,600,000) and multiply by the price to find the cost of one boil."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: P = P_tính; H = 90 %; một lần đun 1 kg nước ≈ 0,097 kWh.",
      "en": "Sample result: P = P_calc; H = 90%; boiling 1 kg of water ≈ 0.097 kWh."
     }
    }
   ],
   "giang": [
    [
     "One kilowatt-hour is three point six million joules.",
     "Một kWh bằng 3,6 triệu jun."
    ]
   ],
   "meo": "Năng lực số: đổi đơn vị, tính chi phí bằng bảng tính."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điện năng và công suất điện",
    "en": "Electrical energy and power"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện năng tiêu thụ (công của dòng điện): A = UIt (J).",
       "en": "Electrical energy used (work done by the current): A = UIt (J)."
      },
      {
       "vi": "Công suất điện: P = A/t = UI. Với điện trở: P = I²R = U²/R. Công suất định mức là công suất khi thiết bị dùng đúng điện áp định mức.",
       "en": "Electrical power: P = A/t = UI. For a resistor: P = I²R = U²/R. Rated power is the power at the rated voltage."
      },
      {
       "vi": "Công tơ điện đo điện năng theo kWh: 1 kWh = 1000 W · 3600 s = 3,6·10⁶ J. Hiệu suất H = năng lượng có ích/điện năng tiêu thụ.",
       "en": "An electricity meter measures energy in kWh: 1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J. Efficiency H = useful energy/energy used."
      }
     ]
    }
   ],
   "giang": [
    [
     "Power is energy per second.",
     "Công suất là năng lượng mỗi giây."
    ]
   ],
   "lenh": [
    [
     "Read the power label on an appliance.",
     "Đọc nhãn công suất trên một thiết bị."
    ]
   ],
   "tu": [
    [
     "kilowatt-hour",
     "/ˈkɪləwɒt ˈaʊə/",
     "kilôoát giờ"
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
      "vi": "Một máy lạnh 1200 W chạy 8 giờ mỗi ngày trong 30 ngày. Giá điện 3000 đồng/kWh. Tính điện năng và tiền điện.",
      "en": "An air conditioner of 1200 W runs 8 hours a day for 30 days. Electricity costs 3000 dong per kWh. Find the energy and the cost."
     }
    },
    {
     "ds": [
      {
       "vi": "A = 1,2 kW · 8 h · 30 = 288 kWh.",
       "en": "A = 1.2 kW × 8 h × 30 = 288 kWh."
      },
      {
       "vi": "Tiền = 288 · 3000 = 864 000 đồng.",
       "en": "Cost = 288 × 3000 = 864,000 dong."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Use kilowatts and hours to get kilowatt-hours.",
     "Dùng kW và giờ để ra kWh."
    ]
   ],
   "meo": "Giá điện 3000 đồng/kWh chỉ là số giả định để tính; giá thật theo bậc và thay đổi theo thời điểm."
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
      "vi": "Đề: ấm 220 V – 1000 W cắm vào 110 V. Tìm công suất. Chatbot: “Điện áp giảm một nửa nên công suất giảm một nửa: 500 W.”",
      "en": "Problem: a 220 V – 1000 W kettle on 110 V. Find its power. A chatbot: “The voltage halves, so the power halves: 500 W.”"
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
        "vi": "Điện trở không đổi nên P = U²/R giảm 4 lần: 250 W.",
        "en": "The resistance stays the same, so P = U²/R falls fourfold: 250 W."
       },
       {
        "vi": "Công suất không đổi.",
        "en": "The power stays the same."
       },
       {
        "vi": "Phải nhân đôi.",
        "en": "It should double."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: R = 48,4 Ω, U = 110 V cho P = 250 W.",
       "en": "Simulation: R = 48.4 Ω, U = 110 V gives P = 250 W."
      }
     }
    }
   ],
   "giang": [
    [
     "What stays the same: the voltage, the current or the resistance?",
     "Đại lượng nào không đổi: điện áp, dòng điện hay điện trở?"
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
       "vi": "Bóng đèn 220 V – 100 W sáng bình thường. Cường độ dòng điện qua đèn là",
       "en": "A 220 V – 100 W bulb works normally. The current through it is"
      },
      "chon": [
       {
        "vi": "≈ 0,45 A.",
        "en": "≈ 0.45 A."
       },
       {
        "vi": "2,2 A.",
        "en": "2.2 A."
       },
       {
        "vi": "22 000 A.",
        "en": "22,000 A."
       },
       {
        "vi": "120 A.",
        "en": "120 A."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "I = P/U = 100/220 ≈ 0,45 A.",
       "en": "I = P/U = 100/220 ≈ 0.45 A."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 25 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 25 practice test with solutions on Góc Lý Tin."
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
    "vi": "Dùng điện tiết kiệm",
    "en": "Using electricity wisely"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thay bóng sợi đốt 60 W bằng LED 9 W sáng tương đương: mỗi 1000 giờ tiết kiệm khoảng 51 kWh.",
       "en": "Replacing a 60 W incandescent bulb with an equally bright 9 W LED saves about 51 kWh every 1000 hours."
      },
      {
       "vi": "Thiết bị chờ (standby) vẫn tiêu thụ điện; rút phích khi không dùng.",
       "en": "Appliances on standby still use power; unplug them when not in use."
      },
      {
       "vi": "Máy lạnh đặt 26–27 °C tốn ít điện hơn đặt 18 °C.",
       "en": "An air conditioner set to 26–27 °C uses less energy than one set to 18 °C."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: thiết bị nào trong nhà em tiêu thụ điện nhiều nhất mỗi tháng?",
      "en": "Discuss: which appliance at home uses the most electricity each month?"
     }
    }
   ],
   "giang": [
    [
     "Small savings add up over a month.",
     "Tiết kiệm nhỏ cộng lại thành nhiều trong một tháng."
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
        "electrical power",
        "công suất điện"
       ],
       [
        "electrical work",
        "công của dòng điện"
       ],
       [
        "electrical energy",
        "điện năng"
       ],
       [
        "rated power",
        "công suất định mức"
       ],
       [
        "kilowatt-hour (kWh)",
        "kilôoát giờ"
       ],
       [
        "electricity meter",
        "công tơ điện"
       ],
       [
        "efficiency",
        "hiệu suất"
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
       "vi": "Viết các công thức công suất điện, đọc bằng tiếng Anh.",
       "en": "Write the formulas for electrical power and read them in English."
      },
      {
       "vi": "1 kWh bằng bao nhiêu jun?",
       "en": "How many joules is 1 kWh?"
      },
      {
       "vi": "Quạt 50 W chạy 10 giờ. Tính điện năng theo kWh.",
       "en": "A 50 W fan runs for 10 hours. Find the energy in kWh."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: A = 0,5 kWh.",
      "en": "Answer to question 3: A = 0.5 kWh."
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
      "vi": "Bài sau: thực hành đo suất điện động và điện trở trong của pin. Về nhà làm đề tự luyện Bài 25 trên Góc Lý Tin.",
      "en": "Next lesson: practical on a cell's e.m.f. and internal resistance. At home, do the Lesson 25 practice test on Góc Lý Tin."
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
