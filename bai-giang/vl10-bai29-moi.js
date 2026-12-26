/* Bài giảng song ngữ – Bài 29. Định luật bảo toàn động lượng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai29.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng v₁' = (m₁v₁ − m₂e·v₁)/(m₁ + m₂), v₂' = (m₁v₁ + m₁e·v₁)/(m₁ + m₂): m₁ = m₂ = 0,25 kg, v₁ = 0,50 m/s: đàn hồi 0 và 0,50 m/s; mềm 0,25 m/s; m₁ = 0,25, m₂ = 0,50: đàn hồi −0,167 và 0,333; mềm 0,167 m/s; m₁ = 0,50, m₂ = 0,25: đàn hồi 0,167 và 0,667; mềm 0,333. p luôn bằng m₁v₁. Wđ mềm (0,25; 0,25): 31,25 → 15,63 mJ. AI dùng bảo toàn động năng cho va chạm mềm: v = 0,50·√(0,25/0,50) ≈ 0,354 m/s (sai, đúng 0,25). Súng 4,0 kg, đạn 10 g, 400 m/s → giật lùi 1,0 m/s.
   Bài cũ vl10-bai29 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai29-moi",
 "tomTat": "../#/bai/bai-29-dinh-luat-bao-toan-dong-luong",
 "tieuDe": {
  "vi": "Bài 29. Định luật bảo toàn động lượng (khung Góc Lý Tin)",
  "en": "Lesson 29. Law of conservation of momentum (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 29 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Hai xe đồ chơi (hoặc hai hòn bi ve), băng dính hai mặt, thước.",
     "en": "Two toy cars (or two marbles), double-sided tape, a ruler."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 2 “The Water Rocket Challenge” của tài liệu: định luật III Newton, động lượng, năng lượng; báo cáo bằng tiếng Anh). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 2 “The Water Rocket Challenge” in the guide: Newton's third law, momentum, energy; presented in English). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 22, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "closed system (isolated system)",
     "am": "/kləʊzd ˈsɪstəm/ · /ˈaɪsəleɪtɪd ˈsɪstəm/",
     "nghia": "hệ kín (hệ cô lập)",
     "cau": "A closed system is a group of interacting objects on which no external force acts, or on which the external forces balance out."
    },
    {
     "tu": "internal force",
     "am": "/ɪnˈtɜːnl fɔːs/",
     "nghia": "nội lực",
     "cau": "Within a closed system, only internal forces act between the objects, and these obey Newton's third law in action–reaction pairs."
    },
    {
     "tu": "law of conservation of momentum",
     "am": "/lɔː əv ˌkɒnsəˈveɪʃn əv məˈmentəm/",
     "nghia": "định luật bảo toàn động lượng",
     "cau": "The law of conservation of momentum states that the total momentum of a closed system is conserved."
    },
    {
     "tu": "total momentum",
     "am": "/ˈtəʊtl məˈmentəm/",
     "nghia": "động lượng toàn phần",
     "cau": "The total momentum of a system is the vector sum of the momenta of all the objects in the system."
    },
    {
     "tu": "elastic collision",
     "am": "/ɪˈlæstɪk kəˈlɪʒn/",
     "nghia": "va chạm đàn hồi",
     "cau": "In an elastic collision, the colliding objects separate afterwards and the total kinetic energy of the system is conserved."
    },
    {
     "tu": "(perfectly) inelastic collision / soft collision",
     "am": "/ˌɪnɪˈlæstɪk kəˈlɪʒn/ · /sɒft kəˈlɪʒn/",
     "nghia": "va chạm mềm (va chạm không đàn hồi)",
     "cau": "In a perfectly inelastic collision, the two objects stick together and move with a common velocity afterwards; the kinetic energy of the system decreases."
    },
    {
     "tu": "recoil",
     "am": "/rɪˈkɔɪl/",
     "nghia": "giật lùi, bật ngược",
     "cau": "When a gun fires a bullet, the gun recoils backwards so that the total momentum of the gun–bullet system remains unchanged."
    },
    {
     "tu": "stick together",
     "am": "/stɪk təˈɡeðə(r)/",
     "nghia": "dính vào nhau",
     "cau": "In a perfectly inelastic collision, the colliding objects stick together and move with the same velocity afterwards."
    },
    {
     "tu": "common velocity",
     "am": "/ˈkɒmən vəˈlɒsəti/",
     "nghia": "vận tốc chung",
     "cau": "After a perfectly inelastic collision, both objects move with a common velocity V."
    },
    {
     "tu": "air track (frictionless track)",
     "am": "/eə træk/ · /ˈfrɪkʃnləs træk/",
     "nghia": "đệm khí (đường ray không ma sát)",
     "cau": "An air track provides a nearly frictionless surface, so gliders can be used to test the conservation of momentum in collisions."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nhận diện và lập luận về hệ kín",
       "en": "Identifying a closed system"
      },
      "mau": [
       "We can treat … as a closed system because the external forces balance out.",
       "During the collision, the internal forces are much larger than the external forces, so …"
      ]
     },
     {
      "chucNang": {
       "vi": "Phát biểu định luật, viết phương trình bảo toàn",
       "en": "Stating the law and writing the conservation equation"
      },
      "mau": [
       "The total momentum before the collision equals the total momentum after the collision.",
       "We take … as the positive direction, so …"
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại và so sánh va chạm",
       "en": "Classifying and comparing collisions"
      },
      "mau": [
       "This is an elastic collision because the objects separate and the kinetic energy is conserved.",
       "In an inelastic collision the objects stick together, whereas in an elastic collision they bounce apart."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng phản lực",
       "en": "Explaining recoil"
      },
      "mau": [
       "The gun recoils because the total momentum of the gun–bullet system must stay zero.",
       "The minus sign means that the gun moves in the opposite direction to the bullet."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo Phiếu học tập số 1–3, đọc to phương trình bảo toàn, giải thích độ lệch số liệu trên bảng tính chung, trả lời câu hỏi tên lửa và phiếu ra lớp.",
     "en": "Ss produce English sentences when they present Worksheets 1–3, read the conservation equation aloud, explain the difference in the shared spreadsheet data, answer the rocket question and complete the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Hệ kín; định luật bảo toàn động lượng m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′; va chạm đàn hồi (p và W_đ bảo toàn), va chạm mềm (p bảo toàn, W_đ giảm); chuyển động bằng phản lực V⃗ = −(m/M)v⃗.",
     "en": "Closed systems; the law of conservation of momentum m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′; elastic collisions (p and KE conserved) and inelastic collisions (p conserved, KE decreases); jet propulsion V⃗ = −(m/M)v⃗."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để nhận diện hệ kín, phát biểu định luật, phân loại va chạm, giải thích súng giật và tên lửa.",
     "en": "Use the key words and the sentence frames in b) to identify closed systems, state the law, classify collisions and explain gun recoil and rockets."
    },
    "cognition": {
     "vi": "Suy luận từ định luật III, II Newton đến định luật bảo toàn; tính và so sánh p, W_đ trước – sau; phân tích bài toán hai chiều (vật nổ); đánh giá mô hình dự báo lệch lí thuyết.",
     "en": "Reason from Newton's third and second laws to the conservation law; calculate and compare p and KE before and after; analyse a two-dimensional explosion problem; evaluate a prediction model that disagrees with the theory."
    },
    "culture": {
     "vi": "An toàn giao thông Việt Nam: xe tải chở quá tải, va chạm xe container với ô tô nhỏ; buộc thuyền trước khi lên bờ; vòi cứu hoả; AI trong phanh khẩn cấp và trách nhiệm của con người.",
     "en": "Road safety in Vietnam: overloaded lorries, a container truck hitting a small car; tying a boat before stepping ashore; fire hoses; AI in emergency braking and human responsibility."
    }
   },
   "phieu": {
    "tomTat": [
     "A closed system (isolated system) is a group of interacting objects on which no external force acts, or on which the external forces balance out; within the system, only internal forces act.",
     "Law of conservation of momentum: the total momentum of a closed system is conserved: m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′.",
     "In an elastic collision the objects separate and the total kinetic energy is conserved. In a perfectly inelastic collision the objects stick together, move with a common velocity V = (m₁v₁ + m₂v₂)/(m₁ + m₂), and the kinetic energy of the system decreases.",
     "When a system at rest splits into two parts (a gun and a bullet, a rocket and its exhaust gas), the parts move in opposite directions: V⃗ = −(m/M)v⃗."
    ],
    "viDu": {
     "de": "A 2 kg cart moving at 6 m/s collides with, and sticks to, a stationary 4 kg cart. Calculate (a) the common velocity of the two carts immediately after the collision, (b) the kinetic energy lost in the collision.",
     "buoc": [
      "Step 1 – Identify the known values: m = 2 kg, v = 6 m/s, M = 4 kg (at rest). The two carts form a closed system and stick together.",
      "Step 2 – Write the formulas: mv = (m + M)V, so V = mv/(m + M); KE = ½mv².",
      "Step 3 – Substitute and conclude: (a) V = (2 × 6)/(2 + 4) = 2 m/s, in the direction of the first cart. (b) KE before = ½ × 2 × 6² = 36 J; KE after = ½ × 6 × 2² = 12 J; KE lost = 36 − 12 = 24 J (converted into heat, sound and deformation)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "In an elastic collision, besides the total momentum, which other quantity is conserved?",
      "chon": [
       "The total kinetic energy of the system.",
       "The velocity of each individual object.",
       "The mass of each individual object only.",
       "Nothing else is conserved in an elastic collision."
      ],
      "dung": 0,
      "dap": "A. In an elastic collision, both the total momentum and the total kinetic energy of the system are conserved."
     },
     {
      "loai": "dungSai",
      "de": "A fully loaded container truck and a small car (a KIA Morning) have a head-on collision. Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The force acting on the container truck is smaller than the force acting on the car.",
        "dung": false
       },
       {
        "en": "The collision time for the container truck is equal to the collision time for the car.",
        "dung": true
       },
       {
        "en": "The magnitude of the change in momentum of the container truck is equal to the magnitude of the change in momentum of the car.",
        "dung": true
       },
       {
        "en": "Immediately after the collision, the acceleration of the container truck is equal to the acceleration of the car.",
        "dung": false
       }
      ],
      "dap": "a False: by Newton's third law the two forces have equal magnitudes. b True: the two vehicles touch for the same time. c True: Δp = FΔt with equal F and Δt, so the changes in momentum are equal in magnitude (and opposite in direction). d False: a = F/m; the truck has a much larger mass, so its acceleration is much smaller."
     },
     {
      "loai": "ghep",
      "de": "Match each situation with the correct description.",
      "cap": [
       [
        "Two billiard balls collide and bounce apart.",
        "An example of an (almost) elastic collision"
       ],
       [
        "Two train carriages collide and couple together.",
        "A perfectly inelastic collision, since the two objects move together afterwards"
       ],
       [
        "A firecracker explodes into several pieces in mid-air.",
        "A closed system in which internal forces (the explosion) redistribute momentum among the pieces"
       ],
       [
        "A bullet embeds itself in a block of wood.",
        "A perfectly inelastic collision in which a lot of kinetic energy is lost to deformation and heat"
       ]
      ],
      "dap": "Billiard balls – an (almost) elastic collision; train carriages – a perfectly inelastic collision, they move together; firecracker – a closed system, internal forces redistribute momentum; bullet in wood – a perfectly inelastic collision with a large loss of kinetic energy."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with words from the vocabulary list: In a perfectly inelastic collision, the two objects ______ and move with a ______ velocity. In an ______ collision, the total kinetic energy of the system is conserved. When a gun fires, it ______ backwards.",
      "dap": "stick together; common; elastic; recoils."
     },
     {
      "loai": "tinh",
      "de": "A 50 kg student stands at rest on a skateboard and throws a 2 kg ball horizontally forwards at 10 m/s. Ignoring friction, find the velocity of the student just after the throw.",
      "dap": "Take forwards as positive. Total momentum before = 0, so 0 = 2 × 10 + 50 × V → V = −0.4 m/s. The student moves backwards at 0.4 m/s."
     },
     {
      "loai": "tinh",
      "de": "A 0.2 kg ball moving at 3 m/s hits a 0.4 kg ball at rest. After the collision, the first ball moves back at 1 m/s. (a) Find the velocity of the second ball. (b) Is the collision elastic? Show your working.",
      "dap": "(a) 0.2 × 3 = 0.2 × (−1) + 0.4 × v₂′ → 0.6 = −0.2 + 0.4 v₂′ → v₂′ = 2 m/s, in the original direction. (b) KE before = ½ × 0.2 × 3² = 0.9 J; KE after = ½ × 0.2 × 1² + ½ × 0.4 × 2² = 0.1 + 0.8 = 0.9 J. The kinetic energy is conserved, so the collision is elastic."
     },
     {
      "loai": "tinh",
      "de": "A 1 kg projectile is flying horizontally at 20 m/s at a height of 20 m when it breaks into two fragments of 0.5 kg each. Just after the explosion, fragment 1 moves straight downwards and it hits the ground at 20√5 m/s (about 44.7 m/s). Find the magnitude and direction of the velocity of fragment 2 just after the explosion. Neglect air resistance; g = 10 m/s².",
      "dap": "Fragment 1 just after the explosion: v₁² = (20√5)² − 2gH = 2000 − 400 = 1600 → v₁ = 40 m/s downwards. Momentum is conserved during the explosion. Horizontal: 1 × 20 = 0.5 × v₂ₓ → v₂ₓ = 40 m/s. Vertical: 0 = 0.5 × (−40) + 0.5 × v₂ᵧ → v₂ᵧ = 40 m/s upwards. v₂ = √(40² + 40²) = 40√2 ≈ 56.6 m/s, directed forwards at 45° above the horizontal."
     },
     {
      "loai": "giaiThich",
      "de": "Experiment 1: drop a volleyball from a height H and watch how high it bounces. Experiment 2: place a tennis ball on top of the volleyball and drop them together from the same height H. Compare how high the volleyball bounces in the two experiments, and explain why.",
      "dap": "In Experiment 2 the volleyball bounces much lower (and the tennis ball flies up very high). After the volleyball bounces off the ground, it moves up and collides with the tennis ball, which is still moving down. In this collision the volleyball passes momentum and kinetic energy to the light tennis ball, so the volleyball is left with a smaller upward velocity."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 22, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã chỉnh: câu Đúng/Sai ý c ghi rõ “độ lớn” của độ biến thiên động lượng (hai vectơ ngược chiều nên nếu không nói độ lớn thì ý này sai); câu vật nổ dùng 20√5 m/s theo bản PDF (bản Word ghi 20 m/s là sai – khi đó mảnh 1 có vận tốc ban đầu bằng 0, mâu thuẫn đề) và ghi rõ mảnh 2 nặng 0,5 kg; thêm câu điền khuyết, câu ván trượt và câu kiểm tra va chạm đàn hồi; hai câu thiết kế thí nghiệm (Practical experiment 1, bóng tennis – bóng chuyền) rút gọn thành câu giải thích, phần thí nghiệm dùng ở Bài 30."
   },
   "docCongThuc": [
    [
     "m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′",
     "m one v one plus m two v two equals m one v one prime plus m two v two prime",
     "The total momentum before the interaction equals the total momentum after it."
    ],
    [
     "Δp⃗₁ + Δp⃗₂ = 0",
     "delta p one plus delta p two equals zero",
     "In a closed system, what one object gains in momentum, the other loses."
    ],
    [
     "V = (m₁v₁ + m₂v₂)/(m₁ + m₂)",
     "V equals m one v one plus m two v two, all over m one plus m two",
     "The common velocity of two objects after a perfectly inelastic collision."
    ],
    [
     "V⃗ = −(m/M)·v⃗",
     "vector V equals minus m over M times vector v",
     "The recoil velocity of a gun of mass M firing a bullet of mass m; the minus sign means the opposite direction."
    ],
    [
     "kg·m/s",
     "kilogram metres per second",
     "The SI unit of momentum."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nhận diện đúng hệ kín (hoặc coi gần đúng là hệ kín) và nêu được lí do.",
      "en": "Identifies a closed system (or one that can be treated as closed) correctly and gives the reason."
     },
     {
      "vi": "Viết đúng phương trình bảo toàn động lượng, chọn chiều dương, chú ý dấu, đổi đơn vị g → kg, km/h → m/s.",
      "en": "Writes the conservation equation correctly, chooses a positive direction, uses the signs and converts g to kg and km/h to m/s."
     },
     {
      "vi": "Phân biệt va chạm đàn hồi và va chạm mềm bằng động năng; giải thích được súng giật, tên lửa.",
      "en": "Tells elastic from inelastic collisions using the kinetic energy and explains gun recoil and rockets."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: closed system, total momentum, elastic collision, inelastic collision, recoil.",
      "en": "Uses the key words correctly: closed system, total momentum, elastic collision, inelastic collision, recoil."
     },
     {
      "vi": "Đọc đúng phương trình bảo toàn bằng tiếng Anh, nói được câu giải thích theo mẫu “… because …”.",
      "en": "Reads the conservation equation aloud in English and gives an explanation with the frame “… because …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Phát biểu định luật bảo toàn động lượng bằng một câu tiếng Anh.",
      "en": "State the law of conservation of momentum in one English sentence."
     },
     {
      "vi": "Xe 1 kg chạy 4 m/s va chạm mềm với xe 1 kg đứng yên. Tính vận tốc chung. (Đáp số: 2 m/s)",
      "en": "A 1 kg cart at 4 m/s sticks to a 1 kg cart at rest. Find their common velocity. (Answer: 2 m/s)"
     },
     {
      "vi": "Nối từ với nghĩa: elastic collision, recoil, closed system, common velocity.",
      "en": "Match the words with their meanings: elastic collision, recoil, closed system, common velocity."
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
     "vi": "Gợi tò mò về va chạm; dự đoán.",
     "en": "Spark curiosity about collisions; predict."
    },
    "noiDung": {
     "vi": "Video va chạm hai xe; câu dự đoán.",
     "en": "Cart-collision video; prediction question."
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
     "vi": "Đo vận tốc trước, sau va chạm đàn hồi và mềm.",
     "en": "Measure velocities before and after elastic and inelastic collisions."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-va-cham; bảng số liệu.",
     "en": "Simulation vl10-va-cham; data table."
    },
    "sanPham": {
     "vi": "Bảng 6 lần đo.",
     "en": "A table of 6 trials."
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
     "vi": "Tính p, Wđ trước và sau; rút ra đại lượng bảo toàn.",
     "en": "Work out p and KE before and after; find what is conserved."
    },
    "noiDung": {
     "vi": "Bảng tính, câu hỏi sai số.",
     "en": "Spreadsheet, uncertainty question."
    },
    "sanPham": {
     "vi": "p trước = p sau; Wđ chỉ bảo toàn khi đàn hồi.",
     "en": "p before = p after; KE conserved only when elastic."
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
     "vi": "Kiến thức: định luật bảo toàn động lượng",
     "en": "Explain: conservation of momentum"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định luật song ngữ; giải ví dụ súng giật.",
     "en": "State the law in both languages; solve the recoil example."
    },
    "noiDung": {
     "vi": "Định luật, hai loại va chạm; ví dụ súng giật.",
     "en": "The law, two kinds of collision; the recoil example."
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
     "vi": "Phản biện lời giải AI dùng bảo toàn động năng cho va chạm mềm.",
     "en": "Question an AI solution that conserves kinetic energy in an inelastic collision."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, đáp số 0,25 m/s.",
     "en": "The mistake named and the right answer 0.25 m/s."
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
     "vi": "Luyện tập, vận dụng vào súng giật, tên lửa, túi khí; củng cố từ vựng.",
     "en": "Practise and apply to recoil, rockets and airbags; review vocabulary."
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
    "vi": "Chương V. Động lượng",
    "en": "Chapter 5. Momentum"
   },
   "tieu": {
    "vi": "Bài 29. Định luật bảo toàn động lượng",
    "en": "Lesson 29. Law of conservation of momentum"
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
      "vi": "Va chạm hai xe thật → đo vận tốc trước và sau va chạm trên đệm khí của mô phỏng → tự rút ra định luật bảo toàn động lượng → kiểm chứng, phản biện cùng AI",
      "en": "Real cart collisions → measure velocities before and after on the simulation's air track → find the conservation of momentum yourself → check and question it with AI"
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
     "Good morning, class. When two carts crash, what is never lost?",
     "Chào cả lớp. Khi hai xe va chạm, đại lượng nào không bao giờ mất đi?"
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
     "closed system (isolated system)",
     "/kləʊzd ˈsɪstəm/ · /ˈaɪsəleɪtɪd ˈsɪstəm/",
     "hệ kín (hệ cô lập)"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-va-cham (đệm khí không ma sát, xe 2 đứng yên; va chạm đàn hồi e = 1 hoặc mềm e = 0). Bài cũ (vl10-bai29) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** động lượng p = mv và hệ kín.",
       "en": "**Describe** momentum p = mv and a closed system."
      },
      {
       "vi": "**Đo vận tốc trước, sau va chạm trên mô phỏng**, tính tổng động lượng bằng bảng tính.",
       "en": "**Measure velocities before and after collisions on the simulation** and work out the total momentum in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật bảo toàn động lượng; phân biệt va chạm đàn hồi và va chạm mềm.",
       "en": "**State the conservation of momentum in Vietnamese and in English**; tell elastic and inelastic collisions apart."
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
         "vi": "Xem va chạm hai xe thật; dự đoán",
         "en": "Watch real cart collisions; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo vận tốc trước, sau trên đệm khí",
         "en": "Measure velocities before and after on the air track"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: p trước, p sau, động năng",
         "en": "Spreadsheet: momentum and kinetic energy before and after"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Bảo toàn động lượng song ngữ",
         "en": "Conservation of momentum in two languages"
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
         "vi": "Đề có lời giải trên trang, súng giật, tên lửa",
         "en": "Practice test with solutions on the site, gun recoil, rockets"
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
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng (PhET) khảo sát va chạm mềm và va chạm đàn hồi, nhận ra điều kiện hệ kín.",
         "en": "Use a simulation (PhET) to study inelastic and elastic collisions and see when a system is closed."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công nghệ số thu thập, xử lí số liệu về chuyển động bằng phản lực (súng giật, tên lửa).",
         "en": "Use digital tools to collect and process data about jet propulsion (gun recoil, rockets)."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Dùng công cụ cộng tác trực tuyến để cùng nhóm làm dự án về ứng dụng định luật bảo toàn động lượng.",
         "en": "Use online tools to work with your group on a project about uses of momentum conservation."
        }
       ],
       [
        {
         "vi": "AI · NLd",
         "en": "AI · NLd"
        },
        {
         "vi": "Đề xuất mô hình đơn giản dự báo kết quả va chạm từ dữ liệu đầu vào; chỉnh tham số để kết quả khớp lí thuyết bảo toàn.",
         "en": "Suggest a simple model that predicts collisions from input data; adjust its parameter so the results match the conservation law."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của hệ thống AI điều khiển (phanh tự động, điều khiển tên lửa) đối với an toàn của con người.",
         "en": "Discuss how AI control systems (automatic braking, rocket control) affect people's safety."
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
         "vi": "closed system (isolated system)",
         "en": "closed system (isolated system)"
        },
        {
         "vi": "/kləʊzd ˈsɪstəm/ · /ˈaɪsəleɪtɪd ˈsɪstəm/",
         "en": "/kləʊzd ˈsɪstəm/ · /ˈaɪsəleɪtɪd ˈsɪstəm/"
        },
        {
         "vi": "hệ kín (hệ cô lập)",
         "en": "hệ kín (hệ cô lập)"
        }
       ],
       [
        {
         "vi": "internal force",
         "en": "internal force"
        },
        {
         "vi": "/ɪnˈtɜːnl fɔːs/",
         "en": "/ɪnˈtɜːnl fɔːs/"
        },
        {
         "vi": "nội lực",
         "en": "nội lực"
        }
       ],
       [
        {
         "vi": "law of conservation of momentum",
         "en": "law of conservation of momentum"
        },
        {
         "vi": "/lɔː əv ˌkɒnsəˈveɪʃn əv məˈmentəm/",
         "en": "/lɔː əv ˌkɒnsəˈveɪʃn əv məˈmentəm/"
        },
        {
         "vi": "định luật bảo toàn động lượng",
         "en": "định luật bảo toàn động lượng"
        }
       ],
       [
        {
         "vi": "total momentum",
         "en": "total momentum"
        },
        {
         "vi": "/ˈtəʊtl məˈmentəm/",
         "en": "/ˈtəʊtl məˈmentəm/"
        },
        {
         "vi": "động lượng toàn phần",
         "en": "động lượng toàn phần"
        }
       ],
       [
        {
         "vi": "elastic collision",
         "en": "elastic collision"
        },
        {
         "vi": "/ɪˈlæstɪk kəˈlɪʒn/",
         "en": "/ɪˈlæstɪk kəˈlɪʒn/"
        },
        {
         "vi": "va chạm đàn hồi",
         "en": "va chạm đàn hồi"
        }
       ],
       [
        {
         "vi": "(perfectly) inelastic collision / soft collision",
         "en": "(perfectly) inelastic collision / soft collision"
        },
        {
         "vi": "/ˌɪnɪˈlæstɪk kəˈlɪʒn/ · /sɒft kəˈlɪʒn/",
         "en": "/ˌɪnɪˈlæstɪk kəˈlɪʒn/ · /sɒft kəˈlɪʒn/"
        },
        {
         "vi": "va chạm mềm (va chạm không đàn hồi)",
         "en": "va chạm mềm (va chạm không đàn hồi)"
        }
       ],
       [
        {
         "vi": "recoil",
         "en": "recoil"
        },
        {
         "vi": "/rɪˈkɔɪl/",
         "en": "/rɪˈkɔɪl/"
        },
        {
         "vi": "giật lùi, bật ngược",
         "en": "giật lùi, bật ngược"
        }
       ],
       [
        {
         "vi": "stick together",
         "en": "stick together"
        },
        {
         "vi": "/stɪk təˈɡeðə(r)/",
         "en": "/stɪk təˈɡeðə(r)/"
        },
        {
         "vi": "dính vào nhau",
         "en": "dính vào nhau"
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
     "closed system (isolated system)",
     "/kləʊzd ˈsɪstəm/ · /ˈaɪsəleɪtɪd ˈsɪstəm/",
     "hệ kín (hệ cô lập)"
    ],
    [
     "internal force",
     "/ɪnˈtɜːnl fɔːs/",
     "nội lực"
    ],
    [
     "law of conservation of momentum",
     "/lɔː əv ˌkɒnsəˈveɪʃn əv məˈmentəm/",
     "định luật bảo toàn động lượng"
    ],
    [
     "total momentum",
     "/ˈtəʊtl məˈmentəm/",
     "động lượng toàn phần"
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
    "vi": "Thí nghiệm thật: va chạm của hai xe lăn",
    "en": "Real experiment: two carts colliding"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Va chạm của hai xe lăn",
       "en": "Two carts colliding"
      },
      "yt": "jRliH0jVilM",
      "nguon": "YouTube – kênh Physics Demos, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Xem xe chạy tới đâm vào xe đứng yên có cùng khối lượng.",
        "en": "Watch a moving cart hit a stationary cart of the same mass."
       },
       {
        "vi": "Sau va chạm xe nào chạy, xe nào dừng?",
        "en": "After the collision, which cart moves and which stops?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai xe bằng nhau va chạm đàn hồi, xe 1 dừng lại còn xe 2 chạy đi với vận tốc",
       "en": "Two equal carts collide elastically: cart 1 stops and cart 2 moves off with"
      },
      "chon": [
       {
        "vi": "bằng vận tốc ban đầu của xe 1.",
        "en": "cart 1's original velocity."
       },
       {
        "vi": "một nửa vận tốc xe 1.",
        "en": "half of cart 1's velocity."
       },
       {
        "vi": "gấp đôi vận tốc xe 1.",
        "en": "twice cart 1's velocity."
       },
       {
        "vi": "bằng 0.",
        "en": "zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Xe 1 “trao” hết chuyển động cho xe 2. Hôm nay ta tìm đại lượng được bảo toàn.",
       "en": "Cart 1 hands all its motion to cart 2. Today we find what is conserved."
      }
     }
    }
   ],
   "giang": [
    [
     "What happens to cart one after the crash?",
     "Xe 1 thế nào sau va chạm?"
    ]
   ],
   "meo": "Làm nhanh: hai hòn bi ve bằng nhau trên rãnh thước."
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
      "vi": "Hai xe bằng nhau, xe 1 chạy 0,50 m/s đâm vào xe 2 đứng yên rồi dính vào nhau. Hai xe chạy tiếp với vận tốc",
      "en": "Two equal carts: cart 1 at 0.50 m/s hits stationary cart 2 and they stick together. They move on at"
     }
    },
    {
     "ds": [
      {
       "vi": "A. 0,50 m/s.",
       "en": "A. 0.50 m/s."
      },
      {
       "vi": "B. 0,25 m/s.",
       "en": "B. 0.25 m/s."
      },
      {
       "vi": "C. 0,35 m/s.",
       "en": "C. 0.35 m/s."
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
    "vi": "Va chạm trên đệm khí của mô phỏng",
    "en": "Collisions on the simulation's air track"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Va chạm trên đệm khí – bảo toàn động lượng (mô phỏng của Góc Lý Tin)",
       "en": "Collisions on an air track – conservation of momentum (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-va-cham.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; đệm khí không ma sát, đàn hồi (e = 1) và mềm (e = 0) khớp công thức bảo toàn động lượng",
      "ds": [
       {
        "vi": "Chọn Đàn hồi, m₁ = m₂ = 250 g, v₁ = 0,50 m/s. Cho chạy, ghi v₁', v₂'.",
        "en": "Choose elastic, m₁ = m₂ = 250 g, v₁ = 0.50 m/s. Run and record v₁' and v₂'."
       },
       {
        "vi": "Đổi m₂ = 500 g, rồi m₁ = 500 g, m₂ = 250 g. Ghi số đo.",
        "en": "Change m₂ to 500 g, then m₁ = 500 g, m₂ = 250 g. Record."
       },
       {
        "vi": "Chọn Mềm và lặp lại ba lần đo trên.",
        "en": "Choose inelastic and repeat the three trials."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Read the velocities from the light gates.",
     "Đọc vận tốc từ cổng quang."
    ]
   ],
   "lenh": [
    [
     "Record six collisions, please.",
     "Các em ghi sáu lần va chạm."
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
        "vi": "Kiểu",
        "en": "Type"
       },
       {
        "vi": "m₁; m₂ (kg)",
        "en": "m₁; m₂ (kg)"
       },
       {
        "vi": "v₁' (m/s)",
        "en": "v₁' (m/s)"
       },
       {
        "vi": "v₂' (m/s)",
        "en": "v₂' (m/s)"
       },
       {
        "vi": "p trước; p sau (kg·m/s)",
        "en": "p before; after (kg·m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "đàn hồi",
         "en": "elastic"
        },
        {
         "vi": "0,25; 0,25",
         "en": "0.25; 0.25"
        },
        {
         "vi": "0",
         "en": "0"
        },
        {
         "vi": "0,50",
         "en": "0.50"
        },
        {
         "vi": "0,125; 0,125",
         "en": "0.125; 0.125"
        }
       ],
       [
        {
         "vi": "đàn hồi",
         "en": "elastic"
        },
        {
         "vi": "0,25; 0,50",
         "en": "0.25; 0.50"
        },
        {
         "vi": "−0,167",
         "en": "−0.167"
        },
        {
         "vi": "0,333",
         "en": "0.333"
        },
        {
         "vi": "0,125; 0,125",
         "en": "0.125; 0.125"
        }
       ],
       [
        {
         "vi": "đàn hồi",
         "en": "elastic"
        },
        {
         "vi": "0,50; 0,25",
         "en": "0.50; 0.25"
        },
        {
         "vi": "0,167",
         "en": "0.167"
        },
        {
         "vi": "0,667",
         "en": "0.667"
        },
        {
         "vi": "0,250; 0,250",
         "en": "0.250; 0.250"
        }
       ],
       [
        {
         "vi": "mềm",
         "en": "inelastic"
        },
        {
         "vi": "0,25; 0,25",
         "en": "0.25; 0.25"
        },
        {
         "vi": "0,25",
         "en": "0.25"
        },
        {
         "vi": "0,25",
         "en": "0.25"
        },
        {
         "vi": "0,125; 0,125",
         "en": "0.125; 0.125"
        }
       ],
       [
        {
         "vi": "mềm",
         "en": "inelastic"
        },
        {
         "vi": "0,25; 0,50",
         "en": "0.25; 0.50"
        },
        {
         "vi": "0,167",
         "en": "0.167"
        },
        {
         "vi": "0,167",
         "en": "0.167"
        },
        {
         "vi": "0,125; 0,125",
         "en": "0.125; 0.125"
        }
       ],
       [
        {
         "vi": "mềm",
         "en": "inelastic"
        },
        {
         "vi": "0,50; 0,25",
         "en": "0.50; 0.25"
        },
        {
         "vi": "0,333",
         "en": "0.333"
        },
        {
         "vi": "0,333",
         "en": "0.333"
        },
        {
         "vi": "0,250; 0,250",
         "en": "0.250; 0.250"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "v₁ = 0,50 m/s, xe 2 đứng yên. Dấu trừ: xe 1 bật ngược lại.",
      "en": "v₁ = 0.50 m/s, cart 2 at rest. A minus sign means cart 1 bounces back."
     }
    }
   ],
   "giang": [
    [
     "The total momentum before equals the total momentum after.",
     "Tổng động lượng trước bằng tổng động lượng sau."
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
    "vi": "Động lượng và động năng trước, sau",
    "en": "Momentum and kinetic energy before and after"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập m₁, m₂, v₁, v₁', v₂'. Thêm cột p trước = m₁v₁, p sau = m₁v₁' + m₂v₂'.",
       "en": "Enter m₁, m₂, v₁, v₁', v₂'. Add columns p before = m₁v₁ and p after = m₁v₁' + m₂v₂'."
      },
      {
       "vi": "Thêm cột Wđ trước, Wđ sau. Đại lượng nào luôn bằng nhau? Đại lượng nào chỉ bằng nhau khi va chạm đàn hồi?",
       "en": "Add KE before and after. Which quantity always matches? Which matches only in elastic collisions?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: p luôn bảo toàn. Wđ bảo toàn khi đàn hồi; va chạm mềm (0,25; 0,25) Wđ giảm từ 31,3 còn 15,6 mJ.",
      "en": "Sample result: p is always conserved. KE is conserved when elastic; in the inelastic (0.25; 0.25) case KE falls from 31.3 to 15.6 mJ."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật trên máng có ma sát nhỏ, p sau nhỏ hơn p trước khoảng 3 %. Kết luận?",
       "en": "On a real track with a little friction, p after is about 3 % below p before. Conclusion?"
      },
      "chon": [
       {
        "vi": "Ma sát là ngoại lực nhỏ; trong phạm vi sai số động lượng vẫn bảo toàn.",
        "en": "Friction is a small external force; within the uncertainty momentum is still conserved."
       },
       {
        "vi": "Định luật sai.",
        "en": "The law is wrong."
       },
       {
        "vi": "Động lượng luôn giảm.",
        "en": "Momentum always falls."
       },
       {
        "vi": "Phải bỏ số liệu.",
        "en": "Throw the data away."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Định luật đúng cho hệ kín; ma sát làm hệ không kín hoàn toàn.",
       "en": "The law holds for a closed system; friction makes it not quite closed."
      }
     }
    }
   ],
   "giang": [
    [
     "Momentum is always conserved; kinetic energy is not.",
     "Động lượng luôn bảo toàn; động năng thì không."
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
    "vi": "Định luật bảo toàn động lượng",
    "en": "Conservation of momentum"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Động lượng p = mv (kg·m/s), cùng hướng với vận tốc.",
       "en": "Momentum p = mv (kg·m/s), in the direction of the velocity."
      },
      {
       "vi": "Tổng động lượng của một hệ kín được bảo toàn: m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'.",
       "en": "The total momentum of a closed system is conserved: m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Hệ kín: không có ngoại lực hoặc ngoại lực cân bằng nhau.",
       "en": "A closed system has no external force, or the external forces cancel."
      },
      {
       "vi": "Va chạm đàn hồi: động năng bảo toàn. Va chạm mềm: hai vật dính nhau, một phần động năng chuyển thành nhiệt.",
       "en": "Elastic collision: kinetic energy is conserved. Inelastic collision: the objects stick together and some kinetic energy becomes heat."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "In a closed system, total momentum stays the same.",
     "Trong hệ kín, tổng động lượng không đổi."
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
     "momentum",
     "/məˈmentəm/",
     "động lượng"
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
      "vi": "Súng 4,0 kg bắn viên đạn 10 g với vận tốc 400 m/s. Tính vận tốc giật lùi của súng.",
      "en": "A 4.0 kg gun fires a 10 g bullet at 400 m/s. Find the gun's recoil velocity."
     }
    },
    {
     "ds": [
      {
       "vi": "Trước khi bắn: p = 0. Sau: m_đ·v_đ + M·V = 0.",
       "en": "Before firing: p = 0. After: m_b·v_b + M·V = 0."
      },
      {
       "vi": "V = −0,010 · 400/4,0 = −1,0 m/s: súng giật lùi 1,0 m/s.",
       "en": "V = −0.010 × 400/4.0 = −1.0 m/s: the gun recoils at 1.0 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "The bullet goes forward, the gun moves back.",
     "Đạn bay về trước, súng giật về sau."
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
      "vi": "Đề: hai xe 250 g, xe 1 chạy 0,50 m/s đâm vào xe 2 đứng yên rồi dính nhau. Chatbot: “Động năng bảo toàn: ½m₁v₁² = ½(m₁ + m₂)v² → v = 0,50·√(0,25/0,50) ≈ 0,35 m/s.”",
      "en": "Problem: two 250 g carts; cart 1 at 0.50 m/s hits stationary cart 2 and they stick. A chatbot: “KE is conserved: ½m₁v₁² = ½(m₁ + m₂)v² → v = 0.50 × √(0.25/0.50) ≈ 0.35 m/s.”"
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
        "vi": "Va chạm mềm không bảo toàn động năng; phải dùng bảo toàn động lượng.",
        "en": "An inelastic collision does not conserve kinetic energy; momentum conservation must be used."
       },
       {
        "vi": "Tính sai căn bậc hai.",
        "en": "It got the square root wrong."
       },
       {
        "vi": "Quên đổi gam sang kilôgam.",
        "en": "It forgot to convert grams to kilograms."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "m₁v₁ = (m₁ + m₂)v → v = 0,25 m/s, đúng như mô phỏng. Động năng giảm một nửa, chuyển thành nhiệt và âm thanh.",
       "en": "m₁v₁ = (m₁ + m₂)v → v = 0.25 m/s, as the simulation shows. Half the kinetic energy turns into heat and sound."
      }
     }
    }
   ],
   "giang": [
    [
     "Check which quantity is really conserved.",
     "Kiểm tra đại lượng nào thực sự bảo toàn."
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
       "vi": "Xe 2,0 kg chạy 3,0 m/s đâm vào xe 1,0 kg đứng yên, hai xe dính nhau. Vận tốc sau va chạm là",
       "en": "A 2.0 kg cart at 3.0 m/s hits a stationary 1.0 kg cart and they stick. Their velocity afterwards is"
      },
      "chon": [
       {
        "vi": "2,0 m/s.",
        "en": "2.0 m/s."
       },
       {
        "vi": "3,0 m/s.",
        "en": "3.0 m/s."
       },
       {
        "vi": "1,5 m/s.",
        "en": "1.5 m/s."
       },
       {
        "vi": "1,0 m/s.",
        "en": "1.0 m/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v = 2,0 · 3,0/3,0 = 2,0 m/s.",
       "en": "v = 2.0 × 3.0/3.0 = 2.0 m/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 29 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 29 practice test with solutions on Góc Lý Tin."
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
    "vi": "Động lượng trong đời sống",
    "en": "Momentum in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tên lửa: khí phụt ra phía sau với động lượng lớn, tên lửa nhận động lượng bằng như thế về phía trước, bay được cả trong chân không.",
       "en": "Rockets: gas thrown backwards with large momentum gives the rocket equal momentum forwards, even in a vacuum."
      },
      {
       "vi": "Tì báng súng sát vai để súng và người thành một khối lớn, vận tốc giật lùi nhỏ.",
       "en": "Holding a rifle firmly against the shoulder makes gun and body one large mass, so the recoil speed is small."
      },
      {
       "vi": "Xe tải va vào xe máy: động lượng xe tải lớn nên xe máy bị đẩy văng rất mạnh. Giữ khoảng cách an toàn.",
       "en": "A lorry hitting a motorbike: the lorry's large momentum throws the bike hard. Keep a safe distance."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao bơi thuyền, ta đẩy nước về sau thì thuyền tiến lên?",
      "en": "Discuss: why does pushing water backwards with an oar move the boat forwards?"
     }
    }
   ],
   "giang": [
    [
     "Push backwards to move forwards.",
     "Đẩy về sau để tiến về trước."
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
        "closed system (isolated system)",
        "hệ kín (hệ cô lập)"
       ],
       [
        "internal force",
        "nội lực"
       ],
       [
        "law of conservation of momentum",
        "định luật bảo toàn động lượng"
       ],
       [
        "total momentum",
        "động lượng toàn phần"
       ],
       [
        "elastic collision",
        "va chạm đàn hồi"
       ],
       [
        "(perfectly) inelastic collision / soft collision",
        "va chạm mềm (va chạm không đàn hồi)"
       ],
       [
        "recoil",
        "giật lùi, bật ngược"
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
       "vi": "Viết định luật bảo toàn động lượng bằng tiếng Anh.",
       "en": "Write the conservation of momentum in English."
      },
      {
       "vi": "Va chạm mềm có bảo toàn động năng không?",
       "en": "Does an inelastic collision conserve kinetic energy?"
      },
      {
       "vi": "Vật 2 kg chạy 5 m/s. Động lượng?",
       "en": "A 2 kg object moves at 5 m/s. Its momentum?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: p = 2 · 5 = 10 kg·m/s.",
      "en": "Answer to question 3: p = 2 × 5 = 10 kg·m/s."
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
      "vi": "Bài sau: thực hành xác định động lượng trước và sau va chạm. Về nhà làm đề tự luyện Bài 29 trên Góc Lý Tin.",
      "en": "Next: the momentum practical. At home, do the Lesson 29 practice test on Góc Lý Tin."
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
