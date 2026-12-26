/* Bài giảng song ngữ – Vật lí 11 – Chương I. Dao động – Bài 3. Vận tốc, gia tốc trong dao động điều hoà
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 3. Vận tốc và gia tốc trong dao động điều hòa.pptx" (Drive, thư mục VL11, 1,4 MB) – ĐỌC ĐƯỢC CHỮ:
     câu hỏi khởi động (dựa vào đồ thị x – t xác định v, a?); Phiếu học tập số 1–4 (phương trình vận tốc, liên hệ v – x; đồ thị v – t có số liệu
     hai dao động; phương trình gia tốc, liên hệ v – a; đồ thị a – t và so sánh đồ thị x, v, a); nhận xét về chiều vận tốc, v sớm pha π/2;
     ví dụ luyện tập x = 2cos(πt + π/6) cm (π² = 10); bài vận dụng ω = 10 rad/s, x = 3 cm, v = 40 cm/s. Công thức và hình trong PPT bị mất khi đọc
     → dựng lại theo SGK; mọi đáp số đã tính lại.
   - Phụ lục III (kế hoạch giáo dục của giáo viên) Vật lí 11: 2 tiết, tuần 3, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính);
     năng lực số 1.3.NC1b (tổ chức, sắp xếp dữ liệu v, a trong môi trường số), 5.1.NC1a (xử lí sự cố khi dùng mô phỏng/cảm biến),
     5.3.NC1a (dùng phần mềm vẽ đồ thị/thí nghiệm ảo tạo mô hình minh hoạ a = −ω²x); mục tiêu AI: hệ thống AI xử lí dữ liệu để mô phỏng sự biến thiên
     liên tục của v, a theo thời gian; khung 3439: NLc (dùng công cụ AI/mô phỏng trực quan hoá đồ thị v, a; AI dùng thuật toán tính đạo hàm từ dữ liệu
     vị trí), NLd (cấu trúc hệ thống mô phỏng: đầu vào li độ → mô hình a = −ω²x → đầu ra đồ thị gia tốc).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT), Tập 2 – Lớp 11, "Lesson 3 – Velocity and acceleration in SHM": bảng 9 từ khoá
     (dùng đúng ở slide 4 và khbd.clil.tuVung), Summary, Worksheet 3. Công thức trong Worksheet 3 bị mất khi đọc: giữ câu 2 (con lắc 0,80 s, A = 15 cm –
     đã tính lại), câu 4 (mất số) được thay bằng số liệu tự chọn; câu 5 (Hình 3.1 của tài liệu) không dùng.
   - SGK Vật lí 11, Bài 3 (tr.13–16, chữ OCR): độ dốc đồ thị, Hình 3.1–3.3, phương trình (3.1)–(3.4), hoạt động dùng thước kẻ 20 cm,
     câu hỏi so sánh pha, các khoảng 0 – T/4…, câu hỏi x = 5cos4πt, hai bài cuối bài (tốc độ 20 cm/s – 10 cm/s – 40√3 cm/s²; Hình 3.4), Em đã học, Em có thể.
   - Trang tóm tắt bai/vl11-b03-van-toc-gia-toc.json (tên tiếng Anh, thuật ngữ, ví dụ). Hình: tự vẽ mới trong vl11-bai03/ (7 tệp SVG).
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT, Phiếu học tập số 2 ghi "Chu kì T = 0,2 s ⇨ T1 = T2 = 0,4 s": 0,2 s là NỬA chu kì đọc trên đồ thị; đúng là T₁ = T₂ = 0,4 s, ω = 2π/T = 5π rad/s;
     A₁ = 4π/5π = 0,8 cm; A₂ = 2π/5π = 0,4 cm (khớp PPT). Hình đồ thị của PPT bị mất → vẽ lại hai đường v – t cùng pha (chỉ để đọc số); thầy đối chiếu hình gốc.
   - Hình 3.1 vẽ lại: vị trí các điểm C, D, E, G, H do bài giảng tự đặt (C, H ở biên; E ở vị trí cân bằng; D, G ở giữa) – thầy đối chiếu SGK in.
   - SGK câu hỏi cuối bài 2 dùng Hình 3.4 (x tính bằng mm, A = 40 mm): OCR không đọc được hình → slide 20 dùng đồ thị TỰ VẼ "tương tự Hình 3.4"
     (A = 40 mm, T = 2,0 s, t = 0 vật qua vị trí cân bằng theo chiều dương); đáp số theo hình tự vẽ, KHÔNG phải đáp án SGK.
   - Ví dụ luyện tập PPT (tính lại): v = −2π sin(πt + π/6) cm/s; a = −2π² cos(πt + π/6) = −20cos(πt + π/6) cm/s²; t = 0,5 s: pha 2π/3,
     v = −π√3 ≈ −5,44 cm/s, a = +10 cm/s²; vmax = 2π ≈ 6,28 cm/s; amax = 20 cm/s².
   - Vận dụng PPT (tính lại): a = −ω²x = −250 cm/s² = −2,5 m/s²; A = √(3² + (40/10)²) = 5 cm; vmax = 50 cm/s; amax = 500 cm/s² = 5 m/s².
   - SGK câu 1 cuối bài (tính lại): (ωx)² = 20² − 10² = 300 → ωx = 10√3; a = ω·ωx = 40√3 → ω = 4 rad/s; A = 20/4 = 5 cm.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân, tiếng Anh dấu chấm.
   Soạn 14/12/2026 theo hướng dẫn chung bài giảng VL11 (mẫu vl12-bai09, vl10-bai05; luật cong-cu/kiem-bai-giang.js). Chưa chạy được node trên máy
   để kiểm tra tự động – phiên điều phối chạy kiem-bai-giang.js trước khi tải lên. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (25'), HĐ3.1. (14'), HĐ2.2. (18'), HĐ3.2. (14'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai03",
 "tomTat": "../#/bai/bai-3-van-toc-gia-toc-trong-dao-dong-dieu-hoa",
 "tieuDe": {
  "vi": "Bài 3. Vận tốc, gia tốc trong dao động điều hoà",
  "en": "Lesson 3. Velocity and acceleration in simple harmonic motion"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 3 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET Masses and Springs và Walter Fendt Spring Pendulum.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET Masses and Springs and Walter Fendt Spring Pendulum simulations."
    },
    {
     "vi": "Bảng phấn; thước kẻ 20 cm; con lắc lò xo treo (hoặc lò xo + quả nặng) để minh hoạ vị trí biên, vị trí cân bằng.",
     "en": "Board and chalk; a 20 cm ruler; a hanging spring–mass system to show the extreme positions and the equilibrium position."
    },
    {
     "vi": "Phiếu học tập số 1–4 (theo PowerPoint của thầy); phiếu từ vựng; bản in đồ thị x – t (Hình 3.1) cho các nhóm đặt thước.",
     "en": "Worksheets 1–4 (from the teacher's PowerPoint); the vocabulary list; printed x–t graphs (Figure 3.1) for groups to place rulers on."
    },
    {
     "vi": "Tệp bảng tính mẫu (cột t, x, v ≈ Δx/Δt, a ≈ Δv/Δt) cho hoạt động năng lực số; bản in bảng số liệu nếu lớp không có máy tính.",
     "en": "A sample spreadsheet (columns t, x, v ≈ Δx/Δt, a ≈ Δv/Δt) for the digital task; a printed data table if the class has no computers."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ 20 cm.",
     "en": "Physics 11 textbook, notebook, calculator, a 20 cm ruler."
    },
    {
     "vi": "Ôn Bài 1, 2 (li độ, biên độ, chu kì, tần số góc, pha); ôn vận tốc, gia tốc ở lớp 10 (độ dốc đồ thị).",
     "en": "Review Lessons 1 and 2 (displacement, amplitude, period, angular frequency, phase) and velocity and acceleration from Grade 10 (gradient of a graph)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính) nếu có.",
     "en": "One phone or computer with a spreadsheet app per group, if possible."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và các câu hỏi nhanh bằng tiếng Anh. Lớp khá: Mức 3 – nhóm mô tả bằng tiếng Anh đồ thị x, v, a của một dao động (“At the extreme position, the velocity is zero and…”) trong 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and the quick questions in English. Stronger classes: Level 3 – each group describes the x, v and a graphs of one oscillation in English (“At the extreme position, the velocity is zero and…”) for 2 minutes. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 3 – Velocity and acceleration in SHM, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "instantaneous velocity",
     "am": "/ˌɪnstənˈteɪniəs vəˈlɒsəti/",
     "nghia": "vận tốc tức thời",
     "cau": "The instantaneous velocity is obtained from the slope of the displacement–time graph."
    },
    {
     "tu": "gradient (slope)",
     "am": "/ˈɡreɪdiənt/ (/sləʊp/)",
     "nghia": "độ dốc",
     "cau": "The gradient of the graph changes continuously during the oscillation."
    },
    {
     "tu": "acceleration",
     "am": "/əkˌseləˈreɪʃn/",
     "nghia": "gia tốc",
     "cau": "The acceleration always acts towards the equilibrium position."
    },
    {
     "tu": "equilibrium position",
     "am": "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "nghia": "vị trí cân bằng",
     "cau": "The particle has zero displacement at the equilibrium position."
    },
    {
     "tu": "velocity–time graph",
     "am": "/vəˈlɒsəti taɪm ɡrɑːf/",
     "nghia": "đồ thị vận tốc – thời gian",
     "cau": "The area under a velocity–time graph represents the displacement."
    },
    {
     "tu": "acceleration–time graph",
     "am": "/əkˌseləˈreɪʃn taɪm ɡrɑːf/",
     "nghia": "đồ thị gia tốc – thời gian",
     "cau": "The acceleration–time graph is also sinusoidal."
    },
    {
     "tu": "derivative",
     "am": "/dɪˈrɪvətɪv/",
     "nghia": "đạo hàm",
     "cau": "Velocity is the derivative of displacement with respect to time."
    },
    {
     "tu": "sinusoidal",
     "am": "/ˌsaɪnəˈsɔɪdl/",
     "nghia": "có dạng hình sin",
     "cau": "The displacement, velocity, and acceleration graphs are all sinusoidal."
    },
    {
     "tu": "extreme positions",
     "am": "/ɪkˈstriːm pəˈzɪʃnz/",
     "nghia": "vị trí biên",
     "cau": "The extreme positions are the points of maximum displacement from equilibrium."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả độ dốc đồ thị và suy ra vận tốc",
       "en": "Describing the gradient of a graph to find velocity"
      },
      "mau": [
       "The gradient of the x–t graph is zero at point C, so the velocity is zero.",
       "The graph is steepest at the equilibrium position, so the speed is maximum there."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh pha của các đại lượng",
       "en": "Comparing phases"
      },
      "mau": [
       "Velocity leads displacement by pi over two.",
       "Acceleration is in antiphase with displacement."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả vận tốc, gia tốc tại các vị trí đặc biệt",
       "en": "Describing velocity and acceleration at special positions"
      },
      "mau": [
       "At the extreme positions, the velocity is zero and the acceleration has its maximum magnitude.",
       "At the equilibrium position, the acceleration is zero and the speed is maximum."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The maximum speed is omega A, which is … centimetres per second.",
       "The acceleration is minus omega squared x, which is … metres per second squared."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi so sánh độ dốc tại các điểm C, D, E, G, H; đọc phương trình v, a; mô tả đồ thị x, v, a; trình bày lời giải ví dụ; chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they compare the gradients at C, D, E, G and H, read the equations for v and a, describe the x, v and a graphs, present worked solutions, play the crossword, mystery boxes and card matching, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Vận tốc là độ dốc đồ thị x – t; phương trình v = −ωA sin(ωt + φ), v sớm pha π/2 so với x; |v| = ω√(A² − x²); gia tốc a = −ω²A cos(ωt + φ) = −ω²x, ngược pha với x, luôn hướng về vị trí cân bằng; đồ thị v – t, a – t hình sin; vmax = ωA, amax = ω²A.",
     "en": "Velocity is the gradient of the x–t graph; v = −ωA sin(ωt + φ), leading x by π/2; |v| = ω√(A² − x²); a = −ω²A cos(ωt + φ) = −ω²x, in antiphase with x and always towards equilibrium; sinusoidal v–t and a–t graphs; vmax = ωA, amax = ω²A."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả độ dốc, so sánh pha, nói về vận tốc – gia tốc ở biên và vị trí cân bằng trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe gradients, compare phases and talk about velocity and acceleration at the extreme and equilibrium positions in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ quan sát độ dốc đồ thị (định tính) đến phương trình (định lượng); suy luận pha từ đồ thị; vận dụng hệ thức độc lập thời gian vào bài toán nhiều bước; hiểu cách máy tính tính gần đúng đạo hàm từ dữ liệu vị trí.",
     "en": "From observing gradients (qualitative) to equations (quantitative); inferring phase from graphs; applying the time-independent relation to multi-step problems; understanding how a computer estimates derivatives from position data."
    },
    "culture": {
     "vi": "Pit-tông động cơ, võng đung đưa, con lắc đồng hồ; cảm biến gia tốc trong điện thoại thông minh; an toàn khi chơi xích đu (lực lớn nhất ở vị trí biên).",
     "en": "Engine pistons, swinging hammocks, pendulum clocks; the accelerometer in a smartphone; safety on a swing."
    }
   },
   "phieu": {
    "tomTat": [
     "For a particle in simple harmonic motion with displacement x = A cos(ωt + φ), the velocity is v = −ωA sin(ωt + φ) and the acceleration is a = −ω²A cos(ωt + φ) = −ω²x.",
     "The velocity–time and acceleration–time graphs are sinusoidal. Velocity leads displacement by π/2 radians, while acceleration is in antiphase with displacement.",
     "The acceleration always points towards the equilibrium position, and its magnitude is directly proportional to the magnitude of the displacement.",
     "At the extreme positions, the velocity is zero and the acceleration has its maximum magnitude ω²A. At the equilibrium position, the acceleration is zero while the speed has its maximum value ωA."
    ],
    "viDu": {
     "de": "A particle oscillates with x = 4cos(5t) cm. Find (a) its maximum speed, (b) the maximum magnitude of its acceleration, (c) its speed when x = 2.4 cm.",
     "buoc": [
      "Step 1 – Identify the quantities: comparing with x = A cos(ωt + φ): A = 4 cm, ω = 5 rad/s.",
      "Step 2 – Write the formulas: vmax = ωA; amax = ω²A; |v| = ω√(A² − x²).",
      "Step 3 – Substitute and conclude: vmax = 5 × 4 = 20 cm/s; amax = 25 × 4 = 100 cm/s² = 1 m/s²; |v| = 5√(16 − 5.76) = 5 × 3.2 = 16 cm/s."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "When a particle in SHM passes through the equilibrium position,",
      "chon": [
       "its speed is zero and its acceleration is maximum.",
       "its speed is maximum and its acceleration is zero.",
       "both its speed and its acceleration are maximum.",
       "both its speed and its acceleration are zero."
      ],
      "dung": 1,
      "dap": "B. At x = 0: |v| = ωA (maximum) and a = −ω²x = 0."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "instantaneous velocity",
        "vận tốc tức thời"
       ],
       [
        "gradient",
        "độ dốc"
       ],
       [
        "derivative",
        "đạo hàm"
       ],
       [
        "extreme positions",
        "vị trí biên"
       ]
      ],
      "dap": "1 – vận tốc tức thời; 2 – độ dốc; 3 – đạo hàm; 4 – vị trí biên."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Velocity ______ displacement by π/2 radians, while acceleration is in ______ with displacement. The acceleration always points towards the ______ position.",
      "dap": "leads; antiphase; equilibrium."
     },
     {
      "loai": "dungSai",
      "de": "A particle moves with x = 6cos(2πt) cm. Take π² ≈ 10.",
      "y": [
       {
        "en": "The maximum speed of the particle is 12π cm/s.",
        "dung": true
       },
       {
        "en": "At t = 0, the speed of the particle is maximum.",
        "dung": false
       },
       {
        "en": "At t = 0, the acceleration of the particle is about −240 cm/s².",
        "dung": true
       },
       {
        "en": "The acceleration and the displacement are in phase.",
        "dung": false
       }
      ],
      "dap": "a True: vmax = ωA = 2π × 6 = 12π cm/s. b False: at t = 0, x = 6 cm = A (extreme position), so v = 0. c True: a = −ω²x = −4π² × 6 = −24π² ≈ −240 cm/s². d False: a = −ω²x, they are in antiphase."
     },
     {
      "loai": "tinh",
      "de": "A pendulum takes 0.80 s to swing from one extreme position to the other. The amplitude of the oscillation is 15 cm. Calculate (a) the maximum speed of the pendulum bob; (b) the speed of the bob when its displacement is 9.0 cm from the equilibrium position.",
      "dap": "T = 2 × 0.80 = 1.6 s; ω = 2π/1.6 ≈ 3.93 rad/s. (a) vmax = ωA ≈ 3.93 × 15 ≈ 59 cm/s ≈ 0.59 m/s. (b) |v| = ω√(A² − x²) = 3.93 × √(225 − 81) = 3.93 × 12 ≈ 47 cm/s ≈ 0.47 m/s."
     },
     {
      "loai": "tinh",
      "de": "A particle undergoes SHM along the x-axis. As it passes through the equilibrium position, its speed is 0.20 m/s. When its speed is 0.12 m/s, the magnitude of its acceleration is 0.80 m/s². Calculate the amplitude of the oscillation.",
      "dap": "v² = ω²(A² − x²) → (ωx)² = vmax² − v² = 0.040 − 0.0144 = 0.0256 → ωx = 0.16 m/s. |a| = ω²x = ω × 0.16 = 0.80 → ω = 5 rad/s. A = vmax/ω = 0.20/5 = 0.04 m = 4 cm."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the acceleration of a particle in SHM always points towards the equilibrium position.",
      "dap": "a = −ω²x: a always has the opposite sign to x. When the particle is on the positive side (x > 0), a < 0; on the negative side (x < 0), a > 0. So the acceleration always points back towards x = 0, and its magnitude is proportional to the distance from equilibrium."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Summary và Worksheet 3, Lesson 3, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ câu con lắc 0,80 s (đã tính lại: 59 cm/s; 47 cm/s) và dạng câu “tốc độ ở vị trí cân bằng – tốc độ và gia tốc lúc sau → biên độ” (số liệu tài liệu bị mất khi đọc nên dùng số tự chọn, đáp số 4 cm); ví dụ mẫu tự soạn (tài liệu mất công thức); thêm câu chọn, nối cột, điền khuyết, đúng/sai, giải thích."
   },
   "docCongThuc": [
    [
     "x = A cos(ωt + φ)",
     "x equals A cos of omega t plus phi",
     "The displacement of a particle in SHM."
    ],
    [
     "v = −ωA sin(ωt + φ)",
     "v equals minus omega A sine of omega t plus phi",
     "The velocity equation; velocity leads displacement by pi over two."
    ],
    [
     "a = −ω²x",
     "a equals minus omega squared x",
     "The acceleration is proportional to the displacement and opposite in sign."
    ],
    [
     "vmax = ωA",
     "v max equals omega A",
     "The maximum speed, at the equilibrium position."
    ],
    [
     "amax = ω²A",
     "a max equals omega squared A",
     "The maximum magnitude of acceleration, at the extreme positions."
    ],
    [
     "A² = x² + v²/ω²",
     "A squared equals x squared plus v squared over omega squared",
     "The time-independent relation between x and v."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Suy ra được vận tốc (định tính) từ độ dốc đồ thị x – t; chỉ ra vị trí v = 0, |v| cực đại.",
      "en": "Finds velocity qualitatively from the gradient of the x–t graph; identifies where v = 0 and where |v| is maximum."
     },
     {
      "vi": "Viết đúng phương trình v, a từ phương trình x; nêu được v sớm pha π/2, a ngược pha với x; a hướng về vị trí cân bằng.",
      "en": "Writes v and a correctly from x; states that v leads x by π/2, a is in antiphase with x and points towards equilibrium."
     },
     {
      "vi": "Vận dụng vmax = ωA, amax = ω²A, a = −ω²x, |v| = ω√(A² − x²) giải bài tập, có đơn vị; đọc được số liệu từ đồ thị.",
      "en": "Uses vmax = ωA, amax = ω²A, a = −ω²x, |v| = ω√(A² − x²) to solve problems with units; reads data from graphs."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: gradient, instantaneous velocity, equilibrium position, extreme positions, sinusoidal, derivative.",
      "en": "Uses the key words correctly: gradient, instantaneous velocity, equilibrium position, extreme positions, sinusoidal, derivative."
     },
     {
      "vi": "Đọc đúng công thức “a equals minus omega squared x”; nói câu “Velocity leads displacement by pi over two.”",
      "en": "Reads “a equals minus omega squared x” correctly; says “Velocity leads displacement by pi over two.”"
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Ở vị trí nào vật có tốc độ cực đại? Gia tốc có độ lớn cực đại? Trả lời bằng tiếng Anh.",
      "en": "Where is the speed maximum? Where is the acceleration maximum? Answer in English."
     },
     {
      "vi": "Vật dao động với x = 5cos(2t) cm. Tính vmax và amax. (Đáp số: 10 cm/s; 20 cm/s²)",
      "en": "A particle moves with x = 5cos(2t) cm. Find vmax and amax. (Answer: 10 cm/s; 20 cm/s²)"
     },
     {
      "vi": "Viết nghĩa của gradient và sinusoidal.",
      "en": "Give the meaning of gradient and sinusoidal."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Xích đu nhanh nhất ở đâu? (6 phút)",
     "en": "Activity 1. Warm-up: where is a swing fastest? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Đặt vấn đề từ trải nghiệm",
     "en": "Posing a problem from experience"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; ôn độ dốc đồ thị (lớp 10) và các đại lượng của dao động; nêu vấn đề của bài.",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; review the gradient of a graph (Grade 10) and the quantities of oscillation; raise the lesson question."
    },
    "noiDung": {
     "vi": "Mục tiêu (Phụ lục I); năng lực số 1.3.NC1b, 5.1.NC1a, 5.3.NC1a, khung AI NLc, NLd; bảng 9 từ khoá của Bộ; câu hỏi mở đầu SGK tr.13; ô chữ 5 hàng, từ khoá SLOPE.",
     "en": "Objectives; digital skills 1.3.NC1b, 5.1.NC1a, 5.3.NC1a and AI goals NLc, NLd; the 9 key words; the opening question (p.13); a 5-row crossword with the keyword SLOPE."
    },
    "sanPham": {
     "vi": "Câu trả lời dự đoán “vận tốc = độ dốc của đồ thị x – t”; từ khoá SLOPE.",
     "en": "The prediction “velocity = the gradient of the x–t graph”; the keyword SLOPE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm cột “Dùng trong câu”, GV đọc mẫu 2–3 từ khó (slide 4); nêu câu hỏi mở đầu và nhắc lại cách tìm vận tốc từ đồ thị ở lớp 10 (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the lesson, the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T asks the opening question and reminds Ss how to find velocity from a graph in Grade 10 (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 3: velocity and acceleration in simple harmonic motion.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 3: Vận tốc, gia tốc trong dao động điều hoà."
       ],
       [
        "Take two minutes to read the third column silently.",
        "Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "In Grade 10, how did we find velocity from a displacement–time graph?",
        "Ở lớp 10, ta tìm vận tốc từ đồ thị độ dịch chuyển – thời gian thế nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại theo GV; nhớ lại “vận tốc bằng độ dốc đồ thị”; các đội giải ô chữ bằng tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat after T; they recall that “velocity equals the gradient of the graph”; teams solve the crossword in English.",
      "noi": [
       [
        "Listen and repeat: gradient, sinusoidal, derivative, equilibrium.",
        "Nghe và nhắc lại: gradient, sinusoidal, derivative, equilibrium."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh trả lời câu hỏi mở đầu; đội đoán đúng từ khoá SLOPE được cộng điểm.",
      "en": "Some Ss answer the opening question; the team that guesses the keyword SLOPE gets bonus points.",
      "noi": [
       [
        "What does the slope of an x–t graph tell us?",
        "Độ dốc của đồ thị x – t cho ta biết gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: vận tốc tức thời bằng độ dốc của đồ thị x – t; đồ thị dao động là đường hình sin nên độ dốc thay đổi liên tục – dẫn vào mục I.",
      "en": "T concludes: the instantaneous velocity equals the gradient of the x–t graph; the oscillation graph is sinusoidal, so the gradient changes all the time – this leads to part I.",
      "noi": [
       [
        "The slope changes all the time. Let's see how the velocity changes.",
        "Độ dốc thay đổi liên tục. Cùng xem vận tốc thay đổi thế nào."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Vận tốc trong dao động điều hoà (25 phút)",
     "en": "Activity 2.1. Velocity in simple harmonic motion (25 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phân tích độ dốc đồ thị; GV dẫn dắt đến phương trình",
     "en": "Analysing the slope of a graph; Teacher-guided derivation of the equation"
    },
    "mucTieu": {
     "vi": "Dùng thước xác định độ dốc đồ thị x – t tại các điểm, so sánh độ lớn vận tốc; viết được phương trình vận tốc (3.1); nêu vị trí v = 0, |v| cực đại; vận dụng |v| = ω√(A² − x²). Nhận biết đồ thị v – t là đường hình sin; so sánh pha v với x (sớm pha π/2); mô tả sự thay đổi vận tốc trong từng phần tư chu kì; đọc vmax, T, tính ω, A từ đồ thị v – t.",
     "en": "Use a ruler to find gradients on the x–t graph and compare speeds; write the velocity equation (3.1); state where v = 0 and where |v| is maximum; use |v| = ω√(A² − x²). Recognise the sinusoidal v–t graph; compare the phase of v with x (leading by π/2); describe how v changes in each quarter period; read vmax and T and calculate ω and A from a v–t graph."
    },
    "noiDung": {
     "vi": "Hình 3.1 (điểm C, D, E, G, H); Phiếu học tập số 1 (PPT); v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2); chiều vận tốc; công thức (3.2) |v| = ω√(A² − x²), A² = x² + v²/ω²; vmax = ωA ở vị trí cân bằng, v = 0 ở biên. Hình 3.2 (x và v với φ = 0); câu hỏi SGK tr.15 (sớm pha hay trễ pha, các khoảng 0 – T/4, T/4 – T/2, T/2 – 3T/4, 3T/4 – T); Phiếu học tập số 2: vmax₁ = 4π cm/s, vmax₂ = 2π cm/s, T = 0,4 s, ω = 5π rad/s, A₁ = 0,8 cm, A₂ = 0,4 cm.",
     "en": "Figure 3.1 (points C, D, E, G, H); Worksheet 1; v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2); the sign of v; (3.2) |v| = ω√(A² − x²), A² = x² + v²/ω²; vmax = ωA at equilibrium, v = 0 at the extreme positions. Figure 3.2 (x and v, φ = 0); the questions on page 15; Worksheet 2: vmax1 = 4π cm/s, vmax2 = 2π cm/s, T = 0.4 s, ω = 5π rad/s, A1 = 0.8 cm, A2 = 0.4 cm."
    },
    "sanPham": {
     "vi": "Bảng so sánh độ dốc tại C, D, E, G, H; Phiếu học tập số 1 hoàn chỉnh; đáp án các câu hỏi nhanh. Câu trả lời “v sớm pha π/2 so với x”; bảng thay đổi tốc độ theo phần tư chu kì; Phiếu học tập số 2 có số liệu.",
     "en": "The gradient comparison for C, D, E, G, H; the completed Worksheet 1; quick-question answers. The answer “v leads x by π/2”; the table of speed changes in each quarter; Worksheet 2 with values."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát bản in Hình 3.1, giao nhóm đặt thước 20 cm tiếp xúc đồ thị tại C, D, E, G, H (slide 7); phát Phiếu học tập số 1 (slide 8); giới thiệu công thức liên hệ v – x (slide 9). GV chiếu Hình 3.2, giao cặp trả lời hai câu hỏi SGK (slide 10); phát Phiếu học tập số 2, giao nhóm đọc đồ thị hai dao động (slide 11).",
      "en": "T hands out printed copies of Figure 3.1 and asks groups to place a 20 cm ruler touching the graph at C, D, E, G and H (slide 7); T hands out Worksheet 1 (slide 8); T introduces the v–x relation (slide 9). T shows Figure 3.2 and asks pairs to answer the two textbook questions (slide 10); T hands out Worksheet 2 and asks groups to read the graph of the two oscillations (slide 11).",
      "noi": [
       [
        "Place your ruler so that it just touches the curve at point C.",
        "Đặt thước sao cho mép thước vừa chạm đường cong tại điểm C."
       ],
       [
        "Write the velocity equation on Worksheet 1.",
        "Viết phương trình vận tốc vào Phiếu học tập số 1."
       ],
       [
        "Compare the two graphs. Which one reaches its maximum first?",
        "So sánh hai đồ thị. Đồ thị nào đạt cực đại trước?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đặt thước, so sánh độ dốc; đọc SGK tr.13–14, hoàn thành phiếu số 1; luyện tính |v| ở x = A/2. Cặp so sánh thời điểm cực đại của x và v (lệch T/4 ↔ π/2); nhóm đọc vmax, T trên đồ thị, tính ω, A.",
      "en": "Groups place the ruler and compare the gradients; they read pages 13–14 and complete Worksheet 1; they practise finding |v| at x = A/2. Pairs compare when x and v reach their maxima (a T/4 shift ↔ π/2); groups read vmax and T from the graph and calculate ω and A.",
      "noi": [
       [
        "Where is the ruler horizontal? Where is it steepest?",
        "Thước nằm ngang ở đâu? Dốc nhất ở đâu?"
       ],
       [
        "Half a period is 0.2 seconds. So what is the period?",
        "Nửa chu kì là 0,2 giây. Vậy chu kì là bao nhiêu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm báo cáo bằng câu mẫu “The gradient is zero at C and H, so the velocity is zero.”; một học sinh lên bảng viết phương trình vận tốc. Học sinh nói “Velocity leads displacement by pi over two.”; một nhóm trình bày Phiếu số 2.",
      "en": "Group members report with the frame “The gradient is zero at C and H, so the velocity is zero.”; one student writes the velocity equation on the board. Ss say “Velocity leads displacement by pi over two.”; one group presents Worksheet 2.",
      "noi": [
       [
        "Report your result in one sentence, please.",
        "Em báo cáo kết quả bằng một câu nhé."
       ],
       [
        "Read your answer for the amplitude, please.",
        "Em đọc kết quả biên độ nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: v = −ωA sin(ωt + φ); vận tốc biến thiên điều hoà cùng chu kì với li độ; v = 0 ở biên (vật đổi chiều), |v| = ωA ở vị trí cân bằng; v > 0 khi vật đi theo chiều dương. GV chốt: đồ thị v – t là đường hình sin, v sớm pha π/2 so với x; từ vmax và T tính được ω = 2π/T và A = vmax/ω. Hết tiết 1.",
      "en": "T concludes: v = −ωA sin(ωt + φ); velocity varies harmonically with the same period as displacement; v = 0 at the extreme positions (the object turns back), |v| = ωA at equilibrium; v > 0 when the object moves in the positive direction. T concludes: the v–t graph is sinusoidal and v leads x by π/2; from vmax and T we find ω = 2π/T and A = vmax/ω. End of period 1.",
      "noi": [
       [
        "The speed is maximum at the equilibrium position and zero at the extreme positions.",
        "Tốc độ cực đại ở vị trí cân bằng và bằng không ở vị trí biên."
       ],
       [
        "From the v–t graph we can find omega and the amplitude.",
        "Từ đồ thị v – t ta tìm được ω và biên độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập về vận tốc (14 phút)",
     "en": "Activity 3.1. Practice: velocity (14 min)"
    },
    "slide": [
     11,
     11
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân",
     "en": "A–B–C–D answer cards; individual"
    },
    "mucTieu": {
     "vi": "Nhận biết đồ thị v – t là đường hình sin; so sánh pha v với x (sớm pha π/2); mô tả sự thay đổi vận tốc trong từng phần tư chu kì; đọc vmax, T, tính ω, A từ đồ thị v – t.",
     "en": "Recognise the sinusoidal v–t graph; compare the phase of v with x (leading by π/2); describe how v changes in each quarter period; read vmax and T and calculate ω and A from a v–t graph."
    },
    "noiDung": {
     "vi": "Hình 3.2 (x và v với φ = 0); câu hỏi SGK tr.15 (sớm pha hay trễ pha, các khoảng 0 – T/4, T/4 – T/2, T/2 – 3T/4, 3T/4 – T); Phiếu học tập số 2: vmax₁ = 4π cm/s, vmax₂ = 2π cm/s, T = 0,4 s, ω = 5π rad/s, A₁ = 0,8 cm, A₂ = 0,4 cm.",
     "en": "Figure 3.2 (x and v, φ = 0); the questions on page 15; Worksheet 2: vmax1 = 4π cm/s, vmax2 = 2π cm/s, T = 0.4 s, ω = 5π rad/s, A1 = 0.8 cm, A2 = 0.4 cm."
    },
    "sanPham": {
     "vi": "Câu trả lời “v sớm pha π/2 so với x”; bảng thay đổi tốc độ theo phần tư chu kì; Phiếu học tập số 2 có số liệu.",
     "en": "The answer “v leads x by π/2”; the table of speed changes in each quarter; Worksheet 2 with values."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 3.2, giao cặp trả lời hai câu hỏi SGK (slide 10); phát Phiếu học tập số 2, giao nhóm đọc đồ thị hai dao động (slide 11).",
      "en": "T shows Figure 3.2 and asks pairs to answer the two textbook questions (slide 10); T hands out Worksheet 2 and asks groups to read the graph of the two oscillations (slide 11).",
      "noi": [
       [
        "Compare the two graphs. Which one reaches its maximum first?",
        "So sánh hai đồ thị. Đồ thị nào đạt cực đại trước?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Cặp so sánh thời điểm cực đại của x và v (lệch T/4 ↔ π/2); nhóm đọc vmax, T trên đồ thị, tính ω, A.",
      "en": "Pairs compare when x and v reach their maxima (a T/4 shift ↔ π/2); groups read vmax and T from the graph and calculate ω and A.",
      "noi": [
       [
        "Half a period is 0.2 seconds. So what is the period?",
        "Nửa chu kì là 0,2 giây. Vậy chu kì là bao nhiêu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nói “Velocity leads displacement by pi over two.”; một nhóm trình bày Phiếu số 2.",
      "en": "Ss say “Velocity leads displacement by pi over two.”; one group presents Worksheet 2.",
      "noi": [
       [
        "Read your answer for the amplitude, please.",
        "Em đọc kết quả biên độ nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: đồ thị v – t là đường hình sin, v sớm pha π/2 so với x; từ vmax và T tính được ω = 2π/T và A = vmax/ω. Hết tiết 1.",
      "en": "T concludes: the v–t graph is sinusoidal and v leads x by π/2; from vmax and T we find ω = 2π/T and A = vmax/ω. End of period 1.",
      "noi": [
       [
        "From the v–t graph we can find omega and the amplitude.",
        "Từ đồ thị v – t ta tìm được ω và biên độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Gia tốc trong dao động điều hoà (18 phút)",
     "en": "Activity 2.2. Acceleration in simple harmonic motion (18 min)"
    },
    "slide": [
     12,
     16
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "So sánh ba đồ thị; trao đổi cặp",
     "en": "Comparing three graphs; pair discussion"
    },
    "mucTieu": {
     "vi": "Viết được phương trình gia tốc (3.3), (3.4) a = −ω²x; nêu được gia tốc ngược pha với x, luôn hướng về vị trí cân bằng; đồ thị a – t hình sin; so sánh x, v, a ở biên và vị trí cân bằng; nhận biết chuyển động nhanh dần, chậm dần. Quan sát vectơ v⃗, a⃗ và đồ thị x, v, a trên mô phỏng, xử lí sự cố khi chạy mô phỏng (5.1.NC1a, 5.3.NC1a); tổ chức dữ liệu t – x – v – a trên bảng tính (1.3.NC1b); hiểu máy tính/AI tính gần đúng đạo hàm v ≈ Δx/Δt và mô tả hệ thống mô phỏng đầu vào – mô hình – đầu ra (NLc, NLd).",
     "en": "Write the acceleration equations (3.3), (3.4) a = −ω²x; state that a is in antiphase with x and always points towards equilibrium; the sinusoidal a–t graph; compare x, v, a at the extreme and equilibrium positions; recognise speeding up and slowing down. Observe the v⃗ and a⃗ vectors and the x, v, a graphs in simulations and fix problems (5.1.NC1a, 5.3.NC1a); organise t–x–v–a data in a spreadsheet (1.3.NC1b); understand how a computer/AI estimates v ≈ Δx/Δt and describe the input–model–output simulation system (NLc, NLd)."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 3, 4 (PPT); độ dốc đồ thị v – t; a = −ω²A cos(ωt + φ) = −ω²x; hình vectơ v⃗, a⃗ tại −A, −A/2, O, A/2, A; Hình 3.3 (x, v, a); câu hỏi SGK tr.15; bảng tổng hợp. PhET Masses and Springs (bật vectơ vận tốc, gia tốc); Walter Fendt Spring Pendulum (đồ thị elongation, velocity, acceleration); bảng số liệu x = 4cos(πt) cm: v tính gần đúng ≈ −11,3 cm/s (Δt = 0,5 s) và ≈ −12,4 cm/s (Δt = 0,2 s) so với giá trị đúng −4π ≈ −12,6 cm/s tại t = 0,5 s; sơ đồ khối.",
     "en": "Worksheets 3 and 4; the gradient of the v–t graph; a = −ω²A cos(ωt + φ) = −ω²x; the v⃗ and a⃗ vectors at −A, −A/2, O, A/2, A; Figure 3.3 (x, v, a); the questions on page 15; the summary table. PhET Masses and Springs (velocity and acceleration vectors on); Walter Fendt Spring Pendulum (elongation, velocity, acceleration graphs); data for x = 4cos(πt) cm: estimated v ≈ −11.3 cm/s (Δt = 0.5 s) and ≈ −12.4 cm/s (Δt = 0.2 s) compared with the exact −4π ≈ −12.6 cm/s at t = 0.5 s; block diagram."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 3, 4; bảng x – v – a tại biên và vị trí cân bằng; đáp án câu hỏi nhanh. Phiếu ghi quan sát mô phỏng; bảng tính (hoặc bảng giấy) t – x – v ước lượng; nhận xét “Δt càng nhỏ, kết quả càng chính xác”; sơ đồ khối hệ thống mô phỏng.",
     "en": "Worksheets 3 and 4; the x–v–a table at the extreme and equilibrium positions; quick-question answers. Simulation observation notes; a spreadsheet (or paper table) of t–x–estimated v; the conclusion “the smaller Δt, the more accurate the result”; the block diagram."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu “gia tốc là độ dốc đồ thị v – t”, phát Phiếu số 3 (slide 12); chiếu Hình 3.3, giao Phiếu số 4 và câu hỏi SGK (slide 13); giao cặp điền bảng tổng hợp (slide 14). GV mở mô phỏng (slide 15), giao nhóm quan sát vectơ và đồ thị, nêu sự cố hay gặp (mô phỏng chạy quá nhanh → chọn Slow; không thấy vectơ → bật ô Velocity/Acceleration); slide 16: giao tính v ≈ Δx/Δt từ bảng số liệu, so với giá trị đúng.",
      "en": "T says “acceleration is the gradient of the v–t graph” and hands out Worksheet 3 (slide 12); T shows Figure 3.3 and gives Worksheet 4 and the textbook questions (slide 13); pairs fill in the summary table (slide 14). T opens the simulations (slide 15) and asks groups to watch the vectors and graphs, describing common problems (too fast → choose Slow; no vectors → tick Velocity/Acceleration); slide 16: Ss estimate v ≈ Δx/Δt from the data table and compare with the exact value.",
      "noi": [
       [
        "Acceleration is the gradient of the velocity–time graph.",
        "Gia tốc là độ dốc của đồ thị vận tốc – thời gian."
       ],
       [
        "Turn on the velocity and acceleration vectors. Where is each arrow longest?",
        "Bật vectơ vận tốc và gia tốc. Mỗi mũi tên dài nhất ở đâu?"
       ],
       [
        "Divide the change in x by the change in t.",
        "Lấy độ biến thiên của x chia cho độ biến thiên của t."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh viết phương trình a, thay x vào được a = −ω²x; đặt thước trên đồ thị v – t; so sánh đồ thị a với x; điền bảng. Nhóm quan sát, ghi vị trí v⃗ dài nhất, a⃗ dài nhất; nhập (hoặc tính tay) Δx/Δt với Δt = 0,5 s và 0,2 s; vẽ sơ đồ khối vào vở.",
      "en": "Ss write the equation for a and substitute x to get a = −ω²x; they place the ruler on the v–t graph; they compare the a and x graphs; they fill in the table. Groups observe and note where v⃗ and a⃗ are longest; they enter (or calculate by hand) Δx/Δt with Δt = 0.5 s and 0.2 s; they copy the block diagram.",
      "noi": [
       [
        "When x is positive, what is the sign of a?",
        "Khi x dương, a có dấu gì?"
       ],
       [
        "Which estimate is closer to minus four pi?",
        "Ước lượng nào gần với −4π hơn?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh nói “Acceleration is in antiphase with displacement.”; một cặp trình bày bảng tổng hợp. Một nhóm báo cáo kết quả hai ước lượng; nhóm khác nêu một sự cố đã gặp và cách xử lí.",
      "en": "Ss say “Acceleration is in antiphase with displacement.”; one pair presents the summary table. One group reports the two estimates; another group describes a problem they met and how they fixed it.",
      "noi": [
       [
        "Where is the acceleration zero?",
        "Gia tốc bằng không ở đâu?"
       ],
       [
        "Tell us one problem you had and how you fixed it.",
        "Kể một sự cố nhóm em gặp và cách xử lí."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: a = −ω²x, ngược pha với x, vectơ gia tốc luôn hướng về vị trí cân bằng, độ lớn tỉ lệ với |x|; amax = ω²A ở biên, a = 0 ở vị trí cân bằng; đi về vị trí cân bằng: nhanh dần, đi ra biên: chậm dần. GV chốt: máy tính/AI tính vận tốc, gia tốc từ dữ liệu vị trí bằng cách lấy hiệu số chia cho khoảng thời gian rất nhỏ (gần đúng đạo hàm); dữ liệu càng dày, kết quả càng chính xác; phải kiểm chứng bằng công thức vật lí. Không có mạng: dùng bảng số liệu in sẵn.",
      "en": "T concludes: a = −ω²x, in antiphase with x; the acceleration vector always points towards equilibrium, with magnitude proportional to |x|; amax = ω²A at the extreme positions, a = 0 at equilibrium; towards equilibrium the object speeds up, towards an extreme position it slows down. T concludes: computers and AI find velocity and acceleration from position data by dividing small differences by very short time intervals (approximate derivatives); denser data gives more accurate results; we must check them with physics. Without the Internet: use the printed data table.",
      "noi": [
       [
        "The acceleration always points towards the equilibrium position.",
        "Gia tốc luôn hướng về vị trí cân bằng."
       ],
       [
        "The computer only estimates. Physics tells us the exact answer.",
        "Máy tính chỉ ước lượng. Vật lí cho ta đáp số chính xác."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập về gia tốc (14 phút)",
     "en": "Activity 3.2. Practice: acceleration (14 min)"
    },
    "slide": [
     17,
     18
    ],
    "tiet": 2,
    "phut": 14,
    "phuongPhap": {
     "vi": "Cá nhân rồi trao đổi cặp",
     "en": "Individual work, then pair discussion"
    },
    "mucTieu": {
     "vi": "Viết phương trình v, a từ phương trình x; tính v, a tại một thời điểm; tính vmax, amax; củng cố bằng trò chơi.",
     "en": "Write v and a from x; find v and a at a given time; find vmax and amax; consolidate with a game."
    },
    "noiDung": {
     "vi": "Ví dụ PPT: v = −2π sin(πt + π/6) cm/s, a = −20cos(πt + π/6) cm/s²; t = 0,5 s: v ≈ −5,44 cm/s, a = 10 cm/s²; vmax ≈ 6,28 cm/s, amax = 20 cm/s²; hộp quà 6 ô.",
     "en": "The PowerPoint example: v = −2π sin(πt + π/6) cm/s, a = −20cos(πt + π/6) cm/s²; at t = 0.5 s: v ≈ −5.44 cm/s, a = 10 cm/s²; vmax ≈ 6.28 cm/s, amax = 20 cm/s²; 6 mystery boxes."
    },
    "sanPham": {
     "vi": "Lời giải ví dụ 3 bước; điểm đội trong trò chơi.",
     "en": "The 3-step solution; team scores in the game."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao giải ví dụ cá nhân 4 phút (slide 17); tổ chức hộp quà 4 đội (slide 18).",
      "en": "T asks Ss to solve the example individually in 4 minutes (slide 17); T runs the mystery boxes with 4 teams (slide 18).",
      "noi": [
       [
        "Solve the example on your own first. You have four minutes.",
        "Tự giải ví dụ trước. Các em có bốn phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải, so với bạn; các đội chọn hộp, trả lời (tiếng Anh +2, tiếng Việt +1).",
      "en": "Ss solve and compare with a partner; teams choose boxes and answer (+2 in English, +1 in Vietnamese).",
      "noi": [
       [
        "Choose a box, please.",
        "Mời đội chọn một hộp."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày; đội trả lời và giải thích.",
      "en": "One student presents on the board; teams answer and explain.",
      "noi": [
       [
        "Explain your answer in English, please.",
        "Em giải thích bằng tiếng Anh nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy trình: xác định A, ω, φ → viết v, a → thay t (máy tính để chế độ radian) → kết luận có đơn vị.",
      "en": "T sums up the steps: identify A, ω, φ → write v and a → substitute t (calculator in radian mode) → conclude with units.",
      "noi": [
       [
        "Set your calculator to radians.",
        "Để máy tính ở chế độ radian."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (13 phút)",
     "en": "Activity 4. Application and summary (13 min)"
    },
    "slide": [
     19,
     25
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "HS chỉ dẫn cho bạn; nhận xét theo bảng kiểm",
     "en": "Students explain to each other; feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Vận dụng a = −ω²x, A² = x² + v²/ω², vmax = ωA, amax = ω²A vào bài tập nhiều bước; suy ra v, a từ đồ thị x – t. Hệ thống kiến thức; kiểm tra nhanh 3–5 từ vựng; giao nhiệm vụ về nhà và phiếu ra lớp.",
     "en": "Apply a = −ω²x, A² = x² + v²/ω², vmax = ωA, amax = ω²A to multi-step problems; find v and a from an x–t graph. Summarise the lesson; check 3–5 key words; give homework and the exit ticket."
    },
    "noiDung": {
     "vi": "Bài tự luận PPT (ω = 10 rad/s, x = 3 cm, v = 40 cm/s → a(2,5 cm) = −2,5 m/s², A = 5 cm, vmax = 50 cm/s, amax = 5 m/s²); câu 1 SGK tr.16 (A = 5 cm); đồ thị x (mm) tương tự Hình 3.4. Trò chơi đúng/sai 5 câu; ghép thẻ 8 cặp; ghi nhớ; bài về nhà và hoạt động năng lực số/AI; chuẩn bị Bài 4.",
     "en": "The PowerPoint problem (ω = 10 rad/s, x = 3 cm, v = 40 cm/s → a(2.5 cm) = −2.5 m/s², A = 5 cm, vmax = 50 cm/s, amax = 5 m/s²); question 1 on page 16 (A = 5 cm); an x (mm) graph similar to Figure 3.4. A 5-statement true/false game; card matching with 8 pairs; key points; homework and the digital/AI task; prepare Lesson 4."
    },
    "sanPham": {
     "vi": "Lời giải của nhóm; câu trả lời đọc đồ thị. Kết quả trò chơi; phiếu ra lớp.",
     "en": "Group solutions; answers from the graph. Game results; exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia lớp: nửa lớp làm bài PPT, nửa lớp làm câu 1 SGK (slide 19); cả lớp đọc đồ thị (slide 20). GV tổ chức trò chơi đúng/sai (slide 21, thêm) và ghép thẻ (slide 22); chiếu tổng kết (slide 23), giao về nhà (slide 24).",
      "en": "T splits the class: half do the PowerPoint problem, half do textbook question 1 (slide 19); the whole class reads the graph (slide 20). T runs the true/false game (slide 21, extra) and the card matching (slide 22); T shows the summary (slide 23) and gives homework (slide 24).",
      "noi": [
       [
        "This half of the class, do problem one. That half, do problem two.",
        "Nửa lớp này làm bài một, nửa lớp kia làm bài hai."
       ],
       [
        "Show your card: true or false?",
        "Giơ thẻ: đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm giải, kiểm tra đơn vị; đọc A, T trên đồ thị, tính ω, vmax, a. Học sinh giơ thẻ, lên bảng ghép thẻ, đọc to từ tiếng Anh; làm phiếu ra lớp.",
      "en": "Groups solve and check units; they read A and T from the graph and find ω, vmax and a. Ss show cards, come to the board to match cards and read the English words aloud; they do the exit ticket.",
      "noi": [
       [
        "Read the amplitude and the period from the graph first.",
        "Đọc biên độ và chu kì trên đồ thị trước."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện hai nửa lớp trình bày chéo; lớp nhận xét. Học sinh nêu 3 điều đã học bằng tiếng Anh; nộp phiếu ra lớp.",
      "en": "Each half presents to the other half; the class gives feedback. Ss name 3 things they have learnt in English; they hand in the exit ticket.",
      "noi": [
       [
        "Do you agree with their answer?",
        "Các em có đồng ý với đáp số của nhóm bạn không?"
       ],
       [
        "Tell me three things you learnt today.",
        "Kể ba điều em học được hôm nay."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: biết hai trong ba đại lượng x, v, ω (hoặc vmax, amax) thì tìm được đại lượng còn lại bằng hệ thức độc lập thời gian. GV tổng kết, nhận xét tiết học, giao chuẩn bị Bài 4. Bài tập về dao động điều hoà.",
      "en": "T concludes: knowing two of x, v, ω (or vmax, amax), we can find the others with the time-independent relation. T sums up, gives feedback on the lesson and asks Ss to prepare Lesson 4. Exercises on simple harmonic motion.",
      "noi": [
       [
        "A squared equals x squared plus v squared over omega squared.",
        "A² bằng x² cộng v² chia ω²."
       ],
       [
        "Next time we will do more exercises on simple harmonic motion.",
        "Buổi sau ta làm thêm bài tập về dao động điều hoà."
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
   "phut": 1,
   "hd": {
    "vi": "Chương I. Dao động",
    "en": "Chapter I. Oscillations"
   },
   "tieu": {
    "vi": "Bài 3. Vận tốc, gia tốc trong dao động điều hoà",
    "en": "Lesson 3. Velocity and acceleration in simple harmonic motion"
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
      "vi": "Thời lượng: 2 tiết · Tuần 3 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 3 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 3: velocity and acceleration in simple harmonic motion.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 3: Vận tốc, gia tốc trong dao động điều hoà."
    ],
    [
     "In Lesson 2 we described the displacement. Today we find how fast the object moves and how its velocity changes.",
     "Ở Bài 2 ta đã mô tả li độ. Hôm nay ta tìm vật chuyển động nhanh thế nào và vận tốc thay đổi ra sao."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 13, please.",
     "Các em mở sách trang 13."
    ],
    [
     "Take out your rulers.",
     "Các em lấy thước kẻ ra."
    ]
   ],
   "tu": [
    [
     "velocity",
     "/vəˈlɒsəti/",
     "vận tốc"
    ],
    [
     "acceleration",
     "/əkˌseləˈreɪʃn/",
     "gia tốc"
    ],
    [
     "simple harmonic motion",
     "/ˈsɪmpl hɑːˈmɒnɪk ˈməʊʃn/",
     "dao động điều hoà"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Đặt vấn đề từ trải nghiệm — Bài 2 tiết (Phụ lục III: tuần 3, dạy tại lớp học; kế hoạch bài dạy, bảng phấn, ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Vận tốc (độ dốc, phương trình, liên hệ v – x, đồ thị v – t, Phiếu số 1, 2) – slide 1–11. Tiết 2: II. Gia tốc (Phiếu số 3, 4), thí nghiệm ảo, năng lực số/AI, luyện tập, vận dụng, củng cố – slide 12–25. Theo PowerPoint của thầy (bìa: tên bài, hai mục I, II)."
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
       "vi": "**Kiến thức:** Dùng đồ thị li độ – thời gian có dạng hình sin để tìm được vận tốc, gia tốc của vật dao động điều hoà (độ dốc của đồ thị).",
       "en": "**Knowledge:** Use the sinusoidal displacement–time graph to find the velocity and acceleration of an object in SHM (the gradient of the graph)."
      },
      {
       "vi": "**Kiến thức:** Viết và vận dụng được phương trình vận tốc v = −ωA sin(ωt + φ), gia tốc a = −ω²x; nêu được vị trí vận tốc, gia tốc bằng 0 và cực đại.",
       "en": "**Knowledge:** Write and use the equations v = −ωA sin(ωt + φ) and a = −ω²x; state where velocity and acceleration are zero or maximum."
      },
      {
       "vi": "**Năng lực:** Đọc, so sánh đồ thị x, v, a (pha, giá trị cực đại); giải bài tập về vận tốc, gia tốc; dùng công cụ số để quan sát, xử lí dữ liệu.",
       "en": "**Skills:** Read and compare the x, v and a graphs (phase, maximum values); solve problems on velocity and acceleration; use digital tools to observe and process data."
      },
      {
       "vi": "**Phẩm chất:** Chăm chỉ, cẩn thận khi đọc đồ thị và tính toán; hợp tác trong nhóm.",
       "en": "**Attitudes:** Work hard and carefully when reading graphs and calculating; cooperate in groups."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Vận tốc của vật dao động điều hoà (phương trình, đồ thị) · II. Gia tốc của vật dao động điều hoà (phương trình, đồ thị)",
      "en": "Outline: I. Velocity in SHM (equation, graph) · II. Acceleration in SHM (equation, graph)"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can find velocity and acceleration from a graph or from an equation.",
     "Cuối bài, các em tìm được vận tốc và gia tốc từ đồ thị hoặc từ phương trình."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between speed and velocity?",
     "Tốc độ và vận tốc khác nhau thế nào?",
     "Velocity has a direction (a sign); speed is its magnitude (vận tốc có hướng – có dấu; tốc độ là độ lớn)."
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
     "equation",
     "/ɪˈkweɪʒn/",
     "phương trình"
    ],
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ],
    [
     "maximum",
     "/ˈmæksɪməm/",
     "cực đại"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt (CT GDPT 2018 – Phụ lục I): “Vận dụng đồ thị li độ – thời gian có dạng hình sin để tìm được vận tốc, gia tốc của dao động” và “Vận dụng được các phương trình về li độ, vận tốc, gia tốc của dao động điều hoà”; ý “Em có thể” của SGK tr.16. Hai mục lớn theo PowerPoint của thầy."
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
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức, sắp xếp dữ liệu t, x, v, a trên bảng tính có cấu trúc để theo dõi sự biến thiên theo thời gian.",
         "en": "Organise t, x, v, a data in a structured spreadsheet to follow how they change with time."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Đánh giá các vấn đề kĩ thuật khi dùng mô phỏng (hoặc cảm biến) khảo sát vận tốc, gia tốc; tìm cách khắc phục.",
         "en": "Judge technical problems when using a simulation (or a sensor) to study velocity and acceleration; find ways to fix them."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng phần mềm vẽ đồ thị hoặc thí nghiệm ảo tạo mô hình minh hoạ phương trình a = −ω²x.",
         "en": "Use graphing software or a virtual lab to build a model that illustrates a = −ω²x."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng mô phỏng trực quan hoá mối liên hệ đồ thị v và a; hiểu sơ lược AI dùng thuật toán tính đạo hàm từ dữ liệu vị trí.",
         "en": "Use simulations to visualise how the v and a graphs are related; understand roughly how AI uses algorithms to find derivatives from position data."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả hệ thống mô phỏng chuyển động: đầu vào li độ → mô hình a = −ω²x → đầu ra đồ thị gia tốc.",
         "en": "Describe a motion simulation system: displacement input → model a = −ω²x → acceleration graph output."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận thức cách hệ thống AI xử lí dữ liệu để mô phỏng sự biến thiên liên tục của v, a theo thời gian (giống xử lí dữ liệu thời gian thực).",
      "en": "AI goal: see how AI systems process data to simulate the continuous change of v and a with time (like real-time data processing)."
     }
    }
   ],
   "giang": [
    [
     "Today a computer will help us find velocity and acceleration from position data.",
     "Hôm nay máy tính giúp ta tìm vận tốc và gia tốc từ dữ liệu vị trí."
    ],
    [
     "We will also see how a simulation is built: input, model and output.",
     "Ta cũng xem một mô phỏng được xây dựng thế nào: đầu vào, mô hình và đầu ra."
    ]
   ],
   "hoiGV": [
    [
     "How does your phone know that it is moving?",
     "Điện thoại biết nó đang chuyển động bằng cách nào?",
     "It has an accelerometer, a sensor that measures acceleration (nó có cảm biến gia tốc)."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ]
   ],
   "meo": "Bảng theo đúng mã năng lực số và khung 3439 của Phụ lục III (Bài 3: 1.3.NC1b, 5.1.NC1a, 5.3.NC1a; NLc, NLd). Hoạt động cụ thể: slide 15 (thí nghiệm ảo – 5.1, 5.3) và slide 16 (bảng tính, đạo hàm gần đúng, sơ đồ khối – 1.3, NLc, NLd), làm được cả khi không có mạng."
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
        "instantaneous velocity",
        "vận tốc tức thời",
        "The instantaneous velocity is obtained from the slope of the displacement–time graph."
       ],
       [
        "gradient (slope)",
        "độ dốc",
        "The gradient of the graph changes continuously during the oscillation."
       ],
       [
        "acceleration",
        "gia tốc",
        "The acceleration always acts towards the equilibrium position."
       ],
       [
        "equilibrium position",
        "vị trí cân bằng",
        "The particle has zero displacement at the equilibrium position."
       ],
       [
        "velocity–time graph",
        "đồ thị vận tốc – thời gian",
        "The area under a velocity–time graph represents the displacement."
       ],
       [
        "acceleration–time graph",
        "đồ thị gia tốc – thời gian",
        "The acceleration–time graph is also sinusoidal."
       ],
       [
        "derivative",
        "đạo hàm",
        "Velocity is the derivative of displacement with respect to time."
       ],
       [
        "sinusoidal",
        "có dạng hình sin",
        "The displacement, velocity, and acceleration graphs are all sinusoidal."
       ],
       [
        "extreme positions",
        "vị trí biên",
        "The extreme positions are the points of maximum displacement from equilibrium."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Vận tốc sớm pha π/2 so với li độ.”",
       "en": "Useful language: “Velocity leads displacement by π/2.”"
      },
      {
       "vi": "Mẫu câu: “Gia tốc ngược pha với li độ và luôn hướng về vị trí cân bằng.”",
       "en": "Useful language: “Acceleration is in antiphase with displacement and always points towards the equilibrium position.”"
      },
      {
       "vi": "Mẫu câu: “Ở vị trí biên, vận tốc bằng 0 và gia tốc có độ lớn cực đại.”",
       "en": "Useful language: “At the extreme positions, the velocity is zero and the acceleration has its maximum magnitude.”"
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
     "Listen and repeat: instantaneous, gradient, derivative, sinusoidal.",
     "Nghe và nhắc lại: instantaneous, gradient, derivative, sinusoidal."
    ],
    [
     "You don't have to learn them by heart now. Keep the list on your desk.",
     "Các em chưa cần học thuộc. Để bảng từ trên bàn."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “vị trí biên”?",
     "Từ nào có nghĩa là “vị trí biên”?",
     "Extreme positions."
    ],
    [
     "What is another word for “gradient”?",
     "Từ nào khác có nghĩa như “gradient”?",
     "Slope."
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
    ]
   ],
   "tu": [
    [
     "instantaneous",
     "/ˌɪnstənˈteɪniəs/",
     "tức thời"
    ],
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "độ dốc"
    ],
    [
     "sinusoidal",
     "/ˌsaɪnəˈsɔɪdl/",
     "có dạng hình sin"
    ],
    [
     "derivative",
     "/dɪˈrɪvətɪv/",
     "đạo hàm"
    ]
   ],
   "meo": "Bảng từ lấy ĐÚNG bảng từ vựng Lesson 3 – Velocity and acceleration in SHM (tài liệu tập huấn Bộ GD&ĐT, Tập 2 – Lớp 11), 9 từ, câu ví dụ giữ nguyên. Phát phiếu từ vựng đầu bài, học sinh đọc thầm, GV đọc mẫu 2–3 từ khó (instantaneous /ˌɪnstənˈteɪniəs/, sinusoidal /ˌsaɪnəˈsɔɪdl/, derivative); không dịch cả bảng. Cuối bài kiểm tra bằng ghép thẻ (slide 22). Lưu ý: câu “The area under a velocity–time graph represents the displacement” đúng ở lớp 10; trong bài này chỉ dùng độ dốc."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Xích đu nhanh nhất ở đâu?",
    "en": "Period 1 · Activity 1. Warm-up: where is a swing fastest?"
   },
   "tieu": {
    "vi": "Từ đồ thị (x – t) có xác định được vận tốc, gia tốc không?",
    "en": "Can we find velocity and acceleration from the x–t graph?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Mở đầu (SGK tr.13):** Ta có thể dựa vào đồ thị (x – t) của dao động điều hoà để xác định vận tốc và gia tốc của vật được không?",
      "en": "**Opening question (p.13):** Can we use the x–t graph of simple harmonic motion to find the velocity and acceleration of the object?"
     }
    },
    {
     "p": {
      "vi": "**Nhớ lại lớp 10:** vận tốc tức thời v = Δx/Δt (Δt rất nhỏ) = **độ dốc** của đồ thị x – t tại điểm đang xét; gia tốc a = Δv/Δt = độ dốc của đồ thị v – t.",
      "en": "**Remember Grade 10:** instantaneous velocity v = Δx/Δt (very small Δt) = the **gradient** of the x–t graph at that point; acceleration a = Δv/Δt = the gradient of the v–t graph."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trên đồ thị x – t, tại điểm đồ thị nằm ngang (đỉnh hoặc đáy), vận tốc của vật",
       "en": "On an x–t graph, where the graph is horizontal (a peak or a trough), the velocity of the object"
      },
      "chon": [
       {
        "vi": "bằng 0.",
        "en": "is zero."
       },
       {
        "vi": "cực đại.",
        "en": "is maximum."
       },
       {
        "vi": "bằng biên độ A.",
        "en": "equals the amplitude A."
       },
       {
        "vi": "không xác định được.",
        "en": "cannot be found."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đồ thị nằm ngang → độ dốc bằng 0 → v = 0. Đó là lúc vật ở vị trí biên và đổi chiều chuyển động.",
       "en": "A horizontal graph → zero gradient → v = 0. This is when the object is at an extreme position and turns back."
      }
     }
    }
   ],
   "giang": [
    [
     "In Grade 10, the velocity was the slope of the displacement–time graph.",
     "Ở lớp 10, vận tốc là độ dốc của đồ thị độ dịch chuyển – thời gian."
    ],
    [
     "The graph of an oscillation is a sine curve. Its slope changes all the time.",
     "Đồ thị dao động là đường hình sin. Độ dốc của nó thay đổi liên tục."
    ],
    [
     "So the velocity also changes all the time. Today we find out how.",
     "Vì vậy vận tốc cũng thay đổi liên tục. Hôm nay ta tìm hiểu nó thay đổi thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Where does a swing move fastest: at the highest point or at the lowest point?",
     "Xích đu chuyển động nhanh nhất ở đâu: điểm cao nhất hay thấp nhất?",
     "At the lowest point – the equilibrium position (ở điểm thấp nhất – vị trí cân bằng)."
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
     "slope",
     "/sləʊp/",
     "độ dốc"
    ],
    [
     "peak",
     "/piːk/",
     "đỉnh"
    ],
    [
     "trough",
     "/trɒf/",
     "đáy (của đồ thị)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide câu hỏi mở đầu: “Ta có thể dựa vào đồ thị (x – t)… được không?”) và SGK tr.13 (v = Δx/Δt với Δt rất nhỏ, tức độ dốc đồ thị). Câu hỏi xích đu giúp học sinh dự đoán: nhanh nhất ở vị trí cân bằng, dừng lại ở biên."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Xích đu nhanh nhất ở đâu?",
    "en": "Period 1 · Activity 1. Warm-up: where is a swing fastest?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "SLOPE",
      "hang": [
       {
        "dap": "DISPLACEMENT",
        "vt": 2,
        "goiY": {
         "vi": "Li độ x của vật dao động (tiếng Anh).",
         "en": "The quantity x of an oscillating object, measured from the equilibrium position."
        }
       },
       {
        "dap": "AMPLITUDE",
        "vt": 3,
        "goiY": {
         "vi": "Biên độ A – độ lớn cực đại của li độ.",
         "en": "The maximum value of the displacement, A."
        }
       },
       {
        "dap": "OSCILLATION",
        "vt": 0,
        "goiY": {
         "vi": "Dao động – chuyển động qua lại quanh vị trí cân bằng.",
         "en": "A repeated back-and-forth motion about an equilibrium position."
        }
       },
       {
        "dap": "PERIOD",
        "vt": 0,
        "goiY": {
         "vi": "Chu kì T – thời gian thực hiện một dao động.",
         "en": "The time for one complete oscillation, T."
        }
       },
       {
        "dap": "EQUILIBRIUM",
        "vt": 0,
        "goiY": {
         "vi": "Vị trí cân bằng: … position.",
         "en": "The middle position where x = 0: the … position."
        }
       }
      ],
      "loiKet": {
       "vi": "SLOPE – độ dốc. Độ dốc của đồ thị x – t cho biết vận tốc của vật.",
       "en": "SLOPE – the gradient of the x–t graph gives the velocity of the object."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with five rows.",
     "Chơi ô chữ năm hàng nhé."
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
     "SLOPE (độ dốc)."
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
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "li độ (độ dịch chuyển)"
    ]
   ],
   "meo": "Trò chơi khởi động (phần bài giảng thêm, theo kết cấu VL10/VL12): ôn đại lượng của Bài 1, 2; từ khoá SLOPE dẫn vào ý “vận tốc = độ dốc đồ thị x – t”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Vận tốc trong dao động điều hoà",
    "en": "Period 1 · Activity 2.1. Velocity in simple harmonic motion"
   },
   "tieu": {
    "vi": "Vận tốc = độ dốc của đồ thị (x – t)",
    "en": "Velocity = the gradient of the x–t graph"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai03/do-thi-x-t-doc.svg",
        "w": 800,
        "h": 380,
        "alt": "Đồ thị li độ – thời gian hình sin với các điểm C, D, E, G, H và tiếp tuyến tại mỗi điểm",
        "chu": {
         "vi": "Hình 3.1 (vẽ lại): đồ thị (x – t), φ = 0; đường cam là mép thước tiếp xúc đồ thị.",
         "en": "Figure 3.1 (redrawn): the x–t graph, φ = 0; the orange lines show the ruler edge touching the graph."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Hoạt động (SGK tr.14):** Đặt thước kẻ 20 cm cho mép thước tiếp xúc với đồ thị tại C, D, E, G, H. Từ độ dốc của thước, so sánh độ lớn vận tốc tại C, E, H.",
         "en": "**Activity (p.14):** Place a 20 cm ruler so that its edge touches the graph at C, D, E, G and H. From the slope of the ruler, compare the speeds at C, E and H."
        }
       },
       {
        "ds": [
         {
          "vi": "Tại C, H (vị trí biên): thước nằm ngang → độ dốc 0 → **v = 0**.",
          "en": "At C and H (extreme positions): the ruler is horizontal → zero gradient → **v = 0**."
         },
         {
          "vi": "Tại E (vị trí cân bằng): thước dốc nhất → **tốc độ cực đại**.",
          "en": "At E (equilibrium position): the ruler is steepest → **maximum speed**."
         },
         {
          "vi": "Tại D, G: độ dốc trung gian. Vậy vE > vD = vG > vC = vH = 0 (so sánh độ lớn).",
          "en": "At D and G: medium gradient. So vE > vD = vG > vC = vH = 0 (comparing magnitudes)."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trên Hình 3.1, độ dốc đồ thị tại E âm (đồ thị đi xuống). Điều đó cho biết tại E vật",
       "en": "In Figure 3.1, the gradient at E is negative (the graph goes down). This tells us that at E the object"
      },
      "chon": [
       {
        "vi": "đứng yên.",
        "en": "is at rest."
       },
       {
        "vi": "chuyển động theo chiều âm với tốc độ lớn nhất.",
        "en": "moves in the negative direction at its greatest speed."
       },
       {
        "vi": "chuyển động theo chiều dương với tốc độ lớn nhất.",
        "en": "moves in the positive direction at its greatest speed."
       },
       {
        "vi": "ở vị trí biên.",
        "en": "is at an extreme position."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Đồ thị đi xuống → v < 0 (ngược chiều dương); dốc nhất → tốc độ lớn nhất. E là vị trí cân bằng.",
       "en": "The graph goes down → v < 0 (negative direction); steepest → greatest speed. E is the equilibrium position."
      }
     }
    }
   ],
   "giang": [
    [
     "Place your ruler so that it just touches the curve at point C.",
     "Đặt thước sao cho mép thước vừa chạm đường cong tại điểm C."
    ],
    [
     "At C the ruler is horizontal. The gradient is zero, so the velocity is zero.",
     "Tại C thước nằm ngang. Độ dốc bằng không nên vận tốc bằng không."
    ],
    [
     "At E the ruler is steepest. The object passes the equilibrium position at its maximum speed.",
     "Tại E thước dốc nhất. Vật qua vị trí cân bằng với tốc độ cực đại."
    ]
   ],
   "hoiGV": [
    [
     "Compare the gradients at D and G.",
     "So sánh độ dốc tại D và G.",
     "They have the same magnitude and the same sign; the speeds are equal (độ dốc bằng nhau; tốc độ bằng nhau)."
    ],
    [
     "Is the velocity at E positive or negative?",
     "Vận tốc tại E dương hay âm?",
     "Negative – the graph goes down, the object moves in the negative direction (âm)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. One student holds the ruler, one reports.",
     "Làm nhóm bốn. Một bạn cầm thước, một bạn báo cáo."
    ]
   ],
   "tu": [
    [
     "gradient",
     "/ˈɡreɪdiənt/",
     "độ dốc"
    ],
    [
     "horizontal",
     "/ˌhɒrɪˈzɒntl/",
     "nằm ngang"
    ],
    [
     "steep",
     "/stiːp/",
     "dốc"
    ],
    [
     "ruler",
     "/ˈruːlə(r)/",
     "thước kẻ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Phân tích độ dốc đồ thị; GV dẫn dắt đến phương trình — Theo SGK tr.13–14 (độ dốc đồ thị, Hình 3.1, hoạt động thước kẻ 20 cm) – PowerPoint của thầy không có slide này (mục I bắt đầu bằng Phiếu học tập số 1). Hình vẽ lại: vị trí C, D, E, G, H do bài giảng đặt (C, H ở biên, E ở VTCB) – thầy đối chiếu SGK in và in Hình 3.1 cho nhóm đặt thước. Câu mẫu báo cáo: “The gradient is zero at C, so the velocity is zero.”"
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Vận tốc trong dao động điều hoà",
    "en": "Period 1 · Activity 2.1. Velocity in simple harmonic motion"
   },
   "tieu": {
    "vi": "1. Phương trình của vận tốc",
    "en": "1. The velocity equation"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Phiếu học tập số 1:** Viết phương trình vận tốc. Ở vị trí biên và vị trí cân bằng, độ lớn vận tốc thế nào? Đơn vị của vận tốc?",
      "en": "**Worksheet 1:** Write the velocity equation. What is the speed at the extreme positions and at the equilibrium position? What is the unit of velocity?"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Toán học chứng minh: khi x = A cos(ωt + φ) thì vận tốc (đạo hàm của li độ) là **v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2)**  (3.1). Đơn vị: m/s (hoặc cm/s).",
       "en": "Maths shows: when x = A cos(ωt + φ), the velocity (the derivative of displacement) is **v = −ωA sin(ωt + φ) = ωA cos(ωt + φ + π/2)**  (3.1). Unit: m/s (or cm/s)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Vận tốc biến thiên điều hoà **cùng chu kì (tần số)** với li độ nhưng **sớm pha π/2** so với li độ.",
       "en": "Velocity varies harmonically with the **same period (frequency)** as displacement but **leads it by π/2**."
      },
      {
       "vi": "Vận tốc cùng chiều chuyển động: vật đi theo chiều dương → v > 0; đi ngược chiều dương → v < 0.",
       "en": "Velocity has the direction of motion: moving in the positive direction → v > 0; in the negative direction → v < 0."
      },
      {
       "vi": "Ở vị trí biên (x = ±A): v = 0, vật đổi chiều. Ở vị trí cân bằng (x = 0): tốc độ cực đại **vmax = ωA**.",
       "en": "At the extreme positions (x = ±A): v = 0, the object turns back. At equilibrium (x = 0): maximum speed **vmax = ωA**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật dao động với x = 5cos(4πt) cm (SGK). Phương trình vận tốc là",
       "en": "An object moves with x = 5cos(4πt) cm (textbook). Its velocity equation is"
      },
      "chon": [
       {
        "vi": "v = 20π sin(4πt) cm/s.",
        "en": "v = 20π sin(4πt) cm/s."
       },
       {
        "vi": "v = −20π sin(4πt) cm/s.",
        "en": "v = −20π sin(4πt) cm/s."
       },
       {
        "vi": "v = −5 sin(4πt) cm/s.",
        "en": "v = −5 sin(4πt) cm/s."
       },
       {
        "vi": "v = −80π² cos(4πt) cm/s.",
        "en": "v = −80π² cos(4πt) cm/s."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "A = 5 cm, ω = 4π rad/s → v = −ωA sin(ωt) = −20π sin(4πt) cm/s; vmax = 20π ≈ 62,8 cm/s.",
       "en": "A = 5 cm, ω = 4π rad/s → v = −ωA sin(ωt) = −20π sin(4πt) cm/s; vmax = 20π ≈ 62.8 cm/s."
      }
     }
    }
   ],
   "giang": [
    [
     "Velocity is the derivative of displacement with respect to time.",
     "Vận tốc là đạo hàm của li độ theo thời gian."
    ],
    [
     "Read with me: v equals minus omega A sine of omega t plus phi.",
     "Đọc cùng thầy/cô: v bằng trừ ωA nhân sin của (ωt + φ)."
    ],
    [
     "The velocity is also a sine function, with the same period. It leads the displacement by pi over two.",
     "Vận tốc cũng là hàm sin, cùng chu kì, và sớm pha π/2 so với li độ."
    ]
   ],
   "hoiGV": [
    [
     "What is the maximum speed?",
     "Tốc độ cực đại bằng bao nhiêu?",
     "vmax = ωA, at the equilibrium position (tại vị trí cân bằng)."
    ],
    [
     "Where does the velocity change direction?",
     "Vận tốc đổi chiều ở đâu?",
     "At the extreme positions (ở vị trí biên)."
    ]
   ],
   "lenh": [
    [
     "Complete Worksheet 1 with your partner.",
     "Cùng bạn hoàn thành Phiếu học tập số 1."
    ],
    [
     "Copy the equation into your notebook.",
     "Chép phương trình vào vở."
    ]
   ],
   "tu": [
    [
     "derivative",
     "/dɪˈrɪvətɪv/",
     "đạo hàm"
    ],
    [
     "lead",
     "/liːd/",
     "sớm (pha)"
    ],
    [
     "harmonically",
     "/hɑːˈmɒnɪkli/",
     "(một cách) điều hoà"
    ],
    [
     "reverse direction",
     "/rɪˈvɜːs dəˈrekʃn/",
     "đổi chiều"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập số 1 (câu 1), slide “1. Phương trình của vận tốc”, nhận xét (vận tốc cùng chiều chuyển động; sớm pha π/2; đổi chiều tại biên; ở biên v = 0; ở VTCB vmax = ω.A) và SGK (3.1). Công thức trong PPT bị mất khi đọc – dựng lại theo SGK. Câu hỏi nhanh theo câu hỏi SGK tr.15 (x = 5cos4πt). Học sinh chưa học đạo hàm hàm lượng giác thì chỉ cần nhớ kết quả (SGK: “toán học đã chứng minh được”)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Vận tốc trong dao động điều hoà",
    "en": "Period 1 · Activity 2.1. Velocity in simple harmonic motion"
   },
   "tieu": {
    "vi": "Liên hệ giữa vận tốc và li độ tại cùng một thời điểm",
    "en": "The relation between velocity and displacement at the same instant"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Từ cos(ωt + φ) = x/A và sin² + cos² = 1: **|v| = ω√(A² − x²)**  (3.2), hay **A² = x² + v²/ω²** (hệ thức độc lập với thời gian).",
       "en": "From cos(ωt + φ) = x/A and sin² + cos² = 1: **|v| = ω√(A² − x²)**  (3.2), or **A² = x² + v²/ω²** (the time-independent relation)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "x = 0 → |v| = ωA (cực đại); x = ±A → v = 0.",
       "en": "x = 0 → |v| = ωA (maximum); x = ±A → v = 0."
      },
      {
       "vi": "**Ví dụ:** A = 10 cm, ω = 2 rad/s, x = 6 cm → |v| = 2√(10² − 6²) = 2 · 8 = **16 cm/s**.",
       "en": "**Example:** A = 10 cm, ω = 2 rad/s, x = 6 cm → |v| = 2√(10² − 6²) = 2 × 8 = **16 cm/s**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vật dao động điều hoà có A = 5 cm, ω = 10 rad/s. Khi vật có li độ x = 3 cm, tốc độ của vật là",
       "en": "An object in SHM has A = 5 cm and ω = 10 rad/s. When x = 3 cm, its speed is"
      },
      "chon": [
       {
        "vi": "20 cm/s.",
        "en": "20 cm/s."
       },
       {
        "vi": "30 cm/s.",
        "en": "30 cm/s."
       },
       {
        "vi": "40 cm/s.",
        "en": "40 cm/s."
       },
       {
        "vi": "50 cm/s.",
        "en": "50 cm/s."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "|v| = 10√(25 − 9) = 10 · 4 = 40 cm/s (50 cm/s là vmax).",
       "en": "|v| = 10√(25 − 9) = 10 × 4 = 40 cm/s (50 cm/s is vmax)."
      }
     }
    }
   ],
   "giang": [
    [
     "We can link the velocity and the displacement without the time.",
     "Ta có thể liên hệ vận tốc và li độ mà không cần thời gian."
    ],
    [
     "A squared equals x squared plus v squared over omega squared.",
     "A² bằng x² cộng v² chia ω²."
    ],
    [
     "The closer the object is to the equilibrium position, the faster it moves.",
     "Vật càng gần vị trí cân bằng thì chuyển động càng nhanh."
    ]
   ],
   "hoiGV": [
    [
     "At x = A/2, what fraction of vmax is the speed?",
     "Tại x = A/2, tốc độ bằng bao nhiêu phần vmax?",
     "|v| = ω√(A² − A²/4) = (√3/2)ωA ≈ 0.87 vmax."
    ]
   ],
   "lenh": [
    [
     "Work out the speed on your own, then check with your partner.",
     "Tự tính tốc độ rồi kiểm tra với bạn."
    ]
   ],
   "tu": [
    [
     "time-independent",
     "/taɪm ˌɪndɪˈpendənt/",
     "độc lập với thời gian"
    ],
    [
     "relation",
     "/rɪˈleɪʃn/",
     "hệ thức, mối liên hệ"
    ],
    [
     "square root",
     "/skweə ruːt/",
     "căn bậc hai"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập số 1 câu 2 (“Công thức liên hệ giữa vận tốc và li độ?”), slide “Do v sớm pha hơn x góc π/2 – Liên hệ giữa vận tốc và li độ tại cùng một thời điểm”; SGK công thức (3.2). Ví dụ lấy từ trang tóm tắt (A = 10 cm, ω = 2 rad/s, x = 6 cm → 16 cm/s, đã tính lại); câu hỏi nhanh theo câu tự kiểm tra 3 của trang tóm tắt (40 cm/s)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Vận tốc trong dao động điều hoà",
    "en": "Period 1 · Activity 2.1. Velocity in simple harmonic motion"
   },
   "tieu": {
    "vi": "2. Đồ thị của vận tốc",
    "en": "2. The velocity–time graph"
   },
   "khoi": [
    {
     "hinh": "vl11-bai03/do-thi-x-v.svg",
     "w": 800,
     "h": 460,
     "alt": "Đồ thị li độ (trên) và vận tốc (dưới) theo thời gian của dao động điều hoà với pha ban đầu bằng 0",
     "chu": {
      "vi": "Hình 3.1 và 3.2 (vẽ lại, φ = 0): đồ thị (v – t) cũng là đường hình sin; v đạt cực đại sớm hơn x một phần tư chu kì.",
      "en": "Figures 3.1 and 3.2 (redrawn, φ = 0): the v–t graph is also sinusoidal; v reaches its maximum a quarter period before x does."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Khoảng thời gian",
        "en": "Time interval"
       },
       {
        "vi": "Vật đi",
        "en": "The object moves"
       },
       {
        "vi": "Vận tốc v",
        "en": "Velocity v"
       },
       {
        "vi": "Tốc độ |v|",
        "en": "Speed |v|"
       }
      ],
      "hang": [
       [
        {
         "vi": "0 → T/4",
         "en": "0 → T/4"
        },
        {
         "vi": "biên A → VTCB",
         "en": "from A to equilibrium"
        },
        {
         "vi": "0 → −ωA",
         "en": "0 → −ωA"
        },
        {
         "vi": "tăng",
         "en": "increases"
        }
       ],
       [
        {
         "vi": "T/4 → T/2",
         "en": "T/4 → T/2"
        },
        {
         "vi": "VTCB → biên −A",
         "en": "from equilibrium to −A"
        },
        {
         "vi": "−ωA → 0",
         "en": "−ωA → 0"
        },
        {
         "vi": "giảm",
         "en": "decreases"
        }
       ],
       [
        {
         "vi": "T/2 → 3T/4",
         "en": "T/2 → 3T/4"
        },
        {
         "vi": "biên −A → VTCB",
         "en": "from −A to equilibrium"
        },
        {
         "vi": "0 → ωA",
         "en": "0 → ωA"
        },
        {
         "vi": "tăng",
         "en": "increases"
        }
       ],
       [
        {
         "vi": "3T/4 → T",
         "en": "3T/4 → T"
        },
        {
         "vi": "VTCB → biên A",
         "en": "from equilibrium to A"
        },
        {
         "vi": "ωA → 0",
         "en": "ωA → 0"
        },
        {
         "vi": "giảm",
         "en": "decreases"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.15):** 1. So sánh Hình 3.2 với Hình 3.1: vận tốc sớm pha hay trễ pha bao nhiêu so với li độ? → **Sớm pha π/2** (đạt cực đại sớm hơn T/4). 2. Vận tốc thay đổi thế nào trong từng khoảng? → bảng trên.",
      "en": "**Questions (p.15):** 1. Compare Figure 3.2 with Figure 3.1: does velocity lead or lag displacement, and by how much? → **It leads by π/2** (it peaks T/4 earlier). 2. How does the velocity change in each interval? → see the table."
     }
    }
   ],
   "giang": [
    [
     "Look at the two graphs. The velocity reaches its maximum a quarter of a period before the displacement.",
     "Nhìn hai đồ thị. Vận tốc đạt cực đại sớm hơn li độ một phần tư chu kì."
    ],
    [
     "A quarter of a period means pi over two. So velocity leads displacement by pi over two.",
     "Một phần tư chu kì ứng với π/2. Vậy vận tốc sớm pha π/2 so với li độ."
    ],
    [
     "Moving towards the equilibrium position, the object speeds up. Moving away, it slows down.",
     "Đi về vị trí cân bằng, vật nhanh lên. Đi ra xa, vật chậm lại."
    ]
   ],
   "hoiGV": [
    [
     "Which reaches its maximum first, x or v?",
     "x hay v đạt cực đại trước?",
     "v reaches its maximum first – at 3T/4, x at T (v đạt cực đại trước)."
    ],
    [
     "When x is maximum, what is v?",
     "Khi x cực đại thì v bằng bao nhiêu?",
     "Zero (bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Answer the two questions with your partner.",
     "Cùng bạn trả lời hai câu hỏi."
    ]
   ],
   "tu": [
    [
     "lead",
     "/liːd/",
     "sớm (pha)"
    ],
    [
     "lag",
     "/læɡ/",
     "trễ (pha)"
    ],
    [
     "speed up",
     "/spiːd ʌp/",
     "nhanh dần"
    ],
    [
     "slow down",
     "/sləʊ daʊn/",
     "chậm dần"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide “2. Đồ thị của vận tốc – Đồ thị li độ và vận tốc ứng với φ = 0”) và SGK Hình 3.1, 3.2, hai câu hỏi tr.15. Hình vẽ lại hai đồ thị thẳng cột thời gian để học sinh thấy độ lệch T/4. Chú ý phân biệt “v giảm” (đại số, 0 → −ωA) với “tốc độ tăng”: trong 0 → T/4 vận tốc giảm nhưng tốc độ tăng."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập về vận tốc",
    "en": "Period 1 · Activity 3.1. Practice: velocity"
   },
   "tieu": {
    "vi": "Phiếu học tập số 2: đọc đồ thị (v – t) của hai dao động",
    "en": "Worksheet 2: reading the v–t graphs of two oscillations"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai03/do-thi-v-t-hai-dao-dong.svg",
        "w": 800,
        "h": 380,
        "alt": "Đồ thị vận tốc theo thời gian của hai dao động điều hoà có vận tốc cực đại 4π và 2π cm/s, chu kì 0,4 s",
        "chu": {
         "vi": "Đồ thị (v – t) của hai dao động (1), (2) (vẽ lại theo số liệu PowerPoint).",
         "en": "The v–t graphs of two oscillations (1) and (2) (redrawn from the PowerPoint data)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Đồ thị (v – t) là đường hình sin.",
          "en": "The v–t graph is a sine curve."
         },
         {
          "vi": "vmax₁ = 4π cm/s; vmax₂ = 2π cm/s.",
          "en": "vmax1 = 4π cm/s; vmax2 = 2π cm/s."
         },
         {
          "vi": "Nửa chu kì = 0,2 s → T₁ = T₂ = 0,4 s.",
          "en": "Half a period = 0.2 s → T1 = T2 = 0.4 s."
         },
         {
          "vi": "ω = 2π/T = 5π rad/s (cả hai).",
          "en": "ω = 2π/T = 5π rad/s (both)."
         },
         {
          "vi": "A = vmax/ω: A₁ = 4π/5π = 0,8 cm; A₂ = 2π/5π = 0,4 cm.",
          "en": "A = vmax/ω: A1 = 4π/5π = 0.8 cm; A2 = 2π/5π = 0.4 cm."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một dao động có vmax = 10π cm/s và chu kì T = 0,4 s. Biên độ dao động là",
       "en": "An oscillation has vmax = 10π cm/s and period T = 0.4 s. Its amplitude is"
      },
      "chon": [
       {
        "vi": "0,5 cm.",
        "en": "0.5 cm."
       },
       {
        "vi": "2 cm.",
        "en": "2 cm."
       },
       {
        "vi": "4 cm.",
        "en": "4 cm."
       },
       {
        "vi": "50π² cm.",
        "en": "50π² cm."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "ω = 2π/0,4 = 5π rad/s; A = 10π/5π = 2 cm.",
       "en": "ω = 2π/0.4 = 5π rad/s; A = 10π/5π = 2 cm."
      }
     }
    }
   ],
   "giang": [
    [
     "Read the maximum velocity of each oscillation from the graph.",
     "Đọc vận tốc cực đại của mỗi dao động trên đồ thị."
    ],
    [
     "From one zero to the next is half a period. So the period is 0.4 seconds.",
     "Từ một điểm bằng không đến điểm kế tiếp là nửa chu kì. Vậy chu kì là 0,4 giây."
    ],
    [
     "The amplitude equals the maximum velocity divided by omega.",
     "Biên độ bằng vận tốc cực đại chia cho ω."
    ]
   ],
   "hoiGV": [
    [
     "The two oscillations have the same period. Which one has the larger amplitude?",
     "Hai dao động cùng chu kì. Dao động nào có biên độ lớn hơn?",
     "Oscillation (1): larger vmax, same ω → larger A (dao động 1)."
    ]
   ],
   "lenh": [
    [
     "Complete Worksheet 2 in your group. You have three minutes.",
     "Hoàn thành Phiếu học tập số 2 theo nhóm trong ba phút."
    ]
   ],
   "tu": [
    [
     "read off",
     "/riːd ɒf/",
     "đọc (giá trị trên đồ thị)"
    ],
    [
     "angular frequency",
     "/ˈæŋɡjələ ˈfriːkwənsi/",
     "tần số góc"
    ],
    [
     "half a period",
     "/hɑːf ə ˈpɪəriəd/",
     "nửa chu kì"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân — Theo PowerPoint của thầy, Phiếu học tập số 2 và đáp án (vmax₁ = 4π, vmax₂ = 2π cm/s; ω = 5π rad/s; A₁ = 0,8 cm; A₂ = 0,4 cm – đã tính lại, đúng). ĐÃ SỬA: PPT ghi “Chu kì T = 0,2 s ⇨ T1 = T2 = 0,4 s” – 0,2 s là nửa chu kì, bài giảng ghi rõ. Hình đồ thị PPT bị mất khi đọc → vẽ lại hai đường cùng pha bắt đầu từ vmax (thầy đối chiếu hình gốc, nếu khác thì chỉ cần đổi hình, số liệu giữ nguyên). Hết tiết 1: giao học sinh xem trước mục II."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Gia tốc trong dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Acceleration in simple harmonic motion"
   },
   "tieu": {
    "vi": "1. Phương trình của gia tốc",
    "en": "1. The acceleration equation"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Phiếu học tập số 3:** Viết phương trình gia tốc. Ở vị trí biên và vị trí cân bằng, độ lớn gia tốc thế nào? Đơn vị? Công thức liên hệ giữa vận tốc và gia tốc?",
      "en": "**Worksheet 3:** Write the acceleration equation. What is its magnitude at the extreme positions and at equilibrium? Its unit? How are velocity and acceleration related?"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Gia tốc = độ dốc đồ thị (v – t) = đạo hàm của vận tốc: **a = −ω²A cos(ωt + φ)**  (3.3) → **a = −ω²x**  (3.4). Đơn vị: m/s².",
       "en": "Acceleration = the gradient of the v–t graph = the derivative of velocity: **a = −ω²A cos(ωt + φ)**  (3.3) → **a = −ω²x**  (3.4). Unit: m/s²."
      },
      {
       "vi": "Gia tốc **ngược pha** với li độ, sớm pha π/2 so với vận tốc. Vectơ gia tốc **luôn hướng về vị trí cân bằng**, độ lớn tỉ lệ với |x|.",
       "en": "Acceleration is **in antiphase** with displacement and leads velocity by π/2. The acceleration vector **always points towards the equilibrium position**, with magnitude proportional to |x|."
      },
      {
       "vi": "Vị trí cân bằng: a = 0. Vị trí biên: **amax = ω²A**. Liên hệ v – a: A² = v²/ω² + a²/ω⁴.",
       "en": "Equilibrium: a = 0. Extreme positions: **amax = ω²A**. The v–a relation: A² = v²/ω² + a²/ω⁴."
      }
     ]
    },
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai03/vecto-v-a.svg",
        "w": 800,
        "h": 360,
        "alt": "Vectơ gia tốc hướng về O với độ dài tỉ lệ khoảng cách tới O, và vectơ vận tốc dài nhất tại O, bằng 0 tại hai biên",
        "chu": {
         "vi": "Trên: vectơ a⃗ luôn hướng về O. Dưới: vectơ v⃗ khi vật đi theo chiều âm (dài nhất ở O, bằng 0 ở biên).",
         "en": "Top: a⃗ always points towards O. Bottom: v⃗ while the object moves in the negative direction (longest at O, zero at the extremes)."
        }
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Vật dao động với x = 5cos(4πt) cm. Lấy π² = 10. Độ lớn gia tốc cực đại là",
          "en": "An object moves with x = 5cos(4πt) cm. Take π² = 10. The maximum magnitude of its acceleration is"
         },
         "chon": [
          {
           "vi": "20π cm/s².",
           "en": "20π cm/s²."
          },
          {
           "vi": "80 cm/s².",
           "en": "80 cm/s²."
          },
          {
           "vi": "8 m/s².",
           "en": "8 m/s²."
          },
          {
           "vi": "800 m/s².",
           "en": "800 m/s²."
          }
         ],
         "dung": 2,
         "giai": {
          "vi": "amax = ω²A = 16π² · 5 = 80π² ≈ 800 cm/s² = 8 m/s².",
          "en": "amax = ω²A = 16π² × 5 = 80π² ≈ 800 cm/s² = 8 m/s²."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Acceleration is the gradient of the velocity–time graph.",
     "Gia tốc là độ dốc của đồ thị vận tốc – thời gian."
    ],
    [
     "Read with me: a equals minus omega squared x.",
     "Đọc cùng thầy/cô: a bằng trừ ω² nhân x."
    ],
    [
     "The minus sign tells us that the acceleration always points back to the equilibrium position.",
     "Dấu trừ cho biết gia tốc luôn hướng về vị trí cân bằng."
    ]
   ],
   "hoiGV": [
    [
     "When x is positive, what is the sign of a?",
     "Khi x dương, a có dấu gì?",
     "Negative – a points towards O (âm, hướng về O)."
    ],
    [
     "Where is the acceleration zero?",
     "Gia tốc bằng không ở đâu?",
     "At the equilibrium position (ở vị trí cân bằng)."
    ]
   ],
   "lenh": [
    [
     "Complete Worksheet 3 with your partner.",
     "Cùng bạn hoàn thành Phiếu học tập số 3."
    ]
   ],
   "tu": [
    [
     "antiphase",
     "/ˈæntifeɪz/",
     "ngược pha"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ"
    ],
    [
     "point towards",
     "/pɔɪnt təˈwɔːdz/",
     "hướng về"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): So sánh ba đồ thị; trao đổi cặp — Theo PowerPoint của thầy: Phiếu học tập số 3 (phương trình gia tốc; độ lớn ở biên, VTCB; đơn vị; liên hệ v – a), slide “II. Gia tốc – 1. Phương trình gia tốc” và SGK (3.3), (3.4) tr.14–15, “Em đã học” (vectơ gia tốc luôn hướng về VTCB). Công thức PPT mất khi đọc – dựng lại; hệ thức A² = v²/ω² + a²/ω⁴ suy từ (3.2) với x = −a/ω². Hình vectơ tự vẽ: độ dài a⃗ tỉ lệ |x|, độ dài v⃗ tỉ lệ √(A² − x²)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Gia tốc trong dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Acceleration in simple harmonic motion"
   },
   "tieu": {
    "vi": "2. Đồ thị của gia tốc – so sánh đồ thị x, v, a",
    "en": "2. The acceleration–time graph – comparing the x, v and a graphs"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai03/do-thi-x-v-a.svg",
        "w": 800,
        "h": 560,
        "alt": "Ba đồ thị li độ, vận tốc, gia tốc theo thời gian xếp thẳng cột, pha ban đầu bằng 0",
        "chu": {
         "vi": "Đồ thị x, v, a (φ = 0) – Hình 3.3 SGK (vẽ lại): cả ba đều là đường hình sin.",
         "en": "The x, v and a graphs (φ = 0) – Figure 3.3 (redrawn): all three are sine curves."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Phiếu học tập số 4 / câu hỏi SGK tr.15:**",
         "en": "**Worksheet 4 / questions on p.15:**"
        }
       },
       {
        "ds": [
         {
          "vi": "Đặt thước trên đồ thị (v – t): độ dốc bằng 0 tại T/4, 3T/4 (v cực trị) → a = 0; độ dốc lớn nhất tại 0, T/2, T → |a| cực đại.",
          "en": "Ruler on the v–t graph: zero gradient at T/4 and 3T/4 (v at its extremes) → a = 0; steepest at 0, T/2, T → |a| maximum."
         },
         {
          "vi": "So sánh a với x: a cực đại dương khi x cực tiểu → **a ngược pha với x**.",
          "en": "Compare a with x: a is most positive when x is most negative → **a is in antiphase with x**."
         },
         {
          "vi": "0 → T/4: |a| giảm từ ω²A về 0; T/4 → T/2: |a| tăng đến ω²A; T/2 → 3T/4: giảm về 0; 3T/4 → T: tăng đến ω²A.",
          "en": "0 → T/4: |a| falls from ω²A to 0; T/4 → T/2: rises to ω²A; T/2 → 3T/4: falls to 0; 3T/4 → T: rises to ω²A."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong dao động điều hoà, so với li độ thì gia tốc",
       "en": "In SHM, compared with displacement, acceleration"
      },
      "chon": [
       {
        "vi": "cùng pha.",
        "en": "is in phase."
       },
       {
        "vi": "sớm pha π/2.",
        "en": "leads by π/2."
       },
       {
        "vi": "trễ pha π/2.",
        "en": "lags by π/2."
       },
       {
        "vi": "ngược pha.",
        "en": "is in antiphase."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "a = −ω²x: luôn trái dấu với x → ngược pha (lệch pha π).",
       "en": "a = −ω²x always has the opposite sign to x → antiphase (a phase difference of π)."
      }
     }
    }
   ],
   "giang": [
    [
     "All three graphs are sinusoidal, with the same period.",
     "Cả ba đồ thị đều có dạng hình sin, cùng chu kì."
    ],
    [
     "When the displacement is at its top, the acceleration is at its bottom. They are in antiphase.",
     "Khi li độ ở đỉnh thì gia tốc ở đáy. Chúng ngược pha."
    ],
    [
     "Velocity leads displacement by pi over two; acceleration leads velocity by pi over two.",
     "Vận tốc sớm pha π/2 so với li độ; gia tốc sớm pha π/2 so với vận tốc."
    ]
   ],
   "hoiGV": [
    [
     "At t = T/4, what are x, v and a?",
     "Tại t = T/4, x, v, a bằng bao nhiêu?",
     "x = 0, v = −ωA, a = 0."
    ],
    [
     "At t = T/2, what are x, v and a?",
     "Tại t = T/2, x, v, a bằng bao nhiêu?",
     "x = −A, v = 0, a = ω²A."
    ]
   ],
   "lenh": [
    [
     "Look down the dashed line and read x, v and a.",
     "Nhìn dọc đường nét đứt và đọc x, v, a."
    ]
   ],
   "tu": [
    [
     "acceleration–time graph",
     "/əkˌseləˈreɪʃn taɪm ɡrɑːf/",
     "đồ thị gia tốc – thời gian"
    ],
    [
     "in phase",
     "/ɪn feɪz/",
     "cùng pha"
    ],
    [
     "dashed line",
     "/dæʃt laɪn/",
     "đường nét đứt"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập số 4 (dạng đồ thị a – t; so sánh dạng đồ thị x, v, a), slide “Đồ thị li độ, vận tốc và gia tốc ứng với φ = 0”; SGK Hình 3.3, hoạt động thước kẻ và hai câu hỏi tr.15. Đáp án tự soạn (PPT không có chữ đáp án). Gợi ý: cho học sinh nhìn dọc từng đường nét đứt để đọc cùng lúc x, v, a."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Gia tốc trong dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Acceleration in simple harmonic motion"
   },
   "tieu": {
    "vi": "Tổng hợp: vận tốc và gia tốc ở các vị trí đặc biệt",
    "en": "Summary: velocity and acceleration at special positions"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Vị trí",
        "en": "Position"
       },
       {
        "vi": "Li độ x",
        "en": "Displacement x"
       },
       {
        "vi": "Vận tốc",
        "en": "Velocity"
       },
       {
        "vi": "Gia tốc",
        "en": "Acceleration"
       }
      ],
      "hang": [
       [
        {
         "vi": "Biên dương",
         "en": "Positive extreme"
        },
        {
         "vi": "x = A",
         "en": "x = A"
        },
        {
         "vi": "v = 0",
         "en": "v = 0"
        },
        {
         "vi": "a = −ω²A (cực đại, hướng về O)",
         "en": "a = −ω²A (maximum, towards O)"
        }
       ],
       [
        {
         "vi": "Vị trí cân bằng",
         "en": "Equilibrium"
        },
        {
         "vi": "x = 0",
         "en": "x = 0"
        },
        {
         "vi": "|v| = ωA (cực đại)",
         "en": "|v| = ωA (maximum)"
        },
        {
         "vi": "a = 0",
         "en": "a = 0"
        }
       ],
       [
        {
         "vi": "Biên âm",
         "en": "Negative extreme"
        },
        {
         "vi": "x = −A",
         "en": "x = −A"
        },
        {
         "vi": "v = 0",
         "en": "v = 0"
        },
        {
         "vi": "a = ω²A (cực đại, hướng về O)",
         "en": "a = ω²A (maximum, towards O)"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Vật đi từ biên về vị trí cân bằng: v⃗ và a⃗ cùng chiều → **nhanh dần**.",
       "en": "From an extreme position towards equilibrium: v⃗ and a⃗ in the same direction → the object **speeds up**."
      },
      {
       "vi": "Vật đi từ vị trí cân bằng ra biên: v⃗ và a⃗ ngược chiều → **chậm dần**. (Không phải nhanh/chậm dần **đều** vì a thay đổi.)",
       "en": "From equilibrium towards an extreme position: v⃗ and a⃗ in opposite directions → the object **slows down**. (Not uniformly, because a changes.)"
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một vật dao động điều hoà đang đi từ vị trí cân bằng ra vị trí biên. Chuyển động của vật là",
       "en": "An object in SHM is moving from the equilibrium position towards an extreme position. Its motion is"
      },
      "chon": [
       {
        "vi": "nhanh dần đều.",
        "en": "uniformly speeding up."
       },
       {
        "vi": "chậm dần đều.",
        "en": "uniformly slowing down."
       },
       {
        "vi": "chậm dần.",
        "en": "slowing down."
       },
       {
        "vi": "nhanh dần.",
        "en": "speeding up."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Ra biên: v⃗ ngược chiều a⃗ → chậm dần; a thay đổi theo x nên không phải “đều”.",
       "en": "Towards an extreme: v⃗ is opposite to a⃗ → slowing down; a changes with x, so it is not uniform."
      }
     }
    }
   ],
   "giang": [
    [
     "At the extreme positions, the velocity is zero and the acceleration has its maximum magnitude.",
     "Ở vị trí biên, vận tốc bằng không và gia tốc có độ lớn cực đại."
    ],
    [
     "At the equilibrium position, the acceleration is zero and the speed is maximum.",
     "Ở vị trí cân bằng, gia tốc bằng không và tốc độ cực đại."
    ]
   ],
   "hoiGV": [
    [
     "Why is the motion not uniformly accelerated?",
     "Vì sao chuyển động không phải biến đổi đều?",
     "Because the acceleration changes with x (vì gia tốc thay đổi theo li độ)."
    ]
   ],
   "lenh": [
    [
     "Fill in the table without looking, then check.",
     "Điền bảng không nhìn sách rồi kiểm tra."
    ]
   ],
   "tu": [
    [
     "speed up",
     "/spiːd ʌp/",
     "nhanh dần"
    ],
    [
     "slow down",
     "/sləʊ daʊn/",
     "chậm dần"
    ],
    [
     "uniformly",
     "/ˈjuːnɪfɔːmli/",
     "đều"
    ]
   ],
   "meo": "Tổng hợp theo SGK “Em đã học” tr.16 và nhận xét trong PowerPoint của thầy; ý nhanh dần/chậm dần theo trang tóm tắt. Có thể che cột Vận tốc, Gia tốc rồi gọi học sinh điền miệng bằng tiếng Anh."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Gia tốc trong dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Acceleration in simple harmonic motion"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: quan sát vectơ vận tốc, gia tốc và đồ thị x, v, a của con lắc lò xo",
    "en": "Virtual lab: watch the velocity and acceleration vectors and the x, v, a graphs of a spring pendulum"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Con lắc lò xo – PhET Masses and Springs (màn hình Intro/Vectors)",
          "en": "Spring–mass system – PhET Masses and Springs (Intro/Vectors screen)"
         },
         "url": "https://phet.colorado.edu/sims/html/masses-and-springs/latest/masses-and-springs_all.html?locale=vi",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "14/12/2026: mở bằng trình duyệt tích hợp, trang tải được, tiêu đề “Masses and Springs”",
         "ds": [
          {
           "vi": "Treo quả nặng, kéo xuống rồi thả; chọn chuyển động chậm (Slow) nếu dao động quá nhanh.",
           "en": "Hang a mass, pull it down and release it; choose Slow if it moves too fast."
          },
          {
           "vi": "Bật hiển thị vectơ Velocity (vận tốc) và Acceleration (gia tốc); tắt ma sát (Damping: None).",
           "en": "Tick Velocity and Acceleration to show the vectors; set Damping to None."
          },
          {
           "vi": "Quan sát: v⃗ dài nhất khi qua vị trí cân bằng, bằng 0 ở biên; a⃗ luôn hướng về vị trí cân bằng, dài nhất ở biên.",
           "en": "Observe: v⃗ is longest at equilibrium and zero at the extremes; a⃗ always points towards equilibrium and is longest at the extremes."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đồ thị li độ, vận tốc, gia tốc – Walter Fendt “Spring Pendulum”",
          "en": "Elongation, velocity and acceleration graphs – Walter Fendt “Spring Pendulum”"
         },
         "url": "https://www.walter-fendt.de/html5/phen/springpendulum_en.htm",
         "nguon": "Walter Fendt, HTML5 Physics Apps (CC BY-NC-SA 4.0), miễn phí",
         "kiem": "14/12/2026: mở bằng trình duyệt tích hợp, tiêu đề trang “Spring pendulum”, có lựa chọn Elongation, Velocity, Acceleration (bản tiếng Việt phvi không có – 404)",
         "ds": [
          {
           "vi": "Bấm Start, chọn Slow motion; lần lượt chọn Elongation (li độ), Velocity (vận tốc), Acceleration (gia tốc) để xem đồ thị.",
           "en": "Press Start and choose Slow motion; select Elongation, Velocity and Acceleration in turn to see each graph."
          },
          {
           "vi": "Dừng mô phỏng khi vật ở biên: đọc v = 0, |a| lớn nhất; dừng khi qua vị trí cân bằng: a = 0, |v| lớn nhất.",
           "en": "Pause at an extreme position: v = 0, |a| is greatest; pause at equilibrium: a = 0, |v| is greatest."
          },
          {
           "vi": "Tăng biên độ (Amplitude) gấp đôi: vmax, amax thay đổi thế nào? (đều gấp đôi, vì vmax = ωA, amax = ω²A).",
           "en": "Double the amplitude: how do vmax and amax change? (Both double, because vmax = ωA and amax = ω²A.)"
          }
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's check our results with a virtual lab.",
     "Cùng kiểm tra kết quả bằng phòng thí nghiệm ảo."
    ],
    [
     "Turn on the velocity and acceleration vectors. Where is each arrow longest?",
     "Bật vectơ vận tốc và gia tốc. Mỗi mũi tên dài nhất ở đâu?"
    ],
    [
     "Now look at the graphs. Pause at an extreme position and read the velocity.",
     "Giờ xem đồ thị. Dừng ở vị trí biên và đọc vận tốc."
    ]
   ],
   "hoiGV": [
    [
     "Which way does the acceleration arrow point when the mass is below the equilibrium position?",
     "Khi quả nặng ở dưới vị trí cân bằng, mũi tên gia tốc hướng về phía nào?",
     "Upwards, towards the equilibrium position (hướng lên, về vị trí cân bằng)."
    ],
    [
     "The simulation runs too fast. What can you do?",
     "Mô phỏng chạy quá nhanh. Em làm gì?",
     "Choose Slow or Slow motion, or pause it (chọn chế độ chậm hoặc tạm dừng)."
    ]
   ],
   "lenh": [
    [
     "Write down what you see in one sentence.",
     "Ghi điều em quan sát bằng một câu."
    ],
    [
     "Pause the simulation, please.",
     "Tạm dừng mô phỏng nhé."
    ]
   ],
   "tu": [
    [
     "virtual lab",
     "/ˈvɜːtʃuəl læb/",
     "phòng thí nghiệm ảo"
    ],
    [
     "vector",
     "/ˈvektə(r)/",
     "vectơ"
    ],
    [
     "damping",
     "/ˈdæmpɪŋ/",
     "lực cản, sự tắt dần"
    ],
    [
     "elongation",
     "/ˌiːlɒŋˈɡeɪʃn/",
     "độ dời (li độ)"
    ]
   ],
   "meo": "Slide thêm: góc thí nghiệm theo yêu cầu (mô phỏng miễn phí, không video bài giảng). Gắn năng lực số 5.1.NC1a (xử lí sự cố: quá nhanh, không thấy vectơ, mất mạng) và 5.3.NC1a (dùng thí nghiệm ảo minh hoạ a = −ω²x). Cần mạng: “▶ Mở ngay trên slide” với PhET, “↗ Mở tab mới” với Walter Fendt. Trang tóm tắt cũng gợi ý PhET masses-and-springs. Thiếu giờ: GV chiếu, chỉ dừng hai lần (ở biên và ở vị trí cân bằng). Không có mạng: dùng hình vectơ slide 12 và đồ thị slide 13.",
   "them": true
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Gia tốc trong dao động điều hoà",
    "en": "Period 2 · Activity 2.2. Acceleration in simple harmonic motion"
   },
   "tieu": {
    "vi": "Máy tính tìm vận tốc từ dữ liệu li độ như thế nào?",
    "en": "How does a computer find velocity from position data?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một cảm biến ghi li độ của vật dao động x = 4cos(πt) cm. Máy tính (và AI) tính vận tốc gần đúng: **v ≈ Δx/Δt** (đạo hàm gần đúng). Làm trên bảng tính hoặc trên giấy:",
      "en": "A sensor records the displacement of an object with x = 4cos(πt) cm. A computer (and AI) estimates velocity: **v ≈ Δx/Δt** (an approximate derivative). Do it in a spreadsheet or on paper:"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Cách lấy",
        "en": "Data used"
       },
       {
        "vi": "Số liệu x",
        "en": "x values"
       },
       {
        "vi": "v ≈ Δx/Δt tại t = 0,5 s",
        "en": "v ≈ Δx/Δt at t = 0.5 s"
       }
      ],
      "hang": [
       [
        {
         "vi": "Δt = 0,5 s (t = 0,25 → 0,75 s)",
         "en": "Δt = 0.5 s (t = 0.25 → 0.75 s)"
        },
        {
         "vi": "2,83 cm → −2,83 cm",
         "en": "2.83 cm → −2.83 cm"
        },
        {
         "vi": "−5,66 : 0,5 ≈ −11,3 cm/s",
         "en": "−5.66 ÷ 0.5 ≈ −11.3 cm/s"
        }
       ],
       [
        {
         "vi": "Δt = 0,2 s (t = 0,4 → 0,6 s)",
         "en": "Δt = 0.2 s (t = 0.4 → 0.6 s)"
        },
        {
         "vi": "1,24 cm → −1,24 cm",
         "en": "1.24 cm → −1.24 cm"
        },
        {
         "vi": "−2,47 : 0,2 ≈ −12,4 cm/s",
         "en": "−2.47 ÷ 0.2 ≈ −12.4 cm/s"
        }
       ],
       [
        {
         "vi": "Công thức đúng",
         "en": "Exact formula"
        },
        {
         "vi": "v = −4π sin(πt)",
         "en": "v = −4π sin(πt)"
        },
        {
         "vi": "−4π ≈ −12,6 cm/s",
         "en": "−4π ≈ −12.6 cm/s"
        }
       ]
      ]
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai03/he-thong-mo-phong.svg",
        "w": 800,
        "h": 260,
        "alt": "Sơ đồ khối: đầu vào dữ liệu li độ, mô hình tính v và a, đầu ra đồ thị",
        "chu": {
         "vi": "Hệ thống mô phỏng (NLd): đầu vào li độ → mô hình (v ≈ Δx/Δt, a = −ω²x) → đầu ra đồ thị v – t, a – t.",
         "en": "A simulation system (NLd): displacement input → model (v ≈ Δx/Δt, a = −ω²x) → v–t and a–t graph output."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**1.3.NC1b:** lập bảng tính cột t, x, v ≈ Δx/Δt, a ≈ Δv/Δt; đặt tên cột có đơn vị.",
          "en": "**1.3.NC1b:** build a spreadsheet with columns t, x, v ≈ Δx/Δt, a ≈ Δv/Δt; name each column with its unit."
         },
         {
          "vi": "**NLc:** Δt càng nhỏ (dữ liệu càng dày), kết quả càng gần giá trị đúng – AI và phần mềm vẽ đồ thị v, a theo cách này.",
          "en": "**NLc:** the smaller Δt (the denser the data), the closer the result – AI and graphing software plot v and a this way."
         },
         {
          "vi": "Không có máy tính: tính tay hai dòng đầu bằng máy tính cầm tay.",
          "en": "No computers: work out the first two rows with a calculator."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "A computer cannot do calculus like us. It divides small changes in x by small changes in t.",
     "Máy tính không tính đạo hàm như ta. Nó chia những thay đổi nhỏ của x cho những khoảng thời gian nhỏ."
    ],
    [
     "The smaller the time step, the better the estimate.",
     "Bước thời gian càng nhỏ, ước lượng càng tốt."
    ],
    [
     "A simulation has three parts: input, model and output.",
     "Một mô phỏng có ba phần: đầu vào, mô hình và đầu ra."
    ]
   ],
   "hoiGV": [
    [
     "Which estimate is closer to minus four pi?",
     "Ước lượng nào gần với −4π hơn?",
     "The one with Δt = 0.2 s: −12.4 cm/s (ước lượng với Δt = 0,2 s)."
    ],
    [
     "How could we make the estimate even better?",
     "Làm sao để ước lượng tốt hơn nữa?",
     "Use a smaller time step, more data points (lấy Δt nhỏ hơn, nhiều điểm dữ liệu hơn)."
    ]
   ],
   "lenh": [
    [
     "Type the data into the spreadsheet.",
     "Nhập số liệu vào bảng tính."
    ],
    [
     "Label each column with its unit.",
     "Ghi tên và đơn vị cho mỗi cột."
    ]
   ],
   "tu": [
    [
     "time step",
     "/taɪm step/",
     "bước thời gian"
    ],
    [
     "estimate",
     "/ˈestɪmət/",
     "ước lượng"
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
    ]
   ],
   "meo": "Hoạt động năng lực số và AI theo Phụ lục III (1.3.NC1b; NLc “AI dùng thuật toán tính đạo hàm từ dữ liệu vị trí”; NLd “đầu vào li độ – mô hình a = −ω²x – đầu ra đồ thị gia tốc”), làm được khi không có mạng (bảng in sẵn + máy tính cầm tay). Số liệu đã tính lại: x(0,25) = 4cos(π/4) = 2,828; x(0,4) = 4cos(0,4π) = 1,236; ước lượng −11,31 và −12,36 cm/s; đúng −4π = −12,566 cm/s. Lớp có máy: cho cột t bước 0,05 s, công thức x = 4*COS(PI()*t), v = (x sau − x trước)/(2·0,05), rồi chèn biểu đồ đường cho x và v."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về gia tốc",
    "en": "Period 2 · Activity 3.2. Practice: acceleration"
   },
   "tieu": {
    "vi": "Ví dụ: x = 2cos(πt + π/6) cm",
    "en": "Worked example: x = 2cos(πt + π/6) cm"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Ví dụ:** Một vật dao động điều hoà với phương trình x = 2cos(πt + π/6) cm. Lấy π² = 10. a) Viết phương trình vận tốc, gia tốc. b) Xác định vận tốc, gia tốc ở thời điểm t = 0,5 s. c) Tính tốc độ cực đại, gia tốc cực đại.",
      "en": "**Example:** An object oscillates with x = 2cos(πt + π/6) cm. Take π² = 10. a) Write the equations for velocity and acceleration. b) Find the velocity and acceleration at t = 0.5 s. c) Find the maximum speed and the maximum acceleration."
     }
    },
    {
     "ds": [
      {
       "vi": "**Bước 1 – Xác định đại lượng:** A = 2 cm; ω = π rad/s; φ = π/6.",
       "en": "**Step 1 – Identify the quantities:** A = 2 cm; ω = π rad/s; φ = π/6."
      },
      {
       "vi": "**Bước 2 – Viết phương trình:** v = −2π sin(πt + π/6) cm/s; a = −ω²x = −2π² cos(πt + π/6) = −20cos(πt + π/6) cm/s².",
       "en": "**Step 2 – Write the equations:** v = −2π sin(πt + π/6) cm/s; a = −ω²x = −2π² cos(πt + π/6) = −20cos(πt + π/6) cm/s²."
      },
      {
       "vi": "**Bước 3 – Thay số:** t = 0,5 s → pha π/2 + π/6 = 2π/3: v = −2π · (√3/2) = −π√3 ≈ −5,44 cm/s; a = −20 · (−1/2) = 10 cm/s². vmax = ωA = 2π ≈ 6,28 cm/s; amax = ω²A = 20 cm/s².",
       "en": "**Step 3 – Substitute:** t = 0.5 s → phase π/2 + π/6 = 2π/3: v = −2π × (√3/2) = −π√3 ≈ −5.44 cm/s; a = −20 × (−1/2) = 10 cm/s². vmax = ωA = 2π ≈ 6.28 cm/s; amax = ω²A = 20 cm/s²."
      }
     ],
     "so": false
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở thời điểm t = 0,5 s (câu b), vật đang",
       "en": "At t = 0.5 s (part b), the object is"
      },
      "chon": [
       {
        "vi": "ở li độ x = −1 cm, đi theo chiều âm, chậm dần.",
        "en": "at x = −1 cm, moving in the negative direction, slowing down."
       },
       {
        "vi": "ở li độ x = 1 cm, đi theo chiều dương.",
        "en": "at x = 1 cm, moving in the positive direction."
       },
       {
        "vi": "ở vị trí cân bằng.",
        "en": "at the equilibrium position."
       },
       {
        "vi": "ở vị trí biên.",
        "en": "at an extreme position."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "x = 2cos(2π/3) = −1 cm; v < 0 (chiều âm); a > 0 ngược chiều v → chậm dần (đang ra biên âm).",
       "en": "x = 2cos(2π/3) = −1 cm; v < 0 (negative direction); a > 0, opposite to v → slowing down (moving towards the negative extreme)."
      }
     }
    }
   ],
   "giang": [
    [
     "First, read A, omega and phi from the equation.",
     "Trước hết, đọc A, ω và φ từ phương trình."
    ],
    [
     "Set your calculator to radians before you substitute t.",
     "Để máy tính ở chế độ radian trước khi thay t."
    ],
    [
     "Always write the unit: centimetres per second, centimetres per second squared.",
     "Luôn ghi đơn vị: cm/s, cm/s²."
    ]
   ],
   "hoiGV": [
    [
     "What is the phase at t = 0.5 s?",
     "Pha tại t = 0,5 s là bao nhiêu?",
     "π × 0.5 + π/6 = 2π/3 rad."
    ]
   ],
   "lenh": [
    [
     "Solve it on your own first. You have four minutes.",
     "Tự giải trước. Các em có bốn phút."
    ],
    [
     "Come to the board, please.",
     "Mời em lên bảng."
    ]
   ],
   "tu": [
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "thay (số)"
    ],
    [
     "radian",
     "/ˈreɪdiən/",
     "radian"
    ],
    [
     "phase",
     "/feɪz/",
     "pha"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Cá nhân rồi trao đổi cặp — Theo PowerPoint của thầy, slide LUYỆN TẬP (Ví dụ x = 2cos(πt + π/6) cm, π² = 10, câu a, b, c). Lời giải PPT mất công thức → giải lại: v(0,5) = −π√3 ≈ −5,44 cm/s; a(0,5) = 10 cm/s²; vmax = 2π ≈ 6,28 cm/s; amax = 20 cm/s². Câu hỏi nhanh thêm để học sinh hình dung trạng thái của vật (x = −1 cm)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về gia tốc",
    "en": "Period 2 · Activity 3.2. Practice: acceleration"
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
         "vi": "Vật dao động với x = 10cos(2t) cm. Tốc độ cực đại là",
         "en": "An object moves with x = 10cos(2t) cm. Its maximum speed is"
        },
        "chon": [
         "20 cm/s",
         "10 cm/s",
         "40 cm/s",
         "5 cm/s"
        ],
        "dung": 0,
        "dap": {
         "vi": "vmax = ωA = 2 · 10 = 20 cm/s.",
         "en": "vmax = ωA = 2 × 10 = 20 cm/s."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: a = −ω²x",
         "en": "Read aloud in English: a = −ω²x"
        },
        "dap": {
         "vi": "“a equals minus omega squared x.”",
         "en": "“a equals minus omega squared x.”"
        }
       },
       {
        "cau": {
         "vi": "Gia tốc của vật dao động điều hoà bằng 0 khi vật ở đâu?",
         "en": "Where is the acceleration of an object in SHM equal to zero?"
        },
        "chon": [
         "vị trí biên / extreme position",
         "vị trí cân bằng / equilibrium position",
         "x = A/2",
         "mọi vị trí / everywhere"
        ],
        "dung": 1,
        "dap": {
         "vi": "a = −ω²x = 0 khi x = 0: vị trí cân bằng.",
         "en": "a = −ω²x = 0 when x = 0: the equilibrium position."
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
         "vi": "Một vật có vmax = 20 cm/s và amax = 80 cm/s². Tính ω và A.",
         "en": "An object has vmax = 20 cm/s and amax = 80 cm/s². Find ω and A."
        },
        "chon": [
         "ω = 4 rad/s; A = 5 cm",
         "ω = 0,25 rad/s / 0.25 rad/s; A = 80 cm",
         "ω = 4 rad/s; A = 20 cm",
         "ω = 2 rad/s; A = 10 cm"
        ],
        "dung": 0,
        "dap": {
         "vi": "ω = amax/vmax = 80/20 = 4 rad/s; A = vmax/ω = 20/4 = 5 cm.",
         "en": "ω = amax/vmax = 80/20 = 4 rad/s; A = vmax/ω = 20/4 = 5 cm."
        }
       },
       {
        "cau": {
         "vi": "Vận tốc sớm pha hay trễ pha bao nhiêu so với li độ? Nói bằng tiếng Anh.",
         "en": "Does velocity lead or lag displacement, and by how much? Say it in English."
        },
        "dap": {
         "vi": "Sớm pha π/2: “Velocity leads displacement by pi over two.”",
         "en": "“Velocity leads displacement by pi over two.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Choose a box. Answer in English to get two points.",
     "Chọn một hộp. Trả lời bằng tiếng Anh được hai điểm."
    ],
    [
     "Explain your answer, please.",
     "Em giải thích đáp án nhé."
    ]
   ],
   "hoiGV": [
    [
     "Why is omega equal to amax divided by vmax?",
     "Vì sao ω bằng amax chia vmax?",
     "amax/vmax = ω²A/(ωA) = ω."
    ]
   ],
   "lenh": [
    [
     "Team three, choose a box.",
     "Đội ba chọn hộp."
    ]
   ],
   "tu": [
    [
     "box",
     "/bɒks/",
     "hộp"
    ],
    [
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Trò chơi luyện tập (phần bài giảng thêm). Câu 5 lấy từ câu tự kiểm tra 5 của trang tóm tắt (ω = 4 rad/s, A = 5 cm – đã tính lại). Mỗi hộp tối đa 30 giây; trả lời tiếng Việt +1, tiếng Anh +2."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: tìm biên độ, gia tốc từ li độ và vận tốc",
    "en": "Application: finding the amplitude and acceleration from displacement and velocity"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài 1 (PowerPoint):** Một vật dao động điều hoà với tần số góc 10 rad/s. Khi vật có li độ 3 cm thì vận tốc của vật là 40 cm/s. Tính: a) gia tốc khi x = 2,5 cm; b) biên độ; c) vmax và amax.",
         "en": "**Problem 1 (PowerPoint):** An object in SHM has an angular frequency of 10 rad/s. When its displacement is 3 cm, its velocity is 40 cm/s. Find: a) its acceleration when x = 2.5 cm; b) the amplitude; c) vmax and amax."
        }
       },
       {
        "ds": [
         {
          "vi": "a) a = −ω²x = −100 · 2,5 = −250 cm/s² = −2,5 m/s².",
          "en": "a) a = −ω²x = −100 × 2.5 = −250 cm/s² = −2.5 m/s²."
         },
         {
          "vi": "b) A = √(x² + v²/ω²) = √(9 + 16) = 5 cm.",
          "en": "b) A = √(x² + v²/ω²) = √(9 + 16) = 5 cm."
         },
         {
          "vi": "c) vmax = ωA = 50 cm/s; amax = ω²A = 500 cm/s² = 5 m/s².",
          "en": "c) vmax = ωA = 50 cm/s; amax = ω²A = 500 cm/s² = 5 m/s²."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 2 (SGK tr.16):** Một vật dao động điều hoà trên trục Ox. Khi qua vị trí cân bằng, tốc độ của nó là 20 cm/s. Khi tốc độ là 10 cm/s thì gia tốc có độ lớn 40√3 cm/s². Tính biên độ.",
         "en": "**Problem 2 (p.16):** An object oscillates along Ox. As it passes the equilibrium position, its speed is 20 cm/s. When its speed is 10 cm/s, the magnitude of its acceleration is 40√3 cm/s². Find the amplitude."
        }
       },
       {
        "ds": [
         {
          "vi": "vmax = ωA = 20 cm/s; v² = ω²(A² − x²) → (ωx)² = 20² − 10² = 300 → ωx = 10√3 cm/s.",
          "en": "vmax = ωA = 20 cm/s; v² = ω²(A² − x²) → (ωx)² = 20² − 10² = 300 → ωx = 10√3 cm/s."
         },
         {
          "vi": "|a| = ω²|x| = ω · 10√3 = 40√3 → ω = 4 rad/s → **A = 20/4 = 5 cm**.",
          "en": "|a| = ω²|x| = ω × 10√3 = 40√3 → ω = 4 rad/s → **A = 20/4 = 5 cm**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "This half of the class, do problem one. That half, do problem two.",
     "Nửa lớp này làm bài một, nửa lớp kia làm bài hai."
    ],
    [
     "Write down what you know and what you need to find first.",
     "Ghi cái đã biết và cái cần tìm trước."
    ],
    [
     "Then present your solution to the other half.",
     "Rồi trình bày lời giải cho nửa lớp kia."
    ]
   ],
   "hoiGV": [
    [
     "Which formula links x, v and A?",
     "Công thức nào liên hệ x, v và A?",
     "A² = x² + v²/ω²."
    ],
    [
     "In problem 2, why do we use omega x?",
     "Ở bài 2, vì sao ta dùng tích ωx?",
     "Because a = ω²x = ω·(ωx), and (ωx)² = vmax² − v² (vì a = ω·(ωx))."
    ]
   ],
   "lenh": [
    [
     "Show your working, not only the answer.",
     "Trình bày cách làm, không chỉ đáp số."
    ]
   ],
   "tu": [
    [
     "amplitude",
     "/ˈæmplɪtjuːd/",
     "biên độ"
    ],
    [
     "working",
     "/ˈwɜːkɪŋ/",
     "cách làm, bài làm"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): HS chỉ dẫn cho bạn; nhận xét theo bảng kiểm — Bài 1 theo PowerPoint của thầy (slide VẬN DỤNG, “Bài tập tự luận”), lời giải PPT mất công thức → giải lại: −2,5 m/s²; 5 cm; 50 cm/s; 5 m/s². Bài 2 là câu hỏi 1 cuối Bài 3 SGK tr.16, giải lại: ω = 4 rad/s, A = 5 cm. Nên che lời giải (chiếu trước khi bấm sang slide này hoặc dùng bảng phụ), chỉ mở khi các nhóm đã báo cáo."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: suy ra vận tốc, gia tốc từ đồ thị li độ – thời gian",
    "en": "Application: finding velocity and acceleration from a displacement–time graph"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai03/do-thi-x-mm.svg",
        "w": 800,
        "h": 380,
        "alt": "Đồ thị li độ theo thời gian, biên độ 40 mm, chu kì 2 giây, bắt đầu từ vị trí cân bằng đi lên",
        "chu": {
         "vi": "Đồ thị (x – t) của một vật dao động điều hoà (tương tự Hình 3.4 SGK, số liệu bài giảng).",
         "en": "The x–t graph of an object in SHM (similar to Figure 3.4 in the textbook, our own data)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Đọc đồ thị: A = 40 mm; T = 2,0 s → ω = π rad/s.",
          "en": "From the graph: A = 40 mm; T = 2.0 s → ω = π rad/s."
         },
         {
          "vi": "a) t = 0: vật qua vị trí cân bằng theo chiều dương → v = ωA = 40π ≈ 126 mm/s.",
          "en": "a) t = 0: the object passes equilibrium in the positive direction → v = ωA = 40π ≈ 126 mm/s."
         },
         {
          "vi": "b) vmax = 40π ≈ 126 mm/s ≈ 0,13 m/s.",
          "en": "b) vmax = 40π ≈ 126 mm/s ≈ 0.13 m/s."
         },
         {
          "vi": "c) t = 0,5 s: x = 40 mm → a = −ω²x = −40π² ≈ −395 mm/s² ≈ −0,39 m/s²; t = 1,0 s: x = 0 → a = 0.",
          "en": "c) t = 0.5 s: x = 40 mm → a = −ω²x = −40π² ≈ −395 mm/s² ≈ −0.39 m/s²; t = 1.0 s: x = 0 → a = 0."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trên đồ thị, tại thời điểm nào vận tốc của vật bằng 0?",
       "en": "On the graph, at which time is the velocity zero?"
      },
      "chon": [
       {
        "vi": "t = 0 s",
        "en": "t = 0 s"
       },
       {
        "vi": "t = 1,0 s",
        "en": "t = 1.0 s"
       },
       {
        "vi": "t = 1,5 s",
        "en": "t = 1.5 s"
       },
       {
        "vi": "t = 2,0 s",
        "en": "t = 2.0 s"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "t = 1,5 s: x = −40 mm (biên âm), đồ thị nằm ngang → v = 0.",
       "en": "t = 1.5 s: x = −40 mm (negative extreme), the graph is horizontal → v = 0."
      }
     }
    }
   ],
   "giang": [
    [
     "Read the amplitude and the period from the graph first.",
     "Đọc biên độ và chu kì trên đồ thị trước."
    ],
    [
     "Where the graph is steepest, the speed is maximum. Where it is flat, the velocity is zero.",
     "Chỗ đồ thị dốc nhất, tốc độ cực đại. Chỗ đồ thị nằm ngang, vận tốc bằng không."
    ]
   ],
   "hoiGV": [
    [
     "Is the acceleration at t = 0.5 s positive or negative?",
     "Gia tốc tại t = 0,5 s dương hay âm?",
     "Negative: x is positive, so a = −ω²x is negative (âm)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Write your answers with units.",
     "Làm theo cặp. Viết đáp số có đơn vị."
    ]
   ],
   "tu": [
    [
     "flat",
     "/flæt/",
     "nằm ngang, phẳng"
    ],
    [
     "millimetre",
     "/ˈmɪlimiːtə(r)/",
     "milimét"
    ]
   ],
   "meo": "Theo dạng câu hỏi 2 cuối Bài 3 SGK tr.16 (Hình 3.4: x tính bằng mm, tính tốc độ tại t = 0, tốc độ cực đại, gia tốc tại một thời điểm) và ý “Em có thể” (suy ra v, a từ đồ thị x – t). OCR không đọc được Hình 3.4 nên bài giảng dùng đồ thị TỰ VẼ (A = 40 mm, T = 2,0 s, t = 0 qua VTCB theo chiều dương): đáp số ở đây KHÔNG phải đáp án SGK – thầy chữa câu SGK theo hình in. Đã tính lại: 40π = 125,7 mm/s; 40π² = 394,8 mm/s²."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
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
        "vi": "Vận tốc của vật dao động điều hoà bằng 0 khi vật qua vị trí cân bằng.",
        "en": "The velocity of an object in SHM is zero at the equilibrium position.",
        "dung": false,
        "giai": {
         "vi": "Sai: qua vị trí cân bằng tốc độ cực đại; v = 0 ở biên.",
         "en": "False: the speed is maximum at equilibrium; v = 0 at the extreme positions."
        }
       },
       {
        "vi": "Gia tốc luôn hướng về vị trí cân bằng.",
        "en": "The acceleration always points towards the equilibrium position.",
        "dung": true,
        "giai": {
         "vi": "Đúng: a = −ω²x luôn trái dấu với x.",
         "en": "True: a = −ω²x always has the opposite sign to x."
        }
       },
       {
        "vi": "Vận tốc sớm pha π/2 so với li độ.",
        "en": "Velocity leads displacement by π/2.",
        "dung": true,
        "giai": {
         "vi": "Đúng: v = ωA cos(ωt + φ + π/2).",
         "en": "True: v = ωA cos(ωt + φ + π/2)."
        }
       },
       {
        "vi": "Gia tốc cùng pha với li độ.",
        "en": "Acceleration is in phase with displacement.",
        "dung": false,
        "giai": {
         "vi": "Sai: gia tốc ngược pha với li độ.",
         "en": "False: acceleration is in antiphase with displacement."
        }
       },
       {
        "vi": "Khi biên độ tăng gấp đôi (ω không đổi) thì tốc độ cực đại tăng gấp đôi.",
        "en": "If the amplitude doubles (same ω), the maximum speed doubles.",
        "dung": true,
        "giai": {
         "vi": "Đúng: vmax = ωA tỉ lệ với A.",
         "en": "True: vmax = ωA is proportional to A."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "True or false? Show your card when I say “Go”.",
     "Đúng hay sai? Giơ thẻ khi thầy/cô nói “Go”."
    ],
    [
     "Explain why it is false.",
     "Giải thích vì sao sai."
    ]
   ],
   "hoiGV": [
    [
     "Correct the false statement, please.",
     "Sửa câu sai thành câu đúng.",
     "The velocity is maximum at the equilibrium position (vận tốc cực đại ở vị trí cân bằng)."
    ]
   ],
   "lenh": [
    [
     "Ready? Go!",
     "Sẵn sàng? Bắt đầu!"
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
   "meo": "Trò chơi củng cố (phần thêm). Thiếu giờ: bỏ slide này, chuyển sang ghép thẻ. Với câu sai, yêu cầu học sinh nói câu đúng bằng tiếng Anh để được +2."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Ghép thẻ: ôn từ vựng",
    "en": "Card matching: review the key words"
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
        "instantaneous velocity",
        "vận tốc tức thời"
       ],
       [
        "gradient (slope)",
        "độ dốc"
       ],
       [
        "acceleration",
        "gia tốc"
       ],
       [
        "equilibrium position",
        "vị trí cân bằng"
       ],
       [
        "extreme positions",
        "vị trí biên"
       ],
       [
        "derivative",
        "đạo hàm"
       ],
       [
        "sinusoidal",
        "có dạng hình sin"
       ],
       [
        "antiphase",
        "ngược pha"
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
     "Use “gradient” in a sentence about this lesson.",
     "Đặt một câu với “gradient” về bài học này.",
     "The gradient of the x–t graph gives the velocity."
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
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Kiểm tra từ vựng cuối bài theo tài liệu tập huấn (7 từ của bảng Lesson 3 + antiphase). Mỗi đội cử 1 bạn lên ghép; bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 2,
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
       "vi": "Vận tốc = độ dốc đồ thị x – t: v = −ωA sin(ωt + φ), sớm pha π/2 so với x; |v| = ω√(A² − x²).",
       "en": "Velocity = the gradient of the x–t graph: v = −ωA sin(ωt + φ), leading x by π/2; |v| = ω√(A² − x²)."
      },
      {
       "vi": "Gia tốc = độ dốc đồ thị v – t: a = −ω²A cos(ωt + φ) = −ω²x, ngược pha với x, luôn hướng về vị trí cân bằng.",
       "en": "Acceleration = the gradient of the v–t graph: a = −ω²A cos(ωt + φ) = −ω²x, in antiphase with x, always towards equilibrium."
      },
      {
       "vi": "Đồ thị x, v, a theo thời gian đều là đường hình sin, cùng chu kì.",
       "en": "The x, v and a graphs are all sine curves with the same period."
      },
      {
       "vi": "Biên: v = 0, amax = ω²A. Vị trí cân bằng: a = 0, vmax = ωA.",
       "en": "Extreme positions: v = 0, amax = ω²A. Equilibrium: a = 0, vmax = ωA."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại câu hỏi mở đầu: **có** – độ dốc đồ thị x – t cho vận tốc, độ dốc đồ thị v – t cho gia tốc.",
      "en": "Back to the opening question: **yes** – the gradient of the x–t graph gives the velocity, and the gradient of the v–t graph gives the acceleration."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: a equals minus omega squared x.",
     "Cùng tổng kết. Nhớ: a bằng trừ ω² nhân x."
    ]
   ],
   "hoiGV": [
    [
     "Where is the speed maximum, and where is the acceleration maximum?",
     "Tốc độ cực đại ở đâu, gia tốc cực đại ở đâu?",
     "Speed: at equilibrium; acceleration: at the extreme positions."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo mục “Em đã học” SGK tr.16. Quay lại câu hỏi mở đầu của PowerPoint/SGK. Phát phiếu ra lớp (khbd.clil.danhGia.exit)."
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
       "vi": "Học bài; làm câu 2 cuối Bài 3 SGK tr.16 (Hình 3.4) và bài tập Sách bài tập Vật lí 11 Bài 3; làm đề luyện tập Bài 3 trên trang.",
       "en": "Review the lesson; do question 2 on page 16 (Figure 3.4) and the Physics 11 workbook exercises for Lesson 3; do the Lesson 3 practice test on the website."
      },
      {
       "vi": "**Năng lực số (1.3.NC1b, 5.3.NC1a):** lập bảng tính cho x = 5cos(2πt) cm, t từ 0 đến 1 s bước 0,05 s; thêm cột v, a theo công thức; vẽ ba đồ thị và chụp màn hình nộp vào thư mục lớp.",
       "en": "**Digital task (1.3.NC1b, 5.3.NC1a):** make a spreadsheet for x = 5cos(2πt) cm, t from 0 to 1 s in steps of 0.05 s; add columns for v and a using the formulas; plot the three graphs and upload a screenshot to the class folder."
      },
      {
       "vi": "**AI (NLc, NLd):** vẽ sơ đồ khối một ứng dụng điện thoại dùng cảm biến gia tốc (đầu vào – xử lí – đầu ra).",
       "en": "**AI (NLc, NLd):** draw a block diagram of a phone app that uses the accelerometer (input – processing – output)."
      },
      {
       "vi": "Chuẩn bị Bài 4. Bài tập về dao động điều hoà.",
       "en": "Prepare Lesson 4. Exercises on simple harmonic motion."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make the spreadsheet and plot the three graphs.",
     "Bài về nhà: lập bảng tính và vẽ ba đồ thị."
    ],
    [
     "Next time: exercises on simple harmonic motion.",
     "Buổi sau: bài tập về dao động điều hoà."
    ]
   ],
   "hoiGV": [
    [
     "What columns will your spreadsheet have?",
     "Bảng tính của em có những cột nào?",
     "t, x, v, a (with units)."
    ]
   ],
   "lenh": [
    [
     "Upload your screenshot before the next lesson.",
     "Nộp ảnh chụp màn hình trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "screenshot",
     "/ˈskriːnʃɒt/",
     "ảnh chụp màn hình"
    ],
    [
     "upload",
     "/ˌʌpˈləʊd/",
     "tải lên"
    ]
   ],
   "meo": "Nhiệm vụ năng lực số theo Phụ lục III (1.3.NC1b, 5.3.NC1a; NLc, NLd). Đề luyện tập Bài 3 chỉ giao nếu trang lớp đã có (thầy kiểm tra). Gợi ý công thức bảng tính: x = 5*COS(2*PI()*A2), v = −10*PI()*SIN(2*PI()*A2), a = −4*PI()^2*B2."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 4. Bài tập về dao động điều hoà.",
      "en": "See you in Lesson 4. Exercises on simple harmonic motion."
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
