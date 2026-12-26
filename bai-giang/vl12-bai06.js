/* Bài giảng song ngữ – Vật lí 12 – Chương I. Vật lí nhiệt – Bài 6. Nhiệt hoá hơi riêng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 6–7; yêu cầu cần đạt,
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.2.NC1a; mục tiêu tích hợp AI (mô phỏng chuyển thể, dự báo thông số hệ thống nhiệt); khung 3439 NLc, NLd.
   - CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT: tệp bộ KGV "kenhgiaovien_b6_nhiet_hoa_hoi_rieng.pptx" (fileId 1cOF5oaBitmeXXQO-PHzF5HQk3WfgD6JF, 53 MB)
     và các bản sao cùng dung lượng, cả tệp "Bài 6. Nhiệt hoá hơi riêng -.pptx", đều trả về nội dung rỗng khi đọc (tệp quá lớn để trích chữ).
     Bộ PPTVL 12: không tìm thấy tệp nào về nhiệt hoá hơi riêng trong thư mục "PPTVL 12" (đã tìm theo tên và nội dung).
     → Bài giảng soạn theo SGK Vật lí 12, phụ lục I/III và trang bài học bai/vl12-b06-nhiet-hoa-hoi-rieng.json (Bảng 6.1, ví dụ).
   - Tham khảo thêm tệp Word trong Drive của thầy "BAI 6. NHIET_HOA_HOI_RIENG.docx" (các bước thí nghiệm, mẫu bảng τ – P – m, đề ôn tập):
     lấy 5 câu trắc nghiệm và 3 câu trả lời ngắn, đã tính lại từng đáp số.
   CẦN XEM LẠI (thầy xem lại):
   - Bảng số liệu thực hành (τ, P, m) và đồ thị m – τ là SỐ LIỆU MINH HOẠ (không phải Bảng 6.2 của SGK): P ≈ 100 W, m giảm 35,3 g trong 840 s
     → L ≈ 2,38·10⁶ J/kg, lớn hơn 2,26·10⁶ khoảng 5%. Thầy thay bằng số liệu SGK/thực tế của lớp nếu có.
   - Các bước tiến hành theo tệp Word nói trên (7 bước, đọc P và m sau mỗi 2 phút) – nên đối chiếu lại với SGK tr.28–29 và PowerPoint KGV.
   - L của nước ở 50 °C (2,39·10⁶ J/kg) lấy theo trang bài học; nồi hấp tiệt trùng thường làm việc ở khoảng 121 °C (áp suất cao hơn khí quyển).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (2,26), tiếng Anh dùng dấu chấm (2.26).
   Rà soát 13/12/2026: tính lại mọi phép tính (Ví dụ 1: 2,575·10⁷ J; Ví dụ 2: 2 524,6 J, gấp 9,54 lần; AI: 5,108·10⁶ J; số liệu minh hoạ:
   hồi quy −4,211·10⁻⁵ kg/s → 2,376·10⁶ J/kg; 0,1327 kg; 204 320 J; 0,1991 kg) – không có sai số học. Slide 14 thêm ô “Đối chiếu SGK”:
   Hoạt động tr.29 theo lời giải vietjack.com (P = 15,20 W; P(200 s; 0,1187 kg), Q(700 s; 0,1153 kg) → L ≈ 2,24·10⁶ J/kg), vẫn giữ bảng minh hoạ
   vì bảng khối lượng của SGK chỉ có dạng ảnh. Sửa hình: sơ đồ bố trí vẽ đủ 2 dây nối mỗi đoạn mạch, dây điện trở thành vòng kín; sơ đồ hệ
   thống AI chuyển dòng chú thích tiếng Việt đang lơ lửng ở đầu hình xuống dưới nhãn “4. Check”; đồ thị chuyển thể (dùng chung ở vl12-bai05/)
   vẽ lại đúng tỉ lệ. Thêm slide 15 “Góc thí nghiệm” (them: true): PhET States of Matter: Basics và video YouTube w5n8i5p4M7U (Physics with
   Simon Poliakoff, “Measuring specific latent heat of vaporisation using a kettle on a balance”) → các slide sau lùi 1 số, đã sửa tham chiếu;
   thêm khbd (9 hoạt động). Thầy cần xem lại: vẫn chưa đọc được PowerPoint KGV; Bảng 6.1 (rượu 0,857·10⁶; thuỷ ngân 0,285·10⁶; ete 0,40·10⁶)
   lấy theo trang bài học, chưa đối chiếu SGK in; thuật ngữ “vaporization” (Mĩ) giữ như tên bài trên trang, sách Anh viết “vaporisation”.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (11'), HĐ2.2. (23'), HĐ2.3. (11'), HĐ3. (28'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai06",
 "tomTat": "../#/bai/bai-6-nhiet-hoa-hoi-rieng",
 "tieuDe": {
  "vi": "Bài 6. Nhiệt hoá hơi riêng",
  "en": "Lesson 6. Specific latent heat of vaporization"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 6, 7 theo kế hoạch giáo dục (Phụ lục III)",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video thí nghiệm (hoặc bản PhET tải sẵn).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (or a downloaded PhET copy)."
    },
    {
     "vi": "Bộ thí nghiệm đo nhiệt hoá hơi riêng của nước (SGK tr.28–29): biến thế nguồn, oát kế có đo thời gian, nhiệt kế điện tử, nhiệt lượng kế có dây điện trở (mở nắp), cân điện tử, dây nối, nước nóng; găng tay cách nhiệt.",
     "en": "The practical set for measuring L of water: power supply, wattmeter with timer, electronic thermometer, calorimeter with a heating wire (lid off), electronic balance, leads, hot water; heat-proof gloves."
    },
    {
     "vi": "Mẫu bảng số liệu τ – P – m; 3 phiếu thông tin in về nồi hấp tiệt trùng (cho lớp không có mạng); giấy A3.",
     "en": "A τ – P – m data table; 3 printed fact sheets about autoclaves (for classes without Internet); A3 paper."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay, thẻ đáp án A–D.",
     "en": "Physics 12 textbook, notebook, calculator, A–D answer cards."
    },
    {
     "vi": "Ôn Bài 4, Bài 5 (Q = mcΔT, Q = λm); mỗi nhóm một điện thoại hoặc máy tính để tìm kiếm thông tin, dùng bảng tính và làm báo cáo số.",
     "en": "Review Lessons 4 and 5 (Q = mcΔT, Q = λm); one phone or computer per group to search, use a spreadsheet and make a digital report."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ, câu lệnh thực hành bằng tiếng Anh. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “Keeping Cool in Vietnam – A Thermal Energy Audit” (Project 5 của tài liệu, chương Vật lí nhiệt; làm mát bằng bay hơi là một nội dung kiểm toán). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk and practical instructions in English. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Keeping Cool in Vietnam – A Thermal Energy Audit” (Project 5 of the guide, thermal physics chapter; evaporative cooling can be part of the audit). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.6, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "specific latent heat of vaporization",
     "am": "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˌveɪpəraɪˈzeɪʃn/",
     "nghia": "nhiệt hoá hơi riêng",
     "cau": "The specific latent heat of vaporization of a liquid is the thermal energy needed to change 1 kg of the liquid completely into vapor at a constant temperature."
    },
    {
     "tu": "specific latent heat of fusion",
     "am": "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˈfjuːʒn/",
     "nghia": "nhiệt nóng chảy riêng",
     "cau": "We must distinguish between specific latent heat of fusion and specific latent heat of vaporization."
    },
    {
     "tu": "constant temperature",
     "am": "/ˈkɒnstənt ˈtemprətʃə(r)/",
     "nghia": "nhiệt độ không đổi",
     "cau": "During the change from liquid to gas, the substance stays at a constant temperature."
    },
    {
     "tu": "boiling point",
     "am": "/ˈbɔɪlɪŋ pɔɪnt/",
     "nghia": "nhiệt độ sôi",
     "cau": "The specific latent heat is usually measured when the liquid is at its boiling point."
    },
    {
     "tu": "vaporization",
     "am": "/ˌveɪpəraɪˈzeɪʃn/",
     "nghia": "sự hoá hơi",
     "cau": "Vaporization is the change of a substance from a liquid to a gas."
    },
    {
     "tu": "vapor",
     "am": "/ˈveɪpə(r)/",
     "nghia": "hơi / chất khí",
     "cau": "The heat supplied changes the liquid water completely into water vapor."
    },
    {
     "tu": "standard pressure",
     "am": "/ˈstændəd ˈpreʃə(r)/",
     "nghia": "áp suất tiêu chuẩn",
     "cau": "Boiling points and specific latent heat values are often recorded at standard pressure."
    },
    {
     "tu": "balance",
     "am": "/ˈbæləns/",
     "nghia": "cái cân",
     "cau": "A digital balance is used to measure the mass of the water as it boils away over time."
    },
    {
     "tu": "latent heat",
     "am": "/ˈleɪtnt hiːt/",
     "nghia": "ẩn nhiệt",
     "cau": "We say “latent heat” because the energy changes the state of the substance, not its temperature."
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
       "Specific latent heat of vaporization is the thermal energy needed to change 1 kg of a liquid completely into vapor at a constant temperature.",
       "The thermal energy needed equals the specific latent heat of vaporization times the mass."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The thermal energy needed is … joules.",
       "Our measured specific latent heat of vaporization of water is … joules per kilogram."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng",
       "en": "Explaining"
      },
      "mau": [
       "A steam burn is worse because the steam gives out extra heat when it condenses on the skin.",
       "Sweating cools us down because evaporation takes in heat from the skin."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh c, λ và L",
       "en": "Comparing c, λ and L"
      },
      "mau": [
       "Specific heat capacity has the unit J/(kg·K), whereas specific latent heat has the unit J/kg.",
       "The specific latent heat of vaporization of water is about 6.8 times larger than the specific latent heat of fusion of ice."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết bằng tiếng Anh khi giải thích bỏng hơi nước, ghi nguồn thông tin tìm kiếm, kiểm chứng dự báo của hệ thống AI, đọc kết quả đo L và sai số của nhóm và trả lời phiếu ra lớp.",
     "en": "Ss speak and write in English when they explain steam burns, record the sources of their search, check the AI system's forecast, read out their group's value of L and its uncertainty and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Nhiệt hoá hơi riêng L: định nghĩa, Q = Lm, đơn vị J/kg, Bảng 6.1; L phụ thuộc nhiệt độ; thực hành đo L của nước bằng đồ thị m – τ: L = P(τQ − τP)/(mP − mQ); nguyên nhân sai số.",
     "en": "Specific latent heat of vaporization L: definition, Q = Lm, unit J/kg, Table 6.1; L depends on temperature; measuring L of water with an m – τ graph: L = P(τQ − τP)/(mP − mQ); sources of uncertainty."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nêu kết quả có đơn vị, giải thích hiện tượng, so sánh c – λ – L; ghi nguồn và nhận xét độ tin cậy của thông tin bằng tiếng Anh.",
     "en": "Use the key words and the sentence frames in b) to define, give results with units, explain everyday situations and compare c, λ and L; record sources and comment on how reliable information is in English."
    },
    "cognition": {
     "vi": "Đọc đoạn DE của đồ thị chuyển thể; tính nhiệt lượng hai giai đoạn; xác định L từ hệ số góc đồ thị m – τ; kiểm chứng kết quả của hệ thống AI bằng công thức vật lí.",
     "en": "Read part DE of the heating curve; calculate the heat for two stages; find L from the gradient of an m – τ graph; check an AI system's result with physics formulas."
    },
    "culture": {
     "vi": "An toàn khi mở nắp nồi cơm điện; nồi hấp tiệt trùng ở trạm y tế; ruộng muối, tắm biển và làm mát cơ thể bằng mồ hôi ở Phú Quốc nắng nóng.",
     "en": "Safety when opening a rice cooker; autoclaves in health centres; salt fields, swimming in the sea and cooling the body by sweating in hot Phu Quoc weather."
    }
   },
   "phieu": {
    "tomTat": [
     "Specific latent heat of vaporization (L) is the thermal energy needed to change 1 kg of a liquid completely into a gas at a constant temperature.",
     "The thermal energy transferred during vaporization at a constant temperature is Q = Lm, where m is the mass of the liquid. The SI unit of L is J/kg.",
     "When vapor condenses, it gives out the same amount of thermal energy, Q = Lm.",
     "In the practical, a heater of power P boils water on a balance; from two points on the m – τ graph, L = P(τQ − τP)/(mP − mQ)."
    ],
    "viDu": {
     "de": "Calculate the thermal energy needed to change 10 kg of water at 100 °C completely into steam at 100 °C. The specific latent heat of vaporization of water at 100 °C is 2.26 × 10⁶ J/kg.",
     "buoc": [
      "Step 1 – Identify the known values: m = 10 kg, L = 2.26 × 10⁶ J/kg; the water is already at its boiling point, so no warming-up stage is needed.",
      "Step 2 – Write the formula: Q = Lm.",
      "Step 3 – Substitute and conclude: Q = 2.26 × 10⁶ × 10 = 2.26 × 10⁷ J. The water needs 2.26 × 10⁷ joules to change completely into steam."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Water is boiling at standard pressure. Which quantity stays constant while the water is changing into vapor?",
      "chon": [
       "the mass of the liquid",
       "the temperature",
       "the internal energy",
       "the volume of the water"
      ],
      "dung": 1,
      "dap": "B. During vaporization at the boiling point, the energy changes the state, not the temperature (latent heat)."
     },
     {
      "loai": "dungSai",
      "de": "Use Table 6.1: L(water, 100 °C) = 2.26 × 10⁶ J/kg; λ(ice) = 3.34 × 10⁵ J/kg.",
      "y": [
       {
        "en": "1 kg of water at 100 °C needs 2.26 × 10⁶ J to change completely into vapor at 100 °C.",
        "dung": true
       },
       {
        "en": "The boiling point of water does not depend on the pressure.",
        "dung": false
       },
       {
        "en": "The specific latent heat of vaporization of water is larger than the specific latent heat of fusion of ice.",
        "dung": true
       },
       {
        "en": "When 1 kg of steam condenses at 100 °C, it gives out 2.26 × 10⁶ J.",
        "dung": true
       }
      ],
      "dap": "a True: this is the meaning of L. b False: at a higher pressure water boils at a higher temperature (an autoclave works at about 121 °C). c True: 2.26 × 10⁶ ≈ 6.8 × 3.34 × 10⁵. d True: condensation gives out Q = Lm."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "vaporization",
        "sự hoá hơi"
       ],
       [
        "vapor",
        "hơi / chất khí"
       ],
       [
        "standard pressure",
        "áp suất tiêu chuẩn"
       ],
       [
        "latent heat",
        "ẩn nhiệt"
       ]
      ],
      "dap": "1 – sự hoá hơi; 2 – hơi / chất khí; 3 – áp suất tiêu chuẩn; 4 – ẩn nhiệt."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The SI unit of specific latent heat of vaporization is joules per ______. During vaporization at its boiling point, a substance stays at a constant ______.",
      "dap": "kilogram; temperature."
     },
     {
      "loai": "tinh",
      "de": "An electric kettle is used to boil 0.50 kg of water that is already at its boiling point of 100 °C. Calculate the thermal energy needed to turn all of this water into steam. (L = 2.26 × 10⁶ J/kg.)",
      "dap": "Q = Lm = 2.26 × 10⁶ × 0.50 = 1.13 × 10⁶ J."
     },
     {
      "loai": "tinh",
      "de": "In a practical to measure L of water, a student plots the mass of the water on a balance against time. Two points on the line of best fit are: τ = 200 s, m = 0.1187 kg; τ = 700 s, m = 0.1153 kg. The average power of the heater is 15.2 W. Calculate the experimental value of L and compare it with 2.26 × 10⁶ J/kg.",
      "dap": "Q = P(τQ − τP) = 15.2 × (700 − 200) = 7 600 J; Δm = 0.1187 − 0.1153 = 0.0034 kg; L = Q/Δm = 7 600/0.0034 ≈ 2.24 × 10⁶ J/kg, about 1% smaller than 2.26 × 10⁶ J/kg."
     },
     {
      "loai": "tinh",
      "de": "A pot contains 0.25 kg of water at 37 °C. Calculate the total thermal energy needed to heat the water to its boiling point (100 °C) and then vaporize it completely. (c = 4 200 J/(kg·K); L = 2.26 × 10⁶ J/kg.)",
      "dap": "Q₁ = mcΔT = 0.25 × 4 200 × (100 − 37) = 66 150 J; Q₂ = Lm = 2.26 × 10⁶ × 0.25 = 565 000 J; Q = Q₁ + Q₂ = 631 150 J ≈ 6.3 × 10⁵ J. Most of the energy is needed for vaporization."
     },
     {
      "loai": "giaiThich",
      "de": "A marathon runner on a hot day loses 0.25 kg of sweat (mostly water) by evaporation from the skin at about 35 °C. (a) Explain why sweating cools the runner. (b) Estimate the thermal energy taken from the body, using L ≈ 2.4 × 10⁶ J/kg at skin temperature (L is a little larger at lower temperatures, see Table 6.1: 2.39 × 10⁶ J/kg at 50 °C).",
      "dap": "(a) To evaporate, the sweat needs latent heat; it takes this energy from the skin, so the body temperature falls. (b) Q = Lm ≈ 2.4 × 10⁶ × 0.25 = 6.0 × 10⁵ J. The sweat does not need to be heated to 100 °C: it evaporates at skin temperature."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 6, Lesson 12.6, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); đã chỉnh: câu đồ thị m – τ của tài liệu (0,119 kg → 0,116 kg trong 400 s) cho L ≈ 2,03·10⁶ J/kg, thấp bất hợp lí và Δm chỉ còn 1 chữ số có nghĩa → thay bằng số liệu Hoạt động SGK tr.29 (200 s – 0,1187 kg; 700 s – 0,1153 kg; 15,2 W) → L ≈ 2,24·10⁶ J/kg; câu mồ hôi vận động viên (đun 0,25 kg nước từ 37 °C đến 100 °C rồi hoá hơi) không đúng thực tế vì mồ hôi bay hơi ở nhiệt độ da → giữ phép tính với “nồi nước”, thêm câu giải thích mồ hôi bay hơi ở khoảng 35 °C; thêm câu chọn, đúng/sai, nối cột, điền khuyết. Đã kiểm tra lại mọi đáp số (2,26·10⁷ J; 1,13·10⁶ J; 631 150 J; 6,0·10⁵ J)."
   },
   "docCongThuc": [
    [
     "Q = Lm",
     "Q equals L m",
     "The thermal energy needed to vaporize a liquid completely equals the specific latent heat of vaporization times the mass."
    ],
    [
     "L = Q/m",
     "L equals Q over m",
     "Specific latent heat of vaporization equals the thermal energy supplied divided by the mass that vaporizes."
    ],
    [
     "L = P(τQ − τP)/(mP − mQ)",
     "L equals P times tau Q minus tau P, all over m P minus m Q",
     "In the practical: power times the time interval, divided by the mass of water that boils away."
    ],
    [
     "Q = mcΔT + Lm",
     "Q equals m c delta T plus L m",
     "Heat the liquid to its boiling point, then vaporize it: the total thermal energy is the sum of the two parts."
    ],
    [
     "J/kg",
     "joules per kilogram",
     "The SI unit of specific latent heat of vaporization."
    ],
    [
     "2.26 × 10⁶ J/kg",
     "two point two six times ten to the six joules per kilogram",
     "The specific latent heat of vaporization of water at 100 °C."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định nghĩa nhiệt hoá hơi riêng; viết đúng Q = Lm, đơn vị J/kg; phân biệt c, λ, L.",
      "en": "States the definition of specific latent heat of vaporization and writes Q = Lm with the unit J/kg; tells c, λ and L apart."
     },
     {
      "vi": "Tính đúng nhiệt lượng hai giai đoạn (nóng lên – hoá hơi, ngưng tụ – nguội đi), có hiệu suất; đổi g → kg, phút → s đúng.",
      "en": "Calculates the heat for two stages (warming up and vaporizing, condensing and cooling down) with efficiency; converts g to kg and minutes to seconds correctly."
     },
     {
      "vi": "Tính được L từ hai điểm trên đồ thị m – τ, nêu đúng nguyên nhân sai số; kiểm chứng được kết quả của hệ thống AI.",
      "en": "Finds L from two points on the m – τ graph, gives correct sources of uncertainty and checks the AI system's result."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: specific latent heat of vaporization, boiling point, vapor, latent heat, balance.",
      "en": "Uses the key words correctly: specific latent heat of vaporization, boiling point, vapor, latent heat, balance."
     },
     {
      "vi": "Đọc đúng “joules per kilogram”, “Q equals L m”; giải thích bỏng hơi nước bằng câu “… because …”.",
      "en": "Says “joules per kilogram” and “Q equals L m” correctly; explains steam burns with the frame “… because …”."
     },
     {
      "vi": "Mạnh dạn trình bày kết quả tìm kiếm và thực hành bằng tiếng Anh; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Presents search results and practical results in English with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức Q = Lm và đơn vị của L (đọc bằng tiếng Anh).",
      "en": "Write Q = Lm and the unit of L, and say them in English."
     },
     {
      "vi": "Cần bao nhiêu nhiệt lượng để 0,1 kg nước ở 100 °C hoá hơi hoàn toàn? (L = 2,26·10⁶ J/kg)",
      "en": "How much thermal energy is needed to vaporize 0.1 kg of water at 100 °C completely? (L = 2.26 × 10⁶ J/kg)"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “boiling point” hoặc “latent heat”.",
      "en": "Write one English sentence with the words “boiling point” or “latent heat”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Vì sao bỏng hơi nước nguy hiểm hơn bỏng nước sôi? (6 phút)",
     "en": "Activity 1. Warm-up: why is a steam burn worse than a boiling-water burn? (6 min)"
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
     "vi": "Tạo tình huống có vấn đề (bỏng hơi nước nặng hơn bỏng nước sôi); làm quen từ vựng của bài.",
     "en": "Raise a puzzle (steam burns are worse than boiling-water burns); meet the new words."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI (slide 2–3); bảng từ vựng 9 từ khoá theo tài liệu Bộ GD&ĐT (slide 4); câu hỏi bỏng hơi nước; (thêm) ô chữ 5 hàng, từ khoá STEAM.",
     "en": "Objectives, digital skills and AI; the 9-word vocabulary list from the MOET guide (slide 4); the steam-burn question; (extra) a 5-row crossword with the keyword STEAM."
    },
    "sanPham": {
     "vi": "Học sinh đọc đúng các từ khoá; dự đoán của học sinh; (nếu chơi ô chữ) các từ SWEAT, KETTLE, EVAPORATION, BALANCE, MERCURY và từ khoá STEAM.",
     "en": "Ss say the key words correctly; students' predictions; (if the crossword is played) the words SWEAT, KETTLE, EVAPORATION, BALANCE, MERCURY and the keyword STEAM."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số – AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); nêu tình huống mở nắp nồi cơm điện, hỏi “Vì sao bỏng hơi nước nặng hơn?” (slide 5, 3 phút); nếu còn giờ, chia 4 đội chơi ô chữ (slide 6, 4 phút, phần thêm).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 4 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T describes opening the lid of a rice cooker and asks “Why is a steam burn worse?” (slide 5, 3 minutes); if there is time, T divides the class into 4 teams for the crossword (slide 6, 4 minutes, extra).",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 6: specific latent heat of vaporization.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 6: Nhiệt hoá hơi riêng."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Which is worse: a burn from steam or a burn from boiling water?",
        "Bỏng hơi nước hay bỏng nước sôi nặng hơn?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; dự đoán theo cặp, chọn đáp án; (nếu chơi ô chữ) các đội chọn hàng, trả lời tiếng Anh được 2 điểm.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they make a prediction in pairs and choose an answer; (if the crossword is played) the teams choose rows and an answer in English scores 2 points.",
      "noi": [
       [
        "Listen and repeat: vaporization, vapor, latent heat.",
        "Nghe và nhắc lại: vaporization, vapor, latent heat."
       ],
       [
        "Make a prediction with your partner.",
        "Dự đoán cùng bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài cặp nêu dự đoán; (nếu chơi ô chữ) đội trả lời đúng đánh vần từ bằng tiếng Anh, đội đoán được STEAM được thưởng điểm.",
      "en": "Some pairs give their predictions; (if the crossword is played) a team with a correct answer spells the word in English and the team that finds STEAM gets bonus points.",
      "noi": [
       [
        "I think a steam burn is worse because …",
        "Em nghĩ bỏng hơi nước nặng hơn vì …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi nhận dự đoán, hẹn kiểm chứng bằng phép tính ở slide 9; dẫn vào bài: “Cần bao nhiêu nhiệt để 1 kg nước hoá hơi hết?”",
      "en": "T accepts the predictions and promises to check them with a calculation on slide 9; T leads in: “How much heat does it take to vaporize 1 kg of water completely?”",
      "noi": [
       [
        "We will check your predictions with a calculation. Let's find out.",
        "Ta sẽ kiểm chứng dự đoán bằng phép tính. Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Xây dựng khái niệm nhiệt hoá hơi riêng (11 phút)",
     "en": "Activity 2.1. Specific latent heat of vaporisation (11 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, guided questioning. Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu được định nghĩa nhiệt hoá hơi riêng, hệ thức Q = Lm, đơn vị J/kg; vận dụng tính nhiệt lượng (kết hợp Q = mcΔT) và giải thích bỏng hơi nước. Biết các ứng dụng của sự hoá hơi; áp dụng kĩ thuật tìm kiếm, lọc thông tin, hình ảnh trên môi trường số và ghi nguồn (1.1.NC1b). Hiểu sơ lược cách AI dùng dữ liệu thực nghiệm để mô phỏng, đánh giá mô hình so với kết quả đo (NLc); mô tả cấu trúc đơn giản của hệ thống AI dự báo năng lượng hoá hơi (NLd).",
     "en": "State the definition of specific latent heat of vaporization, Q = Lm and the unit J/kg; calculate heat (with Q = mcΔT) and explain steam burns. Know some uses of vaporization; use search and filtering techniques to find facts and pictures, and give sources. Understand roughly how AI uses experimental data, and judge a model against measurements; describe a simple AI system that predicts the energy for vaporization."
    },
    "noiDung": {
     "vi": "Đoạn DE của đồ thị chuyển thể; Q = Lm; định nghĩa, Bảng 6.1, L của nước ở 100 °C và 50 °C; Ví dụ 1 (10 kg nước 25 °C → hơi 100 °C); Ví dụ 2 (1 g hơi nước và 1 g nước sôi chạm da). Bảng ứng dụng (nồi hấp tiệt trùng, điều hoà – tủ lạnh, làm muối, đổ mồ hôi); nhiệm vụ tìm 1 hình và 3 thông tin về nồi hấp (nhiệt độ, áp suất, thời gian) bằng từ khoá chính xác, dấu ngoặc kép, lọc hình ảnh. Sơ đồ khối đầu vào – mô hình – đầu ra – kiểm tra; tình huống “AI dự báo 5,1·10⁶ J” và kiểm chứng bằng Q = mcΔT + Lm = 5,108·10⁶ J; vai trò của áp suất.",
     "en": "Section DE of the heating curve; Q = Lm; definition, Table 6.1, L of water at 100 °C and 50 °C; Example 1 (10 kg of water at 25 °C → steam at 100 °C); Example 2 (1 g of steam and 1 g of boiling water on the skin). Uses (autoclave, air conditioner and fridge, salt making, sweating); find 1 picture and 3 facts about autoclaves with exact keywords, quotation marks and the image filter. The block diagram inputs – model – output – check; the “AI predicts 5.1×10⁶ J” case checked with Q = mcΔT + Lm = 5.108×10⁶ J; the role of pressure."
    },
    "sanPham": {
     "vi": "Công thức, định nghĩa trong vở; lời giải Ví dụ 1: 2,58·10⁷ J; Ví dụ 2: 2 525 J so với 265 J (gấp ≈ 9,5 lần). Mỗi nhóm 1 hình và 3 thông tin có ghi nguồn đáng tin cậy (trang bệnh viện, trường đại học). Phép kiểm chứng của học sinh; sơ đồ khối của nhóm cho một máy điều hoà.",
     "en": "Formula and definition in notebooks; Example 1: 2.58×10⁷ J; Example 2: 2 525 J compared with 265 J (about 9.5 times). Each group's picture and 3 facts with reliable sources. Students' checks; each group's block diagram for an air conditioner."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu đồ thị chuyển thể, hỏi “Trên đoạn DE nhiệt lượng đi đâu?” (slide 7, 6 phút); giới thiệu định nghĩa và Bảng 6.1 (slide 8, 6 phút); giao học sinh tự giải Ví dụ 1 trước khi xem đáp án, nhóm giải Ví dụ 2 (slide 9, 6 phút). GV giới thiệu bảng ứng dụng, giao nhiệm vụ tìm kiếm 4 phút (slide 10, 6 phút). Câu lệnh: “You have four minutes to search. Write the source of each fact.” GV giới thiệu sơ đồ khối, nêu tình huống dự báo của “hệ thống AI”, giao học sinh tính lại; giao nhóm vẽ sơ đồ khối cho máy điều hoà (slide 11, 9 phút).",
      "en": "T shows the heating curve and asks “Where does the heat go on part DE?” (slide 7, 6 minutes); introduces the definition and Table 6.1 (slide 8, 6 minutes); asks Ss to solve Example 1 on their own before showing the answer, and groups to solve Example 2 (slide 9, 6 minutes). T introduces the table of applications and sets a 4-minute search task (slide 10, 6 minutes). Instruction: “You have four minutes to search. Write the source of each fact.” T introduces the block diagram, presents the forecast of an “AI system” and asks Ss to check it by calculation; groups draw a block diagram for an air conditioner (slide 11, 9 minutes).",
      "noi": [
       [
        "Look at part DE. The temperature does not change. Where does the heat go?",
        "Nhìn đoạn DE. Nhiệt độ không đổi. Nhiệt lượng đi đâu?"
       ],
       [
        "Try Example 1 on your own first.",
        "Tự giải Ví dụ 1 trước nhé."
       ],
       [
        "You have four minutes to search. Write the source of each fact.",
        "Các em có bốn phút để tìm kiếm. Ghi nguồn của mỗi thông tin."
       ],
       [
        "The AI system gives a forecast. Let's check it with Q equals L m.",
        "Hệ thống AI đưa ra dự báo. Ta kiểm tra lại bằng Q = Lm."
       ],
       [
        "Draw a block diagram: input, model, output.",
        "Vẽ sơ đồ khối: đầu vào, mô hình, đầu ra."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK mục I, ghi định nghĩa; giải ví dụ vào vở; GV gợi ý chia hai giai đoạn (nóng lên – hoá hơi; ngưng tụ – nguội đi). Nhóm tìm trên điện thoại; lớp không có mạng đọc 3 phiếu thông tin in và chọn thông tin đáng tin. Học sinh tính Q bằng máy tính cầm tay; nhóm vẽ sơ đồ khối trên giấy; nhóm khá có thể hỏi chatbot rồi so sánh.",
      "en": "Ss read Part I of the textbook and write down the definition; they solve the examples in their notebooks; T suggests splitting each process into two stages (warming up, then vaporizing; condensing, then cooling down). Groups search on their phones; classes without Internet read 3 printed information cards and choose the reliable information. Ss calculate Q with a calculator; groups draw the block diagram on paper; stronger groups may ask a chatbot and compare the answers.",
      "noi": [
       [
        "Split it into two stages: first condensing, then cooling down.",
        "Chia làm hai giai đoạn: ngưng tụ trước, rồi nguội đi."
       ],
       [
        "Which website is reliable? Why?",
        "Trang web nào đáng tin? Vì sao?"
       ],
       [
        "Use your calculator and show your working.",
        "Dùng máy tính cầm tay và trình bày cách tính."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng giải hai ví dụ; lớp so sánh với dự đoán ở slide 5. Hai nhóm nêu thông tin và nguồn; lớp nhận xét độ tin cậy của nguồn. Học sinh nêu kết quả kiểm chứng; 1–2 nhóm trình bày sơ đồ khối.",
      "en": "Two Ss solve the two examples on the board; the class compares the results with the predictions on slide 5. Two groups present their facts and sources; the class comments on how reliable the sources are. Ss report the results of their check; 1–2 groups present their block diagrams.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ],
       [
        "Was your prediction right? How do you know?",
        "Dự đoán của em đúng không? Vì sao em biết?"
       ],
       [
        "Where did you find this information?",
        "Em tìm thông tin này ở đâu?"
       ],
       [
        "Is the AI forecast correct? How do you know?",
        "Dự báo của AI có đúng không? Vì sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa L, Q = Lm, đơn vị J/kg; L của nước rất lớn (≈ 6,8 lần λ của nước đá); bỏng hơi nước nặng vì hơi ngưng tụ toả thêm nhiệt Lm; nhắc an toàn khi mở nắp nồi. GV chốt: hơi nước áp suất cao (khoảng 121 °C) ngưng tụ, toả nhiệt lớn để diệt khuẩn; luôn ghi và kiểm tra nguồn thông tin. GV chốt: hệ thống AI gồm đầu vào – mô hình học từ dữ liệu – đầu ra; luôn kiểm tra kết quả bằng công thức vật lí và số đo thực hành; áp suất phải là một đầu vào vì nó làm thay đổi nhiệt độ sôi.",
      "en": "T finalises the definition of L, Q = Lm and the unit J/kg; L of water is very large (about 6.8 times λ of ice); a steam burn is worse because the condensing steam gives out an extra Lm of heat; T reminds Ss to be careful when opening a pot lid. T concludes: high-pressure steam (about 121 °C) condenses and gives out a lot of heat, which kills bacteria; always record and check the source of information. T concludes: an AI system has inputs, a model that learns from data and outputs; we always check the result with physics formulas and measurements; pressure must be an input because it changes the boiling point.",
      "noi": [
       [
        "Q equals L m. The unit is joules per kilogram.",
        "Q bằng L nhân m. Đơn vị là jun trên kilôgam."
       ],
       [
        "Steam gives out a lot of heat when it condenses on your skin.",
        "Hơi nước toả rất nhiều nhiệt khi ngưng tụ trên da."
       ],
       [
        "Always check and write down your sources.",
        "Luôn kiểm tra và ghi lại nguồn thông tin."
       ],
       [
        "Pressure must be an input because it changes the boiling point.",
        "Áp suất phải là một đầu vào vì nó làm thay đổi nhiệt độ sôi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thực hành đo nhiệt hoá hơi riêng của nước (23 phút)",
     "en": "Activity 2.2. Practical: measuring the specific latent heat of vaporisation of water (23 min)"
    },
    "slide": [
     12,
     13
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thảo luận, lựa chọn phương án và thực hiện đo được nhiệt hoá hơi riêng của nước; xử lí số liệu bằng đồ thị m – τ; nêu nguyên nhân sai số; trung thực khi thu thập số liệu.",
     "en": "Choose a plan and measure L of water; use an m – τ graph; explain the errors; collect data honestly."
    },
    "noiDung": {
     "vi": "Mục đích, dụng cụ, phương án L = Q/m, Q = P·τ, m là độ giảm số chỉ của cân; 7 bước, an toàn với nước sôi và hơi nước; đồ thị m – τ (số liệu minh hoạ, L ≈ 2,38·10⁶ J/kg) và đối chiếu SGK (L ≈ 2,24·10⁶ J/kg); mô phỏng PhET và video ấm điện trên cân.",
     "en": "Aim, apparatus, plan L = Q/m, Q = P·τ, m from the drop in the balance reading; 7 steps, safety with boiling water and steam; the m – τ graph (illustrative data, L ≈ 2.38×10⁶ J/kg) and the textbook result (L ≈ 2.24×10⁶ J/kg); the PhET simulation and the kettle video."
    },
    "sanPham": {
     "vi": "Bảng số liệu τ – P – m của nhóm; đồ thị m – τ; giá trị L của nhóm, sai số tỉ đối và nguyên nhân.",
     "en": "Each group's τ – P – m table; the m – τ graph; their value of L, percentage error and reasons."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm, giao kiểm tra dụng cụ, hỏi “Vì sao phải mở nắp?” (slide 12, 5 phút); hướng dẫn 7 bước và an toàn (slide 13, 6 phút); hướng dẫn vẽ đồ thị m – τ, chọn hai điểm trên đường thẳng, tính L (slide 14, 7 phút). Nếu có mạng: slide 15 cho học sinh dự đoán rồi chạy mô phỏng và xem video (6 phút, phần thêm).",
      "en": "T divides the class into groups, asks them to check the apparatus and asks “Why must the lid be open?” (slide 12, 5 minutes); explains the 7 steps and safety (slide 13, 6 minutes); shows how to plot the m – τ graph, choose two points on the straight line and calculate L (slide 14, 7 minutes). With Internet: on slide 15 Ss predict, then T runs the simulation and plays the video (6 minutes, extra).",
      "noi": [
       [
        "Why must the lid be open?",
        "Vì sao phải mở nắp?"
       ],
       [
        "Be careful! Wear gloves and don't put your face over the steam.",
        "Cẩn thận! Đeo găng tay và không cúi mặt trên hơi nước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân vai đọc oát kế – đọc cân – ghi; bắt đầu ghi khi nước đã sôi, đọc mỗi 2 phút; đeo găng tay, không cúi mặt trên miệng bình; nhóm thiếu dụng cụ xử lí số liệu mẫu.",
      "en": "Each group shares the roles of reading the wattmeter, reading the balance and recording; they start recording when the water is boiling and take readings every 2 minutes; they wear gloves and do not lean over the container; groups without apparatus process the sample data.",
      "noi": [
       [
        "Start recording when the water is boiling. Read the balance every two minutes.",
        "Bắt đầu ghi khi nước đã sôi. Đọc cân sau mỗi hai phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc L và sai số; so sánh với kết quả SGK (2,24·10⁶ J/kg) và 2,26·10⁶ J/kg.",
      "en": "Group representatives read out L and the error; they compare it with the textbook result (2.24×10⁶ J/kg) and with 2.26×10⁶ J/kg.",
      "noi": [
       [
        "What is your value of L? Compare it with 2.26 times ten to the six.",
        "Giá trị L của nhóm em là bao nhiêu? So sánh với 2,26 nhân mười mũ sáu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt L = P(τQ − τP)/(mP − mQ); nguyên nhân sai số (hao phí nhiệt ra không khí, làm nóng bình; dây nối tì lên cân; nước bắn ra ngoài) và cách giảm.",
      "en": "T sums up L = P(τQ − τP)/(mP − mQ), the sources of uncertainty (heat lost to the air and to the container, leads pressing on the balance, water splashing out) and how to reduce them.",
      "noi": [
       [
        "L equals P times the time interval, divided by the mass of water that boils away.",
        "L bằng P nhân khoảng thời gian, chia cho khối lượng nước hoá hơi."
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
     16
    ],
    "tiet": 1,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Thảo luận, lựa chọn phương án và thực hiện đo được nhiệt hoá hơi riêng của nước; xử lí số liệu bằng đồ thị m – τ; nêu nguyên nhân sai số; trung thực khi thu thập số liệu. Dùng phần mềm thí nghiệm ảo để hình dung quá trình lỏng → hơi (5.2.NC1b); tích hợp số liệu đo vào báo cáo số có minh chứng (3.2.NC1a); so sánh mô phỏng với thí nghiệm thật (NLc).",
     "en": "Choose a plan and measure L of water; use an m – τ graph; explain the errors; collect data honestly. Use virtual lab software to picture liquid → vapour; combine measured data into a digital report with evidence; compare the simulation with the real practical."
    },
    "noiDung": {
     "vi": "Mục đích, dụng cụ, phương án L = Q/m, Q = P·τ, m là độ giảm số chỉ của cân; 7 bước, an toàn với nước sôi và hơi nước; đồ thị m – τ (số liệu minh hoạ, L ≈ 2,38·10⁶ J/kg) và đối chiếu SGK (L ≈ 2,24·10⁶ J/kg); mô phỏng PhET và video ấm điện trên cân. PhET States of Matter: Basics; bảng tính vẽ đồ thị m – τ và đường xu hướng; khung báo cáo 4–5 trang chiếu (số liệu, đồ thị, L, sai số, ảnh mô phỏng, thông tin nồi hấp có nguồn).",
     "en": "Aim, apparatus, plan L = Q/m, Q = P·τ, m from the drop in the balance reading; 7 steps, safety with boiling water and steam; the m – τ graph (illustrative data, L ≈ 2.38×10⁶ J/kg) and the textbook result (L ≈ 2.24×10⁶ J/kg); the PhET simulation and the kettle video. PhET States of Matter: Basics; a spreadsheet m – τ graph with a trendline; a 4–5 slide report (data, graph, L, error, simulation screenshot, autoclave facts with sources)."
    },
    "sanPham": {
     "vi": "Bảng số liệu τ – P – m của nhóm; đồ thị m – τ; giá trị L của nhóm, sai số tỉ đối và nguyên nhân. Ảnh chụp mô phỏng; bảng tính có đồ thị; câu trả lời “Mô phỏng có thay được thí nghiệm thật không?”.",
     "en": "Each group's τ – P – m table; the m – τ graph; their value of L, percentage error and reasons. A simulation screenshot; a spreadsheet with a graph; an answer to “Can a simulation replace a real experiment?”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm, giao kiểm tra dụng cụ, hỏi “Vì sao phải mở nắp?” (slide 12, 5 phút); hướng dẫn 7 bước và an toàn (slide 13, 6 phút); hướng dẫn vẽ đồ thị m – τ, chọn hai điểm trên đường thẳng, tính L (slide 14, 7 phút). Nếu có mạng: slide 15 cho học sinh dự đoán rồi chạy mô phỏng và xem video (6 phút, phần thêm). GV giao mở mô phỏng (bản tải sẵn nếu không có mạng), chụp màn hình, nhập số liệu và phân việc làm báo cáo (slide 16, 4 phút).",
      "en": "T divides the class into groups, asks them to check the apparatus and asks “Why must the lid be open?” (slide 12, 5 minutes); explains the 7 steps and safety (slide 13, 6 minutes); shows how to plot the m – τ graph, choose two points on the straight line and calculate L (slide 14, 7 minutes). With Internet: on slide 15 Ss predict, then T runs the simulation and plays the video (6 minutes, extra). T asks groups to open the simulation (a downloaded copy if there is no Internet), take a screenshot, enter the data and share out the report tasks (slide 16, 4 minutes).",
      "noi": [
       [
        "Why must the lid be open?",
        "Vì sao phải mở nắp?"
       ],
       [
        "Be careful! Wear gloves and don't put your face over the steam.",
        "Cẩn thận! Đeo găng tay và không cúi mặt trên hơi nước."
       ],
       [
        "Open the simulation and take a screenshot.",
        "Mở mô phỏng và chụp màn hình."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân vai đọc oát kế – đọc cân – ghi; bắt đầu ghi khi nước đã sôi, đọc mỗi 2 phút; đeo găng tay, không cúi mặt trên miệng bình; nhóm thiếu dụng cụ xử lí số liệu mẫu. Nhóm làm trên máy; lớp không có máy tính xem GV trình chiếu và làm báo cáo trên giấy A3.",
      "en": "Each group shares the roles of reading the wattmeter, reading the balance and recording; they start recording when the water is boiling and take readings every 2 minutes; they wear gloves and do not lean over the container; groups without apparatus process the sample data. Groups work on computers; classes without computers watch T's demonstration and make the report on A3 paper.",
      "noi": [
       [
        "Start recording when the water is boiling. Read the balance every two minutes.",
        "Bắt đầu ghi khi nước đã sôi. Đọc cân sau mỗi hai phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc L và sai số; so sánh với kết quả SGK (2,24·10⁶ J/kg) và 2,26·10⁶ J/kg. Một nhóm nêu điều mô phỏng cho thấy mà thí nghiệm không thấy, và ngược lại.",
      "en": "Group representatives read out L and the error; they compare it with the textbook result (2.24×10⁶ J/kg) and with 2.26×10⁶ J/kg. One group says what the simulation shows that the experiment cannot show, and the other way round.",
      "noi": [
       [
        "What is your value of L? Compare it with 2.26 times ten to the six.",
        "Giá trị L của nhóm em là bao nhiêu? So sánh với 2,26 nhân mười mũ sáu."
       ],
       [
        "What can the simulation show that the experiment cannot?",
        "Mô phỏng cho thấy điều gì mà thí nghiệm không thấy?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt L = P(τQ − τP)/(mP − mQ); nguyên nhân sai số (hao phí nhiệt ra không khí, làm nóng bình; dây nối tì lên cân; nước bắn ra ngoài) và cách giảm. GV chốt: mô phỏng giúp hình dung, số liệu thật để kiểm chứng; giao hoàn thiện báo cáo ở nhà.",
      "en": "T sums up L = P(τQ − τP)/(mP − mQ), the sources of uncertainty (heat lost to the air and to the container, leads pressing on the balance, water splashing out) and how to reduce them. T concludes: a simulation helps us imagine, real data lets us check; Ss finish the report at home.",
      "noi": [
       [
        "L equals P times the time interval, divided by the mass of water that boils away.",
        "L bằng P nhân khoảng thời gian, chia cho khối lượng nước hoá hơi."
       ],
       [
        "A simulation helps us imagine; real data helps us check.",
        "Mô phỏng giúp ta hình dung; số liệu thật giúp ta kiểm chứng."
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
     17,
     19
    ],
    "tiet": 2,
    "phut": 28,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng Q = Lm, Q = mcΔT, hiệu suất vào bài tập; củng cố từ vựng.",
     "en": "Use Q = Lm, Q = mcΔT and efficiency in problems; practise vocabulary."
    },
    "noiDung": {
     "vi": "4 câu trắc nghiệm; 3 câu trả lời ngắn (ấm điện 1 000 W; 0,08 kg hơi nước ngưng tụ; đun 0,5 kg nước hiệu suất 75%); trò chơi hộp quà 8 hộp.",
     "en": "4 multiple-choice questions; 3 short-answer questions (a 1 000 W kettle; 0.08 kg of steam condensing; 0.5 kg of water at 75% efficiency); an 8-box mystery game."
    },
    "sanPham": {
     "vi": "Đáp án trắc nghiệm D, B, C, B; trả lời ngắn 0,13 kg; 204,3 kJ; 0,199 kg; điểm các đội.",
     "en": "Answers D, B, C, B; 0.13 kg; 204.3 kJ; 0.199 kg; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao trắc nghiệm, học sinh giơ thẻ (slide 17, 5 phút); giao trả lời ngắn theo cặp (slide 18, 5 phút); tổ chức hộp quà theo 4 đội (slide 19, 5 phút).",
      "en": "T gives the multiple-choice questions and Ss hold up answer cards (slide 17, 5 minutes); sets the short-answer questions for pairs (slide 18, 5 minutes); runs the mystery-box game for 4 teams (slide 19, 5 minutes).",
      "noi": [
       [
        "Hold up your answer card: A, B, C or D.",
        "Giơ thẻ đáp án: A, B, C hoặc D."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân/cặp; câu 3 phải kiểm tra trước năng lượng có ích có đủ đun sôi không (607 500 J > 157 500 J).",
      "en": "Ss work individually or in pairs; in question 3 they first check whether the useful energy is enough to bring the water to the boil (607 500 J > 157 500 J).",
      "noi": [
       [
        "First check: is the energy enough to bring the water to the boil?",
        "Trước hết kiểm tra: năng lượng có đủ đun sôi nước không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu đáp án, một em giải câu 3 trên bảng; đội trả lời bằng tiếng Anh được thưởng điểm.",
      "en": "Ss give their answers and one student solves question 3 on the board; a team that answers in English gets bonus points.",
      "noi": [
       [
        "Come to the board and show your working, please.",
        "Em lên bảng trình bày cách giải nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên đổi phút → giây; quên phần mcΔT; nhân thay vì chia hiệu suất.",
      "en": "T corrects common mistakes: forgetting to change minutes to seconds, forgetting the mcΔT part and multiplying by the efficiency instead of dividing.",
      "noi": [
       [
        "Almost right – remember to change minutes to seconds.",
        "Gần đúng rồi – nhớ đổi phút ra giây."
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
     20,
     25
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Giải thích các hiện tượng thực tế liên quan đến sự hoá hơi (bay hơi của nước biển, nồi hấp tiệt trùng). Hệ thống kiến thức, thuật ngữ của bài và của ba đại lượng c, λ, L; giao báo cáo số và nhiệm vụ AI về nhà.",
     "en": "Explain real situations about vaporization (sea water evaporating, autoclaves). Sum up the lesson and the three quantities c, λ, L; give the digital report and AI task as homework."
    },
    "noiDung": {
     "vi": "3 câu hỏi: làm muối ngày nắng gió; lạnh khi đứng trước gió sau khi tắm biển; nồi hấp dùng hơi nước áp suất cao; gợi ý trả lời. Ghép thẻ 10 cặp (kiểm tra nhanh từ vựng); (thêm) đúng/sai 6 câu; phần Ghi nhớ; nhiệm vụ về nhà, chuẩn bị Bài 7 (bảng hệ thống công thức).",
     "en": "3 questions: salt making on sunny, windy days; feeling cold in the wind after swimming; autoclaves using high-pressure steam; hints. A 10-pair matching game (quick vocabulary check); (extra) 6 true/false statements; the Remember box; homework, prepare Lesson 7 (a table of formulas)."
    },
    "sanPham": {
     "vi": "Câu trả lời của các nhóm; thêm một ví dụ về sự hoá hơi ở nhà. Kết quả ghép thẻ; (nếu chơi) đúng/sai: S – Đ – S – Đ – Đ – S; học sinh ghi nhiệm vụ về nhà.",
     "en": "Group answers; one more example of vaporization at home. Matching results; (if played) true/false: F – T – F – T – T – F; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao mỗi nhóm một câu hỏi (slide 20, 3 phút). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 21, 2 phút); nếu còn giờ, chơi đúng/sai (slide 22, 2 phút, phần thêm); chiếu tổng kết (slide 23, 1 phút); giao nhiệm vụ về nhà (slide 24, 1 phút).",
      "en": "T gives each group one question (slide 20, 3 minutes). T runs the card-matching game as a quick vocabulary check (slide 21, 2 minutes); if there is time, the true-or-false game (slide 22, 2 minutes, extra); T shows the summary (slide 23, 1 minute) and gives the homework (slide 24, 1 minute).",
      "noi": [
       [
        "Each group has one question. Discuss and explain.",
        "Mỗi nhóm một câu hỏi. Thảo luận và giải thích."
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận, liên hệ ruộng muối, tắm biển ở Phú Quốc. Học sinh chơi theo đội, sửa các câu sai, đọc to thuật ngữ tiếng Anh.",
      "en": "Groups discuss and link the ideas to salt fields and swimming in the sea on Phu Quoc. Ss play in teams, correct the false statements and read the English terms aloud.",
      "noi": [
       [
        "Why do you feel cold when you come out of the sea?",
        "Vì sao em thấy lạnh khi vừa tắm biển lên?"
       ],
       [
        "Read the word aloud when you match it.",
        "Đọc to từ khi ghép thẻ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi nhóm trình bày một câu, ưu tiên bằng tiếng Anh. Học sinh kể tên ba đại lượng “riêng” c, λ, L và đơn vị; trả lời lại câu hỏi khởi động.",
      "en": "Each group presents one answer, in English if possible. Ss name the three “specific” quantities c, λ and L with their units and answer the warm-up question again.",
      "noi": [
       [
        "You can say it in Vietnamese first, then we'll try in English.",
        "Em có thể nói bằng tiếng Việt trước, rồi ta thử nói bằng tiếng Anh."
       ],
       [
        "What are the units of c, lambda and L?",
        "Đơn vị của c, lambda và L là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: sự bay hơi thu nhiệt (Q = Lm), nhanh hơn khi nhiệt độ cao, có gió, mặt thoáng rộng; hơi nước áp suất cao nóng hơn 100 °C và toả nhiệt khi ngưng tụ. GV tổng kết, nhắc nộp báo cáo số và sơ đồ khối AI; chào lớp (slide 25).",
      "en": "T concludes: evaporation takes in heat (Q = Lm) and is faster at a higher temperature, in wind and with a larger surface area; high-pressure steam is hotter than 100 °C and gives out heat when it condenses. T sums up, reminds Ss to hand in the digital report and the AI block diagram and says goodbye (slide 25).",
      "noi": [
       [
        "Evaporation takes in heat, so it cools us down.",
        "Sự bay hơi thu nhiệt nên làm ta mát đi."
       ],
       [
        "To sum up, today we have learnt that Q equals L m.",
        "Tóm lại, hôm nay ta đã học Q = Lm."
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
    "vi": "Bài 6. Nhiệt hoá hơi riêng",
    "en": "Lesson 6. Specific latent heat of vaporization"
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
      "vi": "Thời lượng: 2 tiết · Tuần 6–7 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 6–7 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 6: specific latent heat of vaporization.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 6: Nhiệt hoá hơi riêng."
    ],
    [
     "How much heat turns one kilogram of boiling water into steam?",
     "Cần bao nhiêu nhiệt lượng để biến 1 kg nước sôi thành hơi?"
    ],
    [
     "We will learn the formula and then measure it for water.",
     "Chúng ta học công thức rồi đo đại lượng này cho nước."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 6, please.",
     "Các em mở sách đến Bài 6."
    ],
    [
     "Sit in your practical groups.",
     "Ngồi theo nhóm thực hành."
    ]
   ],
   "tu": [
    [
     "specific latent heat of vaporization",
     "/spəˈsɪfɪk ˈleɪtnt hiːt əv ˌveɪpəraɪˈzeɪʃn/",
     "nhiệt hoá hơi riêng"
    ],
    [
     "vaporization",
     "/ˌveɪpəraɪˈzeɪʃn/",
     "sự hoá hơi"
    ],
    [
     "steam",
     "/stiːm/",
     "hơi nước"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 6, 7, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Khái niệm nhiệt hoá hơi riêng (Q = Lm, Bảng 6.1, ví dụ), ứng dụng và tìm kiếm thông tin số, hoạt động AI (slide 2–11; slide 6 ô chữ là phần thêm). Tiết 2: II. Thực hành đo nhiệt hoá hơi riêng của nước, thí nghiệm ảo, luyện tập, vận dụng, củng cố, tổng kết (slide 12–25; slide 15 “Góc thí nghiệm” và slide 22 “Đúng hay sai?” là phần thêm). Chưa đối chiếu được PowerPoint KGV (tệp quá lớn, đọc ra rỗng) → soạn theo SGK và phụ lục; thầy nên lồng thêm hình ảnh từ PowerPoint của mình khi dạy."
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
       "vi": "**Kiến thức:** Nêu được định nghĩa nhiệt hoá hơi riêng.",
       "en": "**Knowledge:** State the definition of specific latent heat of vaporization."
      },
      {
       "vi": "**Kiến thức:** Thảo luận để thiết kế hoặc lựa chọn phương án, thực hiện phương án, đo được nhiệt hoá hơi riêng của nước bằng dụng cụ thực hành.",
       "en": "**Knowledge:** Discuss, design or choose a plan, carry it out and measure the specific latent heat of vaporization of water with practical apparatus."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức để giải bài tập và giải thích hiện tượng thực tế liên quan đến sự hoá hơi (sự bay hơi của nước biển, nồi hấp tiệt trùng…).",
       "en": "**Skills:** Use this knowledge to solve problems and explain everyday examples of vaporization (sea water evaporating, autoclaves…)."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm và trung thực khi thu thập, xử lí số liệu thực nghiệm.",
       "en": "**Attitudes:** Study hard and look for information; be responsible in group work and honest when you collect and process data."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Khái niệm nhiệt hoá hơi riêng · II. Thực hành đo nhiệt hoá hơi riêng của nước",
      "en": "Outline: I. Specific latent heat of vaporization · II. Practical: measuring the specific latent heat of vaporization of water"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "This lesson is like Lesson 5, but now the liquid turns into a gas.",
     "Bài này giống Bài 5, nhưng giờ chất lỏng chuyển thành chất khí."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between melting and vaporization?",
     "Nóng chảy và hoá hơi khác nhau thế nào?",
     "Melting: solid → liquid; vaporization: liquid → gas (nóng chảy: rắn → lỏng; hoá hơi: lỏng → khí)."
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
     "liquid",
     "/ˈlɪkwɪd/",
     "chất lỏng"
    ],
    [
     "gas",
     "/ɡæs/",
     "chất khí"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ; ví dụ nước biển bay hơi và nồi hấp tiệt trùng là ví dụ do phụ lục nêu."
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Dùng kĩ thuật tìm kiếm để khai thác thông tin, hình ảnh về ứng dụng của nhiệt hoá hơi (nồi hấp tiệt trùng…).",
         "en": "Use search techniques to find information and pictures about uses of latent heat of vaporization (autoclaves…)."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm thí nghiệm ảo để hình dung quá trình chuyển từ lỏng sang hơi.",
         "en": "Use virtual lab software to picture the change from liquid to vapour."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Chỉnh sửa, tích hợp số liệu đo nhiệt hoá hơi vào kiến thức đã có để tạo báo cáo số giàu minh chứng.",
         "en": "Edit and combine your measured data with what you know to make a digital report full of evidence."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu sơ lược cách AI dùng dữ liệu thực nghiệm để mô phỏng phân tử khi hoá hơi; đánh giá mô phỏng so với kết quả đo.",
         "en": "Understand roughly how AI uses experimental data to simulate molecules during vaporization; judge a simulation against measured results."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc đơn giản của hệ thống AI dự báo năng lượng cần để hoá hơi từ khối lượng, áp suất.",
         "en": "Describe the simple structure of an AI system that predicts the energy needed for vaporization from the mass and the pressure."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận thức khả năng của AI trong mô phỏng các quá trình chuyển thể phức tạp và dự báo thông số kĩ thuật trong các hệ thống nhiệt công nghiệp.",
      "en": "AI goal: see how AI can simulate complex changes of state and predict technical values in industrial heating systems."
     }
    }
   ],
   "giang": [
    [
     "Today we search for information, use a virtual lab and make a digital report.",
     "Hôm nay ta tìm kiếm thông tin, dùng thí nghiệm ảo và làm báo cáo số."
    ],
    [
     "We will also see how an AI system can predict energy, and how to check it.",
     "Ta cũng xem một hệ thống AI dự báo năng lượng thế nào và cách kiểm tra nó."
    ]
   ],
   "hoiGV": [
    [
     "Can an AI prediction be wrong? How do we check it?",
     "Dự báo của AI có thể sai không? Kiểm tra bằng cách nào?",
     "Yes; compare with a formula and with measurements (có; so với công thức và số đo)."
    ]
   ],
   "tu": [
    [
     "virtual lab",
     "/ˈvɜːtʃuəl læb/",
     "phòng thí nghiệm ảo"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 10 (1.1.NC1b), slide 11 (NLc, NLd), slide 16 (5.2.NC1b, 3.2.NC1a); mô phỏng, video ở slide 15."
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
        "specific latent heat of vaporization",
        "nhiệt hoá hơi riêng",
        "The specific latent heat of vaporization of a liquid is the thermal energy needed to change 1 kg of the liquid completely into vapor at a constant temperature."
       ],
       [
        "specific latent heat of fusion",
        "nhiệt nóng chảy riêng",
        "We must distinguish between specific latent heat of fusion and specific latent heat of vaporization."
       ],
       [
        "constant temperature",
        "nhiệt độ không đổi",
        "During the change from liquid to gas, the substance stays at a constant temperature."
       ],
       [
        "boiling point",
        "nhiệt độ sôi",
        "The specific latent heat is usually measured when the liquid is at its boiling point."
       ],
       [
        "vaporization",
        "sự hoá hơi",
        "Vaporization is the change of a substance from a liquid to a gas."
       ],
       [
        "vapor",
        "hơi / chất khí",
        "The heat supplied changes the liquid water completely into water vapor."
       ],
       [
        "standard pressure",
        "áp suất tiêu chuẩn",
        "Boiling points and specific latent heat values are often recorded at standard pressure."
       ],
       [
        "balance",
        "cái cân",
        "A digital balance is used to measure the mass of the water as it boils away over time."
       ],
       [
        "latent heat",
        "ẩn nhiệt",
        "We say “latent heat” because the energy changes the state of the substance, not its temperature."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Nhiệt lượng cần để hoá hơi hoàn toàn chất lỏng bằng nhiệt hoá hơi riêng nhân khối lượng.”",
       "en": "Useful language: “The thermal energy needed to vaporize the liquid completely equals the specific latent heat of vaporization times the mass.”"
      },
      {
       "vi": "Mẫu câu: “Bỏng hơi nước nặng hơn vì hơi nước toả thêm nhiệt khi ngưng tụ trên da.”",
       "en": "Useful language: “A steam burn is worse because the steam gives out extra heat when it condenses on the skin.”"
      },
      {
       "vi": "Mẫu câu: “Nhiệt hoá hơi riêng của nước đo được là … jun trên kilôgam.”",
       "en": "Useful language: “Our measured specific latent heat of vaporization of water is … joules per kilogram.”"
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
     "Listen and repeat: specific latent heat of vaporization, vapor, latent heat, standard pressure.",
     "Nghe và nhắc lại: specific latent heat of vaporization, vapor, latent heat, standard pressure."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “nhiệt độ sôi”?",
     "Từ nào có nghĩa là “nhiệt độ sôi”?",
     "Boiling point."
    ],
    [
     "Why do we call it “latent” heat?",
     "Vì sao gọi là nhiệt “ẩn”?",
     "The energy changes the state, not the temperature (năng lượng làm đổi thể, không làm đổi nhiệt độ)."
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
     "vaporization",
     "/ˌveɪpəraɪˈzeɪʃn/",
     "sự hoá hơi"
    ],
    [
     "vapor (vapour)",
     "/ˈveɪpə(r)/",
     "hơi"
    ],
    [
     "latent",
     "/ˈleɪtnt/",
     "ẩn"
    ],
    [
     "standard pressure",
     "/ˈstændəd ˈpreʃə(r)/",
     "áp suất tiêu chuẩn"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (vaporization, vapor, latent); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt bài (cả tiết thực hành); cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: specific latent heat of vaporization, boiling point, balance, latent heat). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.6 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: tài liệu viết kiểu Mĩ “vapor, vaporization”, trong bài giảng còn gặp kiểu Anh “vapour, vaporisation” – cả hai đều đúng; tài liệu và SGK cùng kí hiệu L (Q = Lm). Bảng từ thay vai trò làm quen từ mới của ô chữ (slide 6, nay là phần thêm)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao bỏng hơi nước nguy hiểm hơn bỏng nước sôi?",
    "en": "Period 1 · Activity 1. Warm-up: why is a steam burn worse than a boiling-water burn?"
   },
   "tieu": {
    "vi": "Bỏng hơi nước hay bỏng nước sôi nặng hơn?",
    "en": "Which burns worse: steam or boiling water?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khi mở nắp nồi cơm điện hay nồi luộc, ta dễ bị **bỏng hơi nước** ở 100 °C. Người ta nói bỏng hơi nước thường nặng hơn bỏng nước sôi cũng ở 100 °C.",
      "en": "When we open a rice cooker or a pot, we can get a **steam burn** at 100 °C. People say a steam burn is often worse than a burn from boiling water, also at 100 °C."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em dự đoán vì sao?",
       "en": "What is your guess? Why?"
      },
      "chon": [
       {
        "vi": "Hơi nước nóng hơn 100 °C rất nhiều.",
        "en": "Steam is much hotter than 100 °C."
       },
       {
        "vi": "Khi gặp da, hơi nước ngưng tụ và toả thêm một nhiệt lượng rất lớn.",
        "en": "On the skin, steam condenses and gives out a very large extra amount of heat."
       },
       {
        "vi": "Nước sôi không truyền nhiệt.",
        "en": "Boiling water does not transfer heat."
       },
       {
        "vi": "Hơi nước có khối lượng lớn hơn.",
        "en": "Steam has a larger mass."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Hơi nước ngưng tụ trên da toả ra nhiệt hoá hơi (rất lớn), rồi nước ngưng mới nguội đi. Ta sẽ tính ở slide 9.",
       "en": "Steam condensing on the skin gives out the (very large) latent heat, and then the water cools down. We calculate it on slide 9."
      }
     }
    }
   ],
   "giang": [
    [
     "Be careful when you open a rice cooker. The steam can burn you.",
     "Cẩn thận khi mở nồi cơm điện. Hơi nước có thể làm em bỏng."
    ],
    [
     "Steam and boiling water are both at 100 degrees. Why is steam worse?",
     "Hơi nước và nước sôi đều ở 100 độ. Vì sao hơi nước nguy hiểm hơn?"
    ]
   ],
   "hoiGV": [
    [
     "What happens to steam when it touches a cold surface?",
     "Hơi nước gặp bề mặt lạnh thì sao?",
     "It condenses into water drops (ngưng tụ thành giọt nước)."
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
     "burn",
     "/bɜːn/",
     "vết bỏng; làm bỏng"
    ],
    [
     "condense",
     "/kənˈdens/",
     "ngưng tụ"
    ],
    [
     "rice cooker",
     "/raɪs ˈkʊkə(r)/",
     "nồi cơm điện"
    ]
   ],
   "meo": "Tình huống khởi động soạn theo câu hỏi trong SGK/trang bài học (vì sao bỏng hơi nước nặng hơn bỏng nước sôi) do chưa đọc được PowerPoint KGV. Chỉ cho học sinh dự đoán; kết luận và số liệu ở slide 9. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút); để bù, ô chữ (slide 6) chuyển thành phần thêm vì bảng từ đã thay vai trò làm quen từ mới – tiết 1 từ 44 lên 48 rồi về 44 phút; tiết 2 vốn 46 phút, chuyển trò Đúng hay sai (slide 22) thành phần thêm → 44 phút."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao bỏng hơi nước nguy hiểm hơn bỏng nước sôi?",
    "en": "Period 1 · Activity 1. Warm-up: why is a steam burn worse than a boiling-water burn?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "STEAM",
      "hang": [
       {
        "dap": "SWEAT",
        "vt": 0,
        "goiY": {
         "vi": "Mồ hôi – bay hơi trên da làm cơ thể mát.",
         "en": "It evaporates from your skin and cools your body."
        }
       },
       {
        "dap": "KETTLE",
        "vt": 2,
        "goiY": {
         "vi": "Ấm đun nước.",
         "en": "We boil water in it."
        }
       },
       {
        "dap": "EVAPORATION",
        "vt": 0,
        "goiY": {
         "vi": "Sự bay hơi – hoá hơi ở mặt thoáng chất lỏng.",
         "en": "Vaporization at the surface of a liquid."
        }
       },
       {
        "dap": "BALANCE",
        "vt": 1,
        "goiY": {
         "vi": "Cái cân – dùng để đo khối lượng.",
         "en": "We measure mass with it."
        }
       },
       {
        "dap": "MERCURY",
        "vt": 0,
        "goiY": {
         "vi": "Thuỷ ngân – kim loại lỏng, sôi ở 357 °C.",
         "en": "A liquid metal that boils at 357 °C."
        }
       }
      ],
      "loiKet": {
       "vi": "STEAM – hơi nước: hôm nay ta tìm nhiệt lượng để biến nước thành hơi!",
       "en": "STEAM – today we find the heat that turns water into steam!"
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
     "STEAM (hơi nước)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ]
   ],
   "tu": [
    [
     "sweat",
     "/swet/",
     "mồ hôi"
    ],
    [
     "kettle",
     "/ˈketl/",
     "ấm đun nước"
    ],
    [
     "evaporation",
     "/ɪˌvæpəˈreɪʃn/",
     "sự bay hơi"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài. Các hàng gắn với sự hoá hơi (mồ hôi, ấm đun, bay hơi) và dụng cụ thực hành (cân). Từ rà soát 13/12/2026 là phần thêm (them): chỉ chơi khi tiết 1 còn giờ, vì bảng từ vựng slide 4 đã giới thiệu từ mới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt hoá hơi riêng",
    "en": "Period 1 · Activity 2.1. Specific latent heat of vaporisation"
   },
   "tieu": {
    "vi": "1. Hệ thức tính nhiệt lượng làm chất lỏng hoá hơi",
    "en": "1. The heat needed to vaporize a liquid"
   },
   "khoi": [
    {
     "hinh": "vl12-bai05/do-thi-chuyen-the.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị nhiệt độ của nước theo thời gian nhận nhiệt: AB nước đá nóng lên; BC nóng chảy ở 0 độ C; CD nước nóng lên đến 100 độ C; DE nằm ngang ở 100 độ C khi nước sôi",
     "chu": {
      "vi": "Trên đoạn DE nước sôi: vẫn nhận nhiệt nhưng nhiệt độ không đổi; nhiệt lượng dùng để chuyển nước thành hơi.",
      "en": "On DE the water boils: it still takes in heat but its temperature stays the same; the heat turns water into steam."
     }
    },
    {
     "p": {
      "vi": "Nhiệt lượng cần cung cấp cho một lượng chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi phụ thuộc **khối lượng** và **bản chất** của chất lỏng, tỉ lệ thuận với khối lượng: **Q = Lm**",
      "en": "The heat needed to vaporize a liquid completely at a constant temperature depends on its **mass** and its **substance**, and is directly proportional to the mass: **Q = Lm**"
     }
    },
    {
     "ds": [
      {
       "vi": "Q (J): nhiệt lượng cần cung cấp; m (kg): khối lượng chất lỏng hoá hơi; L (J/kg): nhiệt hoá hơi riêng của chất lỏng.",
       "en": "Q (J): the heat supplied; m (kg): the mass of liquid that vaporizes; L (J/kg): the specific latent heat of vaporization of the liquid."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at section DE. The water is boiling at 100 degrees.",
     "Nhìn đoạn DE. Nước đang sôi ở 100 độ."
    ],
    [
     "The heat does not raise the temperature. It turns water into steam.",
     "Nhiệt lượng không làm tăng nhiệt độ. Nó biến nước thành hơi."
    ],
    [
     "Heat equals L times mass.",
     "Nhiệt lượng bằng L nhân khối lượng."
    ]
   ],
   "hoiGV": [
    [
     "Compare Q = λm and Q = Lm. What is the same?",
     "So sánh Q = λm và Q = Lm. Điểm nào giống nhau?",
     "Both: heat for a change of state at constant temperature, proportional to mass (đều là nhiệt chuyển thể ở nhiệt độ không đổi, tỉ lệ với m)."
    ],
    [
     "Is section DE longer or shorter than BC? Why?",
     "Đoạn DE dài hay ngắn hơn BC? Vì sao?",
     "Longer: L of water is much larger than λ of ice (dài hơn vì L của nước lớn hơn nhiều so với λ của nước đá)."
    ]
   ],
   "lenh": [
    [
     "Copy the formula Q = Lm into your notebook.",
     "Chép công thức Q = Lm vào vở."
    ]
   ],
   "tu": [
    [
     "boil",
     "/bɔɪl/",
     "sôi, đun sôi"
    ],
    [
     "boiling point",
     "/ˈbɔɪlɪŋ pɔɪnt/",
     "nhiệt độ sôi"
    ],
    [
     "vapour",
     "/ˈveɪpə(r)/",
     "hơi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, đàm thoại gợi mở · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo SGK mục I.1 (hệ thức Q = Lm). Dùng lại đồ thị chuyển thể của Bài 5 (đoạn DE). Lưu ý: sự hoá hơi gồm bay hơi (ở mọi nhiệt độ, tại mặt thoáng) và sôi (ở nhiệt độ sôi, trong lòng chất lỏng)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt hoá hơi riêng",
    "en": "Period 1 · Activity 2.1. Specific latent heat of vaporisation"
   },
   "tieu": {
    "vi": "2. Định nghĩa nhiệt hoá hơi riêng",
    "en": "2. Definition of specific latent heat of vaporization"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Định nghĩa:** Nhiệt hoá hơi riêng của một chất lỏng là nhiệt lượng cần để làm cho **1 kg** chất lỏng đó **hoá hơi hoàn toàn ở một nhiệt độ xác định**.",
         "en": "**Definition:** The specific latent heat of vaporization of a liquid is the heat needed to turn **1 kg** of it **completely into vapour at a fixed temperature**."
        }
       },
       {
        "p": {
         "vi": "Kí hiệu: **L** · Đơn vị: **J/kg** · L = Q/m",
         "en": "Symbol: **L** · Unit: **J/kg** · L = Q/m"
        }
       },
       {
        "p": {
         "vi": "Chất lỏng hoá hơi được ở nhiều nhiệt độ; thường L tăng khi nhiệt độ giảm. Nước: 2,26·10⁶ J/kg ở 100 °C; 2,39·10⁶ J/kg ở 50 °C.",
         "en": "A liquid can vaporize at many temperatures; usually L gets larger as the temperature falls. Water: 2.26×10⁶ J/kg at 100 °C; 2.39×10⁶ J/kg at 50 °C."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Chất lỏng (Bảng 6.1)",
           "en": "Liquid (Table 6.1)"
          },
          {
           "vi": "Nhiệt độ sôi (°C)",
           "en": "Boiling point (°C)"
          },
          {
           "vi": "L (J/kg)",
           "en": "L (J/kg)"
          }
         ],
         "hang": [
          [
           {
            "vi": "Nước",
            "en": "Water"
           },
           {
            "vi": "100",
            "en": "100"
           },
           {
            "vi": "2,26·10⁶",
            "en": "2.26×10⁶"
           }
          ],
          [
           {
            "vi": "Rượu",
            "en": "Alcohol (ethanol)"
           },
           {
            "vi": "78",
            "en": "78"
           },
           {
            "vi": "0,857·10⁶",
            "en": "0.857×10⁶"
           }
          ],
          [
           {
            "vi": "Thuỷ ngân",
            "en": "Mercury"
           },
           {
            "vi": "357",
            "en": "357"
           },
           {
            "vi": "0,285·10⁶",
            "en": "0.285×10⁶"
           }
          ],
          [
           {
            "vi": "Ether",
            "en": "Ether"
           },
           {
            "vi": "34,5",
            "en": "34.5"
           },
           {
            "vi": "0,40·10⁶",
            "en": "0.40×10⁶"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Giá trị gần đúng ở nhiệt độ sôi, dưới áp suất tiêu chuẩn.",
         "en": "Approximate values at the boiling point, at standard pressure."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "L is the heat needed to turn one kilogram of liquid into vapour.",
     "L là nhiệt lượng cần để biến 1 kg chất lỏng thành hơi."
    ],
    [
     "Water has a very large value: two point two six million joules per kilogram.",
     "Nước có giá trị rất lớn: 2,26 triệu jun trên kilôgam."
    ],
    [
     "That is almost seven times the latent heat of fusion of ice.",
     "Gần gấp bảy lần nhiệt nóng chảy riêng của nước đá."
    ]
   ],
   "hoiGV": [
    [
     "What does “L of water is 2.26×10⁶ J/kg” mean?",
     "“L của nước là 2,26·10⁶ J/kg” nghĩa là gì?",
     "1 kg of water at 100 °C needs 2.26×10⁶ J to become steam (1 kg nước ở 100 °C cần 2,26·10⁶ J để hoá hơi hết)."
    ],
    [
     "Which liquid in the table boils most easily?",
     "Chất lỏng nào trong bảng dễ sôi nhất?",
     "Ether: it boils at 34.5 °C (ether, sôi ở 34,5 °C)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition and the table.",
     "Chép định nghĩa và bảng."
    ]
   ],
   "tu": [
    [
     "alcohol",
     "/ˈælkəhɒl/",
     "rượu (cồn)"
    ],
    [
     "mercury",
     "/ˈmɜːkjəri/",
     "thuỷ ngân"
    ],
    [
     "fixed temperature",
     "/fɪkst ˈtemprətʃə(r)/",
     "nhiệt độ xác định"
    ]
   ],
   "meo": "Theo SGK mục I.2 và Bảng 6.1 (giá trị theo trang bài học bai/vl12-b06). Đã kiểm tra: 2,26·10⁶ / 3,34·10⁵ ≈ 6,8 lần. Nhắc học sinh: định nghĩa L ghi “ở một nhiệt độ xác định” (không nhất thiết là nhiệt độ sôi)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt hoá hơi riêng",
    "en": "Period 1 · Activity 2.1. Specific latent heat of vaporisation"
   },
   "tieu": {
    "vi": "Ví dụ: tính nhiệt lượng và giải thích bỏng hơi nước",
    "en": "Examples: calculating heat and explaining steam burns"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1.** Tính nhiệt lượng cần để 10 kg nước ở 25 °C chuyển hoàn toàn thành hơi ở 100 °C (c = 4 200 J/kg.K; L = 2,26·10⁶ J/kg).",
         "en": "**Example 1.** Find the heat needed to turn 10 kg of water at 25 °C completely into steam at 100 °C (c = 4 200 J/kg·K; L = 2.26×10⁶ J/kg)."
        }
       },
       {
        "ds": [
         {
          "vi": "Đun nóng đến 100 °C: Q₁ = mcΔT = 10 · 4 200 · 75 = 3,15·10⁶ J.",
          "en": "Warm to 100 °C: Q₁ = mcΔT = 10 × 4 200 × 75 = 3.15×10⁶ J."
         },
         {
          "vi": "Hoá hơi: Q₂ = Lm = 2,26·10⁶ · 10 = 2,26·10⁷ J.",
          "en": "Vaporize: Q₂ = Lm = 2.26×10⁶ × 10 = 2.26×10⁷ J."
         },
         {
          "vi": "Q = Q₁ + Q₂ = 2,575·10⁷ J ≈ **2,58·10⁷ J**; Q₂ lớn gấp khoảng 7 lần Q₁.",
          "en": "Q = Q₁ + Q₂ = 2.575×10⁷ J ≈ **2.58×10⁷ J**; Q₂ is about 7 times Q₁."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** So sánh nhiệt lượng toả ra khi 1 g hơi nước ở 100 °C và 1 g nước ở 100 °C chạm da rồi nguội đến 37 °C.",
         "en": "**Example 2.** Compare the heat given out when 1 g of steam at 100 °C and 1 g of water at 100 °C touch the skin and cool to 37 °C."
        }
       },
       {
        "ds": [
         {
          "vi": "Nước: Q = mcΔT = 0,001 · 4 200 · 63 ≈ 265 J.",
          "en": "Water: Q = mcΔT = 0.001 × 4 200 × 63 ≈ 265 J."
         },
         {
          "vi": "Hơi nước: ngưng tụ Lm = 0,001 · 2,26·10⁶ = 2 260 J, rồi nguội thêm 265 J → Q ≈ 2 525 J.",
          "en": "Steam: condensing gives Lm = 0.001 × 2.26×10⁶ = 2 260 J, then cooling gives 265 J more → Q ≈ 2 525 J."
         },
         {
          "vi": "Hơi nước toả nhiệt gấp khoảng **9,5 lần** → bỏng nặng hơn.",
          "en": "Steam gives out about **9.5 times** as much heat → a worse burn."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First the water warms up to 100 degrees. Then it turns into steam.",
     "Trước hết nước nóng lên tới 100 độ. Sau đó chuyển thành hơi."
    ],
    [
     "The second step needs about seven times more heat.",
     "Giai đoạn thứ hai cần nhiều nhiệt hơn khoảng bảy lần."
    ],
    [
     "When steam condenses, it gives this heat back. That is why steam burns are serious.",
     "Khi hơi nước ngưng tụ, nó trả lại nhiệt này. Vì vậy bỏng hơi nước rất nặng."
    ]
   ],
   "hoiGV": [
    [
     "Why does a pot of water take so long to boil dry?",
     "Vì sao nồi nước đun cạn rất lâu?",
     "L of water is very large (L của nước rất lớn)."
    ],
    [
     "What should you do when you open a pot of boiling water?",
     "Khi mở nắp nồi nước sôi em nên làm gì?",
     "Open the lid away from you and keep your face back (mở nắp hướng ra xa, lùi mặt lại)."
    ]
   ],
   "lenh": [
    [
     "Solve example 1 in your notebook before you look at the answer.",
     "Giải ví dụ 1 vào vở trước khi xem đáp án."
    ]
   ],
   "tu": [
    [
     "condensation",
     "/ˌkɒndenˈseɪʃn/",
     "sự ngưng tụ"
    ],
    [
     "scald",
     "/skɔːld/",
     "bỏng (do nước nóng, hơi nước)"
    ],
    [
     "give out",
     "/ɡɪv aʊt/",
     "toả ra"
    ]
   ],
   "meo": "Ví dụ 1 theo trang bài học (dạng ví dụ SGK). Ví dụ 2 soạn thêm để trả lời câu hỏi khởi động. Đã tính lại: 3 150 000 + 22 600 000 = 25 750 000 J; tỉ số 7,17; 2 260 + 264,6 = 2 524,6 J; tỉ số 9,54."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt hoá hơi riêng",
    "en": "Period 1 · Activity 2.1. Specific latent heat of vaporisation"
   },
   "tieu": {
    "vi": "Ứng dụng của nhiệt hoá hơi – tìm kiếm thông tin số",
    "en": "Uses of latent heat of vaporization – searching for digital information"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ứng dụng",
        "en": "Use"
       },
       {
        "vi": "Vai trò của sự hoá hơi",
        "en": "Role of vaporization"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nồi hấp tiệt trùng (y tế)",
         "en": "Autoclave (in hospitals)"
        },
        {
         "vi": "Hơi nước áp suất cao (khoảng 121 °C) ngưng tụ trên dụng cụ, truyền rất nhiều nhiệt, diệt vi khuẩn.",
         "en": "High-pressure steam (about 121 °C) condenses on the tools, gives out a lot of heat and kills bacteria."
        }
       ],
       [
        {
         "vi": "Máy điều hoà, tủ lạnh",
         "en": "Air conditioners, fridges"
        },
        {
         "vi": "Chất làm lạnh hoá hơi trong dàn lạnh, thu nhiệt của không khí trong phòng.",
         "en": "The refrigerant vaporizes in the indoor unit and takes heat from the room air."
        }
       ],
       [
        {
         "vi": "Làm muối từ nước biển",
         "en": "Making salt from sea water"
        },
        {
         "vi": "Nắng cung cấp nhiệt cho nước biển bay hơi, muối ở lại.",
         "en": "Sunlight gives the heat for sea water to evaporate; the salt stays."
        }
       ],
       [
        {
         "vi": "Đổ mồ hôi",
         "en": "Sweating"
        },
        {
         "vi": "Mồ hôi bay hơi thu nhiệt của da, làm cơ thể mát.",
         "en": "Sweat takes heat from the skin as it evaporates and cools the body."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**1.1.NC1b:** mỗi nhóm tìm 1 hình ảnh và 3 thông tin về nồi hấp tiệt trùng (nhiệt độ, áp suất, thời gian hấp). Kĩ thuật: từ khoá chính xác (“nồi hấp tiệt trùng” + “nguyên lí”), dùng dấu ngoặc kép, lọc theo hình ảnh, ưu tiên trang của bệnh viện, trường đại học; ghi nguồn.",
      "en": "**1.1.NC1b:** each group finds 1 picture and 3 facts about autoclaves (temperature, pressure, time). Tips: exact keywords (“autoclave” + “how it works”), quotation marks, the image filter, prefer hospital and university sites; write the source."
     }
    }
   ],
   "giang": [
    [
     "Hospitals use steam to clean their tools. This machine is an autoclave.",
     "Bệnh viện dùng hơi nước để tiệt trùng dụng cụ. Thiết bị này là nồi hấp tiệt trùng."
    ],
    [
     "Use exact keywords and check where the information comes from.",
     "Dùng từ khoá chính xác và kiểm tra thông tin đến từ đâu."
    ]
   ],
   "hoiGV": [
    [
     "Why is steam better than hot water for killing bacteria?",
     "Vì sao hơi nước diệt khuẩn tốt hơn nước nóng?",
     "Steam is hotter under pressure and gives out latent heat when it condenses (hơi nóng hơn khi có áp suất và toả nhiệt hoá hơi khi ngưng tụ)."
    ],
    [
     "How do people in Phú Quốc and nearby coasts use evaporation?",
     "Người dân vùng biển dùng sự bay hơi thế nào?",
     "Drying fish and squid, making salt (phơi khô cá mực, làm muối)."
    ]
   ],
   "lenh": [
    [
     "You have four minutes to search. Write the source of each fact.",
     "Các em có bốn phút để tìm. Ghi nguồn của từng thông tin."
    ]
   ],
   "tu": [
    [
     "autoclave",
     "/ˈɔːtəʊkleɪv/",
     "nồi hấp tiệt trùng"
    ],
    [
     "refrigerant",
     "/rɪˈfrɪdʒərənt/",
     "chất làm lạnh"
    ],
    [
     "bacteria",
     "/bækˈtɪəriə/",
     "vi khuẩn"
    ],
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ]
   ],
   "meo": "Theo SGK (ứng dụng: điều hoà, dàn lạnh, nồi hấp tiệt trùng, xử lí rác thải) và phụ lục (bay hơi của nước biển, nồi hấp). Hoạt động cho năng lực số 1.1.NC1b. Không có mạng: giáo viên chuẩn bị sẵn 3 phiếu thông tin in, học sinh lọc và chọn thông tin đáng tin."
  },
  {
   "phut": 9,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Xây dựng khái niệm nhiệt hoá hơi riêng",
    "en": "Period 1 · Activity 2.1. Specific latent heat of vaporisation"
   },
   "tieu": {
    "vi": "Hoạt động AI: hệ thống dự báo năng lượng hoá hơi",
    "en": "AI task: a system that predicts the energy for vaporization"
   },
   "khoi": [
    {
     "hinh": "vl12-bai06/he-thong-ai.svg",
     "w": 800,
     "h": 360,
     "alt": "Sơ đồ khối: đầu vào (khối lượng, áp suất, nhiệt độ ban đầu, chất) đi vào mô hình AI học từ số liệu đo, cho kết quả năng lượng Q; mũi tên kiểm tra quay lại bằng công thức Q = mcΔT + Lm và số đo thực hành",
     "chu": {
      "vi": "NLd: cấu trúc đơn giản của một hệ thống AI dự báo năng lượng cần để hoá hơi.",
      "en": "NLd: the simple structure of an AI system that predicts the energy needed for vaporization."
     }
    },
    {
     "ds": [
      {
       "vi": "**NLc:** AI có thể học từ dữ liệu thực nghiệm để mô phỏng chuyển động của các phân tử khi hoá hơi (phân tử nhanh thoát khỏi mặt thoáng). Mô phỏng chỉ đáng tin khi kết quả gần với số đo thật.",
       "en": "**NLc:** AI can learn from experimental data to simulate molecules during vaporization (fast molecules escape from the surface). A simulation is trustworthy only if it agrees with real measurements."
      },
      {
       "vi": "**Thử kiểm chứng:** giả sử một “hệ thống AI” dự báo: đun 2 kg nước từ 30 °C đến hoá hơi hết ở 100 °C cần 5,1·10⁶ J. Em tính lại: Q = 2 · 4 200 · 70 + 2,26·10⁶ · 2 = 5,108·10⁶ J ≈ 5,1·10⁶ J → dự báo khớp.",
       "en": "**Check it:** suppose an “AI system” predicts that heating 2 kg of water from 30 °C and vaporizing it all at 100 °C needs 5.1×10⁶ J. You calculate: Q = 2 × 4 200 × 70 + 2.26×10⁶ × 2 = 5.108×10⁶ J ≈ 5.1×10⁶ J → the prediction agrees."
      },
      {
       "vi": "Nếu áp suất tăng (như trong nồi hấp), nhiệt độ sôi tăng → mô hình phải có **áp suất** là một đầu vào.",
       "en": "If the pressure rises (as in an autoclave), the boiling point rises → the model needs **pressure** as an input."
      }
     ]
    }
   ],
   "giang": [
    [
     "An AI system has inputs, a model and an output.",
     "Một hệ thống AI có đầu vào, mô hình và đầu ra."
    ],
    [
     "The model learns from measured data, like our practical data.",
     "Mô hình học từ số liệu đo, giống số liệu thực hành của chúng ta."
    ],
    [
     "Always check the output with physics: Q equals m c delta T plus L m.",
     "Luôn kiểm tra đầu ra bằng vật lí: Q bằng m c delta T cộng L m."
    ]
   ],
   "hoiGV": [
    [
     "Which inputs does the system need? Why?",
     "Hệ thống cần những đầu vào nào? Vì sao?",
     "Mass, start temperature, pressure, substance – they change Q (khối lượng, nhiệt độ đầu, áp suất, chất – đều làm Q thay đổi)."
    ],
    [
     "If the AI says 5.1×10⁵ J, what is wrong?",
     "Nếu AI cho 5,1·10⁵ J thì sai ở đâu?",
     "Ten times too small; maybe a wrong unit or L (nhỏ gấp 10 lần; có thể sai đơn vị hoặc sai L)."
    ]
   ],
   "lenh": [
    [
     "In groups, draw your own block diagram for an air conditioner.",
     "Theo nhóm, vẽ sơ đồ khối của em cho một máy điều hoà."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "block diagram",
     "/blɒk ˈdaɪəɡræm/",
     "sơ đồ khối"
    ],
    [
     "molecule",
     "/ˈmɒlɪkjuːl/",
     "phân tử"
    ]
   ],
   "meo": "Hoạt động cho mục tiêu AI và khung 3439 NLc, NLd (Phụ lục I/III). “Hệ thống AI” chỉ là tình huống giả định để tập kiểm chứng. Đã tính: 588 000 + 4 520 000 = 5 108 000 J. Nhóm khá có thể thử nhập đề vào chatbot rồi so sánh với lời giải của mình. Không có mạng vẫn dạy được."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hành đo nhiệt hoá hơi riêng của nước",
    "en": "Period 1 · Activity 2.2. Practical: measuring the specific latent heat of vaporisation of water"
   },
   "tieu": {
    "vi": "II. Thực hành đo nhiệt hoá hơi riêng của nước – chuẩn bị",
    "en": "II. Practical: measuring the specific latent heat of vaporization of water – preparation"
   },
   "khoi": [
    {
     "hinh": "vl12-bai06/bo-tri-thi-nghiem.svg",
     "w": 800,
     "h": 380,
     "alt": "Sơ đồ: biến thế nguồn nối oát kế có đo thời gian, nối dây điện trở trong nhiệt lượng kế mở nắp chứa nước nóng đang sôi; nhiệt kế chỉ 100 độ C; nhiệt lượng kế đặt trên cân điện tử chỉ 0,2448 kg; hơi nước bốc lên",
     "chu": {
      "vi": "Dụng cụ: (1) biến thế nguồn, (2) oát kế có đo thời gian, (3) nhiệt kế điện tử/cảm biến, (4) nhiệt lượng kế có dây điện trở, (5) cân điện tử, dây nối, một lượng nước nóng.",
      "en": "Apparatus: (1) power supply, (2) wattmeter with timer, (3) electronic thermometer or sensor, (4) calorimeter with a heating wire, (5) electronic balance, leads, some hot water."
     }
    },
    {
     "ds": [
      {
       "vi": "**Mục đích:** xác định nhiệt hoá hơi riêng của nước ở nhiệt độ sôi.",
       "en": "**Aim:** find the specific latent heat of vaporization of water at its boiling point."
      },
      {
       "vi": "**Phương án:** từ Q = Lm → cần đo nhiệt lượng Q cung cấp cho nước đang sôi (Q = P·τ, lấy từ nguồn điện qua dây điện trở) và **khối lượng nước đã hoá hơi** m (hiệu số chỉ của cân).",
       "en": "**Plan:** from Q = Lm → measure the heat Q given to the boiling water (Q = P·τ, from the supply through the heating wire) and the **mass of water that has vaporized** m (the drop in the balance reading)."
      }
     ]
    }
   ],
   "giang": [
    [
     "The calorimeter stands on the balance. The lid is open, so the steam can escape.",
     "Nhiệt lượng kế đặt trên cân. Nắp mở để hơi nước thoát ra."
    ],
    [
     "The balance reading goes down as the water boils away.",
     "Số chỉ của cân giảm dần khi nước sôi và hoá hơi."
    ],
    [
     "Heat equals power times time.",
     "Nhiệt lượng bằng công suất nhân thời gian."
    ]
   ],
   "hoiGV": [
    [
     "Why do we start with hot water, not cold water?",
     "Vì sao dùng nước nóng chứ không dùng nước lạnh?",
     "To reach boiling quickly and save time (để nhanh sôi, tiết kiệm thời gian)."
    ],
    [
     "Why must the lid be open?",
     "Vì sao phải mở nắp?",
     "So the steam leaves and the mass really decreases (để hơi thoát ra, khối lượng thực sự giảm)."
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
     "electronic balance",
     "/ɪˌlekˈtrɒnɪk ˈbæləns/",
     "cân điện tử"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo SGK mục II (mục đích, dụng cụ như Bài 4 – Hình 4.1, thiết kế phương án) và tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” trong Drive của thầy. Sơ đồ vẽ lại, số trên màn hình chỉ minh hoạ."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thực hành đo nhiệt hoá hơi riêng của nước",
    "en": "Period 1 · Activity 2.2. Practical: measuring the specific latent heat of vaporisation of water"
   },
   "tieu": {
    "vi": "Tiến hành thí nghiệm",
    "en": "Method"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đặt nhiệt lượng kế lên cân. Đổ nước nóng vào nhiệt lượng kế; xác định khối lượng nước.",
       "en": "Put the calorimeter on the balance. Pour hot water in; find the mass of the water."
      },
      {
       "vi": "Tháo nắp bình ra khỏi nhiệt lượng kế.",
       "en": "Take the lid off the calorimeter."
      },
      {
       "vi": "Nối oát kế với dây điện trở và nguồn điện.",
       "en": "Connect the wattmeter to the heating wire and the power supply."
      },
      {
       "vi": "Đặt dây điện trở vào nhiệt lượng kế sao cho toàn bộ dây chìm trong nước.",
       "en": "Put the heating wire in the calorimeter so it is fully under water."
      },
      {
       "vi": "Bật nguồn điện.",
       "en": "Switch on the power."
      },
      {
       "vi": "Đun sôi nước. Khi nước đã sôi, cứ sau 2 phút đọc công suất trên oát kế và khối lượng trên cân, ghi vào bảng.",
       "en": "Boil the water. Once it is boiling, every 2 minutes read the power and the mass, and record them."
      },
      {
       "vi": "Tắt nguồn điện.",
       "en": "Switch off the power."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**An toàn:** nước sôi và hơi nước gây bỏng – không cúi mặt trên miệng bình, dùng găng tay cách nhiệt; không để dây điện tì lên cân; tắt nguồn trước khi nước cạn để dây điện trở không bị hỏng.",
      "en": "**Safety:** boiling water and steam burn – keep your face away from the top, use heat-proof gloves; do not let the leads press on the balance; switch off before the water level gets low so the wire is not damaged."
     }
    }
   ],
   "giang": [
    [
     "Follow the seven steps. Start timing when the water is boiling.",
     "Làm theo bảy bước. Bắt đầu tính giờ khi nước đã sôi."
    ],
    [
     "Every two minutes, read the power and the mass.",
     "Cứ hai phút, đọc công suất và khối lượng."
    ],
    [
     "Keep your face away from the steam.",
     "Giữ mặt tránh xa hơi nước."
    ]
   ],
   "hoiGV": [
    [
     "Why do we start recording only after the water boils?",
     "Vì sao chỉ bắt đầu ghi số liệu khi nước đã sôi?",
     "Before that, heat also raises the temperature (trước đó nhiệt còn làm tăng nhiệt độ)."
    ],
    [
     "Why must the leads not touch the balance?",
     "Vì sao dây nối không được tì lên cân?",
     "They push on the balance and change the reading (làm sai số chỉ của cân)."
    ]
   ],
   "lenh": [
    [
     "Wear your gloves before you touch the calorimeter.",
     "Đeo găng tay trước khi chạm vào nhiệt lượng kế."
    ],
    [
     "Switch off the power when you finish.",
     "Tắt nguồn khi làm xong."
    ]
   ],
   "tu": [
    [
     "lid",
     "/lɪd/",
     "nắp"
    ],
    [
     "heat-proof gloves",
     "/ˈhiːt pruːf ɡlʌvz/",
     "găng tay cách nhiệt"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số chỉ"
    ]
   ],
   "meo": "Các bước theo tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” (7 bước, đọc P và m sau mỗi 2 phút); thầy đối chiếu lại với SGK và PowerPoint KGV. Phân vai: một bạn đọc oát kế, một bạn đọc cân, một bạn ghi."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Xử lí kết quả (số liệu minh hoạ)",
    "en": "Results (illustrative data)"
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
           "vi": "P (W)",
           "en": "P (W)"
          },
          {
           "vi": "m (kg)",
           "en": "m (kg)"
          }
         ],
         "hang": [
          [
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "100,4",
            "en": "100.4"
           },
           {
            "vi": "0,2499",
            "en": "0.2499"
           }
          ],
          [
           {
            "vi": "120",
            "en": "120"
           },
           {
            "vi": "100,1",
            "en": "100.1"
           },
           {
            "vi": "0,2448",
            "en": "0.2448"
           }
          ],
          [
           {
            "vi": "240",
            "en": "240"
           },
           {
            "vi": "99,8",
            "en": "99.8"
           },
           {
            "vi": "0,2401",
            "en": "0.2401"
           }
          ],
          [
           {
            "vi": "360",
            "en": "360"
           },
           {
            "vi": "100,3",
            "en": "100.3"
           },
           {
            "vi": "0,2350",
            "en": "0.2350"
           }
          ],
          [
           {
            "vi": "480",
            "en": "480"
           },
           {
            "vi": "100,0",
            "en": "100.0"
           },
           {
            "vi": "0,2296",
            "en": "0.2296"
           }
          ],
          [
           {
            "vi": "600",
            "en": "600"
           },
           {
            "vi": "99,7",
            "en": "99.7"
           },
           {
            "vi": "0,2246",
            "en": "0.2246"
           }
          ],
          [
           {
            "vi": "720",
            "en": "720"
           },
           {
            "vi": "100,2",
            "en": "100.2"
           },
           {
            "vi": "0,2197",
            "en": "0.2197"
           }
          ],
          [
           {
            "vi": "840",
            "en": "840"
           },
           {
            "vi": "99,9",
            "en": "99.9"
           },
           {
            "vi": "0,2146",
            "en": "0.2146"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai06/do-thi-khoi-luong.svg",
        "w": 800,
        "h": 400,
        "alt": "Đồ thị khối lượng nước m theo thời gian τ: các điểm nằm trên một đường thẳng đi xuống từ 0,2499 kg đến 0,2146 kg trong 840 s",
        "chu": {
         "vi": "Đồ thị m – τ khi nước sôi gần như một đường thẳng đi xuống.",
         "en": "While the water boils, the m – τ graph is almost a straight line going down."
        }
       },
       {
        "ds": [
         {
          "vi": "P trung bình ≈ 100 W; khối lượng hoá hơi m = 0,2499 − 0,2146 = 0,0353 kg trong τ = 840 s.",
          "en": "Mean P ≈ 100 W; vaporized mass m = 0.2499 − 0.2146 = 0.0353 kg in τ = 840 s."
         },
         {
          "vi": "**L = P·τ / m** ≈ 100 · 840 / 0,0353 ≈ **2,38·10⁶ J/kg** (lớn hơn 2,26·10⁶ khoảng 5%).",
          "en": "**L = P·τ / m** ≈ 100 × 840 / 0.0353 ≈ **2.38×10⁶ J/kg** (about 5% above 2.26×10⁶)."
         },
         {
          "vi": "Vì một phần điện năng toả ra không khí, làm nóng bình → nước nhận ít hơn P·τ → L đo được lớn hơn.",
          "en": "Some electrical energy escapes to the air and heats the container → the water gets less than P·τ → the measured L is too big."
         }
        ]
       },
       {
        "p": {
         "vi": "**Đối chiếu SGK (Hoạt động tr.29, theo lời giải trên vietjack.com):** P trung bình = 15,20 W; hai điểm P (200 s; 0,1187 kg) và Q (700 s; 0,1153 kg) trên đường thẳng → **L = P(τQ − τP)/(mP − mQ)** = 15,20 · 500 / 0,0034 ≈ **2,24·10⁶ J/kg**, lệch ≈ 1% so với 2,26·10⁶ J/kg.",
         "en": "**Textbook check (Activity, page 29, from the vietjack.com answer):** mean P = 15.20 W; two points P (200 s; 0.1187 kg) and Q (700 s; 0.1153 kg) on the line → **L = P(τQ − τP)/(mP − mQ)** = 15.20 × 500 / 0.0034 ≈ **2.24×10⁶ J/kg**, about 1% from 2.26×10⁶ J/kg."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The mass goes down at a steady rate. The graph is a straight line.",
     "Khối lượng giảm đều. Đồ thị là đường thẳng."
    ],
    [
     "L equals power times time divided by the mass that has boiled away.",
     "L bằng công suất nhân thời gian chia khối lượng nước đã hoá hơi."
    ],
    [
     "Our value is a little too big because some heat is lost.",
     "Giá trị đo hơi lớn vì có hao phí nhiệt."
    ]
   ],
   "hoiGV": [
    [
     "What does the slope of the m – τ graph tell us?",
     "Hệ số góc của đồ thị m – τ cho biết gì?",
     "How fast the water vaporizes, in kg/s (tốc độ hoá hơi, kg/s)."
    ],
    [
     "How can we reduce the error?",
     "Làm sao giảm sai số?",
     "Use a foam cover, avoid draughts, use many points and a best-fit line (vỏ xốp, tránh gió, dùng nhiều điểm và đường khớp nhất)."
    ]
   ],
   "lenh": [
    [
     "Calculate L with your group's data.",
     "Tính L với số liệu của nhóm em."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "hệ số góc"
    ],
    [
     "boil away",
     "/bɔɪl əˈweɪ/",
     "sôi cạn dần, hoá hơi đi"
    ],
    [
     "heat loss",
     "/hiːt lɒs/",
     "hao phí nhiệt"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Bảng và đồ thị bên trái là SỐ LIỆU MINH HOẠ (không phải bảng SGK); ô “Đối chiếu SGK” lấy số của Hoạt động tr.29 SGK theo lời giải trên vietjack.com (rà soát 13/12/2026: 7 số đo công suất 15,21; 15,19; 15,21; 15,23; 15,19; 15,21; 15,19 W → 15,20 W; bảng khối lượng của SGK chỉ có dạng ảnh nên chưa chép được; đã tính lại 15,20 · 500/0,0034 = 2,235·10⁶ J/kg). Cách SGK: lấy hai điểm P, Q trên đường thẳng khớp nhất, không lấy hai điểm đo. Đã tính lại: P trung bình 100,05 W; hai điểm đầu – cuối: 100,05 · 840 / 0,0353 ≈ 2,381·10⁶ J/kg; hồi quy tuyến tính: hệ số góc −4,211·10⁻⁵ kg/s → L = 100,05 / 4,211·10⁻⁵ ≈ 2,376·10⁶ J/kg; sai khác ≈ 5%."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Sự sôi nhìn từ phân tử (mô phỏng) và thí nghiệm thật: ấm điện đặt trên cân",
    "en": "Boiling at the particle level (simulation) and a real practical: a kettle on a balance"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Các thể của chất: cơ bản (PhET) – lỏng → khí",
          "en": "States of Matter: Basics (PhET) – liquid → gas"
         },
         "url": "https://phet.colorado.edu/sims/html/states-of-matter-basics/latest/states-of-matter-basics_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “States of Matter: Basics”",
         "ds": [
          {
           "vi": "Chọn màn hình States, chất Water, bấm Liquid; quan sát nhiệt kế.",
           "en": "Choose the States screen, the substance Water, and press Liquid; look at the thermometer."
          },
          {
           "vi": "Dự đoán: khi tiếp tục đun, phân tử nào rời khỏi chất lỏng trước?",
           "en": "Predict: as we keep heating, which molecules leave the liquid first?"
          },
          {
           "vi": "Kéo cần Heat, quan sát: các phân tử chuyển động nhanh thoát khỏi mặt thoáng, chất lỏng chuyển dần sang thể khí.",
           "en": "Push the Heat slider and watch: the fast molecules escape from the surface and the liquid slowly becomes a gas."
          },
          {
           "vi": "Kết luận: nhiệt lượng nhận vào giúp phân tử thắng lực liên kết để thoát ra (Q = Lm).",
           "en": "Conclude: the heat taken in lets the molecules overcome the attraction and escape (Q = Lm)."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm thật: đo nhiệt hoá hơi riêng của nước bằng ấm điện đặt trên cân",
          "en": "A real practical: measuring the specific latent heat of vaporisation of water with a kettle on a balance"
         },
         "yt": "w5n8i5p4M7U",
         "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Measuring specific latent heat of vaporisation using a kettle on a balance”, tác giả Physics with Simon Poliakoff",
         "ds": [
          {
           "vi": "Trước khi xem: vì sao phải đặt ấm trên cân? (đo khối lượng nước đã hoá hơi).",
           "en": "Before watching: why is the kettle on a balance? (to measure the mass of water that boils away)."
          },
          {
           "vi": "Khi xem: ghi công suất ấm, thời gian đun khi nước đã sôi và độ giảm số chỉ của cân.",
           "en": "While watching: write down the kettle's power, the time of steady boiling and the drop in the balance reading."
          },
          {
           "vi": "Sau khi xem: tính L = P·τ/m, so sánh với 2,26·10⁶ J/kg; so sánh với cách làm của SGK (slide 12–14).",
           "en": "After watching: find L = P·τ/m and compare it with 2.26×10⁶ J/kg; compare with the textbook method (slides 12–14)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm thật: đo nhiệt hoá hơi riêng của nước bằng ấm điện đặt trên cân",
          "en": "Góc Lý Tin Real experiments: A real practical: measuring the specific latent heat of vaporisation of water with a kettle on a balance"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/w5n8i5p4M7U",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video w5n8i5p4M7U có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In the simulation, watch the fast molecules escape from the surface.",
     "Trong mô phỏng, quan sát các phân tử chuyển động nhanh thoát khỏi mặt thoáng."
    ],
    [
     "The temperature stays at the boiling point while the liquid turns into gas.",
     "Nhiệt độ giữ ở nhiệt độ sôi trong khi chất lỏng chuyển thành khí."
    ],
    [
     "In the video, the kettle stands on a balance. The reading goes down as the water boils away.",
     "Trong video, ấm đặt trên cân. Số chỉ của cân giảm dần khi nước sôi cạn."
    ],
    [
     "L equals power times time divided by the mass that has boiled away.",
     "L bằng công suất nhân thời gian chia khối lượng nước đã hoá hơi."
    ]
   ],
   "hoiGV": [
    [
     "Why do we start timing only when the water is boiling?",
     "Vì sao chỉ bắt đầu tính giờ khi nước đã sôi?",
     "Before that, the heat also warms the water (trước đó nhiệt còn làm nóng nước)."
    ],
    [
     "Is the result in the video larger or smaller than 2.26×10⁶ J/kg? Why?",
     "Kết quả trong video lớn hay nhỏ hơn 2,26·10⁶ J/kg? Vì sao?",
     "Usually larger: some energy heats the kettle and the air (thường lớn hơn vì hao phí nhiệt)."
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
     "escape",
     "/ɪˈskeɪp/",
     "thoát ra"
    ],
    [
     "kettle",
     "/ˈketl/",
     "ấm đun nước"
    ],
    [
     "boil away",
     "/bɔɪl əˈweɪ/",
     "sôi cạn dần"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026), phục vụ Phụ lục I (đo được nhiệt hoá hơi riêng của nước bằng dụng cụ thực hành) và năng lực số 5.2.NC1b (phần mềm thí nghiệm ảo, slide 16). Cần mạng: mô phỏng PhET nhúng trên slide hoặc mở tab mới; video mở trên slide. Không có mạng: dùng bản PhET tải sẵn (slide 16), sơ đồ slide 12 và đồ thị slide 14. Video dùng ấm điện đặt trên cân – cùng nguyên tắc với SGK (khối lượng giảm trên cân, Q = P·τ); thầy nên xem trước để chọn đoạn (bd/kt).",
   "them": true
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xử lí số liệu, đánh giá kết quả",
    "en": "Period 1 · Activity 2.3. Processing data and judging the results"
   },
   "tieu": {
    "vi": "Hoạt động số: thí nghiệm ảo và báo cáo số",
    "en": "Digital task: virtual lab and digital report"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**5.2.NC1b – Thí nghiệm ảo:** mở mô phỏng PhET “States of Matter: Basics” (cài sẵn bản ngoại tuyến), chọn nước, tăng nhiệt: quan sát các phân tử rời mặt thoáng khi chuyển sang thể khí, nhiệt độ dừng ở nhiệt độ sôi.",
       "en": "**5.2.NC1b – Virtual lab:** open the PhET simulation “States of Matter: Basics” (offline copy), choose water and add heat: watch molecules leave the surface as it becomes a gas, and the temperature stop at the boiling point."
      },
      {
       "vi": "**3.2.NC1a – Báo cáo số:** nhập bảng τ – P – m vào bảng tính, vẽ đồ thị m – τ và đường xu hướng; tích hợp kết quả L, sai số, ảnh chụp mô phỏng và thông tin nồi hấp (slide 10) thành báo cáo 4–5 trang chiếu có minh chứng.",
       "en": "**3.2.NC1a – Digital report:** type the τ – P – m table into a spreadsheet, plot m – τ with a trendline; combine L, the error, a screenshot of the simulation and the autoclave facts (slide 10) into a 4–5 slide report with evidence."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**AI – NLc:** so sánh mô phỏng với thí nghiệm thật: mô phỏng cho thấy điều gì mà thí nghiệm không thấy được? Thí nghiệm cho số liệu nào mà mô phỏng không cho?",
      "en": "**AI – NLc:** compare the simulation with the real practical: what does the simulation show that the practical cannot? What numbers does the practical give that the simulation does not?"
     }
    },
    {
     "p": {
      "vi": "Không có máy tính: giáo viên trình chiếu mô phỏng; báo cáo làm trên giấy A3.",
      "en": "No computers? The teacher shows the simulation; groups make the report on A3 paper."
     }
    }
   ],
   "giang": [
    [
     "In the simulation, you can see the molecules. In the real practical, you cannot.",
     "Trong mô phỏng em thấy được phân tử. Trong thí nghiệm thật thì không."
    ],
    [
     "Put your graph, your result and your evidence into one report.",
     "Đưa đồ thị, kết quả và minh chứng vào một báo cáo."
    ]
   ],
   "hoiGV": [
    [
     "Can a simulation replace a real experiment? Why?",
     "Mô phỏng có thay được thí nghiệm thật không? Vì sao?",
     "No; it helps us imagine, but real data are needed to check it (không; nó giúp hình dung, nhưng cần số liệu thật để kiểm chứng)."
    ]
   ],
   "lenh": [
    [
     "Take a screenshot of the simulation for your report.",
     "Chụp màn hình mô phỏng cho báo cáo."
    ]
   ],
   "tu": [
    [
     "screenshot",
     "/ˈskriːnʃɒt/",
     "ảnh chụp màn hình"
    ],
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "evidence",
     "/ˈevɪdəns/",
     "minh chứng"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 5.2.NC1b, 3.2.NC1a và một phần NLc (Phụ lục I/III). Mô phỏng PhET có thể tải về máy trước (bản HTML ngoại tuyến) để lớp không có mạng vẫn dùng được. Báo cáo hoàn thiện ở nhà (slide 24). Mô phỏng này có thể mở trực tiếp ở slide 15 nếu có mạng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Nhiệt hoá hơi riêng L của một chất cho biết",
       "en": "1. The specific latent heat of vaporization L of a substance tells us"
      },
      "chon": [
       {
        "vi": "nhiệt lượng làm 1 kg chất tăng thêm 1 K.",
        "en": "the heat to warm 1 kg by 1 K."
       },
       {
        "vi": "nhiệt độ sôi của chất.",
        "en": "its boiling point."
       },
       {
        "vi": "nhiệt lượng làm 1 kg chất nóng chảy.",
        "en": "the heat to melt 1 kg."
       },
       {
        "vi": "nhiệt lượng cần để 1 kg chất lỏng hoá hơi hoàn toàn ở nhiệt độ xác định.",
        "en": "the heat to vaporize 1 kg of liquid completely at a fixed temperature."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Đúng định nghĩa nhiệt hoá hơi riêng.",
       "en": "This is the definition."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Cùng một chất lỏng ở cùng điều kiện, khối lượng hoá hơi gấp đôi thì nhiệt lượng cần",
       "en": "2. For the same liquid and conditions, if twice the mass vaporizes, the heat needed"
      },
      "chon": [
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "gấp đôi.",
        "en": "doubles."
       },
       {
        "vi": "gấp bốn.",
        "en": "is four times."
       },
       {
        "vi": "giảm hai lần.",
        "en": "halves."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Q = Lm tỉ lệ thuận với m.",
       "en": "Q = Lm is proportional to m."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Nếu bỏ qua hao phí nhiệt và dùng L = P·τ/m trong thí nghiệm thực tế, L tính được thường",
       "en": "3. If we ignore heat loss and use L = P·τ/m in a real practical, the calculated L is usually"
      },
      "chon": [
       {
        "vi": "nhỏ hơn giá trị thật.",
        "en": "smaller than the true value."
       },
       {
        "vi": "bằng 0.",
        "en": "zero."
       },
       {
        "vi": "lớn hơn giá trị thật.",
        "en": "larger than the true value."
       },
       {
        "vi": "không phụ thuộc công suất.",
        "en": "independent of the power."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "P·τ lớn hơn nhiệt lượng nước thực nhận để hoá hơi → L bị đánh giá lớn hơn.",
       "en": "P·τ is more than the heat the water really uses to vaporize → L comes out too big."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "4. Khi xác định L từ đồ thị m – τ, nên dùng đoạn sôi ổn định thay vì đoạn ngay sau khi bật nguồn vì",
       "en": "4. When finding L from the m – τ graph, we use the steady boiling part, not the part just after switching on, because"
      },
      "chon": [
       {
        "vi": "đầu thí nghiệm không đo được khối lượng.",
        "en": "the mass cannot be measured at the start."
       },
       {
        "vi": "đoạn đầu còn có năng lượng làm nóng hệ, chưa ổn định.",
        "en": "at the start some energy still warms the system; it is not steady yet."
       },
       {
        "vi": "nhiệt độ sôi luôn tăng.",
        "en": "the boiling point always rises."
       },
       {
        "vi": "hệ số góc chỉ có ở cuối.",
        "en": "the slope exists only at the end."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Lúc đầu nhiệt lượng còn làm nóng nước, bình, dây; chỉ khi sôi ổn định mới dùng Q = Lm.",
       "en": "At first the heat also warms the water, the container and the wire; Q = Lm applies only during steady boiling."
      }
     }
    }
   ],
   "giang": [
    [
     "Read each question carefully and choose one answer.",
     "Đọc kĩ từng câu và chọn một đáp án."
    ]
   ],
   "hoiGV": [
    [
     "In question 3, how could we correct for heat loss?",
     "Ở câu 3, làm sao hiệu chỉnh hao phí nhiệt?",
     "Use the useful power H·P instead of P (dùng công suất có ích H·P)."
    ]
   ],
   "lenh": [
    [
     "Show your answer cards on three: one, two, three!",
     "Giơ thẻ đáp án khi thầy/cô đếm đến ba: một, hai, ba!"
    ]
   ],
   "tu": [
    [
     "steady",
     "/ˈstedi/",
     "ổn định"
    ],
    [
     "true value",
     "/truː ˈvæljuː/",
     "giá trị thật"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Theo tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” trong Drive của thầy (Đề ôn tập số 01, Câu 5, 6, 8, 12; đáp án D, B, C, D – đã sắp lại phương án và kiểm tra)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: câu hỏi trả lời ngắn",
    "en": "Exercises: short-answer questions"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 1.** Ấm điện có công suất có ích 1 000 W đun nước đang sôi. Sau 5 phút, khối lượng nước giảm bao nhiêu kg? (L = 2,26·10⁶ J/kg)",
         "en": "**Question 1.** An electric kettle with a useful power of 1 000 W heats boiling water. After 5 minutes, how much mass (kg) is lost? (L = 2.26×10⁶ J/kg)"
        }
       },
       {
        "p": {
         "vi": "m = P·τ / L = 1 000 · 300 / 2,26·10⁶ ≈ **0,13 kg**.",
         "en": "m = P·τ / L = 1 000 × 300 / 2.26×10⁶ ≈ **0.13 kg**."
        }
       },
       {
        "p": {
         "vi": "**Câu 2.** 0,08 kg hơi nước ở 100 °C ngưng tụ hoàn toàn rồi nước ngưng nguội xuống 30 °C. Tính nhiệt lượng toả ra (kJ). (c = 4 200 J/kg.K)",
         "en": "**Question 2.** 0.08 kg of steam at 100 °C condenses completely and the water cools to 30 °C. Find the heat given out (kJ). (c = 4 200 J/kg·K)"
        }
       },
       {
        "p": {
         "vi": "Q = Lm + mcΔT = 0,08 · 2,26·10⁶ + 0,08 · 4 200 · 70 = 180 800 + 23 520 = 204 320 J ≈ **204,3 kJ**.",
         "en": "Q = Lm + mcΔT = 0.08 × 2.26×10⁶ + 0.08 × 4 200 × 70 = 180 800 + 23 520 = 204 320 J ≈ **204.3 kJ**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu 3.** Đun 0,5 kg nước từ 25 °C bằng nguồn 900 W, hiệu suất 75%, trong 900 s. Tính khối lượng nước hoá hơi (kg).",
         "en": "**Question 3.** 0.5 kg of water at 25 °C is heated by a 900 W source with 75% efficiency for 900 s. Find the mass of water that vaporizes (kg)."
        }
       },
       {
        "ds": [
         {
          "vi": "Năng lượng có ích: 0,75 · 900 · 900 = 607 500 J.",
          "en": "Useful energy: 0.75 × 900 × 900 = 607 500 J."
         },
         {
          "vi": "Đun đến 100 °C: 0,5 · 4 200 · 75 = 157 500 J (đủ để sôi).",
          "en": "Warming to 100 °C: 0.5 × 4 200 × 75 = 157 500 J (enough to boil)."
         },
         {
          "vi": "Còn lại cho hoá hơi: 450 000 J → m = 450 000 / 2,26·10⁶ ≈ **0,199 kg**.",
          "en": "Left for vaporizing: 450 000 J → m = 450 000 / 2.26×10⁶ ≈ **0.199 kg**."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Change minutes into seconds first.",
     "Đổi phút ra giây trước."
    ],
    [
     "In question 3, check that the water reaches 100 degrees before it boils away.",
     "Ở câu 3, kiểm tra nước đã lên tới 100 độ trước khi hoá hơi."
    ]
   ],
   "hoiGV": [
    [
     "In question 3, what if the useful energy were only 100 000 J?",
     "Ở câu 3, nếu năng lượng có ích chỉ 100 000 J thì sao?",
     "Less than 157 500 J: the water does not boil, no water vaporizes in this model (chưa sôi, không có nước hoá hơi theo mô hình này)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Write the final answer with its unit.",
     "Làm theo cặp. Ghi đáp số có đơn vị."
    ]
   ],
   "tu": [
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ],
    [
     "useful energy",
     "/ˈjuːsfl ˈenədʒi/",
     "năng lượng có ích"
    ]
   ],
   "meo": "Câu 1 theo câu hỏi tự kiểm tra của trang bài học; Câu 2, 3 theo tệp Word “BAI 6. NHIET_HOA_HOI_RIENG.docx” (Đề 01, trả lời ngắn Câu 4, 1). Đã tính lại: 0,1327 kg; 204 320 J; 0,1991 kg."
  },
  {
   "phut": 5,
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
         "vi": "Công thức tính nhiệt lượng làm chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi là",
         "en": "The formula for the heat to vaporize a liquid completely at a constant temperature is"
        },
        "chon": [
         "Q = mcΔT",
         "Q = λm",
         "Q = Lm",
         "Q = UIt"
        ],
        "dung": 2,
        "dap": {
         "vi": "Q = Lm.",
         "en": "Q = Lm."
        }
       },
       {
        "cau": {
         "vi": "Đơn vị của nhiệt hoá hơi riêng là",
         "en": "The unit of specific latent heat of vaporization is"
        },
        "chon": [
         "J/K",
         "J/kg",
         "J/(kg.K)",
         "W"
        ],
        "dung": 1,
        "dap": {
         "vi": "J/kg.",
         "en": "J/kg."
        }
       },
       {
        "cau": {
         "vi": "Nhiệt lượng làm 0,2 kg nước ở 100 °C hoá hơi hoàn toàn là (L = 2,26·10⁶ J/kg)",
         "en": "The heat to vaporize 0.2 kg of water at 100 °C completely is (L = 2.26×10⁶ J/kg)"
        },
        "chon": [
         "4,52·10⁵ J / 4.52×10⁵ J",
         "4,52·10⁶ J / 4.52×10⁶ J",
         "1,13·10⁷ J / 1.13×10⁷ J",
         "2,26·10⁵ J / 2.26×10⁵ J"
        ],
        "dung": 0,
        "dap": {
         "vi": "Q = 2,26·10⁶ · 0,2 = 4,52·10⁵ J.",
         "en": "Q = 2.26×10⁶ × 0.2 = 4.52×10⁵ J."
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
         "vi": "Nhiệt lượng làm 2 kg rượu ở 78 °C hoá hơi hoàn toàn là (L = 0,857·10⁶ J/kg)",
         "en": "The heat to vaporize 2 kg of alcohol at 78 °C completely is (L = 0.857×10⁶ J/kg)"
        },
        "chon": [
         "0,43·10⁶ J / 0.43×10⁶ J",
         "1,71·10⁶ J / 1.71×10⁶ J",
         "4,52·10⁶ J / 4.52×10⁶ J",
         "0,857·10⁶ J / 0.857×10⁶ J"
        ],
        "dung": 1,
        "dap": {
         "vi": "Q = 0,857·10⁶ · 2 ≈ 1,71·10⁶ J.",
         "en": "Q = 0.857×10⁶ × 2 ≈ 1.71×10⁶ J."
        }
       },
       {
        "cau": {
         "vi": "Trong thí nghiệm đo L, khối lượng m trong L = P·τ/m là",
         "en": "In the practical, the mass m in L = P·τ/m is"
        },
        "chon": [
         "khối lượng nước ban đầu / the starting mass of water",
         "khối lượng nước đã hoá hơi / the mass of water that vaporized",
         "khối lượng bình / the mass of the container",
         "khối lượng nước còn lại / the mass of water left"
        ],
        "dung": 1,
        "dap": {
         "vi": "Khối lượng nước đã hoá hơi = hiệu số chỉ của cân trước và sau.",
         "en": "The vaporized mass = the drop in the balance reading."
        }
       },
       {
        "cau": {
         "vi": "Nhiệt hoá hơi riêng của nước ở 50 °C so với ở 100 °C thì",
         "en": "Compared with 100 °C, L of water at 50 °C is"
        },
        "chon": [
         "lớn hơn / larger",
         "nhỏ hơn / smaller",
         "bằng nhau / the same",
         "bằng 0 / zero"
        ],
        "dung": 0,
        "dap": {
         "vi": "Lớn hơn: 2,39·10⁶ J/kg so với 2,26·10⁶ J/kg.",
         "en": "Larger: 2.39×10⁶ J/kg compared with 2.26×10⁶ J/kg."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Nhiệt hoá hơi riêng của nước là 2,26 nhân 10 mũ 6 jun trên kilôgam.”",
         "en": "Read aloud in English: the specific latent heat of vaporization of water."
        },
        "dap": {
         "vi": "“The specific latent heat of vaporization of water is two point two six times ten to the six joules per kilogram.”",
         "en": "“The specific latent heat of vaporization of water is two point two six times ten to the six joules per kilogram.”"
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
     "ethanol",
     "/ˈeθənɒl/",
     "etanol (cồn)"
    ]
   ],
   "meo": "Câu hỏi soạn theo SGK (Bảng 6.1, Q = Lm) và tệp Word đề ôn tập Bài 6 (đơn vị J/kg). Đã tính lại: 4,52·10⁵ J; 1,714·10⁶ J."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: giải thích hiện tượng",
    "en": "Application: explain these"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vì sao muốn làm muối nhanh, người ta chọn ngày nắng to, có gió và trải nước biển thành lớp mỏng?",
       "en": "Why do salt makers choose hot, windy days and spread sea water in thin layers?"
      },
      {
       "vi": "Vì sao sau khi tắm biển lên bờ, đứng trước gió ta thấy lạnh?",
       "en": "Why do we feel cold in the wind after swimming in the sea?"
      },
      {
       "vi": "Vì sao nồi hấp tiệt trùng dùng hơi nước áp suất cao chứ không chỉ luộc dụng cụ trong nước sôi?",
       "en": "Why does an autoclave use high-pressure steam, not just boiling water?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Gợi ý:** sự bay hơi cần nhận nhiệt (Q = Lm); nhiệt độ cao, gió, diện tích mặt thoáng lớn làm bay hơi nhanh; hơi nước áp suất cao có nhiệt độ cao hơn 100 °C và toả nhiệt hoá hơi khi ngưng tụ.",
      "en": "**Hints:** evaporation needs heat (Q = Lm); high temperature, wind and a large surface make it faster; high-pressure steam is hotter than 100 °C and gives out latent heat when it condenses."
     }
    }
   ],
   "giang": [
    [
     "Sea water evaporates in the sun and leaves the salt behind.",
     "Nước biển bay hơi dưới nắng và để lại muối."
    ],
    [
     "When water evaporates from your skin, it takes heat from you.",
     "Khi nước bay hơi khỏi da, nó lấy nhiệt của em."
    ]
   ],
   "hoiGV": [
    [
     "Find one more example of vaporization at home.",
     "Tìm thêm một ví dụ về sự hoá hơi ở nhà.",
     "Drying clothes, a clay water jar keeping water cool (phơi quần áo, lu đất giữ nước mát)."
    ]
   ],
   "lenh": [
    [
     "Discuss in groups and present one answer.",
     "Thảo luận nhóm và trình bày một câu."
    ]
   ],
   "tu": [
    [
     "salt field",
     "/sɔːlt fiːld/",
     "ruộng muối"
    ],
    [
     "surface area",
     "/ˈsɜːfɪs ˈeəriə/",
     "diện tích mặt thoáng"
    ],
    [
     "windy",
     "/ˈwɪndi/",
     "có gió"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo phụ lục (sự bay hơi của nước biển, ứng dụng trong nồi hấp tiệt trùng) và SGK. Ví dụ tắm biển gần gũi với học sinh Phú Quốc."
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
        "specific latent heat of vaporization",
        "nhiệt hoá hơi riêng"
       ],
       [
        "boiling point",
        "nhiệt độ sôi"
       ],
       [
        "evaporation",
        "sự bay hơi"
       ],
       [
        "condensation",
        "sự ngưng tụ"
       ],
       [
        "steam",
        "hơi nước"
       ],
       [
        "autoclave",
        "nồi hấp tiệt trùng"
       ],
       [
        "air conditioner",
        "máy điều hoà nhiệt độ"
       ],
       [
        "balance",
        "cái cân"
       ],
       [
        "virtual lab",
        "phòng thí nghiệm ảo"
       ],
       [
        "latent heat",
        "ẩn nhiệt"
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
     "Is evaporation the same as boiling?",
     "Bay hơi có giống sôi không?",
     "No; both are vaporization, but boiling happens at the boiling point inside the liquid (không; đều là hoá hơi, nhưng sôi xảy ra ở nhiệt độ sôi, trong lòng chất lỏng)."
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
   "meo": "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là phần kiểm tra nhanh từ vựng cuối bài – 4 cặp theo bảng từ vựng Lesson 12.6 (specific latent heat of vaporization, boiling point, balance, latent heat; thay “electronic balance”, “input”)."
  },
  {
   "them": true,
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Củng cố: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Trong khi nước sôi ổn định, nhiệt độ của nước tăng đều.",
        "en": "While water boils steadily, its temperature keeps rising.",
        "dung": false,
        "giai": {
         "vi": "Sai: nhiệt độ gần như không đổi ở nhiệt độ sôi.",
         "en": "False: it stays almost constant at the boiling point."
        }
       },
       {
        "vi": "Hơi nước ngưng tụ toả ra nhiệt lượng Lm.",
        "en": "Condensing steam gives out heat Lm.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Muốn tính nhiệt lượng toả ra khi hơi nước ngưng tụ rồi nguội đi, chỉ cần tính mcΔT.",
        "en": "To find the heat given out when steam condenses and then cools, we only need mcΔT.",
        "dung": false,
        "giai": {
         "vi": "Sai: thiếu phần Lm khi ngưng tụ.",
         "en": "False: the Lm part for condensing is missing."
        }
       },
       {
        "vi": "Để làm 1 kg nước ở 100 °C hoá hơi cần nhiều nhiệt hơn làm tan 1 kg nước đá ở 0 °C.",
        "en": "Vaporizing 1 kg of water at 100 °C needs more heat than melting 1 kg of ice at 0 °C.",
        "dung": true,
        "giai": {
         "vi": "Đúng: 2,26·10⁶ J > 3,34·10⁵ J.",
         "en": "True: 2.26×10⁶ J > 3.34×10⁵ J."
        }
       },
       {
        "vi": "Trong thí nghiệm đo L, nên lấy nhiều điểm và vẽ đường thẳng khớp nhất thay vì chỉ dùng hai điểm.",
        "en": "In the practical, we should use many points and a best-fit line, not just two points.",
        "dung": true,
        "giai": {
         "vi": "Đúng: giảm ảnh hưởng của sai số ngẫu nhiên.",
         "en": "True: it reduces random errors."
        }
       },
       {
        "vi": "Kết quả dự báo của một hệ thống AI luôn đúng, không cần kiểm tra.",
        "en": "An AI system's prediction is always right and never needs checking.",
        "dung": false,
        "giai": {
         "vi": "Sai: cần kiểm tra bằng công thức vật lí và số đo thực.",
         "en": "False: check it with physics formulas and real measurements."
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
     "Correct the false statements.",
     "Sửa lại các câu sai.",
     "See the explanations (xem phần giải thích)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds for each statement.",
     "Mỗi câu có mười lăm giây."
    ]
   ],
   "tu": [
    [
     "random error",
     "/ˈrændəm ˈerə(r)/",
     "sai số ngẫu nhiên"
    ]
   ],
   "meo": "Trò chơi củng cố; câu 3 và câu 5 theo phần đúng/sai của tệp Word đề ôn tập Bài 6 (Đề 01, Câu 3c, 4a); các câu còn lại tổng hợp từ bài. Từ rà soát 13/12/2026 là phần thêm (them) để tiết 2 không quá 45 phút; dùng khi còn giờ."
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
       "vi": "Nhiệt hoá hơi riêng L của một chất lỏng là nhiệt lượng cần để làm 1 kg chất lỏng đó hoá hơi hoàn toàn ở một nhiệt độ xác định. Đơn vị J/kg.",
       "en": "The specific latent heat of vaporization L of a liquid is the heat needed to vaporize 1 kg of it completely at a fixed temperature. Unit J/kg."
      },
      {
       "vi": "Nhiệt lượng làm chất lỏng hoá hơi hoàn toàn ở nhiệt độ không đổi: Q = Lm. Nước: L ≈ 2,26·10⁶ J/kg ở 100 °C.",
       "en": "The heat to vaporize a liquid completely at constant temperature: Q = Lm. Water: L ≈ 2.26×10⁶ J/kg at 100 °C."
      },
      {
       "vi": "Đo L của nước: đun nước đang sôi bằng dây điện trở, đo P, τ và khối lượng nước đã hoá hơi m: L = P·τ/m.",
       "en": "Measuring L of water: heat boiling water with a wire, measure P, τ and the vaporized mass m: L = P·τ/m."
      },
      {
       "vi": "Kiểm tra kết quả mô phỏng, dự báo của AI bằng công thức vật lí và số đo thực.",
       "en": "Check AI simulations and predictions with physics formulas and real measurements."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: bỏng hơi nước nặng hơn vì hơi nước ngưng tụ trên da toả thêm nhiệt hoá hơi rất lớn.",
      "en": "Back to the warm-up: steam burns are worse because condensing steam gives the skin a very large extra amount of latent heat."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: Q equals L m.",
     "Cùng tổng kết. Nhớ: Q bằng L m."
    ]
   ],
   "hoiGV": [
    [
     "Name the three “specific” quantities in this chapter.",
     "Kể tên ba đại lượng “riêng” trong chương này.",
     "c, λ, L (nhiệt dung riêng, nhiệt nóng chảy riêng, nhiệt hoá hơi riêng)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Tóm tắt theo SGK và trang bài học. Gọi lại câu hỏi khởi động. Câu hỏi về c, λ, L chuẩn bị cho Bài 7 (bài tập về vật lí nhiệt)."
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
       "vi": "Ôn tập kiến thức; làm bài tập sách bài tập và đề luyện tập Bài 6 trên trang.",
       "en": "Review the lesson; do the workbook exercises and the Lesson 6 practice test on the website."
      },
      {
       "vi": "**Báo cáo số (3.2.NC1a, 5.2.NC1b, 1.1.NC1b):** hoàn thiện báo cáo nhóm: bảng số liệu, đồ thị m – τ, kết quả L và sai số, ảnh mô phỏng, thông tin nồi hấp có ghi nguồn.",
       "en": "**Digital report (3.2.NC1a, 5.2.NC1b, 1.1.NC1b):** finish the group report: data table, m – τ graph, L and the error, a simulation screenshot, autoclave facts with sources."
      },
      {
       "vi": "**AI (NLc, NLd):** vẽ sơ đồ khối (đầu vào – mô hình – đầu ra – kiểm tra) của một hệ thống AI dự báo điện năng cho máy điều hoà hoặc nồi hấp; nêu cách kiểm tra kết quả.",
       "en": "**AI (NLc, NLd):** draw a block diagram (inputs – model – output – check) of an AI system that predicts the energy for an air conditioner or an autoclave; say how you would check its result."
      },
      {
       "vi": "Chuẩn bị Bài 7. Bài tập về vật lí nhiệt: ôn lại Bài 1–6 và lập bảng hệ thống công thức.",
       "en": "Prepare Lesson 7. Problems on thermal physics: review Lessons 1–6 and make a table of formulas."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your report and your block diagram.",
     "Bài về nhà: hoàn thiện báo cáo và sơ đồ khối."
    ],
    [
     "Next time we solve problems on the whole chapter.",
     "Buổi sau ta giải bài tập cả chương."
    ]
   ],
   "hoiGV": [
    [
     "Which formulas will you put in your table?",
     "Em sẽ đưa những công thức nào vào bảng?",
     "ΔU = A + Q, Q = mcΔT, Q = λm, Q = Lm, T = t + 273."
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
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ]
   ],
   "meo": "Sản phẩm đáp ứng năng lực số 3.2.NC1a, 5.2.NC1b, 1.1.NC1b và NLc, NLd (Phụ lục I/III). Bảng hệ thống công thức là chuẩn bị cho năng lực số 1.3.NC1b của Bài 7."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 7. Bài tập về vật lí nhiệt.",
      "en": "See you in Lesson 7. Problems on thermal physics."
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
