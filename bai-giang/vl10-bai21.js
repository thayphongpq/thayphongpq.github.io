/* Bài giảng song ngữ – Vật lí 10 – Bài 21. Moment lực. Cân bằng của vật rắn
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 21 Momen luc - Can bang cua vat ran.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     tiến trình theo PowerPoint: mở đầu Archimedes, I. Moment lực (phiếu học tập: búa nhổ đinh, thước OA),
     II. Quy tắc moment lực (thí nghiệm đĩa moment, bập bênh), III. Ngẫu lực (phiếu học tập số 4),
     IV. Điều kiện cân bằng tổng quát (phiếu học tập số 5), trò “Fishing game” 10 câu. Mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 20;
     năng lực số 1.2.NC1b, 2.4.NC1a, 3.1.NC1a; mục tiêu tích hợp AI (AI điều khiển cân bằng robot, máy bay không người lái);
     khung 3439 NLd, NLa.
   - Trang bài học bai/vl10-b21-moment-luc.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b21-thanh-can-bang.svg (hình cờ lê đã chép về vl10-bai21/co-le.svg);
   hình mới tự vẽ trong thư mục vl10-bai21/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình 21.2 (thước OA) được vẽ lại theo số liệu PowerPoint (a: F = 4 N vuông góc ở A; b: F = 2 N, d = 0,5·cos 20° m);
     hướng lực ở hình b là phỏng đoán sao cho cánh tay đòn đúng bằng 0,5·cos 20° m – đối chiếu với hình SGK.
   - Bảng thí nghiệm đĩa moment lấy đúng số liệu PowerPoint (2 lần đo); hình đĩa vẽ lại minh hoạ.
   - Năm sinh – mất của Archimedes (khoảng 287 – 212 TCN) theo PowerPoint (thường ghi là “khoảng”).
   - Ví dụ xà ngang (slide 17) và ví dụ vô lăng (slide 15) là ví dụ bổ sung theo Phụ lục I, số liệu tự đặt, đã tính lại.
   - Slide cuối PowerPoint có thông tin liên hệ của người soạn khác – không đưa vào bài.
   Rà soát 13/12/2026: đối chiếu SGK (Hình 21.2: 2 N·m và ≈ 0,94 N·m) và tính lại toàn bộ – đúng; vẽ lại theo tỉ lệ độ dài vectơ ở hình đĩa moment, thước OA, thanh tựa tường, xà ngang; hình cờ lê chép về vl10-bai21/co-le.svg (cắt khoảng trống, thêm nhãn Anh); thêm slide 11 thí nghiệm (PhET Balancing Act + video YouTube R8A-R-fm7iY), đánh số lại tham chiếu slide; thêm lenh slide 3, 21; thêm khbd 8 hoạt động.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 8 hoạt động HĐ1. (7'), HĐ2.1. (24'), HĐ2.2. (14'), HĐ2.3. (25'), HĐ2.4. (20'), HĐ2.5. (17'), HĐ3. (18'), HĐ4. (10'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai21",
 "tomTat": "../#/bai/bai-21-moment-luc-can-bang-cua-vat-ran",
 "tieuDe": {
  "vi": "Bài 21. Moment lực. Cân bằng của vật rắn",
  "en": "Lesson 21. Moment of a force. Equilibrium of a rigid body"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 20 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET và video (slide 11) và hoạt động năng lực số, AI (slide 18–19).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 11) and the digital-skills and AI tasks (slides 18–19)."
    },
    {
     "vi": "Bộ thí nghiệm đĩa moment (nếu có) hoặc thước dài, giá đỡ, quả cân; phiếu học tập (thước OA, ngẫu lực số 4, cân bằng tổng quát số 5); bảng phụ cho 4 nhóm.",
     "en": "A moment-disc kit (if available) or a long ruler, a stand and masses; worksheets (ruler OA, couple No. 4, general equilibrium No. 5); boards for four groups."
    },
    {
     "vi": "Thẻ Đúng/Sai cho học sinh; cờ lê, tua vít hoặc ảnh vô lăng để minh hoạ.",
     "en": "True/False cards; a spanner, a screwdriver or a photo of a steering wheel for demonstration."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, thước, bút chì, máy tính cầm tay (chế độ độ – D).",
     "en": "Physics 10 textbook, notebook, ruler, pencil, calculator (in degree mode)."
    },
    {
     "vi": "Ôn tổng hợp lực, cân bằng lực, trọng lực (Bài 13, 17); mỗi nhóm một điện thoại hoặc máy tính có Google Docs/Padlet (nếu được phép).",
     "en": "Review adding forces, balanced forces and weight (Lessons 13 and 17); one phone or computer with Google Docs/Padlet per group (if allowed)."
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
     "vi": "Hoạt động 1. Mở đầu: Vì sao dùng cờ lê dễ siết đai ốc hơn? (7 phút)",
     "en": "Activity 1. Warm-up: why is a spanner better for tightening a nut? (7 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu bài; tạo nhu cầu tìm hiểu vì sao lực đặt xa điểm tựa thì làm quay dễ hơn.",
     "en": "Know the objectives; want to find out why a force far from the pivot turns things more easily."
    },
    "noiDung": {
     "vi": "Mục tiêu theo Phụ lục I; bảng năng lực số 1.2.NC1b, 2.4.NC1a, 3.1.NC1a, mục tiêu AI, NLd, NLa; câu nói của Archimedes và câu hỏi đặt tay ở đâu trên gậy bẩy.",
     "en": "Objectives from Appendix I; digital skills 1.2.NC1b, 2.4.NC1a, 3.1.NC1a, the AI goal, NLd and NLa; Archimedes' saying and the question of where to push on a lever."
    },
    "sanPham": {
     "vi": "Giả thuyết của học sinh: đặt tay ở đầu gậy xa điểm tựa nhất thì cần lực nhỏ nhất.",
     "en": "Students' hypothesis: pushing at the far end of the stick needs the smallest force."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và nhiệm vụ năng lực số – AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chiếu câu nói của Archimedes và câu hỏi đặt tay ở đâu (slide 5).",
      "en": "T greets the class and introduces the lesson, the objectives and the digital-skills and AI tasks (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T shows Archimedes' saying and asks where to push on the lever (slide 5).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 21: moment of a force and equilibrium of a rigid body.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 21: Moment lực. Cân bằng của vật rắn."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Archimedes said: give me a place to stand and I will move the Earth. Where should you push on the stick?",
        "Archimedes nói: hãy cho tôi một điểm tựa, tôi sẽ nhấc bổng Trái Đất. Em nên đặt tay ở đâu trên gậy?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp đôi 1 phút, chọn đáp án và nêu lí do.",
      "en": "Ss read the vocabulary list and repeat the words after T; they discuss in pairs for 1 minute, choose an answer and give a reason.",
      "noi": [
       [
        "Listen and repeat: moment, anticlockwise, axis of rotation, couple.",
        "Nghe và nhắc lại: moment, anticlockwise, axis of rotation, couple."
       ],
       [
        "Discuss with your partner for one minute.",
        "Thảo luận với bạn bên cạnh một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài cặp trả lời; GV ghi các giả thuyết lên góc bảng, chưa kết luận.",
      "en": "A few pairs answer; T writes their hypotheses in a corner of the board without concluding yet.",
      "noi": [
       [
        "What do you think? Why?",
        "Các em nghĩ sao? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nêu vấn đề: đại lượng nào cho biết tác dụng làm quay của lực? Hôm nay ta tìm hiểu moment lực.",
      "en": "T raises the question: which quantity tells us the turning effect of a force? Today we learn about the moment of a force.",
      "noi": [
       [
        "Which quantity measures the turning effect of a force? Let's find out.",
        "Đại lượng nào đặc trưng cho tác dụng làm quay của lực? Cùng tìm hiểu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Moment lực (24 phút)",
     "en": "Activity 2.1. Moment of a force (24 min)"
    },
    "slide": [
     6,
     7
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Xác định được cánh tay đòn (khoảng cách từ trục quay đến giá của lực); phát biểu định nghĩa và viết M = F·d; tính được moment lực, xác định chiều quay.",
     "en": "Find the moment arm (the distance from the axis to the line of action); define the moment and write M = F·d; calculate moments and turning directions."
    },
    "noiDung": {
     "vi": "Cờ lê F = 50 N, OA = 20 cm, góc 30° → d = 10 cm, M = 5 N·m; búa nhổ đinh; thước OA: a) 2 N·m cùng chiều kim đồng hồ, b) 2·0,5·cos 20° ≈ 0,94 N·m ngược chiều.",
     "en": "A spanner F = 50 N, OA = 20 cm at 30° → d = 10 cm, M = 5 N·m; a claw hammer; ruler OA: a) 2 N·m clockwise, b) 2 × 0.5 × cos 20° ≈ 0.94 N·m anticlockwise."
    },
    "sanPham": {
     "vi": "Hình vẽ cánh tay đòn trong vở; định nghĩa moment lực, đơn vị N·m; lời giải phiếu học tập thước OA.",
     "en": "A moment-arm drawing in notebooks; the definition of moment and its unit N·m; answers to the ruler OA worksheet."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình cờ lê (slide 6), yêu cầu học sinh tìm khoảng cách từ O đến giá của lực; giới thiệu định nghĩa M = F·d (slide 7); giao phiếu học tập thước OA theo cặp (slide 8).",
      "en": "T shows the spanner picture (slide 6) and asks Ss to find the distance from O to the line of action of the force; T introduces the definition M = F·d (slide 7); T gives the ruler OA worksheet to pairs (slide 8).",
      "noi": [
       [
        "Look at the picture and find the lever arm.",
        "Nhìn hình và chỉ ra cánh tay đòn."
       ],
       [
        "The lever arm is the perpendicular distance from the axis of rotation to the line of action.",
        "Cánh tay đòn là khoảng cách vuông góc từ trục quay đến giá của lực."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ giá của lực, kẻ đường vuông góc từ trục quay, tính moment; GV đi quanh lớp, nhắc phân biệt điểm đặt và giá của lực.",
      "en": "Ss draw the line of action, draw a perpendicular from the axis of rotation and calculate the moment; T walks around and reminds Ss to tell the point of application from the line of action.",
      "noi": [
       [
        "Draw the line of action first. Then draw a perpendicular from O.",
        "Vẽ giá của lực trước. Sau đó kẻ đường vuông góc từ O."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh trình bày câu a, b trên bảng; lớp nhận xét chiều quay.",
      "en": "Two Ss present parts a and b on the board; the class comments on the turning directions.",
      "noi": [
       [
        "Is this moment clockwise or anticlockwise?",
        "Moment này theo chiều kim đồng hồ hay ngược chiều?"
       ],
       [
        "What is the moment? Don't forget the unit: newton metres.",
        "Moment bằng bao nhiêu? Đừng quên đơn vị: niutơn mét."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: moment lực đặc trưng cho tác dụng làm quay, M = F·d; lực có giá đi qua trục quay có M = 0.",
      "en": "T concludes: the moment of a force measures its turning effect, M = F·d; a force whose line of action passes through the axis has M = 0.",
      "noi": [
       [
        "The moment of a force equals the force times the lever arm. Its unit is the newton metre.",
        "Moment lực bằng lực nhân cánh tay đòn. Đơn vị là niutơn mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Vận dụng công thức moment lực (14 phút)",
     "en": "Activity 2.2. Using the moment formula (14 min)"
    },
    "slide": [
     8,
     8
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Xác định được cánh tay đòn (khoảng cách từ trục quay đến giá của lực); phát biểu định nghĩa và viết M = F·d; tính được moment lực, xác định chiều quay.",
     "en": "Find the moment arm (the distance from the axis to the line of action); define the moment and write M = F·d; calculate moments and turning directions."
    },
    "noiDung": {
     "vi": "Cờ lê F = 50 N, OA = 20 cm, góc 30° → d = 10 cm, M = 5 N·m; búa nhổ đinh; thước OA: a) 2 N·m cùng chiều kim đồng hồ, b) 2·0,5·cos 20° ≈ 0,94 N·m ngược chiều.",
     "en": "A spanner F = 50 N, OA = 20 cm at 30° → d = 10 cm, M = 5 N·m; a claw hammer; ruler OA: a) 2 N·m clockwise, b) 2 × 0.5 × cos 20° ≈ 0.94 N·m anticlockwise."
    },
    "sanPham": {
     "vi": "Hình vẽ cánh tay đòn trong vở; định nghĩa moment lực, đơn vị N·m; lời giải phiếu học tập thước OA.",
     "en": "A moment-arm drawing in notebooks; the definition of moment and its unit N·m; answers to the ruler OA worksheet."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình cờ lê (slide 6), yêu cầu học sinh tìm khoảng cách từ O đến giá của lực; giới thiệu định nghĩa M = F·d (slide 7); giao phiếu học tập thước OA theo cặp (slide 8).",
      "en": "T shows the spanner picture (slide 6) and asks Ss to find the distance from O to the line of action of the force; T introduces the definition M = F·d (slide 7); T gives the ruler OA worksheet to pairs (slide 8).",
      "noi": [
       [
        "Look at the picture and find the lever arm.",
        "Nhìn hình và chỉ ra cánh tay đòn."
       ],
       [
        "The lever arm is the perpendicular distance from the axis of rotation to the line of action.",
        "Cánh tay đòn là khoảng cách vuông góc từ trục quay đến giá của lực."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ giá của lực, kẻ đường vuông góc từ trục quay, tính moment; GV đi quanh lớp, nhắc phân biệt điểm đặt và giá của lực.",
      "en": "Ss draw the line of action, draw a perpendicular from the axis of rotation and calculate the moment; T walks around and reminds Ss to tell the point of application from the line of action.",
      "noi": [
       [
        "Draw the line of action first. Then draw a perpendicular from O.",
        "Vẽ giá của lực trước. Sau đó kẻ đường vuông góc từ O."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh trình bày câu a, b trên bảng; lớp nhận xét chiều quay.",
      "en": "Two Ss present parts a and b on the board; the class comments on the turning directions.",
      "noi": [
       [
        "Is this moment clockwise or anticlockwise?",
        "Moment này theo chiều kim đồng hồ hay ngược chiều?"
       ],
       [
        "What is the moment? Don't forget the unit: newton metres.",
        "Moment bằng bao nhiêu? Đừng quên đơn vị: niutơn mét."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: moment lực đặc trưng cho tác dụng làm quay, M = F·d; lực có giá đi qua trục quay có M = 0.",
      "en": "T concludes: the moment of a force measures its turning effect, M = F·d; a force whose line of action passes through the axis has M = 0.",
      "noi": [
       [
        "The moment of a force equals the force times the lever arm. Its unit is the newton metre.",
        "Moment lực bằng lực nhân cánh tay đòn. Đơn vị là niutơn mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Quy tắc moment lực (25 phút)",
     "en": "Activity 2.3. The principle of moments (25 min)"
    },
    "slide": [
     9,
     13
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Thiết lập giả thuyết, làm (hoặc quan sát) thí nghiệm kiểm chứng; phát biểu quy tắc moment lực; trung thực khi ghi số liệu. Vận dụng quy tắc moment giải bài toán bập bênh; củng cố khái niệm cánh tay đòn, moment lực.",
     "en": "Make a hypothesis and test it by experiment (or watch one); state the principle of moments; record data honestly. Use the principle of moments for a seesaw problem; consolidate the moment arm and the moment."
    },
    "noiDung": {
     "vi": "Đĩa moment: bỏ F₁, bỏ F₂, dịch lực dọc giá; bảng 2 lần đo (0,4 = 0,4; 0,5 = 0,5); quy tắc moment, ΣM = 0; thanh 30 N · 0,4 m = 20 N · 0,6 m; mô phỏng PhET “Cân bằng” và video thí nghiệm thật (phần thêm). Bập bênh P₁ = 200 N, P₂ = 300 N, d₂ = 1 m → d₁ = 1,5 m; câu hỏi 10 N·m, 20 cm → 50 N; trò Đúng/Sai 4 câu (phần thêm).",
     "en": "The moment disc: remove F₁, remove F₂, move a force along its line; two trials (0.4 = 0.4; 0.5 = 0.5); the principle of moments, ΣM = 0; 30 N × 0.4 m = 20 N × 0.6 m; the PhET Balancing Act simulation and a real experiment video (extra). A seesaw: P₁ = 200 N, P₂ = 300 N, d₂ = 1 m → d₁ = 1.5 m; 10 N·m at 20 cm → 50 N; a four-statement True/False game (extra)."
    },
    "sanPham": {
     "vi": "Bảng số liệu nhóm; phát biểu quy tắc moment lực; kết quả kiểm tra dự đoán trên mô phỏng (m₁d₁ = m₂d₂). Lời giải d₁ = 1,5 m; đáp án 50 N; câu trả lời Đúng/Sai có sửa câu sai.",
     "en": "Group data tables; the principle of moments in words; the result of testing predictions in the simulation (m₁d₁ = m₂d₂). d₁ = 1.5 m; 50 N; True/False answers with the false statements corrected."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu các nhóm nêu giả thuyết, làm thí nghiệm đĩa moment hoặc quan sát bảng số liệu và điền tích F·d (slide 9); nếu còn thời gian, giao nhóm dự đoán vị trí vật trên mô phỏng PhET rồi gỡ giá đỡ kiểm tra (slide 11). GV giao câu a, b bài bập bênh cho cá nhân (slide 12); tổ chức trò Đúng/Sai bằng thẻ (slide 13) nếu còn giờ.",
      "en": "T asks groups to state a hypothesis, then do the moment-disc experiment or study the data table and fill in the products F·d (slide 9); if there is time, groups predict where to put the masses in the PhET simulation, then remove the supports to check (slide 11). T gives parts a and b of the seesaw problem to individual Ss (slide 12); if there is time, T runs the True/False card game (slide 13).",
      "noi": [
       [
        "What is your hypothesis? Write it down before you start.",
        "Giả thuyết của nhóm là gì? Ghi lại trước khi làm."
       ],
       [
        "Calculate F one d one and F two d two. Compare them.",
        "Tính F₁d₁ và F₂d₂. So sánh hai tích."
       ],
       [
        "Solve the seesaw problem on your own. You have three minutes.",
        "Tự giải bài bập bênh. Các em có ba phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, ghi số liệu, tính F₁d₁ và F₂d₂; trên mô phỏng, ghi dự đoán vào vở trước khi gỡ giá đỡ; xem đoạn video thí nghiệm thật. Học sinh tự giải 3 phút, so với bạn bên cạnh; giơ thẻ Đúng/Sai trong 15 giây mỗi câu.",
      "en": "Groups measure, record the data and calculate F₁d₁ and F₂d₂; in the simulation, they write their prediction before removing the supports; they watch a video of a real experiment. Ss work individually for 3 minutes and compare with a partner; they show True/False cards, 15 seconds for each statement.",
      "noi": [
       [
        "Record your data honestly, even if the numbers are not equal.",
        "Ghi số liệu trung thực, kể cả khi hai số không bằng nhau."
       ],
       [
        "Compare your answer with your partner.",
        "So đáp số với bạn bên cạnh."
       ],
       [
        "Show me your card: true or false?",
        "Giơ thẻ: đúng hay sai?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc kết quả; lớp trả lời câu hỏi điền từ (slide 10) và giải thích vì sao số đo thật có sai số. Một học sinh trình bày lời giải; học sinh sửa các câu sai bằng tiếng Anh.",
      "en": "A group representative reads out the results; the class answers the fill-in question (slide 10) and explains why real measurements have errors. One S presents the solution; Ss correct the false statements in English.",
      "noi": [
       [
        "Group 2, what are your products? Are they equal?",
        "Nhóm 2, các tích của nhóm em là bao nhiêu? Có bằng nhau không?"
       ],
       [
        "Why are the two values not exactly the same?",
        "Vì sao hai giá trị không hoàn toàn bằng nhau?"
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy tắc moment lực (slide 10): tổng moment cùng chiều kim đồng hồ bằng tổng moment ngược chiều kim đồng hồ, ΣM = 0; quay lại giải thích câu nói của Archimedes. GV chốt: người nhẹ hơn phải ngồi xa trục hơn; giao chuẩn bị tiết 2 (ngẫu lực, điều kiện cân bằng).",
      "en": "T finalises the principle of moments (slide 10): the sum of the clockwise moments equals the sum of the anticlockwise moments, ΣM = 0; T goes back to explain Archimedes' saying. T concludes: the lighter person must sit farther from the pivot; T asks Ss to prepare for period 2 (couples, conditions of equilibrium).",
      "noi": [
       [
        "At equilibrium, the sum of the clockwise moments equals the sum of the anticlockwise moments.",
        "Khi cân bằng, tổng moment theo chiều kim đồng hồ bằng tổng moment ngược chiều kim đồng hồ."
       ],
       [
        "The lighter child must sit farther from the pivot.",
        "Bạn nhẹ hơn phải ngồi xa điểm tựa hơn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Ngẫu lực (20 phút)",
     "en": "Activity 2.4. Couples (20 min)"
    },
    "slide": [
     14,
     15
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu định nghĩa ngẫu lực; hiểu ngẫu lực chỉ làm vật quay, không tịnh tiến; tính moment ngẫu lực M = F·d.",
     "en": "Define a couple; understand that a couple only turns an object; calculate the moment of a couple M = F·d."
    },
    "noiDung": {
     "vi": "Ví dụ vô lăng, vòi nước, tua vít; phiếu học tập số 4: M = F(d₁ + d₂) = F·d, không phụ thuộc trục quay; vô lăng 15 N, d = 0,4 m → 6 N·m.",
     "en": "Steering wheels, taps and screwdrivers; worksheet No. 4: M = F(d₁ + d₂) = F·d, independent of the axis; a steering wheel 15 N, d = 0.4 m → 6 N·m."
    },
    "sanPham": {
     "vi": "Định nghĩa ngẫu lực, công thức moment ngẫu lực; đáp số 6 N·m; ví dụ ngẫu lực trong đời sống.",
     "en": "The definition of a couple and its moment; 6 N·m; real-life examples of couples."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho học sinh quan sát ảnh vô lăng, tua vít, nêu đặc điểm hai lực (slide 14); giao phiếu học tập số 4 theo nhóm (slide 15).",
      "en": "T shows pictures of a steering wheel and a screwdriver and asks Ss to describe the two forces (slide 14); T gives Worksheet 4 to groups (slide 15).",
      "noi": [
       [
        "Look at the two forces on the steering wheel. What do you notice?",
        "Nhìn hai lực trên vô lăng. Em nhận thấy gì?"
       ],
       [
        "Try it: turn your pen with two fingers.",
        "Thử xem: xoay cây bút bằng hai ngón tay."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm chứng minh M = F·d với trục quay bất kì, tính moment vô lăng.",
      "en": "Groups show that M = F·d about any axis and calculate the moment on the steering wheel.",
      "noi": [
       [
        "Add the two moments about the axis. What do you get?",
        "Cộng hai moment đối với trục quay. Em được gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày; lớp trả lời vì sao vô lăng to dễ quay hơn.",
      "en": "A group representative presents; the class explains why a big steering wheel is easier to turn.",
      "noi": [
       [
        "Why is a big steering wheel easier to turn?",
        "Vì sao vô lăng to dễ quay hơn?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định nghĩa ngẫu lực và M = F·d (d là khoảng cách giữa hai giá).",
      "en": "T finalises the definition of a couple and M = F·d, where d is the distance between the two lines of action.",
      "noi": [
       [
        "A couple consists of two equal, opposite, parallel forces. It produces rotation only.",
        "Ngẫu lực gồm hai lực song song, ngược chiều, bằng nhau. Nó chỉ làm vật quay."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.5. Điều kiện cân bằng tổng quát của vật rắn (17 phút)",
     "en": "Activity 2.5. General conditions for equilibrium of a rigid body (17 min)"
    },
    "slide": [
     16,
     17
    ],
    "tiet": 3,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Thảo luận, rút ra hai điều kiện cân bằng của vật rắn; giải bài toán xà ngang trên hai giá đỡ.",
     "en": "Discuss and find the two conditions of equilibrium; solve the beam-on-two-supports problem."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 5: nâng thước (F = 1 N), thanh tựa tường nhẵn (P·d/2 = N_B·h); ΣF⃗ = 0⃗ và ΣM = 0; xà 4 m, P = 200 N, P₁ = 600 N → N_B = 250 N, N_A = 550 N.",
     "en": "Worksheet No. 5: lifting a ruler (F = 1 N), a rod against a smooth wall (P·d/2 = N_B·h); ΣF⃗ = 0⃗ and ΣM = 0; a 4 m beam, P = 200 N, P₁ = 600 N → N_B = 250 N, N_A = 550 N."
    },
    "sanPham": {
     "vi": "Hai điều kiện cân bằng trong vở; lời giải N_A = 550 N, N_B = 250 N và bước kiểm tra bằng moment đối với B.",
     "en": "The two conditions in notebooks; N_A = 550 N, N_B = 250 N and the check with moments about B."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao phiếu học tập số 5 cho nhóm (slide 16); sau đó giao bài xà ngang theo cặp (slide 17).",
      "en": "T gives Worksheet 5 to groups (slide 16), then gives the beam problem to pairs (slide 17).",
      "noi": [
       [
        "Discuss Worksheet 5 in your group.",
        "Thảo luận Phiếu học tập số 5 theo nhóm."
       ],
       [
        "Solve the beam problem in pairs. Take moments about A.",
        "Giải bài xà ngang theo cặp. Lấy moment đối với A."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận, chọn trục quay tại điểm có lực chưa biết; cặp đôi giải bài xà ngang, kiểm tra bằng moment đối với B.",
      "en": "Groups discuss and choose the axis at the point where an unknown force acts; pairs solve the beam problem and check it with moments about B.",
      "noi": [
       [
        "Choose the point where the unknown force acts. Its moment is zero.",
        "Chọn điểm có lực chưa biết. Moment của nó bằng không."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm nêu hai điều kiện; một cặp trình bày lời giải xà ngang.",
      "en": "A group representative states the two conditions; one pair presents the beam solution.",
      "noi": [
       [
        "What are the two conditions of equilibrium of a rigid body?",
        "Hai điều kiện cân bằng của vật rắn là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vật rắn cân bằng khi ΣF⃗ = 0⃗ và ΣM = 0 đối với điểm bất kì; mẹo chọn trục qua điểm có lực chưa biết.",
      "en": "T concludes: a rigid body is in equilibrium when ΣF⃗ = 0⃗ and ΣM = 0 about any point; tip: take moments about the point where an unknown force acts.",
      "noi": [
       [
        "A rigid body is in equilibrium when both the resultant force and the resultant moment are zero.",
        "Vật rắn cân bằng khi cả hợp lực và tổng moment đều bằng không."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập moment lực và cân bằng (18 phút)",
     "en": "Activity 3. Practice: moments and equilibrium (18 min)"
    },
    "slide": [
     18,
     20
    ],
    "tiet": 3,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo.",
     "en": "Methods: practice. Techniques: pair cross-checking."
    },
    "mucTieu": {
     "vi": "Đánh giá nội dung số bằng kiến thức vật lí (1.2.NC1b); cộng tác trực tuyến (2.4.NC1a); vẽ sơ đồ số (3.1.NC1a); đề xuất phương án gimbal (NLd) và phân tích an toàn của hệ AI cân bằng (NLa). Củng cố moment lực, quy tắc moment, ngẫu lực, điều kiện cân bằng; liên hệ thực tế; giao nhiệm vụ về nhà.",
     "en": "Judge digital content with physics (1.2.NC1b); collaborate online (2.4.NC1a); make digital diagrams (3.1.NC1a); suggest a gimbal design (NLd) and discuss the safety of AI balancing systems (NLa). Consolidate moments, the principle of moments, couples and equilibrium; link to real life; set homework."
    },
    "noiDung": {
     "vi": "Báo cáo nhóm “Moment lực và ngẫu lực quanh em” trên Google Docs/Padlet; câu hỏi video mở cửa sát bản lề; sơ đồ khối hệ tự cân bằng; gimbal 2 N lệch 2 cm → 0,04 N·m; chọn phương án A hay B; an toàn. Trò Fishing game 8 câu + ô may mắn (đáp án C, A, D, A, B, A, C, A); tay nắm cửa, cờ lê, kìm cắt dây; ghép thẻ thuật ngữ (phần thêm); sơ đồ tổng kết; bài về nhà bập bênh (1 m).",
     "en": "A group report “Moments and couples around us” on Google Docs/Padlet; the door-near-the-hinge video question; a self-balancing block diagram; a 2 N phone 2 cm off-axis → 0.04 N·m; design A or B; safety. Fishing game: 8 questions + a lucky box (C, A, D, A, B, A, C, A); door handles, spanners, pliers; term-matching cards (extra); the summary; seesaw homework (1 m)."
    },
    "sanPham": {
     "vi": "Kế hoạch báo cáo nhóm (hoàn thành ở nhà trong 1 tuần); câu trả lời đánh giá video; lựa chọn phương án A kèm lí do; ý kiến về an toàn. Điểm của các đội; giải thích ví dụ thực tế bằng M = F·d; bài tập về nhà ghi trong vở.",
     "en": "A group report plan (finished at home within a week); the video judgement; design A with reasons; ideas about safety. Team scores; real-life examples explained with M = F·d; homework in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ báo cáo số và làm mẫu 4 phút (slide 18); chiếu sơ đồ hệ AI giữ cân bằng, giao câu hỏi thiết kế gimbal và an toàn (slide 19). GV chia 4 đội chơi Fishing game (slide 20); chiếu ví dụ thực tế và câu hỏi kìm cắt dây (slide 21); ghép thẻ nếu còn giờ (slide 22 – kiểm tra nhanh 5 từ khoá của bảng từ vựng; hết giờ thì dùng phiếu ra lớp); tổng kết, giao bài về nhà (slide 23–24).",
      "en": "T sets the digital report task and models it for 4 minutes (slide 18); T shows the diagram of an AI balancing system and asks the gimbal design and safety questions (slide 19). T divides the class into 4 teams for the Fishing game (slide 20); T shows real-life examples and the pliers question (slide 21); if there is time, T runs the card-matching game (slide 22 – a quick check of 5 key words from the vocabulary list; otherwise the exit ticket checks them); T summarises and gives homework (slides 23–24).",
      "noi": [
       [
        "Not every video on the internet is correct. Use physics to check it.",
        "Không phải video nào trên mạng cũng đúng. Hãy dùng vật lí để kiểm tra."
       ],
       [
        "Discuss in pairs: design A or design B?",
        "Thảo luận theo cặp: chọn phương án A hay B?"
       ],
       [
        "Let's go fishing! Each team catches a fish and answers the question.",
        "Cùng câu cá nào! Mỗi đội câu một con cá và trả lời câu hỏi."
       ],
       [
        "Match each English word with its Vietnamese meaning.",
        "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công trên tài liệu chung; cặp đôi tính moment 0,04 N·m, thảo luận chọn phương án. Các đội chọn ô, trả lời trong thời gian quy định; học sinh nêu thêm ví dụ ở nhà; ghép thuật ngữ Anh – Việt.",
      "en": "Groups share out the work in a shared document; pairs calculate the moment of 0.04 N·m and discuss which design to choose. Teams choose a box and answer within the time limit; Ss give more examples from home; they match the English terms with the Vietnamese ones.",
      "noi": [
       [
        "Share the document with your group and your teacher.",
        "Chia sẻ tài liệu với nhóm và giáo viên."
       ],
       [
        "You have twenty seconds for each question.",
        "Mỗi câu có hai mươi giây."
       ],
       [
        "Give one more example from your home.",
        "Nêu thêm một ví dụ ở nhà em."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài cặp nêu phương án và lí do; lớp thảo luận vì sao không tin hoàn toàn vào hệ AI. Đội trả lời, GV mở đáp án và hỏi lại bằng tiếng Anh; học sinh nhắc lại hai điều kiện cân bằng.",
      "en": "A few pairs give their choice and reasons; the class discusses why we should not trust an AI system completely. A team answers; T shows the answer and asks again in English; Ss repeat the two conditions of equilibrium.",
      "noi": [
       [
        "Which design do you choose? Why?",
        "Em chọn phương án nào? Vì sao?"
       ],
       [
        "Should we trust an AI balancing system completely?",
        "Có nên tin hoàn toàn hệ AI giữ cân bằng không?"
       ],
       [
        "Why should you put the wire close to the pivot of the pliers?",
        "Vì sao nên đặt sợi dây sát chốt kìm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dùng vật lí để kiểm tra nội dung số; hệ AI giữ cân bằng thực hiện ΣM = 0 liên tục nhưng cần kiểm tra, dự phòng và con người giám sát. GV tổng kết bốn mục I–IV, nhận xét tiết học; giao hoàn thành báo cáo nhóm, bài bập bênh và chuẩn bị Bài 22. Thực hành: Tổng hợp lực.",
      "en": "T concludes: use physics to check digital content; an AI balancing system keeps ΣM = 0 all the time, but it needs testing, a backup and human supervision. T summarises Parts I–IV and gives feedback on the lesson; T asks Ss to finish the group report and the seesaw homework and to prepare for Lesson 22, Practical: Adding forces.",
      "noi": [
       [
        "The goal of the gimbal is simple: the sum of the moments is zero.",
        "Mục tiêu của gimbal rất đơn giản: tổng moment bằng không."
       ],
       [
        "Let's sum up: moment, principle of moments, couple and the two conditions of equilibrium.",
        "Cùng tổng kết: moment lực, quy tắc moment, ngẫu lực và hai điều kiện cân bằng."
       ],
       [
        "Write down your homework. See you next lesson!",
        "Ghi bài tập về nhà. Hẹn gặp lại buổi sau!"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng moment lực trong đời sống (10 phút)",
     "en": "Activity 4. Application: moments in everyday life (10 min)"
    },
    "slide": [
     21,
     24
    ],
    "tiet": 3,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Củng cố moment lực, quy tắc moment, ngẫu lực, điều kiện cân bằng; liên hệ thực tế; giao nhiệm vụ về nhà.",
     "en": "Consolidate moments, the principle of moments, couples and equilibrium; link to real life; set homework."
    },
    "noiDung": {
     "vi": "Trò Fishing game 8 câu + ô may mắn (đáp án C, A, D, A, B, A, C, A); tay nắm cửa, cờ lê, kìm cắt dây; ghép thẻ thuật ngữ (phần thêm); sơ đồ tổng kết; bài về nhà bập bênh (1 m).",
     "en": "Fishing game: 8 questions + a lucky box (C, A, D, A, B, A, C, A); door handles, spanners, pliers; term-matching cards (extra); the summary; seesaw homework (1 m)."
    },
    "sanPham": {
     "vi": "Điểm của các đội; giải thích ví dụ thực tế bằng M = F·d; bài tập về nhà ghi trong vở.",
     "en": "Team scores; real-life examples explained with M = F·d; homework in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia 4 đội chơi Fishing game (slide 20); chiếu ví dụ thực tế và câu hỏi kìm cắt dây (slide 21); ghép thẻ nếu còn giờ (slide 22 – kiểm tra nhanh 5 từ khoá của bảng từ vựng; hết giờ thì dùng phiếu ra lớp); tổng kết, giao bài về nhà (slide 23–24).",
      "en": "T divides the class into 4 teams for the Fishing game (slide 20); T shows real-life examples and the pliers question (slide 21); if there is time, T runs the card-matching game (slide 22 – a quick check of 5 key words from the vocabulary list; otherwise the exit ticket checks them); T summarises and gives homework (slides 23–24).",
      "noi": [
       [
        "Let's go fishing! Each team catches a fish and answers the question.",
        "Cùng câu cá nào! Mỗi đội câu một con cá và trả lời câu hỏi."
       ],
       [
        "Match each English word with its Vietnamese meaning.",
        "Ghép mỗi từ tiếng Anh với nghĩa tiếng Việt."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn ô, trả lời trong thời gian quy định; học sinh nêu thêm ví dụ ở nhà; ghép thuật ngữ Anh – Việt.",
      "en": "Teams choose a box and answer within the time limit; Ss give more examples from home; they match the English terms with the Vietnamese ones.",
      "noi": [
       [
        "You have twenty seconds for each question.",
        "Mỗi câu có hai mươi giây."
       ],
       [
        "Give one more example from your home.",
        "Nêu thêm một ví dụ ở nhà em."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời, GV mở đáp án và hỏi lại bằng tiếng Anh; học sinh nhắc lại hai điều kiện cân bằng.",
      "en": "A team answers; T shows the answer and asks again in English; Ss repeat the two conditions of equilibrium.",
      "noi": [
       [
        "Why should you put the wire close to the pivot of the pliers?",
        "Vì sao nên đặt sợi dây sát chốt kìm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết bốn mục I–IV, nhận xét tiết học; giao hoàn thành báo cáo nhóm, bài bập bênh và chuẩn bị Bài 22. Thực hành: Tổng hợp lực.",
      "en": "T summarises Parts I–IV and gives feedback on the lesson; T asks Ss to finish the group report and the seesaw homework and to prepare for Lesson 22, Practical: Adding forces.",
      "noi": [
       [
        "Let's sum up: moment, principle of moments, couple and the two conditions of equilibrium.",
        "Cùng tổng kết: moment lực, quy tắc moment, ngẫu lực và hai điều kiện cân bằng."
       ],
       [
        "Write down your homework. See you next lesson!",
        "Ghi bài tập về nhà. Hẹn gặp lại buổi sau!"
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
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết · Tuần 20 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Week 20 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Lesson 21: moment of a force and equilibrium of a rigid body.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 21: Moment lực. Cân bằng của vật rắn."
    ],
    [
     "Until now, forces made objects move in a line. Today, forces make objects turn.",
     "Đến nay, lực làm vật chuyển động thẳng. Hôm nay, lực làm vật quay."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 21, please.",
     "Các em mở sách đến Bài 21."
    ],
    [
     "Take out a ruler and a calculator.",
     "Các em lấy thước kẻ và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "moment of a force",
     "/ˈməʊmənt əv ə fɔːs/",
     "moment lực"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ],
    [
     "rigid body",
     "/ˈrɪdʒɪd ˈbɒdi/",
     "vật rắn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 20). Tiết 1: từ vựng (slide 4), khởi động Archimedes, I. Moment lực (cánh tay đòn, búa nhổ đinh, M = F·d, thước OA), II. Quy tắc moment lực (thí nghiệm đĩa moment, mô phỏng PhET và video, bập bênh) (slide 1–13). Tiết 2: III. Ngẫu lực, IV. Điều kiện cân bằng tổng quát, xà ngang, hoạt động năng lực số và AI, trò chơi Fishing game, vận dụng, tổng kết (slide 14–23; slide 11, 13 và 22 là phần thêm). Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Phát biểu được định nghĩa moment lực – đại lượng đặc trưng cho tác dụng làm quay của lực; viết được **M = F·d** (d là cánh tay đòn).",
       "en": "State that the moment of a force measures its turning effect; write **M = F·d** (d is the moment arm)."
      },
      {
       "vi": "Nêu được định nghĩa ngẫu lực; hiểu ngẫu lực chỉ làm vật quay, không làm vật chuyển động tịnh tiến.",
       "en": "Define a couple; understand that a couple only makes an object turn, not move along a line."
      },
      {
       "vi": "Phát biểu được điều kiện cân bằng của vật có trục quay cố định (quy tắc moment lực).",
       "en": "State the condition of equilibrium for an object with a fixed axis (the principle of moments)."
      },
      {
       "vi": "Thảo luận, rút ra hai điều kiện cân bằng của một vật.",
       "en": "Discuss and find the two conditions of equilibrium of an object."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: nêu ví dụ thực tế về moment lực, ngẫu lực (tua vít, vòi nước); tính moment lực, giải bài toán cân bằng (xà ngang, đòn bẩy); lập giả thuyết và làm thí nghiệm kiểm chứng quy tắc moment.",
      "en": "**Skills**: give real examples of moments and couples (a screwdriver, a tap); calculate moments and solve equilibrium problems (beams, levers); make a hypothesis and test the principle of moments by experiment."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: chăm chỉ tìm tòi; trung thực, không sửa số liệu thí nghiệm; tỉ mỉ khi xác định cánh tay đòn và vẽ sơ đồ lực.",
      "en": "**Attitudes**: be hard-working; be honest and never change experimental data; be careful when you find moment arms and draw forces."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "The key idea is the moment of a force: force times moment arm.",
     "Ý chính là moment lực: lực nhân cánh tay đòn."
    ]
   ],
   "hoiGV": [
    [
     "Can you name a tool that makes turning easier?",
     "Em kể tên một dụng cụ giúp làm quay dễ hơn?",
     "A spanner, a screwdriver, a door handle (cờ lê, tua vít, tay nắm cửa)."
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
     "turning effect",
     "/ˈtɜːnɪŋ ɪˈfekt/",
     "tác dụng làm quay"
    ],
    [
     "couple",
     "/ˈkʌpl/",
     "ngẫu lực"
    ],
    [
     "principle of moments",
     "/ˈprɪnsəpl əv ˈməʊmənts/",
     "quy tắc moment lực"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
  },
  {
   "phut": 2,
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
    }
   ],
   "giang": [
    [
     "We will use online tools to work together and to draw force diagrams.",
     "Chúng ta sẽ dùng công cụ trực tuyến để làm việc nhóm và vẽ sơ đồ lực."
    ],
    [
     "We will also see how AI keeps robots and drones balanced.",
     "Chúng ta cũng xem AI giữ cân bằng cho robot và máy bay không người lái thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Have you seen a phone gimbal or a self-balancing scooter?",
     "Em đã thấy tay cầm chống rung điện thoại hay xe tự cân bằng chưa?",
     "Free answer (học sinh tự trả lời)."
    ]
   ],
   "lenh": [
    [
     "Look at the table. Which task sounds fun to you?",
     "Nhìn bảng. Nhiệm vụ nào em thấy thú vị?"
    ]
   ],
   "tu": [
    [
     "drone",
     "/drəʊn/",
     "máy bay không người lái"
    ],
    [
     "gimbal",
     "/ˈdʒɪmbl/",
     "tay cầm chống rung (gimbal)"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLd, NLa). Thực hiện ở slide 18 (đánh giá video, vẽ sơ đồ, báo cáo nhóm) và slide 19 (hệ AI giữ cân bằng)."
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
        "moment of a force",
        "moment lực",
        "The moment of a force measures its turning effect about a pivot."
       ],
       [
        "lever arm / moment arm",
        "cánh tay đòn",
        "The lever arm is the perpendicular distance from the pivot to the line of action of the force."
       ],
       [
        "axis of rotation",
        "trục quay",
        "A seesaw turns about a fixed axis of rotation."
       ],
       [
        "turning effect",
        "tác dụng làm quay",
        "A moment produces a turning effect on the object it acts on."
       ],
       [
        "clockwise",
        "theo chiều kim đồng hồ",
        "Turning a steering wheel to the right produces a clockwise moment."
       ],
       [
        "anticlockwise",
        "ngược chiều kim đồng hồ",
        "Turning a steering wheel to the left produces an anticlockwise moment."
       ],
       [
        "principle of moments",
        "quy tắc moment lực",
        "The principle of moments states that, at equilibrium, the sum of the clockwise moments equals the sum of the anticlockwise moments."
       ],
       [
        "couple",
        "ngẫu lực",
        "A couple consists of two equal, opposite, parallel forces that produce rotation only, with no resultant force."
       ],
       [
        "rigid body",
        "vật rắn",
        "A rigid body keeps its shape and does not deform under the forces applied to it."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Moment của lực bằng độ lớn của lực nhân với cánh tay đòn.”",
       "en": "Useful language: “The moment of the force equals the force times the lever arm.”"
      },
      {
       "vi": "Mẫu câu: “Lực này tạo moment theo chiều kim đồng hồ / ngược chiều kim đồng hồ đối với trục quay.”",
       "en": "Useful language: “This force produces a clockwise / an anticlockwise moment about the pivot.”"
      },
      {
       "vi": "Mẫu câu: “Thanh cân bằng vì tổng moment theo chiều kim đồng hồ bằng tổng moment ngược chiều kim đồng hồ.”",
       "en": "Useful language: “The bar is balanced because the sum of the clockwise moments equals the sum of the anticlockwise moments.”"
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
     "Listen and repeat: moment, anticlockwise, axis of rotation, couple.",
     "Nghe và nhắc lại: moment, anticlockwise, axis of rotation, couple."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “cánh tay đòn”?",
     "Từ nào có nghĩa là “cánh tay đòn”?",
     "Lever arm (or moment arm)."
    ],
    [
     "Do the hands of a clock turn clockwise or anticlockwise?",
     "Kim đồng hồ quay theo chiều kim đồng hồ hay ngược chiều?",
     "Clockwise (theo chiều kim đồng hồ)."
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
     "moment",
     "/ˈməʊmənt/",
     "moment"
    ],
    [
     "anticlockwise",
     "/ˌæntiˈklɒkwaɪz/",
     "ngược chiều kim đồng hồ"
    ],
    [
     "axis of rotation",
     "/ˈæksɪs əv rəʊˈteɪʃn/",
     "trục quay"
    ],
    [
     "couple",
     "/ˈkʌpl/",
     "ngẫu lực"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (moment /ˈməʊmənt/, anticlockwise, axis); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 22, phần thêm – nếu hết giờ thì dùng câu hỏi từ vựng của phiếu ra lớp, mục IV của KHBD). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 15 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất; bài giảng dùng “moment arm”, tài liệu ghi “lever arm / moment arm” – hai cách gọi như nhau."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao dùng cờ lê dễ siết đai ốc hơn?",
    "en": "Period 1 · Activity 1. Warm-up: why is a spanner better for tightening a nut?"
   },
   "tieu": {
    "vi": "“Hãy cho tôi một điểm tựa, tôi sẽ nhấc bổng Trái Đất”",
    "en": "“Give me a place to stand, and I will move the Earth”"
   },
   "khoi": [
    {
     "p": {
      "vi": "Archimedes (khoảng 287 – 212 TCN), nhà cơ học thời cổ đại, người đã khám phá ra các quy luật về đòn bẩy.",
      "en": "Archimedes (about 287 – 212 BC), an ancient Greek scientist, discovered the laws of the lever."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em muốn nâng một tảng đá nặng bằng một chiếc gậy dài kê trên hòn đá nhỏ làm điểm tựa. Em nên đặt tay ở đâu?",
       "en": "You want to lift a heavy rock with a long stick on a small stone as a pivot. Where should you push?"
      },
      "chon": [
       {
        "vi": "Ở đầu gậy xa điểm tựa nhất",
        "en": "At the end of the stick, far from the pivot"
       },
       {
        "vi": "Sát điểm tựa",
        "en": "Close to the pivot"
       },
       {
        "vi": "Ở đâu cũng như nhau",
        "en": "Anywhere – it makes no difference"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đặt lực càng xa điểm tựa thì càng cần ít lực – hôm nay ta tìm hiểu vì sao: moment lực.",
       "en": "The farther from the pivot, the smaller the force we need – today we find out why: the moment of a force."
      }
     }
    }
   ],
   "giang": [
    [
     "Archimedes said: give me a place to stand and I will move the Earth.",
     "Archimedes nói: hãy cho tôi một điểm tựa, tôi sẽ nhấc bổng Trái Đất."
    ],
    [
     "Was he right? How can a small force lift a heavy object?",
     "Ông nói đúng không? Làm sao một lực nhỏ nâng được vật nặng?"
    ],
    [
     "Let's guess first. Then we will check.",
     "Hãy đoán trước. Sau đó ta sẽ kiểm tra."
    ]
   ],
   "hoiGV": [
    [
     "Where do you hold a long-handled spanner to undo a tight nut?",
     "Muốn mở ốc chặt, em cầm cờ lê ở đâu?",
     "At the end of the handle (ở cuối cán)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh một phút."
    ]
   ],
   "tu": [
    [
     "lever",
     "/ˈliːvə(r)/",
     "đòn bẩy"
    ],
    [
     "pivot",
     "/ˈpɪvət/",
     "điểm tựa"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide mở đầu “Archimedes (287 – 212 TCN) … Hãy cho tôi một điểm tựa, tôi sẽ nhấc bổng Trái Đất”. Câu tiếng Anh là cách dịch thông dụng của câu nói này. Chưa giải thích – để học sinh nêu giả thuyết. Rà soát theo tài liệu tập huấn (13/12/2026): giảm từ 4 còn 3 phút (thảo luận cặp 1 phút, gọi 2 cặp trả lời) để dành 4 phút cho slide từ vựng (slide 4) mà tiết 1 vẫn không quá 45 phút."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Moment lực",
    "en": "Period 1 · Activity 2.1. Moment of a force"
   },
   "tieu": {
    "vi": "1. Tác dụng làm quay của lực – cánh tay đòn",
    "en": "1. The turning effect of a force – the moment arm"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai21/co-le.svg",
        "w": 520,
        "h": 330,
        "alt": "Cờ lê quay quanh trục O, lực F = 50 N tại A hợp với cán góc 30 độ, cánh tay đòn d = 10 cm là khoảng cách từ O đến giá của lực",
        "chu": {
         "vi": "Cánh tay đòn d: khoảng cách từ trục quay O đến giá của lực.",
         "en": "Moment arm d: the distance from the axis O to the line of action of the force."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Cánh tay đòn (tay đòn) d** của lực: khoảng cách từ trục quay tới giá của lực; đơn vị: mét (m).",
          "en": "**Moment arm d**: the distance from the axis of rotation to the line of action of the force; unit: metre (m)."
         }
        ]
       },
       {
        "p": {
         "vi": "**Búa nhổ đinh (phiếu học tập số 2):** đặt lực ở **đuôi cán búa** → d lớn → nhổ đinh dễ.",
         "en": "**Claw hammer (worksheet 2):** push at **the end of the handle** → large d → the nail comes out easily."
        }
       },
       {
        "ds": [
         {
          "vi": "Tác dụng làm quay phụ thuộc: độ lớn của lực, cánh tay đòn d, giá của lực.",
          "en": "The turning effect depends on: the size of the force, the moment arm d, the line of action."
         },
         {
          "vi": "Lực có giá song song với trục quay, hoặc cắt trục quay, không làm vật quay.",
          "en": "A force parallel to the axis, or whose line passes through the axis, does not make the object turn."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The moment arm is the distance from the axis to the line of action of the force.",
     "Cánh tay đòn là khoảng cách từ trục quay đến giá của lực."
    ],
    [
     "Be careful: it is not always the length of the handle.",
     "Chú ý: nó không phải lúc nào cũng là chiều dài cán."
    ],
    [
     "To pull out a nail, hold the hammer at the end of the handle.",
     "Để nhổ đinh, cầm búa ở cuối cán."
    ]
   ],
   "hoiGV": [
    [
     "In the picture, OA is 20 cm. Why is d only 10 cm?",
     "Trên hình OA = 20 cm. Vì sao d chỉ là 10 cm?",
     "The force is at 30° to the handle; d = OA·sin 30° = 10 cm (lực xiên góc 30°)."
    ],
    [
     "Can you open a door by pushing on the hinge?",
     "Đẩy vào bản lề cửa thì cửa có quay không?",
     "No – the line of action passes through the axis, d = 0 (giá lực đi qua trục quay)."
    ]
   ],
   "lenh": [
    [
     "Look at the picture and find the moment arm.",
     "Nhìn hình và chỉ ra cánh tay đòn."
    ]
   ],
   "tu": [
    [
     "moment arm",
     "/ˈməʊmənt ɑːm/",
     "cánh tay đòn"
    ],
    [
     "line of action",
     "/laɪn əv ˈækʃn/",
     "giá của lực"
    ],
    [
     "axis of rotation",
     "/ˈæksɪs əv rəʊˈteɪʃn/",
     "trục quay"
    ],
    [
     "claw hammer",
     "/klɔː ˈhæmə(r)/",
     "búa nhổ đinh"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “1. Tác dụng làm quay của lực” và Phiếu học tập số 2 (Câu 1 xác định d₁, d₂; Câu 2 búa nhổ đinh: lực đặt ở đuôi cán, d lớn; tác dụng làm quay phụ thuộc d, độ lớn, giá của lực; giá song song với trục không làm vật quay). Hình cờ lê dùng lại từ trang bài học (đã kiểm tra: d = 0,2·sin 30° = 0,1 m)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Moment lực",
    "en": "Period 1 · Activity 2.1. Moment of a force"
   },
   "tieu": {
    "vi": "2. Moment lực",
    "en": "2. Moment of a force"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Moment lực** đối với một trục quay là đại lượng đặc trưng cho tác dụng làm quay của lực, đo bằng tích của lực với cánh tay đòn của nó.",
       "en": "**The moment of a force** about an axis measures the turning effect of the force. It equals the force times its moment arm."
      },
      {
       "vi": "**M = F·d**",
       "en": "**M = F·d**"
      },
      {
       "vi": "Đơn vị: niutơn mét (**N·m**).",
       "en": "Unit: newton metre (**N·m**)."
      }
     ]
    },
    {
     "p": {
      "vi": "Ví dụ (hình cờ lê): M = F·d = 50 N · 0,1 m = **5 N·m**.",
      "en": "Example (the spanner): M = F·d = 50 N × 0.1 m = **5 N·m**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lực 5,5 N có cánh tay đòn 2 m. Moment lực đối với trục quay là",
       "en": "A 5.5 N force has a moment arm of 2 m. Its moment about the axis is"
      },
      "chon": [
       {
        "vi": "11 N·m",
        "en": "11 N·m"
       },
       {
        "vi": "11 N",
        "en": "11 N"
       },
       {
        "vi": "2,75 N·m",
        "en": "2.75 N·m"
       },
       {
        "vi": "7,5 N·m",
        "en": "7.5 N·m"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "M = F·d = 5,5 · 2 = 11 N·m (đơn vị N·m, không phải N).",
       "en": "M = F·d = 5.5 × 2 = 11 N·m (the unit is N·m, not N)."
      }
     }
    }
   ],
   "giang": [
    [
     "The moment of a force equals the force times the moment arm.",
     "Moment lực bằng lực nhân cánh tay đòn."
    ],
    [
     "The unit is the newton metre.",
     "Đơn vị là niutơn mét."
    ],
    [
     "A bigger force or a longer moment arm gives a bigger turning effect.",
     "Lực lớn hơn hoặc cánh tay đòn dài hơn cho tác dụng làm quay lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "How can you get the same moment with half the force?",
     "Làm sao có cùng moment mà chỉ dùng một nửa lực?",
     "Double the moment arm (tăng gấp đôi cánh tay đòn)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition and the formula.",
     "Chép định nghĩa và công thức."
    ]
   ],
   "tu": [
    [
     "newton metre",
     "/ˈnjuːtn ˈmiːtə(r)/",
     "niutơn mét (N·m)"
    ],
    [
     "torque",
     "/tɔːk/",
     "moment xoắn (tên khác của moment lực)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “2. Moment lực” (định nghĩa, M = F.d, đơn vị N.m) và Phiếu học tập số 2 Câu 3. Câu hỏi nhanh lấy từ trò Fishing game của PowerPoint (5,5 N, 2 m → 11 N·m)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận dụng công thức moment lực",
    "en": "Period 1 · Activity 2.2. Using the moment formula"
   },
   "tieu": {
    "vi": "Phiếu học tập số 2 – Câu 4: Thước OA quay quanh O",
    "en": "Worksheet 2 – Question 4: A ruler turning about O"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thước mảnh OA đồng chất, dài 50 cm, quay được quanh trục cố định ở đầu O. a) Thước quay theo chiều nào? b) Tính moment lực trong mỗi trường hợp.",
      "en": "A thin uniform ruler OA, 50 cm long, can turn about a fixed axis at O. a) Which way does it turn? b) Find the moment of the force in each case."
     }
    },
    {
     "hinh": "vl10-bai21/thuoc-oa.svg",
     "w": 800,
     "h": 420,
     "alt": "Hai hình: a) lực 4 N vuông góc với thước tại A, thước quay cùng chiều kim đồng hồ; b) lực 2 N tại A, cánh tay đòn 0,5 cos 20 độ, thước quay ngược chiều kim đồng hồ",
     "chu": {
      "vi": "Hình vẽ lại minh hoạ theo số liệu của PowerPoint (Hình 21.2 SGK).",
      "en": "Redrawn from the numbers in the slides (textbook Figure 21.2)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Chiều quay",
        "en": "Direction"
       },
       {
        "vi": "Moment lực",
        "en": "Moment"
       }
      ],
      "hang": [
       [
        {
         "vi": "a)",
         "en": "a)"
        },
        {
         "vi": "cùng chiều kim đồng hồ",
         "en": "clockwise"
        },
        {
         "vi": "M = 4 · 0,5 = **2 N·m**",
         "en": "M = 4 × 0.5 = **2 N·m**"
        }
       ],
       [
        {
         "vi": "b)",
         "en": "b)"
        },
        {
         "vi": "ngược chiều kim đồng hồ",
         "en": "anticlockwise"
        },
        {
         "vi": "M = 2 · 0,5 · cos 20° ≈ **0,94 N·m**",
         "en": "M = 2 × 0.5 × cos 20° ≈ **0.94 N·m**"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In case a, the force is perpendicular to the ruler, so d is the whole length.",
     "Ở hình a, lực vuông góc với thước nên d bằng cả chiều dài thước."
    ],
    [
     "In case b, the force is not perpendicular, so d is shorter.",
     "Ở hình b, lực không vuông góc nên d ngắn hơn."
    ]
   ],
   "hoiGV": [
    [
     "What is the largest moment you can get with a 2 N force on this ruler?",
     "Với lực 2 N, moment lớn nhất có thể đạt được là bao nhiêu?",
     "2 × 0.5 = 1 N·m, when the force is perpendicular at A (khi lực vuông góc tại A)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Calculate both moments.",
     "Làm theo cặp. Tính hai moment lực."
    ]
   ],
   "tu": [
    [
     "clockwise",
     "/ˈklɒkwaɪz/",
     "cùng chiều kim đồng hồ"
    ],
    [
     "anticlockwise",
     "/ˌæntiˈklɒkwaɪz/",
     "ngược chiều kim đồng hồ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Theo PowerPoint của thầy, Phiếu học tập số 2 Câu 4 và đáp án (21.2a: F = 4 N, d = 0,5 m, M = 2 N·m, cùng chiều KĐH; 21.2b: F = 2 N, d = 0,5·cos 20° m, M ≈ 0,94 N·m, ngược chiều KĐH). Đã tính lại: 2 · 0,5 · 0,9397 = 0,9397 N·m. Hình vẽ lại – hướng lực ở hình b chọn sao cho d = 0,5·cos 20°; nên đối chiếu với Hình 21.2 SGK."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Quy tắc moment lực",
    "en": "Period 2 · Activity 2.3. The principle of moments"
   },
   "tieu": {
    "vi": "1. Thí nghiệm với đĩa moment",
    "en": "1. Experiment with a moment disc"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai21/dia-moment.svg",
        "w": 800,
        "h": 400,
        "alt": "Đĩa tròn quay quanh trục O, lực F1 ở bên phải cách O đoạn d1 làm đĩa quay cùng chiều kim đồng hồ, lực F2 ở bên trái cách O đoạn d2 làm đĩa quay ngược chiều",
        "chu": {
         "vi": "Đĩa có trục quay qua tâm O; treo quả cân để tạo F⃗₁, F⃗₂.",
         "en": "A disc turns about O; hang masses to make F⃗₁ and F⃗₂."
        }
       },
       {
        "ds": [
         {
          "vi": "Bỏ F⃗₁ → đĩa quay **ngược** chiều kim đồng hồ; bỏ F⃗₂ → đĩa quay **cùng** chiều kim đồng hồ.",
          "en": "Remove F⃗₁ → the disc turns **anticlockwise**; remove F⃗₂ → it turns **clockwise**."
         },
         {
          "vi": "Dịch điểm đặt F⃗₁ dọc theo giá: đĩa vẫn cân bằng (moment không đổi).",
          "en": "Move F⃗₁ along its line of action: the disc stays balanced (same moment)."
         }
        ]
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Lần",
           "en": "Trial"
          },
          {
           "vi": "F₁ (N)",
           "en": "F₁ (N)"
          },
          {
           "vi": "d₁ (m)",
           "en": "d₁ (m)"
          },
          {
           "vi": "F₁d₁ (N·m)",
           "en": "F₁d₁ (N·m)"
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
           "vi": "F₂d₂ (N·m)",
           "en": "F₂d₂ (N·m)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,4",
            "en": "0.4"
           },
           {
            "vi": "0,4",
            "en": "0.4"
           },
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "0,2",
            "en": "0.2"
           },
           {
            "vi": "0,4",
            "en": "0.4"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "0,1",
            "en": "0.1"
           },
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "0,5",
            "en": "0.5"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "→ Khi đĩa cân bằng: **F₁d₁ = F₂d₂** hay **M₁ = M₂**.",
         "en": "→ When the disc is balanced: **F₁d₁ = F₂d₂**, or **M₁ = M₂**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Force one turns the disc clockwise. Force two turns it anticlockwise.",
     "Lực một làm đĩa quay cùng chiều kim đồng hồ. Lực hai làm đĩa quay ngược chiều."
    ],
    [
     "When the disc is balanced, F one d one equals F two d two.",
     "Khi đĩa cân bằng, F₁d₁ bằng F₂d₂."
    ],
    [
     "Record your data honestly. Do not change numbers to fit the rule.",
     "Ghi số liệu trung thực. Không sửa số cho khớp quy tắc."
    ]
   ],
   "hoiGV": [
    [
     "What is your hypothesis before the experiment?",
     "Trước khi làm thí nghiệm, giả thuyết của em là gì?",
     "The disc balances when the two turning effects are equal (hai tác dụng làm quay bằng nhau)."
    ],
    [
     "Your products are 0.40 and 0.38 N·m. Is the rule wrong?",
     "Em đo được 0,40 và 0,38 N·m. Quy tắc sai à?",
     "No – small differences come from measurement errors and friction at the axis (sai số đo, ma sát ở trục)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Fill in the table.",
     "Làm việc nhóm. Điền vào bảng."
    ]
   ],
   "tu": [
    [
     "hypothesis",
     "/haɪˈpɒθəsɪs/",
     "giả thuyết"
    ],
    [
     "balanced",
     "/ˈbælənst/",
     "cân bằng"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "số liệu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, slide “II. 1. Thí nghiệm” (Phiếu học tập: bỏ F₁, bỏ F₂, thay đổi giá; bảng 2 lần đo: 1·0,4 = 2·0,2 = 0,4; 5·0,1 = 1·0,5 = 0,5). Có bộ thí nghiệm đĩa moment thì cho nhóm làm thật (thiết lập giả thuyết, kiểm chứng – Phụ lục I); không có thì dùng bảng số liệu của PowerPoint. Hình đĩa vẽ lại minh hoạ cho lần đo 1."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Quy tắc moment lực",
    "en": "Period 2 · Activity 2.3. The principle of moments"
   },
   "tieu": {
    "vi": "2. Quy tắc moment lực",
    "en": "2. The principle of moments"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Muốn cho một vật có trục quay cố định ở trạng thái cân bằng thì **tổng các moment lực có xu hướng làm vật quay theo chiều kim đồng hồ phải bằng tổng các moment lực có xu hướng làm vật quay ngược chiều kim đồng hồ**.",
       "en": "For an object with a fixed axis to be in equilibrium, **the sum of the clockwise moments must equal the sum of the anticlockwise moments**."
      },
      {
       "vi": "Chọn một chiều quay làm chiều dương: **ΣM = 0**.",
       "en": "If we choose one direction of turning as positive: **ΣM = 0**."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b21-thanh-can-bang.svg",
        "w": 520,
        "h": 540,
        "alt": "Thanh nhẹ cân bằng quanh điểm tựa O: P1 = 30 N cách O 0,4 m; P2 = 20 N cách O 0,6 m",
        "chu": {
         "vi": "30 N · 0,4 m = 20 N · 0,6 m = 12 N·m.",
         "en": "30 N × 0.4 m = 20 N × 0.6 m = 12 N·m."
        }
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Muốn cho vật có trục quay cố định cân bằng thì tổng các … có xu hướng làm vật quay theo chiều kim đồng hồ phải bằng tổng các … có xu hướng làm vật quay ngược chiều kim đồng hồ.",
          "en": "For an object with a fixed axis to balance, the sum of the … that turn it clockwise must equal the sum of the … that turn it anticlockwise."
         },
         "chon": [
          {
           "vi": "hợp lực",
           "en": "resultant forces"
          },
          {
           "vi": "phản lực",
           "en": "normal forces"
          },
          {
           "vi": "trọng lực",
           "en": "weights"
          },
          {
           "vi": "moment lực",
           "en": "moments"
          }
         ],
         "dung": 3,
         "giai": {
          "vi": "Quy tắc moment lực.",
          "en": "The principle of moments."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "This is the principle of moments.",
     "Đây là quy tắc moment lực."
    ],
    [
     "Clockwise moments equal anticlockwise moments.",
     "Tổng moment theo chiều kim đồng hồ bằng tổng moment ngược chiều kim đồng hồ."
    ],
    [
     "Now we can explain Archimedes: a long moment arm needs only a small force.",
     "Giờ ta giải thích được Archimedes: cánh tay đòn dài chỉ cần lực nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "Check the picture: is the bar balanced?",
     "Kiểm tra hình: thanh có cân bằng không?",
     "Yes: 30 × 0.4 = 12 N·m and 20 × 0.6 = 12 N·m."
    ]
   ],
   "lenh": [
    [
     "Say the principle aloud in English.",
     "Đọc to quy tắc bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "sum",
     "/sʌm/",
     "tổng"
    ],
    [
     "clockwise moment",
     "/ˈklɒkwaɪz ˈməʊmənt/",
     "moment theo chiều kim đồng hồ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “2. Quy tắc moment lực (hay điều kiện cân bằng của một vật có trục quay cố định)” và ΣM = 0. Câu hỏi điền từ lấy từ trò Fishing game. Hình thanh cân bằng dùng lại từ trang bài học (g = 10 m/s²: 3 kg → 30 N)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Quy tắc moment lực",
    "en": "Period 2 · Activity 2.3. The principle of moments"
   },
   "tieu": {
    "vi": "Kiểm chứng quy tắc moment lực – mô phỏng và thí nghiệm thật",
    "en": "Test the principle of moments – a simulation and a real experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Moment lực – đòn bẩy cân bằng (mô phỏng 3D của Góc Lý Tin)",
          "en": "Moments – a balanced lever (Góc Lý Tin 3D simulation)"
         },
         "url": "../mo-phong/vl10-moment-luc.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Quy tắc moment lực: định nghĩa và thí nghiệm (thí nghiệm thật, kênh Wedgwood Tutors)",
          "en": "Principle of Moments Physics Definition & Experiment (Wedgwood Tutors)"
         },
         "yt": "R8A-R-fm7iY",
         "nguon": "YouTube – kênh Wedgwood Tutors, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Principle of Moments Physics Definition & Experiment”, tác giả Wedgwood Tutors",
         "ghi": {
          "vi": "Video tiếng Anh; thầy/cô xem trước và chọn đoạn làm thí nghiệm.",
          "en": "The video is in English; preview it and choose the experiment part."
         },
         "ds": [
          {
           "vi": "Quan sát: treo vật nặng lên thước cân bằng quanh điểm tựa, đo khoảng cách từ vật đến điểm tựa.",
           "en": "Watch: masses hang on a ruler balanced on a pivot; measure each distance to the pivot."
          },
          {
           "vi": "Tính moment theo chiều kim đồng hồ và ngược chiều kim đồng hồ rồi so sánh.",
           "en": "Work out the clockwise and anticlockwise moments and compare them."
          },
          {
           "vi": "Câu hỏi: vì sao hai kết quả đo thật không bằng nhau tuyệt đối? (sai số đo, ma sát ở điểm tựa).",
           "en": "Question: why are real results not exactly equal? (measurement errors, friction at the pivot)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Quy tắc moment lực: định nghĩa và thí nghiệm (thí nghiệm thật, kênh Wedgwood Tutors)",
          "en": "Góc Lý Tin Real experiments: Principle of Moments Physics Definition & Experiment (Wedgwood Tutors)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/R8A-R-fm7iY",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video R8A-R-fm7iY có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm moment lực, điều kiện cân bằng (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Moments of force and equilibrium experiment (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/f4wMIKPfjrA",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video f4wMIKPfjrA có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "Let's test the principle of moments ourselves.",
     "Hãy tự kiểm chứng quy tắc moment lực."
    ],
    [
     "First predict, then remove the supports and watch the plank.",
     "Dự đoán trước, rồi gỡ giá đỡ và quan sát tấm ván."
    ],
    [
     "Real measurements always have small errors. Be honest with your data.",
     "Số đo thật luôn có sai số nhỏ. Hãy trung thực với số liệu."
    ]
   ],
   "hoiGV": [
    [
     "A 10 kg box is 1 m from the pivot. Where must a 20 kg box go?",
     "Vật 10 kg cách trục 1 m. Vật 20 kg phải đặt ở đâu?",
     "0.5 m on the other side: 10 × 1 = 20 × 0.5 (cách trục 0,5 m ở phía bên kia)."
    ],
    [
     "Why do we remove the supports only after placing the masses?",
     "Vì sao chỉ gỡ giá đỡ sau khi đã đặt vật?",
     "To test the prediction: only then do the moments alone decide the balance (để kiểm tra dự đoán)."
    ]
   ],
   "lenh": [
    [
     "Predict first. Write your prediction down.",
     "Dự đoán trước. Ghi dự đoán vào vở."
    ],
    [
     "Remove the supports and check.",
     "Gỡ giá đỡ và kiểm tra."
    ]
   ],
   "tu": [
    [
     "plank",
     "/plæŋk/",
     "tấm ván"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "support",
     "/səˈpɔːt/",
     "giá đỡ"
    ]
   ],
   "meo": "Phần thêm, phục vụ yêu cầu “thiết lập giả thuyết và thực hiện thí nghiệm kiểm chứng quy tắc moment lực” (Phụ lục I). Mô phỏng PhET chạy trên trình duyệt; nút “Mở ngay trên slide” nhúng được PhET và YouTube, nút “Mở tab mới” dùng khi mạng chậm. Không có mạng: dùng thước, bút chì làm điểm tựa và các đồng xu giống nhau (số đồng xu thay cho khối lượng). Video là nguồn tham khảo bên ngoài – thầy/cô xem trước toàn bộ. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Quy tắc moment lực",
    "en": "Period 2 · Activity 2.3. The principle of moments"
   },
   "tieu": {
    "vi": "Vận dụng: Chiếc bập bênh",
    "en": "Application: A seesaw"
   },
   "khoi": [
    {
     "p": {
      "vi": "a) Dùng kiến thức về moment lực, giải thích vì sao bập bênh đứng cân bằng. b) Người chị (bên phải) có trọng lượng P₂ = 300 N, ngồi cách trục d₂ = 1 m; người em có trọng lượng P₁ = 200 N. Người em phải ngồi cách trục d₁ bằng bao nhiêu để bập bênh cân bằng?",
      "en": "a) Use moments to explain why a seesaw balances. b) The older sister (on the right) weighs P₂ = 300 N and sits d₂ = 1 m from the pivot. The younger brother weighs P₁ = 200 N. How far from the pivot, d₁, must he sit to balance?"
     }
    },
    {
     "ds": [
      {
       "vi": "a) Moment làm bập bênh quay theo chiều kim đồng hồ bằng moment làm nó quay ngược chiều kim đồng hồ.",
       "en": "a) The clockwise moment equals the anticlockwise moment."
      },
      {
       "vi": "b) P₁d₁ = P₂d₂ → d₁ = P₂d₂ / P₁ = 300 · 1 / 200 = **1,5 m**.",
       "en": "b) P₁d₁ = P₂d₂ → d₁ = P₂d₂ / P₁ = 300 × 1 / 200 = **1.5 m**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Muốn có moment 10 N·m đối với trục quay, lực có giá cách trục 20 cm phải có độ lớn",
       "en": "To make a moment of 10 N·m, a force whose line is 20 cm from the axis must be"
      },
      "chon": [
       {
        "vi": "20 N",
        "en": "20 N"
       },
       {
        "vi": "0,5 N",
        "en": "0.5 N"
       },
       {
        "vi": "200 N",
        "en": "200 N"
       },
       {
        "vi": "50 N",
        "en": "50 N"
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "F = M / d = 10 / 0,2 = 50 N (đổi 20 cm = 0,2 m).",
       "en": "F = M / d = 10 / 0.2 = 50 N (20 cm = 0.2 m)."
      }
     }
    }
   ],
   "giang": [
    [
     "The lighter person must sit farther from the pivot.",
     "Người nhẹ hơn phải ngồi xa trục hơn."
    ],
    [
     "Two hundred times d one equals three hundred times one. So d one is one point five metres.",
     "200 nhân d₁ bằng 300 nhân 1. Vậy d₁ bằng 1,5 mét."
    ]
   ],
   "hoiGV": [
    [
     "If the brother sits 2 m from the pivot, which way does the seesaw turn?",
     "Nếu người em ngồi cách trục 2 m thì bập bênh quay về phía nào?",
     "Towards the brother: 200 × 2 = 400 N·m > 300 N·m (nghiêng về phía người em)."
    ]
   ],
   "lenh": [
    [
     "Solve part b on your own.",
     "Tự giải câu b."
    ]
   ],
   "tu": [
    [
     "seesaw",
     "/ˈsiːsɔː/",
     "bập bênh"
    ],
    [
     "weigh",
     "/weɪ/",
     "nặng (có trọng lượng)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Câu 2: bập bênh” (P₁ = 200 N, P₂ = 300 N, d₂ = 1 m → d₁ = 1,5 m), đã tính lại. Câu hỏi nhanh lấy từ trò Fishing game (10 N·m, 20 cm → 50 N). Hết tiết 1."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Quy tắc moment lực",
    "en": "Period 2 · Activity 2.3. The principle of moments"
   },
   "tieu": {
    "vi": "Ôn nhanh tiết 1: Đúng hay sai?",
    "en": "Quick review of period 1: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Cánh tay đòn là khoảng cách từ trục quay đến điểm đặt của lực.",
        "en": "The moment arm is the distance from the axis to the point where the force acts.",
        "dung": false,
        "giai": {
         "vi": "Sai. Là khoảng cách từ trục quay đến **giá** của lực.",
         "en": "False. It is the distance from the axis to the **line of action** of the force."
        }
       },
       {
        "vi": "Đơn vị của moment lực là N·m.",
        "en": "The unit of moment is N·m.",
        "dung": true,
        "giai": {
         "vi": "Đúng: M = F·d (N × m).",
         "en": "True: M = F·d (N × m)."
        }
       },
       {
        "vi": "Lực có giá đi qua trục quay không làm vật quay.",
        "en": "A force whose line of action passes through the axis does not turn the object.",
        "dung": true,
        "giai": {
         "vi": "Đúng: d = 0 nên M = 0.",
         "en": "True: d = 0, so M = 0."
        }
       },
       {
        "vi": "Lực càng lớn thì moment lực càng lớn, bất kể cánh tay đòn.",
        "en": "A larger force always gives a larger moment, whatever the moment arm.",
        "dung": false,
        "giai": {
         "vi": "Sai. M = F·d phụ thuộc cả d.",
         "en": "False. M = F·d also depends on d."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen to the statement. Is it true or false?",
     "Nghe câu phát biểu. Đúng hay sai?"
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Correct it in English.",
     "Vì sao sai? Sửa lại bằng tiếng Anh.",
     "Students say the correct statement."
    ]
   ],
   "lenh": [
    [
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "tu": [
    [
     "true",
     "/truː/",
     "đúng"
    ],
    [
     "false",
     "/fɔːls/",
     "sai"
    ]
   ],
   "meo": "Phần thêm: dùng cuối tiết 1 nếu còn giờ, hoặc kiểm tra bài cũ đầu tiết 2."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Ngẫu lực",
    "en": "Period 2 · Activity 2.4. Couples"
   },
   "tieu": {
    "vi": "1. Ngẫu lực là gì?",
    "en": "1. What is a couple?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai21/ngau-luc.svg",
        "w": 800,
        "h": 440,
        "alt": "Vô lăng quay quanh tâm O, hai lực F1 và F2 song song, ngược chiều, bằng nhau, đặt ở hai đầu đường kính; khoảng cách giữa hai giá là d = d1 + d2",
        "chu": {
         "vi": "Hai tay quay vô lăng tạo một ngẫu lực.",
         "en": "Two hands turning a steering wheel make a couple."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Ngẫu lực**: hệ hai lực **song song, ngược chiều, có độ lớn bằng nhau** và cùng tác dụng vào một vật.",
          "en": "**A couple**: two forces that are **parallel, opposite and equal in size**, acting on the same object."
         },
         {
          "vi": "Ngẫu lực **chỉ làm vật quay**, không làm vật chuyển động tịnh tiến.",
          "en": "A couple **only makes an object turn**; it does not make it move along a line."
         },
         {
          "vi": "Ngẫu lực không có hợp lực (không thay được bằng một lực duy nhất).",
          "en": "A couple has no resultant force (it cannot be replaced by one single force)."
         }
        ]
       },
       {
        "p": {
         "vi": "Ví dụ: vặn vòi nước, quay tua vít, tay lái xe đạp, nắm vặn cửa, quay bánh đà.",
         "en": "Examples: turning a tap, a screwdriver, bicycle handlebars, a door knob, a flywheel."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "When you turn a tap, your fingers push in opposite directions.",
     "Khi vặn vòi nước, các ngón tay đẩy theo hai hướng ngược nhau."
    ],
    [
     "Two equal, parallel and opposite forces make a couple.",
     "Hai lực bằng nhau, song song, ngược chiều tạo thành ngẫu lực."
    ],
    [
     "A couple only turns an object. It does not push it along.",
     "Ngẫu lực chỉ làm vật quay. Nó không đẩy vật đi."
    ]
   ],
   "hoiGV": [
    [
     "What is the resultant of the two forces in a couple?",
     "Hợp lực của hai lực trong ngẫu lực bằng bao nhiêu?",
     "Their vector sum is zero, so the object does not move along a line; but there is no single force that replaces them (không có hợp lực)."
    ],
    [
     "Give another example of a couple at home.",
     "Kể thêm một ví dụ ngẫu lực ở nhà.",
     "Opening a bottle cap, turning a key (mở nắp chai, vặn chìa khoá)."
    ]
   ],
   "lenh": [
    [
     "Try it: turn your pen with two fingers.",
     "Thử xem: xoay cây bút bằng hai ngón tay."
    ]
   ],
   "tu": [
    [
     "parallel",
     "/ˈpærəlel/",
     "song song"
    ],
    [
     "tap",
     "/tæp/",
     "vòi nước"
    ],
    [
     "screwdriver",
     "/ˈskruːdraɪvə(r)/",
     "tua vít"
    ],
    [
     "steering wheel",
     "/ˈstɪərɪŋ wiːl/",
     "vô lăng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “III. Ngẫu lực – 1. Ngẫu lực là gì?” và Phiếu học tập số 4 (Câu 1: vặn vòi nước, quay bánh đà; định nghĩa; chỉ quay không tịnh tiến; ví dụ tua vít, tay lái xe đạp, nắm vặn cửa; Câu 2: ngẫu lực không có hợp lực)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Ngẫu lực",
    "en": "Period 2 · Activity 2.4. Couples"
   },
   "tieu": {
    "vi": "2. Moment của ngẫu lực",
    "en": "2. The moment of a couple"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Đối với trục quay O vuông góc với mặt phẳng chứa ngẫu lực: M = F₁d₁ + F₂d₂ = F(d₁ + d₂) → **M = F·d**",
       "en": "About an axis O perpendicular to the plane of the couple: M = F₁d₁ + F₂d₂ = F(d₁ + d₂) → **M = F·d**"
      },
      {
       "vi": "F: độ lớn của mỗi lực; d = d₁ + d₂: khoảng cách giữa hai giá – **cánh tay đòn của ngẫu lực**.",
       "en": "F: the size of each force; d = d₁ + d₂: the distance between the two lines of action – **the arm of the couple**."
      },
      {
       "vi": "Moment ngẫu lực **không phụ thuộc vị trí trục quay** (vuông góc với mặt phẳng ngẫu lực).",
       "en": "The moment of a couple **does not depend on where the axis is** (perpendicular to the plane of the couple)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ** (số liệu minh hoạ): hai tay tác dụng lên vô lăng đường kính 40 cm, mỗi tay một lực 15 N tiếp tuyến với vành. M = F·d = 15 · 0,40 = **6 N·m**.",
      "en": "**Example** (illustrative numbers): two hands push on a 40 cm steering wheel, 15 N each, along the rim. M = F·d = 15 × 0.40 = **6 N·m**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào sau đây **không** đúng?",
       "en": "Which statement is **not** correct?"
      },
      "chon": [
       {
        "vi": "Hệ hai lực song song, cùng chiều, cùng tác dụng vào một vật gọi là ngẫu lực.",
        "en": "Two parallel forces in the same direction on one object form a couple."
       },
       {
        "vi": "Ngẫu lực tác dụng vào vật chỉ làm vật quay chứ không tịnh tiến.",
        "en": "A couple only makes an object turn, not move along a line."
       },
       {
        "vi": "Moment ngẫu lực bằng tích độ lớn mỗi lực với cánh tay đòn của ngẫu lực.",
        "en": "The moment of a couple equals one force times the arm of the couple."
       },
       {
        "vi": "Moment ngẫu lực không phụ thuộc vị trí trục quay vuông góc với mặt phẳng chứa ngẫu lực.",
        "en": "The moment of a couple does not depend on the position of the axis."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ngẫu lực gồm hai lực song song, **ngược chiều**, bằng nhau.",
       "en": "A couple has two parallel forces in **opposite** directions, equal in size."
      }
     }
    }
   ],
   "giang": [
    [
     "For a couple, M equals one force times the distance between the two lines.",
     "Với ngẫu lực, M bằng một lực nhân khoảng cách giữa hai giá."
    ],
    [
     "It is the same about any axis. That is special.",
     "Giá trị này như nhau với mọi trục quay. Đó là điều đặc biệt."
    ]
   ],
   "hoiGV": [
    [
     "Why is a big steering wheel easier to turn?",
     "Vì sao vô lăng to dễ quay hơn?",
     "The arm of the couple d is larger, so we need a smaller force for the same moment (d lớn, cần lực nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Calculate the moment of the couple.",
     "Tính moment của ngẫu lực."
    ]
   ],
   "tu": [
    [
     "arm of a couple",
     "/ɑːm əv ə ˈkʌpl/",
     "cánh tay đòn của ngẫu lực"
    ],
    [
     "rim",
     "/rɪm/",
     "vành"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “2. Mômen của ngẫu lực” và Phiếu học tập số 4 Câu 3 (M = F₁d₁ + F₂d₂ = F(d₁ + d₂) = F·d, không phụ thuộc trục quay). Ví dụ vô lăng là số liệu minh hoạ (đã tính: 15 · 0,4 = 6 N·m). Câu hỏi lấy từ trò Fishing game."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 3 · HĐ2.5. Điều kiện cân bằng tổng quát của vật rắn",
    "en": "Period 3 · Activity 2.5. General conditions for equilibrium of a rigid body"
   },
   "tieu": {
    "vi": "IV. Điều kiện cân bằng tổng quát của vật rắn",
    "en": "IV. General conditions of equilibrium of a rigid body"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Phiếu học tập số 5.** Nâng một đầu thước dài trên bàn và giữ yên: thước quay quanh trục qua đầu còn lại (A) → áp dụng quy tắc moment với trục tại A: **P·d₁ = F·d₂**.",
         "en": "**Worksheet 5.** Lift one end of a long ruler on a table and hold it still: the ruler turns about an axis through the other end (A) → use moments about A: **P·d₁ = F·d₂**."
        }
       },
       {
        "p": {
         "vi": "Ví dụ: thước đồng chất nặng 2 N, nâng đầu kia bằng lực thẳng đứng: d₁ = d₂/2 → F = P/2 = **1 N**.",
         "en": "Example: a uniform 2 N ruler lifted at one end by a vertical force: d₁ = d₂/2 → F = P/2 = **1 N**."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Vật rắn cân bằng khi: (1) **tổng các lực bằng 0**: ΣF⃗ = 0⃗; (2) **tổng các moment lực đối với một điểm bất kì bằng 0**: ΣM = 0 (chọn một chiều quay làm chiều dương).",
          "en": "A rigid body is in equilibrium when: (1) **the sum of the forces is zero**: ΣF⃗ = 0⃗; (2) **the sum of the moments about any point is zero**: ΣM = 0 (with one turning direction taken as positive)."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai21/thanh-tuong.svg",
        "w": 800,
        "h": 440,
        "alt": "Thanh AB tựa vào tường nhẵn tại B, đầu A trên bàn nhám; trọng lực P tại trung điểm G, phản lực NB vuông góc tường, phản lực NA và lực ma sát tại A; h là độ cao của B, d là khoảng cách ngang AB",
        "chu": {
         "vi": "Thanh tựa tường nhẵn: moment đối với trục qua A: P·d/2 = N_B·h.",
         "en": "A rod against a smooth wall: moments about A: P·d/2 = N_B·h."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A rigid body in equilibrium has two conditions.",
     "Vật rắn cân bằng phải thoả mãn hai điều kiện."
    ],
    [
     "First, the forces balance. Second, the moments balance about any point.",
     "Thứ nhất, các lực cân bằng. Thứ hai, các moment cân bằng đối với điểm bất kì."
    ],
    [
     "Choose the point where unknown forces act. Their moments are zero.",
     "Chọn trục quay tại điểm có lực chưa biết. Moment của chúng bằng 0."
    ]
   ],
   "hoiGV": [
    [
     "Why do we take moments about A for the rod?",
     "Vì sao lấy moment đối với trục qua A?",
     "N_A and the friction act at A, so their moments about A are zero (N_A và F_ms đi qua A)."
    ],
    [
     "For the rod, which forces balance on the horizontal line?",
     "Với thanh, những lực nào cân bằng theo phương ngang?",
     "Friction at A and N_B: F_ms = N_B."
    ]
   ],
   "lenh": [
    [
     "Discuss Worksheet 5 in your group.",
     "Thảo luận Phiếu học tập số 5 theo nhóm."
    ]
   ],
   "tu": [
    [
     "condition",
     "/kənˈdɪʃn/",
     "điều kiện"
    ],
    [
     "smooth",
     "/smuːð/",
     "nhẵn"
    ],
    [
     "rough",
     "/rʌf/",
     "nhám"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, slide “IV. Điều kiện cân bằng tổng quát của vật rắn” và Phiếu học tập số 5 (Câu 1: nâng thước, trục quay qua A, P·d₁ = F·d₂; Câu 2: thanh tựa tường nhẵn, đầu dưới trên bàn nhám, M_P = M_N(B): P·d/2 = N_B·h; Câu 3: hai điều kiện; Câu 4: M_G + M_B = 0 khi chọn chiều kim đồng hồ là dương). Ví dụ thước 2 N là số liệu minh hoạ."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 3 · HĐ2.5. Điều kiện cân bằng tổng quát của vật rắn",
    "en": "Period 3 · Activity 2.5. General conditions for equilibrium of a rigid body"
   },
   "tieu": {
    "vi": "Bài toán xà ngang đặt trên hai giá đỡ",
    "en": "Problem: A beam on two supports"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thanh xà AB đồng chất dài 4 m, trọng lượng P = 200 N, đặt nằm ngang trên hai giá đỡ ở A và B. Một vật P₁ = 600 N đặt cách A 1 m. Tính lực đỡ N_A, N_B của hai giá. (Số liệu minh hoạ)",
      "en": "A uniform beam AB, 4 m long, weight P = 200 N, rests on two supports at A and B. A load P₁ = 600 N is 1 m from A. Find the support forces N_A and N_B. (Illustrative numbers)"
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai21/xa-ngang.svg",
        "w": 800,
        "h": 400,
        "alt": "Thanh AB dài 4 m trên hai giá đỡ; vật 600 N cách A 1 m; trọng lực 200 N tại trung điểm G; lực đỡ NA, NB hướng lên",
        "chu": {
         "vi": "Lấy moment đối với trục qua A để khử N_A.",
         "en": "Take moments about A to remove N_A."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Moment đối với A: N_B · 4 = P · 2 + P₁ · 1 = 400 + 600 = 1 000 → **N_B = 250 N**",
          "en": "Moments about A: N_B × 4 = P × 2 + P₁ × 1 = 400 + 600 = 1 000 → **N_B = 250 N**"
         },
         {
          "vi": "Tổng lực bằng 0: N_A + N_B = P + P₁ = 800 → **N_A = 550 N**",
          "en": "Forces balance: N_A + N_B = P + P₁ = 800 → **N_A = 550 N**"
         },
         {
          "vi": "Kiểm tra (moment đối với B): N_A · 4 = 600 · 3 + 200 · 2 = 2 200 → N_A = 550 N ✓",
          "en": "Check (moments about B): N_A × 4 = 600 × 3 + 200 × 2 = 2 200 → N_A = 550 N ✓"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The weight of a uniform beam acts at its middle.",
     "Trọng lực của thanh đồng chất đặt ở trung điểm."
    ],
    [
     "Take moments about A. Then use the force condition.",
     "Lấy moment đối với A. Sau đó dùng điều kiện lực."
    ],
    [
     "The support nearer the load pushes harder.",
     "Giá đỡ gần vật nặng hơn chịu lực lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "If the load moves to the middle, what are N_A and N_B?",
     "Nếu đặt vật ở giữa thanh thì N_A, N_B bằng bao nhiêu?",
     "By symmetry N_A = N_B = 800 / 2 = 400 N (đối xứng)."
    ]
   ],
   "lenh": [
    [
     "Solve it in pairs. Check with moments about B.",
     "Giải theo cặp. Kiểm tra bằng moment đối với B."
    ]
   ],
   "tu": [
    [
     "beam",
     "/biːm/",
     "xà, thanh dầm"
    ],
    [
     "support",
     "/səˈpɔːt/",
     "giá đỡ"
    ],
    [
     "uniform",
     "/ˈjuːnɪfɔːm/",
     "đồng chất"
    ]
   ],
   "meo": "Ví dụ bổ sung theo Phụ lục I (“giải các bài toán thực tế về cân bằng vật rắn, như bài toán xà ngang chịu lực”); PowerPoint không có, số liệu tự đặt, đã tính lại (N_B = 250 N, N_A = 550 N)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động nhóm: Báo cáo số “Moment lực và ngẫu lực quanh em”",
    "en": "Group task: A digital report – “Moments and couples around us”"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tìm 2 video hoặc mô phỏng về đòn bẩy, ngẫu lực. Đánh giá: ai đăng? có số liệu đo không? lực vẽ có đúng giá, đúng cánh tay đòn không? có phải video cắt ghép, “mẹo” không có thật? **[1.2.NC1b]**",
       "en": "Find 2 videos or simulations about levers and couples. Judge them: Who posted it? Are there real measurements? Are the forces and moment arms drawn correctly? Is it edited or a fake “trick”? **[1.2.NC1b]**"
      },
      {
       "vi": "Cả nhóm cùng soạn một tệp Google Docs (hoặc bảng Padlet): mỗi bạn thêm 1 ví dụ ngẫu lực thật (ảnh tự chụp + giải thích); bình luận, sửa cho nhau. **[2.4.NC1a]**",
       "en": "Write one shared Google Doc (or a Padlet board): each student adds one real example of a couple (own photo + explanation); comment on and improve each other's work. **[2.4.NC1a]**"
      },
      {
       "vi": "Vẽ sơ đồ số: chèn ảnh cờ lê hoặc tay nắm cửa, vẽ trục quay, giá của lực (nét đứt) và cánh tay đòn d (vuông góc với giá) bằng công cụ vẽ hình. **[3.1.NC1a]**",
       "en": "Make a digital diagram: insert a photo of a spanner or a door handle, then draw the axis, the line of action (dashed) and the moment arm d (perpendicular to the line) with drawing tools. **[3.1.NC1a]**"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một video cho thấy người đẩy cửa ngay sát bản lề rất dễ dàng mở cửa nặng. Em đánh giá thế nào?",
       "en": "A video shows a person easily opening a heavy door by pushing right next to the hinge. What do you think?"
      },
      "chon": [
       {
        "vi": "Đáng nghi: d rất nhỏ nên cần lực rất lớn – có thể video bị cắt ghép hoặc có cơ cấu khác",
        "en": "Suspicious: d is very small, so a very large force is needed – the video may be edited or hide another mechanism"
       },
       {
        "vi": "Đúng, càng gần bản lề càng dễ mở",
        "en": "True – it is easier near the hinge"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "M = F·d: d nhỏ → cần F lớn. Kiểm tra nội dung số bằng kiến thức vật lí.",
       "en": "M = F·d: a small d needs a large F. Check digital content with physics."
      }
     }
    }
   ],
   "giang": [
    [
     "Not every video on the internet is correct. Use physics to check it.",
     "Không phải video nào trên mạng cũng đúng. Hãy dùng vật lí để kiểm tra."
    ],
    [
     "Work together on one shared document. Comment politely.",
     "Cùng làm trên một tài liệu chung. Bình luận lịch sự."
    ]
   ],
   "hoiGV": [
    [
     "How do you know if a source is reliable?",
     "Làm sao biết một nguồn đáng tin?",
     "Check the author, real measurements, and whether it agrees with M = F·d (tác giả, số liệu thật, phù hợp kiến thức)."
    ]
   ],
   "lenh": [
    [
     "Share the document with your group and your teacher.",
     "Chia sẻ tài liệu với nhóm và giáo viên."
    ],
    [
     "Do not post photos of classmates without permission.",
     "Không đăng ảnh bạn bè khi chưa được đồng ý."
    ]
   ],
   "tu": [
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "shared document",
     "/ʃeəd ˈdɒkjumənt/",
     "tài liệu dùng chung"
    ],
    [
     "hinge",
     "/hɪndʒ/",
     "bản lề"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo. — Hoạt động theo năng lực số của Phụ lục I/III (1.2.NC1b, 2.4.NC1a, 3.1.NC1a). Trên lớp chỉ giao nhiệm vụ và làm mẫu 4 phút; nhóm hoàn thành báo cáo ở nhà (hạn 1 tuần). Không có mạng: học sinh vẽ sơ đồ trên giấy, chụp ảnh, nộp qua nhóm lớp; giáo viên tự chọn video để cả lớp đánh giá."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập moment lực và cân bằng",
    "en": "Period 3 · Activity 3. Practice: moments and equilibrium"
   },
   "tieu": {
    "vi": "AI giữ cân bằng cho robot, máy bay không người lái, gimbal",
    "en": "AI keeps robots, drones and gimbals balanced"
   },
   "khoi": [
    {
     "hinh": "vl10-bai21/can-bang-ai.svg",
     "w": 800,
     "h": 330,
     "alt": "Sơ đồ khối: cảm biến đo góc nghiêng và trọng tâm, bộ điều khiển AI tính moment cần bù, động cơ tạo moment ngược, vật giữ cân bằng, vòng phản hồi đo lại liên tục",
     "chu": {
      "vi": "Hệ tự cân bằng: cảm biến → bộ điều khiển → động cơ → vật; đo lại liên tục.",
      "en": "A self-balancing system: sensors → controller → motors → object; measure again and again."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Thiết kế gimbal đơn giản (NLd):** điện thoại lệch trọng tâm 2 cm so với trục, trọng lượng 2 N → moment gây quay M = 2 · 0,02 = **0,04 N·m**. Động cơ phải tạo moment ngược chiều 0,04 N·m để ΣM = 0.",
         "en": "**A simple gimbal design (NLd):** a 2 N phone has its centre of mass 2 cm from the axis → turning moment M = 2 × 0.02 = **0.04 N·m**. The motor must make an opposite moment of 0.04 N·m so that ΣM = 0."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Chọn phương án: (A) dịch điện thoại để trọng tâm nằm trên trục (M = 0, động cơ nhẹ tải); (B) để lệch và cho động cơ bù liên tục (tốn pin). Phương án A tốt hơn.",
          "en": "Choose a design: (A) move the phone so its centre of mass is on the axis (M = 0, the motor works less); (B) leave it off-centre and let the motor correct all the time (uses more battery). Design A is better."
         },
         {
          "vi": "**An toàn (NLa):** xe tự cân bằng, máy bay không người lái, cầu thông minh dùng AI giữ cân bằng – nếu cảm biến hỏng hoặc AI sai, có thể gây tai nạn → cần kiểm tra, có chế độ dự phòng và con người giám sát.",
          "en": "**Safety (NLa):** self-balancing scooters, drones and smart bridges use AI for balance – if a sensor fails or the AI is wrong, accidents can happen → we need testing, a backup mode and human supervision."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A gimbal measures the tilt many times every second.",
     "Gimbal đo độ nghiêng nhiều lần mỗi giây."
    ],
    [
     "The controller calculates the moment needed. The motor makes an opposite moment.",
     "Bộ điều khiển tính moment cần thiết. Động cơ tạo moment ngược chiều."
    ],
    [
     "The goal is simple: the sum of the moments is zero.",
     "Mục tiêu đơn giản: tổng moment bằng không."
    ]
   ],
   "hoiGV": [
    [
     "Why is it better to put the centre of mass on the axis?",
     "Vì sao nên đặt trọng tâm nằm trên trục quay?",
     "Then the weight has no moment, so the motor uses less energy (trọng lực không gây moment)."
    ],
    [
     "Should we trust an AI balancing system completely? Why?",
     "Có nên tin hoàn toàn hệ AI giữ cân bằng không? Vì sao?",
     "No – sensors can fail; we need tests, backups and people watching (cần kiểm tra, dự phòng, giám sát)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs: design A or design B?",
     "Thảo luận theo cặp: chọn phương án A hay B?"
    ]
   ],
   "tu": [
    [
     "centre of mass",
     "/ˈsentə(r) əv mæs/",
     "trọng tâm (khối tâm)"
    ],
    [
     "controller",
     "/kənˈtrəʊlə(r)/",
     "bộ điều khiển"
    ],
    [
     "feedback",
     "/ˈfiːdbæk/",
     "phản hồi"
    ],
    [
     "backup",
     "/ˈbækʌp/",
     "dự phòng"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI của Phụ lục I/III (ứng dụng AI điều khiển cân bằng robot, máy bay không người lái) và khung 3439 NLd (phương án thiết kế hệ AI giữ cân bằng như gimbal từ dữ liệu cảm biến moment và trọng tâm), NLa (an toàn con người trong hạ tầng, giao thông thông minh). Số liệu gimbal là minh hoạ (2 N · 0,02 m = 0,04 N·m). Sơ đồ là mô hình đơn giản hoá, không mô tả một sản phẩm cụ thể."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập moment lực và cân bằng",
    "en": "Period 3 · Activity 3. Practice: moments and equilibrium"
   },
   "tieu": {
    "vi": "Trò chơi: Câu cá (Fishing game)",
    "en": "Game: Fishing game"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Moment của một lực đối với một trục quay là đại lượng đặc trưng cho",
         "en": "The moment of a force about an axis measures"
        },
        "chon": [
         "tác dụng kéo / pulling effect",
         "tác dụng nén / pressing effect",
         "tác dụng làm quay / turning effect",
         "tác dụng uốn / bending effect"
        ],
        "dung": 2,
        "dap": {
         "vi": "Tác dụng làm quay của lực.",
         "en": "The turning effect of the force."
        }
       },
       {
        "cau": {
         "vi": "Lực 5,5 N, cánh tay đòn 2 m. Moment lực là",
         "en": "Force 5.5 N, moment arm 2 m. The moment is"
        },
        "chon": [
         "11 N·m",
         "10 N",
         "11 N",
         "10 N·m"
        ],
        "dung": 0,
        "dap": {
         "vi": "M = 5,5 · 2 = 11 N·m.",
         "en": "M = 5.5 × 2 = 11 N·m."
        }
       },
       {
        "cau": {
         "vi": "Cần moment 10 N·m, khoảng cách từ giá lực đến trục là 20 cm. Lực cần là",
         "en": "We need a moment of 10 N·m; the line of action is 20 cm from the axis. The force is"
        },
        "chon": [
         "20 N",
         "0,5 N / 0.5 N",
         "200 N",
         "50 N"
        ],
        "dung": 3,
        "dap": {
         "vi": "F = 10 / 0,2 = 50 N.",
         "en": "F = 10 / 0.2 = 50 N."
        }
       },
       {
        "cau": {
         "vi": "Lực có tác dụng làm vật rắn quay quanh một trục khi",
         "en": "A force can turn a rigid body about an axis when"
        },
        "chon": [
         "giá nằm trong mặt phẳng vuông góc trục và không cắt trục / its line is in a plane perpendicular to the axis and does not cross it",
         "giá nằm trong mặt phẳng vuông góc trục và cắt trục / its line is in that plane and crosses the axis",
         "giá song song với trục / its line is parallel to the axis",
         "giá cắt trục / its line crosses the axis"
        ],
        "dung": 0,
        "dap": {
         "vi": "Giá không cắt trục và không song song với trục thì d ≠ 0.",
         "en": "If the line neither crosses nor is parallel to the axis, d ≠ 0."
        }
       },
       {
        "cau": {
         "vi": "Vật không có trục quay cố định, chịu tác dụng của ngẫu lực thì sẽ",
         "en": "An object with no fixed axis is acted on by a couple. It will"
        },
        "chon": [
         "chuyển động tịnh tiến / move along a line",
         "chuyển động quay / turn",
         "vừa quay vừa tịnh tiến / turn and move along",
         "cân bằng / stay in equilibrium"
        ],
        "dung": 1,
        "dap": {
         "vi": "Ngẫu lực chỉ làm vật quay.",
         "en": "A couple only makes it turn."
        }
       },
       {
        "qua": {
         "vi": "Cá vàng may mắn! Đội em được +2 điểm.",
         "en": "Lucky goldfish! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Khi dùng tua vít để vặn đinh vít, ta tác dụng vào đinh vít",
         "en": "When we use a screwdriver on a screw, we apply"
        },
        "chon": [
         "một ngẫu lực / one couple",
         "hai ngẫu lực / two couples",
         "cặp lực cân bằng / a pair of balanced forces",
         "cặp lực trực đối / an action–reaction pair"
        ],
        "dung": 0,
        "dap": {
         "vi": "Một ngẫu lực.",
         "en": "One couple."
        }
       },
       {
        "cau": {
         "vi": "Điều kiện cân bằng tổng quát của vật rắn là",
         "en": "The general condition of equilibrium of a rigid body is"
        },
        "chon": [
         "tổng các lực bằng 0 / the sum of forces is zero",
         "tổng các moment đối với điểm bất kì bằng 0 / the sum of moments about any point is zero",
         "cả hai điều kiện trên / both conditions above",
         "tuỳ vật / it depends on the object"
        ],
        "dung": 2,
        "dap": {
         "vi": "Cần cả ΣF⃗ = 0⃗ và ΣM = 0.",
         "en": "Both ΣF⃗ = 0⃗ and ΣM = 0 are needed."
        }
       },
       {
        "cau": {
         "vi": "Thước nặng P nằm trên bàn, nâng một đầu bằng lực F và giữ yên (d₁: tay đòn của P, d₂: tay đòn của F). Quy tắc moment là",
         "en": "A ruler of weight P on a table is lifted at one end by a force F and held still (d₁: arm of P, d₂: arm of F). The principle of moments gives"
        },
        "chon": [
         "P·d₁ = F·d₂",
         "P·d₂ = F·d₁",
         "P/d₁ = F/d₂",
         "P/d₂ = F/d₁"
        ],
        "dung": 0,
        "dap": {
         "vi": "Moment của P bằng moment của F đối với trục qua đầu thước trên bàn.",
         "en": "The moment of P equals the moment of F about the end on the table."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's go fishing! Each team catches a fish and answers the question.",
     "Cùng câu cá nào! Mỗi đội câu một con cá và trả lời câu hỏi."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which fish do you choose?",
     "Đội em chọn con cá số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds for each question.",
     "Mỗi câu có hai mươi giây."
    ]
   ],
   "tu": [
    [
     "fishing",
     "/ˈfɪʃɪŋ/",
     "câu cá"
    ],
    [
     "catch",
     "/kætʃ/",
     "bắt được"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “Fishing game” (10 câu; ở đây dùng 8 câu trắc nghiệm + 1 ô may mắn; câu điền từ “moment lực” và câu “phát biểu không đúng về ngẫu lực” đã đặt ở slide 10 và slide 15). Đáp án đối chiếu PowerPoint: C, A, D, A, B, A, C, A – đã kiểm tra lại."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng moment lực trong đời sống",
    "en": "Period 3 · Activity 4. Application: moments in everyday life"
   },
   "tieu": {
    "vi": "Vận dụng: Moment lực quanh em",
    "en": "Moments around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Tay nắm cửa** đặt xa bản lề → d lớn → mở cửa nhẹ.",
       "en": "**Door handles** are far from the hinges → large d → the door opens easily."
      },
      {
       "vi": "**Cờ lê cán dài** dễ mở ốc chặt hơn cờ lê cán ngắn.",
       "en": "**A long spanner** undoes a tight nut more easily than a short one."
      },
      {
       "vi": "**Cân đòn, bập bênh, kéo cắt giấy, xe cút kít** hoạt động theo quy tắc moment.",
       "en": "**Steelyards, seesaws, scissors and wheelbarrows** work by the principle of moments."
      },
      {
       "vi": "**Vô lăng ô tô, tay lái xe đạp, vòi nước** dùng ngẫu lực.",
       "en": "**Steering wheels, bicycle handlebars and taps** use couples."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao cắt sợi dây thép bằng kìm, ta nên đặt sợi dây sát chốt kìm?",
       "en": "Why should you put a wire close to the pivot of the pliers when you cut it?"
      },
      "chon": [
       {
        "vi": "Tay đòn của lực cản nhỏ, tay đòn của lực tay lớn → lực cắt lớn",
        "en": "The wire's arm is short and the hand's arm is long → a large cutting force"
       },
       {
        "vi": "Để dây không bị trượt ra",
        "en": "So the wire does not slip out"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F_tay·d_tay = F_cắt·d_cắt: d_cắt nhỏ → F_cắt lớn.",
       "en": "F_hand·d_hand = F_cut·d_cut: a small d_cut gives a large F_cut."
      }
     }
    }
   ],
   "giang": [
    [
     "Look around you. Moments are everywhere: doors, spanners, scissors.",
     "Nhìn quanh em. Moment lực ở khắp nơi: cửa, cờ lê, kéo."
    ],
    [
     "A long moment arm helps us use a small force.",
     "Cánh tay đòn dài giúp ta dùng lực nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "Why are door handles never put next to the hinges?",
     "Vì sao tay nắm cửa không bao giờ đặt sát bản lề?",
     "d would be too small; we would need a very large force."
    ]
   ],
   "lenh": [
    [
     "Give one more example from your home.",
     "Nêu thêm một ví dụ ở nhà em."
    ]
   ],
   "tu": [
    [
     "spanner (wrench)",
     "/ˈspænə(r)/",
     "cờ lê"
    ],
    [
     "pliers",
     "/ˈplaɪəz/",
     "cái kìm"
    ],
    [
     "wheelbarrow",
     "/ˈwiːlbærəʊ/",
     "xe cút kít"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Liên hệ thực tế theo Phụ lục I (ví dụ tuốc nơ vít, van khoá vòi nước, đòn bẩy) và PowerPoint (búa nhổ đinh, bập bênh, ví dụ ngẫu lực)."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng moment lực trong đời sống",
    "en": "Period 3 · Activity 4. Application: moments in everyday life"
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
        "moment of a force",
        "moment lực"
       ],
       [
        "lever arm / moment arm",
        "cánh tay đòn"
       ],
       [
        "line of action",
        "giá của lực"
       ],
       [
        "axis of rotation",
        "trục quay"
       ],
       [
        "couple",
        "ngẫu lực"
       ],
       [
        "principle of moments",
        "quy tắc moment lực"
       ],
       [
        "pivot",
        "điểm tựa"
       ],
       [
        "equilibrium",
        "trạng thái cân bằng"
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
   "hoiGV": [
    [
     "What is the difference between a moment arm and the length of a handle?",
     "Cánh tay đòn khác chiều dài cán thế nào?",
     "The moment arm is measured to the line of action, at right angles (đo vuông góc đến giá lực)."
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
    ]
   ],
   "meo": "Phần thêm, dùng khi còn giờ. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp lấy đúng từ khoá và nghĩa của bảng từ vựng slide 4 (moment of a force, lever arm / moment arm, axis of rotation, principle of moments, couple); thay cặp “rigid body” bằng “pivot” để giữ 5 từ khoá. Hết giờ thì kiểm tra từ vựng bằng phiếu ra lớp."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng moment lực trong đời sống",
    "en": "Period 3 · Activity 4. Application: moments in everyday life"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Moment lực: **M = F·d** (N·m); d là khoảng cách từ trục quay đến giá của lực.",
       "en": "Moment of a force: **M = F·d** (N·m); d is the distance from the axis to the line of action."
      },
      {
       "vi": "Quy tắc moment: tổng moment theo chiều kim đồng hồ = tổng moment ngược chiều; **ΣM = 0**.",
       "en": "Principle of moments: clockwise moments = anticlockwise moments; **ΣM = 0**."
      },
      {
       "vi": "Ngẫu lực: hai lực song song, ngược chiều, bằng nhau; chỉ làm vật quay; **M = F·d**, d là khoảng cách hai giá.",
       "en": "Couple: two parallel, opposite, equal forces; it only turns the object; **M = F·d**, d is the distance between the lines."
      },
      {
       "vi": "Vật rắn cân bằng: **ΣF⃗ = 0⃗** và **ΣM = 0** (đối với điểm bất kì).",
       "en": "A rigid body is in equilibrium: **ΣF⃗ = 0⃗** and **ΣM = 0** (about any point)."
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
       "vi": "Hoàn thành báo cáo nhóm trên Google Docs/Padlet: 2 video đã đánh giá, ví dụ ngẫu lực, sơ đồ cánh tay đòn (slide 18).",
       "en": "Finish the group report on Google Docs/Padlet: 2 judged videos, examples of couples, a moment-arm diagram (slide 18)."
      },
      {
       "vi": "Bập bênh: người 250 N ngồi cách trục 1,2 m. Người 300 N phải ngồi cách trục bao xa để cân bằng? (Đáp số: 1 m)",
       "en": "Seesaw: a 250 N person sits 1.2 m from the pivot. How far must a 300 N person sit to balance? (Answer: 1 m)"
      },
      {
       "vi": "Chuẩn bị Bài 22. Thực hành: Tổng hợp lực – đọc mục đích, dụng cụ, các bước tiến hành.",
       "en": "Prepare Lesson 22. Practical: Adding forces – read the aims, equipment and steps."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Moment equals force times moment arm.",
     "Cùng tổng kết. Moment bằng lực nhân cánh tay đòn."
    ],
    [
     "A rigid body balances when the forces and the moments both add up to zero.",
     "Vật rắn cân bằng khi tổng lực và tổng moment đều bằng không."
    ],
    [
     "Next lesson is a practical lesson. Thank you, class!",
     "Bài sau là bài thực hành. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What are the two conditions of equilibrium?",
     "Hai điều kiện cân bằng của vật rắn là gì?",
     "ΣF⃗ = 0⃗ and ΣM = 0."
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
     "practical",
     "/ˈpræktɪkl/",
     "thực hành"
    ]
   ],
   "meo": "Tổng kết theo slide sơ đồ tóm tắt cuối PowerPoint (bốn mục I–IV). Bài về nhà đã tính lại: 250 · 1,2 = 300 → d = 300 / 300 = 1 m."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 22. Thực hành: Tổng hợp lực.",
      "en": "See you in Lesson 22. Practical: adding forces."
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
