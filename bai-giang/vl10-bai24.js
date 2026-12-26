/* Bài giảng song ngữ – Vật lí 10 – Bài 24. Công suất
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 24. Công suất.pptx" (Google Drive, khoảng 98 MB) – công cụ đọc trả về
     NỘI DUNG RỖNG (2 lần) → CHƯA ĐỐI CHIẾU ĐƯỢC POWERPOINT.
     Thay vào đó đã đọc kế hoạch bài dạy của thầy trên Drive: "Bài 24. Công suất.docx" (khởi động, phiếu học tập hai công
     nhân kéo xô vữa, câu hỏi trái tim 3 W, công thức 24.1–24.3, câu hỏi líp xe đạp, hộp số, thang máy, ô tô lên dốc,
     hoạt động “Ai có công suất lớn nhất”, bài tập rơ moóc). Tiến trình và bài tập lấy theo tệp này + SGK Vật lí 10.
     Công thức và số liệu trong ảnh bị mất → dựng lại, mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 23;
     năng lực số 1.3.NC1a, 3.1.NC1b, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLa.
   - Trang bài học bai/vl10-b24-cong-suat.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: vl10-bai24/so-sanh-hai-may.svg, vl10-bai24/xe-chay-deu.svg (chép từ ../bai/hinh/vl10-b24-*.svg, đã chuyển
   chữ sang song ngữ, sửa vị trí nhãn); hình tự vẽ vl10-bai24/hop-so.svg (sơ đồ minh hoạ hộp số, số liệu minh hoạ).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: công suất viết P (SGK dùng chữ P viết hoa kiểu khác); trọng lượng trong bài này viết mg để khỏi nhầm.
   Thầy/cô nên kiểm tra lại:
   - Bảng hai công nhân (slide 6): số liệu suy ra từ lời giải trong kế hoạch bài dạy (20 kg, 10 m, 10 s; 21 kg, 11 m, 20 s).
   - Câu trái tim (slide 8): kế hoạch bài dạy ghi “22 075,2 s = 6 132 h = 255,5 ngày” – sai; đúng là 22 075,2 s ≈ 6,13 h.
   - Câu ô tô lên dốc (slide 13): mất góc dốc → dựng lại α = 2,3° (khớp kết quả 734,38 N và 11 015,7 W của kế hoạch bài dạy).
   - Bảng đo leo cầu thang (slide 16) là SỐ LIỆU MINH HOẠ; tên Hà, Lan lấy theo phiếu học tập của kế hoạch bài dạy.
   - Slide hiệu suất (13) do người soạn thêm theo Phụ lục I (học kĩ ở Bài 26).
   Rà soát 13/12/2026: tính lại toàn bộ đáp số (đúng); sửa tiếng Anh (“size of the forces” → “magnitudes”, câu hỏi lực kéo
   so với lực cản); chép hai hình dùng chung về vl10-bai24/ và chuyển sang song ngữ, sửa đầu mũi tên hop-so.svg; thêm slide 9
   “Góc thí nghiệm” (PhET Energy Forms and Changes + video Beat Physics đo công suất leo cầu thang); đánh lại số slide;
   thêm khbd (8 hoạt động).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (22'), HĐ2.2. (16'), HĐ2.3. (17'), HĐ3. (17'), HĐ4. (11'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai24",
 "tomTat": "../#/bai/bai-24-cong-suat",
 "tieuDe": {
  "vi": "Bài 24. Công suất",
  "en": "Lesson 24. Power"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 23 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Phiếu học tập số 1 – hai công nhân kéo xô vữa (in theo slide 6); phiếu bài tập luyện tập (slide 15).",
     "en": "Worksheet 1 – two workers lifting buckets (printed from slide 6); a practice worksheet (slide 15)."
    },
    {
     "vi": "Dụng cụ cho hoạt động “Ai có công suất lớn nhất?”: thước dây, đồng hồ bấm giây (điện thoại), cân điện tử; một xe đạp thể thao hoặc hình ảnh líp nhiều tầng.",
     "en": "For “Who is the most powerful?”: a tape measure, a stopwatch (phone), bathroom scales; a sports bike or a picture of its gears."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay (để chế độ độ D).",
     "en": "Physics 10 textbook, notebook, calculator (in degree mode)."
    },
    {
     "vi": "Đọc trước Bài 24; mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Sheets) để xử lí số liệu, lập bảng điện năng và sơ đồ tư duy số.",
     "en": "Read Lesson 24; one phone or computer with a spreadsheet (Excel/Google Sheets) per group for the data, the energy table and the digital mind map."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương “The Water Rocket Challenge” (Project 2 của tài liệu, chương Năng lượng – Công – Công suất). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project “The Water Rocket Challenge” (Project 2 in the guide, chapter Energy – Work – Power). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 17, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "power",
     "am": "/ˈpaʊə(r)/",
     "nghia": "công suất",
     "cau": "Power is the quantity that characterises the rate of doing work: P = A/t."
    },
    {
     "tu": "watt (W)",
     "am": "/wɒt/",
     "nghia": "oát (đơn vị công suất)",
     "cau": "One watt of power is expended when one joule of work is done in one second."
    },
    {
     "tu": "kilowatt (kW)",
     "am": "/ˈkɪləwɒt/",
     "nghia": "ki-lô-oát",
     "cau": "A crane rated at 10 kilowatts can do 10 000 joules of work every second."
    },
    {
     "tu": "average power",
     "am": "/ˈævərɪdʒ ˈpaʊə(r)/",
     "nghia": "công suất trung bình",
     "cau": "Average power is calculated as the work done divided by the time taken: P = A/t = F·s/t = F·v."
    },
    {
     "tu": "instantaneous power",
     "am": "/ˌɪnstənˈteɪniəs ˈpaʊə(r)/",
     "nghia": "công suất tức thời",
     "cau": "The instantaneous power of a constant force equals the product of the force and the instantaneous velocity: Pₜ = F·vₜ."
    },
    {
     "tu": "instantaneous velocity",
     "am": "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
     "nghia": "vận tốc tức thời",
     "cau": "In the formula for instantaneous power, vₜ stands for the instantaneous velocity of the object at time t."
    },
    {
     "tu": "rate",
     "am": "/reɪt/",
     "nghia": "tốc độ (thực hiện công)",
     "cau": "Power describes the rate at which a force does work, not simply the total amount of work done."
    },
    {
     "tu": "to develop / to deliver (power)",
     "am": "/dɪˈveləp/ · /dɪˈlɪvə(r)/",
     "nghia": "sinh ra / phát ra (công suất)",
     "cau": "An engine that develops twice the power of another can do twice the work in the same time."
    },
    {
     "tu": "engine",
     "am": "/ˈendʒɪn/",
     "nghia": "động cơ",
     "cau": "A more powerful engine can bring a car up to a given speed in less time than a less powerful engine."
    },
    {
     "tu": "horsepower (hp)",
     "am": "/ˈhɔːspaʊə(r)/",
     "nghia": "mã lực",
     "cau": "Engines are sometimes rated in horsepower instead of kilowatts; 1 horsepower is about 746 watts."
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
       "Power is the rate of doing work.",
       "Power equals the work done divided by the time taken."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The power of the motor is … watts.",
       "P equals F times v, so P equals … kilowatts."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "Machine A is more powerful than machine B because it does the same work in a shorter time.",
       "Crane B develops twice the power of crane A."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng công thức",
       "en": "Explaining with a formula"
      },
      "mau": [
       "At the same power, a larger force means a lower speed, so the driver uses a low gear uphill."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày Phiếu học tập 1, giải thích hộp số bằng P = F·v, nêu ai có công suất lớn nhất trong hoạt động cầu thang, chỉ ra lỗi kW – kWh trong câu trả lời của AI và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they present Worksheet 1, explain gearboxes with P = F·v, say who is the most powerful in the stairs activity, point out the kW–kWh error in the AI answer and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Công suất P = A/t, đơn vị W (1 W = 1 J/s), kW, HP; công suất trung bình và tức thời P = F·v; hộp số; hiệu suất H = P_ci/P_tp; kWh là đơn vị công.",
     "en": "Power P = A/t, units W (1 W = 1 J/s), kW, hp; average and instantaneous power P = F·v; gearboxes; efficiency H = P_ci/P_tp; the kWh is a unit of work."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa công suất, nêu kết quả có đơn vị, so sánh hai máy, giải thích tác dụng của hộp số.",
     "en": "Use the key words and the sentence frames in b) to define power, give results with units, compare two machines and explain what a gearbox does."
    },
    "cognition": {
     "vi": "Phân biệt công (“bao nhiêu”) và công suất (“nhanh hay chậm”); suy ra P = F·v; đo, tính và so sánh công suất; phát hiện lỗi nhầm kW với kWh.",
     "en": "Tell work (“how much”) from power (“how fast”); derive P = F·v; measure, calculate and compare power; spot the confusion between kW and kWh."
    },
    "culture": {
     "vi": "Chọn thiết bị có công suất phù hợp, hiệu suất cao để tiết kiệm điện; AI điều chỉnh công suất trong điều hoà, lưới điện thông minh.",
     "en": "Choosing devices with a suitable power rating and high efficiency to save electricity; AI that adjusts power in air conditioners and smart grids."
    }
   },
   "phieu": {
    "tomTat": [
     "Power is the quantity that characterises the rate of doing work. Power equals the work done per second: P = A/t. Its SI unit is the watt (W); 1 W = 1 J/s.",
     "Relationship between power, force and velocity: P = A/t = F·s/t = F·v (average power when v is the average speed).",
     "Instantaneous power: Pₜ = F·vₜ, where vₜ is the instantaneous velocity of the object.",
     "Other units: 1 kW = 1 000 W; 1 hp ≈ 746 W. The kilowatt hour (kWh) is a unit of work (energy), not of power."
    ],
    "viDu": {
     "de": "A ball of mass 1 kg falls freely from rest. Ignoring air resistance and taking g = 9.8 m/s², calculate the instantaneous power developed by gravity at the moment t = 2 s (the ball has not yet reached the ground).",
     "buoc": [
      "Step 1 – Identify the known values: m = 1 kg, initial velocity v₀ = 0, t = 2 s, g = 9.8 m/s².",
      "Step 2 – Write the formulas: vₜ = g·t; the force is gravity F = mg, so Pₜ = F·vₜ = mg·vₜ.",
      "Step 3 – Substitute and conclude: vₜ = 9.8 × 2 = 19.6 m/s; Pₜ = 1 × 9.8 × 19.6 ≈ 192 W. At t = 2 s, gravity develops a power of about 192 W."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The SI unit of power is the:",
      "chon": [
       "joule",
       "newton",
       "watt",
       "newton metre"
      ],
      "dung": 2,
      "dap": "C. The watt (W); 1 W = 1 J/s."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Power is the ______ of doing work. Its SI unit is the ______, and 1 W = 1 ______ per second.",
      "dap": "rate; watt; joule."
     },
     {
      "loai": "ghep",
      "de": "Match each quantity or formula with its correct description.",
      "cap": [
       [
        "P = A/t",
        "definition of average power"
       ],
       [
        "P = F·v",
        "power in terms of force and velocity"
       ],
       [
        "Pₜ = F·vₜ",
        "instantaneous power"
       ],
       [
        "1 watt",
        "power when 1 joule of work is done in 1 second"
       ]
      ],
      "dap": "P = A/t – definition of average power; P = F·v – power in terms of force and velocity; Pₜ = F·vₜ – instantaneous power; 1 watt – 1 J of work done in 1 s."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement is true or false.",
      "y": [
       {
        "en": "1 kW = 1 000 W.",
        "dung": true
       },
       {
        "en": "The kilowatt hour (kWh) is a unit of power.",
        "dung": false
       },
       {
        "en": "1 horsepower is about 746 watts.",
        "dung": true
       },
       {
        "en": "An engine that develops twice the power of another can do twice the work in the same time.",
        "dung": true
       }
      ],
      "dap": "a True. b False: 1 kWh = 1 000 W × 3 600 s = 3.6 × 10⁶ J is a unit of work (energy). c True. d True: A = P·t, so at the same t, doubling P doubles A."
     },
     {
      "loai": "tinh",
      "de": "An elevator motor lifts a total load (cabin and passengers) of weight 8 000 N through a height of 15 m in 12 s, moving at constant velocity. Calculate the average power developed by the motor.",
      "dap": "At constant velocity the motor's force equals the weight: A = F·s = 8 000 × 15 = 120 000 J; P = A/t = 120 000/12 = 10 000 W = 10 kW. (Or v = 15/12 = 1.25 m/s, P = F·v = 8 000 × 1.25 = 10 000 W.)"
     },
     {
      "loai": "giaiThich",
      "de": "Crane A lifts a load of mass m to a height h in a time t. Crane B lifts the SAME load to a height 2h in the SAME time t. Compare the work done and the power developed by the two cranes. Which crane develops the greater power, and why?",
      "dap": "A_A = mgh and A_B = mg·2h = 2A_A. Both take the same time, so P_B = A_B/t = 2P_A. Crane B develops twice the power because it does twice the work in the same time."
     },
     {
      "loai": "tinh",
      "de": "An object of mass 2 kg moves in a straight line under a constant force of 15 N, starting from rest. Its velocity is: t = 0 s, v = 0; t = 2 s, v = 15 m/s; t = 4 s, v = 30 m/s. Read the velocity at t = 4 s, then calculate the instantaneous power developed by the force at that moment.",
      "dap": "At t = 4 s, v = 30 m/s (check: a = F/m = 15/2 = 7.5 m/s², v = 7.5 × 4 = 30 m/s). Pₜ = F·vₜ = 15 × 30 = 450 W."
     },
     {
      "loai": "tinh",
      "de": "An object of mass 1 kg moves on a horizontal surface under a constant horizontal force F. The coefficient of friction between the surface and the object is μ = 0.5. Starting from rest, after 6 s the object reaches a velocity of 3 m/s. Taking g = 10 m/s², calculate the instantaneous power of the force F at t = 5 s.",
      "dap": "a = (3 − 0)/6 = 0.5 m/s². Friction F_ms = μmg = 0.5 × 1 × 10 = 5 N. Newton's second law: F − F_ms = ma, so F = 1 × 0.5 + 5 = 5.5 N. At t = 5 s: v = a·t = 0.5 × 5 = 2.5 m/s. Pₜ = F·vₜ = 5.5 × 2.5 ≈ 13.8 W."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 17, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã chỉnh: câu 5 của tài liệu (đồ thị v – t, hình bị mất) viết lại bằng bảng số liệu khớp với F = 15 N, m = 2 kg (v = 30 m/s ở t = 4 s, P = 450 W); thêm câu điền khuyết và đúng/sai; mọi đáp số đã tính lại (192 W; 10 kW; 450 W; 13,75 W)."
   },
   "docCongThuc": [
    [
     "P = A/t",
     "P equals A over t",
     "Power equals the work done divided by the time taken."
    ],
    [
     "1 W = 1 J/s",
     "one watt equals one joule per second",
     "The SI unit of power."
    ],
    [
     "P = F·v",
     "P equals F v",
     "Power equals force times velocity."
    ],
    [
     "1 hp ≈ 746 W",
     "one horsepower is approximately equal to seven hundred and forty-six watts",
     "Horsepower is an older unit of power, still used for engines."
    ],
    [
     "1 kWh = 3.6 × 10⁶ J",
     "one kilowatt hour equals three point six times ten to the six joules",
     "The kilowatt hour is a unit of work (energy), not of power."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định nghĩa công suất, viết P = A/t, nêu đơn vị W; phân biệt kW với kWh.",
      "en": "States the definition of power, writes P = A/t and gives the unit W; tells kW from kWh."
     },
     {
      "vi": "Suy ra và vận dụng P = F·v, giải thích tác dụng của hộp số.",
      "en": "Derives and uses P = F·v and explains what a gearbox does."
     },
     {
      "vi": "Đo, tính và so sánh được công suất khi lên cầu thang; tính điện năng tiêu thụ từ công suất định mức.",
      "en": "Measures, calculates and compares power on the stairs; calculates energy use from a power rating."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: power, watt, average power, instantaneous power, horsepower.",
      "en": "Uses the key words correctly: power, watt, average power, instantaneous power, horsepower."
     },
     {
      "vi": "Đọc đúng “P equals A over t”, “one watt equals one joule per second”; so sánh hai máy theo mẫu câu.",
      "en": "Says “P equals A over t” and “one watt equals one joule per second” correctly; compares two machines using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức tính công suất và đơn vị của công suất (đọc bằng tiếng Anh).",
      "en": "Write the formula for power and its unit, and say them in English."
     },
     {
      "vi": "Một động cơ nâng vật 500 N lên cao 6 m trong 10 s. Tính công suất của động cơ.",
      "en": "A motor lifts a 500 N load 6 m in 10 s. Calculate the power of the motor."
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “power”.",
      "en": "Write one English sentence with the word “power”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Ai thực hiện công nhanh hơn? (7 phút)",
     "en": "Activity 1. Warm-up: who does work faster? (7 min)"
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
     "vi": "Nắm mục tiêu bài; nhận ra máy cơ đơn giản, động cơ không cho lợi về công nhưng giúp làm việc nhanh hơn; nảy sinh nhu cầu so sánh “tốc độ sinh công”. Nêu được công suất là đại lượng đặc trưng cho tốc độ sinh công; viết được P = A/t; biết đơn vị W, kW, MW, HP; phân biệt kWh (đơn vị công) với kW (đơn vị công suất); vận dụng A = P·t.",
     "en": "Know the objectives; see that machines do not save work but can do it faster; feel the need to compare how fast work is done. State that power is the rate of doing work; write P = A/t; know the units W, kW, MW, HP; tell kWh (energy) from kW (power); use A = P·t."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số 1.3.NC1a, 3.1.NC1b, 5.2.NC1b và AI (NLa, NLc); câu hỏi khởi động về động cơ điện, ròng rọc; câu trắc nghiệm “làm thế nào biết ai thực hiện công nhanh hơn”. Phiếu học tập 1 (hai công nhân: 200 J/s và 115,5 J/s); định nghĩa, công thức, đơn vị; so sánh hai máy (500 W, 400 W); câu hỏi trái tim 3 W và ô tô tải 3·10⁵ W; mô phỏng PhET và video đo công suất leo cầu thang (slide thêm).",
     "en": "Objectives, digital skills and AI; the warm-up question about motors and pulleys; the quiz “how do we know who works faster?”. Worksheet 1 (two workers: 200 J/s and 115.5 J/s); definition, formula, units; two machines (500 W, 400 W); the heart (3 W) and the truck (3 × 10⁵ W); the PhET simulation and the staircase power video (extra slide)."
    },
    "sanPham": {
     "vi": "Câu trả lời: máy giúp đổi hướng lực, giảm lực, tiết kiệm thời gian; muốn so sánh thì xét công thực hiện trong cùng 1 s. Phiếu 1 điền đúng: công nhân 1 thực hiện công nhanh hơn; định nghĩa và công thức P = A/t; lời giải câu trái tim: 259 200 J/ngày; 6 622 560 000 J; 22 075,2 s ≈ 6,1 giờ.",
     "en": "Answers: machines change the direction of a force, reduce the force and save time; compare the work done in the same 1 s. Worksheet 1: worker 1 works faster; the definition and P = A/t; the heart: 259 200 J a day; 6 622 560 000 J; 22 075.2 s ≈ 6.1 hours."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu mục tiêu và năng lực số – AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); nêu câu hỏi “vì sao vẫn dùng động cơ, ròng rọc dù không lợi về công?” và câu trắc nghiệm (slide 5). GV giao Phiếu học tập 1 theo nhóm 4 trong 4 phút (slide 6); hướng dẫn học sinh đọc SGK rút ra định nghĩa, công thức, đơn vị (slide 7); giao câu hỏi trái tim (slide 8); nếu có mạng, giao dự đoán rồi chạy mô phỏng, chiếu video (slide 9).",
      "en": "T greets the class and introduces the objectives, digital skills and AI (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T asks “Why do we still use motors and pulleys if they do not save work?” and gives the multiple-choice question (slide 5). T gives Worksheet 1 to groups of four for 4 minutes (slide 6); T guides Ss to read the textbook and work out the definition, formula and unit (slide 7); T gives the heart question (slide 8); with Internet, T asks Ss to predict, then runs the simulation and shows the video (slide 9).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 24: power.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 24: Công suất."
       ],
       [
        "First, I will hand out a vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, thầy/cô phát bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "A pulley does not save work. So why do we use it?",
        "Ròng rọc không cho lợi về công. Vậy tại sao ta vẫn dùng nó?"
       ],
       [
        "Work in groups of four. Which worker does work faster?",
        "Làm việc nhóm bốn. Công nhân nào thực hiện công nhanh hơn?"
       ],
       [
        "Read the textbook and find the definition and the unit of power.",
        "Đọc SGK và tìm định nghĩa, đơn vị của công suất."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; suy nghĩ cá nhân 1 phút, trao đổi cặp; chọn đáp án trắc nghiệm. Nhóm tính công và công trong 1 s; cá nhân dùng máy tính cầm tay giải câu trái tim; quan sát đèn sáng hơn khi tăng lưu lượng nước và cách đo m, h, t trong video.",
      "en": "Ss read the vocabulary list and repeat the words after T; they think individually for 1 minute, then discuss in pairs and choose the answer to the multiple-choice question. The groups calculate the work and the work done in 1 s; Ss solve the heart question individually with a calculator; they see the bulb get brighter when the water flow increases and how m, h and t are measured in the video.",
      "noi": [
       [
        "Listen and repeat: instantaneous power, horsepower, engine.",
        "Nghe và nhắc lại: instantaneous power, horsepower, engine."
       ],
       [
        "Think for one minute, then discuss with your partner.",
        "Suy nghĩ một phút, rồi thảo luận với bạn bên cạnh."
       ],
       [
        "Calculate the work done in one second for each worker.",
        "Tính công thực hiện trong một giây của mỗi công nhân."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 – 3 học sinh trả lời; lớp nhận xét, bổ sung. Đại diện nhóm trình bày phiếu; 1 học sinh lên bảng giải câu trái tim; học sinh nêu ba đại lượng cần đo để tính công suất khi leo cầu thang.",
      "en": "2–3 Ss answer; the class comments and adds ideas. Group representatives present the worksheet; one S solves the heart question on the board; Ss name the three quantities needed to calculate the power when climbing stairs.",
      "noi": [
       [
        "Which answer did you choose? Why?",
        "Em chọn đáp án nào? Vì sao?"
       ],
       [
        "What three quantities do we need to measure?",
        "Ta cần đo ba đại lượng nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chưa chốt định nghĩa, nêu vấn đề: cần một đại lượng cho biết thực hiện công nhanh hay chậm – vào bài (khoảng 11 phút). GV chốt: công suất là công thực hiện trong một đơn vị thời gian, P = A/t, đơn vị oát (1 W = 1 J/s), 1 HP ≈ 746 W; kWh là đơn vị công; công là “bao nhiêu”, công suất là “nhanh hay chậm”.",
      "en": "T does not give the definition yet but raises the problem: we need a quantity that tells how fast work is done – into the lesson (about 11 minutes). T concludes: power is the work done per unit time, P = A/t, measured in watts (1 W = 1 J/s), 1 hp ≈ 746 W; the kWh is a unit of work (energy); work tells “how much”, power tells “how fast”.",
      "noi": [
       [
        "We need a quantity that tells us how fast work is done. Let's find out.",
        "Ta cần một đại lượng cho biết thực hiện công nhanh hay chậm. Cùng tìm hiểu nhé."
       ],
       [
        "Power is the rate of doing work. P equals A over t.",
        "Công suất là tốc độ thực hiện công. P bằng A chia t."
       ],
       [
        "One watt equals one joule per second.",
        "Một oát bằng một jun trên giây."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Khái niệm và công thức tính công suất (22 phút)",
     "en": "Activity 2.1. Power: definition and formula (22 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được công suất là đại lượng đặc trưng cho tốc độ sinh công; viết được P = A/t; biết đơn vị W, kW, MW, HP; phân biệt kWh (đơn vị công) với kW (đơn vị công suất); vận dụng A = P·t.",
     "en": "State that power is the rate of doing work; write P = A/t; know the units W, kW, MW, HP; tell kWh (energy) from kW (power); use A = P·t."
    },
    "noiDung": {
     "vi": "Phiếu học tập 1 (hai công nhân: 200 J/s và 115,5 J/s); định nghĩa, công thức, đơn vị; so sánh hai máy (500 W, 400 W); câu hỏi trái tim 3 W và ô tô tải 3·10⁵ W; mô phỏng PhET và video đo công suất leo cầu thang (slide thêm).",
     "en": "Worksheet 1 (two workers: 200 J/s and 115.5 J/s); definition, formula, units; two machines (500 W, 400 W); the heart (3 W) and the truck (3 × 10⁵ W); the PhET simulation and the staircase power video (extra slide)."
    },
    "sanPham": {
     "vi": "Phiếu 1 điền đúng: công nhân 1 thực hiện công nhanh hơn; định nghĩa và công thức P = A/t; lời giải câu trái tim: 259 200 J/ngày; 6 622 560 000 J; 22 075,2 s ≈ 6,1 giờ.",
     "en": "Worksheet 1: worker 1 works faster; the definition and P = A/t; the heart: 259 200 J a day; 6 622 560 000 J; 22 075.2 s ≈ 6.1 hours."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập 1 theo nhóm 4 trong 4 phút (slide 6); hướng dẫn học sinh đọc SGK rút ra định nghĩa, công thức, đơn vị (slide 7); giao câu hỏi trái tim (slide 8); nếu có mạng, giao dự đoán rồi chạy mô phỏng, chiếu video (slide 9).",
      "en": "T gives Worksheet 1 to groups of four for 4 minutes (slide 6); T guides Ss to read the textbook and work out the definition, formula and unit (slide 7); T gives the heart question (slide 8); with Internet, T asks Ss to predict, then runs the simulation and shows the video (slide 9).",
      "noi": [
       [
        "Work in groups of four. Which worker does work faster?",
        "Làm việc nhóm bốn. Công nhân nào thực hiện công nhanh hơn?"
       ],
       [
        "Read the textbook and find the definition and the unit of power.",
        "Đọc SGK và tìm định nghĩa, đơn vị của công suất."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính công và công trong 1 s; cá nhân dùng máy tính cầm tay giải câu trái tim; quan sát đèn sáng hơn khi tăng lưu lượng nước và cách đo m, h, t trong video.",
      "en": "The groups calculate the work and the work done in 1 s; Ss solve the heart question individually with a calculator; they see the bulb get brighter when the water flow increases and how m, h and t are measured in the video.",
      "noi": [
       [
        "Calculate the work done in one second for each worker.",
        "Tính công thực hiện trong một giây của mỗi công nhân."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày phiếu; 1 học sinh lên bảng giải câu trái tim; học sinh nêu ba đại lượng cần đo để tính công suất khi leo cầu thang.",
      "en": "Group representatives present the worksheet; one S solves the heart question on the board; Ss name the three quantities needed to calculate the power when climbing stairs.",
      "noi": [
       [
        "What three quantities do we need to measure?",
        "Ta cần đo ba đại lượng nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: công suất là công thực hiện trong một đơn vị thời gian, P = A/t, đơn vị oát (1 W = 1 J/s), 1 HP ≈ 746 W; kWh là đơn vị công; công là “bao nhiêu”, công suất là “nhanh hay chậm”.",
      "en": "T concludes: power is the work done per unit time, P = A/t, measured in watts (1 W = 1 J/s), 1 hp ≈ 746 W; the kWh is a unit of work (energy); work tells “how much”, power tells “how fast”.",
      "noi": [
       [
        "Power is the rate of doing work. P equals A over t.",
        "Công suất là tốc độ thực hiện công. P bằng A chia t."
       ],
       [
        "One watt equals one joule per second.",
        "Một oát bằng một jun trên giây."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Vận dụng công thức tính công suất (16 phút)",
     "en": "Activity 2.2. Using the power formula (16 min)"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Từ P = A/t và A = F·s suy ra P = F·v; giải thích được tác dụng của hộp số, líp nhiều tầng; vận dụng tính công suất của động cơ thang máy.",
     "en": "Derive P = F·v from P = A/t and A = F·s; explain gearboxes and bike gears; work out the power of a lift motor."
    },
    "noiDung": {
     "vi": "Công suất trung bình và tức thời P = F·v; xe chạy đều 20 m/s, 40 kW → F = 2 000 N; câu hỏi líp xe đạp, hộp số xe máy; câu hỏi 3: thang máy 20 000 N, 18 m, 10 s → 36 kW.",
     "en": "Average and instantaneous power P = F·v; a car at 20 m/s and 40 kW → F = 2 000 N; bike gears and gearboxes; Question 3: a lift, 20 000 N, 18 m, 10 s → 36 kW."
    },
    "sanPham": {
     "vi": "Biến đổi P = F·s/t = F·v; lời giải: cùng công suất, lực lớn thì tốc độ nhỏ → lên dốc về số nhỏ; đáp án câu 3: 36 kW.",
     "en": "The derivation P = F·s/t = F·v; same power, bigger force means lower speed → low gear uphill; Question 3: 36 kW."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu học sinh tự biến đổi P = A/t với A = F·s (slide 10); nêu câu hỏi líp xe đạp, hộp số (slide 11); giao câu hỏi thang máy (slide 12).",
      "en": "T asks Ss to derive a new formula from P = A/t and A = F·s (slide 10); T asks the questions about bike gears and gearboxes (slide 11); T gives the lift question (slide 12).",
      "noi": [
       [
        "Start from P equals A over t, and A equals F s. What do you get?",
        "Bắt đầu từ P = A/t và A = F·s. Em được công thức gì?"
       ],
       [
        "Why do cyclists change gear when they ride uphill?",
        "Vì sao người đi xe đạp chuyển líp khi lên dốc?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân phần biến đổi; thảo luận cặp câu hỏi hộp số (quan sát xe đạp hoặc sơ đồ); giải câu 3 bằng hai cách.",
      "en": "Ss do the derivation individually; they discuss the gearbox question in pairs (looking at a bike or the diagram); they solve Question 3 in two ways.",
      "noi": [
       [
        "Solve Question 3 in two ways: with P equals A over t and with P equals F v.",
        "Giải câu 3 bằng hai cách: dùng P = A/t và P = F·v."
       ]
      ]
     },
     "baoCao": {
      "vi": "1 học sinh lên bảng biến đổi; 2 – 3 cặp giải thích hộp số; lớp chọn đáp án câu 3 và nêu cách giải.",
      "en": "One S shows the derivation on the board; 2–3 pairs explain the gearbox; the class chooses the answer to Question 3 and explains the method.",
      "noi": [
       [
        "Can you explain using the formula P equals F v?",
        "Em giải thích bằng công thức P = F·v được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: P = F·v; với công suất gần như không đổi, muốn lực kéo lớn phải giảm tốc độ; giao làm sơ đồ tư duy số “Vì sao xe cần hộp số?” ở nhà.",
      "en": "T concludes: P = F·v; when the power is almost constant, a larger driving force needs a lower speed; the digital mind map “Why do vehicles need a gearbox?” is homework.",
      "noi": [
       [
        "At the same power, a bigger force means a lower speed.",
        "Cùng công suất, lực lớn hơn thì tốc độ nhỏ hơn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Liên hệ giữa công suất với lực và tốc độ (17 phút)",
     "en": "Activity 2.3. Power, force and speed (17 min)"
    },
    "slide": [
     12,
     14
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Từ P = A/t và A = F·s suy ra P = F·v; giải thích được tác dụng của hộp số, líp nhiều tầng; vận dụng tính công suất của động cơ thang máy. Vận dụng P = F·v và điều kiện chuyển động đều cho bài ô tô lên dốc; biết công suất có ích, công suất toàn phần, hiệu suất H = P_ci/P_tp.",
     "en": "Derive P = F·v from P = A/t and A = F·s; explain gearboxes and bike gears; work out the power of a lift motor. Use P = F·v and uniform motion for a car going uphill; know useful power, input power and efficiency H = P_ci/P_tp."
    },
    "noiDung": {
     "vi": "Công suất trung bình và tức thời P = F·v; xe chạy đều 20 m/s, 40 kW → F = 2 000 N; câu hỏi líp xe đạp, hộp số xe máy; câu hỏi 3: thang máy 20 000 N, 18 m, 10 s → 36 kW. Câu hỏi 4: ô tô 1 tấn, 5 kW, 54 km/h, dốc 2,3° → F₂ ≈ 734,4 N, P₂ ≈ 11 kW; hiệu suất: tời điện 1,5 kW kéo 120 kg đi lên đều 1 m/s → H = 80%.",
     "en": "Average and instantaneous power P = F·v; a car at 20 m/s and 40 kW → F = 2 000 N; bike gears and gearboxes; Question 3: a lift, 20 000 N, 18 m, 10 s → 36 kW. Question 4: a 1-tonne car, 5 kW, 54 km/h, a 2.3° slope → F₂ ≈ 734.4 N, P₂ ≈ 11 kW; efficiency: a 1.5 kW winch lifts 120 kg at 1 m/s → H = 80%."
    },
    "sanPham": {
     "vi": "Biến đổi P = F·s/t = F·v; lời giải: cùng công suất, lực lớn thì tốc độ nhỏ → lên dốc về số nhỏ; đáp án câu 3: 36 kW. Lời giải câu 4 theo các bước (đổi đơn vị, tìm μ, tìm F₂, tìm P₂); công thức hiệu suất và đáp số 80%.",
     "en": "The derivation P = F·s/t = F·v; same power, bigger force means lower speed → low gear uphill; Question 3: 36 kW. Step-by-step answer to Question 4; the efficiency formula and 80%."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu học sinh tự biến đổi P = A/t với A = F·s (slide 10); nêu câu hỏi líp xe đạp, hộp số (slide 11); giao câu hỏi thang máy (slide 12). GV kiểm tra bài cũ bằng câu hỏi nhanh về P = A/t và P = F·v; giao câu hỏi 4 theo nhóm 4 trong 5 phút (slide 13); giới thiệu hiệu suất và ví dụ tời điện (slide 14).",
      "en": "T asks Ss to derive a new formula from P = A/t and A = F·s (slide 10); T asks the questions about bike gears and gearboxes (slide 11); T gives the lift question (slide 12). T checks the previous period with quick questions on P = A/t and P = F·v; T gives Question 4 to groups of four for 5 minutes (slide 13); T introduces efficiency and the electric winch example (slide 14).",
      "noi": [
       [
        "Start from P equals A over t, and A equals F s. What do you get?",
        "Bắt đầu từ P = A/t và A = F·s. Em được công thức gì?"
       ],
       [
        "Why do cyclists change gear when they ride uphill?",
        "Vì sao người đi xe đạp chuyển líp khi lên dốc?"
       ],
       [
        "What is the formula for power? Can you read it aloud?",
        "Công thức tính công suất là gì? Em đọc to được không?"
       ],
       [
        "Work in groups of four. You have five minutes for Question 4.",
        "Làm việc nhóm bốn. Các em có năm phút cho câu 4."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân phần biến đổi; thảo luận cặp câu hỏi hộp số (quan sát xe đạp hoặc sơ đồ); giải câu 3 bằng hai cách. Nhóm phân tích lực trên đường ngang và trên dốc, tính bằng máy tính cầm tay; cá nhân giải ví dụ hiệu suất.",
      "en": "Ss do the derivation individually; they discuss the gearbox question in pairs (looking at a bike or the diagram); they solve Question 3 in two ways. The groups analyse the forces on the level road and on the slope and calculate with a calculator; Ss solve the efficiency example individually.",
      "noi": [
       [
        "Solve Question 3 in two ways: with P equals A over t and with P equals F v.",
        "Giải câu 3 bằng hai cách: dùng P = A/t và P = F·v."
       ],
       [
        "Draw the forces on the car first.",
        "Vẽ các lực tác dụng lên ô tô trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "1 học sinh lên bảng biến đổi; 2 – 3 cặp giải thích hộp số; lớp chọn đáp án câu 3 và nêu cách giải. Đại diện 1 nhóm trình bày câu 4, nhóm khác so sánh kết quả; học sinh trả lời câu trắc nghiệm ròng rọc có ma sát.",
      "en": "One S shows the derivation on the board; 2–3 pairs explain the gearbox; the class chooses the answer to Question 3 and explains the method. One group presents Question 4 and the other groups compare their results; Ss answer the multiple-choice question about a pulley with friction.",
      "noi": [
       [
        "Can you explain using the formula P equals F v?",
        "Em giải thích bằng công thức P = F·v được không?"
       ],
       [
        "Do you agree with their answer? Compare your results.",
        "Các em có đồng ý không? So sánh kết quả."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: P = F·v; với công suất gần như không đổi, muốn lực kéo lớn phải giảm tốc độ; giao làm sơ đồ tư duy số “Vì sao xe cần hộp số?” ở nhà. GV chốt: lên dốc cần lực kéo lớn hơn nên cần công suất lớn hơn để giữ tốc độ; H < 100% vì có hao phí (học kĩ ở Bài 26).",
      "en": "T concludes: P = F·v; when the power is almost constant, a larger driving force needs a lower speed; the digital mind map “Why do vehicles need a gearbox?” is homework. T concludes: going uphill needs a larger driving force, so more power is needed to keep the same speed; H < 100% because some energy is wasted (studied in detail in Lesson 26).",
      "noi": [
       [
        "At the same power, a bigger force means a lower speed.",
        "Cùng công suất, lực lớn hơn thì tốc độ nhỏ hơn."
       ],
       [
        "Going uphill, the engine must develop more power to keep the same speed.",
        "Khi lên dốc, động cơ phải sinh công suất lớn hơn để giữ tốc độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (17 phút)",
     "en": "Activity 3. Practice (17 min)"
    },
    "slide": [
     15,
     19
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: group work, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Củng cố công thức P = A/t, A = mgh; đo và tính được công suất của bản thân; dùng bảng tính xử lí số liệu. Tính điện năng tiêu thụ từ công suất định mức; chọn thiết bị cùng chức năng có công suất nhỏ, hiệu suất cao [1.3.NC1a, 5.2.NC1b]; hiểu cách AI điều chỉnh công suất và kiểm chứng câu trả lời của AI [NLa, NLc]. Ôn tập kiến thức và thuật ngữ tiếng Anh của bài qua trò chơi.",
     "en": "Practise P = A/t and A = mgh; measure and work out your own power; use a spreadsheet for the data. Work out energy use from the power rating; choose devices with lower power and higher efficiency; understand how AI adjusts power and check an AI answer. Review the lesson and its English terms through games."
    },
    "noiDung": {
     "vi": "Bài 1 (rơ moóc: 4,9 W), bài 2 (kWh không phải đơn vị công suất), bài 3 (cần cẩu: 3 000 W); đo m, h, t khi lên cầu thang, tính A, P trong bảng tính, vẽ biểu đồ cột [1.3.NC1a]. Bảng điện năng: đèn sợi đốt 60 W (9 kWh/tháng) và đèn LED 9 W (1,35 kWh/tháng); sơ đồ tư duy số về hộp số [3.1.NC1b]; AI trong điều hoà biến tần, lưới điện thông minh; câu trả lời mẫu sai “8 kW” → đúng 8 kWh = 2,88·10⁷ J. Hộp quà bí mật (đơn vị W, P = A/t, P = F·v, hộp số); ghép thẻ power, watt, horsepower, gearbox, driving force, useful power, efficiency, power rating; câu đúng/sai (slide thêm).",
     "en": "Exercise 1 (4.9 W), Exercise 2 (kWh is not a unit of power), Exercise 3 (3 000 W); measure m, h, t on the stairs, work out A and P in a spreadsheet, draw a bar chart. Energy table: a 60 W bulb (9 kWh a month) and a 9 W LED (1.35 kWh a month); a digital mind map about gearboxes; AI in inverter air conditioners and smart grids; the wrong sample answer “8 kW” → 8 kWh = 2.88 × 10⁷ J. Mystery boxes; matching cards (power, watt, horsepower, gearbox, driving force, useful power, efficiency, power rating); true or false (extra slide)."
    },
    "sanPham": {
     "vi": "Đáp án bài 1 – 3; bảng số liệu và biểu đồ công suất của các bạn trong nhóm (bảng mẫu: 337,5 W; 275 W; 200 W). Bảng tính điện năng các thiết bị trong nhà (làm tiếp ở nhà); câu trả lời của AI đã được sửa đơn vị và giải thích. Điểm của các đội; các cặp thẻ ghép đúng; đáp án đúng/sai có giải thích.",
     "en": "Answers to Exercises 1–3; each group's data table and power chart (sample: 337.5 W, 275 W, 200 W). A spreadsheet of home devices (finished at home); the AI answer corrected and explained. Team scores; correct matching pairs; true/false answers with reasons."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao 3 bài trắc nghiệm làm cá nhân (slide 15); giao nhiệm vụ đo công suất khi lên cầu thang theo nhóm, nhắc an toàn (slide 16). GV hướng dẫn lập bảng tính điện năng, cách đọc nhãn năng lượng (slide 17); giới thiệu AI điều chỉnh công suất và đưa câu trả lời mẫu của AI để học sinh kiểm chứng (slide 18). GV chia lớp thành 4 đội, phổ biến luật hộp quà (slide 19); mời học sinh ghép thẻ (slide 20) – kiểm tra nhanh các từ khoá power, watt, horsepower của bảng từ vựng; nếu còn thời gian, chiếu câu đúng/sai (slide 21).",
      "en": "T gives 3 multiple-choice exercises to do individually (slide 15); T gives the group task of measuring their power on the stairs and reminds Ss about safety (slide 16). T shows how to make an energy-use spreadsheet and how to read an energy label (slide 17); T introduces how AI adjusts power and gives a sample AI answer for Ss to check (slide 18). T divides the class into 4 teams and explains the mystery-box rules (slide 19); T invites Ss to match the cards (slide 20) – a quick check of the key words power, watt and horsepower from the vocabulary list; if there is time, T shows the true-or-false statements (slide 21).",
      "noi": [
       [
        "Do these three exercises on your own.",
        "Tự làm ba bài này."
       ],
       [
        "Walk up the stairs safely. Do not run.",
        "Lên cầu thang an toàn. Không chạy."
       ],
       [
        "Look at the power rating on the label. How many kilowatt hours does the bulb use in a month?",
        "Nhìn công suất định mức trên nhãn. Bóng đèn tiêu thụ bao nhiêu kWh trong một tháng?"
       ],
       [
        "Here is an answer from an AI chatbot. Is the unit correct?",
        "Đây là câu trả lời của một trợ lí AI. Đơn vị có đúng không?"
       ],
       [
        "Now, the mystery boxes! Each team chooses a box.",
        "Bây giờ là hộp quà bí mật! Mỗi đội chọn một hộp."
       ],
       [
        "Come to the board and match the cards.",
        "Lên bảng ghép thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm bài cá nhân; nhóm đo khối lượng, độ cao, thời gian, nhập bảng tính với công thức =B2*10*C2 và =E2/D2. Nhóm tính kWh/tháng cho hai loại đèn, bổ sung thiết bị trong nhà; cá nhân tìm lỗi trong câu trả lời của AI. Các đội chọn hộp, thảo luận 20 giây rồi trả lời; học sinh lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh.",
      "en": "Ss do the exercises individually; the groups measure mass, height and time and enter them in a spreadsheet with the formulas =B2*10*C2 and =E2/D2. The groups calculate the kWh per month for the two bulbs and add devices from their homes; Ss find the error in the AI answer individually. The teams choose boxes, discuss for 20 seconds and answer; Ss come to the board to match the cards and read the English terms aloud.",
      "noi": [
       [
        "Measure the height of the stairs and the time.",
        "Đo độ cao cầu thang và thời gian."
       ],
       [
        "You have twenty seconds. Read the word aloud before you match it.",
        "Các em có hai mươi giây. Đọc to từ trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ thẻ đáp án; các nhóm chiếu bảng tính, nêu ai có công suất lớn nhất và vì sao. 1 – 2 nhóm trình bày bảng tính; học sinh chỉ ra lỗi nhầm kW với kWh. Đội trả lời, lớp nhận xét; GV ghi điểm.",
      "en": "Ss show their answer cards; the groups show their spreadsheets and say who is the most powerful and why. 1–2 groups present their spreadsheets; Ss point out the confusion between kW and kWh. A team answers and the class comments; T records the scores.",
      "noi": [
       [
        "Who is the most powerful in your group? Why?",
        "Ai có công suất lớn nhất nhóm em? Vì sao?"
       ],
       [
        "What is the difference between a kilowatt and a kilowatt hour?",
        "Kilôoát và kilôoát giờ khác nhau thế nào?"
       ],
       [
        "Is that right? Team B, can you add anything?",
        "Đúng chưa? Đội B có bổ sung gì không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: công suất phụ thuộc cả công (m, h) và thời gian; bạn nặng hơn chưa chắc có công suất lớn hơn. Nếu thiếu thời gian, giao phần đo về nhà. GV chốt: điện năng = công suất × thời gian; chọn thiết bị hiệu suất cao để tiết kiệm; luôn kiểm tra đơn vị và cách tính trong câu trả lời của AI. GV sửa lỗi phát âm, nhấn mạnh các chỗ hay nhầm (kWh là đơn vị công; lên dốc về số nhỏ).",
      "en": "T concludes: power depends on both the work (m, h) and the time; a heavier student does not always have more power. If time is short, the measurement is done at home. T concludes: energy used = power × time; choose efficient devices to save energy; always check the units and the method in an AI answer. T corrects pronunciation and stresses common mistakes (the kWh is a unit of work; use a low gear uphill).",
      "noi": [
       [
        "Power depends on the work done and on the time taken.",
        "Công suất phụ thuộc vào công thực hiện và thời gian."
       ],
       [
        "Energy equals power times time. Always check the units.",
        "Năng lượng bằng công suất nhân thời gian. Luôn kiểm tra đơn vị."
       ],
       [
        "Remember: the kilowatt hour is a unit of energy, not power.",
        "Nhớ: kilôoát giờ là đơn vị năng lượng, không phải công suất."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: công suất của em khi lên cầu thang (11 phút)",
     "en": "Activity 4. Application: your power when climbing stairs (11 min)"
    },
    "slide": [
     20,
     23
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment."
    },
    "mucTieu": {
     "vi": "Ôn tập kiến thức và thuật ngữ tiếng Anh của bài qua trò chơi. Hệ thống hoá kiến thức; nhận nhiệm vụ học tập ở nhà.",
     "en": "Review the lesson and its English terms through games. Summarise the lesson; get the homework."
    },
    "noiDung": {
     "vi": "Hộp quà bí mật (đơn vị W, P = A/t, P = F·v, hộp số); ghép thẻ power, watt, horsepower, gearbox, driving force, useful power, efficiency, power rating; câu đúng/sai (slide thêm). P = A/t, đơn vị W; P = F·v; H = P_ci/P_tp; nhiệm vụ: bảng tính điện năng, sơ đồ tư duy số, đo công suất leo cầu thang ở nhà, bài máy bơm (500 W), đọc trước Bài 25.",
     "en": "Mystery boxes; matching cards (power, watt, horsepower, gearbox, driving force, useful power, efficiency, power rating); true or false (extra slide). P = A/t, the watt; P = F·v; H = P_ci/P_tp; homework: the energy spreadsheet, the mind map, measuring your power at home, the pump problem (500 W), reading Lesson 25."
    },
    "sanPham": {
     "vi": "Điểm của các đội; các cặp thẻ ghép đúng; đáp án đúng/sai có giải thích. Vở ghi phần tổng kết; sản phẩm nộp ở buổi sau (bảng tính, sơ đồ tư duy, bảng số liệu, lời giải bài máy bơm).",
     "en": "Team scores; correct matching pairs; true/false answers with reasons. Summary notes; products to hand in next lesson."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia lớp thành 4 đội, phổ biến luật hộp quà (slide 19); mời học sinh ghép thẻ (slide 20) – kiểm tra nhanh các từ khoá power, watt, horsepower của bảng từ vựng; nếu còn thời gian, chiếu câu đúng/sai (slide 21). GV mời học sinh tóm tắt bài bằng 3 ý, chiếu phần tổng kết và nhiệm vụ về nhà (slide 22).",
      "en": "T divides the class into 4 teams and explains the mystery-box rules (slide 19); T invites Ss to match the cards (slide 20) – a quick check of the key words power, watt and horsepower from the vocabulary list; if there is time, T shows the true-or-false statements (slide 21). T asks Ss to sum up the lesson in 3 points and shows the summary and the homework (slide 22).",
      "noi": [
       [
        "Now, the mystery boxes! Each team chooses a box.",
        "Bây giờ là hộp quà bí mật! Mỗi đội chọn một hộp."
       ],
       [
        "Come to the board and match the cards.",
        "Lên bảng ghép thẻ."
       ],
       [
        "What are the three key ideas of today's lesson?",
        "Ba ý chính của bài hôm nay là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, thảo luận 20 giây rồi trả lời; học sinh lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh. Học sinh nêu ý chính, chép nhiệm vụ.",
      "en": "The teams choose boxes, discuss for 20 seconds and answer; Ss come to the board to match the cards and read the English terms aloud. Ss state the key ideas and write down the homework.",
      "noi": [
       [
        "You have twenty seconds. Read the word aloud before you match it.",
        "Các em có hai mươi giây. Đọc to từ trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời, lớp nhận xét; GV ghi điểm. 1 – 2 học sinh đọc to tổng kết bằng tiếng Anh.",
      "en": "A team answers and the class comments; T records the scores. 1–2 Ss read the summary aloud in English.",
      "noi": [
       [
        "Is that right? Team B, can you add anything?",
        "Đúng chưa? Đội B có bổ sung gì không?"
       ],
       [
        "Can you read the summary aloud in English?",
        "Em đọc to phần tổng kết bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi phát âm, nhấn mạnh các chỗ hay nhầm (kWh là đơn vị công; lên dốc về số nhỏ). GV nhận xét tiết học, nhắc hạn nộp sản phẩm, chào lớp (slide 23).",
      "en": "T corrects pronunciation and stresses common mistakes (the kWh is a unit of work; use a low gear uphill). T comments on the lesson, reminds Ss of the deadline for their products and says goodbye (slide 23).",
      "noi": [
       [
        "Remember: the kilowatt hour is a unit of energy, not power.",
        "Nhớ: kilôoát giờ là đơn vị năng lượng, không phải công suất."
       ],
       [
        "Please hand in your spreadsheet next lesson. See you next time.",
        "Buổi sau nộp bảng tính nhé. Hẹn gặp lại."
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
    "vi": "Chương IV. Năng lượng, công, công suất",
    "en": "Chapter 4. Energy, work and power"
   },
   "tieu": {
    "vi": "Bài 24. Công suất",
    "en": "Lesson 24. Power"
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
      "vi": "Thời lượng: 2 tiết · Tuần 23 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 23 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Last lesson we learnt about work. Today we learn how fast work is done: power.",
     "Bài trước ta học về công. Hôm nay ta học công được thực hiện nhanh hay chậm: công suất."
    ],
    [
     "Look at a light bulb or a fan at home. You will see a number in watts. That is power.",
     "Nhìn bóng đèn hay quạt ở nhà, em sẽ thấy một số ghi bằng oát. Đó là công suất."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 24, please.",
     "Các em mở sách đến Bài 24."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "power",
     "/ˈpaʊə(r)/",
     "công suất"
    ],
    [
     "watt",
     "/wɒt/",
     "oát (W)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 23). Tiết 1: khởi động, I. Khái niệm công suất (phiếu hai công nhân), công thức P = A/t, đơn vị, câu hỏi trái tim, II. Liên hệ P = F·v, hộp số và líp xe đạp, bài thang máy, góc thí nghiệm (slide 1–12). Tiết 2: bài ô tô lên dốc, hiệu suất, luyện tập, hoạt động “Ai có công suất lớn nhất”, năng lực số chọn thiết bị tiết kiệm điện, AI, hộp quà, củng cố (slide 13–22). PowerPoint của thầy không đọc được (tệp rỗng khi đọc) – tiến trình theo kế hoạch bài dạy “Bài 24. Công suất.docx” của thầy và SGK."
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
       "vi": "Phát biểu được định nghĩa và viết được các công thức tính công suất.",
       "en": "State the definition of power and write the formulas for power."
      },
      {
       "vi": "Phân biệt rõ **công** (tổng năng lượng chuyển hoá) và **công suất** (tốc độ chuyển hoá nhanh hay chậm).",
       "en": "Tell clearly the difference between **work** (the total energy changed) and **power** (how fast the energy is changed)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: tính công suất của vật chuyển động hoặc máy móc từ dữ kiện thực tế; giải thích vì sao động cơ xe cần hộp số; phân tích hiệu suất của hệ cơ học qua công suất có ích và công suất toàn phần.",
      "en": "**Skills**: calculate the power of a moving object or a machine from real data; explain why vehicles need a gearbox; analyse the efficiency of a mechanical system using useful power and total power."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: chủ động tìm hiểu thông số kĩ thuật của đồ dùng điện; trung thực khi thu thập, xử lí số liệu; chọn và dùng thiết bị có công suất phù hợp để tiết kiệm năng lượng.",
      "en": "**Attitudes**: find out the technical data of electrical devices; be honest with your data; choose devices with a suitable power to save energy."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "Work tells us how much energy is changed. Power tells us how fast.",
     "Công cho biết bao nhiêu năng lượng được chuyển hoá. Công suất cho biết nhanh hay chậm."
    ]
   ],
   "hoiGV": [
    [
     "Two students carry the same box up the same stairs. Who does more work? Who has more power?",
     "Hai bạn mang cùng một thùng lên cùng cầu thang. Ai thực hiện công nhiều hơn? Ai có công suất lớn hơn?",
     "Same work; the faster student has more power (công bằng nhau; bạn nhanh hơn có công suất lớn hơn)."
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
     "definition",
     "/ˌdefɪˈnɪʃn/",
     "định nghĩa"
    ],
    [
     "gearbox",
     "/ˈɡɪəbɒks/",
     "hộp số"
    ],
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Quản lí dữ liệu: sắp xếp, lưu trữ thông số công suất của đồ điện gia dụng, máy móc vào bảng tính để tính toán, so sánh.",
         "en": "Manage data: organise and store the power ratings of home appliances and machines in a spreadsheet to calculate and compare."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Phát triển nội dung số: làm bài trình chiếu hoặc sơ đồ tư duy số giải thích vì sao động cơ xe cần hộp số.",
         "en": "Create digital content: make slides or a digital mind map that explains why engines need a gearbox."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số (trang so sánh sản phẩm, phần mềm tính toán) để chọn thiết bị có công suất phù hợp, tiết kiệm năng lượng.",
         "en": "Use digital tools (product comparison websites, calculators) to choose devices with a suitable power that save energy."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhận thức vai trò của AI trong tối ưu công suất vận hành máy móc và quản lí lưới điện thông minh.",
         "en": "Understand how AI helps machines run at the best power and helps manage smart grids."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Trình bày quy trình thu thập thông số kĩ thuật để AI tính, dự báo công suất tối ưu; dùng AI so sánh hệ thống truyền thống và hệ thống tích hợp AI.",
         "en": "Describe how technical data are collected so that AI can calculate and predict the best power; use AI to compare normal systems with AI systems."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Phân tích tầm quan trọng của AI trong điều chỉnh công suất thiết bị, hướng tới phát triển bền vững.",
         "en": "Explain why using AI to adjust the power of devices matters for sustainable development."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today we use a spreadsheet to compare the power of devices at home.",
     "Hôm nay ta dùng bảng tính để so sánh công suất của các thiết bị trong nhà."
    ],
    [
     "We also see how AI helps save electricity.",
     "Ta cũng xem AI giúp tiết kiệm điện như thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Have you seen the label on an air conditioner? What numbers are on it?",
     "Em đã thấy nhãn trên máy điều hoà chưa? Trên đó có những số nào?",
     "Power in W or kW, voltage, energy label (công suất, điện áp, nhãn năng lượng)."
    ]
   ],
   "tu": [
    [
     "power rating",
     "/ˈpaʊə ˈreɪtɪŋ/",
     "công suất định mức"
    ],
    [
     "appliance",
     "/əˈplaɪəns/",
     "đồ điện gia dụng"
    ],
    [
     "smart grid",
     "/smɑːt ɡrɪd/",
     "lưới điện thông minh"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số, mục tiêu tích hợp AI, khung 3439 NLc, NLa). Thực hiện ở slide 11 (sơ đồ tư duy hộp số), slide 16–17 (bảng tính, chọn thiết bị) và slide 18 (AI)."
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
        "power",
        "công suất",
        "Power is the quantity that characterises the rate of doing work: P = A/t."
       ],
       [
        "watt (W)",
        "oát (đơn vị công suất)",
        "One watt of power is expended when one joule of work is done in one second."
       ],
       [
        "kilowatt (kW)",
        "ki-lô-oát",
        "A crane rated at 10 kilowatts can do 10 000 joules of work every second."
       ],
       [
        "average power",
        "công suất trung bình",
        "Average power is calculated as the work done divided by the time taken: P = A/t = F·s/t = F·v."
       ],
       [
        "instantaneous power",
        "công suất tức thời",
        "The instantaneous power of a constant force equals the product of the force and the instantaneous velocity: Pₜ = F·vₜ."
       ],
       [
        "instantaneous velocity",
        "vận tốc tức thời",
        "In the formula for instantaneous power, vₜ stands for the instantaneous velocity of the object at time t."
       ],
       [
        "rate",
        "tốc độ (thực hiện công)",
        "Power describes the rate at which a force does work, not simply the total amount of work done."
       ],
       [
        "to develop / to deliver (power)",
        "sinh ra / phát ra (công suất)",
        "An engine that develops twice the power of another can do twice the work in the same time."
       ],
       [
        "engine",
        "động cơ",
        "A more powerful engine can bring a car up to a given speed in less time than a less powerful engine."
       ],
       [
        "horsepower (hp)",
        "mã lực",
        "Engines are sometimes rated in horsepower instead of kilowatts; 1 horsepower is about 746 watts."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Công suất bằng công thực hiện chia cho thời gian.”",
       "en": "Useful language: “Power equals the work done divided by the time taken.”"
      },
      {
       "vi": "Mẫu câu: “Công suất của động cơ là … oát.”",
       "en": "Useful language: “The power of the motor is … watts.”"
      },
      {
       "vi": "Mẫu câu: “Máy A có công suất lớn hơn máy B vì nó thực hiện cùng một công trong thời gian ngắn hơn.”",
       "en": "Useful language: “Machine A is more powerful than machine B because it does the same work in a shorter time.”"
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
     "Listen and repeat: power, instantaneous power, horsepower, engine.",
     "Nghe và nhắc lại: power, instantaneous power, horsepower, engine."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “mã lực”?",
     "Từ nào có nghĩa là “mã lực”?",
     "Horsepower (hp)."
    ],
    [
     "How many joules of work does a 10 kW crane do every second?",
     "Cần cẩu 10 kW thực hiện bao nhiêu jun công mỗi giây?",
     "10 000 joules (10 000 J)."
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
     "power",
     "/ˈpaʊə(r)/",
     "công suất"
    ],
    [
     "instantaneous",
     "/ˌɪnstənˈteɪniəs/",
     "tức thời"
    ],
    [
     "horsepower",
     "/ˈhɔːspaʊə(r)/",
     "mã lực"
    ],
    [
     "engine",
     "/ˈendʒɪn/",
     "động cơ"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (instantaneous, horsepower, engine); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3 từ khoá (power, watt, horsepower) bằng trò chơi ghép thẻ (slide 20) và từ “power” trong phiếu ra lớp. Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 17 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất. Kí hiệu Pₜ, vₜ trong bảng từ là công suất, vận tốc tức thời (theo tài liệu); trong bài vẫn viết P = F·v."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Ai thực hiện công nhanh hơn?",
    "en": "Period 1 · Activity 1. Warm-up: who does work faster?"
   },
   "tieu": {
    "vi": "Dùng máy không được lợi về công – vậy để làm gì?",
    "en": "Machines don't save work – so why use them?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Người ta thường dùng động cơ điện hoặc ròng rọc để kéo vật nặng lên cao. Vì sao vẫn dùng các máy này dù không được lợi về công?",
      "en": "People often use an electric motor or a pulley to lift heavy loads. Why do we use these machines if they do not save work?"
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi hướng của lực (kéo xuống để vật đi lên).",
       "en": "They change the direction of the force (pull down, the load goes up)."
      },
      {
       "vi": "Giảm lực kéo cho phù hợp với sức người.",
       "en": "They reduce the force, so a person can do it."
      },
      {
       "vi": "**Tiết kiệm thời gian**: làm cùng một công nhưng nhanh hơn.",
       "en": "**They save time**: the same work is done faster."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo em, làm thế nào để biết người (máy) nào thực hiện công nhanh hơn?",
       "en": "How can we tell which person (or machine) does work faster?"
      },
      "chon": [
       {
        "vi": "So sánh công thực hiện được trong cùng một đơn vị thời gian (1 s)",
        "en": "Compare the work done in the same time (1 s)"
       },
       {
        "vi": "So sánh độ lớn của lực",
        "en": "Compare the magnitudes of the forces"
       },
       {
        "vi": "So sánh khối lượng của máy",
        "en": "Compare the masses of the machines"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giống như tốc độ (quãng đường trong 1 s), “tốc độ sinh công” là công thực hiện trong 1 s.",
       "en": "Like speed (distance in 1 s), the “rate of doing work” is the work done in 1 s."
      }
     }
    }
   ],
   "giang": [
    [
     "A pulley does not save work. But it can change the direction of the force and save time.",
     "Ròng rọc không cho lợi về công. Nhưng nó đổi hướng lực và tiết kiệm thời gian."
    ],
    [
     "In kinematics, speed is the distance in one second. What about work?",
     "Trong động học, tốc độ là quãng đường trong một giây. Còn công thì sao?"
    ]
   ],
   "hoiGV": [
    [
     "How did we compare who runs faster in Lesson 5?",
     "Ở Bài 5, ta so sánh ai chạy nhanh hơn bằng cách nào?",
     "Distance travelled in one second – speed (quãng đường đi được trong 1 s)."
    ],
    [
     "Is a crane useful even if it doesn't save work?",
     "Cần cẩu có ích không, dù không cho lợi về công?",
     "Yes – it lifts heavy loads quickly (có, nâng vật nặng nhanh)."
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
     "crane",
     "/kreɪn/",
     "cần cẩu"
    ],
    [
     "save time",
     "/seɪv taɪm/",
     "tiết kiệm thời gian"
    ],
    [
     "rate",
     "/reɪt/",
     "tốc độ, mức"
    ]
   ],
   "meo": "Theo kế hoạch bài dạy của thầy (hoạt động khởi động: “tại sao dùng máy đơn giản mặc dù không được lợi gì về công?” và câu hỏi mở đầu SGK). Kế hoạch bài dạy dùng video do AI tạo để khởi động – trang này không dùng video; thầy/cô có thể chiếu video riêng nếu muốn. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide 4 Từ vựng (4 phút) trong tiết 1; slide 3 giảm 2 → 1 phút; tiết 1 từ 40 lên 43 phút (không quá 45 phút), tiết 2 giữ 44 phút."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Ai thực hiện công nhanh hơn?",
    "en": "Period 1 · Activity 1. Warm-up: who does work faster?"
   },
   "tieu": {
    "vi": "1. Ai thực hiện công nhanh hơn? – Phiếu học tập số 1",
    "en": "1. Who does work faster? – Worksheet 1"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai công nhân dùng ròng rọc kéo xô vữa lên các tầng cao của một công trình. Lực kéo bằng trọng lượng xô vữa, hướng lên. Lấy g = 10 m/s².",
      "en": "Two builders use pulleys to lift buckets of mortar to the upper floors. The pulling force equals the weight of the bucket and acts upward. Take g = 10 m/s²."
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
        "vi": "Khối lượng xô vữa",
        "en": "Mass of bucket"
       },
       {
        "vi": "Độ cao",
        "en": "Height"
       },
       {
        "vi": "Thời gian",
        "en": "Time"
       },
       {
        "vi": "Công A = mgh",
        "en": "Work A = mgh"
       },
       {
        "vi": "Công trong 1 s",
        "en": "Work in 1 s"
       }
      ],
      "hang": [
       [
        {
         "vi": "Công nhân 1",
         "en": "Builder 1"
        },
        {
         "vi": "20 kg",
         "en": "20 kg"
        },
        {
         "vi": "10 m",
         "en": "10 m"
        },
        {
         "vi": "10 s",
         "en": "10 s"
        },
        {
         "vi": "20·10·10 = 2 000 J",
         "en": "20 × 10 × 10 = 2 000 J"
        },
        {
         "vi": "2 000 : 10 = **200 J/s**",
         "en": "2 000 ÷ 10 = **200 J/s**"
        }
       ],
       [
        {
         "vi": "Công nhân 2",
         "en": "Builder 2"
        },
        {
         "vi": "21 kg",
         "en": "21 kg"
        },
        {
         "vi": "11 m",
         "en": "11 m"
        },
        {
         "vi": "20 s",
         "en": "20 s"
        },
        {
         "vi": "21·10·11 = 2 310 J",
         "en": "21 × 10 × 11 = 2 310 J"
        },
        {
         "vi": "2 310 : 20 = **115,5 J/s**",
         "en": "2 310 ÷ 20 = **115.5 J/s**"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "→ Công nhân 2 thực hiện công lớn hơn, nhưng trong 1 s công nhân 1 thực hiện được công lớn hơn → **công nhân 1 thực hiện công nhanh hơn**.",
      "en": "→ Builder 2 does more work, but builder 1 does more work in each second → **builder 1 does work faster**."
     }
    }
   ],
   "giang": [
    [
     "Builder two does more work. But who works faster?",
     "Công nhân 2 thực hiện công nhiều hơn. Nhưng ai làm nhanh hơn?"
    ],
    [
     "Divide the work by the time. Builder one does two hundred joules every second.",
     "Chia công cho thời gian. Công nhân 1 làm được 200 jun mỗi giây."
    ],
    [
     "Work done in one second is called power.",
     "Công thực hiện trong một giây gọi là công suất."
    ]
   ],
   "hoiGV": [
    [
     "How do you find the work for each builder?",
     "Tính công của mỗi công nhân thế nào?",
     "A = mgh, because the force equals the weight and is upward (lực bằng trọng lượng, hướng lên)."
    ],
    [
     "Who does more work? Who is faster?",
     "Ai thực hiện công nhiều hơn? Ai nhanh hơn?",
     "Builder 2 does more work; builder 1 is faster."
    ]
   ],
   "lenh": [
    [
     "Work in groups of five or six. Fill in the last two columns.",
     "Làm việc nhóm 5–6 bạn. Điền hai cột cuối."
    ],
    [
     "Group 3, please present your answer.",
     "Mời nhóm 3 trình bày."
    ]
   ],
   "tu": [
    [
     "builder",
     "/ˈbɪldə(r)/",
     "công nhân xây dựng"
    ],
    [
     "mortar",
     "/ˈmɔːtə(r)/",
     "vữa"
    ],
    [
     "bucket",
     "/ˈbʌkɪt/",
     "cái xô"
    ]
   ],
   "meo": "Theo kế hoạch bài dạy của thầy (Hoạt động 1 – phiếu học tập: hai anh công nhân dùng ròng rọc kéo xô vữa). Số liệu bảng suy ra từ lời giải trong kế hoạch bài dạy (A₁ = 20·10·10 = 2 000 J, 200 J/s; A₂ = 21·10·11 = 2 310 J, 115,5 J/s) – thầy/cô đối chiếu bảng SGK."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khái niệm và công thức tính công suất",
    "en": "Period 1 · Activity 2.1. Power: definition and formula"
   },
   "tieu": {
    "vi": "2. Định nghĩa, công thức và đơn vị công suất",
    "en": "2. Definition, formula and unit of power"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Công suất** là đại lượng đặc trưng cho tốc độ sinh công (thực hiện công nhanh hay chậm) của người hay máy, đo bằng công sinh ra trong một đơn vị thời gian.",
          "en": "**Power** describes the rate of doing work (how fast work is done) by a person or a machine. It is the work done per unit time."
         },
         {
          "vi": "**P = A / t**",
          "en": "**P = A / t**"
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "Đơn vị: **oát (W)**; 1 W = 1 J/s. 1 kW = 1 000 W; 1 MW = 10⁶ W; 1 HP ≈ 746 W.",
          "en": "Unit: **watt (W)**; 1 W = 1 J/s. 1 kW = 1 000 W; 1 MW = 10⁶ W; 1 HP ≈ 746 W."
         },
         {
          "vi": "Chú ý: **kW·h** là đơn vị của **công (năng lượng)**, không phải công suất: 1 kWh = 1 000 W × 3 600 s = 3,6·10⁶ J.",
          "en": "Note: the **kWh** is a unit of **work (energy)**, not power: 1 kWh = 1 000 W × 3 600 s = 3.6 × 10⁶ J."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai24/so-sanh-hai-may.svg",
        "w": 520,
        "h": 490,
        "alt": "Máy A: 10 000 J trong 20 s, 500 W; máy B: 12 000 J trong 30 s, 400 W",
        "chu": {
         "vi": "Máy B làm nhiều công hơn, nhưng máy A có công suất lớn hơn.",
         "en": "Machine B does more work, but machine A has more power."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một máy thực hiện công 6 000 J trong 2 phút. Công suất của máy là",
       "en": "A machine does 6 000 J of work in 2 minutes. Its power is"
      },
      "chon": [
       {
        "vi": "50 W",
        "en": "50 W"
       },
       {
        "vi": "3 000 W",
        "en": "3 000 W"
       },
       {
        "vi": "12 000 W",
        "en": "12 000 W"
       },
       {
        "vi": "100 W",
        "en": "100 W"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "t = 2 phút = 120 s; P = 6 000 : 120 = 50 W.",
       "en": "t = 2 min = 120 s; P = 6 000 ÷ 120 = 50 W."
      }
     }
    }
   ],
   "giang": [
    [
     "Power is work divided by time.",
     "Công suất bằng công chia cho thời gian."
    ],
    [
     "The unit of power is the watt. One watt is one joule per second.",
     "Đơn vị công suất là oát. Một oát bằng một jun trên giây."
    ],
    [
     "Be careful: a kilowatt-hour is a unit of energy, not power.",
     "Cẩn thận: ki-lô-oát giờ là đơn vị năng lượng, không phải công suất."
    ]
   ],
   "hoiGV": [
    [
     "Machine B does more work. Why is machine A more powerful?",
     "Máy B làm nhiều công hơn. Vì sao máy A mạnh hơn?",
     "It does more work each second: 500 W > 400 W (mỗi giây làm nhiều công hơn)."
    ],
    [
     "What does “1 000 W” on a rice cooker mean?",
     "Nồi cơm ghi “1 000 W” nghĩa là gì?",
     "It uses 1 000 J of electrical energy every second (mỗi giây tiêu thụ 1 000 J điện năng)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition and the formula.",
     "Chép định nghĩa và công thức."
    ]
   ],
   "tu": [
    [
     "rate of doing work",
     "/reɪt əv ˈduːɪŋ wɜːk/",
     "tốc độ sinh công"
    ],
    [
     "horsepower",
     "/ˈhɔːspaʊə(r)/",
     "mã lực"
    ],
    [
     "per unit time",
     "/pə ˈjuːnɪt taɪm/",
     "trong một đơn vị thời gian"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo kế hoạch bài dạy của thầy (khái niệm công suất, công thức 24.1, đơn vị W, bội số, lưu ý kW.h là đơn vị công). Hình dùng lại từ trang bài học (10 000/20 = 500 W; 12 000/30 = 400 W). 1 HP ≈ 746 W theo trang bài học."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khái niệm và công thức tính công suất",
    "en": "Period 1 · Activity 2.1. Power: definition and formula"
   },
   "tieu": {
    "vi": "Câu hỏi: Công của trái tim",
    "en": "Question: The work of the heart"
   },
   "khoi": [
    {
     "p": {
      "vi": "Coi công suất trung bình của trái tim là 3 W. a) Trong một ngày đêm, trái tim thực hiện công bao nhiêu? b) Nếu một người sống 70 tuổi thì công của trái tim là bao nhiêu? Một ô tô tải công suất 3·10⁵ W muốn thực hiện công này thì mất bao lâu?",
      "en": "The average power of the heart is 3 W. a) How much work does it do in one day? b) How much work does it do in 70 years? How long does a 3 × 10⁵ W truck take to do the same work?"
     }
    },
    {
     "ds": [
      {
       "vi": "a) t = 24·60·60 = 86 400 s → A = P·t = 3·86 400 = **259 200 J ≈ 2,6·10⁵ J**.",
       "en": "a) t = 24 × 60 × 60 = 86 400 s → A = P·t = 3 × 86 400 = **259 200 J ≈ 2.6 × 10⁵ J**."
      },
      {
       "vi": "b) A = 259 200·365·70 = **6 622 560 000 J ≈ 6,6·10⁹ J** (bỏ qua năm nhuận).",
       "en": "b) A = 259 200 × 365 × 70 = **6 622 560 000 J ≈ 6.6 × 10⁹ J** (ignoring leap years)."
      },
      {
       "vi": "Ô tô tải: t = A / P = 6 622 560 000 : 300 000 = 22 075,2 s ≈ **6,1 giờ**.",
       "en": "Truck: t = A / P = 6 622 560 000 ÷ 300 000 = 22 075.2 s ≈ **6.1 hours**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Từ P = A / t, công được tính bằng",
       "en": "From P = A / t, the work is"
      },
      "chon": [
       {
        "vi": "A = P·t",
        "en": "A = P·t"
       },
       {
        "vi": "A = P / t",
        "en": "A = P / t"
       },
       {
        "vi": "A = t / P",
        "en": "A = t / P"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhân hai vế với t: A = P·t.",
       "en": "Multiply both sides by t: A = P·t."
      }
     }
    }
   ],
   "giang": [
    [
     "Your heart works all the time with a power of about three watts.",
     "Tim em làm việc liên tục với công suất khoảng 3 oát."
    ],
    [
     "In a whole life, it does more than six billion joules of work.",
     "Trong cả cuộc đời, tim thực hiện hơn sáu tỉ jun."
    ],
    [
     "A powerful truck does the same work in about six hours.",
     "Một ô tô tải công suất lớn làm cùng lượng công đó trong khoảng sáu giờ."
    ]
   ],
   "hoiGV": [
    [
     "Why can the truck do it so fast?",
     "Vì sao ô tô tải làm nhanh như vậy?",
     "Its power is 100 000 times bigger (công suất lớn gấp 100 000 lần)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator. Write the answer in scientific notation.",
     "Dùng máy tính. Viết đáp số dạng luỹ thừa của 10."
    ]
   ],
   "tu": [
    [
     "heart",
     "/hɑːt/",
     "trái tim"
    ],
    [
     "truck",
     "/trʌk/",
     "ô tô tải"
    ],
    [
     "scientific notation",
     "/ˌsaɪənˈtɪfɪk nəʊˈteɪʃn/",
     "dạng luỹ thừa của 10"
    ]
   ],
   "meo": "Theo kế hoạch bài dạy của thầy (câu hỏi SGK: trái tim 3 W, ô tô tải 3·10⁵ W). Đã tính lại: 259 200 J/ngày; 6 622 560 000 J/70 năm; 22 075,2 s ≈ 6,13 giờ. Kế hoạch bài dạy ghi “6 132 h = 255,5 ngày” là nhầm (22 075,2 : 3 600 = 6,13 h) – đã sửa."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Khái niệm và công thức tính công suất",
    "en": "Period 1 · Activity 2.1. Power: definition and formula"
   },
   "tieu": {
    "vi": "Công suất là năng lượng chuyển hoá mỗi giây: mô phỏng và video thật",
    "en": "Power is energy transferred each second: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Các dạng và sự chuyển hoá năng lượng (PhET Energy Forms and Changes)",
          "en": "Energy Forms and Changes (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "dai": "~3 phút",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Energy Forms and Changes”",
         "ds": [
          {
           "vi": "Màn Systems: chọn vòi nước → máy phát điện → bóng đèn sợi đốt; bật Energy Symbols để thấy các “gói” năng lượng.",
           "en": "Systems screen: choose the faucet → generator → incandescent light bulb; tick Energy Symbols to see the energy chunks."
          },
          {
           "vi": "Tăng lưu lượng nước: mỗi giây có nhiều gói năng lượng hơn đi qua, đèn sáng hơn → công suất lớn hơn (P = A/t).",
           "en": "Increase the water flow: more energy chunks pass each second and the bulb glows brighter → more power (P = A/t)."
          },
          {
           "vi": "Đổi sang bóng đèn huỳnh quang: phần lớn năng lượng thành ánh sáng, ít thành nhiệt hơn → hiệu suất cao hơn (slide 14).",
           "en": "Swap to the fluorescent bulb: more of the energy becomes light and less becomes heat → higher efficiency (slide 14)."
          }
         ],
         "ghi": {
          "vi": "Có thể thay vòi nước bằng người đạp xe: đạp nhanh hơn thì công suất lớn hơn.",
          "en": "You can use the cyclist instead of the faucet: pedalling faster gives more power."
         }
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo công suất khi chạy lên cầu thang (thí nghiệm thật)",
          "en": "Measuring your power on a staircase (real experiment)"
         },
         "yt": "lptgTLsZINA",
         "nguon": "YouTube – kênh Beat Physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “What's Your Power Going Up a Staircase? (Power Lab🏃🏽‍♀️)”, tác giả “Beat Physics”",
         "ds": [
          {
           "vi": "Đo khối lượng m (cân), độ cao h của cầu thang (số bậc × chiều cao một bậc) và thời gian t (đồng hồ bấm giây).",
           "en": "Measure the mass m (scales), the height h of the stairs (number of steps × height of one step) and the time t (stopwatch)."
          },
          {
           "vi": "Tính A = mgh và P = A/t = mgh/t; so sánh đi bộ và chạy lên cùng cầu thang.",
           "en": "Work out A = mgh and P = A/t = mgh/t; compare walking and running up the same stairs."
          },
          {
           "vi": "Dùng cách đo này cho hoạt động “Ai có công suất lớn nhất?” (slide 16).",
           "en": "Use this method in the activity “Who is the most powerful?” (slide 16)."
          }
         ],
         "ghi": {
          "vi": "Đi cầu thang an toàn, không xô đẩy; không bắt buộc phải chạy.",
          "en": "Use the stairs safely, with no pushing; running is not required."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Power tells us how much energy is transferred every second.",
     "Công suất cho biết mỗi giây có bao nhiêu năng lượng được chuyển hoá."
    ],
    [
     "More water each second gives more energy each second, so the bulb is brighter.",
     "Mỗi giây nhiều nước hơn thì mỗi giây nhiều năng lượng hơn, nên đèn sáng hơn."
    ],
    [
     "In the video, students measure their mass, the height of the stairs and the time.",
     "Trong video, học sinh đo khối lượng, độ cao cầu thang và thời gian."
    ],
    [
     "Then they work out their power with P equals m g h over t.",
     "Sau đó các bạn tính công suất bằng P = mgh/t."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the bulb when you increase the water flow? Why?",
     "Đèn thay đổi thế nào khi tăng lưu lượng nước? Vì sao?",
     "It glows brighter: more energy is transferred each second (sáng hơn: mỗi giây chuyển hoá nhiều năng lượng hơn)."
    ],
    [
     "Which bulb wastes less energy as heat?",
     "Bóng đèn nào hao phí ít năng lượng thành nhiệt hơn?",
     "The fluorescent bulb (bóng huỳnh quang)."
    ],
    [
     "Walking or running up the same stairs: is the work different? Is the power different?",
     "Đi bộ hay chạy lên cùng cầu thang: công có khác không? Công suất có khác không?",
     "Same work (mgh), but running takes less time, so the power is bigger (công như nhau, chạy mất ít thời gian hơn nên công suất lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Write down the three quantities you must measure.",
     "Ghi ba đại lượng cần đo."
    ]
   ],
   "tu": [
    [
     "energy transfer",
     "/ˈenədʒi ˈtrænsfɜː(r)/",
     "sự chuyển hoá năng lượng"
    ],
    [
     "generator",
     "/ˈdʒenəreɪtə(r)/",
     "máy phát điện"
    ],
    [
     "light bulb",
     "/ˈlaɪt bʌlb/",
     "bóng đèn"
    ],
    [
     "stopwatch",
     "/ˈstɒpwɒtʃ/",
     "đồng hồ bấm giây"
    ]
   ],
   "meo": "Slide thêm, nối khái niệm công suất (công/năng lượng trong một đơn vị thời gian) với thí nghiệm. Mô phỏng: quan sát định tính, chưa đo số; tên nút theo giao diện PhET hiện tại, thầy/cô mở thử trước. Video chỉ kiểm tra được tiêu đề (oEmbed): thầy/cô xem trước. Video tiếng Anh: có thể tắt tiếng và tự thuyết minh. Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Không có mạng: bỏ qua, dùng luôn hoạt động đo leo cầu thang ở slide 16.",
   "them": true
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận dụng công thức tính công suất",
    "en": "Period 1 · Activity 2.2. Using the power formula"
   },
   "tieu": {
    "vi": "3. Liên hệ giữa công suất với lực và tốc độ",
    "en": "3. Power, force and speed"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "Lực F không đổi, cùng hướng chuyển động, điểm đặt đi được quãng đường s trong thời gian t:",
         "en": "A constant force F acts in the direction of motion. Its point of application moves a distance s in a time t:"
        }
       },
       {
        "p": {
         "vi": "P = A / t = F·s / t = F·(s / t)",
         "en": "P = A / t = F·s / t = F·(s / t)"
        }
       },
       {
        "ghiNho": [
         {
          "vi": "Công suất trung bình: **P = F·v** (v: tốc độ trung bình).",
          "en": "Average power: **P = F·v** (v: average speed)."
         },
         {
          "vi": "Công suất tức thời: **P = F·v** với v là tốc độ tức thời.",
          "en": "Instantaneous power: **P = F·v** with v the instantaneous speed."
         }
        ]
       },
       {
        "p": {
         "vi": "Với cùng một công suất: lực F lớn thì tốc độ v nhỏ và ngược lại.",
         "en": "For the same power: a bigger force F means a smaller speed v, and the other way round."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai24/xe-chay-deu.svg",
        "w": 520,
        "h": 350,
        "alt": "Xe chạy đều với v = 20 m/s, công suất 40 000 W",
        "chu": {
         "vi": "Xe chạy đều v = 20 m/s, động cơ 40 kW → lực kéo F = P / v = 2 000 N.",
         "en": "A car moves steadily at v = 20 m/s with a 40 kW engine → driving force F = P / v = 2 000 N."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Động cơ công suất 30 kW kéo xe chạy đều với tốc độ 15 m/s. Lực kéo của động cơ là",
       "en": "A 30 kW engine drives a car at a steady 15 m/s. The driving force is"
      },
      "chon": [
       {
        "vi": "2 000 N",
        "en": "2 000 N"
       },
       {
        "vi": "450 000 N",
        "en": "450 000 N"
       },
       {
        "vi": "2 N",
        "en": "2 N"
       },
       {
        "vi": "500 N",
        "en": "500 N"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F = P / v = 30 000 : 15 = 2 000 N.",
       "en": "F = P / v = 30 000 ÷ 15 = 2 000 N."
      }
     }
    }
   ],
   "giang": [
    [
     "Work is force times distance. Distance divided by time is speed.",
     "Công bằng lực nhân quãng đường. Quãng đường chia thời gian là tốc độ."
    ],
    [
     "So power equals force times speed.",
     "Vậy công suất bằng lực nhân tốc độ."
    ],
    [
     "With the same power, a big force means a small speed.",
     "Với cùng công suất, lực lớn thì tốc độ nhỏ."
    ]
   ],
   "hoiGV": [
    [
     "The car's speed is constant. How does the driving force compare with the resistive forces?",
     "Xe chạy đều. Lực kéo so với lực cản thế nào?",
     "They are equal (bằng nhau)."
    ]
   ],
   "lenh": [
    [
     "Derive the formula with me, step by step.",
     "Cùng thầy/cô suy ra công thức từng bước."
    ]
   ],
   "tu": [
    [
     "average power",
     "/ˈævərɪdʒ ˈpaʊə(r)/",
     "công suất trung bình"
    ],
    [
     "instantaneous power",
     "/ˌɪnstənˈteɪniəs ˈpaʊə(r)/",
     "công suất tức thời"
    ],
    [
     "driving force",
     "/ˈdraɪvɪŋ fɔːs/",
     "lực kéo (phát động)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo kế hoạch bài dạy của thầy (Hoạt động 3: công thức 24.2 công suất trung bình, 24.3 công suất tức thời). Công thức bị mất khi đọc, viết lại theo SGK. Hình dùng lại từ trang bài học (40 000 : 20 = 2 000 N)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Vận dụng công thức tính công suất",
    "en": "Period 1 · Activity 2.2. Using the power formula"
   },
   "tieu": {
    "vi": "Vì sao xe cần hộp số và líp nhiều tầng?",
    "en": "Why do vehicles need a gearbox and gears?"
   },
   "khoi": [
    {
     "hinh": "vl10-bai24/hop-so.svg",
     "w": 800,
     "h": 380,
     "alt": "Cùng công suất 6 kW: số nhỏ lực 3000 N tốc độ 2 m/s; số lớn lực 300 N tốc độ 20 m/s",
     "chu": {
      "vi": "Cùng công suất, số nhỏ cho lực kéo lớn, tốc độ nhỏ (số liệu minh hoạ).",
      "en": "With the same power, a low gear gives a big force and a small speed (illustrative numbers)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Câu 1 – Líp nhiều tầng (xe đạp thể thao):** đổi tầng líp làm thay đổi lực tác dụng và tốc độ của xe cho phù hợp với địa hình (lên dốc: lực lớn, chậm; đường bằng: nhẹ, nhanh).",
       "en": "**Question 1 – Multi-gear cassette (sports bike):** changing gears changes the force and the speed to suit the road (uphill: big force, slow; flat road: light, fast)."
      },
      {
       "vi": "**Câu 2 – Hộp số xe máy:** công suất động cơ gần như không đổi, P = F·v. Lên dốc hoặc ma sát lớn cần lực kéo lớn → phải giảm v → đi **số nhỏ**.",
       "en": "**Question 2 – Motorbike gearbox:** the engine power is almost constant, P = F·v. Uphill or with big friction we need a big force → v must be small → use a **low gear**."
      }
     ]
    }
   ],
   "giang": [
    [
     "The engine's power is almost the same. P equals F times v.",
     "Công suất động cơ gần như không đổi. P = F·v."
    ],
    [
     "Going uphill, we need a big force, so the speed must be small. We use a low gear.",
     "Lên dốc cần lực lớn nên tốc độ phải nhỏ. Ta đi số nhỏ."
    ],
    [
     "On a flat road, a small force is enough, so we can go fast in a high gear.",
     "Trên đường bằng, lực nhỏ là đủ nên có thể đi nhanh ở số lớn."
    ]
   ],
   "hoiGV": [
    [
     "Why do cyclists change gears before a hill?",
     "Vì sao người đi xe đạp thể thao chuyển líp trước khi lên dốc?",
     "To get a bigger force at a lower speed (để có lực lớn hơn với tốc độ nhỏ hơn)."
    ],
    [
     "Make a digital mind map: power – force – speed – gearbox.",
     "Làm sơ đồ tư duy số: công suất – lực – tốc độ – hộp số.",
     "Homework product, 3.1.NC1b (sản phẩm về nhà)."
    ]
   ],
   "lenh": [
    [
     "Discuss Questions 1 and 2 in your group.",
     "Thảo luận câu 1 và câu 2 trong nhóm."
    ]
   ],
   "tu": [
    [
     "low gear",
     "/ləʊ ɡɪə(r)/",
     "số nhỏ (số thấp)"
    ],
    [
     "high gear",
     "/haɪ ɡɪə(r)/",
     "số lớn (số cao)"
    ],
    [
     "uphill",
     "/ˌʌpˈhɪl/",
     "lên dốc"
    ],
    [
     "cassette",
     "/kəˈset/",
     "líp nhiều tầng"
    ]
   ],
   "meo": "Theo kế hoạch bài dạy của thầy (câu hỏi 1 líp xe đạp thể thao, câu hỏi 2 hộp số xe máy – Hình 24.2 SGK) và Phụ lục I (giải thích vì sao động cơ xe cần hộp số). Kế hoạch bài dạy chiếu video líp xe đạp – ở đây thay bằng sơ đồ (không video). Năng lực số 3.1.NC1b: giao sơ đồ tư duy số về nhà."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa công suất với lực và tốc độ",
    "en": "Period 2 · Activity 2.3. Power, force and speed"
   },
   "tieu": {
    "vi": "Câu hỏi 3: Động cơ thang máy",
    "en": "Question 3: A lift motor"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Động cơ một thang máy tác dụng lực kéo 20 000 N để thang máy chuyển động thẳng lên trên trong 10 s và đi được 18 m. Công suất trung bình của động cơ là",
       "en": "A lift motor pulls with a force of 20 000 N. The lift moves straight up 18 m in 10 s. The average power of the motor is"
      },
      "chon": [
       {
        "vi": "36 kW",
        "en": "36 kW"
       },
       {
        "vi": "3,6 kW",
        "en": "3.6 kW"
       },
       {
        "vi": "11 kW",
        "en": "11 kW"
       },
       {
        "vi": "1,1 kW",
        "en": "1.1 kW"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A = F·s = 20 000·18 = 360 000 J; P = A / t = 360 000 : 10 = 36 000 W = 36 kW. (Hoặc v = 18/10 = 1,8 m/s, P = F·v = 20 000·1,8 = 36 000 W.)",
       "en": "A = F·s = 20 000 × 18 = 360 000 J; P = A / t = 360 000 ÷ 10 = 36 000 W = 36 kW. (Or v = 18 ÷ 10 = 1.8 m/s, P = F·v = 20 000 × 1.8 = 36 000 W.)"
      }
     }
    }
   ],
   "giang": [
    [
     "There are two ways: work divided by time, or force times speed.",
     "Có hai cách: công chia thời gian, hoặc lực nhân tốc độ."
    ],
    [
     "Both give thirty-six kilowatts.",
     "Cả hai đều cho 36 ki-lô-oát."
    ]
   ],
   "hoiGV": [
    [
     "Which way is faster for this problem?",
     "Cách nào nhanh hơn cho bài này?",
     "Both are quick; P = F·v needs v = s/t first (cả hai đều nhanh)."
    ]
   ],
   "lenh": [
    [
     "Choose A, B, C or D. Show me with your fingers.",
     "Chọn A, B, C hoặc D. Giơ ngón tay."
    ]
   ],
   "tu": [
    [
     "lift",
     "/lɪft/",
     "thang máy (Anh–Anh)"
    ],
    [
     "motor",
     "/ˈməʊtə(r)/",
     "động cơ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo kế hoạch bài dạy của thầy (câu hỏi 3, đáp án A: 36 kW). Đã tính lại."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa công suất với lực và tốc độ",
    "en": "Period 2 · Activity 2.3. Power, force and speed"
   },
   "tieu": {
    "vi": "Câu hỏi 4: Ô tô lên dốc",
    "en": "Question 4: A car going uphill"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ô tô khối lượng 1 tấn hoạt động với công suất 5 kW, chuyển động thẳng đều với tốc độ 54 km/h trên đường ngang thì lên dốc. Động cơ phải hoạt động với công suất bao nhiêu để lên dốc với tốc độ như cũ? Hệ số ma sát không đổi, dốc nghiêng α = 2,3° so với phương ngang, g = 10 m/s².",
      "en": "A 1-tonne car runs at 5 kW and moves steadily at 54 km/h on a level road. Then it goes up a slope. What power does the engine need to go up at the same speed? Friction stays the same; the slope is α = 2.3° to the horizontal; g = 10 m/s²."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi: m = 1 000 kg; P₁ = 5 000 W; v = 54 km/h = 15 m/s.",
       "en": "Convert: m = 1 000 kg; P₁ = 5 000 W; v = 54 km/h = 15 m/s."
      },
      {
       "vi": "Đường ngang, chạy đều: F₁ = F_ms = P₁ / v = 5 000 : 15 ≈ 333,3 N → μ = F_ms / (mg) = 333,3 : 10 000 ≈ 0,033.",
       "en": "Level road, steady speed: F₁ = friction = P₁ / v = 5 000 ÷ 15 ≈ 333.3 N → μ = 333.3 ÷ 10 000 ≈ 0.033."
      },
      {
       "vi": "Lên dốc, chạy đều: F₂ = μmg·cos α + mg·sin α = 333,3·cos 2,3° + 10 000·sin 2,3° ≈ 333,1 + 401,3 ≈ 734,4 N.",
       "en": "Uphill, steady speed: F₂ = μmg·cos α + mg·sin α = 333.3 × cos 2.3° + 10 000 × sin 2.3° ≈ 333.1 + 401.3 ≈ 734.4 N."
      },
      {
       "vi": "P₂ = F₂·v ≈ 734,4·15 ≈ **11 016 W ≈ 11 kW**.",
       "en": "P₂ = F₂·v ≈ 734.4 × 15 ≈ **11 016 W ≈ 11 kW**."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "On the level road, the driving force equals friction.",
     "Trên đường ngang, lực kéo bằng lực ma sát."
    ],
    [
     "Going uphill, the engine must also beat the part of the weight along the slope.",
     "Khi lên dốc, động cơ phải thắng thêm thành phần trọng lực dọc theo dốc."
    ],
    [
     "So the power must be more than twice as big.",
     "Vì vậy công suất phải lớn hơn gấp đôi."
    ]
   ],
   "hoiGV": [
    [
     "On a level road at constant speed, is the driving force equal to friction?",
     "Xe chạy đều trên đường ngang, lực kéo có bằng lực ma sát không?",
     "Yes – the net force is zero (có, hợp lực bằng 0)."
    ],
    [
     "Which forces act on the car on the slope?",
     "Trên dốc, những lực nào tác dụng lên xe?",
     "Weight, normal force, friction, driving force (trọng lực, phản lực, ma sát, lực kéo)."
    ]
   ],
   "lenh": [
    [
     "Draw the forces on the car first.",
     "Vẽ các lực tác dụng lên xe trước."
    ]
   ],
   "tu": [
    [
     "slope",
     "/sləʊp/",
     "con dốc"
    ],
    [
     "level road",
     "/ˈlevl rəʊd/",
     "đường nằm ngang"
    ],
    [
     "at constant speed",
     "/ət ˈkɒnstənt spiːd/",
     "với tốc độ không đổi"
    ]
   ],
   "meo": "Theo kế hoạch bài dạy của thầy (câu hỏi 4, có gợi ý: lực kéo bằng ma sát khi chạy đều trên đường ngang; phân tích lực trên dốc). Góc dốc bị mất khi đọc → dựng lại α = 2,3° (khớp kết quả 734,38 N và 11 015,7 W trong kế hoạch bài dạy). Đã tính lại bằng máy: F₂ = 734,38 N; P₂ = 11 015,7 W. Lớp yếu: cho làm ở nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Liên hệ giữa công suất với lực và tốc độ",
    "en": "Period 2 · Activity 2.3. Power, force and speed"
   },
   "tieu": {
    "vi": "Công suất có ích, công suất toàn phần và hiệu suất",
    "en": "Useful power, total power and efficiency"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Máy nhận công suất toàn phần P_tp, chỉ một phần là công suất có ích P_ci; phần còn lại hao phí (thành nhiệt do ma sát…).",
       "en": "A machine takes in total power P_tp; only part of it is useful power P_ci; the rest is wasted (as heat from friction…)."
      },
      {
       "vi": "**Hiệu suất: H = P_ci / P_tp · 100%** (H < 100%).",
       "en": "**Efficiency: H = P_ci / P_tp × 100%** (H < 100%)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ.** Động cơ của tời điện nhận công suất 1,5 kW, kéo thùng hàng 120 kg đi lên đều với tốc độ 1 m/s (g = 10 m/s²).",
      "en": "**Example.** An electric winch motor takes in 1.5 kW. It lifts a 120 kg crate at a steady 1 m/s (g = 10 m/s²)."
     }
    },
    {
     "ds": [
      {
       "vi": "P_ci = F·v = mg·v = 120·10·1 = 1 200 W.",
       "en": "P_ci = F·v = mg·v = 120 × 10 × 1 = 1 200 W."
      },
      {
       "vi": "H = 1 200 : 1 500 · 100% = **80%**; công suất hao phí 300 W.",
       "en": "H = 1 200 ÷ 1 500 × 100% = **80%**; 300 W is wasted."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một ròng rọc có ma sát. So với công suất kéo dây của người, công suất có ích (nâng vật) thế nào?",
       "en": "A pulley has friction. Compared with the power of the person pulling the rope, the useful power (lifting the load) is"
      },
      "chon": [
       {
        "vi": "Nhỏ hơn",
        "en": "smaller"
       },
       {
        "vi": "Bằng",
        "en": "equal"
       },
       {
        "vi": "Lớn hơn",
        "en": "bigger"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một phần công suất bị hao phí do ma sát nên P_ci < P_tp.",
       "en": "Part of the power is wasted by friction, so P_ci < P_tp."
      }
     }
    }
   ],
   "giang": [
    [
     "No machine is perfect. Some power is always wasted as heat.",
     "Không có máy nào hoàn hảo. Luôn có một phần công suất hao phí thành nhiệt."
    ],
    [
     "Efficiency is useful power divided by total power.",
     "Hiệu suất bằng công suất có ích chia công suất toàn phần."
    ]
   ],
   "hoiGV": [
    [
     "How can we make a pulley more efficient?",
     "Làm sao tăng hiệu suất của ròng rọc?",
     "Oil it to reduce friction; use a lighter pulley (tra dầu, giảm ma sát)."
    ]
   ],
   "lenh": [
    [
     "Calculate the wasted power.",
     "Tính công suất hao phí."
    ]
   ],
   "tu": [
    [
     "useful power",
     "/ˈjuːsfl ˈpaʊə(r)/",
     "công suất có ích"
    ],
    [
     "total power",
     "/ˈtəʊtl ˈpaʊə(r)/",
     "công suất toàn phần"
    ],
    [
     "winch",
     "/wɪntʃ/",
     "tời"
    ]
   ],
   "meo": "Theo Phụ lục I (năng lực: phân tích hiệu suất của hệ cơ học như ròng rọc, động cơ qua công suất có ích và toàn phần). Ví dụ do người soạn thêm, đã tính lại (1 200/1 500 = 80%). Hiệu suất học kĩ ở Bài 26 – ở đây giới thiệu ngắn."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập",
    "en": "Practice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "**Bài 1.** Một rơ moóc kéo bao cát khối lượng 10 kg lên cao 5 m trong 1 phút 40 giây. Công suất trung bình của lực kéo (g = 9,8 m/s²) bằng",
       "en": "**Problem 1.** A trailer winch lifts a 10 kg bag of sand 5 m in 1 min 40 s. The average power of the pulling force (g = 9.8 m/s²) is"
      },
      "chon": [
       {
        "vi": "4,9 W",
        "en": "4.9 W"
       },
       {
        "vi": "49 W",
        "en": "49 W"
       },
       {
        "vi": "490 W",
        "en": "490 W"
       },
       {
        "vi": "0,5 W",
        "en": "0.5 W"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "t = 100 s; A = mgh = 10·9,8·5 = 490 J; P = 490 : 100 = 4,9 W.",
       "en": "t = 100 s; A = mgh = 10 × 9.8 × 5 = 490 J; P = 490 ÷ 100 = 4.9 W."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "**Bài 2.** Đơn vị nào **không** phải đơn vị công suất?",
       "en": "**Problem 2.** Which unit is **not** a unit of power?"
      },
      "chon": [
       {
        "vi": "kWh",
        "en": "kWh"
       },
       {
        "vi": "W",
        "en": "W"
       },
       {
        "vi": "J/s",
        "en": "J/s"
       },
       {
        "vi": "HP",
        "en": "HP"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "kWh là đơn vị năng lượng (công).",
       "en": "kWh is a unit of energy (work)."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "**Bài 3.** Cần cẩu nâng kiện hàng 500 kg lên cao 12 m trong 20 s (g = 10 m/s²). Công suất của cần cẩu là",
       "en": "**Problem 3.** A crane lifts a 500 kg load 12 m in 20 s (g = 10 m/s²). Its power is"
      },
      "chon": [
       {
        "vi": "3 000 W",
        "en": "3 000 W"
       },
       {
        "vi": "300 W",
        "en": "300 W"
       },
       {
        "vi": "60 000 W",
        "en": "60 000 W"
       },
       {
        "vi": "6 000 W",
        "en": "6 000 W"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A = 500·10·12 = 60 000 J; P = 60 000 : 20 = 3 000 W.",
       "en": "A = 500 × 10 × 12 = 60 000 J; P = 60 000 ÷ 20 = 3 000 W."
      }
     }
    }
   ],
   "giang": [
    [
     "Three quick problems. Remember: time in seconds!",
     "Ba bài nhanh. Nhớ đổi thời gian ra giây!"
    ]
   ],
   "hoiGV": [
    [
     "How many seconds are in one minute forty seconds?",
     "1 phút 40 giây là bao nhiêu giây?",
     "100 s."
    ]
   ],
   "lenh": [
    [
     "You have three minutes.",
     "Các em có ba phút."
    ]
   ],
   "tu": [
    [
     "trailer",
     "/ˈtreɪlə(r)/",
     "rơ moóc"
    ],
    [
     "load",
     "/ləʊd/",
     "kiện hàng, tải"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp. — Bài 1 theo kế hoạch bài dạy của thầy (rơ moóc kéo bao cát, đáp số 4,9 W – đã tính lại). Bài 2, 3 do người soạn thêm. Có thể chơi trên Quizizz/PowerPoint tương tác như kế hoạch bài dạy (năng lực số 2.1.NC1a trong kế hoạch bài dạy)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Hoạt động: Ai có công suất lớn nhất khi lên cầu thang?",
    "en": "Activity: Who has the most power on the stairs?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Dụng cụ: thước dây, đồng hồ bấm giây (điện thoại), cân điện tử.",
          "en": "Equipment: a tape measure, a stopwatch (phone), electronic scales."
         },
         {
          "vi": "Đo khối lượng m của từng bạn; đo độ cao h từ sàn đến bậc cao nhất (đo một bậc rồi nhân số bậc).",
          "en": "Measure each student's mass m; measure the height h from the floor to the top step (measure one step and multiply)."
         },
         {
          "vi": "Bấm giờ t khi đi (chạy an toàn) lên cầu thang.",
          "en": "Time t for each student going up the stairs (safely!)."
         },
         {
          "vi": "Tính A = mgh (g = 10 m/s²) và P = A / t trong bảng tính: `=B2*10*C2`, `=E2/D2`; vẽ biểu đồ cột so sánh P. **[1.3.NC1a]**",
          "en": "Calculate A = mgh (g = 10 m/s²) and P = A / t in a spreadsheet: `=B2*10*C2`, `=E2/D2`; draw a bar chart to compare P. **[1.3.NC1a]**"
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
           "vi": "Tên",
           "en": "Name"
          },
          {
           "vi": "m (kg)",
           "en": "m (kg)"
          },
          {
           "vi": "h (m)",
           "en": "h (m)"
          },
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "A (J)",
           "en": "A (J)"
          },
          {
           "vi": "P (W)",
           "en": "P (W)"
          }
         ],
         "hang": [
          [
           {
            "vi": "Hà",
            "en": "Ha"
           },
           {
            "vi": "45",
            "en": "45"
           },
           {
            "vi": "6",
            "en": "6"
           },
           {
            "vi": "8",
            "en": "8"
           },
           {
            "vi": "2 700",
            "en": "2 700"
           },
           {
            "vi": "337,5",
            "en": "337.5"
           }
          ],
          [
           {
            "vi": "Minh",
            "en": "Minh"
           },
           {
            "vi": "55",
            "en": "55"
           },
           {
            "vi": "6",
            "en": "6"
           },
           {
            "vi": "12",
            "en": "12"
           },
           {
            "vi": "3 300",
            "en": "3 300"
           },
           {
            "vi": "275",
            "en": "275"
           }
          ],
          [
           {
            "vi": "Lan",
            "en": "Lan"
           },
           {
            "vi": "50",
            "en": "50"
           },
           {
            "vi": "6",
            "en": "6"
           },
           {
            "vi": "15",
            "en": "15"
           },
           {
            "vi": "3 000",
            "en": "3 000"
           },
           {
            "vi": "200",
            "en": "200"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Số liệu minh hoạ → Hà có công suất lớn nhất, Lan nhỏ nhất (dù Minh thực hiện công lớn nhất).",
         "en": "Illustrative data → Ha has the most power and Lan the least (although Minh does the most work)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Who is the most powerful student in our class? Let's measure!",
     "Bạn nào trong lớp có công suất lớn nhất? Cùng đo nhé!"
    ],
    [
     "Measure your mass, the height of the stairs and your time.",
     "Đo khối lượng, độ cao cầu thang và thời gian của em."
    ],
    [
     "Minh does the most work, but Ha is the most powerful.",
     "Minh thực hiện công nhiều nhất nhưng Hà có công suất lớn nhất."
    ]
   ],
   "hoiGV": [
    [
     "Why do we only need the height, not the length of the stairs?",
     "Vì sao chỉ cần độ cao, không cần chiều dài cầu thang?",
     "The force against gravity is vertical (Lesson 23: A = F·h)."
    ],
    [
     "Is your measured power the real power of your body?",
     "Công suất đo được có phải toàn bộ công suất cơ thể em không?",
     "No – it is only the useful part; the body also wastes energy as heat (chỉ là phần có ích)."
    ]
   ],
   "lenh": [
    [
     "Do not push or run too fast on the stairs.",
     "Không xô đẩy, không chạy quá nhanh trên cầu thang."
    ],
    [
     "Type your data into the shared spreadsheet.",
     "Nhập số liệu vào bảng tính chung."
    ]
   ],
   "tu": [
    [
     "tape measure",
     "/teɪp ˈmeʒə(r)/",
     "thước dây"
    ],
    [
     "bar chart",
     "/bɑː tʃɑːt/",
     "biểu đồ cột"
    ],
    [
     "scales",
     "/skeɪlz/",
     "cái cân"
    ]
   ],
   "meo": "Theo kế hoạch bài dạy của thầy (phiếu học tập số 2 “Ai là người đi nhanh nhất”, hoạt động trải nghiệm “Ai là người có công suất lớn nhất”, nhập dữ liệu vào Excel/Google Sheets, vẽ biểu đồ). Bảng là số liệu minh hoạ (45·10·6 = 2 700 J, 2 700/8 = 337,5 W; 55·10·6 = 3 300 J, /12 = 275 W; 50·10·6 = 3 000 J, /15 = 200 W). Trên lớp làm mẫu với số liệu minh hoạ; đo thật làm ngoài giờ, an toàn cầu thang."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Chọn thiết bị có công suất phù hợp để tiết kiệm điện",
    "en": "Activity: Choose devices with the right power to save electricity"
   },
   "khoi": [
    {
     "p": {
      "vi": "Lập bảng tính thông số các đồ điện trong nhà em: tên, công suất (W, đọc trên nhãn), số giờ dùng mỗi ngày → điện năng mỗi tháng (kWh) = P(kW) × giờ/ngày × 30. **[1.3.NC1a]**",
      "en": "Make a spreadsheet of the electrical devices at home: name, power (W, from the label), hours of use per day → energy per month (kWh) = P (kW) × hours per day × 30. **[1.3.NC1a]**"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Công suất",
        "en": "Power"
       },
       {
        "vi": "Giờ/ngày",
        "en": "Hours/day"
       },
       {
        "vi": "kWh/tháng",
        "en": "kWh/month"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bóng đèn sợi đốt",
         "en": "Filament bulb"
        },
        {
         "vi": "60 W",
         "en": "60 W"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "0,06·5·30 = 9",
         "en": "0.06 × 5 × 30 = 9"
        }
       ],
       [
        {
         "vi": "Bóng đèn LED (sáng tương đương)",
         "en": "LED bulb (similar brightness)"
        },
        {
         "vi": "9 W",
         "en": "9 W"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "0,009·5·30 = 1,35",
         "en": "0.009 × 5 × 30 = 1.35"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Dùng trang so sánh sản phẩm hoặc nhãn năng lượng để chọn thiết bị cùng chức năng nhưng công suất nhỏ hơn, hiệu suất cao hơn. **[5.2.NC1b]**",
       "en": "Use product comparison websites or energy labels to choose devices that do the same job with less power and higher efficiency. **[5.2.NC1b]**"
      },
      {
       "vi": "Làm sơ đồ tư duy số “Vì sao xe cần hộp số?” (slide 11). **[3.1.NC1b]**",
       "en": "Make a digital mind map “Why do vehicles need a gearbox?” (slide 11). **[3.1.NC1b]**"
      }
     ]
    }
   ],
   "giang": [
    [
     "Read the power on the labels of devices at home.",
     "Đọc công suất trên nhãn các thiết bị ở nhà."
    ],
    [
     "An LED bulb uses much less energy than a filament bulb for the same light.",
     "Bóng LED tiêu thụ ít năng lượng hơn nhiều so với bóng sợi đốt cho cùng độ sáng."
    ]
   ],
   "hoiGV": [
    [
     "How many times less energy does the LED bulb use here?",
     "Ở đây bóng LED tiêu thụ ít hơn bao nhiêu lần?",
     "9 ÷ 1.35 ≈ 6.7 times (khoảng 6,7 lần)."
    ],
    [
     "Is the most powerful device always the best choice?",
     "Thiết bị công suất lớn nhất có luôn là lựa chọn tốt nhất không?",
     "No – choose a power that fits the need (không, chọn công suất phù hợp nhu cầu)."
    ]
   ],
   "lenh": [
    [
     "At home, list at least five devices with their power.",
     "Ở nhà, liệt kê ít nhất năm thiết bị và công suất của chúng."
    ]
   ],
   "tu": [
    [
     "energy label",
     "/ˈenədʒi ˈleɪbl/",
     "nhãn năng lượng"
    ],
    [
     "filament bulb",
     "/ˈfɪləmənt bʌlb/",
     "bóng đèn sợi đốt"
    ],
    [
     "mind map",
     "/maɪnd mæp/",
     "sơ đồ tư duy"
    ]
   ],
   "meo": "Hoạt động theo năng lực số 1.3.NC1a, 5.2.NC1b, 3.1.NC1b của Phụ lục I/III và phẩm chất “chăm chỉ tìm hiểu thông số kĩ thuật, chọn thiết bị có công suất phù hợp”. Số liệu đèn là minh hoạ (đã tính lại: 9 kWh và 1,35 kWh). Trên lớp làm mẫu 2 dòng; bảng tính của gia đình làm ở nhà. Không có mạng: đọc nhãn thiết bị thật, tính bằng máy tính cầm tay."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI tối ưu công suất và kiểm chứng câu trả lời của AI",
    "en": "AI for the best power, and checking AI answers"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**AI điều chỉnh công suất [NLa, NLc]:**",
         "en": "**AI adjusts power [NLa, NLc]:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Thu thập dữ liệu: công suất định mức, nhiệt độ phòng, số người, giờ dùng (cảm biến, đồng hồ điện thông minh).",
          "en": "Collect data: power rating, room temperature, number of people, hours of use (sensors, smart meters)."
         },
         {
          "vi": "AI học từ dữ liệu → dự báo nhu cầu → tự giảm, tăng công suất (điều hoà biến tần, đèn tự tắt khi phòng trống).",
          "en": "AI learns from the data → predicts the need → lowers or raises the power (inverter air conditioners, lights that switch off in empty rooms)."
         },
         {
          "vi": "Lưới điện thông minh: cân bằng công suất phát (điện mặt trời, gió) và công suất tiêu thụ, giảm lãng phí.",
          "en": "Smart grids: balance the power produced (solar, wind) and the power used, so less is wasted."
         },
         {
          "vi": "So sánh: hệ thống truyền thống chạy hết công suất; hệ thống có AI chỉ dùng công suất cần thiết.",
          "en": "Compare: a normal system runs at full power; an AI system uses only the power it needs."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "Hỏi AI: “Điều hoà 1 kW chạy 8 giờ tiêu thụ bao nhiêu điện năng?” Câu trả lời mẫu (giáo viên soạn để minh hoạ): “Điều hoà tiêu thụ 8 kW.”",
         "en": "Ask an AI: “How much energy does a 1 kW air conditioner use in 8 hours?” Sample answer (written by the teacher for practice): “It uses 8 kW.”"
        }
       },
       {
        "p": {
         "vi": "Lỗi: nhầm đơn vị công suất (kW) với đơn vị năng lượng. Đúng: A = P·t = 1 kW × 8 h = **8 kWh = 2,88·10⁷ J**.",
         "en": "Error: it mixes up a unit of power (kW) with a unit of energy. Correct: A = P·t = 1 kW × 8 h = **8 kWh = 2.88 × 10⁷ J**."
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Vì sao điều hoà có AI (biến tần) thường tốn ít điện hơn?",
          "en": "Why does an AI (inverter) air conditioner usually use less electricity?"
         },
         "chon": [
          {
           "vi": "Nó điều chỉnh công suất theo nhu cầu, không luôn chạy hết công suất",
           "en": "It adjusts its power to the need and does not always run at full power"
          },
          {
           "vi": "Nó tạo ra năng lượng từ hư không",
           "en": "It makes energy from nothing"
          },
          {
           "vi": "Nó có công suất định mức lớn hơn",
           "en": "It has a bigger power rating"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Điện năng A = P·t: giảm P khi không cần thiết thì A giảm.",
          "en": "Energy A = P·t: lowering P when it is not needed makes A smaller."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "AI collects data and changes the power of machines to save energy.",
     "AI thu thập dữ liệu và thay đổi công suất máy móc để tiết kiệm năng lượng."
    ],
    [
     "But AI can mix up kilowatts and kilowatt-hours. Always check the units.",
     "Nhưng AI có thể nhầm ki-lô-oát với ki-lô-oát giờ. Luôn kiểm tra đơn vị."
    ]
   ],
   "hoiGV": [
    [
     "What data does an AI need to control an air conditioner?",
     "AI cần dữ liệu gì để điều khiển máy điều hoà?",
     "Temperature, time, number of people, power rating (nhiệt độ, thời gian, số người, công suất)."
    ],
    [
     "Why is saving power good for the environment?",
     "Vì sao tiết kiệm công suất tốt cho môi trường?",
     "Less fuel burnt in power plants, less pollution (ít đốt nhiên liệu, ít ô nhiễm)."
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
     "inverter",
     "/ɪnˈvɜːtə(r)/",
     "biến tần"
    ],
    [
     "smart meter",
     "/smɑːt ˈmiːtə(r)/",
     "công tơ điện thông minh"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (vai trò AI tối ưu công suất vận hành, quản lí lưới điện thông minh) và khung 3439 NLc (quy trình thu thập dữ liệu thông số kĩ thuật để AI dự báo công suất tối ưu; so sánh hệ thống truyền thống và có AI), NLa (AI điều chỉnh công suất, phát triển bền vững). Câu trả lời “AI” là mẫu giáo viên soạn có cài lỗi – không cần mạng. Đã tính lại: 8 kWh × 3,6·10⁶ = 2,88·10⁷ J."
  },
  {
   "phut": 6,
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
         "vi": "Đơn vị của công suất trong hệ SI là gì?",
         "en": "What is the SI unit of power?"
        },
        "chon": [
         "oát (W) / watt (W)",
         "jun (J) / joule (J)",
         "niutơn (N) / newton (N)",
         "kWh"
        ],
        "dung": 0,
        "dap": {
         "vi": "Oát: 1 W = 1 J/s.",
         "en": "The watt: 1 W = 1 J/s."
        }
       },
       {
        "cau": {
         "vi": "Máy thực hiện công 1 200 J trong 4 s. Công suất?",
         "en": "A machine does 1 200 J of work in 4 s. What is its power?"
        },
        "chon": [
         "300 W",
         "4 800 W",
         "1 196 W",
         "0,003 W / 0.003 W"
        ],
        "dung": 0,
        "dap": {
         "vi": "P = 1 200 : 4 = 300 W.",
         "en": "P = 1 200 ÷ 4 = 300 W."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: P = F·v",
         "en": "Read aloud in English: P = F·v"
        },
        "dap": {
         "vi": "“Power equals force times speed (velocity).”",
         "en": "“Power equals force times speed (velocity).”"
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
         "vi": "Vì sao lên dốc phải về số nhỏ?",
         "en": "Why do we use a low gear to go uphill?"
        },
        "dap": {
         "vi": "P = F·v gần như không đổi; cần lực kéo lớn nên tốc độ phải nhỏ.",
         "en": "P = F·v is almost constant; we need a big force, so the speed must be small."
        }
       },
       {
        "cau": {
         "vi": "Xe chạy đều 10 m/s, lực kéo 500 N. Công suất động cơ?",
         "en": "A car moves steadily at 10 m/s with a driving force of 500 N. What is the engine power?"
        },
        "chon": [
         "5 000 W",
         "50 W",
         "510 W",
         "50 000 W"
        ],
        "dung": 0,
        "dap": {
         "vi": "P = F·v = 500·10 = 5 000 W.",
         "en": "P = F·v = 500 × 10 = 5 000 W."
        }
       },
       {
        "cau": {
         "vi": "Bếp điện 2 kW dùng 30 phút tiêu thụ bao nhiêu kWh?",
         "en": "A 2 kW electric cooker is used for 30 minutes. How many kWh does it use?"
        },
        "chon": [
         "1 kWh",
         "60 kWh",
         "4 kWh",
         "0,25 kWh / 0.25 kWh"
        ],
        "dung": 0,
        "dap": {
         "vi": "A = 2 kW × 0,5 h = 1 kWh.",
         "en": "A = 2 kW × 0.5 h = 1 kWh."
        }
       },
       {
        "cau": {
         "vi": "Động cơ nhận 2 000 W, công suất có ích 1 500 W. Hiệu suất?",
         "en": "A motor takes in 2 000 W; its useful power is 1 500 W. What is its efficiency?"
        },
        "chon": [
         "75%",
         "133%",
         "25%",
         "50%"
        ],
        "dung": 0,
        "dap": {
         "vi": "H = 1 500 : 2 000 = 75%.",
         "en": "H = 1 500 ÷ 2 000 = 75%."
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
   "meo": "Ôn các ý chính của bài. Đã tính lại mọi đáp số (1 200/4 = 300 W; 500·10 = 5 000 W; 2·0,5 = 1 kWh; 1 500/2 000 = 75%). Kế hoạch bài dạy dùng Quizizz – trò này thay thế được khi không có mạng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: công suất của em khi lên cầu thang",
    "en": "Period 2 · Activity 4. Application: your power when climbing stairs"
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
        "power",
        "công suất"
       ],
       [
        "watt",
        "oát"
       ],
       [
        "horsepower",
        "mã lực"
       ],
       [
        "gearbox",
        "hộp số"
       ],
       [
        "driving force",
        "lực kéo (phát động)"
       ],
       [
        "useful power",
        "công suất có ích"
       ],
       [
        "efficiency",
        "hiệu suất"
       ],
       [
        "power rating",
        "công suất định mức"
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
     "What is the difference between work and power?",
     "Công và công suất khác nhau thế nào?",
     "Work is energy transferred (J); power is how fast it is transferred (W)."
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
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ. — Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Theo tài liệu tập huấn: 3 cặp thẻ power, watt, horsepower là từ khoá của bảng từ vựng (slide 4) – dùng làm phần kiểm tra nhanh từ vựng cuối bài."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: công suất của em khi lên cầu thang",
    "en": "Period 2 · Activity 4. Application: your power when climbing stairs"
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
        "vi": "Máy thực hiện công lớn hơn thì luôn có công suất lớn hơn.",
        "en": "A machine that does more work always has more power.",
        "dung": false,
        "giai": {
         "vi": "Sai. Còn phụ thuộc thời gian: P = A / t.",
         "en": "False. It also depends on the time: P = A / t."
        }
       },
       {
        "vi": "1 W = 1 J/s.",
        "en": "1 W = 1 J/s.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "kWh là đơn vị công suất.",
        "en": "The kWh is a unit of power.",
        "dung": false,
        "giai": {
         "vi": "Sai. kWh là đơn vị năng lượng (công).",
         "en": "False. The kWh is a unit of energy (work)."
        }
       },
       {
        "vi": "Với cùng công suất, lực kéo càng lớn thì tốc độ càng nhỏ.",
        "en": "For the same power, the bigger the force, the smaller the speed.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì P = F·v.",
         "en": "True, because P = F·v."
        }
       },
       {
        "vi": "Hiệu suất của một máy có thể lớn hơn 100%.",
        "en": "The efficiency of a machine can be more than 100%.",
        "dung": false,
        "giai": {
         "vi": "Sai. Luôn có hao phí nên H < 100%.",
         "en": "False. Some energy is always wasted, so H < 100%."
        }
       },
       {
        "vi": "Xe đi số nhỏ khi lên dốc để có lực kéo lớn.",
        "en": "A vehicle uses a low gear uphill to get a big driving force.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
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
    "vi": "Tiết 2 · HĐ4. Vận dụng: công suất của em khi lên cầu thang",
    "en": "Period 2 · Activity 4. Application: your power when climbing stairs"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Công suất: tốc độ sinh công, **P = A / t**; đơn vị W (1 W = 1 J/s); kWh là đơn vị năng lượng.",
       "en": "Power: the rate of doing work, **P = A / t**; unit W (1 W = 1 J/s); the kWh is a unit of energy."
      },
      {
       "vi": "Công là “bao nhiêu” năng lượng; công suất là “nhanh hay chậm”.",
       "en": "Work is “how much” energy; power is “how fast”."
      },
      {
       "vi": "**P = F·v**: cùng công suất, lực lớn thì tốc độ nhỏ → hộp số, líp xe đạp.",
       "en": "**P = F·v**: with the same power, a big force means a small speed → gearboxes, bike gears."
      },
      {
       "vi": "Hiệu suất **H = P_ci / P_tp** < 100%.",
       "en": "Efficiency **H = P_ci / P_tp** < 100%."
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
       "vi": "Bảng tính công suất – điện năng các thiết bị trong nhà; sơ đồ tư duy số về hộp số (slide 11, 17).",
       "en": "A spreadsheet of the power and energy use of your home devices; a digital mind map about gearboxes (slides 11, 17)."
      },
      {
       "vi": "Đo công suất của em khi lên cầu thang ở nhà (slide 16), nộp bảng số liệu.",
       "en": "Measure your power on the stairs at home (slide 16) and hand in your data."
      },
      {
       "vi": "Máy bơm đưa 1 500 kg nước lên bể cao 10 m trong 5 phút (g = 10 m/s²). Tính công suất có ích. (Đáp số: 500 W)",
       "en": "A pump lifts 1 500 kg of water to a tank 10 m high in 5 minutes (g = 10 m/s²). Find the useful power. (Answer: 500 W)"
      },
      {
       "vi": "Đọc trước Bài 25. Động năng, thế năng.",
       "en": "Read Lesson 25. Kinetic energy and potential energy."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Power is work divided by time.",
     "Cùng tổng kết. Công suất bằng công chia thời gian."
    ],
    [
     "Power also equals force times speed.",
     "Công suất cũng bằng lực nhân tốc độ."
    ],
    [
     "Next lesson: kinetic energy and potential energy. Thank you, class!",
     "Bài sau: động năng và thế năng. Cảm ơn cả lớp!"
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of power?",
     "Đơn vị của công suất là gì?",
     "The watt, W (oát)."
    ],
    [
     "Why do we use a low gear uphill?",
     "Vì sao lên dốc đi số nhỏ?",
     "To get a bigger force (P = F·v)."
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
   "meo": "Tổng kết theo kế hoạch bài dạy của thầy (hướng dẫn về nhà: hoàn thành “Em có thể”, xem trước Bài 25) và Phụ lục I. Bài máy bơm đã tính lại: A = 1 500·10·10 = 150 000 J; t = 300 s; P = 500 W. Trang bai/vl10-b24-cong-suat có câu tự kiểm tra và đề luyện tập Bài 24 để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 25. Động năng, thế năng.",
      "en": "See you in Lesson 25. Kinetic energy, potential energy."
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
