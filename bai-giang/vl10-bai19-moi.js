/* Bài giảng song ngữ – Bài 19. Lực cản và lực nâng – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai19.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: AB = 0,40 m. Glixerin, bi thép: r = 3 mm → Δt ≈ 4,45 s, v ≈ 0,090 m/s; r = 5 mm → Δt ≈ 1,65 s, v ≈ 0,24 m/s; r = 8 mm → Δt ≈ 0,72 s, v ≈ 0,56 m/s. Glixerin, bi nhôm r = 5 mm → v ≈ 0,055 m/s. Nước, bi thép r = 5 mm → v ≈ 1,37 m/s. Không khí → v ≈ 3,7 m/s (chưa đạt vận tốc giới hạn). AI sai: vật nặng hơn rơi nhanh hơn trong chân không.
   Bài cũ vl10-bai19 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai19-moi",
 "tomTat": "../#/bai/bai-19-luc-can-va-luc-nang",
 "tieuDe": {
  "vi": "Bài 19. Lực cản và lực nâng (khung Góc Lý Tin)",
  "en": "Lesson 19. Drag and lift (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 17 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Hai tờ giấy giống nhau (một tờ vo tròn), chai nhựa trong đựng dầu ăn hoặc nước rửa bát và viên bi.",
     "en": "Two identical sheets of paper (one screwed up), a clear bottle of cooking oil or washing-up liquid and a marble."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về lực cản không khí; dự đoán.",
     "en": "Spark curiosity about air resistance; predict."
    },
    "noiDung": {
     "vi": "Video bóng bowling và lông vũ; câu dự đoán.",
     "en": "Bowling ball and feather video; prediction question."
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
     "vi": "Đo Δt qua AB khi đổi chất lưu, vật liệu, bán kính bi.",
     "en": "Time the ball through AB while changing fluid, material and radius."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-luc-can; bảng số liệu.",
     "en": "Simulation vl10-luc-can; data table."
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
     "vi": "Tính v = AB/Δt, vẽ v theo r²; so sánh các chất lưu.",
     "en": "Work out v = AB/Δt, plot v against r²; compare the fluids."
    },
    "noiDung": {
     "vi": "Bảng tính, biểu đồ.",
     "en": "Spreadsheet, chart."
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
     "vi": "Kiến thức: lực cản và lực nâng",
     "en": "Explain: drag and lift"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu lực cản, lực nâng, vận tốc giới hạn song ngữ.",
     "en": "State drag, lift and terminal velocity in both languages."
    },
    "noiDung": {
     "vi": "Lực cản tăng theo tốc độ, tiết diện, độ nhớt; vận tốc giới hạn khi P = F_A + F_c.",
     "en": "Drag grows with speed, area and viscosity; terminal velocity when W = upthrust + drag."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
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
     "vi": "Phản biện lời giải AI nói vật nặng rơi nhanh hơn trong chân không.",
     "en": "Question an AI claim that heavier objects fall faster in a vacuum."
    },
    "noiDung": {
     "vi": "Lời giải AI, video.",
     "en": "The AI solution and the video."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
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
     "vi": "Luyện tập, vận dụng vào nhảy dù, cánh máy bay; củng cố từ vựng.",
     "en": "Practise and apply to skydiving and wings; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ thực tế, ghép thẻ, phiếu ra lớp.",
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
    "vi": "Bài 19. Lực cản và lực nâng",
    "en": "Lesson 19. Drag and lift"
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
      "vi": "Bóng bowling và lông vũ rơi trong không khí và chân không → đo thời gian bi rơi qua đoạn AB trong các chất lưu trên mô phỏng → tự rút ra lực cản phụ thuộc chất lưu, kích thước, tốc độ → kiểm chứng, phản biện cùng AI",
      "en": "A bowling ball and feathers falling in air and in a vacuum → time a ball through AB in different fluids on the simulation → find how drag depends on fluid, size and speed yourself → check and question it with AI"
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
     "Good morning, class. A skydiver jumps from a plane. Does she keep getting faster all the way down?",
     "Chào cả lớp. Người nhảy dù rời máy bay. Người đó có nhanh dần mãi cho tới mặt đất không?"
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
     "drag force",
     "/ˈdræɡ fɔːs/",
     "lực cản"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-luc-can (bi thép, nhôm, thuỷ tinh bán kính 3–8 mm rơi trong glixerin, nước, không khí; lực cản = 6πηrv + ½ρC·Sv²; đo Δt qua đoạn AB dài 0,40 m từ 0,50 m đến 0,90 m). Bài cũ (vl10-bai19) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** lực cản, lực nâng của chất lưu, vận tốc giới hạn.",
       "en": "**Recognise** drag and lift from fluids, and terminal velocity."
      },
      {
       "vi": "**Đo thời gian rơi qua đoạn AB trên mô phỏng** trong các chất lưu, xử lí bằng bảng tính.",
       "en": "**Time a ball through AB on the simulation** in different fluids and analyse the data in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** các yếu tố ảnh hưởng tới lực cản và điều kiện đạt vận tốc giới hạn.",
       "en": "**State what affects drag and when terminal velocity is reached in Vietnamese and in English**."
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
         "vi": "Xem bóng và lông vũ rơi; dự đoán",
         "en": "Watch the ball and feathers fall; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo Δt trên mô phỏng",
         "en": "Measure Δt on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: v theo r",
         "en": "Spreadsheet: v against r"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Lực cản, lực nâng song ngữ",
         "en": "Drag and lift in two languages"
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
         "vi": "Đề có lời giải trên trang, nhảy dù, máy bay",
         "en": "Practice test with solutions on the site, skydiving, aircraft"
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
         "vi": "drag force",
         "en": "drag force"
        },
        {
         "vi": "/ˈdræɡ fɔːs/",
         "en": "/ˈdræɡ fɔːs/"
        },
        {
         "vi": "lực cản",
         "en": "lực cản"
        }
       ],
       [
        {
         "vi": "lift force",
         "en": "lift force"
        },
        {
         "vi": "/ˈlɪft fɔːs/",
         "en": "/ˈlɪft fɔːs/"
        },
        {
         "vi": "lực nâng",
         "en": "lực nâng"
        }
       ],
       [
        {
         "vi": "fluid",
         "en": "fluid"
        },
        {
         "vi": "/ˈfluːɪd/",
         "en": "/ˈfluːɪd/"
        },
        {
         "vi": "chất lưu",
         "en": "chất lưu"
        }
       ],
       [
        {
         "vi": "air resistance",
         "en": "air resistance"
        },
        {
         "vi": "/ˈeə rɪˌzɪstəns/",
         "en": "/ˈeə rɪˌzɪstəns/"
        },
        {
         "vi": "lực cản không khí",
         "en": "lực cản không khí"
        }
       ],
       [
        {
         "vi": "buoyant force / upthrust",
         "en": "buoyant force / upthrust"
        },
        {
         "vi": "/ˈbɔɪənt fɔːs/ · /ˈʌpθrʌst/",
         "en": "/ˈbɔɪənt fɔːs/ · /ˈʌpθrʌst/"
        },
        {
         "vi": "lực đẩy (lực đẩy Archimedes)",
         "en": "lực đẩy (lực đẩy Archimedes)"
        }
       ],
       [
        {
         "vi": "terminal velocity",
         "en": "terminal velocity"
        },
        {
         "vi": "/ˈtɜːmɪnl vəˈlɒsəti/",
         "en": "/ˈtɜːmɪnl vəˈlɒsəti/"
        },
        {
         "vi": "vận tốc giới hạn",
         "en": "vận tốc giới hạn"
        }
       ],
       [
        {
         "vi": "submerged",
         "en": "submerged"
        },
        {
         "vi": "/səbˈmɜːdʒd/",
         "en": "/səbˈmɜːdʒd/"
        },
        {
         "vi": "chìm trong chất lưu",
         "en": "chìm trong chất lưu"
        }
       ],
       [
        {
         "vi": "density",
         "en": "density"
        },
        {
         "vi": "/ˈdensəti/",
         "en": "/ˈdensəti/"
        },
        {
         "vi": "khối lượng riêng",
         "en": "khối lượng riêng"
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
     "drag force",
     "/ˈdræɡ fɔːs/",
     "lực cản"
    ],
    [
     "lift force",
     "/ˈlɪft fɔːs/",
     "lực nâng"
    ],
    [
     "fluid",
     "/ˈfluːɪd/",
     "chất lưu"
    ],
    [
     "air resistance",
     "/ˈeə rɪˌzɪstəns/",
     "lực cản không khí"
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
    "vi": "Thí nghiệm thật: bóng bowling và lông vũ",
    "en": "Real experiment: a bowling ball and feathers"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Bóng bowling và lông vũ rơi trong không khí và trong chân không (BBC)",
       "en": "A bowling ball and feathers falling in air and in a vacuum (BBC)"
      },
      "yt": "E43-CfukEgs",
      "nguon": "YouTube – kênh BBC (Human Universe, Brian Cox), miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Trong phòng chân không khổng lồ, thả bóng bowling và chùm lông vũ cùng lúc, trước và sau khi hút hết không khí.",
        "en": "In a huge vacuum chamber, a bowling ball and feathers are dropped together, before and after the air is pumped out."
       },
       {
        "vi": "So sánh hai lần thả.",
        "en": "Compare the two drops."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong chân không, lông vũ và bóng chạm đất cùng lúc vì",
       "en": "In a vacuum the feathers and ball land together because"
      },
      "chon": [
       {
        "vi": "không còn lực cản của không khí.",
        "en": "there is no air resistance."
       },
       {
        "vi": "lông vũ nặng lên.",
        "en": "the feathers get heavier."
       },
       {
        "vi": "không có trọng lực.",
        "en": "there is no gravity."
       },
       {
        "vi": "bóng nhẹ đi.",
        "en": "the ball gets lighter."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trong không khí, lực cản làm lông vũ rơi chậm hơn nhiều.",
       "en": "In air, drag makes the feathers fall far more slowly."
      }
     }
    }
   ],
   "giang": [
    [
     "Without air, everything falls together.",
     "Không có không khí, mọi vật rơi như nhau."
    ]
   ],
   "meo": "Làm thật: thả một tờ giấy phẳng và một tờ vo tròn cùng lúc."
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
      "vi": "Thả hai bi thép bán kính 3 mm và 5 mm vào glixerin. Bi nào rơi nhanh hơn?",
      "en": "Drop steel balls of radius 3 mm and 5 mm into glycerol. Which falls faster?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Bi 3 mm.",
       "en": "A. The 3 mm ball."
      },
      {
       "vi": "B. Bi 5 mm.",
       "en": "B. The 5 mm ball."
      },
      {
       "vi": "C. Như nhau.",
       "en": "C. The same."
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
    "vi": "Đo trên mô phỏng",
    "en": "Measure on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Lực cản của chất lưu (mô phỏng của Góc Lý Tin)",
       "en": "Drag in fluids (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-luc-can.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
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
   "giang": [
    [
     "Time the ball between marks A and B.",
     "Bấm giờ bi đi từ vạch A tới vạch B."
    ]
   ],
   "lenh": [
    [
     "Describe the forces when the ball moves steadily.",
     "Mô tả các lực khi bi chuyển động đều."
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
        "vi": "Chất lưu",
        "en": "Fluid"
       },
       {
        "vi": "Bi",
        "en": "Ball"
       },
       {
        "vi": "r (mm)",
        "en": "r (mm)"
       },
       {
        "vi": "Δt (s)",
        "en": "Δt (s)"
       },
       {
        "vi": "v (m/s)",
        "en": "v (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Glixerin",
         "en": "Glycerol"
        },
        {
         "vi": "thép",
         "en": "steel"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "4,45",
         "en": "4.45"
        },
        {
         "vi": "0,090",
         "en": "0.090"
        }
       ],
       [
        {
         "vi": "Glixerin",
         "en": "Glycerol"
        },
        {
         "vi": "thép",
         "en": "steel"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "1,65",
         "en": "1.65"
        },
        {
         "vi": "0,24",
         "en": "0.24"
        }
       ],
       [
        {
         "vi": "Glixerin",
         "en": "Glycerol"
        },
        {
         "vi": "thép",
         "en": "steel"
        },
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "0,72",
         "en": "0.72"
        },
        {
         "vi": "0,56",
         "en": "0.56"
        }
       ],
       [
        {
         "vi": "Glixerin",
         "en": "Glycerol"
        },
        {
         "vi": "nhôm",
         "en": "aluminium"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "7,28",
         "en": "7.28"
        },
        {
         "vi": "0,055",
         "en": "0.055"
        }
       ],
       [
        {
         "vi": "Nước",
         "en": "Water"
        },
        {
         "vi": "thép",
         "en": "steel"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "0,29",
         "en": "0.29"
        },
        {
         "vi": "1,37",
         "en": "1.37"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Thicker fluid, slower fall.",
     "Chất lưu càng đặc, rơi càng chậm."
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
    "vi": "Vận tốc giới hạn bằng bảng tính",
    "en": "Terminal velocity in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột v = 0,4/Δt. Vẽ v theo r² cho bi thép trong glixerin.",
       "en": "Column v = 0.4/Δt. Plot v against r² for steel in glycerol."
      },
      {
       "vi": "Đồ thị có gần đường thẳng qua gốc không?",
       "en": "Is the graph close to a straight line through the origin?"
      },
      {
       "vi": "So v trong glixerin, nước, không khí với cùng bi.",
       "en": "Compare v in glycerol, water and air for the same ball."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: v gần tỉ lệ với r² trong glixerin; cùng bi, chất lưu càng nhớt thì vận tốc giới hạn càng nhỏ.",
      "en": "Sample result: v is nearly proportional to r² in glycerol; for the same ball, the more viscous the fluid, the smaller the terminal velocity."
     }
    }
   ],
   "giang": [
    [
     "Terminal velocity depends on the fluid.",
     "Vận tốc giới hạn phụ thuộc chất lưu."
    ]
   ],
   "meo": "Năng lực số: biến đổi dữ liệu (r → r²), so sánh nhóm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lực cản và lực nâng",
    "en": "Drag and lift"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Vật chuyển động trong chất lưu (chất lỏng, chất khí) chịu lực cản ngược hướng chuyển động. Lực cản tăng khi tốc độ, tiết diện vật và độ nhớt chất lưu tăng; phụ thuộc hình dạng vật.",
       "en": "An object moving through a fluid feels drag opposite to its motion. Drag grows with speed, cross-section and viscosity, and depends on shape."
      },
      {
       "vi": "Vật rơi trong chất lưu: tốc độ tăng làm lực cản tăng cho tới khi P = F_A + F_c, vật rơi đều với vận tốc giới hạn.",
       "en": "An object falling in a fluid speeds up until weight = upthrust + drag; then it falls steadily at its terminal velocity."
      },
      {
       "vi": "Lực nâng: lực vuông góc với hướng chuyển động do chất lưu tác dụng, ví dụ lên cánh máy bay.",
       "en": "Lift: a force at right angles to the motion from the fluid, for example on an aircraft wing."
      }
     ]
    }
   ],
   "giang": [
    [
     "At terminal velocity the forces are balanced.",
     "Ở vận tốc giới hạn các lực cân bằng."
    ]
   ],
   "lenh": [
    [
     "Explain why a parachute slows a skydiver.",
     "Giải thích vì sao dù làm người nhảy chậm lại."
    ]
   ],
   "tu": [
    [
     "terminal velocity",
     "/ˈtɜːmɪnl vəˈlɒsəti/",
     "vận tốc giới hạn"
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
      "vi": "Người nhảy dù 70 kg (cả dù) rơi đều. Lực cản của không khí bằng bao nhiêu? (g = 9,8 m/s², bỏ qua lực đẩy Archimedes)",
      "en": "A 70 kg skydiver (with parachute) falls steadily. What is the air resistance? (g = 9.8 m/s², ignore upthrust)"
     }
    },
    {
     "ds": [
      {
       "vi": "Rơi đều nên hợp lực bằng 0: F_c = P.",
       "en": "Falling steadily, so the resultant is zero: drag = weight."
      },
      {
       "vi": "F_c = mg = 70·9,8 = 686 N.",
       "en": "Drag = mg = 70 × 9.8 = 686 N."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Steady speed means balanced forces.",
     "Tốc độ không đổi nghĩa là các lực cân bằng."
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
      "vi": "Câu hỏi: trong chân không, quả bóng bowling hay lông vũ rơi nhanh hơn? Chatbot: “Bóng bowling, vì nó nặng hơn nên trọng lực lớn hơn.”",
      "en": "Question: in a vacuum, does a bowling ball or a feather fall faster? A chatbot: “The bowling ball, because it is heavier so gravity is stronger.”"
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
        "vi": "Trọng lực lớn hơn nhưng khối lượng cũng lớn hơn, gia tốc như nhau (g); không có lực cản nên rơi như nhau.",
        "en": "Gravity is stronger but so is the mass, so the acceleration is the same (g); with no drag they fall together."
       },
       {
        "vi": "Lông vũ rơi nhanh hơn.",
        "en": "The feather falls faster."
       },
       {
        "vi": "Không vật nào rơi.",
        "en": "Neither falls."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Video BBC cho thấy hai vật chạm đất cùng lúc trong chân không.",
       "en": "The BBC video shows them landing together in a vacuum."
      }
     }
    }
   ],
   "giang": [
    [
     "Evidence beats intuition.",
     "Bằng chứng thắng cảm tính."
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
       "vi": "Hạt mưa rơi đều gần mặt đất. Hợp lực tác dụng lên hạt mưa",
       "en": "A raindrop falls steadily near the ground. The resultant force on it"
      },
      "chon": [
       {
        "vi": "bằng 0.",
        "en": "is zero."
       },
       {
        "vi": "bằng trọng lực.",
        "en": "equals its weight."
       },
       {
        "vi": "hướng lên.",
        "en": "points up."
       },
       {
        "vi": "tăng dần.",
        "en": "keeps growing."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Rơi đều nên hợp lực bằng 0: lực cản cân bằng trọng lực.",
       "en": "Falling steadily, so the resultant is zero: drag balances weight."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 19 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 19 practice test with solutions on Góc Lý Tin."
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
    "vi": "Lực cản, lực nâng quanh ta",
    "en": "Drag and lift around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Dù mở ra làm tiết diện tăng mạnh, lực cản tăng, vận tốc giới hạn giảm xuống vài m/s.",
       "en": "Opening a parachute greatly increases the area, so drag rises and terminal velocity drops to a few m/s."
      },
      {
       "vi": "Ô tô, tàu cao tốc có dạng khí động học để giảm lực cản, tiết kiệm nhiên liệu.",
       "en": "Cars and high-speed trains are streamlined to cut drag and save fuel."
      },
      {
       "vi": "Cánh máy bay tạo lực nâng giữ máy bay trên không.",
       "en": "Aircraft wings make lift that keeps the plane in the air."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao người đi xe đạp đua cúi thấp người?",
      "en": "Discuss: why do racing cyclists crouch low?"
     }
    }
   ],
   "giang": [
    [
     "Streamlined shapes reduce drag.",
     "Hình dạng khí động học giảm lực cản."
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
        "air resistance",
        "lực cản không khí"
       ],
       [
        "buoyant force / upthrust",
        "lực đẩy (lực đẩy Archimedes)"
       ],
       [
        "terminal velocity",
        "vận tốc giới hạn"
       ],
       [
        "submerged",
        "chìm trong chất lưu"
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
       "vi": "Nêu ba yếu tố làm lực cản tăng, bằng tiếng Việt và tiếng Anh.",
       "en": "Name three things that increase drag, in Vietnamese and in English."
      },
      {
       "vi": "Khi nào vật đạt vận tốc giới hạn?",
       "en": "When does an object reach terminal velocity?"
      },
      {
       "vi": "Vật 2 kg rơi đều trong không khí. Tính lực cản (g = 10 m/s²).",
       "en": "A 2 kg object falls steadily in air. Find the drag (g = 10 m/s²)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: F_c = 20 N.",
      "en": "Answer to question 3: drag = 20 N."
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
      "vi": "Bài sau: một số ví dụ về cách giải các bài toán động lực học. Về nhà làm đề tự luyện Bài 19 trên Góc Lý Tin.",
      "en": "Next lesson: worked examples in dynamics. At home, do the Lesson 19 practice test on Góc Lý Tin."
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
