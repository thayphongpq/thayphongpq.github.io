/* Bài giảng song ngữ – Bài 21. Cấu trúc hạt nhân – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai21.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: R = 1,2·A^(1/3) fm. ⁴He: Z = 2, N = 2, R ≈ 1,90 fm; ¹²C: 2,75 fm; ¹⁶O: 3,02 fm; ⁵⁶Fe: Z = 26, N = 30, R ≈ 4,59 fm; ²³⁸U: Z = 92, N = 146, R ≈ 7,44 fm. ρ ≈ u/(4πR₀³/3) ≈ 2,3·10¹⁷ kg/m³, như nhau với mọi hạt nhân. AI sai: ²³⁸U có A lớn gấp 60 lần ⁴He nên bán kính lớn gấp 60 lần (đúng ≈ 3,9 lần).
   Bài cũ vl12-bai21 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai21-moi",
 "tomTat": "../#/bai/bai-21-cau-truc-hat-nhan",
 "tieuDe": {
  "vi": "Bài 21. Cấu trúc hạt nhân (khung Góc Lý Tin)",
  "en": "Lesson 21. The structure of the nucleus (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 28 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một hạt tiêu hoặc hạt cát đặt giữa sân trường để hình dung tỉ lệ hạt nhân – nguyên tử.",
     "en": "A peppercorn or a grain of sand in the middle of the schoolyard to picture the nucleus-to-atom scale."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương Project 6 “Nuclear Power for Vietnam – A Structured Debate” (tranh biện có cấu trúc, 1 tuần); bài này cung cấp từ vựng nền (nucleus, isotope, nucleon number) cho phần chuẩn bị lập luận. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project, Project 6 “Nuclear Power for Vietnam – A Structured Debate” (one week); this lesson gives the basic vocabulary (nucleus, isotope, nucleon number) for preparing the arguments. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.21, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "nucleus",
     "am": "/ˈnjuːkliəs/",
     "nghia": "hạt nhân",
     "cau": "Thomson's “plum pudding” model was replaced by Rutherford's planetary model, in which the atom has a tiny, dense central nucleus."
    },
    {
     "tu": "planetary model",
     "am": "/ˈplænətri ˈmɒdl/",
     "nghia": "mô hình hành tinh",
     "cau": "In the planetary model of the atom, electrons orbit a dense, positively charged centre."
    },
    {
     "tu": "proton number",
     "am": "/ˈprəʊtɒn ˈnʌmbə(r)/",
     "nghia": "số proton (số hiệu nguyên tử / nguyên tử số)",
     "cau": "We must clearly distinguish between the nucleon number and the proton number of an element."
    },
    {
     "tu": "nucleon number",
     "am": "/ˈnjuːkliɒn ˈnʌmbə(r)/",
     "nghia": "số nucleon (số khối)",
     "cau": "The nucleon number is the total number of protons and neutrons inside the nucleus."
    },
    {
     "tu": "unified atomic mass unit",
     "am": "/ˈjuːnɪfaɪd əˈtɒmɪk mæs ˈjuːnɪt/",
     "nghia": "đơn vị khối lượng nguyên tử",
     "cau": "To make calculations easier, scientists use the unified atomic mass unit (u) as a standard unit of mass."
    },
    {
     "tu": "isotope",
     "am": "/ˈaɪsətəʊp/",
     "nghia": "đồng vị",
     "cau": "Isotopes are forms of the same element with different numbers of neutrons."
    },
    {
     "tu": "nuclear radius",
     "am": "/ˈnjuːkliə(r) ˈreɪdiəs/",
     "nghia": "bán kính hạt nhân",
     "cau": "The nuclear radius can be estimated using an empirical formula that depends on the nucleon number."
    },
    {
     "tu": "fluorescent screen",
     "am": "/flɔːˈresnt skriːn/",
     "nghia": "màn huỳnh quang",
     "cau": "A microscope was used to observe the flashes of light produced when scattered particles hit the fluorescent screen."
    },
    {
     "tu": "orbit",
     "am": "/ˈɔːbɪt/",
     "nghia": "quỹ đạo",
     "cau": "Rutherford's model suggested that electrons orbit the central nucleus."
    },
    {
     "tu": "fundamental particle",
     "am": "/ˌfʌndəˈmentl ˈpɑːtɪkl/",
     "nghia": "hạt cơ bản",
     "cau": "While electrons are fundamental particles, protons and neutrons are not."
    },
    {
     "tu": "quark",
     "am": "/kwɑːk/",
     "nghia": "hạt quark",
     "cau": "A quark is a fundamental particle that combines with other quarks to form heavier particles such as protons and neutrons."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu tạo",
       "en": "Describing structure"
      },
      "mau": [
       "A nucleus is made of protons and neutrons, which are called nucleons.",
       "The gold-197 nucleus contains 79 protons and 118 neutrons."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả thí nghiệm và rút ra kết luận",
       "en": "Describing an experiment and drawing a conclusion"
      },
      "mau": [
       "Most alpha particles went straight through the foil, so the atom is mostly empty space.",
       "A few particles bounced back, which shows that the nucleus is tiny, dense and positive."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh (đồng vị)",
       "en": "Comparing (isotopes)"
      },
      "mau": [
       "Deuterium and tritium have the same proton number but different numbers of neutrons.",
       "Uranium-238 has three more neutrons than uranium-235."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The nuclear radius is about … times ten to the minus fifteen metres.",
       "The mass is … unified atomic mass units, or … kilograms."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi trả lời Hoạt động tr.92, đọc kí hiệu hạt nhân (“uranium two three five”), nhận xét hình nguyên tử, nêu ứng dụng của một đồng vị, ghép thẻ từ vựng và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they answer Activity p.92, read nuclear symbols (“uranium two three five”), comment on atom pictures, give a use of an isotope, match the word cards and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Thí nghiệm tán xạ hạt α và mô hình hành tinh; hạt nhân rất nhỏ (10⁻¹⁵ – 10⁻¹⁴ m), R = 1,2·10⁻¹⁵·A^(1/3) m; nucleon, kí hiệu ᴬ_Z X, N = A − Z; 1 u ≈ 1,66054·10⁻²⁷ kg; đồng vị.",
     "en": "Alpha-particle scattering and the planetary model; the tiny nucleus (10⁻¹⁵ – 10⁻¹⁴ m), R = 1.2 × 10⁻¹⁵ × A^(1/3) m; nucleons, the symbol ᴬ_Z X, N = A − Z; 1 u ≈ 1.66054 × 10⁻²⁷ kg; isotopes."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả cấu tạo hạt nhân, mô tả thí nghiệm, so sánh đồng vị và nêu kết quả có đơn vị; đọc đúng kí hiệu hạt nhân và lũy thừa của 10.",
     "en": "Use the key words and the sentence frames in b) to describe the nucleus, describe the experiment, compare isotopes and give results with units; read nuclear symbols and powers of ten correctly."
    },
    "cognition": {
     "vi": "Suy luận từ số liệu tán xạ (rất ít hạt bật ngược) ra kích thước và điện tích của hạt nhân; so sánh hai mô hình nguyên tử; ước lượng bậc độ lớn; đánh giá hình ảnh đa phương tiện; thiết kế và kiểm thử quy tắc nhận diện đồng vị.",
     "en": "Reason from scattering data (very few particles bounce back) to the size and charge of the nucleus; compare two atomic models; estimate orders of magnitude; judge multimedia pictures; design and test an isotope-identification rule."
    },
    "culture": {
     "vi": "Lịch sử khoa học (Thomson, Rutherford) – mô hình thay đổi khi có bằng chứng mới; ứng dụng đồng vị trong đời sống (định tuổi bằng ¹⁴C, nhiên liệu ²³⁵U); điện hạt nhân ở Việt Nam (dự án cuối chương).",
     "en": "The history of science (Thomson, Rutherford) – models change when new evidence appears; uses of isotopes (carbon-14 dating, uranium-235 fuel); nuclear power in Viet Nam (the end-of-chapter project)."
    }
   },
   "phieu": {
    "tomTat": [
     "A nucleus is written as ᴬ_Z X, where A is the nucleon number (mass number), Z is the proton number (atomic number) and X is the chemical symbol. The number of neutrons is N = A − Z.",
     "Isotopes are forms of the same element with the same proton number Z but different numbers of neutrons, so they have different nucleon numbers A.",
     "Nucleons are closely packed. The nuclear radius depends on the nucleon number: R ≈ 1.2 × 10⁻¹⁵ × A^(1/3) m."
    ],
    "viDu": {
     "de": "An iron nucleus is represented by the symbol ⁵⁶₂₆Fe. (a) Find the numbers of protons and neutrons in this nucleus. (b) Calculate the estimated radius of this nucleus in metres.",
     "buoc": [
      "Step 1 – Identify the known values from ᴬ_Z X: Z = 26 (26 protons), A = 56.",
      "Step 2 – Write the formulas: N = A − Z and R = 1.2 × 10⁻¹⁵ × A^(1/3) m.",
      "Step 3 – Substitute and conclude: N = 56 − 26 = 30 neutrons; R = 1.2 × 10⁻¹⁵ × 56^(1/3) ≈ 1.2 × 10⁻¹⁵ × 3.826 ≈ 4.59 × 10⁻¹⁵ m."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of these particles is NOT a fundamental particle?",
      "chon": [
       "The electron.",
       "A quark.",
       "The proton.",
       "All of them are fundamental particles."
      ],
      "dung": 2,
      "dap": "C. The proton is made of quarks, so it is not a fundamental particle. Electrons and quarks are fundamental particles."
     },
     {
      "loai": "dungSai",
      "de": "Consider the two uranium nuclei ²³⁵₉₂U and ²³⁸₉₂U.",
      "y": [
       {
        "en": "They have the same proton number, so they are isotopes.",
        "dung": true
       },
       {
        "en": "The uranium-238 nucleus contains 146 neutrons.",
        "dung": true
       },
       {
        "en": "They have different chemical properties because they have different numbers of neutrons.",
        "dung": false
       },
       {
        "en": "The uranium-238 nucleus has a slightly larger radius than the uranium-235 nucleus.",
        "dung": true
       }
      ],
      "dap": "a True: Z = 92 for both. b True: N = 238 − 92 = 146. c False: isotopes have the same chemical properties; they differ in mass and stability. d True: R ∝ A^(1/3), and (238/235)^(1/3) ≈ 1.004, so it is only about 0.4% larger."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "nucleon number",
        "số nucleon (số khối)"
       ],
       [
        "proton number",
        "số proton (số hiệu nguyên tử)"
       ],
       [
        "isotope",
        "đồng vị"
       ],
       [
        "fluorescent screen",
        "màn huỳnh quang"
       ]
      ],
      "dap": "1 – số nucleon (số khối); 2 – số proton (số hiệu nguyên tử); 3 – đồng vị; 4 – màn huỳnh quang."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In the symbol ᴬ_Z X, A is the ______ number and Z is the ______ number. Nuclei of the same element with different numbers of neutrons are called ______.",
      "dap": "nucleon (mass); proton (atomic); isotopes."
     },
     {
      "loai": "tinh",
      "de": "A neutral atom of gold is represented by ¹⁹⁷₇₉Au. State the numbers of protons, neutrons and orbiting electrons in this atom.",
      "dap": "Protons: Z = 79. Neutrons: N = A − Z = 197 − 79 = 118. Electrons: the atom is neutral, so it has 79 electrons."
     },
     {
      "loai": "giaiThich",
      "de": "Hydrogen has three main isotopes: hydrogen ¹₁H, deuterium ²₁H and tritium ³₁H. Describe the similarities and differences in the composition of their nuclei.",
      "dap": "Similarity: each nucleus has one proton (Z = 1), so they are the same element with the same chemical properties. Difference: they have 0, 1 and 2 neutrons, so their nucleon numbers are 1, 2 and 3 and their masses are different."
     },
     {
      "loai": "tinh",
      "de": "The unified atomic mass unit is u ≈ 1.66054 × 10⁻²⁷ kg. A carbon-12 nucleus contains 12 nucleons. Estimate its total mass in kilograms, taking the mass of each nucleon as about 1 u.",
      "dap": "m ≈ 12 u = 12 × 1.66054 × 10⁻²⁷ ≈ 1.99 × 10⁻²⁶ kg. (Exactly 12 u is the mass of a whole carbon-12 atom; the nucleus is lighter by the mass of 6 electrons, about 5.5 × 10⁻³⁰ kg, which is negligible here.)"
     },
     {
      "loai": "giaiThich",
      "de": "In the alpha-particle scattering experiment, most alpha particles passed straight through the gold foil with little or no deflection, while only about 1 in 10⁴ particles was deflected by more than 90°. Explain how these two observations led Rutherford to his conclusions about the structure of the atom.",
      "dap": "Most particles went straight through, so the atom is mostly empty space. A very small number bounced back strongly, so they met a very small region where the positive charge and almost all the mass are concentrated: the nucleus. Because so few particles hit it, the nucleus must be tiny compared with the atom (about 10⁻¹⁵ – 10⁻¹⁴ m compared with 10⁻¹⁰ m)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 21 (Lesson 12.21), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ ví dụ mẫu sắt-56 và 4 câu hỏi của tài liệu (đã kiểm tra đáp số: 30 neutron, 4,59·10⁻¹⁵ m; vàng 79 p – 118 n – 79 e; 1,99·10⁻²⁶ kg – không phải sửa số liệu); câu carbon-12 thêm ghi chú: 12 u là khối lượng cả nguyên tử, hạt nhân nhẹ hơn khối lượng 6 electron (không đáng kể); thêm câu chọn đáp án, đúng/sai, nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "ᴬ_Z X (²³⁵₉₂U)",
     "uranium two three five, with ninety-two protons / uranium-235",
     "A nucleus with nucleon number A and proton number Z."
    ],
    [
     "N = A − Z",
     "N equals A minus Z",
     "The number of neutrons equals the nucleon number minus the proton number."
    ],
    [
     "R = 1.2 × 10⁻¹⁵ × A^(1/3) m",
     "R equals one point two times ten to the minus fifteen, times A to the power of one third, metres",
     "The nuclear radius increases with the cube root of the nucleon number."
    ],
    [
     "1 u ≈ 1.66054 × 10⁻²⁷ kg",
     "one unified atomic mass unit is approximately one point six six oh five four times ten to the minus twenty-seven kilograms",
     "The standard unit of mass for atoms and nuclei."
    ],
    [
     "q = +Ze",
     "q equals plus Z e",
     "The charge of a nucleus is Z times the elementary charge."
    ],
    [
     "10⁻¹⁵ m",
     "ten to the minus fifteen metres",
     "The order of magnitude of a nuclear radius (an atom is about 10⁻¹⁰ m)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích đúng hai kết quả của thí nghiệm tán xạ hạt α và rút ra kết luận về hạt nhân (rất nhỏ, mang điện dương, chứa gần hết khối lượng).",
      "en": "Explains the two results of alpha scattering correctly and draws the conclusions about the nucleus (tiny, positive, holding almost all the mass)."
     },
     {
      "vi": "Đọc, viết đúng kí hiệu ᴬ_Z X; tính đúng số proton, neutron, electron và bán kính hạt nhân.",
      "en": "Reads and writes ᴬ_Z X correctly and calculates the numbers of protons, neutrons and electrons and the nuclear radius correctly."
     },
     {
      "vi": "Nêu đúng khái niệm đồng vị và giải thích được một ứng dụng của đồng vị.",
      "en": "States what isotopes are and explains one use of an isotope."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: nucleus, nucleon number, proton number, isotope, planetary model.",
      "en": "Uses the key words correctly: nucleus, nucleon number, proton number, isotope, planetary model."
     },
     {
      "vi": "Đọc đúng kí hiệu hạt nhân (“uranium two three five”), “ten to the minus fifteen metres”; mô tả thí nghiệm theo mẫu câu “…, so …”.",
      "en": "Reads nuclear symbols (“uranium two three five”) and “ten to the minus fifteen metres” correctly, and describes the experiment with the frame “…, so …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hạt nhân ¹⁴₆C có bao nhiêu proton, bao nhiêu neutron? (Đáp số: 6 proton, 8 neutron)",
      "en": "How many protons and neutrons are there in a ¹⁴₆C nucleus? (Answer: 6 protons, 8 neutrons)"
     },
     {
      "vi": "Viết một câu tiếng Anh giải thích vì sao hầu hết hạt α đi thẳng qua lá vàng.",
      "en": "Write one English sentence explaining why most alpha particles pass straight through the gold foil."
     },
     {
      "vi": "Cho nghĩa của: isotope, nucleon number, proton number.",
      "en": "Give the meaning of: isotope, nucleon number, proton number."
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
     "vi": "Gợi tò mò về kích thước hạt nhân; dự đoán.",
     "en": "Spark curiosity about the size of the nucleus; predict."
    },
    "noiDung": {
     "vi": "Video thí nghiệm lá vàng; câu dự đoán.",
     "en": "Gold-foil video; prediction question."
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
     "vi": "Đọc Z, N, A, R, ρ của các hạt nhân.",
     "en": "Read Z, N, A, R and ρ for several nuclei."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-cau-truc-hat-nhan; bảng số liệu.",
     "en": "Simulation vl12-cau-truc-hat-nhan; data table."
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
     "vi": "Vẽ R theo A^(1/3), tìm R₀; nhận xét ρ.",
     "en": "Plot R against A^(1/3), find R₀; comment on ρ."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm lũy thừa, đường xu hướng.",
     "en": "Spreadsheet, power function, trendline."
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
     "vi": "Kiến thức: cấu trúc hạt nhân",
     "en": "Explain: the structure of the nucleus"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu mô hình hạt nhân, kí hiệu, đồng vị song ngữ.",
     "en": "State the nuclear model, notation and isotopes in both languages."
    },
    "noiDung": {
     "vi": "Kí hiệu ᴬ_Z X; A = Z + N; đồng vị: cùng Z khác N; R = R₀A^(1/3).",
     "en": "Notation ᴬ_Z X; A = Z + N; isotopes: same Z, different N; R = R₀A^(1/3)."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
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
     "vi": "Phản biện lời giải AI cho R tỉ lệ với A.",
     "en": "Question an AI claim that R is proportional to A."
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
     "vi": "Luyện tập, vận dụng vào đồng vị y tế, định tuổi cacbon; củng cố từ vựng.",
     "en": "Practise and apply to medical isotopes and carbon dating; review vocabulary."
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
    "vi": "Chương IV. Vật lí hạt nhân",
    "en": "Chapter IV. Nuclear physics"
   },
   "tieu": {
    "vi": "Bài 21. Cấu trúc hạt nhân",
    "en": "Lesson 21. The structure of the nucleus"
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
      "vi": "Thí nghiệm lá vàng dựng lại → đọc Z, N, A, bán kính hạt nhân trên mô phỏng → tự rút ra R = R₀A^(1/3) và mật độ hạt nhân không đổi → kiểm chứng, phản biện cùng AI",
      "en": "A re-creation of the gold-foil experiment → read Z, N, A and nuclear radius on the simulation → find R = R₀A^(1/3) and constant nuclear density yourself → check and question it with AI"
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
     "Good morning, class. If an atom were the size of a football stadium, how big would its nucleus be?",
     "Chào cả lớp. Nếu nguyên tử to bằng sân vận động thì hạt nhân to cỡ nào?"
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
     "nucleus",
     "/ˈnjuːkliəs/",
     "hạt nhân"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-cau-truc-hat-nhan (chọn hạt nhân từ ¹H đến ²³⁸U; hiện Z, N, A, R = R₀A^(1/3) với R₀ = 1,2 fm, mật độ ρ; 1 u = 1,66·10⁻²⁷ kg). Bài cũ (vl12-bai21) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** mô hình nguyên tử có hạt nhân, thành phần proton và neutron, số Z, N, A, đồng vị.",
       "en": "**Recognise** the nuclear model of the atom, protons and neutrons, Z, N, A and isotopes."
      },
      {
       "vi": "**Đọc Z, N, A, bán kính hạt nhân trên mô phỏng**, dùng bảng tính kiểm tra R theo A.",
       "en": "**Read Z, N, A and nuclear radius on the simulation** and use a spreadsheet to check R against A."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** kí hiệu hạt nhân, khái niệm đồng vị, kích thước hạt nhân.",
       "en": "**State nuclear notation, isotopes and nuclear size in Vietnamese and in English**."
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
         "vi": "Xem thí nghiệm lá vàng; dự đoán",
         "en": "Watch the gold-foil experiment; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc Z, N, A, R trên mô phỏng",
         "en": "Read Z, N, A, R on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: R theo A",
         "en": "Spreadsheet: R against A"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Cấu trúc hạt nhân song ngữ",
         "en": "Nuclear structure in two languages"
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
         "vi": "Đề có lời giải trên trang, đồng vị y tế, định tuổi",
         "en": "Practice test with solutions on the site, medical isotopes, dating"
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
         "vi": "Tìm kiếm mô phỏng 3D về thí nghiệm tán xạ hạt α để hình dung kích thước hạt nhân.",
         "en": "Search for 3D simulations of alpha scattering to picture the size of the nucleus."
        }
       ],
       [
        {
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu từ tài liệu đa phương tiện: hình ảnh mô hình nguyên tử nào đúng, chỗ nào không theo tỉ lệ.",
         "en": "Judge information from multimedia sources: which atom pictures are correct, and which are not to scale."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo nội dung số (slide) biểu diễn kí hiệu hạt nhân và các nucleon một cách trực quan.",
         "en": "Make digital content (slides) that shows nuclear symbols and nucleons clearly."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng phần mềm mô phỏng để hình dung thí nghiệm Rutherford; hiểu AI giúp nhà khoa học xây dựng mô hình nucleon thế nào.",
         "en": "Use simulation software to picture Rutherford's experiment; understand how AI helps scientists build nucleon models."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc đơn giản của một hệ thống AI nhận diện đồng vị: đầu vào (A, Z) → mô hình (cấu tạo nucleon) → đầu ra (tính chất đồng vị).",
         "en": "Describe a simple AI system that identifies isotopes: input (A, Z) → model (nucleon structure) → output (isotope features)."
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
         "vi": "nucleus",
         "en": "nucleus"
        },
        {
         "vi": "/ˈnjuːkliəs/",
         "en": "/ˈnjuːkliəs/"
        },
        {
         "vi": "hạt nhân",
         "en": "hạt nhân"
        }
       ],
       [
        {
         "vi": "planetary model",
         "en": "planetary model"
        },
        {
         "vi": "/ˈplænətri ˈmɒdl/",
         "en": "/ˈplænətri ˈmɒdl/"
        },
        {
         "vi": "mô hình hành tinh",
         "en": "mô hình hành tinh"
        }
       ],
       [
        {
         "vi": "proton number",
         "en": "proton number"
        },
        {
         "vi": "/ˈprəʊtɒn ˈnʌmbə(r)/",
         "en": "/ˈprəʊtɒn ˈnʌmbə(r)/"
        },
        {
         "vi": "số proton (số hiệu nguyên tử / nguyên tử số)",
         "en": "số proton (số hiệu nguyên tử / nguyên tử số)"
        }
       ],
       [
        {
         "vi": "nucleon number",
         "en": "nucleon number"
        },
        {
         "vi": "/ˈnjuːkliɒn ˈnʌmbə(r)/",
         "en": "/ˈnjuːkliɒn ˈnʌmbə(r)/"
        },
        {
         "vi": "số nucleon (số khối)",
         "en": "số nucleon (số khối)"
        }
       ],
       [
        {
         "vi": "unified atomic mass unit",
         "en": "unified atomic mass unit"
        },
        {
         "vi": "/ˈjuːnɪfaɪd əˈtɒmɪk mæs ˈjuːnɪt/",
         "en": "/ˈjuːnɪfaɪd əˈtɒmɪk mæs ˈjuːnɪt/"
        },
        {
         "vi": "đơn vị khối lượng nguyên tử",
         "en": "đơn vị khối lượng nguyên tử"
        }
       ],
       [
        {
         "vi": "isotope",
         "en": "isotope"
        },
        {
         "vi": "/ˈaɪsətəʊp/",
         "en": "/ˈaɪsətəʊp/"
        },
        {
         "vi": "đồng vị",
         "en": "đồng vị"
        }
       ],
       [
        {
         "vi": "nuclear radius",
         "en": "nuclear radius"
        },
        {
         "vi": "/ˈnjuːkliə(r) ˈreɪdiəs/",
         "en": "/ˈnjuːkliə(r) ˈreɪdiəs/"
        },
        {
         "vi": "bán kính hạt nhân",
         "en": "bán kính hạt nhân"
        }
       ],
       [
        {
         "vi": "fluorescent screen",
         "en": "fluorescent screen"
        },
        {
         "vi": "/flɔːˈresnt skriːn/",
         "en": "/flɔːˈresnt skriːn/"
        },
        {
         "vi": "màn huỳnh quang",
         "en": "màn huỳnh quang"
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
     "nucleus",
     "/ˈnjuːkliəs/",
     "hạt nhân"
    ],
    [
     "planetary model",
     "/ˈplænətri ˈmɒdl/",
     "mô hình hành tinh"
    ],
    [
     "proton number",
     "/ˈprəʊtɒn ˈnʌmbə(r)/",
     "số proton (số hiệu nguyên tử / nguyên tử số)"
    ],
    [
     "nucleon number",
     "/ˈnjuːkliɒn ˈnʌmbə(r)/",
     "số nucleon (số khối)"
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
    "vi": "Thí nghiệm thật: lá vàng của Rutherford",
    "en": "Real experiment: Rutherford's gold foil"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm lá vàng thật (bản dựng lại)",
       "en": "The real gold-foil experiment (a re-creation)"
      },
      "yt": "XBqHkraf8iE",
      "nguon": "YouTube – kênh BackstageScience, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Chùm hạt alpha được bắn vào lá vàng rất mỏng; đếm số hạt bị lệch ở các góc khác nhau.",
        "en": "Alpha particles are fired at very thin gold foil; the number scattered at different angles is counted."
       },
       {
        "vi": "Phần lớn hạt đi thẳng, rất ít hạt bị bật ngược lại.",
        "en": "Most go straight through; very few bounce back."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Rất ít hạt alpha bị bật ngược chứng tỏ",
       "en": "Very few alpha particles bouncing back shows that"
      },
      "chon": [
       {
        "vi": "điện tích dương và gần hết khối lượng tập trung trong một hạt nhân rất nhỏ.",
        "en": "the positive charge and almost all the mass sit in a tiny nucleus."
       },
       {
        "vi": "nguyên tử đặc như quả cầu.",
        "en": "the atom is solid throughout."
       },
       {
        "vi": "lá vàng có lỗ thủng.",
        "en": "the foil has holes in it."
       },
       {
        "vi": "hạt alpha không mang điện.",
        "en": "alpha particles have no charge."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nguyên tử phần lớn là khoảng trống; hạt nhân nhỏ hơn nguyên tử hàng chục nghìn lần.",
       "en": "An atom is mostly empty space; the nucleus is tens of thousands of times smaller."
      }
     }
    }
   ],
   "giang": [
    [
     "Most of the atom is empty space.",
     "Nguyên tử phần lớn là khoảng trống."
    ]
   ],
   "meo": "Làm thật: đặt hạt tiêu giữa sân trường, sân là nguyên tử, hạt tiêu là hạt nhân."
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
      "vi": "Hạt nhân ²³⁸U có số nucleon gấp khoảng 60 lần ⁴He. Bán kính của nó lớn gấp khoảng",
      "en": "²³⁸U has about 60 times as many nucleons as ⁴He. Its radius is about"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 60 lần.",
       "en": "A. 60 times larger."
      },
      {
       "vi": "B. 8 lần.",
       "en": "B. 8 times larger."
      },
      {
       "vi": "C. 4 lần.",
       "en": "C. 4 times larger."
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
   "meo": "Đáp án C (≈ 3,9 lần)."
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
       "vi": "Cấu trúc hạt nhân (mô phỏng của Góc Lý Tin)",
       "en": "Structure of the nucleus (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-cau-truc-hat-nhan.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; ⁴He cho Z = 2, N = 2, R ≈ 1,90 fm; ²³⁸U cho R ≈ 7,44 fm",
      "ds": [
       {
        "vi": "Chọn lần lượt ⁴He, ¹²C, ¹⁶O, ⁵⁶Fe, ²³⁸U; ghi Z, N, A, R, ρ.",
        "en": "Choose ⁴He, ¹²C, ¹⁶O, ⁵⁶Fe, ²³⁸U in turn; record Z, N, A, R, ρ."
       },
       {
        "vi": "So ¹H, ²H, ³H và ¹²C, ¹⁴C: giống và khác nhau ở đâu?",
        "en": "Compare ¹H, ²H, ³H and ¹²C, ¹⁴C: what is the same and what differs?"
       },
       {
        "vi": "Mật độ ρ có thay đổi giữa các hạt nhân không?",
        "en": "Does ρ change from nucleus to nucleus?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Isotopes have the same number of protons.",
     "Các đồng vị có cùng số proton."
    ]
   ],
   "lenh": [
    [
     "Count the protons and the neutrons.",
     "Đếm số proton và neutron."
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
        "vi": "Hạt nhân",
        "en": "Nucleus"
       },
       {
        "vi": "Z",
        "en": "Z"
       },
       {
        "vi": "N",
        "en": "N"
       },
       {
        "vi": "A",
        "en": "A"
       },
       {
        "vi": "R (fm)",
        "en": "R (fm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "⁴He",
         "en": "⁴He"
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
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "1,90",
         "en": "1.90"
        }
       ],
       [
        {
         "vi": "¹²C",
         "en": "¹²C"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "2,75",
         "en": "2.75"
        }
       ],
       [
        {
         "vi": "⁵⁶Fe",
         "en": "⁵⁶Fe"
        },
        {
         "vi": "26",
         "en": "26"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "56",
         "en": "56"
        },
        {
         "vi": "4,59",
         "en": "4.59"
        }
       ],
       [
        {
         "vi": "²³⁸U",
         "en": "²³⁸U"
        },
        {
         "vi": "92",
         "en": "92"
        },
        {
         "vi": "146",
         "en": "146"
        },
        {
         "vi": "238",
         "en": "238"
        },
        {
         "vi": "7,44",
         "en": "7.44"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Heavy nuclei have more neutrons than protons.",
     "Hạt nhân nặng có nhiều neutron hơn proton."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng. ρ ≈ 2,3·10¹⁷ kg/m³ với mọi hạt nhân."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Bán kính theo số nucleon bằng bảng tính",
    "en": "Radius against nucleon number in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột A^(1/3) = A^(1/3). Vẽ R theo A^(1/3), thêm đường xu hướng qua gốc.",
       "en": "Column A^(1/3) = A^(1/3). Plot R against A^(1/3) with a trendline through the origin."
      },
      {
       "vi": "Hệ số góc chính là R₀.",
       "en": "The slope is R₀."
      },
      {
       "vi": "Tính thể tích V = 4/3*PI()*R^3 và tỉ số V/A.",
       "en": "Work out V = 4/3*PI()*R^3 and the ratio V/A."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: đường thẳng qua gốc, R₀ = 1,2 fm; V/A không đổi nên mật độ hạt nhân như nhau.",
      "en": "Sample result: a straight line through the origin, R₀ = 1.2 fm; V/A is constant, so nuclear density is the same."
     }
    }
   ],
   "giang": [
    [
     "The volume is proportional to the number of nucleons.",
     "Thể tích tỉ lệ với số nucleon."
    ]
   ],
   "meo": "Năng lực số: lũy thừa phân số, đường xu hướng qua gốc."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Cấu trúc hạt nhân",
    "en": "The structure of the nucleus"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nguyên tử gồm hạt nhân mang điện dương ở tâm và các electron chuyển động xung quanh. Hạt nhân gồm Z proton và N neutron, gọi chung là nucleon.",
       "en": "An atom has a positive nucleus at the centre with electrons moving around it. The nucleus has Z protons and N neutrons, together called nucleons."
      },
      {
       "vi": "Kí hiệu ᴬ_Z X: Z là số proton (nguyên tử số), A = Z + N là số nucleon (số khối). Đồng vị: cùng Z, khác N (¹H, ²H, ³H).",
       "en": "Notation ᴬ_Z X: Z is the proton number, A = Z + N the nucleon number. Isotopes: same Z, different N (¹H, ²H, ³H)."
      },
      {
       "vi": "Bán kính R = R₀A^(1/3), R₀ ≈ 1,2 fm (1 fm = 10⁻¹⁵ m). Khối lượng đo bằng đơn vị u ≈ 1,66·10⁻²⁷ kg.",
       "en": "Radius R = R₀A^(1/3), R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m). Masses are measured in u ≈ 1.66 × 10⁻²⁷ kg."
      }
     ]
    }
   ],
   "giang": [
    [
     "A is the nucleon number; Z is the proton number.",
     "A là số nucleon; Z là số proton."
    ]
   ],
   "lenh": [
    [
     "Name two isotopes of carbon.",
     "Kể hai đồng vị của cacbon."
    ]
   ],
   "tu": [
    [
     "isotope",
     "/ˈaɪsətəʊp/",
     "đồng vị"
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
      "vi": "Hạt nhân ²³Na có bao nhiêu proton, neutron? Tính bán kính.",
      "en": "How many protons and neutrons does ²³Na have? Find its radius."
     }
    },
    {
     "ds": [
      {
       "vi": "Natri có Z = 11, nên N = 23 − 11 = 12.",
       "en": "Sodium has Z = 11, so N = 23 − 11 = 12."
      },
      {
       "vi": "R = 1,2·23^(1/3) ≈ 1,2·2,84 ≈ 3,4 fm.",
       "en": "R = 1.2 × 23^(1/3) ≈ 1.2 × 2.84 ≈ 3.4 fm."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Look up Z in the periodic table.",
     "Tra Z trong bảng tuần hoàn."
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
      "vi": "Câu hỏi: bán kính hạt nhân ²³⁸U so với ⁴He? Chatbot: “Số nucleon gấp 238/4 ≈ 60 lần nên bán kính gấp 60 lần.”",
      "en": "Question: how does the radius of ²³⁸U compare with ⁴He? A chatbot: “It has 238/4 ≈ 60 times as many nucleons, so its radius is 60 times larger.”"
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
        "vi": "Thể tích tỉ lệ với A nên bán kính tỉ lệ với A^(1/3): gấp ≈ 3,9 lần.",
        "en": "Volume is proportional to A, so radius goes as A^(1/3): ≈ 3.9 times larger."
       },
       {
        "vi": "Bán kính không đổi.",
        "en": "The radius stays the same."
       },
       {
        "vi": "Bán kính nhỏ hơn.",
        "en": "The radius is smaller."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: 7,44/1,90 ≈ 3,9.",
       "en": "Simulation: 7.44/1.90 ≈ 3.9."
      }
     }
    }
   ],
   "giang": [
    [
     "Think about volume, not length.",
     "Hãy nghĩ tới thể tích, không phải độ dài."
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
       "vi": "Hạt nhân ¹⁴₆C có số neutron là",
       "en": "The nucleus ¹⁴₆C has how many neutrons?"
      },
      "chon": [
       {
        "vi": "8.",
        "en": "8."
       },
       {
        "vi": "6.",
        "en": "6."
       },
       {
        "vi": "14.",
        "en": "14."
       },
       {
        "vi": "20.",
        "en": "20."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "N = A − Z = 14 − 6 = 8.",
       "en": "N = A − Z = 14 − 6 = 8."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 21 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 21 practice test with solutions on Góc Lý Tin."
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
    "vi": "Đồng vị quanh ta",
    "en": "Isotopes around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "¹⁴C dùng để xác định tuổi cổ vật bằng gỗ, xương.",
       "en": "¹⁴C is used to date wooden and bone artefacts."
      },
      {
       "vi": "Đồng vị phóng xạ như ¹³¹I dùng trong chẩn đoán và điều trị tuyến giáp.",
       "en": "Radioactive isotopes such as ¹³¹I are used to diagnose and treat the thyroid."
      },
      {
       "vi": "Nước nặng chứa đơteri ²H dùng trong một số lò phản ứng hạt nhân.",
       "en": "Heavy water containing deuterium ²H is used in some nuclear reactors."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao các đồng vị của cùng một nguyên tố có tính chất hoá học giống nhau?",
      "en": "Discuss: why do isotopes of the same element behave the same chemically?"
     }
    }
   ],
   "giang": [
    [
     "Same protons, same electrons, same chemistry.",
     "Cùng proton, cùng electron, cùng tính chất hoá học."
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
        "nucleus",
        "hạt nhân"
       ],
       [
        "planetary model",
        "mô hình hành tinh"
       ],
       [
        "proton number",
        "số proton (số hiệu nguyên tử / nguyên tử số)"
       ],
       [
        "nucleon number",
        "số nucleon (số khối)"
       ],
       [
        "unified atomic mass unit",
        "đơn vị khối lượng nguyên tử"
       ],
       [
        "isotope",
        "đồng vị"
       ],
       [
        "nuclear radius",
        "bán kính hạt nhân"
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
       "vi": "Viết kí hiệu hạt nhân và giải thích Z, A bằng tiếng Anh.",
       "en": "Write nuclear notation and explain Z and A in English."
      },
      {
       "vi": "Thế nào là đồng vị?",
       "en": "What are isotopes?"
      },
      {
       "vi": "Hạt nhân ²⁷₁₃Al có bao nhiêu neutron?",
       "en": "How many neutrons does ²⁷₁₃Al have?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: N = 14.",
      "en": "Answer to question 3: N = 14."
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
      "vi": "Bài sau: phản ứng hạt nhân và năng lượng liên kết. Về nhà làm đề tự luyện Bài 21 trên Góc Lý Tin.",
      "en": "Next lesson: nuclear reactions and binding energy. At home, do the Lesson 21 practice test on Góc Lý Tin."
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
