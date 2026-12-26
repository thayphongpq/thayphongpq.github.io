/* Bài giảng song ngữ – Bài 24. Công suất – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai24.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: A = Fs·cosα; 𝒫 = A/t; 𝒫 tức thời = Fv·cosα. m = 8 kg, μ = 0,2, α = 30°, s = 2 m, g = 9,78: F = 30 N → t ≈ 1,55 s, A ≈ 52,0 J, 𝒫 ≈ 33,5 W; F = 40 N → t ≈ 1,18 s, A ≈ 69,3 J, 𝒫 ≈ 58,7 W; F = 50 N → t ≈ 0,99 s, A ≈ 86,6 J, 𝒫 ≈ 87,5 W. AI sai: 𝒫 = A·t.
   Bài cũ vl10-bai24 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai24-moi",
 "tomTat": "../#/bai/bai-24-cong-suat",
 "tieuDe": {
  "vi": "Bài 24. Công suất (khung Góc Lý Tin)",
  "en": "Lesson 24. Power (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 23 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Cầu thang của trường, thước dây đo chiều cao bậc, đồng hồ bấm giây; cân sức khoẻ.",
     "en": "The school staircase, a tape measure for step height, a stopwatch and bathroom scales."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về làm việc nhanh hay chậm; dự đoán.",
     "en": "Spark curiosity about working fast or slow; predict."
    },
    "noiDung": {
     "vi": "Video đo công suất chạy cầu thang; câu dự đoán.",
     "en": "Stair-running power video; prediction question."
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
     "vi": "Đo t, A khi đổi F (giữ s, α, m, μ).",
     "en": "Measure t and A while changing F (keeping s, α, m, μ)."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-cong-suat; bảng số liệu.",
     "en": "Simulation vl10-cong-suat; data table."
    },
    "sanPham": {
     "vi": "Bảng F, t, A, 𝒫.",
     "en": "A table of F, t, A, 𝒫."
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
     "vi": "Tính 𝒫 = A/t, vẽ 𝒫 theo F; tính 𝒫 tức thời cuối quãng đường.",
     "en": "Work out 𝒫 = A/t, plot it against F; work out the instantaneous power at the end."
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
     "vi": "Kiến thức: công suất",
     "en": "Explain: power"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu công suất, đơn vị, 𝒫 = Fv song ngữ; giải ví dụ.",
     "en": "State power, its unit and 𝒫 = Fv in both languages; solve an example."
    },
    "noiDung": {
     "vi": "𝒫 = A/t (W = J/s); 𝒫 = Fv khi lực cùng hướng chuyển động.",
     "en": "𝒫 = A/t (W = J/s); 𝒫 = Fv when the force is along the motion."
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
     "vi": "Phản biện lời giải AI nhân A với t.",
     "en": "Question an AI solution that multiplies A by t."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng đơn vị và số đo.",
     "en": "The mistake shown with units and readings."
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
     "vi": "Luyện tập, vận dụng vào xe máy, cần cẩu, cơ thể người; củng cố từ vựng.",
     "en": "Practise and apply to motorbikes, cranes, the human body; review vocabulary."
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
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Đo công suất khi chạy lên cầu thang → đo công và thời gian kéo thùng trên mô phỏng → tự rút ra 𝒫 = A/t và 𝒫 = Fv → kiểm chứng, phản biện cùng AI",
      "en": "Measure your power running upstairs → measure work and time pulling a crate on the simulation → find 𝒫 = A/t and 𝒫 = Fv yourself → check and question it with AI"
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
     "Good morning, class. Two students climb the same stairs; one walks, one runs. Who does more work? Who is more powerful?",
     "Chào cả lớp. Hai bạn leo cùng cầu thang, một bạn đi, một bạn chạy. Ai thực hiện công nhiều hơn? Ai có công suất lớn hơn?"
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
     "power",
     "/ˈpaʊə(r)/",
     "công suất"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-cong-suat (kéo thùng bằng dây xiên: F 10–50 N, α 0–60°, m 5–20 kg, μ 0–0,4, s 0,5–3 m; g = 9,78 m/s²; thùng xuất phát từ nghỉ; bảng F, α, s, t, A, 𝒫). Bài cũ (vl10-bai24) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** công suất, đơn vị oát, công suất trung bình và tức thời.",
       "en": "**Recognise** power, the watt, and average and instantaneous power."
      },
      {
       "vi": "**Đo công và thời gian trên mô phỏng**, tính công suất bằng bảng tính.",
       "en": "**Measure work and time on the simulation** and work out power in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức 𝒫 = A/t và 𝒫 = Fv.",
       "en": "**State 𝒫 = A/t and 𝒫 = Fv in Vietnamese and in English**."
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
         "vi": "Xem đo công suất ở cầu thang; dự đoán",
         "en": "Watch power measured on stairs; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo A, t trên mô phỏng",
         "en": "Measure A and t on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: 𝒫 theo F",
         "en": "Spreadsheet: 𝒫 against F"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Công suất song ngữ",
         "en": "Power in two languages"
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
         "vi": "Đề có lời giải trên trang, xe máy, cần cẩu",
         "en": "Practice test with solutions on the site, motorbikes, cranes"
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
         "vi": "power",
         "en": "power"
        },
        {
         "vi": "/ˈpaʊə(r)/",
         "en": "/ˈpaʊə(r)/"
        },
        {
         "vi": "công suất",
         "en": "công suất"
        }
       ],
       [
        {
         "vi": "watt (W)",
         "en": "watt (W)"
        },
        {
         "vi": "/wɒt/",
         "en": "/wɒt/"
        },
        {
         "vi": "oát (đơn vị công suất)",
         "en": "oát (đơn vị công suất)"
        }
       ],
       [
        {
         "vi": "kilowatt (kW)",
         "en": "kilowatt (kW)"
        },
        {
         "vi": "/ˈkɪləwɒt/",
         "en": "/ˈkɪləwɒt/"
        },
        {
         "vi": "ki-lô-oát",
         "en": "ki-lô-oát"
        }
       ],
       [
        {
         "vi": "average power",
         "en": "average power"
        },
        {
         "vi": "/ˈævərɪdʒ ˈpaʊə(r)/",
         "en": "/ˈævərɪdʒ ˈpaʊə(r)/"
        },
        {
         "vi": "công suất trung bình",
         "en": "công suất trung bình"
        }
       ],
       [
        {
         "vi": "instantaneous power",
         "en": "instantaneous power"
        },
        {
         "vi": "/ˌɪnstənˈteɪniəs ˈpaʊə(r)/",
         "en": "/ˌɪnstənˈteɪniəs ˈpaʊə(r)/"
        },
        {
         "vi": "công suất tức thời",
         "en": "công suất tức thời"
        }
       ],
       [
        {
         "vi": "instantaneous velocity",
         "en": "instantaneous velocity"
        },
        {
         "vi": "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
         "en": "/ˌɪnstənˈteɪniəs vəˈlɒsəti/"
        },
        {
         "vi": "vận tốc tức thời",
         "en": "vận tốc tức thời"
        }
       ],
       [
        {
         "vi": "rate",
         "en": "rate"
        },
        {
         "vi": "/reɪt/",
         "en": "/reɪt/"
        },
        {
         "vi": "tốc độ (thực hiện công)",
         "en": "tốc độ (thực hiện công)"
        }
       ],
       [
        {
         "vi": "to develop / to deliver (power)",
         "en": "to develop / to deliver (power)"
        },
        {
         "vi": "/dɪˈveləp/ · /dɪˈlɪvə(r)/",
         "en": "/dɪˈveləp/ · /dɪˈlɪvə(r)/"
        },
        {
         "vi": "sinh ra / phát ra (công suất)",
         "en": "sinh ra / phát ra (công suất)"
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
     "power",
     "/ˈpaʊə(r)/",
     "công suất"
    ],
    [
     "watt (W)",
     "/wɒt/",
     "oát (đơn vị công suất)"
    ],
    [
     "kilowatt (kW)",
     "/ˈkɪləwɒt/",
     "ki-lô-oát"
    ],
    [
     "average power",
     "/ˈævərɪdʒ ˈpaʊə(r)/",
     "công suất trung bình"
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
    "vi": "Thí nghiệm thật: công suất khi chạy lên cầu thang",
    "en": "Real experiment: your power on a staircase"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Đo công suất khi chạy lên cầu thang",
       "en": "Measuring your power on a staircase"
      },
      "yt": "lptgTLsZINA",
      "nguon": "YouTube – kênh Beat Physics, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Một bạn chạy lên cầu thang, bạn khác bấm giờ; đo chiều cao cầu thang và khối lượng người chạy.",
        "en": "A student runs upstairs while another times them; the stair height and the runner's mass are measured."
       },
       {
        "vi": "Công = mgh; công suất = công chia thời gian.",
        "en": "Work = mgh; power = work divided by time."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai bạn cùng khối lượng leo cùng cầu thang, bạn chạy có",
       "en": "Two students of the same mass climb the same stairs; the runner has"
      },
      "chon": [
       {
        "vi": "cùng công nhưng công suất lớn hơn.",
        "en": "the same work but more power."
       },
       {
        "vi": "công lớn hơn.",
        "en": "more work done."
       },
       {
        "vi": "công suất nhỏ hơn.",
        "en": "less power."
       },
       {
        "vi": "công bằng 0.",
        "en": "zero work."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Công như nhau (mgh), nhưng bạn chạy mất ít thời gian hơn.",
       "en": "The work is the same (mgh), but the runner takes less time."
      }
     }
    }
   ],
   "giang": [
    [
     "Same work, less time, more power.",
     "Cùng công, ít thời gian hơn, công suất lớn hơn."
    ]
   ],
   "meo": "Làm thật ở cầu thang trường: mỗi nhóm đo công suất của một bạn."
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
      "vi": "Kéo thùng cùng quãng đường với lực lớn hơn thì công suất trung bình",
      "en": "Pulling a crate the same distance with a larger force, the average power"
     }
    },
    {
     "ds": [
      {
       "vi": "A. tăng ít hơn lực.",
       "en": "A. rises less than the force."
      },
      {
       "vi": "B. tăng đúng bằng tỉ lệ của lực.",
       "en": "B. rises exactly in proportion to the force."
      },
      {
       "vi": "C. tăng nhiều hơn tỉ lệ của lực.",
       "en": "C. rises more than in proportion to the force."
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
   "meo": "Đáp án C: công tăng và thời gian cũng giảm."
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
       "vi": "Công suất – kéo thùng (mô phỏng của Góc Lý Tin)",
       "en": "Power – pulling a crate (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-cong-suat.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; F = 30 N, α = 30°, m = 8 kg, μ = 0,2, s = 2 m cho t ≈ 1,55 s, A ≈ 52 J",
      "ds": [
       {
        "vi": "Đặt α = 30°, m = 8 kg, μ = 0,2, s = 2 m. Đổi F = 30; 40; 50 N, kéo và ghi t, A.",
        "en": "Set α = 30°, m = 8 kg, μ = 0.2, s = 2 m. Try F = 30, 40, 50 N; pull and record t and A."
       },
       {
        "vi": "Bật hiện các lực: lực nào sinh công, lực nào không?",
        "en": "Show the forces: which forces do work and which do not?"
       },
       {
        "vi": "Đổi α = 0° với F = 30 N, so A và t.",
        "en": "Set α = 0° with F = 30 N; compare A and t."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Record the time and the work for each pull.",
     "Ghi thời gian và công cho mỗi lần kéo."
    ]
   ],
   "lenh": [
    [
     "Which force does no work?",
     "Lực nào không sinh công?"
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
        "vi": "F (N)",
        "en": "F (N)"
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
        "vi": "𝒫 = A/t (W)",
        "en": "𝒫 = A/t (W)"
       }
      ],
      "hang": [
       [
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "1,55",
         "en": "1.55"
        },
        {
         "vi": "52,0",
         "en": "52.0"
        },
        {
         "vi": "33,5",
         "en": "33.5"
        }
       ],
       [
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "1,18",
         "en": "1.18"
        },
        {
         "vi": "69,3",
         "en": "69.3"
        },
        {
         "vi": "58,7",
         "en": "58.7"
        }
       ],
       [
        {
         "vi": "50",
         "en": "50"
        },
        {
         "vi": "0,99",
         "en": "0.99"
        },
        {
         "vi": "86,6",
         "en": "86.6"
        },
        {
         "vi": "87,5",
         "en": "87.5"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "More force, more work, less time.",
     "Lực lớn hơn, công nhiều hơn, thời gian ít hơn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: C đúng (lực tăng 1,67 lần, công suất tăng 2,6 lần)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Công suất bằng bảng tính",
    "en": "Power in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột 𝒫 = A/t. Vẽ 𝒫 theo F.",
       "en": "Column 𝒫 = A/t. Plot 𝒫 against F."
      },
      {
       "vi": "Thùng xuất phát từ nghỉ: vận tốc cuối v = 2s/t. Cột 𝒫_cuối = F*COS(RADIANS(30))*v.",
       "en": "The crate starts from rest: final speed v = 2s/t. Column 𝒫_end = F*COS(RADIANS(30))*v."
      },
      {
       "vi": "So 𝒫_cuối với 𝒫 trung bình.",
       "en": "Compare 𝒫_end with the average 𝒫."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: F = 30 N cho v ≈ 2,58 m/s, 𝒫_cuối ≈ 67 W, gấp đôi công suất trung bình 33,5 W.",
      "en": "Sample result: F = 30 N gives v ≈ 2.58 m/s, 𝒫_end ≈ 67 W, twice the average 33.5 W."
     }
    }
   ],
   "giang": [
    [
     "The instantaneous power grows as the crate speeds up.",
     "Công suất tức thời tăng khi thùng nhanh dần."
    ]
   ],
   "meo": "Năng lực số: công thức lồng hàm, so sánh hai cách tính."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Công suất",
    "en": "Power"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Công suất là đại lượng đặc trưng cho tốc độ thực hiện công: 𝒫 = A/t. Đơn vị oát: 1 W = 1 J/s; 1 kW = 1000 W; 1 HP ≈ 746 W.",
       "en": "Power is the rate of doing work: 𝒫 = A/t. Unit: the watt, 1 W = 1 J/s; 1 kW = 1000 W; 1 HP ≈ 746 W."
      },
      {
       "vi": "Khi lực F không đổi, cùng hướng chuyển động: 𝒫 = Fv. Lực xiên góc α: 𝒫 = Fv·cosα.",
       "en": "For a constant force along the motion: 𝒫 = Fv. At an angle α: 𝒫 = Fv·cosα."
      },
      {
       "vi": "Công suất trung bình tính trong cả khoảng thời gian; công suất tức thời tính tại một thời điểm, dùng vận tốc tức thời.",
       "en": "Average power is over a whole time interval; instantaneous power is at one moment, using the instantaneous velocity."
      }
     ]
    }
   ],
   "giang": [
    [
     "Power is how fast work is done.",
     "Công suất cho biết công được thực hiện nhanh hay chậm."
    ]
   ],
   "lenh": [
    [
     "Explain the unit watt.",
     "Giải thích đơn vị oát."
    ]
   ],
   "tu": [
    [
     "average power",
     "/ˈævərɪdʒ ˈpaʊə/",
     "công suất trung bình"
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
      "vi": "Một học sinh 50 kg chạy lên cầu thang cao 6 m trong 8 s (g = 10 m/s²). Tính công và công suất.",
      "en": "A 50 kg student runs up stairs 6 m high in 8 s (g = 10 m/s²). Find the work and the power."
     }
    },
    {
     "ds": [
      {
       "vi": "A = mgh = 50·10·6 = 3000 J.",
       "en": "A = mgh = 50 × 10 × 6 = 3000 J."
      },
      {
       "vi": "𝒫 = A/t = 3000/8 = 375 W, khoảng một nửa mã lực.",
       "en": "𝒫 = A/t = 3000/8 = 375 W, about half a horsepower."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "You are about half a horsepower.",
     "Em mạnh khoảng nửa mã lực."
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
      "vi": "Đề: kéo thùng sinh công 52 J trong 1,55 s. Tìm công suất. Chatbot: “𝒫 = A·t = 52·1,55 ≈ 80,6 W.”",
      "en": "Problem: pulling a crate does 52 J of work in 1.55 s. Find the power. A chatbot: “𝒫 = A·t = 52 × 1.55 ≈ 80.6 W.”"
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
        "vi": "Phải chia: 𝒫 = A/t ≈ 33,5 W.",
        "en": "It should divide: 𝒫 = A/t ≈ 33.5 W."
       },
       {
        "vi": "Sai công.",
        "en": "Wrong work."
       },
       {
        "vi": "Phải cộng.",
        "en": "It should add."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đơn vị J·s không phải oát. Mô phỏng ghi 𝒫 ≈ 33,5 W.",
       "en": "The unit J·s is not a watt. The simulation shows 𝒫 ≈ 33.5 W."
      }
     }
    }
   ],
   "giang": [
    [
     "Check the unit of the answer.",
     "Kiểm tra đơn vị của đáp số."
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
       "vi": "Ô tô chạy đều 20 m/s, lực kéo động cơ 2000 N. Công suất động cơ là",
       "en": "A car moves steadily at 20 m/s with a driving force of 2000 N. The engine power is"
      },
      "chon": [
       {
        "vi": "40 kW.",
        "en": "40 kW."
       },
       {
        "vi": "100 W.",
        "en": "100 W."
       },
       {
        "vi": "4 kW.",
        "en": "4 kW."
       },
       {
        "vi": "400 kW.",
        "en": "400 kW."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "𝒫 = Fv = 2000·20 = 40 000 W = 40 kW.",
       "en": "𝒫 = Fv = 2000 × 20 = 40,000 W = 40 kW."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 24 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 24 practice test with solutions on Góc Lý Tin."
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
    "vi": "Công suất quanh ta",
    "en": "Power around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xe máy lên dốc phải về số thấp: cùng công suất, vận tốc nhỏ thì lực kéo lớn (F = 𝒫/v).",
       "en": "A motorbike shifts down on a hill: at the same power, lower speed gives more pulling force (F = 𝒫/v)."
      },
      {
       "vi": "Cần cẩu công suất lớn nâng cùng khối hàng lên nhanh hơn.",
       "en": "A more powerful crane lifts the same load faster."
      },
      {
       "vi": "Vận động viên đạp xe chuyên nghiệp duy trì khoảng 300–400 W trong nhiều giờ.",
       "en": "Professional cyclists keep up about 300–400 W for hours."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao xe tải chở nặng đi chậm khi lên dốc?",
      "en": "Discuss: why does a loaded lorry slow down on a hill?"
     }
    }
   ],
   "giang": [
    [
     "Lower gear, lower speed, bigger force.",
     "Số thấp, vận tốc nhỏ, lực lớn."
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
        "power",
        "công suất"
       ],
       [
        "watt (W)",
        "oát (đơn vị công suất)"
       ],
       [
        "kilowatt (kW)",
        "ki-lô-oát"
       ],
       [
        "average power",
        "công suất trung bình"
       ],
       [
        "instantaneous power",
        "công suất tức thời"
       ],
       [
        "instantaneous velocity",
        "vận tốc tức thời"
       ],
       [
        "rate",
        "tốc độ (thực hiện công)"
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
       "vi": "Viết hai công thức công suất, đọc bằng tiếng Anh.",
       "en": "Write two formulas for power and read them in English."
      },
      {
       "vi": "1 W bằng bao nhiêu J/s?",
       "en": "How many J/s is 1 W?"
      },
      {
       "vi": "Máy bơm thực hiện công 6000 J trong 20 s. Tính công suất.",
       "en": "A pump does 6000 J of work in 20 s. Find its power."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 𝒫 = 300 W.",
      "en": "Answer to question 3: 𝒫 = 300 W."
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
      "vi": "Bài sau: động năng, thế năng. Về nhà làm đề tự luyện Bài 24 trên Góc Lý Tin.",
      "en": "Next lesson: kinetic and potential energy. At home, do the Lesson 24 practice test on Góc Lý Tin."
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
