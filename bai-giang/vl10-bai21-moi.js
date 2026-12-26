/* Bài giảng song ngữ – Bài 21. Moment lực. Cân bằng của vật rắn – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai21.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng mỗi quả 0,49 N: n₁ = 2, d₁ = 15 cm → M₁ = 0,147 N·m; n₂ = 3, d₂ = 10 cm → M₂ = 0,147 N·m (cân bằng); n₁ = 4, d₁ = 5 cm và n₂ = 1, d₂ = 20 cm → 0,098 = 0,098 (cân bằng); n₁ = 2, d₁ = 15 cm và n₂ = 3, d₂ = 15 cm → 0,147 ≠ 0,2205 (quay phải). Lực kế: n₁ = 3, d₁ = 20 cm, d₂ = 10 cm → F₂ = 2,94 N. Bập bênh 30 kg ở 1,5 m cân với 45 kg ở 1,0 m. Cờ lê: 20 N·m với tay đòn 0,25 m cần 80 N.
   Bài cũ vl10-bai21 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai21-moi",
 "tomTat": "../#/bai/bai-21-moment-luc-can-bang-cua-vat-ran",
 "tieuDe": {
  "vi": "Bài 21. Moment lực. Cân bằng của vật rắn (khung Góc Lý Tin)",
  "en": "Lesson 21. Moment of a force. Equilibrium of a rigid body (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 20 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Thước 30 cm làm đòn bẩy, bút chì làm trục, các đồng xu làm quả nặng.",
     "en": "A 30 cm ruler as a lever, a pencil as the pivot, coins as masses."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 1 “Master of Motion – The Physics of Road Safety”, ôn chương Động lực học). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 1 “Master of Motion – The Physics of Road Safety”, reviewing the Dynamics chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 15, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "moment of a force",
     "am": "/ˈməʊmənt əv ə fɔːs/",
     "nghia": "moment lực",
     "cau": "The moment of a force measures its turning effect about a pivot."
    },
    {
     "tu": "lever arm / moment arm",
     "am": "/ˈliːvər ɑːm/ · /ˈməʊmənt ɑːm/",
     "nghia": "cánh tay đòn",
     "cau": "The lever arm is the perpendicular distance from the pivot to the line of action of the force."
    },
    {
     "tu": "axis of rotation",
     "am": "/ˈæksɪs əv rəʊˈteɪʃn/",
     "nghia": "trục quay",
     "cau": "A seesaw turns about a fixed axis of rotation."
    },
    {
     "tu": "turning effect",
     "am": "/ˈtɜːnɪŋ ɪˈfekt/",
     "nghia": "tác dụng làm quay",
     "cau": "A moment produces a turning effect on the object it acts on."
    },
    {
     "tu": "clockwise",
     "am": "/ˈklɒkwaɪz/",
     "nghia": "theo chiều kim đồng hồ",
     "cau": "Turning a steering wheel to the right produces a clockwise moment."
    },
    {
     "tu": "anticlockwise",
     "am": "/ˌæntiˈklɒkwaɪz/",
     "nghia": "ngược chiều kim đồng hồ",
     "cau": "Turning a steering wheel to the left produces an anticlockwise moment."
    },
    {
     "tu": "principle of moments",
     "am": "/ˈprɪnsəpl əv ˈməʊmənts/",
     "nghia": "quy tắc moment lực",
     "cau": "The principle of moments states that, at equilibrium, the sum of the clockwise moments equals the sum of the anticlockwise moments."
    },
    {
     "tu": "couple",
     "am": "/ˈkʌpl/",
     "nghia": "ngẫu lực",
     "cau": "A couple consists of two equal, opposite, parallel forces that produce rotation only, with no resultant force."
    },
    {
     "tu": "rigid body",
     "am": "/ˈrɪdʒɪd ˈbɒdi/",
     "nghia": "vật rắn",
     "cau": "A rigid body keeps its shape and does not deform under the forces applied to it."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "The moment of a force is the force multiplied by the lever arm.",
       "The lever arm is the perpendicular distance from the axis of rotation to the line of action of the force."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả chiều quay",
       "en": "Describing the direction of turning"
      },
      "mau": [
       "This force produces a clockwise moment about the pivot.",
       "The weight of the load produces an anticlockwise moment."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The moment of the force is … newton metres.",
       "The second child must sit … metres from the pivot."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng quy tắc moment",
       "en": "Explaining with the principle of moments"
      },
      "mau": [
       "The seesaw is balanced because the clockwise moment equals the anticlockwise moment.",
       "A door is easier to open at the handle because the lever arm is longer, so a smaller force gives the same moment."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu giải thích bằng tiếng Anh khi báo cáo thí nghiệm đĩa moment, chữa câu Đúng hay sai, giải thích ví dụ quanh em (tay nắm cửa, kìm, gimbal) và trả lời phiếu ra lớp.",
     "en": "Ss produce English explanations when they report the moment-disc experiment, correct the true-or-false statements, explain everyday examples (door handles, pliers, a gimbal) and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Moment lực M = F·d (N·m), cánh tay đòn; quy tắc moment lực ΣM = 0; ngẫu lực và moment ngẫu lực M = F·d; hai điều kiện cân bằng của vật rắn ΣF⃗ = 0⃗ và ΣM = 0.",
     "en": "Moment of a force M = F·d (N·m) and the lever arm; the principle of moments ΣM = 0; couples and the moment of a couple M = F·d; the two conditions of equilibrium of a rigid body, ΣF⃗ = 0⃗ and ΣM = 0."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả chiều quay, nêu kết quả có đơn vị và giải thích bằng quy tắc moment.",
     "en": "Use the key words and the sentence frames in b) to define, describe the direction of turning, give results with units and explain with the principle of moments."
    },
    "cognition": {
     "vi": "Xác định cánh tay đòn trên hình, lập giả thuyết và kiểm chứng bằng thí nghiệm, chọn trục quay thuận lợi, đánh giá nội dung số bằng M = F·d.",
     "en": "Find lever arms on diagrams, make and test a hypothesis by experiment, choose a convenient axis and judge digital content with M = F·d."
    },
    "culture": {
     "vi": "Đòn bẩy của Archimedes; dụng cụ quanh em (tay nắm cửa, cờ lê, kìm, vô lăng); an toàn khi dùng hệ AI giữ cân bằng (xe tự cân bằng, máy bay không người lái).",
     "en": "Archimedes' lever; tools around us (door handles, spanners, pliers, steering wheels); safety when using AI balancing systems (self-balancing scooters, drones)."
    }
   },
   "phieu": {
    "tomTat": [
     "The moment of a force measures its turning effect about an axis of rotation and is given by M = F·d, where d is the perpendicular distance from the axis of rotation to the line of action of the force. The SI unit of moment is the newton metre (N·m).",
     "A couple consists of two equal, opposite, parallel forces acting along different lines of action. A couple produces rotation only.",
     "A rigid body is in equilibrium when both the resultant force and the resultant moment acting on it are zero."
    ],
    "viDu": {
     "de": "A uniform seesaw is pivoted at its centre. A child of weight 300 N sits 1.5 m from the pivot on the left side. Where should a second child of weight 250 N sit on the right side for the seesaw to balance?",
     "buoc": [
      "Step 1 – Identify the known values and the condition: F₁ = 300 N, d₁ = 1.5 m, F₂ = 250 N. For the seesaw to balance, the clockwise moment must equal the anticlockwise moment about the pivot.",
      "Step 2 – Write the formula: the anticlockwise moment is M_left = F₁·d₁ = 300 × 1.5 = 450 N·m, so the clockwise moment must also be 450 N·m: F₂·d₂ = 450 N·m.",
      "Step 3 – Substitute and conclude: 250 × d₂ = 450 → d₂ = 450/250 = 1.8 m. The second child must sit 1.8 m from the pivot on the right side."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "If the lever arm is doubled while the force remains the same, what happens to the moment of the force?",
      "chon": [
       "It remains the same.",
       "It doubles.",
       "It is halved.",
       "It becomes zero."
      ],
      "dung": 1,
      "dap": "B. M = F·d, so doubling d doubles M."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "moment of a force",
        "moment lực"
       ],
       [
        "axis of rotation",
        "trục quay"
       ],
       [
        "anticlockwise",
        "ngược chiều kim đồng hồ"
       ],
       [
        "rigid body",
        "vật rắn"
       ]
      ],
      "dap": "1 – moment lực; 2 – trục quay; 3 – ngược chiều kim đồng hồ; 4 – vật rắn."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The moment of a force equals the force multiplied by the ______ arm. The SI unit of moment is the newton ______.",
      "dap": "lever (or moment); metre."
     },
     {
      "loai": "dungSai",
      "de": "A driver turns a steering wheel by applying two equal and opposite forces of 15 N at opposite sides of the wheel. The perpendicular distance between the two lines of action of the forces is 0.40 m. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "This pair of forces forms a couple because the forces are equal, opposite in direction, parallel, and act along different lines of action.",
        "dung": true
       },
       {
        "en": "A couple causes an object to translate without rotating.",
        "dung": false
       },
       {
        "en": "The moment of the couple is 15 × 0.40 = 6.0 N·m.",
        "dung": true
       },
       {
        "en": "The moment of the couple is calculated using the sum of the two forces multiplied by the perpendicular distance between their lines of action.",
        "dung": false
       }
      ],
      "dap": "a True: this is the definition of a couple. b False: a couple produces rotation only, with no resultant force. c True: M = F·d = 15 × 0.40 = 6.0 N·m. d False: M = F·d uses one force, not the sum (the sum would give 12 N·m)."
     },
     {
      "loai": "tinh",
      "de": "A uniform seesaw is pivoted at its centre. A child of weight 400 N sits 1.2 m from the pivot on the left side. At what distance from the pivot should a child of weight 300 N sit on the right side to balance the seesaw?",
      "dap": "Anticlockwise moment: 400 × 1.2 = 480 N·m. Clockwise moment: 300 × d = 480 → d = 1.6 m from the pivot on the right side."
     },
     {
      "loai": "giaiThich",
      "de": "A door is much easier to open by pushing at the handle than by pushing close to the hinges. Explain this observation using the ideas of moment of a force and lever arm.",
      "dap": "To open the door we need a certain moment M = F·d about the hinges. At the handle the lever arm d is large, so a small force gives enough moment; close to the hinges d is very small, so a much larger force is needed for the same moment."
     },
     {
      "loai": "giaiThich",
      "de": "A crane lifts a heavy load some distance from its base. A counterweight is placed on the opposite side of the pivot. Using the principle of moments, explain how the counterweight helps keep the crane in equilibrium.",
      "dap": "The load produces a moment about the pivot on one side (e.g. clockwise). The counterweight produces a moment in the opposite direction (anticlockwise). When the two moments are equal, the resultant moment is zero, so the crane does not tip over."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 15, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); thêm câu nối cột và điền khuyết; đã tính lại mọi đáp số của tài liệu (1,8 m; 6,0 N·m; 1,6 m) – đúng, không phải sửa."
   },
   "docCongThuc": [
    [
     "M = F·d",
     "M equals F d",
     "The moment of a force equals the force times the lever arm."
    ],
    [
     "N·m",
     "newton metres",
     "The SI unit of moment."
    ],
    [
     "F₁d₁ = F₂d₂",
     "F one d one equals F two d two",
     "The clockwise moment equals the anticlockwise moment (principle of moments)."
    ],
    [
     "ΣM = 0",
     "sigma M equals zero / the sum of the moments equals zero",
     "Second condition of equilibrium: the resultant moment about any point is zero."
    ],
    [
     "ΣF⃗ = 0⃗",
     "sigma F vector equals zero / the sum of the forces equals zero",
     "First condition of equilibrium: the resultant force is zero."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Xác định đúng cánh tay đòn (khoảng cách vuông góc từ trục quay đến giá của lực), tính M = F·d có đơn vị N·m.",
      "en": "Finds the lever arm correctly (the perpendicular distance from the axis to the line of action) and calculates M = F·d with the unit N·m."
     },
     {
      "vi": "Áp dụng đúng quy tắc moment, xác định đúng chiều quay của từng moment.",
      "en": "Uses the principle of moments correctly and decides the turning direction of each moment."
     },
     {
      "vi": "Nêu được hai điều kiện cân bằng của vật rắn và vận dụng vào bài toán xà ngang, ví dụ thực tế.",
      "en": "States the two conditions of equilibrium of a rigid body and uses them for the beam problem and real examples."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: moment of a force, lever arm, clockwise, anticlockwise, couple.",
      "en": "Uses the key words correctly: moment of a force, lever arm, clockwise, anticlockwise, couple."
     },
     {
      "vi": "Đọc đúng “newton metres”, nói được câu giải thích theo mẫu “… is balanced because …”.",
      "en": "Says “newton metres” correctly and gives an explanation with the frame “… is balanced because …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức moment lực và đơn vị (đọc bằng tiếng Anh).",
      "en": "Write the formula for the moment of a force and its unit, and say them in English."
     },
     {
      "vi": "Lực 20 N vuông góc với cờ lê tại điểm cách trục 0,25 m. Tính moment lực. (Đáp số: 5 N·m)",
      "en": "A 20 N force acts at right angles to a spanner, 0.25 m from the axis. Calculate the moment. (Answer: 5 N·m)"
     },
     {
      "vi": "Viết nghĩa của các từ: lever arm, anticlockwise, couple, principle of moments.",
      "en": "Write the meanings of: lever arm, anticlockwise, couple, principle of moments."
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
     "vi": "Gợi tò mò về tác dụng làm quay; dự đoán.",
     "en": "Spark curiosity about turning effects; predict."
    },
    "noiDung": {
     "vi": "Video thí nghiệm moment tiếng Việt; câu dự đoán.",
     "en": "Vietnamese moments video; prediction question."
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
     "vi": "Tìm các cách treo làm thanh cân bằng.",
     "en": "Find ways of hanging masses that balance the lever."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-moment-luc; bảng số liệu.",
     "en": "Simulation vl10-moment-luc; data table."
    },
    "sanPham": {
     "vi": "Bảng các lần đo.",
     "en": "A table of trials."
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
     "vi": "Tính M₁, M₂, tìm điều kiện cân bằng; dùng lực kế.",
     "en": "Work out M₁ and M₂, find the balance condition; use the spring balance."
    },
    "noiDung": {
     "vi": "Bảng tính, câu hỏi sai số.",
     "en": "Spreadsheet, uncertainty question."
    },
    "sanPham": {
     "vi": "Kết luận M₁ = M₂.",
     "en": "Conclusion M₁ = M₂."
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
     "vi": "Kiến thức: moment lực và quy tắc moment",
     "en": "Explain: moments and the principle of moments"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu moment lực, quy tắc moment song ngữ; giải ví dụ.",
     "en": "State moments and the principle in both languages; solve an example."
    },
    "noiDung": {
     "vi": "M = F·d, quy tắc moment; ví dụ bập bênh.",
     "en": "M = F·d, the principle of moments; the seesaw example."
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
     "vi": "Phản biện nhận định AI bỏ qua cánh tay đòn.",
     "en": "Question an AI claim that ignores the lever arm."
    },
    "noiDung": {
     "vi": "Nhận định AI, mô phỏng.",
     "en": "The AI claim and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, kiểm chứng.",
     "en": "The mistake named and checked."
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
     "vi": "Luyện tập, vận dụng vào cờ lê, kìm, xe cút kít; củng cố từ vựng.",
     "en": "Practise and apply to spanners, pliers and wheelbarrows; review vocabulary."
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
    "vi": "Chương III. Động lực học",
    "en": "Chapter 3. Dynamics"
   },
   "tieu": {
    "vi": "Bài 21. Moment lực. Cân bằng của vật rắn",
    "en": "Lesson 21. Moment of a force. Equilibrium of a rigid body"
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
      "vi": "Thí nghiệm thật (video tiếng Việt) → treo quả nặng lên đòn bẩy 3D → tự rút ra quy tắc moment → kiểm chứng, phản biện cùng AI",
      "en": "A real experiment (Vietnamese video) → hang masses on a 3D lever → find the principle of moments yourself → check and question it with AI"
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
     "Good morning, class. Why is it easier to open a door by pushing far from the hinges?",
     "Chào cả lớp. Vì sao đẩy cửa ở xa bản lề lại dễ hơn?"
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
     "moment of a force",
     "/ˈməʊmənt əv ə fɔːs/",
     "moment lực"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-moment-luc (thanh có trục quay ở giữa, mỗi quả nặng 50 g, g = 9,8 m/s²; bên phải có thể thay quả nặng bằng lực kế). Bài cũ (vl10-bai21) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** moment lực M = F·d đặc trưng cho tác dụng làm quay.",
       "en": "**Describe** the moment M = F·d as the turning effect of a force."
      },
      {
       "vi": "**Đo trên mô phỏng 3D**, tính moment hai bên, tìm điều kiện cân bằng bằng bảng tính.",
       "en": "**Measure on the 3D simulation**, work out the moments on both sides and find the balance condition in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** quy tắc moment lực.",
       "en": "**State the principle of moments in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một nhận định do AI viết** bằng thí nghiệm.",
       "en": "**Judge an AI claim** with an experiment."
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
         "vi": "Xem thí nghiệm moment thật; dự đoán",
         "en": "Watch a real moments experiment; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Treo quả nặng lên đòn bẩy 3D",
         "en": "Hang masses on the 3D lever"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: M₁, M₂, điều kiện cân bằng",
         "en": "Spreadsheet: M₁, M₂, the balance condition"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Quy tắc moment song ngữ",
         "en": "The principle of moments in two languages"
        }
       ],
       [
        {
         "vi": "5. AI và phản biện",
         "en": "5. Evaluate with AI"
        },
        {
         "vi": "Sửa nhận định sai của AI",
         "en": "Correct an AI claim"
        }
       ],
       [
        {
         "vi": "6. Luyện tập, vận dụng",
         "en": "6. Practise and apply"
        },
        {
         "vi": "Đề có lời giải trên trang, cờ lê, bập bênh",
         "en": "Practice test with solutions on the site, spanners, seesaws"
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá nguồn nội dung số, video mô phỏng về tác dụng làm quay của lực: có đúng, có thật không?",
         "en": "Judge digital sources and simulation videos about turning effects: are they correct and real?"
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Dùng công cụ cộng tác trực tuyến (Google Docs, Padlet) để cùng nhóm làm báo cáo về ví dụ ngẫu lực.",
         "en": "Use online tools (Google Docs, Padlet) to write a group report on examples of couples."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo, chỉnh sửa sơ đồ số biểu diễn lực và cánh tay đòn tác dụng lên vật rắn.",
         "en": "Create and edit digital diagrams of forces and moment arms on a rigid body."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Tìm hiểu AI điều khiển cân bằng, ổn định của hệ tự động (robot, máy bay không người lái).",
         "en": "Learn how AI controls the balance and stability of automatic systems (robots, drones)."
        }
       ],
       [
        {
         "vi": "NLd · NLa",
         "en": "NLd · NLa"
        },
        {
         "vi": "Đề xuất phương án đơn giản cho hệ AI giữ cân bằng (gimbal) từ dữ liệu cảm biến moment, trọng tâm; phân tích ảnh hưởng của hệ AI cân bằng tới an toàn con người.",
         "en": "Suggest a simple design for an AI balancing system (a gimbal) using moment and centre-of-mass sensor data; discuss how such systems affect people's safety."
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
         "vi": "moment of a force",
         "en": "moment of a force"
        },
        {
         "vi": "/ˈməʊmənt əv ə fɔːs/",
         "en": "/ˈməʊmənt əv ə fɔːs/"
        },
        {
         "vi": "moment lực",
         "en": "moment lực"
        }
       ],
       [
        {
         "vi": "lever arm / moment arm",
         "en": "lever arm / moment arm"
        },
        {
         "vi": "/ˈliːvər ɑːm/ · /ˈməʊmənt ɑːm/",
         "en": "/ˈliːvər ɑːm/ · /ˈməʊmənt ɑːm/"
        },
        {
         "vi": "cánh tay đòn",
         "en": "cánh tay đòn"
        }
       ],
       [
        {
         "vi": "axis of rotation",
         "en": "axis of rotation"
        },
        {
         "vi": "/ˈæksɪs əv rəʊˈteɪʃn/",
         "en": "/ˈæksɪs əv rəʊˈteɪʃn/"
        },
        {
         "vi": "trục quay",
         "en": "trục quay"
        }
       ],
       [
        {
         "vi": "turning effect",
         "en": "turning effect"
        },
        {
         "vi": "/ˈtɜːnɪŋ ɪˈfekt/",
         "en": "/ˈtɜːnɪŋ ɪˈfekt/"
        },
        {
         "vi": "tác dụng làm quay",
         "en": "tác dụng làm quay"
        }
       ],
       [
        {
         "vi": "clockwise",
         "en": "clockwise"
        },
        {
         "vi": "/ˈklɒkwaɪz/",
         "en": "/ˈklɒkwaɪz/"
        },
        {
         "vi": "theo chiều kim đồng hồ",
         "en": "theo chiều kim đồng hồ"
        }
       ],
       [
        {
         "vi": "anticlockwise",
         "en": "anticlockwise"
        },
        {
         "vi": "/ˌæntiˈklɒkwaɪz/",
         "en": "/ˌæntiˈklɒkwaɪz/"
        },
        {
         "vi": "ngược chiều kim đồng hồ",
         "en": "ngược chiều kim đồng hồ"
        }
       ],
       [
        {
         "vi": "principle of moments",
         "en": "principle of moments"
        },
        {
         "vi": "/ˈprɪnsəpl əv ˈməʊmənts/",
         "en": "/ˈprɪnsəpl əv ˈməʊmənts/"
        },
        {
         "vi": "quy tắc moment lực",
         "en": "quy tắc moment lực"
        }
       ],
       [
        {
         "vi": "couple",
         "en": "couple"
        },
        {
         "vi": "/ˈkʌpl/",
         "en": "/ˈkʌpl/"
        },
        {
         "vi": "ngẫu lực",
         "en": "ngẫu lực"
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
     "moment of a force",
     "/ˈməʊmənt əv ə fɔːs/",
     "moment lực"
    ],
    [
     "lever arm / moment arm",
     "/ˈliːvər ɑːm/ · /ˈməʊmənt ɑːm/",
     "cánh tay đòn"
    ],
    [
     "axis of rotation",
     "/ˈæksɪs əv rəʊˈteɪʃn/",
     "trục quay"
    ],
    [
     "turning effect",
     "/ˈtɜːnɪŋ ɪˈfekt/",
     "tác dụng làm quay"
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
    "vi": "Thí nghiệm thật: moment lực và cân bằng",
    "en": "Real experiment: moments and balance"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm moment lực, điều kiện cân bằng (tiếng Việt)",
       "en": "Moments and the condition for balance (in Vietnamese)"
      },
      "yt": "f4wMIKPfjrA",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Xem cách treo quả nặng ở hai bên trục quay của thanh.",
        "en": "Watch how masses are hung on both sides of the lever's pivot."
       },
       {
        "vi": "Khi nào thanh nằm ngang cân bằng?",
        "en": "When does the lever stay level?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Treo 1 quả nặng ở bên phải, muốn thanh cân bằng với 2 quả ở bên trái thì đặt 2 quả",
       "en": "One mass hangs on the right. To balance it with 2 masses on the left, put the 2 masses"
      },
      "chon": [
       {
        "vi": "gần trục hơn, ở nửa khoảng cách.",
        "en": "closer to the pivot, at half the distance."
       },
       {
        "vi": "xa trục hơn gấp đôi.",
        "en": "twice as far from the pivot."
       },
       {
        "vi": "cùng khoảng cách.",
        "en": "at the same distance."
       },
       {
        "vi": "ở đâu cũng được.",
        "en": "anywhere."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực lớn gấp đôi thì cánh tay đòn chỉ cần một nửa. Hôm nay ta kiểm chứng.",
       "en": "Twice the force needs only half the lever arm. Today we test it."
      }
     }
    }
   ],
   "giang": [
    [
     "What makes the lever turn?",
     "Điều gì làm thanh quay?"
    ]
   ],
   "meo": "Làm nhanh: thước kẻ đặt trên bút chì, đồng xu làm quả nặng."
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
      "vi": "Bên trái 2 quả cách trục 15 cm. Bên phải 3 quả. Đặt 3 quả cách trục bao xa để cân bằng?",
      "en": "On the left, 2 masses 15 cm from the pivot. On the right, 3 masses. How far from the pivot must they go to balance?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 15 cm.",
       "en": "A. 15 cm."
      },
      {
       "vi": "B. 10 cm.",
       "en": "B. 10 cm."
      },
      {
       "vi": "C. 22,5 cm.",
       "en": "C. 22.5 cm."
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
   "meo": "Đáp án B: 2 · 15 = 3 · 10."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Treo quả nặng lên đòn bẩy 3D",
    "en": "Hang masses on the 3D lever"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Moment lực – đòn bẩy cân bằng (mô phỏng 3D của Góc Lý Tin)",
       "en": "Moments – a balanced lever (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl10-moment-luc.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; mỗi quả nặng 0,49 N, thanh cân bằng khi n₁d₁ = n₂d₂",
      "ds": [
       {
        "vi": "Đặt n₁ = 2, d₁ = 15 cm; n₂ = 3. Đổi d₂ tới khi thanh nằm ngang. Ghi số đo.",
        "en": "Set n₁ = 2, d₁ = 15 cm; n₂ = 3. Change d₂ until the lever is level. Record."
       },
       {
        "vi": "Thử n₁ = 4, d₁ = 5 cm; n₂ = 1: d₂ bằng bao nhiêu?",
        "en": "Try n₁ = 4, d₁ = 5 cm; n₂ = 1: what is d₂?"
       },
       {
        "vi": "Chọn Lực kế bên phải: n₁ = 3, d₁ = 20 cm, d₂ = 10 cm. Lực kế chỉ bao nhiêu khi thanh cân bằng?",
        "en": "Choose the spring balance on the right: n₁ = 3, d₁ = 20 cm, d₂ = 10 cm. What does it read when the lever is level?"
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
     "Move the masses until the lever is level.",
     "Dịch quả nặng tới khi thanh nằm ngang."
    ]
   ],
   "lenh": [
    [
     "Record each balanced position.",
     "Ghi mỗi vị trí cân bằng."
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
        "vi": "F₁ (N)",
        "en": "F₁ (N)"
       },
       {
        "vi": "d₁ (m)",
        "en": "d₁ (m)"
       },
       {
        "vi": "M₁ (N·m)",
        "en": "M₁ (N·m)"
       },
       {
        "vi": "F₂ (N)",
        "en": "F₂ (N)"
       },
       {
        "vi": "d₂ (m)",
        "en": "d₂ (m)"
       },
       {
        "vi": "M₂ (N·m)",
        "en": "M₂ (N·m)"
       },
       {
        "vi": "Cân bằng?",
        "en": "Balanced?"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,98",
         "en": "0.98"
        },
        {
         "vi": "0,15",
         "en": "0.15"
        },
        {
         "vi": "0,147",
         "en": "0.147"
        },
        {
         "vi": "1,47",
         "en": "1.47"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        },
        {
         "vi": "0,147",
         "en": "0.147"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "1,96",
         "en": "1.96"
        },
        {
         "vi": "0,05",
         "en": "0.05"
        },
        {
         "vi": "0,098",
         "en": "0.098"
        },
        {
         "vi": "0,49",
         "en": "0.49"
        },
        {
         "vi": "0,20",
         "en": "0.20"
        },
        {
         "vi": "0,098",
         "en": "0.098"
        },
        {
         "vi": "có",
         "en": "yes"
        }
       ],
       [
        {
         "vi": "0,98",
         "en": "0.98"
        },
        {
         "vi": "0,15",
         "en": "0.15"
        },
        {
         "vi": "0,147",
         "en": "0.147"
        },
        {
         "vi": "1,47",
         "en": "1.47"
        },
        {
         "vi": "0,15",
         "en": "0.15"
        },
        {
         "vi": "0,221",
         "en": "0.221"
        },
        {
         "vi": "không",
         "en": "no"
        }
       ],
       [
        {
         "vi": "1,47",
         "en": "1.47"
        },
        {
         "vi": "0,20",
         "en": "0.20"
        },
        {
         "vi": "0,294",
         "en": "0.294"
        },
        {
         "vi": "2,94",
         "en": "2.94"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        },
        {
         "vi": "0,294",
         "en": "0.294"
        },
        {
         "vi": "có (lực kế)",
         "en": "yes (balance)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "When the lever is balanced, the two moments are equal.",
     "Khi thanh cân bằng, hai moment bằng nhau."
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
    "vi": "Tìm điều kiện cân bằng bằng bảng tính",
    "en": "Find the balance condition with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập F, d hai bên; cột M = F*d; cột hiệu M₁ − M₂.",
       "en": "Enter F and d on each side; column M = F*d; column M₁ − M₂."
      },
      {
       "vi": "Lọc các lần thanh cân bằng: hiệu bằng bao nhiêu?",
       "en": "Filter the balanced trials: what is the difference?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật, thước kẻ cân bằng khi M₁ = 0,145 N·m và M₂ = 0,150 N·m. Kết luận hợp lí?",
       "en": "Measuring for real, a ruler balanced with M₁ = 0.145 N·m and M₂ = 0.150 N·m. A reasonable conclusion?"
      },
      "chon": [
       {
        "vi": "M₁ ≈ M₂ trong phạm vi sai số (ma sát ở trục, đọc vị trí).",
        "en": "M₁ ≈ M₂ within the uncertainty (pivot friction, reading positions)."
       },
       {
        "vi": "Quy tắc moment sai.",
        "en": "The principle is wrong."
       },
       {
        "vi": "Thanh không cân bằng.",
        "en": "The lever is not balanced."
       },
       {
        "vi": "Phải bỏ số liệu.",
        "en": "The data must be thrown away."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lệch 3 %, nhỏ, do ma sát ở trục và sai số đọc vị trí.",
       "en": "A 3 % gap is small, from pivot friction and position-reading errors."
      }
     }
    }
   ],
   "giang": [
    [
     "Within the uncertainty, the moments are equal.",
     "Trong phạm vi sai số, hai moment bằng nhau."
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
    "vi": "Moment lực và quy tắc moment",
    "en": "Moments and the principle of moments"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Moment lực đối với trục quay: M = F·d, d là cánh tay đòn (khoảng cách từ trục quay đến giá của lực). Đơn vị N·m.",
       "en": "Moment about a pivot: M = F·d, where d is the lever arm (perpendicular distance from the pivot to the line of the force). Unit N·m."
      },
      {
       "vi": "Quy tắc moment: vật có trục quay cố định cân bằng khi tổng moment làm vật quay theo chiều kim đồng hồ bằng tổng moment làm vật quay ngược chiều kim đồng hồ.",
       "en": "Principle of moments: an object on a fixed pivot is balanced when the total clockwise moment equals the total anticlockwise moment."
      }
     ]
    },
    {
     "p": {
      "vi": "Điều kiện cân bằng tổng quát của vật rắn: hợp lực bằng 0 và tổng moment bằng 0.",
      "en": "General equilibrium of a rigid body: zero resultant force and zero total moment."
     }
    }
   ],
   "giang": [
    [
     "Clockwise moments equal anticlockwise moments.",
     "Moment thuận chiều kim đồng hồ bằng moment ngược chiều."
    ]
   ],
   "lenh": [
    [
     "Say the principle in English with your partner.",
     "Nói quy tắc bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "pivot",
     "/ˈpɪvət/",
     "trục quay"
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
      "vi": "Bạn A (30 kg) ngồi cách trục bập bênh 1,5 m. Bạn B (45 kg) phải ngồi cách trục bao xa để bập bênh cân bằng?",
      "en": "A (30 kg) sits 1.5 m from a seesaw's pivot. How far from the pivot must B (45 kg) sit to balance?"
     }
    },
    {
     "ds": [
      {
       "vi": "Quy tắc moment: m_A·g·d_A = m_B·g·d_B (g triệt tiêu).",
       "en": "Principle of moments: m_A·g·d_A = m_B·g·d_B (g cancels)."
      },
      {
       "vi": "d_B = 30 · 1,5/45 = 1,0 m.",
       "en": "d_B = 30 × 1.5/45 = 1.0 m."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "The heavier person sits closer to the pivot.",
     "Người nặng hơn ngồi gần trục hơn."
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
    "vi": "Nhận định này của AI đúng hay sai?",
    "en": "Is this AI claim right or wrong?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chatbot viết: “Hai bên trục đều treo 3 quả nặng như nhau nên thanh luôn cân bằng, dù treo ở đâu.”",
      "en": "A chatbot wrote: “Both sides carry 3 identical masses, so the lever always balances, wherever they hang.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thử trên mô phỏng: n₁ = n₂ = 3, d₁ = 10 cm, d₂ = 20 cm. Kết quả?",
       "en": "Test on the simulation: n₁ = n₂ = 3, d₁ = 10 cm, d₂ = 20 cm. Result?"
      },
      "chon": [
       {
        "vi": "Thanh quay về bên phải: AI sai vì bỏ qua cánh tay đòn.",
        "en": "The lever turns to the right: the AI is wrong because it ignores the lever arm."
       },
       {
        "vi": "Thanh cân bằng: AI đúng.",
        "en": "It balances: the AI is right."
       },
       {
        "vi": "Thanh quay về bên trái.",
        "en": "It turns to the left."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "M₁ = 1,47 · 0,10 = 0,147 N·m < M₂ = 1,47 · 0,20 = 0,294 N·m, thanh quay theo M₂.",
       "en": "M₁ = 1.47 × 0.10 = 0.147 N·m < M₂ = 1.47 × 0.20 = 0.294 N·m, so the lever turns towards M₂."
      }
     }
    }
   ],
   "giang": [
    [
     "Equal forces are not enough. Check the distances too.",
     "Lực bằng nhau chưa đủ. Phải xét cả khoảng cách."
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
       "vi": "Cần moment 20 N·m để vặn một con ốc. Dùng cờ lê có tay đòn 0,25 m thì cần lực ít nhất",
       "en": "A nut needs a 20 N·m moment. With a spanner whose lever arm is 0.25 m, the force needed is at least"
      },
      "chon": [
       {
        "vi": "80 N.",
        "en": "80 N."
       },
       {
        "vi": "5 N.",
        "en": "5 N."
       },
       {
        "vi": "20 N.",
        "en": "20 N."
       },
       {
        "vi": "500 N.",
        "en": "500 N."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F = M/d = 20/0,25 = 80 N. Cờ lê dài hơn thì cần lực nhỏ hơn.",
       "en": "F = M/d = 20/0.25 = 80 N. A longer spanner needs less force."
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
    "vi": "Moment lực trong đời sống",
    "en": "Moments in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tay nắm cửa đặt xa bản lề: cánh tay đòn lớn, đẩy nhẹ cũng mở được.",
       "en": "Door handles are far from the hinges: a long lever arm means a light push opens the door."
      },
      {
       "vi": "Kìm cắt, kéo cắt tôn: tay cầm dài, lưỡi cắt gần trục, lực cắt lớn.",
       "en": "Cutters and tin snips: long handles and blades near the pivot give a big cutting force."
      },
      {
       "vi": "Xe cút kít: đặt vật nặng gần bánh xe (trục quay) để nâng nhẹ hơn.",
       "en": "Wheelbarrows: put the load near the wheel (the pivot) to lift it more easily."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao mở nắp chai bằng đồng xu dễ hơn bằng tay?",
      "en": "Discuss: why is it easier to open a bottle cap with a coin than by hand?"
     }
    }
   ],
   "giang": [
    [
     "A longer lever arm means less force.",
     "Cánh tay đòn dài hơn thì cần lực nhỏ hơn."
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
        "moment of a force",
        "moment lực"
       ],
       [
        "lever arm / moment arm",
        "cánh tay đòn"
       ],
       [
        "axis of rotation",
        "trục quay"
       ],
       [
        "turning effect",
        "tác dụng làm quay"
       ],
       [
        "clockwise",
        "theo chiều kim đồng hồ"
       ],
       [
        "anticlockwise",
        "ngược chiều kim đồng hồ"
       ],
       [
        "principle of moments",
        "quy tắc moment lực"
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
       "vi": "Viết quy tắc moment bằng tiếng Anh.",
       "en": "Write the principle of moments in English."
      },
      {
       "vi": "Cánh tay đòn là gì?",
       "en": "What is the lever arm?"
      },
      {
       "vi": "F = 10 N, d = 0,3 m. Tính moment.",
       "en": "F = 10 N, d = 0.3 m. Find the moment."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: M = 10 · 0,3 = 3,0 N·m.",
      "en": "Answer to question 3: M = 10 × 0.3 = 3.0 N·m."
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
      "vi": "Bài sau: thực hành tổng hợp lực. Về nhà làm đề tự luyện Bài 21 trên Góc Lý Tin.",
      "en": "Next lesson: the forces practical. At home, do the Lesson 21 practice test on Góc Lý Tin."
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
