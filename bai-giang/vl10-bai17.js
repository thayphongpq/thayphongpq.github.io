/* Bài giảng song ngữ – Vật lí 10 – Bài 17. Trọng lực và lực căng
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 17 Trọng lực và lực căng.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     đề bài lấy theo chữ trong PowerPoint (trò “Cướp vàng”, phiếu học tập 1–8, bóng đèn 500 g, con khỉ Hình 17.7),
     mọi đáp số đã tính lại.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 15; năng lực số 1.1.NC1b, 3.2.NC1a, 5.2.NC1b; mục tiêu tích hợp AI
     (AI giám sát an toàn công trình, dây cáp treo qua cảm biến thông minh); khung 3439 NLd, NLa.
     (Phụ lục III của bài này bị lệch cột: năng lực số nằm ở cột “Địa điểm”, AI ở cột “Năng lực số” – đã đọc theo nội dung.)
   - Trang bài học bai/vl10-b17-trong-luc-luc-cang.json (tên tiếng Anh của bài, thuật ngữ, ví dụ hai dây đối xứng).
   Hình (đều trong thư mục vl10-bai17/): trong-luc.svg, luc-cang.svg (bản song ngữ sao từ ../bai/hinh/vl10-b17-*.svg);
   các hình còn lại tự vẽ (sơ đồ minh hoạ, không phải hình SGK).
   Rà soát 13/12/2026: kiểm lại kiến thức, kí hiệu và mọi phép tính (đều đúng: 1,02 kg; 9,78 N; 96 N; 4,9 N; 52 N – 30 N;
   30 N; 51,5 N; 19,6 – 21,6 – 17,6 N; 1,96 N). Hình: trong-luc, luc-cang chuyển sang bản song ngữ; luc-cang phần một dây
   đổi số liệu cho khớp Bài 1 (bóng đèn 0,5 kg, T = 4,9 N, trước ghi 2 kg – 20 N gây lệch với đề); sửa nhãn T₁, T₂;
   xac-dinh-trong-tam: thay kí hiệu ∩ (lỗi phông) bằng chữ; hình mới gau-nuoc.svg (sơ đồ lực gầu nước có gia tốc, slide 20).
   Thêm slide 12 thí nghiệm (phần thêm): mô phỏng PhET “Masses and Springs” (Trái Đất → Mặt Trăng: khối lượng không đổi,
   trọng lượng giảm) và video YouTube vDqcEIdhJ_8 (vt.physics, “Centre of Mass and Gravity GCSE Physics Required Practical”);
   đánh số lại slide 13–28; thêm khbd (10 hoạt động, 2 tiết). Thầy xem lại: nội dung video (mới kiểm tra tiêu đề và mô tả).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Chỉnh phut: slide 3 (2→1), 5 Cướp vàng (7→4), 23 Hộp quà bí mật (5→4) để mỗi tiết 45 phút; ghép thẻ (slide 25) dùng 5 từ khoá của bảng từ vựng.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Trò “Cướp vàng” khởi động: chọn 7/10 câu của PowerPoint; câu 1 phương án C của PowerPoint ghi “gia tốc của vật
     không thay đổi” (dễ gây tranh cãi vì lực không đổi thì gia tốc không đổi) → sửa thành “vận tốc của vật không thay đổi”.
   - Hình 17.2 (lực kế), 17.4, 17.5, 17.7 (con khỉ) của SGK được vẽ lại; góc 60°/30° và m = 6 kg ở bài con khỉ là
     SỐ LIỆU MINH HOẠ (PowerPoint chỉ hỏi định tính: lực căng nào lớn hơn). Nếu nhãn T₁, T₂ trong SGK đặt ngược
     thì đổi tên cho khớp; kết luận “đoạn dây dốc hơn căng hơn” không đổi.
   - Giá trị g ở xích đạo ≈ 9,78 m/s², ở hai cực ≈ 9,83 m/s², trên Mặt Trăng ≈ 1,6 m/s² (giá trị gần đúng thông dụng).
   - Phần vật chuyển động có gia tốc (gầu nước, thang máy) thêm theo yêu cầu cần đạt của Phụ lục I, không có trong PowerPoint. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (19'), HĐ2.2. (20'), HĐ2.3. (18'), HĐ3. (16'), HĐ4. (11'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai17",
 "tomTat": "../#/bai/bai-17-trong-luc-va-luc-cang",
 "tieuDe": {
  "vi": "Bài 17. Trọng lực và lực căng",
  "en": "Lesson 17. Weight and tension"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 15 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Lực kế lò xo, quả nặng (200 g, 500 g), giá treo; dây cao su; dây dọi; gầu nhỏ hoặc túi để minh hoạ lực căng.",
     "en": "Spring balances, masses (200 g, 500 g), a stand; rubber bands; a plumb line; a small bucket or bag to show tension."
    },
    {
     "vi": "Mỗi nhóm: tấm bìa cứng cắt hình bất kì, đinh ghim, dây chỉ, quả nặng nhỏ, thước kẻ (thí nghiệm dây dọi); Phiếu học tập 1–8.",
     "en": "For each group: a card of any shape, a pin, thread, a small mass, a ruler (plumb-line experiment); Worksheets 1–8."
    },
    {
     "vi": "Nếu có: cảm biến lực số nối máy tính/điện thoại; điện thoại cài ứng dụng đo gia tốc (ví dụ phyphox).",
     "en": "If available: a digital force sensor linked to a computer or phone; a phone with an acceleration app (for example phyphox)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, thước kẻ, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, ruler, calculator."
    },
    {
     "vi": "Ôn ba định luật Newton (Bài 13–16); mỗi nhóm một điện thoại để chụp ảnh tấm bìa và tìm thông tin về g (làm ở nhà nếu lớp không có mạng).",
     "en": "Review Newton's three laws (Lessons 13–16); one phone per group to photograph the card and search for g (at home if there is no Internet in class)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương Động học – Động lực học “Master of Motion – The Physics of Road Safety” (Project 1 của tài liệu). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Master of Motion – The Physics of Road Safety” (Project 1 of the guide). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "gravity / gravitational force",
     "am": "/ˈɡrævəti/ · /ˌɡrævɪˈteɪʃənl fɔːs/",
     "nghia": "trọng lực, lực hấp dẫn",
     "cau": "Gravity pulls every object towards the centre of the Earth."
    },
    {
     "tu": "weight",
     "am": "/weɪt/",
     "nghia": "trọng lượng",
     "cau": "Weight is the magnitude of the gravitational force acting on an object."
    },
    {
     "tu": "centre of gravity",
     "am": "/ˈsentər əv ˈɡrævəti/",
     "nghia": "trọng tâm",
     "cau": "The gravitational force on an object may be considered to act at its centre of gravity."
    },
    {
     "tu": "tension",
     "am": "/ˈtenʃn/",
     "nghia": "lực căng dây",
     "cau": "The tension in the rope supports the hanging lamp."
    },
    {
     "tu": "string / rope / cable",
     "am": "/strɪŋ/ · /rəʊp/ · /ˈkeɪbl/",
     "nghia": "dây, sợi dây, cáp",
     "cau": "The bucket hangs from a strong rope."
    },
    {
     "tu": "spring balance",
     "am": "/ˌsprɪŋ ˈbæləns/",
     "nghia": "lực kế lò xo",
     "cau": "A spring balance can be used to measure the weight of an object directly."
    },
    {
     "tu": "hang",
     "am": "/hæŋ/",
     "nghia": "treo",
     "cau": "The picture hangs from a nail on the wall."
    },
    {
     "tu": "pulley",
     "am": "/ˈpʊli/",
     "nghia": "ròng rọc",
     "cau": "A pulley changes the direction of the tension in the rope."
    },
    {
     "tu": "suspended",
     "am": "/səˈspendɪd/",
     "nghia": "được treo",
     "cau": "A suspended object experiences both weight and tension."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một lực",
       "en": "Defining a force"
      },
      "mau": [
       "Weight is the magnitude of the gravitational force acting on an object.",
       "Tension is the force that a taut string exerts on the objects attached to its ends."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The weight of the object is … newtons.",
       "The mass of the object is … kilograms."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích trạng thái cân bằng",
       "en": "Explaining equilibrium"
      },
      "mau": [
       "The lamp is at rest because the tension balances its weight.",
       "The tension is greater than the weight because the acceleration points upwards."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh trọng lượng và khối lượng",
       "en": "Comparing weight and mass"
      },
      "mau": [
       "Mass does not change, whereas weight changes with g."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu giải thích bằng tiếng Anh khi báo cáo Phiếu 1, giải thích “T and P are on the same vertical line” ở thí nghiệm dây dọi, trình bày sơ đồ hệ thống cảnh báo lực căng, chữa câu đúng/sai và trả lời phiếu ra lớp.",
     "en": "Ss produce English explanations when they present Worksheet 1, explain “T and P are on the same vertical line” in the plumb-line experiment, present their tension warning system, correct the true-or-false statements and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Trọng lực P⃗ = m·g⃗ (thẳng đứng, hướng xuống, đặt tại trọng tâm); trọng lượng P = mg, đơn vị N; phân biệt trọng lượng và khối lượng; trọng tâm; lực căng T⃗ dọc dây, hướng vào phần giữa dây; đứng yên T = P, có gia tốc hướng lên T = m(g + a).",
     "en": "The gravitational force P⃗ = m·g⃗ (vertical, downwards, acting at the centre of gravity); weight P = mg in newtons; weight versus mass; the centre of gravity; tension T⃗ along the string, towards its middle; at rest T = P, accelerating upwards T = m(g + a)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nêu kết quả có đơn vị, giải thích vì sao vật cân bằng; trình bày sơ đồ nhóm bằng tiếng Anh.",
     "en": "Use the key words and the sentence frames in b) to define, give results with units and explain why an object is in equilibrium; present group diagrams in English."
    },
    "cognition": {
     "vi": "Từ vẽ vectơ lực, đọc lực kế, tính P và m đến phân tích hệ hai dây treo, vật có gia tốc; đánh giá độ tin cậy của nguồn về g; thiết kế hệ thống cảnh báo có ngưỡng an toàn.",
     "en": "From drawing force vectors, reading a spring balance and calculating P and m to analysing two-string systems and accelerating objects; judging how reliable sources about g are; designing a warning system with a safe threshold."
    },
    "culture": {
     "vi": "An toàn với vật treo và dây cáp: cáp thang máy, cáp treo ở các khu du lịch (ví dụ cáp treo Hòn Thơm, Phú Quốc), xe chở hàng cao dễ lật; thợ xây dùng dây dọi; AI giám sát công trình và trách nhiệm của con người.",
     "en": "Safety with hanging loads and cables: lift cables, cable cars at tourist sites (for example the Hon Thom cable car in Phu Quoc), high loads that make lorries tip over; builders' plumb lines; AI monitoring of structures and human responsibility."
    }
   },
   "phieu": {
    "tomTat": [
     "The gravitational force (P⃗) is the force exerted by the Earth on an object, which causes the free-fall acceleration g. It acts vertically downwards and is applied at the object's centre of gravity: P⃗ = m·g⃗.",
     "Weight is the magnitude of the gravitational force acting on an object: P = mg, measured in newtons (N). Mass (kg) does not change from place to place; weight changes with g.",
     "Tension (T⃗) is the force transmitted through a taut string, rope or cable. It acts along the string and pulls on the objects attached to its ends. For an object hanging at rest, T = P."
    ],
    "viDu": {
     "de": "A decorative ceiling lamp of mass 3.0 kg hangs in equilibrium from a vertical string. The string has a maximum safe tension of 50 N. Calculate the tension in the string and determine whether the string can safely support the lamp. (Take g = 9.8 m/s².)",
     "buoc": [
      "Step 1 – Identify the known values and find the weight: m = 3.0 kg, g = 9.8 m/s², maximum safe tension 50 N; P = mg = 3.0 × 9.8 = 29.4 N.",
      "Step 2 – Write the condition for equilibrium: the resultant force is zero, so the upward tension balances the weight: T = P.",
      "Step 3 – Substitute and conclude: T = 29.4 N < 50 N. The string can safely support the lamp."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which statement about the weight of an object is correct?",
      "chon": [
       "It is the amount of matter in the object.",
       "It is the magnitude of the gravitational force acting on the object.",
       "It is the same everywhere in the Universe.",
       "It is measured in kilograms."
      ],
      "dung": 1,
      "dap": "B. Weight is the magnitude of the gravitational force, P = mg, measured in newtons; it changes with g. The amount of matter is the mass (kg)."
     },
     {
      "loai": "dungSai",
      "de": "An astronaut has a mass of 70 kg on Earth. On the Moon, the free-fall acceleration is about one sixth of that on Earth.",
      "y": [
       {
        "en": "The astronaut's mass remains 70 kg on the Moon.",
        "dung": true
       },
       {
        "en": "The astronaut's weight on the Moon is about one sixth of the weight on Earth.",
        "dung": true
       },
       {
        "en": "The astronaut's weight becomes zero on the Moon because gravity is weaker there.",
        "dung": false
       },
       {
        "en": "The astronaut's mass on the Moon is about one sixth of the mass on Earth.",
        "dung": false
       }
      ],
      "dap": "a True: mass does not change. b True: P = mg and g is about six times smaller (686 N on Earth, about 114 N on the Moon with g = 9.8 m/s²). c False: gravity on the Moon is weaker but not zero, so the weight is not zero. d False: the mass stays 70 kg."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "centre of gravity",
        "trọng tâm"
       ],
       [
        "tension",
        "lực căng dây"
       ],
       [
        "spring balance",
        "lực kế lò xo"
       ],
       [
        "pulley",
        "ròng rọc"
       ],
       [
        "suspended",
        "được treo"
       ]
      ],
      "dap": "1 – trọng tâm; 2 – lực căng dây; 3 – lực kế lò xo; 4 – ròng rọc; 5 – được treo."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The gravitational force acts vertically ______ and is applied at the object's centre of ______. The tension in a string acts ______ the string and can only pull.",
      "dap": "downwards; gravity; along."
     },
     {
      "loai": "tinh",
      "de": "A camera has a weight of 19.6 N in Ho Chi Minh City, where the free-fall acceleration is 9.783 m/s². It is then taken to Helsinki, Finland, where the free-fall acceleration is 9.819 m/s². Determine the mass and the new weight of the camera.",
      "dap": "m = P/g = 19.6/9.783 ≈ 2.00 kg (the mass does not change). P′ = mg′ = 2.0035 × 9.819 ≈ 19.7 N. The weight increases slightly because g is greater in Helsinki."
     },
     {
      "loai": "giaiThich",
      "de": "Lift cables must be strong enough to support a lift when it accelerates upwards. Explain, using the ideas of weight and tension, why the tension in the cable must be greater than the total weight of the lift and its passengers during upward acceleration.",
      "dap": "Only two forces act on the lift: the tension T upwards and the total weight P downwards. When the lift accelerates upwards, the resultant force must point upwards (Newton's second law): T − P = ma, so T = m(g + a) > mg = P. For example, a 1000 kg lift with a = 1.0 m/s² needs T = 1000 × (9.8 + 1.0) = 10 800 N, more than its weight of 9800 N."
     },
     {
      "loai": "tinh",
      "de": "A large decorative lantern is suspended above a public square by two steel cables. One cable has a tension of 410 N and makes an angle of 60° with the horizontal. The other cable has a tension of 208 N and makes an angle of 10° with the horizontal. The lantern is stationary. Calculate the mass of the lantern. (Take g = 9.8 m/s².)",
      "dap": "Horizontal check: 410 × cos 60° = 205 N and 208 × cos 10° ≈ 205 N, so the horizontal components balance. Vertical: the upward components balance the weight: P = 410 × sin 60° + 208 × sin 10° ≈ 355.1 + 36.1 = 391.2 N. m = P/g = 391.2/9.8 ≈ 40 kg."
     },
     {
      "loai": "giaiThich",
      "de": "Engineers are designing the cable for a cable car (gondola). Explain why they need to know the weight of the fully loaded gondola and the maximum safe tension of the cable.",
      "dap": "The cable must hold the gondola: at rest the tension equals the weight of the fully loaded gondola, and it becomes even greater when the gondola speeds up, slows down or is pushed by wind. If the tension is greater than the maximum safe tension, the cable may break. So engineers compare the largest expected tension with the maximum safe tension and choose a cable with a safety margin."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); dùng kí hiệu P cho trọng lực theo SGK (tài liệu dùng W ở ví dụ mẫu); đã chỉnh câu chiếc đèn lồng: lực căng dây thứ hai 210 N → 208 N để thành phần nằm ngang của hai dây cân bằng (210 · cos 10° ≈ 206,8 N ≠ 205 N), đáp số vẫn ≈ 40 kg; thêm câu trắc nghiệm, nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "P⃗ = m·g⃗",
     "vector P equals m times vector g",
     "The gravitational force equals the mass times the free-fall acceleration; both point vertically downwards."
    ],
    [
     "P = mg",
     "P equals m g",
     "Weight equals mass times the free-fall acceleration."
    ],
    [
     "g ≈ 9.8 m/s²",
     "g is approximately nine point eight metres per second squared",
     "The free-fall acceleration near the Earth's surface."
    ],
    [
     "T = P",
     "T equals P",
     "For an object hanging at rest, the tension equals the weight."
    ],
    [
     "T = m(g + a)",
     "T equals m times the sum of g and a / T equals m, open bracket, g plus a, close bracket",
     "The tension when the object accelerates upwards (upward direction taken as positive)."
    ],
    [
     "N",
     "newton",
     "The SI unit of force, so also of weight and tension."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Biểu diễn đúng vectơ trọng lực và lực căng (điểm đặt, phương, chiều).",
      "en": "Draws the gravitational force and the tension correctly (point of application, line, direction)."
     },
     {
      "vi": "Tính đúng P = mg, m = P/g và lực căng khi vật đứng yên hoặc có gia tốc, có đơn vị.",
      "en": "Calculates P = mg, m = P/g and the tension for an object at rest or accelerating, with units."
     },
     {
      "vi": "Phân biệt trọng lượng và khối lượng; tìm được trọng tâm vật phẳng bằng dây dọi.",
      "en": "Tells weight from mass; finds the centre of gravity of a flat plate with a plumb line."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: gravitational force, weight, centre of gravity, tension, spring balance.",
      "en": "Uses the key words correctly: gravitational force, weight, centre of gravity, tension, spring balance."
     },
     {
      "vi": "Đọc đúng “P equals m g”, nói được câu giải thích theo mẫu “… because the tension balances the weight.”",
      "en": "Says “P equals m g” correctly and gives an explanation with the frame “… because the tension balances the weight.”"
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức tính trọng lượng và đọc bằng tiếng Anh.",
      "en": "Write the formula for weight and say it in English."
     },
     {
      "vi": "Vật 0,5 kg treo đứng yên bằng một sợi dây (g = 9,8 m/s²). Tính lực căng dây.",
      "en": "A 0.5 kg object hangs at rest on a string (g = 9.8 m/s²). Calculate the tension."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: weight, centre of gravity, tension.",
      "en": "Write the Vietnamese meanings of: weight, centre of gravity, tension."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Trong mỗi hình có những lực nào? (6 phút)",
     "en": "Activity 1. Warm-up: which forces act in each picture? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn ba định luật Newton; nhận ra trọng lực và lực căng trong các tình huống quen thuộc; tạo nhu cầu tìm hiểu hai lực này.",
     "en": "Review Newton's laws; spot the gravitational force and tension in familiar situations; want to learn about them."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI (slide 2–3); bảng từ vựng theo tài liệu tập huấn (slide 4); trò chơi 8 rương kho báu; 4 tình huống quả táo, đèn treo, gầu nước, kéo co.",
     "en": "Objectives, digital skills and AI; the vocabulary list (slide 4); an 8-box treasure game; four situations: an apple, a lamp, a bucket, tug of war."
    },
    "sanPham": {
     "vi": "Điểm các đội; câu trả lời Phiếu 1: đèn treo chịu trọng lực và lực căng của dây.",
     "en": "Team scores; Worksheet 1 answer: the lamp has a weight and a tension."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút). Chia lớp 4 đội chơi “Cướp vàng” (slide 5, 4 phút): “You have fifteen seconds for each question.” Slide 6: giao Phiếu 1 theo cặp, 2 phút.",
      "en": "T introduces the lesson, the objectives, digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). T divides the class into 4 teams for “Gold rush” (slide 5, 4 minutes): “You have fifteen seconds for each question.” Slide 6: T gives Worksheet 1 to pairs, 2 minutes.",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 17: weight and tension.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 17: Trọng lực và lực căng."
       ],
       [
        "First, here is a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's play Gold rush. Four teams. Choose a treasure box.",
        "Bây giờ chơi Cướp vàng. Bốn đội. Chọn một rương kho báu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn rương, trả lời; học sinh thảo luận cặp về 4 tình huống, kể thêm ví dụ.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the teams choose boxes and answer; Ss discuss the four situations in pairs and give more examples.",
      "noi": [
       [
        "Listen and repeat: gravitational force, centre of gravity, suspended.",
        "Nghe và nhắc lại: gravitational force, centre of gravity, suspended."
       ],
       [
        "Discuss with your partner for two minutes.",
        "Thảo luận với bạn bên cạnh trong hai phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời bằng tiếng Anh được 2 điểm; 2–3 cặp nêu lực trong từng tình huống.",
      "en": "A team answering in English scores 2 points; 2–3 pairs name the forces in each situation.",
      "noi": [
       [
        "Which forces act on the hanging lamp?",
        "Những lực nào tác dụng lên chiếc đèn treo?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: quả táo rơi do trọng lực; đèn đứng yên vì lực căng cân bằng trọng lực → vào mục I.",
      "en": "T concludes: the apple falls because of the gravitational force; the lamp stays at rest because the tension balances the weight → Part I.",
      "noi": [
       [
        "The lamp does not fall because the tension in the string balances its weight.",
        "Chiếc đèn không rơi vì lực căng của dây cân bằng với trọng lực."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Trọng lực, trọng lượng (19 phút)",
     "en": "Activity 2.1. Gravity and weight (19 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 19,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Biểu diễn vectơ trọng lực (phương, chiều, điểm đặt); viết P = mg; nêu sự khác nhau giữa trọng lượng (lực) và khối lượng (lượng chất, đặc trưng cho mức quán tính).",
     "en": "Draw the gravitational force (line, direction, point); write P = mg; tell weight (a force) from mass (amount of matter, a measure of inertia)."
    },
    "noiDung": {
     "vi": "Đặc điểm trọng lực; P⃗ = m·g⃗; Phiếu 3 (lực kế chỉ 10 N); Phiếu 4 (g = 9,80 → 9,78 m/s²); bảng so sánh; câu hỏi nhà du hành trên Mặt Trăng.",
     "en": "Features of the gravitational force; P⃗ = m·g⃗; Worksheet 3 (a 10 N reading); Worksheet 4 (g from 9.80 to 9.78 m/s²); the comparison table; the astronaut on the Moon."
    },
    "sanPham": {
     "vi": "Vectơ P⃗ vẽ trong vở; lời giải P = 10 N, m ≈ 1,02 kg; m = 1,00 kg, P' = 9,78 N; 60 kg – 96 N; bảng so sánh trong vở.",
     "en": "P⃗ drawn in notebooks; P = 10 N, m ≈ 1.02 kg; m = 1.00 kg, P′ = 9.78 N; 60 kg and 96 N; the comparison table."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV thả rơi một vật, hỏi “Why does everything fall?” (slide 7); dùng lực kế treo quả nặng, giao Phiếu 3 theo cặp (slide 8); giao Phiếu 4 và câu hỏi Mặt Trăng (slide 9).",
      "en": "T drops an object and asks “Why does everything fall?” (slide 7); hangs a mass on a spring balance and gives Worksheet 3 to pairs (slide 8); gives Worksheet 4 and the Moon question (slide 9).",
      "noi": [
       [
        "Why does everything fall when we let it go?",
        "Vì sao mọi vật đều rơi khi ta buông tay?"
       ],
       [
        "Read the spring balance. What is the weight of the mass?",
        "Đọc số chỉ của lực kế. Trọng lượng của quả nặng là bao nhiêu?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ P⃗ tại G, đọc số chỉ lực kế, tính m = P/g, P' = mg'; điền bảng so sánh.",
      "en": "Ss draw P⃗ at G, read the spring balance, calculate m = P/g and P′ = mg′, and complete the comparison table.",
      "noi": [
       [
        "Divide the weight by g to find the mass.",
        "Lấy trọng lượng chia cho g để tìm khối lượng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng vẽ lực; 2 cặp trình bày Phiếu 3, 4; lớp chọn đáp án câu hỏi nhanh.",
      "en": "One S draws the force on the board; 2 pairs present Worksheets 3 and 4; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Come to the board and draw the gravitational force, please.",
        "Em lên bảng vẽ trọng lực nhé."
       ],
       [
        "Do you agree with this answer? Why or why not?",
        "Em có đồng ý với câu trả lời này không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: trọng lực đặt tại G, thẳng đứng, hướng xuống; trọng lượng P = mg (N) thay đổi theo g; khối lượng (kg) không đổi. Nói “I weigh 50 kilos” trong vật lí là khối lượng 50 kg.",
      "en": "T finalises: the gravitational force acts at G, vertically downwards; the weight P = mg (in newtons) changes with g; the mass (in kilograms) does not change. In physics, “I weigh 50 kilos” means a mass of 50 kg.",
      "noi": [
       [
        "Weight is a force measured in newtons. Mass is measured in kilograms.",
        "Trọng lượng là lực, đo bằng niutơn. Khối lượng đo bằng kilôgam."
       ],
       [
        "Your mass is the same on the Moon, but your weight is smaller.",
        "Trên Mặt Trăng khối lượng của em không đổi nhưng trọng lượng nhỏ hơn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Xác định trọng tâm (20 phút)",
     "en": "Activity 2.2. Finding the centre of gravity (20 min)"
    },
    "slide": [
     10,
     13
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Giải thích vị trí trọng tâm vật đối xứng; làm thí nghiệm tìm trọng tâm vật mỏng, phẳng bằng dây dọi; trung thực khi ghi kết quả, cẩn trọng với đinh ghim, móc treo. Tìm kiếm, lọc thông tin về g ở các vị trí trên Trái Đất (1.1.NC1b); tích hợp ảnh thí nghiệm vào phần mềm vẽ để tìm trọng tâm (3.2.NC1a).",
     "en": "Explain G of symmetrical objects; find G of a thin flat plate with a plumb line; record results honestly; handle pins and hooks safely. Search and filter information about g at different places (1.1.NC1b); put experiment photos into a drawing app to find G (3.2.NC1a)."
    },
    "noiDung": {
     "vi": "Con lật đật; Phiếu 5 (trọng tâm hình tròn, vuông, chữ nhật, tam giác); Phiếu 6: 3 bước treo tại A, tại C, tìm giao điểm; mô phỏng PhET Masses and Springs và video thí nghiệm dây dọi (phần thêm). Từ khoá, lọc nguồn, bảng g (xích đạo ≈ 9,78; cực ≈ 9,83; Mặt Trăng ≈ 1,6 m/s²); chụp ảnh bìa treo tại A, C, kẻ đường trên GeoGebra/PowerPoint.",
     "en": "The roly-poly toy; Worksheet 5; Worksheet 6: hang at A, at C, find the intersection; the PhET simulation and the plumb-line video (extra). Keywords, checking sources, a table of g; photos of the card hung at A and C, lines drawn in GeoGebra or PowerPoint."
    },
    "sanPham": {
     "vi": "Tấm bìa của mỗi nhóm có hai đường AB, CD và điểm G; kiểm tra bằng điểm treo thứ ba hoặc đặt trên đầu ngón tay. Bảng g có ghi nguồn và trọng lượng của em ở mỗi nơi; tệp ảnh có điểm G (nộp tiết sau).",
     "en": "Each group's card with lines AB, CD and point G, checked with a third point or a fingertip. A table of g with sources and your weight at each place; a photo file with G marked (handed in next lesson)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi vì sao con lật đật không đổ, giao Phiếu 5 (slide 10, 4 phút); phát dụng cụ, giao nhóm 4 làm Phiếu 6 theo 3 bước (slide 11, 6 phút): “Be careful with the pins and the hooks.” Slide 12 (nếu còn giờ): chạy mô phỏng Trái Đất → Mặt Trăng, yêu cầu dự đoán trước. GV hướng dẫn hai nhiệm vụ A, B (slide 13, 5 phút); lớp không có mạng thì phát bảng g in sẵn.",
      "en": "T asks why a roly-poly toy does not fall over and gives Worksheet 5 (slide 10, 4 minutes); hands out the equipment and asks groups of four to do Worksheet 6 in 3 steps (slide 11, 6 minutes): “Be careful with the pins and the hooks.” Slide 12 (if there is time): T runs the Earth → Moon simulation and asks Ss to predict first. T explains tasks A and B (slide 13, 5 minutes); classes without Internet get a printed table of g.",
      "noi": [
       [
        "Why doesn't a roly-poly toy fall over?",
        "Vì sao con lật đật không bị đổ?"
       ],
       [
        "Work in groups of four. Be careful with the pins and the hooks.",
        "Làm việc nhóm bốn. Cẩn thận với đinh ghim và móc treo."
       ],
       [
        "Search for the value of g at the equator and at the poles. Write down your source.",
        "Tìm giá trị g ở xích đạo và ở hai cực. Ghi lại nguồn."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm treo bìa, kẻ đường theo dây dọi, tìm G, kiểm tra; quan sát mô phỏng, ghi dự đoán và kết quả. Nhóm tìm kiếm, ghi nguồn; chụp ảnh tấm bìa vừa làm; phần dựng hình làm ở nhà.",
      "en": "Groups hang the card, draw lines along the plumb line, find G and check it; they watch the simulation and write down their predictions and results. Groups search and record their sources; they photograph the card they have just made; the drawing part is done at home.",
      "noi": [
       [
        "Hang the card from point A and draw a line along the thread.",
        "Treo tấm bìa ở điểm A và kẻ một đường theo sợi chỉ."
       ],
       [
        "Take a photo of your card with the two lines.",
        "Chụp ảnh tấm bìa có hai đường kẻ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm giơ tấm bìa, giữ thăng bằng tại G trên đầu bút; giải thích bằng câu “T and P are on the same vertical line.” Một nhóm đọc bảng g và nguồn; lớp nhận xét độ tin cậy của nguồn.",
      "en": "Groups hold up their cards and balance them at G on a pen tip; they explain with the sentence “T and P are on the same vertical line.” One group reads out its table of g and its sources; the class comments on how reliable the sources are.",
      "noi": [
       [
        "Can you balance your card on the tip of a pen?",
        "Nhóm em giữ thăng bằng tấm bìa trên đầu bút được không?"
       ],
       [
        "Explain why, please. Use the sentence on the slide.",
        "Hãy giải thích vì sao. Dùng mẫu câu trên slide."
       ],
       [
        "Is this source reliable? How do you know?",
        "Nguồn này có đáng tin không? Vì sao em biết?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vật phẳng đồng chất, đối xứng có G ở tâm đối xứng (tam giác: giao ba trung tuyến); vật bất kì: treo ở hai điểm. Nhắc ghi trung thực nếu điểm thứ ba lệch G. GV chốt: g ở cực lớn hơn ở xích đạo; luôn ghi nguồn và đối chiếu SGK. Giao hoàn thành sản phẩm ở nhà.",
      "en": "T finalises: for a uniform symmetrical flat plate, G is at the centre of symmetry (for a triangle, where the three medians meet); for any shape, hang it from two points. T reminds Ss to record honestly if the third point is not at G. T concludes: g is greater at the poles than at the equator; always give the source and compare with the textbook. Ss finish the products at home.",
      "noi": [
       [
        "For a uniform symmetrical plate, the centre of gravity is at its centre of symmetry.",
        "Với tấm phẳng đồng chất, đối xứng, trọng tâm ở tâm đối xứng."
       ],
       [
        "g at the poles is greater than g at the equator, so your weight is a little greater there.",
        "g ở hai cực lớn hơn ở xích đạo nên trọng lượng của em ở đó lớn hơn một chút."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Lực căng dây (18 phút)",
     "en": "Activity 2.3. Tension in a string (18 min)"
    },
    "slide": [
     14,
     16
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Mô tả bằng ví dụ và biểu diễn vectơ lực căng (điểm đặt, phương, chiều); nêu lực căng là lực đàn hồi, dây nhẹ có lực căng hai đầu bằng nhau; nắm các bước giải bài toán lực căng.",
     "en": "Describe and draw tension (point, line, direction); tension is an elastic force; a light string has equal tension at both ends; learn the steps for tension problems."
    },
    "noiDung": {
     "vi": "Kéo dây cao su; định nghĩa và đặc điểm lực căng; Phiếu 7–8 (hai người kéo dây, người kéo thùng); lưu ý và 4 bước giải.",
     "en": "Stretching a rubber band; the definition and features; Worksheets 7–8; notes and four steps."
    },
    "sanPham": {
     "vi": "Mũi tên lực căng vẽ đúng ở hai đầu dây trong vở; câu trả lời “dây chỉ kéo, không đẩy”; 4 bước giải chép vào vở.",
     "en": "Tension arrows at both ends drawn correctly; the answer “a string only pulls”; the four steps in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát dây cao su: “Take a rubber band and stretch it.” (slide 14); giao nhóm vẽ mũi tên lực căng Phiếu 7–8 (slide 15); chiếu lưu ý và 4 bước (slide 16).",
      "en": "T hands out rubber bands: “Take a rubber band and stretch it.” (slide 14); asks groups to draw the tension arrows for Worksheets 7–8 (slide 15); shows the notes and the four steps (slide 16).",
      "noi": [
       [
        "Take a rubber band and stretch it. What do you feel?",
        "Lấy một sợi dây cao su và kéo dãn. Em cảm thấy gì?"
       ],
       [
        "Draw the tension at both ends of the string.",
        "Vẽ lực căng ở hai đầu dây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh kéo dây, cảm nhận lực; nhóm vẽ lực trên phiếu; chép 4 bước.",
      "en": "Ss stretch the band and feel the force; groups draw the forces on the worksheet; Ss copy the four steps.",
      "noi": [
       [
        "Work in groups. You have four minutes.",
        "Làm việc nhóm. Các em có bốn phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm vẽ lên bảng; lớp nhận xét chiều mũi tên.",
      "en": "A representative of each group draws on the board; the class comments on the direction of the arrows.",
      "noi": [
       [
        "Is this arrow in the right direction?",
        "Mũi tên này đúng chiều chưa?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lực căng dọc dây, hướng vào phần giữa dây, đặt tại chỗ tiếp xúc; độ lớn tìm bằng định luật II Newton.",
      "en": "T finalises: tension acts along the string, towards the middle of the string, at the point of contact; its magnitude is found with Newton's second law.",
      "noi": [
       [
        "A string can only pull. It cannot push.",
        "Sợi dây chỉ kéo, không đẩy được."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (16 phút)",
     "en": "Activity 3. Practice (16 min)"
    },
    "slide": [
     17,
     23
    ],
    "tiet": 2,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Xác định lực căng trong hệ dây treo vật đứng yên và có gia tốc; giải bài toán kết hợp trọng lực, lực căng và các định luật Newton. Lựa chọn công cụ đo (lực kế, cảm biến lực, ứng dụng điện thoại) để xác định lực căng (5.2.NC1b); đề xuất hệ thống AI cảnh báo lực căng vượt ngưỡng (NLd); phân tích ảnh hưởng của giám sát tự động tới an toàn con người, quyết định bảo trì (NLa). Củng cố trọng lượng, khối lượng, lực căng, trọng tâm; luyện nói tiếng Anh.",
     "en": "Find the tension for objects at rest and accelerating; solve problems with weight, tension and Newton's laws. Choose a tool to measure tension (5.2.NC1b); design an AI warning system (NLd); discuss how automatic monitoring affects safety and repair decisions (NLa). Practise weight, mass, tension and centre of gravity; practise speaking English."
    },
    "noiDung": {
     "vi": "Bài 1 (500 g, dây chịu 5,5 N); Bài 2 (con khỉ, 60° – 30°); mở rộng hai dây đối xứng (phần thêm); Bài 3 (gầu nước 5 kg, a = 0,5 m/s²) và bảng thang máy. Bảng so sánh công cụ đo; đo T của quả nặng 200 g (≈ 1,96 N) khi đứng yên và khi kéo nhanh; sơ đồ cảm biến – dữ liệu – mô hình AI – cảnh báo; câu hỏi báo động giả. 8 hộp: 490 N; 2 kg; khối lượng không đổi; 19,6 N; cách tìm trọng tâm; chiều lực căng; đọc P = mg.",
     "en": "Problem 1 (500 g, a 5.5 N string); Problem 2 (the monkey, 60° and 30°); two symmetrical strings (extra); Problem 3 (a 5 kg bucket, a = 0.5 m/s²) and the lift table. The tool table; measuring T for a 200 g mass (≈ 1.96 N) at rest and when pulled quickly; sensor – data – AI model – warning; the false-alarm question. 8 boxes: 490 N; 2 kg; mass does not change; 19.6 N; finding G; the direction of tension; reading P = mg."
    },
    "sanPham": {
     "vi": "T = 4,9 N, dây không đứt; T₁ ≈ 52 N > T₂ = 30 N; T = 30 N; T = 51,5 N; 19,6 N – 21,6 N – 17,6 N. Số liệu/đồ thị T theo thời gian (hoặc số liệu mẫu của GV); sơ đồ khối hệ thống cảnh báo của nhóm, có ngưỡng và người ra quyết định cuối cùng. Điểm các đội; câu trả lời bằng tiếng Anh.",
     "en": "T = 4.9 N, the string holds; T₁ ≈ 52 N > T₂ = 30 N; T = 30 N; T = 51.5 N; 19.6, 21.6 and 17.6 N. Tension data or graphs (or the teacher's sample data); each group's block diagram with a threshold and a person who decides. Team scores; answers in English."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Bài 1 cá nhân (slide 17), Bài 2 theo cặp (slide 18), Bài 3 theo nhóm (slide 20); slide 19 dành cho lớp khá hoặc giao về nhà. Nhắc: “Choose a positive direction before you write the equation.” GV giới thiệu công cụ, làm mẫu với lực kế/cảm biến (slide 21); giao nhóm thiết kế hệ thống cảnh báo cho tuyến cáp treo (slide 22): “In groups, design your own warning system for a cable car.” GV tổ chức 4 đội chọn hộp (slide 23, 4 phút): “You have twenty seconds to discuss with your team.”",
      "en": "T gives Problem 1 to individual Ss (slide 17), Problem 2 to pairs (slide 18) and Problem 3 to groups (slide 20); slide 19 is for stronger classes or for homework. T reminds Ss: “Choose a positive direction before you write the equation.” T introduces the measuring tools and demonstrates with a spring balance or a force sensor (slide 21); asks groups to design a warning system for a cable car line (slide 22): “In groups, design your own warning system for a cable car.” T organises 4 teams to choose boxes (slide 23, 4 minutes): “You have twenty seconds to discuss with your team.”",
      "noi": [
       [
        "Work on Problem 1 on your own.",
        "Các em tự làm Bài 1."
       ],
       [
        "Choose a positive direction before you write the equation.",
        "Chọn chiều dương trước khi viết phương trình."
       ],
       [
        "Which tool would you choose to measure the tension? Why?",
        "Em chọn công cụ nào để đo lực căng? Vì sao?"
       ],
       [
        "In groups, design your own warning system for a cable car.",
        "Theo nhóm, thiết kế hệ thống cảnh báo cho tuyến cáp treo."
       ],
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có hai mươi giây để bàn với đội."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ lực, chọn chiều dương, viết định luật II, tính bằng máy tính. Nhóm đo, quan sát số chỉ tăng khi kéo nhanh; vẽ sơ đồ khối trên giấy A4. Đội thảo luận, trả lời.",
      "en": "Ss draw the forces, choose a positive direction, write Newton's second law and calculate. Groups measure and see the reading increase when the mass is pulled up quickly; they draw a block diagram on A4 paper. The teams discuss and answer.",
      "noi": [
       [
        "First, draw all the forces on the object.",
        "Trước hết, vẽ tất cả các lực tác dụng lên vật."
       ],
       [
        "Watch the reading when I pull the mass up quickly.",
        "Quan sát số chỉ khi thầy/cô kéo nhanh quả nặng lên."
       ],
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Ba học sinh lên bảng trình bày ba bài; lớp so sánh đáp số. Hai nhóm trình bày sơ đồ; lớp trả lời câu hỏi báo động giả. GV mở đáp án, cộng điểm (tiếng Anh 2 điểm, tiếng Việt 1 điểm).",
      "en": "Three Ss present the three problems on the board; the class compares the answers. Two groups present their diagrams; the class answers the false-alarm question. T shows the answer and gives points (2 points in English, 1 point in Vietnamese).",
      "noi": [
       [
        "Swap worksheets with your partner and check the answers.",
        "Đổi phiếu với bạn và kiểm tra đáp án."
       ],
       [
        "What should people do if the system gives a false alarm?",
        "Nếu hệ thống báo động giả thì con người nên làm gì?"
       ],
       [
        "Well done! That's exactly right.",
        "Giỏi lắm! Hoàn toàn chính xác."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: đứng yên T = P; có gia tốc T = m(g + a) với chiều dương hướng lên; đoạn dây dốc hơn căng hơn; luôn so với lực căng giới hạn. GV chốt: T tăng khi gia tốc hướng lên; AI giúp cảnh báo sớm nhưng con người kiểm tra và quyết định; ngưỡng an toàn thấp hơn lực căng giới hạn. GV sửa lỗi hay gặp: quên đổi g ra kg, nhầm trọng lượng với khối lượng.",
      "en": "T finalises: at rest, T = P; when accelerating, T = m(g + a) with the upward direction positive; the steeper part of the string has the greater tension; always compare with the maximum safe tension. T concludes: T increases when the acceleration points upwards; AI helps to give early warnings, but people check and decide; the safe threshold is lower than the maximum tension the cable can hold. T corrects common mistakes: forgetting to change grams into kilograms and confusing weight with mass.",
      "noi": [
       [
        "The tension is 4.9 newtons, which is less than 5.5 newtons, so the string does not break.",
        "Lực căng là 4,9 N, nhỏ hơn 5,5 N nên dây không đứt."
       ],
       [
        "AI can warn us early, but a person makes the final decision.",
        "AI có thể cảnh báo sớm, nhưng con người ra quyết định cuối cùng."
       ],
       [
        "Remember: 500 grams is nought point five kilograms.",
        "Nhớ: 500 gam là 0,5 kilôgam."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: chọn dây đủ bền (11 phút)",
     "en": "Activity 4. Application: choosing a strong enough rope (11 min)"
    },
    "slide": [
     24,
     28
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Liên hệ thực tế: vệ tinh rơi về Trái Đất, xe chở hàng cao, cáp thang máy, dây dọi của thợ xây; ý thức an toàn. Hệ thống từ vựng, kiến thức; giao nhiệm vụ về nhà, sản phẩm nhóm.",
     "en": "Link to real life: satellites, high loads, lift cables, builders' plumb lines; think about safety. Sum up words and ideas; give homework and group products."
    },
    "noiDung": {
     "vi": "Bốn tình huống; câu hỏi xếp hàng trên xe tải. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); Ghi nhớ; nhiệm vụ về nhà (trọng tâm vật đối xứng, vệ tinh, sản phẩm nhóm, sơ đồ tư duy các loại lực, đọc Bài 18).",
     "en": "Four situations; the question about loading a lorry. Match the cards; true or false (extra); Remember box; homework (G of symmetrical plates, satellites, group products, a mind map of forces, read Lesson 18)."
    },
    "sanPham": {
     "vi": "Câu trả lời: hạ thấp trọng tâm để xe khó lật. Kết quả trò chơi; nhiệm vụ về nhà ghi vào vở.",
     "en": "The answer: keep the centre of gravity low. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu tình huống (slide 24): “Tell your partner one example of tension at home.” GV mời mỗi đội một bạn ghép thẻ – kiểm tra nhanh 5 từ khoá của bảng từ vựng (slide 25); chơi đúng/sai nếu còn giờ (slide 26); chiếu Ghi nhớ (slide 27).",
      "en": "T presents the situations (slide 24): “Tell your partner one example of tension at home.” T invites one S from each team to match the cards – a quick check of 5 key words from the vocabulary list (slide 25); plays true or false if there is time (slide 26); shows the summary (slide 27).",
      "noi": [
       [
        "Tell your partner one example of tension at home.",
        "Kể cho bạn bên cạnh một ví dụ về lực căng ở nhà."
       ],
       [
        "Let's check the key words. Come to the board and match the cards.",
        "Cùng kiểm tra từ khoá. Em lên bảng ghép thẻ."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút. Học sinh ghép thẻ, đọc to từ tiếng Anh; giơ thẻ đúng/sai.",
      "en": "Ss discuss in pairs for 1 minute. Ss match the cards and read the English words aloud; they hold up true/false cards.",
      "noi": [
       [
        "You have one minute. Please start now.",
        "Các em có một phút. Bắt đầu nào."
       ],
       [
        "Show me your card.",
        "Giơ thẻ lên nào."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời; lớp chọn đáp án. Đội nhanh, đúng được khen; học sinh nêu lại sự khác nhau giữa trọng lượng và khối lượng.",
      "en": "Some Ss answer; the class chooses the answer. The fastest correct team is praised; Ss restate the difference between weight and mass.",
      "noi": [
       [
        "Why does a lorry carry heavy goods at the bottom?",
        "Vì sao xe tải xếp hàng nặng ở dưới?"
       ],
       [
        "What is the difference between weight and mass?",
        "Trọng lượng và khối lượng khác nhau thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt vai trò của trọng tâm và lực căng giới hạn đối với an toàn. GV tổng kết, giao nhiệm vụ về nhà và sản phẩm nhóm (slide 13, 22); chào lớp (slide 28).",
      "en": "T concludes on the role of the centre of gravity and of the maximum safe tension in safety. T sums up and gives the homework and the group products (slides 13, 22); T says goodbye (slide 28).",
      "noi": [
       [
        "A low centre of gravity makes a vehicle more stable.",
        "Trọng tâm thấp giúp xe vững hơn."
       ],
       [
        "To sum up, weight is a force, and tension acts along the string and always pulls.",
        "Tóm lại, trọng lượng là lực; lực căng dọc theo dây và luôn kéo."
       ],
       [
        "For homework, please finish your group products. See you next time.",
        "Về nhà hoàn thành sản phẩm nhóm. Hẹn gặp lại."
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
    "vi": "Bài 17. Trọng lực và lực căng",
    "en": "Lesson 17. Weight and tension"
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
      "vi": "Thời lượng: 2 tiết · Tuần 15 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 15 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start Lesson 17: weight and tension.",
     "Hôm nay chúng ta học Bài 17: Trọng lực và lực căng."
    ],
    [
     "Why does an apple fall down? Why doesn't a hanging lamp fall? Let's find out.",
     "Vì sao quả táo rơi xuống? Vì sao chiếc đèn treo không rơi? Cùng tìm hiểu nhé."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 17, please.",
     "Các em mở sách đến Bài 17."
    ],
    [
     "Take out your notebooks, a ruler and a calculator.",
     "Các em lấy vở, thước kẻ và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "weight",
     "/weɪt/",
     "trọng lượng"
    ],
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "dynamics",
     "/daɪˈnæmɪks/",
     "động lực học"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 15). Tiết 1: từ vựng (slide 4, theo tài liệu tập huấn), khởi động (trò “Cướp vàng” ôn Bài 13–16), tình huống mở đầu, I. Trọng lực – trọng lượng – phân biệt với khối lượng – trọng tâm, thí nghiệm dây dọi, thí nghiệm mô phỏng/video (slide 12, phần thêm), hoạt động năng lực số về g và trọng tâm (slide 1–13). Tiết 2: II. Lực căng, phiếu học tập 7–8, luyện tập (bóng đèn, con khỉ), vật chuyển động có gia tốc, hoạt động đo lực căng, AI cảnh báo lực căng, trò chơi, vận dụng, củng cố (slide 14–27). Nếu thiếu giờ: slide 12 (thí nghiệm), 19 (hai dây đối xứng) và 26 (đúng/sai) là phần thêm; hoạt động ở slide 13 giao nhóm làm ở nhà. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nêu được sự khác nhau giữa trọng lượng (là lực) và khối lượng (lượng chất, đặc trưng cho mức quán tính).",
       "en": "State the difference between weight (a force) and mass (the amount of matter, a measure of inertia)."
      },
      {
       "vi": "Mô tả bằng ví dụ thực tế và biểu diễn bằng hình vẽ vectơ trọng lực và lực căng dây.",
       "en": "Describe with real examples and draw the vectors of the gravitational force and the tension in a string."
      },
      {
       "vi": "Giải thích được vị trí trọng tâm của vật có dạng hình học đối xứng và vật không đối xứng.",
       "en": "Explain where the centre of gravity is for symmetrical and non-symmetrical objects."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: xác định lực căng trong hệ dây treo vật đứng yên hoặc chuyển động có gia tốc; giải bài toán kết hợp trọng lực, lực căng và các định luật Newton; làm thí nghiệm tìm trọng tâm vật phẳng, mỏng bằng dây dọi.",
      "en": "**Skills**: find the tension in strings holding objects at rest or accelerating; solve problems with weight, tension and Newton's laws; find the centre of gravity of a thin flat plate with a plumb line."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: chăm chỉ (tự hệ thống các loại lực bằng sơ đồ tư duy); trung thực khi làm thí nghiệm, ghi số liệu; có trách nhiệm, cẩn trọng khi dùng thiết bị treo, móc.",
      "en": "**Attitudes**: work hard (make a mind map of forces); be honest in experiments and with data; be careful and responsible with hanging equipment and hooks."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn two forces: the gravitational force and the tension in a string.",
     "Chúng ta học hai lực: trọng lực và lực căng dây."
    ],
    [
     "We will also find the centre of gravity of a flat object with a plumb line.",
     "Chúng ta còn tìm trọng tâm của một vật phẳng bằng dây dọi."
    ]
   ],
   "hoiGV": [
    [
     "Is weight the same as mass? Make a guess.",
     "Trọng lượng có giống khối lượng không? Em thử đoán.",
     "No – weight is a force (N), mass is in kg. We will check today."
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
     "mass",
     "/mæs/",
     "khối lượng"
    ],
    [
     "inertia",
     "/ɪˈnɜːʃə/",
     "quán tính"
    ],
    [
     "centre of gravity",
     "/ˈsentər əv ˈɡrævəti/",
     "trọng tâm"
    ],
    [
     "plumb line",
     "/ˈplʌm laɪn/",
     "dây dọi"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Gợi ý giao việc “sơ đồ tư duy các loại lực” (phẩm chất chăm chỉ) làm ở nhà, nối với Bài 18, 19."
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc thông tin: g thay đổi thế nào ở các vị trí khác nhau trên Trái Đất.",
         "en": "Search and filter information: how g changes at different places on the Earth."
        }
       ],
       [
        {
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Tích hợp số liệu thí nghiệm vào hình vẽ đồ hoạ để tìm trọng tâm vật phẳng không đối xứng.",
         "en": "Put experimental data into a graphic to find the centre of gravity of a non-symmetrical plate."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Chọn công cụ đo (cảm biến lực, ứng dụng trên điện thoại) để xác định lực căng dây trong hệ treo vật đơn giản.",
         "en": "Choose a measuring tool (a force sensor, a phone app) to find the tension in a simple hanging system."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Tìm hiểu AI giám sát an toàn công trình, hệ thống dây cáp treo qua cảm biến thông minh.",
         "en": "Learn how AI uses smart sensors to monitor the safety of buildings and cable systems."
        }
       ],
       [
        {
         "vi": "NLd · NLa",
         "en": "NLd · NLa"
        },
        {
         "vi": "Đề xuất hệ thống AI cảnh báo khi lực căng vượt ngưỡng an toàn; phân tích ảnh hưởng của giám sát tự động tới an toàn con người, quyết định bảo trì.",
         "en": "Design an AI system that warns when tension goes over a safe limit; discuss how automatic monitoring affects people's safety and repair decisions."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "In this lesson, we also use digital tools: a search engine, a drawing app and a force sensor.",
     "Trong bài này, chúng ta còn dùng công cụ số: công cụ tìm kiếm, phần mềm vẽ và cảm biến lực."
    ],
    [
     "We will see how AI can watch the tension in cables and warn people in time.",
     "Chúng ta sẽ thấy AI có thể theo dõi lực căng trong dây cáp và cảnh báo con người kịp thời."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever seen a cable car or a cable-stayed bridge?",
     "Em đã từng thấy cáp treo hay cầu dây văng chưa?",
     "Yes – free answer (cầu dây văng, cáp treo ở các khu du lịch)."
    ]
   ],
   "tu": [
    [
     "search engine",
     "/ˈsɜːtʃ ˌendʒɪn/",
     "công cụ tìm kiếm"
    ],
    [
     "force sensor",
     "/fɔːs ˈsensə(r)/",
     "cảm biến lực"
    ],
    [
     "monitor",
     "/ˈmɒnɪtə(r)/",
     "giám sát"
    ],
    [
     "threshold",
     "/ˈθreʃhəʊld/",
     "ngưỡng"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.1.NC1b, 3.2.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLa). Thực hiện ở slide 13 (g theo vị trí, trọng tâm vật không đối xứng), slide 21 (đo lực căng) và slide 22 (AI cảnh báo lực căng)."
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
        "gravity / gravitational force",
        "trọng lực, lực hấp dẫn",
        "Gravity pulls every object towards the centre of the Earth."
       ],
       [
        "weight",
        "trọng lượng",
        "Weight is the magnitude of the gravitational force acting on an object."
       ],
       [
        "centre of gravity",
        "trọng tâm",
        "The gravitational force on an object may be considered to act at its centre of gravity."
       ],
       [
        "tension",
        "lực căng dây",
        "The tension in the rope supports the hanging lamp."
       ],
       [
        "string / rope / cable",
        "dây, sợi dây, cáp",
        "The bucket hangs from a strong rope."
       ],
       [
        "spring balance",
        "lực kế lò xo",
        "A spring balance can be used to measure the weight of an object directly."
       ],
       [
        "hang",
        "treo",
        "The picture hangs from a nail on the wall."
       ],
       [
        "pulley",
        "ròng rọc",
        "A pulley changes the direction of the tension in the rope."
       ],
       [
        "suspended",
        "được treo",
        "A suspended object experiences both weight and tension."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Trọng lượng của vật là … niutơn.”",
       "en": "Useful language: “The weight of the object is … newtons.”"
      },
      {
       "vi": "Mẫu câu: “Lực căng hướng dọc theo dây và kéo vật.”",
       "en": "Useful language: “The tension acts along the string and pulls on the object.”"
      },
      {
       "vi": "Mẫu câu: “Vật đứng yên vì lực căng cân bằng với trọng lực.”",
       "en": "Useful language: “The object is at rest because the tension balances the weight.”"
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
     "Listen and repeat: gravitational force, centre of gravity, suspended.",
     "Nghe và nhắc lại: gravitational force, centre of gravity, suspended."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “trọng tâm”?",
     "Từ nào có nghĩa là “trọng tâm”?",
     "Centre of gravity."
    ],
    [
     "What can we use to measure the weight of an object directly?",
     "Dùng gì để đo trực tiếp trọng lượng của vật?",
     "A spring balance (lực kế lò xo)."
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
     "gravitational",
     "/ˌɡrævɪˈteɪʃənl/",
     "(thuộc) hấp dẫn"
    ],
    [
     "centre of gravity",
     "/ˈsentər əv ˈɡrævəti/",
     "trọng tâm"
    ],
    [
     "suspended",
     "/səˈspendɪd/",
     "được treo"
    ],
    [
     "pulley",
     "/ˈpʊli/",
     "ròng rọc"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (gravitational, suspended, pulley); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 25: gravitational force, weight, centre of gravity, tension, spring balance). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Trong bài, “trọng lực” dùng “gravitational force”, “trọng lượng” dùng “weight” (độ lớn của trọng lực). Từ khoá lấy đúng bảng từ vựng Lesson 12 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Trong mỗi hình có những lực nào?",
    "en": "Period 1 · Activity 1. Warm-up: which forces act in each picture?"
   },
   "tieu": {
    "vi": "Trò chơi “Cướp vàng”: ôn các định luật Newton",
    "en": "Gold rush: review Newton's laws"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Chọn phát biểu SAI về quán tính.",
         "en": "Which statement about inertia is FALSE?"
        },
        "chon": [
         "Quán tính là xu hướng chống lại sự thay đổi vận tốc / Inertia is the tendency to resist a change in velocity",
         "Không chịu lực nào, vật đứng yên sẽ tiếp tục đứng yên / With no force, an object at rest stays at rest",
         "Chịu hệ lực không cân bằng, vận tốc của vật không thay đổi / With unbalanced forces, the velocity does not change",
         "Chịu hệ lực cân bằng, vận tốc của vật không thay đổi / With balanced forces, the velocity does not change"
        ],
        "dung": 2,
        "dap": {
         "vi": "Hợp lực khác 0 thì vật có gia tốc, vận tốc thay đổi.",
         "en": "A non-zero net force gives an acceleration, so the velocity changes."
        }
       },
       {
        "cau": {
         "vi": "Xe ô tô rẽ quặt sang phải, người ngồi trong xe bị xô về phía nào?",
         "en": "A car turns sharply to the right. Which way are the passengers thrown?"
        },
        "chon": [
         "Trước / forwards",
         "Sau / backwards",
         "Trái / to the left",
         "Phải / to the right"
        ],
        "dung": 2,
        "dap": {
         "vi": "Do quán tính, người có xu hướng giữ hướng chuyển động cũ nên bị xô sang trái.",
         "en": "Because of inertia, they keep moving in the old direction, so they are thrown to the left."
        }
       },
       {
        "cau": {
         "vi": "Vật đang chuyển động với vận tốc 10 m/s. Nếu bỗng nhiên tất cả các lực tác dụng lên nó mất đi thì",
         "en": "An object moves at 10 m/s. Suddenly all the forces on it disappear. Then"
        },
        "chon": [
         "vật chậm dần rồi dừng / it slows down and stops",
         "vật dừng lại ngay / it stops at once",
         "vật đi ngược lại / it moves backwards",
         "vật chuyển động thẳng đều 10 m/s / it keeps moving at 10 m/s in the same direction"
        ],
        "dung": 3,
        "dap": {
         "vi": "Định luật I Newton.",
         "en": "Newton's first law."
        }
       },
       {
        "qua": {
         "vi": "Rương vàng! Đội em được +2 điểm mà không cần trả lời.",
         "en": "A gold chest! Your team gets two points without answering."
        }
       },
       {
        "cau": {
         "vi": "Khối lượng của một vật đặc trưng cho",
         "en": "The mass of an object tells us"
        },
        "chon": [
         "vật nặng hay nhẹ / how heavy it feels",
         "vật nhanh hay chậm / how fast it moves",
         "mức quán tính lớn hay nhỏ / how much inertia it has",
         "thể tích lớn hay nhỏ / how big it is"
        ],
        "dung": 2,
        "dap": {
         "vi": "Khối lượng là đại lượng đặc trưng cho mức quán tính của vật.",
         "en": "Mass is a measure of the inertia of an object."
        }
       },
       {
        "cau": {
         "vi": "Quả bóng 500 g đang nằm yên bị đá bằng lực 250 N trong 0,02 s. Bóng bay đi với tốc độ",
         "en": "A 500 g ball at rest is kicked with a force of 250 N for 0.02 s. Its speed is"
        },
        "chon": [
         "10 m/s",
         "0,1 m/s / 0.1 m/s",
         "0,01 m/s / 0.01 m/s",
         "2,5 m/s / 2.5 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "a = F/m = 250/0,5 = 500 m/s²; v = a·t = 500 · 0,02 = 10 m/s.",
         "en": "a = F/m = 250/0.5 = 500 m/s²; v = a·t = 500 × 0.02 = 10 m/s."
        }
       },
       {
        "cau": {
         "vi": "Chọn phát biểu SAI về định luật III Newton.",
         "en": "Which statement about Newton's third law is FALSE?"
        },
        "chon": [
         "Lực và phản lực luôn xuất hiện thành cặp / Forces always come in pairs",
         "Lực và phản lực là hai lực trực đối / They are equal and opposite",
         "Lực và phản lực là cặp lực cân bằng / They are a pair of balanced forces",
         "Lực và phản lực đặt vào hai vật khác nhau / They act on two different objects"
        ],
        "dung": 2,
        "dap": {
         "vi": "Lực và phản lực đặt vào hai vật khác nhau nên không cân bằng nhau.",
         "en": "They act on different objects, so they do not balance each other."
        }
       },
       {
        "cau": {
         "vi": "Người có trọng lượng 500 N đứng yên trên mặt đất. Lực mặt đất tác dụng lên người có độ lớn",
         "en": "A person who weighs 500 N stands still on the ground. The ground pushes on the person with a force of"
        },
        "chon": [
         "bằng 500 N / 500 N",
         "nhỏ hơn 500 N / less than 500 N",
         "lớn hơn 500 N / more than 500 N",
         "tuỳ nơi đứng / it depends on the place"
        ],
        "dung": 0,
        "dap": {
         "vi": "Người đứng yên: phản lực cân bằng với trọng lực, N = P = 500 N.",
         "en": "The person is at rest, so the normal force balances the weight: N = P = 500 N."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's play “Gold rush”. Each team chooses a treasure box.",
     "Chúng ta chơi “Cướp vàng”. Mỗi đội chọn một rương kho báu."
    ],
    [
     "The questions are about Newton's three laws.",
     "Các câu hỏi ôn ba định luật Newton."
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
    ],
    [
     "Why are the passengers thrown to the left?",
     "Vì sao hành khách bị xô sang trái?",
     "Because of inertia (do quán tính)."
    ]
   ],
   "lenh": [
    [
     "Let's divide the class into four teams.",
     "Cả lớp chia thành bốn đội."
    ],
    [
     "You have fifteen seconds for each question.",
     "Mỗi câu các em có mười lăm giây."
    ]
   ],
   "tu": [
    [
     "treasure",
     "/ˈtreʒə(r)/",
     "kho báu"
    ],
    [
     "passenger",
     "/ˈpæsɪndʒə(r)/",
     "hành khách"
    ],
    [
     "balanced forces",
     "/ˈbælənst ˈfɔːsɪz/",
     "lực cân bằng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “CƯỚP VÀNG” (10 câu ôn Bài 13–16, chọn rương kho báu +20, +50, ×2, hoán đổi…). Ở đây chọn 7 câu (câu 1, 2, 3, 5, 7, 9, 10) + 1 rương may mắn. Câu 1: phương án C của PowerPoint “gia tốc không thay đổi” được sửa thành “vận tốc không thay đổi” cho chặt chẽ. Đã tính lại câu 7: v = F·t/m = 250 · 0,02 / 0,5 = 10 m/s. Có thể chơi bằng Blooket như gợi ý trong PowerPoint nếu lớp có mạng. Rà soát theo tài liệu tập huấn (13/12/2026): giảm trò chơi từ 7 còn 4 phút và slide Năng lực số và AI từ 2 còn 1 phút để dành 4 phút cho slide từ vựng (slide 4) – mở khoảng 5 rương (4 câu hỏi và rương vàng) rồi chuyển ý; tiết 2 vốn 46 phút nên trò Hộp quà bí mật (slide 23) giảm từ 5 còn 4 phút để mỗi tiết đúng 45 phút."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Trong mỗi hình có những lực nào?",
    "en": "Period 1 · Activity 1. Warm-up: which forces act in each picture?"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: Đây là những lực nào?",
    "en": "Worksheet 1: Which forces are these?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Quả táo chín rụng xuống đất.",
       "en": "A ripe apple falls to the ground."
      },
      {
       "vi": "Chiếc đèn treo bằng sợi dây đứng yên dưới trần nhà.",
       "en": "A lamp hangs still from the ceiling on a string."
      },
      {
       "vi": "Kéo gầu nước từ dưới giếng lên bằng dây.",
       "en": "We pull a bucket of water up from a well with a rope."
      },
      {
       "vi": "Hai đội kéo co, sợi dây căng thẳng.",
       "en": "Two teams play tug of war; the rope is tight."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "1) Các tình huống trên liên quan đến những lực nào? 2) Tình huống nào có trọng lực, tình huống nào có lực căng dây? 3) Kể thêm tình huống có trọng lực và lực căng.",
      "en": "1) Which forces are in these situations? 2) Where is the gravitational force? Where is the tension in a rope? 3) Give more examples of weight and tension."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong tình huống chiếc đèn treo đứng yên, có những lực nào tác dụng lên đèn?",
       "en": "Which forces act on the hanging lamp at rest?"
      },
      "chon": [
       {
        "vi": "Trọng lực và lực căng của dây",
        "en": "The gravitational force and the tension in the string"
       },
       {
        "vi": "Chỉ có trọng lực",
        "en": "Only the gravitational force"
       },
       {
        "vi": "Chỉ có lực căng",
        "en": "Only the tension"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trái Đất kéo đèn xuống (trọng lực), dây kéo đèn lên (lực căng); hai lực cân bằng nên đèn đứng yên.",
       "en": "The Earth pulls the lamp down (weight) and the string pulls it up (tension). The two forces balance, so the lamp stays at rest."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at these four situations. Which forces can you see?",
     "Nhìn bốn tình huống này. Em thấy những lực nào?"
    ],
    [
     "The apple falls because the Earth pulls it down.",
     "Quả táo rơi vì Trái Đất kéo nó xuống."
    ],
    [
     "The lamp does not fall because the string pulls it up.",
     "Chiếc đèn không rơi vì sợi dây kéo nó lên."
    ]
   ],
   "hoiGV": [
    [
     "Can you give another example of tension?",
     "Em kể thêm một ví dụ về lực căng được không?",
     "A guitar string, a lift cable, a clothes line (dây đàn, cáp thang máy, dây phơi)."
    ],
    [
     "Is there a gravitational force on the bucket?",
     "Gầu nước có chịu trọng lực không?",
     "Yes, every object near the Earth has weight (có)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for two minutes.",
     "Thảo luận với bạn bên cạnh trong hai phút."
    ]
   ],
   "tu": [
    [
     "tug of war",
     "/ˌtʌɡ əv ˈwɔː(r)/",
     "kéo co"
    ],
    [
     "bucket",
     "/ˈbʌkɪt/",
     "cái gầu, cái xô"
    ],
    [
     "ceiling",
     "/ˈsiːlɪŋ/",
     "trần nhà"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 1” (các tình huống liên quan đến lực nào; chỉ ra hình có trọng lực, lực căng; kể thêm tình huống). Hình trong PowerPoint bị mất nên thay bằng 4 tình huống mô tả bằng lời; có thể chiếu ảnh thật của thầy/cô."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Trọng lực, trọng lượng",
    "en": "Period 1 · Activity 2.1. Gravity and weight"
   },
   "tieu": {
    "vi": "1. Trọng lực",
    "en": "1. The gravitational force"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai17/trong-luc.svg",
        "w": 520,
        "h": 420,
        "alt": "Trọng lực đặt tại trọng tâm G của quả cầu, thước đồng chất và quả dọi, hướng thẳng đứng xuống",
        "chu": {
         "vi": "Trọng lực đặt tại trọng tâm G, phương thẳng đứng, chiều xuống.",
         "en": "The gravitational force acts at the centre of gravity G, vertically downwards."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Khi buông tay, các vật quanh ta đều rơi xuống vì Trái Đất hút chúng. **Trọng lực** là lực hấp dẫn do Trái Đất tác dụng lên vật (một trường hợp riêng của lực hấp dẫn), kí hiệu **P⃗**.",
         "en": "When we let go, things fall because the Earth pulls them. The **gravitational force** is the gravitational pull of the Earth on an object (a special case of gravity). Symbol: **P⃗**."
        }
       },
       {
        "bang": {
         "dau": [
          "",
          ""
         ],
         "hang": [
          [
           {
            "vi": "Phương",
            "en": "Line of action"
           },
           {
            "vi": "thẳng đứng",
            "en": "vertical"
           }
          ],
          [
           {
            "vi": "Chiều",
            "en": "Direction"
           },
           {
            "vi": "từ trên xuống",
            "en": "downwards"
           }
          ],
          [
           {
            "vi": "Điểm đặt",
            "en": "Point of application"
           },
           {
            "vi": "trọng tâm G của vật",
            "en": "the centre of gravity G"
           }
          ],
          [
           {
            "vi": "Độ lớn",
            "en": "Magnitude"
           },
           {
            "vi": "P = mg",
            "en": "P = mg"
           }
          ]
         ]
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Trọng lực tác dụng lên một quả bóng đang bay lên có chiều",
          "en": "A ball is moving upwards. The gravitational force on it points"
         },
         "chon": [
          {
           "vi": "hướng xuống",
           "en": "downwards"
          },
          {
           "vi": "hướng lên",
           "en": "upwards"
          },
          {
           "vi": "theo hướng chuyển động",
           "en": "in the direction of motion"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Trọng lực luôn hướng thẳng đứng xuống, không phụ thuộc vào chuyển động của vật.",
          "en": "The gravitational force always points vertically down, however the object moves."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Why does everything fall when we let it go? The Earth pulls it.",
     "Vì sao mọi vật rơi khi ta buông tay? Vì Trái Đất kéo nó."
    ],
    [
     "This pull is the gravitational force. Its line of action is vertical and it points downwards.",
     "Lực kéo này là trọng lực. Nó có phương thẳng đứng, chiều hướng xuống."
    ],
    [
     "It acts at a special point: the centre of gravity, G.",
     "Nó đặt tại một điểm đặc biệt: trọng tâm G."
    ]
   ],
   "hoiGV": [
    [
     "What does a builder use a plumb line for?",
     "Thợ xây dùng dây dọi để làm gì?",
     "To check that a wall is vertical (kiểm tra tường thẳng đứng)."
    ],
    [
     "Is the gravitational force a kind of gravity?",
     "Trọng lực có phải là một loại lực hấp dẫn không?",
     "Yes, a special case: the pull of the Earth (có, trường hợp riêng)."
    ]
   ],
   "lenh": [
    [
     "Draw the vector P at G in your notebook.",
     "Vẽ vectơ P⃗ tại G vào vở."
    ]
   ],
   "tu": [
    [
     "gravitational force",
     "/ˌɡrævɪˈteɪʃənl fɔːs/",
     "trọng lực"
    ],
    [
     "vertical",
     "/ˈvɜːtɪkl/",
     "thẳng đứng"
    ],
    [
     "point of application",
     "/pɔɪnt əv ˌæplɪˈkeɪʃn/",
     "điểm đặt"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, “Phiếu học tập 2” (vì sao buông tay vật rơi; phương, chiều, điểm đặt) và slide “1. Trọng lực” (bảng phương – chiều – điểm đặt – độ lớn). Hình dùng lại từ trang bài học. Tên tiếng Anh: “gravitational force” (trọng lực), “weight” (trọng lượng) – theo trang bài học."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Trọng lực, trọng lượng",
    "en": "Period 1 · Activity 2.1. Gravity and weight"
   },
   "tieu": {
    "vi": "2. Trọng lượng · Phiếu học tập số 3",
    "en": "2. Weight · Worksheet 3"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Vật rơi tự do chỉ chịu trọng lực và có gia tốc g. Theo định luật II Newton: P⃗ = m·g⃗.",
         "en": "In free fall, the only force is the gravitational force and the acceleration is g. By Newton's second law: P⃗ = m·g⃗."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "**Trọng lượng** là độ lớn của trọng lực: **P = mg**",
          "en": "**Weight** is the magnitude of the gravitational force: **P = mg**"
         },
         {
          "vi": "P (N); m (kg); g (m/s²). Gần mặt đất g ≈ 9,8 m/s² (bài tập có thể lấy 10 m/s²).",
          "en": "P (N); m (kg); g (m/s²). Near the Earth's surface g ≈ 9.8 m/s² (problems may use 10 m/s²)."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Phiếu 3.** Lực kế (Hình 17.2 SGK) chỉ vạch 10 N. a) Tính trọng lượng, khối lượng của vật (g = 9,8 m/s²). b) Biểu diễn các lực tác dụng lên vật.",
         "en": "**Worksheet 3.** A spring balance (Figure 17.2) reads 10 N. a) Find the weight and the mass of the object (g = 9.8 m/s²). b) Draw the forces on the object."
        }
       },
       {
        "ds": [
         {
          "vi": "a) Vật đứng yên: F_đh = P → **P = 10 N**; **m = P/g = 10/9,8 ≈ 1,02 kg**.",
          "en": "a) The object is at rest: spring force = P → **P = 10 N**; **m = P/g = 10/9.8 ≈ 1.02 kg**."
         },
         {
          "vi": "b) Hai lực: trọng lực P⃗ (hướng xuống) và lực đàn hồi F⃗_đh của lò xo (hướng lên), cùng giá, cùng độ lớn 10 N – hai lực cân bằng.",
          "en": "b) Two forces: the weight P⃗ (down) and the spring force (up), on the same line, both 10 N – they balance."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The size of the gravitational force is called weight. Weight equals mass times g.",
     "Độ lớn của trọng lực gọi là trọng lượng. Trọng lượng bằng khối lượng nhân g."
    ],
    [
     "We measure weight in newtons with a spring balance.",
     "Ta đo trọng lượng bằng niutơn với lực kế."
    ],
    [
     "The reading is ten newtons, so the mass is about one point zero two kilograms.",
     "Lực kế chỉ 10 N nên khối lượng khoảng 1,02 kg."
    ]
   ],
   "hoiGV": [
    [
     "Why does the spring balance show the weight of the object?",
     "Vì sao số chỉ lực kế bằng trọng lượng của vật?",
     "The object is at rest, so the spring force balances the weight (hai lực cân bằng)."
    ],
    [
     "What is the weight of a 50 kg student? Take g = 9.8 m/s².",
     "Bạn học sinh 50 kg có trọng lượng bao nhiêu? Lấy g = 9,8 m/s².",
     "P = 50 × 9.8 = 490 N."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and solve Worksheet 3.",
     "Làm theo cặp, giải phiếu học tập số 3."
    ]
   ],
   "tu": [
    [
     "weight",
     "/weɪt/",
     "trọng lượng"
    ],
    [
     "spring balance",
     "/ˌsprɪŋ ˈbæləns/",
     "lực kế"
    ],
    [
     "free fall",
     "/ˌfriː ˈfɔːl/",
     "rơi tự do"
    ],
    [
     "newton",
     "/ˈnjuːtn/",
     "niutơn (N)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 2” câu 3–4 (định luật II cho vật rơi tự do → P = m.g), slide “2. Trọng lượng” và “Phiếu học tập 3” (lực kế Hình 17.2 chỉ 10 N; lời giải: F_đh = 10 N → P = 10 N; hai lực cân bằng). PowerPoint mất giá trị g → lấy g = 9,8 m/s² theo SGK. Đã tính lại: 10/9,8 = 1,0204 ≈ 1,02 kg (nếu lấy g = 10 thì m = 1 kg)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Trọng lực, trọng lượng",
    "en": "Period 1 · Activity 2.1. Gravity and weight"
   },
   "tieu": {
    "vi": "3. Phân biệt trọng lượng và khối lượng",
    "en": "3. Weight and mass are different"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Phiếu 4.** Ở nơi có g = 9,80 m/s², vật có P = 9,80 N. Đem vật tới nơi có g = 9,78 m/s² thì khối lượng và trọng lượng của vật là bao nhiêu?",
      "en": "**Worksheet 4.** Where g = 9.80 m/s², an object has P = 9.80 N. We take it to a place where g = 9.78 m/s². What are its mass and weight there?"
     }
    },
    {
     "p": {
      "vi": "→ m = P/g = 9,80/9,80 = **1,00 kg** (không đổi); P' = m·g' = 1,00 · 9,78 = **9,78 N** (thay đổi).",
      "en": "→ m = P/g = 9.80/9.80 = **1.00 kg** (the same); P' = m·g' = 1.00 × 9.78 = **9.78 N** (it changes)."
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
        "vi": "Khối lượng m",
        "en": "Mass m"
       },
       {
        "vi": "Trọng lượng P",
        "en": "Weight P"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bản chất",
         "en": "What it is"
        },
        {
         "vi": "lượng chất của vật; đặc trưng cho mức quán tính",
         "en": "the amount of matter; a measure of inertia"
        },
        {
         "vi": "độ lớn của lực hút của Trái Đất",
         "en": "the size of the Earth's pull"
        }
       ],
       [
        {
         "vi": "Loại đại lượng",
         "en": "Type"
        },
        {
         "vi": "vô hướng",
         "en": "scalar"
        },
        {
         "vi": "độ lớn của lực (P⃗ là vectơ)",
         "en": "size of a force (P⃗ is a vector)"
        }
       ],
       [
        {
         "vi": "Đơn vị · dụng cụ đo",
         "en": "Unit · instrument"
        },
        {
         "vi": "kg · cân",
         "en": "kg · a scale"
        },
        {
         "vi": "N · lực kế",
         "en": "N · a spring balance"
        }
       ],
       [
        {
         "vi": "Đổi chỗ đặt vật",
         "en": "Moving the object"
        },
        {
         "vi": "không đổi",
         "en": "does not change"
        },
        {
         "vi": "thay đổi theo g",
         "en": "changes with g"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một nhà du hành 60 kg lên Mặt Trăng (g ≈ 1,6 m/s²). Điều nào đúng?",
       "en": "A 60 kg astronaut goes to the Moon (g ≈ 1.6 m/s²). Which is correct?"
      },
      "chon": [
       {
        "vi": "Khối lượng 60 kg, trọng lượng khoảng 96 N",
        "en": "Mass 60 kg, weight about 96 N"
       },
       {
        "vi": "Khối lượng 10 kg, trọng lượng 96 N",
        "en": "Mass 10 kg, weight 96 N"
       },
       {
        "vi": "Khối lượng 60 kg, trọng lượng 588 N",
        "en": "Mass 60 kg, weight 588 N"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "m không đổi = 60 kg; P = 60 · 1,6 = 96 N (trên Trái Đất 60 · 9,8 = 588 N).",
       "en": "m stays 60 kg; P = 60 × 1.6 = 96 N (on the Earth 60 × 9.8 = 588 N)."
      }
     }
    }
   ],
   "giang": [
    [
     "Mass is the amount of matter. It does not change from place to place.",
     "Khối lượng là lượng chất. Nó không đổi khi đổi nơi đặt vật."
    ],
    [
     "Weight is a force. It changes when g changes.",
     "Trọng lượng là một lực. Nó thay đổi khi g thay đổi."
    ],
    [
     "On the Moon you weigh much less, but your mass is the same.",
     "Trên Mặt Trăng em nhẹ đi nhiều, nhưng khối lượng vẫn như cũ."
    ]
   ],
   "hoiGV": [
    [
     "In everyday Vietnamese, people say “I weigh 50 kilos”. Is that mass or weight in physics?",
     "Hằng ngày ta nói “em nặng 50 cân”. Trong vật lí đó là khối lượng hay trọng lượng?",
     "Mass (khối lượng, 50 kg); the weight is about 490 N."
    ],
    [
     "Where is your weight bigger: at the equator or at the North Pole?",
     "Trọng lượng của em lớn hơn ở xích đạo hay ở Bắc Cực?",
     "At the pole, because g is bigger there (≈ 9.83 m/s² vs ≈ 9.78 m/s²)."
    ]
   ],
   "lenh": [
    [
     "Copy the table into your notebook.",
     "Chép bảng vào vở."
    ]
   ],
   "tu": [
    [
     "astronaut",
     "/ˈæstrənɔːt/",
     "nhà du hành vũ trụ"
    ],
    [
     "equator",
     "/ɪˈkweɪtə(r)/",
     "xích đạo"
    ],
    [
     "scale",
     "/skeɪl/",
     "cái cân"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 4” (g = 9,80 → 9,78; phân biệt trọng lượng và khối lượng) và slide “3. Phân biệt trọng lượng và khối lượng”. Đã tính lại: m = 1,00 kg; P' = 9,78 N; Mặt Trăng: 60 · 1,6 = 96 N; Trái Đất: 588 N. Nhấn mạnh yêu cầu Phụ lục I: trọng lượng là lực, khối lượng là lượng chất, đặc trưng cho mức quán tính."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định trọng tâm",
    "en": "Period 1 · Activity 2.2. Finding the centre of gravity"
   },
   "tieu": {
    "vi": "Trọng tâm · Phiếu học tập số 5",
    "en": "The centre of gravity · Worksheet 5"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vì sao con lật đật không bao giờ bị lật đổ? → Vì phần lớn khối lượng dồn ở đáy, trọng tâm rất thấp. Trọng tâm có vai trò quan trọng trong sự cân bằng của vật.",
      "en": "Why does a roly-poly toy never fall over? → Most of its mass is in the base, so its centre of gravity is very low. The centre of gravity is important for balance."
     }
    },
    {
     "hinh": "vl10-bai17/trong-tam-hinh.svg",
     "w": 800,
     "h": 370,
     "alt": "Trọng tâm G của hình tròn, hình vuông, hình chữ nhật (giao hai đường chéo) và tam giác (giao ba đường trung tuyến)",
     "chu": {
      "vi": "Vật phẳng, mỏng, đồng chất, có dạng hình học đối xứng: trọng tâm ở tâm đối xứng; tam giác: giao điểm ba đường trung tuyến.",
      "en": "Thin, flat, uniform plates with a symmetrical shape: G is at the centre of symmetry; for a triangle, G is where the three medians meet."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trọng tâm của một tấm bìa hình chữ nhật đồng chất ở đâu?",
       "en": "Where is the centre of gravity of a uniform rectangular card?"
      },
      "chon": [
       {
        "vi": "Giao điểm hai đường chéo",
        "en": "Where the two diagonals cross"
       },
       {
        "vi": "Một đỉnh của hình",
        "en": "At one corner"
       },
       {
        "vi": "Trung điểm một cạnh",
        "en": "At the midpoint of one side"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tâm đối xứng của hình chữ nhật là giao điểm hai đường chéo.",
       "en": "The centre of symmetry of a rectangle is where the diagonals cross."
      }
     }
    }
   ],
   "giang": [
    [
     "The gravitational force acts at the centre of gravity.",
     "Trọng lực đặt tại trọng tâm."
    ],
    [
     "For a uniform symmetrical plate, the centre of gravity is at its centre of symmetry.",
     "Với vật phẳng đồng chất, đối xứng, trọng tâm nằm ở tâm đối xứng."
    ],
    [
     "For a triangle, it is the point where the three medians meet.",
     "Với tam giác, đó là giao điểm của ba đường trung tuyến."
    ]
   ],
   "hoiGV": [
    [
     "Where is the centre of gravity of a ring? Is it on the ring?",
     "Trọng tâm của chiếc nhẫn ở đâu? Có nằm trên nhẫn không?",
     "At the centre of the ring – not on the object itself (ở tâm, nằm ngoài vật)."
    ],
    [
     "Why is a lorry with a high load easy to tip over?",
     "Vì sao xe tải chất hàng cao dễ bị lật?",
     "Its centre of gravity is high (trọng tâm cao)."
    ]
   ],
   "lenh": [
    [
     "Draw a square, a rectangle and a triangle. Mark G on each.",
     "Vẽ hình vuông, hình chữ nhật, tam giác. Đánh dấu G trên mỗi hình."
    ]
   ],
   "tu": [
    [
     "roly-poly toy",
     "/ˌrəʊli ˈpəʊli tɔɪ/",
     "con lật đật"
    ],
    [
     "symmetrical",
     "/sɪˈmetrɪkl/",
     "đối xứng"
    ],
    [
     "median",
     "/ˈmiːdiən/",
     "đường trung tuyến"
    ],
    [
     "uniform",
     "/ˈjuːnɪfɔːm/",
     "đồng chất"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, các slide “Vì sao con lật đật không bao giờ bị lật đổ?”, “Làm thế nào để xác định trọng tâm của một vật?” và “Phiếu học tập 5” (trọng tâm hình tròn, vuông, tam giác, HCN → tâm đối xứng; tam giác: giao các trung tuyến). Lưu ý: tam giác không có tâm đối xứng, trọng tâm là giao ba trung tuyến (đúng như PowerPoint). Câu trả lời PowerPoint “toàn bộ khối lượng dồn vào trọng tâm” nên nói lại là “khối lượng dồn ở đáy, trọng tâm thấp”."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định trọng tâm",
    "en": "Period 1 · Activity 2.2. Finding the centre of gravity"
   },
   "tieu": {
    "vi": "Phiếu học tập số 6: Xác định trọng tâm vật phẳng, mỏng",
    "en": "Worksheet 6: Find the centre of gravity of a thin flat plate"
   },
   "khoi": [
    {
     "hinh": "vl10-bai17/xac-dinh-trong-tam.svg",
     "w": 800,
     "h": 430,
     "alt": "Treo tấm bìa tại A, kẻ đường thẳng đứng AB; treo tại C, kẻ CD; trọng tâm G là giao điểm AB và CD",
     "chu": {
      "vi": "Vật treo đứng yên: lực căng T⃗ và trọng lực P⃗ trực đối (cùng giá, cùng độ lớn) → G nằm trên đường kéo dài của dây treo.",
      "en": "At rest, the tension T⃗ and the weight P⃗ are equal and opposite on the same line → G is on the line of the string."
     }
    },
    {
     "ds": [
      {
       "vi": "B1: Buộc dây vào lỗ nhỏ A ở mép tấm bìa, treo lên; khi bìa đứng yên, kẻ đường AB theo dây dọi.",
       "en": "Step 1: Tie the string to a small hole A at the edge of the card and hang it. When it is still, draw line AB along the plumb line."
      },
      {
       "vi": "B2: Treo tại một điểm khác C, kẻ đường CD.",
       "en": "Step 2: Hang the card from another point C and draw line CD."
      },
      {
       "vi": "B3: Trọng tâm G là giao điểm của AB và CD. Kiểm tra: treo tại điểm thứ ba, đường thẳng đứng phải đi qua G.",
       "en": "Step 3: G is where AB and CD cross. Check: hang it from a third point – the vertical line must pass through G."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "When the card hangs still, the tension and the weight are on the same vertical line.",
     "Khi tấm bìa treo đứng yên, lực căng và trọng lực nằm trên cùng một đường thẳng đứng."
    ],
    [
     "So the centre of gravity is on the line of the string.",
     "Vì vậy trọng tâm nằm trên đường kéo dài của dây treo."
    ],
    [
     "Hang it from two points. The two lines cross at G.",
     "Treo ở hai điểm. Hai đường thẳng cắt nhau tại G."
    ]
   ],
   "hoiGV": [
    [
     "Why do we need two hanging points, not one?",
     "Vì sao cần treo ở hai điểm, không phải một?",
     "One line only tells us G is somewhere on it; two lines meet at one point (một đường chỉ cho biết G nằm trên đường đó)."
    ],
    [
     "Can you balance the card on your fingertip at G?",
     "Em có giữ thăng bằng tấm bìa trên đầu ngón tay tại G được không?",
     "Yes – a good check (có, đó là cách kiểm tra)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Each group gets a card, a string, a weight and a pin.",
     "Làm nhóm bốn bạn. Mỗi nhóm nhận tấm bìa, sợi dây, quả nặng và đinh ghim."
    ],
    [
     "Be careful with the pins and the hooks.",
     "Cẩn thận với đinh ghim và móc treo."
    ]
   ],
   "tu": [
    [
     "plumb line",
     "/ˈplʌm laɪn/",
     "dây dọi"
    ],
    [
     "hang",
     "/hæŋ/",
     "treo"
    ],
    [
     "intersection",
     "/ˌɪntəˈsekʃn/",
     "giao điểm"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 6” (vật treo cân bằng chịu lực căng và trọng lực trực đối; B1 treo tại A → AB; B2 treo tại C → CD; B3 G là giao điểm). Đúng yêu cầu Phụ lục I “thí nghiệm xác định trọng tâm vật mỏng, phẳng bằng phương pháp dây dọi”. Chuẩn bị: bìa cứng cắt hình bất kì, đinh ghim, dây chỉ, quả nặng nhỏ. An toàn (phẩm chất trách nhiệm): cầm đinh ghim đúng cách, không treo vật nặng trên đầu bạn. Ghi trung thực: nếu điểm thứ ba lệch khỏi G thì ghi lại và tìm nguyên nhân."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định trọng tâm",
    "en": "Period 1 · Activity 2.2. Finding the centre of gravity"
   },
   "tieu": {
    "vi": "Trọng lượng thay đổi, khối lượng không đổi · Tìm trọng tâm bằng dây dọi",
    "en": "Weight changes, mass does not · Finding G with a plumb line"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Vật treo lò xo trên Trái Đất và Mặt Trăng (PhET)",
          "en": "Masses and Springs: the Earth and the Moon (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html?locale=en",
         "nguon": "PhET – Đại học Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Masses and Springs”",
         "ds": [
          {
           "vi": "Treo một quả nặng có khối lượng biết trước vào lò xo, để vật đứng yên ở nơi có trọng trường Trái Đất (Earth); ghi độ dãn của lò xo.",
           "en": "Hang a mass of known value on a spring and let it come to rest with Earth gravity; note how far the spring stretches."
          },
          {
           "vi": "Dự đoán: đổi sang Mặt Trăng (Moon) thì khối lượng và độ dãn thay đổi thế nào?",
           "en": "Predict: if we switch to the Moon, what happens to the mass and to the stretch?"
          },
          {
           "vi": "Quan sát: khối lượng ghi trên quả nặng không đổi, lò xo dãn ít hơn nhiều vì lực đàn hồi cân bằng với trọng lượng P = mg, mà g trên Mặt Trăng nhỏ hơn.",
           "en": "Observe: the mass on the label stays the same, but the spring stretches much less – the spring force balances the weight P = mg, and g on the Moon is smaller."
          },
          {
           "vi": "Kết luận: trọng lượng thay đổi theo g, khối lượng không đổi.",
           "en": "Conclude: weight changes with g; mass does not change."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Tìm trọng tâm vật phẳng không đều bằng dây dọi (thí nghiệm thật)",
          "en": "Centre of mass and gravity: the plumb-line method (real practical)"
         },
         "yt": "vDqcEIdhJ_8",
         "nguon": "YouTube – kênh vt.physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Centre of Mass and Gravity GCSE Physics Required Practical”, tác giả vt.physics",
         "ds": [
          {
           "vi": "Trước khi xem: nhắc lại vì sao trọng tâm G nằm trên đường thẳng đứng đi qua điểm treo.",
           "en": "Before watching: say why G is on the vertical line through the hanging point."
          },
          {
           "vi": "Quan sát cách treo tấm bìa, dùng dây dọi kẻ đường thẳng đứng, treo ở điểm thứ hai và tìm giao điểm.",
           "en": "Watch how the card is hung, how the plumb line gives a vertical line, and how a second hanging point gives the intersection."
          },
          {
           "vi": "So sánh với các bước B1–B3 ở slide 11 và với kết quả nhóm em.",
           "en": "Compare with Steps 1–3 on slide 11 and with your group's result."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh; có thể tắt tiếng và để học sinh tự thuyết minh bằng tiếng Anh.",
          "en": "The video is in English; you can mute it and let students describe each step in English."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Tìm trọng tâm vật phẳng không đều bằng dây dọi (thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Centre of mass and gravity: the plumb-line method (real practical)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/vDqcEIdhJ_8",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video vDqcEIdhJ_8 có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check two ideas with a simulation and a real video.",
     "Chúng ta kiểm chứng hai ý bằng một mô phỏng và một video thật."
    ],
    [
     "On the Moon, the spring stretches less. The mass is the same, but the weight is smaller.",
     "Trên Mặt Trăng, lò xo dãn ít hơn. Khối lượng như cũ nhưng trọng lượng nhỏ hơn."
    ],
    [
     "In the video, the card is hung from two points. The two vertical lines cross at the centre of gravity.",
     "Trong video, tấm bìa được treo ở hai điểm. Hai đường thẳng đứng cắt nhau tại trọng tâm."
    ]
   ],
   "hoiGV": [
    [
     "Why does the spring stretch less on the Moon?",
     "Vì sao trên Mặt Trăng lò xo dãn ít hơn?",
     "g is smaller, so the weight P = mg is smaller; the spring force needed to balance it is smaller (g nhỏ hơn nên P nhỏ hơn)."
    ],
    [
     "Does the mass change on the Moon?",
     "Trên Mặt Trăng khối lượng có thay đổi không?",
     "No, the mass stays the same (không đổi)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Describe each step in English.",
     "Mô tả từng bước bằng tiếng Anh."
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
     "dự đoán"
    ],
    [
     "spring",
     "/sprɪŋ/",
     "lò xo"
    ],
    [
     "retort stand",
     "/rɪˈtɔːt stænd/",
     "giá thí nghiệm"
    ]
   ],
   "meo": "Slide thêm: mô phỏng kiểm chứng ý “trọng lượng thay đổi theo g, khối lượng không đổi” (slide 9) và video thí nghiệm thật bằng dây dọi (Phụ lục I: thí nghiệm xác định trọng tâm vật mỏng, phẳng bằng dây dọi – slide 11). Cần mạng: “↗ Mở tab mới” hoặc mở ngay trên slide (mô phỏng), “▶ Mở ngay trên slide” (video). Lớp đã làm thí nghiệm thật ở slide 11 thì chỉ chạy mô phỏng (3 phút); video giao xem ở nhà. Không có mạng: bỏ qua, dùng kết quả nhóm.",
   "them": true
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: g ở nhiều nơi và trọng tâm vật không đối xứng",
    "en": "Activity: g around the world and G of an irregular plate"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**A. Tìm kiếm thông tin về g [1.1.NC1b]**",
         "en": "**A. Search for g [1.1.NC1b]**"
        }
       },
       {
        "ds": [
         {
          "vi": "Từ khoá: “gia tốc rơi tự do theo vĩ độ”, “gravitational acceleration latitude”.",
          "en": "Keywords: “gravitational acceleration latitude”, “g at the equator and the poles”."
         },
         {
          "vi": "Lọc nguồn: SGK, trang của trường đại học, viện đo lường; ghi lại nguồn và ngày truy cập.",
          "en": "Filter the sources: textbooks, university and measurement institute websites; write down the source and the date."
         },
         {
          "vi": "Sản phẩm: bảng g ở xích đạo (≈ 9,78 m/s²), hai cực (≈ 9,83 m/s²), Mặt Trăng (≈ 1,6 m/s²); tính trọng lượng của em ở mỗi nơi.",
          "en": "Product: a table of g at the equator (≈ 9.78 m/s²), at the poles (≈ 9.83 m/s²) and on the Moon (≈ 1.6 m/s²); find your weight at each place."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**B. Trọng tâm vật không đối xứng trên ảnh [3.2.NC1a]**",
         "en": "**B. G of an irregular plate on a photo [3.2.NC1a]**"
        }
       },
       {
        "ds": [
         {
          "vi": "Chụp ảnh tấm bìa khi treo tại A và tại C (điện thoại đặt cố định, có dây dọi trong khung hình).",
          "en": "Take photos of the card hanging from A and from C (keep the phone still; the plumb line must be in the picture)."
         },
         {
          "vi": "Đưa ảnh vào phần mềm vẽ (GeoGebra, PowerPoint): kẻ đường theo dây dọi, xoay ảnh cho trùng tấm bìa, tìm giao điểm G.",
          "en": "Put the photos into a drawing app (GeoGebra, PowerPoint). Draw lines along the plumb line, turn the photos to match the card and find where the lines cross."
         },
         {
          "vi": "So sánh G trên ảnh với G đo trực tiếp; chỉnh sửa nếu lệch; lưu tệp tên nhóm.",
          "en": "Compare G on the photo with G found by hand; correct it if they differ; save the file with your group's name."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Search for g at different places on the Earth. Always check your sources.",
     "Tìm g ở các nơi khác nhau trên Trái Đất. Luôn kiểm tra nguồn tin."
    ],
    [
     "Then use photos and a drawing app to find the centre of gravity.",
     "Sau đó dùng ảnh và phần mềm vẽ để tìm trọng tâm."
    ]
   ],
   "hoiGV": [
    [
     "Is g the same everywhere on the Earth?",
     "g có như nhau ở mọi nơi trên Trái Đất không?",
     "No – larger at the poles, smaller at the equator and higher up (không)."
    ],
    [
     "Two websites give different values of g. What do you do?",
     "Hai trang web cho giá trị g khác nhau. Em làm gì?",
     "Check who wrote them, compare with the textbook, look for a measurement institute (kiểm tra nguồn)."
    ]
   ],
   "lenh": [
    [
     "Write down the source of every number.",
     "Ghi nguồn của mọi con số."
    ],
    [
     "Save your file with your group's name.",
     "Lưu tệp bằng tên nhóm."
    ]
   ],
   "tu": [
    [
     "latitude",
     "/ˈlætɪtjuːd/",
     "vĩ độ"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ],
    [
     "irregular",
     "/ɪˈreɡjələ(r)/",
     "không đều, không đối xứng"
    ]
   ],
   "meo": "Hoạt động theo năng lực số của Phụ lục I/III (1.1.NC1b: tìm thông tin g theo vị trí; 3.2.NC1a: tích hợp số liệu thí nghiệm vào hình đồ hoạ để tìm trọng tâm vật không đối xứng). Giá trị g là giá trị gần đúng thông dụng (xích đạo ≈ 9,78; cực ≈ 9,83; Mặt Trăng ≈ 1,6 m/s²). Không có mạng: giáo viên phát bảng g in sẵn; phần B làm bằng cách kẻ trực tiếp lên tấm bìa và chụp ảnh nộp sau. Thiếu giờ: giao nhóm làm ở nhà, nộp bảng + ảnh vào tiết sau."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Lực căng dây",
    "en": "Period 2 · Activity 2.3. Tension in a string"
   },
   "tieu": {
    "vi": "II. Lực căng dây",
    "en": "II. Tension in a string"
   },
   "khoi": [
    {
     "p": {
      "vi": "Dùng hai tay kéo dãn một sợi dây cao su: dây cao su cũng kéo hai tay ta trở lại. Lực này gọi là **lực căng**, kí hiệu **T⃗**.",
      "en": "Pull a rubber band with both hands: the band pulls your hands back. This force is called **tension**. Symbol: **T⃗**."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Khi sợi dây bị kéo dãn, tại mọi điểm trên dây (kể cả hai đầu) xuất hiện lực chống lại sự dãn – **lực căng**.",
       "en": "When a string is stretched, a force that resists the stretching appears at every point of the string, including both ends: **tension**."
      },
      {
       "vi": "**Điểm đặt:** tại chỗ vật tiếp xúc với đầu dây.",
       "en": "**Point of application:** where the end of the string touches the object."
      },
      {
       "vi": "**Phương:** trùng với phương của sợi dây.",
       "en": "**Line of action:** along the string."
      },
      {
       "vi": "**Chiều:** ngược với chiều của lực kéo dãn dây (hướng từ đầu dây vào phần giữa dây).",
       "en": "**Direction:** opposite to the force that stretches the string (from the end towards the middle of the string)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một sợi dây có thể tác dụng lực đẩy lên vật không?",
       "en": "Can a string push an object?"
      },
      "chon": [
       {
        "vi": "Không, dây chỉ kéo vật",
        "en": "No, a string can only pull"
       },
       {
        "vi": "Có, khi dây bị nén",
        "en": "Yes, when it is squeezed"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực căng luôn hướng vào phần giữa dây: dây chỉ kéo, không đẩy.",
       "en": "Tension always points towards the middle of the string: a string pulls, it never pushes."
      }
     }
    }
   ],
   "giang": [
    [
     "Stretch a rubber band. Can you feel it pulling your hands back?",
     "Kéo dãn dây cao su. Em có thấy nó kéo tay em lại không?"
    ],
    [
     "That force is tension. It acts along the string.",
     "Lực đó là lực căng. Nó có phương dọc theo sợi dây."
    ],
    [
     "A string can only pull. It never pushes.",
     "Sợi dây chỉ có thể kéo, không bao giờ đẩy."
    ]
   ],
   "hoiGV": [
    [
     "Where is the point of application of the tension on a hanging lamp?",
     "Lực căng tác dụng lên đèn treo có điểm đặt ở đâu?",
     "Where the string is tied to the lamp (chỗ dây buộc vào đèn)."
    ]
   ],
   "lenh": [
    [
     "Take a rubber band and stretch it.",
     "Lấy một sợi dây cao su và kéo dãn ra."
    ]
   ],
   "tu": [
    [
     "tension",
     "/ˈtenʃn/",
     "lực căng"
    ],
    [
     "stretch",
     "/stretʃ/",
     "kéo dãn"
    ],
    [
     "rubber band",
     "/ˌrʌbə ˈbænd/",
     "dây cao su"
    ],
    [
     "line of action",
     "/laɪn əv ˈækʃn/",
     "phương (giá) của lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “Khi dùng hai tay kéo dãn một sợi dây cao su…” và “II. Lực căng” (định nghĩa; điểm đặt – phương – chiều). Cho mỗi bàn một sợi dây cao su để học sinh tự cảm nhận."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Lực căng dây",
    "en": "Period 2 · Activity 2.3. Tension in a string"
   },
   "tieu": {
    "vi": "Phiếu học tập số 7–8: Lực căng ở hai đầu dây",
    "en": "Worksheets 7–8: Tension at both ends"
   },
   "khoi": [
    {
     "hinh": "vl10-bai17/luc-cang-hai-dau.svg",
     "w": 800,
     "h": 400,
     "alt": "Hai tay kéo dây: lực căng tác dụng lên mỗi tay hướng vào giữa dây; người kéo thùng: lực căng lên thùng hướng về phía tay, lên tay hướng về phía thùng",
     "chu": {
      "vi": "Hình vẽ lại theo ý Hình 17.4, 17.5 SGK.",
      "en": "Redrawn from the ideas in Figures 17.4 and 17.5."
     }
    },
    {
     "ds": [
      {
       "vi": "Cả tay người và vật đều chịu lực căng của dây.",
       "en": "Both the hand and the object feel the tension of the rope."
      },
      {
       "vi": "(a) Điểm đặt: chỗ đầu dây tiếp xúc tay hai người; phương: dọc dây; chiều: ngược chiều lực kéo dãn dây của hai tay.",
       "en": "(a) Point of application: where the ends touch the two hands; line: along the rope; direction: opposite to the pulls of the hands."
      },
      {
       "vi": "(b) Điểm đặt: chỗ dây buộc vào thùng và chỗ tay cầm dây; chiều: ngược chiều lực do vật và người kéo dãn dây.",
       "en": "(b) Points of application: where the rope is tied to the box and where the hand holds it; direction: opposite to the pulls of the box and the person."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the arrows. At each end, the tension points towards the middle of the rope.",
     "Nhìn các mũi tên. Ở mỗi đầu, lực căng hướng vào phần giữa dây."
    ],
    [
     "The rope pulls the box towards the hand, and pulls the hand towards the box.",
     "Dây kéo thùng về phía tay, và kéo tay về phía thùng."
    ]
   ],
   "hoiGV": [
    [
     "Which objects feel the tension in picture b?",
     "Ở hình b, những vật nào chịu lực căng?",
     "The box and the hand (thùng và tay người)."
    ],
    [
     "Draw the tension on the box. Which way does it point?",
     "Vẽ lực căng lên thùng. Nó hướng về đâu?",
     "Along the rope, towards the hand (dọc dây, về phía tay)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Draw the tension arrows for each picture.",
     "Làm nhóm. Vẽ mũi tên lực căng cho từng hình."
    ]
   ],
   "tu": [
    [
     "end",
     "/end/",
     "đầu (dây)"
    ],
    [
     "towards",
     "/təˈwɔːdz/",
     "hướng về"
    ],
    [
     "box",
     "/bɒks/",
     "thùng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Phiếu học tập 7” (Hình 17.4: vật nào chịu lực căng; phương, chiều) và “Phiếu học tập 8” (Hình 17.5a, 17.5b – lời giải giữ đúng ý PowerPoint). Hình SGK bị mất khi đọc PowerPoint, đã vẽ lại sơ đồ; khi dạy có thể chiếu hình SGK."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Lực căng dây",
    "en": "Period 2 · Activity 2.3. Tension in a string"
   },
   "tieu": {
    "vi": "Lưu ý về lực căng · Cách giải bài toán",
    "en": "Notes on tension · How to solve problems"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Lực căng thực chất là **lực đàn hồi** do dây bị biến dạng đàn hồi.",
          "en": "Tension is really an **elastic force**: the string is slightly stretched."
         },
         {
          "vi": "Dây có khối lượng không đáng kể: lực căng ở hai đầu dây có **cùng độ lớn**.",
          "en": "For a string of negligible mass, the tension is **the same** at both ends."
         },
         {
          "vi": "Độ lớn lực căng được xác định theo điều kiện cụ thể của hệ (đứng yên, có gia tốc…).",
          "en": "The size of the tension depends on the system (at rest, accelerating…)."
         }
        ]
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Chọn vật khảo sát, vẽ đủ các lực: P⃗, T⃗ (và lực khác nếu có).",
          "en": "Choose the object and draw all the forces: P⃗, T⃗ (and others)."
         },
         {
          "vi": "Chọn chiều dương (thường theo chiều gia tốc).",
          "en": "Choose a positive direction (usually the direction of acceleration)."
         },
         {
          "vi": "Viết định luật II Newton: P⃗ + T⃗ + … = m·a⃗ (đứng yên: a = 0).",
          "en": "Write Newton's second law: P⃗ + T⃗ + … = m·a⃗ (at rest: a = 0)."
         },
         {
          "vi": "Chiếu lên chiều dương, giải tìm T; so sánh với lực căng giới hạn của dây.",
          "en": "Project onto the positive direction, solve for T and compare with the breaking limit of the string."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Tension is an elastic force. A light string has the same tension at both ends.",
     "Lực căng là lực đàn hồi. Dây nhẹ có lực căng ở hai đầu bằng nhau."
    ],
    [
     "To find the tension, draw the forces and use Newton's second law.",
     "Để tìm lực căng, vẽ các lực rồi dùng định luật II Newton."
    ]
   ],
   "hoiGV": [
    [
     "What happens if the tension is bigger than the breaking limit?",
     "Điều gì xảy ra nếu lực căng lớn hơn lực căng giới hạn?",
     "The string breaks (dây bị đứt)."
    ]
   ],
   "lenh": [
    [
     "Copy the four steps into your notebook.",
     "Chép bốn bước vào vở."
    ]
   ],
   "tu": [
    [
     "elastic force",
     "/ɪˈlæstɪk fɔːs/",
     "lực đàn hồi"
    ],
    [
     "negligible",
     "/ˈneɡlɪdʒəbl/",
     "không đáng kể"
    ],
    [
     "breaking limit",
     "/ˈbreɪkɪŋ ˈlɪmɪt/",
     "giới hạn chịu lực (lực căng giới hạn)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Lưu ý” (3 ý: lực căng là lực đàn hồi; dây không khối lượng → lực căng hai đầu bằng nhau; lực căng xuất hiện tại mọi điểm, độ lớn theo điều kiện cụ thể). Phần “4 bước” thêm để đáp ứng yêu cầu Phụ lục I “giải bài toán động lực học kết hợp trọng lực, lực căng và định luật Newton”."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài 1. Bóng đèn treo trên trần nhà",
    "en": "Problem 1. A lamp hanging from the ceiling"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một bóng đèn khối lượng 500 g được treo thẳng đứng vào trần nhà bằng một sợi dây và đang ở trạng thái cân bằng. a) Biểu diễn các lực tác dụng lên bóng đèn. b) Tính độ lớn lực căng (g = 9,8 m/s²). c) Nếu dây chỉ chịu được lực căng giới hạn 5,5 N thì dây có bị đứt không?",
      "en": "A 500 g lamp hangs vertically from the ceiling on a string and is in equilibrium. a) Draw the forces on the lamp. b) Find the tension (g = 9.8 m/s²). c) The string can hold up to 5.5 N. Does it break?"
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai17/luc-cang.svg",
        "w": 520,
        "h": 410,
        "alt": "Vật treo bằng một dây: T hướng lên, P hướng xuống; vật treo bằng hai dây đối xứng",
        "chu": {
         "vi": "Phần bên trái: vật treo bằng một dây, T⃗ và P⃗ cân bằng.",
         "en": "Left: an object on one string; T⃗ and P⃗ balance."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "a) Hai lực: trọng lực P⃗ (thẳng đứng, hướng xuống, đặt tại trọng tâm) và lực căng T⃗ (dọc dây, hướng lên, đặt tại chỗ buộc dây).",
          "en": "a) Two forces: the weight P⃗ (vertical, down, at G) and the tension T⃗ (along the string, up, where the string is tied)."
         },
         {
          "vi": "b) Cân bằng: T⃗ + P⃗ = 0⃗ → **T = P = mg = 0,5 · 9,8 = 4,9 N**.",
          "en": "b) Equilibrium: T⃗ + P⃗ = 0⃗ → **T = P = mg = 0.5 × 9.8 = 4.9 N**."
         },
         {
          "vi": "c) 4,9 N < 5,5 N → **dây không bị đứt**.",
          "en": "c) 4.9 N < 5.5 N → **the string does not break**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Change five hundred grams into kilograms first: zero point five kilograms.",
     "Trước hết đổi 500 g ra kg: 0,5 kg."
    ],
    [
     "The lamp is at rest, so the tension equals the weight: four point nine newtons.",
     "Đèn đứng yên nên lực căng bằng trọng lượng: 4,9 N."
    ],
    [
     "Four point nine is less than five point five, so the string is safe.",
     "4,9 nhỏ hơn 5,5 nên dây an toàn."
    ]
   ],
   "hoiGV": [
    [
     "What mass of lamp would break this string?",
     "Đèn khối lượng bao nhiêu thì làm đứt dây này?",
     "m > 5.5 / 9.8 ≈ 0.56 kg."
    ],
    [
     "Why must we change grams into kilograms?",
     "Vì sao phải đổi gam ra kilôgam?",
     "Because 1 N = 1 kg·m/s² (đơn vị SI)."
    ]
   ],
   "lenh": [
    [
     "Who can come to the board and draw the forces?",
     "Em nào lên bảng vẽ các lực?"
    ]
   ],
   "tu": [
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ],
    [
     "lamp",
     "/læmp/",
     "bóng đèn"
    ],
    [
     "break",
     "/breɪk/",
     "đứt, gãy"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint của thầy, phiếu luyện tập câu 1 (bóng đèn 500 g; lời giải PowerPoint: hai lực cân bằng; T = P; dây chịu 5,5 N không bị đứt – PowerPoint mất con số). Đã tính lại với g = 9,8: T = 4,9 N (nếu lấy g = 10 thì T = 5 N, kết luận vẫn không đứt). Mở rộng: m giới hạn = 5,5 / 9,8 ≈ 0,561 kg."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài 2. Con khỉ làm xiếc trên dây",
    "en": "Problem 2. A circus monkey on a rope"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai17/khi-day.svg",
        "w": 800,
        "h": 550,
        "alt": "Khỉ treo tại một điểm trên dây; đoạn trái dốc 60 độ có lực căng T1, đoạn phải 30 độ có T2, trọng lực P hướng xuống",
        "chu": {
         "vi": "Hình minh hoạ theo ý Hình 17.7 SGK; góc 60°, 30° là số liệu minh hoạ.",
         "en": "Diagram based on Figure 17.7; the angles 60° and 30° are for illustration."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Một con khỉ treo mình cân bằng trên một sợi dây bằng một tay. Trong hai lực căng T⃗₁, T⃗₂ của hai đoạn dây, lực nào lớn hơn? Vì sao?",
         "en": "A monkey hangs still from a rope by one hand. Which is bigger, the tension T⃗₁ or T⃗₂ in the two parts of the rope? Why?"
        }
       },
       {
        "ds": [
         {
          "vi": "Khỉ cân bằng dưới 3 lực: P⃗ + T⃗₁ + T⃗₂ = 0⃗.",
          "en": "The monkey is in equilibrium under three forces: P⃗ + T⃗₁ + T⃗₂ = 0⃗."
         },
         {
          "vi": "Theo phương ngang: T₁·cos 60° = T₂·cos 30° → T₁ = √3·T₂ → **T₁ > T₂**: đoạn dây dốc hơn (gần thẳng đứng hơn) căng hơn.",
          "en": "Horizontally: T₁·cos 60° = T₂·cos 30° → T₁ = √3·T₂ → **T₁ > T₂**: the steeper part of the rope has more tension."
         },
         {
          "vi": "Ví dụ m = 6 kg, g = 10 m/s² → P = 60 N: T₁ = P·cos 30° ≈ **52 N**; T₂ = P·cos 60° = **30 N**. Kiểm tra theo phương đứng: 52 · 0,866 + 30 · 0,5 ≈ 60 N ✓",
          "en": "Example: m = 6 kg, g = 10 m/s² → P = 60 N: T₁ = P·cos 30° ≈ **52 N**; T₂ = P·cos 60° = **30 N**. Vertical check: 52 × 0.866 + 30 × 0.5 ≈ 60 N ✓"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The monkey is at rest, so the three forces add up to zero.",
     "Khỉ đứng yên nên ba lực có tổng bằng không."
    ],
    [
     "The horizontal parts of the two tensions must cancel.",
     "Thành phần nằm ngang của hai lực căng phải triệt tiêu nhau."
    ],
    [
     "So the steeper part of the rope pulls harder.",
     "Vì vậy đoạn dây dốc hơn kéo mạnh hơn."
    ]
   ],
   "hoiGV": [
    [
     "Which part of the rope is more likely to break?",
     "Đoạn dây nào dễ đứt hơn?",
     "The steeper part, T₁ (đoạn dốc hơn)."
    ],
    [
     "If the monkey moves to the middle, what happens to T₁ and T₂?",
     "Nếu khỉ di chuyển ra giữa dây thì T₁, T₂ thế nào?",
     "The angles become equal, so T₁ = T₂ (bằng nhau)."
    ]
   ],
   "lenh": [
    [
     "Draw the three forces from the monkey's hand.",
     "Vẽ ba lực từ bàn tay của khỉ."
    ]
   ],
   "tu": [
    [
     "circus",
     "/ˈsɜːkəs/",
     "rạp xiếc"
    ],
    [
     "steep",
     "/stiːp/",
     "dốc"
    ],
    [
     "cancel",
     "/ˈkænsl/",
     "triệt tiêu"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, phiếu luyện tập câu 2 (con khỉ Hình 17.7; lời giải PowerPoint dùng định lí hàm số sin – công thức bị mất). Ở đây giải bằng chiếu lên phương ngang (dễ hiểu với lớp 10) và thêm ví dụ số MINH HOẠ (60°, 30°, m = 6 kg). Đã tính lại: T₁ = 60 · cos 30° = 51,96 ≈ 52 N; T₂ = 30 N; tổng thành phần đứng 45 + 15 = 60 N. Tổng quát: T₁ = P·cos α₂ / sin(α₁ + α₂), T₂ = P·cos α₁ / sin(α₁ + α₂) (α đo với phương ngang). Nếu SGK đặt tên T₁, T₂ ngược với hình này thì đổi nhãn."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Mở rộng: Vật treo bằng hai dây đối xứng",
    "en": "Extension: An object on two symmetrical strings"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai17/luc-cang.svg",
        "w": 520,
        "h": 410,
        "alt": "Vật 3 kg treo bằng hai dây đối xứng, mỗi dây hợp với phương thẳng đứng góc 60 độ, T = 30 N",
        "chu": {
         "vi": "Phần bên phải: hai dây đối xứng, mỗi dây hợp với phương thẳng đứng góc α.",
         "en": "Right: two symmetrical strings, each at angle α to the vertical."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Thành phần ngang triệt tiêu; thành phần đứng: **2T·cos α = P → T = P / (2cos α)**",
          "en": "The horizontal parts cancel; vertically: **2T·cos α = P → T = P / (2cos α)**"
         }
        ]
       },
       {
        "p": {
         "vi": "Ví dụ: m = 3 kg, g = 10 m/s², α = 60° → T = 30 / (2 · 0,5) = **30 N** (bằng trọng lượng!).",
         "en": "Example: m = 3 kg, g = 10 m/s², α = 60° → T = 30 / (2 × 0.5) = **30 N** (equal to the weight!)."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Khi hai dây càng gần nằm ngang (α tăng) thì lực căng",
          "en": "As the strings get closer to horizontal (α increases), the tension"
         },
         "chon": [
          {
           "vi": "càng lớn",
           "en": "gets bigger"
          },
          {
           "vi": "càng nhỏ",
           "en": "gets smaller"
          },
          {
           "vi": "không đổi",
           "en": "stays the same"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "cos α giảm nên T = P/(2cos α) tăng; vì vậy không nên căng dây phơi, dây treo biển quá thẳng.",
          "en": "cos α gets smaller, so T = P/(2cos α) gets bigger. That is why we should not pull a clothes line too tight."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "With two strings, each string holds part of the weight.",
     "Với hai dây, mỗi dây giữ một phần trọng lượng."
    ],
    [
     "But when the strings are nearly horizontal, the tension becomes very large.",
     "Nhưng khi hai dây gần nằm ngang, lực căng trở nên rất lớn."
    ]
   ],
   "hoiGV": [
    [
     "At what angle α is the tension in each string equal to half the weight?",
     "Góc α bằng bao nhiêu thì lực căng mỗi dây bằng nửa trọng lượng?",
     "α = 0°: both strings vertical, T = P/2 (hai dây thẳng đứng)."
    ]
   ],
   "lenh": [
    [
     "Try it: hang a bag from a string and pull both ends apart.",
     "Thử: treo túi vào sợi dây rồi kéo hai đầu dây ra xa nhau."
    ]
   ],
   "tu": [
    [
     "symmetrical",
     "/sɪˈmetrɪkl/",
     "đối xứng"
    ],
    [
     "clothes line",
     "/ˈkləʊðz laɪn/",
     "dây phơi"
    ]
   ],
   "meo": "Phần thêm, lấy từ trang bài học bai/vl10-b17 (ví dụ m = 3 kg, α = 60°, T = 30 N – đã tính lại: P = 30 N, cos 60° = 0,5). Không có trong PowerPoint; dùng cho lớp khá hoặc giao về nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài 3. Lực căng khi vật chuyển động có gia tốc",
    "en": "Problem 3. Tension when an object accelerates"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai17/gau-nuoc.svg",
        "w": 560,
        "h": 400,
        "alt": "Gầu nước 5 kg được kéo lên nhanh dần với gia tốc 0,5 m/s²: lực căng T = 51,5 N hướng lên, trọng lực P = 49 N hướng xuống",
        "chu": {
         "vi": "Gia tốc hướng lên nên T > P: T − P = ma.",
         "en": "The acceleration is upwards, so T > P: T − P = ma."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Kéo một gầu nước khối lượng 5 kg từ giếng lên theo phương thẳng đứng, nhanh dần với gia tốc 0,5 m/s². Tính lực căng của dây (g = 9,8 m/s²).",
         "en": "A 5 kg bucket of water is pulled straight up from a well. It speeds up with an acceleration of 0.5 m/s². Find the tension in the rope (g = 9.8 m/s²)."
        }
       },
       {
        "p": {
         "vi": "Chọn chiều dương hướng lên: T − P = ma → T = m(g + a) = 5 · (9,8 + 0,5) = **51,5 N** (lớn hơn P = 49 N).",
         "en": "Take up as positive: T − P = ma → T = m(g + a) = 5 × (9.8 + 0.5) = **51.5 N** (more than P = 49 N)."
        }
       }
      ]
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Vật 2 kg treo trong thang máy",
        "en": "A 2 kg object in a lift"
       },
       {
        "vi": "Gia tốc (chiều dương hướng lên)",
        "en": "Acceleration (up is positive)"
       },
       {
        "vi": "T = m(g + a)",
        "en": "T = m(g + a)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đứng yên hoặc chuyển động thẳng đều",
         "en": "At rest or at constant velocity"
        },
        {
         "vi": "a = 0",
         "en": "a = 0"
        },
        {
         "vi": "2 · 9,8 = 19,6 N",
         "en": "2 × 9.8 = 19.6 N"
        }
       ],
       [
        {
         "vi": "Đi lên nhanh dần (hoặc đi xuống chậm dần)",
         "en": "Going up and speeding up (or going down and slowing down)"
        },
        {
         "vi": "a = +1 m/s²",
         "en": "a = +1 m/s²"
        },
        {
         "vi": "2 · 10,8 = 21,6 N",
         "en": "2 × 10.8 = 21.6 N"
        }
       ],
       [
        {
         "vi": "Đi xuống nhanh dần (hoặc đi lên chậm dần)",
         "en": "Going down and speeding up (or going up and slowing down)"
        },
        {
         "vi": "a = −1 m/s²",
         "en": "a = −1 m/s²"
        },
        {
         "vi": "2 · 8,8 = 17,6 N",
         "en": "2 × 8.8 = 17.6 N"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thang máy bắt đầu đi lên (nhanh dần). Lực căng dây treo vật so với trọng lượng của vật:",
       "en": "A lift starts going up (speeding up). Compared with the weight, the tension in the string holding an object is"
      },
      "chon": [
       {
        "vi": "lớn hơn",
        "en": "bigger"
       },
       {
        "vi": "bằng",
        "en": "equal"
       },
       {
        "vi": "nhỏ hơn",
        "en": "smaller"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Gia tốc hướng lên, a > 0 → T = m(g + a) > mg.",
       "en": "The acceleration is upwards, a > 0 → T = m(g + a) > mg."
      }
     }
    }
   ],
   "giang": [
    [
     "When the bucket speeds up going up, the rope must pull harder than the weight.",
     "Khi gầu đi lên nhanh dần, dây phải kéo mạnh hơn trọng lượng."
    ],
    [
     "We use Newton's second law: T minus P equals m a.",
     "Ta dùng định luật II Newton: T trừ P bằng m nhân a."
    ],
    [
     "In a lift going up and speeding up, the tension is bigger than the weight.",
     "Trong thang máy đi lên nhanh dần, lực căng lớn hơn trọng lượng."
    ]
   ],
   "hoiGV": [
    [
     "What is the tension if the bucket moves up at a constant speed?",
     "Nếu gầu đi lên đều thì lực căng bằng bao nhiêu?",
     "a = 0, T = P = 49 N."
    ],
    [
     "Why do lift cables need a big safety margin?",
     "Vì sao cáp thang máy cần chịu được lực lớn hơn nhiều so với trọng lượng?",
     "Because the tension is bigger when the lift accelerates; also for safety (khi tăng tốc lực căng tăng)."
    ]
   ],
   "lenh": [
    [
     "Choose a positive direction before you write the equation.",
     "Chọn chiều dương trước khi viết phương trình."
    ]
   ],
   "tu": [
    [
     "lift",
     "/lɪft/",
     "thang máy"
    ],
    [
     "accelerate",
     "/əkˈseləreɪt/",
     "tăng tốc, có gia tốc"
    ],
    [
     "safety margin",
     "/ˈseɪfti ˈmɑːdʒɪn/",
     "độ dự trữ an toàn"
    ]
   ],
   "meo": "Thêm theo yêu cầu cần đạt của Phụ lục I: “xác định lực căng trong các hệ dây treo vật đứng yên hoặc chuyển động có gia tốc” (PowerPoint không có). Đã tính lại: 5 · 10,3 = 51,5 N; P = 49 N; 19,6 N; 21,6 N; 17,6 N."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Chọn công cụ đo lực căng dây [5.2.NC1b]",
    "en": "Activity: Choose a tool to measure tension [5.2.NC1b]"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Công cụ",
        "en": "Tool"
       },
       {
        "vi": "Đo được gì",
        "en": "What it measures"
       },
       {
        "vi": "Ưu · nhược",
        "en": "Good · not so good"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lực kế lò xo",
         "en": "Spring balance"
        },
        {
         "vi": "lực căng (N), khi vật đứng yên",
         "en": "tension (N) when the object is still"
        },
        {
         "vi": "rẻ, dễ dùng · khó đọc khi vật chuyển động",
         "en": "cheap, easy · hard to read when it moves"
        }
       ],
       [
        {
         "vi": "Cảm biến lực số (bộ thí nghiệm) nối máy tính/điện thoại",
         "en": "Digital force sensor (lab kit) linked to a computer or phone"
        },
        {
         "vi": "T theo thời gian, cả khi có gia tốc",
         "en": "T over time, even when it accelerates"
        },
        {
         "vi": "chính xác, lưu dữ liệu · cần thiết bị",
         "en": "accurate, saves data · needs equipment"
        }
       ],
       [
        {
         "vi": "Ứng dụng đo gia tốc trên điện thoại (ví dụ phyphox)",
         "en": "Phone acceleration app (e.g. phyphox)"
        },
        {
         "vi": "gia tốc a → tính T = m(g + a)",
         "en": "acceleration a → calculate T = m(g + a)"
        },
        {
         "vi": "có sẵn · không đo trực tiếp lực",
         "en": "easy to get · does not measure force directly"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Treo quả nặng 200 g vào cảm biến lực (hoặc lực kế): đọc T khi đứng yên (≈ 1,96 N).",
       "en": "Hang a 200 g mass on the force sensor (or spring balance): read T at rest (≈ 1.96 N)."
      },
      {
       "vi": "Kéo nhanh lên rồi dừng: quan sát T tăng rồi giảm trên đồ thị; giải thích bằng T = m(g + a).",
       "en": "Pull it up quickly and stop: watch T go up and then down on the graph; explain with T = m(g + a)."
      },
      {
       "vi": "Xuất dữ liệu ra bảng tính, ghi T lớn nhất, so với lực căng giới hạn của dây.",
       "en": "Export the data to a spreadsheet; write down the largest T and compare it with the breaking limit of the string."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Which tool is best? It depends on what we need to measure.",
     "Công cụ nào tốt nhất? Còn tuỳ ta cần đo gì."
    ],
    [
     "A phone cannot measure force directly, but it can measure acceleration.",
     "Điện thoại không đo trực tiếp lực, nhưng đo được gia tốc."
    ]
   ],
   "hoiGV": [
    [
     "Why does the reading go up when you pull the mass up quickly?",
     "Vì sao số chỉ tăng khi kéo quả nặng lên nhanh?",
     "The acceleration is upwards, so T = m(g + a) > mg."
    ]
   ],
   "lenh": [
    [
     "Hold the sensor firmly. Do not let the mass swing near anyone's face.",
     "Cầm chắc cảm biến. Không để quả nặng đung đưa gần mặt bạn."
    ]
   ],
   "tu": [
    [
     "export",
     "/ɪkˈspɔːt/",
     "xuất (dữ liệu)"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số chỉ"
    ],
    [
     "equipment",
     "/ɪˈkwɪpmənt/",
     "thiết bị"
    ]
   ],
   "meo": "Hoạt động theo năng lực số 5.2.NC1b của Phụ lục I/III (lựa chọn ứng dụng đo đạc, cảm biến lực để xác định lực căng dây). Đã tính lại: 0,2 · 9,8 = 1,96 N. phyphox là ứng dụng miễn phí đo gia tốc (dùng cảm biến gia tốc của điện thoại) – chỉ gợi ý; nếu trường không có cảm biến lực số thì dùng lực kế lò xo và làm phần đồ thị với số liệu do giáo viên cung cấp."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI giám sát lực căng dây cáp",
    "en": "AI that monitors the tension in cables"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai17/canh-bao-luc-cang.svg",
        "w": 800,
        "h": 430,
        "alt": "Sơ đồ: cảm biến lực trên cáp, dữ liệu, mô hình AI so sánh với ngưỡng an toàn, cảnh báo; đồ thị lực căng tăng dần vượt ngưỡng an toàn",
        "chu": {
         "vi": "Đề xuất hệ thống AI cảnh báo khi lực căng vượt ngưỡng an toàn. **[NLd]**",
         "en": "A design for an AI system that warns when the tension goes over the safe limit. **[NLd]**"
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Cầu dây văng, cáp treo, cần cẩu: cảm biến đo lực căng, gió, nhiệt độ liên tục.",
          "en": "Cable-stayed bridges, cable cars, cranes: sensors measure tension, wind and temperature all the time."
         },
         {
          "vi": "AI so sánh T với ngưỡng an toàn T_safe, phát hiện thay đổi bất thường, báo trước để bảo trì.",
          "en": "AI compares T with the safe limit T_safe, spots unusual changes and warns early so engineers can repair."
         },
         {
          "vi": "**[NLa]** Lợi ích: phát hiện sớm, bảo vệ con người. Rủi ro: cảm biến hỏng, báo động giả, phụ thuộc máy → kĩ sư vẫn phải kiểm tra và quyết định.",
          "en": "**[NLa]** Benefits: early warning, people stay safe. Risks: broken sensors, false alarms, too much trust in machines → engineers must still check and decide."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Cảm biến báo lực căng tăng vượt ngưỡng an toàn, nhưng camera không thấy gì bất thường. Nên làm gì?",
          "en": "A sensor says the tension is over the safe limit, but the camera shows nothing unusual. What should people do?"
         },
         "chon": [
          {
           "vi": "Tạm dừng, kĩ sư kiểm tra cáp và cảm biến",
           "en": "Stop for now; engineers check the cable and the sensor"
          },
          {
           "vi": "Bỏ qua vì camera không thấy gì",
           "en": "Ignore it because the camera shows nothing"
          },
          {
           "vi": "Tắt hệ thống cảnh báo",
           "en": "Switch off the warning system"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "An toàn con người đặt lên hàng đầu: kiểm tra cả cáp lẫn cảm biến (có thể báo động giả).",
          "en": "People's safety comes first: check both the cable and the sensor (it may be a false alarm)."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Smart sensors measure the tension in a cable every second.",
     "Cảm biến thông minh đo lực căng trong dây cáp từng giây."
    ],
    [
     "An AI model compares the data with a safe limit and gives a warning.",
     "Mô hình AI so sánh dữ liệu với ngưỡng an toàn và đưa ra cảnh báo."
    ],
    [
     "But people must still check and make the final decision.",
     "Nhưng con người vẫn phải kiểm tra và ra quyết định cuối cùng."
    ]
   ],
   "hoiGV": [
    [
     "What are the input, the processing and the output of this system?",
     "Đầu vào, xử lí và đầu ra của hệ thống này là gì?",
     "Input: sensor data; processing: AI model; output: warning (cảm biến – AI – cảnh báo)."
    ],
    [
     "Why should the safe limit be lower than the breaking limit?",
     "Vì sao ngưỡng an toàn phải thấp hơn lực căng giới hạn?",
     "To warn early and leave a safety margin (để cảnh báo sớm, có độ dự trữ)."
    ]
   ],
   "lenh": [
    [
     "In groups, design your own warning system for a cable car.",
     "Theo nhóm, thiết kế hệ thống cảnh báo cho một tuyến cáp treo."
    ]
   ],
   "tu": [
    [
     "cable-stayed bridge",
     "/ˈkeɪbl steɪd brɪdʒ/",
     "cầu dây văng"
    ],
    [
     "false alarm",
     "/fɔːls əˈlɑːm/",
     "báo động giả"
    ],
    [
     "maintenance",
     "/ˈmeɪntənəns/",
     "bảo trì"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI và khung 3439 (NLd: đề xuất hệ thống AI cảnh báo khi lực căng vượt ngưỡng; NLa: phân tích ảnh hưởng của giám sát tự động tới an toàn con người, quyết định bảo trì) trong Phụ lục I/III. Sơ đồ và đồ thị là minh hoạ, không phải số liệu thật. Sản phẩm nhóm: sơ đồ khối (cảm biến – dữ liệu – mô hình AI – cảnh báo) + ngưỡng cảnh báo + ai là người quyết định cuối cùng."
  },
  {
   "phut": 4,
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
         "vi": "Tính trọng lượng của bạn học sinh 50 kg (g = 9,8 m/s²).",
         "en": "Find the weight of a 50 kg student (g = 9.8 m/s²)."
        },
        "chon": [
         "490 N",
         "50 N",
         "5,1 N / 5.1 N",
         "500 kg"
        ],
        "dung": 0,
        "dap": {
         "vi": "P = mg = 50 · 9,8 = 490 N.",
         "en": "P = mg = 50 × 9.8 = 490 N."
        }
       },
       {
        "cau": {
         "vi": "Vật có trọng lượng 20 N. Lấy g = 10 m/s², khối lượng của vật là",
         "en": "An object weighs 20 N. Take g = 10 m/s². Its mass is"
        },
        "chon": [
         "200 kg",
         "2 kg",
         "20 kg",
         "0,2 kg / 0.2 kg"
        ],
        "dung": 1,
        "dap": {
         "vi": "m = P/g = 20/10 = 2 kg.",
         "en": "m = P/g = 20/10 = 2 kg."
        }
       },
       {
        "cau": {
         "vi": "Đại lượng nào không thay đổi khi đưa vật từ Trái Đất lên Mặt Trăng?",
         "en": "Which quantity stays the same when we take an object from the Earth to the Moon?"
        },
        "chon": [
         "trọng lượng / weight",
         "khối lượng / mass",
         "trọng lực / gravitational force",
         "g"
        ],
        "dung": 1,
        "dap": {
         "vi": "Khối lượng là lượng chất, không đổi.",
         "en": "Mass is the amount of matter; it does not change."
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
         "vi": "Vật 2 kg treo đứng yên bằng một sợi dây (g = 9,8 m/s²). Lực căng dây là",
         "en": "A 2 kg object hangs still on a string (g = 9.8 m/s²). The tension is"
        },
        "chon": [
         "2 N",
         "9,8 N / 9.8 N",
         "19,6 N / 19.6 N",
         "0 N"
        ],
        "dung": 2,
        "dap": {
         "vi": "T = P = 2 · 9,8 = 19,6 N.",
         "en": "T = P = 2 × 9.8 = 19.6 N."
        }
       },
       {
        "cau": {
         "vi": "Nêu cách xác định trọng tâm của một tấm bìa mỏng có hình dạng bất kì.",
         "en": "How do you find the centre of gravity of a thin card of any shape?"
        },
        "dap": {
         "vi": "Treo tại A, kẻ AB theo dây dọi; treo tại C, kẻ CD; G là giao điểm AB và CD.",
         "en": "Hang it from A and draw AB along the plumb line; hang it from C and draw CD; G is where AB and CD cross."
        }
       },
       {
        "cau": {
         "vi": "Lực căng của dây tác dụng lên vật có chiều",
         "en": "The tension of a string on an object points"
        },
        "chon": [
         "từ vật hướng vào phần giữa dây / from the object towards the middle of the string",
         "luôn hướng xuống / always down",
         "từ dây hướng ra xa vật / away from the string"
        ],
        "dung": 0,
        "dap": {
         "vi": "Dây chỉ kéo vật: lực căng hướng vào phần giữa dây.",
         "en": "A string only pulls: the tension points towards the middle of the string."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: P = mg",
         "en": "Read aloud in English: P = mg"
        },
        "dap": {
         "vi": "“The weight P equals the mass m times the free-fall acceleration g.”",
         "en": "“The weight P equals the mass m times the free-fall acceleration g.”"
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
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Các hộp ôn các ý chính của bài (trọng lượng, khối lượng, lực căng, trọng tâm). Đã tính lại: 490 N; 2 kg; 19,6 N. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”. Rà soát theo tài liệu tập huấn (13/12/2026): giảm từ 5 còn 4 phút (tiết 2 đúng 45 phút) – mở khoảng 6 hộp, ưu tiên hộp có câu tiếng Anh."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chọn dây đủ bền",
    "en": "Period 2 · Activity 4. Application: choosing a strong enough rope"
   },
   "tieu": {
    "vi": "Vận dụng: Trọng lực và lực căng quanh em",
    "en": "Weight and tension around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Vệ tinh nhân tạo** cuối cùng đều rơi về Trái Đất: trọng lực luôn kéo vệ tinh; lớp khí quyển loãng làm vệ tinh mất dần tốc độ nên quỹ đạo thấp dần.",
       "en": "**Artificial satellites** finally fall back to the Earth: gravity always pulls them, and thin air slows them down, so their orbits get lower."
      },
      {
       "vi": "**Xe chở hàng cao, cồng kềnh** có trọng tâm cao, dễ bị lật khi vào cua – xếp hàng nặng ở dưới.",
       "en": "**A lorry with a high load** has a high centre of gravity and can tip over on a bend – put heavy things at the bottom."
      },
      {
       "vi": "**Cáp thang máy, cáp cần cẩu** phải chịu lực căng lớn hơn nhiều so với trọng lượng tải để an toàn khi tăng tốc.",
       "en": "**Lift and crane cables** must hold much more than the weight of the load, to be safe when they accelerate."
      },
      {
       "vi": "**Thợ xây dùng dây dọi** để kiểm tra tường, cột có thẳng đứng không.",
       "en": "**Builders use a plumb line** to check that walls and columns are vertical."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao xe tải xếp hàng nặng ở dưới, hàng nhẹ ở trên?",
       "en": "Why does a lorry carry heavy goods at the bottom and light goods on top?"
      },
      "chon": [
       {
        "vi": "Để hạ thấp trọng tâm, xe khó bị lật",
        "en": "To keep the centre of gravity low, so it does not tip over"
       },
       {
        "vi": "Để giảm khối lượng của xe",
        "en": "To reduce the mass of the lorry"
       },
       {
        "vi": "Để tăng trọng lượng hàng",
        "en": "To make the goods heavier"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trọng tâm càng thấp, xe càng vững.",
       "en": "The lower the centre of gravity, the more stable the lorry."
      }
     }
    }
   ],
   "giang": [
    [
     "Physics is all around us. Builders use a plumb line every day.",
     "Vật lí ở quanh ta. Thợ xây dùng dây dọi hằng ngày."
    ],
    [
     "A low centre of gravity makes things stable.",
     "Trọng tâm thấp giúp vật vững vàng."
    ]
   ],
   "hoiGV": [
    [
     "Why do racing cars have a very low body?",
     "Vì sao xe đua có thân xe rất thấp?",
     "Low centre of gravity → stable on bends (trọng tâm thấp, vững khi vào cua)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one example of tension at home.",
     "Kể cho bạn bên cạnh một ví dụ về lực căng ở nhà."
    ]
   ],
   "tu": [
    [
     "satellite",
     "/ˈsætəlaɪt/",
     "vệ tinh"
    ],
    [
     "tip over",
     "/tɪp ˈəʊvə(r)/",
     "bị lật"
    ],
    [
     "stable",
     "/ˈsteɪbl/",
     "vững, ổn định"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo PowerPoint của thầy, phần “Nhiệm vụ về nhà” (giải thích vì sao vệ tinh nhân tạo cuối cùng đều rơi xuống Trái Đất) và ví dụ con lật đật; thêm liên hệ an toàn (phẩm chất trách nhiệm của Phụ lục I: cẩn trọng với thiết bị treo, móc)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chọn dây đủ bền",
    "en": "Period 2 · Activity 4. Application: choosing a strong enough rope"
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
        "gravitational force",
        "trọng lực"
       ],
       [
        "weight",
        "trọng lượng"
       ],
       [
        "mass",
        "khối lượng"
       ],
       [
        "centre of gravity",
        "trọng tâm"
       ],
       [
        "tension",
        "lực căng"
       ],
       [
        "plumb line",
        "dây dọi"
       ],
       [
        "spring balance",
        "lực kế lò xo"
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
     "What is the difference between weight and mass?",
     "Trọng lượng và khối lượng khác nhau thế nào?",
     "Weight is a force in N and changes with g; mass is in kg and does not change."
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
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Theo tài liệu tập huấn: đây là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp gravitational force, weight, centre of gravity, tension, spring balance lấy đúng nghĩa trong bảng từ vựng (slide 4)."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: chọn dây đủ bền",
    "en": "Period 2 · Activity 4. Application: choosing a strong enough rope"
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
        "vi": "Trọng lực luôn có phương thẳng đứng, chiều từ trên xuống.",
        "en": "The gravitational force is always vertical and points downwards.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khối lượng của vật giảm khi đưa vật lên Mặt Trăng.",
        "en": "The mass of an object gets smaller on the Moon.",
        "dung": false,
        "giai": {
         "vi": "Sai. Khối lượng không đổi; trọng lượng giảm.",
         "en": "False. The mass stays the same; the weight gets smaller."
        }
       },
       {
        "vi": "Trọng tâm của vật luôn nằm trên vật.",
        "en": "The centre of gravity is always on the object.",
        "dung": false,
        "giai": {
         "vi": "Sai. Ví dụ chiếc nhẫn: trọng tâm ở tâm vòng, nằm ngoài vật.",
         "en": "False. For a ring, G is at the centre, outside the object."
        }
       },
       {
        "vi": "Sợi dây có thể đẩy vật.",
        "en": "A string can push an object.",
        "dung": false,
        "giai": {
         "vi": "Sai. Dây chỉ kéo vật.",
         "en": "False. A string can only pull."
        }
       },
       {
        "vi": "Vật treo đứng yên bằng một sợi dây nhẹ thì T = P.",
        "en": "For an object hanging still on a light string, T = P.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì T⃗ và P⃗ cân bằng.",
         "en": "True, because T⃗ and P⃗ balance."
        }
       },
       {
        "vi": "Thang máy đi lên nhanh dần thì lực căng dây treo vật nhỏ hơn trọng lượng vật.",
        "en": "In a lift going up and speeding up, the tension is smaller than the weight.",
        "dung": false,
        "giai": {
         "vi": "Sai. T = m(g + a) > mg.",
         "en": "False. T = m(g + a) > mg."
        }
       },
       {
        "vi": "Treo vật bằng hai dây đối xứng, góc giữa hai dây càng lớn thì lực căng càng nhỏ.",
        "en": "With two symmetrical strings, the bigger the angle between them, the smaller the tension.",
        "dung": false,
        "giai": {
         "vi": "Sai. T = P/(2cos α): α càng lớn, T càng lớn.",
         "en": "False. T = P/(2cos α): the bigger α, the bigger T."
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
    "vi": "Tiết 2 · HĐ4. Vận dụng: chọn dây đủ bền",
    "en": "Period 2 · Activity 4. Application: choosing a strong enough rope"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Trọng lực P⃗: lực hút của Trái Đất; phương thẳng đứng, chiều xuống, đặt tại trọng tâm G; độ lớn (trọng lượng) **P = mg**.",
       "en": "Gravitational force P⃗: the Earth's pull; vertical, downwards, acting at G; its size (the weight) is **P = mg**."
      },
      {
       "vi": "Khối lượng (kg) không đổi; trọng lượng (N) thay đổi theo g.",
       "en": "Mass (kg) does not change; weight (N) changes with g."
      },
      {
       "vi": "Trọng tâm vật phẳng đồng chất, đối xứng: tâm đối xứng; vật bất kì: dùng dây dọi, treo ở hai điểm.",
       "en": "Centre of gravity of a uniform symmetrical plate: its centre of symmetry; any shape: use a plumb line and two hanging points."
      },
      {
       "vi": "Lực căng T⃗: dọc dây, hướng vào phần giữa dây, đặt tại chỗ tiếp xúc; đứng yên T = P; có gia tốc T = m(g + a).",
       "en": "Tension T⃗: along the string, towards its middle, at the contact point; at rest T = P; accelerating T = m(g + a)."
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
       "vi": "Giải thích vì sao trọng tâm vật phẳng, đồng chất, có dạng hình học đối xứng nằm ở tâm đối xứng.",
       "en": "Explain why the centre of gravity of a uniform symmetrical flat plate is at its centre of symmetry."
      },
      {
       "vi": "Giải thích vì sao các vệ tinh nhân tạo của Trái Đất cuối cùng đều rơi xuống Trái Đất.",
       "en": "Explain why artificial satellites finally fall back to the Earth."
      },
      {
       "vi": "Hoàn thành sản phẩm nhóm: bảng g + ảnh tìm trọng tâm (slide 13); sơ đồ hệ thống AI cảnh báo (slide 22); sơ đồ tư duy các loại lực.",
       "en": "Finish your group products: the table of g and the photo of G (slide 13); the AI warning system diagram (slide 22); a mind map of forces."
      },
      {
       "vi": "Ôn bài, làm bài tập SGK; xem trước Bài 18. Lực ma sát.",
       "en": "Review the lesson and do the textbook exercises; read Lesson 18. Friction."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Weight is a force, mass is the amount of matter.",
     "Cùng tổng kết. Trọng lượng là lực, khối lượng là lượng chất."
    ],
    [
     "Tension acts along the string and always pulls.",
     "Lực căng dọc theo dây và luôn kéo."
    ],
    [
     "Next lesson: friction. Thank you, class. See you next time!",
     "Bài sau: lực ma sát. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What is the weight of a 1 kg bag? Take g = 9.8 m/s².",
     "Túi 1 kg có trọng lượng bao nhiêu? Lấy g = 9,8 m/s².",
     "9.8 N."
    ],
    [
     "How do you find the centre of gravity of a leaf-shaped card?",
     "Tìm trọng tâm tấm bìa hình chiếc lá thế nào?",
     "Hang it from two points with a plumb line (treo ở hai điểm)."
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
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide tổng kết (I. Trọng lực, II. Lực căng: phương, chiều, điểm đặt, độ lớn) và slide “NHIỆM VỤ VỀ NHÀ” (4 nhiệm vụ: trọng tâm vật đối xứng; vệ tinh rơi; ôn bài, bài tập SGK; xem trước Bài 18). Trang bai/vl10-b17-trong-luc-luc-cang có câu tự kiểm tra và đề luyện tập Bài 17 để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 18. Lực ma sát.",
      "en": "See you in Lesson 18. Friction."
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
