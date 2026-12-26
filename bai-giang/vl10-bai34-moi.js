/* Bài giảng song ngữ – Bài 34. Khối lượng riêng. Áp suất chất lỏng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai34.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng p − pₐ = ρgh, g = 9,8: nước h = 5; 10; 15; 20 cm → 490; 980; 1470; 1960 Pa; dầu 10 cm → 784 Pa; nước biển 10 cm → 1009 Pa. Nhôm 100 cm³ chìm hẳn trong nước: P = 2,646 N, lực đẩy 0,98 N, lực kế 1,666 N. AI để h = 10 (cm): 98 000 Pa (đúng 980 Pa). Thợ lặn 10 m nước biển: ρgh ≈ 1,01·10⁵ Pa, p ≈ 2,02·10⁵ Pa. Khối lượng riêng 540 g/200 cm³ = 2,7 g/cm³ = 2700 kg/m³.
   Bài cũ vl10-bai34 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai34-moi",
 "tomTat": "../#/bai/bai-34-khoi-luong-rieng-ap-suat-chat-long",
 "tieuDe": {
  "vi": "Bài 34. Khối lượng riêng. Áp suất chất lỏng (khung Góc Lý Tin)",
  "en": "Lesson 34. Density. Liquid pressure (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 34 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Chai nhựa đục ba lỗ ở ba độ cao, băng dính, chậu hứng nước.",
     "en": "A plastic bottle with three holes at different heights, tape, a tray."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm phần nhóm trình bày bằng tiếng Anh bảng p theo h từ mô phỏng và ý kiến về AI ở đập thuỷ điện (tài liệu không có dự án cuối chương cho chương Biến dạng của vật rắn. Áp suất chất lỏng). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – groups present in English their p–h table from the simulation and their views on AI at a hydroelectric dam (the guide has no end-of-chapter project for this chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 26, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "density (ρ)",
     "am": "/ˈdensəti/",
     "nghia": "khối lượng riêng",
     "cau": "The density of a substance is the mass per unit volume of that substance: ρ = m/V."
    },
    {
     "tu": "pressure (p)",
     "am": "/ˈpreʃə(r)/",
     "nghia": "áp suất",
     "cau": "Pressure is the magnitude of the normal force acting on a unit area of the surface being pressed."
    },
    {
     "tu": "pascal (Pa)",
     "am": "/ˈpæskl/",
     "nghia": "đơn vị của áp suất",
     "cau": "The SI unit of pressure is the pascal (Pa); 1 Pa = 1 N/m²."
    },
    {
     "tu": "normal force (on a surface)",
     "am": "/ˈnɔːml fɔːs/",
     "nghia": "áp lực",
     "cau": "The normal force is the force that acts perpendicular to the surface being pressed."
    },
    {
     "tu": "atmospheric pressure (p_a)",
     "am": "/ˌætməsˈferɪk ˈpreʃə(r)/",
     "nghia": "áp suất khí quyển",
     "cau": "Atmospheric pressure is the pressure exerted by the weight of the air in the atmosphere above a given point."
    },
    {
     "tu": "fluid",
     "am": "/ˈfluːɪd/",
     "nghia": "chất lưu (chất lỏng và chất khí)",
     "cau": "A fluid is a substance, either liquid or gas, that can flow and take the shape of its container."
    },
    {
     "tu": "depth (h)",
     "am": "/depθ/",
     "nghia": "độ sâu / độ cao cột chất lỏng",
     "cau": "The pressure in a fluid increases with the depth h below the free surface."
    },
    {
     "tu": "hydraulic press / hydraulic machine",
     "am": "/haɪˈdrɒlɪk pres/ · /haɪˈdrɒlɪk məˈʃiːn/",
     "nghia": "máy ép thuỷ lực / máy thuỷ lực",
     "cau": "A hydraulic press uses the fact that pressure is transmitted equally throughout a confined fluid to multiply an applied force."
    },
    {
     "tu": "diving suit",
     "am": "/ˈdaɪvɪŋ suːt/",
     "nghia": "bộ đồ lặn / đồ bảo hộ",
     "cau": "A diving suit helps protect a diver from the very high pressure of the water at great depths."
    },
    {
     "tu": "free surface (of a liquid)",
     "am": "/friː ˈsɜːfɪs/",
     "nghia": "mặt thoáng (của chất lỏng)",
     "cau": "The free surface of a liquid is the level from which the depth h is measured when calculating fluid pressure."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, nêu đơn vị",
       "en": "Defining a quantity and giving its unit"
      },
      "mau": [
       "Density is mass per unit volume. Its unit is kilograms per cubic metre.",
       "Pressure is the normal force per unit area. Its unit is the pascal."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả quan hệ giữa các đại lượng",
       "en": "Describing relationships"
      },
      "mau": [
       "The smaller the area, the greater the pressure.",
       "Liquid pressure increases with depth, but it does not depend on the shape of the container."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The pressure is … pascals.",
       "The mass of the sphere is about … kilograms."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng thực tế",
       "en": "Explaining a real-life phenomenon"
      },
      "mau": [
       "A dam is thicker at the bottom because the water pressure is greater at greater depth.",
       "A nail goes into the wall easily because its tip has a very small area, so the pressure is very large."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi báo cáo Phiếu học tập 1–5, đọc công thức ρ = m/V, p = F_N/S, p = p_a + ρgh, trình bày bảng số liệu mô phỏng, ý kiến về AI ở đập thuỷ điện và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report Worksheets 1–5, read the formulas ρ = m/V, p = F_N/S and p = p_a + ρgh aloud, present the simulation data table and their views on AI at a dam, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Khối lượng riêng ρ = m/V (kg/m³; 1 g/cm³ = 1 000 kg/m³); áp lực, áp suất p = F_N/S (Pa = N/m²); áp suất chất lỏng p = p_a + ρgh, Δp = ρgΔh; bình thông nhau; cấu trúc phân tử chất lỏng.",
     "en": "Density ρ = m/V (kg/m³; 1 g/cm³ = 1,000 kg/m³); normal force and pressure p = F_N/S (Pa = N/m²); liquid pressure p = p_a + ρgh, Δp = ρgΔh; communicating vessels; the particle structure of liquids."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nêu đơn vị, mô tả quan hệ (càng… càng…), nêu kết quả có đơn vị và giải thích hiện tượng.",
     "en": "Use the key words and the sentence frames in b) to define, give units, describe relationships (the …-er, the …-er), give results with units and explain phenomena."
    },
    "cognition": {
     "vi": "Đổi đơn vị diện tích, thể tích; chứng minh p = ρgh; đọc đồ thị và bảng p theo h; thiết kế phương án kiểm chứng; đánh giá vai trò của AI và con người.",
     "en": "Convert units of area and volume; derive p = ρgh; read a graph and a table of p against h; design a way to check the formula; evaluate the roles of AI and people."
    },
    "culture": {
     "vi": "Thợ lặn và đồ lặn, đập thuỷ điện, đê kè, máy nén thuỷ lực; an toàn khi làm việc dưới nước sâu; trách nhiệm cảnh báo cộng đồng khi xả lũ.",
     "en": "Divers and diving suits, hydroelectric dams, dykes, hydraulic presses; safety when working in deep water; responsibility for warning communities about flood releases."
    }
   },
   "phieu": {
    "tomTat": [
     "Density: ρ = m/V, where m is the mass (kg) and V is the volume (m³); units are kg/m³ or g/cm³ (1 g/cm³ = 1,000 kg/m³).",
     "Pressure: p = F_N/S, where F_N is the normal force (N) and S is the area being pressed (m²); the unit of pressure is the pascal (1 Pa = 1 N/m²).",
     "Pressure in a liquid: p = p_a + ρgh, where ρ is the density of the liquid, g is the acceleration due to gravity and h is the depth below the free surface. Basic equation of a fluid at rest: Δp = ρgΔh."
    ],
    "viDu": {
     "de": "A hammer strikes the head of a nail with a force of 30 N. The tip of the nail is held perpendicular to a wall, and the area of contact between the tip and the wall is 0.06 mm². Calculate the pressure exerted by the nail on the wall.",
     "buoc": [
      "Step 1 – Identify the known values and convert to SI units: F_N = 30 N; S = 0.06 mm² = 0.06 × 10⁻⁶ m² = 6 × 10⁻⁸ m².",
      "Step 2 – Write the formula: p = F_N/S.",
      "Step 3 – Substitute and conclude: p = 30/(6 × 10⁻⁸) = 5 × 10⁸ Pa. This enormous pressure, due to the extremely small contact area, is why a nail can be driven into a wall."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following is equal to 1 pascal?",
      "chon": [
       "1 N·m",
       "1 N/m²",
       "1 kg/m³",
       "1 N/m"
      ],
      "dung": 1,
      "dap": "B. p = F_N/S, so 1 Pa = 1 N/m²."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "density",
        "khối lượng riêng"
       ],
       [
        "free surface",
        "mặt thoáng"
       ],
       [
        "fluid",
        "chất lưu"
       ],
       [
        "hydraulic press",
        "máy ép thuỷ lực"
       ]
      ],
      "dap": "1 – khối lượng riêng; 2 – mặt thoáng; 3 – chất lưu; 4 – máy ép thuỷ lực."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Pressure is the normal force acting on a unit ______. The smaller the area pressed, the ______ the pressure. In a liquid, the pressure increases with ______.",
      "dap": "area; greater; depth."
     },
     {
      "loai": "dungSai",
      "de": "Water (ρ = 1000 kg/m³) is at rest in an open container. Take g = 10 m/s².",
      "y": [
       {
        "en": "The pressure due to the water increases by 10,000 Pa for every 1 m of depth.",
        "dung": true
       },
       {
        "en": "The pressure at a point depends on the shape of the container.",
        "dung": false
       },
       {
        "en": "All points at the same depth have the same pressure.",
        "dung": true
       },
       {
        "en": "The pressure at the free surface is zero.",
        "dung": false
       }
      ],
      "dap": "a True: Δp = ρgΔh = 1000 × 10 × 1 = 10,000 Pa. b False: p = p_a + ρgh depends only on the depth, not on the shape. c True: same h gives the same p. d False: the pressure at the free surface is the atmospheric pressure p_a (about 1.013 × 10⁵ Pa)."
     },
     {
      "loai": "tinh",
      "de": "A sphere is made of steel of density 7850 kg/m³. Its radius is r = 0.15 m. Given the volume of a sphere V = (4/3)πr³, what is the mass of the sphere?",
      "dap": "V = (4/3)π × 0.15³ ≈ 0.0141 m³; m = ρV = 7850 × 0.0141 ≈ 111 kg."
     },
     {
      "loai": "tinh",
      "de": "A person of mass 54 kg stands on a horizontal floor, balanced on one foot. The area of contact between that foot and the floor is 0.015 m². Take g = 10 m/s². Calculate the pressure exerted by the person on the floor.",
      "dap": "F_N = mg = 54 × 10 = 540 N; p = F_N/S = 540/0.015 = 36,000 Pa = 3.6 × 10⁴ Pa."
     },
     {
      "loai": "tinh",
      "de": "A graph of the extra pressure due to a column of water (ρ = 1000 kg/m³, g = 10 m/s²) against the depth h is a straight line through the origin with these points: h = 0.1 m, p = 1000 Pa; h = 0.2 m, p = 2000 Pa; h = 0.4 m, p = 4000 Pa. (a) Use the graph to find the pressure at a depth of 0.5 m, and check it by calculation. (b) Find the pressure difference between depths of 0.45 m and 0.30 m, and check it using Δp = ρgΔh.",
      "dap": "(a) The line rises by 1000 Pa every 0.1 m, so at 0.5 m p = 5000 Pa; check: ρgh = 1000 × 10 × 0.5 = 5000 Pa. (b) From the graph: 4500 − 3000 = 1500 Pa; check: Δp = 1000 × 10 × (0.45 − 0.30) = 1500 Pa."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the wall of a dam is built much thicker at the bottom than at the top, and why a diver needs a diving suit at great depths.",
      "dap": "The pressure in water is p = p_a + ρgh, so it increases with depth. The bottom of the dam wall is pushed by the largest pressure, so it must be the strongest (thickest). At great depths the water pressure on a diver is very high, so a diving suit is needed to protect the body."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 26, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); số liệu của tài liệu đã kiểm tra lại, đúng (ví dụ mẫu 5 × 10⁸ Pa; quả cầu thép ≈ 111 kg; 36 000 Pa); câu đồ thị (câu 7) mất hình trong tài liệu nên đã thay bằng các điểm của đồ thị viết trong đề; thêm câu trắc nghiệm, nối cột, điền khuyết, đúng/sai và câu giải thích."
   },
   "docCongThuc": [
    [
     "ρ = m/V",
     "rho equals m over V",
     "Density equals mass divided by volume."
    ],
    [
     "p = F_N/S",
     "p equals F N over S",
     "Pressure equals the normal force divided by the area being pressed."
    ],
    [
     "p = p_a + ρgh",
     "p equals p a plus rho g h",
     "The pressure at depth h equals the atmospheric pressure plus the pressure due to the liquid column."
    ],
    [
     "Δp = ρgΔh",
     "delta p equals rho g delta h",
     "The pressure difference between two points equals rho g times their difference in depth."
    ],
    [
     "kg/m³ · Pa = N/m²",
     "kilograms per cubic metre · one pascal equals one newton per square metre",
     "The units of density and pressure."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Vận dụng đúng ρ = m/V, p = F_N/S; đổi đúng đơn vị diện tích (mm², cm² → m²) và thể tích.",
      "en": "Uses ρ = m/V and p = F_N/S correctly and converts units of area (mm², cm² → m²) and volume correctly."
     },
     {
      "vi": "Tính được áp suất chất lỏng theo p = p_a + ρgh, Δp = ρgΔh; hiểu áp suất không phụ thuộc hình dạng bình.",
      "en": "Calculates liquid pressure with p = p_a + ρgh and Δp = ρgΔh, and knows that it does not depend on the shape of the container."
     },
     {
      "vi": "Giải thích được ứng dụng thực tế: đinh, đập thuỷ điện, thợ lặn, máy nén thuỷ lực.",
      "en": "Explains real applications: nails, dams, divers, hydraulic presses."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: density, pressure, pascal, atmospheric pressure, depth, free surface.",
      "en": "Uses the key words correctly: density, pressure, pascal, atmospheric pressure, depth, free surface."
     },
     {
      "vi": "Đọc đúng đơn vị “kilograms per cubic metre”, “pascals” và câu so sánh “the deeper…, the greater…”.",
      "en": "Says “kilograms per cubic metre” and “pascals” correctly and uses “the deeper …, the greater …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức áp suất chất lỏng và đơn vị áp suất, đọc bằng tiếng Anh.",
      "en": "Write the formula for liquid pressure and the unit of pressure, and read them aloud in English."
     },
     {
      "vi": "Tính áp suất do nước gây ra ở độ sâu 2 m (ρ = 1 000 kg/m³, g = 10 m/s²). (Đáp số: 20 000 Pa)",
      "en": "Find the pressure due to water at a depth of 2 m (ρ = 1000 kg/m³, g = 10 m/s²). (Answer: 20,000 Pa)"
     },
     {
      "vi": "Ghép 3 từ khoá với nghĩa: density, free surface, atmospheric pressure; viết một câu tiếng Anh với “pressure”.",
      "en": "Match 3 key words with their meanings: density, free surface, atmospheric pressure; write one English sentence with “pressure”."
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
     "vi": "Gợi tò mò về áp suất theo độ sâu; dự đoán.",
     "en": "Spark curiosity about pressure and depth; predict."
    },
    "noiDung": {
     "vi": "Video chai nước đục lỗ; câu dự đoán.",
     "en": "Bottle-with-holes video; prediction question."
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
     "vi": "Đo áp suất theo độ sâu và theo loại chất lỏng.",
     "en": "Measure pressure against depth and liquid."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-ap-suat-chat-long; bảng số liệu.",
     "en": "Simulation vl10-ap-suat-chat-long; data table."
    },
    "sanPham": {
     "vi": "Bảng số đo.",
     "en": "A table of readings."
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
     "vi": "Vẽ p – h, đọc hệ số góc ρg, suy ra ρ.",
     "en": "Plot p – h, read the gradient ρg and find ρ."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
    },
    "sanPham": {
     "vi": "Đồ thị và ρ.",
     "en": "Graph and ρ."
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
     "vi": "Kiến thức: khối lượng riêng và áp suất chất lỏng",
     "en": "Explain: density and liquid pressure"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu ρ = m/V, p = F/S, p = pₐ + ρgh song ngữ; giải ví dụ.",
     "en": "State ρ = m/V, p = F/S, p = pₐ + ρgh in both languages; solve an example."
    },
    "noiDung": {
     "vi": "Công thức, ví dụ thợ lặn.",
     "en": "Formulas; the diver example."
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
     "vi": "Phản biện lời giải AI không đổi cm sang m.",
     "en": "Question an AI solution that does not change cm to m."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, đáp số 980 Pa.",
     "en": "The mistake named and the right answer 980 Pa."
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
     "vi": "Luyện tập, vận dụng vào đập nước, lặn, lực đẩy Archimedes; củng cố từ vựng.",
     "en": "Practise and apply to dams, diving and upthrust; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, video Archimedes, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, Archimedes video, card game, exit ticket."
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
    "vi": "Chương VII. Biến dạng của vật rắn. Áp suất chất lỏng",
    "en": "Chapter 7. Deformation of solids. Pressure of liquids"
   },
   "tieu": {
    "vi": "Bài 34. Khối lượng riêng. Áp suất chất lỏng",
    "en": "Lesson 34. Density. Liquid pressure"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Chai nước đục lỗ thật → đo áp suất theo độ sâu trong bể 3D → tự rút ra p = pₐ + ρgh → kiểm chứng, phản biện cùng AI",
      "en": "A real bottle with holes → measure pressure against depth in a 3D tank → find p = pₐ + ρgh yourself → check and question it with AI"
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
     "Good morning, class. Why is a dam thicker at the bottom than at the top?",
     "Chào cả lớp. Vì sao đập nước ở chân dày hơn ở đỉnh?"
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
     "density (ρ)",
     "/ˈdensəti/",
     "khối lượng riêng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-ap-suat-chat-long (bể kính 3D, g = 9,8 m/s², pₐ = 1,013·10⁵ Pa; nước 1000, dầu 800, nước biển 1030, thuỷ ngân 13 600 kg/m³; có vật nhúng vào lực kế để đo lực đẩy). Bài cũ (vl10-bai34) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** khối lượng riêng ρ = m/V và áp suất p = F/S.",
       "en": "**Describe** density ρ = m/V and pressure p = F/S."
      },
      {
       "vi": "**Đo áp suất theo độ sâu trong bể 3D**, vẽ đồ thị p – h bằng bảng tính.",
       "en": "**Measure pressure against depth in the 3D tank** and plot p – h in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức p = pₐ + ρgh.",
       "en": "**State p = pₐ + ρgh in Vietnamese and in English**."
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
         "vi": "Xem chai nước đục lỗ; dự đoán",
         "en": "Watch a bottle with holes; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo áp suất theo độ sâu trong bể 3D",
         "en": "Measure pressure against depth in the 3D tank"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị p – h, hệ số góc ρg",
         "en": "Spreadsheet: p – h graph, gradient ρg"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Khối lượng riêng, áp suất chất lỏng song ngữ",
         "en": "Density and liquid pressure in two languages"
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
         "vi": "Đề có lời giải trên trang, lặn biển, đập nước",
         "en": "Practice test with solutions on the site, diving, dams"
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
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Dùng kĩ thuật tìm kiếm để lấy tư liệu hình ảnh, video về ứng dụng áp suất chất lỏng (máy nâng thuỷ lực, tàu ngầm).",
         "en": "Use search skills to find pictures and videos of uses of liquid pressure (hydraulic lifts, submarines)."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng khảo sát áp suất theo độ sâu và khối lượng riêng chất lỏng, kiểm chứng dự đoán lí thuyết.",
         "en": "Use a simulation to study how pressure changes with depth and density, and check your predictions."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Thiết kế sơ đồ số hoặc infographic về cấu trúc phân tử chất lỏng so với chất rắn, chất khí để trình bày trước lớp.",
         "en": "Design a digital diagram or an infographic of particles in liquids, solids and gases to present to the class."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Tìm hiểu cách AI xử lí dữ liệu cảm biến áp suất để điều khiển tàu ngầm hoặc giám sát mực nước đập thuỷ điện.",
         "en": "Learn how AI uses pressure-sensor data to control submarines or watch the water level of dams."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Trình bày quy trình phát triển AI trong khí tượng thuỷ văn: thu thập dữ liệu áp suất/độ sâu → xử lí → dự báo lũ, sự cố tràn đập.",
         "en": "Describe how an AI is built for water and weather work: collect pressure/depth data → process it → forecast floods or dam overflows."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Phân tích tầm quan trọng của an toàn và yếu tố nhân văn khi để AI ra quyết định điều tiết nước phục vụ cộng đồng.",
         "en": "Explain why safety and care for people matter when AI helps decide how to release water for communities."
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
         "vi": "density (ρ)",
         "en": "density (ρ)"
        },
        {
         "vi": "/ˈdensəti/",
         "en": "/ˈdensəti/"
        },
        {
         "vi": "khối lượng riêng",
         "en": "khối lượng riêng"
        }
       ],
       [
        {
         "vi": "pressure (p)",
         "en": "pressure (p)"
        },
        {
         "vi": "/ˈpreʃə(r)/",
         "en": "/ˈpreʃə(r)/"
        },
        {
         "vi": "áp suất",
         "en": "áp suất"
        }
       ],
       [
        {
         "vi": "pascal (Pa)",
         "en": "pascal (Pa)"
        },
        {
         "vi": "/ˈpæskl/",
         "en": "/ˈpæskl/"
        },
        {
         "vi": "đơn vị của áp suất",
         "en": "đơn vị của áp suất"
        }
       ],
       [
        {
         "vi": "normal force (on a surface)",
         "en": "normal force (on a surface)"
        },
        {
         "vi": "/ˈnɔːml fɔːs/",
         "en": "/ˈnɔːml fɔːs/"
        },
        {
         "vi": "áp lực",
         "en": "áp lực"
        }
       ],
       [
        {
         "vi": "atmospheric pressure (p_a)",
         "en": "atmospheric pressure (p_a)"
        },
        {
         "vi": "/ˌætməsˈferɪk ˈpreʃə(r)/",
         "en": "/ˌætməsˈferɪk ˈpreʃə(r)/"
        },
        {
         "vi": "áp suất khí quyển",
         "en": "áp suất khí quyển"
        }
       ],
       [
        {
         "vi": "fluid",
         "en": "fluid"
        },
        {
         "vi": "/ˈfluːɪd/",
         "en": "/ˈfluːɪd/"
        },
        {
         "vi": "chất lưu (chất lỏng và chất khí)",
         "en": "chất lưu (chất lỏng và chất khí)"
        }
       ],
       [
        {
         "vi": "depth (h)",
         "en": "depth (h)"
        },
        {
         "vi": "/depθ/",
         "en": "/depθ/"
        },
        {
         "vi": "độ sâu / độ cao cột chất lỏng",
         "en": "độ sâu / độ cao cột chất lỏng"
        }
       ],
       [
        {
         "vi": "hydraulic press / hydraulic machine",
         "en": "hydraulic press / hydraulic machine"
        },
        {
         "vi": "/haɪˈdrɒlɪk pres/ · /haɪˈdrɒlɪk məˈʃiːn/",
         "en": "/haɪˈdrɒlɪk pres/ · /haɪˈdrɒlɪk məˈʃiːn/"
        },
        {
         "vi": "máy ép thuỷ lực / máy thuỷ lực",
         "en": "máy ép thuỷ lực / máy thuỷ lực"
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
     "density (ρ)",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "pressure (p)",
     "/ˈpreʃə(r)/",
     "áp suất"
    ],
    [
     "pascal (Pa)",
     "/ˈpæskl/",
     "đơn vị của áp suất"
    ],
    [
     "normal force (on a surface)",
     "/ˈnɔːml fɔːs/",
     "áp lực"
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
    "vi": "Thí nghiệm thật: chai nước đục ba lỗ",
    "en": "Real experiment: a bottle with three holes"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Chai nước đục lỗ: áp suất thay đổi theo độ sâu",
       "en": "A bottle with holes: pressure changes with depth"
      },
      "yt": "uXZi5Fw3Ytk",
      "nguon": "YouTube – kênh Physics Rox by Ms Hoo, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Ba lỗ ở ba độ cao khác nhau trên cùng một chai nước.",
        "en": "Three holes at three heights on one bottle of water."
       },
       {
        "vi": "Tia nước ở lỗ nào phun xa nhất?",
        "en": "Which hole's jet goes furthest?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tia nước ở lỗ thấp nhất phun xa nhất vì ở đó",
       "en": "The lowest hole's jet goes furthest because there"
      },
      "chon": [
       {
        "vi": "áp suất nước lớn nhất.",
        "en": "the water pressure is greatest."
       },
       {
        "vi": "nước nặng hơn.",
        "en": "the water is heavier."
       },
       {
        "vi": "lỗ to hơn.",
        "en": "the hole is bigger."
       },
       {
        "vi": "không khí đẩy mạnh hơn.",
        "en": "the air pushes harder."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Càng sâu, cột nước phía trên càng cao nên áp suất càng lớn. Hôm nay ta đo áp suất ấy.",
       "en": "The deeper you go, the taller the water above, so the pressure is greater. Today we measure it."
      }
     }
    }
   ],
   "giang": [
    [
     "Which jet goes furthest?",
     "Tia nào phun xa nhất?"
    ]
   ],
   "meo": "Làm thật: chai nhựa 1,5 L đục 3 lỗ, dán băng dính, đổ đầy nước rồi bóc băng dính."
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
      "vi": "Xuống sâu gấp đôi trong nước thì phần áp suất do nước gây ra",
      "en": "Going twice as deep in water, the pressure due to the water"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. gấp bốn.",
       "en": "B. becomes four times larger."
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
   "meo": "Đáp án A."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo áp suất trong bể 3D",
    "en": "Measure pressure in the 3D tank"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Áp suất chất lỏng và lực đẩy Archimedes (mô phỏng 3D của Góc Lý Tin)",
       "en": "Liquid pressure and upthrust (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl10-ap-suat-chat-long.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; đầu dò cho p = pₐ + ρgh với pₐ = 1,013·10⁵ Pa, g = 9,8 m/s²",
      "ds": [
       {
        "vi": "Chọn Nước. Đặt đầu dò ở h = 5; 10; 15; 20 cm, mỗi lần bấm Ghi áp suất.",
        "en": "Choose water. Put the probe at h = 5, 10, 15, 20 cm; press Record pressure each time."
       },
       {
        "vi": "Giữ h = 10 cm, đổi sang Dầu ăn, Nước biển: ghi áp suất.",
        "en": "Keep h = 10 cm, change to cooking oil and seawater; record the pressure."
       },
       {
        "vi": "Máy yếu: bấm Xem 2D.",
        "en": "Slow device: press 2D view."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Lower the probe and read the pressure.",
     "Hạ đầu dò và đọc áp suất."
    ]
   ],
   "lenh": [
    [
     "Record six readings, please.",
     "Các em ghi sáu số đo."
    ]
   ],
   "meo": "Phần lực đẩy dùng ở bước 6."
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
        "vi": "Chất lỏng",
        "en": "Liquid"
       },
       {
        "vi": "h (cm)",
        "en": "h (cm)"
       },
       {
        "vi": "p − pₐ (Pa)",
        "en": "p − pₐ (Pa)"
       }
      ],
      "hang": [
       [
        {
         "vi": "nước",
         "en": "water"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "490",
         "en": "490"
        }
       ],
       [
        {
         "vi": "nước",
         "en": "water"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "980",
         "en": "980"
        }
       ],
       [
        {
         "vi": "nước",
         "en": "water"
        },
        {
         "vi": "15",
         "en": "15"
        },
        {
         "vi": "1470",
         "en": "1470"
        }
       ],
       [
        {
         "vi": "nước",
         "en": "water"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "1960",
         "en": "1960"
        }
       ],
       [
        {
         "vi": "dầu ăn",
         "en": "cooking oil"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "784",
         "en": "784"
        }
       ],
       [
        {
         "vi": "nước biển",
         "en": "seawater"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "1009",
         "en": "1009"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu. Mô phỏng hiện cả áp suất toàn phần p = pₐ + ρgh; ở đây ghi phần do chất lỏng gây ra.",
      "en": "Sample readings. The simulation shows the total pressure p = pₐ + ρgh; here we record the part due to the liquid."
     }
    }
   ],
   "giang": [
    [
     "Twice as deep, twice the pressure from the water.",
     "Sâu gấp đôi, áp suất do nước gấp đôi."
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
    "vi": "Đồ thị p – h bằng bảng tính",
    "en": "Plot p – h in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập h (đổi ra m) và p − pₐ của nước. Vẽ đồ thị, thêm đường xu hướng qua gốc.",
       "en": "Enter h (in m) and p − pₐ for water. Plot and add a trendline through the origin."
      },
      {
       "vi": "Hệ số góc bằng ρg. Chia cho g = 9,8 để tìm ρ của nước.",
       "en": "The gradient is ρg. Divide by g = 9.8 to find ρ for water."
      },
      {
       "vi": "Từ số đo dầu ăn ở 10 cm, tính ρ của dầu.",
       "en": "From the oil reading at 10 cm, work out ρ for oil."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: hệ số góc 9800 Pa/m → ρ = 1000 kg/m³; dầu: 784/(9,8 · 0,10) = 800 kg/m³.",
      "en": "Sample result: gradient 9800 Pa/m → ρ = 1000 kg/m³; oil: 784/(9.8 × 0.10) = 800 kg/m³."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Áp kế thật có sai số ± 20 Pa. Ở h = 2 cm (ρgh ≈ 196 Pa) sai số tỉ đối khoảng",
       "en": "A real gauge has ± 20 Pa uncertainty. At h = 2 cm (ρgh ≈ 196 Pa) the relative uncertainty is about"
      },
      "chon": [
       {
        "vi": "10 %, nên đo ở độ sâu lớn.",
        "en": "10 %, so measure at larger depths."
       },
       {
        "vi": "1 %.",
        "en": "1 %."
       },
       {
        "vi": "0,01 %.",
        "en": "0.01 %."
       },
       {
        "vi": "50 %.",
        "en": "50 %."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "20/196 ≈ 10 %. Ở 20 cm chỉ còn khoảng 1 %.",
       "en": "20/196 ≈ 10 %. At 20 cm it is only about 1 %."
      }
     }
    }
   ],
   "giang": [
    [
     "The gradient gives rho times g.",
     "Hệ số góc cho ρ nhân g."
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
    "vi": "Khối lượng riêng và áp suất chất lỏng",
    "en": "Density and liquid pressure"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khối lượng riêng ρ = m/V (kg/m³). Áp suất p = F/S (Pa), 1 Pa = 1 N/m².",
       "en": "Density ρ = m/V (kg/m³). Pressure p = F/S (Pa), 1 Pa = 1 N/m²."
      },
      {
       "vi": "Áp suất tại độ sâu h trong chất lỏng đứng yên: p = pₐ + ρgh. Chênh lệch áp suất giữa hai điểm: Δp = ρgΔh.",
       "en": "Pressure at depth h in a still liquid: p = pₐ + ρgh. Difference between two points: Δp = ρgΔh."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Áp suất chất lỏng tác dụng theo mọi hướng, chỉ phụ thuộc độ sâu, không phụ thuộc hình dạng bình.",
       "en": "Liquid pressure acts in all directions and depends only on depth, not on the shape of the container."
      },
      {
       "vi": "Các điểm cùng độ sâu trong cùng chất lỏng có áp suất bằng nhau.",
       "en": "Points at the same depth in the same liquid have the same pressure."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Pressure increases with depth.",
     "Áp suất tăng theo độ sâu."
    ]
   ],
   "lenh": [
    [
     "Say the formula in English with your partner.",
     "Nói công thức bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "depth",
     "/depθ/",
     "độ sâu"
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
      "vi": "Thợ lặn ở độ sâu 10 m dưới mặt biển (ρ = 1030 kg/m³, g = 9,8 m/s², pₐ = 1,01·10⁵ Pa). Tính áp suất tác dụng lên thợ lặn.",
      "en": "A diver is 10 m below the sea surface (ρ = 1030 kg/m³, g = 9.8 m/s², pₐ = 1.01·10⁵ Pa). Find the pressure on the diver."
     }
    },
    {
     "ds": [
      {
       "vi": "ρgh = 1030 · 9,8 · 10 ≈ 1,01·10⁵ Pa.",
       "en": "ρgh = 1030 × 9.8 × 10 ≈ 1.01·10⁵ Pa."
      },
      {
       "vi": "p = pₐ + ρgh ≈ 2,02·10⁵ Pa, khoảng gấp đôi áp suất khí quyển.",
       "en": "p = pₐ + ρgh ≈ 2.02·10⁵ Pa, about twice atmospheric pressure."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Every ten metres of seawater adds about one atmosphere.",
     "Mỗi 10 m nước biển thêm khoảng một atmôtphe."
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
      "vi": "Đề: tính áp suất do nước gây ra ở độ sâu 10 cm. Chatbot: “p = ρgh = 1000 · 9,8 · 10 = 98 000 Pa.”",
      "en": "Problem: find the pressure due to water at a depth of 10 cm. A chatbot: “p = ρgh = 1000 × 9.8 × 10 = 98,000 Pa.”"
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
        "vi": "Không đổi 10 cm sang 0,10 m.",
        "en": "It did not change 10 cm to 0.10 m."
       },
       {
        "vi": "Dùng sai khối lượng riêng.",
        "en": "It used the wrong density."
       },
       {
        "vi": "Quên áp suất khí quyển.",
        "en": "It forgot atmospheric pressure."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ρgh = 1000 · 9,8 · 0,10 = 980 Pa, đúng như đầu dò trên mô phỏng. 98 000 Pa là áp suất ở độ sâu 10 m.",
       "en": "ρgh = 1000 × 9.8 × 0.10 = 980 Pa, exactly what the simulation probe shows. 98,000 Pa is the pressure at 10 m."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the answer against the simulation.",
     "Đối chiếu đáp số với mô phỏng."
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
       "vi": "Một khối kim loại khối lượng 540 g có thể tích 200 cm³. Khối lượng riêng của nó là",
       "en": "A metal block of mass 540 g has a volume of 200 cm³. Its density is"
      },
      "chon": [
       {
        "vi": "2700 kg/m³ (nhôm).",
        "en": "2700 kg/m³ (aluminium)."
       },
       {
        "vi": "0,37 kg/m³.",
        "en": "0.37 kg/m³."
       },
       {
        "vi": "108 kg/m³.",
        "en": "108 kg/m³."
       },
       {
        "vi": "27 kg/m³.",
        "en": "27 kg/m³."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ρ = 540/200 = 2,7 g/cm³ = 2700 kg/m³.",
       "en": "ρ = 540/200 = 2.7 g/cm³ = 2700 kg/m³."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 34 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 34 practice test with solutions on Góc Lý Tin."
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
   "phut": 6,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Đập nước, lặn biển và lực đẩy của chất lỏng",
    "en": "Dams, diving and upthrust"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm đo lực đẩy Archimedes (tiếng Việt)",
       "en": "Measuring upthrust (in Vietnamese)"
      },
      "yt": "8MBV7PUvoUg",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Vật nhúng trong nước làm số chỉ lực kế giảm: chất lỏng đẩy vật lên vì áp suất ở mặt dưới lớn hơn mặt trên.",
        "en": "Dipping the object in water lowers the reading: the liquid pushes up because the pressure underneath is greater than on top."
       },
       {
        "vi": "Thử trên mô phỏng: khối nhôm 100 cm³ chìm hẳn trong nước, lực kế giảm từ 2,65 N còn 1,67 N (lực đẩy 0,98 N).",
        "en": "Try it on the simulation: a 100 cm³ aluminium block fully in water reads 1.67 N instead of 2.65 N (upthrust 0.98 N)."
       }
      ]
     }
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao chân đập thuỷ điện phải dày hơn đỉnh đập?",
      "en": "Discuss: why must a dam be thicker at the bottom than at the top?"
     }
    }
   ],
   "giang": [
    [
     "The deeper water pushes harder on the dam.",
     "Nước càng sâu càng đẩy mạnh lên thân đập."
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
        "density (ρ)",
        "khối lượng riêng"
       ],
       [
        "pressure (p)",
        "áp suất"
       ],
       [
        "pascal (Pa)",
        "đơn vị của áp suất"
       ],
       [
        "normal force (on a surface)",
        "áp lực"
       ],
       [
        "atmospheric pressure (p_a)",
        "áp suất khí quyển"
       ],
       [
        "fluid",
        "chất lưu (chất lỏng và chất khí)"
       ],
       [
        "depth (h)",
        "độ sâu / độ cao cột chất lỏng"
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
       "vi": "Viết công thức áp suất chất lỏng và nói bằng tiếng Anh.",
       "en": "Write the liquid-pressure formula and say it in English."
      },
      {
       "vi": "Áp suất chất lỏng có phụ thuộc hình dạng bình không?",
       "en": "Does liquid pressure depend on the container's shape?"
      },
      {
       "vi": "Tính ρgh của nước ở 50 cm (g = 10).",
       "en": "Find ρgh for water at 50 cm (g = 10)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 1000 · 10 · 0,5 = 5000 Pa.",
      "en": "Answer to question 3: 1000 × 10 × 0.5 = 5000 Pa."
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
      "vi": "Ôn tập cuối năm. Về nhà làm đề tự luyện Bài 34 trên Góc Lý Tin.",
      "en": "Next: end-of-year review. At home, do the Lesson 34 practice test on Góc Lý Tin."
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
