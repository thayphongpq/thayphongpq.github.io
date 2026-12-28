/* Bài giảng song ngữ – Bài 4. Nhiệt dung riêng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai04.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Q = mcΔt; độ dốc = P/(mc). m = 0,2 kg, P = 500 W: nước đá −20 → 0 °C: Q = 8400 J, 16,8 s, độ dốc ≈ 1,19 °C/s; nước 0 → 100 °C: Q = 84 000 J, 168 s, độ dốc ≈ 0,595 °C/s → c = 500/(0,2·0,595) ≈ 4200 J/(kg·K). c_nước = 2·c_đá nên đoạn nước dốc bằng nửa đoạn đá. AI sai: Q = mc/Δt.
   Bài cũ vl12-bai04 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai04-moi",
 "tomTat": "../#/bai/bai-4-nhiet-dung-rieng",
 "tieuDe": {
  "vi": "Bài 4. Nhiệt dung riêng (khung Góc Lý Tin)",
  "en": "Lesson 4. Specific heat capacity (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 4, 5 theo kế hoạch giáo dục (Phụ lục III)",
  "thietBi": {
   "gv": [
    {
     "vi": "Ấm siêu tốc có ghi công suất, nhiệt kế, cân bếp, đồng hồ bấm giây (làm thật nếu có điều kiện, chú ý an toàn điện và nước nóng).",
     "en": "A kettle with its power rating, a thermometer, a kitchen scale and a stopwatch (for a real version if possible; take care with electricity and hot water)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ, câu lệnh thực hành bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “Keeping Cool in Vietnam – A Thermal Energy Audit” (Project 5 của tài liệu, chương Vật lí nhiệt). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk and practical instructions in English. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Keeping Cool in Vietnam – A Thermal Energy Audit” (Project 5 of the guide, thermal physics chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.4, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "specific heat capacity",
     "am": "/spəˈsɪfɪk hiːt kəˈpæsəti/",
     "nghia": "nhiệt dung riêng",
     "cau": "The specific heat capacity of water is about 4 200 J/(kg·K)."
    },
    {
     "tu": "mass",
     "am": "/mæs/",
     "nghia": "khối lượng",
     "cau": "The mass of the water in the calorimeter is measured with an electronic balance."
    },
    {
     "tu": "initial temperature",
     "am": "/ɪˈnɪʃl ˈtemprətʃə(r)/",
     "nghia": "nhiệt độ ban đầu",
     "cau": "We record the initial temperature of the water before we switch on the heater."
    },
    {
     "tu": "power",
     "am": "/ˈpaʊə(r)/",
     "nghia": "công suất",
     "cau": "The electrical heater has a constant power of 15 W."
    },
    {
     "tu": "calorimeter",
     "am": "/ˌkæləˈrɪmɪtə(r)/",
     "nghia": "bình nhiệt lượng kế",
     "cau": "A polystyrene lid is used on the calorimeter to reduce heat loss to the surroundings."
    },
    {
     "tu": "proportional",
     "am": "/prəˈpɔːʃənl/",
     "nghia": "tỉ lệ thuận",
     "cau": "The temperature rise of the object is directly proportional to the thermal energy supplied."
    },
    {
     "tu": "constant",
     "am": "/ˈkɒnstənt/",
     "nghia": "hằng số",
     "cau": "For a given substance, the ratio of the heat supplied to the product of mass and temperature change is a constant."
    },
    {
     "tu": "graph",
     "am": "/ɡræf/",
     "nghia": "đồ thị",
     "cau": "The student plotted a graph of temperature against time to analyse the heating process."
    },
    {
     "tu": "gradient",
     "am": "/ˈɡreɪdiənt/",
     "nghia": "độ dốc / hệ số góc",
     "cau": "The specific heat capacity can be found from the gradient of the temperature–time graph."
    },
    {
     "tu": "uncertainty",
     "am": "/ʌnˈsɜːtnti/",
     "nghia": "sai số",
     "cau": "Random fluctuations during the experiment add to the overall uncertainty of the measurement."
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
       "Specific heat capacity is the heat needed to raise the temperature of 1 kg of a substance by 1 K.",
       "The heat needed equals the mass times the specific heat capacity times the temperature rise."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The heat needed is … joules.",
       "Our measured specific heat capacity of water is … joules per kilogram per kelvin."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, giải thích hiện tượng",
       "en": "Comparing and explaining"
      },
      "mau": [
       "Water heats up more slowly than oil because its specific heat capacity is larger.",
       "In the daytime the land warms up faster than the sea, so the breeze blows from the sea to the land."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả đồ thị và sai số thực hành",
       "en": "Describing a graph and practical uncertainty"
      },
      "mau": [
       "The temperature increases steadily with time, so the graph is a straight line.",
       "Heat loss to the surroundings makes our value larger than 4 200 J/(kg·K)."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết bằng tiếng Anh khi giải thích Hoạt động 1, 2, đọc kết quả đo c và sai số của nhóm, nhận xét kết quả khớp đường thẳng trong bảng tính và trả lời phiếu ra lớp.",
     "en": "Ss speak and write in English when they explain Activities 1 and 2, read out their group's value of c and its uncertainty, comment on the trendline result in the spreadsheet and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Nhiệt lượng Q = mcΔT; định nghĩa nhiệt dung riêng, đơn vị J/(kg·K); thực hành đo c của nước: Q = P·τ, c tính từ hệ số góc của đồ thị nhiệt độ – thời gian; nguyên nhân sai số.",
     "en": "Heat Q = mcΔT; the definition of specific heat capacity, unit J/(kg·K); measuring c of water: Q = P·τ and c from the gradient of the temperature–time graph; sources of uncertainty."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nêu kết quả có đơn vị, giải thích hiện tượng và báo cáo kết quả thực hành; câu lệnh an toàn thí nghiệm bằng tiếng Anh.",
     "en": "Use the key words and the sentence frames in b) to define, give results with units, explain everyday situations and report practical results; follow safety instructions in English."
    },
    "cognition": {
     "vi": "Từ ví dụ đời sống rút ra ba yếu tố; tính nhiệt lượng, thời gian đun có hiệu suất; xử lí số liệu bằng đồ thị và khớp đường thẳng; đánh giá vì sao kết quả đo lớn hơn hay nhỏ hơn giá trị chuẩn.",
     "en": "Infer the three factors from everyday examples; calculate heat and heating time with efficiency; process data with a graph and a fitted line; evaluate why a measured value is above or below the accepted value."
    },
    "culture": {
     "vi": "Gió biển – gió đất ở Phú Quốc; làm mát động cơ, máy biến thế; máy nước nóng năng lượng mặt trời và tiết kiệm điện khi đun nước trong gia đình Việt Nam.",
     "en": "Sea and land breezes on Phu Quoc island; cooling engines and transformers; solar water heaters and saving electricity when boiling water in Vietnamese homes."
    }
   },
   "phieu": {
    "tomTat": [
     "Specific heat capacity (c) of a substance is the amount of thermal energy needed to raise the temperature of 1 kg of the substance by 1 K (or 1 °C).",
     "Its SI unit is J/(kg·K), which is numerically equal to J/(kg·°C).",
     "The thermal energy transferred is Q = mcΔT, where m is the mass and ΔT is the change in temperature.",
     "In the practical, an electric heater of power P supplies Q = P·τ in a time τ; c can be found from the gradient of the temperature–time graph."
    ],
    "viDu": {
     "de": "An electric kettle contains 0.50 kg of water at an initial temperature of 20 °C. The heating element has a power of 2.0 kW. Only 80% of the electrical energy is transferred as thermal energy to the water. Calculate the time taken to heat the water to 100 °C. (Specific heat capacity of water = 4 200 J/(kg·K).)",
     "buoc": [
      "Step 1 – Identify the known values: m = 0.50 kg, ΔT = 100 °C − 20 °C = 80 K, c = 4 200 J/(kg·K), P = 2.0 kW = 2 000 W, efficiency 80% = 0.80.",
      "Step 2 – Write the formulas: Q = mcΔT is the heat the water needs; the useful heat from the kettle is Q = 0.80 × P × τ, so τ = mcΔT/(0.80 × P).",
      "Step 3 – Substitute and conclude: Q = 0.50 × 4 200 × 80 = 168 000 J; τ = 168 000/(0.80 × 2 000) = 168 000/1 600 = 105 s. The water reaches 100 °C after 105 seconds."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The specific heat capacity of a substance is the thermal energy needed to raise the temperature of … of the substance by 1 K.",
      "chon": [
       "1 g",
       "1 kg",
       "1 m³",
       "the whole object"
      ],
      "dung": 1,
      "dap": "B. By definition, c refers to 1 kg of the substance and a temperature rise of 1 K (1 °C)."
     },
     {
      "loai": "dungSai",
      "de": "Use Table 4.1: c(water) = 4 200 J/(kg·K), c(copper) = 380 J/(kg·K).",
      "y": [
       {
        "en": "Raising the temperature of 2 kg of water by 1 K needs 8 400 J.",
        "dung": true
       },
       {
        "en": "Equal masses of water and copper receive the same heat. The temperature rise of the copper is larger.",
        "dung": true
       },
       {
        "en": "The unit J/(kg·K) is numerically equal to J/(kg·°C).",
        "dung": true
       },
       {
        "en": "If we double the mass of the water, its specific heat capacity doubles.",
        "dung": false
       }
      ],
      "dap": "a True: Q = 2 × 4 200 × 1 = 8 400 J. b True: ΔT = Q/(mc), and c(copper) is smaller, so ΔT is larger (about 11 times). c True: a change of 1 K equals a change of 1 °C. d False: c depends only on the substance; doubling the mass doubles the heat needed, not c."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "calorimeter",
        "bình nhiệt lượng kế"
       ],
       [
        "gradient",
        "độ dốc / hệ số góc"
       ],
       [
        "uncertainty",
        "sai số"
       ],
       [
        "initial temperature",
        "nhiệt độ ban đầu"
       ]
      ],
      "dap": "1 – bình nhiệt lượng kế; 2 – độ dốc / hệ số góc; 3 – sai số; 4 – nhiệt độ ban đầu."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: For a given mass of a substance, the temperature rise is directly ______ to the thermal energy supplied. The SI unit of specific heat capacity is joules per kilogram per ______.",
      "dap": "proportional; kelvin."
     },
     {
      "loai": "tinh",
      "de": "A solid block of iron needs 11 000 J of thermal energy to raise its temperature from 25 °C to 75 °C. The mass of the block is 0.50 kg. Calculate the specific heat capacity of iron in J/(kg·K).",
      "dap": "ΔT = 75 − 25 = 50 K; c = Q/(mΔT) = 11 000/(0.50 × 50) = 440 J/(kg·K) – the same as Table 4.1."
     },
     {
      "loai": "tinh",
      "de": "In a practical to measure the specific heat capacity of water, a student plots temperature on the y-axis against time on the x-axis. The gradient of the straight part of the graph is 0.050 °C/s. The mass of the water is 0.15 kg and the heater has a constant power of 35 W. (a) Derive an expression for c in terms of the power P, the mass m and the gradient k. (b) Calculate c. (c) Compare your answer with 4 200 J/(kg·K).",
      "dap": "(a) In a time τ: P·τ = mcΔT, so ΔT/τ = P/(mc). The gradient is k = ΔT/τ, so c = P/(mk). (b) c = 35/(0.15 × 0.050) ≈ 4 700 J/(kg·K) (4 667). (c) About 11% larger than 4 200 J/(kg·K): some of the heat warms the calorimeter, the heater and the air, so the temperature rises more slowly and the calculated c is too large."
     },
     {
      "loai": "giaiThich",
      "de": "Group A measures c(water) = 4 440 J/(kg·K) and group B measures c(water) = 3 970 J/(kg·K) with the same apparatus. Which result is more believable? Explain using heat loss, and suggest two ways to reduce the uncertainty.",
      "dap": "Group A. Heat loss means not all of P·τ warms the water, so ΔT is smaller and c = Pτ/(mΔT) comes out larger than 4 200. A value below 4 200 suggests a measurement mistake (for example the power read too low, the mass too large or the thermometer too slow). To reduce the uncertainty: use a lid and an insulating jacket, stir well, take readings for a short time only and use the gradient of a best-fit line instead of two points."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 4, Lesson 12.4, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); đã kiểm tra lại đáp số (ví dụ ấm điện 105 s; sắt 440 J/(kg·K); câu đồ thị c ≈ 4 700 J/(kg·K), lớn hơn 4 200 khoảng 11% – hợp lí do hao phí nhiệt, thêm ý (c) yêu cầu so sánh); thêm câu chọn, đúng/sai, nối cột, điền khuyết và câu giải thích về sai số (số liệu 4 440 và 3 970 J/(kg·K) lấy từ bài giảng)."
   },
   "docCongThuc": [
    [
     "Q = mcΔT",
     "Q equals m c delta T",
     "Heat equals mass times specific heat capacity times temperature change."
    ],
    [
     "c = Q/(mΔT)",
     "c equals Q over m delta T",
     "Specific heat capacity equals the heat supplied divided by the mass times the temperature change."
    ],
    [
     "Q = P·τ",
     "Q equals P tau",
     "The heat supplied by the heater equals its power times the heating time."
    ],
    [
     "c = P/(m·k)",
     "c equals P over m k",
     "Specific heat capacity equals the power divided by the mass times the gradient k of the temperature–time graph."
    ],
    [
     "J/(kg·K)",
     "joules per kilogram per kelvin / joules per kilogram kelvin",
     "The SI unit of specific heat capacity."
    ],
    [
     "4 200 J/(kg·K)",
     "four thousand two hundred joules per kilogram per kelvin",
     "The specific heat capacity of water."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định nghĩa nhiệt dung riêng; viết đúng Q = mcΔT với đơn vị J/(kg·K).",
      "en": "States the definition of specific heat capacity correctly and writes Q = mcΔT with the unit J/(kg·K)."
     },
     {
      "vi": "Tính đúng nhiệt lượng, thời gian đun có hiệu suất; đổi lít → kg, g → kg, kW → W đúng.",
      "en": "Calculates heat and heating time with efficiency correctly; converts litres to kg, g to kg and kW to W correctly."
     },
     {
      "vi": "Tính được c từ đồ thị (hệ số góc), nêu đúng nguyên nhân sai số và cách giảm.",
      "en": "Finds c from the gradient of the graph and gives correct sources of uncertainty and ways to reduce them."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: specific heat capacity, calorimeter, gradient, uncertainty.",
      "en": "Uses the key words correctly: specific heat capacity, calorimeter, gradient, uncertainty."
     },
     {
      "vi": "Đọc đúng đơn vị “joules per kilogram per kelvin”, nói được câu giải thích theo mẫu “… because …”.",
      "en": "Says “joules per kilogram per kelvin” correctly and gives an explanation with the frame “… because …”."
     },
     {
      "vi": "Mạnh dạn trình bày kết quả thực hành bằng tiếng Anh; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Presents practical results in English with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức Q = mcΔT và đơn vị của nhiệt dung riêng (đọc bằng tiếng Anh).",
      "en": "Write Q = mcΔT and the unit of specific heat capacity, and say them in English."
     },
     {
      "vi": "Cần bao nhiêu nhiệt lượng để 2 kg nước nóng thêm 10 K? (c = 4 200 J/(kg·K))",
      "en": "How much heat is needed to warm 2 kg of water by 10 K? (c = 4 200 J/(kg·K))"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “specific heat capacity” hoặc “calorimeter”.",
      "en": "Write one English sentence with the words “specific heat capacity” or “calorimeter”."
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
     "vi": "Gợi tò mò về khả năng giữ nhiệt; dự đoán.",
     "en": "Spark curiosity about how materials store heat; predict."
    },
    "noiDung": {
     "vi": "Video đo nhiệt dung riêng của nước bằng dây đun; câu dự đoán.",
     "en": "Video measuring water's specific heat capacity with a heater; prediction question."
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
     "vi": "Đọc thời gian, nhiệt độ ở đầu và cuối hai đoạn nóng lên.",
     "en": "Read times and temperatures at the start and end of the two warming stretches."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-chuyen-the; bảng số liệu.",
     "en": "Simulation vl12-chuyen-the; data table."
    },
    "sanPham": {
     "vi": "Bảng thời gian, Q, t.",
     "en": "A table of time, Q, t."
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
     "vi": "Tính độ dốc hai đoạn, suy ra c_đá, c_nước.",
     "en": "Work out the two slopes and find c_ice and c_water."
    },
    "noiDung": {
     "vi": "Bảng tính, công thức độ dốc.",
     "en": "Spreadsheet, slope formula."
    },
    "sanPham": {
     "vi": "Hai giá trị c và kết luận.",
     "en": "Two values of c and conclusion."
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
     "vi": "Kiến thức: nhiệt dung riêng",
     "en": "Explain: specific heat capacity"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu nhiệt dung riêng, Q = mcΔt song ngữ; giải ví dụ.",
     "en": "State specific heat capacity and Q = mcΔt in both languages; solve an example."
    },
    "noiDung": {
     "vi": "c = Q/(mΔt), đơn vị J/(kg·K); đo: c = P·τ/(mΔt).",
     "en": "c = Q/(mΔt), unit J/(kg·K); measuring: c = P·τ/(mΔt)."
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
     "vi": "Phản biện lời giải AI viết sai công thức.",
     "en": "Question an AI solution with a wrong formula."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng đơn vị và số đo.",
     "en": "The mistake shown with units and readings."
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
     "vi": "Luyện tập, vận dụng vào khí hậu, làm mát; củng cố từ vựng.",
     "en": "Practise and apply to climate and cooling; review vocabulary."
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
    "vi": "Bài 4. Nhiệt dung riêng",
    "en": "Lesson 4. Specific heat capacity"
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
      "vi": "Đun nước bằng dây đun, đo nhiệt độ theo thời gian → đọc đồ thị nhiệt độ của nước đá và nước trên mô phỏng → tự tính c = P/(m·độ dốc) → kiểm chứng, phản biện cùng AI",
      "en": "Heat water with an immersion heater and log temperature → read the temperature graph of ice and water on the simulation → work out c = P/(m × slope) yourself → check and question it with AI"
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
     "Good morning, class. On a hot day, why is the sand on the beach hot while the sea stays cool?",
     "Chào cả lớp. Ngày nắng, vì sao cát trên bãi biển nóng rát còn nước biển vẫn mát?"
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
     "specific heat capacity",
     "/spəˈsɪfɪk hiːt kəˈpæsəti/",
     "nhiệt dung riêng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-chuyen-the (bếp công suất P đun m kg nước đá từ −20 °C; c_đá = 2100, c_nước = 4200 J/(kg·K), λ = 3,4·10⁵ J/kg, L = 2,3·10⁶ J/kg; có đồ thị t theo thời gian). Bài này dùng hai đoạn nóng lên. Bài cũ (vl12-bai04) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** nhiệt dung riêng và công thức Q = mcΔt.",
       "en": "**Recognise** specific heat capacity and Q = mcΔt."
      },
      {
       "vi": "**Đọc đồ thị nhiệt độ theo thời gian trên mô phỏng**, dùng bảng tính tính độ dốc và nhiệt dung riêng.",
       "en": "**Read the temperature–time graph on the simulation** and use a spreadsheet to find the slope and the specific heat capacity."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** khái niệm nhiệt dung riêng và cách đo bằng dây đun.",
       "en": "**State what specific heat capacity is and how to measure it with a heater in Vietnamese and in English**."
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
         "vi": "Xem thí nghiệm dây đun; dự đoán",
         "en": "Watch the heater practical; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc đồ thị trên mô phỏng",
         "en": "Read the graph on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: độ dốc, c",
         "en": "Spreadsheet: slope, c"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Nhiệt dung riêng song ngữ",
         "en": "Specific heat capacity in two languages"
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
         "vi": "Đề có lời giải trên trang, khí hậu ven biển, làm mát động cơ",
         "en": "Practice test with solutions on the site, coastal climate, engine cooling"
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
         "vi": "Tổ chức, lưu trữ dữ liệu thực hành đo nhiệt dung riêng và tính sai số trên thiết bị số.",
         "en": "Organise and save the practical data and calculate the error on a digital device."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ số (Google Slides, Padlet…) để cùng nhóm thảo luận, thiết kế phương án và cùng viết báo cáo.",
         "en": "Suggest digital tools (Google Slides, Padlet…) to discuss, plan the experiment and write the report together."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Chỉnh sửa, tích hợp dữ liệu thực nghiệm vào kiến thức đã có để tạo báo cáo số về nhiệt lượng và sự thay đổi nhiệt độ.",
         "en": "Edit and combine experimental data with what you know to make a digital report on heat and temperature change."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu quy trình: thu thập dữ liệu nhiệt độ → xử lí sai số → “huấn luyện” mô hình toán học (khớp đường thẳng) để tìm c; đánh giá phần mềm khớp hàm.",
         "en": "Understand the process: collect temperature data → handle errors → “train” a mathematical model (fit a line) to find c; judge curve-fitting software."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số đầu vào (khối lượng, thời gian đun) trong hệ thống mô phỏng để kết quả đo c chính xác hơn.",
         "en": "Test and adjust the inputs (mass, heating time) in a simulation to make the measured c more accurate."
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
         "vi": "specific heat capacity",
         "en": "specific heat capacity"
        },
        {
         "vi": "/spəˈsɪfɪk hiːt kəˈpæsəti/",
         "en": "/spəˈsɪfɪk hiːt kəˈpæsəti/"
        },
        {
         "vi": "nhiệt dung riêng",
         "en": "nhiệt dung riêng"
        }
       ],
       [
        {
         "vi": "mass",
         "en": "mass"
        },
        {
         "vi": "/mæs/",
         "en": "/mæs/"
        },
        {
         "vi": "khối lượng",
         "en": "khối lượng"
        }
       ],
       [
        {
         "vi": "initial temperature",
         "en": "initial temperature"
        },
        {
         "vi": "/ɪˈnɪʃl ˈtemprətʃə(r)/",
         "en": "/ɪˈnɪʃl ˈtemprətʃə(r)/"
        },
        {
         "vi": "nhiệt độ ban đầu",
         "en": "nhiệt độ ban đầu"
        }
       ],
       [
        {
         "vi": "power",
         "en": "power"
        },
        {
         "vi": "/ˈpaʊə(r)/",
         "en": "/ˈpaʊə(r)/"
        },
        {
         "vi": "công suất",
         "en": "công suất"
        }
       ],
       [
        {
         "vi": "calorimeter",
         "en": "calorimeter"
        },
        {
         "vi": "/ˌkæləˈrɪmɪtə(r)/",
         "en": "/ˌkæləˈrɪmɪtə(r)/"
        },
        {
         "vi": "bình nhiệt lượng kế",
         "en": "bình nhiệt lượng kế"
        }
       ],
       [
        {
         "vi": "proportional",
         "en": "proportional"
        },
        {
         "vi": "/prəˈpɔːʃənl/",
         "en": "/prəˈpɔːʃənl/"
        },
        {
         "vi": "tỉ lệ thuận",
         "en": "tỉ lệ thuận"
        }
       ],
       [
        {
         "vi": "constant",
         "en": "constant"
        },
        {
         "vi": "/ˈkɒnstənt/",
         "en": "/ˈkɒnstənt/"
        },
        {
         "vi": "hằng số",
         "en": "hằng số"
        }
       ],
       [
        {
         "vi": "graph",
         "en": "graph"
        },
        {
         "vi": "/ɡræf/",
         "en": "/ɡræf/"
        },
        {
         "vi": "đồ thị",
         "en": "đồ thị"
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
     "specific heat capacity",
     "/spəˈsɪfɪk hiːt kəˈpæsəti/",
     "nhiệt dung riêng"
    ],
    [
     "mass",
     "/mæs/",
     "khối lượng"
    ],
    [
     "initial temperature",
     "/ɪˈnɪʃl ˈtemprətʃə(r)/",
     "nhiệt độ ban đầu"
    ],
    [
     "power",
     "/ˈpaʊə(r)/",
     "công suất"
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
    "vi": "Thí nghiệm thật: đo nhiệt dung riêng của nước",
    "en": "Real practical: measuring water's specific heat capacity"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm thật: đo nhiệt dung riêng của nước bằng dây đun",
       "en": "A real practical: measuring the specific heat capacity of water with a heater"
      },
      "yt": "ia0QATYc5jk",
      "nguon": "YouTube – kênh vt.physics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Dây đun có công suất biết trước được nhúng vào lượng nước đã cân.",
        "en": "A heater of known power is placed in a weighed amount of water."
       },
       {
        "vi": "Ghi nhiệt độ sau những khoảng thời gian bằng nhau.",
        "en": "The temperature is read at equal time intervals."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Để tính nhiệt dung riêng, cần đo",
       "en": "To work out the specific heat capacity, we need to measure"
      },
      "chon": [
       {
        "vi": "công suất, thời gian, khối lượng và độ tăng nhiệt độ.",
        "en": "power, time, mass and temperature rise."
       },
       {
        "vi": "chỉ nhiệt độ.",
        "en": "the temperature only."
       },
       {
        "vi": "thể tích bình.",
        "en": "the volume of the container."
       },
       {
        "vi": "màu của nước.",
        "en": "the colour of the water."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhiệt lượng cung cấp Q = P·τ, rồi c = Q/(mΔt).",
       "en": "Heat supplied Q = P·τ, then c = Q/(mΔt)."
      }
     }
    }
   ],
   "giang": [
    [
     "What do we need to measure?",
     "Ta cần đo những gì?"
    ]
   ],
   "meo": "Làm thật bằng ấm siêu tốc: ghi công suất trên đáy ấm, đun 0,5 kg nước 2 phút."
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
      "vi": "Cùng một bếp, cùng khối lượng: nước đá hay nước lỏng nóng lên nhanh hơn?",
      "en": "Same heater, same mass: does ice or liquid water warm up faster?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Nước đá.",
       "en": "A. Ice."
      },
      {
       "vi": "B. Nước lỏng.",
       "en": "B. Liquid water."
      },
      {
       "vi": "C. Như nhau.",
       "en": "C. The same."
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
   "meo": "Đáp án A: c_đá ≈ 2100, nhỏ hơn c_nước ≈ 4200 J/(kg·K)."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đọc đồ thị trên mô phỏng",
    "en": "Read the graph on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đun nước đá đến hoá hơi (mô phỏng của Góc Lý Tin)",
       "en": "Heating ice until it boils (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-chuyen-the.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "20/12/2026: mở thử trên trang; m = 200 g, P = 500 W: nước nóng từ 0 đến 100 °C mất 168 s",
      "ds": [
       {
        "vi": "Đặt m = 200 g, P = 500 W. Chạy và quan sát đồ thị t theo thời gian.",
        "en": "Set m = 200 g, P = 500 W. Run it and watch the graph of t against time."
       },
       {
        "vi": "Ở đoạn nước đá nóng lên (−20 → 0 °C) và đoạn nước nóng lên (0 → 100 °C), ghi thời gian đầu, cuối và nhiệt độ.",
        "en": "For the ice warming (−20 → 0 °C) and the water warming (0 → 100 °C), record start and end times and temperatures."
       },
       {
        "vi": "Đoạn nào dốc hơn?",
        "en": "Which stretch is steeper?"
       }
      ]
     }
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thực hành đo nhiệt dung riêng của nước bằng nhiệt lượng kế và oát kế (mô phỏng của Góc Lý Tin)",
       "en": "Practical: measuring the specific heat capacity of water with a calorimeter and joulemeter (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-nhiet-luong-ke.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "28/12/2026: mở thử trên trang; m = 200 g, P = 30 W cho c ≈ 4360 J/(kg.K), lớn hơn 4180 vì bình nhiệt lượng kế nhận nhiệt",
      "ds": [
       {
        "vi": "Chọn Bài 4, nước 200 g, P = 30 W. Bấm Ghi số đo (τ = 0) rồi Bật nguồn.",
        "en": "Choose Lesson 4, 200 g of water, P = 30 W. Press Record reading (τ = 0), then Switch on."
       },
       {
        "vi": "Cứ khoảng 1 phút ghi τ, t, Q; ghi ít nhất 6 lần.",
        "en": "Record τ, t and Q about once a minute, at least 6 times."
       },
       {
        "vi": "Đồ thị t theo Q là đường thẳng, hệ số góc bằng 1/(m.c). Tính c.",
        "en": "The graph of t against Q is a straight line with gradient 1/(m.c). Work out c."
       },
       {
        "vi": "So sánh với 4180 J/(kg.K): vì sao kết quả lớn hơn một chút?",
        "en": "Compare with 4180 J/(kg.K): why is the result slightly larger?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the time at the start and end of each sloping part.",
     "Đọc thời gian ở đầu và cuối mỗi đoạn dốc."
    ]
   ],
   "lenh": [
    [
     "Which part of the graph is steeper?",
     "Đoạn nào của đồ thị dốc hơn?"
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
        "vi": "Đoạn",
        "en": "Stretch"
       },
       {
        "vi": "Δt (°C)",
        "en": "Δt (°C)"
       },
       {
        "vi": "Thời gian (s)",
        "en": "Time (s)"
       },
       {
        "vi": "Độ dốc (°C/s)",
        "en": "Slope (°C/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nước đá nóng lên",
         "en": "Ice warming"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "16,8",
         "en": "16.8"
        },
        {
         "vi": "1,19",
         "en": "1.19"
        }
       ],
       [
        {
         "vi": "Nước nóng lên",
         "en": "Water warming"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "168",
         "en": "168"
        },
        {
         "vi": "0,595",
         "en": "0.595"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Ice warms up twice as fast as water.",
     "Nước đá nóng nhanh gấp đôi nước."
    ]
   ],
   "meo": "Kiểm tra dự đoán: A đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính nhiệt dung riêng bằng bảng tính",
    "en": "Work out c in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột độ dốc = Δt/thời gian.",
       "en": "Column slope = Δt/time."
      },
      {
       "vi": "Cột c = P/(m*độ dốc) với P = 500 W, m = 0,2 kg.",
       "en": "Column c = P/(m*slope) with P = 500 W, m = 0.2 kg."
      },
      {
       "vi": "Đổi m = 0,4 kg, chạy lại: độ dốc và c thay đổi thế nào?",
       "en": "Change to m = 0.4 kg and run again: how do the slope and c change?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: c_đá ≈ 2100, c_nước ≈ 4200 J/(kg·K). Gấp đôi m thì độ dốc giảm một nửa nhưng c không đổi: c là tính chất của chất.",
      "en": "Sample result: c_ice ≈ 2100, c_water ≈ 4200 J/(kg·K). Doubling m halves the slope but c stays the same: c is a property of the substance."
     }
    }
   ],
   "giang": [
    [
     "Specific heat capacity does not depend on the mass.",
     "Nhiệt dung riêng không phụ thuộc khối lượng."
    ]
   ],
   "meo": "Năng lực số: công thức tham chiếu ô, kiểm tra đại lượng không đổi."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Nhiệt dung riêng",
    "en": "Specific heat capacity"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nhiệt dung riêng c của một chất là nhiệt lượng cần cung cấp cho 1 kg chất đó để nhiệt độ tăng thêm 1 K (1 °C). Đơn vị J/(kg·K).",
       "en": "The specific heat capacity c of a substance is the energy needed to raise 1 kg of it by 1 K (1 °C). Unit: J/(kg·K)."
      },
      {
       "vi": "Nhiệt lượng: Q = mcΔt.",
       "en": "Heat: Q = mcΔt."
      },
      {
       "vi": "Đo bằng dây đun công suất P trong thời gian τ: c = P·τ/(mΔt) (bỏ qua hao phí). Nước có c lớn (≈ 4200 J/(kg·K)).",
       "en": "Measuring with a heater of power P for time τ: c = P·τ/(mΔt) (ignoring losses). Water has a large c (≈ 4200 J/(kg·K))."
      }
     ]
    }
   ],
   "giang": [
    [
     "Water needs a lot of energy to warm up.",
     "Nước cần nhiều năng lượng để nóng lên."
    ]
   ],
   "lenh": [
    [
     "Explain the unit joule per kilogram per kelvin.",
     "Giải thích đơn vị jun trên kilôgam kelvin."
    ]
   ],
   "tu": [
    [
     "specific heat capacity",
     "/spəˈsɪfɪk hiːt kəˈpæsəti/",
     "nhiệt dung riêng"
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
      "vi": "Ấm siêu tốc 1800 W đun 1,5 kg nước từ 25 °C đến 100 °C. Bỏ qua hao phí, mất bao lâu? (c = 4200 J/(kg·K))",
      "en": "An 1800 W kettle heats 1.5 kg of water from 25 °C to 100 °C. Ignoring losses, how long does it take? (c = 4200 J/(kg·K))"
     }
    },
    {
     "ds": [
      {
       "vi": "Q = mcΔt = 1,5·4200·75 = 472 500 J.",
       "en": "Q = mcΔt = 1.5 × 4200 × 75 = 472,500 J."
      },
      {
       "vi": "τ = Q/P = 472 500/1800 ≈ 263 s ≈ 4,4 phút.",
       "en": "τ = Q/P = 472,500/1800 ≈ 263 s ≈ 4.4 minutes."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Find the heat first, then the time.",
     "Tìm nhiệt lượng trước, rồi tìm thời gian."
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
      "vi": "Đề: cần bao nhiêu nhiệt để đun 0,2 kg nước tăng 100 °C? Chatbot: “Q = mc/Δt = 0,2·4200/100 = 8,4 J.”",
      "en": "Problem: how much heat raises 0.2 kg of water by 100 °C? A chatbot: “Q = mc/Δt = 0.2 × 4200/100 = 8.4 J.”"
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
        "vi": "Phải nhân với Δt: Q = mcΔt = 84 000 J.",
        "en": "It should multiply by Δt: Q = mcΔt = 84,000 J."
       },
       {
        "vi": "Sai nhiệt dung riêng.",
        "en": "Wrong c."
       },
       {
        "vi": "Phải chia cho m.",
        "en": "It should divide by m."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trên mô phỏng, đoạn nước nóng 0 → 100 °C cần 168 s với bếp 500 W: 500·168 = 84 000 J.",
       "en": "On the simulation, warming the water from 0 to 100 °C takes 168 s at 500 W: 500 × 168 = 84,000 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Does eight joules sound reasonable?",
     "Tám jun có hợp lí không?"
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
       "vi": "Cung cấp 9200 J cho 1 kg nhôm thì nhiệt độ tăng 10 °C. Nhiệt dung riêng của nhôm là",
       "en": "Giving 9200 J to 1 kg of aluminium raises it by 10 °C. Aluminium's specific heat capacity is"
      },
      "chon": [
       {
        "vi": "920 J/(kg·K).",
        "en": "920 J/(kg·K)."
       },
       {
        "vi": "92 000 J/(kg·K).",
        "en": "92,000 J/(kg·K)."
       },
       {
        "vi": "9200 J/(kg·K).",
        "en": "9200 J/(kg·K)."
       },
       {
        "vi": "92 J/(kg·K).",
        "en": "92 J/(kg·K)."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "c = Q/(mΔt) = 9200/(1·10) = 920 J/(kg·K).",
       "en": "c = Q/(mΔt) = 9200/(1 × 10) = 920 J/(kg·K)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 4 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 4 practice test with solutions on Góc Lý Tin."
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
    "vi": "Nhiệt dung riêng quanh ta",
    "en": "Specific heat capacity around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nước có c lớn nên biển nóng lên và nguội đi chậm: vùng ven biển mát vào mùa hè, ấm vào mùa đông.",
       "en": "Water's large c makes the sea warm and cool slowly: coastal areas are cooler in summer and warmer in winter."
      },
      {
       "vi": "Động cơ ô tô, xe máy làm mát bằng nước vì nước hấp thụ nhiều nhiệt.",
       "en": "Car and motorbike engines are cooled with water because it absorbs a lot of heat."
      },
      {
       "vi": "Túi chườm nóng dùng nước để giữ ấm lâu.",
       "en": "Hot-water bottles use water to stay warm for a long time."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao cát nóng nhanh hơn nước biển dưới cùng ánh nắng?",
      "en": "Discuss: why does sand heat up faster than seawater in the same sunshine?"
     }
    }
   ],
   "giang": [
    [
     "A large specific heat capacity means slow temperature change.",
     "Nhiệt dung riêng lớn thì nhiệt độ thay đổi chậm."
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
        "specific heat capacity",
        "nhiệt dung riêng"
       ],
       [
        "mass",
        "khối lượng"
       ],
       [
        "initial temperature",
        "nhiệt độ ban đầu"
       ],
       [
        "power",
        "công suất"
       ],
       [
        "calorimeter",
        "bình nhiệt lượng kế"
       ],
       [
        "proportional",
        "tỉ lệ thuận"
       ],
       [
        "constant",
        "hằng số"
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
       "vi": "Viết công thức nhiệt lượng và đọc bằng tiếng Anh.",
       "en": "Write the heat formula and read it in English."
      },
      {
       "vi": "Nêu ba đại lượng cần đo để xác định nhiệt dung riêng bằng dây đun.",
       "en": "Name three quantities you measure to find c with a heater."
      },
      {
       "vi": "Cần bao nhiêu nhiệt để 2 kg nước tăng 5 °C?",
       "en": "How much heat raises 2 kg of water by 5 °C?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: Q = 2·4200·5 = 42 000 J.",
      "en": "Answer to question 3: Q = 2 × 4200 × 5 = 42,000 J."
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
      "vi": "Bài sau: nhiệt nóng chảy riêng. Về nhà làm đề tự luyện Bài 4 trên Góc Lý Tin.",
      "en": "Next lesson: specific latent heat of fusion. At home, do the Lesson 4 practice test on Góc Lý Tin."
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
