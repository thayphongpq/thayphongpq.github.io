/* Bài giảng song ngữ – Bài 23. Điện trở. Định luật Ohm – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai23.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng: R1 = 20 Ω → U = 2; 4; 6; 8; 10 V cho I = 0,10; 0,20; 0,30; 0,40; 0,50 A; R2 = 40 Ω → 6 V: 0,15 A; đèn I = 0,5·(U/6)^0,6: 1,5 V → 0,218 A (6,9 Ω); 3 V → 0,330 A (9,1 Ω); 6 V → 0,500 A (12 Ω). Ví dụ R = 12 Ω, U = 6,0 V → 0,50 A. AI: đèn 6 V – 3 W ở 3 V, AI tính 0,25 A theo R = 12 Ω; mô phỏng (và đèn thật) cho khoảng 0,33 A. Luyện: R = 15 Ω, I = 0,4 A → U = 6,0 V.
   Bài cũ vl11-bai23 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai23-moi",
 "tomTat": "../#/bai/bai-23-dien-tro-dinh-luat-ohm",
 "tieuDe": {
  "vi": "Bài 23. Điện trở. Định luật Ohm (khung Góc Lý Tin)",
  "en": "Lesson 23. Resistance. Ohm's law (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 29, tiết 57–58 theo phân phối chương trình",
  "thietBi": {
   "gv": [
    {
     "vi": "Nguồn điện một chiều điều chỉnh được, điện trở mẫu, bóng đèn 6 V – 3 W, vôn kế, ampe kế (hoặc đồng hồ đa năng), dây nối, khoá K.",
     "en": "An adjustable DC supply, sample resistors, a 6 V 3 W lamp, a voltmeter and an ammeter (or multimeters), leads, a switch."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 23 bằng tiếng Anh (worked example, câu 1 và câu 4); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The resistance of X is 200 ohms” và cách đọc “I equals U over R”. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh đồ thị I – U vẽ trên Excel/GeoGebra (2 phút). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 23 in English (the worked example, questions 1 and 4), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The resistance of X is 200 ohms” and reading “I equals U over R” aloud. Stronger classes: Level 3 – groups present in English the I–U graph they plotted in Excel or GeoGebra (2 minutes). Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Đủ 8 từ lấy đúng bảng từ vựng Lesson 23 – Resistance. Ohm's law, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), cả cột Word in context; tài liệu không có phiên âm – phiên âm do tổ bổ sung.",
   "tuVung": [
    {
     "tu": "resistance",
     "am": "/rɪˈzɪstəns/",
     "nghia": "điện trở",
     "cau": "Resistance is the opposition to the flow of electric current in a conductor."
    },
    {
     "tu": "conductor",
     "am": "/kənˈdʌktə(r)/",
     "nghia": "vật dẫn",
     "cau": "Copper is a good conductor because it has many free electrons."
    },
    {
     "tu": "I-V characteristics",
     "am": "/ˌaɪ ˈviː ˌkærəktəˈrɪstɪks/",
     "nghia": "đường đặc trưng vôn-ampe",
     "cau": "The I–V characteristics of a component show the relationship between current and potential difference."
    },
    {
     "tu": "Ohm's law",
     "am": "/əʊmz lɔː/",
     "nghia": "định luật Ôm",
     "cau": "Ohm's law states that the current through a conductor is directly proportional to the potential difference across it, provided the temperature remains constant."
    },
    {
     "tu": "potential difference",
     "am": "/pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế",
     "cau": "A potential difference across a component causes an electric current to flow."
    },
    {
     "tu": "filament lamp",
     "am": "/ˈfɪləmənt læmp/",
     "nghia": "bóng đèn dây tóc",
     "cau": "The resistance of a filament lamp increases as its temperature rises."
    },
    {
     "tu": "thermistor",
     "am": "/θɜːˈmɪstə(r)/",
     "nghia": "nhiệt điện trở",
     "cau": "An NTC thermistor has a lower resistance at higher temperatures, whereas a PTC thermistor has a higher resistance at higher temperatures."
    },
    {
     "tu": "ohmmeter",
     "am": "/ˈəʊmˌmiːtə(r)/",
     "nghia": "ôm kế",
     "cau": "An ohmmeter is used to measure the resistance of a component."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, nêu đơn vị",
       "en": "Defining a quantity and its unit"
      },
      "mau": [
       "Resistance is defined as the potential difference across a conductor divided by the current through it.",
       "The unit of resistance is the ohm; one ohm equals one volt per ampere."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả đồ thị",
       "en": "Describing a graph"
      },
      "mau": [
       "The I–U graph of a metal wire is a straight line through the origin.",
       "The steeper the line, the smaller the resistance."
      ]
     },
     {
      "chucNang": {
       "vi": "Phát biểu định luật, quan hệ tỉ lệ",
       "en": "Stating a law and a proportion"
      },
      "mau": [
       "The current is directly proportional to the potential difference, provided the temperature remains constant.",
       "If the voltage is doubled, the current is doubled."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân, so sánh",
       "en": "Explaining causes and comparing"
      },
      "mau": [
       "Resistance is caused by collisions between free electrons and the vibrating ions.",
       "As the filament gets hotter, its resistance increases, whereas the resistance of an NTC thermistor decreases."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc bảng số liệu, mô tả đường đặc trưng I – U, phát biểu định luật Ohm, giải thích nguyên nhân gây ra điện trở, so sánh đèn sợi đốt – dây kim loại – điện trở nhiệt, trình bày worked example, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they read data tables, describe I–U graphs, state Ohm's law, explain what causes resistance, compare filament lamps, metal wires and thermistors, present the worked example, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Điện trở R = U/I, đơn vị ôm; đường đặc trưng I – U; định luật Ohm I = U/R; nguyên nhân gây ra điện trở; điện trở suất, R = ρl/S, ρ = ρ₀[1 + α(t – t₀)]; điện trở của đèn sợi đốt, điện trở nhiệt NTC, PTC.",
     "en": "Resistance R = U/I, the ohm; the I–U characteristic; Ohm's law I = U/R; the cause of resistance; resistivity, R = ρl/S, ρ = ρ₀[1 + α(t – t₀)]; the resistance of filament lamps and NTC/PTC thermistors."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả đồ thị, phát biểu định luật, giải thích trong làm việc nhóm, trình bày và trò chơi.",
     "en": "Use the key words and sentence frames in b) to define, describe graphs, state the law and explain in group work, presentations and games."
    },
    "cognition": {
     "vi": "Từ số liệu thí nghiệm đến khái niệm điện trở; đọc độ dốc đồ thị để so sánh điện trở; mô hình mạng tinh thể giải thích nguyên nhân điện trở và ảnh hưởng của nhiệt độ; nhận ra linh kiện không tuân theo định luật Ohm từ số liệu; kiểm tra kết luận của trợ lý AI bằng số liệu.",
     "en": "From experimental data to the idea of resistance; using the gradient of a graph to compare resistances; using the lattice model to explain resistance and the effect of temperature; spotting a non-ohmic component from data; checking an AI assistant's conclusion against data."
    },
    "culture": {
     "vi": "Nhà vật lí người Đức Georg Simon Ohm (1789–1854); điện trở trong thiết bị điện ở gia đình; bóng đèn dây tóc và đèn LED tiết kiệm điện; nhiệt điện trở trong nhiệt kế điện tử, điều hoà, sạc pin.",
     "en": "The German physicist Georg Simon Ohm (1789–1854); resistors in household devices; filament lamps and energy-saving LEDs; thermistors in digital thermometers, air conditioners and battery chargers."
    }
   },
   "phieu": {
    "tomTat": [
     "Resistance tells you how difficult it is for an electric current to flow through a component. The unit of resistance is the ohm (Ω).",
     "Ohm's law: The current through a component is directly proportional to the p.d. across the component, provided that the temperature remains constant: I = U/R.",
     "Resistance of a metal wire is dependent on its temperature: R = R₀[1 + α(t − t₀)].",
     "A thermistor is a resistor whose resistance depends on temperature. NTC and PTC are two types of thermistors."
    ],
    "viDu": {
     "de": "A resistor obeys Ohm's law. It is connected to a variable power supply. When the potential difference across the resistor is 12 V, the current is 0.60 A. The potential difference is then increased until the current becomes 1.20 A. Calculate: a) the resistance of the resistor. b) the new potential difference across the resistor.",
     "buoc": [
      "Step 1 – Since the resistor obeys Ohm's law, its resistance remains constant.",
      "Step 2 – Calculate the resistance: R = U/I = 12/0.60 = 20 Ω.",
      "Step 3 – Use Ohm's law to find the new potential difference: U = IR = 1.20 × 20 = 24 V."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The I–U graph of conductor A is steeper than that of conductor B. Which statement is correct?",
      "chon": [
       "A has a larger resistance than B.",
       "A has a smaller resistance than B.",
       "A and B have the same resistance.",
       "A does not obey Ohm's law."
      ],
      "dung": 1,
      "dap": "B. The gradient of an I–U graph is I/U = 1/R: the steeper line has the smaller resistance."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "resistance",
        "điện trở"
       ],
       [
        "conductor",
        "vật dẫn"
       ],
       [
        "filament lamp",
        "bóng đèn dây tóc"
       ],
       [
        "thermistor",
        "nhiệt điện trở"
       ],
       [
        "ohmmeter",
        "ôm kế"
       ]
      ],
      "dap": "1 – điện trở; 2 – vật dẫn; 3 – bóng đèn dây tóc; 4 – nhiệt điện trở; 5 – ôm kế."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The unit of resistance is the ______. The resistance of a filament lamp ______ as its temperature rises. An ______ thermistor has a lower resistance at higher temperatures.",
      "dap": "ohm (Ω); increases; NTC."
     },
     {
      "loai": "dungSai",
      "de": "A metal wire is kept at a constant temperature.",
      "y": [
       {
        "en": "Its I–U graph is a straight line through the origin.",
        "dung": true
       },
       {
        "en": "If the potential difference is doubled, the resistance is doubled.",
        "dung": false
       },
       {
        "en": "If the wire is heated, its resistance increases.",
        "dung": true
       },
       {
        "en": "Resistance is caused only by the impurity atoms.",
        "dung": false
       }
      ],
      "dap": "a True. b False: R = U/I stays the same; the current doubles. c True: the ions vibrate more strongly. d False: mainly the thermal vibration of the ions; impurities also add to it."
     },
     {
      "loai": "tinh",
      "de": "Question 1 (Worksheet 23). A resistor obeys Ohm's law. The graph of current against potential difference is a straight line passing through the origin. At a potential difference of 12 V, the current is 0.40 A. Calculate: a) the resistance of the resistor. b) the current when the potential difference is increased to 18 V. c) the potential difference required to produce a current of 0.75 A.",
      "dap": "a) R = 12/0.40 = 30 Ω. b) I = 18/30 = 0.60 A. c) U = 0.75 × 30 = 22.5 V."
     },
     {
      "loai": "tinh",
      "de": "Question 2 (Worksheet 23). A thermistor has the following I–V data: U = 2, 4, 6, 8, 10 V; I = 0.12, 0.31, 0.58, 0.91, 1.30 A. a) Calculate the resistance at 2 V and 10 V. b) Explain whether the thermistor is an NTC or PTC thermistor. c) Explain why the resistance changes with temperature.",
      "dap": "a) R = 2/0.12 ≈ 16.7 Ω; R = 10/1.30 ≈ 7.69 Ω. b) The resistance decreases as the current (and so the temperature) increases → NTC. c) The current heats the thermistor; in its semiconductor material more charge carriers are released at higher temperature, so the resistance falls."
     },
     {
      "loai": "tinh",
      "de": "Question 3 (Worksheet 23). Three wires P, Q and R are tested at constant temperature. Their I–V graphs are straight lines through the origin. Wire P has twice the gradient of wire Q. Wire R has half the gradient of wire Q. a) Calculate the ratio of the resistances R_P : R_Q : R_R. b) If the resistance of wire Q is 8.0 Ω, determine the resistance of wires P and R. c) Explain why the gradient of an I–V graph is related to resistance.",
      "dap": "a) Gradient = I/U = 1/R, so R_P = R_Q/2 and R_R = 2R_Q: R_P : R_Q : R_R = 1 : 2 : 4. b) R_P = 4.0 Ω; R_R = 16 Ω. c) The gradient is I/U, which is the reciprocal of the resistance: a steeper line means a smaller resistance."
     },
     {
      "loai": "tinh",
      "de": "Question 4 (Worksheet 23). At potential differences of 1.0 V, 3.0 V and 6.0 V, the currents through an unknown component are 0.20 A, 0.56 A and 0.87 A. a) Calculate the resistance at each potential difference. b) State whether the component obeys Ohm's law. c) Identify the most likely component. d) Explain your answer.",
      "dap": "a) 5.0 Ω; 3.0/0.56 ≈ 5.36 Ω; 6.0/0.87 ≈ 6.90 Ω. b) No – the resistance is not constant. c) A filament lamp. d) The resistance increases as the p.d. increases: a larger current heats the filament, the ions vibrate more and the resistance rises."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why an LED lamp uses less electrical energy than a filament lamp giving the same light.",
      "dap": "A filament lamp must heat its filament to a very high temperature to glow, so most of the electrical energy becomes heat. An LED gives out light without a hot filament, so much less energy is wasted as heat."
     }
    ],
    "nguon": "Summary, worked example và câu 1–4 lấy NGUYÊN VĂN Worksheet 23, Lesson 23 – Resistance. Ohm's law, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); câu 4 rút gọn lời dẫn. Tài liệu không có đáp án – đáp án do bài giảng giải và đã tính lại (30 Ω, 0,60 A, 22,5 V; 16,7 Ω, 7,69 Ω; 1 : 2 : 4, 4,0 Ω, 16 Ω; 5,0 Ω, 5,36 Ω, 6,90 Ω). Thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích (Em có thể SGK tr.101)."
   },
   "docCongThuc": [
    [
     "R = U/I",
     "R equals U over I",
     "Resistance: the potential difference divided by the current."
    ],
    [
     "I = U/R",
     "I equals U over R",
     "Ohm's law for a metal conductor at constant temperature."
    ],
    [
     "1 Ω = 1 V/A",
     "one ohm equals one volt per ampere",
     "The unit of resistance; 1 kΩ = 10³ Ω, 1 MΩ = 10⁶ Ω."
    ],
    [
     "R = ρl/S",
     "R equals rho l over S",
     "The resistance of a wire of length l and cross-sectional area S."
    ],
    [
     "ρ = ρ₀[1 + α(t − t₀)]",
     "rho equals rho nought times, open bracket, one plus alpha times t minus t nought, close bracket",
     "The resistivity of a metal at temperature t."
    ],
    [
     "200 Ω",
     "two hundred ohms",
     "Reading a resistance value aloud."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Định nghĩa được điện trở, đơn vị ôm; nêu được nguyên nhân chính gây ra điện trở của kim loại.",
      "en": "Defines resistance and the ohm; states the main cause of resistance in metals."
     },
     {
      "vi": "Vẽ phác, đọc được đường đặc trưng I – U của vật dẫn kim loại; so sánh điện trở theo độ dốc; phát biểu và vận dụng được định luật Ohm.",
      "en": "Sketches and reads the I–U characteristic of a metal conductor; compares resistances from gradients; states and uses Ohm's law."
     },
     {
      "vi": "Mô tả được ảnh hưởng của nhiệt độ lên điện trở của đèn sợi đốt, điện trở nhiệt NTC, PTC.",
      "en": "Describes how temperature affects the resistance of a filament lamp and NTC/PTC thermistors."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: resistance, conductor, I–V characteristics, Ohm's law, potential difference, filament lamp, thermistor, ohmmeter.",
      "en": "Uses the key words correctly: resistance, conductor, I–V characteristics, Ohm's law, potential difference, filament lamp, thermistor, ohmmeter."
     },
     {
      "vi": "Đọc được “R equals U over I”, “two hundred ohms”; mô tả được một đồ thị I – U bằng hai câu.",
      "en": "Reads “R equals U over I” and “two hundred ohms” aloud; describes an I–U graph in two sentences."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “Ohm's law states that the current through a metal conductor is … to the potential difference, provided the … remains constant.”",
      "en": "Complete: “Ohm's law states that the current through a metal conductor is … to the potential difference, provided the … remains constant.”"
     },
     {
      "vi": "Đặt 6 V vào điện trở 30 Ω. Cường độ dòng điện? (Đáp số: 0,2 A)",
      "en": "6 V is applied across a 30 Ω resistor. What is the current? (Answer: 0.2 A)"
     },
     {
      "vi": "Khi đèn sợi đốt sáng dần lên, điện trở của dây tóc tăng hay giảm? Vì sao? (Đáp số: tăng, vì nhiệt độ dây tóc tăng)",
      "en": "As a filament lamp gets brighter, does the resistance of its filament increase or decrease? Why? (Answer: it increases, because the filament gets hotter)"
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
     "vi": "Gợi tò mò về quan hệ U – I; nêu dự đoán.",
     "en": "Spark curiosity about how U and I are related; make a prediction."
    },
    "noiDung": {
     "vi": "Video bộ thí nghiệm tiếng Việt; câu hỏi dự đoán.",
     "en": "Vietnamese lab-kit video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video, hỏi cách mắc đồng hồ, yêu cầu dự đoán.",
      "en": "T sets the task (slides 1–6): show the video, ask how the meters are connected and ask for a prediction.",
      "noi": [
       [
        "The ammeter goes in series.",
        "Ampe kế mắc nối tiếp."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS xem, thảo luận, ghi dự đoán.",
      "en": "Ss watch, discuss and write a prediction.",
      "noi": [
       [
        "Discuss in your group.",
        "Thảo luận nhóm."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán.",
      "en": "2–3 groups give their prediction.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi dự đoán, chưa kết luận.",
      "en": "T writes the predictions without judging.",
      "noi": [
       [
        "We will measure it.",
        "Ta sẽ đo."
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
     "vi": "Đo U, I của điện trở và đèn.",
     "en": "Measure U and I for resistors and a lamp."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-dinh-luat-ohm; bảng số liệu.",
     "en": "Simulation vl11-dinh-luat-ohm; data table."
    },
    "sanPham": {
     "vi": "Bảng số đo và R = U/I.",
     "en": "A table of readings and R = U/I."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn chọn linh kiện, đổi U, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to choose a component, change U and record.",
      "noi": [
       [
        "Change the voltage.",
        "Đổi hiệu điện thế."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, tính R.",
      "en": "Groups measure and work out R.",
      "noi": [
       [
        "Read the current.",
        "Đọc dòng điện."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "U over I is twenty ohms.",
        "U chia I bằng 20 Ω."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: R của điện trở không đổi, R của đèn tăng.",
      "en": "T concludes: the resistor's R is constant, the lamp's rises.",
      "noi": [
       [
        "The lamp's resistance goes up.",
        "Điện trở đèn tăng."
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
     "vi": "Vẽ đường đặc trưng I – U; đánh giá sai số.",
     "en": "Plot I – U characteristics; judge uncertainty."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng; câu hỏi sai số.",
     "en": "Spreadsheet, trendlines; uncertainty question."
    },
    "sanPham": {
     "vi": "Đồ thị ba đường đặc trưng.",
     "en": "A graph of three characteristics."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu vẽ ba chuỗi số liệu, thêm đường xu hướng.",
      "en": "T sets the task (slides 9–9): ask Ss to plot three data series and add trendlines.",
      "noi": [
       [
        "Plot I against U.",
        "Vẽ I theo U."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc giấy kẻ ô.",
      "en": "Groups work on devices or graph paper.",
      "noi": [
       [
        "The gradient is one over R.",
        "Hệ số góc bằng 1/R."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày hệ số góc và nhận xét đường của đèn.",
      "en": "Groups present gradients and comment on the lamp's line.",
      "noi": [
       [
        "The lamp's line curves.",
        "Đường của đèn cong."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hệ số góc = 1/R; đèn không tuân theo định luật Ohm.",
      "en": "T concludes: gradient = 1/R; the lamp does not obey Ohm's law.",
      "noi": [
       [
        "The values scatter around twenty.",
        "Các giá trị dao động quanh 20."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: điện trở và định luật Ohm",
     "en": "Explain: resistance and Ohm's law"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định nghĩa điện trở, định luật Ohm song ngữ; giải ví dụ.",
     "en": "State resistance and Ohm's law in both languages; solve an example."
    },
    "noiDung": {
     "vi": "R = U/I, I = U/R, ảnh hưởng của nhiệt độ; ví dụ 0,50 A.",
     "en": "R = U/I, I = U/R, the effect of temperature; the 0.50 A example."
    },
    "sanPham": {
     "vi": "Vở ghi và lời giải.",
     "en": "Notes and the solution."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu phát biểu định luật từ số liệu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the law from their data.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say Ohm's law in English.",
        "Nói định luật Ohm bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "At constant temperature.",
        "Khi nhiệt độ không đổi."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt, nhấn mạnh điều kiện nhiệt độ không đổi.",
      "en": "T sums up, stressing constant temperature.",
      "noi": [
       [
        "Divide U by R.",
        "Chia U cho R."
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
     "vi": "Đánh giá giả thiết ngầm trong lời giải AI.",
     "en": "Judge a hidden assumption in an AI solution."
    },
    "noiDung": {
     "vi": "Lời giải AI coi điện trở đèn không đổi.",
     "en": "An AI solution that treats the lamp's resistance as constant."
    },
    "sanPham": {
     "vi": "Số đo kiểm chứng, câu lệnh mới.",
     "en": "Checking measurements and a new prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu lời giải AI, hỏi chỗ chưa đúng.",
      "en": "T sets the task (slides 12–12): show the AI solution and ask what is not right.",
      "noi": [
       [
        "What did the AI assume?",
        "AI đã giả thiết gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo đèn ở 3 V trên mô phỏng, viết câu lệnh.",
      "en": "Groups measure the lamp at 3 V on the simulation and write a prompt.",
      "noi": [
       [
        "Measure it on the simulation.",
        "Đo trên mô phỏng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu giả thiết của AI và số đo.",
      "en": "Groups name the AI's assumption and their reading.",
      "noi": [
       [
        "The cold filament has a lower resistance.",
        "Dây tóc nguội có điện trở nhỏ hơn."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hỏi AI về giả thiết, kiểm chứng bằng số đo.",
      "en": "T concludes: ask AI about its assumptions and check with measurements.",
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
     "vi": "Luyện tập, vận dụng vào đèn, nhiệt điện trở; củng cố từ vựng.",
     "en": "Practise and apply to lamps and thermistors; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, real-life examples, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, câu thảo luận, trò chơi, phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice, the discussion, the game and the exit ticket.",
      "noi": [
       [
        "Try on your own first.",
        "Tự làm trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân, thảo luận cặp, chơi theo đội.",
      "en": "Ss work alone, discuss in pairs and play in teams.",
      "noi": [
       [
        "Why do bulbs fail at switch-on?",
        "Vì sao bóng hay cháy lúc bật?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "The cold filament lets more current through.",
        "Dây tóc nguội cho dòng lớn hơn đi qua."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao đề tự luyện trên Góc Lý Tin.",
      "en": "T gives feedback and sets the practice test on Góc Lý Tin.",
      "noi": [
       [
        "Hand in your exit ticket.",
        "Nộp phiếu ra lớp."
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
    "vi": "Bài 23. Điện trở. Định luật Ohm",
    "en": "Lesson 23. Resistance. Ohm's law"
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
      "vi": "Bộ thí nghiệm thật (video tiếng Việt) → đo U, I trên mạch của mô phỏng → tự vẽ đường đặc trưng vôn – ampe → kiểm chứng, phản biện cùng AI",
      "en": "A real lab kit (Vietnamese video) → measure U and I on the simulation's circuit → draw the I–V characteristics yourself → check and question them with AI"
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
     "Good morning, class. Today we find out how current depends on voltage.",
     "Chào cả lớp. Hôm nay ta tìm hiểu cường độ dòng điện phụ thuộc hiệu điện thế thế nào."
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
     "resistance",
     "/rɪˈzɪstəns/",
     "điện trở"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-dinh-luat-ohm (điện trở R1 = 20 Ω, R2 = 40 Ω, đèn sợi đốt 6 V – 3 W có điện trở tăng khi nóng). Bài cũ (vl11-bai23) vẫn giữ để so sánh."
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
       "vi": "**Thực hiện, mô tả** thí nghiệm đo U, I của điện trở và bóng đèn.",
       "en": "**Carry out and describe** an experiment measuring U and I for a resistor and a lamp."
      },
      {
       "vi": "**Đo U, I trên mô phỏng**, tính R = U/I, vẽ đường đặc trưng I – U bằng bảng tính.",
       "en": "**Measure U and I on the simulation**, work out R = U/I and plot I – U characteristics in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định nghĩa điện trở, định luật Ohm; giải thích vì sao đèn sợi đốt không tuân theo định luật Ohm.",
       "en": "**State in Vietnamese and in English** the definition of resistance and Ohm's law; explain why a filament lamp does not obey Ohm's law."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, kiểm chứng bằng số đo.",
       "en": "**Judge a solution written by AI**: find the mistake and check it with measurements."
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
         "vi": "Xem bộ thí nghiệm thật; dự đoán",
         "en": "Watch a real lab kit; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo U, I trên mạch của mô phỏng",
         "en": "Measure U and I on the simulation's circuit"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: R = U/I, đường I – U",
         "en": "Spreadsheet: R = U/I, I – U graph"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Điện trở, định luật Ohm song ngữ",
         "en": "Resistance and Ohm's law in two languages"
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
         "vi": "Đề có lời giải trên trang, nhiệt điện trở",
         "en": "Practice test with solutions on the site, thermistors"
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Dùng công cụ vẽ đồ thị (Excel/Google Sheets/GeoGebra) để vẽ phác và phân tích đường đặc trưng I – U của vật dẫn kim loại.",
         "en": "Use graphing tools (Excel, Google Sheets, GeoGebra) to sketch and analyse the I–U characteristic of a metal conductor."
        }
       ],
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm thông tin qua quan sát, truy cập nội dung số trong video (video khởi động, video thí nghiệm thật).",
         "en": "Find information by watching and exploring digital content in videos (the warm-up video, a real experiment video)."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Áp dụng công cụ số (bảng tính, mô phỏng) để tạo ra kiến thức: nhập U, I đo được, tìm điện trở.",
         "en": "Apply digital tools (spreadsheets, simulations) to build knowledge: enter measured U and I, find the resistance."
        }
       ],
       [
        {
         "vi": "2.1.NC1a",
         "en": "2.1.NC1a"
        },
        {
         "vi": "Dùng phần mềm trắc nghiệm/màn hình tương tác (Quizizz, PowerPoint) để trả lời câu hỏi.",
         "en": "Use quiz software or interactive screens (Quizizz, PowerPoint) to answer questions."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Xem video do công cụ AI tạo; kiểm tra một kết luận của “trợ lý AI” bằng số liệu và định luật Ohm.",
         "en": "Watch a video made with an AI tool; check an “AI assistant's” conclusion against data and Ohm's law."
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
         "vi": "resistance",
         "en": "resistance"
        },
        {
         "vi": "/rɪˈzɪstəns/",
         "en": "/rɪˈzɪstəns/"
        },
        {
         "vi": "điện trở",
         "en": "điện trở"
        }
       ],
       [
        {
         "vi": "conductor",
         "en": "conductor"
        },
        {
         "vi": "/kənˈdʌktə(r)/",
         "en": "/kənˈdʌktə(r)/"
        },
        {
         "vi": "vật dẫn",
         "en": "vật dẫn"
        }
       ],
       [
        {
         "vi": "I-V characteristics",
         "en": "I-V characteristics"
        },
        {
         "vi": "/ˌaɪ ˈviː ˌkærəktəˈrɪstɪks/",
         "en": "/ˌaɪ ˈviː ˌkærəktəˈrɪstɪks/"
        },
        {
         "vi": "đường đặc trưng vôn-ampe",
         "en": "đường đặc trưng vôn-ampe"
        }
       ],
       [
        {
         "vi": "Ohm's law",
         "en": "Ohm's law"
        },
        {
         "vi": "/əʊmz lɔː/",
         "en": "/əʊmz lɔː/"
        },
        {
         "vi": "định luật Ôm",
         "en": "định luật Ôm"
        }
       ],
       [
        {
         "vi": "potential difference",
         "en": "potential difference"
        },
        {
         "vi": "/pəˈtenʃl ˈdɪfrəns/",
         "en": "/pəˈtenʃl ˈdɪfrəns/"
        },
        {
         "vi": "hiệu điện thế",
         "en": "hiệu điện thế"
        }
       ],
       [
        {
         "vi": "filament lamp",
         "en": "filament lamp"
        },
        {
         "vi": "/ˈfɪləmənt læmp/",
         "en": "/ˈfɪləmənt læmp/"
        },
        {
         "vi": "bóng đèn dây tóc",
         "en": "bóng đèn dây tóc"
        }
       ],
       [
        {
         "vi": "thermistor",
         "en": "thermistor"
        },
        {
         "vi": "/θɜːˈmɪstə(r)/",
         "en": "/θɜːˈmɪstə(r)/"
        },
        {
         "vi": "nhiệt điện trở",
         "en": "nhiệt điện trở"
        }
       ],
       [
        {
         "vi": "ohmmeter",
         "en": "ohmmeter"
        },
        {
         "vi": "/ˈəʊmˌmiːtə(r)/",
         "en": "/ˈəʊmˌmiːtə(r)/"
        },
        {
         "vi": "ôm kế",
         "en": "ôm kế"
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
     "resistance",
     "/rɪˈzɪstəns/",
     "điện trở"
    ],
    [
     "conductor",
     "/kənˈdʌktə(r)/",
     "vật dẫn"
    ],
    [
     "I-V characteristics",
     "/ˌaɪ ˈviː ˌkærəktəˈrɪstɪks/",
     "đường đặc trưng vôn-ampe"
    ],
    [
     "Ohm's law",
     "/əʊmz lɔː/",
     "định luật Ôm"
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
    "vi": "Thí nghiệm thật: kiểm chứng định luật Ohm",
    "en": "Real experiment: testing Ohm's law"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Điện trở, kiểm chứng định luật Ohm (tiếng Việt)",
       "en": "Resistance, testing Ohm's law (in Vietnamese)"
      },
      "yt": "Na84bIP8BE0",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "19/12/2026: xem trên trang kênh EDISON; có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem cách mắc vôn kế song song, ampe kế nối tiếp với điện trở.",
        "en": "Watch how the voltmeter is connected in parallel and the ammeter in series with the resistor."
       },
       {
        "vi": "Tăng hiệu điện thế của nguồn thì số chỉ ampe kế thay đổi thế nào?",
        "en": "When the supply voltage goes up, how does the ammeter reading change?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tăng hiệu điện thế giữa hai đầu điện trở thì cường độ dòng điện qua nó",
       "en": "When the voltage across a resistor goes up, the current through it"
      },
      "chon": [
       {
        "vi": "tăng.",
        "en": "increases."
       },
       {
        "vi": "giảm.",
        "en": "decreases."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "bằng 0.",
        "en": "becomes zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hiệu điện thế lớn hơn đẩy điện tích chạy mạnh hơn. Hôm nay ta tìm quy luật chính xác và xem vật dẫn nào tuân theo nó.",
       "en": "A bigger voltage pushes charge round harder. Today we find the exact rule and which conductors follow it."
      }
     }
    }
   ],
   "giang": [
    [
     "The voltmeter goes in parallel, the ammeter in series.",
     "Vôn kế mắc song song, ampe kế mắc nối tiếp."
    ]
   ],
   "hoiGV": [
    [
     "Why is the ammeter in series?",
     "Vì sao ampe kế mắc nối tiếp?",
     "Để cùng dòng điện chạy qua ampe kế và điện trở."
    ]
   ],
   "meo": "Video tiếng Việt của kênh EDISON. Có thiết bị thì cho nhóm mắc mạch thật song song với mô phỏng."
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
      "vi": "Với bóng đèn sợi đốt, tăng hiệu điện thế gấp đôi thì cường độ dòng điện",
      "en": "For a filament lamp, if the voltage doubles, the current"
     }
    },
    {
     "ds": [
      {
       "vi": "A. tăng đúng gấp đôi, như điện trở.",
       "en": "A. exactly doubles, like a resistor."
      },
      {
       "vi": "B. tăng nhưng ít hơn gấp đôi.",
       "en": "B. increases, but by less than double."
      },
      {
       "vi": "C. tăng nhiều hơn gấp đôi.",
       "en": "C. increases by more than double."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Ghi dự đoán vào phiếu. Bước 2 sẽ cho biết nhóm nào đúng.",
      "en": "Write your prediction on the worksheet. Step 2 will show which group is right."
     }
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm một phút."
    ]
   ],
   "meo": "Đáp án B: dây tóc nóng lên, điện trở tăng."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo U, I trên mạch của mô phỏng",
    "en": "Measure U and I on the simulation's circuit"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Điện trở – định luật Ohm (mô phỏng của Góc Lý Tin)",
       "en": "Resistance – Ohm's law (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-dinh-luat-ohm.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở thử trên trang; R1 = 20 Ω cho I = U/20; đèn 6 V – 3 W cho 0,50 A ở 6 V và 0,33 A ở 3 V",
      "ds": [
       {
        "vi": "Chọn Điện trở R1. Đặt U = 2; 4; 6; 8; 10 V, mỗi lần đọc ampe kế và bấm Ghi số đo.",
        "en": "Choose Resistor R1. Set U = 2, 4, 6, 8, 10 V; read the ammeter and press Record reading each time."
       },
       {
        "vi": "Chọn Điện trở R2, đo ở U = 6 V.",
        "en": "Choose Resistor R2 and measure at U = 6 V."
       },
       {
        "vi": "Chọn Đèn sợi đốt 6 V – 3 W. Đặt U = 1,5; 3; 6 V, ghi số đo. Quan sát độ sáng.",
        "en": "Choose the 6 V 3 W filament lamp. Set U = 1.5, 3, 6 V and record. Watch the brightness."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change the voltage and read the current.",
     "Đổi hiệu điện thế và đọc cường độ dòng điện."
    ]
   ],
   "lenh": [
    [
     "Record nine readings, please.",
     "Các em ghi chín số đo."
    ]
   ],
   "meo": "Nhắc: với đèn thật, không đặt U vượt 6 V để không cháy đèn."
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
        "vi": "Linh kiện",
        "en": "Component"
       },
       {
        "vi": "U (V)",
        "en": "U (V)"
       },
       {
        "vi": "I (A)",
        "en": "I (A)"
       },
       {
        "vi": "R = U/I (Ω)",
        "en": "R = U/I (Ω)"
       }
      ],
      "hang": [
       [
        {
         "vi": "R1",
         "en": "R1"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "R1",
         "en": "R1"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "0,30",
         "en": "0.30"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "R1",
         "en": "R1"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "20",
         "en": "20"
        }
       ],
       [
        {
         "vi": "R2",
         "en": "R2"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "0,15",
         "en": "0.15"
        },
        {
         "vi": "40",
         "en": "40"
        }
       ],
       [
        {
         "vi": "đèn",
         "en": "lamp"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "0,22",
         "en": "0.22"
        },
        {
         "vi": "6,9",
         "en": "6.9"
        }
       ],
       [
        {
         "vi": "đèn",
         "en": "lamp"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "0,33",
         "en": "0.33"
        },
        {
         "vi": "9,1",
         "en": "9.1"
        }
       ],
       [
        {
         "vi": "đèn",
         "en": "lamp"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "12",
         "en": "12"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu đọc trên mô phỏng.",
      "en": "Sample readings from the simulation."
     }
    }
   ],
   "giang": [
    [
     "For R1, U over I is always twenty ohms. What about the lamp?",
     "Với R1, U chia I luôn bằng 20 Ω. Còn bóng đèn thì sao?"
    ]
   ],
   "hoiGV": [
    [
     "Does the lamp's resistance stay the same?",
     "Điện trở của đèn có không đổi không?",
     "Không: tăng từ 6,9 Ω lên 12 Ω khi dây tóc nóng sáng."
    ]
   ],
   "meo": "Kiểm tra dự đoán: đèn 3 V → 6 V, I chỉ tăng từ 0,33 lên 0,50 A (ít hơn gấp đôi)."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Vẽ đường đặc trưng I – U bằng bảng tính",
    "en": "Plot the I – U characteristics in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập U, I của R1, R2, đèn vào Google Trang tính. Thêm cột R = U/I.",
       "en": "Enter U and I for R1, R2 and the lamp in Google Sheets. Add a column R = U/I."
      },
      {
       "vi": "Vẽ ba đường I theo U trên cùng một đồ thị phân tán.",
       "en": "Plot the three I – U lines on one scatter chart."
      },
      {
       "vi": "Thêm đường xu hướng tuyến tính cho R1, R2: hệ số góc bằng bao nhiêu? Liên hệ thế nào với R?",
       "en": "Add linear trendlines for R1 and R2: what are the gradients? How are they related to R?"
      },
      {
       "vi": "Đường của đèn có thẳng không?",
       "en": "Is the lamp's line straight?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: R1: I = 0,050·U (hệ số góc 1/20); R2: I = 0,025·U (1/40). Đèn: đường cong, dốc giảm dần.",
      "en": "Sample result: R1: I = 0.050 × U (gradient 1/20); R2: I = 0.025 × U (1/40). Lamp: a curve that gets less steep."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật R1 được U/I = 19,6; 20,3; 20,1; 19,8 Ω. Kết luận?",
       "en": "Measuring R1 for real gave U/I = 19.6, 20.3, 20.1 and 19.8 Ω. Conclusion?"
      },
      "chon": [
       {
        "vi": "R1 ≈ 20 Ω không đổi, trong phạm vi sai số của đồng hồ.",
        "en": "R1 ≈ 20 Ω and constant, within the meter's uncertainty."
       },
       {
        "vi": "R1 tăng theo U.",
        "en": "R1 increases with U."
       },
       {
        "vi": "Định luật Ohm sai.",
        "en": "Ohm's law is wrong."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các giá trị dao động quanh 20 Ω, không tăng hay giảm theo U: sai số đồng hồ, R1 tuân theo định luật Ohm.",
       "en": "The values scatter around 20 Ω with no trend with U: meter uncertainty; R1 obeys Ohm's law."
      }
     }
    }
   ],
   "giang": [
    [
     "The gradient of the I – U graph is one over R.",
     "Hệ số góc của đồ thị I – U bằng 1/R."
    ]
   ],
   "meo": "Năng lực số: vẽ nhiều chuỗi số liệu trên một đồ thị, đường xu hướng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điện trở và định luật Ohm",
    "en": "Resistance and Ohm's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện trở R = U/I đặc trưng cho mức cản trở dòng điện của vật dẫn; đơn vị ôm (Ω), 1 Ω = 1 V/A.",
       "en": "Resistance R = U/I measures how much a conductor opposes current; unit ohm (Ω), 1 Ω = 1 V/A."
      },
      {
       "vi": "Định luật Ohm: cường độ dòng điện qua vật dẫn kim loại tỉ lệ thuận với hiệu điện thế giữa hai đầu vật dẫn, khi nhiệt độ không đổi: I = U/R.",
       "en": "Ohm's law: the current through a metal conductor is directly proportional to the voltage across it, at constant temperature: I = U/R."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Đường đặc trưng vôn – ampe của điện trở là đường thẳng qua gốc.",
       "en": "A resistor's I–V characteristic is a straight line through the origin."
      },
      {
       "vi": "Đèn sợi đốt: dây tóc nóng lên, điện trở tăng nên đường đặc trưng cong; đèn không tuân theo định luật Ohm.",
       "en": "Filament lamp: the filament heats up and its resistance rises, so the line curves; the lamp does not obey Ohm's law."
      },
      {
       "vi": "Điện trở kim loại tăng theo nhiệt độ. Nhiệt điện trở (thermistor) loại NTC thì điện trở giảm khi nóng.",
       "en": "Metal resistance rises with temperature. An NTC thermistor's resistance falls as it gets hotter."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Current is directly proportional to voltage, at constant temperature.",
     "Dòng điện tỉ lệ thuận với hiệu điện thế khi nhiệt độ không đổi."
    ]
   ],
   "lenh": [
    [
     "Say Ohm's law in English with your partner.",
     "Nói định luật Ohm bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "characteristic",
     "/ˌkærəktəˈrɪstɪk/",
     "đường đặc trưng"
    ],
    [
     "filament",
     "/ˈfɪləmənt/",
     "dây tóc"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1: đáp án B."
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
      "vi": "Đặt hiệu điện thế 6,0 V vào hai đầu điện trở 12 Ω. Tính cường độ dòng điện. Nếu tăng U lên 9,0 V thì I bằng bao nhiêu?",
      "en": "A voltage of 6.0 V is put across a 12 Ω resistor. Find the current. What is I if U rises to 9.0 V?"
     }
    },
    {
     "ds": [
      {
       "vi": "I = U/R = 6,0/12 = 0,50 A.",
       "en": "I = U/R = 6.0/12 = 0.50 A."
      },
      {
       "vi": "R không đổi: I' = 9,0/12 = 0,75 A (U tăng 1,5 lần thì I tăng 1,5 lần).",
       "en": "R is constant: I' = 9.0/12 = 0.75 A (U up 1.5 times, so I up 1.5 times)."
      },
      {
       "vi": "Kiểm tra trên mô phỏng với R1 = 20 Ω: U = 6 V cho 0,30 A = 6/20.",
       "en": "Check on the simulation with R1 = 20 Ω: U = 6 V gives 0.30 A = 6/20."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Divide the voltage by the resistance.",
     "Chia hiệu điện thế cho điện trở."
    ]
   ],
   "meo": "Ba bước: Đổi đơn vị → Áp dụng công thức → Kiểm tra."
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
      "vi": "Đề: bóng đèn 6 V – 3 W mắc vào nguồn 3 V. Tính cường độ dòng điện. Chatbot trả lời: “R = U²/P = 36/3 = 12 Ω. Ở 3 V: I = 3/12 = 0,25 A.”",
      "en": "Problem: a 6 V 3 W lamp is connected to 3 V. Find the current. A chatbot answered: “R = U²/P = 36/3 = 12 Ω. At 3 V: I = 3/12 = 0.25 A.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chỗ chưa đúng của AI là gì?",
       "en": "What is not right in the AI's answer?"
      },
      "chon": [
       {
        "vi": "Coi điện trở dây tóc không đổi, trong khi ở 3 V dây tóc nguội hơn, điện trở nhỏ hơn.",
        "en": "It treats the filament's resistance as constant, but at 3 V the filament is cooler and its resistance is lower."
       },
       {
        "vi": "Tính sai R = U²/P.",
        "en": "R = U²/P is calculated wrongly."
       },
       {
        "vi": "Dùng sai đơn vị.",
        "en": "It used the wrong unit."
       },
       {
        "vi": "Không có chỗ nào sai.",
        "en": "Nothing is wrong."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "12 Ω chỉ đúng khi đèn sáng bình thường ở 6 V. Mô phỏng (và đèn thật) cho khoảng 0,33 A ở 3 V, tức R ≈ 9 Ω. Bài tập SGK thường ghi “coi điện trở không đổi”; khi không có giả thiết đó, câu trả lời của AI là gần đúng thô.",
       "en": "12 Ω holds only at the normal 6 V. The simulation (and a real lamp) give about 0.33 A at 3 V, so R ≈ 9 Ω. Textbook problems usually say “assume constant resistance”; without that assumption the AI's answer is only a rough estimate."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: đo thử trên mô phỏng, rồi viết câu lệnh yêu cầu AI nêu rõ giả thiết của nó.",
      "en": "Task: measure it on the simulation, then write a prompt asking the AI to state its assumptions."
     }
    }
   ],
   "giang": [
    [
     "Ask the AI what it assumed.",
     "Hỏi AI xem nó đã giả thiết điều gì."
    ]
   ],
   "meo": "AI: nhận ra giả thiết ngầm trong câu trả lời AI và kiểm chứng bằng số đo."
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
       "vi": "Dòng điện 0,40 A chạy qua điện trở 15 Ω. Hiệu điện thế giữa hai đầu điện trở là",
       "en": "A current of 0.40 A flows through a 15 Ω resistor. The voltage across it is"
      },
      "chon": [
       {
        "vi": "6,0 V.",
        "en": "6.0 V."
       },
       {
        "vi": "37,5 V.",
        "en": "37.5 V."
       },
       {
        "vi": "0,027 V.",
        "en": "0.027 V."
       },
       {
        "vi": "15,4 V.",
        "en": "15.4 V."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "U = IR = 0,40 · 15 = 6,0 V.",
       "en": "U = IR = 0.40 × 15 = 6.0 V."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai điện trở R1 = 20 Ω và R2 = 40 Ω. Trên đồ thị I – U, đường của R2",
       "en": "Two resistors R1 = 20 Ω and R2 = 40 Ω. On an I – U graph, the line for R2"
      },
      "chon": [
       {
        "vi": "dốc bằng một nửa đường của R1.",
        "en": "is half as steep as R1's."
       },
       {
        "vi": "dốc gấp đôi đường của R1.",
        "en": "is twice as steep as R1's."
       },
       {
        "vi": "là đường cong.",
        "en": "is a curve."
       },
       {
        "vi": "trùng đường của R1.",
        "en": "is the same as R1's."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hệ số góc bằng 1/R: 1/40 bằng một nửa 1/20. Kiểm tra trên mô phỏng: ở 6 V, R2 cho 0,15 A, R1 cho 0,30 A.",
       "en": "The gradient is 1/R: 1/40 is half of 1/20. Check on the simulation: at 6 V, R2 gives 0.15 A and R1 gives 0.30 A."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 23 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 23 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try these two questions on your own first.",
     "Các em tự làm hai câu này trước."
    ]
   ],
   "meo": "Đề tự luyện trên trang có chấm điểm và lời giải từng câu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Điện trở trong đời sống",
    "en": "Resistance in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Bóng đèn sợi đốt hay cháy đúng lúc bật: dây tóc nguội có điện trở nhỏ, dòng điện lúc bật lớn gấp nhiều lần lúc sáng ổn định.",
       "en": "Filament bulbs often fail at switch-on: the cold filament has low resistance, so the switch-on current is many times the steady current."
      },
      {
       "vi": "Nhiệt điện trở dùng trong nhiệt kế điện tử, nồi cơm điện, cảm biến nhiệt độ: đo R để biết nhiệt độ.",
       "en": "Thermistors are used in digital thermometers, rice cookers and temperature sensors: measuring R tells the temperature."
      },
      {
       "vi": "Chiết áp (biến trở) trong núm chỉnh âm lượng: đổi R để đổi dòng điện.",
       "en": "Potentiometers in volume knobs change R to change the current."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao đèn LED tiết kiệm điện và bền hơn đèn sợi đốt?",
      "en": "Discuss: why are LED lamps more efficient and longer-lasting than filament lamps?"
     }
    }
   ],
   "giang": [
    [
     "A cold filament has a low resistance.",
     "Dây tóc nguội có điện trở nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "Why does a thermometer use a thermistor?",
     "Vì sao nhiệt kế điện tử dùng nhiệt điện trở?",
     "Điện trở thay đổi rõ theo nhiệt độ, đo được dễ bằng mạch điện."
    ]
   ],
   "meo": "Mở rộng: cho học sinh đo điện trở của đèn nguội bằng đồng hồ vạn năng, so với 12 Ω."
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
        "resistance",
        "điện trở"
       ],
       [
        "conductor",
        "vật dẫn"
       ],
       [
        "I-V characteristics",
        "đường đặc trưng vôn-ampe"
       ],
       [
        "Ohm's law",
        "định luật Ôm"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "filament lamp",
        "bóng đèn dây tóc"
       ],
       [
        "thermistor",
        "nhiệt điện trở"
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
       "vi": "Viết định luật Ohm bằng tiếng Anh.",
       "en": "Write Ohm's law in English."
      },
      {
       "vi": "Vì sao đường đặc trưng của đèn sợi đốt là đường cong?",
       "en": "Why is a filament lamp's characteristic a curve?"
      },
      {
       "vi": "U = 12 V, R = 24 Ω. Tính I.",
       "en": "U = 12 V, R = 24 Ω. Find I."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: I = 12/24 = 0,50 A.",
      "en": "Answer to question 3: I = 12/24 = 0.50 A."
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
      "vi": "Bài sau: nguồn điện. Về nhà làm đề tự luyện Bài 23 trên Góc Lý Tin.",
      "en": "Next lesson: power supplies. At home, do the Lesson 23 practice test on Góc Lý Tin."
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
