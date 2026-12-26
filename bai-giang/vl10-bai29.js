/* Bài giảng song ngữ – Vật lí 10 – Bài 29. Định luật bảo toàn động lượng
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 29 Bảo toàn động lượng - kn.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10.
     Tiến trình bám PowerPoint: Vòng quay may mắn (6 câu ôn Bài 28) → đặt vấn đề “người bước từ thuyền lên bờ” →
     I.1 Hệ kín (Phiếu học tập số 1) → I.2 Định luật bảo toàn động lượng (Phiếu học tập số 2) →
     II. Các loại va chạm (Phiếu học tập số 3, 4+5: h.1 va chạm đàn hồi, h.2 va chạm mềm) → Luyện tập (giải thích thuyền lùi).
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 29; năng lực số 5.2.NC1b, 5.3.NC1a, 2.4.NC1a; mục tiêu tích hợp AI;
     khung 3439 NLd, NLa. Phụ lục yêu cầu thêm: chuyển động bằng phản lực (súng giật, tên lửa) → slide 16 (theo SGK và trang bài học).
   - Trang bài học bai/vl10-b29-bao-toan-dong-luong.json (tên tiếng Anh của bài, thuật ngữ, ví dụ súng, bao cát).
   Hình: dùng lại ../bai/hinh/vl10-b29-va-cham-mem.svg, ../bai/hinh/vl10-b29-phan-luc.svg;
   hình mới tự vẽ trong thư mục vl10-bai29/ (hai-loai-va-cham.svg, mo-hinh-du-bao.svg – sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Hình h.1, h.2 của Phiếu học tập số 3 (hai xe A, B) mất số liệu khi đọc PowerPoint → dùng SỐ LIỆU MINH HOẠ
     (m_A = m_B = 1 kg, v_A = 2 m/s, B đứng yên); kết luận giữ đúng PowerPoint (h.1: p, Wđ không đổi; h.2: p không đổi, Wđ giảm).
   - Vòng quay may mắn: Câu 6 của PowerPoint (hòn đá 5 kg, 72 km/h) có hai phương án cùng đúng (100 kg·m/s và 360 kg·km/h);
     ở đây đưa câu này vào Hộp quà, bỏ phương án kg·km/h. Câu 5 (“động lượng của hệ liên hệ chặt chẽ với…”) không rõ đáp án → không dùng.
     Ô chữ khởi động (MOMENTUM) là bản chuyển sang tiếng Anh các ý của 6 câu ôn Bài 28.
   - Ví dụ người nhảy từ thuyền (50 kg, 2 m/s; thuyền 100 kg) và số liệu thí nghiệm ở slide AI là số liệu minh hoạ.
   Rà soát 13/12/2026: tính lại mọi phép tính (ví dụ thuyền, hai xe, Phiếu 3, va chạm đàn hồi 1 kg – 2 kg, đạn – bao cát,
   súng giật, mô hình k ≈ 0,466, hộp quà, bài về nhà) – đều đúng; tiếng Anh: “size” → “magnitude” (3 chỗ); hình: thay 2 hình
   chung chỉ có tiếng Việt bằng bản sao song ngữ vl10-bai29/va-cham-mem.svg, vl10-bai29/phan-luc.svg; thêm slide 15 thí
   nghiệm (them): PhET Collision Lab (Explore 1D, Elasticity 100% / 0%) + video YouTube “Collisions Demo: Two Carts”
   (Physics Demos); các slide sau lùi 1 số, đã sửa các chỗ nhắc số slide; thêm khbd 8 hoạt động (số slide trong ghi chú này
   đã theo cách đánh số mới, sau khi thêm slide Từ vựng).
   Thầy xem lại: video hai xe lăn cần xem trước để chọn đoạn; tiết 2 (slide 12–23) dự kiến 54 phút kể cả 2 slide thêm (9 phút).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (25'), HĐ2.2. (13'), HĐ2.3. (20'), HĐ3. (15'), HĐ4. (10'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai29",
 "tomTat": "../#/bai/bai-29-dinh-luat-bao-toan-dong-luong",
 "tieuDe": {
  "vi": "Bài 29. Định luật bảo toàn động lượng",
  "en": "Lesson 29. Law of conservation of momentum"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 29 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET Collision Lab và video; một bảng tính trực tuyến chung của lớp (mỗi nhóm một trang).",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for PhET Collision Lab and the video; one shared online spreadsheet (one sheet per group)."
    },
    {
     "vi": "Phiếu học tập số 1, 2, 3 (theo PowerPoint của thầy); bộ thẻ ghép Anh – Việt, thẻ Đúng/Sai.",
     "en": "Worksheets 1, 2 and 3 (from the teacher's PowerPoint); English–Vietnamese word cards, TRUE/FALSE cards."
    },
    {
     "vi": "Dụng cụ minh hoạ nhanh: vài quả bóng bay; hai xe đồ chơi nối bằng lò xo nén và sợi chỉ (nếu có), thước, đồng hồ bấm giây.",
     "en": "Quick demos: some balloons; two toy carts with a compressed spring tied by a thread (if available), a ruler, a stopwatch."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 28 (p⃗ = m v⃗, F⃗Δt = Δp⃗) và định luật III Newton; mỗi nhóm một điện thoại/máy tính bảng có mạng để mở mô phỏng và bảng tính chung.",
     "en": "Review Lesson 28 (p⃗ = m v⃗, F⃗Δt = Δp⃗) and Newton's third law; one phone or tablet with Internet per group for the simulation and the shared spreadsheet."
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
     "vi": "Hoạt động 1. Mở đầu: Vì sao thuyền lùi khi người bước lên bờ? (7 phút)",
     "en": "Activity 1. Warm-up: why does a boat move back when someone steps ashore? (7 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn kiến thức Bài 28; tạo tình huống có vấn đề “vì sao thuyền lùi khi người bước lên bờ”.",
     "en": "Review Lesson 28; raise the question “why does the boat move back when a person steps onto the shore?”."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; ô chữ 8 hàng ôn Bài 28, từ khoá MOMENTUM; tình huống người bước từ thuyền lên bờ.",
     "en": "Objectives, digital skills and AI; an 8-row crossword reviewing Lesson 28 (keyword MOMENTUM); the boat problem."
    },
    "sanPham": {
     "vi": "Từ khoá MOMENTUM; dự đoán của học sinh về chuyển động của thuyền (ghi ở góc bảng).",
     "en": "The keyword MOMENTUM; students' predictions about the boat (on a corner of the board)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia 4 đội chơi ô chữ (slide 5, 4 phút): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm; nêu tình huống thuyền (slide 6, 3 phút).",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams for the crossword (slide 5, 4 minutes): an answer in English scores 2 points, in Vietnamese 1 point; T presents the boat problem (slide 6, 3 minutes).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 29: the law of conservation of momentum.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 29: Định luật bảo toàn động lượng."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Let's play a crossword. Choose a row and answer in English.",
        "Cùng chơi ô chữ. Chọn một hàng và trả lời bằng tiếng Anh."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, thảo luận 15 giây, đánh vần đáp án bằng tiếng Anh; sau đó thảo luận cặp 1 phút về chiếc thuyền.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a row, discuss for 15 seconds and spell the answer in English; then Ss discuss the boat problem in pairs for 1 minute.",
      "noi": [
       [
        "Listen and repeat: conservation, inelastic collision, recoil.",
        "Nghe và nhắc lại: conservation, inelastic collision, recoil."
       ],
       [
        "Spell the word, please.",
        "Em đánh vần từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội đúng mở hàng, cộng điểm; vài cặp nêu dự đoán, lớp chọn đáp án câu hỏi nhanh.",
      "en": "The team with the right answer opens the row and scores; a few pairs give their predictions and the class chooses the answer to the quick question.",
      "noi": [
       [
        "What do you think will happen to the boat?",
        "Các em nghĩ chiếc thuyền sẽ thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi dự đoán lên góc bảng, chưa kết luận; dẫn dắt: cần biết động lượng của hệ thay đổi thế nào khi các vật tương tác.",
      "en": "T writes the predictions on a corner of the board without concluding; T leads in: we need to know how the momentum of a system changes when the objects interact.",
      "noi": [
       [
        "Let's keep your predictions here. We will check them later.",
        "Giữ các dự đoán ở đây. Lát nữa ta kiểm tra."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Hệ kín và định luật bảo toàn động lượng (25 phút)",
     "en": "Activity 2.1. Closed systems and the law of conservation of momentum (25 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được thế nào là hệ kín, nhận diện hệ kín gần đúng trong thực tế; thiết lập và phát biểu định luật bảo toàn động lượng, liên hệ định luật II Newton (F⃗ = Δp⃗/Δt); vận dụng giải bài toán đơn giản.",
     "en": "Say what a closed system is and recognise one in real life; derive and state the law, linked to Newton's second law (F⃗ = Δp⃗/Δt); use it in simple problems."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 1 (3 câu về hệ kín); hai trường hợp coi gần đúng là hệ kín; Phiếu học tập số 2 (từ định luật III, II Newton đến Δp⃗ = 0⃗); m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′, 4 bước giải; ví dụ thuyền lùi (−1 m/s) và hai xe dính nhau (1 m/s).",
     "en": "Worksheet 1 (closed systems); two cases treated as closed; Worksheet 2 (from Newton's third and second laws to Δp⃗ = 0⃗); the law and 4 steps; the boat (−1 m/s) and two carts sticking together (1 m/s)."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 1, 2 hoàn chỉnh; định luật và 4 bước giải trong vở; lời giải hai ví dụ; câu trả lời cho tình huống thuyền.",
     "en": "Completed Worksheets 1 and 2; the law and 4 steps in notebooks; solutions to the two examples; the answer to the boat problem."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập số 1 theo cặp (slide 7, 6 phút), giảng hệ kín gần đúng (slide 8, 4 phút); giao Phiếu học tập số 2 theo nhóm 4 (slide 9, 7 phút); phát biểu định luật (slide 10, 5 phút); giao ví dụ 1, 2 (slide 11, 8 phút).",
      "en": "T gives Worksheet 1 to pairs (slide 7, 6 minutes) and explains systems that can be treated as closed (slide 8, 4 minutes); T gives Worksheet 2 to groups of four (slide 9, 7 minutes); T states the law (slide 10, 5 minutes); T gives examples 1 and 2 (slide 11, 8 minutes).",
      "noi": [
       [
        "Work in pairs. Read Part I and complete Worksheet 1.",
        "Làm việc theo cặp. Đọc mục I và hoàn thành Phiếu học tập số 1."
       ],
       [
        "Now work in groups of four. Use Newton's third law and second law to complete Worksheet 2.",
        "Bây giờ làm nhóm bốn. Dùng định luật III và II Newton để hoàn thành Phiếu học tập số 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK mục I, trả lời phiếu; nhóm biến đổi từng bước từ F⃗₁₂ = −F⃗₂₁ đến Δp⃗₁ + Δp⃗₂ = 0⃗; cá nhân giải ví dụ 2 trước khi xem bảng.",
      "en": "Ss read Part I of the textbook and answer the worksheet; groups work step by step from F⃗₁₂ = −F⃗₂₁ to Δp⃗₁ + Δp⃗₂ = 0⃗; each student solves example 2 before looking at the board.",
      "noi": [
       [
        "Start from F one two equals minus F two one.",
        "Bắt đầu từ F một hai bằng trừ F hai một."
       ],
       [
        "You have seven minutes. Please start now.",
        "Các em có bảy phút. Bắt đầu nào."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp/nhóm trình bày phiếu; một học sinh đọc to công thức bằng tiếng Anh (“m one v one plus…”); một học sinh giải ví dụ 2 trên bảng.",
      "en": "A representative of each pair or group presents the worksheet; one student reads the formula aloud in English (“m one v one plus…”); one student solves example 2 on the board.",
      "noi": [
       [
        "Can you read the law aloud in English?",
        "Em đọc to định luật bằng tiếng Anh được không?"
       ],
       [
        "Do you agree with her answer? Why or why not?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật và 4 bước giải (xác định hệ kín – chọn chiều dương – p trước = p sau – kết luận chiều); trả lời tình huống thuyền: V⃗ = −(m/M)v⃗, thuyền lùi xa bờ. Hết tiết 1.",
      "en": "T finalises the law and the 4 steps (identify the closed system – choose the positive direction – total momentum before = total momentum after – state the direction); T answers the boat problem: V⃗ = −(m/M)v⃗, so the boat moves away from the shore. End of period 1.",
      "noi": [
       [
        "The total momentum of a closed system is conserved.",
        "Động lượng toàn phần của một hệ kín được bảo toàn."
       ],
       [
        "The minus sign means the boat moves in the opposite direction to the person.",
        "Dấu trừ nghĩa là thuyền chuyển động ngược chiều với người."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Vận dụng định luật (13 phút)",
     "en": "Activity 2.2. Using the law (13 min)"
    },
    "slide": [
     11,
     11
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Nêu được thế nào là hệ kín, nhận diện hệ kín gần đúng trong thực tế; thiết lập và phát biểu định luật bảo toàn động lượng, liên hệ định luật II Newton (F⃗ = Δp⃗/Δt); vận dụng giải bài toán đơn giản.",
     "en": "Say what a closed system is and recognise one in real life; derive and state the law, linked to Newton's second law (F⃗ = Δp⃗/Δt); use it in simple problems."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 1 (3 câu về hệ kín); hai trường hợp coi gần đúng là hệ kín; Phiếu học tập số 2 (từ định luật III, II Newton đến Δp⃗ = 0⃗); m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′, 4 bước giải; ví dụ thuyền lùi (−1 m/s) và hai xe dính nhau (1 m/s).",
     "en": "Worksheet 1 (closed systems); two cases treated as closed; Worksheet 2 (from Newton's third and second laws to Δp⃗ = 0⃗); the law and 4 steps; the boat (−1 m/s) and two carts sticking together (1 m/s)."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 1, 2 hoàn chỉnh; định luật và 4 bước giải trong vở; lời giải hai ví dụ; câu trả lời cho tình huống thuyền.",
     "en": "Completed Worksheets 1 and 2; the law and 4 steps in notebooks; solutions to the two examples; the answer to the boat problem."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập số 1 theo cặp (slide 7, 6 phút), giảng hệ kín gần đúng (slide 8, 4 phút); giao Phiếu học tập số 2 theo nhóm 4 (slide 9, 7 phút); phát biểu định luật (slide 10, 5 phút); giao ví dụ 1, 2 (slide 11, 8 phút).",
      "en": "T gives Worksheet 1 to pairs (slide 7, 6 minutes) and explains systems that can be treated as closed (slide 8, 4 minutes); T gives Worksheet 2 to groups of four (slide 9, 7 minutes); T states the law (slide 10, 5 minutes); T gives examples 1 and 2 (slide 11, 8 minutes).",
      "noi": [
       [
        "Work in pairs. Read Part I and complete Worksheet 1.",
        "Làm việc theo cặp. Đọc mục I và hoàn thành Phiếu học tập số 1."
       ],
       [
        "Now work in groups of four. Use Newton's third law and second law to complete Worksheet 2.",
        "Bây giờ làm nhóm bốn. Dùng định luật III và II Newton để hoàn thành Phiếu học tập số 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK mục I, trả lời phiếu; nhóm biến đổi từng bước từ F⃗₁₂ = −F⃗₂₁ đến Δp⃗₁ + Δp⃗₂ = 0⃗; cá nhân giải ví dụ 2 trước khi xem bảng.",
      "en": "Ss read Part I of the textbook and answer the worksheet; groups work step by step from F⃗₁₂ = −F⃗₂₁ to Δp⃗₁ + Δp⃗₂ = 0⃗; each student solves example 2 before looking at the board.",
      "noi": [
       [
        "Start from F one two equals minus F two one.",
        "Bắt đầu từ F một hai bằng trừ F hai một."
       ],
       [
        "You have seven minutes. Please start now.",
        "Các em có bảy phút. Bắt đầu nào."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp/nhóm trình bày phiếu; một học sinh đọc to công thức bằng tiếng Anh (“m one v one plus…”); một học sinh giải ví dụ 2 trên bảng.",
      "en": "A representative of each pair or group presents the worksheet; one student reads the formula aloud in English (“m one v one plus…”); one student solves example 2 on the board.",
      "noi": [
       [
        "Can you read the law aloud in English?",
        "Em đọc to định luật bằng tiếng Anh được không?"
       ],
       [
        "Do you agree with her answer? Why or why not?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật và 4 bước giải (xác định hệ kín – chọn chiều dương – p trước = p sau – kết luận chiều); trả lời tình huống thuyền: V⃗ = −(m/M)v⃗, thuyền lùi xa bờ. Hết tiết 1.",
      "en": "T finalises the law and the 4 steps (identify the closed system – choose the positive direction – total momentum before = total momentum after – state the direction); T answers the boat problem: V⃗ = −(m/M)v⃗, so the boat moves away from the shore. End of period 1.",
      "noi": [
       [
        "The total momentum of a closed system is conserved.",
        "Động lượng toàn phần của một hệ kín được bảo toàn."
       ],
       [
        "The minus sign means the boat moves in the opposite direction to the person.",
        "Dấu trừ nghĩa là thuyền chuyển động ngược chiều với người."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Va chạm đàn hồi và va chạm mềm (20 phút)",
     "en": "Activity 2.3. Elastic and inelastic collisions (20 min)"
    },
    "slide": [
     12,
     16
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Phân biệt va chạm đàn hồi và va chạm mềm qua động lượng, động năng; giải bài toán va chạm (cơ bản và kết hợp cơ năng); kiểm chứng định luật bằng mô phỏng và video. Giải thích nguyên lí chuyển động của tên lửa, súng bị giật khi bắn bằng định luật bảo toàn động lượng.",
     "en": "Tell elastic from inelastic collisions using momentum and kinetic energy; solve collision problems (basic and combined with mechanical energy); test the law with a simulation and a video. Explain gun recoil and rocket motion with the law of conservation of momentum."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 3 (h.1, h.2: p và W_đ trước, sau); định nghĩa hai loại va chạm, v = (m₁v₁ + m₂v₂)/(m₁ + m₂); bài va chạm đàn hồi (v₂′ = 2 m/s); đạn găm bao cát (2 m/s; 0,2 m); PhET Collision Lab và video hai xe lăn. m·v⃗ + M·V⃗ = 0⃗ → V⃗ = −(m/M)v⃗; súng 4 kg bắn đạn 20 g, 600 m/s → giật lùi 3 m/s; tên lửa bay trong chân không; thả bóng bay.",
     "en": "Worksheet 3 (h.1, h.2: p and KE before and after); the two kinds of collision, v = (m₁v₁ + m₂v₂)/(m₁ + m₂); an elastic problem (v₂′ = 2 m/s); the bullet and sandbag (2 m/s; 0.2 m); PhET Collision Lab and the two-cart video. m·v⃗ + M·V⃗ = 0⃗ → V⃗ = −(m/M)v⃗; a 4 kg gun fires a 20 g bullet at 600 m/s and recoils at 3 m/s; rockets in space; the balloon demo."
    },
    "sanPham": {
     "vi": "Bảng số liệu Phiếu học tập số 3; bảng so sánh hai loại va chạm; lời giải bài đạn – bao cát; dự đoán được mô phỏng xác nhận (−1 m/s, 2 m/s; 1 m/s, mất 3 J). Lời giải bài súng giật (động lượng đạn 12 kg·m/s, súng −12 kg·m/s); giải thích vì sao tì chặt báng súng, vì sao tên lửa không cần không khí.",
     "en": "The Worksheet 3 table; the comparison of the two collisions; the sandbag solution; predictions confirmed by the simulation (−1 m/s, 2 m/s; 1 m/s, 3 J lost). The recoil solution (bullet 12 kg m/s, gun −12 kg m/s); explanations of holding the gun tightly and why rockets need no air."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 1, 2 làm hình h.1, nhóm 3, 4 làm hình h.2 (slide 12, 6 phút); chốt định nghĩa và giao bài va chạm đàn hồi (slide 13, 6 phút); giao bài đạn – bao cát (slide 14, 5 phút); slide 15 (phần thêm, 5 phút): yêu cầu dự đoán trước khi chạy mô phỏng và xem video. GV thả một quả bóng bay đã thổi căng, hỏi “Why does it fly forwards?”; giao bài súng giật lùi theo cặp (slide 16, 5 phút).",
      "en": "T asks groups 1 and 2 to work on picture h.1 and groups 3 and 4 on picture h.2 (slide 12, 6 minutes); T finalises the definitions and gives the elastic collision problem (slide 13, 6 minutes); T gives the bullet-and-sandbag problem (slide 14, 5 minutes); slide 15 (extra, 5 minutes): T asks Ss to predict before running the simulation and playing the video. T releases a blown-up balloon and asks “Why does it fly forwards?”; T gives the gun recoil problem to pairs (slide 16, 5 minutes).",
      "noi": [
       [
        "Groups 1 and 2, look at picture h.1. Groups 3 and 4, look at picture h.2.",
        "Nhóm 1, 2 xem hình h.1. Nhóm 3, 4 xem hình h.2."
       ],
       [
        "Calculate the total momentum and the kinetic energy before and after the collision.",
        "Tính động lượng toàn phần và động năng trước và sau va chạm."
       ],
       [
        "Look at this balloon. Why does it fly forwards?",
        "Nhìn quả bóng bay này. Vì sao nó bay về phía trước?"
       ],
       [
        "Work in pairs. Calculate the recoil velocity of the gun.",
        "Làm việc theo cặp. Tính vận tốc giật lùi của súng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính p, W_đ trước và sau, ghi lên bảng phụ; cá nhân giải bài đạn – bao cát (đổi 10 g = 0,01 kg); học sinh ghi dự đoán, quan sát số liệu trên mô phỏng khi đổi Elasticity 100% → 0%. Học sinh quan sát bóng bay, giải bài súng giật, trả lời câu hỏi nhanh về tì báng súng.",
      "en": "Groups calculate p and the kinetic energy before and after and write them on a mini-board; each student solves the bullet-and-sandbag problem (convert 10 g = 0.01 kg); Ss write a prediction and watch the data in the simulation when Elasticity changes from 100% to 0%. Ss watch the balloon, solve the recoil problem and answer the quick question about holding the gun tightly against the shoulder.",
      "noi": [
       [
        "Remember to convert grams into kilograms.",
        "Nhớ đổi gam ra kilôgam."
       ],
       [
        "Let's make a prediction before we run the simulation.",
        "Hãy dự đoán trước khi chạy mô phỏng."
       ],
       [
        "Before the shot, the total momentum is zero.",
        "Trước khi bắn, động lượng toàn phần bằng không."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm 1 và nhóm 3 trình bày, lớp so sánh hai cột; một học sinh giải bài bao cát; cả lớp đọc to số liệu mô phỏng bằng tiếng Anh. Một cặp trình bày lời giải; học sinh trả lời câu hỏi tên lửa bằng tiếng Anh ngắn (“It pushes the gas backwards”).",
      "en": "Representatives of groups 1 and 3 present and the class compares the two columns; one student solves the sandbag problem; the class reads the simulation data aloud in English. One pair presents the solution; Ss answer the rocket question in short English sentences (“It pushes the gas backwards”).",
      "noi": [
       [
        "Is the kinetic energy the same before and after? What about the momentum?",
        "Động năng trước và sau có bằng nhau không? Còn động lượng thì sao?"
       ],
       [
        "How does a rocket move in space?",
        "Tên lửa chuyển động trong vũ trụ thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: động lượng của hệ kín luôn bảo toàn; va chạm đàn hồi bảo toàn cả động năng, va chạm mềm động năng giảm (chuyển thành nhiệt, biến dạng). Thiếu giờ thì bỏ slide 15 hoặc chỉ chạy mô phỏng. GV chốt: hệ ban đầu đứng yên tách thành hai phần thì hai phần chuyển động ngược chiều, V = mv/M; tên lửa bay được trong vũ trụ.",
      "en": "T concludes: the momentum of a closed system is always conserved; in an elastic collision the kinetic energy is also conserved, in an inelastic collision the kinetic energy decreases (it becomes heat and deformation). If time is short, T skips slide 15 or only runs the simulation. T concludes: when a system at rest splits into two parts, the parts move in opposite directions, V = mv/M; a rocket can fly in space.",
      "noi": [
       [
        "In an elastic collision, both momentum and kinetic energy are conserved.",
        "Trong va chạm đàn hồi, cả động lượng và động năng đều được bảo toàn."
       ],
       [
        "In an inelastic collision, the objects stick together and the kinetic energy decreases.",
        "Trong va chạm mềm, các vật dính vào nhau và động năng giảm."
       ],
       [
        "The gun recoils because the total momentum must stay zero.",
        "Súng giật lùi vì động lượng toàn phần phải luôn bằng không."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (15 phút)",
     "en": "Activity 3. Practice (15 min)"
    },
    "slide": [
     17,
     19
    ],
    "tiet": 2,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Dùng mô phỏng PhET khảo sát va chạm, nhận diện điều kiện hệ kín (5.2.NC1b); thu thập, xử lí số liệu phản lực (5.3.NC1a); cộng tác qua bảng tính trực tuyến (2.4.NC1a); chỉnh tham số mô hình dự báo cho khớp lí thuyết (NLd); phân tích vai trò hệ thống AI an toàn (NLa). Vận dụng định luật vào bài toán va chạm, giật lùi; củng cố từ vựng tiếng Anh.",
     "en": "Use PhET to study collisions; collect and process jet-propulsion data; work together in an online spreadsheet; adjust a prediction model's parameter; discuss AI safety systems. Use the law in collision and recoil problems; practise the English words."
    },
    "noiDung": {
     "vi": "Nhiệm vụ 4 bước với PhET và bảng tính chung; thí nghiệm hai xe đồ chơi đẩy nhau (m₁s₁ ≈ m₂s₂); mô hình v′ = k·v₁ (k đo ≈ 0,47; lí thuyết 0,5); phanh khẩn cấp tự động, điều khiển quỹ đạo tên lửa. 8 hộp: động lượng hòn đá (100 kg·m/s), hệ kín, va chạm mềm (1 m/s; 8 J → 2 J), trao đổi vận tốc, súng giật (1 m/s), đọc công thức, tên lửa.",
     "en": "The 4-step PhET and spreadsheet task; two toy carts pushed apart (m₁s₁ ≈ m₂s₂); the model v′ = k·v₁ (measured k ≈ 0.47, theory 0.5); automatic emergency braking and rocket guidance. 8 boxes: the stone (100 kg m/s), closed system, an inelastic collision (1 m/s; 8 J → 2 J), swapping velocities, recoil (1 m/s), reading the formula, rockets."
    },
    "sanPham": {
     "vi": "Trang tính của từng nhóm (p trước, p sau, W_đ); nhận xét vì sao k đo nhỏ hơn 0,5; ý kiến nhóm về trách nhiệm của người lái khi có hệ thống AI. Đáp án các hộp; điểm các đội.",
     "en": "Each group's sheet (p before, p after, KE); a comment on why the measured k is below 0.5; the group's view on drivers' responsibility with AI systems. Box answers; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ PhET + bảng tính (slide 17, 5 phút; mỗi nhóm một trang tính) và nhiệm vụ mô hình dự báo (slide 18, 5 phút). Lớp không có mạng: GV chiếu mô phỏng, dùng số liệu slide 12–13 và bảng giấy. GV tổ chức trò chơi 4 đội (slide 19, 5 phút): mỗi đội chọn hộp, có 20 giây thảo luận.",
      "en": "T gives the PhET and spreadsheet task (slide 17, 5 minutes; one sheet per group) and the prediction model task (slide 18, 5 minutes). Classes without Internet: T shows the simulation and Ss use the data on slides 12–13 and a paper table. T organises the game for 4 teams (slide 19, 5 minutes): each team chooses a box and has 20 seconds to discuss.",
      "noi": [
       [
        "Open the simulation. Set the elasticity to one hundred percent, then to zero percent.",
        "Mở mô phỏng. Đặt độ đàn hồi 100%, rồi 0%."
       ],
       [
        "Type your data into your group's sheet.",
        "Nhập số liệu vào trang tính của nhóm."
       ],
       [
        "Choose a box. You have twenty seconds to discuss with your team.",
        "Chọn một hộp. Các em có hai mươi giây để bàn với đội."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đặt Elasticity 100% và 0%, ghi số liệu, tính trên bảng tính; đọc sơ đồ mô hình, giải thích độ lệch 7%; thảo luận câu hỏi “should we trust a model that disagrees with the law?”. Đội giải nhanh trên giấy nháp, trả lời bằng tiếng Anh hoặc tiếng Việt.",
      "en": "Groups set Elasticity to 100% and 0%, record the data and calculate in the spreadsheet; they read the model diagram and explain the 7% difference; they discuss the question “should we trust a model that disagrees with the law?”. Teams solve quickly on scrap paper and answer in English or Vietnamese.",
      "noi": [
       [
        "Why is the measured k smaller than nought point five?",
        "Vì sao k đo được nhỏ hơn 0,5?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm chiếu trang tính hoặc đọc kết quả; đại diện nêu nguyên nhân sai lệch (ma sát) và ý kiến về phanh tự động. Đội trả lời; trả lời tiếng Anh đúng được 2 điểm.",
      "en": "Groups show their sheet or read their results; a representative gives the cause of the difference (friction) and the group's view on automatic braking. A team answers; a correct answer in English scores 2 points.",
      "noi": [
       [
        "I think the difference is because of friction.",
        "Em nghĩ sai lệch là do ma sát."
       ],
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhấn mạnh trung thực với số liệu: không sửa số cho khớp lí thuyết mà giải thích sai lệch; AI hỗ trợ nhưng con người chịu trách nhiệm. Thiếu giờ: giao phần bảng tính về nhà. GV sửa lỗi thường gặp: quên đổi km/h, g; quên dấu khi hai vật ngược chiều; dùng bảo toàn động năng cho va chạm mềm.",
      "en": "T stresses honesty with data: do not change the numbers to fit the theory, explain the difference instead; AI helps, but people are responsible. If time is short, the spreadsheet part becomes homework. T corrects common mistakes: forgetting to convert km/h and grams; forgetting the signs when two objects move in opposite directions; using conservation of kinetic energy for an inelastic collision.",
      "noi": [
       [
        "Never change your data to fit the theory. Explain the difference.",
        "Không bao giờ sửa số liệu cho khớp lí thuyết. Hãy giải thích sai lệch."
       ],
       [
        "Almost right – check your units.",
        "Gần đúng rồi – kiểm tra lại đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: chuyển động bằng phản lực (10 phút)",
     "en": "Activity 4. Application: jet propulsion (10 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Giải thích hiện tượng trong an toàn giao thông, thể thao bằng định luật; ý thức trách nhiệm khi tham gia giao thông. Hệ thống kiến thức, thuật ngữ; kiểm tra nhanh; giao dự án nhóm và bài tập.",
     "en": "Explain road safety and sport with the law; be responsible on the road. Sum up knowledge and vocabulary; quick check; give the group project and homework."
    },
    "noiDung": {
     "vi": "Xe chở quá tải, bi-a/bowling, buộc thuyền trước khi lên bờ, vòi cứu hoả. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); Ghi nhớ; dự án nhóm trên tài liệu trực tuyến; bài tập về nhà (đáp số 1 m/s theo chiều xe 3 kg).",
     "en": "Overloaded lorries, snooker and bowling, tying a boat before stepping off, fire hoses. Match the cards; true or false (extra); Remember box; a group project on a shared online document; homework (1 m/s, in the 3 kg cart's direction)."
    },
    "sanPham": {
     "vi": "Mỗi học sinh nêu một ví dụ động lượng trong đời sống; đáp án câu hỏi buộc thuyền. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Each student gives one real-life example; the answer about tying the boat. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu các ví dụ (slide 20, 3 phút), yêu cầu: “Tell your partner one example of momentum in your life.” GV tổ chức ghép thẻ (slide 21, 3 phút) – kiểm tra nhanh từ khoá của bảng từ vựng; đúng/sai nếu còn giờ (slide 22, 4 phút); chiếu tổng kết (slide 23, 2 phút).",
      "en": "T shows the examples (slide 20, 3 minutes) and asks: “Tell your partner one example of momentum in your life.” T organises the card-matching game (slide 21, 3 minutes) as a quick check of the key words in the vocabulary list; true or false if there is time (slide 22, 4 minutes); T shows the summary (slide 23, 2 minutes).",
      "noi": [
       [
        "Tell your partner one example of momentum in your life.",
        "Kể cho bạn bên cạnh một ví dụ về động lượng trong đời sống."
       ],
       [
        "Let's check the key words. Come to the board and match the cards.",
        "Cùng kiểm tra từ khoá. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, chọn đáp án câu hỏi nhanh. Mỗi đội cử một bạn lên ghép, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai, sửa câu sai.",
      "en": "Ss discuss in pairs for 1 minute and choose the answer to the quick question. Each team sends one student to match the cards and read the English word aloud; the class shows TRUE/FALSE cards and corrects the false statements.",
      "noi": [
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai, ba học sinh trả lời bằng tiếng Anh ngắn. Đội nhanh, đúng được khen.",
      "en": "Two or three Ss answer in short English sentences. The fastest team with correct answers is praised.",
      "noi": [
       [
        "Why should you tie a boat before you step onto the shore?",
        "Vì sao nên buộc thuyền trước khi bước lên bờ?"
       ],
       [
        "Well done! That's exactly right.",
        "Giỏi lắm! Hoàn toàn chính xác."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: không chở quá tải, đi đúng tốc độ; liên hệ trách nhiệm khi tham gia giao thông. GV tổng kết, giao dự án nhóm (2.4.NC1a), hoàn thành bảng tính, bài tập; dặn đọc trước Bài 30 (thực hành); chào lớp (slide 24).",
      "en": "T concludes: do not overload vehicles and keep to the speed limit; T links this to our responsibility on the road. T sums up and gives the group project (2.4.NC1a), the spreadsheet to finish and the homework problem; T asks Ss to read Lesson 30 (practical) before the next lesson; T says goodbye (slide 24).",
      "noi": [
       [
        "A heavy, fast vehicle has a large momentum. Be careful on the road.",
        "Xe nặng, chạy nhanh có động lượng lớn. Hãy cẩn thận khi tham gia giao thông."
       ],
       [
        "To sum up, the total momentum of a closed system is conserved.",
        "Tóm lại, động lượng toàn phần của hệ kín được bảo toàn."
       ],
       [
        "For homework, please do the problem on the slide. See you next time.",
        "Về nhà làm bài tập trên slide. Hẹn gặp lại."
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
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 29 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 29 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "In Lesson 28 we learnt about momentum. Today we learn a very important law: the law of conservation of momentum.",
     "Ở Bài 28 ta đã học động lượng. Hôm nay ta học một định luật rất quan trọng: định luật bảo toàn động lượng."
    ],
    [
     "This law explains collisions, guns and rockets.",
     "Định luật này giải thích va chạm, súng và tên lửa."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 29, please.",
     "Các em mở sách đến Bài 29."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "momentum",
     "/məˈmentəm/",
     "động lượng"
    ],
    [
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "law",
     "/lɔː/",
     "định luật"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 29). Tiết 1: từ vựng (slide 4), khởi động (ô chữ ôn Bài 28), đặt vấn đề, I.1 Hệ kín, I.2 Định luật bảo toàn động lượng, ví dụ (slide 1–11). Tiết 2: II. Va chạm đàn hồi và va chạm mềm, chuyển động bằng phản lực, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 12–23). Nếu thiếu giờ: hoạt động PhET (slide 17) giao nhóm làm ở nhà, nộp bảng tính chung; slide 15 (thí nghiệm) và slide 22 là phần thêm. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nhận diện được điều kiện áp dụng định luật (hệ kín) trong các tình huống thực tế.",
       "en": "Recognise when we can use the law (a closed system) in real situations."
      },
      {
       "vi": "Phát biểu được định luật bảo toàn động lượng và mối liên hệ với định luật II Newton (lực tổng hợp là tốc độ thay đổi động lượng).",
       "en": "State the law of conservation of momentum and link it to Newton's second law (the net force is the rate of change of momentum)."
      },
      {
       "vi": "Phân biệt và giải được bài toán va chạm mềm (hai vật dính vào nhau) và va chạm đàn hồi.",
       "en": "Tell inelastic collisions (the objects stick together) from elastic collisions, and solve problems about them."
      },
      {
       "vi": "Giải thích được nguyên lí chuyển động của tên lửa, súng bị giật khi bắn.",
       "en": "Explain how a rocket moves and why a gun recoils when it fires."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: giải bài toán va chạm và chuyển động bằng phản lực; giải thích hiện tượng trong an toàn giao thông, thể thao; thiết kế phương án thí nghiệm kiểm chứng định luật; dùng công nghệ thu thập, xử lí số liệu.",
      "en": "**Skills**: solve problems about collisions and jet propulsion; explain things in road safety and sport; plan an experiment to test the law; use technology to collect and process data."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: chăm chỉ tìm tòi; trung thực, khách quan khi ghi số liệu (kể cả khi có sai số); có trách nhiệm khi tham gia giao thông.",
      "en": "**Attitudes**: work hard and find out more; record data honestly, even when it has errors; be responsible on the road."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "First we learn what a closed system is. Then we learn the law and two kinds of collisions.",
     "Trước hết ta học hệ kín là gì. Sau đó học định luật và hai loại va chạm."
    ],
    [
     "At the end, you can explain why a gun recoils and how a rocket flies.",
     "Cuối bài, em giải thích được vì sao súng giật lùi và tên lửa bay thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Can you guess: does a rocket need air to push on?",
     "Em thử đoán: tên lửa có cần không khí để đẩy vào không?",
     "No – we will see why today (không, hôm nay sẽ rõ)."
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
     "closed system",
     "/kləʊzd ˈsɪstəm/",
     "hệ kín"
    ],
    [
     "collision",
     "/kəˈlɪʒn/",
     "va chạm"
    ],
    [
     "recoil",
     "/rɪˈkɔɪl/",
     "giật lùi"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I, giữ đúng ý. Ý “thiết kế phương án thí nghiệm xác định động lượng trước và sau va chạm” sẽ làm kĩ ở Bài 30 (thực hành); ở bài này chỉ giới thiệu qua mô phỏng (slide 15, 17) – theo phụ lục."
  },
  {
   "phut": 1,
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
    }
   ],
   "giang": [
    [
     "Today we use a simulation, a shared spreadsheet and a simple prediction model.",
     "Hôm nay ta dùng mô phỏng, bảng tính chung và một mô hình dự báo đơn giản."
    ],
    [
     "A model is only good when it agrees with the law of physics.",
     "Một mô hình chỉ tốt khi nó phù hợp với định luật vật lí."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever used a PhET simulation?",
     "Em đã từng dùng mô phỏng PhET chưa?",
     "Yes/No – free simulations for physics (mô phỏng miễn phí)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "sự dự báo"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 5.2.NC1b, 5.3.NC1a, 2.4.NC1a; mục tiêu tích hợp AI; khung 3439 NLd, NLa). Thực hiện ở slide 16 (phản lực), slide 17 (PhET + bảng tính chung) và slide 18 (mô hình dự báo, hệ thống an toàn)."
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
        "closed system (isolated system)",
        "hệ kín (hệ cô lập)",
        "A closed system is a group of interacting objects on which no external force acts, or on which the external forces balance out."
       ],
       [
        "internal force",
        "nội lực",
        "Within a closed system, only internal forces act between the objects, and these obey Newton's third law in action–reaction pairs."
       ],
       [
        "law of conservation of momentum",
        "định luật bảo toàn động lượng",
        "The law of conservation of momentum states that the total momentum of a closed system is conserved."
       ],
       [
        "total momentum",
        "động lượng toàn phần",
        "The total momentum of a system is the vector sum of the momenta of all the objects in the system."
       ],
       [
        "elastic collision",
        "va chạm đàn hồi",
        "In an elastic collision, the colliding objects separate afterwards and the total kinetic energy of the system is conserved."
       ],
       [
        "(perfectly) inelastic collision / soft collision",
        "va chạm mềm (va chạm không đàn hồi)",
        "In a perfectly inelastic collision, the two objects stick together and move with a common velocity afterwards; the kinetic energy of the system decreases."
       ],
       [
        "recoil",
        "giật lùi, bật ngược",
        "When a gun fires a bullet, the gun recoils backwards so that the total momentum of the gun–bullet system remains unchanged."
       ],
       [
        "stick together",
        "dính vào nhau",
        "In a perfectly inelastic collision, the colliding objects stick together and move with the same velocity afterwards."
       ],
       [
        "common velocity",
        "vận tốc chung",
        "After a perfectly inelastic collision, both objects move with a common velocity V."
       ],
       [
        "air track (frictionless track)",
        "đệm khí (đường ray không ma sát)",
        "An air track provides a nearly frictionless surface, so gliders can be used to test the conservation of momentum in collisions."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Ta coi hai xe là một hệ kín vì ngoại lực cân bằng nhau.”",
       "en": "Useful language: “We treat the two carts as a closed system because the external forces balance out.”"
      },
      {
       "vi": "Mẫu câu: “Động lượng toàn phần trước va chạm bằng động lượng toàn phần sau va chạm.”",
       "en": "Useful language: “The total momentum before the collision equals the total momentum after the collision.”"
      },
      {
       "vi": "Mẫu câu: “Đây là va chạm mềm vì hai vật dính vào nhau và chuyển động với vận tốc chung.”",
       "en": "Useful language: “This is an inelastic collision because the two objects stick together and move with a common velocity.”"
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
     "Listen and repeat: conservation, inelastic collision, recoil.",
     "Nghe và nhắc lại: conservation, inelastic collision, recoil."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “hệ kín”?",
     "Từ nào có nghĩa là “hệ kín”?",
     "Closed system (isolated system)."
    ],
    [
     "Two carts hit and stick together. Is it an elastic or an inelastic collision?",
     "Hai xe va chạm rồi dính vào nhau. Đó là va chạm đàn hồi hay va chạm mềm?",
     "An inelastic (soft) collision – va chạm mềm."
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
     "conservation",
     "/ˌkɒnsəˈveɪʃn/",
     "sự bảo toàn"
    ],
    [
     "inelastic collision",
     "/ˌɪnɪˈlæstɪk kəˈlɪʒn/",
     "va chạm mềm"
    ],
    [
     "recoil",
     "/rɪˈkɔɪl/",
     "giật lùi"
    ],
    [
     "internal force",
     "/ɪnˈtɜːnl fɔːs/",
     "nội lực"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (conservation, inelastic, recoil); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: closed system, internal force, law of conservation of momentum, elastic collision, inelastic collision, recoil). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 22 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao thuyền lùi khi người bước lên bờ?",
    "en": "Period 1 · Activity 1. Warm-up: why does a boat move back when someone steps ashore?"
   },
   "tieu": {
    "vi": "Trò chơi ô chữ: ôn Bài 28 – Động lượng",
    "en": "Crossword: review Lesson 28 – Momentum"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "MOMENTUM",
      "hang": [
       {
        "dap": "MASS",
        "vt": 0,
        "goiY": {
         "vi": "Động lượng bằng tích của … và vận tốc của vật (4 chữ cái).",
         "en": "Momentum is the product of … and velocity (4 letters)."
        }
       },
       {
        "dap": "VECTOR",
        "vt": 4,
        "goiY": {
         "vi": "Động lượng là đại lượng … (có hướng).",
         "en": "Momentum is a … quantity (it has a direction)."
        }
       },
       {
        "dap": "KILOGRAM",
        "vt": 7,
        "goiY": {
         "vi": "Đơn vị của động lượng: … metre per second (kg·m/s).",
         "en": "The unit of momentum: … metre per second (kg·m/s)."
        }
       },
       {
        "dap": "VELOCITY",
        "vt": 1,
        "goiY": {
         "vi": "Vectơ động lượng cùng hướng với vectơ … của vật.",
         "en": "The momentum vector has the same direction as the … vector."
        }
       },
       {
        "dap": "NEWTON",
        "vt": 0,
        "goiY": {
         "vi": "Định luật II … : lực tổng hợp bằng tốc độ thay đổi động lượng, F = Δp / Δt.",
         "en": "… 's second law: the net force equals the rate of change of momentum, F = Δp / Δt."
        }
       },
       {
        "dap": "TIME",
        "vt": 0,
        "goiY": {
         "vi": "Δp = F · Δt: độ biến thiên động lượng bằng lực nhân … tác dụng.",
         "en": "Δp = F · Δt: the change in momentum equals force times … ."
        }
       },
       {
        "dap": "IMPULSE",
        "vt": 3,
        "goiY": {
         "vi": "Tích F · Δt gọi là … của lực (xung lượng).",
         "en": "The product F · Δt is called the … of the force."
        }
       },
       {
        "dap": "SYSTEM",
        "vt": 5,
        "goiY": {
         "vi": "Động lượng của một … vật bằng tổng vectơ động lượng của các vật trong hệ.",
         "en": "The momentum of a … of objects is the vector sum of their momenta."
        }
       }
      ],
      "loiKet": {
       "vi": "MOMENTUM – động lượng! Hôm nay: động lượng của hệ kín được bảo toàn.",
       "en": "MOMENTUM! Today: the momentum of a closed system is conserved."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword to review Lesson 28.",
     "Chúng ta chơi ô chữ để ôn Bài 28."
    ],
    [
     "There are eight rows and one keyword. Answer in English to get two points.",
     "Có tám hàng và một từ khoá. Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which row do you choose?",
     "Đội em chọn hàng số mấy?",
     ""
    ],
    [
     "What is the formula for momentum?",
     "Công thức tính động lượng là gì?",
     "p = m · v (vectơ p⃗ = m v⃗)."
    ],
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "MOMENTUM (động lượng)."
    ]
   ],
   "lenh": [
    [
     "Let's divide the class into four teams.",
     "Cả lớp chia thành bốn đội."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "impulse",
     "/ˈɪmpʌls/",
     "xung lượng"
    ],
    [
     "net force",
     "/net fɔːs/",
     "lực tổng hợp"
    ]
   ],
   "meo": "PowerPoint của thầy khởi động bằng “Vòng quay may mắn” (6 câu ôn Bài 28: định nghĩa động lượng, đơn vị kg·m/s, vectơ cùng hướng vận tốc, công thức p = mv, tính động lượng hòn đá). Ở đây chuyển các ý đó thành ô chữ tiếng Anh 8 hàng, từ khoá MOMENTUM; câu tính động lượng hòn đá đưa vào Hộp quà (slide 19). Nếu muốn giữ đúng trò vòng quay, thầy/cô dùng PowerPoint gốc. Rà soát theo tài liệu tập huấn (13/12/2026): ô chữ giảm 6 → 4 phút (mở khoảng 5 hàng, các hàng còn lại GV đọc nhanh đáp án) và slide 3 giảm 2 → 1 phút để dành 4 phút cho slide Từ vựng (slide 4); tiết 2 giảm slide 16 (phản lực) 6 → 5 phút để tiết 2 đủ 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao thuyền lùi khi người bước lên bờ?",
    "en": "Period 1 · Activity 1. Warm-up: why does a boat move back when someone steps ashore?"
   },
   "tieu": {
    "vi": "Vì sao thuyền lùi lại khi người bước lên bờ?",
    "en": "Why does the boat move back when a person steps onto the shore?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một người đang ở trong một chiếc thuyền nhỏ đứng yên trên mặt nước. Khi người đó bước (nhảy) lên bờ, thuyền bị **lùi lại**, xa bờ.",
      "en": "A person is in a small boat at rest on the water. When the person steps (jumps) onto the shore, the boat **moves back**, away from the shore."
     }
    },
    {
     "p": {
      "vi": "Hãy dự đoán: điều gì quyết định thuyền lùi nhanh hay chậm?",
      "en": "Predict: what decides how fast the boat moves back?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Người nhảy về phía bờ. Thuyền sẽ chuyển động thế nào?",
       "en": "The person jumps towards the shore. How does the boat move?"
      },
      "chon": [
       {
        "vi": "Ngược hướng với người (ra xa bờ)",
        "en": "Opposite to the person (away from the shore)"
       },
       {
        "vi": "Cùng hướng với người",
        "en": "In the same direction as the person"
       },
       {
        "vi": "Vẫn đứng yên",
        "en": "It stays at rest"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ta sẽ chứng minh bằng định luật bảo toàn động lượng ở slide 11.",
       "en": "We will prove it with the law of conservation of momentum on slide 11."
      }
     }
    }
   ],
   "giang": [
    [
     "Imagine you are in a small boat. You jump onto the shore.",
     "Hãy tưởng tượng em ở trên một chiếc thuyền nhỏ. Em nhảy lên bờ."
    ],
    [
     "What happens to the boat? It moves back.",
     "Chiếc thuyền thế nào? Nó lùi lại."
    ],
    [
     "Let's find the physics behind it.",
     "Hãy tìm hiểu vật lí đằng sau hiện tượng này."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever seen this happen?",
     "Em đã từng thấy hiện tượng này chưa?",
     "Free answer (học sinh tự trả lời)."
    ],
    [
     "Is a heavy boat or a light boat pushed back faster?",
     "Thuyền nặng hay thuyền nhẹ bị lùi nhanh hơn?",
     "A light boat (thuyền nhẹ)."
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
     "shore",
     "/ʃɔː(r)/",
     "bờ"
    ],
    [
     "at rest",
     "/ət rest/",
     "đứng yên"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “ĐẶT VẤN ĐỀ”. Chưa giải thích, ghi dự đoán của học sinh lên góc bảng; trả lời ở slide 11 (PowerPoint: phần Luyện tập)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ kín và định luật bảo toàn động lượng",
    "en": "Period 1 · Activity 2.1. Closed systems and the law of conservation of momentum"
   },
   "tieu": {
    "vi": "1. Hệ kín (hệ cô lập) – Phiếu học tập số 1",
    "en": "1. A closed (isolated) system – Worksheet 1"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Đọc mục I.1 SGK, nêu định nghĩa hệ kín (hệ cô lập).",
      "en": "**Question 1.** Read section I.1 in the textbook. What is a closed (isolated) system?"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Một hệ nhiều vật gọi là **hệ kín** khi **không có ngoại lực** tác dụng lên hệ, hoặc nếu có thì **các ngoại lực cân bằng nhau**.",
       "en": "A system of objects is **closed** when **no external force** acts on it, or the external forces **balance each other**."
      },
      {
       "vi": "Trong hệ kín chỉ có các **nội lực** tương tác giữa các vật; theo định luật III Newton, các nội lực trực đối nhau từng đôi một.",
       "en": "In a closed system there are only **internal forces** between the objects. By Newton's third law, they come in equal and opposite pairs."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu 2.** Hệ vật và Trái Đất có phải là hệ kín không? → **Không** (chặt chẽ): vẫn có lực hấp dẫn của các thiên thể khác tác dụng lên hệ.",
      "en": "**Question 2.** Is an object and the Earth a closed system? → Strictly, **no**: other bodies in space still pull on the system."
     }
    },
    {
     "p": {
      "vi": "**Câu 3.** Hai vật chuyển động không ma sát trên mặt phẳng nằm ngang nhẵn có phải là hệ kín không? → **Có**: ngoại lực là trọng lực và phản lực của mặt phẳng, chúng triệt tiêu lẫn nhau.",
      "en": "**Question 3.** Two objects move without friction on a smooth horizontal surface. Is it a closed system? → **Yes**: the external forces (weight and the normal force) cancel out."
     }
    }
   ],
   "giang": [
    [
     "A system is a group of objects that we study together.",
     "Hệ là một nhóm vật mà ta xét cùng nhau."
    ],
    [
     "Internal forces act between the objects inside the system. External forces come from outside.",
     "Nội lực tác dụng giữa các vật trong hệ. Ngoại lực do vật bên ngoài gây ra."
    ],
    [
     "A system is closed when there are no external forces, or they balance.",
     "Hệ là kín khi không có ngoại lực, hoặc các ngoại lực cân bằng nhau."
    ]
   ],
   "hoiGV": [
    [
     "Two carts collide on a table. Name one internal force and one external force.",
     "Hai xe va chạm trên bàn. Kể một nội lực và một ngoại lực.",
     "Internal: the push of cart 1 on cart 2; external: weight, normal force, friction (nội lực: lực xe 1 đẩy xe 2; ngoại lực: trọng lực, phản lực, ma sát)."
    ],
    [
     "Why do the weight and the normal force cancel on a horizontal surface?",
     "Vì sao trên mặt ngang trọng lực và phản lực triệt tiêu nhau?",
     "They are equal in magnitude and opposite in direction (cùng độ lớn, ngược chiều)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Answer the three questions in Worksheet 1.",
     "Làm theo cặp. Trả lời ba câu của Phiếu học tập số 1."
    ]
   ],
   "tu": [
    [
     "closed system",
     "/kləʊzd ˈsɪstəm/",
     "hệ kín"
    ],
    [
     "isolated system",
     "/ˈaɪsəleɪtɪd ˈsɪstəm/",
     "hệ cô lập"
    ],
    [
     "internal force",
     "/ɪnˈtɜːnl fɔːs/",
     "nội lực"
    ],
    [
     "external force",
     "/ɪkˈstɜːnl fɔːs/",
     "ngoại lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, slide “Phiếu học tập số 1” (3 câu, đáp án lấy đúng theo PowerPoint). Câu 2: lưu ý học sinh – trong nhiều bài toán ta vẫn coi gần đúng hệ vật – Trái Đất là hệ kín; ở đây trả lời theo nghĩa chặt chẽ như PowerPoint."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ kín và định luật bảo toàn động lượng",
    "en": "Period 1 · Activity 2.1. Closed systems and the law of conservation of momentum"
   },
   "tieu": {
    "vi": "Khi nào có thể coi một hệ là hệ kín?",
    "en": "When can we treat a system as closed?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Trong thực tế **không có hệ kín tuyệt đối**! Nhưng có thể coi gần đúng một hệ là hệ kín trong hai trường hợp:",
      "en": "In real life, **no system is perfectly closed**! But we can treat a system as closed in two cases:"
     }
    },
    {
     "ds": [
      {
       "vi": "**Ngoại lực triệt tiêu lẫn nhau**: ví dụ các xe trượt trên ray nằm ngang, máng đệm khí (trọng lực cân bằng phản lực, ma sát rất nhỏ).",
       "en": "**The external forces cancel out**: for example, carts on a horizontal track or an air track (weight balances the normal force, friction is very small)."
      },
      {
       "vi": "**Nội lực rất lớn so với ngoại lực**: va chạm, nổ, bắn súng – thời gian tương tác rất ngắn nên bỏ qua được ngoại lực.",
       "en": "**The internal forces are much larger than the external forces**: collisions, explosions, firing a gun – the interaction is very short, so we can ignore the external forces."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào có thể coi là hệ kín?",
       "en": "Which one can we treat as a closed system?"
      },
      "chon": [
       {
        "vi": "Viên đạn và khẩu súng ngay lúc bắn",
        "en": "A bullet and a gun at the moment of firing"
       },
       {
        "vi": "Chiếc xe đang phanh trên đường",
        "en": "A car braking on the road"
       },
       {
        "vi": "Quả bóng đang rơi tự do",
        "en": "A ball in free fall"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lúc bắn, nội lực (lực đẩy của khí thuốc) rất lớn, thời gian rất ngắn → bỏ qua ngoại lực. Xe phanh chịu lực ma sát; quả bóng chịu trọng lực không cân bằng.",
       "en": "When firing, the internal force (from the hot gas) is huge and acts for a very short time, so we ignore external forces. The braking car has friction; the falling ball has an unbalanced weight."
      }
     }
    }
   ],
   "giang": [
    [
     "No system is perfectly closed. There is always some external force.",
     "Không có hệ kín tuyệt đối. Luôn có ngoại lực nào đó."
    ],
    [
     "But in a collision or an explosion, the internal forces are very large and very short.",
     "Nhưng trong va chạm hay vụ nổ, nội lực rất lớn và rất ngắn."
    ],
    [
     "So we can treat the system as closed during that short time.",
     "Nên ta có thể coi hệ là kín trong khoảng thời gian ngắn đó."
    ]
   ],
   "hoiGV": [
    [
     "Is a car crash a closed system during the crash? Why?",
     "Vụ va chạm ô tô có coi là hệ kín trong lúc va chạm không? Vì sao?",
     "Yes, approximately – the crash forces are much larger than friction (có, gần đúng – lực va chạm lớn hơn nhiều ma sát)."
    ]
   ],
   "tu": [
    [
     "air track",
     "/eə træk/",
     "máng đệm khí"
    ],
    [
     "explosion",
     "/ɪkˈspləʊʒn/",
     "vụ nổ"
    ],
    [
     "approximately",
     "/əˈprɒksɪmətli/",
     "gần đúng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “1. Hệ kín (hay hệ cô lập)”: “Trong thực tế không có hệ kín tuyệt đối! Các trường hợp riêng hệ có thể coi là hệ kín: ngoại lực triệt tiêu lẫn nhau; nội lực rất lớn so với ngoại lực”. Phụ lục I: nhận diện điều kiện áp dụng định luật (hệ kín) trong tình huống thực tế."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ kín và định luật bảo toàn động lượng",
    "en": "Period 1 · Activity 2.1. Closed systems and the law of conservation of momentum"
   },
   "tieu": {
    "vi": "2. Xây dựng định luật – Phiếu học tập số 2",
    "en": "2. Finding the law – Worksheet 2"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hệ kín gồm hai vật trượt trên đệm khí đến va chạm nhau. Vật 2 tác dụng lên vật 1 lực F⃗₂₁, vật 1 tác dụng lên vật 2 lực F⃗₁₂, trong cùng thời gian va chạm Δt.",
      "en": "A closed system: two objects slide on an air track and collide. Object 2 pushes object 1 with force F⃗₂₁; object 1 pushes object 2 with force F⃗₁₂, during the same collision time Δt."
     }
    },
    {
     "ds": [
      {
       "vi": "**Câu 1** (định luật III Newton): **F⃗₁₂ = −F⃗₂₁**",
       "en": "**Question 1** (Newton's third law): **F⃗₁₂ = −F⃗₂₁**"
      },
      {
       "vi": "**Câu 2** (định luật II Newton dạng động lượng, F⃗ = Δp⃗ / Δt): **Δp⃗₁ = F⃗₂₁ · Δt**; **Δp⃗₂ = F⃗₁₂ · Δt**",
       "en": "**Question 2** (Newton's second law in momentum form, F⃗ = Δp⃗ / Δt): **Δp⃗₁ = F⃗₂₁ · Δt**; **Δp⃗₂ = F⃗₁₂ · Δt**"
      },
      {
       "vi": "**Câu 3**: Δp⃗₁ = −Δp⃗₂ → **Δp⃗ = Δp⃗₁ + Δp⃗₂ = 0⃗** (độ biến thiên động lượng của hệ bằng 0)",
       "en": "**Question 3**: Δp⃗₁ = −Δp⃗₂ → **Δp⃗ = Δp⃗₁ + Δp⃗₂ = 0⃗** (the change in momentum of the system is zero)"
      },
      {
       "vi": "**Câu 4**: động lượng của hệ trước và sau va chạm **không đổi**: p⃗₁ + p⃗₂ = p⃗₁′ + p⃗₂′",
       "en": "**Question 4**: the momentum of the system before and after the collision **does not change**: p⃗₁ + p⃗₂ = p⃗₁′ + p⃗₂′"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật 1 nhận động lượng Δp⃗₁ = +3 kg·m/s trong va chạm. Động lượng của vật 2 thay đổi bao nhiêu?",
       "en": "In a collision, object 1 gains Δp⃗₁ = +3 kg·m/s. What is the change in momentum of object 2?"
      },
      "chon": [
       {
        "vi": "−3 kg·m/s",
        "en": "−3 kg·m/s"
       },
       {
        "vi": "+3 kg·m/s",
        "en": "+3 kg·m/s"
       },
       {
        "vi": "0",
        "en": "0"
       },
       {
        "vi": "+6 kg·m/s",
        "en": "+6 kg·m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Δp⃗₂ = −Δp⃗₁ = −3 kg·m/s; tổng động lượng của hệ không đổi.",
       "en": "Δp⃗₂ = −Δp⃗₁ = −3 kg·m/s; the total momentum does not change."
      }
     }
    }
   ],
   "giang": [
    [
     "By Newton's third law, the two forces are equal and opposite.",
     "Theo định luật III Newton, hai lực có độ lớn bằng nhau và ngược chiều."
    ],
    [
     "They act for the same time, so the two changes in momentum are equal and opposite.",
     "Chúng tác dụng trong cùng thời gian, nên hai độ biến thiên động lượng bằng nhau và ngược chiều."
    ],
    [
     "What one object gains, the other loses. The total stays the same.",
     "Vật này nhận bao nhiêu thì vật kia mất bấy nhiêu. Tổng không đổi."
    ]
   ],
   "hoiGV": [
    [
     "What does Newton's second law say in terms of momentum?",
     "Định luật II Newton phát biểu theo động lượng thế nào?",
     "The net force equals the rate of change of momentum: F = Δp / Δt (lực tổng hợp bằng tốc độ thay đổi động lượng)."
    ],
    [
     "Why do the two forces act for the same time?",
     "Vì sao hai lực tác dụng trong cùng một khoảng thời gian?",
     "They act only while the objects touch (chỉ tác dụng khi hai vật tiếp xúc)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Complete Worksheet 2.",
     "Nhóm bốn bạn hoàn thành Phiếu học tập số 2."
    ]
   ],
   "tu": [
    [
     "change in momentum",
     "/tʃeɪndʒ ɪn məˈmentəm/",
     "độ biến thiên động lượng"
    ],
    [
     "rate of change",
     "/reɪt əv tʃeɪndʒ/",
     "tốc độ thay đổi"
    ],
    [
     "equal and opposite",
     "/ˈiːkwəl ənd ˈɒpəzɪt/",
     "bằng nhau và ngược chiều"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 2” (4 câu hỏi). Biểu thức trong PowerPoint bị mất, đã dựng lại theo SGK. Đây là chỗ thực hiện yêu cầu Phụ lục I “mối liên hệ với định luật II Newton (lực tổng hợp là tốc độ thay đổi động lượng)” – nhắc lại F⃗ = Δp⃗/Δt của Bài 28."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Hệ kín và định luật bảo toàn động lượng",
    "en": "Period 1 · Activity 2.1. Closed systems and the law of conservation of momentum"
   },
   "tieu": {
    "vi": "Định luật bảo toàn động lượng",
    "en": "The law of conservation of momentum"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Động lượng toàn phần của một hệ kín là một đại lượng bảo toàn.**",
       "en": "**The total momentum of a closed system is conserved.**"
      },
      {
       "vi": "Hệ hai vật: **m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′**",
       "en": "Two objects: **m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′**"
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "v⃗₁, v⃗₂: vận tốc trước tương tác; v⃗₁′, v⃗₂′: vận tốc sau tương tác.",
       "en": "v⃗₁, v⃗₂: velocities before the interaction; v⃗₁′, v⃗₂′: velocities after it."
      },
      {
       "vi": "Các vận tốc cùng phương: **chọn chiều dương**, vận tốc cùng chiều dương mang dấu “+”, ngược chiều mang dấu “−”.",
       "en": "If all velocities are along one line: **choose a positive direction**. A velocity in that direction is “+”, the opposite one is “−”."
      },
      {
       "vi": "Các bước giải: (1) xác định hệ, kiểm tra hệ kín; (2) chọn chiều dương; (3) viết p trước = p sau; (4) giải, kết luận về chiều.",
       "en": "Steps: (1) choose the system and check it is closed; (2) choose a positive direction; (3) write p before = p after; (4) solve and state the direction."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai xe chuyển động ngược chiều nhau. Khi viết định luật dạng đại số, ta phải",
       "en": "Two carts move towards each other. When we write the law with numbers, we must"
      },
      "chon": [
       {
        "vi": "chọn chiều dương và đặt dấu “−” cho vận tốc ngược chiều dương",
        "en": "choose a positive direction and give a “−” sign to the velocity in the other direction"
       },
       {
        "vi": "cộng độ lớn hai động lượng",
        "en": "add the magnitudes of the two momenta"
       },
       {
        "vi": "bỏ qua chiều chuyển động",
        "en": "ignore the directions"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Động lượng là vectơ nên phải chú ý dấu.",
       "en": "Momentum is a vector, so the signs matter."
      }
     }
    }
   ],
   "giang": [
    [
     "Here is the law: the total momentum of a closed system is conserved.",
     "Đây là định luật: động lượng toàn phần của hệ kín được bảo toàn."
    ],
    [
     "Momentum before equals momentum after.",
     "Động lượng trước bằng động lượng sau."
    ],
    [
     "Momentum is a vector, so always choose a positive direction first.",
     "Động lượng là vectơ, nên luôn chọn chiều dương trước."
    ]
   ],
   "hoiGV": [
    [
     "Read the formula aloud in English.",
     "Đọc to công thức bằng tiếng Anh.",
     "m one v one plus m two v two equals m one v one prime plus m two v two prime."
    ]
   ],
   "lenh": [
    [
     "Copy the law and the formula into your notebook.",
     "Chép định luật và công thức vào vở."
    ]
   ],
   "tu": [
    [
     "conserved",
     "/kənˈsɜːvd/",
     "được bảo toàn"
    ],
    [
     "positive direction",
     "/ˈpɒzətɪv dəˈrekʃn/",
     "chiều dương"
    ],
    [
     "prime",
     "/praɪm/",
     "dấu phẩy trên (′)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “2. Định luật bảo toàn động lượng”: “Xét hệ cô lập gồm hai vật m1 và m2 … Động lượng toàn phần của hệ kín là một đại lượng bảo toàn.” Biểu thức dựng lại theo SGK. Nhấn mạnh 4 bước giải để dùng ở slide 11."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận dụng định luật",
    "en": "Period 1 · Activity 2.2. Using the law"
   },
   "tieu": {
    "vi": "Vận dụng: thuyền lùi lại – hai xe ngược chiều",
    "en": "Using the law: the boat moves back – two carts head-on"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1 (trả lời đặt vấn đề).** Lực đẩy Ác-si-mét cân bằng với trọng lực của “người + thuyền” nên hệ là hệ kín; trước khi nhảy, tổng động lượng bằng 0.",
         "en": "**Example 1 (answer to the problem).** The upthrust balances the weight of “person + boat”, so the system is closed. Before the jump, the total momentum is zero."
        }
       },
       {
        "p": {
         "vi": "Khi người nhảy: m·v⃗ + M·V⃗ = 0⃗ → **V⃗ = −(m/M)·v⃗**: thuyền chuyển động **ngược hướng** người, tức lùi xa bờ.",
         "en": "When the person jumps: m·v⃗ + M·V⃗ = 0⃗ → **V⃗ = −(m/M)·v⃗**: the boat moves **opposite** to the person, away from the shore."
        }
       },
       {
        "p": {
         "vi": "Số liệu minh hoạ: người m = 50 kg nhảy với v = 2 m/s, thuyền M = 100 kg → V = −50·2/100 = **−1 m/s** (bỏ qua lực cản của nước).",
         "en": "Illustrative data: a person (m = 50 kg) jumps at v = 2 m/s; the boat has M = 100 kg → V = −50 × 2 / 100 = **−1 m/s** (ignore water resistance)."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Hai xe khối lượng 2 kg và 1 kg chạy ngược chiều nhau trên cùng một đường thẳng, cùng tốc độ 3 m/s, va chạm và dính vào nhau. Sau va chạm hai xe chuyển động theo chiều nào, tốc độ bao nhiêu?",
         "en": "**Example 2.** Two carts, 2 kg and 1 kg, move towards each other along one line, both at 3 m/s. They collide and stick together. Which way do they move after the collision, and how fast?"
        }
       },
       {
        "p": {
         "vi": "Chọn chiều dương là chiều chuyển động của xe 2 kg: 2·3 + 1·(−3) = (2 + 1)·v → v = 3/3 = **1 m/s > 0**: hai xe chuyển động theo chiều ban đầu của xe 2 kg với tốc độ 1 m/s.",
         "en": "Positive direction = direction of the 2 kg cart: 2 × 3 + 1 × (−3) = (2 + 1) × v → v = 3/3 = **1 m/s > 0**: they move in the first direction of the 2 kg cart at 1 m/s."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "At first, the person and the boat are at rest. The total momentum is zero.",
     "Lúc đầu người và thuyền đứng yên. Tổng động lượng bằng không."
    ],
    [
     "After the jump, the total must still be zero. So the boat moves the other way.",
     "Sau khi nhảy, tổng vẫn phải bằng không. Nên thuyền chuyển động theo hướng ngược lại."
    ],
    [
     "In example two, the answer is positive, so the carts move in the positive direction.",
     "Ở ví dụ hai, đáp số dương nên hai xe chuyển động theo chiều dương."
    ]
   ],
   "hoiGV": [
    [
     "If the boat is heavier, does it move back faster or slower?",
     "Nếu thuyền nặng hơn, nó lùi nhanh hơn hay chậm hơn?",
     "Slower: V = m·v / M (chậm hơn)."
    ],
    [
     "What does the minus sign in V = −(m/M)·v mean?",
     "Dấu trừ trong V = −(m/M)·v nghĩa là gì?",
     "The boat moves in the opposite direction (thuyền chuyển động ngược hướng người)."
    ]
   ],
   "lenh": [
    [
     "Try example two yourself first. Then check with the board.",
     "Tự làm ví dụ 2 trước, rồi đối chiếu với bảng."
    ]
   ],
   "tu": [
    [
     "upthrust",
     "/ˈʌpθrʌst/",
     "lực đẩy Ác-si-mét"
    ],
    [
     "head-on",
     "/ˌhed ˈɒn/",
     "trực diện, ngược chiều"
    ],
    [
     "stick together",
     "/stɪk təˈɡeðə(r)/",
     "dính vào nhau"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Ví dụ 1 theo PowerPoint của thầy, slide “LUYỆN TẬP” (lời giải: lực đẩy Ác-si-mét cân bằng trọng lực, hệ kín, động lượng bằng 0 → thuyền ngược hướng người); số liệu 50 kg, 100 kg là minh hoạ do người soạn thêm. Ví dụ 2 lấy từ trang bài học (câu tự kiểm tra 4), đã tính lại: (6 − 3)/3 = 1 m/s. Hết tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Va chạm đàn hồi và va chạm mềm",
    "en": "Period 2 · Activity 2.3. Elastic and inelastic collisions"
   },
   "tieu": {
    "vi": "Phiếu học tập số 3: Động lượng và động năng trước, sau va chạm",
    "en": "Worksheet 3: Momentum and kinetic energy before and after a collision"
   },
   "khoi": [
    {
     "hinh": "vl10-bai29/hai-loai-va-cham.svg",
     "w": 800,
     "h": 460,
     "alt": "Hai xe A, B cùng 1 kg; A chạy 2 m/s đến va chạm B đứng yên. h.1 va chạm đàn hồi: A dừng, B chạy 2 m/s. h.2 va chạm mềm: hai xe dính nhau chạy 1 m/s",
     "chu": {
      "vi": "Nhóm 1 + 2: hình h.1; nhóm 3 + 4: hình h.2 (số liệu minh hoạ).",
      "en": "Groups 1 and 2: picture h.1; groups 3 and 4: picture h.2 (illustrative data)."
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
        "vi": "h.1 (tách rời)",
        "en": "h.1 (separate)"
       },
       {
        "vi": "h.2 (dính nhau)",
        "en": "h.2 (stick together)"
       }
      ],
      "hang": [
       [
        {
         "vi": "p trước",
         "en": "p before"
        },
        {
         "vi": "1·2 + 1·0 = 2 kg·m/s",
         "en": "1 × 2 + 1 × 0 = 2 kg·m/s"
        },
        {
         "vi": "1·2 + 1·0 = 2 kg·m/s",
         "en": "1 × 2 + 1 × 0 = 2 kg·m/s"
        }
       ],
       [
        {
         "vi": "p sau",
         "en": "p after"
        },
        {
         "vi": "1·0 + 1·2 = 2 kg·m/s",
         "en": "1 × 0 + 1 × 2 = 2 kg·m/s"
        },
        {
         "vi": "(1 + 1)·1 = 2 kg·m/s",
         "en": "(1 + 1) × 1 = 2 kg·m/s"
        }
       ],
       [
        {
         "vi": "W_đ trước",
         "en": "KE before"
        },
        {
         "vi": "½·1·2² = 2 J",
         "en": "½ × 1 × 2² = 2 J"
        },
        {
         "vi": "½·1·2² = 2 J",
         "en": "½ × 1 × 2² = 2 J"
        }
       ],
       [
        {
         "vi": "W_đ sau",
         "en": "KE after"
        },
        {
         "vi": "½·1·2² = 2 J → **không đổi**",
         "en": "½ × 1 × 2² = 2 J → **no change**"
        },
        {
         "vi": "½·2·1² = 1 J → **giảm**",
         "en": "½ × 2 × 1² = 1 J → **decreases**"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Look at the two pictures. In both, cart A hits cart B, which is at rest.",
     "Nhìn hai hình. Ở cả hai, xe A đâm vào xe B đang đứng yên."
    ],
    [
     "Calculate the momentum and the kinetic energy before and after.",
     "Tính động lượng và động năng trước và sau va chạm."
    ],
    [
     "Momentum is the same in both cases. Kinetic energy is the same only in picture one.",
     "Động lượng không đổi ở cả hai trường hợp. Động năng chỉ không đổi ở hình một."
    ]
   ],
   "hoiGV": [
    [
     "Where does the lost kinetic energy go in picture two?",
     "Ở hình 2, phần động năng mất đi đi đâu?",
     "Into heat, sound and changing the shape of the carts (nhiệt, âm thanh, biến dạng)."
    ],
    [
     "Write the conservation formula for both pictures (Question 6).",
     "Viết biểu thức bảo toàn động lượng cho hai hình (Câu 6).",
     "h.1: m_A·v_A = m_A·v_A′ + m_B·v_B′; h.2: m_A·v_A = (m_A + m_B)·v."
    ]
   ],
   "lenh": [
    [
     "Groups 1 and 2: picture h.1. Groups 3 and 4: picture h.2.",
     "Nhóm 1, 2 làm hình h.1. Nhóm 3, 4 làm hình h.2."
    ],
    [
     "Present your results on the board.",
     "Trình bày kết quả lên bảng."
    ]
   ],
   "tu": [
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "before",
     "/bɪˈfɔː(r)/",
     "trước"
    ],
    [
     "after",
     "/ˈɑːftə(r)/",
     "sau"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, slide “Phiếu học tập số 3” và “Phiếu học tập số 4+5” (Nhóm 1+2: h.1; Nhóm 3+4: h.2; Câu 5 tính động lượng, động năng trước và sau; Câu 6 viết biểu thức bảo toàn). Số liệu trong hình PowerPoint bị mất → dùng số liệu minh hoạ m_A = m_B = 1 kg, v_A = 2 m/s; kết luận đúng như PowerPoint: h.1 động lượng và động năng không đổi; h.2 động lượng không đổi, động năng thay đổi. Thầy/cô thay số liệu theo hình của mình nếu cần."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Va chạm đàn hồi và va chạm mềm",
    "en": "Period 2 · Activity 2.3. Elastic and inelastic collisions"
   },
   "tieu": {
    "vi": "Va chạm đàn hồi và va chạm mềm",
    "en": "Elastic and inelastic collisions"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**1. Va chạm đàn hồi**: sau va chạm hai vật **tách rời**, chuyển động với vận tốc riêng; **động lượng và động năng** của hệ đều không đổi.",
          "en": "**1. Elastic collision**: after the collision the objects **move apart** with their own velocities; **both momentum and kinetic energy** of the system stay the same."
         },
         {
          "vi": "**2. Va chạm mềm**: sau va chạm hai vật **dính vào nhau**, chuyển động cùng vận tốc; động lượng không đổi nhưng **động năng giảm**.",
          "en": "**2. Inelastic collision**: after the collision the objects **stick together** and move with one velocity; momentum stays the same but **kinetic energy decreases**."
         },
         {
          "vi": "Va chạm mềm: **v = (m₁v₁ + m₂v₂) / (m₁ + m₂)**",
          "en": "Inelastic collision: **v = (m₁v₁ + m₂v₂) / (m₁ + m₂)**"
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai29/va-cham-mem.svg",
        "w": 520,
        "h": 420,
        "alt": "Va chạm mềm: xe 2 kg chạy 3 m/s dính vào xe 1 kg đứng yên, sau va chạm cả hai chạy 2 m/s",
        "chu": {
         "vi": "Va chạm mềm: 2·3 = (2 + 1)·v → v = 2 m/s; động năng 9 J → 6 J.",
         "en": "Inelastic collision: 2 × 3 = (2 + 1) × v → v = 2 m/s; KE 9 J → 6 J."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Bài toán va chạm đàn hồi.** Xe 1 (1 kg) chạy 3 m/s va chạm đàn hồi với xe 2 (2 kg) đứng yên; sau va chạm xe 1 bật ngược lại với tốc độ 1 m/s. Tìm vận tốc xe 2: 1·3 = 1·(−1) + 2·v₂′ → **v₂′ = 2 m/s**. Kiểm tra: W_đ trước = ½·1·3² = 4,5 J; sau = ½·1·1² + ½·2·2² = 0,5 + 4 = 4,5 J ✔.",
      "en": "**An elastic collision problem.** Cart 1 (1 kg) moves at 3 m/s and hits cart 2 (2 kg) at rest. After the elastic collision, cart 1 bounces back at 1 m/s. Find cart 2's velocity: 1 × 3 = 1 × (−1) + 2 × v₂′ → **v₂′ = 2 m/s**. Check: KE before = ½ × 1 × 3² = 4.5 J; after = ½ × 1 × 1² + ½ × 2 × 2² = 0.5 + 4 = 4.5 J ✔."
     }
    }
   ],
   "giang": [
    [
     "In an elastic collision, the objects bounce apart. Momentum and kinetic energy are both conserved.",
     "Trong va chạm đàn hồi, hai vật bật ra xa nhau. Động lượng và động năng đều bảo toàn."
    ],
    [
     "In an inelastic collision, the objects stick together. Only momentum is conserved.",
     "Trong va chạm mềm, hai vật dính vào nhau. Chỉ động lượng được bảo toàn."
    ],
    [
     "Snooker balls are nearly elastic. A bullet in a sandbag is inelastic.",
     "Bi-a gần như va chạm đàn hồi. Viên đạn găm vào bao cát là va chạm mềm."
    ]
   ],
   "hoiGV": [
    [
     "Is momentum conserved in both kinds of collision?",
     "Động lượng có bảo toàn trong cả hai loại va chạm không?",
     "Yes – in a closed system, always (có, luôn bảo toàn trong hệ kín)."
    ],
    [
     "Give one example of each kind.",
     "Nêu một ví dụ cho mỗi loại.",
     "Elastic: snooker balls, steel balls; inelastic: two train cars coupling, clay hitting a wall (đàn hồi: bi-a; mềm: hai toa tàu móc nối)."
    ]
   ],
   "lenh": [
    [
     "Copy the table of the two collisions.",
     "Chép lại bảng so sánh hai loại va chạm."
    ]
   ],
   "tu": [
    [
     "elastic collision",
     "/ɪˈlæstɪk kəˈlɪʒn/",
     "va chạm đàn hồi"
    ],
    [
     "inelastic collision",
     "/ˌɪnɪˈlæstɪk kəˈlɪʒn/",
     "va chạm mềm"
    ],
    [
     "bounce",
     "/baʊns/",
     "nảy, bật lại"
    ]
   ],
   "meo": "Định nghĩa lấy đúng theo PowerPoint của thầy, slide “II. Các loại va chạm – 1. Va chạm đàn hồi, 2. Va chạm mềm”. Bài toán va chạm đàn hồi do người soạn thêm để đáp ứng Phụ lục I (giải bài toán va chạm đàn hồi), đã kiểm tra bảo toàn cả động lượng (3 = −1 + 4) và động năng (4,5 J). Lớp 10 không yêu cầu công thức tổng quát của va chạm đàn hồi; bài cho sẵn một vận tốc sau va chạm."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Va chạm đàn hồi và va chạm mềm",
    "en": "Period 2 · Activity 2.3. Elastic and inelastic collisions"
   },
   "tieu": {
    "vi": "Ví dụ: Viên đạn găm vào bao cát",
    "en": "Example: A bullet hits a sandbag"
   },
   "khoi": [
    {
     "p": {
      "vi": "Viên đạn m = 10 g bay ngang với v = 400 m/s găm vào bao cát M = 1,99 kg đang treo đứng yên. Tính vận tốc bao cát ngay sau va chạm và độ cao lớn nhất bao cát được nâng lên. Lấy g = 10 m/s², bỏ qua sức cản không khí.",
      "en": "A bullet (m = 10 g) flies horizontally at v = 400 m/s into a hanging sandbag (M = 1.99 kg) at rest. Find the sandbag's velocity just after the collision and the greatest height it rises. Take g = 10 m/s². Ignore air resistance."
     }
    },
    {
     "ds": [
      {
       "vi": "Va chạm rất ngắn, nội lực rất lớn → hệ đạn – bao cát là hệ kín theo phương ngang; đạn nằm lại trong bao → **va chạm mềm**.",
       "en": "The collision is very short and the internal forces are huge → the bullet–sandbag system is closed horizontally. The bullet stays in the bag → **an inelastic collision**."
      },
      {
       "vi": "v′ = m·v / (m + M) = 0,01·400 / (0,01 + 1,99) = 4 / 2 = **2 m/s**.",
       "en": "v′ = m·v / (m + M) = 0.01 × 400 / (0.01 + 1.99) = 4 / 2 = **2 m/s**."
      },
      {
       "vi": "Sau đó cơ năng bảo toàn: h = v′² / (2g) = 2² / (2·10) = **0,2 m**.",
       "en": "Then mechanical energy is conserved: h = v′² / (2g) = 2² / (2 × 10) = **0.2 m**."
      },
      {
       "vi": "Động năng: trước ½·0,01·400² = 800 J; ngay sau ½·2·2² = 4 J → gần như toàn bộ chuyển thành nhiệt và biến dạng.",
       "en": "Kinetic energy: before ½ × 0.01 × 400² = 800 J; just after ½ × 2 × 2² = 4 J → almost all of it becomes heat and deformation."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nếu đạn có cùng khối lượng nhưng bay với 200 m/s thì vận tốc bao cát ngay sau va chạm là",
       "en": "If the bullet has the same mass but moves at 200 m/s, the sandbag's velocity just after is"
      },
      "chon": [
       {
        "vi": "1 m/s",
        "en": "1 m/s"
       },
       {
        "vi": "2 m/s",
        "en": "2 m/s"
       },
       {
        "vi": "4 m/s",
        "en": "4 m/s"
       },
       {
        "vi": "0,5 m/s",
        "en": "0.5 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "v′ = 0,01·200 / 2 = 1 m/s (tỉ lệ thuận với v).",
       "en": "v′ = 0.01 × 200 / 2 = 1 m/s (proportional to v)."
      }
     }
    }
   ],
   "giang": [
    [
     "This is a famous problem. The bullet stays inside the sandbag.",
     "Đây là một bài toán nổi tiếng. Viên đạn nằm lại trong bao cát."
    ],
    [
     "First, use conservation of momentum for the collision.",
     "Trước hết dùng bảo toàn động lượng cho va chạm."
    ],
    [
     "Then, use conservation of mechanical energy for the swing.",
     "Sau đó dùng bảo toàn cơ năng cho chuyển động đung đưa."
    ]
   ],
   "hoiGV": [
    [
     "Can we use conservation of kinetic energy for the collision? Why not?",
     "Có dùng bảo toàn động năng cho va chạm được không? Vì sao?",
     "No – it is an inelastic collision; 800 J becomes 4 J (không, vì là va chạm mềm)."
    ]
   ],
   "lenh": [
    [
     "Change grams to kilograms first.",
     "Đổi gam ra ki-lô-gam trước."
    ]
   ],
   "tu": [
    [
     "sandbag",
     "/ˈsændbæɡ/",
     "bao cát"
    ],
    [
     "mechanical energy",
     "/məˈkænɪkl ˈenədʒi/",
     "cơ năng"
    ],
    [
     "deformation",
     "/ˌdiːfɔːˈmeɪʃn/",
     "sự biến dạng"
    ]
   ],
   "meo": "Ví dụ lấy từ trang bài học (Ví dụ 2), đã tính lại: 0,01·400 = 4; 4/2 = 2 m/s; h = 4/20 = 0,2 m; 800 J → 4 J. Phụ lục I yêu cầu bài toán va chạm ở mức vận dụng cao – bài này kết hợp động lượng với cơ năng (Bài 27)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Va chạm đàn hồi và va chạm mềm",
    "en": "Period 2 · Activity 2.3. Elastic and inelastic collisions"
   },
   "tieu": {
    "vi": "Kiểm chứng định luật: va chạm đàn hồi và va chạm mềm – mô phỏng và video thật",
    "en": "Test the law: elastic and inelastic collisions – a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Phòng thí nghiệm va chạm – màn hình Explore 1D (PhET)",
          "en": "Collision Lab – Explore 1D screen (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/collision-lab/latest/collision-lab_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "dai": "~4 phút",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Collision Lab”",
         "ds": [
          {
           "vi": "Chọn Explore 1D, bật Momentum, Values và Kinetic Energy. Bi 1: 1 kg, 3 m/s; bi 2: 2 kg, đứng yên (như bài toán slide 13).",
           "en": "Choose Explore 1D. Turn on Momentum, Values and Kinetic Energy. Ball 1: 1 kg, 3 m/s; ball 2: 2 kg, at rest (as in the problem on slide 13)."
          },
          {
           "vi": "Elasticity 100%: dự đoán v₁′ = −1 m/s, v₂′ = 2 m/s; tổng p = 3 kg·m/s, W_đ = 4,5 J không đổi. Bấm Play, đọc số liệu.",
           "en": "Elasticity 100%: predict v₁′ = −1 m/s, v₂′ = 2 m/s; total p = 3 kg m/s and KE = 4.5 J stay the same. Press Play and read the values."
          },
          {
           "vi": "Bấm Restart, đặt Elasticity 0% (Stick): dự đoán v = 3/3 = 1 m/s; W_đ: 4,5 J → 1,5 J.",
           "en": "Press Restart and set Elasticity to 0% (Stick): predict v = 3/3 = 1 m/s; KE: 4.5 J → 1.5 J."
          },
          {
           "vi": "Kết luận: tổng động lượng luôn bảo toàn; động năng chỉ bảo toàn khi va chạm đàn hồi.",
           "en": "Conclude: total momentum is always conserved; kinetic energy is conserved only in an elastic collision."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Va chạm của hai xe lăn (thí nghiệm thật)",
          "en": "Collisions of two carts (a real demo)"
         },
         "yt": "jRliH0jVilM",
         "nguon": "YouTube – kênh Physics Demos, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Collisions Demo: Two Carts”, kênh Physics Demos",
         "ghi": {
          "vi": "Thầy/cô xem trước để chọn đoạn va chạm bật ra (đàn hồi) và đoạn hai xe dính nhau (mềm).",
          "en": "Preview the video to choose the bounce (elastic) part and the stick-together (inelastic) part."
         },
         "ds": [
          {
           "vi": "Hỏi trước khi xem: hai xe giống nhau, xe 2 đứng yên. Sau va chạm bật ra / dính nhau, mỗi xe chuyển động thế nào?",
           "en": "Ask before watching: two identical carts, cart 2 at rest. After a bounce / a stick-together collision, how does each cart move?"
          },
          {
           "vi": "Quan sát: va chạm bật ra – xe 1 gần như dừng, xe 2 chạy đi; dính nhau – hai xe chạy chậm lại cùng nhau.",
           "en": "Watch: bounce – cart 1 almost stops and cart 2 moves off; stick together – both carts move on together, more slowly."
          },
          {
           "vi": "Giải thích bằng m₁v₁ = m₁v₁′ + m₂v₂′ (đàn hồi: trao đổi vận tốc) và v = m₁v₁/(m₁ + m₂) = v₁/2 (mềm).",
           "en": "Explain with m₁v₁ = m₁v₁′ + m₂v₂′ (elastic: they swap velocities) and v = m₁v₁/(m₁ + m₂) = v₁/2 (inelastic)."
          }
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's test the law of conservation of momentum with a simulation.",
     "Cùng kiểm chứng định luật bảo toàn động lượng bằng mô phỏng."
    ],
    [
     "Write your prediction first, then press Play and read the values.",
     "Ghi dự đoán trước, rồi bấm Play và đọc số liệu."
    ],
    [
     "The total momentum is the same before and after, in both kinds of collision.",
     "Tổng động lượng trước và sau như nhau, ở cả hai loại va chạm."
    ],
    [
     "Kinetic energy stays the same only in the elastic collision.",
     "Động năng chỉ không đổi trong va chạm đàn hồi."
    ]
   ],
   "hoiGV": [
    [
     "With Elasticity at 0%, what is the velocity after the collision?",
     "Với độ đàn hồi 0%, vận tốc sau va chạm bằng bao nhiêu?",
     "v = (1 × 3) / (1 + 2) = 1 m/s, in the first direction of ball 1 (1 m/s)."
    ],
    [
     "How much kinetic energy is lost when the balls stick together?",
     "Khi hai bi dính nhau, động năng mất bao nhiêu?",
     "4.5 J − ½ × 3 × 1² = 4.5 − 1.5 = 3 J (mất 3 J)."
    ],
    [
     "In the video, why does cart 1 almost stop after the bounce?",
     "Trong video, vì sao xe 1 gần như dừng lại sau khi bật ra?",
     "The carts have equal masses and the collision is nearly elastic, so they swap velocities (hai xe cùng khối lượng, va chạm gần đàn hồi nên trao đổi vận tốc)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Read the numbers on the screen aloud.",
     "Đọc to các số trên màn hình."
    ]
   ],
   "tu": [
    [
     "elasticity",
     "/ˌiːlæˈstɪsəti/",
     "độ đàn hồi"
    ],
    [
     "restart",
     "/ˌriːˈstɑːt/",
     "chạy lại từ đầu"
    ],
    [
     "swap",
     "/swɒp/",
     "trao đổi"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ]
   ],
   "meo": "Slide thêm (13/12/2026), GV làm mẫu trên máy chiếu; nhóm học sinh tự khảo sát và nhập số liệu ở slide 17 (năng lực số 5.2.NC1b). Đã tính lại: đàn hồi 1·3 = 1·(−1) + 2·2 = 3; W_đ 4,5 = 0,5 + 4; mềm v = 3/3 = 1 m/s, W_đ sau ½·3·1² = 1,5 J. Cần mạng: mô phỏng PhET nhúng được trên slide (bản tiếng Anh); video bấm “▶ Mở ngay trên slide”. Không có mạng: dùng bảng ở slide 12–13. Bản PhET có thể làm tròn số hiển thị đến 0,01.",
   "them": true
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Va chạm đàn hồi và va chạm mềm",
    "en": "Period 2 · Activity 2.3. Elastic and inelastic collisions"
   },
   "tieu": {
    "vi": "Súng giật lùi và tên lửa",
    "en": "Gun recoil and rockets"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Hệ kín ban đầu đứng yên tách thành hai phần: phần m bay với v⃗, phần M chuyển động với V⃗:",
         "en": "A closed system at rest splits into two parts: part m moves with v⃗, part M moves with V⃗:"
        }
       },
       {
        "ghiNho": [
         {
          "vi": "m·v⃗ + M·V⃗ = 0⃗ → **V⃗ = −(m/M)·v⃗**: phần còn lại chuyển động **ngược hướng** (chuyển động bằng phản lực).",
          "en": "m·v⃗ + M·V⃗ = 0⃗ → **V⃗ = −(m/M)·v⃗**: the other part moves the **opposite way** (jet propulsion)."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "**Súng giật lùi**: súng M = 4 kg bắn đạn m = 20 g với v = 600 m/s → V = −0,02·600/4 = **−3 m/s**. Khi bắn phải tì chặt báng súng vào vai.",
          "en": "**Gun recoil**: a 4 kg gun fires a 20 g bullet at 600 m/s → V = −0.02 × 600 / 4 = **−3 m/s**. Hold the gun tightly against your shoulder."
         },
         {
          "vi": "**Tên lửa**: khí nóng phụt ra phía sau với tốc độ rất lớn → tên lửa được đẩy về phía trước; bay được cả trong vũ trụ, nơi không có không khí.",
          "en": "**Rockets**: hot gas shoots out backwards very fast → the rocket is pushed forwards. It works even in space, where there is no air."
         },
         {
          "vi": "Con mực, con sứa phụt nước ra phía sau để lao về phía trước.",
          "en": "Squids and jellyfish push water backwards to move forwards."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai29/phan-luc.svg",
        "w": 520,
        "h": 470,
        "alt": "Súng 4 kg giật lùi 3 m/s khi đạn 20 g bay 600 m/s; tên lửa phụt khí ra sau, bay về phía trước",
        "chu": {
         "vi": "Chuyển động bằng phản lực.",
         "en": "Jet propulsion."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao tì chặt báng súng vào vai thì đỡ bị giật mạnh?",
       "en": "Why does holding the gun tightly against your shoulder reduce the recoil?"
      },
      "chon": [
       {
        "vi": "Súng và người thành một khối có khối lượng lớn nên tốc độ giật lùi nhỏ",
        "en": "The gun and the person become one large mass, so the recoil speed is small"
       },
       {
        "vi": "Đạn bay nhanh hơn",
        "en": "The bullet flies faster"
       },
       {
        "vi": "Động lượng không còn bảo toàn",
        "en": "Momentum is no longer conserved"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V = m·v / M: M càng lớn thì V càng nhỏ.",
       "en": "V = m·v / M: the larger M, the smaller V."
      }
     }
    }
   ],
   "giang": [
    [
     "When a gun fires, the bullet goes forwards and the gun goes backwards. This is recoil.",
     "Khi súng bắn, đạn bay về phía trước và súng lùi về phía sau. Đó là sự giật lùi."
    ],
    [
     "A rocket pushes hot gas backwards. The gas pushes the rocket forwards.",
     "Tên lửa đẩy khí nóng ra phía sau. Khí đẩy tên lửa về phía trước."
    ],
    [
     "A rocket does not need air. It works in space.",
     "Tên lửa không cần không khí. Nó hoạt động được trong vũ trụ."
    ]
   ],
   "hoiGV": [
    [
     "Does a rocket push on the air to move?",
     "Tên lửa có đẩy vào không khí để chuyển động không?",
     "No – it pushes the exhaust gas backwards (không, nó đẩy khí phụt ra phía sau)."
    ],
    [
     "Find the momentum of the bullet and of the gun.",
     "Tính động lượng của đạn và của súng.",
     "Bullet: 0.02 × 600 = 12 kg·m/s; gun: 4 × (−3) = −12 kg·m/s; total 0."
    ]
   ],
   "lenh": [
    [
     "Blow up a balloon and let it go. Watch which way it flies.",
     "Thổi căng một quả bóng bay rồi thả ra. Quan sát nó bay theo hướng nào."
    ]
   ],
   "tu": [
    [
     "jet propulsion",
     "/ˌdʒet prəˈpʌlʃn/",
     "chuyển động bằng phản lực"
    ],
    [
     "rocket",
     "/ˈrɒkɪt/",
     "tên lửa"
    ],
    [
     "exhaust gas",
     "/ɪɡˈzɔːst ɡæs/",
     "khí phụt ra"
    ]
   ],
   "meo": "PowerPoint của thầy không có phần phản lực; thêm theo Phụ lục I (giải thích nguyên lí chuyển động của tên lửa, súng bị giật khi bắn) và SGK, dùng hình và ví dụ của trang bài học (đã tính lại: 0,02·600/4 = 3 m/s). Thí nghiệm nhanh: thả bóng bay đã thổi căng (an toàn, rẻ)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Khảo sát va chạm bằng mô phỏng và bảng tính chung",
    "en": "Activity: Study collisions with a simulation and a shared spreadsheet"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Mở mô phỏng PhET “Collision Lab” (Phòng thí nghiệm va chạm) trên trang bài học Bài 29; chọn màn hình Intro, bật vectơ động lượng và bảng số liệu.",
          "en": "Open the PhET “Collision Lab” simulation on the Lesson 29 page. Choose Intro, turn on the momentum vectors and the data table."
         },
         {
          "vi": "Đặt độ đàn hồi (Elasticity) 100% rồi 0%; mỗi trường hợp ghi m₁, v₁, m₂, v₂ trước và sau va chạm. **[5.2.NC1b]**",
          "en": "Set Elasticity to 100%, then 0%. For each case, write m₁, v₁, m₂, v₂ before and after the collision. **[5.2.NC1b]**"
         },
         {
          "vi": "Nhập số liệu vào một bảng tính chung của lớp (mỗi nhóm một trang), tính p trước, p sau, W_đ trước, W_đ sau. **[2.4.NC1a]**",
          "en": "Type the data into a class shared spreadsheet (one sheet per group). Calculate p before, p after, KE before and KE after. **[2.4.NC1a]**"
         },
         {
          "vi": "Phản lực: quay chậm (slow motion) hai xe đồ chơi bị lò xo đẩy ra hai phía, đo quãng đường đi được trong cùng thời gian, so sánh m₁·s₁ với m₂·s₂. **[5.3.NC1a]**",
          "en": "Jet propulsion: film in slow motion two toy carts pushed apart by a spring. Measure the distances in the same time and compare m₁·s₁ with m₂·s₂. **[5.3.NC1a]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Elasticity",
           "en": "Elasticity"
          },
          {
           "vi": "p trước",
           "en": "p before"
          },
          {
           "vi": "p sau",
           "en": "p after"
          },
          {
           "vi": "W_đ trước → sau",
           "en": "KE before → after"
          }
         ],
         "hang": [
          [
           {
            "vi": "100 %",
            "en": "100 %"
           },
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "… → …",
            "en": "… → …"
           }
          ],
          [
           {
            "vi": "0 %",
            "en": "0 %"
           },
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "… → …",
            "en": "… → …"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Kết luận cần rút ra: p trước = p sau ở cả hai trường hợp; W_đ chỉ bảo toàn khi Elasticity = 100%.",
         "en": "What you should find: p before = p after in both cases; KE is conserved only when Elasticity = 100%."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now you are scientists. Use the simulation to test the law.",
     "Bây giờ các em là nhà khoa học. Dùng mô phỏng để kiểm chứng định luật."
    ],
    [
     "Each group types its data into the shared spreadsheet.",
     "Mỗi nhóm nhập số liệu vào bảng tính chung."
    ],
    [
     "Compare the momentum before and after. What do you notice?",
     "So sánh động lượng trước và sau. Em nhận thấy gì?"
    ]
   ],
   "hoiGV": [
    [
     "Why is the simulation a closed system?",
     "Vì sao trong mô phỏng hệ là hệ kín?",
     "There is no friction and no other external force (không có ma sát, không có ngoại lực khác)."
    ],
    [
     "In the toy cart test, why is m₁·s₁ almost equal to m₂·s₂?",
     "Ở thí nghiệm xe đồ chơi, vì sao m₁·s₁ gần bằng m₂·s₂?",
     "m₁v₁ = m₂v₂ and s = v·t with the same t (vì m₁v₁ = m₂v₂ và cùng thời gian t)."
    ]
   ],
   "lenh": [
    [
     "Each group uses one sheet. Do not change other groups' data.",
     "Mỗi nhóm dùng một trang tính. Không sửa số liệu của nhóm khác."
    ],
    [
     "Write your group name on your sheet.",
     "Ghi tên nhóm lên trang tính."
    ]
   ],
   "tu": [
    [
     "shared spreadsheet",
     "/ʃeəd ˈspredʃiːt/",
     "bảng tính chung"
    ],
    [
     "elasticity",
     "/ˌiːlæˈstɪsəti/",
     "độ đàn hồi"
    ],
    [
     "slow motion",
     "/sləʊ ˈməʊʃn/",
     "quay chậm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Hoạt động theo năng lực số của Phụ lục I/III (5.2.NC1b mô phỏng PhET; 5.3.NC1a thu thập số liệu phản lực; 2.4.NC1a cộng tác trực tuyến). Trang bài học Bài 29 đã nhúng mô phỏng collision-lab. Không có mạng: giáo viên trình chiếu mô phỏng tải sẵn hoặc dùng số liệu ở slide 12 và bảng giấy; thí nghiệm xe đồ chơi dùng thước và đồng hồ bấm giây. Nếu thiếu giờ: giao làm ở nhà, nộp đường dẫn bảng tính nhóm. Thí nghiệm đo động lượng thật làm ở Bài 30."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Mô hình dự báo va chạm và hệ thống an toàn thông minh",
    "en": "Predicting collisions and smart safety systems"
   },
   "khoi": [
    {
     "hinh": "vl10-bai29/mo-hinh-du-bao.svg",
     "w": 800,
     "h": 360,
     "alt": "Sơ đồ: đầu vào m1, v1, m2, v2, loại va chạm → mô hình bảo toàn động lượng có tham số k → đầu ra v1′, v2′ → so sánh với số liệu đo, chỉnh k",
     "chu": {
      "vi": "Mô hình dự báo đơn giản: đầu vào → mô hình → đầu ra → so sánh, chỉnh tham số. **[NLd]**",
      "en": "A simple prediction model: input → model → output → compare and adjust. **[NLd]**"
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Va chạm mềm, m₁ = m₂ = 0,25 kg, xe 2 đứng yên. Mô hình “học” từ số liệu đo (số liệu minh hoạ): v₁ = 0,40; 0,60; 0,80 m/s → v′ đo = 0,19; 0,28; 0,37 m/s. Mô hình v′ = k·v₁ cho **k ≈ 0,47**.",
         "en": "Inelastic collision, m₁ = m₂ = 0.25 kg, cart 2 at rest. The model “learns” from measured data (illustrative): v₁ = 0.40, 0.60, 0.80 m/s → measured v′ = 0.19, 0.28, 0.37 m/s. The model v′ = k·v₁ gives **k ≈ 0.47**."
        }
       },
       {
        "p": {
         "vi": "Lí thuyết: k = m₁ / (m₁ + m₂) = **0,5**. Mô hình thấp hơn khoảng 7% → do ma sát (hệ chưa thật kín). Chỉnh k = 0,5 khi hệ kín; giữ k thực nghiệm khi dự báo cho ray có ma sát.",
         "en": "Theory: k = m₁ / (m₁ + m₂) = **0.5**. The model is about 7% lower → because of friction (the system is not fully closed). Use k = 0.5 for a closed system; keep the measured k for a track with friction."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Phanh khẩn cấp tự động (AEB)**: cảm biến + AI dự báo va chạm và phanh sớm → giảm vận tốc, giảm động lượng của xe trước va chạm → va chạm nhẹ hơn. **[NLa]**",
          "en": "**Automatic emergency braking (AEB)**: sensors and AI predict a crash and brake early → lower velocity and momentum before the crash → a less serious crash. **[NLa]**"
         },
         {
          "vi": "**Điều khiển quỹ đạo tên lửa**: máy tính điều chỉnh hướng và lượng khí phụt ra (phản lực) để giữ đúng quỹ đạo.",
          "en": "**Rocket guidance**: computers change the direction and amount of exhaust gas (jet propulsion) to keep the rocket on course."
         },
         {
          "vi": "Hệ thống tự động có thể sai (cảm biến bẩn, trời mưa) → người lái vẫn phải chú ý, giữ khoảng cách an toàn.",
          "en": "Automatic systems can fail (dirty sensors, rain) → drivers must still pay attention and keep a safe distance."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A model takes inputs, uses a rule and gives outputs.",
     "Mô hình nhận đầu vào, dùng một quy tắc và cho đầu ra."
    ],
    [
     "We compare the outputs with real data. If they do not match, we adjust the parameter.",
     "Ta so sánh đầu ra với số liệu thật. Nếu không khớp, ta chỉnh tham số."
    ],
    [
     "AI can help drivers, but people are still responsible for safety.",
     "AI có thể giúp người lái, nhưng con người vẫn chịu trách nhiệm về an toàn."
    ]
   ],
   "hoiGV": [
    [
     "Why is the measured k smaller than 0.5?",
     "Vì sao k đo được nhỏ hơn 0,5?",
     "Friction slows the carts, so the system is not perfectly closed (ma sát làm xe chậm lại)."
    ],
    [
     "How does automatic braking make a crash safer?",
     "Phanh tự động làm va chạm an toàn hơn thế nào?",
     "It lowers the car's velocity and momentum before the crash, so the change in momentum and the force are smaller (giảm vận tốc, động lượng trước va chạm)."
    ]
   ],
   "lenh": [
    [
     "Discuss in groups: should we trust a model that disagrees with the law?",
     "Thảo luận nhóm: có nên tin một mô hình không khớp với định luật?"
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "automatic emergency braking",
     "/ˌɔːtəˈmætɪk ɪˈmɜːdʒənsi ˈbreɪkɪŋ/",
     "phanh khẩn cấp tự động"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI và khung 3439 trong Phụ lục I/III: NLd (mô hình mô phỏng va chạm từ dữ liệu đầu vào, chỉnh tham số cho khớp lí thuyết bảo toàn), NLa (hệ thống phanh tự động, điều khiển quỹ đạo tên lửa và an toàn con người). Số liệu đo là minh hoạ; k tính bằng bình phương tối thiểu qua gốc toạ độ: Σv₁v′/Σv₁² = 0,54/1,16 ≈ 0,466, lệch (0,5 − 0,466)/0,5 ≈ 7%. Có thể làm trên bảng tính ở slide 17 (thêm cột v′/v₁). Liên hệ phẩm chất trung thực: không “sửa” số liệu cho khớp lí thuyết mà giải thích sai lệch."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật",
    "en": "Game: Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Tính động lượng của hòn đá 5 kg bay với vận tốc 72 km/h.",
         "en": "Find the momentum of a 5 kg stone flying at 72 km/h."
        },
        "chon": [
         "100 kg·m/s",
         "360 kg·m/s",
         "14,4 kg·m/s / 14.4 kg·m/s",
         "25 kg·m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "72 km/h = 20 m/s → p = 5·20 = 100 kg·m/s.",
         "en": "72 km/h = 20 m/s → p = 5 × 20 = 100 kg·m/s."
        }
       },
       {
        "cau": {
         "vi": "Hệ kín là hệ",
         "en": "A closed system is a system"
        },
        "chon": [
         "không có ngoại lực hoặc ngoại lực cân bằng / with no external force or balanced external forces",
         "không có nội lực / with no internal force",
         "luôn đứng yên / always at rest",
         "chỉ có một vật / with only one object"
        ],
        "dung": 0,
        "dap": {
         "vi": "Hệ kín: không có ngoại lực, hoặc các ngoại lực cân bằng nhau.",
         "en": "No external force, or the external forces balance."
        }
       },
       {
        "cau": {
         "vi": "Xe 1 kg chạy 4 m/s va chạm mềm với xe 3 kg đứng yên. Tính vận tốc sau va chạm và động năng trước, sau.",
         "en": "A 1 kg cart at 4 m/s sticks to a 3 kg cart at rest. Find the velocity after the collision and the kinetic energy before and after."
        },
        "dap": {
         "vi": "v = 1·4 / (1 + 3) = 1 m/s; W_đ trước = ½·1·4² = 8 J; sau = ½·4·1² = 2 J.",
         "en": "v = 1 × 4 / (1 + 3) = 1 m/s; KE before = ½ × 1 × 4² = 8 J; after = ½ × 4 × 1² = 2 J."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm mà không cần trả lời.",
         "en": "Lucky box! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Hai quả cầu cùng khối lượng, quả 2 đứng yên, va chạm đàn hồi trực diện. Sau va chạm",
         "en": "Two balls have the same mass; ball 2 is at rest. After a head-on elastic collision,"
        },
        "chon": [
         "quả 1 dừng, quả 2 chạy với vận tốc ban đầu của quả 1 / ball 1 stops, ball 2 moves with ball 1's first velocity",
         "hai quả dính nhau / they stick together",
         "cả hai dừng lại / both stop",
         "quả 1 bật ngược với vận tốc gấp đôi / ball 1 bounces back twice as fast"
        ],
        "dung": 0,
        "dap": {
         "vi": "Hai quả trao đổi vận tốc (như con lắc Newton, hình h.1).",
         "en": "They swap velocities (like Newton's cradle, picture h.1)."
        }
       },
       {
        "cau": {
         "vi": "Súng 5 kg bắn viên đạn 10 g bay với 500 m/s. Vận tốc giật lùi của súng là",
         "en": "A 5 kg gun fires a 10 g bullet at 500 m/s. The recoil velocity of the gun is"
        },
        "chon": [
         "1 m/s",
         "10 m/s",
         "0,1 m/s / 0.1 m/s",
         "2,5 m/s / 2.5 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "V = 0,01·500 / 5 = 1 m/s, ngược chiều đạn.",
         "en": "V = 0.01 × 500 / 5 = 1 m/s, opposite to the bullet."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′",
         "en": "Read aloud in English: m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′"
        },
        "dap": {
         "vi": "“m one v one plus m two v two equals m one v one prime plus m two v two prime.”",
         "en": "“m one v one plus m two v two equals m one v one prime plus m two v two prime.”"
        }
       },
       {
        "cau": {
         "vi": "Vì sao tên lửa bay được trong vũ trụ, nơi không có không khí?",
         "en": "Why can a rocket fly in space, where there is no air?"
        },
        "dap": {
         "vi": "Tên lửa đẩy khí phụt ra phía sau; theo bảo toàn động lượng, tên lửa chuyển động về phía trước – không cần đẩy vào không khí.",
         "en": "It pushes exhaust gas backwards; by conservation of momentum, the rocket moves forwards – it does not need air to push on."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds to discuss with your team.",
     "Các em có 20 giây để bàn với đội."
    ],
    [
     "Can you say it in English?",
     "Em nói bằng tiếng Anh được không?"
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "swap",
     "/swɒp/",
     "trao đổi"
    ]
   ],
   "meo": "Hộp 1 là Câu 6 trong “Vòng quay may mắn” của PowerPoint (đã bỏ phương án 360 kg·km/h vì cũng đúng về giá trị). Hộp 3 lấy từ câu tự kiểm tra 3 của trang bài học. Đã tính lại mọi đáp số: 5·20 = 100; 4/4 = 1 m/s, 8 J → 2 J; 0,01·500/5 = 1 m/s."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chuyển động bằng phản lực",
    "en": "Period 2 · Activity 4. Application: jet propulsion"
   },
   "tieu": {
    "vi": "Vận dụng: Động lượng trong giao thông và thể thao",
    "en": "Momentum on the road and in sport"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Va chạm giao thông**: xe chạy nhanh, chở nặng có động lượng lớn → khi va chạm, động lượng truyền sang xe kia, người kia rất lớn. Đi đúng tốc độ, không chở quá tải.",
       "en": "**Road crashes**: a fast, heavy vehicle has a large momentum → in a crash, it passes a lot of momentum to the other vehicle or person. Keep to the speed limit and do not overload."
      },
      {
       "vi": "**Bi-a, bowling**: người chơi dùng va chạm gần đàn hồi để truyền động lượng cho bi đích.",
       "en": "**Snooker, bowling**: players use nearly elastic collisions to pass momentum to the target ball."
      },
      {
       "vi": "**Nhảy từ thuyền, xuồng**: buộc thuyền vào bờ trước khi bước lên để thuyền không lùi ra xa.",
       "en": "**Getting off a boat**: tie the boat to the shore first, so it does not move away."
      },
      {
       "vi": "**Vòi cứu hoả**: nước phụt mạnh ra phía trước, vòi bị đẩy ngược lại → cần nhiều người giữ.",
       "en": "**Fire hoses**: water shoots forwards, the hose is pushed back → several people must hold it."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao trước khi bước lên bờ nên buộc thuyền vào cọc?",
       "en": "Why should you tie a boat to a post before stepping onto the shore?"
      },
      "chon": [
       {
        "vi": "Để thuyền không bị lùi ra xa khi người bước lên bờ",
        "en": "So the boat does not move away when you step off"
       },
       {
        "vi": "Để động lượng của người tăng",
        "en": "To increase your momentum"
       },
       {
        "vi": "Để thuyền nhẹ hơn",
        "en": "To make the boat lighter"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dây buộc tạo ngoại lực giữ thuyền, thuyền không lùi.",
       "en": "The rope gives an external force that holds the boat, so it does not move back."
      }
     }
    }
   ],
   "giang": [
    [
     "Momentum is everywhere: on the road, in sport and on the water.",
     "Động lượng có ở khắp nơi: trên đường, trong thể thao và trên mặt nước."
    ],
    [
     "A heavy truck at high speed has a huge momentum. Be careful on the road.",
     "Xe tải nặng chạy nhanh có động lượng rất lớn. Hãy cẩn thận khi tham gia giao thông."
    ]
   ],
   "hoiGV": [
    [
     "Why is it dangerous for a truck to carry too much?",
     "Vì sao xe tải chở quá tải lại nguy hiểm?",
     "Larger mass → larger momentum → harder to stop, more serious crash (khối lượng lớn → động lượng lớn → khó dừng, va chạm nghiêm trọng)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one example of momentum in your life.",
     "Kể cho bạn bên cạnh một ví dụ về động lượng trong đời sống."
    ]
   ],
   "tu": [
    [
     "overload",
     "/ˌəʊvəˈləʊd/",
     "chở quá tải"
    ],
    [
     "fire hose",
     "/ˈfaɪə həʊz/",
     "vòi cứu hoả"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo Phụ lục I: ứng dụng định luật giải thích hiện tượng trong an toàn giao thông, thể thao; phẩm chất trách nhiệm khi tham gia giao thông. Ví dụ thuyền nối tiếp phần đặt vấn đề của PowerPoint."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chuyển động bằng phản lực",
    "en": "Period 2 · Activity 4. Application: jet propulsion"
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
        "closed system",
        "hệ kín"
       ],
       [
        "internal force",
        "nội lực"
       ],
       [
        "external force",
        "ngoại lực"
       ],
       [
        "law of conservation of momentum",
        "định luật bảo toàn động lượng"
       ],
       [
        "elastic collision",
        "va chạm đàn hồi"
       ],
       [
        "inelastic collision",
        "va chạm mềm"
       ],
       [
        "recoil",
        "giật lùi, bật ngược"
       ],
       [
        "jet propulsion",
        "chuyển động bằng phản lực"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between an elastic and an inelastic collision?",
     "Va chạm đàn hồi và va chạm mềm khác nhau thế nào?",
     "Elastic: they separate, KE conserved; inelastic: they stick together, KE decreases."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
    [
     "Read it aloud, please.",
     "Em đọc to nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép"
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Thuật ngữ lấy từ trang bài học Bài 29. Đây cũng là bước kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 6 cặp là từ khoá của bảng từ vựng (slide 4) – closed system, internal force, law of conservation of momentum, elastic collision, inelastic collision, recoil – nghĩa ghi đúng theo bảng."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chuyển động bằng phản lực",
    "en": "Period 2 · Activity 4. Application: jet propulsion"
   },
   "tieu": {
    "vi": "Ôn tập: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.",
      "en": "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Động lượng của hệ kín luôn được bảo toàn.",
        "en": "The momentum of a closed system is always conserved.",
        "dung": true,
        "giai": {
         "vi": "Đúng – đó là định luật bảo toàn động lượng.",
         "en": "True – that is the law of conservation of momentum."
        }
       },
       {
        "vi": "Trong va chạm mềm, động năng của hệ được bảo toàn.",
        "en": "In an inelastic collision, the kinetic energy of the system is conserved.",
        "dung": false,
        "giai": {
         "vi": "Sai. Động năng giảm; chỉ động lượng bảo toàn.",
         "en": "False. KE decreases; only momentum is conserved."
        }
       },
       {
        "vi": "Trong thực tế có rất nhiều hệ kín tuyệt đối.",
        "en": "In real life there are many perfectly closed systems.",
        "dung": false,
        "giai": {
         "vi": "Sai. Không có hệ kín tuyệt đối, chỉ coi gần đúng.",
         "en": "False. No system is perfectly closed; we only treat some as closed."
        }
       },
       {
        "vi": "Khi bắn, súng giật lùi ngược hướng với đạn.",
        "en": "When a gun fires, it recoils in the opposite direction to the bullet.",
        "dung": true,
        "giai": {
         "vi": "Đúng: V⃗ = −(m/M)·v⃗.",
         "en": "True: V⃗ = −(m/M)·v⃗."
        }
       },
       {
        "vi": "Tên lửa cần không khí để đẩy vào thì mới bay được.",
        "en": "A rocket needs air to push on in order to fly.",
        "dung": false,
        "giai": {
         "vi": "Sai. Tên lửa bay nhờ khí phụt ra phía sau, bay được cả trong vũ trụ.",
         "en": "False. It moves because gas shoots out backwards; it works in space too."
        }
       },
       {
        "vi": "Trong va chạm đàn hồi, cả động lượng và động năng của hệ đều được bảo toàn.",
        "en": "In an elastic collision, both momentum and kinetic energy are conserved.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Hai xe ngược chiều có động lượng bằng nhau về độ lớn, dính vào nhau thì đứng yên sau va chạm.",
        "en": "Two carts moving towards each other with momenta of the same magnitude stick together and stop.",
        "dung": true,
        "giai": {
         "vi": "Đúng: tổng động lượng trước bằng 0 nên sau cũng bằng 0.",
         "en": "True: the total momentum before is zero, so after it is zero too."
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
    ],
    [
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Can you correct it?",
     "Vì sao sai? Em sửa lại cho đúng được không?",
     "Students say the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
    ],
    [
     "Time's up! Show your answers.",
     "Hết giờ! Giơ đáp án lên."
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
    ],
    [
     "statement",
     "/ˈsteɪtmənt/",
     "câu phát biểu"
    ]
   ],
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh để được cộng điểm."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chuyển động bằng phản lực",
    "en": "Period 2 · Activity 4. Application: jet propulsion"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Hệ kín: không có ngoại lực hoặc các ngoại lực cân bằng; va chạm, nổ được coi gần đúng là hệ kín.",
       "en": "Closed system: no external force or balanced external forces; collisions and explosions are treated as closed."
      },
      {
       "vi": "Định luật: **m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′** (chọn chiều dương, chú ý dấu).",
       "en": "The law: **m₁v⃗₁ + m₂v⃗₂ = m₁v⃗₁′ + m₂v⃗₂′** (choose a positive direction, mind the signs)."
      },
      {
       "vi": "Va chạm đàn hồi: tách rời, p và W_đ bảo toàn. Va chạm mềm: dính nhau, **v = (m₁v₁ + m₂v₂)/(m₁ + m₂)**, W_đ giảm.",
       "en": "Elastic: they separate; p and KE conserved. Inelastic: they stick, **v = (m₁v₁ + m₂v₂)/(m₁ + m₂)**, KE decreases."
      },
      {
       "vi": "Phản lực: **V⃗ = −(m/M)·v⃗** (súng giật lùi, tên lửa).",
       "en": "Jet propulsion: **V⃗ = −(m/M)·v⃗** (gun recoil, rockets)."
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
       "vi": "Hoàn thành bảng tính nhóm (slide 17) và nhận xét mô hình dự báo (slide 18).",
       "en": "Finish your group spreadsheet (slide 17) and your comments on the prediction model (slide 18)."
      },
      {
       "vi": "Dự án nhóm (làm chung trên tài liệu trực tuyến): một ứng dụng của định luật bảo toàn động lượng trong kĩ thuật hoặc đời sống.",
       "en": "Group project (on a shared online document): one use of momentum conservation in technology or daily life."
      },
      {
       "vi": "Bài tập: Xe 3 kg chạy 2 m/s va chạm mềm với xe 1 kg chạy ngược chiều 2 m/s. Tìm vận tốc sau va chạm. (Đáp số: 1 m/s, theo chiều xe 3 kg)",
       "en": "Problem: a 3 kg cart at 2 m/s hits a 1 kg cart moving the other way at 2 m/s; they stick. Find their velocity. (Answer: 1 m/s, in the 3 kg cart's direction)"
      },
      {
       "vi": "Đọc trước Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm.",
       "en": "Read Lesson 30. Practical: Determining the momentum of objects before and after a collision."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. In a closed system, momentum before equals momentum after.",
     "Cùng tổng kết. Trong hệ kín, động lượng trước bằng động lượng sau."
    ],
    [
     "Next lesson, we will test this law in the lab. Thank you, class!",
     "Bài sau ta sẽ kiểm chứng định luật này trong phòng thực hành. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What is conserved in an inelastic collision?",
     "Trong va chạm mềm, đại lượng nào được bảo toàn?",
     "Momentum only (chỉ động lượng)."
    ],
    [
     "Why does a gun recoil?",
     "Vì sao súng giật lùi?",
     "The total momentum is zero, so the gun moves opposite to the bullet (tổng động lượng bằng 0)."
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
     "project",
     "/ˈprɒdʒekt/",
     "dự án"
    ]
   ],
   "meo": "Bài tập về nhà đã tính lại: (3·2 + 1·(−2)) / 4 = 4/4 = 1 m/s > 0. Dự án nhóm thực hiện năng lực số 2.4.NC1a (cộng tác trực tuyến). Trang bai/vl10-b29-bao-toan-dong-luong có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 30. Thực hành: Xác định động lượng của vật trước và sau va chạm.",
      "en": "See you in Lesson 30. Practical: momentum before and after a collision."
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
