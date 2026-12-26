/* Bài giảng song ngữ – Vật lí 10 – Bài 34. Khối lượng riêng. Áp suất chất lỏng
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "BÀI 34 KHỐI-LƯỢNG-RIÊNG. ÁP-SUẤT-CHẤT-LỎNG.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     đề bài lấy đúng chữ trong PowerPoint (trò chơi Đào vàng, phiếu học tập 1–5, hoạt động trải nghiệm, SBT 34.7, 34.8),
     mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 34;
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1a; mục tiêu tích hợp AI (AI xử lí dữ liệu cảm biến áp suất: tàu ngầm, mực nước đập);
     khung 3439 NLc, NLa.
   - Trang bài học bai/vl10-b34-ap-suat-chat-long.json (tên tiếng Anh của bài, thuật ngữ, bảng khối lượng riêng, ví dụ thợ lặn).
   Hình: dùng lại ../bai/hinh/vl10-b34-ap-suat-do-sau.svg, ../bai/hinh/vl10-b34-binh-thong-nhau.svg;
   hình mới tự vẽ trong thư mục vl10-bai34/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: ρ (khối lượng riêng), F_N (áp lực), p (áp suất), p_a (áp suất khí quyển), h (độ sâu tính từ mặt thoáng).
   Thầy/cô nên kiểm tra lại:
   - Trò chơi “Đào vàng” (ôn Bài 33): PowerPoint không còn đáp án; ở đây chọn câu 1 B, câu 2 A, câu 3 D, câu 4 D
     (câu 2 phương án D trong PowerPoint bị chép nhầm “Định luật bảo toàn động lượng” – đã thay bằng phương án khác).
   - SBT 34.7: PowerPoint ghi áp suất khí quyển “1,1013.10⁵ Pa” – ở đây dùng 1,013·10⁵ Pa (giá trị chuẩn), thầy/cô đối chiếu SBT.
   - Phần “cấu trúc phân tử chất lỏng so với chất rắn, chất khí” và “dự đoán quan hệ nhiệt độ – thể tích – áp suất” là yêu cầu
     trong Phụ lục I nhưng không có trong PowerPoint: soạn ngắn 1 slide (slide 8).
   - Phiếu học tập 2, câu 2a (lực của chân em bé lên sàn): ghi “lực ma sát” theo PowerPoint; chân em bé đồng thời cũng ép lên sàn.
   - Số liệu cảm biến ở hoạt động AI là số liệu minh hoạ.
   Rà soát 13/12/2026: đã tính lại mọi phép tính (ρ nhôm, hợp kim đồng – bạc, áp suất người, thợ lặn, khối lập phương, SBT 34.7,
   34.8, AI 50 m và 97 m, bảng ρgh, hộp quà, kích thuỷ lực) – không có sai số học. Tiếng Anh: “size” → “magnitude” khi nói độ lớn lực
   (5 chỗ); “the first length” → “the original length” (3 chỗ). Hình: binh-thong-nhau.svg (chép từ ../bai/hinh, sửa dòng công thức
   bị chồng chữ, thêm nhãn tiếng Anh); ap-suat-do-sau.svg (chép, thêm nhãn tiếng Anh, độ dài mũi tên áp suất tỉ lệ với độ sâu);
   hình mới may-nen-thuy-luc.svg ở slide 24. Thêm slide 15 (thí nghiệm, them: true): PhET “Under Pressure” (?locale=en) và video
   YouTube uXZi5Fw3Ytk (Physics Rox by Ms Hoo); đánh số lại các tham chiếu slide; thêm khbd (10 hoạt động).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (15'), HĐ2.2. (24'), HĐ2.3. (22'), HĐ3. (12'), HĐ4. (11'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai34",
 "tomTat": "../#/bai/bai-34-khoi-luong-rieng-ap-suat-chat-long",
 "tieuDe": {
  "vi": "Bài 34. Khối lượng riêng. Áp suất chất lỏng",
  "en": "Lesson 34. Density. Liquid pressure"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 34 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bảng phấn; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; board and chalk; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Bình cầu có lỗ nhỏ (hoặc chai nhựa đục 3 lỗ ở 3 độ cao), chậu hứng nước; bộ thí nghiệm kiểm chứng p = ρgh: ống thuỷ tinh, đĩa nhựa, bình chia độ, lực kế, quả nặng, giá treo chỉnh được độ cao.",
     "en": "A round flask with small holes (or a plastic bottle with 3 holes at 3 heights) and a basin; equipment to check p = ρgh: a glass tube, a plastic disc, a measuring cylinder, a force meter, a mass, an adjustable stand."
    },
    {
     "vi": "Phiếu học tập 1–5; bảng hộp quà “Đào vàng” và “Hộp quà bí mật”; thẻ từ vựng Anh – Việt.",
     "en": "Worksheets 1–5; the “Dig for gold” and “Mystery boxes” games; English–Vietnamese word cards."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, SBT, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, workbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 33 (biến dạng, định luật Hooke) và kiến thức KHTN về chất rắn, lỏng, khí; mỗi nhóm một điện thoại hoặc máy tính có Internet để tìm tư liệu, làm infographic.",
     "en": "Review Lesson 33 (deformation, Hooke's law) and lower-secondary science on solids, liquids and gases; one phone or computer with Internet per group to search and make an infographic."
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
     "vi": "Hoạt động 1. Mở đầu: Vì sao tia nước ở lỗ thấp phun xa hơn? (6 phút)",
     "en": "Activity 1. Warm-up: why does water spurt further from a lower hole? (6 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn Bài 33 (định luật Hooke, độ cứng); tạo tình huống “vì sao thợ lặn đau tai khi lặn sâu?”.",
     "en": "Review Lesson 33 (Hooke's law, stiffness); raise the question “why do divers' ears hurt deep under water?”."
    },
    "noiDung": {
     "vi": "Mục tiêu bài; bảng năng lực số và AI; trò chơi “Đào vàng” 4 câu ôn Bài 33.",
     "en": "Lesson objectives; digital skills and AI; the 4-question “Dig for gold” game on Lesson 33."
    },
    "sanPham": {
     "vi": "Kết quả trò chơi (câu 1 B, câu 2 A, câu 3 D, câu 4 D); dự đoán ban đầu của học sinh về tình huống thợ lặn.",
     "en": "Game results (1 B, 2 A, 3 D, 4 D); students' first ideas about the diver question."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, nêu tình huống thợ lặn đau tai (slide 1); giới thiệu mục tiêu, năng lực số và AI (slide 2–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); tổ chức trò chơi “Đào vàng”, mỗi đội 20 giây (slide 5, 3 phút).",
      "en": "T greets the class and presents the situation of a diver with ear pain (slide 1); T introduces the objectives, digital skills and AI (slides 2–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T runs the “Dig for gold” game, 20 seconds per team (slide 5, 3 minutes).",
      "noi": [
       [
        "Good morning, class. Why do divers feel pain in their ears deep under water?",
        "Chào cả lớp. Vì sao thợ lặn bị đau tai khi lặn sâu?"
       ],
       [
        "First, here is the vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's play “Dig for gold”. Choose a square and answer the question.",
        "Bây giờ chơi “Đào vàng”. Chọn một ô và trả lời câu hỏi."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn ô, thảo luận và trả lời câu hỏi ôn Bài 33; khuyến khích trả lời bằng tiếng Anh.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a square, discuss and answer the review questions on Lesson 33; T encourages answers in English.",
      "noi": [
       [
        "Listen and repeat: density, pressure, atmospheric pressure, hydraulic press.",
        "Nghe và nhắc lại: density, pressure, atmospheric pressure, hydraulic press."
       ],
       [
        "You have twenty seconds. Discuss with your team.",
        "Các em có hai mươi giây. Thảo luận với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện đội trả lời; lớp nhận xét, bổ sung.",
      "en": "A team representative answers; the class comments and adds information.",
      "noi": [
       [
        "Do you agree with their answer? Why or why not?",
        "Các em có đồng ý với câu trả lời không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đáp án, cộng điểm; dẫn vào bài: để trả lời tình huống thợ lặn, ta cần hiểu khối lượng riêng và áp suất chất lỏng.",
      "en": "T confirms the answers and gives points; T leads in: to explain the diver's problem, we need to understand density and liquid pressure.",
      "noi": [
       [
        "To answer the diver question, we need density and liquid pressure. Let's find out.",
        "Để trả lời câu hỏi về thợ lặn, ta cần khối lượng riêng và áp suất chất lỏng. Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Khối lượng riêng (15 phút)",
     "en": "Activity 2.1. Density (15 min)"
    },
    "slide": [
     6,
     8
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm khối lượng riêng ρ = m/V, đơn vị kg/m³; đổi g/cm³ ra kg/m³; giải thích vì sao ρ phụ thuộc nhiệt độ. Giải thích được cấu trúc sơ lược của chất lỏng theo thuyết động học phân tử; dùng khoảng cách, tương tác phân tử giải thích hình dạng, thể tích chất lỏng; dự đoán quan hệ nhiệt độ – thể tích và đề xuất cách kiểm chứng.",
     "en": "State the meaning of density ρ = m/V and its unit kg/m³; change g/cm³ into kg/m³; explain why ρ depends on temperature. Explain the simple particle model of liquids; use particle spacing and forces to explain the shape and volume of liquids; predict how volume changes with temperature and suggest a test."
    },
    "noiDung": {
     "vi": "Định nghĩa, công thức, bảng khối lượng riêng; câu hỏi nhanh khối nhôm; Phiếu học tập 1 (câu 1: ρ theo nhiệt độ; câu 2: hợp kim đồng – bạc). Hình mô hình phân tử rắn – lỏng – khí; câu hỏi rót 200 mL nước; dự đoán và phương án đun bình nước có ống nhỏ; giao infographic.",
     "en": "Definition, formula, density table; the aluminium block question; Worksheet 1 (Q1: ρ and temperature; Q2: the copper–silver alloy). The solid–liquid–gas particle diagram; the 200 mL question; a prediction and a test with a heated flask and a thin tube; the infographic task."
    },
    "sanPham": {
     "vi": "ρ nhôm = 2 700 kg/m³; câu trả lời câu 1; lời giải câu 2: m_đồng ≈ 5,76 g, m_bạc ≈ 94,24 g. Mô hình ba trạng thái vẽ trong vở; đáp án “thể tích không đổi”; phương án kiểm chứng; infographic “Rắn – lỏng – khí” của nhóm [3.1.NC1a].",
     "en": "ρ of aluminium = 2 700 kg/m³; the answer to Q1; the solution to Q2: copper ≈ 5.76 g, silver ≈ 94.24 g. Three models drawn in notebooks; the answer “the volume stays the same”; a test plan; each group's “Solid – liquid – gas” infographic [3.1.NC1a]."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV trình bày định nghĩa, công thức, đơn vị và bảng khối lượng riêng, nêu câu hỏi khối nhôm (slide 6, 5 phút); phát Phiếu học tập 1 cho cặp (slide 7, 6 phút). GV chiếu hình mô hình phân tử, nêu câu hỏi nén nước – nén khí và câu hỏi rót nước (slide 8, 4 phút); giao nhóm làm infographic (hoàn thành ở nhà).",
      "en": "T presents the definition, formula and unit of density and the density table, and asks the aluminium block question (slide 6, 5 minutes); T gives Worksheet 1 to pairs (slide 7, 6 minutes). T shows the particle models and asks about compressing water and air and about pouring water (slide 8, 4 minutes); T asks groups to make an infographic (to finish at home).",
      "noi": [
       [
        "Density is mass per unit volume: rho equals m over V.",
        "Khối lượng riêng là khối lượng của một đơn vị thể tích: ρ bằng m chia V."
       ],
       [
        "Work in pairs on Worksheet 1.",
        "Làm việc theo cặp với Phiếu học tập 1."
       ],
       [
        "Can you compress water as easily as air? Why?",
        "Em có nén nước dễ như nén không khí không? Vì sao?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh tính ρ nhôm; theo cặp trả lời câu 1, lập và giải hệ phương trình câu 2 bằng máy tính cầm tay. Học sinh so sánh ba mô hình, vẽ vào vở, trả lời câu hỏi; nhóm thống nhất bố cục infographic.",
      "en": "Ss calculate the density of aluminium; in pairs they answer question 1, then set up and solve the system of equations in question 2 with a calculator. Ss compare the three models, draw them in their notebooks and answer the questions; groups agree on the layout of the infographic.",
      "noi": [
       [
        "Convert cubic centimetres to cubic metres first.",
        "Đổi xăng-ti-mét khối ra mét khối trước."
       ],
       [
        "Compare the three models. How close are the particles?",
        "So sánh ba mô hình. Các phân tử ở gần nhau thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một cặp trình bày lời giải câu 2 trên bảng; lớp kiểm tra bằng cách tính lại tổng thể tích. Học sinh giải thích vì sao chất lỏng có thể tích xác định nhưng không có hình dạng riêng.",
      "en": "One pair presents the solution to question 2 on the board; the class checks it by recalculating the total volume. Ss explain why a liquid has a fixed volume but no fixed shape.",
      "noi": [
       [
        "Let's check: does the total volume match?",
        "Cùng kiểm tra: tổng thể tích có khớp không?"
       ],
       [
        "Why does a liquid take the shape of its container?",
        "Vì sao chất lỏng có hình dạng của bình chứa?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ρ = m/V; 1 g/cm³ = 1 000 kg/m³; khối lượng riêng giảm khi nhiệt độ tăng vì thể tích tăng. GV chốt: phân tử chất lỏng ở gần nhau, lực tương tác khá mạnh nhưng trượt qua nhau được → thể tích xác định, hình dạng theo bình chứa.",
      "en": "T concludes: ρ = m/V; 1 g/cm³ = 1,000 kg/m³; density decreases when the temperature rises because the volume increases. T concludes: liquid particles are close together with fairly strong forces between them, but they can slide past one another → a fixed volume, but the shape of the container.",
      "noi": [
       [
        "Remember: one gram per cubic centimetre equals one thousand kilograms per cubic metre.",
        "Ghi nhớ: 1 gam trên xăng-ti-mét khối bằng 1 000 ki-lô-gam trên mét khối."
       ],
       [
        "Liquid particles are close together, but they can slide past each other.",
        "Phân tử chất lỏng ở gần nhau nhưng trượt qua nhau được."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Áp lực và áp suất (24 phút)",
     "en": "Activity 2.2. Force on a surface and pressure (24 min)"
    },
    "slide": [
     9,
     11
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm áp lực, áp suất p = F_N/S, đơn vị Pa; giải thích các cách tăng, giảm áp suất trong thực tế; tính được áp suất của người lên mặt đất.",
     "en": "State what a pressing force and pressure p = F_N/S are, with the unit Pa; explain how pressure is increased or reduced in real life; find the pressure of a person on the ground."
    },
    "noiDung": {
     "vi": "Phiếu học tập 2 (yếu tố ảnh hưởng tác dụng của áp lực; phân loại lực ở Hình 34.3); Phiếu học tập 3 (xe tăng, hai xẻng, người đứng một chân – hai chân).",
     "en": "Worksheet 2 (what the effect of a pressing force depends on; the forces in Figure 34.3); Worksheet 3 (the tank, the two spades, a person on one or two feet)."
    },
    "sanPham": {
     "vi": "Đáp án Phiếu 2, 3; p ≈ 1,67·10⁴ Pa (hai chân) và ≈ 3,33·10⁴ Pa (một chân).",
     "en": "Answers to Worksheets 2 and 3; p ≈ 1.67 × 10⁴ Pa (two feet) and ≈ 3.33 × 10⁴ Pa (one foot)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cặp làm Phiếu học tập 2 (slide 9, 5 phút); trình bày p = F_N/S và giao Phiếu học tập 3 câu 1, 2 (slide 10, 5 phút); giao câu 3 tính áp suất (slide 11, 5 phút).",
      "en": "T asks pairs to do Worksheet 2 (slide 9, 5 minutes); T presents p = F_N/S and gives Worksheet 3, questions 1 and 2 (slide 10, 5 minutes); T gives question 3 on calculating pressure (slide 11, 5 minutes).",
      "noi": [
       [
        "Pressure equals the normal force divided by the area being pressed.",
        "Áp suất bằng áp lực chia cho diện tích bị ép."
       ],
       [
        "Discuss with your partner, then share with the class.",
        "Thảo luận với bạn rồi chia sẻ với cả lớp."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát hình SGK, thảo luận cặp; ghi tóm tắt và tính áp suất câu 3.",
      "en": "Ss look at the textbook pictures and discuss in pairs; they write a summary and calculate the pressure in question 3.",
      "noi": [
       [
        "Which force acts perpendicular to the surface?",
        "Lực nào vuông góc với mặt bị ép?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trả lời từng câu; một học sinh lên bảng giải câu 3.",
      "en": "Pair representatives answer each question; one student solves question 3 on the board.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết câu trả lời nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: áp suất tỉ lệ với áp lực, tỉ lệ nghịch với diện tích bị ép; 1 Pa = 1 N/m². Kết thúc tiết 1, giao làm xong infographic.",
      "en": "T concludes: pressure is proportional to the normal force and inversely proportional to the area pressed; 1 Pa = 1 N/m². End of period 1; Ss finish the infographic at home.",
      "noi": [
       [
        "The smaller the area, the greater the pressure.",
        "Diện tích bị ép càng nhỏ, áp suất càng lớn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên (22 phút)",
     "en": "Activity 2.3. Liquid pressure. The basic equation of a fluid at rest (22 min)"
    },
    "slide": [
     12,
     18
    ],
    "tiet": 2,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, cooperative group learning. Techniques: group work, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nêu được chất lỏng gây áp suất theo mọi phương; chứng minh được p = ρgh cho cột chất lỏng. Viết và vận dụng được p = p_a + ρgh, Δp = ρgΔh; kiểm chứng sự tăng áp suất theo độ sâu bằng mô phỏng và thí nghiệm. Vận dụng p = ρgh tính áp suất và lực lên mặt dưới vật; đề xuất phương án thí nghiệm kiểm chứng; giải thích bình thông nhau.",
     "en": "State that a liquid exerts pressure in all directions; show that p = ρgh for a column of liquid. Write and use p = p_a + ρgh and Δp = ρgΔh; check that pressure grows with depth with a simulation and an experiment. Use p = ρgh to find the pressure and force on the bottom of an object; suggest experiments to check it; explain communicating vessels."
    },
    "noiDung": {
     "vi": "Thí nghiệm bình cầu có lỗ (Hình 34.7); Phiếu học tập 4 câu 1, 2; câu hỏi nhanh áp suất ở độ sâu 10 m. Phương trình cơ bản; ví dụ thợ lặn ở 20 m; câu hỏi Δp giữa hai điểm; mô phỏng PhET “Under Pressure” và video chai nước đục lỗ. Phiếu học tập 5 câu 1 (khối lập phương), câu 2 (phương án 1: ống thuỷ tinh – đĩa nhựa); hoạt động trải nghiệm (lực kế ở hai độ sâu); bình thông nhau và ứng dụng.",
     "en": "The flask with holes (Figure 34.7); Worksheet 4, Q1 and Q2; the 10 m depth question. The basic equation; the diver at 20 m; the Δp question; the PhET “Under Pressure” simulation and the bottle-with-holes video. Worksheet 5 Q1 (the cube) and Q2 (plan 1: glass tube and disc); the hands-on task (a force meter at two depths); communicating vessels and their uses."
    },
    "sanPham": {
     "vi": "Kết luận về áp suất chất lỏng theo mọi phương; chứng minh p = ρgh trong vở; p = 98 000 Pa ở 10 m. p ≈ 3,03·10⁵ Pa ở 20 m nước biển; Δp = 19 600 Pa; nhận xét: mỗi mét nước áp suất tăng ≈ 9,8 kPa. p = 2 000 Pa, F = 180 N thẳng đứng hướng lên; phương án thí nghiệm của nhóm [đề xuất mô hình minh hoạ áp suất chất lỏng]; giải thích vòi ấm.",
     "en": "The conclusion that liquid pressure acts in all directions; the proof of p = ρgh; p = 98 000 Pa at 10 m. p ≈ 3.03 × 10⁵ Pa at 20 m in sea water; Δp = 19 600 Pa; the finding that each metre of water adds ≈ 9.8 kPa. p = 2 000 Pa, F = 180 N vertically upwards; each group's experiment plan; the explanation of the kettle spout."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm thí nghiệm bình cầu (hoặc chai nhựa đục lỗ), nêu Phiếu học tập 4 câu 1 (slide 12, 4 phút); giao câu 2 chứng minh p = ρgh (slide 13, 5 phút). GV trình bày phương trình, ví dụ thợ lặn, câu hỏi nhanh (slide 14, 5 phút); chiếu mô phỏng và video, yêu cầu học sinh dự đoán trước (slide 15, 5 phút – phần thêm). GV giao câu 1 Phiếu 5 (slide 16, 4 phút); giao nhóm chọn một phương án kiểm chứng, liệt kê dụng cụ (slide 17, 3 phút); trình bày bình thông nhau (slide 18, 2 phút).",
      "en": "T does the experiment with a round flask (or a plastic bottle with holes) and asks Worksheet 4, question 1 (slide 12, 4 minutes); T gives question 2: show that p = ρgh (slide 13, 5 minutes). T presents the equation, the diver example and a quick question (slide 14, 5 minutes); T runs the simulation and the video after Ss make predictions (slide 15, 5 minutes – extra). T gives Worksheet 5, question 1 (slide 16, 4 minutes); groups choose one way to check p = ρgh and list the equipment (slide 17, 3 minutes); T presents communicating vessels (slide 18, 2 minutes).",
      "noi": [
       [
        "Look at the jets of water. What do you notice?",
        "Nhìn các tia nước. Em nhận thấy gì?"
       ],
       [
        "Let's make a prediction: what happens to the pressure if the depth doubles?",
        "Hãy dự đoán: áp suất thay đổi thế nào nếu độ sâu tăng gấp đôi?"
       ],
       [
        "Choose one way to check the formula and list the equipment you need.",
        "Chọn một phương án kiểm chứng công thức và liệt kê dụng cụ cần dùng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát tia nước, so sánh với áp suất vật rắn; theo cặp chứng minh công thức từ V = S·h, m = ρV, P = mg. Học sinh tính ví dụ, trả lời câu hỏi; ghi dự đoán rồi quan sát số chỉ áp kế trong mô phỏng và các tia nước trong video. Cá nhân giải câu 1; nhóm thảo luận phương án, nếu có dụng cụ thì đo nhanh ở hai độ sâu; quan sát hình bình thông nhau.",
      "en": "Ss observe the water jets and compare them with the pressure of a solid; in pairs they derive the formula from V = S·h, m = ρV and P = mg. Ss calculate the example and answer the question; they write down their predictions, then watch the pressure gauge in the simulation and the water jets in the video. Ss solve question 1 individually; groups discuss their plan and, if equipment is available, measure quickly at two depths; they look at the picture of communicating vessels.",
      "noi": [
       [
        "Start with the weight of the water column above the area S.",
        "Bắt đầu từ trọng lượng cột nước phía trên diện tích S."
       ],
       [
        "Read the pressure at one, two and three metres.",
        "Đọc áp suất ở độ sâu một, hai và ba mét."
       ],
       [
        "Measure at two different depths and compare.",
        "Đo ở hai độ sâu khác nhau rồi so sánh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh trình bày chứng minh trên bảng; lớp làm câu hỏi nhanh. Học sinh đọc số liệu mô phỏng ở 1 m, 2 m, 3 m; giải thích vì sao tia ở lỗ sâu mạnh hơn. Học sinh giải câu 1 trên bảng; đại diện nhóm trình bày phương án và giải thích vì sao số chỉ lực kế không đổi.",
      "en": "One student presents the derivation on the board; the class answers the quick question. Ss read the simulation values at 1 m, 2 m and 3 m and explain why the jet from the deeper hole is stronger. A student solves question 1 on the board; group representatives present their plans and explain why the force meter reading stays the same.",
      "noi": [
       [
        "Can you explain each step in your own words?",
        "Em giải thích từng bước bằng lời của mình được không?"
       ],
       [
        "Why is the lowest jet the strongest?",
        "Vì sao tia nước thấp nhất mạnh nhất?"
       ],
       [
        "Why does the reading stay the same?",
        "Vì sao số chỉ không đổi?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chất lỏng gây áp suất theo mọi phương; áp suất do cột chất lỏng gây ra p = ρgh, không phụ thuộc diện tích S. GV chốt: p = p_a + ρgh; các điểm cùng độ sâu có áp suất bằng nhau; trả lời tình huống thợ lặn đau tai. GV chốt: lực do áp suất lên mặt dưới chính là lực đẩy Archimedes; áp suất không phụ thuộc hình dạng bình; mặt thoáng bình thông nhau cùng một mặt phẳng ngang. Nếu thiếu giờ, nhóm làm thí nghiệm ở nhà, báo cáo bằng ảnh.",
      "en": "T concludes: a liquid exerts pressure in all directions; the pressure due to a liquid column is p = ρgh and does not depend on the area S. T concludes: p = p_a + ρgh; points at the same depth have the same pressure; T answers the question about the diver's ear pain. T concludes: the force due to the pressure difference on the bottom face is the Archimedes upthrust; pressure does not depend on the shape of the container; the free surfaces in communicating vessels are at the same horizontal level. If time is short, groups do the experiment at home and report with photos.",
      "noi": [
       [
        "p equals rho g h. The area cancels out.",
        "p bằng ρ g h. Diện tích bị triệt tiêu."
       ],
       [
        "The deeper the diver goes, the greater the pressure on the eardrums.",
        "Thợ lặn càng xuống sâu, áp suất lên màng nhĩ càng lớn."
       ],
       [
        "The free surfaces in communicating vessels are at the same level.",
        "Mặt thoáng trong bình thông nhau ở cùng một độ cao."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (12 phút)",
     "en": "Activity 3. Practice (12 min)"
    },
    "slide": [
     19,
     23
    ],
    "tiet": 2,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tìm kiếm, lọc tư liệu về ứng dụng áp suất [1.1.NC1b]; dùng mô phỏng khảo sát áp suất theo độ sâu và khối lượng riêng [5.2.NC1b]; trình bày quy trình AI dự báo lũ, tràn đập [NLc]; phân tích an toàn và yếu tố nhân văn khi AI điều tiết nước [NLa]. Giải được bài toán thuỷ tĩnh đơn giản; củng cố khối lượng riêng, áp suất, áp suất chất lỏng.",
     "en": "Search and filter resources on uses of pressure [1.1.NC1b]; use a simulation to study pressure against depth and density [5.2.NC1b]; describe how an AI for flood forecasts is built [NLc]; discuss safety and care for people when AI helps release water [NLa]. Solve simple problems on liquids at rest; review density, pressure and liquid pressure."
    },
    "noiDung": {
     "vi": "Từ khoá tìm kiếm, ghi nguồn; bảng p theo h với nước và chất lỏng ρ = 1 400 kg/m³; quy trình thu thập – xử lí – dự báo; ví dụ h = Δp/(ρg) = 50 m; thảo luận tình huống xả lũ, cảm biến báo bất thường. Bài 34.7 (áp suất ở đáy bình, có pít-tông), 34.8 (số chỉ lực kế trong chất lỏng) – phần thêm; trò chơi 8 hộp quà.",
     "en": "Keywords and sources; the table of p against h for water and a liquid with ρ = 1 400 kg/m³; collect – process – forecast; h = Δp/(ρg) = 50 m; the flood-release and faulty-sensor cases. Problem 34.7 (pressure at the bottom, with a piston) and 34.8 (a force meter reading in a liquid) – extra; the 8-box game."
    },
    "sanPham": {
     "vi": "Danh sách tư liệu có ghi nguồn; bảng số liệu mô phỏng so với lí thuyết; sơ đồ ba bước AI của nhóm; ý kiến thảo luận NLa; tàu ngầm ở sâu ≈ 97 m. Đáp số 34.7: 1 960 Pa; 103 260 Pa; 107 180 Pa. 34.8: 105 N. Kết quả trò chơi.",
     "en": "A list of resources with sources; simulation data compared with theory; each group's three-step AI diagram; the NLa discussion; the submarine at ≈ 97 m. Answers: 34.7 – 1 960 Pa, 103 260 Pa, 107 180 Pa; 34.8 – 105 N. Game results."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn kĩ thuật tìm kiếm và giao nhóm mở lại mô phỏng ở slide 15 để ghi bảng p theo h (slide 19, 4 phút); trình bày quy trình AI và nêu tình huống thảo luận (slide 20, 4 phút). Nếu còn giờ, GV giao bài 34.7, 34.8 (slide 21–22, 7 phút – phần thêm, thiếu giờ thì giao về nhà); tổ chức trò chơi “Hộp quà bí mật” (slide 23, 5 phút).",
      "en": "T shows search techniques and asks groups to reopen the simulation on slide 15 to record a table of p against h (slide 19, 4 minutes); T presents the AI process and a situation for discussion (slide 20, 4 minutes). If there is time, T gives exercises 34.7 and 34.8 (slides 21–22, 7 minutes – extra; otherwise homework); T runs the “Mystery boxes” game (slide 23, 5 minutes).",
      "noi": [
       [
        "Search with key words and write down your sources.",
        "Tìm bằng từ khoá và ghi lại nguồn."
       ],
       [
        "Who makes the final decision: the AI or the engineers?",
        "Ai quyết định cuối cùng: AI hay kĩ sư?"
       ],
       [
        "Each team chooses a box. You have twenty seconds.",
        "Mỗi đội chọn một hộp. Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm 2–3 tư liệu, ghi nguồn; đọc số liệu mô phỏng, trừ p_a, so với ρgh; vẽ sơ đồ ba bước, thảo luận tình huống xả lũ. Học sinh đổi đơn vị ra SI, giải bài; các đội chọn hộp, thảo luận 20 giây và trả lời.",
      "en": "Groups find 2–3 sources and note them; they read the simulation values, subtract p_a and compare with ρgh; they draw the three-step diagram and discuss the flood-release situation. Ss convert the units to SI and solve the exercises; the teams choose a box, discuss for 20 seconds and answer.",
      "noi": [
       [
        "Subtract the atmospheric pressure, then compare with rho g h.",
        "Trừ áp suất khí quyển rồi so với ρgh."
       ],
       [
        "Convert square centimetres and litres to SI units first.",
        "Đổi xăng-ti-mét vuông và lít ra đơn vị SI trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày bảng số liệu và ý kiến: ai quyết định cuối cùng, cần cảnh báo người dân thế nào. Học sinh trình bày lời giải; đội trả lời bằng tiếng Anh được 2 điểm, tiếng Việt 1 điểm.",
      "en": "Group representatives present their data table and their views: who makes the final decision and how to warn local people. Ss present their solutions; a team answer in English scores 2 points, in Vietnamese 1 point.",
      "noi": [
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: cảm biến áp suất đo được độ sâu h = Δp/(ρg); AI hỗ trợ dự báo nhưng con người kiểm tra số liệu và quyết định cuối cùng, ưu tiên an toàn cộng đồng. GV chốt đáp án, nhấn mạnh đổi đơn vị (cm², lít) và cách tìm thể tích vật từ lực đẩy Archimedes.",
      "en": "T concludes: a pressure sensor gives the depth h = Δp/(ρg); AI helps with forecasting, but people check the data and make the final decision, putting community safety first. T confirms the answers and stresses unit conversion (cm², litres) and how to find an object's volume from the Archimedes upthrust.",
      "noi": [
       [
        "AI can help, but people must check the data and decide.",
        "AI có thể hỗ trợ, nhưng con người phải kiểm tra số liệu và quyết định."
       ],
       [
        "Always check your units before you substitute.",
        "Luôn kiểm tra đơn vị trước khi thay số."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: lặn sâu và mô hình minh hoạ (11 phút)",
     "en": "Activity 4. Application: deep diving and a model (11 min)"
    },
    "slide": [
     24,
     27
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: STEM teaching (problem solving with the engineering design process). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Liên hệ áp suất chất lỏng với máy nén thuỷ lực, tàu ngầm, an toàn lao động và bảo vệ đê, kè; ghi nhớ thuật ngữ Anh – Việt.",
     "en": "Link liquid pressure to hydraulic presses, submarines, work safety and protecting dykes; remember the English–Vietnamese terms."
    },
    "noiDung": {
     "vi": "Ứng dụng áp suất chất lỏng; câu hỏi kích thuỷ lực; trò chơi ghép thẻ; tóm tắt bài; nhiệm vụ về nhà.",
     "en": "Uses of liquid pressure; the hydraulic jack question; the word-matching game; the summary; homework."
    },
    "sanPham": {
     "vi": "F₂ = 10 000 N; các cặp thẻ ghép đúng; vở ghi tóm tắt; nhiệm vụ về nhà (Em có thể – SGK tr. 135, SBT 34.7, 34.8, infographic).",
     "en": "F₂ = 10 000 N; correctly matched cards; the summary in notebooks; homework (“You can”, textbook p. 135; workbook 34.7, 34.8; the infographic)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV trình bày ứng dụng và hình máy nén thuỷ lực, nêu câu hỏi kích (slide 24, 2 phút); tổ chức ghép thẻ (slide 25, 2 phút; kiểm tra nhanh từ khoá của slide 4); tóm tắt bài, giao nhiệm vụ về nhà (slide 26–27, 2 phút).",
      "en": "T presents the applications and the hydraulic press diagram and asks the car-jack question (slide 24, 2 minutes); T runs the card-matching game (slide 25, 2 minutes; a quick check of the key words from slide 4); T summarises the lesson and gives homework (slides 26–27, 2 minutes).",
      "noi": [
       [
        "How can a small force lift a heavy car with a hydraulic jack?",
        "Làm sao một lực nhỏ nâng được ô tô nặng bằng kích thuỷ lực?"
       ],
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh tính lực nâng; từng đội lên ghép thẻ và đọc to thuật ngữ; ghi nhiệm vụ về nhà.",
      "en": "Ss calculate the lifting force; each team comes up to match the cards and read the terms aloud; Ss write down the homework.",
      "noi": [
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nêu một ứng dụng của áp suất chất lỏng; trả lời câu hỏi “áp suất chất lỏng phụ thuộc vào gì?”.",
      "en": "Ss name one application of liquid pressure and answer the question “What does liquid pressure depend on?”.",
      "noi": [
       [
        "What does liquid pressure depend on?",
        "Áp suất chất lỏng phụ thuộc vào gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt ba ý chính: ρ = m/V; p = F_N/S; p = p_a + ρgh. Nhắc ý thức bảo vệ đê, kè và an toàn khi làm việc dưới nước sâu.",
      "en": "T sums up the three key ideas: ρ = m/V; p = F_N/S; p = p_a + ρgh. T reminds Ss to protect dykes and embankments and to stay safe when working in deep water.",
      "noi": [
       [
        "To sum up: rho equals m over V, p equals F over S, and p equals p a plus rho g h.",
        "Tóm lại: ρ = m/V, p = F/S và p = p_a + ρgh."
       ],
       [
        "For homework, please do the tasks on the slide. See you next time.",
        "Về nhà làm các nhiệm vụ trên slide. Hẹn gặp lại."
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
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 34 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 34 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we study Lesson 34: density and liquid pressure.",
     "Hôm nay chúng ta học Bài 34: Khối lượng riêng và áp suất chất lỏng."
    ],
    [
     "Why do divers feel pain in their ears deep under water? Let's find out.",
     "Vì sao thợ lặn thấy đau tai khi lặn sâu? Cùng tìm hiểu."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 34, please.",
     "Các em mở sách đến Bài 34."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "pressure",
     "/ˈpreʃə(r)/",
     "áp suất"
    ],
    [
     "liquid",
     "/ˈlɪkwɪd/",
     "chất lỏng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 34). Tiết 1: từ vựng (slide 4), khởi động “Đào vàng” (ôn Bài 33), I. Khối lượng riêng (phiếu học tập 1), cấu trúc phân tử chất lỏng (theo phụ lục), II. Áp lực và áp suất (phiếu học tập 2, 3) (slide 1–11). Tiết 2: III. Áp suất chất lỏng (phiếu học tập 4, 5), phương trình cơ bản của chất lưu đứng yên, kiểm chứng p = ρgh, bình thông nhau, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 12–26). Bài SBT 34.7, 34.8 là phần thêm – giao về nhà nếu thiếu giờ. Tiến trình bám theo PowerPoint của thầy."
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
     "p": {
      "vi": "**Kiến thức**",
      "en": "**Knowledge**"
     }
    },
    {
     "ds": [
      {
       "vi": "Nêu được khái niệm khối lượng riêng, áp lực và áp suất chất lỏng.",
       "en": "State what density, pressing force and liquid pressure are."
      },
      {
       "vi": "Giải thích được nội dung cơ bản của thuyết động học phân tử về cấu trúc sơ lược của chất lỏng so với chất rắn và chất khí.",
       "en": "Explain the simple particle model of liquids compared with solids and gases."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: giải bài toán thuỷ tĩnh đơn giản, tính sự thay đổi áp suất theo độ sâu; dùng khoảng cách, tương tác phân tử giải thích hình dạng, thể tích của chất lỏng; đề xuất mô hình minh hoạ áp suất chất lỏng; dự đoán quan hệ nhiệt độ, thể tích, áp suất và đề xuất cách kiểm chứng.",
      "en": "**Skills**: solve simple problems on liquids at rest and on pressure changing with depth; use particle spacing and forces to explain the shape and volume of liquids; suggest models to show liquid pressure; predict links between temperature, volume and pressure and plan how to test them."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: chăm chỉ tìm tài liệu về ứng dụng áp suất; tỉ mỉ, khách quan khi đo và thiết kế thí nghiệm; có ý thức liên hệ áp suất chất lỏng với bảo vệ môi trường sông hồ, an toàn lao động.",
      "en": "**Attitudes**: look for information on uses of pressure; be careful and objective when measuring and designing experiments; link liquid pressure to protecting rivers and lakes and to safety at work."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn three quantities: density, pressure and liquid pressure.",
     "Chúng ta học ba đại lượng: khối lượng riêng, áp suất và áp suất chất lỏng."
    ]
   ],
   "hoiGV": [
    [
     "Which is heavier: one kilogram of iron or one kilogram of cotton?",
     "Cái nào nặng hơn: một ki-lô-gam sắt hay một ki-lô-gam bông?",
     "The same – both are 1 kg; iron is denser (bằng nhau; sắt có khối lượng riêng lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Read the objectives after me.",
     "Đọc mục tiêu theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "particle",
     "/ˈpɑːtɪkl/",
     "hạt, phân tử"
    ],
    [
     "depth",
     "/depθ/",
     "độ sâu"
    ],
    [
     "at rest",
     "/æt rest/",
     "đứng yên"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Chỉ cần đọc lướt; cuối bài quay lại kiểm tra."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Năng lực số và AI · Digital skills and AI",
    "en": "Digital skills and AI"
   },
   "tieu": {
    "vi": "Năng lực số và AI trong bài",
    "en": "Digital skills and AI in this lesson"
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
    }
   ],
   "giang": [
    [
     "In this lesson, we search for videos, use a simulation and look at AI in dams.",
     "Trong bài này, chúng ta tìm kiếm video, dùng mô phỏng và tìm hiểu AI ở các đập nước."
    ],
    [
     "A pressure sensor at the bottom of a dam can tell us how deep the water is.",
     "Cảm biến áp suất ở đáy đập có thể cho biết nước sâu bao nhiêu."
    ]
   ],
   "hoiGV": [
    [
     "Who should make the final decision to open the gates of a dam: AI or people?",
     "Ai nên quyết định cuối cùng việc mở cửa xả đập: AI hay con người?",
     "People, with help from AI – we discuss it in slide 20 (con người, có AI hỗ trợ)."
    ]
   ],
   "tu": [
    [
     "pressure sensor",
     "/ˈpreʃə ˈsensə(r)/",
     "cảm biến áp suất"
    ],
    [
     "submarine",
     "/ˌsʌbməˈriːn/",
     "tàu ngầm"
    ],
    [
     "dam",
     "/dæm/",
     "đập nước"
    ],
    [
     "flood",
     "/flʌd/",
     "lũ lụt"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLa). Các năng lực này được thực hiện ở slide 8 (infographic cấu trúc phân tử), slide 15 (thí nghiệm: mô phỏng PhET, video), slide 19 (tìm kiếm tư liệu, mô phỏng) và slide 20 (AI với cảm biến áp suất ở đập thuỷ điện)."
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
        "density (ρ)",
        "khối lượng riêng",
        "The density of a substance is the mass per unit volume of that substance: ρ = m/V."
       ],
       [
        "pressure (p)",
        "áp suất",
        "Pressure is the magnitude of the normal force acting on a unit area of the surface being pressed."
       ],
       [
        "pascal (Pa)",
        "đơn vị của áp suất",
        "The SI unit of pressure is the pascal (Pa); 1 Pa = 1 N/m²."
       ],
       [
        "normal force (on a surface)",
        "áp lực",
        "The normal force is the force that acts perpendicular to the surface being pressed."
       ],
       [
        "atmospheric pressure (p_a)",
        "áp suất khí quyển",
        "Atmospheric pressure is the pressure exerted by the weight of the air in the atmosphere above a given point."
       ],
       [
        "fluid",
        "chất lưu (chất lỏng và chất khí)",
        "A fluid is a substance, either liquid or gas, that can flow and take the shape of its container."
       ],
       [
        "depth (h)",
        "độ sâu / độ cao cột chất lỏng",
        "The pressure in a fluid increases with the depth h below the free surface."
       ],
       [
        "hydraulic press / hydraulic machine",
        "máy ép thuỷ lực / máy thuỷ lực",
        "A hydraulic press uses the fact that pressure is transmitted equally throughout a confined fluid to multiply an applied force."
       ],
       [
        "diving suit",
        "bộ đồ lặn / đồ bảo hộ",
        "A diving suit helps protect a diver from the very high pressure of the water at great depths."
       ],
       [
        "free surface (of a liquid)",
        "mặt thoáng (của chất lỏng)",
        "The free surface of a liquid is the level from which the depth h is measured when calculating fluid pressure."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Khối lượng riêng của nước là 1 000 ki-lô-gam trên mét khối.”",
       "en": "Useful language: “The density of water is 1,000 kilograms per cubic metre.”"
      },
      {
       "vi": "Mẫu câu: “Áp suất bằng áp lực chia cho diện tích bị ép.”",
       "en": "Useful language: “Pressure equals the normal force divided by the area being pressed.”"
      },
      {
       "vi": "Mẫu câu: “Càng xuống sâu, áp suất chất lỏng càng lớn.”",
       "en": "Useful language: “The deeper you go, the greater the liquid pressure.”"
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
     "Listen and repeat: density, pressure, pascal, atmospheric pressure, hydraulic press.",
     "Nghe và nhắc lại: density, pressure, pascal, atmospheric pressure, hydraulic press."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “áp suất”?",
     "Từ nào có nghĩa là “áp suất”?",
     "Pressure."
    ],
    [
     "Is air a fluid? Why?",
     "Không khí có phải chất lưu không? Vì sao?",
     "Yes – it can flow and take the shape of its container (có – nó chảy được và có hình dạng của bình chứa)."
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
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "atmospheric",
     "/ˌætməsˈferɪk/",
     "(thuộc) khí quyển"
    ],
    [
     "hydraulic",
     "/haɪˈdrɒlɪk/",
     "thuỷ lực"
    ],
    [
     "pascal",
     "/ˈpæskl/",
     "paxcan (đơn vị áp suất)"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (atmospheric, hydraulic, pascal); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 25: density, pressure, atmospheric pressure, depth, free surface). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 26 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất; lưu ý tài liệu gọi áp lực là “normal force (on a surface)”, các slide sau dùng “pressing force” – hai cách gọi cùng nghĩa, GV nói cả hai."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao tia nước ở lỗ thấp phun xa hơn?",
    "en": "Period 1 · Activity 1. Warm-up: why does water spurt further from a lower hole?"
   },
   "tieu": {
    "vi": "Trò chơi: Đào vàng (ôn Bài 33)",
    "en": "Game: Dig for gold (review Lesson 33)"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Khi xét biến dạng đàn hồi kéo của vật rắn, có thể sử dụng trực tiếp",
         "en": "To study the elastic stretching of a solid, we can use directly"
        },
        "chon": [
         "Định luật III Newton / Newton's third law",
         "Định luật Hooke / Hooke's law",
         "Định luật II Newton / Newton's second law",
         "Định luật bảo toàn động lượng / conservation of momentum"
        ],
        "dung": 1,
        "dap": {
         "vi": "Định luật Hooke: F_đh = k·|Δl|.",
         "en": "Hooke's law: F = k·|Δl|."
        }
       },
       {
        "qua": {
         "vi": "Cục vàng 100$! Đội em được +2 điểm mà không cần trả lời.",
         "en": "A 100$ gold nugget! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Định luật Hooke chỉ áp dụng được trong trường hợp nào?",
         "en": "When can we use Hooke's law?"
        },
        "chon": [
         "Trong giới hạn đàn hồi / within the elastic limit",
         "Với vật có khối lượng riêng nhỏ / for objects of low density",
         "Với vật hình trụ tròn / for round cylinders",
         "Với mọi lực / for any force"
        ],
        "dung": 0,
        "dap": {
         "vi": "Chỉ trong giới hạn mà vật rắn còn có tính đàn hồi.",
         "en": "Only within the limit where the solid is still elastic."
        }
       },
       {
        "cau": {
         "vi": "Mức độ biến dạng của thanh rắn (bị kéo hoặc nén) phụ thuộc yếu tố nào?",
         "en": "What does the amount of deformation of a solid bar (stretched or compressed) depend on?"
        },
        "chon": [
         "Độ lớn lực tác dụng / the magnitude of the force",
         "Độ dài ban đầu / the original length",
         "Tiết diện ngang / the cross-section",
         "Độ lớn lực và tiết diện ngang / the force and the cross-section"
        ],
        "dung": 3,
        "dap": {
         "vi": "Lực càng lớn, tiết diện càng nhỏ thì biến dạng càng nhiều.",
         "en": "A bigger force and a smaller cross-section give more deformation."
        }
       },
       {
        "qua": {
         "vi": "Cục vàng 50$! Đội em được +1 điểm.",
         "en": "A 50$ gold nugget! Your team gets one point."
        }
       },
       {
        "cau": {
         "vi": "Độ cứng của vật rắn hình trụ đồng chất phụ thuộc những yếu tố nào?",
         "en": "What does the stiffness of a uniform solid cylinder depend on?"
        },
        "chon": [
         "Chất liệu / the material",
         "Tiết diện / the cross-section",
         "Độ dài ban đầu / the original length",
         "Cả ba yếu tố trên / all three"
        ],
        "dung": 3,
        "dap": {
         "vi": "Độ cứng phụ thuộc chất liệu, tiết diện và độ dài ban đầu.",
         "en": "Stiffness depends on the material, the cross-section and the original length."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's dig for gold! Choose a box. Some boxes have gold in them.",
     "Cùng đào vàng! Chọn một ô. Có ô chứa vàng."
    ],
    [
     "Answer the question about Lesson 33 to win points.",
     "Trả lời câu hỏi về Bài 33 để ghi điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn ô số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "Each team has twenty seconds.",
     "Mỗi đội có 20 giây."
    ],
    [
     "Can you say it in English?",
     "Em nói bằng tiếng Anh được không?"
    ]
   ],
   "tu": [
    [
     "gold",
     "/ɡəʊld/",
     "vàng"
    ],
    [
     "cross-section",
     "/ˈkrɒs sekʃn/",
     "tiết diện ngang"
    ],
    [
     "stiffness",
     "/ˈstɪfnəs/",
     "độ cứng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò chơi “Đào vàng” (4 câu ôn Bài 33, các ô 10$–100$). Đáp án do giáo viên chọn vì PowerPoint không còn đáp án: câu 1 B, câu 2 A, câu 3 D, câu 4 D. Câu 2: phương án D của PowerPoint bị chép nhầm nên thay bằng “Với mọi lực”. Rà soát theo tài liệu tập huấn (13/12/2026): trò chơi giảm 5 → 3 phút (4 câu, mỗi đội 20 giây, không giải thích dài) và slide Năng lực số và AI 2 → 1 phút để dành 4 phút cho slide Từ vựng (slide 4); tiết 1 vẫn 40 phút."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khối lượng riêng",
    "en": "Period 1 · Activity 2.1. Density"
   },
   "tieu": {
    "vi": "Khối lượng riêng",
    "en": "Density"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Khối lượng riêng** của một chất là khối lượng của một đơn vị thể tích chất đó: **ρ = m / V**.",
          "en": "The **density** of a substance is the mass of one unit of volume of it: **ρ = m / V**."
         },
         {
          "vi": "ρ (đọc “rô”): kg/m³; m: khối lượng (kg); V: thể tích (m³). Chú ý: **1 g/cm³ = 1 000 kg/m³**.",
          "en": "ρ (“rho”): kg/m³; m: mass (kg); V: volume (m³). Note: **1 g/cm³ = 1 000 kg/m³**."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Khối nhôm có khối lượng 5,4 kg, thể tích 0,002 m³. Khối lượng riêng của nhôm là",
          "en": "An aluminium block has a mass of 5.4 kg and a volume of 0.002 m³. Its density is"
         },
         "chon": [
          {
           "vi": "2 700 kg/m³",
           "en": "2 700 kg/m³"
          },
          {
           "vi": "10,8 kg/m³",
           "en": "10.8 kg/m³"
          },
          {
           "vi": "270 kg/m³",
           "en": "270 kg/m³"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "ρ = m/V = 5,4 / 0,002 = 2 700 kg/m³.",
          "en": "ρ = m/V = 5.4 ÷ 0.002 = 2 700 kg/m³."
         }
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Chất",
           "en": "Substance"
          },
          {
           "vi": "ρ (kg/m³)",
           "en": "ρ (kg/m³)"
          }
         ],
         "hang": [
          [
           {
            "vi": "Thuỷ ngân",
            "en": "Mercury"
           },
           {
            "vi": "13 600",
            "en": "13 600"
           }
          ],
          [
           {
            "vi": "Sắt",
            "en": "Iron"
           },
           {
            "vi": "7 800",
            "en": "7 800"
           }
          ],
          [
           {
            "vi": "Nhôm",
            "en": "Aluminium"
           },
           {
            "vi": "2 700",
            "en": "2 700"
           }
          ],
          [
           {
            "vi": "Nước biển",
            "en": "Sea water"
           },
           {
            "vi": "≈ 1 030",
            "en": "≈ 1 030"
           }
          ],
          [
           {
            "vi": "Nước",
            "en": "Water"
           },
           {
            "vi": "1 000",
            "en": "1 000"
           }
          ],
          [
           {
            "vi": "Không khí (0 °C, 1 atm)",
            "en": "Air (0 °C, 1 atm)"
           },
           {
            "vi": "≈ 1,29",
            "en": "≈ 1.29"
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
     "Density tells us how much mass is in one cubic metre.",
     "Khối lượng riêng cho biết một mét khối chất có khối lượng bao nhiêu."
    ],
    [
     "Density equals mass divided by volume. The unit is kilograms per cubic metre.",
     "Khối lượng riêng bằng khối lượng chia thể tích. Đơn vị là ki-lô-gam trên mét khối."
    ],
    [
     "Iron has a much bigger density than water.",
     "Sắt có khối lượng riêng lớn hơn nước rất nhiều."
    ]
   ],
   "hoiGV": [
    [
     "What is the mass of one cubic metre of water?",
     "Một mét khối nước có khối lượng bao nhiêu?",
     "1 000 kg = 1 tonne (1 tấn)."
    ],
    [
     "Change 13.6 g/cm³ into kg/m³.",
     "Đổi 13,6 g/cm³ ra kg/m³.",
     "13 600 kg/m³."
    ]
   ],
   "lenh": [
    [
     "Copy the formula and the unit change.",
     "Chép công thức và cách đổi đơn vị."
    ]
   ],
   "tu": [
    [
     "volume",
     "/ˈvɒljuːm/",
     "thể tích"
    ],
    [
     "cubic metre",
     "/ˈkjuːbɪk ˈmiːtə(r)/",
     "mét khối"
    ],
    [
     "mercury",
     "/ˈmɜːkjəri/",
     "thuỷ ngân"
    ],
    [
     "aluminium",
     "/ˌæləˈmɪniəm/",
     "nhôm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy: “I. Khối lượng riêng” (định nghĩa, công thức, đơn vị, chú ý 1 g/cm³ = 1 000 kg/m³). Công thức dựng lại theo SGK. Bảng giá trị theo trang bài học vl10-b34. Câu hỏi nhanh lấy từ Ví dụ 1 trang bài học (5,4 / 0,002 = 2 700 kg/m³)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khối lượng riêng",
    "en": "Period 1 · Activity 2.1. Density"
   },
   "tieu": {
    "vi": "Phiếu học tập 1",
    "en": "Worksheet 1"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Tại sao khối lượng riêng của một chất lại phụ thuộc vào nhiệt độ?",
      "en": "**Question 1.** Why does the density of a substance depend on temperature?"
     }
    },
    {
     "p": {
      "vi": "→ Từ ρ = m/V: với cùng khối lượng, ρ tỉ lệ nghịch với V. Thể tích của vật thay đổi theo nhiệt độ (nở ra khi nóng) nên khối lượng riêng phụ thuộc nhiệt độ.",
      "en": "→ From ρ = m/V: for the same mass, ρ is inversely proportional to V. The volume changes with temperature (it expands when hot), so the density depends on temperature."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Một hợp kim đồng và bạc có khối lượng riêng 10,3 g/cm³. Tính khối lượng bạc và đồng trong 100 g hợp kim. Biết khối lượng riêng của đồng 8,9 g/cm³, của bạc 10,4 g/cm³ (coi thể tích hợp kim bằng tổng thể tích hai kim loại).",
      "en": "**Question 2.** A copper–silver alloy has a density of 10.3 g/cm³. Find the masses of silver and copper in 100 g of the alloy. Copper: 8.9 g/cm³; silver: 10.4 g/cm³ (take the alloy's volume as the sum of the two volumes)."
     }
    },
    {
     "ds": [
      {
       "vi": "Thể tích hợp kim: V = 100 / 10,3 ≈ 9,709 cm³.",
       "en": "Volume of the alloy: V = 100 ÷ 10.3 ≈ 9.709 cm³."
      },
      {
       "vi": "Gọi m₁ (đồng), m₂ (bạc): m₁ + m₂ = 100 (1); m₁/8,9 + m₂/10,4 = 9,709 (2).",
       "en": "Let m₁ be copper and m₂ silver: m₁ + m₂ = 100 (1); m₁/8.9 + m₂/10.4 = 9.709 (2)."
      },
      {
       "vi": "Giải hệ (1), (2): **m₁ ≈ 5,76 g** (đồng), **m₂ ≈ 94,24 g** (bạc).",
       "en": "Solving (1) and (2): **m₁ ≈ 5.76 g** (copper), **m₂ ≈ 94.24 g** (silver)."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "When something gets hot, its volume gets bigger, so its density gets smaller.",
     "Khi vật nóng lên, thể tích tăng nên khối lượng riêng giảm."
    ],
    [
     "For the alloy, we write two equations: one for mass and one for volume.",
     "Với hợp kim, ta viết hai phương trình: một cho khối lượng, một cho thể tích."
    ]
   ],
   "hoiGV": [
    [
     "Check: is the alloy's density between 8.9 and 10.4 g/cm³?",
     "Kiểm tra: khối lượng riêng hợp kim có nằm giữa 8,9 và 10,4 g/cm³ không?",
     "Yes, 10.3 – close to silver, so it is mostly silver (gần bạc nên chủ yếu là bạc)."
    ],
    [
     "Why does hot air rise?",
     "Vì sao không khí nóng bay lên?",
     "Its density is smaller than the cold air around it (khối lượng riêng nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Solve the system of equations with your calculator.",
     "Giải hệ phương trình bằng máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "alloy",
     "/ˈælɔɪ/",
     "hợp kim"
    ],
    [
     "copper",
     "/ˈkɒpə(r)/",
     "đồng"
    ],
    [
     "silver",
     "/ˈsɪlvə(r)/",
     "bạc"
    ],
    [
     "expand",
     "/ɪkˈspænd/",
     "nở ra"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 1 (câu 1 và câu 2; lời giải trong PowerPoint mất các phép tính). Đã giải lại: V = 9,7087 cm³; m₁ = 5,7605 g; m₂ = 94,2395 g; kiểm tra: 5,76/8,9 + 94,24/10,4 = 0,647 + 9,062 = 9,709 cm³ ✔."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khối lượng riêng",
    "en": "Period 1 · Activity 2.1. Density"
   },
   "tieu": {
    "vi": "Vì sao chất lỏng có thể tích xác định nhưng không có hình dạng riêng?",
    "en": "Why does a liquid have a fixed volume but no shape of its own?"
   },
   "khoi": [
    {
     "hinh": "vl10-bai34/cau-truc-phan-tu.svg",
     "w": 800,
     "h": 380,
     "alt": "Mô hình phân tử: chất rắn xếp sát, cố định; chất lỏng gần nhau, trượt qua nhau; chất khí xa nhau, chuyển động tự do",
     "chu": {
      "vi": "Mô hình sơ lược về sự sắp xếp phân tử trong chất rắn, lỏng, khí.",
      "en": "A simple model of how particles are arranged in solids, liquids and gases."
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Chất lỏng: các phân tử ở **gần nhau** (gần như chất rắn), lực tương tác khá mạnh → khó nén, **thể tích xác định**.",
          "en": "Liquids: particles are **close together** (almost like solids) and attract quite strongly → hard to compress, **fixed volume**."
         },
         {
          "vi": "Phân tử dao động quanh vị trí cân bằng **không cố định**, có thể trượt qua nhau → chất lỏng chảy, có **hình dạng của bình chứa**.",
          "en": "Particles vibrate around positions that are **not fixed** and can slide past each other → liquids flow and take **the shape of the container**."
         },
         {
          "vi": "Dự đoán: nhiệt độ tăng → phân tử chuyển động mạnh hơn, xa nhau hơn → thể tích tăng, ρ giảm. Kiểm chứng: đun nóng bình nước có ống nhỏ cắm qua nút, quan sát mực nước dâng.",
          "en": "Prediction: higher temperature → particles move faster and further apart → volume increases, ρ falls. Test: heat a flask of water with a thin tube through the stopper and watch the level rise."
         }
        ]
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Rót 200 mL nước từ cốc tròn sang chai vuông. Điều gì không đổi?",
          "en": "You pour 200 mL of water from a round glass into a square bottle. What stays the same?"
         },
         "chon": [
          {
           "vi": "Thể tích",
           "en": "The volume"
          },
          {
           "vi": "Hình dạng",
           "en": "The shape"
          },
          {
           "vi": "Cả hai đều thay đổi",
           "en": "Both change"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Chất lỏng giữ thể tích nhưng đổi hình dạng theo bình chứa.",
          "en": "A liquid keeps its volume but takes the shape of its container."
         }
        }
       },
       {
        "p": {
         "vi": "Sản phẩm: infographic “Rắn – lỏng – khí” (sơ đồ số) trình bày trước lớp. **[3.1.NC1a]**",
         "en": "Product: a “Solid – liquid – gas” infographic (a digital diagram) to present to the class. **[3.1.NC1a]**"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In a liquid, the particles are close together, but they can slide past each other.",
     "Trong chất lỏng, các phân tử ở gần nhau nhưng có thể trượt qua nhau."
    ],
    [
     "So a liquid has a fixed volume, but it takes the shape of its container.",
     "Vì vậy chất lỏng có thể tích xác định nhưng có hình dạng của bình chứa."
    ]
   ],
   "hoiGV": [
    [
     "Why is it hard to compress water but easy to compress air?",
     "Vì sao khó nén nước nhưng dễ nén không khí?",
     "Water particles are close; air particles are far apart (phân tử nước gần nhau, phân tử khí xa nhau)."
    ]
   ],
   "lenh": [
    [
     "Draw the three models in your notebook.",
     "Vẽ ba mô hình vào vở."
    ]
   ],
   "tu": [
    [
     "compress",
     "/kəmˈpres/",
     "nén"
    ],
    [
     "container",
     "/kənˈteɪnə(r)/",
     "bình chứa"
    ],
    [
     "slide past",
     "/slaɪd pɑːst/",
     "trượt qua"
    ],
    [
     "vibrate",
     "/vaɪˈbreɪt/",
     "dao động"
    ]
   ],
   "meo": "Theo phụ lục: Phụ lục I yêu cầu “giải thích nội dung cơ bản của thuyết động học phân tử về cấu trúc sơ lược của chất lỏng so với chất rắn và chất khí”, “vận dụng khoảng cách và tương tác phân tử để giải thích hình dạng và thể tích của chất lỏng”, “dự đoán mối quan hệ nhiệt độ, thể tích, áp suất… để đề xuất phương án kiểm chứng” – PowerPoint không có phần này nên soạn ngắn 1 slide (ôn kiến thức KHTN). Có thể giao infographic về nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Áp lực và áp suất",
    "en": "Period 1 · Activity 2.2. Force on a surface and pressure"
   },
   "tieu": {
    "vi": "1. Áp lực – Phiếu học tập 2",
    "en": "1. Pressing force – Worksheet 2"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Áp lực** (F_N) là lực ép có phương vuông góc với mặt bị ép.",
       "en": "A **pressing force** (F_N) is a force that pushes at right angles to a surface."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu 1 (Hình 34.2 SGK).** Tác dụng của áp lực phụ thuộc yếu tố nào? → Phụ thuộc **độ lớn áp lực** (vật càng nặng, tác dụng càng mạnh) và **diện tích bị ép** (cùng áp lực, diện tích càng lớn thì tác dụng càng yếu).",
      "en": "**Question 1 (textbook Figure 34.2).** What does the effect of a pressing force depend on? → On **the magnitude of the force** (a heavier object has a stronger effect) and on **the area pressed** (for the same force, a bigger area gives a weaker effect)."
     }
    },
    {
     "p": {
      "vi": "**Câu 2 (Hình 34.3 SGK).** Em bé kéo hộp đồ chơi trên sàn. Lực nào là lực đàn hồi, lực ma sát, áp lực?",
      "en": "**Question 2 (textbook Figure 34.3).** A child pulls a toy box on the floor. Which force is an elastic force, a friction force, a pressing force?"
     }
    },
    {
     "ds": [
      {
       "vi": "a) Lực của chân em bé tác dụng lên sàn nhà → **lực ma sát**.",
       "en": "a) The force of the child's feet on the floor → **friction**."
      },
      {
       "vi": "b) Lực của tay em bé kéo hộp đồ chơi (qua sợi dây) → **lực đàn hồi**.",
       "en": "b) The force of the child's hand pulling the box (through the string) → **elastic force**."
      },
      {
       "vi": "c) Lực của hộp đồ chơi tác dụng lên sàn nhà → **áp lực**.",
       "en": "c) The force of the toy box on the floor → **pressing force**."
      }
     ]
    }
   ],
   "giang": [
    [
     "A pressing force pushes at right angles to a surface.",
     "Áp lực là lực ép vuông góc với mặt bị ép."
    ],
    [
     "The box pushes down on the floor. That is a pressing force.",
     "Hộp đè xuống sàn. Đó là áp lực."
    ]
   ],
   "hoiGV": [
    [
     "Is the weight of a book on a table a pressing force on the table?",
     "Trọng lượng quyển sách có phải áp lực lên bàn không?",
     "The book's force on the table is (lực sách ép lên bàn mới là áp lực; nó bằng trọng lượng khi bàn nằm ngang)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Answer Worksheet 2.",
     "Làm theo cặp. Trả lời phiếu học tập 2."
    ]
   ],
   "tu": [
    [
     "pressing force",
     "/ˈpresɪŋ fɔːs/",
     "áp lực"
    ],
    [
     "surface",
     "/ˈsɜːfɪs/",
     "bề mặt"
    ],
    [
     "area",
     "/ˈeəriə/",
     "diện tích"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy: Phiếu học tập số 2 (câu 1, câu 2) và “II.1. Áp lực” (khái niệm, các yếu tố). PowerPoint viết “độ mạnh của áp lực phụ thuộc vào khối lượng và diện tích bề mặt tiếp xúc”; ở đây diễn đạt chính xác hơn là “tác dụng của áp lực”. Câu 2a ghi theo PowerPoint (lực ma sát); có thể nói thêm chân em bé đồng thời ép lên sàn."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Áp lực và áp suất",
    "en": "Period 1 · Activity 2.2. Force on a surface and pressure"
   },
   "tieu": {
    "vi": "2. Áp suất – Phiếu học tập 3",
    "en": "2. Pressure – Worksheet 3"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Áp suất** đặc trưng cho tác dụng của áp lực: **p = F_N / S**. F_N: áp lực (N); S: diện tích mặt bị ép (m²).",
       "en": "**Pressure** describes the effect of a pressing force: **p = F_N / S**. F_N: pressing force (N); S: area pressed (m²)."
      },
      {
       "vi": "Đơn vị: **paxcan (Pa)**, 1 Pa = 1 N/m². Ngoài ra: 1 atm = 1,013·10⁵ Pa.",
       "en": "Unit: the **pascal (Pa)**, 1 Pa = 1 N/m². Also: 1 atm = 1.013 × 10⁵ Pa."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "**Câu 1.** Vì sao xe tăng nặng hơn ô tô nhiều lần vẫn chạy được trên đất bùn, còn ô tô bị sa lầy? → Bánh xích to rộng, diện tích tiếp xúc lớn hơn nhiều so với bánh ô tô → **áp suất lên mặt đất nhỏ** → xe tăng không lún.",
       "en": "**Question 1.** Why can a tank, many times heavier than a car, drive on mud while the car gets stuck? → Its wide tracks touch a much bigger area than car tyres → **lower pressure on the ground** → the tank does not sink."
      },
      {
       "vi": "**Câu 2.** Xẻng A (lưỡi rộng, bằng) và xẻng B (lưỡi nhọn): xẻng A diện tích tiếp xúc lớn → áp suất nhỏ → dùng để **xúc đất**; xẻng B diện tích nhỏ → áp suất lớn → dùng để **xén (cắt) đất**.",
       "en": "**Question 2.** Spade A (wide, flat) and spade B (pointed): A touches a big area → low pressure → good for **scooping soil**; B touches a small area → high pressure → good for **cutting into soil**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn tăng áp suất (ví dụ mài dao) ta làm thế nào?",
       "en": "How do we increase pressure (for example, when we sharpen a knife)?"
      },
      "chon": [
       {
        "vi": "Giảm diện tích bị ép",
        "en": "Make the area smaller"
       },
       {
        "vi": "Tăng diện tích bị ép",
        "en": "Make the area bigger"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "p = F/S: cùng lực, S nhỏ thì p lớn – lưỡi dao sắc, mũi đinh nhọn.",
       "en": "p = F/S: for the same force, a smaller S gives a bigger p – sharp knives, pointed nails."
      }
     }
    }
   ],
   "giang": [
    [
     "Pressure is force divided by area. The unit is the pascal.",
     "Áp suất bằng lực chia diện tích. Đơn vị là paxcan."
    ],
    [
     "A tank has wide tracks, so its pressure on the mud is small.",
     "Xe tăng có bánh xích rộng nên áp suất lên bùn nhỏ."
    ],
    [
     "A sharp knife has a tiny area, so its pressure is very big.",
     "Dao sắc có diện tích rất nhỏ nên áp suất rất lớn."
    ]
   ],
   "hoiGV": [
    [
     "Why do houses have wide foundations?",
     "Vì sao móng nhà được làm rộng?",
     "To reduce the pressure on the ground (giảm áp suất lên nền đất)."
    ]
   ],
   "lenh": [
    [
     "Give one example of increasing pressure and one of reducing it.",
     "Cho một ví dụ tăng áp suất và một ví dụ giảm áp suất."
    ]
   ],
   "tu": [
    [
     "pascal",
     "/ˈpæskl/",
     "paxcan (Pa)"
    ],
    [
     "tank tracks",
     "/tæŋk træks/",
     "bánh xích xe tăng"
    ],
    [
     "spade",
     "/speɪd/",
     "cái xẻng"
    ],
    [
     "foundation",
     "/faʊnˈdeɪʃn/",
     "móng nhà"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: “II.2. Áp suất” (p = F_N/S, đơn vị Pa) và Phiếu học tập số 3, câu 1 (xe tăng – Hình 34.5), câu 2 (hai xẻng – Hình 34.6, đáp án: A xúc đất, B xén đất). Hình SGK không có trên trang; thầy/cô cho học sinh mở SGK."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Áp lực và áp suất",
    "en": "Period 1 · Activity 2.2. Force on a surface and pressure"
   },
   "tieu": {
    "vi": "Phiếu học tập 3, câu 3: Áp suất của người lên mặt đất",
    "en": "Worksheet 3, Question 3: The pressure of a person on the ground"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một người nặng 50 kg đứng trên mặt đất nằm ngang. Diện tích tiếp xúc của mỗi bàn chân với đất là 0,015 m². Tính áp suất người đó tác dụng lên mặt đất khi: a) đứng cả hai chân; b) đứng một chân (g = 10 m/s²).",
      "en": "A 50 kg person stands on flat ground. Each foot touches 0.015 m² of ground. Find the pressure on the ground when the person stands a) on both feet; b) on one foot (g = 10 m/s²)."
     }
    },
    {
     "ds": [
      {
       "vi": "Đứng trên mặt ngang: áp lực bằng trọng lực: F_N = P = m·g = 50 · 10 = 500 N.",
       "en": "On flat ground, the pressing force equals the weight: F_N = P = m·g = 50 × 10 = 500 N."
      },
      {
       "vi": "a) Hai chân: S = 2 · 0,015 = 0,03 m² → p = 500 / 0,03 ≈ **16 667 Pa ≈ 1,67·10⁴ Pa**.",
       "en": "a) Both feet: S = 2 × 0.015 = 0.03 m² → p = 500 ÷ 0.03 ≈ **16 667 Pa ≈ 1.67 × 10⁴ Pa**."
      },
      {
       "vi": "b) Một chân: S = 0,015 m² → p = 500 / 0,015 ≈ **33 333 Pa ≈ 3,33·10⁴ Pa** (gấp đôi).",
       "en": "b) One foot: S = 0.015 m² → p = 500 ÷ 0.015 ≈ **33 333 Pa ≈ 3.33 × 10⁴ Pa** (twice as much)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đi qua lớp băng mỏng trên hồ, cách nào an toàn hơn?",
       "en": "To cross thin ice on a lake, which is safer?"
      },
      "chon": [
       {
        "vi": "Nằm bò ra để tăng diện tích tiếp xúc",
        "en": "Lie down and crawl to spread your weight"
       },
       {
        "vi": "Nhảy lò cò một chân",
        "en": "Hop on one foot"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cùng áp lực, diện tích lớn hơn → áp suất nhỏ hơn → băng ít bị vỡ.",
       "en": "Same force, bigger area → smaller pressure → the ice is less likely to break."
      }
     }
    }
   ],
   "giang": [
    [
     "When you stand on one foot, the area is half, so the pressure is twice as big.",
     "Khi đứng một chân, diện tích giảm một nửa nên áp suất gấp đôi."
    ],
    [
     "Pressure is in pascals. Change the area to square metres first.",
     "Áp suất tính bằng paxcan. Đổi diện tích ra mét vuông trước."
    ]
   ],
   "hoiGV": [
    [
     "Why do snowshoes or wide boots help people walk on soft ground?",
     "Vì sao giày đi tuyết, ủng đế rộng giúp đi trên đất mềm?",
     "Bigger area → smaller pressure (diện tích lớn, áp suất nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Write the given data and the question first.",
     "Ghi tóm tắt (cho biết, hỏi) trước."
    ]
   ],
   "tu": [
    [
     "square metre",
     "/skweə ˈmiːtə(r)/",
     "mét vuông"
    ],
    [
     "sink",
     "/sɪŋk/",
     "lún, chìm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 3 câu 3 (có bảng “Cho biết – Hỏi”; F_N = 500 N). Đã tính lại: 500/0,03 = 16 666,7 Pa; 500/0,015 = 33 333,3 Pa. Hết tiết 1 ở slide này."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "1. Sự tồn tại của áp suất chất lỏng – Phiếu học tập 4",
    "en": "1. Liquids exert pressure – Worksheet 4"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 1.** Dựa vào thí nghiệm bình cầu có các lỗ nhỏ ở thành bình (Hình 34.7 SGK), nói về sự tồn tại và đặc điểm của áp suất chất lỏng so với áp suất của vật rắn.",
         "en": "**Question 1.** Use the experiment with a round flask with small holes (textbook Figure 34.7) to talk about liquid pressure and how it differs from the pressure of a solid."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Chất lỏng gây áp suất **theo mọi phương** lên đáy bình, thành bình và các vật ở trong lòng nó.",
          "en": "A liquid exerts pressure **in all directions** on the bottom and walls of its container and on objects in it."
         },
         {
          "vi": "Khác vật rắn: vật rắn chỉ gây áp suất theo phương của áp lực (do trọng lượng); áp suất chất lỏng do cả trọng lượng và chuyển động của các phân tử chất lỏng.",
          "en": "Unlike a solid: a solid presses only along its force (because of its weight); liquid pressure comes from both the weight and the motion of the liquid's particles."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai34/binh-cau-lo.svg",
        "w": 560,
        "h": 440,
        "alt": "Bình cầu chứa nước có nhiều lỗ nhỏ; ấn pít-tông, nước phun ra theo mọi hướng",
        "chu": {
         "vi": "Ấn pít-tông: nước phun ra từ mọi lỗ, theo mọi hướng.",
         "en": "Push the piston: water squirts out of every hole, in every direction."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the flask. Water comes out of all the holes, up, down and sideways.",
     "Nhìn bình cầu. Nước phun ra từ mọi lỗ, lên, xuống và sang ngang."
    ],
    [
     "So a liquid pushes in all directions.",
     "Vậy chất lỏng ép theo mọi hướng."
    ],
    [
     "A solid block only pushes down on the table.",
     "Một khối rắn chỉ ép xuống mặt bàn."
    ]
   ],
   "hoiGV": [
    [
     "Why does a water bottle with a hole near the bottom squirt water sideways?",
     "Vì sao chai nước thủng lỗ gần đáy lại phun nước sang ngang?",
     "Liquid pressure acts on the walls too (áp suất chất lỏng tác dụng cả lên thành bình)."
    ]
   ],
   "lenh": [
    [
     "Make three holes in a plastic bottle at home and try it.",
     "Về nhà đục ba lỗ trên chai nhựa và thử."
    ]
   ],
   "tu": [
    [
     "flask",
     "/flɑːsk/",
     "bình cầu"
    ],
    [
     "squirt",
     "/skwɜːt/",
     "phun ra"
    ],
    [
     "in all directions",
     "/ɪn ɔːl dəˈrekʃnz/",
     "theo mọi hướng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ. — Theo PowerPoint của thầy: Phiếu học tập số 4 câu 1 và “III.1. Sự tồn tại của áp suất chất lỏng”. Hình bình cầu vẽ lại (sơ đồ). Có thể làm nhanh bằng chai nhựa đục lỗ (nhắc giữ vệ sinh lớp)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "2. Công thức tính áp suất chất lỏng",
    "en": "2. The formula for liquid pressure"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**PHT 4, câu 2.** Khối chất lỏng đứng yên, khối lượng riêng ρ, hình trụ diện tích đáy S, chiều cao h. Chứng minh áp suất lên đáy bình là p = ρ·g·h.",
         "en": "**Worksheet 4, Question 2.** A column of liquid at rest has density ρ, base area S and height h. Show that the pressure on the bottom is p = ρ·g·h."
        }
       },
       {
        "ds": [
         {
          "vi": "Thể tích: V = S·h → khối lượng m = ρ·V = ρ·S·h.",
          "en": "Volume: V = S·h → mass m = ρ·V = ρ·S·h."
         },
         {
          "vi": "Trọng lượng (bằng áp lực lên đáy): P = m·g = ρ·S·h·g.",
          "en": "Weight (the pressing force on the bottom): P = m·g = ρ·S·h·g."
         },
         {
          "vi": "Áp suất: p = P / S = **ρ·g·h**.",
          "en": "Pressure: p = P / S = **ρ·g·h**."
         }
        ],
        "so": true
       },
       {
        "p": {
         "vi": "ρ: khối lượng riêng chất lỏng (kg/m³); g: gia tốc trọng trường (m/s²); h: độ sâu tính từ mặt thoáng (m); p: Pa.",
         "en": "ρ: density of the liquid (kg/m³); g: acceleration due to gravity (m/s²); h: depth below the free surface (m); p: Pa."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Áp suất do nước gây ra ở độ sâu 10 m là (ρ = 1 000 kg/m³, g = 9,8 m/s²)",
          "en": "The pressure caused by water at a depth of 10 m is (ρ = 1 000 kg/m³, g = 9.8 m/s²)"
         },
         "chon": [
          {
           "vi": "98 000 Pa",
           "en": "98 000 Pa"
          },
          {
           "vi": "9 800 Pa",
           "en": "9 800 Pa"
          },
          {
           "vi": "980 Pa",
           "en": "980 Pa"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "p = ρgh = 1 000 · 9,8 · 10 = 98 000 Pa (gần bằng 1 atm).",
          "en": "p = ρgh = 1 000 × 9.8 × 10 = 98 000 Pa (close to 1 atm)."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai34/cot-chat-long.svg",
        "w": 560,
        "h": 440,
        "alt": "Cột chất lỏng hình trụ diện tích đáy S, chiều cao h trong bình; trọng lượng P đè lên đáy S",
        "chu": {
         "vi": "Trọng lượng cột chất lỏng đè lên diện tích S.",
         "en": "The weight of the liquid column presses on the area S."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Imagine a column of liquid. Its weight presses on the bottom.",
     "Hãy tưởng tượng một cột chất lỏng. Trọng lượng của nó đè lên đáy."
    ],
    [
     "Divide the weight by the area. The area cancels out. We get p equals rho g h.",
     "Chia trọng lượng cho diện tích. Diện tích triệt tiêu. Ta được p bằng rô g h."
    ],
    [
     "Liquid pressure depends only on the density and the depth.",
     "Áp suất chất lỏng chỉ phụ thuộc khối lượng riêng và độ sâu."
    ]
   ],
   "hoiGV": [
    [
     "Does the pressure depend on the area S?",
     "Áp suất có phụ thuộc diện tích S không?",
     "No – S cancels out (không, S bị triệt tiêu)."
    ]
   ],
   "lenh": [
    [
     "Do the proof in your notebook, step by step.",
     "Chứng minh từng bước vào vở."
    ]
   ],
   "tu": [
    [
     "free surface",
     "/friː ˈsɜːfɪs/",
     "mặt thoáng"
    ],
    [
     "column",
     "/ˈkɒləm/",
     "cột"
    ],
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập số 4 câu 2 (chứng minh p = ρgh, giải thích các đại lượng) và “III.2. Công thức tính áp suất của chất lỏng”. Công thức dựng lại theo SGK."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "3. Phương trình cơ bản của chất lưu đứng yên",
    "en": "3. The basic equation for a fluid at rest"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Áp suất tại độ sâu h: **p = p_a + ρ·g·h** (p_a: áp suất khí quyển trên mặt thoáng).",
          "en": "Pressure at depth h: **p = p_a + ρ·g·h** (p_a: atmospheric pressure on the free surface)."
         },
         {
          "vi": "Hai điểm chênh lệch độ sâu Δh: **Δp = ρ·g·Δh**. Các điểm cùng độ sâu có áp suất bằng nhau.",
          "en": "Two points with a depth difference Δh: **Δp = ρ·g·Δh**. Points at the same depth have the same pressure."
         }
        ]
       },
       {
        "p": {
         "vi": "**Ví dụ:** thợ lặn ở độ sâu 20 m dưới nước biển (ρ = 1 030 kg/m³, p_a = 1,013·10⁵ Pa, g = 9,8 m/s²): p = 1,013·10⁵ + 1 030 · 9,8 · 20 = 101 300 + 201 880 = **303 180 Pa ≈ 3,03·10⁵ Pa** (khoảng 3 atm).",
         "en": "**Example:** a diver 20 m under the sea (ρ = 1 030 kg/m³, p_a = 1.013 × 10⁵ Pa, g = 9.8 m/s²): p = 1.013 × 10⁵ + 1 030 × 9.8 × 20 = 101 300 + 201 880 = **303 180 Pa ≈ 3.03 × 10⁵ Pa** (about 3 atm)."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Điểm B sâu hơn điểm A 2 m trong nước (ρ = 1 000 kg/m³, g = 9,8 m/s²). Áp suất tại B lớn hơn tại A",
          "en": "Point B is 2 m deeper than point A in water (ρ = 1 000 kg/m³, g = 9.8 m/s²). The pressure at B is bigger than at A by"
         },
         "chon": [
          {
           "vi": "19 600 Pa",
           "en": "19 600 Pa"
          },
          {
           "vi": "2 000 Pa",
           "en": "2 000 Pa"
          },
          {
           "vi": "1,013·10⁵ Pa",
           "en": "1.013 × 10⁵ Pa"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Δp = ρgΔh = 1 000 · 9,8 · 2 = 19 600 Pa.",
          "en": "Δp = ρgΔh = 1 000 × 9.8 × 2 = 19 600 Pa."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai34/ap-suat-do-sau.svg",
        "w": 560,
        "h": 430,
        "alt": "Bình nước: mặt thoáng chịu áp suất khí quyển pa; điểm A ở độ sâu h có p = pa + rho g h; mũi tên áp suất lên thành bình dài dần theo độ sâu",
        "chu": {
         "vi": "Càng xuống sâu, áp suất chất lỏng càng lớn.",
         "en": "The deeper you go, the bigger the liquid pressure."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The air also presses on the surface of the water. We add the atmospheric pressure.",
     "Không khí cũng ép lên mặt nước. Ta cộng thêm áp suất khí quyển."
    ],
    [
     "Every ten metres of water adds about one atmosphere.",
     "Cứ mỗi mười mét nước, áp suất tăng thêm khoảng một atmôtphe."
    ]
   ],
   "hoiGV": [
    [
     "Why do divers come up slowly?",
     "Vì sao thợ lặn phải nổi lên từ từ?",
     "The pressure changes a lot; the body needs time to adjust (áp suất thay đổi lớn, cơ thể cần thời gian thích nghi)."
    ]
   ],
   "lenh": [
    [
     "Say the equation aloud: p equals p a plus rho g h.",
     "Đọc to: p bằng p a cộng rô g h."
    ]
   ],
   "tu": [
    [
     "atmospheric pressure",
     "/ˌætməsˈferɪk ˈpreʃə(r)/",
     "áp suất khí quyển"
    ],
    [
     "fluid",
     "/ˈfluːɪd/",
     "chất lưu"
    ],
    [
     "diver",
     "/ˈdaɪvə(r)/",
     "thợ lặn"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: “III.2” (p_a là áp suất khí quyển) và “III.3. Phương trình cơ bản của chất lưu đứng yên” (công thức mất khi đọc, dựng lại theo SGK). Ví dụ thợ lặn theo trang bài học vl10-b34, đã tính lại: 1030·9,8·20 = 201 880 Pa; tổng 303 180 Pa."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "Áp suất tăng theo độ sâu: mô phỏng PhET và video thí nghiệm thật",
    "en": "Pressure grows with depth: a PhET simulation and a real experiment video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Áp suất chất lỏng và lực đẩy Archimedes (mô phỏng 3D của Góc Lý Tin)",
          "en": "Liquid pressure and upthrust (Góc Lý Tin 3D simulation)"
         },
         "url": "../mo-phong/vl10-ap-suat-chat-long.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chai nước đục lỗ: áp suất thay đổi theo độ sâu (Physics Rox by Ms Hoo)",
          "en": "A water bottle with holes: how water pressure changes with depth (Physics Rox by Ms Hoo)"
         },
         "yt": "uXZi5Fw3Ytk",
         "nguon": "YouTube – kênh Physics Rox by Ms Hoo, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “How water pressure changes with depth ~ Water bottle demonstration [PHYSICS ROX ~ MS HOO SHOWS]”, tác giả Physics Rox by Ms Hoo",
         "ds": [
          {
           "vi": "Dự đoán trước: tia nước ở lỗ nào phun mạnh nhất? Vì sao?",
           "en": "Predict first: which hole gives the strongest jet? Why?"
          },
          {
           "vi": "Quan sát các tia nước ở những lỗ có độ sâu khác nhau: lỗ càng sâu dưới mặt nước, tia càng mạnh → áp suất càng lớn.",
           "en": "Watch the jets from holes at different depths: the deeper the hole below the water surface, the stronger the jet → the bigger the pressure."
          },
          {
           "vi": "Khi mực nước hạ xuống, h giảm nên các tia yếu dần – đúng với p = p_a + ρgh (so với slide 14).",
           "en": "As the water level falls, h gets smaller and the jets get weaker – just as p = p_a + ρgh says (compare with slide 14)."
          }
         ],
         "ghi": {
          "vi": "Video bằng tiếng Anh. Tầm xa của tia còn phụ thuộc độ cao của lỗ so với mặt bàn, nên so sánh độ mạnh của tia ngay tại lỗ. Có thể làm lại bằng chai nhựa đục lỗ (slide 12).",
          "en": "The video is in English. How far a jet lands also depends on how high the hole is above the table, so compare how strong each jet is at the hole. You can repeat it with a plastic bottle (slide 12)."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Chai nước đục lỗ: áp suất thay đổi theo độ sâu (Physics Rox by Ms Hoo)",
          "en": "Góc Lý Tin Real experiments: A water bottle with holes: how water pressure changes with depth (Physics Rox by Ms Hoo)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/uXZi5Fw3Ytk",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video uXZi5Fw3Ytk có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm đo lực đẩy Archimedes (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Measuring the buoyant force (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/8MBV7PUvoUg",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video 8MBV7PUvoUg có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "Let's see how pressure changes with depth, first in a simulation, then in a real experiment.",
     "Hãy xem áp suất thay đổi theo độ sâu thế nào, trước tiên bằng mô phỏng, sau đó bằng thí nghiệm thật."
    ],
    [
     "Every metre down, the pressure in water goes up by about nine point eight kilopascals.",
     "Mỗi mét xuống sâu, áp suất trong nước tăng khoảng 9,8 kilôpaxcan."
    ],
    [
     "In the video, the jet from the deepest hole is the strongest.",
     "Trong video, tia nước ở lỗ sâu nhất phun mạnh nhất."
    ]
   ],
   "hoiGV": [
    [
     "In the simulation, the atmosphere is off. What is the pressure at 2 m in water?",
     "Trong mô phỏng, tắt khí quyển. Áp suất ở độ sâu 2 m trong nước bằng bao nhiêu?",
     "ρgh = 1 000 × 9.8 × 2 = 19 600 Pa ≈ 19.6 kPa (19,6 kPa)."
    ],
    [
     "Why do the jets get weaker as the bottle empties?",
     "Vì sao các tia nước yếu dần khi chai cạn bớt?",
     "The depth of each hole below the surface gets smaller, so the pressure falls (độ sâu giảm nên áp suất giảm)."
    ]
   ],
   "lenh": [
    [
     "Write your prediction before you press play.",
     "Ghi dự đoán trước khi bấm xem video."
    ]
   ],
   "tu": [
    [
     "jet",
     "/dʒet/",
     "tia (nước)"
    ],
    [
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
    ],
    [
     "kilopascal",
     "/ˈkɪləʊpæskl/",
     "kilôpaxcan (kPa)"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026): minh hoạ p = p_a + ρgh của slide 14 và chuẩn bị hoạt động năng lực số 5.2.NC1b ở slide 19 (học sinh mở lại mô phỏng để ghi bảng p theo h). Mô phỏng: PhET “Under Pressure” (bản HTML5, ?locale=en). Video: kênh YouTube Physics Rox by Ms Hoo (đã kiểm tra tiêu đề bằng oEmbed). Không có mạng: làm trực tiếp bằng chai nhựa đục 3 lỗ ở 3 độ cao (slide 12). Đã tính: 9 800 Pa/m; 1 000·9,8·2 = 19 600 Pa. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "Phiếu học tập 5, câu 1: Khối lập phương chìm trong nước",
    "en": "Worksheet 5, Question 1: A cube partly under water"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khối lập phương cạnh 0,30 m chìm 2/3 trong nước (ρ = 1 000 kg/m³, g = 10 m/s²). Tính áp suất của nước lên mặt dưới khối lập phương; xác định phương, chiều, độ lớn của lực do áp suất này gây ra.",
      "en": "A cube with sides of 0.30 m floats with 2/3 of it under water (ρ = 1 000 kg/m³, g = 10 m/s²). Find the water pressure on its bottom face, and the direction and magnitude of the force from this pressure."
     }
    },
    {
     "ds": [
      {
       "vi": "Độ sâu mặt dưới: h = 2/3 · 0,30 = 0,20 m.",
       "en": "Depth of the bottom face: h = 2/3 × 0.30 = 0.20 m."
      },
      {
       "vi": "Áp suất do nước gây ra: p = ρ·g·h = 1 000 · 10 · 0,2 = **2 000 Pa**.",
       "en": "Pressure caused by the water: p = ρ·g·h = 1 000 × 10 × 0.2 = **2 000 Pa**."
      },
      {
       "vi": "Lực: phương **thẳng đứng**, chiều **từ dưới lên**, độ lớn F = p·S = 2 000 · 0,3 · 0,3 = **180 N** – chính là lực đẩy Archimedes: F_A = ρ·g·V = 1 000 · 10 · (0,3 · 0,3 · 0,2) = 180 N.",
       "en": "Force: **vertical**, **upwards**, magnitude F = p·S = 2 000 × 0.3 × 0.3 = **180 N** – this is the buoyant force: F_A = ρ·g·V = 1 000 × 10 × (0.3 × 0.3 × 0.2) = 180 N."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nếu khối lập phương chìm sâu hơn (3/4 cạnh) thì áp suất lên mặt dưới",
       "en": "If the cube sinks deeper (3/4 of its side), the pressure on its bottom face"
      },
      "chon": [
       {
        "vi": "tăng",
        "en": "increases"
       },
       {
        "vi": "giảm",
        "en": "decreases"
       },
       {
        "vi": "không đổi",
        "en": "stays the same"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "h lớn hơn → p = ρgh lớn hơn (h = 0,225 m → p = 2 250 Pa).",
       "en": "Bigger h → bigger p = ρgh (h = 0.225 m → p = 2 250 Pa)."
      }
     }
    }
   ],
   "giang": [
    [
     "Two thirds of the cube is under water, so the bottom is twenty centimetres deep.",
     "Hai phần ba khối chìm trong nước nên mặt dưới ở sâu 20 cm."
    ],
    [
     "The water pushes the bottom face up. This force is the buoyant force.",
     "Nước đẩy mặt dưới lên. Lực này là lực đẩy Archimedes."
    ]
   ],
   "hoiGV": [
    [
     "Why does the water push up on the bottom face?",
     "Vì sao nước đẩy mặt dưới lên trên?",
     "Liquid pressure acts in all directions, so also upwards (áp suất chất lỏng tác dụng theo mọi hướng)."
    ]
   ],
   "lenh": [
    [
     "Write the given data first.",
     "Ghi tóm tắt đề trước."
    ]
   ],
   "tu": [
    [
     "cube",
     "/kjuːb/",
     "khối lập phương"
    ],
    [
     "buoyant force",
     "/ˈbɔɪənt fɔːs/",
     "lực đẩy Archimedes"
    ],
    [
     "upwards",
     "/ˈʌpwədz/",
     "hướng lên"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 5 câu 1 (lời giải PowerPoint: 2 000 Pa; lực đẩy Archimedes 180 N, thẳng đứng, từ dưới lên; PowerPoint dùng g = 10 m/s²). Đã tính lại; câu hỏi nhanh: 1 000·10·0,225 = 2 250 Pa."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "Phiếu học tập 5, câu 2 và Hoạt động trải nghiệm: Kiểm chứng p = ρgh",
    "en": "Worksheet 5, Question 2 and a hands-on task: Check p = ρgh"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Phương án 1 (Hình 34.9 SGK):** ống thuỷ tinh (biết bán kính), sợi dây, đĩa nhựa tròn, bình chia độ.",
         "en": "**Plan 1 (textbook Figure 34.9):** a glass tube (known radius), a string, a round plastic disc, a measuring cylinder."
        }
       },
       {
        "ds": [
         {
          "vi": "Đổ chất lỏng vào bình chia độ, ghi thể tích V₁.",
          "en": "Pour liquid into the measuring cylinder; record V₁."
         },
         {
          "vi": "Thả hệ ống + đĩa vào bình, ghi V₂ → thể tích chiếm chỗ V = V₂ − V₁.",
          "en": "Put the tube and disc into the cylinder; record V₂ → displaced volume V = V₂ − V₁."
         },
         {
          "vi": "Đo chiều cao h của phần ống chìm trong nước.",
          "en": "Measure the depth h of the part of the tube under water."
         },
         {
          "vi": "Tính lực đẩy F_A = ρ·g·V, rồi áp suất dưới đĩa p = F_A / S.",
          "en": "Find the buoyant force F_A = ρ·g·V, then the pressure under the disc p = F_A / S."
         },
         {
          "vi": "So sánh với p = ρ·g·h → hai kết quả trùng nhau (trong sai số).",
          "en": "Compare with p = ρ·g·h → the two results agree (within errors)."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "p": {
         "vi": "**Phương án 2 (Hoạt động trải nghiệm):** giá treo chỉnh được độ cao, lực kế, quả nặng, bình chia độ.",
         "en": "**Plan 2 (hands-on task):** a stand with adjustable height, a force meter, a mass, a measuring cylinder."
        }
       },
       {
        "ds": [
         {
          "vi": "Treo quả nặng vào lực kế, nhúng chìm hoàn toàn ở độ sâu h; ghi số chỉ lực kế và h.",
          "en": "Hang the mass on the force meter and put it fully under water at depth h; record the reading and h."
         },
         {
          "vi": "Nâng giá treo lên (quả nặng vẫn chìm hoàn toàn), đọc lại số chỉ ở độ sâu h′.",
          "en": "Raise the stand (the mass is still fully under water) and read the meter at depth h′."
         },
         {
          "vi": "Dùng phương trình cơ bản của chất lưu đứng yên để giải thích kết quả.",
          "en": "Use the basic equation for a fluid at rest to explain the result."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Scientists always test a formula with an experiment.",
     "Nhà khoa học luôn kiểm chứng công thức bằng thí nghiệm."
    ],
    [
     "In plan two, the reading does not change when the mass is fully under water at a different depth.",
     "Ở phương án 2, số chỉ lực kế không đổi khi quả nặng chìm hoàn toàn ở độ sâu khác."
    ]
   ],
   "hoiGV": [
    [
     "In plan 2, why does the reading stay the same at different depths?",
     "Ở phương án 2, vì sao số chỉ lực kế không đổi ở các độ sâu khác nhau?",
     "The pressure difference between the top and bottom of the mass is ρgΔh, with the same Δh (chênh lệch áp suất trên – dưới không đổi)."
    ]
   ],
   "lenh": [
    [
     "In groups, choose one plan and list the equipment.",
     "Theo nhóm, chọn một phương án và liệt kê dụng cụ."
    ]
   ],
   "tu": [
    [
     "measuring cylinder",
     "/ˈmeʒərɪŋ ˈsɪlɪndə(r)/",
     "bình chia độ"
    ],
    [
     "displaced volume",
     "/dɪsˈpleɪst ˈvɒljuːm/",
     "thể tích bị chiếm chỗ"
    ],
    [
     "stand",
     "/stænd/",
     "giá đỡ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập số 5 câu 2 (các bước kiểm chứng bằng ống thuỷ tinh và đĩa nhựa) và “Hoạt động trải nghiệm” (lực kế, quả nặng, giá treo – đo ở hai độ sâu). Đáp ứng yêu cầu Phụ lục I “đề xuất thiết kế mô hình minh hoạ áp suất chất lỏng”. Nếu thiếu giờ: chỉ thảo luận phương án, giao nhóm làm và báo cáo bằng ảnh ở nhà."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Áp suất chất lỏng. Phương trình cơ bản của chất lưu đứng yên",
    "en": "Period 2 · Activity 2.3. Liquid pressure. The basic equation of a fluid at rest"
   },
   "tieu": {
    "vi": "Áp suất không phụ thuộc hình dạng bình – Bình thông nhau",
    "en": "Pressure does not depend on the shape of the container – Communicating vessels"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Theo p = p_a + ρgh, áp suất chỉ phụ thuộc ρ và độ sâu h, **không phụ thuộc hình dạng bình**.",
          "en": "From p = p_a + ρgh, the pressure depends only on ρ and the depth h, **not on the shape of the container**."
         },
         {
          "vi": "**Bình thông nhau** chứa cùng một chất lỏng đứng yên: mặt thoáng ở các nhánh nằm trên **cùng một mặt phẳng ngang**.",
          "en": "In **communicating vessels** with one liquid at rest, the free surfaces in all branches are at **the same horizontal level**."
         },
         {
          "vi": "Ứng dụng: vòi ấm và thân ấm, ống thuỷ của thợ xây, tháp nước.",
          "en": "Uses: a kettle and its spout, a builder's water level tube, water towers."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai34/binh-thong-nhau.svg",
        "w": 520,
        "h": 420,
        "alt": "Bình thông nhau ba nhánh khác hình dạng; mặt thoáng cùng độ cao; ba điểm A, B, C cùng độ sâu có áp suất bằng nhau",
        "chu": {
         "vi": "p_A = p_B = p_C: cùng độ sâu thì cùng áp suất.",
         "en": "p_A = p_B = p_C: same depth, same pressure."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In communicating vessels, the water level is the same in every branch.",
     "Trong bình thông nhau, mực nước ở mọi nhánh bằng nhau."
    ],
    [
     "The shape of the branch does not matter.",
     "Hình dạng của nhánh không quan trọng."
    ]
   ],
   "hoiGV": [
    [
     "Why is the spout of a kettle as high as the top of the kettle?",
     "Vì sao vòi ấm phải cao bằng miệng ấm?",
     "If it were lower, water would spill out of the spout (mực nước trong vòi bằng trong ấm)."
    ]
   ],
   "lenh": [
    [
     "Look at points A, B and C. Compare their pressures.",
     "Nhìn ba điểm A, B, C. So sánh áp suất."
    ]
   ],
   "tu": [
    [
     "communicating vessels",
     "/kəˈmjuːnɪkeɪtɪŋ ˈveslz/",
     "bình thông nhau"
    ],
    [
     "spout",
     "/spaʊt/",
     "vòi (ấm)"
    ],
    [
     "level",
     "/ˈlevl/",
     "mực, độ cao"
    ]
   ],
   "meo": "Theo SGK và trang bài học vl10-b34 (mục “Áp suất chất lỏng không phụ thuộc hình dạng bình”, bình thông nhau). PowerPoint không có slide riêng; trình bày nhanh 2 phút."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Tìm tư liệu và khảo sát áp suất bằng mô phỏng",
    "en": "Activity: Search for resources and explore pressure with a simulation"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Tìm tư liệu về máy nâng thuỷ lực, tàu ngầm: dùng từ khoá cụ thể (“hydraulic lift how it works”, “tàu ngầm áp suất độ sâu”), lọc theo loại (hình ảnh, video), ưu tiên nguồn giáo dục, khoa học; ghi lại nguồn. **[1.1.NC1b]**",
          "en": "Search for hydraulic lifts and submarines: use exact keywords (“hydraulic lift how it works”), filter by type (images, videos), prefer educational and science sources, and write down the source. **[1.1.NC1b]**"
         },
         {
          "vi": "Mở lại mô phỏng PhET “Under Pressure” (slide 15): đặt áp kế ở độ sâu 1 m, 2 m, 3 m với nước, rồi đổi chất lỏng; ghi bảng p theo h. **[5.2.NC1b]**",
          "en": "Open the PhET “Under Pressure” simulation again (slide 15): put the pressure gauge at 1 m, 2 m, 3 m in water, then change the liquid; record p against h. **[5.2.NC1b]**"
         },
         {
          "vi": "So sánh Δp mỗi mét với ρ·g: nước ≈ 9 800 Pa/m. Dự đoán trước, rồi kiểm chứng bằng mô phỏng.",
          "en": "Compare Δp per metre with ρ·g: water ≈ 9 800 Pa/m. Predict first, then check with the simulation."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "h (m)",
           "en": "h (m)"
          },
          {
           "vi": "ρgh – nước (Pa)",
           "en": "ρgh – water (Pa)"
          },
          {
           "vi": "ρgh – ρ = 1 400 kg/m³ (Pa)",
           "en": "ρgh – ρ = 1 400 kg/m³ (Pa)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "9 800",
            "en": "9 800"
           },
           {
            "vi": "13 720",
            "en": "13 720"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "19 600",
            "en": "19 600"
           },
           {
            "vi": "27 440",
            "en": "27 440"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "29 400",
            "en": "29 400"
           },
           {
            "vi": "41 160",
            "en": "41 160"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Giá trị lí thuyết (g = 9,8 m/s²) để so với số đọc mô phỏng; mô phỏng hiển thị p = p_a + ρgh nên cần trừ p_a.",
         "en": "Theory values (g = 9.8 m/s²) to compare with the simulation; the simulation shows p = p_a + ρgh, so subtract p_a."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Use good keywords and check the source of every picture or video.",
     "Dùng từ khoá tốt và kiểm tra nguồn của mỗi hình, video."
    ],
    [
     "In the simulation, go down one metre at a time and read the pressure.",
     "Trong mô phỏng, mỗi lần xuống sâu một mét rồi đọc áp suất."
    ],
    [
     "Does the pressure go up by the same amount each metre?",
     "Áp suất có tăng thêm một lượng như nhau sau mỗi mét không?"
    ]
   ],
   "hoiGV": [
    [
     "Which liquid gives a bigger pressure at the same depth?",
     "Ở cùng độ sâu, chất lỏng nào gây áp suất lớn hơn?",
     "The denser one (chất lỏng có ρ lớn hơn)."
    ],
    [
     "How do you know a website is reliable?",
     "Làm sao biết một trang web đáng tin cậy?",
     "Known organisation, author, date, references (tổ chức uy tín, tác giả, ngày đăng, nguồn trích dẫn)."
    ]
   ],
   "lenh": [
    [
     "Write the source under each picture you use.",
     "Ghi nguồn dưới mỗi hình em dùng."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "filter",
     "/ˈfɪltə(r)/",
     "lọc"
    ],
    [
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Hoạt động theo năng lực số của Phụ lục I/III (1.1.NC1b: tìm kiếm, lọc tư liệu máy nâng thuỷ lực, tàu ngầm; 5.2.NC1b: phần mềm mô phỏng khảo sát áp suất theo độ sâu và khối lượng riêng, kiểm chứng dự đoán). Liên kết mô phỏng PhET “Under Pressure” đặt ở slide 15 (thí nghiệm). Không có mạng: học sinh tính bảng lí thuyết và vẽ đồ thị p theo h trên giấy. Đã tính lại: 1 000·9,8·h và 1 400·9,8·h."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI, cảm biến áp suất và an toàn đập thuỷ điện",
    "en": "AI, pressure sensors and dam safety"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Quy trình phát triển AI dự báo lũ, tràn đập [NLc]:**",
         "en": "**How an AI for flood and overflow forecasts is built [NLc]:**"
        }
       },
       {
        "ds": [
         {
          "vi": "**Thu thập dữ liệu:** cảm biến áp suất đặt ở đáy hồ đo Δp = p − p_a → mực nước h = Δp / (ρ·g); kèm lượng mưa, lưu lượng về hồ.",
          "en": "**Collect data:** a pressure sensor at the bottom of the lake measures Δp = p − p_a → water depth h = Δp / (ρ·g); plus rainfall and inflow."
         },
         {
          "vi": "**Xử lí dữ liệu:** lọc số đo lỗi, ghép theo thời gian; AI học từ dữ liệu nhiều năm.",
          "en": "**Process the data:** remove bad readings, line them up in time; the AI learns from many years of data."
         },
         {
          "vi": "**Dự báo:** mực nước sắp tới, nguy cơ lũ hạ du, nguy cơ tràn đập → đề xuất lịch xả.",
          "en": "**Forecast:** the coming water level, the risk of floods downstream and of overflow → suggest when to release water."
         }
        ],
        "so": true
       },
       {
        "p": {
         "vi": "Ví dụ (minh hoạ): Δp = 4,9·10⁵ Pa → h = 4,9·10⁵ / (1 000 · 9,8) = **50 m**.",
         "en": "Example (illustrative): Δp = 4.9 × 10⁵ Pa → h = 4.9 × 10⁵ ÷ (1 000 × 9.8) = **50 m**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Thảo luận [NLa]:** AI đề xuất xả lũ ngay lúc nửa đêm để bảo vệ đập. Cần thêm điều kiện gì?",
         "en": "**Discuss [NLa]:** the AI suggests releasing water at midnight to protect the dam. What else is needed?"
        }
       },
       {
        "ds": [
         {
          "vi": "Cảnh báo sớm cho người dân vùng hạ du, đủ thời gian sơ tán.",
          "en": "Warn people downstream early, with enough time to move to safety."
         },
         {
          "vi": "Con người (cơ quan có thẩm quyền) kiểm tra và quyết định cuối cùng.",
          "en": "People (the authorities) check and make the final decision."
         },
         {
          "vi": "Xả từ từ, theo quy trình; ghi lại dữ liệu và quyết định để giải trình.",
          "en": "Release slowly, following the rules; record the data and decisions to explain them later."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Cảm biến báo áp suất ở đáy hồ bỗng giảm một nửa trong 1 phút, trời không mưa, không xả nước. Nên làm gì?",
          "en": "The sensor suddenly shows half the pressure in one minute; there is no rain and no release. What should we do?"
         },
         "chon": [
          {
           "vi": "Nghi cảm biến lỗi, kiểm tra bằng cảm biến/thước đo khác trước khi quyết định",
           "en": "Suspect a faulty sensor; check with another sensor or gauge before deciding"
          },
          {
           "vi": "Tin ngay: mực nước đã giảm một nửa",
           "en": "Believe it: the water level has halved"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Mực nước không thể giảm một nửa trong 1 phút khi không xả → số liệu bất thường, cần kiểm chứng.",
          "en": "The level cannot halve in one minute without a release → strange data, check it first."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A pressure sensor can measure how deep the water is: h equals delta p over rho g.",
     "Cảm biến áp suất đo được nước sâu bao nhiêu: h bằng delta p chia rô g."
    ],
    [
     "AI uses these data to forecast floods.",
     "AI dùng các dữ liệu này để dự báo lũ."
    ],
    [
     "But people must check, warn others and make the final decision.",
     "Nhưng con người phải kiểm tra, cảnh báo và ra quyết định cuối cùng."
    ]
   ],
   "hoiGV": [
    [
     "A submarine's pressure sensor reads Δp = 9.8 × 10⁵ Pa in sea water (ρ ≈ 1 030 kg/m³). About how deep is it?",
     "Cảm biến áp suất của tàu ngầm đo Δp = 9,8·10⁵ Pa trong nước biển (ρ ≈ 1 030 kg/m³). Tàu ở sâu khoảng bao nhiêu?",
     "h = 9.8 × 10⁵ ÷ (1 030 × 9.8) ≈ 97 m."
    ]
   ],
   "lenh": [
    [
     "In groups, draw the three steps: collect – process – forecast.",
     "Theo nhóm, vẽ ba bước: thu thập – xử lí – dự báo."
    ]
   ],
   "tu": [
    [
     "forecast",
     "/ˈfɔːkɑːst/",
     "dự báo"
    ],
    [
     "downstream",
     "/ˌdaʊnˈstriːm/",
     "hạ du"
    ],
    [
     "overflow",
     "/ˌəʊvəˈfləʊ/",
     "tràn"
    ],
    [
     "authorities",
     "/ɔːˈθɒrətiz/",
     "cơ quan chức năng"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (AI xử lí dữ liệu cảm biến áp suất để điều khiển tàu ngầm, giám sát mực nước đập thuỷ điện) và khung 3439: NLc (quy trình thu thập dữ liệu áp suất/độ sâu – xử lí – dự báo lũ, tràn đập), NLa (an toàn và yếu tố nhân văn khi AI điều tiết nước). Số liệu minh hoạ đã tính lại: 4,9·10⁵/9 800 = 50 m; 9,8·10⁵/(1 030·9,8) = 97,1 m. Liên hệ phẩm chất trách nhiệm (bảo vệ môi trường sông hồ, an toàn cộng đồng)."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài 34.7 (SBT): Áp suất ở đáy bình",
    "en": "Problem 34.7 (workbook): Pressure at the bottom of a container"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bình hình trụ, đáy nằm ngang diện tích 50 cm², chứa 1 L nước (ρ = 1 000 kg/m³, g = 9,8 m/s²). a) Tính độ chênh lệch áp suất giữa đáy bình và mặt thoáng. b) Tính áp suất ở đáy bình, biết p_a = 1,013·10⁵ Pa. c) Đặt lên mặt nước một pít-tông 2 kg vừa khít, trượt không ma sát. Tính áp suất ở đáy bình.",
      "en": "A cylinder with a flat base of 50 cm² holds 1 L of water (ρ = 1 000 kg/m³, g = 9.8 m/s²). a) Find the pressure difference between the bottom and the free surface. b) Find the pressure at the bottom if p_a = 1.013 × 10⁵ Pa. c) A 2 kg piston that fits exactly is placed on the water and slides without friction. Find the pressure at the bottom."
     }
    },
    {
     "ds": [
      {
       "vi": "Chiều cao cột nước: h = V/S = 10⁻³ / (50·10⁻⁴) = 0,2 m.",
       "en": "Height of the water: h = V/S = 10⁻³ ÷ (50 × 10⁻⁴) = 0.2 m."
      },
      {
       "vi": "a) Δp = ρ·g·h = 1 000 · 9,8 · 0,2 = **1 960 Pa**.",
       "en": "a) Δp = ρ·g·h = 1 000 × 9.8 × 0.2 = **1 960 Pa**."
      },
      {
       "vi": "b) p = p_a + Δp = 101 300 + 1 960 = **103 260 Pa**.",
       "en": "b) p = p_a + Δp = 101 300 + 1 960 = **103 260 Pa**."
      },
      {
       "vi": "c) Pít-tông gây thêm áp suất m·g/S = 2 · 9,8 / 0,005 = 3 920 Pa → p = 103 260 + 3 920 = **107 180 Pa**.",
       "en": "c) The piston adds m·g/S = 2 × 9.8 ÷ 0.005 = 3 920 Pa → p = 103 260 + 3 920 = **107 180 Pa**."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "First find the height of the water from the volume and the area.",
     "Trước hết tìm chiều cao cột nước từ thể tích và diện tích."
    ],
    [
     "The piston adds its own pressure, m g over S.",
     "Pít-tông cộng thêm áp suất của nó: m g chia S."
    ]
   ],
   "hoiGV": [
    [
     "How many cubic metres is one litre?",
     "Một lít bằng bao nhiêu mét khối?",
     "10⁻³ m³ (0.001 m³)."
    ]
   ],
   "lenh": [
    [
     "Change cm² and litres into SI units first.",
     "Đổi cm² và lít ra đơn vị SI trước."
    ]
   ],
   "tu": [
    [
     "litre",
     "/ˈliːtə(r)/",
     "lít"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pít-tông"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, bài 34.7 (SBT Vật lí 10, tr. 66). PowerPoint ghi p_a = “1,1013.10⁵ Pa” (nghi lỗi chép) – ở đây dùng 1,013·10⁵ Pa; nếu SBT ghi khác thì sửa đáp số b, c. Đã tính lại: h = 0,2 m; 1 960 Pa; 103 260 Pa; 3 920 Pa; 107 180 Pa. Phần thêm – giao về nhà nếu thiếu giờ."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài 34.8 (SBT): Số chỉ lực kế trong chất lỏng",
    "en": "Problem 34.8 (workbook): A force meter reading in a liquid"
   },
   "khoi": [
    {
     "p": {
      "vi": "Treo vật rắn hình trụ ngoài không khí, lực kế chỉ 150 N; nhúng chìm hoàn toàn trong nước, lực kế chỉ 90 N. Nhúng chìm hoàn toàn trong chất lỏng có ρ = 750 kg/m³ thì lực kế chỉ bao nhiêu? (g = 10 m/s², ρ_nước = 1 000 kg/m³)",
      "en": "A solid cylinder hangs on a force meter: 150 N in air, 90 N fully under water. What does the meter read when the cylinder is fully in a liquid with ρ = 750 kg/m³? (g = 10 m/s², ρ_water = 1 000 kg/m³)"
     }
    },
    {
     "ds": [
      {
       "vi": "Ngoài không khí: P = 150 N.",
       "en": "In air: P = 150 N."
      },
      {
       "vi": "Trong nước: F_A = 150 − 90 = 60 N = ρ_nước·g·V → V = 60 / (1 000 · 10) = 0,006 m³.",
       "en": "In water: F_A = 150 − 90 = 60 N = ρ_water·g·V → V = 60 ÷ (1 000 × 10) = 0.006 m³."
      },
      {
       "vi": "Trong chất lỏng: F_A′ = 750 · 10 · 0,006 = 45 N → số chỉ F = 150 − 45 = **105 N**.",
       "en": "In the liquid: F_A′ = 750 × 10 × 0.006 = 45 N → reading F = 150 − 45 = **105 N**."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "The meter reads less in water because the water pushes the object up.",
     "Lực kế chỉ ít hơn trong nước vì nước đẩy vật lên."
    ],
    [
     "A less dense liquid pushes up less, so the reading is bigger.",
     "Chất lỏng có khối lượng riêng nhỏ hơn đẩy lên ít hơn, nên số chỉ lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "Without calculating: is the answer more or less than 90 N?",
     "Không tính, đoán: đáp số lớn hơn hay nhỏ hơn 90 N?",
     "More – the liquid is less dense than water (lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Find the volume first.",
     "Tìm thể tích vật trước."
    ]
   ],
   "tu": [
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số chỉ"
    ],
    [
     "fully submerged",
     "/ˈfʊli səbˈmɜːdʒd/",
     "chìm hoàn toàn"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, bài 34.8 (SBT Vật lí 10, tr. 66; lời giải trong PowerPoint mất các phép tính). Đã giải lại: V = 0,006 m³; F_A′ = 45 N; số chỉ 105 N. Phần thêm – giao về nhà nếu thiếu giờ."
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
         "vi": "Đổi 13,6 g/cm³ ra kg/m³.",
         "en": "Change 13.6 g/cm³ into kg/m³."
        },
        "chon": [
         "13 600 kg/m³",
         "136 kg/m³",
         "0,0136 kg/m³ / 0.0136 kg/m³",
         "1 360 kg/m³"
        ],
        "dung": 0,
        "dap": {
         "vi": "1 g/cm³ = 1 000 kg/m³ → 13 600 kg/m³ (thuỷ ngân).",
         "en": "1 g/cm³ = 1 000 kg/m³ → 13 600 kg/m³ (mercury)."
        }
       },
       {
        "cau": {
         "vi": "Một hộp nặng 60 N đặt trên mặt bàn, diện tích tiếp xúc 0,2 m². Áp suất lên mặt bàn là",
         "en": "A 60 N box sits on a table with a contact area of 0.2 m². The pressure on the table is"
        },
        "chon": [
         "300 Pa",
         "12 Pa",
         "30 Pa",
         "600 Pa"
        ],
        "dung": 0,
        "dap": {
         "vi": "p = F/S = 60 / 0,2 = 300 Pa.",
         "en": "p = F/S = 60 ÷ 0.2 = 300 Pa."
        }
       },
       {
        "cau": {
         "vi": "Áp suất chất lỏng KHÔNG phụ thuộc vào",
         "en": "Liquid pressure does NOT depend on"
        },
        "chon": [
         "độ sâu / depth",
         "khối lượng riêng chất lỏng / density of the liquid",
         "hình dạng bình / shape of the container",
         "gia tốc trọng trường / g"
        ],
        "dung": 2,
        "dap": {
         "vi": "p = p_a + ρgh: không có hình dạng bình.",
         "en": "p = p_a + ρgh: the shape is not in the formula."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.",
         "en": "Lucky box! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Vì sao đập nước được xây chân rộng hơn đỉnh?",
         "en": "Why is a dam wider at the bottom than at the top?"
        },
        "dap": {
         "vi": "Áp suất nước tăng theo độ sâu; phần dưới chịu áp suất lớn nhất nên phải dày, chắc nhất.",
         "en": "Water pressure grows with depth; the bottom has the biggest pressure, so it must be thickest and strongest."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: p = p_a + ρgh",
         "en": "Read aloud in English: p = p_a + ρgh"
        },
        "dap": {
         "vi": "“The pressure equals the atmospheric pressure plus rho g h.”",
         "en": "“The pressure equals the atmospheric pressure plus rho g h.”"
        }
       },
       {
        "cau": {
         "vi": "Vì sao mũi kim, lưỡi dao phải nhọn, sắc?",
         "en": "Why are needles pointed and knives sharp?"
        },
        "dap": {
         "vi": "Diện tích bị ép rất nhỏ → áp suất rất lớn với lực nhỏ.",
         "en": "A tiny area → a very large pressure with a small force."
        }
       },
       {
        "cau": {
         "vi": "Áp suất do nước biển (ρ = 1 030 kg/m³, g = 9,8 m/s²) gây ra ở độ sâu 100 m khoảng",
         "en": "The pressure caused by sea water (ρ = 1 030 kg/m³, g = 9.8 m/s²) at 100 m is about"
        },
        "chon": [
         "1,01·10⁶ Pa / 1.01 × 10⁶ Pa",
         "1,01·10⁴ Pa / 1.01 × 10⁴ Pa",
         "1 030 Pa",
         "9,8·10⁵ Pa / 9.8 × 10⁵ Pa"
        ],
        "dung": 0,
        "dap": {
         "vi": "ρgh = 1 030 · 9,8 · 100 = 1 009 400 Pa ≈ 1,01·10⁶ Pa (khoảng 10 atm).",
         "en": "ρgh = 1 030 × 9.8 × 100 = 1 009 400 Pa ≈ 1.01 × 10⁶ Pa (about 10 atm)."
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
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds to discuss with your team.",
     "Các em có 20 giây để bàn với đội."
    ],
    [
     "Can you say it in English?",
     "Em nói bằng tiếng Anh được không?"
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Các hộp ôn các ý chính của bài (khối lượng riêng, áp suất, áp suất chất lỏng, ứng dụng). Đã tính lại mọi đáp số: 60/0,2 = 300 Pa; 1 030·9,8·100 = 1 009 400 Pa. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: lặn sâu và mô hình minh hoạ",
    "en": "Period 2 · Activity 4. Application: deep diving and a model"
   },
   "tieu": {
    "vi": "Áp suất chất lỏng trong đời sống",
    "en": "Liquid pressure in everyday life"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Máy nén thuỷ lực** (kích nâng ô tô, phanh dầu): chất lỏng truyền nguyên vẹn độ tăng áp suất; pít-tông lớn có diện tích gấp nhiều lần nên lực nâng lớn gấp bấy nhiêu lần.",
          "en": "**Hydraulic presses** (car jacks, hydraulic brakes): the liquid passes on the pressure increase unchanged; the big piston has many times the area, so it gives many times the force."
         },
         {
          "vi": "**Tàu ngầm, thợ lặn:** vỏ tàu dày, áo lặn chịu áp lực; nổi lên từ từ.",
          "en": "**Submarines and divers:** thick hulls and diving suits; come up slowly."
         },
         {
          "vi": "**Bảo vệ môi trường, an toàn lao động:** không lấn chiếm, đổ rác làm hỏng đê, kè; khi làm việc dưới nước sâu, giếng sâu phải có thiết bị bảo hộ.",
          "en": "**Environment and work safety:** do not damage dykes and embankments with rubbish or building; people working in deep water or deep wells need safety equipment."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Kích thuỷ lực có pít-tông nhỏ 2 cm², pít-tông lớn 200 cm². Lực 100 N ở pít-tông nhỏ nâng được lực bao nhiêu ở pít-tông lớn?",
          "en": "A hydraulic jack has a small piston of 2 cm² and a big piston of 200 cm². A 100 N force on the small piston gives what force on the big one?"
         },
         "chon": [
          {
           "vi": "10 000 N",
           "en": "10 000 N"
          },
          {
           "vi": "1 N",
           "en": "1 N"
          },
          {
           "vi": "200 N",
           "en": "200 N"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "F₂ = F₁ · S₂/S₁ = 100 · 100 = 10 000 N.",
          "en": "F₂ = F₁ × S₂/S₁ = 100 × 100 = 10 000 N."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai34/may-nen-thuy-luc.svg",
        "w": 540,
        "h": 400,
        "alt": "Máy nén thuỷ lực: lực F1 nhỏ ấn pít-tông nhỏ diện tích S1, chất lỏng truyền áp suất sang pít-tông lớn diện tích S2, tạo lực F2 lớn hướng lên",
        "chu": {
         "vi": "Cùng độ tăng áp suất: F₁/S₁ = F₂/S₂ → F₂ = F₁·S₂/S₁.",
         "en": "The same pressure increase: F₁/S₁ = F₂/S₂ → F₂ = F₁·S₂/S₁."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A small force on a small piston can lift a car on a big piston.",
     "Lực nhỏ ở pít-tông nhỏ nâng được ô tô ở pít-tông lớn."
    ],
    [
     "Respect water pressure: it can be dangerous for divers and for dams.",
     "Hãy tôn trọng áp suất nước: nó có thể nguy hiểm cho thợ lặn và cho đập."
    ]
   ],
   "hoiGV": [
    [
     "Where have you seen a hydraulic jack?",
     "Em đã thấy kích thuỷ lực ở đâu?",
     "In a car repair shop (tiệm sửa xe)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one use of liquid pressure.",
     "Kể cho bạn một ứng dụng của áp suất chất lỏng."
    ]
   ],
   "tu": [
    [
     "hydraulic press",
     "/haɪˈdrɒlɪk pres/",
     "máy nén thuỷ lực"
    ],
    [
     "jack",
     "/dʒæk/",
     "cái kích"
    ],
    [
     "dyke",
     "/daɪk/",
     "đê"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật) · Kĩ thuật: giao nhiệm vụ. — Liên hệ thực tế theo trang bài học vl10-b34 (máy nén thuỷ lực, tàu ngầm, thợ lặn) và phẩm chất trách nhiệm trong Phụ lục I (bảo vệ môi trường sông hồ, an toàn lao động). Đã tính lại: 200/2 = 100 → 10 000 N. Hình máy nén thuỷ lực là sơ đồ tự vẽ (rà soát 13/12/2026)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: lặn sâu và mô hình minh hoạ",
    "en": "Period 2 · Activity 4. Application: deep diving and a model"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ Anh – Việt",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.",
      "en": "Choose an English word, then choose its Vietnamese meaning."
     }
    },
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "density",
        "khối lượng riêng"
       ],
       [
        "pressure",
        "áp suất"
       ],
       [
        "pressing force",
        "áp lực"
       ],
       [
        "liquid pressure",
        "áp suất chất lỏng"
       ],
       [
        "atmospheric pressure",
        "áp suất khí quyển"
       ],
       [
        "depth",
        "độ sâu"
       ],
       [
        "free surface",
        "mặt thoáng"
       ],
       [
        "communicating vessels",
        "bình thông nhau"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of pressure?",
     "Đơn vị của áp suất là gì?",
     "The pascal, Pa = N/m² (paxcan)."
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
     "ghép"
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: lặn sâu và mô hình minh hoạ",
    "en": "Period 2 · Activity 4. Application: deep diving and a model"
   },
   "tieu": {
    "vi": "Củng cố – Nhiệm vụ về nhà",
    "en": "Summary – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khối lượng riêng: khối lượng của một đơn vị thể tích: **ρ = m / V** (kg/m³; 1 g/cm³ = 1 000 kg/m³).",
       "en": "Density: the mass of one unit of volume: **ρ = m / V** (kg/m³; 1 g/cm³ = 1 000 kg/m³)."
      },
      {
       "vi": "Áp lực: lực ép vuông góc với mặt bị ép. Áp suất đặc trưng cho tác dụng của áp lực: **p = F_N / S** (Pa).",
       "en": "Pressing force: a force at right angles to a surface. Pressure describes its effect: **p = F_N / S** (Pa)."
      },
      {
       "vi": "Chất lỏng gây áp suất theo mọi phương lên đáy bình, thành bình và các vật trong lòng nó: **p = p_a + ρ·g·h**; Δp = ρ·g·Δh.",
       "en": "A liquid presses in all directions on the bottom, the walls and objects in it: **p = p_a + ρ·g·h**; Δp = ρ·g·Δh."
      }
     ]
    },
    {
     "p": {
      "vi": "**Về nhà:**",
      "en": "**Homework:**"
     }
    },
    {
     "ds": [
      {
       "vi": "Nhiệm vụ 1: tìm hiểu thêm một số ví dụ về khối lượng riêng, áp suất chất lỏng (ghi nguồn tư liệu).",
       "en": "Task 1: find more examples of density and liquid pressure (write down your sources)."
      },
      {
       "vi": "Nhiệm vụ 2: trả lời câu hỏi mục “Em có thể” (SGK trang 135); làm bài 34.7, 34.8 (SBT) nếu chưa làm.",
       "en": "Task 2: answer the “You can” questions (textbook page 135); do Problems 34.7 and 34.8 (workbook) if not finished."
      },
      {
       "vi": "Hoàn thành infographic “Rắn – lỏng – khí” của nhóm (slide 8).",
       "en": "Finish your group's “Solid – liquid – gas” infographic (slide 8)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up: density, pressure and liquid pressure.",
     "Cùng tổng kết: khối lượng riêng, áp suất và áp suất chất lỏng."
    ],
    [
     "The deeper you go, the bigger the pressure. Thank you, class. See you next time!",
     "Càng xuống sâu, áp suất càng lớn. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What does liquid pressure depend on?",
     "Áp suất chất lỏng phụ thuộc vào gì?",
     "The density of the liquid and the depth (khối lượng riêng và độ sâu)."
    ],
    [
     "How can you reduce pressure on soft ground?",
     "Làm sao giảm áp suất lên nền đất mềm?",
     "Make the area bigger (tăng diện tích bị ép)."
    ]
   ],
   "lenh": [
    [
     "Write down your homework.",
     "Ghi bài tập về nhà."
    ],
    [
     "See you next lesson!",
     "Hẹn gặp lại buổi sau!"
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: “Củng cố” (3 ý: khối lượng riêng; áp lực và áp suất; áp suất chất lỏng) và “Nhiệm vụ về nhà” (nhiệm vụ 1, 2 – SGK tr. 135). Trang bai/vl10-b34-ap-suat-chat-long có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở bài sau.",
      "en": "See you in the next lesson."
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
