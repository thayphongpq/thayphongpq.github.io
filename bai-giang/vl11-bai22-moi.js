/* Bài giảng song ngữ – Bài 22. Cường độ dòng điện – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai22.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: v = I/(nSe), e = 1,6·10⁻¹⁹ C. Đồng, I = 2 A, S = 1 mm²: v ≈ 0,147 mm/s; I = 4 A → 0,294 mm/s; S = 2 mm² → 0,0735 mm/s; nhôm I = 2 A, S = 1 mm² → ≈ 0,208 mm/s. I = 2 A: 2 C/s ≈ 1,25·10¹⁹ electron mỗi giây. AI sai: electron trong dây chạy với tốc độ ánh sáng 3·10⁸ m/s.
   Bài cũ vl11-bai22 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai22-moi",
 "tomTat": "../#/bai/bai-22-cuong-do-dong-dien",
 "tieuDe": {
  "vi": "Bài 22. Cường độ dòng điện (khung Góc Lý Tin)",
  "en": "Lesson 22. Electric current (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 28, tiết 55–56 theo phân phối chương trình",
  "thietBi": {
   "gv": [
    {
     "vi": "Pin, bóng đèn nhỏ, ampe kế (hoặc đồng hồ vạn năng), dây nối, khoá.",
     "en": "A battery, a small bulb, an ammeter (or multimeter), wires and a switch."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 22 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “An ammeter is connected in series” và cách đọc “I equals delta q over delta t”. Lớp khá: Mức 3 – nhóm trình bày bằng tiếng Anh kết quả thí nghiệm Hình 22.1 và cách xây dựng I = Snve. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en và làm trọn Worksheet 22.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 22 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “An ammeter is connected in series” and reading “I equals delta q over delta t” aloud. Stronger classes: Level 3 – groups present the results of the Figure 22.1 experiment and the derivation of I = Snve in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column, and do all of Worksheet 22."
   },
   "nguonTu": "Cả 7 từ (electric current, ammeter, switch, electromagnet, variable resistor, drift speed, number density), nghĩa và câu ví dụ lấy đúng bảng từ vựng Lesson 22 – Electric current, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11). Tài liệu không có phiên âm: cột phiên âm (IPA Anh–Anh) do bài giảng thêm.",
   "tuVung": [
    {
     "tu": "electric current",
     "am": "/ɪˈlektrɪk ˈkʌrənt/",
     "nghia": "cường độ dòng điện",
     "cau": "Electric current is the rate of flow of electric charge through a conductor."
    },
    {
     "tu": "ammeter",
     "am": "/ˈæmiːtə(r)/",
     "nghia": "ampe kế",
     "cau": "An ammeter is connected in series to measure the current in a circuit."
    },
    {
     "tu": "switch",
     "am": "/swɪtʃ/",
     "nghia": "khoá/ công tắc",
     "cau": "The switch opens or closes the circuit to control the flow of current."
    },
    {
     "tu": "electromagnet",
     "am": "/ɪˌlektrəʊˈmæɡnət/",
     "nghia": "nam châm điện",
     "cau": "An electromagnet produces a magnetic field when an electric current flows through it."
    },
    {
     "tu": "variable resistor",
     "am": "/ˈveəriəbl rɪˈzɪstə(r)/",
     "nghia": "biến trở",
     "cau": "A variable resistor is used to change the current in an electric circuit."
    },
    {
     "tu": "drift speed",
     "am": "/drɪft spiːd/",
     "nghia": "tốc độ dịch chuyển có hướng (tốc độ trôi) của hạt mang điện",
     "cau": "The drift speed of charge carriers increases as the electric current increases."
    },
    {
     "tu": "number density",
     "am": "/ˈnʌmbə(r) ˈdensəti/",
     "nghia": "mật độ hạt mang điện",
     "cau": "Number density is the number of charge carriers per unit volume of a conductor."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả thí nghiệm và kết quả",
       "en": "Describing an experiment and its results"
      },
      "mau": [
       "When we move the slider of the variable resistor, the ammeter reading increases.",
       "The larger the current, the brighter the bulb and the more paper clips the electromagnet picks up."
      ]
     },
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, đơn vị",
       "en": "Defining a quantity and its unit"
      },
      "mau": [
       "Electric current is the charge passing through a cross-section of a conductor per unit time.",
       "One coulomb is the charge that passes a cross-section in one second when the current is one ampere."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu chiều, giải thích nguyên nhân",
       "en": "Stating a direction and explaining a cause"
      },
      "mau": [
       "The conventional current flows from the positive terminal to the negative terminal outside the source.",
       "In a metal, free electrons drift in the opposite direction to the current because the electric field pushes them."
      ]
     },
     {
      "chucNang": {
       "vi": "Suy luận, tính toán theo công thức",
       "en": "Reasoning and calculating with a formula"
      },
      "mau": [
       "The number of electrons in a length v delta t is n S v delta t.",
       "If the cross-sectional area is doubled and the current stays the same, the drift speed is halved."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả thí nghiệm Hình 22.1, đọc công thức, giải thích chiều dòng điện, trình bày cách xây dựng I = Snve, đọc thông số mAh của sạc dự phòng, kiểm chứng câu trả lời của AI, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the Figure 22.1 experiment, read formulae aloud, explain the direction of current, present the derivation of I = Snve, read the mAh rating of a power bank, check an AI answer, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Cường độ dòng điện đặc trưng cho tác dụng mạnh, yếu của dòng điện; I = Δq/Δt, ampe, culông; chiều quy ước của dòng điện; I = Snve; tốc độ dịch chuyển có hướng của electron.",
     "en": "Electric current describes how strong the effects of a current are; I = Δq/Δt, the ampere, the coulomb; the conventional direction of current; I = Snve; the drift speed of electrons."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, định nghĩa, giải thích và lập luận trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe, define, explain and reason in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ quan sát thí nghiệm đến khái niệm cường độ dòng điện; xây dựng I = Snve từ mô hình đoạn dây dài vΔt; ước lượng độ lớn (tốc độ trôi rất nhỏ nhưng đèn sáng ngay); kiểm chứng thông tin từ AI bằng công thức.",
     "en": "From observing an experiment to the idea of current; deriving I = Snve from a length vΔt of wire; estimating sizes (a tiny drift speed but the lamp lights at once); checking AI information with a formula."
    },
    "culture": {
     "vi": "Sạc dự phòng, pin điện thoại ghi mAh; cầu chì; tia sét trong cơn dông; điện tâm đồ ở bệnh viện; đơn vị ampe mang tên André-Marie Ampère, culông mang tên Charles-Augustin de Coulomb.",
     "en": "Power banks and phone batteries rated in mAh; fuses; lightning in thunderstorms; ECGs in hospitals; the ampere is named after André-Marie Ampère and the coulomb after Charles-Augustin de Coulomb."
    }
   },
   "phieu": {
    "tomTat": [
     "Electric current is defined as the rate of flow of charge past a point. It is given by the equation: I = Δq/Δt. Unit: the ampere (A); 1 A = 1 C/s.",
     "One coulomb is the charge that passes through a cross-section of a conductor in 1 s when the current is 1 A: 1 C = 1 A·s.",
     "The conventional direction of current is the direction in which positive charges move; in a metal wire it is opposite to the motion of the free electrons.",
     "The equation for calculating electric current in a metal wire is I = Snve, where S is the cross-sectional area, v is the mean drift speed of charge carriers, n is the number density and e is the charge of each carrier."
    ],
    "viDu": {
     "de": "A copper wire has a cross-sectional area of 1.2 × 10⁻⁶ m². The number density of free electrons is 8.5 × 10²⁸ m⁻³, and their drift speed is 2.0 × 10⁻⁴ m s⁻¹. Calculate the electric current in the wire.",
     "buoc": [
      "Step 1 – Known: S = 1.2 × 10⁻⁶ m²; n = 8.5 × 10²⁸ m⁻³; v = 2.0 × 10⁻⁴ m/s; e = 1.6 × 10⁻¹⁹ C. Unknown: I.",
      "Step 2 – Choose the equation: I = nSve (I = nAvq in the official worksheet).",
      "Step 3 – Substitute: I = (8.5 × 10²⁸)(1.2 × 10⁻⁶)(2.0 × 10⁻⁴)(1.6 × 10⁻¹⁹) = 3.26 A ≈ 3.3 A."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Electric current is a measure of",
      "chon": [
       "how strong the effects of a current are.",
       "the speed of light in a wire.",
       "the number of electrons in a wire.",
       "the voltage of a battery."
      ],
      "dung": 0,
      "dap": "A. The larger the current, the stronger its effects (brighter bulb, stronger electromagnet)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "ammeter",
        "ampe kế"
       ],
       [
        "variable resistor",
        "biến trở"
       ],
       [
        "drift speed",
        "tốc độ dịch chuyển có hướng"
       ],
       [
        "number density",
        "mật độ hạt mang điện"
       ]
      ],
      "dap": "1 – ampe kế; 2 – biến trở; 3 – tốc độ dịch chuyển có hướng; 4 – mật độ hạt mang điện."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: An ______ is connected in ______ to measure the current. One ______ is the charge that passes a cross-section in one second when the current is one ampere.",
      "dap": "ammeter; series; coulomb."
     },
     {
      "loai": "dungSai",
      "de": "A copper wire carries a steady current.",
      "y": [
       {
        "en": "The free electrons move in the same direction as the conventional current.",
        "dung": false
       },
       {
        "en": "If the current doubles, the drift speed doubles.",
        "dung": true
       },
       {
        "en": "The drift speed of the electrons is close to the speed of light.",
        "dung": false
       },
       {
        "en": "A charge of 10 C passes a cross-section in 5 s when the current is 2 A.",
        "dung": true
       }
      ],
      "dap": "a False: electrons move opposite to the conventional current. b True: v = I/(Sne). c False: about 10⁻⁴ m/s. d True: Δq = IΔt = 2 × 5 = 10 C."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 22, question 1) A metal wire has a cross-sectional area of 8.0 × 10⁻⁷ m². The number density of free electrons is 6.0 × 10²⁸ m⁻³, and their drift speed is 3.5 × 10⁻⁴ m s⁻¹. Calculate the current in the wire.",
      "dap": "I = nSve = 6.0 × 10²⁸ × 8.0 × 10⁻⁷ × 3.5 × 10⁻⁴ × 1.6 × 10⁻¹⁹ = 2.69 A ≈ 2.7 A."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 22, question 2) A current of 4.0 A flows through a wire of cross-sectional area 1.5 × 10⁻⁶ m². The number density of free electrons is 8.0 × 10²⁸ m⁻³. Calculate the drift speed of the electrons.",
      "dap": "v = I/(nSe) = 4.0/(8.0 × 10²⁸ × 1.5 × 10⁻⁶ × 1.6 × 10⁻¹⁹) = 4.0/(1.92 × 10⁴) = 2.1 × 10⁻⁴ m/s."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 22, question 3) A wire of diameter 0.60 mm carries a current of 2.8 A. The number density of free electrons is 7.5 × 10²⁸ m⁻³. Calculate: a) the cross-sectional area of the wire, b) the drift speed of the electrons, c) the time taken for 5.0 × 10²⁰ electrons to pass through a cross-section of the wire. Take q = 1.6 × 10⁻¹⁹ C.",
      "dap": "a) S = πd²/4 = π(0.60 × 10⁻³)²/4 = 2.83 × 10⁻⁷ m². b) v = I/(nSe) = 2.8/(7.5 × 10²⁸ × 2.83 × 10⁻⁷ × 1.6 × 10⁻¹⁹) = 8.3 × 10⁻⁴ m/s. c) Δq = Ne = 5.0 × 10²⁰ × 1.6 × 10⁻¹⁹ = 80 C; Δt = Δq/I = 80/2.8 = 29 s."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 22, question 4) A cylindrical wire carries a current of 4.0 A. The number density of charge carriers is 9.0 × 10²⁸ m⁻³, and their drift speed is 3.0 × 10⁻⁴ m s⁻¹. Calculate the diameter of the wire. Take the charge on each carrier as 1.6 × 10⁻¹⁹ C.",
      "dap": "S = I/(nve) = 4.0/(9.0 × 10²⁸ × 3.0 × 10⁻⁴ × 1.6 × 10⁻¹⁹) = 9.26 × 10⁻⁷ m²; d = √(4S/π) = 1.09 × 10⁻³ m ≈ 1.1 mm."
     },
     {
      "loai": "giaiThich",
      "de": "(Worksheet 22, question 5) Two wires, X and Y, are made from different metals and carry the same current. The number density of charge carriers in X is twice that in Y. The diameter of X is three times the diameter of Y. Determine the ratio vX/vY. Explain your reasoning.",
      "dap": "The current is the same, so nX SX vX = nY SY vY (e is the same). nX = 2nY; the area depends on the diameter squared, so SX = 9SY. Then vX/vY = (nY SY)/(nX SX) = 1/(2 × 9) = 1/18."
     },
     {
      "loai": "tinh",
      "de": "(Worksheet 22, question 6) A metal wire has a diameter of 1.0 mm and contains 8.0 × 10²⁸ free electrons per cubic metre. It carries a current that increases uniformly from 2.0 A to 6.0 A over a period of 5.0 s. Calculate: a) the initial drift speed, b) the final drift speed, c) the total charge passing through the wire during the 5.0 s, d) the total number of electrons passing through a cross-section during this time. Take q = 1.6 × 10⁻¹⁹ C.",
      "dap": "S = π(0.50 × 10⁻³)² = 7.85 × 10⁻⁷ m²; nSe = 1.01 × 10⁴ A s/m. a) v = 2.0/(1.01 × 10⁴) = 2.0 × 10⁻⁴ m/s. b) v = 6.0/(1.01 × 10⁴) = 6.0 × 10⁻⁴ m/s. c) Δq = area under the I–t graph = (2.0 + 6.0)/2 × 5.0 = 20 C. d) N = 20/(1.6 × 10⁻¹⁹) = 1.25 × 10²⁰."
     }
    ],
    "nguon": "Summary, worked example và câu 1–6 lấy nguyên văn Worksheet 22, Lesson 22 – Electric current, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); tài liệu không kèm đáp án – đáp án do bài giảng tính: 2,7 A; 2,1·10⁻⁴ m/s; 2,83·10⁻⁷ m², 8,3·10⁻⁴ m/s, 29 s; 1,1 mm; 1/18; 2,0·10⁻⁴ m/s, 6,0·10⁻⁴ m/s, 20 C, 1,25·10²⁰. Worked example viết lại theo 3 bước của tài liệu (kết quả 3,26 A giữ như tài liệu). Thêm câu chọn, nối cột, điền khuyết, đúng/sai theo SGK."
   },
   "docCongThuc": [
    [
     "I = Δq/Δt",
     "I equals delta q over delta t",
     "Electric current: the charge passing a cross-section per unit time."
    ],
    [
     "1 C = 1 A·s",
     "one coulomb equals one ampere second",
     "The coulomb: the charge carried by a current of one ampere in one second."
    ],
    [
     "I = Snve",
     "I equals S n v e",
     "The current in a metal wire (the official worksheet writes I = nAvq: “I equals n A v q”)."
    ],
    [
     "v = I/(Sne)",
     "v equals I over S n e",
     "The drift speed of the charge carriers."
    ],
    [
     "10 000 mAh",
     "ten thousand milliampere-hours",
     "The charge a power bank can deliver: 10 A·h = 36 000 C."
    ],
    [
     "n = 8.45 × 10²⁸ m⁻³",
     "n equals eight point four five times ten to the twenty-eight per cubic metre",
     "The number density of free electrons in copper."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Từ thí nghiệm (hoặc tài liệu đa phương tiện), nêu được cường độ dòng điện đặc trưng cho tác dụng mạnh yếu của dòng điện, xác định bằng điện lượng chuyển qua tiết diện thẳng trong một đơn vị thời gian.",
      "en": "From an experiment (or multimedia), states that current describes how strong the effects of a current are and is the charge passing a cross-section per unit time."
     },
     {
      "vi": "Định nghĩa được đơn vị culông; vận dụng được I = Δq/Δt và ý nghĩa thông số mAh.",
      "en": "Defines the coulomb; uses I = Δq/Δt and explains the mAh rating."
     },
     {
      "vi": "Nêu được chiều quy ước của dòng điện; vận dụng được I = Snve.",
      "en": "States the conventional direction of current; uses I = Snve."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electric current, ammeter, switch, electromagnet, variable resistor, drift speed, number density, cross-section, coulomb.",
      "en": "Uses the key words correctly: electric current, ammeter, switch, electromagnet, variable resistor, drift speed, number density, cross-section, coulomb."
     },
     {
      "vi": "Đọc được “I equals delta q over delta t”, “I equals S n v e” và “ten thousand milliampere-hours”.",
      "en": "Reads “I equals delta q over delta t”, “I equals S n v e” and “ten thousand milliampere-hours” aloud."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “An ammeter is connected in … to measure the …”.",
      "en": "Complete: “An ammeter is connected in … to measure the …”."
     },
     {
      "vi": "Dòng điện 3 A chạy qua dây dẫn trong 20 s. Tính điện lượng và số electron qua tiết diện thẳng. (Đáp số: 60 C; 3,75·10²⁰)",
      "en": "A current of 3 A flows in a wire for 20 s. Calculate the charge and the number of electrons through a cross-section. (Answer: 60 C; 3.75 × 10²⁰)"
     },
     {
      "vi": "Trong dây kim loại, electron trôi từ A đến B. Dòng điện có chiều nào? (Đáp số: từ B đến A)",
      "en": "In a metal wire, electrons drift from A to B. What is the direction of the current? (Answer: from B to A)"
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
     "vi": "Gợi tò mò về tốc độ của electron; dự đoán.",
     "en": "Spark curiosity about how fast electrons move; predict."
    },
    "noiDung": {
     "vi": "Video đo dòng điện bằng ampe kế; câu dự đoán.",
     "en": "Ammeter video; prediction question."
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
     "vi": "Đo v khi đổi I, S, chất làm dây.",
     "en": "Measure v while changing I, S and the metal."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-cuong-do-dong-dien; bảng số liệu.",
     "en": "Simulation vl11-cuong-do-dong-dien; data table."
    },
    "sanPham": {
     "vi": "Bảng chất, I, S, v.",
     "en": "A table of metal, I, S, v."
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
     "vi": "Kiểm tra v tỉ lệ thuận với I, nghịch với S; tính v_tính.",
     "en": "Check that v is proportional to I and inversely to S; work out v_calc."
    },
    "noiDung": {
     "vi": "Bảng tính, số mũ khoa học.",
     "en": "Spreadsheet, scientific notation."
    },
    "sanPham": {
     "vi": "Bảng so sánh, kết luận.",
     "en": "Comparison table and conclusion."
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
     "vi": "Kiến thức: cường độ dòng điện",
     "en": "Explain: electric current"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cường độ dòng điện, I = Δq/Δt, I = nSve song ngữ; giải ví dụ.",
     "en": "State current, I = Δq/Δt and I = nSve in both languages; solve an example."
    },
    "noiDung": {
     "vi": "I = Δq/Δt (A = C/s); I = nSve; ampe kế mắc nối tiếp.",
     "en": "I = Δq/Δt (A = C/s); I = nSve; ammeters go in series."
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
     "vi": "Phản biện lời giải AI nhầm tốc độ trôi với tốc độ lan truyền tín hiệu điện.",
     "en": "Question an AI claim that confuses drift speed with signal speed."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào cầu chì, chọn dây điện; củng cố từ vựng.",
     "en": "Practise and apply to fuses and choosing cables; review vocabulary."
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
    "vi": "Chương IV. Dòng điện. Mạch điện",
    "en": "Chapter IV. Electric current. Circuits"
   },
   "tieu": {
    "vi": "Bài 22. Cường độ dòng điện",
    "en": "Lesson 22. Electric current"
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
      "vi": "Đo dòng điện bằng ampe kế → đo tốc độ trôi của electron trong dây đồng, nhôm trên mô phỏng → tự rút ra I = nSve → kiểm chứng, phản biện cùng AI",
      "en": "Measure current with an ammeter → measure electron drift speed in copper and aluminium wires on the simulation → find I = nSve yourself → check and question it with AI"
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
     "Good morning, class. When you flip a switch, the light comes on at once. Do electrons race from the switch to the bulb?",
     "Chào cả lớp. Bật công tắc là đèn sáng ngay. Có phải electron chạy vụt từ công tắc tới bóng đèn?"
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
     "electric current",
     "/ɪˈlektrɪk ˈkʌrənt/",
     "cường độ dòng điện"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-cuong-do-dong-dien (dây đồng n = 8,5·10²⁸ m⁻³ hoặc nhôm n = 6,0·10²⁸ m⁻³; I 0,5–5 A, S 0,5–4 mm²; tốc độ trôi v = I/(nSe)). Bài cũ (vl11-bai22) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** cường độ dòng điện, đơn vị ampe, cách mắc ampe kế.",
       "en": "**Recognise** electric current, the ampere and how to connect an ammeter."
      },
      {
       "vi": "**Đo tốc độ trôi của electron trên mô phỏng** khi đổi I, S, chất làm dây, xử lí bằng bảng tính.",
       "en": "**Measure electron drift speed on the simulation** while changing I, S and the metal, and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức I = Δq/Δt và I = nSve.",
       "en": "**State I = Δq/Δt and I = nSve in Vietnamese and in English**."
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
         "vi": "Xem cách đo bằng ampe kế; dự đoán",
         "en": "Watch how an ammeter is used; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo tốc độ trôi trên mô phỏng",
         "en": "Measure drift speed on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: v theo I, S",
         "en": "Spreadsheet: v against I and S"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Cường độ dòng điện song ngữ",
         "en": "Electric current in two languages"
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
         "vi": "Đề có lời giải trên trang, cầu chì, dây điện",
         "en": "Practice test with solutions on the site, fuses, wiring"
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
         "vi": "1.1.NC1a (PPCT)",
         "en": "1.1.NC1a (school plan)"
        },
        {
         "vi": "Khai thác tư liệu đa phương tiện trực tuyến mô phỏng sự dịch chuyển có hướng của các hạt mang điện trong dây dẫn (slide 16, bài về nhà).",
         "en": "Use online multimedia showing the drift of charge carriers in a wire (slide 16, homework)."
        }
       ],
       [
        {
         "vi": "1.1.NC1b (giáo án)",
         "en": "1.1.NC1b (lesson plan)"
        },
        {
         "vi": "Quan sát video khởi động (tạo bằng AI), tìm thông tin để trả lời câu hỏi trong video (slide 5).",
         "en": "Watch the AI-made warm-up video and find information to answer its question (slide 5)."
        }
       ],
       [
        {
         "vi": "5.3.NC1a (giáo án)",
         "en": "5.3.NC1a (lesson plan)"
        },
        {
         "vi": "Dùng mô phỏng PhET lắp mạch điện ảo giống thí nghiệm Hình 22.1 khi không có dụng cụ (slide 9).",
         "en": "Use PhET to build a virtual circuit like Figure 22.1 when there is no equipment (slide 9)."
        }
       ],
       [
        {
         "vi": "2.1.NC1a (giáo án)",
         "en": "2.1.NC1a (lesson plan)"
        },
        {
         "vi": "Dùng phần mềm trắc nghiệm (Quizizz/màn hình tương tác) để trả lời câu hỏi (slide 17).",
         "en": "Use a quiz app (Quizizz or an interactive screen) to answer questions (slide 17)."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Xem video do GV tạo bằng công cụ AI; kiểm chứng câu trả lời của một “trợ lý AI” bằng I = Snve (slide 16).",
         "en": "Watch a video T made with an AI tool; check an “AI assistant” answer with I = Snve (slide 16)."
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
         "vi": "electric current",
         "en": "electric current"
        },
        {
         "vi": "/ɪˈlektrɪk ˈkʌrənt/",
         "en": "/ɪˈlektrɪk ˈkʌrənt/"
        },
        {
         "vi": "cường độ dòng điện",
         "en": "cường độ dòng điện"
        }
       ],
       [
        {
         "vi": "ammeter",
         "en": "ammeter"
        },
        {
         "vi": "/ˈæmiːtə(r)/",
         "en": "/ˈæmiːtə(r)/"
        },
        {
         "vi": "ampe kế",
         "en": "ampe kế"
        }
       ],
       [
        {
         "vi": "switch",
         "en": "switch"
        },
        {
         "vi": "/swɪtʃ/",
         "en": "/swɪtʃ/"
        },
        {
         "vi": "khoá/ công tắc",
         "en": "khoá/ công tắc"
        }
       ],
       [
        {
         "vi": "electromagnet",
         "en": "electromagnet"
        },
        {
         "vi": "/ɪˌlektrəʊˈmæɡnət/",
         "en": "/ɪˌlektrəʊˈmæɡnət/"
        },
        {
         "vi": "nam châm điện",
         "en": "nam châm điện"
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
         "vi": "drift speed",
         "en": "drift speed"
        },
        {
         "vi": "/drɪft spiːd/",
         "en": "/drɪft spiːd/"
        },
        {
         "vi": "tốc độ dịch chuyển có hướng (tốc độ trôi) của hạt mang điện",
         "en": "tốc độ dịch chuyển có hướng (tốc độ trôi) của hạt mang điện"
        }
       ],
       [
        {
         "vi": "number density",
         "en": "number density"
        },
        {
         "vi": "/ˈnʌmbə(r) ˈdensəti/",
         "en": "/ˈnʌmbə(r) ˈdensəti/"
        },
        {
         "vi": "mật độ hạt mang điện",
         "en": "mật độ hạt mang điện"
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
     "electric current",
     "/ɪˈlektrɪk ˈkʌrənt/",
     "cường độ dòng điện"
    ],
    [
     "ammeter",
     "/ˈæmiːtə(r)/",
     "ampe kế"
    ],
    [
     "switch",
     "/swɪtʃ/",
     "khoá/ công tắc"
    ],
    [
     "electromagnet",
     "/ɪˌlektrəʊˈmæɡnət/",
     "nam châm điện"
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
    "vi": "Thí nghiệm thật: đo dòng điện bằng ampe kế",
    "en": "Real experiment: measuring current with an ammeter"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo dòng điện bằng ampe kế (Physics Rox)",
       "en": "Ammeters and voltmeters in series and parallel circuits (Physics Rox)"
      },
      "yt": "iXxlM9pS_lw",
      "nguon": "YouTube – kênh Physics Rox by Ms Hoo, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Ampe kế được mắc vào mạch có bóng đèn ở nhiều vị trí khác nhau.",
        "en": "An ammeter is placed at different points in a circuit with bulbs."
       },
       {
        "vi": "So số chỉ ampe kế ở các vị trí trong mạch nối tiếp.",
        "en": "Compare the readings at different points of a series circuit."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ampe kế phải được mắc",
       "en": "An ammeter must be connected"
      },
      "chon": [
       {
        "vi": "nối tiếp với đoạn mạch cần đo.",
        "en": "in series with the part being measured."
       },
       {
        "vi": "song song với bóng đèn.",
        "en": "in parallel with the bulb."
       },
       {
        "vi": "trực tiếp vào hai cực pin.",
        "en": "straight across the battery."
       },
       {
        "vi": "ở đâu cũng được.",
        "en": "anywhere at all."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mọi điện tích đi qua đoạn mạch đều phải đi qua ampe kế.",
       "en": "All the charge passing through that part must pass through the ammeter."
      }
     }
    }
   ],
   "giang": [
    [
     "Connect the ammeter in series.",
     "Mắc ampe kế nối tiếp."
    ]
   ],
   "meo": "Làm thật: không mắc ampe kế thẳng vào hai cực pin vì có thể hỏng."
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
      "vi": "Khi đèn đang sáng, electron trong dây đồng dịch chuyển với tốc độ cỡ",
      "en": "When a lamp is on, electrons in the copper wire drift at about"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 300 000 km/s.",
       "en": "A. 300,000 km/s."
      },
      {
       "vi": "B. vài mét mỗi giây.",
       "en": "B. a few metres per second."
      },
      {
       "vi": "C. dưới 1 mm/s.",
       "en": "C. less than 1 mm/s."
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
    "vi": "Đo trên mô phỏng",
    "en": "Measure on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Cường độ dòng điện – tốc độ trôi (mô phỏng của Góc Lý Tin)",
       "en": "Electric current – drift speed (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-cuong-do-dong-dien.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; dây đồng, I = 2 A, S = 1 mm² cho v ≈ 0,147 mm/s",
      "ds": [
       {
        "vi": "Chọn dây đồng, S = 1 mm². Đổi I = 1; 2; 4 A, ghi tốc độ trôi v.",
        "en": "Choose copper, S = 1 mm². Try I = 1, 2, 4 A; record the drift speed v."
       },
       {
        "vi": "Giữ I = 2 A, đổi S = 2 mm²: v thay đổi thế nào?",
        "en": "Keep I = 2 A and set S = 2 mm²: how does v change?"
       },
       {
        "vi": "Chuyển sang dây nhôm với I = 2 A, S = 1 mm².",
        "en": "Switch to aluminium with I = 2 A, S = 1 mm²."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The electrons drift very slowly.",
     "Electron trôi rất chậm."
    ]
   ],
   "lenh": [
    [
     "How does the drift speed depend on the current?",
     "Tốc độ trôi phụ thuộc cường độ dòng điện thế nào?"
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
        "vi": "Chất",
        "en": "Metal"
       },
       {
        "vi": "I (A)",
        "en": "I (A)"
       },
       {
        "vi": "S (mm²)",
        "en": "S (mm²)"
       },
       {
        "vi": "v (mm/s)",
        "en": "v (mm/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đồng",
         "en": "Copper"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,147",
         "en": "0.147"
        }
       ],
       [
        {
         "vi": "Đồng",
         "en": "Copper"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,294",
         "en": "0.294"
        }
       ],
       [
        {
         "vi": "Đồng",
         "en": "Copper"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "0,074",
         "en": "0.074"
        }
       ],
       [
        {
         "vi": "Nhôm",
         "en": "Aluminium"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,208",
         "en": "0.208"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Doubling the current doubles the drift speed.",
     "Gấp đôi dòng điện thì tốc độ trôi gấp đôi."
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
    "vi": "Kiểm tra công thức bằng bảng tính",
    "en": "Check the formula in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột v_tính = I/(n*S*1E-6*1,6E-19)*1000 (mm/s), với n = 8,5E28 cho đồng, 6E28 cho nhôm.",
       "en": "Column v_calc = I/(n*S*1E-6*1.6E-19)*1000 (mm/s), with n = 8.5E28 for copper, 6E28 for aluminium."
      },
      {
       "vi": "So v đo được với v_tính.",
       "en": "Compare measured v with v_calc."
      },
      {
       "vi": "Tính thời gian electron trôi hết 1 m dây đồng khi I = 2 A, S = 1 mm².",
       "en": "Work out how long an electron takes to drift 1 m of copper wire at I = 2 A, S = 1 mm²."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: v = v_tính; trôi 1 m mất khoảng 6800 s, gần 2 giờ.",
      "en": "Sample result: v = v_calc; drifting 1 m takes about 6800 s, nearly 2 hours."
     }
    }
   ],
   "giang": [
    [
     "An electron takes almost two hours to drift one metre.",
     "Electron trôi 1 m mất gần hai giờ."
    ]
   ],
   "meo": "Năng lực số: nhập số mũ 8,5E28, đổi đơn vị trong công thức."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Cường độ dòng điện",
    "en": "Electric current"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Cường độ dòng điện cho biết mức độ mạnh yếu của dòng điện: I = Δq/Δt. Đơn vị ampe: 1 A = 1 C/s. Đo bằng ampe kế mắc nối tiếp.",
       "en": "Current tells how strong the flow of charge is: I = Δq/Δt. Unit: the ampere, 1 A = 1 C/s. Measured with an ammeter in series."
      },
      {
       "vi": "Trong dây kim loại: I = nSve (n: mật độ electron, S: tiết diện, v: tốc độ trôi, e: điện tích nguyên tố).",
       "en": "In a metal wire: I = nSve (n: electron density, S: cross-section, v: drift speed, e: elementary charge)."
      },
      {
       "vi": "Tốc độ trôi rất nhỏ (dưới 1 mm/s), nhưng điện trường lan truyền gần bằng tốc độ ánh sáng nên đèn sáng ngay khi bật công tắc.",
       "en": "Drift speed is tiny (under 1 mm/s), but the electric field spreads at nearly the speed of light, so the lamp lights at once."
      }
     ]
    }
   ],
   "giang": [
    [
     "The signal travels fast, but the electrons drift slowly.",
     "Tín hiệu lan nhanh, nhưng electron trôi chậm."
    ]
   ],
   "lenh": [
    [
     "Explain why the lamp lights at once.",
     "Giải thích vì sao đèn sáng ngay."
    ]
   ],
   "tu": [
    [
     "drift speed",
     "/drɪft spiːd/",
     "tốc độ trôi"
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
      "vi": "Dòng điện 2 A chạy qua dây dẫn trong 1 phút. Tính điện lượng và số electron đi qua tiết diện dây.",
      "en": "A current of 2 A flows for 1 minute. Find the charge and the number of electrons passing a cross-section."
     }
    },
    {
     "ds": [
      {
       "vi": "Δq = IΔt = 2·60 = 120 C.",
       "en": "Δq = IΔt = 2 × 60 = 120 C."
      },
      {
       "vi": "N = Δq/e = 120/(1,6·10⁻¹⁹) = 7,5·10²⁰ electron.",
       "en": "N = Δq/e = 120/(1.6 × 10⁻¹⁹) = 7.5 × 10²⁰ electrons."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Change minutes to seconds first.",
     "Đổi phút ra giây trước."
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
      "vi": "Câu hỏi: vì sao đèn sáng ngay khi bật công tắc? Chatbot: “Vì electron trong dây chạy với tốc độ ánh sáng, 3·10⁸ m/s, nên tới đèn ngay lập tức.”",
      "en": "Question: why does the lamp light as soon as you flip the switch? A chatbot: “Because electrons in the wire move at the speed of light, 3 × 10⁸ m/s, so they reach the lamp instantly.”"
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
        "vi": "Electron chỉ trôi dưới 1 mm/s; cái lan nhanh là điện trường, làm mọi electron trong mạch cùng chuyển động gần như ngay lập tức.",
        "en": "Electrons drift under 1 mm/s; what spreads fast is the electric field, which sets all the electrons moving almost at once."
       },
       {
        "vi": "Electron chạy nhanh hơn ánh sáng.",
        "en": "Electrons move faster than light."
       },
       {
        "vi": "Đèn không sáng ngay.",
        "en": "The lamp does not light at once."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: dây đồng, 2 A, 1 mm² cho v ≈ 0,15 mm/s.",
       "en": "Simulation: copper, 2 A, 1 mm² gives v ≈ 0.15 mm/s."
      }
     }
    }
   ],
   "giang": [
    [
     "Think of a pipe already full of water.",
     "Hãy nghĩ tới ống nước đã đầy sẵn."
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
       "vi": "Trong 10 s có điện lượng 5 C đi qua tiết diện dây. Cường độ dòng điện là",
       "en": "5 C passes a cross-section in 10 s. The current is"
      },
      "chon": [
       {
        "vi": "0,5 A.",
        "en": "0.5 A."
       },
       {
        "vi": "50 A.",
        "en": "50 A."
       },
       {
        "vi": "2 A.",
        "en": "2 A."
       },
       {
        "vi": "15 A.",
        "en": "15 A."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "I = Δq/Δt = 5/10 = 0,5 A.",
       "en": "I = Δq/Δt = 5/10 = 0.5 A."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 22 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 22 practice test with solutions on Góc Lý Tin."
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
    "vi": "Dòng điện trong nhà",
    "en": "Current at home"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dây điện cho bếp điện, máy nước nóng phải có tiết diện lớn hơn dây cho đèn, vì dòng điện lớn hơn nhiều.",
       "en": "Cables for cookers and water heaters must be thicker than lighting cables because the current is much larger."
      },
      {
       "vi": "Cầu chì, aptomat ngắt mạch khi dòng điện vượt mức cho phép.",
       "en": "Fuses and circuit breakers cut the circuit when the current is too large."
      },
      {
       "vi": "Ampe kìm đo dòng điện mà không cần cắt dây.",
       "en": "A clamp meter measures current without cutting the wire."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không nên cắm quá nhiều thiết bị vào một ổ cắm kéo dài?",
      "en": "Discuss: why shouldn't you plug too many appliances into one extension lead?"
     }
    }
   ],
   "giang": [
    [
     "Thicker wires carry larger currents safely.",
     "Dây to hơn dẫn dòng lớn an toàn hơn."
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
        "electric current",
        "cường độ dòng điện"
       ],
       [
        "ammeter",
        "ampe kế"
       ],
       [
        "switch",
        "khoá/ công tắc"
       ],
       [
        "electromagnet",
        "nam châm điện"
       ],
       [
        "variable resistor",
        "biến trở"
       ],
       [
        "drift speed",
        "tốc độ dịch chuyển có hướng (tốc độ trôi) của hạt mang điện"
       ],
       [
        "number density",
        "mật độ hạt mang điện"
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
       "vi": "Viết công thức cường độ dòng điện, đọc bằng tiếng Anh.",
       "en": "Write the formula for current and read it in English."
      },
      {
       "vi": "Ampe kế mắc thế nào trong mạch?",
       "en": "How is an ammeter connected?"
      },
      {
       "vi": "I = 0,2 A trong 5 s. Tính điện lượng.",
       "en": "I = 0.2 A for 5 s. Find the charge."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: Δq = 1 C.",
      "en": "Answer to question 3: Δq = 1 C."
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
      "vi": "Bài sau: điện trở, định luật Ohm. Về nhà làm đề tự luyện Bài 22 trên Góc Lý Tin.",
      "en": "Next lesson: resistance and Ohm's law. At home, do the Lesson 22 practice test on Góc Lý Tin."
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
