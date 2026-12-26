/* Bài giảng song ngữ – Bài 18. Lực ma sát – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai18.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng a = g(sinα − μcosα), g = 9,78, s = 0,60 m: gỗ – gỗ α = 25° → a = 1,297 m/s², t = 0,962 s; 30° → 2,180, 0,742 s; 35° → 3,046, 0,628 s; gỗ – nhôm 25° → 2,272, 0,727 s; gỗ – nhựa 25° → 2,715, 0,665 s; μ = tanα − a/(g cosα) cho lại 0,32; 0,21; 0,16. Gỗ – gỗ đứng yên khi tanα ≤ 0,32 → α ≤ 17,7°. Ví dụ thùng 20 kg, μ = 0,30, g = 9,8: Fms = 58,8 N ≈ 59 N. Luyện: 4,0 kg, μ = 0,25 → 9,8 N.
   Bài cũ vl10-bai18 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai18-moi",
 "tomTat": "../#/bai/bai-18-luc-ma-sat",
 "tieuDe": {
  "vi": "Bài 18. Lực ma sát (khung Góc Lý Tin)",
  "en": "Lesson 18. Friction (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 16 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Bộ thí nghiệm ma sát (khối gỗ có các mặt khác nhau, lực kế, máng); hoặc hộp bút, thước kẻ, quyển sách làm mặt nghiêng.",
     "en": "The friction kit (a wooden block with different faces, a spring balance, a track); or a pencil case, a ruler and a book as a slope."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương Động học – Động lực học “Master of Motion – The Physics of Road Safety” (Project 1 của tài liệu, có nhiệm vụ đường ướt: μ từ 0,8 xuống 0,4). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “Master of Motion – The Physics of Road Safety” (Project 1 of the guide, which includes the wet-road task: μ falls from 0.8 to 0.4). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 13, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "friction / frictional force",
     "am": "/ˈfrɪkʃn/ · /ˈfrɪkʃənl fɔːs/",
     "nghia": "lực ma sát",
     "cau": "Friction is the force that opposes relative motion or the tendency of motion between two surfaces in contact."
    },
    {
     "tu": "contact force",
     "am": "/ˈkɒntækt fɔːs/",
     "nghia": "lực tiếp xúc",
     "cau": "Friction is a contact force that acts only when two surfaces are in contact."
    },
    {
     "tu": "static friction",
     "am": "/ˌstætɪk ˈfrɪkʃn/",
     "nghia": "ma sát nghỉ",
     "cau": "Static friction acts on an object before it starts to slide."
    },
    {
     "tu": "kinetic / sliding friction",
     "am": "/kɪˈnetɪk/ · /ˈslaɪdɪŋ ˈfrɪkʃn/",
     "nghia": "ma sát trượt",
     "cau": "Sliding (kinetic) friction acts when one surface slides over another."
    },
    {
     "tu": "coefficient of friction",
     "am": "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/",
     "nghia": "hệ số ma sát",
     "cau": "The coefficient of friction depends on the nature of the surfaces in contact, not on the contact area."
    },
    {
     "tu": "normal force",
     "am": "/ˈnɔːml fɔːs/",
     "nghia": "lực pháp tuyến",
     "cau": "The normal force is the supporting force exerted by a surface on an object in contact with it."
    },
    {
     "tu": "rough surface",
     "am": "/ˌrʌf ˈsɜːfɪs/",
     "nghia": "bề mặt nhám",
     "cau": "A rough surface usually provides more friction than a smooth surface."
    },
    {
     "tu": "smooth surface",
     "am": "/ˌsmuːð ˈsɜːfɪs/",
     "nghia": "bề mặt nhẵn",
     "cau": "A smooth surface usually has less friction than a rough surface."
    },
    {
     "tu": "surfaces in contact",
     "am": "/ˈsɜːfɪsɪz ɪn ˈkɒntækt/",
     "nghia": "các bề mặt tiếp xúc",
     "cau": "Friction acts between two surfaces in contact."
    },
    {
     "tu": "tendency to slide",
     "am": "/ˈtendənsi tə slaɪd/",
     "nghia": "xu hướng trượt",
     "cau": "Static friction acts when an object has a tendency to slide but remains at rest."
    },
    {
     "tu": "resist relative motion",
     "am": "/rɪˈzɪst ˈrelətɪv ˈməʊʃn/",
     "nghia": "cản trở chuyển động tương đối",
     "cau": "Friction acts to resist relative motion between two surfaces in contact."
    },
    {
     "tu": "lubricant",
     "am": "/ˈluːbrɪkənt/",
     "nghia": "chất bôi trơn",
     "cau": "A lubricant such as oil reduces friction between moving surfaces."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa, phân loại ma sát",
       "en": "Defining and classifying friction"
      },
      "mau": [
       "Static friction acts when an object has a tendency to slide but remains at rest.",
       "Sliding friction acts when one surface slides over another."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The friction force is … newtons.",
       "The coefficient of friction is …; it has no unit."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu sự phụ thuộc, giải thích",
       "en": "Describing what friction depends on and explaining"
      },
      "mau": [
       "Friction depends on the surfaces in contact and the normal force, not on the contact area.",
       "The car stops in a shorter distance because the friction is greater."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, đề xuất cách tăng/giảm ma sát",
       "en": "Comparing and suggesting ways to change friction"
      },
      "mau": [
       "Rolling friction is much smaller than sliding friction.",
       "We can reduce friction by using a lubricant or wheels."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi nêu dự đoán về cái tủ, báo cáo kết quả Thí nghiệm 2 (hệ số góc là μ), kiểm chứng câu trả lời của AI, trình bày ví dụ ma sát có ích – có hại và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they predict why the wardrobe does not move, report Experiment 2 (the gradient is μ), check the AI answer, give examples of useful and harmful friction and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Ma sát nghỉ (cân bằng lực đẩy, có giá trị cực đại), ma sát trượt F_mst = μN (μ không đơn vị, phụ thuộc vật liệu và tình trạng bề mặt, không phụ thuộc diện tích), ma sát lăn; nguyên nhân gây ma sát; vai trò có ích, có hại.",
     "en": "Static friction (balances the push, has a maximum value), sliding friction F = μN (μ has no unit, depends on the materials and the state of the surfaces, not on the contact area), rolling friction; the cause of friction; useful and harmful effects."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để phân loại ma sát, nêu kết quả có đơn vị, giải thích sự phụ thuộc; báo cáo thí nghiệm và trình bày infographic bằng tiếng Anh.",
     "en": "Use the key words and the sentence frames in b) to classify friction, give results with units and explain what friction depends on; report the experiment and present the infographic in English."
    },
    "cognition": {
     "vi": "Đọc đồ thị lực ma sát theo lực đẩy, xử lí số liệu thí nghiệm bằng bảng tính, suy ra μ từ hệ số góc; giải bài toán có ma sát trên mặt ngang, mặt nghiêng; đánh giá câu trả lời của AI.",
     "en": "Read a graph of friction against the push, process experimental data in a spreadsheet and find μ from the gradient; solve friction problems on level ground and on a slope; evaluate an AI answer."
    },
    "culture": {
     "vi": "An toàn giao thông mùa mưa: lốp xe có rãnh, phanh ABS, giảm tốc trên đường ướt, cát sỏi; ổ bi, dầu mỡ trong máy móc; AI và xe tự hành.",
     "en": "Road safety in the rainy season: tyre tread, ABS brakes, slowing down on wet roads, sand and gravel; ball bearings and oil in machines; AI and self-driving cars."
    }
   },
   "phieu": {
    "tomTat": [
     "Static friction and kinetic (sliding) friction are contact forces between surfaces in contact.",
     "The magnitude of static friction increases with the applied force until it reaches a maximum value. If the applied force becomes greater than this maximum value, the object begins to slide, and static friction is replaced by sliding (kinetic) friction.",
     "The magnitude of sliding friction is proportional to the normal force: F = μN, where μ is the coefficient of friction (no unit). It depends on the surfaces in contact, not on the contact area."
    ],
    "viDu": {
     "de": "A cyclist and bicycle have a combined mass of 80 kg and are travelling along a level road at a speed of 6.0 m/s. The cyclist applies the brakes so that the tyres skid on the road, and the bicycle slides to rest over 4.5 m. Take g = 9.8 m/s². Calculate (a) the acceleration of the bicycle, (b) the frictional force acting on the bicycle, and (c) the coefficient of sliding friction between the tyres and the road.",
     "buoc": [
      "Step 1 – Identify the known values: m = 80 kg, v₀ = 6.0 m/s, v = 0, s = 4.5 m, g = 9.8 m/s². Take the direction of motion as positive.",
      "Step 2 – Write the formulas: v² − v₀² = 2as; F = ma (friction is the only horizontal force); F = μN with N = mg on a level road.",
      "Step 3 – Substitute and conclude: (a) a = (0 − 6.0²)/(2 × 4.5) = −4.0 m/s². (b) F = 80 × (−4.0) = −320 N: the friction is 320 N, opposite to the motion. (c) N = 80 × 9.8 = 784 N, so μ = 320/784 ≈ 0.41."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which change would most increase the coefficient of friction between two surfaces?",
      "chon": [
       "Adding a lubricant such as oil.",
       "Polishing both surfaces very smooth.",
       "Making the surfaces rougher.",
       "Increasing the normal force pressing the surfaces together."
      ],
      "dung": 2,
      "dap": "C. μ depends on the nature of the surfaces, so rougher surfaces give a larger μ. A and B reduce μ. D increases the friction force F = μN, but not μ itself."
     },
     {
      "loai": "dungSai",
      "de": "A crate is initially at rest on a rough floor. A person gradually increases the horizontal push on the crate, but it does not move until the push exceeds 50 N.",
      "y": [
       {
        "en": "Before the crate starts moving, the static friction force adjusts to be equal in magnitude to the applied push, up to a maximum value.",
        "dung": true
       },
       {
        "en": "The maximum static friction force is approximately 50 N.",
        "dung": true
       },
       {
        "en": "Once the crate starts sliding, the frictional force acting on it is always greater than the maximum static friction force.",
        "dung": false
       },
       {
        "en": "If the floor were replaced by a much smoother surface, a smaller push would be needed to start the crate moving.",
        "dung": true
       }
      ],
      "dap": "a True: the crate stays at rest, so static friction balances the push. b True: the crate starts to move when the push just exceeds 50 N. c False: sliding friction is usually smaller than the maximum static friction. d True: a smoother surface has a smaller coefficient of friction, so the maximum static friction is smaller."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "static friction",
        "ma sát nghỉ"
       ],
       [
        "kinetic / sliding friction",
        "ma sát trượt"
       ],
       [
        "coefficient of friction",
        "hệ số ma sát"
       ],
       [
        "lubricant",
        "chất bôi trơn"
       ],
       [
        "rough surface",
        "bề mặt nhám"
       ]
      ],
      "dap": "1 – ma sát nghỉ; 2 – ma sát trượt; 3 – hệ số ma sát; 4 – chất bôi trơn; 5 – bề mặt nhám."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Friction acts to ______ relative motion between two surfaces in ______. The magnitude of sliding friction is ______ to the normal force.",
      "dap": "resist; contact; proportional."
     },
     {
      "loai": "tinh",
      "de": "A 20 kg suitcase is pulled across a horizontal floor at constant speed by a horizontal force of 40 N. Calculate the coefficient of sliding friction between the suitcase and the floor. (Take g = 9.8 m/s².)",
      "dap": "Constant speed, so the friction balances the pull: F = 40 N. N = mg = 20 × 9.8 = 196 N. μ = F/N = 40/196 ≈ 0.20."
     },
     {
      "loai": "tinh",
      "de": "A warehouse worker pushes a pallet loaded with boxes. The pallet and its load have a total mass of 120 kg. A horizontal force of 420 N is required to keep the pallet moving at a constant speed across the floor. (a) Calculate the frictional force acting on the pallet. (b) Explain why the worker must keep pushing to keep the pallet moving at a constant speed. (c) Suggest two ways to reduce the frictional force without changing the mass of the pallet and its load.",
      "dap": "(a) Constant speed means zero resultant force, so the friction is 420 N, opposite to the motion. (b) Sliding friction acts as long as the pallet slides; without the push, the friction would be the resultant force and the pallet would slow down and stop. (c) For example: put the pallet on wheels or rollers (rolling friction is much smaller), use a lubricant, or make the floor smoother. (Extra: μ = 420/(120 × 9.8) ≈ 0.36.)"
     },
     {
      "loai": "giaiThich",
      "de": "Car tyres have tread patterns with grooves rather than being completely smooth. Explain why tyre tread is especially important for safe braking on wet roads.",
      "dap": "On a wet road, a layer of water between the tyre and the road acts like a lubricant and reduces friction. The grooves push the water away, so the rubber stays in contact with the road and the coefficient of friction stays high. More friction gives a larger deceleration and a shorter braking distance, and the car is less likely to skid."
     },
     {
      "loai": "giaiThich",
      "de": "An airport is designing a baggage conveyor belt. Explain why the friction between the conveyor belt and the suitcases should be neither too low nor too high.",
      "dap": "Too low: static friction cannot hold the suitcases, so they slide on the belt, especially when it starts, stops or goes up a slope. Too high: suitcases are hard to move off the belt or to push onto another belt, and the belt and the bags wear out faster. A moderate friction moves the bags with the belt but still lets them be removed easily."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 13, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã kiểm tra lại mọi đáp số (a = −4,0 m/s², 320 N, μ ≈ 0,41; μ ≈ 0,20; 420 N) – không phải chỉnh số liệu; thêm câu nối cột và điền khuyết. Ở SGK, N trong F_mst = μN là độ lớn áp lực, bằng độ lớn lực pháp tuyến (normal force)."
   },
   "docCongThuc": [
    [
     "F_mst = μN",
     "F equals mu N",
     "Sliding friction equals the coefficient of friction times the normal force."
    ],
    [
     "μ = F_mst/N",
     "mu equals F over N",
     "The coefficient of friction is the friction divided by the normal force; it has no unit."
    ],
    [
     "N = mg",
     "N equals m g",
     "On a level surface with no other vertical force, the normal force equals the weight."
    ],
    [
     "v² − v₀² = 2as",
     "v squared minus v nought squared equals two a s",
     "Used to find the deceleration from the speed and the stopping distance."
    ],
    [
     "s = v₀²/(2μg)",
     "s equals v nought squared over two mu g",
     "The sliding distance of a vehicle that skids to rest on a level road."
    ],
    [
     "μ",
     "mu /mjuː/",
     "The Greek letter used for the coefficient of friction."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt ma sát nghỉ, ma sát trượt, ma sát lăn; biết ma sát nghỉ cực đại lớn hơn ma sát trượt.",
      "en": "Tells static, sliding and rolling friction apart; knows that the maximum static friction is greater than the sliding friction."
     },
     {
      "vi": "Tính đúng F_mst = μN, μ (không đơn vị) và gia tốc khi có ma sát; xác định đúng N trên mặt ngang, mặt nghiêng.",
      "en": "Calculates F = μN, μ (no unit) and the acceleration with friction correctly; finds N correctly on level ground and on a slope."
     },
     {
      "vi": "Vẽ đúng vectơ ma sát; nêu được cách làm tăng, giảm ma sát trong thực tế.",
      "en": "Draws the friction vector correctly; gives real ways to increase or reduce friction."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: static friction, sliding friction, coefficient of friction, normal force, lubricant.",
      "en": "Uses the key words correctly: static friction, sliding friction, coefficient of friction, normal force, lubricant."
     },
     {
      "vi": "Đọc đúng “F equals mu N”, nói được câu giải thích theo mẫu “… because …”.",
      "en": "Says “F equals mu N” correctly and gives an explanation with “… because …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức lực ma sát trượt và đọc bằng tiếng Anh.",
      "en": "Write the formula for sliding friction and say it in English."
     },
     {
      "vi": "Hộp 5 kg được kéo đều trên sàn ngang bằng lực 10 N (g = 9,8 m/s²). Tính hệ số ma sát trượt.",
      "en": "A 5 kg box is pulled at constant speed across a level floor with a force of 10 N (g = 9.8 m/s²). Find the coefficient of sliding friction."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: static friction, coefficient of friction, lubricant.",
      "en": "Write the Vietnamese meanings of: static friction, coefficient of friction, lubricant."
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
     "vi": "Gợi tò mò về lực ma sát; nêu dự đoán.",
     "en": "Spark curiosity about friction; make a prediction."
    },
    "noiDung": {
     "vi": "Video bộ thí nghiệm ma sát tiếng Việt; câu hỏi dự đoán.",
     "en": "Vietnamese friction-kit video; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): chiếu video, hỏi số chỉ lực kế cho biết gì, yêu cầu dự đoán.",
      "en": "T sets the task (slides 1–6): show the video, ask what the reading shows and ask for a prediction.",
      "noi": [
       [
        "Read the spring balance.",
        "Đọc lực kế."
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
      "vi": "GV ghi dự đoán, hẹn kiểm chứng ở bước 5.",
      "en": "T writes the predictions and promises a test in step 5.",
      "noi": [
       [
        "We will test it later.",
        "Ta sẽ kiểm chứng sau."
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
     "vi": "Đo t trên mặt nghiêng với các góc và các mặt khác nhau.",
     "en": "Time the block on the slope at different angles and surfaces."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-ma-sat; bảng số liệu.",
     "en": "Simulation vl10-ma-sat; data table."
    },
    "sanPham": {
     "vi": "Bảng 5 lần đo.",
     "en": "A table of 5 trials."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn chọn mặt, đặt góc, thả, ghi t.",
      "en": "T sets the task (slides 7–8): show how to choose the surface, set the angle, release and record t.",
      "noi": [
       [
        "Release the block.",
        "Thả khối gỗ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, tìm góc nhỏ nhất khối gỗ trượt.",
      "en": "Groups measure and find the smallest angle at which the block slides.",
      "noi": [
       [
        "Read the time.",
        "Đọc thời gian."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "At fifteen degrees it does not move.",
        "Ở 15 độ nó không chuyển động."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dưới góc giới hạn có ma sát nghỉ.",
      "en": "T concludes: below a limiting angle there is static friction.",
      "noi": [
       [
        "Plastic is the most slippery.",
        "Nhựa trơn nhất."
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
     "vi": "Dùng bảng tính tính a, μ; đánh giá sai số.",
     "en": "Use a spreadsheet to work out a and μ; judge uncertainty."
    },
    "noiDung": {
     "vi": "Công thức μ = tanα − a/(g cosα); câu hỏi sai số.",
     "en": "Formula μ = tanα − a/(g cosα); uncertainty question."
    },
    "sanPham": {
     "vi": "Giá trị μ của ba cặp vật liệu.",
     "en": "μ for three pairs of materials."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–9): hướng dẫn công thức bảng tính.",
      "en": "T sets the task (slides 9–9): show the spreadsheet formulas.",
      "noi": [
       [
        "Use the tangent function.",
        "Dùng hàm tan."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính μ trên máy hoặc máy tính cầm tay.",
      "en": "Groups work out μ on a device or calculator.",
      "noi": [
       [
        "Compare mu at three angles.",
        "So μ ở ba góc."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày μ tìm được.",
      "en": "Groups present their μ values.",
      "noi": [
       [
        "Mu depends on the materials.",
        "μ phụ thuộc vật liệu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: μ phụ thuộc vật liệu, không phụ thuộc góc.",
      "en": "T concludes: μ depends on the materials, not the angle.",
      "noi": [
       [
        "Real surfaces are uneven.",
        "Mặt thật không đều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: lực ma sát và hệ số ma sát",
     "en": "Explain: friction and the coefficient of friction"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu đặc điểm ma sát và Fms = μN song ngữ; giải ví dụ.",
     "en": "State the features of friction and Fms = μN in both languages; solve an example."
    },
    "noiDung": {
     "vi": "Ma sát nghỉ, trượt, Fms = μN; ví dụ thùng hàng.",
     "en": "Static and sliding friction, Fms = μN; the box example."
    },
    "sanPham": {
     "vi": "Vở ghi và lời giải (59 N).",
     "en": "Notes and the solution (59 N)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 10–11): yêu cầu rút ra công thức từ số liệu, đối chiếu SGK.",
      "en": "T sets the task (slides 10–11): ask Ss to draw out the formula from their data and compare with the textbook.",
      "noi": [
       [
        "What does friction depend on?",
        "Ma sát phụ thuộc vào gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say the formula in English.",
        "Nói công thức bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Friction equals mu times the normal force.",
        "Ma sát bằng μ nhân phản lực."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức.",
      "en": "T sums up.",
      "noi": [
       [
        "The normal force equals the weight.",
        "Phản lực bằng trọng lượng."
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
     "vi": "Đánh giá nhận định sai của AI; kiểm chứng bằng thí nghiệm thật.",
     "en": "Judge a wrong AI claim; test it with a real experiment."
    },
    "noiDung": {
     "vi": "Nhận định AI: ma sát tỉ lệ diện tích.",
     "en": "AI claim: friction is proportional to area."
    },
    "sanPham": {
     "vi": "Hai số chỉ lực kế, câu trả lời viết lại.",
     "en": "Two spring-balance readings and a rewritten answer."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 12–12): chiếu nhận định AI, giao thí nghiệm kiểm chứng.",
      "en": "T sets the task (slides 12–12): show the AI claim and set the test experiment.",
      "noi": [
       [
        "Do not trust the AI yet.",
        "Đừng vội tin AI."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm kéo khối gỗ trên hai mặt, ghi số chỉ.",
      "en": "Groups pull the block on two faces and record readings.",
      "noi": [
       [
        "Test it with an experiment.",
        "Kiểm chứng bằng thí nghiệm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo số liệu và kết luận.",
      "en": "Groups report data and a conclusion.",
      "noi": [
       [
        "The readings are about the same.",
        "Hai số chỉ gần bằng nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm chứng AI bằng thí nghiệm; dự đoán C đúng.",
      "en": "T concludes: test AI with experiments; prediction C is right.",
      "noi": [
       [
        "Area does not matter.",
        "Diện tích không ảnh hưởng."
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
     "vi": "Luyện tập, vận dụng vào phanh xe ngày mưa; củng cố từ vựng.",
     "en": "Practise and apply to braking in the rain; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ lốp xe, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, tyre example, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–17): giao câu luyện tập, câu thảo luận, trò chơi, phiếu ra lớp.",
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
        "Why ride slowly in the rain?",
        "Vì sao trời mưa phải đi chậm?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "Wet roads reduce friction.",
        "Đường ướt giảm ma sát."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, nhắc an toàn ngày mưa, giao đề tự luyện.",
      "en": "T gives feedback, reminds Ss about rainy-day safety and sets the practice test.",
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
    "vi": "Bài 18. Lực ma sát",
    "en": "Lesson 18. Friction"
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
      "vi": "Bộ thí nghiệm ma sát thật (video tiếng Việt) → đo trên mặt phẳng nghiêng của mô phỏng → tự tìm hệ số ma sát → kiểm chứng, phản biện cùng AI",
      "en": "A real friction kit (Vietnamese video) → measure on the simulation's slope → find the coefficient of friction yourself → check and question it with AI"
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
     "Good morning, class. Today we measure the force that stops things sliding.",
     "Chào cả lớp. Hôm nay ta đo lực cản không cho vật trượt."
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
     "friction / frictional force",
     "/ˈfrɪkʃn/ · /ˈfrɪkʃənl fɔːs/",
     "lực ma sát"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-ma-sat (khối gỗ trượt trên mặt nghiêng, cổng quang; μ gỗ – gỗ 0,32, gỗ – nhôm 0,21, gỗ – nhựa 0,16; a = g(sinα − μcosα), g = 9,78 m/s²). Bài cũ (vl10-bai18) vẫn giữ để so sánh."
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
       "vi": "**Nêu được** đặc điểm của lực ma sát nghỉ, ma sát trượt; ma sát trượt không phụ thuộc diện tích tiếp xúc.",
       "en": "**Describe** static and sliding friction; sliding friction does not depend on the contact area."
      },
      {
       "vi": "**Đo thời gian trên mặt phẳng nghiêng của mô phỏng**, tính a và hệ số ma sát μ bằng bảng tính.",
       "en": "**Time a block on the simulation's slope**, work out a and the coefficient of friction μ in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức Fms = μN.",
       "en": "**State Fms = μN in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một nhận định do AI viết**: tìm chỗ sai, kiểm chứng bằng thí nghiệm.",
       "en": "**Judge a claim written by AI**: find the mistake and test it with an experiment."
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
         "vi": "Xem bộ thí nghiệm ma sát thật; dự đoán",
         "en": "Watch a real friction kit; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo t trên mặt nghiêng của mô phỏng",
         "en": "Time the block on the simulation's slope"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: a, μ cho ba loại mặt",
         "en": "Spreadsheet: a and μ for three surfaces"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Ma sát nghỉ, ma sát trượt, Fms = μN",
         "en": "Static and sliding friction, Fms = μN"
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
         "vi": "Đề có lời giải trên trang, phanh xe ngày mưa",
         "en": "Practice test with solutions on the site, braking in the rain"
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
         "vi": "1.1.NC1a",
         "en": "1.1.NC1a"
        },
        {
         "vi": "Tìm kiếm thông tin về vật liệu ma sát thấp trong công nghiệp, biện pháp tăng ma sát để an toàn giao thông.",
         "en": "Search for low-friction materials in industry and for ways to increase friction for road safety."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu bảng số liệu thí nghiệm ma sát trượt; rút ra nhận xét về bề mặt và áp lực.",
         "en": "Organise and save the sliding-friction data table; draw conclusions about surfaces and normal force."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Thiết kế infographic, poster về vai trò có ích và tác hại của ma sát (ổ bi, phanh xe).",
         "en": "Design an infographic or poster on useful and harmful friction (ball bearings, brakes)."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "AI tối ưu chọn vật liệu, điều khiển lực phanh trong giao thông tự hành để bảo đảm an toàn.",
         "en": "AI helps choose materials and control braking in self-driving transport for safety."
        }
       ],
       [
        {
         "vi": "NLc · NLa",
         "en": "NLc · NLa"
        },
        {
         "vi": "Dùng ứng dụng AI dự báo hệ số ma sát theo độ ẩm, nhiệt độ mặt đường; đánh giá phanh ABS thông minh; thiết kế giải pháp AI (mô phỏng) cho xe đi an toàn trên mặt đường có ma sát thay đổi.",
         "en": "Use AI to predict friction from humidity and road temperature; judge smart ABS brakes; design an AI solution (simulation) for safe driving when friction changes."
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
         "vi": "friction / frictional force",
         "en": "friction / frictional force"
        },
        {
         "vi": "/ˈfrɪkʃn/ · /ˈfrɪkʃənl fɔːs/",
         "en": "/ˈfrɪkʃn/ · /ˈfrɪkʃənl fɔːs/"
        },
        {
         "vi": "lực ma sát",
         "en": "lực ma sát"
        }
       ],
       [
        {
         "vi": "contact force",
         "en": "contact force"
        },
        {
         "vi": "/ˈkɒntækt fɔːs/",
         "en": "/ˈkɒntækt fɔːs/"
        },
        {
         "vi": "lực tiếp xúc",
         "en": "lực tiếp xúc"
        }
       ],
       [
        {
         "vi": "static friction",
         "en": "static friction"
        },
        {
         "vi": "/ˌstætɪk ˈfrɪkʃn/",
         "en": "/ˌstætɪk ˈfrɪkʃn/"
        },
        {
         "vi": "ma sát nghỉ",
         "en": "ma sát nghỉ"
        }
       ],
       [
        {
         "vi": "kinetic / sliding friction",
         "en": "kinetic / sliding friction"
        },
        {
         "vi": "/kɪˈnetɪk/ · /ˈslaɪdɪŋ ˈfrɪkʃn/",
         "en": "/kɪˈnetɪk/ · /ˈslaɪdɪŋ ˈfrɪkʃn/"
        },
        {
         "vi": "ma sát trượt",
         "en": "ma sát trượt"
        }
       ],
       [
        {
         "vi": "coefficient of friction",
         "en": "coefficient of friction"
        },
        {
         "vi": "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/",
         "en": "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/"
        },
        {
         "vi": "hệ số ma sát",
         "en": "hệ số ma sát"
        }
       ],
       [
        {
         "vi": "normal force",
         "en": "normal force"
        },
        {
         "vi": "/ˈnɔːml fɔːs/",
         "en": "/ˈnɔːml fɔːs/"
        },
        {
         "vi": "lực pháp tuyến",
         "en": "lực pháp tuyến"
        }
       ],
       [
        {
         "vi": "rough surface",
         "en": "rough surface"
        },
        {
         "vi": "/ˌrʌf ˈsɜːfɪs/",
         "en": "/ˌrʌf ˈsɜːfɪs/"
        },
        {
         "vi": "bề mặt nhám",
         "en": "bề mặt nhám"
        }
       ],
       [
        {
         "vi": "smooth surface",
         "en": "smooth surface"
        },
        {
         "vi": "/ˌsmuːð ˈsɜːfɪs/",
         "en": "/ˌsmuːð ˈsɜːfɪs/"
        },
        {
         "vi": "bề mặt nhẵn",
         "en": "bề mặt nhẵn"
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
     "friction / frictional force",
     "/ˈfrɪkʃn/ · /ˈfrɪkʃənl fɔːs/",
     "lực ma sát"
    ],
    [
     "contact force",
     "/ˈkɒntækt fɔːs/",
     "lực tiếp xúc"
    ],
    [
     "static friction",
     "/ˌstætɪk ˈfrɪkʃn/",
     "ma sát nghỉ"
    ],
    [
     "kinetic / sliding friction",
     "/kɪˈnetɪk/ · /ˈslaɪdɪŋ ˈfrɪkʃn/",
     "ma sát trượt"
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
    "vi": "Thí nghiệm thật: đo lực ma sát bằng lực kế",
    "en": "Real experiment: measuring friction with a spring balance"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo lực ma sát bằng bộ thí nghiệm ma sát (tiếng Việt)",
       "en": "Measuring friction with a friction kit (in Vietnamese)"
      },
      "yt": "5HJ9X3JAgKk",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "19/12/2026: xem trên trang kênh EDISON; có trong mục Thí nghiệm thật của Góc Lý Tin",
      "ds": [
       {
        "vi": "Xem cách kéo khối gỗ bằng lực kế cho nó trượt đều.",
        "en": "Watch how the block is pulled with a spring balance so it slides at a steady speed."
       },
       {
        "vi": "Số chỉ lực kế lúc khối gỗ bắt đầu trượt và lúc đang trượt đều có bằng nhau không?",
        "en": "Is the reading the same when the block starts to slide and while it slides steadily?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kéo khối gỗ trượt đều trên mặt bàn, số chỉ lực kế cho biết",
       "en": "When the block is pulled at a steady speed, the spring balance reading shows"
      },
      "chon": [
       {
        "vi": "độ lớn lực ma sát trượt.",
        "en": "the size of the sliding friction."
       },
       {
        "vi": "trọng lượng khối gỗ.",
        "en": "the weight of the block."
       },
       {
        "vi": "khối lượng khối gỗ.",
        "en": "the mass of the block."
       },
       {
        "vi": "không có ý nghĩa gì.",
        "en": "nothing useful."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trượt đều nghĩa là hợp lực bằng 0: lực kéo cân bằng lực ma sát trượt. Hôm nay ta tìm xem ma sát phụ thuộc vào gì.",
       "en": "Steady speed means zero resultant force: the pull balances the sliding friction. Today we find out what friction depends on."
      }
     }
    }
   ],
   "giang": [
    [
     "Pull the block at a steady speed and read the spring balance.",
     "Kéo khối gỗ trượt đều và đọc lực kế."
    ]
   ],
   "hoiGV": [
    [
     "Why must the block move at a steady speed?",
     "Vì sao khối gỗ phải trượt đều?",
     "Để lực kéo bằng lực ma sát (định luật 1 Newton)."
    ]
   ],
   "meo": "Video tiếng Việt của kênh EDISON. Có bộ thiết bị thì cho mỗi nhóm kéo thử trước khi xem."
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
      "vi": "Đặt khối gỗ nằm trên mặt rộng rồi đổi sang mặt hẹp (cùng loại gỗ). Lực ma sát trượt",
      "en": "Lay the block on its wide face, then on its narrow face (same wood). The sliding friction"
     }
    },
    {
     "ds": [
      {
       "vi": "A. giảm vì diện tích tiếp xúc nhỏ hơn.",
       "en": "A. falls, because the contact area is smaller."
      },
      {
       "vi": "B. tăng vì áp lực tập trung hơn.",
       "en": "B. rises, because the pressure is more concentrated."
      },
      {
       "vi": "C. gần như không đổi.",
       "en": "C. stays about the same."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Ghi dự đoán vào phiếu. Ta sẽ kiểm chứng ở bước 5.",
      "en": "Write your prediction on the worksheet. We will test it in step 5."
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
   "meo": "Đáp án C. Nhiều em chọn A; để thí nghiệm thật trả lời."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo trên mặt phẳng nghiêng của mô phỏng",
    "en": "Measure on the simulation's slope"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Lực ma sát – khối gỗ trên mặt phẳng nghiêng (mô phỏng của Góc Lý Tin)",
       "en": "Friction – a block on a slope (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-ma-sat.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở thử trên trang; a = g(sinα − μcosα) với μ gỗ 0,32, nhôm 0,21, nhựa 0,16; dưới góc giới hạn khối gỗ đứng yên",
      "ds": [
       {
        "vi": "Chọn mặt Gỗ trên gỗ, s = 0,60 m. Đặt α = 15°: khối gỗ có trượt không?",
        "en": "Choose Wood on wood, s = 0.60 m. Set α = 15°: does the block slide?"
       },
       {
        "vi": "Tăng α = 25°, 30°, 35°, mỗi lần thả và ghi thời gian t qua cổng quang.",
        "en": "Increase α to 25°, 30° and 35°; release each time and record the light-gate time t."
       },
       {
        "vi": "Giữ α = 25°, đổi sang mặt nhôm, mặt nhựa, ghi t.",
        "en": "Keep α = 25° and change to aluminium and plastic; record t."
       },
       {
        "vi": "Bật Hiện các lực để xem trọng lực, phản lực, ma sát.",
        "en": "Tick Show the forces to see weight, normal force and friction."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Below a certain angle, the block does not move. That is static friction.",
     "Dưới một góc nhất định, khối gỗ không chuyển động. Đó là ma sát nghỉ."
    ]
   ],
   "lenh": [
    [
     "Release the block and read the time.",
     "Thả khối gỗ và đọc thời gian."
    ]
   ],
   "meo": "Hỏi thêm: góc lớn nhất khối gỗ còn đứng yên là bao nhiêu? (khoảng 17–18° với gỗ – gỗ)."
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
        "vi": "Mặt",
        "en": "Surface"
       },
       {
        "vi": "α (°)",
        "en": "α (°)"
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
        "vi": "μ",
        "en": "μ"
       }
      ],
      "hang": [
       [
        {
         "vi": "gỗ",
         "en": "wood"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "0,962",
         "en": "0.962"
        },
        {
         "vi": "1,30",
         "en": "1.30"
        },
        {
         "vi": "0,32",
         "en": "0.32"
        }
       ],
       [
        {
         "vi": "gỗ",
         "en": "wood"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "0,742",
         "en": "0.742"
        },
        {
         "vi": "2,18",
         "en": "2.18"
        },
        {
         "vi": "0,32",
         "en": "0.32"
        }
       ],
       [
        {
         "vi": "gỗ",
         "en": "wood"
        },
        {
         "vi": "35",
         "en": "35"
        },
        {
         "vi": "0,628",
         "en": "0.628"
        },
        {
         "vi": "3,04",
         "en": "3.04"
        },
        {
         "vi": "0,32",
         "en": "0.32"
        }
       ],
       [
        {
         "vi": "nhôm",
         "en": "aluminium"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "0,727",
         "en": "0.727"
        },
        {
         "vi": "2,27",
         "en": "2.27"
        },
        {
         "vi": "0,21",
         "en": "0.21"
        }
       ],
       [
        {
         "vi": "nhựa",
         "en": "plastic"
        },
        {
         "vi": "25",
         "en": "25"
        },
        {
         "vi": "0,665",
         "en": "0.665"
        },
        {
         "vi": "2,71",
         "en": "2.71"
        },
        {
         "vi": "0,16",
         "en": "0.16"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu với s = 0,60 m. Cột μ tính ở bước 3.",
      "en": "Sample readings with s = 0.60 m. The μ column is worked out in step 3."
     }
    }
   ],
   "giang": [
    [
     "The angle changes, but mu stays the same for wood.",
     "Góc thay đổi nhưng μ của gỗ không đổi."
    ]
   ],
   "hoiGV": [
    [
     "Which surface is the most slippery?",
     "Mặt nào trơn nhất?",
     "Nhựa: μ nhỏ nhất, gia tốc lớn nhất."
    ]
   ],
   "meo": "Cột μ để trống trên phiếu, học sinh tự tính ở bước 3."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính hệ số ma sát bằng bảng tính",
    "en": "Work out the coefficient of friction in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Từ định luật 2 Newton trên mặt nghiêng: a = g(sinα − μcosα), suy ra μ = tanα − a/(g cosα).",
       "en": "From Newton's second law on the slope: a = g(sinα − μcosα), so μ = tanα − a/(g cosα)."
      },
      {
       "vi": "Nhập α, t vào bảng tính. Công thức: a = 2*s/t^2; μ = TAN(RADIANS(α)) − a/(9,78*COS(RADIANS(α))).",
       "en": "Enter α and t in a spreadsheet. Formulas: a = 2*s/t^2; μ = TAN(RADIANS(α)) − a/(9.78*COS(RADIANS(α)))."
      },
      {
       "vi": "So μ ở ba góc của cùng mặt gỗ. So μ của ba loại mặt.",
       "en": "Compare μ at the three angles for wood. Compare μ for the three surfaces."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: gỗ – gỗ μ ≈ 0,32 ở mọi góc; gỗ – nhôm 0,21; gỗ – nhựa 0,16. μ phụ thuộc vào cặp vật liệu, không phụ thuộc góc nghiêng.",
      "en": "Sample result: wood on wood μ ≈ 0.32 at every angle; wood on aluminium 0.21; wood on plastic 0.16. μ depends on the pair of materials, not on the angle."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật, một nhóm được μ gỗ – gỗ = 0,30; 0,34; 0,31. Kết luận?",
       "en": "Measuring for real, a group got μ for wood on wood = 0.30, 0.34 and 0.31. Conclusion?"
      },
      "chon": [
       {
        "vi": "μ ≈ 0,32, dao động do sai số và mặt gỗ không đều.",
        "en": "μ ≈ 0.32, scattered by measurement error and an uneven wooden surface."
       },
       {
        "vi": "μ tăng theo góc nghiêng.",
        "en": "μ increases with the angle."
       },
       {
        "vi": "Công thức sai.",
        "en": "The formula is wrong."
       },
       {
        "vi": "Không kết luận được.",
        "en": "Nothing can be concluded."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giá trị trung bình 0,32; độ lệch nhỏ, không theo một chiều. Mặt gỗ thật không nhẵn đều nên μ dao động.",
       "en": "The mean is 0.32 with a small spread and no trend. A real wooden surface is not perfectly even, so μ varies."
      }
     }
    }
   ],
   "giang": [
    [
     "Mu depends on the two materials in contact.",
     "μ phụ thuộc vào hai vật liệu tiếp xúc."
    ]
   ],
   "meo": "Năng lực số: dùng hàm TAN, COS, RADIANS trong bảng tính; nếu lớp chưa học lượng giác sâu, GV cho sẵn công thức."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Lực ma sát",
    "en": "Friction"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực ma sát trượt có độ lớn Fms = μN, μ là hệ số ma sát trượt (không có đơn vị), N là độ lớn áp lực (phản lực pháp tuyến).",
       "en": "Sliding friction has size Fms = μN, where μ is the coefficient of sliding friction (no unit) and N is the normal force."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Ma sát nghỉ: giữ vật đứng yên khi có lực khác tác dụng; độ lớn bằng lực đẩy cho tới một giá trị cực đại.",
       "en": "Static friction keeps an object at rest when another force acts; it matches the push up to a maximum value."
      },
      {
       "vi": "Ma sát trượt: xuất hiện khi vật trượt, ngược chiều chuyển động.",
       "en": "Sliding friction acts when an object slides, opposite to its motion."
      },
      {
       "vi": "Fms không phụ thuộc diện tích tiếp xúc và tốc độ (gần đúng); phụ thuộc vật liệu và tình trạng hai mặt tiếp xúc.",
       "en": "Fms does not depend on contact area or speed (approximately); it depends on the materials and the state of the surfaces."
      },
      {
       "vi": "Trên mặt nghiêng: N = mg cosα, vật bắt đầu trượt khi tanα > μ.",
       "en": "On a slope: N = mg cosα, and the object starts to slide when tanα > μ."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Friction equals mu times the normal force.",
     "Lực ma sát bằng μ nhân phản lực pháp tuyến."
    ]
   ],
   "lenh": [
    [
     "Say the formula in English with your partner.",
     "Nói công thức bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực pháp tuyến"
    ],
    [
     "slide",
     "/slaɪd/",
     "trượt"
    ]
   ],
   "meo": "Nhắc dự đoán bước 1: đáp án C, sẽ kiểm chứng thật ở bước 5."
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
      "vi": "Đẩy một thùng hàng 20 kg trượt trên sàn nằm ngang, hệ số ma sát trượt 0,30. Lấy g = 9,8 m/s². Tính lực ma sát.",
      "en": "A 20 kg box is pushed across a level floor. The coefficient of sliding friction is 0.30. Take g = 9.8 m/s². Find the friction."
     }
    },
    {
     "ds": [
      {
       "vi": "Sàn nằm ngang: N = mg = 20 · 9,8 = 196 N.",
       "en": "Level floor: N = mg = 20 × 9.8 = 196 N."
      },
      {
       "vi": "Fms = μN = 0,30 · 196 ≈ 59 N.",
       "en": "Fms = μN = 0.30 × 196 ≈ 59 N."
      },
      {
       "vi": "Muốn thùng trượt đều, phải đẩy với lực khoảng 59 N.",
       "en": "To keep the box moving steadily, you must push with about 59 N."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "On a level floor, the normal force equals the weight.",
     "Trên sàn ngang, phản lực bằng trọng lượng."
    ]
   ],
   "meo": "Lỗi hay gặp: thay N = m (20) thay vì mg."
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
      "vi": "Hỏi chatbot cách giảm ma sát khi kéo khối gỗ, nó trả lời: “Lực ma sát tỉ lệ với diện tích tiếp xúc. Đặt khối gỗ nằm trên mặt hẹp có diện tích bằng một nửa, lực ma sát giảm một nửa.”",
      "en": "Asked how to reduce friction when pulling a block, a chatbot said: “Friction is proportional to the contact area. Stand the block on a narrow face with half the area and the friction halves.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nhận định của AI",
       "en": "The AI's claim is"
      },
      "chon": [
       {
        "vi": "sai: ma sát trượt gần như không phụ thuộc diện tích tiếp xúc.",
        "en": "wrong: sliding friction hardly depends on contact area."
       },
       {
        "vi": "đúng hoàn toàn.",
        "en": "completely right."
       },
       {
        "vi": "đúng với mọi vật liệu.",
        "en": "right for every material."
       },
       {
        "vi": "chỉ đúng khi trời mưa.",
        "en": "right only when it rains."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Fms = μN chỉ phụ thuộc áp lực và vật liệu. Mặt hẹp có diện tích nhỏ hơn nhưng áp suất lớn hơn, hai hiệu ứng bù nhau.",
       "en": "Fms = μN depends only on the normal force and the materials. A narrow face has less area but more pressure, and the two effects cancel."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: kiểm chứng thật bằng lực kế, kéo khối gỗ trên mặt rộng và mặt hẹp, ghi hai số chỉ. Viết lại câu trả lời đúng cho AI kèm số liệu của nhóm.",
      "en": "Task: test it for real with a spring balance, pulling the block on its wide and narrow faces, and record both readings. Rewrite a correct answer for the AI with your group's data."
     }
    }
   ],
   "giang": [
    [
     "Do not trust the AI. Test it with an experiment.",
     "Đừng vội tin AI. Kiểm chứng bằng thí nghiệm."
    ]
   ],
   "meo": "AI: AI có thể lặp lại quan niệm sai phổ biến. Không có lực kế: dùng hộp bút trên quyển sách nghiêng, nghiêng dần đến khi trượt, so góc trượt của hai mặt."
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
       "vi": "Vật 4,0 kg trượt trên mặt ngang, μ = 0,25, g = 9,8 m/s². Lực ma sát trượt là",
       "en": "A 4.0 kg object slides on a level surface, μ = 0.25, g = 9.8 m/s². The sliding friction is"
      },
      "chon": [
       {
        "vi": "9,8 N.",
        "en": "9.8 N."
       },
       {
        "vi": "1,0 N.",
        "en": "1.0 N."
       },
       {
        "vi": "39 N.",
        "en": "39 N."
       },
       {
        "vi": "16 N.",
        "en": "16 N."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Fms = μmg = 0,25 · 4,0 · 9,8 = 9,8 N.",
       "en": "Fms = μmg = 0.25 × 4.0 × 9.8 = 9.8 N."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khối gỗ trên mặt gỗ nghiêng (μ = 0,32) bắt đầu trượt khi góc nghiêng vượt khoảng",
       "en": "A block on a wooden slope (μ = 0.32) starts to slide when the angle goes above about"
      },
      "chon": [
       {
        "vi": "18°.",
        "en": "18°."
       },
       {
        "vi": "32°.",
        "en": "32°."
       },
       {
        "vi": "45°.",
        "en": "45°."
       },
       {
        "vi": "10°.",
        "en": "10°."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vật trượt khi tanα > μ = 0,32 → α > 17,7° ≈ 18°. Kiểm tra trên mô phỏng: 15° đứng yên, 20° trượt.",
       "en": "It slides when tanα > μ = 0.32 → α > 17.7° ≈ 18°. Check on the simulation: at 15° it stays, at 20° it slides."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 18 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 18 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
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
    "vi": "Ma sát có lợi, ma sát có hại",
    "en": "Useful and harmful friction"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Phanh xe ngày mưa: nước làm μ giữa lốp và mặt đường giảm (từ khoảng 0,7 xuống 0,4), lực phanh cực đại giảm nên quãng đường phanh dài hơn.",
       "en": "Braking in the rain: water lowers μ between tyre and road (from about 0.7 to 0.4), so the largest braking force falls and the stopping distance grows."
      },
      {
       "vi": "Gai lốp, đế giày có rãnh: thoát nước, giữ ma sát nghỉ để không trượt.",
       "en": "Tyre treads and grooved soles drain water and keep static friction so you do not slip."
      },
      {
       "vi": "Ma sát có hại: mài mòn chi tiết máy; người ta tra dầu mỡ, dùng ổ bi để giảm ma sát.",
       "en": "Harmful friction wears machine parts; oil, grease and ball bearings reduce it."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao đi xe máy ngày mưa phải giảm tốc độ và giữ khoảng cách xa hơn?",
      "en": "Discuss: why should you ride a motorbike more slowly and keep a longer gap in the rain?"
     }
    }
   ],
   "giang": [
    [
     "Wet roads reduce friction, so stopping takes longer.",
     "Đường ướt làm giảm ma sát nên phanh cần đường dài hơn."
    ]
   ],
   "hoiGV": [
    [
     "Is friction always bad?",
     "Ma sát lúc nào cũng có hại sao?",
     "Không: không có ma sát ta không đi được, xe không phanh được."
    ]
   ],
   "meo": "Lồng ghép an toàn giao thông ngày mưa."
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
        "friction / frictional force",
        "lực ma sát"
       ],
       [
        "contact force",
        "lực tiếp xúc"
       ],
       [
        "static friction",
        "ma sát nghỉ"
       ],
       [
        "kinetic / sliding friction",
        "ma sát trượt"
       ],
       [
        "coefficient of friction",
        "hệ số ma sát"
       ],
       [
        "normal force",
        "lực pháp tuyến"
       ],
       [
        "rough surface",
        "bề mặt nhám"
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
       "vi": "Viết công thức lực ma sát trượt và nói bằng tiếng Anh.",
       "en": "Write the formula for sliding friction and say it in English."
      },
      {
       "vi": "Ma sát trượt có phụ thuộc diện tích tiếp xúc không?",
       "en": "Does sliding friction depend on contact area?"
      },
      {
       "vi": "m = 10 kg, μ = 0,2, sàn ngang, g = 10 m/s². Tính Fms.",
       "en": "m = 10 kg, μ = 0.2, level floor, g = 10 m/s². Find Fms."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: Fms = 0,2 · 10 · 10 = 20 N.",
      "en": "Answer to question 3: Fms = 0.2 × 10 × 10 = 20 N."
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
      "vi": "Bài sau: lực cản và lực nâng. Về nhà làm đề tự luyện Bài 18 trên Góc Lý Tin.",
      "en": "Next lesson: drag and lift. At home, do the Lesson 18 practice test on Góc Lý Tin."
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
