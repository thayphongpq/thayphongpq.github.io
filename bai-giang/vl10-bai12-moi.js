/* Bài giảng song ngữ – Bài 12. Chuyển động ném – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai12.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: g = 9,8 m/s². Ném ngang h = 20 m, v₀ = 10 m/s: t = √(2h/g) ≈ 2,02 s; L = v₀t ≈ 20,2 m. Thả rơi cùng h: t ≈ 2,02 s. Ném xiên từ mặt đất v₀ = 10 m/s: α = 45° → t ≈ 1,44 s, L ≈ 10,2 m, H ≈ 2,55 m; α = 30° và 60° → L ≈ 8,84 m (bằng nhau). AI sai: t ném ngang = h/v₀ = 2 s nên L = 20 m (đúng số gần nhưng công thức sai; với h = 5 m, v₀ = 10 m/s AI cho 0,5 s, đúng là ≈ 1,01 s).
   Bài cũ vl10-bai12 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai12-moi",
 "tomTat": "../#/bai/bai-12-chuyen-dong-nem",
 "tieuDe": {
  "vi": "Bài 12. Chuyển động ném (khung Góc Lý Tin)",
  "en": "Lesson 12. Projectile motion (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 10 theo kế hoạch giáo dục · lớp học",
  "thietBi": {
   "gv": [
    {
     "vi": "Hai viên bi hoặc hai đồng xu, thước kẻ đặt mép bàn để gạt một viên bay ngang, một viên rơi.",
     "en": "Two marbles or coins and a ruler at the table edge to flick one sideways while the other drops."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – làm dự án “Ném xa nhất, cao nhất” (slide 23) và trình bày bằng tiếng Anh, hoặc dự án cuối chương của tài liệu (Project 2, có ôn chuyển động ném). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – do the project “The farthest and the highest throw” (slide 23) and present it in English, or the end-of-chapter project of the guide (Project 2, which reviews projectile motion). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 7, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "projectile motion",
     "am": "/prəˈdʒektaɪl ˈməʊʃn/",
     "nghia": "chuyển động ném",
     "cau": "Projectile motion is the motion of an object moving under gravity after being projected into the air."
    },
    {
     "tu": "horizontal projectile motion",
     "am": "/ˌhɒrɪˈzɒntl prəˈdʒektaɪl ˈməʊʃn/",
     "nghia": "chuyển động ném ngang",
     "cau": "In horizontal projectile motion, the object is projected with an initial velocity that is entirely horizontal."
    },
    {
     "tu": "oblique projectile motion",
     "am": "/əˈbliːk prəˈdʒektaɪl ˈməʊʃn/",
     "nghia": "chuyển động ném xiên",
     "cau": "In oblique projectile motion, the object is projected with an initial velocity at an angle to the horizontal."
    },
    {
     "tu": "parabola (parabolic path)",
     "am": "/pəˈræbələ/ · /ˌpærəˈbɒlɪk pɑːθ/",
     "nghia": "đường parabol",
     "cau": "The ball follows a parabolic path after it is projected into the air."
    },
    {
     "tu": "trajectory",
     "am": "/trəˈdʒektəri/",
     "nghia": "quỹ đạo",
     "cau": "The trajectory of a projectile is a parabolic path when air resistance is negligible."
    },
    {
     "tu": "time of flight",
     "am": "/taɪm əv flaɪt/",
     "nghia": "thời gian bay",
     "cau": "The projectile remains in the air for its time of flight."
    },
    {
     "tu": "maximum height",
     "am": "/ˈmæksɪməm haɪt/",
     "nghia": "độ cao cực đại",
     "cau": "The projectile reaches its maximum height when the vertical component of its velocity becomes zero."
    },
    {
     "tu": "range (horizontal range)",
     "am": "/reɪndʒ/ · /ˌhɒrɪˈzɒntl reɪndʒ/",
     "nghia": "tầm xa (tầm xa theo phương ngang)",
     "cau": "The horizontal range of a projectile depends on its initial speed and angle of projection."
    },
    {
     "tu": "angle of projection",
     "am": "/ˈæŋɡl əv prəˈdʒekʃn/",
     "nghia": "góc ném",
     "cau": "The angle of projection is measured between the initial velocity and the horizontal."
    },
    {
     "tu": "initial speed (speed of projection)",
     "am": "/ɪˈnɪʃl spiːd/",
     "nghia": "tốc độ ban đầu (tốc độ ném)",
     "cau": "Increasing the initial speed, for a fixed angle, increases both the time of flight and the range."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả hai chuyển động thành phần",
       "en": "Describing the two component motions"
      },
      "mau": [
       "Horizontally, the object moves with constant velocity.",
       "Vertically, the object is in free fall."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The time of flight is … seconds.",
       "The horizontal range of the stone is … metres."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích sự phụ thuộc",
       "en": "Explaining what a quantity depends on"
      },
      "mau": [
       "The time of flight depends only on the height, not on the initial speed.",
       "The range depends on the initial speed and the angle of projection."
      ]
     },
     {
      "chucNang": {
       "vi": "Dự đoán, so sánh",
       "en": "Predicting and comparing"
      },
      "mau": [
       "I predict that both balls land at the same time because they fall from the same height.",
       "A 45° angle gives a longer range than a 30° angle."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi nêu dự đoán nhảy xa, báo cáo bảng Ox – Oy, trình bày lời giải, nhận xét câu trả lời của AI và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they give their long-jump predictions, report the Ox–Oy table, present solutions, comment on the AI's answer and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Ném ngang: t = √(2H/g), L = v₀√(2H/g); ném xiên: v₀ₓ = v₀cos α, v₀ᵧ = v₀sin α, H = v₀²sin²α/(2g), L = v₀²sin 2α/g; 45° cho tầm xa lớn nhất.",
     "en": "Horizontal projection: t = √(2H/g), L = v₀√(2H/g); oblique projection: v₀ₓ = v₀cos α, v₀ᵧ = v₀sin α, H = v₀²sin²α/(2g), L = v₀²sin 2α/g; 45° gives the longest range."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả hai chuyển động thành phần, nêu kết quả có đơn vị, giải thích tầm xa phụ thuộc vào gì.",
     "en": "Use the key words and the sentence frames in b) to describe the two component motions, give results with units and explain what the range depends on."
    },
    "cognition": {
     "vi": "Phân tích chuyển động phức tạp thành hai chuyển động đơn giản, thiết kế thí nghiệm kiểm tra kết luận, tính toán, kiểm chứng câu trả lời của AI.",
     "en": "Split a complex motion into two simple motions, design a test of the conclusions, calculate and check an AI answer."
    },
    "culture": {
     "vi": "Thể thao (nhảy xa, ném tạ, bóng rổ, cầu mây); thả hàng cứu trợ vùng lũ, vòi chữa cháy.",
     "en": "Sport (long jump, shot put, basketball, sepak takraw); dropping aid to flooded areas, fire hoses."
    }
   },
   "phieu": {
    "tomTat": [
     "Horizontal projectile motion: the vertical component is free fall (initial vertical velocity = 0), while the horizontal component moves with constant velocity v₀. Time of flight t = √(2H/g); range L = v₀t.",
     "Oblique projectile motion: v₀ₓ = v₀cos α (constant) and v₀ᵧ = v₀sin α; vertically the object slows down, stops for a moment at the maximum height, then falls.",
     "Maximum height H = v₀²sin²α/(2g); range (landing at the launch height) L = v₀²sin 2α/g, largest when the angle of projection is 45°."
    ],
    "viDu": {
     "de": "A stone is projected horizontally from the edge of a cliff with an initial speed of 12 m/s. The cliff is 40 m above sea level. Ignore air resistance and take g = 9.8 m/s². (a) Calculate the time of flight of the stone. (b) Calculate the horizontal range of the stone.",
     "buoc": [
      "Step 1 – Identify the known values: v₀ = 12 m/s, H = 40 m, g = 9.8 m/s².",
      "Step 2 – Write the formulas: the vertical motion is free fall, so t = √(2H/g); the horizontal velocity is constant, so L = v₀t.",
      "Step 3 – Substitute and conclude: (a) t = √(2 × 40/9.8) = √8.16 ≈ 2.86 s. (b) L = 12 × 2.86 ≈ 34.3 m. The stone lands about 34.3 m from the foot of the cliff."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two balls are thrown horizontally from the same height at the same time, one faster than the other. Which ball lands first (ignoring air resistance)?",
      "chon": [
       "The faster ball.",
       "The slower ball.",
       "They land at the same time.",
       "It depends on their mass."
      ],
      "dung": 2,
      "dap": "C. The time of flight t = √(2H/g) depends only on the height, not on the horizontal speed or the mass."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "trajectory",
        "quỹ đạo"
       ],
       [
        "time of flight",
        "thời gian bay"
       ],
       [
        "angle of projection",
        "góc ném"
       ],
       [
        "maximum height",
        "độ cao cực đại"
       ]
      ],
      "dap": "1 – quỹ đạo; 2 – thời gian bay; 3 – góc ném; 4 – độ cao cực đại."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: At the maximum height of an oblique projectile, the ______ component of the velocity is zero. For the same initial speed, the range is largest when the angle of projection is ______.",
      "dap": "vertical; 45°."
     },
     {
      "loai": "dungSai",
      "de": "A ball is launched obliquely at an initial speed of 20 m/s at an angle of 45° above the horizontal. Air resistance is negligible.",
      "y": [
       {
        "en": "At the highest point of the trajectory, the ball's vertical component of velocity is zero.",
        "dung": true
       },
       {
        "en": "At the highest point of the trajectory, the ball's velocity is exactly zero.",
        "dung": false
       },
       {
        "en": "For the same initial speed, the horizontal range is greater when the launch angle is 45° than when it is 20° or 70°.",
        "dung": true
       },
       {
        "en": "Increasing the horizontal component of the initial velocity increases the time of flight.",
        "dung": false
       }
      ],
      "dap": "a True: v_y = 0 at the top. b False: v = v₀cos 45° ≈ 14.1 m/s at the top. c True: sin 90° = 1 is larger than sin 40° = sin 140° ≈ 0.64. d False: the time of flight depends only on the vertical component, T = 2v₀sin α/g."
     },
     {
      "loai": "tinh",
      "de": "An aircraft is flying horizontally at an altitude of 490 m with a speed of 100 m/s when it releases a relief package. Ignore air resistance and take g = 9.8 m/s². (a) Calculate the time taken for the package to reach the ground. (b) Calculate the horizontal range of the package. (c) Calculate the speed of the package when it reaches the ground.",
      "dap": "(a) t = √(2H/g) = √(2 × 490/9.8) = √100 = 10 s. (b) L = v₀t = 100 × 10 = 1 000 m. (c) vₓ = 100 m/s, v_y = gt = 98 m/s, v = √(100² + 98²) ≈ 140 m/s."
     },
     {
      "loai": "tinh",
      "de": "A long jumper takes off with an initial speed of 7.5 m/s at an angle of 30° above the horizontal. Ignore air resistance, assume that the landing point is at the same level as the take-off point and take g = 9.8 m/s². (a) Calculate the horizontal and vertical components of the initial velocity. (b) Calculate the maximum height H reached by the jumper. (c) Calculate the horizontal range L of the jump.",
      "dap": "(a) v₀ₓ = 7.5 cos 30° ≈ 6.50 m/s; v₀ᵧ = 7.5 sin 30° = 3.75 m/s. (b) H = v₀ᵧ²/(2g) = 3.75²/19.6 ≈ 0.72 m. (c) L = v₀²sin 60°/g = 56.25 × 0.866/9.8 ≈ 4.97 m."
     },
     {
      "loai": "giaiThich",
      "de": "A firefighter needs to direct a jet of water to reach a window that is both high above the ground and some distance away. Explain which two quantities the firefighter can adjust to change the path of the water. Explain why increasing the water pressure alone may not always be the best way to reach the window.",
      "dap": "The firefighter can change the angle of projection (the angle of the nozzle) and the initial speed of the water (by changing the pressure). Both decide the shape of the parabola. With more pressure but the same angle, the jet goes higher and farther at the same time, so it may pass above or beyond the window; the angle must also be chosen so that the parabola passes through the window."
     },
     {
      "loai": "giaiThich",
      "de": "In basketball, a player can score with different combinations of launch angle and initial speed. Using the concept of projectile motion, explain why a shot launched at a steeper angle (for example 50°) with a lower initial speed can reach the same horizontal distance as a shot launched at a flatter angle (for example 30°) with a higher initial speed. Then explain one practical advantage of the steeper shot when the ball must pass through a hoop rather than hit a flat target.",
      "dap": "The range depends on both v₀ and the angle: L = v₀²sin 2α/g (taking the hoop at the release height). sin 100° ≈ 0.98 is larger than sin 60° ≈ 0.87, so for the same L the 50° shot needs a smaller v₀ (about 6% smaller). The steeper shot comes down more steeply, so the opening of the hoop looks wider to the ball and small errors in speed or angle still let it go in."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 7, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); câu bóng rổ đã thêm góc cụ thể (50° và 30°) vì nhận định “góc dốc hơn cần tốc độ nhỏ hơn” chỉ đúng khi góc dốc gần 45° hơn góc thoải; thêm câu nối cột và điền khuyết. Câu máy bay thả hàng trùng bài tập slide 18 – có thể dùng để học sinh tự kiểm tra."
   },
   "docCongThuc": [
    [
     "t = √(2H/g)",
     "t equals the square root of two H over g",
     "The time of flight of a horizontal projectile depends only on the height."
    ],
    [
     "L = v₀·√(2H/g)",
     "L equals v nought times the square root of two H over g",
     "The range equals the initial speed times the time of flight."
    ],
    [
     "v₀ₓ = v₀cos α; v₀ᵧ = v₀sin α",
     "v nought x equals v nought cos alpha; v nought y equals v nought sine alpha",
     "The horizontal and vertical components of the initial velocity."
    ],
    [
     "H = v₀²sin²α/(2g)",
     "H equals v nought squared sine squared alpha over two g",
     "The maximum height of an oblique projectile."
    ],
    [
     "L = v₀²sin 2α/g",
     "L equals v nought squared sine two alpha over g",
     "The range when the launch and landing points are at the same height; it is largest at forty-five degrees."
    ],
    [
     "v = √(v₀² + 2gH)",
     "v equals the square root of v nought squared plus two g H",
     "The landing speed of a horizontal projectile."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân tích đúng hai chuyển động thành phần (thẳng đều theo Ox, rơi tự do hoặc ném lên theo Oy).",
      "en": "Splits the motion correctly into two components (uniform along Ox, free fall or a vertical throw along Oy)."
     },
     {
      "vi": "Tính đúng thời gian bay, tầm xa, độ cao cực đại, có đơn vị.",
      "en": "Calculates the time of flight, the range and the maximum height correctly, with units."
     },
     {
      "vi": "Giải thích được thời gian bay không phụ thuộc v₀ (ném ngang) và góc 45° cho tầm xa lớn nhất.",
      "en": "Explains why the time of flight does not depend on v₀ (horizontal projection) and why 45° gives the longest range."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: projectile motion, trajectory, time of flight, range, angle of projection.",
      "en": "Uses the key words correctly: projectile motion, trajectory, time of flight, range, angle of projection."
     },
     {
      "vi": "Đọc đúng công thức (“t equals the square root of two H over g”), nói được câu giải thích theo mẫu.",
      "en": "Reads the formulas correctly (“t equals the square root of two H over g”) and gives an explanation using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức thời gian bay và tầm xa của vật ném ngang, đọc bằng tiếng Anh.",
      "en": "Write the formulas for the time of flight and the range of a horizontal projectile, and say them in English."
     },
     {
      "vi": "Hai bi ném ngang cùng độ cao với tốc độ khác nhau. Bi nào chạm đất trước? Vì sao?",
      "en": "Two balls are thrown horizontally from the same height at different speeds. Which one lands first? Why?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: trajectory, time of flight, angle of projection.",
      "en": "Write the Vietnamese meaning of three words: trajectory, time of flight, angle of projection."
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
     "vi": "Gợi tò mò; dự đoán viên nào chạm đất trước.",
     "en": "Spark curiosity; predict which ball lands first."
    },
    "noiDung": {
     "vi": "Video bộ thí nghiệm thả rơi – ném ngang; câu dự đoán.",
     "en": "Video of the drop-and-project apparatus; prediction question."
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
     "vi": "Đo t, L, H khi đổi v₀, h, α.",
     "en": "Measure t, L, H while changing v₀, h, α."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-chuyen-dong-nem; bảng số liệu.",
     "en": "Simulation vl10-chuyen-dong-nem; data table."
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
     "vi": "Vẽ L theo α, tìm góc cho tầm xa lớn nhất; so số đo với công thức.",
     "en": "Plot L against α, find the angle for the longest range; compare readings with formulas."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm SIN, RADIANS.",
     "en": "Spreadsheet, SIN and RADIANS functions."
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
     "vi": "Kiến thức: chuyển động ném ngang và ném xiên",
     "en": "Explain: horizontal and oblique projectile motion"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu cách tách hai phương, công thức ném ngang, ném xiên song ngữ; giải ví dụ.",
     "en": "State how to split the motion and the formulas in both languages; solve an example."
    },
    "noiDung": {
     "vi": "t = √(2h/g), L = v₀t; ném xiên: t = 2v₀sinα/g, H = v₀²sin²α/(2g), L = v₀²sin2α/g.",
     "en": "t = √(2h/g), L = v₀t; oblique: t = 2v₀sinα/g, H = v₀²sin²α/(2g), L = v₀²sin2α/g."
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
     "vi": "Phản biện lời giải AI tính sai thời gian ném ngang.",
     "en": "Question an AI solution that gets the horizontal flight time wrong."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, t ≈ 1,01 s.",
     "en": "The mistake named and t ≈ 1.01 s."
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
     "vi": "Luyện tập, vận dụng vào bóng đá, bóng rổ; củng cố từ vựng.",
     "en": "Practise and apply to football and basketball; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ thể thao, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, sports examples, card game, exit ticket."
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
    "vi": "Chương II. Động học",
    "en": "Chapter 2. Kinematics"
   },
   "tieu": {
    "vi": "Bài 12. Chuyển động ném",
    "en": "Lesson 12. Projectile motion"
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
      "vi": "Hai viên bi rơi và ném ngang cùng lúc → đo thời gian bay, tầm xa trên mô phỏng → tự tách chuyển động thành hai phương → kiểm chứng, phản biện cùng AI",
      "en": "Two balls dropped and projected together → measure flight time and range on the simulation → split the motion into two directions yourself → check and question it with AI"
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
     "Good morning, class. If you drop one ball and throw another sideways at the same moment, which lands first?",
     "Chào cả lớp. Thả một viên bi và ném ngang một viên khác cùng lúc, viên nào chạm đất trước?"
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
     "projectile motion",
     "/prəˈdʒektaɪl ˈməʊʃn/",
     "chuyển động ném"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-chuyen-dong-nem (g = 9,8 m/s², bỏ qua sức cản; α 0–90°, v₀ 1–20 m/s, h 0–20 m; hiện t, L, H). Bài cũ (vl10-bai12) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** chuyển động ném ngang, ném xiên và quỹ đạo parabol.",
       "en": "**Recognise** horizontal and oblique projectile motion and the parabolic path."
      },
      {
       "vi": "**Đo thời gian bay, tầm xa, độ cao cực đại trên mô phỏng**, xử lí bằng bảng tính.",
       "en": "**Measure flight time, range and maximum height on the simulation** and analyse them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** cách tách chuyển động ném thành hai phương và các công thức t, L, H.",
       "en": "**Explain in Vietnamese and in English** how to split projectile motion into two directions and the formulas for t, L and H."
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
         "vi": "Xem hai viên bi; dự đoán",
         "en": "Watch two balls; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo t, L, H trên mô phỏng",
         "en": "Measure t, L, H on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: L theo α",
         "en": "Spreadsheet: L against α"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Ném ngang, ném xiên song ngữ",
         "en": "Horizontal and oblique projection in two languages"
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
         "vi": "Đề có lời giải trên trang, bóng đá, bóng rổ",
         "en": "Practice test with solutions on the site, football, basketball"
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc thông tin, hình ảnh, video về ném tạ, ném lao, bóng rổ.",
         "en": "Search and filter information, pictures and videos about the shot put, the javelin and basketball."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo slide, poster điện tử trình bày kết quả nghiên cứu điều kiện ném xa nhất, cao nhất.",
         "en": "Make slides or a digital poster to show your results on how to throw farthest or highest."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Dùng phần mềm phân tích video (Coach, Analise…) đưa dữ liệu từ video vào mô hình toán học để xác định quỹ đạo.",
         "en": "Use video analysis software (Coach, Analise…) to put data from a video into a mathematical model of the trajectory."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Dùng phần mềm tự động theo dõi (tracking) vật và tích hợp dữ liệu vào mô hình toán học.",
         "en": "Use software that tracks the object automatically and puts the data into a mathematical model."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Phân tích cách công cụ AI giúp con người chọn góc ném, vận tốc đầu tối ưu trong thể thao, kĩ thuật.",
         "en": "Analyse how AI tools help people choose the best launch angle and initial speed in sport and technology."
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
         "vi": "projectile motion",
         "en": "projectile motion"
        },
        {
         "vi": "/prəˈdʒektaɪl ˈməʊʃn/",
         "en": "/prəˈdʒektaɪl ˈməʊʃn/"
        },
        {
         "vi": "chuyển động ném",
         "en": "chuyển động ném"
        }
       ],
       [
        {
         "vi": "horizontal projectile motion",
         "en": "horizontal projectile motion"
        },
        {
         "vi": "/ˌhɒrɪˈzɒntl prəˈdʒektaɪl ˈməʊʃn/",
         "en": "/ˌhɒrɪˈzɒntl prəˈdʒektaɪl ˈməʊʃn/"
        },
        {
         "vi": "chuyển động ném ngang",
         "en": "chuyển động ném ngang"
        }
       ],
       [
        {
         "vi": "oblique projectile motion",
         "en": "oblique projectile motion"
        },
        {
         "vi": "/əˈbliːk prəˈdʒektaɪl ˈməʊʃn/",
         "en": "/əˈbliːk prəˈdʒektaɪl ˈməʊʃn/"
        },
        {
         "vi": "chuyển động ném xiên",
         "en": "chuyển động ném xiên"
        }
       ],
       [
        {
         "vi": "parabola (parabolic path)",
         "en": "parabola (parabolic path)"
        },
        {
         "vi": "/pəˈræbələ/ · /ˌpærəˈbɒlɪk pɑːθ/",
         "en": "/pəˈræbələ/ · /ˌpærəˈbɒlɪk pɑːθ/"
        },
        {
         "vi": "đường parabol",
         "en": "đường parabol"
        }
       ],
       [
        {
         "vi": "trajectory",
         "en": "trajectory"
        },
        {
         "vi": "/trəˈdʒektəri/",
         "en": "/trəˈdʒektəri/"
        },
        {
         "vi": "quỹ đạo",
         "en": "quỹ đạo"
        }
       ],
       [
        {
         "vi": "time of flight",
         "en": "time of flight"
        },
        {
         "vi": "/taɪm əv flaɪt/",
         "en": "/taɪm əv flaɪt/"
        },
        {
         "vi": "thời gian bay",
         "en": "thời gian bay"
        }
       ],
       [
        {
         "vi": "maximum height",
         "en": "maximum height"
        },
        {
         "vi": "/ˈmæksɪməm haɪt/",
         "en": "/ˈmæksɪməm haɪt/"
        },
        {
         "vi": "độ cao cực đại",
         "en": "độ cao cực đại"
        }
       ],
       [
        {
         "vi": "range (horizontal range)",
         "en": "range (horizontal range)"
        },
        {
         "vi": "/reɪndʒ/ · /ˌhɒrɪˈzɒntl reɪndʒ/",
         "en": "/reɪndʒ/ · /ˌhɒrɪˈzɒntl reɪndʒ/"
        },
        {
         "vi": "tầm xa (tầm xa theo phương ngang)",
         "en": "tầm xa (tầm xa theo phương ngang)"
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
     "projectile motion",
     "/prəˈdʒektaɪl ˈməʊʃn/",
     "chuyển động ném"
    ],
    [
     "horizontal projectile motion",
     "/ˌhɒrɪˈzɒntl prəˈdʒektaɪl ˈməʊʃn/",
     "chuyển động ném ngang"
    ],
    [
     "oblique projectile motion",
     "/əˈbliːk prəˈdʒektaɪl ˈməʊʃn/",
     "chuyển động ném xiên"
    ],
    [
     "parabola (parabolic path)",
     "/pəˈræbələ/ · /ˌpærəˈbɒlɪk pɑːθ/",
     "đường parabol"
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
    "vi": "Thí nghiệm thật: thả rơi và ném ngang",
    "en": "Real experiment: drop and project"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Bộ thí nghiệm thả rơi – ném ngang hai viên bi",
       "en": "The falling bodies apparatus: drop one ball, project the other"
      },
      "yt": "FHTcCT2b7Ko",
      "nguon": "YouTube · lscphysics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một lò xo bật cùng lúc: một viên bi rơi thẳng, viên kia bay ngang.",
        "en": "One spring release: one ball drops straight down, the other flies sideways."
       },
       {
        "vi": "Nghe tiếng hai viên chạm sàn.",
        "en": "Listen to the two balls hit the floor."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai viên chạm sàn cùng lúc vì",
       "en": "The two balls land together because"
      },
      "chon": [
       {
        "vi": "chuyển động theo phương thẳng đứng của chúng giống nhau.",
        "en": "their vertical motion is the same."
       },
       {
        "vi": "viên bay ngang nhẹ hơn.",
        "en": "the projected ball is lighter."
       },
       {
        "vi": "không có trọng lực.",
        "en": "there is no gravity."
       },
       {
        "vi": "viên bay ngang nhanh hơn.",
        "en": "the projected ball is faster."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vận tốc ngang không ảnh hưởng tới chuyển động rơi theo phương thẳng đứng.",
       "en": "Horizontal speed does not change the vertical fall."
      }
     }
    }
   ],
   "giang": [
    [
     "Listen carefully. Do you hear one click or two?",
     "Nghe kĩ. Em nghe một tiếng hay hai tiếng?"
    ]
   ],
   "meo": "Làm thật: gạt một đồng xu bay ngang khỏi mép bàn, đồng kia rơi thẳng, nghe tiếng chạm."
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
      "vi": "Ném bóng từ mặt đất với cùng tốc độ, góc nào cho tầm xa lớn nhất?",
      "en": "Throwing from the ground at the same speed, which angle gives the longest range?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 30°.",
       "en": "A. 30°."
      },
      {
       "vi": "B. 45°.",
       "en": "B. 45°."
      },
      {
       "vi": "C. 60°.",
       "en": "C. 60°."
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
   "meo": "Đáp án B (khi bỏ qua sức cản)."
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
       "vi": "Chuyển động ném (mô phỏng của Góc Lý Tin)",
       "en": "Projectile motion (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-chuyen-dong-nem.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; g = 9,8 m/s²: h = 20 m, v₀ = 10 m/s, α = 0° cho t ≈ 2,02 s, L ≈ 20,2 m",
      "ds": [
       {
        "vi": "Ném ngang: α = 0°, h = 20 m. Đổi v₀ = 5; 10; 15 m/s, ghi t và L.",
        "en": "Horizontal: α = 0°, h = 20 m. Try v₀ = 5, 10, 15 m/s; record t and L."
       },
       {
        "vi": "Đặt v₀ nhỏ nhất: t có thay đổi không?",
        "en": "Set v₀ to its smallest: does t change?"
       },
       {
        "vi": "Ném xiên: h = 0, v₀ = 10 m/s. Đổi α = 15°, 30°, 45°, 60°, 75°, ghi t, L, H.",
        "en": "Oblique: h = 0, v₀ = 10 m/s. Try α = 15°, 30°, 45°, 60°, 75°; record t, L, H."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change only one quantity at a time.",
     "Mỗi lần chỉ đổi một đại lượng."
    ]
   ],
   "lenh": [
    [
     "Record the time of flight and the range.",
     "Ghi thời gian bay và tầm xa."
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
        "vi": "Trường hợp",
        "en": "Case"
       },
       {
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "L (m)",
        "en": "L (m)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ném ngang h = 20 m, v₀ = 5 m/s",
         "en": "Horizontal h = 20 m, v₀ = 5 m/s"
        },
        {
         "vi": "2,02",
         "en": "2.02"
        },
        {
         "vi": "10,1",
         "en": "10.1"
        }
       ],
       [
        {
         "vi": "Ném ngang h = 20 m, v₀ = 10 m/s",
         "en": "Horizontal h = 20 m, v₀ = 10 m/s"
        },
        {
         "vi": "2,02",
         "en": "2.02"
        },
        {
         "vi": "20,2",
         "en": "20.2"
        }
       ],
       [
        {
         "vi": "Ném xiên v₀ = 10 m/s, α = 30°",
         "en": "Oblique v₀ = 10 m/s, α = 30°"
        },
        {
         "vi": "1,02",
         "en": "1.02"
        },
        {
         "vi": "8,84",
         "en": "8.84"
        }
       ],
       [
        {
         "vi": "Ném xiên v₀ = 10 m/s, α = 45°",
         "en": "Oblique v₀ = 10 m/s, α = 45°"
        },
        {
         "vi": "1,44",
         "en": "1.44"
        },
        {
         "vi": "10,2",
         "en": "10.2"
        }
       ],
       [
        {
         "vi": "Ném xiên v₀ = 10 m/s, α = 60°",
         "en": "Oblique v₀ = 10 m/s, α = 60°"
        },
        {
         "vi": "1,77",
         "en": "1.77"
        },
        {
         "vi": "8,84",
         "en": "8.84"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The time of flight does not depend on the horizontal speed.",
     "Thời gian bay không phụ thuộc vận tốc ngang."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng; 30° và 60° cho cùng tầm xa."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tầm xa theo góc ném bằng bảng tính",
    "en": "Range against angle in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột α từ 0 đến 90°, bước 5°. Cột L = 10^2*SIN(2*RADIANS(α))/9,8.",
       "en": "Column α from 0 to 90° in steps of 5°. Column L = 10^2*SIN(2*RADIANS(α))/9.8."
      },
      {
       "vi": "Vẽ đồ thị L theo α, chấm thêm số đo của nhóm.",
       "en": "Plot L against α and add your readings."
      },
      {
       "vi": "Đọc góc cho L lớn nhất và các cặp góc cho cùng L.",
       "en": "Read the angle for the largest L and the pairs of angles with the same L."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: L lớn nhất ≈ 10,2 m ở 45°; hai góc phụ nhau (30° và 60°) cho cùng tầm xa.",
      "en": "Sample result: the largest L ≈ 10.2 m at 45°; complementary angles (30° and 60°) give the same range."
     }
    }
   ],
   "giang": [
    [
     "Complementary angles give the same range.",
     "Hai góc phụ nhau cho cùng tầm xa."
    ]
   ],
   "meo": "Năng lực số: hàm SIN, RADIANS, vẽ đồ thị, tìm cực đại."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tách chuyển động ném thành hai phương",
    "en": "Splitting projectile motion into two directions"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Theo phương ngang: chuyển động thẳng đều với vₓ = v₀cosα. Theo phương thẳng đứng: chuyển động biến đổi đều với gia tốc g.",
       "en": "Horizontally: uniform motion with vₓ = v₀cosα. Vertically: uniformly accelerated motion with acceleration g."
      },
      {
       "vi": "Ném ngang từ độ cao h: t = √(2h/g); L = v₀·√(2h/g). Quỹ đạo là nhánh parabol.",
       "en": "Horizontal projection from height h: t = √(2h/g); L = v₀·√(2h/g). The path is half a parabola."
      },
      {
       "vi": "Ném xiên từ mặt đất: t = 2v₀sinα/g; H = v₀²sin²α/(2g); L = v₀²sin2α/g, lớn nhất khi α = 45°.",
       "en": "Oblique from the ground: t = 2v₀sinα/g; H = v₀²sin²α/(2g); L = v₀²sin2α/g, largest at α = 45°."
      }
     ]
    }
   ],
   "giang": [
    [
     "Treat the horizontal and vertical motions separately.",
     "Xét riêng chuyển động ngang và thẳng đứng."
    ]
   ],
   "lenh": [
    [
     "Explain why both balls land together.",
     "Giải thích vì sao hai viên chạm đất cùng lúc."
    ]
   ],
   "tu": [
    [
     "range",
     "/reɪndʒ/",
     "tầm xa"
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
      "vi": "Một hòn đá được ném ngang từ độ cao 45 m với v₀ = 8 m/s. Lấy g = 10 m/s². Tìm thời gian rơi và tầm xa.",
      "en": "A stone is thrown horizontally from 45 m at v₀ = 8 m/s. Take g = 10 m/s². Find the time of fall and the range."
     }
    },
    {
     "ds": [
      {
       "vi": "t = √(2h/g) = √(2·45/10) = 3 s.",
       "en": "t = √(2h/g) = √(2·45/10) = 3 s."
      },
      {
       "vi": "L = v₀t = 8·3 = 24 m.",
       "en": "L = v₀t = 8·3 = 24 m."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "First find the time from the height.",
     "Tìm thời gian từ độ cao trước."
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
      "vi": "Đề: ném ngang từ độ cao 5 m với v₀ = 10 m/s (g = 9,8 m/s²). Tìm thời gian bay. Chatbot: “t = h/v₀ = 5/10 = 0,5 s.”",
      "en": "Problem: thrown horizontally from 5 m at v₀ = 10 m/s (g = 9.8 m/s²). Find the time of flight. A chatbot: “t = h/v₀ = 5/10 = 0.5 s.”"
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
        "vi": "Dùng vận tốc ngang để tính thời gian rơi; đúng là t = √(2h/g) ≈ 1,01 s.",
        "en": "It used the horizontal speed to find the fall time; it should be t = √(2h/g) ≈ 1.01 s."
       },
       {
        "vi": "Sai đơn vị.",
        "en": "Wrong units."
       },
       {
        "vi": "Phải cộng thêm v₀.",
        "en": "It should add v₀."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đặt h = 5 m, v₀ = 10 m/s, α = 0° trên mô phỏng: t ≈ 1,01 s và không đổi khi đổi v₀.",
       "en": "Set h = 5 m, v₀ = 10 m/s, α = 0° on the simulation: t ≈ 1.01 s and stays the same when v₀ changes."
      }
     }
    }
   ],
   "giang": [
    [
     "The fall time depends only on the height.",
     "Thời gian rơi chỉ phụ thuộc độ cao."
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
       "vi": "Ném xiên từ mặt đất với v₀ = 20 m/s, α = 30°, g = 10 m/s². Độ cao cực đại là",
       "en": "Thrown from the ground at v₀ = 20 m/s, α = 30°, g = 10 m/s². The maximum height is"
      },
      "chon": [
       {
        "vi": "5 m.",
        "en": "5 m."
       },
       {
        "vi": "10 m.",
        "en": "10 m."
       },
       {
        "vi": "20 m.",
        "en": "20 m."
       },
       {
        "vi": "15 m.",
        "en": "15 m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "H = v₀²sin²α/(2g) = 400·0,25/20 = 5 m.",
       "en": "H = v₀²sin²α/(2g) = 400 × 0.25/20 = 5 m."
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
    "vi": "Chuyển động ném trên sân",
    "en": "Projectiles in sport"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Thủ môn phát bóng xa chọn góc gần 45°; thực tế góc tốt nhất nhỏ hơn một chút vì sức cản không khí.",
       "en": "A goalkeeper's long kick uses an angle near 45°; in real play the best angle is a little lower because of air resistance."
      },
      {
       "vi": "Ném bóng rổ: góc lớn giúp bóng rơi vào rổ dốc hơn.",
       "en": "Basketball: a higher angle makes the ball drop into the hoop more steeply."
      },
      {
       "vi": "Máy bay thả hàng cứu trợ phải thả trước khi tới điểm đích.",
       "en": "A plane dropping supplies must release them before reaching the target."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao máy bay phải thả hàng sớm?",
      "en": "Discuss: why must the plane release early?"
     }
    }
   ],
   "giang": [
    [
     "Air resistance makes the real range shorter.",
     "Sức cản không khí làm tầm xa thật ngắn hơn."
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
        "projectile motion",
        "chuyển động ném"
       ],
       [
        "horizontal projectile motion",
        "chuyển động ném ngang"
       ],
       [
        "oblique projectile motion",
        "chuyển động ném xiên"
       ],
       [
        "parabola (parabolic path)",
        "đường parabol"
       ],
       [
        "trajectory",
        "quỹ đạo"
       ],
       [
        "time of flight",
        "thời gian bay"
       ],
       [
        "maximum height",
        "độ cao cực đại"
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
       "vi": "Viết công thức thời gian và tầm xa ném ngang, đọc bằng tiếng Anh.",
       "en": "Write the formulas for horizontal flight time and range and read them in English."
      },
      {
       "vi": "Góc nào cho tầm xa lớn nhất khi ném từ mặt đất?",
       "en": "Which angle gives the longest range from the ground?"
      },
      {
       "vi": "Ném ngang từ 20 m (g = 10 m/s²) với v₀ = 6 m/s. Tính L.",
       "en": "Thrown horizontally from 20 m (g = 10 m/s²) at v₀ = 6 m/s. Find L."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: t = 2 s, L = 12 m.",
      "en": "Answer to question 3: t = 2 s, L = 12 m."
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
      "vi": "Bài sau: ôn tập chương Động học. Về nhà làm đề tự luyện Bài 12 trên Góc Lý Tin.",
      "en": "Next lesson: Kinematics review. At home, do the Lesson 12 practice test on Góc Lý Tin."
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
