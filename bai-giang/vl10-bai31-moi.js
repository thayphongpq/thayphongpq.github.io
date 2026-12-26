/* Bài giảng song ngữ – Bài 31. Động học của chuyển động tròn đều – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai31.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: ω = 2π/T, v = ωr = 2πr/T: r = 0,40 m, T = 3 s → ω ≈ 2,09 rad/s, f ≈ 0,33 Hz, v ≈ 0,84 m/s; r = 0,20 m, T = 3 s → v ≈ 0,42 m/s; r = 0,40 m, T = 1,5 s → ω ≈ 4,19 rad/s, v ≈ 1,68 m/s. 1 rad ≈ 57,3°. Kim giây ω = 2π/60 ≈ 0,105 rad/s. AI sai: v = r/T = 0,13 m/s (thiếu 2π), đúng ≈ 0,84 m/s.
   Bài cũ vl10-bai31 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai31-moi",
 "tomTat": "../#/bai/bai-31-dong-hoc-cua-chuyen-dong-tron-deu",
 "tieuDe": {
  "vi": "Bài 31. Động học của chuyển động tròn đều (khung Góc Lý Tin)",
  "en": "Lesson 31. Kinematics of uniform circular motion (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 31 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một chiếc ô (dù) hoặc nắp chai buộc dây để quay tròn; đồng hồ bấm giây.",
     "en": "An umbrella or a bottle cap on a string to swing in a circle; a stopwatch."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tổ chức bằng tiếng Anh các hoạt động Phiếu 3, Phiếu 4 và hoạt động tìm dữ liệu vệ tinh, học sinh báo cáo bằng tiếng Anh (tài liệu không có dự án riêng cho chương Chuyển động tròn). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – run Worksheets 3 and 4 and the satellite-data task in English, with Ss reporting in English (the guide has no separate project for the circular motion chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 23, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "circular motion",
     "am": "/ˈsɜːkjələ ˈməʊʃn/",
     "nghia": "chuyển động tròn",
     "cau": "An object undergoes circular motion when it moves along a circular path."
    },
    {
     "tu": "uniform circular motion",
     "am": "/ˈjuːnɪfɔːm ˈsɜːkjələ ˈməʊʃn/",
     "nghia": "chuyển động tròn đều",
     "cau": "Uniform circular motion is motion along a circular path at constant speed."
    },
    {
     "tu": "radian (rad)",
     "am": "/ˈreɪdiən/",
     "nghia": "rad, đơn vị đo góc",
     "cau": "One radian is the angle at the centre of a circle subtended by an arc equal in length to the radius."
    },
    {
     "tu": "angular displacement (Δθ)",
     "am": "/ˈæŋɡjələ dɪsˈpleɪsmənt/",
     "nghia": "độ dịch chuyển góc",
     "cau": "The angular displacement of a point moving on a circle is the angle it sweeps out, measured in radians."
    },
    {
     "tu": "angular velocity (ω)",
     "am": "/ˈæŋɡjələ vəˈlɒsəti/",
     "nghia": "tốc độ góc",
     "cau": "Angular velocity is the angular displacement swept out per unit time: ω = Δθ/Δt."
    },
    {
     "tu": "period (T)",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The period of uniform circular motion is the time needed to complete one full revolution."
    },
    {
     "tu": "frequency (f)",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "The frequency is the number of revolutions completed per second: f = 1/T."
    },
    {
     "tu": "tangent / tangential direction",
     "am": "/ˈtændʒənt/ · /tænˈdʒenʃl dəˈrekʃn/",
     "nghia": "phương tiếp tuyến",
     "cau": "The velocity vector in circular motion always points in the tangential direction of the circular path."
    },
    {
     "tu": "radius of the circular path (r)",
     "am": "/ˈreɪdiəs əv ðə ˈsɜːkjələ pɑːθ/",
     "nghia": "bán kính quỹ đạo tròn",
     "cau": "The speed of a point in uniform circular motion is related to its angular velocity and the radius of the circular path by v = ωr."
    },
    {
     "tu": "hertz (Hz)",
     "am": "/hɜːts/",
     "nghia": "héc (đơn vị của tần số)",
     "cau": "Frequency is measured in hertz (Hz), where 1 Hz means one revolution per second."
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
       "One radian is the angle subtended by an arc equal in length to the radius.",
       "The period is the time needed to complete one full revolution."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The angular velocity of the second hand is about nought point one oh five radians per second.",
       "The speed of the point is … metres per second."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh các điểm trên vật quay",
       "en": "Comparing points on a rotating object"
      },
      "mau": [
       "Points A and B have the same angular velocity, but A has a greater speed because it is farther from the axis."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hướng của vận tốc",
       "en": "Describing the direction of the velocity"
      },
      "mau": [
       "The velocity is always tangent to the circle.",
       "The speed is constant, but the velocity changes because its direction is always changing."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi đọc ví dụ ở Phiếu 1, trình bày Phiếu 3A, 3B, đọc to công thức v = ωr, giải thích lỗi trong câu trả lời của AI và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they read their Worksheet 1 examples, present Worksheets 3A and 3B, read v = ωr aloud, explain the mistake in the AI answer and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Độ dịch chuyển góc, radian (θ = s/r, π rad = 180°); chuyển động tròn đều; tốc độ góc ω = Δθ/Δt, chu kì T = 2π/ω, tần số f = 1/T, v = ωr; vận tốc tiếp tuyến, độ lớn không đổi, hướng luôn thay đổi.",
     "en": "Angular displacement and the radian (θ = s/r, π rad = 180°); uniform circular motion; angular velocity ω = Δθ/Δt, period T = 2π/ω, frequency f = 1/T, v = ωr; the velocity is tangent, constant in magnitude but always changing in direction."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, nêu kết quả có đơn vị, so sánh các điểm trên vật quay, mô tả hướng vận tốc.",
     "en": "Use the key words and the sentence frames in b) to define quantities, give results with units, compare points on a rotating object and describe the direction of the velocity."
    },
    "cognition": {
     "vi": "Đổi đơn vị độ – rad, giờ – giây; tính ω, T, f, v trong tình huống thực tế; lập luận vì sao vận tốc thay đổi dù tốc độ không đổi; kiểm chứng câu trả lời của AI.",
     "en": "Convert degrees to radians and hours to seconds; calculate ω, T, f and v in real situations; reason why the velocity changes although the speed is constant; check an AI answer."
    },
    "culture": {
     "vi": "Đồng hồ, quạt điện, xe đạp, rôto nhà máy thuỷ điện Hoà Bình, vòng đu quay Vinpearl (Nha Trang), vệ tinh địa tĩnh Vinasat; an toàn với quạt đang quay.",
     "en": "Clocks, desk fans, bicycles, the Hoa Binh hydroelectric rotor, the Vinpearl Sky Wheel (Nha Trang), the Vinasat geostationary satellites; safety near a spinning fan."
    }
   },
   "phieu": {
    "tomTat": [
     "Uniform circular motion is motion along a circular path at constant speed (the same average speed on every arc of the path).",
     "One radian is the angle at the centre of a circle subtended by an arc equal in length to the radius: θ = s/r; 2π rad = 360°.",
     "Angular velocity ω = Δθ/Δt (rad/s); period T = 2π/ω; frequency f = 1/T (Hz); speed v = ωr.",
     "In uniform circular motion, the magnitude of the velocity is constant, but its direction is always changing: it always points in the tangential direction."
    ],
    "viDu": {
     "de": "The second hand of a clock undergoes uniform circular motion and completes one full revolution in 60 s. Calculate (a) its angular velocity ω, (b) its period T, (c) its frequency f.",
     "buoc": [
      "Step 1 – Identify the known values: in one revolution, Δθ = 2π rad and Δt = 60 s.",
      "Step 2 – Write the formulas: ω = Δθ/Δt; T is the time for one revolution; f = 1/T.",
      "Step 3 – Substitute and conclude: (a) ω = 2π/60 ≈ 0.105 rad/s. (b) T = 60 s. (c) f = 1/60 ≈ 0.0167 Hz."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each formula with its correct description.",
      "cap": [
       [
        "ω = Δθ/Δt",
        "Definition of angular velocity"
       ],
       [
        "v = ωr",
        "Relationship between speed, angular velocity and radius"
       ],
       [
        "T = 2π/ω",
        "Formula for the period in terms of angular velocity"
       ],
       [
        "f = 1/T",
        "Relationship between period and frequency"
       ]
      ],
      "dap": "ω = Δθ/Δt – definition of angular velocity; v = ωr – speed, angular velocity and radius; T = 2π/ω – period in terms of angular velocity; f = 1/T – period and frequency."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks with words from the vocabulary list: One ______ is the angle at the centre of a circle subtended by an arc equal in length to the radius. The time needed to complete one full revolution is the ______. The number of revolutions per second is the ______, measured in ______.",
      "dap": "radian; period; frequency; hertz (Hz)."
     },
     {
      "loai": "chon",
      "de": "The average radius of the Earth's equator is 6.37 × 10⁶ m. Take the period of the Earth's rotation as 24 h. The speed of a person standing on the equator relative to the Earth's centre (due to the Earth's rotation) is",
      "chon": [
       "463 m/s",
       "436 m/s",
       "0 m/s",
       "365 m/s"
      ],
      "dung": 0,
      "dap": "A. T = 24 h = 86 400 s; v = 2πr/T = 2π × 6.37 × 10⁶ / 86 400 ≈ 463 m/s."
     },
     {
      "loai": "dungSai",
      "de": "A desk fan rotates uniformly at 20 revolutions per second. Point A is at the tip of a blade (r = 0.20 m); point B is halfway along the same blade (r = 0.10 m). Decide whether each statement is true or false.",
      "y": [
       {
        "en": "The period of the fan is 0.05 s.",
        "dung": true
       },
       {
        "en": "Points A and B have the same angular velocity.",
        "dung": true
       },
       {
        "en": "Points A and B have the same speed.",
        "dung": false
       },
       {
        "en": "The velocity of point A is constant because A moves at a constant speed.",
        "dung": false
       }
      ],
      "dap": "a True: f = 20 Hz, T = 1/f = 0.05 s. b True: all points on the blade sweep the same angle in the same time; ω = 2πf ≈ 126 rad/s. c False: v = ωr, so v_A ≈ 25.1 m/s and v_B ≈ 12.6 m/s – A is twice as fast. d False: the direction of the velocity of A is always changing (tangential direction), so the velocity is not constant."
     },
     {
      "loai": "chon",
      "de": "The Earth completes one orbit around the Sun in an average of 365.25 days. The average distance between the Sun and the Earth is 1.50 × 10¹¹ m. Assuming the orbit is circular, the speed of the Earth along its orbit is",
      "chon": [
       "29 865 m/s",
       "29 886 m/s",
       "30 685 m/s",
       "28 965 m/s"
      ],
      "dung": 0,
      "dap": "A. T = 365.25 × 86 400 s ≈ 3.156 × 10⁷ s; v = 2πr/T = 2π × 1.50 × 10¹¹ / 3.156 × 10⁷ ≈ 29 865 m/s (about 30 km/s)."
     },
     {
      "loai": "tinh",
      "de": "The Vinpearl Sky Wheel on Hon Tre Island (Nha Trang) completes one full revolution in about 25 minutes and has a diameter of 112 m. Calculate (a) its angular velocity ω in rad/s, (b) the speed of a cabin at the rim of the wheel, and compare this speed with an average walking speed of 5 km/h.",
      "dap": "(a) T = 25 min = 1500 s; ω = 2π/T = 2π/1500 ≈ 4.19 × 10⁻³ rad/s. (b) r = 56 m; v = ωr ≈ 4.19 × 10⁻³ × 56 ≈ 0.235 m/s ≈ 0.84 km/h. A person walking at 5 km/h (≈ 1.39 m/s) moves about 6 times faster than the cabin."
     },
     {
      "loai": "giaiThich",
      "de": "A student says: “In uniform circular motion the speed is constant, so the velocity and the momentum of the object are constant too.” Do you agree? Explain.",
      "dap": "No. Velocity is a vector: in uniform circular motion its magnitude (the speed) is constant, but its direction is always changing because it always points in the tangential direction. So the velocity changes, and the momentum p⃗ = mv⃗ changes direction too. This means the object has an acceleration (Lesson 32)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 23, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã tính lại mọi đáp số (29 865 m/s; 463 m/s; 4,19·10⁻³ rad/s; 0,235 m/s), không phát hiện sai số học; bản Word mất công thức nên lấy theo bản PDF; số liệu vòng đu quay (25 phút/vòng) giữ theo tài liệu như giả thiết bài toán; thêm câu điền khuyết, câu Đúng/Sai (quạt bàn) và câu giải thích về vận tốc, động lượng."
   },
   "docCongThuc": [
    [
     "θ = s/r",
     "theta equals s over r",
     "The angle in radians equals the arc length divided by the radius."
    ],
    [
     "ω = Δθ/Δt",
     "omega equals delta theta over delta t",
     "Angular velocity equals the angular displacement divided by the time taken."
    ],
    [
     "T = 2π/ω",
     "T equals two pi over omega",
     "The period equals two pi divided by the angular velocity."
    ],
    [
     "f = 1/T",
     "f equals one over T",
     "The frequency is one divided by the period; its unit is the hertz."
    ],
    [
     "v = ωr",
     "v equals omega r",
     "Speed equals angular velocity times the radius of the circular path."
    ],
    [
     "rad/s",
     "radians per second",
     "The unit of angular velocity."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Đổi đúng độ ↔ rad, giờ/phút → giây; tính đúng ω, T, f có đơn vị.",
      "en": "Converts degrees ↔ radians and hours or minutes to seconds correctly; calculates ω, T and f with units."
     },
     {
      "vi": "Vận dụng v = ωr với r là bán kính quỹ đạo; so sánh tốc độ các điểm trên vật quay.",
      "en": "Uses v = ωr with r as the radius of the circular path; compares the speeds of points on a rotating object."
     },
     {
      "vi": "Giải thích được vì sao vận tốc thay đổi trong chuyển động tròn đều; vẽ đúng vectơ vận tốc tiếp tuyến.",
      "en": "Explains why the velocity changes in uniform circular motion and draws the tangent velocity vector correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: radian, angular velocity, period, frequency, tangential direction.",
      "en": "Uses the key words correctly: radian, angular velocity, period, frequency, tangential direction."
     },
     {
      "vi": "Đọc đúng công thức (“v equals omega r”, “T equals two pi over omega”) và đơn vị “radians per second”.",
      "en": "Reads the formulas aloud correctly (“v equals omega r”, “T equals two pi over omega”) and says “radians per second”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức liên hệ v, ω, r và đọc nó bằng tiếng Anh.",
      "en": "Write the formula linking v, ω and r, and say it in English."
     },
     {
      "vi": "Một bánh xe quay đều 2 vòng mỗi giây. Tính chu kì và tốc độ góc. (Đáp số: 0,5 s; 4π ≈ 12,6 rad/s)",
      "en": "A wheel rotates uniformly at 2 revolutions per second. Find its period and angular velocity. (Answer: 0.5 s; 4π ≈ 12.6 rad/s)"
     },
     {
      "vi": "Nối từ với nghĩa: period, frequency, radian, tangential direction.",
      "en": "Match the words with their meanings: period, frequency, radian, tangential direction."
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
     "vi": "Gợi tò mò về hướng vận tốc trong chuyển động tròn; dự đoán.",
     "en": "Spark curiosity about the direction of velocity in circular motion; predict."
    },
    "noiDung": {
     "vi": "Video que pháo bông quay; câu dự đoán.",
     "en": "Spinning sparkler video; prediction question."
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
     "vi": "Đo T, ω, v khi đổi r và T.",
     "en": "Measure T, ω, v while changing r and T."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-tron-deu; bảng số liệu.",
     "en": "Simulation vl10-tron-deu; data table."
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
     "vi": "Vẽ v theo r, nhận xét tỉ lệ thuận; so với 2πr/T.",
     "en": "Plot v against r, note the direct proportion; compare with 2πr/T."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm PI, đường xu hướng.",
     "en": "Spreadsheet, PI function, trendline."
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
     "vi": "Kiến thức: động học của chuyển động tròn đều",
     "en": "Explain: the kinematics of uniform circular motion"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu radian, tốc độ góc, chu kì, tần số, tốc độ song ngữ; giải ví dụ.",
     "en": "State the radian, angular velocity, period, frequency and speed in both languages; solve an example."
    },
    "noiDung": {
     "vi": "θ = s/r; ω = Δθ/Δt = 2π/T = 2πf; v = ωr; vận tốc tiếp tuyến với quỹ đạo.",
     "en": "θ = s/r; ω = Δθ/Δt = 2π/T = 2πf; v = ωr; velocity is tangent to the path."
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
     "vi": "Phản biện lời giải AI quên 2π.",
     "en": "Question an AI solution that forgets 2π."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, v ≈ 0,84 m/s.",
     "en": "The mistake named and v ≈ 0.84 m/s."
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
     "vi": "Luyện tập, vận dụng vào kim đồng hồ, bánh xe, Trái Đất; củng cố từ vựng.",
     "en": "Practise and apply to clock hands, wheels and the Earth; review vocabulary."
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
    "vi": "Chương VI. Chuyển động tròn",
    "en": "Chapter 6. Circular motion"
   },
   "tieu": {
    "vi": "Bài 31. Động học của chuyển động tròn đều",
    "en": "Lesson 31. Kinematics of uniform circular motion"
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
      "vi": "Que pháo bông quay tròn, tia lửa bay theo tiếp tuyến → đo chu kì, tốc độ trên mô phỏng → tự rút ra ω = 2π/T, v = ωr → kiểm chứng, phản biện cùng AI",
      "en": "A spinning sparkler throws sparks along the tangent → measure period and speed on the simulation → find ω = 2π/T and v = ωr yourself → check and question it with AI"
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
     "Good morning, class. When you spin a wet umbrella, which way do the drops fly off?",
     "Chào cả lớp. Khi xoay một chiếc ô ướt, giọt nước văng ra theo hướng nào?"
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
     "circular motion",
     "/ˈsɜːkjələ ˈməʊʃn/",
     "chuyển động tròn"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-tron-deu (r 0,10–0,55 m, T 0,5–6 s; hiện ω, v và vectơ vận tốc). Bài này chỉ dùng vectơ vận tốc; gia tốc hướng tâm học ở Bài 32. Bài cũ (vl10-bai31) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** chuyển động tròn đều, radian, độ dịch chuyển góc, tốc độ góc.",
       "en": "**Recognise** uniform circular motion, the radian, angular displacement and angular velocity."
      },
      {
       "vi": "**Đo chu kì và tốc độ trên mô phỏng**, xử lí bằng bảng tính để tìm quan hệ v với r và T.",
       "en": "**Measure period and speed on the simulation** and use a spreadsheet to find how v depends on r and T."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức ω = 2π/T = 2πf và v = ωr, hướng của vận tốc.",
       "en": "**State ω = 2π/T = 2πf and v = ωr and the direction of velocity in Vietnamese and in English**."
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
         "vi": "Xem pháo bông quay; dự đoán",
         "en": "Watch a spinning sparkler; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo T, v trên mô phỏng",
         "en": "Measure T and v on the simulation"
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
         "vi": "Tốc độ góc, tốc độ song ngữ",
         "en": "Angular velocity and speed in two languages"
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
         "vi": "Đề có lời giải trên trang, kim đồng hồ, bánh xe",
         "en": "Practice test with solutions on the site, clock hands, wheels"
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm, lọc dữ liệu về vật chuyển động tròn thực tế (vệ tinh địa tĩnh, cánh quạt): chu kì, tần số.",
         "en": "Search and filter data about real circular motion (geostationary satellites, fans): period and frequency."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo bảng quy đổi độ ↔ radian; vẽ sơ đồ vectơ vận tốc tại các điểm trên quỹ đạo tròn.",
         "en": "Make a degree ↔ radian table; draw velocity vectors at points on a circular path."
        }
       ],
       [
        {
         "vi": "5.2.NC1c",
         "en": "5.2.NC1c"
        },
        {
         "vi": "Tuỳ chỉnh phần mềm vẽ đồ thị hoặc mô phỏng 3D để thấy rõ hướng và độ lớn vận tốc.",
         "en": "Set up graphing or 3D simulation software to see the direction and magnitude of the velocity."
        }
       ],
       [
        {
         "vi": "AI · NLc",
         "en": "AI · NLc"
        },
        {
         "vi": "Dùng ứng dụng AI hoặc mô phỏng để trực quan hoá vectơ vận tốc, dự đoán chu kì, tần số của thiên thể.",
         "en": "Use AI apps or simulations to show the velocity vector and predict the period and frequency of bodies in space."
        }
       ],
       [
        {
         "vi": "NLa",
         "en": "NLa"
        },
        {
         "vi": "Đề xuất giải pháp AI tối ưu quỹ đạo vệ tinh viễn thông, phục vụ cộng đồng và phát triển bền vững.",
         "en": "Suggest AI ideas to optimise the orbits of communication satellites for the community and sustainable development."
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
         "vi": "circular motion",
         "en": "circular motion"
        },
        {
         "vi": "/ˈsɜːkjələ ˈməʊʃn/",
         "en": "/ˈsɜːkjələ ˈməʊʃn/"
        },
        {
         "vi": "chuyển động tròn",
         "en": "chuyển động tròn"
        }
       ],
       [
        {
         "vi": "uniform circular motion",
         "en": "uniform circular motion"
        },
        {
         "vi": "/ˈjuːnɪfɔːm ˈsɜːkjələ ˈməʊʃn/",
         "en": "/ˈjuːnɪfɔːm ˈsɜːkjələ ˈməʊʃn/"
        },
        {
         "vi": "chuyển động tròn đều",
         "en": "chuyển động tròn đều"
        }
       ],
       [
        {
         "vi": "radian (rad)",
         "en": "radian (rad)"
        },
        {
         "vi": "/ˈreɪdiən/",
         "en": "/ˈreɪdiən/"
        },
        {
         "vi": "rad, đơn vị đo góc",
         "en": "rad, đơn vị đo góc"
        }
       ],
       [
        {
         "vi": "angular displacement (Δθ)",
         "en": "angular displacement (Δθ)"
        },
        {
         "vi": "/ˈæŋɡjələ dɪsˈpleɪsmənt/",
         "en": "/ˈæŋɡjələ dɪsˈpleɪsmənt/"
        },
        {
         "vi": "độ dịch chuyển góc",
         "en": "độ dịch chuyển góc"
        }
       ],
       [
        {
         "vi": "angular velocity (ω)",
         "en": "angular velocity (ω)"
        },
        {
         "vi": "/ˈæŋɡjələ vəˈlɒsəti/",
         "en": "/ˈæŋɡjələ vəˈlɒsəti/"
        },
        {
         "vi": "tốc độ góc",
         "en": "tốc độ góc"
        }
       ],
       [
        {
         "vi": "period (T)",
         "en": "period (T)"
        },
        {
         "vi": "/ˈpɪəriəd/",
         "en": "/ˈpɪəriəd/"
        },
        {
         "vi": "chu kì",
         "en": "chu kì"
        }
       ],
       [
        {
         "vi": "frequency (f)",
         "en": "frequency (f)"
        },
        {
         "vi": "/ˈfriːkwənsi/",
         "en": "/ˈfriːkwənsi/"
        },
        {
         "vi": "tần số",
         "en": "tần số"
        }
       ],
       [
        {
         "vi": "tangent / tangential direction",
         "en": "tangent / tangential direction"
        },
        {
         "vi": "/ˈtændʒənt/ · /tænˈdʒenʃl dəˈrekʃn/",
         "en": "/ˈtændʒənt/ · /tænˈdʒenʃl dəˈrekʃn/"
        },
        {
         "vi": "phương tiếp tuyến",
         "en": "phương tiếp tuyến"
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
     "circular motion",
     "/ˈsɜːkjələ ˈməʊʃn/",
     "chuyển động tròn"
    ],
    [
     "uniform circular motion",
     "/ˈjuːnɪfɔːm ˈsɜːkjələ ˈməʊʃn/",
     "chuyển động tròn đều"
    ],
    [
     "radian (rad)",
     "/ˈreɪdiən/",
     "rad, đơn vị đo góc"
    ],
    [
     "angular displacement (Δθ)",
     "/ˈæŋɡjələ dɪsˈpleɪsmənt/",
     "độ dịch chuyển góc"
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
    "vi": "Thí nghiệm thật: pháo bông quay tròn",
    "en": "Real experiment: a spinning sparkler"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Que pháo bông quay tròn: tia lửa bay theo tiếp tuyến (Alom Shaha)",
       "en": "A spinning sparkler: sparks fly off along the tangent (Alom Shaha)"
      },
      "yt": "ID0R43My4Co",
      "nguon": "YouTube – kênh Alom Shaha (giáo viên vật lí, Anh), miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Que pháo bông được quay tròn trong bóng tối.",
        "en": "A sparkler is spun in a circle in the dark."
       },
       {
        "vi": "Tia lửa rời que bay theo hướng nào?",
        "en": "Which way do the sparks leave the sparkler?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Tia lửa bay thẳng theo phương tiếp tuyến với vòng tròn vì",
       "en": "The sparks fly straight along the tangent because"
      },
      "chon": [
       {
        "vi": "lúc rời que, vận tốc của chúng tiếp tuyến với quỹ đạo.",
        "en": "at the moment they leave, their velocity is tangent to the circle."
       },
       {
        "vi": "chúng bị hút ra ngoài.",
        "en": "they are pulled outwards."
       },
       {
        "vi": "chúng bị hút vào tâm.",
        "en": "they are pulled towards the centre."
       },
       {
        "vi": "chúng không có vận tốc.",
        "en": "they have no velocity."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trong chuyển động tròn, vận tốc luôn tiếp tuyến với quỹ đạo.",
       "en": "In circular motion the velocity is always tangent to the path."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch where the sparks go when they leave.",
     "Xem tia lửa đi đâu khi rời que."
    ]
   ],
   "meo": "Làm thật (an toàn hơn): xoay chiếc ô ướt, giọt nước văng theo tiếp tuyến."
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
      "vi": "Hai điểm trên cùng một đĩa quay, một ở gần tâm, một ở mép. Điểm nào đi nhanh hơn?",
      "en": "Two points on the same spinning disc, one near the centre and one at the edge. Which moves faster?"
     }
    },
    {
     "ds": [
      {
       "vi": "A. Điểm gần tâm.",
       "en": "A. The point near the centre."
      },
      {
       "vi": "B. Điểm ở mép.",
       "en": "B. The point at the edge."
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
   "meo": "Đáp án B: cùng tốc độ góc, tốc độ v = ωr lớn hơn ở mép."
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
       "vi": "Chuyển động tròn đều (mô phỏng của Góc Lý Tin)",
       "en": "Uniform circular motion (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-tron-deu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; r = 0,40 m, T = 3 s cho ω ≈ 2,09 rad/s, v ≈ 0,84 m/s",
      "ds": [
       {
        "vi": "Đặt T = 3 s. Đổi r = 0,10; 0,20; 0,30; 0,40; 0,50 m, ghi ω và v.",
        "en": "Set T = 3 s. Try r = 0.10, 0.20, 0.30, 0.40, 0.50 m; record ω and v."
       },
       {
        "vi": "Giữ r = 0,40 m, đổi T = 1,5; 3; 6 s, ghi ω và v.",
        "en": "Keep r = 0.40 m and try T = 1.5, 3, 6 s; record ω and v."
       },
       {
        "vi": "Bật hiện vectơ: quan sát mũi tên vận tốc (màu xanh dương) so với bán kính.",
        "en": "Show the vectors: look at the velocity arrow (blue) compared with the radius."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change only one quantity at a time.",
     "Mỗi lần chỉ đổi một đại lượng."
    ]
   ],
   "lenh": [
    [
     "Describe the direction of the velocity.",
     "Mô tả hướng của vận tốc."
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
        "vi": "r (m)",
        "en": "r (m)"
       },
       {
        "vi": "T (s)",
        "en": "T (s)"
       },
       {
        "vi": "ω (rad/s)",
        "en": "ω (rad/s)"
       },
       {
        "vi": "v (m/s)",
        "en": "v (m/s)"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,20",
         "en": "0.20"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "2,09",
         "en": "2.09"
        },
        {
         "vi": "0,42",
         "en": "0.42"
        }
       ],
       [
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "2,09",
         "en": "2.09"
        },
        {
         "vi": "0,84",
         "en": "0.84"
        }
       ],
       [
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "1,5",
         "en": "1.5"
        },
        {
         "vi": "4,19",
         "en": "4.19"
        },
        {
         "vi": "1,68",
         "en": "1.68"
        }
       ],
       [
        {
         "vi": "0,40",
         "en": "0.40"
        },
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "1,05",
         "en": "1.05"
        },
        {
         "vi": "0,42",
         "en": "0.42"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Doubling the radius doubles the speed.",
     "Gấp đôi bán kính thì tốc độ gấp đôi."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng; vectơ vận tốc vuông góc với bán kính."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tốc độ theo bán kính bằng bảng tính",
    "en": "Speed against radius in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập r và v đo được với T = 3 s. Vẽ đồ thị v theo r, thêm đường xu hướng qua gốc.",
       "en": "Enter r and the measured v for T = 3 s. Plot v against r with a trendline through the origin."
      },
      {
       "vi": "So hệ số góc với 2*PI()/3.",
       "en": "Compare the slope with 2*PI()/3."
      },
      {
       "vi": "Thêm cột v_tính = 2*PI()*r/T và so với số đo.",
       "en": "Add a column v_calc = 2*PI()*r/T and compare with your readings."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: đồ thị là đường thẳng qua gốc, hệ số góc ≈ 2,09 = ω.",
      "en": "Sample result: a straight line through the origin with slope ≈ 2.09 = ω."
     }
    }
   ],
   "giang": [
    [
     "The slope of the graph is the angular velocity.",
     "Hệ số góc của đồ thị là tốc độ góc."
    ]
   ],
   "meo": "Năng lực số: đường xu hướng, hàm PI, so sánh số đo với công thức."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Tốc độ góc và tốc độ",
    "en": "Angular velocity and speed"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Góc tính bằng radian: θ = s/r (độ dài cung chia bán kính); 2π rad = 360°, 1 rad ≈ 57,3°.",
       "en": "Angles in radians: θ = s/r (arc length over radius); 2π rad = 360°, 1 rad ≈ 57.3°."
      },
      {
       "vi": "Chuyển động tròn đều: quỹ đạo tròn, tốc độ không đổi. Tốc độ góc ω = Δθ/Δt = 2π/T = 2πf (rad/s).",
       "en": "Uniform circular motion: a circular path at constant speed. Angular velocity ω = Δθ/Δt = 2π/T = 2πf (rad/s)."
      },
      {
       "vi": "Tốc độ v = ωr. Vận tốc có phương tiếp tuyến với quỹ đạo nên luôn đổi hướng.",
       "en": "Speed v = ωr. The velocity is tangent to the path, so its direction keeps changing."
      }
     ]
    }
   ],
   "giang": [
    [
     "The velocity is always tangent to the circle.",
     "Vận tốc luôn tiếp tuyến với đường tròn."
    ]
   ],
   "lenh": [
    [
     "Convert 90 degrees to radians.",
     "Đổi 90° ra radian."
    ]
   ],
   "tu": [
    [
     "angular velocity",
     "/ˈæŋɡjələ vəˈlɒsəti/",
     "tốc độ góc"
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
      "vi": "Bánh xe đạp bán kính 0,35 m quay 2 vòng mỗi giây. Tìm T, ω và tốc độ của một điểm trên vành.",
      "en": "A bicycle wheel of radius 0.35 m turns 2 times per second. Find T, ω and the speed of a point on the rim."
     }
    },
    {
     "ds": [
      {
       "vi": "f = 2 Hz → T = 1/f = 0,5 s.",
       "en": "f = 2 Hz → T = 1/f = 0.5 s."
      },
      {
       "vi": "ω = 2πf = 4π ≈ 12,6 rad/s.",
       "en": "ω = 2πf = 4π ≈ 12.6 rad/s."
      },
      {
       "vi": "v = ωr ≈ 12,6 · 0,35 ≈ 4,4 m/s.",
       "en": "v = ωr ≈ 12.6 × 0.35 ≈ 4.4 m/s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Frequency is the number of turns per second.",
     "Tần số là số vòng quay mỗi giây."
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
      "vi": "Đề: vật quay tròn đều bán kính 0,40 m, chu kì 3 s. Tìm tốc độ. Chatbot: “v = r/T = 0,40/3 ≈ 0,13 m/s.”",
      "en": "Problem: an object moves in a circle of radius 0.40 m with period 3 s. Find its speed. A chatbot: “v = r/T = 0.40/3 ≈ 0.13 m/s.”"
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
        "vi": "Quên rằng một vòng là chu vi 2πr: v = 2πr/T ≈ 0,84 m/s.",
        "en": "It forgot that one turn is the circumference 2πr: v = 2πr/T ≈ 0.84 m/s."
       },
       {
        "vi": "Sai đơn vị chu kì.",
        "en": "Wrong unit for the period."
       },
       {
        "vi": "Phải nhân với T.",
        "en": "It should multiply by T."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đặt r = 0,40 m, T = 3 s trên mô phỏng: v ≈ 0,84 m/s.",
       "en": "Set r = 0.40 m, T = 3 s on the simulation: v ≈ 0.84 m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "In one period the object travels one circumference.",
     "Trong một chu kì vật đi được một chu vi."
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
       "vi": "Tốc độ góc của kim giây đồng hồ là",
       "en": "The angular velocity of a clock's second hand is"
      },
      "chon": [
       {
        "vi": "≈ 0,105 rad/s.",
        "en": "≈ 0.105 rad/s."
       },
       {
        "vi": "60 rad/s.",
        "en": "60 rad/s."
       },
       {
        "vi": "≈ 6,28 rad/s.",
        "en": "≈ 6.28 rad/s."
       },
       {
        "vi": "≈ 0,0017 rad/s.",
        "en": "≈ 0.0017 rad/s."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 60 s; ω = 2π/60 ≈ 0,105 rad/s.",
       "en": "T = 60 s; ω = 2π/60 ≈ 0.105 rad/s."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 31 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 31 practice test with solutions on Góc Lý Tin."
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
    "vi": "Chuyển động tròn quanh ta",
    "en": "Circular motion around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Máy cắt cỏ, máy mài: tia lửa và mảnh vụn văng theo tiếp tuyến, nên người đứng chắn phải tránh hướng đó.",
       "en": "Grinders and mowers throw sparks and debris along the tangent, so people must stay out of that direction."
      },
      {
       "vi": "Trái Đất tự quay với T ≈ 24 h: ω ≈ 7,3·10⁻⁵ rad/s, mọi nơi trên Trái Đất có cùng ω.",
       "en": "The Earth spins with T ≈ 24 h: ω ≈ 7.3 × 10⁻⁵ rad/s, the same everywhere on Earth."
      },
      {
       "vi": "Đồng hồ tốc độ xe máy tính v từ số vòng quay bánh xe.",
       "en": "A motorbike's speedometer works out v from how fast the wheel turns."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: người ở xích đạo hay ở Hà Nội đi nhanh hơn khi Trái Đất quay?",
      "en": "Discuss: who moves faster as the Earth spins, someone at the equator or someone in Hà Nội?"
     }
    }
   ],
   "giang": [
    [
     "Points on the same spinning object share the same angular velocity.",
     "Các điểm trên cùng một vật quay có cùng tốc độ góc."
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
        "circular motion",
        "chuyển động tròn"
       ],
       [
        "uniform circular motion",
        "chuyển động tròn đều"
       ],
       [
        "radian (rad)",
        "rad, đơn vị đo góc"
       ],
       [
        "angular displacement (Δθ)",
        "độ dịch chuyển góc"
       ],
       [
        "angular velocity (ω)",
        "tốc độ góc"
       ],
       [
        "period (T)",
        "chu kì"
       ],
       [
        "frequency (f)",
        "tần số"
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
       "vi": "Viết công thức tốc độ góc và tốc độ, đọc bằng tiếng Anh.",
       "en": "Write the formulas for angular velocity and speed and read them in English."
      },
      {
       "vi": "Vận tốc trong chuyển động tròn đều có hướng nào?",
       "en": "What is the direction of velocity in uniform circular motion?"
      },
      {
       "vi": "Vật quay đều 5 vòng trong 10 s, r = 0,5 m. Tính ω và v.",
       "en": "An object turns 5 times in 10 s with r = 0.5 m. Find ω and v."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: T = 2 s, ω = π ≈ 3,14 rad/s, v ≈ 1,57 m/s.",
      "en": "Answer to question 3: T = 2 s, ω = π ≈ 3.14 rad/s, v ≈ 1.57 m/s."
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
      "vi": "Bài sau: lực hướng tâm và gia tốc hướng tâm. Về nhà làm đề tự luyện Bài 31 trên Góc Lý Tin.",
      "en": "Next lesson: centripetal force and acceleration. At home, do the Lesson 31 practice test on Góc Lý Tin."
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
