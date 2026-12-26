/* Bài giảng song ngữ – Vật lí 10 – Bài 19. Lực cản và lực nâng
   Nguồn:
   - Danh sách PowerPoint (ppt.json) không có tệp cho bài này; thư mục "LÝ 10" trên Drive cũng không có
     (chỉ có "Bai 19.1 ÔN TẬP HK1.pptx" – bài ôn tập, không phải bài này).
     Tìm trên Drive của thầy thấy "Bai 19 - Lực cản và lực nâng.pptx" (thư mục khác, cùng bộ với "Bai 18 - Luc ma sat.pptx")
     – đã đọc phần chữ và dùng làm tham khảo: lực cản (tên lửa, xe đạp, nhảy dù, tàu thuỷ; vật thuôn cản nhỏ),
     Câu 1 (ô tô nào cản nhỏ hơn), lực nâng (khinh khí cầu, máy bay, tàu thuyền), Câu 2 (chuồn chuồn), Câu 3 (khí cầu
     lơ lửng), Câu 4 (máy bay 500 tấn bay ngang đều), Câu 5 (khác biệt lực cản – lực nâng).
     Phần còn lại soạn theo SGK Vật lí 10 và Phụ lục I.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 17; năng lực số 5.3.NC1a, 2.4.NC1a, 1.1.NC1b; mục tiêu tích hợp AI
     (AI thiết kế tối ưu khí động học, tiết kiệm năng lượng); khung 3439 NLd, NLa.
   - Trang bài học bai/vl10-b19-luc-can-luc-nang.json (tên tiếng Anh, thuật ngữ, ví dụ khối sắt, nhảy dù F_c = kv²).
   Hình: tự vẽ trong thư mục vl10-bai19/ (sơ đồ minh hoạ, không phải hình SGK); van-toc-gioi-han.svg, noi-chim.svg
   vẽ lại song ngữ từ hình chung ../bai/hinh/vl10-b19-*.svg.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Tỉ lệ lực cản tấm phẳng : hình cầu : giọt nước ≈ 100% : 40% : 4% (hình hinh-dang-luc-can.svg) lấy theo hệ số cản
     thường gặp (≈ 1,2 : 0,47 : 0,04), là số gần đúng để minh hoạ.
   - Thí nghiệm rơi tờ giấy và bảng số liệu để trống cho học sinh điền; không có số liệu mẫu.
   - Bài nhảy dù dùng giả thiết F_c = kv² (theo trang bài học), vượt mức SGK một chút – có thể giao cho học sinh khá.
   - Hoạt động CFD có AI (NLd): trường không có phần mềm thì dùng bảng kết quả mô phỏng giả định ở slide 20 (minh hoạ).
   - Tàu ngầm: lặn/nổi nhờ thay đổi trọng lượng (két dằn) so với lực đẩy Ác-si-mét; khi đang chạy, bánh lái độ sâu tạo lực
     nâng động lực học – nội dung này giải thích thêm để phân biệt hai loại lực theo yêu cầu Phụ lục I.
   Rà soát 13/12/2026: đối chiếu SGK (tóm tắt lí thuyết, lời giải trang 77–79 trên vietjack.com):
     đổi “tốc độ giới hạn” → “vận tốc giới hạn” (thuật ngữ SGK); định nghĩa lực nâng theo SGK (“ngoài lực cản, vật còn chịu
     lực nâng”), thêm ý SGK coi lực đẩy Archimedes là trường hợp riêng của lực nâng khi vật đứng yên; câu máy bay 500 tấn
     (Câu hỏi 3 SGK) ghi thêm đáp số với g = 9,8 (4,9 · 10⁶ N); sửa “drag cars” → “drag-racing cars”; bổ sung lenh/hoiGV.
     Hình mới: luc-can-vecto.svg (slide 6); vẽ lại song ngữ van-toc-gioi-han.svg (slide 8), noi-chim.svg (slide 16).
     Thêm slide 10 (thí nghiệm, them): PhET Projectile Motion – màn hình Drag; video BBC “Brian Cox visits the world's biggest
     vacuum” (E43-CfukEgs). Thêm khbd (8 hoạt động). Từ slide 11 trở đi số slide tăng 1 so với bản trước.
     Thầy xem lại: tiết 1 dài ~50 phút nếu dùng cả slide 10 (gợi ý rút gọn ở meo slide 1); các thao tác màn hình Drag của PhET.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Chỉnh phut: slide 3 (2→1), 5 khởi động (4→3), 12 vận dụng (4→3) để tiết 1 đủ 45 phút; ghép thẻ (slide 22) dùng nghĩa theo bảng từ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (5'), HĐ2.1. (14'), HĐ2.2. (13'), HĐ3. (6'), HĐ4. (7'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai19",
 "tomTat": "../#/bai/bai-19-luc-can-va-luc-nang",
 "tieuDe": {
  "vi": "Bài 19. Lực cản và lực nâng",
  "en": "Lesson 19. Drag and lift"
 },
 "khbd": {
  "thoiLuong": "1 tiết (45 phút) · tuần 17 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET và video BBC (slide 10).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the BBC video (slide 10)."
    },
    {
     "vi": "Mỗi nhóm: 4 tờ giấy A4 giống nhau, thước mét; Phiếu học tập (bảng số liệu thời gian rơi – slide 9).",
     "en": "For each group: 4 identical A4 sheets, a metre rule; a worksheet with the falling-time table (slide 9)."
    },
    {
     "vi": "Phương án không có mạng: máy sấy tóc (gió nhẹ) và dải giấy mỏng để thấy vùng xoáy; ống nước cao và đất nặn cùng khối lượng nặn các hình dạng khác nhau.",
     "en": "Offline options: a hair dryer (low setting) and thin paper strips to show the wake; a tall tube of water and equal lumps of modelling clay in different shapes."
    },
    {
     "vi": "Có thể chuẩn bị: lực kế, khối kim loại, cốc nước để minh hoạ lực đẩy Archimedes (slide 16, 18).",
     "en": "Optional: a force meter, a metal block and a beaker of water to show upthrust (slides 16, 18)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay, bảng con.",
     "en": "Physics 10 textbook, notebook, calculator, mini-board."
    },
    {
     "vi": "Ôn Bài 10 (rơi tự do), lực đẩy Archimedes (KHTN 8); mỗi nhóm một điện thoại để bấm giờ, quay chậm và làm việc trên tài liệu dùng chung.",
     "en": "Review Lesson 10 (free fall) and upthrust (Science 8); one phone per group for timing, slow-motion video and the shared document."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương Động học – Động lực học “Master of Motion – The Physics of Road Safety” (Project 1 của tài liệu; có yêu cầu nói về lực cản không khí). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Master of Motion – The Physics of Road Safety” (Project 1 of the guide, which includes air resistance). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 14, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "drag force",
     "am": "/ˈdræɡ fɔːs/",
     "nghia": "lực cản",
     "cau": "Air resistance is a common example of a drag force."
    },
    {
     "tu": "lift force",
     "am": "/ˈlɪft fɔːs/",
     "nghia": "lực nâng",
     "cau": "The wings of an aircraft generate a lift force that supports its weight in the air."
    },
    {
     "tu": "fluid",
     "am": "/ˈfluːɪd/",
     "nghia": "chất lưu",
     "cau": "Air and water are examples of fluids."
    },
    {
     "tu": "air resistance",
     "am": "/ˈeə rɪˌzɪstəns/",
     "nghia": "lực cản không khí",
     "cau": "Air resistance acts on a falling object in the direction opposite to its motion."
    },
    {
     "tu": "buoyant force / upthrust",
     "am": "/ˈbɔɪənt fɔːs/ · /ˈʌpθrʌst/",
     "nghia": "lực đẩy (lực đẩy Archimedes)",
     "cau": "The buoyant force acting on a submerged object equals the weight of the fluid that the object displaces."
    },
    {
     "tu": "terminal velocity",
     "am": "/ˈtɜːmɪnl vəˈlɒsəti/",
     "nghia": "vận tốc giới hạn",
     "cau": "A skydiver reaches terminal velocity once the drag force acting on them is equal to their weight."
    },
    {
     "tu": "submerged",
     "am": "/səbˈmɜːdʒd/",
     "nghia": "chìm trong chất lưu",
     "cau": "A fully submerged object displaces a volume of fluid equal to its own volume."
    },
    {
     "tu": "density",
     "am": "/ˈdensəti/",
     "nghia": "khối lượng riêng",
     "cau": "The density of water is approximately 1000 kg per cubic metre."
    },
    {
     "tu": "parachute",
     "am": "/ˈpærəʃuːt/",
     "nghia": "dù",
     "cau": "Opening a parachute greatly increases the drag force, which slows a skydiver's fall."
    },
    {
     "tu": "hover",
     "am": "/ˈhɒvə(r)/",
     "nghia": "bay treo, lơ lửng",
     "cau": "A helicopter can hover in one place when its lift force exactly balances its weight."
    },
    {
     "tu": "cross-sectional area",
     "am": "/ˌkrɒs ˈsekʃənl ˈeəriə/",
     "nghia": "diện tích mặt cắt",
     "cau": "A larger cross-sectional area generally results in a greater drag force."
    },
    {
     "tu": "streamlined shape",
     "am": "/ˈstriːmlaɪnd ʃeɪp/",
     "nghia": "hình dạng khí động học",
     "cau": "Giving an object a streamlined shape reduces the drag force acting on it as it moves through a fluid."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả hướng và đặc điểm của lực",
       "en": "Describing the direction and features of a force"
      },
      "mau": [
       "The drag force acts opposite to the direction of motion.",
       "The lift force acts upwards and supports the plane against its weight."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu sự phụ thuộc",
       "en": "Describing what a quantity depends on"
      },
      "mau": [
       "The drag force increases with speed.",
       "A larger cross-sectional area results in a greater drag force."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng cân bằng lực",
       "en": "Explaining with balanced forces"
      },
      "mau": [
       "The skydiver falls at a constant speed because the drag force equals the weight.",
       "The balloon rises because the buoyant force is greater than its weight."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, phân biệt",
       "en": "Comparing and contrasting"
      },
      "mau": [
       "Upthrust acts even at rest, whereas lift on a wing needs motion through the fluid."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo kết quả thả tờ giấy, mô tả đồ thị vận tốc của người nhảy dù theo ba giai đoạn, báo cáo thí nghiệm hình dạng, đọc bảng phân biệt lực đẩy Archimedes – lực nâng, nêu lựa chọn thiết kế và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report the paper drop, describe the skydiver's velocity graph in three stages, report the shape experiment, read the upthrust–lift comparison table, justify a design choice and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Lực cản của chất lưu ngược chiều chuyển động, tăng theo tốc độ, phụ thuộc hình dạng và diện tích mặt cắt; vận tốc giới hạn khi F_c = P; lực nâng (cánh máy bay, bay ngang F_n = P); lực đẩy Archimedes F_A = ρgV; phân biệt lực đẩy Archimedes và lực nâng động lực học.",
     "en": "Fluid drag opposite to the motion, increasing with speed and depending on shape and cross-sectional area; terminal velocity when drag equals weight; lift (wings, level flight: lift = weight); the buoyant force F_A = ρgV; upthrust versus dynamic lift."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả lực, nêu sự phụ thuộc, giải thích bằng cân bằng lực; mô tả đồ thị và trình bày kết quả thí nghiệm bằng tiếng Anh.",
     "en": "Use the key words and the sentence frames in b) to describe forces, state what they depend on and explain with balanced forces; describe a graph and present experimental results in English."
    },
    "cognition": {
     "vi": "Dự đoán – quan sát – giải thích (tờ giấy, mô phỏng, video); đọc đồ thị v – t; so sánh lực cản theo hình dạng từ số liệu; phân biệt hai loại lực nâng; đánh giá thiết kế do AI đề xuất.",
     "en": "Predict – observe – explain (the paper drop, the simulation, the video); read a v–t graph; compare drag for different shapes from data; tell two kinds of lift apart; evaluate designs suggested by AI."
    },
    "culture": {
     "vi": "Phương tiện tiết kiệm nhiên liệu nhờ dáng khí động học, giảm phát thải; ghe thuyền, tàu cá nổi nhờ lực đẩy Archimedes; dù, dù lượn, khinh khí cầu, máy bay; AI trong thiết kế phương tiện xanh.",
     "en": "Vehicles that save fuel with a streamlined shape and cut emissions; boats and fishing ships that float thanks to the buoyant force; parachutes, paragliders, hot-air balloons and planes; AI in green vehicle design."
    }
   },
   "phieu": {
    "tomTat": [
     "An object moving through a fluid experiences a drag force. Drag acts opposite to the direction of motion and tends to slow the object down. It increases with speed and depends on the object's shape and cross-sectional area. A streamlined shape reduces drag.",
     "A falling object reaches terminal velocity when the drag force (together with any buoyant force) balances its weight: the resultant force is zero and the speed stays constant.",
     "A lift force is produced by a fluid and acts to support an object against its weight. It enables aircraft to fly, helicopters to hover, hot-air balloons to float and boats to stay afloat. The buoyant force on a submerged object is F_A = ρgV."
    ],
    "viDu": {
     "de": "A skydiver with a weight of 800 N has reached terminal velocity. Explain, in terms of the forces acting on the skydiver, the magnitude of the air drag force and why the skydiver's speed no longer increases.",
     "buoc": [
      "Step 1 – Identify the known values: weight P = 800 N (downwards); at terminal velocity the speed is constant, so the acceleration a = 0.",
      "Step 2 – Apply Newton's second law: the resultant force is P − F_c = ma = 0, so F_c = P.",
      "Step 3 – Substitute and conclude: F_c = 800 N, acting upwards. With zero resultant force, the skydiver no longer accelerates and falls at a constant speed, the terminal velocity."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of these shapes generally experiences the least air resistance when moving at the same speed?",
      "chon": [
       "A flat surface facing the direction of motion.",
       "A rounded front with a narrow rear end.",
       "A large open surface facing the airflow.",
       "A box-shaped object with flat sides."
      ],
      "dung": 1,
      "dap": "B. A rounded front with a narrow rear end is a streamlined (teardrop) shape: the air flows smoothly around it and the wake behind it is small, so the drag is smallest."
     },
     {
      "loai": "dungSai",
      "de": "A small steel ball is dropped from rest and falls through a tall column of oil.",
      "y": [
       {
        "en": "As the ball falls, it experiences a drag force that acts upwards, opposite to its motion.",
        "dung": true
       },
       {
        "en": "As the ball's speed increases, the drag force acting on it decreases.",
        "dung": false
       },
       {
        "en": "Eventually, the ball can reach terminal velocity, where its acceleration becomes zero.",
        "dung": true
       },
       {
        "en": "At terminal velocity, the drag force is greater than the ball's weight.",
        "dung": false
       }
      ],
      "dap": "a True: drag always opposes the motion. b False: drag increases with speed. c True: when the upward forces balance the weight, a = 0 and the speed stays constant. d False: at terminal velocity the drag plus the buoyant force of the oil equals the weight, so the drag is smaller than the weight, not greater."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "drag force",
        "lực cản"
       ],
       [
        "lift force",
        "lực nâng"
       ],
       [
        "fluid",
        "chất lưu"
       ],
       [
        "terminal velocity",
        "vận tốc giới hạn"
       ],
       [
        "streamlined shape",
        "hình dạng khí động học"
       ]
      ],
      "dap": "1 – lực cản; 2 – lực nâng; 3 – chất lưu; 4 – vận tốc giới hạn; 5 – hình dạng khí động học."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: A drag force acts ______ to the direction of motion. It increases with ______ and depends on the shape and the cross-sectional ______ of the object.",
      "dap": "opposite; speed; area."
     },
     {
      "loai": "tinh",
      "de": "A helicopter of mass 1200 kg hovers in one place. Calculate the lift force on the helicopter. (Take g = 9.8 m/s².)",
      "dap": "Hovering means the helicopter is at rest, so the resultant force is zero and the lift balances the weight: F_n = P = mg = 1200 × 9.8 = 11 760 N ≈ 1.18 × 10⁴ N, acting upwards."
     },
     {
      "loai": "tinh",
      "de": "A stone of volume 500 cm³ hangs from a spring balance and is fully submerged in water (density 1000 kg/m³). The weight of the stone is 13 N. Calculate the buoyant force on the stone and the reading of the spring balance. (Take g = 9.8 m/s².)",
      "dap": "V = 500 cm³ = 5.0 × 10⁻⁴ m³. F_A = ρgV = 1000 × 9.8 × 5.0 × 10⁻⁴ = 4.9 N (upwards). Reading = P − F_A = 13 − 4.9 = 8.1 N."
     },
     {
      "loai": "giaiThich",
      "de": "A skydiver jumps from an aircraft and later opens a parachute. Describe (or draw) the forces acting on the skydiver at three stages: just after leaving the aircraft, just after the parachute opens, and after reaching the new terminal velocity. Compare the lengths of the arrows.",
      "dap": "Just after leaving the aircraft: weight (long arrow down), drag very small (short arrow up) – the skydiver speeds up. Just after the parachute opens: drag (up) becomes much greater than the weight – the resultant force points upwards, so the skydiver slows down. At the new terminal velocity: drag equals weight (arrows of equal length) – zero resultant force, constant and much lower speed."
     },
     {
      "loai": "giaiThich",
      "de": "A hot-air balloon rises after the air inside the balloon is heated. Explain, using the ideas of density, buoyant force and weight, why heating the air causes the balloon to rise.",
      "dap": "Heating makes the air inside expand, so some of it leaves the balloon and the density of the air inside becomes smaller than that of the cold air outside. The balloon now weighs less, while the buoyant force (the weight of the cold air it displaces, F_A = ρgV) stays about the same. When the buoyant force is greater than the total weight of the balloon, the resultant force points upwards and the balloon rises."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 14, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); câu 3 của tài liệu (vẽ lực lên người nhảy dù) chuyển thành câu mô tả/vẽ có so sánh độ dài mũi tên; đáp án câu bi thép trong dầu ghi rõ lực đẩy Archimedes của dầu; thêm câu nối cột, điền khuyết và hai câu tính (trực thăng bay treo, hòn đá chìm trong nước) cho đủ dạng bài."
   },
   "docCongThuc": [
    [
     "F_c = P",
     "F c equals P",
     "At terminal velocity, the drag force equals the weight (in air, where the buoyant force is very small)."
    ],
    [
     "F_n = P",
     "F n equals P",
     "In level flight or when hovering, the lift force equals the weight."
    ],
    [
     "F_A = ρgV",
     "F A equals rho g V",
     "The buoyant force equals the density of the fluid times g times the submerged volume."
    ],
    [
     "ρ ≈ 1000 kg/m³",
     "rho is approximately one thousand kilograms per cubic metre",
     "The density of water."
    ],
    [
     "1 cm³ = 10⁻⁶ m³",
     "one cubic centimetre equals ten to the minus six cubic metres",
     "Convert the volume to cubic metres before using F_A = ρgV."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Biểu diễn đúng vectơ lực cản, lực nâng, lực đẩy Archimedes; nêu được lực cản phụ thuộc tốc độ, hình dạng.",
      "en": "Draws drag, lift and buoyant force vectors correctly; states that drag depends on speed and shape."
     },
     {
      "vi": "Giải thích vận tốc giới hạn và vì sao máy bay bay được bằng cân bằng lực.",
      "en": "Explains terminal velocity and how a plane flies using balanced forces."
     },
     {
      "vi": "Tính đúng F_A = ρgV (đổi cm³ ra m³), lực nâng khi bay ngang hoặc bay treo, có đơn vị.",
      "en": "Calculates F_A = ρgV (converting cm³ to m³) and the lift in level flight or hovering, with units."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: drag force, lift force, fluid, terminal velocity, buoyant force, streamlined shape.",
      "en": "Uses the key words correctly: drag force, lift force, fluid, terminal velocity, buoyant force, streamlined shape."
     },
     {
      "vi": "Mô tả được đồ thị theo ba giai đoạn bằng “first, then, finally”; nói được câu giải thích theo mẫu “… because … equals …”.",
      "en": "Describes the graph in three stages with “first, then, finally” and explains with the frame “… because … equals …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu hai yếu tố làm lực cản của không khí tăng.",
      "en": "Name two factors that make air resistance greater."
     },
     {
      "vi": "Một người nhảy dù nặng 700 N rơi với vận tốc giới hạn. Lực cản bằng bao nhiêu? Vì sao?",
      "en": "A skydiver who weighs 700 N falls at terminal velocity. What is the drag force? Why?"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: fluid, terminal velocity, streamlined shape.",
      "en": "Write the Vietnamese meanings of: fluid, terminal velocity, streamlined shape."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Vì sao hai ô tô giống động cơ lại tốn xăng khác nhau? (5 phút)",
     "en": "Activity 1. Warm-up: why do two cars with the same engine use different amounts of fuel? (5 min)"
    },
    "slide": [
     1,
     5
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu bài; tạo tình huống có vấn đề: cùng trọng lượng nhưng thời gian rơi khác nhau; làm quen từ fluid, drag, lift.",
     "en": "Know the objectives; meet a puzzle: same weight but different falling times; meet the words fluid, drag and lift."
    },
    "noiDung": {
     "vi": "Giới thiệu mục tiêu theo Phụ lục I, năng lực số, AI; bảng từ vựng theo tài liệu tập huấn (slide 4); thả hai tờ giấy giống nhau (một tờ vo tròn, một tờ phẳng).",
     "en": "Objectives, digital skills and AI; the vocabulary list (slide 4); dropping two identical sheets (one crumpled, one flat)."
    },
    "sanPham": {
     "vi": "Dự đoán và kết quả: tờ vo tròn chạm đất trước; câu hỏi “không khí tác dụng lực gì, lực đó phụ thuộc vào gì?”.",
     "en": "Predictions and the result: the crumpled ball lands first; the question “What force does the air exert, and what does it depend on?”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, khoảng 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút). Slide 5: GV yêu cầu mỗi bàn lấy hai tờ giấy giống nhau, vo tròn một tờ; hỏi “Which sheet lands first?”, cho chọn đáp án trước khi thả.",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, about 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). Slide 5: T asks each desk to take two identical sheets of paper and crumple one; T asks “Which sheet lands first?” and Ss choose an answer before dropping them.",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 19: drag and lift.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 19: Lực cản và lực nâng."
       ],
       [
        "First, here is a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Which sheet lands first? Let's make a prediction.",
        "Tờ giấy nào chạm đất trước? Hãy dự đoán."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; học sinh dự đoán (giơ tay chọn đáp án), đứng lên thả theo hiệu lệnh “three, two, one, go!” của GV, quan sát (2 phút).",
      "en": "Ss read the vocabulary list silently and repeat the words after T; Ss predict (raise their hands to choose an answer), stand up and drop the sheets on T's signal “three, two, one, go!”, and observe (2 minutes).",
      "noi": [
       [
        "Listen and repeat: fluid, buoyant force, terminal velocity.",
        "Nghe và nhắc lại: fluid, buoyant force, terminal velocity."
       ],
       [
        "Stand up and drop them on my signal: three, two, one, go!",
        "Đứng lên, thả theo hiệu lệnh: ba, hai, một, thả!"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một vài học sinh nêu kết quả bằng câu tiếng Anh ngắn (“The ball lands first.”); lớp so với dự đoán.",
      "en": "A few Ss report the result in a short English sentence (“The ball lands first.”); the class compares it with the predictions.",
      "noi": [
       [
        "What did you see? Which one landed first?",
        "Em thấy gì? Tờ nào chạm đất trước?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc rơi tự do (Bài 10): trong chân không hai tờ rơi như nhau; ở đây không khí đã cản tờ phẳng nhiều hơn → vào mục I. Lực cản của chất lưu.",
      "en": "T recalls free fall (Lesson 10): in a vacuum both sheets fall in the same way; here the air resists the flat sheet more → Part I. Drag in a fluid.",
      "noi": [
       [
        "The air pushes back on the flat sheet more. This force is called air resistance.",
        "Không khí cản tờ phẳng nhiều hơn. Lực này gọi là lực cản của không khí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Lực cản của chất lưu (14 phút)",
     "en": "Activity 2.1. Drag in fluids (14 min)"
    },
    "slide": [
     6,
     13
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm lực cản của chất lưu; biểu diễn được vectơ lực cản; thảo luận được lực cản phụ thuộc hình dạng và tốc độ; giải thích vận tốc giới hạn. Thực hiện thí nghiệm khảo sát sự rơi của các vật hình dạng khác nhau; dùng mô phỏng để rút ra vai trò của hình dạng đối với lực cản (5.3.NC1a); giải thích vì sao dạng giọt nước giảm lực cản. Phân tích vai trò của hình dạng đối với lực cản trong đời sống; liên hệ bảo vệ môi trường; giải bài tập đơn giản về vận tốc giới hạn.",
     "en": "State what fluid drag is; draw drag vectors; discuss how drag depends on shape and speed; explain terminal velocity. Do an experiment with falling objects of different shapes; use simulations to find the role of shape (5.3.NC1a); explain why a teardrop shape reduces drag. Analyse how shape affects drag in real life; link to the environment; solve a simple terminal-velocity problem."
    },
    "noiDung": {
     "vi": "Chất lưu, lực cản F⃗_c ngược chiều chuyển động; sơ đồ lực cản (ô tô, viên bi trong nước); so sánh tấm phẳng – hình cầu – giọt nước; câu hỏi hai ô tô (SGK); đồ thị v–t của người nhảy dù. Thí nghiệm nhóm 4 hình dạng giấy A4, đo thời gian rơi 3 lần; mô phỏng PhET Projectile Motion (màn hình Drag), video BBC quả bóng bowling – lông vũ trong buồng chân không; sơ đồ đường dòng quanh tấm phẳng và giọt nước. Bảng ví dụ giảm/tăng lực cản; câu hỏi xe chạy nhanh tốn nhiên liệu; bài nhảy dù F_c = kv² (50 m/s; 5 m/s).",
     "en": "Fluids; drag opposite to the motion; drag diagrams (a car, a ball in water); flat plate – sphere – teardrop; the two-car question (textbook); the skydiver's v–t graph. Group experiment with four paper shapes, timed 3 times; PhET Projectile Motion (Drag screen); the BBC bowling ball and feathers video; streamlines around a plate and a teardrop. Examples of reducing and increasing drag; the fuel question; the skydiver problem with F_c = kv² (50 m/s; 5 m/s)."
    },
    "sanPham": {
     "vi": "Hình vẽ vectơ lực cản trong vở; đáp án các câu hỏi nhanh (hướng nam; ô tô A); mô tả 3 giai đoạn của đồ thị, điều kiện F_c = P. Bảng số liệu của nhóm, thứ tự các hình theo lực cản tăng dần; dự đoán và kết quả mô phỏng/video; kết luận “vùng xoáy càng rộng, lực cản càng lớn”. Mỗi cột thêm một ví dụ; lời giải bài nhảy dù: v_gh = √(P/k) = 50 m/s và 5 m/s; hợp lực bằng 0 khi rơi đều.",
     "en": "Drag vectors in notebooks; answers to the quick questions (south; car A); a three-stage description of the graph and the condition F_c = P. Each group's data table and the order of the shapes by drag; predictions and simulation/video results; the conclusion “the wider the wake, the bigger the drag”. One more example in each column; the solution: v = √(P/k) = 50 m/s and 5 m/s; zero net force at terminal velocity."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu slide 6, yêu cầu học sinh đọc ghi nhớ và vẽ vectơ lực cản cho ô tô chạy sang phải, viên bi rơi trong nước (lệnh “Draw a car moving to the right and show the drag force.”); slide 7–8: giao thảo luận cặp các câu hỏi về hình dạng và đồ thị. GV chia nhóm 4 (một bạn thả, một bạn bấm giờ, hai bạn ghi), phát phiếu bảng số liệu, nhắc an toàn: không đứng lên bàn ghế (slide 9, 7 phút). Slide 10: yêu cầu ghi dự đoán trước khi bật lực cản trong mô phỏng và trước lần thả thứ hai trong video. Slide 11: giao quan sát đường dòng, trả lời câu hỏi “Why is the back of a teardrop long and pointed?”. GV chiếu bảng slide 12 (3 phút), yêu cầu mỗi bàn thêm một ví dụ giảm hoặc tăng lực cản (2 phút); slide 13: giao bài nhảy dù theo cặp (“Work with your partner. You have three minutes.”).",
      "en": "T shows slide 6 and asks Ss to read the key points and draw the drag vector for a car moving to the right and a ball falling in water (“Draw a car moving to the right and show the drag force.”); slides 7–8: T asks pairs to discuss the questions on shape and on the graph. T divides the class into groups of four (one drops, one times, two record), hands out the data table and reminds Ss about safety: do not stand on desks or chairs (slide 9, 7 minutes). Slide 10: Ss write a prediction before T turns on drag in the simulation and before the second drop in the video. Slide 11: Ss observe the streamlines and answer “Why is the back of a teardrop long and pointed?”. T shows the table on slide 12 (3 minutes) and asks each desk to add one example of reducing or increasing drag (2 minutes); slide 13: T gives the skydiver problem to pairs (“Work with your partner. You have three minutes.”).",
      "noi": [
       [
        "Draw a car moving to the right and show the drag force.",
        "Vẽ ô tô chạy sang phải và biểu diễn lực cản."
       ],
       [
        "Work in pairs. Which car has a smaller drag force?",
        "Làm việc theo cặp. Ô tô nào chịu lực cản nhỏ hơn?"
       ],
       [
        "Work in groups of four. One student drops, one times and two record.",
        "Làm việc nhóm bốn. Một bạn thả, một bạn bấm giờ, hai bạn ghi."
       ],
       [
        "Be careful! Don't stand on the desks or chairs.",
        "Cẩn thận! Không đứng lên bàn ghế."
       ],
       [
        "Add one example of reducing or increasing drag.",
        "Thêm một ví dụ về giảm hoặc tăng lực cản."
       ],
       [
        "Work with your partner. You have three minutes.",
        "Làm việc với bạn bên cạnh. Các em có ba phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ vào vở (2 phút), thảo luận cặp, chọn đáp án câu hỏi nhanh; mô tả đồ thị theo ba giai đoạn (tăng nhanh – tăng chậm dần – không đổi). Nhóm làm thí nghiệm, ghi số liệu, tính thời gian trung bình; quan sát GV thao tác mô phỏng (hoặc học sinh thao tác nếu có máy) và xem video; so sánh vùng xoáy sau tấm phẳng và giọt nước. Học sinh thảo luận, ghi ví dụ; giải bài vào vở; học sinh khá làm phần tính, cả lớp làm câu trắc nghiệm.",
      "en": "Ss draw in their notebooks (2 minutes), discuss in pairs and choose the answers to the quick questions; they describe the graph in three stages (increases quickly – increases more slowly – stays constant). Groups do the experiment, record the data and calculate the average time; they watch T run the simulation (or run it themselves if there are computers) and watch the video; they compare the wake behind the flat plate and the teardrop. Ss discuss and write their examples; they solve the problem in their notebooks; stronger Ss do the calculation and the whole class answers the multiple-choice question.",
      "noi": [
       [
        "Describe the graph: first, … then, … finally, …",
        "Mô tả đồ thị: đầu tiên …, sau đó …, cuối cùng …"
       ],
       [
        "Repeat the measurement three times and take the average.",
        "Đo ba lần và lấy giá trị trung bình."
       ],
       [
        "At terminal velocity, what is the resultant force?",
        "Khi đạt vận tốc giới hạn, hợp lực bằng bao nhiêu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng vẽ vectơ; một học sinh mô tả đồ thị bằng tiếng Việt, GV nói lại câu tiếng Anh, lớp đọc theo (“When drag equals weight, the skydiver falls at a constant speed.”). Đại diện 2 nhóm đọc thời gian trung bình và thứ tự lực cản; lớp so sánh dự đoán với kết quả mô phỏng, video. Học sinh đọc ví dụ; một học sinh lên bảng trình bày lời giải; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Two Ss draw the vectors on the board; one S describes the graph in Vietnamese, T says it again in English and the class repeats (“When drag equals weight, the skydiver falls at a constant speed.”). Representatives of 2 groups read out the average times and the order of the drag forces; the class compares the predictions with the simulation and video results. Ss read out their examples; one S presents the solution on the board; the class chooses the answer to the quick question.",
      "noi": [
       [
        "You can say it in Vietnamese first, then we'll try in English.",
        "Em có thể nói bằng tiếng Việt trước, rồi ta thử bằng tiếng Anh."
       ],
       [
        "Repeat after me: when drag equals weight, the skydiver falls at a constant speed.",
        "Nhắc lại: khi lực cản bằng trọng lượng, người nhảy dù rơi với tốc độ không đổi."
       ],
       [
        "Which shape has the greatest drag? How do you know?",
        "Hình dạng nào chịu lực cản lớn nhất? Vì sao em biết?"
       ],
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mọi vật chuyển động trong chất lưu chịu lực cản, ngược chiều chuyển động; lực cản tăng theo tốc độ, phụ thuộc hình dạng (dạng thuôn cản ít); khi F_c = P vật rơi đều với vận tốc giới hạn. Học sinh chép phần ghi nhớ. GV chốt: cùng khối lượng, hình dạng khác → lực cản khác; không có không khí thì không có lực cản (mọi vật rơi như nhau); dạng giọt nước giữ dòng chảy êm nên lực cản nhỏ. Thiếu giờ: rút slide 10 còn đoạn video hai lần thả (khoảng 3 phút). GV chốt: giảm lực cản để tiết kiệm nhiên liệu, giảm phát thải; tăng lực cản khi cần hãm (dù). Thiếu giờ: bài nhảy dù giao về nhà. Kết thúc tiết 1.",
      "en": "T finalises: every object moving in a fluid experiences drag, opposite to its motion; drag increases with speed and depends on the shape (a streamlined shape has less drag); when the drag equals the weight, the object falls at terminal velocity. Ss copy the key points. T finalises: the same mass but a different shape gives a different drag; without air there is no drag (all objects fall in the same way); a teardrop shape keeps the flow smooth, so the drag is small. If time is short, slide 10 is reduced to the video clip of the two drops (about 3 minutes). T concludes: we reduce drag to save fuel and cut emissions, and increase drag when we need to slow down (a parachute). If time is short, the skydiver problem is set as homework. End of period 1.",
      "noi": [
       [
        "The drag force acts opposite to the direction of motion.",
        "Lực cản ngược chiều với chuyển động."
       ],
       [
        "A streamlined shape reduces the drag force.",
        "Hình dạng khí động học làm giảm lực cản."
       ],
       [
        "The wider the wake, the bigger the drag.",
        "Vùng xoáy càng rộng, lực cản càng lớn."
       ],
       [
        "Opening a parachute greatly increases the drag force.",
        "Mở dù làm lực cản tăng lên rất nhiều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Lực nâng của chất lưu (13 phút)",
     "en": "Activity 2.2. Lift in fluids (13 min)"
    },
    "slide": [
     14,
     18
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm lực nâng; giải thích được nguyên lí máy bay bay lên dù chịu lực cản; biểu diễn lực lên khí cầu, máy bay; phân biệt lực đẩy Archimedes (chênh lệch áp suất tĩnh) và lực nâng lên vật đang chuyển động. Vận dụng công thức F_A = ρgV, đổi đơn vị thể tích; tính số chỉ lực kế.",
     "en": "State what lift is; explain how a plane flies in spite of drag; draw the forces on a balloon and a plane; tell upthrust (static pressure difference) from the lift on a moving object. Use F_A = ρgV, convert units of volume and find the force-meter reading."
    },
    "noiDung": {
     "vi": "Định nghĩa lực nâng (SGK); cánh máy bay đẩy khí xuống; bốn lực lên máy bay bay ngang; Câu hỏi 3 SGK (máy bay 500 tấn); F_A = ρgV, vật chìm – lơ lửng – nổi, tàu ngầm; bảng phân biệt. Khối sắt 200 cm³: P = 15,6 N; F_A = 2 N; số chỉ 13,6 N.",
     "en": "The textbook definition of lift; a wing turns air down; four forces in level flight; textbook Question 3 (a 500-tonne plane); F_A = ρgV, sink – suspended – float, submarines; the comparison table. A 200 cm³ iron block: P = 15.6 N; F_A = 2 N; reading 13.6 N."
    },
    "sanPham": {
     "vi": "Hình vẽ bốn lực lên máy bay, lực lên khí cầu lơ lửng; đáp án F_n = 5 · 10⁶ N (g = 10) hoặc 4,9 · 10⁶ N (g = 9,8); bảng phân biệt trong vở. Lời giải trong vở: 15,6 N; 2 N; 13,6 N.",
     "en": "Force diagrams for the plane and the hovering balloon; F_n = 5 × 10⁶ N (g = 10) or 4.9 × 10⁶ N (g = 9.8); the comparison table in notebooks. Written solutions: 15.6 N; 2 N; 13.6 N."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Why doesn't a dragonfly fall?” (slide 14), cho học sinh thử đặt bàn tay nghiêng trước quạt (nếu có); slide 15: giao câu máy bay 500 tấn, giơ bảng con; slide 16: yêu cầu vẽ lực lên khí cầu lơ lửng; slide 17: yêu cầu chép và hoàn thành bảng phân biệt. GV giao bài cá nhân (slide 18): “Solve it in your notebook. Two minutes.”; nếu có lực kế và khối kim loại, GV làm minh hoạ trước lớp.",
      "en": "T asks “Why doesn't a dragonfly fall?” (slide 14) and lets Ss tilt a hand in front of a fan (if available); slide 15: T gives the 500-tonne plane question and Ss show answers on mini-boards; slide 16: Ss draw the forces on a hovering hot-air balloon; slide 17: Ss copy and complete the comparison table. T gives the problem to individual Ss (slide 18): “Solve it in your notebook. Two minutes.”; if a force meter and a metal block are available, T demonstrates in front of the class.",
      "noi": [
       [
        "Why doesn't a dragonfly fall?",
        "Vì sao con chuồn chuồn không rơi?"
       ],
       [
        "Draw the four forces on a plane in level flight.",
        "Vẽ bốn lực tác dụng lên máy bay bay ngang."
       ],
       [
        "Solve it in your notebook. Two minutes.",
        "Giải vào vở. Hai phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ bốn lực vào vở, đổi 500 tấn = 5 · 10⁵ kg, tính F_n; thảo luận cặp câu “máy bay đỗ trên đường băng có lực nâng không?”. Học sinh đổi 200 cm³ = 2 · 10⁻⁴ m³, tính P, F_A, số chỉ lực kế.",
      "en": "Ss draw the four forces in their notebooks, convert 500 tonnes to 5 × 10⁵ kg and calculate the lift; they discuss in pairs “Is there a lift force on a plane parked on the runway?”. Ss convert 200 cm³ to 2 × 10⁻⁴ m³ and calculate P, F_A and the force-meter reading.",
      "noi": [
       [
        "Convert 500 tonnes into kilograms first.",
        "Đổi 500 tấn ra kilôgam trước."
       ],
       [
        "Two hundred cubic centimetres is two times ten to the minus four cubic metres.",
        "200 xentimét khối bằng 2 nhân 10 mũ trừ 4 mét khối."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ bảng con đáp án; hai học sinh vẽ lên bảng; một học sinh đọc bảng phân biệt bằng tiếng Anh (“Upthrust acts even at rest. Lift needs motion.”). Một học sinh trình bày trên bảng; lớp nhận xét.",
      "en": "Ss show their answers on mini-boards; two Ss draw on the board; one S reads the comparison table in English (“Upthrust acts even at rest. Lift needs motion.”). One S presents the solution on the board; the class comments.",
      "noi": [
       [
        "Show me your mini-boards.",
        "Giơ bảng con lên nào."
       ],
       [
        "Do you agree with this answer? Why or why not?",
        "Em có đồng ý với đáp án này không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vật chuyển động trong chất lưu chịu lực cản và lực nâng; bay ngang đều: F_n = P, lực đẩy = lực cản; lực đẩy Archimedes F_A = ρgV có cả khi vật đứng yên (SGK coi là trường hợp riêng của lực nâng), lực nâng của cánh cần chuyển động so với chất lưu. GV sửa lỗi thường gặp (quên đổi cm³ ra m³, dùng nhầm ρ sắt khi tính F_A).",
      "en": "T finalises: an object moving in a fluid experiences drag and lift; in steady level flight the lift equals the weight and the thrust equals the drag; the buoyant force F_A = ρgV acts even at rest (the textbook treats it as a special case of lift), but the lift on a wing needs motion relative to the fluid. T corrects common mistakes (forgetting to convert cm³ to m³, using the density of iron instead of water to find F_A).",
      "noi": [
       [
        "In level flight, the lift force balances the weight of the plane.",
        "Khi bay ngang, lực nâng cân bằng với trọng lượng của máy bay."
       ],
       [
        "The buoyant force acts even when the object is at rest.",
        "Lực đẩy Archimedes xuất hiện cả khi vật đứng yên."
       ],
       [
        "Use the density of the fluid, not the density of the object.",
        "Dùng khối lượng riêng của chất lưu, không phải của vật."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (6 phút)",
     "en": "Activity 3. Practice (6 min)"
    },
    "slide": [
     19,
     21
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Củng cố kiến thức lực cản, lực nâng, lực đẩy Archimedes và từ vựng tiếng Anh; giao nhiệm vụ về nhà.",
     "en": "Review drag, lift, upthrust and the English words; give homework."
    },
    "noiDung": {
     "vi": "Trò chơi hộp quà bí mật, ghép thẻ Anh – Việt, đúng/sai; phần tổng kết; bài về nhà (quả bóng 1 kg, 1,2 dm³ nổi).",
     "en": "Mystery boxes, matching cards, true or false; the summary; homework (a 1 kg, 1.2 dm³ ball floats)."
    },
    "sanPham": {
     "vi": "Điểm các đội; học sinh ghi nhiệm vụ về nhà.",
     "en": "Team scores; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia 4 đội, phổ biến luật hộp quà: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 19); tổ chức ghép thẻ – kiểm tra nhanh từ khoá của bảng từ vựng (slide 20), đúng/sai (slide 21, phần thêm).",
      "en": "T divides the class into 4 teams and explains the mystery-box rules: 2 points for an answer in English, 1 point in Vietnamese (slide 19); organises the card matching – a quick check of the key words from the vocabulary list (slide 20) – and true or false (slide 21, extra).",
      "noi": [
       [
        "Choose a box. You have twenty seconds to discuss.",
        "Chọn một hộp. Các em có hai mươi giây để thảo luận."
       ],
       [
        "Let's check the key words. Come to the board and match the cards.",
        "Cùng kiểm tra từ khoá. Em lên bảng ghép thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, thảo luận 20 giây, trả lời; mỗi đội cử một bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ đúng/sai.",
      "en": "Teams choose boxes, discuss for 20 seconds and answer; each team sends one S to match the cards and read the English words aloud; the whole class holds up true/false cards.",
      "noi": [
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời, GV mở đáp án, cộng điểm; với câu sai, học sinh sửa thành câu đúng bằng tiếng Anh.",
      "en": "A team answers; T shows the answer and gives points; for a false statement, Ss correct it in English.",
      "noi": [
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết (slide 24): lực cản ngược chiều chuyển động, phụ thuộc hình dạng và tốc độ; lực nâng; lực đẩy Archimedes; giao dự án STEM, bài tập SGK Bài 19; chào lớp (slide 25).",
      "en": "T sums up (slide 24): drag acts opposite to the motion and depends on shape and speed; lift; the buoyant force; T gives the STEM project and the textbook exercises for Lesson 19; T says goodbye (slide 25).",
      "noi": [
       [
        "To sum up, drag slows objects down and lift supports them against their weight.",
        "Tóm lại, lực cản làm vật chậm lại, lực nâng đỡ vật chống lại trọng lượng."
       ],
       [
        "For homework, work on your STEM project. See you next time.",
        "Về nhà làm dự án STEM. Hẹn gặp lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng và giao dự án (7 phút)",
     "en": "Activity 4. Application and project task (7 min)"
    },
    "slide": [
     22,
     25
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Hợp tác trực tuyến thiết kế dự án STEM (2.4.NC1a); tìm, lọc tư liệu đa phương tiện (1.1.NC1b); kiểm thử, điều chỉnh tham số hình dạng (NLd); phân tích vai trò AI trong thiết kế phương tiện xanh (NLa). Củng cố kiến thức lực cản, lực nâng, lực đẩy Archimedes và từ vựng tiếng Anh; giao nhiệm vụ về nhà.",
     "en": "Work together online on a STEM project; search and filter media; test and adjust shape settings; analyse the role of AI in green vehicle design. Review drag, lift, upthrust and the English words; give homework."
    },
    "noiDung": {
     "vi": "Giao dự án máy bay giấy hoặc tàu ngầm chai nhựa; vòng lặp thiết kế có AI; bảng ba thiết kế (số liệu minh hoạ). Trò chơi hộp quà bí mật, ghép thẻ Anh – Việt, đúng/sai; phần tổng kết; bài về nhà (quả bóng 1 kg, 1,2 dm³ nổi).",
     "en": "The paper plane or bottle submarine project; the AI design loop; the three-design table (illustrative data). Mystery boxes, matching cards, true or false; the summary; homework (a 1 kg, 1.2 dm³ ball floats)."
    },
    "sanPham": {
     "vi": "Nhóm chọn đề tài, nhóm trưởng, phân công trong tài liệu dùng chung; lựa chọn thiết kế có giải thích. Điểm các đội; học sinh ghi nhiệm vụ về nhà.",
     "en": "Each group's topic, leader and job list in a shared document; a design choice with reasons. Team scores; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu nhiệm vụ dự án (slide 22, 4 phút) và câu hỏi thảo luận AI (slide 23): “Which design would you choose and why?”. GV chia 4 đội, phổ biến luật hộp quà: trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm (slide 19); tổ chức ghép thẻ – kiểm tra nhanh từ khoá của bảng từ vựng (slide 20), đúng/sai (slide 21, phần thêm).",
      "en": "T presents the project task (slide 22, 4 minutes) and the AI discussion question (slide 23): “Which design would you choose and why?”. T divides the class into 4 teams and explains the mystery-box rules: 2 points for an answer in English, 1 point in Vietnamese (slide 19); organises the card matching – a quick check of the key words from the vocabulary list (slide 20) – and true or false (slide 21, extra).",
      "noi": [
       [
        "Choose a leader and a topic: a paper plane or a bottle submarine.",
        "Chọn nhóm trưởng và đề tài: máy bay giấy hoặc tàu ngầm chai nhựa."
       ],
       [
        "Which design would you choose and why?",
        "Em chọn thiết kế nào và vì sao?"
       ],
       [
        "Choose a box. You have twenty seconds to discuss.",
        "Chọn một hộp. Các em có hai mươi giây để thảo luận."
       ],
       [
        "Let's check the key words. Come to the board and match the cards.",
        "Cùng kiểm tra từ khoá. Em lên bảng ghép thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm bầu nhóm trưởng, chọn đề tài, lập tài liệu dùng chung; thảo luận cặp về bảng ba thiết kế, nguyên tắc thay đổi một tham số mỗi lần. Các đội chọn hộp, thảo luận 20 giây, trả lời; mỗi đội cử một bạn lên ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ đúng/sai.",
      "en": "Groups elect a leader, choose a topic and set up a shared document; pairs discuss the three-design table and the rule of changing one setting at a time. Teams choose boxes, discuss for 20 seconds and answer; each team sends one S to match the cards and read the English words aloud; the whole class holds up true/false cards.",
      "noi": [
       [
        "Change only one setting at a time.",
        "Mỗi lần chỉ thay đổi một tham số."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trưởng báo đề tài; vài cặp nêu lựa chọn và lí do. Đội trả lời, GV mở đáp án, cộng điểm; với câu sai, học sinh sửa thành câu đúng bằng tiếng Anh.",
      "en": "Group leaders report their topics; some pairs give their choice and reasons. A team answers; T shows the answer and gives points; for a false statement, Ss correct it in English.",
      "noi": [
       [
        "I think design … is better because …",
        "Em nghĩ thiết kế … tốt hơn vì …"
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI giúp thử nhiều hình dạng nhanh nhưng kết quả phải kiểm chứng bằng thử nghiệm thật; giảm cản giúp tiết kiệm năng lượng, giảm phát thải. Dự án làm ở nhà, trình bày tuần sau. GV tổng kết (slide 24): lực cản ngược chiều chuyển động, phụ thuộc hình dạng và tốc độ; lực nâng; lực đẩy Archimedes; giao dự án STEM, bài tập SGK Bài 19; chào lớp (slide 25).",
      "en": "T concludes: AI helps to test many shapes quickly, but the results must be checked with real tests; less drag saves energy and cuts emissions. The project is done at home and presented next week. T sums up (slide 24): drag acts opposite to the motion and depends on shape and speed; lift; the buoyant force; T gives the STEM project and the textbook exercises for Lesson 19; T says goodbye (slide 25).",
      "noi": [
       [
        "AI can test many shapes quickly, but we must check the results with real tests.",
        "AI thử được nhiều hình dạng nhanh, nhưng phải kiểm chứng bằng thử nghiệm thật."
       ],
       [
        "To sum up, drag slows objects down and lift supports them against their weight.",
        "Tóm lại, lực cản làm vật chậm lại, lực nâng đỡ vật chống lại trọng lượng."
       ],
       [
        "For homework, work on your STEM project. See you next time.",
        "Về nhà làm dự án STEM. Hẹn gặp lại."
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
    "vi": "Bài 19. Lực cản và lực nâng",
    "en": "Lesson 19. Drag and lift"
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
      "vi": "Thời lượng: 1 tiết · Tuần 17 (theo kế hoạch giáo dục)",
      "en": "Time: 1 period · Week 17 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start Lesson 19: drag and lift.",
     "Hôm nay chúng ta học Bài 19: Lực cản và lực nâng."
    ],
    [
     "How can a plane of five hundred tonnes stay in the air? Let's find out.",
     "Vì sao chiếc máy bay 500 tấn có thể bay trên không? Cùng tìm hiểu."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 19, please.",
     "Các em mở sách đến Bài 19."
    ],
    [
     "Take out two sheets of paper for an experiment.",
     "Các em lấy ra hai tờ giấy để làm thí nghiệm."
    ]
   ],
   "tu": [
    [
     "drag",
     "/dræɡ/",
     "lực cản (của chất lưu)"
    ],
    [
     "lift",
     "/lɪft/",
     "lực nâng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 17). Tiết 1: từ vựng (slide 4, theo tài liệu tập huấn), khởi động (tờ giấy), I. Lực cản của chất lưu – hình dạng, tốc độ, vận tốc giới hạn; thí nghiệm rơi các vật hình dạng khác nhau; mô phỏng dòng chảy; bài tập nhảy dù; slide thí nghiệm thêm (mô phỏng PhET, video BBC) (slide 1–13). Tiết 2: II. Lực nâng – cánh máy bay, lực đẩy Ác-si-mét, phân biệt hai loại lực; bài tập; dự án STEM trực tuyến; AI trong thiết kế khí động học; trò chơi; củng cố (slide 14–24). Nếu thiếu giờ ở tiết 1: slide 10 (thí nghiệm thêm) chỉ chiếu đoạn video, bài nhảy dù (slide 13) giao về nhà. Không có PowerPoint trong thư mục LÝ 10 – tham khảo bộ “Bai 19 - Lực cản và lực nâng.pptx” trên Drive của thầy và SGK."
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
       "vi": "Nêu được khái niệm lực cản khi vật chuyển động trong chất lưu (nước hoặc không khí).",
       "en": "State what drag is when an object moves through a fluid (water or air)."
      },
      {
       "vi": "Thảo luận được: độ lớn lực cản phụ thuộc hình dạng vật và tốc độ chuyển động.",
       "en": "Discuss how drag depends on the shape of the object and its speed."
      },
      {
       "vi": "Nêu được khái niệm lực nâng của chất lưu tác dụng lên vật chuyển động.",
       "en": "State what lift is: a force from a fluid on a moving object."
      },
      {
       "vi": "Phân biệt được lực đẩy Ác-si-mét (do chênh lệch áp suất tĩnh) và lực nâng do chất lưu tác dụng lên vật đang chuyển động.",
       "en": "Tell the difference between the Archimedes upthrust (from a static pressure difference) and the lift on a moving object."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: lấy ví dụ (chim bay, máy bay, tàu ngầm) và vẽ vectơ lực cản, lực nâng; giải thích vì sao dạng khí động học (giọt nước) giảm lực cản; làm thí nghiệm rơi các vật hình dạng khác nhau; giải thích vì sao máy bay bay được; giải bài tập đơn giản.",
      "en": "**Skills**: give examples (birds, planes, submarines) and draw drag and lift vectors; explain why an aerodynamic (teardrop) shape reduces drag; do an experiment with falling objects of different shapes; explain how a plane flies; solve simple problems."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú với hàng không, hàng hải; tỉ mỉ khi quan sát, vẽ sơ đồ lực; ý thức bảo vệ môi trường – giảm lực cản giúp tiết kiệm nhiên liệu, giảm phát thải khí nhà kính.",
      "en": "**Attitudes**: enjoy topics about planes and ships; be careful when observing and drawing force diagrams; care for the environment – less drag saves fuel and cuts greenhouse gas emissions."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn two forces from fluids: drag and lift.",
     "Chúng ta học hai lực do chất lưu tác dụng: lực cản và lực nâng."
    ]
   ],
   "hoiGV": [
    [
     "What is a fluid? Give two examples.",
     "Chất lưu là gì? Cho hai ví dụ.",
     "A liquid or a gas – water, air (chất lỏng hoặc chất khí)."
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
     "fluid",
     "/ˈfluːɪd/",
     "chất lưu"
    ],
    [
     "aerodynamic",
     "/ˌeərəʊdaɪˈnæmɪk/",
     "khí động học"
    ],
    [
     "upthrust",
     "/ˈʌpθrʌst/",
     "lực đẩy Ác-si-mét"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý."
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
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng phần mềm mô phỏng dòng chảy để tự rút ra vì sao hình giọt nước giảm lực cản không khí.",
         "en": "Use flow-simulation software to find out for yourself why a teardrop shape reduces air drag."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Hợp tác trực tuyến thiết kế dự án STEM nhỏ: mô hình máy bay hoặc tàu ngầm (lực nâng, lực đẩy Ác-si-mét).",
         "en": "Work together online on a small STEM project: a model plane or submarine (lift, upthrust)."
        }
       ],
       [
        {
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc tư liệu đa phương tiện về lực nâng khi máy bay cất cánh hoặc lực cản lên vận động viên đua xe.",
         "en": "Search for and filter media about lift at take-off or drag on racing cyclists."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Vai trò của AI trong thiết kế tối ưu khí động học, tiết kiệm năng lượng, phát triển bền vững.",
         "en": "How AI helps optimise aerodynamic design, save energy and support sustainable development."
        }
       ],
       [
        {
         "vi": "NLd · NLa",
         "en": "NLd · NLa"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số hình dạng trong phần mềm mô phỏng (CFD) có AI để giảm cản, tăng nâng; phân tích vai trò AI trong thiết kế phương tiện xanh (máy bay, ô tô điện).",
         "en": "Test and adjust shape settings in AI-assisted simulation (CFD) software to reduce drag and increase lift; analyse how AI helps design green vehicles (planes, electric cars)."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today we use simulations, online teamwork and AI.",
     "Hôm nay ta dùng mô phỏng, làm việc nhóm trực tuyến và AI."
    ],
    [
     "Engineers use the same tools to design cars and planes.",
     "Kĩ sư cũng dùng những công cụ này để thiết kế ô tô và máy bay."
    ]
   ],
   "lenh": [
    [
     "Look at the table. Which tool have you used before?",
     "Nhìn bảng. Em đã từng dùng công cụ nào?"
    ]
   ],
   "hoiGV": [
    [
     "Why do electric cars have smooth, rounded shapes?",
     "Vì sao ô tô điện thường có dáng tròn trịa, trơn láng?",
     "To reduce air drag and travel further on one charge (giảm lực cản, đi xa hơn)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "CFD",
     "/ˌsiː ef ˈdiː/",
     "mô phỏng động lực học chất lưu bằng máy tính"
    ],
    [
     "sustainable",
     "/səˈsteɪnəbl/",
     "bền vững"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (5.3.NC1a, 2.4.NC1a, 1.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLd, NLa). Thực hiện ở slide 10 (mô phỏng PhET), slide 11 (mô phỏng dòng chảy), slide 22 (dự án STEM, tìm tư liệu) và slide 23 (AI). CFD = Computational Fluid Dynamics."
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
        "drag force",
        "lực cản",
        "Air resistance is a common example of a drag force."
       ],
       [
        "lift force",
        "lực nâng",
        "The wings of an aircraft generate a lift force that supports its weight in the air."
       ],
       [
        "fluid",
        "chất lưu",
        "Air and water are examples of fluids."
       ],
       [
        "air resistance",
        "lực cản không khí",
        "Air resistance acts on a falling object in the direction opposite to its motion."
       ],
       [
        "buoyant force / upthrust",
        "lực đẩy (lực đẩy Archimedes)",
        "The buoyant force acting on a submerged object equals the weight of the fluid that the object displaces."
       ],
       [
        "terminal velocity",
        "vận tốc giới hạn",
        "A skydiver reaches terminal velocity once the drag force acting on them is equal to their weight."
       ],
       [
        "submerged",
        "chìm trong chất lưu",
        "A fully submerged object displaces a volume of fluid equal to its own volume."
       ],
       [
        "density",
        "khối lượng riêng",
        "The density of water is approximately 1000 kg per cubic metre."
       ],
       [
        "parachute",
        "dù",
        "Opening a parachute greatly increases the drag force, which slows a skydiver's fall."
       ],
       [
        "hover",
        "bay treo, lơ lửng",
        "A helicopter can hover in one place when its lift force exactly balances its weight."
       ],
       [
        "cross-sectional area",
        "diện tích mặt cắt",
        "A larger cross-sectional area generally results in a greater drag force."
       ],
       [
        "streamlined shape",
        "hình dạng khí động học",
        "Giving an object a streamlined shape reduces the drag force acting on it as it moves through a fluid."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Lực cản ngược chiều với chuyển động của vật.”",
       "en": "Useful language: “The drag force acts opposite to the direction of motion.”"
      },
      {
       "vi": "Mẫu câu: “Vật đạt vận tốc giới hạn khi lực cản bằng trọng lượng của nó.”",
       "en": "Useful language: “The object reaches terminal velocity when the drag force equals its weight.”"
      },
      {
       "vi": "Mẫu câu: “Lực nâng tác dụng lên cánh cân bằng với trọng lượng của máy bay.”",
       "en": "Useful language: “The lift force on the wings balances the weight of the plane.”"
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
     "Listen and repeat: fluid, buoyant force, terminal velocity, streamlined shape.",
     "Nghe và nhắc lại: fluid, buoyant force, terminal velocity, streamlined shape."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “chất lưu”?",
     "Từ nào có nghĩa là “chất lưu”?",
     "Fluid."
    ],
    [
     "Give two examples of fluids.",
     "Kể hai ví dụ về chất lưu.",
     "Air and water (không khí và nước)."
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
     "fluid",
     "/ˈfluːɪd/",
     "chất lưu"
    ],
    [
     "buoyant",
     "/ˈbɔɪənt/",
     "(làm) nổi"
    ],
    [
     "terminal velocity",
     "/ˈtɜːmɪnl vəˈlɒsəti/",
     "vận tốc giới hạn"
    ],
    [
     "streamlined",
     "/ˈstriːmlaɪnd/",
     "(có dạng) khí động học, thuôn"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (fluid, buoyant, terminal velocity); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 20: drag, lift, fluid, terminal velocity, parachute, upthrust, streamlined shape). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Trong bài “dạng thuôn” và “hình dạng khí động học” cùng chỉ streamlined shape; “lực đẩy Ác-si-mét” (Phụ lục) và “lực đẩy Archimedes” (SGK) là một. Từ khoá lấy đúng bảng từ vựng Lesson 14 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao hai ô tô giống động cơ lại tốn xăng khác nhau?",
    "en": "Period 1 · Activity 1. Warm-up: why do two cars with the same engine use different amounts of fuel?"
   },
   "tieu": {
    "vi": "Tờ giấy nào chạm đất trước?",
    "en": "Which sheet of paper lands first?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Lấy hai tờ giấy giống hệt nhau (cùng khối lượng). Vo tròn một tờ, để phẳng tờ kia. Thả cùng lúc từ cùng một độ cao.",
      "en": "Take two identical sheets of paper (same mass). Crumple one into a ball and keep the other flat. Drop them at the same time from the same height."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kết quả nào xảy ra?",
       "en": "What happens?"
      },
      "chon": [
       {
        "vi": "Tờ vo tròn chạm đất trước",
        "en": "The crumpled ball lands first"
       },
       {
        "vi": "Tờ phẳng chạm đất trước",
        "en": "The flat sheet lands first"
       },
       {
        "vi": "Hai tờ chạm đất cùng lúc",
        "en": "They land at the same time"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Cùng trọng lượng nhưng tờ phẳng có mặt cản rộng nên chịu lực cản của không khí lớn hơn, rơi chậm hơn.",
       "en": "Same weight, but the flat sheet has a wide frontal area, so the air resistance is bigger and it falls more slowly."
      }
     }
    },
    {
     "p": {
      "vi": "Vậy không khí đã tác dụng lực gì lên tờ giấy? Lực đó phụ thuộc vào gì?",
      "en": "So what force does the air put on the paper? What does it depend on?"
     }
    }
   ],
   "giang": [
    [
     "Both sheets have the same mass and the same weight.",
     "Hai tờ giấy có cùng khối lượng và cùng trọng lượng."
    ],
    [
     "But the flat one falls slowly. The air pushes back on it.",
     "Nhưng tờ phẳng rơi chậm. Không khí cản lại nó."
    ]
   ],
   "hoiGV": [
    [
     "If there were no air, which would land first?",
     "Nếu không có không khí, tờ nào chạm đất trước?",
     "They would land together – free fall (cùng lúc, rơi tự do)."
    ]
   ],
   "lenh": [
    [
     "Stand up and drop them on my signal: three, two, one, go!",
     "Đứng lên, thả theo hiệu lệnh: ba, hai, một, thả!"
    ]
   ],
   "tu": [
    [
     "crumple",
     "/ˈkrʌmpl/",
     "vo tròn, vò nhàu"
    ],
    [
     "sheet of paper",
     "/ʃiːt əv ˈpeɪpə(r)/",
     "tờ giấy"
    ],
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "lực cản của không khí"
    ]
   ],
   "meo": "Liên hệ Bài 10 (rơi tự do): trong chân không mọi vật rơi như nhau; trong không khí, hình dạng quyết định. Câu hỏi cuối dẫn vào mục I. Rà soát theo tài liệu tập huấn (13/12/2026): giảm khởi động từ 4 còn 3 phút, slide Năng lực số và AI từ 2 còn 1 phút và slide Vận dụng giảm – tăng lực cản (slide 12) từ 4 còn 3 phút để dành 4 phút cho slide từ vựng (slide 4); tiết 1 thành 45 phút (trước 44) – chỉ thả một lần, hỏi nhanh rồi chuyển ý."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "I. Lực cản của chất lưu",
    "en": "I. Drag in a fluid"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Chất lỏng và chất khí gọi chung là **chất lưu**.",
          "en": "Liquids and gases are called **fluids**."
         },
         {
          "vi": "Mọi vật chuyển động trong chất lưu luôn chịu **lực cản** F⃗_c của chất lưu: có tác dụng tương tự lực ma sát, làm chuyển động của vật chậm lại.",
          "en": "Every object moving through a fluid feels a **drag force** F⃗_c. It acts like friction and slows the object down."
         },
         {
          "vi": "F⃗_c ngược chiều chuyển động của vật so với chất lưu.",
          "en": "F⃗_c is opposite to the motion of the object relative to the fluid."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai19/luc-can-vecto.svg",
        "w": 800,
        "h": 380,
        "alt": "Ô tô chạy sang phải chịu lực cản hướng sang trái; viên bi rơi trong nước chịu lực cản hướng lên, trọng lực hướng xuống",
        "chu": {
         "vi": "Lực cản luôn ngược chiều vận tốc của vật so với chất lưu.",
         "en": "Drag always points opposite to the object's velocity relative to the fluid."
        }
       }
      ]
     ]
    },
    {
     "ds": [
      {
       "vi": "Tên lửa, máy bay bay trong không khí; người đi xe đạp; người nhảy dù; tàu thuỷ chạy trên nước; người bơi.",
       "en": "Rockets and planes flying through air; a cyclist; a skydiver; a ship in water; a swimmer."
      },
      {
       "vi": "Cùng tốc độ, lực cản của nước lớn hơn nhiều lực cản của không khí (đi bộ dưới nước rất khó).",
       "en": "At the same speed, water drag is much bigger than air drag (walking in water is hard)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một người đạp xe về phía bắc, trời lặng gió. Lực cản của không khí lên người có hướng",
       "en": "A cyclist rides north on a calm day. The air drag on the cyclist points"
      },
      "chon": [
       {
        "vi": "về phía nam",
        "en": "south"
       },
       {
        "vi": "về phía bắc",
        "en": "north"
       },
       {
        "vi": "thẳng đứng lên trên",
        "en": "straight up"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực cản ngược chiều chuyển động so với không khí.",
       "en": "Drag is opposite to the motion relative to the air."
      }
     }
    }
   ],
   "giang": [
    [
     "Water and air are both fluids. They can flow.",
     "Nước và không khí đều là chất lưu. Chúng có thể chảy."
    ],
    [
     "When you move through a fluid, it pushes against you. That is drag.",
     "Khi em chuyển động trong chất lưu, nó cản lại em. Đó là lực cản."
    ]
   ],
   "hoiGV": [
    [
     "Why is it hard to run in a swimming pool?",
     "Vì sao chạy trong bể bơi rất khó?",
     "Water drag is much bigger than air drag (lực cản của nước lớn)."
    ],
    [
     "Is drag always harmful?",
     "Lực cản lúc nào cũng có hại sao?",
     "No – a parachute uses drag to land safely (dù dùng lực cản để tiếp đất an toàn)."
    ]
   ],
   "lenh": [
    [
     "Draw a car moving to the right and show the drag force.",
     "Vẽ ô tô chạy sang phải và biểu diễn lực cản."
    ],
    [
     "Now draw a ball falling in water. Which way does the drag point?",
     "Giờ vẽ viên bi rơi trong nước. Lực cản hướng nào?"
    ]
   ],
   "tu": [
    [
     "drag",
     "/dræɡ/",
     "lực cản"
    ],
    [
     "fluid",
     "/ˈfluːɪd/",
     "chất lưu"
    ],
    [
     "rocket",
     "/ˈrɒkɪt/",
     "tên lửa"
    ],
    [
     "skydiver",
     "/ˈskaɪdaɪvə(r)/",
     "người nhảy dù"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint tham khảo, mục “01 Lực cản của chất lưu” (tác dụng tương tự ma sát; ví dụ tên lửa, xe đạp, nhảy dù, tàu thuỷ) và SGK. Yêu cầu học sinh biểu diễn vectơ lực cản (yêu cầu năng lực Phụ lục I); hình luc-can-vecto.svg (tự vẽ, rà soát 13/12/2026) làm mẫu: ô tô trong không khí và viên bi rơi trong nước (chưa vẽ lực đẩy Archimedes cho gọn). Câu “Mọi vật chuyển động trong chất lưu luôn chịu tác dụng bởi lực cản của chất lưu” theo SGK."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "Lực cản phụ thuộc hình dạng của vật",
    "en": "Drag depends on the shape"
   },
   "khoi": [
    {
     "hinh": "vl10-bai19/hinh-dang-luc-can.svg",
     "w": 800,
     "h": 400,
     "alt": "So sánh lực cản của tấm phẳng, hình cầu và giọt nước cùng diện tích mặt cản: khoảng 100%, 40%, 4%",
     "chu": {
      "vi": "Cùng diện tích mặt cản, cùng tốc độ: vật càng thuôn, lực cản càng nhỏ.",
      "en": "Same frontal area, same speed: the more streamlined, the smaller the drag."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai ô tô cùng khối lượng, cùng tốc độ: ô tô A có dáng thuôn, mũi xe vát; ô tô B có dáng hộp vuông. Ô tô nào chịu lực cản của không khí nhỏ hơn?",
       "en": "Two cars have the same mass and speed: car A is streamlined with a sloping front; car B is box-shaped. Which car has less air drag?"
      },
      "chon": [
       {
        "vi": "Ô tô A",
        "en": "Car A"
       },
       {
        "vi": "Ô tô B",
        "en": "Car B"
       },
       {
        "vi": "Bằng nhau",
        "en": "The same"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hình dạng càng thuôn thì lực cản càng nhỏ.",
       "en": "The more streamlined the shape, the smaller the drag."
      }
     }
    }
   ],
   "giang": [
    [
     "A flat plate stops the air. A teardrop lets the air flow round it smoothly.",
     "Tấm phẳng chặn dòng khí. Giọt nước để dòng khí chảy êm quanh nó."
    ],
    [
     "That is why fast vehicles have streamlined shapes.",
     "Vì vậy các phương tiện chạy nhanh có dáng thuôn."
    ]
   ],
   "hoiGV": [
    [
     "Name three animals with streamlined bodies.",
     "Kể ba loài vật có thân hình thuôn.",
     "Fish, dolphins, birds, penguins (cá, cá heo, chim, chim cánh cụt)."
    ]
   ],
   "lenh": [
    [
     "Look at the bars. Compare the sphere with the teardrop.",
     "Nhìn các cột. So sánh hình cầu với giọt nước."
    ]
   ],
   "tu": [
    [
     "streamlined",
     "/ˈstriːmlaɪnd/",
     "có dạng thuôn"
    ],
    [
     "teardrop",
     "/ˈtɪədrɒp/",
     "giọt nước"
    ],
    [
     "frontal area",
     "/ˈfrʌntl ˈeəriə/",
     "diện tích mặt cản"
    ]
   ],
   "meo": "Câu hỏi theo PowerPoint tham khảo, “Câu 1: ô tô nào chịu lực cản nhỏ hơn” (hình hai ô tô của PowerPoint không đọc được → mô tả bằng lời; đáp án ô tô A, dáng thuôn). Hình tự vẽ; tỉ lệ 100% : 40% : 4% là số gần đúng (hệ số cản ≈ 1,2 : 0,47 : 0,04)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "Lực cản phụ thuộc tốc độ · Vận tốc giới hạn",
    "en": "Drag depends on speed · Terminal velocity"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai19/van-toc-gioi-han.svg",
        "w": 560,
        "h": 420,
        "alt": "Đồ thị tốc độ của người nhảy dù tăng chậm dần tới vận tốc giới hạn 50 m/s; khi F_c = P vật rơi đều",
        "chu": {
         "vi": "Người nhảy dù chưa bung dù: v tăng chậm dần tới v_gh ≈ 50 m/s.",
         "en": "A skydiver before the parachute opens: v rises more and more slowly to a terminal velocity of about 50 m/s."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Vật chuyển động càng nhanh, lực cản càng lớn (ở tốc độ lớn, tốc độ gấp đôi thì lực cản của không khí tăng khoảng 4 lần).",
          "en": "The faster an object moves, the bigger the drag (at high speed, doubling the speed makes air drag about 4 times bigger)."
         },
         {
          "vi": "Vật rơi: lúc đầu F_c nhỏ, vật rơi nhanh dần; v tăng → F_c tăng → a = (P − F_c)/m giảm.",
          "en": "A falling object: at first F_c is small and it speeds up; as v grows, F_c grows, so a = (P − F_c)/m gets smaller."
         },
         {
          "vi": "Khi **F_c = P**: hợp lực bằng 0, vật rơi đều với **vận tốc giới hạn** v_gh.",
          "en": "When **F_c = P**: the net force is zero and the object falls at a constant **terminal velocity**."
         },
         {
          "vi": "Bung dù: mặt cản rất rộng → F_c lớn → người giảm tốc tới v_gh mới khoảng 5 m/s, tiếp đất an toàn.",
          "en": "The parachute opens: a huge frontal area → large drag → the skydiver slows to a new terminal velocity of about 5 m/s and lands safely."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The faster you go, the bigger the drag.",
     "Em đi càng nhanh, lực cản càng lớn."
    ],
    [
     "When drag equals weight, the skydiver stops speeding up.",
     "Khi lực cản bằng trọng lượng, người nhảy dù không tăng tốc nữa."
    ],
    [
     "This constant speed is called the terminal velocity.",
     "Tốc độ không đổi này gọi là vận tốc giới hạn."
    ]
   ],
   "hoiGV": [
    [
     "Put your hand out of a moving bus window. When do you feel a bigger push?",
     "Đưa tay ra cửa xe buýt đang chạy (khi an toàn). Lúc nào em thấy lực đẩy lớn hơn?",
     "When the bus goes faster (khi xe chạy nhanh hơn)."
    ],
    [
     "Why do raindrops not hurt us, even after falling a thousand metres?",
     "Vì sao hạt mưa rơi từ độ cao hàng nghìn mét mà không làm ta đau?",
     "Air drag limits their speed to a few metres per second (vận tốc giới hạn nhỏ)."
    ]
   ],
   "lenh": [
    [
     "Describe the graph in three steps.",
     "Mô tả đồ thị theo ba giai đoạn."
    ]
   ],
   "tu": [
    [
     "terminal velocity",
     "/ˈtɜːmɪnl vəˈlɒsəti/",
     "vận tốc giới hạn"
    ],
    [
     "parachute",
     "/ˈpærəʃuːt/",
     "dù"
    ],
    [
     "constant",
     "/ˈkɒnstənt/",
     "không đổi"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo (lực cản phụ thuộc tốc độ; ví dụ nhảy dù) và trang bài học. SGK dùng thuật ngữ “vận tốc giới hạn” (rà soát 13/12/2026 đổi từ “tốc độ giới hạn” cho khớp SGK). Hình vl10-bai19/van-toc-gioi-han.svg vẽ lại song ngữ từ hình chung của trang bài học (mô hình v = 50·tanh(0,2t), F_c = kv², g = 10 m/s²). Câu “tốc độ gấp đôi, lực cản khoảng gấp 4” đúng gần đúng cho vật chuyển động nhanh trong không khí (F_c ≈ kv²), nêu như “em có biết”. Không yêu cầu học sinh tính bằng công thức này nếu SGK không có."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "Thí nghiệm nhóm: Rơi các vật có hình dạng khác nhau",
    "en": "Group experiment: Objects of different shapes falling"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Dụng cụ: 4 tờ giấy A4 giống nhau, thước mét, đồng hồ bấm giây (trên điện thoại).",
          "en": "Equipment: 4 identical A4 sheets, a metre rule, a stopwatch (on a phone)."
         },
         {
          "vi": "Tạo 4 hình dạng: (1) tờ phẳng; (2) gấp làm 4; (3) vo tròn; (4) gấp thành hình nón.",
          "en": "Make 4 shapes: (1) a flat sheet; (2) folded into 4; (3) a crumpled ball; (4) a cone."
         },
         {
          "vi": "Thả từng vật từ độ cao 2 m (đứng trên sàn, giơ tay cao); đo thời gian rơi 3 lần, lấy trung bình.",
          "en": "Drop each one from 2 m (stand on the floor and raise your arm); time the fall 3 times and find the mean."
         },
         {
          "vi": "Có thể quay video chuyển động chậm bằng điện thoại để đọc thời gian chính xác hơn.",
          "en": "You can film in slow motion with a phone to read the time more accurately."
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
           "vi": "Hình dạng",
           "en": "Shape"
          },
          {
           "vi": "t₁ (s)",
           "en": "t₁ (s)"
          },
          {
           "vi": "t₂ (s)",
           "en": "t₂ (s)"
          },
          {
           "vi": "t₃ (s)",
           "en": "t₃ (s)"
          },
          {
           "vi": "t_TB (s)",
           "en": "mean t (s)"
          }
         ],
         "hang": [
          [
           {
            "vi": "(1) Phẳng",
            "en": "(1) Flat"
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
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           }
          ],
          [
           {
            "vi": "(2) Gấp làm 4",
            "en": "(2) Folded"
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
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           }
          ],
          [
           {
            "vi": "(3) Vo tròn",
            "en": "(3) Ball"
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
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           }
          ],
          [
           {
            "vi": "(4) Hình nón",
            "en": "(4) Cone"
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
            "vi": "…",
            "en": "…"
           },
           {
            "vi": "…",
            "en": "…"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "**Thảo luận:** Cùng khối lượng, vì sao thời gian rơi khác nhau? Sắp xếp các vật theo lực cản tăng dần. Hình dạng nào “khí động học” nhất?",
         "en": "**Discuss:** Same mass – why are the times different? Put the shapes in order of increasing drag. Which shape is the most aerodynamic?"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "All four objects have the same mass. Only the shape is different.",
     "Bốn vật có cùng khối lượng. Chỉ khác hình dạng."
    ],
    [
     "Measure carefully and write down every result honestly.",
     "Đo cẩn thận và ghi trung thực mọi kết quả."
    ]
   ],
   "hoiGV": [
    [
     "Why do we keep the mass the same?",
     "Vì sao phải giữ khối lượng như nhau?",
     "To change only one factor – the shape (chỉ thay đổi một yếu tố)."
    ],
    [
     "Which one falls slowest? Why?",
     "Vật nào rơi chậm nhất? Vì sao?",
     "Usually the flat sheet – the biggest frontal area, the biggest drag (tờ phẳng)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. One drops, one times, two record.",
     "Làm theo nhóm bốn. Một bạn thả, một bạn bấm giờ, hai bạn ghi."
    ]
   ],
   "tu": [
    [
     "stopwatch",
     "/ˈstɒpwɒtʃ/",
     "đồng hồ bấm giây"
    ],
    [
     "cone",
     "/kəʊn/",
     "hình nón"
    ],
    [
     "slow motion",
     "/sləʊ ˈməʊʃn/",
     "quay chậm"
    ]
   ],
   "meo": "Theo yêu cầu năng lực Phụ lục I: “thực hiện thí nghiệm hoặc thảo luận nhóm để khảo sát sự rơi của các vật có hình dạng khác nhau trong không khí”. Bảng để trống để học sinh điền số đo thật. Tờ phẳng có thể rơi chao đảo – đó cũng là một quan sát đáng thảo luận. Phương án khác: nặn đất nặn cùng khối lượng thành hình cầu, hình dẹt, giọt nước, thả trong ống nước cao. An toàn: không đứng lên bàn ghế."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "Kiểm chứng: lực cản phụ thuộc hình dạng – mô phỏng và video thật",
    "en": "Check it: drag depends on shape – a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lực cản của chất lưu (mô phỏng của Góc Lý Tin)",
          "en": "Drag in fluids (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-luc-can.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; glixerin, bi thép r = 5 mm cho Δt_AB ≈ 1,65 s",
         "ds": [
          {
           "vi": "Glixerin, bi thép. Đổi r = 3; 5; 8 mm, ghi Δt qua đoạn AB.",
           "en": "Glycerol, steel ball. Try r = 3, 5, 8 mm; record Δt through AB."
          },
          {
           "vi": "Giữ r = 5 mm, đổi sang bi nhôm.",
           "en": "Keep r = 5 mm and switch to aluminium."
          },
          {
           "vi": "Bi thép r = 5 mm trong nước và trong không khí.",
           "en": "A steel ball of r = 5 mm in water and in air."
          },
          {
           "vi": "Bật hiện lực: khi bi rơi đều, các lực quan hệ thế nào?",
           "en": "Show the forces: when the ball falls steadily, how do the forces compare?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Quả bóng bowling và lông vũ rơi trong không khí và trong chân không (BBC)",
          "en": "A bowling ball and feathers falling in air and in a vacuum (BBC)"
         },
         "yt": "E43-CfukEgs",
         "nguon": "YouTube – kênh BBC (Human Universe, Brian Cox), miễn phí",
         "dai": "~4 phút",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Brian Cox visits the world's biggest vacuum | Human Universe - BBC”, tác giả BBC",
         "ds": [
          {
           "vi": "Lần 1 (có không khí): lông vũ rơi chậm hơn nhiều so với quả bóng bowling. Vì sao?",
           "en": "Drop 1 (with air): the feathers fall much more slowly than the bowling ball. Why?"
          },
          {
           "vi": "Dự đoán trước khi xem lần 2 (hút hết không khí): vật nào chạm đất trước?",
           "en": "Predict before drop 2 (all the air pumped out): which lands first?"
          },
          {
           "vi": "Kết luận: chênh lệch thời gian rơi là do lực cản của không khí; không có chất lưu thì không có lực cản.",
           "en": "Conclusion: the difference comes from air drag; with no fluid there is no drag."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Quả bóng bowling và lông vũ rơi trong không khí và trong chân không (BBC)",
          "en": "Góc Lý Tin Real experiments: A bowling ball and feathers falling in air and in a vacuum (BBC)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/E43-CfukEgs",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video E43-CfukEgs có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check our ideas with a simulation and a real experiment.",
     "Cùng kiểm chứng ý tưởng của chúng ta bằng một mô phỏng và một thí nghiệm thật."
    ],
    [
     "First, turn air resistance on and off. Watch the range of the ball.",
     "Trước hết, bật và tắt lực cản không khí. Quan sát tầm xa của quả bóng."
    ],
    [
     "In the video, the scientists drop a bowling ball and some feathers in a huge vacuum chamber.",
     "Trong video, các nhà khoa học thả một quả bóng bowling và mấy chiếc lông vũ trong một buồng chân không khổng lồ."
    ],
    [
     "Without air, there is no drag, so they fall together.",
     "Không có không khí thì không có lực cản, nên chúng rơi cùng nhau."
    ]
   ],
   "hoiGV": [
    [
     "Why do the feathers fall slowly the first time?",
     "Vì sao lần đầu lông vũ rơi chậm?",
     "Air drag on the feathers is large compared with their weight (lực cản của không khí lớn so với trọng lượng của lông vũ)."
    ],
    [
     "In the vacuum, which one lands first?",
     "Trong chân không, vật nào chạm đất trước?",
     "They land at the same time – free fall (chạm đất cùng lúc – rơi tự do)."
    ],
    [
     "With air resistance on, is the range longer or shorter?",
     "Khi bật lực cản, tầm xa dài hơn hay ngắn hơn?",
     "Shorter (ngắn hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. I will play the second drop again.",
     "Quan sát kĩ. Thầy/cô sẽ chiếu lại lần thả thứ hai."
    ]
   ],
   "tu": [
    [
     "vacuum chamber",
     "/ˈvækjuːm ˌtʃeɪmbə(r)/",
     "buồng chân không"
    ],
    [
     "feather",
     "/ˈfeðə(r)/",
     "lông vũ"
    ],
    [
     "air resistance",
     "/eə rɪˈzɪstəns/",
     "lực cản của không khí"
    ],
    [
     "drag coefficient",
     "/dræɡ ˌkəʊɪˈfɪʃnt/",
     "hệ số cản"
    ],
    [
     "range",
     "/reɪndʒ/",
     "tầm xa"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để kiểm chứng lực cản phụ thuộc hình dạng và lực cản là nguyên nhân làm vật rơi chậm (Phụ lục I: khảo sát sự rơi của các vật hình dạng khác nhau; năng lực số 5.3.NC1a – dùng mô phỏng để tạo kiến thức mới). Cần mạng: bấm “▶ Mở ngay trên slide” (PhET và video đều nhúng được) hoặc “↗ Mở tab mới”. Video BBC bằng tiếng Anh, có thể chiếu đoạn hai lần thả (có không khí, rồi chân không) nếu thiếu giờ. Không có mạng: thầy/cô làm lại thí nghiệm tờ giấy phẳng – vo tròn (SGK, Hoạt động trang 77) và nhắc Bài 10 (ống Newton). Liên hệ Bài 10: trong chân không mọi vật rơi như nhau. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Mô phỏng dòng chảy: vì sao giọt nước cản ít?",
    "en": "Flow simulation: why does a teardrop have little drag?"
   },
   "khoi": [
    {
     "hinh": "vl10-bai19/dong-chay.svg",
     "w": 800,
     "h": 380,
     "alt": "Đường dòng quanh tấm phẳng tạo vùng xoáy rộng phía sau; quanh giọt nước dòng chảy êm và khép lại phía sau",
     "chu": {
      "vi": "Phía sau tấm phẳng là vùng xoáy rộng; phía sau giọt nước dòng khí khép lại êm.",
      "en": "Behind the flat plate there is a wide wake of eddies; behind the teardrop the air closes smoothly."
     }
    },
    {
     "ds": [
      {
       "vi": "Mở phần mềm/ứng dụng mô phỏng ống khí động do giáo viên chuẩn bị; đặt lần lượt tấm phẳng, hình cầu, giọt nước vào dòng khí. **[5.3.NC1a]**",
       "en": "Open the wind-tunnel simulation prepared by your teacher; put a flat plate, a sphere and a teardrop into the air flow one by one. **[5.3.NC1a]**"
      },
      {
       "vi": "Quan sát đường dòng, vùng xoáy; ghi lại lực cản mà phần mềm hiển thị; tự rút ra kết luận và chụp màn hình làm minh chứng.",
       "en": "Watch the streamlines and the eddies; note the drag shown by the software; draw your own conclusion and save a screenshot as evidence."
      },
      {
       "vi": "Kết luận: vùng xoáy phía sau vật càng rộng → lực cản càng lớn; dạng giọt nước giữ dòng chảy êm nên lực cản nhỏ.",
       "en": "Conclusion: the wider the wake behind an object, the bigger the drag; a teardrop keeps the flow smooth, so the drag is small."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the lines. They show how the air flows.",
     "Nhìn các đường. Chúng cho biết không khí chảy như thế nào."
    ],
    [
     "Behind the plate, the air swirls. Those eddies waste energy and cause drag.",
     "Phía sau tấm phẳng, không khí xoáy. Các xoáy đó làm hao năng lượng và gây lực cản."
    ]
   ],
   "hoiGV": [
    [
     "Why is the back of a teardrop long and pointed?",
     "Vì sao phần đuôi giọt nước dài và nhọn?",
     "So the air can close smoothly behind it without eddies (để dòng khí khép lại êm, không xoáy)."
    ]
   ],
   "lenh": [
    [
     "Change the shape and watch what happens to the eddies.",
     "Thay đổi hình dạng và quan sát các xoáy thay đổi thế nào."
    ]
   ],
   "tu": [
    [
     "streamline",
     "/ˈstriːmlaɪn/",
     "đường dòng"
    ],
    [
     "eddy",
     "/ˈedi/",
     "xoáy"
    ],
    [
     "wake",
     "/weɪk/",
     "vùng xoáy phía sau vật"
    ],
    [
     "wind tunnel",
     "/ˈwɪnd tʌnl/",
     "ống khí động"
    ]
   ],
   "meo": "Hoạt động năng lực số 5.3.NC1a (Phụ lục I/III). Hình là sơ đồ minh hoạ, không phải kết quả mô phỏng thật. Thầy/cô chọn phần mềm/ứng dụng mô phỏng dòng chảy phù hợp, kiểm tra trước trên máy của lớp. Không có máy tính: thổi máy sấy tóc (gió nhẹ) vào vật, đặt dải giấy mỏng hoặc sợi len phía sau để thấy vùng xoáy."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "Giảm lực cản – tăng lực cản trong đời sống",
    "en": "Reducing and increasing drag in real life"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Muốn giảm lực cản",
        "en": "To reduce drag"
       },
       {
        "vi": "Muốn tăng lực cản",
        "en": "To increase drag"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ô tô, tàu cao tốc, máy bay có dáng thuôn",
         "en": "Streamlined cars, fast trains, planes"
        },
        {
         "vi": "Dù rộng cho người nhảy dù",
         "en": "A wide parachute for a skydiver"
        }
       ],
       [
        {
         "vi": "Vận động viên đua xe đạp cúi rạp người, đội mũ hình giọt nước",
         "en": "Racing cyclists crouch low and wear teardrop helmets"
        },
        {
         "vi": "Dù hãm phanh phía sau máy bay, xe đua khi hạ cánh, về đích",
         "en": "Brake parachutes behind landing planes and drag-racing cars"
        }
       ],
       [
        {
         "vi": "Thân cá, chim có dạng thuôn",
         "en": "Fish and birds have streamlined bodies"
        },
        {
         "vi": "Chim xoè rộng cánh, đuôi khi sắp đậu",
         "en": "Birds spread their wings and tail to land"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Bảo vệ môi trường:** giảm lực cản → động cơ cần ít lực đẩy hơn → tiết kiệm nhiên liệu, giảm khí thải CO₂.",
      "en": "**Caring for the environment:** less drag → the engine needs less thrust → less fuel and less CO₂."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao trên đường cao tốc, xe chạy càng nhanh càng tốn nhiên liệu cho mỗi kilômét?",
       "en": "On a motorway, why does a car use more fuel per kilometre when it goes faster?"
      },
      "chon": [
       {
        "vi": "Lực cản của không khí tăng nhanh theo tốc độ",
        "en": "Air drag increases quickly with speed"
       },
       {
        "vi": "Trọng lượng xe tăng",
        "en": "The car's weight increases"
       },
       {
        "vi": "Ma sát nghỉ tăng",
        "en": "Static friction increases"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tốc độ lớn → lực cản lớn → động cơ phải tạo lực đẩy lớn hơn.",
       "en": "Higher speed → bigger drag → the engine must push harder."
      }
     }
    }
   ],
   "giang": [
    [
     "Engineers reduce drag to save fuel and protect the environment.",
     "Kĩ sư giảm lực cản để tiết kiệm nhiên liệu và bảo vệ môi trường."
    ],
    [
     "Sometimes we want more drag, like a parachute.",
     "Đôi khi ta cần lực cản lớn, như chiếc dù."
    ]
   ],
   "hoiGV": [
    [
     "How can you, as a cyclist, reduce drag?",
     "Là người đi xe đạp, em giảm lực cản bằng cách nào?",
     "Crouch low, wear tight clothes, ride behind others (cúi người, mặc đồ gọn, đi sau người khác)."
    ]
   ],
   "lenh": [
    [
     "Add one more example to each column.",
     "Thêm một ví dụ vào mỗi cột."
    ]
   ],
   "tu": [
    [
     "crouch",
     "/kraʊtʃ/",
     "cúi rạp người"
    ],
    [
     "helmet",
     "/ˈhelmɪt/",
     "mũ bảo hiểm"
    ],
    [
     "emission",
     "/iˈmɪʃn/",
     "khí thải, sự phát thải"
    ]
   ],
   "meo": "Theo yêu cầu Phụ lục I: “phân tích vai trò của hình dạng vật thể đối với lực cản không khí” và phẩm chất “ý thức bảo vệ môi trường”. Câu hỏi đường cao tốc: chỉ nói định tính. Rà soát theo tài liệu tập huấn (13/12/2026): giảm từ 4 còn 3 phút – mỗi bàn chỉ thêm một ví dụ (giảm hoặc tăng lực cản)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực cản của chất lưu",
    "en": "Period 1 · Activity 2.1. Drag in fluids"
   },
   "tieu": {
    "vi": "Bài tập: Vận tốc giới hạn của người nhảy dù",
    "en": "Problem: A skydiver's terminal velocity"
   },
   "khoi": [
    {
     "p": {
      "vi": "Người nhảy dù cùng dụng cụ có khối lượng 80 kg. Giả sử lực cản của không khí F_c = kv²; chưa bung dù k = 0,32 kg/m; đã bung dù k = 32 kg/m; g = 10 m/s². Tính vận tốc giới hạn trong hai trường hợp.",
      "en": "A skydiver and equipment have a mass of 80 kg. Assume the air drag is F_c = kv²; with the parachute closed k = 0.32 kg/m; open, k = 32 kg/m; g = 10 m/s². Find the terminal velocity in both cases."
     }
    },
    {
     "ds": [
      {
       "vi": "P = mg = 80 · 10 = 800 N. Vận tốc giới hạn: F_c = P ⇒ kv² = P ⇒ v_gh = √(P/k).",
       "en": "P = mg = 80 × 10 = 800 N. At terminal velocity: F_c = P, so kv² = P and v = √(P/k)."
      },
      {
       "vi": "Chưa bung dù: v_gh = √(800/0,32) = √2 500 = **50 m/s** (180 km/h).",
       "en": "Parachute closed: v = √(800/0.32) = √2500 = **50 m/s** (180 km/h)."
      },
      {
       "vi": "Đã bung dù: v_gh = √(800/32) = √25 = **5 m/s** – an toàn để tiếp đất.",
       "en": "Parachute open: v = √(800/32) = √25 = **5 m/s** – safe for landing."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Người nhảy dù đang rơi đều với vận tốc giới hạn. Hợp lực tác dụng lên người bằng",
       "en": "A skydiver is falling at terminal velocity. The net force on the skydiver is"
      },
      "chon": [
       {
        "vi": "0",
        "en": "0"
       },
       {
        "vi": "800 N, hướng xuống",
        "en": "800 N, downwards"
       },
       {
        "vi": "800 N, hướng lên",
        "en": "800 N, upwards"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Rơi đều: a = 0 nên hợp lực bằng 0 (F_c = P).",
       "en": "Constant speed: a = 0, so the net force is zero (F_c = P)."
      }
     }
    }
   ],
   "giang": [
    [
     "At terminal velocity, drag equals weight.",
     "Ở vận tốc giới hạn, lực cản bằng trọng lượng."
    ],
    [
     "A bigger k means a smaller terminal velocity.",
     "k càng lớn thì vận tốc giới hạn càng nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "The parachute makes k one hundred times bigger. How many times smaller is the terminal velocity?",
     "Dù làm k tăng 100 lần. Vận tốc giới hạn giảm bao nhiêu lần?",
     "10 times, because v = √(P/k) (10 lần)."
    ]
   ],
   "lenh": [
    [
     "Work with your partner. You have three minutes.",
     "Làm cùng bạn bên cạnh. Các em có ba phút."
    ]
   ],
   "tu": [
    [
     "assume",
     "/əˈsjuːm/",
     "giả sử"
    ],
    [
     "square root",
     "/ˌskweə ˈruːt/",
     "căn bậc hai"
    ]
   ],
   "meo": "Bài lấy từ trang bài học bai/vl10-b19 (Ví dụ 3), giả thiết F_c = kv² do đề cho. Đã tính lại: 800/0,32 = 2 500 → 50 m/s; 800/32 = 25 → 5 m/s. Câu trắc nghiệm dành cho cả lớp; phần tính dành cho học sinh khá. Kết thúc tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Lực nâng của chất lưu",
    "en": "Period 1 · Activity 2.2. Lift in fluids"
   },
   "tieu": {
    "vi": "II. Lực nâng của chất lưu",
    "en": "II. Lift from a fluid"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai19/canh-may-bay.svg",
        "w": 800,
        "h": 410,
        "alt": "Dòng khí qua cánh máy bay bị đẩy xuống, cánh chịu lực nâng hướng lên; máy bay bay ngang chịu bốn lực: lực nâng, trọng lực, lực đẩy, lực cản",
        "chu": {
         "vi": "Cánh đẩy dòng khí xuống, không khí đẩy cánh lên: lực nâng F_n.",
         "en": "The wing pushes the air down; the air pushes the wing up: the lift F_n."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Khi vật chuyển động trong chất lưu (nước hoặc không khí), ngoài lực cản, vật còn chịu tác dụng của **lực nâng** F⃗_n của chất lưu.",
          "en": "When an object moves through a fluid (water or air), besides drag, it also feels **lift** F⃗_n from the fluid."
         },
         {
          "vi": "Với cánh máy bay, cánh chim: lực nâng vuông góc với hướng chuyển động, hướng lên; lực cản ngược hướng chuyển động.",
          "en": "For a plane wing or a bird wing: lift is perpendicular to the motion and points up; drag is opposite to the motion."
         },
         {
          "vi": "Lực nâng phụ thuộc hình dạng, góc nghiêng của vật và tăng khi tốc độ tăng.",
          "en": "Lift depends on the shape and tilt of the object, and grows with speed."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "Chim vỗ cánh, lượn: cánh tạo lực nâng.",
          "en": "Birds flap and glide: their wings make lift."
         },
         {
          "vi": "Chuồn chuồn bay lượn không rơi nhờ lực nâng của không khí lên cánh.",
          "en": "A dragonfly hovers without falling thanks to the lift of the air on its wings."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A moving wing pushes the air down. The air pushes the wing up. That is lift.",
     "Cánh đang chuyển động đẩy không khí xuống. Không khí đẩy cánh lên. Đó là lực nâng."
    ],
    [
     "This is Newton's third law again.",
     "Đây lại là định luật III Newton."
    ]
   ],
   "hoiGV": [
    [
     "Why doesn't a dragonfly fall?",
     "Vì sao con chuồn chuồn không bị rơi?",
     "The air gives lift to its wings (lực nâng của không khí lên cánh)."
    ],
    [
     "Put your flat hand out of a car window and tilt it up a little. What do you feel?",
     "Đưa bàn tay phẳng ra cửa xe (khi an toàn) và nghiêng lên một chút. Em cảm thấy gì?",
     "The hand is pushed up – lift (tay bị đẩy lên)."
    ]
   ],
   "lenh": [
    [
     "Draw the four forces on a plane in level flight.",
     "Vẽ bốn lực tác dụng lên máy bay bay ngang."
    ]
   ],
   "tu": [
    [
     "lift",
     "/lɪft/",
     "lực nâng"
    ],
    [
     "wing",
     "/wɪŋ/",
     "cánh"
    ],
    [
     "dragonfly",
     "/ˈdræɡənflaɪ/",
     "chuồn chuồn"
    ],
    [
     "thrust",
     "/θrʌst/",
     "lực đẩy (của động cơ)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint tham khảo, mục “02 Lực nâng của chất lưu” và “Câu 2” (chuồn chuồn bay lượn không rơi do lực nâng của không khí). Định nghĩa theo SGK (“ngoài lực cản, vật còn chịu tác dụng của lực nâng”); SGK xếp lực đẩy Archimedes là trường hợp riêng của lực nâng khi vật đứng yên – xem slide 16–17. Giải thích lực nâng bằng định luật III (cánh đẩy khí xuống), tránh giải thích sai kiểu “không khí ở trên và dưới phải gặp nhau cùng lúc”. Hình tự vẽ."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Lực nâng của chất lưu",
    "en": "Period 1 · Activity 2.2. Lift in fluids"
   },
   "tieu": {
    "vi": "Vì sao máy bay bay được dù có lực cản?",
    "en": "How can a plane fly in spite of drag?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cánh máy bay: mặt trên cong hơn mặt dưới, hơi chếch lên so với hướng bay → làm dòng khí lệch xuống → lực nâng hướng lên.",
       "en": "A wing is more curved on top and tilted slightly up → it turns the air downwards → an upward lift."
      },
      {
       "vi": "Động cơ tạo **lực đẩy** để thắng lực cản; tốc độ đủ lớn thì lực nâng đủ lớn.",
       "en": "The engines make **thrust** to beat the drag; at a high enough speed, the lift is big enough."
      },
      {
       "vi": "Cất cánh: chạy đà trên đường băng đến khi **F_n > P**. Bay ngang đều: **F_n = P**, lực đẩy = lực cản.",
       "en": "Take-off: speed up along the runway until **F_n > P**. Level flight at constant speed: **F_n = P** and thrust = drag."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Máy bay khối lượng 500 tấn bay ngang ở độ cao ổn định với tốc độ không đổi; g = 10 m/s². Lực nâng tác dụng lên máy bay bằng",
       "en": "A 500-tonne plane flies level at a steady height and constant speed; g = 10 m/s². The lift on the plane is"
      },
      "chon": [
       {
        "vi": "5 · 10⁶ N",
        "en": "5 × 10⁶ N"
       },
       {
        "vi": "5 · 10³ N",
        "en": "5 × 10³ N"
       },
       {
        "vi": "5 · 10⁵ N",
        "en": "5 × 10⁵ N"
       },
       {
        "vi": "0",
        "en": "0"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bay ngang đều: F_n = P = mg = 5 · 10⁵ kg · 10 m/s² = 5 · 10⁶ N. (Lời giải SGK lấy g = 9,8 m/s²: F_n = 4,9 · 10⁶ N.)",
       "en": "Level flight: F_n = P = mg = 5 × 10⁵ kg × 10 m/s² = 5 × 10⁶ N. (With g = 9.8 m/s², as in the textbook answer: 4.9 × 10⁶ N.)"
      }
     }
    }
   ],
   "giang": [
    [
     "A plane needs speed to make enough lift. That is why it runs along the runway.",
     "Máy bay cần tốc độ để có đủ lực nâng. Vì vậy nó phải chạy đà trên đường băng."
    ],
    [
     "In level flight, lift balances weight and thrust balances drag.",
     "Khi bay ngang đều, lực nâng cân bằng trọng lực, lực đẩy cân bằng lực cản."
    ]
   ],
   "hoiGV": [
    [
     "Change 500 tonnes into kilograms.",
     "Đổi 500 tấn ra kilôgam.",
     "500 000 kg = 5 × 10⁵ kg."
    ],
    [
     "Why do planes take off into the wind?",
     "Vì sao máy bay thường cất cánh ngược chiều gió?",
     "The air flows faster over the wings, so there is more lift at a lower ground speed (tốc độ so với không khí lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Show me the answer on your mini-board.",
     "Giơ bảng con ghi đáp án."
    ]
   ],
   "tu": [
    [
     "take off",
     "/teɪk ɒf/",
     "cất cánh"
    ],
    [
     "runway",
     "/ˈrʌnweɪ/",
     "đường băng"
    ],
    [
     "level flight",
     "/ˈlevl flaɪt/",
     "bay ngang"
    ],
    [
     "tonne",
     "/tʌn/",
     "tấn"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, “Câu 4” (máy bay 500 tấn, bay ngang, g = 10 → F_n = 5 · 10⁶ N; đã tính lại). Đây là Câu hỏi 3 trang 79 SGK (Hình 19.6); lời giải tham khảo trên mạng (vietjack) lấy g = 9,8 → 4,9 · 10⁶ N – nếu học sinh dùng g = 9,8 vẫn đúng và yêu cầu Phụ lục I “giải thích nguyên lí giúp máy bay bay lên nhờ lực nâng dù phải chịu lực cản không khí”."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Lực nâng của chất lưu",
    "en": "Period 1 · Activity 2.2. Lift in fluids"
   },
   "tieu": {
    "vi": "Lực đẩy Ác-si-mét – khinh khí cầu, tàu thuyền, tàu ngầm",
    "en": "Archimedes upthrust – balloons, ships, submarines"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai19/noi-chim.svg",
        "w": 520,
        "h": 430,
        "alt": "Ba bình nước: vật chìm khi P lớn hơn F_A, lơ lửng khi P bằng F_A, nổi khi đã nổi P bằng F_A",
        "chu": {
         "vi": "So sánh P và F_A: chìm, lơ lửng, nổi.",
         "en": "Compare P and F_A: sinking, suspended, floating."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Vật trong chất lỏng (hoặc chất khí) chịu **lực đẩy Ác-si-mét**: thẳng đứng, hướng lên, **F_A = ρgV** (ρ: khối lượng riêng của chất lưu; V: thể tích phần chất lưu bị vật chiếm chỗ).",
          "en": "An object in a liquid (or a gas) feels the **Archimedes upthrust**: vertical, upwards, **F_A = ρgV** (ρ: density of the fluid; V: volume of fluid displaced)."
         },
         {
          "vi": "Nguyên nhân: áp suất chất lưu tăng theo độ sâu → mặt dưới bị ép mạnh hơn mặt trên.",
          "en": "Cause: fluid pressure grows with depth, so the bottom is pushed harder than the top."
         },
         {
          "vi": "SGK viết “lực đẩy Archimedes” và coi đó là trường hợp riêng của lực nâng khi vật đứng yên trong chất lưu.",
          "en": "The textbook treats the Archimedes upthrust as a special case of lift: the lift on an object at rest in a fluid."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "Khinh khí cầu lơ lửng: lực đẩy Ác-si-mét của không khí cân bằng trọng lực (F_A = P).",
          "en": "A hovering hot-air balloon: the upthrust of the air balances its weight (F_A = P)."
         },
         {
          "vi": "Tàu thuyền nổi: thân rỗng chiếm chỗ nhiều nước → F_A lớn.",
          "en": "Ships float: the hollow hull displaces a lot of water → large F_A."
         },
         {
          "vi": "Tàu ngầm: bơm nước vào/ra két dằn để thay đổi trọng lượng → lặn xuống/nổi lên.",
          "en": "Submarines: pump water into or out of ballast tanks to change their weight → dive or surface."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "You learnt the Archimedes upthrust in grade eight.",
     "Các em đã học lực đẩy Ác-si-mét ở lớp 8."
    ],
    [
     "It comes from the pressure difference between the bottom and the top.",
     "Nó do chênh lệch áp suất giữa mặt dưới và mặt trên."
    ]
   ],
   "hoiGV": [
    [
     "Draw the forces on a hot-air balloon that hovers.",
     "Vẽ các lực tác dụng lên khí cầu đang lơ lửng.",
     "Weight down, upthrust up, the same length (P xuống, F_A lên, dài bằng nhau)."
    ],
    [
     "How does a fish go up and down in water?",
     "Cá bơi lên, lặn xuống bằng cách nào?",
     "It changes the volume of its swim bladder (thay đổi thể tích bong bóng)."
    ]
   ],
   "lenh": [
    [
     "Write the formula and the meaning of each letter.",
     "Viết công thức và ý nghĩa từng đại lượng."
    ]
   ],
   "tu": [
    [
     "upthrust",
     "/ˈʌpθrʌst/",
     "lực đẩy Ác-si-mét (buoyant force)"
    ],
    [
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "hot-air balloon",
     "/ˌhɒt ˈeə bəluːn/",
     "khinh khí cầu"
    ],
    [
     "submarine",
     "/ˌsʌbməˈriːn/",
     "tàu ngầm"
    ],
    [
     "ballast tank",
     "/ˈbæləst tæŋk/",
     "két dằn"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, mục “02 Lực nâng” (khinh khí cầu lơ lửng, tàu thuyền nổi nhờ lực đẩy Archimedes) và “Câu 3” (biểu diễn lực tác dụng lên khí cầu lơ lửng). Hình vl10-bai19/noi-chim.svg: vẽ lại song ngữ từ hình chung của trang bài học (rà soát 13/12/2026). Phụ lục viết “Ác-si-mét”, SGK viết “Archimedes” – hai cách viết cùng một lực. Nhắc lại kiến thức KHTN 8, không đi sâu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Lực nâng của chất lưu",
    "en": "Period 1 · Activity 2.2. Lift in fluids"
   },
   "tieu": {
    "vi": "Phân biệt lực đẩy Ác-si-mét và lực nâng động lực học",
    "en": "Upthrust or dynamic lift?"
   },
   "khoi": [
    {
     "hinh": "vl10-bai19/ac-si-met-va-luc-nang.svg",
     "w": 800,
     "h": 410,
     "alt": "Bên trái: vật trong nước chịu áp lực ở mặt dưới lớn hơn mặt trên nên có lực đẩy Ác-si-mét kể cả khi đứng yên. Bên phải: cánh chuyển động trong không khí chịu lực nâng",
     "chu": {
      "vi": "Lực đẩy Ác-si-mét có cả khi vật đứng yên; lực nâng chỉ có khi vật chuyển động so với chất lưu.",
      "en": "Upthrust acts even at rest; lift acts only when the object moves relative to the fluid."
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
        "vi": "Lực đẩy Ác-si-mét",
        "en": "Archimedes upthrust"
       },
       {
        "vi": "Lực nâng (động lực học)",
        "en": "Dynamic lift"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nguyên nhân",
         "en": "Cause"
        },
        {
         "vi": "Chênh lệch áp suất tĩnh theo độ sâu",
         "en": "Static pressure difference with depth"
        },
        {
         "vi": "Chất lưu chảy qua vật đang chuyển động",
         "en": "Fluid flowing past a moving object"
        }
       ],
       [
        {
         "vi": "Khi vật đứng yên?",
         "en": "At rest?"
        },
        {
         "vi": "Có",
         "en": "Yes"
        },
        {
         "vi": "Không",
         "en": "No"
        }
       ],
       [
        {
         "vi": "Phụ thuộc",
         "en": "Depends on"
        },
        {
         "vi": "ρ, V phần chìm",
         "en": "ρ and the volume displaced"
        },
        {
         "vi": "Tốc độ, hình dạng, góc nghiêng",
         "en": "Speed, shape, tilt"
        }
       ],
       [
        {
         "vi": "Ví dụ",
         "en": "Examples"
        },
        {
         "vi": "Khinh khí cầu, tàu thuỷ, tàu ngầm lặn/nổi",
         "en": "Balloons, ships, a submarine diving or surfacing"
        },
        {
         "vi": "Máy bay, chim, bánh lái độ sâu của tàu ngầm khi đang chạy",
         "en": "Planes, birds, a submarine's diving planes while moving"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Upthrust is there even if nothing moves. Lift needs motion.",
     "Lực đẩy Ác-si-mét có cả khi không có gì chuyển động. Lực nâng cần chuyển động."
    ],
    [
     "A submarine uses both: upthrust to dive or surface, and lift from its diving planes when it moves.",
     "Tàu ngầm dùng cả hai: lực đẩy Ác-si-mét để lặn, nổi và lực nâng từ bánh lái độ sâu khi đang chạy."
    ]
   ],
   "hoiGV": [
    [
     "A plane is parked on the runway. Is there lift on it? Is there upthrust?",
     "Máy bay đỗ trên đường băng. Có lực nâng không? Có lực đẩy Ác-si-mét không?",
     "No lift; a very small upthrust from the air (không có lực nâng; lực đẩy Ác-si-mét của không khí rất nhỏ)."
    ],
    [
     "Why can a hot-air balloon stay up without moving, but a plane cannot?",
     "Vì sao khí cầu đứng yên vẫn lơ lửng còn máy bay thì không?",
     "The balloon uses upthrust; the plane needs lift, which needs speed (khí cầu dùng lực đẩy Ác-si-mét; máy bay cần lực nâng, mà lực nâng cần tốc độ)."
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
     "static pressure",
     "/ˈstætɪk ˈpreʃə(r)/",
     "áp suất tĩnh"
    ],
    [
     "dynamic",
     "/daɪˈnæmɪk/",
     "động lực học, khi chuyển động"
    ],
    [
     "diving plane",
     "/ˈdaɪvɪŋ pleɪn/",
     "bánh lái độ sâu (tàu ngầm)"
    ]
   ],
   "meo": "Đúng yêu cầu Phụ lục I: “phân biệt lực đẩy Ác-si-mét (do chênh lệch áp suất tĩnh) và lực nâng do chất lưu tác dụng lên vật đang chuyển động”, ví dụ chim bay, máy bay, tàu ngầm. Hình tự vẽ (sơ đồ minh hoạ)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Lực nâng của chất lưu",
    "en": "Period 1 · Activity 2.2. Lift in fluids"
   },
   "tieu": {
    "vi": "Bài tập: Khối sắt treo vào lực kế nhúng trong nước",
    "en": "Problem: An iron block on a force meter in water"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khối sắt thể tích 200 cm³ treo vào lực kế. ρ_sắt = 7 800 kg/m³; ρ_nước = 1 000 kg/m³; g = 10 m/s². a) Số chỉ lực kế khi khối sắt ở ngoài không khí? b) Lực đẩy Ác-si-mét và số chỉ lực kế khi khối sắt nhúng chìm hoàn toàn trong nước?",
      "en": "An iron block of volume 200 cm³ hangs on a force meter. Density of iron 7800 kg/m³; water 1000 kg/m³; g = 10 m/s². a) What does the meter read in air? b) Find the upthrust and the reading when the block is fully under water."
     }
    },
    {
     "ds": [
      {
       "vi": "V = 200 cm³ = 2 · 10⁻⁴ m³.",
       "en": "V = 200 cm³ = 2 × 10⁻⁴ m³."
      },
      {
       "vi": "a) P = ρ_sắt·g·V = 7 800 · 10 · 2 · 10⁻⁴ = **15,6 N**.",
       "en": "a) P = 7800 × 10 × 2 × 10⁻⁴ = **15.6 N**."
      },
      {
       "vi": "b) F_A = ρ_nước·g·V = 1 000 · 10 · 2 · 10⁻⁴ = **2 N**; số chỉ lực kế: 15,6 − 2 = **13,6 N**.",
       "en": "b) F_A = 1000 × 10 × 2 × 10⁻⁴ = **2 N**; the reading: 15.6 − 2 = **13.6 N**."
      }
     ]
    }
   ],
   "giang": [
    [
     "First change cubic centimetres into cubic metres.",
     "Trước hết đổi xăng-ti-mét khối ra mét khối."
    ],
    [
     "The upthrust makes the reading smaller.",
     "Lực đẩy Ác-si-mét làm số chỉ lực kế giảm."
    ]
   ],
   "hoiGV": [
    [
     "Does the upthrust depend on the density of iron?",
     "Lực đẩy Ác-si-mét có phụ thuộc khối lượng riêng của sắt không?",
     "No – only on the water's density and the volume (không, chỉ phụ thuộc ρ nước và V)."
    ]
   ],
   "lenh": [
    [
     "Solve it in your notebook. Two minutes.",
     "Giải vào vở. Hai phút."
    ]
   ],
   "tu": [
    [
     "cubic metre",
     "/ˌkjuːbɪk ˈmiːtə(r)/",
     "mét khối"
    ],
    [
     "fully under water",
     "/ˈfʊli ˌʌndə ˈwɔːtə(r)/",
     "chìm hoàn toàn"
    ]
   ],
   "meo": "Bài lấy từ trang bài học bai/vl10-b19 (Ví dụ 1). Đã tính lại: 7 800 · 10 · 0,0002 = 15,6 N; 1 000 · 10 · 0,0002 = 2 N; 13,6 N."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
         "vi": "Lực cản của chất lưu KHÔNG phụ thuộc vào",
         "en": "Fluid drag does NOT depend on"
        },
        "chon": [
         "hình dạng vật / the shape",
         "tốc độ / the speed",
         "màu sắc của vật / the colour",
         "loại chất lưu / the type of fluid"
        ],
        "dung": 2,
        "dap": {
         "vi": "Lực cản phụ thuộc hình dạng, tốc độ, chất lưu; không phụ thuộc màu sắc.",
         "en": "Drag depends on shape, speed and the fluid, not on colour."
        }
       },
       {
        "cau": {
         "vi": "Máy bay bay ngang đều, lực đẩy của động cơ là 2 · 10⁵ N. Lực cản của không khí bằng bao nhiêu?",
         "en": "A plane flies level at constant speed with an engine thrust of 2 × 10⁵ N. What is the air drag?"
        },
        "dap": {
         "vi": "2 · 10⁵ N (chuyển động thẳng đều: lực đẩy cân bằng lực cản).",
         "en": "2 × 10⁵ N (constant velocity: thrust balances drag)."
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
         "vi": "Lực nào giúp khinh khí cầu lơ lửng trong không khí?",
         "en": "Which force keeps a hot-air balloon hovering?"
        },
        "chon": [
         "Lực đẩy Ác-si-mét / Upthrust",
         "Lực nâng động lực học / Dynamic lift",
         "Lực ma sát / Friction",
         "Lực căng / Tension"
        ],
        "dung": 0,
        "dap": {
         "vi": "Lực đẩy Ác-si-mét của không khí cân bằng trọng lực.",
         "en": "The upthrust of the air balances the weight."
        }
       },
       {
        "cau": {
         "vi": "Vì sao máy bay phải chạy đà trên đường băng trước khi cất cánh?",
         "en": "Why must a plane speed up along the runway before take-off?"
        },
        "dap": {
         "vi": "Lực nâng tăng theo tốc độ; chỉ khi tốc độ đủ lớn thì F_n > P.",
         "en": "Lift grows with speed; only at a high enough speed is F_n > P."
        }
       },
       {
        "cau": {
         "vi": "Nêu một điểm khác nhau giữa lực cản và lực nâng.",
         "en": "Give one difference between drag and lift."
        },
        "dap": {
         "vi": "Lực cản ngược hướng chuyển động, cản trở chuyển động; lực nâng có thành phần hướng lên, giúp vật bay/nổi khi chuyển động trong chất lưu.",
         "en": "Drag is opposite to the motion and slows it; lift has an upward part that helps the object fly or stay up as it moves through the fluid."
        }
       },
       {
        "cau": {
         "vi": "Vật thể tích 0,5 dm³ chìm hoàn toàn trong nước (ρ = 1 000 kg/m³, g = 10 m/s²). Lực đẩy Ác-si-mét bằng",
         "en": "An object of volume 0.5 dm³ is fully under water (ρ = 1000 kg/m³, g = 10 m/s²). The upthrust is"
        },
        "chon": [
         "5 N",
         "0,5 N / 0.5 N",
         "50 N",
         "5 000 N / 5000 N"
        ],
        "dung": 0,
        "dap": {
         "vi": "F_A = 1 000 · 10 · 0,5 · 10⁻³ = 5 N.",
         "en": "F_A = 1000 × 10 × 0.5 × 10⁻³ = 5 N."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: Ở vận tốc giới hạn, lực cản bằng trọng lượng.",
         "en": "Say it in English: At terminal velocity, drag equals weight."
        },
        "dap": {
         "vi": "“At terminal velocity, the drag force equals the weight.”",
         "en": "“At terminal velocity, the drag force equals the weight.”"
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
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Hộp 5 và 6 theo PowerPoint tham khảo (“Câu 5”: khác biệt lực cản – lực nâng) và câu tự kiểm tra của trang bài học (máy bay chạy đà; vật 0,5 dm³ → 5 N, đã tính lại)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
        "drag",
        "lực cản"
       ],
       [
        "lift",
        "lực nâng"
       ],
       [
        "fluid",
        "chất lưu"
       ],
       [
        "streamlined shape",
        "hình dạng khí động học"
       ],
       [
        "terminal velocity",
        "vận tốc giới hạn"
       ],
       [
        "upthrust",
        "lực đẩy Archimedes"
       ],
       [
        "parachute",
        "dù"
       ],
       [
        "wing",
        "cánh"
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
     "Which two forces act on a plane horizontally?",
     "Hai lực nào tác dụng lên máy bay theo phương ngang?",
     "Thrust and drag (lực đẩy và lực cản)."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Theo tài liệu tập huấn: đây là bước kiểm tra nhanh từ vựng cuối bài – các cặp drag, lift, fluid, terminal velocity, parachute, upthrust, streamlined shape lấy đúng nghĩa trong bảng từ vựng (slide 4)."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3. Luyện tập",
    "en": "Period 1 · Activity 3. Practice"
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
        "vi": "Lực cản của chất lưu luôn ngược chiều chuyển động của vật so với chất lưu.",
        "en": "Fluid drag is always opposite to the motion of the object relative to the fluid.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Vật càng thuôn thì lực cản càng lớn.",
        "en": "The more streamlined an object is, the bigger the drag.",
        "dung": false,
        "giai": {
         "vi": "Sai. Vật càng thuôn, lực cản càng nhỏ.",
         "en": "False. More streamlined means less drag."
        }
       },
       {
        "vi": "Khi đạt vận tốc giới hạn, vật rơi đều.",
        "en": "At terminal velocity, an object falls at a constant speed.",
        "dung": true,
        "giai": {
         "vi": "Đúng: F_c = P, a = 0.",
         "en": "True: F_c = P, a = 0."
        }
       },
       {
        "vi": "Lực nâng lên cánh máy bay vẫn có khi máy bay đứng yên trên đường băng.",
        "en": "There is lift on the wings even when the plane is parked on the runway.",
        "dung": false,
        "giai": {
         "vi": "Sai. Lực nâng chỉ có khi có dòng khí chảy qua cánh.",
         "en": "False. Lift needs air flowing past the wing."
        }
       },
       {
        "vi": "Lực đẩy Ác-si-mét có cả khi vật đứng yên trong chất lỏng.",
        "en": "The upthrust acts even when an object is at rest in a liquid.",
        "dung": true,
        "giai": {
         "vi": "Đúng – do chênh lệch áp suất tĩnh.",
         "en": "True – it comes from the static pressure difference."
        }
       },
       {
        "vi": "Máy bay bay ngang đều thì lực đẩy của động cơ lớn hơn lực cản.",
        "en": "In level flight at constant speed, the thrust is bigger than the drag.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chuyển động thẳng đều: lực đẩy bằng lực cản.",
         "en": "False. Constant velocity: thrust equals drag."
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ. Với câu sai, yêu cầu học sinh sửa thành câu đúng bằng tiếng Anh."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Dự án STEM nhỏ: Máy bay giấy hoặc tàu ngầm chai nhựa",
    "en": "Mini STEM project: A paper plane or a bottle submarine"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Chọn một đề tài: (A) máy bay giấy bay xa nhất – thay đổi hình dạng cánh, góc nghiêng; (B) tàu ngầm bằng chai nhựa lặn, nổi nhờ bơm/xả nước (lực đẩy Ác-si-mét).",
       "en": "Choose a topic: (A) the furthest-flying paper plane – change the wing shape and tilt; (B) a plastic-bottle submarine that dives and surfaces by taking in or pushing out water (upthrust)."
      },
      {
       "vi": "Hợp tác trực tuyến: chia việc, lên kế hoạch, ghi kết quả đo trong một tài liệu/bảng tính dùng chung của nhóm; ghi rõ ai làm gì. **[2.4.NC1a]**",
       "en": "Work together online: share jobs, make a plan and record results in a shared group document or spreadsheet; note who does what. **[2.4.NC1a]**"
      },
      {
       "vi": "Tìm tư liệu đa phương tiện (ảnh, video) minh hoạ lực nâng khi máy bay cất cánh hoặc lực cản lên vận động viên đua xe; dùng từ khoá phù hợp, chọn nguồn tin cậy, ghi nguồn. **[1.1.NC1b]**",
       "en": "Find media (photos, videos) showing lift at take-off or drag on racing cyclists; use good keywords, choose reliable sources, give credit. **[1.1.NC1b]**"
      },
      {
       "vi": "Sản phẩm: mô hình + báo cáo 3–5 slide (vẽ các lực, giải thích, số liệu thử nghiệm). Trình bày tuần sau.",
       "en": "Product: the model + a 3–5 slide report (force diagrams, explanation, test data). Present next week."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Your group will build and test a model.",
     "Nhóm em sẽ chế tạo và thử nghiệm một mô hình."
    ],
    [
     "Plan together online and share your data.",
     "Lên kế hoạch cùng nhau trực tuyến và chia sẻ số liệu."
    ]
   ],
   "hoiGV": [
    [
     "Which force keeps a paper plane up? Which force makes the bottle submarine rise?",
     "Lực nào giữ máy bay giấy trên không? Lực nào làm tàu ngầm chai nhựa nổi lên?",
     "Lift; the Archimedes upthrust (lực nâng; lực đẩy Ác-si-mét)."
    ]
   ],
   "lenh": [
    [
     "Choose your group leader and your topic now.",
     "Bây giờ chọn nhóm trưởng và đề tài."
    ]
   ],
   "tu": [
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "shared document",
     "/ʃeəd ˈdɒkjumənt/",
     "tài liệu dùng chung"
    ],
    [
     "test",
     "/test/",
     "thử nghiệm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Hoạt động theo năng lực số 2.4.NC1a và 1.1.NC1b (Phụ lục I/III). Trên lớp: giao nhiệm vụ (4 phút); làm ở nhà, trình bày tiết sau. Lớp dùng công cụ trực tuyến mà nhà trường cho phép (thư mục chung của lớp). Tàu ngầm chai nhựa: chai có lỗ nhỏ, ống dẫn khí để thổi/hút – nhắc an toàn, dùng nước sạch."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng và giao dự án",
    "en": "Period 1 · Activity 4. Application and project task"
   },
   "tieu": {
    "vi": "AI thiết kế phương tiện xanh",
    "en": "AI designs green vehicles"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai19/ai-khi-dong-hoc.svg",
        "w": 800,
        "h": 420,
        "alt": "Vòng lặp: tham số hình dạng, mô phỏng dòng chảy, AI dự đoán lực cản và lực nâng, điều chỉnh hình dạng; đồ thị lực cản giảm dần qua các lần thử",
        "chu": {
         "vi": "AI giúp thử rất nhiều hình dạng trên máy tính trước khi làm mô hình thật.",
         "en": "AI helps test a huge number of shapes in a computer before building a real model."
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Thiết kế (minh hoạ)",
           "en": "Design (illustrative)"
          },
          {
           "vi": "Lực cản (tương đối)",
           "en": "Drag (relative)"
          }
         ],
         "hang": [
          [
           {
            "vi": "Thân hộp, đuôi cụt",
            "en": "Box body, blunt tail"
           },
           {
            "vi": "100",
            "en": "100"
           }
          ],
          [
           {
            "vi": "Mũi vát",
            "en": "Sloping nose"
           },
           {
            "vi": "80",
            "en": "80"
           }
          ],
          [
           {
            "vi": "Mũi vát + đuôi thuôn dài",
            "en": "Sloping nose + long tapered tail"
           },
           {
            "vi": "65",
            "en": "65"
           }
          ]
         ]
        }
       },
       {
        "ds": [
         {
          "vi": "**[NLd]** Kiểm thử: thay một tham số (mũi, đuôi, góc cánh) mỗi lần, ghi lực cản/lực nâng mà phần mềm báo, chọn thiết kế tốt nhất.",
          "en": "**[NLd]** Test: change one setting at a time (nose, tail, wing angle), record the drag or lift the software shows, pick the best design."
         },
         {
          "vi": "Kết quả AI vẫn phải kiểm chứng bằng thí nghiệm thật (ống khí động, chạy thử).",
          "en": "AI results must still be checked with real tests (wind tunnel, test drives)."
         },
         {
          "vi": "**[NLa]** Giảm cản → ít nhiên liệu/điện hơn → ít khí nhà kính: AI góp phần làm máy bay, ô tô điện “xanh” hơn.",
          "en": "**[NLa]** Less drag → less fuel or electricity → fewer greenhouse gases: AI helps make planes and electric cars greener."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Engineers use AI to try thousands of shapes in a computer.",
     "Kĩ sư dùng AI để thử hàng nghìn hình dạng trên máy tính."
    ],
    [
     "Change one thing at a time, then compare the drag.",
     "Mỗi lần thay đổi một yếu tố, rồi so sánh lực cản."
    ],
    [
     "But a computer model is not reality. We must test it for real.",
     "Nhưng mô hình máy tính chưa phải thực tế. Ta phải thử nghiệm thật."
    ]
   ],
   "hoiGV": [
    [
     "Why should we change only one setting at a time?",
     "Vì sao mỗi lần chỉ nên thay đổi một tham số?",
     "So we know which change caused the result (biết thay đổi nào gây ra kết quả)."
    ],
    [
     "How does less drag help the environment?",
     "Giảm lực cản giúp bảo vệ môi trường như thế nào?",
     "Less energy is needed, so fewer emissions (tốn ít năng lượng, ít phát thải)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs: which design would you choose and why?",
     "Thảo luận theo cặp: em chọn thiết kế nào và vì sao?"
    ]
   ],
   "tu": [
    [
     "optimise",
     "/ˈɒptɪmaɪz/",
     "tối ưu hoá"
    ],
    [
     "greenhouse gas",
     "/ˈɡriːnhaʊs ɡæs/",
     "khí nhà kính"
    ],
    [
     "electric car",
     "/ɪˌlektrɪk ˈkɑː(r)/",
     "ô tô điện"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI và khung 3439 (NLd: kiểm thử, điều chỉnh tham số hình dạng trong phần mềm CFD tích hợp AI để giảm cản, tăng nâng; NLa: vai trò AI trong thiết kế phương tiện vận tải xanh). Bảng ba thiết kế và đồ thị là SỐ LIỆU MINH HOẠ, dùng khi lớp không có phần mềm. Nếu có phần mềm mô phỏng phù hợp, cho học sinh tự thay tham số và ghi số liệu thật."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ4. Vận dụng và giao dự án",
    "en": "Period 1 · Activity 4. Application and project task"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực cản của chất lưu ngược chiều chuyển động; tăng theo tốc độ; phụ thuộc hình dạng – dạng thuôn (giọt nước) cản ít.",
       "en": "Fluid drag is opposite to the motion; it grows with speed and depends on shape – a streamlined (teardrop) shape has little drag."
      },
      {
       "vi": "Vật rơi trong không khí: khi F_c = P, vật rơi đều với vận tốc giới hạn.",
       "en": "Falling through air: when F_c = P, the object falls at terminal velocity."
      },
      {
       "vi": "Lực nâng: chất lưu tác dụng lên vật đang chuyển động (cánh máy bay, cánh chim); tăng theo tốc độ.",
       "en": "Lift: a force from a fluid on a moving object (plane wings, bird wings); it grows with speed."
      },
      {
       "vi": "Lực đẩy Ác-si-mét F_A = ρgV: do chênh lệch áp suất tĩnh, có cả khi vật đứng yên.",
       "en": "Upthrust F_A = ρgV: from a static pressure difference; it acts even at rest."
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
       "vi": "Làm dự án STEM nhóm (slide 19), trình bày tuần sau.",
       "en": "Do the group STEM project (slide 19) and present it next week."
      },
      {
       "vi": "Một quả bóng đặc khối lượng 1 kg, thể tích 1,2 dm³ thả vào nước (ρ = 1 000 kg/m³, g = 10 m/s²). Bóng nổi hay chìm? (Đáp số: nổi, vì F_A khi ngập = 12 N > P = 10 N)",
       "en": "A solid ball of mass 1 kg and volume 1.2 dm³ is put in water (ρ = 1000 kg/m³, g = 10 m/s²). Does it float or sink? (Answer: it floats, because the upthrust when fully under water is 12 N > P = 10 N)"
      },
      {
       "vi": "Làm bài tập SGK Bài 19; ôn tập chương III.",
       "en": "Do the textbook exercises for Lesson 19; revise Chapter 3."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Fluids give two forces: drag and lift.",
     "Cùng tổng kết. Chất lưu tác dụng hai lực: lực cản và lực nâng."
    ],
    [
     "Remember the difference between upthrust and dynamic lift.",
     "Nhớ phân biệt lực đẩy Ác-si-mét và lực nâng động lực học."
    ],
    [
     "Thank you, class. See you next time!",
     "Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "Name one way people reduce drag and one way they increase it.",
     "Nêu một cách con người giảm lực cản và một cách tăng lực cản.",
     "Streamlined cars; parachutes (xe dáng thuôn; dù)."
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
     "revise",
     "/rɪˈvaɪz/",
     "ôn tập"
    ]
   ],
   "meo": "Tóm tắt theo Phụ lục I, PowerPoint tham khảo và trang bài học. Bài về nhà lấy từ câu tự kiểm tra 4 của trang bài học; đã tính lại: F_A = 1 000 · 10 · 1,2 · 10⁻³ = 12 N > 10 N."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 20. Một số ví dụ về cách giải các bài toán thuộc phần động lực học.",
      "en": "See you in Lesson 20. Worked examples of dynamics problems."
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
