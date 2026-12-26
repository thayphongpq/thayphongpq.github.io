/* Bài giảng song ngữ – Vật lí 10 – Bài 31. Động học của chuyển động tròn đều
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: có 2 tệp gần như trùng nội dung, đã đọc cả hai:
     "Bai 31 - ĐỘNG-HỌC-CỦA-CHUYỂN-ĐỘNG-TRÒN-ĐỀU.pptx" (dùng tệp này – thứ tự slide hợp lí, số liệu đúng hơn) và
     "Bai 31 ĐỘNG-HỌC-CỦA-CHUYỂN-ĐỘNG-TRÒN-ĐỀU.pptx" (thứ tự slide đảo, ghi nhầm “12 giờ = 1036800 s”).
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10.
     Tiến trình bám PowerPoint: trò chơi trắc nghiệm 6 câu ôn chương Động lượng → I. Mô tả chuyển động tròn (Phiếu 1, 2:
     radian, kim giờ) → II. Chuyển động tròn đều, tốc độ, tốc độ góc (Phiếu 3: kim giây, kim giờ – kim phút, rôto
     thuỷ điện Hoà Bình) → III. Vận tốc (tiếp tuyến) → Phiếu 4 (kim phút – kim giây, điểm trên xích đạo) → về nhà.
   - Phụ lục I và Phụ lục III: 2 tiết, tuần 31; năng lực số 1.1.NC1b, 3.1.NC1a, 5.2.NC1c; mục tiêu tích hợp AI;
     khung 3439 NLc, NLa (Phụ lục III bị lệch cột, đọc theo nội dung).
   - Trang bài học bai/vl10-b31-chuyen-dong-tron-deu.json (tên tiếng Anh của bài, thuật ngữ).
   Hình: dùng lại ../bai/hinh/vl10-b31-radian.svg, ../bai/hinh/vl10-b31-van-toc-tiep-tuyen.svg;
   hình mới tự vẽ trong thư mục vl10-bai31/ (kim-giay.svg, ve-tinh-dia-tinh.svg – sơ đồ minh hoạ).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến. Các trường giang/hoiGV/lenh/tu/meo như bài mẫu.
   Thầy/cô nên kiểm tra lại:
   - PowerPoint ghi chương là “CHỦ ĐỀ 5: CHUYỂN ĐỘNG TRÒN ĐỀU”; ở đây ghi theo SGK: “Chương VI. Chuyển động tròn”.
   - Phiếu học tập số 3 (kim giây): PowerPoint trả lời “tốc độ của các điểm … là như nhau” – chưa đúng: các điểm cùng tốc độ
     góc nhưng điểm càng xa trục quay có tốc độ (dài) càng lớn (v = ωr). Slide 11 đã sửa và ghi chú.
   - Phiếu học tập số 4, câu 2: PowerPoint ghi “24 giờ = 2 073 600 s” – sai, đúng là 24 h = 86 400 s; đã tính lại
     ω ≈ 7,27·10⁻⁵ rad/s, v ≈ 465 m/s.
   - Số liệu vệ tinh địa tĩnh (r ≈ 42 200 km, T ≈ 24 h, v ≈ 3,07 km/s) là giá trị làm tròn; bánh xe đạp, quạt là số liệu minh hoạ.
   Rà soát 13/12/2026: đã tính lại mọi phép tính (không phát hiện sai số học); “size” → “magnitude” (độ lớn vận tốc, 7 chỗ),
   thêm từ magnitude; sửa câu “momentum is not conserved” (động lượng của một vật không “bảo toàn” mà “thay đổi”, vì bảo toàn
   chỉ nói cho hệ kín) ở slide 5, 14; hình ve-tinh-dia-tinh.svg: bỏ kí tự v⃗ (mũi tên tổ hợp hiển thị thành ô vuông) → “v”.
   Thêm slide 15 (thí nghiệm, them: true): mô phỏng “Uniform circular motion” (walter-fendt.de) và video YouTube
   “Circular Motion Demonstration with Sparkler” (Alom Shaha, ID ID0R43My4Co); các slide sau lùi 1 số (đã sửa các tham chiếu).
   Thêm khbd (8 hoạt động). Thầy xem lại: hình radian và vận tốc tiếp tuyến dùng chung của trang bài học chỉ có chữ tiếng Việt;
   số trang bài tập SGK (tr. 122) lấy theo PowerPoint. (Số slide trong ghi chú này đã theo cách đánh số mới, sau khi thêm slide Từ vựng.)
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (6'), HĐ2.1. (21'), HĐ2.2. (18'), HĐ2.3. (18'), HĐ2.4. (9'), HĐ3. (11'), HĐ4. (7'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai31",
 "tomTat": "../#/bai/bai-31-dong-hoc-cua-chuyen-dong-tron-deu",
 "tieuDe": {
  "vi": "Bài 31. Động học của chuyển động tròn đều",
  "en": "Lesson 31. Kinematics of uniform circular motion"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 31 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bảng phấn; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng và video.",
     "en": "Computer, TV (or projector), speakers; board and chalk; this bilingual slideshow; Internet for the simulation and the video."
    },
    {
     "vi": "Đồng hồ treo tường có kim giây; một quạt bàn (hoặc bánh xe đạp) để minh hoạ; một quả bóng nhẹ buộc dây để minh hoạ vận tốc tiếp tuyến.",
     "en": "A wall clock with a second hand; a desk fan (or a bicycle wheel); a light ball on a string to show the tangent velocity."
    },
    {
     "vi": "Phiếu học tập số 1, 2, 3 (A, B), 4; bảng phụ vẽ đường tròn để vẽ vectơ vận tốc.",
     "en": "Worksheets 1, 2, 3 (A, B) and 4; a board with a circle for drawing velocity vectors."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay (biết chuyển chế độ radian), thước, compa.",
     "en": "Physics 10 textbook, notebook, calculator (with radian mode), ruler and compasses."
    },
    {
     "vi": "Ôn chương V (động lượng); mỗi nhóm một điện thoại hoặc máy tính có bảng tính và trình duyệt (tìm dữ liệu, GeoGebra).",
     "en": "Review Chapter 5 (momentum); one phone or computer per group with a spreadsheet and a browser (data search, GeoGebra)."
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
     "vi": "Hoạt động 1. Mở đầu: Bộ phận nào của xe chuyển động tròn? (6 phút)",
     "en": "Activity 1. Warm-up: which parts of a bicycle move in circles? (6 min)"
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
     "vi": "Ôn chương Động lượng; tạo tình huống: vật chuyển động tròn đều có vận tốc (và động lượng) thay đổi. Nêu được ví dụ chuyển động tròn đều; định nghĩa độ dịch chuyển góc, radian, đổi độ ↔ rad; định nghĩa chuyển động tròn đều và tốc độ v = s/t.",
     "en": "Review the momentum chapter; raise the question: in uniform circular motion the velocity (and momentum) changes. Give examples of uniform circular motion; define angular displacement and the radian; convert degrees ↔ radians; define uniform circular motion and speed v = s/t."
    },
    "noiDung": {
     "vi": "Giới thiệu mục tiêu, năng lực số và AI; trò chơi hộp quà 6 câu ôn chương V, câu 6 làm cầu nối sang bài mới. Phiếu học tập số 1 (mô tô vào cua, kể tên chuyển động tròn); θ = s/r, 1 rad, 2π rad = 360°; bảng quy đổi trên bảng tính (3.1.NC1a); Phiếu học tập số 2 (kim giờ); v = s/t.",
     "en": "Objectives, digital skills and AI; a 6-question mystery-box game on Chapter 5; question 6 leads into the new lesson. Worksheet 1; θ = s/r, 1 rad, 2π rad = 360°; a conversion table in a spreadsheet (3.1.NC1a); Worksheet 2 (the hour hand); v = s/t."
    },
    "sanPham": {
     "vi": "Đáp án 6 câu trắc nghiệm; câu trả lời dự đoán “vì sao động lượng của vật chuyển động tròn đều thay đổi”. Danh sách ví dụ; bảng quy đổi độ – rad của nhóm; lời giải Phiếu 2 (2 m; π/6 rad; 7π/12 rad); đáp án câu hỏi nhanh ≈ 7,0·10⁻⁵ m/s.",
     "en": "Answers to the 6 questions; a first guess at why momentum changes in uniform circular motion. A list of examples; each group's degree–radian table; answers to Worksheet 2 (2 m; π/6 rad; 7π/12 rad); quick question ≈ 7.0 × 10⁻⁵ m/s."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu chương VI và mục tiêu bài (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia lớp 4 đội, phổ biến luật hộp quà: mỗi câu 15 giây, trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm. GV giao Phiếu học tập số 1 theo cặp (slide 6, 5 phút); giảng độ dịch chuyển góc và radian bằng hình (slide 7, 7 phút); giao nhóm lập bảng quy đổi trên bảng tính (slide 8, 5 phút); giao Phiếu học tập số 2 theo nhóm 4 (slide 9, 8 phút); giới thiệu tốc độ (slide 10, 5 phút).",
      "en": "T greets the class and introduces Chapter 6 and the lesson objectives (slides 1–3, 3 minutes); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams and explains the mystery-box rules: 15 seconds per question, 2 points for an answer in English, 1 point in Vietnamese. T gives Worksheet 1 to pairs (slide 6, 5 minutes); T explains angular displacement and the radian with a diagram (slide 7, 7 minutes); T asks groups to make a conversion table in a spreadsheet (slide 8, 5 minutes); T gives Worksheet 2 to groups of four (slide 9, 8 minutes); T introduces speed (slide 10, 5 minutes).",
      "noi": [
       [
        "Good morning, class. Today we start Chapter 6: circular motion.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu Chương VI: Chuyển động tròn."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Work in pairs. Name three things that move in a circle.",
        "Làm việc theo cặp. Kể ba vật chuyển động tròn."
       ],
       [
        "One radian is the angle subtended by an arc equal in length to the radius.",
        "Một radian là góc chắn cung có độ dài bằng bán kính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hộp, đọc câu hỏi, thảo luận 15 giây và giơ tay trả lời (slide 5, 4 phút). Học sinh viết ví dụ, chép công thức, dùng hàm RADIANS/DEGREES hoặc máy tính cầm tay lập bảng; nhóm giải Phiếu 2; cá nhân làm câu hỏi nhanh slide 10.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a box, read the question, discuss for 15 seconds and put up their hands to answer (slide 5, 4 minutes). Ss write examples and copy the formulas; they use the RADIANS/DEGREES functions or a calculator to make the table; groups solve Worksheet 2; each student does the quick question on slide 10.",
      "noi": [
       [
        "Listen and repeat: radian, angular velocity, tangential direction.",
        "Nghe và nhắc lại: radian, angular velocity, tangential direction."
       ],
       [
        "Choose a box. You have fifteen seconds.",
        "Chọn một hộp. Các em có mười lăm giây."
       ],
       [
        "Type =RADIANS(A2) in cell B2, then copy it down.",
        "Gõ =RADIANS(A2) vào ô B2 rồi sao chép xuống."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời và giải thích ngắn; GV mở đáp án, cộng điểm. Cặp đọc ví dụ bằng tiếng Anh; nhóm chia sẻ bảng quy đổi; nhóm 3 trình bày câu 3 Phiếu 2; lớp bấm chọn đáp án câu hỏi nhanh.",
      "en": "A team answers and explains briefly; T shows the answer and gives points. Pairs read their examples in English; groups share their conversion tables; group 3 presents question 3 of Worksheet 2; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Why do you think so?",
        "Vì sao em nghĩ vậy?"
       ],
       [
        "How many radians are there in one hundred and eighty degrees?",
        "Một trăm tám mươi độ bằng bao nhiêu radian?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV dùng câu 6: động lượng chỉ không đổi khi v⃗ không đổi cả độ lớn lẫn hướng; nêu câu hỏi “trong chuyển động tròn đều, vận tốc có không đổi không?” để vào bài. GV chốt: θ = s/r (rad), π rad = 180°; chuyển động tròn đều có tốc độ không đổi, v = s/t. Hết tiết 1, giao đọc trước mục II.2 và III.",
      "en": "T uses question 6: momentum stays the same only when v⃗ keeps both its magnitude and its direction; T asks “In uniform circular motion, is the velocity constant?” to lead into the lesson. T concludes: θ = s/r (in radians), π rad = 180°; uniform circular motion has a constant speed, v = s/t. End of period 1; T asks Ss to read Parts II.2 and III before the next period.",
      "noi": [
       [
        "In uniform circular motion, is the velocity constant? Let's find out.",
        "Trong chuyển động tròn đều, vận tốc có không đổi không? Cùng tìm hiểu."
       ],
       [
        "Uniform circular motion is motion along a circular path at constant speed.",
        "Chuyển động tròn đều là chuyển động trên quỹ đạo tròn với tốc độ không đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Độ dịch chuyển góc. Radian (21 phút)",
     "en": "Activity 2.1. Angular displacement. The radian (21 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 21,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được ví dụ chuyển động tròn đều; định nghĩa độ dịch chuyển góc, radian, đổi độ ↔ rad; định nghĩa chuyển động tròn đều và tốc độ v = s/t.",
     "en": "Give examples of uniform circular motion; define angular displacement and the radian; convert degrees ↔ radians; define uniform circular motion and speed v = s/t."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 1 (mô tô vào cua, kể tên chuyển động tròn); θ = s/r, 1 rad, 2π rad = 360°; bảng quy đổi trên bảng tính (3.1.NC1a); Phiếu học tập số 2 (kim giờ); v = s/t.",
     "en": "Worksheet 1; θ = s/r, 1 rad, 2π rad = 360°; a conversion table in a spreadsheet (3.1.NC1a); Worksheet 2 (the hour hand); v = s/t."
    },
    "sanPham": {
     "vi": "Danh sách ví dụ; bảng quy đổi độ – rad của nhóm; lời giải Phiếu 2 (2 m; π/6 rad; 7π/12 rad); đáp án câu hỏi nhanh ≈ 7,0·10⁻⁵ m/s.",
     "en": "A list of examples; each group's degree–radian table; answers to Worksheet 2 (2 m; π/6 rad; 7π/12 rad); quick question ≈ 7.0 × 10⁻⁵ m/s."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập số 1 theo cặp (slide 6, 5 phút); giảng độ dịch chuyển góc và radian bằng hình (slide 7, 7 phút); giao nhóm lập bảng quy đổi trên bảng tính (slide 8, 5 phút); giao Phiếu học tập số 2 theo nhóm 4 (slide 9, 8 phút); giới thiệu tốc độ (slide 10, 5 phút).",
      "en": "T gives Worksheet 1 to pairs (slide 6, 5 minutes); T explains angular displacement and the radian with a diagram (slide 7, 7 minutes); T asks groups to make a conversion table in a spreadsheet (slide 8, 5 minutes); T gives Worksheet 2 to groups of four (slide 9, 8 minutes); T introduces speed (slide 10, 5 minutes).",
      "noi": [
       [
        "Work in pairs. Name three things that move in a circle.",
        "Làm việc theo cặp. Kể ba vật chuyển động tròn."
       ],
       [
        "One radian is the angle subtended by an arc equal in length to the radius.",
        "Một radian là góc chắn cung có độ dài bằng bán kính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh viết ví dụ, chép công thức, dùng hàm RADIANS/DEGREES hoặc máy tính cầm tay lập bảng; nhóm giải Phiếu 2; cá nhân làm câu hỏi nhanh slide 10.",
      "en": "Ss write examples and copy the formulas; they use the RADIANS/DEGREES functions or a calculator to make the table; groups solve Worksheet 2; each student does the quick question on slide 10.",
      "noi": [
       [
        "Type =RADIANS(A2) in cell B2, then copy it down.",
        "Gõ =RADIANS(A2) vào ô B2 rồi sao chép xuống."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp đọc ví dụ bằng tiếng Anh; nhóm chia sẻ bảng quy đổi; nhóm 3 trình bày câu 3 Phiếu 2; lớp bấm chọn đáp án câu hỏi nhanh.",
      "en": "Pairs read their examples in English; groups share their conversion tables; group 3 presents question 3 of Worksheet 2; the class chooses the answer to the quick question.",
      "noi": [
       [
        "How many radians are there in one hundred and eighty degrees?",
        "Một trăm tám mươi độ bằng bao nhiêu radian?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: θ = s/r (rad), π rad = 180°; chuyển động tròn đều có tốc độ không đổi, v = s/t. Hết tiết 1, giao đọc trước mục II.2 và III.",
      "en": "T concludes: θ = s/r (in radians), π rad = 180°; uniform circular motion has a constant speed, v = s/t. End of period 1; T asks Ss to read Parts II.2 and III before the next period.",
      "noi": [
       [
        "Uniform circular motion is motion along a circular path at constant speed.",
        "Chuyển động tròn đều là chuyển động trên quỹ đạo tròn với tốc độ không đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Chuyển động tròn đều. Tốc độ (18 phút)",
     "en": "Activity 2.2. Uniform circular motion. Speed (18 min)"
    },
    "slide": [
     10,
     10
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được ví dụ chuyển động tròn đều; định nghĩa độ dịch chuyển góc, radian, đổi độ ↔ rad; định nghĩa chuyển động tròn đều và tốc độ v = s/t.",
     "en": "Give examples of uniform circular motion; define angular displacement and the radian; convert degrees ↔ radians; define uniform circular motion and speed v = s/t."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 1 (mô tô vào cua, kể tên chuyển động tròn); θ = s/r, 1 rad, 2π rad = 360°; bảng quy đổi trên bảng tính (3.1.NC1a); Phiếu học tập số 2 (kim giờ); v = s/t.",
     "en": "Worksheet 1; θ = s/r, 1 rad, 2π rad = 360°; a conversion table in a spreadsheet (3.1.NC1a); Worksheet 2 (the hour hand); v = s/t."
    },
    "sanPham": {
     "vi": "Danh sách ví dụ; bảng quy đổi độ – rad của nhóm; lời giải Phiếu 2 (2 m; π/6 rad; 7π/12 rad); đáp án câu hỏi nhanh ≈ 7,0·10⁻⁵ m/s.",
     "en": "A list of examples; each group's degree–radian table; answers to Worksheet 2 (2 m; π/6 rad; 7π/12 rad); quick question ≈ 7.0 × 10⁻⁵ m/s."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập số 1 theo cặp (slide 6, 5 phút); giảng độ dịch chuyển góc và radian bằng hình (slide 7, 7 phút); giao nhóm lập bảng quy đổi trên bảng tính (slide 8, 5 phút); giao Phiếu học tập số 2 theo nhóm 4 (slide 9, 8 phút); giới thiệu tốc độ (slide 10, 5 phút).",
      "en": "T gives Worksheet 1 to pairs (slide 6, 5 minutes); T explains angular displacement and the radian with a diagram (slide 7, 7 minutes); T asks groups to make a conversion table in a spreadsheet (slide 8, 5 minutes); T gives Worksheet 2 to groups of four (slide 9, 8 minutes); T introduces speed (slide 10, 5 minutes).",
      "noi": [
       [
        "Work in pairs. Name three things that move in a circle.",
        "Làm việc theo cặp. Kể ba vật chuyển động tròn."
       ],
       [
        "One radian is the angle subtended by an arc equal in length to the radius.",
        "Một radian là góc chắn cung có độ dài bằng bán kính."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh viết ví dụ, chép công thức, dùng hàm RADIANS/DEGREES hoặc máy tính cầm tay lập bảng; nhóm giải Phiếu 2; cá nhân làm câu hỏi nhanh slide 10.",
      "en": "Ss write examples and copy the formulas; they use the RADIANS/DEGREES functions or a calculator to make the table; groups solve Worksheet 2; each student does the quick question on slide 10.",
      "noi": [
       [
        "Type =RADIANS(A2) in cell B2, then copy it down.",
        "Gõ =RADIANS(A2) vào ô B2 rồi sao chép xuống."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp đọc ví dụ bằng tiếng Anh; nhóm chia sẻ bảng quy đổi; nhóm 3 trình bày câu 3 Phiếu 2; lớp bấm chọn đáp án câu hỏi nhanh.",
      "en": "Pairs read their examples in English; groups share their conversion tables; group 3 presents question 3 of Worksheet 2; the class chooses the answer to the quick question.",
      "noi": [
       [
        "How many radians are there in one hundred and eighty degrees?",
        "Một trăm tám mươi độ bằng bao nhiêu radian?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: θ = s/r (rad), π rad = 180°; chuyển động tròn đều có tốc độ không đổi, v = s/t. Hết tiết 1, giao đọc trước mục II.2 và III.",
      "en": "T concludes: θ = s/r (in radians), π rad = 180°; uniform circular motion has a constant speed, v = s/t. End of period 1; T asks Ss to read Parts II.2 and III before the next period.",
      "noi": [
       [
        "Uniform circular motion is motion along a circular path at constant speed.",
        "Chuyển động tròn đều là chuyển động trên quỹ đạo tròn với tốc độ không đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Tốc độ góc, chu kì, tần số (18 phút)",
     "en": "Activity 2.3. Angular speed, period and frequency (18 min)"
    },
    "slide": [
     11,
     13
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Định nghĩa tốc độ góc, chu kì, tần số; thiết lập v = ωr; phân tích hướng và đặc điểm của vectơ vận tốc (tiếp tuyến, độ lớn không đổi, hướng luôn đổi).",
     "en": "Define angular speed, period and frequency; derive v = ωr; describe the velocity vector (tangent, constant magnitude, changing direction)."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 3A (kim giây); ω = Δθ/Δt, T = 2π/ω, f = 1/T, ω = 2πf, v = ωr; Phiếu 3B (kim giờ, kim phút, rôto Hoà Bình); vận tốc tiếp tuyến; mô phỏng Walter Fendt và video que pháo bông.",
     "en": "Worksheet 3A (second hand); ω = Δθ/Δt, T = 2π/ω, f = 1/T, ω = 2πf, v = ωr; Worksheet 3B (clock hands, Hoa Binh rotor); tangent velocity; the Walter Fendt simulation and the sparkler video."
    },
    "sanPham": {
     "vi": "Kết luận Phiếu 3A; lời giải Phiếu 3B (1,45·10⁻⁴ rad/s; 1,75·10⁻³ rad/s; 13,1 rad/s); hình vẽ vectơ vận tốc tại 4 điểm; dự đoán 3,14 m/s được mô phỏng kiểm chứng.",
     "en": "Conclusion of Worksheet 3A; answers to 3B (1.45 × 10⁻⁴ rad/s; 1.75 × 10⁻³ rad/s; 13.1 rad/s); velocity vectors at 4 points; the 3.14 m/s prediction checked."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho học sinh quan sát kim giây đồng hồ treo tường, giao Phiếu 3A (slide 11, 4 phút); giảng chu kì, tần số, v = ωr (slide 12, 4 phút); giao Phiếu 3B: nhóm A câu 1, nhóm B câu 2 (slide 13, 5 phút); quay quả bóng buộc dây, hỏi “dây đứt thì bóng bay theo hướng nào?” (slide 14, 4 phút); slide 15 (phần thêm): yêu cầu dự đoán rồi chạy mô phỏng, chiếu video (6 phút).",
      "en": "T asks Ss to watch the second hand of the wall clock and gives Worksheet 3A (slide 11, 4 minutes); T explains period, frequency and v = ωr (slide 12, 4 minutes); T gives Worksheet 3B: group A does question 1, group B question 2 (slide 13, 5 minutes); T whirls a ball on a string and asks “If the string breaks, which way does the ball fly?” (slide 14, 4 minutes); slide 15 (extra): Ss predict, then T runs the simulation and plays the video (6 minutes).",
      "noi": [
       [
        "Look at the second hand. Which point moves a longer distance in one second?",
        "Nhìn kim giây. Điểm nào đi được quãng đường dài hơn trong một giây?"
       ],
       [
        "If the string breaks, which way does the ball fly?",
        "Nếu dây đứt, quả bóng bay theo hướng nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh so sánh cung đi được của hai điểm trên kim; chép công thức; nhóm giải Phiếu 3B; vẽ vectơ vận tốc tại 4 điểm; ghi dự đoán, quan sát mũi tên vận tốc và tia lửa.",
      "en": "Ss compare the arcs travelled by two points on the hand; they copy the formulas; groups solve Worksheet 3B; they draw the velocity vectors at 4 points; they write a prediction and watch the velocity arrows and the sparks.",
      "noi": [
       [
        "Draw the velocity vector at each point. It is tangent to the circle.",
        "Vẽ vectơ vận tốc tại mỗi điểm. Nó tiếp tuyến với đường tròn."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày Phiếu 3A, 3B; học sinh đọc công thức bằng tiếng Anh (“v equals omega times r”); lớp chọn đáp án câu hỏi viên đá; so sánh dự đoán với mô phỏng.",
      "en": "Group representatives present Worksheets 3A and 3B; Ss read the formula aloud in English (“v equals omega r”); the class chooses the answer to the stone question; Ss compare their predictions with the simulation.",
      "noi": [
       [
        "Read the formula aloud: v equals omega r.",
        "Đọc to công thức: v bằng omega nhân r."
       ],
       [
        "Do you agree with group A? Why or why not?",
        "Em có đồng ý với nhóm A không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mọi điểm trên vật quay có cùng ω, điểm xa trục có v lớn hơn; vectơ vận tốc tiếp tuyến, độ lớn không đổi, hướng luôn thay đổi → động lượng của vật thay đổi; chuyển động tròn đều có gia tốc (học ở Bài 32).",
      "en": "T concludes: all points on a rotating object have the same ω, and points farther from the axis have a greater v; the velocity vector is tangent to the circle, its magnitude is constant but its direction always changes → the momentum of the object changes; uniform circular motion has an acceleration (Lesson 32).",
      "noi": [
       [
        "The speed is constant, but the velocity changes because its direction changes.",
        "Tốc độ không đổi nhưng vận tốc thay đổi vì hướng của nó thay đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Vận tốc trong chuyển động tròn đều (9 phút)",
     "en": "Activity 2.4. Velocity in uniform circular motion (9 min)"
    },
    "slide": [
     14,
     16
    ],
    "tiet": 2,
    "phut": 9,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Định nghĩa tốc độ góc, chu kì, tần số; thiết lập v = ωr; phân tích hướng và đặc điểm của vectơ vận tốc (tiếp tuyến, độ lớn không đổi, hướng luôn đổi). Giải bài toán đơn giản về chu kì, tốc độ góc, tốc độ trong tình huống thực tế (kim đồng hồ, Trái Đất tự quay).",
     "en": "Define angular speed, period and frequency; derive v = ωr; describe the velocity vector (tangent, constant magnitude, changing direction). Solve simple real-life problems on period, angular speed and speed (clock hands, the spinning Earth)."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 3A (kim giây); ω = Δθ/Δt, T = 2π/ω, f = 1/T, ω = 2πf, v = ωr; Phiếu 3B (kim giờ, kim phút, rôto Hoà Bình); vận tốc tiếp tuyến; mô phỏng Walter Fendt và video que pháo bông. Tỉ số chu kì, tỉ số tốc độ đầu kim phút – kim giây; tốc độ góc, tốc độ của điểm trên xích đạo; câu hỏi nhanh về điểm ở Hà Nội.",
     "en": "Worksheet 3A (second hand); ω = Δθ/Δt, T = 2π/ω, f = 1/T, ω = 2πf, v = ωr; Worksheet 3B (clock hands, Hoa Binh rotor); tangent velocity; the Walter Fendt simulation and the sparkler video. Ratios of periods and tip speeds of the minute and second hands; ω and v of a point on the equator; a quick question about Hanoi."
    },
    "sanPham": {
     "vi": "Kết luận Phiếu 3A; lời giải Phiếu 3B (1,45·10⁻⁴ rad/s; 1,75·10⁻³ rad/s; 13,1 rad/s); hình vẽ vectơ vận tốc tại 4 điểm; dự đoán 3,14 m/s được mô phỏng kiểm chứng. Lời giải: 60; 1/75; 86 400 s; 7,27·10⁻⁵ rad/s; ≈ 465 m/s.",
     "en": "Conclusion of Worksheet 3A; answers to 3B (1.45 × 10⁻⁴ rad/s; 1.75 × 10⁻³ rad/s; 13.1 rad/s); velocity vectors at 4 points; the 3.14 m/s prediction checked. Answers: 60; 1/75; 86,400 s; 7.27 × 10⁻⁵ rad/s; ≈ 465 m/s."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cho học sinh quan sát kim giây đồng hồ treo tường, giao Phiếu 3A (slide 11, 4 phút); giảng chu kì, tần số, v = ωr (slide 12, 4 phút); giao Phiếu 3B: nhóm A câu 1, nhóm B câu 2 (slide 13, 5 phút); quay quả bóng buộc dây, hỏi “dây đứt thì bóng bay theo hướng nào?” (slide 14, 4 phút); slide 15 (phần thêm): yêu cầu dự đoán rồi chạy mô phỏng, chiếu video (6 phút). GV giao Phiếu học tập số 4: dãy trái câu 1, dãy phải câu 2 (slide 16, 6 phút).",
      "en": "T asks Ss to watch the second hand of the wall clock and gives Worksheet 3A (slide 11, 4 minutes); T explains period, frequency and v = ωr (slide 12, 4 minutes); T gives Worksheet 3B: group A does question 1, group B question 2 (slide 13, 5 minutes); T whirls a ball on a string and asks “If the string breaks, which way does the ball fly?” (slide 14, 4 minutes); slide 15 (extra): Ss predict, then T runs the simulation and plays the video (6 minutes). T gives Worksheet 4: the left side of the class does question 1, the right side question 2 (slide 16, 6 minutes).",
      "noi": [
       [
        "Look at the second hand. Which point moves a longer distance in one second?",
        "Nhìn kim giây. Điểm nào đi được quãng đường dài hơn trong một giây?"
       ],
       [
        "If the string breaks, which way does the ball fly?",
        "Nếu dây đứt, quả bóng bay theo hướng nào?"
       ],
       [
        "The left side does question 1, the right side does question 2.",
        "Dãy trái làm câu 1, dãy phải làm câu 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh so sánh cung đi được của hai điểm trên kim; chép công thức; nhóm giải Phiếu 3B; vẽ vectơ vận tốc tại 4 điểm; ghi dự đoán, quan sát mũi tên vận tốc và tia lửa. Học sinh giải cá nhân 3 phút, so với bạn cùng bàn; nhắc đổi km ra m, giờ ra giây.",
      "en": "Ss compare the arcs travelled by two points on the hand; they copy the formulas; groups solve Worksheet 3B; they draw the velocity vectors at 4 points; they write a prediction and watch the velocity arrows and the sparks. Ss work alone for 3 minutes, then compare with their partner; T reminds them to convert km to m and hours to seconds.",
      "noi": [
       [
        "Draw the velocity vector at each point. It is tangent to the circle.",
        "Vẽ vectơ vận tốc tại mỗi điểm. Nó tiếp tuyến với đường tròn."
       ],
       [
        "Swap worksheets with your partner and check the answers.",
        "Đổi phiếu với bạn cùng bàn và kiểm tra đáp án."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày Phiếu 3A, 3B; học sinh đọc công thức bằng tiếng Anh (“v equals omega times r”); lớp chọn đáp án câu hỏi viên đá; so sánh dự đoán với mô phỏng. Hai học sinh lên bảng trình bày; lớp nhận xét; cả lớp chọn đáp án câu hỏi Hà Nội.",
      "en": "Group representatives present Worksheets 3A and 3B; Ss read the formula aloud in English (“v equals omega r”); the class chooses the answer to the stone question; Ss compare their predictions with the simulation. Two Ss present on the board; the class comments; everyone chooses the answer to the Hanoi question.",
      "noi": [
       [
        "Read the formula aloud: v equals omega r.",
        "Đọc to công thức: v bằng omega nhân r."
       ],
       [
        "Do you agree with group A? Why or why not?",
        "Em có đồng ý với nhóm A không? Vì sao?"
       ],
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mọi điểm trên vật quay có cùng ω, điểm xa trục có v lớn hơn; vectơ vận tốc tiếp tuyến, độ lớn không đổi, hướng luôn thay đổi → động lượng của vật thay đổi; chuyển động tròn đều có gia tốc (học ở Bài 32). GV sửa lỗi thường gặp (đổi đơn vị thời gian, quên r khi tính v); nhấn mạnh v = ωr với r là bán kính quỹ đạo.",
      "en": "T concludes: all points on a rotating object have the same ω, and points farther from the axis have a greater v; the velocity vector is tangent to the circle, its magnitude is constant but its direction always changes → the momentum of the object changes; uniform circular motion has an acceleration (Lesson 32). T corrects common mistakes (converting time units, forgetting r when calculating v) and stresses that in v = ωr, r is the radius of the circular path.",
      "noi": [
       [
        "The speed is constant, but the velocity changes because its direction changes.",
        "Tốc độ không đổi nhưng vận tốc thay đổi vì hướng của nó thay đổi."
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
     "vi": "Hoạt động 3. Luyện tập (11 phút)",
     "en": "Activity 3. Practice (11 min)"
    },
    "slide": [
     17,
     19
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tìm, lọc dữ liệu về vật chuyển động tròn thực tế (1.1.NC1b); vẽ sơ đồ vectơ vận tốc, tuỳ chỉnh phần mềm (3.1.NC1a, 5.2.NC1c); biết AI hỗ trợ giám sát, dự báo quỹ đạo, chu kì; đánh giá câu trả lời của AI; đề xuất ý tưởng AI cho vệ tinh viễn thông (NLc, NLa). Củng cố đổi độ – rad, chu kì, tốc độ góc, v = ωr, đặc điểm vectơ vận tốc; luyện đọc công thức bằng tiếng Anh.",
     "en": "Search and filter data on real circular motion; draw velocity vectors and set up software; learn how AI predicts orbits and periods; check an AI answer; suggest an AI idea for communication satellites. Practise degree–radian conversion, period, angular speed, v = ωr and the velocity vector; read formulas in English."
    },
    "noiDung": {
     "vi": "Tìm số liệu vệ tinh địa tĩnh, quạt; lập bảng r – T – f – ω – v; GeoGebra vẽ vectơ vận tốc; câu trả lời AI mẫu có lỗi (dùng bán kính Trái Đất thay bán kính quỹ đạo). 8 hộp quà (1 hộp may mắn).",
     "en": "Find data on a geostationary satellite and a fan; a table r – T – f – ω – v; velocity vectors in GeoGebra; a sample AI answer with a mistake (Earth's radius instead of the orbit radius). 8 boxes (1 lucky box)."
    },
    "sanPham": {
     "vi": "Bảng dữ liệu nhóm có ghi nguồn (vệ tinh địa tĩnh v ≈ 3,07 km/s); chỉ ra lỗi của câu trả lời AI; một ý tưởng AI cho vệ tinh phục vụ cộng đồng. Câu trả lời các hộp; điểm của các đội.",
     "en": "Each group's data table with sources (geostationary satellite v ≈ 3.07 km/s); the mistake in the AI answer; one AI idea for satellites. Answers to the boxes; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn từ khoá tìm kiếm, cách chọn nguồn tin cậy và lập bảng (slide 17, 5 phút); chiếu câu trả lời AI mẫu, giao nhóm tìm lỗi và đề xuất ý tưởng AI (slide 18, 4 phút). GV tổ chức trò chơi theo 4 đội, mỗi hộp 20 giây (slide 19, 5 phút).",
      "en": "T shows search keywords, how to choose reliable sources and how to make the table (slide 17, 5 minutes); T shows a sample AI answer and asks groups to find the mistake and suggest an AI idea (slide 18, 4 minutes). T organises the game for 4 teams, 20 seconds per box (slide 19, 5 minutes).",
      "noi": [
       [
        "Search for the period and the orbit radius of a geostationary satellite. Write down your source.",
        "Tìm chu kì và bán kính quỹ đạo của vệ tinh địa tĩnh. Ghi lại nguồn."
       ],
       [
        "Choose a box. You have twenty seconds.",
        "Chọn một hộp. Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm số liệu trên điện thoại, nhập bảng tính, tính v; đọc câu trả lời AI, tính lại bằng v = ωr với r ≈ 4,22·10⁷ m; thảo luận ý tưởng. Đội chọn hộp, thảo luận, dùng máy tính cầm tay.",
      "en": "Groups find data on their phones, type it into a spreadsheet and calculate v; they read the AI answer and recalculate with v = ωr, r ≈ 4.22 × 10⁷ m; they discuss their ideas. Teams choose a box, discuss and use their calculators.",
      "noi": [
       [
        "Check the AI answer with the formula v equals omega r.",
        "Kiểm tra câu trả lời của AI bằng công thức v bằng omega nhân r."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm đọc kết quả và nguồn; chọn đáp án câu hỏi “AI sai ở đâu”; một nhóm nêu ý tưởng AI cho vệ tinh. Đội trả lời; trả lời bằng tiếng Anh được 2 điểm.",
      "en": "Groups read their results and sources; they choose the answer to “Where is the AI wrong?”; one group presents an AI idea for satellites. A team answers; an answer in English scores 2 points.",
      "noi": [
       [
        "The AI used the radius of the Earth instead of the radius of the orbit.",
        "AI đã dùng bán kính Trái Đất thay cho bán kính quỹ đạo."
       ],
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét độ tin cậy nguồn; nhắc luôn kiểm chứng kết quả của AI bằng công thức. Lớp không có mạng: dùng số liệu mẫu trên slide; phần vẽ GeoGebra và bảng dữ liệu giao về nhà. GV công bố đáp án, sửa nhanh các lỗi.",
      "en": "T comments on how reliable the sources are and reminds Ss to always check AI results with a formula. Classes without Internet use the sample data on the slide; the GeoGebra drawing and the data table become homework. T gives the answers and quickly corrects mistakes.",
      "noi": [
       [
        "Always check an AI answer with physics.",
        "Luôn kiểm chứng câu trả lời của AI bằng vật lí."
       ],
       [
        "Well done! That's exactly right.",
        "Giỏi lắm! Hoàn toàn chính xác."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: một điểm trên xích đạo (7 phút)",
     "en": "Activity 4. Application: a point on the equator (7 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 2,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Vận dụng kiến thức vào xe đạp, quạt bàn; nhận ra tính chu kì của chuyển động trong tự nhiên. Hệ thống kiến thức, từ vựng; kiểm tra nhanh; giao nhiệm vụ về nhà.",
     "en": "Apply the ideas to a bicycle and a desk fan; see periodic motion in nature. Sum up knowledge and vocabulary; quick check; give homework."
    },
    "noiDung": {
     "vi": "Bánh xe đạp (6,6 m/s ≈ 24 km/h), đầu cánh quạt (≈ 25 m/s), chu kì Trái Đất, Mặt Trăng. Ghép thẻ Anh – Việt; đúng/sai (phần thêm); Ghi nhớ; bài tập SGK, chuẩn bị Bài 32.",
     "en": "A bicycle wheel (6.6 m/s ≈ 24 km/h), a fan blade tip (≈ 25 m/s), periods of the Earth and the Moon. Match the cards; true or false (extra); Remember box; textbook exercises; prepare Lesson 32."
    },
    "sanPham": {
     "vi": "Câu trả lời của học sinh; một ví dụ chuyển động có chu kì hằng ngày. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Students' answers; one everyday periodic motion. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu các tình huống (slide 20, 3 phút), hỏi “đạp nhanh hơn thì ω và v thay đổi thế nào?”. GV tổ chức ghép thẻ (slide 21, 3 phút) – kiểm tra nhanh từ khoá của bảng từ vựng – và đúng/sai nếu còn giờ (slide 22); chiếu tổng kết (slide 23, 2 phút).",
      "en": "T presents the situations (slide 20, 3 minutes) and asks “If you pedal faster, how do ω and v change?”. T organises the card-matching game (slide 21, 3 minutes) as a quick check of the key words in the vocabulary list, and true or false if there is time (slide 22); T shows the summary (slide 23, 2 minutes).",
      "noi": [
       [
        "If you pedal faster, how do omega and v change?",
        "Nếu đạp nhanh hơn, omega và v thay đổi thế nào?"
       ],
       [
        "Let's check the key words. Come to the board and match the cards.",
        "Cùng kiểm tra từ khoá. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, kể một chuyển động có chu kì. Học sinh lên bảng ghép thẻ, đọc to từ tiếng Anh; cả lớp giơ thẻ Đúng/Sai.",
      "en": "Ss discuss in pairs for 1 minute and name one periodic motion. Ss come to the board to match the cards and read the English words aloud; the class shows TRUE/FALSE cards.",
      "noi": [
       [
        "Tell your partner one motion that repeats with a period.",
        "Kể cho bạn một chuyển động lặp lại có chu kì."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Vài học sinh trả lời bằng câu tiếng Anh ngắn. Đội nhanh và đúng nhất được khen.",
      "en": "A few Ss answer in short English sentences. The fastest team with correct answers is praised."
     },
     "ketLuan": {
      "vi": "GV chốt và nhắc an toàn: không thò tay vào quạt đang quay. GV tổng kết, giao bài tập SGK, hoàn thành bảng dữ liệu và ý tưởng AI; giới thiệu Bài 32; chào lớp (slide 24).",
      "en": "T concludes and gives a safety reminder: never put your hand into a spinning fan. T sums up and gives the textbook exercises, the data table and the AI idea to finish; T introduces Lesson 32; T says goodbye (slide 24).",
      "noi": [
       [
        "Be careful! Never put your hand into a spinning fan.",
        "Cẩn thận! Không bao giờ thò tay vào quạt đang quay."
       ],
       [
        "To sum up, v equals omega r, and the velocity is always tangent to the circle.",
        "Tóm lại, v bằng omega nhân r, và vận tốc luôn tiếp tuyến với đường tròn."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây thôi. Hẹn gặp lại."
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
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 31 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 31 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start a new chapter: circular motion.",
     "Chào cả lớp. Hôm nay ta bắt đầu chương mới: chuyển động tròn."
    ],
    [
     "Wheels, fans, clock hands and satellites all move in circles.",
     "Bánh xe, quạt, kim đồng hồ và vệ tinh đều chuyển động tròn."
    ],
    [
     "We will learn new quantities: angular displacement, angular speed, period and frequency.",
     "Ta sẽ học các đại lượng mới: độ dịch chuyển góc, tốc độ góc, chu kì và tần số."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 31, please.",
     "Các em mở sách đến Bài 31."
    ],
    [
     "Take out your calculator. Check that it can work in radians.",
     "Lấy máy tính cầm tay ra. Kiểm tra máy có chế độ radian."
    ]
   ],
   "tu": [
    [
     "circular motion",
     "/ˈsɜːkjələ ˈməʊʃn/",
     "chuyển động tròn"
    ],
    [
     "uniform",
     "/ˈjuːnɪfɔːm/",
     "đều"
    ],
    [
     "kinematics",
     "/ˌkɪnɪˈmætɪks/",
     "động học"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 31). Tiết 1: từ vựng (slide 4), khởi động (trò chơi trắc nghiệm ôn chương V), I. Mô tả chuyển động tròn (Phiếu 1), độ dịch chuyển góc, radian, bảng quy đổi, Phiếu 2, II.1 tốc độ (slide 1–10). Tiết 2: tốc độ góc (Phiếu 3), chu kì, tần số, III. Vận tốc, Phiếu 4, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 11–23). Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Nêu được ví dụ thực tế về chuyển động tròn đều (đầu kim đồng hồ, vệ tinh địa tĩnh, cánh quạt khi đã quay ổn định).",
       "en": "Give real examples of uniform circular motion (the tip of a clock hand, a geostationary satellite, a fan blade turning steadily)."
      },
      {
       "vi": "Phân tích được hướng và đặc điểm của vectơ vận tốc trong chuyển động tròn.",
       "en": "Describe the direction and features of the velocity vector in circular motion."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: giải bài toán đơn giản về tốc độ góc, tốc độ, chu kì, tần số trong tình huống thực tế; vận dụng vào chuyển động tròn quanh ta; nhận ra tính chu kì của các chuyển động trong tự nhiên và kĩ thuật.",
      "en": "**Skills**: solve simple real-life problems on angular speed, speed, period and frequency; use them for circular motion around us; see the repeating (periodic) nature of motion in nature and technology."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: hứng thú tìm hiểu chuyển động cong, tròn; tỉ mỉ, chính xác khi đổi độ sang radian và xử lí số liệu; trung thực khi báo cáo kết quả.",
      "en": "**Attitudes**: be curious about curved and circular motion; be careful and accurate when you change degrees to radians and work with data; report results honestly."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "You will describe circular motion with angles, not only with distances.",
     "Các em sẽ mô tả chuyển động tròn bằng góc, không chỉ bằng quãng đường."
    ]
   ],
   "hoiGV": [
    [
     "Can you name one thing in this room that moves in a circle?",
     "Em kể một vật trong phòng này chuyển động tròn?",
     "The ceiling fan, the clock hands (quạt trần, kim đồng hồ)."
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
     "geostationary satellite",
     "/ˌdʒiːəʊˈsteɪʃənri ˈsætəlaɪt/",
     "vệ tinh địa tĩnh"
    ],
    [
     "periodic",
     "/ˌpɪəriˈɒdɪk/",
     "tuần hoàn, có chu kì"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I, giữ đúng ý."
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
    }
   ],
   "giang": [
    [
     "Today you will search for real data about satellites and fans.",
     "Hôm nay các em sẽ tìm dữ liệu thật về vệ tinh và quạt."
    ],
    [
     "We will also check an AI answer with our formulas.",
     "Ta cũng kiểm chứng một câu trả lời của AI bằng công thức."
    ]
   ],
   "hoiGV": [
    [
     "What is a satellite used for?",
     "Vệ tinh dùng để làm gì?",
     "TV, phone, internet, weather, GPS (truyền hình, điện thoại, internet, thời tiết, định vị)."
    ]
   ],
   "tu": [
    [
     "search",
     "/sɜːtʃ/",
     "tìm kiếm"
    ],
    [
     "communication satellite",
     "/kəˌmjuːnɪˈkeɪʃn ˈsætəlaɪt/",
     "vệ tinh viễn thông"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (Phụ lục III lệch cột, đọc theo nội dung). Thực hiện ở slide 8 (bảng quy đổi), slide 17 (tìm dữ liệu vệ tinh, vẽ vectơ) và slide 18 (AI)."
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
        "circular motion",
        "chuyển động tròn",
        "An object undergoes circular motion when it moves along a circular path."
       ],
       [
        "uniform circular motion",
        "chuyển động tròn đều",
        "Uniform circular motion is motion along a circular path at constant speed."
       ],
       [
        "radian (rad)",
        "rad, đơn vị đo góc",
        "One radian is the angle at the centre of a circle subtended by an arc equal in length to the radius."
       ],
       [
        "angular displacement (Δθ)",
        "độ dịch chuyển góc",
        "The angular displacement of a point moving on a circle is the angle it sweeps out, measured in radians."
       ],
       [
        "angular velocity (ω)",
        "tốc độ góc",
        "Angular velocity is the angular displacement swept out per unit time: ω = Δθ/Δt."
       ],
       [
        "period (T)",
        "chu kì",
        "The period of uniform circular motion is the time needed to complete one full revolution."
       ],
       [
        "frequency (f)",
        "tần số",
        "The frequency is the number of revolutions completed per second: f = 1/T."
       ],
       [
        "tangent / tangential direction",
        "phương tiếp tuyến",
        "The velocity vector in circular motion always points in the tangential direction of the circular path."
       ],
       [
        "radius of the circular path (r)",
        "bán kính quỹ đạo tròn",
        "The speed of a point in uniform circular motion is related to its angular velocity and the radius of the circular path by v = ωr."
       ],
       [
        "hertz (Hz)",
        "héc (đơn vị của tần số)",
        "Frequency is measured in hertz (Hz), where 1 Hz means one revolution per second."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Tốc độ góc bằng độ dịch chuyển góc chia cho thời gian.”",
       "en": "Useful language: “The angular velocity equals the angular displacement divided by the time taken.”"
      },
      {
       "vi": "Mẫu câu: “Tốc độ không đổi nhưng vận tốc thay đổi vì hướng của nó luôn thay đổi.”",
       "en": "Useful language: “The speed is constant, but the velocity changes because its direction is always changing.”"
      },
      {
       "vi": "Mẫu câu: “Điểm A có tốc độ lớn hơn điểm B vì nó ở xa trục quay hơn.”",
       "en": "Useful language: “Point A has a greater speed than point B because it is farther from the axis.”"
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
     "Listen and repeat: radian, angular velocity, tangential direction.",
     "Nghe và nhắc lại: radian, angular velocity, tangential direction."
    ],
    [
     "In this lesson, “angular velocity” and “angular speed” mean the same quantity, omega.",
     "Trong bài này, “angular velocity” và “angular speed” đều chỉ tốc độ góc."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “chu kì”?",
     "Từ nào có nghĩa là “chu kì”?",
     "Period."
    ],
    [
     "What is the unit of frequency?",
     "Đơn vị của tần số là gì?",
     "Hertz, Hz (héc)."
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
     "radian",
     "/ˈreɪdiən/",
     "rad, đơn vị đo góc"
    ],
    [
     "angular velocity",
     "/ˈæŋɡjələ vəˈlɒsəti/",
     "tốc độ góc"
    ],
    [
     "tangential",
     "/tænˈdʒenʃl/",
     "(thuộc) tiếp tuyến"
    ],
    [
     "subtend",
     "/səbˈtend/",
     "chắn (cung)"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (radian, angular velocity, tangential); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: uniform circular motion, angular displacement, angular velocity, period, frequency, tangential direction, radius of the circular path, radian). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 23 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất. Lưu ý thuật ngữ: tài liệu của Bộ gọi ω là “angular velocity”, các slide của bài dùng “angular speed” – cả hai đều dịch là tốc độ góc (SGK); nói rõ cho học sinh ngay ở slide này."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Bộ phận nào của xe chuyển động tròn?",
    "en": "Period 1 · Activity 1. Warm-up: which parts of a bicycle move in circles?"
   },
   "tieu": {
    "vi": "Trò chơi: Ôn tập chương Động lượng",
    "en": "Game: Review the momentum chapter"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Đơn vị của động lượng bằng",
         "en": "The unit of momentum is the same as"
        },
        "chon": [
         "N·s",
         "N/s",
         "N·m",
         "N·m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "p = F·Δt → N·s = kg·m/s.",
         "en": "p = F·Δt → N·s = kg·m/s."
        }
       },
       {
        "cau": {
         "vi": "Hiện tượng nào **không** liên quan đến định luật bảo toàn động lượng?",
         "en": "Which one is **not** about the law of conservation of momentum?"
        },
        "chon": [
         "Vận động viên dậm đà để nhảy / An athlete runs up before a jump",
         "Người nhảy từ thuyền lên bờ, thuyền lùi lại / A person jumps from a boat and the boat moves back",
         "Chuyển động của tên lửa / A rocket's motion",
         "Ô tô xả khói ở ống thải / A car releases exhaust gas"
        ],
        "dung": 0,
        "dap": {
         "vi": "Dậm đà là để tăng vận tốc (tăng động năng) trước khi nhảy, không phải bảo toàn động lượng của hệ kín.",
         "en": "The run-up increases the athlete's speed before the jump; it is not about a closed system."
        }
       },
       {
        "cau": {
         "vi": "Vectơ động lượng là vectơ",
         "en": "The momentum vector is"
        },
        "chon": [
         "cùng phương, cùng chiều với vectơ vận tốc / in the same direction as the velocity",
         "cùng phương, ngược chiều với vectơ vận tốc / opposite to the velocity",
         "vuông góc với vectơ vận tốc / at right angles to the velocity",
         "hợp với vận tốc một góc bất kì / at any angle to the velocity"
        ],
        "dung": 0,
        "dap": {
         "vi": "p⃗ = m·v⃗, m > 0.",
         "en": "p⃗ = m·v⃗ and m > 0."
        }
       },
       {
        "cau": {
         "vi": "Va chạm nào là va chạm mềm?",
         "en": "Which collision is inelastic (the objects stick together)?"
        },
        "chon": [
         "Viên đạn bay xuyên vào và nằm gọn trong bao cát / A bullet stays inside a sandbag",
         "Quả bóng đập vào tường và nảy ra / A ball hits a wall and bounces back",
         "Viên đạn xuyên qua tấm bia / A bullet goes through a target",
         "Quả bóng tennis đập xuống sân / A tennis ball hits the court"
        ],
        "dung": 0,
        "dap": {
         "vi": "Sau va chạm đạn và bao cát chuyển động cùng vận tốc.",
         "en": "After the collision the bullet and the sandbag move together."
        }
       },
       {
        "cau": {
         "vi": "Định luật bảo toàn động lượng chỉ đúng cho",
         "en": "The law of conservation of momentum is only true for"
        },
        "chon": [
         "hệ cô lập (hệ kín) / an isolated (closed) system",
         "hệ có ma sát / a system with friction",
         "hệ kín có ma sát / a closed system with friction",
         "mọi hệ / every system"
        ],
        "dung": 0,
        "dap": {
         "vi": "Định luật áp dụng cho hệ kín (hệ cô lập).",
         "en": "It applies to a closed (isolated) system."
        }
       },
       {
        "cau": {
         "vi": "Động lượng của vật được bảo toàn khi vật",
         "en": "The momentum of an object is conserved when it"
        },
        "chon": [
         "chuyển động thẳng đều trên mặt phẳng ngang / moves in a straight line at constant speed",
         "chuyển động tròn đều / moves in a circle at constant speed",
         "chuyển động nhanh dần đều / speeds up uniformly",
         "chuyển động chậm dần đều / slows down uniformly"
        ],
        "dung": 0,
        "dap": {
         "vi": "Chỉ khi v⃗ không đổi cả độ lớn lẫn hướng. Chuyển động tròn đều có v⃗ đổi hướng – hôm nay ta sẽ thấy vì sao!",
         "en": "Only when v⃗ keeps both its magnitude and direction. In uniform circular motion v⃗ changes direction – today we see why!"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the last chapter. Each box has a question with a time limit.",
     "Cùng ôn chương trước. Mỗi hộp có một câu hỏi tính giờ."
    ],
    [
     "Look at the last question carefully. It leads us to today's lesson.",
     "Chú ý câu cuối. Nó dẫn ta vào bài hôm nay."
    ]
   ],
   "hoiGV": [
    [
     "Why does the momentum of an object in uniform circular motion change?",
     "Vì sao động lượng của vật chuyển động tròn đều luôn thay đổi?",
     "The direction of the velocity changes all the time (hướng vận tốc luôn thay đổi)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds for each question.",
     "Mỗi câu có mười lăm giây."
    ]
   ],
   "tu": [
    [
     "run-up",
     "/ˈrʌn ʌp/",
     "chạy lấy đà"
    ],
    [
     "time limit",
     "/taɪm ˈlɪmɪt/",
     "giới hạn thời gian"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide trò chơi trắc nghiệm có đồng hồ “PLAY / HẾT GIỜ” (6 câu ôn chương Động lượng). Thứ tự phương án trong PowerPoint bị xáo khi đọc; ở đây đặt đáp án đúng ở phương án đầu, máy hiển thị theo thứ tự. Câu 6 dùng làm cầu nối sang chuyển động tròn đều. Rà soát theo tài liệu tập huấn (13/12/2026): trò chơi giảm 6 → 4 phút (chọn 4 câu, giữ câu 6 làm cầu nối) và slide 3 giảm 2 → 1 phút để dành 4 phút cho slide Từ vựng (slide 4); tiết 1 còn 41 phút, tiết 2 giữ 45 phút."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Bộ phận nào của xe chuyển động tròn?",
    "en": "Period 1 · Activity 1. Warm-up: which parts of a bicycle move in circles?"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: Chuyển động tròn quanh ta",
    "en": "Worksheet 1: Circular motion around us"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Khi xe mô tô đua vào khúc cua, bộ phận nào của xe chuyển động tròn? → **Bánh xe** (mỗi điểm trên vành bánh xe quay quanh trục).",
      "en": "**Question 1.** When a racing motorbike goes round a bend, which part moves in a circle? → **The wheels** (each point on the rim turns around the axle)."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Kể tên các chuyển động tròn em gặp trong thực tế: đầu kim đồng hồ, cánh quạt, đu quay, vệ tinh địa tĩnh, điểm trên đĩa CD đang quay…",
      "en": "**Question 2.** Name some circular motions in real life: the tip of a clock hand, fan blades, a Ferris wheel, a geostationary satellite, a point on a spinning disc…"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Vật có quỹ đạo là đường tròn → **chuyển động tròn**.",
       "en": "An object whose path is a circle → **circular motion**."
      },
      {
       "vi": "Chuyển động tròn có **tốc độ không đổi** → **chuyển động tròn đều** (ví dụ: cánh quạt khi đã quay ổn định).",
       "en": "Circular motion at **constant speed** → **uniform circular motion** (e.g. a fan blade turning steadily)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chuyển động nào là chuyển động tròn đều?",
       "en": "Which one is uniform circular motion?"
      },
      "chon": [
       {
        "vi": "Đầu kim phút của đồng hồ chạy đúng",
        "en": "The tip of the minute hand of a working clock"
       },
       {
        "vi": "Cánh quạt ngay khi vừa bật công tắc",
        "en": "A fan blade just after you switch it on"
       },
       {
        "vi": "Ô tô chạy thẳng trên đường cao tốc",
        "en": "A car driving straight on a motorway"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Kim phút quay đều 1 vòng/giờ. Quạt vừa bật đang quay nhanh dần; ô tô chạy thẳng.",
       "en": "The minute hand turns steadily, one turn per hour. A fan just switched on is speeding up; the car moves in a straight line."
      }
     }
    }
   ],
   "giang": [
    [
     "When the path of an object is a circle, we call it circular motion.",
     "Khi quỹ đạo của vật là đường tròn, ta gọi là chuyển động tròn."
    ],
    [
     "If the speed does not change, it is uniform circular motion.",
     "Nếu tốc độ không đổi, đó là chuyển động tròn đều."
    ]
   ],
   "hoiGV": [
    [
     "Is a fan blade in uniform circular motion when you switch the fan off? Why?",
     "Khi vừa tắt quạt, cánh quạt có chuyển động tròn đều không? Vì sao?",
     "No – it slows down (không, nó quay chậm dần)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Write three examples in one minute.",
     "Làm theo cặp. Viết ba ví dụ trong một phút."
    ]
   ],
   "tu": [
    [
     "path",
     "/pɑːθ/",
     "quỹ đạo"
    ],
    [
     "wheel",
     "/wiːl/",
     "bánh xe"
    ],
    [
     "Ferris wheel",
     "/ˈferɪs wiːl/",
     "vòng đu quay"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 1” (mô tô vào khúc cua – bánh xe; kể tên chuyển động tròn) và ví dụ theo Phụ lục I (đầu kim đồng hồ, vệ tinh địa tĩnh, cánh quạt khi đã quay ổn định)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Độ dịch chuyển góc. Radian",
    "en": "Period 1 · Activity 2.1. Angular displacement. The radian"
   },
   "tieu": {
    "vi": "Độ dịch chuyển góc và đơn vị radian",
    "en": "Angular displacement and the radian"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b31-radian.svg",
        "w": 520,
        "h": 420,
        "alt": "Đường tròn tâm O bán kính r; cung AB dài s; góc θ = s/r; khi s = r thì θ = 1 rad",
        "chu": {
         "vi": "θ = s / r; cung dài bằng bán kính ↔ θ = 1 rad.",
         "en": "θ = s / r; an arc as long as the radius ↔ θ = 1 rad."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Vật đi từ A đến B trên đường tròn tâm O: bán kính quét góc θ – gọi là **độ dịch chuyển góc**.",
         "en": "An object moves from A to B on a circle with centre O. The radius turns through an angle θ – the **angular displacement**."
        }
       },
       {
        "ghiNho": [
         {
          "vi": "**s = θ·r** hay **θ = s / r** (θ tính bằng rad).",
          "en": "**s = θ·r** or **θ = s / r** (θ in radians)."
         },
         {
          "vi": "**1 rad** là góc ở tâm chắn cung có độ dài bằng bán kính.",
          "en": "**1 rad** is the angle at the centre when the arc is as long as the radius."
         },
         {
          "vi": "Một vòng: θ = 2πr / r = **2π rad = 360°** → π rad = 180°; 1 rad ≈ 57,3°.",
          "en": "One turn: θ = 2πr / r = **2π rad = 360°** → π rad = 180°; 1 rad ≈ 57.3°."
         },
         {
          "vi": "Đổi: **θ (rad) = θ (độ) · π / 180**",
          "en": "Convert: **θ (rad) = θ (degrees) × π / 180**"
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "For circular motion, we use angles to describe position.",
     "Với chuyển động tròn, ta dùng góc để mô tả vị trí."
    ],
    [
     "One radian is the angle when the arc length equals the radius.",
     "Một radian là góc khi độ dài cung bằng bán kính."
    ],
    [
     "A full circle is two pi radians, or three hundred and sixty degrees.",
     "Một vòng tròn là hai pi radian, tức ba trăm sáu mươi độ."
    ]
   ],
   "hoiGV": [
    [
     "How many radians are there in half a turn?",
     "Nửa vòng bằng bao nhiêu radian?",
     "π rad (pi radians) = 180°."
    ],
    [
     "Is one radian bigger or smaller than 60 degrees?",
     "Một radian lớn hơn hay nhỏ hơn 60 độ?",
     "Smaller: 1 rad ≈ 57.3° (nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Copy the conversion formula.",
     "Chép công thức đổi đơn vị."
    ]
   ],
   "tu": [
    [
     "angular displacement",
     "/ˈæŋɡjələ dɪsˈpleɪsmənt/",
     "độ dịch chuyển góc"
    ],
    [
     "radian",
     "/ˈreɪdiən/",
     "radian"
    ],
    [
     "arc",
     "/ɑːk/",
     "cung"
    ],
    [
     "radius",
     "/ˈreɪdiəs/",
     "bán kính"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “I. Mô tả chuyển động tròn”: mối quan hệ giữa độ dài cung, góc ở tâm và bán kính; một radian; cách đổi từ độ sang radian (công thức bị mất khi đọc, đã viết lại theo SGK). Hình radian dùng lại của trang bài học (trình duyệt vẽ cung tròn)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Độ dịch chuyển góc. Radian",
    "en": "Period 1 · Activity 2.1. Angular displacement. The radian"
   },
   "tieu": {
    "vi": "Tạo bảng quy đổi độ ↔ radian",
    "en": "Make a degree ↔ radian table"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Độ",
           "en": "Degrees"
          },
          {
           "vi": "rad (đúng)",
           "en": "rad (exact)"
          },
          {
           "vi": "rad (gần đúng)",
           "en": "rad (approx.)"
          }
         ],
         "hang": [
          [
           {
            "vi": "30°",
            "en": "30°"
           },
           {
            "vi": "π/6",
            "en": "π/6"
           },
           {
            "vi": "0,52",
            "en": "0.52"
           }
          ],
          [
           {
            "vi": "45°",
            "en": "45°"
           },
           {
            "vi": "π/4",
            "en": "π/4"
           },
           {
            "vi": "0,79",
            "en": "0.79"
           }
          ],
          [
           {
            "vi": "60°",
            "en": "60°"
           },
           {
            "vi": "π/3",
            "en": "π/3"
           },
           {
            "vi": "1,05",
            "en": "1.05"
           }
          ],
          [
           {
            "vi": "90°",
            "en": "90°"
           },
           {
            "vi": "π/2",
            "en": "π/2"
           },
           {
            "vi": "1,57",
            "en": "1.57"
           }
          ],
          [
           {
            "vi": "180°",
            "en": "180°"
           },
           {
            "vi": "π",
            "en": "π"
           },
           {
            "vi": "3,14",
            "en": "3.14"
           }
          ],
          [
           {
            "vi": "360°",
            "en": "360°"
           },
           {
            "vi": "2π",
            "en": "2π"
           },
           {
            "vi": "6,28",
            "en": "6.28"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Mở bảng tính; cột A nhập số đo độ (0, 15, 30, … 360).",
          "en": "Open a spreadsheet; in column A type angles in degrees (0, 15, 30, … 360)."
         },
         {
          "vi": "Cột B: `=RADIANS(A2)` hoặc `=A2*PI()/180`; cột C đổi ngược: `=DEGREES(B2)`.",
          "en": "Column B: `=RADIANS(A2)` or `=A2*PI()/180`; column C converts back: `=DEGREES(B2)`."
         },
         {
          "vi": "Định dạng 2 chữ số thập phân, tô màu các góc đặc biệt; lưu và chia sẻ với nhóm. **[3.1.NC1a]**",
          "en": "Show 2 decimal places, colour the special angles; save and share with your group. **[3.1.NC1a]**"
         }
        ],
        "so": true
       },
       {
        "hoi": {
         "cau": {
          "vi": "Đổi 120° ra radian.",
          "en": "Convert 120° to radians."
         },
         "chon": [
          {
           "vi": "2π/3 ≈ 2,09 rad",
           "en": "2π/3 ≈ 2.09 rad"
          },
          {
           "vi": "π/3 ≈ 1,05 rad",
           "en": "π/3 ≈ 1.05 rad"
          },
          {
           "vi": "3π/2 ≈ 4,71 rad",
           "en": "3π/2 ≈ 4.71 rad"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "120 · π / 180 = 2π/3 ≈ 2,09 rad.",
          "en": "120 × π / 180 = 2π/3 ≈ 2.09 rad."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's make a conversion table in a spreadsheet.",
     "Hãy lập bảng quy đổi trên bảng tính."
    ],
    [
     "Multiply by pi and divide by one hundred and eighty.",
     "Nhân với pi rồi chia cho một trăm tám mươi."
    ]
   ],
   "hoiGV": [
    [
     "What mode must your calculator be in when you use radians?",
     "Khi dùng radian, máy tính cầm tay phải để chế độ nào?",
     "Radian mode – R or RAD (chế độ R/RAD)."
    ]
   ],
   "lenh": [
    [
     "Make the table in five minutes.",
     "Lập bảng trong năm phút."
    ]
   ],
   "tu": [
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi"
    ],
    [
     "decimal place",
     "/ˈdesɪml pleɪs/",
     "chữ số thập phân"
    ]
   ],
   "meo": "Theo năng lực số 3.1.NC1a của Phụ lục I (thiết kế bảng quy đổi độ – radian) và phẩm chất “tỉ mỉ, chính xác khi chuyển đổi đơn vị góc”. Hàm RADIANS, DEGREES, PI có trong Excel và Google Trang tính (máy cài tiếng Việt dùng dấu ;). Không có máy tính: học sinh tự lập bảng trên giấy bằng máy tính cầm tay. Đã kiểm tra các giá trị gần đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Độ dịch chuyển góc. Radian",
    "en": "Period 1 · Activity 2.1. Angular displacement. The radian"
   },
   "tieu": {
    "vi": "Phiếu học tập số 2",
    "en": "Worksheet 2"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Chứng minh: 1 rad là góc ở tâm chắn cung có độ dài bằng bán kính. → Ta có θ = s / r; nếu θ = 1 rad thì s = 1·r = r: cung dài bằng bán kính.",
      "en": "**Question 1.** Show that 1 rad is the angle at the centre for an arc as long as the radius. → θ = s / r; if θ = 1 rad then s = 1 × r = r: the arc is as long as the radius."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Vật chuyển động tròn có độ dịch chuyển góc 1 rad, bán kính 2 m. Quãng đường đi được: s = θ·r = 1·2 = **2 m**.",
      "en": "**Question 2.** An object turns through 1 rad on a circle of radius 2 m. Distance: s = θ·r = 1 × 2 = **2 m**."
     }
    },
    {
     "p": {
      "vi": "**Câu 3.** Độ dịch chuyển góc của kim giờ:",
      "en": "**Question 3.** The angular displacement of the hour hand:"
     }
    },
    {
     "ds": [
      {
       "vi": "a) Trong mỗi giờ: kim giờ quay 1 vòng trong 12 h → 360° / 12 = **30° = π/6 rad ≈ 0,52 rad**.",
       "en": "a) In each hour: one turn takes 12 h → 360° / 12 = **30° = π/6 rad ≈ 0.52 rad**."
      },
      {
       "vi": "b) Từ 12 h đến 15 h 30 min (3,5 h): 3,5 · 30° = **105° = 7π/12 rad ≈ 1,83 rad**.",
       "en": "b) From 12:00 to 15:30 (3.5 h): 3.5 × 30° = **105° = 7π/12 rad ≈ 1.83 rad**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Work in groups. Use s equals theta times r.",
     "Làm việc nhóm. Dùng s bằng theta nhân r."
    ],
    [
     "The hour hand turns thirty degrees every hour.",
     "Kim giờ quay ba mươi độ mỗi giờ."
    ]
   ],
   "hoiGV": [
    [
     "How many degrees does the minute hand turn in 15 minutes?",
     "Kim phút quay bao nhiêu độ trong 15 phút?",
     "90° = π/2 rad."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Complete Worksheet 2.",
     "Nhóm bốn bạn hoàn thành Phiếu học tập số 2."
    ],
    [
     "Group 3, present your answer to question 3.",
     "Nhóm 3 trình bày câu 3."
    ]
   ],
   "tu": [
    [
     "hour hand",
     "/ˈaʊə hænd/",
     "kim giờ"
    ],
    [
     "minute hand",
     "/ˈmɪnɪt hænd/",
     "kim phút"
    ],
    [
     "prove",
     "/pruːv/",
     "chứng minh"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 2” (3 câu; lời giải trong PowerPoint mất công thức, đã viết lại và tính lại: 30° = π/6 ≈ 0,524 rad; 105° = 7π/12 ≈ 1,833 rad)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Chuyển động tròn đều. Tốc độ",
    "en": "Period 1 · Activity 2.2. Uniform circular motion. Speed"
   },
   "tieu": {
    "vi": "II.1. Chuyển động tròn đều – tốc độ",
    "en": "II.1. Uniform circular motion – speed"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Chuyển động tròn đều** là chuyển động theo quỹ đạo tròn có **tốc độ không thay đổi**.",
       "en": "**Uniform circular motion** is motion along a circle at a **constant speed**."
      },
      {
       "vi": "Tốc độ (tốc độ dài): **v = s / t** (m/s) – s là độ dài cung đi được trong thời gian t.",
       "en": "Speed: **v = s / t** (m/s) – s is the arc length travelled in time t."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đầu kim phút dài 4 cm đi hết 1 vòng trong 3 600 s. Tốc độ của đầu kim là",
       "en": "The tip of a 4 cm minute hand goes round once in 3 600 s. Its speed is"
      },
      "chon": [
       {
        "vi": "≈ 7,0·10⁻⁵ m/s",
        "en": "≈ 7.0 × 10⁻⁵ m/s"
       },
       {
        "vi": "≈ 1,1·10⁻⁵ m/s",
        "en": "≈ 1.1 × 10⁻⁵ m/s"
       },
       {
        "vi": "≈ 0,25 m/s",
        "en": "≈ 0.25 m/s"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "s = 2πr = 2π·0,04 ≈ 0,251 m; v = 0,251 / 3 600 ≈ 7,0·10⁻⁵ m/s.",
       "en": "s = 2πr = 2π × 0.04 ≈ 0.251 m; v = 0.251 / 3 600 ≈ 7.0 × 10⁻⁵ m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "In uniform circular motion, the speed does not change.",
     "Trong chuyển động tròn đều, tốc độ không đổi."
    ],
    [
     "Speed is the arc length divided by the time.",
     "Tốc độ bằng độ dài cung chia cho thời gian."
    ]
   ],
   "hoiGV": [
    [
     "In one full turn, what is the distance travelled?",
     "Đi hết một vòng thì quãng đường bằng bao nhiêu?",
     "The circumference: 2πr (chu vi đường tròn)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator. Give the answer in standard form.",
     "Dùng máy tính. Viết đáp số dạng a × 10ⁿ."
    ]
   ],
   "tu": [
    [
     "speed",
     "/spiːd/",
     "tốc độ"
    ],
    [
     "circumference",
     "/səˈkʌmfərəns/",
     "chu vi đường tròn"
    ],
    [
     "arc length",
     "/ɑːk leŋθ/",
     "độ dài cung"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “II. Chuyển động tròn đều. Tốc độ và tốc độ góc – 1. Tốc độ”. Câu hỏi đã tính lại: 2π·0,04 = 0,2513 m; 0,2513/3600 = 6,98·10⁻⁵ m/s. Hết tiết 1."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tốc độ góc, chu kì, tần số",
    "en": "Period 2 · Activity 2.3. Angular speed, period and frequency"
   },
   "tieu": {
    "vi": "II.2. Tốc độ góc – Phiếu học tập số 3 (A)",
    "en": "II.2. Angular speed – Worksheet 3 (A)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai31/kim-giay.svg",
        "w": 800,
        "h": 440,
        "alt": "Kim giây quay góc θ; điểm 1 gần tâm đi cung s1 ngắn, điểm 2 xa tâm đi cung s2 dài",
        "chu": {
         "vi": "Quan sát kim giây của đồng hồ kim trôi.",
         "en": "Watch the second hand of a sweeping clock."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**1.** So sánh tốc độ các điểm khác nhau trên kim → điểm **xa trục quay** đi cung dài hơn → **tốc độ lớn hơn**.",
          "en": "**1.** Compare the speeds of different points on the hand → a point **farther from the axis** travels a longer arc → **higher speed**."
         },
         {
          "vi": "**2.** So sánh độ dịch chuyển góc trong cùng thời gian → **như nhau** với mọi điểm.",
          "en": "**2.** Compare their angular displacements in the same time → **the same** for every point."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "**Tốc độ góc**: ω = Δθ / Δt (rad/s). Mọi điểm trên vật quay có cùng ω.",
          "en": "**Angular speed**: ω = Δθ / Δt (rad/s). Every point on a turning object has the same ω."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "All points on the second hand turn through the same angle in the same time.",
     "Mọi điểm trên kim giây quay cùng một góc trong cùng thời gian."
    ],
    [
     "So they have the same angular speed, omega.",
     "Nên chúng có cùng tốc độ góc, ô-mê-ga."
    ],
    [
     "But the point at the tip travels farther, so it moves faster.",
     "Nhưng điểm ở đầu kim đi xa hơn, nên chuyển động nhanh hơn."
    ]
   ],
   "hoiGV": [
    [
     "On a merry-go-round, is it faster to sit at the edge or near the centre?",
     "Trên vòng quay ngựa gỗ, ngồi ở mép hay gần tâm thì nhanh hơn?",
     "At the edge – same ω, bigger r (ở mép – cùng ω, r lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Look at the clock on the wall. Watch the second hand for ten seconds.",
     "Nhìn đồng hồ trên tường. Quan sát kim giây mười giây."
    ]
   ],
   "tu": [
    [
     "angular speed",
     "/ˈæŋɡjələ spiːd/",
     "tốc độ góc"
    ],
    [
     "omega",
     "/ˈəʊmɪɡə/",
     "ô-mê-ga (ω)"
    ],
    [
     "axis",
     "/ˈæksɪs/",
     "trục quay"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “Phiếu học tập số 3” phần A (kim giây đồng hồ kim trôi) và định nghĩa tốc độ góc. Lưu ý: PowerPoint trả lời câu 1 là “tốc độ của các điểm … là như nhau” – đã sửa thành “điểm xa trục quay có tốc độ lớn hơn” (cùng ω, v = ωr). Nếu ý của PowerPoint là “mỗi điểm có tốc độ không đổi trên đường tròn của nó” thì thầy/cô nói rõ thêm."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tốc độ góc, chu kì, tần số",
    "en": "Period 2 · Activity 2.3. Angular speed, period and frequency"
   },
   "tieu": {
    "vi": "Chu kì, tần số và liên hệ v = ωr",
    "en": "Period, frequency and v = ωr"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Chu kì** T: thời gian vật đi hết 1 vòng (s): **T = 2π / ω**.",
       "en": "**Period** T: the time for one turn (s): **T = 2π / ω**."
      },
      {
       "vi": "**Tần số** f: số vòng vật đi được trong 1 s (Hz = vòng/s): **f = 1 / T**, **ω = 2πf**.",
       "en": "**Frequency** f: the number of turns in 1 s (Hz = turns per second): **f = 1 / T**, **ω = 2πf**."
      },
      {
       "vi": "**Liên hệ tốc độ và tốc độ góc: v = ω·r**",
       "en": "**Speed and angular speed: v = ω·r**"
      }
     ]
    },
    {
     "p": {
      "vi": "Chứng minh nhanh: s = θ·r → v = s / t = (θ / t)·r = ω·r.",
      "en": "Quick proof: s = θ·r → v = s / t = (θ / t)·r = ω·r."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một vật quay 10 vòng trong 5 s. Chu kì và tần số là",
       "en": "An object makes 10 turns in 5 s. Its period and frequency are"
      },
      "chon": [
       {
        "vi": "T = 0,5 s; f = 2 Hz",
        "en": "T = 0.5 s; f = 2 Hz"
       },
       {
        "vi": "T = 2 s; f = 0,5 Hz",
        "en": "T = 2 s; f = 0.5 Hz"
       },
       {
        "vi": "T = 50 s; f = 0,02 Hz",
        "en": "T = 50 s; f = 0.02 Hz"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T = 5 / 10 = 0,5 s; f = 1 / 0,5 = 2 Hz; ω = 2π·2 = 4π ≈ 12,6 rad/s.",
       "en": "T = 5 / 10 = 0.5 s; f = 1 / 0.5 = 2 Hz; ω = 2π × 2 = 4π ≈ 12.6 rad/s."
      }
     }
    }
   ],
   "giang": [
    [
     "The period is the time for one complete turn.",
     "Chu kì là thời gian đi hết một vòng."
    ],
    [
     "The frequency is the number of turns per second. It is measured in hertz.",
     "Tần số là số vòng trong một giây, đo bằng héc."
    ],
    [
     "Speed equals omega times r.",
     "Tốc độ bằng ô-mê-ga nhân r."
    ]
   ],
   "hoiGV": [
    [
     "If the period gets smaller, does the object turn faster or slower?",
     "Nếu chu kì nhỏ đi, vật quay nhanh hơn hay chậm hơn?",
     "Faster: ω = 2π/T gets bigger (nhanh hơn)."
    ]
   ],
   "lenh": [
    [
     "Copy the three formulas.",
     "Chép ba công thức."
    ]
   ],
   "tu": [
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ],
    [
     "hertz",
     "/hɜːts/",
     "héc (Hz)"
    ]
   ],
   "meo": "PowerPoint của thầy dùng chu kì, tần số trong lời giải Phiếu 3, 4 (công thức bị mất khi đọc); slide này hệ thống lại theo SGK: T = 2π/ω, f = 1/T, v = ωr. Đã tính lại câu hỏi."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tốc độ góc, chu kì, tần số",
    "en": "Period 2 · Activity 2.3. Angular speed, period and frequency"
   },
   "tieu": {
    "vi": "Phiếu học tập số 3 (B): kim đồng hồ và rôto thuỷ điện",
    "en": "Worksheet 3 (B): clock hands and a hydroelectric rotor"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Tính tốc độ góc của kim giờ và kim phút.",
      "en": "**Question 1.** Find the angular speed of the hour hand and the minute hand."
     }
    },
    {
     "ds": [
      {
       "vi": "Kim giờ: T = 12 h = 43 200 s → ω = 2π / 43 200 ≈ **1,45·10⁻⁴ rad/s**.",
       "en": "Hour hand: T = 12 h = 43 200 s → ω = 2π / 43 200 ≈ **1.45 × 10⁻⁴ rad/s**."
      },
      {
       "vi": "Kim phút: T = 60 min = 3 600 s → ω = 2π / 3 600 ≈ **1,75·10⁻³ rad/s**.",
       "en": "Minute hand: T = 60 min = 3 600 s → ω = 2π / 3 600 ≈ **1.75 × 10⁻³ rad/s**."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu 2.** Rôto trong một tổ máy của nhà máy thuỷ điện Hoà Bình quay 125 vòng/phút. Tính tốc độ góc (rad/s).",
      "en": "**Question 2.** A rotor in Hoa Binh hydroelectric power plant turns at 125 revolutions per minute. Find its angular speed in rad/s."
     }
    },
    {
     "p": {
      "vi": "f = 125 vòng/phút = 125/60 = 25/12 vòng/s ≈ 2,08 Hz → ω = 2πf = 2π·25/12 ≈ **13,1 rad/s**.",
      "en": "f = 125 rev/min = 125/60 = 25/12 rev/s ≈ 2.08 Hz → ω = 2πf = 2π × 25/12 ≈ **13.1 rad/s**."
     }
    }
   ],
   "giang": [
    [
     "The hour hand is very slow. Its period is twelve hours.",
     "Kim giờ rất chậm. Chu kì của nó là mười hai giờ."
    ],
    [
     "To change revolutions per minute to hertz, divide by sixty.",
     "Để đổi vòng/phút sang héc, chia cho sáu mươi."
    ]
   ],
   "hoiGV": [
    [
     "How many times faster does the minute hand turn than the hour hand?",
     "Kim phút quay nhanh gấp mấy lần kim giờ?",
     "12 times (43 200 / 3 600 = 12)."
    ]
   ],
   "lenh": [
    [
     "Groups A: question 1. Groups B: question 2.",
     "Nhóm A làm câu 1, nhóm B làm câu 2."
    ]
   ],
   "tu": [
    [
     "rotor",
     "/ˈrəʊtə(r)/",
     "rôto"
    ],
    [
     "revolutions per minute",
     "/ˌrevəˈluːʃnz pə ˈmɪnɪt/",
     "vòng/phút"
    ],
    [
     "hydroelectric power plant",
     "/ˌhaɪdrəʊɪˈlektrɪk ˈpaʊə plɑːnt/",
     "nhà máy thuỷ điện"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 3” phần B (kim giờ, kim phút; rôto Hoà Bình 125 vòng/phút, f = 25/12 vòng/s). Đã tính lại: 2π/43200 = 1,454·10⁻⁴; 2π/3600 = 1,745·10⁻³; 2π·125/60 = 13,09 rad/s. Tệp PowerPoint thứ hai ghi nhầm “12 giờ = 1036800 s”, không dùng."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận tốc trong chuyển động tròn đều",
    "en": "Period 2 · Activity 2.4. Velocity in uniform circular motion"
   },
   "tieu": {
    "vi": "III. Vận tốc trong chuyển động tròn đều",
    "en": "III. Velocity in uniform circular motion"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl10-b31-van-toc-tiep-tuyen.svg",
        "w": 520,
        "h": 480,
        "alt": "Vectơ vận tốc tại bốn điểm trên đường tròn, tiếp tuyến với quỹ đạo, vuông góc với bán kính",
        "chu": {
         "vi": "Vectơ vận tốc tiếp tuyến với quỹ đạo.",
         "en": "The velocity vector is tangent to the path."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "**Độ lớn** vận tốc không đổi (v = ωr) nhưng **hướng luôn thay đổi**.",
          "en": "The **magnitude** of the velocity is constant (v = ωr), but its **direction keeps changing**."
         },
         {
          "vi": "Vectơ vận tốc tức thời có phương **trùng với tiếp tuyến** của đường tròn (vuông góc với bán kính) tại điểm đó.",
          "en": "The instantaneous velocity vector is **along the tangent** to the circle (at right angles to the radius) at that point."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Đang quay viên đá buộc vào dây thì dây đứt. Viên đá bay theo hướng nào?",
          "en": "You swing a stone on a string and the string breaks. Which way does the stone fly?"
         },
         "chon": [
          {
           "vi": "Theo tiếp tuyến của đường tròn tại điểm dây đứt",
           "en": "Along the tangent at the point where the string breaks"
          },
          {
           "vi": "Theo bán kính, ra xa tâm",
           "en": "Along the radius, away from the centre"
          },
          {
           "vi": "Về phía tâm",
           "en": "Towards the centre"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Vận tốc tại đó có phương tiếp tuyến; khi dây đứt viên đá giữ vận tốc ấy.",
          "en": "The velocity there is along the tangent; when the string breaks, the stone keeps that velocity."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In uniform circular motion, the speed is constant, but the velocity is not.",
     "Trong chuyển động tròn đều, tốc độ không đổi nhưng vận tốc thì thay đổi."
    ],
    [
     "The velocity always points along the tangent to the circle.",
     "Vận tốc luôn hướng theo tiếp tuyến của đường tròn."
    ],
    [
     "So the momentum of the object, p⃗ = m·v⃗, is not constant: its direction keeps changing.",
     "Vì vậy động lượng của vật (p⃗ = m·v⃗) không phải là hằng số: hướng của nó luôn thay đổi."
    ]
   ],
   "hoiGV": [
    [
     "Look at the sparks from a grinding wheel. Which way do they fly?",
     "Quan sát tia lửa từ đá mài. Chúng bắn ra theo hướng nào?",
     "Along the tangent (theo phương tiếp tuyến)."
    ]
   ],
   "lenh": [
    [
     "Draw the velocity vector at four points of a circle.",
     "Vẽ vectơ vận tốc tại bốn điểm trên đường tròn."
    ]
   ],
   "tu": [
    [
     "tangent",
     "/ˈtændʒənt/",
     "tiếp tuyến"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "direction",
     "/dəˈrekʃn/",
     "hướng"
    ],
    [
     "sparks",
     "/spɑːks/",
     "tia lửa"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, slide “III. Vận tốc trong chuyển động tròn đều” (độ lớn không đổi, hướng luôn thay đổi; phương trùng tiếp tuyến). Phụ lục I: phân tích hướng và đặc điểm của vectơ vận tốc. Nối lại câu 6 phần khởi động. Hình dùng lại của trang bài học."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận tốc trong chuyển động tròn đều",
    "en": "Period 2 · Activity 2.4. Velocity in uniform circular motion"
   },
   "tieu": {
    "vi": "Quan sát vectơ vận tốc trong chuyển động tròn đều: mô phỏng và video thật",
    "en": "Watch the velocity vector in uniform circular motion: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chuyển động tròn đều (mô phỏng của Góc Lý Tin)",
          "en": "Uniform circular motion (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-tron-deu.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Que pháo bông quay tròn: tia lửa bay theo tiếp tuyến (Alom Shaha)",
          "en": "A spinning sparkler: sparks fly off along the tangent (Alom Shaha)"
         },
         "yt": "ID0R43My4Co",
         "nguon": "YouTube – kênh Alom Shaha (giáo viên vật lí, Anh), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Circular Motion Demonstration with Sparkler”, tác giả Alom Shaha",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: tia lửa rời que pháo bông sẽ bay theo hướng nào?",
           "en": "Ask before watching: which way will the sparks fly when they leave the sparkler?"
          },
          {
           "vi": "Quan sát: mỗi tia lửa bay thẳng theo tiếp tuyến tại điểm nó rời quỹ đạo tròn.",
           "en": "Observe: each spark flies straight off along the tangent at the point where it leaves the circle."
          },
          {
           "vi": "Kết luận: vận tốc tức thời trong chuyển động tròn có phương tiếp tuyến với quỹ đạo.",
           "en": "Conclude: the instantaneous velocity in circular motion is along the tangent to the path."
          }
         ],
         "ghi": {
          "vi": "An toàn: không làm lại thí nghiệm pháo bông trong lớp.",
          "en": "Safety: do not repeat the sparkler experiment in class."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Que pháo bông quay tròn: tia lửa bay theo tiếp tuyến (Alom Shaha)",
          "en": "Góc Lý Tin Real experiments: A spinning sparkler: sparks fly off along the tangent (Alom Shaha)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/ID0R43My4Co",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video ID0R43My4Co có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check what we have learnt with a simulation and a real video.",
     "Hãy kiểm chứng điều vừa học bằng một mô phỏng và một video thật."
    ],
    [
     "In the simulation, the radius is two metres and the period is four seconds.",
     "Trong mô phỏng, bán kính là 2 m và chu kì là 4 s."
    ],
    [
     "Watch the velocity arrow. Its length stays the same, but its direction changes all the time.",
     "Quan sát mũi tên vận tốc. Độ dài không đổi nhưng hướng luôn thay đổi."
    ],
    [
     "In the video, the sparks fly off along the tangent, not away from the centre.",
     "Trong video, tia lửa bay theo tiếp tuyến, không bay ra xa theo bán kính."
    ]
   ],
   "hoiGV": [
    [
     "With r = 2 m and T = 4 s, what is the speed?",
     "Với r = 2 m và T = 4 s, tốc độ bằng bao nhiêu?",
     "v = 2πr / T = 2π × 2 / 4 ≈ 3.14 m/s (≈ 3,14 m/s)."
    ],
    [
     "If we double the radius and keep the period, what happens to v?",
     "Nếu tăng bán kính gấp đôi, giữ nguyên chu kì thì v thay đổi thế nào?",
     "v doubles, because ω is the same and v = ωr (v tăng gấp đôi)."
    ],
    [
     "Which way do the sparks fly?",
     "Tia lửa bay theo hướng nào?",
     "Along the tangent to the circle (theo tiếp tuyến của đường tròn)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the arrow carefully. I will turn on slow motion.",
     "Quan sát kĩ mũi tên. Thầy/cô sẽ bật chế độ chậm."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "slow motion",
     "/ˌsləʊ ˈməʊʃn/",
     "chuyển động chậm"
    ],
    [
     "sparkler",
     "/ˈspɑːklə(r)/",
     "que pháo bông"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để kiểm chứng đặc điểm vectơ vận tốc (Phụ lục I: phân tích hướng và đặc điểm của vectơ vận tốc; quan sát qua tài liệu đa phương tiện; năng lực số 5.2.NC1c – tuỳ chỉnh mô phỏng). Đã tính: 2π·2/4 = 3,1416 m/s. Mô phỏng Walter Fendt chỉ mở tab mới; video mở ngay trên slide. Không có mạng: dùng hình slide 14 và câu hỏi viên đá – dây đứt. Nếu thiếu giờ chỉ chiếu video (khoảng 1–2 phút). — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Vận tốc trong chuyển động tròn đều",
    "en": "Period 2 · Activity 2.4. Velocity in uniform circular motion"
   },
   "tieu": {
    "vi": "Phiếu học tập số 4",
    "en": "Worksheet 4"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 1.** Kim phút dài 4 cm, kim giây dài 5 cm. Tính:",
         "en": "**Question 1.** A minute hand is 4 cm long and a second hand is 5 cm long. Find:"
        }
       },
       {
        "ds": [
         {
          "vi": "a) Tỉ số chu kì: T_ph / T_s = 3 600 / 60 = **60**.",
          "en": "a) The ratio of periods: T_min / T_sec = 3 600 / 60 = **60**."
         },
         {
          "vi": "b) Tỉ số tốc độ đầu kim phút và đầu kim giây: v_ph / v_s = (ω_ph·r_ph) / (ω_s·r_s) = (1/60)·(4/5) = **1/75 ≈ 0,013**.",
          "en": "b) The ratio of the tip speeds: v_min / v_sec = (ω_min·r_min) / (ω_sec·r_sec) = (1/60) × (4/5) = **1/75 ≈ 0.013**."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu 2.** Một điểm trên xích đạo khi Trái Đất tự quay; bán kính Trái Đất tại xích đạo R = 6 400 km. Tính:",
         "en": "**Question 2.** A point on the equator as the Earth spins; the Earth's radius at the equator is R = 6 400 km. Find:"
        }
       },
       {
        "ds": [
         {
          "vi": "a) Chu kì: T = 24 h = **86 400 s**.",
          "en": "a) The period: T = 24 h = **86 400 s**."
         },
         {
          "vi": "b) Tốc độ góc: ω = 2π / 86 400 ≈ **7,27·10⁻⁵ rad/s**; tốc độ: v = ωR = 7,27·10⁻⁵ · 6,4·10⁶ ≈ **465 m/s**.",
          "en": "b) Angular speed: ω = 2π / 86 400 ≈ **7.27 × 10⁻⁵ rad/s**; speed: v = ωR = 7.27 × 10⁻⁵ × 6.4 × 10⁶ ≈ **465 m/s**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một điểm ở Hà Nội (không nằm trên xích đạo) so với một điểm trên xích đạo thì",
       "en": "A point in Hanoi (not on the equator), compared with a point on the equator, has"
      },
      "chon": [
       {
        "vi": "cùng tốc độ góc, tốc độ nhỏ hơn",
        "en": "the same angular speed but a lower speed"
       },
       {
        "vi": "tốc độ góc lớn hơn",
        "en": "a larger angular speed"
       },
       {
        "vi": "cùng tốc độ",
        "en": "the same speed"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mọi điểm trên Trái Đất quay cùng ω; điểm ở Hà Nội quay trên đường tròn bán kính nhỏ hơn R nên v nhỏ hơn.",
       "en": "Every point on Earth has the same ω; Hanoi moves on a smaller circle than the equator, so v is smaller."
      }
     }
    }
   ],
   "giang": [
    [
     "The minute hand is sixty times slower than the second hand.",
     "Kim phút quay chậm hơn kim giây sáu mươi lần."
    ],
    [
     "A point on the equator moves at about four hundred and sixty-five metres per second!",
     "Một điểm trên xích đạo chuyển động với khoảng bốn trăm sáu mươi lăm mét mỗi giây!"
    ]
   ],
   "hoiGV": [
    [
     "Why don't we feel the Earth spinning so fast?",
     "Vì sao ta không cảm thấy Trái Đất quay nhanh như vậy?",
     "We move together with the Earth; its direction changes very slowly (ta chuyển động cùng Trái Đất)."
    ]
   ],
   "lenh": [
    [
     "Change kilometres to metres before you calculate.",
     "Đổi ki-lô-mét ra mét trước khi tính."
    ]
   ],
   "tu": [
    [
     "equator",
     "/ɪˈkweɪtə(r)/",
     "xích đạo"
    ],
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ số"
    ],
    [
     "spin",
     "/spɪn/",
     "tự quay"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Phiếu học tập số 4” (kim phút 4 cm – kim giây 5 cm; điểm trên xích đạo R = 6 400 km). PowerPoint ghi “Đổi 24 giờ = 2 073 600 s” – sai, đúng là 24·3 600 = 86 400 s; đã tính lại ω = 7,272·10⁻⁵ rad/s, v = 465,4 m/s. Tỉ số tốc độ đã tính lại: (3600 s → ω nhỏ hơn 60 lần) · (4/5) = 1/75. Theo SGK lấy T = 24 h (chu kì tự quay thực khoảng 23 h 56 min)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Tìm dữ liệu và vẽ vectơ vận tốc",
    "en": "Activity: Find data and draw velocity vectors"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Tìm kiếm với từ khoá cụ thể, ví dụ “geostationary orbit radius period”, “quạt bàn tốc độ vòng/phút”; chọn nguồn tin cậy (cơ quan vũ trụ, nhà sản xuất), ghi lại nguồn. **[1.1.NC1b]**",
          "en": "Search with exact keywords, e.g. “geostationary orbit radius period”, “desk fan rpm”; choose reliable sources (space agencies, makers) and write down the source. **[1.1.NC1b]**"
         },
         {
          "vi": "Lập bảng: vật – r – T – f – ω – v; tính bằng công thức bảng tính.",
          "en": "Make a table: object – r – T – f – ω – v; calculate with spreadsheet formulas."
         },
         {
          "vi": "Dùng phần mềm vẽ hình (ví dụ GeoGebra) vẽ đường tròn, cho điểm chuyển động, bật vectơ vận tốc tiếp tuyến; thay đổi r, ω để quan sát độ lớn vectơ. **[3.1.NC1a] [5.2.NC1c]**",
          "en": "Use drawing software (e.g. GeoGebra): draw a circle, let a point move and show its tangent velocity vector; change r and ω and watch the length (magnitude) of the vector. **[3.1.NC1a] [5.2.NC1c]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl10-bai31/ve-tinh-dia-tinh.svg",
        "w": 800,
        "h": 440,
        "alt": "Vệ tinh địa tĩnh quay quanh Trái Đất trên quỹ đạo tròn r ≈ 42 200 km, T ≈ 24 h, v ≈ 3,07 km/s, vận tốc tiếp tuyến",
        "chu": {
         "vi": "Kết quả mẫu: vệ tinh địa tĩnh, v = 2π·4,22·10⁷ / 86 400 ≈ 3,07 km/s.",
         "en": "Sample result: geostationary satellite, v = 2π × 4.22 × 10⁷ / 86 400 ≈ 3.07 km/s."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Search for real data. Always check that the source is reliable.",
     "Tìm dữ liệu thật. Luôn kiểm tra nguồn có đáng tin không."
    ],
    [
     "A geostationary satellite goes round once a day, so it seems to stand still above us.",
     "Vệ tinh địa tĩnh quay một vòng mỗi ngày nên dường như đứng yên trên đầu ta."
    ]
   ],
   "hoiGV": [
    [
     "Why is the period of a geostationary satellite equal to one day?",
     "Vì sao chu kì của vệ tinh địa tĩnh bằng một ngày?",
     "It must turn together with the Earth to stay above the same place (quay cùng Trái Đất để đứng yên so với mặt đất)."
    ],
    [
     "Which source is more reliable: a space agency website or a random forum?",
     "Nguồn nào đáng tin hơn: trang của cơ quan vũ trụ hay một diễn đàn bất kì?",
     "The space agency (cơ quan vũ trụ)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Find data for two objects.",
     "Làm nhóm. Tìm dữ liệu cho hai vật."
    ],
    [
     "Write the source next to each number.",
     "Ghi nguồn bên cạnh mỗi số liệu."
    ]
   ],
   "tu": [
    [
     "reliable source",
     "/rɪˈlaɪəbl sɔːs/",
     "nguồn đáng tin cậy"
    ],
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "orbit",
     "/ˈɔːbɪt/",
     "quỹ đạo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo năng lực số Phụ lục I/III: 1.1.NC1b (tìm dữ liệu vệ tinh địa tĩnh, cánh quạt), 3.1.NC1a (vẽ sơ đồ vectơ vận tốc), 5.2.NC1c (tuỳ chỉnh phần mềm vẽ đồ thị/mô phỏng). Số liệu vệ tinh làm tròn: bán kính quỹ đạo ≈ 42 164 km tính từ tâm Trái Đất (độ cao ≈ 35 800 km); với T = 24 h: v ≈ 3,07 km/s (đã tính: 3 066 m/s). Không có mạng: giáo viên đưa sẵn số liệu, học sinh vẽ vectơ trên giấy."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI dự báo quỹ đạo, chu kì – và kiểm chứng AI",
    "en": "AI predicting orbits and periods – and checking AI"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "AI hỗ trợ giám sát, dự báo quỹ đạo và chu kì của vệ tinh, thiên thể; điều khiển cánh tay robot quay đúng tốc độ góc. **[NLc]**",
       "en": "AI helps to watch and predict the orbits and periods of satellites and bodies in space, and controls robot arms to turn at the right angular speed. **[NLc]**"
      },
      {
       "vi": "Ý tưởng bền vững: AI tối ưu quỹ đạo vệ tinh viễn thông để phủ sóng vùng xa (biển đảo, miền núi) với ít vệ tinh hơn, tránh va chạm, giảm rác vũ trụ. **[NLa]**",
       "en": "Sustainable ideas: AI optimises communication satellite orbits to reach remote areas (islands, mountains) with fewer satellites, avoid collisions and reduce space junk. **[NLa]**"
      }
     ]
    },
    {
     "p": {
      "vi": "**Kiểm chứng câu trả lời AI** (mẫu do giáo viên soạn): “Vệ tinh địa tĩnh có T = 24 h nên v = ω·R_TĐ = 7,27·10⁻⁵ · 6,4·10⁶ ≈ 465 m/s.”",
      "en": "**Check an AI answer** (a sample written by the teacher): “A geostationary satellite has T = 24 h, so v = ω·R_Earth = 7.27 × 10⁻⁵ × 6.4 × 10⁶ ≈ 465 m/s.”"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu trả lời trên sai ở đâu?",
       "en": "What is wrong with this answer?"
      },
      "chon": [
       {
        "vi": "Dùng bán kính Trái Đất thay cho bán kính quỹ đạo (≈ 42 200 km) → đúng phải là v ≈ 3,07 km/s",
        "en": "It uses the Earth's radius instead of the orbit radius (≈ 42 200 km) → it should be v ≈ 3.07 km/s"
       },
       {
        "vi": "Tính sai ω",
        "en": "ω is wrong"
       },
       {
        "vi": "Không sai gì",
        "en": "Nothing is wrong"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ω đúng nhưng r phải là bán kính quỹ đạo tính từ tâm Trái Đất: v = 7,27·10⁻⁵ · 4,22·10⁷ ≈ 3,07·10³ m/s.",
       "en": "ω is correct, but r must be the orbit radius from the Earth's centre: v = 7.27 × 10⁻⁵ × 4.22 × 10⁷ ≈ 3.07 × 10³ m/s."
      }
     }
    }
   ],
   "giang": [
    [
     "AI can predict where a satellite will be. But AI can make mistakes too.",
     "AI dự báo được vị trí vệ tinh. Nhưng AI cũng có thể sai."
    ],
    [
     "Here the AI used the wrong radius. Always check r in v equals omega r.",
     "Ở đây AI dùng sai bán kính. Luôn kiểm tra r trong công thức v bằng ô-mê-ga r."
    ]
   ],
   "hoiGV": [
    [
     "How can satellites help people in remote areas?",
     "Vệ tinh giúp người dân vùng sâu, vùng xa như thế nào?",
     "Internet, TV, phone, weather forecasts, rescue (internet, truyền hình, điện thoại, dự báo thời tiết, cứu hộ)."
    ]
   ],
   "lenh": [
    [
     "Discuss in groups: suggest one AI idea for satellites that helps the community.",
     "Thảo luận nhóm: đề xuất một ý tưởng AI cho vệ tinh giúp ích cộng đồng."
    ]
   ],
   "tu": [
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ],
    [
     "robot arm",
     "/ˈrəʊbɒt ɑːm/",
     "cánh tay robot"
    ],
    [
     "space junk",
     "/speɪs dʒʌŋk/",
     "rác vũ trụ"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (AI giám sát, dự báo quỹ đạo và chu kì của vật thể – vệ tinh, cánh tay robot) và khung 3439 NLc (ứng dụng AI/mô phỏng 3D trực quan hoá vectơ vận tốc, dự đoán chu kì thiên thể), NLa (giải pháp AI tối ưu quỹ đạo vệ tinh viễn thông, phát triển bền vững) trong Phụ lục I/III. Câu trả lời “AI” là mẫu có cài lỗi, không cần mạng; nếu có mạng, cho học sinh hỏi trợ lí AI thật rồi đối chiếu."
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
         "vi": "Đổi 60° ra radian.",
         "en": "Convert 60° to radians."
        },
        "chon": [
         "π/3 ≈ 1,05 rad / π/3 ≈ 1.05 rad",
         "π/6 ≈ 0,52 rad / π/6 ≈ 0.52 rad",
         "60π rad",
         "3π rad"
        ],
        "dung": 0,
        "dap": {
         "vi": "60·π/180 = π/3 ≈ 1,05 rad.",
         "en": "60 × π/180 = π/3 ≈ 1.05 rad."
        }
       },
       {
        "cau": {
         "vi": "Đổi 2 rad ra độ.",
         "en": "Convert 2 rad to degrees."
        },
        "dap": {
         "vi": "2·180/π ≈ 114,6°.",
         "en": "2 × 180/π ≈ 114.6°."
        }
       },
       {
        "cau": {
         "vi": "Chu kì quay của kim phút là",
         "en": "The period of the minute hand is"
        },
        "chon": [
         "3 600 s",
         "60 s",
         "43 200 s",
         "1 s"
        ],
        "dung": 0,
        "dap": {
         "vi": "1 vòng mất 60 min = 3 600 s.",
         "en": "One turn takes 60 min = 3 600 s."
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
         "vi": "Vật quay đều với chu kì 0,5 s. Tốc độ góc là",
         "en": "An object turns steadily with a period of 0.5 s. Its angular speed is"
        },
        "chon": [
         "4π ≈ 12,6 rad/s / 4π ≈ 12.6 rad/s",
         "π rad/s",
         "2 rad/s",
         "0,5 rad/s / 0.5 rad/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "ω = 2π/T = 2π/0,5 = 4π ≈ 12,6 rad/s.",
         "en": "ω = 2π/T = 2π/0.5 = 4π ≈ 12.6 rad/s."
        }
       },
       {
        "cau": {
         "vi": "ω = 5 rad/s, r = 0,4 m. Tính tốc độ v.",
         "en": "ω = 5 rad/s, r = 0.4 m. Find the speed v."
        },
        "chon": [
         "2 m/s",
         "12,5 m/s / 12.5 m/s",
         "0,08 m/s / 0.08 m/s",
         "5,4 m/s / 5.4 m/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "v = ωr = 5·0,4 = 2 m/s.",
         "en": "v = ωr = 5 × 0.4 = 2 m/s."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: v = ω·r và T = 2π/ω.",
         "en": "Read aloud in English: v = ω·r and T = 2π/ω."
        },
        "dap": {
         "vi": "“v equals omega times r.” “T equals two pi over omega.”",
         "en": "“v equals omega times r.” “T equals two pi over omega.”"
        }
       },
       {
        "cau": {
         "vi": "Trong chuyển động tròn đều, vectơ vận tốc có đặc điểm gì?",
         "en": "In uniform circular motion, what is special about the velocity vector?"
        },
        "dap": {
         "vi": "Độ lớn không đổi, hướng luôn thay đổi, phương tiếp tuyến với quỹ đạo.",
         "en": "Its magnitude is constant, its direction keeps changing, and it is along the tangent to the path."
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
    ]
   ],
   "meo": "Các hộp ôn đủ các ý chính: đổi độ – rad, chu kì, tốc độ góc, v = ωr, vectơ vận tốc. Đã tính lại: 2·180/π = 114,59°; 2π/0,5 = 12,57 rad/s; 5·0,4 = 2 m/s."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: một điểm trên xích đạo",
    "en": "Period 2 · Activity 4. Application: a point on the equator"
   },
   "tieu": {
    "vi": "Vận dụng: Chuyển động tròn trong đời sống và kĩ thuật",
    "en": "Circular motion in daily life and technology"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Xe đạp**: bánh xe bán kính 0,35 m quay 3 vòng/s → ω = 2π·3 ≈ 18,8 rad/s; v = ωr ≈ 6,6 m/s ≈ 24 km/h (tốc độ của xe).",
       "en": "**A bicycle**: a 0.35 m wheel makes 3 turns per second → ω = 2π × 3 ≈ 18.8 rad/s; v = ωr ≈ 6.6 m/s ≈ 24 km/h (the bike's speed)."
      },
      {
       "vi": "**Quạt bàn** quay ổn định 1 200 vòng/phút (f = 20 Hz), đầu cánh cách trục 0,2 m → v = 2π·20·0,2 ≈ 25 m/s: không thò tay vào quạt!",
       "en": "**A desk fan** turns steadily at 1 200 rpm (f = 20 Hz); the blade tip is 0.2 m from the axis → v = 2π × 20 × 0.2 ≈ 25 m/s: keep your fingers out!"
      },
      {
       "vi": "**Tính chu kì trong tự nhiên**: Trái Đất tự quay (≈ 24 h), Mặt Trăng quay quanh Trái Đất (≈ 27,3 ngày), Trái Đất quay quanh Mặt Trời (≈ 365 ngày).",
       "en": "**Periodic motion in nature**: the Earth spins (≈ 24 h), the Moon goes round the Earth (≈ 27.3 days), the Earth goes round the Sun (≈ 365 days)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Circular motion is everywhere: bikes, fans and planets.",
     "Chuyển động tròn ở khắp nơi: xe đạp, quạt và các hành tinh."
    ],
    [
     "The tip of a fan blade moves very fast. Be careful!",
     "Đầu cánh quạt chuyển động rất nhanh. Hãy cẩn thận!"
    ]
   ],
   "hoiGV": [
    [
     "If you pedal faster, what happens to ω and v of the wheel?",
     "Nếu đạp nhanh hơn, ω và v của bánh xe thay đổi thế nào?",
     "Both increase (cả hai đều tăng)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one periodic motion you see every day.",
     "Kể cho bạn bên cạnh một chuyển động có chu kì em thấy hằng ngày."
    ]
   ],
   "tu": [
    [
     "pedal",
     "/ˈpedl/",
     "đạp (xe)"
    ],
    [
     "blade",
     "/bleɪd/",
     "cánh (quạt)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo Phụ lục I: vận dụng giải quyết vấn đề chuyển động tròn quanh ta; nhận ra tính chu kì của chuyển động trong tự nhiên và kĩ thuật. Số liệu xe đạp, quạt là minh hoạ (đã tính: 2π·3·0,35 = 6,60 m/s = 23,8 km/h; 2π·20·0,2 = 25,1 m/s). Chu kì Mặt Trăng (tháng thiên văn) ≈ 27,3 ngày."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: một điểm trên xích đạo",
    "en": "Period 2 · Activity 4. Application: a point on the equator"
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
        "uniform circular motion",
        "chuyển động tròn đều"
       ],
       [
        "angular displacement",
        "độ dịch chuyển góc"
       ],
       [
        "angular velocity (angular speed)",
        "tốc độ góc"
       ],
       [
        "period",
        "chu kì"
       ],
       [
        "frequency",
        "tần số"
       ],
       [
        "radius of the circular path",
        "bán kính quỹ đạo tròn"
       ],
       [
        "tangential direction",
        "phương tiếp tuyến"
       ],
       [
        "radian",
        "rad, đơn vị đo góc"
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
     "What is the difference between period and frequency?",
     "Chu kì và tần số khác nhau thế nào?",
     "Period: time for one turn; frequency: turns per second; f = 1/T."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Đây cũng là bước kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: các cặp lấy từ bảng từ vựng (slide 4), nghĩa ghi đúng theo bảng của Bộ (rà soát 13/12/2026: “angular speed” → “angular velocity (angular speed)”, “radius” → “radius of the circular path”, “tangent” → “tangential direction”)."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: một điểm trên xích đạo",
    "en": "Period 2 · Activity 4. Application: a point on the equator"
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
        "vi": "Trong chuyển động tròn đều, vectơ vận tốc không đổi.",
        "en": "In uniform circular motion, the velocity vector is constant.",
        "dung": false,
        "giai": {
         "vi": "Sai. Độ lớn không đổi nhưng hướng luôn thay đổi.",
         "en": "False. Its magnitude is constant, but its direction keeps changing."
        }
       },
       {
        "vi": "Mọi điểm trên một cánh quạt đang quay có cùng tốc độ góc.",
        "en": "Every point on a turning fan blade has the same angular speed.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "1 rad ≈ 57,3°.",
        "en": "1 rad ≈ 57.3°.",
        "dung": true,
        "giai": {
         "vi": "Đúng: 180/π ≈ 57,3.",
         "en": "True: 180/π ≈ 57.3."
        }
       },
       {
        "vi": "Điểm ở đầu kim giây có tốc độ nhỏ hơn điểm gần trục quay.",
        "en": "The tip of the second hand is slower than a point near the axis.",
        "dung": false,
        "giai": {
         "vi": "Sai. v = ωr: điểm xa trục quay nhanh hơn.",
         "en": "False. v = ωr: a point farther from the axis is faster."
        }
       },
       {
        "vi": "Tần số là nghịch đảo của chu kì: f = 1/T.",
        "en": "Frequency is the inverse of the period: f = 1/T.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Kim giờ quay 1 vòng hết 24 giờ.",
        "en": "The hour hand makes one turn in 24 hours.",
        "dung": false,
        "giai": {
         "vi": "Sai. Kim giờ quay 1 vòng hết 12 giờ.",
         "en": "False. It takes 12 hours."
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: một điểm trên xích đạo",
    "en": "Period 2 · Activity 4. Application: a point on the equator"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Độ dịch chuyển góc **θ = s / r** (rad); π rad = 180°.",
       "en": "Angular displacement **θ = s / r** (rad); π rad = 180°."
      },
      {
       "vi": "Tốc độ góc **ω = Δθ / Δt** (rad/s); chu kì **T = 2π / ω**; tần số **f = 1 / T** (Hz).",
       "en": "Angular speed **ω = Δθ / Δt** (rad/s); period **T = 2π / ω**; frequency **f = 1 / T** (Hz)."
      },
      {
       "vi": "Tốc độ **v = ω·r**; vectơ vận tốc tiếp tuyến với quỹ đạo, độ lớn không đổi, hướng luôn thay đổi.",
       "en": "Speed **v = ω·r**; the velocity is along the tangent, constant in magnitude, always changing in direction."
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
       "vi": "Tìm hiểu thêm một số ví dụ về chuyển động tròn và chuyển động tròn đều.",
       "en": "Find more examples of circular and uniform circular motion."
      },
      {
       "vi": "Làm bài tập SGK trang 122.",
       "en": "Do the exercises on page 122 of the textbook."
      },
      {
       "vi": "Hoàn thành bảng dữ liệu nhóm (slide 17) và ý tưởng AI cho vệ tinh (slide 18).",
       "en": "Finish your group data table (slide 17) and your AI idea for satellites (slide 18)."
      },
      {
       "vi": "Đọc trước Bài 32. Lực hướng tâm và gia tốc hướng tâm.",
       "en": "Read Lesson 32. Centripetal force and centripetal acceleration."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up: theta, omega, T, f and v equals omega r.",
     "Cùng tổng kết: theta, ô-mê-ga, T, f và v bằng ô-mê-ga r."
    ],
    [
     "Next lesson: why does the velocity change direction? We need a centripetal force. See you!",
     "Bài sau: vì sao vận tốc đổi hướng? Cần có lực hướng tâm. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "What is the formula linking speed and angular speed?",
     "Công thức liên hệ tốc độ và tốc độ góc là gì?",
     "v = ωr."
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
     "centripetal",
     "/ˌsentrɪˈpiːtl/",
     "hướng tâm"
    ]
   ],
   "meo": "Nhiệm vụ về nhà theo PowerPoint của thầy (tìm thêm ví dụ; bài tập SGK trang 122). Trang bai/vl10-b31-chuyen-dong-tron-deu có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 32. Lực hướng tâm và gia tốc hướng tâm.",
      "en": "See you in Lesson 32. Centripetal force and centripetal acceleration."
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
