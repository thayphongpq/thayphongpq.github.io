/* Bài giảng song ngữ – Vật lí 12 – Chương I. Vật lí nhiệt – Bài 2. Nội năng. Định luật I của nhiệt động lực học
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 2–3; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 5.1.NC1a, 2.2.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLa.
   - PowerPoint bộ KGV: "kenhgiaovien_b2_dinh_luat_1_cua_nhiet_dong_luc_hoc.pptx" (khởi động mài dao – Hình 2.1, Câu hỏi 1 tr.13,
     hai thí nghiệm thực hiện công / truyền nhiệt với cảm biến nhiệt độ, Câu hỏi 2 tr.14, Luyện tập 1 tr.15, Ví dụ và Luyện tập 2 tr.16,
     7 câu trắc nghiệm, 2 câu đúng/sai, Vận dụng búa đập miếng sắt, Tổng kết, Hướng dẫn về nhà).
   - PowerPoint bộ PPTVL 12 (thư mục "PPTVL 12"): tên tệp lệch số bài – "BÀI 3 NỘI NĂNG - ĐỊNH LUẬT I NHIỆT ĐỘNG LỰC HỌC.pptx"
     (fileId 1xyEYGnJOdxre4nfPpfLzHsugiW7sPs7n): mở đầu về Joule, U = f(T, V), các ví dụ thực hiện công (ấn pit-tông, chà miếng kim loại)
     và truyền nhiệt (hơ ống nghiệm, thả kim loại vào nước nóng), động cơ nhiệt, 10 câu trắc nghiệm, 2 câu đúng/sai, 3 câu trả lời ngắn.
   - Trang bài học bai/vl12-b02-noi-nang.json (tên tiếng Anh, thuật ngữ); hình dùng lại: ../bai/hinh/vl12-b02-quy-uoc-dau.svg.
   Công cụ đọc PowerPoint chỉ trả chữ: hình SGK (Hình 2.1, hình thí nghiệm) được vẽ lại thành sơ đồ SVG trong thư mục vl12-bai02/.
   ĐÃ BỎ / ĐÃ SỬA so với PowerPoint (thầy xem lại):
   - Số đo nhiệt độ trong hai thí nghiệm (PowerPoint để bảng trống) là SỐ LIỆU MINH HOẠ, có ghi rõ trên slide.
   - PPTVL 12: phần "Động cơ nhiệt – máy lạnh" thuộc chương trình cũ, không có trong yêu cầu cần đạt Bài 2 → để thành slide phần thêm
     (them: true), chỉ giữ Q₁ = Q₂ + A và H = A/Q₁. Câu đúng/sai về động cơ nhiệt: lời giải gốc ghi "Q₁/Q₂ = 1000/650 = 13/20" → đúng là
     20/13; câu trả lời ngắn 3 ghi "H = 2%" → đúng là 20% (câu này đã bỏ, vì cần công thức hiệu suất cực đại ngoài chương trình).
   - PPTVL 12: quy ước "ΔU < 0 nội năng vật tăng" là lỗi gõ → "giảm"; Câu 10 có hai phương án trùng nhau → đã sửa phương án nhiễu.
   - PPTVL 12: công thức Q = mcΔT thuộc Bài 4 (Nhiệt dung riêng) → không đưa vào bài này.
   - Câu đúng/sai KGV số 2 dùng công của khí khi áp suất không đổi |A| = p·ΔV (suy ra từ F = pS, A = F·d của Vật lí 10); SGK Bài 2 không
     nêu công thức này → giữ, có ghi gợi ý trong lời giải.
   - Tài liệu tiếng Anh thường viết ΔU = Q − W (W là công hệ THỰC HIỆN); SGK viết ΔU = A + Q (A là công hệ NHẬN) → bài giảng dùng
     đúng SGK và nhắc học sinh phân biệt (slide hoạt động AI).
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,6), tiếng Anh dùng dấu chấm (0.6).
   Rà soát 13/12/2026: SGK Bài 2 ở tr.10–14 (đối chiếu lời giải SGK trên loigiaihay.com, vietjack.com). PowerPoint KGV ghi
   trang 12–16, “Hình 2.1 mài dao”, “Luyện tập 1, 2”, “Vận dụng búa đập miếng sắt” – KHÔNG khớp SGK → đổi “mở sách trang 10”,
   gắn đúng câu hỏi: mở đầu tr.10 (nước đang sôi), câu hỏi tr.10 (U phụ thuộc T, V), Hoạt động tr.11 (ống nghiệm – nút bấc),
   câu hỏi 1, 2 tr.11, câu hỏi tr.12 (ý nghĩa ΔU = Q, ΔU = A, ΔU = A + Q – thêm bảng ở slide 15), Hoạt động tr.13 (máy hơi nước,
   động cơ đốt trong – slide 18), câu hỏi 1, 2 tr.14 (nóng chảy/ngưng tụ; vật trượt dốc A_ms = −94,5 J – thêm bài 3 slide 17);
   ví dụ/bài tập không có trong bỏ chữ “SGK”. Vẽ lại hình quy ước dấu (song ngữ, nhãn không đè mũi tên): vl12-bai02/quy-uoc-dau.svg.
   Thêm slide 12 thí nghiệm: PhET “Gas Properties” + YouTube ElRq5v8GZEg “Adiabatic Compression” (Williams College Physics).
   Đánh số lại slide 13–28; thêm đáp án mẫu câu hỏi GV trò chơi; thêm khbd. Thầy xem lại: đáp án câu hỏi tr.12, tr.14 theo SGV.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ.
     Thời lượng: tiết 1 giữ 45 phút (slide 3: 2 → 1 phút, ô chữ slide 6: 5 → 3 phút); tiết 2, 3 không đổi (41 và 45 phút). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (7'), HĐ2.1. (13'), HĐ2.2. (20'), HĐ2.3. (22'), HĐ2.4. (18'), HĐ3. (39'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai02",
 "tomTat": "../#/bai/bai-2-noi-nang-dinh-luat-i-cua-nhiet-dong-luc-hoc",
 "tieuDe": {
  "vi": "Bài 2. Nội năng. Định luật I của nhiệt động lực học",
  "en": "Lesson 2. Internal energy. The first law of thermodynamics"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 2–3 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "4 bộ thí nghiệm: xilanh có pit-tông, cảm biến nhiệt độ (nối máy tính nếu có), giá đỡ, cốc nước nóng 60–70 °C; nếu không có cảm biến: bơm xe đạp, nhiệt kế.",
     "en": "4 sets: a syringe with a piston, a temperature sensor (connected to a computer if possible), a stand, a beaker of water at 60–70 °C; if there is no sensor: a bicycle pump and a thermometer."
    },
    {
     "vi": "Biểu diễn Hoạt động SGK tr.11 (nếu có): ống nghiệm, nút bấc, đèn cồn, kẹp ống nghiệm, kính bảo hộ.",
     "en": "Demo of the textbook activity on p.11 (if possible): a test tube, a cork, a spirit lamp, a test-tube holder, safety glasses."
    },
    {
     "vi": "Phiếu học tập: bảng ghi số liệu 3 lần đo; thẻ ✔ Đúng / ✘ Sai; bảng điểm 4 đội.",
     "en": "Worksheet: a data table for 3 trials; TRUE / FALSE cards; a score board for 4 teams."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 1 (mô hình động học phân tử) và Vật lí 10 (công A = F·d, động năng, thế năng, bảo toàn năng lượng); mỗi nhóm một điện thoại/máy tính có bảng tính (Excel/Google Trang tính).",
     "en": "Review Lesson 1 and Physics 10 (work, kinetic and potential energy, conservation of energy); one phone or computer with a spreadsheet app per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit” của tài liệu, ôn chương Vật lí nhiệt: phân tích năng lượng của ấm đun nước, nước đá, điều hoà…; báo cáo bằng tiếng Anh). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 5 “Keeping Cool in Vietnam – A Thermal Energy Audit”, reviewing the thermal physics chapter: an energy audit of a kettle, melting ice, cooling a room…, presented in English). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "molecular kinetic energy",
     "am": "/məˈlekjələ kɪˈnetɪk ˈenədʒi/",
     "nghia": "động năng phân tử",
     "cau": "The molecular kinetic energy depends on the speed of the continuously moving molecules."
    },
    {
     "tu": "intermolecular potential energy",
     "am": "/ˌɪntəməˈlekjələ pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng tương tác phân tử",
     "cau": "The intermolecular potential energy depends on the distance between the interacting molecules."
    },
    {
     "tu": "increase in internal energy",
     "am": "/ˈɪŋkriːs ɪn ɪnˈtɜːnl ˈenədʒi/",
     "nghia": "độ biến thiên nội năng",
     "cau": "The increase in internal energy equals the sum of the work done on the system and the thermal energy transferred to the system by heating."
    },
    {
     "tu": "first law of thermodynamics",
     "am": "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/",
     "nghia": "định luật I nhiệt động lực học",
     "cau": "The first law of thermodynamics is an application of the principle of conservation of energy to processes involving internal energy changes."
    },
    {
     "tu": "work done",
     "am": "/wɜːk dʌn/",
     "nghia": "công thực hiện",
     "cau": "Work done on the system transfers energy to the gas by compressing it."
    },
    {
     "tu": "heat",
     "am": "/hiːt/",
     "nghia": "nhiệt lượng",
     "cau": "When two objects are placed in thermal contact, heat is transferred from the one at a higher temperature to the one at a lower temperature."
    },
    {
     "tu": "thermal equilibrium",
     "am": "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "nghia": "trạng thái cân bằng nhiệt",
     "cau": "Two objects in physical contact that no longer exchange heat are in thermal equilibrium."
    },
    {
     "tu": "heat engine",
     "am": "/hiːt ˈendʒɪn/",
     "nghia": "động cơ nhiệt",
     "cau": "A heat engine converts part of the internal energy of fuel into mechanical energy."
    },
    {
     "tu": "hot/cold reservoir",
     "am": "/hɒt kəʊld ˈrezəvwɑː(r)/",
     "nghia": "nguồn nóng/lạnh",
     "cau": "The hot reservoir supplies a certain amount of heat to the heat engine."
    },
    {
     "tu": "joule",
     "am": "/dʒuːl/",
     "nghia": "jun",
     "cau": "Work, heat and internal energy are all measured in the SI unit, the joule (J)."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "Internal energy is the sum of the kinetic and potential energies of the molecules of a system.",
       "Heat is the energy transferred from a hotter object to a colder one."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách làm thay đổi nội năng",
       "en": "Describing how internal energy changes"
      },
      "mau": [
       "The internal energy of the air increases because work is done on it when we push the piston.",
       "The water cools down because it gives heat to the surroundings."
      ]
     },
     {
      "chucNang": {
       "vi": "Xác định dấu và tính toán có đơn vị",
       "en": "Stating signs and calculating with units"
      },
      "mau": [
       "The gas receives heat, so Q is positive: Q = +400 J.",
       "The gas expands and does work, so A is negative. The increase in internal energy is 250 joules."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng bảo toàn năng lượng",
       "en": "Explaining with conservation of energy"
      },
      "mau": [
       "The mechanical energy lost is converted into internal energy of the block and the ramp."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi báo cáo số liệu hai thí nghiệm, nêu dấu của A và Q trong bảng câu hỏi SGK tr.12, giải thích lỗi dấu trong câu trả lời của AI, trình bày ý tưởng ấm đun nước thông minh, giải thích tình huống búa đập miếng sắt và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report the data of the two experiments, state the signs of A and Q in the table of textbook questions on p.12, explain the sign error in an AI answer, present the smart-kettle idea, explain the hammer-and-iron situation and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Nội năng U = tổng động năng và thế năng tương tác của các phân tử, phụ thuộc T và V, đơn vị J; hai cách làm biến đổi nội năng: thực hiện công và truyền nhiệt; nhiệt lượng; định luật I ΔU = A + Q với quy ước dấu (nhận – dương, cho – âm).",
     "en": "Internal energy U = the sum of the kinetic and potential energies of the molecules, depending on T and V, unit J; two ways to change internal energy: doing work and heat transfer; heat; the first law ΔU = A + Q with sign rules (received – positive, given out – negative)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa nội năng, mô tả cách làm thay đổi nội năng, nêu dấu và kết quả có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to define internal energy, describe how it changes, and state signs and results with units."
    },
    "cognition": {
     "vi": "Thí nghiệm, ghi và xử lí số liệu (lặp 3 lần, tính trung bình); xác định dấu A, Q trong từng tình huống; vận dụng bảo toàn năng lượng; phát hiện lỗi dấu trong câu trả lời của AI.",
     "en": "Experiment, record and process data (3 trials, averages); decide the signs of A and Q in each situation; apply conservation of energy; spot a sign error in an AI answer."
    },
    "culture": {
     "vi": "Thí nghiệm của Joule (1818–1889) và đơn vị jun; thợ rèn; tiết kiệm điện khi đun nước; động cơ xe máy, ô tô ở Việt Nam.",
     "en": "Joule's experiments (1818–1889) and the unit joule; blacksmiths; saving electricity when boiling water; motorbike and car engines in Viet Nam."
    }
   },
   "phieu": {
    "tomTat": [
     "Internal energy depends on the state of the system. It is the sum of the kinetic and potential energies of the randomly moving molecules of the system.",
     "Internal energy can be changed in two ways: by doing work and by heat transfer. Heat is the energy transferred from a hotter object to a colder one.",
     "The first law of thermodynamics: ΔU = A + Q (in the MOET guide: ΔU = q + W). Q is the heat transferred to the system and A is the work done on the system: they are positive when the system receives energy and negative when it gives energy out."
    ],
    "viDu": {
     "de": "A gas is enclosed in a cylinder with a movable piston. The gas is heated by supplying 400 J of thermal energy. As a result, the gas expands and does 150 J of work on its surroundings. Calculate the increase in the internal energy of the gas.",
     "buoc": [
      "Step 1 – Identify the known values and signs: the gas receives heat, so Q = +400 J; the gas expands and does work on its surroundings, so the work done on the gas is A = −150 J.",
      "Step 2 – Write the formula: the first law of thermodynamics, ΔU = A + Q.",
      "Step 3 – Substitute and conclude: ΔU = (−150) + 400 = 250 J. The internal energy of the gas increases by 250 J."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The internal energy of a fixed amount of gas depends on",
      "chon": [
       "its temperature and volume.",
       "the speed of the container.",
       "the height of the container above the ground.",
       "the colour of the container."
      ],
      "dung": 0,
      "dap": "A. Internal energy is the energy of the molecules: the kinetic energy depends on the temperature and the potential energy depends on the distance between molecules (the volume). The motion or position of the whole container does not change it."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "heat",
        "nhiệt lượng"
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt"
       ],
       [
        "heat engine",
        "động cơ nhiệt"
       ],
       [
        "work done",
        "công thực hiện"
       ]
      ],
      "dap": "1 – nhiệt lượng; 2 – trạng thái cân bằng nhiệt; 3 – động cơ nhiệt; 4 – công thực hiện."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In ΔU = A + Q, Q is positive when the system ______ heat. A is negative when the gas ______ and does work on its surroundings. Both are measured in ______.",
      "dap": "receives (absorbs); expands; joules (J)."
     },
     {
      "loai": "dungSai",
      "de": "A gas in a cylinder receives 300 J of heat and, at the same time, pushes the piston out, doing 100 J of work on its surroundings.",
      "y": [
       {
        "en": "Q = +300 J.",
        "dung": true
       },
       {
        "en": "A = +100 J.",
        "dung": false
       },
       {
        "en": "The increase in internal energy of the gas is 200 J.",
        "dung": true
       },
       {
        "en": "The internal energy of the gas decreases.",
        "dung": false
       }
      ],
      "dap": "a True: the gas receives heat. b False: the gas does work, so the work done on it is A = −100 J. c True: ΔU = −100 + 300 = 200 J. d False: ΔU > 0, so the internal energy increases."
     },
     {
      "loai": "tinh",
      "de": "A closed system receives 500 J of heat from its surroundings, and external forces compressing it do 200 J of work on it. Calculate the increase in internal energy of the system.",
      "dap": "Q = +500 J, A = +200 J. ΔU = A + Q = 200 + 500 = 700 J. The internal energy increases by 700 J."
     },
     {
      "loai": "tinh",
      "de": "A block of mass 1 kg slides from rest down a ramp 21 m long, inclined at 30° to the horizontal. Its speed at the bottom is 4.1 m/s. Take g = 9.8 m/s². (a) Calculate the work done by the friction force. (b) Calculate the total increase in internal energy of the block and the ramp.",
      "dap": "(a) Loss of potential energy: mgh = 1 × 9.8 × 21 × sin 30° = 102.9 J. Kinetic energy at the bottom: ½ × 1 × 4.1² ≈ 8.4 J. Work done by friction = 8.4 − 102.9 ≈ −94.5 J. (b) The mechanical energy lost becomes internal energy: ΔU ≈ 94.5 J (shared between the block and the ramp)."
     },
     {
      "loai": "tinh",
      "de": "In one cycle of a heat engine, the working substance absorbs 1200 J of heat from the hot reservoir and does 400 J of useful mechanical work. Its internal energy is the same at the end of the cycle. Calculate the heat transferred to the cold reservoir.",
      "dap": "Over one cycle ΔU = 0, so the energy in equals the energy out: Q₁ = Q₂ + A, so Q₂ = 1200 − 400 = 800 J."
     },
     {
      "loai": "giaiThich",
      "de": "A blacksmith hammers a piece of iron until it is hot, then drops it into a bucket of cold water. (a) In each stage, how does the internal energy of the iron change, and in which way (doing work or heat transfer)? (b) When does the heat transfer stop?",
      "dap": "(a) Hammering: work is done on the iron (A > 0), so its internal energy increases. In the water: the iron gives heat to the water (Q < 0 for the iron), so its internal energy decreases and that of the water increases. (b) The heat transfer stops when the iron and the water reach the same temperature: they are in thermal equilibrium."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 2, Lesson 12.2, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); viết định luật I theo kí hiệu SGK ΔU = A + Q (tài liệu: ΔU = q + W, cùng quy ước dấu); câu vật trượt dốc đổi g = 9,81 thành 9,8 m/s² cho khớp SGK tr.14 (đáp số −94,5 J) và hỏi độ tăng nội năng của cả vật và mặt dốc (tài liệu giả sử toàn bộ vào vật – chưa sát thực tế); thêm câu trắc nghiệm, nối cột, điền khuyết, đúng/sai và câu giải thích thợ rèn. Câu động cơ nhiệt dùng cho học sinh đã học slide mở rộng."
   },
   "docCongThuc": [
    [
     "ΔU = A + Q",
     "delta U equals A plus Q",
     "The increase in internal energy equals the work done on the system plus the heat transferred to the system."
    ],
    [
     "ΔU = q + W",
     "delta U equals q plus W",
     "The same law in the MOET guide: q is the heat transferred to the system, W is the work done on the system."
    ],
    [
     "Q > 0, A < 0",
     "Q is greater than zero, A is less than zero",
     "The system receives heat and does work on its surroundings (for example, a heated gas expands)."
    ],
    [
     "Q₁ = Q₂ + A",
     "Q one equals Q two plus A",
     "In a heat engine, the heat from the hot reservoir equals the heat given to the cold reservoir plus the useful work."
    ],
    [
     "J",
     "joule / joules",
     "The SI unit of work, heat and internal energy."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu đúng nội năng là tổng động năng và thế năng tương tác của các phân tử, phụ thuộc T và V; phân biệt nội năng với cơ năng.",
      "en": "States that internal energy is the sum of the kinetic and potential energies of the molecules and depends on T and V; tells internal energy from mechanical energy."
     },
     {
      "vi": "Nêu được hai cách làm biến đổi nội năng, lấy ví dụ; ghi và xử lí số liệu thí nghiệm trung thực.",
      "en": "Names the two ways to change internal energy with examples; records and processes experimental data honestly."
     },
     {
      "vi": "Xác định đúng dấu A, Q và tính ΔU = A + Q có đơn vị J.",
      "en": "Gives A and Q the correct signs and calculates ΔU = A + Q with the unit J."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: heat, work done, increase in internal energy, first law of thermodynamics.",
      "en": "Uses the key words correctly: heat, work done, increase in internal energy, first law of thermodynamics."
     },
     {
      "vi": "Đọc đúng công thức “delta U equals A plus Q” và nói được câu theo mẫu “… because work is done on it”.",
      "en": "Reads the formula “delta U equals A plus Q” correctly and makes a sentence with the frame “… because work is done on it”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức định luật I và đọc to bằng tiếng Anh; nêu quy ước dấu của A và Q.",
      "en": "Write the first law and read it aloud in English; state the sign rules for A and Q."
     },
     {
      "vi": "Khí nhận 300 J nhiệt lượng và thực hiện công 100 J. Tính ΔU.",
      "en": "A gas receives 300 J of heat and does 100 J of work. Calculate ΔU."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: heat, thermal equilibrium, heat engine; đặt một câu tiếng Anh với một từ.",
      "en": "Write the Vietnamese meaning of 3 words: heat, thermal equilibrium, heat engine; write one English sentence with one of them."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Vì sao bơm xe đạp nóng lên? (7 phút)",
     "en": "Activity 1. Warm-up: why does a bicycle pump get hot? (7 min)"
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
     "vi": "Tạo hứng thú; nêu vấn đề “năng lượng vật nhận thêm liên hệ thế nào với năng lượng các phân tử”; ôn từ heat, joule, friction.",
     "en": "Get interested; ask how the extra energy an object gets is related to the energy of its molecules; review heat, joule, friction."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; tình huống mài dao – nhúng dao vào nước nóng; câu hỏi mở đầu SGK tr.10 (nước đang sôi); ô chữ 6 hàng, từ khoá ENERGY.",
     "en": "Objectives, digital skills and AI; sharpening a knife and putting it in hot water; the opening question on p.10 (boiling water); a 6-row crossword with the keyword ENERGY."
    },
    "sanPham": {
     "vi": "Dự đoán của các cặp; từ khoá ENERGY; câu trả lời ban đầu: năng lượng nhận thêm làm tăng năng lượng của các phân tử.",
     "en": "Each pair's guess; the keyword ENERGY; a first answer: the extra energy increases the energy of the molecules."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4, 4 phút). Chiếu slide 5, nêu hai cách làm lưỡi dao nóng lên và câu hỏi mở đầu SGK tr.10; giao cặp đôi thảo luận 1 phút (“Discuss in pairs for one minute.”). Slide 6: chia 4 đội chơi ô chữ (3 phút).",
      "en": "T greets the class and introduces the lesson and the objectives (slides 1–3, 3 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes). T shows slide 5, presents two ways to make a knife blade hot and the opening question on p.10 of the textbook; Ss discuss in pairs for 1 minute (“Discuss in pairs for one minute.”). Slide 6: T divides the class into 4 teams for the crossword (3 minutes).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 2: internal energy and the first law of thermodynamics.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 2: Nội năng. Định luật I của nhiệt động lực học."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Discuss in pairs for one minute. Why does the knife get hot?",
        "Thảo luận cặp một phút. Vì sao con dao nóng lên?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp, ghi dự đoán; các đội chọn hàng, trả lời, đánh vần từ tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they discuss in pairs and write down their guesses; the teams choose a row, answer and spell the English word.",
      "noi": [
       [
        "Listen and repeat: thermodynamics, thermal equilibrium, reservoir.",
        "Nghe và nhắc lại: thermodynamics, thermal equilibrium, reservoir."
       ],
       [
        "Team one, choose a row.",
        "Đội một chọn hàng."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 cặp nêu dự đoán; đội đoán được từ khoá ENERGY được thưởng điểm.",
      "en": "2–3 pairs share their guesses; the team that guesses the keyword ENERGY gets bonus points.",
      "noi": [
       [
        "What is your guess? Tell the class.",
        "Dự đoán của em là gì? Nói cho cả lớp nghe."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chưa chốt, ghi các dự đoán lên góc bảng; dẫn vào mục I: “Năng lượng của các phân tử gọi là gì?”.",
      "en": "T does not give the answer yet but writes the guesses in a corner of the board; T leads into Part I: “What do we call the energy of the molecules?”.",
      "noi": [
       [
        "We will check your guesses later. What do we call the energy of the molecules?",
        "Lát nữa ta kiểm tra dự đoán. Năng lượng của các phân tử gọi là gì?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu khái niệm nội năng (13 phút)",
     "en": "Activity 2.1. Internal energy (13 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem solving through worked examples. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được nội năng là tổng động năng và thế năng tương tác của các phân tử; giải thích được vì sao nội năng phụ thuộc nhiệt độ và thể tích.",
     "en": "State that internal energy is the total kinetic and potential energy of the molecules; explain why it depends on temperature and volume."
    },
    "noiDung": {
     "vi": "Sơ đồ nội năng (động năng phân tử + thế năng tương tác = U, đơn vị J); câu hỏi SGK tr.10; câu hỏi nhanh U phụ thuộc T, V.",
     "en": "The internal energy diagram (KE of molecules + PE of interaction = U, unit J); the textbook question on p.10; the quick question on T and V."
    },
    "sanPham": {
     "vi": "Định nghĩa nội năng trong vở; bảng lập luận hai cột; đáp án câu hỏi nhanh C (nhiệt độ và thể tích).",
     "en": "The definition in notebooks; the two-column reasoning table; quick-question answer C (temperature and volume)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu sơ đồ nội năng (slide 7), yêu cầu học sinh chép định nghĩa; giao cặp đôi điền bảng lập luận (slide 8, 3 phút). Câu lệnh: “Work in pairs and fill in the table.”",
      "en": "T shows the diagram of internal energy (slide 7) and asks Ss to copy the definition; T asks pairs to fill in the reasoning table (slide 8, 3 minutes). Instruction: “Work in pairs and fill in the table.”",
      "noi": [
       [
        "Internal energy is the sum of the kinetic and potential energies of the molecules. Copy this definition.",
        "Nội năng là tổng động năng và thế năng của các phân tử. Các em chép định nghĩa."
       ],
       [
        "Work in pairs and fill in the table.",
        "Làm việc theo cặp và điền vào bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK tr.10, thảo luận, điền bảng: động năng ↔ nhiệt độ, thế năng ↔ thể tích.",
      "en": "Ss read page 10 of the textbook, discuss and fill in the table: kinetic energy ↔ temperature, potential energy ↔ volume.",
      "noi": [
       [
        "What does the molecular kinetic energy depend on?",
        "Động năng phân tử phụ thuộc vào gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một cặp trình bày lập luận; lớp chọn đáp án câu hỏi nhanh; GV hỏi thêm “If a ball flies faster, does its internal energy increase?”.",
      "en": "One pair presents its reasoning; the class chooses the answer to the quick question; T asks an extra question: “If a ball flies faster, does its internal energy increase?”.",
      "noi": [
       [
        "If a ball flies faster, does its internal energy increase?",
        "Nếu quả bóng bay nhanh hơn thì nội năng của nó có tăng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: U = tổng động năng và thế năng tương tác của các phân tử, đơn vị J, phụ thuộc T và V; nội năng khác cơ năng của cả vật.",
      "en": "T concludes: U is the sum of the kinetic and potential energies of the molecules, measured in J, and depends on T and V; internal energy is different from the mechanical energy of the whole object.",
      "noi": [
       [
        "Internal energy depends on temperature and volume.",
        "Nội năng phụ thuộc vào nhiệt độ và thể tích."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thí nghiệm làm thay đổi nội năng (20 phút)",
     "en": "Activity 2.2. Experiments that change internal energy (20 min)"
    },
    "slide": [
     9,
     14
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: thí nghiệm biểu diễn (trực quan), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: demonstration experiment (visual), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thực hiện được thí nghiệm và nêu được mối liên hệ giữa nội năng với năng lượng phân tử; phân biệt thực hiện công (có chuyển hoá năng lượng) và truyền nhiệt (truyền nội năng, số đo là nhiệt lượng Q). Giải thích sự thay đổi nội năng khi nén khí, lấy ví dụ thực tế (năng lực đặc thù); tổ chức, lưu trữ dữ liệu thí nghiệm (1.3.NC1a); phát hiện, xử lí trục trặc kĩ thuật (5.1.NC1a).",
     "en": "Do the experiments and link internal energy with the energy of molecules; tell doing work (energy is converted) from heat transfer (internal energy is transferred, measured by Q). Explain the change in internal energy when a gas is compressed and give real examples; organise and save experimental data (1.3.NC1a); find and fix technical problems (5.1.NC1a)."
    },
    "noiDung": {
     "vi": "Ví dụ hai cách; thí nghiệm 1 nén khí nhanh trong xilanh có cảm biến; thí nghiệm 2 đặt xilanh vào nước nóng, giữ pit-tông cố định; mô phỏng PhET Gas Properties, video ống nén đốt; Hoạt động SGK tr.11 (ống nghiệm – nút bấc). Câu hỏi 1, 2 SGK tr.11; bảng ví dụ thực hiện công – truyền nhiệt; bảng tính 3 lần đo với công thức Δt và trung bình; danh sách kiểm tra trục trặc.",
     "en": "Examples of the two ways; experiment 1: fast compression with a sensor; experiment 2: the syringe in hot water with the piston fixed; the PhET simulation and the fire-syringe video; the test-tube activity on p.11. Questions 1 and 2 on p.11; a table of examples; a spreadsheet of 3 trials with formulas for Δt and the mean; a checklist of technical problems."
    },
    "sanPham": {
     "vi": "Bảng số liệu nhiệt độ trước/sau của mỗi nhóm; kết luận “khí nhận công/nhận nhiệt → nhiệt độ tăng → nội năng tăng”; giải thích vì sao bông bốc cháy, vì sao nút bấc bật ra. Hai ví dụ mỗi nhóm trên bảng; tệp bảng tính Lop12A_NhomX_NoiNang.xlsx (Δt trung bình); nhận xét trục trặc nếu có.",
     "en": "Each group's before/after temperature table; the conclusion “work or heat received → temperature rises → internal energy increases”; explanations of the burning cotton and the popping cork. Two examples per group on the board; the spreadsheet file with the mean Δt; notes on any problems."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu hai cách (slide 9, 6 phút); chia 4 nhóm nhận dụng cụ, giao làm thí nghiệm 1 (slide 10, 8 phút) và thí nghiệm 2 (slide 11, 7 phút), nhắc an toàn nước nóng; slide 12 (phần thêm, nếu còn giờ, 6 phút): yêu cầu ghi dự đoán trước khi chạy mô phỏng, xem video; GV biểu diễn Hoạt động SGK tr.11 nếu có dụng cụ. GV giao câu hỏi 1, 2 SGK tr.11 theo nhóm (slide 13, 5 phút), mỗi nhóm viết hai ví dụ lên bảng; giao hoạt động số (slide 14, 8 phút): làm lại thí nghiệm 1 ba lần, nhập bảng tính, đặt tên tệp đúng quy định.",
      "en": "T introduces the two ways (slide 9, 6 minutes); T divides the class into 4 groups, hands out the equipment and asks them to do experiment 1 (slide 10, 8 minutes) and experiment 2 (slide 11, 7 minutes), with a reminder about hot water safety; slide 12 (optional, if there is time, 6 minutes): Ss write down a prediction before T runs the simulation and plays the video; T demonstrates the activity on p.11 if the equipment is available. T gives questions 1 and 2 on p.11 to the groups (slide 13, 5 minutes), and each group writes two examples on the board; T gives the digital task (slide 14, 8 minutes): repeat experiment 1 three times, enter the data in a spreadsheet and name the file as required.",
      "noi": [
       [
        "Work in groups of four. Read the temperature before and after you push the piston.",
        "Làm việc nhóm bốn. Đọc nhiệt độ trước và sau khi đẩy pit-tông."
       ],
       [
        "Be careful with the hot water.",
        "Cẩn thận với nước nóng."
       ],
       [
        "Write two examples on the board: one for doing work, one for heat transfer.",
        "Viết hai ví dụ lên bảng: một ví dụ thực hiện công, một ví dụ truyền nhiệt."
       ],
       [
        "Repeat the experiment three times and enter the data in the spreadsheet.",
        "Làm lại thí nghiệm ba lần và nhập số liệu vào bảng tính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm lắp dụng cụ, đọc cảm biến trước và sau, ghi vào phiếu; quan sát mô phỏng (nén nhanh, đun nóng ở thể tích không đổi) và video. Nhóm thảo luận, thi đua ví dụ; một bạn nhập số liệu, một bạn kiểm tra; dùng công thức =C2-B2 và =AVERAGE(D2:D4).",
      "en": "Groups set up the equipment, read the sensor before and after, and record the values on the worksheet; Ss watch the simulation (fast compression, heating at constant volume) and the video. Groups discuss and compete to give examples; one student enters the data and another checks it; they use the formulas =C2-B2 and =AVERAGE(D2:D4).",
      "noi": [
       [
        "Write the readings in the table.",
        "Ghi số đo vào bảng."
       ],
       [
        "One of you types, the other checks.",
        "Một bạn nhập, một bạn kiểm tra."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc số liệu và kết luận; lớp so sánh với mô phỏng; học sinh trả lời câu 1, 2a–2c của Hoạt động SGK tr.11. Nhóm trình bày ví dụ; 1–2 nhóm chiếu bảng tính, giải thích số liệu bất thường (nếu có).",
      "en": "A representative of each group reads out the data and the conclusion; the class compares the results with the simulation; Ss answer questions 1 and 2a–2c of the activity on p.11. Groups present their examples; 1–2 groups show their spreadsheets and explain any unusual data.",
      "noi": [
       [
        "What happened to the temperature? What can you conclude?",
        "Nhiệt độ thay đổi thế nào? Em rút ra kết luận gì?"
       ],
       [
        "Is there any unusual value? Why?",
        "Có số liệu nào bất thường không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: có hai cách làm biến đổi nội năng – thực hiện công (cơ năng → nội năng) và truyền nhiệt (nội năng truyền từ vật này sang vật khác); nhiệt lượng Q là số đo phần nội năng truyền đi. Số liệu trên slide chỉ là minh hoạ, ghi số liệu thật của nhóm. GV nhận xét, nhấn mạnh tính trung thực khi ghi số liệu (không sửa số cho đẹp) và lí do làm lặp 3 lần (giảm sai số ngẫu nhiên).",
      "en": "T concludes: there are two ways to change internal energy – doing work (mechanical energy → internal energy) and heat transfer (internal energy passes from one object to another); heat Q is the measure of the internal energy transferred. The data on the slides are only examples; Ss record their own group's real data. T gives feedback and stresses honesty when recording data (do not change numbers to make them look nicer) and why we repeat 3 times (to reduce random errors).",
      "noi": [
       [
        "We can change internal energy by doing work or by heat transfer.",
        "Có thể làm biến đổi nội năng bằng thực hiện công hoặc truyền nhiệt."
       ],
       [
        "Never change your data to make it look better.",
        "Không bao giờ sửa số liệu cho đẹp."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Xây dựng định luật I của nhiệt động lực học (22 phút)",
     "en": "Activity 2.3. The first law of thermodynamics (22 min)"
    },
    "slide": [
     15,
     15
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Phát biểu và nêu được nội dung định luật I (ΔU = A + Q, quy ước dấu); vận dụng được trong một số trường hợp đơn giản.",
     "en": "State the first law (ΔU = A + Q and the sign rules); use it in simple cases."
    },
    "noiDung": {
     "vi": "Định luật I, hình quy ước dấu; câu hỏi SGK tr.12 (ý nghĩa ΔU = Q, ΔU = A, ΔU = A + Q); ví dụ 150 kJ – 95 kJ; bài luyện tập a, b; bài trả lời ngắn 1, 2, câu trắc nghiệm, bài 3 (câu hỏi SGK tr.14, vật trượt dốc); (mở rộng) động cơ nhiệt – Hoạt động SGK tr.13.",
     "en": "The first law and sign rules; the question on p.12; the 150 kJ – 95 kJ example; practice a, b; short-answer problems, a multiple-choice question, problem 3 (p.14, the sliding object); (extension) heat engines – activity on p.13."
    },
    "sanPham": {
     "vi": "Định luật và quy ước dấu trong vở; bảng 4 trường hợp; lời giải 55 kJ; 750 kJ; 150 kJ; 500 J; 0,5 J; đáp án C (toả 90 J); A_ms ≈ −94,5 J, ΔU ≈ 94,5 J.",
     "en": "The law and sign rules in notebooks; the 4-case table; answers 55 kJ, 750 kJ, 150 kJ, 500 J, 0.5 J; answer C (gives out 90 J); friction work ≈ −94.5 J, ΔU ≈ 94.5 J."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát biểu định luật, chiếu hình quy ước dấu, giao học sinh hoàn thành bảng câu hỏi SGK tr.12 (slide 15, 8 phút); làm mẫu ví dụ theo 3 bước, gọi hai học sinh lên bảng giải câu a, b (slide 16); giao bài 1 cá nhân, bài 2, 3 theo cặp (slide 17). Slide 18 (phần thêm) dùng cho Hoạt động SGK tr.13 nếu còn thời gian. Câu lệnh: “Write A and Q with the correct signs first.”",
      "en": "T states the law, shows the sign-convention figure and asks Ss to complete the table of textbook questions on p.12 (slide 15, 8 minutes); T models the example in 3 steps and asks two Ss to solve parts a and b on the board (slide 16); Ss do exercise 1 individually and exercises 2 and 3 in pairs (slide 17). Slide 18 (optional) is used for the activity on p.13 if there is time. Instruction: “Write A and Q with the correct signs first.”",
      "noi": [
       [
        "Delta U equals A plus Q. Received energy is positive; energy given out is negative.",
        "Delta U bằng A cộng Q. Năng lượng nhận vào mang dấu dương, năng lượng cho đi mang dấu âm."
       ],
       [
        "Write A and Q with the correct signs first.",
        "Viết A và Q với dấu đúng trước đã."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chép định luật, xác định dấu A, Q trong từng tình huống, giải bài vào vở bằng máy tính cầm tay.",
      "en": "Ss copy the law, decide the signs of A and Q in each situation and solve the exercises in their notebooks with a calculator.",
      "noi": [
       [
        "Does the gas receive heat or give out heat?",
        "Khí nhận nhiệt lượng hay toả nhiệt lượng?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng trình bày; lớp nhận xét dấu và đơn vị; chọn đáp án câu trắc nghiệm.",
      "en": "Ss present their solutions on the board; the class checks the signs and units and chooses the answer to the multiple-choice question.",
      "noi": [
       [
        "Check the signs and the unit. Is it correct?",
        "Kiểm tra dấu và đơn vị. Đúng chưa?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: “nhận – dương, cho – âm”; luôn viết bước xác định dấu trước khi thay số; định luật I là định luật bảo toàn năng lượng áp dụng cho quá trình nhiệt. Bài 3 có thể giao về nhà.",
      "en": "T concludes: “received – positive, given out – negative”; always write the step that decides the signs before substituting; the first law is the law of conservation of energy applied to thermal processes. Exercise 3 can be given as homework.",
      "noi": [
       [
        "The first law of thermodynamics is the conservation of energy.",
        "Định luật I nhiệt động lực học chính là định luật bảo toàn năng lượng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Vận dụng định luật I trong trường hợp đơn giản (18 phút)",
     "en": "Activity 2.4. Using the first law in simple cases (18 min)"
    },
    "slide": [
     16,
     20
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Phát biểu và nêu được nội dung định luật I (ΔU = A + Q, quy ước dấu); vận dụng được trong một số trường hợp đơn giản. Dùng bảng tính/công cụ AI tính ΔU từ tập dữ liệu A, Q và kiểm tra quy ước dấu (NLc); chia sẻ kết quả qua công cụ số (2.2.NC1a); đề xuất ý tưởng AI tiết kiệm năng lượng lấy con người làm trung tâm (NLa).",
     "en": "State the first law (ΔU = A + Q and the sign rules); use it in simple cases. Use a spreadsheet or AI tool to find ΔU from A and Q and check the signs; share results digitally; suggest a human-centred AI idea to save energy."
    },
    "noiDung": {
     "vi": "Định luật I, hình quy ước dấu; câu hỏi SGK tr.12 (ý nghĩa ΔU = Q, ΔU = A, ΔU = A + Q); ví dụ 150 kJ – 95 kJ; bài luyện tập a, b; bài trả lời ngắn 1, 2, câu trắc nghiệm, bài 3 (câu hỏi SGK tr.14, vật trượt dốc); (mở rộng) động cơ nhiệt – Hoạt động SGK tr.13. Bảng 4 quá trình, công thức =B2+C2; so sánh câu trả lời của trợ lí AI (chú ý ΔU = Q − W trong tài liệu tiếng Anh); ý tưởng ấm đun nước thông minh: đầu vào – mô hình AI – đầu ra – vai trò con người.",
     "en": "The first law and sign rules; the question on p.12; the 150 kJ – 95 kJ example; practice a, b; short-answer problems, a multiple-choice question, problem 3 (p.14, the sliding object); (extension) heat engines – activity on p.13. A 4-process table with =B2+C2; comparing an AI answer (ΔU = Q − W in English books); a smart kettle idea: input – AI model – output – the role of people."
    },
    "sanPham": {
     "vi": "Định luật và quy ước dấu trong vở; bảng 4 trường hợp; lời giải 55 kJ; 750 kJ; 150 kJ; 500 J; 0,5 J; đáp án C (toả 90 J); A_ms ≈ −94,5 J, ΔU ≈ 94,5 J. Bảng tính ΔU; nhận xét đúng/sai về câu trả lời của AI; bảng ý tưởng AI cho một thiết bị gia dụng của mỗi nhóm.",
     "en": "The law and sign rules in notebooks; the 4-case table; answers 55 kJ, 750 kJ, 150 kJ, 500 J, 0.5 J; answer C (gives out 90 J); friction work ≈ −94.5 J, ΔU ≈ 94.5 J. The ΔU spreadsheet; comments on the AI answer; each group's AI idea table for a home appliance."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát biểu định luật, chiếu hình quy ước dấu, giao học sinh hoàn thành bảng câu hỏi SGK tr.12 (slide 15, 8 phút); làm mẫu ví dụ theo 3 bước, gọi hai học sinh lên bảng giải câu a, b (slide 16); giao bài 1 cá nhân, bài 2, 3 theo cặp (slide 17). Slide 18 (phần thêm) dùng cho Hoạt động SGK tr.13 nếu còn thời gian. Câu lệnh: “Write A and Q with the correct signs first.” GV giao nhóm 4 bạn nhập bảng và hỏi trợ lí AI câu hỏi của quá trình 3 (slide 19, 7 phút); giao mỗi nhóm chọn một thiết bị và hoàn thành bảng ý tưởng (slide 20, 6 phút). Lớp không có mạng: GV đọc một câu trả lời “AI” sai dấu cho học sinh tìm lỗi.",
      "en": "T states the law, shows the sign-convention figure and asks Ss to complete the table of textbook questions on p.12 (slide 15, 8 minutes); T models the example in 3 steps and asks two Ss to solve parts a and b on the board (slide 16); Ss do exercise 1 individually and exercises 2 and 3 in pairs (slide 17). Slide 18 (optional) is used for the activity on p.13 if there is time. Instruction: “Write A and Q with the correct signs first.” T asks groups of four to enter the table and ask an AI assistant the question about process 3 (slide 19, 7 minutes); each group chooses one device and completes the idea table (slide 20, 6 minutes). Classes without Internet: T reads out an “AI” answer with a sign error and Ss find the mistake.",
      "noi": [
       [
        "Delta U equals A plus Q. Received energy is positive; energy given out is negative.",
        "Delta U bằng A cộng Q. Năng lượng nhận vào mang dấu dương, năng lượng cho đi mang dấu âm."
       ],
       [
        "Write A and Q with the correct signs first.",
        "Viết A và Q với dấu đúng trước đã."
       ],
       [
        "Ask the AI assistant, then check its answer with the first law.",
        "Hỏi trợ lí AI, rồi kiểm tra câu trả lời bằng định luật I."
       ],
       [
        "Choose one device and complete the idea table.",
        "Chọn một thiết bị và hoàn thành bảng ý tưởng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chép định luật, xác định dấu A, Q trong từng tình huống, giải bài vào vở bằng máy tính cầm tay. Một bạn nhập, một bạn kiểm tra; nhóm thảo luận ý tưởng, chú ý quyền riêng tư và quyền điều khiển của con người.",
      "en": "Ss copy the law, decide the signs of A and Q in each situation and solve the exercises in their notebooks with a calculator. One student types and another checks; the group discusses its idea, paying attention to privacy and human control.",
      "noi": [
       [
        "Does the gas receive heat or give out heat?",
        "Khí nhận nhiệt lượng hay toả nhiệt lượng?"
       ],
       [
        "Is the sign in the AI answer correct?",
        "Dấu trong câu trả lời của AI có đúng không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng trình bày; lớp nhận xét dấu và đơn vị; chọn đáp án câu trắc nghiệm. Nhóm chụp bảng gửi nhóm học tập của lớp; 2 nhóm trình bày ý tưởng trong 1 phút.",
      "en": "Ss present their solutions on the board; the class checks the signs and units and chooses the answer to the multiple-choice question. Groups take a photo of their table and send it to the class study group; 2 groups present their ideas in 1 minute.",
      "noi": [
       [
        "Check the signs and the unit. Is it correct?",
        "Kiểm tra dấu và đơn vị. Đúng chưa?"
       ],
       [
        "Present your idea in one minute.",
        "Trình bày ý tưởng trong một phút."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: “nhận – dương, cho – âm”; luôn viết bước xác định dấu trước khi thay số; định luật I là định luật bảo toàn năng lượng áp dụng cho quá trình nhiệt. Bài 3 có thể giao về nhà. GV chốt: công thức bảng tính là mô hình toán, AI học từ dữ liệu để dự báo; luôn kiểm chứng kết quả AI bằng định luật I và quy ước dấu của SGK; con người luôn làm chủ thiết bị.",
      "en": "T concludes: “received – positive, given out – negative”; always write the step that decides the signs before substituting; the first law is the law of conservation of energy applied to thermal processes. Exercise 3 can be given as homework. T concludes: a spreadsheet formula is a mathematical model, while AI learns from data to make predictions; always check AI results with the first law and the textbook's sign rules; people must always stay in control of devices.",
      "noi": [
       [
        "The first law of thermodynamics is the conservation of energy.",
        "Định luật I nhiệt động lực học chính là định luật bảo toàn năng lượng."
       ],
       [
        "Always check the output of AI with physics.",
        "Luôn kiểm tra kết quả của AI bằng kiến thức vật lí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (39 phút)",
     "en": "Activity 3. Practice (39 min)"
    },
    "slide": [
     21,
     23
    ],
    "tiet": 2,
    "phut": 39,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Củng cố khái niệm nội năng, hai cách biến đổi nội năng và định luật I qua trắc nghiệm, đúng/sai, trò chơi; luyện từ vựng tiếng Anh.",
     "en": "Practise internal energy, the two ways to change it and the first law with multiple-choice, true/false questions and a game."
    },
    "noiDung": {
     "vi": "4 câu trắc nghiệm; 8 câu đúng/sai theo ba tình huống A, B, C; trò chơi hộp quà bí mật.",
     "en": "4 multiple-choice questions; 8 true/false statements in three situations; the mystery-box game."
    },
    "sanPham": {
     "vi": "Đáp án B, B, A, D; kết quả đúng/sai (|A| = 2 100 J; Q = 1 000 J; Q = 3 200 J; ΔU = 80 J); điểm các đội.",
     "en": "Answers B, B, A, D; true/false results (|A| = 2 100 J; Q = 1 000 J; Q = 3 200 J; ΔU = 80 J); team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu từng câu trắc nghiệm, 1 phút mỗi câu (slide 21); gợi ý công thức |A| = p·ΔV trước tình huống B rồi tổ chức đúng/sai, 20 giây mỗi câu (slide 22); tổ chức trò chơi hộp quà (slide 23).",
      "en": "T shows the multiple-choice questions one by one, 1 minute each (slide 21); T gives the hint |A| = p·ΔV before situation B, then runs the true-or-false activity, 20 seconds per statement (slide 22); T runs the mystery-box game (slide 23).",
      "noi": [
       [
        "You have one minute for each question.",
        "Mỗi câu có một phút."
       ],
       [
        "Hint: the work done by a gas at constant pressure is p times delta V.",
        "Gợi ý: công của khí ở áp suất không đổi bằng p nhân delta V."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân, giơ ngón tay/thẻ; các đội chọn hộp, thảo luận 10 giây.",
      "en": "Ss work individually and show their fingers or cards; the teams choose a box and discuss for 10 seconds.",
      "noi": [
       [
        "Show me your card.",
        "Giơ thẻ lên nào."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích đáp án, sửa câu sai; đội trả lời bằng tiếng Anh được 2 điểm.",
      "en": "Ss explain their answers and correct the false statements; a team answering in English gets 2 points.",
      "noi": [
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại cho đúng được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: nhầm dấu A khi khí nhận công/sinh công, quên đổi lít ra m³, nhầm nội năng với cơ năng; công bố đội thắng.",
      "en": "T corrects common mistakes: the wrong sign of A when a gas has work done on it or does work, forgetting to convert litres to m³, mixing up internal energy and mechanical energy; T announces the winning team.",
      "noi": [
       [
        "Remember to convert litres into cubic metres.",
        "Nhớ đổi lít ra mét khối."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (6 phút)",
     "en": "Activity 4. Application (6 min)"
    },
    "slide": [
     24,
     28
    ],
    "tiet": 3,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Giải thích các quá trình làm thay đổi nội năng trong thực tế (búa đập miếng sắt; nóng chảy, ngưng tụ – câu hỏi SGK tr.14). Hệ thống kiến thức và từ vựng; trả lời câu hỏi khởi động; giao sản phẩm số (1.3.NC1a, 2.2.NC1a) và ý tưởng AI (NLa).",
     "en": "Explain real processes that change internal energy (hammering iron; melting and condensing – question on p.14). Sum up knowledge and vocabulary; answer the warm-up question; give the digital product and the AI idea task."
    },
    "noiDung": {
     "vi": "Búa đập miếng sắt trên đe; câu hỏi nóng chảy/ngưng tụ ở nhiệt độ không đổi; Em có biết: James Prescott Joule. Trò chơi ghép thẻ; phần Em đã học; nhiệm vụ về nhà.",
     "en": "Hammering iron on an anvil; melting and condensing at constant temperature; Did you know: James Prescott Joule. Match the cards; What we have learnt; homework."
    },
    "sanPham": {
     "vi": "Lời giải thích bằng mô hình phân tử; câu trả lời: nóng chảy U tăng, ngưng tụ U giảm. Kết quả ghép thẻ; câu trả lời câu hỏi khởi động; học sinh ghi nhiệm vụ về nhà.",
     "en": "Explanations with the molecular model; answers: melting U rises, condensing U falls. Matching results; the answer to the warm-up question; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu tình huống thợ rèn (slide 24), yêu cầu giải thích bằng tiếng Việt rồi tập nói một câu tiếng Anh (“Explain it to your partner in English, if you can.”). GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 25; các cặp molecular kinetic energy, intermolecular potential energy, heat, first law of thermodynamics là từ khoá của bảng từ vựng slide 4); chiếu tổng kết và gọi lại dự đoán khởi động (slide 26); giao nhiệm vụ về nhà (slide 27).",
      "en": "T presents the blacksmith situation (slide 24) and asks Ss to explain it in Vietnamese, then practise saying one sentence in English (“Explain it to your partner in English, if you can.”). T runs the card-matching game as a quick vocabulary check (slide 25; the pairs molecular kinetic energy, intermolecular potential energy, heat and first law of thermodynamics are key words from the vocabulary list on slide 4); T shows the summary and returns to the warm-up guesses (slide 26); T gives the homework (slide 27).",
      "noi": [
       [
        "Why does the iron get hot when the blacksmith hammers it?",
        "Vì sao miếng sắt nóng lên khi thợ rèn đập búa?"
       ],
       [
        "Explain it to your partner in English, if you can.",
        "Giải thích cho bạn bên cạnh bằng tiếng Anh nếu có thể."
       ],
       [
        "Let's check the new words. Come to the board and match the cards.",
        "Cùng kiểm tra từ mới. Em lên bảng ghép các thẻ."
       ],
       [
        "Read the word aloud, please.",
        "Em đọc to từ đó nhé."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 2 phút. Học sinh ghép thẻ, đọc to từ tiếng Anh; so sánh dự đoán đầu giờ với kiến thức đã học.",
      "en": "Ss discuss in pairs for 2 minutes. Ss match the cards and read the English words aloud; they compare their warm-up guesses with what they have learnt.",
      "noi": [
       [
        "Look at your guesses from the warm-up. Were they right?",
        "Xem lại dự đoán đầu giờ. Có đúng không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "2 học sinh trình bày; lớp bổ sung. Đội ghép nhanh, đúng được cộng điểm; 1–2 học sinh nhắc lại định luật I bằng tiếng Anh.",
      "en": "2 Ss present; the class adds comments. The team that matches quickly and correctly gets points; 1–2 Ss state the first law in English.",
      "noi": [
       [
        "Who can explain it in English?",
        "Em nào giải thích được bằng tiếng Anh?"
       ],
       [
        "Can you state the first law of thermodynamics in English?",
        "Em phát biểu định luật I bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: cơ năng của búa chuyển hoá thành nội năng của sắt (thực hiện công); giới thiệu Joule và đơn vị jun. GV tổng kết, dặn hoàn thiện bảng tính, ý tưởng AI, nộp trước buổi sau; chuẩn bị Bài 3; chào lớp (slide 28).",
      "en": "T concludes: the mechanical energy of the hammer is converted into internal energy of the iron (doing work); T introduces Joule and the unit joule. T sums up and asks Ss to finish the spreadsheet and the AI idea and hand them in before the next lesson; Ss prepare Lesson 3; T says goodbye (slide 28).",
      "noi": [
       [
        "Work is done on the iron, so its internal energy increases.",
        "Miếng sắt nhận công nên nội năng của nó tăng."
       ],
       [
        "Please finish your spreadsheet and hand it in before the next lesson.",
        "Hoàn thiện bảng tính và nộp trước buổi sau."
       ],
       [
        "Thank you, class. See you next time!",
        "Cảm ơn cả lớp. Hẹn gặp lại!"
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
    "vi": "Chương I. Vật lí nhiệt",
    "en": "Chapter I. Thermal physics"
   },
   "tieu": {
    "vi": "Bài 2. Nội năng. Định luật I của nhiệt động lực học",
    "en": "Lesson 2. Internal energy. The first law of thermodynamics"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết · Tuần 2–3 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Weeks 2–3 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Lesson 2: internal energy and the first law of thermodynamics.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 2: Nội năng. Định luật I của nhiệt động lực học."
    ],
    [
     "We will learn what internal energy is and two ways to change it.",
     "Chúng ta sẽ tìm hiểu nội năng là gì và hai cách làm thay đổi nội năng."
    ],
    [
     "Then we will use one simple law to calculate the change in internal energy.",
     "Sau đó ta dùng một định luật đơn giản để tính độ biến thiên nội năng."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 10, please.",
     "Các em mở sách trang 10."
    ],
    [
     "Work in your groups of four or five.",
     "Các em làm việc theo nhóm 4–5 bạn."
    ]
   ],
   "tu": [
    [
     "internal energy",
     "/ɪnˈtɜːnl ˈenədʒi/",
     "nội năng"
    ],
    [
     "thermodynamics",
     "/ˌθɜːməʊdaɪˈnæmɪks/",
     "nhiệt động lực học"
    ],
    [
     "law",
     "/lɔː/",
     "định luật"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 3 tiết (Phụ lục III: tuần 2, 3, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I.1 Khái niệm nội năng, I.2 Các cách làm biến đổi nội năng và hai thí nghiệm, góc thí nghiệm mô phỏng – video (slide 4–12, gồm slide Từ vựng 4). Tiết 2: câu hỏi SGK tr.11, hoạt động năng lực số với dữ liệu thí nghiệm, II. Định luật I, ví dụ và bài tập (slide 13–17; slide 18 động cơ nhiệt là phần thêm). Tiết 3: hoạt động AI, luyện tập, vận dụng, củng cố, tổng kết (slide 19–27). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, thí nghiệm, câu hỏi) và PPTVL 12 (ví dụ thực tế, câu hỏi trắc nghiệm, trả lời ngắn). Rà soát 13/12/2026: SGK Bài 2 ở tr.10–14 (lời giải SGK trên loigiaihay.com, vietjack.com); số trang, số câu hỏi, Hình 2.1 trong PowerPoint KGV KHÔNG khớp SGK (có thể theo bộ sách khác) → đã đổi các nhãn “SGK” cho khớp, phần không có trong ghi là bài tập/ví dụ bổ sung."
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
     "ds": [
      {
       "vi": "**Kiến thức:** Thực hiện được thí nghiệm và nêu được mối liên hệ giữa nội năng của vật với năng lượng của các phân tử tạo nên vật.",
       "en": "**Knowledge:** Do experiments and state the link between the internal energy of an object and the energy of its molecules."
      },
      {
       "vi": "**Kiến thức:** Phát biểu và nêu được nội dung của định luật I nhiệt động lực học; vận dụng được định luật trong một số trường hợp đơn giản.",
       "en": "**Knowledge:** State the first law of thermodynamics and use it in some simple cases."
      },
      {
       "vi": "**Năng lực:** Giải thích được các quá trình làm thay đổi nội năng (thực hiện công và truyền nhiệt) qua các hiện tượng thực tế.",
       "en": "**Skills:** Explain how internal energy changes (by doing work and by heat transfer) in everyday examples."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động thực hiện nhiệm vụ cá nhân và nhóm; trung thực, cẩn thận khi ghi số liệu thí nghiệm.",
       "en": "**Attitudes:** Study hard and take part actively in individual and group tasks; record experimental data honestly and carefully."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Nội năng (khái niệm, các cách làm biến đổi nội năng) · II. Định luật I của nhiệt động lực học",
      "en": "Outline: I. Internal energy (meaning, ways to change it) · II. The first law of thermodynamics"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we link internal energy with the energy of molecules.",
     "Thứ nhất, ta liên hệ nội năng với năng lượng của các phân tử."
    ],
    [
     "Second, we learn the first law and use it to solve problems.",
     "Thứ hai, ta học định luật I và dùng nó để giải bài tập."
    ]
   ],
   "hoiGV": [
    [
     "What are the two ways to change internal energy? Can you guess?",
     "Có hai cách làm thay đổi nội năng. Em đoán được không?",
     "Doing work and heat transfer (thực hiện công và truyền nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Read after me, please.",
     "Các em đọc theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "molecule",
     "/ˈmɒlɪkjuːl/",
     "phân tử"
    ],
    [
     "heat transfer",
     "/hiːt ˈtrænsfɜː(r)/",
     "truyền nhiệt"
    ],
    [
     "do work",
     "/duː wɜːk/",
     "thực hiện công"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực đặc thù – phẩm chất), chỉ rút gọn câu chữ."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Năng lực số & AI trong bài",
    "en": "Digital skills & AI in this lesson"
   },
   "tieu": {
    "vi": "Năng lực số và trí tuệ nhân tạo (AI)",
    "en": "Digital competence and artificial intelligence (AI)"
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
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Nhập, sắp xếp, lưu trữ dữ liệu nhiệt độ từ thí nghiệm vào bảng tính để rút ra mối liên hệ giữa nội năng và năng lượng phân tử.",
         "en": "Enter, organise and save temperature data from the experiments in a spreadsheet to find the link between internal energy and molecular energy."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Phát hiện và xử lí các trục trặc kĩ thuật khi dùng bộ thí nghiệm và cảm biến nhiệt độ nối máy tính để số liệu chính xác.",
         "en": "Find and fix technical problems with the apparatus and the temperature sensor connected to a computer, so the data are accurate."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ kết quả vận dụng định luật I qua công cụ số phù hợp để thảo luận nhóm.",
         "en": "Share your results of using the first law with a suitable digital tool for group discussion."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng bảng tính / công cụ AI hoặc mô phỏng để tính ΔU từ tập dữ liệu về công A và nhiệt lượng Q; kiểm tra quy ước dấu.",
         "en": "Use a spreadsheet, an AI tool or a simulation to calculate ΔU from a data set of work A and heat Q; check the sign rules."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Đề xuất ý tưởng giải pháp AI giúp thiết bị gia dụng truyền nhiệt hợp lí, tiết kiệm năng lượng, vì con người và lối sống bền vững.",
         "en": "Suggest an AI idea that helps home appliances use heat wisely and save energy, for people and a sustainable lifestyle."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: vận dụng tư duy AI để xây dựng mô hình dự báo biến thiên nội năng và tối ưu hoá việc truyền nhiệt trong các hệ thống kĩ thuật.",
      "en": "AI goal: use AI thinking to build models that predict changes in internal energy and to make heat transfer more efficient in technical systems."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này, chúng ta cũng rèn năng lực số."
    ],
    [
     "You will put experimental data in a spreadsheet and check your equipment.",
     "Các em sẽ nhập dữ liệu thí nghiệm vào bảng tính và kiểm tra thiết bị."
    ],
    [
     "You will also check an AI answer and design a simple energy-saving idea.",
     "Các em cũng kiểm tra câu trả lời của AI và thiết kế một ý tưởng tiết kiệm năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "Why do we use a spreadsheet for experimental data?",
     "Vì sao dùng bảng tính cho số liệu thí nghiệm?",
     "It is fast, tidy and easy to calculate and share (nhanh, gọn, dễ tính và chia sẻ)."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Chỉ giới thiệu nhanh; hoạt động cụ thể ở slide 12 (mô phỏng), slide 14 (1.3, 5.1), slide 19–20 (NLc, NLa, 2.2) và nhiệm vụ về nhà."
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
        "molecular kinetic energy",
        "động năng phân tử",
        "The molecular kinetic energy depends on the speed of the continuously moving molecules."
       ],
       [
        "intermolecular potential energy",
        "thế năng tương tác phân tử",
        "The intermolecular potential energy depends on the distance between the interacting molecules."
       ],
       [
        "increase in internal energy",
        "độ biến thiên nội năng",
        "The increase in internal energy equals the sum of the work done on the system and the thermal energy transferred to the system by heating."
       ],
       [
        "first law of thermodynamics",
        "định luật I nhiệt động lực học",
        "The first law of thermodynamics is an application of the principle of conservation of energy to processes involving internal energy changes."
       ],
       [
        "work done",
        "công thực hiện",
        "Work done on the system transfers energy to the gas by compressing it."
       ],
       [
        "heat",
        "nhiệt lượng",
        "When two objects are placed in thermal contact, heat is transferred from the one at a higher temperature to the one at a lower temperature."
       ],
       [
        "thermal equilibrium",
        "trạng thái cân bằng nhiệt",
        "Two objects in physical contact that no longer exchange heat are in thermal equilibrium."
       ],
       [
        "heat engine",
        "động cơ nhiệt",
        "A heat engine converts part of the internal energy of fuel into mechanical energy."
       ],
       [
        "hot/cold reservoir",
        "nguồn nóng/lạnh",
        "The hot reservoir supplies a certain amount of heat to the heat engine."
       ],
       [
        "joule",
        "jun",
        "Work, heat and internal energy are all measured in the SI unit, the joule (J)."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Nội năng của hệ bằng tổng động năng phân tử và thế năng tương tác phân tử.”",
       "en": "Useful language: “The internal energy of a system is the sum of the molecular kinetic energy and the intermolecular potential energy.”"
      },
      {
       "vi": "Mẫu câu: “Nội năng của khí tăng vì khí nhận công (bị nén) / vì khí nhận nhiệt lượng.”",
       "en": "Useful language: “The internal energy of the gas increases because work is done on it / because it is heated.”"
      },
      {
       "vi": "Mẫu câu: “Độ biến thiên nội năng là … jun.”",
       "en": "Useful language: “The increase in internal energy is … joules.”"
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
     "Listen and repeat: thermodynamics, thermal equilibrium, reservoir.",
     "Nghe và nhắc lại: thermodynamics, thermal equilibrium, reservoir."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for all three periods.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt cả ba tiết."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “nhiệt lượng”?",
     "Từ nào có nghĩa là “nhiệt lượng”?",
     "Heat."
    ],
    [
     "What is the unit of internal energy?",
     "Đơn vị của nội năng là gì?",
     "The joule, J (jun)."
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
     "thermodynamics",
     "/ˌθɜːməʊdaɪˈnæmɪks/",
     "nhiệt động lực học"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "cân bằng"
    ],
    [
     "reservoir",
     "/ˈrezəvwɑː(r)/",
     "nguồn (nóng/lạnh)"
    ],
    [
     "intermolecular",
     "/ˌɪntəməˈlekjələ(r)/",
     "giữa các phân tử"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (thermodynamics, equilibrium, reservoir); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt 3 tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 25). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.2 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: các slide của bài còn dùng “kinetic energy of molecules”, “potential energy of interaction” – cùng nghĩa với “molecular kinetic energy”, “intermolecular potential energy” của bảng từ, cả hai cách đều dùng được. “Work done on the system” chính là công A hệ nhận trong ΔU = A + Q của SGK (tài liệu viết ΔU = q + W, cùng quy ước dấu); sách tiếng Anh khác có khi viết ΔU = Q − W với W là công hệ thực hiện – nhắc học sinh đọc kĩ định nghĩa. Động cơ nhiệt, nguồn nóng/lạnh nằm ở slide mở rộng (slide 18)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao bơm xe đạp nóng lên?",
    "en": "Period 1 · Activity 1. Warm-up: why does a bicycle pump get hot?"
   },
   "tieu": {
    "vi": "Lưỡi dao nóng lên",
    "en": "A knife blade gets hot"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách 1: mài dao",
        "en": "Way 1: sharpening a knife"
       },
       {
        "vi": "Cách 2: nhúng dao vào nước nóng",
        "en": "Way 2: putting the knife in hot water"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lưỡi dao sắc hơn và nóng lên.",
         "en": "The blade gets sharper and hotter."
        },
        {
         "vi": "Lưỡi dao nóng lên.",
         "en": "The blade gets hotter."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Trong cả hai trường hợp, dù theo những cách khác nhau, lưỡi dao đều **nhận thêm năng lượng**.",
      "en": "In both cases, in different ways, the blade **gets extra energy**."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Phần năng lượng nhận thêm này có liên hệ gì với năng lượng của các phân tử cấu tạo nên lưỡi dao?",
      "en": "**Question:** How is this extra energy related to the energy of the molecules in the blade?"
     }
    }
   ],
   "giang": [
    [
     "When we sharpen a knife, the blade becomes hot.",
     "Khi mài dao, lưỡi dao nóng lên."
    ],
    [
     "When we put a knife in hot water, it also becomes hot.",
     "Khi nhúng dao vào nước nóng, nó cũng nóng lên."
    ],
    [
     "In both cases the blade gets extra energy. Where does this energy go?",
     "Cả hai trường hợp lưỡi dao đều nhận thêm năng lượng. Năng lượng đó đi đâu?"
    ]
   ],
   "hoiGV": [
    [
     "What happens to the molecules of the blade when it gets hot?",
     "Các phân tử của lưỡi dao thay đổi thế nào khi dao nóng lên?",
     "They move faster, so their kinetic energy increases (chuyển động nhanh hơn, động năng tăng)."
    ],
    [
     "Are the two ways the same?",
     "Hai cách có giống nhau không?",
     "No: grinding is doing work, hot water is heat transfer (mài là thực hiện công, nhúng nước nóng là truyền nhiệt)."
    ],
    [
     "Textbook opening question (p. 10): boiling water stays at 100 °C although we keep heating it. Which energy of the water does the heat increase?",
     "Câu hỏi mở đầu SGK (tr.10): nước đang sôi, dù tiếp tục đun nhiệt độ vẫn không đổi. Nhiệt năng nước nhận được làm tăng dạng năng lượng nào của nước?",
     "It increases the energy of the water molecules (mainly their potential energy of interaction), that is the internal energy of the water (làm tăng năng lượng các phân tử nước – chủ yếu thế năng tương tác – tức là nội năng)."
    ]
   ],
   "lenh": [
    [
     "Discuss in pairs for one minute.",
     "Thảo luận theo cặp trong một phút."
    ]
   ],
   "tu": [
    [
     "sharpen",
     "/ˈʃɑːpən/",
     "mài (cho sắc)"
    ],
    [
     "blade",
     "/bleɪd/",
     "lưỡi dao"
    ],
    [
     "extra energy",
     "/ˈekstrə ˈenədʒi/",
     "năng lượng nhận thêm"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Khởi động – Mài dao” (ví dụ của PowerPoint, không phải hình SGK). Câu hỏi GV thứ 3 là câu hỏi mở đầu SGK tr.10 (nối với Bài 1: đang sôi nhiệt độ không đổi). Gợi ý: năng lượng nhận thêm làm phân tử chuyển động nhanh hơn → động năng phân tử tăng → năng lượng các phân tử tăng. Chưa cần chốt; quay lại ở slide tổng kết. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) trong tiết 1; bù bằng slide Năng lực số & AI (slide 3) 2 → 1 phút và ô chữ (slide 6) 5 → 3 phút – tiết 1 vẫn 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Vì sao bơm xe đạp nóng lên?",
    "en": "Period 1 · Activity 1. Warm-up: why does a bicycle pump get hot?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "ENERGY",
      "hang": [
       {
        "dap": "HEAT",
        "vt": 1,
        "goiY": {
         "vi": "Năng lượng truyền từ vật nóng hơn sang vật lạnh hơn (4 chữ cái).",
         "en": "Energy that flows from a hotter object to a colder one (4 letters)."
        }
       },
       {
        "dap": "KNIFE",
        "vt": 1,
        "goiY": {
         "vi": "Dụng cụ trong Hình 2.1: khi mài, lưỡi của nó nóng lên.",
         "en": "The tool in Figure 2.1: its blade gets hot when we sharpen it."
        }
       },
       {
        "dap": "JOULE",
        "vt": 4,
        "goiY": {
         "vi": "Đơn vị đo năng lượng, công và nhiệt lượng.",
         "en": "The unit of energy, work and heat."
        }
       },
       {
        "dap": "FRICTION",
        "vt": 1,
        "goiY": {
         "vi": "Lực xuất hiện khi chà xát hai bề mặt, làm chúng nóng lên (Vật lí 10).",
         "en": "The force when two surfaces rub together and get warm (Physics 10)."
        }
       },
       {
        "dap": "GAS",
        "vt": 0,
        "goiY": {
         "vi": "Thể của chất không có hình dạng và thể tích riêng.",
         "en": "The state of matter with no fixed shape and no fixed volume."
        }
       },
       {
        "dap": "SYRINGE",
        "vt": 1,
        "goiY": {
         "vi": "Xilanh (ống tiêm) có pit-tông dùng trong thí nghiệm nén khí.",
         "en": "A tube with a piston that we use to compress gas in the experiment."
        }
       }
      ],
      "loiKet": {
       "vi": "ENERGY – năng lượng: hôm nay ta học về nội năng (internal energy) của vật!",
       "en": "ENERGY – today we learn about the internal energy of an object!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are six rows and one secret keyword.",
     "Chơi ô chữ nhé. Có sáu hàng ngang và một từ khoá bí mật."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which row do you choose?",
     "Đội em chọn hàng số mấy?",
     "Any row, e.g. “Row three, please.” → JOULE (bất kì hàng nào, nói bằng tiếng Anh)."
    ],
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "ENERGY (năng lượng)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "syringe",
     "/sɪˈrɪndʒ/",
     "xilanh, ống tiêm"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài; các hàng ngang ôn Vật lí 10 (ma sát, jun) và gợi mở bài mới (xilanh, dao). Rà soát theo tài liệu tập huấn (13/12/2026): giảm 5 → 3 phút – làm 3–4 hàng rồi mở từ khoá, dành 4 phút cho slide Từ vựng (slide 4)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu khái niệm nội năng",
    "en": "Period 1 · Activity 2.1. Internal energy"
   },
   "tieu": {
    "vi": "1. Khái niệm nội năng",
    "en": "1. What is internal energy?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai02/noi-nang.svg",
     "w": 800,
     "h": 300,
     "alt": "Sơ đồ: động năng phân tử (phụ thuộc nhiệt độ T) cộng thế năng tương tác phân tử (phụ thuộc thể tích V) bằng nội năng U",
     "chu": {
      "vi": "Nội năng = tổng động năng và thế năng tương tác của các phân tử cấu tạo nên vật.",
      "en": "Internal energy = the total kinetic energy and potential energy of interaction of all the molecules in an object."
     }
    },
    {
     "ds": [
      {
       "vi": "Các phân tử luôn chuyển động nhiệt → có **động năng**. Giữa các phân tử có lực tương tác → có **thế năng tương tác phân tử**.",
       "en": "Molecules are always in thermal motion → they have **kinetic energy**. Molecules exert forces on each other → they have **potential energy of interaction**."
      },
      {
       "vi": "Tổng động năng và thế năng tương tác của các phân tử cấu tạo nên hệ là **nội năng** của hệ. Kí hiệu **U**, đơn vị **jun (J)**.",
       "en": "The total kinetic and potential energy of the molecules of a system is its **internal energy**. Symbol **U**, unit **joule (J)**."
      },
      {
       "vi": "Năng lượng của các phân tử tăng thì nội năng của vật tăng, và ngược lại.",
       "en": "When the energy of the molecules increases, the internal energy increases, and the other way round."
      }
     ]
    }
   ],
   "giang": [
    [
     "Molecules always move, so they have kinetic energy.",
     "Phân tử luôn chuyển động nên có động năng."
    ],
    [
     "Molecules pull and push each other, so they also have potential energy.",
     "Phân tử hút và đẩy nhau nên còn có thế năng."
    ],
    [
     "Add them up for all the molecules, and we get the internal energy, U.",
     "Cộng hai loại năng lượng đó của tất cả phân tử, ta được nội năng U."
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of internal energy?",
     "Đơn vị của nội năng là gì?",
     "The joule, J (jun)."
    ],
    [
     "In the warm-up, why did the blade's internal energy increase?",
     "Ở phần khởi động, vì sao nội năng lưỡi dao tăng?",
     "Its molecules moved faster, so their kinetic energy increased (động năng phân tử tăng)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition into your notebook.",
     "Chép định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "potential energy",
     "/pəˈtenʃl ˈenədʒi/",
     "thế năng"
    ],
    [
     "interaction",
     "/ˌɪntərˈækʃn/",
     "tương tác"
    ],
    [
     "joule",
     "/dʒuːl/",
     "jun (J)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint KGV, slide “I. Nội năng – 1. Khái niệm” và PPTVL 12 (các slide động năng phân tử, thế năng tương tác, kí hiệu U, đơn vị J). Nhấn mạnh: nội năng là của CÁC PHÂN TỬ, không phải động năng/thế năng của cả vật (bẫy thường gặp trong trắc nghiệm)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu khái niệm nội năng",
    "en": "Period 1 · Activity 2.1. Internal energy"
   },
   "tieu": {
    "vi": "Nội năng phụ thuộc vào gì?",
    "en": "What does internal energy depend on?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.10):** Tại sao nội năng của vật lại phụ thuộc vào nhiệt độ và thể tích của vật?",
      "en": "**Question (textbook p. 10):** Why does the internal energy of an object depend on its temperature and volume?"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thành phần",
        "en": "Part"
       },
       {
        "vi": "Phụ thuộc vào",
        "en": "Depends on"
       },
       {
        "vi": "Lập luận",
        "en": "Reason"
       }
      ],
      "hang": [
       [
        {
         "vi": "Động năng phân tử",
         "en": "Kinetic energy of molecules"
        },
        {
         "vi": "Nhiệt độ T",
         "en": "Temperature T"
        },
        {
         "vi": "Nhiệt độ càng cao, phân tử chuyển động càng nhanh → động năng càng lớn.",
         "en": "Higher temperature → faster molecules → more kinetic energy."
        }
       ],
       [
        {
         "vi": "Thế năng tương tác",
         "en": "Potential energy of interaction"
        },
        {
         "vi": "Thể tích V",
         "en": "Volume V"
        },
        {
         "vi": "Thể tích thay đổi → khoảng cách giữa các phân tử thay đổi → thế năng thay đổi.",
         "en": "Volume changes → distance between molecules changes → potential energy changes."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Kết luận:** Nội năng của một vật phụ thuộc vào **nhiệt độ** và **thể tích** của vật: U = f(T, V).",
      "en": "**Conclusion:** The internal energy of an object depends on its **temperature** and its **volume**: U = f(T, V)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nội năng của một vật phụ thuộc vào",
       "en": "The internal energy of an object depends on"
      },
      "chon": [
       {
        "vi": "nhiệt độ, áp suất và khối lượng.",
        "en": "temperature, pressure and mass."
       },
       {
        "vi": "nhiệt độ và áp suất.",
        "en": "temperature and pressure."
       },
       {
        "vi": "nhiệt độ và thể tích của vật.",
        "en": "the temperature and volume of the object."
       },
       {
        "vi": "vận tốc và độ cao của vật.",
        "en": "the velocity and height of the object."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Động năng phân tử phụ thuộc nhiệt độ, thế năng tương tác phụ thuộc thể tích. Vận tốc, độ cao của cả vật liên quan đến cơ năng, không phải nội năng.",
       "en": "Molecular kinetic energy depends on temperature; potential energy of interaction depends on volume. The velocity and height of the whole object relate to mechanical energy, not internal energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Kinetic energy of molecules depends on temperature.",
     "Động năng phân tử phụ thuộc nhiệt độ."
    ],
    [
     "Potential energy depends on the distance between molecules, so it depends on volume.",
     "Thế năng phụ thuộc khoảng cách giữa các phân tử, nên phụ thuộc thể tích."
    ],
    [
     "So internal energy depends on temperature and volume.",
     "Vậy nội năng phụ thuộc nhiệt độ và thể tích."
    ]
   ],
   "hoiGV": [
    [
     "If a ball flies faster, does its internal energy increase?",
     "Quả bóng bay nhanh hơn thì nội năng có tăng không?",
     "No. Its kinetic energy as a whole increases, not the energy of its molecules (không, đó là động năng của cả quả bóng)."
    ],
    [
     "Can we measure internal energy with a thermometer?",
     "Có đo nội năng bằng nhiệt kế được không?",
     "No. A thermometer measures temperature only (không, nhiệt kế chỉ đo nhiệt độ)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and fill in the table.",
     "Làm theo cặp và điền vào bảng."
    ]
   ],
   "tu": [
    [
     "temperature",
     "/ˈtemprətʃə(r)/",
     "nhiệt độ"
    ],
    [
     "volume",
     "/ˈvɒljuːm/",
     "thể tích"
    ],
    [
     "depend on",
     "/dɪˈpend ɒn/",
     "phụ thuộc vào"
    ]
   ],
   "meo": "Câu hỏi SGK tr.10 (PowerPoint KGV ghi “Câu hỏi 1 tr.13”, lời tương tự) và phần giải thích; câu trắc nghiệm theo PPTVL 12 (Câu 3), sửa phương án nhiễu cuối. Có thể nói thêm: với khí lí tưởng (học ở chương II) bỏ qua thế năng tương tác, nên nội năng chỉ phụ thuộc nhiệt độ – chỉ nêu nếu học sinh hỏi."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm làm thay đổi nội năng",
    "en": "Period 1 · Activity 2.2. Experiments that change internal energy"
   },
   "tieu": {
    "vi": "2. Các cách làm biến đổi nội năng",
    "en": "2. Ways to change internal energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**a) Thực hiện công**",
         "en": "**a) Doing work**"
        }
       },
       {
        "ds": [
         {
          "vi": "Ấn mạnh, nhanh pit-tông nén khí trong xilanh → khí nóng lên.",
          "en": "Push a piston quickly and hard to compress the gas in a syringe → the gas gets hot."
         },
         {
          "vi": "Chà xát miếng kim loại trên sàn nhà → miếng kim loại nóng lên.",
          "en": "Rub a piece of metal on the floor → the metal gets hot."
         },
         {
          "vi": "Có sự **chuyển hoá** năng lượng: cơ năng → nội năng.",
          "en": "Energy is **converted**: mechanical energy → internal energy."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**b) Truyền nhiệt**",
         "en": "**b) Heat transfer**"
        }
       },
       {
        "ds": [
         {
          "vi": "Hơ ống nghiệm chứa khí trên ngọn lửa đèn cồn → khí nóng lên.",
          "en": "Heat a test tube of air over a spirit lamp → the air gets hot."
         },
         {
          "vi": "Thả miếng kim loại vào nước nóng → miếng kim loại nóng lên.",
          "en": "Put a piece of metal into hot water → the metal gets hot."
         },
         {
          "vi": "**Không** có chuyển hoá năng lượng, chỉ có sự **truyền nội năng** từ vật này sang vật khác.",
          "en": "**No** energy conversion: internal energy is only **transferred** from one object to another."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "Số đo phần nội năng truyền đi trong quá trình truyền nhiệt gọi là **nhiệt lượng Q** (đơn vị J).",
      "en": "The amount of internal energy transferred in heat transfer is called **heat Q** (unit: J)."
     }
    }
   ],
   "giang": [
    [
     "Internal energy depends on temperature and volume. If we change them, internal energy changes.",
     "Nội năng phụ thuộc nhiệt độ và thể tích. Nếu làm chúng thay đổi thì nội năng thay đổi."
    ],
    [
     "There are two ways: doing work and heat transfer.",
     "Có hai cách: thực hiện công và truyền nhiệt."
    ],
    [
     "When we do work, mechanical energy changes into internal energy. In heat transfer, internal energy just moves from a hot object to a cold one.",
     "Khi thực hiện công, cơ năng chuyển hoá thành nội năng. Khi truyền nhiệt, nội năng chỉ truyền từ vật nóng sang vật lạnh."
    ]
   ],
   "hoiGV": [
    [
     "Rubbing your hands makes them warm. Which way is it?",
     "Xoa hai bàn tay vào nhau thấy ấm. Đó là cách nào?",
     "Doing work (thực hiện công)."
    ],
    [
     "Holding a cup of hot tea warms your hands. Which way is it?",
     "Cầm cốc trà nóng thấy ấm tay. Đó là cách nào?",
     "Heat transfer (truyền nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Give me one more example for each way.",
     "Mỗi cách cho thêm một ví dụ."
    ]
   ],
   "tu": [
    [
     "compress",
     "/kəmˈpres/",
     "nén"
    ],
    [
     "rub",
     "/rʌb/",
     "chà xát, cọ xát"
    ],
    [
     "convert",
     "/kənˈvɜːt/",
     "chuyển hoá"
    ],
    [
     "heat (amount of heat)",
     "/hiːt/",
     "nhiệt lượng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thí nghiệm biểu diễn (trực quan), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, mục “2. Các cách làm biến đổi nội năng” và PPTVL 12 (ví dụ 1, 2 của mỗi cách; ý “truyền nhiệt không có chuyển hoá năng lượng”). Không dùng video: có thể cho học sinh xoa tay hoặc cầm cốc nước ấm ngay tại lớp."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm làm thay đổi nội năng",
    "en": "Period 1 · Activity 2.2. Experiments that change internal energy"
   },
   "tieu": {
    "vi": "Thí nghiệm 1: thay đổi nội năng bằng thực hiện công",
    "en": "Experiment 1: changing internal energy by doing work"
   },
   "khoi": [
    {
     "hinh": "vl12-bai02/thi-nghiem.svg",
     "w": 800,
     "h": 380,
     "alt": "Hình a: xilanh chứa khí gắn trên giá, có cảm biến nhiệt độ, lực F đẩy pit-tông. Hình b: xilanh đặt trong cốc nước nóng, pit-tông giữ cố định, nhiệt lượng Q truyền vào khí",
     "chu": {
      "vi": "Sơ đồ bố trí hai thí nghiệm (vẽ lại theo PowerPoint).",
      "en": "The set-up of the two experiments (redrawn from the PowerPoint)."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ:** (1) xilanh, (2) pit-tông, (3) cảm biến nhiệt độ, (4) giá đỡ.",
         "en": "**Apparatus:** (1) syringe, (2) piston, (3) temperature sensor, (4) stand."
        }
       },
       {
        "ds": [
         {
          "vi": "Lắp dụng cụ như hình a; kéo pit-tông để hút một lượng khí vào xilanh.",
          "en": "Set up as in figure a; pull the piston to take some air into the syringe."
         },
         {
          "vi": "Đọc số chỉ cảm biến nhiệt độ.",
          "en": "Read the temperature sensor."
         },
         {
          "vi": "Đẩy mạnh pit-tông để nén khí; đọc lại số chỉ ngay sau khi nén.",
          "en": "Push the piston hard to compress the air; read the sensor again just after."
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
           "vi": "Trước khi nén",
           "en": "Before"
          },
          {
           "vi": "Sau khi nén",
           "en": "After"
          }
         ],
         "hang": [
          [
           {
            "vi": "26,0 °C",
            "en": "26.0 °C"
           },
           {
            "vi": "26,6 °C",
            "en": "26.6 °C"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "(số liệu minh hoạ) → Khí nhận công, nhiệt độ tăng → nội năng tăng.",
         "en": "(sample data) → The gas receives work, its temperature rises → its internal energy increases."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's do the first experiment. We compress air in a syringe.",
     "Làm thí nghiệm thứ nhất. Ta nén không khí trong xilanh."
    ],
    [
     "Read the sensor before and after you push the piston.",
     "Đọc cảm biến trước và sau khi đẩy pit-tông."
    ],
    [
     "The temperature goes up a little. The gas received work, so its internal energy increased.",
     "Nhiệt độ tăng một chút. Khí nhận công nên nội năng tăng."
    ]
   ],
   "hoiGV": [
    [
     "Why must we push the piston quickly?",
     "Vì sao phải đẩy pit-tông nhanh?",
     "So there is little time for heat to escape to the surroundings (để nhiệt ít kịp truyền ra ngoài)."
    ],
    [
     "What happens if we pull the piston out quickly?",
     "Nếu kéo nhanh pit-tông ra thì sao?",
     "The gas expands, does work, and its temperature falls a little (khí giãn, sinh công, nhiệt độ giảm)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, collect the apparatus.",
     "Nhóm trưởng nhận dụng cụ."
    ],
    [
     "Write your results in the table.",
     "Ghi kết quả vào bảng."
    ]
   ],
   "tu": [
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "dụng cụ thí nghiệm"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ],
    [
     "stand",
     "/stænd/",
     "giá đỡ"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Thí nghiệm về sự thay đổi nội năng bằng thực hiện công” (chia lớp 4 nhóm). PowerPoint để bảng kết quả trống: số 26,0 → 26,6 °C chỉ là SỐ LIỆU MINH HOẠ (độ tăng khoảng 0,6 °C như câu đúng/sai của KGV). Nếu trường không có cảm biến: dùng bơm xe đạp, bịt đầu ra, bơm nhanh nhiều lần rồi sờ thân bơm."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm làm thay đổi nội năng",
    "en": "Period 1 · Activity 2.2. Experiments that change internal energy"
   },
   "tieu": {
    "vi": "Thí nghiệm 2: thay đổi nội năng bằng truyền nhiệt",
    "en": "Experiment 2: changing internal energy by heat transfer"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ:** (1) xilanh có pit-tông, (2) cốc đựng nước, (3) cảm biến nhiệt độ, (4) giá đỡ (hình b ở slide trước).",
         "en": "**Apparatus:** (1) syringe with a piston, (2) beaker, (3) temperature sensor, (4) stand (figure b on the previous slide)."
        }
       },
       {
        "ds": [
         {
          "vi": "Giữ một lượng khí trong xilanh; đọc số chỉ cảm biến.",
          "en": "Keep some air in the syringe; read the sensor."
         },
         {
          "vi": "Đổ nước nóng vào cốc sao cho nước tiếp xúc với phần xilanh chứa khí. **Giữ pit-tông cố định** suốt thí nghiệm.",
          "en": "Pour hot water into the beaker so it touches the part of the syringe with air. **Hold the piston fixed** all the time."
         },
         {
          "vi": "Khi nhiệt độ ổn định, không tăng nữa thì đọc số chỉ cảm biến.",
          "en": "When the temperature is steady and stops rising, read the sensor."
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
           "vi": "Trước (°C)",
           "en": "Before (°C)"
          },
          {
           "vi": "Sau (°C)",
           "en": "After (°C)"
          }
         ],
         "hang": [
          [
           {
            "vi": "26,0",
            "en": "26.0"
           },
           {
            "vi": "45,0",
            "en": "45.0"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "(số liệu minh hoạ) → Khí nhận nhiệt lượng từ nước nóng, nhiệt độ tăng → nội năng tăng. Thể tích không đổi nên khí không nhận công.",
         "en": "(sample data) → The air gets heat from the hot water, its temperature rises → its internal energy increases. The volume is fixed, so no work is done."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong thí nghiệm 2, vì sao phải giữ pit-tông cố định?",
       "en": "In experiment 2, why must we hold the piston fixed?"
      },
      "chon": [
       {
        "vi": "Để khí không bị nén hay giãn, nội năng chỉ thay đổi do truyền nhiệt.",
        "en": "So the gas is not compressed or expanded, and internal energy changes only by heat transfer."
       },
       {
        "vi": "Để nước nóng không vào xilanh.",
        "en": "So hot water does not get into the syringe."
       },
       {
        "vi": "Để cảm biến đo nhanh hơn.",
        "en": "So the sensor reads faster."
       },
       {
        "vi": "Để khí nóng lên nhanh hơn.",
        "en": "So the gas heats up faster."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giữ thể tích không đổi thì không có công; chỉ còn truyền nhiệt làm thay đổi nội năng.",
       "en": "With a fixed volume there is no work; only heat transfer changes the internal energy."
      }
     }
    }
   ],
   "giang": [
    [
     "In the second experiment, we do not move the piston.",
     "Ở thí nghiệm thứ hai, ta không di chuyển pit-tông."
    ],
    [
     "Hot water gives heat to the air in the syringe.",
     "Nước nóng truyền nhiệt cho không khí trong xilanh."
    ],
    [
     "The temperature rises, so the internal energy of the air increases.",
     "Nhiệt độ tăng nên nội năng của không khí tăng."
    ]
   ],
   "hoiGV": [
    [
     "Where does the energy come from in experiment 2?",
     "Năng lượng ở thí nghiệm 2 từ đâu tới?",
     "From the hot water (từ nước nóng)."
    ],
    [
     "Does the hot water lose internal energy?",
     "Nước nóng có mất bớt nội năng không?",
     "Yes, it cools down a little (có, nước nguội đi một chút)."
    ]
   ],
   "lenh": [
    [
     "Be careful with hot water.",
     "Cẩn thận với nước nóng."
    ],
    [
     "Wait until the reading is steady.",
     "Chờ đến khi số chỉ ổn định."
    ]
   ],
   "tu": [
    [
     "beaker",
     "/ˈbiːkə(r)/",
     "cốc thí nghiệm"
    ],
    [
     "steady",
     "/ˈstedi/",
     "ổn định"
    ],
    [
     "fixed",
     "/fɪkst/",
     "cố định"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Thí nghiệm về sự thay đổi nội năng bằng truyền nhiệt”. Số 26,0 → 45,0 °C là SỐ LIỆU MINH HOẠ (phụ thuộc nhiệt độ nước nóng). An toàn: nước nóng khoảng 60–70 °C là đủ, không dùng nước sôi."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm làm thay đổi nội năng",
    "en": "Period 1 · Activity 2.2. Experiments that change internal energy"
   },
   "tieu": {
    "vi": "Hai cách làm thay đổi nội năng: mô phỏng và video thật",
    "en": "Two ways to change internal energy: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Định luật I của nhiệt động lực học (mô phỏng của Góc Lý Tin)",
          "en": "The first law of thermodynamics (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-dinh-luat-1.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; Q = 600 J, A = −200 J cho ΔU = 400 J, T₂ ≈ 332 K",
         "ds": [
          {
           "vi": "Q = 600 J, A = −200 J: ghi ΔU và T₂.",
           "en": "Q = 600 J, A = −200 J: record ΔU and T₂."
          },
          {
           "vi": "Q = 0, A = 400 J (nén nhanh, không trao đổi nhiệt).",
           "en": "Q = 0, A = 400 J (fast compression, no heat exchange)."
          },
          {
           "vi": "Q = −300 J, A = 0 (làm lạnh, thể tích không đổi).",
           "en": "Q = −300 J, A = 0 (cooling at constant volume)."
          },
          {
           "vi": "Q = 500 J, A = −500 J: nhiệt độ có đổi không?",
           "en": "Q = 500 J, A = −500 J: does the temperature change?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Nén khí thật nhanh làm bông bốc cháy (ống nén đốt)",
          "en": "Fast compression sets cotton on fire (fire syringe)"
         },
         "yt": "ElRq5v8GZEg",
         "nguon": "YouTube – kênh Williams College Physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Adiabatic Compression”, tác giả Williams College Physics",
         "ds": [
          {
           "vi": "Một mẩu bông nhỏ đặt ở đáy ống nhựa trong suốt có pit-tông kín.",
           "en": "A small piece of cotton is put at the bottom of a clear tube with a tight piston."
          },
          {
           "vi": "Hỏi trước khi xem: ấn pit-tông thật nhanh thì nhiệt độ khí trong ống thay đổi thế nào? Vì sao phải ấn nhanh?",
           "en": "Ask before watching: what happens to the temperature of the air if we push the piston very fast? Why fast?"
          },
          {
           "vi": "Kết luận: khí nhận công, gần như không kịp toả nhiệt (Q ≈ 0) → ΔU ≈ A > 0, nhiệt độ tăng đủ cao để bông bốc cháy.",
           "en": "Conclude: the air receives work and has almost no time to lose heat (Q ≈ 0) → ΔU ≈ A > 0, hot enough to light the cotton."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Nén khí thật nhanh làm bông bốc cháy (ống nén đốt)",
          "en": "Góc Lý Tin Real experiments: Fast compression sets cotton on fire (fire syringe)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/ElRq5v8GZEg",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video ElRq5v8GZEg có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Hoạt động SGK (tr.11):** đun nóng ống nghiệm chứa không khí, đậy nút bấc → một lúc sau nút bấc bật ra. Vì sao? Nội năng của không khí tăng hay giảm?",
      "en": "**Textbook activity (p. 11):** heat a test tube of air closed with a cork → after a while the cork pops out. Why? Does the internal energy of the air increase or decrease?"
     }
    }
   ],
   "giang": [
    [
     "Let's see the two ways to change internal energy in a simulation and a real experiment.",
     "Cùng xem hai cách làm thay đổi nội năng qua mô phỏng và thí nghiệm thật."
    ],
    [
     "Push the wall in quickly. The gas receives work, and its temperature goes up.",
     "Đẩy nhanh thành bình vào. Khí nhận công và nhiệt độ tăng lên."
    ],
    [
     "Now keep the volume fixed and heat the gas. The temperature also goes up.",
     "Bây giờ giữ thể tích không đổi và đun nóng khí. Nhiệt độ cũng tăng."
    ],
    [
     "In the video, a fast push makes the air so hot that the cotton catches fire.",
     "Trong video, ấn nhanh làm không khí nóng đến mức bông bốc cháy."
    ]
   ],
   "hoiGV": [
    [
     "In the simulation, what happens to the molecules when we compress the gas?",
     "Trong mô phỏng, phân tử thay đổi thế nào khi ta nén khí?",
     "They move faster: the temperature and the internal energy increase (chuyển động nhanh hơn, nhiệt độ và nội năng tăng)."
    ],
    [
     "Why does the cotton catch fire?",
     "Vì sao bông bốc cháy?",
     "The air receives work very fast and has no time to lose heat, so its temperature rises a lot (khí nhận công rất nhanh, không kịp toả nhiệt)."
    ],
    [
     "Why does the cork pop out of the hot test tube?",
     "Vì sao nút bấc bật ra khỏi ống nghiệm bị đun nóng?",
     "The air gets heat, its molecules move faster and hit the cork harder; the pressure rises and pushes the cork out – the air does work (khí nhận nhiệt, phân tử chuyển động nhanh, áp suất tăng đẩy nút; khí sinh công)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the cotton carefully.",
     "Quan sát kĩ mẩu bông."
    ]
   ],
   "tu": [
    [
     "fire syringe",
     "/ˈfaɪə sɪˈrɪndʒ/",
     "ống nén đốt (xilanh tạo lửa)"
    ],
    [
     "cotton",
     "/ˈkɒtn/",
     "bông"
    ],
    [
     "cork",
     "/kɔːk/",
     "nút bấc"
    ],
    [
     "test tube",
     "/ˈtest tjuːb/",
     "ống nghiệm"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để kiểm chứng hai cách làm biến đổi nội năng (Phụ lục I: thực hiện được thí nghiệm, nêu mối liên hệ nội năng – năng lượng phân tử). Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Hoạt động ống nghiệm – nút bấc là Hoạt động SGK tr.11 (câu 1, 2a–2c): nếu có dụng cụ, GV làm biểu diễn (đeo kính, hướng miệng ống ra chỗ trống, không đậy quá chặt). Không có mạng: dùng hai thí nghiệm slide 10, 11. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm làm thay đổi nội năng",
    "en": "Period 1 · Activity 2.2. Experiments that change internal energy"
   },
   "tieu": {
    "vi": "Giải thích và lấy ví dụ",
    "en": "Explain and give examples"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi 1 (SGK tr.11):** Mô tả sự thay đổi nội năng của lượng khí trong xilanh ở Hình 2.3. **Gợi ý:** khi nén khí, vì sao thế năng tương tác phân tử và nội năng của khí thay đổi?",
      "en": "**Question 1 (textbook p. 11):** Describe how the internal energy of the gas in the syringe in Figure 2.3 changes. **Hint:** when we compress the gas, why do the potential energy of interaction and the internal energy change?"
     }
    },
    {
     "p": {
      "vi": "→ Khi nén, thể tích giảm, **khoảng cách giữa các phân tử khí giảm** → thế năng tương tác thay đổi; đồng thời khí nhận công nên nhiệt độ tăng → nội năng thay đổi (tăng).",
      "en": "→ When compressed, the volume falls and **the molecules get closer** → the potential energy changes; the gas also receives work, so its temperature rises → its internal energy changes (increases)."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi 2 (SGK tr.11):** Tìm thêm ví dụ về thực hiện công và truyền nhiệt làm thay đổi nội năng của vật.",
      "en": "**Question 2 (textbook p. 11):** Find more examples of doing work and heat transfer that change the internal energy of an object."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thực hiện công",
        "en": "Doing work"
       },
       {
        "vi": "Truyền nhiệt",
        "en": "Heat transfer"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bơm xe đạp: thân bơm nóng lên.",
         "en": "Pumping a bicycle tyre: the pump gets hot."
        },
        {
         "vi": "Đun nước: nước nhận nhiệt từ bếp, nóng lên.",
         "en": "Boiling water: the water gets heat from the stove."
        }
       ],
       [
        {
         "vi": "Phanh xe: má phanh và đĩa phanh nóng lên.",
         "en": "Braking: the brake pads and disc get hot."
        },
        {
         "vi": "Thả viên đá lạnh vào cốc nước: nước nguội đi.",
         "en": "An ice cube in a glass of water: the water cools down."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "When we compress a gas, the molecules get closer, so the potential energy changes.",
     "Khi nén khí, các phân tử lại gần nhau nên thế năng thay đổi."
    ],
    [
     "Now give your own examples of the two ways.",
     "Bây giờ các em tự lấy ví dụ cho hai cách."
    ]
   ],
   "hoiGV": [
    [
     "When you pump a bicycle tyre, why does the pump get hot?",
     "Bơm xe đạp, vì sao thân bơm nóng lên?",
     "We do work to compress the air, and there is friction (ta thực hiện công nén khí, thêm ma sát)."
    ],
    [
     "When an ice cube melts in water, does the water's internal energy go up or down?",
     "Đá tan trong nước, nội năng của nước tăng hay giảm?",
     "Down – the water gives heat to the ice (giảm, nước truyền nhiệt cho đá)."
    ]
   ],
   "lenh": [
    [
     "Each group writes two examples on the board.",
     "Mỗi nhóm viết hai ví dụ lên bảng."
    ]
   ],
   "tu": [
    [
     "pump",
     "/pʌmp/",
     "cái bơm; bơm"
    ],
    [
     "brake",
     "/breɪk/",
     "phanh"
    ],
    [
     "stove",
     "/stəʊv/",
     "bếp"
    ]
   ],
   "meo": "Câu hỏi 1, 2 SGK tr.11 (PowerPoint KGV ghi “Câu hỏi 2 tr.14”, “Luyện tập 1 tr.15” với nội dung tương tự) kèm gợi ý (bơm xe đạp, đun nước); thêm ví dụ phanh xe, viên đá. Cho các nhóm thi đua ví dụ nhanh."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm làm thay đổi nội năng",
    "en": "Period 1 · Activity 2.2. Experiments that change internal energy"
   },
   "tieu": {
    "vi": "Hoạt động số: quản lí dữ liệu và xử lí trục trặc của thí nghiệm",
    "en": "Digital task: manage the data and fix problems in the experiment"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 – Nhập dữ liệu (1.3.NC1a):** mỗi nhóm làm thí nghiệm 1 ba lần, nhập vào bảng tính các cột: Lần đo – t trước – t sau – Δt. Ô Δt dùng công thức (ví dụ `=C2-B2`); dòng cuối tính trung bình (`=AVERAGE(D2:D4)`).",
       "en": "**Step 1 – Enter data (1.3.NC1a):** each group does experiment 1 three times and enters the columns Trial – t before – t after – Δt in a spreadsheet. Use a formula for Δt (e.g. `=C2-B2`) and find the mean in the last row (`=AVERAGE(D2:D4)`)."
      },
      {
       "vi": "**Bước 2 – Lưu và đặt tên tệp:** `Lop12A_Nhom1_NoiNang.xlsx`; lưu vào thư mục chung của lớp để dễ tìm lại.",
       "en": "**Step 2 – Save and name the file:** `Lop12A_Nhom1_NoiNang.xlsx`; save it in the class folder so it is easy to find later."
      },
      {
       "vi": "**Bước 3 – Kiểm tra kĩ thuật (5.1.NC1a):** số liệu bất thường? Kiểm tra: cảm biến đã ổn định trước khi nén chưa; đầu đo có chạm thành xilanh không; pit-tông có bị hở khí không; nén có đủ nhanh không; cáp/pin của cảm biến; tay cầm làm nóng xilanh.",
       "en": "**Step 3 – Check the equipment (5.1.NC1a):** strange data? Check: was the sensor steady before compressing; is the probe touching the wall; does air leak past the piston; was the push quick enough; the sensor's cable and battery; are your hands warming the syringe."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần đo",
        "en": "Trial"
       },
       {
        "vi": "t trước (°C)",
        "en": "t before (°C)"
       },
       {
        "vi": "t sau (°C)",
        "en": "t after (°C)"
       },
       {
        "vi": "Δt (°C)",
        "en": "Δt (°C)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "26,0",
         "en": "26.0"
        },
        {
         "vi": "26,6",
         "en": "26.6"
        },
        {
         "vi": "0,6",
         "en": "0.6"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "26,1",
         "en": "26.1"
        },
        {
         "vi": "26,8",
         "en": "26.8"
        },
        {
         "vi": "0,7",
         "en": "0.7"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "26,0",
         "en": "26.0"
        },
        {
         "vi": "26,5",
         "en": "26.5"
        },
        {
         "vi": "0,5",
         "en": "0.5"
        }
       ],
       [
        {
         "vi": "Trung bình",
         "en": "Mean"
        },
        {
         "vi": "—",
         "en": "—"
        },
        {
         "vi": "—",
         "en": "—"
        },
        {
         "vi": "0,6",
         "en": "0.6"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số liệu minh hoạ. Không có máy tính: kẻ bảng trên giấy, tính bằng máy tính cầm tay, chụp ảnh bảng gửi lên nhóm lớp.",
      "en": "Sample data. No computers? Draw the table on paper, use a calculator, and send a photo of the table to the class group."
     }
    }
   ],
   "giang": [
    [
     "Now we put our data in a spreadsheet. Use a formula for the change in temperature.",
     "Bây giờ nhập dữ liệu vào bảng tính. Dùng công thức để tính độ tăng nhiệt độ."
    ],
    [
     "Repeat the experiment three times and find the mean.",
     "Làm lại thí nghiệm ba lần và tính giá trị trung bình."
    ],
    [
     "If one result looks strange, check the equipment first.",
     "Nếu một kết quả trông bất thường, hãy kiểm tra thiết bị trước."
    ]
   ],
   "hoiGV": [
    [
     "Why do we repeat the experiment three times?",
     "Vì sao làm lại thí nghiệm ba lần?",
     "To reduce random errors and get a reliable mean (giảm sai số ngẫu nhiên)."
    ],
    [
     "If Δt is zero, what may be wrong?",
     "Nếu Δt bằng 0, có thể sai ở đâu?",
     "Air leaks, the push is too slow, or the sensor is not working (hở khí, nén chậm, cảm biến hỏng)."
    ]
   ],
   "lenh": [
    [
     "Type your data carefully and check each number.",
     "Nhập dữ liệu cẩn thận và kiểm tra từng số."
    ],
    [
     "Save your file with the correct name.",
     "Lưu tệp đúng tên quy định."
    ]
   ],
   "tu": [
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo, lần thử"
    ],
    [
     "mean",
     "/miːn/",
     "giá trị trung bình"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "leak",
     "/liːk/",
     "rò, hở"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.3.NC1a và 5.1.NC1a (Phụ lục I/III). Bảng là SỐ LIỆU MINH HOẠ. Nếu lớp có cảm biến nối máy tính (bộ thí nghiệm của trường), cho học sinh xuất dữ liệu ra bảng tính; nếu không, dùng số liệu của nhóm ghi tay. Nhấn mạnh tính trung thực: không “sửa” số liệu cho đẹp."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Xây dựng định luật I của nhiệt động lực học",
    "en": "Period 1 · Activity 2.3. The first law of thermodynamics"
   },
   "tieu": {
    "vi": "II. Định luật I của nhiệt động lực học",
    "en": "II. The first law of thermodynamics"
   },
   "khoi": [
    {
     "p": {
      "vi": "Độ biến thiên nội năng của hệ bằng tổng công và nhiệt lượng mà hệ nhận được:",
      "en": "The change in internal energy of a system equals the sum of the work and the heat that the system receives:"
     }
    },
    {
     "p": {
      "vi": "**ΔU = A + Q**",
      "en": "**ΔU = A + Q**"
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai02/quy-uoc-dau.svg",
        "w": 640,
        "h": 410,
        "alt": "Quy ước dấu: Q > 0 vật nhận nhiệt, Q < 0 vật truyền nhiệt; A > 0 vật nhận công, A < 0 vật thực hiện công",
        "chu": {
         "vi": "Quy ước dấu của A và Q.",
         "en": "Sign rules for A and Q."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**A > 0:** hệ nhận công; **A < 0:** hệ thực hiện (sinh) công.",
          "en": "**A > 0:** the system receives work; **A < 0:** the system does work."
         },
         {
          "vi": "**Q > 0:** hệ nhận nhiệt lượng; **Q < 0:** hệ truyền (toả) nhiệt lượng.",
          "en": "**Q > 0:** the system receives heat; **Q < 0:** the system gives out heat."
         },
         {
          "vi": "**ΔU > 0:** nội năng tăng; **ΔU < 0:** nội năng giảm.",
          "en": "**ΔU > 0:** internal energy increases; **ΔU < 0:** it decreases."
         },
         {
          "vi": "Định luật I là sự vận dụng **định luật bảo toàn năng lượng** vào các quá trình nhiệt.",
          "en": "The first law is the **law of conservation of energy** applied to thermal processes."
         }
        ]
       }
      ]
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu hỏi SGK tr.12: hệ thức",
        "en": "Textbook p. 12: relation"
       },
       {
        "vi": "Quá trình",
        "en": "Process"
       }
      ],
      "hang": [
       [
        {
         "vi": "ΔU = Q (Q > 0 / Q < 0)",
         "en": "ΔU = Q (Q > 0 / Q < 0)"
        },
        {
         "vi": "Chỉ truyền nhiệt, thể tích không đổi: hệ nhận nhiệt, U tăng / hệ toả nhiệt, U giảm",
         "en": "Heat transfer only, fixed volume: the system takes in heat, U rises / gives out heat, U falls"
        }
       ],
       [
        {
         "vi": "ΔU = A (A > 0 / A < 0)",
         "en": "ΔU = A (A > 0 / A < 0)"
        },
        {
         "vi": "Không trao đổi nhiệt: hệ bị nén, U tăng / hệ giãn ra sinh công, U giảm",
         "en": "No heat exchange: the system is compressed, U rises / expands and does work, U falls"
        }
       ],
       [
        {
         "vi": "ΔU = A + Q (Q > 0, A < 0)",
         "en": "ΔU = A + Q (Q > 0, A < 0)"
        },
        {
         "vi": "Hệ nhận nhiệt và sinh công (như chất khí trong động cơ nhiệt)",
         "en": "The system takes in heat and does work (like the gas in a heat engine)"
        }
       ],
       [
        {
         "vi": "ΔU = A + Q (Q < 0, A > 0)",
         "en": "ΔU = A + Q (Q < 0, A > 0)"
        },
        {
         "vi": "Hệ nhận công và toả nhiệt (như khí bị nén trong máy nén của tủ lạnh)",
         "en": "The system receives work and gives out heat (like the gas compressed in a fridge compressor)"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "The first law says: the change in internal energy equals the work plus the heat the system receives.",
     "Định luật I: độ biến thiên nội năng bằng công cộng nhiệt lượng mà hệ nhận được."
    ],
    [
     "Delta U equals A plus Q. Remember the signs.",
     "Delta U bằng A cộng Q. Nhớ quy ước dấu."
    ],
    [
     "Receive means plus. Give out means minus.",
     "Nhận thì dấu cộng. Cho đi thì dấu trừ."
    ]
   ],
   "hoiGV": [
    [
     "A gas expands and pushes a piston. What is the sign of A?",
     "Khí giãn nở đẩy pit-tông. A mang dấu gì?",
     "A < 0, the gas does work (khí sinh công)."
    ],
    [
     "A gas is cooled in a fridge. What is the sign of Q?",
     "Khí được làm lạnh trong tủ lạnh. Q mang dấu gì?",
     "Q < 0, the gas gives out heat (khí toả nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Copy the law and the sign rules into your notebook.",
     "Chép định luật và quy ước dấu vào vở."
    ]
   ],
   "tu": [
    [
     "first law of thermodynamics",
     "/fɜːst lɔː əv ˌθɜːməʊdaɪˈnæmɪks/",
     "định luật I nhiệt động lực học"
    ],
    [
     "system",
     "/ˈsɪstəm/",
     "hệ"
    ],
    [
     "conservation of energy",
     "/ˌkɒnsəˈveɪʃn əv ˈenədʒi/",
     "bảo toàn năng lượng"
    ],
    [
     "sign",
     "/saɪn/",
     "dấu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, mục “II. Định luật 1 của nhiệt động lực học” và slide “Quy ước dấu”; bảng dưới là câu hỏi SGK tr.12 (ý nghĩa các hệ thức ΔU = Q, ΔU = A, ΔU = A + Q), đáp án soạn theo SGK – thầy đối chiếu SGV; PPTVL 12 thêm ý “vận dụng định luật bảo toàn năng lượng”. Mẹo nhớ: “nhận – dương, cho – âm”. Lưu ý PPTVL 12 có lỗi gõ “ΔU < 0 nội năng tăng” – đúng là giảm."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận dụng định luật I trong trường hợp đơn giản",
    "en": "Period 2 · Activity 2.4. Using the first law in simple cases"
   },
   "tieu": {
    "vi": "Ví dụ và luyện tập vận dụng định luật I",
    "en": "Worked example and practice: using the first law"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Ví dụ:** Một lượng khí bị nén nhận công 150 kJ. Khí nóng lên và toả nhiệt lượng 95 kJ ra môi trường. Tìm độ biến thiên nội năng của khí.",
      "en": "**Example:** A gas is compressed and receives 150 kJ of work. It gets hot and gives out 95 kJ of heat to the surroundings. Find the change in its internal energy."
     }
    },
    {
     "p": {
      "vi": "**Giải:** A = 150 kJ (nhận công); Q = −95 kJ (toả nhiệt) → ΔU = A + Q = 150 − 95 = **55 kJ** (nội năng tăng 55 kJ).",
      "en": "**Solution:** A = 150 kJ (work received); Q = −95 kJ (heat given out) → ΔU = A + Q = 150 − 95 = **55 kJ** (internal energy increases by 55 kJ)."
     }
    },
    {
     "p": {
      "vi": "**Luyện tập:** Tìm độ biến thiên nội năng của một lượng khí nếu: a) khí nhận nhiệt lượng 250 kJ do được đun nóng, đồng thời nhận công 500 kJ do bị nén; b) khí nhận nhiệt lượng 250 kJ, giãn ra và thực hiện công 100 kJ lên môi trường.",
      "en": "**Practice:** Find the change in internal energy of a gas if: a) it receives 250 kJ of heat and also receives 500 kJ of work as it is compressed; b) it receives 250 kJ of heat, expands and does 100 kJ of work on the surroundings."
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
        "vi": "Dấu",
        "en": "Signs"
       },
       {
        "vi": "ΔU = A + Q",
        "en": "ΔU = A + Q"
       }
      ],
      "hang": [
       [
        {
         "vi": "a)",
         "en": "a)"
        },
        {
         "vi": "Q = 250 kJ; A = 500 kJ",
         "en": "Q = 250 kJ; A = 500 kJ"
        },
        {
         "vi": "250 + 500 = **750 kJ**",
         "en": "250 + 500 = **750 kJ**"
        }
       ],
       [
        {
         "vi": "b)",
         "en": "b)"
        },
        {
         "vi": "Q = 250 kJ; A = −100 kJ",
         "en": "Q = 250 kJ; A = −100 kJ"
        },
        {
         "vi": "250 − 100 = **150 kJ**",
         "en": "250 − 100 = **150 kJ**"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Step one: write A and Q with the correct signs.",
     "Bước một: viết A và Q với dấu đúng."
    ],
    [
     "Step two: add them. Step three: say if internal energy goes up or down.",
     "Bước hai: cộng lại. Bước ba: nói nội năng tăng hay giảm."
    ],
    [
     "Now try the practice, parts a and b.",
     "Bây giờ làm bài luyện tập, câu a và b."
    ]
   ],
   "hoiGV": [
    [
     "In part b, why is A negative?",
     "Ở câu b, vì sao A âm?",
     "The gas expands and does work on the surroundings (khí giãn, sinh công)."
    ],
    [
     "Is the internal energy larger in a or in b? Why?",
     "Nội năng tăng nhiều hơn ở câu a hay b? Vì sao?",
     "In a: the gas receives both heat and work (câu a: nhận cả nhiệt và công)."
    ]
   ],
   "lenh": [
    [
     "Two students, come to the board and solve parts a and b.",
     "Hai em lên bảng giải câu a và b."
    ]
   ],
   "tu": [
    [
     "surroundings",
     "/səˈraʊndɪŋz/",
     "môi trường xung quanh"
    ],
    [
     "expand",
     "/ɪkˈspænd/",
     "giãn nở"
    ],
    [
     "give out heat",
     "/ɡɪv aʊt hiːt/",
     "toả nhiệt"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Theo PowerPoint KGV (ghi “Ví dụ, Luyện tập 2 SGK tr.16” – không có trong SGK nên ở đây ghi là ví dụ, bài luyện tập bổ sung), đã tính lại: 150 − 95 = 55 kJ; 250 + 500 = 750 kJ; 250 − 100 = 150 kJ. Yêu cầu học sinh luôn viết bước “xác định dấu” trước khi thay số."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận dụng định luật I trong trường hợp đơn giản",
    "en": "Period 2 · Activity 2.4. Using the first law in simple cases"
   },
   "tieu": {
    "vi": "Bài tập trả lời ngắn",
    "en": "Short-answer problems"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài 1:** Một khối khí được truyền nhiệt lượng 2 000 J thì giãn nở và thực hiện công 1 500 J. Tính độ biến thiên nội năng của khí.",
      "en": "**Problem 1:** A gas receives 2 000 J of heat, expands and does 1 500 J of work. Find the change in its internal energy."
     }
    },
    {
     "p": {
      "vi": "→ Q = 2 000 J; A = −1 500 J → ΔU = 2 000 − 1 500 = **500 J**.",
      "en": "→ Q = 2 000 J; A = −1 500 J → ΔU = 2 000 − 1 500 = **500 J**."
     }
    },
    {
     "p": {
      "vi": "**Bài 2:** Cung cấp nhiệt lượng 1,5 J cho khí trong một xilanh nằm ngang. Khí nở ra đẩy pit-tông chuyển động đều một đoạn 5 cm. Lực ma sát giữa pit-tông và xilanh là 20 N. Tính độ biến thiên nội năng của khí.",
      "en": "**Problem 2:** 1.5 J of heat is given to a gas in a horizontal syringe. The gas expands and pushes the piston 5 cm at constant speed. The friction between the piston and the syringe is 20 N. Find the change in internal energy of the gas."
     }
    },
    {
     "p": {
      "vi": "→ Pit-tông chuyển động đều nên lực khí đẩy = lực ma sát = 20 N. Công khí thực hiện: 20 · 0,05 = 1,0 J → A = −1,0 J. ΔU = Q + A = 1,5 − 1,0 = **0,5 J**.",
      "en": "→ The piston moves at constant speed, so the gas pushes with a force equal to friction, 20 N. Work done by the gas: 20 × 0.05 = 1.0 J → A = −1.0 J. ΔU = Q + A = 1.5 − 1.0 = **0.5 J**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Người ta thực hiện công 100 J để nén khí trong xilanh, nội năng của khí tăng 10 J. Phát biểu nào đúng?",
       "en": "100 J of work is done to compress a gas, and its internal energy increases by 10 J. Which statement is correct?"
      },
      "chon": [
       {
        "vi": "Khí nhận nhiệt lượng 90 J.",
        "en": "The gas receives 90 J of heat."
       },
       {
        "vi": "Khí truyền ra môi trường nhiệt lượng 110 J.",
        "en": "The gas gives out 110 J of heat."
       },
       {
        "vi": "Khí truyền ra môi trường nhiệt lượng 90 J.",
        "en": "The gas gives out 90 J of heat."
       },
       {
        "vi": "Khí nhận nhiệt lượng 110 J.",
        "en": "The gas receives 110 J of heat."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Q = ΔU − A = 10 − 100 = −90 J → khí toả ra 90 J.",
       "en": "Q = ΔU − A = 10 − 100 = −90 J → the gas gives out 90 J."
      }
     }
    },
    {
     "p": {
      "vi": "**Bài 3 (Câu hỏi SGK tr.14):** Vật 1 kg trượt không vận tốc đầu từ đỉnh mặt phẳng nghiêng dài 21 m, góc nghiêng 30°; ở chân dốc vật có vận tốc 4,1 m/s (g = 9,8 m/s²). Tính công của lực ma sát và độ biến thiên nội năng.",
      "en": "**Problem 3 (textbook p. 14):** A 1 kg object slides from rest down a 21 m slope inclined at 30°; at the bottom its speed is 4.1 m/s (g = 9.8 m/s²). Find the work done by friction and the change in internal energy."
     }
    },
    {
     "p": {
      "vi": "→ W_t = mgℓ·sin 30° = 1 · 9,8 · 21 · 0,5 = 102,9 J; W_đ = ½·1·4,1² ≈ 8,4 J → A_ms = 8,4 − 102,9 ≈ **−94,5 J**. Cơ năng mất đi chuyển thành nội năng (của vật và mặt dốc): **ΔU ≈ 94,5 J**.",
      "en": "→ PE lost = mgℓ sin 30° = 1 × 9.8 × 21 × 0.5 = 102.9 J; KE = ½ × 1 × 4.1² ≈ 8.4 J → work of friction ≈ 8.4 − 102.9 ≈ **−94.5 J**. The lost mechanical energy becomes internal energy (of the object and the slope): **ΔU ≈ 94.5 J**."
     }
    }
   ],
   "giang": [
    [
     "In problem 2, the piston moves at constant speed, so the forces are balanced.",
     "Ở bài 2, pit-tông chuyển động đều nên các lực cân bằng."
    ],
    [
     "Work equals force times distance. Change five centimetres to metres.",
     "Công bằng lực nhân quãng đường. Đổi 5 cm ra mét."
    ],
    [
     "To find Q, change the formula: Q equals delta U minus A.",
     "Muốn tìm Q, biến đổi công thức: Q bằng delta U trừ A."
    ]
   ],
   "hoiGV": [
    [
     "Why is the force of the gas equal to the friction force?",
     "Vì sao lực khí đẩy bằng lực ma sát?",
     "Constant speed means zero net force – Newton's first law (chuyển động đều, hợp lực bằng 0)."
    ],
    [
     "What is 5 cm in metres?",
     "5 cm bằng bao nhiêu mét?",
     "0.05 m."
    ],
    [
     "In problem 3, where does the lost mechanical energy go?",
     "Ở bài 3, cơ năng mất đi đã chuyển thành gì?",
     "Into internal energy: the object and the slope get a little warmer (chuyển thành nội năng của vật và mặt dốc)."
    ]
   ],
   "lenh": [
    [
     "Solve problem 1 on your own, then check with your partner.",
     "Tự giải bài 1, rồi đối chiếu với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "constant speed",
     "/ˈkɒnstənt spiːd/",
     "chuyển động đều"
    ],
    [
     "friction force",
     "/ˈfrɪkʃn fɔːs/",
     "lực ma sát"
    ],
    [
     "horizontal",
     "/ˌhɒrɪˈzɒntl/",
     "nằm ngang"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12: câu trả lời ngắn 1, 2 và trắc nghiệm Câu 10 (đã sửa hai phương án trùng nhau). Đã tính lại: 2 000 − 1 500 = 500 J; 20 · 0,05 = 1 J, 1,5 − 1 = 0,5 J; Q = 10 − 100 = −90 J. Bài 2 nối với Vật lí 10 (A = F·d, định luật I Newton). Bài 3 là câu hỏi 2 SGK tr.14 (lời giải loigiaihay.com: A_ms = −94,5 J); đã tính lại: 102,9 − 8,405 = 94,495 J. Nếu thiếu giờ, giao bài 3 về nhà."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận dụng định luật I trong trường hợp đơn giản",
    "en": "Period 2 · Activity 2.4. Using the first law in simple cases"
   },
   "tieu": {
    "vi": "Mở rộng: động cơ nhiệt",
    "en": "Extension: heat engines"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Động cơ nhiệt có 3 bộ phận: **nguồn nóng** (T₁) cung cấp nhiệt lượng Q₁; **tác nhân** nhận nhiệt, giãn nở, sinh công A; **nguồn lạnh** (T₂ < T₁) nhận nhiệt lượng Q₂.",
       "en": "A heat engine has 3 parts: a **hot reservoir** (T₁) gives heat Q₁; the **working substance** takes heat, expands and does work A; a **cold reservoir** (T₂ < T₁) takes heat Q₂."
      },
      {
       "vi": "Bảo toàn năng lượng: **Q₁ = A + Q₂**. Hiệu suất: **H = A / Q₁** (luôn nhỏ hơn 100%).",
       "en": "Energy conservation: **Q₁ = A + Q₂**. Efficiency: **H = A / Q₁** (always less than 100%)."
      },
      {
       "vi": "Ví dụ: động cơ nhận Q₁ = 1 kJ, sinh công A = 350 J → Q₂ = 1 000 − 350 = **650 J**; H = 350/1 000 = **35%**; Q₁/Q₂ = 1 000/650 = **20/13**.",
       "en": "Example: an engine takes Q₁ = 1 kJ and does A = 350 J → Q₂ = 1 000 − 350 = **650 J**; H = 350/1 000 = **35%**; Q₁/Q₂ = 1 000/650 = **20/13**."
      }
     ]
    },
    {
     "p": {
      "vi": "Ứng dụng: động cơ đốt trong (xe máy, ô tô), máy hơi nước, tua-bin nhiệt điện.",
      "en": "Uses: internal combustion engines (motorbikes, cars), steam engines, thermal power station turbines."
     }
    }
   ],
   "giang": [
    [
     "A heat engine changes part of the heat into work.",
     "Động cơ nhiệt biến một phần nhiệt lượng thành công."
    ],
    [
     "Some heat always goes to the cold reservoir, so the efficiency is less than one hundred per cent.",
     "Luôn có một phần nhiệt truyền cho nguồn lạnh nên hiệu suất nhỏ hơn 100%."
    ]
   ],
   "hoiGV": [
    [
     "Where is the cold reservoir of a motorbike engine?",
     "Nguồn lạnh của động cơ xe máy là gì?",
     "The outside air (không khí bên ngoài)."
    ]
   ],
   "tu": [
    [
     "heat engine",
     "/hiːt ˈendʒɪn/",
     "động cơ nhiệt"
    ],
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ],
    [
     "reservoir",
     "/ˈrezəvwɑː(r)/",
     "nguồn (nóng/lạnh)"
    ]
   ],
   "meo": "Phần thêm, theo PowerPoint PPTVL 12 (mục 4 “Động cơ nhiệt – hiệu suất”). SGK tr.13 có Hoạt động “dựa vào Hình 2.6b, c trình bày sơ lược cấu tạo và hoạt động của máy hơi nước và động cơ đốt trong” → nên dùng slide này cho hoạt động đó; công thức hiệu suất H = A/Q₁ là mở rộng. Đã sửa lời giải gốc: Q₁/Q₂ = 20/13 (gốc ghi 13/20). Dùng khi lớp khá hoặc giao đọc thêm, gắn với mục tiêu AI “tối ưu hoá hiệu suất truyền nhiệt”."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận dụng định luật I trong trường hợp đơn giản",
    "en": "Period 2 · Activity 2.4. Using the first law in simple cases"
   },
   "tieu": {
    "vi": "Hoạt động AI: tính ΔU từ tập dữ liệu và kiểm chứng AI",
    "en": "AI task: calculate ΔU from a data set and check the AI"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Quá trình",
        "en": "Process"
       },
       {
        "vi": "A (kJ)",
        "en": "A (kJ)"
       },
       {
        "vi": "Q (kJ)",
        "en": "Q (kJ)"
       },
       {
        "vi": "ΔU = A + Q (kJ)",
        "en": "ΔU = A + Q (kJ)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1. Nén khí, khí toả nhiệt",
         "en": "1. Gas compressed, gives out heat"
        },
        {
         "vi": "150",
         "en": "150"
        },
        {
         "vi": "−95",
         "en": "−95"
        },
        {
         "vi": "55",
         "en": "55"
        }
       ],
       [
        {
         "vi": "2. Đun nóng và nén",
         "en": "2. Heated and compressed"
        },
        {
         "vi": "500",
         "en": "500"
        },
        {
         "vi": "250",
         "en": "250"
        },
        {
         "vi": "750",
         "en": "750"
        }
       ],
       [
        {
         "vi": "3. Đun nóng, khí giãn nở",
         "en": "3. Heated, gas expands"
        },
        {
         "vi": "−100",
         "en": "−100"
        },
        {
         "vi": "250",
         "en": "250"
        },
        {
         "vi": "150",
         "en": "150"
        }
       ],
       [
        {
         "vi": "4. Nhận nhiệt, sinh công",
         "en": "4. Takes heat, does work"
        },
        {
         "vi": "−1,5",
         "en": "−1.5"
        },
        {
         "vi": "2,0",
         "en": "2.0"
        },
        {
         "vi": "0,5",
         "en": "0.5"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Bước 1:** nhập cột A, Q vào bảng tính; cột ΔU dùng công thức `=B2+C2`, kéo xuống cho mọi dòng (máy tính làm “mô hình” tính nhanh cho cả tập dữ liệu).",
       "en": "**Step 1:** enter A and Q in a spreadsheet; in the ΔU column use `=B2+C2` and fill down (the computer is a quick “model” for the whole data set)."
      },
      {
       "vi": "**Bước 2:** hỏi một trợ lí AI cùng câu hỏi của quá trình 3. So sánh với bảng. **Chú ý:** nhiều tài liệu tiếng Anh viết **ΔU = Q − W**, trong đó W là công hệ **thực hiện** (W = −A). Nếu AI trộn hai quy ước, kết quả sẽ sai dấu!",
       "en": "**Step 2:** ask an AI assistant the question of process 3. Compare with the table. **Note:** many English sources write **ΔU = Q − W**, where W is the work **done by** the system (W = −A). If the AI mixes the two rules, the sign will be wrong!"
      },
      {
       "vi": "**Bước 3 (2.2.NC1a):** chụp bảng và nhận xét về câu trả lời của AI, gửi lên nhóm học tập của lớp để thảo luận.",
       "en": "**Step 3 (2.2.NC1a):** take a photo of your table and your comment on the AI answer, and post them in the class study group for discussion."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Put the data in a spreadsheet and use one formula for all rows.",
     "Nhập dữ liệu vào bảng tính và dùng một công thức cho mọi dòng."
    ],
    [
     "Then ask an AI assistant and compare. Be careful with the signs.",
     "Rồi hỏi trợ lí AI và so sánh. Cẩn thận với dấu."
    ],
    [
     "In English books you may see delta U equals Q minus W. W is the work done by the gas.",
     "Trong sách tiếng Anh có thể gặp delta U bằng Q trừ W. W là công do khí thực hiện."
    ]
   ],
   "hoiGV": [
    [
     "In process 3, what is W in the English formula?",
     "Ở quá trình 3, W trong công thức tiếng Anh bằng bao nhiêu?",
     "W = +100 kJ, so ΔU = 250 − 100 = 150 kJ – the same answer (cùng kết quả)."
    ],
    [
     "How can you check an AI answer?",
     "Làm sao kiểm tra câu trả lời của AI?",
     "Check the signs, recalculate, compare with the textbook (kiểm tra dấu, tính lại, đối chiếu SGK)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. One student types, one checks.",
     "Làm nhóm bốn bạn. Một bạn nhập, một bạn kiểm tra."
    ]
   ],
   "tu": [
    [
     "data set",
     "/ˈdeɪtə set/",
     "tập dữ liệu"
    ],
    [
     "AI assistant",
     "/ˌeɪ ˈaɪ əˈsɪstənt/",
     "trợ lí AI"
    ],
    [
     "check",
     "/tʃek/",
     "kiểm tra, kiểm chứng"
    ],
    [
     "sign rule",
     "/saɪn ruːl/",
     "quy ước dấu"
    ]
   ],
   "meo": "Đáp ứng NLc (khung 3439) và năng lực số 2.2.NC1a. Số liệu lấy từ các bài đã giải ở slide 16–17 (đã tính lại). Nói đúng mức: công thức bảng tính là mô hình toán học, chưa phải AI; AI (học máy) có thể học từ nhiều dữ liệu như vậy để dự báo. Không có mạng: giáo viên đọc sẵn một câu trả lời “AI” sai dấu (ví dụ ΔU = 250 + 100 = 350 kJ cho quá trình 3) để học sinh tìm lỗi."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận dụng định luật I trong trường hợp đơn giản",
    "en": "Period 2 · Activity 2.4. Using the first law in simple cases"
   },
   "tieu": {
    "vi": "Thiết kế ý tưởng: ấm đun nước thông minh tiết kiệm năng lượng",
    "en": "Design idea: a smart energy-saving kettle"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Vấn đề:** Ấm/bình giữ nhiệt bật “giữ ấm” cả ngày: nước liên tục **toả nhiệt** ra môi trường (Q < 0), bếp phải bù lại → lãng phí điện.",
      "en": "**Problem:** A kettle on “keep warm” all day keeps **giving out heat** to the surroundings (Q < 0), and the heater must replace it → electricity is wasted."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Phần",
        "en": "Part"
       },
       {
        "vi": "Ý tưởng",
        "en": "Idea"
       }
      ],
      "hang": [
       [
        {
         "vi": "Đầu vào",
         "en": "Input"
        },
        {
         "vi": "Nhiệt độ nước, nhiệt độ phòng, giờ gia đình thường dùng nước nóng.",
         "en": "Water temperature, room temperature, the times the family usually uses hot water."
        }
       ],
       [
        {
         "vi": "Mô hình AI",
         "en": "AI model"
        },
        {
         "vi": "Học thói quen sử dụng, dự báo lúc cần nước nóng; tính nhiệt lượng hao phí.",
         "en": "Learns the habits, predicts when hot water is needed; estimates the heat lost."
        }
       ],
       [
        {
         "vi": "Đầu ra",
         "en": "Output"
        },
        {
         "vi": "Chỉ đun ngay trước giờ dùng, tắt giữ ấm khi không cần; báo số điện tiết kiệm được.",
         "en": "Heats just before it is needed, turns off “keep warm” when not needed; shows the energy saved."
        }
       ],
       [
        {
         "vi": "Con người",
         "en": "People"
        },
        {
         "vi": "Luôn bật/tắt thủ công được; dữ liệu thói quen giữ trong gia đình (quyền riêng tư).",
         "en": "Can always switch it on or off by hand; the habit data stay in the family (privacy)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Nhiệm vụ nhóm:** chọn một thiết bị khác (tủ lạnh, nồi cơm điện, máy nước nóng) và đề xuất ý tưởng AI theo bảng trên.",
      "en": "**Group task:** choose another appliance (a fridge, a rice cooker, a water heater) and suggest an AI idea using the table above."
     }
    }
   ],
   "giang": [
    [
     "Many home appliances waste heat. Let's design a smart idea to save energy.",
     "Nhiều thiết bị gia dụng lãng phí nhiệt. Cùng thiết kế một ý tưởng thông minh để tiết kiệm năng lượng."
    ],
    [
     "The AI learns when the family needs hot water and heats it just in time.",
     "AI học xem khi nào gia đình cần nước nóng và đun vừa kịp lúc."
    ],
    [
     "People must stay in control, and the family's data must stay private.",
     "Con người phải luôn làm chủ, và dữ liệu của gia đình phải được giữ riêng tư."
    ]
   ],
   "hoiGV": [
    [
     "Why does keeping water warm all day waste energy?",
     "Vì sao giữ ấm nước cả ngày lại tốn năng lượng?",
     "Hot water keeps losing heat (Q < 0), so the heater must keep working (nước luôn toả nhiệt, bếp phải bù)."
    ],
    [
     "Who should decide when to switch the kettle on?",
     "Ai nên quyết định khi nào bật ấm?",
     "People; the AI only suggests and helps (con người; AI chỉ gợi ý)."
    ]
   ],
   "lenh": [
    [
     "Each group presents its idea in one minute.",
     "Mỗi nhóm trình bày ý tưởng trong một phút."
    ]
   ],
   "tu": [
    [
     "appliance",
     "/əˈplaɪəns/",
     "thiết bị (gia dụng)"
    ],
    [
     "kettle",
     "/ˈketl/",
     "ấm đun nước"
    ],
    [
     "sustainable",
     "/səˈsteɪnəbl/",
     "bền vững"
    ],
    [
     "privacy",
     "/ˈprɪvəsi/",
     "quyền riêng tư"
    ]
   ],
   "meo": "Đáp ứng NLa (tư duy lấy con người làm trung tâm) và mục tiêu tích hợp AI “tối ưu hoá hiệu suất truyền nhiệt” của Phụ lục I/III. Đây là ý tưởng thiết kế ở mức mô hình lí thuyết, không cần lập trình. Sản phẩm nhóm có thể nộp kèm bài về nhà."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhiều lựa chọn",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Nội năng của một vật là",
       "en": "1. The internal energy of an object is"
      },
      "chon": [
       {
        "vi": "tổng động năng và thế năng của vật.",
        "en": "the total kinetic and potential energy of the object."
       },
       {
        "vi": "tổng động năng và thế năng của các phân tử cấu tạo nên vật.",
        "en": "the total kinetic and potential energy of the molecules of the object."
       },
       {
        "vi": "tổng nhiệt lượng và cơ năng mà vật nhận được.",
        "en": "the total heat and mechanical energy the object receives."
       },
       {
        "vi": "nhiệt lượng mà vật nhận được trong quá trình truyền nhiệt.",
        "en": "the heat the object receives in heat transfer."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Nội năng là năng lượng của các PHÂN TỬ (động năng + thế năng tương tác).",
       "en": "Internal energy is the energy of the MOLECULES (kinetic + potential energy of interaction)."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Khi nói về nội năng, điều nào sau đây là **sai**?",
       "en": "2. Which statement about internal energy is **false**?"
      },
      "chon": [
       {
        "vi": "Nội năng phụ thuộc vào nhiệt độ và thể tích của vật.",
        "en": "Internal energy depends on temperature and volume."
       },
       {
        "vi": "Có thể đo nội năng bằng nhiệt kế.",
        "en": "We can measure internal energy with a thermometer."
       },
       {
        "vi": "Đơn vị của nội năng là jun (J).",
        "en": "The unit of internal energy is the joule (J)."
       },
       {
        "vi": "Nội năng có thể tăng lên hoặc giảm đi.",
        "en": "Internal energy can increase or decrease."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Nhiệt kế đo nhiệt độ, không đo được nội năng.",
       "en": "A thermometer measures temperature, not internal energy."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Khí thực hiện công trong quá trình nào sau đây?",
       "en": "3. In which case does the gas do work?"
      },
      "chon": [
       {
        "vi": "Nhiệt lượng khí nhận được lớn hơn độ tăng nội năng của khí.",
        "en": "The heat the gas receives is greater than the increase in its internal energy."
       },
       {
        "vi": "Nhiệt lượng khí nhận được nhỏ hơn độ tăng nội năng của khí.",
        "en": "The heat the gas receives is less than the increase in its internal energy."
       },
       {
        "vi": "Nhiệt lượng khí nhận được bằng độ tăng nội năng của khí.",
        "en": "The heat the gas receives equals the increase in its internal energy."
       },
       {
        "vi": "Khí không nhận nhiệt lượng.",
        "en": "The gas receives no heat."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A = ΔU − Q < 0 khi Q > ΔU: khí sinh công.",
       "en": "A = ΔU − Q < 0 when Q > ΔU: the gas does work."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "4. Cung cấp cho vật công 500 J nhưng vật để thất thoát ra môi trường nhiệt lượng 200 J. Nội năng của vật",
       "en": "4. An object receives 500 J of work but loses 200 J of heat to the surroundings. Its internal energy"
      },
      "chon": [
       {
        "vi": "giảm 300 J.",
        "en": "decreases by 300 J."
       },
       {
        "vi": "giảm 200 J.",
        "en": "decreases by 200 J."
       },
       {
        "vi": "tăng 200 J.",
        "en": "increases by 200 J."
       },
       {
        "vi": "tăng 300 J.",
        "en": "increases by 300 J."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "ΔU = A + Q = 500 + (−200) = 300 J > 0: tăng 300 J.",
       "en": "ΔU = A + Q = 500 + (−200) = 300 J > 0: it increases by 300 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's do some exercises. Read each question and choose the best answer.",
     "Cùng luyện tập. Đọc từng câu và chọn đáp án đúng nhất."
    ],
    [
     "Question two asks for the false statement.",
     "Câu 2 hỏi phát biểu sai."
    ]
   ],
   "hoiGV": [
    [
     "In question three, can you explain with the formula?",
     "Ở câu 3, em giải thích bằng công thức được không?",
     "A = ΔU − Q is negative when Q > ΔU (A âm khi Q > ΔU)."
    ]
   ],
   "lenh": [
    [
     "You have one minute for each question.",
     "Mỗi câu có một phút."
    ],
    [
     "Show your answer with your fingers: one for A, two for B…",
     "Giơ ngón tay chọn đáp án: một ngón là A, hai ngón là B…"
    ]
   ],
   "tu": [
    [
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ],
    [
     "lose",
     "/luːz/",
     "mất, thất thoát"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Câu 1, 2, 3 theo PowerPoint PPTVL 12 (Câu 1, Câu 5, Câu 8; câu 2 thay phương án nhiễu cuối cho rõ); câu 4 theo PowerPoint KGV (Câu 5). Đáp án đã kiểm tra lại."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trắc nghiệm đúng – sai",
    "en": "True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ ✔ Đúng hoặc ✘ Sai. Tình huống A: nén khí trong xilanh, nhiệt độ tăng 0,6 °C. Tình huống B: khí giãn đẳng áp ở 3·10⁵ Pa, thể tích tăng 7 lít. Tình huống C: thực hiện công 100 J nén khí, khí toả ra 20 J.",
      "en": "Show ✔ TRUE or ✘ FALSE. Case A: a gas is compressed in a syringe and its temperature rises by 0.6 °C. Case B: a gas expands at a constant 3×10⁵ Pa and its volume grows by 7 litres. Case C: 100 J of work compresses a gas, and it gives out 20 J of heat."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 20,
      "cau": [
       {
        "vi": "A. Nhiệt độ khí tăng phần lớn là do công của lực đẩy pit-tông thực hiện lên khí.",
        "en": "A. The temperature rise is mostly caused by the work done on the gas by the piston.",
        "dung": true,
        "giai": {
         "vi": "Đúng: khí nhận công nên nội năng tăng.",
         "en": "True: the gas receives work, so its internal energy increases."
        }
       },
       {
        "vi": "A. Độ tăng nhiệt độ không phụ thuộc vào độ giảm thể tích ΔV.",
        "en": "A. The temperature rise does not depend on the decrease in volume ΔV.",
        "dung": false,
        "giai": {
         "vi": "Sai: nén càng nhiều (ΔV lớn) thì khí nhận công càng lớn, nhiệt độ tăng càng nhiều.",
         "en": "False: the more we compress (larger ΔV), the more work the gas receives, so the temperature rises more."
        }
       },
       {
        "vi": "B. Khối khí thực hiện công 2·10³ J.",
        "en": "B. The gas does 2×10³ J of work.",
        "dung": false,
        "giai": {
         "vi": "Sai: |A| = p·ΔV = 3·10⁵ · 7·10⁻³ = 2 100 J.",
         "en": "False: |A| = p·ΔV = 3×10⁵ × 7×10⁻³ = 2 100 J."
        }
       },
       {
        "vi": "B. Nếu nội năng khí giảm 1 100 J thì khí nhận nhiệt lượng Q = 1 000 J.",
        "en": "B. If the internal energy falls by 1 100 J, the gas receives Q = 1 000 J of heat.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Q = ΔU − A = −1 100 − (−2 100) = 1 000 J.",
         "en": "True: Q = ΔU − A = −1 100 − (−2 100) = 1 000 J."
        }
       },
       {
        "vi": "B. Nếu nội năng khí tăng 1 100 J thì Q = 3 200 J.",
        "en": "B. If the internal energy rises by 1 100 J, then Q = 3 200 J.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Q = 1 100 + 2 100 = 3 200 J.",
         "en": "True: Q = 1 100 + 2 100 = 3 200 J."
        }
       },
       {
        "vi": "C. Khí nhận công nên A < 0, A = −100 J.",
        "en": "C. The gas receives work, so A < 0, A = −100 J.",
        "dung": false,
        "giai": {
         "vi": "Sai: khí nhận công thì A > 0, A = 100 J.",
         "en": "False: work received means A > 0, A = 100 J."
        }
       },
       {
        "vi": "C. Khí toả nhiệt nên Q = −20 J.",
        "en": "C. The gas gives out heat, so Q = −20 J.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "C. Độ biến thiên nội năng của khí là −80 J.",
        "en": "C. The change in internal energy of the gas is −80 J.",
        "dung": false,
        "giai": {
         "vi": "Sai: ΔU = 100 − 20 = 80 J (tăng).",
         "en": "False: ΔU = 100 − 20 = 80 J (an increase)."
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
     "Students give the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds.",
     "Các em có hai mươi giây."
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
     "litre",
     "/ˈliːtə(r)/",
     "lít"
    ]
   ],
   "meo": "Tình huống A, B theo PowerPoint KGV (trắc nghiệm đúng – sai câu 1, câu 2); tình huống C theo PowerPoint PPTVL 12 (đúng – sai câu 1). Đáp án đã tính lại. Tình huống B cần |A| = p·ΔV (áp suất không đổi; suy từ F = p·S và A = F·d) – SGK Bài 2 không nêu công thức này, giáo viên gợi ý trước khi chơi; đổi 7 lít = 7·10⁻³ m³."
  },
  {
   "phut": 8,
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
         "vi": "Thế năng tương tác phân tử phụ thuộc vào yếu tố nào?",
         "en": "What does the potential energy of interaction depend on?"
        },
        "chon": [
         "Tốc độ của phân tử / the speed of molecules",
         "Nhiệt độ của vật / the temperature",
         "Số lượng phân tử / the number of molecules",
         "Khoảng cách giữa các phân tử / the distance between molecules"
        ],
        "dung": 3,
        "dap": {
         "vi": "Khoảng cách giữa các phân tử.",
         "en": "The distance between molecules."
        }
       },
       {
        "cau": {
         "vi": "Phát biểu nào về nhiệt lượng là **không đúng**?",
         "en": "Which statement about heat is **not correct**?"
        },
        "chon": [
         "Nhiệt lượng là số đo độ biến thiên nội năng trong truyền nhiệt / heat measures the change in internal energy in heat transfer",
         "Vật lúc nào cũng có nội năng nên lúc nào cũng có nhiệt lượng / an object always has internal energy, so it always has heat",
         "Đơn vị nhiệt lượng cũng là đơn vị nội năng / heat and internal energy have the same unit",
         "Nhiệt lượng không phải là nội năng / heat is not internal energy"
        ],
        "dung": 1,
        "dap": {
         "vi": "Nhiệt lượng chỉ có trong quá trình truyền nhiệt; vật “có nội năng”, không “có nhiệt lượng”.",
         "en": "Heat exists only during heat transfer; an object “has internal energy”, not “has heat”."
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
         "vi": "Có thể làm thay đổi nội năng của vật bằng những cách nào?",
         "en": "How can we change the internal energy of an object?"
        },
        "chon": [
         "Thực hiện công và nhận nhiệt lượng / doing work and receiving heat",
         "Thực hiện công và truyền nhiệt / doing work and heat transfer",
         "Nhận công và nhận nhiệt lượng / receiving work and receiving heat",
         "Chỉ bằng đun nóng / only by heating"
        ],
        "dung": 1,
        "dap": {
         "vi": "Thực hiện công và truyền nhiệt.",
         "en": "Doing work and heat transfer."
        }
       },
       {
        "cau": {
         "vi": "Trường hợp nào làm biến đổi nội năng **không** do thực hiện công?",
         "en": "Which change of internal energy is **not** caused by doing work?"
        },
        "chon": [
         "Đun nóng nước trên bếp / heating water on a stove",
         "Viên bi thép rơi xuống đất mềm / a steel ball falls onto soft ground",
         "Cọ xát hai vật / rubbing two objects together",
         "Nén khí trong xilanh / compressing gas in a syringe"
        ],
        "dung": 0,
        "dap": {
         "vi": "Đun nước là truyền nhiệt.",
         "en": "Heating water is heat transfer."
        }
       },
       {
        "cau": {
         "vi": "Một lượng khí nhận nhiệt lượng 50 J và nhận công 30 J. Nội năng tăng bao nhiêu?",
         "en": "A gas receives 50 J of heat and 30 J of work. By how much does its internal energy increase?"
        },
        "chon": [
         "50 J",
         "30 J",
         "80 J",
         "−20 J"
        ],
        "dung": 2,
        "dap": {
         "vi": "ΔU = 30 + 50 = 80 J.",
         "en": "ΔU = 30 + 50 = 80 J."
        }
       },
       {
        "cau": {
         "vi": "Một lượng khí bị nén nhận công 105 kJ và toả nhiệt lượng 75 kJ. ΔU = ?",
         "en": "A gas is compressed with 105 kJ of work and gives out 75 kJ of heat. ΔU = ?"
        },
        "chon": [
         "30 kJ",
         "180 kJ",
         "−30 kJ",
         "105 kJ"
        ],
        "dung": 0,
        "dap": {
         "vi": "ΔU = 105 − 75 = 30 kJ.",
         "en": "ΔU = 105 − 75 = 30 kJ."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Độ biến thiên nội năng bằng tổng công và nhiệt lượng mà hệ nhận được.”",
         "en": "Read aloud in English: the first law of thermodynamics."
        },
        "dap": {
         "vi": "“The change in internal energy equals the sum of the work and the heat that the system receives.”",
         "en": "“The change in internal energy equals the sum of the work and the heat that the system receives.”"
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
     "Any box, e.g. “Box three, please.” (bất kì hộp nào, nói bằng tiếng Anh)."
    ],
    [
     "Can you explain your answer?",
     "Em giải thích được không?",
     "Write A and Q with signs, then use ΔU = A + Q (viết A, Q kèm dấu rồi dùng ΔU = A + Q)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss with your team.",
     "Các em có mười giây để bàn với đội."
    ],
    [
     "Who will answer for your team?",
     "Ai trả lời thay cho đội?"
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstri bɒks/",
     "hộp quà bí mật"
    ],
    [
     "steel",
     "/stiːl/",
     "thép"
    ]
   ],
   "meo": "Theo PowerPoint KGV, 7 câu trắc nghiệm (Câu 1, 2, 3, 4, 6, 7) và một câu đọc to định luật bằng tiếng Anh. Đáp án đã kiểm tra lại (Câu 6: 80 J; Câu 7: 30 kJ)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: búa đập miếng sắt",
    "en": "Application: hammering a piece of iron"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Vận dụng:** Hãy tìm hiểu và giải thích vì sao miếng sắt trên đe có thể nóng lên khi bị đập bằng búa nhiều lần.",
      "en": "**Application:** Find out and explain why a piece of iron on an anvil gets hot when it is hit with a hammer many times."
     }
    },
    {
     "ds": [
      {
       "vi": "Búa thực hiện công lên miếng sắt → miếng sắt biến dạng, các phân tử bị thay đổi vị trí, va chạm mạnh hơn.",
       "en": "The hammer does work on the iron → the iron is deformed; its molecules change position and collide harder."
      },
      {
       "vi": "Động năng và thế năng tương tác của các phân tử tăng → **nội năng tăng** → miếng sắt nóng lên (cơ năng của búa chuyển hoá thành nội năng).",
       "en": "The kinetic and potential energy of the molecules increase → **internal energy increases** → the iron gets hot (the hammer's mechanical energy turns into internal energy)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Em có biết?** Nhà vật lí người Anh James Prescott Joule (1818–1889) bằng thí nghiệm đã tìm ra mối liên hệ giữa công và nhiệt, đặt nền móng cho định luật bảo toàn năng lượng và định luật I. Đơn vị năng lượng jun (J) mang tên ông.",
      "en": "**Did you know?** The English physicist James Prescott Joule (1818–1889) showed by experiments how work and heat are related. This led to the law of conservation of energy and the first law. The unit of energy, the joule (J), is named after him."
     }
    }
   ],
   "giang": [
    [
     "A blacksmith hits hot iron with a hammer. The iron gets even hotter.",
     "Thợ rèn đập miếng sắt bằng búa. Miếng sắt càng nóng hơn."
    ],
    [
     "The hammer does work on the iron, so the internal energy of the iron increases.",
     "Búa thực hiện công lên miếng sắt nên nội năng miếng sắt tăng."
    ]
   ],
   "hoiGV": [
    [
     "Is this doing work or heat transfer?",
     "Đây là thực hiện công hay truyền nhiệt?",
     "Doing work (thực hiện công)."
    ],
    [
     "Does the hammer also get warm? Why?",
     "Búa có nóng lên không? Vì sao?",
     "Yes, a little: it also receives work at each hit and gets heat from the hot iron (có, búa cũng nhận công khi va chạm và nhận nhiệt từ miếng sắt)."
    ],
    [
     "Textbook question (p. 14): how does the internal energy change when ice melts, and when water vapour condenses, at constant temperature?",
     "Câu hỏi SGK (tr.14): nội năng thay đổi thế nào khi nước đá tan, khi hơi nước ngưng tụ ở nhiệt độ không đổi?",
     "Melting: U increases (the ice takes in heat, potential energy of interaction rises). Condensing: U decreases (the vapour gives out heat) (nóng chảy: U tăng; ngưng tụ: U giảm)."
    ]
   ],
   "lenh": [
    [
     "Explain it to your partner in English, if you can.",
     "Giải thích cho bạn bên cạnh bằng tiếng Anh nếu được."
    ]
   ],
   "tu": [
    [
     "hammer",
     "/ˈhæmə(r)/",
     "búa"
    ],
    [
     "anvil",
     "/ˈænvɪl/",
     "cái đe"
    ],
    [
     "iron",
     "/ˈaɪən/",
     "sắt"
    ],
    [
     "blacksmith",
     "/ˈblæksmɪθ/",
     "thợ rèn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, slide “Vận dụng” (búa đập miếng sắt – ví dụ của PowerPoint, không phải câu SGK); câu hỏi GV thứ 3 là câu hỏi 1 SGK tr.14 (nối với Bài 1) và PowerPoint PPTVL 12 (slide mở đầu về Joule – năm sinh, năm mất đúng: 1818–1889)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ",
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
        "internal energy",
        "nội năng"
       ],
       [
        "molecular kinetic energy",
        "động năng phân tử"
       ],
       [
        "intermolecular potential energy",
        "thế năng tương tác phân tử"
       ],
       [
        "doing work",
        "thực hiện công"
       ],
       [
        "heat transfer",
        "truyền nhiệt"
       ],
       [
        "heat",
        "nhiệt lượng"
       ],
       [
        "first law of thermodynamics",
        "định luật I nhiệt động lực học"
       ],
       [
        "compress",
        "nén"
       ],
       [
        "expand",
        "giãn nở"
       ],
       [
        "piston",
        "pit-tông"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the opposite of compress?",
     "Từ trái nghĩa với compress là gì?",
     "Expand (giãn nở)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
    [
     "Read the word aloud, please.",
     "Em đọc to từ đó nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép, nối"
    ],
    [
     "opposite",
     "/ˈɒpəzɪt/",
     "trái nghĩa, ngược lại"
    ]
   ],
   "meo": "Trò chơi củng cố theo kết cấu bài. Mỗi đội cử 1 bạn lên ghép, đội ghép nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là phần kiểm tra nhanh từ vựng cuối bài theo tài liệu Bộ GD&ĐT – 4 cặp molecular kinetic energy, intermolecular potential energy, heat, first law of thermodynamics ghi đúng từ khoá và nghĩa của bảng từ vựng Lesson 12.2 (slide 4) (trước ghi “kinetic energy of molecules”, “potential energy of interaction”, “heat (amount of heat)”)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nội năng U của một hệ là tổng động năng và thế năng tương tác của các phân tử cấu tạo nên hệ; đơn vị J; phụ thuộc nhiệt độ và thể tích.",
       "en": "The internal energy U of a system is the total kinetic and potential energy of interaction of its molecules; unit J; it depends on temperature and volume."
      },
      {
       "vi": "Hai cách làm biến đổi nội năng: thực hiện công (có chuyển hoá năng lượng) và truyền nhiệt (truyền nội năng; số đo là nhiệt lượng Q).",
       "en": "Two ways to change internal energy: doing work (energy is converted) and heat transfer (internal energy is transferred; it is measured by the heat Q)."
      },
      {
       "vi": "Định luật I: ΔU = A + Q. Nhận công A > 0, sinh công A < 0; nhận nhiệt Q > 0, toả nhiệt Q < 0.",
       "en": "The first law: ΔU = A + Q. Work received A > 0, work done A < 0; heat received Q > 0, heat given out Q < 0."
      },
      {
       "vi": "Định luật I là định luật bảo toàn năng lượng áp dụng cho các quá trình nhiệt.",
       "en": "The first law is the law of conservation of energy applied to thermal processes."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại câu hỏi khởi động: năng lượng lưỡi dao nhận thêm làm tăng năng lượng các phân tử của dao, tức là tăng nội năng – bằng thực hiện công (mài) hoặc truyền nhiệt (nước nóng).",
      "en": "Back to the warm-up: the extra energy of the blade increases the energy of its molecules, that is its internal energy – by doing work (sharpening) or by heat transfer (hot water)."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Internal energy is the energy of all the molecules.",
     "Cùng tổng kết. Nội năng là năng lượng của tất cả các phân tử."
    ],
    [
     "We change it by doing work or by heat transfer.",
     "Ta làm thay đổi nó bằng thực hiện công hoặc truyền nhiệt."
    ],
    [
     "The first law: delta U equals A plus Q.",
     "Định luật I: delta U bằng A cộng Q."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between internal energy and heat?",
     "Nội năng và nhiệt lượng khác nhau thế nào?",
     "An object has internal energy; heat is the energy transferred (vật có nội năng; nhiệt lượng là phần năng lượng truyền đi)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "key point",
     "/kiː pɔɪnt/",
     "ý chính"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Tổng kết” (sơ đồ nội năng – định luật I). Gọi lại câu trả lời của các nhóm ở slide khởi động để so sánh."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ôn tập kiến thức đã học; làm bài tập trong sách bài tập và đề luyện tập Bài 2 trên trang.",
       "en": "Review the lesson; do the exercises in the workbook and the Lesson 2 practice test on the website."
      },
      {
       "vi": "**Sản phẩm số (1.3.NC1a, 2.2.NC1a):** hoàn thiện bảng tính dữ liệu thí nghiệm của nhóm (3 lần đo, Δt trung bình, nhận xét trục trặc nếu có) và bảng tính ΔU; gửi lên thư mục/nhóm chung của lớp.",
       "en": "**Digital product (1.3.NC1a, 2.2.NC1a):** finish your group's spreadsheet of experimental data (3 trials, mean Δt, notes on any problems) and the ΔU table; upload them to the class folder or group."
      },
      {
       "vi": "**Ý tưởng AI (NLa):** hoàn thiện bảng thiết kế cho một thiết bị gia dụng tiết kiệm năng lượng (đầu vào – mô hình – đầu ra – vai trò con người). Nếu dùng AI để tìm ý tưởng, ghi rõ AI đã giúp phần nào.",
       "en": "**AI idea (NLa):** finish the design table for an energy-saving appliance (input – model – output – the role of people). If you use AI for ideas, say what it helped with."
      },
      {
       "vi": "Chuẩn bị Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế.",
       "en": "Prepare Lesson 3. Temperature. Temperature scales – thermometers."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your spreadsheet and your AI design idea.",
     "Bài về nhà: hoàn thiện bảng tính và ý tưởng thiết kế AI."
    ],
    [
     "Next time we study temperature scales and thermometers.",
     "Buổi sau học thang nhiệt độ và nhiệt kế."
    ]
   ],
   "hoiGV": [
    [
     "When must you send your spreadsheet?",
     "Khi nào phải nộp bảng tính?",
     "Before the next lesson (trước buổi học sau)."
    ]
   ],
   "lenh": [
    [
     "Upload your file before the next lesson.",
     "Nộp tệp trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "upload",
     "/ˌʌpˈləʊd/",
     "tải lên"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (ôn tập, bài tập SBT, chuẩn bị bài sau). Sản phẩm số đáp ứng 1.3.NC1a, 2.2.NC1a; ý tưởng AI đáp ứng NLa (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 3. Nhiệt độ. Thang nhiệt độ – nhiệt kế.",
      "en": "See you in Lesson 3. Temperature. Temperature scales – thermometers."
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
