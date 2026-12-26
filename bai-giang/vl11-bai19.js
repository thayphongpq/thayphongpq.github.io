/* Bài giảng song ngữ – Vật lí 11 – Chương III. Điện trường – Bài 19. Thế năng điện
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 19. Thế năng điện.pptx" (Drive, 2,4 MB, đọc được chữ; công thức và hình bị mất khi đọc):
     khởi động Thế năng trọng trường – Thế năng đàn hồi; I. Công của lực điện (đoạn MN, đường gấp khúc MPN; hình có M, P, N, s, s₁, s₂,
     d, M', P', P''; kết luận không phụ thuộc hình dạng đường đi; biểu thức A_MN = qEd (19.1), bảng q, E, d; lưu ý trường tĩnh điện là
     trường thế); II.1 Thế năng trong điện trường đều W_M = qEd (19.2), mốc ở bản âm hoặc vô cực; II.2 Thế năng trong điện trường bất kì
     (19.3) – khả năng sinh công của điện trường, mốc ở vô cực, “V là hệ số tỉ lệ, phụ thuộc điện trường và vị trí điểm M”;
     Luyện tập Câu 1–8.
   - SGK Vật lí 11, Bài 19, tr.76–78 (PDF trang 77–79; trang PDF = trang sách + 1), đọc bằng Drive viewer (chụp màn hình từng trang)
     ngày 14/12/2026: câu hỏi mở đầu tr.76 (quỹ đạo điện tích q > 0 bay vuông góc đường sức; “điện tích q có tồn tại thế năng tương tự
     như vật khối lượng m trong trọng trường không?”); I. Công của lực điện (Hình 19.1: M, P, N, s, s₁, s₂, M', d; A_MN = qEd (19.1),
     “d là độ dài đại số của đoạn MM', là hình chiếu của đoạn MN trên một đường sức điện”; với điện trường bất kì công cũng không phụ thuộc
     hình dạng đường đi – tính chất chung của trường tĩnh điện, trường trọng lực); II.1 Thế năng trong điện trường đều (tr.76–77: hoạt động
     Hình 19.2 câu 1–2; mốc ở bản âm, với điện tích bất kì mốc ở vô cực “vì ở đó điện trường và lực điện bằng không”; W_M = qEd (19.2),
     d là khoảng cách từ M đến bản cực âm); II.2 Thế năng trong điện trường bất kì (W_M = A_M∞ (19.3); W_M = V_M·q (19.4), V_M = V không
     phụ thuộc q); câu hỏi “?” tr.78 câu 1–2; Em đã học; Em có thể (thế năng điện của quả cầu tích điện và công dịch chuyển điện tích trong
     điện trường đều của Trái Đất – số liệu điện trường Trái Đất 100–200 V/m, 114 V/m lấy từ Bài 18 tr.75). SGK Bài 19 KHÔNG có bài tập
     ví dụ, Luyện tập riêng → bài tập lấy từ PPT của thầy và Worksheet 19.
   - Phụ lục III Vật lí 11: 3 tiết, tuần 23–24, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác);
     năng lực số 1.2.NC1b (đánh giá video/tài liệu mô phỏng sự dịch chuyển điện tích để rút ra cách xác định thế năng tại một điểm),
     2.4.NC1a (Google Docs, Padlet: cùng nhóm đồng sáng tạo báo cáo cách xây dựng công thức thế năng từ công cơ học), 1.3.NC1a (tổ chức,
     lưu trữ, trình bày dữ liệu số về biến thiên năng lượng khi giải bài tập); mục tiêu AI: hiểu quy trình xử lí dữ liệu của AI khi tính
     năng lượng, trách nhiệm khi dùng dữ liệu; khung 3439: NLc (thu thập thông số vị trí và điện tích → mô hình năng lượng W = qEd →
     đánh giá biến thiên năng lượng), NLb (đạo đức: đánh giá tính xác thực của dữ liệu, trách nhiệm khi dùng kết quả AI).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, Lesson 19 – Electric potential energy: bảng từ vựng
     5 từ (electric potential energy, reference point, conservative force, electric potential, potential difference), Summary,
     Worksheet 19 (worked example 5,0 cm – 600 V – 3,0 cm; câu 1–4). Tài liệu mất giá trị điện tích, cường độ điện trường (công thức bị
     mất khi đọc) → phiếu tự chọn giá trị, ghi rõ, đã tính lại.
   - Trang tóm tắt bai/vl11-b19-the-nang-dien.json (tên tiếng Anh “Electric potential energy”, 6 thuật ngữ, Ví dụ 1–2).
   - Hình: tự vẽ trong vl11-bai19/ (cong-luc-dien, the-nang, tam-giac, sung-electron). Không dùng ảnh chụp, không video.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT “làm dịch chuyên của điện tích” → “làm dịch chuyển điện tích”; “điện trường bất kỳ” → “bất kì” (theo SGK); “Một tích q” (Câu 8)
     → “Một điện tích q”.
   - PPT ghi (19.3) cho cả hai công thức của điện trường bất kì (công thức bị mất khi đọc); bài giảng theo SGK: W_M = A_M∞ (19.3) và
     W_M = V_M·q (19.4). PPT “Trường tĩnh điện là một trường thế” giữ lại; SGK diễn đạt “tính chất chung của một số trường lực như trường
     tĩnh điện, trường trọng lực”. Hình 19.1 vẽ lại theo SGK (M' nằm trên đường sức qua M, d = MM').
   - PPT Câu 6 (M, Q, N, P trên hình) mất hình khi đọc → không dùng. PPT Câu 8 mất hình (tam giác đều ABC, hướng E) → bài giảng đặt
     E⃗ song song AC, chiều từ A đến C (hình tự vẽ tam-giac.svg) và tính A_ABC = A_AC = qEa = 1,0·10⁻⁴ J. Nếu hình gốc khác, thầy sửa slide 18.
   - PPT Câu 7: q = 1,5·10⁻² C, m = 4,5·10⁻⁶ g là số liệu “đẹp” không thực tế, giữ nguyên; tính lại v = 2·10⁴ m/s (C) đúng.
   - Mốc thế năng: bài giảng dùng mốc ở bản âm cho điện trường đều (d tính từ điện tích tới bản âm, theo chiều đường sức) như PPT và tài liệu
     tập huấn.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân,
   tiếng Anh dấu chấm.
   Soạn 14/12/2026 theo PPT của thầy + SGK tr.76–78 + Phụ lục III + tài liệu tập huấn Tập 2 + trang tóm tắt; mọi đáp số đã tính lại (4·10⁻⁴ J; −1,6·10⁻¹⁸ J;
   1,2·10⁴ V/m; 7,2·10⁻⁶ J; 1,5 J; 0,9 J; 2·10⁴ m/s; 1,0·10⁻⁴ J; 3,2·10⁻¹⁶ J; 2,65·10⁷ m/s; 1,2·10⁻⁴ J; 6,0·10⁻⁴ J; 9,0·10⁻⁴ J;
   1,5·10⁻⁶ J; 2,5·10⁻³ J; 6,0·10⁻⁶ J; 8,0·10⁻⁶ J; 1,6·10⁻¹⁷ J; 1,14·10⁻³ J; 8,55·10⁻⁴ J).
   Thí nghiệm: PhET Charges and Fields (slide 10), kiểm tra 14/12/2026 bằng trình duyệt. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (23'), HĐ3.1. (15'), HĐ2.2. (20'), HĐ3.2. (8'), HĐ4. (17'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai19",
 "tomTat": "../#/bai/bai-19-the-nang-dien",
 "tieuDe": {
  "vi": "Bài 19. Thế năng điện",
  "en": "Lesson 19. Electric potential energy"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 23–24 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation."
    },
    {
     "vi": "Hình vẽ phóng to điện trường đều giữa hai bản phẳng (đường đi MN, MPN); quả bóng nhỏ để so sánh với thế năng trọng trường.",
     "en": "A large drawing of the uniform field between two plates (paths MN and MPN); a small ball to compare with gravitational potential energy."
    },
    {
     "vi": "Phiếu từ vựng, phiếu bài tập (Worksheet 19); bảng phụ cho các nhóm; tệp bảng tính mẫu (cột q, E, d, A, W).",
     "en": "The vocabulary list and Worksheet 19; mini-boards for groups; a sample spreadsheet (columns q, E, d, A, W)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ.",
     "en": "Physics 11 textbook, notebook, calculator, ruler."
    },
    {
     "vi": "Ôn công cơ học A = F·s·cosα, thế năng trọng trường Wt = mgh (Vật lí 10) và điện trường đều E = U/d (Bài 18); đọc trước SGK tr.76–78.",
     "en": "Review mechanical work A = F s cos α, gravitational potential energy Wt = mgh (Physics 10) and the uniform field E = U/d (Lesson 18); read pages 76–78."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để xem video/mô phỏng và dùng Padlet/Google Docs.",
     "en": "One phone or computer per group (if possible) to watch videos or simulations and to use Padlet/Google Docs."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 19 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The work done does not depend on the path” và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm làm bảng so sánh thế năng trọng trường – thế năng điện bằng tiếng Anh trên Padlet và trình bày 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 19 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The work done does not depend on the path” and a few English questions. Stronger classes: Level 3 – groups make an English comparison table of gravitational and electric potential energy on Padlet and give a 2-minute talk. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ lấy đúng bảng từ vựng Lesson 19 – Electric potential energy, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "electric potential energy",
     "am": "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng điện",
     "cau": "A charged particle has electric potential energy when it is placed in an electric field."
    },
    {
     "tu": "reference point",
     "am": "/ˈrefrəns pɔɪnt/",
     "nghia": "mốc thế năng",
     "cau": "The electric potential energy of a charge is measured relative to a chosen reference point."
    },
    {
     "tu": "conservative force",
     "am": "/kənˈsɜːvətɪv fɔːs/",
     "nghia": "lực thế",
     "cau": "The electric force is a conservative force because its work is independent of the path taken."
    },
    {
     "tu": "electric potential",
     "am": "/ɪˈlektrɪk pəˈtenʃl/",
     "nghia": "điện thế",
     "cau": "Electric potential is the electric potential energy per unit charge at a point."
    },
    {
     "tu": "potential difference",
     "am": "/pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế",
     "cau": "A potential difference causes charges to move through an electric circuit."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả công của lực điện",
       "en": "Describing the work done by the electric force"
      },
      "mau": [
       "The work done by the electric force does not depend on the shape of the path.",
       "It depends only on the initial position and the final position of the charge."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc và giải thích công thức",
       "en": "Reading and explaining a formula"
      },
      "mau": [
       "A M N equals q E d, where d is the projection of the path on a field line.",
       "W M equals q E d, where d is the distance from M to the negative plate."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, tìm điểm tương tự",
       "en": "Comparing and finding analogies"
      },
      "mau": [
       "Electric potential energy is similar to gravitational potential energy.",
       "Just as a falling ball loses potential energy, a positive charge moving along the field loses electric potential energy."
      ]
     },
     {
      "chucNang": {
       "vi": "Lập luận về dấu của công và biến thiên năng lượng",
       "en": "Reasoning about the sign of work and energy change"
      },
      "mau": [
       "The work is positive, so the potential energy decreases.",
       "The work done equals the decrease in electric potential energy."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi so sánh thế năng trọng trường với thế năng điện, đọc biểu thức A = qEd, giải thích vì sao công không phụ thuộc đường đi, trình bày bài tập ví dụ, kiểm tra bảng “AI dự đoán”, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they compare gravitational and electric potential energy, read A = qEd aloud, explain why the work does not depend on the path, present the worked example, check the “AI prediction” table, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Công của lực điện trong điện trường đều A_MN = qEd, không phụ thuộc hình dạng đường đi (trường tĩnh điện là trường thế); thế năng điện W_M = qEd (mốc bản âm); A_MN = W_M − W_N; thế năng trong điện trường bất kì W_M = A_M∞ (19.3), W_M = V_M·q (19.4).",
     "en": "Work done by the electric force in a uniform field A_MN = qEd, independent of the path (the electrostatic field is a conservative field); electric potential energy W_M = qEd (zero at the negative plate); A_MN = W_M − W_N; potential energy in any field W_M = A_M∞ (19.3), W_M = V_M q (19.4)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, so sánh, đọc công thức và lập luận về dấu của công trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe, compare, read formulae and reason about the sign of work in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ thế năng trọng trường suy luận tương tự sang thế năng điện; chứng minh công trên MN và MPN bằng nhau; khái quát thành trường thế; vận dụng định lí động năng tính tốc độ hạt mang điện; đánh giá kết quả tính của AI.",
     "en": "Reasoning by analogy from gravitational to electric potential energy; showing that the work along MN and MPN is equal; generalising to a conservative field; using the work–energy theorem to find a particle's speed; judging an AI's calculations."
    },
    "culture": {
     "vi": "Hình ảnh quen thuộc: nước chảy từ trên cao, quả bóng rơi; súng electron trong ống tia điện tử, máy gia tốc hạt; trách nhiệm khi dùng kết quả của AI trong học tập.",
     "en": "Familiar pictures: water flowing down, a falling ball; the electron gun in a cathode-ray tube, particle accelerators; being responsible when using AI results in learning."
    }
   },
   "phieu": {
    "tomTat": [
     "The work done by the electric force in moving a charge is independent of the path taken. It depends only on the initial position and the final position.",
     "In a uniform electric field: A_MN = qEd, where d is the projection of the displacement MN on a field line (positive along the field direction).",
     "The electric potential energy of a charge at a point represents the ability of the electric field to do work on the charge when it is placed at that point. In a uniform field: W_M = qEd, where d is the distance from the charge to the reference plate (the negative plate) measured along the field direction.",
     "In a general electric field: W_M = A_M∞, the work done by the electric force in moving the charge from M to infinity. The work done equals the decrease in potential energy: A_MN = W_M − W_N."
    ],
    "viDu": {
     "de": "Two parallel metal plates are separated by 5.0 cm and connected to a 600 V power supply. A positive charge of 2.0 × 10⁻⁸ C moves 3.0 cm in the direction of the electric field between the plates. Calculate the work done by the electric force on the charge.",
     "buoc": [
      "Step 1 – The electric field strength between two parallel plates is E = U/d = 600/0.050 = 1.2 × 10⁴ V/m.",
      "Step 2 – The charge moves along the field, so the projection of its displacement is d = +0.030 m.",
      "Step 3 – The work done by the electric force in a uniform electric field is A = qEd = 2.0 × 10⁻⁸ × 1.2 × 10⁴ × 0.030 = 7.2 × 10⁻⁶ J. The work is positive, so the electric potential energy of the charge decreases by 7.2 × 10⁻⁶ J."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A charge moves from M to N in a uniform electric field. In the formula A = qEd, d is",
      "chon": [
       "the length of the path MN.",
       "the total distance travelled by the charge.",
       "the diameter of the charged sphere.",
       "the projection of the displacement MN on a field line."
      ],
      "dung": 3,
      "dap": "D. d is the (signed) projection of MN on a field line."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "electric potential energy",
        "thế năng điện"
       ],
       [
        "reference point",
        "mốc thế năng"
       ],
       [
        "conservative force",
        "lực thế"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ]
      ],
      "dap": "1 – thế năng điện; 2 – mốc thế năng; 3 – lực thế; 4 – hiệu điện thế."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The electric force is a ______ force because its work does not depend on the ______. The work done equals the ______ in electric potential energy.",
      "dap": "conservative; path; decrease."
     },
     {
      "loai": "dungSai",
      "de": "A proton (q = +1.6 × 10⁻¹⁹ C) moves 2.0 cm in the direction of a uniform electric field E = 5.0 × 10³ V/m.",
      "y": [
       {
        "en": "The work done by the electric force is positive.",
        "dung": true
       },
       {
        "en": "The work done is 1.6 × 10⁻¹⁷ J.",
        "dung": true
       },
       {
        "en": "The electric potential energy of the proton increases.",
        "dung": false
       },
       {
        "en": "If the proton moved 2.0 cm perpendicular to the field lines instead, the work done would be zero.",
        "dung": true
       }
      ],
      "dap": "a True: the force and the displacement are in the same direction. b True: A = 1.6 × 10⁻¹⁹ × 5.0 × 10³ × 0.020 = 1.6 × 10⁻¹⁷ J. c False: positive work means the potential energy decreases. d True: the projection d = 0."
     },
     {
      "loai": "tinh",
      "de": "A positive charge of 3.0 × 10⁻⁶ C moves 0.15 m in the direction of a uniform electric field of strength 2.0 × 10³ V/m. Calculate: a) the work done by the electric force on the charge; b) the change in the electric potential energy of the charge.",
      "dap": "a) A = qEd = 3.0 × 10⁻⁶ × 2.0 × 10³ × 0.15 = 9.0 × 10⁻⁴ J. b) The potential energy decreases by 9.0 × 10⁻⁴ J (ΔW = −A)."
     },
     {
      "loai": "tinh",
      "de": "Two parallel metal plates are separated by 4.0 cm and connected to a 400 V power supply. A positive charge of 5.0 × 10⁻⁹ C is initially 3.0 cm from the negative plate. Calculate: a) the electric field strength between the plates; b) the electric potential energy of the charge (reference: negative plate); c) the work done by the electric force when the charge moves to the negative plate.",
      "dap": "a) E = 400/0.040 = 1.0 × 10⁴ V/m. b) W = qEd = 5.0 × 10⁻⁹ × 1.0 × 10⁴ × 0.030 = 1.5 × 10⁻⁶ J. c) A = W_M − 0 = 1.5 × 10⁻⁶ J."
     },
     {
      "loai": "tinh",
      "de": "A charge of 2.0 × 10⁻⁶ C is placed in a uniform electric field of strength 5.0 × 10³ V/m. It moves from point M to point N. The displacement parallel to the electric field is 0.25 m, while the total distance travelled along the curved path is 0.80 m. Calculate: a) the work done by the electric force; b) the electric potential energy of the charge at M, taking N as the reference point. c) Explain why the total length of the path does not affect your answer.",
      "dap": "a) A = qEd = 2.0 × 10⁻⁶ × 5.0 × 10³ × 0.25 = 2.5 × 10⁻³ J. b) W_M = A_MN + W_N = 2.5 × 10⁻³ J. c) The electric force is a conservative force: its work depends only on the start and end points, not on the path."
     },
     {
      "loai": "tinh",
      "de": "Two parallel plates are separated by 5.0 cm and connected to a 1000 V power supply. A positive charge of 1.0 × 10⁻⁸ C is initially 4.0 cm from the negative plate. It moves to a point 1.0 cm from the negative plate. Calculate: a) the electric field strength; b) the work done by the electric force; c) the electric potential energy at the initial position; d) the decrease in electric potential energy.",
      "dap": "a) E = 1000/0.050 = 2.0 × 10⁴ V/m. b) A = qEd = 1.0 × 10⁻⁸ × 2.0 × 10⁴ × 0.030 = 6.0 × 10⁻⁶ J. c) W = 1.0 × 10⁻⁸ × 2.0 × 10⁴ × 0.040 = 8.0 × 10⁻⁶ J. d) 8.0 × 10⁻⁶ − 2.0 × 10⁻⁶ = 6.0 × 10⁻⁶ J (equal to the work done)."
     },
     {
      "loai": "giaiThich",
      "de": "An electron is released from rest near the negative plate of two charged parallel plates. Explain which way it moves and what happens to its electric potential energy and its kinetic energy.",
      "dap": "The electron is negative, so the force on it is opposite to the field: it moves towards the positive plate. The electric force does positive work, so the electric potential energy decreases and the kinetic energy increases by the same amount."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 19, Lesson 19 – Electric potential energy, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu và 4 câu hỏi của tài liệu; tài liệu mất giá trị điện tích, cường độ điện trường nên tự chọn (2,0·10⁻⁸ C; 3,0·10⁻⁶ C và 2,0·10³ V/m; 5,0·10⁻⁹ C; 2,0·10⁻⁶ C và 5,0·10³ V/m; 1,0·10⁻⁸ C), câu 1b đổi thành “biến thiên thế năng” vì đề gốc thiếu vị trí so với bản âm; đã tính lại: 7,2·10⁻⁶ J; 9,0·10⁻⁴ J; 1,0·10⁴ V/m, 1,5·10⁻⁶ J; 2,5·10⁻³ J; 2,0·10⁴ V/m, 6,0·10⁻⁶ J, 8,0·10⁻⁶ J. Thêm câu chọn (PPT Câu 2), nối cột, điền khuyết, đúng/sai, giải thích."
   },
   "docCongThuc": [
    [
     "A_MN = qEd",
     "A M N equals q E d",
     "The work done by the electric force when a charge moves from M to N in a uniform field; d is the projection of MN on a field line."
    ],
    [
     "W_M = qEd",
     "W M equals q E d",
     "The electric potential energy at M in a uniform field; d is the distance from M to the negative plate (the reference)."
    ],
    [
     "A_MN = W_M − W_N",
     "A M N equals W M minus W N",
     "The work done equals the decrease in electric potential energy."
    ],
    [
     "W_M = A_M∞ (19.3)",
     "W M equals A M infinity",
     "The potential energy in any field, with the reference point at infinity."
    ],
    [
     "W_M = V_M q (19.4)",
     "W M equals V M times q",
     "The potential energy is proportional to q; V_M depends only on the field and the point M."
    ],
    [
     "E = U/d",
     "E equals U over d",
     "The field strength between two parallel plates (Lesson 18)."
    ],
    [
     "A = ½mv² − ½mv₀²",
     "A equals one half m v squared minus one half m v nought squared",
     "The work–energy theorem: the work done equals the change in kinetic energy."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Tính đúng công của lực điện A = qEd, xác định đúng d (hình chiếu, có dấu); nêu được công không phụ thuộc hình dạng đường đi.",
      "en": "Calculates the work done A = qEd correctly with the right (signed) projection d; states that the work does not depend on the path."
     },
     {
      "vi": "Nêu được khái niệm thế năng điện, viết W_M = qEd, chọn đúng mốc; liên hệ A_MN = W_M − W_N.",
      "en": "Explains electric potential energy, writes W_M = qEd with the right reference; relates A_MN = W_M − W_N."
     },
     {
      "vi": "Vận dụng tính công, thế năng, tốc độ hạt mang điện (định lí động năng); giải thích súng electron.",
      "en": "Calculates work, potential energy and the speed of a charged particle (work–energy theorem); explains an electron gun."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electric potential energy, reference point, conservative force, path, projection, work done.",
      "en": "Uses the key words correctly: electric potential energy, reference point, conservative force, path, projection, work done."
     },
     {
      "vi": "Đọc được “A M N equals q E d”; nói được câu “The work does not depend on the path”.",
      "en": "Reads “A M N equals q E d” aloud; says “The work does not depend on the path”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “The work done by the electric force does not depend on …”.",
      "en": "Complete: “The work done by the electric force does not depend on …”."
     },
     {
      "vi": "Điện tích 1 μC đi 5 cm cùng chiều đường sức trong điện trường đều 2000 V/m. Tính công của lực điện. (Đáp số: 1,0·10⁻⁴ J)",
      "en": "A 1 μC charge moves 5 cm along the field lines in a uniform field of 2000 V/m. Find the work done. (Answer: 1.0 × 10⁻⁴ J)"
     },
     {
      "vi": "Lực điện sinh công dương thì thế năng điện tăng hay giảm?",
      "en": "If the electric force does positive work, does the potential energy increase or decrease?"
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Điện tích trong điện trường có thế năng không? (7 phút)",
     "en": "Activity 1. Warm-up: does a charge in an electric field have potential energy? (7 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "So sánh tương tự; hỏi – đáp nhanh",
     "en": "Analogy; quick question and answer"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; nhớ lại thế năng trọng trường, thế năng đàn hồi; dự đoán điện tích trong điện trường có thế năng.",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; recall gravitational and elastic potential energy; predict that a charge in a field has potential energy."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.2.NC1b, 2.4.NC1a, 1.3.NC1a, AI NLc, NLb; bảng từ vựng Lesson 19; câu hỏi khởi động từ PPT (thế năng trọng trường, thế năng đàn hồi) và câu hỏi mở đầu SGK tr.76; ô chữ 6 hàng, từ khoá ENERGY.",
     "en": "Objectives; digital skills and AI goals; the Lesson 19 vocabulary list; the warm-up questions from the teacher's slides (gravitational and elastic potential energy) and the opening question on p.76; a 6-row crossword with the keyword ENERGY."
    },
    "sanPham": {
     "vi": "Câu trả lời Wt = mgh, công của trọng lực không phụ thuộc đường đi; dự đoán “điện tích trong điện trường có thế năng”; từ khoá ENERGY.",
     "en": "The answers Wt = mgh and “the work done by gravity does not depend on the path”; the prediction “a charge in a field has potential energy”; the keyword ENERGY."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, GV đọc mẫu từ khó (slide 4); nêu câu hỏi về thế năng trọng trường, thế năng đàn hồi (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the lesson, the objectives and digital/AI goals (slides 1–3); T hands out the vocabulary list and models difficult words (slide 4); T asks about gravitational and elastic potential energy (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we talk about energy in an electric field.",
        "Chào cả lớp. Hôm nay ta nói về năng lượng trong điện trường."
       ],
       [
        "A ball on a shelf has potential energy. What about a charge between two plates?",
        "Quả bóng trên giá có thế năng. Còn điện tích giữa hai bản thì sao?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; thảo luận cặp câu hỏi khởi động; các đội giải ô chữ.",
      "en": "Ss read the list and repeat after T; pairs discuss the warm-up questions; teams solve the crossword.",
      "noi": [
       [
        "Listen and repeat: electric potential energy, reference point.",
        "Nghe và nhắc lại: electric potential energy, reference point."
       ]
      ]
     },
     "baoCao": {
      "vi": "Vài học sinh nêu biểu thức thế năng trọng trường, thế năng đàn hồi và dự đoán; đội đoán đúng từ khoá được cộng điểm.",
      "en": "Some Ss give the formulae for gravitational and elastic potential energy and their predictions; the team that finds the keyword gets points.",
      "noi": [
       [
        "Does the work done by gravity depend on the path?",
        "Công của trọng lực có phụ thuộc đường đi không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: trọng lực là lực thế nên có thế năng trọng trường; lực điện có giống vậy không? – vào bài.",
      "en": "T concludes: gravity is a conservative force, so there is gravitational potential energy; is the electric force the same? – into the lesson.",
      "noi": [
       [
        "Let's find out if the electric force is like gravity.",
        "Cùng tìm hiểu lực điện có giống trọng lực không."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Công của lực điện (23 phút)",
     "en": "Activity 2.1. Work done by the electric force (23 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Hợp tác nhóm, lập luận từng bước; so sánh với công của trọng lực",
     "en": "Group cooperation, step-by-step reasoning; comparison with the work done by gravity"
    },
    "mucTieu": {
     "vi": "Tính được công của lực điện khi điện tích di chuyển trong điện trường đều; nêu được công không phụ thuộc hình dạng đường đi, trường tĩnh điện là trường thế.",
     "en": "Calculate the work done by the electric force when a charge moves in a uniform field; state that it does not depend on the path, and that the electrostatic field is conservative."
    },
    "noiDung": {
     "vi": "Hình 19.1 SGK tr.76 (đường đi MN, MPN trong điện trường đều); A_MN = qEd (19.1), d = MM' là độ dài đại số hình chiếu; ví dụ tính công cho điện tích dương và electron.",
     "en": "Figure 19.1 on p.76 (paths MN and MPN in a uniform field); A_MN = qEd (19.1), d = MM' is the signed projection; examples for a positive charge and an electron."
    },
    "sanPham": {
     "vi": "Chứng minh A_MN = A_MPN = qEd trên bảng phụ; kết luận trong vở; đáp số ví dụ 4·10⁻⁴ J và −1,6·10⁻¹⁸ J.",
     "en": "The proof A_MN = A_MPN = qEd on mini-boards; the conclusion in notebooks; the answers 4 × 10⁻⁴ J and −1.6 × 10⁻¹⁸ J."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình (slide 7), giao nhóm tính công trên MN và trên MPN bằng A = F·s·cosα; giao đọc biểu thức (slide 8) và làm ví dụ (slide 9).",
      "en": "T shows the figure (slide 7) and asks groups to find the work along MN and along MPN with A = F s cos α; Ss read the formula (slide 8) and do the examples (slide 9).",
      "noi": [
       [
        "Use A equals F s cos alpha for each part of the path.",
        "Dùng A = F·s·cosα cho từng đoạn đường."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính: A_MN = qE·s·cosα = qE·MM'; A_MPN = qE(s₁cosα₁ + s₂cosα₂) = qE·MM'; so sánh; làm ví dụ cá nhân.",
      "en": "Groups calculate: A_MN = qE s cos α = qE MM'; A_MPN = qE(s₁ cos α₁ + s₂ cos α₂) = qE MM'; they compare; Ss do the examples alone.",
      "noi": [
       [
        "What is s cos alpha on the figure?",
        "Trên hình, s·cosα là đoạn nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày; học sinh nêu kết luận bằng tiếng Anh; lên bảng giải ví dụ.",
      "en": "Group speakers present; Ss state the conclusion in English; Ss solve the examples on the board.",
      "noi": [
       [
        "Does the work depend on the path?",
        "Công có phụ thuộc đường đi không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt A_MN = qEd, d là hình chiếu có dấu; công không phụ thuộc hình dạng đường đi; trường tĩnh điện là trường thế; đường cong kín thì A = 0.",
      "en": "T concludes: A_MN = qEd, d is the signed projection; the work does not depend on the path; the electrostatic field is conservative; for a closed path A = 0.",
      "noi": [
       [
        "Only the start and the end matter.",
        "Chỉ điểm đầu và điểm cuối là quan trọng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập về công của lực điện (15 phút)",
     "en": "Activity 3.1. Practice: work done by the electric force (15 min)"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D; cá nhân rồi trao đổi cặp",
     "en": "A–B–C–D answer cards; individual work, then pair discussion"
    },
    "mucTieu": {
     "vi": "Tính được công của lực điện khi điện tích di chuyển trong điện trường đều; nêu được công không phụ thuộc hình dạng đường đi, trường tĩnh điện là trường thế. Quan sát điện trường, đường đẳng thế; đánh giá thông tin từ mô phỏng (1.2.NC1b) để thấy năng lượng của điện tích chỉ phụ thuộc vị trí.",
     "en": "Calculate the work done by the electric force when a charge moves in a uniform field; state that it does not depend on the path, and that the electrostatic field is conservative. Observe the field and equipotential lines; evaluate information from a simulation (1.2.NC1b) to see that a charge's energy depends only on its position."
    },
    "noiDung": {
     "vi": "Hình 19.1 SGK tr.76 (đường đi MN, MPN trong điện trường đều); A_MN = qEd (19.1), d = MM' là độ dài đại số hình chiếu; ví dụ tính công cho điện tích dương và electron. PhET Charges and Fields: đặt điện tích, bật Electric Field, dùng cảm biến đo điện thế, vẽ đường đẳng thế; dịch chuyển dọc đường đẳng thế không tốn công.",
     "en": "Figure 19.1 on p.76 (paths MN and MPN in a uniform field); A_MN = qEd (19.1), d = MM' is the signed projection; examples for a positive charge and an electron. PhET Charges and Fields: place charges, turn on Electric Field, use the voltage sensor, draw equipotential lines; moving along an equipotential line needs no work."
    },
    "sanPham": {
     "vi": "Chứng minh A_MN = A_MPN = qEd trên bảng phụ; kết luận trong vở; đáp số ví dụ 4·10⁻⁴ J và −1,6·10⁻¹⁸ J. Nhận xét bằng lời: số chỉ cảm biến chỉ phụ thuộc vị trí, không phụ thuộc đường đưa cảm biến tới.",
     "en": "The proof A_MN = A_MPN = qEd on mini-boards; the conclusion in notebooks; the answers 4 × 10⁻⁴ J and −1.6 × 10⁻¹⁸ J. A spoken conclusion: the sensor reading depends only on the position, not on the route taken to get there."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình (slide 7), giao nhóm tính công trên MN và trên MPN bằng A = F·s·cosα; giao đọc biểu thức (slide 8) và làm ví dụ (slide 9). GV mở mô phỏng, giao các bước thao tác.",
      "en": "T shows the figure (slide 7) and asks groups to find the work along MN and along MPN with A = F s cos α; Ss read the formula (slide 8) and do the examples (slide 9). T opens the simulation and gives the steps.",
      "noi": [
       [
        "Use A equals F s cos alpha for each part of the path.",
        "Dùng A = F·s·cosα cho từng đoạn đường."
       ],
       [
        "Move the sensor to the same point by two different routes.",
        "Đưa cảm biến tới cùng một điểm theo hai đường khác nhau."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tính: A_MN = qE·s·cosα = qE·MM'; A_MPN = qE(s₁cosα₁ + s₂cosα₂) = qE·MM'; so sánh; làm ví dụ cá nhân. Học sinh lên thao tác hoặc theo dõi, ghi số chỉ.",
      "en": "Groups calculate: A_MN = qE s cos α = qE MM'; A_MPN = qE(s₁ cos α₁ + s₂ cos α₂) = qE MM'; they compare; Ss do the examples alone. Ss operate the simulation or watch and write down the readings.",
      "noi": [
       [
        "What is s cos alpha on the figure?",
        "Trên hình, s·cosα là đoạn nào?"
       ],
       [
        "Read the number on the sensor.",
        "Đọc số trên cảm biến."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày; học sinh nêu kết luận bằng tiếng Anh; lên bảng giải ví dụ. Học sinh nêu nhận xét.",
      "en": "Group speakers present; Ss state the conclusion in English; Ss solve the examples on the board. Ss give their conclusion.",
      "noi": [
       [
        "Does the work depend on the path?",
        "Công có phụ thuộc đường đi không?"
       ],
       [
        "Is the reading the same?",
        "Số chỉ có như nhau không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt A_MN = qEd, d là hình chiếu có dấu; công không phụ thuộc hình dạng đường đi; trường tĩnh điện là trường thế; đường cong kín thì A = 0. GV chốt: năng lượng của điện tích phụ thuộc vị trí – đó là thế năng điện.",
      "en": "T concludes: A_MN = qEd, d is the signed projection; the work does not depend on the path; the electrostatic field is conservative; for a closed path A = 0. T concludes: a charge's energy depends on its position – that is electric potential energy.",
      "noi": [
       [
        "Only the start and the end matter.",
        "Chỉ điểm đầu và điểm cuối là quan trọng."
       ],
       [
        "Energy that depends on position is potential energy.",
        "Năng lượng phụ thuộc vị trí là thế năng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thế năng của điện tích trong điện trường (20 phút)",
     "en": "Activity 2.2. Potential energy of a charge in an electric field (20 min)"
    },
    "slide": [
     11,
     13
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "So sánh tương tự với thế năng trọng trường; trao đổi cặp",
     "en": "Analogy with gravitational potential energy; pair discussion"
    },
    "mucTieu": {
     "vi": "Nêu được thế năng điện, viết được W_M = qEd với mốc ở bản âm; nêu A_MN = W_M − W_N; so sánh với thế năng trọng trường. Nêu được thế năng trong điện trường bất kì W_M = A_M∞ (19.3), W_M = V_M·q (19.4), tỉ lệ với q; vận dụng tính công, thế năng theo các bước.",
     "en": "Explain electric potential energy, write W_M = qEd with the reference at the negative plate; state A_MN = W_M − W_N; compare with gravitational potential energy. State the potential energy in any field W_M = A_M∞ (19.3), W_M = V_M q (19.4), proportional to q; calculate work and potential energy step by step."
    },
    "noiDung": {
     "vi": "Hoạt động SGK tr.77 (Hình 19.2, câu 1–2); định nghĩa số đo thế năng, W_M = qEd (19.2), mốc ở bản âm hoặc vô cực; bảng so sánh với trọng trường; công bằng độ giảm thế năng. Thế năng đặc trưng cho khả năng sinh công của điện trường; mốc ở vô cực; (19.3), (19.4); câu hỏi 1–2 SGK tr.78 (công bằng độ giảm thế năng; thế năng âm); bài tập ví dụ Worksheet 19 (5,0 cm, 600 V, 3,0 cm).",
     "en": "The activity on p.77 (Figure 19.2, questions 1–2); the measure of potential energy, W_M = qEd (19.2), the reference at the negative plate or at infinity; a comparison table with gravity; work equals the decrease in potential energy. Potential energy describes the field's ability to do work; the reference at infinity; (19.3), (19.4); questions 1–2 on p.78 (work equals the decrease in potential energy; negative potential energy); the Worksheet 19 worked example (5.0 cm, 600 V, 3.0 cm)."
    },
    "sanPham": {
     "vi": "Bảng so sánh thế năng trọng trường – thế năng điện (giấy hoặc Google Docs nhóm); câu trả lời câu hỏi nhanh. Biểu thức (19.3), (19.4) trong vở; lời giải ví dụ: E = 1,2·10⁴ V/m, A = 7,2·10⁻⁶ J.",
     "en": "A comparison table of gravitational and electric potential energy (on paper or a group Google Doc); answers to the quick question. Formulae (19.3) and (19.4) in notebooks; the solution: E = 1.2 × 10⁴ V/m, A = 7.2 × 10⁻⁶ J."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình, nêu định nghĩa (slide 11); giao nhóm hoàn thành bảng so sánh trên Google Docs/giấy (slide 12). GV giới thiệu (19.3), (19.4) và dẫn sang Bài 20 (slide 13); chiếu bài tập ví dụ, giao giải trên bảng con (slide 14).",
      "en": "T shows the figure and gives the definition (slide 11); groups complete the comparison table on a Google Doc or paper (slide 12). T introduces (19.3) and (19.4) and links them to Lesson 20 (slide 13); T shows the worked example and asks Ss to solve it on mini-boards (slide 14).",
      "noi": [
       [
        "Complete the table together on your group document.",
        "Cùng hoàn thành bảng trên tài liệu của nhóm."
       ],
       [
        "Solve the example in three steps.",
        "Giải ví dụ theo ba bước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh ghi bài, nhóm điền bảng (lực, mốc, biểu thức, liên hệ công). Học sinh đổi đơn vị, tính E rồi tính A.",
      "en": "Ss take notes; groups fill in the table (force, reference, formula, link with work). Ss convert units, find E, then A.",
      "noi": [
       [
        "Which quantity plays the role of h?",
        "Đại lượng nào đóng vai trò của h?"
       ],
       [
        "First find E from U and d.",
        "Trước hết tính E từ U và d."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm chiếu bảng, nhóm khác bổ sung. Học sinh giơ bảng; 1 em trình bày 3 bước bằng tiếng Anh.",
      "en": "One group shows its table; others add to it. Ss hold up their boards; one student presents the 3 steps in English.",
      "noi": [
       [
        "What is the same and what is different?",
        "Điểm nào giống, điểm nào khác?"
       ],
       [
        "Step one, step two, step three – please explain.",
        "Bước một, hai, ba – em giải thích nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt W_M = qEd; A_MN = W_M − W_N; khác trọng trường: q có thể âm nên W có thể âm. GV chốt quy trình và lỗi thường gặp (dùng chiều dài đường đi thay cho hình chiếu; quên dấu của q).",
      "en": "T concludes: W_M = qEd; A_MN = W_M − W_N; unlike gravity, q can be negative, so W can be negative. T concludes with the method and common mistakes (using the path length instead of the projection; forgetting the sign of q).",
      "noi": [
       [
        "The work done equals the decrease in potential energy.",
        "Công bằng độ giảm thế năng."
       ],
       [
        "Use the projection, not the path length.",
        "Dùng hình chiếu, không dùng chiều dài đường đi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập về thế năng điện (8 phút)",
     "en": "Activity 3.2. Practice: electric potential energy (8 min)"
    },
    "slide": [
     14,
     21
    ],
    "tiet": 2,
    "phut": 8,
    "phuongPhap": {
     "vi": "Thẻ A, B, C, D",
     "en": "A–B–C–D answer cards"
    },
    "mucTieu": {
     "vi": "Nêu được thế năng trong điện trường bất kì W_M = A_M∞ (19.3), W_M = V_M·q (19.4), tỉ lệ với q; vận dụng tính công, thế năng theo các bước. Củng cố biểu thức A = qEd và tính chất công trên đường cong kín. Vận dụng A = qEd, A_MN = W_M − W_N, định lí động năng giải bài tập; tổ chức trình bày lời giải có hệ thống (1.3.NC1a). Trình bày quy trình xử lí dữ liệu của AI (thu thập q, E, vị trí → mô hình A = qEd → đánh giá biến thiên năng lượng) – NLc; đánh giá tính xác thực của kết quả AI, có trách nhiệm khi dùng – NLb. Củng cố công của lực điện, thế năng điện, liên hệ công – thế năng qua trắc nghiệm nhanh.",
     "en": "State the potential energy in any field W_M = A_M∞ (19.3), W_M = V_M q (19.4), proportional to q; calculate work and potential energy step by step. Consolidate A = qEd and the work along a closed path. Use A = qEd, A_MN = W_M − W_N and the work–energy theorem to solve problems; organise and present solutions clearly (1.3.NC1a). Describe how an AI processes data (collect q, E and positions → model A = qEd → judge the energy change) – NLc; judge whether AI results are correct and use them responsibly – NLb. Consolidate the work done by the electric force, electric potential energy and the work–energy link through quick quizzes."
    },
    "noiDung": {
     "vi": "Thế năng đặc trưng cho khả năng sinh công của điện trường; mốc ở vô cực; (19.3), (19.4); câu hỏi 1–2 SGK tr.78 (công bằng độ giảm thế năng; thế năng âm); bài tập ví dụ Worksheet 19 (5,0 cm, 600 V, 3,0 cm). Câu 1, Câu 3 luyện tập trong PPT của thầy. PPT Câu 4 (4·10⁻⁴ J), Câu 5 (1,5 J), Câu 7 (2·10⁴ m/s), Câu 8 (tam giác đều, 1,0·10⁻⁴ J). Sơ đồ quy trình; bảng 4 trường hợp “trợ lý AI” đã tính, có 2 hàng sai (sai dấu với electron; dùng chiều dài đường đi). 8 hộp quà; 7 câu đúng/sai.",
     "en": "Potential energy describes the field's ability to do work; the reference at infinity; (19.3), (19.4); questions 1–2 on p.78 (work equals the decrease in potential energy; negative potential energy); the Worksheet 19 worked example (5.0 cm, 600 V, 3.0 cm). Questions 1 and 3 from the teacher's practice slides. Teacher's Questions 4 (4 × 10⁻⁴ J), 5 (1.5 J), 7 (2 × 10⁴ m/s), 8 (equilateral triangle, 1.0 × 10⁻⁴ J). The process diagram; a table of 4 cases worked out by an “AI assistant”, with 2 wrong rows (wrong sign for an electron; using the path length). 8 mystery boxes; 7 true/false statements."
    },
    "sanPham": {
     "vi": "Biểu thức (19.3), (19.4) trong vở; lời giải ví dụ: E = 1,2·10⁴ V/m, A = 7,2·10⁻⁶ J. Đáp án D, D kèm giải thích. Lời giải trình bày theo bảng dữ liệu – công thức – kết quả; đáp số các câu. Bảng đã kiểm tra; câu kết luận về cách dùng AI có trách nhiệm. Đáp án và giải thích ngắn; bảng điểm các đội.",
     "en": "Formulae (19.3) and (19.4) in notebooks; the solution: E = 1.2 × 10⁴ V/m, A = 7.2 × 10⁻⁶ J. Answers D, D with explanations. Solutions laid out as data – formula – result; the answers. The checked table; a conclusion about using AI responsibly. Answers with short explanations; the team scoreboard."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu (19.3), (19.4) và dẫn sang Bài 20 (slide 13); chiếu bài tập ví dụ, giao giải trên bảng con (slide 14). GV chiếu câu hỏi, cho 1 phút mỗi câu. GV giao Câu 4, 5 cá nhân (slide 16), Câu 7 cặp (slide 17), Câu 8 nhóm (slide 18). GV giới thiệu sơ đồ, giao kiểm tra bảng bằng máy tính cầm tay (không cần mạng). GV phổ biến luật: đội chọn hộp, 30 giây thảo luận, trả lời tiếng Anh +2, tiếng Việt +1; đúng/sai 15 giây mỗi câu.",
      "en": "T introduces (19.3) and (19.4) and links them to Lesson 20 (slide 13); T shows the worked example and asks Ss to solve it on mini-boards (slide 14). T shows the questions, one minute each. T sets Questions 4 and 5 individually (slide 16), Question 7 in pairs (slide 17), Question 8 in groups (slide 18). T shows the diagram and asks Ss to check the table with calculators (no Internet needed). T explains the rules: a team chooses a box, has 30 seconds to discuss, +2 for English, +1 for Vietnamese; 15 seconds for each true/false statement.",
      "noi": [
       [
        "Solve the example in three steps.",
        "Giải ví dụ theo ba bước."
       ],
       [
        "You have one minute for each question.",
        "Mỗi câu các em có một phút."
       ],
       [
        "Write the data, the formula, then the result.",
        "Ghi dữ kiện, công thức, rồi kết quả."
       ],
       [
        "Here is an AI assistant's work. Let's check it.",
        "Đây là bài làm của một trợ lý AI. Cùng kiểm tra."
       ],
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi đơn vị, tính E rồi tính A. Học sinh chọn đáp án trên bảng con. Học sinh làm bài; GV gợi ý nhóm yếu: chia đường ABC thành AB và BC hoặc dùng thẳng A_AC. Học sinh tính lại, tìm hàng sai, nêu nguyên nhân. Các đội chọn hộp, thảo luận, trả lời; cả lớp giơ thẻ đúng/sai.",
      "en": "Ss convert units, find E, then A. Ss write their choice on mini-boards. Ss work; T helps weaker groups: split ABC into AB and BC, or use A_AC directly. Ss recalculate, find the wrong rows and give the reasons. Teams choose boxes, discuss and answer; the whole class holds up true/false cards.",
      "noi": [
       [
        "First find E from U and d.",
        "Trước hết tính E từ U và d."
       ],
       [
        "Write A, B, C or D.",
        "Ghi A, B, C hoặc D."
       ],
       [
        "Is there a shorter way? Look at the start and the end points.",
        "Có cách ngắn hơn không? Nhìn điểm đầu và điểm cuối."
       ],
       [
        "Check the sign of q and the value of d.",
        "Kiểm tra dấu của q và giá trị của d."
       ],
       [
        "Hold up your cards now!",
        "Giơ thẻ lên nào!"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ bảng; 1 em trình bày 3 bước bằng tiếng Anh. Học sinh giơ bảng, giải thích. Học sinh trình bày trên bảng; lớp nhận xét. Học sinh nêu hàng sai bằng tiếng Anh. Đại diện đội trả lời và giải thích; GV mở đáp án.",
      "en": "Ss hold up their boards; one student presents the 3 steps in English. Ss hold up boards and explain. Ss present on the board; the class comments. Ss name the wrong rows in English. Team speakers answer and explain; T shows the answer.",
      "noi": [
       [
        "Step one, step two, step three – please explain.",
        "Bước một, hai, ba – em giải thích nhé."
       ],
       [
        "Why is the work zero on a closed path?",
        "Vì sao công trên đường cong kín bằng 0?"
       ],
       [
        "Can you explain your answer in English?",
        "Em giải thích bằng tiếng Anh được không?"
       ],
       [
        "Which rows are wrong? Why?",
        "Hàng nào sai? Vì sao?"
       ],
       [
        "Explain your answer in one sentence.",
        "Giải thích bằng một câu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt quy trình và lỗi thường gặp (dùng chiều dài đường đi thay cho hình chiếu; quên dấu của q). GV chốt; dặn ôn để tiết sau luyện tập tiếp. GV chốt: tính công chỉ cần điểm đầu, điểm cuối; công của lực điện chuyển thành động năng. GV chốt: AI có thể sai; kiểm tra bằng định luật vật lí trước khi dùng kết quả để báo cáo. GV tổng kết điểm, nhắc lỗi hay gặp (quên dấu của electron; dùng chiều dài đường đi).",
      "en": "T concludes with the method and common mistakes (using the path length instead of the projection; forgetting the sign of q). T concludes and asks Ss to review for more practice next period. T concludes: for the work, only the start and end points matter; the work done becomes kinetic energy. T concludes: AI can be wrong; check with physics before using its results in a report. T totals the points and repeats common mistakes (forgetting the electron's sign; using the path length).",
      "noi": [
       [
        "Use the projection, not the path length.",
        "Dùng hình chiếu, không dùng chiều dài đường đi."
       ],
       [
        "Back to the start means zero work.",
        "Trở về điểm đầu thì công bằng không."
       ],
       [
        "The electric field speeds up the charge.",
        "Điện trường làm điện tích tăng tốc."
       ],
       [
        "Always check AI answers before you use them.",
        "Luôn kiểm tra câu trả lời của AI trước khi dùng."
       ],
       [
        "Well done, everyone!",
        "Các em làm tốt lắm!"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (17 phút)",
     "en": "Activity 4. Application and summary (17 min)"
    },
    "slide": [
     22,
     26
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Exchanging products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Xác định thế năng điện của quả cầu tích điện và công dịch chuyển điện tích trong điện trường đều của Trái Đất (Em có thể, SGK tr.78); vận dụng định lí động năng tính tốc độ electron trong súng electron. Ôn từ vựng; hệ thống kiến thức; nhận nhiệm vụ về nhà.",
     "en": "Find the potential energy of a charged sphere and the work done in moving a charge in the Earth's uniform field (You can, p.78); use the work–energy theorem to find the electron's speed in an electron gun. Review the key words; summarise the lesson; receive the homework."
    },
    "noiDung": {
     "vi": "Quả cầu +5 μC ở độ cao 2 m, E = 114 V/m: W = 1,14·10⁻³ J; hạ xuống 0,5 m: A = 8,55·10⁻⁴ J. Electron tăng tốc giữa hai bản cách 1 cm, E = 2·10⁵ V/m: A = 3,2·10⁻¹⁶ J, v ≈ 2,65·10⁷ m/s. Ghép thẻ 10 cặp; Em đã học; phiếu ra lớp; nhiệm vụ nhóm (Padlet/Google Docs) và AI.",
     "en": "A +5 μC sphere 2 m above the ground, E = 114 V/m: W = 1.14 × 10⁻³ J; lowered to 0.5 m: A = 8.55 × 10⁻⁴ J. An electron accelerated between plates 1 cm apart, E = 2 × 10⁵ V/m: A = 3.2 × 10⁻¹⁶ J, v ≈ 2.65 × 10⁷ m/s. A 10-pair matching game; the summary; the exit ticket; the group task (Padlet/Google Docs) and the AI task."
    },
    "sanPham": {
     "vi": "Lời giải thích và kết quả tính. Kết quả ghép thẻ; phiếu ra lớp; kế hoạch nhiệm vụ nhóm.",
     "en": "The explanation and the calculation. The matching results; exit tickets; group task plans."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu hình súng electron, giao tính theo cặp. GV tổ chức ghép thẻ, chiếu tổng kết, phát phiếu ra lớp, giao nhiệm vụ về nhà.",
      "en": "T shows the electron gun and asks pairs to calculate. T runs the matching game, shows the summary, hands out exit tickets and sets the homework.",
      "noi": [
       [
        "Which way does the electron move? Why?",
        "Electron chuyển động về phía nào? Vì sao?"
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh xác định dấu của d, tính A rồi v. Học sinh ghép thẻ, trả lời phiếu ra lớp.",
      "en": "Ss find the sign of d, then A, then v. Ss match the cards and answer the exit ticket.",
      "noi": [
       [
        "Be careful with the signs of q and d.",
        "Cẩn thận dấu của q và d."
       ],
       [
        "Answer the exit ticket on a small piece of paper.",
        "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một cặp trình bày. Học sinh nộp phiếu.",
      "en": "One pair presents. Ss hand in the tickets.",
      "noi": [
       [
        "How fast is the electron?",
        "Electron chạy nhanh cỡ nào?"
       ],
       [
        "Please hand in your tickets.",
        "Các em nộp phiếu nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: thế năng điện giảm, động năng tăng – nguyên tắc của súng electron, máy gia tốc. GV nhận xét tiết học, dặn chuẩn bị Bài 20. Điện thế.",
      "en": "T concludes: the potential energy decreases and the kinetic energy increases – the idea behind electron guns and accelerators. T comments on the lesson and asks Ss to prepare Lesson 20. Electric potential.",
      "noi": [
       [
        "Electric potential energy becomes kinetic energy.",
        "Thế năng điện chuyển thành động năng."
       ],
       [
        "Next time: electric potential. Goodbye, class!",
        "Buổi sau: điện thế. Chào cả lớp!"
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
    "vi": "Chương III. Điện trường",
    "en": "Chapter III. Electric field"
   },
   "tieu": {
    "vi": "Bài 19. Thế năng điện",
    "en": "Lesson 19. Electric potential energy"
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
      "vi": "Thời lượng: 3 tiết · Tuần 23–24 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Weeks 23–24 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 19: Electric potential energy.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 19: Thế năng điện."
    ],
    [
     "We know that a ball on a shelf has potential energy. A charge in an electric field also has energy.",
     "Ta biết quả bóng trên giá có thế năng. Điện tích trong điện trường cũng có năng lượng."
    ],
    [
     "First we calculate the work done by the electric force, then we define electric potential energy.",
     "Trước hết ta tính công của lực điện, rồi định nghĩa thế năng điện."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 76, please.",
     "Các em mở sách trang 76."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "electric potential energy",
     "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
     "thế năng điện"
    ],
    [
     "work done",
     "/wɜːk dʌn/",
     "công (thực hiện)"
    ],
    [
     "uniform electric field",
     "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "điện trường đều"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): So sánh tương tự; hỏi – đáp nhanh — Bài 3 tiết (Phụ lục III: tuần 23–24, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác). Tiết 1: từ vựng, khởi động, I. Công của lực điện, mô phỏng PhET (slide 1–10). Tiết 2: II. Thế năng của điện tích trong điện trường, bài tập ví dụ, trắc nghiệm nhanh (slide 11–15). Tiết 3: luyện tập, năng lực số/AI, trò chơi, vận dụng, củng cố (slide 16–26). Bài 19 trong SGK chỉ có 3 trang (tr.76–78), không có bài tập ví dụ – phần luyện tập lấy từ PPT của thầy và Worksheet 19."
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
       "vi": "**Kiến thức:** Nêu được công của lực điện khi điện tích di chuyển trong điện trường đều không phụ thuộc hình dạng đường đi; trường tĩnh điện là trường thế.",
       "en": "**Knowledge:** State that the work done by the electric force on a charge moving in a uniform field does not depend on the path; the electrostatic field is a conservative field."
      },
      {
       "vi": "**Kiến thức:** Nêu được thế năng điện của điện tích tại một điểm đặc trưng cho khả năng sinh công của điện trường; biểu thức thế năng trong điện trường đều.",
       "en": "**Knowledge:** Explain that the electric potential energy of a charge at a point describes the field's ability to do work; write the formula for a uniform field."
      },
      {
       "vi": "**Năng lực:** Tính được công của lực điện A = qEd và thế năng điện W = qEd; vận dụng A_MN = W_M − W_N và định lí động năng giải bài tập.",
       "en": "**Skills:** Calculate the work done A = qEd and the potential energy W = qEd; use A_MN = W_M − W_N and the work–energy theorem to solve problems."
      },
      {
       "vi": "**Phẩm chất:** Chăm chỉ, trung thực khi tính toán; có trách nhiệm khi dùng kết quả của AI và tài liệu số.",
       "en": "**Attitudes:** Work hard and honestly in calculations; be responsible when using AI results and digital materials."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Công của lực điện · II. Thế năng của điện tích trong điện trường (1. điện trường đều; 2. điện trường bất kì) · Luyện tập",
      "en": "Outline: I. Work done by the electric force · II. Potential energy of a charge in an electric field (1. uniform field; 2. any field) · Practice"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can calculate the work done by the electric force.",
     "Cuối bài, các em tính được công của lực điện."
    ],
    [
     "You will also explain how an electron gun speeds up electrons.",
     "Các em cũng giải thích được súng electron làm electron tăng tốc thế nào."
    ]
   ],
   "hoiGV": [
    [
     "What does “path” mean?",
     "“Path” nghĩa là gì?",
     "The way the charge goes from one point to another (đường đi)."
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
     "path",
     "/pɑːθ/",
     "đường đi"
    ],
    [
     "conservative field",
     "/kənˈsɜːvətɪv fiːld/",
     "trường thế"
    ],
    [
     "projection",
     "/prəˈdʒekʃn/",
     "hình chiếu"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của chương trình (Phụ lục I, chủ đề Điện trường): “Nêu được công của lực điện khi điện tích di chuyển trong điện trường đều không phụ thuộc hình dạng đường đi” và thế năng điện đặc trưng cho khả năng sinh công của điện trường – thầy đối chiếu lại câu chữ trong Phụ lục I. Hai mục lớn I, II theo PowerPoint của thầy."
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá thông tin từ video, mô phỏng sự dịch chuyển của điện tích để rút ra cách xác định thế năng tại một điểm.",
         "en": "Evaluate information from videos and simulations of moving charges to work out how to find the potential energy at a point."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác (Google Docs, Padlet) để nhóm cùng thảo luận, viết báo cáo cách xây dựng công thức thế năng từ công cơ học.",
         "en": "Suggest online tools (Google Docs, Padlet) for the group to discuss and write together how the potential energy formula comes from mechanical work."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu trữ, trình bày dữ liệu về biến thiên năng lượng khi điện tích di chuyển để trình bày lời giải có hệ thống.",
         "en": "Organise, store and present data on energy changes of a moving charge to lay out solutions clearly."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu quy trình xử lí dữ liệu của AI: thu thập vị trí, điện tích → tính qua mô hình W = qEd → đánh giá biến thiên năng lượng.",
         "en": "Understand how an AI processes data: collect positions and charges → calculate with the model W = qEd → judge the energy change."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá tính xác thực của dữ liệu năng lượng từ học liệu số; có trách nhiệm khi dùng kết quả AI trong báo cáo học tập.",
         "en": "Judge whether energy data from digital sources are reliable; be responsible when using AI results in school reports."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: hiểu cách AI tính năng lượng của điện tích từ dữ liệu đầu vào – và luôn kiểm tra lại kết quả bằng kiến thức vật lí trước khi dùng.",
      "en": "AI goal: understand how an AI calculates a charge's energy from input data – and always check the result with physics before using it."
     }
    }
   ],
   "giang": [
    [
     "Today a simulation and an AI table will help us.",
     "Hôm nay một mô phỏng và một bảng của AI sẽ giúp chúng ta."
    ],
    [
     "The AI takes q, E and the positions, then uses a formula to give the energy.",
     "AI nhận q, E và vị trí, rồi dùng công thức để cho ra năng lượng."
    ],
    [
     "But an AI can make mistakes, so we must check it.",
     "Nhưng AI có thể sai, nên ta phải kiểm tra."
    ]
   ],
   "hoiGV": [
    [
     "What are the inputs of the energy model W = qEd?",
     "Đầu vào của mô hình năng lượng W = qEd là gì?",
     "The charge q, the field strength E and the position d (điện tích q, cường độ điện trường E, vị trí d)."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "responsible",
     "/rɪˈspɒnsəbl/",
     "có trách nhiệm"
    ]
   ],
   "meo": "Bảng ghi đúng mã năng lực số và khung 3439 (NLc, NLb) của Phụ lục III, Bài 19. Hoạt động cụ thể: slide 10 (mô phỏng PhET – 1.2.NC1b), slide 12 và 25 (Google Docs/Padlet – 2.4.NC1a), slide 16–18 (trình bày dữ liệu – 1.3.NC1a), slide 19 (quy trình AI – NLc; kiểm tra kết quả AI – NLb)."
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
        "electric potential energy",
        "thế năng điện",
        "A charged particle has electric potential energy when it is placed in an electric field."
       ],
       [
        "reference point",
        "mốc thế năng",
        "The electric potential energy of a charge is measured relative to a chosen reference point."
       ],
       [
        "conservative force",
        "lực thế",
        "The electric force is a conservative force because its work is independent of the path taken."
       ],
       [
        "electric potential",
        "điện thế",
        "Electric potential is the electric potential energy per unit charge at a point."
       ],
       [
        "potential difference",
        "hiệu điện thế",
        "A potential difference causes charges to move through an electric circuit."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Công của lực điện không phụ thuộc hình dạng đường đi, chỉ phụ thuộc vị trí điểm đầu và điểm cuối.”",
       "en": "Useful language: “The work done by the electric force does not depend on the shape of the path, only on the initial and final positions.”"
      },
      {
       "vi": "Mẫu câu: “Công của lực điện bằng độ giảm thế năng điện.”",
       "en": "Useful language: “The work done by the electric force equals the decrease in electric potential energy.”"
      },
      {
       "vi": "Mẫu câu: “Thế năng điện tương tự thế năng trọng trường.”",
       "en": "Useful language: “Electric potential energy is similar to gravitational potential energy.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: electric potential energy, reference point, conservative force.",
     "Nghe và nhắc lại: electric potential energy, reference point, conservative force."
    ],
    [
     "Electric potential and potential difference are for the next lesson, but you meet them today.",
     "Điện thế và hiệu điện thế là của bài sau, nhưng hôm nay các em làm quen trước."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “mốc thế năng”?",
     "Từ nào có nghĩa là “mốc thế năng”?",
     "Reference point."
    ],
    [
     "Why is the electric force a conservative force?",
     "Vì sao lực điện là lực thế?",
     "Its work is independent of the path (công không phụ thuộc đường đi)."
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
     "potential",
     "/pəˈtenʃl/",
     "thế (năng), tiềm năng"
    ],
    [
     "conservative",
     "/kənˈsɜːvətɪv/",
     "bảo toàn (lực thế)"
    ],
    [
     "reference",
     "/ˈrefrəns/",
     "mốc, quy chiếu"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 19 – Electric potential energy): bảng 5 từ lấy đúng của Bộ. Phát phiếu từ vựng đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó (potential /pəˈtenʃl/, conservative /kənˈsɜːvətɪv/); không bắt học thuộc. Hai từ electric potential, potential difference thuộc Bài 20 – chỉ giới thiệu. Cuối bài kiểm tra bằng trò ghép thẻ (slide 23)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Điện tích trong điện trường có thế năng không?",
    "en": "Period 1 · Activity 1. Warm-up: does a charge in an electric field have potential energy?"
   },
   "tieu": {
    "vi": "Thế năng trọng trường, thế năng đàn hồi… và thế năng điện?",
    "en": "Gravitational and elastic potential energy… and electric potential energy?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Thế năng trọng trường:** vật khối lượng m ở độ cao h so với mốc: Wt = mgh. Công của trọng lực không phụ thuộc hình dạng đường đi → trọng lực là lực thế.",
         "en": "**Gravitational potential energy:** an object of mass m at height h above the reference: Wt = mgh. The work done by gravity does not depend on the path → gravity is a conservative force."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Thế năng đàn hồi:** lò xo độ cứng k bị biến dạng Δl: Wt = ½k(Δl)². Vật có thế năng khi chịu tác dụng của lực thế và có khả năng sinh công.",
         "en": "**Elastic potential energy:** a spring of stiffness k stretched by Δl: Wt = ½k(Δl)². An object has potential energy when a conservative force acts on it and it can do work."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Mở đầu (SGK tr.76):** Chúng ta đã biết, có sự tương tự giữa chuyển động của một điện tích q trong điện trường đều với chuyển động của một vật khối lượng m trong trường trọng lực (điện tích q > 0 bay vào điện trường đều theo phương vuông góc với đường sức có quỹ đạo parabol). Vậy điện tích q có tồn tại thế năng tương tự như vật khối lượng m trong trọng trường không?",
      "en": "**Opening question (p.76):** We know that the motion of a charge q in a uniform electric field is similar to the motion of a mass m in a gravitational field (a charge q > 0 entering a uniform field perpendicular to the field lines follows a parabola). So does the charge q have potential energy, like the mass m in a gravitational field?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một điện tích dương được thả tự do giữa hai bản kim loại tích điện trái dấu. Em dự đoán",
       "en": "A positive charge is released between two oppositely charged metal plates. Predict what happens."
      },
      "chon": [
       {
        "vi": "điện tích đứng yên vì không có năng lượng.",
        "en": "The charge stays still because it has no energy."
       },
       {
        "vi": "lực điện làm điện tích chuyển động, sinh công – điện tích có năng lượng phụ thuộc vị trí.",
        "en": "The electric force moves the charge and does work – the charge has energy that depends on its position."
       },
       {
        "vi": "điện tích chuyển động về bản dương.",
        "en": "The charge moves towards the positive plate."
       },
       {
        "vi": "điện tích chuyển động tròn giữa hai bản.",
        "en": "The charge moves in a circle between the plates."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Lực điện F⃗ = qE⃗ đẩy điện tích dương về bản âm và sinh công, giống trọng lực làm vật rơi. Vậy điện tích trong điện trường có “thế năng điện”.",
       "en": "The electric force F⃗ = qE⃗ pushes the positive charge towards the negative plate and does work, just as gravity makes an object fall. So a charge in a field has “electric potential energy”."
      }
     }
    }
   ],
   "giang": [
    [
     "What kinds of potential energy do you know?",
     "Các em đã biết những dạng thế năng nào?"
    ],
    [
     "Gravity and the spring force are conservative forces, so we have gravitational and elastic potential energy.",
     "Trọng lực và lực đàn hồi là lực thế, nên có thế năng trọng trường và thế năng đàn hồi."
    ],
    [
     "Now think: a charge between two plates feels an electric force. Does it have potential energy too?",
     "Giờ hãy nghĩ: điện tích giữa hai bản chịu lực điện. Nó có thế năng không?"
    ]
   ],
   "hoiGV": [
    [
     "Does the work done by gravity depend on the path?",
     "Công của trọng lực có phụ thuộc đường đi không?",
     "No, only on the start and end heights (không, chỉ phụ thuộc độ cao đầu và cuối)."
    ],
    [
     "Why does an object at height h have potential energy?",
     "Vì sao vật ở độ cao h có thế năng?",
     "Gravity can do work on it when it falls (trọng lực có thể sinh công khi vật rơi)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh một phút."
    ],
    [
     "Write down your prediction.",
     "Ghi lại dự đoán của em."
    ]
   ],
   "tu": [
    [
     "gravitational potential energy",
     "/ˌɡrævɪˈteɪʃənl pəˈtenʃl ˈenədʒi/",
     "thế năng trọng trường"
    ],
    [
     "elastic potential energy",
     "/ɪˈlæstɪk pəˈtenʃl ˈenədʒi/",
     "thế năng đàn hồi"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Theo hai slide mở đầu PowerPoint của thầy (“Thế năng trọng trường”, “Thế năng đàn hồi”) và câu hỏi mở đầu SGK tr.76 (hình quỹ đạo parabol của điện tích bay vuông góc đường sức – nối với Bài 18). Ôn nhanh Vật lí 10 (Bài 25, 26): công của trọng lực không phụ thuộc đường đi. Ghi dự đoán lên góc bảng để quay lại ở slide 11–12."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Điện tích trong điện trường có thế năng không?",
    "en": "Period 1 · Activity 1. Warm-up: does a charge in an electric field have potential energy?"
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
        "dap": "ELECTRON",
        "vt": 0,
        "goiY": {
         "vi": "Hạt mang điện tích âm −1,6·10⁻¹⁹ C trong nguyên tử.",
         "en": "The particle with a charge of −1.6 × 10⁻¹⁹ C in an atom."
        }
       },
       {
        "dap": "NEGATIVE",
        "vt": 0,
        "goiY": {
         "vi": "Bản … (âm) của tụ điện thường được chọn làm mốc thế năng điện.",
         "en": "The … plate is often chosen as the reference for electric potential energy."
        }
       },
       {
        "dap": "FIELD",
        "vt": 2,
        "goiY": {
         "vi": "Electric … – điện trường: môi trường quanh điện tích, tác dụng lực điện lên điện tích khác.",
         "en": "Electric … : the region around a charge where another charge feels a force."
        }
       },
       {
        "dap": "REFERENCE",
        "vt": 0,
        "goiY": {
         "vi": "… point – mốc thế năng, nơi thế năng bằng 0.",
         "en": "… point: the place where the potential energy is zero."
        }
       },
       {
        "dap": "GRAVITY",
        "vt": 0,
        "goiY": {
         "vi": "Trọng lực (tiếng Anh) – cũng là một lực thế.",
         "en": "The force that pulls objects towards the Earth – also a conservative force."
        }
       },
       {
        "dap": "TRAJECTORY",
        "vt": 9,
        "goiY": {
         "vi": "Quỹ đạo, đường đi của hạt mang điện (tiếng Anh).",
         "en": "The path followed by a moving particle."
        }
       }
      ],
      "loiKet": {
       "vi": "ENERGY – năng lượng: điện tích trong điện trường có năng lượng, gọi là thế năng điện.",
       "en": "ENERGY – a charge in an electric field has energy, called electric potential energy."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with six rows.",
     "Chơi ô chữ sáu hàng nhé."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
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
    ]
   ],
   "tu": [
    [
     "trajectory",
     "/trəˈdʒektəri/",
     "quỹ đạo"
    ],
    [
     "gravity",
     "/ˈɡrævəti/",
     "trọng lực"
    ],
    [
     "energy",
     "/ˈenədʒi/",
     "năng lượng"
    ]
   ],
   "meo": "Trò chơi khởi động (phần thêm theo kết cấu bài giảng VL10/VL12): ôn điện trường (Bài 17, 18), trọng lực là lực thế và giới thiệu từ reference. Hàng FIELD: chữ thứ 3 (E); hàng TRAJECTORY: chữ cuối (Y) là chữ của từ khoá."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Công của lực điện",
    "en": "Period 1 · Activity 2.1. Work done by the electric force"
   },
   "tieu": {
    "vi": "Công làm di chuyển điện tích trên đoạn MN và trên đường gấp khúc MPN",
    "en": "Work done along the straight path MN and along the broken path MPN"
   },
   "khoi": [
    {
     "hinh": "vl11-bai19/cong-luc-dien.svg",
     "w": 800,
     "h": 400,
     "alt": "Hình 19.1 vẽ lại: điện trường đều hướng từ bản dương xuống bản âm, điện tích dương q đi từ M đến N theo đường thẳng MN (s) và theo đường gấp khúc MPN (s₁, s₂); M' nằm trên đường sức qua M, ngang với N; d = MM'",
     "chu": {
      "vi": "Hình 19.1 (SGK tr.76, vẽ lại): chuyển động của điện tích q > 0 từ M đến N trong điện trường đều, theo MN (đỏ) và MPN (xanh).",
      "en": "Figure 19.1 (p.76, redrawn): a charge q > 0 moving from M to N in a uniform field, along MN (red) and along MPN (green)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Đoạn MN:** A_MN = F·s·cosα = qE·(s·cosα) = qE·MM'.",
       "en": "**Path MN:** A_MN = F s cos α = qE (s cos α) = qE × MM'."
      },
      {
       "vi": "**Đường MPN:** A_MPN = qE·s₁cosα₁ + qE·s₂cosα₂ = qE·(hình chiếu của MP + hình chiếu của PN) = qE·MM'.",
       "en": "**Path MPN:** A_MPN = qE s₁ cos α₁ + qE s₂ cos α₂ = qE (projection of MP + projection of PN) = qE × MM'."
      },
      {
       "vi": "**Kết luận (SGK):** công của lực điện trong dịch chuyển của điện tích q từ M đến N trong điện trường đều bằng qEd, **không phụ thuộc vào hình dạng của đường đi** mà chỉ phụ thuộc vào vị trí điểm đầu M và điểm cuối N.",
       "en": "**Conclusion (textbook):** the work done by the electric force in moving q from M to N in a uniform field equals qEd; it **does not depend on the shape of the path**, only on the initial point M and the final point N."
      }
     ]
    }
   ],
   "giang": [
    [
     "Between the plates the field is uniform, so the force F equals q E everywhere.",
     "Giữa hai bản điện trường đều, nên lực F = qE ở mọi điểm."
    ],
    [
     "Along MN, the work is F times s times cos alpha. And s cos alpha is just M M prime, on the field line through M.",
     "Trên MN, công bằng F·s·cosα. Mà s·cosα chính là MM' trên đường sức đi qua M."
    ],
    [
     "Along M P N we add two parts. Their projections add up to M M prime again.",
     "Trên MPN ta cộng hai phần. Tổng hai hình chiếu lại bằng MM'."
    ],
    [
     "Both paths give the same answer: q E times M M prime.",
     "Cả hai đường cho cùng kết quả: qE·MM'."
    ]
   ],
   "hoiGV": [
    [
     "What is s cos alpha on the figure?",
     "Trên hình, s·cosα là đoạn nào?",
     "The projection MM' of MN on a field line (hình chiếu MM')."
    ],
    [
     "If P were above M, would the work along MP be positive or negative?",
     "Nếu P cao hơn M thì công trên MP dương hay âm?",
     "Negative: the charge would move against the force; the total is still qE × MM' (âm: điện tích đi ngược chiều lực; tổng vẫn là qE·MM')."
    ],
    [
     "Compare the work along MN and along MPN.",
     "So sánh công trên MN và trên MPN.",
     "They are equal (bằng nhau)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. You have five minutes.",
     "Làm nhóm bốn người. Các em có năm phút."
    ],
    [
     "Group three, please show your mini-board.",
     "Mời nhóm ba giơ bảng phụ."
    ]
   ],
   "tu": [
    [
     "straight path",
     "/streɪt pɑːθ/",
     "đường thẳng"
    ],
    [
     "broken path",
     "/ˈbrəʊkən pɑːθ/",
     "đường gấp khúc"
    ],
    [
     "projection",
     "/prəˈdʒekʃn/",
     "hình chiếu"
    ],
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Hợp tác nhóm, lập luận từng bước; so sánh với công của trọng lực — Theo PowerPoint của thầy (slide “I. CÔNG CỦA LỰC ĐIỆN”: công trên đoạn MN, trên đoạn MPN; hình có M, P, N, s, s₁, s₂, d, M', P', P'') và SGK tr.76, Hình 19.1 (vẽ lại theo SGK: M' trên đường sức qua M, ngang với N; d = MM'). P', P'' trong PPT là chân hình chiếu của P – GV có thể vẽ thêm trên bảng. Có thể yêu cầu học sinh tự chọn đường cong bất kì, chia thành nhiều đoạn nhỏ: tổng các hình chiếu vẫn là MM'."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Công của lực điện",
    "en": "Period 1 · Activity 2.1. Work done by the electric force"
   },
   "tieu": {
    "vi": "Biểu thức công của lực điện trong điện trường đều",
    "en": "The formula for the work done in a uniform field"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Công của lực điện làm dịch chuyển điện tích q từ M đến N trong điện trường đều **không phụ thuộc hình dạng đường đi** mà chỉ phụ thuộc vị trí điểm đầu M và điểm cuối N.",
       "en": "The work done by the electric force in moving a charge q from M to N in a uniform field **does not depend on the shape of the path**, only on the initial point M and the final point N."
      },
      {
       "vi": "**A_MN = qEd** (19.1)",
       "en": "**A_MN = qEd** (19.1)"
      },
      {
       "vi": "Với điện trường bất kì, công của lực điện cũng không phụ thuộc hình dạng đường đi – tính chất chung của trường tĩnh điện, trường trọng lực,… Trường tĩnh điện là một **trường thế**; lực điện là **lực thế**.",
       "en": "In any electric field, the work done also does not depend on the path – a property shared by the electrostatic field, the gravitational field, … The electrostatic field is a **conservative field**; the electric force is a **conservative force**."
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
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Đơn vị",
        "en": "Unit"
       }
      ],
      "hang": [
       [
        "A_MN",
        {
         "vi": "công của lực điện từ M đến N",
         "en": "work done by the electric force from M to N"
        },
        {
         "vi": "J (jun)",
         "en": "J (joule)"
        }
       ],
       [
        "q",
        {
         "vi": "điện tích (có dấu)",
         "en": "charge (with its sign)"
        },
        {
         "vi": "C (culông)",
         "en": "C (coulomb)"
        }
       ],
       [
        "E",
        {
         "vi": "cường độ điện trường",
         "en": "electric field strength"
        },
        "V/m"
       ],
       [
        "d",
        {
         "vi": "độ dài đại số của đoạn MM' – hình chiếu của MN trên một đường sức (d > 0 nếu cùng chiều E⃗, d < 0 nếu ngược chiều)",
         "en": "signed length of MM' – the projection of MN on a field line (d > 0 along E⃗, d < 0 against E⃗)"
        },
        {
         "vi": "m (mét)",
         "en": "m (metre)"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Công của lực điện khi điện tích di chuyển từ M đến N trong điện trường đều là A = qEd. Trong đó d là",
       "en": "The work done when a charge moves from M to N in a uniform field is A = qEd. Here d is"
      },
      "chon": [
       {
        "vi": "chiều dài quỹ đạo MN.",
        "en": "the length of the trajectory MN."
       },
       {
        "vi": "chiều dài đường đi của điện tích.",
        "en": "the distance travelled by the charge."
       },
       {
        "vi": "đường kính của quả cầu tích điện.",
        "en": "the diameter of the charged sphere."
       },
       {
        "vi": "hình chiếu của đường đi lên hướng của một đường sức.",
        "en": "the projection of the displacement on the direction of a field line."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "D. d là hình chiếu (có dấu) của độ dịch chuyển MN lên một đường sức – không phải chiều dài đường đi.",
       "en": "D. d is the (signed) projection of MN on a field line – not the length of the path."
      }
     }
    }
   ],
   "giang": [
    [
     "Read it with me: A M N equals q E d.",
     "Đọc cùng thầy/cô: A M N bằng q E d."
    ],
    [
     "Remember: d is not the length of the path. It is the projection on a field line, and it has a sign.",
     "Nhớ: d không phải chiều dài đường đi. Đó là hình chiếu lên đường sức, và có dấu."
    ],
    [
     "If the charge goes round a closed path and comes back, d is zero, so the work is zero.",
     "Nếu điện tích đi theo đường cong kín rồi quay về, d = 0, nên công bằng 0."
    ]
   ],
   "hoiGV": [
    [
     "A charge moves perpendicular to the field lines. What is the work done?",
     "Điện tích di chuyển vuông góc với đường sức. Công bằng bao nhiêu?",
     "Zero, because d = 0 (bằng 0 vì d = 0)."
    ],
    [
     "Why do we call the electrostatic field a conservative field?",
     "Vì sao gọi trường tĩnh điện là trường thế?",
     "The work does not depend on the path, like gravity (công không phụ thuộc đường đi, như trọng lực)."
    ]
   ],
   "lenh": [
    [
     "Copy the formula and the table into your notebook.",
     "Chép công thức và bảng vào vở."
    ]
   ],
   "tu": [
    [
     "conservative force",
     "/kənˈsɜːvətɪv fɔːs/",
     "lực thế"
    ],
    [
     "closed path",
     "/kləʊzd pɑːθ/",
     "đường cong kín"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ]
   ],
   "meo": "Theo SGK tr.76 (biểu thức (19.1), “d là độ dài đại số của đoạn MM', là hình chiếu của đoạn MN trên một đường sức điện”; điện trường bất kì: tính chất chung của trường tĩnh điện, trường trọng lực), PowerPoint của thầy (kết luận, bảng q, E, d; “Lưu ý: Trường tĩnh điện là một trường thế”) và Câu 2 luyện tập của PPT (đáp án D). PPT “làm dịch chuyên của điện tích” – đã sửa “làm dịch chuyển điện tích”. Nhấn mạnh dấu của d và dấu của q: tích qd quyết định dấu của công."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập về công của lực điện",
    "en": "Period 1 · Activity 3.1. Practice: work done by the electric force"
   },
   "tieu": {
    "vi": "Ví dụ: công của lực điện với điện tích dương và với electron",
    "en": "Examples: the work done on a positive charge and on an electron"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1.** Điện tích q = 2·10⁻⁶ C di chuyển 5 cm dọc theo đường sức, cùng chiều đường sức, trong điện trường đều E = 4 000 V/m. Tính công của lực điện.",
         "en": "**Example 1.** A charge q = 2 × 10⁻⁶ C moves 5 cm along a field line, in the field direction, in a uniform field E = 4,000 V/m. Find the work done by the electric force."
        }
       },
       {
        "p": {
         "vi": "**Giải:** d = +0,05 m; A = qEd = 2·10⁻⁶·4 000·0,05 = **4·10⁻⁴ J** (công dương).",
         "en": "**Solution:** d = +0.05 m; A = qEd = 2 × 10⁻⁶ × 4,000 × 0.05 = **4 × 10⁻⁴ J** (positive work)."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Electron di chuyển 1 cm cùng chiều đường sức trong điện trường đều E = 1 000 V/m. Tính công của lực điện.",
         "en": "**Example 2.** An electron moves 1 cm in the field direction in a uniform field E = 1,000 V/m. Find the work done by the electric force."
        }
       },
       {
        "p": {
         "vi": "**Giải:** q = −1,6·10⁻¹⁹ C; d = +0,01 m; A = (−1,6·10⁻¹⁹)·1 000·0,01 = **−1,6·10⁻¹⁸ J** (công âm: lực điện cản electron).",
         "en": "**Solution:** q = −1.6 × 10⁻¹⁹ C; d = +0.01 m; A = (−1.6 × 10⁻¹⁹) × 1,000 × 0.01 = **−1.6 × 10⁻¹⁸ J** (negative work: the force opposes the motion)."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một điện tích q chuyển động dọc theo đường sức (cùng chiều) trong điện trường đều có cường độ E, quãng đường đi được là d. Công của lực điện là",
       "en": "A charge q moves along a field line (in the field direction) in a uniform field E, travelling a distance d. The work done by the electric force is"
      },
      "chon": [
       {
        "vi": "A = −qEd.",
        "en": "A = −qEd."
       },
       {
        "vi": "A = qEd·cosα.",
        "en": "A = qEd cos α."
       },
       {
        "vi": "A = qE/d.",
        "en": "A = qE/d."
       },
       {
        "vi": "A = qEd.",
        "en": "A = qEd."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "D. Đi dọc đường sức, cùng chiều E⃗ thì hình chiếu bằng chính quãng đường d: A = qEd.",
       "en": "D. Moving along a field line in the field direction, the projection equals the distance d: A = qEd."
      }
     }
    }
   ],
   "giang": [
    [
     "Example one: the charge is positive and moves along the field, so the work is positive.",
     "Ví dụ một: điện tích dương đi cùng chiều đường sức nên công dương."
    ],
    [
     "Example two: the electron is negative. The same movement gives negative work.",
     "Ví dụ hai: electron mang điện âm. Cùng chuyển động đó nhưng công âm."
    ],
    [
     "Always put the sign of q into the formula.",
     "Luôn thay cả dấu của q vào công thức."
    ]
   ],
   "hoiGV": [
    [
     "Why is the work negative in Example 2?",
     "Vì sao công ở Ví dụ 2 âm?",
     "The force on the electron is opposite to the field, so it opposes the motion (lực lên electron ngược chiều điện trường, cản chuyển động)."
    ],
    [
     "What happens to the work if the electron moves 1 cm against the field?",
     "Công thay đổi thế nào nếu electron đi 1 cm ngược chiều đường sức?",
     "It becomes +1.6 × 10⁻¹⁸ J (thành +1,6·10⁻¹⁸ J)."
    ]
   ],
   "lenh": [
    [
     "Solve Example 1 on your own, then check with your partner.",
     "Tự giải Ví dụ 1, rồi kiểm tra với bạn."
    ]
   ],
   "tu": [
    [
     "positive work",
     "/ˈpɒzətɪv wɜːk/",
     "công dương"
    ],
    [
     "negative work",
     "/ˈneɡətɪv wɜːk/",
     "công âm"
    ],
    [
     "oppose",
     "/əˈpəʊz/",
     "cản, chống lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D; cá nhân rồi trao đổi cặp — Ví dụ 1, 2 lấy từ trang tóm tắt bai/vl11-b19-the-nang-dien.json (đã tính lại: 4·10⁻⁴ J; −1,6·10⁻¹⁸ J). Câu hỏi nhanh là Câu 1 luyện tập trong PowerPoint của thầy (đáp án D). Phương án B “qEd·cosα” là bẫy: d đã là hình chiếu nên không nhân thêm cosα."
  },
  {
   "them": true,
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ3.1. Luyện tập về công của lực điện",
    "en": "Period 1 · Activity 3.1. Practice: work done by the electric force"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: năng lượng của điện tích chỉ phụ thuộc vị trí",
    "en": "Virtual lab: a charge's energy depends only on its position"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Điện tích và điện trường (PhET Charges and Fields)",
       "en": "Charges and Fields (PhET)"
      },
      "url": "https://phet.colorado.edu/sims/html/charges-and-fields/latest/charges-and-fields_all.html?locale=en",
      "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
      "kiem": "14/12/2026: mở bằng trình duyệt, trang tải được, tiêu đề “Charges and Fields 1.0.69”",
      "ds": [
       {
        "vi": "Kéo một hàng điện tích +1 nC xếp sát nhau ở trên và một hàng −1 nC ở dưới (giống hai bản tụ). Bật “Electric Field”: giữa hai hàng, các mũi tên gần như song song, cùng chiều – điện trường gần đều.",
        "en": "Drag a row of +1 nC charges close together at the top and a row of −1 nC charges at the bottom (like two plates). Turn on “Electric Field”: between the rows the arrows are almost parallel and in the same direction – a nearly uniform field."
       },
       {
        "vi": "Kéo cảm biến điện thế (voltage sensor) tới một điểm M, bấm nút bút chì để vẽ đường đẳng thế qua M. Đưa cảm biến dọc đường này: số chỉ không đổi – điện tích đi dọc đường này thì lực điện không sinh công.",
        "en": "Drag the voltage sensor to a point M and press the pencil button to draw the equipotential line through M. Move the sensor along this line: the reading stays the same – a charge moving along it gets no work from the electric force."
       },
       {
        "vi": "Đưa cảm biến từ điểm M tới điểm N theo hai đường khác nhau: số chỉ tại N luôn như nhau – năng lượng của điện tích chỉ phụ thuộc vị trí (Bài 20 sẽ học: W = qV).",
        "en": "Move the sensor from M to N along two different routes: the reading at N is always the same – the charge's energy depends only on its position (Lesson 20: W = qV)."
       },
       {
        "vi": "Nhận xét: càng gần hàng điện tích dương, số chỉ càng lớn – điện tích dương ở đó có thế năng lớn hơn, giống vật ở cao.",
        "en": "Notice: closer to the positive row the reading is larger – a positive charge there has more potential energy, like an object placed higher up."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Điện tích đi dọc một đường đẳng thế (đường vuông góc với các đường sức trong điện trường đều). Công của lực điện",
       "en": "A charge moves along an equipotential line (a line perpendicular to the field lines in a uniform field). The work done by the electric force"
      },
      "chon": [
       {
        "vi": "dương.",
        "en": "is positive."
       },
       {
        "vi": "âm.",
        "en": "is negative."
       },
       {
        "vi": "bằng 0.",
        "en": "is zero."
       },
       {
        "vi": "tuỳ chiều đi.",
        "en": "depends on the direction."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Đường vuông góc với đường sức có hình chiếu d = 0 nên A = qEd = 0.",
       "en": "A line perpendicular to the field lines has projection d = 0, so A = qEd = 0."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's use a virtual lab. We build two rows of charges like two plates.",
     "Cùng dùng phòng thí nghiệm ảo. Ta xếp hai hàng điện tích giống hai bản."
    ],
    [
     "The sensor reading depends only on where it is, not on the route we take.",
     "Số chỉ cảm biến chỉ phụ thuộc vị trí, không phụ thuộc đường ta đưa tới."
    ],
    [
     "Energy that depends only on position is potential energy.",
     "Năng lượng chỉ phụ thuộc vị trí là thế năng."
    ]
   ],
   "hoiGV": [
    [
     "Is the reading at N the same for both routes?",
     "Số chỉ tại N có như nhau với cả hai đường không?",
     "Yes, the same (có, như nhau)."
    ],
    [
     "Can we trust a simulation completely? How can we check it?",
     "Có tin hoàn toàn vào mô phỏng được không? Kiểm tra bằng cách nào?",
     "Check with the formula A = qEd or a real experiment (kiểm tra bằng công thức hoặc thí nghiệm thật)."
    ]
   ],
   "lenh": [
    [
     "Come to the computer and drag the sensor, please.",
     "Mời em lên máy tính kéo cảm biến."
    ],
    [
     "Read the number aloud.",
     "Đọc to con số."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "equipotential line",
     "/ˌiːkwipəˈtenʃl laɪn/",
     "đường đẳng thế"
    ],
    [
     "route",
     "/ruːt/",
     "lộ trình, đường đi"
    ]
   ],
   "meo": "Năng lực số 1.2.NC1b (Phụ lục III: đánh giá video/tài liệu mô phỏng sự dịch chuyển của điện tích để rút ra cách xác định thế năng). PhET Charges and Fields có cảm biến điện thế (V) và nút vẽ đường đẳng thế; điện thế là nội dung Bài 20 – ở đây chỉ dùng để thấy “năng lượng phụ thuộc vị trí”. Không có mạng: bỏ qua slide này, dùng hình slide 7. Liên kết đã kiểm tra 14/12/2026."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Thế năng của điện tích trong điện trường",
    "en": "Period 2 · Activity 2.2. Potential energy of a charge in an electric field"
   },
   "tieu": {
    "vi": "1. Thế năng của một điện tích trong điện trường đều",
    "en": "1. Potential energy of a charge in a uniform field"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai19/the-nang.svg",
        "w": 800,
        "h": 380,
        "alt": "Bên trái: điện tích dương q tại M cách bản âm khoảng d, mốc thế năng ở bản âm, W_M = qEd. Bên phải: vật khối lượng m ở độ cao h so với mặt đất, Wt = mgh",
        "chu": {
         "vi": "Bên trái: như Hình 19.2 (SGK tr.77) – điện tích dương q tại M trong điện trường đều giữa hai bản. Bên phải: so sánh với thế năng trọng trường Wt = mgh.",
         "en": "Left: as in Figure 19.2 (p.77) – a positive charge q at M in the uniform field between two plates. Right: compared with gravitational potential energy Wt = mgh."
        }
       }
      ],
      [
       {
        "ghiNho": [
         {
          "vi": "Thế năng của điện tích q trong điện trường đều **đặc trưng cho khả năng sinh công** của điện trường khi đặt q tại điểm ta xét (còn gọi là **thế năng điện**).",
          "en": "The potential energy of q in a uniform field **describes the ability of the field to do work** when q is placed at that point (also called **electric potential energy**)."
         },
         {
          "vi": "Số đo thế năng của q tại M bằng **công của lực điện** có thể sinh ra khi q di chuyển từ M tới **điểm mốc**: **W_M = qEd** (19.2), d là khoảng cách từ M đến bản cực âm.",
          "en": "It is measured by the **work the electric force can do** when q moves from M to the **reference point**: **W_M = qEd** (19.2), where d is the distance from M to the negative plate."
         },
         {
          "vi": "Mốc thường chọn ở **bản cực âm**; với điện trường của điện tích hoặc hệ điện tích bất kì, chọn mốc ở **vô cực** vì ở đó điện trường và lực điện bằng không.",
          "en": "The reference is usually the **negative plate**; for the field of any charge or system of charges, it is at **infinity**, where the field and the electric force are zero."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Hoạt động (SGK tr.77, Hình 19.2):** Điện tích dương q đặt tại M trong điện trường đều giữa hai bản phẳng nhiễm điện trái dấu, cường độ E. 1. Chứng minh rằng công mà điện trường có thể sinh ra khi dịch chuyển q từ M tới bản âm là A = qEd. 2. Hãy nhận xét về công A khi ta thay q bằng một điện tích âm.",
      "en": "**Activity (p.77, Figure 19.2):** A positive charge q is at M in the uniform field E between two oppositely charged plates. 1. Show that the work the field can do in moving q from M to the negative plate is A = qEd. 2. Comment on the work A if q is replaced by a negative charge."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Mốc thế năng ở bản âm. Đưa một điện tích dương lại gần bản âm hơn thì thế năng điện của nó",
       "en": "The reference is the negative plate. A positive charge is moved closer to the negative plate. Its electric potential energy"
      },
      "chon": [
       {
        "vi": "tăng.",
        "en": "increases."
       },
       {
        "vi": "giảm.",
        "en": "decreases."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "đổi dấu thành âm.",
        "en": "becomes negative."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "W_M = qEd với q > 0: d giảm thì W_M giảm (giống vật hạ thấp xuống thì thế năng trọng trường giảm). Tại bản âm W = 0, không âm.",
       "en": "W_M = qEd with q > 0: smaller d means smaller W_M (like an object moved lower). At the negative plate W = 0, not negative."
      }
     }
    }
   ],
   "giang": [
    [
     "A ball at height h has potential energy m g h. A positive charge at distance d from the negative plate has potential energy q E d.",
     "Quả bóng ở độ cao h có thế năng mgh. Điện tích dương cách bản âm khoảng d có thế năng qEd."
    ],
    [
     "The negative plate plays the role of the ground: it is our reference point, where the energy is zero.",
     "Bản âm đóng vai trò mặt đất: đó là mốc thế năng, nơi năng lượng bằng 0."
    ],
    [
     "The potential energy equals the work the field can do when the charge moves from M to the reference.",
     "Thế năng bằng công mà điện trường có thể sinh ra khi điện tích đi từ M tới mốc."
    ]
   ],
   "hoiGV": [
    [
     "Activity 1: why is the work from M to the negative plate equal to q E d?",
     "Hoạt động câu 1: vì sao công từ M tới bản âm bằng qEd?",
     "The force F = qE is constant and points along the motion over the distance d, so A = Fd = qEd (lực F = qE không đổi, cùng chiều dịch chuyển trên quãng d)."
    ],
    [
     "Activity 2: what if q is negative?",
     "Hoạt động câu 2: nếu q âm thì sao?",
     "The force is towards the positive plate, so A = qEd < 0: the field cannot move it to the negative plate by itself; W_M is negative (lực hướng về bản dương, A < 0: điện trường không tự đưa điện tích tới bản âm; W_M âm)."
    ],
    [
     "Which quantity in W = qEd plays the role of the height h?",
     "Đại lượng nào trong W = qEd đóng vai trò độ cao h?",
     "The distance d to the negative plate (khoảng cách d tới bản âm)."
    ],
    [
     "Which quantity plays the role of the weight mg?",
     "Đại lượng nào đóng vai trò trọng lượng mg?",
     "The electric force qE (lực điện qE)."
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
     "reference point",
     "/ˈrefrəns pɔɪnt/",
     "mốc thế năng"
    ],
    [
     "negative plate",
     "/ˈneɡətɪv pleɪt/",
     "bản âm"
    ],
    [
     "infinity",
     "/ɪnˈfɪnəti/",
     "vô cực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): So sánh tương tự với thế năng trọng trường; trao đổi cặp — Theo SGK tr.76–77 (mục II.1, hoạt động Hình 19.2 câu 1–2, W_M = qEd (19.2), lí do chọn mốc ở vô cực) và PowerPoint của thầy (slide “II. 1. Thế năng của điện tích trong điện trường đều”). Hình bên trái tương ứng Hình 19.2; nửa phải so sánh với trọng trường do bài giảng thêm (ôn khởi động slide 5). Câu 2 của hoạt động chuẩn bị cho ý “thế năng điện có thể âm” (slide 12, 13)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Thế năng của điện tích trong điện trường",
    "en": "Period 2 · Activity 2.2. Potential energy of a charge in an electric field"
   },
   "tieu": {
    "vi": "Công của lực điện bằng độ giảm thế năng điện",
    "en": "Work done equals the decrease in potential energy"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**A_MN = W_M − W_N**: công của lực điện bằng độ giảm thế năng điện của điện tích.",
       "en": "**A_MN = W_M − W_N**: the work done by the electric force equals the decrease in the charge's electric potential energy."
      },
      {
       "vi": "Lực điện sinh công dương (A > 0) → thế năng điện **giảm**; sinh công âm (A < 0) → thế năng điện **tăng**.",
       "en": "Positive work (A > 0) → the potential energy **decreases**; negative work (A < 0) → it **increases**."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Trường trọng lực",
        "en": "Gravitational field"
       },
       {
        "vi": "Điện trường đều",
        "en": "Uniform electric field"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lực",
         "en": "Force"
        },
        "P = mg",
        "F = qE"
       ],
       [
        {
         "vi": "Công",
         "en": "Work"
        },
        "A = mgh",
        "A = qEd"
       ],
       [
        {
         "vi": "Mốc thế năng",
         "en": "Reference"
        },
        {
         "vi": "mặt đất",
         "en": "the ground"
        },
        {
         "vi": "bản âm (hoặc vô cực)",
         "en": "the negative plate (or infinity)"
        }
       ],
       [
        {
         "vi": "Thế năng",
         "en": "Potential energy"
        },
        "Wt = mgh",
        "W_M = qEd"
       ],
       [
        {
         "vi": "Dấu",
         "en": "Sign"
        },
        {
         "vi": "m > 0 nên Wt ≥ 0 (trên mốc)",
         "en": "m > 0, so Wt ≥ 0 (above the reference)"
        },
        {
         "vi": "q có thể âm nên W có thể âm",
         "en": "q can be negative, so W can be negative"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi điện tích dịch chuyển, lực điện sinh công dương. Thế năng điện của điện tích",
       "en": "As a charge moves, the electric force does positive work. The charge's electric potential energy"
      },
      "chon": [
       {
        "vi": "tăng.",
        "en": "increases."
       },
       {
        "vi": "giảm.",
        "en": "decreases."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "bằng 0.",
        "en": "becomes zero."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "A_MN = W_M − W_N > 0 nên W_N < W_M: thế năng giảm (giống vật rơi, trọng lực sinh công dương, thế năng giảm).",
       "en": "A_MN = W_M − W_N > 0, so W_N < W_M: the potential energy decreases (like a falling object)."
      }
     }
    }
   ],
   "giang": [
    [
     "When the field does positive work, the potential energy goes down – just like a falling ball.",
     "Khi điện trường sinh công dương, thế năng giảm – giống quả bóng rơi."
    ],
    [
     "There is one big difference: q can be negative, so the potential energy can be negative too.",
     "Có một khác biệt lớn: q có thể âm nên thế năng cũng có thể âm."
    ],
    [
     "Complete the table with your group on your shared document.",
     "Hoàn thành bảng cùng nhóm trên tài liệu chung."
    ]
   ],
   "hoiGV": [
    [
     "An electron moves towards the positive plate. Is the work positive or negative? What happens to its potential energy?",
     "Electron đi về phía bản dương. Công dương hay âm? Thế năng thay đổi thế nào?",
     "Positive work; its potential energy decreases (công dương; thế năng giảm)."
    ],
    [
     "What is the same and what is different between the two fields?",
     "Hai trường giống và khác nhau ở điểm nào?",
     "Same: conservative force, A = decrease in W; different: q can be negative (giống: lực thế, công bằng độ giảm thế năng; khác: q có thể âm)."
    ]
   ],
   "lenh": [
    [
     "Open the group Google Doc and fill in the table.",
     "Mở Google Docs của nhóm và điền bảng."
    ],
    [
     "You have four minutes.",
     "Các em có bốn phút."
    ]
   ],
   "tu": [
    [
     "decrease",
     "/dɪˈkriːs/",
     "giảm, độ giảm"
    ],
    [
     "increase",
     "/ɪnˈkriːs/",
     "tăng"
    ],
    [
     "similar to",
     "/ˈsɪmələ(r) tə/",
     "tương tự"
    ]
   ],
   "meo": "Liên hệ A_MN = W_M − W_N theo trang tóm tắt và tài liệu tập huấn (Summary). Năng lực số 2.4.NC1a: nhóm cùng điền bảng so sánh trên Google Docs/Padlet (“cách xây dựng công thức thế năng từ công cơ học”); không có mạng thì dùng bảng phụ. Lưu ý học sinh: electron (q < 0) thì “bản âm làm mốc” cho thế năng âm ở giữa hai bản."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ2.2. Thế năng của điện tích trong điện trường",
    "en": "Period 2 · Activity 2.2. Potential energy of a charge in an electric field"
   },
   "tieu": {
    "vi": "2. Thế năng của một điện tích trong điện trường bất kì",
    "en": "2. Potential energy of a charge in any electric field"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Thế năng của một điện tích q trong điện trường **đặc trưng cho khả năng sinh công của điện trường** khi đặt điện tích q tại điểm đang xét.",
       "en": "The potential energy of a charge q in an electric field **describes the ability of the field to do work** when q is placed at that point."
      },
      {
       "vi": "Chọn mốc thế năng tại vô cực: số đo thế năng của q tại M bằng công của lực điện trong dịch chuyển của q từ M tới vô cực: **W_M = A_M∞** (19.3).",
       "en": "With the reference at infinity, the potential energy of q at M equals the work done by the electric force in moving q from M to infinity: **W_M = A_M∞** (19.3)."
      },
      {
       "vi": "Độ lớn lực điện tỉ lệ thuận với q nên thế năng cũng tỉ lệ với q: **W_M = V_M·q** (19.4). Hệ số tỉ lệ V_M = V không phụ thuộc q mà chỉ phụ thuộc điện trường và vị trí điểm M.",
       "en": "The electric force is proportional to q, so the potential energy is too: **W_M = V_M q** (19.4). The factor V_M = V does not depend on q, only on the field and the position of M."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.78):** 1. Chứng tỏ rằng công của lực điện trong sự dịch chuyển của q từ M đến N bằng độ giảm thế năng của q trong điện trường; mở rộng cho trường hợp M ở xa vô cùng. 2. Trong điện trường bất kì, khi chọn mốc ở xa vô cùng, có trường hợp số đo thế năng có giá trị âm không? Vẽ hình minh hoạ. — V_M chính là **điện thế** tại M (Bài 20).",
      "en": "**Questions (p.78):** 1. Show that the work done by the electric force in moving q from M to N equals the decrease in the potential energy of q; extend this to the case where M is at infinity. 2. In any field, with the reference at infinity, can the potential energy be negative? Draw a figure. — V_M is the **electric potential** at M (Lesson 20)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đặt lần lượt điện tích q và 2q tại cùng một điểm M trong điện trường. Thế năng điện của 2q so với của q",
       "en": "Charges q and then 2q are placed at the same point M in a field. Compared with q, the potential energy of 2q is"
      },
      "chon": [
       {
        "vi": "bằng nhau.",
        "en": "the same."
       },
       {
        "vi": "lớn gấp 2 lần.",
        "en": "twice as large."
       },
       {
        "vi": "lớn gấp 4 lần.",
        "en": "four times as large."
       },
       {
        "vi": "nhỏ hơn 2 lần.",
        "en": "half as large."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "W_M = V_M·q, V_M không đổi tại cùng điểm M nên W tỉ lệ với q: gấp 2 lần.",
       "en": "W_M = V_M q and V_M is fixed at M, so W is proportional to q: twice as large."
      }
     }
    }
   ],
   "giang": [
    [
     "In a field that is not uniform, we cannot use q E d, because E changes from point to point.",
     "Trong điện trường không đều, không dùng được qEd vì E thay đổi theo từng điểm."
    ],
    [
     "So we define the potential energy at M as the work done from M to infinity.",
     "Vì vậy ta định nghĩa thế năng tại M là công từ M ra vô cực."
    ],
    [
     "This energy is proportional to q. The factor V depends only on the field and the point M.",
     "Năng lượng này tỉ lệ với q. Hệ số V chỉ phụ thuộc điện trường và điểm M."
    ]
   ],
   "hoiGV": [
    [
     "Why can't we use W = qEd near a point charge?",
     "Vì sao không dùng W = qEd gần một điện tích điểm?",
     "The field is not uniform – E changes with distance (điện trường không đều, E thay đổi theo khoảng cách)."
    ],
    [
     "Does V_M depend on the charge q we place at M?",
     "V_M có phụ thuộc điện tích q đặt tại M không?",
     "No (không)."
    ],
    [
     "Question 1 (p.78): why is A_MN = W_M − W_N?",
     "Câu hỏi 1 (tr.78): vì sao A_MN = W_M − W_N?",
     "Going M → N → infinity gives the same work as M → infinity: A_M∞ = A_MN + A_N∞, so A_MN = W_M − W_N. If M is at infinity: A_∞N = 0 − W_N = −W_N (đi M → N → ∞ cùng công với M → ∞)."
    ],
    [
     "Question 2 (p.78): can the potential energy be negative?",
     "Câu hỏi 2 (tr.78): thế năng có thể âm không?",
     "Yes: a positive q near a negative charge Q is attracted; moving q to infinity, the electric force does negative work, so W_M = A_M∞ < 0 (có: q dương gần Q âm bị hút, đưa q ra vô cực lực điện sinh công âm)."
    ]
   ],
   "lenh": [
    [
     "Underline the words “ability to do work”.",
     "Gạch chân cụm từ “khả năng sinh công”."
    ]
   ],
   "tu": [
    [
     "ability",
     "/əˈbɪləti/",
     "khả năng"
    ],
    [
     "proportional to",
     "/prəˈpɔːʃənl tə/",
     "tỉ lệ thuận với"
    ],
    [
     "electric potential",
     "/ɪˈlektrɪk pəˈtenʃl/",
     "điện thế"
    ]
   ],
   "meo": "Theo SGK tr.77–78 (mục II.2: W_M = A_M∞ (19.3), W_M = V_M·q (19.4), V_M = V; câu hỏi “?” tr.78 câu 1–2) và PowerPoint của thầy (slide “2. Thế năng của điện tích trong điện trường bất kỳ”; PPT đánh số chung (19.3) – bài giảng theo SGK tách (19.3), (19.4)). Đã đổi “bất kỳ” → “bất kì” theo SGK. Câu 2: GV vẽ điện tích Q âm cố định, q dương ở M gần Q, mũi tên lực điện hướng về Q, đường đi từ M ra xa – công âm."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "Bài tập ví dụ: điện tích giữa hai bản kim loại song song",
    "en": "Worked example: a charge between two parallel plates"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai bản kim loại phẳng song song cách nhau 5,0 cm, nối với nguồn điện 600 V. Một điện tích dương q = 2,0·10⁻⁸ C di chuyển 3,0 cm theo chiều đường sức giữa hai bản. a) Tính cường độ điện trường. b) Tính công của lực điện. c) Thế năng điện của điện tích tăng hay giảm, bao nhiêu?",
      "en": "Two parallel metal plates are 5.0 cm apart and connected to a 600 V supply. A positive charge q = 2.0 × 10⁻⁸ C moves 3.0 cm in the direction of the field between the plates. a) Find the field strength. b) Find the work done by the electric force. c) Does the potential energy increase or decrease, and by how much?"
     }
    },
    {
     "ds": [
      {
       "vi": "**Bước 1:** E = U/d = 600/0,050 = **1,2·10⁴ V/m**.",
       "en": "**Step 1:** E = U/d = 600/0.050 = **1.2 × 10⁴ V/m**."
      },
      {
       "vi": "**Bước 2:** đi cùng chiều đường sức nên d = +0,030 m; A = qEd = 2,0·10⁻⁸·1,2·10⁴·0,030 = **7,2·10⁻⁶ J**.",
       "en": "**Step 2:** it moves along the field, so d = +0.030 m; A = qEd = 2.0 × 10⁻⁸ × 1.2 × 10⁴ × 0.030 = **7.2 × 10⁻⁶ J**."
      },
      {
       "vi": "**Bước 3:** A > 0 nên thế năng điện **giảm** đúng bằng 7,2·10⁻⁶ J (A_MN = W_M − W_N).",
       "en": "**Step 3:** A > 0, so the potential energy **decreases** by exactly 7.2 × 10⁻⁶ J (A_MN = W_M − W_N)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cũng điện tích đó đi tiếp từ vị trí mới tới bản âm (còn 2,0 cm). Công của lực điện trên đoạn này là",
       "en": "The same charge then moves on from its new position to the negative plate (2.0 cm more). The work done on this part is"
      },
      "chon": [
       {
        "vi": "4,8·10⁻⁶ J",
        "en": "4.8 × 10⁻⁶ J"
       },
       {
        "vi": "7,2·10⁻⁶ J",
        "en": "7.2 × 10⁻⁶ J"
       },
       {
        "vi": "1,2·10⁻⁵ J",
        "en": "1.2 × 10⁻⁵ J"
       },
       {
        "vi": "2,4·10⁻⁶ J",
        "en": "2.4 × 10⁻⁶ J"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A = 2,0·10⁻⁸·1,2·10⁴·0,020 = 4,8·10⁻⁶ J. Cả quãng 5,0 cm: 7,2·10⁻⁶ + 4,8·10⁻⁶ = 1,2·10⁻⁵ J = thế năng ban đầu tại bản dương (mốc bản âm).",
       "en": "A = 2.0 × 10⁻⁸ × 1.2 × 10⁴ × 0.020 = 4.8 × 10⁻⁶ J. For the whole 5.0 cm: 7.2 × 10⁻⁶ + 4.8 × 10⁻⁶ = 1.2 × 10⁻⁵ J = the potential energy at the positive plate (reference: negative plate)."
      }
     }
    }
   ],
   "giang": [
    [
     "First find E from U and d. Change centimetres into metres.",
     "Trước hết tính E từ U và d. Đổi xentimét ra mét."
    ],
    [
     "Then use A equals q E d with d equal to plus zero point zero three metres.",
     "Rồi dùng A = qEd với d = +0,03 m."
    ],
    [
     "The work is positive, so the potential energy decreases by the same amount.",
     "Công dương nên thế năng giảm đúng bằng lượng đó."
    ]
   ],
   "hoiGV": [
    [
     "What is the potential energy of the charge at the positive plate?",
     "Thế năng của điện tích tại bản dương là bao nhiêu?",
     "W = qEd = 2.0 × 10⁻⁸ × 1.2 × 10⁴ × 0.050 = 1.2 × 10⁻⁵ J."
    ],
    [
     "Why do we use d = 3.0 cm and not 5.0 cm in part b?",
     "Vì sao ở ý b dùng d = 3,0 cm mà không dùng 5,0 cm?",
     "3.0 cm is the displacement of the charge; 5.0 cm is the plate separation (3,0 cm là độ dịch chuyển; 5,0 cm là khoảng cách hai bản)."
    ]
   ],
   "lenh": [
    [
     "Solve it on your mini-board. Hold it up when you finish.",
     "Giải trên bảng con. Làm xong giơ lên."
    ],
    [
     "Present the three steps in English, please.",
     "Em trình bày ba bước bằng tiếng Anh nhé."
    ]
   ],
   "tu": [
    [
     "parallel plates",
     "/ˈpærəlel pleɪts/",
     "hai bản song song"
    ],
    [
     "power supply",
     "/ˈpaʊə səplaɪ/",
     "nguồn điện"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "độ dịch chuyển"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Thẻ A, B, C, D — Theo worked example của Worksheet 19 (tài liệu tập huấn Bộ GD&ĐT, Tập 2 – Lớp 11): 5,0 cm, 600 V, 3,0 cm; tài liệu mất giá trị điện tích → bài giảng chọn q = 2,0·10⁻⁸ C. Đã tính: E = 1,2·10⁴ V/m; A = 7,2·10⁻⁶ J; đoạn còn lại 4,8·10⁻⁶ J; W tại bản dương 1,2·10⁻⁵ J. Lỗi hay gặp: nhầm d (khoảng cách hai bản) trong E = U/d với d (hình chiếu độ dịch chuyển) trong A = qEd – nên viết d₁, d₂ khác nhau trên bảng."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhanh",
    "en": "Practice: quick quiz"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Một điện tích chuyển động trong điện trường theo một đường cong kín. Gọi công của lực điện trong chuyển động đó là A thì",
       "en": "A charge moves in an electric field along a closed path. If A is the work done by the electric force, then"
      },
      "chon": [
       {
        "vi": "A > 0 nếu q > 0.",
        "en": "A > 0 if q > 0."
       },
       {
        "vi": "A > 0 nếu q < 0.",
        "en": "A > 0 if q < 0."
       },
       {
        "vi": "A < 0 nếu q < 0.",
        "en": "A < 0 if q < 0."
       },
       {
        "vi": "A = 0.",
        "en": "A = 0."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "D. Điểm đầu trùng điểm cuối nên hình chiếu d = 0 (W_M − W_M = 0): A = 0 với mọi q.",
       "en": "D. The start and end points are the same, so d = 0 (W_M − W_M = 0): A = 0 for any q."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một electron di chuyển 2 cm ngược chiều đường sức trong điện trường đều E = 1 000 V/m. Công của lực điện là",
       "en": "An electron moves 2 cm against the field lines in a uniform field E = 1,000 V/m. The work done by the electric force is"
      },
      "chon": [
       {
        "vi": "−3,2·10⁻¹⁸ J",
        "en": "−3.2 × 10⁻¹⁸ J"
       },
       {
        "vi": "+3,2·10⁻¹⁸ J",
        "en": "+3.2 × 10⁻¹⁸ J"
       },
       {
        "vi": "−1,6·10⁻¹⁸ J",
        "en": "−1.6 × 10⁻¹⁸ J"
       },
       {
        "vi": "+1,6·10⁻¹⁸ J",
        "en": "+1.6 × 10⁻¹⁸ J"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "q = −1,6·10⁻¹⁹ C, d = −0,02 m: A = (−1,6·10⁻¹⁹)·1 000·(−0,02) = +3,2·10⁻¹⁸ J. Lực điện lên electron ngược chiều E⃗, cùng chiều chuyển động nên công dương.",
       "en": "q = −1.6 × 10⁻¹⁹ C, d = −0.02 m: A = (−1.6 × 10⁻¹⁹) × 1,000 × (−0.02) = +3.2 × 10⁻¹⁸ J. The force on the electron is opposite to E⃗, in the direction of motion, so the work is positive."
      }
     }
    }
   ],
   "giang": [
    [
     "Question one: the charge comes back to where it started. What is the work done?",
     "Câu một: điện tích quay về chỗ cũ. Công bằng bao nhiêu?"
    ],
    [
     "Question two: be careful – two negative signs, the electron and the direction.",
     "Câu hai: cẩn thận – có hai dấu âm, của electron và của chiều đi."
    ]
   ],
   "hoiGV": [
    [
     "Why is the work zero on a closed path?",
     "Vì sao công trên đường cong kín bằng 0?",
     "The electric force is a conservative force; the start and end points are the same (lực điện là lực thế; điểm đầu trùng điểm cuối)."
    ],
    [
     "In Question 2, does the electron's potential energy increase or decrease?",
     "Ở Câu 2, thế năng của electron tăng hay giảm?",
     "It decreases, because the work is positive (giảm, vì công dương)."
    ]
   ],
   "lenh": [
    [
     "You have one minute for each question.",
     "Mỗi câu các em có một phút."
    ],
    [
     "Hold up your mini-boards.",
     "Giơ bảng con lên."
    ]
   ],
   "tu": [
    [
     "closed path",
     "/kləʊzd pɑːθ/",
     "đường cong kín"
    ],
    [
     "against the field",
     "/əˈɡenst ðə fiːld/",
     "ngược chiều điện trường"
    ]
   ],
   "meo": "Câu 1 là Câu 3 luyện tập trong PowerPoint của thầy (đáp án D). Câu 2 thêm để luyện dấu (đã tính: +3,2·10⁻¹⁸ J). Nếu dư thời gian, cho học sinh giải thích câu 2 bằng tiếng Anh: “Two negative signs give a positive work.”"
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "Luyện tập: tính công và thế năng",
    "en": "Practice: calculating work and potential energy"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Trong một điện trường đều có cường độ 1 000 V/m, một điện tích điểm q = 4·10⁻⁶ C di chuyển trên một đường sức, theo chiều điện trường từ M đến N. Biết MN = 10 cm. Công của lực điện tác dụng lên q là",
       "en": "In a uniform field of 1,000 V/m, a point charge q = 4 × 10⁻⁶ C moves along a field line, in the field direction, from M to N. MN = 10 cm. The work done by the electric force on q is"
      },
      "chon": [
       {
        "vi": "4·10⁻⁴ J.",
        "en": "4 × 10⁻⁴ J."
       },
       {
        "vi": "5·10⁻⁵ J.",
        "en": "5 × 10⁻⁵ J."
       },
       {
        "vi": "2·10⁻⁶ J.",
        "en": "2 × 10⁻⁶ J."
       },
       {
        "vi": "3·10⁻⁴ J.",
        "en": "3 × 10⁻⁴ J."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A = qEd = 4·10⁻⁶·1 000·0,10 = 4·10⁻⁴ J.",
       "en": "A = qEd = 4 × 10⁻⁶ × 1,000 × 0.10 = 4 × 10⁻⁴ J."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi điện tích q di chuyển trong điện trường từ điểm A đến điểm B thì lực điện sinh công 2,5 J. Nếu thế năng của q tại A là 4 J thì thế năng của nó tại B là",
       "en": "When a charge q moves in a field from A to B, the electric force does 2.5 J of work. If the potential energy of q at A is 4 J, its potential energy at B is"
      },
      "chon": [
       {
        "vi": "−2,5 J.",
        "en": "−2.5 J."
       },
       {
        "vi": "−1,5 J.",
        "en": "−1.5 J."
       },
       {
        "vi": "1,5 J.",
        "en": "1.5 J."
       },
       {
        "vi": "0 J.",
        "en": "0 J."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "A_AB = W_A − W_B ⇒ W_B = W_A − A_AB = 4 − 2,5 = 1,5 J.",
       "en": "A_AB = W_A − W_B ⇒ W_B = W_A − A_AB = 4 − 2.5 = 1.5 J."
      }
     }
    }
   ],
   "giang": [
    [
     "Question four: write the data, change centimetres into metres, then use A equals q E d.",
     "Câu bốn: ghi dữ kiện, đổi xentimét ra mét, rồi dùng A = qEd."
    ],
    [
     "Question five: the work done equals the decrease in potential energy.",
     "Câu năm: công bằng độ giảm thế năng."
    ]
   ],
   "hoiGV": [
    [
     "How much does the potential energy decrease in Question 5?",
     "Ở Câu 5, thế năng giảm bao nhiêu?",
     "By 2.5 J – equal to the work done (giảm 2,5 J – bằng công)."
    ],
    [
     "Lay out your solution as: data – formula – result. Why is this useful?",
     "Trình bày lời giải theo: dữ kiện – công thức – kết quả. Vì sao cách này có ích?",
     "It is clear and easy to check and to store (rõ ràng, dễ kiểm tra, dễ lưu trữ)."
    ]
   ],
   "lenh": [
    [
     "Work on your own for three minutes.",
     "Làm cá nhân trong ba phút."
    ],
    [
     "Swap notebooks and check your partner's answer.",
     "Đổi vở và kiểm tra bài của bạn."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "dữ kiện, dữ liệu"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "result",
     "/rɪˈzʌlt/",
     "kết quả"
    ]
   ],
   "meo": "Câu 4, Câu 5 luyện tập trong PowerPoint của thầy (đáp án A, C – đã tính lại: 4·10⁻⁴ J; 1,5 J). Năng lực số 1.3.NC1a: yêu cầu học sinh trình bày theo khung “dữ kiện – công thức – kết quả” (có thể lập bảng tính q, E, d, A, W trên máy tính để lưu trữ các bài)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "Công của lực điện chuyển thành động năng",
    "en": "The work done becomes kinetic energy"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai bản kim loại phẳng song song mang điện tích trái dấu, cách nhau 2 cm, cường độ điện trường giữa hai bản là 3·10³ V/m. Một hạt mang điện q = 1,5·10⁻² C di chuyển từ bản dương sang bản âm với vận tốc ban đầu bằng 0, khối lượng của hạt là 4,5·10⁻⁶ g. Bỏ qua tác dụng của trọng lực. Vận tốc của hạt khi đập vào bản âm là bao nhiêu?",
      "en": "Two parallel metal plates with opposite charges are 2 cm apart; the field between them is 3 × 10³ V/m. A particle with q = 1.5 × 10⁻² C moves from the positive plate to the negative plate, starting from rest; its mass is 4.5 × 10⁻⁶ g. Ignore gravity. What is its speed when it hits the negative plate?"
     }
    },
    {
     "ds": [
      {
       "vi": "Công của lực điện: A = qEd = 1,5·10⁻²·3·10³·0,02 = 0,9 J.",
       "en": "Work done: A = qEd = 1.5 × 10⁻² × 3 × 10³ × 0.02 = 0.9 J."
      },
      {
       "vi": "Định lí động năng: ½mv² − 0 = A, với m = 4,5·10⁻⁹ kg.",
       "en": "Work–energy theorem: ½mv² − 0 = A, with m = 4.5 × 10⁻⁹ kg."
      },
      {
       "vi": "v = √(2A/m) = √(2·0,9/4,5·10⁻⁹) = √(4·10⁸) = **2·10⁴ m/s**.",
       "en": "v = √(2A/m) = √(2 × 0.9/4.5 × 10⁻⁹) = √(4 × 10⁸) = **2 × 10⁴ m/s**."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đáp án đúng là",
       "en": "The correct answer is"
      },
      "chon": [
       {
        "vi": "6·10⁴ m/s",
        "en": "6 × 10⁴ m/s"
       },
       {
        "vi": "4·10⁴ m/s",
        "en": "4 × 10⁴ m/s"
       },
       {
        "vi": "2·10⁴ m/s",
        "en": "2 × 10⁴ m/s"
       },
       {
        "vi": "10⁵ m/s",
        "en": "10⁵ m/s"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "C. Thế năng điện giảm 0,9 J, động năng tăng 0,9 J: v = 2·10⁴ m/s. Lưu ý đổi 4,5·10⁻⁶ g = 4,5·10⁻⁹ kg.",
       "en": "C. The potential energy decreases by 0.9 J and the kinetic energy increases by 0.9 J: v = 2 × 10⁴ m/s. Remember 4.5 × 10⁻⁶ g = 4.5 × 10⁻⁹ kg."
      }
     }
    }
   ],
   "giang": [
    [
     "The electric force does work on the particle, and the particle speeds up.",
     "Lực điện sinh công lên hạt, và hạt tăng tốc."
    ],
    [
     "The work done equals the change in kinetic energy.",
     "Công bằng độ biến thiên động năng."
    ],
    [
     "Don't forget to change grams into kilograms.",
     "Đừng quên đổi gam ra kilôgam."
    ]
   ],
   "hoiGV": [
    [
     "Where does the kinetic energy come from?",
     "Động năng ở đâu ra?",
     "From the electric potential energy, which decreases (từ thế năng điện bị giảm)."
    ],
    [
     "What is the most common mistake here?",
     "Lỗi hay gặp nhất ở bài này là gì?",
     "Forgetting to change grams into kilograms (quên đổi gam ra kilôgam)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. You have four minutes.",
     "Làm theo cặp. Các em có bốn phút."
    ]
   ],
   "tu": [
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ],
    [
     "work–energy theorem",
     "/wɜːk ˈenədʒi ˈθɪərəm/",
     "định lí động năng"
    ],
    [
     "at rest",
     "/æt rest/",
     "đứng yên"
    ]
   ],
   "meo": "Câu 7 luyện tập trong PowerPoint của thầy (đáp án C, đã tính lại: A = 0,9 J; v = 2·10⁴ m/s). Số liệu (q = 1,5·10⁻² C, m = 4,5·10⁻⁶ g) là số “đẹp” để tính, không phải hạt thật – có thể nói với học sinh. Bài này nối sang vận dụng súng electron (slide 22)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "Công trên đường gấp khúc A → B → C",
    "en": "Work done along the broken path A → B → C"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai19/tam-giac.svg",
        "w": 800,
        "h": 380,
        "alt": "Tam giác đều ABC cạnh 10 cm trong điện trường đều có đường sức song song với AC, chiều từ A đến C; điện tích đi A → B → C; H là chân đường cao từ B",
        "chu": {
         "vi": "Tam giác đều ABC, a = 10 cm; E⃗ song song AC, chiều từ A đến C.",
         "en": "Equilateral triangle ABC, a = 10 cm; E⃗ is parallel to AC, from A to C."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Một điện tích q = 200 nC di chuyển trong điện trường đều E = 5 000 V/m theo quỹ đạo A → B → C. Tính công của lực điện.",
         "en": "A charge q = 200 nC moves in a uniform field E = 5,000 V/m along the path A → B → C. Find the work done by the electric force."
        }
       },
       {
        "ds": [
         {
          "vi": "**Cách 1:** A_AB = qE·AH = qE·(a/2); A_BC = qE·HC = qE·(a/2).",
          "en": "**Method 1:** A_AB = qE × AH = qE (a/2); A_BC = qE × HC = qE (a/2)."
         },
         {
          "vi": "**Cách 2:** công không phụ thuộc đường đi: A_ABC = A_AC = qEa.",
          "en": "**Method 2:** the work does not depend on the path: A_ABC = A_AC = qEa."
         },
         {
          "vi": "A = 200·10⁻⁹·5 000·0,10 = **1,0·10⁻⁴ J**.",
          "en": "A = 200 × 10⁻⁹ × 5,000 × 0.10 = **1.0 × 10⁻⁴ J**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "You can add the work along AB and along BC, or you can be clever.",
     "Có thể cộng công trên AB và trên BC, hoặc làm khéo hơn."
    ],
    [
     "The work does not depend on the path, so we go straight from A to C.",
     "Công không phụ thuộc đường đi, nên ta đi thẳng từ A đến C."
    ],
    [
     "Two hundred nanocoulombs is two times ten to the minus seven coulombs.",
     "200 nC bằng 2·10⁻⁷ C."
    ]
   ],
   "hoiGV": [
    [
     "What is the projection of AB on the field line?",
     "Hình chiếu của AB lên đường sức là bao nhiêu?",
     "AH = a/2 = 5 cm."
    ],
    [
     "If the charge goes A → B → C → A, what is the total work?",
     "Nếu điện tích đi A → B → C → A thì tổng công bằng bao nhiêu?",
     "Zero – a closed path (bằng 0 – đường kín)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Try both methods.",
     "Làm theo nhóm. Thử cả hai cách."
    ]
   ],
   "tu": [
    [
     "equilateral triangle",
     "/ˌiːkwɪˈlætərəl ˈtraɪæŋɡl/",
     "tam giác đều"
    ],
    [
     "nanocoulomb",
     "/ˈnænəʊˌkuːlɒm/",
     "nanôculông (nC)"
    ]
   ],
   "meo": "Câu 8 luyện tập trong PowerPoint của thầy (“Một tích q = 200nC” → “Một điện tích q”). Hình gốc bị mất khi đọc PPT nên không biết hướng E⃗; bài giảng đặt E⃗ song song AC, chiều A → C (hình tự vẽ) và tính A_ABC = A_AC = 1,0·10⁻⁴ J (A_AB = A_BC = 5,0·10⁻⁵ J). THẦY XEM LẠI hình gốc: nếu E⃗ song song BC hoặc vuông góc AC thì kết quả khác (vd. E⃗ ∥ BC chiều B → C: A_AB = −qE·a/2, A_BC = qEa, tổng 5,0·10⁻⁵ J)."
  },
  {
   "them": true,
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "AI tính năng lượng thế nào? Kiểm tra bài làm của “trợ lý AI”",
    "en": "How does an AI calculate energy? Check the “AI assistant's” work"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**① Thu thập dữ liệu:** điện tích q (có dấu), cường độ điện trường E, vị trí điểm đầu và điểm cuối → hình chiếu d.",
       "en": "**① Collect data:** the charge q (with its sign), the field strength E, the start and end positions → the projection d."
      },
      {
       "vi": "**② Tính qua mô hình:** A = qEd; W = qEd (mốc bản âm).",
       "en": "**② Calculate with the model:** A = qEd; W = qEd (reference: negative plate)."
      },
      {
       "vi": "**③ Đánh giá:** A > 0 → thế năng giảm; A < 0 → thế năng tăng. Kết quả có hợp lí không?",
       "en": "**③ Evaluate:** A > 0 → the potential energy decreases; A < 0 → it increases. Is the result reasonable?"
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Trường hợp",
        "en": "Case"
       },
       {
        "vi": "q",
        "en": "q"
       },
       {
        "vi": "E (V/m)",
        "en": "E (V/m)"
       },
       {
        "vi": "Dịch chuyển",
        "en": "Movement"
       },
       {
        "vi": "AI tính A (J)",
        "en": "AI's answer A (J)"
       },
       {
        "vi": "Đúng/Sai?",
        "en": "Right/Wrong?"
       }
      ],
      "hang": [
       [
        "a",
        "+1 μC",
        "2000",
        {
         "vi": "5 cm cùng chiều E⃗",
         "en": "5 cm along E⃗"
        },
        {
         "vi": "1,0·10⁻⁴",
         "en": "1.0 × 10⁻⁴"
        },
        "?"
       ],
       [
        "b",
        "electron",
        "1000",
        {
         "vi": "1 cm cùng chiều E⃗",
         "en": "1 cm along E⃗"
        },
        {
         "vi": "+1,6·10⁻¹⁸",
         "en": "+1.6 × 10⁻¹⁸"
        },
        "?"
       ],
       [
        "c",
        "+2 μC",
        "1000",
        {
         "vi": "đường cong dài 50 cm, hình chiếu 30 cm",
         "en": "curved path 50 cm long, projection 30 cm"
        },
        {
         "vi": "1,0·10⁻³",
         "en": "1.0 × 10⁻³"
        },
        "?"
       ],
       [
        "d",
        "+5 nC",
        "4000",
        {
         "vi": "10 cm vuông góc E⃗",
         "en": "10 cm perpendicular to E⃗"
        },
        "0",
        "?"
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Những trường hợp nào “trợ lý AI” tính sai?",
       "en": "In which cases is the “AI assistant” wrong?"
      },
      "chon": [
       {
        "vi": "a và d",
        "en": "a and d"
       },
       {
        "vi": "b và c",
        "en": "b and c"
       },
       {
        "vi": "chỉ c",
        "en": "only c"
       },
       {
        "vi": "cả bốn đều đúng",
        "en": "all four are right"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "b sai dấu: electron q < 0 nên A = −1,6·10⁻¹⁸ J. c dùng chiều dài đường đi 0,50 m thay cho hình chiếu: đúng là A = 2·10⁻⁶·1 000·0,30 = 6,0·10⁻⁴ J. a đúng (1,0·10⁻⁴ J), d đúng (d = 0).",
       "en": "b has the wrong sign: the electron has q < 0, so A = −1.6 × 10⁻¹⁸ J. c used the path length 0.50 m instead of the projection: A = 2 × 10⁻⁶ × 1,000 × 0.30 = 6.0 × 10⁻⁴ J. a is right (1.0 × 10⁻⁴ J), d is right (d = 0)."
      }
     }
    }
   ],
   "giang": [
    [
     "An AI follows three steps: collect the data, calculate with a model, then evaluate.",
     "AI làm theo ba bước: thu thập dữ liệu, tính bằng mô hình, rồi đánh giá."
    ],
    [
     "If the input data are wrong – a missing sign, the wrong distance – the answer is wrong.",
     "Nếu dữ liệu đầu vào sai – thiếu dấu, sai khoảng cách – kết quả sẽ sai."
    ],
    [
     "Check every row with your calculator before you trust it.",
     "Kiểm tra từng hàng bằng máy tính cầm tay trước khi tin."
    ]
   ],
   "hoiGV": [
    [
     "Which step did the AI get wrong in case c?",
     "Ở trường hợp c, AI sai ở bước nào?",
     "Step 1, collecting data: it used the path length, not the projection (bước 1, thu thập dữ liệu: dùng chiều dài đường đi thay cho hình chiếu)."
    ],
    [
     "Can you copy an AI answer into your report without checking? Why not?",
     "Có được chép kết quả AI vào báo cáo mà không kiểm tra không? Vì sao?",
     "No – AI can be wrong; we are responsible for what we report (không – AI có thể sai; ta chịu trách nhiệm với điều mình báo cáo)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator to check each row.",
     "Dùng máy tính cầm tay kiểm tra từng hàng."
    ],
    [
     "Tell your partner which rows are wrong and why.",
     "Nói với bạn hàng nào sai và vì sao."
    ]
   ],
   "tu": [
    [
     "collect",
     "/kəˈlekt/",
     "thu thập"
    ],
    [
     "evaluate",
     "/ɪˈvæljueɪt/",
     "đánh giá"
    ],
    [
     "reasonable",
     "/ˈriːznəbl/",
     "hợp lí"
    ],
    [
     "accurate",
     "/ˈækjərət/",
     "chính xác"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI làm được cả khi không có mạng (giấy + máy tính cầm tay), theo Phụ lục III: NLc – quy trình xử lí dữ liệu của AI “thu thập thông số vị trí và điện tích – tính toán qua mô hình năng lượng (W = qEd) – đánh giá sự biến thiên năng lượng”; NLb – đánh giá tính xác thực của dữ liệu, trách nhiệm khi dùng kết quả AI. Bảng “AI tính” do bài giảng đặt ra (hai hàng sai có chủ ý). Đã tính: a) 10⁻⁶·2000·0,05 = 1,0·10⁻⁴ J; b) −1,6·10⁻¹⁸ J; c) 6,0·10⁻⁴ J; d) 0. Có mạng: cho học sinh hỏi một chatbot cùng bài và so sánh."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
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
         "vi": "Điện tích q = 2·10⁻⁶ C ở điểm M cách bản âm 2 cm trong điện trường đều E = 3 000 V/m. Mốc thế năng ở bản âm. Thế năng điện tại M là",
         "en": "A charge q = 2 × 10⁻⁶ C is at M, 2 cm from the negative plate, in a uniform field E = 3,000 V/m. The reference is the negative plate. The potential energy at M is"
        },
        "chon": [
         "1,2·10⁻⁴ J / 1.2 × 10⁻⁴ J",
         "1,2·10⁻² J / 1.2 × 10⁻² J",
         "6·10⁻⁵ J / 6 × 10⁻⁵ J",
         "1,2·10⁻⁶ J / 1.2 × 10⁻⁶ J"
        ],
        "dung": 0,
        "dap": {
         "vi": "W_M = qEd = 2·10⁻⁶·3 000·0,02 = 1,2·10⁻⁴ J.",
         "en": "W_M = qEd = 2 × 10⁻⁶ × 3,000 × 0.02 = 1.2 × 10⁻⁴ J."
        }
       },
       {
        "cau": {
         "vi": "Điện tích 1 μC di chuyển 10 cm vuông góc với đường sức trong điện trường đều 5 000 V/m. Công của lực điện là",
         "en": "A 1 μC charge moves 10 cm perpendicular to the field lines in a uniform field of 5,000 V/m. The work done is"
        },
        "chon": [
         "5·10⁻⁴ J / 5 × 10⁻⁴ J",
         "0",
         "5·10⁻² J / 5 × 10⁻² J",
         "−5·10⁻⁴ J / −5 × 10⁻⁴ J"
        ],
        "dung": 1,
        "dap": {
         "vi": "Hình chiếu lên đường sức d = 0 nên A = 0.",
         "en": "The projection on a field line is d = 0, so A = 0."
        }
       },
       {
        "cau": {
         "vi": "Lực điện sinh công 3 J khi điện tích đi từ M đến N. Thế năng tại N là 1 J. Thế năng tại M là",
         "en": "The electric force does 3 J of work as a charge goes from M to N. The potential energy at N is 1 J. The potential energy at M is"
        },
        "chon": [
         "2 J",
         "−2 J",
         "4 J",
         "3 J"
        ],
        "dung": 2,
        "dap": {
         "vi": "W_M = A_MN + W_N = 3 + 1 = 4 J.",
         "en": "W_M = A_MN + W_N = 3 + 1 = 4 J."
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
         "vi": "Đơn vị của thế năng điện là",
         "en": "The unit of electric potential energy is"
        },
        "chon": [
         "V/m",
         "C",
         "J",
         "N"
        ],
        "dung": 2,
        "dap": {
         "vi": "Thế năng là năng lượng, đơn vị jun (J).",
         "en": "Potential energy is energy, measured in joules (J)."
        }
       },
       {
        "cau": {
         "vi": "Thả một electron (vận tốc đầu bằng 0) ở gần bản âm giữa hai bản tích điện. Electron sẽ",
         "en": "An electron is released from rest near the negative plate between two charged plates. The electron will"
        },
        "chon": [
         "đứng yên / stay still",
         "về bản dương, thế năng điện giảm / move to the positive plate; its potential energy decreases",
         "về bản dương, thế năng điện tăng / move to the positive plate; its potential energy increases",
         "về bản âm, thế năng điện giảm / move to the negative plate; its potential energy decreases"
        ],
        "dung": 1,
        "dap": {
         "vi": "Lực lên electron ngược chiều E⃗ → electron về bản dương; lực điện sinh công dương nên thế năng giảm, động năng tăng.",
         "en": "The force on the electron is opposite to E⃗ → it moves to the positive plate; the force does positive work, so the potential energy decreases and the kinetic energy increases."
        }
       },
       {
        "cau": {
         "vi": "Điện tích q = 5·10⁻⁹ C đi từ bản dương tới bản âm của hai bản cách nhau 2 cm, E = 10⁴ V/m. Công của lực điện là",
         "en": "A charge q = 5 × 10⁻⁹ C moves from the positive plate to the negative plate 2 cm away, E = 10⁴ V/m. The work done is"
        },
        "chon": [
         "10⁻⁶ J / 10⁻⁶ J",
         "10⁻⁴ J / 10⁻⁴ J",
         "2,5·10⁻⁷ J / 2.5 × 10⁻⁷ J",
         "5·10⁻⁵ J / 5 × 10⁻⁵ J"
        ],
        "dung": 0,
        "dap": {
         "vi": "A = 5·10⁻⁹·10⁴·0,02 = 10⁻⁶ J.",
         "en": "A = 5 × 10⁻⁹ × 10⁴ × 0.02 = 10⁻⁶ J."
        }
       },
       {
        "cau": {
         "vi": "Điện tích 1 μC đi theo đường cong dài 60 cm trong điện trường đều 2 000 V/m; hình chiếu đường đi lên đường sức là 20 cm (cùng chiều E⃗). Công của lực điện là",
         "en": "A 1 μC charge travels along a 60 cm curved path in a uniform field of 2,000 V/m; the projection on a field line is 20 cm (along E⃗). The work done is"
        },
        "chon": [
         "1,2·10⁻³ J / 1.2 × 10⁻³ J",
         "8·10⁻⁴ J / 8 × 10⁻⁴ J",
         "4·10⁻⁴ J / 4 × 10⁻⁴ J",
         "0"
        ],
        "dung": 2,
        "dap": {
         "vi": "Dùng hình chiếu, không dùng chiều dài đường đi: A = 10⁻⁶·2 000·0,20 = 4·10⁻⁴ J.",
         "en": "Use the projection, not the path length: A = 10⁻⁶ × 2,000 × 0.20 = 4 × 10⁻⁴ J."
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
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ],
    [
     "One box is a lucky box. Good luck!",
     "Có một hộp may mắn. Chúc các em may mắn!"
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Free choice – any box from 1 to 8 (tuỳ đội chọn)."
    ]
   ],
   "lenh": [
    [
     "You have thirty seconds to discuss with your team.",
     "Các em có 30 giây để bàn với đội."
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
     "joule",
     "/dʒuːl/",
     "jun"
    ],
    [
     "release",
     "/rɪˈliːs/",
     "thả ra"
    ]
   ],
   "meo": "Câu hỏi do bài giảng soạn, bám nội dung PPT và trang tóm tắt; đã tính lại mọi đáp số (1,2·10⁻⁴ J; 0; 4 J; J; 10⁻⁶ J; 4·10⁻⁴ J). Hộp 6 (electron) và hộp 8 (chiều dài đường đi) khắc sâu hai lỗi hay gặp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3.2. Luyện tập về thế năng điện",
    "en": "Period 2 · Activity 3.2. Practice: electric potential energy"
   },
   "tieu": {
    "vi": "Đúng hay sai?",
    "en": "True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi câu 15 giây: giơ thẻ ✔ ĐÚNG hoặc ✘ SAI.",
      "en": "15 seconds for each statement: hold up ✔ TRUE or ✘ FALSE."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Công của lực điện không phụ thuộc hình dạng đường đi, chỉ phụ thuộc điểm đầu và điểm cuối.",
        "en": "The work done by the electric force does not depend on the path, only on the start and end points.",
        "dung": true,
        "giai": {
         "vi": "Đúng: lực điện là lực thế.",
         "en": "True: the electric force is a conservative force."
        }
       },
       {
        "vi": "Trong công thức A = qEd, d là chiều dài đường đi của điện tích.",
        "en": "In A = qEd, d is the length of the path travelled by the charge.",
        "dung": false,
        "giai": {
         "vi": "Sai. d là hình chiếu (có dấu) của độ dịch chuyển lên một đường sức.",
         "en": "False. d is the (signed) projection of the displacement on a field line."
        }
       },
       {
        "vi": "Lực điện sinh công dương thì thế năng điện tăng.",
        "en": "When the electric force does positive work, the potential energy increases.",
        "dung": false,
        "giai": {
         "vi": "Sai. A_MN = W_M − W_N > 0 nên thế năng giảm.",
         "en": "False. A_MN = W_M − W_N > 0, so the potential energy decreases."
        }
       },
       {
        "vi": "Thế năng điện của một electron giữa hai bản (mốc ở bản âm) có giá trị âm.",
        "en": "The potential energy of an electron between two plates (reference: negative plate) is negative.",
        "dung": true,
        "giai": {
         "vi": "Đúng: W = qEd với q < 0, d > 0 nên W < 0.",
         "en": "True: W = qEd with q < 0 and d > 0, so W < 0."
        }
       },
       {
        "vi": "Điện tích đi hết một đường cong kín thì công của lực điện bằng 0.",
        "en": "When a charge goes round a closed path, the work done by the electric force is zero.",
        "dung": true,
        "giai": {
         "vi": "Đúng: điểm đầu trùng điểm cuối.",
         "en": "True: the start and end points are the same."
        }
       },
       {
        "vi": "Tại cùng một điểm, thế năng điện tỉ lệ thuận với điện tích q.",
        "en": "At a given point, the electric potential energy is proportional to the charge q.",
        "dung": true,
        "giai": {
         "vi": "Đúng: W_M = V_M·q.",
         "en": "True: W_M = V_M q."
        }
       },
       {
        "vi": "Mốc thế năng điện chỉ được phép chọn ở bản âm.",
        "en": "The reference point for electric potential energy can only be the negative plate.",
        "dung": false,
        "giai": {
         "vi": "Sai. Có thể chọn mốc tuỳ ý (thường ở bản âm hoặc ở vô cực); công thì không phụ thuộc cách chọn mốc.",
         "en": "False. The reference can be chosen freely (usually the negative plate or infinity); the work does not depend on this choice."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen carefully. True or false?",
     "Nghe kĩ nhé. Đúng hay sai?"
    ],
    [
     "Explain your answer in one sentence.",
     "Giải thích bằng một câu."
    ]
   ],
   "hoiGV": [
    [
     "Does the work done depend on where we choose the reference point?",
     "Công có phụ thuộc việc chọn mốc thế năng không?",
     "No – only the potential energy values change (không – chỉ giá trị thế năng thay đổi)."
    ]
   ],
   "lenh": [
    [
     "Hold up your cards now!",
     "Giơ thẻ lên nào!"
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
     "choose",
     "/tʃuːz/",
     "chọn"
    ]
   ],
   "meo": "Câu 2, 3 khắc sâu hai lỗi hay gặp; câu 4 và 7 nhấn mạnh mốc thế năng và dấu của q. Câu 7 dẫn sang Bài 20: hiệu điện thế (hiệu thế năng) không phụ thuộc cách chọn mốc."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 2 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: điện trường Trái Đất và súng electron",
    "en": "Application: the Earth's electric field and the electron gun"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Em có thể (SGK tr.78):** Gần mặt đất, điện trường của Trái Đất coi là đều, hướng thẳng đứng xuống dưới, E ≈ 114 V/m (Bài 18). Quả cầu nhỏ mang điện tích +5 μC ở độ cao 2 m, chọn mốc thế năng ở mặt đất: W = qEd = 5·10⁻⁶·114·2 = **1,14·10⁻³ J**. Hạ quả cầu xuống độ cao 0,5 m: công của lực điện A = qE·1,5 = **8,55·10⁻⁴ J**.",
      "en": "**You can (p.78):** Near the ground, the Earth's electric field is almost uniform, pointing vertically downwards, E ≈ 114 V/m (Lesson 18). A small sphere with a charge of +5 μC is 2 m above the ground; with the reference at the ground: W = qEd = 5 × 10⁻⁶ × 114 × 2 = **1.14 × 10⁻³ J**. When it is lowered to 0.5 m, the work done by the electric force is A = qE × 1.5 = **8.55 × 10⁻⁴ J**."
     }
    },
    {
     "hinh": "vl11-bai19/sung-electron.svg",
     "w": 800,
     "h": 320,
     "alt": "Súng electron: electron rời bản âm với vận tốc gần bằng 0, được tăng tốc về bản dương có lỗ cách 1 cm, điện trường hướng từ bản dương sang bản âm",
     "chu": {
      "vi": "Electron rời bản âm (v₀ ≈ 0), được điện trường E = 2·10⁵ V/m tăng tốc trên đoạn 1 cm, bay qua lỗ của bản dương.",
      "en": "An electron leaves the negative plate (v₀ ≈ 0), is accelerated by a field E = 2 × 10⁵ V/m over 1 cm and flies through the hole in the positive plate."
     }
    },
    {
     "ds": [
      {
       "vi": "Electron đi ngược chiều E⃗ nên d = −0,01 m: A = qEd = (−1,6·10⁻¹⁹)·2·10⁵·(−0,01) = **3,2·10⁻¹⁶ J** > 0.",
       "en": "The electron moves against E⃗, so d = −0.01 m: A = qEd = (−1.6 × 10⁻¹⁹) × 2 × 10⁵ × (−0.01) = **3.2 × 10⁻¹⁶ J** > 0."
      },
      {
       "vi": "Thế năng điện giảm 3,2·10⁻¹⁶ J, động năng tăng đúng bằng vậy: ½mv² = A.",
       "en": "The potential energy decreases by 3.2 × 10⁻¹⁶ J and the kinetic energy increases by the same amount: ½mv² = A."
      },
      {
       "vi": "v = √(2A/m) = √(2·3,2·10⁻¹⁶/9,1·10⁻³¹) ≈ **2,65·10⁷ m/s** (khoảng 9% tốc độ ánh sáng).",
       "en": "v = √(2A/m) = √(2 × 3.2 × 10⁻¹⁶/9.1 × 10⁻³¹) ≈ **2.65 × 10⁷ m/s** (about 9% of the speed of light)."
      }
     ]
    }
   ],
   "giang": [
    [
     "The Earth has an electric field too: about one hundred and fourteen volts per metre near the ground, pointing down.",
     "Trái Đất cũng có điện trường: khoảng 114 V/m gần mặt đất, hướng xuống."
    ],
    [
     "In an old TV tube or an X-ray tube, an electron gun speeds up electrons.",
     "Trong ống tia điện tử của ti vi cũ hay ống tia X, súng electron làm electron tăng tốc."
    ],
    [
     "The electric force does positive work, so the electron loses potential energy and gains kinetic energy.",
     "Lực điện sinh công dương, nên electron mất thế năng và nhận động năng."
    ],
    [
     "In only one centimetre, it reaches about twenty-six million metres per second!",
     "Chỉ trong một xentimét, nó đạt khoảng hai mươi sáu triệu mét mỗi giây!"
    ]
   ],
   "hoiGV": [
    [
     "In the Earth's field, which surface plays the role of the negative plate?",
     "Trong điện trường Trái Đất, bề mặt nào đóng vai trò bản âm?",
     "The ground – the field points down towards it (mặt đất – điện trường hướng xuống mặt đất)."
    ],
    [
     "Why is the work positive although q is negative?",
     "Vì sao công dương dù q âm?",
     "d is also negative: the electron moves against E⃗ (d cũng âm: electron đi ngược chiều E⃗)."
    ],
    [
     "Where else do we use this idea?",
     "Ý tưởng này còn dùng ở đâu?",
     "Particle accelerators, X-ray tubes, electron microscopes (máy gia tốc, ống tia X, kính hiển vi điện tử)."
    ]
   ],
   "lenh": [
    [
     "Work with your partner. Find the sign of d first.",
     "Làm với bạn bên cạnh. Tìm dấu của d trước."
    ]
   ],
   "tu": [
    [
     "electron gun",
     "/ɪˈlektrɒn ɡʌn/",
     "súng electron"
    ],
    [
     "accelerate",
     "/əkˈseləreɪt/",
     "tăng tốc"
    ],
    [
     "X-ray tube",
     "/ˈeks reɪ tjuːb/",
     "ống tia X"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trao đổi sản phẩm, nhận xét theo bảng kiểm — Ý 1 theo “Em có thể” SGK tr.78 (thế năng điện của quả cầu tích điện, công dịch chuyển điện tích trong điện trường đều của Trái Đất); số liệu E = 114 V/m lấy từ câu hỏi Bài 18 (SGK tr.75), điện tích và độ cao do bài giảng chọn (đã tính: 1,14·10⁻³ J; 8,55·10⁻⁴ J). Ý 2 (súng electron) là phần thêm, nối từ Câu 7 slide 17. Đã tính: A = 3,2·10⁻¹⁶ J; v = √(7,03·10¹⁴) ≈ 2,65·10⁷ m/s (bỏ qua hiệu ứng tương đối tính – ở tốc độ này sai lệch dưới 1%). Số liệu E = 2·10⁵ V/m, d = 1 cm ứng với hiệu điện thế 2 000 V (Bài 20) – chỉ để minh hoạ."
  },
  {
   "phut": 3,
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
        "electric potential energy",
        "thế năng điện"
       ],
       [
        "reference point",
        "mốc thế năng"
       ],
       [
        "conservative force",
        "lực thế"
       ],
       [
        "electric potential",
        "điện thế"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "work done",
        "công (thực hiện)"
       ],
       [
        "path",
        "đường đi"
       ],
       [
        "projection",
        "hình chiếu"
       ],
       [
        "uniform electric field",
        "điện trường đều"
       ],
       [
        "kinetic energy",
        "động năng"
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
     "What is the Vietnamese for “reference point”?",
     "“Reference point” tiếng Việt là gì?",
     "Mốc thế năng."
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
   "meo": "Theo tài liệu tập huấn: kiểm tra nhanh từ vựng cuối bài – 5 cặp đầu lấy đúng bảng từ vựng slide 4 (Lesson 19), 5 cặp thêm từ bài học (thuật ngữ trang tóm tắt). Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
       "vi": "Công của lực điện trong điện trường đều: A_MN = qEd, d là hình chiếu (có dấu) của MN lên một đường sức; công không phụ thuộc hình dạng đường đi – trường tĩnh điện là trường thế.",
       "en": "Work done in a uniform field: A_MN = qEd, where d is the signed projection of MN on a field line; the work does not depend on the path – the electrostatic field is a conservative field."
      },
      {
       "vi": "Thế năng điện của q tại M đặc trưng cho khả năng sinh công của điện trường khi đặt q tại M.",
       "en": "The electric potential energy of q at M describes the field's ability to do work when q is placed at M."
      },
      {
       "vi": "Điện trường đều, mốc ở bản âm: W_M = qEd. Điện trường bất kì, mốc ở vô cực: W_M = A_M∞ (19.3), W_M = V_M·q (19.4).",
       "en": "Uniform field, reference at the negative plate: W_M = qEd. Any field, reference at infinity: W_M = A_M∞ (19.3), W_M = V_M q (19.4)."
      },
      {
       "vi": "A_MN = W_M − W_N: công dương thì thế năng điện giảm (chuyển thành động năng).",
       "en": "A_MN = W_M − W_N: positive work means the potential energy decreases (it becomes kinetic energy)."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: điện tích trong điện trường có thế năng, giống vật trong trường trọng lực – nhưng thế năng điện có thể âm vì q có thể âm.",
      "en": "Back to the warm-up: a charge in a field has potential energy, like an object in a gravitational field – but it can be negative because q can be negative."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: A equals q E d, the path does not matter, and the work done equals the decrease in potential energy.",
     "Cùng tổng kết. Nhớ: A = qEd, đường đi không quan trọng, và công bằng độ giảm thế năng."
    ]
   ],
   "hoiGV": [
    [
     "A charge moves from M to N and back to M. What is the total work?",
     "Điện tích đi từ M đến N rồi về M. Tổng công bằng bao nhiêu?",
     "Zero (bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Answer the exit ticket on a small piece of paper.",
     "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "exit ticket",
     "/ˈeksɪt ˈtɪkɪt/",
     "phiếu ra lớp"
    ]
   ],
   "meo": "Theo “Em đã học” SGK tr.78, trang tóm tắt và Summary của tài liệu tập huấn. Phiếu ra lớp (khbd.clil.danhGia.exit): 3 câu – hoàn thành câu “does not depend on …”, tính công 1 μC – 5 cm – 2000 V/m (1,0·10⁻⁴ J), công dương thì thế năng giảm."
  },
  {
   "phut": 2,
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
       "vi": "Học bài; làm bài tập Sách bài tập Vật lí 11 Bài 19 và đề luyện tập Bài 19 trên trang; hoàn thành Worksheet 19.",
       "en": "Study the lesson; do the Physics 11 workbook exercises for Lesson 19, the Lesson 19 practice test on the website and Worksheet 19."
      },
      {
       "vi": "**Nhiệm vụ nhóm (2.4.NC1a, 1.2.NC1b):** trên Padlet/Google Docs, cùng viết báo cáo ngắn “Từ công cơ học đến công thức thế năng điện” (có bảng so sánh trọng trường – điện trường và 1 video/mô phỏng tin cậy đã kiểm tra nguồn).",
       "en": "**Group task (2.4.NC1a, 1.2.NC1b):** on Padlet or Google Docs, write a short report together, “From mechanical work to the formula for electric potential energy” (with a gravity–electric comparison table and one reliable video or simulation whose source you have checked)."
      },
      {
       "vi": "**Dữ liệu & AI (1.3.NC1a, NLc, NLb):** lập bảng tính các cột q, E, d, A, W cho các bài đã làm; hỏi một công cụ AI một bài tương tự rồi kiểm tra lại bằng A = qEd, ghi rõ chỗ AI đúng/sai.",
       "en": "**Data & AI (1.3.NC1a, NLc, NLb):** make a spreadsheet with columns q, E, d, A, W for the problems you have solved; ask an AI tool a similar problem, check it with A = qEd and note where it was right or wrong."
      },
      {
       "vi": "Chuẩn bị Bài 20. Điện thế.",
       "en": "Prepare Lesson 20. Electric potential."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish Worksheet 19 and the group report.",
     "Về nhà, hoàn thành Worksheet 19 và báo cáo nhóm."
    ],
    [
     "Next time: electric potential.",
     "Buổi sau: điện thế."
    ]
   ],
   "hoiGV": [
    [
     "How can you check whether a video or website is reliable?",
     "Làm sao kiểm tra một video hay trang web có đáng tin không?",
     "Check the author, the source and compare with the textbook (xem tác giả, nguồn, đối chiếu với SGK)."
    ]
   ],
   "lenh": [
    [
     "Post your report on the class Padlet before next week.",
     "Đăng báo cáo lên Padlet của lớp trước tuần sau."
    ]
   ],
   "tu": [
    [
     "report",
     "/rɪˈpɔːt/",
     "báo cáo"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ]
   ],
   "meo": "Nhiệm vụ về nhà đáp ứng năng lực số 1.2.NC1b, 2.4.NC1a, 1.3.NC1a và NLc, NLb (Phụ lục III, Bài 19). Có thể giao đề luyện tập Bài 19 trên trang (nếu đã có)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 20. Điện thế.",
      "en": "See you in Lesson 20. Electric potential."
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
     "Please tidy up before you leave.",
     "Các em thu dọn gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
