/* Bài giảng song ngữ – Bài 19. Điện từ trường. Mô hình sóng điện từ – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai19.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: c = 3·10⁸ m/s; λ = c/f; B₀ = E₀/c. AM 1 MHz → λ = 300 m; FM 100 MHz → 3 m; vi sóng 2,45 GHz → ≈ 12,2 cm; hồng ngoại 30 THz → 10 µm; đỏ 450 THz → ≈ 667 nm; tím 750 THz → 400 nm; tia X 3·10¹⁸ Hz → 10⁻¹⁰ m. E₀ = 300 V/m → B₀ = 10⁻⁶ T. AI sai: điện trường và từ trường của sóng điện từ dao động lệch pha 90° và song song nhau.
   Bài cũ vl12-bai19 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai19-moi",
 "tomTat": "../#/bai/bai-19-dien-tu-truong-mo-hinh-song-dien-tu",
 "tieuDe": {
  "vi": "Bài 19. Điện từ trường. Mô hình sóng điện từ (khung Góc Lý Tin)",
  "en": "Lesson 19. The electromagnetic field. The electromagnetic wave model (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 24–25 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Đài radio AM nhỏ đặt cạnh bật lửa ga có đá đánh lửa (bấm đánh lửa nghe tiếng rè trên đài).",
     "en": "A small AM radio next to a piezo gas lighter (click the lighter and hear the crackle on the radio)."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; có thể giao nhóm làm bài trình bày ngắn bằng tiếng Anh (3–4 phút, 4–5 slide) “How does a radio wave carry a message?” dùng sơ đồ số ở nhiệm vụ về nhà. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic field chapter; groups can give a short English presentation (3–4 minutes, 4–5 slides) “How does a radio wave carry a message?” using their digital diagram from the homework. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.19, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "electromagnetic wave",
     "am": "/ɪˌlektrəʊmæɡˈnetɪk weɪv/",
     "nghia": "sóng điện từ",
     "cau": "All electromagnetic waves are transverse waves that travel with the same speed c in free space."
    },
    {
     "tu": "changing magnetic field",
     "am": "/ˈtʃeɪndʒɪŋ mæɡˈnetɪk fiːld/",
     "nghia": "từ trường biến thiên",
     "cau": "A magnetic field that changes over time induces a vortex electric field in the surrounding space."
    },
    {
     "tu": "changing electric field",
     "am": "/ˈtʃeɪndʒɪŋ ɪˈlektrɪk fiːld/",
     "nghia": "điện trường biến thiên",
     "cau": "Maxwell concluded that a changing electric field generates a magnetic field."
    },
    {
     "tu": "vortex electric field",
     "am": "/ˈvɔːteks ɪˈlektrɪk fiːld/",
     "nghia": "điện trường xoáy",
     "cau": "A vortex electric field has closed, continuous field lines, unlike a static electric field."
    },
    {
     "tu": "transverse wave",
     "am": "/ˈtrænzvɜːs weɪv/",
     "nghia": "sóng ngang",
     "cau": "An electromagnetic wave is a transverse wave because its fields oscillate perpendicular to the direction of propagation."
    },
    {
     "tu": "propagate",
     "am": "/ˈprɒpəɡeɪt/",
     "nghia": "lan truyền",
     "cau": "Electromagnetic waves can propagate through a vacuum, carrying energy across vast distances."
    },
    {
     "tu": "in phase",
     "am": "/ɪn feɪz/",
     "nghia": "đồng pha",
     "cau": "At any point in space, the electric and magnetic field vectors of the wave always oscillate in phase."
    },
    {
     "tu": "direction of propagation",
     "am": "/dəˈrekʃn əv ˌprɒpəˈɡeɪʃn/",
     "nghia": "phương truyền sóng",
     "cau": "Both the electric and magnetic field vectors are perpendicular to the direction of propagation."
    },
    {
     "tu": "free space (vacuum)",
     "am": "/friː speɪs/ · /ˈvækjuːm/",
     "nghia": "chân không",
     "cau": "In free space, electromagnetic waves from all regions of the spectrum travel at the same speed c."
    },
    {
     "tu": "wavelength",
     "am": "/ˈweɪvleŋθ/",
     "nghia": "bước sóng",
     "cau": "The wavelength of the radiation can be calculated if the frequency and the wave speed are known."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả quan hệ nhân – quả",
       "en": "Describing cause and effect"
      },
      "mau": [
       "A changing magnetic field induces a vortex electric field.",
       "A changing electric field generates a magnetic field, so the two fields produce each other."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, đối chiếu",
       "en": "Comparing and contrasting"
      },
      "mau": [
       "Unlike an electrostatic field, a vortex electric field has closed field lines.",
       "An electromagnetic wave can propagate in free space, whereas a mechanical wave needs a medium."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả mô hình sóng (phương, pha)",
       "en": "Describing the wave model (directions and phase)"
      },
      "mau": [
       "E and B are perpendicular to each other and to the direction of propagation.",
       "E and B always oscillate in phase."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The wavelength equals the speed of light divided by the frequency, which is … metres.",
       "The frequency is … hertz, or … terahertz."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi kể lại chuỗi E₁ → B₁ → E₂ → … cho bạn, điền bảng so sánh điện trường tĩnh – điện trường xoáy, giải thích đáp án luyện tập, sửa câu sai trong trò Đúng hay sai và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they retell the chain E₁ → B₁ → E₂ → … to a partner, fill in the electrostatic vs vortex field table, explain their practice answers, correct the false statements in the true-or-false game and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Thuyết điện từ Maxwell: từ trường biến thiên sinh ra điện trường xoáy, điện trường biến thiên sinh ra từ trường; điện từ trường; mô hình sóng điện từ: sóng ngang, E⃗ ⊥ B⃗ ⊥ phương truyền, E và B đồng pha, truyền trong chân không với c; λ = cT = c/f.",
     "en": "Maxwell's theory: a changing magnetic field induces a vortex electric field and a changing electric field generates a magnetic field; the electromagnetic field; the wave model: transverse, E ⊥ B ⊥ direction of propagation, E and B in phase, speed c in free space; λ = cT = c/f."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả nhân – quả, so sánh hai loại điện trường, mô tả mô hình sóng và nêu kết quả có đơn vị (MHz, GHz, THz, nm).",
     "en": "Use the key words and the sentence frames in b) to describe cause and effect, compare the two kinds of electric field, describe the wave model and give results with units (MHz, GHz, THz, nm)."
    },
    "cognition": {
     "vi": "Suy luận chuỗi sinh ra lẫn nhau của E và B; dùng mô hình 3D và quy tắc bàn tay phải xác định phương; đánh giá độ tin cậy của mô phỏng và của câu trả lời chatbot; đổi tiền tố đơn vị và tính λ, f, T.",
     "en": "Reason about how E and B produce each other; use a 3D model and the right-hand rule to find directions; judge how reliable a simulation and a chatbot answer are; convert unit prefixes and calculate λ, f and T."
    },
    "culture": {
     "vi": "Sóng điện từ trong đời sống: phát thanh FM, Wi-Fi, vệ tinh, mạng 5G ở Việt Nam; vai trò của AI trong viễn thông và trách nhiệm kiểm chứng thông tin.",
     "en": "Electromagnetic waves in daily life: FM radio, Wi-Fi, satellites and 5G networks in Viet Nam; the role of AI in telecommunications and the duty to check information."
    }
   },
   "phieu": {
    "tomTat": [
     "A changing magnetic field induces a vortex electric field (closed field lines), and a changing electric field induces a magnetic field. The two fields exist together, turn into each other and form the electromagnetic field.",
     "An electromagnetic wave is an electromagnetic field propagating through space. It is a transverse wave: E and B are perpendicular to each other and to the direction of propagation, and they always oscillate in phase.",
     "In free space, electromagnetic waves travel at the speed of light c ≈ 3.00 × 10⁸ m/s. The wavelength is λ = cT = c/f."
    ],
    "viDu": {
     "de": "A local radio station broadcasts an FM signal, which is an electromagnetic wave, at a frequency of 104 MHz. Calculate the wavelength of this radio wave as it propagates through free space. (c = 3.00 × 10⁸ m/s)",
     "buoc": [
      "Step 1 – Identify the known values in SI units: f = 104 MHz = 104 × 10⁶ Hz = 1.04 × 10⁸ Hz; c = 3.00 × 10⁸ m/s.",
      "Step 2 – Write the formula: c = fλ, so λ = c/f.",
      "Step 3 – Substitute and conclude: λ = (3.00 × 10⁸)/(1.04 × 10⁸) ≈ 2.88 m. The wavelength of the FM wave is about 2.88 m."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "According to Maxwell's electromagnetic theory, what is produced in a region of space where the magnetic field changes over time?",
      "chon": [
       "A static electric field with open field lines.",
       "A vortex electric field with closed field lines.",
       "A constant magnetic field.",
       "Nothing, unless there is a conductor."
      ],
      "dung": 1,
      "dap": "B. A changing magnetic field induces a vortex electric field, whose field lines are closed. It appears even without a conductor; a conductor only shows it as an induced current."
     },
     {
      "loai": "dungSai",
      "de": "An electromagnetic wave propagates along the x-axis in free space.",
      "y": [
       {
        "en": "The electric field vector and the magnetic field vector are perpendicular to each other.",
        "dung": true
       },
       {
        "en": "Both field vectors oscillate along the x-axis, so the wave is a longitudinal wave.",
        "dung": false
       },
       {
        "en": "At any point, E and B reach their maximum values at the same time.",
        "dung": true
       },
       {
        "en": "The wave needs a material medium to propagate.",
        "dung": false
       }
      ],
      "dap": "a True. b False: both vectors are perpendicular to the direction of propagation (x-axis), so the wave is transverse. c True: E and B oscillate in phase. d False: it can propagate in free space (a vacuum)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "vortex electric field",
        "điện trường xoáy"
       ],
       [
        "in phase",
        "đồng pha"
       ],
       [
        "direction of propagation",
        "phương truyền sóng"
       ],
       [
        "free space (vacuum)",
        "chân không"
       ]
      ],
      "dap": "1 – điện trường xoáy; 2 – đồng pha; 3 – phương truyền sóng; 4 – chân không."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: An electromagnetic wave is a ______ wave because E and B are perpendicular to the direction of ______. In free space, all electromagnetic waves travel at the same speed, c ≈ ______ m/s.",
      "dap": "transverse; propagation; 3.00 × 10⁸."
     },
     {
      "loai": "giaiThich",
      "de": "State the key difference between the electric field induced by a changing magnetic field and the electric field produced by a stationary electric charge.",
      "dap": "The field of a stationary charge (electrostatic field) is produced by the charge and its field lines start and end on charges (open lines). The induced (vortex) electric field is produced by a changing magnetic field and its field lines are closed loops."
     },
     {
      "loai": "tinh",
      "de": "A satellite in orbit sends data to Earth using microwaves with a frequency of 2.4 GHz. (a) Find the period of these microwaves. (b) Calculate the distance the wave travels in a vacuum during one period. What is the physical name for this distance? (c = 3.00 × 10⁸ m/s)",
      "dap": "(a) T = 1/f = 1/(2.4 × 10⁹) ≈ 4.17 × 10⁻¹⁰ s. (b) d = cT = 3.00 × 10⁸ × 4.17 × 10⁻¹⁰ ≈ 0.125 m (= c/f). This distance is the wavelength, λ = 12.5 cm."
     },
     {
      "loai": "tinh",
      "de": "A beam of red light has a wavelength of 700 nm in free space. Calculate its frequency and express the answer in terahertz (THz). (c = 3.00 × 10⁸ m/s)",
      "dap": "f = c/λ = (3.00 × 10⁸)/(700 × 10⁻⁹) ≈ 4.29 × 10¹⁴ Hz ≈ 429 THz (1 THz = 10¹² Hz)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 19 (Lesson 12.19), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ ví dụ mẫu FM 104 MHz và 3 câu hỏi của tài liệu (đã kiểm tra đáp số: 2,88 m; 4,17·10⁻¹⁰ s và 0,125 m; 429 THz – không phải sửa số liệu), thêm câu chọn đáp án, đúng/sai, nối cột và điền khuyết."
   },
   "docCongThuc": [
    [
     "λ = cT = c/f",
     "lambda equals c T, which equals c over f",
     "The wavelength equals the speed of light times the period, or the speed of light divided by the frequency."
    ],
    [
     "T = 1/f",
     "T equals one over f",
     "The period is the reciprocal of the frequency."
    ],
    [
     "c ≈ 3.00 × 10⁸ m/s",
     "c is approximately three point oh oh times ten to the eight metres per second",
     "The speed of all electromagnetic waves in free space."
    ],
    [
     "E⃗ ⊥ B⃗ ⊥ v⃗",
     "vector E is perpendicular to vector B, and both are perpendicular to the direction of propagation",
     "An electromagnetic wave is a transverse wave."
    ],
    [
     "104 MHz · 2.4 GHz · 429 THz",
     "one hundred and four megahertz, two point four gigahertz, four hundred and twenty-nine terahertz",
     "Mega = 10⁶, giga = 10⁹, tera = 10¹² hertz."
    ],
    [
     "700 nm",
     "seven hundred nanometres",
     "Nano = 10⁻⁹ metres: 700 nm = 7.0 × 10⁻⁷ m."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng hai kết luận của Maxwell; phân biệt điện trường tĩnh và điện trường xoáy (nguồn gốc, đường sức).",
      "en": "States Maxwell's two conclusions correctly and tells an electrostatic field from a vortex electric field (source, field lines)."
     },
     {
      "vi": "Mô tả được mô hình sóng điện từ: sóng ngang, E⃗ ⊥ B⃗ ⊥ phương truyền, E và B đồng pha, truyền trong chân không với tốc độ c.",
      "en": "Describes the wave model: transverse, E ⊥ B ⊥ direction of propagation, E and B in phase, speed c in free space."
     },
     {
      "vi": "Tính đúng λ, f, T bằng λ = cT = c/f, đổi đúng MHz, GHz, THz, nm.",
      "en": "Calculates λ, f and T correctly with λ = cT = c/f and converts MHz, GHz, THz and nm correctly."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electromagnetic wave, vortex electric field, transverse wave, in phase, propagate.",
      "en": "Uses the key words correctly: electromagnetic wave, vortex electric field, transverse wave, in phase, propagate."
     },
     {
      "vi": "Đọc đúng “lambda equals c over f” và các đơn vị megahertz, gigahertz, nanometres; nói được câu nhân – quả theo mẫu.",
      "en": "Says “lambda equals c over f” and the units megahertz, gigahertz and nanometres correctly, and gives a cause-and-effect sentence using a frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức liên hệ bước sóng, tốc độ ánh sáng và tần số; đọc bằng tiếng Anh.",
      "en": "Write the formula linking wavelength, the speed of light and frequency, and say it in English."
     },
     {
      "vi": "Một sóng điện từ có tần số 50 MHz. Tính bước sóng trong chân không. (Đáp số: 6 m)",
      "en": "An electromagnetic wave has a frequency of 50 MHz. Find its wavelength in free space. (Answer: 6 m)"
     },
     {
      "vi": "Hoàn thành câu tiếng Anh: “An electromagnetic wave is a ______ wave, and E and B oscillate ______.”",
      "en": "Complete the sentence: “An electromagnetic wave is a ______ wave, and E and B oscillate ______.”"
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
     "vi": "Gợi tò mò với thí nghiệm Hertz; dự đoán.",
     "en": "Spark curiosity with Hertz's experiment; predict."
    },
    "noiDung": {
     "vi": "Video máy phát tia lửa và vòng thu; câu dự đoán.",
     "en": "Spark-gap video; prediction question."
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
     "vi": "Chọn từng loại sóng, ghi f, λ; đổi E₀, ghi B₀; quan sát hướng E, B.",
     "en": "Choose each wave type, record f and λ; change E₀, record B₀; watch the directions of E and B."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-song-dien-tu; bảng số liệu.",
     "en": "Simulation vl12-song-dien-tu; data table."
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
     "vi": "Tính λ = c/f, B₀ = E₀/c và so với mô phỏng.",
     "en": "Work out λ = c/f and B₀ = E₀/c and compare with the simulation."
    },
    "noiDung": {
     "vi": "Bảng tính, số mũ.",
     "en": "Spreadsheet, scientific notation."
    },
    "sanPham": {
     "vi": "Bảng kết quả, kết luận.",
     "en": "Results table and conclusion."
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
     "vi": "Kiến thức: điện từ trường và mô hình sóng điện từ",
     "en": "Explain: the electromagnetic field and EM wave model"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu điện từ trường, đặc điểm sóng điện từ song ngữ.",
     "en": "State the EM field and the features of EM waves in both languages."
    },
    "noiDung": {
     "vi": "Điện trường biến thiên sinh từ trường và ngược lại; E ⊥ B ⊥ v, cùng pha; c = λf.",
     "en": "A changing E field makes a B field and vice versa; E ⊥ B ⊥ v, in phase; c = λf."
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
     "vi": "Phản biện lời giải AI nói E và B lệch pha, song song.",
     "en": "Question an AI claim that E and B are out of phase and parallel."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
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
     "vi": "Luyện tập, vận dụng vào ăng-ten, lò vi sóng; củng cố từ vựng.",
     "en": "Practise and apply to aerials and microwave ovens; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ công nghệ, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, technology examples, card game, exit ticket."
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
    "vi": "Chương III. Từ trường",
    "en": "Chapter III. Magnetic field"
   },
   "tieu": {
    "vi": "Bài 19. Điện từ trường. Mô hình sóng điện từ",
    "en": "Lesson 19. The electromagnetic field. The electromagnetic wave model"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Thí nghiệm Hertz: tia lửa điện ở máy phát làm vòng thu loé sáng → quan sát điện trường, từ trường của sóng điện từ trên mô phỏng → tự rút ra E ⊥ B ⊥ phương truyền, λ = c/f, B₀ = E₀/c → kiểm chứng, phản biện cùng AI",
      "en": "Hertz's experiment: a spark in the transmitter makes the receiver ring spark → watch the electric and magnetic fields of an EM wave on the simulation → find E ⊥ B ⊥ direction, λ = c/f and B₀ = E₀/c yourself → check and question it with AI"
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
     "Good morning, class. In 1887 Heinrich Hertz made a spark jump across a gap with no wires connected. How?",
     "Chào cả lớp. Năm 1887, Heinrich Hertz làm tia lửa nhảy qua khe hở mà không nối dây. Bằng cách nào?"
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
     "electromagnetic wave",
     "/ɪˌlektrəʊmæɡˈnetɪk weɪv/",
     "sóng điện từ"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-song-dien-tu (chọn loại sóng từ AM 1 MHz đến tia X 3·10¹⁸ Hz, biên độ điện trường E₀ 10–1000 V/m; vẽ E và B vuông góc; hiện T, λ = c/f, B₀ = E₀/c). Bài cũ (vl12-bai19) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** điện từ trường và mô hình sóng điện từ.",
       "en": "**Recognise** the electromagnetic field and the EM wave model."
      },
      {
       "vi": "**Quan sát E, B và đọc λ, T, B₀ trên mô phỏng**, xử lí bằng bảng tính.",
       "en": "**Watch E and B and read λ, T and B₀ on the simulation**, analysing them in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** đặc điểm của sóng điện từ: E ⊥ B ⊥ phương truyền, cùng pha, c = λf.",
       "en": "**State the features of EM waves: E ⊥ B ⊥ direction, in phase, c = λf, in Vietnamese and in English**."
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
         "vi": "Xem thí nghiệm Hertz; dự đoán",
         "en": "Watch Hertz's experiment; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Quan sát E, B trên mô phỏng",
         "en": "Watch E and B on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: λ, B₀",
         "en": "Spreadsheet: λ and B₀"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Mô hình sóng điện từ song ngữ",
         "en": "The EM wave model in two languages"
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
         "vi": "Đề có lời giải trên trang, ăng-ten, lò vi sóng",
         "en": "Practice test with solutions on the site, aerials, microwave ovens"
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
        "vi": "Em sẽ làm gì?",
        "en": "What will you do?"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu từ mô hình mô phỏng 3D để phân tích quan hệ giữa điện trường biến thiên và từ trường biến thiên.",
         "en": "Judge data from a 3D simulation to analyse the link between changing electric and magnetic fields."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo, chỉnh sửa sơ đồ số mô tả mô hình sóng điện từ và sự truyền thông tin vô tuyến.",
         "en": "Make and edit a digital diagram of the electromagnetic wave model and of radio communication."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số để tìm hiểu, phân tích thang sóng điện từ.",
         "en": "Use digital tools to explore and analyse the electromagnetic spectrum."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng mô phỏng 3D để thấy E⃗, B⃗ lan truyền trong không gian; hiểu AI hỗ trợ thiết kế anten tối ưu.",
         "en": "Use 3D simulations to see E⃗ and B⃗ travel through space; understand how AI helps design better antennas."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tần số, biên độ trong một mô phỏng truyền tin vô tuyến để tín hiệu truyền tốt nhất.",
         "en": "Test and adjust the frequency and amplitude in a radio-communication simulation to get the best signal."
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
         "vi": "electromagnetic wave",
         "en": "electromagnetic wave"
        },
        {
         "vi": "/ɪˌlektrəʊmæɡˈnetɪk weɪv/",
         "en": "/ɪˌlektrəʊmæɡˈnetɪk weɪv/"
        },
        {
         "vi": "sóng điện từ",
         "en": "sóng điện từ"
        }
       ],
       [
        {
         "vi": "changing magnetic field",
         "en": "changing magnetic field"
        },
        {
         "vi": "/ˈtʃeɪndʒɪŋ mæɡˈnetɪk fiːld/",
         "en": "/ˈtʃeɪndʒɪŋ mæɡˈnetɪk fiːld/"
        },
        {
         "vi": "từ trường biến thiên",
         "en": "từ trường biến thiên"
        }
       ],
       [
        {
         "vi": "changing electric field",
         "en": "changing electric field"
        },
        {
         "vi": "/ˈtʃeɪndʒɪŋ ɪˈlektrɪk fiːld/",
         "en": "/ˈtʃeɪndʒɪŋ ɪˈlektrɪk fiːld/"
        },
        {
         "vi": "điện trường biến thiên",
         "en": "điện trường biến thiên"
        }
       ],
       [
        {
         "vi": "vortex electric field",
         "en": "vortex electric field"
        },
        {
         "vi": "/ˈvɔːteks ɪˈlektrɪk fiːld/",
         "en": "/ˈvɔːteks ɪˈlektrɪk fiːld/"
        },
        {
         "vi": "điện trường xoáy",
         "en": "điện trường xoáy"
        }
       ],
       [
        {
         "vi": "transverse wave",
         "en": "transverse wave"
        },
        {
         "vi": "/ˈtrænzvɜːs weɪv/",
         "en": "/ˈtrænzvɜːs weɪv/"
        },
        {
         "vi": "sóng ngang",
         "en": "sóng ngang"
        }
       ],
       [
        {
         "vi": "propagate",
         "en": "propagate"
        },
        {
         "vi": "/ˈprɒpəɡeɪt/",
         "en": "/ˈprɒpəɡeɪt/"
        },
        {
         "vi": "lan truyền",
         "en": "lan truyền"
        }
       ],
       [
        {
         "vi": "in phase",
         "en": "in phase"
        },
        {
         "vi": "/ɪn feɪz/",
         "en": "/ɪn feɪz/"
        },
        {
         "vi": "đồng pha",
         "en": "đồng pha"
        }
       ],
       [
        {
         "vi": "direction of propagation",
         "en": "direction of propagation"
        },
        {
         "vi": "/dəˈrekʃn əv ˌprɒpəˈɡeɪʃn/",
         "en": "/dəˈrekʃn əv ˌprɒpəˈɡeɪʃn/"
        },
        {
         "vi": "phương truyền sóng",
         "en": "phương truyền sóng"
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
     "electromagnetic wave",
     "/ɪˌlektrəʊmæɡˈnetɪk weɪv/",
     "sóng điện từ"
    ],
    [
     "changing magnetic field",
     "/ˈtʃeɪndʒɪŋ mæɡˈnetɪk fiːld/",
     "từ trường biến thiên"
    ],
    [
     "changing electric field",
     "/ˈtʃeɪndʒɪŋ ɪˈlektrɪk fiːld/",
     "điện trường biến thiên"
    ],
    [
     "vortex electric field",
     "/ˈvɔːteks ɪˈlektrɪk fiːld/",
     "điện trường xoáy"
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
    "vi": "Thí nghiệm thật: máy phát tia lửa của Hertz",
    "en": "Real experiment: Hertz's spark-gap apparatus"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm Hertz: máy phát tia lửa điện và vòng thu",
       "en": "Hertz's spark-gap apparatus (real demonstration)"
      },
      "yt": "fseY0rgSpWM",
      "nguon": "YouTube – kênh Bruce Dickie (thí nghiệm biểu diễn vật lí), miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Tia lửa điện phát ra ở máy phát; một vòng dây có khe hở đặt cách xa vài mét.",
        "en": "A spark is made at the transmitter; a wire ring with a small gap sits a few metres away."
       },
       {
        "vi": "Khi máy phát có tia lửa, ở khe của vòng thu cũng loé tia lửa nhỏ.",
        "en": "When the transmitter sparks, a tiny spark also appears in the ring's gap."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Năng lượng truyền từ máy phát tới vòng thu nhờ",
       "en": "Energy travels from the transmitter to the ring by"
      },
      "chon": [
       {
        "vi": "sóng điện từ lan truyền trong không gian.",
        "en": "electromagnetic waves spreading through space."
       },
       {
        "vi": "dây dẫn ẩn.",
        "en": "hidden wires."
       },
       {
        "vi": "sóng âm.",
        "en": "sound waves."
       },
       {
        "vi": "không khí bị đốt nóng.",
        "en": "heated air."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đây là thí nghiệm đầu tiên tạo và thu được sóng điện từ, mở đường cho radio.",
       "en": "This was the first experiment to make and detect EM waves, leading to radio."
      }
     }
    }
   ],
   "giang": [
    [
     "Energy can travel without wires.",
     "Năng lượng có thể truyền đi mà không cần dây."
    ]
   ],
   "meo": "Làm thật: bấm bật lửa ga có đá đánh lửa gần đài AM, nghe tiếng rè."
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
      "vi": "Trong sóng điện từ, điện trường và từ trường",
      "en": "In an EM wave, the electric and magnetic fields"
     }
    },
    {
     "ds": [
      {
       "vi": "A. song song nhau.",
       "en": "A. are parallel."
      },
      {
       "vi": "B. vuông góc nhau và cùng pha.",
       "en": "B. are at right angles and in phase."
      },
      {
       "vi": "C. vuông góc nhau nhưng lệch pha.",
       "en": "C. are at right angles but out of phase."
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
    "vi": "Quan sát sóng điện từ trên mô phỏng",
    "en": "Watch an EM wave on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mô hình sóng điện từ (mô phỏng của Góc Lý Tin)",
       "en": "The EM wave model (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-song-dien-tu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; FM 100 MHz cho λ = 3 m; E₀ = 300 V/m cho B₀ = 10⁻⁶ T",
      "ds": [
       {
        "vi": "Chọn sóng FM 100 MHz. Quan sát hướng của E, B và phương truyền: chúng tạo với nhau góc bao nhiêu? E và B đạt cực đại cùng lúc không?",
        "en": "Choose FM 100 MHz. Watch the directions of E, B and travel: what angles do they make? Do E and B peak together?"
       },
       {
        "vi": "Chọn lần lượt AM, vi sóng, ánh sáng đỏ, ánh sáng tím, tia X; ghi f và λ.",
        "en": "Choose AM, microwaves, red light, violet light and X-rays in turn; record f and λ."
       },
       {
        "vi": "Đổi E₀ = 300 rồi 600 V/m: B₀ thay đổi thế nào?",
        "en": "Set E₀ = 300 then 600 V/m: how does B₀ change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "E, B and the direction of travel are all at right angles.",
     "E, B và phương truyền vuông góc từng đôi một."
    ]
   ],
   "lenh": [
    [
     "Describe the directions of E and B.",
     "Mô tả hướng của E và B."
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
        "vi": "Loại sóng",
        "en": "Wave type"
       },
       {
        "vi": "f (Hz)",
        "en": "f (Hz)"
       },
       {
        "vi": "λ",
        "en": "λ"
       }
      ],
      "hang": [
       [
        {
         "vi": "AM",
         "en": "AM"
        },
        {
         "vi": "10⁶",
         "en": "10⁶"
        },
        {
         "vi": "300 m",
         "en": "300 m"
        }
       ],
       [
        {
         "vi": "FM",
         "en": "FM"
        },
        {
         "vi": "10⁸",
         "en": "10⁸"
        },
        {
         "vi": "3 m",
         "en": "3 m"
        }
       ],
       [
        {
         "vi": "Vi sóng, wifi",
         "en": "Microwaves, wifi"
        },
        {
         "vi": "2,45·10⁹",
         "en": "2.45 × 10⁹"
        },
        {
         "vi": "12,2 cm",
         "en": "12.2 cm"
        }
       ],
       [
        {
         "vi": "Ánh sáng đỏ",
         "en": "Red light"
        },
        {
         "vi": "4,5·10¹⁴",
         "en": "4.5 × 10¹⁴"
        },
        {
         "vi": "667 nm",
         "en": "667 nm"
        }
       ],
       [
        {
         "vi": "Ánh sáng tím",
         "en": "Violet light"
        },
        {
         "vi": "7,5·10¹⁴",
         "en": "7.5 × 10¹⁴"
        },
        {
         "vi": "400 nm",
         "en": "400 nm"
        }
       ],
       [
        {
         "vi": "Tia X",
         "en": "X-rays"
        },
        {
         "vi": "3·10¹⁸",
         "en": "3·10¹⁸"
        },
        {
         "vi": "10⁻¹⁰ m",
         "en": "10⁻¹⁰ m"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Higher frequency, shorter wavelength.",
     "Tần số cao hơn, bước sóng ngắn hơn."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng. E₀ gấp đôi thì B₀ gấp đôi (600 V/m → 2·10⁻⁶ T)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tính λ và B₀ bằng bảng tính",
    "en": "Work out λ and B₀ in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột λ = 3E8/f, so với số đọc trên mô phỏng.",
       "en": "Column λ = 3E8/f; compare with the simulation readings."
      },
      {
       "vi": "Cột B₀ = E₀/3E8 với E₀ = 10; 300; 1000 V/m.",
       "en": "Column B₀ = E₀/3E8 for E₀ = 10, 300 and 1000 V/m."
      },
      {
       "vi": "Nhận xét độ lớn của B₀ so với từ trường nam châm thường (cỡ 0,01–0,1 T).",
       "en": "Compare B₀ with an ordinary magnet's field (about 0.01–0.1 T)."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: λ khớp mô phỏng; E₀ = 300 V/m cho B₀ = 10⁻⁶ T, nhỏ hơn từ trường nam châm thường hàng chục nghìn lần.",
      "en": "Sample result: λ matches the simulation; E₀ = 300 V/m gives B₀ = 10⁻⁶ T, tens of thousands of times weaker than an ordinary magnet."
     }
    }
   ],
   "giang": [
    [
     "The magnetic part of the wave is tiny in tesla.",
     "Phần từ trường của sóng rất nhỏ tính theo tesla."
    ]
   ],
   "meo": "Năng lực số: số mũ khoa học 3E8, công thức chia."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điện từ trường và sóng điện từ",
    "en": "The electromagnetic field and EM waves"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện trường biến thiên theo thời gian sinh ra từ trường xoáy; từ trường biến thiên sinh ra điện trường xoáy. Chúng là hai mặt của một trường thống nhất: điện từ trường.",
       "en": "A changing electric field produces a magnetic field; a changing magnetic field produces an electric field. They are two sides of one thing: the electromagnetic field."
      },
      {
       "vi": "Sóng điện từ là điện từ trường lan truyền trong không gian. E và B dao động cùng pha, vuông góc với nhau và với phương truyền (sóng ngang).",
       "en": "An EM wave is an electromagnetic field spreading through space. E and B oscillate in phase, at right angles to each other and to the direction of travel (a transverse wave)."
      },
      {
       "vi": "Trong chân không: c = λf = 3·10⁸ m/s; B₀ = E₀/c.",
       "en": "In a vacuum: c = λf = 3 × 10⁸ m/s; B₀ = E₀/c."
      }
     ]
    }
   ],
   "giang": [
    [
     "A changing electric field makes a magnetic field.",
     "Điện trường biến thiên sinh ra từ trường."
    ]
   ],
   "lenh": [
    [
     "Explain why an EM wave can travel through a vacuum.",
     "Giải thích vì sao sóng điện từ truyền được trong chân không."
    ]
   ],
   "tu": [
    [
     "electromagnetic field",
     "/ɪˌlektrəʊmæɡˈnetɪk fiːld/",
     "điện từ trường"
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
      "vi": "Lò vi sóng dùng sóng 2,45 GHz. Tính bước sóng và chu kì.",
      "en": "A microwave oven uses 2.45 GHz. Find the wavelength and period."
     }
    },
    {
     "ds": [
      {
       "vi": "λ = c/f = 3·10⁸/(2,45·10⁹) ≈ 0,122 m = 12,2 cm.",
       "en": "λ = c/f = 3 × 10⁸/(2.45 × 10⁹) ≈ 0.122 m = 12.2 cm."
      },
      {
       "vi": "T = 1/f ≈ 4,1·10⁻¹⁰ s.",
       "en": "T = 1/f ≈ 4.1 × 10⁻¹⁰ s."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Giga means a thousand million.",
     "Giga nghĩa là một tỉ."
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
      "vi": "Câu hỏi: trong sóng điện từ, E và B quan hệ thế nào? Chatbot: “E và B song song nhau và lệch pha 90°: khi E cực đại thì B bằng 0.”",
      "en": "Question: how are E and B related in an EM wave? A chatbot: “E and B are parallel and 90° out of phase: when E is largest, B is zero.”"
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
        "vi": "E và B vuông góc nhau và dao động cùng pha: cùng cực đại, cùng bằng 0.",
        "en": "E and B are at right angles and in phase: they peak together and are zero together."
       },
       {
        "vi": "E và B không liên quan.",
        "en": "E and B are unrelated."
       },
       {
        "vi": "Chỉ có E, không có B.",
        "en": "There is only E, no B."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: hai đường E (dọc) và B (ngang) đạt đỉnh cùng lúc.",
       "en": "Simulation: the E (vertical) and B (horizontal) traces peak at the same time."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch both fields at the same moment.",
     "Quan sát cả hai trường cùng một thời điểm."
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
       "vi": "Sóng điện từ có bước sóng 600 nm có tần số",
       "en": "An EM wave with wavelength 600 nm has frequency"
      },
      "chon": [
       {
        "vi": "5·10¹⁴ Hz.",
        "en": "5 × 10¹⁴ Hz."
       },
       {
        "vi": "2·10¹⁴ Hz.",
        "en": "2 × 10¹⁴ Hz."
       },
       {
        "vi": "1,8·10¹¹ Hz.",
        "en": "1.8 × 10¹¹ Hz."
       },
       {
        "vi": "5·10⁸ Hz.",
        "en": "5 × 10⁸ Hz."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "f = c/λ = 3·10⁸/(6·10⁻⁷) = 5·10¹⁴ Hz.",
       "en": "f = c/λ = 3 × 10⁸/(6 × 10⁻⁷) = 5 × 10¹⁴ Hz."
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
    "vi": "Sóng điện từ trong công nghệ",
    "en": "EM waves in technology"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ăng-ten của điện thoại, ti vi thu sóng điện từ: điện trường của sóng làm electron trong ăng-ten dao động.",
       "en": "Phone and TV aerials pick up EM waves: the wave's electric field makes electrons in the aerial oscillate."
      },
      {
       "vi": "Lò vi sóng làm nóng thức ăn vì vi sóng làm phân tử nước dao động mạnh.",
       "en": "Microwave ovens heat food because microwaves make water molecules shake."
      },
      {
       "vi": "Cửa lò vi sóng có lưới kim loại lỗ nhỏ hơn nhiều so với 12 cm để chặn vi sóng.",
       "en": "A microwave oven door has a metal mesh with holes much smaller than 12 cm to block the waves."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao lưới ở cửa lò chặn được vi sóng mà vẫn nhìn thấy thức ăn bên trong?",
      "en": "Discuss: why does the door mesh block microwaves but still let you see the food?"
     }
    }
   ],
   "giang": [
    [
     "Holes much smaller than the wavelength block the wave.",
     "Lỗ nhỏ hơn nhiều so với bước sóng sẽ chặn được sóng."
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
        "electromagnetic wave",
        "sóng điện từ"
       ],
       [
        "changing magnetic field",
        "từ trường biến thiên"
       ],
       [
        "changing electric field",
        "điện trường biến thiên"
       ],
       [
        "vortex electric field",
        "điện trường xoáy"
       ],
       [
        "transverse wave",
        "sóng ngang"
       ],
       [
        "propagate",
        "lan truyền"
       ],
       [
        "in phase",
        "đồng pha"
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
       "vi": "Nêu ba đặc điểm của sóng điện từ bằng tiếng Việt và tiếng Anh.",
       "en": "Give three features of EM waves in Vietnamese and in English."
      },
      {
       "vi": "Ai là người đầu tiên tạo và thu sóng điện từ?",
       "en": "Who first made and detected EM waves?"
      },
      {
       "vi": "f = 1,5·10⁸ Hz. Tính λ.",
       "en": "f = 1.5 × 10⁸ Hz. Find λ."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: λ = 2 m.",
      "en": "Answer to question 3: λ = 2 m."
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
      "vi": "Bài sau: ôn tập chương Từ trường. Về nhà làm đề tự luyện Bài 19 trên Góc Lý Tin.",
      "en": "Next lesson: Magnetic field review. At home, do the Lesson 19 practice test on Góc Lý Tin."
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
