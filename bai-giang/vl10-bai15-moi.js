/* Bài giảng song ngữ – Bài 15. Định luật 2 Newton – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai15.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng a = mg/(M + m), g = 9,78 m/s², s = 0,50 m, giữ M + m = 0,31 kg (chuyển gia trọng từ xe sang móc): m = 10; 20; 30; 40; 50 g → F = 0,098; 0,196; 0,293; 0,391; 0,489 N; t = 1,780; 1,259; 1,028; 0,890; 0,796 s; a = 2s/t² = 0,316; 0,631; 0,946; 1,262; 1,578 m/s² (a/F ≈ 3,23 kg⁻¹ = 1/0,31). Giữ m = 20 g: M + m = 0,22; 0,31; 0,42; 0,52 kg → a = 0,889; 0,631; 0,466; 0,376 m/s², a·(M + m) = 0,196 N. Ví dụ ô tô 1 200 kg, 0 → 20 m/s trong 10 s: a = 2,0 m/s², F = 2 400 N. AI: 10 N, 500 g → đúng 20 m/s² (AI chia 500 → 0,02). Luyện: 6,0 N, 2,0 kg → 3,0 m/s².
   Bài cũ vl10-bai15 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG =  {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai15-moi",
 "tomTat": "../#/bai/bai-15-dinh-luat-2-newton",
 "tieuDe": {
  "vi": "Bài 15. Định luật 2 Newton (khung Góc Lý Tin)",
  "en": "Lesson 15. Newton's second law (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 13, 14 theo kế hoạch giáo dục · phòng thực hành",
  "thietBi": {
   "gv": [
    {
     "vi": "Bộ thí nghiệm định luật Newton (máng, xe, gia trọng, cổng quang, đồng hồ đo thời gian hiện số) trong phòng thực hành.",
     "en": "The Newton's laws kit (track, cart, masses, light gates, digital timer) in the lab."
    },
    {
     "vi": "Máy tính, ti vi hoặc máy chiếu, loa; mạng Internet để mở video và mô phỏng của trang (chạy nhẹ cả trên máy yếu).",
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Chương III. Động lực học), báo cáo thí nghiệm và đồ thị bảng tính bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Chapter 3. Dynamics) and report the experiment and the spreadsheet graphs in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Newton's second law",
     "am": "/ˈnjuːtənz ˈsekənd lɔː/",
     "nghia": "Định luật 2 Newton",
     "cau": "Newton's second law relates an object's acceleration to the resultant force acting on it and its mass."
    },
    {
     "tu": "proportional",
     "am": "/prəˈpɔːʃənl/",
     "nghia": "tỉ lệ",
     "cau": "For a constant mass, acceleration is proportional to the resultant force."
    },
    {
     "tu": "mass",
     "am": "/mæs/",
     "nghia": "khối lượng",
     "cau": "For a given resultant force, an object with a greater mass experiences a smaller acceleration."
    },
    {
     "tu": "newton, N",
     "am": "/ˈnjuːtən/",
     "nghia": "niutơn (N), đơn vị của lực",
     "cau": "One newton is the force that gives a 1 kg mass an acceleration of 1 m/s²."
    },
    {
     "tu": "inversely proportional",
     "am": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
     "nghia": "tỉ lệ nghịch",
     "cau": "For a constant resultant force, acceleration is inversely proportional to mass."
    },
    {
     "tu": "directly proportional",
     "am": "/dəˈrektli prəˈpɔːʃənl/",
     "nghia": "tỉ lệ thuận",
     "cau": "For a constant mass, acceleration is directly proportional to the resultant force."
    },
    {
     "tu": "linear relationship",
     "am": "/ˈlɪniə rɪˈleɪʃnʃɪp/",
     "nghia": "mối quan hệ tuyến tính",
     "cau": "Newton's second law describes a linear relationship between resultant force and acceleration for a constant mass."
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
       "Newton's second law states that the acceleration of an object is directly proportional to the resultant force and inversely proportional to its mass.",
       "The acceleration is in the same direction as the resultant force."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The acceleration is F over m, which is … metres per second squared.",
       "The resultant force needed is … newtons."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả mối quan hệ và đồ thị",
       "en": "Describing a relationship and a graph"
      },
      "mau": [
       "The graph is a straight line through the origin, so a is directly proportional to F.",
       "If the mass doubles, the acceleration is halved."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu biến trong thí nghiệm",
       "en": "Naming variables in an experiment"
      },
      "mau": [
       "The independent variable is …; the dependent variable is …; we keep … constant."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi phát biểu định luật theo GV, trình bày lời giải ví dụ, báo cáo đồ thị bảng tính (đường thẳng qua gốc, tỉ lệ thuận/nghịch), giải thích bài đường băng và trả lời phiếu ra lớp.",
     "en": "Ss produce English when they repeat the law after T, present the worked examples, report their spreadsheet graphs (a straight line through the origin, directly/inversely proportional), explain the runway question and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Định luật 2 Newton: a⃗ = F⃗/m, F = ma; gia tốc cùng hướng hợp lực, tỉ lệ thuận với hợp lực, tỉ lệ nghịch với khối lượng; 1 N = 1 kg·m/s²; khối lượng là thước đo mức quán tính; P = mg.",
     "en": "Newton's second law: a⃗ = F⃗/m, F = ma; the acceleration is in the direction of the resultant force, directly proportional to it and inversely proportional to the mass; 1 N = 1 kg·m/s²; mass measures inertia; P = mg."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để phát biểu định luật, nêu kết quả có đơn vị, mô tả đồ thị và các biến của thí nghiệm.",
     "en": "Use the key words and the sentence frames in b) to state the law, give results with units, describe graphs and name the variables of the experiment."
    },
    "cognition": {
     "vi": "Lập luận tỉ lệ (gấp đôi lực, gấp đôi khối lượng); xử lí số liệu, vẽ và đọc đồ thị tuyến tính; đánh giá dự đoán của mô hình AI; giải bài toán động lực học nhiều bước.",
     "en": "Reason with proportions (double the force, double the mass); process data, draw and read linear graphs; evaluate an AI model's predictions; solve multi-step dynamics problems."
    },
    "culture": {
     "vi": "An toàn giao thông: xe tải nặng cần lực hãm lớn và quãng đường dài; máy bay nặng cần đường băng dài; trung thực khoa học với số liệu.",
     "en": "Road safety: heavy lorries need large braking forces and long distances; heavy planes need long runways; scientific honesty with data."
    }
   },
   "phieu": {
    "tomTat": [
     "Newton's second law: the acceleration of an object is directly proportional to the resultant force acting on it, is in the same direction as the resultant force, and is inversely proportional to its mass.",
     "Formula: a = F/m, or F = ma, where F is the resultant force (N), m is the mass (kg) and a is the acceleration (m/s²). 1 N = 1 kg·m/s².",
     "Mass is a measure of inertia, an object's resistance to changes in its motion."
    ],
    "viDu": {
     "de": "A resultant force of 20 N is applied to a trolley of mass 4 kg, initially at rest. Find the acceleration and the trolley's speed after 3 s.",
     "buoc": [
      "Step 1 – Identify the known values: F = 20 N, m = 4 kg, v₀ = 0 (starts from rest), t = 3 s.",
      "Step 2 – Write the formulas: a = F/m (Newton's second law) and v = v₀ + at (uniformly accelerated motion).",
      "Step 3 – Substitute and conclude: a = 20/4 = 5 m/s²; v = 0 + 5 × 3 = 15 m/s. The trolley accelerates at 5 m/s² and reaches 15 m/s after 3 s."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "directly proportional",
        "tỉ lệ thuận"
       ],
       [
        "inversely proportional",
        "tỉ lệ nghịch"
       ],
       [
        "mass",
        "khối lượng"
       ],
       [
        "linear relationship",
        "mối quan hệ tuyến tính"
       ]
      ],
      "dap": "1 – tỉ lệ thuận; 2 – tỉ lệ nghịch; 3 – khối lượng; 4 – mối quan hệ tuyến tính."
     },
     {
      "loai": "chon",
      "de": "According to Newton's second law, if the resultant force on an object doubles while its mass stays the same, the acceleration",
      "chon": [
       "stays the same.",
       "doubles.",
       "is halved.",
       "becomes zero."
      ],
      "dung": 1,
      "dap": "B. For a constant mass, a is directly proportional to F, so doubling F doubles a."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: (1) For a constant resultant force, acceleration is ______ proportional to mass. (2) One newton is the force that gives a mass of 1 ______ an acceleration of 1 m/s². (3) If object X has twice the mass of object Y and the same resultant force acts on both, ______ accelerates twice as fast.",
      "dap": "(1) inversely; (2) kilogram (kg); (3) Y – a = F/m, so the smaller mass has the larger acceleration."
     },
     {
      "loai": "dungSai",
      "de": "A constant resultant force of 10 N is applied to a block of mass 2 kg, starting from rest, on a frictionless surface.",
      "y": [
       {
        "en": "The block's acceleration is 5 m/s².",
        "dung": true
       },
       {
        "en": "After 2 seconds, the block's speed is 10 m/s.",
        "dung": true
       },
       {
        "en": "If the mass of the block were doubled (4 kg) while the force stayed the same, the acceleration would also double.",
        "dung": false
       },
       {
        "en": "The direction of the block's acceleration is the same as the direction of the resultant force.",
        "dung": true
       }
      ],
      "dap": "a True: a = 10/2 = 5 m/s². b True: v = 0 + 5 × 2 = 10 m/s. c False: a = 10/4 = 2.5 m/s², the acceleration is halved. d True: a⃗ is always in the direction of the resultant force."
     },
     {
      "loai": "dungSai",
      "de": "Two carts, A (mass 1 kg) and B (mass 3 kg), are each pushed by the same resultant force of 6 N.",
      "y": [
       {
        "en": "Cart A accelerates at 6 m/s².",
        "dung": true
       },
       {
        "en": "Cart B accelerates at 2 m/s².",
        "dung": true
       },
       {
        "en": "Cart B accelerates faster than cart A because it has more mass.",
        "dung": false
       },
       {
        "en": "If the force on cart B were increased to 18 N, its acceleration would become 6 m/s², equal to cart A's original acceleration.",
        "dung": true
       }
      ],
      "dap": "a True: 6/1 = 6 m/s². b True: 6/3 = 2 m/s². c False: a greater mass gives a smaller acceleration. d True: 18/3 = 6 m/s²."
     },
     {
      "loai": "tinh",
      "de": "An object of mass 0.5 kg is acted on by a constant resultant force that changes its velocity from 2 m/s to 8 m/s in 3 s. Find (a) the acceleration and (b) the resultant force. Then (c) a car of mass 1 000 kg accelerates from rest to 20 m/s in 10 s: find the constant resultant force on it.",
      "dap": "(a) a = (8 − 2)/3 = 2 m/s². (b) F = ma = 0.5 × 2 = 1 N. (c) a = (20 − 0)/10 = 2 m/s²; F = 1 000 × 2 = 2 000 N."
     },
     {
      "loai": "giaiThich",
      "de": "A loaded truck has a much greater mass than an empty car. Using Newton's second law, explain why the truck needs a much larger braking force than the car to achieve the same deceleration when stopping quickly on a highway.",
      "dap": "F = ma. For the same deceleration a, the braking force is directly proportional to the mass. The truck's mass is much greater, so it needs a much larger braking force (for example, 10 times the mass needs 10 times the force). With the same braking force, the truck would decelerate less and need a longer stopping distance."
     },
     {
      "loai": "giaiThich",
      "de": "A trolley on a track is connected to a hanging mass by a light string passing over a pulley; a light gate measures the trolley's acceleration. To change the force, slotted masses are moved from the trolley to the hanger. (a) Identify the independent, dependent and controlled variables. (b) Explain why the total mass of the system should be kept constant. (c) State the relationship between the resultant force and the acceleration of the trolley.",
      "dap": "(a) Independent: the resultant force (the weight of the hanging masses). Dependent: the acceleration. Controlled: the total mass of the system (trolley + hanging masses), the same track and the same friction. (b) The force accelerates the whole system, a = F/(M + m); if the total mass also changed, we could not tell whether the change in a was caused by F or by the mass. Moving masses from the trolley to the hanger changes F but keeps the total mass the same. (c) For a constant mass, a is directly proportional to F: the a–F graph is a straight line through the origin (a linear relationship)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); giữ ví dụ mẫu và câu 1, 3, 4, 5, 6, 7, 9 (câu 5 gộp vào câu tính; câu 9 viết lại bằng lời vì không có Hình 10.1), câu 2 chuyển thành ý (3) của câu điền khuyết; bỏ câu 8 (tên lửa) vì khi cất cánh phải tính cả trọng lực (F = lực đẩy − mg), dễ gây hiểu lầm nếu chỉ dùng F = ma; thêm câu nối cột; ví dụ mẫu đổi u thành v₀ theo kí hiệu SGK."
   },
   "docCongThuc": [
    [
     "a = F/m",
     "a equals F over m",
     "Acceleration equals the resultant force divided by the mass."
    ],
    [
     "F = ma",
     "F equals m a",
     "The resultant force equals mass times acceleration."
    ],
    [
     "1 N = 1 kg·m/s²",
     "one newton equals one kilogram metre per second squared",
     "One newton gives a mass of one kilogram an acceleration of one metre per second squared."
    ],
    [
     "a ∝ F",
     "a is directly proportional to F",
     "For a constant mass, doubling the force doubles the acceleration."
    ],
    [
     "a ∝ 1/m",
     "a is inversely proportional to m",
     "For a constant force, doubling the mass halves the acceleration."
    ],
    [
     "P = mg",
     "P equals m g",
     "Weight equals mass times the acceleration due to gravity."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định luật 2 Newton; nêu gia tốc cùng hướng hợp lực.",
      "en": "States Newton's second law correctly and says that the acceleration is in the direction of the resultant force."
     },
     {
      "vi": "Tính đúng a, F, m có đơn vị; kết hợp với công thức chuyển động biến đổi đều.",
      "en": "Calculates a, F and m correctly with units and combines them with the equations of uniformly accelerated motion."
     },
     {
      "vi": "Xử lí số liệu, đọc đồ thị a – F, a – 1/m và nêu đúng các biến của thí nghiệm.",
      "en": "Processes data, reads the a–F and a–1/m graphs and names the variables of the experiment correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: directly proportional, inversely proportional, mass, newton, linear relationship.",
      "en": "Uses the key words correctly: directly proportional, inversely proportional, mass, newton, linear relationship."
     },
     {
      "vi": "Đọc đúng “F equals m a”, “newtons”, “metres per second squared”; mô tả đồ thị bằng câu mẫu.",
      "en": "Says “F equals m a”, “newtons” and “metres per second squared” correctly and describes a graph with a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết hệ thức định luật 2 Newton và đọc bằng tiếng Anh.",
      "en": "Write the equation of Newton's second law and say it in English."
     },
     {
      "vi": "Lực 12 N tác dụng lên vật 3 kg (bỏ qua ma sát). Tính gia tốc. (Đáp số: 4 m/s²)",
      "en": "A 12 N resultant force acts on a 3 kg object. Find its acceleration. (Answer: 4 m/s²)"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng “directly proportional” hoặc “inversely proportional”.",
      "en": "Write one English sentence with “directly proportional” or “inversely proportional”."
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
     "vi": "Gợi tò mò về lực và chuyển động; nêu dự đoán.",
     "en": "Spark curiosity about force and motion; make a prediction."
    },
    "noiDung": {
     "vi": "Video bộ thí nghiệm tiếng Việt; câu hỏi dự đoán.",
     "en": "Vietnamese lab-kit video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video, hỏi điều gì làm xe nhanh hơn, yêu cầu dự đoán.",
      "en": "T sets the task (slides 1–6): show the video, ask what makes the cart faster and ask for a prediction.",
      "noi": [
       [
        "What makes the cart go faster?",
        "Điều gì làm xe nhanh hơn?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS xem, thảo luận, ghi dự đoán.",
      "en": "Ss watch, discuss and write a prediction.",
      "noi": [
       [
        "Discuss in your group.",
        "Thảo luận nhóm."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán.",
      "en": "2–3 groups give their prediction.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi dự đoán, chưa kết luận.",
      "en": "T writes the predictions without judging.",
      "noi": [
       [
        "We will measure it.",
        "Ta sẽ đo."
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
     "vi": "Đo t, tính a khi đổi F (giữ m hệ) và đổi m (giữ F).",
     "en": "Measure t and work out a while changing F (constant system mass) and m (constant F)."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-newton-2; bảng số liệu.",
     "en": "Simulation vl10-newton-2; data table."
    },
    "sanPham": {
     "vi": "Hai bảng số liệu.",
     "en": "Two data tables."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn hai thí nghiệm, giải thích việc chuyển gia trọng.",
      "en": "T sets the task (slides 7–8): explain the two experiments and why masses are moved to the hanger.",
      "noi": [
       [
        "Release the cart and read the timer.",
        "Thả xe và đọc đồng hồ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, lấy trung bình, tính a.",
      "en": "Groups measure, average and work out a.",
      "noi": [
       [
        "Move one mass to the hanger.",
        "Chuyển một gia trọng sang móc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "Double the force, double the acceleration.",
        "Lực gấp đôi, gia tốc gấp đôi."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: a/F không đổi, a·m không đổi.",
      "en": "T concludes: a/F is constant and a·m is constant.",
      "noi": [
       [
        "Take the average.",
        "Lấy trung bình."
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
     "vi": "Dùng bảng tính vẽ đồ thị a – F, a – 1/m; đánh giá sai số hệ thống.",
     "en": "Use a spreadsheet to plot a – F and a – 1/m; judge systematic error."
    },
    "noiDung": {
     "vi": "Công thức a = 2s/t², đường xu hướng; câu hỏi ma sát.",
     "en": "Formula a = 2s/t², trendlines; friction question."
    },
    "sanPham": {
     "vi": "Hai đồ thị và hệ số góc.",
     "en": "Two graphs and gradients."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): yêu cầu nhập công thức, vẽ đồ thị, đọc hệ số góc.",
      "en": "T sets the task (slides 9–9): ask Ss to enter formulas, plot and read gradients.",
      "noi": [
       [
        "Use the formula two s over t squared.",
        "Dùng công thức 2s/t²."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc giấy kẻ ô.",
      "en": "Groups work on devices or graph paper.",
      "noi": [
       [
        "Add a trendline through the origin.",
        "Thêm đường xu hướng qua gốc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày hệ số góc và ý nghĩa.",
      "en": "Groups present the gradients and their meaning.",
      "noi": [
       [
        "The gradient is one over the mass.",
        "Hệ số góc bằng 1/khối lượng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy luật, chỉ ra ma sát khi đo thật.",
      "en": "T sums up and points out friction in real measurements.",
      "noi": [
       [
        "Friction shifts the line.",
        "Ma sát làm đường dịch đi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: định luật 2 Newton",
     "en": "Explain: Newton's second law"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định luật 2 Newton song ngữ; giải bài ví dụ.",
     "en": "State Newton's second law in both languages; solve a worked example."
    },
    "noiDung": {
     "vi": "Định luật, đơn vị niutơn, quán tính; ví dụ ô tô.",
     "en": "The law, the newton, inertia; the car example."
    },
    "sanPham": {
     "vi": "Vở ghi và lời giải (2 400 N).",
     "en": "Notes and the solution (2,400 N)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu phát biểu định luật từ số liệu.",
      "en": "T sets the task (slides 10–11): ask Ss to state the law from their data.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say the law in English.",
        "Nói định luật bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Force equals mass times acceleration.",
        "Lực bằng khối lượng nhân gia tốc."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật.",
      "en": "T sums up the law.",
      "noi": [
       [
        "First find the acceleration.",
        "Tìm gia tốc trước."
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
     "vi": "Đánh giá, sửa lời giải sai của AI.",
     "en": "Judge and correct a wrong AI solution."
    },
    "noiDung": {
     "vi": "Lời giải AI không đổi g sang kg.",
     "en": "An AI solution that does not change g to kg."
    },
    "sanPham": {
     "vi": "Lỗi, lời giải sửa (20 m/s²), câu lệnh mới.",
     "en": "The mistake, the corrected answer (20 m/s²) and a new prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu lời giải AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 12–12): show the AI solution and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, ước lượng độ lớn, viết câu lệnh.",
      "en": "Groups find the mistake, estimate the size and write a prompt.",
      "noi": [
       [
        "Mass must be in kilograms.",
        "Khối lượng phải là kg."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và câu lệnh.",
      "en": "Groups say the mistake and read their prompt.",
      "noi": [
       [
        "The answer is too small.",
        "Đáp số quá nhỏ."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: luôn đổi về SI, ước lượng đáp số.",
      "en": "T concludes: always use SI units and estimate the answer.",
      "noi": [
       [
        "We estimate first.",
        "Ta ước lượng trước."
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
     "vi": "Luyện tập, vận dụng vào an toàn giao thông; củng cố từ vựng.",
     "en": "Practise and apply to road safety; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ mũ bảo hiểm, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, helmet example, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–18): giao câu luyện tập, câu thảo luận, trò chơi, phiếu ra lớp.",
      "en": "T sets the task (slides 13–17): set the practice, the discussion, the game and the exit ticket.",
      "noi": [
       [
        "Try on your own first.",
        "Tự làm trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân, thảo luận cặp, chơi theo đội.",
      "en": "Ss work alone, discuss in pairs and play in teams.",
      "noi": [
       [
        "Why do loaded lorries need longer to stop?",
        "Vì sao xe tải chở nặng cần đường phanh dài hơn?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "The mass is larger.",
        "Khối lượng lớn hơn."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, nhắc an toàn giao thông, giao đề tự luyện.",
      "en": "T gives feedback, reminds Ss about road safety and sets the practice test.",
      "noi": [
       [
        "Hand in your exit ticket.",
        "Nộp phiếu ra lớp."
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
    "vi": "Bài 15. Định luật 2 Newton",
    "en": "Lesson 15. Newton's second law"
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
      "vi": "Bộ thí nghiệm thật (video tiếng Việt) → đo thời gian bằng cổng quang trên mô phỏng → tự rút ra a = F/m → kiểm chứng, phản biện cùng AI",
      "en": "A real lab kit (Vietnamese video) → time with a light gate on the simulation → find a = F/m yourself → check and question it with AI"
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
     "Good morning, class. Today we find out how force and mass change the motion of a cart.",
     "Chào cả lớp. Hôm nay ta tìm hiểu lực và khối lượng làm chuyển động của xe thay đổi thế nào."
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
     "Newton's second law",
     "/ˈnjuːtənz ˈsekənd lɔː/",
     "Định luật 2 Newton"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-newton-2 (xe trên đệm không ma sát kéo bởi quả nặng, g = 9,78 m/s², a = mg/(M + m), thời gian cổng quang có sai số ngẫu nhiên khoảng ± 0,004 s). Bài cũ (vl10-bai15) vẫn giữ để so sánh."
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
       "vi": "**Thiết kế, thực hiện** phương án đo gia tốc khi thay đổi lực và khối lượng.",
       "en": "**Plan and carry out** a way to measure acceleration while changing force and mass."
      },
      {
       "vi": "**Đo thời gian bằng cổng quang trên mô phỏng**, tính a = 2s/t², vẽ đồ thị a – F và a – 1/m bằng bảng tính.",
       "en": "**Time with a light gate on the simulation**, work out a = 2s/t² and plot a – F and a – 1/m in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật 2 Newton; hiểu khối lượng là mức quán tính.",
       "en": "**State Newton's second law in Vietnamese and in English**; understand mass as a measure of inertia."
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
         "vi": "Xem bộ thí nghiệm thật; dự đoán",
         "en": "Watch a real lab kit; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo t bằng cổng quang trên mô phỏng của trang",
         "en": "Time with a light gate on the site's simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: a = 2s/t², đồ thị a – F, a – 1/m",
         "en": "Spreadsheet: a = 2s/t², a – F and a – 1/m graphs"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật 2 Newton song ngữ, quán tính",
         "en": "Newton's second law in two languages, inertia"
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
         "vi": "Đề có lời giải trên trang, an toàn giao thông",
         "en": "Practice test with solutions on the site, road safety"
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Quản lí dữ liệu: nhập, tổ chức số liệu F, m, a từ thí nghiệm (thật hoặc ảo) vào bảng tính và tính các tỉ số.",
         "en": "Manage data: enter and organise F, m, a data from a real or virtual experiment in a spreadsheet and calculate ratios."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng (PhET) kiểm chứng định luật 2: thay đổi lực, khối lượng và quan sát gia tốc.",
         "en": "Use a simulation (PhET) to test the second law: change the force and the mass and watch the acceleration."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Thiết kế sơ đồ tư duy hoặc bảng hệ thống về mối liên hệ trọng lượng P – khối lượng m bằng công cụ trình chiếu.",
         "en": "Design a mind map or a summary table about weight P and mass m with presentation software."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Quy trình phát triển AI đơn giản: thu thập dữ liệu (F, m, a) → xử lí → “huấn luyện” mô hình toán → đánh giá độ chính xác.",
         "en": "A simple AI process: collect data (F, m, a) → process it → “train” a maths model → check its accuracy."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng: tham số đầu vào (F, m) → bộ tính toán → gia tốc hiển thị.",
         "en": "Describe a simulation system: inputs (F, m) → calculation engine → acceleration on the screen."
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
         "vi": "Newton's second law",
         "en": "Newton's second law"
        },
        {
         "vi": "/ˈnjuːtənz ˈsekənd lɔː/",
         "en": "/ˈnjuːtənz ˈsekənd lɔː/"
        },
        {
         "vi": "Định luật 2 Newton",
         "en": "Định luật 2 Newton"
        }
       ],
       [
        {
         "vi": "proportional",
         "en": "proportional"
        },
        {
         "vi": "/prəˈpɔːʃənl/",
         "en": "/prəˈpɔːʃənl/"
        },
        {
         "vi": "tỉ lệ",
         "en": "tỉ lệ"
        }
       ],
       [
        {
         "vi": "mass",
         "en": "mass"
        },
        {
         "vi": "/mæs/",
         "en": "/mæs/"
        },
        {
         "vi": "khối lượng",
         "en": "khối lượng"
        }
       ],
       [
        {
         "vi": "newton, N",
         "en": "newton, N"
        },
        {
         "vi": "/ˈnjuːtən/",
         "en": "/ˈnjuːtən/"
        },
        {
         "vi": "niutơn (N), đơn vị của lực",
         "en": "niutơn (N), đơn vị của lực"
        }
       ],
       [
        {
         "vi": "inversely proportional",
         "en": "inversely proportional"
        },
        {
         "vi": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
         "en": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/"
        },
        {
         "vi": "tỉ lệ nghịch",
         "en": "tỉ lệ nghịch"
        }
       ],
       [
        {
         "vi": "directly proportional",
         "en": "directly proportional"
        },
        {
         "vi": "/dəˈrektli prəˈpɔːʃənl/",
         "en": "/dəˈrektli prəˈpɔːʃənl/"
        },
        {
         "vi": "tỉ lệ thuận",
         "en": "tỉ lệ thuận"
        }
       ],
       [
        {
         "vi": "linear relationship",
         "en": "linear relationship"
        },
        {
         "vi": "/ˈlɪniə rɪˈleɪʃnʃɪp/",
         "en": "/ˈlɪniə rɪˈleɪʃnʃɪp/"
        },
        {
         "vi": "mối quan hệ tuyến tính",
         "en": "mối quan hệ tuyến tính"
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
     "Newton's second law",
     "/ˈnjuːtənz ˈsekənd lɔː/",
     "Định luật 2 Newton"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ"
    ],
    [
     "mass",
     "/mæs/",
     "khối lượng"
    ],
    [
     "newton, N",
     "/ˈnjuːtən/",
     "niutơn (N), đơn vị của lực"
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
    "vi": "Thí nghiệm thật: xe chạy trên máng",
    "en": "Real experiment: a cart on a track"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Bộ thí nghiệm kiểm chứng các định luật Newton (tiếng Việt)",
       "en": "A kit for testing Newton's laws (in Vietnamese)"
      },
      "yt": "0LKNIujsecw",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "19/12/2026: xem trên trang kênh EDISON; có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem cách lắp xe, quả nặng, cổng quang và đồng hồ hiện số.",
        "en": "Watch how the cart, the hanging mass, the light gate and the digital timer are set up."
       },
       {
        "vi": "Quả nặng treo càng nặng thì xe chạy tới cổng quang nhanh hay chậm hơn?",
        "en": "With a heavier hanging mass, does the cart reach the light gate faster or slower?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Giữ nguyên lực kéo, chất thêm gia trọng lên xe thì gia tốc của xe",
       "en": "With the same pulling force, adding masses to the cart makes its acceleration"
      },
      "chon": [
       {
        "vi": "giảm.",
        "en": "decrease."
       },
       {
        "vi": "tăng.",
        "en": "increase."
       },
       {
        "vi": "không đổi.",
        "en": "stay the same."
       },
       {
        "vi": "bằng 0.",
        "en": "zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Xe nặng hơn thì khó thay đổi vận tốc hơn. Hôm nay ta đo xem a phụ thuộc lực và khối lượng theo quy luật nào.",
       "en": "A heavier cart is harder to speed up. Today we measure exactly how a depends on force and mass."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the cart. What makes it go faster?",
     "Các em xem xe. Điều gì làm nó chạy nhanh hơn?"
    ]
   ],
   "hoiGV": [
    [
     "Why do we use a light gate, not a stopwatch?",
     "Vì sao dùng cổng quang mà không dùng đồng hồ bấm tay?",
     "Cổng quang đo chính xác tới 0,001 s, tay bấm sai số khoảng 0,2 s."
    ]
   ],
   "meo": "Video tiếng Việt của kênh EDISON, giới thiệu đúng bộ thiết bị trường thường có. Nếu phòng thực hành có bộ thiết bị, cho học sinh làm thật song song với mô phỏng."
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
      "vi": "Giữ nguyên khối lượng cả hệ, tăng lực kéo lên gấp đôi thì gia tốc",
      "en": "Keeping the total mass the same, if the pulling force doubles, the acceleration"
     }
    },
    {
     "ds": [
      {
       "vi": "A. tăng gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. tăng gấp bốn.",
       "en": "B. becomes four times larger."
      },
      {
       "vi": "C. không đổi vì vận tốc mới thay đổi.",
       "en": "C. stays the same, because only the speed changes."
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
   "meo": "Đáp án A."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo gia tốc bằng cổng quang trên mô phỏng",
    "en": "Measure acceleration with a light gate on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định luật 2 Newton – xe trên đệm không khí (mô phỏng của Góc Lý Tin)",
       "en": "Newton's second law – air-track cart (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-newton-2.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "19/12/2026: mở thử trên trang; a = mg/(M + m) với g = 9,78 m/s², thời gian có sai số ngẫu nhiên khoảng ± 0,004 s",
      "ds": [
       {
        "vi": "Thí nghiệm 1 (đổi lực, giữ khối lượng hệ 0,31 kg): đặt s = 0,50 m; lần lượt M = 0,30; 0,29; 0,28; 0,27; 0,26 kg với m = 10; 20; 30; 40; 50 g. Bấm Thả xe, ghi t.",
        "en": "Experiment 1 (change the force, keep the system mass at 0.31 kg): set s = 0.50 m; use M = 0.30, 0.29, 0.28, 0.27, 0.26 kg with m = 10, 20, 30, 40, 50 g. Press Release and record t."
       },
       {
        "vi": "Thí nghiệm 2 (giữ lực, đổi khối lượng): giữ m = 20 g, đổi M = 0,20; 0,29; 0,40; 0,50 kg.",
        "en": "Experiment 2 (keep the force, change the mass): keep m = 20 g and change M to 0.20, 0.29, 0.40, 0.50 kg."
       },
       {
        "vi": "Mỗi lần thả 2 lần, lấy t trung bình.",
        "en": "Release twice each time and average t."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Move one mass from the cart to the hanger. The total mass stays the same.",
     "Chuyển một gia trọng từ xe sang móc treo. Tổng khối lượng không đổi."
    ]
   ],
   "lenh": [
    [
     "Release the cart and read the timer.",
     "Thả xe và đọc đồng hồ."
    ]
   ],
   "meo": "Giải thích vì sao chuyển gia trọng từ xe sang móc: để lực tăng mà khối lượng cả hệ (M + m) không đổi."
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
        "vi": "m (g)",
        "en": "m (g)"
       },
       {
        "vi": "F = mg (N)",
        "en": "F = mg (N)"
       },
       {
        "vi": "t (s)",
        "en": "t (s)"
       },
       {
        "vi": "a = 2s/t² (m/s²)",
        "en": "a = 2s/t² (m/s²)"
       },
       {
        "vi": "a/F (kg⁻¹)",
        "en": "a/F (kg⁻¹)"
       }
      ],
      "hang": [
       [
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "0,098",
         "en": "0.098"
        },
        {
         "vi": "1,780",
         "en": "1.780"
        },
        {
         "vi": "0,316",
         "en": "0.316"
        },
        {
         "vi": "3,22",
         "en": "3.22"
        }
       ],
       [
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "0,196",
         "en": "0.196"
        },
        {
         "vi": "1,259",
         "en": "1.259"
        },
        {
         "vi": "0,631",
         "en": "0.631"
        },
        {
         "vi": "3,22",
         "en": "3.22"
        }
       ],
       [
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "0,293",
         "en": "0.293"
        },
        {
         "vi": "1,028",
         "en": "1.028"
        },
        {
         "vi": "0,946",
         "en": "0.946"
        },
        {
         "vi": "3,23",
         "en": "3.23"
        }
       ],
       [
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "0,391",
         "en": "0.391"
        },
        {
         "vi": "0,890",
         "en": "0.890"
        },
        {
         "vi": "1,262",
         "en": "1.262"
        },
        {
         "vi": "3,23",
         "en": "3.23"
        }
       ],
       [
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "0,489",
         "en": "0.489"
        },
        {
         "vi": "0,796",
         "en": "0.796"
        },
        {
         "vi": "1,578",
         "en": "1.578"
        },
        {
         "vi": "3,23",
         "en": "3.23"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu (s = 0,50 m, M + m = 0,31 kg). Số của nhóm em lệch vài phần nghìn giây do sai số ngẫu nhiên.",
      "en": "Sample readings (s = 0.50 m, M + m = 0.31 kg). Your group's times may differ by a few thousandths of a second because of random error."
     }
    }
   ],
   "giang": [
    [
     "Look at the last column. What is one over zero point three one?",
     "Các em nhìn cột cuối. Một chia không phẩy ba mốt bằng bao nhiêu?"
    ]
   ],
   "hoiGV": [
    [
     "What is 1/0.31?",
     "1/0,31 bằng bao nhiêu?",
     "Khoảng 3,23: a/F = 1/(M + m)."
    ]
   ],
   "meo": "Kiểm tra dự đoán: F gấp đôi (10 g → 20 g) thì a gấp đôi (0,316 → 0,631)."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị a – F và a – 1/m bằng bảng tính",
    "en": "Plot a – F and a – 1/m in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập t vào Google Trang tính; công thức a = 2*s/t^2 cho cả cột.",
       "en": "Enter t in Google Sheets; use the formula a = 2*s/t^2 down the column."
      },
      {
       "vi": "Thí nghiệm 1: vẽ a theo F, thêm đường xu hướng qua gốc. Hệ số góc bằng bao nhiêu?",
       "en": "Experiment 1: plot a against F and add a trendline through the origin. What is the gradient?"
      },
      {
       "vi": "Thí nghiệm 2: thêm cột 1/(M + m), vẽ a theo 1/(M + m). Hệ số góc bằng bao nhiêu?",
       "en": "Experiment 2: add a column 1/(M + m) and plot a against 1/(M + m). What is the gradient?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: a = 3,23·F (hệ số góc = 1/0,31 kg⁻¹); a = 0,196·1/(M + m) (hệ số góc = F = 0,196 N).",
      "en": "Sample result: a = 3.23 × F (gradient = 1/0.31 kg⁻¹); a = 0.196 × 1/(M + m) (gradient = F = 0.196 N)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật trên máng, đường a – F không qua gốc mà cắt trục F ở khoảng 0,02 N. Nguyên nhân hợp lí nhất?",
       "en": "On a real track, the a – F line does not pass through the origin but crosses the F axis at about 0.02 N. The most likely reason?"
      },
      "chon": [
       {
        "vi": "Còn ma sát: cần một lực nhỏ mới thắng được ma sát.",
        "en": "There is still friction: a small force is needed to overcome it."
       },
       {
        "vi": "Định luật 2 Newton sai.",
        "en": "Newton's second law is wrong."
       },
       {
        "vi": "Đồng hồ hỏng.",
        "en": "The timer is broken."
       },
       {
        "vi": "Xe quá nhẹ.",
        "en": "The cart is too light."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng coi đệm không ma sát; máng thật có ma sát nhỏ nên lực kéo phải vượt khoảng 0,02 N xe mới chạy. Có thể nghiêng nhẹ máng để bù ma sát.",
       "en": "The simulation has no friction; a real track has a little, so the pull must exceed about 0.02 N before the cart moves. Tilting the track slightly compensates."
      }
     }
    }
   ],
   "giang": [
    [
     "The graph of a against F is a straight line through the origin.",
     "Đồ thị a theo F là đường thẳng qua gốc."
    ]
   ],
   "meo": "Năng lực số: dùng công thức bảng tính, đường xu hướng, đánh giá sai số hệ thống (ma sát)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật 2 Newton",
    "en": "Newton's second law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Gia tốc của một vật cùng hướng với lực tác dụng lên vật. Độ lớn của gia tốc tỉ lệ thuận với độ lớn của lực và tỉ lệ nghịch với khối lượng của vật: a = F/m, hay F = ma.",
       "en": "The acceleration of an object is in the direction of the force on it. Its size is directly proportional to the force and inversely proportional to the mass: a = F/m, or F = ma."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Nếu có nhiều lực, F là hợp lực của các lực tác dụng lên vật.",
       "en": "If several forces act, F is the resultant force."
      },
      {
       "vi": "Đơn vị lực: 1 N là lực truyền cho vật 1 kg gia tốc 1 m/s².",
       "en": "Unit of force: 1 N gives a 1 kg mass an acceleration of 1 m/s²."
      },
      {
       "vi": "Khối lượng là đại lượng đặc trưng cho mức quán tính: vật khối lượng càng lớn càng khó thay đổi vận tốc.",
       "en": "Mass measures inertia: the larger the mass, the harder it is to change the object's velocity."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Acceleration is directly proportional to force and inversely proportional to mass.",
     "Gia tốc tỉ lệ thuận với lực và tỉ lệ nghịch với khối lượng."
    ]
   ],
   "lenh": [
    [
     "Say the law in English with your partner.",
     "Nói định luật bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "hợp lực"
    ],
    [
     "inertia",
     "/ɪˈnɜːʃə/",
     "quán tính"
    ]
   ],
   "meo": "Nhắc lại dự đoán bước 1: đáp án A."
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
      "vi": "Ô tô khối lượng 1 200 kg tăng tốc đều từ đứng yên lên 20 m/s trong 10 s. Tính hợp lực tác dụng lên ô tô.",
      "en": "A 1,200 kg car speeds up steadily from rest to 20 m/s in 10 s. Find the resultant force on the car."
     }
    },
    {
     "ds": [
      {
       "vi": "Gia tốc: a = Δv/Δt = (20 − 0)/10 = 2,0 m/s².",
       "en": "Acceleration: a = Δv/Δt = (20 − 0)/10 = 2.0 m/s²."
      },
      {
       "vi": "Định luật 2 Newton: F = ma = 1 200 · 2,0 = 2 400 N.",
       "en": "Newton's second law: F = ma = 1,200 × 2.0 = 2,400 N."
      },
      {
       "vi": "Kiểm tra đơn vị: kg·m/s² = N. Hợp lí.",
       "en": "Check units: kg·m/s² = N. Reasonable."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "First find the acceleration, then use F equals m a.",
     "Tìm gia tốc trước, rồi dùng F = ma."
    ]
   ],
   "meo": "Ba bước: Đổi đơn vị → Áp dụng công thức → Kiểm tra."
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
      "vi": "Đề: lực 10 N tác dụng lên vật khối lượng 500 g. Tính gia tốc. Chatbot trả lời: “a = F/m = 10/500 = 0,02 m/s².”",
      "en": "Problem: a 10 N force acts on a 500 g object. Find its acceleration. A chatbot answered: “a = F/m = 10/500 = 0.02 m/s².”"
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
        "vi": "Không đổi 500 g sang 0,5 kg.",
        "en": "It did not change 500 g to 0.5 kg."
       },
       {
        "vi": "Dùng sai công thức.",
        "en": "It used the wrong formula."
       },
       {
        "vi": "Nhân thay vì chia.",
        "en": "It multiplied instead of dividing."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a = 10/0,5 = 20 m/s². Kiểm tra nhanh: 10 N là lực khá lớn với vật nửa kilôgam (nặng khoảng 5 N), gia tốc phải lớn chứ không thể gần như bằng 0.",
       "en": "a = 10/0.5 = 20 m/s². Quick check: 10 N is a big force for half a kilogram (which weighs about 5 N), so the acceleration must be large, not almost zero."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: viết câu lệnh yêu cầu AI đổi mọi đại lượng về đơn vị SI trước khi tính, rồi so với lời giải của nhóm.",
      "en": "Task: write a prompt asking the AI to convert every quantity to SI units before calculating, then compare with your group's solution."
     }
    }
   ],
   "giang": [
    [
     "Check the units. Mass must be in kilograms.",
     "Kiểm tra đơn vị. Khối lượng phải tính bằng kilôgam."
    ]
   ],
   "meo": "AI: hiểu AI có thể sai đơn vị; kiểm chứng bằng ước lượng độ lớn."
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
       "vi": "Hợp lực 6,0 N tác dụng lên vật 2,0 kg. Gia tốc của vật là",
       "en": "A resultant force of 6.0 N acts on a 2.0 kg object. Its acceleration is"
      },
      "chon": [
       {
        "vi": "3,0 m/s².",
        "en": "3.0 m/s²."
       },
       {
        "vi": "12 m/s².",
        "en": "12 m/s²."
       },
       {
        "vi": "0,33 m/s².",
        "en": "0.33 m/s²."
       },
       {
        "vi": "8,0 m/s².",
        "en": "8.0 m/s²."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a = F/m = 6,0/2,0 = 3,0 m/s².",
       "en": "a = F/m = 6.0/2.0 = 3.0 m/s²."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Giữ nguyên lực, khối lượng vật tăng gấp đôi thì gia tốc",
       "en": "With the same force, if the mass doubles, the acceleration"
      },
      "chon": [
       {
        "vi": "giảm một nửa.",
        "en": "halves."
       },
       {
        "vi": "tăng gấp đôi.",
        "en": "doubles."
       },
       {
        "vi": "giảm bốn lần.",
        "en": "falls to a quarter."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a tỉ lệ nghịch với m. Kiểm tra trên bảng thí nghiệm 2: M + m từ 0,22 lên 0,42 kg (gần gấp đôi) thì a từ 0,889 xuống 0,466 m/s² (gần một nửa).",
       "en": "a is inversely proportional to m. Check experiment 2: M + m from 0.22 to 0.42 kg (nearly double) made a fall from 0.889 to 0.466 m/s² (nearly half)."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 15 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 15 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try these two questions on your own first.",
     "Các em tự làm hai câu này trước."
    ]
   ],
   "meo": "Đề tự luyện trên trang có chấm điểm và lời giải từng câu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Định luật 2 Newton và an toàn giao thông",
    "en": "Newton's second law and road safety"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xe tải chở nặng: cùng lực phanh nhưng khối lượng lớn nên gia tốc hãm nhỏ, cần quãng đường phanh dài hơn.",
       "en": "A heavily loaded lorry: the same braking force on a larger mass gives a smaller deceleration, so it needs a longer stopping distance."
      },
      {
       "vi": "Mũ bảo hiểm có lớp xốp: kéo dài thời gian va chạm nên gia tốc của đầu nhỏ đi, lực tác dụng lên đầu nhỏ đi.",
       "en": "A helmet's foam lining makes the impact last longer, so the head's deceleration and the force on it are smaller."
      },
      {
       "vi": "Ví dụ: đầu 5 kg dừng từ 6 m/s trong 0,01 s chịu lực 3 000 N; nhờ lớp xốp, dừng trong 0,03 s thì chỉ còn 1 000 N.",
       "en": "Example: a 5 kg head stopping from 6 m/s in 0.01 s feels 3,000 N; with foam, stopping in 0.03 s, it feels only 1,000 N."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao không được chở hàng quá tải trên xe máy?",
      "en": "Discuss: why should you not overload a motorbike?"
     }
    }
   ],
   "giang": [
    [
     "A larger mass needs a larger force to stop in the same time.",
     "Khối lượng lớn hơn cần lực lớn hơn để dừng trong cùng thời gian."
    ]
   ],
   "hoiGV": [
    [
     "Where does the force on the head come from?",
     "Lực lên đầu đến từ đâu?",
     "Từ mặt đường hoặc vật va chạm; lớp xốp kéo dài thời gian nên lực nhỏ đi."
    ]
   ],
   "meo": "Lồng ghép giáo dục an toàn giao thông: đội mũ bảo hiểm đúng cách, không chở quá tải."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Vận dụng: lái drone",
    "en": "Apply it: fly a drone"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Lái drone: lực đẩy, trọng lực và định luật II Newton (mô phỏng của Góc Lý Tin)",
       "en": "Fly a drone: thrust, weight and Newton's second law (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-drone.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
      "kiem": "27/12/2026: mở thử trên trang; a_y = (T − mg)/m, bay ngang khi T·cosα = mg, g = 9,8 m/s²",
      "ds": [
       {
        "vi": "Tắt lực cản, m = 0,80 kg. Đặt T = 10 N, bấm Chạy rồi Ghi số đo. So a_y với (T − mg)/m.",
        "en": "Drag off, m = 0.80 kg. Set T = 10 N, press Run then Record. Compare a_y with (T − mg)/m."
       },
       {
        "vi": "Chọn thử thách Treo lơ lửng: tìm T để drone đứng yên trên không.",
        "en": "Choose the Hover challenge: find the T that keeps the drone still in the air."
       },
       {
        "vi": "Chọn thử thách Bay ngang, nghiêng α = 20°: tính T từ T·cosα = mg rồi thử.",
        "en": "Choose the Fly sideways challenge and tilt to α = 20°: work out T from T·cosα = mg, then try it."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Thrust greater than weight: the drone speeds up upwards. Equal: it hovers.",
     "Lực đẩy lớn hơn trọng lực thì drone tăng tốc đi lên. Bằng nhau thì drone đứng yên trên không."
    ]
   ],
   "hoiGV": [
    [
     "A 0.80 kg drone has a thrust of 10 N. What is its acceleration?",
     "Drone 0,80 kg, lực đẩy 10 N. Gia tốc bằng bao nhiêu?",
     "a = (10 − 7,84)/0,80 = 2,7 m/s², hướng lên."
    ]
   ],
   "meo": "Liên hệ định luật III: cánh quạt đẩy không khí xuống, không khí đẩy drone lên. Nếu thiếu giờ, cho học sinh làm thử thách ở nhà."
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
        "Newton's second law",
        "Định luật 2 Newton"
       ],
       [
        "proportional",
        "tỉ lệ"
       ],
       [
        "mass",
        "khối lượng"
       ],
       [
        "newton, N",
        "niutơn (N), đơn vị của lực"
       ],
       [
        "inversely proportional",
        "tỉ lệ nghịch"
       ],
       [
        "directly proportional",
        "tỉ lệ thuận"
       ],
       [
        "linear relationship",
        "mối quan hệ tuyến tính"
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
       "vi": "Viết định luật 2 Newton bằng tiếng Anh trong một câu.",
       "en": "Write Newton's second law in English in one sentence."
      },
      {
       "vi": "Vì sao khối lượng được gọi là mức quán tính?",
       "en": "Why is mass called a measure of inertia?"
      },
      {
       "vi": "Hợp lực 15 N, khối lượng 3 kg. Tính a.",
       "en": "Resultant force 15 N, mass 3 kg. Find a."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: a = 15/3 = 5 m/s².",
      "en": "Answer to question 3: a = 15/3 = 5 m/s²."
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
      "vi": "Bài sau: định luật 3 Newton. Về nhà làm đề tự luyện Bài 15 trên Góc Lý Tin.",
      "en": "Next lesson: Newton's third law. At home, do the Lesson 15 practice test on Góc Lý Tin."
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
