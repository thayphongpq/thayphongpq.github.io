/* Bài giảng song ngữ – Bài 18. Ứng dụng hiện tượng cảm ứng điện từ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai18.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: Máy biến áp lí tưởng: U₂ = U₁N₂/N₁, I₂ = U₂/R, I₁ = I₂N₂/N₁, P₁ = P₂. U₁ = 220 V, N₁ = 1100: N₂ = 60 → U₂ = 12 V; R = 6 Ω → I₂ = 2 A, I₁ ≈ 0,109 A, P = 24 W. N₂ = 550 → U₂ = 110 V; N₂ = 2000 → U₂ = 400 V (tăng áp). AI sai: U₂ = U₁N₁/N₂ = 220·1100/60 ≈ 4033 V.
   Bài cũ vl12-bai18 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai18-moi",
 "tomTat": "../#/bai/bai-18-ung-dung-hien-tuong-cam-ung-dien-tu",
 "tieuDe": {
  "vi": "Bài 18. Ứng dụng hiện tượng cảm ứng điện từ (khung Góc Lý Tin)",
  "en": "Lesson 18. Applications of electromagnetic induction (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 24 theo kế hoạch giáo dục (slide 6 ô chữ và slide 12 góc thí nghiệm là phần thêm, 3 + 6 phút)",
  "thietBi": {
   "gv": [
    {
     "vi": "Một cục sạc điện thoại cũ đã tháo vỏ (không cắm điện) hoặc ảnh máy biến áp; nam châm mạnh và đồng xu, tấm nhôm.",
     "en": "An old phone charger opened up (unplugged) or a photo of a transformer; a strong magnet, a coin and an aluminium sheet."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; có thể cho nhóm trình bày bằng tiếng Anh (3–5 phút) mô hình phanh điện từ (slide 16) hoặc bài trình chiếu về dòng điện Foucault trong nhiệm vụ về nhà. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic fields chapter; groups can present their eddy-current brake model (slide 16) or their homework slides on eddy currents in English (3–5 minutes). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.18, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "transformer",
     "am": "/trænsˈfɔːmə(r)/",
     "nghia": "máy biến áp",
     "cau": "A transformer consists of two coils with different numbers of turns wound on a closed iron core."
    },
    {
     "tu": "primary coil",
     "am": "/ˈpraɪməri kɔɪl/",
     "nghia": "cuộn sơ cấp",
     "cau": "One of the two coils is connected to an alternating current source and is called the primary coil."
    },
    {
     "tu": "secondary coil",
     "am": "/ˈsekəndri kɔɪl/",
     "nghia": "cuộn thứ cấp",
     "cau": "The second coil, which is connected to the electrical load, is called the secondary coil."
    },
    {
     "tu": "number of turns",
     "am": "/ˈnʌmbər əv tɜːnz/",
     "nghia": "số vòng dây",
     "cau": "The voltage ratio between the primary and secondary coils is equal to the ratio of their numbers of turns."
    },
    {
     "tu": "eddy current",
     "am": "/ˈedi ˈkʌrənt/",
     "nghia": "dòng điện Foucault / dòng điện xoáy",
     "cau": "The iron core is made of silicon steel sheets insulated from each other to reduce energy loss due to eddy currents."
    },
    {
     "tu": "induction coil",
     "am": "/ɪnˈdʌkʃn kɔɪl/",
     "nghia": "cuộn dây cảm ứng",
     "cau": "When the steel string vibrates, it causes a varying magnetic flux through the induction coil."
    },
    {
     "tu": "Faraday's law of induction",
     "am": "/ˈfærədeɪz lɔː əv ɪnˈdʌkʃn/",
     "nghia": "định luật cảm ứng Faraday",
     "cau": "We can apply Faraday's law of induction and Lenz's law to explain how a wireless charger works."
    },
    {
     "tu": "magnetic damping",
     "am": "/mæɡˈnetɪk ˈdæmpɪŋ/",
     "nghia": "giảm chấn từ (hãm dao động bằng dòng điện Foucault)",
     "cau": "Eddy currents have many practical applications, such as in metallurgy and magnetic damping."
    },
    {
     "tu": "electromagnetic braking",
     "am": "/ɪˌlektrəʊmæɡˈnetɪk ˈbreɪkɪŋ/",
     "nghia": "phanh điện từ",
     "cau": "Electromagnetic braking uses eddy currents to slow down moving vehicles smoothly."
    },
    {
     "tu": "induction cooker",
     "am": "/ɪnˈdʌkʃn ˈkʊkə(r)/",
     "nghia": "bếp từ",
     "cau": "An induction cooker relies on the thermal energy produced by large eddy currents in a metal pot."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả cấu tạo, nguyên tắc",
       "en": "Describing structure and how a device works"
      },
      "mau": [
       "A transformer consists of a primary coil and a secondary coil wound on a closed iron core.",
       "The alternating current in the primary coil produces a changing magnetic flux in the core."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, phân loại",
       "en": "Comparing and classifying"
      },
      "mau": [
       "This is a step-up transformer because the secondary coil has more turns than the primary coil.",
       "A microwave oven does not use electromagnetic induction; it uses electromagnetic waves."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân – kết quả",
       "en": "Explaining cause and effect"
      },
      "mau": [
       "The plate stops quickly because the eddy currents produce a force that opposes its motion.",
       "The core is laminated so that the eddy currents are smaller and less energy is lost."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The secondary voltage is … volts.",
       "The secondary coil needs … turns."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày Phiếu học tập số 2 (máy biến áp), trả lời câu hỏi về đàn ghi ta điện, giải thích vì sao không dùng nồi thuỷ tinh trên bếp từ, xếp thẻ thiết bị và nêu lí do chọn nguồn tin cậy.",
     "en": "Ss produce English sentences when they present Worksheet 2 (transformers), answer the electric-guitar questions, explain why a glass pot cannot be used on an induction cooker, sort the device cards and give reasons for choosing reliable sources."
    }
   },
   "c4": {
    "content": {
     "vi": "Máy biến áp: cấu tạo, nguyên tắc, U₁/U₂ = N₁/N₂, máy tăng áp – hạ áp; sạc không dây; đàn ghi ta điện; dòng điện Foucault: bếp từ, phanh điện từ, giảm chấn từ, lõi ghép lá thép; an toàn điện.",
     "en": "Transformers: structure, principle, U₁/U₂ = N₁/N₂, step-up and step-down; wireless chargers; the electric guitar; eddy currents: induction cookers, electromagnetic braking, magnetic damping, laminated cores; electrical safety."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thiết bị, so sánh, phân loại, giải thích nguyên nhân – kết quả và nêu kết quả tính có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to describe devices, compare and classify, explain cause and effect and give results with units."
    },
    "cognition": {
     "vi": "Chứng minh U₁/U₂ = N₁/N₂ từ định luật Faraday; giải thích chuỗi hoạt động của đàn ghi ta điện; dự đoán – quan sát – giải thích con lắc dòng Foucault; phân loại thiết bị; đánh giá độ tin cậy của nguồn tin.",
     "en": "Derive U₁/U₂ = N₁/N₂ from Faraday's law; explain the chain of how an electric guitar works; predict, observe and explain the eddy-current pendulum; classify devices; judge how reliable a source is."
    },
    "culture": {
     "vi": "Đường dây 500 kV Bắc – Nam và trạm biến áp gần nhà; bếp từ, sạc không dây trong gia đình Việt Nam; an toàn điện và quyền riêng tư với công tơ điện tử.",
     "en": "Vietnam's 500 kV North–South power line and local substations; induction cookers and wireless chargers in Vietnamese homes; electrical safety and privacy with smart meters."
    }
   },
   "phieu": {
    "tomTat": [
     "A transformer changes the voltage of an alternating current by electromagnetic induction. For an ideal transformer, the r.m.s. voltages and the numbers of turns of the primary and secondary coils are related by U₁/U₂ = N₁/N₂. If N₂ > N₁ it is a step-up transformer; if N₂ < N₁ it is a step-down transformer. A transformer does not work with a steady (direct) current.",
     "Eddy currents are induced currents that circulate inside a solid conductor when it is in a changing magnetic field. They are useful in electromagnetic braking, magnetic damping and induction heating (induction cookers), but they cause unwanted thermal energy loss in transformers, which is reduced by using laminated cores (thin insulated steel sheets)."
    ],
    "viDu": {
     "de": "A step-down transformer connected to the 220 V a.c. mains supply is used to charge a small electronic device that needs an operating voltage of 11 V. The primary coil has 1000 turns. Find the number of turns needed in the secondary coil. Assume the transformer is ideal (100% efficient).",
     "buoc": [
      "Step 1 – Identify the known values: U₁ = 220 V, U₂ = 11 V, N₁ = 1000.",
      "Step 2 – Write the formula for an ideal transformer: U₁/U₂ = N₁/N₂, so N₂ = N₁ × U₂/U₁.",
      "Step 3 – Substitute and conclude: N₂ = 1000 × 11/220 = 50. The secondary coil needs 50 turns."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A transformer does not work when its primary coil is connected to a battery because",
      "chon": [
       "the iron core is made of thin sheets.",
       "the magnetic flux through the secondary coil does not change.",
       "the primary coil has too many turns.",
       "the battery voltage is too low."
      ],
      "dung": 1,
      "dap": "B. A steady current gives a steady flux, so no e.m.f. is induced in the secondary coil."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "primary coil",
        "cuộn sơ cấp"
       ],
       [
        "secondary coil",
        "cuộn thứ cấp"
       ],
       [
        "eddy current",
        "dòng điện Foucault / dòng điện xoáy"
       ],
       [
        "electromagnetic braking",
        "phanh điện từ"
       ]
      ],
      "dap": "1 – cuộn sơ cấp; 2 – cuộn thứ cấp; 3 – dòng điện Foucault / dòng điện xoáy; 4 – phanh điện từ."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In a ______ transformer, the secondary coil has more turns than the primary coil. A transformer works only with ______ current. Its core is made of thin insulated sheets to reduce ______ currents.",
      "dap": "step-up; alternating; eddy."
     },
     {
      "loai": "tinh",
      "de": "A step-up transformer at a power station has 500 turns in its primary coil and 25 000 turns in its secondary coil. The primary voltage is 10 kV. Calculate the secondary voltage (assume an ideal transformer).",
      "dap": "U₂ = U₁ × N₂/N₁ = 10 000 × 25 000/500 = 500 000 V = 500 kV."
     },
     {
      "loai": "tinh",
      "de": "A step-down transformer near a residential area lowers the voltage from 22 kV to 220 V. Its secondary coil has 400 turns. Calculate the number of turns in the primary coil (assume an ideal transformer).",
      "dap": "N₁ = N₂ × U₁/U₂ = 400 × 22 000/220 = 40 000 turns."
     },
     {
      "loai": "dungSai",
      "de": "An ideal transformer has 2200 turns in the primary coil and 120 turns in the secondary coil. The primary coil is connected to a 220 V a.c. supply.",
      "y": [
       {
        "en": "It is a step-down transformer.",
        "dung": true
       },
       {
        "en": "The secondary voltage is 12 V.",
        "dung": true
       },
       {
        "en": "If the primary coil is connected to a 12 V battery instead, the secondary voltage is about 0.65 V.",
        "dung": false
       },
       {
        "en": "When a 6.0 Ω resistor is connected to the secondary coil, the current in it is 2.0 A.",
        "dung": true
       }
      ],
      "dap": "a True: N₂ < N₁. b True: U₂ = 220 × 120/2200 = 12 V. c False: a battery gives a steady current, the flux does not change, so U₂ = 0. d True: I₂ = U₂/R = 12/6.0 = 2.0 A."
     },
     {
      "loai": "giaiThich",
      "de": "Using the ideas of magnetic fields and electromagnetic induction, briefly explain how plucking a steel string on an electric guitar produces an electrical signal in the induction (pickup) coil. Why must the string be made of a magnetic material such as steel?",
      "dap": "The permanent magnet in the pickup magnetises the steel string. When the string vibrates, the magnetic flux through the induction coil changes periodically, so an alternating e.m.f. with the same frequency as the string is induced (Faraday's law). The signal is amplified and sent to a loudspeaker. The string must be magnetic so that it can be magnetised; a nylon or copper string would not change the flux through the coil."
     },
     {
      "loai": "giaiThich",
      "de": "In a demonstration, a solid copper plate swings like a pendulum between the poles of a strong permanent magnet. It slows down and stops very quickly. When it is replaced by a copper plate with deep vertical slots, it swings for much longer. Explain this using eddy currents.",
      "dap": "As the solid plate moves through the field, the flux through parts of it changes, so large eddy currents are induced in it. By Lenz's law, these currents produce forces that oppose the motion (magnetic damping), so the plate stops quickly and its kinetic energy becomes thermal energy. The slots break the paths of the eddy currents, so the currents and the opposing force are much smaller and the plate swings for longer."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 18 (Lesson 12.18), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu và 3 câu hỏi của tài liệu (câu 4, 7, 8); thêm câu chọn đáp án, nối cột, điền khuyết, câu máy hạ áp 22 kV → 220 V và câu Đúng/Sai. Đã chỉnh câu 4: tài liệu cho máy tăng áp truyền tải có điện áp sơ cấp 120 V (không sát thực tế, máy phát ở nhà máy điện cỡ 10–20 kV) → đổi thành 10 kV, đáp số 500 kV (đúng cấp điện áp đường dây 500 kV Bắc – Nam). Đã tính lại mọi đáp số (50 vòng; 500 kV; 40 000 vòng; 12 V; 2,0 A)."
   },
   "docCongThuc": [
    [
     "U₁/U₂ = N₁/N₂",
     "U one over U two equals N one over N two",
     "For an ideal transformer, the ratio of the voltages equals the ratio of the numbers of turns."
    ],
    [
     "N₂ > N₁",
     "N two is greater than N one",
     "The secondary coil has more turns: a step-up transformer (N₂ < N₁: a step-down transformer)."
    ],
    [
     "e = −N·ΔΦ/Δt",
     "e equals minus N delta phi over delta t",
     "Faraday's law of induction: the e.m.f. in each coil is proportional to its number of turns and to the rate of change of flux."
    ],
    [
     "500 kV",
     "five hundred kilovolts",
     "The voltage of the North–South transmission line in Vietnam."
    ],
    [
     "220 V, 50 Hz",
     "two hundred and twenty volts, fifty hertz",
     "The r.m.s. voltage and the frequency of the mains supply in Vietnam."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả đúng cấu tạo, nguyên tắc của máy biến áp; vận dụng đúng U₁/U₂ = N₁/N₂, phân biệt máy tăng áp, hạ áp.",
      "en": "Describes the structure and principle of a transformer correctly; uses U₁/U₂ = N₁/N₂ correctly and tells step-up from step-down."
     },
     {
      "vi": "Giải thích được sạc không dây, đàn ghi ta điện, bếp từ, phanh điện từ bằng cảm ứng điện từ và dòng điện Foucault.",
      "en": "Explains wireless chargers, electric guitars, induction cookers and electromagnetic braking with electromagnetic induction and eddy currents."
     },
     {
      "vi": "Nêu được quy tắc an toàn điện và phân biệt được thiết bị dùng / không dùng cảm ứng điện từ.",
      "en": "States the electrical safety rules and tells devices that use induction from those that do not."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: transformer, primary coil, secondary coil, eddy current, induction cooker, electromagnetic braking.",
      "en": "Uses the key words correctly: transformer, primary coil, secondary coil, eddy current, induction cooker, electromagnetic braking."
     },
     {
      "vi": "Đọc đúng công thức “U one over U two equals N one over N two”, giải thích nguyên nhân – kết quả bằng câu theo mẫu “… because …, so …”.",
      "en": "Reads “U one over U two equals N one over N two” correctly and explains cause and effect with the frame “… because …, so …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức máy biến áp lí tưởng và đọc bằng tiếng Anh.",
      "en": "Write the formula for an ideal transformer and say it in English."
     },
     {
      "vi": "Vì sao không dùng nồi thuỷ tinh trên bếp từ được?",
      "en": "Why can't a glass pot be used on an induction cooker?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: primary coil, eddy current, electromagnetic braking.",
      "en": "Write the Vietnamese meaning of: primary coil, eddy current, electromagnetic braking."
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
     "vi": "Gợi tò mò về cảm ứng điện từ trong đời sống; dự đoán.",
     "en": "Spark curiosity about induction in daily life; predict."
    },
    "noiDung": {
     "vi": "Video con lắc dòng Foucault; câu dự đoán.",
     "en": "Eddy-current pendulum video; prediction question."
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
     "vi": "Đo U₂, I₁, I₂ khi đổi N₂.",
     "en": "Measure U₂, I₁, I₂ while changing N₂."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-may-bien-ap; bảng số liệu.",
     "en": "Simulation vl12-may-bien-ap; data table."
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
     "vi": "Tính U₂/U₁, N₂/N₁, P₁, P₂ và so sánh.",
     "en": "Work out U₂/U₁, N₂/N₁, P₁, P₂ and compare."
    },
    "noiDung": {
     "vi": "Bảng tính, công thức tỉ số.",
     "en": "Spreadsheet, ratio formulas."
    },
    "sanPham": {
     "vi": "Bảng tỉ số và kết luận.",
     "en": "Ratio table and conclusion."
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
     "vi": "Kiến thức: máy biến áp và dòng điện Foucault",
     "en": "Explain: transformers and eddy currents"
    },
    "slide": [
     10,
     10
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phát biểu nguyên tắc máy biến áp, công thức, dòng Foucault song ngữ.",
     "en": "State how a transformer works, its formula and eddy currents in both languages."
    },
    "noiDung": {
     "vi": "U₂/U₁ = N₂/N₁ = I₁/I₂ (lí tưởng); lõi thép ghép lá mỏng để giảm dòng Foucault.",
     "en": "U₂/U₁ = N₂/N₁ = I₁/I₂ (ideal); laminated iron core to cut eddy currents."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–10): yêu cầu HS tự phát biểu kiến thức từ số liệu, đối chiếu SGK, giải ví dụ mẫu.",
      "en": "T sets the task (slides 10–10): ask Ss to state the idea from their data, compare with the textbook and solve the worked example.",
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
     11,
     11
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phản biện lời giải AI lật ngược tỉ số vòng dây.",
     "en": "Question an AI solution that flips the turns ratio."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, U₂ = 12 V.",
     "en": "The mistake named and U₂ = 12 V."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–11): chiếu câu trả lời của AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 11–11): show the AI answer and ask if it is right.",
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
     12,
     16
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào sạc, truyền tải điện, bếp từ; củng cố từ vựng.",
     "en": "Practise and apply to chargers, power lines, induction cookers; review vocabulary."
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
      "vi": "GV giao nhiệm vụ (slide 12–16): giao câu luyện tập, bài vận dụng, trò chơi ghép thẻ và phiếu ra lớp.",
      "en": "T sets the task (slides 12–16): set the practice questions, the application, the card game and the exit ticket.",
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
    "vi": "Chương III. Từ trường",
    "en": "Chapter III. Magnetic field"
   },
   "tieu": {
    "vi": "Bài 18. Ứng dụng hiện tượng cảm ứng điện từ",
    "en": "Lesson 18. Applications of electromagnetic induction"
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
      "vi": "Tấm nhôm dừng lại giữa hai cực nam châm → đo U₂, I₂ của máy biến áp trên mô phỏng → tự rút ra U₂/U₁ = N₂/N₁ → kiểm chứng, phản biện cùng AI",
      "en": "An aluminium sheet stops between magnet poles → measure U₂ and I₂ of a transformer on the simulation → find U₂/U₁ = N₂/N₁ yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 1 tiết (45 phút)",
      "en": "Time: 1 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Your phone charger turns 220 volts into about 5 volts. How?",
     "Chào cả lớp. Cục sạc điện thoại biến 220 V thành khoảng 5 V. Bằng cách nào?"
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
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến áp"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-may-bien-ap (máy biến áp lí tưởng 50 Hz; U₁ 0–240 V, N₁ 100–2000, N₂ 25–2000 vòng, R 2–200 Ω; hiện U₂, I₁, I₂, P₁, P₂). Bài 1 tiết nên mỗi bước làm gọn. Bài cũ (vl12-bai18) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** cấu tạo, nguyên tắc hoạt động của máy biến áp và dòng điện Foucault.",
       "en": "**Recognise** how a transformer is built and works, and what eddy currents are."
      },
      {
       "vi": "**Đo U₂, I₁, I₂ trên mô phỏng** khi đổi số vòng dây, xử lí bằng bảng tính.",
       "en": "**Measure U₂, I₁ and I₂ on the simulation** while changing the turns and analyse them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức U₂/U₁ = N₂/N₁ và ứng dụng của dòng Foucault.",
       "en": "**State U₂/U₁ = N₂/N₁ and the uses of eddy currents in Vietnamese and in English**."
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
         "vi": "Xem con lắc dòng Foucault; dự đoán",
         "en": "Watch the eddy-current pendulum; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo U₂, I₂ trên mô phỏng",
         "en": "Measure U₂ and I₂ on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: U₂/U₁ và N₂/N₁",
         "en": "Spreadsheet: U₂/U₁ and N₂/N₁"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Máy biến áp, dòng Foucault song ngữ",
         "en": "Transformers and eddy currents in two languages"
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
         "vi": "Đề có lời giải trên trang, sạc điện thoại, bếp từ",
         "en": "Practice test with solutions on the site, chargers, induction cookers"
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
         "vi": "Tìm kiếm, lọc thông tin tin cậy về cơ chế hoạt động của bếp từ, máy biến áp.",
         "en": "Search for and filter reliable information on how induction cookers and transformers work."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ nội dung số về quy tắc an toàn điện qua nền tảng phù hợp để tuyên truyền.",
         "en": "Share digital content about electrical safety rules on a suitable platform to inform the community."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo bài thuyết trình đa phương tiện giải thích ứng dụng của dòng điện Foucault.",
         "en": "Make a multimedia presentation that explains uses of eddy (Foucault) currents."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của hệ thống quản lí năng lượng thông minh (có AI) đến giảm hao phí điện và bảo vệ môi trường.",
         "en": "Analyse how smart energy-management systems (with AI) reduce energy loss and protect the environment."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá nguyên tắc đạo đức khi thu thập dữ liệu tiêu thụ điện của người dùng trong lưới điện thông minh (Smart Grid).",
         "en": "Judge the ethical rules for collecting users' electricity data in a smart grid."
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
         "vi": "transformer",
         "en": "transformer"
        },
        {
         "vi": "/trænsˈfɔːmə(r)/",
         "en": "/trænsˈfɔːmə(r)/"
        },
        {
         "vi": "máy biến áp",
         "en": "máy biến áp"
        }
       ],
       [
        {
         "vi": "primary coil",
         "en": "primary coil"
        },
        {
         "vi": "/ˈpraɪməri kɔɪl/",
         "en": "/ˈpraɪməri kɔɪl/"
        },
        {
         "vi": "cuộn sơ cấp",
         "en": "cuộn sơ cấp"
        }
       ],
       [
        {
         "vi": "secondary coil",
         "en": "secondary coil"
        },
        {
         "vi": "/ˈsekəndri kɔɪl/",
         "en": "/ˈsekəndri kɔɪl/"
        },
        {
         "vi": "cuộn thứ cấp",
         "en": "cuộn thứ cấp"
        }
       ],
       [
        {
         "vi": "number of turns",
         "en": "number of turns"
        },
        {
         "vi": "/ˈnʌmbər əv tɜːnz/",
         "en": "/ˈnʌmbər əv tɜːnz/"
        },
        {
         "vi": "số vòng dây",
         "en": "số vòng dây"
        }
       ],
       [
        {
         "vi": "eddy current",
         "en": "eddy current"
        },
        {
         "vi": "/ˈedi ˈkʌrənt/",
         "en": "/ˈedi ˈkʌrənt/"
        },
        {
         "vi": "dòng điện Foucault / dòng điện xoáy",
         "en": "dòng điện Foucault / dòng điện xoáy"
        }
       ],
       [
        {
         "vi": "induction coil",
         "en": "induction coil"
        },
        {
         "vi": "/ɪnˈdʌkʃn kɔɪl/",
         "en": "/ɪnˈdʌkʃn kɔɪl/"
        },
        {
         "vi": "cuộn dây cảm ứng",
         "en": "cuộn dây cảm ứng"
        }
       ],
       [
        {
         "vi": "Faraday's law of induction",
         "en": "Faraday's law of induction"
        },
        {
         "vi": "/ˈfærədeɪz lɔː əv ɪnˈdʌkʃn/",
         "en": "/ˈfærədeɪz lɔː əv ɪnˈdʌkʃn/"
        },
        {
         "vi": "định luật cảm ứng Faraday",
         "en": "định luật cảm ứng Faraday"
        }
       ],
       [
        {
         "vi": "magnetic damping",
         "en": "magnetic damping"
        },
        {
         "vi": "/mæɡˈnetɪk ˈdæmpɪŋ/",
         "en": "/mæɡˈnetɪk ˈdæmpɪŋ/"
        },
        {
         "vi": "giảm chấn từ (hãm dao động bằng dòng điện Foucault)",
         "en": "giảm chấn từ (hãm dao động bằng dòng điện Foucault)"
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
     "transformer",
     "/trænsˈfɔːmə(r)/",
     "máy biến áp"
    ],
    [
     "primary coil",
     "/ˈpraɪməri kɔɪl/",
     "cuộn sơ cấp"
    ],
    [
     "secondary coil",
     "/ˈsekəndri kɔɪl/",
     "cuộn thứ cấp"
    ],
    [
     "number of turns",
     "/ˈnʌmbər əv tɜːnz/",
     "số vòng dây"
    ]
   ],
   "meo": "Bảng từ theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh của Bộ (như bài cũ), để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "1. Khởi động · Engage",
    "en": "1. Engage"
   },
   "tieu": {
    "vi": "Thí nghiệm thật: con lắc dòng Foucault",
    "en": "Real experiment: an eddy-current pendulum"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Con lắc dòng Foucault: tấm nhôm đi qua nam châm",
       "en": "An eddy-current pendulum: an aluminium sheet swings through a magnet"
      },
      "yt": "0b0V0impJ_E",
      "nguon": "YouTube – kênh Physics Demos, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một tấm nhôm treo như con lắc, dao động qua khe giữa hai cực nam châm.",
        "en": "An aluminium sheet hangs like a pendulum and swings between the poles of a magnet."
       },
       {
        "vi": "So tấm nhôm liền với tấm nhôm có xẻ rãnh.",
        "en": "Compare a solid sheet with a slotted one."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tấm nhôm liền dừng nhanh khi đi qua nam châm vì",
       "en": "The solid sheet stops quickly in the magnet because"
      },
      "chon": [
       {
        "vi": "trong tấm xuất hiện dòng điện cảm ứng (dòng Foucault) cản chuyển động.",
        "en": "induced currents (eddy currents) in it oppose the motion."
       },
       {
        "vi": "nhôm bị nam châm hút.",
        "en": "the magnet attracts aluminium."
       },
       {
        "vi": "không khí cản.",
        "en": "air resistance."
       },
       {
        "vi": "tấm nhôm nặng.",
        "en": "the sheet is heavy."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tấm xẻ rãnh cắt đường đi của dòng Foucault nên dừng chậm hơn.",
       "en": "Slots cut the eddy-current paths, so the slotted sheet stops more slowly."
      }
     }
    }
   ],
   "giang": [
    [
     "Which sheet stops first?",
     "Tấm nào dừng trước?"
    ]
   ],
   "meo": "Làm thật: thả nam châm mạnh qua ống nhôm hoặc ống đồng, nam châm rơi chậm hẳn."
  },
  {
   "phut": 2,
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
      "vi": "Máy biến áp có cuộn thứ cấp ít vòng hơn cuộn sơ cấp thì điện áp ra",
      "en": "If a transformer's secondary coil has fewer turns than the primary, the output voltage is"
     }
    },
    {
     "ds": [
      {
       "vi": "A. lớn hơn điện áp vào.",
       "en": "A. higher than the input."
      },
      {
       "vi": "B. nhỏ hơn điện áp vào.",
       "en": "B. lower than the input."
      },
      {
       "vi": "C. bằng điện áp vào.",
       "en": "C. the same as the input."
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
   "phut": 8,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo trên mô phỏng máy biến áp",
    "en": "Measure on the transformer simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Máy biến áp (mô phỏng của Góc Lý Tin)",
       "en": "Transformer (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-may-bien-ap.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; U₁ = 220 V, N₁ = 1100, N₂ = 60, R = 6 Ω cho U₂ = 12 V, I₂ = 2 A",
      "ds": [
       {
        "vi": "Đặt U₁ = 220 V, N₁ = 1100, R = 6 Ω. Đổi N₂ = 60; 550; 1100; 2000 vòng, ghi U₂, I₁, I₂ vào bảng.",
        "en": "Set U₁ = 220 V, N₁ = 1100, R = 6 Ω. Try N₂ = 60, 550, 1100, 2000 turns; record U₂, I₁, I₂ in the table."
       },
       {
        "vi": "Đặt U₁ = 0: còn điện áp ra không?",
        "en": "Set U₁ = 0: is there any output?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Record the output voltage for each number of turns.",
     "Ghi điện áp ra cho mỗi số vòng."
    ]
   ],
   "lenh": [
    [
     "Is this a step-up or a step-down transformer?",
     "Đây là máy tăng áp hay hạ áp?"
    ]
   ]
  },
  {
   "phut": 3,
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
        "vi": "N₂ (vòng)",
        "en": "N₂ (turns)"
       },
       {
        "vi": "U₂ (V)",
        "en": "U₂ (V)"
       },
       {
        "vi": "Loại máy",
        "en": "Type"
       }
      ],
      "hang": [
       [
        {
         "vi": "60",
         "en": "60"
        },
        {
         "vi": "12",
         "en": "12"
        },
        {
         "vi": "hạ áp",
         "en": "step-down"
        }
       ],
       [
        {
         "vi": "550",
         "en": "550"
        },
        {
         "vi": "110",
         "en": "110"
        },
        {
         "vi": "hạ áp",
         "en": "step-down"
        }
       ],
       [
        {
         "vi": "1100",
         "en": "1100"
        },
        {
         "vi": "220",
         "en": "220"
        },
        {
         "vi": "U₂ = U₁",
         "en": "U₂ = U₁"
        }
       ],
       [
        {
         "vi": "2000",
         "en": "2000"
        },
        {
         "vi": "400",
         "en": "400"
        },
        {
         "vi": "tăng áp",
         "en": "step-up"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Fewer secondary turns, lower voltage.",
     "Ít vòng thứ cấp thì điện áp thấp hơn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "So tỉ số bằng bảng tính",
    "en": "Compare ratios in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thêm cột U₂/U₁ và cột N₂/N₁: hai cột có bằng nhau không?",
       "en": "Add columns U₂/U₁ and N₂/N₁: are they equal?"
      },
      {
       "vi": "Với N₂ = 60, R = 6 Ω: tính P₁ = U₁I₁ và P₂ = U₂I₂.",
       "en": "For N₂ = 60, R = 6 Ω: work out P₁ = U₁I₁ and P₂ = U₂I₂."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: U₂/U₁ = N₂/N₁; P₁ = 220·0,109 ≈ 24 W = P₂ = 12·2 W.",
      "en": "Sample result: U₂/U₁ = N₂/N₁; P₁ = 220 × 0.109 ≈ 24 W = P₂ = 12 × 2 W."
     }
    }
   ],
   "giang": [
    [
     "The voltage ratio equals the turns ratio.",
     "Tỉ số điện áp bằng tỉ số vòng dây."
    ]
   ],
   "meo": "Năng lực số: công thức tỉ số, kiểm tra hai cột bằng nhau."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Máy biến áp và dòng Foucault",
    "en": "Transformers and eddy currents"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Máy biến áp gồm lõi thép và hai cuộn dây. Dòng xoay chiều ở cuộn sơ cấp tạo từ thông biến thiên trong lõi, gây suất điện động cảm ứng ở cuộn thứ cấp. Máy không hoạt động với dòng một chiều.",
       "en": "A transformer has an iron core and two coils. Alternating current in the primary makes a changing flux in the core, which induces an e.m.f. in the secondary. It does not work with direct current."
      },
      {
       "vi": "Lí tưởng: U₂/U₁ = N₂/N₁ = I₁/I₂. N₂ > N₁: tăng áp; N₂ < N₁: hạ áp.",
       "en": "Ideal: U₂/U₁ = N₂/N₁ = I₁/I₂. N₂ > N₁: step-up; N₂ < N₁: step-down."
      },
      {
       "vi": "Dòng Foucault: dòng cảm ứng trong khối kim loại đặt trong từ trường biến thiên. Có lợi: bếp từ, phanh điện từ. Có hại: làm nóng lõi máy, nên lõi ghép từ lá thép mỏng cách điện.",
       "en": "Eddy currents: induced currents in metal in a changing field. Useful: induction cookers, magnetic brakes. Harmful: they heat transformer cores, so cores are made of thin insulated sheets."
      }
     ]
    }
   ],
   "giang": [
    [
     "A transformer only works with alternating current.",
     "Máy biến áp chỉ hoạt động với dòng xoay chiều."
    ]
   ],
   "lenh": [
    [
     "Explain why the core is laminated.",
     "Giải thích vì sao lõi ghép lá mỏng."
    ]
   ],
   "tu": [
    [
     "laminated core",
     "/ˈlæmɪneɪtɪd kɔː/",
     "lõi ghép lá mỏng"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1."
  },
  {
   "phut": 5,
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
      "vi": "Đề: U₁ = 220 V, N₁ = 1100 vòng, N₂ = 60 vòng. Tìm U₂. Chatbot: “U₂ = U₁·N₁/N₂ = 220·1100/60 ≈ 4033 V.”",
      "en": "Problem: U₁ = 220 V, N₁ = 1100 turns, N₂ = 60 turns. Find U₂. A chatbot: “U₂ = U₁·N₁/N₂ = 220 × 1100/60 ≈ 4033 V.”"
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
        "vi": "Lật ngược tỉ số: đúng là U₂ = U₁N₂/N₁ = 12 V.",
        "en": "It flipped the ratio: U₂ = U₁N₂/N₁ = 12 V."
       },
       {
        "vi": "Sai đơn vị.",
        "en": "Wrong unit."
       },
       {
        "vi": "Phải dùng dòng điện.",
        "en": "It should use current."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cuộn thứ cấp ít vòng hơn nên phải hạ áp. Mô phỏng cho U₂ = 12 V.",
       "en": "The secondary has fewer turns, so the voltage must go down. The simulation gives U₂ = 12 V."
      }
     }
    }
   ],
   "giang": [
    [
     "Check whether the answer makes sense first.",
     "Kiểm tra đáp số có hợp lí không trước đã."
    ]
   ]
  },
  {
   "phut": 4,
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
       "vi": "Sạc cần 5 V từ 220 V. Cuộn sơ cấp 2200 vòng thì cuộn thứ cấp có",
       "en": "A charger needs 5 V from 220 V. With 2200 primary turns, the secondary has"
      },
      "chon": [
       {
        "vi": "50 vòng.",
        "en": "50 turns."
       },
       {
        "vi": "500 vòng.",
        "en": "500 turns."
       },
       {
        "vi": "5 vòng.",
        "en": "5 turns."
       },
       {
        "vi": "96800 vòng.",
        "en": "96,800 turns."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "N₂ = N₁U₂/U₁ = 2200·5/220 = 50 vòng.",
       "en": "N₂ = N₁U₂/U₁ = 2200 × 5/220 = 50 turns."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 18 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 18 practice test with solutions on Góc Lý Tin."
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
   "phut": 3,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Cảm ứng điện từ quanh ta",
    "en": "Induction around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Truyền tải điện đi xa: tăng áp lên hàng trăm kV để dòng nhỏ, giảm hao phí trên dây; tới nơi dùng thì hạ áp.",
       "en": "Long-distance power: step up to hundreds of kV so the current is small and less energy is lost; step down near users."
      },
      {
       "vi": "Bếp từ dùng dòng Foucault làm nóng đáy nồi kim loại.",
       "en": "Induction cookers use eddy currents to heat the metal pot base."
      },
      {
       "vi": "Tàu điện, xe tải lớn dùng phanh điện từ không mòn.",
       "en": "Trains and heavy lorries use eddy-current brakes that don't wear out."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao bếp từ không đun được nồi thủy tinh?",
      "en": "Discuss: why can't an induction cooker heat a glass pot?"
     }
    }
   ],
   "giang": [
    [
     "High voltage means small current and less loss.",
     "Điện áp cao thì dòng nhỏ, hao phí ít."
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
        "transformer",
        "máy biến áp"
       ],
       [
        "primary coil",
        "cuộn sơ cấp"
       ],
       [
        "secondary coil",
        "cuộn thứ cấp"
       ],
       [
        "number of turns",
        "số vòng dây"
       ],
       [
        "eddy current",
        "dòng điện Foucault / dòng điện xoáy"
       ],
       [
        "induction coil",
        "cuộn dây cảm ứng"
       ],
       [
        "Faraday's law of induction",
        "định luật cảm ứng Faraday"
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
       "vi": "Viết công thức máy biến áp lí tưởng, đọc bằng tiếng Anh.",
       "en": "Write the ideal transformer formula and read it in English."
      },
      {
       "vi": "Vì sao lõi máy biến áp ghép từ lá thép mỏng?",
       "en": "Why is a transformer core made of thin steel sheets?"
      },
      {
       "vi": "U₁ = 220 V, N₁ = 500, N₂ = 1000. Tính U₂, máy tăng hay hạ áp?",
       "en": "U₁ = 220 V, N₁ = 500, N₂ = 1000. Find U₂; step-up or step-down?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: U₂ = 440 V, máy tăng áp.",
      "en": "Answer to question 3: U₂ = 440 V, a step-up transformer."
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
      "vi": "Bài sau: ôn tập chương Từ trường. Về nhà làm đề tự luyện Bài 18 trên Góc Lý Tin.",
      "en": "Next lesson: Magnetic field review. At home, do the Lesson 18 practice test on Góc Lý Tin."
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
