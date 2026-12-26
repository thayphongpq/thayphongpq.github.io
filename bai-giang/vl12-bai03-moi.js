/* Bài giảng song ngữ – Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai03.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: T (K) = t (°C) + 273,15; t_F = 1,8t + 32. 0 °C = 273,15 K = 32 °F; 37 °C = 310,15 K = 98,6 °F; 100 °C = 373,15 K = 212 °F; −40 °C = −40 °F = 233,15 K; −196 °C = 77,15 K; 86 °F = 30 °C. Độ không tuyệt đối 0 K = −273,15 °C. Hiệu nhiệt độ: ΔT (K) = Δt (°C). AI sai: 20 °C = 20 + 273 = 293 °F.
   Bài cũ vl12-bai03 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai03-moi",
 "tomTat": "../#/bai/bai-3-nhiet-do-thang-nhiet-do-nhiet-ke",
 "tieuDe": {
  "vi": "Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế (khung Góc Lý Tin)",
  "en": "Lesson 3. Temperature. Temperature scales – thermometers (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 3–4 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Hai cốc nước (ấm và lạnh), một chậu lớn hơn, nhiệt kế; nhiệt kế điện tử đo trán nếu có.",
     "en": "Two cups of water (warm and cold), a larger bowl, a thermometer; a forehead thermometer if available."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit” của tài liệu, ôn chương Vật lí nhiệt; đo nhiệt độ bằng nhiệt kế, báo cáo bằng tiếng Anh). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit”, reviewing the thermal physics chapter; Ss measure temperatures with thermometers and present in English). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "temperature",
     "am": "/ˈtemprətʃə(r)/",
     "nghia": "nhiệt độ",
     "cau": "Temperature determines the direction of net thermal energy transfer between two objects in thermal contact."
    },
    {
     "tu": "thermal equilibrium",
     "am": "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "nghia": "trạng thái cân bằng nhiệt",
     "cau": "Two objects are in thermal equilibrium when they are at the same temperature, so there is no net transfer of thermal energy between them."
    },
    {
     "tu": "temperature scale",
     "am": "/ˈtemprətʃə skeɪl/",
     "nghia": "thang nhiệt độ",
     "cau": "The Celsius scale and the Kelvin scale are two widely used temperature scales in scientific measurements."
    },
    {
     "tu": "absolute zero",
     "am": "/ˈæbsəluːt ˈzɪərəʊ/",
     "nghia": "độ không tuyệt đối",
     "cau": "The lowest possible temperature is zero kelvin on the thermodynamic temperature scale, and this is known as absolute zero."
    },
    {
     "tu": "Celsius scale",
     "am": "/ˈselsiəs skeɪl/",
     "nghia": "thang nhiệt độ Celsius",
     "cau": "The Celsius scale was originally defined by the freezing and boiling points of pure water at standard pressure."
    },
    {
     "tu": "Kelvin scale",
     "am": "/ˈkelvɪn skeɪl/",
     "nghia": "thang nhiệt độ Kelvin",
     "cau": "The Kelvin scale is the standard temperature scale used in thermodynamics; its unit is the kelvin (K)."
    },
    {
     "tu": "triple point",
     "am": "/ˈtrɪpl pɔɪnt/",
     "nghia": "điểm ba",
     "cau": "The triple point of water is a specific condition where all three phases of water exist simultaneously in equilibrium."
    },
    {
     "tu": "thermometer",
     "am": "/θəˈmɒmɪtə(r)/",
     "nghia": "nhiệt kế",
     "cau": "A thermometer is a device designed to measure temperature accurately."
    },
    {
     "tu": "thermal expansion",
     "am": "/ˈθɜːml ɪkˈspænʃn/",
     "nghia": "sự nở vì nhiệt",
     "cau": "Many conventional thermometers use the thermal expansion of a liquid to indicate temperature changes."
    },
    {
     "tu": "thermocouple",
     "am": "/ˈθɜːməʊkʌpl/",
     "nghia": "cặp nhiệt điện",
     "cau": "The e.m.f. of a thermocouple depends on the temperature difference between its two junctions."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chiều truyền năng lượng nhiệt",
       "en": "Describing the direction of heat transfer"
      },
      "mau": [
       "Thermal energy is transferred from block A to block B because A is at a higher temperature.",
       "The transfer stops when the two objects reach the same temperature."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc và chuyển đổi nhiệt độ",
       "en": "Reading and converting temperatures"
      },
      "mau": [
       "Minus five degrees Celsius is two hundred and sixty-eight point one five kelvin.",
       "To convert to kelvin, we add 273.15 to the Celsius temperature."
      ]
     },
     {
      "chucNang": {
       "vi": "Định nghĩa",
       "en": "Defining"
      },
      "mau": [
       "Absolute zero is the lowest possible temperature, zero kelvin.",
       "A thermometer is a device that measures temperature using a property that changes with temperature."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, chọn thiết bị",
       "en": "Comparing and choosing a device"
      },
      "mau": [
       "A thermocouple is better for a furnace because it can measure very high temperatures.",
       "A change of one kelvin is equal to a change of one degree Celsius."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo số đo hoạt động cốc nhôm, đọc nhiệt độ (“minus five degrees Celsius”, “kelvin”), trình bày bộ chuyển đổi nhiệt độ, giải thích lựa chọn nhiệt kế, trình bày sơ đồ hệ thống AI cảnh báo nhiệt độ và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report the readings of the aluminium-cup activity, read temperatures aloud (“minus five degrees Celsius”, “kelvin”), present their temperature converter, explain their choice of thermometer, present the AI temperature-alert system and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Năng lượng nhiệt tự truyền từ vật nhiệt độ cao sang vật nhiệt độ thấp; cân bằng nhiệt; thang Celsius (0 °C, 100 °C), thang Kelvin (0 K, điểm ba 273,16 K); nhiệt độ không tuyệt đối; T = t + 273,15, ΔT = Δt; các loại nhiệt kế.",
     "en": "Thermal energy flows by itself from a higher to a lower temperature; thermal equilibrium; the Celsius scale (0 °C, 100 °C) and the Kelvin scale (0 K, triple point 273.16 K); absolute zero; T = t + 273.15, ΔT = Δt; types of thermometer."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả chiều truyền nhiệt, đọc và đổi nhiệt độ, định nghĩa, chọn nhiệt kế phù hợp.",
     "en": "Use the key words and the sentence frames in b) to describe the direction of heat transfer, read and convert temperatures, define terms and choose a suitable thermometer."
    },
    "cognition": {
     "vi": "Đo và ghi số liệu theo thời gian, vẽ đồ thị trong bảng tính; tính và kiểm tra chuyển đổi; giải thích bằng động năng phân tử; thiết kế hệ thống cảnh báo và cân nhắc đạo đức.",
     "en": "Measure and record data over time and plot a graph in a spreadsheet; calculate and check conversions; explain with molecular kinetic energy; design an alert system and consider ethics."
    },
    "culture": {
     "vi": "Nhiệt kế hồng ngoại ở cổng trường; cảnh báo cháy rừng tràm (U Minh, Phú Quốc); Anders Celsius và Lord Kelvin; thang Fahrenheit trong tài liệu tiếng Anh, ứng dụng thời tiết.",
     "en": "Infrared thermometers at the school gate; fire alerts for melaleuca forests (U Minh, Phu Quoc); Anders Celsius and Lord Kelvin; the Fahrenheit scale in English materials and weather apps."
    }
   },
   "phieu": {
    "tomTat": [
     "Thermal equilibrium: when two objects at different temperatures are in contact, thermal energy is transferred from the object at the higher temperature to the object at the lower temperature. The transfer stops when they reach the same temperature; they are then in thermal equilibrium.",
     "The Kelvin scale starts at absolute zero (0 K = −273.15 °C), the lowest possible temperature. The kelvin (K) is the SI unit of temperature; we write it without a degree sign.",
     "Conversion formula: T = t + 273.15, where T is in kelvin and t is in degrees Celsius. A change of 1 K equals a change of 1 °C: ΔT = Δt."
    ],
    "viDu": {
     "de": "The boiling point of liquid nitrogen is about −195.8 °C. Calculate this temperature on the Kelvin (thermodynamic) scale.",
     "buoc": [
      "Step 1 – Identify the known value: t = −195.8 °C.",
      "Step 2 – Write the formula: T = t + 273.15.",
      "Step 3 – Substitute and conclude: T = −195.8 + 273.15 = 77.35 K ≈ 77.4 K."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "What is absolute zero on the Celsius scale?",
      "chon": [
       "0 °C",
       "−100 °C",
       "−273.15 °C",
       "273.15 °C"
      ],
      "dung": 2,
      "dap": "C. 0 K = 0 − 273.15 = −273.15 °C."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "triple point",
        "điểm ba"
       ],
       [
        "thermocouple",
        "cặp nhiệt điện"
       ],
       [
        "thermal expansion",
        "sự nở vì nhiệt"
       ],
       [
        "temperature scale",
        "thang nhiệt độ"
       ]
      ],
      "dap": "1 – điểm ba; 2 – cặp nhiệt điện; 3 – sự nở vì nhiệt; 4 – thang nhiệt độ."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The SI unit of temperature is the ______ (K), and we write it without a degree sign. Two objects at the same temperature are in thermal ______.",
      "dap": "kelvin; equilibrium."
     },
     {
      "loai": "dungSai",
      "de": "The temperature of a classroom is 25 °C.",
      "y": [
       {
        "en": "On the Kelvin scale, the temperature is 298.15 K.",
        "dung": true
       },
       {
        "en": "If the temperature rises by 5 °C, it rises by 5 K.",
        "dung": true
       },
       {
        "en": "0 K is the same as 0 °C.",
        "dung": false
       },
       {
        "en": "A temperature of −10 K is possible.",
        "dung": false
       }
      ],
      "dap": "a True: 25 + 273.15 = 298.15 K. b True: ΔT = Δt. c False: 0 K = −273.15 °C. d False: 0 K is the lowest possible temperature, so negative kelvin temperatures do not exist."
     },
     {
      "loai": "tinh",
      "de": "The temperature of a gas in a metal cylinder is increased from 20 °C to 120 °C. (a) Find the initial and final temperatures in kelvin. (b) Calculate the change in temperature ΔT in kelvin. (c) Is the size of the change different on the Celsius scale?",
      "dap": "(a) T₁ = 20 + 273.15 = 293.15 K; T₂ = 120 + 273.15 = 393.15 K. (b) ΔT = 393.15 − 293.15 = 100 K. (c) No: Δt = 120 − 20 = 100 °C, the same size, because one kelvin is the same size as one degree Celsius."
     },
     {
      "loai": "giaiThich",
      "de": "Two metal blocks, A at 80 °C and B at 25 °C, are put in contact inside an insulated container. State the direction of the net thermal energy transfer and the condition for this transfer to stop.",
      "dap": "Thermal energy is transferred from block A (higher temperature) to block B (lower temperature). It stops when A and B reach the same temperature, that is, when they are in thermal equilibrium."
     },
     {
      "loai": "giaiThich",
      "de": "Explain the meaning of absolute zero in terms of the kinetic energy of the particles, and state its value on the Celsius scale.",
      "dap": "At absolute zero the particles would have their lowest possible energy: the kinetic energy of their thermal motion would be zero and their potential energy would be at a minimum. No lower temperature is possible. Absolute zero is 0 K = −273.15 °C."
     },
     {
      "loai": "giaiThich",
      "de": "A physical property that changes with temperature can be used to measure temperature. Name two such properties and give one example of a thermometer that uses each.",
      "dap": "For example: (1) the thermal expansion of a liquid – a liquid-in-glass (alcohol or mercury) thermometer; (2) the electrical resistance of a metal – a resistance thermometer; also the e.m.f. of a thermocouple – a thermocouple thermometer, or infrared radiation – an infrared thermometer."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 3, Lesson 12.3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ tóm tắt, ví dụ mẫu (nitrogen lỏng, ghi đủ 77,35 K ≈ 77,4 K) và 4 câu hỏi; thêm câu trắc nghiệm, nối cột, điền khuyết và đúng/sai. Câu độ không tuyệt đối trả lời theo SGK (động năng chuyển động nhiệt bằng 0, thế năng tối thiểu)."
   },
   "docCongThuc": [
    [
     "T = t + 273.15",
     "T equals t plus two hundred and seventy-three point one five",
     "The temperature in kelvin equals the temperature in degrees Celsius plus 273.15."
    ],
    [
     "ΔT = Δt",
     "delta T equals delta t",
     "A change of one kelvin is the same as a change of one degree Celsius."
    ],
    [
     "0 K = −273.15 °C",
     "zero kelvin equals minus two hundred and seventy-three point one five degrees Celsius",
     "Absolute zero, the lowest possible temperature."
    ],
    [
     "273.16 K",
     "two hundred and seventy-three point one six kelvin",
     "The temperature of the triple point of water (say “kelvin”, not “degrees kelvin”)."
    ],
    [
     "−5 °C",
     "minus five degrees Celsius",
     "A temperature below the freezing point of water."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng chiều truyền năng lượng nhiệt và điều kiện cân bằng nhiệt.",
      "en": "States the direction of heat transfer and the condition for thermal equilibrium correctly."
     },
     {
      "vi": "Nêu được mốc của thang Celsius, thang Kelvin; ý nghĩa nhiệt độ không tuyệt đối.",
      "en": "States the fixed points of the Celsius and Kelvin scales and the meaning of absolute zero."
     },
     {
      "vi": "Đổi đúng T = t + 273,15; biết ΔT = Δt; chọn được nhiệt kế phù hợp với khoảng nhiệt độ cần đo.",
      "en": "Converts correctly with T = t + 273.15; knows that ΔT = Δt; chooses a suitable thermometer for the temperature range."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: thermal equilibrium, absolute zero, Kelvin scale, thermometer.",
      "en": "Uses the key words correctly: thermal equilibrium, absolute zero, Kelvin scale, thermometer."
     },
     {
      "vi": "Đọc đúng nhiệt độ: “minus five degrees Celsius”, “two hundred and seventy-three kelvin” (không nói “degrees kelvin”).",
      "en": "Reads temperatures correctly: “minus five degrees Celsius”, “two hundred and seventy-three kelvin” (not “degrees kelvin”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Đổi 37 °C sang kelvin và đọc to kết quả bằng tiếng Anh.",
      "en": "Convert 37 °C to kelvin and read the answer aloud in English."
     },
     {
      "vi": "Hai vật 80 °C và 25 °C tiếp xúc nhau: năng lượng nhiệt truyền theo chiều nào, khi nào dừng?",
      "en": "Two objects at 80 °C and 25 °C are in contact: which way does thermal energy flow, and when does it stop?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: absolute zero, triple point, thermocouple; đặt một câu tiếng Anh với một từ.",
      "en": "Write the Vietnamese meaning of 3 words: absolute zero, triple point, thermocouple; write one English sentence with one of them."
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
     "vi": "Gợi tò mò về cân bằng nhiệt; dự đoán.",
     "en": "Spark curiosity about thermal equilibrium; predict."
    },
    "noiDung": {
     "vi": "Video camera hồng ngoại; câu dự đoán.",
     "en": "Infrared video; prediction question."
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
     "vi": "Đọc °C, K, °F ở các mốc.",
     "en": "Read °C, K and °F at the marked points."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-thang-nhiet-do; bảng số liệu.",
     "en": "Simulation vl12-thang-nhiet-do; data table."
    },
    "sanPham": {
     "vi": "Bảng ba thang.",
     "en": "A table of the three scales."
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
     "vi": "Tìm quan hệ T theo t, t_F theo t bằng đường xu hướng.",
     "en": "Find T against t and t_F against t with trendlines."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng tuyến tính.",
     "en": "Spreadsheet, linear trendlines."
    },
    "sanPham": {
     "vi": "Phương trình và kết luận.",
     "en": "Equations and conclusion."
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
     "vi": "Kiến thức: nhiệt độ, thang nhiệt độ và nhiệt kế",
     "en": "Explain: temperature, temperature scales and thermometers"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cân bằng nhiệt, thang Kelvin, độ không tuyệt đối song ngữ; giải ví dụ.",
     "en": "State thermal equilibrium, the Kelvin scale and absolute zero in both languages; solve an example."
    },
    "noiDung": {
     "vi": "T = t + 273,15; 0 K = −273,15 °C; ΔT = Δt.",
     "en": "T = t + 273.15; 0 K = −273.15 °C; ΔT = Δt."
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
     "vi": "Phản biện lời giải AI lẫn thang Kelvin với Fahrenheit.",
     "en": "Question an AI solution that confuses Kelvin with Fahrenheit."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số đọc.",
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
     "vi": "Luyện tập, vận dụng vào nhiệt kế, thời tiết; củng cố từ vựng.",
     "en": "Practise and apply to thermometers and weather; review vocabulary."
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
    "vi": "Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế",
    "en": "Lesson 3. Temperature. Temperature scales – thermometers"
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
      "vi": "Trộn nước nóng và lạnh nhìn qua camera hồng ngoại → đọc nhiệt độ trên ba thang trên mô phỏng → tự rút ra T = t + 273,15 → kiểm chứng, phản biện cùng AI",
      "en": "Mix hot and cold water in infrared → read temperatures on three scales on the simulation → find T = t + 273.15 yourself → check and question it with AI"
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
     "Good morning, class. A weather app says 86 degrees in Miami. Is it boiling there?",
     "Chào cả lớp. Ứng dụng thời tiết báo Miami 86 độ. Ở đó nóng đến sôi sao?"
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
     "temperature",
     "/ˈtemprətʃə(r)/",
     "nhiệt độ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-thang-nhiet-do (thanh trượt t từ −273,15 đến 400 °C và các mốc chọn sẵn; hiện cùng lúc °C, K, °F trên ba nhiệt kế). Bài cũ (vl12-bai03) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** nhiệt độ, cân bằng nhiệt, thang Celsius, Kelvin, độ không tuyệt đối.",
       "en": "**Recognise** temperature, thermal equilibrium, the Celsius and Kelvin scales and absolute zero."
      },
      {
       "vi": "**Đọc nhiệt độ trên ba thang ở mô phỏng**, dùng bảng tính tìm quan hệ giữa các thang.",
       "en": "**Read temperatures on three scales on the simulation** and use a spreadsheet to find how the scales relate."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức T = t + 273,15 và ý nghĩa của độ không tuyệt đối.",
       "en": "**State T = t + 273.15 and the meaning of absolute zero in Vietnamese and in English**."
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
         "vi": "Xem trộn nước qua camera hồng ngoại; dự đoán",
         "en": "Watch water mixing in infrared; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc ba thang trên mô phỏng",
         "en": "Read three scales on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đổi thang nhiệt độ",
         "en": "Spreadsheet: converting scales"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Thang nhiệt độ song ngữ",
         "en": "Temperature scales in two languages"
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
         "vi": "Đề có lời giải trên trang, nhiệt kế, thời tiết",
         "en": "Practice test with solutions on the site, thermometers, weather"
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
         "vi": "Dùng kĩ thuật tìm kiếm để tra cứu thông tin về nhiệt độ không tuyệt đối và các điểm chuẩn của các thang nhiệt độ.",
         "en": "Use search skills to find information about absolute zero and the fixed points of temperature scales."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, ứng dụng tính toán) để chuyển đổi nhiệt độ giữa thang Celsius và Kelvin.",
         "en": "Use a digital tool (a spreadsheet or a calculator app) to convert temperatures between Celsius and Kelvin."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức dữ liệu về sự truyền nhiệt giữa hai vật vào bảng tính có cấu trúc để phân tích quy luật cân bằng nhiệt.",
         "en": "Organise data about heat transfer between two objects in a structured spreadsheet to study thermal equilibrium."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Đề xuất thiết kế đơn giản của hệ thống AI cảnh báo rủi ro nhiệt độ (cháy rừng, quá nhiệt máy móc) từ dữ liệu cảm biến và thuật toán ra quyết định.",
         "en": "Suggest a simple design for an AI system that warns about temperature risks (forest fires, overheating machines) from sensor data and a decision algorithm."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá nguyên tắc đạo đức AI (quyền riêng tư dữ liệu) khi dùng camera cảm biến nhiệt tích hợp AI ở nơi công cộng, trong y tế.",
         "en": "Judge AI ethics (data privacy) when AI thermal cameras are used in public places or in hospitals."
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
         "vi": "temperature",
         "en": "temperature"
        },
        {
         "vi": "/ˈtemprətʃə(r)/",
         "en": "/ˈtemprətʃə(r)/"
        },
        {
         "vi": "nhiệt độ",
         "en": "nhiệt độ"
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
         "vi": "temperature scale",
         "en": "temperature scale"
        },
        {
         "vi": "/ˈtemprətʃə skeɪl/",
         "en": "/ˈtemprətʃə skeɪl/"
        },
        {
         "vi": "thang nhiệt độ",
         "en": "thang nhiệt độ"
        }
       ],
       [
        {
         "vi": "absolute zero",
         "en": "absolute zero"
        },
        {
         "vi": "/ˈæbsəluːt ˈzɪərəʊ/",
         "en": "/ˈæbsəluːt ˈzɪərəʊ/"
        },
        {
         "vi": "độ không tuyệt đối",
         "en": "độ không tuyệt đối"
        }
       ],
       [
        {
         "vi": "Celsius scale",
         "en": "Celsius scale"
        },
        {
         "vi": "/ˈselsiəs skeɪl/",
         "en": "/ˈselsiəs skeɪl/"
        },
        {
         "vi": "thang nhiệt độ Celsius",
         "en": "thang nhiệt độ Celsius"
        }
       ],
       [
        {
         "vi": "Kelvin scale",
         "en": "Kelvin scale"
        },
        {
         "vi": "/ˈkelvɪn skeɪl/",
         "en": "/ˈkelvɪn skeɪl/"
        },
        {
         "vi": "thang nhiệt độ Kelvin",
         "en": "thang nhiệt độ Kelvin"
        }
       ],
       [
        {
         "vi": "triple point",
         "en": "triple point"
        },
        {
         "vi": "/ˈtrɪpl pɔɪnt/",
         "en": "/ˈtrɪpl pɔɪnt/"
        },
        {
         "vi": "điểm ba",
         "en": "điểm ba"
        }
       ],
       [
        {
         "vi": "thermometer",
         "en": "thermometer"
        },
        {
         "vi": "/θəˈmɒmɪtə(r)/",
         "en": "/θəˈmɒmɪtə(r)/"
        },
        {
         "vi": "nhiệt kế",
         "en": "nhiệt kế"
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
     "temperature",
     "/ˈtemprətʃə(r)/",
     "nhiệt độ"
    ],
    [
     "thermal equilibrium",
     "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng nhiệt"
    ],
    [
     "temperature scale",
     "/ˈtemprətʃə skeɪl/",
     "thang nhiệt độ"
    ],
    [
     "absolute zero",
     "/ˈæbsəluːt ˈzɪərəʊ/",
     "độ không tuyệt đối"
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
    "vi": "Thí nghiệm thật: trộn nước qua camera hồng ngoại",
    "en": "Real experiment: mixing water in infrared"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Trộn nước nóng và nước lạnh nhìn qua camera hồng ngoại",
       "en": "Mixing hot and cold water in infrared vision"
      },
      "yt": "xcyU8oXBn6k",
      "nguon": "YouTube – kênh SMUPhysics (Saint Mary's University), miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Camera hồng ngoại cho thấy nước nóng màu sáng, nước lạnh màu tối.",
        "en": "The infrared camera shows hot water bright and cold water dark."
       },
       {
        "vi": "Sau khi trộn, màu của hỗn hợp thay đổi thế nào?",
        "en": "After mixing, how does the colour of the mixture change?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Sau một lúc, hỗn hợp có màu đều vì",
       "en": "After a while the mixture is one colour because"
      },
      "chon": [
       {
        "vi": "hai phần nước đạt cân bằng nhiệt, cùng nhiệt độ.",
        "en": "the two parts reach thermal equilibrium at one temperature."
       },
       {
        "vi": "nước lạnh biến mất.",
        "en": "the cold water disappears."
       },
       {
        "vi": "camera bị hỏng.",
        "en": "the camera broke."
       },
       {
        "vi": "nước nóng nặng hơn.",
        "en": "hot water is heavier."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Năng lượng truyền từ vật nóng sang vật lạnh cho tới khi nhiệt độ bằng nhau.",
       "en": "Energy flows from hot to cold until the temperatures are equal."
      }
     }
    }
   ],
   "giang": [
    [
     "Energy flows from hot to cold.",
     "Năng lượng truyền từ nóng sang lạnh."
    ]
   ],
   "meo": "Làm thật: đặt cốc nước ấm vào chậu nước lạnh, đo nhiệt độ cả hai mỗi phút."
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
      "vi": "Nhiệt độ nước sôi theo thang Kelvin là khoảng",
      "en": "The boiling point of water on the Kelvin scale is about"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 100 K.",
       "en": "A. 100 K."
      },
      {
       "vi": "B. 212 K.",
       "en": "B. 212 K."
      },
      {
       "vi": "C. 373 K.",
       "en": "C. 373 K."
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
    "vi": "Đọc trên mô phỏng",
    "en": "Read on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thang nhiệt độ – nhiệt kế (mô phỏng của Góc Lý Tin)",
       "en": "Temperature scales – thermometers (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-thang-nhiet-do.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; 100 °C hiện 373,15 K và 212 °F",
      "ds": [
       {
        "vi": "Chọn lần lượt các mốc: độ không tuyệt đối, nitơ lỏng sôi, nước đá tan, thân nhiệt, nước sôi. Ghi °C, K, °F.",
        "en": "Choose each mark: absolute zero, liquid nitrogen boiling, ice melting, body temperature, water boiling. Record °C, K and °F."
       },
       {
        "vi": "Kéo thanh trượt tìm nhiệt độ mà °C và °F bằng nhau.",
        "en": "Drag the slider to find where °C and °F are equal."
       },
       {
        "vi": "Từ 20 °C lên 30 °C, nhiệt độ Kelvin tăng bao nhiêu?",
        "en": "From 20 °C to 30 °C, how much does the Kelvin temperature rise?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read all three thermometers at once.",
     "Đọc cả ba nhiệt kế cùng lúc."
    ]
   ],
   "lenh": [
    [
     "Find where Celsius equals Fahrenheit.",
     "Tìm chỗ thang Celsius bằng Fahrenheit."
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
        "vi": "Mốc",
        "en": "Point"
       },
       {
        "vi": "t (°C)",
        "en": "t (°C)"
       },
       {
        "vi": "T (K)",
        "en": "T (K)"
       },
       {
        "vi": "t_F (°F)",
        "en": "t_F (°F)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Độ không tuyệt đối",
         "en": "Absolute zero"
        },
        {
         "vi": "−273,15",
         "en": "−273.15"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "−459,67",
         "en": "−459.67"
        }
       ],
       [
        {
         "vi": "Nước đá tan",
         "en": "Ice melts"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "273,15",
         "en": "273.15"
        },
        {
         "vi": "32",
         "en": "32"
        }
       ],
       [
        {
         "vi": "Thân nhiệt",
         "en": "Body temperature"
        },
        {
         "vi": "37",
         "en": "37"
        },
        {
         "vi": "310,15",
         "en": "310.15"
        },
        {
         "vi": "98,6",
         "en": "98.6"
        }
       ],
       [
        {
         "vi": "Nước sôi",
         "en": "Water boils"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "373,15",
         "en": "373.15"
        },
        {
         "vi": "212",
         "en": "212"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Kelvin is Celsius plus two hundred and seventy-three point one five.",
     "Kelvin bằng Celsius cộng 273,15."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng. −40 °C = −40 °F; 20 → 30 °C thì T tăng 10 K."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Quan hệ giữa các thang bằng bảng tính",
    "en": "How the scales relate, in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập bốn mốc. Vẽ T theo t, thêm đường xu hướng tuyến tính và hiện phương trình.",
       "en": "Enter the four points. Plot T against t, add a linear trendline and show its equation."
      },
      {
       "vi": "Làm tương tự với t_F theo t.",
       "en": "Do the same for t_F against t."
      },
      {
       "vi": "Hệ số góc mỗi đường cho biết gì?",
       "en": "What does each slope tell you?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: T = 1,000·t + 273,15 (một độ C bằng một kelvin); t_F = 1,8·t + 32.",
      "en": "Sample result: T = 1.000·t + 273.15 (one degree Celsius equals one kelvin); t_F = 1.8·t + 32."
     }
    }
   ],
   "giang": [
    [
     "A change of one degree Celsius is a change of one kelvin.",
     "Thay đổi 1 °C bằng thay đổi 1 K."
    ]
   ],
   "meo": "Năng lực số: hiện phương trình đường xu hướng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nhiệt độ và thang nhiệt độ",
    "en": "Temperature and temperature scales"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nhiệt độ cho biết mức độ nóng lạnh. Hai vật tiếp xúc trao đổi nhiệt cho tới khi cùng nhiệt độ: trạng thái cân bằng nhiệt. Nhiệt truyền từ vật nóng hơn sang vật lạnh hơn.",
       "en": "Temperature tells how hot or cold something is. Two objects in contact exchange energy until they reach the same temperature: thermal equilibrium. Heat flows from hotter to colder."
      },
      {
       "vi": "Thang Celsius: 0 °C nước đá tan, 100 °C nước sôi (1 atm). Thang Kelvin (nhiệt độ tuyệt đối): T = t + 273,15; đơn vị K là đơn vị SI.",
       "en": "Celsius: 0 °C ice melts, 100 °C water boils (1 atm). Kelvin (absolute temperature): T = t + 273.15; the kelvin is the SI unit."
      },
      {
       "vi": "0 K = −273,15 °C là độ không tuyệt đối, nhiệt độ thấp nhất có thể. Hiệu nhiệt độ: ΔT (K) = Δt (°C).",
       "en": "0 K = −273.15 °C is absolute zero, the lowest possible temperature. Temperature differences: ΔT (K) = Δt (°C)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Nothing can be colder than absolute zero.",
     "Không gì lạnh hơn độ không tuyệt đối."
    ]
   ],
   "lenh": [
    [
     "Convert your body temperature to kelvin.",
     "Đổi thân nhiệt của em ra kelvin."
    ]
   ],
   "tu": [
    [
     "absolute zero",
     "/ˈæbsəluːt ˈzɪərəʊ/",
     "độ không tuyệt đối"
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
      "vi": "Một ngày ở Miami có nhiệt độ 86 °F. Đổi ra °C và K.",
      "en": "A day in Miami reaches 86 °F. Convert to °C and K."
     }
    },
    {
     "ds": [
      {
       "vi": "t = (86 − 32)/1,8 = 30 °C.",
       "en": "t = (86 − 32)/1.8 = 30 °C."
      },
      {
       "vi": "T = 30 + 273,15 = 303,15 K.",
       "en": "T = 30 + 273.15 = 303.15 K."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Subtract thirty-two first, then divide by one point eight.",
     "Trừ 32 trước, rồi chia 1,8."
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
      "vi": "Đề: đổi 20 °C sang thang Fahrenheit. Chatbot: “20 + 273 = 293 °F.”",
      "en": "Problem: convert 20 °C to Fahrenheit. A chatbot: “20 + 273 = 293 °F.”"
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
        "vi": "Đó là công thức đổi sang kelvin; đổi sang °F phải dùng 1,8·20 + 32 = 68 °F.",
        "en": "That is the Kelvin conversion; for °F use 1.8 × 20 + 32 = 68 °F."
       },
       {
        "vi": "Phải trừ 273.",
        "en": "It should subtract 273."
       },
       {
        "vi": "Phải nhân 273.",
        "en": "It should multiply by 273."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: 20 °C hiện 293,15 K và 68 °F.",
       "en": "Simulation: 20 °C shows 293.15 K and 68 °F."
      }
     }
    }
   ],
   "giang": [
    [
     "Check which scale the formula belongs to.",
     "Kiểm tra công thức thuộc thang nào."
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
       "vi": "Nitơ lỏng sôi ở 77 K. Theo thang Celsius đó là khoảng",
       "en": "Liquid nitrogen boils at 77 K. On the Celsius scale that is about"
      },
      "chon": [
       {
        "vi": "−196 °C.",
        "en": "−196 °C."
       },
       {
        "vi": "350 °C.",
        "en": "350 °C."
       },
       {
        "vi": "77 °C.",
        "en": "77 °C."
       },
       {
        "vi": "−77 °C.",
        "en": "−77 °C."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "t = T − 273,15 ≈ −196 °C.",
       "en": "t = T − 273.15 ≈ −196 °C."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 3 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 3 practice test with solutions on Góc Lý Tin."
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
    "vi": "Nhiệt độ quanh ta",
    "en": "Temperature around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhiệt kế điện tử đo trán dùng bức xạ hồng ngoại, giống camera trong video.",
       "en": "Forehead thermometers use infrared radiation, like the camera in the video."
      },
      {
       "vi": "Ứng dụng thời tiết của Mỹ dùng °F; khi đi du lịch cần đổi ra °C.",
       "en": "American weather apps use °F; travellers need to convert to °C."
      },
      {
       "vi": "Các nhà khoa học dùng kelvin khi tính toán với chất khí.",
       "en": "Scientists use kelvin when working with gases."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao phải chờ một lúc nhiệt kế mới chỉ đúng thân nhiệt?",
      "en": "Discuss: why must you wait a while before a thermometer shows your body temperature?"
     }
    }
   ],
   "giang": [
    [
     "The thermometer must reach thermal equilibrium with your body.",
     "Nhiệt kế phải đạt cân bằng nhiệt với cơ thể."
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
        "temperature",
        "nhiệt độ"
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt"
       ],
       [
        "temperature scale",
        "thang nhiệt độ"
       ],
       [
        "absolute zero",
        "độ không tuyệt đối"
       ],
       [
        "Celsius scale",
        "thang nhiệt độ Celsius"
       ],
       [
        "Kelvin scale",
        "thang nhiệt độ Kelvin"
       ],
       [
        "triple point",
        "điểm ba"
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
       "vi": "Viết công thức đổi °C sang K, đọc bằng tiếng Anh.",
       "en": "Write the formula from °C to K and read it in English."
      },
      {
       "vi": "Độ không tuyệt đối là bao nhiêu °C?",
       "en": "What is absolute zero in °C?"
      },
      {
       "vi": "Đổi 27 °C sang K.",
       "en": "Convert 27 °C to K."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: T = 300,15 K (≈ 300 K).",
      "en": "Answer to question 3: T = 300.15 K (≈ 300 K)."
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
      "vi": "Bài sau: nhiệt dung riêng. Về nhà làm đề tự luyện Bài 3 trên Góc Lý Tin.",
      "en": "Next lesson: specific heat capacity. At home, do the Lesson 3 practice test on Góc Lý Tin."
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
