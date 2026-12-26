/* Bài giảng song ngữ – Vật lí 12 – Bài 9. Định luật Boyle – BÀI MẪU THEO KHUNG GÓC LÝ TIN (19/12/2026)
   Khung 6 bước của trang (không theo thứ tự slide của PowerPoint tham khảo): 1 Khởi động bằng hiện tượng thật (video từ mục Thí nghiệm thật)
   → 2 Khám phá bằng thí nghiệm thật và mô phỏng 3D của trang (mo-phong/vl12-khi-li-tuong.html) → 3 Xử lí số liệu bằng bảng tính, có sai số
   → 4 Kiến thức song ngữ → 5 AI và phản biện (sửa lời giải sai của AI) → 6 Luyện tập, vận dụng (đề có lời giải trên trang).
   Lấy từ bài cũ vl12-bai09.js: bảng từ vựng và khbd.clil (theo tài liệu tập huấn của Bộ), ví dụ 10 L → 8 L (SGK tr.39, đã sửa lỗi in), bài bọt khí giếng 6 m.
   Số liệu đã tính lại: pV = nRT = 0,01·300 = 3,00 J; số đọc áp kế làm tròn 0,1·10⁵ Pa; sai số pV dòng 4: 7,5 % → ± 0,24 J;
   bọt khí: 1,013·10⁵ + 1 000·9,8·6 = 1,601·10⁵ Pa, tỉ số 1,58; lặn 10 m nước biển: 1,013·10⁵ + 1 025·9,8·10 ≈ 2,02·10⁵ Pa; 80 °C: pV = 3,53 J.
   Bài cũ vl12-bai09 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai09-moi",
 "tomTat": "../#/bai/bai-9-dinh-luat-boyle",
 "tieuDe": {
  "vi": "Bài 9. Định luật Boyle (bài mẫu Góc Lý Tin)",
  "en": "Lesson 9. Boyle's law (Góc Lý Tin sample)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 11–12 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; bài giảng này; mạng Internet để mở video và mô phỏng (mô phỏng của trang chạy được cả trên máy yếu, nút Xem 2D).",
     "en": "Computer, TV or projector, speakers; this slideshow; Internet for the videos and the simulation (the site's simulation also runs on slow machines with the 2D view button)."
    },
    {
     "vi": "Nếu có: bộ thí nghiệm định luật Boyle (xi lanh có vạch chia, áp kế) cho các nhóm.",
     "en": "If available: a Boyle's law kit (syringe with a scale, pressure gauge) for each group."
    },
    {
     "vi": "Phiếu học tập: bảng 5 lần đo (V ± ΔV, p ± Δp, pV), ô dự đoán, phiếu ra lớp; bảng tính mẫu dùng chung.",
     "en": "Worksheet: a table for 5 readings (V ± ΔV, p ± Δp, pV), a prediction box, an exit ticket; a shared sample spreadsheet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở, máy tính cầm tay.",
     "en": "Physics 12 textbook, notebook, calculator."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có bảng tính nếu có thể.",
     "en": "One phone or computer with a spreadsheet per group if possible."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng báo cáo thí nghiệm ngắn bằng tiếng Anh của nhóm (Aim – Method – Results – Graph – Conclusion “pV is constant”) trên tài liệu chung ở tiết 3, hoặc trình bày 3 phút bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter; instead, each group writes a short English lab report (Aim – Method – Results – Graph – Conclusion “pV is constant”) in the shared document in period 3, or gives a 3-minute English presentation. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.9, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Boyle's law",
     "am": "/ˈbɔɪlz lɔː/",
     "nghia": "định luật Boyle",
     "cau": "Boyle's law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume."
    },
    {
     "tu": "isothermal process",
     "am": "/ˌaɪsəˈθɜːml ˈprəʊses/",
     "nghia": "quá trình đẳng nhiệt",
     "cau": "An isothermal process is a change of state in which the thermodynamic temperature of the system remains constant."
    },
    {
     "tu": "state variable",
     "am": "/steɪt ˈveəriəbl/",
     "nghia": "thông số trạng thái",
     "cau": "The macroscopic state of an ideal gas is defined by state variables such as pressure, volume and temperature."
    },
    {
     "tu": "fixed mass",
     "am": "/fɪkst mæs/",
     "nghia": "khối lượng xác định",
     "cau": "In this experiment, we investigate the relationship between pressure and volume for a fixed mass of gas."
    },
    {
     "tu": "equilibrium state",
     "am": "/ˌiːkwɪˈlɪbriəm steɪt/",
     "nghia": "trạng thái cân bằng",
     "cau": "Once the gas settles, it reaches an equilibrium state in which its state variables are uniform throughout."
    },
    {
     "tu": "inversely proportional",
     "am": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
     "nghia": "tỉ lệ nghịch",
     "cau": "According to Boyle's law, the pressure of a gas is inversely proportional to its volume."
    },
    {
     "tu": "isotherm",
     "am": "/ˈaɪsəθɜːm/",
     "nghia": "đường đẳng nhiệt",
     "cau": "An isotherm is a curve on a pressure–volume graph representing a process at constant temperature."
    },
    {
     "tu": "syringe",
     "am": "/sɪˈrɪndʒ/",
     "nghia": "xi lanh",
     "cau": "A sealed syringe is often used in laboratories to demonstrate changes in gas volume."
    },
    {
     "tu": "piston",
     "am": "/ˈpɪstən/",
     "nghia": "pit-tông",
     "cau": "Pushing the piston inwards decreases the volume of the trapped air."
    },
    {
     "tu": "pressure gauge",
     "am": "/ˈpreʃə ɡeɪdʒ/",
     "nghia": "áp kế",
     "cau": "A pressure gauge is attached to the apparatus to monitor the pressure of the gas inside."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Phát biểu định luật",
       "en": "Stating a law"
      },
      "mau": [
       "Boyle's law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume.",
       "p one V one equals p two V two."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách tiến hành thí nghiệm",
       "en": "Describing an experimental procedure"
      },
      "mau": [
       "First, we push the piston slowly. Next, we wait until the needle stops. Then, we read the pressure gauge.",
       "We repeat the measurement for five different volumes."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả số liệu, đồ thị",
       "en": "Describing data and graphs"
      },
      "mau": [
       "As the volume decreases, the pressure increases.",
       "The product pV is almost constant, so the isotherm is a hyperbola."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The new volume is … litres.",
       "The pressure increases to … kilopascals."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi phân công và đọc số liệu thí nghiệm, phát biểu quy luật từ số liệu, đọc phương trình khớp hàm và R², trình bày bài bọt khí, nói 1 phút về ví dụ đẳng nhiệt và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they share roles and read out their data, state the rule from their data, read the fitted equation and R², present the air-bubble problem, give a 1-minute talk on an isothermal example and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Thông số trạng thái (p, V, T); quá trình đẳng nhiệt; thí nghiệm khảo sát p theo V; định luật Boyle pV = hằng số, p₁V₁ = p₂V₂; đường đẳng nhiệt (hypebol trên đồ thị p – V).",
     "en": "State variables (p, V, T); the isothermal process; the experiment on p and V; Boyle's law pV = constant, p₁V₁ = p₂V₂; isotherms (hyperbolas on a p–V graph)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thí nghiệm, đọc số liệu, đồ thị và phát biểu định luật trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe the experiment, read data and graphs and state the law in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ dự đoán, thiết kế phương án, đo và xử lí số liệu (tính pV, sai số) đến khái quát thành định luật; khớp hàm và đánh giá kết quả (vì sao số mũ ≈ −0,93); vận dụng vào bài toán nhiều bước (bọt khí).",
     "en": "From predicting, planning, measuring and processing data (pV, errors) to generalising a law; curve fitting and evaluating the result (why the exponent is about −0.93); applying it to multi-step problems (the air bubble)."
    },
    "culture": {
     "vi": "Bơm xe đạp, bình xịt khử trùng; an toàn khi lặn biển ở Phú Quốc (thở ra đều khi nổi lên); nhà khoa học Robert Boyle (1627–1691).",
     "en": "Bicycle pumps and disinfectant sprayers; safety when scuba diving in Phu Quoc (breathe out steadily when rising); the scientist Robert Boyle (1627–1691)."
    }
   },
   "phieu": {
    "tomTat": [
     "An isothermal process is a process in which the temperature of a fixed mass of gas remains constant.",
     "Boyle's law: the pressure of a fixed mass of ideal gas is inversely proportional to its volume, provided its temperature remains constant: pV = constant.",
     "For an isothermal change from state 1 to state 2: p₁V₁ = p₂V₂. On a p–V graph, an isotherm is a hyperbola; isotherms at higher temperatures lie further from the axes."
    ],
    "viDu": {
     "de": "A fixed mass of gas has a volume of 10 L at a pressure of 100 000 Pa. Calculate its new volume when the pressure is increased to 125 000 Pa at constant temperature.",
     "buoc": [
      "Step 1 – Identify the process and the known values: the temperature is constant, so this is an isothermal process. State 1: p₁ = 100 000 Pa, V₁ = 10 L. State 2: p₂ = 125 000 Pa, V₂ = ?",
      "Step 2 – Write the formula: Boyle's law p₁V₁ = p₂V₂, so V₂ = p₁V₁/p₂.",
      "Step 3 – Substitute and conclude: V₂ = (100 000 × 10)/125 000 = 8 L. The volume decreases to 8 L (both sides use the same units, so there is no need to convert litres to m³)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following describes an isotherm of a fixed mass of gas on a p–V graph?",
      "chon": [
       "A straight line through the origin.",
       "A hyperbola.",
       "A horizontal line.",
       "A vertical line."
      ],
      "dung": 1,
      "dap": "B. pV = constant, so p = constant/V: the graph of p against V is a hyperbola."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "isothermal process",
        "quá trình đẳng nhiệt"
       ],
       [
        "isotherm",
        "đường đẳng nhiệt"
       ],
       [
        "pressure gauge",
        "áp kế"
       ],
       [
        "state variable",
        "thông số trạng thái"
       ]
      ],
      "dap": "1 – quá trình đẳng nhiệt; 2 – đường đẳng nhiệt; 3 – áp kế; 4 – thông số trạng thái."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Boyle's law states that for a ______ mass of gas at constant temperature, pressure is ______ proportional to volume.",
      "dap": "fixed; inversely."
     },
     {
      "loai": "dungSai",
      "de": "A fixed mass of gas at constant temperature has a pressure of 2.0 × 10⁵ Pa and a volume of 3.0 L.",
      "y": [
       {
        "en": "If the volume is reduced to 1.5 L, the pressure becomes 4.0 × 10⁵ Pa.",
        "dung": true
       },
       {
        "en": "The product pV stays equal to 6.0 × 10⁵ Pa·L during the process.",
        "dung": true
       },
       {
        "en": "If the volume increases to 6.0 L, the pressure increases to 4.0 × 10⁵ Pa.",
        "dung": false
       },
       {
        "en": "On a p–V graph, this process is a straight line through the origin.",
        "dung": false
       }
      ],
      "dap": "a True: p₂ = (2.0 × 10⁵ × 3.0)/1.5 = 4.0 × 10⁵ Pa. b True: pV = 2.0 × 10⁵ × 3.0 = 6.0 × 10⁵ Pa·L. c False: p₂ = (2.0 × 10⁵ × 3.0)/6.0 = 1.0 × 10⁵ Pa – the pressure decreases. d False: the isotherm is a hyperbola."
     },
     {
      "loai": "tinh",
      "de": "A balloon contains 0.04 m³ of air at a pressure of 120 kPa. Calculate the pressure of the air inside when its volume is reduced to 0.025 m³ at constant temperature.",
      "dap": "p₁V₁ = p₂V₂ → p₂ = (120 × 0.04)/0.025 = 192 kPa."
     },
     {
      "loai": "tinh",
      "de": "A fixed mass of ideal gas expands isothermally until its volume is doubled. (a) If the initial pressure is p, what is the final pressure in terms of p? (b) Describe the p–V graph of this expansion, showing the initial and final states.",
      "dap": "(a) p₁V₁ = p₂V₂ → p₂ = p·V/(2V) = p/2. (b) The graph is part of a hyperbola falling from the initial state (V, p) to the final state (2V, p/2); as V increases, p decreases, and pV is the same at every point."
     },
     {
      "loai": "tinh",
      "de": "The pressure of a fixed mass of gas at constant temperature is increased by 25%. By what percentage does its volume decrease? Show your working.",
      "dap": "p₂ = 1.25p₁. V₂ = p₁V₁/p₂ = V₁/1.25 = 0.80V₁. The volume decreases by 20% (not 25%)."
     },
     {
      "loai": "giaiThich",
      "de": "In the Boyle's law experiment, why must the piston be moved slowly, and why should you wait a few seconds before reading the pressure gauge?",
      "dap": "Pushing the piston quickly does work on the gas and warms it, so the temperature would not stay constant (the process would not be isothermal). Waiting lets the gas reach an equilibrium state, with the same temperature as the room and a steady gauge reading."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 9, Lesson 12.9, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu và 3 câu hỏi của tài liệu (đã kiểm tra: 8 L; 192 kPa; p/2; thể tích giảm 20%); câu phác đồ thị p – V viết thành câu mô tả để làm trên phiếu in; thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích. Tài liệu không có số liệu sai cần sửa."
   },
   "docCongThuc": [
    [
     "pV = constant",
     "p V equals a constant",
     "For a fixed mass of gas at constant temperature, pressure times volume stays the same."
    ],
    [
     "p₁V₁ = p₂V₂",
     "p one V one equals p two V two",
     "The product of pressure and volume in state 1 equals that in state 2."
    ],
    [
     "p ∝ 1/V",
     "p is inversely proportional to V",
     "When the volume is halved, the pressure doubles."
    ],
    [
     "1 atm ≈ 1.013 × 10⁵ Pa",
     "one atmosphere is approximately one point oh one three times ten to the five pascals",
     "Standard atmospheric pressure in SI units."
    ],
    [
     "1 L = 10⁻³ m³",
     "one litre equals ten to the minus three cubic metres",
     "Converting litres to cubic metres (not needed in p₁V₁ = p₂V₂ if both sides use litres)."
    ],
    [
     "p = p₀ + ρgh",
     "p equals p nought plus rho g h",
     "The pressure at depth h in a liquid equals the atmospheric pressure plus rho g h."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được thông số trạng thái, quá trình đẳng nhiệt; phát biểu đúng định luật Boyle với hai điều kiện.",
      "en": "States the state variables and the isothermal process; states Boyle's law correctly with its two conditions."
     },
     {
      "vi": "Tiến hành thí nghiệm đúng cách (dịch pit-tông từ từ, đợi kim đứng yên), xử lí số liệu, nhận xét pV gần như không đổi.",
      "en": "Does the experiment correctly (moves the piston slowly, waits for the needle to stop), processes the data and notices that pV is almost constant."
     },
     {
      "vi": "Vận dụng p₁V₁ = p₂V₂ giải bài tập, có đơn vị; nhận dạng đường đẳng nhiệt.",
      "en": "Uses p₁V₁ = p₂V₂ to solve problems with units; recognises an isotherm."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: isothermal process, isotherm, inversely proportional, state variable, pressure gauge.",
      "en": "Uses the key words correctly: isothermal process, isotherm, inversely proportional, state variable, pressure gauge."
     },
     {
      "vi": "Phát biểu định luật Boyle và đọc công thức “p one V one equals p two V two” bằng tiếng Anh; mô tả các bước thí nghiệm bằng First, Next, Then.",
      "en": "States Boyle's law and reads “p one V one equals p two V two” in English; describes the experiment with First, Next, Then."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Phát biểu định luật Boyle bằng tiếng Anh.",
      "en": "State Boyle's law in English."
     },
     {
      "vi": "Một lượng khí 6 L ở 1 atm bị nén đẳng nhiệt còn 2 L. Áp suất lúc sau bằng bao nhiêu? (Đáp số: 3 atm)",
      "en": "6 L of gas at 1 atm is compressed isothermally to 2 L. What is the new pressure? (Answer: 3 atm)"
     },
     {
      "vi": "Phân biệt isothermal process và isotherm; viết nghĩa của pressure gauge.",
      "en": "Explain the difference between an isothermal process and an isotherm; give the meaning of pressure gauge."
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
     "vi": "Nêu được vấn đề: quan hệ giữa áp suất và thể tích của một lượng khí; đưa ra dự đoán có lí do.",
     "en": "Raise the question of how pressure and volume are related; make a reasoned prediction."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số – AI, từ vựng; video quả bóng trong chuông hút chân không; câu hỏi dự đoán khi thể tích giảm một nửa.",
     "en": "Objectives, digital and AI skills, vocabulary; the balloon-in-a-vacuum video; the prediction for halving the volume."
    },
    "sanPham": {
     "vi": "Dự đoán của từng nhóm ghi trên phiếu và trên bảng.",
     "en": "Each group's prediction on the worksheet and on the board."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu video (slide 5), nêu câu hỏi dự đoán (slide 6).",
      "en": "T plays the video (slide 5) and asks for a prediction (slide 6).",
      "noi": [
       [
        "Watch the balloon. Why does it get bigger?",
        "Các em xem quả bóng. Vì sao nó to ra?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, thảo luận cặp, ghi dự đoán.",
      "en": "Ss watch, discuss in pairs and write a prediction.",
      "noi": [
       [
        "Discuss with your partner for one minute.",
        "Thảo luận với bạn trong một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2–3 nhóm nói dự đoán và lí do (khuyến khích tiếng Anh).",
      "en": "2–3 groups give their prediction and reason (English encouraged).",
      "noi": [
       [
        "I predict that the pressure will double, because…",
        "Em dự đoán áp suất tăng gấp đôi, vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên bảng, chưa kết luận đúng sai.",
      "en": "T writes the predictions on the board without saying which is right.",
      "noi": [
       [
        "We will test your predictions now.",
        "Bây giờ ta sẽ kiểm tra dự đoán của các em."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Khám phá: thí nghiệm thật và đo trên mô phỏng 3D",
     "en": "Explore: a real experiment and measuring on the 3D simulation"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Mô tả được thí nghiệm đẳng nhiệt; đo được p, V kèm sai số trên mô phỏng.",
     "en": "Describe an isothermal experiment; measure p and V with uncertainties on the simulation."
    },
    "noiDung": {
     "vi": "Video xi lanh – áp kế; mô phỏng 3D của trang, chế độ Đẳng nhiệt, 5 lần đo ở 27 °C.",
     "en": "The syringe and gauge video; the site's 3D simulation in Isothermal mode, 5 readings at 27 °C."
    },
    "sanPham": {
     "vi": "Bảng 5 cặp (V ± ΔV, p ± Δp) trên phiếu và bảng tính chung.",
     "en": "A table of 5 pairs (V ± ΔV, p ± Δp) on the worksheet and the shared spreadsheet."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu video (slide 7), hướng dẫn đo trên mô phỏng (slide 8).",
      "en": "T plays the video (slide 7) and shows how to measure on the simulation (slide 8).",
      "noi": [
       [
        "Read the gauge and write the uncertainty.",
        "Đọc áp kế và ghi sai số."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, ghi số đo, nhập bảng tính.",
      "en": "Groups measure, record and type the data.",
      "noi": [
       [
        "You have ten minutes.",
        "Các em có mười phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo một cặp số đo bất kì.",
      "en": "Each group reports one pair of readings.",
      "noi": [
       [
        "Our reading is one point five times ten to the five pascals at twenty cubic centimetres.",
        "Số đo của nhóm em là 1,5·10⁵ Pa ở 20 cm³."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách đọc độ chia và ghi sai số.",
      "en": "T sums up how to read scale divisions and write uncertainties.",
      "noi": [
       [
        "Always write the uncertainty with your reading.",
        "Luôn ghi sai số kèm số đo."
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
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Tính được pV và sai số; vẽ đồ thị p – V, p – 1/V; khớp hàm bằng đường xu hướng; rút ra quy luật.",
     "en": "Work out pV and its uncertainty; plot p – V and p – 1/V; fit a trendline; find the rule."
    },
    "noiDung": {
     "vi": "Bảng số liệu mẫu ở 27 °C; sai số tỉ đối của tích; bảng tính, đường xu hướng luỹ thừa và tuyến tính.",
     "en": "The sample data at 27 °C; relative uncertainty of a product; a spreadsheet with power and linear trendlines."
    },
    "sanPham": {
     "vi": "Bảng tính có cột pV, 1/V, hai đồ thị, phương trình đường xu hướng; so sánh với dự đoán.",
     "en": "A spreadsheet with pV and 1/V columns, two graphs and the trendline equations; comparison with the prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao tính pV, sai số (slide 9), vẽ đồ thị (slide 10).",
      "en": "T asks Ss to work out pV and its uncertainty (slide 9) and draw the graphs (slide 10).",
      "noi": [
       [
        "Is pV constant within the uncertainty?",
        "Trong phạm vi sai số, pV có không đổi không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính, vẽ, khớp hàm trên bảng tính chung.",
      "en": "Groups calculate, plot and fit in the shared spreadsheet.",
      "noi": [
       [
        "Add a power trendline.",
        "Thêm đường xu hướng luỹ thừa."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày số mũ của đường xu hướng và (pV)tb.",
      "en": "Groups present the exponent and the mean pV.",
      "noi": [
       [
        "The exponent is about minus one.",
        "Số mũ khoảng âm một."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: pV không đổi trong phạm vi sai số; p tỉ lệ nghịch với V.",
      "en": "T concludes: pV is constant within the uncertainty; p is inversely proportional to V.",
      "noi": [
       [
        "So pressure is inversely proportional to volume.",
        "Vậy áp suất tỉ lệ nghịch với thể tích."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: định luật Boyle, mô hình phân tử, đường đẳng nhiệt, ví dụ mẫu",
     "en": "Explain: Boyle's law, particle model, isotherms, worked example"
    },
    "slide": [
     11,
     14
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu được định luật Boyle bằng tiếng Việt và tiếng Anh; giải thích bằng mô hình phân tử; đọc đường đẳng nhiệt; giải bài tập 3 bước.",
     "en": "State Boyle's law in Vietnamese and English; explain it with particles; read isotherms; solve a problem in three steps."
    },
    "noiDung": {
     "vi": "p₁V₁ = p₂V₂; mật độ phân tử và va chạm; hai đường đẳng nhiệt; ví dụ 10 L → 8 L.",
     "en": "p₁V₁ = p₂V₂; molecule density and collisions; two isotherms; the 10 L → 8 L example."
    },
    "sanPham": {
     "vi": "Vở ghi định luật song ngữ; lời giải ví dụ; đáp án câu hỏi nhanh.",
     "en": "Bilingual notes of the law; the worked solution; answers to the quick questions."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho học sinh tự phát biểu trước khi chiếu (slide 11–14).",
      "en": "T lets Ss state the law before showing it (slides 11–14).",
      "noi": [
       [
        "Who can say the law in English?",
        "Em nào nói được định luật bằng tiếng Anh?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh phát biểu, giải thích, làm ví dụ.",
      "en": "Ss state, explain and work through the example.",
      "noi": [
       [
        "Write what you know first.",
        "Ghi cái đã biết trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng trình bày ví dụ và câu hỏi đường đẳng nhiệt.",
      "en": "Two Ss present the example and the isotherm question.",
      "noi": [
       [
        "The new volume is eight litres.",
        "Thể tích mới là tám lít."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật, điều kiện áp dụng, cách đọc công thức.",
      "en": "T sums up the law, its conditions and how to read the formula.",
      "noi": [
       [
        "Same gas, same temperature.",
        "Cùng lượng khí, cùng nhiệt độ."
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
     15,
     15
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Đánh giá được độ tin cậy của một lời giải do AI viết; tìm và sửa lỗi bằng kiến thức vật lí (NLc, NLd).",
     "en": "Judge how reliable an AI solution is; find and fix its mistake with physics (NLc, NLd)."
    },
    "noiDung": {
     "vi": "Bài bọt khí đáy giếng 6 m; lời giải AI quên áp suất khí quyển; cách kiểm tra bằng thực tế, đơn vị, trường hợp đặc biệt.",
     "en": "The bubble in a 6 m well; an AI solution that forgets atmospheric pressure; checking with reality, units and special cases."
    },
    "sanPham": {
     "vi": "Lời giải đã sửa (≈ 1,58 lần) và 3 câu hỏi kiểm tra AI.",
     "en": "The corrected solution (≈ 1.58 times) and three questions for checking AI."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu đề và lời giải AI (slide 15).",
      "en": "T shows the problem and the AI answer (slide 15).",
      "noi": [
       [
        "An AI wrote this. Is it right?",
        "AI viết lời giải này. Có đúng không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, giải lại, viết 3 câu hỏi để kiểm tra AI.",
      "en": "Groups find the mistake, solve it again and write three questions to check AI.",
      "noi": [
       [
        "Check it with what you see in real life.",
        "Đối chiếu với điều em thấy ngoài đời."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày chỗ sai và đáp số đúng.",
      "en": "Groups present the mistake and the right answer.",
      "noi": [
       [
        "The AI forgot atmospheric pressure.",
        "AI quên áp suất khí quyển."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dùng AI để gợi ý, nhưng người học phải kiểm tra bằng kiến thức.",
      "en": "T concludes: use AI for ideas, but you must check it with your knowledge.",
      "noi": [
       [
        "AI can be wrong. You are the checker.",
        "AI có thể sai. Các em là người kiểm tra."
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
     16,
     20
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Giải thích được hiện tượng thực tế bằng định luật Boyle; luyện tập; tự đánh giá.",
     "en": "Explain real situations with Boyle's law; practise; assess yourself."
    },
    "noiDung": {
     "vi": "Lặn biển, bơm xe, xi lanh tiêm; câu hỏi nhanh; trò chơi ghép thẻ; phiếu ra lớp; đề luyện tập có lời giải trên trang.",
     "en": "Diving, a bike pump, a syringe; a quick question; the matching game; the exit ticket; the online practice test with solutions."
    },
    "sanPham": {
     "vi": "Lời giải thích bằng tiếng Anh; điểm trò chơi; phiếu ra lớp; kết quả đề luyện tập trên trang.",
     "en": "Explanations in English; game scores; exit tickets; online test results."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao chọn một ví dụ và giải thích (slide 16), câu hỏi nhanh (slide 17), trò chơi (slide 18), phiếu ra lớp (slide 19).",
      "en": "T asks Ss to explain an example (slide 16), answer the quick question (slide 17), play the game (slide 18) and do the exit ticket (slide 19).",
      "noi": [
       [
        "Explain one example to your partner in English.",
        "Giải thích một ví dụ cho bạn bằng tiếng Anh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm theo cặp, theo đội, cá nhân.",
      "en": "Ss work in pairs, in teams and alone.",
      "noi": [
       [
        "Play the game with your team.",
        "Chơi trò chơi cùng đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội báo điểm; học sinh nộp phiếu ra lớp.",
      "en": "Teams report scores; Ss hand in exit tickets.",
      "noi": [
       [
        "Hand in your exit ticket, please.",
        "Nộp phiếu ra lớp nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, giao làm đề luyện tập Bài 9 trên trang ở nhà.",
      "en": "T gives feedback and sets the Lesson 9 online practice test for homework.",
      "noi": [
       [
        "Do the online test at home and read the solutions.",
        "Về nhà làm đề trên trang và đọc lời giải."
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
    "vi": "Bài 9. Định luật Boyle",
    "en": "Lesson 9. Boyle's law"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12 · Bài giảng mẫu theo khung Góc Lý Tin",
      "en": "Physics 12 · Sample lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Hiện tượng thật → đo bằng mô phỏng 3D → tự rút ra định luật → kiểm chứng, phản biện cùng AI",
      "en": "Real phenomenon → measure with a 3D simulation → find the law yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we will find a law of gases by ourselves.",
     "Chào cả lớp. Hôm nay chúng ta sẽ tự tìm ra một định luật của chất khí."
    ],
    [
     "We start with a real experiment, then we measure, then we check with AI.",
     "Ta bắt đầu từ thí nghiệm thật, rồi đo đạc, rồi kiểm chứng cùng AI."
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
     "Boyle's law",
     "/ˈbɔɪlz lɔː/",
     "định luật Boyle"
    ]
   ],
   "meo": "Bài mẫu của Góc Lý Tin (19/12/2026): không theo thứ tự slide của PowerPoint tham khảo mà theo khung 6 bước của trang: Khởi động bằng hiện tượng thật → Khám phá bằng thí nghiệm/mô phỏng của trang → Xử lí số liệu bằng công cụ số → Kiến thức song ngữ → AI và phản biện → Luyện tập, vận dụng trên trang. Tiết 1: slide 1–8; tiết 2: slide 9–14; tiết 3: slide 15–20. Bài cũ (vl12-bai09) vẫn giữ để thầy so sánh."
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
       "vi": "**Tự tìm ra** quy luật giữa áp suất p và thể tích V của một lượng khí khi nhiệt độ không đổi.",
       "en": "**Find out yourself** how the pressure p and volume V of a gas are related at constant temperature."
      },
      {
       "vi": "**Đo và ghi số đo kèm sai số**, tính pV, vẽ đồ thị p – V và p – 1/V bằng bảng tính.",
       "en": "**Measure and record readings with their uncertainty**, work out pV and plot p – V and p – 1/V in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật Boyle; giải thích bằng mô hình phân tử.",
       "en": "**State Boyle's law in Vietnamese and in English**; explain it with the particle model."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, sửa lại, nói được vì sao.",
       "en": "**Judge a solution written by AI**: find the mistake, correct it and say why."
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
         "vi": "Xem thí nghiệm thật, dự đoán",
         "en": "Watch a real experiment and predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo p, V trên mô phỏng 3D của trang",
         "en": "Measure p and V on the site's 3D simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: pV, sai số, đồ thị",
         "en": "Spreadsheet: pV, uncertainty, graphs"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật Boyle song ngữ, mô hình phân tử",
         "en": "Boyle's law in two languages, particle model"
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
         "vi": "Đề có lời giải trên trang, tình huống thật",
         "en": "Practice test with solutions on the site, real situations"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "There are six steps today. In step five you will check an answer written by AI.",
     "Hôm nay có sáu bước. Ở bước năm các em sẽ kiểm tra một lời giải do AI viết."
    ]
   ],
   "hoiGV": [
    [
     "Which step do you think is the most difficult?",
     "Em nghĩ bước nào khó nhất?",
     "Tuỳ học sinh; thường là xử lí số liệu, sai số."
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
    "vi": "Ba năng lực em rèn trong bài",
    "en": "Three skills you practise today"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Năng lực",
        "en": "Skill"
       },
       {
        "vi": "Trong bài này",
        "en": "In this lesson"
       }
      ],
      "hang": [
       [
        {
         "vi": "Năng lực số 1.3.NC1a",
         "en": "Digital 1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu số liệu p, V trên bảng tính, vẽ đồ thị đẳng nhiệt.",
         "en": "Organise and save p, V data in a spreadsheet and plot the isotherm."
        }
       ],
       [
        {
         "vi": "Năng lực số 5.1.NC1a",
         "en": "Digital 5.1.NC1a"
        },
        {
         "vi": "Nhận ra giới hạn của mô phỏng (độ chia, làm tròn) và xử lí để số liệu tin cậy.",
         "en": "Spot the limits of a simulation (scale divisions, rounding) and deal with them to get reliable data."
        }
       ],
       [
        {
         "vi": "Năng lực số 2.4.NC1a",
         "en": "Digital 2.4.NC1a"
        },
        {
         "vi": "Cả nhóm cùng nhập số liệu vào một bảng tính chung.",
         "en": "The whole group enters data into one shared spreadsheet."
        }
       ],
       [
        {
         "vi": "AI – NLc, NLd",
         "en": "AI – NLc, NLd"
        },
        {
         "vi": "Dùng đường xu hướng để khớp hàm; đánh giá độ tin cậy của lời giải AI bằng kiến thức vật lí.",
         "en": "Use a trendline to fit a function; judge how reliable an AI solution is with physics."
        }
       ],
       [
        {
         "vi": "Song ngữ (mức 2)",
         "en": "Bilingual (level 2)"
        },
        {
         "vi": "Đọc từ khoá, nói mẫu câu, viết kết luận bằng tiếng Anh.",
         "en": "Read the key words, say the model sentences, write the conclusion in English."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "You will use a spreadsheet and you will check AI, not just copy it.",
     "Các em sẽ dùng bảng tính và kiểm tra AI, không chép lại AI."
    ]
   ],
   "meo": "Mã năng lực số, AI giữ theo Phụ lục III của tổ (3 tiết, tuần 11–12). Lớp không có mạng: mô phỏng chạy trên máy GV chiếu lên ti vi; bảng tính làm trên máy GV, học sinh đọc số và tính bằng máy tính cầm tay."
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
         "vi": "Boyle's law",
         "en": "Boyle's law"
        },
        {
         "vi": "/ˈbɔɪlz lɔː/",
         "en": "/ˈbɔɪlz lɔː/"
        },
        {
         "vi": "định luật Boyle",
         "en": "định luật Boyle"
        }
       ],
       [
        {
         "vi": "isothermal process",
         "en": "isothermal process"
        },
        {
         "vi": "/ˌaɪsəˈθɜːml ˈprəʊses/",
         "en": "/ˌaɪsəˈθɜːml ˈprəʊses/"
        },
        {
         "vi": "quá trình đẳng nhiệt",
         "en": "quá trình đẳng nhiệt"
        }
       ],
       [
        {
         "vi": "state variable",
         "en": "state variable"
        },
        {
         "vi": "/steɪt ˈveəriəbl/",
         "en": "/steɪt ˈveəriəbl/"
        },
        {
         "vi": "thông số trạng thái",
         "en": "thông số trạng thái"
        }
       ],
       [
        {
         "vi": "fixed mass",
         "en": "fixed mass"
        },
        {
         "vi": "/fɪkst mæs/",
         "en": "/fɪkst mæs/"
        },
        {
         "vi": "khối lượng xác định",
         "en": "khối lượng xác định"
        }
       ],
       [
        {
         "vi": "equilibrium state",
         "en": "equilibrium state"
        },
        {
         "vi": "/ˌiːkwɪˈlɪbriəm steɪt/",
         "en": "/ˌiːkwɪˈlɪbriəm steɪt/"
        },
        {
         "vi": "trạng thái cân bằng",
         "en": "trạng thái cân bằng"
        }
       ],
       [
        {
         "vi": "inversely proportional",
         "en": "inversely proportional"
        },
        {
         "vi": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
         "en": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/"
        },
        {
         "vi": "tỉ lệ nghịch",
         "en": "tỉ lệ nghịch"
        }
       ],
       [
        {
         "vi": "isotherm",
         "en": "isotherm"
        },
        {
         "vi": "/ˈaɪsəθɜːm/",
         "en": "/ˈaɪsəθɜːm/"
        },
        {
         "vi": "đường đẳng nhiệt",
         "en": "đường đẳng nhiệt"
        }
       ],
       [
        {
         "vi": "syringe",
         "en": "syringe"
        },
        {
         "vi": "/sɪˈrɪndʒ/",
         "en": "/sɪˈrɪndʒ/"
        },
        {
         "vi": "xi lanh",
         "en": "xi lanh"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and repeat: isothermal, inversely proportional, pressure gauge.",
     "Nghe và nhắc lại: isothermal, inversely proportional, pressure gauge."
    ]
   ],
   "tu": [
    [
     "Boyle's law",
     "/ˈbɔɪlz lɔː/",
     "định luật Boyle"
    ],
    [
     "isothermal process",
     "/ˌaɪsəˈθɜːml ˈprəʊses/",
     "quá trình đẳng nhiệt"
    ],
    [
     "state variable",
     "/steɪt ˈveəriəbl/",
     "thông số trạng thái"
    ],
    [
     "fixed mass",
     "/fɪkst mæs/",
     "khối lượng xác định"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (Lesson 12.9) để cả tổ dùng thống nhất. Đọc mẫu 3 từ khó, học sinh đọc theo."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: quả bóng trong chuông hút chân không",
    "en": "Real experiment: a balloon in a vacuum bell jar"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Quả bóng trong chuông hút chân không",
       "en": "A balloon in a vacuum bell jar"
      },
      "yt": "B1UmK90s1fA",
      "nguon": "YouTube, kênh thí nghiệm Vật lí",
      "kiem": "13/12/2026: kiểm tra bằng YouTube oEmbed; 19/12/2026: có trong mục Thí nghiệm thật của trang",
      "ds": [
       {
        "vi": "Xem video, chú ý kích thước quả bóng khi máy hút khí ra khỏi chuông.",
        "en": "Watch the video. Look at the size of the balloon as the pump takes air out of the jar."
       },
       {
        "vi": "Khí trong bóng không thêm, không bớt. Vì sao bóng to ra?",
        "en": "No air goes into or out of the balloon. Why does it get bigger?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi áp suất bên ngoài quả bóng giảm, thể tích khí trong bóng",
       "en": "When the pressure outside the balloon falls, the volume of the gas inside"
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
        "vi": "lúc tăng lúc giảm.",
        "en": "goes up and down."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bóng nở ra cho đến khi áp suất khí trong bóng bằng áp suất bên ngoài: áp suất giảm thì thể tích tăng. Hôm nay ta tìm quy luật chính xác.",
       "en": "The balloon swells until the gas pressure inside matches the pressure outside: lower pressure, larger volume. Today we find the exact rule."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the balloon. Nobody touches it. What happens?",
     "Các em xem quả bóng. Không ai chạm vào nó. Điều gì xảy ra?"
    ],
    [
     "The amount of air in the balloon does not change. So why does it grow?",
     "Lượng khí trong bóng không đổi. Vậy sao nó to ra?"
    ]
   ],
   "hoiGV": [
    [
     "What changes outside the balloon?",
     "Bên ngoài quả bóng, cái gì thay đổi?",
     "Áp suất không khí trong chuông giảm."
    ]
   ],
   "meo": "Video thí nghiệm thật lấy từ mục Thí nghiệm thật của trang (Lí 12 Bài 13). Chiếu 1–2 phút đầu là đủ."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "1. Khởi động · Predict",
    "en": "1. Predict"
   },
   "tieu": {
    "vi": "Dự đoán trước khi đo",
    "en": "Predict before you measure"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một lượng khí trong xi lanh, nhiệt độ giữ không đổi. Em đẩy pit-tông để thể tích còn **một nửa**.",
      "en": "A gas is trapped in a syringe and kept at the same temperature. You push the piston until the volume is **halved**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em dự đoán áp suất khí sẽ",
       "en": "You predict that the gas pressure will"
      },
      "chon": [
       {
        "vi": "tăng gấp đôi.",
        "en": "double."
       },
       {
        "vi": "tăng nhưng không đến gấp đôi.",
        "en": "rise, but less than double."
       },
       {
        "vi": "giảm một nửa.",
        "en": "halve."
       },
       {
        "vi": "không đổi.",
        "en": "stay the same."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đây chỉ là dự đoán. Bước 2 em sẽ đo để kiểm tra.",
       "en": "This is only a prediction. In step 2 you will measure to check it."
      }
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “I predict that the pressure will double, because…”",
       "en": "Model sentence: “I predict that the pressure will double, because…”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Write your prediction first. Do not change it later.",
     "Các em ghi dự đoán trước. Lát nữa không sửa lại."
    ]
   ],
   "lenh": [
    [
     "Write your prediction on the worksheet.",
     "Ghi dự đoán vào phiếu."
    ]
   ],
   "meo": "Giữ lại dự đoán của từng nhóm trên bảng để cuối bước 3 so sánh."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "2. Khám phá · Real experiment",
    "en": "2. Explore · Real experiment"
   },
   "tieu": {
    "vi": "Thí nghiệm thật với xi lanh và áp kế",
    "en": "A real experiment with a syringe and a pressure gauge"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm định luật Boyle với xi lanh và áp kế",
       "en": "Demonstrating Boyle's law with a syringe and a pressure gauge"
      },
      "yt": "Nn08kwmPbcQ",
      "nguon": "YouTube, kênh UnitedScientific (nhà sản xuất thiết bị thí nghiệm)",
      "kiem": "19/12/2026: mở trên trang Thí nghiệm thật của Góc Lý Tin, video phát được",
      "ds": [
       {
        "vi": "Quan sát: người làm thí nghiệm đẩy pit-tông từ từ. Vì sao phải đẩy từ từ?",
        "en": "Watch: the piston is pushed slowly. Why slowly?"
       },
       {
        "vi": "Đọc vài cặp số V, p trên màn hình và ghi vào phiếu.",
        "en": "Read a few pairs of V and p from the screen and write them down."
       }
      ]
     }
    },
    {
     "p": {
      "vi": "Đẩy từ từ để khí kịp trao đổi nhiệt với bên ngoài: nhiệt độ gần như không đổi.",
      "en": "Push slowly so the gas can exchange heat with the air outside: the temperature stays almost the same."
     }
    }
   ],
   "giang": [
    [
     "Why does he push the piston slowly?",
     "Vì sao người ta đẩy pit-tông từ từ?"
    ],
    [
     "So the temperature does not change. This is an isothermal process.",
     "Để nhiệt độ không đổi. Đó là quá trình đẳng nhiệt."
    ]
   ],
   "hoiGV": [
    [
     "What would happen to the temperature if we pushed very fast?",
     "Nếu đẩy rất nhanh thì nhiệt độ khí thế nào?",
     "Khí nóng lên (Bài 2: nén nhanh làm tăng nội năng)."
    ]
   ],
   "tu": [
    [
     "isothermal process",
     "/ˌaɪsəˈθɜːml ˈprəʊses/",
     "quá trình đẳng nhiệt"
    ]
   ],
   "meo": "Nếu trường có bộ thí nghiệm Hình 9.4 SGK thì cho các nhóm làm thật thay cho video; mô phỏng ở slide sau dùng để đo thêm và kiểm tra."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Measure",
    "en": "2. Explore · Measure"
   },
   "tieu": {
    "vi": "Đo p và V trên mô phỏng 3D của trang",
    "en": "Measure p and V on the site's 3D simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định luật Boyle và định luật Charles (mô phỏng 3D của Góc Lý Tin)",
       "en": "Boyle's law and Charles's law (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl12-khi-li-tuong.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở trên trang thật, áp kế chỉ 1,0·10⁵ Pa ở 30 cm³, 27 °C (pV = 3,00 J)",
      "ds": [
       {
        "vi": "Chọn Đẳng nhiệt, giữ t = 27 °C. Đặt V = 15, 20, 30, 40, 50 cm³.",
        "en": "Choose Isothermal and keep t = 27 °C. Set V = 15, 20, 30, 40 and 50 cm³."
       },
       {
        "vi": "Mỗi lần đọc p trên áp kế (độ chia nhỏ nhất 0,1·10⁵ Pa) và V trên thước (độ chia 1 cm³); ghi kèm sai số bằng nửa độ chia.",
        "en": "Each time read p on the gauge (smallest division 0.1×10⁵ Pa) and V on the scale (1 cm³); write each reading with an uncertainty of half a division."
       },
       {
        "vi": "Bấm Ghi số đo để lưu vào bảng của mô phỏng; nhập cùng số liệu vào bảng tính chung của nhóm.",
        "en": "Press Record reading to save it in the simulation's table, and type the same data into your group's shared spreadsheet."
       }
      ]
     }
    },
    {
     "p": {
      "vi": "Mở ngay trên slide, hoặc mở tab mới: Góc Lý Tin → Mô phỏng → Vật lí 12 → Định luật Boyle.",
      "en": "Open it on the slide or in a new tab: Góc Lý Tin → Simulations → Physics 12 → Boyle's law."
     }
    }
   ],
   "giang": [
    [
     "Read the gauge carefully. Write the reading and its uncertainty.",
     "Đọc áp kế cẩn thận. Ghi số đo kèm sai số."
    ],
    [
     "The smallest division is zero point one times ten to the five pascals.",
     "Độ chia nhỏ nhất là 0,1·10⁵ Pa."
    ]
   ],
   "lenh": [
    [
     "Work in your groups. You have ten minutes.",
     "Làm việc theo nhóm. Các em có mười phút."
    ]
   ],
   "tu": [
    [
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
    ],
    [
     "uncertainty",
     "/ʌnˈsɜːtnti/",
     "sai số"
    ]
   ],
   "meo": "Mô phỏng hiện cả số đọc trên áp kế (làm tròn theo độ chia) và giá trị tính đúng: cho học sinh dùng số đọc, cuối giờ mới so với giá trị đúng để thấy sai số đến từ đâu (năng lực số 5.1)."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Số liệu mẫu ở 27 °C: tích pV có không đổi?",
    "en": "Sample data at 27 °C: is pV constant?"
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
        "vi": "p đọc được (10⁵ Pa)",
        "en": "p read (10⁵ Pa)"
       },
       {
        "vi": "pV (J)",
        "en": "pV (J)"
       },
       {
        "vi": "Sai số của pV (J)",
        "en": "Uncertainty in pV (J)"
       }
      ],
      "hang": [
       [
        {
         "vi": "15 ± 0,5",
         "en": "15 ± 0.5"
        },
        {
         "vi": "2,0 ± 0,05",
         "en": "2.0 ± 0.05"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "± 0,2",
         "en": "± 0.2"
        }
       ],
       [
        {
         "vi": "20 ± 0,5",
         "en": "20 ± 0.5"
        },
        {
         "vi": "1,5 ± 0,05",
         "en": "1.5 ± 0.05"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "± 0,2",
         "en": "± 0.2"
        }
       ],
       [
        {
         "vi": "30 ± 0,5",
         "en": "30 ± 0.5"
        },
        {
         "vi": "1,0 ± 0,05",
         "en": "1.0 ± 0.05"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "± 0,2",
         "en": "± 0.2"
        }
       ],
       [
        {
         "vi": "40 ± 0,5",
         "en": "40 ± 0.5"
        },
        {
         "vi": "0,8 ± 0,05",
         "en": "0.8 ± 0.05"
        },
        {
         "vi": "3,2",
         "en": "3.2"
        },
        {
         "vi": "± 0,2",
         "en": "± 0.2"
        }
       ],
       [
        {
         "vi": "50 ± 0,5",
         "en": "50 ± 0.5"
        },
        {
         "vi": "0,6 ± 0,05",
         "en": "0.6 ± 0.05"
        },
        {
         "vi": "3,0",
         "en": "3.0"
        },
        {
         "vi": "± 0,3",
         "en": "± 0.3"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Sai số tỉ đối: δ(pV) = Δp/p + ΔV/V. Ví dụ dòng 4: 0,05/0,8 + 0,5/40 = 7,5 %, nên pV = 3,2 ± 0,2 J, vẫn chứa giá trị 3,0 J.",
      "en": "Relative uncertainty: δ(pV) = Δp/p + ΔV/V. Row 4: 0.05/0.8 + 0.5/40 = 7.5 %, so pV = 3.2 ± 0.2 J, which still includes 3.0 J."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Trong phạm vi sai số, pV không đổi: (pV)tb ≈ 3,0 J.",
       "en": "Within the uncertainty, pV is constant: mean pV ≈ 3.0 J."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at row four. Is three point two different from three?",
     "Nhìn dòng bốn. 3,2 có khác 3,0 không?"
    ],
    [
     "Not really. The difference is smaller than the uncertainty.",
     "Không hẳn. Chênh lệch nhỏ hơn sai số."
    ]
   ],
   "hoiGV": [
    [
     "Why is the reading 0.8 and not 0.75?",
     "Vì sao số đọc là 0,8 mà không phải 0,75?",
     "Áp kế chỉ đọc được đến 0,1·10⁵ Pa (độ chia nhỏ nhất), 0,75 làm tròn thành 0,8."
    ]
   ],
   "meo": "Số liệu tính lại từ mô phỏng: nR = 0,01 J/K, T = 300 K nên pV = 3,00 J; p đúng ở V = 40 cm³ là 0,75·10⁵ Pa. Sai số pV: dòng 1: 2,0·15·(0,025 + 0,033) ≈ 0,18; dòng 5: 3,0·(0,083 + 0,010) ≈ 0,28."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Năng lực số",
    "en": "3. Analyse · Digital skills"
   },
   "tieu": {
    "vi": "Vẽ đồ thị bằng bảng tính và khớp hàm",
    "en": "Plot graphs in a spreadsheet and fit a function"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột A: V; cột B: p; cột C: =A2*B2 (pV); cột D: =1/A2.",
       "en": "Column A: V; column B: p; column C: =A2*B2 (pV); column D: =1/A2."
      },
      {
       "vi": "Biểu đồ điểm p theo V → thêm đường xu hướng **luỹ thừa**, hiện phương trình: số mũ gần −1.",
       "en": "Scatter chart of p against V → add a **power** trendline and show the equation: the exponent is close to −1."
      },
      {
       "vi": "Biểu đồ p theo 1/V → đường xu hướng **tuyến tính** đi qua gốc toạ độ.",
       "en": "Scatter chart of p against 1/V → a **linear** trendline through the origin."
      },
      {
       "vi": "So với dự đoán ở slide 6: nhóm em đúng hay sai?",
       "en": "Compare with your prediction on slide 6: was your group right?"
      }
     ],
     "so": true
    },
    {
     "hinh": "../bai/hinh/vl12-b09-dang-nhiet.svg",
     "w": 800,
     "h": 400,
     "alt": "Đường đẳng nhiệt p theo V: các nhánh hypebol, nhiệt độ cao hơn nằm xa gốc toạ độ hơn",
     "chu": {
      "vi": "Đường đẳng nhiệt là một nhánh hypebol.",
      "en": "An isotherm is one branch of a hyperbola."
     }
    }
   ],
   "giang": [
    [
     "Add a power trendline. What is the exponent?",
     "Thêm đường xu hướng luỹ thừa. Số mũ bằng bao nhiêu?"
    ],
    [
     "About minus one. So p is proportional to one over V.",
     "Khoảng âm một. Vậy p tỉ lệ với 1/V."
    ]
   ],
   "hoiGV": [
    [
     "Why do we plot p against 1/V?",
     "Vì sao ta vẽ p theo 1/V?",
     "Đường thẳng qua gốc dễ kiểm tra hơn đường cong: p tỉ lệ thuận với 1/V."
    ]
   ],
   "meo": "Đây là hoạt động năng lực số 1.3.NC1a và AI NLc (khớp hàm). Nếu lớp không có máy, GV làm trên máy chiếu, học sinh đọc kết quả."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật Boyle",
    "en": "Boyle's law"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Khi nhiệt độ của một khối lượng khí xác định được giữ không đổi, áp suất của khí tỉ lệ nghịch với thể tích của nó.**",
      "en": "**For a fixed mass of gas at constant temperature, the pressure is inversely proportional to the volume.**"
     }
    },
    {
     "p": {
      "vi": "p ∼ 1/V  hay  pV = hằng số  →  p₁V₁ = p₂V₂",
      "en": "p ∝ 1/V  or  pV = constant  →  p₁V₁ = p₂V₂"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Đọc công thức: “p one V one equals p two V two”.",
       "en": "Read it aloud: “p one V one equals p two V two”."
      },
      {
       "vi": "Điều kiện: cùng một lượng khí, nhiệt độ không đổi.",
       "en": "Conditions: the same amount of gas, constant temperature."
      }
     ]
    }
   ],
   "giang": [
    [
     "Say it with me: at constant temperature, pressure is inversely proportional to volume.",
     "Nói cùng thầy: ở nhiệt độ không đổi, áp suất tỉ lệ nghịch với thể tích."
    ]
   ],
   "tu": [
    [
     "inversely proportional",
     "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ]
   ],
   "meo": "Cho học sinh tự phát biểu từ kết quả slide 9–10 trước khi chiếu chữ in đậm."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "4. Kiến thức · Particle model",
    "en": "4. Explain · Particle model"
   },
   "tieu": {
    "vi": "Vì sao nén khí thì áp suất tăng?",
    "en": "Why does squeezing a gas raise its pressure?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhiệt độ không đổi → tốc độ trung bình của phân tử không đổi.",
       "en": "Constant temperature → the molecules' mean speed does not change."
      },
      {
       "vi": "Thể tích giảm một nửa → mật độ phân tử tăng gấp đôi.",
       "en": "Halve the volume → twice as many molecules per cm³."
      },
      {
       "vi": "Số va chạm lên mỗi cm² thành bình trong mỗi giây tăng gấp đôi → áp suất tăng gấp đôi.",
       "en": "Twice as many hits on each cm² of wall every second → twice the pressure."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Quan sát lại mô phỏng 3D: đẩy pit-tông, các phân tử va vào thành dày hơn.",
      "en": "Look at the 3D simulation again: push the piston and the molecules hit the walls more often."
     }
    }
   ],
   "giang": [
    [
     "Same speed, less space, more hits. That is why the pressure rises.",
     "Tốc độ như cũ, chỗ ít hơn, va chạm nhiều hơn. Vì thế áp suất tăng."
    ]
   ],
   "hoiGV": [
    [
     "If the volume becomes one third, what happens to the pressure?",
     "Nếu thể tích còn một phần ba thì áp suất thế nào?",
     "Tăng 3 lần."
    ]
   ],
   "meo": "Nối với Bài 8 (mô hình động học phân tử)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "4. Kiến thức · Isotherms",
    "en": "4. Explain · Isotherms"
   },
   "tieu": {
    "vi": "Đường đẳng nhiệt ở hai nhiệt độ",
    "en": "Isotherms at two temperatures"
   },
   "khoi": [
    {
     "hinh": "../bai/hinh/vl12-b09-dang-nhiet.svg",
     "w": 800,
     "h": 400,
     "alt": "Hai đường đẳng nhiệt T1 và T2 trên đồ thị p theo V",
     "chu": {
      "vi": "Cùng thể tích, khí ở nhiệt độ cao hơn có áp suất lớn hơn: đường T₂ > T₁ nằm phía trên.",
      "en": "At the same volume, hotter gas has higher pressure: the T₂ > T₁ curve lies above."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trên mô phỏng, đổi t từ 27 °C lên 80 °C rồi đo lại. Đường đẳng nhiệt mới nằm",
       "en": "On the simulation, change t from 27 °C to 80 °C and measure again. The new isotherm lies"
      },
      "chon": [
       {
        "vi": "phía trên đường cũ.",
        "en": "above the old one."
       },
       {
        "vi": "phía dưới đường cũ.",
        "en": "below the old one."
       },
       {
        "vi": "trùng đường cũ.",
        "en": "on the old one."
       },
       {
        "vi": "cắt đường cũ.",
        "en": "across the old one."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "pV = nRT: T lớn hơn thì pV lớn hơn (ở 80 °C, pV = 0,01 · 353 = 3,53 J).",
       "en": "pV = nRT: larger T gives larger pV (at 80 °C, pV = 0.01 × 353 = 3.53 J)."
      }
     }
    }
   ],
   "giang": [
    [
     "Two isotherms never cross. The hotter one is higher.",
     "Hai đường đẳng nhiệt không bao giờ cắt nhau. Đường nóng hơn nằm cao hơn."
    ]
   ],
   "meo": "Có thể cho nhóm khá đo thêm ở 80 °C để vẽ đường thứ hai."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "4. Kiến thức · Worked example",
    "en": "4. Explain · Worked example"
   },
   "tieu": {
    "vi": "Ví dụ mẫu 3 bước",
    "en": "A three-step worked example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nén đẳng nhiệt 10 lít khí ở 1,0·10⁵ Pa đến áp suất 1,25·10⁵ Pa. Tìm thể tích sau khi nén.",
      "en": "10 litres of gas at 1.0×10⁵ Pa are compressed at constant temperature to 1.25×10⁵ Pa. Find the new volume."
     }
    },
    {
     "ds": [
      {
       "vi": "**Tóm tắt:** V₁ = 10 L; p₁ = 1,0·10⁵ Pa; p₂ = 1,25·10⁵ Pa; T không đổi.",
       "en": "**Given:** V₁ = 10 L; p₁ = 1.0×10⁵ Pa; p₂ = 1.25×10⁵ Pa; constant T."
      },
      {
       "vi": "**Định luật:** p₁V₁ = p₂V₂ → V₂ = p₁V₁/p₂.",
       "en": "**Law:** p₁V₁ = p₂V₂ → V₂ = p₁V₁/p₂."
      },
      {
       "vi": "**Tính:** V₂ = 1,0·10⁵ · 10 / 1,25·10⁵ = 8 L.",
       "en": "**Calculate:** V₂ = 1.0×10⁵ × 10 / 1.25×10⁵ = 8 L."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Step one, write what you know. Step two, choose the law. Step three, calculate.",
     "Bước một, ghi cái đã biết. Bước hai, chọn định luật. Bước ba, tính."
    ]
   ],
   "hoiGV": [
    [
     "Do we need to change litres into cubic metres here?",
     "Ở đây có cần đổi lít ra m³ không?",
     "Không, vì V₁ và V₂ cùng đơn vị."
    ]
   ],
   "meo": "Ví dụ theo SGK tr.39 (đã sửa lỗi in “10 Pa” thành 10⁵ Pa)."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "5. AI và phản biện · Evaluate",
    "en": "5. Evaluate with AI"
   },
   "tieu": {
    "vi": "Lời giải này do AI viết. Đúng hay sai?",
    "en": "An AI wrote this solution. Is it right?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Đề:** Một bọt khí nổi từ đáy giếng sâu 6 m lên mặt nước. Nhiệt độ không đổi. Thể tích bọt khí thay đổi bao nhiêu lần? (p₀ = 1,013·10⁵ Pa; ρ = 1 000 kg/m³; g = 9,8 m/s²)",
      "en": "**Problem:** A bubble rises from the bottom of a 6 m deep well to the surface at constant temperature. By how many times does its volume change? (p₀ = 1.013×10⁵ Pa; ρ = 1000 kg/m³; g = 9.8 m/s²)"
     }
    },
    {
     "p": {
      "vi": "**Lời giải của AI:** “Ở đáy, p₁ = ρgh = 1 000 · 9,8 · 6 = 5,88·10⁴ Pa. Ở mặt nước p₂ = p₀. V₂/V₁ = p₁/p₂ = 0,58: bọt khí co lại.”",
      "en": "**AI's answer:** “At the bottom p₁ = ρgh = 1000 × 9.8 × 6 = 5.88×10⁴ Pa. At the surface p₂ = p₀. V₂/V₁ = p₁/p₂ = 0.58: the bubble shrinks.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chỗ sai của AI là",
       "en": "The AI's mistake is"
      },
      "chon": [
       {
        "vi": "quên cộng áp suất khí quyển vào áp suất ở đáy.",
        "en": "it forgot to add atmospheric pressure at the bottom."
       },
       {
        "vi": "dùng sai định luật Boyle.",
        "en": "it used the wrong law."
       },
       {
        "vi": "đổi sai đơn vị.",
        "en": "it converted units wrongly."
       },
       {
        "vi": "không có chỗ sai.",
        "en": "there is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đúng: p₁ = p₀ + ρgh = 1,013·10⁵ + 5,88·10⁴ ≈ 1,60·10⁵ Pa; V₂/V₁ = p₁/p₀ ≈ 1,58: bọt khí **nở to** khoảng 1,58 lần, đúng với điều em thấy khi bọt khí nổi lên.",
       "en": "Correct: p₁ = p₀ + ρgh = 1.013×10⁵ + 5.88×10⁴ ≈ 1.60×10⁵ Pa; V₂/V₁ = p₁/p₀ ≈ 1.58: the bubble **grows** about 1.58 times, as you see when bubbles rise."
      }
     }
    }
   ],
   "giang": [
    [
     "AI writes fast and sounds sure. But is it right?",
     "AI viết nhanh và nghe rất chắc chắn. Nhưng có đúng không?"
    ],
    [
     "Use physics to check: bubbles get bigger when they rise.",
     "Dùng vật lí để kiểm tra: bọt khí nổi lên thì to ra."
    ]
   ],
   "hoiGV": [
    [
     "How can you check an answer without solving it again?",
     "Làm sao kiểm tra một đáp án mà không cần giải lại?",
     "Đối chiếu với thực tế (bọt khí nổi lên thì to ra), kiểm tra đơn vị, xét trường hợp đặc biệt (h = 0 thì tỉ số phải bằng 1)."
    ]
   ],
   "tu": [
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ]
   ],
   "meo": "Hoạt động AI (NLc, NLd): không cần mạng, lời giải AI in sẵn. Lớp có mạng: cho nhóm tự hỏi một chatbot bài này rồi chấm lời giải theo 3 câu hỏi: đúng định luật? đúng đơn vị? hợp thực tế? Số liệu đã tính lại: 1,013·10⁵ + 1 000·9,8·6 = 1,601·10⁵ Pa; tỉ số 1,58."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Định luật Boyle quanh em",
    "en": "Boyle's law around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Lặn biển:** ở độ sâu 10 m nước biển, áp suất khoảng 2·10⁵ Pa. Người lặn ngoi lên mà nín thở, khí trong phổi nở gần gấp đôi, rất nguy hiểm: phải thở ra khi ngoi lên.",
       "en": "**Scuba diving:** 10 m under the sea the pressure is about 2×10⁵ Pa. A diver who holds their breath while rising has the air in their lungs nearly double in volume, which is dangerous: always breathe out on the way up."
      },
      {
       "vi": "**Bơm xe đạp:** đẩy cán bơm làm thể tích khí trong ống giảm, áp suất tăng đến khi lớn hơn áp suất trong săm thì khí vào săm.",
       "en": "**Bicycle pump:** pushing the handle makes the air volume smaller and the pressure higher, until it beats the tyre pressure and the air flows in."
      },
      {
       "vi": "**Xi lanh tiêm:** kéo pit-tông, thể tích tăng, áp suất trong xi lanh giảm nên thuốc bị đẩy vào.",
       "en": "**Syringe:** pull the plunger, the volume grows, the pressure inside falls, so the liquid is pushed in."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Choose one example and explain it in English to your partner.",
     "Chọn một ví dụ và giải thích bằng tiếng Anh cho bạn bên cạnh."
    ]
   ],
   "meo": "Số liệu lặn: 1,013·10⁵ + 1 025·9,8·10 ≈ 2,02·10⁵ Pa (khoảng 2 lần áp suất khí quyển)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "6. Luyện tập · Practise",
    "en": "6. Practise"
   },
   "tieu": {
    "vi": "Luyện tập nhanh và đề có lời giải trên trang",
    "en": "Quick practice and the online test with solutions"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Khí trong xi lanh có V = 30 cm³, p = 1,0·10⁵ Pa. Nén đẳng nhiệt còn 20 cm³ thì p bằng",
       "en": "A gas has V = 30 cm³ and p = 1.0×10⁵ Pa. It is compressed at constant temperature to 20 cm³. Then p is"
      },
      "chon": [
       {
        "vi": "1,5·10⁵ Pa.",
        "en": "1.5×10⁵ Pa."
       },
       {
        "vi": "0,67·10⁵ Pa.",
        "en": "0.67×10⁵ Pa."
       },
       {
        "vi": "2,0·10⁵ Pa.",
        "en": "2.0×10⁵ Pa."
       },
       {
        "vi": "1,0·10⁵ Pa.",
        "en": "1.0×10⁵ Pa."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "p₂ = p₁V₁/V₂ = 1,0·10⁵ · 30/20 = 1,5·10⁵ Pa. Kiểm tra lại trên mô phỏng: đặt V = 20 cm³.",
       "en": "p₂ = p₁V₁/V₂ = 1.0×10⁵ × 30/20 = 1.5×10⁵ Pa. Check it on the simulation: set V = 20 cm³."
      }
     }
    },
    {
     "p": {
      "vi": "Về nhà: làm **Đề luyện tập Bài 9** trên Góc Lý Tin (mục Vật lí 12). Làm xong, em xem ngay điểm, câu sai và lời giải chi tiết.",
      "en": "Homework: do the **Lesson 9 practice test** on Góc Lý Tin (Physics 12). When you finish you see your score, your mistakes and full solutions."
     }
    }
   ],
   "giang": [
    [
     "Try the question, then check it on the simulation.",
     "Làm câu hỏi rồi kiểm tra lại trên mô phỏng."
    ]
   ],
   "meo": "Đề luyện tập Bài 9 (de/vl12-bai09-dinh-luat-boyle.txt) đã có lời giải từng câu; điểm của học sinh lưu ở mục Kết quả của em."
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
        "Boyle's law",
        "định luật Boyle"
       ],
       [
        "isothermal process",
        "quá trình đẳng nhiệt"
       ],
       [
        "state variable",
        "thông số trạng thái"
       ],
       [
        "fixed mass",
        "khối lượng xác định"
       ],
       [
        "equilibrium state",
        "trạng thái cân bằng"
       ],
       [
        "inversely proportional",
        "tỉ lệ nghịch"
       ],
       [
        "isotherm",
        "đường đẳng nhiệt"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Match each English word with its Vietnamese meaning. Be quick!",
     "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt. Nhanh lên nào!"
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
       "vi": "Viết định luật Boyle bằng tiếng Anh (một câu).",
       "en": "Write Boyle's law in English (one sentence)."
      },
      {
       "vi": "Thể tích khí giảm 4 lần ở nhiệt độ không đổi thì áp suất thế nào?",
       "en": "If the volume falls to a quarter at constant temperature, what happens to the pressure?"
      },
      {
       "vi": "Một điều em học được khi kiểm tra lời giải của AI.",
       "en": "One thing you learned from checking the AI's answer."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 2: áp suất tăng 4 lần.",
      "en": "Answer to question 2: the pressure becomes 4 times larger."
     }
    }
   ],
   "giang": [
    [
     "Answer three questions on your exit ticket.",
     "Trả lời ba câu trên phiếu ra lớp."
    ]
   ],
   "meo": "Thu phiếu, đọc nhanh để biết lớp còn vướng chỗ nào trước Bài 10."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 10. Định luật Charles: lần này ta giữ áp suất và đun nóng khí trên cùng mô phỏng.",
      "en": "See you in Lesson 10. Charles's law: this time we keep the pressure fixed and heat the gas on the same simulation."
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
