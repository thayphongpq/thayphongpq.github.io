/* Bài giảng song ngữ – Bài 11. Phương trình trạng thái của khí lí tưởng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai11.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng p = 0,01·T/(V·10⁻⁶): V = 30 cm³, 27 °C → 1,00·10⁵ Pa; 20 cm³, 27 °C → 1,50·10⁵; 20 cm³, 87 °C → 1,80·10⁵; 40 cm³, 100 °C → 0,93·10⁵; 15 cm³, 0 °C → 1,82·10⁵; pV/T = 10·10⁻³ J/K mọi lần. Ví dụ 10 L, 1,0 atm, 27 °C → 4,0 L, 127 °C: p₂ = 1,0·10·400/(300·4,0) ≈ 3,3 atm (AI dùng °C: 11,8 atm). 1 mol, 0 °C, 1,013·10⁵ Pa → V = 8,31·273/1,013·10⁵ ≈ 22,4 L. Lốp 2,0·10⁵ Pa ở 27 °C, V không đổi, 57 °C → 2,2·10⁵ Pa.
   Bài cũ vl12-bai11 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai11-moi",
 "tomTat": "../#/bai/bai-11-phuong-trinh-trang-thai-cua-khi-li-tuong",
 "tieuDe": {
  "vi": "Bài 11. Phương trình trạng thái của khí lí tưởng (khung Góc Lý Tin)",
  "en": "Lesson 11. The equation of state of an ideal gas (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 14 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Chai nhựa rỗng đậy nắp, chậu nước nóng và nước đá.",
     "en": "An empty capped plastic bottle, bowls of hot water and ice water."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng một bài trình bày ngắn bằng tiếng Anh (3–4 phút) về một ứng dụng của phương trình trạng thái: bóng thám không, bình khí lặn hoặc túi khí ô tô, có một phép tính minh hoạ. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss give a short English presentation (3–4 minutes) on one application of the equation of state – a weather balloon, a diving tank or a car airbag – with one worked calculation. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "A gas obeying the equation of state pV = nRT is known as an ideal gas."
    },
    {
     "tu": "equation of state",
     "am": "/ɪˈkweɪʒn əv steɪt/",
     "nghia": "phương trình trạng thái",
     "cau": "We can use the equation of state to find the relationship between the pressure, volume and temperature of a fixed mass of gas."
    },
    {
     "tu": "amount of substance",
     "am": "/əˈmaʊnt əv ˈsʌbstəns/",
     "nghia": "lượng chất / số mol",
     "cau": "The amount of substance is an SI base quantity measured in moles."
    },
    {
     "tu": "mole",
     "am": "/məʊl/",
     "nghia": "mol",
     "cau": "One mole of any substance contains a number of particles equal to the Avogadro constant."
    },
    {
     "tu": "molar mass",
     "am": "/ˈməʊlə mæs/",
     "nghia": "khối lượng mol",
     "cau": "The molar mass of nitrogen gas (N₂) is 28 g/mol."
    },
    {
     "tu": "molar gas constant",
     "am": "/ˈməʊlə ɡæs ˈkɒnstənt/",
     "nghia": "hằng số khí lí tưởng",
     "cau": "The molar gas constant, denoted by R, has a value of 8.31 J/(mol·K)."
    },
    {
     "tu": "state parameter",
     "am": "/steɪt pəˈræmɪtə/",
     "nghia": "thông số trạng thái",
     "cau": "Pressure, volume and absolute temperature are the three state parameters of a fixed mass of gas."
    },
    {
     "tu": "intermediate state",
     "am": "/ˌɪntəˈmiːdiət steɪt/",
     "nghia": "trạng thái trung gian",
     "cau": "The change from the initial state to the final state can be modelled through an intermediate state."
    },
    {
     "tu": "weather balloon",
     "am": "/ˈweðə bəˈluːn/",
     "nghia": "bóng thám không",
     "cau": "A weather balloon is filled with a light gas to collect atmospheric data at high altitudes."
    },
    {
     "tu": "compress",
     "am": "/kəmˈpres/",
     "nghia": "nén",
     "cau": "When you compress the air inside a bicycle pump, its temperature usually increases."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Trình bày các bước suy luận (lập phương trình)",
       "en": "Describing the steps of a derivation"
      },
      "mau": [
       "First, the gas changes from state 1 to the intermediate state 1′ at constant temperature, so we use Boyle's law.",
       "Then we eliminate V₁′ and get p₁V₁/T₁ = p₂V₂/T₂."
      ]
     },
     {
      "chucNang": {
       "vi": "Liệt kê thông số trạng thái, tính toán và nêu kết quả có đơn vị",
       "en": "Listing state parameters, calculating and giving a result with a unit"
      },
      "mau": [
       "In the initial state, p one is ten to the five pascals, V one is 100 cubic centimetres and T one is 300 kelvins.",
       "The final pressure of the air is 5.2 times ten to the five pascals."
      ]
     },
     {
      "chucNang": {
       "vi": "Chọn phương trình phù hợp và giải thích",
       "en": "Choosing the right equation and explaining why"
      },
      "mau": [
       "We use p V equals n R T because the amount of gas is given.",
       "We cannot use the equation of state for a fixed mass because some gas has been let out."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng",
       "en": "Explaining a phenomenon"
      },
      "mau": [
       "As the weather balloon rises, the pressure falls more than the temperature, so the balloon expands."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày cách lập phương trình trạng thái, đổi vở kiểm tra bài ví dụ, chỉ ra lỗi trong câu trả lời của AI, giải thích bóng thám không và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they present the derivation of the equation of state, check a partner's worked example, point out the mistakes in an AI answer, explain the weather balloon and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Phương trình trạng thái p₁V₁/T₁ = p₂V₂/T₂ (pV/T = hằng số) suy ra từ định luật Boyle và Charles qua trạng thái trung gian; ba trường hợp riêng; phương trình Clapeyron pV = nRT, n = m/M, R = 8,31 J/(mol·K).",
     "en": "The equation of state p₁V₁/T₁ = p₂V₂/T₂ (pV/T = constant) derived from Boyle's and Charles's laws through an intermediate state; the three special cases; the Clapeyron equation pV = nRT, n = m/M, R = 8.31 J/(mol·K)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để trình bày các bước suy luận, liệt kê thông số trạng thái, nêu kết quả có đơn vị và giải thích hiện tượng.",
     "en": "Use the key words and the sentence frames in b) to describe the steps of a derivation, list state parameters, give results with units and explain phenomena."
    },
    "cognition": {
     "vi": "Suy luận kết hợp hai định luật; chọn phương trình phù hợp (khối lượng khí không đổi hay lượng khí thay đổi); đổi đơn vị; kiểm thử mô hình bảng tính và đánh giá câu trả lời của AI.",
     "en": "Combine two laws in a derivation; choose the right equation (fixed mass or changing amount of gas); convert units; test a spreadsheet model and judge an AI answer."
    },
    "culture": {
     "vi": "Bóng thám không và dự báo thời tiết; an toàn với bình gas, túi khí ô tô; trách nhiệm kiểm tra kết quả do AI đưa ra.",
     "en": "Weather balloons and weather forecasting; safety with gas cylinders and car airbags; responsibility for checking results given by AI."
    }
   },
   "phieu": {
    "tomTat": [
     "Equation of state for a fixed mass of gas: the pressure p, volume V and temperature T of a fixed amount of ideal gas are related by p₁V₁/T₁ = p₂V₂/T₂ (pV/T = constant).",
     "The Clapeyron equation (ideal gas law): pV = nRT, where n is the amount of substance (number of moles) and R is the molar gas constant, R = 8.31 J/(mol·K).",
     "Temperatures must be in kelvins (T = t + 273); in pV = nRT, p is in Pa and V in m³."
    ],
    "viDu": {
     "de": "An air pump contains 100 cm³ of air at a temperature of 27 °C and a pressure of 10⁵ Pa. Calculate the pressure of the air inside the pump when it is compressed to a volume of 20 cm³ and its temperature increases to 39 °C.",
     "buoc": [
      "Step 1 – Identify the known values: a fixed mass of gas with all three state parameters changing. Initial state: p₁ = 10⁵ Pa, V₁ = 100 cm³, T₁ = 27 + 273 = 300 K. Final state: p₂ = ?, V₂ = 20 cm³, T₂ = 39 + 273 = 312 K.",
      "Step 2 – Write the equation of state: p₁V₁/T₁ = p₂V₂/T₂, so p₂ = p₁V₁T₂/(V₂T₁).",
      "Step 3 – Substitute and conclude: p₂ = (10⁵ × 100 × 312)/(20 × 300) = 5.2 × 10⁵ Pa. The final pressure of the air is 5.2 × 10⁵ Pa."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following is NOT a state parameter of a fixed mass of gas?",
      "chon": [
       "Pressure",
       "Volume",
       "Absolute temperature",
       "Mass"
      ],
      "dung": 3,
      "dap": "D. The three state parameters are pressure, volume and absolute temperature; the mass of the gas is fixed."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "molar gas constant",
        "hằng số khí lí tưởng"
       ],
       [
        "intermediate state",
        "trạng thái trung gian"
       ],
       [
        "compress",
        "nén"
       ]
      ],
      "dap": "1 – khí lí tưởng; 2 – hằng số khí lí tưởng; 3 – trạng thái trung gian; 4 – nén."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In the Clapeyron equation pV = nRT, n is the ______ of substance measured in ______, and R is the ______ gas constant, 8.31 J/(mol·K).",
      "dap": "amount; moles; molar."
     },
     {
      "loai": "tinh",
      "de": "Calculate the volume of 1.00 mol of an ideal gas at 0 °C and 1.013 × 10⁵ Pa.",
      "dap": "V = nRT/p = 1.00 × 8.31 × 273/(1.013 × 10⁵) ≈ 0.0224 m³ = 22.4 L (the molar volume at standard conditions)."
     },
     {
      "loai": "dungSai",
      "de": "A cylinder fitted with a movable piston contains oxygen at a pressure of 1.2 × 10⁵ Pa, a volume of 5.0 L and a temperature of 300 K. The cylinder is heated so that the volume expands to 6.0 L and the temperature rises to 350 K.",
      "y": [
       {
        "en": "All three state parameters of the gas change.",
        "dung": true
       },
       {
        "en": "The new pressure can be found from p₂ = p₁V₁T₂/(V₂T₁).",
        "dung": true
       },
       {
        "en": "The new pressure is about 1.17 × 10⁵ Pa.",
        "dung": true
       },
       {
        "en": "The pressure increases because the temperature increases.",
        "dung": false
       }
      ],
      "dap": "a True. b True: from p₁V₁/T₁ = p₂V₂/T₂. c True: p₂ = 1.2 × 10⁵ × 5.0 × 350/(6.0 × 300) ≈ 1.17 × 10⁵ Pa. d False: the volume increases by a factor of 6/5 while T increases only by 7/6, so the pressure decreases slightly (×35/36)."
     },
     {
      "loai": "tinh",
      "de": "A researcher places a 50.0 g sample of an unknown gas in a rigid 15.0 L container. At 25 °C, the pressure gauge reads 1.50 × 10⁵ Pa. Determine the molar mass of the gas.",
      "dap": "n = pV/(RT) = 1.50 × 10⁵ × 15.0 × 10⁻³/(8.31 × 298) ≈ 0.909 mol. M = m/n = 50.0/0.909 ≈ 55.0 g/mol."
     },
     {
      "loai": "tinh",
      "de": "A weather balloon is filled on the ground with helium at 1.02 × 10⁵ Pa and 300 K. High in the atmosphere, the surrounding pressure drops to 0.30 × 10⁵ Pa and the temperature to 200 K. The balloon must then be a sphere of radius 10 m. Assuming the helium pressure equals the surrounding pressure, what must its volume be when it is filled on the ground?",
      "dap": "V₂ = (4/3)π × 10³ ≈ 4 189 m³. V₁ = V₂ × (p₂/p₁) × (T₁/T₂) = 4 189 × (0.30/1.02) × (300/200) ≈ 1.85 × 10³ m³ (a sphere of radius ≈ 7.6 m, as in the textbook)."
     },
     {
      "loai": "giaiThich",
      "de": "A gas tank is kept at constant temperature. Half of the gas is let out. A student uses p₁V₁/T₁ = p₂V₂/T₂ and concludes that the pressure does not change. Explain the mistake and find the new pressure.",
      "dap": "The equation of state p₁V₁/T₁ = p₂V₂/T₂ is only for a fixed mass of gas, but here the amount of gas changes. Use pV = nRT: V and T are constant, so p is proportional to n. When n is halved, the pressure is halved."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 11, Lesson 12.11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ số liệu bài mẫu và 3 câu hỏi (đã tính lại: 5,2·10⁵ Pa; ≈ 1,17·10⁵ Pa; ≈ 1,85·10³ m³, ứng với bán kính ≈ 7,6 m như lời giải SGK tr.47; ≈ 55 g/mol – đều đúng); câu 1 chuyển thành đúng/sai; câu bóng thám không đổi “stratosphere” thành “high in the atmosphere” (0,3·10⁵ Pa ứng với độ cao khoảng 9 km, chưa tới tầng bình lưu) và ghi rõ áp suất khí trong bóng bằng áp suất bên ngoài; thêm câu trắc nghiệm, nối cột, điền khuyết, thể tích mol và câu giải thích."
   },
   "docCongThuc": [
    [
     "p₁V₁/T₁ = p₂V₂/T₂",
     "p one V one over T one equals p two V two over T two",
     "The equation of state for a fixed mass of gas in two states."
    ],
    [
     "pV/T = constant",
     "p V over T equals a constant",
     "For a fixed mass of gas, pressure times volume divided by temperature stays the same."
    ],
    [
     "pV = nRT",
     "p V equals n R T",
     "The Clapeyron equation; n is the amount of substance (number of moles), not the number of molecules."
    ],
    [
     "n = m/M",
     "n equals m over capital M",
     "The amount of substance equals the mass divided by the molar mass."
    ],
    [
     "R = 8.31 J/(mol·K)",
     "R equals eight point three one joules per mole per kelvin",
     "The molar gas constant."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lập được phương trình trạng thái từ định luật Boyle và Charles qua trạng thái trung gian; nêu ba trường hợp riêng.",
      "en": "Derives the equation of state from Boyle's and Charles's laws through an intermediate state and names the three special cases."
     },
     {
      "vi": "Giải đúng bài tập bằng p₁V₁/T₁ = p₂V₂/T₂ và pV = nRT, đổi đúng °C sang K, lít sang m³, có đơn vị.",
      "en": "Solves problems correctly with p₁V₁/T₁ = p₂V₂/T₂ and pV = nRT, converting °C to K and litres to m³, with units."
     },
     {
      "vi": "Chọn đúng phương trình khi lượng khí không đổi hoặc thay đổi; giải thích được hiện tượng thực tế (bóng thám không, bơm xe).",
      "en": "Chooses the right equation for a fixed or changing amount of gas and explains real situations (weather balloon, bicycle pump)."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: equation of state, state parameter, amount of substance, molar gas constant.",
      "en": "Uses the key words correctly: equation of state, state parameter, amount of substance, molar gas constant."
     },
     {
      "vi": "Đọc đúng “p V equals n R T”, “joules per mole per kelvin”; trình bày các bước theo mẫu câu First…, Then….",
      "en": "Says “p V equals n R T” and “joules per mole per kelvin” correctly and describes steps with First…, Then…."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết phương trình Clapeyron và gọi tên từng kí hiệu bằng tiếng Anh.",
      "en": "Write the Clapeyron equation and name each symbol in English."
     },
     {
      "vi": "0,10 mol khí ở 300 K trong bình 2,0 lít. Tính áp suất của khí.",
      "en": "0.10 mol of gas is at 300 K in a 2.0 L container. Calculate its pressure."
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “state parameter” hoặc “molar gas constant”.",
      "en": "Write one English sentence with “state parameter” or “molar gas constant”."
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
     "vi": "Gợi tò mò về khí khi cả ba thông số thay đổi; dự đoán.",
     "en": "Spark curiosity about a gas when all three variables change; predict."
    },
    "noiDung": {
     "vi": "Video p – T ở thể tích không đổi; câu dự đoán.",
     "en": "Constant-volume p – T video; prediction question."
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
     "vi": "Đo p ở nhiều cặp (V, T).",
     "en": "Measure p for several (V, T) pairs."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-phuong-trinh-trang-thai; bảng số liệu.",
     "en": "Simulation vl12-phuong-trinh-trang-thai; data table."
    },
    "sanPham": {
     "vi": "Bảng 5 trạng thái.",
     "en": "A table of 5 states."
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
     "vi": "Tính pV/T, kết luận đại lượng bảo toàn.",
     "en": "Work out pV/T and find what stays constant."
    },
    "noiDung": {
     "vi": "Bảng tính, câu hỏi sai số.",
     "en": "Spreadsheet, uncertainty question."
    },
    "sanPham": {
     "vi": "pV/T = 10·10⁻³ J/K.",
     "en": "pV/T = 10·10⁻³ J/K."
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
     "vi": "Kiến thức: phương trình trạng thái khí lí tưởng",
     "en": "Explain: the ideal gas equation of state"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu phương trình trạng thái, pV = nRT song ngữ; giải ví dụ.",
     "en": "State the equation of state and pV = nRT in both languages; solve an example."
    },
    "noiDung": {
     "vi": "pV/T = hằng số; ví dụ 10 L → 4 L.",
     "en": "pV/T = constant; the 10 L → 4 L example."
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
     "vi": "Phản biện lời giải AI dùng nhiệt độ Celsius.",
     "en": "Question an AI solution using Celsius."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, đáp số 3,3 atm.",
     "en": "The mistake named and the right answer 3.3 atm."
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
     "vi": "Luyện tập, vận dụng vào lốp xe, khí cầu thám không; củng cố từ vựng.",
     "en": "Practise and apply to tyres and weather balloons; review vocabulary."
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
    "vi": "Chương II. Khí lí tưởng",
    "en": "Chapter II. Ideal gases"
   },
   "tieu": {
    "vi": "Bài 11. Phương trình trạng thái của khí lí tưởng",
    "en": "Lesson 11. The equation of state of an ideal gas"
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
      "vi": "Thí nghiệm áp suất – nhiệt độ thật → đổi cả V và T trên mô phỏng → tự rút ra pV/T = hằng số → kiểm chứng, phản biện cùng AI",
      "en": "A real pressure–temperature experiment → change both V and T on the simulation → find pV/T = constant yourself → check and question it with AI"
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
     "Good morning, class. What happens to a gas when volume, pressure and temperature all change?",
     "Chào cả lớp. Khi thể tích, áp suất và nhiệt độ cùng thay đổi thì chất khí thế nào?"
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
     "ideal gas",
     "/aɪˈdiːəl ɡæs/",
     "khí lí tưởng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-phuong-trinh-trang-thai (nR = 0,01 J/K, p = nRT/V; đổi V và t bằng hai thanh trượt). Bài cũ (vl12-bai11) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** các thông số trạng thái p, V, T của một lượng khí.",
       "en": "**Describe** the state variables p, V and T of a gas."
      },
      {
       "vi": "**Đổi đồng thời V và T trên mô phỏng**, tính pV/T bằng bảng tính.",
       "en": "**Change V and T together on the simulation** and work out pV/T in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** phương trình trạng thái pV/T = hằng số và pV = nRT.",
       "en": "**State the equation of state pV/T = constant and pV = nRT in Vietnamese and in English**."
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
         "vi": "Xem thí nghiệm p – T thật; dự đoán",
         "en": "Watch a real p – T experiment; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đổi V, T và đọc p trên mô phỏng",
         "en": "Change V and T and read p on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: pV/T",
         "en": "Spreadsheet: pV/T"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Phương trình trạng thái song ngữ",
         "en": "The equation of state in two languages"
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
         "vi": "Đề có lời giải trên trang, lốp xe, khí cầu",
         "en": "Practice test with solutions on the site, tyres, weather balloons"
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
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Gộp hai mô hình Boyle và Charles vào một mô hình số (bảng tính) để tạo nội dung mới: phương trình trạng thái.",
         "en": "Combine the Boyle and Charles models into one digital model (a spreadsheet) to make new content: the equation of state."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm tính toán hoặc mô phỏng làm giải pháp công nghệ để giải bài tập vận dụng.",
         "en": "Use calculation or simulation software as a technology solution to solve application problems."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ cách giải và học liệu số về khí lí tưởng với bạn qua nền tảng số phù hợp (nhóm lớp).",
         "en": "Share solutions and digital materials about ideal gases with classmates on a suitable platform (class group)."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Tích hợp các mô hình định luật riêng lẻ vào một công cụ giải bài tập tổng quát; đánh giá giải pháp công nghệ trong quản lí khí hoá lỏng.",
         "en": "Join single-law models into one general problem solver; judge technology solutions for managing liquefied gas."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số p, V, T trong mô hình để kết quả khớp phương trình Clapeyron (pV = nRT).",
         "en": "Test and adjust p, V, T in the model so the output matches the Clapeyron equation (pV = nRT)."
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
         "vi": "ideal gas",
         "en": "ideal gas"
        },
        {
         "vi": "/aɪˈdiːəl ɡæs/",
         "en": "/aɪˈdiːəl ɡæs/"
        },
        {
         "vi": "khí lí tưởng",
         "en": "khí lí tưởng"
        }
       ],
       [
        {
         "vi": "equation of state",
         "en": "equation of state"
        },
        {
         "vi": "/ɪˈkweɪʒn əv steɪt/",
         "en": "/ɪˈkweɪʒn əv steɪt/"
        },
        {
         "vi": "phương trình trạng thái",
         "en": "phương trình trạng thái"
        }
       ],
       [
        {
         "vi": "amount of substance",
         "en": "amount of substance"
        },
        {
         "vi": "/əˈmaʊnt əv ˈsʌbstəns/",
         "en": "/əˈmaʊnt əv ˈsʌbstəns/"
        },
        {
         "vi": "lượng chất / số mol",
         "en": "lượng chất / số mol"
        }
       ],
       [
        {
         "vi": "mole",
         "en": "mole"
        },
        {
         "vi": "/məʊl/",
         "en": "/məʊl/"
        },
        {
         "vi": "mol",
         "en": "mol"
        }
       ],
       [
        {
         "vi": "molar mass",
         "en": "molar mass"
        },
        {
         "vi": "/ˈməʊlə mæs/",
         "en": "/ˈməʊlə mæs/"
        },
        {
         "vi": "khối lượng mol",
         "en": "khối lượng mol"
        }
       ],
       [
        {
         "vi": "molar gas constant",
         "en": "molar gas constant"
        },
        {
         "vi": "/ˈməʊlə ɡæs ˈkɒnstənt/",
         "en": "/ˈməʊlə ɡæs ˈkɒnstənt/"
        },
        {
         "vi": "hằng số khí lí tưởng",
         "en": "hằng số khí lí tưởng"
        }
       ],
       [
        {
         "vi": "state parameter",
         "en": "state parameter"
        },
        {
         "vi": "/steɪt pəˈræmɪtə/",
         "en": "/steɪt pəˈræmɪtə/"
        },
        {
         "vi": "thông số trạng thái",
         "en": "thông số trạng thái"
        }
       ],
       [
        {
         "vi": "intermediate state",
         "en": "intermediate state"
        },
        {
         "vi": "/ˌɪntəˈmiːdiət steɪt/",
         "en": "/ˌɪntəˈmiːdiət steɪt/"
        },
        {
         "vi": "trạng thái trung gian",
         "en": "trạng thái trung gian"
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
     "ideal gas",
     "/aɪˈdiːəl ɡæs/",
     "khí lí tưởng"
    ],
    [
     "equation of state",
     "/ɪˈkweɪʒn əv steɪt/",
     "phương trình trạng thái"
    ],
    [
     "amount of substance",
     "/əˈmaʊnt əv ˈsʌbstəns/",
     "lượng chất / số mol"
    ],
    [
     "mole",
     "/məʊl/",
     "mol"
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
    "vi": "Thí nghiệm thật: áp suất và nhiệt độ ở thể tích không đổi",
    "en": "Real experiment: pressure and temperature at constant volume"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Áp suất – nhiệt độ của khí ở thể tích không đổi",
       "en": "Pressure and temperature of a gas at constant volume"
      },
      "yt": "2L_ncrFyBy4",
      "nguon": "YouTube – kênh A Level Physics HQ, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Bình khí kín ngâm trong nước được đun nóng dần; áp kế đo áp suất khí.",
        "en": "A sealed flask of gas sits in water that is slowly heated; a gauge measures the gas pressure."
       },
       {
        "vi": "Nhiệt độ tăng thì áp suất thay đổi thế nào?",
        "en": "How does the pressure change as the temperature rises?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Giữ thể tích không đổi, đun nóng khí thì áp suất",
       "en": "At constant volume, heating a gas makes its pressure"
      },
      "chon": [
       {
        "vi": "tăng.",
        "en": "rise."
       },
       {
        "vi": "giảm.",
        "en": "fall."
       },
       {
        "vi": "không đổi.",
        "en": "stay the same."
       },
       {
        "vi": "bằng 0.",
        "en": "become zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phân tử chuyển động nhanh hơn, va chạm thành bình mạnh hơn. Hôm nay ta xét khi cả p, V, T cùng đổi.",
       "en": "Molecules move faster and hit the walls harder. Today we look at p, V and T changing together."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the pressure gauge as the water heats up.",
     "Xem áp kế khi nước nóng dần."
    ]
   ],
   "meo": "Làm nhanh: chai nhựa đậy kín, nhúng vào nước nóng thì căng phồng, nhúng nước đá thì móp."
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
      "vi": "Một lượng khí thay đổi cả p, V, T. Đại lượng nào có thể giữ không đổi?",
      "en": "A gas changes its p, V and T. Which quantity might stay the same?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. pV.",
       "en": "A. pV."
      },
      {
       "vi": "B. V/T.",
       "en": "B. V/T."
      },
      {
       "vi": "C. pV/T.",
       "en": "C. pV/T."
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
   "meo": "Đáp án C, gộp hai định luật Boyle và Charles đã học."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đổi thể tích và nhiệt độ trên mô phỏng",
    "en": "Change volume and temperature on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Phương trình trạng thái khí lí tưởng (mô phỏng của Góc Lý Tin)",
       "en": "The ideal gas equation of state (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-phuong-trinh-trang-thai.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; p = nRT/V với nR = 0,01 J/K: 30 cm³, 27 °C cho 1,00·10⁵ Pa",
      "ds": [
       {
        "vi": "Đặt lần lượt năm trạng thái (V; t): (30 cm³; 27 °C), (20; 27), (20; 87), (40; 100), (15; 0). Mỗi lần đọc áp kế và bấm Ghi số đo.",
        "en": "Set five states (V; t) in turn: (30 cm³; 27 °C), (20; 27), (20; 87), (40; 100), (15; 0). Read the gauge and press Record reading each time."
       },
       {
        "vi": "Quan sát chuyển động phân tử khi nhiệt độ tăng.",
        "en": "Watch the molecules as the temperature rises."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change both the volume and the temperature.",
     "Đổi cả thể tích và nhiệt độ."
    ]
   ],
   "lenh": [
    [
     "Record five states, please.",
     "Các em ghi năm trạng thái."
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
        "vi": "V (cm³)",
        "en": "V (cm³)"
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
        "vi": "p (10⁵ Pa)",
        "en": "p (10⁵ Pa)"
       },
       {
        "vi": "pV/T (10⁻³ J/K)",
        "en": "pV/T (10⁻³ J/K)"
       }
      ],
      "hang": [
       [
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "27",
         "en": "27"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "1,00",
         "en": "1.00"
        },
        {
         "vi": "10,0",
         "en": "10.0"
        }
       ],
       [
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "27",
         "en": "27"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "1,50",
         "en": "1.50"
        },
        {
         "vi": "10,0",
         "en": "10.0"
        }
       ],
       [
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "87",
         "en": "87"
        },
        {
         "vi": "360",
         "en": "360"
        },
        {
         "vi": "1,80",
         "en": "1.80"
        },
        {
         "vi": "10,0",
         "en": "10.0"
        }
       ],
       [
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "373",
         "en": "373"
        },
        {
         "vi": "0,93",
         "en": "0.93"
        },
        {
         "vi": "10,0",
         "en": "10.0"
        }
       ],
       [
        {
         "vi": "15",
         "en": "15"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "273",
         "en": "273"
        },
        {
         "vi": "1,82",
         "en": "1.82"
        },
        {
         "vi": "10,0",
         "en": "10.0"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at the last column.",
     "Các em nhìn cột cuối."
    ]
   ],
   "hoiGV": [
    [
     "Are pV or V/T constant?",
     "pV hay V/T có không đổi không?",
     "Không: pV đổi từ 3,0 đến 3,7 J; chỉ pV/T không đổi."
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
    "vi": "Tìm đại lượng không đổi bằng bảng tính",
    "en": "Find the constant quantity with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập V, t, p; thêm cột T = t + 273, pV, V/T, pV/T.",
       "en": "Enter V, t and p; add columns T = t + 273, pV, V/T and pV/T."
      },
      {
       "vi": "Cột nào không đổi? Giá trị bằng bao nhiêu?",
       "en": "Which column is constant? What is its value?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Áp kế thật sai số ± 0,05·10⁵ Pa; một nhóm được pV/T từ 9,7 đến 10,3·10⁻³ J/K. Kết luận?",
       "en": "A real gauge has ± 0.05·10⁵ Pa uncertainty; a group got pV/T from 9.7 to 10.3·10⁻³ J/K. Conclusion?"
      },
      "chon": [
       {
        "vi": "pV/T không đổi trong phạm vi sai số khoảng ± 3–5 %.",
        "en": "pV/T is constant within an uncertainty of about ± 3–5 %."
       },
       {
        "vi": "pV/T tăng theo nhiệt độ.",
        "en": "pV/T rises with temperature."
       },
       {
        "vi": "Phương trình sai.",
        "en": "The equation is wrong."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "0,05/1,0 = 5 % sai số áp suất đủ giải thích độ lệch 3 %.",
       "en": "A 0.05/1.0 = 5 % pressure uncertainty easily explains a 3 % spread."
      }
     }
    }
   ],
   "giang": [
    [
     "p V over T stays the same.",
     "pV/T không đổi."
    ]
   ]
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phương trình trạng thái khí lí tưởng",
    "en": "The ideal gas equation of state"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Với một lượng khí lí tưởng xác định: pV/T = hằng số, hay p₁V₁/T₁ = p₂V₂/T₂.",
       "en": "For a fixed amount of ideal gas: pV/T = constant, or p₁V₁/T₁ = p₂V₂/T₂."
      },
      {
       "vi": "Phương trình Clapeyron: pV = nRT, với n là số mol, R = 8,31 J/(mol·K).",
       "en": "The Clapeyron equation: pV = nRT, where n is the number of moles and R = 8.31 J/(mol·K)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "T giữ không đổi → định luật Boyle; p giữ không đổi → định luật Charles; V giữ không đổi → p/T = hằng số.",
       "en": "Constant T → Boyle's law; constant p → Charles's law; constant V → p/T = constant."
      },
      {
       "vi": "Ở điều kiện chuẩn (0 °C, 1,013·10⁵ Pa), 1 mol khí chiếm khoảng 22,4 L.",
       "en": "At 0 °C and 1.013·10⁵ Pa, 1 mole of gas takes up about 22.4 L."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "p V over T is constant for a fixed amount of gas.",
     "Với lượng khí xác định, pV/T không đổi."
    ]
   ],
   "lenh": [
    [
     "Say the equation in English with your partner.",
     "Nói phương trình bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "mole",
     "/məʊl/",
     "mol"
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
      "vi": "Một lượng khí 10 L ở 1,0 atm, 27 °C được nén còn 4,0 L và nung lên 127 °C. Tính áp suất lúc sau.",
      "en": "A gas of 10 L at 1.0 atm and 27 °C is compressed to 4.0 L and heated to 127 °C. Find the new pressure."
     }
    },
    {
     "ds": [
      {
       "vi": "T₁ = 300 K, T₂ = 400 K.",
       "en": "T₁ = 300 K, T₂ = 400 K."
      },
      {
       "vi": "p₂ = p₁V₁T₂/(T₁V₂) = 1,0 · 10 · 400/(300 · 4,0) ≈ 3,3 atm.",
       "en": "p₂ = p₁V₁T₂/(T₁V₂) = 1.0 × 10 × 400/(300 × 4.0) ≈ 3.3 atm."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Change Celsius to kelvin first.",
     "Đổi °C sang K trước."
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
      "vi": "Hỏi ví dụ trên, chatbot trả lời: “p₂ = 1,0 · 10 · 127/(27 · 4,0) ≈ 11,8 atm.”",
      "en": "Asked the example above, a chatbot answered: “p₂ = 1.0 × 10 × 127/(27 × 4.0) ≈ 11.8 atm.”"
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
        "vi": "Dùng nhiệt độ Celsius thay cho nhiệt độ tuyệt đối.",
        "en": "It used Celsius instead of absolute temperature."
       },
       {
        "vi": "Đảo ngược V₁ và V₂.",
        "en": "It swapped V₁ and V₂."
       },
       {
        "vi": "Quên đổi L sang m³.",
        "en": "It forgot to convert L to m³."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phải dùng T (K): đáp số 3,3 atm. Tỉ số thể tích không cần đổi đơn vị. Kiểm tra bằng mô phỏng: nén 2,5 lần và nóng thêm 100 °C không thể làm áp suất tăng gần 12 lần.",
       "en": "You must use T in kelvin: the answer is 3.3 atm. A volume ratio needs no unit change. Check on the simulation: squeezing 2.5 times and heating by 100 °C cannot raise the pressure almost 12 times."
      }
     }
    }
   ],
   "giang": [
    [
     "Always use kelvin in gas laws.",
     "Luôn dùng kelvin trong các định luật chất khí."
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
       "vi": "Lốp xe có áp suất 2,0·10⁵ Pa ở 27 °C. Phơi nắng lên 57 °C (thể tích coi như không đổi), áp suất là",
       "en": "A tyre is at 2.0·10⁵ Pa at 27 °C. In the sun it reaches 57 °C (volume roughly constant). Its pressure is"
      },
      "chon": [
       {
        "vi": "2,2·10⁵ Pa.",
        "en": "2.2·10⁵ Pa."
       },
       {
        "vi": "4,2·10⁵ Pa.",
        "en": "4.2·10⁵ Pa."
       },
       {
        "vi": "1,8·10⁵ Pa.",
        "en": "1.8·10⁵ Pa."
       },
       {
        "vi": "2,0·10⁵ Pa.",
        "en": "2.0·10⁵ Pa."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "p₂ = 2,0·10⁵ · 330/300 = 2,2·10⁵ Pa.",
       "en": "p₂ = 2.0·10⁵ × 330/300 = 2.2·10⁵ Pa."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 11 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 11 practice test with solutions on Góc Lý Tin."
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
    "vi": "Khí cầu thám không",
    "en": "Weather balloons"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Khí cầu thám không bay lên cao: áp suất bên ngoài giảm mạnh, nhiệt độ cũng giảm. Khí trong bóng nở ra theo pV/T = hằng số.",
       "en": "A weather balloon rises: outside pressure falls a lot and so does temperature. The gas inside expands according to pV/T = constant."
      },
      {
       "vi": "Ví dụ: mặt đất 1,0·10⁵ Pa, 300 K, 2,0 m³; ở độ cao 10 km 0,26·10⁵ Pa, 223 K → V ≈ 2,0 · 1,0 · 223/(0,26 · 300) ≈ 5,7 m³.",
       "en": "Example: ground 1.0·10⁵ Pa, 300 K, 2.0 m³; at 10 km 0.26·10⁵ Pa, 223 K → V ≈ 2.0 × 1.0 × 223/(0.26 × 300) ≈ 5.7 m³."
      },
      {
       "vi": "Bóng nở tới giới hạn thì vỡ, thiết bị rơi xuống bằng dù.",
       "en": "When the balloon reaches its limit it bursts and the instruments fall back on a parachute."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên bơm lốp xe quá căng trước khi chạy đường dài trời nắng?",
      "en": "Discuss: why should you not over-inflate tyres before a long drive on a hot day?"
     }
    }
   ],
   "giang": [
    [
     "Pressure, volume and temperature change together.",
     "Áp suất, thể tích, nhiệt độ cùng thay đổi."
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
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "equation of state",
        "phương trình trạng thái"
       ],
       [
        "amount of substance",
        "lượng chất / số mol"
       ],
       [
        "mole",
        "mol"
       ],
       [
        "molar mass",
        "khối lượng mol"
       ],
       [
        "molar gas constant",
        "hằng số khí lí tưởng"
       ],
       [
        "state parameter",
        "thông số trạng thái"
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
       "vi": "Viết phương trình trạng thái bằng tiếng Anh.",
       "en": "Write the equation of state in English."
      },
      {
       "vi": "Định luật Boyle là trường hợp riêng nào của phương trình trạng thái?",
       "en": "Which special case of the equation of state is Boyle's law?"
      },
      {
       "vi": "p₁ = 1 atm, V₁ = 6 L, T₁ = 300 K; V₂ = 3 L, T₂ = 600 K. Tính p₂.",
       "en": "p₁ = 1 atm, V₁ = 6 L, T₁ = 300 K; V₂ = 3 L, T₂ = 600 K. Find p₂."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: p₂ = 1 · 6 · 600/(300 · 3) = 4 atm.",
      "en": "Answer to question 3: p₂ = 1 × 6 × 600/(300 × 3) = 4 atm."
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
      "vi": "Bài sau: áp suất khí theo mô hình động học phân tử. Về nhà làm đề tự luyện Bài 11 trên Góc Lý Tin.",
      "en": "Next lesson: gas pressure in the kinetic model. At home, do the Lesson 11 practice test on Góc Lý Tin."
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
