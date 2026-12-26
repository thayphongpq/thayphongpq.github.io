/* Bài giảng song ngữ – Vật lí 10 – Bài 18. Lực ma sát
   Nguồn:
   - PowerPoint của thầy trong thư mục "LÝ 10": "Bai 18 Ma sat.pptx" (62 MB) – CHƯA ĐỐI CHIẾU ĐƯỢC: công cụ đọc
     trả về rỗng, tệp quá 10 MB nên không tải được.
     Thay vào đó đã đọc phần chữ của "Bai 18 - Luc ma sat.pptx" (một bộ PowerPoint khác trên Drive của thầy, cùng thư mục
     với "Bai 17 - Trọng luc va luc cang.pptx", "Bai 19 - Lực cản và lực nâng.pptx"): khởi động cái tủ, ma sát nghỉ,
     thí nghiệm 1–2 (Bảng 18.1, 18.2), bảng hệ số ma sát, ví dụ xe đạp 86 kg, bài cái tủ 300 N, ma sát trong đời sống,
     ma sát lăn. Tiến trình bám theo bộ này và SGK Vật lí 10. Công thức, hình bị mất → dựng lại; mọi đáp số đã tính lại.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 16; năng lực số 1.1.NC1a, 1.3.NC1a, 3.1.NC1b; mục tiêu tích hợp AI
     (AI tối ưu vật liệu, điều khiển lực phanh trong giao thông tự hành); khung 3439 NLc, NLa.
   - Trang bài học bai/vl10-b18-luc-ma-sat.json (tên tiếng Anh, thuật ngữ, ví dụ kéo xiên).
   Hình: do-thi-ma-sat.svg, keo-xien.svg là bản sao (song ngữ) của ../bai/hinh/vl10-b18-do-thi-ma-sat.svg, vl10-b18-keo-xien.svg;
   hình khác tự vẽ trong thư mục vl10-bai18/ (sơ đồ minh hoạ, không phải hình SGK).
   Rà soát 13/12/2026: kiểm lại kiến thức, tiếng Anh và mọi phép tính (đều đúng: −4 m/s², 344 N, μ = 0,4; 295 N < 300 N;
   N = 75 N, 18,75 N, 2,46 m/s²; 16,97 N, 3,39 N, 3,20 m/s²; 29 – 41 – 204 m; μ = 0,3; 40 m). Sửa: lời chào slide cuối
   “Drag and lift.”; slide cái tủ “bốn lực” → “năm lực” (F₁, F₂, F_msn, N, P), thêm hình mới tu-ao.svg; ghi chú slide 6 trước ghi
   “slide 15 (ma sát lăn)” → slide 18. Hình: do-thi-ma-sat, keo-xien chép về thư mục bài, song ngữ, bỏ chỉ số tspan bị lệch
   khi kết xuất; do-thi-fms-n bỏ kí hiệu ∝ (lỗi phông). Thêm slide 13 (them) thí nghiệm: PhET Forces and Motion: Basics,
   video Flipping Physics; đánh số lại slide 14–26 và các tham chiếu; thêm khbd (9 hoạt động).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Chỉnh phut: slide 3 (2→1), 5 ô chữ (6→5) để tiết 1 đủ 45 phút; ghép thẻ (slide 23): “normal force” = “lực pháp tuyến” theo bảng từ.
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Thầy/cô nên kiểm tra lại:
   - Nên đối chiếu với PowerPoint "Bai 18 Ma sat.pptx" của thư mục LÝ 10 (không đọc được) – nếu có hoạt động/bài tập
     riêng thì bổ sung.
   - Số liệu thí nghiệm ở Bảng 18.1, 18.2 và đồ thị F_ms – N là SỐ LIỆU MINH HOẠ (μ = 0,25), khi dạy dùng số đo của lớp.
   - Bảng hệ số ma sát lấy theo PowerPoint tham khảo (gỗ–gỗ 0,20; thép–thép khô 0,57…); nếu SGK in khác thì sửa theo SGK.
   - Câu hỏi “điều nào không đúng về ma sát nghỉ” (PowerPoint): phương án A gốc “luôn xuất hiện ở bề mặt tiếp xúc” dễ gây
     hiểu nhầm (cũng sai) → sửa thành “xuất hiện khi vật có xu hướng chuyển động nhưng chưa chuyển động”; đáp án C.
   - Bài mặt phẳng nghiêng (2 kg, 30°, μ = 0,2) thêm theo yêu cầu Phụ lục I, không có trong PowerPoint. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (14'), HĐ2.2. (25'), HĐ2.3. (13'), HĐ3. (20'), HĐ4. (12'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai18",
 "tomTat": "../#/bai/bai-18-luc-ma-sat",
 "tieuDe": {
  "vi": "Bài 18. Lực ma sát",
  "en": "Lesson 18. Friction"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 16 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Mỗi nhóm: lực kế (GHĐ 1,0 N, ĐCNN 0,01 N), 3 khối gỗ hình hộp giống nhau, tấm mặt gỗ, tấm mặt giấy (Thí nghiệm 1, 2).",
     "en": "For each group: a force meter (range 1.0 N, smallest division 0.01 N), three identical wooden blocks, a wooden board and a paper sheet (Experiments 1 and 2)."
    },
    {
     "vi": "Vật thật minh hoạ: ổ bi, bánh xe nhỏ, con lăn (bút chì tròn), chai dầu bôi trơn; Phiếu học tập, phiếu chấm infographic.",
     "en": "Real objects: a ball bearing, a small wheel, rollers (round pencils), a bottle of oil; worksheets and the infographic scoring sheet."
    },
    {
     "vi": "Máy tính hoặc điện thoại có bảng tính (Excel, Google Sheets) để xử lí số liệu Thí nghiệm 2.",
     "en": "A computer or phone with a spreadsheet (Excel, Google Sheets) for the Experiment 2 data."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, thước kẻ, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, ruler, calculator."
    },
    {
     "vi": "Ôn định luật 1, 2, 3 Newton, trọng lực và lực căng (Bài 14–17); mỗi nhóm một điện thoại để tìm thông tin và làm infographic (làm ở nhà nếu lớp không có mạng).",
     "en": "Review Newton's laws, weight and tension (Lessons 14–17); one phone per group to search and make the infographic (at home if there is no Internet in class)."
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
     "vi": "Hoạt động 1. Mở đầu: Vì sao đẩy mãi mà thùng hàng không đi? (6 phút)",
     "en": "Activity 1. Warm-up: why won't the crate move however hard we push? (6 min)"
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
     "vi": "Ôn kiến thức Bài 16–17; nêu được vấn đề: vì sao đẩy mà tủ không chuyển động; tạo hứng thú vào bài.",
     "en": "Review Lessons 16–17; raise the question of why a pushed wardrobe does not move; get students interested."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI (slide 2–3); bảng từ vựng theo tài liệu tập huấn (slide 4); trò chơi ô chữ, từ khoá FRICTION (slide 5); ba câu hỏi về cái tủ (slide 6).",
     "en": "Objectives, digital skills and AI; the vocabulary list (slide 4); the crossword with the keyword FRICTION; three questions about the wardrobe."
    },
    "sanPham": {
     "vi": "Ô chữ được giải, từ khoá FRICTION; dự đoán ban đầu của học sinh về cái tủ (ghi góc bảng).",
     "en": "The solved crossword and the keyword FRICTION; students' first ideas about the wardrobe (on the board)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút). Chia lớp 4 đội giải ô chữ (slide 5, 5 phút): “Choose a row number.” Slide 6: nêu tình huống cái tủ, hỏi “Why won't the wardrobe move?”.",
      "en": "T introduces the lesson, the objectives, digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). T divides the class into 4 teams to solve the crossword (slide 5, 5 minutes): “Choose a row number.” Slide 6: T presents the wardrobe situation and asks “Why won't the wardrobe move?”.",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 18: friction.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 18: Lực ma sát."
       ],
       [
        "First, here is a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's play a crossword. Choose a row number.",
        "Bây giờ chơi ô chữ. Chọn một hàng ngang."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hàng, trả lời; học sinh thảo luận cặp về ba câu hỏi cái tủ, ghi dự đoán.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the teams choose rows and answer; Ss discuss the three wardrobe questions in pairs and write down their predictions.",
      "noi": [
       [
        "Listen and repeat: friction, coefficient of friction, lubricant.",
        "Nghe và nhắc lại: friction, coefficient of friction, lubricant."
       ],
       [
        "Discuss with your partner. What do you think?",
        "Thảo luận với bạn bên cạnh. Em nghĩ thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội đoán được từ khoá FRICTION được thưởng điểm; 2–3 cặp nêu dự đoán.",
      "en": "The team that guesses the keyword FRICTION gets bonus points; 2–3 pairs share their predictions.",
      "noi": [
       [
        "What is the keyword? Spell it, please.",
        "Từ khoá là gì? Em đánh vần nhé."
       ],
       [
        "I think the wardrobe doesn't move because …",
        "Em nghĩ cái tủ không chuyển động vì …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên góc bảng, chưa chốt; dẫn vào mục I: lực cản tủ là lực ma sát nghỉ.",
      "en": "T writes the predictions in a corner of the board without concluding yet; leads in to Part I: the force that stops the wardrobe is static friction.",
      "noi": [
       [
        "Let's find out which force stops the wardrobe.",
        "Cùng tìm hiểu lực nào giữ cái tủ lại."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Lực ma sát nghỉ (14 phút)",
     "en": "Activity 2.1. Static friction (14 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được điều kiện xuất hiện, phương, chiều, độ lớn của ma sát nghỉ; biết ma sát nghỉ có giá trị cực đại và lớn hơn ma sát trượt.",
     "en": "State when static friction appears, its line, direction and size; know it has a maximum that is bigger than sliding friction."
    },
    "noiDung": {
     "vi": "Ghi nhớ đặc điểm ma sát nghỉ, câu hỏi “điều nào không đúng”; hoạt động tăng dần lực đẩy (a)–(b)–(c), đồ thị hộp 5 kg (cực đại 12 N, trượt 10 N); câu hỏi xoa tay, vali trên băng chuyền.",
     "en": "Features of static friction and a quiz; the push-harder activity (a)–(b)–(c) with the 5 kg box graph (maximum 12 N, sliding 10 N); rubbing hands and a suitcase on a belt."
    },
    "sanPham": {
     "vi": "Ghi nhớ trong vở; đáp án câu hỏi (C); nhận xét: ma sát trượt nhỏ hơn ma sát nghỉ cực đại.",
     "en": "Notes in notebooks; the quiz answer (C); the idea that sliding friction is less than maximum static friction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV đặt hộp trên bàn, đẩy nhẹ rồi mạnh dần, hỏi “Why doesn't it move?” (slide 7). Slide 8: giao cặp đôi đọc đồ thị và trả lời (a)–(b)–(c).",
      "en": "T puts a box on the desk, pushes it gently and then harder, and asks “Why doesn't it move?” (slide 7). Slide 8: T asks pairs to read the graph and answer (a)–(b)–(c).",
      "noi": [
       [
        "I push the box, but it doesn't move. Why?",
        "Thầy/cô đẩy cái hộp nhưng nó không chuyển động. Vì sao?"
       ],
       [
        "Work in pairs. Read the graph and answer questions a, b and c.",
        "Làm việc theo cặp. Đọc đồ thị và trả lời câu a, b, c."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, đọc đồ thị, chỉ ra đoạn ma sát nghỉ và đoạn ma sát trượt; làm câu hỏi nhanh.",
      "en": "Ss observe, read the graph and point out the static friction part and the sliding friction part; they answer the quick question.",
      "noi": [
       [
        "Where on the graph does the box start to slide?",
        "Trên đồ thị, hộp bắt đầu trượt ở đâu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh chỉ trên đồ thị điểm 12 N và đoạn 10 N; lớp chọn đáp án.",
      "en": "One S points to the 12 N point and the 10 N part on the graph; the class chooses the answer.",
      "noi": [
       [
        "Come to the board and show us the maximum static friction.",
        "Em lên bảng chỉ ma sát nghỉ cực đại."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đặc điểm ma sát nghỉ; quay lại cái tủ: tủ đứng yên vì lực đẩy chưa vượt ma sát nghỉ cực đại.",
      "en": "T finalises the features of static friction; back to the wardrobe: it stays at rest because the push has not exceeded the maximum static friction.",
      "noi": [
       [
        "Static friction acts when an object has a tendency to slide but remains at rest.",
        "Ma sát nghỉ xuất hiện khi vật có xu hướng trượt nhưng vẫn đứng yên."
       ],
       [
        "The maximum static friction is greater than the sliding friction.",
        "Ma sát nghỉ cực đại lớn hơn ma sát trượt."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Khảo sát lực ma sát trượt (25 phút)",
     "en": "Activity 2.2. Investigating sliding friction (25 min)"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Làm thí nghiệm, rút ra các yếu tố ảnh hưởng đến ma sát trượt; xử lí số liệu bằng bảng tính [1.3.NC1a]; viết được F_mst = μN; trung thực khi ghi số liệu.",
     "en": "Do the experiments and find what sliding friction depends on; process data in a spreadsheet [1.3.NC1a]; write F = μN; record data honestly."
    },
    "noiDung": {
     "vi": "TN 1: kéo mặt tiếp xúc dưới khối gỗ, đổi vật liệu và diện tích (Bảng 18.1); TN 2: 1, 2, 3 khối gỗ, đồ thị F_mst theo N, hệ số góc = μ (Bảng 18.2); công thức, bảng hệ số ma sát.",
     "en": "Experiment 1: change the material and the contact area (Table 18.1); Experiment 2: 1, 2 and 3 blocks, a graph of friction against N, slope = μ (Table 18.2); the formula and the table of μ."
    },
    "sanPham": {
     "vi": "Bảng 18.1, 18.2 có số đo của nhóm; tệp bảng tính có biểu đồ và đường xu hướng; kết luận: F_mst phụ thuộc vật liệu, tình trạng bề mặt, áp lực, không phụ thuộc diện tích.",
     "en": "Tables 18.1 and 18.2 with group data; a spreadsheet with a chart and trendline; the conclusion about what friction depends on."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát dụng cụ, giao nhóm 4 làm TN 1 (slide 9, 6 phút): “Pull the surface slowly and steadily.” Slide 10: làm TN 2, nhập số liệu vào bảng tính, vẽ đồ thị (6 phút). Slide 11: giao học sinh rút ra công thức từ hệ số góc.",
      "en": "T hands out the equipment and asks groups of four to do Experiment 1 (slide 9, 6 minutes): “Pull the surface slowly and steadily.” Slide 10: Ss do Experiment 2, enter the data in a spreadsheet and plot a graph (6 minutes). Slide 11: T asks Ss to find the formula from the gradient.",
      "noi": [
       [
        "Work in groups of four. Pull the surface slowly and steadily.",
        "Làm việc nhóm bốn. Kéo mặt tiếp xúc chậm và đều."
       ],
       [
        "Repeat the measurement three times and take the average.",
        "Đo ba lần và lấy giá trị trung bình."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo 3 lần, ghi bảng; một bạn nhập bảng tính, dùng =AVERAGE, vẽ biểu đồ phân tán; cả nhóm tính μ.",
      "en": "Groups measure three times and record the readings; one S enters them in the spreadsheet, uses =AVERAGE and plots a scatter graph; the whole group calculates μ.",
      "noi": [
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ],
       [
        "Plot friction against the normal force and draw the line of best fit.",
        "Vẽ đồ thị lực ma sát theo áp lực và kẻ đường phù hợp nhất."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm chiếu bảng tính, so sánh μ các nhóm; nhóm khác nhận xét sai số.",
      "en": "Two groups show their spreadsheets and compare the values of μ; other groups comment on the errors.",
      "noi": [
       [
        "What is the gradient of your graph? What does it tell us?",
        "Hệ số góc đồ thị của nhóm em là bao nhiêu? Nó cho biết gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: F_mst = μN, μ không có đơn vị, phụ thuộc cặp vật liệu; đọc bảng μ (cao su – bê tông khô 0,7; trên băng 0,1).",
      "en": "T finalises: F = μN; μ has no unit and depends on the pair of materials; T reads the table of μ (rubber on dry concrete 0.7; on ice 0.1).",
      "noi": [
       [
        "The sliding friction equals mu times N.",
        "Lực ma sát trượt bằng muy nhân N."
       ],
       [
        "Friction does not depend on the contact area.",
        "Ma sát không phụ thuộc diện tích tiếp xúc."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Công thức lực ma sát trượt (13 phút)",
     "en": "Activity 2.3. The formula for sliding friction (13 min)"
    },
    "slide": [
     11,
     13
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Làm thí nghiệm, rút ra các yếu tố ảnh hưởng đến ma sát trượt; xử lí số liệu bằng bảng tính [1.3.NC1a]; viết được F_mst = μN; trung thực khi ghi số liệu. Giải thích nguyên nhân gây ma sát dựa vào bề mặt tiếp xúc; vẽ được vectơ lực ma sát trượt; kiểm chứng kết luận bằng mô phỏng và video.",
     "en": "Do the experiments and find what sliding friction depends on; process data in a spreadsheet [1.3.NC1a]; write F = μN; record data honestly. Explain the cause of friction from the surfaces; draw the friction vector; check the conclusions with a simulation and a video."
    },
    "noiDung": {
     "vi": "TN 1: kéo mặt tiếp xúc dưới khối gỗ, đổi vật liệu và diện tích (Bảng 18.1); TN 2: 1, 2, 3 khối gỗ, đồ thị F_mst theo N, hệ số góc = μ (Bảng 18.2); công thức, bảng hệ số ma sát. Hình bề mặt phóng to; quy tắc vẽ F⃗_mst; mô phỏng PhET “Forces and Motion: Basics” (màn hình Ma sát) và video Flipping Physics vẽ đồ thị lực ma sát theo N.",
     "en": "Experiment 1: change the material and the contact area (Table 18.1); Experiment 2: 1, 2 and 3 blocks, a graph of friction against N, slope = μ (Table 18.2); the formula and the table of μ. The magnified surfaces; how to draw the friction vector; the PhET Friction screen and the Flipping Physics friction-graph video."
    },
    "sanPham": {
     "vi": "Bảng 18.1, 18.2 có số đo của nhóm; tệp bảng tính có biểu đồ và đường xu hướng; kết luận: F_mst phụ thuộc vật liệu, tình trạng bề mặt, áp lực, không phụ thuộc diện tích. Hình vẽ vectơ ma sát trong vở; dự đoán và kết quả quan sát mô phỏng, video.",
     "en": "Tables 18.1 and 18.2 with group data; a spreadsheet with a chart and trendline; the conclusion about what friction depends on. Friction vectors drawn in notebooks; predictions and observations from the simulation and the video."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát dụng cụ, giao nhóm 4 làm TN 1 (slide 9, 6 phút): “Pull the surface slowly and steadily.” Slide 10: làm TN 2, nhập số liệu vào bảng tính, vẽ đồ thị (6 phút). Slide 11: giao học sinh rút ra công thức từ hệ số góc. GV chiếu hình bề mặt phóng to, hỏi “What causes friction?” (slide 12); giao mỗi học sinh vẽ vectơ ma sát cho một vật trượt sang phải. Slide 13 (nếu còn giờ, hoặc giao về nhà): yêu cầu dự đoán trước rồi mới chạy mô phỏng, chiếu video.",
      "en": "T hands out the equipment and asks groups of four to do Experiment 1 (slide 9, 6 minutes): “Pull the surface slowly and steadily.” Slide 10: Ss do Experiment 2, enter the data in a spreadsheet and plot a graph (6 minutes). Slide 11: T asks Ss to find the formula from the gradient. T shows the magnified surfaces and asks “What causes friction?” (slide 12); asks each S to draw the friction vector on an object sliding to the right. Slide 13 (if there is time, or as homework): Ss predict first, then T runs the simulation and shows the video.",
      "noi": [
       [
        "Work in groups of four. Pull the surface slowly and steadily.",
        "Làm việc nhóm bốn. Kéo mặt tiếp xúc chậm và đều."
       ],
       [
        "Repeat the measurement three times and take the average.",
        "Đo ba lần và lấy giá trị trung bình."
       ],
       [
        "Look at the surfaces under a microscope. What causes friction?",
        "Nhìn bề mặt dưới kính hiển vi. Nguyên nhân gây ra ma sát là gì?"
       ],
       [
        "Draw the friction on a box sliding to the right.",
        "Vẽ lực ma sát tác dụng lên hộp đang trượt sang phải."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo 3 lần, ghi bảng; một bạn nhập bảng tính, dùng =AVERAGE, vẽ biểu đồ phân tán; cả nhóm tính μ. Học sinh vẽ vectơ; quan sát mô phỏng, ghi lực đẩy lúc thùng bắt đầu trượt và lực ma sát khi trượt.",
      "en": "Groups measure three times and record the readings; one S enters them in the spreadsheet, uses =AVERAGE and plots a scatter graph; the whole group calculates μ. Ss draw the vector; they watch the simulation and record the push when the crate starts to slide and the friction while it slides.",
      "noi": [
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ],
       [
        "Plot friction against the normal force and draw the line of best fit.",
        "Vẽ đồ thị lực ma sát theo áp lực và kẻ đường phù hợp nhất."
       ],
       [
        "Let's make a prediction before we run the simulation.",
        "Hãy dự đoán trước khi chạy mô phỏng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai nhóm chiếu bảng tính, so sánh μ các nhóm; nhóm khác nhận xét sai số. Một học sinh lên bảng vẽ; lớp so sánh kết quả mô phỏng với đồ thị slide 8.",
      "en": "Two groups show their spreadsheets and compare the values of μ; other groups comment on the errors. One S draws on the board; the class compares the simulation results with the graph on slide 8.",
      "noi": [
       [
        "What is the gradient of your graph? What does it tell us?",
        "Hệ số góc đồ thị của nhóm em là bao nhiêu? Nó cho biết gì?"
       ],
       [
        "Which way does the friction point? Why?",
        "Lực ma sát hướng về phía nào? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: F_mst = μN, μ không có đơn vị, phụ thuộc cặp vật liệu; đọc bảng μ (cao su – bê tông khô 0,7; trên băng 0,1). GV chốt đặc điểm vectơ ma sát trượt (điểm đặt, phương, chiều) và nguyên nhân (lồi lõm, bám dính); giao chuẩn bị bài tập cho tiết 2.",
      "en": "T finalises: F = μN; μ has no unit and depends on the pair of materials; T reads the table of μ (rubber on dry concrete 0.7; on ice 0.1). T finalises the features of the sliding friction vector (point of application, line, direction) and its causes (bumps and sticking between the surfaces); Ss prepare the problems for period 2.",
      "noi": [
       [
        "The sliding friction equals mu times N.",
        "Lực ma sát trượt bằng muy nhân N."
       ],
       [
        "Friction does not depend on the contact area.",
        "Ma sát không phụ thuộc diện tích tiếp xúc."
       ],
       [
        "Sliding friction acts opposite to the motion of the object.",
        "Ma sát trượt ngược chiều chuyển động của vật."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (20 phút)",
     "en": "Activity 3. Practice (20 min)"
    },
    "slide": [
     14,
     18
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng F_mst = μN và định luật 2 Newton giải bài toán vật chuyển động có ma sát trên mặt ngang và mặt phẳng nghiêng; vẽ sơ đồ lực tỉ mỉ. Củng cố kiến thức và thuật ngữ tiếng Anh về lực ma sát; luyện tính nhanh μ, F_mst.",
     "en": "Use F = μN and Newton's second law for motion with friction on level ground and on a slope; draw force diagrams carefully. Consolidate knowledge and English terms on friction; practise quick calculations of μ and friction."
    },
    "noiDung": {
     "vi": "Xe đạp 86 kg (a = −4 m/s², F_mst = 344 N, μ = 0,4); cái tủ 295 N < 300 N, không dịch chuyển; kéo xiên 10 kg (N = 75 N, F_mst = 18,75 N, a ≈ 2,46 m/s²); mặt phẳng nghiêng 30°, μ = 0,2 (a ≈ 3,20 m/s²). Trò chơi hộp quà (vật 4 kg kéo đều 12 N → μ = 0,3; ma sát không phụ thuộc diện tích; tủ 80 N…); ghép thẻ Anh – Việt; đúng hay sai (phần thêm).",
     "en": "The 86 kg bike (a = −4 m/s², 344 N, μ = 0.4); the wardrobe (295 N < 300 N); the angled pull (N = 75 N, 18.75 N, a ≈ 2.46 m/s²); the 30° slope, μ = 0.2 (a ≈ 3.20 m/s²). The mystery-box game (4 kg pulled steadily with 12 N → μ = 0.3; contact area; the 80 N push…); English–Vietnamese matching; true or false (extra)."
    },
    "sanPham": {
     "vi": "Lời giải trong vở có sơ đồ lực và đáp số đúng; hình năm lực tác dụng lên tủ. Điểm các đội; các cặp thẻ ghép đúng.",
     "en": "Solutions with force diagrams and correct answers; the five forces on the wardrobe. Team scores; correctly matched cards."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn ví dụ xe đạp theo các bước (slide 14). Giao cặp đôi bài cái tủ (slide 15, 4 phút), nhóm 4 bài kéo xiên và mặt phẳng nghiêng (slide 16–17, mỗi bài 5 phút): “Draw the forces first.” GV chia đội chơi hộp quà (slide 18, 5 phút): “Pick a box.” Slide 23: ghép thẻ theo cặp – kiểm tra nhanh 5 từ khoá của bảng từ vựng (2 phút). Slide 24 (nếu còn giờ): đúng hay sai.",
      "en": "T guides Ss through the bicycle example step by step (slide 14). T gives the wardrobe problem to pairs (slide 15, 4 minutes) and the angled pull and the slope problems to groups of four (slides 16–17, 5 minutes each): “Draw the forces first.” T divides the class into teams for the mystery boxes (slide 18, 5 minutes): “Pick a box.” Slide 23: pairs match the cards – a quick check of 5 key words from the vocabulary list (2 minutes). Slide 24 (if there is time): true or false.",
      "noi": [
       [
        "Let's look at a worked example: a cyclist brakes.",
        "Cùng xem bài ví dụ: người đi xe đạp hãm phanh."
       ],
       [
        "Draw the forces first.",
        "Vẽ các lực trước."
       ],
       [
        "Pick a box, please.",
        "Mời đội chọn một hộp."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ sơ đồ lực, chọn hệ trục, viết định luật 2 Newton, tính N, F_mst, a. Các đội chọn hộp, giải nhanh; cặp đôi ghép thuật ngữ.",
      "en": "Ss draw the force diagram, choose the axes, write Newton's second law and calculate N, the friction force and a. Teams choose boxes and solve quickly; pairs match the terms.",
      "noi": [
       [
        "First find the normal force, then the friction.",
        "Trước hết tìm áp lực, rồi tính lực ma sát."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm lên bảng trình bày; nhóm khác nhận xét, so đáp số. Đội trả lời đúng mở quà; GV gọi ngẫu nhiên học sinh đọc thuật ngữ.",
      "en": "Group representatives present on the board; other groups comment and compare answers. A team with a correct answer opens its prize; T calls on random Ss to read the terms.",
      "noi": [
       [
        "Do you agree with this answer? Why or why not?",
        "Em có đồng ý với đáp án này không? Vì sao?"
       ],
       [
        "Can you say “coefficient of friction”?",
        "Em đọc “coefficient of friction” được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các bước giải: vẽ lực – chọn trục – chiếu – tính N – tính F_mst = μN – tính a. Lưu ý N khác P khi có lực xiên hoặc mặt nghiêng. GV sửa nhanh câu sai, nhấn mạnh lỗi hay gặp: nhầm N với P, nghĩ ma sát phụ thuộc diện tích.",
      "en": "T finalises the steps: draw the forces – choose the axes – resolve – find N – find the friction F = μN – find a. Note that N is not equal to P when there is an angled force or a slope. T quickly corrects wrong answers and highlights common mistakes: confusing N with P and thinking that friction depends on the contact area.",
      "noi": [
       [
        "On a slope, the normal force is not equal to the weight.",
        "Trên mặt phẳng nghiêng, áp lực không bằng trọng lượng."
       ],
       [
        "Remember: N is not always equal to P.",
        "Nhớ: N không phải lúc nào cũng bằng P."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: ma sát có lợi hay có hại? (12 phút)",
     "en": "Activity 4. Application: is friction helpful or harmful? (12 min)"
    },
    "slide": [
     19,
     26
    ],
    "tiet": 2,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Nhận diện ma sát lăn; nêu vai trò có ích, có hại của ma sát và cách làm tăng, giảm ma sát trong giao thông, máy móc. Tìm kiếm, lọc thông tin về vật liệu ma sát thấp hoặc biện pháp tăng ma sát [1.1.NC1a]; thiết kế infographic [3.1.NC1b]; kiểm chứng câu trả lời của AI bằng công thức [NLc, NLa]. Củng cố kiến thức và thuật ngữ tiếng Anh về lực ma sát; luyện tính nhanh μ, F_mst. Hệ thống lại kiến thức bài; biết nhiệm vụ về nhà.",
     "en": "Recognise rolling friction; give useful and harmful effects of friction and ways to increase or reduce it in traffic and machines. Search and filter information on low-friction materials or ways to increase friction [1.1.NC1a]; design an infographic [3.1.NC1b]; check an AI answer with a formula [NLc, NLa]. Consolidate knowledge and English terms on friction; practise quick calculations of μ and friction. Sum up the lesson; know the homework."
    },
    "noiDung": {
     "vi": "Ma sát lăn nhỏ hơn nhiều ma sát trượt (ổ bi, bánh xe, con lăn); trả lời câu hỏi cái tủ; bảng có ích – có hại; câu hỏi ô tô phanh trên đường ướt. Nhiệm vụ và tiêu chí infographic; sơ đồ AI dự báo μ và ABS; quãng đường trượt từ 72 km/h: 29 m, 41 m, 204 m; câu trả lời AI sai (“gấp 2 lần”) và cách kiểm chứng (gấp 7 lần). Trò chơi hộp quà (vật 4 kg kéo đều 12 N → μ = 0,3; ma sát không phụ thuộc diện tích; tủ 80 N…); ghép thẻ Anh – Việt; đúng hay sai (phần thêm). Ba loại ma sát, công thức F_mst = μN, cách tăng, giảm ma sát; hoàn thành infographic, tệp bảng tính TN 2, bài kéo xiên, bài tập SGK; chuẩn bị Bài 19.",
     "en": "Rolling friction is much smaller (bearings, wheels, rollers); back to the wardrobe; the useful–harmful table; braking on a wet road. The infographic task and criteria; AI predicting μ and ABS; sliding distances from 72 km/h: 29 m, 41 m, 204 m; the wrong AI answer (“twice”) and the check (seven times). The mystery-box game (4 kg pulled steadily with 12 N → μ = 0.3; contact area; the 80 N push…); English–Vietnamese matching; true or false (extra). Three kinds of friction, F = μN, how to increase or reduce friction; finish the infographic, the Experiment 2 spreadsheet, the angled-pull problem and textbook exercises; prepare Lesson 19."
    },
    "sanPham": {
     "vi": "Bảng có ích – có hại trong vở với ví dụ của học sinh; đáp án các câu hỏi nhanh. Phác thảo infographic của nhóm (hoàn thiện ở nhà); phép tính kiểm chứng s_băng / s_khô = 7. Điểm các đội; các cặp thẻ ghép đúng. Sơ đồ tóm tắt trong vở; nhiệm vụ về nhà được ghi lại.",
     "en": "The useful–harmful table with students' own examples; quiz answers. Each group's infographic draft (finished at home); the check s_ice / s_dry = 7. Team scores; correctly matched cards. A summary map in notebooks; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho học sinh cầm ổ bi, đẩy hộp trên bút chì tròn (slide 19); giao nhóm điền bảng có ích – có hại (slide 20, 4 phút). GV giao nhiệm vụ infographic và tiêu chí chấm (slide 21, 4 phút). Slide 22: chiếu câu trả lời của trợ lí AI, hỏi “Is the AI right? Check it.” GV chia đội chơi hộp quà (slide 18, 5 phút): “Pick a box.” Slide 23: ghép thẻ theo cặp – kiểm tra nhanh 5 từ khoá của bảng từ vựng (2 phút). Slide 24 (nếu còn giờ): đúng hay sai. GV chiếu slide tổng kết (slide 25), yêu cầu học sinh nêu ba điều đã học: “Tell me three things you learnt today.”",
      "en": "T lets Ss hold a ball bearing and push a box on round pencils (slide 19); asks groups to complete the useful–harmful table (slide 20, 4 minutes). T gives the infographic task and the scoring criteria (slide 21, 4 minutes). Slide 22: T shows an AI assistant's answer and asks “Is the AI right? Check it.” T divides the class into teams for the mystery boxes (slide 18, 5 minutes): “Pick a box.” Slide 23: pairs match the cards – a quick check of 5 key words from the vocabulary list (2 minutes). Slide 24 (if there is time): true or false. T shows the summary slide (slide 25) and asks Ss to say three things they have learnt: “Tell me three things you learnt today.”",
      "noi": [
       [
        "Push the box on the pencils. Is it easier?",
        "Đẩy hộp trên những cây bút chì. Có dễ hơn không?"
       ],
       [
        "In groups, give examples of useful and harmful friction.",
        "Theo nhóm, nêu ví dụ ma sát có ích và có hại."
       ],
       [
        "Your group will make an infographic: “Friction – friend or enemy?”.",
        "Nhóm em sẽ làm infographic “Ma sát – bạn hay thù?”."
       ],
       [
        "Is the AI right? Check it with the formula.",
        "AI nói đúng không? Kiểm chứng bằng công thức."
       ],
       [
        "Pick a box, please.",
        "Mời đội chọn một hộp."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa của nó."
       ],
       [
        "Tell me three things you learnt today.",
        "Hãy nói ba điều em đã học hôm nay."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh so sánh đẩy hộp trực tiếp và đẩy trên con lăn; nhóm kể ví dụ, đề xuất cách làm tăng, giảm ma sát. Nhóm phân công tìm kiếm, phác thảo bố cục; cá nhân tính quãng đường trượt theo s = v²/(2μg). Các đội chọn hộp, giải nhanh; cặp đôi ghép thuật ngữ. Học sinh nêu ý, ghi nhiệm vụ về nhà.",
      "en": "Ss compare pushing the box directly and on rollers; groups give examples and suggest ways to increase or reduce friction. Groups share out the searching and sketch the layout; each S calculates the sliding distance with s = v²/(2μg). Teams choose boxes and solve quickly; pairs match the terms. Ss give their ideas and write down the homework.",
      "noi": [
       [
        "How can we reduce friction? Use a lubricant or wheels.",
        "Làm thế nào để giảm ma sát? Dùng chất bôi trơn hoặc bánh xe."
       ],
       [
        "Write down your sources.",
        "Ghi lại nguồn tin."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ],
       [
        "Write down your homework, please.",
        "Các em ghi bài tập về nhà."
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi nhóm nêu một ví dụ có ích, một ví dụ có hại; lớp chọn đáp án câu hỏi đường ướt. Hai học sinh trình bày phép kiểm chứng; nhóm nêu nguồn tin dự định dùng. Đội trả lời đúng mở quà; GV gọi ngẫu nhiên học sinh đọc thuật ngữ. 2–3 học sinh tóm tắt bằng tiếng Việt hoặc tiếng Anh.",
      "en": "Each group gives one useful and one harmful example; the class chooses the answer to the wet-road question. Two Ss present their check; groups say which sources they plan to use. A team with a correct answer opens its prize; T calls on random Ss to read the terms. 2–3 Ss sum up in Vietnamese or English.",
      "noi": [
       [
        "Give me one example of useful friction.",
        "Cho một ví dụ về ma sát có ích."
       ],
       [
        "How many times longer is the sliding distance on ice?",
        "Quãng đường trượt trên băng dài gấp mấy lần?"
       ],
       [
        "Can you say “coefficient of friction”?",
        "Em đọc “coefficient of friction” được không?"
       ],
       [
        "You can say it in Vietnamese first, then we'll try in English.",
        "Em có thể nói bằng tiếng Việt trước, rồi ta thử bằng tiếng Anh."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lắp bánh xe cho tủ để thay ma sát trượt bằng ma sát lăn; ma sát vừa có ích vừa có hại, tuỳ mục đích mà tăng hay giảm. GV chốt: luôn kiểm chứng câu trả lời của AI bằng kiến thức vật lí; ABS giữ bánh xe lăn để tận dụng ma sát nghỉ, xe dừng ngắn và không bị trượt. GV sửa nhanh câu sai, nhấn mạnh lỗi hay gặp: nhầm N với P, nghĩ ma sát phụ thuộc diện tích. GV nhận xét tiết học, nhắc hạn nộp infographic và giới thiệu Bài 19 (lực cản và lực nâng); chào lớp (slide 26).",
      "en": "T concludes: put wheels on the wardrobe to replace sliding friction with rolling friction; friction can be useful or harmful, so we increase or reduce it depending on the purpose. T concludes: always check an AI answer with physics; ABS keeps the wheels rolling to use static friction, so the car stops in a shorter distance without skidding. T quickly corrects wrong answers and highlights common mistakes: confusing N with P and thinking that friction depends on the contact area. T comments on the lesson, reminds Ss of the infographic deadline and introduces Lesson 19 (drag and lift); T says goodbye (slide 26).",
      "noi": [
       [
        "Rolling friction is much smaller than sliding friction.",
        "Ma sát lăn nhỏ hơn nhiều so với ma sát trượt."
       ],
       [
        "Always check the AI's answer with physics.",
        "Luôn kiểm chứng câu trả lời của AI bằng kiến thức vật lí."
       ],
       [
        "Remember: N is not always equal to P.",
        "Nhớ: N không phải lúc nào cũng bằng P."
       ],
       [
        "To sum up, there are three kinds of friction: static, sliding and rolling.",
        "Tóm lại, có ba loại ma sát: nghỉ, trượt và lăn."
       ],
       [
        "Next lesson: drag and lift. See you next time.",
        "Bài sau: lực cản và lực nâng. Hẹn gặp lại."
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
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 16 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 16 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start Lesson 18: friction.",
     "Hôm nay chúng ta học Bài 18: Lực ma sát."
    ],
    [
     "Without friction we could not walk, write or stop a bike. Let's find out why.",
     "Không có ma sát, ta không đi, không viết, không dừng xe đạp được. Cùng tìm hiểu vì sao."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 18, please.",
     "Các em mở sách đến Bài 18."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "friction",
     "/ˈfrɪkʃn/",
     "lực ma sát"
    ],
    [
     "surface",
     "/ˈsɜːfɪs/",
     "bề mặt"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 16). Tiết 1: từ vựng (slide 4, theo tài liệu tập huấn), khởi động (ô chữ FRICTION, cái tủ), I. Ma sát nghỉ, II. Ma sát trượt – thí nghiệm 1, 2 (xử lí số liệu bằng bảng tính), công thức F_ms = μN, nguyên nhân gây ma sát, góc thí nghiệm mô phỏng – video (slide 13, thêm) (slide 1–13). Tiết 2: III. Bài tập ví dụ (xe đạp, cái tủ, kéo xiên, mặt phẳng nghiêng), ma sát lăn, IV. Ma sát trong đời sống, hoạt động năng lực số (infographic), AI và phanh ABS, trò chơi, củng cố (slide 14–25). Nếu thiếu giờ: slide 16 (kéo xiên) giao về nhà; infographic (slide 21) làm ở nhà theo nhóm. PowerPoint “Bai 18 Ma sat.pptx” trong LÝ 10 không đọc được – tiến trình theo bộ “Bai 18 - Luc ma sat.pptx” và SGK."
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
       "vi": "Nêu tên, nhận diện được ma sát nghỉ, ma sát trượt, ma sát lăn trong thực tế.",
       "en": "Name and recognise static, sliding and rolling friction in real life."
      },
      {
       "vi": "Nêu được điểm đặt (trên mặt tiếp xúc), phương (song song mặt tiếp xúc), chiều (ngược chiều chuyển động tương đối) của lực ma sát.",
       "en": "State the point of application (on the contact surface), the line of action (parallel to the surface) and the direction (opposite to the relative motion) of friction."
      },
      {
       "vi": "Viết được công thức **F_mst = μN** (μ: hệ số ma sát trượt; N: áp lực).",
       "en": "Write the formula **F_mst = μN** (μ: coefficient of sliding friction; N: normal force)."
      },
      {
       "vi": "Nêu được cách tăng, giảm ma sát; vai trò có ích và tác hại của ma sát.",
       "en": "Describe ways to increase or reduce friction; know when friction is useful or harmful."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: biểu diễn vectơ lực ma sát; giải thích nguyên nhân gây ma sát; làm thí nghiệm tìm các yếu tố ảnh hưởng; vận dụng F = μN cho mặt phẳng ngang, mặt phẳng nghiêng; đề xuất cách tăng/giảm ma sát (lốp xe, phanh, ổ bi, dầu mỡ).",
      "en": "**Skills**: draw friction vectors; explain what causes friction; do experiments on the factors; use F = μN on flat and sloping surfaces; suggest how to increase or reduce friction (tyres, brakes, ball bearings, oil)."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú liên hệ thực tế; trung thực, khách quan khi đo và ghi số liệu; tỉ mỉ khi vẽ hình, tính toán.",
      "en": "**Attitudes**: link physics to daily life; be honest and objective with measurements; be careful with diagrams and calculations."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn three kinds of friction: static, sliding and rolling.",
     "Chúng ta học ba loại ma sát: nghỉ, trượt và lăn."
    ],
    [
     "We will also use the formula F equals mu N.",
     "Chúng ta còn dùng công thức F = μN."
    ]
   ],
   "hoiGV": [
    [
     "Is friction always bad? Make a guess.",
     "Ma sát lúc nào cũng có hại à? Em thử đoán.",
     "No – we need it to walk and to brake (không)."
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
     "static friction",
     "/ˈstætɪk ˈfrɪkʃn/",
     "ma sát nghỉ"
    ],
    [
     "sliding friction",
     "/ˈslaɪdɪŋ ˈfrɪkʃn/",
     "ma sát trượt (kinetic friction)"
    ],
    [
     "rolling friction",
     "/ˈrəʊlɪŋ ˈfrɪkʃn/",
     "ma sát lăn"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Trang bài học dùng “kinetic friction”; trong bài giảng dùng “sliding friction” (cùng nghĩa, dễ hiểu hơn với học sinh)."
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
    }
   ],
   "giang": [
    [
     "Today we also use a spreadsheet, a search engine and design software.",
     "Hôm nay ta còn dùng bảng tính, công cụ tìm kiếm và phần mềm thiết kế."
    ],
    [
     "We will see how AI helps cars brake safely on wet roads.",
     "Ta sẽ thấy AI giúp ô tô phanh an toàn trên đường ướt như thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Have you heard of ABS brakes on motorbikes or cars?",
     "Em đã nghe về phanh ABS trên xe máy, ô tô chưa?",
     "Free answer – anti-lock braking system (hệ thống chống bó cứng phanh)."
    ]
   ],
   "tu": [
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "self-driving",
     "/ˌself ˈdraɪvɪŋ/",
     "tự hành, tự lái"
    ],
    [
     "ABS",
     "/ˌeɪ biː ˈes/",
     "phanh chống bó cứng"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (1.1.NC1a, 1.3.NC1a, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLa). Thực hiện ở slide 9–10 (bảng số liệu, đồ thị), slide 21 (tìm kiếm, infographic) và slide 22 (AI, ABS)."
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
        "friction / frictional force",
        "lực ma sát",
        "Friction is the force that opposes relative motion or the tendency of motion between two surfaces in contact."
       ],
       [
        "contact force",
        "lực tiếp xúc",
        "Friction is a contact force that acts only when two surfaces are in contact."
       ],
       [
        "static friction",
        "ma sát nghỉ",
        "Static friction acts on an object before it starts to slide."
       ],
       [
        "kinetic / sliding friction",
        "ma sát trượt",
        "Sliding (kinetic) friction acts when one surface slides over another."
       ],
       [
        "coefficient of friction",
        "hệ số ma sát",
        "The coefficient of friction depends on the nature of the surfaces in contact, not on the contact area."
       ],
       [
        "normal force",
        "lực pháp tuyến",
        "The normal force is the supporting force exerted by a surface on an object in contact with it."
       ],
       [
        "rough surface",
        "bề mặt nhám",
        "A rough surface usually provides more friction than a smooth surface."
       ],
       [
        "smooth surface",
        "bề mặt nhẵn",
        "A smooth surface usually has less friction than a rough surface."
       ],
       [
        "surfaces in contact",
        "các bề mặt tiếp xúc",
        "Friction acts between two surfaces in contact."
       ],
       [
        "tendency to slide",
        "xu hướng trượt",
        "Static friction acts when an object has a tendency to slide but remains at rest."
       ],
       [
        "resist relative motion",
        "cản trở chuyển động tương đối",
        "Friction acts to resist relative motion between two surfaces in contact."
       ],
       [
        "lubricant",
        "chất bôi trơn",
        "A lubricant such as oil reduces friction between moving surfaces."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Ma sát nghỉ xuất hiện vì vật có xu hướng trượt nhưng vẫn đứng yên.”",
       "en": "Useful language: “Static friction acts because the object has a tendency to slide but remains at rest.”"
      },
      {
       "vi": "Mẫu câu: “Lực ma sát trượt bằng hệ số ma sát nhân với áp lực: … niutơn.”",
       "en": "Useful language: “The sliding friction equals the coefficient of friction times the normal force: … newtons.”"
      },
      {
       "vi": "Mẫu câu: “Ma sát phụ thuộc vào các bề mặt tiếp xúc và áp lực, không phụ thuộc diện tích tiếp xúc.”",
       "en": "Useful language: “Friction depends on the surfaces in contact and the normal force, not on the contact area.”"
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
     "Listen and repeat: friction, coefficient of friction, lubricant.",
     "Nghe và nhắc lại: friction, coefficient of friction, lubricant."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “ma sát nghỉ”?",
     "Từ nào có nghĩa là “ma sát nghỉ”?",
     "Static friction."
    ],
    [
     "Does a rough surface or a smooth surface usually give more friction?",
     "Bề mặt nhám hay bề mặt nhẵn thường cho ma sát lớn hơn?",
     "A rough surface (bề mặt nhám)."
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
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "coefficient",
     "/ˌkəʊɪˈfɪʃnt/",
     "hệ số"
    ],
    [
     "kinetic",
     "/kɪˈnetɪk/",
     "(thuộc) chuyển động"
    ],
    [
     "lubricant",
     "/ˈluːbrɪkənt/",
     "chất bôi trơn"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (coefficient, lubricant, kinetic); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 23: friction, static friction, sliding friction, coefficient of friction, lubricant). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Lưu ý thuật ngữ: bảng từ của tài liệu dịch “normal force” là “lực pháp tuyến” (phản lực vuông góc của mặt tiếp xúc); SGK viết F_mst = μN với N là độ lớn áp lực – hai lực này bằng nhau về độ lớn (định luật III Newton) nên dùng chung kí hiệu N. Bài giảng dùng “sliding friction”, tài liệu ghi cả “kinetic friction” (cùng nghĩa). Từ khoá lấy đúng bảng từ vựng Lesson 13 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao đẩy mãi mà thùng hàng không đi?",
    "en": "Period 1 · Activity 1. Warm-up: why won't the crate move however hard we push?"
   },
   "tieu": {
    "vi": "Trò chơi ô chữ: ôn Bài 16–17",
    "en": "Crossword: review Lessons 16–17"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "FRICTION",
      "hang": [
       {
        "dap": "FORCE",
        "vt": 0,
        "goiY": {
         "vi": "Tác dụng đẩy hoặc kéo của vật này lên vật khác (5 chữ cái).",
         "en": "A push or a pull of one object on another (5 letters)."
        }
       },
       {
        "dap": "GRAVITY",
        "vt": 1,
        "goiY": {
         "vi": "Trọng lực là một trường hợp riêng của lực hấp dẫn: …",
         "en": "The gravitational force is a special case of …"
        }
       },
       {
        "dap": "INERTIA",
        "vt": 0,
        "goiY": {
         "vi": "Tính chất của mọi vật có xu hướng chống lại sự thay đổi vận tốc.",
         "en": "The tendency of every object to resist a change in velocity."
        }
       },
       {
        "dap": "CENTRE",
        "vt": 0,
        "goiY": {
         "vi": "Trọng tâm: … of gravity.",
         "en": "The point where the weight acts: the … of gravity."
        }
       },
       {
        "dap": "TENSION",
        "vt": 0,
        "goiY": {
         "vi": "Lực của sợi dây bị kéo căng tác dụng lên vật.",
         "en": "The force of a tight string on an object."
        }
       },
       {
        "dap": "EQUILIBRIUM",
        "vt": 3,
        "goiY": {
         "vi": "Trạng thái cân bằng: hợp lực bằng 0.",
         "en": "The state where the net force is zero."
        }
       },
       {
        "dap": "NEWTON",
        "vt": 4,
        "goiY": {
         "vi": "Đơn vị đo lực trong hệ SI.",
         "en": "The SI unit of force."
        }
       },
       {
        "dap": "NORMAL",
        "vt": 0,
        "goiY": {
         "vi": "Phản lực vuông góc của mặt bàn lên vật: … force.",
         "en": "The push of a table at right angles to its surface: the … force."
        }
       }
      ],
      "loiKet": {
       "vi": "FRICTION – lực ma sát, chủ đề hôm nay!",
       "en": "FRICTION – today's topic!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are eight rows and one secret keyword.",
     "Chúng ta chơi ô chữ. Có tám hàng ngang và một từ khoá bí mật."
    ],
    [
     "The words come from Lessons 16 and 17.",
     "Các từ thuộc Bài 16 và 17."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "FRICTION (lực ma sát)."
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
     "crossword",
     "/ˈkrɒswɜːd/",
     "ô chữ"
    ],
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "phản lực vuông góc, áp lực"
    ]
   ],
   "meo": "Ô chữ tiếng Anh ôn Bài 16–17, từ khoá FRICTION dẫn vào bài (PowerPoint tham khảo khởi động bằng tình huống cái tủ – ở slide sau). Có thể bỏ ô chữ nếu thiếu giờ, chỉ dùng tình huống cái tủ. Rà soát theo tài liệu tập huấn (13/12/2026): giảm ô chữ từ 6 còn 5 phút và slide Năng lực số và AI từ 2 còn 1 phút để dành 4 phút cho slide từ vựng (slide 4); tiết 1 thành 45 phút (trước 43) – nếu lớp giải chậm, gợi ý thêm chữ cái hoặc mở luôn từ khoá FRICTION sau 6 hàng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Vì sao đẩy mãi mà thùng hàng không đi?",
    "en": "Period 1 · Activity 1. Warm-up: why won't the crate move however hard we push?"
   },
   "tieu": {
    "vi": "Vì sao cái tủ không chịu di chuyển?",
    "en": "Why won't the wardrobe move?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một bạn đẩy một cái tủ nặng theo phương ngang, tủ vẫn đứng yên. Bạn đẩy mạnh hơn, tủ vẫn đứng yên.",
      "en": "A student pushes a heavy wardrobe sideways. It does not move. The student pushes harder. It still does not move."
     }
    },
    {
     "ds": [
      {
       "vi": "Điều gì ngăn cản cái tủ, khiến nó không thể di chuyển?",
       "en": "What stops the wardrobe from moving?"
      },
      {
       "vi": "Tại sao lực đẩy tăng lên mà tủ vẫn không di chuyển?",
       "en": "Why does it still not move when the push gets bigger?"
      },
      {
       "vi": "Có cách nào làm tủ di chuyển dễ dàng hơn không?",
       "en": "How can we move it more easily?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cách nào giúp di chuyển cái tủ dễ nhất?",
       "en": "Which way makes it easiest to move the wardrobe?"
      },
      "chon": [
       {
        "vi": "Lấy bớt đồ ra và kê con lăn (bánh xe) dưới tủ",
        "en": "Take things out and put rollers (wheels) under it"
       },
       {
        "vi": "Đặt thêm đồ nặng lên nóc tủ",
        "en": "Put heavy things on top"
       },
       {
        "vi": "Đẩy chếch xuống sàn",
        "en": "Push it down towards the floor"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giảm áp lực và thay ma sát trượt bằng ma sát lăn (nhỏ hơn nhiều).",
       "en": "Reduce the normal force and change sliding friction into rolling friction (much smaller)."
      }
     }
    }
   ],
   "giang": [
    [
     "The wardrobe does not move. Some force is balancing your push.",
     "Cái tủ không chuyển động. Có một lực đang cân bằng với lực đẩy của em."
    ],
    [
     "That force comes from the floor. It is friction.",
     "Lực đó do mặt sàn tác dụng. Đó là lực ma sát."
    ]
   ],
   "hoiGV": [
    [
     "Have you ever moved furniture at home? How did you do it?",
     "Em đã từng chuyển đồ đạc ở nhà chưa? Em làm thế nào?",
     "Free answer – take things out, use wheels, two people (tự trả lời)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "wardrobe",
     "/ˈwɔːdrəʊb/",
     "tủ quần áo"
    ],
    [
     "push",
     "/pʊʃ/",
     "đẩy"
    ],
    [
     "roller",
     "/ˈrəʊlə(r)/",
     "con lăn"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, slide “Khởi động” (ba câu hỏi về cái tủ). Chưa cần trả lời đầy đủ; quay lại ở slide 8 (ma sát nghỉ) và slide 19 (ma sát lăn)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực ma sát nghỉ",
    "en": "Period 1 · Activity 2.1. Static friction"
   },
   "tieu": {
    "vi": "I. Lực ma sát nghỉ",
    "en": "I. Static friction"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Lực ma sát nghỉ** tác dụng lên mặt tiếp xúc của vật khi vật có xu hướng chuyển động nhưng chưa chuyển động.",
       "en": "**Static friction** acts on the contact surface of an object when the object tends to move but does not move yet."
      },
      {
       "vi": "Phương song song với mặt tiếp xúc; chiều ngược với chiều của ngoại lực (xu hướng chuyển động).",
       "en": "It is parallel to the contact surface and opposite to the applied force (the direction the object tends to move)."
      },
      {
       "vi": "Độ lớn bằng thành phần ngoại lực song song với mặt tiếp xúc; có giá trị cực đại F_msn max.",
       "en": "Its size equals the part of the applied force parallel to the surface; it has a maximum value."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Điều nào sau đây KHÔNG đúng khi nói về lực ma sát nghỉ?",
       "en": "Which statement about static friction is NOT correct?"
      },
      "chon": [
       {
        "vi": "Ma sát nghỉ xuất hiện ở mặt tiếp xúc khi vật có xu hướng chuyển động nhưng chưa chuyển động.",
        "en": "Static friction appears at the contact surface when an object tends to move but does not move."
       },
       {
        "vi": "Ma sát nghỉ giữ cho các điểm tiếp xúc của vật không trượt trên bề mặt.",
        "en": "Static friction stops the contact points from sliding on the surface."
       },
       {
        "vi": "Một vật có thể đứng yên trên mặt phẳng nghiêng mà không cần đến ma sát nghỉ.",
        "en": "An object can stay at rest on a slope without static friction."
       },
       {
        "vi": "Một vật có thể đứng yên trên mặt phẳng ngang mà không cần đến ma sát nghỉ.",
        "en": "An object can stay at rest on a flat surface without static friction."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Trên mặt nghiêng, thành phần P·sin α kéo vật xuống dốc; cần ma sát nghỉ giữ vật lại.",
       "en": "On a slope, part of the weight (P·sin α) pulls the object down the slope; static friction is needed to hold it."
      }
     }
    }
   ],
   "giang": [
    [
     "When you push and the object does not move, static friction balances your push.",
     "Khi em đẩy mà vật không chuyển động, ma sát nghỉ cân bằng với lực đẩy."
    ],
    [
     "Push harder, and static friction gets bigger too – up to a maximum.",
     "Đẩy mạnh hơn thì ma sát nghỉ cũng lớn hơn – cho tới một giá trị cực đại."
    ]
   ],
   "hoiGV": [
    [
     "You push a wardrobe with 80 N, but it does not move. How big is the static friction?",
     "Em đẩy tủ bằng lực 80 N nhưng tủ không đi. Ma sát nghỉ bằng bao nhiêu?",
     "80 N, opposite to the push (80 N, ngược chiều lực đẩy)."
    ],
    [
     "Does a book lying on a flat table feel static friction?",
     "Quyển sách nằm yên trên bàn ngang có chịu ma sát nghỉ không?",
     "No – nothing pushes it sideways (không có ngoại lực song song mặt bàn)."
    ]
   ],
   "lenh": [
    [
     "Draw the push and the static friction on the wardrobe.",
     "Vẽ lực đẩy và lực ma sát nghỉ lên cái tủ."
    ]
   ],
   "tu": [
    [
     "static friction",
     "/ˈstætɪk ˈfrɪkʃn/",
     "ma sát nghỉ"
    ],
    [
     "contact surface",
     "/ˈkɒntækt ˈsɜːfɪs/",
     "mặt tiếp xúc"
    ],
    [
     "maximum",
     "/ˈmæksɪməm/",
     "cực đại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint tham khảo, slide “I. Lực ma sát nghỉ” (định nghĩa) và “Câu hỏi: điều nào sau đây không đúng…”. Phương án A gốc “luôn xuất hiện ở bề mặt tiếp xúc giữa hai vật” được sửa vì cũng không chính xác (ma sát nghỉ chỉ xuất hiện khi có xu hướng chuyển động) – giữ đáp án C. Phương án D đúng: vật nằm yên trên mặt ngang, không có ngoại lực ngang thì không có ma sát nghỉ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Lực ma sát nghỉ",
    "en": "Period 1 · Activity 2.1. Static friction"
   },
   "tieu": {
    "vi": "Tăng dần lực đẩy: từ ma sát nghỉ đến ma sát trượt",
    "en": "Push harder and harder: from static to sliding friction"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai18/do-thi-ma-sat.svg",
        "w": 520,
        "h": 400,
        "alt": "Đồ thị lực ma sát theo lực kéo: ma sát nghỉ tăng tới 12 N, rồi ma sát trượt bằng 10 N",
        "chu": {
         "vi": "Hộp 5 kg, μ = 0,2: ma sát nghỉ tăng đến cực đại 12 N; khi trượt, F_mst = 10 N.",
         "en": "A 5 kg box, μ = 0.2: static friction rises to a maximum of 12 N; when it slides, the friction is 10 N."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "(a) Đẩy nhẹ, vật đứng yên → **ma sát nghỉ** cân bằng lực đẩy.",
          "en": "(a) A small push, the object stays still → **static friction** balances the push."
         },
         {
          "vi": "(b) Lực đẩy lớn hơn một giá trị F₀ thì vật bắt đầu trượt → ma sát nghỉ có **giá trị cực đại** F₀.",
          "en": "(b) When the push is bigger than a value F₀, the object starts to slide → static friction has a **maximum value** F₀."
         },
         {
          "vi": "(c) Khi đã trượt, chỉ cần lực nhỏ hơn F₀ để duy trì → **ma sát trượt nhỏ hơn ma sát nghỉ cực đại**.",
          "en": "(c) Once it slides, a push smaller than F₀ keeps it moving → **sliding friction is smaller than maximum static friction**."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Xoa hai bàn tay vào nhau; đặt vali lên băng chuyền đang chạy (vali không trượt trên băng). Đó lần lượt là ma sát gì?",
          "en": "Rubbing your hands together; a suitcase on a moving conveyor belt (it does not slip on the belt). Which kinds of friction are these?"
         },
         "chon": [
          {
           "vi": "Ma sát trượt; ma sát nghỉ",
           "en": "Sliding; static"
          },
          {
           "vi": "Ma sát nghỉ; ma sát trượt",
           "en": "Static; sliding"
          },
          {
           "vi": "Ma sát lăn; ma sát nghỉ",
           "en": "Rolling; static"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Hai bàn tay trượt lên nhau; vali đứng yên so với băng chuyền nên là ma sát nghỉ (chính ma sát nghỉ đưa vali đi).",
          "en": "The hands slide on each other; the suitcase is at rest relative to the belt, so it is static friction (static friction carries it along)."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "At first, static friction grows as you push harder.",
     "Lúc đầu, ma sát nghỉ tăng khi em đẩy mạnh hơn."
    ],
    [
     "At the maximum, the object starts to slide.",
     "Đến giá trị cực đại, vật bắt đầu trượt."
    ],
    [
     "Then a smaller push is enough. Sliding friction is smaller.",
     "Sau đó chỉ cần lực nhỏ hơn. Ma sát trượt nhỏ hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why is it harder to start pushing a box than to keep it moving?",
     "Vì sao bắt đầu đẩy hộp khó hơn giữ cho hộp tiếp tục chuyển động?",
     "Maximum static friction is bigger than sliding friction."
    ],
    [
     "Can static friction help an object move?",
     "Ma sát nghỉ có thể giúp vật chuyển động không?",
     "Yes – the conveyor belt, walking (có – băng chuyền, đi bộ)."
    ]
   ],
   "lenh": [
    [
     "Try it: pull your pencil case with a rubber band and watch the band.",
     "Thử: kéo hộp bút bằng dây cao su và quan sát dây cao su."
    ]
   ],
   "tu": [
    [
     "conveyor belt",
     "/kənˈveɪə belt/",
     "băng chuyền"
    ],
    [
     "suitcase",
     "/ˈsuːtkeɪs/",
     "va li"
    ],
    [
     "start to slide",
     "/stɑːt tə slaɪd/",
     "bắt đầu trượt"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, slide “Hoạt động: Đặt trên bàn một vật nặng có dạng hình hộp” (a), (b), (c) và câu hỏi “xoa hai bàn tay; vali trên băng chuyền”. Đồ thị dùng lại từ trang bài học (số liệu minh hoạ: 5 kg, μ = 0,2, F_msn max = 12 N). Thí nghiệm nhanh: kéo hộp bút bằng dây cao su – dây dãn dần, hộp bỗng trượt và dây co lại một chút."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Khảo sát lực ma sát trượt",
    "en": "Period 1 · Activity 2.2. Investigating sliding friction"
   },
   "tieu": {
    "vi": "II. Lực ma sát trượt · Thí nghiệm 1",
    "en": "II. Sliding friction · Experiment 1"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Lực ma sát trượt** là lực ma sát cản trở vật trượt trên bề mặt tiếp xúc. **TN 1:** độ lớn F_mst có phụ thuộc vật liệu, tình trạng bề mặt, diện tích tiếp xúc không?",
      "en": "**Sliding friction** is the friction that opposes an object sliding on a surface. **Experiment 1:** does it depend on the material, the surface condition and the contact area?"
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Dụng cụ: lực kế (GHĐ 1,0 N, ĐCNN 0,01 N), khối gỗ hình hộp chữ nhật, mặt gỗ, mặt giấy.",
          "en": "Equipment: a force meter (range 1.0 N, smallest division 0.01 N), a wooden block, a wooden surface, a paper surface."
         },
         {
          "vi": "Gắn lực kế cố định nằm ngang, móc khối gỗ vào; kéo mặt tiếp xúc trượt đều bên dưới khối gỗ; đọc lực kế 3 lần.",
          "en": "Fix the force meter horizontally and hook the block to it. Pull the surface so it slides steadily under the block. Read the meter 3 times."
         },
         {
          "vi": "Lặp lại với mặt có diện tích nhỏ của khối gỗ.",
          "en": "Repeat with the small face of the block on the surface."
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
           "vi": "Bảng 18.1 (minh hoạ)",
           "en": "Table 18.1 (illustrative)"
          },
          {
           "vi": "Mặt lớn",
           "en": "Large face"
          },
          {
           "vi": "Mặt nhỏ",
           "en": "Small face"
          }
         ],
         "hang": [
          [
           {
            "vi": "Mặt gỗ (N)",
            "en": "Wood (N)"
           },
           {
            "vi": "0,20",
            "en": "0.20"
           },
           {
            "vi": "0,20",
            "en": "0.20"
           }
          ],
          [
           {
            "vi": "Mặt giấy (N)",
            "en": "Paper (N)"
           },
           {
            "vi": "0,15",
            "en": "0.15"
           },
           {
            "vi": "0,15",
            "en": "0.15"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "→ F_mst **phụ thuộc** vật liệu, tình trạng bề mặt; **không phụ thuộc** diện tích tiếp xúc.",
         "en": "→ Sliding friction **depends on** the materials and the surface condition; it **does not depend on** the contact area."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The force meter holds the block still while the surface slides under it.",
     "Lực kế giữ khối gỗ đứng yên trong khi mặt tiếp xúc trượt bên dưới."
    ],
    [
     "The block is in equilibrium, so the reading equals the sliding friction.",
     "Khối gỗ cân bằng nên số chỉ lực kế bằng lực ma sát trượt."
    ],
    [
     "Changing the area does not change the friction.",
     "Thay đổi diện tích không làm thay đổi ma sát."
    ]
   ],
   "hoiGV": [
    [
     "Which forces act on the block? Why does the reading equal the friction?",
     "Những lực nào tác dụng lên khối gỗ? Vì sao số chỉ lực kế bằng lực ma sát?",
     "Weight, normal force, spring force, friction; the block is at rest, so spring force = friction (khối gỗ đứng yên)."
    ],
    [
     "Put the surfaces in order of increasing friction.",
     "Sắp xếp các mặt theo thứ tự ma sát tăng dần.",
     "Paper, then wood (in the sample data)."
    ]
   ],
   "lenh": [
    [
     "Pull the surface slowly and steadily.",
     "Kéo mặt tiếp xúc chậm và đều."
    ],
    [
     "Read the force meter three times and write it down honestly.",
     "Đọc lực kế ba lần và ghi trung thực."
    ]
   ],
   "tu": [
    [
     "force meter",
     "/ˈfɔːs ˌmiːtə(r)/",
     "lực kế"
    ],
    [
     "contact area",
     "/ˈkɒntækt ˈeəriə/",
     "diện tích tiếp xúc"
    ],
    [
     "steadily",
     "/ˈstedəli/",
     "đều đặn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint tham khảo, slide “TN 1” (dụng cụ, tiến hành, Bảng 18.1, thảo luận a–b–c). Ưu điểm của cách kéo mặt tiếp xúc: lực kế đứng yên nên đọc số dễ, không cần kéo đều khối gỗ. Số liệu trong bảng là minh hoạ; cho học sinh ghi số đo thật (3 lần, lấy trung bình). Trung thực, khách quan khi ghi số liệu (phẩm chất Phụ lục I)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Khảo sát lực ma sát trượt",
    "en": "Period 1 · Activity 2.2. Investigating sliding friction"
   },
   "tieu": {
    "vi": "Thí nghiệm 2: F_mst và áp lực · Xử lí bằng bảng tính",
    "en": "Experiment 2: friction and normal force · Using a spreadsheet"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Bảng 18.2 (minh hoạ)",
           "en": "Table 18.2 (illustrative)"
          },
          {
           "vi": "N (N)",
           "en": "N (N)"
          },
          {
           "vi": "Lần 1",
           "en": "Try 1"
          },
          {
           "vi": "Lần 2",
           "en": "Try 2"
          },
          {
           "vi": "Lần 3",
           "en": "Try 3"
          },
          {
           "vi": "TB",
           "en": "Mean"
          }
         ],
         "hang": [
          [
           {
            "vi": "1 khối",
            "en": "1 block"
           },
           {
            "vi": "0,80",
            "en": "0.80"
           },
           {
            "vi": "0,20",
            "en": "0.20"
           },
           {
            "vi": "0,21",
            "en": "0.21"
           },
           {
            "vi": "0,19",
            "en": "0.19"
           },
           {
            "vi": "0,20",
            "en": "0.20"
           }
          ],
          [
           {
            "vi": "2 khối",
            "en": "2 blocks"
           },
           {
            "vi": "1,60",
            "en": "1.60"
           },
           {
            "vi": "0,41",
            "en": "0.41"
           },
           {
            "vi": "0,40",
            "en": "0.40"
           },
           {
            "vi": "0,39",
            "en": "0.39"
           },
           {
            "vi": "0,40",
            "en": "0.40"
           }
          ],
          [
           {
            "vi": "3 khối",
            "en": "3 blocks"
           },
           {
            "vi": "2,40",
            "en": "2.40"
           },
           {
            "vi": "0,59",
            "en": "0.59"
           },
           {
            "vi": "0,61",
            "en": "0.61"
           },
           {
            "vi": "0,60",
            "en": "0.60"
           },
           {
            "vi": "0,60",
            "en": "0.60"
           }
          ]
         ]
        }
       },
       {
        "ds": [
         {
          "vi": "Nhập bảng vào bảng tính; cột TB: `=AVERAGE(C2:E2)`. **[1.3.NC1a]**",
          "en": "Type the table into a spreadsheet; mean column: `=AVERAGE(C2:E2)`. **[1.3.NC1a]**"
         },
         {
          "vi": "Vẽ biểu đồ phân tán F_mst theo N, thêm đường xu hướng qua gốc; hệ số góc = μ.",
          "en": "Draw a scatter chart of friction against N with a trendline through the origin; the slope = μ."
         },
         {
          "vi": "Lưu tệp có tên nhóm, ngày đo, ghi chú bề mặt.",
          "en": "Save the file with your group name, the date and the surface."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai18/do-thi-fms-n.svg",
        "w": 800,
        "h": 440,
        "alt": "Đồ thị F_ms theo N: ba điểm 0,2; 0,4; 0,6 N nằm trên đường thẳng qua gốc, hệ số góc 0,25",
        "chu": {
         "vi": "Ba điểm nằm trên đường thẳng qua gốc: F_mst tỉ lệ với N.",
         "en": "The three points lie on a straight line through the origin: friction is proportional to N."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Add one block, then two blocks. The normal force goes up.",
     "Thêm một khối, rồi hai khối. Áp lực tăng lên."
    ],
    [
     "Twice the normal force gives twice the friction.",
     "Áp lực gấp đôi thì ma sát gấp đôi."
    ],
    [
     "The slope of the line is the coefficient of friction, mu.",
     "Hệ số góc của đường thẳng là hệ số ma sát μ."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the friction when we double N?",
     "Ma sát thế nào khi tăng N gấp đôi?",
     "It doubles (gấp đôi)."
    ],
    [
     "Calculate mu from the first row.",
     "Tính μ từ hàng thứ nhất.",
     "μ = 0.20 / 0.80 = 0.25."
    ]
   ],
   "lenh": [
    [
     "Type your data into the spreadsheet and draw the chart.",
     "Nhập số liệu vào bảng tính và vẽ biểu đồ."
    ]
   ],
   "tu": [
    [
     "normal force",
     "/ˈnɔːml fɔːs/",
     "áp lực (phản lực vuông góc)"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "mean",
     "/miːn/",
     "giá trị trung bình"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, slide “TN 2” (đo trọng lượng khối gỗ, thêm 1, 2 khối, Bảng 18.2, vẽ đồ thị, kết luận). Số liệu minh hoạ (khối gỗ 0,80 N, μ = 0,25); tính lại: 0,20/0,80 = 0,40/1,60 = 0,60/2,40 = 0,25. Hoạt động năng lực số 1.3.NC1a. Không có máy tính: vẽ đồ thị trên giấy kẻ ô. Máy cài tiếng Việt dùng dấu ; trong hàm (=AVERAGE(C2;E2))."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức lực ma sát trượt",
    "en": "Period 2 · Activity 2.3. The formula for sliding friction"
   },
   "tieu": {
    "vi": "2. Công thức của lực ma sát trượt",
    "en": "2. The formula for sliding friction"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**F_mst = μN**",
          "en": "**F_mst = μN**"
         },
         {
          "vi": "μ = F_mst / N: **hệ số ma sát trượt**, không có đơn vị, phụ thuộc vật liệu và tình trạng hai mặt tiếp xúc.",
          "en": "μ = F_mst / N: the **coefficient of sliding friction**; it has no unit and depends on the materials and the condition of the surfaces."
         },
         {
          "vi": "N: áp lực (N). Mặt ngang, lực khác nằm ngang: N = P = mg.",
          "en": "N: normal force (N). On a flat surface with only horizontal pulls: N = P = mg."
         },
         {
          "vi": "Đặc điểm: điểm đặt trên mặt tiếp xúc; phương song song mặt tiếp xúc; chiều ngược chiều chuyển động tương đối.",
          "en": "Features: it acts on the contact surface, parallel to it, opposite to the relative motion."
         }
        ]
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Cặp vật liệu",
           "en": "Materials"
          },
          {
           "vi": "μ",
           "en": "μ"
          }
         ],
         "hang": [
          [
           {
            "vi": "Gỗ trên gỗ (khô)",
            "en": "Wood on wood (dry)"
           },
           {
            "vi": "0,20",
            "en": "0.20"
           }
          ],
          [
           {
            "vi": "Thép trên thép (khô)",
            "en": "Steel on steel (dry)"
           },
           {
            "vi": "0,57",
            "en": "0.57"
           }
          ],
          [
           {
            "vi": "Thép trên thép (bôi trơn)",
            "en": "Steel on steel (oiled)"
           },
           {
            "vi": "0,07",
            "en": "0.07"
           }
          ],
          [
           {
            "vi": "Cao su – bê tông khô",
            "en": "Rubber on dry concrete"
           },
           {
            "vi": "0,7",
            "en": "0.7"
           }
          ],
          [
           {
            "vi": "Cao su – bê tông ướt",
            "en": "Rubber on wet concrete"
           },
           {
            "vi": "0,5",
            "en": "0.5"
           }
          ],
          [
           {
            "vi": "Cao su trên băng",
            "en": "Rubber on ice"
           },
           {
            "vi": "0,10",
            "en": "0.10"
           }
          ],
          [
           {
            "vi": "Nước đá trên nước đá",
            "en": "Ice on ice"
           },
           {
            "vi": "0,03",
            "en": "0.03"
           }
          ]
         ]
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khối gỗ 2 kg trượt trên mặt bàn ngang, μ = 0,3, g = 10 m/s². Lực ma sát trượt bằng",
       "en": "A 2 kg block slides on a flat table, μ = 0.3, g = 10 m/s². The sliding friction is"
      },
      "chon": [
       {
        "vi": "6 N",
        "en": "6 N"
       },
       {
        "vi": "0,6 N",
        "en": "0.6 N"
       },
       {
        "vi": "20 N",
        "en": "20 N"
       },
       {
        "vi": "60 N",
        "en": "60 N"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "N = mg = 20 N; F_mst = 0,3 · 20 = 6 N.",
       "en": "N = mg = 20 N; F = 0.3 × 20 = 6 N."
      }
     }
    }
   ],
   "giang": [
    [
     "Sliding friction equals mu times the normal force.",
     "Lực ma sát trượt bằng μ nhân áp lực."
    ],
    [
     "Mu has no unit. It depends on the two surfaces.",
     "μ không có đơn vị. Nó phụ thuộc hai mặt tiếp xúc."
    ],
    [
     "Look: rubber on ice has a very small mu. That is why ice is dangerous.",
     "Nhìn xem: cao su trên băng có μ rất nhỏ. Vì vậy băng rất nguy hiểm."
    ]
   ],
   "hoiGV": [
    [
     "Why does a tyre have a smaller mu on a wet road?",
     "Vì sao lốp xe có μ nhỏ hơn trên đường ướt?",
     "Water acts like a lubricant between the tyre and the road (nước như chất bôi trơn)."
    ]
   ],
   "lenh": [
    [
     "Copy the formula and the table.",
     "Chép công thức và bảng."
    ]
   ],
   "tu": [
    [
     "coefficient of friction",
     "/ˌkəʊɪˈfɪʃnt əv ˈfrɪkʃn/",
     "hệ số ma sát"
    ],
    [
     "unit",
     "/ˈjuːnɪt/",
     "đơn vị"
    ],
    [
     "lubricant",
     "/ˈluːbrɪkənt/",
     "chất bôi trơn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint tham khảo, slide “2. Công thức của lực ma sát trượt” (μ = F_ms/N; bảng hệ số ma sát; F_ms = μN; μ phụ thuộc vật liệu, tình trạng mặt tiếp xúc). Bảng μ lấy đúng số trong PowerPoint (dòng “Nước – nước đá 0,03” hiểu là nước đá trên nước đá); đối chiếu SGK nếu cần. Câu hỏi nhanh: 0,3 · 2 · 10 = 6 N."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức lực ma sát trượt",
    "en": "Period 2 · Activity 2.3. The formula for sliding friction"
   },
   "tieu": {
    "vi": "Vì sao có ma sát? Biểu diễn vectơ lực ma sát trượt",
    "en": "What causes friction? Drawing the friction vector"
   },
   "khoi": [
    {
     "hinh": "vl10-bai18/be-mat-nham.svg",
     "w": 800,
     "h": 350,
     "alt": "Hai bề mặt phóng to có nhiều chỗ lồi lõm móc vào nhau; vật chuyển động sang phải, lực ma sát lên vật hướng sang trái",
     "chu": {
      "vi": "Bề mặt nào cũng có chỗ lồi lõm rất nhỏ; khi trượt, chúng cọ, móc vào nhau và bám dính → lực ma sát.",
      "en": "Every surface has tiny bumps. When it slides, they rub, catch and stick → friction."
     }
    },
    {
     "ds": [
      {
       "vi": "Vẽ F⃗_mst: gốc tại mặt tiếp xúc, song song mặt tiếp xúc, ngược chiều vận tốc của vật (so với mặt kia).",
       "en": "Draw F⃗_mst: start at the contact surface, parallel to it, opposite to the object's velocity (relative to the other surface)."
      },
      {
       "vi": "Bề mặt càng nhám, ép càng mạnh → ma sát càng lớn; bôi trơn, làm nhẵn → ma sát giảm.",
       "en": "Rougher surfaces or pressing harder → more friction; oil or smoother surfaces → less friction."
      }
     ]
    }
   ],
   "giang": [
    [
     "Under a microscope, even smooth surfaces have tiny bumps.",
     "Dưới kính hiển vi, ngay cả bề mặt nhẵn cũng có những chỗ lồi lõm nhỏ."
    ],
    [
     "When one surface slides, the bumps catch on each other.",
     "Khi một mặt trượt, các chỗ lồi lõm móc vào nhau."
    ],
    [
     "Friction always acts against the sliding.",
     "Ma sát luôn cản trở sự trượt."
    ]
   ],
   "hoiGV": [
    [
     "A box slides to the left. Which way does sliding friction on the box point?",
     "Thùng trượt sang trái. Ma sát trượt lên thùng hướng về đâu?",
     "To the right (sang phải)."
    ]
   ],
   "lenh": [
    [
     "Draw the velocity and the friction for a sliding book.",
     "Vẽ vận tốc và lực ma sát cho quyển sách đang trượt."
    ]
   ],
   "tu": [
    [
     "rough",
     "/rʌf/",
     "nhám, ráp"
    ],
    [
     "smooth",
     "/smuːð/",
     "nhẵn"
    ],
    [
     "bump",
     "/bʌmp/",
     "chỗ lồi"
    ]
   ],
   "meo": "Theo yêu cầu Phụ lục I: “giải thích được nguyên nhân gây ra lực ma sát dựa trên đặc điểm bề mặt tiếp xúc” và “biểu diễn bằng hình vẽ vectơ lực ma sát trượt”. Hình là sơ đồ minh hoạ mô hình đơn giản (lồi lõm, bám dính); không đi sâu cơ chế phân tử. Kết thúc tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Công thức lực ma sát trượt",
    "en": "Period 2 · Activity 2.3. The formula for sliding friction"
   },
   "tieu": {
    "vi": "Kiểm chứng ma sát nghỉ, ma sát trượt: mô phỏng và video thật",
    "en": "Check static and sliding friction: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Lực ma sát – khối gỗ trên mặt phẳng nghiêng (mô phỏng của Góc Lý Tin)",
          "en": "Friction – a block on a slope (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-ma-sat.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo lực ma sát và vẽ đồ thị theo áp lực (Flipping Physics)",
          "en": "Experimentally Graphing the Force of Friction (Flipping Physics)"
         },
         "yt": "zWaPU0V4OfY",
         "nguon": "YouTube – kênh Flipping Physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Experimentally Graphing the Force of Friction”, tác giả Flipping Physics",
         "ds": [
          {
           "vi": "Trước khi xem: nếu tăng gấp đôi áp lực N thì lực ma sát trượt thay đổi thế nào? Ghi dự đoán.",
           "en": "Before watching: if the normal force N doubles, what happens to sliding friction? Write your prediction."
          },
          {
           "vi": "Quan sát cách đo lực ma sát với các áp lực khác nhau và cách vẽ đồ thị lực ma sát theo N.",
           "en": "Watch how friction is measured for different normal forces and how friction is graphed against N."
          },
          {
           "vi": "Kết luận: các điểm gần một đường thẳng qua gốc, hệ số góc là μ – giống đồ thị Thí nghiệm 2 ở slide 10.",
           "en": "Conclude: the points lie close to a straight line through the origin, and its slope is μ – like the Experiment 2 graph on slide 10."
          }
         ],
         "ghi": {
          "vi": "Video tiếng Anh, có phụ đề; thầy/cô xem trước để chọn đoạn chiếu.",
          "en": "The video is in English with captions; preview it and pick the part to show."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo lực ma sát và vẽ đồ thị theo áp lực (Flipping Physics)",
          "en": "Góc Lý Tin Real experiments: Experimentally Graphing the Force of Friction (Flipping Physics)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/zWaPU0V4OfY",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video zWaPU0V4OfY có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo lực ma sát bằng bộ thí nghiệm ma sát (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Measuring friction with a friction kit (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/5HJ9X3JAgKk",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video 5HJ9X3JAgKk có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "Let's check what we learnt with a simulation and a real video.",
     "Chúng ta kiểm chứng điều vừa học bằng một mô phỏng và một video thật."
    ],
    [
     "Push the crate a little harder each time. It does not move at first.",
     "Đẩy thùng mạnh dần. Lúc đầu thùng không chuyển động."
    ],
    [
     "While it stays still, static friction is equal to the push.",
     "Khi thùng còn đứng yên, ma sát nghỉ bằng lực đẩy."
    ],
    [
     "Once it slides, friction drops a little and then stays the same.",
     "Khi thùng đã trượt, ma sát giảm một chút rồi giữ không đổi."
    ],
    [
     "In the video, friction is graphed against the normal force. The graph is a straight line.",
     "Trong video, lực ma sát được vẽ theo áp lực. Đồ thị là một đường thẳng."
    ]
   ],
   "hoiGV": [
    [
     "Is friction bigger just before the crate moves, or while it slides?",
     "Ma sát lớn hơn ngay trước khi thùng chuyển động hay khi thùng đang trượt?",
     "Just before it moves: maximum static friction is a bit bigger than sliding friction (ma sát nghỉ cực đại lớn hơn)."
    ],
    [
     "We put a second object on the crate. Why does friction go up?",
     "Đặt thêm một vật lên thùng. Vì sao ma sát tăng?",
     "N gets bigger, and F = μN (áp lực tăng)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch carefully. I will play it again.",
     "Quan sát kĩ. Thầy/cô sẽ chiếu lại."
    ]
   ],
   "tu": [
    [
     "crate",
     "/kreɪt/",
     "thùng hàng"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ]
   ],
   "meo": "Slide thêm (5–6 phút), dùng khi còn giờ cuối tiết 1 hoặc giao học sinh làm ở nhà. Mô phỏng PhET chạy trên trình duyệt, không cần cài; nên mở sẵn màn hình Ma sát. Mô phỏng cho thấy ma sát nghỉ cực đại lớn hơn ma sát trượt, khớp đồ thị slide 8. Video Flipping Physics chỉ kiểm tra được tiêu đề và kênh; thầy/cô nên xem trước và chọn đoạn đo, vẽ đồ thị. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Ví dụ: Người đi xe đạp hãm phanh",
    "en": "Example: A cyclist brakes"
   },
   "khoi": [
    {
     "p": {
      "vi": "Người và xe đạp có khối lượng tổng cộng m = 86 kg, đang chuyển động trên đường ngang với v = 4 m/s. Người ngừng đạp, hãm phanh giữ cho bánh xe không quay; xe trượt thêm 2 m thì dừng. a) Lực nào gây ra gia tốc cho xe? Tính lực này. b) Tính hệ số ma sát trượt giữa lốp và mặt đường (g = 10 m/s²).",
      "en": "A cyclist and bike have a total mass m = 86 kg and move at v = 4 m/s on a flat road. The cyclist stops pedalling and brakes so the wheels stop turning; the bike slides 2 m and stops. a) Which force gives the bike its acceleration? Find it. b) Find the coefficient of sliding friction between the tyres and the road (g = 10 m/s²)."
     }
    },
    {
     "ds": [
      {
       "vi": "Chọn chiều dương là chiều chuyển động. Gia tốc: v² − v₀² = 2as → a = (0 − 4²) / (2 · 2) = **−4 m/s²**.",
       "en": "Take the direction of motion as positive. Acceleration: v² − v₀² = 2as → a = (0 − 4²) / (2 × 2) = **−4 m/s²**."
      },
      {
       "vi": "a) Lực gây gia tốc là **lực ma sát trượt**: F_mst = ma = 86 · (−4) = **−344 N** (dấu “−”: ngược chiều chuyển động).",
       "en": "a) The force is **sliding friction**: F = ma = 86 × (−4) = **−344 N** (the minus sign: opposite to the motion)."
      },
      {
       "vi": "b) Đường ngang: N = P = mg = 86 · 10 = 860 N → **μ = F_mst / N = 344 / 860 = 0,4**.",
       "en": "b) Flat road: N = P = mg = 86 × 10 = 860 N → **μ = 344 / 860 = 0.4**."
      }
     ]
    }
   ],
   "giang": [
    [
     "First find the acceleration from the motion: minus four metres per second squared.",
     "Trước hết tìm gia tốc từ chuyển động: −4 m/s²."
    ],
    [
     "Only friction slows the bike, so friction equals m times a.",
     "Chỉ có ma sát làm xe chậm lại, nên lực ma sát bằng m nhân a."
    ],
    [
     "Then mu equals friction divided by the normal force: zero point four.",
     "Sau đó μ bằng lực ma sát chia áp lực: 0,4."
    ]
   ],
   "hoiGV": [
    [
     "Why do we treat the cyclist and the bike as one particle?",
     "Vì sao coi người và xe là một chất điểm?",
     "They move together; we only need the total mass (chuyển động cùng nhau)."
    ],
    [
     "What is the minus sign telling us?",
     "Dấu trừ cho biết điều gì?",
     "Friction is opposite to the motion (ngược chiều chuyển động)."
    ]
   ],
   "lenh": [
    [
     "Who can come to the board and solve part b?",
     "Em nào lên bảng giải câu b?"
    ]
   ],
   "tu": [
    [
     "brake",
     "/breɪk/",
     "phanh"
    ],
    [
     "pedal",
     "/ˈpedl/",
     "đạp (bàn đạp)"
    ],
    [
     "tyre",
     "/ˈtaɪə(r)/",
     "lốp xe"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint tham khảo, slide “III. Bài tập ví dụ” (xe đạp 86 kg, 4 m/s, trượt 2 m; lời giải PowerPoint: a = −4 m/s²; F_ms = −344 N; μ từ F_ms = μN, N = mg). Đã tính lại: a = −16/4 = −4 m/s²; 86 · 4 = 344 N; 344/860 = 0,4."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Hai người đẩy, kéo cái tủ",
    "en": "Practice: Two people push and pull a wardrobe"
   },
   "khoi": [
    {
     "p": {
      "vi": "Để đẩy chiếc tủ cần lực nằm ngang tối thiểu 300 N để thắng ma sát nghỉ. Một người kéo tủ với lực 35 N, người kia đẩy tủ với lực 260 N (cùng chiều). Tủ có dịch chuyển không? Biểu diễn các lực tác dụng lên tủ.",
      "en": "To move a wardrobe, a horizontal force of at least 300 N is needed to beat static friction. One person pulls it with 35 N and the other pushes it with 260 N (in the same direction). Does it move? Draw the forces on the wardrobe."
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Hợp lực của hai người: F = F₁ + F₂ = 260 + 35 = **295 N < 300 N** → **tủ không dịch chuyển**.",
          "en": "The two forces add up: F = 260 + 35 = **295 N < 300 N** → **the wardrobe does not move**."
         },
         {
          "vi": "Khi đó ma sát nghỉ có độ lớn **295 N**, ngược chiều F⃗₁, F⃗₂. Theo phương đứng: N⃗ và P⃗ cân bằng.",
          "en": "Static friction is then **295 N**, opposite to F⃗₁ and F⃗₂. Vertically, N⃗ and P⃗ balance."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Một xe chở hàng chuyển động thẳng đều trên đường ngang. Cặp lực nào cân bằng nhau?",
          "en": "A delivery truck moves at a constant velocity on a flat road. Which pairs of forces balance?"
         },
         "chon": [
          {
           "vi": "Trọng lực – phản lực; lực kéo của động cơ – lực ma sát (lực cản)",
           "en": "Weight – normal force; engine's driving force – friction (resistance)"
          },
          {
           "vi": "Trọng lực – lực kéo",
           "en": "Weight – driving force"
          },
          {
           "vi": "Không có cặp nào",
           "en": "No pairs"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Chuyển động thẳng đều: hợp lực bằng 0, theo phương đứng P = N, theo phương ngang F_kéo = F_cản.",
          "en": "Constant velocity: net force zero; vertically P = N, horizontally driving force = resistance."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai18/tu-ao.svg",
        "w": 560,
        "h": 420,
        "alt": "Cái tủ trên sàn: F2 = 260 N đẩy ở mặt trái, F1 = 35 N kéo ở mặt phải, ma sát nghỉ 295 N ngược chiều ở mặt sàn, N hướng lên, P hướng xuống",
        "chu": {
         "vi": "Năm lực tác dụng lên tủ; tủ đứng yên nên hợp lực bằng 0.",
         "en": "Five forces act on the wardrobe; it stays at rest, so the net force is zero."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Add the two forces: two hundred and ninety-five newtons.",
     "Cộng hai lực: 295 N."
    ],
    [
     "That is less than three hundred, so the wardrobe stays still.",
     "Nhỏ hơn 300 N nên tủ vẫn đứng yên."
    ]
   ],
   "hoiGV": [
    [
     "How much more force do they need?",
     "Họ cần thêm bao nhiêu lực nữa?",
     "More than 5 N (lớn hơn 5 N)."
    ]
   ],
   "lenh": [
    [
     "Draw all five forces on the wardrobe, then check with the figure.",
     "Vẽ cả năm lực lên cái tủ, rồi so với hình."
    ]
   ],
   "tu": [
    [
     "at least",
     "/ət liːst/",
     "ít nhất"
    ],
    [
     "delivery truck",
     "/dɪˈlɪvəri trʌk/",
     "xe chở hàng"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, phần “Câu hỏi” 1 (các lực tác dụng lên xe chở hàng vẽ tại trọng tâm; cặp lực cân bằng) và 2 (tủ 300 N; kéo 35 N, đẩy 260 N). Đã tính lại: 295 N < 300 N → không dịch chuyển. Hình xe chở hàng của SGK bị mất → dùng câu hỏi trắc nghiệm thay thế."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập: Kéo thùng hàng bằng lực xiên",
    "en": "Problem: Pulling a box at an angle"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai18/keo-xien.svg",
        "w": 520,
        "h": 500,
        "alt": "Thùng 10 kg kéo bằng lực 50 N hợp phương ngang 30 độ; N = 75 N; Fms = 18,75 N",
        "chu": {
         "vi": "F sin α kéo thùng lên một phần nên áp lực giảm.",
         "en": "F sin α lifts the box a little, so the normal force is smaller."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Thùng 10 kg được kéo trên sàn ngang bằng lực F = 50 N hướng chếch lên, hợp với phương ngang góc 30°; μ = 0,25; g = 10 m/s². Tính áp lực, lực ma sát trượt và gia tốc của thùng.",
         "en": "A 10 kg box is pulled on a flat floor by a force F = 50 N at 30° above the horizontal; μ = 0.25; g = 10 m/s². Find the normal force, the friction and the acceleration."
        }
       },
       {
        "ds": [
         {
          "vi": "Phương đứng: N + F·sin α = P → N = 100 − 50 · 0,5 = **75 N**.",
          "en": "Vertically: N + F·sin α = P → N = 100 − 50 × 0.5 = **75 N**."
         },
         {
          "vi": "F_mst = μN = 0,25 · 75 = **18,75 N**.",
          "en": "Friction = μN = 0.25 × 75 = **18.75 N**."
         },
         {
          "vi": "Phương ngang: a = (F·cos α − F_mst) / m = (43,30 − 18,75) / 10 ≈ **2,46 m/s²**.",
          "en": "Horizontally: a = (F·cos α − friction) / m = (43.30 − 18.75) / 10 ≈ **2.46 m/s²**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "When you pull upwards at an angle, you lift the box a little.",
     "Khi kéo chếch lên, em nâng thùng lên một chút."
    ],
    [
     "So the normal force is smaller than the weight, and the friction is smaller too.",
     "Vì vậy áp lực nhỏ hơn trọng lượng, ma sát cũng nhỏ hơn."
    ]
   ],
   "hoiGV": [
    [
     "Is N always equal to mg?",
     "N có luôn bằng mg không?",
     "No – only on a flat surface when the other forces are horizontal (không)."
    ]
   ],
   "lenh": [
    [
     "Split the force F into two parts first.",
     "Trước hết phân tích lực F thành hai thành phần."
    ]
   ],
   "tu": [
    [
     "at an angle",
     "/ət ən ˈæŋɡl/",
     "chếch, xiên một góc"
    ],
    [
     "component",
     "/kəmˈpəʊnənt/",
     "thành phần"
    ]
   ],
   "meo": "Bài lấy từ trang bài học bai/vl10-b18 (Ví dụ 2, hình dùng lại), đáp ứng yêu cầu Phụ lục I “vận dụng F = μN khi vật chuyển động có ma sát trên mặt phẳng ngang”. Đã tính lại: 50 · cos 30° = 43,30 N; a = 24,55/10 = 2,455 ≈ 2,46 m/s². Thiếu giờ: giao về nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập: Vật trượt xuống mặt phẳng nghiêng",
    "en": "Problem: A block slides down a slope"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai18/mat-phang-nghieng.svg",
        "w": 800,
        "h": 470,
        "alt": "Vật trên mặt phẳng nghiêng 30 độ: P hướng xuống, N vuông góc mặt nghiêng, Fms hướng lên dốc",
        "chu": {
         "vi": "Ma sát trượt hướng lên dốc, ngược chiều chuyển động.",
         "en": "Sliding friction points up the slope, opposite to the motion."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Vật 2 kg trượt xuống mặt phẳng nghiêng góc α = 30°, μ = 0,2, g = 9,8 m/s². Tính áp lực, lực ma sát và gia tốc của vật.",
         "en": "A 2 kg block slides down a slope at α = 30°, μ = 0.2, g = 9.8 m/s². Find the normal force, the friction and the acceleration."
        }
       },
       {
        "ds": [
         {
          "vi": "Vuông góc mặt nghiêng: N = P·cos α = 2 · 9,8 · 0,866 ≈ **16,97 N**.",
          "en": "At right angles to the slope: N = P·cos α = 2 × 9.8 × 0.866 ≈ **16.97 N**."
         },
         {
          "vi": "F_mst = μN = 0,2 · 16,97 ≈ **3,39 N**.",
          "en": "Friction = μN = 0.2 × 16.97 ≈ **3.39 N**."
         },
         {
          "vi": "Dọc mặt nghiêng (chiều dương xuống dốc): ma = P·sin α − F_mst → a = (9,80 − 3,39) / 2 ≈ **3,20 m/s²** (= g(sin α − μcos α)).",
          "en": "Along the slope (down is positive): ma = P·sin α − friction → a = (9.80 − 3.39) / 2 ≈ **3.20 m/s²** (= g(sin α − μcos α))."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "On a slope, the normal force is P times cos alpha, not P.",
     "Trên mặt nghiêng, áp lực bằng P nhân cos α, không phải P."
    ],
    [
     "Friction points up the slope because the block slides down.",
     "Ma sát hướng lên dốc vì vật trượt xuống."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the acceleration if the slope is wet and μ is smaller?",
     "Nếu mặt nghiêng ướt, μ nhỏ hơn thì gia tốc thế nào?",
     "It gets bigger (lớn hơn)."
    ],
    [
     "If there were no friction, what would a be?",
     "Nếu không có ma sát, a bằng bao nhiêu?",
     "a = g sin α = 4.9 m/s²."
    ]
   ],
   "lenh": [
    [
     "Choose axes along the slope and at right angles to it.",
     "Chọn trục dọc theo mặt nghiêng và vuông góc với mặt nghiêng."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "mặt phẳng nghiêng, dốc"
    ],
    [
     "incline",
     "/ˈɪnklaɪn/",
     "mặt phẳng nghiêng"
    ]
   ],
   "meo": "Thêm theo yêu cầu Phụ lục I (vận dụng F = μN trên mặt phẳng nghiêng); PowerPoint tham khảo không có. Đã tính lại: N = 16,974 N; F_ms = 3,395 N; P sin α = 9,80 N; a = 3,203 ≈ 3,20 m/s²; không ma sát a = 4,9 m/s². Hình tự vẽ."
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
         "vi": "Kéo vật 4 kg trượt đều trên sàn ngang bằng lực nằm ngang 12 N (g = 10 m/s²). Hệ số ma sát trượt là",
         "en": "A 4 kg object is pulled at a constant speed on a flat floor with a horizontal force of 12 N (g = 10 m/s²). The coefficient of sliding friction is"
        },
        "chon": [
         "0,3 / 0.3",
         "3",
         "0,12 / 0.12",
         "0,48 / 0.48"
        ],
        "dung": 0,
        "dap": {
         "vi": "Trượt đều: F = F_mst = μmg → μ = 12/40 = 0,3.",
         "en": "Constant speed: F = friction = μmg → μ = 12/40 = 0.3."
        }
       },
       {
        "cau": {
         "vi": "Lực ma sát trượt KHÔNG phụ thuộc vào",
         "en": "Sliding friction does NOT depend on"
        },
        "chon": [
         "vật liệu / the materials",
         "áp lực / the normal force",
         "diện tích tiếp xúc / the contact area",
         "tình trạng bề mặt / the surface condition"
        ],
        "dung": 2,
        "dap": {
         "vi": "Thí nghiệm 1: đổi mặt lớn, mặt nhỏ, số chỉ lực kế không đổi.",
         "en": "Experiment 1: large face or small face, the reading is the same."
        }
       },
       {
        "cau": {
         "vi": "Em đẩy tủ bằng lực 80 N theo phương ngang nhưng tủ không chuyển động. Lực ma sát nghỉ có độ lớn và chiều thế nào?",
         "en": "You push a wardrobe with 80 N sideways but it does not move. How big is the static friction and which way does it point?"
        },
        "dap": {
         "vi": "80 N, ngược chiều lực đẩy.",
         "en": "80 N, opposite to the push."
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
         "vi": "Ô tô 72 km/h phanh gấp, bánh xe trượt, μ = 0,5, g = 10 m/s². Quãng đường trượt là",
         "en": "A car at 72 km/h brakes hard and its wheels slide, μ = 0.5, g = 10 m/s². The sliding distance is"
        },
        "chon": [
         "20 m",
         "40 m",
         "80 m",
         "400 m"
        ],
        "dung": 1,
        "dap": {
         "vi": "v₀ = 20 m/s; a = μg = 5 m/s²; s = v₀²/(2a) = 400/10 = 40 m.",
         "en": "v₀ = 20 m/s; a = μg = 5 m/s²; s = v₀²/(2a) = 400/10 = 40 m."
        }
       },
       {
        "cau": {
         "vi": "Kể hai cách làm giảm ma sát có hại trong máy móc.",
         "en": "Give two ways to reduce harmful friction in machines."
        },
        "dap": {
         "vi": "Bôi trơn bằng dầu mỡ; dùng ổ bi (thay trượt bằng lăn); làm nhẵn bề mặt.",
         "en": "Oil or grease; ball bearings (roll instead of slide); smoother surfaces."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: F_mst = μN",
         "en": "Read aloud in English: F = μN"
        },
        "dap": {
         "vi": "“The sliding friction equals mu times the normal force.”",
         "en": "“The sliding friction equals mu times the normal force.”"
        }
       },
       {
        "cau": {
         "vi": "Vì sao lốp xe và đế giày có khía rãnh?",
         "en": "Why do tyres and shoe soles have grooves?"
        },
        "dap": {
         "vi": "Để tăng ma sát, chống trơn trượt (rãnh còn thoát nước khi trời mưa).",
         "en": "To increase friction and stop slipping (the grooves also let water out when it rains)."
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
   "meo": "Các hộp ôn ý chính (lấy từ câu tự kiểm tra và ví dụ của trang bài học bai/vl10-b18). Đã tính lại: μ = 12/40 = 0,3; s = 40 m."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: ma sát có lợi hay có hại?",
    "en": "Period 2 · Activity 4. Application: is friction helpful or harmful?"
   },
   "tieu": {
    "vi": "Ma sát lăn – thay trượt bằng lăn",
    "en": "Rolling friction – roll instead of slide"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Ma sát lăn** xuất hiện ở mặt tiếp xúc khi vật lăn trên một bề mặt.",
       "en": "**Rolling friction** appears at the contact surface when an object rolls on a surface."
      },
      {
       "vi": "Ma sát lăn **nhỏ hơn nhiều** so với ma sát trượt → thay vật trượt bằng vật lăn: bánh xe, con lăn, ổ bi.",
       "en": "Rolling friction is **much smaller** than sliding friction → we replace sliding with rolling: wheels, rollers, ball bearings."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại câu hỏi khởi động: muốn di chuyển cái tủ dễ dàng hơn → lắp bánh xe hoặc kê con lăn dưới tủ.",
      "en": "Back to the warm-up: to move the wardrobe more easily → put wheels or rollers under it."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao ở trục bánh xe đạp, quạt điện người ta lắp ổ bi?",
       "en": "Why are there ball bearings in bicycle wheels and electric fans?"
      },
      "chon": [
       {
        "vi": "Thay ma sát trượt bằng ma sát lăn nhỏ hơn nhiều",
        "en": "To change sliding friction into much smaller rolling friction"
       },
       {
        "vi": "Để tăng ma sát cho chắc",
        "en": "To increase friction"
       },
       {
        "vi": "Để tăng khối lượng",
        "en": "To add mass"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ổ bi giảm ma sát, giảm mài mòn và hao phí năng lượng.",
       "en": "Ball bearings reduce friction, wear and wasted energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Rolling is much easier than sliding.",
     "Lăn dễ hơn trượt rất nhiều."
    ],
    [
     "That is why we use wheels and ball bearings.",
     "Vì vậy ta dùng bánh xe và ổ bi."
    ]
   ],
   "hoiGV": [
    [
     "Name three things at home with wheels or ball bearings.",
     "Kể ba đồ vật ở nhà có bánh xe hoặc ổ bi.",
     "Fan, chair with wheels, suitcase, skateboard (quạt, ghế xoay, vali, ván trượt)."
    ]
   ],
   "lenh": [
    [
     "Roll a pen and slide a pen on your desk. Compare.",
     "Lăn chiếc bút rồi đẩy trượt chiếc bút trên bàn. So sánh."
    ]
   ],
   "tu": [
    [
     "rolling friction",
     "/ˈrəʊlɪŋ ˈfrɪkʃn/",
     "ma sát lăn"
    ],
    [
     "ball bearing",
     "/ˌbɔːl ˈbeərɪŋ/",
     "ổ bi"
    ],
    [
     "wheel",
     "/wiːl/",
     "bánh xe"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Theo PowerPoint tham khảo, mục “Em có biết – Ứng dụng ma sát lăn” (thay vật trượt bằng vật lăn; ma sát lăn nhỏ hơn nhiều ma sát trượt) và câu hỏi “Có cách nào làm cái tủ di chuyển dễ dàng hơn không?”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: ma sát có lợi hay có hại?",
    "en": "Period 2 · Activity 4. Application: is friction helpful or harmful?"
   },
   "tieu": {
    "vi": "IV. Lực ma sát trong đời sống",
    "en": "IV. Friction in daily life"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Có ích → làm tăng",
        "en": "Useful → increase it"
       },
       {
        "vi": "Có hại → làm giảm",
        "en": "Harmful → reduce it"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ví dụ",
         "en": "Examples"
        },
        {
         "vi": "đi lại, cầm nắm, viết; phanh xe; vận động viên xoa phấn vào tay; mài dao",
         "en": "walking, holding, writing; brakes; gymnasts put chalk on their hands; sharpening a knife"
        },
        {
         "vi": "mòn lốp, mòn chi tiết máy, nóng máy, tốn nhiên liệu; khó đẩy vật nặng",
         "en": "worn tyres and machine parts, hot engines, more fuel; heavy things are hard to push"
        }
       ],
       [
        {
         "vi": "Cách làm",
         "en": "How"
        },
        {
         "vi": "lốp, đế giày có khía rãnh; rắc cát trên đường trơn; giày đinh; xoa phấn",
         "en": "tyres and shoe soles with grooves; sand on slippery roads; spiked shoes; chalk"
        },
        {
         "vi": "dầu mỡ bôi trơn; làm nhẵn bề mặt; ổ bi, bánh xe; đệm khí",
         "en": "oil and grease; smoother surfaces; ball bearings, wheels; air cushions"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ô tô phanh gấp trên đường ướt dễ bị trượt dài vì",
       "en": "A car that brakes hard on a wet road slides further because"
      },
      "chon": [
       {
        "vi": "μ giữa lốp và mặt đường nhỏ hơn",
        "en": "μ between the tyres and the road is smaller"
       },
       {
        "vi": "trọng lượng xe tăng",
        "en": "the car's weight increases"
       },
       {
        "vi": "diện tích tiếp xúc tăng",
        "en": "the contact area increases"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nước làm giảm μ (0,7 → 0,5) nên lực ma sát nhỏ hơn, xe trượt xa hơn.",
       "en": "Water reduces μ (0.7 → 0.5), so friction is smaller and the car slides further."
      }
     }
    }
   ],
   "giang": [
    [
     "Friction can help us, and it can also cause problems.",
     "Ma sát có thể giúp ta, cũng có thể gây hại."
    ],
    [
     "Tyres have grooves to increase friction. Machines use oil to reduce it.",
     "Lốp xe có khía rãnh để tăng ma sát. Máy móc dùng dầu để giảm ma sát."
    ]
   ],
   "hoiGV": [
    [
     "Why do gymnasts put chalk on their hands?",
     "Vì sao vận động viên thể dục dụng cụ xoa phấn vào tay?",
     "Chalk dries sweat and increases friction, so they don't slip (tăng ma sát, không trơn tay)."
    ],
    [
     "Can friction help something move forward?",
     "Ma sát có thể thúc đẩy chuyển động không?",
     "Yes – walking, car tyres pushing on the road (có – đi bộ, bánh xe)."
    ]
   ],
   "lenh": [
    [
     "In groups, add two more examples to each column.",
     "Theo nhóm, thêm hai ví dụ vào mỗi cột."
    ]
   ],
   "tu": [
    [
     "groove",
     "/ɡruːv/",
     "khía rãnh"
    ],
    [
     "wear",
     "/weə(r)/",
     "mài mòn"
    ],
    [
     "slippery",
     "/ˈslɪpəri/",
     "trơn trượt"
    ]
   ],
   "meo": "Theo PowerPoint tham khảo, mục “IV. Lực ma sát trong đời sống” (người đi trên đường; VĐV xoa phấn; ma sát cản trở/thúc đẩy; thể thao; cách giảm ma sát; viết bảng; ô tô phanh gấp; ổ bi; mài dao). Đúng yêu cầu Phụ lục I: vai trò có ích, có hại; biện pháp tăng/giảm ma sát (lốp xe, phanh, ổ bi, dầu mỡ)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Dự án nhỏ: Infographic “Ma sát – bạn hay thù?”",
    "en": "Mini project: Infographic “Friction – friend or enemy?”"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xác định nhu cầu, tìm kiếm: vật liệu ma sát thấp trong công nghiệp (ví dụ lớp phủ chống dính, ổ bi gốm) hoặc biện pháp tăng ma sát cho an toàn giao thông (gai lốp, mặt đường chống trơn). Dùng từ khoá chính xác, lọc nguồn đáng tin, ghi nguồn. **[1.1.NC1a]**",
       "en": "Decide what you need and search: low-friction materials in industry (e.g. non-stick coatings, ceramic bearings) or ways to increase friction for road safety (tyre treads, anti-skid road surfaces). Use exact keywords, filter reliable sources, write down the sources. **[1.1.NC1a]**"
      },
      {
       "vi": "Thiết kế infographic/poster (Canva, PowerPoint): 1 ví dụ ma sát có ích (phanh xe), 1 ví dụ có hại (mòn trục) và cách xử lí (ổ bi, dầu mỡ); có công thức F = μN và một con số từ bảng μ. **[3.1.NC1b]**",
       "en": "Design an infographic or poster (Canva, PowerPoint): one useful example (brakes), one harmful example (worn axles) and the solution (ball bearings, oil); include F = μN and one value from the μ table. **[3.1.NC1b]**"
      },
      {
       "vi": "Dùng ảnh tự chụp hoặc tự vẽ; ghi nguồn nếu dùng tư liệu của người khác.",
       "en": "Use your own photos or drawings; give credit if you use other people's material."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Tiêu chí: đúng kiến thức (40%) · rõ ràng, đẹp (30%) · có nguồn tin cậy (20%) · song ngữ Anh – Việt (10%).",
      "en": "Criteria: correct physics (40%) · clear and attractive (30%) · reliable sources (20%) · bilingual (10%)."
     }
    }
   ],
   "giang": [
    [
     "Your group will make an infographic: friction – friend or enemy?",
     "Nhóm em sẽ làm một infographic: Ma sát – bạn hay thù?"
    ],
    [
     "Search carefully and always write down your sources.",
     "Tìm kiếm cẩn thận và luôn ghi lại nguồn."
    ]
   ],
   "hoiGV": [
    [
     "Which keywords will you use for your search?",
     "Em sẽ dùng từ khoá nào để tìm kiếm?",
     "e.g. “low friction material bearing”, “anti-skid road surface” (từ khoá cụ thể)."
    ]
   ],
   "lenh": [
    [
     "Share your file in the class folder before Friday.",
     "Chia sẻ tệp vào thư mục lớp trước thứ Sáu."
    ]
   ],
   "tu": [
    [
     "poster",
     "/ˈpəʊstə(r)/",
     "áp phích"
    ],
    [
     "non-stick coating",
     "/ˌnɒn ˈstɪk ˈkəʊtɪŋ/",
     "lớp phủ chống dính"
    ],
    [
     "tread",
     "/tred/",
     "gai lốp"
    ],
    [
     "credit",
     "/ˈkredɪt/",
     "ghi nguồn"
    ]
   ],
   "meo": "Hoạt động theo năng lực số của Phụ lục I/III (1.1.NC1a: tìm kiếm vật liệu ma sát thấp, biện pháp tăng ma sát cho an toàn giao thông; 3.1.NC1b: thiết kế infographic, poster về ổ bi, phanh xe). Trên lớp: giao nhiệm vụ, hướng dẫn tiêu chí (4 phút); làm ở nhà, trình bày tiết sau. Không có máy tính: vẽ poster trên giấy A3. Ví dụ vật liệu chỉ để gợi ý, không đưa số liệu μ chưa kiểm chứng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: ma sát có lợi hay có hại?",
    "en": "Period 2 · Activity 4. Application: is friction helpful or harmful?"
   },
   "tieu": {
    "vi": "AI, phanh ABS và xe tự hành trên mặt đường thay đổi",
    "en": "AI, ABS brakes and self-driving cars on changing roads"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai18/ai-phanh.svg",
        "w": 800,
        "h": 400,
        "alt": "Sơ đồ dữ liệu mặt đường, mô hình AI dự báo μ, điều khiển phanh ABS; quãng đường trượt từ 72 km/h: đường khô 29 m, ướt 41 m, băng 204 m",
        "chu": {
         "vi": "Quãng đường trượt tính theo s = v²/(2μg); AI dự báo μ để xe chủ động giảm tốc. **[NLc, NLa]**",
         "en": "Sliding distance from s = v²/(2μg); AI predicts μ so the car can slow down in time. **[NLc, NLa]**"
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Một trợ lí AI trả lời (mẫu do giáo viên soạn): “Trên băng μ = 0,1, quãng đường phanh chỉ gấp khoảng 2 lần trên đường khô.”",
         "en": "An AI assistant answers (a sample written by the teacher): “On ice, μ = 0.1, so the braking distance is only about 2 times longer than on a dry road.”"
        }
       },
       {
        "ds": [
         {
          "vi": "Kiểm chứng: s tỉ lệ nghịch với μ → s_băng / s_khô = 0,7 / 0,1 = **7 lần** (204 m so với 29 m). AI sai! **[NLc]**",
          "en": "Check: s is inversely proportional to μ → s_ice / s_dry = 0.7 / 0.1 = **7 times** (204 m vs 29 m). The AI is wrong! **[NLc]**"
         },
         {
          "vi": "ABS: không để bánh xe bị khoá cứng, giữ bánh xe lăn (ma sát nghỉ giữa lốp và đường, thường lớn hơn ma sát trượt) và người lái vẫn đánh lái được.",
          "en": "ABS stops the wheels from locking. The tyres keep rolling (static friction with the road, usually bigger than sliding friction) and the driver can still steer."
         },
         {
          "vi": "**[NLa]** Thiết kế mô phỏng: cảm biến (mưa, nhiệt độ mặt đường) → AI dự báo μ → giảm tốc, tăng khoảng cách an toàn. Ai chịu trách nhiệm khi AI dự báo sai?",
          "en": "**[NLa]** Design a simulation: sensors (rain, road temperature) → AI predicts μ → slow down and keep a longer safe distance. Who is responsible if the AI predicts wrongly?"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "AI can predict how slippery the road is from rain and temperature.",
     "AI có thể dự báo mặt đường trơn đến đâu từ mưa và nhiệt độ."
    ],
    [
     "But we must check AI answers with physics. Here the AI is wrong.",
     "Nhưng ta phải kiểm chứng câu trả lời của AI bằng vật lí. Ở đây AI sai."
    ],
    [
     "ABS keeps the wheels rolling, so the car stops safely and can still steer.",
     "ABS giữ cho bánh xe lăn, nên xe dừng an toàn và vẫn đánh lái được."
    ]
   ],
   "hoiGV": [
    [
     "Why does the sliding distance not depend on the car's mass?",
     "Vì sao quãng đường trượt không phụ thuộc khối lượng xe?",
     "a = μg, so m cancels out (khối lượng bị triệt tiêu)."
    ],
    [
     "What data would an AI need to predict μ?",
     "AI cần dữ liệu gì để dự báo μ?",
     "Rain, humidity, road temperature, road type, tyre condition (mưa, độ ẩm, nhiệt độ, loại mặt đường, lốp)."
    ]
   ],
   "lenh": [
    [
     "Find the mistake in the AI answer.",
     "Tìm lỗi sai trong câu trả lời của AI."
    ]
   ],
   "tu": [
    [
     "anti-lock braking system",
     "/ˌænti lɒk ˈbreɪkɪŋ ˈsɪstəm/",
     "hệ thống chống bó cứng phanh (ABS)"
    ],
    [
     "skid",
     "/skɪd/",
     "trượt bánh"
    ],
    [
     "steer",
     "/stɪə(r)/",
     "đánh lái"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI và khung 3439 (NLc: dùng AI dự báo hệ số ma sát theo dữ liệu môi trường, đánh giá phanh ABS thông minh; NLa: thiết kế giải pháp AI mô phỏng cho xe an toàn) trong Phụ lục I/III. Câu trả lời “AI” là mẫu có cài lỗi để học sinh phát hiện (không cần mạng). Đã tính lại với g = 9,8, v = 20 m/s: 400/(2·0,7·9,8) = 29,2 m; μ = 0,5: 40,8 m; μ = 0,1: 204,1 m. Giá trị μ theo bảng của PowerPoint tham khảo."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: ma sát có lợi hay có hại?",
    "en": "Period 2 · Activity 4. Application: is friction helpful or harmful?"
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
        "friction",
        "lực ma sát"
       ],
       [
        "static friction",
        "ma sát nghỉ"
       ],
       [
        "sliding friction",
        "ma sát trượt"
       ],
       [
        "rolling friction",
        "ma sát lăn"
       ],
       [
        "coefficient of friction",
        "hệ số ma sát"
       ],
       [
        "normal force",
        "lực pháp tuyến, phản lực vuông góc"
       ],
       [
        "ball bearing",
        "ổ bi"
       ],
       [
        "lubricant",
        "chất bôi trơn"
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
     "Which kind of friction is the smallest?",
     "Loại ma sát nào nhỏ nhất?",
     "Rolling friction (ma sát lăn)."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Theo tài liệu tập huấn: đây là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp friction, static friction, sliding friction, coefficient of friction, lubricant lấy đúng nghĩa trong bảng từ vựng (slide 4); “normal force” ghi “lực pháp tuyến” theo bảng từ."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: ma sát có lợi hay có hại?",
    "en": "Period 2 · Activity 4. Application: is friction helpful or harmful?"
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
        "vi": "Lực ma sát trượt luôn ngược chiều chuyển động tương đối của vật.",
        "en": "Sliding friction is always opposite to the relative motion of the object.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Diện tích tiếp xúc càng lớn thì lực ma sát trượt càng lớn.",
        "en": "The bigger the contact area, the bigger the sliding friction.",
        "dung": false,
        "giai": {
         "vi": "Sai. F_mst không phụ thuộc diện tích tiếp xúc.",
         "en": "False. Sliding friction does not depend on the contact area."
        }
       },
       {
        "vi": "Hệ số ma sát trượt μ có đơn vị là N.",
        "en": "The coefficient of friction μ is measured in newtons.",
        "dung": false,
        "giai": {
         "vi": "Sai. μ = F/N không có đơn vị.",
         "en": "False. μ = F/N has no unit."
        }
       },
       {
        "vi": "Ma sát lăn nhỏ hơn nhiều so với ma sát trượt.",
        "en": "Rolling friction is much smaller than sliding friction.",
        "dung": true,
        "giai": {
         "vi": "Đúng – vì thế dùng bánh xe, ổ bi.",
         "en": "True – that is why we use wheels and ball bearings."
        }
       },
       {
        "vi": "Ma sát luôn có hại.",
        "en": "Friction is always harmful.",
        "dung": false,
        "giai": {
         "vi": "Sai. Nhờ ma sát ta đi lại, cầm nắm, phanh xe.",
         "en": "False. Friction lets us walk, hold things and brake."
        }
       },
       {
        "vi": "Trên mặt phẳng nghiêng, áp lực bằng trọng lượng của vật.",
        "en": "On a slope, the normal force equals the weight.",
        "dung": false,
        "giai": {
         "vi": "Sai. N = P·cos α < P.",
         "en": "False. N = P·cos α < P."
        }
       },
       {
        "vi": "Ma sát nghỉ cực đại thường lớn hơn ma sát trượt.",
        "en": "Maximum static friction is usually bigger than sliding friction.",
        "dung": true,
        "giai": {
         "vi": "Đúng – bắt đầu đẩy khó hơn giữ cho vật tiếp tục trượt.",
         "en": "True – starting to push is harder than keeping it sliding."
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
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: ma sát có lợi hay có hại?",
    "en": "Period 2 · Activity 4. Application: is friction helpful or harmful?"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Ma sát nghỉ: vật có xu hướng chuyển động nhưng chưa chuyển động; độ lớn bằng thành phần ngoại lực song song mặt tiếp xúc, có giá trị cực đại.",
       "en": "Static friction: the object tends to move but does not; it equals the parallel part of the applied force, up to a maximum."
      },
      {
       "vi": "Ma sát trượt: **F_mst = μN**, ngược chiều chuyển động; phụ thuộc vật liệu, tình trạng bề mặt, áp lực; không phụ thuộc diện tích tiếp xúc.",
       "en": "Sliding friction: **F = μN**, opposite to the motion; it depends on the materials, the surfaces and N, not on the contact area."
      },
      {
       "vi": "Ma sát lăn nhỏ hơn nhiều ma sát trượt (bánh xe, ổ bi).",
       "en": "Rolling friction is much smaller than sliding friction (wheels, ball bearings)."
      },
      {
       "vi": "Ma sát có ích → tăng (khía rãnh, phấn); có hại → giảm (dầu mỡ, ổ bi, làm nhẵn).",
       "en": "Useful friction → increase it (grooves, chalk); harmful friction → reduce it (oil, ball bearings, smooth surfaces)."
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
       "vi": "Hoàn thành infographic nhóm (slide 20) và tệp bảng tính thí nghiệm 2 (slide 10).",
       "en": "Finish your group infographic (slide 20) and the spreadsheet for Experiment 2 (slide 10)."
      },
      {
       "vi": "Bài kéo xiên (slide 16) nếu chưa làm; làm bài tập SGK Bài 18.",
       "en": "The angled pull problem (slide 16) if not finished; do the textbook exercises for Lesson 18."
      },
      {
       "vi": "Vật 5 kg trượt trên sàn ngang, μ = 0,2, g = 10 m/s², bị đẩy bằng lực ngang 15 N. Tính gia tốc. (Đáp số: 1 m/s²)",
       "en": "A 5 kg box slides on a flat floor, μ = 0.2, g = 10 m/s², pushed by a horizontal force of 15 N. Find the acceleration. (Answer: 1 m/s²)"
      },
      {
       "vi": "Đọc trước Bài 19. Lực cản và lực nâng.",
       "en": "Read Lesson 19. Drag and lift."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. There are three kinds of friction: static, sliding and rolling.",
     "Cùng tổng kết. Có ba loại ma sát: nghỉ, trượt và lăn."
    ],
    [
     "Sliding friction equals mu N.",
     "Ma sát trượt bằng μN."
    ],
    [
     "Next lesson: drag and lift. Thank you, class. See you next time!",
     "Bài sau: lực cản và lực nâng. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "Name one way to increase friction and one way to reduce it.",
     "Nêu một cách tăng và một cách giảm ma sát.",
     "Grooves on tyres; oil (khía rãnh; dầu mỡ)."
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
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Tóm tắt theo SGK và trang bài học. Bài về nhà (Ví dụ 1 trang bài học) đã tính lại: F_mst = 0,2 · 50 = 10 N; a = (15 − 10)/5 = 1 m/s²; ma sát nghỉ cực đại 12 N < 15 N nên hộp trượt (theo đồ thị minh hoạ)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 19. Lực cản và lực nâng.",
      "en": "See you in Lesson 19. Drag and lift."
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
