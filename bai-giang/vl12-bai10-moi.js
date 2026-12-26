/* Bài giảng song ngữ – Bài 10. Định luật Charles – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai10.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng V = nRT/p = 0,01·T/10⁵ m³ = 0,100·T cm³ → 0 °C: 27,3 cm³; 25 °C: 29,8; 50 °C: 32,3; 75 °C: 34,8; 100 °C: 37,3; V/T = 0,100 cm³/K; đường V–t cắt trục t ở −273 °C. Ví dụ: 4,0 L, 27 °C → 127 °C: V₂ = 4,0·400/300 = 5,3 L (AI sai: 4,0·127/27 = 18,8 L). Khinh khí cầu 2 000 m³ từ 27 °C lên 87 °C: khí còn lại trong khí cầu = 300/360 = 5/6, thoát ra 1/6 ≈ 333 m³ (đo ở 87 °C). Bóng bàn 33,5 cm³ từ 20 °C vào nước 80 °C (p coi như không đổi): 33,5·353/293 ≈ 40,4 cm³.
   Bài cũ vl12-bai10 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai10-moi",
 "tomTat": "../#/bai/bai-10-dinh-luat-charles",
 "tieuDe": {
  "vi": "Bài 10. Định luật Charles (khung Góc Lý Tin)",
  "en": "Lesson 10. Charles's law (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 12–13 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Hai cốc nước nóng (khoảng 70 °C) và nước đá; xi lanh nhựa bịt đầu hoặc chai nhựa gắn bóng bay; nhiệt kế.",
     "en": "Two cups of hot water (about 70 °C) and ice water; a sealed plastic syringe or a plastic bottle with a balloon; a thermometer."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng một báo cáo ngắn bằng tiếng Anh (bảng số liệu, đồ thị V – T, kết luận) về thí nghiệm định luật Charles của nhóm. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss write a short English report (data table, V–T graph, conclusion) on their group's Charles's law experiment. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Charles's law",
     "am": "/ˈtʃɑːlzɪz lɔː/",
     "nghia": "định luật Charles",
     "cau": "Charles's law explains how the volume of a gas changes with its temperature."
    },
    {
     "tu": "isobaric process",
     "am": "/ˌaɪsəʊˈbærɪk ˈprəʊses/",
     "nghia": "quá trình đẳng áp",
     "cau": "An isobaric process is a change of state in which the pressure remains constant."
    },
    {
     "tu": "thermodynamic temperature",
     "am": "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə/",
     "nghia": "nhiệt độ nhiệt động lực học",
     "cau": "Charles's law must be used with the thermodynamic temperature scale."
    },
    {
     "tu": "absolute zero",
     "am": "/ˈæbsəluːt ˈzɪərəʊ/",
     "nghia": "độ không tuyệt đối",
     "cau": "Absolute zero is the lowest possible temperature on the thermodynamic temperature scale."
    },
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "An ideal gas obeys the equation of state exactly under all conditions."
    },
    {
     "tu": "constant pressure",
     "am": "/ˈkɒnstənt ˈpreʃə/",
     "nghia": "áp suất không đổi",
     "cau": "The gas is heated at constant pressure to observe its expansion."
    },
    {
     "tu": "kelvin",
     "am": "/ˈkelvɪn/",
     "nghia": "kelvin (K)",
     "cau": "You must convert temperatures between kelvins and degrees Celsius."
    },
    {
     "tu": "Celsius",
     "am": "/ˈselsiəs/",
     "nghia": "độ Celsius",
     "cau": "The initial temperature of the gas was recorded in degrees Celsius."
    },
    {
     "tu": "equation of state",
     "am": "/ɪˈkweɪʒn əv steɪt/",
     "nghia": "phương trình trạng thái",
     "cau": "Charles's law is a special case of the ideal gas equation of state."
    },
    {
     "tu": "graph",
     "am": "/ɡrɑːf/",
     "nghia": "đồ thị",
     "cau": "Plot a graph showing how the volume depends on the temperature."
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
       "Charles's law states that, for a fixed mass of gas at constant pressure, the volume is directly proportional to the thermodynamic temperature.",
       "V over T is constant."
      ]
     },
     {
      "chucNang": {
       "vi": "Đổi đơn vị, tính toán và nêu kết quả có đơn vị",
       "en": "Converting units, calculating and giving a result with a unit"
      },
      "mau": [
       "First, we convert 27 degrees Celsius to kelvins: 27 plus 273 equals 300 kelvins.",
       "The final volume of the gas is … litres."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả đồ thị",
       "en": "Describing a graph"
      },
      "mau": [
       "The V–T graph is a straight line; when it is extended, it passes through the origin.",
       "At the same temperature, the lower isobar has the higher pressure."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng mô hình phân tử, nhận xét kết quả thí nghiệm",
       "en": "Explaining with the particle model and commenting on results"
      },
      "mau": [
       "When the gas is heated, the particles move faster, so the gas expands to keep the pressure constant.",
       "Our values of V over T are nearly constant, so the results agree with Charles's law."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi đọc tỉ số V/T của nhóm, giải thích vì sao mô hình chỉ khớp số liệu cho −193 °C, sửa câu sai trong trò chơi đúng/sai, giải thích khinh khí cầu và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they read out their group's V/T ratios, explain why the data-only model gives −193 °C, correct the false statements in the true-or-false game, explain the hot-air balloon and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Quá trình đẳng áp; định luật Charles V/T = hằng số, V₁/T₁ = V₂/T₂ với T = t + 273 (K); đường đẳng áp trong hệ (V, T); độ không tuyệt đối; các định luật chất khí là gần đúng, khí lí tưởng.",
     "en": "The isobaric process; Charles's law V/T = constant, V₁/T₁ = V₂/T₂ with T = t + 273 (K); isobars on (V, T) axes; absolute zero; the gas laws are approximate; the ideal gas."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để phát biểu định luật, báo cáo số liệu thí nghiệm có đơn vị, mô tả đồ thị và giải thích hiện tượng.",
     "en": "Use the key words and the sentence frames in b) to state the law, report experimental data with units, describe graphs and explain phenomena."
    },
    "cognition": {
     "vi": "Xử lí số liệu thí nghiệm (V/T), vẽ và ngoại suy đồ thị V – t tới độ không tuyệt đối, so sánh hai đường đẳng áp bằng định luật Boyle, đánh giá mô hình dự báo ngoài vùng số liệu.",
     "en": "Process experimental data (V/T), plot and extrapolate the V–t graph to absolute zero, compare two isobars with Boyle's law and judge a predictive model outside the range of the data."
    },
    "culture": {
     "vi": "Lịch sử khoa học: Jacques Charles (1787) và khinh khí cầu; an toàn khi làm việc với nước nóng; con người giám sát hệ thống AI điều khiển nhiệt độ.",
     "en": "History of science: Jacques Charles (1787) and hot-air balloons; safety with hot water; human supervision of AI systems that control temperature."
    }
   },
   "phieu": {
    "tomTat": [
     "Charles's law states that for a fixed mass of an ideal gas kept at constant pressure, its volume is directly proportional to its thermodynamic temperature.",
     "The mathematical relationship is V/T = constant, or between two states: V₁/T₁ = V₂/T₂.",
     "To apply this law, temperatures must always be measured on the thermodynamic temperature scale: T (K) = t (°C) + 273."
    ],
    "viDu": {
     "de": "A fixed mass of an ideal gas occupies a volume of 30 cm³ at 27 °C. The gas is heated at constant pressure until its volume becomes 40 cm³. Calculate the final temperature of the gas in degrees Celsius.",
     "buoc": [
      "Step 1 – Identify the known values and convert to kelvins: V₁ = 30 cm³, T₁ = 27 + 273 = 300 K, V₂ = 40 cm³; the pressure is constant (isobaric process).",
      "Step 2 – Write Charles's law: V₁/T₁ = V₂/T₂, so T₂ = V₂T₁/V₁.",
      "Step 3 – Substitute and conclude: T₂ = 40 × 300/30 = 400 K, so t₂ = 400 − 273 = 127 °C. The final temperature of the gas is 127 °C."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A sample of gas has a volume of 2.5 L at 300 K. The pressure remains constant and the gas is heated to 450 K. What is the new volume of the gas?",
      "chon": [
       "1.67 L",
       "2.5 L",
       "3.75 L",
       "5.0 L"
      ],
      "dung": 2,
      "dap": "C. V₂ = V₁T₂/T₁ = 2.5 × 450/300 = 3.75 L."
     },
     {
      "loai": "dungSai",
      "de": "A gas initially at 25 °C is heated at constant pressure until its volume is exactly double its original volume.",
      "y": [
       {
        "en": "To double the volume, the thermodynamic temperature must be doubled.",
        "dung": true
       },
       {
        "en": "The gas must be heated to 50 °C.",
        "dung": false
       },
       {
        "en": "The final temperature of the gas is 596 K.",
        "dung": true
       },
       {
        "en": "On a V–T graph, this process is a straight line whose extension passes through the origin.",
        "dung": true
       }
      ],
      "dap": "a True: V/T = constant, so V doubles when T doubles. b False: T₁ = 25 + 273 = 298 K, T₂ = 2 × 298 = 596 K = 323 °C, not 50 °C. c True: 596 K. d True: an isobar on (V, T) axes is a straight line through the origin."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "isobaric process",
        "quá trình đẳng áp"
       ],
       [
        "absolute zero",
        "độ không tuyệt đối"
       ],
       [
        "thermodynamic temperature",
        "nhiệt độ nhiệt động lực học"
       ],
       [
        "equation of state",
        "phương trình trạng thái"
       ]
      ],
      "dap": "1 – quá trình đẳng áp; 2 – độ không tuyệt đối; 3 – nhiệt độ nhiệt động lực học; 4 – phương trình trạng thái."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: For a fixed mass of gas at constant ______, the volume is directly ______ to the thermodynamic temperature. The temperatures must be measured in ______.",
      "dap": "pressure; proportional; kelvins."
     },
     {
      "loai": "tinh",
      "de": "A balloon is filled with 1.20 L of air at a room temperature of 20 °C. It is placed in a freezer at −15 °C. Assuming the pressure of the air inside stays constant, what will be the new volume of the balloon?",
      "dap": "T₁ = 293 K, T₂ = 258 K. V₂ = V₁T₂/T₁ = 1.20 × 258/293 ≈ 1.06 L. The balloon shrinks to about 1.06 L."
     },
     {
      "loai": "tinh",
      "de": "When the temperature of a fixed mass of gas increases from 32 °C to 117 °C at constant pressure, its volume increases by 1.7 L. Determine the initial and final volumes of the gas.",
      "dap": "T₁ = 305 K, T₂ = 390 K. V₂/V₁ = 390/305 and V₂ − V₁ = 1.7 L, so V₁ = 1.7 × 305/85 = 6.1 L and V₂ = 6.1 + 1.7 = 7.8 L."
     },
     {
      "loai": "tinh",
      "de": "The volume of a fixed amount of gas increases by 10% when its temperature is raised to 47 °C at constant pressure. Calculate the initial temperature of the gas in degrees Celsius.",
      "dap": "V₂ = 1.1V₁, T₂ = 47 + 273 = 320 K. T₁ = T₂V₁/V₂ = 320/1.1 ≈ 290.9 K, so t₁ ≈ 290.9 − 273 ≈ 17.9 °C (about 18 °C)."
     },
     {
      "loai": "giaiThich",
      "de": "A student says: “If I heat a gas at constant pressure from 10 °C to 20 °C, its volume doubles.” Is the student right? Explain and calculate the real change.",
      "dap": "No. Charles's law uses the thermodynamic temperature: T₁ = 283 K, T₂ = 293 K, so V₂/V₁ = 293/283 ≈ 1.035. The volume increases by only about 3.5%. The volume doubles only when the temperature in kelvins doubles."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 10, Lesson 12.10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ số liệu bài mẫu và 5 câu hỏi của tài liệu (đã tính lại đáp số: 127 °C; 3,75 L; 596 K; ≈ 1,06 L; 6,1 L và 7,8 L; ≈ 17,9 °C – đều đúng), chuyển câu 1 thành trắc nghiệm, câu 2 thành đúng/sai; thêm câu nối cột, điền khuyết và câu giải thích."
   },
   "docCongThuc": [
    [
     "V/T = constant",
     "V over T equals a constant",
     "At constant pressure, the volume divided by the thermodynamic temperature stays the same."
    ],
    [
     "V₁/T₁ = V₂/T₂",
     "V one over T one equals V two over T two",
     "Charles's law for two states of the same mass of gas at the same pressure."
    ],
    [
     "T = t + 273",
     "T equals t plus two hundred and seventy-three",
     "The thermodynamic temperature in kelvins equals the Celsius temperature plus 273."
    ],
    [
     "V = V₀(1 + αt)",
     "V equals V nought, open bracket, one plus alpha t, close bracket",
     "Charles's result: the volume increases linearly with the Celsius temperature, with alpha equal to one over 273 per kelvin."
    ],
    [
     "0 K ≈ −273 °C",
     "zero kelvin is approximately minus two hundred and seventy-three degrees Celsius",
     "Absolute zero, the lowest possible temperature."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định luật Charles, viết đúng V/T = hằng số và V₁/T₁ = V₂/T₂.",
      "en": "States Charles's law correctly and writes V/T = constant and V₁/T₁ = V₂/T₂."
     },
     {
      "vi": "Luôn đổi nhiệt độ sang kelvin, tính đúng thể tích hoặc nhiệt độ, có đơn vị.",
      "en": "Always converts temperatures to kelvins and calculates the volume or temperature correctly with units."
     },
     {
      "vi": "Xử lí số liệu thí nghiệm, vẽ và đọc đồ thị đẳng áp, nêu được độ không tuyệt đối và giới hạn áp dụng của định luật.",
      "en": "Processes experimental data, plots and reads isobars, and explains absolute zero and the limits of the law."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: Charles's law, isobaric process, thermodynamic temperature, absolute zero.",
      "en": "Uses the key words correctly: Charles's law, isobaric process, thermodynamic temperature, absolute zero."
     },
     {
      "vi": "Đọc đúng công thức “V one over T one equals V two over T two” và đơn vị kelvin, độ Celsius; báo cáo kết quả theo mẫu câu.",
      "en": "Reads “V one over T one equals V two over T two”, kelvins and degrees Celsius correctly, and reports results using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Phát biểu định luật Charles bằng một câu tiếng Anh và viết biểu thức của nó.",
      "en": "State Charles's law in one English sentence and write its formula."
     },
     {
      "vi": "Một lượng khí có thể tích 3 L ở 27 °C được đun nóng đẳng áp tới 127 °C. Tính thể tích lúc sau.",
      "en": "A gas has a volume of 3 L at 27 °C and is heated at constant pressure to 127 °C. Calculate its final volume."
     },
     {
      "vi": "Nối và đọc to: isobaric process, absolute zero, ideal gas – quá trình đẳng áp, độ không tuyệt đối, khí lí tưởng.",
      "en": "Match and read aloud: isobaric process, absolute zero, ideal gas – with their Vietnamese meanings."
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
     "vi": "Gợi tò mò về sự nở vì nhiệt của chất khí; nêu dự đoán.",
     "en": "Spark curiosity about gas expansion; make a prediction."
    },
    "noiDung": {
     "vi": "Video xi lanh trong nước nóng, lạnh; câu hỏi dự đoán.",
     "en": "Video of a syringe in hot and cold water; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm trên phiếu.",
     "en": "Each group's prediction on the worksheet."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video, hỏi đại lượng nào không đổi, yêu cầu dự đoán A, B hay C.",
      "en": "T sets the task (slides 1–6): show the video, ask what stays constant and ask for prediction A, B or C.",
      "noi": [
       [
        "Watch the plunger. Does it move in or out?",
        "Các em xem pit-tông đi vào hay đi ra."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS xem, thảo luận nhóm 1 phút, ghi dự đoán.",
      "en": "Ss watch, discuss in groups for 1 minute and write a prediction.",
      "noi": [
       [
        "Discuss in your group for one minute.",
        "Thảo luận nhóm một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2–3 nhóm nêu dự đoán và lí do.",
      "en": "2–3 groups say their prediction and reason.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán rằng… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên bảng, chưa kết luận đúng sai.",
      "en": "T writes the predictions on the board without saying which is right.",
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
     "vi": "Đo V theo t khi p không đổi, ghi số đo kèm sai số.",
     "en": "Measure V against t at constant p and record readings with uncertainty."
    },
    "noiDung": {
     "vi": "Mô phỏng 3D vl12-khi-li-tuong, chế độ Đẳng áp; bảng số liệu.",
     "en": "3D simulation vl12-khi-li-tuong in isobaric mode; data table."
    },
    "sanPham": {
     "vi": "Bảng 5 cặp số đo (t, V) có sai số.",
     "en": "A table of 5 pairs of readings (t, V) with uncertainty."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn chọn Đẳng áp, đặt t = 0, 25, 50, 75, 100 °C, đọc thang, ghi số đo.",
      "en": "T sets the task (slides 7–8): show how to choose Isobaric, set t = 0, 25, 50, 75, 100 °C, read the scale and record.",
      "noi": [
       [
        "Read the scale carefully.",
        "Đọc thang cẩn thận."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo trên máy hoặc theo màn chiếu, ghi bảng, tính T và V/T.",
      "en": "Groups measure on a device or from the screen, fill in the table and work out T and V/T.",
      "noi": [
       [
        "Record five readings, please.",
        "Ghi năm số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng số liệu; các nhóm khác so sánh.",
      "en": "One group reads its table; the others compare.",
      "noi": [
       [
        "Our reading is thirty plus or minus zero point five.",
        "Số đọc của nhóm em là 30 ± 0,5."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: V/t không đổi là sai, V/T gần như không đổi.",
      "en": "T concludes: V/t is not constant, V/T is almost constant.",
      "noi": [
       [
        "The ratio V over T stays about the same.",
        "Tỉ số V/T gần như không đổi."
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
     "vi": "Dùng bảng tính vẽ đồ thị, ngoại suy tìm độ không tuyệt đối, đánh giá sai số.",
     "en": "Use a spreadsheet to plot graphs, extrapolate to absolute zero and judge uncertainty."
    },
    "noiDung": {
     "vi": "Đồ thị V – t, V – T, đường xu hướng; câu hỏi sai số.",
     "en": "V – t and V – T graphs, trendline; uncertainty question."
    },
    "sanPham": {
     "vi": "Đồ thị và phương trình đường xu hướng; giao điểm với trục t ≈ −273 °C.",
     "en": "Graphs and the trendline equation; t-intercept ≈ −273 °C."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–10): yêu cầu nhập số liệu vào bảng tính, vẽ đồ thị, kéo dài đường xu hướng.",
      "en": "T sets the task (slides 9–10): ask Ss to enter data in a spreadsheet, plot and extend the trendline.",
      "noi": [
       [
        "Add a linear trendline.",
        "Thêm đường xu hướng tuyến tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy (hoặc giấy kẻ ô), trả lời câu hỏi sai số.",
      "en": "Groups work on a device (or graph paper) and answer the uncertainty question.",
      "noi": [
       [
        "Extend the line to the left.",
        "Kéo dài đường thẳng sang trái."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày phương trình và giao điểm với trục t.",
      "en": "Groups present the equation and the t-intercept.",
      "noi": [
       [
        "It crosses the axis at minus two hundred and seventy-three.",
        "Nó cắt trục ở −273."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kết luận V/T không đổi trong phạm vi sai số ± 2 %.",
      "en": "T concludes: V/T is constant within ± 2 % uncertainty.",
      "noi": [
       [
        "Within the uncertainty, the ratio is constant.",
        "Trong phạm vi sai số, tỉ số không đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: định luật Charles, nhiệt độ tuyệt đối",
     "en": "Explain: Charles's law and absolute temperature"
    },
    "slide": [
     11,
     12
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định luật Charles song ngữ, dùng thang Kelvin, giải bài ví dụ.",
     "en": "State Charles's law in both languages, use the kelvin scale and solve a worked example."
    },
    "noiDung": {
     "vi": "Định luật, đường đẳng áp, độ không tuyệt đối, mô hình phân tử; ví dụ 4,0 L.",
     "en": "The law, the isobar, absolute zero, the particle model; the 4.0 L example."
    },
    "sanPham": {
     "vi": "Vở ghi định luật và lời giải ví dụ (5,3 L).",
     "en": "Notes on the law and the worked example (5.3 L)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–12): yêu cầu HS phát biểu quy luật từ số liệu, rồi đối chiếu SGK.",
      "en": "T sets the task (slides 11–12): ask Ss to state the rule from their data, then compare with the textbook.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói lại bằng tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state the law, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say the law in English with your partner.",
        "Nói định luật bằng tiếng Anh với bạn."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu bằng tiếng Anh; 1 HS lên bảng giải.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Volume is directly proportional to absolute temperature.",
        "Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật, nhấn mạnh đổi °C sang K.",
      "en": "T sums up the law and stresses changing °C to K.",
      "noi": [
       [
        "Always change Celsius to kelvin first.",
        "Luôn đổi Celsius sang kelvin trước."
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
     13,
     13
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Đánh giá, sửa lời giải sai của AI; viết câu lệnh tốt hơn.",
     "en": "Judge and correct a wrong AI solution; write a better prompt."
    },
    "noiDung": {
     "vi": "Lời giải AI dùng nhiệt độ Celsius (18,8 L).",
     "en": "An AI solution using Celsius temperatures (18.8 L)."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải sửa, câu lệnh mới.",
     "en": "The mistake named, the corrected solution and a new prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–13): chiếu lời giải AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 13–13): show the AI solution and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời này đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm tra tính hợp lí, viết câu lệnh mới.",
      "en": "Groups find the mistake, check if the answer makes sense and write a new prompt.",
      "noi": [
       [
        "Check the units.",
        "Kiểm tra đơn vị."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và câu lệnh của mình.",
      "en": "Groups say the mistake and read their prompt.",
      "noi": [
       [
        "The AI used Celsius instead of kelvin.",
        "AI dùng độ Celsius thay vì kelvin."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: luôn kiểm tra đơn vị và độ hợp lí của câu trả lời AI.",
      "en": "T concludes: always check units and whether an AI answer makes sense.",
      "noi": [
       [
        "AI can be wrong, so we check it.",
        "AI có thể sai nên ta kiểm tra."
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
     14,
     18
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào khinh khí cầu, bóng bàn; củng cố từ vựng.",
     "en": "Practise and apply to hot-air balloons and table-tennis balls; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu hỏi luyện tập, bài khinh khí cầu, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, the hot-air balloon problem, card-matching game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời luyện tập, lời giải vận dụng, phiếu ra lớp.",
     "en": "Practice answers, the application solution, exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 14–18): giao câu luyện tập, bài vận dụng, trò chơi và phiếu ra lớp.",
      "en": "T sets the task (slides 14–18): set the practice questions, the application, the game and the exit ticket.",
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
        "Why does the balloon rise?",
        "Vì sao khí cầu bay lên?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, đội báo kết quả trò chơi, nộp phiếu.",
      "en": "Ss answer, teams report game scores, hand in exit tickets.",
      "noi": [
       [
        "Hot air is less dense.",
        "Không khí nóng nhẹ hơn."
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
    "vi": "Bài 10. Định luật Charles",
    "en": "Lesson 10. Charles's law"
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
      "vi": "Hiện tượng thật → đo V và T trên mô phỏng 3D → tự rút ra định luật → kiểm chứng, phản biện cùng AI",
      "en": "Real phenomenon → measure V and T on a 3D simulation → find the law yourself → check and question it with AI"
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
     "Good morning, class. Today we find out what heat does to the volume of a gas.",
     "Chào cả lớp. Hôm nay ta tìm hiểu nhiệt làm thể tích chất khí thay đổi thế nào."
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
     "Charles's law",
     "/ˈtʃɑːlzɪz lɔː/",
     "định luật Charles"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-khi-li-tuong, chế độ Đẳng áp (nR = 0,01 J/K, p = 1,0·10⁵ Pa nên V = 0,1·T cm³). Bài cũ (vl12-bai10) vẫn giữ để so sánh."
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
       "vi": "**Tự tìm ra** quy luật giữa thể tích V và nhiệt độ T của một lượng khí khi áp suất không đổi.",
       "en": "**Find out yourself** how the volume V and temperature T of a gas are related at constant pressure."
      },
      {
       "vi": "**Đo, ghi số đo kèm sai số**, tính V/T, vẽ đồ thị V – t và V – T bằng bảng tính.",
       "en": "**Measure and record readings with their uncertainty**, work out V/T and plot V – t and V – T in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật Charles; giải thích độ không tuyệt đối.",
       "en": "**State Charles's law in Vietnamese and in English**; explain absolute zero."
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
         "vi": "Xem xi lanh trong nước nóng, lạnh; dự đoán",
         "en": "Watch a syringe in hot and cold water; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo V theo t trên mô phỏng 3D của trang",
         "en": "Measure V against t on the site's 3D simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: V/T, sai số, đồ thị, ngoại suy",
         "en": "Spreadsheet: V/T, uncertainty, graphs, extrapolation"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật Charles song ngữ, thang Kelvin",
         "en": "Charles's law in two languages, the kelvin scale"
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo, chỉnh sửa báo cáo thực hành số, có đồ thị đẳng áp vẽ từ số liệu thực nghiệm.",
         "en": "Make and edit a digital practical report with an isobaric graph drawn from your data."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng cảm biến nhiệt độ/thể tích nối máy tính như giải pháp công nghệ nâng cao độ chính xác khi kiểm chứng định luật.",
         "en": "Use temperature/volume sensors connected to a computer as a technology solution for more accurate testing of the law."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Sắp xếp dữ liệu thực nghiệm vào bảng có cấu trúc để phân tích quan hệ tỉ lệ thuận giữa V và T.",
         "en": "Put the experimental data in a structured table to analyse the direct proportion between V and T."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI/mô phỏng dự báo V theo T; đánh giá mô hình dự báo so với kết quả quan sát.",
         "en": "Use AI tools or simulations to predict V from T; judge the predictions against what we observe."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của hệ thống AI điều khiển nhiệt độ tự động trong nhà máy, công trình đến an toàn của con người.",
         "en": "Analyse how AI systems that control temperature automatically in factories and buildings affect people's safety."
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
         "vi": "Charles's law",
         "en": "Charles's law"
        },
        {
         "vi": "/ˈtʃɑːlzɪz lɔː/",
         "en": "/ˈtʃɑːlzɪz lɔː/"
        },
        {
         "vi": "định luật Charles",
         "en": "định luật Charles"
        }
       ],
       [
        {
         "vi": "isobaric process",
         "en": "isobaric process"
        },
        {
         "vi": "/ˌaɪsəʊˈbærɪk ˈprəʊses/",
         "en": "/ˌaɪsəʊˈbærɪk ˈprəʊses/"
        },
        {
         "vi": "quá trình đẳng áp",
         "en": "quá trình đẳng áp"
        }
       ],
       [
        {
         "vi": "thermodynamic temperature",
         "en": "thermodynamic temperature"
        },
        {
         "vi": "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə/",
         "en": "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə/"
        },
        {
         "vi": "nhiệt độ nhiệt động lực học",
         "en": "nhiệt độ nhiệt động lực học"
        }
       ],
       [
        {
         "vi": "absolute zero",
         "en": "absolute zero"
        },
        {
         "vi": "/ˈæbsəluːt ˈzɪərəʊ/",
         "en": "/ˈæbsəluːt ˈzɪərəʊ/"
        },
        {
         "vi": "độ không tuyệt đối",
         "en": "độ không tuyệt đối"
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
         "vi": "constant pressure",
         "en": "constant pressure"
        },
        {
         "vi": "/ˈkɒnstənt ˈpreʃə/",
         "en": "/ˈkɒnstənt ˈpreʃə/"
        },
        {
         "vi": "áp suất không đổi",
         "en": "áp suất không đổi"
        }
       ],
       [
        {
         "vi": "kelvin",
         "en": "kelvin"
        },
        {
         "vi": "/ˈkelvɪn/",
         "en": "/ˈkelvɪn/"
        },
        {
         "vi": "kelvin (K)",
         "en": "kelvin (K)"
        }
       ],
       [
        {
         "vi": "Celsius",
         "en": "Celsius"
        },
        {
         "vi": "/ˈselsiəs/",
         "en": "/ˈselsiəs/"
        },
        {
         "vi": "độ Celsius",
         "en": "độ Celsius"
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
     "Charles's law",
     "/ˈtʃɑːlzɪz lɔː/",
     "định luật Charles"
    ],
    [
     "isobaric process",
     "/ˌaɪsəʊˈbærɪk ˈprəʊses/",
     "quá trình đẳng áp"
    ],
    [
     "thermodynamic temperature",
     "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə/",
     "nhiệt độ nhiệt động lực học"
    ],
    [
     "absolute zero",
     "/ˈæbsəluːt ˈzɪərəʊ/",
     "độ không tuyệt đối"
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
    "vi": "Thí nghiệm thật: xi lanh trong nước nóng và nước lạnh",
    "en": "Real experiment: a syringe in hot and cold water"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Xi lanh trong nước nóng và nước lạnh",
       "en": "A syringe in hot and cold water"
      },
      "yt": "7f9c7BQgNR8",
      "nguon": "YouTube – kênh Smart Culture Education, miễn phí",
      "kiem": "13/12/2026: kiểm tra bằng YouTube oEmbed; 19/12/2026: có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem video, chú ý vị trí pit-tông khi xi lanh ở trong nước nóng và trong nước lạnh.",
        "en": "Watch the video. Look at where the plunger is when the syringe is in hot water and in cold water."
       },
       {
        "vi": "Đầu xi lanh bịt kín: lượng khí không đổi. Pit-tông trượt nhẹ nên áp suất khí gần như không đổi.",
        "en": "The tip is sealed, so the amount of gas is fixed. The plunger slides freely, so the gas pressure stays almost the same."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi đưa xi lanh từ nước lạnh sang nước nóng, thể tích khí trong xi lanh",
       "en": "When the syringe goes from cold water to hot water, the volume of the gas inside"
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
        "vi": "giảm rồi tăng.",
        "en": "decreases, then increases."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Khí nóng lên thì nở ra, đẩy pit-tông ra ngoài. Hôm nay ta tìm xem thể tích tăng theo nhiệt độ theo quy luật nào.",
       "en": "The gas warms up and expands, pushing the plunger out. Today we find the rule for how volume grows with temperature."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the plunger. Does it move in or out in hot water?",
     "Các em xem pit-tông. Trong nước nóng nó đi vào hay đi ra?"
    ]
   ],
   "hoiGV": [
    [
     "What stays the same in this experiment?",
     "Trong thí nghiệm này đại lượng nào không đổi?",
     "Lượng khí và áp suất khí (gần đúng)."
    ]
   ],
   "meo": "Không có mạng: làm thật với chai nhựa gắn bóng bay nhúng vào chậu nước nóng rồi nước đá. Hỏi dự đoán trước khi chiếu."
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
      "vi": "Áp suất giữ không đổi. Nhiệt độ tăng từ 0 °C lên 100 °C thì thể tích khí thay đổi thế nào?",
      "en": "The pressure is kept constant. How does the gas volume change when the temperature rises from 0 °C to 100 °C?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. V tỉ lệ thuận với nhiệt độ Celsius t (100 °C thì V gấp 100 lần ở 1 °C).",
       "en": "A. V is proportional to the Celsius temperature t (at 100 °C, V is 100 times V at 1 °C)."
      },
      {
       "vi": "B. V tăng đều theo t nhưng không tỉ lệ thuận với t.",
       "en": "B. V rises steadily with t but is not proportional to t."
      },
      {
       "vi": "C. V không phụ thuộc nhiệt độ.",
       "en": "C. V does not depend on temperature."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Ghi dự đoán vào phiếu. Bước 2 sẽ cho biết nhóm nào đúng.",
      "en": "Write your prediction on the worksheet. Step 2 will show which group is right."
     }
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm một phút."
    ]
   ],
   "meo": "Nhiều em chọn A vì quen tỉ lệ thuận. Đừng sửa ngay, để số liệu ở bước 2–3 tự trả lời (đáp án B; với nhiệt độ Kelvin mới tỉ lệ thuận)."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo thể tích theo nhiệt độ trên mô phỏng 3D",
    "en": "Measure volume against temperature on the 3D simulation"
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
      "kiem": "19/12/2026: mở thử trên trang; chế độ Đẳng áp cho V = 0,1·T cm³ khớp V = nRT/p với nR = 0,01 J/K, p = 1,0·10⁵ Pa",
      "ds": [
       {
        "vi": "Chọn Quá trình: Đẳng áp (Charles). Áp kế giữ 1,0·10⁵ Pa.",
        "en": "Choose Process: Isobaric (Charles). The pressure gauge stays at 1.0·10⁵ Pa."
       },
       {
        "vi": "Kéo thanh nhiệt độ: t = 0, 25, 50, 75, 100 °C. Mỗi lần đọc thang thể tích rồi bấm Ghi số đo.",
        "en": "Move the temperature slider: t = 0, 25, 50, 75, 100 °C. Each time read the volume scale, then press Record reading."
       },
       {
        "vi": "Ghi số đọc trên thang kèm sai số bằng nửa độ chia (± 0,5 cm³).",
        "en": "Write the scale reading with an uncertainty of half a division (± 0.5 cm³)."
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
     "Read the scale carefully. One division is one cubic centimetre.",
     "Đọc thang cẩn thận. Một độ chia là một xentimét khối."
    ]
   ],
   "lenh": [
    [
     "Record five readings, please.",
     "Các em ghi năm số đo."
    ]
   ],
   "meo": "Mô phỏng hiện cả số đọc trên thang (có sai số) và giá trị chính xác. Yêu cầu học sinh ghi số đọc trên thang trước để tập đọc dụng cụ."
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
        "vi": "t (°C)",
        "en": "t (°C)"
       },
       {
        "vi": "V đọc trên thang (cm³)",
        "en": "V read on the scale (cm³)"
       },
       {
        "vi": "T = t + 273 (K)",
        "en": "T = t + 273 (K)"
       },
       {
        "vi": "V/T (cm³/K)",
        "en": "V/T (cm³/K)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "27 ± 0,5",
         "en": "27 ± 0.5"
        },
        {
         "vi": "273",
         "en": "273"
        },
        {
         "vi": "0,099",
         "en": "0.099"
        }
       ],
       [
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "30 ± 0,5",
         "en": "30 ± 0.5"
        },
        {
         "vi": "298",
         "en": "298"
        },
        {
         "vi": "0,101",
         "en": "0.101"
        }
       ],
       [
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "32 ± 0,5",
         "en": "32 ± 0.5"
        },
        {
         "vi": "323",
         "en": "323"
        },
        {
         "vi": "0,099",
         "en": "0.099"
        }
       ],
       [
        {
         "vi": "75",
         "en": "75"
        },
        {
         "vi": "35 ± 0,5",
         "en": "35 ± 0.5"
        },
        {
         "vi": "348",
         "en": "348"
        },
        {
         "vi": "0,101",
         "en": "0.101"
        }
       ],
       [
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "37 ± 0,5",
         "en": "37 ± 0.5"
        },
        {
         "vi": "373",
         "en": "373"
        },
        {
         "vi": "0,099",
         "en": "0.099"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu đọc trên thang mô phỏng (độ chia 1 cm³). Giá trị chính xác của mô phỏng: 27,3; 29,8; 32,3; 34,8; 37,3 cm³.",
      "en": "Sample readings from the simulation scale (1 cm³ divisions). The simulation's exact values: 27.3, 29.8, 32.3, 34.8 and 37.3 cm³."
     }
    }
   ],
   "giang": [
    [
     "Look at the last column. What do you notice?",
     "Các em nhìn cột cuối. Các em thấy gì?"
    ]
   ],
   "hoiGV": [
    [
     "Is V/t also constant?",
     "V/t có không đổi không?",
     "Không: 30/25 = 1,2 nhưng 37/100 = 0,37; ở 0 °C còn chia cho 0. Chỉ V/T gần như không đổi."
    ]
   ],
   "meo": "Cho học sinh tính thêm V/t để thấy dự đoán A sai."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị V – t và V – T bằng bảng tính",
    "en": "Plot V – t and V – T in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập t, V vào Google Trang tính hoặc Excel. Thêm cột T = t + 273 và cột V/T.",
       "en": "Enter t and V in Google Sheets or Excel. Add a column T = t + 273 and a column V/T."
      },
      {
       "vi": "Vẽ đồ thị phân tán V theo t, thêm đường xu hướng tuyến tính, hiện phương trình.",
       "en": "Draw a scatter chart of V against t, add a linear trendline and show its equation."
      },
      {
       "vi": "Kéo dài đường xu hướng về phía nhiệt độ âm: đường cắt trục t ở đâu?",
       "en": "Extend the trendline towards negative temperatures: where does it cross the t axis?"
      },
      {
       "vi": "Vẽ V theo T: đường thẳng có đi qua gốc toạ độ không?",
       "en": "Plot V against T: does the line pass through the origin?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: V ≈ 0,100·t + 27,3 (cm³). Cho V = 0 được t ≈ −273 °C. Đồ thị V – T là đường thẳng qua gốc O.",
      "en": "Sample result: V ≈ 0.100·t + 27.3 (cm³). Setting V = 0 gives t ≈ −273 °C. The V – T graph is a straight line through the origin O."
     }
    }
   ],
   "giang": [
    [
     "The line meets the axis at about minus two hundred and seventy-three degrees.",
     "Đường thẳng cắt trục ở khoảng âm hai trăm bảy mươi ba độ."
    ]
   ],
   "tu": [
    [
     "absolute zero",
     "/ˌæbsəluːt ˈzɪərəʊ/",
     "độ không tuyệt đối"
    ]
   ],
   "meo": "Lớp không có máy: vẽ trên giấy kẻ ô, trục t từ −300 °C đến 100 °C để học sinh tự kéo dài đường thẳng. Năng lực số 3.1.NC1a, 1.3.NC1b."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Sai số: kết luận có đáng tin không?",
    "en": "Uncertainty: can we trust the conclusion?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi số đọc có sai số ± 0,5 cm³ nên V/T dao động từ khoảng 0,098 đến 0,102 cm³/K, tức khoảng ± 2 %.",
      "en": "Each reading has an uncertainty of ± 0.5 cm³, so V/T varies from about 0.098 to 0.102 cm³/K, about ± 2 %."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Năm giá trị V/T lệch nhau tối đa khoảng 2 %. Kết luận nào hợp lí nhất?",
       "en": "The five values of V/T differ by at most about 2 %. Which conclusion is most reasonable?"
      },
      "chon": [
       {
        "vi": "V/T không đổi trong phạm vi sai số đo.",
        "en": "V/T is constant within the measurement uncertainty."
       },
       {
        "vi": "V/T tăng dần theo nhiệt độ.",
        "en": "V/T increases with temperature."
       },
       {
        "vi": "Số liệu sai, phải bỏ.",
        "en": "The data are wrong and must be thrown away."
       },
       {
        "vi": "Không kết luận được gì.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Độ lệch nhỏ hơn sai số do đọc thang, và không tăng hay giảm theo một chiều, nên V/T coi là không đổi.",
       "en": "The spread is smaller than the reading uncertainty and does not rise or fall in one direction, so V/T is taken as constant."
      }
     }
    }
   ],
   "giang": [
    [
     "Within the uncertainty, the ratio is constant.",
     "Trong phạm vi sai số, tỉ số không đổi."
    ]
   ],
   "meo": "Năng lực số 5.2.NC1b: đánh giá độ tin cậy của dữ liệu trước khi kết luận."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật Charles",
    "en": "Charles's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khi áp suất của một lượng khí không đổi, thể tích của khí tỉ lệ thuận với nhiệt độ tuyệt đối: V/T = hằng số, hay V₁/T₁ = V₂/T₂.",
       "en": "For a fixed amount of gas at constant pressure, the volume is directly proportional to the absolute temperature: V/T = constant, or V₁/T₁ = V₂/T₂."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Nhiệt độ tuyệt đối (thang Kelvin): T (K) = t (°C) + 273.",
       "en": "Absolute (kelvin) temperature: T (K) = t (°C) + 273."
      },
      {
       "vi": "Quá trình đẳng áp: quá trình biến đổi trạng thái khi áp suất không đổi. Đường đẳng áp trong hệ V – T là đường thẳng kéo dài qua gốc O.",
       "en": "An isobaric process is a change of state at constant pressure. On a V – T graph the isobar is a straight line which, extended, passes through O."
      },
      {
       "vi": "Độ không tuyệt đối 0 K (−273 °C): khí lí tưởng có thể tích bằng 0. Khí thật hoá lỏng trước khi tới đó, nên đoạn gần 0 K vẽ nét đứt.",
       "en": "Absolute zero, 0 K (−273 °C), is where an ideal gas would have zero volume. Real gases turn liquid before that, so the part near 0 K is drawn dashed."
      },
      {
       "vi": "Mô hình phân tử: nóng lên → phân tử chuyển động nhanh hơn, va chạm mạnh hơn; muốn giữ áp suất không đổi, khí phải chiếm thể tích lớn hơn.",
       "en": "Particle model: when heated, molecules move faster and hit harder; to keep the pressure the same, the gas must take up more space."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "At constant pressure, volume is directly proportional to absolute temperature.",
     "Khi áp suất không đổi, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối."
    ]
   ],
   "lenh": [
    [
     "Say the law in English with your partner.",
     "Nói định luật bằng tiếng Anh với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "directly proportional",
     "/dəˈrektli prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "isobaric",
     "/ˌaɪsəʊˈbærɪk/",
     "đẳng áp"
    ]
   ],
   "meo": "Nhắc lại dự đoán ở bước 1: đáp án B đúng với t, còn với T thì tỉ lệ thuận. Đây là lí do cần thang Kelvin."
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
      "vi": "Một lượng khí có thể tích 4,0 L ở 27 °C được đun nóng đẳng áp đến 127 °C. Tính thể tích khí lúc sau.",
      "en": "A gas has a volume of 4.0 L at 27 °C. It is heated at constant pressure to 127 °C. Find its new volume."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi nhiệt độ: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K.",
       "en": "Convert: T₁ = 27 + 273 = 300 K; T₂ = 127 + 273 = 400 K."
      },
      {
       "vi": "Định luật Charles: V₂ = V₁·T₂/T₁ = 4,0 · 400/300 ≈ 5,3 L.",
       "en": "Charles's law: V₂ = V₁·T₂/T₁ = 4.0 × 400/300 ≈ 5.3 L."
      },
      {
       "vi": "Kiểm tra: nhiệt độ tuyệt đối tăng 4/3 lần thì thể tích tăng 4/3 lần. Hợp lí.",
       "en": "Check: the absolute temperature goes up by 4/3, so the volume goes up by 4/3. Reasonable."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Always change degrees Celsius to kelvin first.",
     "Luôn đổi độ Celsius sang kelvin trước."
    ]
   ],
   "meo": "Viết ba bước Đổi đơn vị → Áp dụng công thức → Kiểm tra lên góc bảng, dùng lại cho mọi bài."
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
      "vi": "Hỏi một chatbot bài ví dụ trên, nó trả lời: “Áp suất không đổi nên V tỉ lệ thuận với nhiệt độ: V₂ = V₁·t₂/t₁ = 4,0 · 127/27 ≈ 18,8 L.”",
      "en": "Asked the worked example above, a chatbot answered: “The pressure is constant, so V is proportional to temperature: V₂ = V₁·t₂/t₁ = 4.0 × 127/27 ≈ 18.8 L.”"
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
        "en": "It used Celsius temperatures instead of absolute temperatures."
       },
       {
        "vi": "Dùng sai định luật Boyle.",
        "en": "It used Boyle's law by mistake."
       },
       {
        "vi": "Tính nhầm phép nhân.",
        "en": "It made a multiplication error."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V tỉ lệ thuận với T, không với t. Đáp số đúng là 5,3 L. Kiểm tra nhanh: thể tích tăng gần 5 lần khi khí chỉ nóng thêm 100 °C là vô lí.",
       "en": "V is proportional to T, not t. The right answer is 5.3 L. Quick check: the volume growing almost five times for only 100 °C more heating makes no sense."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: viết một câu lệnh hỏi AI để nó tự phát hiện lỗi này, rồi so sánh câu trả lời mới với lời giải của nhóm.",
      "en": "Task: write a prompt that makes the AI find this mistake itself, then compare its new answer with your group's solution."
     }
    }
   ],
   "giang": [
    [
     "AI can be wrong. Check its units and check if the answer makes sense.",
     "AI có thể sai. Kiểm tra đơn vị và xem đáp số có hợp lí không."
    ]
   ],
   "meo": "AI NLa, NLc: hiểu cách AI tạo câu trả lời và kiểm chứng bằng kiến thức vật lí. Không yêu cầu học sinh có tài khoản AI; GV chiếu câu trả lời mẫu."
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
       "vi": "Đồ thị nào biểu diễn quá trình đẳng áp của một lượng khí?",
       "en": "Which graph shows an isobaric process for a fixed amount of gas?"
      },
      "chon": [
       {
        "vi": "V – T là đường thẳng kéo dài qua gốc O.",
        "en": "V – T is a straight line that extends through O."
       },
       {
        "vi": "V – t là đường thẳng qua gốc O.",
        "en": "V – t is a straight line through O."
       },
       {
        "vi": "p – V là đường hypebol.",
        "en": "p – V is a hyperbola."
       },
       {
        "vi": "V – T là đường song song trục T.",
        "en": "V – T is a line parallel to the T axis."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V tỉ lệ thuận với T nên đồ thị V – T là đường thẳng qua O. Đường V – t cắt trục t ở −273 °C, không qua gốc.",
       "en": "V is proportional to T, so V – T is a straight line through O. The V – t line crosses the t axis at −273 °C, not at the origin."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một quả bóng bàn bị móp có thể tích khí 33,5 cm³ ở 20 °C được thả vào nước 80 °C. Coi áp suất không đổi, thể tích khí lúc sau khoảng",
       "en": "A dented table-tennis ball holds 33.5 cm³ of air at 20 °C. It is put in water at 80 °C. Taking the pressure as constant, the new volume is about"
      },
      "chon": [
       {
        "vi": "40,4 cm³.",
        "en": "40.4 cm³."
       },
       {
        "vi": "134 cm³.",
        "en": "134 cm³."
       },
       {
        "vi": "27,8 cm³.",
        "en": "27.8 cm³."
       },
       {
        "vi": "33,5 cm³.",
        "en": "33.5 cm³."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V₂ = 33,5 · (80 + 273)/(20 + 273) = 33,5 · 353/293 ≈ 40,4 cm³. Khí nở ra đẩy chỗ móp phồng lại.",
       "en": "V₂ = 33.5 × (80 + 273)/(20 + 273) = 33.5 × 353/293 ≈ 40.4 cm³. The air expands and pushes the dent out."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 10 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 10 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try these two questions on your own first.",
     "Các em tự làm hai câu này trước."
    ]
   ],
   "meo": "Đề tự luyện trên trang có chấm điểm và lời giải từng câu; cho học sinh làm ở nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Khinh khí cầu bay lên thế nào?",
    "en": "How does a hot-air balloon rise?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khinh khí cầu có thể tích 2 000 m³, miệng dưới để hở nên áp suất khí bên trong bằng áp suất khí quyển. Người ta đốt nóng khí bên trong từ 27 °C lên 87 °C.",
      "en": "A hot-air balloon has a volume of 2,000 m³. Its mouth is open, so the pressure inside equals atmospheric pressure. The air inside is heated from 27 °C to 87 °C."
     }
    },
    {
     "ds": [
      {
       "vi": "Lượng khí lúc đầu nếu đun nóng sẽ chiếm 2 000 · 360/300 = 2 400 m³, nên 400 m³ (đo ở 87 °C) tràn ra ngoài.",
       "en": "If heated, the original air would take up 2,000 × 360/300 = 2,400 m³, so 400 m³ (measured at 87 °C) spills out."
      },
      {
       "vi": "Khí còn lại chỉ bằng 300/360 = 5/6 lượng ban đầu: khí cầu nhẹ đi khoảng 1/6 khối lượng khí.",
       "en": "Only 300/360 = 5/6 of the original air stays: the balloon loses about 1/6 of its air mass."
      },
      {
       "vi": "Lực đẩy của không khí bên ngoài không đổi, khí bên trong nhẹ đi nên khí cầu bay lên.",
       "en": "The upthrust from the outside air stays the same while the air inside gets lighter, so the balloon rises."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao lốp xe đạp để ngoài nắng trưa dễ bị nổ? Định luật Charles có đủ để giải thích không?",
      "en": "Discuss: why can a bicycle tyre burst in the midday sun? Is Charles's law enough to explain it?"
     }
    }
   ],
   "giang": [
    [
     "Hot air is less dense, so the balloon rises.",
     "Không khí nóng nhẹ hơn nên khí cầu bay lên."
    ]
   ],
   "hoiGV": [
    [
     "Is the tyre's volume constant or its pressure?",
     "Lốp xe giữ thể tích hay áp suất không đổi?",
     "Gần như giữ thể tích; áp suất tăng theo nhiệt độ (học ở bài phương trình trạng thái), Charles chưa đủ."
    ]
   ],
   "meo": "Câu thảo luận lốp xe nối sang bài sau (phương trình trạng thái khí lí tưởng)."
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
        "Charles's law",
        "định luật Charles"
       ],
       [
        "isobaric process",
        "quá trình đẳng áp"
       ],
       [
        "thermodynamic temperature",
        "nhiệt độ nhiệt động lực học"
       ],
       [
        "absolute zero",
        "độ không tuyệt đối"
       ],
       [
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "constant pressure",
        "áp suất không đổi"
       ],
       [
        "kelvin",
        "kelvin (K)"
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
       "vi": "Viết định luật Charles bằng tiếng Anh trong một câu.",
       "en": "Write Charles's law in English in one sentence."
      },
      {
       "vi": "Vì sao phải đổi °C sang K trước khi dùng V₁/T₁ = V₂/T₂?",
       "en": "Why must you change °C to K before using V₁/T₁ = V₂/T₂?"
      },
      {
       "vi": "Một lượng khí 10 L ở 273 K, đun đẳng áp đến 546 K. Thể tích lúc sau?",
       "en": "A gas has 10 L at 273 K and is heated at constant pressure to 546 K. What is its new volume?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 20 L (T tăng gấp đôi thì V tăng gấp đôi).",
      "en": "Answer to question 3: 20 L (doubling T doubles V)."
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
      "vi": "Bài sau: phương trình trạng thái khí lí tưởng. Về nhà làm đề tự luyện Bài 10 trên Góc Lý Tin.",
      "en": "Next lesson: the ideal gas equation. At home, do the Lesson 10 practice test on Góc Lý Tin."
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
