/* Bài giảng song ngữ – Bài 22. Phản ứng hạt nhân và năng lượng liên kết – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai22.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: m_p = 1,007276 u, m_n = 1,008665 u, 931,5 MeV/u. ²H: Δm ≈ 0,00239 u, W ≈ 2,22 MeV, W/A ≈ 1,11 MeV. ⁴He: Δm ≈ 0,03038 u, W ≈ 28,3 MeV, W/A ≈ 7,07 MeV. ¹²C: W/A ≈ 7,68 MeV. ⁵⁶Fe: W ≈ 492 MeV, W/A ≈ 8,79 MeV (gần lớn nhất). ²³⁵U: W ≈ 1784 MeV, W/A ≈ 7,59 MeV. AI sai: hạt nhân có năng lượng liên kết lớn hơn thì bền hơn (²³⁵U 1784 MeV > ⁵⁶Fe 492 MeV), đúng là so năng lượng liên kết riêng.
   Bài cũ vl12-bai22 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai22-moi",
 "tomTat": "../#/bai/bai-22-phan-ung-hat-nhan-va-nang-luong-lien-ket",
 "tieuDe": {
  "vi": "Bài 22. Phản ứng hạt nhân và năng lượng liên kết (khung Góc Lý Tin)",
  "en": "Lesson 22. Nuclear reactions and binding energy (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 29–30 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một hộp quân cờ domino xếp hình cây để minh hoạ phản ứng dây chuyền.",
     "en": "A set of dominoes laid out as a branching tree to show a chain reaction."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương của tài liệu (Project 6 “Nuclear Power for Vietnam – A Structured Debate”, tranh biện có cấu trúc về điện hạt nhân ở Việt Nam). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the guide's end-of-chapter project (Project 6 “Nuclear Power for Vietnam – A Structured Debate”). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.22, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "nuclear reaction",
     "am": "/ˈnjuːkliə riˈækʃn/",
     "nghia": "phản ứng hạt nhân",
     "cau": "A nuclear reaction is a process in which a nucleus interacts with another nucleus or particle to form new nuclei."
    },
    {
     "tu": "mass defect",
     "am": "/mæs ˈdiːfekt/",
     "nghia": "độ hụt khối",
     "cau": "The mass defect is the difference between the total mass of the individual nucleons and the actual mass of the nucleus."
    },
    {
     "tu": "binding energy",
     "am": "/ˈbaɪndɪŋ ˈenədʒi/",
     "nghia": "năng lượng liên kết",
     "cau": "The binding energy is the energy required to completely separate a nucleus into its constituent nucleons."
    },
    {
     "tu": "binding energy per nucleon",
     "am": "/ˈbaɪndɪŋ ˈenədʒi pə ˈnjuːkliɒn/",
     "nghia": "năng lượng liên kết riêng",
     "cau": "We can sketch how the binding energy per nucleon varies with nucleon number to compare the stability of nuclei."
    },
    {
     "tu": "nuclear fission",
     "am": "/ˈnjuːkliə ˈfɪʃn/",
     "nghia": "phản ứng phân hạch",
     "cau": "Nuclear fission is the splitting of a heavy nucleus into two lighter, more stable nuclei."
    },
    {
     "tu": "nuclear fusion",
     "am": "/ˈnjuːkliə ˈfjuːʒn/",
     "nghia": "phản ứng tổng hợp hạt nhân / nhiệt hạch",
     "cau": "Nuclear fusion is the joining of two light nuclei to form a heavier nucleus."
    },
    {
     "tu": "unified atomic mass unit",
     "am": "/ˈjuːnɪfaɪd əˈtɒmɪk mæs ˈjuːnɪt/",
     "nghia": "đơn vị khối lượng nguyên tử thống nhất",
     "cau": "The masses of nuclei and subatomic particles are often measured in the unified atomic mass unit, denoted as u."
    },
    {
     "tu": "spontaneous",
     "am": "/spɒnˈteɪniəs/",
     "nghia": "tự phát",
     "cau": "Radioactive decay is a spontaneous and random nuclear process."
    },
    {
     "tu": "chain reaction",
     "am": "/tʃeɪn riˈækʃn/",
     "nghia": "phản ứng dây chuyền",
     "cau": "A fission chain reaction can occur if the neutrons produced trigger further fissions."
    },
    {
     "tu": "stable / stability",
     "am": "/ˈsteɪbl/ · /stəˈbɪləti/",
     "nghia": "bền vững / độ bền vững",
     "cau": "Nuclei with a higher binding energy per nucleon are generally more stable."
    },
    {
     "tu": "equivalence",
     "am": "/ɪˈkwɪvələns/",
     "nghia": "sự tương đương",
     "cau": "Einstein proposed the equivalence between energy and mass, as represented by the equation E = mc²."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, khái niệm",
       "en": "Defining a quantity or a process"
      },
      "mau": [
       "The mass defect is the difference between the total mass of the nucleons and the mass of the nucleus.",
       "Nuclear fission is the splitting of a heavy nucleus into two lighter nuclei."
      ]
     },
     {
      "chucNang": {
       "vi": "Kiểm tra bảo toàn trong phương trình phản ứng",
       "en": "Checking conservation in a nuclear equation"
      },
      "mau": [
       "The total nucleon number is … on both sides, so it is conserved.",
       "The total charge on the left is … and on the right is …"
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The mass defect of the nucleus is … u.",
       "The binding energy is … joules, or about … mega-electronvolts."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh độ bền vững, giải thích năng lượng toả ra",
       "en": "Comparing stability and explaining energy release"
      },
      "mau": [
       "Nucleus X is more stable than nucleus Y because its binding energy per nucleon is greater.",
       "Energy is released because the products have a greater binding energy per nucleon than the reactants."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo phiếu về bảo toàn A, Z, đọc to phép tính E = Δm·c², giải thích hạt nhân nào bền hơn trên đồ thị, nhận xét kết quả AI, sửa câu sai trong trò Đúng hay sai và trả lời phiếu ra lớp.",
     "en": "Ss produce English when they report on the conservation of A and Z, read the calculation E = Δm·c² aloud, explain which nucleus is more stable on the graph, comment on the AI results, correct the false statements in the true-or-false game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Phản ứng hạt nhân (tự phát, kích thích), bảo toàn số nucleon và điện tích; độ hụt khối Δm, hệ thức E = mc², năng lượng liên kết E_lk = Δm·c², năng lượng liên kết riêng và độ bền vững; phân hạch, phản ứng dây chuyền, tổng hợp hạt nhân.",
     "en": "Nuclear reactions (spontaneous and induced), conservation of nucleon number and charge; mass defect Δm, E = mc², binding energy E_lk = Δm·c², binding energy per nucleon and stability; fission, chain reactions and fusion."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, đọc phương trình và công thức, nêu kết quả có đơn vị, so sánh độ bền vững.",
     "en": "Use the key words and the sentence frames in b) to define, read equations and formulas aloud, give results with units and compare stability."
    },
    "cognition": {
     "vi": "Cân bằng phương trình phản ứng, tính Δm và năng lượng liên kết theo các bước, đọc đồ thị năng lượng liên kết riêng, lập luận vì sao phân hạch và tổng hợp đều toả năng lượng, đánh giá kết quả của AI.",
     "en": "Balance nuclear equations, calculate Δm and binding energy step by step, read the binding-energy-per-nucleon graph, reason why both fission and fusion release energy and judge AI results."
    },
    "culture": {
     "vi": "Điện hạt nhân và năng lượng sạch cho Việt Nam, lò phản ứng nghiên cứu Đà Lạt; an toàn hạt nhân và xử lí chất thải phóng xạ; Einstein, Rutherford và tinh thần khoa học.",
     "en": "Nuclear power and clean energy for Vietnam, the Da Lat research reactor; nuclear safety and radioactive waste; Einstein, Rutherford and the scientific spirit."
    }
   },
   "phieu": {
    "tomTat": [
     "In any nuclear reaction, both the nucleon number and the total charge are conserved. The rest mass is not conserved.",
     "Mass defect (Δm) is the difference between the sum of the masses of the individual nucleons and the actual mass of the nucleus: Δm = Z·m_p + (A − Z)·m_n − m_X.",
     "There is a direct equivalence between energy and mass: E = mc². The binding energy is the energy equivalent of the mass defect: E_lk = Δm·c². The binding energy per nucleon is E_lk/A; the larger it is, the more stable the nucleus.",
     "Nuclear fission and nuclear fusion both release energy because the binding energy per nucleon of the products is greater than that of the reactants."
    ],
    "viDu": {
     "de": "The mass of a helium-4 (⁴₂He) nucleus is 4.0015 u. Calculate the mass defect and the binding energy of the nucleus. (Given: m_p = 1.0073 u, m_n = 1.0087 u, 1 u = 1.66 × 10⁻²⁷ kg, c = 3.00 × 10⁸ m/s.)",
     "buoc": [
      "Step 1 – Identify the known values: a helium-4 nucleus has Z = 2 protons and A − Z = 2 neutrons; m_X = 4.0015 u, m_p = 1.0073 u, m_n = 1.0087 u.",
      "Step 2 – Write the formulas: Δm = Z·m_p + (A − Z)·m_n − m_X; E_lk = Δm·c² (with Δm in kilograms).",
      "Step 3 – Substitute and conclude: Δm = (2 × 1.0073 + 2 × 1.0087) − 4.0015 = 4.0320 − 4.0015 = 0.0305 u = 0.0305 × 1.66 × 10⁻²⁷ ≈ 5.06 × 10⁻²⁹ kg. E_lk = 5.06 × 10⁻²⁹ × (3.00 × 10⁸)² ≈ 4.56 × 10⁻¹² J (about 28.5 MeV)."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each term with its meaning.",
      "cap": [
       [
        "mass defect",
        "the total mass of the separate nucleons minus the mass of the nucleus"
       ],
       [
        "binding energy",
        "the energy needed to separate a nucleus completely into its nucleons"
       ],
       [
        "nuclear fission",
        "the splitting of a heavy nucleus into two lighter nuclei"
       ],
       [
        "nuclear fusion",
        "the joining of two light nuclei to form a heavier nucleus"
       ]
      ],
      "dap": "mass defect – the total mass of the separate nucleons minus the mass of the nucleus; binding energy – the energy needed to separate the nucleus into its nucleons; nuclear fission – splitting a heavy nucleus; nuclear fusion – joining two light nuclei."
     },
     {
      "loai": "chon",
      "de": "Which quantity is NOT conserved in a nuclear reaction?",
      "chon": [
       "The nucleon number",
       "The total charge",
       "The total rest mass",
       "The total energy"
      ],
      "dung": 2,
      "dap": "C. The nucleon number, the charge and the total energy are conserved; the rest mass is not – the difference in rest mass corresponds to the energy released or absorbed."
     },
     {
      "loai": "dien",
      "de": "Complete the reaction ²⁷₁₃Al + ⁴₂He → ³⁰₁₅P + X. The nucleon number of X is ______, its charge number is ______, so X is a ______.",
      "dap": "A = 27 + 4 − 30 = 1; Z = 13 + 2 − 15 = 0; X is a neutron (¹₀n)."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The mass of a helium-4 nucleus is smaller than the total mass of 2 separate protons and 2 separate neutrons.",
        "dung": true
       },
       {
        "en": "The total rest mass is conserved in a nuclear reaction.",
        "dung": false
       },
       {
        "en": "Of two nuclei, the one with the greater binding energy per nucleon is more stable.",
        "dung": true
       },
       {
        "en": "The fusion of two light nuclei absorbs energy because the product is heavier.",
        "dung": false
       }
      ],
      "dap": "a True: this mass difference is the mass defect. b False: the rest mass changes; only nucleon number, charge and total energy are conserved. c True: stability depends on the binding energy per nucleon, not on the total binding energy. d False: fusion of light nuclei releases energy because the product has a greater binding energy per nucleon."
     },
     {
      "loai": "tinh",
      "de": "An oxygen-16 (¹⁶₈O) nucleus has an actual mass of 15.9905 u. Using m_p = 1.0073 u and m_n = 1.0087 u, calculate the mass defect of this nucleus.",
      "dap": "Z = 8, A − Z = 8. Δm = 8 × 1.0073 + 8 × 1.0087 − 15.9905 = 8.0584 + 8.0696 − 15.9905 = 0.1375 u."
     },
     {
      "loai": "tinh",
      "de": "Calculate the binding energy of the oxygen-16 nucleus in the previous question. Express your answer in joules. (Given 1 u = 1.66 × 10⁻²⁷ kg, c = 3.00 × 10⁸ m/s.)",
      "dap": "Δm = 0.1375 × 1.66 × 10⁻²⁷ ≈ 2.28 × 10⁻²⁸ kg. E_lk = Δm·c² = 2.2825 × 10⁻²⁸ × (3.00 × 10⁸)² ≈ 2.05 × 10⁻¹¹ J (about 128 MeV)."
     },
     {
      "loai": "tinh",
      "de": "Calculate the binding energy per nucleon of the oxygen-16 nucleus. Compare it with that of helium-4 in the worked example (4.56 × 10⁻¹² J for 4 nucleons). Which nucleus is more stable?",
      "dap": "Oxygen-16: E_lk/A = 2.05 × 10⁻¹¹ / 16 ≈ 1.28 × 10⁻¹² J per nucleon (about 8.0 MeV). Helium-4: 4.56 × 10⁻¹² / 4 ≈ 1.14 × 10⁻¹² J per nucleon (about 7.1 MeV). Oxygen-16 has the greater binding energy per nucleon, so it is more stable."
     },
     {
      "loai": "giaiThich",
      "de": "Explain the relevance of binding energy per nucleon to nuclear reactions. Use the graph of binding energy per nucleon against nucleon number to explain why energy is released both in the fission of uranium-235 and in the fusion of hydrogen nuclei.",
      "dap": "The binding energy per nucleon shows how tightly the nucleons are held; the graph has a peak near A ≈ 56 (iron). In fission, a heavy nucleus (about 7.6 MeV per nucleon) splits into two medium nuclei closer to the peak (about 8.5 MeV per nucleon); in fusion, light nuclei join to form a nucleus with a much greater binding energy per nucleon. In both cases the products are more tightly bound than the reactants, their total mass is smaller, and the mass difference is released as energy (E = Δm·c²)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 22, Lesson 12.22, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); đã kiểm tra lại mọi phép tính (He-4: 0,0305 u, 4,56·10⁻¹² J; O-16: 0,1375 u, 2,05·10⁻¹¹ J, 1,28·10⁻¹² J/nucleon) – số liệu của tài liệu đúng. Thêm câu nối cột, trắc nghiệm, điền khuyết (phản ứng Al + α), đúng/sai và phần so sánh độ bền vững với He-4. Lưu ý: tài liệu làm tròn khối lượng proton, neutron đến 4 chữ số nên He-4 cho 0,0305 u ≈ 28,5 MeV, còn slide 13 dùng khối lượng chính xác hơn (0,03038 amu ≈ 28,3 MeV); “u” trong tài liệu chính là “amu” trong SGK."
   },
   "docCongThuc": [
    [
     "Δm = Z·m_p + (A − Z)·m_n − m_X",
     "delta m equals Z m p, plus A minus Z times m n, minus m X",
     "The mass defect equals the total mass of the protons and neutrons minus the mass of the nucleus."
    ],
    [
     "E = mc²",
     "E equals m c squared",
     "Energy equals mass times the speed of light squared: mass and energy are equivalent."
    ],
    [
     "E_lk = Δm·c²",
     "E l k equals delta m c squared",
     "The binding energy equals the mass defect times the speed of light squared."
    ],
    [
     "E_lkr = E_lk/A",
     "E l k r equals E l k over A",
     "The binding energy per nucleon equals the binding energy divided by the nucleon number."
    ],
    [
     "1 u = 1.66 × 10⁻²⁷ kg",
     "one u equals one point six six times ten to the minus twenty-seven kilograms",
     "One unified atomic mass unit (amu) in kilograms."
    ],
    [
     "1 amu·c² ≈ 931.5 MeV",
     "one amu times c squared is approximately nine hundred and thirty-one point five mega-electronvolts",
     "The energy equivalent of one atomic mass unit."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Viết đúng phương trình phản ứng hạt nhân, kiểm tra bảo toàn số nucleon và điện tích.",
      "en": "Writes nuclear equations correctly and checks the conservation of nucleon number and charge."
     },
     {
      "vi": "Tính đúng Δm, E_lk, E_lkr theo các bước, có đơn vị (u, kg, J, MeV), dùng khối lượng hạt nhân chứ không phải khối lượng nguyên tử.",
      "en": "Calculates Δm, the binding energy and the binding energy per nucleon step by step with units (u, kg, J, MeV), using nuclear masses, not atomic masses."
     },
     {
      "vi": "Giải thích được độ bền vững bằng năng lượng liên kết riêng và vì sao phân hạch, tổng hợp hạt nhân toả năng lượng.",
      "en": "Explains stability with the binding energy per nucleon and why fission and fusion release energy."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: mass defect, binding energy, binding energy per nucleon, nuclear fission, nuclear fusion.",
      "en": "Uses the key words correctly: mass defect, binding energy, binding energy per nucleon, nuclear fission, nuclear fusion."
     },
     {
      "vi": "Đọc đúng công thức “E equals m c squared”, đơn vị “mega-electronvolts” và nói được câu so sánh độ bền vững theo mẫu.",
      "en": "Reads “E equals m c squared” and the unit “mega-electronvolts” correctly and compares stability using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức độ hụt khối và năng lượng liên kết; đọc chúng bằng tiếng Anh.",
      "en": "Write the formulas for the mass defect and the binding energy, and read them aloud in English."
     },
     {
      "vi": "Hạt nhân A có 7,1 MeV/nucleon, hạt nhân B có 8,0 MeV/nucleon. Hạt nhân nào bền hơn? Vì sao?",
      "en": "Nucleus A has 7.1 MeV per nucleon and nucleus B has 8.0 MeV per nucleon. Which is more stable? Why?"
     },
     {
      "vi": "Nêu nghĩa tiếng Việt của nuclear fission, nuclear fusion, chain reaction và viết một câu tiếng Anh dùng một trong ba từ.",
      "en": "Give the Vietnamese meaning of nuclear fission, nuclear fusion and chain reaction, and write one English sentence with one of them."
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
     "vi": "Gợi tò mò về năng lượng hạt nhân; dự đoán.",
     "en": "Spark curiosity about nuclear energy; predict."
    },
    "noiDung": {
     "vi": "Video phân hạch dây chuyền bằng bẫy chuột; câu dự đoán.",
     "en": "Mousetrap fission video; prediction question."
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
     "vi": "Chọn từng hạt nhân, ghi Δm, W_lk, W_lk/A.",
     "en": "Choose each nucleus and record Δm, W, W/A."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-nang-luong-lien-ket; bảng số liệu.",
     "en": "Simulation vl12-nang-luong-lien-ket; data table."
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
     "vi": "Tự tính lại Δm cho ⁴He; vẽ W/A theo A, tìm vùng bền nhất.",
     "en": "Recalculate Δm for ⁴He yourself; plot W/A against A and find the most stable region."
    },
    "noiDung": {
     "vi": "Bảng tính, công thức, biểu đồ.",
     "en": "Spreadsheet, formulas, chart."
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
     "vi": "Kiến thức: phản ứng hạt nhân và năng lượng liên kết",
     "en": "Explain: nuclear reactions and binding energy"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu các định luật bảo toàn, Δm, W_lk, phân hạch, nhiệt hạch song ngữ.",
     "en": "State the conservation laws, Δm, W, fission and fusion in both languages."
    },
    "noiDung": {
     "vi": "Δm = Zm_p + (A − Z)m_n − m_X; W_lk = Δm·c²; W_lk/A lớn thì bền.",
     "en": "Δm = Zm_p + (A − Z)m_n − m_X; W = Δm·c²; a larger W/A means more stable."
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
     "vi": "Phản biện lời giải AI dùng W_lk thay W_lk/A để so độ bền.",
     "en": "Question an AI solution that compares stability using W instead of W/A."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số liệu.",
     "en": "The mistake shown with data."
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
     "vi": "Luyện tập, vận dụng vào điện hạt nhân, năng lượng Mặt Trời; củng cố từ vựng.",
     "en": "Practise and apply to nuclear power and the Sun; review vocabulary."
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
    "vi": "Bài 22. Phản ứng hạt nhân và năng lượng liên kết",
    "en": "Lesson 22. Nuclear reactions and binding energy"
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
      "vi": "Mô hình phân hạch dây chuyền bằng bẫy chuột → tính độ hụt khối, năng lượng liên kết trên mô phỏng → tự vẽ đường năng lượng liên kết riêng → kiểm chứng, phản biện cùng AI",
      "en": "A mousetrap model of chain fission → work out mass defect and binding energy on the simulation → plot the binding-energy-per-nucleon curve yourself → check and question it with AI"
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
     "Good morning, class. A helium nucleus weighs less than the two protons and two neutrons that make it. Where did the mass go?",
     "Chào cả lớp. Hạt nhân heli nhẹ hơn tổng hai proton và hai neutron tạo nên nó. Phần khối lượng ấy đi đâu?"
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
     "nuclear reaction",
     "/ˈnjuːkliə riˈækʃn/",
     "phản ứng hạt nhân"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-nang-luong-lien-ket (m_p = 1,007276 u, m_n = 1,008665 u, 1 u·c² = 931,5 MeV; khối lượng hạt nhân lấy từ khối lượng nguyên tử trừ electron; có đường năng lượng liên kết riêng theo A). Bài cũ (vl12-bai22) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** phản ứng hạt nhân, độ hụt khối, năng lượng liên kết, phân hạch và nhiệt hạch.",
       "en": "**Recognise** nuclear reactions, mass defect, binding energy, fission and fusion."
      },
      {
       "vi": "**Tính độ hụt khối và năng lượng liên kết riêng trên mô phỏng**, vẽ đồ thị W/A theo A bằng bảng tính.",
       "en": "**Work out mass defect and binding energy per nucleon on the simulation** and plot W/A against A in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức Δm, W_lk = Δm·c² và vì sao phân hạch, nhiệt hạch toả năng lượng.",
       "en": "**State Δm and W = Δm·c², and why fission and fusion release energy, in Vietnamese and in English**."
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
         "vi": "Xem phân hạch bằng bẫy chuột; dự đoán",
         "en": "Watch mousetrap fission; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Tính Δm, W trên mô phỏng",
         "en": "Work out Δm and W on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đường W/A theo A",
         "en": "Spreadsheet: W/A against A"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Năng lượng liên kết song ngữ",
         "en": "Binding energy in two languages"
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
         "vi": "Đề có lời giải trên trang, điện hạt nhân, Mặt Trời",
         "en": "Practice test with solutions on the site, nuclear power, the Sun"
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
         "vi": "Tổ chức, lưu trữ bảng dữ liệu khối lượng hạt nhân để tính độ hụt khối, năng lượng liên kết.",
         "en": "Organise and store a data table of nuclear masses to calculate mass defects and binding energies."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ tính toán số hoặc mô phỏng phân hạch, nhiệt hạch để giải bài tập năng lượng phản ứng.",
         "en": "Use digital calculation tools or fission/fusion simulations to solve reaction-energy problems."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến để nhóm cùng viết báo cáo về năng lượng liên kết riêng và độ bền hạt nhân.",
         "en": "Suggest online tools so that your group can write a shared report on binding energy per nucleon and stability."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI hỗ trợ tính Δm, E_lkr từ bảng dữ liệu lớn; đánh giá độ chính xác của kết quả số.",
         "en": "Use AI tools to calculate Δm and binding energy per nucleon from large data sets; judge the accuracy of the results."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số trong mô hình phân hạch để thấy năng lượng toả ra thay đổi theo khối lượng nhiên liệu.",
         "en": "Test and change the inputs of a fission model to see how the energy released changes with the mass of fuel."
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
         "vi": "nuclear reaction",
         "en": "nuclear reaction"
        },
        {
         "vi": "/ˈnjuːkliə riˈækʃn/",
         "en": "/ˈnjuːkliə riˈækʃn/"
        },
        {
         "vi": "phản ứng hạt nhân",
         "en": "phản ứng hạt nhân"
        }
       ],
       [
        {
         "vi": "mass defect",
         "en": "mass defect"
        },
        {
         "vi": "/mæs ˈdiːfekt/",
         "en": "/mæs ˈdiːfekt/"
        },
        {
         "vi": "độ hụt khối",
         "en": "độ hụt khối"
        }
       ],
       [
        {
         "vi": "binding energy",
         "en": "binding energy"
        },
        {
         "vi": "/ˈbaɪndɪŋ ˈenədʒi/",
         "en": "/ˈbaɪndɪŋ ˈenədʒi/"
        },
        {
         "vi": "năng lượng liên kết",
         "en": "năng lượng liên kết"
        }
       ],
       [
        {
         "vi": "binding energy per nucleon",
         "en": "binding energy per nucleon"
        },
        {
         "vi": "/ˈbaɪndɪŋ ˈenədʒi pə ˈnjuːkliɒn/",
         "en": "/ˈbaɪndɪŋ ˈenədʒi pə ˈnjuːkliɒn/"
        },
        {
         "vi": "năng lượng liên kết riêng",
         "en": "năng lượng liên kết riêng"
        }
       ],
       [
        {
         "vi": "nuclear fission",
         "en": "nuclear fission"
        },
        {
         "vi": "/ˈnjuːkliə ˈfɪʃn/",
         "en": "/ˈnjuːkliə ˈfɪʃn/"
        },
        {
         "vi": "phản ứng phân hạch",
         "en": "phản ứng phân hạch"
        }
       ],
       [
        {
         "vi": "nuclear fusion",
         "en": "nuclear fusion"
        },
        {
         "vi": "/ˈnjuːkliə ˈfjuːʒn/",
         "en": "/ˈnjuːkliə ˈfjuːʒn/"
        },
        {
         "vi": "phản ứng tổng hợp hạt nhân / nhiệt hạch",
         "en": "phản ứng tổng hợp hạt nhân / nhiệt hạch"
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
         "vi": "đơn vị khối lượng nguyên tử thống nhất",
         "en": "đơn vị khối lượng nguyên tử thống nhất"
        }
       ],
       [
        {
         "vi": "spontaneous",
         "en": "spontaneous"
        },
        {
         "vi": "/spɒnˈteɪniəs/",
         "en": "/spɒnˈteɪniəs/"
        },
        {
         "vi": "tự phát",
         "en": "tự phát"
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
     "nuclear reaction",
     "/ˈnjuːkliə riˈækʃn/",
     "phản ứng hạt nhân"
    ],
    [
     "mass defect",
     "/mæs ˈdiːfekt/",
     "độ hụt khối"
    ],
    [
     "binding energy",
     "/ˈbaɪndɪŋ ˈenədʒi/",
     "năng lượng liên kết"
    ],
    [
     "binding energy per nucleon",
     "/ˈbaɪndɪŋ ˈenədʒi pə ˈnjuːkliɒn/",
     "năng lượng liên kết riêng"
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
    "vi": "Mô hình thật: phân hạch dây chuyền bằng bẫy chuột",
    "en": "Real model: mousetrap chain fission"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mô hình phân hạch dây chuyền bằng bẫy chuột (Harvard)",
       "en": "Mousetrap fission (Harvard)"
      },
      "yt": "vjqIJW_Qr3c",
      "nguon": "YouTube – Harvard Natural Sciences Lecture Demonstrations, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Nhiều bẫy chuột đã giương, trên mỗi bẫy có quả bóng bàn. Thả một quả bóng vào.",
        "en": "Many set mousetraps, each holding ping-pong balls. One ball is dropped in."
       },
       {
        "vi": "Số quả bóng bay lên thay đổi thế nào theo thời gian?",
        "en": "How does the number of flying balls change over time?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Mô hình này minh hoạ",
       "en": "This model shows"
      },
      "chon": [
       {
        "vi": "phản ứng dây chuyền: mỗi phân hạch giải phóng neutron gây thêm phân hạch.",
        "en": "a chain reaction: each fission releases neutrons that cause more fissions."
       },
       {
        "vi": "phóng xạ alpha.",
        "en": "alpha decay."
       },
       {
        "vi": "phản ứng nhiệt hạch.",
        "en": "fusion."
       },
       {
        "vi": "sóng điện từ.",
        "en": "electromagnetic waves."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Quả bóng đóng vai neutron, bẫy chuột đóng vai hạt nhân urani.",
       "en": "The balls play the part of neutrons, the traps of uranium nuclei."
      }
     }
    }
   ],
   "giang": [
    [
     "Count how quickly the balls multiply.",
     "Đếm xem bóng tăng nhanh thế nào."
    ]
   ],
   "meo": "Làm thật: xếp domino hình cây phân nhánh rồi đẩy quân đầu."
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
      "vi": "Hạt nhân nào bền nhất trong ba hạt nhân sau?",
      "en": "Which of these nuclei is the most stable?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. ⁴He.",
       "en": "A. ⁴He."
      },
      {
       "vi": "B. ⁵⁶Fe.",
       "en": "B. ⁵⁶Fe."
      },
      {
       "vi": "C. ²³⁵U.",
       "en": "C. ²³⁵U."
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
    "vi": "Tính trên mô phỏng",
    "en": "Work it out on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Năng lượng liên kết hạt nhân (mô phỏng của Góc Lý Tin)",
       "en": "Nuclear binding energy (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-nang-luong-lien-ket.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; ⁴He cho Δm ≈ 0,0304 u, W ≈ 28,3 MeV, W/A ≈ 7,07 MeV",
      "ds": [
       {
        "vi": "Chọn lần lượt ²H, ⁴He, ¹²C, ⁵⁶Fe, ²³⁵U; ghi Δm, W_lk, W_lk/A vào bảng.",
        "en": "Choose ²H, ⁴He, ¹²C, ⁵⁶Fe, ²³⁵U in turn; record Δm, W, W/A in the table."
       },
       {
        "vi": "Xem điểm của từng hạt nhân trên đường năng lượng liên kết riêng.",
        "en": "Find each nucleus on the binding-energy-per-nucleon curve."
       },
       {
        "vi": "Hạt nhân nào có W/A lớn nhất?",
        "en": "Which nucleus has the largest W/A?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Record the binding energy per nucleon.",
     "Ghi năng lượng liên kết riêng."
    ]
   ],
   "lenh": [
    [
     "Find the peak of the curve.",
     "Tìm đỉnh của đường cong."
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
        "vi": "Δm (u)",
        "en": "Δm (u)"
       },
       {
        "vi": "W_lk (MeV)",
        "en": "W (MeV)"
       },
       {
        "vi": "W_lk/A (MeV)",
        "en": "W/A (MeV)"
       }
      ],
      "hang": [
       [
        {
         "vi": "²H",
         "en": "²H"
        },
        {
         "vi": "0,00239",
         "en": "0.00239"
        },
        {
         "vi": "2,22",
         "en": "2.22"
        },
        {
         "vi": "1,11",
         "en": "1.11"
        }
       ],
       [
        {
         "vi": "⁴He",
         "en": "⁴He"
        },
        {
         "vi": "0,0304",
         "en": "0.0304"
        },
        {
         "vi": "28,3",
         "en": "28.3"
        },
        {
         "vi": "7,07",
         "en": "7.07"
        }
       ],
       [
        {
         "vi": "¹²C",
         "en": "¹²C"
        },
        {
         "vi": "0,0989",
         "en": "0.0989"
        },
        {
         "vi": "92,2",
         "en": "92.2"
        },
        {
         "vi": "7,68",
         "en": "7.68"
        }
       ],
       [
        {
         "vi": "⁵⁶Fe",
         "en": "⁵⁶Fe"
        },
        {
         "vi": "0,528",
         "en": "0.528"
        },
        {
         "vi": "492",
         "en": "492"
        },
        {
         "vi": "8,79",
         "en": "8.79"
        }
       ],
       [
        {
         "vi": "²³⁵U",
         "en": "²³⁵U"
        },
        {
         "vi": "1,92",
         "en": "1.92"
        },
        {
         "vi": "1784",
         "en": "1784"
        },
        {
         "vi": "7,59",
         "en": "7.59"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Iron has the largest binding energy per nucleon.",
     "Sắt có năng lượng liên kết riêng lớn nhất."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tự tính lại và vẽ đường cong",
    "en": "Recalculate and plot the curve"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tính lại cho ⁴He: Δm = 2·1,007276 + 2·1,008665 − m_He (m_He = 4,002603 − 2·0,000549). W = Δm·931,5.",
       "en": "Recalculate for ⁴He: Δm = 2 × 1.007276 + 2 × 1.008665 − m_He (m_He = 4.002603 − 2 × 0.000549). W = Δm × 931.5."
      },
      {
       "vi": "Vẽ W/A theo A cho năm hạt nhân.",
       "en": "Plot W/A against A for the five nuclei."
      },
      {
       "vi": "Hạt nhân nhẹ ghép lại hoặc hạt nhân nặng tách ra thì W/A tăng hay giảm?",
       "en": "When light nuclei join or heavy nuclei split, does W/A go up or down?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: Δm ≈ 0,0304 u, W ≈ 28,3 MeV khớp mô phỏng. Hai đầu đường cong thấp, đỉnh ở gần Fe: ghép hạt nhẹ hay tách hạt nặng đều làm W/A tăng, nên toả năng lượng.",
      "en": "Sample result: Δm ≈ 0.0304 u, W ≈ 28.3 MeV, matching the simulation. Both ends of the curve are low with a peak near Fe: joining light nuclei or splitting heavy ones raises W/A, so energy is released."
     }
    }
   ],
   "giang": [
    [
     "Both fission and fusion move towards the peak.",
     "Cả phân hạch và nhiệt hạch đều đi về phía đỉnh."
    ]
   ],
   "meo": "Năng lực số: công thức nhiều ô, biểu đồ phân tán."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Phản ứng hạt nhân và năng lượng liên kết",
    "en": "Nuclear reactions and binding energy"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Phản ứng hạt nhân bảo toàn số nucleon A, điện tích Z, năng lượng toàn phần và động lượng (không bảo toàn khối lượng).",
       "en": "Nuclear reactions conserve nucleon number A, charge Z, total energy and momentum (not mass)."
      },
      {
       "vi": "Độ hụt khối Δm = Zm_p + (A − Z)m_n − m_X. Năng lượng liên kết W_lk = Δm·c² (1 u·c² = 931,5 MeV).",
       "en": "Mass defect Δm = Zm_p + (A − Z)m_n − m_X. Binding energy W = Δm·c² (1 u·c² = 931.5 MeV)."
      },
      {
       "vi": "Năng lượng liên kết riêng W_lk/A càng lớn, hạt nhân càng bền; lớn nhất ở vùng A ≈ 50–80. Phân hạch (hạt nặng tách) và nhiệt hạch (hạt nhẹ ghép) đều toả năng lượng.",
       "en": "The larger W/A, the more stable the nucleus; it peaks around A ≈ 50–80. Fission (heavy nuclei split) and fusion (light nuclei join) both release energy."
      }
     ]
    }
   ],
   "giang": [
    [
     "Binding energy per nucleon measures stability.",
     "Năng lượng liên kết riêng cho biết độ bền."
    ]
   ],
   "lenh": [
    [
     "Explain why fusion releases energy.",
     "Giải thích vì sao nhiệt hạch toả năng lượng."
    ]
   ],
   "tu": [
    [
     "binding energy per nucleon",
     "/ˈbaɪndɪŋ ˈenədʒi pə ˈnjuːkliɒn/",
     "năng lượng liên kết riêng"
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
      "vi": "Tính năng lượng toả ra khi tạo một hạt nhân ⁴He từ các nucleon riêng lẻ. Tạo 1 g heli toả bao nhiêu năng lượng? (N_A = 6,02·10²³ mol⁻¹, 1 MeV = 1,6·10⁻¹³ J)",
      "en": "Find the energy released when one ⁴He nucleus forms from separate nucleons. How much for 1 g of helium? (N_A = 6.02 × 10²³ mol⁻¹, 1 MeV = 1.6 × 10⁻¹³ J)"
     }
    },
    {
     "ds": [
      {
       "vi": "Một hạt nhân: W ≈ 28,3 MeV.",
       "en": "One nucleus: W ≈ 28.3 MeV."
      },
      {
       "vi": "1 g heli có N = 6,02·10²³/4 ≈ 1,5·10²³ hạt nhân.",
       "en": "1 g of helium has N = 6.02 × 10²³/4 ≈ 1.5 × 10²³ nuclei."
      },
      {
       "vi": "E ≈ 1,5·10²³ · 28,3 · 1,6·10⁻¹³ ≈ 6,8·10¹¹ J.",
       "en": "E ≈ 1.5 × 10²³ × 28.3 × 1.6 × 10⁻¹³ ≈ 6.8 × 10¹¹ J."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "One gram releases about as much energy as burning tens of tonnes of coal.",
     "Một gam toả năng lượng cỡ đốt hàng chục tấn than."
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
      "vi": "Câu hỏi: ⁵⁶Fe hay ²³⁵U bền hơn? Chatbot: “²³⁵U có năng lượng liên kết 1784 MeV, lớn hơn nhiều so với 492 MeV của ⁵⁶Fe, nên ²³⁵U bền hơn.”",
      "en": "Question: which is more stable, ⁵⁶Fe or ²³⁵U? A chatbot: “²³⁵U has a binding energy of 1784 MeV, far more than ⁵⁶Fe's 492 MeV, so ²³⁵U is more stable.”"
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
        "vi": "So độ bền phải dùng năng lượng liên kết riêng: Fe 8,79 MeV > U 7,59 MeV, nên Fe bền hơn.",
        "en": "Stability must be compared using binding energy per nucleon: Fe 8.79 MeV > U 7.59 MeV, so Fe is more stable."
       },
       {
        "vi": "Số liệu năng lượng sai.",
        "en": "The energy figures are wrong."
       },
       {
        "vi": "Phải so khối lượng.",
        "en": "It should compare masses."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hạt nhân nhiều nucleon thì tổng năng lượng liên kết lớn, nhưng mỗi nucleon liên kết yếu hơn. Đường cong trên mô phỏng cho thấy Fe ở gần đỉnh.",
       "en": "A nucleus with many nucleons has a large total, but each nucleon is held less tightly. The curve on the simulation shows Fe near the top."
      }
     }
    }
   ],
   "giang": [
    [
     "Compare per nucleon, not the total.",
     "So theo từng nucleon, không so tổng."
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
       "vi": "Trong phản ứng ²³⁵U + n → ¹⁴⁰Xe + ⁹⁴Sr + x·n, x bằng",
       "en": "In ²³⁵U + n → ¹⁴⁰Xe + ⁹⁴Sr + x·n, x is"
      },
      "chon": [
       {
        "vi": "2.",
        "en": "2."
       },
       {
        "vi": "1.",
        "en": "1."
       },
       {
        "vi": "3.",
        "en": "3."
       },
       {
        "vi": "0.",
        "en": "0."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bảo toàn số nucleon: 235 + 1 = 140 + 94 + x nên x = 2.",
       "en": "Conservation of nucleon number: 235 + 1 = 140 + 94 + x, so x = 2."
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
     "Balance the nucleon numbers first.",
     "Cân bằng số nucleon trước."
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
    "vi": "Năng lượng hạt nhân quanh ta",
    "en": "Nuclear energy around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhà máy điện hạt nhân dùng phân hạch ²³⁵U có điều khiển; thanh điều khiển hấp thụ bớt neutron để phản ứng không tăng vọt.",
       "en": "Nuclear power stations use controlled fission of ²³⁵U; control rods absorb neutrons so the reaction does not run away."
      },
      {
       "vi": "Mặt Trời toả năng lượng nhờ nhiệt hạch hiđrô thành heli.",
       "en": "The Sun shines by fusing hydrogen into helium."
      },
      {
       "vi": "Việt Nam có lò phản ứng nghiên cứu Đà Lạt, dùng sản xuất đồng vị phóng xạ cho y tế.",
       "en": "Việt Nam has the Đà Lạt research reactor, which makes radioisotopes for medicine."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: ưu và nhược điểm của điện hạt nhân so với nhiệt điện than.",
      "en": "Discuss: pros and cons of nuclear power compared with coal power."
     }
    }
   ],
   "giang": [
    [
     "Control rods keep the chain reaction steady.",
     "Thanh điều khiển giữ phản ứng dây chuyền ổn định."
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
        "nuclear reaction",
        "phản ứng hạt nhân"
       ],
       [
        "mass defect",
        "độ hụt khối"
       ],
       [
        "binding energy",
        "năng lượng liên kết"
       ],
       [
        "binding energy per nucleon",
        "năng lượng liên kết riêng"
       ],
       [
        "nuclear fission",
        "phản ứng phân hạch"
       ],
       [
        "nuclear fusion",
        "phản ứng tổng hợp hạt nhân / nhiệt hạch"
       ],
       [
        "unified atomic mass unit",
        "đơn vị khối lượng nguyên tử thống nhất"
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
       "vi": "Viết công thức độ hụt khối và năng lượng liên kết, đọc bằng tiếng Anh.",
       "en": "Write the formulas for mass defect and binding energy and read them in English."
      },
      {
       "vi": "Đại lượng nào cho biết độ bền của hạt nhân?",
       "en": "Which quantity tells you how stable a nucleus is?"
      },
      {
       "vi": "Vì sao cả phân hạch và nhiệt hạch đều toả năng lượng?",
       "en": "Why do both fission and fusion release energy?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Gợi ý câu 3: cả hai đều tạo ra hạt nhân có năng lượng liên kết riêng lớn hơn.",
      "en": "Hint for question 3: both make nuclei with a larger binding energy per nucleon."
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
      "vi": "Bài sau: ôn tập chương Vật lí hạt nhân. Về nhà làm đề tự luyện Bài 22 trên Góc Lý Tin.",
      "en": "Next lesson: Nuclear physics review. At home, do the Lesson 22 practice test on Góc Lý Tin."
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
