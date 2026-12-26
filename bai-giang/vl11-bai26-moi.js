/* Bài giảng song ngữ – Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai26.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: I = E/(R + R₀ + r); U = E − rI. Pin 1: R = 0 → I ≈ 0,323 A, U ≈ 1,29 V; R = 10 Ω → I ≈ 0,105 A, U ≈ 1,47 V; R = 20 Ω → I ≈ 0,063 A, U ≈ 1,50 V; R = 50 Ω → I ≈ 0,028 A, U ≈ 1,53 V. Pin 2: R = 0 → I ≈ 0,220 A, U ≈ 0,88 V; R = 10 Ω → I ≈ 0,087 A, U ≈ 1,22 V. Đồ thị pin 1: cắt trục U ở 1,55 V, hệ số góc −0,80 Ω. AI sai: r = U/I.
   Bài cũ vl11-bai26 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai26-moi",
 "tomTat": "../#/bai/bai-26-thuc-hanh-do-suat-dien-dong-va-dien-tro-trong-cua-pin-dien-hoa",
 "tieuDe": {
  "vi": "Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá (khung Góc Lý Tin)",
  "en": "Lesson 26. Practical: measuring the emf and internal resistance of an electrochemical cell (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 33 (tiết 65–66) theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Pin 1,5 V mới và pin đã dùng, biến trở, điện trở bảo vệ, đồng hồ đo điện đa năng, khoá, dây nối.",
     "en": "A new and a used 1.5 V cell, a variable resistor, a protective resistor, a multimeter, a switch and wires."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4), câu lệnh tiếng Anh các bước thí nghiệm theo bản tiếng Anh của Bộ (slide 12) và phiếu bài tập; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The e.m.f. is equal to the intercept on the U-axis” và cách đọc số đo “one point three seven six volts”. Lớp khá: Mức 3 – nhóm viết phần nhận xét của báo cáo và trình bày đồ thị bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4), the English instructions for the procedure from the training material (slide 12) and the worksheet, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The e.m.f. is equal to the intercept on the U-axis” and reading readings aloud, e.g. “one point three seven six volts”. Stronger classes: Level 3 – groups write the evaluation of their report and present their graph in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 26) KHÔNG có bảng từ vựng cho bài này → bảng 10 từ do bài giảng tự soạn theo mẫu (Key word(s) – Meaning – Word in context): các từ và nhiều câu ví dụ lấy từ bản tiếng Anh của Bộ (variable resistor, digital multimeter, protective resistor, terminal potential difference, best-fit straight line, intercept) và thuật ngữ của trang tóm tắt (electrochemical cell, slope); phiên âm Anh–Anh do bài giảng bổ sung.",
   "tuVung": [
    {
     "tu": "electromotive force (e.m.f.)",
     "am": "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "nghia": "suất điện động",
     "cau": "The e.m.f. of the cell is equal to the intercept U₀ of the U–I graph."
    },
    {
     "tu": "internal resistance",
     "am": "/ɪnˈtɜːnl rɪˈzɪstəns/",
     "nghia": "điện trở trong",
     "cau": "An old cell has a larger internal resistance than a new cell."
    },
    {
     "tu": "electrochemical cell",
     "am": "/ɪˌlektrəʊˈkemɪkl sel/",
     "nghia": "pin điện hoá",
     "cau": "A 1.5 V dry cell is a common electrochemical cell."
    },
    {
     "tu": "variable resistor",
     "am": "/ˈveəriəbl rɪˈzɪstə(r)/",
     "nghia": "biến trở",
     "cau": "Adjust the variable resistor to 100 Ω."
    },
    {
     "tu": "protective resistor",
     "am": "/prəˈtektɪv rɪˈzɪstə(r)/",
     "nghia": "điện trở bảo vệ",
     "cau": "The protective resistor R₀ keeps the current from becoming too large."
    },
    {
     "tu": "digital multimeter",
     "am": "/ˈdɪdʒɪtl ˈmʌltimiːtə(r)/",
     "nghia": "đồng hồ đo điện đa năng hiện số",
     "cau": "Two digital multimeters are used as a voltmeter and an ammeter."
    },
    {
     "tu": "terminal potential difference",
     "am": "/ˈtɜːmɪnl pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế giữa hai cực của nguồn",
     "cau": "Record the terminal potential difference U and the current I in Table 26.1."
    },
    {
     "tu": "best-fit line",
     "am": "/ˌbest ˈfɪt laɪn/",
     "nghia": "đường thẳng đi gần nhất các điểm thực nghiệm",
     "cau": "Draw the best-fit straight line through the points."
    },
    {
     "tu": "intercept",
     "am": "/ˈɪntəsept/",
     "nghia": "giao điểm của đồ thị với trục (cắt trục)",
     "cau": "Extend the graph to intercept the vertical axis at U₀."
    },
    {
     "tu": "slope (gradient)",
     "am": "/sləʊp/, /ˈɡreɪdiənt/",
     "nghia": "độ dốc (của đồ thị)",
     "cau": "The internal resistance is equal to minus the slope of the U–I graph."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cách mắc dụng cụ",
       "en": "Describing how to connect the apparatus"
      },
      "mau": [
       "The ammeter is connected in series with the cell.",
       "The voltmeter is connected across the terminals of the cell."
      ]
     },
     {
      "chucNang": {
       "vi": "Ra lệnh, mô tả các bước",
       "en": "Giving and following instructions"
      },
      "mau": [
       "Adjust the variable resistor to 100 Ω. Close switch K. Record U and I. Open switch K.",
       "Repeat the steps four more times, gradually decreasing R."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả và đọc đồ thị",
       "en": "Describing and reading a graph"
      },
      "mau": [
       "The graph is a straight line sloping downwards: the larger the current, the smaller the terminal p.d.",
       "The e.m.f. is equal to the intercept on the U-axis. The internal resistance is equal to minus the slope."
      ]
     },
     {
      "chucNang": {
       "vi": "Báo cáo kết quả, nhận xét sai số",
       "en": "Reporting a result and evaluating errors"
      },
      "mau": [
       "The e.m.f. of the old cell is one point four zero zero plus or minus nought point nought nought four volts.",
       "The main source of error was the cell warming up while the switch was closed."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc tên dụng cụ, đọc số chỉ của đồng hồ, thực hiện các bước theo câu lệnh tiếng Anh, mô tả đồ thị U – I của pin cũ và pin mới, viết kết quả có sai số, viết phần nhận xét của báo cáo, chơi ô chữ, hộp quà, đúng/sai, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they name the apparatus, read the meters, follow the English instructions for each step, describe the U–I graphs of the old and new cells, write results with uncertainties, write the evaluation of their report, play the crossword, mystery boxes, true/false and matching games, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "U = ℰ − Ir; đồ thị U theo I là đường thẳng dốc xuống; ℰ = U₀ (giao điểm với trục U); r = (U_M − U_N)/(I_N − I_M) = − độ dốc; mạch đo, vai trò của R₀; ước lượng sai số bằng đồ thị; so sánh pin cũ và pin mới.",
     "en": "U = ℰ − Ir; the U–I graph is a straight line sloping downwards; ℰ = U₀ (the intercept on the U-axis); r = (U_M − U_N)/(I_N − I_M) = minus the slope; the circuit and the role of R₀; estimating uncertainties from the graph; comparing an old and a new cell."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả cách mắc, làm theo các bước, đọc đồ thị và báo cáo kết quả trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe the circuit, follow the steps, read the graph and report the results in group work, reports and games."
    },
    "cognition": {
     "vi": "Thiết kế phương án đo từ U = ℰ − Ir; giải thích vì sao không đo trực tiếp được r; ngoại suy đồ thị đến I = 0; ước lượng sai số bằng đường dốc nhất/ít dốc nhất; phát hiện lỗi trong lời giải trên mạng; so sánh đồ thị pin cũ và pin mới; đề xuất phương án khác.",
     "en": "Design the method from U = ℰ − Ir; explain why r cannot be measured directly; extrapolate the graph to I = 0; estimate uncertainties with the steepest and least steep lines; find the mistake in an online answer; compare the graphs of an old and a new cell; suggest another method."
    },
    "culture": {
     "vi": "Pin điện hoá trong đời sống: pin cũ làm đèn pin sáng yếu; pin lithium-ion của điện thoại, xe điện (Em có biết tr.113); thói quen tiết kiệm pin, thu gom pin cũ đúng nơi quy định; trung thực khi ghi số liệu.",
     "en": "Electrochemical cells in daily life: old cells make a torch dim; lithium-ion batteries in phones and electric vehicles (Did you know, p.113); saving batteries and recycling old cells properly; honesty when recording data."
    }
   },
   "phieu": {
    "tomTat": [
     "The terminal potential difference of a cell carrying a current I is U = ℰ − Ir. So the graph of U against I is a straight line sloping downwards.",
     "Circuit: the cell, switch K, an ammeter, a variable resistor R and a protective resistor R₀ are connected in series; a voltmeter is connected across the terminals of the cell. R₀ keeps the current from becoming too large.",
     "Change R to get five pairs of U and I. Plot U against I and draw the best-fit straight line. Extend it to I = 0: the intercept U₀ is the e.m.f. ℰ.",
     "Choose two points M and N on the line: r = (U_M − U_N)/(I_N − I_M), i.e. r is minus the slope. An old cell has a smaller e.m.f. and a larger internal resistance than a new cell."
    ],
    "viDu": {
     "de": "Two points are read from the best-fit line of an old cell: M (10 mA; 1.380 V) and N (60 mA; 1.281 V). Calculate the internal resistance and the e.m.f. of the cell.",
     "buoc": [
      "Step 1 – Convert the currents into amperes: I_M = 0.010 A, I_N = 0.060 A; U_M = 1.380 V, U_N = 1.281 V.",
      "Step 2 – Internal resistance: r = (U_M − U_N)/(I_N − I_M) = (1.380 − 1.281)/(0.060 − 0.010) = 0.099/0.050 ≈ 2.0 Ω (1.98 Ω).",
      "Step 3 – E.m.f.: from U = ℰ − Ir, ℰ = U_M + I_M r = 1.380 + 0.010 × 1.98 ≈ 1.400 V."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "On the graph of U against I for a cell, the intercept on the U-axis (I = 0) gives",
      "chon": [
       "the internal resistance.",
       "the e.m.f. of the cell.",
       "the short-circuit current.",
       "the resistance R₀."
      ],
      "dung": 1,
      "dap": "B. At I = 0, U = ℰ − 0 = ℰ, so U₀ = ℰ."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "variable resistor",
        "biến trở"
       ],
       [
        "protective resistor",
        "điện trở bảo vệ"
       ],
       [
        "intercept",
        "giao điểm với trục"
       ],
       [
        "slope",
        "độ dốc"
       ]
      ],
      "dap": "1 – biến trở; 2 – điện trở bảo vệ; 3 – giao điểm với trục; 4 – độ dốc."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The ammeter is connected in ______ with the cell. The voltmeter is connected ______ the terminals of the cell. The protective resistor keeps the ______ from becoming too large.",
      "dap": "series; across; current."
     },
     {
      "loai": "dungSai",
      "de": "A group measures U and I for a 1.5 V dry cell.",
      "y": [
       {
        "en": "The internal resistance can be measured directly with the ohm range of a multimeter.",
        "dung": false
       },
       {
        "en": "The U–I graph is a straight line sloping downwards.",
        "dung": true
       },
       {
        "en": "The internal resistance is equal to minus the slope of the U–I graph.",
        "dung": true
       },
       {
        "en": "Switch K should stay closed during the whole experiment.",
        "dung": false
       }
      ],
      "dap": "a False: the ohm range uses the meter's own cell and works only for a part of a circuit with no source. b True: U = ℰ − Ir. c True: slope = −r. d False: close K only while reading; otherwise the cell warms up and ℰ, r change."
     },
     {
      "loai": "giaiThich",
      "de": "(Experimental Design a) Can a digital multimeter be used to measure the e.m.f. and internal resistance of a cell directly? Explain your answer.",
      "dap": "E.m.f.: only approximately – a digital voltmeter across the cell in an open circuit takes a very small current, so U = ℰ − Ir is very slightly less than ℰ. Internal resistance: no – the ohm range drives its own current through the part being measured, so it only works for a part of a circuit that contains no source."
     },
     {
      "loai": "giaiThich",
      "de": "(Experimental Design b) To determine the e.m.f. and internal resistance of a cell, which physical quantities need to be measured?",
      "dap": "The terminal potential difference U and the current I through the cell, for several different values of the variable resistor R (at least two pairs; five pairs for a graph)."
     },
     {
      "loai": "tinh",
      "de": "For a new cell, two points on the U–I graph are (20 mA; 1.540 V) and (80 mA; 1.510 V). Calculate the internal resistance and the e.m.f. of the cell.",
      "dap": "r = (1.540 − 1.510)/(0.080 − 0.020) = 0.030/0.060 = 0.5 Ω; ℰ = 1.540 + 0.020 × 0.5 = 1.55 V."
     },
     {
      "loai": "tinh",
      "de": "Another method: with one value of R the readings are U₁ = 1.40 V, I₁ = 0.20 A; with another value they are U₂ = 1.25 V, I₂ = 0.50 A. Solve U₁ = ℰ − I₁r and U₂ = ℰ − I₂r to find ℰ and r.",
      "dap": "Subtract: 1.40 − 1.25 = (0.50 − 0.20)r, so r = 0.15/0.30 = 0.50 Ω; ℰ = 1.40 + 0.20 × 0.50 = 1.50 V."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the circuit should not be left closed for a long time during the experiment.",
      "dap": "A current flows all the time, so the cell uses up its energy and warms up; its e.m.f. and internal resistance change during the measurement and the results become inaccurate (the cell also runs down)."
     },
     {
      "loai": "tinh",
      "de": "A lithium-ion cell has an e.m.f. of about 3.2 V. How many cells must be connected in series to make a 48 V battery pack?",
      "dap": "48/3.2 = 15 cells."
     }
    ],
    "nguon": "Phiếu theo bản tiếng Anh Lesson 26 của tài liệu dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT, Tập 2 – Lớp 11): câu giải thích a, b lấy đúng câu hỏi Experimental Design của Bộ; tài liệu không có tóm tắt, worked example và đáp án cho bài này → Summary, worked example (số liệu minh hoạ của bài giảng) và đáp án do bài giảng soạn; câu tính 1 và câu pin lithium-ion theo câu hỏi tự kiểm tra 3, 5 của trang tóm tắt; câu “another method” theo phương án khác trong giáo án của thầy (hệ hai phương trình). Đáp số đã tính lại: 1,98 Ω, 1,400 V; 0,5 Ω, 1,55 V; 0,50 Ω, 1,50 V; 15 pin."
   },
   "docCongThuc": [
    [
     "U = ℰ − Ir",
     "U equals epsilon minus I r",
     "The terminal p.d. is less than the e.m.f. by the drop Ir inside the cell."
    ],
    [
     "ℰ = U₀",
     "epsilon equals U nought",
     "The e.m.f. is the intercept of the U–I graph on the U-axis (I = 0)."
    ],
    [
     "r = (U_M − U_N)/(I_N − I_M)",
     "r equals, open bracket, U M minus U N, close bracket, over, open bracket, I N minus I M, close bracket",
     "The internal resistance from two points M and N on the best-fit line."
    ],
    [
     "r = 2.0 ± 0.1 Ω",
     "r equals two point nought plus or minus nought point one ohms",
     "Writing a result with its uncertainty."
    ],
    [
     "12.6 mA",
     "twelve point six milliamps",
     "Reading an ammeter."
    ],
    [
     "=SLOPE(C2:C6, D2:D6)",
     "equals SLOPE, C two to C six, D two to D six",
     "The spreadsheet function for the slope of the best-fit line."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Thiết kế (hoặc lựa chọn) được phương án đo ℰ và r dựa vào U = ℰ − Ir; vẽ đúng sơ đồ mạch, nêu được vai trò của R₀.",
      "en": "Designs (or chooses) a method to measure ℰ and r based on U = ℰ − Ir; draws the circuit correctly and states the role of R₀."
     },
     {
      "vi": "Lắp mạch đúng, an toàn (ampe kế nối tiếp, vôn kế song song, đúng thang đo, chỉ đóng K khi đọc số); đo được 5 cặp U, I cho pin cũ và pin mới, ghi số liệu trung thực.",
      "en": "Builds the circuit correctly and safely (ammeter in series, voltmeter in parallel, correct ranges, K closed only while reading); measures five pairs of U and I for the old and new cells and records them honestly."
     },
     {
      "vi": "Vẽ được đồ thị U – I, xác định ℰ = U₀ và r từ hai điểm M, N (hoặc bằng bảng tính), ước lượng được sai số; nhận xét được pin cũ – pin mới.",
      "en": "Plots the U–I graph, finds ℰ = U₀ and r from two points M and N (or with a spreadsheet), estimates the uncertainties and compares the old and new cells."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: e.m.f., internal resistance, variable resistor, protective resistor, digital multimeter, terminal potential difference, best-fit line, intercept, slope.",
      "en": "Uses the key words correctly: e.m.f., internal resistance, variable resistor, protective resistor, digital multimeter, terminal potential difference, best-fit line, intercept, slope."
     },
     {
      "vi": "Đọc được số đo và kết quả có sai số, ví dụ “one point three seven six volts”, “two point nought plus or minus nought point one ohms”.",
      "en": "Reads readings and results with uncertainties aloud, e.g. “one point three seven six volts”, “two point nought plus or minus nought point one ohms”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Trên đồ thị U – I, em đọc suất điện động ở đâu? (Đáp số: giao điểm của đường thẳng với trục U, ứng với I = 0)",
      "en": "Where on the U–I graph do you read the e.m.f.? (Answer: where the line meets the U-axis, at I = 0)"
     },
     {
      "vi": "Hai điểm trên đồ thị: (20 mA; 1,46 V) và (60 mA; 1,38 V). Tính r và ℰ. (Đáp số: 2,0 Ω; 1,50 V)",
      "en": "Two points on the graph: (20 mA; 1.46 V) and (60 mA; 1.38 V). Find r and ℰ. (Answer: 2.0 Ω; 1.50 V)"
     },
     {
      "vi": "Viết một câu tiếng Anh nêu tác dụng của điện trở bảo vệ R₀.",
      "en": "Write one English sentence about what the protective resistor R₀ is for."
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
     "vi": "Gợi tò mò về pin cũ; dự đoán.",
     "en": "Spark curiosity about old batteries; predict."
    },
    "noiDung": {
     "vi": "Video đo điện trở trong thật; câu dự đoán.",
     "en": "Real internal resistance video; prediction question."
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
     "vi": "Đo U, I với ít nhất 5 giá trị R cho hai pin.",
     "en": "Measure U and I for at least 5 values of R for two cells."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-nguon-dien; bảng số liệu.",
     "en": "Simulation vl11-nguon-dien; data table."
    },
    "sanPham": {
     "vi": "Bảng R, I, U.",
     "en": "A table of R, I, U."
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
     "vi": "Vẽ U theo I, đường thẳng gần nhất, đọc E và r.",
     "en": "Plot U against I with a best-fit line and read E and r."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng tuyến tính.",
     "en": "Spreadsheet, linear trendline."
    },
    "sanPham": {
     "vi": "Giá trị E, r và kết luận.",
     "en": "Values of E and r and conclusion."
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
     "vi": "Kiến thức: suất điện động và điện trở trong của pin",
     "en": "Explain: the e.m.f. and internal resistance of a cell"
    },
    "slide": [
     10,
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu E, r, U = E − rI song ngữ; nêu sai số.",
     "en": "State E, r and U = E − rI in both languages; discuss errors."
    },
    "noiDung": {
     "vi": "U = E − rI; E là giao điểm với trục U, r là độ lớn hệ số góc.",
     "en": "U = E − rI; E is the U-intercept, r the size of the slope."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phản biện lời giải AI tính r = U/I.",
     "en": "Question an AI solution that uses r = U/I."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào pin cũ, ắc quy; báo cáo thực hành; củng cố từ vựng.",
     "en": "Practise and apply to old batteries and car batteries; write the report; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, mẫu báo cáo, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, report template, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Báo cáo, phiếu ra lớp.",
     "en": "Reports and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Bài 26. Thực hành: Đo suất điện động và điện trở trong của pin điện hoá",
    "en": "Lesson 26. Practical: measuring the emf and internal resistance of an electrochemical cell"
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
      "vi": "Đo điện trở trong của pin thật → đo U, I với nhiều giá trị biến trở trên mô phỏng → tự vẽ đường U = E − rI, đọc E và r → kiểm chứng, phản biện cùng AI",
      "en": "Measure a real cell's internal resistance → measure U and I for several resistor settings on the simulation → plot U = E − rI and read E and r yourself → check and question it with AI"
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
     "Good morning, class. An old battery still shows 1.4 volts on a meter, but it can't run a torch. Why?",
     "Chào cả lớp. Pin cũ đo vẫn được 1,4 V nhưng không thắp nổi đèn pin. Vì sao?"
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
     "electromotive force (e.m.f.)",
     "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "suất điện động"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-nguon-dien (pin 1: E = 1,55 V, r = 0,80 Ω; pin 2 (cũ): E = 1,45 V, r = 2,60 Ω; pin 3 (hai pin nối tiếp): E = 3,10 V, r = 1,60 Ω; điện trở bảo vệ R₀ = 4 Ω, biến trở 0–50 Ω; số đo có sai số nhỏ ngẫu nhiên). Bài cũ (vl11-bai26) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** suất điện động, điện trở trong của nguồn và cách bố trí thí nghiệm đo.",
       "en": "**Recognise** e.m.f., internal resistance and how the practical is set up."
      },
      {
       "vi": "**Đo U, I trên mô phỏng** với nhiều giá trị biến trở, vẽ đồ thị và tìm E, r bằng bảng tính.",
       "en": "**Measure U and I on the simulation** for several resistor settings, plot the graph and find E and r in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức U = E − rI và cách đọc E, r trên đồ thị.",
       "en": "**State U = E − rI and how to read E and r from the graph in Vietnamese and in English**."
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
         "vi": "Xem đo điện trở trong thật; dự đoán",
         "en": "Watch a real internal resistance practical; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo U, I trên mô phỏng",
         "en": "Measure U and I on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị U – I, E, r",
         "en": "Spreadsheet: U – I graph, E and r"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Suất điện động, điện trở trong song ngữ",
         "en": "E.m.f. and internal resistance in two languages"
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
         "vi": "Đề có lời giải trên trang, pin cũ, ắc quy",
         "en": "Practice test with solutions on the site, old batteries, car batteries"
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
         "vi": "Dùng bảng tính số (Excel/Google Sheets) để nhập số liệu, tự động tính ℰ, r và sai số thực nghiệm (slide 17).",
         "en": "Use a spreadsheet (Excel/Google Sheets) to enter the data and calculate ℰ, r and their uncertainties automatically (slide 17)."
        }
       ],
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Quan sát video (video AI khởi động, video thí nghiệm thật), tìm và chọn lọc thông tin trong môi trường số (slide 5, 13, 18).",
         "en": "Watch videos (the AI warm-up video, a real experiment video) and find and select information in a digital environment (slides 5, 13, 18)."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, biểu đồ, mô phỏng PhET) để tạo ra kết quả và sản phẩm: đồ thị U – I, báo cáo (slide 13, 17, 19).",
         "en": "Use digital tools (spreadsheets, charts, the PhET simulation) to create results and products: the U–I graph and the report (slides 13, 17, 19)."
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
         "vi": "electromotive force (e.m.f.)",
         "en": "electromotive force (e.m.f.)"
        },
        {
         "vi": "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
         "en": "/ɪˌlektrəʊˈməʊtɪv fɔːs/"
        },
        {
         "vi": "suất điện động",
         "en": "suất điện động"
        }
       ],
       [
        {
         "vi": "internal resistance",
         "en": "internal resistance"
        },
        {
         "vi": "/ɪnˈtɜːnl rɪˈzɪstəns/",
         "en": "/ɪnˈtɜːnl rɪˈzɪstəns/"
        },
        {
         "vi": "điện trở trong",
         "en": "điện trở trong"
        }
       ],
       [
        {
         "vi": "electrochemical cell",
         "en": "electrochemical cell"
        },
        {
         "vi": "/ɪˌlektrəʊˈkemɪkl sel/",
         "en": "/ɪˌlektrəʊˈkemɪkl sel/"
        },
        {
         "vi": "pin điện hoá",
         "en": "pin điện hoá"
        }
       ],
       [
        {
         "vi": "variable resistor",
         "en": "variable resistor"
        },
        {
         "vi": "/ˈveəriəbl rɪˈzɪstə(r)/",
         "en": "/ˈveəriəbl rɪˈzɪstə(r)/"
        },
        {
         "vi": "biến trở",
         "en": "biến trở"
        }
       ],
       [
        {
         "vi": "protective resistor",
         "en": "protective resistor"
        },
        {
         "vi": "/prəˈtektɪv rɪˈzɪstə(r)/",
         "en": "/prəˈtektɪv rɪˈzɪstə(r)/"
        },
        {
         "vi": "điện trở bảo vệ",
         "en": "điện trở bảo vệ"
        }
       ],
       [
        {
         "vi": "digital multimeter",
         "en": "digital multimeter"
        },
        {
         "vi": "/ˈdɪdʒɪtl ˈmʌltimiːtə(r)/",
         "en": "/ˈdɪdʒɪtl ˈmʌltimiːtə(r)/"
        },
        {
         "vi": "đồng hồ đo điện đa năng hiện số",
         "en": "đồng hồ đo điện đa năng hiện số"
        }
       ],
       [
        {
         "vi": "terminal potential difference",
         "en": "terminal potential difference"
        },
        {
         "vi": "/ˈtɜːmɪnl pəˈtenʃl ˈdɪfrəns/",
         "en": "/ˈtɜːmɪnl pəˈtenʃl ˈdɪfrəns/"
        },
        {
         "vi": "hiệu điện thế giữa hai cực của nguồn",
         "en": "hiệu điện thế giữa hai cực của nguồn"
        }
       ],
       [
        {
         "vi": "best-fit line",
         "en": "best-fit line"
        },
        {
         "vi": "/ˌbest ˈfɪt laɪn/",
         "en": "/ˌbest ˈfɪt laɪn/"
        },
        {
         "vi": "đường thẳng đi gần nhất các điểm thực nghiệm",
         "en": "đường thẳng đi gần nhất các điểm thực nghiệm"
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
     "electromotive force (e.m.f.)",
     "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "suất điện động"
    ],
    [
     "internal resistance",
     "/ɪnˈtɜːnl rɪˈzɪstəns/",
     "điện trở trong"
    ],
    [
     "electrochemical cell",
     "/ɪˌlektrəʊˈkemɪkl sel/",
     "pin điện hoá"
    ],
    [
     "variable resistor",
     "/ˈveəriəbl rɪˈzɪstə(r)/",
     "biến trở"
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
    "vi": "Thí nghiệm thật: đo điện trở trong của pin",
    "en": "Real practical: internal resistance of a cell"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo điện trở trong của pin (Physics Online, thí nghiệm thật)",
       "en": "Working out internal resistance (Physics Online, a real practical)"
      },
      "yt": "vSHGgmUy7Vc",
      "nguon": "YouTube – kênh Physics Online, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Pin nối với biến trở, ampe kế nối tiếp, vôn kế mắc hai đầu pin.",
        "en": "A cell connected to a variable resistor, with an ammeter in series and a voltmeter across the cell."
       },
       {
        "vi": "Khi giảm biến trở, dòng điện tăng; số chỉ vôn kế thay đổi thế nào?",
        "en": "Lowering the resistance raises the current; how does the voltmeter reading change?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dòng điện càng lớn thì hiệu điện thế hai cực pin càng nhỏ vì",
       "en": "The larger the current, the lower the voltage across the cell because"
      },
      "chon": [
       {
        "vi": "một phần điện áp mất trên điện trở trong của pin.",
        "en": "some voltage is lost across the cell's internal resistance."
       },
       {
        "vi": "pin hết điện ngay.",
        "en": "the cell runs flat at once."
       },
       {
        "vi": "vôn kế hỏng.",
        "en": "the voltmeter is broken."
       },
       {
        "vi": "dây nối dài ra.",
        "en": "the wires get longer."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "U = E − rI: phần rI là điện áp “mất” bên trong pin.",
       "en": "U = E − rI: the rI part is the voltage ‘lost’ inside the cell."
      }
     }
    }
   ],
   "giang": [
    [
     "The terminal voltage drops as the current rises.",
     "Hiệu điện thế hai cực giảm khi dòng điện tăng."
    ]
   ],
   "meo": "Làm thật ở phòng thực hành; luôn có điện trở bảo vệ để không làm đoản mạch pin."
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
      "vi": "So với pin mới, pin đã dùng lâu có",
      "en": "Compared with a new cell, a well-used cell has"
     }
    },
    {
     "ds": [
      {
       "vi": "A. điện trở trong nhỏ hơn.",
       "en": "A. a smaller internal resistance."
      },
      {
       "vi": "B. điện trở trong lớn hơn.",
       "en": "B. a larger internal resistance."
      },
      {
       "vi": "C. điện trở trong như nhau.",
       "en": "C. the same internal resistance."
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
    "vi": "Đo trên mô phỏng",
    "en": "Measure on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo suất điện động và điện trở trong (mô phỏng của Góc Lý Tin)",
       "en": "Measuring e.m.f. and internal resistance (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-nguon-dien.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; pin 1, R = 10 Ω cho I ≈ 0,105 A, U ≈ 1,47 V",
      "ds": [
       {
        "vi": "Chọn pin 1, đóng khoá K. Đặt R = 0; 5; 10; 20; 50 Ω, bấm Ghi để lưu I, U.",
        "en": "Choose cell 1, close switch K. Set R = 0, 5, 10, 20, 50 Ω; press Record to save I and U."
       },
       {
        "vi": "Lặp lại với pin 2 (pin cũ).",
        "en": "Repeat with cell 2 (the used cell)."
       },
       {
        "vi": "Mở khoá K: vôn kế chỉ bao nhiêu?",
        "en": "Open switch K: what does the voltmeter read?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Record at least five readings.",
     "Ghi ít nhất năm lần đo."
    ]
   ],
   "lenh": [
    [
     "What does the voltmeter read with the switch open?",
     "Khi mở khoá, vôn kế chỉ bao nhiêu?"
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
        "vi": "Pin",
        "en": "Cell"
       },
       {
        "vi": "R (Ω)",
        "en": "R (Ω)"
       },
       {
        "vi": "I (A)",
        "en": "I (A)"
       },
       {
        "vi": "U (V)",
        "en": "U (V)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0,323",
         "en": "0.323"
        },
        {
         "vi": "1,29",
         "en": "1.29"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "0,105",
         "en": "0.105"
        },
        {
         "vi": "1,47",
         "en": "1.47"
        }
       ],
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "0,028",
         "en": "0.028"
        },
        {
         "vi": "1,53",
         "en": "1.53"
        }
       ],
       [
        {
         "vi": "2 (cũ)",
         "en": "2 (used)"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0,220",
         "en": "0.220"
        },
        {
         "vi": "0,88",
         "en": "0.88"
        }
       ],
       [
        {
         "vi": "2 (cũ)",
         "en": "2 (used)"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "0,087",
         "en": "0.087"
        },
        {
         "vi": "1,22",
         "en": "1.22"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The used cell loses more voltage at the same current.",
     "Pin cũ mất nhiều điện áp hơn ở cùng dòng điện."
    ]
   ],
   "meo": "Số đo của học sinh lệch vài phần nghìn do sai số ngẫu nhiên. Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị U – I bằng bảng tính",
    "en": "The U – I graph in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ biểu đồ phân tán U theo I cho từng pin.",
       "en": "Make a scatter plot of U against I for each cell."
      },
      {
       "vi": "Thêm đường xu hướng tuyến tính, hiện phương trình y = ax + b.",
       "en": "Add a linear trendline and show its equation y = ax + b."
      },
      {
       "vi": "E = b (giao điểm trục U); r = −a. Hoặc dùng hàm INTERCEPT và SLOPE.",
       "en": "E = b (U-intercept); r = −a. Or use the INTERCEPT and SLOPE functions."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: pin 1 E ≈ 1,55 V, r ≈ 0,8 Ω; pin 2 E ≈ 1,45 V, r ≈ 2,6 Ω.",
      "en": "Sample result: cell 1 E ≈ 1.55 V, r ≈ 0.8 Ω; cell 2 E ≈ 1.45 V, r ≈ 2.6 Ω."
     }
    }
   ],
   "giang": [
    [
     "The intercept is the e.m.f.; the slope gives the internal resistance.",
     "Giao điểm là suất điện động; hệ số góc cho điện trở trong."
    ]
   ],
   "meo": "Năng lực số: hàm SLOPE, INTERCEPT, đường thẳng gần nhất."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Suất điện động và điện trở trong",
    "en": "E.m.f. and internal resistance"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Suất điện động E đặc trưng cho khả năng thực hiện công của nguồn; bằng hiệu điện thế hai cực khi mạch hở.",
       "en": "The e.m.f. E describes the source's ability to do work; it equals the terminal voltage when no current flows."
      },
      {
       "vi": "Khi có dòng điện I: U = E − rI, r là điện trở trong. Đồ thị U theo I là đường thẳng đi xuống.",
       "en": "With current I: U = E − rI, where r is the internal resistance. The U – I graph is a straight line sloping down."
      },
      {
       "vi": "E là giao điểm của đường thẳng với trục U (I = 0); r là độ lớn hệ số góc. Pin dùng lâu có r tăng.",
       "en": "E is the U-intercept (I = 0); r is the size of the slope. A used cell has a larger r."
      }
     ]
    }
   ],
   "giang": [
    [
     "A used cell has a higher internal resistance.",
     "Pin cũ có điện trở trong lớn hơn."
    ]
   ],
   "lenh": [
    [
     "Read E and r from your graph.",
     "Đọc E và r trên đồ thị của em."
    ]
   ],
   "tu": [
    [
     "internal resistance",
     "/ɪnˈtɜːnl rɪˈzɪstəns/",
     "điện trở trong"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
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
      "vi": "Đề: pin 1 cho U = 1,47 V khi I = 0,105 A. Tìm điện trở trong. Chatbot: “r = U/I = 1,47/0,105 = 14 Ω.”",
      "en": "Problem: cell 1 gives U = 1.47 V at I = 0.105 A. Find its internal resistance. A chatbot: “r = U/I = 1.47/0.105 = 14 Ω.”"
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
        "vi": "U/I là điện trở mạch ngoài (R + R₀); r tìm từ U = E − rI hoặc từ hệ số góc đồ thị: r ≈ 0,8 Ω.",
        "en": "U/I is the outside resistance (R + R₀); r comes from U = E − rI or the slope of the graph: r ≈ 0.8 Ω."
       },
       {
        "vi": "Phải nhân U với I.",
        "en": "It should multiply U by I."
       },
       {
        "vi": "r bằng 0.",
        "en": "r is zero."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "14 Ω ≈ R + R₀ = 10 + 4. Đồ thị cho r ≈ 0,8 Ω.",
       "en": "14 Ω ≈ R + R₀ = 10 + 4. The graph gives r ≈ 0.8 Ω."
      }
     }
    }
   ],
   "giang": [
    [
     "One reading is not enough; use the graph.",
     "Một lần đo chưa đủ; hãy dùng đồ thị."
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
       "vi": "Nguồn có E = 6 V, r = 1 Ω cho dòng 2 A. Hiệu điện thế hai cực nguồn là",
       "en": "A source with E = 6 V and r = 1 Ω gives 2 A. The terminal voltage is"
      },
      "chon": [
       {
        "vi": "4 V.",
        "en": "4 V."
       },
       {
        "vi": "6 V.",
        "en": "6 V."
       },
       {
        "vi": "8 V.",
        "en": "8 V."
       },
       {
        "vi": "2 V.",
        "en": "2 V."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "U = E − rI = 6 − 2 = 4 V.",
       "en": "U = E − rI = 6 − 2 = 4 V."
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
    "vi": "Điện trở trong quanh ta",
    "en": "Internal resistance around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Pin cũ đo mạch hở vẫn gần 1,5 V nhưng r lớn, khi lắp vào đèn thì U tụt mạnh nên đèn tối.",
       "en": "A used cell still reads nearly 1.5 V open-circuit, but its large r makes U drop under load, so the torch is dim."
      },
      {
       "vi": "Ắc quy ô tô có r rất nhỏ nên cấp được dòng hàng trăm ampe để khởi động máy.",
       "en": "A car battery has a tiny r, so it can supply hundreds of amps to start the engine."
      },
      {
       "vi": "Không nối tắt hai cực pin: dòng lớn làm pin nóng, có thể chảy hoặc nổ.",
       "en": "Never short-circuit a cell: the large current heats it and it may leak or burst."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao đèn pha ô tô mờ đi một chút khi khởi động máy?",
      "en": "Discuss: why do car headlights dim slightly when the engine starts?"
     }
    }
   ],
   "giang": [
    [
     "Low internal resistance lets a battery give a large current.",
     "Điện trở trong nhỏ cho phép nguồn cấp dòng lớn."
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
        "electromotive force (e.m.f.)",
        "suất điện động"
       ],
       [
        "internal resistance",
        "điện trở trong"
       ],
       [
        "electrochemical cell",
        "pin điện hoá"
       ],
       [
        "variable resistor",
        "biến trở"
       ],
       [
        "protective resistor",
        "điện trở bảo vệ"
       ],
       [
        "digital multimeter",
        "đồng hồ đo điện đa năng hiện số"
       ],
       [
        "terminal potential difference",
        "hiệu điện thế giữa hai cực của nguồn"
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
       "vi": "Viết công thức U = E − rI, đọc bằng tiếng Anh.",
       "en": "Write U = E − rI and read it in English."
      },
      {
       "vi": "Trên đồ thị U – I, đọc E và r ở đâu?",
       "en": "Where do you read E and r on a U – I graph?"
      },
      {
       "vi": "E = 3 V, r = 0,5 Ω, I = 0,4 A. Tính U.",
       "en": "E = 3 V, r = 0.5 Ω, I = 0.4 A. Find U."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: U = 2,8 V.",
      "en": "Answer to question 3: U = 2.8 V."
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
      "vi": "Bài sau: ôn tập chương Dòng điện. Mạch điện. Về nhà hoàn thành báo cáo thực hành và đề tự luyện Bài 26 trên Góc Lý Tin.",
      "en": "Next lesson: review of current and circuits. At home, finish the practical report and the Lesson 26 practice test on Góc Lý Tin."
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
