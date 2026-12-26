/* Bài giảng song ngữ – Bài 13. Tổng hợp và phân tích lực. Cân bằng lực – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai13.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: F = √(F₁² + F₂² + 2F₁F₂cosα). F₁ = 3 N, F₂ = 4 N: α = 0° → 7 N; 60° → ≈ 6,08 N; 90° → 5 N; 120° → ≈ 3,61 N; 180° → 1 N. Luôn |F₁ − F₂| ≤ F ≤ F₁ + F₂. AI sai: góc 90° thì F = 3 + 4 = 7 N.
   Bài cũ vl10-bai13 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai13-moi",
 "tomTat": "../#/bai/bai-13-tong-hop-va-phan-tich-luc-can-bang-luc",
 "tieuDe": {
  "vi": "Bài 13. Tổng hợp và phân tích lực. Cân bằng lực (khung Góc Lý Tin)",
  "en": "Lesson 13. Adding and resolving forces. Balanced forces (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 12 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Ba lực kế (hoặc ba sợi dây chun), một vòng nhỏ, thước đo góc.",
     "en": "Three spring balances (or three rubber bands), a small ring and a protractor."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm phần vận dụng xe sa lầy (slide 17) trình bày bằng tiếng Anh, hoặc dự án cuối chương của tài liệu (Project 1 “Master of Motion – The Physics of Road Safety”, có dùng hợp lực và phân tích lực). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – present the car-in-the-mud task (slide 17) in English, or do the end-of-chapter project of the guide (Project 1 “Master of Motion – The Physics of Road Safety”, which uses resultant forces and resolution of forces). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "force (n)",
     "am": "/fɔːs/",
     "nghia": "lực",
     "cau": "A force is a push or pull that can change the motion or shape of an object."
    },
    {
     "tu": "resultant force (n)",
     "am": "/rɪˈzʌltənt fɔːs/",
     "nghia": "hợp lực",
     "cau": "Two people push a box in the same direction. The resultant force is the sum of the two pushing forces."
    },
    {
     "tu": "resolution of forces (n)",
     "am": "/ˌrezəˈluːʃn əv ˈfɔːsɪz/",
     "nghia": "phân tích lực",
     "cau": "Resolution of a force is the process of replacing a force with two component forces that together have the same effect as the original force."
    },
    {
     "tu": "component force (n)",
     "am": "/kəmˈpəʊnənt fɔːs/",
     "nghia": "lực thành phần",
     "cau": "A component force is one of the forces obtained when a single force is resolved into two perpendicular directions."
    },
    {
     "tu": "concurrent forces (n)",
     "am": "/kənˈkʌrənt ˈfɔːsɪz/",
     "nghia": "các lực đồng quy",
     "cau": "Concurrent forces are two or more forces whose lines of action pass through the same point."
    },
    {
     "tu": "parallelogram rule (n)",
     "am": "/ˌpærəˈleləɡræm ruːl/",
     "nghia": "quy tắc hình bình hành",
     "cau": "The parallelogram rule is used to determine the resultant of two forces."
    },
    {
     "tu": "equilibrium (n)",
     "am": "/ˌiːkwɪˈlɪbriəm/",
     "nghia": "trạng thái cân bằng",
     "cau": "An object is in equilibrium when the resultant force acting on it is zero."
    },
    {
     "tu": "balanced forces (n)",
     "am": "/ˈbælənst ˈfɔːsɪz/",
     "nghia": "các lực cân bằng",
     "cau": "Balanced forces have a zero resultant, so they produce no change in an object's motion."
    },
    {
     "tu": "unbalanced forces (n)",
     "am": "/ʌnˈbælənst ˈfɔːsɪz/",
     "nghia": "các lực không cân bằng",
     "cau": "Unbalanced forces have a non-zero resultant force."
    },
    {
     "tu": "line of action (n)",
     "am": "/laɪn əv ˈækʃn/",
     "nghia": "giá của lực",
     "cau": "The line of action of a force is the straight line along which the force acts."
    },
    {
     "tu": "perpendicular components (n)",
     "am": "/ˌpɜːpənˈdɪkjələ kəmˈpəʊnənts/",
     "nghia": "các thành phần vuông góc",
     "cau": "Resolving a force into perpendicular components makes it easier to solve problems involving forces in different directions."
    },
    {
     "tu": "angle between forces (n)",
     "am": "/ˈæŋɡl bɪˈtwiːn ˈfɔːsɪz/",
     "nghia": "góc giữa hai lực",
     "cau": "The magnitude of the resultant force depends on both the magnitudes of the forces and the angle between forces."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả một lực (độ lớn, hướng)",
       "en": "Describing a force (magnitude and direction)"
      },
      "mau": [
       "The force is … newtons, acting to the right.",
       "The resultant force acts 53° north of east."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu cách tổng hợp, phân tích lực",
       "en": "Describing how to combine and resolve forces"
      },
      "mau": [
       "We use the parallelogram rule to find the resultant of two concurrent forces.",
       "We resolve the weight into a component parallel to the slope and a component perpendicular to it."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích điều kiện cân bằng",
       "en": "Explaining the equilibrium condition"
      },
      "mau": [
       "The object is in equilibrium because the resultant force acting on it is zero.",
       "The vertical components of the tensions balance the weight."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, nêu sự phụ thuộc",
       "en": "Comparing and explaining what a quantity depends on"
      },
      "mau": [
       "The bigger the angle between forces, the smaller the resultant.",
       "The flatter the wire, the larger the tension."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi nêu dự đoán ở tình huống kéo thùng, báo cáo kết quả PHT 3, PHT 4, giải thích vì sao dây treo đèn không đứt, giải thích câu 3 của trò chơi và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they give their guesses about the box, report Worksheets 3 and 4, explain why the lamp wires do not break, explain question 3 of the game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Lực là vectơ; tổng hợp lực, hợp lực; hai lực cùng phương F = F₁ + F₂ hoặc F = |F₁ − F₂|; quy tắc hình bình hành F² = F₁² + F₂² + 2F₁F₂cos α; điều kiện cân bằng ΣF⃗ = 0⃗; phân tích lực Fₓ = F cos α, F_y = F sin α; trên mặt nghiêng P sin α, P cos α.",
     "en": "Force is a vector; combining forces and the resultant; along one line F = F₁ + F₂ or F = |F₁ − F₂|; the parallelogram rule F² = F₁² + F₂² + 2F₁F₂ cos α; the equilibrium condition ΣF⃗ = 0⃗; resolution Fₓ = F cos α, F_y = F sin α; on a slope P sin α and P cos α."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả lực bằng độ lớn và hướng, nêu cách tìm hợp lực, giải thích vì sao vật cân bằng.",
     "en": "Use the key words and the sentence frames in b) to describe forces by magnitude and direction, explain how to find the resultant and explain why an object is in equilibrium."
    },
    "cognition": {
     "vi": "Biểu diễn lực theo tỉ xích, vẽ sơ đồ lực, chọn hệ trục để phân tích lực, lập phương trình cân bằng, kiểm chứng bằng mô phỏng.",
     "en": "Draw forces to scale and draw force diagrams, choose axes to resolve forces, write balance equations and check with a simulation."
    },
    "culture": {
     "vi": "Kéo co, treo đèn trang trí, đi trên dây, kéo xe sa lầy; robot và gimbal giữ thăng bằng.",
     "en": "Tug of war, hanging decorative lamps, tightrope walking, pulling a car out of the mud; robots and gimbals that keep their balance."
    }
   },
   "phieu": {
    "tomTat": [
     "The resultant force is the single force that has the same effect as all the forces acting on an object combined. Combination of forces replaces two or more forces with this resultant; it is found by vector addition.",
     "Two concurrent forces are combined with the parallelogram rule: draw both forces from the same point, complete the parallelogram, and the diagonal from the common point is the resultant.",
     "Resolution of forces is the reverse of combination: one force is replaced by two component forces (usually perpendicular) that together have the same effect. An object is in equilibrium when the resultant force acting on it is zero."
    ],
    "viDu": {
     "de": "A box on a horizontal table is pulled by two concurrent horizontal forces: F₁ = 30 N pointing East and F₂ = 40 N pointing North. Find the magnitude and direction of the resultant force.",
     "buoc": [
      "Step 1 – Identify the known quantities: F₁ = 30 N East, F₂ = 40 N North; the angle between forces is 90°. Draw a force diagram and complete the parallelogram (here a rectangle).",
      "Step 2 – Calculate the magnitude with Pythagoras' theorem: F = √(30² + 40²) = √2500 = 50 N.",
      "Step 3 – Calculate the direction: tan θ = 40/30 ≈ 1.33, so θ ≈ 53°. The resultant force is 50 N, acting 53° north of east."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two concurrent forces of 6 N and 8 N act on an object. Which value CANNOT be the magnitude of their resultant force?",
      "chon": [
       "2 N",
       "10 N",
       "14 N",
       "16 N"
      ],
      "dung": 3,
      "dap": "D. The resultant always lies between |F₁ − F₂| = 2 N and F₁ + F₂ = 14 N, so it cannot be 16 N (10 N is the case of perpendicular forces)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "concurrent forces",
        "các lực đồng quy"
       ],
       [
        "line of action",
        "giá của lực"
       ],
       [
        "component force",
        "lực thành phần"
       ],
       [
        "equilibrium",
        "trạng thái cân bằng"
       ]
      ],
      "dap": "1 – các lực đồng quy; 2 – giá của lực; 3 – lực thành phần; 4 – trạng thái cân bằng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: An object is in ______ when the resultant force acting on it is zero. Resolution of a force is the ______ of combination of forces.",
      "dap": "equilibrium; reverse."
     },
     {
      "loai": "dungSai",
      "de": "An object hangs in equilibrium from two strings that make different angles with the horizontal ceiling. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "Because the object is in equilibrium, the resultant force acting on it is zero.",
        "dung": true
       },
       {
        "en": "The tensions in the two strings are concurrent forces, and the weight is the resultant force.",
        "dung": false
       },
       {
        "en": "The tensions in the two strings must always be equal for the object to be in equilibrium.",
        "dung": false
       },
       {
        "en": "The horizontal components of the two tensions act in opposite directions.",
        "dung": true
       }
      ],
      "dap": "a True: ΣF⃗ = 0⃗. b False: the tensions are concurrent forces, but the weight is not their resultant; the weight balances the resultant of the two tensions (equal size, opposite direction). c False: with different angles the two tensions are usually different. d True: they cancel each other, so there is no horizontal resultant."
     },
     {
      "loai": "tinh",
      "de": "A box is pushed to the right with a force of 50 N while friction acts to the left with a force of 18 N. Calculate the resultant force and state its direction.",
      "dap": "The forces are along one line in opposite directions: F = 50 − 18 = 32 N, to the right (in the direction of the larger force)."
     },
     {
      "loai": "tinh",
      "de": "A block of mass 2.0 kg rests on a rough slope inclined at 25°. Take g = 9.8 m/s². Resolve its weight into components parallel and perpendicular to the slope.",
      "dap": "W = mg = 2.0 × 9.8 = 19.6 N. Parallel to the slope: W sin 25° = 19.6 × 0.423 ≈ 8.3 N (down the slope). Perpendicular to the slope: W cos 25° = 19.6 × 0.906 ≈ 17.8 N (into the slope)."
     },
     {
      "loai": "tinh",
      "de": "A lamp of weight 120 N hangs from two identical cables. Each cable makes an angle of 35° with the ceiling. Calculate the tension in each cable.",
      "dap": "The lamp is in equilibrium. The horizontal components cancel; the vertical components balance the weight: 2T sin 35° = 120 N, so T = 60/sin 35° = 60/0.574 ≈ 105 N."
     },
     {
      "loai": "giaiThich",
      "de": "A tightrope walker's cable sags slightly when the walker stands on it. Explain why the cable cannot remain perfectly horizontal.",
      "dap": "The walker's point on the cable is in equilibrium, so the tensions of the two halves of the cable must balance the walker's weight. Only the vertical components of the tensions can do this. If the cable were horizontal, the tensions would have no vertical components, so they could not balance the weight (it would need an infinite tension: T = W/(2 sin θ) with θ = 0). So the cable must sag a little; the smaller the sag, the larger the tension."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); tài liệu không có đáp án – đáp án ở đây do tổ tính và kiểm tra (8,28 N; 17,76 N; 104,6 N). Ý cuối của phần Summary trong tài liệu bị lặp và một câu bị cụt – đã gộp lại. Câu 1b là câu “bẫy”: trọng lực không phải hợp lực của hai lực căng mà cân bằng với hợp lực đó. Câu 4 hiểu là hai dây đối xứng (mỗi dây hợp với trần 35°). Thêm câu chọn đáp án, nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "F = F₁ + F₂",
     "F equals F one plus F two",
     "The resultant of two forces in the same direction."
    ],
    [
     "F = |F₁ − F₂|",
     "F equals the magnitude of F one minus F two",
     "The resultant of two forces in opposite directions; it acts in the direction of the larger force."
    ],
    [
     "F² = F₁² + F₂² + 2F₁F₂cos α",
     "F squared equals F one squared plus F two squared plus two F one F two cos alpha",
     "The parallelogram rule for two forces with an angle alpha between them."
    ],
    [
     "F = √(F₁² + F₂²)",
     "F equals the square root of F one squared plus F two squared",
     "The resultant of two perpendicular forces."
    ],
    [
     "Fₓ = F cos α; F_y = F sin α",
     "F x equals F cos alpha; F y equals F sine alpha",
     "The perpendicular components of a force at an angle alpha to the x-axis."
    ],
    [
     "ΣF⃗ = 0⃗",
     "the vector sum of the forces equals zero",
     "The condition for a particle to be in equilibrium."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Biểu diễn đúng lực bằng mũi tên theo tỉ xích; vẽ đúng hình bình hành lực.",
      "en": "Draws forces correctly as arrows to scale and draws the parallelogram of forces correctly."
     },
     {
      "vi": "Tính đúng hợp lực (cùng phương, vuông góc, góc bất kì) và các thành phần vuông góc, có đơn vị.",
      "en": "Calculates resultant forces (along one line, perpendicular, any angle) and perpendicular components correctly, with units."
     },
     {
      "vi": "Viết đúng phương trình cân bằng, giải thích được vì sao dây treo không thể nằm ngang.",
      "en": "Writes the balance equation correctly and explains why a hanging wire cannot be horizontal."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: resultant force, parallelogram rule, equilibrium, balanced forces, component force.",
      "en": "Uses the key words correctly: resultant force, parallelogram rule, equilibrium, balanced forces, component force."
     },
     {
      "vi": "Đọc đúng công thức (“F squared equals F one squared plus F two squared plus two F one F two cos alpha”), mô tả lực bằng độ lớn và hướng theo mẫu.",
      "en": "Reads the formulas correctly (“F squared equals F one squared plus F two squared plus two F one F two cos alpha”) and describes forces by magnitude and direction using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hai lực 3 N và 4 N vuông góc. Tính hợp lực và nói kết quả bằng một câu tiếng Anh.",
      "en": "Two perpendicular forces are 3 N and 4 N. Find the resultant and say the answer in one English sentence."
     },
     {
      "vi": "Khi nào một vật ở trạng thái cân bằng? Trả lời bằng tiếng Anh.",
      "en": "When is an object in equilibrium? Answer in English."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: resultant force, concurrent forces, component force.",
      "en": "Write the Vietnamese meaning of three words: resultant force, concurrent forces, component force."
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
     "vi": "Gợi tò mò; dự đoán lực tổng khi hai lực vuông góc.",
     "en": "Spark curiosity; predict the total when two forces are at right angles."
    },
    "noiDung": {
     "vi": "Video ba lực cân bằng; câu dự đoán.",
     "en": "Video of three balanced forces; prediction question."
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
     "vi": "Đọc F₃ cân bằng khi đổi góc α.",
     "en": "Read the balancing F₃ while changing α."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-tong-hop-luc; bảng số liệu.",
     "en": "Simulation vl10-tong-hop-luc; data table."
    },
    "sanPham": {
     "vi": "Bảng α, F₃.",
     "en": "A table of α and F₃."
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
     "vi": "Tính F theo công thức, so với F₃ đo được.",
     "en": "Work out F from the formula and compare with the measured F₃."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm SQRT, COS, RADIANS.",
     "en": "Spreadsheet, SQRT, COS and RADIANS functions."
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
     "vi": "Kiến thức: tổng hợp và phân tích lực, cân bằng lực",
     "en": "Explain: adding and resolving forces, balanced forces"
    },
    "slide": [
     10,
     10
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Phát biểu quy tắc hình bình hành, phân tích lực, điều kiện cân bằng song ngữ.",
     "en": "State the parallelogram rule, resolving forces and the equilibrium condition in both languages."
    },
    "noiDung": {
     "vi": "F⃗ = F⃗₁ + F⃗₂; |F₁ − F₂| ≤ F ≤ F₁ + F₂; cân bằng: hợp lực bằng 0.",
     "en": "F⃗ = F⃗₁ + F⃗₂; |F₁ − F₂| ≤ F ≤ F₁ + F₂; equilibrium: zero resultant."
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
     "vi": "Phản biện lời giải AI cộng độ lớn hai lực vuông góc.",
     "en": "Question an AI solution that adds the sizes of two perpendicular forces."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, F = 5 N.",
     "en": "The mistake named and F = 5 N."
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
     "vi": "Luyện tập, vận dụng vào kéo thuyền, dây phơi; củng cố từ vựng.",
     "en": "Practise and apply to towing and washing lines; review vocabulary."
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
    "vi": "Chương III. Động lực học",
    "en": "Chapter 3. Dynamics"
   },
   "tieu": {
    "vi": "Bài 13. Tổng hợp và phân tích lực. Cân bằng lực",
    "en": "Lesson 13. Adding and resolving forces. Balanced forces"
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
      "vi": "Ba lực kế kéo một vòng nhỏ đứng yên → đo hợp lực theo góc trên mô phỏng → tự kiểm chứng quy tắc hình bình hành → kiểm chứng, phản biện cùng AI",
      "en": "Three spring balances hold a ring still → measure the resultant against angle on the simulation → check the parallelogram rule yourself → check and question it with AI"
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
     "Good morning, class. Two people pull a box with 3 newtons and 4 newtons. Is the total pull always 7 newtons?",
     "Chào cả lớp. Hai người kéo cái hộp với lực 3 N và 4 N. Lực tổng có luôn là 7 N không?"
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
     "force (n)",
     "/fɔːs/",
     "lực"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-tong-hop-luc (F₁, F₂ 0,5–6 N, góc 0–180°; vẽ hình bình hành, lực kế F₃ cân bằng). Bài 1 tiết nên mỗi bước làm gọn. Bài cũ (vl10-bai13) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** tổng hợp lực, phân tích lực, điều kiện cân bằng của chất điểm.",
       "en": "**Recognise** adding forces, resolving forces and the condition for a point object to be in equilibrium."
      },
      {
       "vi": "**Đo hợp lực theo góc trên mô phỏng**, so với tính toán bằng bảng tính.",
       "en": "**Measure the resultant against angle on the simulation** and compare with a spreadsheet calculation."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** quy tắc hình bình hành và điều kiện cân bằng.",
       "en": "**State the parallelogram rule and the equilibrium condition in Vietnamese and in English**."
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
         "vi": "Xem ba lực cân bằng; dự đoán",
         "en": "Watch three balanced forces; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo hợp lực trên mô phỏng",
         "en": "Measure the resultant on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: F theo α",
         "en": "Spreadsheet: F against α"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Quy tắc hình bình hành song ngữ",
         "en": "The parallelogram rule in two languages"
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
         "vi": "Đề có lời giải trên trang, kéo thuyền, dây phơi",
         "en": "Practice test with solutions on the site, towing, washing lines"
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Vẽ sơ đồ lực, biểu diễn vectơ theo quy tắc hình bình hành bằng phần mềm vẽ hình hoặc mô phỏng.",
         "en": "Draw force diagrams and add vectors with the parallelogram rule in drawing or simulation software."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng kiểm chứng điều kiện cân bằng của chất điểm chịu nhiều lực.",
         "en": "Use simulation software to check the equilibrium condition of a particle acted on by several forces."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ sơ đồ phân tích lực và lời giải thích (ví dụ cách đẩy xe sa lầy) cho nhóm qua nền tảng số.",
         "en": "Share your force diagrams and explanations (for example, freeing a car from mud) with your group on a digital platform."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Dùng mô phỏng kiểm chứng ΣF⃗ = 0⃗; hiểu cách mô hình số xử lí đại lượng vectơ (theo các thành phần x, y).",
         "en": "Use simulations to check ΣF⃗ = 0⃗; understand how digital models handle vectors (as x and y components)."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Đề xuất thiết kế đơn giản cho hệ thống AI nhận biết mất cân bằng từ cảm biến lực, gia tốc.",
         "en": "Suggest a simple design for an AI system that detects loss of balance from force and acceleration sensors."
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
         "vi": "force (n)",
         "en": "force (n)"
        },
        {
         "vi": "/fɔːs/",
         "en": "/fɔːs/"
        },
        {
         "vi": "lực",
         "en": "lực"
        }
       ],
       [
        {
         "vi": "resultant force (n)",
         "en": "resultant force (n)"
        },
        {
         "vi": "/rɪˈzʌltənt fɔːs/",
         "en": "/rɪˈzʌltənt fɔːs/"
        },
        {
         "vi": "hợp lực",
         "en": "hợp lực"
        }
       ],
       [
        {
         "vi": "resolution of forces (n)",
         "en": "resolution of forces (n)"
        },
        {
         "vi": "/ˌrezəˈluːʃn əv ˈfɔːsɪz/",
         "en": "/ˌrezəˈluːʃn əv ˈfɔːsɪz/"
        },
        {
         "vi": "phân tích lực",
         "en": "phân tích lực"
        }
       ],
       [
        {
         "vi": "component force (n)",
         "en": "component force (n)"
        },
        {
         "vi": "/kəmˈpəʊnənt fɔːs/",
         "en": "/kəmˈpəʊnənt fɔːs/"
        },
        {
         "vi": "lực thành phần",
         "en": "lực thành phần"
        }
       ],
       [
        {
         "vi": "concurrent forces (n)",
         "en": "concurrent forces (n)"
        },
        {
         "vi": "/kənˈkʌrənt ˈfɔːsɪz/",
         "en": "/kənˈkʌrənt ˈfɔːsɪz/"
        },
        {
         "vi": "các lực đồng quy",
         "en": "các lực đồng quy"
        }
       ],
       [
        {
         "vi": "parallelogram rule (n)",
         "en": "parallelogram rule (n)"
        },
        {
         "vi": "/ˌpærəˈleləɡræm ruːl/",
         "en": "/ˌpærəˈleləɡræm ruːl/"
        },
        {
         "vi": "quy tắc hình bình hành",
         "en": "quy tắc hình bình hành"
        }
       ],
       [
        {
         "vi": "equilibrium (n)",
         "en": "equilibrium (n)"
        },
        {
         "vi": "/ˌiːkwɪˈlɪbriəm/",
         "en": "/ˌiːkwɪˈlɪbriəm/"
        },
        {
         "vi": "trạng thái cân bằng",
         "en": "trạng thái cân bằng"
        }
       ],
       [
        {
         "vi": "balanced forces (n)",
         "en": "balanced forces (n)"
        },
        {
         "vi": "/ˈbælənst ˈfɔːsɪz/",
         "en": "/ˈbælənst ˈfɔːsɪz/"
        },
        {
         "vi": "các lực cân bằng",
         "en": "các lực cân bằng"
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
     "force (n)",
     "/fɔːs/",
     "lực"
    ],
    [
     "resultant force (n)",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
    ],
    [
     "resolution of forces (n)",
     "/ˌrezəˈluːʃn əv ˈfɔːsɪz/",
     "phân tích lực"
    ],
    [
     "component force (n)",
     "/kəmˈpəʊnənt fɔːs/",
     "lực thành phần"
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
    "vi": "Thí nghiệm thật: ba lực cân bằng",
    "en": "Real experiment: forces in equilibrium"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm thật: các lực cân bằng",
       "en": "Real experiment: forces in equilibrium"
      },
      "yt": "xWc0kd-MLac",
      "nguon": "YouTube – kênh Mr Bdubs Math and Physics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Ba lực kéo một vòng nhỏ theo ba hướng khác nhau, vòng đứng yên ở giữa.",
        "en": "Three forces pull a small ring in three directions and the ring stays still in the middle."
       },
       {
        "vi": "Ghi số chỉ và góc giữa các lực.",
        "en": "Note the readings and the angles between the forces."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vòng đứng yên chứng tỏ",
       "en": "The ring staying still shows that"
      },
      "chon": [
       {
        "vi": "hợp lực của ba lực bằng 0.",
        "en": "the three forces add up to zero."
       },
       {
        "vi": "ba lực bằng nhau.",
        "en": "the three forces are equal."
       },
       {
        "vi": "không có lực nào.",
        "en": "there are no forces."
       },
       {
        "vi": "các lực cùng hướng.",
        "en": "the forces point the same way."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực thứ ba cân bằng với hợp lực của hai lực kia.",
       "en": "The third force balances the resultant of the other two."
      }
     }
    }
   ],
   "giang": [
    [
     "The ring does not move, so the forces are balanced.",
     "Vòng không chuyển động, nên các lực cân bằng."
    ]
   ],
   "meo": "Làm thật bằng ba sợi dây chun nối vào một vòng nhỏ."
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
      "vi": "Hai lực 3 N và 4 N vuông góc với nhau. Hợp lực bằng",
      "en": "Two forces of 3 N and 4 N at right angles. The resultant is"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 7 N.",
       "en": "A. 7 N."
      },
      {
       "vi": "B. 5 N.",
       "en": "B. 5 N."
      },
      {
       "vi": "C. 1 N.",
       "en": "C. 1 N."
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
    "vi": "Đo trên mô phỏng",
    "en": "Measure on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Tổng hợp lực (mô phỏng của Góc Lý Tin)",
       "en": "Adding forces (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-tong-hop-luc.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; F₁ = 3 N, F₂ = 4 N, α = 90° cho hợp lực 5 N",
      "ds": [
       {
        "vi": "Đặt F₁ = 3 N, F₂ = 4 N. Đổi α = 0°, 60°, 90°, 120°, 180°, ghi số chỉ lực kế F₃ cân bằng.",
        "en": "Set F₁ = 3 N, F₂ = 4 N. Try α = 0°, 60°, 90°, 120°, 180°; record the balancing reading F₃."
       },
       {
        "vi": "Bật vẽ hình bình hành: hợp lực nằm ở đâu?",
        "en": "Turn on the parallelogram: where is the resultant?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Record the balancing force for each angle.",
     "Ghi lực cân bằng ở mỗi góc."
    ]
   ],
   "lenh": [
    [
     "How does the resultant change as the angle grows?",
     "Hợp lực thay đổi thế nào khi góc tăng?"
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
        "vi": "α",
        "en": "α"
       },
       {
        "vi": "F₃ đo (N)",
        "en": "F₃ read (N)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0°",
         "en": "0°"
        },
        {
         "vi": "7",
         "en": "7"
        }
       ],
       [
        {
         "vi": "60°",
         "en": "60°"
        },
        {
         "vi": "6,08",
         "en": "6.08"
        }
       ],
       [
        {
         "vi": "90°",
         "en": "90°"
        },
        {
         "vi": "5",
         "en": "5"
        }
       ],
       [
        {
         "vi": "120°",
         "en": "120°"
        },
        {
         "vi": "3,61",
         "en": "3.61"
        }
       ],
       [
        {
         "vi": "180°",
         "en": "180°"
        },
        {
         "vi": "1",
         "en": "1"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The larger the angle, the smaller the resultant.",
     "Góc càng lớn, hợp lực càng nhỏ."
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
    "vi": "So với tính toán bằng bảng tính",
    "en": "Compare with a spreadsheet calculation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột F_tính = SQRT(3^2 + 4^2 + 2*3*4*COS(RADIANS(α))).",
       "en": "Column F_calc = SQRT(3^2 + 4^2 + 2*3*4*COS(RADIANS(α)))."
      },
      {
       "vi": "Cột sai lệch = F₃ − F_tính.",
       "en": "Column difference = F₃ − F_calc."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: sai lệch bằng 0 ở mọi góc; F nằm giữa 1 N và 7 N.",
      "en": "Sample result: zero difference at every angle; F lies between 1 N and 7 N."
     }
    }
   ],
   "giang": [
    [
     "The measurements agree with the formula.",
     "Số đo khớp với công thức."
    ]
   ],
   "meo": "Năng lực số: hàm SQRT, COS, RADIANS lồng nhau."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tổng hợp, phân tích và cân bằng lực",
    "en": "Adding, resolving and balancing forces"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Tổng hợp lực: thay các lực đồng quy bằng một lực có tác dụng giống hệt. Quy tắc hình bình hành: hợp lực là đường chéo của hình bình hành dựng trên hai lực.",
       "en": "Adding forces: replace concurrent forces with one force having the same effect. Parallelogram rule: the resultant is the diagonal of the parallelogram drawn on the two forces."
      },
      {
       "vi": "F = √(F₁² + F₂² + 2F₁F₂cosα); |F₁ − F₂| ≤ F ≤ F₁ + F₂.",
       "en": "F = √(F₁² + F₂² + 2F₁F₂cosα); |F₁ − F₂| ≤ F ≤ F₁ + F₂."
      },
      {
       "vi": "Phân tích lực là việc ngược lại: thay một lực bằng hai lực thành phần (thường theo hai phương vuông góc). Chất điểm cân bằng khi hợp lực bằng 0.",
       "en": "Resolving is the reverse: replace one force with two components (usually at right angles). A point object is in equilibrium when the resultant is zero."
      }
     ]
    }
   ],
   "giang": [
    [
     "The resultant is the diagonal of the parallelogram.",
     "Hợp lực là đường chéo hình bình hành."
    ]
   ],
   "lenh": [
    [
     "Resolve a force into two perpendicular components.",
     "Phân tích một lực thành hai thành phần vuông góc."
    ]
   ],
   "tu": [
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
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
      "vi": "Đề: hai lực 3 N và 4 N vuông góc. Tìm hợp lực. Chatbot: “F = F₁ + F₂ = 7 N.”",
      "en": "Problem: forces of 3 N and 4 N at right angles. Find the resultant. A chatbot: “F = F₁ + F₂ = 7 N.”"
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
        "vi": "Cộng độ lớn chỉ đúng khi hai lực cùng hướng; vuông góc thì F = √(3² + 4²) = 5 N.",
        "en": "Adding sizes only works when the forces point the same way; at right angles F = √(3² + 4²) = 5 N."
       },
       {
        "vi": "Phải trừ: 1 N.",
        "en": "It should subtract: 1 N."
       },
       {
        "vi": "Phải nhân: 12 N.",
        "en": "It should multiply: 12 N."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng ở α = 90° cho lực kế chỉ 5 N.",
       "en": "The simulation at α = 90° shows 5 N."
      }
     }
    }
   ],
   "giang": [
    [
     "Forces are vectors; direction matters.",
     "Lực là vectơ; hướng rất quan trọng."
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
       "vi": "Hai lực 6 N và 8 N. Hợp lực không thể bằng",
       "en": "Two forces of 6 N and 8 N. The resultant cannot be"
      },
      "chon": [
       {
        "vi": "15 N.",
        "en": "15 N."
       },
       {
        "vi": "2 N.",
        "en": "2 N."
       },
       {
        "vi": "10 N.",
        "en": "10 N."
       },
       {
        "vi": "14 N.",
        "en": "14 N."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hợp lực nằm trong khoảng 2 N đến 14 N.",
       "en": "The resultant lies between 2 N and 14 N."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 13 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 13 practice test with solutions on Góc Lý Tin."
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
    "vi": "Tổng hợp lực quanh ta",
    "en": "Adding forces around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hai người kéo thuyền từ hai bờ kênh: hợp lực hướng dọc kênh.",
       "en": "Two people tow a boat from both banks: the resultant points along the canal."
      },
      {
       "vi": "Dây phơi căng quá thẳng dễ đứt: góc giữa hai nửa dây gần 180° nên mỗi nửa phải chịu lực rất lớn.",
       "en": "A washing line pulled too straight snaps easily: the halves are nearly 180° apart, so each must pull very hard."
      },
      {
       "vi": "Kéo vali: lực kéo xiên được phân tích thành phần nâng và phần kéo ngang.",
       "en": "Pulling a suitcase: the slanted pull resolves into a lifting part and a forward part."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao võng mắc quá căng lại dễ tuột dây?",
      "en": "Discuss: why does a hammock tied too tight pull its ropes loose?"
     }
    }
   ],
   "giang": [
    [
     "A nearly straight rope needs a huge tension.",
     "Dây gần thẳng cần lực căng rất lớn."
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
        "force (n)",
        "lực"
       ],
       [
        "resultant force (n)",
        "hợp lực"
       ],
       [
        "resolution of forces (n)",
        "phân tích lực"
       ],
       [
        "component force (n)",
        "lực thành phần"
       ],
       [
        "concurrent forces (n)",
        "các lực đồng quy"
       ],
       [
        "parallelogram rule (n)",
        "quy tắc hình bình hành"
       ],
       [
        "equilibrium (n)",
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
       "vi": "Phát biểu quy tắc hình bình hành bằng tiếng Việt và tiếng Anh.",
       "en": "State the parallelogram rule in Vietnamese and in English."
      },
      {
       "vi": "Khi nào chất điểm cân bằng?",
       "en": "When is a point object in equilibrium?"
      },
      {
       "vi": "Hai lực 5 N và 12 N vuông góc. Tính hợp lực.",
       "en": "Forces of 5 N and 12 N at right angles. Find the resultant."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: F = 13 N.",
      "en": "Answer to question 3: F = 13 N."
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
      "vi": "Bài sau: định luật 1 Newton. Về nhà làm đề tự luyện Bài 13 trên Góc Lý Tin.",
      "en": "Next lesson: Newton's first law. At home, do the Lesson 13 practice test on Góc Lý Tin."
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
