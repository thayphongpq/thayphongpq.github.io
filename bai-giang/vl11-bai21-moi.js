/* Bài giảng song ngữ – Bài 21. Tụ điện – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai21.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng Q = C·U, W = CU²/2: C₁ = 2 μF: U = 2; 4; 6; 8 V → Q = 4; 8; 12; 16 μC, W = 4; 16; 36; 64 μJ. C₁ = 2, C₂ = 3 μF, U = 6 V: nối tiếp C_b = 1,2 μF, Q = 7,2 μC (U₁ = 3,6 V, U₂ = 2,4 V), W = 21,6 μJ; song song C_b = 5 μF, Q = 30 μC, W = 90 μJ. AI cộng tụ nối tiếp như điện trở: 5 μF (sai, đúng 1,2). Ví dụ C = 10 μF, U = 12 V: Q = 120 μC, W = 720 μJ. Máy khử rung: 32 μF ở 5000 V → W = 400 J.
   Bài cũ vl11-bai21 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai21-moi",
 "tomTat": "../#/bai/bai-21-tu-dien",
 "tieuDe": {
  "vi": "Bài 21. Tụ điện (khung Góc Lý Tin)",
  "en": "Lesson 21. Capacitors (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 25–26 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một tụ điện tháo từ bo mạch cũ (đã xả điện), ảnh máy khử rung tim tự động (AED).",
     "en": "A capacitor from an old circuit board (discharged), a picture of an automated external defibrillator (AED)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 21 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “A capacitor stores charge and energy” và cách đọc thông số “two microfarads, two hundred volts”. Lớp khá: Mức 3 – nhóm làm slide/infographic tiếng Anh “Some uses of capacitors in daily life” theo mẫu báo cáo SGK tr.88 và trình bày 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 21 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “A capacitor stores charge and energy” and reading ratings aloud (“two microfarads, two hundred volts”). Stronger classes: Level 3 – groups make an English slide deck or infographic “Some uses of capacitors in daily life” with the report template on p.88 and give a 2-minute talk. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "3 từ đầu (capacitor, dielectric, capacitance) lấy đúng bảng từ vựng Lesson 21 – Capacitor, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); bảng của Bộ chỉ có 3 từ nên tổ thêm 4 từ theo cùng mẫu (farad, plate, in series, in parallel) – câu ví dụ tự soạn theo SGK.",
   "tuVung": [
    {
     "tu": "capacitor",
     "am": "/kəˈpæsɪtə(r)/",
     "nghia": "tụ điện",
     "cau": "A capacitor is an electrical component that stores electrical charge and energy in an electric field."
    },
    {
     "tu": "dielectric",
     "am": "/ˌdaɪɪˈlektrɪk/",
     "nghia": "chất điện môi",
     "cau": "A dielectric is an insulating material placed between the plates of a capacitor to increase its capacitance."
    },
    {
     "tu": "capacitance",
     "am": "/kəˈpæsɪtəns/",
     "nghia": "điện dung",
     "cau": "Capacitance is the amount of charge stored by a capacitor per unit potential difference across it."
    },
    {
     "tu": "farad (F)",
     "am": "/ˈfærəd/",
     "nghia": "fara (đơn vị điện dung)",
     "cau": "One farad is the capacitance of a capacitor that stores a charge of one coulomb when the potential difference is one volt."
    },
    {
     "tu": "plate",
     "am": "/pleɪt/",
     "nghia": "bản tụ",
     "cau": "When the capacitor is charged, one plate carries a charge +Q and the other plate carries −Q."
    },
    {
     "tu": "in series",
     "am": "/ɪn ˈsɪəriːz/",
     "nghia": "(ghép) nối tiếp",
     "cau": "Capacitors connected in series all store the same charge."
    },
    {
     "tu": "in parallel",
     "am": "/ɪn ˈpærəlel/",
     "nghia": "(ghép) song song",
     "cau": "Capacitors connected in parallel all have the same potential difference across them."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu tạo, chức năng",
       "en": "Describing structure and function"
      },
      "mau": [
       "A capacitor consists of two conductors separated by a dielectric.",
       "A capacitor is used to store charge and energy."
      ]
     },
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng, đọc thông số",
       "en": "Defining a quantity and reading ratings"
      },
      "mau": [
       "Capacitance is defined as the charge on one plate divided by the potential difference between the plates.",
       "This capacitor is rated two microfarads, two hundred volts."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh hai cách ghép",
       "en": "Comparing two arrangements"
      },
      "mau": [
       "In series, the total capacitance is smaller than each capacitor.",
       "In parallel, the total capacitance is larger, so the combination stores more charge at the same voltage."
      ]
     },
     {
      "chucNang": {
       "vi": "Lập luận về tỉ lệ, năng lượng",
       "en": "Reasoning about energy and proportions"
      },
      "mau": [
       "If the voltage is doubled, the stored energy becomes four times larger.",
       "The energy stored equals the area under the U–Q graph."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi đọc thông số trên vỏ tụ, mô tả quá trình tích điện – phóng điện, so sánh ghép nối tiếp và song song, trình bày bài tập ví dụ, báo cáo ứng dụng của tụ điện, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they read capacitor ratings, describe charging and discharging, compare series and parallel, present the worked example, report on uses of capacitors, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Cấu tạo, kí hiệu, tích – phóng điện của tụ điện; điện dung C = Q/U, đơn vị fara; hiệu điện thế tối đa; ghép nối tiếp, song song; năng lượng W = QU/2 = Q²/(2C) = CU²/2; ứng dụng.",
     "en": "The structure, symbol, charging and discharging of a capacitor; capacitance C = Q/U, the farad; the maximum voltage; series and parallel combinations; energy W = QU/2 = Q²/(2C) = CU²/2; applications."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để đọc thông số, mô tả, so sánh và lập luận trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to read ratings, describe, compare and reason in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ thông số thực tế đến khái niệm điện dung; suy luận công thức ghép tụ từ bảo toàn điện tích và cộng hiệu điện thế; tính năng lượng bằng diện tích dưới đồ thị U – Q; đánh giá dự đoán của mô hình AI; phân tích ảnh hưởng của công nghệ lưu trữ năng lượng.",
     "en": "From real ratings to the idea of capacitance; deriving the combination rules from charge conservation and adding voltages; finding energy from the area under the U–Q graph; judging an AI model's prediction; analysing the impact of energy-storage technology."
    },
    "culture": {
     "vi": "Tụ điện trong quạt điện, tủ lạnh, ti vi ở gia đình; đèn flash, máy khử rung tim, máy hàn bu-lông; tia sét; đơn vị fara mang tên nhà khoa học Michael Faraday.",
     "en": "Capacitors in home fans, fridges and TVs; camera flashes, heart defibrillators, stud welders; lightning; the farad, named after the scientist Michael Faraday."
    }
   },
   "phieu": {
    "tomTat": [
     "A capacitor consists of two conductors (plates) placed close together and separated by an insulator (a dielectric). It stores charge and energy.",
     "Capacitance C of a capacitor is defined as the amount of charge Q stored on one plate per unit potential difference U across the plates: C = Q/U. The farad (F) is the unit of capacitance; 1 μF = 10⁻⁶ F, 1 nF = 10⁻⁹ F, 1 pF = 10⁻¹² F.",
     "Capacitors in series: Q = Q₁ = Q₂ = …; U = U₁ + U₂ + …; 1/C = 1/C₁ + 1/C₂ + … Capacitors in parallel: U = U₁ = U₂ = …; Q = Q₁ + Q₂ + …; C = C₁ + C₂ + …",
     "Energy stored in a capacitor: W = QU/2 = Q²/(2C) = CU²/2. Capacitors are used to store and to provide energy to the circuit."
    ],
    "viDu": {
     "de": "A 4.0 μF capacitor is charged to 12 V and then disconnected from the battery. It is connected in parallel with an uncharged 2.0 μF capacitor. Calculate the final common potential difference across the capacitors.",
     "buoc": [
      "Step 1 – Initial charge: Q = C₁U₀ = 4.0 × 10⁻⁶ × 12 = 4.8 × 10⁻⁵ C (48 μC).",
      "Step 2 – The charge is conserved and is shared; the total capacitance after connection is C = C₁ + C₂ = 6.0 μF.",
      "Step 3 – Final potential difference: U = Q/C = 48 μC/6.0 μF = 8.0 V."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The potential difference across a capacitor is doubled. The capacitance of the capacitor",
      "chon": [
       "is doubled.",
       "is halved.",
       "stays the same.",
       "becomes four times larger."
      ],
      "dung": 2,
      "dap": "C. Capacitance depends on the capacitor itself (plates, dielectric), not on U; the charge Q doubles instead."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "capacitor",
        "tụ điện"
       ],
       [
        "dielectric",
        "chất điện môi"
       ],
       [
        "capacitance",
        "điện dung"
       ],
       [
        "in parallel",
        "(ghép) song song"
       ]
      ],
      "dap": "1 – tụ điện; 2 – chất điện môi; 3 – điện dung; 4 – (ghép) song song."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The unit of capacitance is the ______. Capacitors in ______ store the same charge; capacitors in ______ have the same potential difference.",
      "dap": "farad (F); series; parallel."
     },
     {
      "loai": "dungSai",
      "de": "A capacitor is labelled “2 μF – 200 V”.",
      "y": [
       {
        "en": "Its capacitance is 2 × 10⁻⁶ F.",
        "dung": true
       },
       {
        "en": "It can safely be connected to a 250 V supply.",
        "dung": false
       },
       {
        "en": "At 36 V it stores a charge of 72 μC.",
        "dung": true
       },
       {
        "en": "At its maximum voltage it stores an energy of 0.4 J.",
        "dung": false
       }
      ],
      "dap": "a True. b False: 250 V is above the maximum voltage, the dielectric may break down. c True: Q = 2 × 10⁻⁶ × 36 = 7.2 × 10⁻⁵ C. d False: W = CU²/2 = 2 × 10⁻⁶ × 200²/2 = 0.04 J."
     },
     {
      "loai": "tinh",
      "de": "Three capacitors have capacitances of 2.0 μF, 3.0 μF and 6.0 μF. a) Calculate the equivalent capacitance when they are connected in series. b) Calculate the equivalent capacitance when they are connected in parallel. c) Which arrangement stores more charge at the same voltage?",
      "dap": "a) 1/C = 1/2 + 1/3 + 1/6 = 1 → C = 1.0 μF. b) C = 2 + 3 + 6 = 11 μF. c) Parallel (11 μF > 1.0 μF)."
     },
     {
      "loai": "tinh",
      "de": "A 2.0 μF capacitor is connected in series with a parallel pair of 5.0 μF and 3.0 μF capacitors. The combination is connected to a 240 V supply. Calculate the charge on and the potential difference across each capacitor.",
      "dap": "Parallel pair: 8.0 μF. Total: C = 2.0 × 8.0/(2.0 + 8.0) = 1.6 μF; Q = 1.6 μF × 240 V = 384 μC. 2.0 μF: Q = 384 μC, U = 192 V. Parallel pair: U = 48 V; 5.0 μF: Q = 240 μC; 3.0 μF: Q = 144 μC."
     },
     {
      "loai": "tinh",
      "de": "In the worked example, calculate the energy stored before and after the connection. How much energy is lost?",
      "dap": "Before: W₀ = C₁U₀²/2 = 4.0 × 10⁻⁶ × 12²/2 = 2.88 × 10⁻⁴ J (288 μJ). After: W = CU²/2 = 6.0 × 10⁻⁶ × 8.0²/2 = 1.92 × 10⁻⁴ J (192 μJ). Lost: 96 μJ (as heat in the wires and as radiation)."
     },
     {
      "loai": "tinh",
      "de": "A capacitor of 1000 μF is used to deliver energy to a circuit. a) Calculate the energy stored when it is charged to 20 V. b) Calculate the voltage needed to store 0.80 J.",
      "dap": "a) W = CU²/2 = 1.0 × 10⁻³ × 20²/2 = 0.20 J. b) U = √(2W/C) = √(2 × 0.80/1.0 × 10⁻³) = 40 V."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why a capacitor rated “2 μF – 200 V” must not be connected to a 300 V supply.",
      "dap": "Above 200 V the electric field in the dielectric is too strong: the bonds in the dielectric break, free charges appear, and the dielectric becomes a conductor (breakdown). The capacitor is damaged and may short-circuit."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 21, Lesson 21 – Capacitor, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ dạng ví dụ mẫu (nối tụ đã tích điện với tụ chưa tích điện) và 4 câu hỏi của tài liệu (ghép tụ; sơ đồ 2,0 μF, 5,0 μF, 3,0 μF với 240 V; năng lượng hao hụt; tụ cấp năng lượng) – tài liệu mất số liệu nên tự chọn và đã tính: 8,0 V; 1,0 μF, 11 μF; 1,6 μF, 384 μC, 192 V, 48 V, 240 μC, 144 μC; 288 μJ, 192 μJ, 96 μJ; 0,20 J, 40 V. Thêm câu chọn, nối cột, điền khuyết, đúng/sai (theo câu hỏi 1 SGK tr.85)."
   },
   "docCongThuc": [
    [
     "C = Q/U",
     "C equals Q over U",
     "Capacitance: the charge on one plate divided by the potential difference."
    ],
    [
     "1 μF = 10⁻⁶ F",
     "one microfarad equals ten to the minus six farads",
     "Common units: microfarad, nanofarad (10⁻⁹ F), picofarad (10⁻¹² F)."
    ],
    [
     "1/C = 1/C₁ + 1/C₂ + …",
     "one over C equals one over C one plus one over C two, and so on",
     "Capacitors in series."
    ],
    [
     "C = C₁ + C₂ + …",
     "C equals C one plus C two, and so on",
     "Capacitors in parallel."
    ],
    [
     "W = QU/2 = Q²/(2C) = CU²/2",
     "W equals Q U over two, equals Q squared over two C, equals C U squared over two",
     "The energy stored in a charged capacitor."
    ],
    [
     "2 μF – 200 V",
     "two microfarads, two hundred volts",
     "Reading the ratings printed on a capacitor."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả được cấu tạo, kí hiệu của tụ điện, quá trình tích điện và phóng điện; nêu được định nghĩa điện dung, đơn vị fara; đọc được thông số trên vỏ tụ.",
      "en": "Describes the structure and symbol of a capacitor, charging and discharging; defines capacitance and the farad; reads the ratings on a capacitor."
     },
     {
      "vi": "Vận dụng được công thức điện dung của bộ tụ ghép nối tiếp, ghép song song.",
      "en": "Uses the formulae for capacitors in series and in parallel."
     },
     {
      "vi": "Vận dụng được công thức năng lượng của tụ điện; giải thích được ứng dụng (máy hàn, đèn flash, khởi động động cơ, tia sét).",
      "en": "Uses the energy formulae of a capacitor; explains applications (welders, flashes, motor starting, lightning)."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: capacitor, dielectric, capacitance, farad, plate, in series, in parallel, charge, discharge.",
      "en": "Uses the key words correctly: capacitor, dielectric, capacitance, farad, plate, in series, in parallel, charge, discharge."
     },
     {
      "vi": "Đọc được thông số “two microfarads, two hundred volts” và công thức “C equals Q over U”.",
      "en": "Reads “two microfarads, two hundred volts” and “C equals Q over U” aloud."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “A capacitor consists of two … separated by a …”.",
      "en": "Complete: “A capacitor consists of two … separated by a …”."
     },
     {
      "vi": "Hai tụ 3 μF và 6 μF ghép nối tiếp; điện dung của bộ? (Đáp số: 2 μF)",
      "en": "3 μF and 6 μF capacitors are connected in series. What is the total capacitance? (Answer: 2 μF)"
     },
     {
      "vi": "Hiệu điện thế giữa hai bản tụ tăng 3 lần thì năng lượng của tụ thay đổi thế nào? (Đáp số: tăng 9 lần)",
      "en": "The voltage across a capacitor is tripled. How does the stored energy change? (Answer: 9 times larger)"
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
     "vi": "Gợi tò mò về tích trữ năng lượng điện; dự đoán.",
     "en": "Spark curiosity about storing electrical energy; predict."
    },
    "noiDung": {
     "vi": "Hiện tượng đèn flash, máy khử rung tim; câu dự đoán.",
     "en": "Camera flash and defibrillator; prediction question."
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
     "vi": "Đo Q theo U; so sánh một tụ, nối tiếp, song song.",
     "en": "Measure Q against U; compare one capacitor, series and parallel."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-tu-dien; bảng số liệu.",
     "en": "Simulation vl11-tu-dien; data table."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Vẽ Q – U, tìm C; kiểm tra công thức ghép tụ, năng lượng.",
     "en": "Plot Q – U and find C; check the combination and energy formulas."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
    },
    "sanPham": {
     "vi": "C = 2 μF; C_nt = 1,2 μF; C_ss = 5 μF.",
     "en": "C = 2 μF; series 1.2 μF; parallel 5 μF."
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
     "vi": "Kiến thức: tụ điện, điện dung, ghép tụ và năng lượng tụ điện",
     "en": "Explain: capacitors, capacitance, combinations and stored energy"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu C = Q/U, ghép tụ, W = CU²/2 song ngữ; giải ví dụ.",
     "en": "State C = Q/U, combinations and W = CU²/2 in both languages; solve an example."
    },
    "noiDung": {
     "vi": "Kiến thức; ví dụ 10 μF, 12 V.",
     "en": "Concepts; the 10 μF, 12 V example."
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Phản biện lời giải AI cộng tụ nối tiếp như điện trở.",
     "en": "Question an AI solution that adds series capacitors like resistors."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, C_b đúng 1,2 μF.",
     "en": "The mistake named and the right 1.2 μF."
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
     "vi": "Luyện tập, vận dụng vào máy khử rung, màn hình cảm ứng; an toàn; củng cố từ vựng.",
     "en": "Practise and apply to defibrillators and touch screens; safety; review vocabulary."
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
    "vi": "Chương III. Điện trường",
    "en": "Chapter III. Electric field"
   },
   "tieu": {
    "vi": "Bài 21. Tụ điện",
    "en": "Lesson 21. Capacitors"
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
      "vi": "Hiện tượng thật (đèn flash, máy khử rung tim) → nạp điện cho tụ trên mô phỏng → tự rút ra Q = CU và cách ghép tụ → kiểm chứng, phản biện cùng AI",
      "en": "Real-life devices (camera flash, defibrillator) → charge capacitors on the simulation → find Q = CU and how capacitors combine → check and question it with AI"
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
     "Good morning, class. How does a camera flash store enough energy for a bright burst of light?",
     "Chào cả lớp. Đèn flash máy ảnh tích đủ năng lượng cho một chớp sáng mạnh bằng cách nào?"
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
     "capacitor",
     "/kəˈpæsɪtə(r)/",
     "tụ điện"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-tu-dien (tụ C₁, C₂ từ 1 đến 10 μF, nguồn 0–12 V; một tụ, nối tiếp, song song; hiện Q, W của từng tụ). Bài này chưa có video thật phù hợp, phần khởi động dùng hiện tượng đời sống. Bài cũ (vl11-bai21) vẫn giữ để so sánh."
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
       "vi": "**Mô tả** cấu tạo tụ điện và công dụng tích điện, tích năng lượng.",
       "en": "**Describe** how a capacitor is built and how it stores charge and energy."
      },
      {
       "vi": "**Nạp điện cho tụ trên mô phỏng**, đo Q theo U, so sánh tụ nối tiếp và song song bằng bảng tính.",
       "en": "**Charge capacitors on the simulation**, measure Q against U and compare series and parallel in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** điện dung C = Q/U, công thức ghép tụ, năng lượng tụ điện.",
       "en": "**State C = Q/U, the combination formulas and the energy stored, in Vietnamese and in English**."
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
         "vi": "Tìm hiểu đèn flash, máy khử rung tim; dự đoán",
         "en": "Look at camera flashes and defibrillators; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Nạp điện, đo Q trên mô phỏng",
         "en": "Charge and measure Q on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: Q – U, ghép tụ",
         "en": "Spreadsheet: Q – U, combinations"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Tụ điện, điện dung song ngữ",
         "en": "Capacitors and capacitance in two languages"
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
         "vi": "Đề có lời giải trên trang, màn hình cảm ứng",
         "en": "Practice test with solutions on the site, touch screens"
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
         "vi": "Tìm kiếm, lọc và chọn nguồn thông tin tin cậy về ứng dụng của tụ điện (mạch lọc, tích trữ năng lượng).",
         "en": "Search for, filter and choose reliable information about uses of capacitors (filter circuits, energy storage)."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo và chỉnh sửa slide hoặc infographic báo cáo về ứng dụng và nguyên lí tích trữ năng lượng của tụ điện.",
         "en": "Create and edit slides or an infographic reporting on the uses of capacitors and how they store energy."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến (Padlet, Google Docs) để nhóm cùng giải bài toán ghép tụ nối tiếp, song song.",
         "en": "Suggest online collaboration tools (Padlet, Google Docs) for the group to solve series and parallel capacitor problems together."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng mô phỏng (có thể tích hợp AI) khảo sát điện dung khi thay đổi cấu tạo tụ; đánh giá được mô hình giả lập có đúng không.",
         "en": "Use a simulation (possibly AI-based) to explore how capacitance changes with the structure of the capacitor; judge whether a model is correct."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của công nghệ lưu trữ năng lượng (có AI hỗ trợ) tới điện thoại, ô tô điện và cuộc sống con người.",
         "en": "Analyse how energy-storage technology (supported by AI) affects phones, electric cars and people's lives."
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
         "vi": "capacitor",
         "en": "capacitor"
        },
        {
         "vi": "/kəˈpæsɪtə(r)/",
         "en": "/kəˈpæsɪtə(r)/"
        },
        {
         "vi": "tụ điện",
         "en": "tụ điện"
        }
       ],
       [
        {
         "vi": "dielectric",
         "en": "dielectric"
        },
        {
         "vi": "/ˌdaɪɪˈlektrɪk/",
         "en": "/ˌdaɪɪˈlektrɪk/"
        },
        {
         "vi": "chất điện môi",
         "en": "chất điện môi"
        }
       ],
       [
        {
         "vi": "capacitance",
         "en": "capacitance"
        },
        {
         "vi": "/kəˈpæsɪtəns/",
         "en": "/kəˈpæsɪtəns/"
        },
        {
         "vi": "điện dung",
         "en": "điện dung"
        }
       ],
       [
        {
         "vi": "farad (F)",
         "en": "farad (F)"
        },
        {
         "vi": "/ˈfærəd/",
         "en": "/ˈfærəd/"
        },
        {
         "vi": "fara (đơn vị điện dung)",
         "en": "fara (đơn vị điện dung)"
        }
       ],
       [
        {
         "vi": "plate",
         "en": "plate"
        },
        {
         "vi": "/pleɪt/",
         "en": "/pleɪt/"
        },
        {
         "vi": "bản tụ",
         "en": "bản tụ"
        }
       ],
       [
        {
         "vi": "in series",
         "en": "in series"
        },
        {
         "vi": "/ɪn ˈsɪəriːz/",
         "en": "/ɪn ˈsɪəriːz/"
        },
        {
         "vi": "(ghép) nối tiếp",
         "en": "(ghép) nối tiếp"
        }
       ],
       [
        {
         "vi": "in parallel",
         "en": "in parallel"
        },
        {
         "vi": "/ɪn ˈpærəlel/",
         "en": "/ɪn ˈpærəlel/"
        },
        {
         "vi": "(ghép) song song",
         "en": "(ghép) song song"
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
     "capacitor",
     "/kəˈpæsɪtə(r)/",
     "tụ điện"
    ],
    [
     "dielectric",
     "/ˌdaɪɪˈlektrɪk/",
     "chất điện môi"
    ],
    [
     "capacitance",
     "/kəˈpæsɪtəns/",
     "điện dung"
    ],
    [
     "farad (F)",
     "/ˈfærəd/",
     "fara (đơn vị điện dung)"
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
    "vi": "Hiện tượng thật: đèn flash và máy khử rung tim",
    "en": "Real life: camera flashes and defibrillators"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đèn flash máy ảnh: pin nhỏ 3 V nạp từ từ cho một linh kiện trong vài giây, rồi linh kiện đó xả hết năng lượng trong khoảng 1/1000 s tạo chớp sáng rất mạnh.",
       "en": "A camera flash: a small 3 V battery slowly charges a component for a few seconds, which then releases all its energy in about 1/1000 s as a very bright flash."
      },
      {
       "vi": "Máy khử rung tim (AED) ở sân bay, trường học: nạp vài trăm jun rồi phóng qua ngực để tim đập lại bình thường.",
       "en": "Defibrillators (AEDs) in airports and schools charge to a few hundred joules, then discharge through the chest to restore a normal heartbeat."
      },
      {
       "vi": "Linh kiện tích rồi xả năng lượng điện ấy là tụ điện.",
       "en": "The component that stores and releases this energy is a capacitor."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tụ điện khác pin ở chỗ",
       "en": "A capacitor differs from a battery because it"
      },
      "chon": [
       {
        "vi": "tích điện và xả năng lượng rất nhanh.",
        "en": "stores charge and releases energy very quickly."
       },
       {
        "vi": "tạo ra năng lượng từ phản ứng hoá học.",
        "en": "makes energy from a chemical reaction."
       },
       {
        "vi": "không bao giờ hết điện.",
        "en": "never runs out."
       },
       {
        "vi": "chỉ dùng được một lần.",
        "en": "can only be used once."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Pin cấp năng lượng lâu dài nhờ hoá năng; tụ chỉ tích điện tích rồi xả ra rất nhanh. Hôm nay ta đo xem tụ tích được bao nhiêu điện tích.",
       "en": "A battery supplies energy for a long time from chemical energy; a capacitor only stores charge and releases it very fast. Today we measure how much charge it holds."
      }
     }
    }
   ],
   "giang": [
    [
     "A capacitor stores charge and releases it quickly.",
     "Tụ điện tích điện và xả rất nhanh."
    ]
   ],
   "meo": "An toàn: tụ trong đèn flash, ti vi cũ có thể giữ điện áp cao sau khi tắt; không tự tháo."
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
      "vi": "Mắc hai tụ 2 μF và 3 μF nối tiếp. Điện dung của bộ tụ",
      "en": "Connect a 2 μF and a 3 μF capacitor in series. The combined capacitance is"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 5 μF.",
       "en": "A. 5 μF."
      },
      {
       "vi": "B. nhỏ hơn 2 μF.",
       "en": "B. less than 2 μF."
      },
      {
       "vi": "C. 2,5 μF.",
       "en": "C. 2.5 μF."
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
   "meo": "Đáp án B (1,2 μF). Nhiều em chọn A vì quen ghép điện trở."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Nạp điện cho tụ trên mô phỏng",
    "en": "Charge capacitors on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tụ điện – nạp điện và ghép tụ (mô phỏng của Góc Lý Tin)",
       "en": "Capacitors – charging and combining (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-tu-dien.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; Q = C·U, W = CU²/2; nối tiếp 2 μF và 3 μF cho 1,2 μF",
      "ds": [
       {
        "vi": "Chọn Một tụ C₁ = 2,0 μF. Đổi U = 2; 4; 6; 8 V, mỗi lần ghi Q và W.",
        "en": "Choose C₁ only, 2.0 μF. Change U to 2, 4, 6, 8 V and record Q and W each time."
       },
       {
        "vi": "Đặt C₂ = 3,0 μF, U = 6 V. Chọn nối tiếp, rồi song song: ghi C_b, Q, W.",
        "en": "Set C₂ = 3.0 μF, U = 6 V. Choose series, then parallel: record C_b, Q and W."
       },
       {
        "vi": "Ở cách nối tiếp, đọc hiệu điện thế trên từng tụ.",
        "en": "In series, read the voltage across each capacitor."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the charge on each plate.",
     "Đọc điện tích trên mỗi bản tụ."
    ]
   ],
   "lenh": [
    [
     "Record six readings, please.",
     "Các em ghi sáu số đo."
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
        "vi": "Cách mắc",
        "en": "Arrangement"
       },
       {
        "vi": "U (V)",
        "en": "U (V)"
       },
       {
        "vi": "C_b (μF)",
        "en": "C_b (μF)"
       },
       {
        "vi": "Q (μC)",
        "en": "Q (μC)"
       },
       {
        "vi": "W (μJ)",
        "en": "W (μJ)"
       }
      ],
      "hang": [
       [
        {
         "vi": "một tụ",
         "en": "one"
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
         "vi": "4",
         "en": "4"
        }
       ],
       [
        {
         "vi": "một tụ",
         "en": "one"
        },
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "16",
         "en": "16"
        }
       ],
       [
        {
         "vi": "một tụ",
         "en": "one"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "36",
         "en": "36"
        }
       ],
       [
        {
         "vi": "một tụ",
         "en": "one"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "16",
         "en": "16"
        },
        {
         "vi": "64",
         "en": "64"
        }
       ],
       [
        {
         "vi": "nối tiếp",
         "en": "series"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "1,2",
         "en": "1.2"
        },
        {
         "vi": "7,2",
         "en": "7.2"
        },
        {
         "vi": "21,6",
         "en": "21.6"
        }
       ],
       [
        {
         "vi": "song song",
         "en": "parallel"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "90",
         "en": "90"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Nối tiếp: U₁ = 3,6 V, U₂ = 2,4 V, hai tụ cùng điện tích 7,2 μC.",
      "en": "In series: U₁ = 3.6 V, U₂ = 2.4 V, both carry 7.2 μC."
     }
    }
   ],
   "giang": [
    [
     "Doubling the voltage doubles the charge.",
     "Hiệu điện thế gấp đôi, điện tích gấp đôi."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tìm điện dung và quy luật ghép tụ",
    "en": "Find the capacitance and the combination rules"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ Q theo U cho tụ C₁: đường thẳng qua gốc, hệ số góc là C.",
       "en": "Plot Q against U for C₁: a straight line through the origin; the gradient is C."
      },
      {
       "vi": "Vẽ W theo U²: hệ số góc bằng C/2.",
       "en": "Plot W against U²: the gradient is C/2."
      },
      {
       "vi": "Kiểm tra: 1/C_nt = 1/C₁ + 1/C₂ và C_ss = C₁ + C₂ với số đo.",
       "en": "Check 1/C_series = 1/C₁ + 1/C₂ and C_parallel = C₁ + C₂ against the readings."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: C = 2,0 μF; 1/2 + 1/3 = 5/6 → 1,2 μF; 2 + 3 = 5 μF.",
      "en": "Sample result: C = 2.0 μF; 1/2 + 1/3 = 5/6 → 1.2 μF; 2 + 3 = 5 μF."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tụ thật ghi 2 μF ± 10 %. Đo được C = 2,15 μF. Kết luận?",
       "en": "A real capacitor is marked 2 μF ± 10 %. You measure 2.15 μF. Conclusion?"
      },
      "chon": [
       {
        "vi": "Nằm trong dung sai ghi trên tụ, tụ tốt.",
        "en": "It is within the marked tolerance; the capacitor is fine."
       },
       {
        "vi": "Tụ hỏng.",
        "en": "The capacitor is faulty."
       },
       {
        "vi": "Công thức sai.",
        "en": "The formula is wrong."
       },
       {
        "vi": "Phải đo lại 100 lần.",
        "en": "Measure 100 more times."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "2,15 lệch 7,5 % so với 2,0, nhỏ hơn dung sai 10 %.",
       "en": "2.15 is 7.5 % above 2.0, inside the 10 % tolerance."
      }
     }
    }
   ],
   "giang": [
    [
     "The gradient of Q against U is the capacitance.",
     "Hệ số góc của Q theo U là điện dung."
    ]
   ]
  },
  {
   "phut": 10,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tụ điện và điện dung",
    "en": "Capacitors and capacitance"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tụ điện gồm hai vật dẫn đặt gần nhau, ngăn cách bởi lớp điện môi. Điện dung C = Q/U, đơn vị fara (F).",
       "en": "A capacitor is two conductors close together, separated by a dielectric. Capacitance C = Q/U, unit farad (F)."
      },
      {
       "vi": "Ghép nối tiếp: 1/C_b = 1/C₁ + 1/C₂, cùng Q. Ghép song song: C_b = C₁ + C₂, cùng U. Năng lượng: W = CU²/2 = QU/2.",
       "en": "Series: 1/C_b = 1/C₁ + 1/C₂, same Q. Parallel: C_b = C₁ + C₂, same U. Energy: W = CU²/2 = QU/2."
      }
     ]
    },
    {
     "p": {
      "vi": "Mỗi tụ có hiệu điện thế giới hạn; vượt quá thì điện môi bị đánh thủng, tụ hỏng.",
      "en": "Every capacitor has a maximum voltage; above it the dielectric breaks down and the capacitor fails."
     }
    }
   ],
   "giang": [
    [
     "Capacitance is charge per unit voltage.",
     "Điện dung là điện tích trên mỗi vôn."
    ]
   ],
   "lenh": [
    [
     "Say the definition of capacitance in English.",
     "Nói định nghĩa điện dung bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "capacitance",
     "/kəˈpæsɪtəns/",
     "điện dung"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1: ghép tụ ngược với ghép điện trở."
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
      "vi": "Tụ 10 μF mắc vào nguồn 12 V. Tính điện tích và năng lượng của tụ.",
      "en": "A 10 μF capacitor is connected to 12 V. Find its charge and stored energy."
     }
    },
    {
     "ds": [
      {
       "vi": "Q = CU = 10·10⁻⁶ · 12 = 1,2·10⁻⁴ C = 120 μC.",
       "en": "Q = CU = 10·10⁻⁶ × 12 = 1.2·10⁻⁴ C = 120 μC."
      },
      {
       "vi": "W = CU²/2 = 10·10⁻⁶ · 144/2 = 7,2·10⁻⁴ J = 720 μJ.",
       "en": "W = CU²/2 = 10·10⁻⁶ × 144/2 = 7.2·10⁻⁴ J = 720 μJ."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Change microfarads to farads.",
     "Đổi μF sang F."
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
      "vi": "Đề: tụ 2 μF nối tiếp tụ 3 μF. Tính điện dung bộ tụ. Chatbot: “Nối tiếp thì cộng: C_b = 2 + 3 = 5 μF.”",
      "en": "Problem: a 2 μF and a 3 μF capacitor in series. Find the combined capacitance. A chatbot: “In series you add: C_b = 2 + 3 = 5 μF.”"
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
        "vi": "Dùng quy tắc ghép điện trở; tụ nối tiếp phải cộng nghịch đảo.",
        "en": "It used the resistor rule; series capacitors add as reciprocals."
       },
       {
        "vi": "Quên đổi đơn vị.",
        "en": "It forgot units."
       },
       {
        "vi": "Nhầm nối tiếp với song song ở mạch điện trở.",
        "en": "It mixed up series and parallel for resistors."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "1/C_b = 1/2 + 1/3 → C_b = 1,2 μF, đúng như mô phỏng. 5 μF là của cách ghép song song.",
       "en": "1/C_b = 1/2 + 1/3 → C_b = 1.2 μF, as the simulation shows. 5 μF is the parallel value."
      }
     }
    }
   ],
   "giang": [
    [
     "Capacitors combine the opposite way to resistors.",
     "Tụ ghép ngược với điện trở."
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
       "vi": "Máy khử rung tim dùng tụ 32 μF nạp tới 5000 V. Năng lượng tích trữ là",
       "en": "A defibrillator uses a 32 μF capacitor charged to 5000 V. The stored energy is"
      },
      "chon": [
       {
        "vi": "400 J.",
        "en": "400 J."
       },
       {
        "vi": "0,16 J.",
        "en": "0.16 J."
       },
       {
        "vi": "800 J.",
        "en": "800 J."
       },
       {
        "vi": "80 J.",
        "en": "80 J."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "W = CU²/2 = 32·10⁻⁶ · 25·10⁶/2 = 400 J.",
       "en": "W = CU²/2 = 32·10⁻⁶ × 25·10⁶/2 = 400 J."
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
    "vi": "Tụ điện trong đời sống",
    "en": "Capacitors in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Màn hình cảm ứng điện dung: ngón tay làm thay đổi điện dung tại chỗ chạm, điện thoại biết em chạm vào đâu.",
       "en": "Capacitive touch screens: your finger changes the capacitance where you touch, so the phone knows the spot."
      },
      {
       "vi": "Bộ nguồn, quạt điện: tụ lọc điện áp, tụ khởi động động cơ.",
       "en": "Power supplies and fans: capacitors smooth the voltage and start motors."
      },
      {
       "vi": "An toàn: tụ lớn trong thiết bị cũ có thể còn tích điện nguy hiểm sau khi rút điện.",
       "en": "Safety: large capacitors in old devices can stay dangerously charged after unplugging."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao đeo găng tay vải thì không dùng được màn hình cảm ứng?",
      "en": "Discuss: why doesn't a touch screen work with ordinary cloth gloves?"
     }
    }
   ],
   "giang": [
    [
     "Never open old electrical devices.",
     "Không tự tháo thiết bị điện cũ."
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
        "capacitor",
        "tụ điện"
       ],
       [
        "dielectric",
        "chất điện môi"
       ],
       [
        "capacitance",
        "điện dung"
       ],
       [
        "farad (F)",
        "fara (đơn vị điện dung)"
       ],
       [
        "plate",
        "bản tụ"
       ],
       [
        "in series",
        "(ghép) nối tiếp"
       ],
       [
        "in parallel",
        "(ghép) song song"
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
       "vi": "Viết định nghĩa điện dung bằng tiếng Anh.",
       "en": "Write the definition of capacitance in English."
      },
      {
       "vi": "Ghép song song hai tụ thì điện dung tăng hay giảm?",
       "en": "Does connecting two capacitors in parallel raise or lower the capacitance?"
      },
      {
       "vi": "C = 4 μF, U = 5 V. Tính Q.",
       "en": "C = 4 μF, U = 5 V. Find Q."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: Q = 4 · 5 = 20 μC.",
      "en": "Answer to question 3: Q = 4 × 5 = 20 μC."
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
      "vi": "Bài sau: cường độ dòng điện. Về nhà làm đề tự luyện Bài 21 trên Góc Lý Tin.",
      "en": "Next lesson: electric current. At home, do the Lesson 21 practice test on Góc Lý Tin."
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
