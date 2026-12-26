/* Bài giảng song ngữ – Vật lí 12 – Chương I. Vật lí nhiệt – Bài 4. Nhiệt dung riêng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 4–5; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 2.4.NC1a, 3.2.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "kenhgiaovien_b4_nhiet_dung_rieng.pptx" (khởi động đun dầu ăn và nước; các yếu tố ảnh hưởng đến nhiệt lượng;
     phiếu học tập 4 câu; Q = mcΔT, định nghĩa nhiệt dung riêng; Hoạt động 1–3 tr.21 với Bảng 4.1; thực hành đo nhiệt dung riêng của nước
     – mục đích, dụng cụ, phương án, 6 bước, đồ thị với hai điểm M, N; 7 câu luyện tập; câu đúng/sai về máy nước nóng năng lượng mặt trời).
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): tên tệp lệch số bài – "BÀI 5 NHIỆT DUNG RIÊNG.pptx" (fileId 1n1MsdenxQg4EOmUCTIBMlMvlXfgWDUok):
     danh mục dụng cụ, BẢNG SỐ LIỆU thí nghiệm (m = 0,15 kg; 7 lần đọc nhiệt độ, thời gian, công suất), công thức tính c, 6 câu trắc nghiệm,
     4 câu trả lời ngắn.
   - Trang bài học bai/vl12-b04-nhiet-dung-rieng.json (tên tiếng Anh, thuật ngữ). Bài này chưa có hình SVG trên trang → vẽ mới trong vl12-bai04/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV: kết quả thực hành chỉ còn “τM = 100 s, tM = 26 °C; τN = 400 s, tN = 33 °C; sai khác 240 (khoảng 5,7%)”, mất công suất P và khối lượng m
     → bài giảng KHÔNG bịa P, m: chỉ nêu công thức và kết quả khoảng 4 440 J/kg.K (= 4 200 + 240) như KGV. Các chấm đo trên đồ thị là minh hoạ.
   - Hoạt động AI dùng bảng số liệu của PPTVL 12. Tính lại bằng hồi quy tuyến tính: hệ số góc 0,0261 °C/s, P trung bình 15,54 W → c ≈ 3 970 J/kg.K
     (thấp hơn 4 200 khoảng 5%). Nếu chỉ lấy điểm đầu – cuối: c ≈ 4 340 J/kg.K. Kết quả nhỏ hơn 4 200 là điều lạ (hao phí nhiệt thường làm c đo được
     LỚN hơn) → dùng làm tình huống thảo luận về sai số; thầy xem lại nguồn gốc bảng số liệu này.
   - KGV, câu 6 (đồng): bảng gốc còn một dòng (40 W, 146 s) → tính lại c ≈ 382 J/kg.K, chọn đáp án 380 J/kg.K.
   - PPTVL 12: các câu có công thức/số liệu bị mất khi đọc (trắc nghiệm 1, 5, 6; trả lời ngắn 1 thiếu khối lượng) → bỏ. Tiêu đề lạc
     “HIỆN TƯỢNG PHẢN XẠ TOÀN PHẦN”, “Bài giảng Vật lí 10” là lỗi trong tệp gốc. Phần “điều kiện cân bằng nhiệt” (Q toả = Q thu) không có trong
     yêu cầu cần đạt Bài 4 → không đưa vào (dùng gián tiếp ở bài ấm nhôm).
   - KGV dùng video thí nghiệm → bỏ (không dùng video), thay bằng sơ đồ bố trí và đồ thị.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (4,2), tiếng Anh dùng dấu chấm (4.2).
   Rà soát 13/12/2026: đối chiếu lại toàn bộ phép tính (Hoạt động 3: 4,2·10⁶ J, 2 100 s – khớp lời giải SGK trên vietjack.com;
   hồi quy bảng PPTVL 12: k = 0,02607 °C/s, R² ≈ 0,976, c ≈ 3 974 J/kg.K; đồng 382 J/kg.K; ấm nhôm 22,9 °C; máy nước nóng 28,6 °C) – không
   phát hiện sai số học; sửa sơ đồ bố trí thí nghiệm (mỗi đoạn mạch vẽ đủ 2 dây nối, dây điện trở thành vòng kín); thêm hình
   vl12-bai04/gio-bien-gio-dat.svg (gió biển ban ngày – gió đất ban đêm) cho Hoạt động 2 (slide 10); thêm slide 15 “Góc thí nghiệm”
   (them: true): mô phỏng PhET Energy Forms and Changes (đun nước – dầu ô liu) và video YouTube ia0QATYc5jk (vt.physics, “Specific
   Heat Capacity of Water - Physics Experiment”) → các slide sau lùi 1 số, đã sửa tham chiếu; thêm khbd (7 hoạt động, CV 5512).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
   Thầy cần xem lại: số liệu Bảng 4.1 (chưa đối chiếu được với SGK in, trang lời giải chỉ có ảnh); video dùng jun kế thay cho oát kế
   (xem trước để chọn đoạn bd/kt); tiết 2 có 50 phút nếu dạy cả slide thí nghiệm (phần thêm) → bỏ slide 15 khi thiếu giờ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (12'), HĐ2.2. (22'), HĐ2.3. (11'), HĐ3. (28'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai04",
 "tomTat": "../#/bai/bai-4-nhiet-dung-rieng",
 "tieuDe": {
  "vi": "Bài 4. Nhiệt dung riêng",
  "en": "Lesson 4. Specific heat capacity"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 4, 5 theo kế hoạch giáo dục (Phụ lục III)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video thí nghiệm.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Bộ thí nghiệm đo nhiệt dung riêng của nước (SGK tr.21–22): biến thế nguồn, oát kế có đo thời gian, nhiệt kế điện tử (hoặc cảm biến nhiệt độ), nhiệt lượng kế có dây điện trở và que khuấy, cân điện tử, dây nối.",
     "en": "The practical set for measuring c of water: power supply, wattmeter with timer, electronic thermometer (or temperature sensor), calorimeter with a heating wire and stirrer, electronic balance, leads."
    },
    {
     "vi": "Phiếu học tập (4 câu); mẫu bảng số liệu τ – t – P; giấy kẻ ô hoặc tệp bảng tính mẫu có số liệu PPTVL 12.",
     "en": "The worksheet (4 questions); a τ – t – P data table; graph paper or a spreadsheet with the PPTVL 12 data."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 2, Bài 3 (nội năng, nhiệt độ, thang Kelvin); mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính), Padlet hoặc Google Slides.",
     "en": "Review Lessons 2 and 3 (internal energy, temperature, the Kelvin scale); one phone or computer per group with a spreadsheet, Padlet or Google Slides."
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
     "vi": "Hoạt động 1. Mở đầu – Vì sao cát nóng nhanh hơn nước biển? (6 phút)",
     "en": "Activity 1. Warm-up: why does sand heat up faster than sea water? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Tạo tình huống có vấn đề (dầu nóng nhanh hơn nước); ôn các đại lượng sẽ đo trong bài (công suất, khối lượng, nhiệt độ).",
     "en": "Raise a puzzle (oil warms up faster than water); review the quantities we will measure (power, mass, temperature)."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI (slide 2–3); bảng từ vựng 10 từ khoá theo tài liệu Bộ GD&ĐT (slide 4); tình huống đun dầu ăn và nước 1 phút; ô chữ 5 hàng, từ khoá WATER.",
     "en": "Objectives, digital skills and AI; the 10-word vocabulary list from the MOET guide (slide 4); heating oil and water for 1 minute; a 5-row crossword with the keyword WATER."
    },
    "sanPham": {
     "vi": "Dự đoán của học sinh về câu hỏi khởi động; các từ WATT, MASS, TEMPERATURE, KELVIN, IRON và từ khoá WATER.",
     "en": "Students' predictions; the words WATT, MASS, TEMPERATURE, KELVIN, IRON and the keyword WATER."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số – AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); nêu tình huống: cùng khối lượng dầu và nước, đun như nhau 1 phút, chất nào nóng hơn? (slide 5); chia 4 đội chơi ô chữ (slide 6).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 4 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T presents the puzzle: the same mass of oil and water is heated in the same way for 1 minute – which one gets hotter? (slide 5); T divides the class into 4 teams for the crossword (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 4: specific heat capacity.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 4: Nhiệt dung riêng."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Oil or water: which one gets hotter in one minute? Make a guess with your partner.",
        "Dầu hay nước: chất nào nóng hơn sau một phút? Đoán cùng bạn bên cạnh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; học sinh đoán theo cặp, chọn đáp án câu hỏi nhanh (1 phút); các đội chọn hàng ô chữ, trả lời tiếng Anh được 2 điểm (4 phút).",
      "en": "Ss read the vocabulary list silently and repeat the words after T; Ss guess in pairs and choose an answer to the quick question (1 minute); the teams choose crossword rows; an answer in English scores 2 points (4 minutes).",
      "noi": [
       [
        "Listen and repeat: specific heat capacity, calorimeter, gradient.",
        "Nghe và nhắc lại: specific heat capacity, calorimeter, gradient."
       ],
       [
        "Team three, choose a row. Answer in English to get two points.",
        "Đội ba chọn hàng. Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài cặp nêu dự đoán và lí do; đội trả lời đúng đánh vần từ bằng tiếng Anh; đội đoán được từ khoá WATER được thưởng điểm.",
      "en": "Some pairs give their predictions and reasons; a team with a correct answer spells the word in English; the team that finds the keyword WATER gets bonus points.",
      "noi": [
       [
        "What do you think? Why?",
        "Em nghĩ sao? Vì sao?"
       ],
       [
        "Can you spell it, please?",
        "Em đánh vần từ đó nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi nhận các dự đoán, chưa chốt đúng sai; dẫn vào bài: “Nhiệt lượng cần để làm nóng một vật phụ thuộc vào những gì?”",
      "en": "T accepts all predictions without saying which is right yet and leads in: “What does the heat needed to warm an object depend on?”",
      "noi": [
       [
        "Let's find out what the heat needed depends on.",
        "Cùng tìm hiểu nhiệt lượng cần cung cấp phụ thuộc vào gì."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Xây dựng khái niệm nhiệt dung riêng (12 phút)",
     "en": "Activity 2.1. Specific heat capacity (12 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem posing and solving (theoretical reasoning), cooperative group learning. Techniques: group work, think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu được các yếu tố ảnh hưởng đến nhiệt lượng, hệ thức Q = mcΔT và định nghĩa nhiệt dung riêng; vận dụng giải thích hiện tượng (tản nhiệt, gió biển – gió đất) và tính nhiệt lượng, thời gian đun.",
     "en": "State what the heat depends on, Q = mcΔT and the definition of specific heat capacity; explain cooling and sea/land breezes; calculate heat and heating time."
    },
    "noiDung": {
     "vi": "Bảng ba yếu tố; Q = mcΔT, đơn vị J/kg.K, Bảng 4.1; phiếu học tập 3 câu; Hoạt động 1 (dầu trong máy biến thế, nước trong động cơ), Hoạt động 2 (gió biển, gió đất – hình); Hoạt động 3 (thùng 20 lít nước).",
     "en": "Three factors; Q = mcΔT, unit J/kg·K, Table 4.1; a 3-question worksheet; Activity 1 (oil in transformers, water in engines), Activity 2 (sea and land breezes – diagram); Activity 3 (a 20-litre tank)."
    },
    "sanPham": {
     "vi": "Định nghĩa, công thức trong vở; đáp án phiếu học tập (D; 4 200 kJ; C); giải thích của các nhóm; lời giải Hoạt động 3: 4,2·10⁶ J; 2 100 s = 35 phút; câu miếng đồng: 37 °C.",
     "en": "Definition and formula in notebooks; worksheet answers (D; 4 200 kJ; C); group explanations; Activity 3: 4.2×10⁶ J; 2 100 s = 35 minutes; the copper question: 37 °C."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu cặp đôi tìm ví dụ cho ba yếu tố (slide 7, 5 phút); giới thiệu Q = mcΔT, định nghĩa và Bảng 4.1 (slide 8, 6 phút); phát phiếu học tập (slide 9, 5 phút); chia nhóm 1, 2 làm Hoạt động 1, nhóm 3, 4 làm Hoạt động 2 (slide 10, 6 phút); giao Hoạt động 3 (slide 11, 7 phút). Câu lệnh: “Work in pairs and find your own examples.”",
      "en": "T asks Ss to work in pairs and find examples for the three factors (slide 7, 5 minutes); introduces Q = mcΔT, the definition and Table 4.1 (slide 8, 6 minutes); hands out the worksheet (slide 9, 5 minutes); groups 1 and 2 do Activity 1, groups 3 and 4 do Activity 2 (slide 10, 6 minutes); T sets Activity 3 (slide 11, 7 minutes). Instruction: “Work in pairs and find your own examples.”",
      "noi": [
       [
        "Work in pairs and find your own examples for each factor.",
        "Làm theo cặp và tìm ví dụ cho từng yếu tố."
       ],
       [
        "Groups 1 and 2 explain Activity 1; groups 3 and 4 explain Activity 2.",
        "Nhóm 1, 2 giải thích Hoạt động 1; nhóm 3, 4 giải thích Hoạt động 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc mục I SGK tr.20–21, thảo luận cặp/nhóm, làm phiếu và bài toán bằng máy tính cầm tay; nhóm 3, 4 dùng hình gió biển – gió đất để giải thích; GV đi quanh lớp gợi ý đổi 20 lít → 20 kg, chia cho hiệu suất 0,8.",
      "en": "Ss read Part I of the textbook (pages 20–21), discuss in pairs or groups and do the worksheet and the problem with a calculator; groups 3 and 4 use the sea-breeze and land-breeze diagram to explain; T walks around and reminds Ss to change 20 litres to 20 kg and to divide by the efficiency 0.8.",
      "noi": [
       [
        "Remember: 20 litres of water has a mass of 20 kilograms.",
        "Nhớ nhé: 20 lít nước có khối lượng 20 kg."
       ],
       [
        "Only 80 per cent of the energy heats the water, so divide by 0.8.",
        "Chỉ 80% năng lượng làm nóng nước, nên chia cho 0,8."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày giải thích Hoạt động 1, 2 (mỗi nhóm 1 phút); hai học sinh lên bảng giải câu a, b Hoạt động 3; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Group representatives present their explanations for Activities 1 and 2 (1 minute per group); two Ss solve parts a and b of Activity 3 on the board; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ],
       [
        "Use this frame: “… heats up more slowly because its specific heat capacity is larger.”",
        "Dùng mẫu câu: “… nóng lên chậm hơn vì nhiệt dung riêng lớn hơn.”"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa nhiệt dung riêng, Q = mcΔT, đọc đơn vị “joules per kilogram per kelvin”; nước có c rất lớn (4 200 J/kg.K) nên nóng lên và nguội đi chậm. Quay lại khởi động: dầu nóng nhanh hơn vì c nhỏ hơn.",
      "en": "T finalises the definition of specific heat capacity and Q = mcΔT and reads the unit aloud: “joules per kilogram per kelvin”; water has a very large c (4 200 J/kg·K), so it heats up and cools down slowly. Back to the warm-up: the oil gets hotter faster because its c is smaller.",
      "noi": [
       [
        "Q equals m c delta T.",
        "Q bằng m nhân c nhân delta T."
       ],
       [
        "The unit of specific heat capacity is joules per kilogram per kelvin.",
        "Đơn vị của nhiệt dung riêng là jun trên kilôgam trên kelvin."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thực hành đo nhiệt dung riêng của nước (22 phút)",
     "en": "Activity 2.2. Practical: measuring the specific heat capacity of water (22 min)"
    },
    "slide": [
     12,
     13
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thảo luận, lựa chọn phương án và thực hiện đo được nhiệt dung riêng của nước bằng dụng cụ thực hành; xử lí số liệu bằng đồ thị t – τ; nêu nguyên nhân sai số; trung thực khi ghi số liệu.",
     "en": "Choose a plan and measure c of water with practical apparatus; use a t – τ graph; explain the errors; record data honestly."
    },
    "noiDung": {
     "vi": "Mục đích, dụng cụ, phương án c = Q/(mΔT), Q = P·τ; 6 bước tiến hành và an toàn điện; đồ thị t – τ, hai điểm M, N, c = P(τN − τM)/[m(tN − tM)]; kết quả tham khảo ≈ 4 440 J/kg.K; mô phỏng PhET (nước – dầu ô liu) và video thí nghiệm thật.",
     "en": "Aim, apparatus, plan c = Q/(mΔT), Q = P·τ; 6 steps and electrical safety; the t – τ graph, points M and N; reference result ≈ 4 440 J/kg·K; PhET simulation (water and olive oil) and a real practical video."
    },
    "sanPham": {
     "vi": "Bảng số liệu τ – t – P của nhóm; đồ thị t – τ; giá trị c của nhóm và sai số tỉ đối; câu trả lời về nguyên nhân c đo được lớn hơn 4 200 J/kg.K.",
     "en": "Each group's τ – t – P table; the t – τ graph; their value of c and percentage error; why the measured c is larger than 4 200 J/kg·K."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia 6–8 nhóm, giao kiểm tra dụng cụ theo sơ đồ (slide 12, 5 phút), hướng dẫn 6 bước và an toàn: không bật nguồn khi dây chưa ngập nước (slide 13, 6 phút); hướng dẫn vẽ đồ thị và chọn M, N trên đường thẳng (slide 14, 7 phút). Nếu có mạng: slide 15 cho học sinh dự đoán rồi chạy mô phỏng và xem video (6 phút, phần thêm).",
      "en": "T divides the class into 6–8 groups and asks them to check the apparatus against the diagram (slide 12, 5 minutes); explains the 6 steps and the safety rule: do not switch on the power supply before the heating wire is under water (slide 13, 6 minutes); shows how to plot the graph and choose points M and N on the straight line (slide 14, 7 minutes). With Internet: on slide 15 Ss predict, then T runs the simulation and plays the video (6 minutes, extra).",
      "noi": [
       [
        "Set up the apparatus as shown in the diagram.",
        "Lắp dụng cụ theo sơ đồ."
       ],
       [
        "Be careful! Don't switch on the power supply before the wire is under water.",
        "Cẩn thận! Không bật nguồn khi dây điện trở chưa ngập nước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân vai: một bạn đọc số, một bạn ghi, một bạn khuấy; đo mỗi phút trong 6–7 phút; vẽ đồ thị trên giấy kẻ ô hoặc bảng tính; nếu thiếu bộ thí nghiệm, GV làm biểu diễn, các nhóm xử lí số liệu.",
      "en": "Each group shares roles: one student reads the instruments, one records and one stirs; they take a reading every minute for 6–7 minutes and plot the graph on graph paper or in a spreadsheet; if there are not enough sets, T gives a demonstration and the groups process the data.",
      "noi": [
       [
        "Record your readings in the table every minute.",
        "Ghi số đo vào bảng mỗi phút."
       ],
       [
        "Plot a graph of temperature against time and draw the line of best fit.",
        "Vẽ đồ thị nhiệt độ theo thời gian và kẻ đường thẳng khớp nhất."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc giá trị c và sai số; các nhóm so sánh kết quả với nhau và với 4 200 J/kg.K; học sinh trả lời câu hỏi của mô phỏng và video.",
      "en": "Group representatives read out their value of c and its error; the groups compare their results with each other and with 4 200 J/kg·K; Ss answer the questions about the simulation and the video.",
      "noi": [
       [
        "What is your value of c? What is the percentage error?",
        "Giá trị c của nhóm em là bao nhiêu? Sai số tỉ đối là bao nhiêu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách tính c từ đồ thị; nhấn mạnh nguyên nhân sai số (hao phí nhiệt làm nóng bình, dây, que khuấy, toả ra không khí → c đo lớn hơn) và cách giảm (đậy nắp, vỏ xốp, khuấy đều, không đun quá lâu).",
      "en": "T sums up how to find c from the graph and stresses the sources of uncertainty (heat loss to the calorimeter, the wire, the stirrer and the air → the measured c is larger) and how to reduce them (a lid, a foam jacket, stirring well, not heating for too long).",
      "noi": [
       [
        "The gradient of the graph gives the rate of temperature rise.",
        "Hệ số góc của đồ thị cho biết tốc độ tăng nhiệt độ."
       ],
       [
        "Heat loss makes our measured value larger than 4 200.",
        "Hao phí nhiệt làm giá trị đo được lớn hơn 4 200."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Xử lí số liệu, đánh giá kết quả (11 phút)",
     "en": "Activity 2.3. Processing data and judging the results (11 min)"
    },
    "slide": [
     14,
     17
    ],
    "tiet": 1,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, think – pair – share."
    },
    "mucTieu": {
     "vi": "Thảo luận, lựa chọn phương án và thực hiện đo được nhiệt dung riêng của nước bằng dụng cụ thực hành; xử lí số liệu bằng đồ thị t – τ; nêu nguyên nhân sai số; trung thực khi ghi số liệu. Hợp tác trên tệp chung, tổ chức – lưu trữ số liệu, tính sai số và tạo báo cáo số (1.3.NC1a, 2.4.NC1a, 3.2.NC1a); hiểu quy trình dữ liệu → xử lí → khớp hàm (huấn luyện mô hình), kiểm thử tham số đầu vào (NLc, NLd).",
     "en": "Choose a plan and measure c of water with practical apparatus; use a t – τ graph; explain the errors; record data honestly. Work in a shared file, organise data, calculate errors and make a digital report; understand data → processing → curve fitting (training a model) and test the inputs."
    },
    "noiDung": {
     "vi": "Mục đích, dụng cụ, phương án c = Q/(mΔT), Q = P·τ; 6 bước tiến hành và an toàn điện; đồ thị t – τ, hai điểm M, N, c = P(τN − τM)/[m(tN − tM)]; kết quả tham khảo ≈ 4 440 J/kg.K; mô phỏng PhET (nước – dầu ô liu) và video thí nghiệm thật. Padlet/Google Slides chung, phân việc; bảng tính số liệu PPTVL 12 (m = 0,15 kg); hàm SLOPE hoặc đường xu hướng: k ≈ 0,0261 °C/s, c ≈ 3 970 J/kg.K; so sánh với cách lấy hai điểm (≈ 4 340 J/kg.K); thảo luận vì sao kết quả nhỏ hơn 4 200 là đáng nghi.",
     "en": "Aim, apparatus, plan c = Q/(mΔT), Q = P·τ; 6 steps and electrical safety; the t – τ graph, points M and N; reference result ≈ 4 440 J/kg·K; PhET simulation (water and olive oil) and a real practical video. A shared Padlet/Google Slides file with roles; the PPTVL 12 data (m = 0.15 kg); SLOPE or a trendline: k ≈ 0.0261 °C/s, c ≈ 3 970 J/kg·K; compare with two points (≈ 4 340 J/kg·K); discuss why a value below 4 200 is suspicious."
    },
    "sanPham": {
     "vi": "Bảng số liệu τ – t – P của nhóm; đồ thị t – τ; giá trị c của nhóm và sai số tỉ đối; câu trả lời về nguyên nhân c đo được lớn hơn 4 200 J/kg.K. Tệp báo cáo chung đã chia việc; biểu đồ điểm có đường xu hướng; giá trị c và nhận xét về độ tin cậy của phần mềm khớp hàm.",
     "en": "Each group's τ – t – P table; the t – τ graph; their value of c and percentage error; why the measured c is larger than 4 200 J/kg·K. A shared report file with roles; a scatter chart with a trendline; the value of c and a comment on how far to trust curve-fitting software."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia 6–8 nhóm, giao kiểm tra dụng cụ theo sơ đồ (slide 12, 5 phút), hướng dẫn 6 bước và an toàn: không bật nguồn khi dây chưa ngập nước (slide 13, 6 phút); hướng dẫn vẽ đồ thị và chọn M, N trên đường thẳng (slide 14, 7 phút). Nếu có mạng: slide 15 cho học sinh dự đoán rồi chạy mô phỏng và xem video (6 phút, phần thêm). GV giao mỗi nhóm mở tệp chung và phân việc (slide 16, 3 phút); giao nhập bảng số liệu vào bảng tính, chèn biểu đồ điểm, thêm đường xu hướng (slide 17, 6 phút). Câu lệnh: “Type the data, insert a scatter chart and add a linear trendline.”",
      "en": "T divides the class into 6–8 groups and asks them to check the apparatus against the diagram (slide 12, 5 minutes); explains the 6 steps and the safety rule: do not switch on the power supply before the heating wire is under water (slide 13, 6 minutes); shows how to plot the graph and choose points M and N on the straight line (slide 14, 7 minutes). With Internet: on slide 15 Ss predict, then T runs the simulation and plays the video (6 minutes, extra). T asks each group to open the shared file and share out the tasks (slide 16, 3 minutes); then to type the data into a spreadsheet, insert a scatter chart and add a trendline (slide 17, 6 minutes). Instruction: “Type the data, insert a scatter chart and add a linear trendline.”",
      "noi": [
       [
        "Set up the apparatus as shown in the diagram.",
        "Lắp dụng cụ theo sơ đồ."
       ],
       [
        "Be careful! Don't switch on the power supply before the wire is under water.",
        "Cẩn thận! Không bật nguồn khi dây điện trở chưa ngập nước."
       ],
       [
        "Open the shared file and decide who does what.",
        "Mở tệp chung và phân công ai làm gì."
       ],
       [
        "Type the data, insert a scatter chart and add a linear trendline.",
        "Nhập số liệu, chèn biểu đồ điểm và thêm đường xu hướng tuyến tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân vai: một bạn đọc số, một bạn ghi, một bạn khuấy; đo mỗi phút trong 6–7 phút; vẽ đồ thị trên giấy kẻ ô hoặc bảng tính; nếu thiếu bộ thí nghiệm, GV làm biểu diễn, các nhóm xử lí số liệu. Nhóm làm trên điện thoại/máy tính; nhóm không có thiết bị tính hệ số góc bằng hai điểm trên đồ thị giấy; GV gợi ý dấu “;” trong hàm của bảng tính tiếng Việt.",
      "en": "Each group shares roles: one student reads the instruments, one records and one stirs; they take a reading every minute for 6–7 minutes and plot the graph on graph paper or in a spreadsheet; if there are not enough sets, T gives a demonstration and the groups process the data. Groups work on phones or computers; groups without a device find the gradient from two points on a paper graph; T reminds Ss to use “;” in spreadsheet functions with Vietnamese settings.",
      "noi": [
       [
        "Record your readings in the table every minute.",
        "Ghi số đo vào bảng mỗi phút."
       ],
       [
        "Plot a graph of temperature against time and draw the line of best fit.",
        "Vẽ đồ thị nhiệt độ theo thời gian và kẻ đường thẳng khớp nhất."
       ],
       [
        "If you have no device, find the gradient from two points on your graph.",
        "Nhóm không có thiết bị thì tính hệ số góc bằng hai điểm trên đồ thị."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc giá trị c và sai số; các nhóm so sánh kết quả với nhau và với 4 200 J/kg.K; học sinh trả lời câu hỏi của mô phỏng và video. Một nhóm chiếu biểu đồ, đọc k và c; các nhóm so sánh kết quả khớp hàm với cách hai điểm; trả lời “Có nên tin phần mềm mà không kiểm tra?”.",
      "en": "Group representatives read out their value of c and its error; the groups compare their results with each other and with 4 200 J/kg·K; Ss answer the questions about the simulation and the video. One group shows its chart and reads out k and c; the groups compare the fitted result with the two-point method and answer “Should we trust the software without checking?”.",
      "noi": [
       [
        "What is your value of c? What is the percentage error?",
        "Giá trị c của nhóm em là bao nhiêu? Sai số tỉ đối là bao nhiêu?"
       ],
       [
        "Should we trust the software without checking? Why or why not?",
        "Có nên tin phần mềm mà không kiểm tra không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách tính c từ đồ thị; nhấn mạnh nguyên nhân sai số (hao phí nhiệt làm nóng bình, dây, que khuấy, toả ra không khí → c đo lớn hơn) và cách giảm (đậy nắp, vỏ xốp, khuấy đều, không đun quá lâu). GV chốt: máy tính tìm đường khớp nhất từ dữ liệu giống cách nhiều mô hình AI học; con người vẫn phải kiểm tra đồ thị, đơn vị, so với giá trị chuẩn. Phần hoàn thiện báo cáo giao về nhà.",
      "en": "T sums up how to find c from the graph and stresses the sources of uncertainty (heat loss to the calorimeter, the wire, the stirrer and the air → the measured c is larger) and how to reduce them (a lid, a foam jacket, stirring well, not heating for too long). T concludes: the computer finds the best-fit line from data, in the same way as many AI models learn; people still have to check the graph and the units and compare with the accepted value. Ss finish the report at home.",
      "noi": [
       [
        "The gradient of the graph gives the rate of temperature rise.",
        "Hệ số góc của đồ thị cho biết tốc độ tăng nhiệt độ."
       ],
       [
        "Heat loss makes our measured value larger than 4 200.",
        "Hao phí nhiệt làm giá trị đo được lớn hơn 4 200."
       ],
       [
        "The computer learns from data, but we must check the result.",
        "Máy tính học từ dữ liệu, nhưng ta phải kiểm tra kết quả."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (28 phút)",
     "en": "Activity 3. Practice (28 min)"
    },
    "slide": [
     18,
     20
    ],
    "tiet": 2,
    "phut": 28,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng Q = mcΔT, c = Pτ/(mΔT) và hiệu suất vào bài tập; củng cố từ vựng tiếng Anh.",
     "en": "Use Q = mcΔT, c = Pτ/(mΔT) and efficiency in problems; practise the English words."
    },
    "noiDung": {
     "vi": "Hai câu trắc nghiệm (miếng đồng, ấm nhôm); đúng – sai về máy nước nóng năng lượng mặt trời; trò chơi hộp quà bí mật 7 hộp.",
     "en": "Two multiple-choice questions (copper block, aluminium kettle); true/false about a solar water heater; a 7-box mystery game."
    },
    "sanPham": {
     "vi": "Đáp án: 380 J/kg.K; 23 °C; Đ/S: S – Đ – S – Đ – Đ – S; điểm các đội.",
     "en": "Answers: 380 J/kg·K; 23 °C; F – T – F – T – T – F; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao 2 câu trắc nghiệm cá nhân (slide 18, 3 phút), đọc từng phát biểu đúng – sai, mỗi câu 20 giây (slide 19, 3 phút), tổ chức hộp quà theo 4 đội (slide 20, 4 phút).",
      "en": "T gives 2 multiple-choice questions to individual Ss (slide 18, 3 minutes), reads each true-or-false statement with 20 seconds for each (slide 19, 3 minutes) and runs the mystery-box game for 4 teams (slide 20, 4 minutes).",
      "noi": [
       [
        "Work on your own first, then check with your partner.",
        "Tự làm trước, sau đó so với bạn."
       ],
       [
        "True or false? You have twenty seconds.",
        "Đúng hay sai? Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh tự giải rồi so với bạn; các đội chọn hộp, thảo luận 10 giây và trả lời.",
      "en": "Ss solve the questions on their own and then compare with a partner; the teams choose a box, discuss for 10 seconds and answer.",
      "noi": [
       [
        "Choose a box. You have ten seconds to discuss.",
        "Chọn một hộp. Các em có mười giây thảo luận."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu đáp án và cách tính; đội trả lời bằng tiếng Anh được thưởng điểm.",
      "en": "Ss give their answers and their working; a team that answers in English gets bonus points.",
      "noi": [
       [
        "How did you get your answer? Show your working.",
        "Em tính ra đáp án thế nào? Trình bày cách tính."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên đổi g → kg, lít → kg; quên cộng nhiệt lượng của ấm; nhầm hiệu suất (nhân thay vì chia).",
      "en": "T corrects common mistakes: forgetting to change g to kg or litres to kg, forgetting the heat taken in by the kettle, and multiplying by the efficiency instead of dividing.",
      "noi": [
       [
        "Almost right – check your units. Change grams to kilograms.",
        "Gần đúng rồi – kiểm tra đơn vị. Đổi gam ra kilôgam."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (6 phút)",
     "en": "Activity 4. Application (6 min)"
    },
    "slide": [
     21,
     25
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Giải thích một số hiện tượng thực tế liên quan đến nhiệt lượng và sự thay đổi nhiệt độ. Hệ thống kiến thức và thuật ngữ; giao báo cáo thực hành số và bài AI về nhà.",
     "en": "Explain everyday situations about heat and temperature change. Sum up the knowledge and vocabulary; give the digital report and AI task as homework."
    },
    "noiDung": {
     "vi": "Bảng 4 ví dụ (làm mát động cơ, túi chườm, khí hậu ven biển, cát bãi biển); nhiệm vụ tìm thêm một ví dụ. Trò chơi ghép thẻ 10 cặp; phần Ghi nhớ; nhiệm vụ về nhà (báo cáo nhóm, bỏ từng điểm đo rồi khớp lại, chuẩn bị Bài 5).",
     "en": "Four examples (engine cooling, hot-water bottle, coastal climate, beach sand); find one more example. A 10-pair matching game; the Remember box; homework (group report, leave out one point at a time and refit, prepare Lesson 5)."
    },
    "sanPham": {
     "vi": "Ví dụ và lời giải thích 1 phút của học sinh. Kết quả ghép thẻ; học sinh ghi nhiệm vụ về nhà; báo cáo nhóm nộp trước buổi sau.",
     "en": "Each student's example and 1-minute explanation. Matching results; homework written down; group reports handed in before the next lesson."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng ví dụ, hỏi “Why is the sand hot at noon but cold at night?”; giao tìm thêm một ví dụ (slide 21, 3 phút). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 22, 2 phút), chiếu tổng kết (slide 23, 1 phút), giao nhiệm vụ về nhà (slide 24, 1 phút).",
      "en": "T shows the table of examples, asks “Why is the sand hot at noon but cold at night?” and asks Ss to find one more example (slide 21, 3 minutes). T runs the card-matching game as a quick vocabulary check (slide 22, 2 minutes), shows the summary (slide 23, 1 minute) and gives the homework (slide 24, 1 minute).",
      "noi": [
       [
        "Why is the sand hot at noon but cold at night?",
        "Vì sao cát nóng vào buổi trưa nhưng lạnh vào ban đêm?"
       ],
       [
        "Find one more example from your daily life.",
        "Tìm thêm một ví dụ trong đời sống."
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, liên hệ bãi biển Phú Quốc. Học sinh lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh; ghi nhiệm vụ.",
      "en": "Ss discuss in pairs and link the ideas to the beaches of Phu Quoc. Ss come to the board to match the cards and read the English terms aloud; they write down the homework.",
      "noi": [
       [
        "Discuss with your partner for one minute.",
        "Thảo luận với bạn trong một phút."
       ],
       [
        "Read the word aloud when you match it.",
        "Đọc to từ khi ghép thẻ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai, ba học sinh trình bày 1 phút, ưu tiên bằng tiếng Anh. Học sinh nhắc lại định nghĩa và công thức; trả lời lại câu hỏi khởi động.",
      "en": "Two or three Ss present for 1 minute each, in English if possible. Ss restate the definition and the formula and answer the warm-up question again.",
      "noi": [
       [
        "You can say it in Vietnamese first, then we'll try in English.",
        "Em có thể nói bằng tiếng Việt trước, rồi ta thử nói bằng tiếng Anh."
       ],
       [
        "What is specific heat capacity? Can you explain it in your own words?",
        "Nhiệt dung riêng là gì? Em giải thích bằng lời của mình được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chất có c lớn nóng lên và nguội đi chậm; nước được dùng làm mát, giữ nhiệt, điều hoà khí hậu. GV tổng kết, nhắc nộp báo cáo số trên tệp chung; chào lớp (slide 25).",
      "en": "T concludes: a substance with a large c heats up and cools down slowly; water is used for cooling, for keeping things warm and it moderates the climate. T sums up, reminds Ss to hand in the digital report in the shared file and says goodbye (slide 25).",
      "noi": [
       [
        "A substance with a large specific heat capacity heats up and cools down slowly.",
        "Chất có nhiệt dung riêng lớn nóng lên và nguội đi chậm."
       ],
       [
        "To sum up, today we have learnt that Q equals m c delta T.",
        "Tóm lại, hôm nay ta đã học Q = mcΔT."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây. Hẹn gặp lại."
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
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 4–5 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 4–5 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 4: specific heat capacity.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 4: Nhiệt dung riêng."
    ],
    [
     "Why does oil get hot faster than water? Why is the sea breeze cool in the afternoon?",
     "Vì sao dầu nóng nhanh hơn nước? Vì sao buổi chiều có gió biển mát?"
    ],
    [
     "We will learn one formula and then measure the specific heat capacity of water.",
     "Chúng ta học một công thức rồi đo nhiệt dung riêng của nước."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 20, please.",
     "Các em mở sách trang 20."
    ],
    [
     "Sit in your practical groups.",
     "Ngồi theo nhóm thực hành."
    ]
   ],
   "tu": [
    [
     "specific heat capacity",
     "/spəˈsɪfɪk hiːt kəˈpæsəti/",
     "nhiệt dung riêng"
    ],
    [
     "heat",
     "/hiːt/",
     "nhiệt lượng"
    ],
    [
     "measure",
     "/ˈmeʒə(r)/",
     "đo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 4, 5, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Khái niệm nhiệt dung riêng (Q = mcΔT, Bảng 4.1, Hoạt động 1–3) (slide 4–11). Tiết 2: II. Thực hành đo nhiệt dung riêng của nước, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố, tổng kết (slide 12–25; slide 15 “Góc thí nghiệm” là phần thêm, cần mạng). Nếu phòng thí nghiệm không đủ bộ: giáo viên làm biểu diễn, các nhóm xử lí số liệu (bảng của PPTVL 12). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, thực hành, luyện tập) và PPTVL 12 (dụng cụ, bảng số liệu, bài tập trả lời ngắn)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Mục tiêu · Objectives",
    "en": "Objectives"
   },
   "tieu": {
    "vi": "Sau bài học này, em sẽ…",
    "en": "After this lesson, you will…"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Kiến thức:** Nêu được định nghĩa nhiệt dung riêng.",
       "en": "**Knowledge:** State the definition of specific heat capacity."
      },
      {
       "vi": "**Kiến thức:** Thảo luận để thiết kế hoặc lựa chọn phương án, thực hiện phương án, đo được nhiệt dung riêng bằng dụng cụ thực hành.",
       "en": "**Knowledge:** Discuss, design or choose a plan, carry it out and measure specific heat capacity with practical apparatus."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức để làm bài tập và giải thích một số vấn đề thực tế liên quan đến nhiệt lượng và sự thay đổi nhiệt độ.",
       "en": "**Skills:** Use this knowledge to solve problems and explain everyday situations about heat and temperature change."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động nhận và thực hiện nhiệm vụ cá nhân/nhóm; trung thực, cẩn thận khi ghi kết quả thảo luận và số liệu thực hành.",
       "en": "**Attitudes:** Study hard and take on individual and group tasks; record discussions and practical data honestly and carefully."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Khái niệm nhiệt dung riêng · II. Thực hành đo nhiệt dung riêng của nước",
      "en": "Outline: I. Specific heat capacity · II. Practical: measuring the specific heat capacity of water"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we define specific heat capacity. Then we measure it for water.",
     "Trước hết, ta định nghĩa nhiệt dung riêng. Sau đó đo nhiệt dung riêng của nước."
    ]
   ],
   "hoiGV": [
    [
     "What do you need to measure in a practical?",
     "Trong bài thực hành, em cần đo những gì?",
     "Mass, temperature, time, power (khối lượng, nhiệt độ, thời gian, công suất)."
    ]
   ],
   "lenh": [
    [
     "Read after me, please.",
     "Các em đọc theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "definition",
     "/ˌdefɪˈnɪʃn/",
     "định nghĩa"
    ],
    [
     "practical",
     "/ˈpræktɪkl/",
     "bài thực hành"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực đặc thù – phẩm chất), chỉ rút gọn câu chữ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Năng lực số & AI trong bài",
    "en": "Digital skills & AI in this lesson"
   },
   "tieu": {
    "vi": "Năng lực số và trí tuệ nhân tạo (AI)",
    "en": "Digital competence and artificial intelligence (AI)"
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
      "vi": "Mục tiêu AI: nhận thức quy trình thu thập và xử lí dữ liệu thực nghiệm tự động trong thí nghiệm đo nhiệt lượng tương tự khâu huấn luyện mô hình trong AI.",
      "en": "AI goal: see that collecting and processing experimental data automatically is like training a model in AI."
     }
    }
   ],
   "giang": [
    [
     "Today we use digital tools to plan, record and report our practical.",
     "Hôm nay ta dùng công cụ số để lập kế hoạch, ghi số liệu và báo cáo thực hành."
    ],
    [
     "We will also fit a line to data. This is like training a simple AI model.",
     "Ta cũng khớp đường thẳng với dữ liệu. Việc này giống huấn luyện một mô hình AI đơn giản."
    ]
   ],
   "hoiGV": [
    [
     "What does an AI model learn from?",
     "Mô hình AI học từ đâu?",
     "From data (từ dữ liệu)."
    ]
   ],
   "tu": [
    [
     "curve fitting",
     "/kɜːv ˈfɪtɪŋ/",
     "khớp hàm, khớp đường cong"
    ],
    [
     "train a model",
     "/treɪn ə ˈmɒdl/",
     "huấn luyện mô hình"
    ],
    [
     "report",
     "/rɪˈpɔːt/",
     "báo cáo"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 16 (2.4, 1.3, 3.2) và slide 17 (NLc, NLd)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Từ vựng · Vocabulary",
    "en": "Vocabulary"
   },
   "tieu": {
    "vi": "Từ vựng của bài – đọc thầm cột “Dùng trong câu”",
    "en": "Key words of the lesson – read the “Word in context” column"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Từ khoá",
        "en": "Key word(s)"
       },
       {
        "vi": "Nghĩa",
        "en": "Meaning"
       },
       {
        "vi": "Dùng trong câu",
        "en": "Word in context"
       }
      ],
      "hang": [
       [
        "specific heat capacity",
        "nhiệt dung riêng",
        "The specific heat capacity of water is about 4 200 J/(kg·K)."
       ],
       [
        "mass",
        "khối lượng",
        "The mass of the water in the calorimeter is measured with an electronic balance."
       ],
       [
        "initial temperature",
        "nhiệt độ ban đầu",
        "We record the initial temperature of the water before we switch on the heater."
       ],
       [
        "power",
        "công suất",
        "The electrical heater has a constant power of 15 W."
       ],
       [
        "calorimeter",
        "bình nhiệt lượng kế",
        "A polystyrene lid is used on the calorimeter to reduce heat loss to the surroundings."
       ],
       [
        "proportional",
        "tỉ lệ thuận",
        "The temperature rise of the object is directly proportional to the thermal energy supplied."
       ],
       [
        "constant",
        "hằng số",
        "For a given substance, the ratio of the heat supplied to the product of mass and temperature change is a constant."
       ],
       [
        "graph",
        "đồ thị",
        "The student plotted a graph of temperature against time to analyse the heating process."
       ],
       [
        "gradient",
        "độ dốc / hệ số góc",
        "The specific heat capacity can be found from the gradient of the temperature–time graph."
       ],
       [
        "uncertainty",
        "sai số",
        "Random fluctuations during the experiment add to the overall uncertainty of the measurement."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Nhiệt lượng bằng khối lượng nhân nhiệt dung riêng nhân độ tăng nhiệt độ.”",
       "en": "Useful language: “The heat needed equals the mass times the specific heat capacity times the temperature rise.”"
      },
      {
       "vi": "Mẫu câu: “Nước nóng lên chậm hơn dầu vì nhiệt dung riêng của nước lớn hơn.”",
       "en": "Useful language: “Water heats up more slowly than oil because its specific heat capacity is larger.”"
      },
      {
       "vi": "Mẫu câu: “Nhiệt dung riêng của nước đo được là … jun trên kilôgam trên kelvin.”",
       "en": "Useful language: “Our measured specific heat capacity of water is … joules per kilogram per kelvin.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: specific heat capacity, calorimeter, gradient, uncertainty.",
     "Nghe và nhắc lại: specific heat capacity, calorimeter, gradient, uncertainty."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “nhiệt dung riêng”?",
     "Từ nào có nghĩa là “nhiệt dung riêng”?",
     "Specific heat capacity."
    ],
    [
     "What do we use to keep the water warm in the practical?",
     "Trong bài thực hành, ta dùng gì để giữ nhiệt cho nước?",
     "A calorimeter (bình nhiệt lượng kế)."
    ]
   ],
   "lenh": [
    [
     "Read the third column silently.",
     "Đọc thầm cột thứ ba."
    ],
    [
     "Listen and repeat after me.",
     "Nghe và nhắc lại theo thầy/cô."
    ],
    [
     "Keep this list on your desk.",
     "Để bảng từ này trên bàn."
    ]
   ],
   "tu": [
    [
     "calorimeter",
     "/ˌkæləˈrɪmɪtə(r)/",
     "bình nhiệt lượng kế"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "độ dốc, hệ số góc"
    ],
    [
     "uncertainty",
     "/ʌnˈsɜːtnti/",
     "sai số"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (calorimeter, gradient, uncertainty); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt bài (cả tiết thực hành); cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 22: specific heat capacity, calorimeter, gradient, uncertainty). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.4 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất; tài liệu dùng “gradient”, “uncertainty”, trong bài giảng còn gặp “slope” (hệ số góc, hàm SLOPE) và “percentage error” (sai số tỉ đối) – cả hai cách đều dùng được."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao cát nóng nhanh hơn nước biển?",
    "en": "Period 1 · Activity 1. Warm-up: why does sand heat up faster than sea water?"
   },
   "tieu": {
    "vi": "Dầu ăn hay nước nóng nhanh hơn?",
    "en": "Which gets hot faster: cooking oil or water?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Dùng hai đèn cồn như nhau đun hai cốc thuỷ tinh đựng **cùng khối lượng** dầu ăn và nước, trong cùng **1 phút**. Đo nhiệt độ hai chất lỏng.",
      "en": "Two identical spirit lamps heat two glass beakers with the **same mass** of cooking oil and of water, for the same **1 minute**. Measure the two temperatures."
     }
    },
    {
     "p": {
      "vi": "**Nhận xét:** nhiệt độ của dầu cao hơn nhiệt độ của nước. **Giải thích thế nào?**",
      "en": "**Observation:** the oil is hotter than the water. **How can we explain this?**"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai chất lỏng nhận nhiệt lượng như nhau. Dầu nóng lên nhiều hơn vì",
       "en": "Both liquids get the same heat. The oil gets hotter because"
      },
      "chon": [
       {
        "vi": "dầu có khối lượng lớn hơn.",
        "en": "the oil has a larger mass."
       },
       {
        "vi": "để tăng 1 °C, cùng khối lượng dầu cần ít nhiệt lượng hơn nước.",
        "en": "the same mass of oil needs less heat than water to warm up by 1 °C."
       },
       {
        "vi": "đèn đun dầu mạnh hơn.",
        "en": "the lamp under the oil is stronger."
       },
       {
        "vi": "dầu sôi ở nhiệt độ thấp hơn.",
        "en": "oil boils at a lower temperature."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Dầu và nước khác nhau về bản chất: dầu cần ít năng lượng nhiệt hơn để tăng 1 °C.",
       "en": "Oil and water are different substances: oil needs less heat to rise by 1 °C."
      }
     }
    }
   ],
   "giang": [
    [
     "We heat the same mass of oil and water for one minute.",
     "Ta đun cùng khối lượng dầu và nước trong một phút."
    ],
    [
     "The oil becomes hotter. But both got the same heat. Why?",
     "Dầu nóng hơn. Nhưng cả hai nhận nhiệt lượng như nhau. Vì sao?"
    ]
   ],
   "hoiGV": [
    [
     "In the kitchen, which heats up faster in a pan: oil or water?",
     "Trong bếp, chảo dầu hay nồi nước nóng nhanh hơn?",
     "Oil (dầu)."
    ]
   ],
   "lenh": [
    [
     "Make a guess with your partner.",
     "Đoán cùng bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "cooking oil",
     "/ˈkʊkɪŋ ɔɪl/",
     "dầu ăn"
    ],
    [
     "spirit lamp",
     "/ˈspɪrɪt læmp/",
     "đèn cồn"
    ],
    [
     "identical",
     "/aɪˈdentɪkl/",
     "giống hệt nhau"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Khởi động” (đun dầu ăn và nước 1 phút) và phần “Nhận xét – Giải thích”. Không dùng video: có thể làm nhanh với hai cốc nhỏ và hai đèn cồn nếu có, hoặc mô tả bằng lời. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút) trước phần khởi động; tiết 1 trước đó còn dư thời gian nên không phải cắt phút khởi động – tiết 1 từ 40 lên 44 phút, tiết 2 giữ 44 phút (slide 15 vẫn là phần thêm)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao cát nóng nhanh hơn nước biển?",
    "en": "Period 1 · Activity 1. Warm-up: why does sand heat up faster than sea water?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "WATER",
      "hang": [
       {
        "dap": "WATT",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị của công suất (kí hiệu W).",
         "en": "The unit of power (symbol W)."
        }
       },
       {
        "dap": "MASS",
        "vt": 1,
        "goiY": {
         "vi": "Khối lượng – đo bằng cân, đơn vị kg.",
         "en": "We measure it with a balance, in kg."
        }
       },
       {
        "dap": "TEMPERATURE",
        "vt": 0,
        "goiY": {
         "vi": "Nhiệt độ – đo bằng nhiệt kế.",
         "en": "We measure it with a thermometer."
        }
       },
       {
        "dap": "KELVIN",
        "vt": 1,
        "goiY": {
         "vi": "Đơn vị nhiệt độ trong hệ SI (Bài 3).",
         "en": "The SI unit of temperature (Lesson 3)."
        }
       },
       {
        "dap": "IRON",
        "vt": 1,
        "goiY": {
         "vi": "Kim loại kí hiệu Fe, dùng làm nồi, chảo.",
         "en": "The metal Fe, used for pots and pans."
        }
       }
      ],
      "loiKet": {
       "vi": "WATER – nước: chất có nhiệt dung riêng rất lớn (4 200 J/kg.K), hôm nay ta đo đại lượng này!",
       "en": "WATER – it has a very large specific heat capacity (4 200 J/kg·K). Today we measure it!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with five rows.",
     "Chơi ô chữ năm hàng nhé."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "WATER (nước)."
    ]
   ],
   "lenh": [
    [
     "Team three, choose a row.",
     "Đội ba chọn hàng."
    ]
   ],
   "tu": [
    [
     "watt",
     "/wɒt/",
     "oát (W)"
    ],
    [
     "mass",
     "/mæs/",
     "khối lượng"
    ],
    [
     "iron",
     "/ˈaɪən/",
     "sắt"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài. Các hàng là những đại lượng sẽ đo trong bài thực hành (công suất, khối lượng, nhiệt độ)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt dung riêng",
    "en": "Period 1 · Activity 2.1. Specific heat capacity"
   },
   "tieu": {
    "vi": "1. Nhiệt lượng cần cung cấp phụ thuộc vào gì?",
    "en": "1. What does the heat needed depend on?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Yếu tố",
        "en": "Factor"
       },
       {
        "vi": "Ví dụ trong đời sống",
        "en": "Everyday example"
       }
      ],
      "hang": [
       [
        {
         "vi": "Khối lượng của vật",
         "en": "The mass of the object"
        },
        {
         "vi": "Đun sôi 10 lít nước lâu hơn đun 1 lít nước.",
         "en": "Boiling 10 litres of water takes longer than boiling 1 litre."
        }
       ],
       [
        {
         "vi": "Độ tăng nhiệt độ",
         "en": "The temperature rise"
        },
        {
         "vi": "Đun cùng lượng nước tăng thêm 20 °C nhanh hơn tăng thêm 50 °C.",
         "en": "Warming the same water by 20 °C is quicker than by 50 °C."
        }
       ],
       [
        {
         "vi": "Chất làm vật",
         "en": "The substance"
        },
        {
         "vi": "Làm nóng miếng sắt và miếng nhôm cùng khối lượng mất thời gian khác nhau.",
         "en": "Heating the same mass of iron and of aluminium takes different times."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Nhiệt lượng cần cung cấp **tỉ lệ thuận** với khối lượng m và độ tăng nhiệt độ ΔT, và phụ thuộc vào chất làm vật.",
      "en": "The heat needed is **directly proportional** to the mass m and the temperature rise ΔT, and depends on the substance."
     }
    }
   ],
   "giang": [
    [
     "The heat we need depends on three things.",
     "Nhiệt lượng cần cung cấp phụ thuộc vào ba yếu tố."
    ],
    [
     "More mass needs more heat. A bigger temperature rise needs more heat.",
     "Khối lượng lớn hơn cần nhiều nhiệt hơn. Tăng nhiệt độ nhiều hơn cần nhiều nhiệt hơn."
    ],
    [
     "And different substances need different amounts of heat.",
     "Và các chất khác nhau cần nhiệt lượng khác nhau."
    ]
   ],
   "hoiGV": [
    [
     "Give one more example for each factor.",
     "Cho thêm một ví dụ cho mỗi yếu tố.",
     "e.g. a big pot of soup takes longer to heat (nồi canh to lâu sôi)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and find your own examples.",
     "Làm theo cặp và tìm ví dụ của riêng mình."
    ]
   ],
   "tu": [
    [
     "factor",
     "/ˈfæktə(r)/",
     "yếu tố"
    ],
    [
     "directly proportional",
     "/dəˈrektli prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "temperature rise",
     "/ˈtemprətʃə raɪz/",
     "độ tăng nhiệt độ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, “Các yếu tố ảnh hưởng đến nhiệt lượng cần cung cấp cho vật” và bảng ví dụ; PPTVL 12 cùng ba yếu tố, thêm ý “tỉ lệ thuận”."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt dung riêng",
    "en": "Period 1 · Activity 2.1. Specific heat capacity"
   },
   "tieu": {
    "vi": "2. Hệ thức Q = mcΔT. Định nghĩa nhiệt dung riêng",
    "en": "2. Q = mcΔT. Definition of specific heat capacity"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Q = mcΔT**",
         "en": "**Q = mcΔT**"
        }
       },
       {
        "ds": [
         {
          "vi": "Q (J): nhiệt lượng vật nhận vào (hoặc toả ra).",
          "en": "Q (J): the heat the object takes in (or gives out)."
         },
         {
          "vi": "m (kg): khối lượng của vật.",
          "en": "m (kg): the mass of the object."
         },
         {
          "vi": "c (J/kg.K): nhiệt dung riêng của chất làm vật.",
          "en": "c (J/kg·K): the specific heat capacity of the substance."
         },
         {
          "vi": "ΔT (K): độ tăng nhiệt độ (ΔT = Δt, có thể tính bằng °C).",
          "en": "ΔT (K): the temperature rise (ΔT = Δt, so °C also works)."
         }
        ]
       },
       {
        "p": {
         "vi": "**Định nghĩa:** Nhiệt dung riêng của một chất là nhiệt lượng cần cung cấp cho **1 kg** chất đó để nhiệt độ của nó tăng thêm **1 K** (1 °C). Kí hiệu **c**, đơn vị **J/kg.K**.",
         "en": "**Definition:** The specific heat capacity of a substance is the heat needed to raise the temperature of **1 kg** of it by **1 K** (1 °C). Symbol **c**, unit **J/kg·K**."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Chất (Bảng 4.1)",
           "en": "Substance (Table 4.1)"
          },
          {
           "vi": "c (J/kg.K)",
           "en": "c (J/kg·K)"
          }
         ],
         "hang": [
          [
           {
            "vi": "Nước",
            "en": "Water"
           },
           {
            "vi": "4 200",
            "en": "4 200"
           }
          ],
          [
           {
            "vi": "Nước đá",
            "en": "Ice"
           },
           {
            "vi": "2 100",
            "en": "2 100"
           }
          ],
          [
           {
            "vi": "Không khí",
            "en": "Air"
           },
           {
            "vi": "1 000",
            "en": "1 000"
           }
          ],
          [
           {
            "vi": "Thuỷ tinh",
            "en": "Glass"
           },
           {
            "vi": "840",
            "en": "840"
           }
          ],
          [
           {
            "vi": "Đất",
            "en": "Soil"
           },
           {
            "vi": "800",
            "en": "800"
           }
          ],
          [
           {
            "vi": "Sắt",
            "en": "Iron"
           },
           {
            "vi": "440",
            "en": "440"
           }
          ],
          [
           {
            "vi": "Đồng",
            "en": "Copper"
           },
           {
            "vi": "380",
            "en": "380"
           }
          ],
          [
           {
            "vi": "Thuỷ ngân",
            "en": "Mercury"
           },
           {
            "vi": "140",
            "en": "140"
           }
          ],
          [
           {
            "vi": "Chì",
            "en": "Lead"
           },
           {
            "vi": "130",
            "en": "130"
           }
          ]
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Heat equals mass times specific heat capacity times temperature rise.",
     "Nhiệt lượng bằng khối lượng nhân nhiệt dung riêng nhân độ tăng nhiệt độ."
    ],
    [
     "Specific heat capacity is the heat needed to warm one kilogram by one kelvin.",
     "Nhiệt dung riêng là nhiệt lượng cần để làm 1 kg chất nóng thêm 1 K."
    ],
    [
     "Water has a very large value: 4 200 joules per kilogram per kelvin.",
     "Nước có giá trị rất lớn: 4 200 J/kg.K."
    ]
   ],
   "hoiGV": [
    [
     "What does “c of copper is 380 J/kg·K” mean?",
     "“c của đồng là 380 J/kg.K” nghĩa là gì?",
     "1 kg of copper needs 380 J to warm up by 1 K (1 kg đồng cần 380 J để nóng thêm 1 K)."
    ],
    [
     "Which substance in the table heats up most easily?",
     "Chất nào trong bảng dễ nóng lên nhất?",
     "Lead, it has the smallest c (chì, c nhỏ nhất)."
    ]
   ],
   "lenh": [
    [
     "Copy the formula and the definition.",
     "Chép công thức và định nghĩa."
    ]
   ],
   "tu": [
    [
     "per kilogram per kelvin",
     "/pə ˈkɪləɡræm pə ˈkelvɪn/",
     "trên kilôgam trên kelvin"
    ],
    [
     "copper",
     "/ˈkɒpə(r)/",
     "đồng"
    ],
    [
     "lead",
     "/led/",
     "chì"
    ],
    [
     "soil",
     "/sɔɪl/",
     "đất"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Ghi nhớ” (Q = mcΔT), “Định nghĩa nhiệt dung riêng” và “Bảng 4.1. Giá trị gần đúng nhiệt dung riêng của một số chất” (số liệu khớp giá trị thường dùng). Đọc đơn vị tiếng Anh: “joules per kilogram per kelvin”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt dung riêng",
    "en": "Period 1 · Activity 2.1. Specific heat capacity"
   },
   "tieu": {
    "vi": "Phiếu học tập (thảo luận cặp đôi)",
    "en": "Worksheet (pair work)"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Nhiệt lượng cần cung cấp cho vật để làm tăng nhiệt độ của nó **không** phụ thuộc vào",
       "en": "1. The heat needed to warm an object does **not** depend on"
      },
      "chon": [
       {
        "vi": "khối lượng của vật.",
        "en": "its mass."
       },
       {
        "vi": "độ tăng nhiệt độ của vật.",
        "en": "its temperature rise."
       },
       {
        "vi": "tính chất của chất làm vật.",
        "en": "the substance it is made of."
       },
       {
        "vi": "kích thước ban đầu của vật.",
        "en": "its starting size."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Q = mcΔT chỉ phụ thuộc m, c (chất) và ΔT.",
       "en": "Q = mcΔT depends only on m, c (the substance) and ΔT."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Một thùng đựng 20 lít nước ở 20 °C (khối lượng riêng 1 000 kg/m³, c = 4 200 J/kg.K). Nhiệt lượng để nước tăng lên 70 °C là",
       "en": "2. A tank holds 20 litres of water at 20 °C (density 1 000 kg/m³, c = 4 200 J/kg·K). The heat needed to warm it to 70 °C is"
      },
      "chon": [
       {
        "vi": "294 kJ.",
        "en": "294 kJ."
       },
       {
        "vi": "4 200 kJ.",
        "en": "4 200 kJ."
       },
       {
        "vi": "5 880 kJ.",
        "en": "5 880 kJ."
       },
       {
        "vi": "1 680 kJ.",
        "en": "1 680 kJ."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "m = 20 kg; Q = 20 · 4 200 · (70 − 20) = 4 200 000 J = 4 200 kJ.",
       "en": "m = 20 kg; Q = 20 × 4 200 × (70 − 20) = 4 200 000 J = 4 200 kJ."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. c(nước) = 4 200 J/kg.K, c(nước đá) = 2 100 J/kg.K. Phát biểu nào **không đúng**?",
       "en": "3. c(water) = 4 200 J/kg·K, c(ice) = 2 100 J/kg·K. Which statement is **not correct**?"
      },
      "chon": [
       {
        "vi": "Để 1 kg nước tăng thêm 1 °C cần 4 200 J.",
        "en": "1 kg of water needs 4 200 J to warm by 1 °C."
       },
       {
        "vi": "Để 1 kg nước đá tăng thêm 1 °C cần 2 100 J.",
        "en": "1 kg of ice needs 2 100 J to warm by 1 °C."
       },
       {
        "vi": "Cùng khối lượng, nhận cùng nhiệt lượng thì độ tăng nhiệt độ của nước đá và nước như nhau.",
        "en": "For the same mass and the same heat, ice and water warm up by the same amount."
       },
       {
        "vi": "Cùng nhiệt lượng, cùng độ tăng nhiệt độ thì khối lượng nước đá gấp đôi khối lượng nước.",
        "en": "For the same heat and the same temperature rise, the mass of ice is twice the mass of water."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Cùng m, cùng Q: ΔT tỉ lệ nghịch với c → nước đá tăng nhiệt độ gấp đôi nước.",
       "en": "Same m and Q: ΔT is inversely proportional to c → the ice warms up twice as much."
      }
     }
    }
   ],
   "giang": [
    [
     "Discuss with your partner and choose the best answer.",
     "Thảo luận với bạn và chọn đáp án đúng nhất."
    ],
    [
     "Show your working for question two.",
     "Trình bày cách tính câu 2."
    ]
   ],
   "hoiGV": [
    [
     "In question 2, why is the mass 20 kg?",
     "Câu 2, vì sao khối lượng là 20 kg?",
     "20 L = 0.02 m³; m = 1 000 × 0.02 = 20 kg."
    ]
   ],
   "lenh": [
    [
     "You have three minutes.",
     "Các em có ba phút."
    ]
   ],
   "tu": [
    [
     "worksheet",
     "/ˈwɜːkʃiːt/",
     "phiếu học tập"
    ],
    [
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "inversely proportional",
     "/ˌɪnvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Phiếu học tập” (đọc mục I SGK tr.20), câu 1, 3, 4; câu 2 của phiếu (chọn hệ thức) bị mất công thức khi đọc → đã thay bằng slide 8. Đáp án đã kiểm tra lại."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt dung riêng",
    "en": "Period 1 · Activity 2.1. Specific heat capacity"
   },
   "tieu": {
    "vi": "Hoạt động 1, 2 (SGK): giải thích hiện tượng",
    "en": "Activities 1 and 2 (textbook): explain"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Hoạt động 1:** Nhiệt dung riêng của nước lớn gấp hơn hai lần của dầu. Tại sao bộ tản nhiệt của **máy biến thế** dùng **dầu**, còn bộ tản nhiệt của **động cơ nhiệt** dùng **nước**?",
         "en": "**Activity 1:** Water's specific heat capacity is more than twice that of oil. Why does a **transformer** use **oil** for cooling, while an **engine** uses **water**?"
        }
       },
       {
        "ds": [
         {
          "vi": "Máy biến thế có điện áp cao: dầu là **chất cách điện**, vừa giải nhiệt vừa dập hồ quang điện, chống ăn mòn kim loại.",
          "en": "A transformer has high voltage: oil is an **electrical insulator**; it cools, stops electric arcs and protects the metal from corrosion."
         },
         {
          "vi": "Động cơ nhiệt không cần cách điện: nước có c lớn, hấp thụ nhiều nhiệt mà nhiệt độ tăng ít, lại rẻ, dễ kiếm.",
          "en": "An engine does not need insulation: water has a large c, so it takes in a lot of heat with a small temperature rise; it is also cheap and easy to find."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Hoạt động 2:** Dựa vào Bảng 4.1, giải thích vì sao ban ngày có gió mát thổi từ biển vào đất liền, ban đêm có gió thổi từ đất liền ra biển.",
         "en": "**Activity 2:** Use Table 4.1 to explain why in the daytime a cool breeze blows from the sea to the land, and at night the wind blows from the land to the sea."
        }
       },
       {
        "hinh": "vl12-bai04/gio-bien-gio-dat.svg",
        "w": 800,
        "h": 360,
        "alt": "Hai hình: ban ngày đất liền nóng hơn, không khí nóng bốc lên, gió biển thổi từ biển vào đất liền; ban đêm đất liền nguội hơn, gió đất thổi từ đất liền ra biển",
        "chu": {
         "vi": "Ban ngày: gió biển; ban đêm: gió đất (sơ đồ minh hoạ).",
         "en": "Day: sea breeze; night: land breeze (diagram)."
        }
       },
       {
        "ds": [
         {
          "vi": "c(đất) ≈ 800 J/kg.K, nhỏ hơn c(nước) khoảng 5 lần → ban ngày đất nóng nhanh hơn biển → không khí trên đất liền nóng hơn, nhẹ hơn, bốc lên, áp suất nhỏ hơn → gió thổi từ biển vào.",
          "en": "c(soil) ≈ 800 J/kg·K, about 5 times smaller than c(water) → in the day the land warms up faster than the sea → the air over the land is warmer, lighter and rises, with lower pressure → the wind blows in from the sea."
         },
         {
          "vi": "Ban đêm đất nguội nhanh hơn biển → ngược lại, gió thổi từ đất liền ra biển.",
          "en": "At night the land cools faster than the sea → the opposite: the wind blows from the land to the sea."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Oil does not conduct electricity, so it is safe in a transformer.",
     "Dầu không dẫn điện nên an toàn trong máy biến thế."
    ],
    [
     "Soil heats up and cools down faster than sea water because its specific heat capacity is smaller.",
     "Đất nóng lên và nguội đi nhanh hơn nước biển vì nhiệt dung riêng nhỏ hơn."
    ],
    [
     "That is why we have a sea breeze in the day and a land breeze at night.",
     "Vì thế ban ngày có gió biển, ban đêm có gió đất."
    ]
   ],
   "hoiGV": [
    [
     "Living on Phu Quoc island, when do you feel the sea breeze most?",
     "Sống ở đảo Phú Quốc, khi nào em thấy gió biển rõ nhất?",
     "On sunny afternoons (buổi chiều nắng)."
    ],
    [
     "Why not use water in a transformer?",
     "Vì sao không dùng nước trong máy biến thế?",
     "Ordinary water conducts electricity – dangerous (nước thường dẫn điện, nguy hiểm)."
    ]
   ],
   "lenh": [
    [
     "Groups 1 and 2 explain activity 1; groups 3 and 4 explain activity 2.",
     "Nhóm 1, 2 giải thích hoạt động 1; nhóm 3, 4 giải thích hoạt động 2."
    ]
   ],
   "tu": [
    [
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến thế"
    ],
    [
     "insulator",
     "/ˈɪnsjuleɪtə(r)/",
     "chất cách điện"
    ],
    [
     "sea breeze",
     "/siː briːz/",
     "gió biển"
    ],
    [
     "land breeze",
     "/lænd briːz/",
     "gió đất"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Hoạt động 1 (SGK tr.21)” (sơ đồ tản nhiệt máy biến thế – động cơ nhiệt) và “Hoạt động 2 (SGK tr.21)” kèm giải thích. Liên hệ địa phương Phú Quốc: gió biển – gió đất."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt dung riêng",
    "en": "Period 1 · Activity 2.1. Specific heat capacity"
   },
   "tieu": {
    "vi": "Hoạt động 3 (SGK): tính nhiệt lượng và thời gian đun",
    "en": "Activity 3 (textbook): heat and heating time"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một thùng đựng 20 lít nước ở 20 °C (khối lượng riêng 1 000 kg/m³). a) Tính nhiệt lượng để nước tăng lên 70 °C. b) Dùng thiết bị điện công suất 2,5 kW, chỉ 80% điện năng dùng làm nóng nước. Tính thời gian đun.",
      "en": "A tank holds 20 litres of water at 20 °C (density 1 000 kg/m³). a) Find the heat needed to warm it to 70 °C. b) A 2.5 kW electric heater is used, and only 80% of the electrical energy heats the water. Find the heating time."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Bước",
        "en": "Step"
       },
       {
        "vi": "Lời giải",
        "en": "Solution"
       }
      ],
      "hang": [
       [
        {
         "vi": "a)",
         "en": "a)"
        },
        {
         "vi": "m = 20 kg; Q = mcΔT = 20 · 4 200 · (70 − 20) = **4,2·10⁶ J**",
         "en": "m = 20 kg; Q = mcΔT = 20 × 4 200 × (70 − 20) = **4.2×10⁶ J**"
        }
       ],
       [
        {
         "vi": "b) Điện năng cần",
         "en": "b) Electrical energy"
        },
        {
         "vi": "A = Q / 0,8 = 4,2·10⁶ / 0,8 = 5,25·10⁶ J",
         "en": "E = Q / 0.8 = 4.2×10⁶ / 0.8 = 5.25×10⁶ J"
        }
       ],
       [
        {
         "vi": "Thời gian",
         "en": "Time"
        },
        {
         "vi": "τ = A / P = 5,25·10⁶ / 2 500 = **2 100 s = 35 phút**",
         "en": "τ = E / P = 5.25×10⁶ / 2 500 = **2 100 s = 35 minutes**"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một miếng đồng 500 g ở 137 °C toả ra môi trường nhiệt lượng 19 kJ (c = 380 J/kg.K). Nhiệt độ lúc sau của nó là",
       "en": "A 500 g piece of copper at 137 °C gives out 19 kJ of heat (c = 380 J/kg·K). Its final temperature is"
      },
      "chon": [
       {
        "vi": "100 °C.",
        "en": "100 °C."
       },
       {
        "vi": "37 °C.",
        "en": "37 °C."
       },
       {
        "vi": "47 °C.",
        "en": "47 °C."
       },
       {
        "vi": "27 °C.",
        "en": "27 °C."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "ΔT = Q/(mc) = 19 000/(0,5 · 380) = 100 °C → t = 137 − 100 = 37 °C.",
       "en": "ΔT = Q/(mc) = 19 000/(0.5 × 380) = 100 °C → t = 137 − 100 = 37 °C."
      }
     }
    }
   ],
   "giang": [
    [
     "First change litres to kilograms: 20 litres of water is 20 kilograms.",
     "Trước hết đổi lít ra kilôgam: 20 lít nước là 20 kg."
    ],
    [
     "Only 80 per cent of the energy heats the water, so we divide by 0.8.",
     "Chỉ 80% năng lượng làm nóng nước, nên ta chia cho 0,8."
    ],
    [
     "Time equals energy divided by power.",
     "Thời gian bằng năng lượng chia công suất."
    ]
   ],
   "hoiGV": [
    [
     "Where does the other 20 per cent of the energy go?",
     "20% năng lượng còn lại đi đâu?",
     "It heats the tank and the air (làm nóng thùng và không khí)."
    ],
    [
     "In the copper problem, what is the temperature drop?",
     "Bài miếng đồng, nhiệt độ giảm bao nhiêu?",
     "100 °C."
    ]
   ],
   "lenh": [
    [
     "One student solves part a, another solves part b on the board.",
     "Một em giải câu a, một em giải câu b trên bảng."
    ]
   ],
   "tu": [
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ],
    [
     "electrical energy",
     "/ɪˈlektrɪkl ˈenədʒi/",
     "điện năng"
    ],
    [
     "power",
     "/ˈpaʊə(r)/",
     "công suất"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Hoạt động 3 (SGK tr.21)” – phần b bị mất công thức khi đọc, đã giải lại: 5,25·10⁶ J; 2 100 s = 35 phút. Câu trắc nghiệm theo PPTVL 12 (trả lời ngắn câu 2), đã tính lại: 37 °C. Dùng kí hiệu τ cho thời gian để khỏi nhầm với t (nhiệt độ) như SGK."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hành đo nhiệt dung riêng của nước",
    "en": "Period 1 · Activity 2.2. Practical: measuring the specific heat capacity of water"
   },
   "tieu": {
    "vi": "II. Thực hành đo nhiệt dung riêng của nước – chuẩn bị",
    "en": "II. Practical: measuring the specific heat capacity of water – preparation"
   },
   "khoi": [
    {
     "hinh": "vl12-bai04/bo-tri-thi-nghiem.svg",
     "w": 800,
     "h": 380,
     "alt": "Sơ đồ: biến thế nguồn nối oát kế có đo thời gian, nối dây điện trở trong nhiệt lượng kế chứa nước; nhiệt kế điện tử cắm vào nhiệt lượng kế; que khuấy; cân điện tử",
     "chu": {
      "vi": "Dụng cụ: (1) biến thế nguồn, (2) oát kế có đo thời gian, (3) nhiệt kế điện tử/cảm biến, (4) nhiệt lượng kế có dây điện trở, (5) cân điện tử, dây nối.",
      "en": "Apparatus: (1) power supply, (2) wattmeter with timer, (3) electronic thermometer or sensor, (4) calorimeter with a heating wire, (5) electronic balance, leads."
     }
    },
    {
     "ds": [
      {
       "vi": "**Phương án:** từ Q = mcΔT → c = Q/(mΔT). Cần đo: m (cân), nhiệt độ đầu và sau (nhiệt kế), Q.",
       "en": "**Plan:** from Q = mcΔT → c = Q/(mΔT). We measure: m (balance), the start and later temperatures (thermometer), and Q."
      },
      {
       "vi": "Nước nhận nhiệt từ **dây điện trở** có dòng điện chạy qua; Q bằng **điện năng** cung cấp: Q = P·τ (P đọc trên oát kế, τ là thời gian đun).",
       "en": "The water gets heat from the **heating wire** carrying a current; Q equals the **electrical energy** supplied: Q = P·τ (P from the wattmeter, τ is the heating time)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Our aim is to measure the specific heat capacity of water.",
     "Mục đích là đo nhiệt dung riêng của nước."
    ],
    [
     "The heating wire gives energy to the water. The wattmeter tells us the power.",
     "Dây điện trở cung cấp năng lượng cho nước. Oát kế cho biết công suất."
    ],
    [
     "Heat equals power times time.",
     "Nhiệt lượng bằng công suất nhân thời gian."
    ]
   ],
   "hoiGV": [
    [
     "Which quantities must we measure?",
     "Cần đo những đại lượng nào?",
     "Mass, temperatures, power and time (khối lượng, nhiệt độ, công suất, thời gian)."
    ],
    [
     "Why does the calorimeter have a foam cover?",
     "Vì sao nhiệt lượng kế có vỏ xốp?",
     "To reduce heat loss to the air (giảm hao phí nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Each group checks its apparatus against the list.",
     "Mỗi nhóm kiểm tra dụng cụ theo danh sách."
    ]
   ],
   "tu": [
    [
     "calorimeter",
     "/ˌkæləˈrɪmɪtə(r)/",
     "nhiệt lượng kế"
    ],
    [
     "wattmeter",
     "/ˈwɒtmiːtə(r)/",
     "oát kế"
    ],
    [
     "heating wire",
     "/ˈhiːtɪŋ waɪə(r)/",
     "dây điện trở (đốt nóng)"
    ],
    [
     "balance",
     "/ˈbæləns/",
     "cân"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, mục II “1. Mục đích – 2. Dụng cụ – 3. Thiết kế phương án (Hoạt động SGK tr.21)” (chia lớp 6–8 nhóm) và danh mục dụng cụ của PPTVL 12. Sơ đồ vẽ lại, số trên màn hình chỉ minh hoạ."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hành đo nhiệt dung riêng của nước",
    "en": "Period 1 · Activity 2.2. Practical: measuring the specific heat capacity of water"
   },
   "tieu": {
    "vi": "Tiến hành thí nghiệm",
    "en": "Method"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đổ nước vào nhiệt lượng kế sao cho dây điện trở chìm hoàn toàn; xác định khối lượng nước.",
       "en": "Pour water into the calorimeter until the heating wire is fully covered; find the mass of the water."
      },
      {
       "vi": "Cắm đầu đo của nhiệt kế vào nhiệt lượng kế.",
       "en": "Put the thermometer probe into the calorimeter."
      },
      {
       "vi": "Nối oát kế với nhiệt lượng kế và nguồn điện.",
       "en": "Connect the wattmeter to the calorimeter and the power supply."
      },
      {
       "vi": "Bật nguồn điện.",
       "en": "Switch on the power."
      },
      {
       "vi": "Khuấy liên tục cho nước nóng đều. Cứ sau 1 phút, đọc công suất trên oát kế và nhiệt độ trên nhiệt kế, ghi vào bảng.",
       "en": "Stir all the time so the water heats evenly. Every minute, read the power and the temperature and record them."
      },
      {
       "vi": "Tắt nguồn điện.",
       "en": "Switch off the power."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "τ (s)",
        "en": "τ (s)"
       },
       {
        "vi": "60",
        "en": "60"
       },
       {
        "vi": "120",
        "en": "120"
       },
       {
        "vi": "180",
        "en": "180"
       },
       {
        "vi": "…",
        "en": "…"
       }
      ],
      "hang": [
       [
        {
         "vi": "t (°C)",
         "en": "t (°C)"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "P (W)",
         "en": "P (W)"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**An toàn:** dùng nguồn điện áp thấp theo hướng dẫn; không bật nguồn khi dây điện trở chưa ngập nước; không chạm tay ướt vào ổ điện.",
      "en": "**Safety:** use a low-voltage supply as instructed; never switch on before the wire is under water; never touch sockets with wet hands."
     }
    }
   ],
   "giang": [
    [
     "Follow the six steps. Stir all the time.",
     "Làm theo sáu bước. Khuấy liên tục."
    ],
    [
     "Every minute, read the power and the temperature.",
     "Mỗi phút, đọc công suất và nhiệt độ."
    ],
    [
     "Never switch on the power before the wire is under water.",
     "Không bao giờ bật nguồn khi dây điện trở chưa ngập nước."
    ]
   ],
   "hoiGV": [
    [
     "Why must we stir the water?",
     "Vì sao phải khuấy nước?",
     "So the temperature is the same everywhere (để nhiệt độ đều)."
    ]
   ],
   "lenh": [
    [
     "One student reads, one student writes, one student stirs.",
     "Một bạn đọc số, một bạn ghi, một bạn khuấy."
    ],
    [
     "Switch off the power when you finish.",
     "Tắt nguồn khi làm xong."
    ]
   ],
   "tu": [
    [
     "stir",
     "/stɜː(r)/",
     "khuấy"
    ],
    [
     "switch on",
     "/swɪtʃ ɒn/",
     "bật"
    ],
    [
     "switch off",
     "/swɪtʃ ɒf/",
     "tắt"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “4. Tiến hành thí nghiệm” (bước 1–6) và PPTVL 12 (mẫu bảng τ – t – P). KGV có “Video tham khảo” → bỏ. Phân công vai trong nhóm để rèn trách nhiệm và trung thực khi ghi số liệu."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Xử lí kết quả: đồ thị t – τ",
    "en": "Results: the t – τ graph"
   },
   "khoi": [
    {
     "hinh": "vl12-bai04/do-thi.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị nhiệt độ t theo thời gian τ: các điểm đo nằm gần một đường thẳng đi lên; hai điểm M (100 s; 26 °C) và N (400 s; 33 °C) trên đường thẳng",
     "chu": {
      "vi": "Vẽ đường thẳng đi gần nhất các điểm thực nghiệm; chọn hai điểm M, N trên đường thẳng (theo KGV; các chấm đo là minh hoạ).",
      "en": "Draw the straight line closest to the points; choose two points M and N on the line (from the KGV slides; the dots are only an illustration)."
     }
    },
    {
     "p": {
      "vi": "Từ M đến N: Q = P·(τN − τM) = m·c·(tN − tM) → **c = P·(τN − τM) / [m·(tN − tM)]**, với τN − τM = 300 s, tN − tM = 7 °C.",
      "en": "From M to N: Q = P·(τN − τM) = m·c·(tN − tM) → **c = P·(τN − τM) / [m·(tN − tM)]**, with τN − τM = 300 s and tN − tM = 7 °C."
     }
    },
    {
     "p": {
      "vi": "Kết quả tham khảo (KGV): khoảng **4 440 J/kg.K**, lệch 240 J/kg.K so với 4 200 J/kg.K (≈ 5,7%). Nguyên nhân: một phần điện năng làm nóng bình, dây, que khuấy và toả ra không khí → nhiệt lượng nước thực nhận nhỏ hơn P·τ → c đo được lớn hơn.",
      "en": "Reference result (KGV): about **4 440 J/kg·K**, 240 J/kg·K above 4 200 J/kg·K (≈ 5.7%). Reason: some electrical energy heats the container, the wire and the stirrer, and escapes to the air → the water gets less than P·τ → the measured c is too big."
     }
    }
   ],
   "giang": [
    [
     "Plot temperature against time. The points lie close to a straight line.",
     "Vẽ nhiệt độ theo thời gian. Các điểm nằm gần một đường thẳng."
    ],
    [
     "Choose two points on the line, not two data points.",
     "Chọn hai điểm trên đường thẳng, không chọn hai điểm đo."
    ],
    [
     "Our result is a little bigger than 4 200 because some heat is lost.",
     "Kết quả hơi lớn hơn 4 200 vì có hao phí nhiệt."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use the line, not just two readings?",
     "Vì sao dùng đường thẳng chứ không chỉ hai số đo?",
     "The line uses all the data and reduces random errors (dùng mọi số liệu, giảm sai số ngẫu nhiên)."
    ],
    [
     "How can we reduce heat loss?",
     "Làm sao giảm hao phí nhiệt?",
     "Use a lid and foam cover, stir, do not heat too long (đậy nắp, vỏ xốp, không đun quá lâu)."
    ]
   ],
   "lenh": [
    [
     "Plot your own graph on graph paper or in a spreadsheet.",
     "Vẽ đồ thị của nhóm trên giấy kẻ ô hoặc trong bảng tính."
    ]
   ],
   "tu": [
    [
     "plot",
     "/plɒt/",
     "vẽ (đồ thị)"
    ],
    [
     "best-fit line",
     "/best fɪt laɪn/",
     "đường thẳng khớp nhất"
    ],
    [
     "heat loss",
     "/hiːt lɒs/",
     "hao phí nhiệt"
    ],
    [
     "percentage error",
     "/pəˈsentɪdʒ ˈerə(r)/",
     "sai số tỉ đối (%)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ. — Theo PowerPoint KGV, “5. Kết quả thí nghiệm – Hoạt động (SGK tr.22)”: τM = 100 s, tM = 26 °C; τN = 400 s, tN = 33 °C; sai khác 240 (khoảng 5,7%). PowerPoint mất công suất P và khối lượng m của ví dụ → bài giảng không ghi P, m; học sinh thay số của nhóm mình. Đã kiểm tra: 240/4 200 ≈ 5,7%."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Nước và dầu nóng lên khác nhau: mô phỏng và thí nghiệm thật đo c của nước",
    "en": "Water and oil warm up differently: a simulation and a real practical to measure c of water"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đun nước đá đến hoá hơi (mô phỏng của Góc Lý Tin)",
          "en": "Heating ice until it boils (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-chuyen-the.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm thật: đo nhiệt dung riêng của nước bằng dây đun",
          "en": "A real practical: measuring the specific heat capacity of water with a heater"
         },
         "yt": "ia0QATYc5jk",
         "nguon": "YouTube – kênh vt.physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Specific Heat Capacity of Water - Physics Experiment”, tác giả vt.physics",
         "ds": [
          {
           "vi": "Trước khi xem: kể tên các đại lượng cần đo (m, nhiệt độ đầu – sau, năng lượng điện cung cấp, thời gian).",
           "en": "Before watching: name the quantities to measure (m, start and final temperatures, electrical energy supplied, time)."
          },
          {
           "vi": "Khi xem: so sánh dụng cụ trong video với bộ dụng cụ ở slide 12 (oát kế ↔ jun kế hoặc vôn kế + ampe kế).",
           "en": "While watching: compare the apparatus with slide 12 (wattmeter ↔ joulemeter or voltmeter + ammeter)."
          },
          {
           "vi": "Sau khi xem: tính c bằng c = Q/(mΔT) với số liệu đọc được; vì sao kết quả thường lớn hơn 4 200 J/kg.K?",
           "en": "After watching: find c = Q/(mΔT) from the readings; why is the result usually larger than 4 200 J/kg·K?"
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm thật: đo nhiệt dung riêng của nước bằng dây đun",
          "en": "Góc Lý Tin Real experiments: A real practical: measuring the specific heat capacity of water with a heater"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/ia0QATYc5jk",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video ia0QATYc5jk có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First, let's heat water and olive oil in a simulation.",
     "Trước hết, ta đun nước và dầu ô liu trong một mô phỏng."
    ],
    [
     "The two burners give the same heat. Watch the thermometers.",
     "Hai bếp cung cấp nhiệt như nhau. Quan sát các nhiệt kế."
    ],
    [
     "Then we watch a real practical. Look at how they measure the energy and the temperature.",
     "Sau đó xem một thí nghiệm thật. Chú ý cách đo năng lượng và nhiệt độ."
    ],
    [
     "Some energy is lost to the surroundings, so the measured value is often too big.",
     "Một phần năng lượng hao phí ra môi trường nên giá trị đo được thường lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "Which liquid warms up faster in the simulation? Why?",
     "Trong mô phỏng chất lỏng nào nóng nhanh hơn? Vì sao?",
     "The olive oil: its specific heat capacity is smaller (dầu ô liu, vì c nhỏ hơn)."
    ],
    [
     "In the video, what instrument measures the energy supplied?",
     "Trong video, dụng cụ nào đo năng lượng cung cấp?",
     "A joulemeter, or a voltmeter and an ammeter with a stopwatch: E = U·I·τ (jun kế, hoặc vôn kế + ampe kế + đồng hồ: A = U·I·τ)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Copy the readings from the video into your table.",
     "Chép số liệu đọc được trong video vào bảng."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "olive oil",
     "/ˈɒlɪv ɔɪl/",
     "dầu ô liu"
    ],
    [
     "joulemeter",
     "/ˈdʒuːlmiːtə(r)/",
     "jun kế (công tơ đo năng lượng)"
    ],
    [
     "surroundings",
     "/səˈraʊndɪŋz/",
     "môi trường xung quanh"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để học sinh thấy hiện tượng trước rồi đối chiếu với thực hành SGK (Phụ lục I: đo được nhiệt dung riêng bằng dụng cụ thực hành). Cần mạng: mô phỏng PhET nhúng ngay trên slide hoặc mở tab mới; video mở trên slide. Không có mạng: bỏ qua, dùng sơ đồ slide 12 và đồ thị slide 14. Video tiếng Anh, dùng jun kế (joulemeter) thay cho oát kế: nhắc học sinh năng lượng điện A = P·τ = U·I·τ. Thầy nên xem trước video để chọn đoạn (bd/kt) cho vừa giờ. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Hoạt động số: cùng thiết kế và viết báo cáo thực hành",
    "en": "Digital task: plan and write the practical report together"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**2.4.NC1a – Hợp tác:** mỗi nhóm mở một bảng Padlet hoặc một tệp Google Slides chung; mỗi bạn một việc: phương án, số liệu, đồ thị, nhận xét sai số.",
       "en": "**2.4.NC1a – Collaborate:** each group opens a shared Padlet board or Google Slides file; each member has a job: plan, data, graph, error comment."
      },
      {
       "vi": "**1.3.NC1a – Quản lí dữ liệu:** nhập bảng τ – t – P vào bảng tính; tính c và sai số tỉ đối δ = |c − 4 200| / 4 200 · 100%.",
       "en": "**1.3.NC1a – Manage data:** enter the τ – t – P table in a spreadsheet; calculate c and the percentage error δ = |c − 4 200| / 4 200 × 100%."
      },
      {
       "vi": "**3.2.NC1a – Báo cáo số:** ghép đồ thị, kết quả, so sánh với Bảng 4.1 và giải thích nguyên nhân sai số thành báo cáo 4–5 trang chiếu của nhóm.",
       "en": "**3.2.NC1a – Digital report:** put the graph, the result, the comparison with Table 4.1 and the reasons for the error into a 4–5 slide group report."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có mạng: báo cáo trên giấy A3 theo đúng 4 mục; chụp ảnh nộp sau.",
      "en": "No internet? Make the report on A3 paper with the same 4 parts, and send a photo later."
     }
    }
   ],
   "giang": [
    [
     "Work together in one shared file. Everyone has a job.",
     "Cùng làm trong một tệp chung. Mỗi người một việc."
    ],
    [
     "Calculate the percentage error in the spreadsheet.",
     "Tính sai số tỉ đối trong bảng tính."
    ]
   ],
   "hoiGV": [
    [
     "Why is a shared file useful for group work?",
     "Tệp chung có ích gì khi làm nhóm?",
     "Everyone can edit at the same time and see each other's work (mọi người cùng sửa, cùng thấy)."
    ]
   ],
   "lenh": [
    [
     "Share the file with your teacher.",
     "Chia sẻ tệp cho thầy/cô."
    ]
   ],
   "tu": [
    [
     "shared file",
     "/ʃeəd faɪl/",
     "tệp dùng chung"
    ],
    [
     "collaborate",
     "/kəˈlæbəreɪt/",
     "hợp tác"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 2.4.NC1a, 1.3.NC1a, 3.2.NC1a (Phụ lục I/III). Trên lớp chỉ giao việc và mở tệp; phần hoàn thiện báo cáo làm ở nhà (slide 24)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Hoạt động AI: “huấn luyện” mô hình đường thẳng để tìm c",
    "en": "AI task: “train” a straight-line model to find c"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "τ (s)",
           "en": "τ (s)"
          },
          {
           "vi": "t (°C)",
           "en": "t (°C)"
          },
          {
           "vi": "P (W)",
           "en": "P (W)"
          }
         ],
         "hang": [
          [
           {
            "vi": "60",
            "en": "60"
           },
           {
            "vi": "25,2",
            "en": "25.2"
           },
           {
            "vi": "15,04",
            "en": "15.04"
           }
          ],
          [
           {
            "vi": "120",
            "en": "120"
           },
           {
            "vi": "25,4",
            "en": "25.4"
           },
           {
            "vi": "15,07",
            "en": "15.07"
           }
          ],
          [
           {
            "vi": "180",
            "en": "180"
           },
           {
            "vi": "27,0",
            "en": "27.0"
           },
           {
            "vi": "15,03",
            "en": "15.03"
           }
          ],
          [
           {
            "vi": "240",
            "en": "240"
           },
           {
            "vi": "28,7",
            "en": "28.7"
           },
           {
            "vi": "15,94",
            "en": "15.94"
           }
          ],
          [
           {
            "vi": "300",
            "en": "300"
           },
           {
            "vi": "31,2",
            "en": "31.2"
           },
           {
            "vi": "15,84",
            "en": "15.84"
           }
          ],
          [
           {
            "vi": "360",
            "en": "360"
           },
           {
            "vi": "32,3",
            "en": "32.3"
           },
           {
            "vi": "15,94",
            "en": "15.94"
           }
          ],
          [
           {
            "vi": "420",
            "en": "420"
           },
           {
            "vi": "33,8",
            "en": "33.8"
           },
           {
            "vi": "15,94",
            "en": "15.94"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "m = 0,15 kg (bảng số liệu của PowerPoint PPTVL 12)",
         "en": "m = 0.15 kg (data table from the PPTVL 12 slides)"
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Dữ liệu → mô hình:** bảng tính tìm đường thẳng t = k·τ + b khớp nhất (hàm `=SLOPE(B2:B8;A2:A8)` hoặc đường xu hướng): k ≈ 0,0261 °C/s.",
          "en": "**Data → model:** the spreadsheet finds the best line t = k·τ + b (`=SLOPE(B2:B8,A2:A8)` or a trendline): k ≈ 0.0261 °C/s."
         },
         {
          "vi": "**Tính c:** P trung bình ≈ 15,54 W → c = P/(m·k) = 15,54/(0,15 · 0,0261) ≈ **3 970 J/kg.K** (lệch ≈ 5% so với 4 200).",
          "en": "**Find c:** mean P ≈ 15.54 W → c = P/(m·k) = 15.54/(0.15 × 0.0261) ≈ **3 970 J/kg·K** (≈ 5% from 4 200)."
         },
         {
          "vi": "**So sánh:** chỉ lấy điểm đầu và cuối → c ≈ 4 340 J/kg.K. Khớp hàm dùng mọi điểm nên ít phụ thuộc vào một số đo sai.",
          "en": "**Compare:** using only the first and last points → c ≈ 4 340 J/kg·K. Curve fitting uses every point, so one bad reading matters less."
         },
         {
          "vi": "**NLd – kiểm thử tham số:** trong mô phỏng (hoặc bảng tính giả lập), thử đổi m và thời gian đun: m quá lớn → ΔT nhỏ, khó đọc; đun quá lâu → hao phí nhiệt tăng. Chọn bộ tham số cho sai số nhỏ nhất.",
          "en": "**NLd – test the inputs:** in a simulation (or a spreadsheet model), change m and the heating time: too much water → small ΔT, hard to read; heating too long → more heat loss. Choose the inputs with the smallest error."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A computer can find the line that fits the data best. This is how many AI models learn.",
     "Máy tính có thể tìm đường thẳng khớp dữ liệu nhất. Nhiều mô hình AI học theo cách này."
    ],
    [
     "The slope of the line tells us how fast the water warms up.",
     "Hệ số góc của đường thẳng cho biết nước nóng lên nhanh thế nào."
    ],
    [
     "We still have to judge the result. Is it close to 4 200? Why not?",
     "Ta vẫn phải đánh giá kết quả. Có gần 4 200 không? Vì sao không?"
    ]
   ],
   "hoiGV": [
    [
     "Our c is smaller than 4 200. Heat loss should make it bigger. What else could be wrong?",
     "c tính được nhỏ hơn 4 200, trong khi hao phí nhiệt lẽ ra làm nó lớn hơn. Còn có thể sai ở đâu?",
     "Power readings changing, thermometer delay, wrong mass, the first reading too early (công suất dao động, nhiệt kế trễ, khối lượng sai…)."
    ],
    [
     "Should we trust curve-fitting software without checking?",
     "Có nên tin phần mềm khớp hàm mà không kiểm tra?",
     "No; check the graph, the units and compare with known values (không, phải kiểm tra đồ thị, đơn vị, so với giá trị chuẩn)."
    ]
   ],
   "lenh": [
    [
     "Type the data, insert a scatter chart and add a linear trendline.",
     "Nhập dữ liệu, chèn biểu đồ điểm và thêm đường xu hướng tuyến tính."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "hệ số góc, độ dốc"
    ],
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "biểu đồ điểm"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ]
   ],
   "meo": "Đáp ứng NLc, NLd (khung 3439) và mục tiêu AI (xử lí dữ liệu tự động ~ huấn luyện mô hình). Số liệu từ PowerPoint PPTVL 12; đã tính lại bằng hồi quy tuyến tính: k = 0,02607 °C/s, b = 22,83 °C, R² ≈ 0,976; P trung bình 15,54 W; c ≈ 3 974 J/kg.K; hai điểm đầu – cuối: 15,54 · 360/(0,15 · 8,6) ≈ 4 338 J/kg.K. Kết quả nhỏ hơn 4 200 là điểm đáng nghi của bảng số liệu gốc → dùng để học sinh tập đánh giá dữ liệu. Trong bảng tính tiếng Việt, dấu phân cách đối số có thể là “;” thay cho “,”."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: bài toán nhiệt lượng",
    "en": "Exercises: heat problems"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Thí nghiệm với miếng đồng 850 g: đốt nóng bằng công suất 40 W trong 146 s, nhiệt độ tăng từ 12 °C lên 30 °C. Nhiệt dung riêng của đồng xấp xỉ",
       "en": "1. An 850 g copper block is heated at 40 W for 146 s; its temperature rises from 12 °C to 30 °C. Its specific heat capacity is about"
      },
      "chon": [
       {
        "vi": "380 J/kg.K.",
        "en": "380 J/kg·K."
       },
       {
        "vi": "880 J/kg.K.",
        "en": "880 J/kg·K."
       },
       {
        "vi": "140 J/kg.K.",
        "en": "140 J/kg·K."
       },
       {
        "vi": "800 J/kg.K.",
        "en": "800 J/kg·K."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "c = Pτ/(mΔT) = 40 · 146/(0,85 · 18) = 5 840/15,3 ≈ 382 J/kg.K ≈ 380 J/kg.K.",
       "en": "c = Pτ/(mΔT) = 40 × 146/(0.85 × 18) = 5 840/15.3 ≈ 382 J/kg·K ≈ 380 J/kg·K."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Ấm nhôm 0,4 kg chứa 3 lít nước, nhận nhiệt lượng 740 kJ thì cả ấm và nước đạt 80 °C (c nhôm 880, c nước 4 200 J/kg.K). Nhiệt độ ban đầu là",
       "en": "2. A 0.4 kg aluminium kettle holds 3 litres of water. After receiving 740 kJ of heat, the kettle and water reach 80 °C (c of aluminium 880, of water 4 200 J/kg·K). The starting temperature was"
      },
      "chon": [
       {
        "vi": "32 °C.",
        "en": "32 °C."
       },
       {
        "vi": "23 °C.",
        "en": "23 °C."
       },
       {
        "vi": "28 °C.",
        "en": "28 °C."
       },
       {
        "vi": "19 °C.",
        "en": "19 °C."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Q = (0,4 · 880 + 3 · 4 200)·ΔT = 12 952·ΔT = 740 000 → ΔT ≈ 57,1 °C → t₀ ≈ 80 − 57,1 ≈ 23 °C.",
       "en": "Q = (0.4 × 880 + 3 × 4 200)·ΔT = 12 952·ΔT = 740 000 → ΔT ≈ 57.1 °C → t₀ ≈ 80 − 57.1 ≈ 23 °C."
      }
     }
    }
   ],
   "giang": [
    [
     "In question two, both the kettle and the water get heat.",
     "Ở câu 2, cả ấm và nước đều nhận nhiệt."
    ],
    [
     "Add the two heats together.",
     "Cộng hai nhiệt lượng lại."
    ]
   ],
   "hoiGV": [
    [
     "Why is the mass of water 3 kg?",
     "Vì sao khối lượng nước là 3 kg?",
     "3 litres of water have a mass of 3 kg."
    ]
   ],
   "lenh": [
    [
     "Solve on your own, then compare with your partner.",
     "Tự giải rồi so với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "aluminium",
     "/ˌæljəˈmɪniəm/",
     "nhôm"
    ],
    [
     "kettle",
     "/ˈketl/",
     "ấm đun nước"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint KGV, luyện tập Câu 6 (đồng) và Câu 7 (ấm nhôm). Đã tính lại: 382 J/kg.K; ΔT = 57,13 °C, t₀ = 22,9 ≈ 23 °C."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Đúng – sai: máy nước nóng năng lượng mặt trời",
    "en": "True or false: a solar water heater"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hệ làm nóng nước bằng năng lượng mặt trời có hiệu suất chuyển đổi 25%; cường độ bức xạ lên bộ thu 1 000 W/m²; diện tích bộ thu 4 m²; c nước = 4 200 J/kg.K.",
      "en": "A solar water heater has a conversion efficiency of 25%; the sunlight on the collector is 1 000 W/m²; the collector area is 4 m²; c of water = 4 200 J/kg·K."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 20,
      "cau": [
       {
        "vi": "Công suất bức xạ chiếu lên bộ thu là 4 200 W.",
        "en": "The solar power on the collector is 4 200 W.",
        "dung": false,
        "giai": {
         "vi": "Sai: 1 000 · 4 = 4 000 W.",
         "en": "False: 1 000 × 4 = 4 000 W."
        }
       },
       {
        "vi": "Trong 1 h, năng lượng mặt trời chiếu lên bộ thu là 14,4 MJ.",
        "en": "In 1 hour, the solar energy on the collector is 14.4 MJ.",
        "dung": true,
        "giai": {
         "vi": "Đúng: 4 000 · 3 600 = 14,4·10⁶ J.",
         "en": "True: 4 000 × 3 600 = 14.4×10⁶ J."
        }
       },
       {
        "vi": "Trong 1 h, phần năng lượng chuyển thành năng lượng nhiệt là 36 MJ.",
        "en": "In 1 hour, 36 MJ becomes thermal energy.",
        "dung": false,
        "giai": {
         "vi": "Sai: 25% · 14,4 = 3,6 MJ.",
         "en": "False: 25% × 14.4 = 3.6 MJ."
        }
       },
       {
        "vi": "Nếu làm nóng 30 kg nước thì sau 1 h nhiệt độ nước tăng thêm khoảng 28,6 °C.",
        "en": "If it heats 30 kg of water, the temperature rises by about 28.6 °C in 1 hour.",
        "dung": true,
        "giai": {
         "vi": "Đúng: ΔT = 3,6·10⁶/(30 · 4 200) ≈ 28,6 °C.",
         "en": "True: ΔT = 3.6×10⁶/(30 × 4 200) ≈ 28.6 °C."
        }
       },
       {
        "vi": "Vật làm bằng chất có nhiệt dung riêng nhỏ thì dễ nóng lên và cũng dễ nguội đi.",
        "en": "An object made of a substance with a small specific heat capacity heats up and cools down easily.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Nhiệt dung riêng được kí hiệu là Q.",
        "en": "Specific heat capacity has the symbol Q.",
        "dung": false,
        "giai": {
         "vi": "Sai: kí hiệu là c; Q là nhiệt lượng.",
         "en": "False: its symbol is c; Q is heat."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and decide: true or false?",
     "Nghe và quyết định: đúng hay sai?"
    ]
   ],
   "hoiGV": [
    [
     "How many seconds are there in one hour?",
     "Một giờ có bao nhiêu giây?",
     "3 600 s."
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds for each statement.",
     "Mỗi câu có hai mươi giây."
    ]
   ],
   "tu": [
    [
     "solar water heater",
     "/ˈsəʊlə ˈwɔːtə ˈhiːtə(r)/",
     "máy nước nóng năng lượng mặt trời"
    ],
    [
     "collector",
     "/kəˈlektə(r)/",
     "bộ thu"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Trắc nghiệm đúng – sai” (máy nước nóng năng lượng mặt trời) và luyện tập Câu 4 (hai phát biểu cuối). Đã tính lại: 4 000 W; 14,4 MJ; 3,6 MJ; 28,57 °C."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật",
    "en": "Game: Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Đơn vị của nhiệt dung riêng là gì?",
         "en": "What is the unit of specific heat capacity?"
        },
        "chon": [
         "J/kg",
         "J/kg.K",
         "J.kg/K",
         "J/K"
        ],
        "dung": 1,
        "dap": {
         "vi": "J/kg.K (jun trên kilôgam trên kelvin).",
         "en": "J/kg·K (joules per kilogram per kelvin)."
        }
       },
       {
        "cau": {
         "vi": "Công thức tính nhiệt lượng làm thay đổi nhiệt độ của vật là",
         "en": "The formula for the heat that changes an object's temperature is"
        },
        "chon": [
         "Q = UIt",
         "Q = λm",
         "Q = mcΔT",
         "Q = Lm"
        ],
        "dung": 2,
        "dap": {
         "vi": "Q = mcΔT.",
         "en": "Q = mcΔT."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm.",
         "en": "Lucky box! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Để đo nhiệt dung riêng của nước bằng bộ thí nghiệm có oát kế, **không cần** đo đại lượng nào?",
         "en": "With a wattmeter set-up, which quantity do we **not** need to measure to find c of water?"
        },
        "chon": [
         "Nhiệt độ nước / water temperature",
         "Thời gian đun / heating time",
         "Công suất / power",
         "Cường độ dòng điện / current"
        ],
        "dung": 3,
        "dap": {
         "vi": "Cường độ dòng điện (oát kế đã cho công suất).",
         "en": "The current (the wattmeter already gives the power)."
        }
       },
       {
        "cau": {
         "vi": "Kim loại 1,5 kg nhận 35,91 kJ thì nóng từ 37 °C lên 100 °C. 1 kg kim loại này tăng 1 °C cần bao nhiêu nhiệt lượng?",
         "en": "1.5 kg of a metal takes 35.91 kJ to warm from 37 °C to 100 °C. How much heat does 1 kg need to warm by 1 °C?"
        },
        "chon": [
         "380 J",
         "440 J",
         "130 J",
         "900 J"
        ],
        "dung": 0,
        "dap": {
         "vi": "c = 35 910/(1,5 · 63) = 380 J/kg.K → 380 J.",
         "en": "c = 35 910/(1.5 × 63) = 380 J/kg·K → 380 J."
        }
       },
       {
        "cau": {
         "vi": "Khối nhôm 5 kg (c = 900 J/kg.K) nguội từ 200 °C xuống 37 °C toả ra bao nhiêu nhiệt lượng?",
         "en": "A 5 kg aluminium block (c = 900 J/kg·K) cools from 200 °C to 37 °C. How much heat does it give out?"
        },
        "chon": [
         "0,73 MJ / 0.73 MJ",
         "7,3 MJ / 7.3 MJ",
         "0,17 MJ / 0.17 MJ",
         "0,90 MJ / 0.90 MJ"
        ],
        "dung": 0,
        "dap": {
         "vi": "Q = 5 · 900 · 163 = 733 500 J ≈ 0,73 MJ.",
         "en": "Q = 5 × 900 × 163 = 733 500 J ≈ 0.73 MJ."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Nhiệt dung riêng của nước là 4 200 jun trên kilôgam trên kelvin.”",
         "en": "Read aloud in English: the specific heat capacity of water."
        },
        "dap": {
         "vi": "“The specific heat capacity of water is four thousand two hundred joules per kilogram per kelvin.”",
         "en": "“The specific heat capacity of water is four thousand two hundred joules per kilogram per kelvin.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "We choose box number three, please (đội em chọn hộp số 3 – trả lời cả câu bằng tiếng Anh)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss.",
     "Các em có mười giây để bàn."
    ]
   ],
   "tu": [
    [
     "current",
     "/ˈkʌrənt/",
     "cường độ dòng điện"
    ]
   ],
   "meo": "Theo PowerPoint KGV (luyện tập Câu 1, 2, 5) và PPTVL 12 (trả lời ngắn Câu 3, 4). Đã tính lại: 35 910/(1,5 · 63) = 380; 5 · 900 · 163 = 733 500 J."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: nhiệt dung riêng quanh em",
    "en": "Application: specific heat capacity around you"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ví dụ",
        "en": "Example"
       },
       {
        "vi": "Giải thích",
        "en": "Explanation"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nước làm mát động cơ xe máy, ô tô",
         "en": "Water cools car and motorbike engines"
        },
        {
         "vi": "c lớn: hấp thụ nhiều nhiệt mà nóng lên ít.",
         "en": "Large c: takes in a lot of heat with a small temperature rise."
        }
       ],
       [
        {
         "vi": "Túi chườm nước nóng giữ ấm lâu",
         "en": "A hot-water bottle stays warm for a long time"
        },
        {
         "vi": "Nước có c lớn nên toả nhiệt từ từ, nguội chậm.",
         "en": "Water has a large c, so it gives out heat slowly and cools slowly."
        }
       ],
       [
        {
         "vi": "Vùng ven biển, hải đảo ít chênh lệch nhiệt độ ngày – đêm hơn vùng sâu trong đất liền",
         "en": "Coasts and islands have smaller day–night temperature changes than places far inland"
        },
        {
         "vi": "Nước biển có c lớn, nóng lên và nguội đi chậm, điều hoà nhiệt độ không khí.",
         "en": "Sea water has a large c; it warms and cools slowly and keeps the air temperature steady."
        }
       ],
       [
        {
         "vi": "Cát trên bãi biển buổi trưa nóng hơn nước biển",
         "en": "At noon the beach sand is hotter than the sea"
        },
        {
         "vi": "Cát (gần với đất) có c nhỏ hơn nước nhiều.",
         "en": "Sand (like soil) has a much smaller c than water."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Nhiệm vụ:** Tìm thêm một ví dụ trong thực tế liên quan đến nhiệt dung riêng và giải thích (trình bày 1 phút).",
      "en": "**Task:** Find one more real example about specific heat capacity and explain it (1-minute talk)."
     }
    }
   ],
   "giang": [
    [
     "Water is a great coolant because its specific heat capacity is large.",
     "Nước là chất làm mát tốt vì nhiệt dung riêng lớn."
    ],
    [
     "At noon, the sand is hot but the sea is still cool. Why?",
     "Buổi trưa, cát nóng nhưng biển vẫn mát. Vì sao?"
    ]
   ],
   "hoiGV": [
    [
     "Why is the sand hot at noon but cold at night?",
     "Vì sao cát buổi trưa nóng mà ban đêm lạnh?",
     "Small c: it heats and cools quickly (c nhỏ, nóng nhanh nguội nhanh)."
    ]
   ],
   "lenh": [
    [
     "Present your example in one minute.",
     "Trình bày ví dụ trong một phút."
    ]
   ],
   "tu": [
    [
     "coolant",
     "/ˈkuːlənt/",
     "chất làm mát"
    ],
    [
     "hot-water bottle",
     "/ˌhɒt ˈwɔːtə ˈbɒtl/",
     "túi chườm nước nóng"
    ],
    [
     "sand",
     "/sænd/",
     "cát"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, phần “Vận dụng” (tìm ví dụ thực tế) và PPTVL 12 (ứng dụng trong thiết kế hệ thống làm mát, sưởi ấm). Ví dụ bãi biển gần gũi với học sinh Phú Quốc."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ",
    "en": "Review: Match the words"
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
        "heat",
        "nhiệt lượng"
       ],
       [
        "temperature rise",
        "độ tăng nhiệt độ"
       ],
       [
        "calorimeter",
        "bình nhiệt lượng kế"
       ],
       [
        "wattmeter",
        "oát kế"
       ],
       [
        "heating wire",
        "dây điện trở"
       ],
       [
        "gradient",
        "độ dốc / hệ số góc"
       ],
       [
        "heat loss",
        "hao phí nhiệt"
       ],
       [
        "uncertainty",
        "sai số"
       ],
       [
        "coolant",
        "chất làm mát"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Match the cards.",
     "Cùng ôn từ mới. Ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What does a calorimeter do?",
     "Nhiệt lượng kế dùng để làm gì?",
     "It holds the water and reduces heat loss (đựng nước, giảm hao phí nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép, nối"
    ]
   ],
   "meo": "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là phần kiểm tra nhanh từ vựng cuối bài – 4 cặp lấy từ bảng từ vựng Lesson 12.4 (specific heat capacity, calorimeter, gradient, uncertainty; thay “best-fit line”, “percentage error”)."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nhiệt dung riêng c của một chất là nhiệt lượng cần cung cấp cho 1 kg chất đó để nhiệt độ tăng thêm 1 K (1 °C). Đơn vị J/kg.K.",
       "en": "The specific heat capacity c of a substance is the heat needed to raise the temperature of 1 kg of it by 1 K (1 °C). Unit J/kg·K."
      },
      {
       "vi": "Nhiệt lượng làm thay đổi nhiệt độ của vật: Q = mcΔT.",
       "en": "The heat that changes an object's temperature: Q = mcΔT."
      },
      {
       "vi": "Đo c của nước: đun bằng dây điện trở, Q = P·τ; vẽ đồ thị t – τ, lấy hai điểm M, N trên đường thẳng: c = P(τN − τM)/[m(tN − tM)].",
       "en": "Measuring c of water: heat it with a wire, Q = P·τ; plot t – τ, take two points M, N on the line: c = P(τN − τM)/[m(tN − tM)]."
      },
      {
       "vi": "Nước có c rất lớn (4 200 J/kg.K): dùng làm mát, giữ nhiệt, điều hoà khí hậu.",
       "en": "Water has a very large c (4 200 J/kg·K): it is used for cooling and keeping warm, and it keeps the climate mild."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: dầu nóng nhanh hơn nước vì nhiệt dung riêng của dầu nhỏ hơn.",
      "en": "Back to the warm-up: oil heats up faster than water because its specific heat capacity is smaller."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember Q equals m c delta T.",
     "Cùng tổng kết. Nhớ Q bằng m c delta T."
    ]
   ],
   "hoiGV": [
    [
     "Why did the oil get hotter than the water?",
     "Vì sao dầu nóng hơn nước?",
     "Oil has a smaller c (c của dầu nhỏ hơn)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Em đã học”. Gọi lại dự đoán ở slide khởi động."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ôn tập kiến thức; hoàn thành bài tập phần Vận dụng, sách bài tập và đề luyện tập Bài 4 trên trang.",
       "en": "Review the lesson; finish the Application task, the workbook and the Lesson 4 practice test on the website."
      },
      {
       "vi": "**Báo cáo thực hành số (2.4, 1.3, 3.2.NC1a):** hoàn thiện báo cáo nhóm trên tệp chung: phương án, bảng số liệu, đồ thị, kết quả c, sai số tỉ đối, nguyên nhân sai số.",
       "en": "**Digital practical report (2.4, 1.3, 3.2.NC1a):** finish the group report in the shared file: plan, data table, graph, c, percentage error, reasons for the error."
      },
      {
       "vi": "**AI (NLc, NLd):** dùng bảng số liệu PPTVL 12, bỏ lần lượt từng điểm đo rồi khớp lại đường thẳng; nhận xét điểm nào ảnh hưởng nhiều nhất đến c.",
       "en": "**AI (NLc, NLd):** with the PPTVL 12 data, leave out one point at a time and fit the line again; say which point changes c the most."
      },
      {
       "vi": "Chuẩn bị Bài 5. Nhiệt nóng chảy riêng.",
       "en": "Prepare Lesson 5. Specific latent heat of fusion."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your group report and the fitting task.",
     "Bài về nhà: hoàn thiện báo cáo nhóm và bài khớp đường thẳng."
    ],
    [
     "Next time: specific latent heat of fusion.",
     "Buổi sau: nhiệt nóng chảy riêng."
    ]
   ],
   "hoiGV": [
    [
     "What are the parts of your report?",
     "Báo cáo gồm những phần nào?",
     "Plan, data, graph, result, error (phương án, số liệu, đồ thị, kết quả, sai số)."
    ]
   ],
   "lenh": [
    [
     "Submit your report before the next lesson.",
     "Nộp báo cáo trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "submit",
     "/səbˈmɪt/",
     "nộp"
    ],
    [
     "specific latent heat of fusion",
     "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˈfjuːʒn/",
     "nhiệt nóng chảy riêng"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (bài tập Vận dụng, SBT, xem trước Bài 5. Nhiệt nóng chảy riêng). Sản phẩm đáp ứng năng lực số 2.4, 1.3, 3.2.NC1a và NLc, NLd (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 5. Nhiệt nóng chảy riêng.",
      "en": "See you in Lesson 5. Specific latent heat of fusion."
     }
    }
   ],
   "giang": [
    [
     "Thank you for your attention. Goodbye, class!",
     "Cảm ơn các em đã chú ý lắng nghe. Chào cả lớp!"
    ]
   ],
   "lenh": [
    [
     "Please tidy up your desks before you leave.",
     "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
