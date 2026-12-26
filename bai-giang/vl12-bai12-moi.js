/* Bài giảng song ngữ – Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai12.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: 0,1 mol khí: T = 300 K, V = 2,5 L → p ≈ 99 700 Pa; T = 600 K → 199 400 Pa; V = 5 L, 300 K → 49 900 Pa. v_rms ở 300 K: He ≈ 1367, N₂ ≈ 517, O₂ ≈ 483 m/s; ở 600 K: N₂ ≈ 731 m/s (gấp √2). Wđ = (3/2)kT = 6,21·10⁻²¹ J ở 300 K, như nhau với mọi khí. AI sai: nhiệt độ gấp đôi thì tốc độ phân tử gấp đôi.
   Bài cũ vl12-bai12 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai12-moi",
 "tomTat": "../#/bai/bai-12-ap-suat-khi-theo-mo-hinh-dong-hoc-phan-tu-quan-he-giua-dong-nang-phan-tu-va-nhiet-do",
 "tieuDe": {
  "vi": "Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ (khung Góc Lý Tin)",
  "en": "Lesson 12. Gas pressure in the kinetic molecular model. Molecular kinetic energy and temperature (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 15–16 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Hộp nhựa trong có nắp và một nắm hạt đậu nhỏ hoặc hạt xốp (lắc mạnh để mô phỏng phân tử khí va vào thành).",
     "en": "A clear plastic box with a lid and a handful of small beans or foam beads (shake hard to model molecules hitting the walls)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng infographic “Why do gases have pressure?” làm hoàn toàn bằng tiếng Anh (sản phẩm số ở slide 22) và trình bày 2–3 phút trước lớp. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss make the infographic “Why do gases have pressure?” (the digital product on slide 22) fully in English and present it in 2–3 minutes. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "kinetic theory of gases",
     "am": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "nghia": "thuyết động học phân tử chất khí",
     "cau": "The kinetic theory of gases explains the macroscopic properties of gases, such as pressure, by considering the motion of their molecules."
    },
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "We assume that an ideal gas obeys the equation of state perfectly at all temperatures and pressures."
    },
    {
     "tu": "average translational kinetic energy",
     "am": "/ˈævərɪdʒ trænzˈleɪʃənl kɪˈnetɪk ˈenədʒi/",
     "nghia": "động năng tịnh tiến trung bình",
     "cau": "Heating a gas increases the average translational kinetic energy of its molecules."
    },
    {
     "tu": "Avogadro constant",
     "am": "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
     "nghia": "hằng số Avogadro",
     "cau": "The Avogadro constant (N_A) is the number of particles in exactly one mole of a substance."
    },
    {
     "tu": "Boltzmann constant",
     "am": "/ˈbɒltsmən ˈkɒnstənt/",
     "nghia": "hằng số Boltzmann",
     "cau": "The Boltzmann constant (k) is equal to the molar gas constant divided by the Avogadro constant."
    },
    {
     "tu": "root-mean-square speed",
     "am": "/ˌruːt miːn ˈskweə spiːd/",
     "nghia": "tốc độ căn quân phương",
     "cau": "The root-mean-square speed of gas molecules is the square root of the mean square speed."
    },
    {
     "tu": "number density",
     "am": "/ˈnʌmbə ˈdensəti/",
     "nghia": "mật độ phân tử",
     "cau": "Number density is the number of gas molecules per unit volume of the container."
    },
    {
     "tu": "momentum",
     "am": "/məˈmentəm/",
     "nghia": "động lượng",
     "cau": "When a molecule collides with a wall and rebounds, its change in momentum results in a force on the wall."
    },
    {
     "tu": "collision",
     "am": "/kəˈlɪʒn/",
     "nghia": "sự va chạm",
     "cau": "The kinetic model assumes that every collision between the molecules and the container walls is perfectly elastic."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân (chuỗi suy luận)",
       "en": "Explaining causes with a chain of reasoning"
      },
      "mau": [
       "The pressure of a gas is caused by molecules colliding with the walls of the container.",
       "When the temperature rises, the molecules move faster, so they hit the walls harder and the pressure increases."
      ]
     },
     {
      "chucNang": {
       "vi": "Trình bày các bước suy luận ra công thức",
       "en": "Describing the steps of a derivation"
      },
      "mau": [
       "The molecule rebounds, so its change in momentum is minus two m v.",
       "Comparing p V equals N k T with p V equals one third N m times the mean square speed, we get E k bar equals three over two k T."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả quan hệ tỉ lệ",
       "en": "Describing proportional relationships"
      },
      "mau": [
       "The average translational kinetic energy is directly proportional to the absolute temperature.",
       "The root-mean-square speed is inversely proportional to the square root of the mass of a molecule."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The average translational kinetic energy is 6.21 times ten to the minus twenty-one joules.",
       "There are about 1.4 times ten to the twenty-four molecules in the container."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày Phiếu học tập 1, 2, giải thích vì sao chia N cho 3, nhận xét hình phân tử do AI tạo, giải thích hiện tượng săm xe, bình xịt và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they present Worksheets 1 and 2, explain why N is divided by 3, comment on the AI picture of molecules, explain the tyre and spray-can situations and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Áp suất khí do va chạm của phân tử với thành bình: p = (1/3)μm⟨v²⟩ = (2/3)μĒđ, μ = N/V; so sánh với pV = nRT (pV = NkT) rút ra Ēđ = (3/2)kT, k = R/N_A; nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử; √⟨v²⟩ = √(3kT/m).",
     "en": "Gas pressure comes from molecular collisions with the walls: p = (1/3)μm⟨v²⟩ = (2/3)μĒk, μ = N/V; comparing with pV = nRT (pV = NkT) gives Ēk = (3/2)kT, k = R/N_A; absolute temperature measures the average kinetic energy of the molecules; √⟨v²⟩ = √(3kT/m)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để giải thích nguyên nhân, trình bày các bước suy luận, mô tả quan hệ tỉ lệ và nêu kết quả có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to explain causes, describe the steps of a derivation, describe proportional relationships and give results with units."
    },
    "cognition": {
     "vi": "Đi từ một phân tử (va chạm một chiều) đến N phân tử (ba chiều, giá trị trung bình); so sánh hai phương trình để rút ra ý nghĩa vi mô của nhiệt độ; đánh giá dữ liệu mô phỏng và hình do AI tạo.",
     "en": "Move from one molecule (a one-dimensional collision) to N molecules (three dimensions, averages); compare two equations to find the microscopic meaning of temperature; judge simulation data and AI-made pictures."
    },
    "culture": {
     "vi": "Lịch sử khoa học: Avogadro, Boltzmann và thuyết động học; thí nghiệm trên Trạm vũ trụ quốc tế; an toàn với săm xe, bình khí nén, bình xịt.",
     "en": "History of science: Avogadro, Boltzmann and the kinetic theory; an experiment on the International Space Station; safety with tyres, compressed gas cylinders and spray cans."
    }
   },
   "phieu": {
    "tomTat": [
     "A gas obeying pV ∝ T, where T is the thermodynamic temperature, is an ideal gas. Its equation of state is pV = nRT, or pV = NkT, where N is the number of molecules and k is the Boltzmann constant.",
     "In the kinetic theory of gases, the pressure comes from molecular collisions with the walls: pV = (1/3)Nm⟨v²⟩, or p = (1/3)μm⟨v²⟩, where ⟨v²⟩ is the mean square speed and μ = N/V is the number density.",
     "Comparing the two equations gives the average translational kinetic energy of a molecule: Ēk = (3/2)kT. It is directly proportional to the absolute temperature."
    ],
    "viDu": {
     "de": "A sealed container with a volume of 0.050 m³ holds an ideal gas at a thermodynamic temperature of 300 K. The gas exerts a pressure of 1.2 × 10⁵ Pa. Calculate the total number of gas molecules in the container. (Boltzmann constant k = 1.38 × 10⁻²³ J/K.)",
     "buoc": [
      "Step 1 – Identify the known values: V = 0.050 m³, T = 300 K, p = 1.2 × 10⁵ Pa, k = 1.38 × 10⁻²³ J/K; N = ?",
      "Step 2 – Write the equation of state with the number of molecules: pV = NkT, so N = pV/(kT).",
      "Step 3 – Substitute and conclude: N = (1.2 × 10⁵ × 0.050)/(1.38 × 10⁻²³ × 300) ≈ 1.45 × 10²⁴ ≈ 1.4 × 10²⁴. There are about 1.4 × 10²⁴ molecules in the container."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "According to the kinetic theory of gases, the pressure of a gas on the walls of its container is caused by",
      "chon": [
       "the weight of the gas.",
       "the forces of attraction between the molecules.",
       "the collisions of the molecules with the walls.",
       "the molecules sticking to the walls."
      ],
      "dung": 2,
      "dap": "C. Each collision changes the momentum of a molecule, so the wall exerts a force on it and the molecule exerts an equal and opposite force on the wall."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "number density",
        "mật độ phân tử"
       ],
       [
        "Boltzmann constant",
        "hằng số Boltzmann"
       ],
       [
        "root-mean-square speed",
        "tốc độ căn quân phương"
       ],
       [
        "collision",
        "sự va chạm"
       ]
      ],
      "dap": "1 – mật độ phân tử; 2 – hằng số Boltzmann; 3 – tốc độ căn quân phương; 4 – sự va chạm."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The Boltzmann constant k equals the molar gas constant R divided by the ______ constant. The average translational kinetic energy of a molecule is Ēk = ______ kT, so it is directly ______ to the absolute temperature.",
      "dap": "Avogadro; 3/2 (three over two); proportional."
     },
     {
      "loai": "dungSai",
      "de": "An ideal gas is kept in a rigid cylinder at constant volume. Its thermodynamic temperature is doubled.",
      "y": [
       {
        "en": "The average translational kinetic energy of the molecules doubles.",
        "dung": true
       },
       {
        "en": "The root-mean-square speed of the molecules doubles.",
        "dung": false
       },
       {
        "en": "The pressure of the gas doubles.",
        "dung": true
       },
       {
        "en": "The number density of the gas doubles.",
        "dung": false
       }
      ],
      "dap": "a True: Ēk = (3/2)kT, so Ēk ∝ T. b False: √⟨v²⟩ = √(3kT/m) ∝ √T, so it increases by √2 ≈ 1.41 times. c True: p = (2/3)μĒk with μ unchanged. d False: N and V do not change, so μ = N/V stays the same."
     },
     {
      "loai": "tinh",
      "de": "Calculate (a) the average translational kinetic energy of a nitrogen molecule at 293 K and (b) the root-mean-square speed of nitrogen molecules at this temperature (M = 28 g/mol, N_A = 6.02 × 10²³ mol⁻¹, k = 1.38 × 10⁻²³ J/K).",
      "dap": "(a) Ēk = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 293 ≈ 6.07 × 10⁻²¹ J. (b) m = 0.028/(6.02 × 10²³) ≈ 4.65 × 10⁻²⁶ kg; √⟨v²⟩ = √(3kT/m) = √(3 × 1.38 × 10⁻²³ × 293/4.65 × 10⁻²⁶) ≈ 511 m/s."
     },
     {
      "loai": "tinh",
      "de": "Air in a room is at 27 °C and 1.0 × 10⁵ Pa. Calculate the number density of the air molecules.",
      "dap": "T = 300 K. p = μkT, so μ = p/(kT) = 1.0 × 10⁵/(1.38 × 10⁻²³ × 300) ≈ 2.4 × 10²⁵ molecules per m³."
     },
     {
      "loai": "giaiThich",
      "de": "Compare the ideal gas equation pV = NkT with the kinetic theory equation pV = (1/3)Nm⟨v²⟩. Use this comparison to show that the average translational kinetic energy of one molecule is Ēk = (3/2)kT.",
      "dap": "The left sides are equal, so NkT = (1/3)Nm⟨v²⟩. Dividing by N and multiplying by 3: m⟨v²⟩ = 3kT. Then Ēk = (1/2)m⟨v²⟩ = (1/2) × 3kT = (3/2)kT."
     },
     {
      "loai": "giaiThich",
      "de": "A container of hydrogen (M = 2 g/mol) and a container of nitrogen (M = 28 g/mol) are at the same temperature. Which molecules have the greater average translational kinetic energy? Which have the greater root-mean-square speed? Explain.",
      "dap": "They have the same Ēk because Ēk = (3/2)kT depends only on T. Hydrogen molecules are faster: √⟨v²⟩ = √(3kT/m) ∝ 1/√m, so they are √(28/2) ≈ 3.7 times faster than nitrogen molecules."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 12, Lesson 12.12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ bài mẫu và 3 câu hỏi (đã tính lại: N ≈ 1,45·10²⁴ ≈ 1,4·10²⁴; Ēđ của N₂ ở 293 K ≈ 6,07·10⁻²¹ J – đúng); câu 1 chuyển thành đúng/sai, câu 2 thêm ý tính tốc độ căn quân phương (≈ 511 m/s), câu 3 thành câu giải thích; đổi kí hiệu ⟨c²⟩ của tài liệu thành ⟨v²⟩ cho khớp SGK và các slide; thêm câu trắc nghiệm, nối cột, điền khuyết, mật độ phân tử và câu so sánh H₂ – N₂."
   },
   "docCongThuc": [
    [
     "p = (1/3)μm⟨v²⟩",
     "p equals one third mu m times the mean square speed",
     "Gas pressure from molecular collisions; mu is the number density."
    ],
    [
     "p = (2/3)μĒk",
     "p equals two thirds mu E k bar",
     "Pressure equals two thirds of the number density times the average translational kinetic energy."
    ],
    [
     "Ēk = (3/2)kT",
     "E k bar equals three over two k T",
     "The average translational kinetic energy of a molecule is directly proportional to the absolute temperature."
    ],
    [
     "k = R/N_A ≈ 1.38 × 10⁻²³ J/K",
     "k equals R over N A, about one point three eight times ten to the minus twenty-three joules per kelvin",
     "The Boltzmann constant is the molar gas constant divided by the Avogadro constant."
    ],
    [
     "pV = NkT",
     "p V equals N k T",
     "The equation of state written with the number of molecules N."
    ],
    [
     "√⟨v²⟩ = √(3kT/m)",
     "the root-mean-square speed equals the square root of three k T over m",
     "At the same temperature, lighter molecules move faster."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích được áp suất khí bằng va chạm của phân tử; trình bày các bước rút ra p = (1/3)μm⟨v²⟩.",
      "en": "Explains gas pressure with molecular collisions and describes the steps to derive p = (1/3)μm⟨v²⟩."
     },
     {
      "vi": "Rút ra và vận dụng Ēđ = (3/2)kT, k = R/N_A; nêu ý nghĩa vi mô của nhiệt độ tuyệt đối.",
      "en": "Derives and uses Ēk = (3/2)kT and k = R/N_A, and explains the microscopic meaning of absolute temperature."
     },
     {
      "vi": "Tính đúng Ēđ, √⟨v²⟩, μ, N (đổi °C sang K, M sang kg/mol), có đơn vị.",
      "en": "Calculates Ēk, √⟨v²⟩, μ and N correctly (°C to K, M in kg/mol) with units."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: collision, momentum, number density, average translational kinetic energy, Boltzmann constant.",
      "en": "Uses the key words correctly: collision, momentum, number density, average translational kinetic energy, Boltzmann constant."
     },
     {
      "vi": "Đọc đúng “E k bar equals three over two k T” và “joules per kelvin”; giải thích theo chuỗi “…, so …”.",
      "en": "Says “E k bar equals three over two k T” and “joules per kelvin” correctly and explains with a “…, so …” chain."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức Ēđ = (3/2)kT, đọc to bằng tiếng Anh và nêu ý nghĩa đối với nhiệt độ.",
      "en": "Write Ēk = (3/2)kT, read it aloud in English and say what it tells us about temperature."
     },
     {
      "vi": "Nhiệt độ một lượng khí tăng từ 300 K lên 600 K ở thể tích không đổi. Ēđ và p thay đổi thế nào?",
      "en": "The temperature of a gas rises from 300 K to 600 K at constant volume. What happens to Ēk and p?"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “number density” hoặc “collision”.",
      "en": "Write one English sentence with “number density” or “collision”."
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
     "vi": "Gợi tò mò về nguồn gốc áp suất khí; dự đoán.",
     "en": "Spark curiosity about where gas pressure comes from; predict."
    },
    "noiDung": {
     "vi": "Video mô hình khí trên Trạm Vũ trụ; câu dự đoán.",
     "en": "Space Station gas model video; prediction question."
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
     "vi": "Đo p, v_rms khi đổi T, V, loại khí.",
     "en": "Measure p and v_rms while changing T, V and the gas."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-ap-suat-khi; bảng số liệu.",
     "en": "Simulation vl12-ap-suat-khi; data table."
    },
    "sanPham": {
     "vi": "Bảng số liệu.",
     "en": "A data table."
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
     "vi": "Vẽ v_rms theo √T; so v_rms của các khí với 1/√M.",
     "en": "Plot v_rms against √T; compare the gases' v_rms with 1/√M."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm SQRT.",
     "en": "Spreadsheet, SQRT function."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận.",
     "en": "Graph and conclusion."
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
     "vi": "Kiến thức: áp suất khí và động năng phân tử",
     "en": "Explain: gas pressure and molecular kinetic energy"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu nguyên nhân áp suất, p = ⅓μm⟨v²⟩, Wđ = (3/2)kT song ngữ.",
     "en": "State the cause of pressure, p = ⅓μm⟨v²⟩ and Ek = (3/2)kT in both languages."
    },
    "noiDung": {
     "vi": "p = ⅓μm⟨v²⟩; Wđ = ½m⟨v²⟩ = (3/2)kT; v_rms = √(3RT/M).",
     "en": "p = ⅓μm⟨v²⟩; Ek = ½m⟨v²⟩ = (3/2)kT; v_rms = √(3RT/M)."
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
     "vi": "Phản biện lời giải AI cho v tỉ lệ với T.",
     "en": "Question an AI claim that v is proportional to T."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số đo.",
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào lốp xe, khí quyển; củng cố từ vựng.",
     "en": "Practise and apply to tyres and the atmosphere; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ thực tế, ghép thẻ, phiếu ra lớp.",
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
    "vi": "Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ",
    "en": "Lesson 12. Gas pressure in the kinetic molecular model. Molecular kinetic energy and temperature"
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
      "vi": "Mô hình chất khí trên Trạm Vũ trụ → đo áp suất và tốc độ phân tử khi đổi khí, nhiệt độ, thể tích trên mô phỏng → tự rút ra p = ⅓μm⟨v²⟩ và Wđ = (3/2)kT → kiểm chứng, phản biện cùng AI",
      "en": "A gas model on the Space Station → measure pressure and molecular speed while changing gas, temperature and volume on the simulation → find p = ⅓μm⟨v²⟩ and Ek = (3/2)kT yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. What is pushing outwards on the inside of a football?",
     "Chào cả lớp. Cái gì đẩy ra phía ngoài bên trong quả bóng đá?"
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
     "kinetic theory of gases",
     "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "thuyết động học phân tử chất khí"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-ap-suat-khi (0,1 mol He, N₂ hoặc O₂; T 100–600 K, V 1–5 L; hiện p = nRT/V, v_rms = √(3RT/M), động năng trung bình (3/2)kT, mật độ phân tử). Bài cũ (vl12-bai12) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** nguyên nhân gây áp suất khí theo mô hình động học phân tử, tốc độ căn quân phương.",
       "en": "**Recognise** what causes gas pressure in the kinetic model, and root-mean-square speed."
      },
      {
       "vi": "**Đo áp suất, tốc độ phân tử trên mô phỏng** khi đổi khí, T, V, xử lí bằng bảng tính.",
       "en": "**Measure pressure and molecular speed on the simulation** while changing gas, T and V, and analyse them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức p = ⅓μm⟨v²⟩ và Wđ = (3/2)kT.",
       "en": "**State p = ⅓μm⟨v²⟩ and Ek = (3/2)kT in Vietnamese and in English**."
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
         "vi": "Xem mô hình khí trên Trạm Vũ trụ; dự đoán",
         "en": "Watch a gas model on the Space Station; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo p, v_rms trên mô phỏng",
         "en": "Measure p and v_rms on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: v_rms theo √T",
         "en": "Spreadsheet: v_rms against √T"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Áp suất khí, động năng phân tử song ngữ",
         "en": "Gas pressure and molecular energy in two languages"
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
         "vi": "Đề có lời giải trên trang, lốp xe, khí quyển",
         "en": "Practice test with solutions on the site, tyres, the atmosphere"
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu từ mô phỏng va chạm phân tử để phân tích chuyển động phân tử ảnh hưởng thế nào đến áp suất.",
         "en": "Evaluate data from a molecular collision simulation to analyse how molecular motion affects pressure."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, mô phỏng) xây dựng hoặc sử dụng mô hình va chạm để kiểm chứng hệ thức áp suất và quan hệ với T.",
         "en": "Use digital tools (spreadsheet, simulation) to build or use a collision model and check the pressure formula and its link with T."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Thiết kế sản phẩm số (infographic) mô tả va chạm phân tử và giải thích hằng số Boltzmann.",
         "en": "Design a digital product (an infographic) that shows molecular collisions and explains the Boltzmann constant."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu cách AI xử lí dữ liệu vị trí, vận tốc của rất nhiều phân tử để xây dựng mô hình áp suất thống kê; dùng mô phỏng 3D hình dung quan hệ động năng – nhiệt độ.",
         "en": "Understand how AI handles position and velocity data of huge numbers of molecules to build a statistical pressure model; use 3D simulations to picture the energy – temperature link."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Phân tích hệ thống mô phỏng: đầu vào (vận tốc hạt) → mô hình (động năng tịnh tiến) → đầu ra (áp suất lên thành bình).",
         "en": "Analyse a simulation system: input (particle velocities) → model (translational kinetic energy) → output (pressure on the wall)."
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
         "vi": "kinetic theory of gases",
         "en": "kinetic theory of gases"
        },
        {
         "vi": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
         "en": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/"
        },
        {
         "vi": "thuyết động học phân tử chất khí",
         "en": "thuyết động học phân tử chất khí"
        }
       ],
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
         "vi": "average translational kinetic energy",
         "en": "average translational kinetic energy"
        },
        {
         "vi": "/ˈævərɪdʒ trænzˈleɪʃənl kɪˈnetɪk ˈenədʒi/",
         "en": "/ˈævərɪdʒ trænzˈleɪʃənl kɪˈnetɪk ˈenədʒi/"
        },
        {
         "vi": "động năng tịnh tiến trung bình",
         "en": "động năng tịnh tiến trung bình"
        }
       ],
       [
        {
         "vi": "Avogadro constant",
         "en": "Avogadro constant"
        },
        {
         "vi": "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
         "en": "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/"
        },
        {
         "vi": "hằng số Avogadro",
         "en": "hằng số Avogadro"
        }
       ],
       [
        {
         "vi": "Boltzmann constant",
         "en": "Boltzmann constant"
        },
        {
         "vi": "/ˈbɒltsmən ˈkɒnstənt/",
         "en": "/ˈbɒltsmən ˈkɒnstənt/"
        },
        {
         "vi": "hằng số Boltzmann",
         "en": "hằng số Boltzmann"
        }
       ],
       [
        {
         "vi": "root-mean-square speed",
         "en": "root-mean-square speed"
        },
        {
         "vi": "/ˌruːt miːn ˈskweə spiːd/",
         "en": "/ˌruːt miːn ˈskweə spiːd/"
        },
        {
         "vi": "tốc độ căn quân phương",
         "en": "tốc độ căn quân phương"
        }
       ],
       [
        {
         "vi": "number density",
         "en": "number density"
        },
        {
         "vi": "/ˈnʌmbə ˈdensəti/",
         "en": "/ˈnʌmbə ˈdensəti/"
        },
        {
         "vi": "mật độ phân tử",
         "en": "mật độ phân tử"
        }
       ],
       [
        {
         "vi": "momentum",
         "en": "momentum"
        },
        {
         "vi": "/məˈmentəm/",
         "en": "/məˈmentəm/"
        },
        {
         "vi": "động lượng",
         "en": "động lượng"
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
     "kinetic theory of gases",
     "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "thuyết động học phân tử chất khí"
    ],
    [
     "ideal gas",
     "/aɪˈdiːəl ɡæs/",
     "khí lí tưởng"
    ],
    [
     "average translational kinetic energy",
     "/ˈævərɪdʒ trænzˈleɪʃənl kɪˈnetɪk ˈenədʒi/",
     "động năng tịnh tiến trung bình"
    ],
    [
     "Avogadro constant",
     "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
     "hằng số Avogadro"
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
    "vi": "Thí nghiệm thật: mô hình chất khí trên Trạm Vũ trụ",
    "en": "Real experiment: a gas model on the Space Station"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mô hình động học chất khí trên Trạm Vũ trụ Quốc tế",
       "en": "A kinetic model of a gas on the International Space Station"
      },
      "yt": "OgVyABju3Vg",
      "nguon": "YouTube – kênh National Space Academy, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Trong môi trường không trọng lượng, các viên bi trong hộp chuyển động hỗn loạn và va vào thành hộp.",
        "en": "In weightlessness, balls in a box move randomly and hit the walls."
       },
       {
        "vi": "Lắc hộp mạnh hơn thì các viên bi thế nào?",
        "en": "What happens to the balls when the box is shaken harder?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Áp suất khí lên thành bình là do",
       "en": "The pressure of a gas on its container comes from"
      },
      "chon": [
       {
        "vi": "các phân tử khí va chạm liên tục vào thành bình.",
        "en": "molecules constantly hitting the walls."
       },
       {
        "vi": "khí nặng đè xuống.",
        "en": "the weight of the gas pressing down."
       },
       {
        "vi": "thành bình hút khí.",
        "en": "the walls attracting the gas."
       },
       {
        "vi": "phân tử đứng yên.",
        "en": "molecules standing still."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mỗi va chạm tạo một lực nhỏ; hàng tỉ tỉ va chạm mỗi giây tạo áp suất.",
       "en": "Each hit gives a tiny force; countless hits every second make the pressure."
      }
     }
    }
   ],
   "giang": [
    [
     "Pressure comes from countless molecular collisions.",
     "Áp suất do vô số va chạm của phân tử."
    ]
   ],
   "meo": "Làm thật: lắc hộp hạt đậu, lắc mạnh hơn thì tiếng va vào nắp to và dày hơn."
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
      "vi": "Tăng nhiệt độ khí từ 300 K lên 600 K thì tốc độ trung bình của phân tử",
      "en": "Raising a gas from 300 K to 600 K, the typical molecular speed"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. gấp khoảng 1,41 lần.",
       "en": "B. goes up about 1.41 times."
      },
      {
       "vi": "C. gấp bốn.",
       "en": "C. quadruples."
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
       "vi": "Áp suất khí theo mô hình động học phân tử (mô phỏng của Góc Lý Tin)",
       "en": "Gas pressure in the kinetic model (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-ap-suat-khi.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; 0,1 mol N₂, 300 K, 2,5 L cho p ≈ 99 700 Pa, v_rms ≈ 517 m/s",
      "ds": [
       {
        "vi": "Chọn N₂, V = 2,5 L. Đổi T = 300; 600 K, ghi p và v_rms.",
        "en": "Choose N₂, V = 2.5 L. Try T = 300 and 600 K; record p and v_rms."
       },
       {
        "vi": "Giữ T = 300 K, đổi V = 5 L.",
        "en": "Keep T = 300 K and set V = 5 L."
       },
       {
        "vi": "Giữ 300 K, 2,5 L, đổi sang He rồi O₂: v_rms và động năng trung bình thay đổi thế nào?",
        "en": "Keep 300 K and 2.5 L, switch to He then O₂: how do v_rms and the average kinetic energy change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Lighter molecules move faster at the same temperature.",
     "Ở cùng nhiệt độ, phân tử nhẹ chuyển động nhanh hơn."
    ]
   ],
   "lenh": [
    [
     "Compare the average kinetic energy of the three gases.",
     "So động năng trung bình của ba khí."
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
        "vi": "Khí",
        "en": "Gas"
       },
       {
        "vi": "T (K)",
        "en": "T (K)"
       },
       {
        "vi": "V (L)",
        "en": "V (L)"
       },
       {
        "vi": "p (Pa)",
        "en": "p (Pa)"
       },
       {
        "vi": "v_rms (m/s)",
        "en": "v_rms (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "N₂",
         "en": "N₂"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "99 700",
         "en": "99 700"
        },
        {
         "vi": "517",
         "en": "517"
        }
       ],
       [
        {
         "vi": "N₂",
         "en": "N₂"
        },
        {
         "vi": "600",
         "en": "600"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "199 400",
         "en": "199 400"
        },
        {
         "vi": "731",
         "en": "731"
        }
       ],
       [
        {
         "vi": "N₂",
         "en": "N₂"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "49 900",
         "en": "49 900"
        },
        {
         "vi": "517",
         "en": "517"
        }
       ],
       [
        {
         "vi": "He",
         "en": "He"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "99 700",
         "en": "99 700"
        },
        {
         "vi": "1367",
         "en": "1367"
        }
       ],
       [
        {
         "vi": "O₂",
         "en": "O₂"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "2,5",
         "en": "2.5"
        },
        {
         "vi": "99 700",
         "en": "99 700"
        },
        {
         "vi": "483",
         "en": "483"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Same temperature, same pressure, but different speeds.",
     "Cùng nhiệt độ, cùng áp suất, nhưng tốc độ khác nhau."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng (731/517 ≈ 1,41). Động năng trung bình như nhau: 6,21·10⁻²¹ J."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tốc độ phân tử bằng bảng tính",
    "en": "Molecular speed in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Với N₂, đo v_rms ở T = 100, 200, 300, 400, 600 K. Vẽ v_rms theo SQRT(T).",
       "en": "For N₂, measure v_rms at T = 100, 200, 300, 400, 600 K. Plot v_rms against SQRT(T)."
      },
      {
       "vi": "Cột v_tính = SQRT(3*8,31*T/0,028), so với số đo.",
       "en": "Column v_calc = SQRT(3*8.31*T/0.028); compare with your readings."
      },
      {
       "vi": "Tính tỉ số v_rms(He)/v_rms(O₂) và so với √(32/4).",
       "en": "Work out v_rms(He)/v_rms(O₂) and compare with √(32/4)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: v_rms tỉ lệ với √T; v_He/v_O₂ ≈ 2,83 = √8.",
      "en": "Sample result: v_rms is proportional to √T; v_He/v_O₂ ≈ 2.83 = √8."
     }
    }
   ],
   "giang": [
    [
     "Speed grows with the square root of temperature.",
     "Tốc độ tăng theo căn bậc hai của nhiệt độ."
    ]
   ],
   "meo": "Năng lực số: hàm SQRT, biến đổi trục để được đường thẳng."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Áp suất khí và động năng phân tử",
    "en": "Gas pressure and molecular kinetic energy"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Áp suất khí do các phân tử va chạm vào thành bình: p = ⅓μm⟨v²⟩ (μ: mật độ phân tử, m: khối lượng một phân tử).",
       "en": "Gas pressure comes from molecules hitting the walls: p = ⅓μm⟨v²⟩ (μ: number density, m: mass of one molecule)."
      },
      {
       "vi": "Động năng tịnh tiến trung bình của phân tử: Wđ = ½m⟨v²⟩ = (3/2)kT, k = 1,38·10⁻²³ J/K. Nhiệt độ tuyệt đối đo động năng trung bình của phân tử.",
       "en": "Average translational kinetic energy: Ek = ½m⟨v²⟩ = (3/2)kT, k = 1.38 × 10⁻²³ J/K. Absolute temperature measures the average molecular kinetic energy."
      },
      {
       "vi": "Tốc độ căn quân phương v_rms = √⟨v²⟩ = √(3RT/M).",
       "en": "Root-mean-square speed v_rms = √⟨v²⟩ = √(3RT/M)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Temperature is a measure of average molecular kinetic energy.",
     "Nhiệt độ là thước đo động năng trung bình của phân tử."
    ]
   ],
   "lenh": [
    [
     "Explain why heating a gas raises its pressure.",
     "Giải thích vì sao đun nóng khí làm áp suất tăng."
    ]
   ],
   "tu": [
    [
     "root-mean-square speed",
     "/ruːt miːn skweə spiːd/",
     "tốc độ căn quân phương"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 6,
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
      "vi": "Tính động năng tịnh tiến trung bình và tốc độ căn quân phương của phân tử O₂ ở 27 °C (M = 32 g/mol).",
      "en": "Find the average translational kinetic energy and the rms speed of O₂ molecules at 27 °C (M = 32 g/mol)."
     }
    },
    {
     "ds": [
      {
       "vi": "T = 300 K; Wđ = (3/2)kT = 1,5·1,38·10⁻²³·300 ≈ 6,2·10⁻²¹ J.",
       "en": "T = 300 K; Ek = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 300 ≈ 6.2 × 10⁻²¹ J."
      },
      {
       "vi": "v_rms = √(3·8,31·300/0,032) ≈ 483 m/s.",
       "en": "v_rms = √(3 × 8.31 × 300/0.032) ≈ 483 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Use kilograms per mole for M.",
     "Dùng kg/mol cho M."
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
      "vi": "Câu hỏi: nhiệt độ khí tăng từ 300 K lên 600 K thì tốc độ phân tử thay đổi thế nào? Chatbot: “Tốc độ tỉ lệ với nhiệt độ nên tăng gấp đôi.”",
      "en": "Question: a gas goes from 300 K to 600 K. How does the molecular speed change? A chatbot: “Speed is proportional to temperature, so it doubles.”"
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
        "vi": "Động năng tỉ lệ với T nên v tỉ lệ với √T: tăng √2 ≈ 1,41 lần.",
        "en": "Kinetic energy is proportional to T, so v goes as √T: up √2 ≈ 1.41 times."
       },
       {
        "vi": "Tốc độ không đổi.",
        "en": "The speed stays the same."
       },
       {
        "vi": "Tốc độ giảm.",
        "en": "The speed falls."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: N₂ từ 517 lên 731 m/s.",
       "en": "Simulation: N₂ goes from 517 to 731 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "Energy doubles, speed does not.",
     "Năng lượng gấp đôi, tốc độ thì không."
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
       "vi": "Ở cùng nhiệt độ, phân tử He và O₂ có",
       "en": "At the same temperature, He and O₂ molecules have"
      },
      "chon": [
       {
        "vi": "cùng động năng trung bình, He nhanh hơn.",
        "en": "the same average kinetic energy, with He faster."
       },
       {
        "vi": "cùng tốc độ.",
        "en": "the same speed."
       },
       {
        "vi": "O₂ có động năng lớn hơn.",
        "en": "O₂ has more kinetic energy."
       },
       {
        "vi": "He có động năng lớn hơn.",
        "en": "He has more kinetic energy."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Wđ = (3/2)kT chỉ phụ thuộc T; He nhẹ hơn nên nhanh hơn.",
       "en": "Ek = (3/2)kT depends only on T; He is lighter, so faster."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 12 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 12 practice test with solutions on Góc Lý Tin."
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
    "vi": "Áp suất khí quanh ta",
    "en": "Gas pressure around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lốp xe bơm căng buổi sáng, trưa nắng áp suất tăng vì phân tử khí chuyển động nhanh hơn.",
       "en": "Tyres pumped in the morning reach a higher pressure at noon because the molecules move faster."
      },
      {
       "vi": "Khí heli thoát khỏi khí quyển Trái Đất dễ hơn oxi vì phân tử heli nhanh hơn nhiều.",
       "en": "Helium escapes Earth's atmosphere more easily than oxygen because its molecules are much faster."
      },
      {
       "vi": "Nồi áp suất: nhiệt độ cao làm áp suất hơi tăng, nước sôi ở trên 100 °C.",
       "en": "A pressure cooker: high temperature raises the vapour pressure, so water boils above 100 °C."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên để bình gas mini gần bếp nóng?",
      "en": "Discuss: why shouldn't a small gas canister be kept near a hot stove?"
     }
    }
   ],
   "giang": [
    [
     "Hotter gas pushes harder on the walls.",
     "Khí nóng hơn đẩy thành bình mạnh hơn."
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
        "kinetic theory of gases",
        "thuyết động học phân tử chất khí"
       ],
       [
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "average translational kinetic energy",
        "động năng tịnh tiến trung bình"
       ],
       [
        "Avogadro constant",
        "hằng số Avogadro"
       ],
       [
        "Boltzmann constant",
        "hằng số Boltzmann"
       ],
       [
        "root-mean-square speed",
        "tốc độ căn quân phương"
       ],
       [
        "number density",
        "mật độ phân tử"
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
       "vi": "Viết công thức động năng trung bình của phân tử, đọc bằng tiếng Anh.",
       "en": "Write the average molecular kinetic energy formula and read it in English."
      },
      {
       "vi": "Áp suất khí sinh ra do đâu?",
       "en": "What causes gas pressure?"
      },
      {
       "vi": "T tăng 4 lần thì v_rms tăng mấy lần?",
       "en": "If T rises fourfold, by what factor does v_rms rise?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 2 lần.",
      "en": "Answer to question 3: twice."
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
      "vi": "Bài sau: ôn tập chương Khí lí tưởng. Về nhà làm đề tự luyện Bài 12 trên Góc Lý Tin.",
      "en": "Next lesson: Ideal gases review. At home, do the Lesson 12 practice test on Góc Lý Tin."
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
