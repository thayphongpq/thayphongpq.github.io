/* Bài giảng song ngữ – Vật lí 11 – Chương III. Điện trường – Bài 16. Lực tương tác giữa các điện tích
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 16. Lực tương tác giữa hai điện tích.pptx" (Drive, 30 MB, đọc được chữ): thí nghiệm mở đầu
     (vật nào nhiễm điện, cách kiểm tra); CH1–CH3 (thước nhựa A, B đẩy nhau; A và thuỷ tinh C hút nhau; cách biết vật nhiễm điện);
     CH4, CH5 (vẽ vectơ lực Hình 16.2, ba điện tích ở đỉnh tam giác đều); ví dụ sơn tĩnh điện, lọc khí thải bụi tĩnh điện;
     kết luận hai loại điện tích; II. Định luật Coulomb (đơn vị điện tích, điện tích điểm, phát biểu, F = k|q₁q₂|/r², k = 9·10⁹,
     k = 1/(4πε₀), ε₀ = 8,85·10⁻¹²); III. Bài tập (bài tập ví dụ – mất nội dung khi đọc; 10 câu trắc nghiệm luyện tập);
     câu hỏi định hướng 2 chủ đề (Sơn tĩnh điện; Lọc khí thải bụi nhờ tĩnh điện).
   - SGK Vật lí 11 tr.61–64 (đọc chữ OCR của tệp PDF trên Drive): câu hỏi mở đầu, thí nghiệm Hình 16.1, Hình 16.2, câu hỏi
     đề xuất phương án thí nghiệm, Hình 16.3 (Charles Coulomb 1736–1806), Hình 16.4 (cân xoắn), biểu thức (16.1)–(16.3),
     Em có biết (hằng số điện môi ε), câu hỏi 1–3, Bài tập ví dụ (9,45·10⁻⁷ C; 10 cm; 0,8 N; 0,2 N; 0,4 N), Bài tập luyện tập 1–4,
     Em đã học, Em có biết (sơn tĩnh điện Hình 16.6), Em có thể (máy lọc không khí Hình 16.7).
   - Phụ lục III Vật lí 11: 3 tiết, tuần 19–20, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính); năng lực số
     1.1.NC1b, 2.4.NC1a, 3.1.NC1a; mục tiêu AI: dùng mô hình mô phỏng tích hợp AI dự đoán sự thay đổi của lực tĩnh điện theo dữ liệu
     đầu vào; khung 3439: NLc (dùng công cụ AI/phần mềm mô phỏng như PhET khảo sát quan hệ định lượng F – r – q),
     NLd (mô tả cấu trúc hệ thống mô phỏng: đầu vào q, r → mô hình định luật Coulomb → đầu ra độ lớn vectơ lực).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, Lesson 16 – Electric charge: bảng từ vựng 6 từ
     (charge, positive charge, negative charge, electric force, point charge, permittivity of free space), Summary, Worksheet 16
     (worked example 0,25 m; câu 1–4).
   - Trang tóm tắt bai/vl11-b16-luc-tuong-tac-dien-tich.json (tên tiếng Anh “Forces between electric charges”, thuật ngữ).
   - Hình: tự vẽ trong vl11-bai16/ (thi-nghiem, vecto-luc, tam-giac, can-xoan, vi-tri-q3, may-loc). Không dùng ảnh chụp, không video.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - PPT ghi “Điện tích xuất hiện ở thanh thuỷ tinh được cọ xát vào len … thanh nhựa được cọ xát vào vải”; SGK tr.61 ghi thuỷ tinh cọ xát
     LỤA (dương), nhựa cọ xát LEN (âm) → bài giảng theo SGK. PPT “lên chúng đẩy nhau” → “nên”; “gữa” → “giữa”; “xử dụng” → “sử dụng”;
     “k = 9.109” → 9·10⁹ N·m²/C².
   - PPT trả lời CH3 “vật nhiễm điện khi có khả năng hút các vật nhẹ” – giữ, bổ sung “hoặc đẩy một vật đã biết nhiễm điện cùng dấu”.
   - PPT trắc nghiệm Câu 4, phương án D ghi “nối C với D” (không có vật D) → đúng là “nối B với C”; dùng trong lời giải đúng/sai.
   - PPT Câu 9: Fh = 41·10⁻⁵¹ N là sai số mũ; tính lại Fh = G·mₑ·mₚ/r² ≈ 4,1·10⁻⁴⁷ N (G = 6,67·10⁻¹¹, mₑ = 9,1·10⁻³¹ kg, mₚ = 1836mₑ,
     r = 5·10⁻¹¹ m); Fđ ≈ 9,2·10⁻⁸ N (đúng). Câu 10 (r = 2·10⁻⁹ cm): tính lại F = 9·10⁹·(1,6·10⁻¹⁹)²/(2·10⁻¹¹)² = 5,76·10⁻⁷ N – không
     trùng phương án nào của PPT (A 9·10⁻⁷ N ứng với r = 1,6·10⁻⁹ cm) → hộp quà dùng phương án 5,76·10⁻⁷ N. Thầy xem lại đề gốc.
   - PPT Câu 7: N = 12,04·10²³/22 400 cm³ = 5,375·10¹⁹ nguyên tử/cm³ → Q = 8,6 C (đáp án D đúng). Câu 8: (2,3 − 26,4 − 5,9 + 36)/4 = +1,5 μC (A).
   - SGK Bài luyện tập 4: OCR ghi “q₁ = 15 pC; q₂ = −6]C” → hiểu là 15 μC và −6 μC (kết quả vị trí không phụ thuộc đơn vị chung);
     x ≈ 0,344 m tính từ q₂, phía ngoài đoạn q₁q₂. Thầy đối chiếu SGK in.
   - Tài liệu tập huấn, worked example mất giá trị điện tích → phiếu dùng q = 2,5·10⁻⁷ C (tự chọn, ghi rõ): F = 9,0·10⁻³ N; 0,50 m → 2,25·10⁻³ N.
   - Chữ cái E, G trong hình cân xoắn tự vẽ có thể khác chú thích Hình 16.4 SGK (OCR chỉ đọc được A–D).
   - Phần hưởng ứng/tiếp xúc (PPT Câu 3, 4, 6) vượt nội dung SGK Bài 16, chỉ dùng trong trò chơi (ôn KHTN 8).
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân,
   tiếng Anh dấu chấm.
   Soạn 14/12/2026 theo PPT của thầy + SGK + Phụ lục III + tài liệu tập huấn Tập 2; mọi đáp số đã tính lại (0,6 N; 0,9 N; 2,25 lần;
   0,8 N; 0,2 N; 0,4 N; 9,2·10⁻⁸ N; 4,1·10⁻⁴⁷ N; 2,3·10³⁹ lần; 0,344 m; 1,6 N; 0,40 N; 1,35 N; 21,6 N; 10 μC; 8,6 C; 1,5 μC; 5,76·10⁻⁷ N).
   Thí nghiệm: PhET Balloons and Static Electricity (slide 10) và PhET Coulomb's Law (slide 15), kiểm tra 14/12/2026 bằng trình duyệt. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (7'), HĐ2.1. (15'), HĐ2.2. (23'), HĐ3. (30'), HĐ4. (15'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai16",
 "tomTat": "../#/bai/bai-16-luc-tuong-tac-giua-cac-dien-tich",
 "tieuDe": {
  "vi": "Bài 16. Lực tương tác giữa các điện tích",
  "en": "Lesson 16. Forces between electric charges"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 19–20 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulations."
    },
    {
     "vi": "Bộ thí nghiệm nhiễm điện cho mỗi nhóm: 2 thước (thanh) nhựa, 1 thanh thuỷ tinh, mảnh len, mảnh lụa, giá treo và dây chỉ, giấy vụn.",
     "en": "A charging kit for each group: 2 plastic rulers (rods), 1 glass rod, a piece of wool, a piece of silk, a stand with a thread, small pieces of paper."
    },
    {
     "vi": "Phiếu từ vựng, phiếu bài tập (Worksheet 16); bảng phụ vẽ sơ đồ lực; tệp bảng tính mẫu (cột q₁, q₂, r, F).",
     "en": "The vocabulary list and Worksheet 16; a mini-board for force diagrams; a sample spreadsheet (columns q₁, q₂, r, F)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ.",
     "en": "Physics 11 textbook, notebook, calculator, ruler."
    },
    {
     "vi": "Ôn sự nhiễm điện (KHTN 8): cọ xát, hai loại điện tích, cấu tạo nguyên tử; đọc trước SGK tr.61–64.",
     "en": "Review charging by friction, the two kinds of charge and the atom (Science 8); read pages 61–64."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để tìm kiếm hình ảnh, video và dùng Padlet/Google Docs.",
     "en": "One phone or computer per group (if possible) to search for images and videos and to use Padlet/Google Docs."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 16 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “Like charges repel, unlike charges attract” và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm làm poster/Padlet bằng tiếng Anh về sơn tĩnh điện hoặc máy lọc bụi tĩnh điện (2 chủ đề định hướng trong PowerPoint của thầy) và trình bày 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 16 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “Like charges repel, unlike charges attract” and a few English questions. Stronger classes: Level 3 – groups make an English poster or Padlet about electrostatic painting or an electrostatic air filter (the two project topics in the teacher's slides) and give a 2-minute talk. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ lấy đúng bảng từ vựng Lesson 16 – Electric charge, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "charge",
     "am": "/tʃɑːdʒ/",
     "nghia": "điện tích",
     "cau": "Every object contains positive and negative charges."
    },
    {
     "tu": "positive charge",
     "am": "/ˈpɒzətɪv tʃɑːdʒ/",
     "nghia": "điện tích dương",
     "cau": "A proton carries a positive charge."
    },
    {
     "tu": "negative charge",
     "am": "/ˈneɡətɪv tʃɑːdʒ/",
     "nghia": "điện tích âm",
     "cau": "An electron has a negative charge."
    },
    {
     "tu": "electric force",
     "am": "/ɪˈlektrɪk fɔːs/",
     "nghia": "lực điện",
     "cau": "The electric force between two charges decreases as the distance between them increases."
    },
    {
     "tu": "point charge",
     "am": "/pɔɪnt tʃɑːdʒ/",
     "nghia": "điện tích điểm",
     "cau": "An object can be treated as a point charge if its size is much smaller than the distance between the charges."
    },
    {
     "tu": "permittivity of free space, ε₀ (electric constant)",
     "am": "/ˌpɜːmɪˈtɪvəti əv friː speɪs/",
     "nghia": "hằng số điện",
     "cau": "The value of the permittivity of free space is approximately 8.85 × 10⁻¹² F m⁻¹."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả tương tác giữa các điện tích",
       "en": "Describing how charges interact"
      },
      "mau": [
       "Like charges repel; unlike charges attract.",
       "Rod A and rod B repel each other because they have the same kind of charge."
      ]
     },
     {
      "chucNang": {
       "vi": "Phát biểu định luật",
       "en": "Stating a law"
      },
      "mau": [
       "Coulomb's law states that the electric force between two point charges is directly proportional to the product of their charges and inversely proportional to the square of the distance between them.",
       "F equals k times the modulus of q one q two over r squared."
      ]
     },
     {
      "chucNang": {
       "vi": "Lập luận về tỉ lệ",
       "en": "Reasoning with proportions"
      },
      "mau": [
       "If the distance is doubled, the force is reduced by a factor of four.",
       "If both charges are tripled, the force becomes nine times larger."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The force between the spheres is … newtons.",
       "The force is attractive because the charges have opposite signs."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả thí nghiệm cọ xát, đọc biểu thức định luật Coulomb, lập luận “gấp đôi khoảng cách thì lực giảm bốn lần”, trình bày bài tập ví dụ, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the rubbing experiment, read Coulomb's law aloud, reason “double the distance, a quarter of the force”, present the worked example, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Hai loại điện tích; lực hút, lực đẩy; đơn vị điện tích, điện tích điểm; định luật Coulomb F = k|q₁q₂|/r², k = 1/(4πε₀) = 9·10⁹ N·m²/C²; hằng số điện môi ε.",
     "en": "Two kinds of charge; attraction and repulsion; the unit of charge, point charges; Coulomb's law F = k|q₁q₂|/r², k = 1/(4πε₀) = 9 × 10⁹ N m²/C²; the dielectric constant ε."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thí nghiệm, đọc công thức, lập luận tỉ lệ trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe experiments, read formulae and reason with proportions in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ quan sát hút – đẩy đến kết luận định tính; dự đoán và đề xuất phương án kiểm tra F theo r và q; khái quát thành định luật; vận dụng tổng hợp lực (tam giác đều, điện tích q₃ cân bằng); đánh giá dự đoán của mô hình AI bằng công thức.",
     "en": "From observing attraction and repulsion to a qualitative rule; predicting and planning a test of how F depends on r and q; generalising a law; adding forces (equilateral triangle, a balanced charge q₃); checking an AI model's prediction with the formula."
    },
    "culture": {
     "vi": "Hiện tượng tĩnh điện khi chải tóc, cởi áo len; sơn tĩnh điện, máy lọc không khí trong gia đình; nhà vật lí Charles Coulomb (1736–1806) và cân xoắn.",
     "en": "Static electricity when combing hair or taking off a sweater; electrostatic painting and home air purifiers; the physicist Charles Coulomb (1736–1806) and his torsion balance."
    }
   },
   "phieu": {
    "tomTat": [
     "There are two types of charges: positive charge and negative charge. Unlike charges attract, like charges repel.",
     "The SI unit of charge is the coulomb (C).",
     "Coulomb's law: the electric force between two point charges is directly proportional to the product of the charges and inversely proportional to the square of their separation: F = k|q₁q₂|/r², where k = 1/(4πε₀) ≈ 9 × 10⁹ N m²/C² and ε₀ ≈ 8.85 × 10⁻¹² F/m."
    ],
    "viDu": {
     "de": "A static electricity generator is used to charge two small metal spheres placed 0.25 m apart in air. Calculate the electrostatic force between the two spheres when: a) both spheres carry equal positive charges of 2.5 × 10⁻⁷ C; b) the distance between the spheres is increased to 0.50 m.",
     "buoc": [
      "Step 1 – Identify the known values: q₁ = q₂ = 2.5 × 10⁻⁷ C, r = 0.25 m, k = 9 × 10⁹ N m²/C² (air is almost the same as a vacuum).",
      "Step 2 – Write Coulomb's law: F = k|q₁q₂|/r².",
      "Step 3 – Substitute and conclude: a) F = 9 × 10⁹ × (2.5 × 10⁻⁷)²/0.25² = 9.0 × 10⁻³ N, repulsive (like charges). b) The force is inversely proportional to r², so doubling the distance reduces the force by a factor of four: F' = 9.0 × 10⁻³/4 = 2.25 × 10⁻³ N."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Two point charges are moved so that the distance between them is halved. The electric force between them",
      "chon": [
       "is halved.",
       "is doubled.",
       "becomes four times larger.",
       "becomes four times smaller."
      ],
      "dung": 2,
      "dap": "C. F is inversely proportional to r², so halving r makes F four times larger."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "point charge",
        "điện tích điểm"
       ],
       [
        "electric force",
        "lực điện"
       ],
       [
        "negative charge",
        "điện tích âm"
       ],
       [
        "permittivity of free space",
        "hằng số điện"
       ]
      ],
      "dap": "1 – điện tích điểm; 2 – lực điện; 3 – điện tích âm; 4 – hằng số điện."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Like charges ______; unlike charges ______. The SI unit of charge is the ______.",
      "dap": "repel; attract; coulomb (C)."
     },
     {
      "loai": "dungSai",
      "de": "Two point charges q₁ = +2.0 μC and q₂ = −3.0 μC are 0.30 m apart in air.",
      "y": [
       {
        "en": "The force between them is attractive.",
        "dung": true
       },
       {
        "en": "The magnitude of the force is 0.60 N.",
        "dung": true
       },
       {
        "en": "The force on q₁ is larger than the force on q₂ because q₂ has a larger charge.",
        "dung": false
       },
       {
        "en": "If they are placed in oil with ε = 2 at the same distance, the force becomes 1.2 N.",
        "dung": false
       }
      ],
      "dap": "a True: opposite signs attract. b True: F = 9 × 10⁹ × 2.0 × 10⁻⁶ × 3.0 × 10⁻⁶/0.30² = 0.60 N. c False: the two forces are equal in size and opposite in direction. d False: in a dielectric the force is ε times smaller: 0.30 N."
     },
     {
      "loai": "tinh",
      "de": "Two identical metal spheres are placed on insulating stands 0.40 m apart in air. Each sphere carries a charge of +4.0 μC. a) Calculate the magnitude of the electrostatic force between the two spheres. b) State whether the force is attractive or repulsive.",
      "dap": "a) F = 9 × 10⁹ × (4.0 × 10⁻⁶)²/0.40² = 0.90 N. b) Repulsive – like charges."
     },
     {
      "loai": "tinh",
      "de": "Two small conducting spheres carry charges of +8.0 μC and −2.0 μC. They are 0.30 m apart in air, then moved to 0.60 m apart. a) Calculate the force at 0.30 m. b) Calculate the new force at 0.60 m. c) Explain why the force changes even though the charges remain unchanged.",
      "dap": "a) F = 9 × 10⁹ × 8.0 × 10⁻⁶ × 2.0 × 10⁻⁶/0.30² = 1.6 N (attractive). b) The distance is doubled, so F' = 1.6/4 = 0.40 N. c) The force is inversely proportional to the square of the distance."
     },
     {
      "loai": "tinh",
      "de": "Two point charges 0.20 m apart exert a force of 5.4 N on each other. Without a full calculation, find the new force when: a) the distance is doubled; b) both charges are doubled, the distance is unchanged; c) both charges are doubled and the distance is also doubled.",
      "dap": "a) 5.4/4 = 1.35 N. b) 5.4 × 4 = 21.6 N. c) 5.4 × 4/4 = 5.4 N (unchanged)."
     },
     {
      "loai": "tinh",
      "de": "Two point charges are 0.50 m apart in air. One charge is +5.0 μC; the force between them is 1.8 N. a) Calculate the magnitude of the unknown charge. b) State its sign if the charges repel. c) State its sign if they attract.",
      "dap": "a) |q₂| = F r²/(k|q₁|) = 1.8 × 0.50²/(9 × 10⁹ × 5.0 × 10⁻⁶) = 1.0 × 10⁻⁵ C = 10 μC. b) Positive. c) Negative."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why Coulomb's law is only valid when the charged objects can be treated as point charges. Can you use it to calculate the force between the rubbed rulers in the first experiment?",
      "dap": "In the law, r is one single distance between two points. For large objects, the charges are spread out and different parts are at different distances, so there is no single r. The rulers are long and close together, so Coulomb's law cannot be used directly for them."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 16, Lesson 16 – Electric charge, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu (tài liệu mất giá trị điện tích – tự chọn 2,5·10⁻⁷ C) và 4 câu hỏi của tài liệu (đã kiểm tra: 0,90 N; 1,6 N và 0,40 N; 1,35 N, 21,6 N, 5,4 N; 10 μC); thêm câu chọn, nối cột, điền khuyết, đúng/sai (theo ví dụ trang tóm tắt: 0,6 N)."
   },
   "docCongThuc": [
    [
     "F = k|q₁q₂|/r²",
     "F equals k times the modulus of q one q two, over r squared",
     "The electric force between two point charges in a vacuum."
    ],
    [
     "k = 1/(4πε₀) ≈ 9 × 10⁹ N m²/C²",
     "k equals one over four pi epsilon nought, about nine times ten to the nine newton metres squared per coulomb squared",
     "The constant in Coulomb's law."
    ],
    [
     "ε₀ ≈ 8.85 × 10⁻¹² C²/(N m²)",
     "epsilon nought is about eight point eight five times ten to the minus twelve",
     "The permittivity of free space (electric constant)."
    ],
    [
     "F = k|q₁q₂|/(εr²)",
     "F equals k q one q two over epsilon r squared",
     "In a dielectric with dielectric constant epsilon, the force is epsilon times smaller."
    ],
    [
     "e = 1.6 × 10⁻¹⁹ C",
     "e equals one point six times ten to the minus nineteen coulombs",
     "The size of the charge of an electron or a proton."
    ],
    [
     "F ∝ 1/r²",
     "F is inversely proportional to r squared",
     "Double the distance, a quarter of the force."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được hai loại điện tích, quy ước dấu và tương tác cùng dấu đẩy, trái dấu hút; biểu diễn đúng vectơ lực.",
      "en": "States the two kinds of charge, the sign convention and that like charges repel, unlike charges attract; draws force vectors correctly."
     },
     {
      "vi": "Phát biểu và viết đúng biểu thức định luật Coulomb, nêu tên, đơn vị các đại lượng; biết điều kiện điện tích điểm.",
      "en": "States and writes Coulomb's law correctly with the names and units of the quantities; knows the point-charge condition."
     },
     {
      "vi": "Vận dụng định luật Coulomb tính lực, lập luận tỉ lệ, tìm vị trí cân bằng; giải thích sơn tĩnh điện, máy lọc bụi.",
      "en": "Uses Coulomb's law to calculate forces, reason with proportions and find a balance position; explains electrostatic painting and dust filters."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: charge, positive/negative charge, electric force, point charge, permittivity of free space, attract, repel.",
      "en": "Uses the key words correctly: charge, positive/negative charge, electric force, point charge, permittivity of free space, attract, repel."
     },
     {
      "vi": "Đọc được biểu thức “F equals k q one q two over r squared”; nói câu tỉ lệ “If the distance is doubled, …”.",
      "en": "Reads “F equals k q one q two over r squared” aloud; says proportion sentences such as “If the distance is doubled, …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “Like charges …, unlike charges …”.",
      "en": "Complete: “Like charges …, unlike charges …”."
     },
     {
      "vi": "Khoảng cách giữa hai điện tích điểm giảm 3 lần thì lực điện thay đổi thế nào? (Đáp số: tăng 9 lần)",
      "en": "The distance between two point charges is reduced 3 times. How does the force change? (Answer: 9 times larger)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của point charge và electric force.",
      "en": "Give the Vietnamese meaning of point charge and electric force."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Lực giữa các vật nhiễm điện phụ thuộc vào gì? (7 phút)",
     "en": "Activity 1. Warm-up: what does the force between charged objects depend on? (7 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Dự đoán – quan sát – giải thích; trao đổi cặp đôi",
     "en": "Predict – observe – explain; pair discussion"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; ôn sự nhiễm điện; dự đoán lực điện phụ thuộc khoảng cách.",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; review charging; predict how the force depends on distance."
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.1.NC1b, 2.4.NC1a, 3.1.NC1a, AI NLc, NLd; bảng từ vựng Lesson 16; thử cọ xát thước nhựa hút giấy vụn; câu hỏi mở đầu SGK tr.61; ô chữ 6 hàng, từ khoá CHARGE.",
     "en": "Objectives; digital skills and AI goals; the Lesson 16 vocabulary list; rubbing a ruler to pick up paper; the opening question on p.61; a 6-row crossword with the keyword CHARGE."
    },
    "sanPham": {
     "vi": "Câu trả lời “vật nhiễm điện hút được vật nhẹ”; dự đoán “khoảng cách tăng thì lực giảm”; từ khoá CHARGE.",
     "en": "The answer “a charged object attracts light objects”; the prediction “greater distance, smaller force”; the keyword CHARGE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu chương, bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm, GV đọc mẫu từ khó (slide 4); yêu cầu cọ xát thước nhựa đưa gần giấy vụn, nêu câu hỏi SGK (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the chapter, the lesson, the objectives and digital/AI goals (slides 1–3); T hands out the vocabulary list, Ss read silently, T models difficult words (slide 4); Ss rub a ruler and hold it near paper, T asks the textbook question (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we start Chapter Three: the electric field.",
        "Chào cả lớp. Hôm nay ta bắt đầu Chương III: Điện trường."
       ],
       [
        "Rub the ruler on your hair and bring it near the paper.",
        "Cọ thước vào tóc rồi đưa lại gần giấy."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; làm thí nghiệm theo cặp, ghi dự đoán; các đội giải ô chữ.",
      "en": "Ss read the list and repeat after T; they do the experiment in pairs and write a prediction; teams solve the crossword.",
      "noi": [
       [
        "Listen and repeat: charge, electric force, point charge.",
        "Nghe và nhắc lại: charge, electric force, point charge."
       ]
      ]
     },
     "baoCao": {
      "vi": "Vài học sinh nêu cách nhận biết vật nhiễm điện và dự đoán; đội đoán đúng từ khoá được cộng điểm.",
      "en": "Some Ss say how to tell that an object is charged and give their predictions; the team that finds the keyword gets points.",
      "noi": [
       [
        "Is the pull stronger or weaker when the ruler is further away?",
        "Thước ở xa thì lực hút mạnh hơn hay yếu hơn?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lực điện giảm khi khoảng cách tăng – nhưng giảm theo quy luật nào? Ghi dự đoán lên góc bảng, dẫn vào bài.",
      "en": "T concludes: the electric force gets weaker with distance – but by what rule? T writes the predictions in the corner of the board and leads into the lesson.",
      "noi": [
       [
        "The force gets weaker. Today we find the exact rule.",
        "Lực yếu đi. Hôm nay ta tìm quy luật chính xác."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu lực hút và lực đẩy giữa các điện tích (15 phút)",
     "en": "Activity 2.1. Attraction and repulsion between charges (15 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Dạy học hợp tác; HS tự thử với thước nhựa, GV làm thí nghiệm biểu diễn",
     "en": "Cooperative learning; Students try it with a plastic ruler, Teacher demonstration experiment"
    },
    "mucTieu": {
     "vi": "Nêu được hai loại điện tích, quy ước dấu; cùng dấu đẩy, trái dấu hút; biểu diễn được vectơ lực tương tác, tổng hợp lực cho ba điện tích ở đỉnh tam giác đều.",
     "en": "State the two kinds of charge and the sign convention; like charges repel, unlike charges attract; draw the force vectors and add forces for three charges on an equilateral triangle."
    },
    "noiDung": {
     "vi": "Thí nghiệm Hình 16.1 (thanh nhựa A, B, thuỷ tinh C), CH1–CH3; kết luận; Hình 16.2 (CH4); CH5 tam giác đều; mô phỏng PhET quả bóng bay và tĩnh điện.",
     "en": "The experiment in Figure 16.1 (plastic rods A, B, glass rod C), Q1–Q3; the conclusion; Figure 16.2 (Q4); Q5 on the equilateral triangle; the PhET balloon simulation."
    },
    "sanPham": {
     "vi": "Trả lời CH1–CH5; kết luận về hai loại điện tích; hình vẽ vectơ lực (giấy hoặc phần mềm); giải thích sự nhiễm điện do cọ xát bằng dịch chuyển electron.",
     "en": "Answers to Q1–Q5; the conclusion on two kinds of charge; force-vector drawings (on paper or software); an explanation of charging by electron transfer."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4, phát dụng cụ, giao làm thí nghiệm Hình 16.1 và trả lời CH1–CH3 (slide 7); giao vẽ vectơ lực CH4, CH5 (slide 8–9); mở mô phỏng PhET (slide 10).",
      "en": "T makes groups of 4, hands out the kits and asks Ss to do the experiment in Figure 16.1 and answer Q1–Q3 (slide 7); T asks Ss to draw the force vectors for Q4, Q5 (slides 8–9); T opens the PhET simulation (slide 10).",
      "noi": [
       [
        "Work in groups of four. Rub rod A with wool and hang it on the thread.",
        "Làm nhóm bốn. Cọ thanh A bằng len và treo lên dây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các nhóm làm thí nghiệm, quan sát A quay ra xa B, quay lại gần C; thảo luận câu hỏi; vẽ vectơ lực trên bảng phụ; theo dõi mô phỏng.",
      "en": "Groups do the experiment, see A turn away from B and towards C; they discuss the questions, draw force vectors on mini-boards and watch the simulation.",
      "noi": [
       [
        "Look! Rod A turns away. They repel each other.",
        "Nhìn kìa! Thanh A quay ra xa. Chúng đẩy nhau."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời CH1–CH3, lên bảng vẽ vectơ lực; học sinh khác nhận xét.",
      "en": "Group speakers answer Q1–Q3 and draw the vectors on the board; other Ss comment.",
      "noi": [
       [
        "Group two, please report. Why do A and C attract?",
        "Mời nhóm hai báo cáo. Vì sao A và C hút nhau?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hai loại điện tích (thuỷ tinh – lụa: dương; nhựa – len: âm); cùng dấu đẩy, trái dấu hút; hai lực cùng phương, ngược chiều, cùng độ lớn; electron dịch chuyển khi cọ xát.",
      "en": "T concludes: two kinds of charge (glass–silk: positive; plastic–wool: negative); like charges repel, unlike attract; the two forces are along the same line, opposite and equal; electrons move when objects are rubbed.",
      "noi": [
       [
        "Like charges repel; unlike charges attract.",
        "Cùng dấu đẩy nhau; trái dấu hút nhau."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tìm hiểu định luật Coulomb (23 phút)",
     "en": "Activity 2.2. Coulomb's law (23 min)"
    },
    "slide": [
     11,
     17
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Giải quyết vấn đề: phân tích bảng số liệu để tìm quy luật",
     "en": "Problem solving: analysing a data table to find the pattern"
    },
    "mucTieu": {
     "vi": "Dự đoán và đề xuất phương án kiểm tra sự phụ thuộc của lực vào khoảng cách; nêu được đơn vị điện tích, khái niệm điện tích điểm. Phát biểu được định luật Coulomb; viết được biểu thức, nêu tên và đơn vị các đại lượng; kiểm chứng bằng mô phỏng; vận dụng lập luận tỉ lệ. Vận dụng định luật Coulomb tính lực theo 3 bước; dùng tỉ lệ để suy ra lực khi thay đổi khoảng cách, điện tích.",
     "en": "Predict and plan a test of how the force depends on distance; state the unit of charge and the meaning of a point charge. State Coulomb's law; write the equation with the names and units of the quantities; test it with a simulation; reason with proportions. Use Coulomb's law to calculate a force in 3 steps; use proportions to find the force when the distance or charge changes."
    },
    "noiDung": {
     "vi": "Câu hỏi SGK tr.62 (đề xuất phương án); đơn vị culông, e = 1,6·10⁻¹⁹ C, μC, nC; điện tích điểm. Cân xoắn (Hình 16.4); phát biểu định luật; F = k|q₁q₂|/r², k = 1/(4πε₀) = 9·10⁹ N·m²/C²; Em có biết (hằng số điện môi ε); mô phỏng PhET Coulomb's Law; câu hỏi 1–3 SGK tr.63. Hai quả cầu 9,45·10⁻⁷ C cách 10 cm: a) 0,8 N; b) 20 cm: 0,2 N; c) một điện tích giảm nửa: 0,4 N.",
     "en": "The question on p.62 (plan an experiment); the coulomb, e = 1.6 × 10⁻¹⁹ C, μC, nC; point charges. The torsion balance (Figure 16.4); the statement of the law; F = k|q₁q₂|/r², k = 1/(4πε₀) = 9 × 10⁹ N m²/C²; the dielectric constant ε; the PhET Coulomb's Law simulation; questions 1–3 on p.63. Two spheres of 9.45 × 10⁻⁷ C, 10 cm apart: a) 0.8 N; b) 20 cm: 0.2 N; c) one charge halved: 0.4 N."
    },
    "sanPham": {
     "vi": "Phương án thí nghiệm 3 bước của nhóm (Padlet/giấy A3); định nghĩa điện tích điểm; câu trả lời câu hỏi nhanh. Phát biểu và biểu thức định luật trong vở; bảng số liệu F – r từ mô phỏng; đáp án câu 2 (tăng 2,25 lần), câu 3 (0,9 N, vectơ 2,25 cm). Lời giải ý a trên bảng con; đáp số b, c bằng lập luận tỉ lệ.",
     "en": "Each group's 3-step plan (Padlet/A3 paper); the definition of a point charge; answers to the quick question. The law and its equation in notebooks; an F–r data table from the simulation; answers to question 2 (2.25 times larger) and question 3 (0.9 N, 2.25 cm arrows). The solution to part a on mini-boards; answers to b and c by reasoning with proportions."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu câu hỏi SGK tr.62, yêu cầu nhóm viết phương án lên Padlet/giấy (slide 11); yêu cầu đọc SGK mục II.1 (slide 12). GV giới thiệu cân xoắn, yêu cầu đọc phát biểu định luật (slide 13), viết biểu thức và bảng đại lượng (slide 14); giao làm mô phỏng theo cặp (slide 15) và câu hỏi 1–3 (slide 16). GV chiếu đề, yêu cầu giải ý a trên bảng con, ý b, c không tính lại mà dùng tỉ lệ.",
      "en": "T asks the question on p.62 and asks groups to write a plan on Padlet or paper (slide 11); Ss read section II.1 (slide 12). T introduces the torsion balance and asks Ss to read the law (slide 13), to write the equation and the table (slide 14); pairs use the simulation (slide 15) and answer questions 1–3 (slide 16). T shows the problem and asks Ss to solve part a on mini-boards, and parts b and c with proportions, without recalculating.",
      "noi": [
       [
        "Write your plan on the group Padlet in three steps.",
        "Viết phương án lên Padlet của nhóm thành ba bước."
       ],
       [
        "Read it with me: F equals k times the modulus of q one q two, over r squared.",
        "Đọc cùng thầy/cô: F bằng k nhân trị tuyệt đối q₁q₂ chia r bình phương."
       ],
       [
        "Solve part a on the mini-board. Hold it up when you finish.",
        "Giải ý a trên bảng con. Làm xong giơ lên."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận, viết phương án (giữ điện tích không đổi, thay đổi khoảng cách, đo góc lệch); cá nhân đọc SGK, làm câu hỏi nhanh. Học sinh ghi bài, dùng máy tính kiểm tra k = 1/(4πε₀); làm mô phỏng, ghi F ở r = 2, 4, 6 cm; làm câu hỏi cá nhân rồi kiểm tra chéo. Học sinh đổi đơn vị, thay số, ghi đơn vị; thảo luận cặp ý b, c.",
      "en": "Groups discuss and write a plan (keep the charges constant, change the distance, measure the angle); Ss read the book and answer the quick question. Ss take notes and check k = 1/(4πε₀) with a calculator; they use the simulation, record F at r = 2, 4, 6 cm; they answer the questions alone, then check in pairs. Ss convert units, substitute and write the unit; they discuss parts b and c in pairs.",
      "noi": [
       [
        "Which quantities must stay the same?",
        "Đại lượng nào phải giữ không đổi?"
       ],
       [
        "Double the distance. What happens to the force?",
        "Tăng gấp đôi khoảng cách. Lực thay đổi thế nào?"
       ],
       [
        "Change centimetres into metres first.",
        "Đổi xentimét ra mét trước."
       ]
      ]
     },
     "baoCao": {
      "vi": "1–2 nhóm trình bày phương án; học sinh nêu định nghĩa điện tích điểm và chọn đáp án. Học sinh đọc to định luật bằng tiếng Anh; cặp báo cáo số liệu mô phỏng; lên bảng giải câu 2, vẽ câu 3. Học sinh giơ bảng; 1 em trình bày bằng tiếng Anh 3 bước.",
      "en": "1–2 groups present their plans; Ss state the definition of a point charge and choose an answer. Ss read the law aloud in English; pairs report the simulation data; Ss solve question 2 and draw question 3 on the board. Ss hold up their boards; one student presents the 3 steps in English.",
      "noi": [
       [
        "Which pair can be treated as point charges?",
        "Cặp nào có thể coi là điện tích điểm?"
       ],
       [
        "What do you notice about the force when r doubles?",
        "Em nhận thấy gì về lực khi r tăng gấp đôi?"
       ],
       [
        "Step one, step two, step three – please explain.",
        "Bước một, hai, ba – em giải thích nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đơn vị C, ước μC, nC; điện tích điểm; khoảng cách đo giữa tâm các quả cầu; dẫn sang thí nghiệm cân xoắn của Coulomb. GV chốt định luật Coulomb, ý nghĩa dấu trị tuyệt đối, cách xác định chiều lực; trong điện môi lực giảm ε lần; dự đoán đầu bài đúng và chính xác hơn: F ∝ 1/r². GV chốt quy trình 3 bước và lỗi thường gặp (quên đổi cm → m, quên bình phương r).",
      "en": "T concludes: the unit C, μC and nC; point charges; distances are measured between the centres; T leads into Coulomb's torsion balance. T concludes: Coulomb's law, the meaning of the modulus, how to find the direction; in a dielectric the force is ε times smaller; the warm-up prediction was right, and more exactly F ∝ 1/r². T concludes with the 3-step method and common mistakes (forgetting cm → m, forgetting to square r).",
      "noi": [
       [
        "Coulomb found a clever way to measure tiny forces.",
        "Coulomb đã tìm ra cách đo những lực rất nhỏ."
       ],
       [
        "Double the distance, a quarter of the force.",
        "Khoảng cách gấp đôi, lực còn một phần tư."
       ],
       [
        "Don't forget to square the distance.",
        "Đừng quên bình phương khoảng cách."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (30 phút)",
     "en": "Activity 3. Practice (30 min)"
    },
    "slide": [
     18,
     22
    ],
    "tiet": 2,
    "phut": 30,
    "phuongPhap": {
     "vi": "Cá nhân, rồi theo nhóm; thẻ chọn đáp án A, B, C, D để GV biết ngay cả lớp hiểu đến đâu",
     "en": "Individual, then in groups; A–B–C–D answer cards so the teacher sees at once how well the class understands"
    },
    "mucTieu": {
     "vi": "Vận dụng định luật Coulomb giải thích thực tế, nhận biết điều kiện áp dụng, tính lực trong nguyên tử, tìm vị trí điện tích chịu lực tổng hợp bằng 0. Mô tả cấu trúc hệ thống mô phỏng (đầu vào – mô hình – đầu ra); dùng định luật Coulomb đánh giá dự đoán của AI (NLc, NLd). Củng cố tương tác điện, thuyết electron, định luật Coulomb, bảo toàn điện tích qua trắc nghiệm nhanh.",
     "en": "Use Coulomb's law to explain real situations, recognise when it applies, calculate the force in an atom and find where a charge feels zero net force. Describe a simulation system (input – model – output); use Coulomb's law to judge an AI prediction (NLc, NLd). Consolidate electric interaction, electron theory, Coulomb's law and charge conservation through quick quizzes."
    },
    "noiDung": {
     "vi": "Bài luyện tập 1–4 SGK: tách trang sách, điều kiện điện tích điểm, lực trong nguyên tử hydrogen (9,2·10⁻⁸ N; so với lực hấp dẫn), vị trí q₃ (x ≈ 0,344 m). Sơ đồ khối; bảng dự đoán của “trợ lý AI” với q₁ = q₂ = 1 μC, r = 0,10; 0,20; 0,30 m; phát hiện hàng sai (0,45 N thay vì 0,225 N). 8 hộp quà từ trắc nghiệm trong PPT của thầy; 7 câu đúng/sai.",
     "en": "Practice problems 1–4: separating book pages, the point-charge condition, the force in a hydrogen atom (9.2 × 10⁻⁸ N; compared with gravity), the position of q₃ (x ≈ 0.344 m). The block diagram; the “AI assistant” table for q₁ = q₂ = 1 μC, r = 0.10, 0.20, 0.30 m; finding the wrong row (0.45 N instead of 0.225 N). 8 mystery boxes from the teacher's quiz; 7 true/false statements."
    },
    "sanPham": {
     "vi": "Câu trả lời 1, 2; lời giải 3 (9,2·10⁻⁸ N) và 4 (cách q₂ 34,4 cm, ngoài đoạn q₁q₂). Sơ đồ khối trong vở; bảng đã điền; kết luận “AI dùng nhầm F ∝ 1/r”. Đáp án và giải thích ngắn; bảng điểm các đội.",
     "en": "Answers to 1 and 2; solutions to 3 (9.2 × 10⁻⁸ N) and 4 (34.4 cm from q₂, outside the segment). A block diagram in notebooks; the completed table; the conclusion “the AI used F ∝ 1/r by mistake”. Answers with short explanations; the team scoreboard."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bài 1, 2 thảo luận cặp, bài 3 cá nhân (slide 18); bài 4 theo nhóm, yêu cầu vẽ lực trước (slide 19). GV giới thiệu sơ đồ khối, giao điền bảng bằng máy tính cầm tay (không cần mạng). GV phổ biến luật: đội chọn hộp, 30 giây thảo luận, trả lời tiếng Anh +2, tiếng Việt +1; đúng/sai 15 giây mỗi câu.",
      "en": "T asks pairs to discuss 1 and 2, individuals to solve 3 (slide 18), and groups to solve 4, drawing the forces first (slide 19). T shows the block diagram and asks Ss to fill in the table with calculators (no Internet needed). T explains the rules: a team chooses a box, has 30 seconds to discuss, +2 for English, +1 for Vietnamese; 15 seconds for each true/false statement.",
      "noi": [
       [
        "Draw the forces on q₃ before you write any equation.",
        "Vẽ các lực lên q₃ trước khi viết phương trình."
       ],
       [
        "Here is an AI assistant's prediction. Let's check it with Coulomb's law.",
        "Đây là dự đoán của một trợ lý AI. Cùng kiểm tra bằng định luật Coulomb."
       ],
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm bài; GV hỗ trợ nhóm yếu lập luận vị trí q₃ (ở giữa hai lực cùng chiều). Học sinh tính F, so sánh, tìm hàng sai và đoán quy luật AI đã dùng. Các đội chọn hộp, thảo luận, trả lời; cả lớp giơ thẻ đúng/sai.",
      "en": "Ss work; T helps weaker groups reason about the position of q₃ (between the charges both forces point the same way). Ss calculate F, compare, find the wrong row and guess the rule the AI used. Teams choose boxes, discuss and answer; the whole class holds up true/false cards.",
      "noi": [
       [
        "Between the charges, which way do the two forces point?",
        "Ở giữa hai điện tích, hai lực hướng thế nào?"
       ],
       [
        "Fill in the table with your calculator.",
        "Dùng máy tính cầm tay điền vào bảng."
       ],
       [
        "Hold up your cards now!",
        "Giơ thẻ lên nào!"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trình bày bài 3, 4 trên bảng; lớp nhận xét. Học sinh nêu hàng sai và giải thích bằng tiếng Anh. Đại diện đội trả lời và giải thích; GV mở đáp án.",
      "en": "Ss present problems 3 and 4 on the board; the class comments. Ss name the wrong row and explain it in English. Team speakers answer and explain; T shows the answer.",
      "noi": [
       [
        "Can you explain why q₃ is closer to q₂?",
        "Em giải thích vì sao q₃ gần q₂ hơn được không?"
       ],
       [
        "Which row is wrong? Why?",
        "Hàng nào sai? Vì sao?"
       ],
       [
        "Explain your answer in one sentence.",
        "Giải thích bằng một câu."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: lực điện trong nguyên tử lớn hơn lực hấp dẫn khoảng 10³⁹ lần; bài toán cân bằng: hai lực cùng phương, ngược chiều, cùng độ lớn. GV chốt: máy tính/AI có thể sai; luôn kiểm tra bằng định luật vật lí; có mạng thì kiểm lại bằng PhET hoặc bảng tính. GV tổng kết điểm, nhắc lại các lỗi hay gặp (r gấp đôi thì lực giảm 4 lần; hai lực luôn bằng nhau).",
      "en": "T concludes: in an atom the electric force is about 10³⁹ times bigger than gravity; for balance, the two forces are along one line, opposite and equal. T concludes: computers and AI can be wrong; always check with the laws of physics; with Internet, check again with PhET or a spreadsheet. T totals the points and repeats common mistakes (double r → a quarter of the force; the two forces are always equal).",
      "noi": [
       [
        "The electric force holds atoms together.",
        "Lực điện giữ cho nguyên tử bền vững."
       ],
       [
        "Computers can be wrong. Physics helps us find the mistake.",
        "Máy tính có thể sai. Vật lí giúp ta tìm ra lỗi."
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
     "vi": "Hoạt động 4. Vận dụng: Ứng dụng của lực tương tác giữa các điện tích (15 phút)",
     "en": "Activity 4. Application: uses of the force between charges (15 min)"
    },
    "slide": [
     23,
     27
    ],
    "tiet": 2,
    "phut": 15,
    "phuongPhap": {
     "vi": "Báo cáo sản phẩm; HS nhận xét chéo theo bảng kiểm",
     "en": "Product presentation; Peer feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Giải thích nguyên tắc sơn tĩnh điện và máy lọc không khí bằng lực hút giữa các điện tích trái dấu. Ôn từ vựng; hệ thống kiến thức; nhận nhiệm vụ dự án nhóm và bài tập về nhà.",
     "en": "Explain electrostatic painting and air purifiers with the attraction between unlike charges. Review the key words; summarise the lesson; receive the group project and homework."
    },
    "noiDung": {
     "vi": "Em có biết (Hình 16.6) và Em có thể (Hình 16.7) SGK tr.64; hai chủ đề định hướng trong PPT của thầy. Ghép thẻ 10 cặp; Em đã học; phiếu ra lớp; dự án Sơn tĩnh điện / Lọc bụi tĩnh điện; nhiệm vụ AI.",
     "en": "Did you know (Figure 16.6) and You can (Figure 16.7) on p.64; the two project topics in the teacher's slides. A 10-pair matching game; the summary; the exit ticket; the electrostatic painting / dust filter project; the AI task."
    },
    "sanPham": {
     "vi": "Lời giải thích 1 phút về Hình 16.7; danh sách ưu điểm của sơn tĩnh điện. Kết quả ghép thẻ; phiếu ra lớp; kế hoạch dự án nhóm.",
     "en": "A 1-minute explanation of Figure 16.7; a list of advantages of electrostatic painting. The matching results; exit tickets; group project plans."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 16.6, 16.7, giao giải thích theo cặp. GV tổ chức ghép thẻ, chiếu tổng kết, phát phiếu ra lớp, giao nhiệm vụ về nhà.",
      "en": "T shows Figures 16.6 and 16.7 and asks pairs to explain them. T runs the matching game, shows the summary, hands out exit tickets and sets the homework.",
      "noi": [
       [
        "Explain Figure 16.7 to your partner in one minute.",
        "Giải thích Hình 16.7 cho bạn bên cạnh trong một phút."
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK, quan sát hình, thảo luận. Học sinh ghép thẻ, trả lời phiếu ra lớp, nhóm chọn chủ đề dự án.",
      "en": "Ss read the book, look at the figures and discuss. Ss match the cards, answer the exit ticket and groups choose a project topic.",
      "noi": [
       [
        "Why does the paint stick to the car body?",
        "Vì sao sơn bám vào thân xe?"
       ],
       [
        "Answer the exit ticket on a small piece of paper.",
        "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 cặp trình bày (khuyến khích bằng tiếng Anh). Học sinh nộp phiếu; nhóm báo chủ đề đã chọn.",
      "en": "Two pairs present (in English if possible). Ss hand in the tickets; groups say which topic they chose.",
      "noi": [
       [
        "Who wants to present?",
        "Em nào muốn trình bày?"
       ],
       [
        "Which topic does your group choose?",
        "Nhóm em chọn chủ đề nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt nguyên tắc chung: làm vật (hạt sơn, bụi) nhiễm điện rồi dùng lực hút của điện tích trái dấu để điều khiển chúng. GV nhận xét tiết học, dặn chuẩn bị Bài 17. Khái niệm điện trường.",
      "en": "T concludes the common idea: charge the particles (paint, dust), then use the attraction of unlike charges to control them. T comments on the lesson and asks Ss to prepare Lesson 17. The electric field.",
      "noi": [
       [
        "Charge it, then attract it.",
        "Làm nhiễm điện, rồi hút nó."
       ],
       [
        "Next time: the electric field. Goodbye, class!",
        "Buổi sau: điện trường. Chào cả lớp!"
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
    "vi": "Bài 16. Lực tương tác giữa các điện tích",
    "en": "Lesson 16. Forces between electric charges"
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
      "vi": "Thời lượng: 3 tiết · Tuần 19–20 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Weeks 19–20 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start a new chapter: the electric field.",
     "Chào cả lớp. Hôm nay chúng ta bắt đầu chương mới: Điện trường."
    ],
    [
     "Our first lesson is Lesson 16: Forces between electric charges.",
     "Bài đầu tiên là Bài 16: Lực tương tác giữa các điện tích."
    ],
    [
     "We will rub some rods, watch them attract and repel, and then find the law of the electric force.",
     "Ta sẽ cọ xát vài thanh, quan sát chúng hút và đẩy nhau, rồi tìm định luật của lực điện."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 61, please.",
     "Các em mở sách trang 61."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "electric charge",
     "/ɪˈlektrɪk tʃɑːdʒ/",
     "điện tích"
    ],
    [
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ],
    [
     "force",
     "/fɔːs/",
     "lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dự đoán – quan sát – giải thích; trao đổi cặp đôi — Bài 3 tiết (Phụ lục III: tuần 19–20, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Lực hút và lực đẩy giữa các điện tích, mô phỏng quả bóng bay (slide 1–10). Tiết 2: II. Định luật Coulomb, mô phỏng Coulomb, câu hỏi SGK, bài tập ví dụ (slide 11–17). Tiết 3: luyện tập, năng lực số/AI, trò chơi, vận dụng, củng cố (slide 18–27). Tên tệp PPT của thầy là “Lực tương tác giữa hai điện tích”; tên bài theo SGK là “giữa các điện tích”."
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
       "vi": "**Kiến thức:** Nêu được có hai loại điện tích; các điện tích cùng dấu đẩy nhau, trái dấu hút nhau.",
       "en": "**Knowledge:** State that there are two kinds of charge; like charges repel and unlike charges attract."
      },
      {
       "vi": "**Kiến thức:** Phát biểu được định luật Coulomb và nêu được đơn vị đo điện tích; biết khi nào một vật được coi là điện tích điểm.",
       "en": "**Knowledge:** State Coulomb's law and the unit of charge; know when an object can be treated as a point charge."
      },
      {
       "vi": "**Năng lực:** Sử dụng biểu thức định luật Coulomb tính và mô tả được lực tương tác giữa hai điện tích điểm đặt trong chân không (hoặc không khí); biểu diễn được vectơ lực.",
       "en": "**Skills:** Use Coulomb's law to calculate and describe the force between two point charges in a vacuum (or air); draw the force vectors."
      },
      {
       "vi": "**Phẩm chất:** Hứng thú tìm hiểu ứng dụng của lực điện (sơn tĩnh điện, lọc bụi); trung thực khi quan sát và báo cáo.",
       "en": "**Attitudes:** Be curious about uses of the electric force (electrostatic painting, dust filters); be honest when observing and reporting."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Lực hút và lực đẩy giữa các điện tích · II. Định luật Coulomb · III. Bài tập về định luật Coulomb",
      "en": "Outline: I. Attraction and repulsion between charges · II. Coulomb's law · III. Problems on Coulomb's law"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can calculate the force between two charges.",
     "Cuối bài, các em tính được lực giữa hai điện tích."
    ],
    [
     "You will also explain how electrostatic painting works.",
     "Các em cũng sẽ giải thích được sơn tĩnh điện hoạt động thế nào."
    ]
   ],
   "hoiGV": [
    [
     "What do “attract” and “repel” mean?",
     "“Attract” và “repel” nghĩa là gì?",
     "Attract = pull together (hút); repel = push apart (đẩy)."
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
     "attract",
     "/əˈtrækt/",
     "hút"
    ],
    [
     "repel",
     "/rɪˈpel/",
     "đẩy"
    ],
    [
     "Coulomb's law",
     "/ˈkuːlɒmz lɔː/",
     "định luật Coulomb"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của chương trình (Phụ lục I): “Thảo luận để xác định được lực hút, lực đẩy giữa các điện tích; phát biểu được định luật Coulomb và nêu được đơn vị đo điện tích; sử dụng biểu thức định luật Coulomb tính và mô tả được lực tương tác giữa hai điện tích điểm đặt trong chân không (hoặc không khí)”. Ba mục lớn I, II, III theo PowerPoint của thầy và SGK."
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
         "vi": "Tìm kiếm, lọc hình ảnh, video, mô phỏng về sự hút – đẩy của các điện tích trong thực tế.",
         "en": "Search for and filter images, videos and simulations of charges attracting and repelling in real life."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác (Padlet, Google Docs) để nhóm thảo luận, viết báo cáo phương án kiểm chứng định luật Coulomb.",
         "en": "Suggest online tools (Padlet, Google Docs) for the group to discuss and write a report on how to test Coulomb's law."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo nội dung số: vẽ sơ đồ lực, vectơ lực tương tác giữa hai điện tích điểm bằng phần mềm đồ hoạ hoặc slide.",
         "en": "Create digital content: draw force diagrams and force vectors between two point charges with drawing software or slides."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI hoặc mô phỏng PhET khảo sát quan hệ định lượng giữa lực Coulomb với khoảng cách và độ lớn điện tích; hiểu cách hệ thống xuất đồ thị.",
         "en": "Use AI tools or the PhET simulation to explore how the Coulomb force depends on distance and charge; understand how the system outputs a graph."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng: đầu vào q, r → mô hình định luật Coulomb → đầu ra độ lớn vectơ lực.",
         "en": "Describe a simulation system: input q and r → Coulomb's law model → output the size of the force vector."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: dùng mô hình mô phỏng (có thể tích hợp AI) để dự đoán lực tĩnh điện thay đổi thế nào khi thay đổi dữ liệu đầu vào – và kiểm tra lại dự đoán bằng định luật Coulomb.",
      "en": "AI goal: use a simulation model (possibly AI-based) to predict how the electrostatic force changes when the input changes – and check the prediction with Coulomb's law."
     }
    }
   ],
   "giang": [
    [
     "Today a simulation will be our virtual lab.",
     "Hôm nay mô phỏng sẽ là phòng thí nghiệm ảo của chúng ta."
    ],
    [
     "We put in the charges and the distance, and the computer shows the force.",
     "Ta nhập điện tích và khoảng cách, máy tính hiện lực."
    ],
    [
     "But we always check the computer with the law of physics.",
     "Nhưng ta luôn kiểm tra máy tính bằng định luật vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What are the inputs and the output of a Coulomb's law simulation?",
     "Đầu vào và đầu ra của mô phỏng định luật Coulomb là gì?",
     "Inputs: q₁, q₂, r; output: the force F (đầu vào q₁, q₂, r; đầu ra lực F)."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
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
   "meo": "Bảng ghi đúng mã năng lực số và khung 3439 (NLc, NLd) của Phụ lục III, Bài 16. Hoạt động cụ thể: slide 10 và 15 (mô phỏng PhET – 1.1, NLc), slide 9 và 20 (vẽ sơ đồ lực – 3.1; hệ thống mô phỏng – NLd; kiểm tra dự đoán của AI), slide 11 và 26 (Padlet/Google Docs – 2.4)."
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
        "charge",
        "điện tích",
        "Every object contains positive and negative charges."
       ],
       [
        "positive charge",
        "điện tích dương",
        "A proton carries a positive charge."
       ],
       [
        "negative charge",
        "điện tích âm",
        "An electron has a negative charge."
       ],
       [
        "electric force",
        "lực điện",
        "The electric force between two charges decreases as the distance between them increases."
       ],
       [
        "point charge",
        "điện tích điểm",
        "An object can be treated as a point charge if its size is much smaller than the distance between the charges."
       ],
       [
        "permittivity of free space, ε₀ (electric constant)",
        "hằng số điện",
        "The value of the permittivity of free space is approximately 8.85 × 10⁻¹² F m⁻¹."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Các điện tích cùng dấu đẩy nhau, trái dấu hút nhau.”",
       "en": "Useful language: “Like charges repel; unlike charges attract.”"
      },
      {
       "vi": "Mẫu câu: “Khoảng cách tăng gấp đôi thì lực điện giảm bốn lần.”",
       "en": "Useful language: “If the distance is doubled, the electric force is reduced by a factor of four.”"
      },
      {
       "vi": "Mẫu câu: “Hai quả cầu nhỏ có thể coi là điện tích điểm vì kích thước của chúng rất nhỏ so với khoảng cách giữa chúng.”",
       "en": "Useful language: “The small spheres can be treated as point charges because they are tiny compared with the distance between them.”"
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
     "Listen and repeat: charge, electric force, point charge, permittivity.",
     "Nghe và nhắc lại: charge, electric force, point charge, permittivity."
    ],
    [
     "Keep the list on your desk for the whole lesson.",
     "Để bảng từ trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “điện tích điểm”?",
     "Từ nào có nghĩa là “điện tích điểm”?",
     "Point charge."
    ],
    [
     "Does a proton carry a positive or a negative charge?",
     "Proton mang điện tích dương hay âm?",
     "A positive charge (điện tích dương)."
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
     "charge",
     "/tʃɑːdʒ/",
     "điện tích"
    ],
    [
     "permittivity",
     "/ˌpɜːmɪˈtɪvəti/",
     "độ điện thẩm (ε₀: hằng số điện)"
    ],
    [
     "point charge",
     "/pɔɪnt tʃɑːdʒ/",
     "điện tích điểm"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 16 – Electric charge): bảng 6 từ lấy đúng của Bộ. Phát phiếu từ vựng đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó (permittivity /ˌpɜːmɪˈtɪvəti/, negative /ˈneɡətɪv/); không bắt học thuộc. Cuối bài kiểm tra bằng trò ghép thẻ (slide 24). Lưu ý: trong SGK Việt Nam ε₀ gọi là “hằng số điện”; đơn vị F m⁻¹ (fara trên mét) tương đương C²/(N·m²) – học sinh sẽ gặp fara ở Bài 21."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Lực giữa các vật nhiễm điện phụ thuộc vào gì?",
    "en": "Period 1 · Activity 1. Warm-up: what does the force between charged objects depend on?"
   },
   "tieu": {
    "vi": "Vật nào bị nhiễm điện? Lực điện phụ thuộc vào gì?",
    "en": "Which object is charged? What does the electric force depend on?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Thử ngay:** cọ xát thước nhựa vào tóc (hoặc len) rồi đưa lại gần các mẩu giấy vụn. Vật nào bị nhiễm điện? Làm thế nào để kiểm tra một vật có nhiễm điện hay không?",
      "en": "**Try it:** rub a plastic ruler on your hair (or wool) and hold it near small pieces of paper. Which object is charged? How can we test whether an object is charged?"
     }
    },
    {
     "p": {
      "vi": "**Khởi động (SGK tr.61):** Em đã biết các điện tích cùng dấu đẩy nhau, khác dấu hút nhau. Theo em, độ lớn của lực tương tác giữa hai điện tích phụ thuộc như thế nào vào độ lớn của các điện tích và khoảng cách giữa chúng?",
      "en": "**Warm-up (p.61):** You know that like charges repel and unlike charges attract. How do you think the size of the force between two charges depends on the size of the charges and the distance between them?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em dự đoán: khi đưa hai vật nhiễm điện ra xa nhau hơn thì lực tương tác giữa chúng",
       "en": "Predict: when two charged objects are moved further apart, the force between them"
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
        "vi": "đổi từ hút sang đẩy.",
        "en": "changes from attraction to repulsion."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Lực giảm khi khoảng cách tăng. Giảm theo quy luật nào? – Bài hôm nay sẽ trả lời bằng định luật Coulomb.",
       "en": "The force decreases as the distance increases. But by what rule? Today's lesson answers this with Coulomb's law."
      }
     }
    }
   ],
   "giang": [
    [
     "Rub the ruler on your hair and bring it near the paper. What happens?",
     "Cọ thước vào tóc rồi đưa lại gần giấy. Điều gì xảy ra?"
    ],
    [
     "The ruler is charged, so it attracts the light pieces of paper.",
     "Thước bị nhiễm điện nên hút các mẩu giấy nhẹ."
    ],
    [
     "Now move the ruler further away. Is the pull stronger or weaker?",
     "Giờ đưa thước ra xa hơn. Lực hút mạnh hơn hay yếu hơn?"
    ]
   ],
   "hoiGV": [
    [
     "How can you tell that an object is charged?",
     "Làm sao biết một vật bị nhiễm điện?",
     "It attracts small light objects such as paper (nó hút được các vật nhẹ như giấy vụn)."
    ]
   ],
   "lenh": [
    [
     "Try it with your partner, please.",
     "Thử cùng bạn bên cạnh nhé."
    ],
    [
     "Write down your prediction.",
     "Ghi lại dự đoán của em."
    ]
   ],
   "tu": [
    [
     "rub",
     "/rʌb/",
     "cọ xát"
    ],
    [
     "charged",
     "/tʃɑːdʒd/",
     "nhiễm điện, tích điện"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide “THÍ NGHIỆM”: Qua thí nghiệm, vật nào bị nhiễm điện? Để kiểm tra một vật có bị nhiễm điện hay không ta làm như thế nào?) và câu hỏi mở đầu SGK tr.61. Chuẩn bị thước nhựa, giấy vụn cho mỗi bàn; trời nồm ẩm thí nghiệm khó thành công – lau khô thước, cọ mạnh và nhanh. Ghi dự đoán của học sinh lên góc bảng để quay lại ở slide 13."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Lực giữa các vật nhiễm điện phụ thuộc vào gì?",
    "en": "Period 1 · Activity 1. Warm-up: what does the force between charged objects depend on?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "CHARGE",
      "hang": [
       {
        "dap": "COULOMB",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị điện tích trong hệ SI, mang tên một nhà vật lí người Pháp.",
         "en": "The SI unit of charge, named after a French physicist."
        }
       },
       {
        "dap": "LIGHTNING",
        "vt": 3,
        "goiY": {
         "vi": "Tia lửa điện khổng lồ giữa đám mây và mặt đất khi trời giông (tiếng Anh).",
         "en": "A giant electric spark between a cloud and the ground in a storm."
        }
       },
       {
        "dap": "ATTRACT",
        "vt": 0,
        "goiY": {
         "vi": "Hai điện tích trái dấu thì … nhau (hút).",
         "en": "Unlike charges … each other."
        }
       },
       {
        "dap": "REPEL",
        "vt": 0,
        "goiY": {
         "vi": "Hai điện tích cùng dấu thì … nhau (đẩy).",
         "en": "Like charges … each other."
        }
       },
       {
        "dap": "GLASS",
        "vt": 0,
        "goiY": {
         "vi": "Thanh … (thuỷ tinh) cọ xát với lụa thì nhiễm điện dương.",
         "en": "A rod made of this material becomes positive when rubbed with silk."
        }
       },
       {
        "dap": "ELECTRON",
        "vt": 0,
        "goiY": {
         "vi": "Hạt mang điện tích âm −1,6·10⁻¹⁹ C chuyển động quanh hạt nhân.",
         "en": "The particle with a charge of −1.6 × 10⁻¹⁹ C that moves around the nucleus."
        }
       }
      ],
      "loiKet": {
       "vi": "CHARGE – điện tích: nhân vật chính của Chương III. Điện trường.",
       "en": "CHARGE – the main character of Chapter III. Electric field."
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
     "CHARGE (điện tích)."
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
     "lightning",
     "/ˈlaɪtnɪŋ/",
     "tia sét"
    ],
    [
     "glass",
     "/ɡlɑːs/",
     "thuỷ tinh"
    ],
    [
     "silk",
     "/sɪlk/",
     "lụa"
    ]
   ],
   "meo": "Trò chơi khởi động (phần thêm theo kết cấu bài giảng VL10/VL12): ôn sự nhiễm điện (KHTN 8) và giới thiệu các từ attract, repel, coulomb. Hàng LIGHTNING: chữ thứ 4 (H) là chữ của từ khoá."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu lực hút và lực đẩy giữa các điện tích",
    "en": "Period 1 · Activity 2.1. Attraction and repulsion between charges"
   },
   "tieu": {
    "vi": "Thí nghiệm: thanh nhựa, thanh thuỷ tinh",
    "en": "Experiment: plastic rods and a glass rod"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai16/thi-nghiem.svg",
        "w": 800,
        "h": 400,
        "alt": "Thanh nhựa A treo bằng dây; thanh nhựa B đẩy A, thanh thuỷ tinh C hút A",
        "chu": {
         "vi": "Hình 16.1 (vẽ lại): a) A và B đẩy nhau; b) A và C hút nhau.",
         "en": "Figure 16.1 (redrawn): a) A and B repel; b) A and C attract."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Treo thanh nhựa A bằng dây chỉ, cọ xát một đầu bằng len.",
          "en": "Hang plastic rod A on a thread and rub one end with wool."
         },
         {
          "vi": "a) Cọ xát thanh nhựa B với len, đưa lại gần đầu đã cọ xát của A.",
          "en": "a) Rub plastic rod B with wool and bring it near the rubbed end of A."
         },
         {
          "vi": "b) Cọ xát thanh thuỷ tinh C với lụa, đưa lại gần đầu đã cọ xát của A.",
          "en": "b) Rub glass rod C with silk and bring it near the rubbed end of A."
         }
        ],
        "so": true
       },
       {
        "p": {
         "vi": "**CH1.** Vì sao A và B lại đẩy nhau? **CH2.** Vì sao A và C lại hút nhau? **CH3.** Làm thế nào để biết một vật bị nhiễm điện?",
         "en": "**Q1.** Why do A and B repel? **Q2.** Why do A and C attract? **Q3.** How can we tell that an object is charged?"
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai thanh nhựa A, B cùng cọ xát vào len rồi đẩy nhau vì",
       "en": "Plastic rods A and B, both rubbed with wool, repel each other because"
      },
      "chon": [
       {
        "vi": "chúng nhiễm điện cùng loại.",
        "en": "they have the same kind of charge."
       },
       {
        "vi": "chúng nhiễm điện khác loại.",
        "en": "they have different kinds of charge."
       },
       {
        "vi": "chỉ một thanh bị nhiễm điện.",
        "en": "only one rod is charged."
       },
       {
        "vi": "lực hấp dẫn giữa hai thanh.",
        "en": "of the gravitational force between them."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A, B làm cùng chất, cọ xát cùng vật nên nhiễm điện cùng loại → đẩy nhau. A (nhựa) và C (thuỷ tinh) nhiễm điện khác loại → hút nhau. Vật nhiễm điện hút được vật nhẹ, hoặc đẩy một vật đã biết nhiễm điện cùng loại.",
       "en": "A and B are made of the same material and rubbed with the same cloth, so they get the same kind of charge → they repel. A (plastic) and C (glass) get different kinds of charge → they attract. A charged object attracts light objects, or repels an object known to have the same charge."
      }
     }
    }
   ],
   "giang": [
    [
     "First, rub one end of rod A with wool and hang it on the thread.",
     "Đầu tiên, cọ một đầu thanh A bằng len rồi treo lên dây."
    ],
    [
     "Bring rod B near it. Look! Rod A turns away. They repel each other.",
     "Đưa thanh B lại gần. Nhìn kìa! Thanh A quay ra xa. Chúng đẩy nhau."
    ],
    [
     "Now bring the glass rod near it. Rod A turns towards it. They attract each other.",
     "Giờ đưa thanh thuỷ tinh lại gần. Thanh A quay lại gần. Chúng hút nhau."
    ],
    [
     "Discuss Questions 1 to 3 with your group.",
     "Thảo luận câu hỏi 1 đến 3 với nhóm."
    ]
   ],
   "hoiGV": [
    [
     "Why do rods A and B repel?",
     "Vì sao thanh A và B đẩy nhau?",
     "They have the same kind of charge (nhiễm điện cùng loại)."
    ],
    [
     "Why do rod A and rod C attract?",
     "Vì sao thanh A và thanh C hút nhau?",
     "They have different kinds of charge (nhiễm điện khác loại)."
    ],
    [
     "How can you tell that an object is charged?",
     "Làm sao biết một vật bị nhiễm điện?",
     "It attracts small light objects (hút được vật nhẹ)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. You have four minutes.",
     "Làm nhóm bốn người. Các em có bốn phút."
    ],
    [
     "Group two, please report.",
     "Mời nhóm hai báo cáo."
    ]
   ],
   "tu": [
    [
     "wool",
     "/wʊl/",
     "len"
    ],
    [
     "thread",
     "/θred/",
     "sợi chỉ"
    ],
    [
     "turn away",
     "/tɜːn əˈweɪ/",
     "quay ra xa"
    ],
    [
     "glass rod",
     "/ɡlɑːs rɒd/",
     "thanh thuỷ tinh"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dạy học hợp tác; HS tự thử với thước nhựa, GV làm thí nghiệm biểu diễn — Theo PowerPoint của thầy (slide thí nghiệm, CH1–CH3 và trả lời) và SGK tr.61, Hình 16.1. PPT viết “lên chúng đẩy nhau” – đã sửa “nên”. Nếu đủ dụng cụ, các nhóm làm thật (dây treo nhẹ, cọ mạnh); nếu không, GV làm biểu diễn hoặc dùng mô phỏng slide 10. Trả lời CH3 của PPT (“hút được các vật nhẹ”) được bổ sung cách thứ hai: đẩy một vật đã biết nhiễm điện cùng loại."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu lực hút và lực đẩy giữa các điện tích",
    "en": "Period 1 · Activity 2.1. Attraction and repulsion between charges"
   },
   "tieu": {
    "vi": "Hai loại điện tích. Biểu diễn lực tương tác",
    "en": "Two kinds of charge. Drawing the forces"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Có **hai loại điện tích** trái dấu. Điện tích xuất hiện ở thanh thuỷ tinh khi cọ xát vào lụa được quy ước là **điện tích dương**; ở thanh nhựa khi cọ xát vào len là **điện tích âm**.",
       "en": "There are **two kinds of charge** with opposite signs. The charge on a glass rod rubbed with silk is called **positive**; the charge on a plastic rod rubbed with wool is called **negative**."
      },
      {
       "vi": "Các điện tích **cùng dấu đẩy nhau**; các điện tích **trái dấu hút nhau**.",
       "en": "**Like charges repel**; **unlike charges attract**."
      },
      {
       "vi": "Lực hút, đẩy giữa các điện tích gọi chung là **lực tương tác giữa các điện tích** (gọi tắt là **lực điện**).",
       "en": "The attractive and repulsive forces between charges are called **forces between charges** (in short, **electric forces**)."
      }
     ]
    },
    {
     "hinh": "vl11-bai16/vecto-luc.svg",
     "w": 800,
     "h": 380,
     "alt": "Vectơ lực giữa hai điện tích: hai điện tích dương đẩy, hai điện tích âm đẩy, trái dấu hút",
     "chu": {
      "vi": "Hình 16.2 (CH4): a) (+, +) đẩy; b) (−, −) đẩy; c) (+, −) hút.",
      "en": "Figure 16.2 (Q4): a) (+, +) repel; b) (−, −) repel; c) (+, −) attract."
     }
    }
   ],
   "giang": [
    [
     "There are two kinds of charge: positive and negative.",
     "Có hai loại điện tích: dương và âm."
    ],
    [
     "Like charges repel; unlike charges attract.",
     "Cùng dấu đẩy nhau; trái dấu hút nhau."
    ],
    [
     "The two forces lie on the line joining the charges. They are equal in size and opposite in direction.",
     "Hai lực nằm trên đường nối hai điện tích. Chúng cùng độ lớn, ngược chiều."
    ]
   ],
   "hoiGV": [
    [
     "Based on Figure 16.2a, draw the force vectors in Figures 16.2b and c.",
     "Dựa vào Hình 16.2a, vẽ vectơ lực ở Hình 16.2b, c.",
     "b) two negative charges: arrows point away from each other; c) opposite charges: arrows point towards each other (b: hai mũi tên hướng ra xa; c: hướng vào nhau)."
    ],
    [
     "Is the force on the positive charge bigger than the force on the negative charge?",
     "Lực lên điện tích dương có lớn hơn lực lên điện tích âm không?",
     "No, they are equal – Newton's third law (không, bằng nhau – định luật 3 Newton)."
    ]
   ],
   "lenh": [
    [
     "Come to the board and draw the arrows.",
     "Lên bảng vẽ các mũi tên."
    ],
    [
     "Say it with me: like charges repel, unlike charges attract.",
     "Nói cùng thầy/cô: like charges repel, unlike charges attract."
    ]
   ],
   "tu": [
    [
     "like charges",
     "/laɪk ˈtʃɑːdʒɪz/",
     "các điện tích cùng dấu"
    ],
    [
     "unlike charges",
     "/ʌnˈlaɪk ˈtʃɑːdʒɪz/",
     "các điện tích trái dấu"
    ],
    [
     "force vector",
     "/fɔːs ˈvektə(r)/",
     "vectơ lực"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (slide kết luận và CH4) và SGK tr.61–62. Đã sửa theo SGK: PPT ghi “thuỷ tinh cọ xát vào len … nhựa cọ xát vào vải”; SGK: thuỷ tinh – LỤA (dương), nhựa – LEN (âm). Nhấn mạnh hai lực là cặp lực – phản lực (Bài 16 VL10), cùng độ lớn kể cả khi hai điện tích khác độ lớn. Năng lực số 3.1.NC1a: lớp có máy tính cho học sinh vẽ mũi tên trên slide/phần mềm vẽ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu lực hút và lực đẩy giữa các điện tích",
    "en": "Period 1 · Activity 2.1. Attraction and repulsion between charges"
   },
   "tieu": {
    "vi": "CH5: Ba điện tích cùng dấu, cùng độ lớn ở ba đỉnh tam giác đều",
    "en": "Q5: Three equal like charges at the corners of an equilateral triangle"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai16/tam-giac.svg",
        "w": 800,
        "h": 460,
        "alt": "Ba điện tích dương ở ba đỉnh tam giác đều, mỗi điện tích chịu hai lực đẩy và lực tổng hợp hướng ra ngoài",
        "chu": {
         "vi": "Mỗi điện tích chịu hai lực đẩy (xanh); lực tổng hợp (đỏ) nằm trên đường phân giác, hướng ra xa tâm.",
         "en": "Each charge feels two repulsive forces (blue); the resultant (red) lies on the bisector, pointing away from the centre."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Mỗi điện tích bị hai điện tích kia **đẩy**: hai lực cùng độ lớn F, hợp với nhau góc 60°.",
          "en": "Each charge is **repelled** by the other two: two forces of the same size F at 60° to each other."
         },
         {
          "vi": "Lực tổng hợp: F₁ = 2F·cos30° = F√3, hướng ra xa tâm tam giác.",
          "en": "Resultant: F₁ = 2F cos 30° = F√3, pointing away from the centre of the triangle."
         },
         {
          "vi": "Nếu không có lực khác giữ lại, cả ba điện tích sẽ cùng chuyển động ra xa nhau.",
          "en": "If nothing holds them, all three charges move away from one another."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Each charge is pushed by two other charges.",
     "Mỗi điện tích bị hai điện tích kia đẩy."
    ],
    [
     "Draw the two forces first, then add them with the parallelogram rule.",
     "Vẽ hai lực trước, rồi cộng bằng quy tắc hình bình hành."
    ],
    [
     "The resultant points away from the centre.",
     "Lực tổng hợp hướng ra xa tâm."
    ]
   ],
   "hoiGV": [
    [
     "What is the angle between the two forces on each charge?",
     "Góc giữa hai lực tác dụng lên mỗi điện tích là bao nhiêu?",
     "60 degrees (60°)."
    ],
    [
     "If the three charges were not all the same sign, would the picture be the same?",
     "Nếu ba điện tích không cùng dấu, hình có giống vậy không?",
     "No – some forces become attractions (không – một số lực thành lực hút)."
    ]
   ],
   "lenh": [
    [
     "Draw this diagram in your notebook.",
     "Vẽ sơ đồ này vào vở."
    ]
   ],
   "tu": [
    [
     "equilateral triangle",
     "/ˌiːkwɪˈlætərəl ˈtraɪæŋɡl/",
     "tam giác đều"
    ],
    [
     "resultant force",
     "/rɪˈzʌltənt fɔːs/",
     "lực tổng hợp"
    ],
    [
     "parallelogram rule",
     "/ˌpærəˈleləɡræm ruːl/",
     "quy tắc hình bình hành"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (CH5) và SGK tr.61 (câu hỏi biểu diễn lực trên ba đỉnh tam giác đều). Hình PPT bị mất khi đọc – vẽ lại. Ôn tổng hợp lực (Bài 13 VL10): F₁ = 2F cos30° = F√3. Học sinh khá: yêu cầu vẽ trên phần mềm hình học/slide (năng lực số 3.1.NC1a)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu lực hút và lực đẩy giữa các điện tích",
    "en": "Period 1 · Activity 2.1. Attraction and repulsion between charges"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: quả bóng bay, áo len và bức tường",
    "en": "Virtual lab: a balloon, a sweater and a wall"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Quả bóng bay và tĩnh điện (PhET Balloons and Static Electricity)",
       "en": "Balloons and Static Electricity (PhET)"
      },
      "url": "https://phet.colorado.edu/sims/html/balloons-and-static-electricity/latest/balloons-and-static-electricity_all.html?locale=en",
      "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
      "kiem": "14/12/2026: mở bằng trình duyệt, trang tải được, tiêu đề “Balloons and Static Electricity”",
      "ds": [
       {
        "vi": "Bật “Show all charges”. Đếm điện tích của bóng và áo len lúc đầu: mỗi vật trung hoà (số + bằng số −).",
        "en": "Turn on “Show all charges”. Count the charges on the balloon and the sweater at the start: each is neutral (as many + as −)."
       },
       {
        "vi": "Kéo bóng cọ xát lên áo len: electron (−) chuyển từ áo sang bóng. Bóng nhiễm điện gì? Áo nhiễm điện gì?",
        "en": "Rub the balloon on the sweater: electrons (−) move from the sweater to the balloon. What is the charge on the balloon? On the sweater?"
       },
       {
        "vi": "Thả bóng gần áo: bóng bị hút về áo (trái dấu hút nhau).",
        "en": "Let go of the balloon near the sweater: it is pulled back (unlike charges attract)."
       },
       {
        "vi": "Chọn “Two balloons”, cọ xát cả hai rồi thả gần nhau: hai bóng đẩy nhau (cùng dấu đẩy nhau).",
        "en": "Choose “Two balloons”, rub both and let them go near each other: they repel (like charges repel)."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Sau khi cọ xát, quả bóng nhiễm điện âm vì",
       "en": "After rubbing, the balloon is negatively charged because"
      },
      "chon": [
       {
        "vi": "nó nhận thêm electron từ áo len.",
        "en": "it gains electrons from the sweater."
       },
       {
        "vi": "nó nhận thêm proton từ áo len.",
        "en": "it gains protons from the sweater."
       },
       {
        "vi": "nó mất bớt electron.",
        "en": "it loses electrons."
       },
       {
        "vi": "điện tích dương bị phá huỷ.",
        "en": "its positive charges are destroyed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Electron chuyển từ áo sang bóng: bóng thừa electron (âm), áo thiếu electron (dương). Proton nằm trong hạt nhân, không di chuyển.",
       "en": "Electrons move from the sweater to the balloon: the balloon has extra electrons (negative), the sweater has too few (positive). Protons stay in the nuclei."
      }
     }
    }
   ],
   "giang": [
    [
     "No equipment? Let's use a virtual lab.",
     "Không có dụng cụ? Ta dùng phòng thí nghiệm ảo."
    ],
    [
     "Rub the balloon on the sweater. Watch the little minus signs move.",
     "Cọ bóng lên áo len. Quan sát các dấu trừ nhỏ di chuyển."
    ],
    [
     "Electrons move, protons stay. That is how objects become charged.",
     "Electron di chuyển, proton đứng yên. Đó là cách các vật nhiễm điện."
    ]
   ],
   "hoiGV": [
    [
     "Which particles move when you rub the balloon?",
     "Hạt nào di chuyển khi cọ xát quả bóng?",
     "Electrons (electron)."
    ],
    [
     "Why do two rubbed balloons repel?",
     "Vì sao hai quả bóng đã cọ xát đẩy nhau?",
     "Both are negative – like charges repel (cả hai mang điện âm – cùng dấu đẩy nhau)."
    ]
   ],
   "lenh": [
    [
     "Search for one more real example of static electricity and share it on our Padlet.",
     "Tìm thêm một ví dụ thực tế về tĩnh điện và chia sẻ lên Padlet của lớp."
    ]
   ],
   "tu": [
    [
     "balloon",
     "/bəˈluːn/",
     "quả bóng bay"
    ],
    [
     "sweater",
     "/ˈswetə(r)/",
     "áo len"
    ],
    [
     "neutral",
     "/ˈnjuːtrəl/",
     "trung hoà (về điện)"
    ],
    [
     "static electricity",
     "/ˌstætɪk ɪˌlekˈtrɪsəti/",
     "tĩnh điện"
    ]
   ],
   "meo": "Slide thêm (14/12/2026): mô phỏng PhET thay thế khi thiếu dụng cụ hoặc trời ẩm; gắn năng lực số 1.1.NC1b (tìm kiếm, lọc hình ảnh/video/mô phỏng về hút – đẩy). Cần mạng: “▶ Mở ngay trên slide” hoặc “↗ Mở tab mới”. Có bản tiếng Việt: đổi locale=en thành locale=vi trong đường dẫn. Thiếu giờ: GV chỉ biểu diễn bước 2 và 4 (3 phút)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "Lực điện phụ thuộc khoảng cách thế nào? Đề xuất phương án thí nghiệm",
    "en": "How does the force depend on distance? Plan an experiment"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.62):** Độ lớn của lực tương tác giữa các điện tích phụ thuộc như thế nào vào khoảng cách giữa các điện tích? Đề xuất phương án thí nghiệm để kiểm tra dự đoán.",
      "en": "**Question (p.62):** How does the size of the force between charges depend on the distance between them? Plan an experiment to test your prediction."
     }
    },
    {
     "ds": [
      {
       "vi": "**Dự đoán:** khoảng cách tăng → lực giảm (thước nhựa ở xa hút giấy yếu hơn).",
       "en": "**Prediction:** the distance increases → the force decreases (a ruler further away pulls the paper less)."
      },
      {
       "vi": "**Phương án gợi ý:** treo một quả cầu nhẹ tích điện bằng sợi chỉ; đưa quả cầu tích điện thứ hai lại gần ở các khoảng cách khác nhau; đo góc lệch của dây treo (góc lệch lớn ↔ lực lớn).",
       "en": "**A possible plan:** hang a light charged ball on a thread; bring a second charged ball to different distances; measure the angle of the thread (bigger angle ↔ bigger force)."
      },
      {
       "vi": "**Giữ không đổi** điện tích của hai quả cầu khi thay đổi khoảng cách (phương pháp kiểm soát biến).",
       "en": "**Keep the charges constant** while changing the distance (control the variables)."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Now we want numbers, not only “attract” or “repel”.",
     "Giờ ta muốn có số, không chỉ “hút” hay “đẩy”."
    ],
    [
     "How can we measure a tiny electric force?",
     "Làm sao đo được một lực điện rất nhỏ?"
    ],
    [
     "Change one thing at a time: first the distance, then the charge.",
     "Mỗi lần thay đổi một yếu tố: trước là khoảng cách, sau là điện tích."
    ]
   ],
   "hoiGV": [
    [
     "Which quantities must stay the same when we change the distance?",
     "Khi thay đổi khoảng cách, đại lượng nào phải giữ không đổi?",
     "The two charges (điện tích của hai quả cầu)."
    ],
    [
     "How can we see that the force is bigger?",
     "Làm sao thấy lực lớn hơn?",
     "The thread swings through a bigger angle (dây treo lệch góc lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Write your plan on the group Padlet in three steps.",
     "Viết phương án lên Padlet của nhóm thành ba bước."
    ]
   ],
   "tu": [
    [
     "plan",
     "/plæn/",
     "phương án, kế hoạch"
    ],
    [
     "variable",
     "/ˈveəriəbl/",
     "biến, đại lượng thay đổi"
    ],
    [
     "angle",
     "/ˈæŋɡl/",
     "góc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Giải quyết vấn đề: phân tích bảng số liệu để tìm quy luật — Theo câu hỏi SGK tr.62. Năng lực số 2.4.NC1a (Phụ lục III): nhóm dùng Padlet/Google Docs để cùng viết phương án kiểm chứng định luật Coulomb; không có mạng thì viết trên giấy A3 dán bảng. Không cần chốt phương án đúng – dẫn sang cân xoắn của Coulomb (slide 13)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "1. Đơn vị điện tích, điện tích điểm",
    "en": "1. The unit of charge. Point charges"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Kí hiệu giá trị của điện tích: **q**. Đơn vị trong hệ SI: **culông (C)**, theo tên nhà vật lí người Pháp Charles Coulomb (Sác-lơ Cu-lông).",
       "en": "The symbol for charge is **q**. Its SI unit is the **coulomb (C)**, named after the French physicist Charles Coulomb."
      },
      {
       "vi": "Điện tích của electron: −e; của proton: +e, với e = 1,6·10⁻¹⁹ C. Các ước hay dùng: 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C.",
       "en": "Charge of an electron: −e; of a proton: +e, where e = 1.6 × 10⁻¹⁹ C. Useful units: 1 μC = 10⁻⁶ C; 1 nC = 10⁻⁹ C."
      },
      {
       "vi": "**Điện tích điểm** là vật tích điện có kích thước nhỏ so với khoảng cách mà ta đang xét. Quả cầu tích điện bán kính nhỏ so với khoảng cách giữa chúng được coi là điện tích điểm; khoảng cách được đo giữa **tâm** các quả cầu.",
       "en": "A **point charge** is a charged object whose size is small compared with the distance being considered. Small charged spheres far apart can be treated as point charges; the distance is measured between their **centres**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào có thể coi vật là điện tích điểm?",
       "en": "In which case can the object be treated as a point charge?"
      },
      "chon": [
       {
        "vi": "Hai quả cầu bán kính 1 mm đặt cách nhau 20 cm.",
        "en": "Two spheres of radius 1 mm, 20 cm apart."
       },
       {
        "vi": "Hai thước nhựa dài 30 cm đặt sát nhau.",
        "en": "Two 30 cm plastic rulers side by side."
       },
       {
        "vi": "Hai quả cầu bán kính 5 cm đặt cách nhau 8 cm.",
        "en": "Two spheres of radius 5 cm, 8 cm apart."
       },
       {
        "vi": "Một tấm kim loại lớn và một quả cầu đặt sát tấm.",
        "en": "A large metal plate and a ball touching it."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "1 mm rất nhỏ so với 20 cm (nhỏ hơn 200 lần) nên coi là điện tích điểm. Các trường hợp còn lại kích thước không nhỏ so với khoảng cách.",
       "en": "1 mm is tiny compared with 20 cm (200 times smaller), so they are point charges. In the other cases the size is not small compared with the distance."
      }
     }
    }
   ],
   "giang": [
    [
     "The SI unit of charge is the coulomb.",
     "Đơn vị điện tích trong hệ SI là culông."
    ],
    [
     "One coulomb is a huge charge. In the lab we often use microcoulombs.",
     "Một culông là điện tích rất lớn. Trong phòng thí nghiệm ta thường dùng micrôculông."
    ],
    [
     "A point charge is small compared with the distance we consider.",
     "Điện tích điểm là vật nhỏ so với khoảng cách ta xét."
    ]
   ],
   "hoiGV": [
    [
     "How many coulombs are there in one microcoulomb?",
     "Một micrôculông bằng bao nhiêu culông?",
     "10⁻⁶ C."
    ],
    [
     "Is the Earth a point charge when we look at it from the Sun?",
     "Nhìn từ Mặt Trời, Trái Đất có thể coi như “điểm” không?",
     "Yes – its size is tiny compared with the distance (có – kích thước rất nhỏ so với khoảng cách)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition of a point charge.",
     "Chép định nghĩa điện tích điểm."
    ]
   ],
   "tu": [
    [
     "coulomb",
     "/ˈkuːlɒm/",
     "culông (C)"
    ],
    [
     "point charge",
     "/pɔɪnt tʃɑːdʒ/",
     "điện tích điểm"
    ],
    [
     "microcoulomb",
     "/ˈmaɪkrəʊˌkuːlɒm/",
     "micrôculông (μC)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (II.1: kí hiệu q, định nghĩa điện tích điểm) và SGK tr.62. Bổ sung e = 1,6·10⁻¹⁹ C (trang tóm tắt) và các ước μC, nC để làm bài tập. Lưu ý học sinh hay quên đổi μC sang C."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "2. Định luật Coulomb",
    "en": "2. Coulomb's law"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai16/can-xoan.svg",
        "w": 800,
        "h": 420,
        "alt": "Sơ đồ cân xoắn Coulomb: quả cầu cố định A, quả cầu B ở đầu thanh cách điện treo bằng dây xoắn, quả cầu đối trọng C",
        "chu": {
         "vi": "Hình 16.4 (vẽ lại, đơn giản hoá): cân xoắn Coulomb.",
         "en": "Figure 16.4 (simplified): Coulomb's torsion balance."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Charles Coulomb (1736–1806) dùng **cân xoắn**: lực điện giữa A và B làm thanh quay, dây treo bị xoắn; đo góc xoắn để biết độ lớn lực khi thay đổi điện tích và khoảng cách.",
         "en": "Charles Coulomb (1736–1806) used a **torsion balance**: the electric force between A and B turns the rod and twists the wire; the angle of twist gives the size of the force as the charges and distance change."
        }
       }
      ]
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**Định luật Coulomb:** Lực hút hay đẩy giữa hai điện tích điểm có phương trùng với đường thẳng nối hai điện tích điểm, có độ lớn **tỉ lệ thuận với tích độ lớn của hai điện tích** và **tỉ lệ nghịch với bình phương khoảng cách** giữa chúng.",
       "en": "**Coulomb's law:** The attractive or repulsive force between two point charges acts along the line joining them; its size is **directly proportional to the product of the magnitudes of the charges** and **inversely proportional to the square of the distance** between them."
      }
     ]
    }
   ],
   "giang": [
    [
     "Coulomb measured very small forces with a torsion balance.",
     "Coulomb đo những lực rất nhỏ bằng cân xoắn."
    ],
    [
     "The force turns the rod, and the wire twists. A bigger twist means a bigger force.",
     "Lực làm thanh quay, dây bị xoắn. Xoắn nhiều nghĩa là lực lớn."
    ],
    [
     "Let's read the law together: directly proportional to the product of the charges, inversely proportional to the square of the distance.",
     "Cùng đọc định luật: tỉ lệ thuận với tích các điện tích, tỉ lệ nghịch với bình phương khoảng cách."
    ]
   ],
   "hoiGV": [
    [
     "Was your prediction from the warm-up correct?",
     "Dự đoán của em ở phần khởi động có đúng không?",
     "Yes, the force decreases with distance – and it falls with the square of the distance (đúng, lực giảm – và giảm theo bình phương khoảng cách)."
    ],
    [
     "What does “inversely proportional to the square” mean?",
     "“Tỉ lệ nghịch với bình phương” nghĩa là gì?",
     "Double the distance, a quarter of the force (khoảng cách gấp đôi thì lực giảm 4 lần)."
    ]
   ],
   "lenh": [
    [
     "Read the law aloud, please.",
     "Đọc to định luật."
    ],
    [
     "Underline the two key phrases.",
     "Gạch chân hai cụm từ chính."
    ]
   ],
   "tu": [
    [
     "torsion balance",
     "/ˈtɔːʃn ˈbæləns/",
     "cân xoắn"
    ],
    [
     "directly proportional",
     "/dəˈrektli prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "inversely proportional",
     "/ˌɪnvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ],
    [
     "product",
     "/ˈprɒdʌkt/",
     "tích (phép nhân)"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (II.2, phát biểu định luật) và SGK tr.62–63 (Hình 16.3 Charles Coulomb; Em có biết – thí nghiệm cân xoắn, Hình 16.4: A quả cầu cố định; B quả cầu giống A gắn ở đầu thanh ngang cách điện; C quả cầu đối trọng; D dây treo đàn hồi). Nhãn E, G trong hình tự vẽ có thể khác SGK – thầy đối chiếu Hình 16.4 SGK in. Quay lại dự đoán ghi ở góc bảng (slide 5)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "Biểu thức của định luật Coulomb",
    "en": "The equation of Coulomb's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**F = k|q₁q₂|/r²**  (16.1), trong chân không: **F = |q₁q₂|/(4πε₀r²)**  (16.2)",
       "en": "**F = k|q₁q₂|/r²**  (16.1); in a vacuum: **F = |q₁q₂|/(4πε₀r²)**  (16.2)"
      },
      {
       "vi": "**k = 1/(4πε₀) = 9·10⁹ N·m²/C²**  (16.3); ε₀ = 8,85·10⁻¹² C²/(N·m²) là **hằng số điện**.",
       "en": "**k = 1/(4πε₀) = 9 × 10⁹ N m²/C²**  (16.3); ε₀ = 8.85 × 10⁻¹² C²/(N m²) is the **permittivity of free space**."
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
        {
         "vi": "F",
         "en": "F"
        },
        {
         "vi": "độ lớn lực điện",
         "en": "size of the electric force"
        },
        {
         "vi": "niutơn (N)",
         "en": "newton (N)"
        }
       ],
       [
        {
         "vi": "q₁, q₂",
         "en": "q₁, q₂"
        },
        {
         "vi": "điện tích của hai điện tích điểm",
         "en": "the two point charges"
        },
        {
         "vi": "culông (C)",
         "en": "coulomb (C)"
        }
       ],
       [
        {
         "vi": "r",
         "en": "r"
        },
        {
         "vi": "khoảng cách giữa hai điện tích",
         "en": "distance between the charges"
        },
        {
         "vi": "mét (m)",
         "en": "metre (m)"
        }
       ],
       [
        {
         "vi": "k",
         "en": "k"
        },
        {
         "vi": "hệ số tỉ lệ",
         "en": "Coulomb constant"
        },
        {
         "vi": "N·m²/C²",
         "en": "N m²/C²"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Em có biết?** Trong môi trường đồng nhất, đẳng hướng (dầu, nước…), lực giảm **ε lần** so với trong chân không: F = k|q₁q₂|/(εr²); ε là **hằng số điện môi** (chân không ε = 1, không khí ε ≈ 1, nước ε ≈ 81).",
      "en": "**Did you know?** In a uniform medium (oil, water…), the force is **ε times smaller** than in a vacuum: F = k|q₁q₂|/(εr²); ε is the **dielectric constant** (vacuum ε = 1, air ε ≈ 1, water ε ≈ 81)."
     }
    }
   ],
   "giang": [
    [
     "Read it with me: F equals k times the modulus of q one q two, over r squared.",
     "Đọc cùng thầy/cô: F bằng k nhân trị tuyệt đối q₁q₂ chia r bình phương."
    ],
    [
     "k is nine times ten to the nine newton metres squared per coulomb squared.",
     "k bằng 9·10⁹ N·m²/C²."
    ],
    [
     "We use the modulus because F is only the size of the force. The direction comes from the signs: like charges repel, unlike charges attract.",
     "Ta lấy trị tuyệt đối vì F chỉ là độ lớn. Chiều lực xác định theo dấu: cùng dấu đẩy, trái dấu hút."
    ],
    [
     "In water, the force is about eighty-one times smaller.",
     "Trong nước, lực nhỏ hơn khoảng 81 lần."
    ]
   ],
   "hoiGV": [
    [
     "Why is there a modulus sign around q₁q₂?",
     "Vì sao có dấu trị tuyệt đối ở q₁q₂?",
     "F is a magnitude, so it must be positive (F là độ lớn nên phải dương)."
    ],
    [
     "Check: 1/(4π × 8.85 × 10⁻¹²) is about how much?",
     "Kiểm tra: 1/(4π·8,85·10⁻¹²) xấp xỉ bao nhiêu?",
     "About 9 × 10⁹ (khoảng 9·10⁹)."
    ]
   ],
   "lenh": [
    [
     "Copy the equation and the table.",
     "Chép biểu thức và bảng."
    ],
    [
     "Check the value of k with your calculator.",
     "Dùng máy tính kiểm tra giá trị k."
    ]
   ],
   "tu": [
    [
     "modulus",
     "/ˈmɒdjələs/",
     "trị tuyệt đối"
    ],
    [
     "Coulomb constant",
     "/ˈkuːlɒm ˈkɒnstənt/",
     "hằng số Coulomb (k)"
    ],
    [
     "dielectric constant",
     "/ˌdaɪɪˈlektrɪk ˈkɒnstənt/",
     "hằng số điện môi"
    ],
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ]
   ],
   "meo": "Theo PowerPoint của thầy (F = k|q₁q₂|/r², chú thích đại lượng, k = 9·10⁹, k = 1/(4πε₀), ε₀ = 8,85·10⁻¹²; PPT ghi “k = 9.109”, “xử dụng” – đã sửa) và SGK tr.63 (biểu thức 16.1–16.3, Hình 16.5, Em có biết về hằng số điện môi ε). Kiểm tra: 1/(4π·8,85·10⁻¹²) = 8,99·10⁹ ≈ 9·10⁹. Không khí coi như chân không (ε ≈ 1,0006). Phần ε là mở rộng “Em có biết”, không bắt buộc."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: kiểm chứng định luật Coulomb",
    "en": "Virtual lab: testing Coulomb's law"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Định luật Coulomb (PhET Coulomb's Law)",
          "en": "Coulomb's Law (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/coulombs-law/latest/coulombs-law_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "14/12/2026: mở bằng trình duyệt, trang tải được, tiêu đề “Coulomb's Law” (bản locale=vi có tiêu đề “Định luật Coulomb”)",
         "ds": [
          {
           "vi": "Màn hình Macro Scale: đặt q₁ = q₂ = 2 μC; bật thước đo; đặt r = 2 cm, 4 cm, 6 cm; ghi độ lớn lực F.",
           "en": "Macro Scale screen: set q₁ = q₂ = 2 μC; turn on the ruler; place the charges 2 cm, 4 cm, 6 cm apart; record the force F."
          },
          {
           "vi": "Nhận xét: r tăng 2 lần → F giảm 4 lần; r tăng 3 lần → F giảm 9 lần.",
           "en": "Notice: r doubled → F a quarter; r tripled → F one ninth."
          },
          {
           "vi": "Giữ r, tăng q₁ lên 2 lần, rồi cả q₁ và q₂ lên 2 lần: F tăng 2 lần, 4 lần.",
           "en": "Keep r fixed; double q₁, then double both charges: F becomes 2 times, then 4 times larger."
          },
          {
           "vi": "Đổi dấu một điện tích: mũi tên lực đổi từ đẩy sang hút, độ lớn không đổi.",
           "en": "Change the sign of one charge: the arrows change from repulsion to attraction, the size stays the same."
          }
         ]
        }
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "r (cm)",
           "en": "r (cm)"
          },
          {
           "vi": "F tính theo định luật (N)",
           "en": "F from the law (N)"
          }
         ],
         "hang": [
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "89,9 ≈ 90",
            "en": "89.9 ≈ 90"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "22,5",
            "en": "22.5"
           }
          ],
          [
           {
            "vi": "6",
            "en": "6"
           },
           {
            "vi": "10,0",
            "en": "10.0"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Với q₁ = q₂ = 2 μC: F = 9·10⁹·(2·10⁻⁶)²/r². So sánh với số đo trên mô phỏng.",
         "en": "For q₁ = q₂ = 2 μC: F = 9 × 10⁹ × (2 × 10⁻⁶)²/r². Compare with the simulation readings."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "This simulation is a virtual torsion balance.",
     "Mô phỏng này là một cân xoắn ảo."
    ],
    [
     "Change only the distance first. Write down the force each time.",
     "Trước hết chỉ thay đổi khoảng cách. Mỗi lần ghi lại lực."
    ],
    [
     "Double the distance. What happens to the force?",
     "Tăng gấp đôi khoảng cách. Lực thay đổi thế nào?"
    ],
    [
     "Now compare the simulation with your own calculation.",
     "Giờ so sánh mô phỏng với kết quả em tự tính."
    ]
   ],
   "hoiGV": [
    [
     "When r goes from 2 cm to 4 cm, how does F change?",
     "Khi r tăng từ 2 cm lên 4 cm, F thay đổi thế nào?",
     "It becomes four times smaller: 90 N → 22.5 N (giảm 4 lần)."
    ],
    [
     "What are the inputs and the output of this simulation?",
     "Đầu vào và đầu ra của mô phỏng là gì?",
     "Inputs q₁, q₂, r; output F (đầu vào q₁, q₂, r; đầu ra F)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs: one student moves the charge, one records the data.",
     "Làm theo cặp: một bạn di chuyển điện tích, một bạn ghi số liệu."
    ]
   ],
   "tu": [
    [
     "ruler",
     "/ˈruːlə(r)/",
     "thước đo"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đo, số chỉ"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Slide thêm (14/12/2026): mô phỏng PhET Coulomb's Law – đúng gợi ý của Phụ lục III (NLc: dùng phần mềm mô phỏng như PhET khảo sát quan hệ định lượng F – r – q; NLd: đầu vào q, r → mô hình → đầu ra vectơ lực). Đã tính lại bảng: 9·10⁹·4·10⁻¹²/0,02² = 90 N (k chính xác 8,99·10⁹ cho 89,9 N); 22,5 N; 10,0 N. Mô phỏng dùng k chính xác nên số đo có thể lệch chút ít. Có bản tiếng Việt (locale=vi). Thiếu giờ: chỉ làm bước 1–2."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "Câu hỏi (SGK tr.63)",
    "en": "Questions (p.63)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1.** Nêu tên các đại lượng và đơn vị trong biểu thức (16.2) và (16.3).",
       "en": "**1.** Name the quantities and units in equations (16.2) and (16.3)."
      },
      {
       "vi": "**2.** Nếu khoảng cách giữa hai điện tích điểm tăng 2 lần và giá trị mỗi điện tích tăng 3 lần thì lực điện tăng hay giảm bao nhiêu lần?",
       "en": "**2.** If the distance between two point charges is doubled and each charge is tripled, does the force increase or decrease, and by what factor?"
      },
      {
       "vi": "**3.** Vẽ vectơ lực điện giữa hai điện tích điểm q₁ = 10⁻⁵ C và q₂ = 10⁻⁷ C cách nhau 10 cm trong chân không. Tỉ lệ: 1 cm ứng với 2 cm khoảng cách; 1 cm ứng với 0,4 N.",
       "en": "**3.** Draw the force vectors between point charges q₁ = 10⁻⁵ C and q₂ = 10⁻⁷ C, 10 cm apart in a vacuum. Scale: 1 cm for 2 cm of distance; 1 cm for 0.4 N."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu 2: lực điện lúc sau bằng bao nhiêu lần lúc đầu?",
       "en": "Question 2: the new force is how many times the old force?"
      },
      "chon": [
       {
        "vi": "1,5 lần",
        "en": "1.5 times"
       },
       {
        "vi": "2,25 lần",
        "en": "2.25 times"
       },
       {
        "vi": "4,5 lần",
        "en": "4.5 times"
       },
       {
        "vi": "9 lần",
        "en": "9 times"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "F' = k·(3q₁)(3q₂)/(2r)² = (9/4)F = 2,25F: lực tăng 2,25 lần.",
       "en": "F' = k(3q₁)(3q₂)/(2r)² = (9/4)F = 2.25F: the force increases 2.25 times."
      }
     }
    },
    {
     "p": {
      "vi": "**Câu 3:** F = 9·10⁹·10⁻⁵·10⁻⁷/0,1² = 0,9 N (hai điện tích cùng dấu → đẩy nhau). Vẽ hai điện tích cách nhau 5 cm; mỗi vectơ lực dài 0,9 : 0,4 = 2,25 cm, cùng phương, ngược chiều, hướng ra xa nhau.",
      "en": "**Question 3:** F = 9 × 10⁹ × 10⁻⁵ × 10⁻⁷/0.1² = 0.9 N (like charges → repulsion). Draw the charges 5 cm apart; each force arrow is 0.9 ÷ 0.4 = 2.25 cm long, along the same line, pointing away from each other."
     }
    }
   ],
   "giang": [
    [
     "Question two: the top of the fraction becomes nine times bigger, the bottom four times bigger.",
     "Câu hai: tử số tăng chín lần, mẫu số tăng bốn lần."
    ],
    [
     "So the force is nine over four, two point two five times bigger.",
     "Vậy lực tăng 9/4 = 2,25 lần."
    ],
    [
     "For question three, calculate the force first, then use the scale.",
     "Câu ba: tính lực trước, rồi dùng tỉ lệ để vẽ."
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of ε₀?",
     "Đơn vị của ε₀ là gì?",
     "C²/(N m²) (culông bình phương trên niutơn mét bình phương)."
    ],
    [
     "How long is each arrow in question three?",
     "Mỗi mũi tên ở câu ba dài bao nhiêu?",
     "2.25 cm."
    ]
   ],
   "lenh": [
    [
     "Work alone for three minutes, then check with your partner.",
     "Làm cá nhân ba phút, rồi kiểm tra với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "factor",
     "/ˈfæktə(r)/",
     "số lần, hệ số"
    ],
    [
     "scale",
     "/skeɪl/",
     "tỉ lệ (vẽ)"
    ],
    [
     "triple",
     "/ˈtrɪpl/",
     "tăng gấp ba"
    ]
   ],
   "meo": "Câu hỏi 1–3 SGK tr.63 (sau phần Em có biết). Đã tính lại: Câu 2 tăng 2,25 lần; Câu 3 F = 0,9 N, vectơ dài 2,25 cm, khoảng cách vẽ 5 cm. Năng lực số 3.1.NC1a: học sinh có thể vẽ Câu 3 trên slide/phần mềm vẽ với đúng tỉ lệ."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu định luật Coulomb",
    "en": "Period 1 · Activity 2.2. Coulomb's law"
   },
   "tieu": {
    "vi": "1. Bài tập ví dụ",
    "en": "1. Worked example"
   },
   "khoi": [
    {
     "p": {
      "vi": "Người ta dùng máy phát tĩnh điện tích điện cho hai quả cầu kim loại nhỏ đặt cách nhau 10 cm trong không khí. Tính lực điện giữa hai quả cầu khi: a) hai quả cầu tích điện cùng dấu, cùng độ lớn 9,45·10⁻⁷ C; b) giữ nguyên điện tích nhưng đưa hai quả cầu cách nhau 20 cm; c) đưa về vị trí cũ và giảm điện tích của một quả cầu đi một nửa so với câu a.",
      "en": "A static electricity generator charges two small metal spheres 10 cm apart in air. Find the force between them when: a) both carry like charges of 9.45 × 10⁻⁷ C; b) the charges stay the same but the spheres are moved 20 cm apart; c) they are moved back and one charge is halved (compared with a)."
     }
    },
    {
     "ds": [
      {
       "vi": "a) F = |q₁q₂|/(4πε₀r²) = (9,45·10⁻⁷)²/(4·3,14·8,85·10⁻¹²·0,1²) ≈ **0,8 N** (đẩy nhau).",
       "en": "a) F = |q₁q₂|/(4πε₀r²) = (9.45 × 10⁻⁷)²/(4 × 3.14 × 8.85 × 10⁻¹² × 0.1²) ≈ **0.8 N** (repulsive)."
      },
      {
       "vi": "b) F tỉ lệ nghịch với r²: r tăng 2 lần → F giảm 4 lần: F = **0,2 N**.",
       "en": "b) F ∝ 1/r²: r doubled → F four times smaller: F = **0.2 N**."
      },
      {
       "vi": "c) F tỉ lệ thuận với |q₁q₂|: một điện tích giảm một nửa → F = **0,4 N**.",
       "en": "c) F ∝ |q₁q₂|: one charge halved → F = **0.4 N**."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Step one: list the known values and convert centimetres to metres.",
     "Bước một: liệt kê dữ kiện và đổi xentimét ra mét."
    ],
    [
     "Step two: write Coulomb's law. Step three: substitute and give the unit.",
     "Bước hai: viết định luật Coulomb. Bước ba: thay số và ghi đơn vị."
    ],
    [
     "For parts b and c, we do not need to calculate again. We use the proportions.",
     "Ý b và c không cần tính lại. Ta dùng tỉ lệ."
    ]
   ],
   "hoiGV": [
    [
     "Why must we change 10 cm into 0.1 m?",
     "Vì sao phải đổi 10 cm thành 0,1 m?",
     "k is in SI units, so r must be in metres (k theo đơn vị SI nên r phải tính bằng mét)."
    ],
    [
     "In part b, why is the answer 0.2 N and not 0.4 N?",
     "Ở ý b, vì sao đáp số là 0,2 N chứ không phải 0,4 N?",
     "F depends on 1/r², so doubling r gives a quarter (F tỉ lệ với 1/r² nên r gấp đôi thì F còn một phần tư)."
    ]
   ],
   "lenh": [
    [
     "Solve part a on the mini-board. Hold it up when you finish.",
     "Giải ý a trên bảng con. Làm xong giơ lên."
    ]
   ],
   "tu": [
    [
     "convert",
     "/kənˈvɜːt/",
     "đổi (đơn vị)"
    ],
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "thay số"
    ],
    [
     "generator",
     "/ˈdʒenəreɪtə(r)/",
     "máy phát"
    ]
   ],
   "meo": "Bài tập ví dụ SGK tr.63 (PPT của thầy có mục “1. Bài tập ví dụ” nhưng nội dung là hình/công thức, không đọc được – dựng lại theo SGK). Đã tính lại: 9·10⁹·(9,45·10⁻⁷)²/0,01 = 0,804 N ≈ 0,8 N; 0,2 N; 0,4 N. Gọi học sinh đọc công thức bằng tiếng Anh trước khi thay số. Hết tiết 2."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "2. Bài tập luyện tập (1–3)",
    "en": "2. Practice problems (1–3)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1.** Người ta có thể dùng lực tĩnh điện để tách các trang sách bị dính chặt vào nhau mà không làm hỏng. Hãy mô tả cách làm.",
       "en": "**1.** Electrostatic forces can separate book pages stuck together without damaging them. Describe how."
      },
      {
       "vi": "**2.** Có thể dùng định luật Coulomb để tính lực giữa các vật trong thí nghiệm Hình 16.1 không? Tại sao?",
       "en": "**2.** Can Coulomb's law be used to calculate the forces in the experiment of Figure 16.1? Why?"
      },
      {
       "vi": "**3.** Tính lực điện giữa electron và proton của nguyên tử hydrogen. Khoảng cách 5·10⁻¹¹ m; điện tích có độ lớn 1,6·10⁻¹⁹ C; ε₀ = 8,85·10⁻¹² C²/(N·m²).",
       "en": "**3.** Find the electric force between the electron and the proton in a hydrogen atom. Distance 5 × 10⁻¹¹ m; charge magnitude 1.6 × 10⁻¹⁹ C; ε₀ = 8.85 × 10⁻¹² C²/(N m²)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Câu 3: lực điện giữa electron và proton xấp xỉ",
       "en": "Question 3: the electric force between the electron and the proton is about"
      },
      "chon": [
       {
        "vi": "4,6·10⁻¹⁸ N",
        "en": "4.6 × 10⁻¹⁸ N"
       },
       {
        "vi": "9,2·10⁻⁸ N",
        "en": "9.2 × 10⁻⁸ N"
       },
       {
        "vi": "4,6·10⁻⁸ N",
        "en": "4.6 × 10⁻⁸ N"
       },
       {
        "vi": "9,2·10⁻¹⁸ N",
        "en": "9.2 × 10⁻¹⁸ N"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "F = (1,6·10⁻¹⁹)²/(4π·8,85·10⁻¹²·(5·10⁻¹¹)²) ≈ 9,2·10⁻⁸ N (lực hút). So sánh: lực hấp dẫn giữa chúng chỉ ≈ 4,1·10⁻⁴⁷ N – nhỏ hơn khoảng 2,3·10³⁹ lần.",
       "en": "F = (1.6 × 10⁻¹⁹)²/(4π × 8.85 × 10⁻¹² × (5 × 10⁻¹¹)²) ≈ 9.2 × 10⁻⁸ N (attractive). Compare: the gravitational force is only about 4.1 × 10⁻⁴⁷ N – about 2.3 × 10³⁹ times smaller."
      }
     }
    },
    {
     "p": {
      "vi": "**Gợi ý 1:** cọ xát một thước nhựa cho nhiễm điện rồi đưa lại gần mép trang: trang giấy nhẹ bị hút, tách ra (hoặc làm các trang nhiễm điện cùng dấu để chúng đẩy nhau). **Gợi ý 2:** không – thước, thanh thuỷ tinh có kích thước lớn so với khoảng cách giữa chúng, không phải điện tích điểm.",
      "en": "**Hint 1:** rub a plastic ruler and hold it near the edge of a page: the light page is attracted and comes apart (or give the pages like charges so they repel). **Hint 2:** no – the rods are large compared with the distance between them, so they are not point charges."
     }
    }
   ],
   "giang": [
    [
     "Question one is a real-life problem. Think about the ruler and the paper.",
     "Câu một là bài toán thực tế. Nghĩ về thước nhựa và mẩu giấy."
    ],
    [
     "In question three, the electric force is huge compared with gravity inside the atom.",
     "Ở câu ba, lực điện rất lớn so với lực hấp dẫn trong nguyên tử."
    ],
    [
     "That is why the electric force holds atoms together.",
     "Vì thế lực điện giữ cho nguyên tử bền vững."
    ]
   ],
   "hoiGV": [
    [
     "Why can't we use Coulomb's law for the rulers in Figure 16.1?",
     "Vì sao không dùng định luật Coulomb cho các thước ở Hình 16.1?",
     "They are not point charges – their size is not small compared with the distance (không phải điện tích điểm)."
    ],
    [
     "Which force is stronger in an atom: electric or gravitational?",
     "Trong nguyên tử, lực nào mạnh hơn: lực điện hay lực hấp dẫn?",
     "The electric force, by about 10³⁹ times (lực điện, mạnh hơn khoảng 10³⁹ lần)."
    ]
   ],
   "lenh": [
    [
     "Discuss questions one and two in pairs. Solve question three alone.",
     "Thảo luận câu một, hai theo cặp. Làm câu ba cá nhân."
    ]
   ],
   "tu": [
    [
     "hydrogen atom",
     "/ˈhaɪdrədʒən ˈætəm/",
     "nguyên tử hydrogen"
    ],
    [
     "proton",
     "/ˈprəʊtɒn/",
     "proton"
    ],
    [
     "gravitational force",
     "/ˌɡrævɪˈteɪʃənl fɔːs/",
     "lực hấp dẫn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Cá nhân, rồi theo nhóm; thẻ chọn đáp án A, B, C, D để GV biết ngay cả lớp hiểu đến đâu — Bài tập luyện tập 1–3 SGK tr.63 (Câu 3 trùng ý Câu 9 trắc nghiệm trong PPT của thầy). Đã tính lại: Fđ = 9,21·10⁻⁸ N; Fh = 6,67·10⁻¹¹·9,1·10⁻³¹·(1836·9,1·10⁻³¹)/(5·10⁻¹¹)² = 4,06·10⁻⁴⁷ N; tỉ số 2,27·10³⁹. PPT Câu 9 ghi “Fh = 41.10⁻⁵¹ N” – sai số mũ (đúng: ≈ 41·10⁻⁴⁸ N = 4,1·10⁻⁴⁷ N); bài giảng dùng giá trị tính lại."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "2. Bài tập luyện tập (4): đặt q₃ ở đâu để lực tổng hợp bằng 0?",
    "en": "2. Practice problem (4): where should q₃ go so that the net force is zero?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**4.** Hai điện tích điểm q₁ = 15 μC và q₂ = −6 μC đặt cách nhau 0,2 m trong không khí. Phải đặt điện tích q₃ ở vị trí nào để lực điện do q₁ và q₂ tác dụng lên q₃ bằng 0?",
      "en": "**4.** Two point charges q₁ = 15 μC and q₂ = −6 μC are 0.2 m apart in air. Where must a charge q₃ be placed so that the total electric force on it from q₁ and q₂ is zero?"
     }
    },
    {
     "hinh": "vl11-bai16/vi-tri-q3.svg",
     "w": 800,
     "h": 300,
     "alt": "q₃ nằm trên đường thẳng q₁q₂, ngoài đoạn q₁q₂, phía q₂, cách q₂ khoảng 0,344 m",
     "chu": {
      "vi": "Hai lực lên q₃ phải cùng phương, ngược chiều, cùng độ lớn.",
      "en": "The two forces on q₃ must be along the same line, opposite and equal in size."
     }
    },
    {
     "ds": [
      {
       "vi": "q₁, q₂ trái dấu → q₃ nằm **ngoài** đoạn q₁q₂, **gần q₂** (điện tích có độ lớn nhỏ hơn).",
       "en": "q₁ and q₂ have opposite signs → q₃ lies **outside** the segment, **closer to q₂** (the smaller charge)."
      },
      {
       "vi": "k|q₁q₃|/(0,2 + x)² = k|q₂q₃|/x² → 15/(0,2 + x)² = 6/x² → (0,2 + x)/x = √2,5 ≈ 1,581 → **x ≈ 0,344 m**.",
       "en": "k|q₁q₃|/(0.2 + x)² = k|q₂q₃|/x² → 15/(0.2 + x)² = 6/x² → (0.2 + x)/x = √2.5 ≈ 1.581 → **x ≈ 0.344 m**."
      },
      {
       "vi": "Kết luận: q₃ cách q₂ khoảng 34,4 cm, cách q₁ khoảng 54,4 cm; kết quả **không phụ thuộc** dấu và độ lớn của q₃.",
       "en": "Answer: q₃ is about 34.4 cm from q₂ and 54.4 cm from q₁; the result **does not depend** on the sign or size of q₃."
      }
     ]
    }
   ],
   "giang": [
    [
     "The two forces on q₃ must cancel: same line, opposite directions, equal size.",
     "Hai lực lên q₃ phải triệt tiêu: cùng phương, ngược chiều, cùng độ lớn."
    ],
    [
     "Between the charges, both forces point the same way, so q₃ must be outside.",
     "Ở giữa hai điện tích, hai lực cùng chiều, nên q₃ phải ở ngoài."
    ],
    [
     "It must be closer to the smaller charge, so that the distances balance the charges.",
     "Nó phải gần điện tích nhỏ hơn để khoảng cách bù lại độ lớn điện tích."
    ]
   ],
   "hoiGV": [
    [
     "Why can't q₃ be between q₁ and q₂?",
     "Vì sao q₃ không thể nằm giữa q₁ và q₂?",
     "There, the two forces point in the same direction, so they add up (ở đó hai lực cùng chiều nên cộng lại)."
    ],
    [
     "Does the answer change if q₃ is negative?",
     "Nếu q₃ âm thì đáp số có đổi không?",
     "No, both forces reverse together (không, cả hai lực cùng đổi chiều)."
    ]
   ],
   "lenh": [
    [
     "Draw the forces on q₃ before you write any equation.",
     "Vẽ các lực lên q₃ trước khi viết phương trình."
    ]
   ],
   "tu": [
    [
     "net force",
     "/net fɔːs/",
     "hợp lực"
    ],
    [
     "cancel out",
     "/ˈkænsl aʊt/",
     "triệt tiêu"
    ],
    [
     "segment",
     "/ˈseɡmənt/",
     "đoạn thẳng"
    ]
   ],
   "meo": "Bài tập luyện tập 4 SGK tr.64. Chữ OCR của SGK ghi “q₁ = 15 pC; q₂ = −6]C” – hiểu là 15 μC và −6 μC; vị trí q₃ chỉ phụ thuộc tỉ số |q₁|/|q₂| = 2,5 nên đáp số không đổi. Đã tính lại: x = 0,2·√6/(√15 − √6) = 0,344 m; kiểm tra (0,544/0,344)² = 2,50. Thầy đối chiếu đơn vị với SGK in. Học sinh khá: hỏi thêm “nếu q₁, q₂ cùng dấu thì q₃ ở đâu?” (ở giữa, gần điện tích nhỏ hơn)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Hệ thống mô phỏng dự đoán lực điện – AI có đúng không?",
    "en": "A simulation that predicts the electric force – is the AI right?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Sơ đồ khối (NLd):** Đầu vào (q₁, q₂, r) → Mô hình toán học (định luật Coulomb F = k|q₁q₂|/r²) → Đầu ra (độ lớn và chiều vectơ lực, đồ thị F – r).",
      "en": "**Block diagram (NLd):** Input (q₁, q₂, r) → Mathematical model (Coulomb's law F = k|q₁q₂|/r²) → Output (size and direction of the force vector, the F–r graph)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "r (m)",
        "en": "r (m)"
       },
       {
        "vi": "“Trợ lý AI” dự đoán F (N)",
        "en": "“AI assistant” predicts F (N)"
       },
       {
        "vi": "Em tính theo định luật (N)",
        "en": "Your calculation (N)"
       },
       {
        "vi": "AI đúng hay sai?",
        "en": "Is the AI right?"
       }
      ],
      "hang": [
       [
        {
         "vi": "0,10",
         "en": "0.10"
        },
        {
         "vi": "0,90",
         "en": "0.90"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "0,20",
         "en": "0.20"
        },
        {
         "vi": "0,45",
         "en": "0.45"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "0,30",
         "en": "0.30"
        },
        {
         "vi": "0,10",
         "en": "0.10"
        },
        {
         "vi": "?",
         "en": "?"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với q₁ = q₂ = 1 μC, “trợ lý AI” dự đoán sai ở hàng nào?",
       "en": "For q₁ = q₂ = 1 μC, in which row is the “AI assistant” wrong?"
      },
      "chon": [
       {
        "vi": "r = 0,10 m",
        "en": "r = 0.10 m"
       },
       {
        "vi": "r = 0,20 m",
        "en": "r = 0.20 m"
       },
       {
        "vi": "r = 0,30 m",
        "en": "r = 0.30 m"
       },
       {
        "vi": "Không hàng nào sai",
        "en": "No row is wrong"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Tính: 0,90 N; 0,225 N; 0,10 N. Ở r = 0,20 m, AI cho 0,45 N – nó đã “học” sai quy luật F ∝ 1/r (r gấp đôi, F giảm một nửa). Đúng là F ∝ 1/r²: F giảm 4 lần → 0,225 N. Bài học: luôn kiểm tra kết quả AI bằng định luật vật lí.",
       "en": "Calculate: 0.90 N; 0.225 N; 0.10 N. At r = 0.20 m the AI gives 0.45 N – it has “learnt” the wrong rule F ∝ 1/r (double r, half F). The correct rule is F ∝ 1/r²: F is four times smaller → 0.225 N. Lesson: always check AI results with the laws of physics."
      }
     }
    }
   ],
   "giang": [
    [
     "Every simulation has three parts: input, model and output.",
     "Mọi mô phỏng đều có ba phần: đầu vào, mô hình và đầu ra."
    ],
    [
     "Here is an AI assistant's prediction. Let's check it with Coulomb's law.",
     "Đây là dự đoán của một trợ lý AI. Cùng kiểm tra bằng định luật Coulomb."
    ],
    [
     "Computers can be wrong. Physics helps us find the mistake.",
     "Máy tính có thể sai. Vật lí giúp ta tìm ra lỗi."
    ]
   ],
   "hoiGV": [
    [
     "What rule did the AI use by mistake?",
     "AI đã dùng nhầm quy luật nào?",
     "F is inversely proportional to r, not to r² (F tỉ lệ nghịch với r thay vì r²)."
    ],
    [
     "How would you draw the F–r graph?",
     "Em vẽ đồ thị F – r thế nào?",
     "A curve that falls quickly as r increases (đường cong giảm nhanh khi r tăng)."
    ]
   ],
   "lenh": [
    [
     "Fill in the table with your calculator.",
     "Dùng máy tính cầm tay điền vào bảng."
    ],
    [
     "Draw the block diagram in your notebook.",
     "Vẽ sơ đồ khối vào vở."
    ]
   ],
   "tu": [
    [
     "block diagram",
     "/blɒk ˈdaɪəɡræm/",
     "sơ đồ khối"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI làm được cả khi không có mạng (giấy + máy tính cầm tay), theo Phụ lục III: mục tiêu AI “dùng mô hình mô phỏng tích hợp AI dự đoán sự thay đổi của lực tĩnh điện dựa trên dữ liệu đầu vào”; NLc (hiểu cách hệ thống xử lí dữ liệu để xuất kết quả), NLd (cấu trúc hệ thống: đầu vào q, r – mô hình định luật Coulomb – đầu ra độ lớn vectơ lực). Số liệu “AI dự đoán” do bài giảng đặt ra (một hàng sai có chủ ý). Đã tính: 9·10⁹·10⁻¹²/0,01 = 0,90 N; /0,04 = 0,225 N; /0,09 = 0,10 N. Có mạng: nhập cùng số liệu vào mô phỏng PhET (slide 15) hoặc bảng tính để vẽ đồ thị F – r."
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
         "vi": "Bốn vật nhỏ A, B, C, D nhiễm điện. A hút B nhưng đẩy C; C hút D. Biết A nhiễm điện dương. B, C, D nhiễm điện gì?",
         "en": "Four small charged objects A, B, C, D. A attracts B but repels C; C attracts D. A is positive. What are the charges on B, C and D?"
        },
        "chon": [
         "B −, C −, D +",
         "B −, C +, D +",
         "B −, C +, D −",
         "B +, C −, D +"
        ],
        "dung": 2,
        "dap": {
         "vi": "A hút B → B âm; A đẩy C → C dương; C hút D → D âm.",
         "en": "A attracts B → B is negative; A repels C → C is positive; C attracts D → D is negative."
        }
       },
       {
        "cau": {
         "vi": "Theo thuyết electron, vật nhiễm điện dương là vật",
         "en": "According to electron theory, a positively charged object"
        },
        "chon": [
         "chỉ có điện tích dương / has only positive charges",
         "thiếu electron / has lost electrons",
         "thừa electron / has extra electrons",
         "thừa proton tự do / has extra free protons"
        ],
        "dung": 1,
        "dap": {
         "vi": "Vật nhiễm điện dương là vật thiếu electron; nhiễm điện âm là vật thừa electron.",
         "en": "A positive object has lost electrons; a negative object has extra electrons."
        }
       },
       {
        "cau": {
         "vi": "Giảm khoảng cách giữa hai điện tích điểm đi 2 lần thì lực tương tác",
         "en": "If the distance between two point charges is halved, the force"
        },
        "chon": [
         "tăng 2 lần / doubles",
         "giảm 2 lần / halves",
         "tăng 4 lần / becomes 4 times larger",
         "giảm 4 lần / becomes 4 times smaller"
        ],
        "dung": 2,
        "dap": {
         "vi": "F ∝ 1/r²: r giảm 2 lần → F tăng 4 lần.",
         "en": "F ∝ 1/r²: halving r makes F four times larger."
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
         "vi": "Bốn quả cầu kim loại giống nhau mang điện tích +2,3 μC; −26,4 μC; −5,9 μC; +36 μC. Cho chúng đồng thời tiếp xúc rồi tách ra. Điện tích mỗi quả cầu là",
         "en": "Four identical metal spheres carry +2.3 μC, −26.4 μC, −5.9 μC and +36 μC. They touch together and are then separated. The charge on each sphere is"
        },
        "chon": [
         "+1,5 μC / +1.5 μC",
         "+2,5 μC / +2.5 μC",
         "−1,5 μC / −1.5 μC",
         "−2,5 μC / −2.5 μC"
        ],
        "dung": 0,
        "dap": {
         "vi": "Tổng điện tích bảo toàn: (2,3 − 26,4 − 5,9 + 36)/4 = 6,0/4 = +1,5 μC.",
         "en": "Total charge is conserved: (2.3 − 26.4 − 5.9 + 36)/4 = 6.0/4 = +1.5 μC."
        }
       },
       {
        "cau": {
         "vi": "22,4 lít khí hydrogen (0 °C, 1 atm) có 12,04·10²³ nguyên tử, mỗi nguyên tử có 1 proton và 1 electron. Tổng độ lớn điện tích dương trong 1 cm³ khí là",
         "en": "22.4 litres of hydrogen gas (0 °C, 1 atm) contain 12.04 × 10²³ atoms, each with 1 proton and 1 electron. The total positive charge in 1 cm³ of the gas is"
        },
        "chon": [
         "3,6 C / 3.6 C",
         "5,6 C / 5.6 C",
         "6,6 C / 6.6 C",
         "8,6 C / 8.6 C"
        ],
        "dung": 3,
        "dap": {
         "vi": "N = 12,04·10²³/22 400 = 5,375·10¹⁹ nguyên tử; Q = N·e = 5,375·10¹⁹·1,6·10⁻¹⁹ = 8,6 C.",
         "en": "N = 12.04 × 10²³/22 400 = 5.375 × 10¹⁹ atoms; Q = Ne = 5.375 × 10¹⁹ × 1.6 × 10⁻¹⁹ = 8.6 C."
        }
       },
       {
        "cau": {
         "vi": "Lực điện giữa một electron và một proton đặt cách nhau 2·10⁻⁹ cm là",
         "en": "The electric force between an electron and a proton 2 × 10⁻⁹ cm apart is"
        },
        "chon": [
         "9·10⁻⁷ N / 9 × 10⁻⁷ N",
         "5,76·10⁻⁷ N / 5.76 × 10⁻⁷ N",
         "8,76·10⁻⁷ N / 8.76 × 10⁻⁷ N",
         "0,85·10⁻⁷ N / 0.85 × 10⁻⁷ N"
        ],
        "dung": 1,
        "dap": {
         "vi": "r = 2·10⁻¹¹ m; F = 9·10⁹·(1,6·10⁻¹⁹)²/(2·10⁻¹¹)² = 5,76·10⁻⁷ N.",
         "en": "r = 2 × 10⁻¹¹ m; F = 9 × 10⁹ × (1.6 × 10⁻¹⁹)²/(2 × 10⁻¹¹)² = 5.76 × 10⁻⁷ N."
        }
       },
       {
        "cau": {
         "vi": "Đưa vật A nhiễm điện dương lại gần quả cầu kim loại B trung hoà được nối đất. Cắt dây nối đất rồi đưa A ra xa. B nhiễm điện gì?",
         "en": "A positive object A is brought near a neutral metal sphere B that is connected to the ground. The ground wire is cut, then A is taken away. What is the charge on B?"
        },
        "chon": [
         "Không nhiễm điện / neutral",
         "Âm / negative",
         "Dương / positive",
         "Tuỳ tốc độ đưa A ra xa / it depends on the speed"
        ],
        "dung": 1,
        "dap": {
         "vi": "A hút electron từ đất lên B; cắt dây, electron bị giữ lại → B nhiễm điện âm.",
         "en": "A pulls electrons from the ground onto B; when the wire is cut they are trapped → B is negative."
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
     "ground",
     "/ɡraʊnd/",
     "đất, nối đất"
    ],
    [
     "conserve",
     "/kənˈsɜːv/",
     "bảo toàn"
    ]
   ],
   "meo": "Lấy từ 10 câu trắc nghiệm “Bài tập luyện tập” trong PowerPoint của thầy (Câu 1, 2, 5, 8, 7, 10, 6). Đã tính lại mọi đáp số. Câu 10 của PPT (r = 2·10⁻⁹ cm): tính ra 5,76·10⁻⁷ N, không trùng phương án nào trong PPT (A 9·10⁻⁷ N ứng với r = 1,6·10⁻⁹ cm) – bài giảng thay phương án B bằng 5,76·10⁻⁷ N; thầy xem lại đề gốc. Câu 6, 3, 4 (nhiễm điện hưởng ứng, nối đất) vượt nội dung SGK Bài 16 – ôn KHTN 8, có thể bỏ khi thiếu giờ. Câu 9 dùng ở slide 18."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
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
        "vi": "Các điện tích cùng dấu đẩy nhau, trái dấu hút nhau.",
        "en": "Like charges repel; unlike charges attract.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khoảng cách tăng 2 lần thì lực điện giảm 2 lần.",
        "en": "If the distance is doubled, the electric force is halved.",
        "dung": false,
        "giai": {
         "vi": "Sai. F ∝ 1/r² nên lực giảm 4 lần.",
         "en": "False. F ∝ 1/r², so the force is four times smaller."
        }
       },
       {
        "vi": "Trong chân không, k = 9·10⁹ N·m²/C².",
        "en": "In a vacuum, k = 9 × 10⁹ N m²/C².",
        "dung": true,
        "giai": {
         "vi": "Đúng: k = 1/(4πε₀) ≈ 9·10⁹ N·m²/C².",
         "en": "True: k = 1/(4πε₀) ≈ 9 × 10⁹ N m²/C²."
        }
       },
       {
        "vi": "Định luật Coulomb áp dụng được cho hai vật tích điện bất kì, dù lớn hay nhỏ.",
        "en": "Coulomb's law can be used for any two charged objects, large or small.",
        "dung": false,
        "giai": {
         "vi": "Sai. Chỉ áp dụng cho điện tích điểm (hoặc quả cầu tích điện đều, khoảng cách tính từ tâm).",
         "en": "False. It is for point charges (or uniformly charged spheres, measuring from the centres)."
        }
       },
       {
        "vi": "Nếu |q₁| > |q₂| thì lực q₁ tác dụng lên q₂ lớn hơn lực q₂ tác dụng lên q₁.",
        "en": "If |q₁| > |q₂|, the force of q₁ on q₂ is bigger than the force of q₂ on q₁.",
        "dung": false,
        "giai": {
         "vi": "Sai. Hai lực luôn cùng độ lớn, ngược chiều (định luật 3 Newton).",
         "en": "False. The two forces are always equal and opposite (Newton's third law)."
        }
       },
       {
        "vi": "Đặt hai điện tích trong nước (ε ≈ 81), giữ nguyên khoảng cách, lực điện giảm khoảng 81 lần.",
        "en": "In water (ε ≈ 81), at the same distance, the electric force is about 81 times smaller.",
        "dung": true,
        "giai": {
         "vi": "Đúng: F = k|q₁q₂|/(εr²).",
         "en": "True: F = k|q₁q₂|/(εr²)."
        }
       },
       {
        "vi": "Để B và C (trung hoà) nhiễm điện trái dấu, cùng độ lớn nhờ vật A nhiễm điện dương: nối B với C, đặt gần A rồi cắt dây nối.",
        "en": "To give neutral B and C equal and opposite charges using a positive object A: connect B and C, place them near A, then cut the wire.",
        "dung": true,
        "giai": {
         "vi": "Đúng (nhiễm điện do hưởng ứng): đầu gần A nhiễm điện âm, đầu xa nhiễm điện dương; cắt dây thì hai vật giữ điện tích trái dấu, cùng độ lớn.",
         "en": "True (charging by induction): the end near A becomes negative, the far end positive; after cutting, the two keep equal and opposite charges."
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
     "Why are the two forces always equal?",
     "Vì sao hai lực luôn bằng nhau?",
     "They are an action–reaction pair – Newton's third law (cặp lực – phản lực, định luật 3 Newton)."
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
     "induction",
     "/ɪnˈdʌkʃn/",
     "(nhiễm điện do) hưởng ứng"
    ]
   ],
   "meo": "Câu 7 lấy từ Câu 4 trắc nghiệm trong PPT của thầy – phương án D của PPT ghi “nối C với D” (không có vật D), đã sửa thành “nối B với C”. Câu 4, 5 khắc sâu điều kiện điện tích điểm và định luật 3 Newton; câu 6 theo phần Em có biết SGK tr.63."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: Ứng dụng của lực tương tác giữa các điện tích",
    "en": "Period 2 · Activity 4. Application: uses of the force between charges"
   },
   "tieu": {
    "vi": "Vận dụng: sơn tĩnh điện và máy lọc không khí",
    "en": "Application: electrostatic painting and air purifiers"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Sơn tĩnh điện (SGK tr.64, Hình 16.6):** mũi súng sơn nối cực dương, vật cần sơn nối cực âm của máy phát tĩnh điện. Hạt sơn rất nhỏ bay ra mang điện dương, bị vật mang điện âm hút, bám chặt vào – kể cả mặt khuất. Ưu điểm: tiết kiệm sơn, ít ô nhiễm, lớp sơn bền hơn phun sơn thường.",
         "en": "**Electrostatic painting (p.64, Figure 16.6):** the spray gun nozzle is connected to the positive terminal and the object to the negative terminal of an electrostatic generator. Tiny paint drops leave the gun positively charged and are attracted to the negative object, sticking firmly – even to the hidden sides. Advantages: less paint wasted, less pollution, a longer-lasting coat than ordinary spraying."
        }
       }
      ],
      [
       {
        "hinh": "vl11-bai16/may-loc.svg",
        "w": 800,
        "h": 400,
        "alt": "Sơ đồ máy lọc không khí: lớp lọc bụi lớn, hai lưới lọc tĩnh điện, lớp lọc vi khuẩn, quạt, nguồn điện",
        "chu": {
         "vi": "Hình 16.7 (vẽ lại): máy lọc bụi không khí. Em hãy trình bày nguyên tắc hoạt động.",
         "en": "Figure 16.7 (redrawn): an air purifier. Explain how it works."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Em có thể (SGK tr.64):** Quạt (5) hút không khí vào; lớp (1) giữ bụi lớn; ở lưới (2) bụi mịn bị nhiễm điện, rồi bị lưới (3) mang điện trái dấu hút giữ lại; lớp (4) lọc vi khuẩn; không khí sạch đi ra. Nguồn (6) tạo điện áp cho hai lưới.",
      "en": "**You can (p.64):** the fan (5) draws air in; layer (1) traps big dust; at grid (2) fine dust becomes charged and is then attracted and held by grid (3), which has the opposite charge; layer (4) removes bacteria; clean air comes out. The power supply (6) charges the two grids."
     }
    }
   ],
   "giang": [
    [
     "The paint drops are positive and the car body is negative, so the paint is attracted.",
     "Hạt sơn mang điện dương, thân xe mang điện âm, nên sơn bị hút vào."
    ],
    [
     "In an air purifier, dust gets a charge and then sticks to a grid with the opposite charge.",
     "Trong máy lọc không khí, bụi nhiễm điện rồi bám vào lưới mang điện trái dấu."
    ],
    [
     "These are real uses of Coulomb's force around us.",
     "Đó là những ứng dụng thực tế của lực Coulomb quanh ta."
    ]
   ],
   "hoiGV": [
    [
     "Why does electrostatic painting waste less paint?",
     "Vì sao sơn tĩnh điện tiết kiệm sơn?",
     "The charged drops are pulled onto the object instead of flying away (hạt sơn bị hút vào vật, không bay đi nơi khác)."
    ],
    [
     "What happens to the fine dust at the grids?",
     "Bụi mịn bị xử lí thế nào ở các lưới?",
     "It is charged, then attracted and held by the oppositely charged grid (bị nhiễm điện rồi bị lưới trái dấu hút giữ)."
    ]
   ],
   "lenh": [
    [
     "Explain Figure 16.7 to your partner in one minute.",
     "Giải thích Hình 16.7 cho bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "spray gun",
     "/spreɪ ɡʌn/",
     "súng phun sơn"
    ],
    [
     "air purifier",
     "/eə ˈpjʊərɪfaɪə(r)/",
     "máy lọc không khí"
    ],
    [
     "grid",
     "/ɡrɪd/",
     "lưới"
    ],
    [
     "dust",
     "/dʌst/",
     "bụi"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Báo cáo sản phẩm; HS nhận xét chéo theo bảng kiểm — Theo SGK tr.64 (Em có biết: sơn tĩnh điện Hình 16.6; Em có thể: máy lọc không khí Hình 16.7) và hai chủ đề định hướng trong PowerPoint của thầy (Chủ đề 1: Sơn tĩnh điện – 5 câu hỏi; Chủ đề 2: Công nghệ lọc khí thải bụi nhờ tĩnh điện – 3 câu hỏi; PPT ghi “khí thái” → “khí thải”). Chú thích (1)–(6) theo SGK; hình tự vẽ đơn giản hoá, dấu + / − của hai lưới chỉ minh hoạ. Lớp khá: giao làm poster/Padlet tiếng Anh theo một trong hai chủ đề (Mức 3 CLIL)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: Ứng dụng của lực tương tác giữa các điện tích",
    "en": "Period 2 · Activity 4. Application: uses of the force between charges"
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
        "charge",
        "điện tích"
       ],
       [
        "positive charge",
        "điện tích dương"
       ],
       [
        "negative charge",
        "điện tích âm"
       ],
       [
        "electric force",
        "lực điện"
       ],
       [
        "point charge",
        "điện tích điểm"
       ],
       [
        "permittivity of free space",
        "hằng số điện"
       ],
       [
        "attract",
        "hút"
       ],
       [
        "repel",
        "đẩy"
       ],
       [
        "dielectric constant",
        "hằng số điện môi"
       ],
       [
        "torsion balance",
        "cân xoắn"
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
     "What is the Vietnamese for “point charge”?",
     "“Point charge” tiếng Việt là gì?",
     "Điện tích điểm."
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
   "meo": "Theo tài liệu tập huấn: kiểm tra nhanh từ vựng cuối bài – 6 cặp đầu lấy đúng bảng từ vựng slide 4 (Lesson 16), 4 cặp thêm từ bài học. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: Ứng dụng của lực tương tác giữa các điện tích",
    "en": "Period 2 · Activity 4. Application: uses of the force between charges"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Có hai loại điện tích trái dấu: điện tích dương và điện tích âm. Các điện tích cùng dấu đẩy nhau, trái dấu hút nhau.",
       "en": "There are two kinds of charge: positive and negative. Like charges repel; unlike charges attract."
      },
      {
       "vi": "Đơn vị điện tích: culông (C). Điện tích điểm: vật tích điện có kích thước nhỏ so với khoảng cách đang xét.",
       "en": "Unit of charge: the coulomb (C). A point charge is a charged object that is small compared with the distance considered."
      },
      {
       "vi": "Định luật Coulomb: lực giữa hai điện tích điểm có phương là đường nối hai điện tích, độ lớn tỉ lệ thuận với tích độ lớn hai điện tích, tỉ lệ nghịch với bình phương khoảng cách.",
       "en": "Coulomb's law: the force between two point charges acts along the line joining them; its size is proportional to the product of the charges and inversely proportional to the square of the distance."
      },
      {
       "vi": "Trong chân không: F = k|q₁q₂|/r² = |q₁q₂|/(4πε₀r²), k = 9·10⁹ N·m²/C²; trong điện môi lực giảm ε lần.",
       "en": "In a vacuum: F = k|q₁q₂|/r² = |q₁q₂|/(4πε₀r²), k = 9 × 10⁹ N m²/C²; in a dielectric the force is ε times smaller."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: lực giữa hai điện tích tăng khi điện tích lớn hơn và giảm rất nhanh khi khoảng cách tăng (theo 1/r²).",
      "en": "Back to the warm-up: the force increases with bigger charges and falls quickly as the distance increases (as 1/r²)."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: like charges repel, unlike charges attract, and F is proportional to one over r squared.",
     "Cùng tổng kết. Nhớ: cùng dấu đẩy, trái dấu hút, và F tỉ lệ với 1/r²."
    ]
   ],
   "hoiGV": [
    [
     "Both charges are doubled and the distance is doubled. What happens to F?",
     "Cả hai điện tích tăng gấp đôi và khoảng cách tăng gấp đôi. F thế nào?",
     "It stays the same: × 4 ÷ 4 (không đổi)."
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
   "meo": "Theo mục “Em đã học” SGK tr.64 và slide kết luận trong PowerPoint của thầy. Phiếu ra lớp (khbd.clil.danhGia.exit): 3 câu – hoàn thành câu Like charges…, khoảng cách giảm 3 lần (lực tăng 9 lần), nghĩa của point charge và electric force."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: Ứng dụng của lực tương tác giữa các điện tích",
    "en": "Period 2 · Activity 4. Application: uses of the force between charges"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Học bài; làm bài tập Sách bài tập Vật lí 11 Bài 16 và đề luyện tập Bài 16 trên trang; hoàn thành Worksheet 16.",
       "en": "Study the lesson; do the Physics 11 workbook exercises for Lesson 16, the Lesson 16 practice test on the website and Worksheet 16."
      },
      {
       "vi": "**Dự án nhóm (2.4.NC1a, 1.1.NC1b, 3.1.NC1a):** chọn một chủ đề – Sơn tĩnh điện hoặc Lọc khí thải bụi nhờ tĩnh điện; tìm kiếm, lọc thông tin và hình ảnh tin cậy; cùng làm poster/Padlet có sơ đồ lực; trả lời các câu hỏi định hướng.",
       "en": "**Group project (2.4.NC1a, 1.1.NC1b, 3.1.NC1a):** choose one topic – electrostatic painting or electrostatic dust filters; search for and filter reliable information and images; make a poster or Padlet together with a force diagram; answer the guiding questions."
      },
      {
       "vi": "**AI (NLc, NLd):** dùng mô phỏng PhET hoặc bảng tính lập bảng F theo r (q không đổi), vẽ đồ thị F – r và F – 1/r²; vẽ sơ đồ khối đầu vào – mô hình – đầu ra.",
       "en": "**AI (NLc, NLd):** use the PhET simulation or a spreadsheet to make a table of F against r (fixed charges), plot F–r and F–1/r² graphs, and draw the input – model – output block diagram."
      },
      {
       "vi": "Chuẩn bị Bài 17. Khái niệm điện trường.",
       "en": "Prepare Lesson 17. The electric field."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish Worksheet 16 and start your group project.",
     "Về nhà, hoàn thành Worksheet 16 và bắt đầu dự án nhóm."
    ],
    [
     "Next time: the electric field.",
     "Buổi sau: điện trường."
    ]
   ],
   "hoiGV": [
    [
     "What shape is the F–1/r² graph?",
     "Đồ thị F theo 1/r² có dạng gì?",
     "A straight line through the origin (đường thẳng qua gốc toạ độ)."
    ]
   ],
   "lenh": [
    [
     "Post your project on the class Padlet before next week.",
     "Đăng dự án lên Padlet của lớp trước tuần sau."
    ]
   ],
   "tu": [
    [
     "project",
     "/ˈprɒdʒekt/",
     "dự án"
    ],
    [
     "poster",
     "/ˈpəʊstə(r)/",
     "áp phích"
    ],
    [
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ]
   ],
   "meo": "Câu hỏi định hướng chủ đề lấy từ slide cuối PowerPoint của thầy (Chủ đề 1: Sơn tĩnh điện – phun sơn hoạt động thế nào, nhược điểm, sơn tĩnh điện hoạt động thế nào, vật liệu vật cần sơn, ưu điểm; Chủ đề 2: Khí thải bụi gây hại gì, công nghệ lọc cũ và nhược điểm, lọc tĩnh điện hoạt động thế nào, ưu điểm). Sản phẩm đáp ứng năng lực số 1.1.NC1b, 2.4.NC1a, 3.1.NC1a và NLc, NLd (Phụ lục III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 17. Khái niệm điện trường.",
      "en": "See you in Lesson 17. The electric field."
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
     "Please tidy up the equipment before you leave.",
     "Các em thu dọn dụng cụ gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
