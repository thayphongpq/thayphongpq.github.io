/* Bài giảng song ngữ – Vật lí 11 – Chương I. Dao động – Bài 1. Dao động điều hoà
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 1. Dao động điều hòa.pptx" (Drive, thư mục VL11, 2,5 MB – đọc được chữ): video khởi động
     "Quan sát video và nhận xét chuyển động"; I.1 Thí nghiệm con lắc lò xo, con lắc đơn (phiếu: vị trí cân bằng, đặc điểm chung);
     I.2 Dao động cơ, dao động toàn phần, dao động tuần hoàn; II.1 Đồ thị (đường hình sin); II.2 Phương trình (biên, VTCB, li độ, câu
     hỏi t = 2 s); câu ?2 đồ thị con lắc đơn (Hình 1.3); câu ?3 pit-tông 16 cm; II.3 Liên hệ với chuyển động tròn đều; sơ đồ tổng kết;
     III. Vận dụng Câu 1 (quỹ đạo 10 cm), Câu 4 (hình chiếu chuyển động tròn – biên độ R). Câu 2, 3 của phần Vận dụng bị mất khi đọc
     (chỉ còn tiêu đề) → không dùng. Công thức và hình trong PPT bị mất → dựng lại theo SGK.
   - SGK Vật lí 11 tr.6–9 (đọc chữ OCR và xem trực tiếp trang PDF 8–9 bằng Drive viewer): câu hỏi x = 2cos(4πt + π/2) (cm);
     Hình 1.3: x tính bằng mm, A = 40 mm, x(0) = +40 mm, x = 0 lúc t = 1,0 s, x = −40 mm lúc t = 2,0 s (chu kì 4 s); câu hỏi đọc li độ
     tại t = 0; 0,5 s; 2,0 s; Hình 1.4 pit-tông; Em có biết (cảm biến khoảng cách, Hình 1.5; chuyển động tròn đều, Hình 1.6, 1.7);
     Em đã học; Em có thể (pit-tông, con lắc đồng hồ).
   - Phụ lục III Vật lí 11: 2 tiết, tuần 1, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác;
     năng lực số 1.1.NC1b (tìm dữ liệu, hình ảnh, video ví dụ dao động tự do), 1.3.NC1a (tổ chức dữ liệu biên độ, chu kì, tần số thành
     bảng), 3.1.NC1b (sản phẩm số: sơ đồ tư duy biên độ, pha, pha ban đầu); mục tiêu AI: nhận biết khả năng của AI nhận diện mẫu (đồ thị
     hình sin) và tự động xác định đặc trưng dao động từ dữ liệu số; khung 3439: NLc (công cụ/phần mềm tự xác định biên độ, chu kì từ
     dữ liệu thí nghiệm), NLd (hệ thống AI giả lập dao động: dữ liệu vị trí đầu vào → mô hình hình sin → kết quả hiển thị).
   - Mục tiêu theo yêu cầu cần đạt của Chương trình Vật lí 2018 (chủ đề Dao động) cho phần thuộc Bài 1: thí nghiệm đơn giản tạo ra dao
     động, ví dụ dao động tự do; đồ thị li độ – thời gian dạng hình sin; định nghĩa dao động điều hoà, li độ, biên độ, pha, pha ban đầu.
     (Biên độ, chu kì, tần số, tần số góc, độ lệch pha học kĩ ở Bài 2.)
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh – Tập 2, Lớp 11 (Bộ GD&ĐT), Lesson 1 – Simple harmonic motion: bảng 12 từ khoá
     (slide 4 và khbd.clil.tuVung lấy đúng), Worksheet 1 (Summary, Worked example, 3 bài). Công thức trong tài liệu bị mất khi đọc →
     ví dụ mẫu và câu hỏi của phiếu được soạn lại cùng dạng (xác định A, φ, pha và li độ; đọc đồ thị).
   - Trang tóm tắt bai/vl11-dao-dong-dieu-hoa.json (tên tiếng Anh "Lesson 1. Simple harmonic motion", thuật ngữ, ví dụ);
     hình dùng lại ../bai/hinh/vl11-b01-con-lac-lo-xo.svg; hình mới trong vl11-bai01/: con-lac.svg (Hình 1.1), do-thi-hinh-sin.svg
     (Hình 1.2 dạng sơ đồ), do-thi-x-t.svg (vẽ lại Hình 1.3), pit-tong.svg (Hình 1.4), tron-deu.svg (Hình 1.6).
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT câu ?2 ghi “A = 40cm” và bảng thời điểm 0; 1,0; 2,0 s → SGK Hình 1.3 dùng **mm** và hỏi t = 0; 0,5 s; 2,0 s. Bài giảng theo SGK:
     A = 40 mm; x(0) = 40 mm; x(0,5 s) ≈ 28 mm (đọc đồ thị; tính đúng 40cos(π/4) ≈ 28,3 mm); x(2,0 s) = −40 mm.
   - PPT câu ?3 ghi “Hình 1.5” cho pit-tông → SGK là Hình 1.4 (Hình 1.5 là cảm biến khoảng cách). Đáp số A = 16/2 = 8 cm.
   - Câu hỏi SGK x = 2cos(4πt + π/2) cm tại t = 2 s: pha 8π + π/2 = 17π/2 rad; x = 2cos(17π/2) = 2cos(π/2) = 0 (PPT mất phần giải).
   - Video khởi động trong PPT không đọc được tên/liên kết → slide khởi động dùng ví dụ của SGK (dây đàn, chiếc đu, pit-tông) và đề nghị
     thầy chiếu lại video trong PPT nếu có; slide thí nghiệm dùng video thật Harvard (kiểm tra oEmbed).
   - Số liệu “cảm biến” ở slide 17 (hoạt động năng lực số/AI) là số liệu mẫu do bài giảng tạo theo x = 30cos(πt) mm có sai số nhỏ – không
     phải số liệu SGK; thầy có thể thay bằng số liệu đo thật của lớp.
   - Đã tính lại mọi đáp số: 8 cm; 5 cm; biên độ R; A = 2 cm, φ = π/2, pha 17π/2, x = 0; 40 mm, ≈ 28,3 mm, −40 mm; 4cos(4π/3) = −2 cm;
     10cos(−π/6) ≈ 8,7 cm; 6cos(π/3) = 3 cm; 8cos(π/3) = 4 cm; quỹ đạo 12 cm → 6 cm.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,5), tiếng Anh dùng dấu chấm (0.5).
   Soạn 14/12/2026 theo hướng dẫn chung bài giảng VL11 (cùng cấu trúc VL10/VL12): 25 slide, khbd 8 hoạt động, clil theo Lesson 1 Tập 2. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (27'), HĐ3.1. (12'), HĐ2.2. (20'), HĐ3.2. (10'), HĐ4. (15'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai01",
 "tomTat": "../#/bai/bai-1-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 1. Dao động điều hoà",
  "en": "Lesson 1. Simple harmonic motion"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 1 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET Masses and Springs và video thí nghiệm.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET Masses and Springs simulation and the experiment video."
    },
    {
     "vi": "Một con lắc lò xo (lò xo nhẹ, quả nặng, giá treo) và một con lắc đơn (dây nhẹ không dãn, quả nặng nhỏ) để làm thí nghiệm Hình 1.1.",
     "en": "A spring pendulum (a light spring, a mass, a stand) and a simple pendulum (a light inextensible string, a small bob) for the experiment in Figure 1.1."
    },
    {
     "vi": "Phiếu học tập (vị trí cân bằng, đặc điểm chung của dao động; đọc đồ thị Hình 1.3; bảng số liệu cảm biến), bảng phấn, bảng con.",
     "en": "Worksheets (equilibrium position and common features; reading Figure 1.3; the sensor data table), chalkboard, mini whiteboards."
    },
    {
     "vi": "Bản in bảng số liệu “cảm biến khoảng cách” (slide 17) để lớp làm được cả khi không có mạng.",
     "en": "A printed “motion sensor” data table (slide 17) so the class can work without the Internet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay (chế độ rad), bút màu.",
     "en": "Physics 11 textbook, notebook, calculator (radian mode), coloured pens."
    },
    {
     "vi": "Ôn kiến thức chuyển động tròn đều (Vật lí 10, Bài 31) và hàm số lượng giác y = cos x (Toán 11); đọc trước SGK tr.6–9.",
     "en": "Review uniform circular motion (Physics 10, Lesson 31) and the function y = cos x (Maths 11); read pages 6–9."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để tìm ảnh, video dao động tự do và vẽ sơ đồ tư duy số.",
     "en": "One phone or computer per group (if possible) to search for photos and videos of free oscillations and to draw a digital mind map."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh (đây là bài đầu tiên của lớp 11, nên bắt đầu ở Mức 1–2). Lớp khá: Mức 3 – nhóm làm sơ đồ tư duy song ngữ (amplitude, phase, initial phase) và trình bày 2 phút bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions (this is the first lesson of grade 11, so start at Level 1–2). Stronger classes: Level 3 – groups make a bilingual mind map (amplitude, phase, initial phase) and give a 2-minute talk in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 1 – Simple harmonic motion, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "oscillation",
     "am": "/ˌɒsɪˈleɪʃn/",
     "nghia": "dao động",
     "cau": "The oscillation repeats at regular intervals."
    },
    {
     "tu": "periodic motion",
     "am": "/ˌpɪəriˈɒdɪk ˈməʊʃn/",
     "nghia": "chuyển động tuần hoàn",
     "cau": "Periodic motion is motion that repeats itself after equal intervals of time."
    },
    {
     "tu": "simple harmonic motion (SHM)",
     "am": "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "nghia": "dao động điều hoà",
     "cau": "Simple harmonic motion (SHM) is a periodic motion in which the displacement varies sinusoidally with time."
    },
    {
     "tu": "equilibrium position",
     "am": "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "nghia": "vị trí cân bằng",
     "cau": "The object passes through the equilibrium position."
    },
    {
     "tu": "displacement",
     "am": "/dɪsˈpleɪsmənt/",
     "nghia": "li độ",
     "cau": "Displacement is measured from the equilibrium position and can be positive or negative."
    },
    {
     "tu": "amplitude",
     "am": "/ˈæmplɪtjuːd/",
     "nghia": "biên độ",
     "cau": "The amplitude is the maximum displacement of the oscillating object from its equilibrium position."
    },
    {
     "tu": "period",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The period is the time taken for one complete oscillation."
    },
    {
     "tu": "frequency",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "The frequency is the number of complete oscillations per second."
    },
    {
     "tu": "phase",
     "am": "/feɪz/",
     "nghia": "pha",
     "cau": "The two oscillations have different phases."
    },
    {
     "tu": "initial phase",
     "am": "/ɪˈnɪʃl feɪz/",
     "nghia": "pha ban đầu",
     "cau": "The initial phase determines the starting position."
    },
    {
     "tu": "sinusoidal graph",
     "am": "/ˌsaɪnəˈsɔɪdl ɡrɑːf/",
     "nghia": "đồ thị hình sin",
     "cau": "The displacement–time graph of an object in simple harmonic motion is a sinusoidal graph."
    },
    {
     "tu": "uniform circular motion",
     "am": "/ˈjuːnɪfɔːm ˈsɜːkjələ ˈməʊʃn/",
     "nghia": "chuyển động tròn đều",
     "cau": "Simple harmonic motion can be modelled using uniform circular motion."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một khái niệm",
       "en": "Defining a concept"
      },
      "mau": [
       "Mechanical oscillation is a back-and-forth motion about an equilibrium position.",
       "Simple harmonic motion is a periodic motion in which the displacement is a cosine function of time."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả chuyển động, đồ thị",
       "en": "Describing motion and graphs"
      },
      "mau": [
       "At t = 0, the bob is at the positive extreme position.",
       "The displacement–time graph is a sinusoidal graph.",
       "The object moves back and forth between −A and +A."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu các đại lượng từ phương trình",
       "en": "Reading quantities from an equation"
      },
      "mau": [
       "The amplitude is … centimetres.",
       "The initial phase is … radians.",
       "x equals A cos of omega t plus phi."
      ]
     },
     {
      "chucNang": {
       "vi": "Phân loại, so sánh",
       "en": "Classifying and comparing"
      },
      "mau": [
       "The motion of a clock pendulum is periodic, but the motion of a branch in the wind is not.",
       "This is a free oscillation because only internal forces act after the start."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả thí nghiệm con lắc, phân loại ví dụ dao động, đọc phương trình x = A cos(ωt + φ), mô tả đồ thị Hình 1.3, đọc bảng số liệu cảm biến, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the pendulum experiment, classify examples of oscillations, read the equation x = A cos(ωt + φ), describe the graph in Figure 1.3, read the sensor data table, play the crossword, the mystery boxes and the card game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Dao động cơ, dao động tuần hoàn, dao động tự do; đồ thị li độ – thời gian hình sin; phương trình x = A cos(ωt + φ): li độ, biên độ, pha, pha ban đầu; quỹ đạo dài 2A; liên hệ với chuyển động tròn đều.",
     "en": "Mechanical, periodic and free oscillations; the sinusoidal displacement–time graph; the equation x = A cos(ωt + φ): displacement, amplitude, phase, initial phase; path length 2A; the link with uniform circular motion."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả đồ thị và đọc phương trình trong làm việc cặp, nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to define, describe graphs and read equations in pair work, group work, reports and games."
    },
    "cognition": {
     "vi": "Từ quan sát thí nghiệm đến khái quát đặc điểm chung (dao động cơ); phân loại tuần hoàn – không tuần hoàn; liên hệ đồ thị với phương trình; suy luận hình học (hình chiếu của chuyển động tròn đều); nhận diện mẫu hình sin trong dữ liệu số.",
     "en": "From observing experiments to generalising the common feature (mechanical oscillation); classifying periodic and non-periodic motion; linking graphs to equations; geometric reasoning (the projection of uniform circular motion); recognising a sine pattern in digital data."
    },
    "culture": {
     "vi": "Thuyền nhấp nhô ở cảng An Thới (Phú Quốc), võng và chiếc đu, dây đàn ghi ta, pit-tông động cơ xe máy, con lắc đồng hồ treo tường.",
     "en": "Boats bobbing in An Thoi harbour (Phu Quoc), hammocks and swings, guitar strings, the piston in a motorbike engine, the pendulum of a wall clock."
    }
   },
   "phieu": {
    "tomTat": [
     "Mechanical oscillation is a back-and-forth motion about an equilibrium position. If the motion repeats itself after equal intervals of time, it is periodic motion.",
     "Simple harmonic motion (SHM) is a periodic motion in which the displacement of an object varies as a cosine (or sine) function of time. Its displacement–time graph is a sinusoidal graph.",
     "The equation of simple harmonic motion is x = A cos(ωt + φ), where x is the displacement, A is the amplitude (A > 0), (ωt + φ) is the phase at time t and φ is the initial phase (in rad). The path length is 2A."
    ],
    "viDu": {
     "de": "An object undergoes simple harmonic motion described by the equation x = 4 cos(2πt + π/3) (cm). Determine (a) the amplitude and the initial phase, (b) the phase and the displacement at t = 0.5 s.",
     "buoc": [
      "Step 1 – Compare with the standard form x = A cos(ωt + φ): A = 4 cm, ω = 2π rad/s, φ = π/3 rad.",
      "Step 2 – Find the phase at t = 0.5 s: ωt + φ = 2π × 0.5 + π/3 = π + π/3 = 4π/3 rad.",
      "Step 3 – Find the displacement: x = 4 cos(4π/3) = 4 × (−0.5) = −2 cm. The object is 2 cm from the equilibrium position, on the negative side."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A particle undergoes simple harmonic motion along a straight path 10 cm long. What is its amplitude?",
      "chon": [
       "5 cm",
       "−5 cm",
       "10 cm",
       "20 cm"
      ],
      "dung": 0,
      "dap": "A. The path length is 2A, so A = 10/2 = 5 cm (the amplitude is always positive)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "displacement",
        "li độ"
       ],
       [
        "amplitude",
        "biên độ"
       ],
       [
        "initial phase",
        "pha ban đầu"
       ],
       [
        "equilibrium position",
        "vị trí cân bằng"
       ]
      ],
      "dap": "1 – li độ; 2 – biên độ; 3 – pha ban đầu; 4 – vị trí cân bằng."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Simple harmonic motion is a ______ motion in which the displacement is a ______ (or sine) function of time. The maximum displacement is called the ______.",
      "dap": "periodic; cosine; amplitude."
     },
     {
      "loai": "dungSai",
      "de": "An object oscillates with x = 10 cos(4πt − π/6) (cm).",
      "y": [
       {
        "en": "The amplitude is 10 cm.",
        "dung": true
       },
       {
        "en": "The initial phase is π/6 rad.",
        "dung": false
       },
       {
        "en": "At t = 0, the displacement is about 8.7 cm.",
        "dung": true
       },
       {
        "en": "The object moves along a path 20 cm long.",
        "dung": true
       }
      ],
      "dap": "a True: A = 10 cm. b False: φ = −π/6 rad. c True: x = 10 cos(−π/6) = 10 × 0.866 ≈ 8.7 cm. d True: L = 2A = 20 cm."
     },
     {
      "loai": "tinh",
      "de": "An object undergoes SHM with x = 2 cos(4πt + π/2) (cm). Find (a) the amplitude and the initial phase, (b) the phase and the displacement at t = 2 s.",
      "dap": "(a) A = 2 cm, φ = π/2 rad. (b) Phase = 4π × 2 + π/2 = 8π + π/2 = 17π/2 rad; x = 2 cos(17π/2) = 2 cos(π/2) = 0: the object is at the equilibrium position."
     },
     {
      "loai": "tinh",
      "de": "The displacement of a simple pendulum is x = 40 cos(πt/2) (mm), as in Figure 1.3. Find the displacement at t = 0, t = 0.5 s and t = 2.0 s.",
      "dap": "t = 0: x = 40 mm (positive extreme position). t = 0.5 s: x = 40 cos(π/4) ≈ 28.3 mm. t = 2.0 s: x = 40 cos π = −40 mm (negative extreme position)."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the motion of a clock pendulum is periodic but the motion of a tree branch in the wind is not.",
      "dap": "The clock pendulum returns to the same position, moving in the same direction, after equal intervals of time. The wind changes all the time, so the branch does not repeat its motion after equal time intervals."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 1, Lesson 1 – Simple harmonic motion, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11). Công thức trong bản tài liệu đọc được bị mất, nên ví dụ mẫu và các câu tính được soạn lại cùng dạng (xác định A, φ; pha và li độ tại một thời điểm; đọc đồ thị li độ – thời gian) theo câu hỏi SGK tr.7–8; thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích. Mọi đáp số đã tính lại."
   },
   "docCongThuc": [
    [
     "x = A cos(ωt + φ)",
     "x equals A cos of omega t plus phi",
     "The equation of simple harmonic motion."
    ],
    [
     "ωt + φ",
     "omega t plus phi",
     "The phase of the oscillation at time t, in radians."
    ],
    [
     "φ",
     "phi",
     "The initial phase: the phase at t = 0."
    ],
    [
     "−A ≤ x ≤ A",
     "x is between minus A and plus A",
     "The displacement never exceeds the amplitude."
    ],
    [
     "L = 2A",
     "L equals two A",
     "The path length is twice the amplitude."
    ],
    [
     "x = 2 cos(4πt + π/2)",
     "x equals two cos of four pi t plus pi over two",
     "The textbook example on page 7."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được thế nào là dao động cơ, dao động tuần hoàn, dao động tự do; lấy được ví dụ thực tế.",
      "en": "States what mechanical, periodic and free oscillations are; gives real examples."
     },
     {
      "vi": "Mô tả được đồ thị li độ – thời gian hình sin; nêu được định nghĩa dao động điều hoà.",
      "en": "Describes the sinusoidal displacement–time graph; states the definition of simple harmonic motion."
     },
     {
      "vi": "Xác định được biên độ, pha ban đầu, pha và li độ từ phương trình hoặc đồ thị; tính được biên độ từ chiều dài quỹ đạo.",
      "en": "Finds the amplitude, initial phase, phase and displacement from an equation or a graph; finds the amplitude from the path length."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: oscillation, equilibrium position, displacement, amplitude, initial phase, sinusoidal graph.",
      "en": "Uses the key words correctly: oscillation, equilibrium position, displacement, amplitude, initial phase, sinusoidal graph."
     },
     {
      "vi": "Đọc được phương trình “x equals A cos of omega t plus phi” và mô tả đồ thị bằng câu “At t = 0, the bob is at …”.",
      "en": "Reads the equation “x equals A cos of omega t plus phi” and describes a graph with “At t = 0, the bob is at …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Định nghĩa dao động điều hoà bằng tiếng Anh.",
      "en": "Define simple harmonic motion in English."
     },
     {
      "vi": "Cho x = 6 cos(πt + π/3) (cm). Nêu biên độ, pha ban đầu và tính li độ tại t = 0. (Đáp số: 6 cm; π/3 rad; 3 cm)",
      "en": "Given x = 6 cos(πt + π/3) (cm), state the amplitude and the initial phase and find the displacement at t = 0. (Answer: 6 cm; π/3 rad; 3 cm)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của amplitude, displacement, equilibrium position.",
      "en": "Give the Vietnamese meaning of amplitude, displacement and equilibrium position."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Chuyển động nào lặp đi lặp lại quanh một vị trí? (6 phút)",
     "en": "Activity 1. Warm-up: which motions repeat around a fixed position? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Đặt vấn đề từ thực tế",
     "en": "Posing a problem from real life"
    },
    "mucTieu": {
     "vi": "Tạo hứng thú, nhận ra nhiều vật chuyển động qua lại; làm quen từ vựng; nắm mục tiêu, năng lực số và AI của bài.",
     "en": "Get interested and notice many objects moving back and forth; meet the key words; know the objectives, digital skills and AI goals."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.1.NC1b, 1.3.NC1a, 3.1.NC1b, khung AI NLc, NLd; bảng 12 từ khoá Lesson 1; câu hỏi mở bài SGK tr.6 (dây đàn, chiếc đu, pit-tông); ô chữ 4 hàng, từ khoá SINE.",
     "en": "Objectives; digital skills 1.1.NC1b, 1.3.NC1a, 3.1.NC1b and AI goals NLc, NLd; the 12 key words of Lesson 1; the opening question on page 6 (guitar string, swing, piston); a 4-row crossword with the keyword SINE."
    },
    "sanPham": {
     "vi": "Câu trả lời “các vật chuyển động qua lại quanh một vị trí”; từ khoá SINE; câu hỏi “dao động có đặc điểm gì?”.",
     "en": "The answer “the objects move back and forth about a position”; the keyword SINE; the question “what are the features of an oscillation?”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu chương I và bài học, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4); chiếu ví dụ/video khởi động, hỏi “What do these motions have in common?” (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces Chapter I and the lesson, the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T shows the warm-up examples or video and asks “What do these motions have in common?” (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Good morning, class. Welcome to Physics 11. Today we start Chapter I: Oscillations.",
        "Chào cả lớp. Chào mừng các em đến với Vật lí 11. Hôm nay chúng ta bắt đầu Chương I: Dao động."
       ],
       [
        "Take two minutes to read the third column silently.",
        "Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "What do these motions have in common?",
        "Các chuyển động này có điểm gì chung?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; quan sát ví dụ, thảo luận cặp, chọn đáp án; các đội giải ô chữ bằng tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat after T; they watch the examples, discuss in pairs and choose an answer; teams solve the crossword in English.",
      "noi": [
       [
        "Listen and repeat: oscillation, equilibrium, amplitude.",
        "Nghe và nhắc lại: oscillation, equilibrium, amplitude."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời ngắn bằng tiếng Anh (“They move back and forth”); đội đoán đúng từ khoá được thưởng điểm.",
      "en": "Some Ss answer in short English sentences (“They move back and forth”); the team that guesses the keyword gets bonus points.",
      "noi": [
       [
        "They move back and forth about a fixed position.",
        "Chúng chuyển động qua lại quanh một vị trí cố định."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: những chuyển động như vậy gọi là dao động cơ; từ khoá SINE gợi ý hình dạng đồ thị sẽ học – dẫn vào bài.",
      "en": "T concludes: such motions are called mechanical oscillations; the keyword SINE hints at the shape of the graph we will study – this leads into the lesson.",
      "noi": [
       [
        "These motions are called oscillations. Let's find out their features.",
        "Những chuyển động này gọi là dao động. Cùng tìm hiểu đặc điểm của chúng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Dao động cơ. Dao động tự do (27 phút)",
     "en": "Activity 2.1. Mechanical oscillation. Free oscillation (27 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 27,
    "phuongPhap": {
     "vi": "Thí nghiệm theo nhóm với dụng cụ đơn giản",
     "en": "Group experiment with simple equipment"
    },
    "mucTieu": {
     "vi": "Thực hiện được thí nghiệm đơn giản tạo ra dao động; nêu được dao động cơ, dao động tuần hoàn, dao động tự do và lấy ví dụ thực tế.",
     "en": "Do a simple experiment that produces oscillations; state what mechanical, periodic and free oscillations are and give real examples."
    },
    "noiDung": {
     "vi": "Thí nghiệm Hình 1.1 (con lắc lò xo, con lắc đơn): vị trí cân bằng, đặc điểm chung; khái niệm dao động cơ, dao động toàn phần, tuần hoàn – không tuần hoàn; dao động tự do; góc thí nghiệm PhET và video thật.",
     "en": "The experiment in Figure 1.1 (spring pendulum, simple pendulum): equilibrium position, common feature; mechanical oscillation, one complete oscillation, periodic and non-periodic motion; free oscillation; the PhET and real-video experiment corner."
    },
    "sanPham": {
     "vi": "Phiếu học tập điền vị trí cân bằng và đặc điểm chung; bảng phân loại ví dụ tuần hoàn – không tuần hoàn; ví dụ dao động tự do của nhóm.",
     "en": "The worksheet with the equilibrium positions and the common feature; the table sorting periodic and non-periodic examples; each group's example of a free oscillation."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm thí nghiệm (hoặc cho nhóm làm) với hai con lắc, giao phiếu: “Where is the equilibrium position? What is the common feature?” (slide 7); giao phân loại ví dụ (slide 8); giao tìm ví dụ dao động tự do (slide 9); slide 10: mô phỏng PhET và video thật.",
      "en": "T does the experiment (or groups do it) with the two pendulums and gives the worksheet: “Where is the equilibrium position? What is the common feature?” (slide 7); T asks Ss to sort examples (slide 8) and to find examples of free oscillations (slide 9); slide 10: the PhET simulation and the real video.",
      "noi": [
       [
        "Pull the mass down a little and let it go. Watch carefully.",
        "Kéo vật xuống một chút rồi thả ra. Quan sát kĩ."
       ],
       [
        "Where is the equilibrium position?",
        "Vị trí cân bằng ở đâu?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm thí nghiệm, điền phiếu; thảo luận cặp phân loại ví dụ; tìm ví dụ dao động tự do (có thể tìm ảnh, video trên điện thoại – 1.1.NC1b).",
      "en": "Groups do the experiment and fill in the worksheet; pairs sort the examples; they find examples of free oscillations (they may search for photos or videos on a phone – 1.1.NC1b).",
      "noi": [
       [
        "Is this motion periodic or not? Why?",
        "Chuyển động này có tuần hoàn không? Vì sao?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm báo cáo: vị trí cân bằng của con lắc lò xo (lò xo dãn sao cho lực đàn hồi cân bằng trọng lực), của con lắc đơn (dây treo thẳng đứng); đặc điểm chung: chuyển động qua lại quanh vị trí cân bằng.",
      "en": "Group members report: the equilibrium position of the spring pendulum (the spring is stretched so that the elastic force balances the weight) and of the simple pendulum (the string is vertical); the common feature: a back-and-forth motion about the equilibrium position.",
      "noi": [
       [
        "The common feature is that the objects move back and forth about the equilibrium position.",
        "Đặc điểm chung là các vật chuyển động qua lại quanh vị trí cân bằng."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt khái niệm dao động cơ, dao động tuần hoàn (dao động tuần hoàn đơn giản nhất là dao động điều hoà), dao động tự do.",
      "en": "T sums up mechanical oscillation, periodic motion (the simplest periodic motion is simple harmonic motion) and free oscillation.",
      "noi": [
       [
        "The simplest periodic oscillation is simple harmonic motion.",
        "Dao động tuần hoàn đơn giản nhất là dao động điều hoà."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập nhận biết dao động (12 phút)",
     "en": "Activity 3.1. Practice: recognising oscillations (12 min)"
    },
    "slide": [
     11,
     11
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D",
     "en": "A–B–C–D answer cards"
    },
    "mucTieu": {
     "vi": "Củng cố cách xác định biên độ, pha ban đầu, li độ; phân biệt các khái niệm.",
     "en": "Practise finding the amplitude, initial phase and displacement; tell the concepts apart."
    },
    "noiDung": {
     "vi": "Câu 1, Câu 4 phần Vận dụng của PPT; 5 hộp quà trả lời ngắn; 6 câu đúng/sai.",
     "en": "Questions 1 and 4 from the Application part of the PowerPoint; 5 short-answer mystery boxes; 6 true-or-false statements."
    },
    "sanPham": {
     "vi": "Đáp án trên bảng con; điểm của các đội.",
     "en": "Answers on mini whiteboards; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu câu hỏi, chia 4 đội, nêu luật (+1 điểm trả lời tiếng Việt, +2 điểm tiếng Anh).",
      "en": "T shows the questions, makes 4 teams and gives the rules (+1 point for a Vietnamese answer, +2 points for an English answer).",
      "noi": [
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân rồi thống nhất trong đội, ghi đáp án lên bảng con.",
      "en": "Ss work alone, then agree in their team and write the answer on a mini whiteboard.",
      "noi": [
       [
        "You have thirty seconds. Write your answer.",
        "Các em có ba mươi giây. Viết đáp án."
       ]
      ]
     },
     "baoCao": {
      "vi": "Các đội giơ bảng, giải thích ngắn.",
      "en": "Teams show their boards and explain briefly.",
      "noi": [
       [
        "The answer is A, because the path length is two A.",
        "Đáp án là A, vì chiều dài quỹ đạo bằng 2A."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: biên độ không âm; pha ban đầu có dấu; máy tính phải để chế độ rad.",
      "en": "T corrects common mistakes: the amplitude is never negative; the initial phase has a sign; calculators must be in radian mode.",
      "noi": [
       [
        "Remember: the amplitude is always positive.",
        "Nhớ: biên độ luôn dương."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Dao động điều hoà (20 phút)",
     "en": "Activity 2.2. Simple harmonic motion (20 min)"
    },
    "slide": [
     12,
     18
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Quan sát đồ thị, khái quát thành phương trình; trao đổi cặp",
     "en": "Observing graphs, generalising into an equation; pair discussion"
    },
    "mucTieu": {
     "vi": "Mô tả được đồ thị li độ – thời gian của con lắc lò xo có dạng hình sin. Nêu được phương trình x = A cos(ωt + φ), ý nghĩa của li độ, biên độ, pha, pha ban đầu; định nghĩa dao động điều hoà; xác định các đại lượng từ phương trình, đồ thị, chiều dài quỹ đạo. Giải thích được hình chiếu của chuyển động tròn đều lên một đường kính là dao động điều hoà (A = R); tổ chức dữ liệu số, nhận diện mẫu hình sin, mô tả hệ thống AI giả lập dao động.",
     "en": "Describe the displacement–time graph of a spring pendulum as a sinusoidal graph. State the equation x = A cos(ωt + φ) and the meaning of displacement, amplitude, phase and initial phase; define SHM; find these quantities from an equation, a graph or a path length. Explain that the projection of uniform circular motion onto a diameter is SHM (A = R); organise digital data, recognise a sine pattern and describe a simple AI system that models oscillations."
    },
    "noiDung": {
     "vi": "Hình 1.2: vị trí của vật ở các thời điểm t₁, 2t₁, …; đường cong hình sin; biên độ A; một dao động toàn phần. Phương trình (1.1); câu hỏi SGK x = 2cos(4πt + π/2) cm; hoạt động Hình 1.3 (con lắc đơn, mm); câu hỏi pit-tông 16 cm (Hình 1.4). Hình 1.6, 1.7 (bóng của vật quay tròn và quả cầu con lắc lò xo trùng nhau); Em có biết – cảm biến khoảng cách (Hình 1.5); bảng số liệu cảm biến mẫu, xác định A, chu kì, viết phương trình; sơ đồ đầu vào → mô hình → hiển thị.",
     "en": "Figure 1.2: the position of the mass at times t₁, 2t₁, …; the sinusoidal curve; the amplitude A; one complete oscillation. Equation (1.1); the textbook question x = 2 cos(4πt + π/2) cm; the Figure 1.3 activity (simple pendulum, mm); the 16 cm piston question (Figure 1.4). Figures 1.6 and 1.7 (the shadows of a rotating object and a spring-pendulum ball move together); Did you know – the motion sensor (Figure 1.5); a sample sensor data table: find A and the period and write the equation; the diagram input → model → display."
    },
    "sanPham": {
     "vi": "Phác hoạ đồ thị hình sin trong vở, ghi chú +A, −A, O. Bảng các đại lượng trong vở; lời giải: A = 2 cm, φ = π/2, pha 17π/2, x = 0; x = 40 mm, ≈ 28 mm, −40 mm; A = 8 cm. Câu trả lời A = R, ω = tốc độ góc; phương trình x = 30cos(πt) mm từ bảng số liệu; sơ đồ khối hệ thống AI 3 phần.",
     "en": "A sketch of the sine graph in notebooks, labelled +A, −A, O. The table of quantities in notebooks; answers: A = 2 cm, φ = π/2, phase 17π/2, x = 0; x = 40 mm, ≈ 28 mm, −40 mm; A = 8 cm. The answers A = R, ω = angular speed; the equation x = 30 cos(πt) mm from the data table; a 3-part block diagram of the AI system."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 1.2 (slide 12), hỏi “What is the shape of the curve?”. GV nêu phương trình (slide 13), giao cặp làm câu hỏi SGK (slide 14), nhóm đọc đồ thị Hình 1.3 (slide 15), cá nhân làm câu pit-tông (slide 16). GV chiếu Hình 1.6 và mô tả Hình 1.7 (có thể mở lại video slide 10), hỏi “What is the projection of M?” (slide 17); phát bảng số liệu cảm biến in sẵn, giao nhóm tìm A, chu kì, viết phương trình và vẽ sơ đồ hệ thống (slide 18).",
      "en": "T shows Figure 1.2 (slide 12) and asks “What is the shape of the curve?”. T gives the equation (slide 13); pairs do the textbook question (slide 14); groups read Figure 1.3 (slide 15); individuals do the piston question (slide 16). T shows Figure 1.6 and describes Figure 1.7 (the video on slide 10 can be replayed) and asks “What is the projection of M?” (slide 17); T hands out the printed sensor data and asks groups to find A and the period, write the equation and draw the system diagram (slide 18).",
      "noi": [
       [
        "Look at the positions of the mass at different times. What is the shape of the curve?",
        "Quan sát vị trí của vật ở các thời điểm khác nhau. Đường cong có dạng gì?"
       ],
       [
        "x equals A cos of omega t plus phi. Let's name each quantity.",
        "x bằng A cos của omega t cộng phi. Cùng gọi tên từng đại lượng."
       ],
       [
        "Point M moves around the circle at constant speed. How does its shadow Q move?",
        "Điểm M chuyển động tròn đều. Bóng Q của nó chuyển động thế nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, phác hoạ đồ thị, đánh dấu vị trí biên và vị trí cân bằng. Học sinh so sánh với dạng chuẩn, dùng máy tính chế độ rad, đọc toạ độ trên đồ thị, vẽ sơ đồ quỹ đạo pit-tông. Học sinh lập luận hình học (x = OQ = OM cos(ωt + φ)); nhóm đọc bảng số liệu (1.3.NC1a), nhận ra mẫu hình sin, vẽ sơ đồ khối (NLd).",
      "en": "Ss observe, sketch the graph and mark the extreme positions and the equilibrium position. Ss compare with the standard form, use calculators in radian mode, read values from the graph and sketch the piston's path. Ss reason geometrically (x = OQ = OM cos(ωt + φ)); groups read the data table (1.3.NC1a), spot the sine pattern and draw the block diagram (NLd).",
      "noi": [
       [
        "Mark plus A, minus A and O on your sketch.",
        "Đánh dấu +A, −A và O trên hình vẽ."
       ],
       [
        "Set your calculator to radians.",
        "Chuyển máy tính sang chế độ rađian."
       ],
       [
        "Find the largest value of x in the table.",
        "Tìm giá trị lớn nhất của x trong bảng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh mô tả bằng tiếng Anh: “The graph is a sinusoidal graph.” Đại diện cặp/nhóm trình bày lời giải, đọc kết quả bằng tiếng Anh (“The amplitude is two centimetres”). Nhóm trình bày phương trình tìm được và sơ đồ “position data → sine model → graph on screen”.",
      "en": "One student describes it in English: “The graph is a sinusoidal graph.” Pairs and groups present their answers and read the results in English (“The amplitude is two centimetres”). Groups present their equation and the diagram “position data → sine model → graph on screen”.",
      "noi": [
       [
        "The displacement–time graph is a sine curve.",
        "Đồ thị li độ – thời gian là một đường hình sin."
       ],
       [
        "At t equals zero, the bob is at the positive extreme position.",
        "Tại t = 0, vật ở vị trí biên dương."
       ],
       [
        "The input is position data, the model is a sine function and the output is a graph.",
        "Đầu vào là dữ liệu vị trí, mô hình là hàm sin, đầu ra là đồ thị."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: đồ thị li độ – thời gian của con lắc là đường hình sin; dẫn sang tiết 2: viết phương trình. GV chốt định nghĩa dao động điều hoà, A > 0, −A ≤ x ≤ A, quỹ đạo dài 2A; lưu ý đơn vị mm ở Hình 1.3. GV chốt: A = R, ω bằng tốc độ góc, pha bằng góc hợp bởi OM với Ox; phần mềm/AI có thể tự khớp đường hình sin để tìm A và chu kì, nhưng con người phải kiểm tra.",
      "en": "T concludes: the displacement–time graph of the pendulum is a sine curve; next period: writing its equation. T sums up the definition of SHM, A > 0, −A ≤ x ≤ A and the path length 2A; T points out the unit mm in Figure 1.3. T concludes: A = R, ω equals the angular speed and the phase is the angle between OM and Ox; software or AI can fit a sine curve automatically to find A and the period, but people must check it.",
      "noi": [
       [
        "Next time, we will write the equation of this curve.",
        "Tiết sau ta sẽ viết phương trình của đường cong này."
       ],
       [
        "The path length is twice the amplitude.",
        "Chiều dài quỹ đạo bằng hai lần biên độ."
       ],
       [
        "The amplitude equals the radius of the circle.",
        "Biên độ bằng bán kính đường tròn."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập về phương trình dao động điều hoà (10 phút)",
     "en": "Activity 3.2. Practice: the equation of simple harmonic motion (10 min)"
    },
    "slide": [
     19,
     20
    ],
    "tiet": 2,
    "phut": 10,
    "phuongPhap": {
     "vi": "Cá nhân rồi trao đổi cặp",
     "en": "Individual work, then pair discussion"
    },
    "mucTieu": {
     "vi": "Củng cố cách xác định biên độ, pha ban đầu, li độ; phân biệt các khái niệm.",
     "en": "Practise finding the amplitude, initial phase and displacement; tell the concepts apart."
    },
    "noiDung": {
     "vi": "Câu 1, Câu 4 phần Vận dụng của PPT; 5 hộp quà trả lời ngắn; 6 câu đúng/sai.",
     "en": "Questions 1 and 4 from the Application part of the PowerPoint; 5 short-answer mystery boxes; 6 true-or-false statements."
    },
    "sanPham": {
     "vi": "Đáp án trên bảng con; điểm của các đội.",
     "en": "Answers on mini whiteboards; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu câu hỏi, chia 4 đội, nêu luật (+1 điểm trả lời tiếng Việt, +2 điểm tiếng Anh).",
      "en": "T shows the questions, makes 4 teams and gives the rules (+1 point for a Vietnamese answer, +2 points for an English answer).",
      "noi": [
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân rồi thống nhất trong đội, ghi đáp án lên bảng con.",
      "en": "Ss work alone, then agree in their team and write the answer on a mini whiteboard.",
      "noi": [
       [
        "You have thirty seconds. Write your answer.",
        "Các em có ba mươi giây. Viết đáp án."
       ]
      ]
     },
     "baoCao": {
      "vi": "Các đội giơ bảng, giải thích ngắn.",
      "en": "Teams show their boards and explain briefly.",
      "noi": [
       [
        "The answer is A, because the path length is two A.",
        "Đáp án là A, vì chiều dài quỹ đạo bằng 2A."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: biên độ không âm; pha ban đầu có dấu; máy tính phải để chế độ rad.",
      "en": "T corrects common mistakes: the amplitude is never negative; the initial phase has a sign; calculators must be in radian mode.",
      "noi": [
       [
        "Remember: the amplitude is always positive.",
        "Nhớ: biên độ luôn dương."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (15 phút)",
     "en": "Activity 4. Application and summary (15 min)"
    },
    "slide": [
     21,
     25
    ],
    "tiet": 2,
    "phut": 15,
    "phuongPhap": {
     "vi": "Trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Exchanging products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Vận dụng mô tả dao động của con lắc đồng hồ, pit-tông, thuyền trên sóng; nhận ra dao động nào gần đúng là điều hoà. Hệ thống kiến thức và từ vựng; giao sơ đồ tư duy số và nhiệm vụ chuẩn bị Bài 2.",
     "en": "Describe the oscillations of a clock pendulum, a piston and a boat on waves; recognise which ones are nearly simple harmonic. Sum up the knowledge and vocabulary; set the digital mind map and the preparation for Lesson 2."
    },
    "noiDung": {
     "vi": "Em có thể (SGK tr.9): pit-tông, con lắc đồng hồ; ví dụ địa phương: thuyền ở cảng An Thới. Ghép thẻ 10 thuật ngữ; Em đã học; phiếu ra lớp; nhiệm vụ về nhà (SBT, sơ đồ tư duy số 3.1.NC1b, tìm video dao động tự do 1.1.NC1b, đọc trước Bài 2).",
     "en": "“You can” box (page 9): the piston, the clock pendulum; a local example: boats in An Thoi harbour. Match 10 terms; What we have learnt; the exit ticket; homework (workbook, digital mind map 3.1.NC1b, find videos of free oscillations 1.1.NC1b, read Lesson 2)."
    },
    "sanPham": {
     "vi": "Lời mô tả 1 phút của học sinh. Kết quả ghép thẻ; phiếu ra lớp; học sinh ghi nhiệm vụ về nhà.",
     "en": "A 1-minute description by a student. Card-matching results; exit tickets; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao: chọn một ví dụ, mô tả vị trí cân bằng, vị trí biên, có tuần hoàn không. GV mời học sinh ghép thẻ (slide 22) – kiểm tra nhanh từ khoá của slide Từ vựng; chiếu tổng kết (slide 23), giao nhiệm vụ về nhà (slide 24).",
      "en": "T asks Ss to choose an example and describe its equilibrium position and extreme positions and say whether it is periodic. T invites Ss to match the cards (slide 22) as a quick check of the key words from the vocabulary slide; T shows the summary (slide 23) and gives the homework (slide 24).",
      "noi": [
       [
        "Choose one example and describe it in one minute.",
        "Chọn một ví dụ và mô tả trong một phút."
       ],
       [
        "Who wants to come to the board and match the cards?",
        "Em nào xung phong lên bảng ghép thẻ?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Cặp thảo luận, dùng mẫu câu ở bảng từ vựng. Học sinh ghép thẻ, đọc to thuật ngữ; làm phiếu ra lớp 2 phút.",
      "en": "Pairs discuss and use the sentence frames on the vocabulary slide. Ss match the cards and read the terms aloud; they do the 2-minute exit ticket.",
      "noi": [
       [
        "Use the sentence frames on your vocabulary list.",
        "Dùng mẫu câu trong bảng từ vựng."
       ],
       [
        "Define simple harmonic motion in English.",
        "Định nghĩa dao động điều hoà bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "1–2 học sinh trình bày. Học sinh đọc phần Em đã học và phương trình bằng tiếng Anh.",
      "en": "One or two Ss present. Ss read the summary and the equation in English.",
      "noi": [
       [
        "The pendulum moves back and forth about the vertical position.",
        "Quả lắc chuyển động qua lại quanh vị trí thẳng đứng."
       ],
       [
        "x equals A cos of omega t plus phi.",
        "x bằng A cos của omega t cộng phi."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, nhấn mạnh: nhiều dao động thực tế chỉ gần đúng là điều hoà. GV tổng kết, giao nhiệm vụ, chào lớp (slide 25).",
      "en": "T gives feedback and stresses that many real oscillations are only approximately simple harmonic. T sums up, gives the homework and says goodbye (slide 25).",
      "noi": [
       [
        "Many real oscillations are only nearly simple harmonic.",
        "Nhiều dao động thực tế chỉ gần đúng là điều hoà."
       ],
       [
        "That's all for today. See you in Lesson 2.",
        "Hôm nay đến đây thôi. Hẹn gặp lại ở Bài 2."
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
    "vi": "Chương I. Dao động",
    "en": "Chapter I. Oscillations"
   },
   "tieu": {
    "vi": "Bài 1. Dao động điều hoà",
    "en": "Lesson 1. Simple harmonic motion"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 11",
      "en": "Physics 11"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 1 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 1 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Welcome to Physics 11.",
     "Chào cả lớp. Chào mừng các em đến với Vật lí 11."
    ],
    [
     "Our first chapter is about oscillations, and today we study Lesson 1: Simple harmonic motion.",
     "Chương đầu tiên nói về dao động, và hôm nay chúng ta học Bài 1: Dao động điều hoà."
    ],
    [
     "We will watch pendulums move and find the equation of their motion.",
     "Chúng ta sẽ quan sát con lắc chuyển động và tìm phương trình chuyển động của chúng."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 6, please.",
     "Các em mở sách trang 6."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "oscillation",
     "/ˌɒsɪˈleɪʃn/",
     "dao động"
    ],
    [
     "simple harmonic motion",
     "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "dao động điều hoà"
    ],
    [
     "chapter",
     "/ˈtʃæptə(r)/",
     "chương"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đặt vấn đề từ thực tế — Bài 2 tiết (Phụ lục III: tuần 1, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Những đặc điểm của dao động cơ, góc thí nghiệm, II.1 Đồ thị (slide 1–12). Tiết 2: II.2 Phương trình, câu hỏi SGK, Hình 1.3, pit-tông, II.3 Liên hệ với chuyển động tròn đều, hoạt động năng lực số/AI, luyện tập, vận dụng, củng cố (slide 13–25). Đây là bài đầu tiên của Vật lí 11: dành 1–2 phút giới thiệu cách học song ngữ (bảng từ để trên bàn, trả lời tiếng Anh được 2 điểm)."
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
       "vi": "**Kiến thức:** Thực hiện được thí nghiệm đơn giản tạo ra dao động; mô tả được một số ví dụ thực tế về dao động, dao động tuần hoàn, dao động tự do.",
       "en": "**Knowledge:** Do a simple experiment that produces oscillations; describe some real examples of oscillations, periodic motion and free oscillations."
      },
      {
       "vi": "**Kiến thức:** Dùng đồ thị li độ – thời gian có dạng hình sin (tạo ra bằng thí nghiệm hoặc hình vẽ cho trước), nêu được định nghĩa dao động điều hoà và ý nghĩa của li độ, biên độ, pha, pha ban đầu.",
       "en": "**Knowledge:** Use a sinusoidal displacement–time graph (from an experiment or a given figure) to define simple harmonic motion and explain displacement, amplitude, phase and initial phase."
      },
      {
       "vi": "**Năng lực:** Xác định được biên độ, pha ban đầu, pha và li độ từ phương trình x = A cos(ωt + φ) hoặc từ đồ thị; giải thích được mối liên hệ giữa dao động điều hoà và chuyển động tròn đều.",
       "en": "**Skills:** Find the amplitude, initial phase, phase and displacement from the equation x = A cos(ωt + φ) or from a graph; explain the link between SHM and uniform circular motion."
      },
      {
       "vi": "**Phẩm chất:** Chăm chỉ, hợp tác khi làm thí nghiệm; trung thực khi ghi số liệu.",
       "en": "**Attitudes:** Work hard and cooperate in experiments; be honest when recording data."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Những đặc điểm của dao động cơ · II. Dao động điều hoà (đồ thị, phương trình, liên hệ với chuyển động tròn đều)",
      "en": "Outline: I. Features of mechanical oscillations · II. Simple harmonic motion (graph, equation, link with uniform circular motion)"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can define simple harmonic motion and read its equation.",
     "Cuối bài, các em định nghĩa được dao động điều hoà và đọc được phương trình của nó."
    ],
    [
     "You will also see why a shadow of a rotating ball moves like a pendulum.",
     "Các em cũng sẽ thấy vì sao bóng của một quả cầu quay tròn lại chuyển động giống con lắc."
    ]
   ],
   "hoiGV": [
    [
     "Can you name an object that moves back and forth?",
     "Em kể tên một vật chuyển động qua lại được không?",
     "A swing, a pendulum, a guitar string (chiếc đu, con lắc, dây đàn)."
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
     "objective",
     "/əbˈdʒektɪv/",
     "mục tiêu"
    ],
    [
     "equation",
     "/ɪˈkweɪʒn/",
     "phương trình"
    ],
    [
     "experiment",
     "/ɪkˈsperɪmənt/",
     "thí nghiệm"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của Chương trình Vật lí 2018 (chủ đề Dao động), chỉ lấy phần thuộc Bài 1; các định nghĩa chu kì, tần số, tần số góc, độ lệch pha để Bài 2. Ý “Em có thể” của SGK tr.9 (pit-tông, con lắc đồng hồ) đưa vào slide 16, 21."
  },
  {
   "phut": 2,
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
         "vi": "1.1.NC1b",
         "en": "1.1.NC1b"
        },
        {
         "vi": "Tìm kiếm có chọn lọc dữ liệu, hình ảnh, video về các ví dụ dao động tự do trong thực tế.",
         "en": "Search carefully for data, photos and videos of free oscillations in real life."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức dữ liệu số thu được từ thí nghiệm (vị trí theo thời gian, biên độ, chu kì) thành bảng thông số dao động.",
         "en": "Organise digital data from an experiment (position against time, amplitude, period) into a table of oscillation parameters."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo sản phẩm số: sơ đồ tư duy hệ thống hoá biên độ, pha dao động, pha ban đầu.",
         "en": "Make a digital product: a mind map of amplitude, phase and initial phase."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Biết phần mềm có thuật toán (hoặc công cụ AI cơ bản) có thể tự xác định biên độ và chu kì từ dữ liệu thí nghiệm.",
         "en": "Know that software with an algorithm (or a basic AI tool) can find the amplitude and the period from experimental data automatically."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả hệ thống AI giả lập dao động: dữ liệu vị trí (đầu vào) → mô hình toán học hình sin → kết quả hiển thị.",
         "en": "Describe a simple AI system that models oscillations: position data (input) → sine model → displayed result."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận biết khả năng của AI trong nhận diện mẫu (đồ thị hình sin) và tự động xác định các đặc trưng dao động từ dữ liệu số.",
      "en": "AI goal: see how AI can recognise a pattern (a sine graph) and find the features of an oscillation from digital data automatically."
     }
    }
   ],
   "giang": [
    [
     "A motion sensor can record the position of a pendulum many times every second.",
     "Cảm biến khoảng cách có thể ghi vị trí của con lắc nhiều lần mỗi giây."
    ],
    [
     "A computer can then find the sine curve that fits the data best.",
     "Sau đó máy tính có thể tìm đường hình sin khớp nhất với số liệu."
    ]
   ],
   "hoiGV": [
    [
     "How can a computer know that a graph is a sine curve?",
     "Làm sao máy tính biết một đồ thị là đường hình sin?",
     "It compares the data with a sine model and checks how well they fit (so sánh số liệu với mô hình hình sin và kiểm tra độ khớp)."
    ]
   ],
   "tu": [
    [
     "motion sensor",
     "/ˈməʊʃn ˈsensə(r)/",
     "cảm biến chuyển động, cảm biến khoảng cách"
    ],
    [
     "pattern",
     "/ˈpætn/",
     "mẫu, quy luật"
    ],
    [
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ]
   ],
   "meo": "Bảng lấy đúng mã năng lực số và khung 3439 trong Phụ lục III (Bài 1: 1.1.NC1b, 1.3.NC1a, 3.1.NC1b; NLc, NLd). Hoạt động cụ thể: slide 9 (tìm ví dụ dao động tự do – 1.1), slide 18 (bảng số liệu cảm biến, sơ đồ hệ thống AI – 1.3, NLc, NLd), slide 24 (sơ đồ tư duy số – 3.1)."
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
        "oscillation",
        "dao động",
        "The oscillation repeats at regular intervals."
       ],
       [
        "periodic motion",
        "chuyển động tuần hoàn",
        "Periodic motion is motion that repeats itself after equal intervals of time."
       ],
       [
        "simple harmonic motion (SHM)",
        "dao động điều hoà",
        "Simple harmonic motion (SHM) is a periodic motion in which the displacement varies sinusoidally with time."
       ],
       [
        "equilibrium position",
        "vị trí cân bằng",
        "The object passes through the equilibrium position."
       ],
       [
        "displacement",
        "li độ",
        "Displacement is measured from the equilibrium position and can be positive or negative."
       ],
       [
        "amplitude",
        "biên độ",
        "The amplitude is the maximum displacement of the oscillating object from its equilibrium position."
       ],
       [
        "period",
        "chu kì",
        "The period is the time taken for one complete oscillation."
       ],
       [
        "frequency",
        "tần số",
        "The frequency is the number of complete oscillations per second."
       ],
       [
        "phase",
        "pha",
        "The two oscillations have different phases."
       ],
       [
        "initial phase",
        "pha ban đầu",
        "The initial phase determines the starting position."
       ],
       [
        "sinusoidal graph",
        "đồ thị hình sin",
        "The displacement–time graph of an object in simple harmonic motion is a sinusoidal graph."
       ],
       [
        "uniform circular motion",
        "chuyển động tròn đều",
        "Simple harmonic motion can be modelled using uniform circular motion."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Dao động cơ là chuyển động qua lại quanh vị trí cân bằng.”",
       "en": "Useful language: “Mechanical oscillation is a back-and-forth motion about an equilibrium position.”"
      },
      {
       "vi": "Mẫu câu: “Biên độ là … xentimét; pha ban đầu là … rađian.”",
       "en": "Useful language: “The amplitude is … centimetres; the initial phase is … radians.”"
      },
      {
       "vi": "Mẫu câu: “Tại t = 0, vật ở vị trí biên dương.”",
       "en": "Useful language: “At t = 0, the object is at the positive extreme position.”"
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
     "Listen and repeat: oscillation, equilibrium, amplitude, sinusoidal.",
     "Nghe và nhắc lại: oscillation, equilibrium, amplitude, sinusoidal."
    ],
    [
     "You don't have to learn them by heart now. Keep the list on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Để bảng từ trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “li độ”?",
     "Từ nào có nghĩa là “li độ”?",
     "Displacement."
    ],
    [
     "Can the displacement be negative? Can the amplitude be negative?",
     "Li độ có âm được không? Biên độ có âm được không?",
     "Displacement can be negative; amplitude is always positive (li độ có thể âm; biên độ luôn dương)."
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
     "oscillation",
     "/ˌɒsɪˈleɪʃn/",
     "dao động"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "(sự) cân bằng"
    ],
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "sinusoidal",
     "/ˌsaɪnəˈsɔɪdl/",
     "(dạng) hình sin"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 1): phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (oscillation /ˌɒsɪˈleɪʃn/, equilibrium /ˌiːkwɪˈlɪbriəm/, sinusoidal /ˌsaɪnəˈsɔɪdl/); không dịch cả bảng, không bắt học thuộc. Lưu ý: trong dao động, displacement dịch là “li độ” (khác “độ dịch chuyển” ở lớp 10 chỉ về cách dùng). Period, frequency học kĩ ở Bài 2 – hôm nay chỉ làm quen. Cuối bài kiểm tra nhanh bằng ghép thẻ (slide 22). Bảng lấy đúng 12 từ của tài liệu."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Chuyển động nào lặp đi lặp lại quanh một vị trí?",
    "en": "Period 1 · Activity 1. Warm-up: which motions repeat around a fixed position?"
   },
   "tieu": {
    "vi": "Quan sát và nhận xét: các vật này chuyển động thế nào?",
    "en": "Watch and comment: how do these objects move?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mở bài (SGK tr.6):** Dây đàn ghi ta rung động, chiếc đu đung đưa, pit-tông chuyển động lên xuống trong xi lanh của động cơ… Những chuyển động như vậy được gọi là **dao động cơ**. Vậy dao động cơ có những đặc điểm gì?",
      "en": "**Opening (p.6):** A guitar string vibrates, a swing moves to and fro, a piston moves up and down in an engine cylinder… Such motions are called **mechanical oscillations**. What are their features?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Điểm chung của chuyển động của dây đàn, chiếc đu và pit-tông là gì?",
       "en": "What do the motions of the guitar string, the swing and the piston have in common?"
      },
      "chon": [
       {
        "vi": "Vật chuyển động thẳng đều.",
        "en": "The object moves in a straight line at constant speed."
       },
       {
        "vi": "Vật chuyển động qua lại quanh một vị trí xác định.",
        "en": "The object moves back and forth about a fixed position."
       },
       {
        "vi": "Vật chuyển động tròn đều.",
        "en": "The object moves in a circle at constant speed."
       },
       {
        "vi": "Vật luôn đứng yên.",
        "en": "The object is always at rest."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Các vật đều chuyển động qua lại quanh một vị trí (vị trí cân bằng). Bài học sẽ gọi tên và mô tả loại chuyển động này.",
       "en": "They all move back and forth about one position (the equilibrium position). Today we name and describe this kind of motion."
      }
     }
    },
    {
     "p": {
      "vi": "**Liên hệ:** thuyền nhấp nhô ở cảng An Thới, chiếc võng đung đưa, con lắc đồng hồ treo tường.",
      "en": "**Around us:** boats bobbing in An Thoi harbour, a hammock swinging, the pendulum of a wall clock."
     }
    }
   ],
   "giang": [
    [
     "Look at these objects. How do they move?",
     "Quan sát các vật này. Chúng chuyển động thế nào?"
    ],
    [
     "They move back and forth about one position. We call this an oscillation.",
     "Chúng chuyển động qua lại quanh một vị trí. Ta gọi đó là dao động."
    ],
    [
     "What are the features of an oscillation? Let's find out.",
     "Dao động có những đặc điểm gì? Cùng tìm hiểu nhé."
    ]
   ],
   "hoiGV": [
    [
     "Can you give another example of an oscillation at home?",
     "Em kể thêm một ví dụ về dao động ở nhà?",
     "A hammock, a fan blade shaking, a washing machine (võng, cánh quạt rung, máy giặt)."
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
     "vibrate",
     "/vaɪˈbreɪt/",
     "rung"
    ],
    [
     "swing",
     "/swɪŋ/",
     "chiếc đu; đung đưa"
    ],
    [
     "back and forth",
     "/ˌbæk ən ˈfɔːθ/",
     "qua lại"
    ]
   ],
   "meo": "PowerPoint của thầy (slide 1): “Quan sát video và nhận xét chuyển động sau” – công cụ đọc không lấy được video/liên kết; thầy chiếu lại video trong PPT nếu có, nếu không dùng các ví dụ của SGK tr.6 trên slide này. Có thể cho học sinh gảy dây chun hoặc đẩy nhẹ chiếc võng ngay trong lớp."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Chuyển động nào lặp đi lặp lại quanh một vị trí?",
    "en": "Period 1 · Activity 1. Warm-up: which motions repeat around a fixed position?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "SINE",
      "hang": [
       {
        "dap": "SWING",
        "vt": 0,
        "goiY": {
         "vi": "Chiếc đu đung đưa trong sân chơi (5 chữ cái).",
         "en": "A seat hanging from ropes that moves to and fro in a playground (5 letters)."
        }
       },
       {
        "dap": "PISTON",
        "vt": 1,
        "goiY": {
         "vi": "Pit-tông – bộ phận chuyển động lên xuống trong xi lanh của động cơ.",
         "en": "The part that moves up and down inside an engine cylinder."
        }
       },
       {
        "dap": "PENDULUM",
        "vt": 2,
        "goiY": {
         "vi": "Con lắc – quả nặng treo vào sợi dây, đung đưa qua lại.",
         "en": "A weight hanging from a string that swings back and forth."
        }
       },
       {
        "dap": "ENGINE",
        "vt": 0,
        "goiY": {
         "vi": "Động cơ – trong xe máy, nơi có pit-tông và trục khuỷu.",
         "en": "The machine in a motorbike that contains a piston and a crankshaft."
        }
       }
      ],
      "loiKet": {
       "vi": "SINE – đồ thị li độ – thời gian của dao động điều hoà có dạng hình sin (sine curve).",
       "en": "SINE – the displacement–time graph of simple harmonic motion is a sine curve."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with four rows.",
     "Chơi ô chữ bốn hàng nhé."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "SINE."
    ],
    [
     "Where have you met the word “sine” before?",
     "Em đã gặp từ “sine” ở đâu?",
     "In Maths: y = sin x (trong Toán: hàm sin)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ]
   ],
   "tu": [
    [
     "pendulum",
     "/ˈpendjələm/",
     "con lắc"
    ],
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ],
    [
     "sine",
     "/saɪn/",
     "sin (hàm số)"
    ]
   ],
   "meo": "Trò chơi khởi động thêm theo kết cấu các bài VL10/VL12: ôn các vật dao động có trong SGK tr.6 (chiếc đu, pit-tông, động cơ) và con lắc; từ khoá SINE dẫn tới đồ thị hình sin (slide 12). Hỏi thêm liên môn Toán 11 (hàm số lượng giác)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dao động cơ. Dao động tự do",
    "en": "Period 1 · Activity 2.1. Mechanical oscillation. Free oscillation"
   },
   "tieu": {
    "vi": "1. Thí nghiệm: con lắc lò xo và con lắc đơn",
    "en": "1. Experiment: a spring pendulum and a simple pendulum"
   },
   "khoi": [
    {
     "hinh": "vl11-bai01/con-lac.svg",
     "w": 800,
     "h": 400,
     "alt": "Con lắc lò xo treo thẳng đứng và con lắc đơn, đánh dấu vị trí cân bằng O",
     "chu": {
      "vi": "Hình 1.1. a) Con lắc lò xo; b) Con lắc đơn (O: vị trí cân bằng)",
      "en": "Figure 1.1. a) A spring pendulum; b) A simple pendulum (O: equilibrium position)"
     }
    },
    {
     "ds": [
      {
       "vi": "**Tiến hành:** treo vật nặng nhỏ vào đầu tự do của lò xo nhẹ (con lắc lò xo) hoặc vào dây nhẹ không dãn (con lắc đơn).",
       "en": "**Method:** hang a small mass on the free end of a light spring (a spring pendulum) or on a light inextensible string (a simple pendulum)."
      },
      {
       "vi": "**Câu 1.** Xác định vị trí cân bằng của vật.",
       "en": "**Question 1.** Find the equilibrium position of the mass."
      },
      {
       "vi": "**Câu 2.** Kéo vật lệch khỏi vị trí cân bằng rồi thả ra. Quan sát và nêu đặc điểm chung của chuyển động.",
       "en": "**Question 2.** Pull the mass away from equilibrium and let it go. Watch and state the common feature of the motions."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Con lắc",
        "en": "Pendulum"
       },
       {
        "vi": "Vị trí cân bằng",
        "en": "Equilibrium position"
       }
      ],
      "hang": [
       [
        {
         "vi": "Con lắc lò xo",
         "en": "Spring pendulum"
        },
        {
         "vi": "Lò xo dãn một đoạn sao cho lực đàn hồi cân bằng với trọng lực (Fđh = P).",
         "en": "The spring is stretched so that the elastic force balances the weight (F = P)."
        }
       ],
       [
        {
         "vi": "Con lắc đơn",
         "en": "Simple pendulum"
        },
        {
         "vi": "Dây treo có phương thẳng đứng.",
         "en": "The string is vertical."
        }
       ],
       [
        {
         "vi": "Đặc điểm chung",
         "en": "Common feature"
        },
        {
         "vi": "Vật chuyển động qua lại quanh vị trí cân bằng.",
         "en": "The mass moves back and forth about the equilibrium position."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Hang a small mass on a spring. Where does it stay at rest?",
     "Treo một vật nhỏ vào lò xo. Vật đứng yên ở đâu?"
    ],
    [
     "Now pull it down a little and let it go. What do you see?",
     "Bây giờ kéo vật xuống một chút rồi thả ra. Em thấy gì?"
    ],
    [
     "Both masses move back and forth about the equilibrium position.",
     "Cả hai vật đều chuyển động qua lại quanh vị trí cân bằng."
    ]
   ],
   "hoiGV": [
    [
     "At the equilibrium position, what is the net force on the mass?",
     "Tại vị trí cân bằng, hợp lực tác dụng lên vật bằng bao nhiêu?",
     "Zero (bằng không)."
    ],
    [
     "What is the common feature of the two motions?",
     "Đặc điểm chung của hai chuyển động là gì?",
     "They move back and forth about the equilibrium position (chuyển động qua lại quanh vị trí cân bằng)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Fill in the worksheet.",
     "Làm việc nhóm bốn bạn. Điền vào phiếu học tập."
    ],
    [
     "Be careful: pull the mass only a little.",
     "Cẩn thận: chỉ kéo vật lệch một chút."
    ]
   ],
   "tu": [
    [
     "spring pendulum",
     "/sprɪŋ ˈpendjələm/",
     "con lắc lò xo"
    ],
    [
     "simple pendulum",
     "/ˈsɪmpl ˈpendjələm/",
     "con lắc đơn"
    ],
    [
     "inextensible",
     "/ˌɪnɪkˈstensəbl/",
     "không dãn"
    ],
    [
     "net force",
     "/net fɔːs/",
     "hợp lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thí nghiệm theo nhóm với dụng cụ đơn giản — Theo PowerPoint của thầy (slide “1. Thí nghiệm về dao động”, phiếu: vị trí cân bằng – đặc điểm chung, có đáp án “vị trí lò xo dãn ra một đoạn sao cho Fđh = P”, “vị trí dây treo vật có phương thẳng đứng”, “vật chuyển động qua lại quanh vị trí cân bằng”) và SGK tr.6, Hình 1.1. Nếu không đủ con lắc cho các nhóm, GV làm biểu diễn; nhóm không thấy rõ dùng mô phỏng ở slide 10."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dao động cơ. Dao động tự do",
    "en": "Period 1 · Activity 2.1. Mechanical oscillation. Free oscillation"
   },
   "tieu": {
    "vi": "2. Dao động cơ. Dao động tuần hoàn",
    "en": "2. Mechanical oscillation. Periodic motion"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Dao động cơ** là chuyển động qua lại quanh vị trí cân bằng.",
       "en": "**Mechanical oscillation** is a back-and-forth motion about an equilibrium position."
      },
      {
       "vi": "**Dao động tuần hoàn:** sau những khoảng thời gian bằng nhau, vật trở lại vị trí cũ theo hướng cũ.",
       "en": "**Periodic motion:** after equal intervals of time, the object comes back to the same position, moving in the same direction."
      }
     ]
    },
    {
     "p": {
      "vi": "**Một dao động toàn phần:** chuyển động giữa hai thời điểm liên tiếp mà vị trí và vận tốc của vật lặp lại như cũ.",
      "en": "**One complete oscillation:** the motion between two successive moments when the position and the velocity of the object repeat."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Ví dụ",
        "en": "Example"
       },
       {
        "vi": "Tuần hoàn?",
        "en": "Periodic?"
       }
      ],
      "hang": [
       [
        {
         "vi": "Con lắc đồng hồ",
         "en": "A clock pendulum"
        },
        {
         "vi": "Có",
         "en": "Yes"
        }
       ],
       [
        {
         "vi": "Cành cây đu đưa khi gió thổi",
         "en": "A tree branch swaying in the wind"
        },
        {
         "vi": "Không (gió thay đổi liên tục)",
         "en": "No (the wind keeps changing)"
        }
       ],
       [
        {
         "vi": "Pit-tông của động cơ chạy đều",
         "en": "The piston of an engine running steadily"
        },
        {
         "vi": "Có",
         "en": "Yes"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Dao động tuần hoàn có thể phức tạp khác nhau. **Dao động tuần hoàn đơn giản nhất là dao động điều hoà.**",
      "en": "Periodic motions can be more or less complicated. **The simplest periodic motion is simple harmonic motion.**"
     }
    }
   ],
   "giang": [
    [
     "A back-and-forth motion about an equilibrium position is called a mechanical oscillation.",
     "Chuyển động qua lại quanh vị trí cân bằng gọi là dao động cơ."
    ],
    [
     "If it repeats itself after equal intervals of time, it is periodic.",
     "Nếu nó lặp lại sau những khoảng thời gian bằng nhau thì đó là dao động tuần hoàn."
    ],
    [
     "The simplest periodic motion is simple harmonic motion.",
     "Dao động tuần hoàn đơn giản nhất là dao động điều hoà."
    ]
   ],
   "hoiGV": [
    [
     "Why is the motion of the branch not periodic?",
     "Vì sao chuyển động của cành cây không tuần hoàn?",
     "The wind changes, so the motion does not repeat after equal time intervals (gió thay đổi nên chuyển động không lặp lại sau những khoảng thời gian bằng nhau)."
    ],
    [
     "Is a bouncing ball that stops after a while periodic?",
     "Quả bóng nảy rồi dừng hẳn có dao động tuần hoàn không?",
     "No, each bounce is lower and shorter (không, mỗi lần nảy thấp hơn và ngắn hơn)."
    ]
   ],
   "lenh": [
    [
     "Copy the two definitions into your notebook.",
     "Chép hai định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "periodic",
     "/ˌpɪəriˈɒdɪk/",
     "tuần hoàn"
    ],
    [
     "complete oscillation",
     "/kəmˈpliːt ˌɒsɪˈleɪʃn/",
     "dao động toàn phần"
    ],
    [
     "interval",
     "/ˈɪntəvl/",
     "khoảng (thời gian)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide “2. Dao động cơ”: dao động cơ, dao động toàn phần, dao động tuần hoàn, dao động điều hoà là dao động tuần hoàn đơn giản nhất) và SGK tr.6 (ví dụ con lắc đồng hồ – cành cây). Ví dụ pit-tông thêm để nối với câu hỏi slide 16."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dao động cơ. Dao động tự do",
    "en": "Period 1 · Activity 2.1. Mechanical oscillation. Free oscillation"
   },
   "tieu": {
    "vi": "Dao động tự do – ví dụ trong thực tế",
    "en": "Free oscillations – real examples"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Dao động tự do** (dao động riêng): sau khi được kích thích ban đầu (kéo lệch rồi thả), hệ chỉ dao động dưới tác dụng của nội lực, không còn lực bên ngoài duy trì.",
      "en": "**Free oscillation** (natural oscillation): after an initial push or pull, the system oscillates under its internal forces only, with no outside force keeping it going."
     }
    },
    {
     "ds": [
      {
       "vi": "Vật nặng gắn với lò xo được kéo ra rồi thả nhẹ.",
       "en": "A mass on a spring is pulled and then released."
      },
      {
       "vi": "Dây đàn ghi ta rung sau khi được gảy.",
       "en": "A guitar string vibrates after it is plucked."
      },
      {
       "vi": "Chiếc võng đung đưa sau khi được đẩy một cái rồi để yên.",
       "en": "A hammock swings after one push and is then left alone."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào **không** phải là dao động tự do?",
       "en": "Which one is **not** a free oscillation?"
      },
      "chon": [
       {
        "vi": "Con lắc đơn được kéo lệch rồi thả.",
        "en": "A simple pendulum is pulled aside and released."
       },
       {
        "vi": "Dây đàn rung sau khi gảy.",
        "en": "A string vibrates after it is plucked."
       },
       {
        "vi": "Màng loa rung liên tục theo tín hiệu điện từ máy phát nhạc.",
        "en": "A loudspeaker cone vibrates all the time, driven by the electric signal from a music player."
       },
       {
        "vi": "Lá thép kẹp một đầu, bật nhẹ đầu kia rồi thả.",
        "en": "A steel ruler clamped at one end is flicked and released."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Màng loa luôn bị tín hiệu điện (ngoại lực) điều khiển nên không phải dao động tự do (đó là dao động cưỡng bức – học ở Bài 6).",
       "en": "The loudspeaker cone is always driven by the electric signal (an outside force), so it is not free (it is a forced oscillation – Lesson 6)."
      }
     }
    }
   ],
   "giang": [
    [
     "After we pull and release the mass, nothing else pushes it. Its oscillation is free.",
     "Sau khi kéo rồi thả, không còn gì đẩy vật nữa. Dao động của nó là dao động tự do."
    ],
    [
     "Each group, find one example of a free oscillation in real life.",
     "Mỗi nhóm tìm một ví dụ về dao động tự do trong thực tế."
    ]
   ],
   "hoiGV": [
    [
     "Is a child on a swing pushed by a parent all the time a free oscillation?",
     "Em bé ngồi đu được bố mẹ đẩy liên tục có phải dao động tự do không?",
     "No, there is an outside push every time (không, luôn có lực đẩy từ bên ngoài)."
    ]
   ],
   "lenh": [
    [
     "Search for a short video of a free oscillation, but use only safe websites.",
     "Tìm một video ngắn về dao động tự do, chỉ dùng trang web an toàn."
    ]
   ],
   "tu": [
    [
     "free oscillation",
     "/friː ˌɒsɪˈleɪʃn/",
     "dao động tự do"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả ra"
    ],
    [
     "pluck",
     "/plʌk/",
     "gảy (dây đàn)"
    ],
    [
     "internal force",
     "/ɪnˈtɜːnl fɔːs/",
     "nội lực"
    ]
   ],
   "meo": "Yêu cầu cần đạt: “mô tả được một số ví dụ đơn giản về dao động tự do” (SGK Bài 1 không có mục riêng, trang tóm tắt đã có). Hoạt động năng lực số 1.1.NC1b (Phụ lục III): nhóm có điện thoại tìm ảnh/video ví dụ dao động tự do bằng từ khoá có chọn lọc (ví dụ “free oscillation spring”, “dây đàn rung chậm”); lớp không có mạng: dùng ví dụ trên slide và trong lớp (thước thép, dây chun)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Dao động cơ. Dao động tự do",
    "en": "Period 1 · Activity 2.1. Mechanical oscillation. Free oscillation"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo và video thật: tạo dao động, so sánh với chuyển động tròn đều",
    "en": "Virtual lab and real video: make oscillations, compare them with uniform circular motion"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Dao động điều hoà – hình chiếu chuyển động tròn (mô phỏng của Góc Lý Tin)",
          "en": "SHM – the projection of circular motion (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl11-dao-dong-dieu-hoa.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; x = A·cos(2πt/T + φ): A = 6 cm, T = 2 s, φ = 0 cho x(0,5 s) = 0, x(1 s) = −6 cm",
         "ds": [
          {
           "vi": "Đặt A = 6 cm, T = 2 s, φ = 0. Chạy rồi dừng ở t = 0; 0,5; 1; 1,5; 2 s, ghi li độ x.",
           "en": "Set A = 6 cm, T = 2 s, φ = 0. Run and pause at t = 0, 0.5, 1, 1.5, 2 s; record x."
          },
          {
           "vi": "Quan sát mũi tên vận tốc: ở đâu dài nhất, ở đâu bằng 0?",
           "en": "Watch the velocity arrow: where is it longest and where is it zero?"
          },
          {
           "vi": "Đổi φ, A, T và xem đồ thị thay đổi.",
           "en": "Change φ, A and T and watch the graph change."
          },
          {
           "vi": "Bấm trò Đồ thị bí ẩn: tìm A, T, φ rồi bấm Kiểm tra.",
           "en": "Start the mystery-graph game: find A, T and φ, then press Check."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Chuyển động tròn đều và con lắc lò xo (video thí nghiệm thật)",
          "en": "Circular motion vs mass on a spring (real video)"
         },
         "yt": "ZlleypTKfGY",
         "nguon": "YouTube – Harvard Natural Sciences Lecture Demonstrations, miễn phí",
         "kiem": "14/12/2026: YouTube oEmbed trả về tiêu đề “Circular Motion vs Mass on Spring”, kênh Harvard Natural Sciences Lecture Demonstrations",
         "ds": [
          {
           "vi": "Đối chiếu với Hình 1.7 SGK: một vật quay tròn đều và một quả nặng treo lò xo được chiếu bóng lên màn.",
           "en": "Compare with Figure 1.7: an object moving in a circle and a mass on a spring cast shadows on a screen."
          },
          {
           "vi": "Quan sát: hai bóng luôn trùng nhau, cùng chuyển động qua lại quanh một vị trí.",
           "en": "Watch: the two shadows always move together, back and forth about one position."
          },
          {
           "vi": "Dự đoán (giải thích ở slide 16): bóng của vật quay tròn đều là một dao động điều hoà.",
           "en": "Predict (explained on slide 16): the shadow of uniform circular motion is simple harmonic motion."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Chuyển động tròn đều và con lắc lò xo (video thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Circular motion vs mass on a spring (real video)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/ZlleypTKfGY",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video ZlleypTKfGY có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "No spring in your group? Let's use a virtual lab.",
     "Nhóm không có lò xo? Ta dùng phòng thí nghiệm ảo."
    ],
    [
     "Pull the mass down and let it go. It moves back and forth about the equilibrium position.",
     "Kéo vật xuống rồi thả. Vật chuyển động qua lại quanh vị trí cân bằng."
    ],
    [
     "In the video, watch the two shadows. Do they move together?",
     "Trong video, quan sát hai cái bóng. Chúng có chuyển động cùng nhau không?"
    ]
   ],
   "hoiGV": [
    [
     "On the Energy screen you can add damping. What do you think will happen?",
     "Ở màn hình Energy có thể thêm lực cản (damping). Em dự đoán điều gì xảy ra?",
     "The oscillation gets smaller and stops (dao động nhỏ dần rồi tắt – học ở Bài 6)."
    ],
    [
     "Do the two shadows in the video stay together?",
     "Hai bóng trong video có luôn trùng nhau không?",
     "Yes, they move together all the time (có, luôn trùng nhau)."
    ]
   ],
   "lenh": [
    [
     "Write down what you observe.",
     "Ghi lại điều em quan sát được."
    ],
    [
     "Watch the shadows carefully.",
     "Quan sát kĩ các bóng."
    ]
   ],
   "tu": [
    [
     "virtual lab",
     "/ˈvɜːtʃuəl læb/",
     "phòng thí nghiệm ảo"
    ],
    [
     "damping",
     "/ˈdæmpɪŋ/",
     "sự cản, sự tắt dần"
    ],
    [
     "shadow",
     "/ˈʃædəʊ/",
     "bóng"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả ra"
    ]
   ],
   "meo": "Slide thêm: phương án khi trường không đủ con lắc (yêu cầu cần đạt: thí nghiệm đơn giản tạo ra dao động) và minh hoạ Hình 1.7 bằng thí nghiệm thật. Cần mạng: PhET “↗ Mở tab mới” hoặc mở trên slide; video “▶ Mở ngay trên slide” (1 phút 18 giây, không lời). Thiếu giờ: chỉ chiếu video, để mô phỏng cho học sinh làm ở nhà. Video sẽ được nhắc lại ở slide 17. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập nhận biết dao động",
    "en": "Period 1 · Activity 3.1. Practice: recognising oscillations"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhanh",
    "en": "Practice: quick multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 1.** Một chất điểm dao động điều hoà có quỹ đạo là một đoạn thẳng dài 10 cm. Biên độ dao động của chất điểm là",
       "en": "**Question 1.** A particle undergoes SHM along a straight path 10 cm long. Its amplitude is"
      },
      "chon": [
       {
        "vi": "5 cm.",
        "en": "5 cm."
       },
       {
        "vi": "−5 cm.",
        "en": "−5 cm."
       },
       {
        "vi": "10 cm.",
        "en": "10 cm."
       },
       {
        "vi": "−10 cm.",
        "en": "−10 cm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "L = 2A → A = 10/2 = 5 cm; biên độ luôn dương nên loại −5 cm.",
       "en": "L = 2A → A = 10/2 = 5 cm; the amplitude is always positive, so −5 cm is wrong."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 2.** Một chất điểm M chuyển động đều trên đường tròn bán kính R, tốc độ góc ω. Hình chiếu của M trên một đường kính là một dao động điều hoà có",
       "en": "**Question 2.** A point M moves uniformly around a circle of radius R with angular speed ω. Its projection onto a diameter undergoes SHM with"
      },
      "chon": [
       {
        "vi": "biên độ R.",
        "en": "amplitude R."
       },
       {
        "vi": "biên độ 2R.",
        "en": "amplitude 2R."
       },
       {
        "vi": "biên độ 4R.",
        "en": "amplitude 4R."
       },
       {
        "vi": "biên độ 0,5R.",
        "en": "amplitude 0.5R."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hình chiếu chạy từ −R đến +R nên biên độ A = R (2R là chiều dài quỹ đạo).",
       "en": "The projection moves from −R to +R, so A = R (2R is the path length)."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's check your understanding with two quick questions.",
     "Cùng kiểm tra nhanh với hai câu hỏi."
    ],
    [
     "Think for thirty seconds, then show your answer.",
     "Suy nghĩ ba mươi giây rồi giơ đáp án."
    ]
   ],
   "hoiGV": [
    [
     "Why is 10 cm not the amplitude?",
     "Vì sao 10 cm không phải là biên độ?",
     "10 cm is the path length, which is 2A (10 cm là chiều dài quỹ đạo, bằng 2A)."
    ]
   ],
   "lenh": [
    [
     "Show me your answer: A, B, C or D.",
     "Giơ đáp án: A, B, C hay D."
    ]
   ],
   "tu": [
    [
     "particle",
     "/ˈpɑːtɪkl/",
     "chất điểm, hạt"
    ],
    [
     "diameter",
     "/daɪˈæmɪtə(r)/",
     "đường kính"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D — Theo PowerPoint của thầy, phần III. Vận dụng: Câu 1 (quỹ đạo 10 cm) và Câu 4 (hình chiếu của chuyển động tròn đều). Câu 2, 3 của PPT đọc ra chỉ còn tiêu đề “III. Vận dụng” (mất nội dung/hình) nên không dùng – thầy có thể bổ sung lại."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "1. Đồ thị của dao động điều hoà",
    "en": "1. The graph of simple harmonic motion"
   },
   "khoi": [
    {
     "p": {
      "vi": "Quan sát vị trí của vật nặng con lắc lò xo dao động dọc trục x thẳng đứng ở các thời điểm t = 0, t₁, 2t₁, 3t₁… (Hình 1.2 SGK). Gọi x = 0 là vị trí cân bằng.",
      "en": "Look at the position of the mass of a spring pendulum oscillating along a vertical x-axis at t = 0, t₁, 2t₁, 3t₁… (Figure 1.2). x = 0 is the equilibrium position."
     }
    },
    {
     "hinh": "vl11-bai01/do-thi-hinh-sin.svg",
     "w": 800,
     "h": 380,
     "alt": "Đồ thị li độ theo thời gian dạng hình sin, bắt đầu từ vị trí biên âm, biên độ A, hai dao động toàn phần",
     "chu": {
      "vi": "Sơ đồ đồ thị li độ – thời gian (theo Hình 1.2): đường hình sin giữa −A và +A",
      "en": "Sketch of the displacement–time graph (after Figure 1.2): a sine curve between −A and +A"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Đồ thị li độ – thời gian của con lắc có dạng **đường hình sin**. Nó cho biết vị trí của vật trên trục x tại những thời điểm khác nhau.",
       "en": "The displacement–time graph of the pendulum is a **sine curve**. It shows the position of the object on the x-axis at different times."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the positions of the mass at equal time steps.",
     "Quan sát vị trí của vật sau những khoảng thời gian bằng nhau."
    ],
    [
     "If we join the positions, we get a curve. What is its shape?",
     "Nối các vị trí lại ta được một đường cong. Nó có dạng gì?"
    ],
    [
     "It is a sine curve. The motion repeats after one complete oscillation.",
     "Đó là đường hình sin. Chuyển động lặp lại sau một dao động toàn phần."
    ]
   ],
   "hoiGV": [
    [
     "What is the largest value of x on the graph?",
     "Giá trị lớn nhất của x trên đồ thị là bao nhiêu?",
     "+A, the amplitude (+A, biên độ)."
    ],
    [
     "Where is the mass at t = 0 in Figure 1.2?",
     "Tại t = 0 trong Hình 1.2, vật ở đâu?",
     "At the lowest point, x = −A (ở vị trí thấp nhất, x = −A)."
    ]
   ],
   "lenh": [
    [
     "Sketch the graph in your notebook and label plus A, minus A and O.",
     "Phác hoạ đồ thị vào vở, ghi +A, −A và O."
    ]
   ],
   "tu": [
    [
     "sine curve",
     "/saɪn kɜːv/",
     "đường hình sin"
    ],
    [
     "displacement–time graph",
     "/dɪsˈpleɪsmənt taɪm ɡrɑːf/",
     "đồ thị li độ – thời gian"
    ],
    [
     "extreme position",
     "/ɪkˈstriːm pəˈzɪʃn/",
     "vị trí biên"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Quan sát đồ thị, khái quát thành phương trình; trao đổi cặp — Theo PowerPoint của thầy (slide “II.1 Đồ thị của dao động điều hoà”: quan sát thí nghiệm, kết luận đồ thị là đường hình sin) và SGK tr.7, Hình 1.2 (vật ở vị trí thấp nhất lúc t = 0; một chu kì T = 4t₁ trên hình). Hình trên slide là sơ đồ vẽ lại, không có các lò xo – mở SGK Hình 1.2 cho học sinh đối chiếu. Hết tiết 1: giao học sinh đọc trước mục II.2."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "2. Phương trình của dao động điều hoà",
    "en": "2. The equation of simple harmonic motion"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**x = A cos(ωt + φ)**   (1.1) – ứng với đồ thị hình sin; A, ω, φ là các hằng số.",
       "en": "**x = A cos(ωt + φ)**   (1.1) – this matches the sine graph; A, ω and φ are constants."
      },
      {
       "vi": "Dao động được mô tả bằng đồ thị hình sin hoặc phương trình (1.1) gọi là **dao động điều hoà**.",
       "en": "An oscillation described by a sine graph or by equation (1.1) is called **simple harmonic motion**."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Kí hiệu",
        "en": "Symbol"
       },
       {
        "vi": "Tên gọi",
        "en": "Name"
       },
       {
        "vi": "Ghi chú",
        "en": "Note"
       }
      ],
      "hang": [
       [
        {
         "vi": "x",
         "en": "x"
        },
        {
         "vi": "li độ",
         "en": "displacement"
        },
        {
         "vi": "độ dịch chuyển của vật tính từ vị trí cân bằng; −A ≤ x ≤ A",
         "en": "the displacement from the equilibrium position; −A ≤ x ≤ A"
        }
       ],
       [
        {
         "vi": "A",
         "en": "A"
        },
        {
         "vi": "biên độ",
         "en": "amplitude"
        },
        {
         "vi": "A > 0; quỹ đạo dài L = 2A",
         "en": "A > 0; the path length is L = 2A"
        }
       ],
       [
        {
         "vi": "ωt + φ",
         "en": "ωt + φ"
        },
        {
         "vi": "pha của dao động ở thời điểm t",
         "en": "phase of the oscillation at time t"
        },
        {
         "vi": "đơn vị rad",
         "en": "in rad"
        }
       ],
       [
        {
         "vi": "φ",
         "en": "φ"
        },
        {
         "vi": "pha ban đầu",
         "en": "initial phase"
        },
        {
         "vi": "pha lúc t = 0, đơn vị rad",
         "en": "the phase at t = 0, in rad"
        }
       ],
       [
        {
         "vi": "ω",
         "en": "ω"
        },
        {
         "vi": "tần số góc",
         "en": "angular frequency"
        },
        {
         "vi": "rad/s, ω > 0 (học kĩ ở Bài 2)",
         "en": "rad/s, ω > 0 (more in Lesson 2)"
        }
       ]
      ]
     }
    },
    {
     "hinh": "../bai/hinh/vl11-b01-con-lac-lo-xo.svg",
     "w": 560,
     "h": 300,
     "alt": "Con lắc lò xo nằm ngang: vị trí cân bằng O, hai vị trí biên −A và +A, li độ x",
     "chu": {
      "vi": "Vị trí cân bằng x = 0; hai vị trí biên x = −A và x = +A",
      "en": "Equilibrium position x = 0; extreme positions x = −A and x = +A"
     }
    }
   ],
   "giang": [
    [
     "x equals A cos of omega t plus phi. This is the equation of simple harmonic motion.",
     "x bằng A cos của omega t cộng phi. Đây là phương trình dao động điều hoà."
    ],
    [
     "x is the displacement. It can be positive, negative or zero.",
     "x là li độ. Nó có thể dương, âm hoặc bằng không."
    ],
    [
     "A is the amplitude, the largest displacement. It is always positive.",
     "A là biên độ, li độ lớn nhất. Nó luôn dương."
    ],
    [
     "Omega t plus phi is the phase, and phi is the initial phase, the phase at t equals zero.",
     "Omega t cộng phi là pha, còn phi là pha ban đầu, tức pha tại t = 0."
    ]
   ],
   "hoiGV": [
    [
     "What is the displacement at the equilibrium position?",
     "Li độ tại vị trí cân bằng bằng bao nhiêu?",
     "x = 0."
    ],
    [
     "What are the displacements at the two extreme positions?",
     "Li độ tại hai vị trí biên bằng bao nhiêu?",
     "x = +A and x = −A (x = +A và x = −A)."
    ]
   ],
   "lenh": [
    [
     "Copy the table into your notebook.",
     "Chép bảng vào vở."
    ],
    [
     "Read the equation aloud with me.",
     "Đọc to phương trình cùng thầy/cô."
    ]
   ],
   "tu": [
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "li độ"
    ],
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "initial phase",
     "/ɪˈnɪʃl feɪz/",
     "pha ban đầu"
    ],
    [
     "angular frequency",
     "/ˈæŋɡjələ ˈfriːkwənsi/",
     "tần số góc"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide “II.2 Phương trình”: Biên – VTCB – Biên, x = 0, x = A, x = −A; phiếu điền biên độ, pha ban đầu, pha, li độ) và SGK tr.7 (phương trình (1.1), A > 0, pha và pha ban đầu đơn vị rad; “Trong bài học sau ta sẽ làm rõ ý nghĩa của các đại lượng này”). Tần số góc ω chỉ giới thiệu tên, định nghĩa ở Bài 2. Hình dùng lại của trang tóm tắt."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "Câu hỏi (SGK tr.7): đọc phương trình dao động",
    "en": "Question (p.7): reading an equation of motion"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một vật dao động điều hoà có phương trình **x = 2 cos(4πt + π/2) (cm)**. Hãy xác định: a) Biên độ và pha ban đầu của dao động. b) Pha và li độ của dao động tại t = 2 s.",
      "en": "An object undergoes SHM described by **x = 2 cos(4πt + π/2) (cm)**. Find: a) the amplitude and the initial phase; b) the phase and the displacement at t = 2 s."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Pha của dao động tại t = 2 s là",
       "en": "The phase of the oscillation at t = 2 s is"
      },
      "chon": [
       {
        "vi": "17π/2 rad.",
        "en": "17π/2 rad."
       },
       {
        "vi": "π/2 rad.",
        "en": "π/2 rad."
       },
       {
        "vi": "8π rad.",
        "en": "8π rad."
       },
       {
        "vi": "4π rad.",
        "en": "4π rad."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Pha = 4π·2 + π/2 = 8π + π/2 = 17π/2 rad.",
       "en": "Phase = 4π × 2 + π/2 = 8π + π/2 = 17π/2 rad."
      }
     }
    },
    {
     "ds": [
      {
       "vi": "a) So sánh với x = A cos(ωt + φ): **A = 2 cm; φ = π/2 rad** (ω = 4π rad/s).",
       "en": "a) Compare with x = A cos(ωt + φ): **A = 2 cm; φ = π/2 rad** (ω = 4π rad/s)."
      },
      {
       "vi": "b) Pha: 17π/2 rad; li độ: x = 2 cos(17π/2) = 2 cos(8π + π/2) = 2 cos(π/2) = **0** → vật đang ở vị trí cân bằng.",
       "en": "b) Phase: 17π/2 rad; displacement: x = 2 cos(17π/2) = 2 cos(8π + π/2) = 2 cos(π/2) = **0** → the object is at the equilibrium position."
      }
     ]
    }
   ],
   "giang": [
    [
     "Compare the equation with the standard form.",
     "So sánh phương trình với dạng chuẩn."
    ],
    [
     "The amplitude is two centimetres and the initial phase is pi over two radians.",
     "Biên độ là hai xentimét và pha ban đầu là pi phần hai rađian."
    ],
    [
     "At t equals two seconds, the phase is seventeen pi over two, and the displacement is zero.",
     "Tại t = 2 s, pha là 17π/2 và li độ bằng không."
    ]
   ],
   "hoiGV": [
    [
     "Why can we remove 8π from the phase when we calculate the cosine?",
     "Vì sao có thể bỏ 8π trong pha khi tính côsin?",
     "Cosine repeats every 2π, and 8π = 4 × 2π (hàm côsin tuần hoàn với chu kì 2π)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Set your calculator to radians.",
     "Làm theo cặp. Chuyển máy tính sang chế độ rađian."
    ]
   ],
   "tu": [
    [
     "standard form",
     "/ˈstændəd fɔːm/",
     "dạng chuẩn"
    ],
    [
     "radian",
     "/ˈreɪdiən/",
     "rađian"
    ],
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "thay (số) vào"
    ]
   ],
   "meo": "Câu hỏi SGK tr.7 (khung “?”), đề đối chiếu trực tiếp trang PDF 8 (x = 2cos(4πt + π/2) cm). PowerPoint của thầy chỉ còn “Khi t = 2s”, mất lời giải – đã giải lại. Lỗi hay gặp: máy tính để chế độ độ (deg) → kết quả sai; nhắc học sinh chuyển sang rad."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "Hoạt động (SGK tr.8): đọc đồ thị li độ – thời gian của con lắc đơn",
    "en": "Activity (p.8): reading the displacement–time graph of a simple pendulum"
   },
   "khoi": [
    {
     "hinh": "vl11-bai01/do-thi-x-t.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị li độ theo thời gian: x tính bằng mm từ −40 đến 40, t từ 0 đến 3 s, đường cos bắt đầu ở 40 mm",
     "chu": {
      "vi": "Hình 1.3 (vẽ lại): đồ thị li độ – thời gian của con lắc đơn – chú ý x tính bằng **mm**",
      "en": "Figure 1.3 (redrawn): the displacement–time graph of a simple pendulum – note that x is in **mm**"
     }
    },
    {
     "ds": [
      {
       "vi": "**1. Mô tả:** đồ thị hình sin; biên độ A = 40 mm; tại t = 0 vật ở vị trí biên dương; t = 1,0 s qua vị trí cân bằng; t = 2,0 s ở biên âm; t = 3,0 s lại qua vị trí cân bằng; t = 4,0 s trở về biên dương (một dao động toàn phần mất 4 s).",
       "en": "**1. Description:** a sine graph; amplitude A = 40 mm; at t = 0 the bob is at the positive extreme position; at 1.0 s it passes the equilibrium position; at 2.0 s it is at the negative extreme; at 3.0 s it passes equilibrium again; at 4.0 s it is back at the positive extreme (one complete oscillation takes 4 s)."
      },
      {
       "vi": "**2. Li độ:** t = 0: x = 40 mm; t = 0,5 s: x ≈ 28 mm; t = 2,0 s: x = −40 mm.",
       "en": "**2. Displacement:** t = 0: x = 40 mm; t = 0.5 s: x ≈ 28 mm; t = 2.0 s: x = −40 mm."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Li độ của con lắc tại t = 1,0 s là",
       "en": "The displacement of the pendulum at t = 1.0 s is"
      },
      "chon": [
       {
        "vi": "0 mm.",
        "en": "0 mm."
       },
       {
        "vi": "40 mm.",
        "en": "40 mm."
       },
       {
        "vi": "−40 mm.",
        "en": "−40 mm."
       },
       {
        "vi": "20 mm.",
        "en": "20 mm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đồ thị cắt trục t tại t = 1,0 s: vật qua vị trí cân bằng, x = 0.",
       "en": "The graph crosses the t-axis at t = 1.0 s: the bob passes the equilibrium position, x = 0."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the units first: x is in millimetres.",
     "Trước hết xem đơn vị: x tính bằng milimét."
    ],
    [
     "At t equals zero, the bob is at the positive extreme position, forty millimetres.",
     "Tại t = 0, quả nặng ở vị trí biên dương, 40 mm."
    ],
    [
     "At two seconds, it is at the negative extreme position, minus forty millimetres.",
     "Tại 2 s, nó ở vị trí biên âm, −40 mm."
    ]
   ],
   "hoiGV": [
    [
     "How long does one complete oscillation take?",
     "Một dao động toàn phần mất bao lâu?",
     "4 seconds: from 40 mm back to 40 mm (4 giây)."
    ],
    [
     "Can you write the equation of this motion?",
     "Em viết được phương trình của dao động này không?",
     "x = 40 cos(πt/2) mm; check: t = 0.5 s gives 40 cos(π/4) ≈ 28.3 mm (kiểm tra: t = 0,5 s cho ≈ 28,3 mm)."
    ]
   ],
   "lenh": [
    [
     "Read the values from the graph in your groups.",
     "Các nhóm đọc giá trị trên đồ thị."
    ],
    [
     "Say your answers in English.",
     "Nói đáp án bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "millimetre",
     "/ˈmɪlimiːtə(r)/",
     "milimét"
    ],
    [
     "positive extreme position",
     "/ˈpɒzətɪv ɪkˈstriːm pəˈzɪʃn/",
     "vị trí biên dương"
    ],
    [
     "cross the axis",
     "/krɒs ði ˈæksɪs/",
     "cắt trục"
    ]
   ],
   "meo": "Hoạt động SGK tr.8 (Hình 1.3), đối chiếu trực tiếp trang PDF 9: x tính bằng mm, A = 40 mm, x = 0 lúc 1,0 s và 3,0 s, x = −40 mm lúc 2,0 s. **Đã sửa so với PowerPoint của thầy:** PPT ghi “A = 40cm” và bảng thời điểm 0; 1,0; 2,0 s – bài giảng theo SGK (mm; t = 0; 0,5 s; 2,0 s). Li độ tại 0,5 s đọc trên đồ thị ≈ 28 mm; lớp khá: viết phương trình x = 40cos(πt/2) mm và tính 40cos(π/4) ≈ 28,3 mm. Câu “Mô tả dao động của con lắc đồng hồ” (Em có thể) làm tương tự ở slide 21."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "Câu hỏi (SGK tr.8): biên độ dao động của pit-tông",
    "en": "Question (p.8): the amplitude of a piston"
   },
   "khoi": [
    {
     "p": {
      "vi": "Pit-tông của một động cơ đốt trong dao động trên một đoạn thẳng dài 16 cm và làm cho trục khuỷu của động cơ quay đều (Hình 1.4). Xác định biên độ dao động của một điểm trên mặt pit-tông.",
      "en": "The piston of an internal combustion engine oscillates along a straight line 16 cm long and turns the crankshaft at a steady rate (Figure 1.4). Find the amplitude of a point on the piston's surface."
     }
    },
    {
     "hinh": "vl11-bai01/pit-tong.svg",
     "w": 800,
     "h": 400,
     "alt": "Sơ đồ xi lanh, pit-tông ở vị trí cao nhất và thấp nhất cách nhau 16 cm, tay biên nối với trục khuỷu",
     "chu": {
      "vi": "Quỹ đạo của pit-tông L = 16 cm = 2A → A = 8 cm",
      "en": "The piston's path L = 16 cm = 2A → A = 8 cm"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Biên độ dao động của một điểm trên mặt pit-tông là",
       "en": "The amplitude of a point on the piston's surface is"
      },
      "chon": [
       {
        "vi": "8 cm.",
        "en": "8 cm."
       },
       {
        "vi": "16 cm.",
        "en": "16 cm."
       },
       {
        "vi": "32 cm.",
        "en": "32 cm."
       },
       {
        "vi": "4 cm.",
        "en": "4 cm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đoạn thẳng 16 cm là chiều dài quỹ đạo L = 2A → A = L/2 = 8 cm.",
       "en": "The 16 cm line is the path length L = 2A → A = L/2 = 8 cm."
      }
     }
    }
   ],
   "giang": [
    [
     "The piston moves between two extreme positions, 16 centimetres apart.",
     "Pit-tông chuyển động giữa hai vị trí biên cách nhau 16 cm."
    ],
    [
     "The path length is two A, so the amplitude is eight centimetres.",
     "Chiều dài quỹ đạo bằng 2A, nên biên độ là 8 cm."
    ]
   ],
   "hoiGV": [
    [
     "Where is the equilibrium position of the piston?",
     "Vị trí cân bằng của pit-tông ở đâu?",
     "In the middle of the 16 cm path (ở chính giữa đoạn 16 cm)."
    ]
   ],
   "lenh": [
    [
     "Do this question on your own.",
     "Các em tự làm câu này."
    ]
   ],
   "tu": [
    [
     "internal combustion engine",
     "/ɪnˈtɜːnl kəmˈbʌstʃən ˈendʒɪn/",
     "động cơ đốt trong"
    ],
    [
     "crankshaft",
     "/ˈkræŋkʃɑːft/",
     "trục khuỷu"
    ],
    [
     "cylinder",
     "/ˈsɪlɪndə(r)/",
     "xi lanh"
    ],
    [
     "path length",
     "/pɑːθ leŋθ/",
     "chiều dài quỹ đạo"
    ]
   ],
   "meo": "Câu hỏi SGK tr.8 (khung “?”, Hình 1.4). **Đã sửa:** PowerPoint của thầy ghi “(Hình 1.5)” – trong SGK, pit-tông là Hình 1.4, Hình 1.5 là cảm biến khoảng cách. PPT có lời giải “L = 16cm” (mất bước cuối) → A = 8 cm. Liên hệ: pit-tông xe máy của gia đình học sinh."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "3. Liên hệ giữa dao động điều hoà và chuyển động tròn đều (Em có biết)",
    "en": "3. The link between SHM and uniform circular motion (Did you know?)"
   },
   "khoi": [
    {
     "hinh": "vl11-bai01/tron-deu.svg",
     "w": 800,
     "h": 400,
     "alt": "Điểm M chuyển động tròn đều quanh O, Q là hình chiếu của M trên trục Ox, góc hợp bởi OM và Ox là ωt + φ",
     "chu": {
      "vi": "Hình 1.6 (vẽ lại): Q là hình chiếu của M trên trục Ox",
      "en": "Figure 1.6 (redrawn): Q is the projection of M onto the x-axis"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Điểm M chuyển động tròn đều quanh O với tốc độ góc ω thì hình chiếu Q của M trên trục Ox dao động điều hoà: **x = OM cos(ωt + φ)**.",
       "en": "If point M moves uniformly around O with angular speed ω, its projection Q on the x-axis undergoes SHM: **x = OM cos(ωt + φ)**."
      },
      {
       "vi": "Biên độ bằng bán kính: **A = R**; tần số góc bằng tốc độ góc; pha dao động bằng góc hợp bởi OM với trục Ox.",
       "en": "The amplitude equals the radius: **A = R**; the angular frequency equals the angular speed; the phase equals the angle between OM and the x-axis."
      }
     ]
    },
    {
     "p": {
      "vi": "**Hình 1.7:** chiếu sáng một vật gắn trên thanh quay tròn đều và quả cầu của con lắc lò xo – hai bóng trên màn luôn trùng nhau (xem lại video ở slide 10).",
      "en": "**Figure 1.7:** light shines on an object on a rotating rod and on the ball of a spring pendulum – their shadows on the screen always move together (see the video on slide 10 again)."
     }
    }
   ],
   "giang": [
    [
     "Point M moves around the circle at constant speed. Q is its shadow on the x-axis.",
     "Điểm M chuyển động tròn đều. Q là bóng của nó trên trục x."
    ],
    [
     "Q moves back and forth between minus R and plus R. Its displacement is x equals R cos of omega t plus phi.",
     "Q chuyển động qua lại giữa −R và +R. Li độ của nó là x = R cos(ωt + φ)."
    ],
    [
     "So the amplitude equals the radius, and the phase is the angle of OM.",
     "Vậy biên độ bằng bán kính, còn pha là góc của OM."
    ]
   ],
   "hoiGV": [
    [
     "Where is M when Q is at the equilibrium position?",
     "Khi Q ở vị trí cân bằng thì M ở đâu?",
     "At the top or the bottom of the circle (ở điểm cao nhất hoặc thấp nhất của đường tròn)."
    ],
    [
     "A point moves around a circle of radius 5 cm. What is the amplitude of its projection?",
     "Một điểm chuyển động tròn đều bán kính 5 cm. Biên độ của hình chiếu là bao nhiêu?",
     "5 cm, because A = R (5 cm vì A = R)."
    ]
   ],
   "lenh": [
    [
     "Look at Figure 1.6 and discuss with your partner.",
     "Quan sát Hình 1.6 và thảo luận với bạn."
    ]
   ],
   "tu": [
    [
     "projection",
     "/prəˈdʒekʃn/",
     "hình chiếu"
    ],
    [
     "angular speed",
     "/ˈæŋɡjələ spiːd/",
     "tốc độ góc"
    ],
    [
     "radius",
     "/ˈreɪdiəs/",
     "bán kính"
    ],
    [
     "rotate",
     "/rəʊˈteɪt/",
     "quay"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide “3. Liên hệ giữa dđđh và chuyển động tròn đều”: A = R, tần số góc bằng tốc độ góc, pha bằng góc hợp bởi OM với Ox) và SGK tr.9 (Em có biết, Hình 1.6, 1.7). Ôn lại tốc độ góc ở Vật lí 10 (Bài 31). Liên môn Toán 11: cos là hoành độ của điểm trên đường tròn lượng giác."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Simple harmonic motion"
   },
   "tieu": {
    "vi": "Từ dữ liệu cảm biến đến đường hình sin",
    "en": "From sensor data to a sine curve"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Em có biết (SGK tr.8):** vị trí của con lắc đơn dao động nhỏ (α₀ ≤ 10°) được đo bằng **cảm biến khoảng cách** nối với máy tính (Hình 1.5); màn hình cho đồ thị hình sin. Dưới đây là bảng số liệu mẫu của một lần đo:",
      "en": "**Did you know? (p.8):** the position of a simple pendulum swinging through small angles (α₀ ≤ 10°) is measured by a **motion sensor** connected to a computer (Figure 1.5); the screen shows a sine graph. Here is a sample data table from one run:"
     }
    },
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "t (s)",
           "en": "t (s)"
          },
          {
           "vi": "x (mm)",
           "en": "x (mm)"
          }
         ],
         "hang": [
          [
           {
            "vi": "0",
            "en": "0"
           },
           {
            "vi": "29,8",
            "en": "29.8"
           }
          ],
          [
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "0,3",
            "en": "0.3"
           }
          ],
          [
           {
            "vi": "1,0",
            "en": "1.0"
           },
           {
            "vi": "−30,1",
            "en": "−30.1"
           }
          ],
          [
           {
            "vi": "1,5",
            "en": "1.5"
           },
           {
            "vi": "−0,2",
            "en": "−0.2"
           }
          ],
          [
           {
            "vi": "2,0",
            "en": "2.0"
           },
           {
            "vi": "29,9",
            "en": "29.9"
           }
          ],
          [
           {
            "vi": "2,5",
            "en": "2.5"
           },
           {
            "vi": "0,4",
            "en": "0.4"
           }
          ],
          [
           {
            "vi": "3,0",
            "en": "3.0"
           },
           {
            "vi": "−29,7",
            "en": "−29.7"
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
          "vi": "**Bước 1 (1.3.NC1a):** chép bảng vào bảng tính (hoặc vở), tìm x lớn nhất → A ≈ 30 mm.",
          "en": "**Step 1 (1.3.NC1a):** copy the table into a spreadsheet (or your notebook) and find the largest x → A ≈ 30 mm."
         },
         {
          "vi": "**Bước 2:** sau bao lâu x lặp lại giá trị cũ? → một dao động toàn phần mất 2,0 s.",
          "en": "**Step 2:** after how long does x repeat its value? → one complete oscillation takes 2.0 s."
         },
         {
          "vi": "**Bước 3:** viết phương trình x = 30 cos(πt) (mm) (lúc t = 0 vật ở biên dương nên φ = 0).",
          "en": "**Step 3:** write the equation x = 30 cos(πt) (mm) (at t = 0 the bob is at the positive extreme, so φ = 0)."
         },
         {
          "vi": "**Bước 4 (NLc, NLd):** vẽ sơ đồ hệ thống: **dữ liệu vị trí (đầu vào) → mô hình hình sin (thuật toán khớp hàm) → đồ thị, A và chu kì (hiển thị)**.",
          "en": "**Step 4 (NLc, NLd):** draw the system: **position data (input) → sine model (fitting algorithm) → graph, A and period (output)**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao các giá trị đo (29,8; −30,1; 29,9 mm…) không đúng bằng ±30 mm?",
       "en": "Why are the measured values (29.8, −30.1, 29.9 mm…) not exactly ±30 mm?"
      },
      "chon": [
       {
        "vi": "Vì phép đo luôn có sai số nhỏ.",
        "en": "Because every measurement has small errors."
       },
       {
        "vi": "Vì con lắc không dao động.",
        "en": "Because the pendulum does not oscillate."
       },
       {
        "vi": "Vì biên độ thay đổi rất nhanh.",
        "en": "Because the amplitude changes very fast."
       },
       {
        "vi": "Vì cảm biến đo thời gian sai.",
        "en": "Because the sensor measures time wrongly."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mọi phép đo đều có sai số; thuật toán khớp hàm tìm đường hình sin gần nhất với tất cả các điểm, nên vẫn xác định được A ≈ 30 mm.",
       "en": "Every measurement has errors; a fitting algorithm finds the sine curve closest to all the points, so it still gives A ≈ 30 mm."
      }
     }
    }
   ],
   "giang": [
    [
     "A computer gets many data points from the sensor. It looks for a pattern.",
     "Máy tính nhận rất nhiều điểm số liệu từ cảm biến. Nó tìm một quy luật."
    ],
    [
     "The pattern is a sine curve. The software can find the amplitude and the period automatically.",
     "Quy luật là đường hình sin. Phần mềm có thể tự tìm biên độ và chu kì."
    ],
    [
     "But we must still check the result with physics.",
     "Nhưng ta vẫn phải kiểm tra kết quả bằng hiểu biết vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What is the input of this system? What is the output?",
     "Đầu vào của hệ thống là gì? Đầu ra là gì?",
     "Input: position data; output: the graph, A and the period (đầu vào: dữ liệu vị trí; đầu ra: đồ thị, A, chu kì)."
    ],
    [
     "If the software says A = 300 mm for this table, is it right?",
     "Nếu phần mềm báo A = 300 mm với bảng này thì có đúng không?",
     "No, the largest x is about 30 mm – we must check (không, x lớn nhất chỉ khoảng 30 mm – phải kiểm tra lại)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Draw the block diagram on your mini whiteboard.",
     "Làm việc nhóm. Vẽ sơ đồ khối lên bảng con."
    ]
   ],
   "tu": [
    [
     "data point",
     "/ˈdeɪtə pɔɪnt/",
     "điểm số liệu"
    ],
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "fitting algorithm",
     "/ˈfɪtɪŋ ˈælɡərɪðəm/",
     "thuật toán khớp hàm"
    ]
   ],
   "meo": "Hoạt động năng lực số và AI theo Phụ lục III (1.3.NC1a; NLc; NLd; mục tiêu AI nhận diện mẫu hình sin). **Số liệu là số liệu mẫu do bài giảng tạo** theo x = 30cos(πt) mm có sai số nhỏ (không phải số liệu SGK) – thầy có thể thay bằng số liệu đo thật (điện thoại có ứng dụng phyphox đo gia tốc/vị trí). Làm được khi không có mạng: in bảng, học sinh làm trên vở; có máy tính: dán vào bảng tính, vẽ biểu đồ điểm (scatter) để thấy hình sin. Không yêu cầu học sinh dùng công cụ AI trực tuyến."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về phương trình dao động điều hoà",
    "en": "Period 2 · Activity 3.2. Practice: the equation of simple harmonic motion"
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
         "vi": "Cho x = 10 cos(4πt − π/6) (cm). Biên độ và pha ban đầu bằng bao nhiêu?",
         "en": "Given x = 10 cos(4πt − π/6) (cm), what are the amplitude and the initial phase?"
        },
        "dap": {
         "vi": "A = 10 cm; φ = −π/6 rad (giữ cả dấu trừ).",
         "en": "A = 10 cm; φ = −π/6 rad (keep the minus sign)."
        }
       },
       {
        "cau": {
         "vi": "Một vật dao động điều hoà trên quỹ đạo dài 12 cm. Biên độ dao động là bao nhiêu?",
         "en": "An object undergoes SHM along a path 12 cm long. What is its amplitude?"
        },
        "dap": {
         "vi": "A = 12/2 = 6 cm.",
         "en": "A = 12/2 = 6 cm."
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
         "vi": "Cho x = 8 cos(2πt + π/3) (cm). Tính li độ tại t = 0.",
         "en": "Given x = 8 cos(2πt + π/3) (cm), find the displacement at t = 0."
        },
        "dap": {
         "vi": "x = 8 cos(π/3) = 8 · 0,5 = 4 cm.",
         "en": "x = 8 cos(π/3) = 8 × 0.5 = 4 cm."
        }
       },
       {
        "cau": {
         "vi": "Viết x = 4 sin(2πt) (cm) dưới dạng côsin. Pha ban đầu bằng bao nhiêu?",
         "en": "Write x = 4 sin(2πt) (cm) as a cosine. What is the initial phase?"
        },
        "chon": [
         "π/2 rad",
         "−π/2 rad",
         "0",
         "π rad"
        ],
        "dung": 1,
        "dap": {
         "vi": "sin α = cos(α − π/2) → x = 4 cos(2πt − π/2) (cm); φ = −π/2 rad.",
         "en": "sin α = cos(α − π/2) → x = 4 cos(2πt − π/2) (cm); φ = −π/2 rad."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “x = A cos(ωt + φ)”.",
         "en": "Read aloud in English: x = A cos(ωt + φ)."
        },
        "dap": {
         "vi": "“x equals A cos of omega t plus phi.”",
         "en": "“x equals A cos of omega t plus phi.”"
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
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "“We choose box number three.” (Đội em chọn hộp số 3.)"
    ]
   ],
   "lenh": [
    [
     "Write your answer on the mini whiteboard.",
     "Viết đáp số lên bảng con."
    ]
   ],
   "tu": [
    [
     "mystery box",
     "/ˈmɪstri bɒks/",
     "hộp bí mật"
    ],
    [
     "minus sign",
     "/ˈmaɪnəs saɪn/",
     "dấu trừ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Cá nhân rồi trao đổi cặp — Câu hỏi lấy từ câu hỏi tự kiểm tra của trang tóm tắt (bai/vl11-dao-dong-dieu-hoa.json: 10cos(4πt − π/6), quỹ đạo 12 cm, 8cos(2πt + π/3), ví dụ 4sin(2πt)) – đã tính lại: 10 cm và −π/6; 6 cm; 4 cm; −π/2. Câu đổi sin sang cos dành cho lớp khá (dùng kiến thức Toán 11)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về phương trình dao động điều hoà",
    "en": "Period 2 · Activity 3.2. Practice: the equation of simple harmonic motion"
   },
   "tieu": {
    "vi": "Đúng hay sai?",
    "en": "True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 20,
      "cau": [
       {
        "vi": "Dao động cơ là chuyển động qua lại quanh vị trí cân bằng.",
        "en": "Mechanical oscillation is a back-and-forth motion about an equilibrium position.",
        "dung": true,
        "giai": {
         "vi": "Đúng: định nghĩa SGK tr.6.",
         "en": "True: the definition on page 6."
        }
       },
       {
        "vi": "Mọi dao động cơ đều là dao động tuần hoàn.",
        "en": "Every mechanical oscillation is periodic.",
        "dung": false,
        "giai": {
         "vi": "Sai: cành cây đu đưa trong gió dao động nhưng không tuần hoàn.",
         "en": "False: a branch swaying in the wind oscillates but is not periodic."
        }
       },
       {
        "vi": "Biên độ dao động có thể là số âm.",
        "en": "The amplitude can be negative.",
        "dung": false,
        "giai": {
         "vi": "Sai: A > 0; chỉ li độ x mới có thể âm.",
         "en": "False: A > 0; only the displacement x can be negative."
        }
       },
       {
        "vi": "Đồ thị li độ – thời gian của dao động điều hoà là đường hình sin.",
        "en": "The displacement–time graph of SHM is a sine curve.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Pha ban đầu là pha của dao động tại thời điểm t = 0.",
        "en": "The initial phase is the phase of the oscillation at t = 0.",
        "dung": true,
        "giai": {
         "vi": "Đúng: tại t = 0, ωt + φ = φ.",
         "en": "True: at t = 0, ωt + φ = φ."
        }
       },
       {
        "vi": "Hình chiếu của một điểm chuyển động tròn đều bán kính R lên đường kính dao động với biên độ 2R.",
        "en": "The projection of a point in uniform circular motion of radius R onto a diameter oscillates with amplitude 2R.",
        "dung": false,
        "giai": {
         "vi": "Sai: biên độ là R; 2R là chiều dài quỹ đạo.",
         "en": "False: the amplitude is R; 2R is the path length."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and decide: true or false?",
     "Nghe và quyết định: đúng hay sai?"
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between displacement and amplitude?",
     "Li độ và biên độ khác nhau thế nào?",
     "Displacement changes with time and can be negative; amplitude is the largest displacement and is positive (li độ thay đổi theo thời gian, có thể âm; biên độ là li độ cực đại, luôn dương)."
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds for each statement.",
     "Mỗi câu có hai mươi giây."
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu, mệnh đề"
    ],
    [
     "true or false",
     "/truː ɔː fɔːls/",
     "đúng hay sai"
    ]
   ],
   "meo": "Câu đúng/sai tổng hợp từ sơ đồ tổng kết của PowerPoint (dao động cơ – dao động tuần hoàn – dao động điều hoà, đồ thị hình sin) và lỗi thường gặp (biên độ âm, nhầm R và 2R)."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: dao động quanh em (Em có thể)",
    "en": "Application: oscillations around you (You can)"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ví dụ",
        "en": "Example"
       },
       {
        "vi": "Mô tả",
        "en": "Description"
       }
      ],
      "hang": [
       [
        {
         "vi": "Con lắc đồng hồ treo tường",
         "en": "The pendulum of a wall clock"
        },
        {
         "vi": "Qua lại quanh vị trí dây treo thẳng đứng; lặp lại sau những khoảng thời gian bằng nhau; góc lệch nhỏ nên gần đúng là dao động điều hoà.",
         "en": "Back and forth about the vertical position; repeats after equal time intervals; the angle is small, so it is nearly simple harmonic."
        }
       ],
       [
        {
         "vi": "Pit-tông xe máy",
         "en": "The piston of a motorbike"
        },
        {
         "vi": "Lên xuống giữa hai vị trí biên; biên độ bằng nửa hành trình pit-tông.",
         "en": "Up and down between two extreme positions; the amplitude is half of the piston stroke."
        }
       ],
       [
        {
         "vi": "Thuyền ở cảng An Thới",
         "en": "A boat in An Thoi harbour"
        },
        {
         "vi": "Nhấp nhô lên xuống quanh vị trí cân bằng; sóng thay đổi nên không hoàn toàn tuần hoàn.",
         "en": "Bobs up and down about its equilibrium position; the waves keep changing, so it is not exactly periodic."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Nhiệm vụ:** Chọn một ví dụ, mô tả trong 1 phút bằng tiếng Anh: vị trí cân bằng, vị trí biên, có tuần hoàn không.",
      "en": "**Task:** Choose one example and describe it in English in 1 minute: the equilibrium position, the extreme positions and whether it is periodic."
     }
    }
   ],
   "giang": [
    [
     "Choose one example and describe its motion.",
     "Chọn một ví dụ và mô tả chuyển động của nó."
    ],
    [
     "Use the sentence frames on your vocabulary list.",
     "Dùng các mẫu câu trong bảng từ vựng."
    ]
   ],
   "hoiGV": [
    [
     "Is the motion of a boat on the sea a simple harmonic motion?",
     "Chuyển động của con thuyền trên biển có phải dao động điều hoà không?",
     "Only approximately, because the waves are not regular (chỉ gần đúng, vì sóng không đều)."
    ]
   ],
   "lenh": [
    [
     "Present your example in one minute.",
     "Trình bày ví dụ trong một phút."
    ]
   ],
   "tu": [
    [
     "wall clock",
     "/ˈwɔːl klɒk/",
     "đồng hồ treo tường"
    ],
    [
     "stroke",
     "/strəʊk/",
     "hành trình (pit-tông)"
    ],
    [
     "bob",
     "/bɒb/",
     "nhấp nhô; quả nặng con lắc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Theo SGK tr.9 “Em có thể” (pit-tông; mô tả dao động điều hoà của con lắc đồng hồ). Ví dụ thuyền ở cảng An Thới là ví dụ địa phương bổ sung. Thiếu giờ: giao làm ở nhà cùng sơ đồ tư duy."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "ghepThe",
      "cap": [
       [
        "oscillation",
        "dao động"
       ],
       [
        "periodic motion",
        "chuyển động tuần hoàn"
       ],
       [
        "simple harmonic motion",
        "dao động điều hoà"
       ],
       [
        "equilibrium position",
        "vị trí cân bằng"
       ],
       [
        "displacement",
        "li độ"
       ],
       [
        "amplitude",
        "biên độ"
       ],
       [
        "initial phase",
        "pha ban đầu"
       ],
       [
        "sinusoidal graph",
        "đồ thị hình sin"
       ],
       [
        "uniform circular motion",
        "chuyển động tròn đều"
       ],
       [
        "free oscillation",
        "dao động tự do"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Match the cards.",
     "Cùng ôn từ mới. Ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the amplitude of x = 5 cos(πt) cm?",
     "Biên độ của x = 5 cos(πt) cm là bao nhiêu?",
     "5 cm."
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
     "ghép, nối"
    ]
   ],
   "meo": "Trò chơi củng cố theo kết cấu bài – kiểm tra nhanh từ vựng cuối bài theo tài liệu tập huấn: 9 cặp lấy đúng bảng từ vựng slide 4 (Lesson 1) và free oscillation. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Dao động cơ: chuyển động qua lại quanh vị trí cân bằng. Dao động tuần hoàn: sau những khoảng thời gian bằng nhau vật trở lại vị trí cũ theo hướng cũ.",
       "en": "Mechanical oscillation: a back-and-forth motion about an equilibrium position. Periodic motion: after equal time intervals the object returns to the same position, moving in the same direction."
      },
      {
       "vi": "Dao động điều hoà: đồ thị li độ – thời gian là đường hình sin; phương trình x = A cos(ωt + φ).",
       "en": "Simple harmonic motion: the displacement–time graph is a sine curve; the equation is x = A cos(ωt + φ)."
      },
      {
       "vi": "x: li độ; A: biên độ (A > 0, quỹ đạo dài 2A); ωt + φ: pha; φ: pha ban đầu (rad).",
       "en": "x: displacement; A: amplitude (A > 0, path length 2A); ωt + φ: phase; φ: initial phase (rad)."
      },
      {
       "vi": "Hình chiếu của chuyển động tròn đều lên một đường kính là dao động điều hoà với A = R.",
       "en": "The projection of uniform circular motion onto a diameter is SHM with A = R."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: x equals A cos of omega t plus phi.",
     "Cùng tổng kết. Nhớ: x = A cos(ωt + φ)."
    ]
   ],
   "hoiGV": [
    [
     "Define simple harmonic motion in English.",
     "Định nghĩa dao động điều hoà bằng tiếng Anh.",
     "SHM is a periodic motion in which the displacement is a cosine (or sine) function of time."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo sơ đồ tổng kết của PowerPoint (Dao động cơ → Dao động tuần hoàn → Dao động điều hoà; Biên – VTCB – Biên; đồ thị hình sin) và mục “Em đã học” SGK tr.9. Dùng 3 câu phiếu ra lớp (khbd.clil.danhGia.exit) trong 2 phút nếu còn giờ."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Học bài theo mục Em đã học; làm bài tập Sách bài tập Vật lí 11 Bài 1 và đề luyện tập trên trang.",
       "en": "Learn the summary; do the Physics 11 workbook exercises for Lesson 1 and the practice test on the website."
      },
      {
       "vi": "**Sản phẩm số (3.1.NC1b):** vẽ sơ đồ tư duy (trên giấy hoặc phần mềm) hệ thống hoá: dao động cơ – tuần hoàn – điều hoà; li độ, biên độ, pha, pha ban đầu (có tên tiếng Anh).",
       "en": "**Digital product (3.1.NC1b):** make a mind map (on paper or with software) of: mechanical – periodic – simple harmonic oscillation; displacement, amplitude, phase, initial phase (with English names)."
      },
      {
       "vi": "**Tìm kiếm (1.1.NC1b):** tìm 1 video ngắn về một dao động tự do trong thực tế, ghi nguồn; mô tả vị trí cân bằng và vị trí biên.",
       "en": "**Search (1.1.NC1b):** find a short video of a real free oscillation and note the source; describe its equilibrium and extreme positions."
      },
      {
       "vi": "Chuẩn bị Bài 2. Mô tả dao động điều hoà (chu kì, tần số, tần số góc, độ lệch pha).",
       "en": "Prepare Lesson 2. Describing simple harmonic motion (period, frequency, angular frequency, phase difference)."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make a mind map and find a video of a free oscillation.",
     "Bài về nhà: vẽ sơ đồ tư duy và tìm một video về dao động tự do."
    ],
    [
     "Next time: Describing simple harmonic motion.",
     "Buổi sau: Mô tả dao động điều hoà."
    ]
   ],
   "hoiGV": [
    [
     "What will you put in the centre of your mind map?",
     "Em sẽ đặt gì ở giữa sơ đồ tư duy?",
     "Simple harmonic motion, x = A cos(ωt + φ) (dao động điều hoà)."
    ]
   ],
   "lenh": [
    [
     "Submit your mind map before the next lesson.",
     "Nộp sơ đồ tư duy trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ]
   ],
   "meo": "Sản phẩm đáp ứng năng lực số 3.1.NC1b và 1.1.NC1b (Phụ lục III). Nhắc học sinh ghi nguồn video, không tải video không rõ nguồn."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 2. Mô tả dao động điều hoà.",
      "en": "See you in Lesson 2. Describing simple harmonic motion."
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
