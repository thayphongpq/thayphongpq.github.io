/* Bài giảng song ngữ – Vật lí 12 – Chương III. Từ trường – Bài 19. Điện từ trường. Mô hình sóng điện từ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 24–25; yêu cầu cần đạt,
     năng lực số 1.2.NC1b, 3.1.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. Bai 19_dien_tu_mh_tu.pptx" (khởi động “sóng điện từ được tạo thành và lan truyền như thế nào?”;
     Hoạt động SGK tr.82 so sánh điện trường tĩnh – điện trường xoáy; Hoạt động tr.83 điện từ trường; mô hình sóng điện từ (Hình 19.6);
     5 câu luyện tập; vận dụng “vì sao ở khu nhà cao tầng sóng di động yếu?”).
   - PowerPoint bộ PPTVL 12: "BÀI 19 dien tu truong.pptx" (fileId 1ZWggcex5ltIBAW1aMkFogQqH51X1ahb-): ô chữ thang sóng điện từ (tia tử ngoại,
     ánh sáng nhìn thấy, tia hồng ngoại, sóng vô tuyến); thí nghiệm nam châm rơi qua ống dây (Hình 19.1); tụ điện và dòng điện dịch (Hình 19.3);
     PHT 2; Hình 19.4, 19.5; đặc điểm sóng điện từ, λ = cT; 4 câu luyện tập; nhiệm vụ về nhà (mã hoá tín hiệu trong truyền thông không dây).
   - Trang bài học bai/vl12-b19-dien-tu-truong.json (tên tiếng Anh, thuật ngữ, ví dụ FM 100 MHz). Bài chưa có hình SVG → vẽ mới trong vl12-bai19/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV câu 2 “Pha dao động của E⃗ và B⃗” ghi đáp án C “luôn vuông pha” → SAI; đúng là **luôn đồng pha** (SGK, chính KGV và PPTVL ở phần kết luận).
   - KGV, bảng Hoạt động tr.82 ghi “điện trường xoáy sinh ra từ điện tích chuyển động” → sửa: điện trường tĩnh do điện tích đứng yên, đường sức
     không khép kín; điện trường xoáy do từ trường biến thiên, đường sức khép kín.
   - KGV câu 5 cho E₀ = 10 V/m, B₀ = 0,15 T (không thực tế, vì với sóng điện từ E₀ = cB₀) → giữ cách suy luận nhưng viết theo B₀:
     B = 0,4B₀, hướng xuống (kết quả gốc 0,06 T, hướng xuống – khớp).
   - Khoảng bước sóng ánh sáng nhìn thấy: PPTVL ghi 0,38–0,75 μm; bài giảng ghi “khoảng 380–760 nm”; các vùng khác chỉ nêu định tính.
   - Phụ lục yêu cầu “giải thích sự tạo thành và lan truyền của các sóng điện từ trong thang sóng điện từ” và “truyền thông tin liên lạc vô tuyến”
     → thêm 2 slide (thang sóng điện từ – ôn Vật lí 11; thông tin vô tuyến + AI) ở mức sơ lược.
   - Bỏ tên/số điện thoại tác giả trong tệp PPTVL; không dùng video.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm. Liên kết ngoài chỉ ở slide thí nghiệm (phần thêm).
   Rà soát 13/12/2026: thêm slide 12 (thí nghiệm, phần thêm): mô phỏng HTML5 “Electromagnetic Wave” (Walter Fendt) và video
   YouTube fseY0rgSpWM “(402-14S) Hertz's Spark Gap Apparatus” (kênh Bruce Dickie); slide 12–20 cũ thành 13–21, đã sửa các chỗ
   nhắc “slide N”. Vẽ lại song-dien-tu.svg (đường B⃗ cũ có đoạn gãy thẳng đứng; kí tự mũi tên vectơ và ⊥ không hiển thị trong hình);
   bỏ kí tự mũi tên vectơ trong 2 hình còn lại. Slide 9: bỏ gợi ý PhET “Radio Waves” (bản Java, trình duyệt không chạy). Đối chiếu
   SGK (loigiaihay, vietjack): Khởi động, Hoạt động tr.82; Câu hỏi tr.83 (trước ghi “Hoạt động”); Hoạt động tr.84 (thêm 2 câu hỏi
   vào hoiGV slide 10, 11). Gợi ý ô chữ MICROWAVE không còn chứa chính đáp án; bỏ từ “eddy” (không chuẩn). Thêm khbd 8 hoạt động.
   Thầy xem lại: số hình 19.5/19.6 theo PowerPoint KGV (chưa đối chiếu được SGK in); xem trước video để chọn đoạn chiếu.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (20'), HĐ2.2. (24'), HĐ2.3. (12'), HĐ3. (18'), HĐ4. (5'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai19",
 "tomTat": "../#/bai/bai-19-dien-tu-truong-mo-hinh-song-dien-tu",
 "tieuDe": {
  "vi": "Bài 19. Điện từ trường. Mô hình sóng điện từ",
  "en": "Lesson 19. The electromagnetic field. The electromagnetic wave model"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 24–25 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet để mở mô phỏng sóng điện từ và video thí nghiệm Hertz.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the electromagnetic wave simulation and the Hertz video."
    },
    {
     "vi": "Bộ thí nghiệm cảm ứng điện từ (nam châm, ống dây, điện kế) để làm lại thí nghiệm Hình 19.1; một chiếc đài AM/FM và công tắc điện (minh hoạ tiếng rè do tia lửa điện) nếu có.",
     "en": "Electromagnetic induction kit (magnet, coil, galvanometer) to repeat Figure 19.1; an AM/FM radio and a light switch (crackle from a spark) if available."
    },
    {
     "vi": "Phiếu học tập số 1 (bảng so sánh điện trường tĩnh – điện trường xoáy), số 2 (điện từ trường); phiếu đánh giá mô phỏng 3D (bước 3, slide 10).",
     "en": "Worksheet 1 (electrostatic vs induced electric field), Worksheet 2 (the electromagnetic field); a checklist for judging the 3D simulation (step 3, slide 10)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay; hai cây thước (minh hoạ E⃗ ⊥ B⃗).",
     "en": "Physics 12 textbook, notebook, calculator; two rulers (to show E⃗ ⊥ B⃗)."
    },
    {
     "vi": "Ôn Bài 16 (hiện tượng cảm ứng điện từ) và thang sóng điện từ (Vật lí 11); mỗi cặp một điện thoại hoặc máy tính có mạng (nếu được phép).",
     "en": "Review Lesson 16 (electromagnetic induction) and the electromagnetic spectrum (Physics 11); one phone or computer with Internet per pair (if allowed)."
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
     "vi": "Hoạt động 1. Mở đầu – Từ trường biến thiên sinh ra gì khi không có vòng dây? (7 phút)",
     "en": "Activity 1. Warm-up: what does a changing magnetic field produce without a loop of wire? (7 min)"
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
     "vi": "Tạo tình huống “sóng điện từ được tạo thành và lan truyền như thế nào?” (SGK tr.82); ôn thang sóng điện từ (Vật lí 11) và từ vựng tiếng Anh.",
     "en": "Raise the question “How are electromagnetic waves produced and how do they travel?” (p.82); review the spectrum and the English words."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; câu hỏi sóng âm – ánh sáng qua chân không; ô chữ 7 hàng, từ khoá MAXWELL.",
     "en": "Objectives, digital skills and AI; sound vs light in a vacuum; a 7-row crossword with the keyword MAXWELL."
    },
    "sanPham": {
     "vi": "Dự đoán của các nhóm (ghi lại để đối chiếu ở slide Tổng kết); các từ của ô chữ, từ khoá MAXWELL.",
     "en": "Each group's guess (kept for the Summary slide); the crossword answers and the keyword MAXWELL."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); nêu hai câu hỏi khởi động (slide 5): “Sóng âm có truyền qua chân không không? Vậy cái gì dao động trong sóng điện từ?”; chia lớp 4 đội chơi ô chữ (slide 6, 3 phút).",
      "en": "T introduces the lesson, the objectives, digital skills and AI (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T asks the two warm-up questions (slide 5): “Can sound travel through a vacuum? Then what vibrates in an electromagnetic wave?”; T divides the class into 4 teams for the crossword (slide 6, 3 minutes).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 19: the electromagnetic field and the electromagnetic wave model.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 19: Điện từ trường. Mô hình sóng điện từ."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Can sound travel through a vacuum? Then what vibrates in a light wave?",
        "Âm có truyền qua chân không không? Vậy cái gì dao động trong sóng ánh sáng?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; nhóm thảo luận 1 phút, ghi dự đoán vào giấy; các đội chọn hàng ô chữ, nghe gợi ý tiếng Anh, trả lời trong 15 giây, đánh vần bằng tiếng Anh.",
      "en": "Ss read the vocabulary list and repeat the words after T; groups discuss for 1 minute and write their guess on paper; the teams choose a crossword row, listen to the English clue, answer within 15 seconds and spell the word in English.",
      "noi": [
       [
        "Listen and repeat: electromagnetic wave, vortex electric field, propagate.",
        "Nghe và nhắc lại: electromagnetic wave, vortex electric field, propagate."
       ],
       [
        "Discuss in your group for one minute and write down your guess.",
        "Thảo luận nhóm một phút và ghi lại dự đoán."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm đọc dự đoán; đội trả lời đúng mở hàng, đội đoán được từ khoá MAXWELL được thưởng điểm.",
      "en": "A representative of each group reads the guess; a team that answers correctly opens the row, and the team that finds the keyword MAXWELL gets bonus points.",
      "noi": [
       [
        "Team two, choose a row. Spell the word, please.",
        "Đội hai chọn hàng. Em đánh vần từ đó nhé."
       ],
       [
        "Who is the physicist? Can you guess the keyword?",
        "Nhà vật lí đó là ai? Em đoán được từ khoá không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ánh sáng truyền qua chân không với tốc độ c ≈ 3·10⁸ m/s, không cần môi trường; giữ dự đoán của các nhóm và dẫn vào mục I: thuyết điện từ của Maxwell.",
      "en": "T concludes: light travels through a vacuum at c ≈ 3 × 10⁸ m/s and needs no medium; T keeps the groups' guesses and leads into Part I: Maxwell's electromagnetic theory.",
      "noi": [
       [
        "Light can propagate in free space. Let's find out what vibrates in it.",
        "Ánh sáng lan truyền được trong chân không. Cùng tìm hiểu cái gì dao động trong đó."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Nêu mối liên hệ giữa điện trường biến thiên và từ trường biến thiên (20 phút)",
     "en": "Activity 2.1. Changing electric and magnetic fields (20 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Hiểu mối quan hệ khăng khít giữa điện trường biến thiên và từ trường biến thiên (thuyết điện từ Maxwell); so sánh điện trường tĩnh và điện trường xoáy; nêu được khái niệm điện từ trường. Tìm và đánh giá một mô phỏng sóng điện từ, phân tích quan hệ E⃗ – B⃗ (1.2.NC1b); dùng mô phỏng để trực quan hoá E⃗, B⃗ lan truyền (NLc).",
     "en": "Understand the close link between changing electric and magnetic fields (Maxwell); compare electrostatic and induced electric fields; state what an electromagnetic field is. Find and judge an electromagnetic wave simulation and analyse how E⃗ and B⃗ are linked (1.2.NC1b); use it to see E⃗ and B⃗ travel (NLc)."
    },
    "noiDung": {
     "vi": "Thí nghiệm Hình 19.1 và điện trường xoáy; Hoạt động SGK tr.82 (bảng so sánh); tụ điện, dòng điện dịch (Hình 19.3); điện từ trường, Câu hỏi SGK tr.83; ví dụ tia lửa điện. Ba bước: tìm nguồn tin cậy – quan sát E⃗, B⃗ – điền bảng đánh giá (vuông góc? đồng pha? điểm nào khác thực tế?).",
     "en": "Figure 19.1 and the induced electric field; Activity p.82 (comparison table); the capacitor and displacement current (Figure 19.3); the electromagnetic field, Question p.83; the spark example. Three steps: find a reliable source – watch E⃗ and B⃗ – fill in the checklist (perpendicular? in phase? how is it unlike reality?)."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1 (bảng so sánh: nguồn gốc, đường sức), Phiếu học tập 2; đáp án câu hỏi nhanh slide 8 (điện tích đứng yên) và slide 9 (tia lửa điện). Bảng đánh giá của từng cặp, ghi rõ nguồn mô phỏng và ít nhất một điểm mô phỏng khác thực tế.",
     "en": "Worksheet 1 (source, field lines), Worksheet 2; answers to the quick questions on slide 8 (a charge at rest) and slide 9 (a spark). Each pair's checklist with the source and at least one way the simulation differs from reality."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm lại (hoặc nhắc) thí nghiệm nam châm rơi qua ống dây (slide 7), hỏi “cái gì đẩy các electron chuyển động?”; giao cặp hoàn thành bảng so sánh (Hoạt động tr.82, 4 phút); chiếu hình tụ điện (slide 8) và giao nhóm làm Phiếu học tập 2 (slide 9). GV nêu nhiệm vụ 3 bước (slide 10, 8 phút), phát phiếu đánh giá; lớp không có mạng thì dùng hình slide 12 và hai cây thước.",
      "en": "T repeats (or recalls) the experiment with a magnet falling through a coil (slide 7) and asks “What pushes the electrons?”; T asks pairs to complete the comparison table (Activity p.82, 4 minutes); T shows the capacitor picture (slide 8) and asks groups to do Worksheet 2 (slide 9). T explains the 3-step task (slide 10, 8 minutes) and hands out the checklist; classes without Internet use the picture on slide 12 and two rulers.",
      "noi": [
       [
        "Watch the galvanometer. What pushes the electrons in the coil?",
        "Quan sát điện kế. Cái gì đẩy các electron trong ống dây?"
       ],
       [
        "Work in pairs. Compare the electrostatic field and the vortex electric field.",
        "Làm việc theo cặp. So sánh điện trường tĩnh và điện trường xoáy."
       ],
       [
        "Find a reliable simulation of an electromagnetic wave. Write down the source.",
        "Tìm một mô phỏng sóng điện từ đáng tin cậy. Ghi lại nguồn."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát kim điện kế, thảo luận cặp điền bảng; quan sát hình b mô tả đường sức từ quanh vùng điện trường biến thiên; nhóm 4 trả lời câu hỏi tr.83. Cặp học sinh: một bạn tìm, điều khiển mô phỏng; một bạn ghi phiếu. GV đi quanh lớp, nhắc ghi nguồn và kiểm chứng bằng kiến thức đã học.",
      "en": "Ss watch the galvanometer needle and discuss in pairs to fill in the table; they look at figure b and describe the magnetic field lines around the changing electric field; groups of four answer the question on p.83. In pairs, one S finds and controls the simulation and the other fills in the checklist. T walks around, reminding Ss to note the source and check it against what they have learnt.",
      "noi": [
       [
        "Are the field lines open or closed?",
        "Đường sức hở hay khép kín?"
       ],
       [
        "Are E and B perpendicular? Are they in phase?",
        "E và B có vuông góc không? Có đồng pha không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp đọc từng dòng bảng so sánh; lớp chọn đáp án câu hỏi nhanh slide 8, 9 bằng ngón tay; một nhóm trình bày Phiếu 2. Hai cặp báo cáo nhanh phiếu đánh giá; lớp bổ sung các điểm “khác thực tế” (tốc độ bị làm chậm, mũi tên chỉ là kí hiệu).",
      "en": "A representative of each pair reads one row of the comparison table; the class shows the answers to the quick questions on slides 8 and 9 with their fingers; one group presents Worksheet 2. Two pairs quickly report their checklists; the class adds ways the simulation differs from reality (the wave is slowed down, the arrows are only symbols).",
      "noi": [
       [
        "Show me your answer with your fingers: one, two, three or four.",
        "Giơ ngón tay chọn đáp án: một, hai, ba hay bốn."
       ],
       [
        "Use the frame: “A changing magnetic field induces …”.",
        "Dùng mẫu câu: “Từ trường biến thiên sinh ra …”."
       ],
       [
        "How is the simulation different from reality?",
        "Mô phỏng khác thực tế ở điểm nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt hai kết luận của Maxwell: từ trường biến thiên sinh ra điện trường xoáy (đường sức khép kín); điện trường biến thiên sinh ra từ trường; hai trường cùng tồn tại, chuyển hoá lẫn nhau thành điện từ trường. Học sinh ghi phần Ghi nhớ. GV nhận xét: mô phỏng là mô hình, phải đối chiếu với định luật vật lí; mô phỏng tính theo phương trình Maxwell, không phải AI. Hết tiết 1; phần còn dở làm ở nhà.",
      "en": "T finalises Maxwell's two conclusions: a changing magnetic field induces a vortex electric field (closed field lines); a changing electric field generates a magnetic field; the two fields exist together, turn into each other and form the electromagnetic field. Ss copy the Remember box. T comments: a simulation is a model and must be checked against the laws of physics; this simulation is calculated from Maxwell's equations, not by AI. End of period 1; unfinished work is done at home.",
      "noi": [
       [
        "A changing magnetic field induces a vortex electric field, and a changing electric field generates a magnetic field.",
        "Từ trường biến thiên sinh ra điện trường xoáy, điện trường biến thiên sinh ra từ trường."
       ],
       [
        "A simulation is only a model. Always check it with physics.",
        "Mô phỏng chỉ là mô hình. Luôn kiểm chứng bằng vật lí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Mô tả sự tạo thành và lan truyền của sóng điện từ (24 phút)",
     "en": "Activity 2.2. How electromagnetic waves form and travel (24 min)"
    },
    "slide": [
     11,
     13
    ],
    "tiet": 1,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Mô tả được mô hình sóng điện từ: sóng điện từ là điện từ trường lan truyền; E⃗ ⊥ B⃗ ⊥ phương truyền (sóng ngang), E và B đồng pha, truyền được trong chân không với tốc độ c; λ = cT = c/f.",
     "en": "Describe the electromagnetic wave model: a travelling electromagnetic field; E⃗ ⊥ B⃗ ⊥ direction of travel (transverse); E and B in phase; travels in a vacuum at c; λ = cT = c/f."
    },
    "noiDung": {
     "vi": "Chuỗi E₁ → B₁ → E₂ → … (Hình 19.5); Hoạt động SGK tr.84; mô hình Hình 19.6; câu hỏi FM 100 MHz; mô phỏng Walter Fendt và video thí nghiệm Hertz (phần thêm).",
     "en": "The chain E₁ → B₁ → E₂ → … (Figure 19.5); Activity p.84; the model (Figure 19.6); the 100 MHz FM question; the Walter Fendt simulation and the Hertz video (extra)."
    },
    "sanPham": {
     "vi": "Học sinh kể lại chuỗi tạo thành sóng bằng tiếng Anh; trả lời Hoạt động tr.84; đáp án λ = 3 m; dự đoán “E, B đồng pha” được mô phỏng xác nhận.",
     "en": "Students retell the chain in English; answers to Activity p.84; λ = 3 m; the prediction “E and B in phase” checked in the simulation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình chuỗi E – B (slide 11), yêu cầu kể lại cho bạn bằng tiếng Anh; chiếu mô hình (slide 12), giao Hoạt động tr.84 theo cặp; slide 13: yêu cầu dự đoán trước khi mở mô phỏng và video.",
      "en": "T shows the E–B chain (slide 11) and asks Ss to retell it to a partner in English; T shows the model (slide 12) and gives Activity p.84 to pairs; on slide 13, T asks Ss to predict before opening the simulation and the video.",
      "noi": [
       [
        "Retell the chain E one, B one, E two to your partner in English.",
        "Kể lại chuỗi E một, B một, E hai cho bạn bằng tiếng Anh."
       ],
       [
        "Use the model to show that the wave is transverse.",
        "Dựa vào mô hình, chứng tỏ sóng là sóng ngang."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chơi “dây chuyền” (giơ tay đứng – dang tay ngang); dùng quy tắc bàn tay phải; tính λ = c/f; ghi dự đoán, quan sát mô phỏng (chế độ chậm) và vòng thu trong video.",
      "en": "Ss play the “chain” game (arms up, then arms out); they use the right-hand rule, calculate λ = c/f, write a prediction and watch the simulation (slow mode) and the receiving loop in the video.",
      "noi": [
       [
        "Fingers along E, bend them to B. Your thumb shows the direction of propagation.",
        "Các ngón theo E, khum về phía B. Ngón cái chỉ phương truyền sóng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời: sóng truyền theo phương ngang; E, B ⊥ phương truyền nên là sóng ngang; lớp chọn đáp án 3 m; so sánh dự đoán với mô phỏng.",
      "en": "Ss answer: the wave travels horizontally; E and B are perpendicular to the direction of propagation, so it is a transverse wave; the class chooses 3 m; Ss compare their predictions with the simulation.",
      "noi": [
       [
        "Why is an electromagnetic wave a transverse wave?",
        "Vì sao sóng điện từ là sóng ngang?"
       ],
       [
        "What is the wavelength? Give the unit.",
        "Bước sóng bằng bao nhiêu? Nêu đơn vị."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các đặc điểm của sóng điện từ (Ghi nhớ slide 11, 12): sóng ngang, đồng pha, truyền trong chân không với c ≈ 3·10⁸ m/s, λ = cT = c/f, mang năng lượng, tuân theo phản xạ, khúc xạ, giao thoa, nhiễu xạ. Thiếu giờ thì bỏ slide 13 (phần thêm).",
      "en": "T finalises the properties of electromagnetic waves (Remember boxes, slides 11 and 12): transverse, in phase, propagate in a vacuum at c ≈ 3 × 10⁸ m/s, λ = cT = c/f, carry energy, can be reflected, refracted, show interference and diffraction. If time is short, skip slide 13 (extra).",
      "noi": [
       [
        "An electromagnetic wave is a travelling electromagnetic field. E and B always oscillate in phase.",
        "Sóng điện từ là điện từ trường lan truyền. E và B luôn dao động đồng pha."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Sắp xếp thang sóng điện từ và nêu ứng dụng (12 phút)",
     "en": "Activity 2.3. The electromagnetic spectrum and its uses (12 min)"
    },
    "slide": [
     14,
     15
    ],
    "tiet": 2,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Dùng mô hình giải thích các vùng của thang sóng điện từ chỉ khác tần số (5.2.NC1b); giải thích sơ lược sự phát – thu sóng vô tuyến; nhận biết AI lọc nhiễu, tối ưu anten, điều hướng chùm sóng (mục tiêu AI, NLc, NLd).",
     "en": "Use the model to explain that the spectrum differs only in frequency; explain sending and receiving radio waves; recognise how AI removes noise, designs antennas and steers beams."
    },
    "noiDung": {
     "vi": "Thang 7 vùng sóng điện từ; anten phát – anten thu; AI trong mạng 5G; câu hỏi phản biện câu trả lời sai của chatbot về sóng 5G.",
     "en": "The 7 parts of the spectrum; transmitting and receiving antennas; AI in 5G; judging a chatbot's wrong answer about 5G waves."
    },
    "sanPham": {
     "vi": "Thứ tự 7 vùng theo tần số tăng; sơ đồ khối máy phát → sóng → máy thu; nhận xét “chatbot sai: sóng 5G là sóng điện từ”.",
     "en": "The 7 parts in order of frequency; a block diagram transmitter → wave → receiver; the comment “the chatbot is wrong: 5G waves are electromagnetic”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cá nhân xếp 7 vùng theo tần số tăng (slide 14, 5 phút); giao cặp vẽ sơ đồ khối và trả lời câu hỏi về chatbot (slide 15, 6 phút).",
      "en": "T asks Ss to put the 7 parts of the spectrum in order of increasing frequency individually (slide 14, 5 minutes); pairs draw a block diagram and answer the chatbot question (slide 15, 6 minutes).",
      "noi": [
       [
        "Put the seven parts in order of increasing frequency.",
        "Xếp bảy vùng theo thứ tự tần số tăng dần."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh xếp thứ tự, vẽ sơ đồ khối vào vở; thảo luận câu trả lời của chatbot, đối chiếu với kiến thức vừa học.",
      "en": "Ss put the parts in order and draw the block diagram in their notebooks; they discuss the chatbot's answer and check it against what they have just learnt.",
      "noi": [
       [
        "Is the chatbot right? Check it with what you know.",
        "Chatbot có đúng không? Kiểm tra bằng kiến thức của em."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh đọc thứ tự bằng tiếng Anh; một cặp trình bày sơ đồ khối; lớp chọn đáp án câu hỏi chatbot.",
      "en": "One S reads the order in English; one pair presents the block diagram; the class chooses the answer to the chatbot question.",
      "noi": [
       [
        "Read the order in English, please.",
        "Em đọc thứ tự bằng tiếng Anh nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mọi vùng là sóng điện từ, cùng tốc độ c trong chân không, chỉ khác tần số; AI hỗ trợ xử lí tín hiệu nhưng câu trả lời của AI phải được kiểm chứng.",
      "en": "T concludes: every part is an electromagnetic wave with the same speed c in free space; only the frequency differs; AI helps to process signals, but AI answers must be checked.",
      "noi": [
       [
        "All of them travel at the same speed c in free space. Only the frequency is different.",
        "Tất cả truyền cùng tốc độ c trong chân không. Chỉ khác tần số."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (18 phút)",
     "en": "Activity 3. Practice (18 min)"
    },
    "slide": [
     16,
     17
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng kiến thức làm bài tập trắc nghiệm, tính λ, f; xác định hướng E⃗, B⃗, phương truyền.",
     "en": "Solve multiple-choice problems, find λ and f, and find the directions of E⃗, B⃗ and travel."
    },
    "noiDung": {
     "vi": "4 câu trắc nghiệm (pha E – B, so sánh sóng cơ, điện từ trường, f = c/λ); trò chơi hộp quà 6 hộp.",
     "en": "4 multiple-choice questions; the 6-box mystery game."
    },
    "sanPham": {
     "vi": "Đáp án: B, B, B, C (75 MHz); lời giải các hộp quà (Tây → Đông; B⃗ hướng xuống; 0,33 m).",
     "en": "Answers: B, B, B, C (75 MHz); box answers (west to east; B⃗ downwards; 0.33 m)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu 4 câu trắc nghiệm (slide 16, 5 phút), sau đó tổ chức trò hộp quà theo 4 đội (slide 17, 5 phút).",
      "en": "T shows 4 multiple-choice questions (slide 16, 5 minutes), then runs the mystery-box game with 4 teams (slide 17, 5 minutes).",
      "noi": [
       [
        "Work on your own. Choose A, B, C or D.",
        "Làm cá nhân. Chọn A, B, C hoặc D."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân, giơ ngón tay chọn đáp án; các đội chọn hộp, thảo luận 15 giây, dùng quy tắc bàn tay phải.",
      "en": "Ss work individually and show their answers with their fingers; the teams choose a box, discuss for 15 seconds and use the right-hand rule.",
      "noi": [
       [
        "You have fifteen seconds. Discuss with your team.",
        "Các em có mười lăm giây. Thảo luận với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích đáp án bằng tiếng Anh ngắn; đội trả lời tiếng Anh được 2 điểm.",
      "en": "Ss explain their answers in short English sentences; a team answering in English gets 2 points.",
      "noi": [
       [
        "Why do you choose B? Explain in English.",
        "Vì sao em chọn B? Giải thích bằng tiếng Anh."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: nhầm “vuông pha” với “đồng pha”, quên đổi MHz → Hz, dùng sai thứ tự E⃗ → B⃗ trong quy tắc bàn tay phải.",
      "en": "T corrects common mistakes: confusing “out of phase” with “in phase”, forgetting to convert MHz to Hz, and using the wrong order E → B in the right-hand rule.",
      "noi": [
       [
        "Remember to convert megahertz into hertz first.",
        "Nhớ đổi megahertz ra hertz trước."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (5 phút)",
     "en": "Activity 4. Application (5 min)"
    },
    "slide": [
     18,
     22
    ],
    "tiet": 2,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Giải thích một vấn đề thực tế của thông tin liên lạc vô tuyến bằng tính chất của sóng điện từ (hấp thụ, phản xạ, giao thoa). Hệ thống kiến thức; trả lời câu hỏi khởi động; giao sản phẩm số (3.1.NC1a).",
     "en": "Explain a real radio-communication problem with wave properties (absorption, reflection, interference). Sum up; answer the warm-up question; give the digital task (3.1.NC1a)."
    },
    "noiDung": {
     "vi": "Bốn nguyên nhân và các giải pháp (trạm phát nhỏ, bộ khuếch đại, Wi-Fi, anten thông minh có AI). Trò chơi đúng/sai 6 câu; phần Ghi nhớ; quay lại dự đoán khởi động; nhiệm vụ về nhà (sơ đồ số, mở rộng mã hoá tín hiệu, ôn chương III).",
     "en": "Four reasons and solutions (small base stations, boosters, Wi-Fi, smart antennas with AI). A 6-statement true/false game; the Remember box; back to the warm-up guess; homework (digital diagram, signal coding, review Chapter III)."
    },
    "sanPham": {
     "vi": "Câu trả lời của học sinh; ghi chú số vạch sóng ở các vị trí trong trường (làm ở nhà). Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà; sơ đồ số nộp buổi sau.",
     "en": "Students' answers; notes on signal bars around the school (homework). Game results; homework written down; digital diagrams handed in next lesson."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Trong thang máy, toà nhà cao tầng điện thoại còn mấy vạch sóng? Vì sao?” (slide 18, 3 phút). GV tổ chức trò đúng/sai, đồng thời kiểm tra nhanh từ vựng (slide 19, 3 phút), chiếu tổng kết (slide 20), giao nhiệm vụ về nhà (slide 21).",
      "en": "T asks “How many signal bars does your phone show in a lift or a tall building? Why?” (slide 18, 3 minutes). T runs the true-or-false game, which is also a quick vocabulary check (slide 19, 3 minutes), shows the summary (slide 20) and gives homework (slide 21).",
      "noi": [
       [
        "In a lift, how many signal bars does your phone show? Why?",
        "Trong thang máy, điện thoại còn mấy vạch sóng? Vì sao?"
       ],
       [
        "Listen to each statement. Is it true or false? Show me your card.",
        "Nghe từng câu. Đúng hay sai? Giơ thẻ lên."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 1 phút, nêu nguyên nhân bằng thuật ngữ đã học. Học sinh giơ thẻ Đúng/Sai, sửa câu sai bằng tiếng Anh dùng đúng từ khoá; đối chiếu dự đoán khởi động; viết phiếu ra lớp.",
      "en": "Ss discuss in pairs for 1 minute and give reasons using the terms they have learnt. Ss hold up True/False cards and correct the false statements in English using the key words; they compare with their warm-up guesses and write the exit ticket.",
      "noi": [
       [
        "Talk to your partner for one minute.",
        "Trao đổi với bạn bên cạnh trong một phút."
       ],
       [
        "Why is it false? Correct it with the key word “transverse”.",
        "Vì sao sai? Sửa lại bằng từ khoá “transverse”."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh trả lời; lớp bổ sung. Học sinh nói lại câu đúng; nhóm cho biết dự đoán ban đầu đúng/sai; nộp phiếu ra lớp.",
      "en": "Two Ss answer; the class adds more ideas. Ss say the correct statements; each group says whether its first guess was right; Ss hand in the exit ticket.",
      "noi": [
       [
        "Can anyone add another reason?",
        "Có bạn nào bổ sung nguyên nhân khác không?"
       ],
       [
        "Was your group's guess correct?",
        "Dự đoán của nhóm em có đúng không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các nguyên nhân và giải pháp; giao kiểm tra số vạch sóng ở các vị trí trong trường. GV tổng kết: cái “dao động” trong sóng điện từ là điện trường và từ trường; giao bài tập SGK, SBT, sơ đồ số; dặn ôn chương III cho Bài 20; chào lớp (slide 22).",
      "en": "T sums up the reasons and the solutions and asks Ss to check the signal bars at different places around the school. T sums up: what vibrates in an electromagnetic wave is the electric and magnetic fields; T gives the textbook and workbook exercises and the digital diagram, and asks Ss to review Chapter III for Lesson 20; T says goodbye (slide 22).",
      "noi": [
       [
        "Walls and metal absorb and reflect the waves, so the signal is weak.",
        "Tường và kim loại hấp thụ, phản xạ sóng nên tín hiệu yếu."
       ],
       [
        "To sum up, what vibrates in an electromagnetic wave is the electric and magnetic fields.",
        "Tóm lại, cái dao động trong sóng điện từ là điện trường và từ trường."
       ],
       [
        "For homework, draw your digital diagram. See you next time.",
        "Về nhà vẽ sơ đồ số. Hẹn gặp lại."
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
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 24–25 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 24–25 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we learn Lesson 19: the electromagnetic field and the electromagnetic wave model.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 19: Điện từ trường. Mô hình sóng điện từ."
    ],
    [
     "Your phone, your Wi-Fi and the light from the Sun all use electromagnetic waves.",
     "Điện thoại, Wi-Fi và ánh sáng Mặt Trời đều là sóng điện từ."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 82, please.",
     "Các em mở sách trang 82."
    ]
   ],
   "tu": [
    [
     "electromagnetic field",
     "/ɪˌlektrəʊmæɡˈnetɪk fiːld/",
     "điện từ trường"
    ],
    [
     "electromagnetic wave",
     "/ɪˌlektrəʊmæɡˈnetɪk weɪv/",
     "sóng điện từ"
    ],
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 24–25, lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Liên hệ giữa điện trường biến thiên và từ trường biến thiên, hoạt động năng lực số (slide 4–10; slide 4 là bảng từ vựng). Tiết 2: II. Mô hình sóng điện từ, thang sóng, thông tin vô tuyến – AI, thí nghiệm (slide 13, phần thêm), luyện tập, vận dụng, củng cố (slide 11–22). Bài gộp hai bộ PowerPoint: KGV (hoạt động SGK, luyện tập, vận dụng) và PPTVL 12 (ô chữ thang sóng, thí nghiệm Hình 19.1, 19.3, PHT 2, câu hỏi điện từ trường)."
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
       "vi": "**Kiến thức:** Mô tả được mô hình sóng điện từ và dùng mô hình này giải thích sự tạo thành, lan truyền của các sóng điện từ trong thang sóng điện từ.",
       "en": "**Knowledge:** Describe the electromagnetic wave model and use it to explain how the waves of the electromagnetic spectrum are produced and travel."
      },
      {
       "vi": "**Kiến thức:** Hiểu mối quan hệ khăng khít giữa điện trường biến thiên và từ trường biến thiên (thuyết điện từ Maxwell).",
       "en": "**Knowledge:** Understand the close link between a changing electric field and a changing magnetic field (Maxwell's electromagnetic theory)."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức làm bài tập và giải thích một số vấn đề thực tế về truyền thông tin liên lạc vô tuyến.",
       "en": "**Skills:** Use this knowledge to solve problems and explain some real issues in radio communication."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chịu khó tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực, cẩn thận trong ghi chép.",
       "en": "**Attitudes:** Study hard and look for information; be responsible in group work; take notes honestly and carefully."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Liên hệ giữa điện trường biến thiên và từ trường biến thiên · II. Mô hình sóng điện từ",
      "en": "Outline: I. The link between changing electric and magnetic fields · II. The electromagnetic wave model"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "A changing magnetic field makes an electric field, and a changing electric field makes a magnetic field. Together they make a wave.",
     "Từ trường biến thiên sinh ra điện trường, điện trường biến thiên sinh ra từ trường. Cùng nhau chúng tạo thành sóng."
    ]
   ],
   "hoiGV": [
    [
     "Name one thing in this room that sends or receives electromagnetic waves.",
     "Kể tên một vật trong phòng này phát hoặc thu sóng điện từ.",
     "A phone, a Wi-Fi router, a TV remote, a lamp (điện thoại, bộ phát Wi-Fi, điều khiển TV, bóng đèn)."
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
     "electromagnetic spectrum",
     "/ɪˌlektrəʊmæɡˈnetɪk ˈspektrəm/",
     "thang sóng điện từ"
    ],
    [
     "radio communication",
     "/ˈreɪdiəʊ kəˌmjuːnɪˈkeɪʃn/",
     "thông tin liên lạc vô tuyến"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I, chỉ rút gọn câu chữ."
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
      "vi": "Mục tiêu AI: nhận biết khả năng của AI trong xử lí tín hiệu số, lọc nhiễu và tối ưu sự lan truyền sóng điện từ trong mạng viễn thông thế hệ mới.",
      "en": "AI goal: recognise how AI can process digital signals, remove noise and improve how electromagnetic waves are used in new telecom networks."
     }
    }
   ],
   "giang": [
    [
     "We will use simulations to see fields we cannot see with our eyes.",
     "Ta sẽ dùng mô phỏng để thấy các trường mà mắt không nhìn thấy."
    ],
    [
     "We will also learn how AI helps mobile networks send signals with less noise.",
     "Ta cũng tìm hiểu AI giúp mạng di động truyền tín hiệu ít nhiễu hơn thế nào."
    ]
   ],
   "tu": [
    [
     "antenna",
     "/ænˈtenə/",
     "anten, ăng-ten"
    ],
    [
     "noise",
     "/nɔɪz/",
     "nhiễu"
    ],
    [
     "signal",
     "/ˈsɪɡnəl/",
     "tín hiệu"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 10 (mô phỏng 3D, 1.2.NC1b), slide 13 (mô phỏng sóng điện từ), slide 14–15 (thang sóng, thông tin vô tuyến, AI) và nhiệm vụ về nhà (slide 21, 3.1.NC1a)."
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
        "electromagnetic wave",
        "sóng điện từ",
        "All electromagnetic waves are transverse waves that travel with the same speed c in free space."
       ],
       [
        "changing magnetic field",
        "từ trường biến thiên",
        "A magnetic field that changes over time induces a vortex electric field in the surrounding space."
       ],
       [
        "changing electric field",
        "điện trường biến thiên",
        "Maxwell concluded that a changing electric field generates a magnetic field."
       ],
       [
        "vortex electric field",
        "điện trường xoáy",
        "A vortex electric field has closed, continuous field lines, unlike a static electric field."
       ],
       [
        "transverse wave",
        "sóng ngang",
        "An electromagnetic wave is a transverse wave because its fields oscillate perpendicular to the direction of propagation."
       ],
       [
        "propagate",
        "lan truyền",
        "Electromagnetic waves can propagate through a vacuum, carrying energy across vast distances."
       ],
       [
        "in phase",
        "đồng pha",
        "At any point in space, the electric and magnetic field vectors of the wave always oscillate in phase."
       ],
       [
        "direction of propagation",
        "phương truyền sóng",
        "Both the electric and magnetic field vectors are perpendicular to the direction of propagation."
       ],
       [
        "free space (vacuum)",
        "chân không",
        "In free space, electromagnetic waves from all regions of the spectrum travel at the same speed c."
       ],
       [
        "wavelength",
        "bước sóng",
        "The wavelength of the radiation can be calculated if the frequency and the wave speed are known."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Từ trường biến thiên sinh ra điện trường xoáy; điện trường biến thiên sinh ra từ trường.”",
       "en": "Useful language: “A changing magnetic field induces a vortex electric field, and a changing electric field generates a magnetic field.”"
      },
      {
       "vi": "Mẫu câu: “Sóng điện từ là sóng ngang vì E⃗ và B⃗ vuông góc với phương truyền sóng.”",
       "en": "Useful language: “An electromagnetic wave is a transverse wave because E and B are perpendicular to the direction of propagation.”"
      },
      {
       "vi": "Mẫu câu: “Bước sóng bằng tốc độ ánh sáng chia cho tần số: λ = c/f = … mét.”",
       "en": "Useful language: “The wavelength equals the speed of light divided by the frequency: lambda equals c over f, which is … metres.”"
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
     "Listen and repeat: electromagnetic wave, vortex electric field, propagate, propagation.",
     "Nghe và nhắc lại: electromagnetic wave, vortex electric field, propagate, propagation."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “đồng pha”?",
     "Từ nào có nghĩa là “đồng pha”?",
     "In phase."
    ],
    [
     "Can an electromagnetic wave propagate in free space?",
     "Sóng điện từ có lan truyền được trong chân không không?",
     "Yes, it can (có, truyền được trong chân không)."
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
     "electromagnetic",
     "/ɪˌlektrəʊmæɡˈnetɪk/",
     "điện từ"
    ],
    [
     "vortex",
     "/ˈvɔːteks/",
     "xoáy"
    ],
    [
     "propagate",
     "/ˈprɒpəɡeɪt/",
     "lan truyền"
    ],
    [
     "propagation",
     "/ˌprɒpəˈɡeɪʃn/",
     "sự lan truyền"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (electromagnetic, vortex, propagate /ˈprɒpəɡeɪt/); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi Đúng hay sai (slide 19: vortex electric field, transverse wave, free space, in phase) và phiếu ra lớp. Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.19 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: tài liệu dùng “vortex electric field” và “direction of propagation”; các slide của bài dùng “induced electric field” và “direction of travel” – cả hai cách đều đúng, nói cho học sinh biết là cùng nghĩa."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Từ trường biến thiên sinh ra gì khi không có vòng dây?",
    "en": "Period 1 · Activity 1. Warm-up: what does a changing magnetic field produce without a loop of wire?"
   },
   "tieu": {
    "vi": "Sóng điện từ được tạo thành và lan truyền như thế nào?",
    "en": "How are electromagnetic waves produced, and how do they travel?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thang sóng điện từ gồm nhiều vùng: sóng vô tuyến, hồng ngoại, ánh sáng nhìn thấy, tử ngoại… Ánh sáng Mặt Trời đi qua khoảng không vũ trụ gần như chân không để đến Trái Đất.",
      "en": "The electromagnetic spectrum has many parts: radio waves, infrared, visible light, ultraviolet… Sunlight crosses almost empty space to reach the Earth."
     }
    },
    {
     "ds": [
      {
       "vi": "Sóng âm (sóng cơ) có truyền qua chân không được không?",
       "en": "Can sound (a mechanical wave) travel through a vacuum?"
      },
      {
       "vi": "Vậy cái gì “dao động” trong sóng điện từ? Nó được tạo ra như thế nào?",
       "en": "So what “vibrates” in an electromagnetic wave? How is it produced?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Ghi dự đoán của nhóm em. Cuối bài ta sẽ trả lời bằng **mô hình sóng điện từ**.",
      "en": "Write your group's guess. At the end we will answer with the **electromagnetic wave model**."
     }
    }
   ],
   "giang": [
    [
     "Sound cannot travel through empty space, but light can. Why?",
     "Âm không truyền qua khoảng chân không, nhưng ánh sáng thì có. Vì sao?"
    ],
    [
     "In a light wave, no particles of a medium vibrate. Then what vibrates?",
     "Trong sóng ánh sáng không có phần tử môi trường nào dao động. Vậy cái gì dao động?"
    ]
   ],
   "hoiGV": [
    [
     "What is the speed of light in a vacuum?",
     "Tốc độ ánh sáng trong chân không là bao nhiêu?",
     "About 3 × 10⁸ m/s."
    ],
    [
     "Can astronauts talk to each other on the Moon without radios?",
     "Phi hành gia trên Mặt Trăng có nói chuyện được với nhau mà không cần bộ đàm không?",
     "No, there is no air; they need radios (không, cần sóng vô tuyến)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm trong một phút."
    ]
   ],
   "tu": [
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ],
    [
     "mechanical wave",
     "/məˈkænɪkl weɪv/",
     "sóng cơ"
    ],
    [
     "medium",
     "/ˈmiːdiəm/",
     "môi trường (truyền sóng)"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide khởi động (“Sóng điện từ được tạo thành và lan truyền như thế nào?” – trả lời: điện từ trường lan truyền trong không gian, tốc độ 3·10⁸ m/s). Giữ dự đoán của các nhóm để quay lại ở slide Tổng kết. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút); để bù, slide 3 giảm 2 → 1 phút, slide này 5 → 4 phút (thảo luận nhóm 1 phút, nghe 2 nhóm), ô chữ (slide 6) 5 → 3 phút (mở 4–5 hàng rồi cho đoán từ khoá) – tiết 1 vẫn 44 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Từ trường biến thiên sinh ra gì khi không có vòng dây?",
    "en": "Period 1 · Activity 1. Warm-up: what does a changing magnetic field produce without a loop of wire?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ thang sóng điện từ",
    "en": "Warm-up game: The electromagnetic spectrum crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "MAXWELL",
      "hang": [
       {
        "dap": "MICROWAVE",
        "vt": 0,
        "goiY": {
         "vi": "Sóng vô tuyến rất ngắn dùng để hâm nóng thức ăn trong lò và trong Wi-Fi (9 chữ cái).",
         "en": "Very short radio waves that heat food in an oven and carry Wi-Fi (9 letters)."
        }
       },
       {
        "dap": "RADIO",
        "vt": 1,
        "goiY": {
         "vi": "Sóng có bước sóng từ vài mét đến hàng kilômét, dùng cho phát thanh: … waves.",
         "en": "Waves with wavelengths from metres to kilometres, used for broadcasting: … waves."
        }
       },
       {
        "dap": "XRAY",
        "vt": 0,
        "goiY": {
         "vi": "Tia dùng chụp ảnh xương trong bệnh viện (viết liền, 4 chữ cái).",
         "en": "The rays used to take pictures of bones in hospitals (4 letters, no hyphen)."
        }
       },
       {
        "dap": "WAVELENGTH",
        "vt": 0,
        "goiY": {
         "vi": "Bước sóng λ (tiếng Anh).",
         "en": "λ is called the …"
        }
       },
       {
        "dap": "INFRARED",
        "vt": 6,
        "goiY": {
         "vi": "Bức xạ có bước sóng từ khoảng 0,76 μm đến vài mm, điều khiển TV dùng loại này.",
         "en": "Radiation with wavelengths from about 0.76 μm to a few mm; TV remotes use it."
        }
       },
       {
        "dap": "VISIBLE",
        "vt": 5,
        "goiY": {
         "vi": "Ánh sáng mắt người nhìn thấy được: … light (khoảng 380–760 nm).",
         "en": "… light: the light our eyes can see (about 380–760 nm)."
        }
       },
       {
        "dap": "ULTRAVIOLET",
        "vt": 1,
        "goiY": {
         "vi": "Tia có bước sóng ngắn hơn ánh sáng tím, gây cháy nắng.",
         "en": "Rays with wavelengths shorter than violet light; they cause sunburn."
        }
       }
      ],
      "loiKet": {
       "vi": "MAXWELL – nhà vật lí xây dựng thuyết điện từ và tiên đoán sóng điện từ. Hôm nay ta học thuyết của ông!",
       "en": "MAXWELL – the physicist who built the electromagnetic theory and predicted electromagnetic waves. Today we learn his ideas!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword about the electromagnetic spectrum.",
     "Chơi ô chữ về thang sóng điện từ nhé."
    ],
    [
     "The keyword is the name of a great physicist.",
     "Từ khoá là tên một nhà vật lí vĩ đại."
    ]
   ],
   "hoiGV": [
    [
     "Who is the physicist?",
     "Nhà vật lí đó là ai?",
     "James Clerk Maxwell."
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
     "infrared",
     "/ˌɪnfrəˈred/",
     "hồng ngoại"
    ],
    [
     "ultraviolet",
     "/ˌʌltrəˈvaɪələt/",
     "tử ngoại"
    ],
    [
     "visible light",
     "/ˈvɪzəbl laɪt/",
     "ánh sáng nhìn thấy"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, trò chơi ô chữ thang sóng (tia tử ngoại, ánh sáng nhìn thấy, tia hồng ngoại, sóng vô tuyến) – mở rộng thành 7 hàng tiếng Anh, từ khoá MAXWELL. Ôn kiến thức Vật lí 11 (sóng điện từ, thang sóng điện từ). Chỉ còn 3 phút: mở 4–5 hàng, đội nào đoán được MAXWELL trước thì thắng, các hàng còn lại GV mở nhanh."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu mối liên hệ giữa điện trường biến thiên và từ trường biến thiên",
    "en": "Period 1 · Activity 2.1. Changing electric and magnetic fields"
   },
   "tieu": {
    "vi": "I.1. Từ trường biến thiên và điện trường xoáy",
    "en": "I.1. A changing magnetic field and the induced electric field"
   },
   "khoi": [
    {
     "p": {
      "vi": "Thí nghiệm (Hình 19.1): thả nam châm rơi qua ống dây kín → từ thông qua ống dây biến thiên → có **dòng điện cảm ứng**. Dòng điện chứng tỏ trong dây có một **điện trường**, đường sức là **đường cong kín** → gọi là **điện trường xoáy**.",
      "en": "Experiment (Figure 19.1): drop a magnet through a closed coil → the flux changes → an **induced current** flows. The current shows there is an **electric field** in the wire, with **closed** field lines → an **induced electric field**."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Maxwell: Nơi nào có **từ trường biến thiên** theo thời gian thì nơi đó xuất hiện một **điện trường xoáy** (dù có dây dẫn hay không).",
       "en": "Maxwell: Wherever there is a **changing magnetic field**, an **induced electric field** with closed lines appears (with or without a wire)."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Hoạt động (SGK tr.82)",
        "en": "Activity (p.82)"
       },
       {
        "vi": "Điện trường tĩnh",
        "en": "Electrostatic field"
       },
       {
        "vi": "Điện trường xoáy",
        "en": "Induced electric field"
       }
      ],
      "hang": [
       [
        {
         "vi": "Giống nhau",
         "en": "Same"
        },
        {
         "vi": "Tác dụng lực lên điện tích đặt trong nó",
         "en": "Exerts a force on charges in it"
        },
        {
         "vi": "Tác dụng lực lên điện tích đặt trong nó",
         "en": "Exerts a force on charges in it"
        }
       ],
       [
        {
         "vi": "Nguồn gốc",
         "en": "Source"
        },
        {
         "vi": "Điện tích đứng yên",
         "en": "Charges at rest"
        },
        {
         "vi": "Từ trường biến thiên",
         "en": "A changing magnetic field"
        }
       ],
       [
        {
         "vi": "Đường sức",
         "en": "Field lines"
        },
        {
         "vi": "Không khép kín (đi ra từ điện tích dương, kết thúc ở điện tích âm)",
         "en": "Not closed (start on + charges, end on − charges)"
        },
        {
         "vi": "Khép kín",
         "en": "Closed loops"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "When the magnet falls through the coil, a current flows. Something must push the charges: an electric field.",
     "Khi nam châm rơi qua ống dây, có dòng điện. Phải có thứ đẩy các điện tích: một điện trường."
    ],
    [
     "This electric field has closed field lines. We call it an induced electric field.",
     "Điện trường này có đường sức khép kín. Ta gọi là điện trường xoáy (induced electric field)."
    ],
    [
     "Maxwell said: it appears even without a wire.",
     "Maxwell nói: nó xuất hiện kể cả khi không có dây dẫn."
    ]
   ],
   "hoiGV": [
    [
     "Where do the field lines of an electrostatic field start and end?",
     "Đường sức của điện trường tĩnh bắt đầu và kết thúc ở đâu?",
     "They start on positive charges and end on negative charges (đi ra từ điện tích dương, kết thúc ở điện tích âm)."
    ],
    [
     "Is there an electric field if we remove the coil?",
     "Nếu bỏ ống dây đi thì còn điện trường không?",
     "Yes – the changing magnetic field still makes it (vẫn có)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and complete the comparison table.",
     "Làm theo cặp, hoàn thành bảng so sánh."
    ]
   ],
   "tu": [
    [
     "induced electric field",
     "/ɪnˈdjuːst ɪˈlektrɪk fiːld/",
     "điện trường xoáy (cảm ứng)"
    ],
    [
     "electrostatic field",
     "/ɪˌlektrəʊˈstætɪk fiːld/",
     "điện trường tĩnh"
    ],
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức"
    ],
    [
     "closed loop",
     "/kləʊzd luːp/",
     "đường khép kín"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint PPTVL 12 (thí nghiệm Hình 19.1, câu hỏi 1–2) và KGV (Hoạt động SGK tr.82, phần Kết luận 1). Bảng so sánh đã sửa ý sai của bản KGV (“điện trường xoáy sinh ra từ điện tích chuyển động”). Có thể làm lại thí nghiệm Bài 16 (nam châm, ống dây, điện kế) thay cho video."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu mối liên hệ giữa điện trường biến thiên và từ trường biến thiên",
    "en": "Period 1 · Activity 2.1. Changing electric and magnetic fields"
   },
   "tieu": {
    "vi": "I.2. Điện trường biến thiên và từ trường",
    "en": "I.2. A changing electric field and the magnetic field"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai19/dien-tu-truong.svg",
        "w": 900,
        "h": 420,
        "alt": "a) Từ trường B hướng lên đang tăng, xung quanh có đường sức điện trường xoáy khép kín. b) Tụ điện đang tích điện, điện trường giữa hai bản đang tăng, xung quanh có đường sức từ khép kín",
        "chu": {
         "vi": "Hai chiều của mối liên hệ (theo Hình 19.3, 19.4).",
         "en": "The link works both ways (after Figures 19.3 and 19.4)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Tụ điện đang **tích điện hoặc phóng điện**: điện tích trên các bản thay đổi → giữa hai bản có **điện trường biến thiên**.",
          "en": "A capacitor is **charging or discharging**: the charge on the plates changes → there is a **changing electric field** between them."
         },
         {
          "vi": "Điện trường biến thiên tương đương một dòng điện, gọi là **dòng điện dịch**; nó gây ra **từ trường** có đường sức bao quanh đường sức điện, luôn **khép kín**.",
          "en": "The changing electric field acts like a current, called the **displacement current**; it produces a **magnetic field** whose lines circle the electric field lines and are always **closed**."
         },
         {
          "vi": "Kết luận: **điện trường biến thiên theo thời gian cũng sinh ra từ trường**.",
          "en": "Conclusion: **a changing electric field also produces a magnetic field**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào **không** sinh ra từ trường?",
       "en": "Which case does **not** produce a magnetic field?"
      },
      "chon": [
       {
        "vi": "Điện trường giữa hai bản tụ đang tích điện.",
        "en": "The field between the plates of a charging capacitor."
       },
       {
        "vi": "Dòng điện không đổi trong dây dẫn.",
        "en": "A steady current in a wire."
       },
       {
        "vi": "Điện trường của một điện tích đứng yên.",
        "en": "The field of a charge at rest."
       },
       {
        "vi": "Điện trường giữa hai bản tụ đang phóng điện.",
        "en": "The field between the plates of a discharging capacitor."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Điện trường của điện tích đứng yên không đổi theo thời gian nên không sinh ra từ trường. Dòng điện (kể cả dòng điện dịch) đều sinh ra từ trường.",
       "en": "The field of a charge at rest does not change with time, so it makes no magnetic field. Currents (including displacement currents) do."
      }
     }
    }
   ],
   "giang": [
    [
     "Now the opposite question: can a changing electric field make a magnetic field?",
     "Câu hỏi ngược lại: điện trường biến thiên có sinh ra từ trường không?"
    ],
    [
     "Yes. Between the plates of a charging capacitor, the electric field is increasing. It acts like a current: the displacement current.",
     "Có. Giữa hai bản tụ đang tích điện, điện trường đang tăng. Nó tương đương một dòng điện: dòng điện dịch."
    ],
    [
     "This displacement current makes a magnetic field with closed lines.",
     "Dòng điện dịch này sinh ra từ trường có đường sức khép kín."
    ]
   ],
   "hoiGV": [
    [
     "No charges cross the gap between the plates. So why is there a magnetic field?",
     "Không có điện tích nào đi qua khe giữa hai bản. Vậy sao lại có từ trường?",
     "The changing electric field (displacement current) makes it (do điện trường biến thiên – dòng điện dịch)."
    ]
   ],
   "lenh": [
    [
     "Look at picture b and describe the field lines.",
     "Quan sát hình b và mô tả các đường sức."
    ]
   ],
   "tu": [
    [
     "capacitor",
     "/kəˈpæsɪtə(r)/",
     "tụ điện"
    ],
    [
     "displacement current",
     "/dɪsˈpleɪsmənt ˈkʌrənt/",
     "dòng điện dịch"
    ],
    [
     "charge / discharge",
     "/tʃɑːdʒ, dɪsˈtʃɑːdʒ/",
     "tích điện / phóng điện"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, mục I.2 (thí nghiệm dòng xoay chiều qua tụ điện, Hình 19.3, dòng điện dịch) và KGV (Kết luận 2). Hình vẽ lại dạng sơ đồ, chiều đường sức chỉ minh hoạ."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu mối liên hệ giữa điện trường biến thiên và từ trường biến thiên",
    "en": "Period 1 · Activity 2.1. Changing electric and magnetic fields"
   },
   "tieu": {
    "vi": "I.3. Điện từ trường",
    "en": "I.3. The electromagnetic field"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Maxwell:** từ trường biến thiên sinh ra điện trường biến thiên trong không gian xung quanh; ngược lại, điện trường biến thiên sinh ra từ trường biến thiên.",
       "en": "**Maxwell:** a changing magnetic field produces a changing electric field in the space around it; a changing electric field produces a changing magnetic field."
      },
      {
       "vi": "Hai trường biến thiên này cùng tồn tại, chuyển hoá lẫn nhau trong một trường thống nhất gọi là **điện từ trường**.",
       "en": "These two changing fields exist together and turn into each other in one single field: the **electromagnetic field**."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.83) – khác nhau cơ bản:** điện trường tĩnh, từ trường của nam châm hay dòng điện không đổi là các trường **riêng rẽ, không đổi**; điện từ trường gồm **cả hai thành phần biến thiên**, gắn bó mật thiết và **lan truyền** trong không gian theo thời gian.",
      "en": "**Question (p.83) – the main difference:** an electrostatic field, or the magnetic field of a magnet or a steady current, is **separate and constant**; an electromagnetic field has **both parts changing**, closely linked, and it **spreads** through space with time."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở đâu xuất hiện điện từ trường?",
       "en": "Where is there an electromagnetic field?"
      },
      "chon": [
       {
        "vi": "Xung quanh một điện tích đứng yên.",
        "en": "Around a charge at rest."
       },
       {
        "vi": "Xung quanh một dòng điện không đổi.",
        "en": "Around a steady current."
       },
       {
        "vi": "Xung quanh một nam châm đứng yên.",
        "en": "Around a magnet at rest."
       },
       {
        "vi": "Xung quanh chỗ có tia lửa điện.",
        "en": "Around an electric spark."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Tia lửa điện là dòng điện biến thiên rất nhanh → điện trường, từ trường biến thiên → điện từ trường (vì thế tia lửa điện gây nhiễu rè rè ở đài).",
       "en": "A spark is a very quickly changing current → changing electric and magnetic fields → an electromagnetic field (this is why sparks cause crackling on a radio)."
      }
     }
    }
   ],
   "giang": [
    [
     "Maxwell joined the two ideas. A changing magnetic field makes an electric field, and the other way round.",
     "Maxwell gộp hai ý lại. Từ trường biến thiên sinh ra điện trường và ngược lại."
    ],
    [
     "The two fields cannot be separated. Together they are the electromagnetic field.",
     "Hai trường không tách rời nhau. Cùng nhau chúng là điện từ trường."
    ],
    [
     "Turn on a radio near a spark: you hear a crackle. The spark makes an electromagnetic field.",
     "Bật đài gần tia lửa điện: nghe tiếng rè. Tia lửa điện tạo ra điện từ trường."
    ]
   ],
   "hoiGV": [
    [
     "Why does a radio crackle when someone switches on a light nearby?",
     "Vì sao đài kêu rè khi có người bật công tắc đèn gần đó?",
     "The small spark in the switch makes an electromagnetic field (tia lửa điện nhỏ ở công tắc sinh ra điện từ trường)."
    ]
   ],
   "lenh": [
    [
     "Complete worksheet two with your group.",
     "Hoàn thành phiếu học tập số 2 theo nhóm."
    ]
   ],
   "tu": [
    [
     "spark",
     "/spɑːk/",
     "tia lửa điện"
    ],
    [
     "crackle",
     "/ˈkrækl/",
     "tiếng rè, lách tách"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12 (PHT số 2, mục I.3, Hình 19.4; câu luyện tập 4 – tia lửa điện) và KGV (Câu hỏi SGK tr.83 và Kết luận 3)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Nêu mối liên hệ giữa điện trường biến thiên và từ trường biến thiên",
    "en": "Period 1 · Activity 2.1. Changing electric and magnetic fields"
   },
   "tieu": {
    "vi": "Hoạt động số: đánh giá dữ liệu từ mô phỏng 3D",
    "en": "Digital task: judge data from a 3D simulation"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 (1.2.NC1b, NLc):** tìm mô phỏng “electromagnetic wave simulation” (ví dụ “Electromagnetic Wave” của Walter Fendt ở slide 13). Ghi rõ nguồn; ưu tiên trang của trường đại học, tổ chức giáo dục.",
       "en": "**Step 1 (1.2.NC1b, NLc):** search for an “electromagnetic wave simulation” (for example Walter Fendt’s “Electromagnetic Wave”, slide 13). Note the source; choose sites of universities or education groups."
      },
      {
       "vi": "**Bước 2:** cho điện tích ở anten phát dao động; quan sát E⃗ lan ra xa; bật hiển thị B⃗ (nếu có).",
       "en": "**Step 2:** make the charge in the transmitting antenna oscillate; watch E⃗ spread out; turn on B⃗ (if the simulation has it)."
      },
      {
       "vi": "**Bước 3 – đánh giá:** điền bảng: E⃗ và B⃗ có vuông góc nhau không? Có vuông góc với phương truyền không? Có cùng đạt cực đại (đồng pha) không? Hình 3D có điểm nào **khác thực tế** (màu, mũi tên, tốc độ bị làm chậm…)?",
       "en": "**Step 3 – judge:** fill in a table: Are E⃗ and B⃗ perpendicular? Are they perpendicular to the direction of travel? Do they reach their maximum together (in phase)? How is the 3D picture **not like reality** (colours, arrows, slowed-down speed…)?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có mạng: dùng hình ở slide 12; hai học sinh dùng hai cây thước giơ vuông góc (E⃗ – đứng, B⃗ – ngang) và bước về phía trước (phương truyền).",
      "en": "No internet? Use the picture on slide 12; two students hold two rulers at right angles (E⃗ vertical, B⃗ horizontal) and walk forward (the direction of travel)."
     }
    }
   ],
   "giang": [
    [
     "A simulation lets us see fields that our eyes cannot see.",
     "Mô phỏng giúp ta thấy các trường mà mắt không thấy được."
    ],
    [
     "But a simulation is a model. Check it against the physics we learnt.",
     "Nhưng mô phỏng chỉ là mô hình. Hãy đối chiếu với kiến thức vật lí đã học."
    ],
    [
     "Write one way the picture is different from reality.",
     "Ghi một điểm hình ảnh khác với thực tế."
    ]
   ],
   "hoiGV": [
    [
     "In the simulation the wave moves slowly. Is that real?",
     "Trong mô phỏng sóng đi chậm. Có đúng thực tế không?",
     "No – real waves travel at 3 × 10⁸ m/s; the simulation slows it down (không, mô phỏng đã làm chậm lại)."
    ],
    [
     "Are the arrows real objects?",
     "Các mũi tên có phải vật thật không?",
     "No, they only show the size and direction of the fields (không, chỉ biểu diễn độ lớn và hướng của trường)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one controls the simulation, one fills in the table.",
     "Làm theo cặp: một bạn điều khiển mô phỏng, một bạn điền bảng."
    ]
   ],
   "tu": [
    [
     "oscillate",
     "/ˈɒsɪleɪt/",
     "dao động"
    ],
    [
     "transmitting antenna",
     "/trænzˈmɪtɪŋ ænˈtenə/",
     "anten phát"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.2.NC1b và NLc (Phụ lục I/III). Học sinh tự tìm theo từ khoá (rèn kĩ năng tìm, lọc nguồn); GV có sẵn liên kết mô phỏng ở slide 13. Mô phỏng PhET “Radio Waves & Electromagnetic Fields” là bản Java cũ, trình duyệt không chạy được → dùng mô phỏng HTML5 của Walter Fendt. Mô phỏng tính theo định luật vật lí, không phải AI. Hết tiết 1; nếu thiếu thời gian, làm bước 2–3 ở nhà."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Mô tả sự tạo thành và lan truyền của sóng điện từ",
    "en": "Period 1 · Activity 2.2. How electromagnetic waves form and travel"
   },
   "tieu": {
    "vi": "II.1. Sự tạo thành sóng điện từ",
    "en": "II.1. How an electromagnetic wave is formed"
   },
   "khoi": [
    {
     "hinh": "vl12-bai19/tao-thanh-song.svg",
     "w": 900,
     "h": 300,
     "alt": "Chuỗi các vòng khép kín nối tiếp nhau từ điểm O: điện trường E1, từ trường B1, điện trường E2, từ trường B2, điện trường E3; mũi tên lan truyền sang phải",
     "chu": {
      "vi": "Điện trường và từ trường sinh ra nhau, lan dần ra xa (theo Hình 19.5).",
      "en": "Electric and magnetic fields produce each other and spread out (after Figure 19.5)."
     }
    },
    {
     "p": {
      "vi": "Tại O có điện trường biến thiên E⃗₁ → vùng lân cận xuất hiện từ trường biến thiên B⃗₁ → B⃗₁ lại sinh ra điện trường biến thiên E⃗₂ ở vùng xa hơn → B⃗₂ → … Cứ thế điện từ trường lan truyền trong không gian.",
      "en": "At O there is a changing electric field E⃗₁ → a changing magnetic field B⃗₁ appears nearby → B⃗₁ makes a changing electric field E⃗₂ further away → B⃗₂ → … So the electromagnetic field spreads through space."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Sóng điện từ** là điện từ trường lan truyền trong không gian.",
       "en": "An **electromagnetic wave** is an electromagnetic field travelling through space."
      }
     ]
    }
   ],
   "giang": [
    [
     "Start with a changing electric field at point O.",
     "Bắt đầu với một điện trường biến thiên tại O."
    ],
    [
     "It makes a changing magnetic field next to it. That magnetic field makes a new electric field a bit further away.",
     "Nó sinh ra từ trường biến thiên bên cạnh. Từ trường đó lại sinh ra điện trường mới ở xa hơn một chút."
    ],
    [
     "The fields keep making each other, so the wave travels. It does not need any medium.",
     "Các trường cứ sinh ra nhau nên sóng lan truyền. Nó không cần môi trường."
    ]
   ],
   "hoiGV": [
    [
     "Why can an electromagnetic wave travel through a vacuum?",
     "Vì sao sóng điện từ truyền được trong chân không?",
     "The fields produce each other; no particles of a medium are needed (các trường tự sinh ra nhau, không cần phần tử môi trường)."
    ],
    [
     "Activity p.84: in which direction does the wave travel in the picture?",
     "Hoạt động SGK tr.84: trong hình, sóng điện từ truyền theo phương nào?",
     "Horizontally, along the chain E₁ → B₁ → E₂ → … (theo phương ngang, dọc theo chuỗi)."
    ]
   ],
   "lenh": [
    [
     "Retell the chain E₁ → B₁ → E₂ → B₂ to your partner in English.",
     "Kể lại chuỗi E₁ → B₁ → E₂ → B₂ cho bạn bên cạnh bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "chain",
     "/tʃeɪn/",
     "chuỗi"
    ],
    [
     "spread",
     "/spred/",
     "lan ra"
    ],
    [
     "travel",
     "/ˈtrævl/",
     "truyền đi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint PPTVL 12, mục II.1 (Hình 19.5, kết luận) và KGV (câu hỏi “Nêu mô hình sóng điện từ”, Kết luận 1). Trò chơi “dây chuyền”: học sinh đứng thành hàng, lần lượt giơ tay đứng (E) rồi dang tay ngang (B) để minh hoạ sự lan truyền."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Mô tả sự tạo thành và lan truyền của sóng điện từ",
    "en": "Period 1 · Activity 2.2. How electromagnetic waves form and travel"
   },
   "tieu": {
    "vi": "II.2. Sự lan truyền sóng điện từ",
    "en": "II.2. How an electromagnetic wave travels"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai19/song-dien-tu.svg",
        "w": 900,
        "h": 440,
        "alt": "Sóng điện từ truyền theo trục x: vectơ E dao động theo trục y (màu đỏ), vectơ B dao động theo trục z (màu xanh), cùng đạt cực đại, bước sóng λ, vận tốc v hướng theo x",
        "chu": {
         "vi": "Mô hình sóng điện từ (theo Hình 19.6).",
         "en": "The electromagnetic wave model (after Figure 19.6)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "E⃗ ⊥ B⃗ và cả hai ⊥ phương truyền → sóng điện từ là **sóng ngang** (truyền theo Ox, E⃗ theo Oy, B⃗ theo Oz).",
          "en": "E⃗ ⊥ B⃗ and both ⊥ the direction of travel → an electromagnetic wave is a **transverse wave** (travels along Ox, E⃗ along Oy, B⃗ along Oz)."
         },
         {
          "vi": "E và B biến thiên điều hoà theo không gian và thời gian, luôn **đồng pha**.",
          "en": "E and B change harmonically in space and time and are always **in phase**."
         },
         {
          "vi": "Truyền được trong mọi môi trường, **kể cả chân không**; trong chân không tốc độ **c ≈ 3·10⁸ m/s**.",
          "en": "It travels in all media, **even in a vacuum**; in a vacuum its speed is **c ≈ 3 × 10⁸ m/s**."
         },
         {
          "vi": "Bước sóng trong chân không: **λ = cT = c/f**. Sóng điện từ mang năng lượng; tuân theo các quy luật truyền thẳng, phản xạ, khúc xạ, giao thoa, nhiễu xạ.",
          "en": "Wavelength in a vacuum: **λ = cT = c/f**. Electromagnetic waves carry energy and obey the laws of straight-line travel, reflection, refraction, interference and diffraction."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một đài FM phát sóng tần số 100 MHz. Bước sóng của sóng này trong không khí (coi như chân không) là",
       "en": "An FM station broadcasts at 100 MHz. The wavelength in air (taken as a vacuum) is"
      },
      "chon": [
       {
        "vi": "3 m.",
        "en": "3 m."
       },
       {
        "vi": "30 m.",
        "en": "30 m."
       },
       {
        "vi": "0,3 m.",
        "en": "0.3 m."
       },
       {
        "vi": "300 m.",
        "en": "300 m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "λ = c/f = 3·10⁸ / (100·10⁶) = 3 m.",
       "en": "λ = c/f = 3 × 10⁸ / (100 × 10⁶) = 3 m."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the model. E is up and down, B is in and out, and the wave moves along x.",
     "Quan sát mô hình. E dao động lên xuống, B dao động ra vào, sóng truyền theo trục x."
    ],
    [
     "All three directions are perpendicular, so it is a transverse wave.",
     "Ba phương vuông góc với nhau nên đây là sóng ngang."
    ],
    [
     "E and B reach their maximum at the same time: they are in phase.",
     "E và B cùng đạt cực đại một lúc: chúng đồng pha."
    ]
   ],
   "hoiGV": [
    [
     "What is the main difference between an electromagnetic wave and a mechanical wave?",
     "Sóng điện từ khác sóng cơ ở điểm cơ bản nào?",
     "It can travel through a vacuum; a mechanical wave cannot (truyền được trong chân không)."
    ],
    [
     "Activity p.84: use the model to show that the wave is transverse and can travel in a vacuum.",
     "Hoạt động SGK tr.84: dựa vào mô hình, chứng tỏ sóng điện từ là sóng ngang và truyền được trong chân không.",
     "E and B are both perpendicular to the direction of travel → transverse; the fields produce each other, so no medium is needed (E, B ⊥ phương truyền → sóng ngang; các trường tự sinh ra nhau nên không cần môi trường)."
    ],
    [
     "If the frequency doubles, what happens to the wavelength in a vacuum?",
     "Nếu tần số tăng gấp đôi, bước sóng trong chân không thay đổi thế nào?",
     "It halves, because c stays the same (giảm một nửa)."
    ]
   ],
   "lenh": [
    [
     "Use your right hand: fingers along E, bend them to B, your thumb shows the direction of travel.",
     "Dùng bàn tay phải: các ngón theo E, khum về phía B, ngón cái chỉ phương truyền."
    ]
   ],
   "tu": [
    [
     "transverse wave",
     "/ˈtrænzvɜːs weɪv/",
     "sóng ngang"
    ],
    [
     "in phase",
     "/ɪn feɪz/",
     "đồng pha"
    ],
    [
     "wavelength",
     "/ˈweɪvleŋθ/",
     "bước sóng"
    ],
    [
     "reflection",
     "/rɪˈflekʃn/",
     "sự phản xạ"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Hình 19.6, câu hỏi 2–3, sóng điện từ khác sóng cơ, Kết luận 2) và PPTVL 12 (đặc điểm, λ = cT). Quy tắc bàn tay phải (E → B, ngón cái chỉ v) là cách nhớ hướng của tích E⃗ × B⃗ – dùng cho câu hướng truyền sóng ở phần luyện tập. Ví dụ FM 100 MHz lấy từ trang bài học vl12-b19."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Mô tả sự tạo thành và lan truyền của sóng điện từ",
    "en": "Period 1 · Activity 2.2. How electromagnetic waves form and travel"
   },
   "tieu": {
    "vi": "Quan sát mô hình sóng điện từ: mô phỏng và thí nghiệm Hertz",
    "en": "See the electromagnetic wave model: a simulation and Hertz's experiment"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mô hình sóng điện từ (mô phỏng của Góc Lý Tin)",
          "en": "The EM wave model (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-song-dien-tu.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm Hertz: máy phát tia lửa điện và vòng thu",
          "en": "Hertz's spark-gap apparatus (real demonstration)"
         },
         "yt": "fseY0rgSpWM",
         "nguon": "YouTube – kênh Bruce Dickie (thí nghiệm biểu diễn vật lí), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “(402-14S) Hertz's Spark Gap Apparatus”, tác giả Bruce Dickie",
         "ghi": {
          "vi": "Thầy/cô xem trước video để chọn đoạn chiếu.",
          "en": "Watch the video before class to choose the part to show."
         },
         "ds": [
          {
           "vi": "Hỏi trước khi xem: tia lửa điện ở máy phát tạo ra gì quanh nó? (điện từ trường biến thiên rất nhanh).",
           "en": "Ask before watching: what does the spark at the transmitter produce around it? (a quickly changing electromagnetic field)."
          },
          {
           "vi": "Quan sát khe hở nhỏ ở vòng thu đặt cách xa: có tia lửa nhỏ dù không có dây nối.",
           "en": "Watch the small gap in the receiver loop far away: a tiny spark appears with no wire between them."
          },
          {
           "vi": "Kết luận: sóng điện từ truyền năng lượng qua không gian (Hertz, cuối thập niên 1880, kiểm chứng thuyết Maxwell).",
           "en": "Conclude: electromagnetic waves carry energy through space (Hertz, late 1880s, confirming Maxwell's theory)."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm Hertz: máy phát tia lửa điện và vòng thu",
          "en": "Góc Lý Tin Real experiments: Hertz's spark-gap apparatus (real demonstration)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/fseY0rgSpWM",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video fseY0rgSpWM có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's see the electromagnetic wave model in a simulation.",
     "Cùng xem mô hình sóng điện từ trong một mô phỏng."
    ],
    [
     "The red arrows show the electric field and the blue arrows show the magnetic field.",
     "Mũi tên đỏ biểu diễn điện trường, mũi tên xanh biểu diễn từ trường."
    ],
    [
     "Look: they are at right angles and they reach their maximum at the same time.",
     "Quan sát: chúng vuông góc với nhau và cùng đạt cực đại một lúc."
    ],
    [
     "In the real experiment, a spark at the transmitter makes a tiny spark in the receiver, with no wire between them.",
     "Trong thí nghiệm thật, tia lửa điện ở máy phát làm xuất hiện tia lửa nhỏ ở vòng thu, dù không có dây nối."
    ]
   ],
   "hoiGV": [
    [
     "Are E and B in phase in the simulation?",
     "Trong mô phỏng, E và B có đồng pha không?",
     "Yes – they are maximum together and zero together (có, cùng cực đại, cùng bằng 0)."
    ],
    [
     "How does the energy get from the transmitter to the receiver loop?",
     "Năng lượng đi từ máy phát đến vòng thu bằng cách nào?",
     "By an electromagnetic wave travelling through space (nhờ sóng điện từ lan truyền trong không gian)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the receiver loop carefully.",
     "Quan sát kĩ vòng thu."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "spark gap",
     "/spɑːk ɡæp/",
     "khe phóng tia lửa điện"
    ],
    [
     "receiver loop",
     "/rɪˈsiːvə luːp/",
     "vòng dây thu"
    ],
    [
     "slow motion",
     "/sləʊ ˈməʊʃn/",
     "chuyển động chậm"
    ]
   ],
   "meo": "Slide thêm (phụ lục: mô tả mô hình sóng điện từ; năng lực số 1.2.NC1b – đánh giá dữ liệu từ mô phỏng). Cần mạng: mô phỏng Walter Fendt mở ở tab mới (không nhúng được), video mở ngay trên slide. Không có mạng: dùng hình slide 12 và trò chơi “dây chuyền” ở slide 11. Mô phỏng chỉ là mô hình: tốc độ bị làm chậm, mũi tên chỉ biểu diễn độ lớn và hướng của trường (nối với bước 3 ở slide 10). Video là thí nghiệm biểu diễn của trường đại học; chưa xem được nội dung chi tiết, thầy/cô xem trước để chọn đoạn. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Sắp xếp thang sóng điện từ và nêu ứng dụng",
    "en": "Period 2 · Activity 2.3. The electromagnetic spectrum and its uses"
   },
   "tieu": {
    "vi": "Vận dụng mô hình: thang sóng điện từ",
    "en": "Using the model: the electromagnetic spectrum"
   },
   "khoi": [
    {
     "hinh": "vl12-bai19/thang-song.svg",
     "w": 980,
     "h": 330,
     "alt": "Thang sóng điện từ theo thứ tự tần số tăng: sóng vô tuyến, vi sóng, hồng ngoại, ánh sáng nhìn thấy (khoảng 380–760 nm), tử ngoại, tia X, tia gamma; bước sóng tăng theo chiều ngược lại",
     "chu": {
      "vi": "Thang sóng điện từ (sắp xếp định tính, không theo tỉ lệ).",
      "en": "The electromagnetic spectrum (in order, not to scale)."
     }
    },
    {
     "ds": [
      {
       "vi": "Mọi vùng đều là **cùng một loại sóng**: điện từ trường lan truyền, tốc độ c trong chân không; chỉ khác **tần số (bước sóng)**.",
       "en": "Every part is **the same kind of wave**: a travelling electromagnetic field with speed c in a vacuum; only the **frequency (wavelength)** is different."
      },
      {
       "vi": "Nguồn tạo ra: dao động của điện tích – dòng điện trong anten (sóng vô tuyến, vi sóng); chuyển động nhiệt, nguyên tử, phân tử (hồng ngoại, ánh sáng, tử ngoại); …",
       "en": "Sources: oscillating charges – currents in antennas (radio, microwaves); thermal motion, atoms and molecules (infrared, light, ultraviolet); …"
      }
     ]
    }
   ],
   "giang": [
    [
     "Radio waves, light and X-rays are all electromagnetic waves. They differ only in frequency.",
     "Sóng vô tuyến, ánh sáng và tia X đều là sóng điện từ, chỉ khác nhau về tần số."
    ],
    [
     "From left to right, the frequency increases and the wavelength decreases.",
     "Từ trái sang phải, tần số tăng và bước sóng giảm."
    ]
   ],
   "hoiGV": [
    [
     "Which has the longer wavelength: microwaves or X-rays?",
     "Vi sóng hay tia X có bước sóng dài hơn?",
     "Microwaves (vi sóng)."
    ],
    [
     "Do all these waves travel at the same speed in a vacuum?",
     "Các sóng này có cùng tốc độ trong chân không không?",
     "Yes, c ≈ 3 × 10⁸ m/s (có)."
    ]
   ],
   "lenh": [
    [
     "Put the seven parts in order of increasing frequency.",
     "Xếp bảy vùng theo thứ tự tần số tăng dần."
    ]
   ],
   "tu": [
    [
     "microwave",
     "/ˈmaɪkrəweɪv/",
     "vi sóng"
    ],
    [
     "X-ray",
     "/ˈeks reɪ/",
     "tia X"
    ],
    [
     "gamma ray",
     "/ˈɡæmə reɪ/",
     "tia gamma"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo phụ lục: “vận dụng mô hình để giải thích sự tạo thành và lan truyền của các sóng điện từ trong thang sóng điện từ” (năng lực số 5.2.NC1b); ôn thang sóng ở Vật lí 11. Chỉ ghi số liệu chắc chắn (ánh sáng nhìn thấy khoảng 380–760 nm); thầy có thể bổ sung bảng bước sóng theo SGK Vật lí 11."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Sắp xếp thang sóng điện từ và nêu ứng dụng",
    "en": "Period 2 · Activity 2.3. The electromagnetic spectrum and its uses"
   },
   "tieu": {
    "vi": "Sóng điện từ trong thông tin liên lạc vô tuyến – vai trò của AI",
    "en": "Electromagnetic waves in radio communication – the role of AI"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Phát:** dòng điện biến thiên trong **anten phát** → điện từ trường lan ra thành sóng vô tuyến mang tín hiệu (âm thanh, hình ảnh, dữ liệu số).",
       "en": "**Sending:** a changing current in the **transmitting antenna** → an electromagnetic field spreads out as radio waves carrying the signal (sound, pictures, digital data)."
      },
      {
       "vi": "**Thu:** sóng đến **anten thu** → điện trường làm các electron trong anten dao động → dòng điện nhỏ cùng tần số → máy thu khuếch đại, giải mã.",
       "en": "**Receiving:** the wave reaches the **receiving antenna** → its electric field makes electrons in the antenna oscillate → a small current with the same frequency → the receiver amplifies and decodes it."
      },
      {
       "vi": "**AI (NLc):** lọc nhiễu, sửa lỗi tín hiệu số; hỗ trợ thiết kế hình dạng anten tối ưu; điều hướng chùm sóng tới đúng người dùng trong mạng 5G.",
       "en": "**AI (NLc):** removes noise and corrects errors in digital signals; helps design the best antenna shapes; steers beams of waves towards users in 5G networks."
      },
      {
       "vi": "**Kiểm thử (NLd):** trong mô phỏng, thay đổi **tần số** và **biên độ** ở anten phát; ghi lại tín hiệu thu được; chọn bộ tham số cho tín hiệu rõ nhất.",
       "en": "**Testing (NLd):** in a simulation, change the **frequency** and **amplitude** at the transmitter; record the received signal; choose the settings that give the clearest signal."
      }
     ],
     "so": false
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một chatbot nói: “Sóng 5G là sóng âm tần số cao nên không đi qua được chân không.” Nhận xét nào đúng?",
       "en": "A chatbot says: “5G waves are high-frequency sound waves, so they cannot cross a vacuum.” Which comment is correct?"
      },
      "chon": [
       {
        "vi": "Đúng, vì tần số càng cao càng khó truyền.",
        "en": "Right, because higher frequencies travel less easily."
       },
       {
        "vi": "Sai: sóng 5G là sóng điện từ (vô tuyến), truyền được cả trong chân không.",
        "en": "Wrong: 5G waves are electromagnetic (radio) waves and can cross a vacuum."
       },
       {
        "vi": "Đúng, vì AI luôn chính xác.",
        "en": "Right, because AI is always correct."
       },
       {
        "vi": "Không kiểm tra được.",
        "en": "We cannot check it."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Mạng di động dùng sóng vô tuyến (sóng điện từ). Luôn kiểm chứng câu trả lời của AI bằng kiến thức và nguồn tin cậy.",
       "en": "Mobile networks use radio waves (electromagnetic waves). Always check AI answers with your knowledge and reliable sources."
      }
     }
    }
   ],
   "giang": [
    [
     "A phone call uses radio waves. The antenna sends them and another antenna receives them.",
     "Cuộc gọi điện thoại dùng sóng vô tuyến. Một anten phát và một anten khác thu."
    ],
    [
     "AI helps the network remove noise and point the waves at the right users.",
     "AI giúp mạng lọc nhiễu và hướng sóng tới đúng người dùng."
    ],
    [
     "But AI can be wrong. Check its answers with physics.",
     "Nhưng AI có thể sai. Hãy kiểm chứng bằng vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What does the electric field of the wave do in the receiving antenna?",
     "Điện trường của sóng làm gì trong anten thu?",
     "It makes the electrons oscillate, producing a small current (làm electron dao động, tạo dòng điện nhỏ)."
    ],
    [
     "In the simulation, what is the input and what is the output?",
     "Trong mô phỏng, đầu vào và đầu ra là gì?",
     "Input: frequency and amplitude; output: the received signal (đầu vào: tần số, biên độ; đầu ra: tín hiệu thu)."
    ]
   ],
   "lenh": [
    [
     "Draw a block diagram: transmitter → wave → receiver.",
     "Vẽ sơ đồ khối: máy phát → sóng → máy thu."
    ]
   ],
   "tu": [
    [
     "transmitter",
     "/trænzˈmɪtə(r)/",
     "máy phát"
    ],
    [
     "receiver",
     "/rɪˈsiːvə(r)/",
     "máy thu"
    ],
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "decode",
     "/ˌdiːˈkəʊd/",
     "giải mã"
    ]
   ],
   "meo": "Theo phụ lục: năng lực “giải thích một số vấn đề thực tế về truyền thông tin liên lạc vô tuyến”, mục tiêu AI và khung 3439 NLc, NLd. Nội dung ở mức sơ lược (biến điệu, mạch chọn sóng không thuộc chương trình 12 – không đi sâu). PowerPoint PPTVL 12 giao về nhà “tìm hiểu cách mã hoá tín hiệu để truyền dữ liệu trong truyền thông không dây” – đưa vào slide về nhà."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Pha dao động của E⃗ và B⃗ tại một điểm có sóng điện từ truyền qua",
       "en": "1. At a point where an electromagnetic wave passes, the phases of E⃗ and B⃗ are"
      },
      "chon": [
       {
        "vi": "luôn ngược pha.",
        "en": "always opposite."
       },
       {
        "vi": "luôn đồng pha.",
        "en": "always the same (in phase)."
       },
       {
        "vi": "luôn vuông pha.",
        "en": "always a quarter-cycle apart."
       },
       {
        "vi": "lệch nhau π/4.",
        "en": "π/4 apart."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Theo mô hình sóng điện từ, E và B luôn đồng pha.",
       "en": "In the electromagnetic wave model, E and B are always in phase."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Phát biểu nào **sai** khi so sánh sóng điện từ và sóng cơ?",
       "en": "2. Which statement comparing electromagnetic waves and mechanical waves is **false**?"
      },
      "chon": [
       {
        "vi": "Đều mang năng lượng.",
        "en": "Both carry energy."
       },
       {
        "vi": "Đều truyền được trong chân không.",
        "en": "Both can travel through a vacuum."
       },
       {
        "vi": "Đều tuân theo quy luật truyền thẳng.",
        "en": "Both travel in straight lines."
       },
       {
        "vi": "Đều tuân theo quy luật phản xạ, khúc xạ.",
        "en": "Both obey reflection and refraction."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Sóng cơ cần môi trường vật chất, không truyền được trong chân không.",
       "en": "Mechanical waves need a medium; they cannot travel through a vacuum."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Phát biểu nào **sai** về điện từ trường?",
       "en": "3. Which statement about the electromagnetic field is **false**?"
      },
      "chon": [
       {
        "vi": "Từ trường biến thiên sinh ra điện trường xoáy.",
        "en": "A changing magnetic field produces an induced electric field."
       },
       {
        "vi": "Điện trường xoáy có đường sức là những đường cong không kín.",
        "en": "An induced electric field has open field lines."
       },
       {
        "vi": "Điện trường biến thiên sinh ra từ trường.",
        "en": "A changing electric field produces a magnetic field."
       },
       {
        "vi": "Điện trường xoáy có đường sức là những đường cong kín.",
        "en": "An induced electric field has closed field lines."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Đường sức của điện trường xoáy là những đường cong KÍN.",
       "en": "The field lines of an induced electric field are CLOSED."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "4. Trong chân không, một máy phát phát ra sóng có λ = 4 m. Tần số của sóng là",
       "en": "4. In a vacuum, a transmitter sends waves with λ = 4 m. The frequency is"
      },
      "chon": [
       {
        "vi": "75 kHz.",
        "en": "75 kHz."
       },
       {
        "vi": "120 kHz.",
        "en": "120 kHz."
       },
       {
        "vi": "75 MHz.",
        "en": "75 MHz."
       },
       {
        "vi": "120 MHz.",
        "en": "120 MHz."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "f = c/λ = 3·10⁸/4 = 7,5·10⁷ Hz = 75 MHz.",
       "en": "f = c/λ = 3 × 10⁸/4 = 7.5 × 10⁷ Hz = 75 MHz."
      }
     }
    }
   ],
   "giang": [
    [
     "Read each question and choose the best answer.",
     "Đọc từng câu và chọn đáp án đúng nhất."
    ],
    [
     "Questions two and three ask for the false statement.",
     "Câu 2 và 3 hỏi phát biểu sai."
    ]
   ],
   "hoiGV": [
    [
     "How many hertz is one megahertz?",
     "1 MHz bằng bao nhiêu Hz?",
     "10⁶ Hz."
    ]
   ],
   "lenh": [
    [
     "Show your answer with your fingers.",
     "Giơ ngón tay chọn đáp án."
    ]
   ],
   "tu": [
    [
     "megahertz",
     "/ˈmeɡəhɜːts/",
     "mêgahéc (MHz)"
    ],
    [
     "opposite",
     "/ˈɒpəzɪt/",
     "ngược (pha)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Câu 1, 2, 4 theo PowerPoint KGV (câu 2, 3, 4) – câu 1 đã SỬA đáp án (KGV ghi “vuông pha” là sai, đúng là đồng pha). Câu 3 theo PowerPoint PPTVL 12 (câu 2). Đã tính lại f = 75 MHz."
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
         "vi": "Tại một nơi, E⃗ hướng từ Nam ra Bắc, B⃗ hướng thẳng đứng từ dưới lên. Sóng điện từ truyền theo hướng nào?",
         "en": "At a place, E⃗ points from south to north and B⃗ points straight up. Which way does the wave travel?"
        },
        "chon": [
         "Từ trên xuống / downwards",
         "Từ Đông sang Tây / east to west",
         "Từ Bắc vào Nam / north to south",
         "Từ Tây sang Đông / west to east"
        ],
        "dung": 3,
        "dap": {
         "vi": "Hướng truyền theo E⃗ × B⃗: ngón tay theo E⃗ (Bắc), khum về B⃗ (lên) → ngón cái chỉ hướng Đông. Sóng truyền từ Tây sang Đông.",
         "en": "The wave travels along E⃗ × B⃗: fingers along E⃗ (north), curl towards B⃗ (up) → the thumb points east. It travels from west to east."
        }
       },
       {
        "cau": {
         "vi": "Trong điện từ trường, E⃗ và B⃗ luôn",
         "en": "In an electromagnetic field, E⃗ and B⃗ are always"
        },
        "chon": [
         "vuông góc với nhau / perpendicular",
         "cùng phương, ngược chiều / opposite",
         "cùng phương, cùng chiều / in the same direction",
         "lệch nhau 45° / at 45°"
        ],
        "dung": 0,
        "dap": {
         "vi": "E⃗ luôn vuông góc với B⃗.",
         "en": "E⃗ is always perpendicular to B⃗."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm.",
         "en": "Lucky box! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Sóng truyền theo phương ngang về hướng Bắc. Biên độ E₀, B₀. Lúc E = 0,4E₀ hướng Đông thì B⃗ thế nào?",
         "en": "A wave travels horizontally to the north, with amplitudes E₀, B₀. When E = 0.4E₀ pointing east, what is B⃗?"
        },
        "chon": [
         "Hướng xuống, 0,4B₀ / down, 0.4B₀",
         "Hướng lên, 0,4B₀ / up, 0.4B₀",
         "Hướng xuống, 0,6B₀ / down, 0.6B₀",
         "Hướng lên, 0,6B₀ / up, 0.6B₀"
        ],
        "dung": 0,
        "dap": {
         "vi": "Đồng pha → B/B₀ = E/E₀ = 0,4. E⃗ × B⃗ phải hướng Bắc: E⃗ hướng Đông → B⃗ hướng xuống.",
         "en": "In phase → B/B₀ = E/E₀ = 0.4. E⃗ × B⃗ must point north: with E⃗ east → B⃗ points down."
        }
       },
       {
        "cau": {
         "vi": "Vì sao tia lửa điện ở công tắc làm đài kêu rè?",
         "en": "Why does a spark in a switch make a radio crackle?"
        },
        "dap": {
         "vi": "Tia lửa điện là dòng điện biến thiên rất nhanh, sinh ra điện từ trường lan truyền thành sóng điện từ tới anten của đài.",
         "en": "A spark is a very quickly changing current; it makes an electromagnetic field that travels as a wave to the radio's antenna."
        }
       },
       {
        "cau": {
         "vi": "Sóng điện từ có tần số 900 MHz (dùng cho điện thoại di động) có bước sóng bao nhiêu trong chân không?",
         "en": "What is the wavelength in a vacuum of a 900 MHz wave (used by mobile phones)?"
        },
        "chon": [
         "≈ 0,33 m",
         "≈ 3,3 m",
         "≈ 33 m",
         "≈ 0,033 m"
        ],
        "dung": 0,
        "dap": {
         "vi": "λ = c/f = 3·10⁸/(9·10⁸) ≈ 0,33 m.",
         "en": "λ = c/f = 3 × 10⁸/(9 × 10⁸) ≈ 0.33 m."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: E vuông góc với B, sóng điện từ là sóng ngang.",
         "en": "Read aloud: “E is perpendicular to B; an electromagnetic wave is a transverse wave.”"
        },
        "dap": {
         "vi": "“E is perpendicular to B. An electromagnetic wave is a transverse wave.”",
         "en": "“E is perpendicular to B. An electromagnetic wave is a transverse wave.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "It's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     ""
    ],
    [
     "How did you find the direction?",
     "Em tìm hướng bằng cách nào?",
     "Right-hand rule: E → B, thumb shows v (quy tắc bàn tay phải)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds to discuss.",
     "Các em có mười lăm giây để bàn."
    ]
   ],
   "tu": [
    [
     "north / south / east / west",
     "/nɔːθ, saʊθ, iːst, west/",
     "Bắc / Nam / Đông / Tây"
    ],
    [
     "upwards / downwards",
     "/ˈʌpwədz, ˈdaʊnwədz/",
     "hướng lên / hướng xuống"
    ]
   ],
   "meo": "Hộp 1 theo PowerPoint KGV câu 1 (đáp án D – Tây sang Đông, đã kiểm tra bằng E⃗ × B⃗: Bắc × Lên = Đông). Hộp 2 theo PPTVL 12 câu 1. Hộp 4 theo KGV câu 5, viết lại theo B₀ vì số liệu gốc (E₀ = 10 V/m, B₀ = 0,15 T) không thực tế; kết quả gốc 0,06 T = 0,4·0,15 T, hướng xuống – khớp. Hộp 6: tính lại 3·10⁸/9·10⁸ = 0,333 m."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: vì sao ở khu nhà cao tầng sóng di động yếu?",
    "en": "Application: why is the mobile signal weak among tall buildings?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Vật liệu xây dựng** (bê tông cốt thép, kính phủ kim loại) hấp thụ và phản xạ sóng điện từ.",
       "en": "**Building materials** (reinforced concrete, metal-coated glass) absorb and reflect electromagnetic waves."
      },
      {
       "vi": "**Khoảng cách** đến trạm phát xa, bị nhà khác che chắn.",
       "en": "The **base station** is far away and other buildings block the waves."
      },
      {
       "vi": "Sóng phản xạ từ nhiều bức tường gặp nhau có thể **giao thoa làm yếu** tín hiệu ở một số chỗ.",
       "en": "Waves reflected from many walls can meet and **interfere**, weakening the signal in some places."
      },
      {
       "vi": "Nhiều người dùng cùng lúc trong một khu vực; hạ tầng viễn thông chưa đủ.",
       "en": "Many users at the same time in one area; not enough telecom equipment."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Giải pháp: lắp trạm phát nhỏ trong toà nhà, bộ khuếch đại sóng, Wi-Fi; mạng 5G dùng anten thông minh (có hỗ trợ AI) để hướng sóng.",
      "en": "Solutions: small base stations inside buildings, signal boosters, Wi-Fi; 5G networks use smart antennas (helped by AI) to aim the waves."
     }
    }
   ],
   "giang": [
    [
     "In a tall building, your phone sometimes has only one bar. Why?",
     "Trong toà nhà cao tầng, điện thoại đôi khi chỉ còn một vạch sóng. Vì sao?"
    ],
    [
     "Concrete and steel absorb and reflect the waves. Reflected waves can also interfere.",
     "Bê tông, thép hấp thụ và phản xạ sóng. Sóng phản xạ còn có thể giao thoa."
    ]
   ],
   "hoiGV": [
    [
     "Why is the signal often weak in a lift?",
     "Vì sao sóng thường yếu khi ở trong thang máy?",
     "The metal box reflects and blocks the waves (buồng kim loại phản xạ, chắn sóng)."
    ]
   ],
   "lenh": [
    [
     "Check the signal bars in different places at school and report.",
     "Kiểm tra số vạch sóng ở các vị trí trong trường và báo cáo."
    ]
   ],
   "tu": [
    [
     "base station",
     "/beɪs ˈsteɪʃn/",
     "trạm phát sóng"
    ],
    [
     "absorb",
     "/əbˈzɔːb/",
     "hấp thụ"
    ],
    [
     "interfere",
     "/ˌɪntəˈfɪə(r)/",
     "giao thoa"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, phần Vận dụng (khoảng cách, vật liệu cản sóng, sự triệt tiêu tín hiệu, cạnh tranh tài nguyên sóng, hạ tầng hạn chế) – diễn đạt lại cho đúng thuật ngữ (giao thoa)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Củng cố: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Nơi nào có từ trường biến thiên theo thời gian thì nơi đó xuất hiện điện trường xoáy.",
        "en": "Wherever a magnetic field changes with time, a vortex (induced) electric field appears.",
        "dung": true,
        "giai": {
         "vi": "Đúng (kết luận của Maxwell).",
         "en": "True (Maxwell's conclusion)."
        }
       },
       {
        "vi": "Điện trường của một điện tích đứng yên sinh ra từ trường.",
        "en": "The field of a charge at rest produces a magnetic field.",
        "dung": false,
        "giai": {
         "vi": "Sai. Điện trường không đổi không sinh ra từ trường.",
         "en": "False. A constant electric field makes no magnetic field."
        }
       },
       {
        "vi": "Sóng điện từ là sóng dọc.",
        "en": "Electromagnetic waves are longitudinal waves.",
        "dung": false,
        "giai": {
         "vi": "Sai. Sóng điện từ là sóng ngang.",
         "en": "False. They are transverse waves."
        }
       },
       {
        "vi": "Sóng điện từ truyền được trong chân không với tốc độ khoảng 3·10⁸ m/s.",
        "en": "Electromagnetic waves propagate through free space (a vacuum) at about 3 × 10⁸ m/s.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Tại một điểm, E⃗ và B⃗ của sóng điện từ dao động vuông pha.",
        "en": "At a point, E⃗ and B⃗ of the wave are a quarter-cycle out of phase.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chúng luôn đồng pha.",
         "en": "False. They are always in phase."
        }
       },
       {
        "vi": "Ánh sáng nhìn thấy, sóng vô tuyến và tia X đều là sóng điện từ.",
        "en": "Visible light, radio waves and X-rays are all electromagnetic waves.",
        "dung": true,
        "giai": {
         "vi": "Đúng, chỉ khác tần số.",
         "en": "True; only their frequencies differ."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen to each statement. Is it true or false?",
     "Nghe từng câu. Đúng hay sai?"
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
     "longitudinal wave",
     "/ˌlɒŋɡɪˈtjuːdɪnl weɪv/",
     "sóng dọc"
    ],
    [
     "true / false",
     "/truː, fɔːls/",
     "đúng / sai"
    ]
   ],
   "meo": "Trò chơi củng cố theo kết cấu bài, đồng thời là bước kiểm tra nhanh từ vựng cuối bài (vortex electric field, transverse wave, propagate, free space, in phase – khi học sinh sửa câu sai, yêu cầu dùng đúng từ khoá); nội dung tổng hợp từ các câu luyện tập của hai bộ PowerPoint (PPTVL câu 3: “điện trường và từ trường không đổi có đường sức khép kín” là phát biểu sai)."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Từ trường biến thiên sinh ra điện trường xoáy (đường sức khép kín); điện trường biến thiên sinh ra từ trường.",
       "en": "A changing magnetic field makes an induced electric field (closed lines); a changing electric field makes a magnetic field."
      },
      {
       "vi": "Điện từ trường: điện trường và từ trường biến thiên cùng tồn tại, chuyển hoá lẫn nhau.",
       "en": "Electromagnetic field: changing electric and magnetic fields existing together and turning into each other."
      },
      {
       "vi": "Sóng điện từ là điện từ trường lan truyền: sóng ngang, E⃗ ⊥ B⃗ ⊥ phương truyền, E và B đồng pha, truyền được trong chân không với tốc độ c; λ = cT = c/f.",
       "en": "An electromagnetic wave is a travelling electromagnetic field: transverse, E⃗ ⊥ B⃗ ⊥ direction of travel, E and B in phase, travels through a vacuum at speed c; λ = cT = c/f."
      },
      {
       "vi": "Mọi vùng trong thang sóng điện từ đều là sóng điện từ, chỉ khác tần số.",
       "en": "Every part of the electromagnetic spectrum is an electromagnetic wave; only the frequency differs."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: trong sóng điện từ, cái “dao động” là **điện trường và từ trường**, nên sóng không cần môi trường.",
      "en": "Back to the warm-up: in an electromagnetic wave, what “vibrates” is the **electric and magnetic fields**, so the wave needs no medium."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. What vibrates in an electromagnetic wave? The fields!",
     "Cùng tổng kết. Cái gì dao động trong sóng điện từ? Chính là các trường!"
    ]
   ],
   "hoiGV": [
    [
     "Was your group's guess correct?",
     "Dự đoán của nhóm em có đúng không?",
     ""
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, slide “Củng cố” (sơ đồ các mục I.1–I.3, II.1–II.2) và các phần Kết luận của KGV. Quay lại dự đoán ở slide khởi động."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ôn tập kiến thức; làm bài tập trong SGK, sách bài tập và đề luyện tập Bài 19 trên trang.",
       "en": "Review the lesson; do the exercises in the textbook, the workbook and the Lesson 19 practice test on the website."
      },
      {
       "vi": "**Sơ đồ số (3.1.NC1a):** vẽ bằng phần mềm (trình chiếu, vẽ sơ đồ) mô hình sóng điện từ và sơ đồ khối máy phát → sóng → máy thu; chỉnh sửa theo góp ý của bạn.",
       "en": "**Digital diagram (3.1.NC1a):** use software (slides, a drawing tool) to draw the electromagnetic wave model and a block diagram transmitter → wave → receiver; improve it with your classmates' feedback."
      },
      {
       "vi": "**Mở rộng:** tìm hiểu cách mã hoá tín hiệu để truyền dữ liệu trong truyền thông không dây; AI giúp lọc nhiễu như thế nào.",
       "en": "**Extension:** find out how signals are coded to send data in wireless communication, and how AI helps remove noise."
      },
      {
       "vi": "Ôn lại toàn bộ Chương III để chuẩn bị Bài 20. Bài tập về từ trường.",
       "en": "Review all of Chapter III to prepare for Lesson 20. Problems on magnetic fields."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, draw your digital diagram and review Chapter Three.",
     "Bài về nhà: vẽ sơ đồ số và ôn tập Chương III."
    ],
    [
     "Next time we will do exercises on the magnetic field.",
     "Buổi sau chúng ta làm bài tập về từ trường."
    ]
   ],
   "hoiGV": [
    [
     "Which software will you use for your diagram?",
     "Em sẽ dùng phần mềm nào để vẽ sơ đồ?",
     "PowerPoint, Google Slides, Canva… (tuỳ học sinh)."
    ]
   ],
   "lenh": [
    [
     "Submit your diagram before the next lesson.",
     "Nộp sơ đồ trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "block diagram",
     "/blɒk ˈdaɪəɡræm/",
     "sơ đồ khối"
    ],
    [
     "feedback",
     "/ˈfiːdbæk/",
     "góp ý, phản hồi"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Hướng dẫn về nhà: SBT, xem trước Bài 20) và PPTVL 12 (Nhiệm vụ về nhà: vận dụng – mở rộng mã hoá tín hiệu – ôn chương). Sản phẩm số đáp ứng 3.1.NC1a (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 20. Bài tập về từ trường.",
      "en": "See you in Lesson 20. Problems on magnetic fields."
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
