/* Bài giảng song ngữ – Vật lí 11 – Chương III. Điện trường – Bài 17. Khái niệm điện trường
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 17. Khái niệm điện trường.pptx" (Drive id 1yANDRYrKO04PE6P428laO4sxz1AfnSP7, 90 MB):
     công cụ Drive đọc ra RỖNG (tệp quá lớn) → CHƯA đối chiếu được PowerPoint. Bài giảng soạn theo SGK + Phụ lục III + tài liệu
     tập huấn + trang tóm tắt; mạch bài theo đúng các mục SGK. Thầy mở PPT so lại thứ tự hoạt động, câu hỏi, ví dụ riêng của thầy.
   - SGK Vật lí 11 tr.65–70 (chữ OCR của tệp PDF trên Drive): câu hỏi mở đầu (hai quả cầu tích điện treo bằng dây mảnh),
     I. Khái niệm điện trường (Hình 17.1, 17.2, câu hỏi 1–2), II. Cường độ điện trường (điện tích thử, Hình 17.3, (17.1)–(17.3),
     câu hỏi chứng tỏ phương/chiều/độ lớn của E⃗, câu hỏi vẽ vectơ với Q = 6·10⁻¹⁴ C, câu hỏi Q = 6·10⁻¹³ C ở 1, 2, 3 cm),
     Em có biết (sét, tr.67), Hình 17.4 (nguyên lí chồng chất), câu hỏi 1 (Q₁ = 6·10⁻⁸ C, Q₂ = −2·10⁻⁸ C, AB = 3 cm), câu hỏi 2 (tam giác
     vuông AB = 3 cm, AC = 4 cm, Q₁ = 4,5·10⁻⁸ C, Q₂ = 2·10⁻⁸ C), Em có biết (quả cầu tích điện đều; điện trường Trái Đất 100–200 V/m;
     bụi mịn PM2.5, câu hỏi 120 V/m), III. Điện phổ (Hình 17.6, 17.7, câu hỏi 1–2), Em đã học, Em có thể.
   - Phụ lục III Vật lí 11: 3 tiết, tuần 20–21, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác);
     năng lực số 5.2.NC1b (phần mềm mô phỏng để hình dung điện phổ, đường sức điện), 1.3.NC1a (tổ chức, lưu trữ, so sánh dữ liệu/hình
     ảnh điện phổ: điện tích đơn, hệ hai điện tích), 3.1.NC1a (tạo infographic giải thích tương tác qua điện trường); mục tiêu AI: nhận
     diện khả năng của AI trong việc trực quan hoá các thực thể vô hình (đường sức điện); khung 3439: NLc (kĩ thuật AI nhận diện mẫu
     hình điện phổ; đánh giá độ tin cậy của hình ảnh điện trường do AI tạo ra so với thực nghiệm), NLa (yếu tố nhân văn: đánh giá mức
     hỗ trợ của AI giúp con người hình dung thế giới tự nhiên).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, Lesson 17 – Electric fields: bảng từ vựng 4 từ
     (electric field, electric field strength, electric field lines, charged sphere), Summary, Worksheet 17 (worked example + câu 1–4;
     các giá trị điện tích bị mất khi đọc → tự chọn, ghi rõ trong phieu.nguon).
   - Trang tóm tắt bai/vl11-b17-dien-truong.json (tên tiếng Anh “The electric field”, thuật ngữ test charge, field line, superposition
     principle, tangent, volt per metre; ví dụ 4·10⁻⁸ C – 20 cm – 9 000 V/m; −2·10⁻⁶ C – 5·10³ V/m – 0,01 N; mô phỏng charges-and-fields).
   - Hình: tự vẽ trong vl11-bai17/ (tuong-tac, diem-mn, huong-e, ve-vecto, chong-chat, diem-e0, tam-giac, duong-suc, duong-suc-am,
     ai-anh, trai-dat). Hình 17.6 SGK là ảnh chụp điện phổ – không dùng ảnh chụp, chỉ mô tả và cho xem mô phỏng.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - Chưa đối chiếu PowerPoint của thầy (đọc ra rỗng) – thầy xem lại khởi động, ví dụ, trò chơi có khớp tiến trình của thầy không.
   - Đã xem ảnh trang sách (Drive viewer, trang PDF = trang sách + 1: tr.66–69 SGK) để kiểm số liệu OCR: Q₂ = −2·10⁻⁸ C (câu 1),
     Q₁ = 4,5·10⁻⁸ C, Q₂ = 2·10⁻⁸ C (câu 2); câu vẽ vectơ tr.66: Q = 6·10⁻¹⁴ C, đoạn 1 cm ứng với E = 10⁻¹⁰/(6πε₀) V/m (= 0,6 V/m) –
     OCR đọc nhầm thành 4πε₀; Hình 17.4 (B trái, C phải, A ở đỉnh); Hình 17.7c là hai điện tích trái dấu Q₁ = −Q₂.
   - Em có biết của SGK (OCR) ghi “pm2.5 … đường kính tối đa 2,5 km” → đúng là PM2.5, đường kính tối đa 2,5 μm.
   - Câu hỏi bụi mịn: F = 1,6·10⁻¹⁹·120 = 1,92·10⁻¹⁷ N, hướng xuống (SGK yêu cầu bỏ qua trọng lực). Lưu ý cho thầy: nếu tính trọng lực
     của hạt PM2.5 (khối lượng cỡ 10⁻¹⁴ kg, trọng lực cỡ 10⁻¹³ N) thì lớn hơn lực điện nhiều lần; hạt lơ lửng chủ yếu do lực cản và
     dòng khí. Bài giảng giữ cách giải thích của SGK (lực điện hướng xuống cản hạt bụi bay lên cao, phân tán đi xa) và ghi chú trong meo.
   - Mục tiêu theo yêu cầu cần đạt (Phụ lục I) được viết lại theo SGK “Em có thể”, chưa mở đúng văn bản Phụ lục I – thầy kiểm tra.
   - Từ vựng: bảng của Bộ chỉ có 4 từ → giữ đủ 4 từ của Bộ, thêm 2 từ của trang tóm tắt (test charge, superposition principle) có ghi
     “(thêm)”, vì bộ kiểm tra yêu cầu ≥ 5 từ.
   - Tính lại mọi đáp số: SGK câu vẽ vectơ: 2,25 cm (2 cm) và 1 cm (3 cm); Q = 6·10⁻¹³ C: 54 V/m; 13,5 V/m; 6 V/m; câu 1 (tr.68): điểm cách B ≈ 4,1 cm
     (cách A ≈ 7,1 cm), ngoài đoạn AB, phía B; câu 2: E₁ = 4,5·10⁵ V/m, E₂ = 1,125·10⁵ V/m, E ≈ 4,64·10⁵ V/m; bụi mịn 1,92·10⁻¹⁷ N.
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js, vl11-bai16.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý]; lenh = câu
   lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu
   phẩy thập phân, tiếng Anh dấu chấm. Kí hiệu thống nhất với Bài 16: k = 9·10⁹ N·m²/C², ε₀ = 8,85·10⁻¹² C²/(N·m²), e = 1,6·10⁻¹⁹ C.
   Soạn 14/12/2026 theo SGK + Phụ lục III + tài liệu tập huấn Tập 2 + trang tóm tắt (PPT của thầy không đọc được).
   Thí nghiệm: PhET Charges and Fields (slide 13), kiểm tra 14/12/2026 bằng trình duyệt (tiêu đề “Charges and Fields 1.0.69”). */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 9 hoạt động HĐ1. (8'), HĐ2.1. (17'), HĐ2.2. (20'), HĐ2.3. (25'), HĐ3.1. (20'), HĐ2.4. (30'), HĐ3.2. (15'), HĐ2.5. (25'), HĐ4. (20'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai17",
 "tomTat": "../#/bai/bai-17-khai-niem-dien-truong",
 "tieuDe": {
  "vi": "Bài 17. Khái niệm điện trường",
  "en": "Lesson 17. The electric field"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 20–21 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET Charges and Fields.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET Charges and Fields simulation."
    },
    {
     "vi": "Hai quả cầu nhẹ (bấc, xốp bọc giấy bạc) treo bằng chỉ trên giá; thước nhựa, mảnh len để làm nhiễm điện; hai nam châm thẳng.",
     "en": "Two light balls (pith or foil-covered foam) hung on threads from a stand; a plastic ruler and wool to charge them; two bar magnets."
    },
    {
     "vi": "Nếu có: khay dầu, mạt cưa (hoặc bột semolina), hai điện cực và máy phát tĩnh điện để tạo điện phổ; phiếu từ vựng, Worksheet 17, phiếu “Ảnh AI vẽ đường sức điện”.",
     "en": "If possible: a tray of oil, sawdust (or semolina), two electrodes and an electrostatic generator to show field patterns; the vocabulary list, Worksheet 17 and the “AI field-line pictures” sheet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ, bút màu.",
     "en": "Physics 11 textbook, notebook, calculator, ruler, coloured pens."
    },
    {
     "vi": "Ôn định luật Coulomb (Bài 16), từ trường của nam châm (KHTN 9), quy tắc tổng hợp vectơ; đọc trước SGK tr.65–70.",
     "en": "Review Coulomb's law (Lesson 16), the magnetic field of a magnet (Science 9) and vector addition; read pages 65–70."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để chạy mô phỏng, chụp và lưu ảnh điện phổ, làm infographic.",
     "en": "One phone or computer per group (if possible) to run the simulation, save field-pattern pictures and make an infographic."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 17 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “Field lines point away from a positive charge and towards a negative charge” và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm làm infographic tiếng Anh “How do charges interact without touching?” (năng lực số 3.1.NC1a) và trình bày 2 phút. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en.",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 17 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “Field lines point away from a positive charge and towards a negative charge” and a few English questions. Stronger classes: Level 3 – groups make an English infographic “How do charges interact without touching?” (digital skill 3.1.NC1a) and give a 2-minute talk. Advanced classes: Level 4 – teach the whole lesson in English, following the English column."
   },
   "nguonTu": "Bốn từ khoá đầu (nghĩa và câu ví dụ) lấy đúng bảng từ vựng Lesson 17 – Electric fields, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hai từ cuối (test charge, superposition principle) thêm theo trang tóm tắt của bài, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "electric field",
     "am": "/ɪˈlektrɪk fiːld/",
     "nghia": "điện trường",
     "cau": "A charged object produces an electric field around it."
    },
    {
     "tu": "electric field strength",
     "am": "/ɪˈlektrɪk fiːld streŋθ/",
     "nghia": "cường độ điện trường",
     "cau": "The electric field strength decreases as the distance from the charge increases."
    },
    {
     "tu": "electric field lines",
     "am": "/ɪˈlektrɪk fiːld laɪnz/",
     "nghia": "đường sức điện",
     "cau": "Electric field lines point away from a positive charge and towards a negative charge."
    },
    {
     "tu": "charged sphere",
     "am": "/tʃɑːdʒd sfɪə(r)/",
     "nghia": "quả cầu tích điện",
     "cau": "The charge on a charged sphere is distributed over its surface."
    },
    {
     "tu": "test charge (thêm)",
     "am": "/test tʃɑːdʒ/",
     "nghia": "điện tích thử",
     "cau": "We place a small positive test charge at a point to detect the electric field there."
    },
    {
     "tu": "superposition principle (thêm)",
     "am": "/ˌsuːpəpəˈzɪʃn ˈprɪnsəpl/",
     "nghia": "nguyên lí chồng chất",
     "cau": "By the superposition principle, the total field is the vector sum of the fields of all the charges."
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
       "An electric field is a region of space in which a charged object experiences a force.",
       "Electric field strength is the force per unit positive charge at a point."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả hướng của vectơ, đường sức",
       "en": "Describing directions of vectors and field lines"
      },
      "mau": [
       "The field points away from a positive charge and towards a negative charge.",
       "The force on a negative charge is opposite to the field."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, lập luận tỉ lệ",
       "en": "Comparing and reasoning with proportions"
      },
      "mau": [
       "The field at N is stronger than the field at M because N is closer to the charge.",
       "If the distance is tripled, the field strength becomes nine times smaller."
      ]
     },
     {
      "chucNang": {
       "vi": "Trình bày lời giải, nêu kết quả có đơn vị",
       "en": "Presenting a solution with a unit"
      },
      "mau": [
       "The field at P due to q₁ acts to the right.",
       "The resultant field strength is … volts per metre."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi giải thích vì sao hai quả cầu tương tác mà không chạm nhau, đọc công thức E = F/q, mô tả hướng của E⃗, so sánh điện trường gần – xa, tả đường sức điện trong mô phỏng, nhận xét ảnh AI, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they explain why two balls interact without touching, read E = F/q aloud, describe the direction of the field, compare near and far fields, describe field lines in the simulation, judge AI pictures, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Điện trường là dạng vật chất quanh điện tích, truyền tương tác điện; cường độ điện trường E⃗ = F⃗/q, đơn vị V/m; E = |Q|/(4πε₀r²) của điện tích điểm; nguyên lí chồng chất; điện phổ, đường sức điện.",
     "en": "The electric field is a form of matter around a charge that carries the electric interaction; field strength E⃗ = F⃗/q in V/m; E = |Q|/(4πε₀r²) for a point charge; the superposition principle; field patterns and field lines."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, mô tả hướng, so sánh và trình bày lời giải trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to define, describe directions, compare and present solutions in group work, reports and games."
    },
    "cognition": {
     "vi": "Suy luận tương tự từ trường – điện trường; dùng điện tích thử để “đo” điện trường; khái quát E không phụ thuộc q; tổng hợp vectơ tìm điểm có E = 0; đánh giá hình ảnh do AI tạo ra bằng tính chất đường sức.",
     "en": "Reasoning by analogy from magnetic to electric fields; using a test charge to “measure” the field; generalising that E does not depend on q; adding vectors to find where E = 0; judging AI-made pictures with the properties of field lines."
    },
    "culture": {
     "vi": "Sét trong cơn dông; điện trường của Trái Đất ngay sát mặt đất; bụi mịn PM2.5 ô nhiễm ở thành phố lớn; Michael Faraday và ý tưởng “đường sức”.",
     "en": "Lightning in thunderstorms; the Earth's electric field near the ground; PM2.5 fine dust pollution in big cities; Michael Faraday and the idea of “lines of force”."
    }
   },
   "phieu": {
    "tomTat": [
     "An electric field is a region of space in which a charged object experiences a force. It exists around a charge or a charged object.",
     "Electric field strength is the force per unit positive charge at a point in the field: E = F/q. It is a vector quantity; its SI unit is the volt per metre (V/m).",
     "The field strength of an isolated point charge Q at distance r is E = |Q|/(4πε₀r²) = k|Q|/r². The equation can be used for a point charge or, at points outside it, a uniformly charged sphere (r measured from the centre).",
     "Electric field lines emerge from positive charges and end on negative charges. They can be seen by placing charged electrodes in a tray of oil sprinkled with small insulating particles (e.g. semolina)."
    ],
    "viDu": {
     "de": "Two positive point charges, q₁ = +2.0 × 10⁻⁸ C and q₂ = +4.0 × 10⁻⁸ C, are fixed 0.60 m apart in air. Point P lies on the line joining the charges, 0.20 m from q₁. Determine the magnitude and direction of the resultant electric field strength at P.",
     "buoc": [
      "Step 1 – The field at P due to q₁ acts to the right (away from q₁): E₁ = kq₁/r₁² = 9 × 10⁹ × 2.0 × 10⁻⁸/0.20² = 4.5 × 10³ V/m.",
      "Step 2 – The field at P due to q₂ acts to the left (away from q₂): E₂ = kq₂/r₂² = 9 × 10⁹ × 4.0 × 10⁻⁸/0.40² = 2.25 × 10³ V/m.",
      "Step 3 – Since the two fields act in opposite directions, E = E₁ − E₂ = 4.5 × 10³ − 2.25 × 10³ = 2.25 × 10³ V/m, directed to the right (towards q₂)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The distance from a point charge is tripled. The electric field strength",
      "chon": [
       "is tripled.",
       "becomes three times smaller.",
       "becomes nine times smaller.",
       "does not change."
      ],
      "dung": 2,
      "dap": "C. E is inversely proportional to r², so tripling r makes E nine times smaller."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "electric field",
        "điện trường"
       ],
       [
        "electric field strength",
        "cường độ điện trường"
       ],
       [
        "electric field lines",
        "đường sức điện"
       ],
       [
        "charged sphere",
        "quả cầu tích điện"
       ]
      ],
      "dap": "1 – điện trường; 2 – cường độ điện trường; 3 – đường sức điện; 4 – quả cầu tích điện."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Electric field lines start on ______ charges and end on ______ charges. The SI unit of electric field strength is the ______.",
      "dap": "positive; negative; volt per metre (V/m)."
     },
     {
      "loai": "dungSai",
      "de": "A point charge Q = +4.0 × 10⁻⁸ C is placed in air. Point M is 0.20 m from Q.",
      "y": [
       {
        "en": "The electric field strength at M is 9.0 × 10³ V/m.",
        "dung": true
       },
       {
        "en": "The field at M points towards Q.",
        "dung": false
       },
       {
        "en": "A charge q = −1.0 × 10⁻⁹ C placed at M feels a force of 9.0 × 10⁻⁶ N.",
        "dung": true
       },
       {
        "en": "The force on that negative charge points towards Q.",
        "dung": true
       }
      ],
      "dap": "a True: E = 9 × 10⁹ × 4.0 × 10⁻⁸/0.20² = 9.0 × 10³ V/m. b False: Q is positive, so the field points away from Q. c True: F = |q|E = 1.0 × 10⁻⁹ × 9.0 × 10³ = 9.0 × 10⁻⁶ N. d True: for a negative charge the force is opposite to the field, so it points towards Q."
     },
     {
      "loai": "tinh",
      "de": "A point charge Q₁ = +6.0 × 10⁻⁸ C is placed at point A, and a point charge Q₂ = −2.0 × 10⁻⁸ C is placed at point B, which is 4.0 cm from A, in air. Determine the position(s) at which the resultant electric field strength is zero.",
      "dap": "Between A and B both fields point towards B, so E ≠ 0 there. The point must be outside AB, closer to the smaller charge Q₂. Let x = distance from B: 6.0/(4.0 + x)² = 2.0/x² → (4.0 + x)/x = √3 → x = 4.0/(√3 − 1) ≈ 5.5 cm. The point is 5.5 cm from B and 9.5 cm from A, on the side of B."
     },
     {
      "loai": "tinh",
      "de": "A point charge of +5.0 × 10⁻⁹ C is placed at point O in air. a) Calculate the electric field strength at a point 0.20 m from the charge. b) Calculate the electric field strength at a point 0.50 m from the charge. c) Determine how many times greater the field strength is at 0.20 m than at 0.50 m. d) State the direction of the electric field at each point.",
      "dap": "a) E = 9 × 10⁹ × 5.0 × 10⁻⁹/0.20² = 1.125 × 10³ V/m. b) E = 9 × 10⁹ × 5.0 × 10⁻⁹/0.50² = 180 V/m. c) (0.50/0.20)² = 6.25 times. d) Away from O, along the line from O to the point."
     },
     {
      "loai": "tinh",
      "de": "Triangle ABC is right-angled at A, with AB = 3 cm and AC = 4 cm. A point charge Q₁ = +4.5 × 10⁻⁸ C is placed at B, and a point charge Q₂ = +2.0 × 10⁻⁸ C is placed at C (in air). a) Calculate the electric field strength at A due to each charge. b) Determine the magnitude of the resultant electric field strength at A.",
      "dap": "a) E₁ = 9 × 10⁹ × 4.5 × 10⁻⁸/0.03² = 4.5 × 10⁵ V/m (along BA, away from B); E₂ = 9 × 10⁹ × 2.0 × 10⁻⁸/0.04² = 1.125 × 10⁵ V/m (along CA, away from C). b) The two fields are perpendicular: E = √(E₁² + E₂²) ≈ 4.64 × 10⁵ V/m."
     },
     {
      "loai": "tinh",
      "de": "Two identical positive point charges of +3.0 × 10⁻⁸ C are fixed 0.60 m apart in air. Point P is 0.20 m from the left-hand charge and 0.40 m from the right-hand charge. a) Calculate the field at P due to the left-hand charge. b) Calculate the field at P due to the right-hand charge. c) Determine the magnitude and direction of the resultant field at P. d) Explain why the resultant field at P is not zero.",
      "dap": "a) 9 × 10⁹ × 3.0 × 10⁻⁸/0.20² = 6.75 × 10³ V/m, to the right. b) 9 × 10⁹ × 3.0 × 10⁻⁸/0.40² ≈ 1.69 × 10³ V/m, to the left. c) E ≈ 6.75 × 10³ − 1.69 × 10³ ≈ 5.06 × 10³ V/m, to the right. d) P is not the midpoint, so the two opposite fields have different sizes; they cancel only at the midpoint."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why we use a small test charge to detect an electric field. Does the field strength at a point depend on the test charge?",
      "dap": "A small test charge hardly changes the field we want to measure. The force on it is proportional to q, so the ratio F/q is the same for any test charge: the field strength depends only on the charges that make the field and on the position, not on the test charge."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 17, Lesson 17 – Electric fields, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11). Tài liệu mất giá trị điện tích khi đọc nên tự chọn: ví dụ mẫu q₁ = 2,0·10⁻⁸ C, q₂ = 4,0·10⁻⁸ C (2,25·10³ V/m); câu 1 dùng điện tích của SGK với AB = 4,0 cm như tài liệu (≈ 5,5 cm từ B); câu 2 Q = 5,0·10⁻⁹ C (1 125 V/m; 180 V/m; 6,25 lần); câu 3 dùng số liệu SGK (4,64·10⁵ V/m); câu 4 q = 3,0·10⁻⁸ C (5,06·10³ V/m). Thêm câu chọn, nối cột, điền khuyết, đúng/sai (theo ví dụ trang tóm tắt: 9 000 V/m) và câu giải thích."
   },
   "docCongThuc": [
    [
     "E = F/q",
     "E equals F over q",
     "Electric field strength: the force per unit positive charge."
    ],
    [
     "E⃗ = F⃗/q  ⇔  F⃗ = qE⃗",
     "vector E equals vector F over q; vector F equals q times vector E",
     "The force on a charge q placed in a field E."
    ],
    [
     "E = |Q|/(4πε₀r²) = k|Q|/r²",
     "E equals the modulus of Q over four pi epsilon nought r squared",
     "The field strength of a point charge Q at distance r in a vacuum or air."
    ],
    [
     "E⃗ = E⃗₁ + E⃗₂ + E⃗₃ + …",
     "vector E equals vector E one plus vector E two plus …",
     "The superposition principle."
    ],
    [
     "1 V/m = 1 N/C",
     "one volt per metre equals one newton per coulomb",
     "Two equivalent units of electric field strength."
    ],
    [
     "E ∝ 1/r²",
     "E is inversely proportional to r squared",
     "Double the distance, a quarter of the field."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được điện trường là dạng vật chất tồn tại quanh điện tích, truyền tương tác điện; nhận biết điện trường bằng điện tích thử.",
      "en": "States that the electric field is a form of matter around a charge that carries the electric interaction; detects a field with a test charge."
     },
     {
      "vi": "Định nghĩa được cường độ điện trường E = F/q, đơn vị V/m; xác định phương, chiều, độ lớn của E⃗ của điện tích điểm; vẽ đúng vectơ.",
      "en": "Defines field strength E = F/q in V/m; finds the direction and size of the field of a point charge; draws the vector correctly."
     },
     {
      "vi": "Vận dụng nguyên lí chồng chất tìm điện trường tổng hợp, điểm có E = 0; vẽ và mô tả đường sức điện của một, hai điện tích; giải thích điện trường gần mặt đất.",
      "en": "Uses superposition to find the resultant field and a point where E = 0; draws and describes field lines of one or two charges; explains the field near the ground."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electric field, electric field strength, electric field lines, charged sphere, test charge.",
      "en": "Uses the key words correctly: electric field, electric field strength, electric field lines, charged sphere, test charge."
     },
     {
      "vi": "Đọc được “E equals F over q”, nói được câu mô tả hướng “The field points away from a positive charge”.",
      "en": "Reads “E equals F over q” aloud and says direction sentences such as “The field points away from a positive charge”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “Field lines point … from a positive charge and … a negative charge.”",
      "en": "Complete: “Field lines point … from a positive charge and … a negative charge.”"
     },
     {
      "vi": "Khoảng cách tới điện tích điểm tăng 2 lần thì cường độ điện trường thay đổi thế nào? (Đáp số: giảm 4 lần)",
      "en": "The distance from a point charge is doubled. How does the field strength change? (Answer: four times smaller)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của electric field strength và electric field lines.",
      "en": "Give the Vietnamese meaning of electric field strength and electric field lines."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Không chạm nhau, vì sao vẫn tương tác? (8 phút)",
     "en": "Activity 1. Warm-up: why do charges interact without touching? (8 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Dự đoán – quan sát – giải thích",
     "en": "Predict – observe – explain"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; nêu được vấn đề: vì sao hai điện tích không tiếp xúc vẫn tương tác được.",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; raise the question: why can two charges interact without touching?"
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 5.2.NC1b, 1.3.NC1a, 3.1.NC1a, AI NLc, NLa; bảng từ vựng Lesson 17; câu hỏi mở đầu SGK tr.65 (hai quả cầu tích điện cùng dấu treo bằng dây mảnh); ô chữ 5 hàng, từ khoá FIELD.",
     "en": "Objectives; digital skills and AI goals; the Lesson 17 vocabulary list; the opening question on p.65 (two like-charged balls on threads); a 5-row crossword with the keyword FIELD."
    },
    "sanPham": {
     "vi": "Dự đoán của học sinh (“có gì đó trong khoảng không gian giữa hai quả cầu”); từ khoá FIELD.",
     "en": "Ss' predictions (“something in the space between the balls”); the keyword FIELD."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, học sinh đọc thầm, GV đọc mẫu (slide 4); biểu diễn hai quả cầu nhiễm điện treo gần nhau, nêu câu hỏi SGK (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the lesson, objectives and digital/AI goals (slides 1–3); T hands out the vocabulary list, Ss read silently, T models the words (slide 4); T shows two charged balls hanging close together and asks the textbook question (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Look at the two balls. They do not touch, but they push each other away.",
        "Nhìn hai quả cầu. Chúng không chạm nhau nhưng vẫn đẩy nhau ra."
       ],
       [
        "Listen and repeat: electric field, field strength, field lines.",
        "Nghe và nhắc lại: electric field, field strength, field lines."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; quan sát quả cầu lệch, thảo luận cặp, ghi dự đoán; các đội giải ô chữ.",
      "en": "Ss read the list and repeat after T; they watch the balls swing apart, discuss in pairs and write a prediction; teams solve the crossword.",
      "noi": [
       [
        "Talk to your partner: what carries the force?",
        "Bàn với bạn: cái gì truyền lực?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Vài học sinh nêu dự đoán; đội đoán đúng từ khoá được cộng điểm.",
      "en": "Some Ss give their predictions; the team that finds the keyword gets points.",
      "noi": [
       [
        "Is it the air? Would they still repel in a vacuum?",
        "Có phải không khí không? Trong chân không chúng có còn đẩy nhau không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi các dự đoán lên góc bảng, dẫn vào bài: câu trả lời là “điện trường”.",
      "en": "T writes the predictions in the corner of the board and leads in: the answer is “the electric field”.",
      "noi": [
       [
        "The keyword is FIELD. Today we meet the electric field.",
        "Từ khoá là FIELD. Hôm nay ta làm quen với điện trường."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu khái niệm điện trường (17 phút)",
     "en": "Activity 2.1. Electric fields (17 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 17,
    "phuongPhap": {
     "vi": "Hợp tác nhóm, kĩ thuật khăn trải bàn; so sánh với từ trường đã học",
     "en": "Group cooperation, placemat technique; comparison with the magnetic field already learnt"
    },
    "mucTieu": {
     "vi": "Nêu được điện trường là dạng vật chất tồn tại quanh điện tích, do điện tích tạo ra và truyền tương tác giữa các điện tích; nêu được cách nhận biết điện trường.",
     "en": "State that the electric field is a form of matter made by charges, existing around them and carrying the interaction between them; state how to detect it."
    },
    "noiDung": {
     "vi": "Hình 17.1, 17.2; câu hỏi 1 (không khí có truyền tương tác không?), câu hỏi 2 (phát hiện điện trường bằng cách nào?); so sánh với từ trường; kết luận khái niệm điện trường.",
     "en": "Figures 17.1, 17.2; question 1 (does the air carry the interaction?), question 2 (how can we detect the field?); the analogy with the magnetic field; the definition of the electric field."
    },
    "sanPham": {
     "vi": "Câu trả lời câu hỏi 1, 2; định nghĩa điện trường trong vở.",
     "en": "Answers to questions 1 and 2; the definition of the electric field in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 17.1, 17.2, giao nhóm đôi trả lời câu hỏi 1, 2 (slide 7); yêu cầu đọc SGK, rút ra khái niệm (slide 8).",
      "en": "T shows Figures 17.1 and 17.2 and asks pairs to answer questions 1 and 2 (slide 7); Ss read the book and state the concept (slide 8).",
      "noi": [
       [
        "Does the air carry the electric force? Think about a vacuum.",
        "Không khí có truyền lực điện không? Hãy nghĩ tới chân không."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh so sánh với hai nam châm, thảo luận; đọc SGK, ghi định nghĩa.",
      "en": "Ss compare with two magnets and discuss; they read the book and write the definition.",
      "noi": [
       [
        "A magnet has a magnetic field around it. What does a charge have?",
        "Nam châm có từ trường xung quanh. Điện tích có gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trả lời; học sinh khác bổ sung.",
      "en": "Pair speakers answer; other Ss add ideas.",
      "noi": [
       [
        "How can we tell that there is an electric field at a point?",
        "Làm sao biết tại một điểm có điện trường?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: điện trường là dạng vật chất tồn tại quanh điện tích, truyền tương tác điện; nhận biết bằng lực điện tác dụng lên điện tích đặt trong nó; bài này chỉ xét điện tích đứng yên.",
      "en": "T concludes: the electric field is a form of matter around a charge that carries the electric interaction; we detect it by the force on a charge placed in it; in this lesson we only study charges at rest.",
      "noi": [
       [
        "Charges talk to each other through their fields.",
        "Các điện tích “nói chuyện” với nhau qua điện trường."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tìm hiểu cường độ điện trường (20 phút)",
     "en": "Activity 2.2. Electric field strength (20 min)"
    },
    "slide": [
     9,
     10
    ],
    "tiet": 1,
    "phut": 20,
    "phuongPhap": {
     "vi": "Giải quyết vấn đề từ bảng số liệu; nghĩ cá nhân – trao đổi cặp – chia sẻ",
     "en": "Problem solving from a data table; think – pair – share"
    },
    "mucTieu": {
     "vi": "Nêu được ý nghĩa và định nghĩa cường độ điện trường E = F/q, đơn vị V/m; chứng tỏ được phương, chiều, độ lớn của vectơ E⃗; viết được F⃗ = qE⃗.",
     "en": "State the meaning and definition of field strength E = F/q in V/m; show the direction and size of the field vector; write F⃗ = qE⃗."
    },
    "noiDung": {
     "vi": "Điện tích thử; Hình 17.3 (điện trường tại N mạnh hơn tại M); công thức (17.1), (17.2); câu hỏi SGK tr.66 chứng tỏ phương, chiều, độ lớn của E⃗.",
     "en": "The test charge; Figure 17.3 (the field at N is stronger than at M); equations (17.1), (17.2); the question on p.66 about the direction and size of the field vector."
    },
    "sanPham": {
     "vi": "Định nghĩa, công thức, đơn vị trong vở; lời chứng tỏ 3 ý của câu hỏi SGK; câu trả lời câu hỏi nhanh.",
     "en": "The definition, formula and unit in notebooks; the 3-point explanation for the textbook question; answers to the quick questions."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu vấn đề “đo độ mạnh yếu của điện trường bằng cách nào?”, giới thiệu điện tích thử, Hình 17.3 (slide 9); giao chứng tỏ 3 ý về vectơ E⃗ (slide 10).",
      "en": "T asks “how can we measure how strong a field is?”, introduces the test charge and Figure 17.3 (slide 9); Ss show the 3 properties of the field vector (slide 10).",
      "noi": [
       [
        "We use a small positive test charge as a detector.",
        "Ta dùng một điện tích thử dương, nhỏ làm “máy dò”."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh so sánh lực tại M, N; nhận xét F tỉ lệ với q nên F/q không đổi; thảo luận nhóm đôi các ý về phương, chiều, độ lớn.",
      "en": "Ss compare the forces at M and N; they notice that F is proportional to q so F/q stays the same; pairs discuss the direction and size.",
      "noi": [
       [
        "Double the test charge. What happens to the force? And to F over q?",
        "Tăng gấp đôi điện tích thử. Lực thế nào? Còn F/q?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh đọc to định nghĩa bằng tiếng Anh; lên bảng vẽ F⃗ khi q > 0 và q < 0.",
      "en": "Ss read the definition aloud in English; they draw the force for q > 0 and q < 0 on the board.",
      "noi": [
       [
        "Read it aloud: E equals F over q.",
        "Đọc to: E bằng F chia q."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: E = F/q (V/m), E⃗ = F⃗/q; E⃗ cùng phương với F⃗, cùng chiều khi q > 0, ngược chiều khi q < 0; E không phụ thuộc điện tích thử.",
      "en": "T concludes: E = F/q (V/m), E⃗ = F⃗/q; the field is along the force, in the same direction for q > 0 and opposite for q < 0; E does not depend on the test charge.",
      "noi": [
       [
        "The field belongs to the source charge, not to the test charge.",
        "Điện trường là của điện tích nguồn, không phải của điện tích thử."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Tìm hiểu điện trường của một điện tích điểm (25 phút)",
     "en": "Activity 2.3. The field of a point charge (25 min)"
    },
    "slide": [
     11,
     11
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "Suy luận từ hai công thức đã biết; hoạt động cặp đôi",
     "en": "Reasoning from two known formulas; pair work"
    },
    "mucTieu": {
     "vi": "Sử dụng biểu thức E = |Q|/(4πε₀r²) tính và mô tả được cường độ điện trường của điện tích điểm; vẽ được vectơ theo tỉ lệ; quan sát điện trường bằng mô phỏng.",
     "en": "Use E = |Q|/(4πε₀r²) to calculate and describe the field of a point charge; draw vectors to scale; observe the field with a simulation."
    },
    "noiDung": {
     "vi": "Công thức (17.3), hướng E⃗ đối với Q > 0, Q < 0; ví dụ trang tóm tắt (9 000 V/m); câu hỏi SGK tr.66–67: vẽ vectơ (2,25 cm; 1 cm), Q = 6·10⁻¹³ C ở 1, 2, 3 cm (54; 13,5; 6 V/m); mô phỏng PhET Charges and Fields.",
     "en": "Equation (17.3), the direction for Q > 0 and Q < 0; the summary example (9,000 V/m); the questions on pp.66–67: drawing vectors (2.25 cm; 1 cm), Q = 6 × 10⁻¹³ C at 1, 2, 3 cm (54; 13.5; 6 V/m); the PhET Charges and Fields simulation."
    },
    "sanPham": {
     "vi": "Hình vẽ vectơ E⃗ theo tỉ lệ trong vở; bảng E theo r; ảnh chụp/lưu mô phỏng của nhóm (1.3.NC1a).",
     "en": "Field vectors drawn to scale in notebooks; a table of E against r; each group's saved simulation pictures (1.3.NC1a)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn suy ra (17.3) từ định luật Coulomb (slide 11); giao câu hỏi SGK theo cặp (slide 12); mở mô phỏng, giao phiếu quan sát (slide 13).",
      "en": "T guides Ss to derive (17.3) from Coulomb's law (slide 11); pairs do the textbook questions (slide 12); T opens the simulation and gives an observation sheet (slide 13).",
      "noi": [
       [
        "Put Coulomb's law into E equals F over q. What do you get?",
        "Thay định luật Coulomb vào E = F/q. Em được gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh biến đổi công thức, tính E, vẽ vectơ bằng thước theo tỉ lệ; làm mô phỏng, bật “Electric Field”, đặt cảm biến E ở các khoảng cách, lưu ảnh.",
      "en": "Ss rearrange the formula, calculate E and draw vectors to scale with a ruler; in the simulation they turn on “Electric Field”, place E-field sensors at different distances and save pictures.",
      "noi": [
       [
        "Use one centimetre for each unit of field strength.",
        "Dùng một xentimét cho mỗi đơn vị cường độ điện trường."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp lên bảng vẽ vectơ; nhóm báo cáo số đo cảm biến và nhận xét gần – xa.",
      "en": "Pairs draw the vectors on the board; groups report the sensor readings and compare near and far.",
      "noi": [
       [
        "What happens to the arrows as you move away from the charge?",
        "Các mũi tên thay đổi thế nào khi đi xa điện tích?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: E tỉ lệ thuận với |Q|, tỉ lệ nghịch với r², không phụ thuộc q; E⃗ hướng ra xa Q > 0, hướng về Q < 0; công thức dùng được cho quả cầu tích điện đều (r tính từ tâm).",
      "en": "T concludes: E is proportional to |Q| and inversely proportional to r², and does not depend on q; the field points away from Q > 0 and towards Q < 0; the formula also works outside a uniformly charged sphere (r from the centre).",
      "noi": [
       [
        "Close to the charge, the field is strong; far away, it is weak.",
        "Gần điện tích, điện trường mạnh; ở xa, điện trường yếu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập cơ bản (20 phút)",
     "en": "Activity 3.1. Basic practice (20 min)"
    },
    "slide": [
     12,
     13
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "Suy luận từ hai công thức đã biết; hoạt động cặp đôi",
     "en": "Reasoning from two known formulas; pair work"
    },
    "mucTieu": {
     "vi": "Sử dụng biểu thức E = |Q|/(4πε₀r²) tính và mô tả được cường độ điện trường của điện tích điểm; vẽ được vectơ theo tỉ lệ; quan sát điện trường bằng mô phỏng.",
     "en": "Use E = |Q|/(4πε₀r²) to calculate and describe the field of a point charge; draw vectors to scale; observe the field with a simulation."
    },
    "noiDung": {
     "vi": "Công thức (17.3), hướng E⃗ đối với Q > 0, Q < 0; ví dụ trang tóm tắt (9 000 V/m); câu hỏi SGK tr.66–67: vẽ vectơ (2,25 cm; 1 cm), Q = 6·10⁻¹³ C ở 1, 2, 3 cm (54; 13,5; 6 V/m); mô phỏng PhET Charges and Fields.",
     "en": "Equation (17.3), the direction for Q > 0 and Q < 0; the summary example (9,000 V/m); the questions on pp.66–67: drawing vectors (2.25 cm; 1 cm), Q = 6 × 10⁻¹³ C at 1, 2, 3 cm (54; 13.5; 6 V/m); the PhET Charges and Fields simulation."
    },
    "sanPham": {
     "vi": "Hình vẽ vectơ E⃗ theo tỉ lệ trong vở; bảng E theo r; ảnh chụp/lưu mô phỏng của nhóm (1.3.NC1a).",
     "en": "Field vectors drawn to scale in notebooks; a table of E against r; each group's saved simulation pictures (1.3.NC1a)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn suy ra (17.3) từ định luật Coulomb (slide 11); giao câu hỏi SGK theo cặp (slide 12); mở mô phỏng, giao phiếu quan sát (slide 13).",
      "en": "T guides Ss to derive (17.3) from Coulomb's law (slide 11); pairs do the textbook questions (slide 12); T opens the simulation and gives an observation sheet (slide 13).",
      "noi": [
       [
        "Put Coulomb's law into E equals F over q. What do you get?",
        "Thay định luật Coulomb vào E = F/q. Em được gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh biến đổi công thức, tính E, vẽ vectơ bằng thước theo tỉ lệ; làm mô phỏng, bật “Electric Field”, đặt cảm biến E ở các khoảng cách, lưu ảnh.",
      "en": "Ss rearrange the formula, calculate E and draw vectors to scale with a ruler; in the simulation they turn on “Electric Field”, place E-field sensors at different distances and save pictures.",
      "noi": [
       [
        "Use one centimetre for each unit of field strength.",
        "Dùng một xentimét cho mỗi đơn vị cường độ điện trường."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp lên bảng vẽ vectơ; nhóm báo cáo số đo cảm biến và nhận xét gần – xa.",
      "en": "Pairs draw the vectors on the board; groups report the sensor readings and compare near and far.",
      "noi": [
       [
        "What happens to the arrows as you move away from the charge?",
        "Các mũi tên thay đổi thế nào khi đi xa điện tích?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: E tỉ lệ thuận với |Q|, tỉ lệ nghịch với r², không phụ thuộc q; E⃗ hướng ra xa Q > 0, hướng về Q < 0; công thức dùng được cho quả cầu tích điện đều (r tính từ tâm).",
      "en": "T concludes: E is proportional to |Q| and inversely proportional to r², and does not depend on q; the field points away from Q > 0 and towards Q < 0; the formula also works outside a uniformly charged sphere (r from the centre).",
      "noi": [
       [
        "Close to the charge, the field is strong; far away, it is weak.",
        "Gần điện tích, điện trường mạnh; ở xa, điện trường yếu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Tìm hiểu điện trường của nhiều điện tích điểm (30 phút)",
     "en": "Activity 2.4. The field of several point charges (30 min)"
    },
    "slide": [
     14,
     15
    ],
    "tiet": 3,
    "phut": 30,
    "phuongPhap": {
     "vi": "GV làm mẫu – cả lớp cùng làm – HS tự làm",
     "en": "Teacher models – whole class together – students alone"
    },
    "mucTieu": {
     "vi": "Mô tả được lực điện tổng hợp lên điện tích thử; phát biểu và vận dụng được nguyên lí chồng chất điện trường; tìm được điểm có E = 0.",
     "en": "Describe the resultant force on a test charge; state and use the superposition principle; find a point where E = 0."
    },
    "noiDung": {
     "vi": "Em có biết (sét); câu hỏi Hình 17.4; E⃗ = E⃗₁ + E⃗₂ + …; ví dụ mẫu Worksheet 17 (2,25·10³ V/m); câu hỏi 1 SGK tr.68 (≈ 4,1 cm từ B, ngoài AB).",
     "en": "Did you know (lightning); the Figure 17.4 question; E⃗ = E⃗₁ + E⃗₂ + …; the Worksheet 17 worked example (2.25 × 10³ V/m); question 1 on p.68 (≈ 4.1 cm from B, outside AB)."
    },
    "sanPham": {
     "vi": "Hình vẽ lực tổng hợp Hình 17.4; lời giải ví dụ mẫu 3 bước; lời giải câu 1.",
     "en": "The resultant-force drawing for Figure 17.4; the 3-step worked example; the solution to question 1."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV kể chuyện sét, giao vẽ lực tổng hợp Hình 17.4 (slide 14); trình bày nguyên lí, cùng giải ví dụ mẫu (slide 15); giao câu 1 theo nhóm, yêu cầu lập luận vùng trước khi tính (slide 16).",
      "en": "T tells the lightning story and asks Ss to draw the resultant force in Figure 17.4 (slide 14); T presents the principle and solves the worked example with the class (slide 15); groups do question 1, reasoning about regions before calculating (slide 16).",
      "noi": [
       [
        "Draw each field first, then add them like forces.",
        "Vẽ từng điện trường trước, rồi cộng như cộng lực."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ bằng quy tắc hình bình hành; giải ví dụ theo bước; nhóm xét ba vùng (trái A, giữa AB, phải B) cho câu 1.",
      "en": "Ss draw with the parallelogram rule; they follow the steps of the example; groups check three regions (left of A, between A and B, right of B) for question 1.",
      "noi": [
       [
        "Between A and B, do the two fields point the same way?",
        "Giữa A và B, hai điện trường có cùng chiều không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày lập luận vùng và kết quả; lớp nhận xét.",
      "en": "Group speakers present their region reasoning and results; the class comments.",
      "noi": [
       [
        "Why must the point be closer to the smaller charge?",
        "Vì sao điểm đó phải gần điện tích nhỏ hơn?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: điện trường tổng hợp là tổng vectơ; điểm E = 0 nằm trên đường nối hai điện tích, ngoài đoạn nếu trái dấu (gần điện tích nhỏ hơn), trong đoạn nếu cùng dấu.",
      "en": "T concludes: the resultant field is a vector sum; a zero-field point lies on the line through the charges – outside the segment for unlike charges (near the smaller one), inside for like charges.",
      "noi": [
       [
        "Fields add like vectors, not like numbers.",
        "Điện trường cộng như vectơ, không cộng như số."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập vận dụng (15 phút)",
     "en": "Activity 3.2. Practice: applying the ideas (15 min)"
    },
    "slide": [
     16,
     17
    ],
    "tiet": 3,
    "phut": 15,
    "phuongPhap": {
     "vi": "GV làm mẫu – cả lớp cùng làm – HS tự làm",
     "en": "Teacher models – whole class together – students alone"
    },
    "mucTieu": {
     "vi": "Mô tả được lực điện tổng hợp lên điện tích thử; phát biểu và vận dụng được nguyên lí chồng chất điện trường; tìm được điểm có E = 0. Vận dụng công thức điện trường điện tích điểm và nguyên lí chồng chất cho hai điện trường vuông góc; biết điều kiện dùng công thức cho quả cầu tích điện.",
     "en": "Describe the resultant force on a test charge; state and use the superposition principle; find a point where E = 0. Use the point-charge formula and superposition for two perpendicular fields; know when the formula works for a charged sphere."
    },
    "noiDung": {
     "vi": "Em có biết (sét); câu hỏi Hình 17.4; E⃗ = E⃗₁ + E⃗₂ + …; ví dụ mẫu Worksheet 17 (2,25·10³ V/m); câu hỏi 1 SGK tr.68 (≈ 4,1 cm từ B, ngoài AB). Tam giác vuông AB = 3 cm, AC = 4 cm: E₁ = 4,5·10⁵ V/m, E₂ = 1,125·10⁵ V/m, E ≈ 4,64·10⁵ V/m; Em có biết (quả cầu tích điện đều).",
     "en": "Did you know (lightning); the Figure 17.4 question; E⃗ = E⃗₁ + E⃗₂ + …; the Worksheet 17 worked example (2.25 × 10³ V/m); question 1 on p.68 (≈ 4.1 cm from B, outside AB). Right triangle AB = 3 cm, AC = 4 cm: E₁ = 4.5 × 10⁵ V/m, E₂ = 1.125 × 10⁵ V/m, E ≈ 4.64 × 10⁵ V/m; Did you know (a uniformly charged sphere)."
    },
    "sanPham": {
     "vi": "Hình vẽ lực tổng hợp Hình 17.4; lời giải ví dụ mẫu 3 bước; lời giải câu 1. Lời giải trên bảng con; hình vẽ hai vectơ vuông góc và vectơ tổng hợp.",
     "en": "The resultant-force drawing for Figure 17.4; the 3-step worked example; the solution to question 1. Solutions on mini-boards; a drawing of the two perpendicular vectors and their resultant."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV kể chuyện sét, giao vẽ lực tổng hợp Hình 17.4 (slide 14); trình bày nguyên lí, cùng giải ví dụ mẫu (slide 15); giao câu 1 theo nhóm, yêu cầu lập luận vùng trước khi tính (slide 16). GV chiếu đề, yêu cầu vẽ hình trước, giải trên bảng con.",
      "en": "T tells the lightning story and asks Ss to draw the resultant force in Figure 17.4 (slide 14); T presents the principle and solves the worked example with the class (slide 15); groups do question 1, reasoning about regions before calculating (slide 16). T shows the problem and asks Ss to draw first, then solve on mini-boards.",
      "noi": [
       [
        "Draw each field first, then add them like forces.",
        "Vẽ từng điện trường trước, rồi cộng như cộng lực."
       ],
       [
        "Draw the triangle and the two field vectors at A first.",
        "Vẽ tam giác và hai vectơ điện trường tại A trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh vẽ bằng quy tắc hình bình hành; giải ví dụ theo bước; nhóm xét ba vùng (trái A, giữa AB, phải B) cho câu 1. Học sinh đổi cm → m, tính E₁, E₂, dùng định lí Pythagoras.",
      "en": "Ss draw with the parallelogram rule; they follow the steps of the example; groups check three regions (left of A, between A and B, right of B) for question 1. Ss change cm into m, calculate E₁ and E₂ and use Pythagoras' theorem.",
      "noi": [
       [
        "Between A and B, do the two fields point the same way?",
        "Giữa A và B, hai điện trường có cùng chiều không?"
       ],
       [
        "The two fields are at right angles. Which theorem do we use?",
        "Hai điện trường vuông góc. Ta dùng định lí nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày lập luận vùng và kết quả; lớp nhận xét. Học sinh giơ bảng; 1 em trình bày bằng tiếng Anh.",
      "en": "Group speakers present their region reasoning and results; the class comments. Ss hold up their boards; one student presents in English.",
      "noi": [
       [
        "Why must the point be closer to the smaller charge?",
        "Vì sao điểm đó phải gần điện tích nhỏ hơn?"
       ],
       [
        "Present your answer with the unit, please.",
        "Trình bày kết quả kèm đơn vị nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: điện trường tổng hợp là tổng vectơ; điểm E = 0 nằm trên đường nối hai điện tích, ngoài đoạn nếu trái dấu (gần điện tích nhỏ hơn), trong đoạn nếu cùng dấu. GV chốt cách cộng hai vectơ vuông góc và lỗi hay gặp (quên bình phương, quên đổi cm).",
      "en": "T concludes: the resultant field is a vector sum; a zero-field point lies on the line through the charges – outside the segment for unlike charges (near the smaller one), inside for like charges. T concludes how to add two perpendicular vectors and common mistakes (forgetting to square r, forgetting cm → m).",
      "noi": [
       [
        "Fields add like vectors, not like numbers.",
        "Điện trường cộng như vectơ, không cộng như số."
       ],
       [
        "Square the distance, then take the square root of the sum.",
        "Bình phương khoảng cách, rồi lấy căn của tổng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.5. Tìm hiểu điện phổ và đường sức điện (25 phút)",
     "en": "Activity 2.5. Field patterns and field lines (25 min)"
    },
    "slide": [
     18,
     21
    ],
    "tiet": 4,
    "phut": 25,
    "phuongPhap": {
     "vi": "Quan sát trực quan; vẽ nhóm, trưng bày kiểu phòng tranh",
     "en": "Visual observation; group drawing, gallery walk"
    },
    "mucTieu": {
     "vi": "Mô tả được điện phổ; nêu được định nghĩa và quy ước mật độ đường sức điện; vẽ được đường sức điện của một điện tích, hệ hai điện tích. Nhận diện khả năng của AI trực quan hoá đường sức điện; đánh giá độ tin cậy hình ảnh do AI tạo ra bằng tính chất đường sức (NLc, NLa).",
     "en": "Describe field patterns; state the definition of field lines and the density rule; draw the field lines of one charge and of two charges. Recognise how AI can visualise field lines; judge AI-made pictures with the properties of field lines (NLc, NLa)."
    },
    "noiDung": {
     "vi": "Thí nghiệm hạt mạt cưa trong dầu, Hình 17.6; định nghĩa đường sức điện, mật độ đường sức, Hình 17.7; câu hỏi 1, 2 SGK tr.69 (nhận xét điện phổ; vẽ đường sức của điện tích âm, hai điện tích âm). Ba “ảnh do AI vẽ” A, B, C; học sinh tìm lỗi (đường sức cắt nhau; chiều từ âm sang dương) và hình đúng.",
     "en": "Sawdust in oil, Figure 17.6; the definition of field lines and the density rule, Figure 17.7; questions 1 and 2 on p.69 (describing the patterns; drawing the field lines of a negative charge and of two negative charges). Three “AI-drawn pictures” A, B, C; Ss find the mistakes (crossing lines; arrows from negative to positive) and the correct picture."
    },
    "sanPham": {
     "vi": "Nhận xét điện phổ; hình vẽ đường sức điện tích âm và hai điện tích âm; bảng so sánh ảnh điện phổ các trường hợp (1.3.NC1a). Phiếu nhận xét ảnh AI; câu kết luận “AI giúp hình dung nhưng phải kiểm tra bằng vật lí”.",
     "en": "A description of the patterns; drawings of the field lines for one and two negative charges; a table comparing the patterns (1.3.NC1a). The AI-picture check sheet; the conclusion “AI helps us visualise, but we must check with physics”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV làm (hoặc mô tả) thí nghiệm điện phổ (slide 18); trình bày định nghĩa đường sức (slide 19); giao câu hỏi 1, 2 (slide 20). GV chiếu ba ảnh, giao kiểm tra theo 3 tiêu chí (chiều, không cắt nhau, mật độ) – không cần mạng.",
      "en": "T shows (or describes) the field-pattern experiment (slide 18); T presents the definition of field lines (slide 19); Ss answer questions 1 and 2 (slide 20). T shows the three pictures and asks Ss to check them with 3 criteria (direction, no crossing, density) – no Internet needed.",
      "noi": [
       [
        "Look at how the tiny particles line up around the charged ball.",
        "Quan sát các hạt nhỏ xếp hàng quanh quả cầu tích điện."
       ],
       [
        "An AI drew these pictures. Are they correct?",
        "Một AI đã vẽ các hình này. Chúng có đúng không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh quan sát, so sánh gần – xa, một – hai điện tích; vẽ đường sức điện tích âm bằng bút màu. Học sinh làm cặp, ghi lỗi của từng ảnh.",
      "en": "Ss observe and compare near and far, one and two charges; they draw the field lines of negative charges with coloured pens. Ss work in pairs and write the mistake in each picture.",
      "noi": [
       [
        "Where are the lines closest together?",
        "Đường sức mau nhất ở đâu?"
       ],
       [
        "Check the arrows first, then look for crossing lines.",
        "Kiểm tra mũi tên trước, rồi tìm chỗ đường sức cắt nhau."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng vẽ; nhóm khác nhận xét chiều mũi tên và chỗ đường sức mau – thưa. Học sinh nêu lỗi bằng tiếng Anh, chọn ảnh đúng.",
      "en": "Ss draw on the board; other groups check the arrow directions and where the lines are close or far apart. Ss name the mistakes in English and choose the correct picture.",
      "noi": [
       [
        "Do your arrows point into the negative charge?",
        "Mũi tên của em có hướng vào điện tích âm không?"
       ],
       [
        "Which picture is correct? Why?",
        "Hình nào đúng? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: tiếp tuyến của đường sức trùng hướng E⃗; nơi mau – điện trường mạnh; đường sức xuất phát ở điện tích dương, kết thúc ở điện tích âm; các đường sức không cắt nhau. GV chốt: AI giúp con người “nhìn thấy” thứ vô hình, nhưng có thể vẽ sai; con người phải kiểm tra bằng thực nghiệm và định luật.",
      "en": "T concludes: the tangent to a field line is the direction of the field; close lines mean a strong field; field lines start on positive charges and end on negative charges; field lines never cross. T concludes: AI helps people “see” invisible things, but it can make mistakes; people must check with experiments and laws.",
      "noi": [
       [
        "From plus to minus, and they never cross.",
        "Từ dương sang âm, và không bao giờ cắt nhau."
       ],
       [
        "AI is a helper, not a judge. Physics is the judge.",
        "AI là trợ thủ, không phải trọng tài. Vật lí mới là trọng tài."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (20 phút)",
     "en": "Activity 4. Application and summary (20 min)"
    },
    "slide": [
     22,
     28
    ],
    "tiet": 4,
    "phut": 20,
    "phuongPhap": {
     "vi": "HS chỉ dẫn cho bạn; nhận xét theo bảng kiểm",
     "en": "Students explain to each other; feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Củng cố khái niệm điện trường, cường độ điện trường, đường sức điện qua trắc nghiệm nhanh. Dùng hình ảnh đường sức giải thích điện trường ngay sát mặt đất có phương thẳng đứng, hướng xuống; tính lực điện lên hạt bụi mịn. Ôn từ vựng; hệ thống kiến thức; nhận nhiệm vụ infographic và bài tập về nhà.",
     "en": "Consolidate the electric field, field strength and field lines through quick quizzes. Use field lines to explain why the field near the ground is vertical and points downwards; calculate the electric force on a fine dust particle. Review the key words; summarise the lesson; receive the infographic task and homework."
    },
    "noiDung": {
     "vi": "8 hộp quà (1 hộp may mắn); 7 câu đúng/sai. Em có biết SGK tr.68 (100–200 V/m; PM2.5), câu hỏi bụi mịn 120 V/m: F = 1,92·10⁻¹⁷ N hướng xuống; Em có thể. Ghép thẻ 10 cặp; Em đã học; phiếu ra lớp; infographic “Điện tích tương tác qua điện trường” (3.1.NC1a); nhiệm vụ mô phỏng (5.2.NC1b, 1.3.NC1a).",
     "en": "8 mystery boxes (1 lucky box); 7 true/false statements. Did you know on p.68 (100–200 V/m; PM2.5), the dust question at 120 V/m: F = 1.92 × 10⁻¹⁷ N downwards; You can. A 10-pair matching game; the summary; the exit ticket; the infographic “Charges interact through fields” (3.1.NC1a); the simulation task (5.2.NC1b, 1.3.NC1a)."
    },
    "sanPham": {
     "vi": "Đáp án và giải thích ngắn; bảng điểm các đội. Lời giải câu bụi mịn; lời giải thích 1 phút về điện trường gần mặt đất. Kết quả ghép thẻ; phiếu ra lớp; kế hoạch infographic của nhóm.",
     "en": "Answers with short explanations; the team scoreboard. The solution to the dust question; a 1-minute explanation of the field near the ground. The matching results; exit tickets; group infographic plans."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phổ biến luật: đội chọn hộp, 30 giây thảo luận, trả lời tiếng Anh +2, tiếng Việt +1; đúng/sai 15 giây mỗi câu. GV chiếu hình, giao tính lực điện và giải thích theo cặp. GV tổ chức ghép thẻ, chiếu tổng kết, phát phiếu ra lớp, giao nhiệm vụ về nhà.",
      "en": "T explains the rules: a team chooses a box, has 30 seconds to discuss, +2 for English, +1 for Vietnamese; 15 seconds for each true/false statement. T shows the picture and asks pairs to calculate the force and explain. T runs the matching game, shows the summary, hands out exit tickets and sets the homework.",
      "noi": [
       [
        "Answer in English to get two points.",
        "Trả lời bằng tiếng Anh được hai điểm."
       ],
       [
        "The ground is negative and the upper air is positive. Draw the field lines.",
        "Mặt đất mang điện âm, tầng không khí trên cao mang điện dương. Vẽ đường sức."
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, thảo luận, trả lời; cả lớp giơ thẻ đúng/sai. Học sinh tính F = qE, xác định chiều; thảo luận. Học sinh ghép thẻ, trả lời phiếu ra lớp, nhóm phân công làm infographic.",
      "en": "Teams choose boxes, discuss and answer; the whole class holds up true/false cards. Ss calculate F = qE and find its direction; they discuss. Ss match the cards, answer the exit ticket and groups share out the infographic work.",
      "noi": [
       [
        "Hold up your cards now!",
        "Giơ thẻ lên nào!"
       ],
       [
        "Which way does the force on a positive dust particle point?",
        "Lực lên hạt bụi mang điện dương hướng về đâu?"
       ],
       [
        "Answer the exit ticket on a small piece of paper.",
        "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện đội trả lời và giải thích; GV mở đáp án. 2 cặp trình bày (khuyến khích bằng tiếng Anh). Học sinh nộp phiếu; nhóm báo kế hoạch.",
      "en": "Team speakers answer and explain; T shows the answer. Two pairs present (in English if possible). Ss hand in the tickets; groups report their plans.",
      "noi": [
       [
        "Explain your answer in one sentence.",
        "Giải thích bằng một câu."
       ],
       [
        "Who wants to explain?",
        "Em nào muốn giải thích?"
       ],
       [
        "Who is doing the pictures in your group?",
        "Nhóm em ai làm phần hình?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết điểm, nhắc lỗi hay gặp (E không phụ thuộc q; F⃗ ngược chiều E⃗ khi q < 0). GV chốt: gần mặt đất E⃗ thẳng đứng hướng xuống, cỡ 100–200 V/m; trong vùng hẹp coi như điện trường đều – dẫn sang Bài 18. GV nhận xét tiết học, dặn chuẩn bị Bài 18. Điện trường đều.",
      "en": "T totals the points and repeats common mistakes (E does not depend on q; the force is opposite to the field when q < 0). T concludes: near the ground the field is vertical and downwards, about 100–200 V/m; in a small region it is almost uniform – this leads to Lesson 18. T comments on the lesson and asks Ss to prepare Lesson 18. Uniform electric fields.",
      "noi": [
       [
        "Well done, everyone!",
        "Các em làm tốt lắm!"
       ],
       [
        "Next lesson: uniform electric fields.",
        "Bài sau: điện trường đều."
       ],
       [
        "Next time: uniform electric fields. Goodbye, class!",
        "Buổi sau: điện trường đều. Chào cả lớp!"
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
    "vi": "Bài 17. Khái niệm điện trường",
    "en": "Lesson 17. The electric field"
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
      "vi": "Thời lượng: 3 tiết · Tuần 20–21 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Weeks 20–21 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Last lesson we learnt Coulomb's law.",
     "Chào cả lớp. Bài trước ta đã học định luật Coulomb."
    ],
    [
     "Today we ask a deeper question: how can two charges push or pull each other without touching?",
     "Hôm nay ta đặt câu hỏi sâu hơn: làm sao hai điện tích đẩy hay hút nhau mà không chạm vào nhau?"
    ],
    [
     "The answer is the electric field – Lesson 17.",
     "Câu trả lời là điện trường – Bài 17."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 65, please.",
     "Các em mở sách trang 65."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ],
    [
     "field strength",
     "/fiːld streŋθ/",
     "cường độ (điện) trường"
    ],
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dự đoán – quan sát – giải thích — Bài 3 tiết (Phụ lục III: tuần 20–21, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác). Tiết 1: từ vựng, khởi động, I. Khái niệm điện trường, II. Cường độ điện trường – định nghĩa, vectơ E⃗ (slide 1–10). Tiết 2: điện trường của điện tích điểm, vẽ vectơ, mô phỏng PhET, nguyên lí chồng chất, luyện tập câu 1 (slide 11–16). Tiết 3: luyện tập câu 2, III. Điện phổ – đường sức điện, năng lực số/AI, trò chơi, vận dụng, củng cố (slide 17–28). PowerPoint của thầy (90 MB) không đọc được bằng công cụ Drive – bài giảng soạn theo SGK, thầy đối chiếu PPT của mình."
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
       "vi": "**Kiến thức:** Nêu được điện trường là trường lực được tạo ra bởi điện tích, là dạng vật chất tồn tại quanh điện tích và truyền tương tác giữa các điện tích.",
       "en": "**Knowledge:** State that the electric field is a force field produced by charges, a form of matter around charges that carries the interaction between them."
      },
      {
       "vi": "**Kiến thức:** Nêu được ý nghĩa và định nghĩa cường độ điện trường E = F/q (V/m); xác định được phương, chiều, độ lớn của vectơ E⃗ tại một điểm.",
       "en": "**Knowledge:** State the meaning and definition of electric field strength E = F/q (V/m); find the direction and size of the field vector at a point."
      },
      {
       "vi": "**Năng lực:** Sử dụng biểu thức E = |Q|/(4πε₀r²) tính và mô tả được cường độ điện trường do một điện tích điểm gây ra; vận dụng cho hệ nhiều điện tích, vật tích điện hình cầu.",
       "en": "**Skills:** Use E = |Q|/(4πε₀r²) to calculate and describe the field of a point charge; apply it to systems of charges and charged spheres."
      },
      {
       "vi": "**Năng lực:** Vẽ được hệ các đường sức điện của một điện tích, hệ hai điện tích; dùng hình ảnh điện phổ giải thích điện trường ngay sát mặt đất.",
       "en": "**Skills:** Draw the field lines of one charge and of two charges; use field patterns to explain the field near the Earth's surface."
      },
      {
       "vi": "**Phẩm chất:** Tò mò với “thế giới vô hình” quanh điện tích; trung thực khi quan sát, cẩn trọng khi dùng hình ảnh do AI tạo ra.",
       "en": "**Attitudes:** Be curious about the “invisible world” around charges; be honest when observing and careful with AI-made pictures."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Khái niệm điện trường · II. Cường độ điện trường · III. Điện phổ",
      "en": "Outline: I. The electric field · II. Electric field strength · III. Field patterns"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can calculate the field of a point charge and draw field lines.",
     "Cuối bài, các em tính được điện trường của điện tích điểm và vẽ được đường sức điện."
    ],
    [
     "You will also explain why there is an electric field near the ground.",
     "Các em cũng giải thích được vì sao gần mặt đất có điện trường."
    ]
   ],
   "hoiGV": [
    [
     "What is a “field” in physics? Can you name another field?",
     "“Trường” trong vật lí là gì? Kể tên một trường khác?",
     "A region where a force acts; the magnetic field, the gravitational field (vùng có lực tác dụng; từ trường, trường hấp dẫn)."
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
     "force field",
     "/fɔːs fiːld/",
     "trường lực"
    ],
    [
     "invisible",
     "/ɪnˈvɪzəbl/",
     "vô hình"
    ],
    [
     "define",
     "/dɪˈfaɪn/",
     "định nghĩa"
    ]
   ],
   "meo": "Mục tiêu viết theo yêu cầu cần đạt của chương trình và mục “Em có thể” SGK tr.70 (xác định phương, chiều, độ lớn của E⃗; tính và mô tả E⃗ của điện tích điểm; vẽ đường sức một – hai điện tích; vận dụng E = |Q|/(4πε₀r²) cho hệ nhiều điện tích, vật hình cầu; dùng điện phổ giải thích điện trường sát mặt đất). Thầy đối chiếu lại văn bản Phụ lục I."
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
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng (PhET Charges and Fields) như một giải pháp công nghệ để “nhìn thấy” điện trường và đường sức điện – những thứ vô hình quanh điện tích.",
         "en": "Use a simulation (PhET Charges and Fields) as a technology solution to “see” the electric field and field lines – invisible things around charges."
        }
       ],
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Lưu, sắp xếp và so sánh ảnh điện phổ, số đo cường độ điện trường của các trường hợp: một điện tích, hai điện tích cùng dấu, trái dấu.",
         "en": "Save, organise and compare field-pattern pictures and field readings for one charge, two like charges and two unlike charges."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo infographic giải thích các vật nhiễm điện tương tác với nhau thông qua điện trường.",
         "en": "Make an infographic explaining how charged objects interact through the electric field."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Biết AI có thể nhận diện mẫu hình điện phổ từ ảnh thí nghiệm; đánh giá độ tin cậy của hình ảnh điện trường do AI tạo ra so với thực nghiệm.",
         "en": "Know that AI can recognise field patterns in experiment photos; judge how reliable AI-made field pictures are compared with experiments."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Đánh giá mức độ AI giúp con người hình dung và giải thích thế giới tự nhiên – và vai trò kiểm tra của con người.",
         "en": "Judge how far AI helps people imagine and explain nature – and the role of people in checking it."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận diện khả năng của AI trong việc trực quan hoá các thực thể vô hình (đường sức điện), hỗ trợ con người hiểu các khái niệm trừu tượng.",
      "en": "AI goal: recognise how AI can visualise invisible things (electric field lines) and help people understand abstract ideas."
     }
    }
   ],
   "giang": [
    [
     "The electric field is invisible. Today computers will help us see it.",
     "Điện trường vô hình. Hôm nay máy tính sẽ giúp ta nhìn thấy nó."
    ],
    [
     "We will save and compare pictures of different field patterns.",
     "Ta sẽ lưu và so sánh hình ảnh của các điện phổ khác nhau."
    ],
    [
     "And we will check whether an AI draws field lines correctly.",
     "Và ta sẽ kiểm tra xem AI có vẽ đường sức điện đúng không."
    ]
   ],
   "hoiGV": [
    [
     "Why do we need a computer to “see” an electric field?",
     "Vì sao cần máy tính để “nhìn thấy” điện trường?",
     "Because the field is invisible; the computer draws arrows and lines for it (vì điện trường vô hình; máy tính vẽ mũi tên, đường sức cho ta thấy)."
    ]
   ],
   "tu": [
    [
     "visualise",
     "/ˈvɪʒuəlaɪz/",
     "trực quan hoá, hình dung"
    ],
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ]
   ],
   "meo": "Bảng ghi đúng mã năng lực số và khung 3439 (NLc, NLa) của Phụ lục III, Bài 17. Hoạt động cụ thể: slide 13 (mô phỏng – 5.2.NC1b; lưu, so sánh ảnh – 1.3.NC1a), slide 21 (ảnh AI vẽ đường sức – NLc, NLa, làm được khi không có mạng), slide 27 (infographic – 3.1.NC1a)."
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
        "electric field",
        "điện trường",
        "A charged object produces an electric field around it."
       ],
       [
        "electric field strength",
        "cường độ điện trường",
        "The electric field strength decreases as the distance from the charge increases."
       ],
       [
        "electric field lines",
        "đường sức điện",
        "Electric field lines point away from a positive charge and towards a negative charge."
       ],
       [
        "charged sphere",
        "quả cầu tích điện",
        "The charge on a charged sphere is distributed over its surface."
       ],
       [
        "test charge (thêm)",
        "điện tích thử",
        "We place a small positive test charge at a point to detect the electric field there."
       ],
       [
        "superposition principle (thêm)",
        "nguyên lí chồng chất",
        "By the superposition principle, the total field is the vector sum of the fields of all the charges."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Điện trường là vùng không gian mà ở đó một vật tích điện chịu tác dụng của lực điện.”",
       "en": "Useful language: “An electric field is a region of space in which a charged object experiences a force.”"
      },
      {
       "vi": "Mẫu câu: “Đường sức điện hướng ra xa điện tích dương và hướng về điện tích âm.”",
       "en": "Useful language: “Field lines point away from a positive charge and towards a negative charge.”"
      },
      {
       "vi": "Mẫu câu: “Khoảng cách tăng ba lần thì cường độ điện trường giảm chín lần.”",
       "en": "Useful language: “If the distance is tripled, the field strength becomes nine times smaller.”"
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
     "Listen and repeat: electric field, field strength, field lines, charged sphere.",
     "Nghe và nhắc lại: electric field, field strength, field lines, charged sphere."
    ],
    [
     "Keep the list on your desk for the whole lesson.",
     "Để bảng từ trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “đường sức điện”?",
     "Từ nào có nghĩa là “đường sức điện”?",
     "Electric field lines."
    ],
    [
     "Where is the charge on a charged metal sphere?",
     "Điện tích của quả cầu kim loại tích điện nằm ở đâu?",
     "On its surface (trên bề mặt)."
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
     "strength",
     "/streŋθ/",
     "độ mạnh, cường độ"
    ],
    [
     "sphere",
     "/sfɪə(r)/",
     "hình cầu, quả cầu"
    ],
    [
     "distributed",
     "/dɪˈstrɪbjuːtɪd/",
     "được phân bố"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 17 – Electric fields): 4 từ đầu lấy đúng bảng của Bộ. Hai từ có nhãn “(thêm)” lấy từ trang tóm tắt, câu ví dụ tự soạn (bảng của Bộ chỉ có 4 từ). Phát phiếu từ vựng đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó (strength /streŋθ/, sphere /sfɪə/, superposition /ˌsuːpəpəˈzɪʃn/); không bắt học thuộc. Cuối bài kiểm tra bằng trò ghép thẻ (slide 25)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Không chạm nhau, vì sao vẫn tương tác?",
    "en": "Period 1 · Activity 1. Warm-up: why do charges interact without touching?"
   },
   "tieu": {
    "vi": "Hai quả cầu không chạm nhau – vì sao vẫn tương tác?",
    "en": "Two balls that do not touch – why do they still interact?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Khởi động (SGK tr.65):** Hai quả cầu tích điện cùng dấu được treo bằng hai sợi dây mảnh không dẫn điện. Tại sao chúng không tiếp xúc nhưng vẫn tương tác được với nhau?",
      "en": "**Warm-up (p.65):** Two balls with like charges hang on thin insulating threads. Why can they interact even though they do not touch?"
     }
    },
    {
     "p": {
      "vi": "**Thử ngay:** cọ xát thước nhựa vào len, đưa lại gần (không chạm) quả cầu nhẹ treo trên dây. Quả cầu chuyển động trước khi thước chạm vào nó.",
      "en": "**Try it:** rub a plastic ruler with wool and bring it near (without touching) a light ball on a thread. The ball moves before the ruler touches it."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Theo em, cái gì đã truyền lực từ quả cầu này sang quả cầu kia?",
       "en": "What do you think carries the force from one ball to the other?"
      },
      "chon": [
       {
        "vi": "Không khí giữa hai quả cầu.",
        "en": "The air between the balls."
       },
       {
        "vi": "Sợi dây treo.",
        "en": "The threads."
       },
       {
        "vi": "Một dạng vật chất bao quanh mỗi điện tích.",
        "en": "A form of matter around each charge."
       },
       {
        "vi": "Không cần gì cả, lực tự “bay” qua.",
        "en": "Nothing – the force just “jumps” across."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Hai quả cầu vẫn đẩy nhau trong chân không, nên không phải không khí truyền lực. Quanh mỗi điện tích có một dạng vật chất – điện trường – truyền tương tác. Hôm nay ta tìm hiểu nó.",
       "en": "The balls still repel in a vacuum, so the air does not carry the force. Around every charge there is a form of matter – the electric field – that carries the interaction. Today we study it."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at the two balls. They have the same kind of charge and they push each other away.",
     "Nhìn hai quả cầu. Chúng nhiễm điện cùng loại và đẩy nhau ra."
    ],
    [
     "But they do not touch. So what carries the force?",
     "Nhưng chúng không chạm nhau. Vậy cái gì truyền lực?"
    ],
    [
     "Write down your idea. We will come back to it at the end of the lesson.",
     "Ghi lại ý kiến của em. Cuối bài ta sẽ quay lại."
    ]
   ],
   "hoiGV": [
    [
     "Would the balls still repel in a vacuum, with no air?",
     "Trong chân không, không có không khí, hai quả cầu có còn đẩy nhau không?",
     "Yes, they would (vẫn đẩy nhau) – so the air is not needed."
    ]
   ],
   "lenh": [
    [
     "Talk to your partner for one minute.",
     "Trao đổi với bạn bên cạnh trong một phút."
    ],
    [
     "Write down your prediction.",
     "Ghi lại dự đoán của em."
    ]
   ],
   "tu": [
    [
     "interact",
     "/ˌɪntərˈækt/",
     "tương tác"
    ],
    [
     "touch",
     "/tʌtʃ/",
     "chạm, tiếp xúc"
    ],
    [
     "insulating thread",
     "/ˈɪnsjuleɪtɪŋ θred/",
     "sợi dây cách điện"
    ]
   ],
   "meo": "Theo câu hỏi mở đầu SGK tr.65 (hình hai quả cầu tích điện treo bằng dây mảnh). Nếu có quả cầu bấc/xốp bọc giấy bạc: chạm thước nhựa đã cọ xát vào cả hai quả cầu để chúng nhiễm điện cùng dấu, chúng tách ra – học sinh thấy rõ “tương tác từ xa”. Ghi các dự đoán lên góc bảng để quay lại ở slide 8 và slide 26."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Không chạm nhau, vì sao vẫn tương tác?",
    "en": "Period 1 · Activity 1. Warm-up: why do charges interact without touching?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "FIELD",
      "hang": [
       {
        "dap": "FORCE",
        "vt": 0,
        "goiY": {
         "vi": "Lực (tiếng Anh): đẩy hoặc kéo, đo bằng niutơn.",
         "en": "A push or a pull, measured in newtons."
        }
       },
       {
        "dap": "POINT",
        "vt": 2,
        "goiY": {
         "vi": "Vật tích điện rất nhỏ so với khoảng cách đang xét gọi là … charge (điện tích điểm).",
         "en": "A charged object that is tiny compared with the distance is a … charge."
        }
       },
       {
        "dap": "ELECTRON",
        "vt": 0,
        "goiY": {
         "vi": "Hạt mang điện tích −1,6·10⁻¹⁹ C chuyển động quanh hạt nhân.",
         "en": "The particle with a charge of −1.6 × 10⁻¹⁹ C that moves around the nucleus."
        }
       },
       {
        "dap": "LIGHTNING",
        "vt": 0,
        "goiY": {
         "vi": "Hiện tượng phóng điện giữa các đám mây tích điện hoặc giữa đám mây và mặt đất (tiếng Anh).",
         "en": "A giant electric spark between charged clouds, or between a cloud and the ground."
        }
       },
       {
        "dap": "DISTANCE",
        "vt": 0,
        "goiY": {
         "vi": "Trong định luật Coulomb, lực tỉ lệ nghịch với bình phương … (khoảng cách).",
         "en": "In Coulomb's law, the force is inversely proportional to the square of the …"
        }
       }
      ],
      "loiKet": {
       "vi": "FIELD – trường: điện trường (electric field) là nhân vật chính của bài hôm nay.",
       "en": "FIELD – the electric field is the main character of today's lesson."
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
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "FIELD (trường)."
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
     "field",
     "/fiːld/",
     "trường"
    ],
    [
     "lightning",
     "/ˈlaɪtnɪŋ/",
     "tia sét"
    ],
    [
     "distance",
     "/ˈdɪstəns/",
     "khoảng cách"
    ]
   ],
   "meo": "Trò chơi khởi động (phần thêm theo kết cấu bài giảng VL10/VL12): ôn Bài 16 (force, point charge, distance) và KHTN (electron, lightning). Hàng POINT: chữ thứ 3 (I) là chữ của từ khoá. Thiếu giờ có thể bỏ slide này."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu khái niệm điện trường",
    "en": "Period 1 · Activity 2.1. Electric fields"
   },
   "tieu": {
    "vi": "Cái gì truyền tương tác giữa hai điện tích?",
    "en": "What carries the interaction between two charges?"
   },
   "khoi": [
    {
     "hinh": "vl11-bai17/tuong-tac.svg",
     "w": 800,
     "h": 320,
     "alt": "a) Điện tích Q và điện tích q cách nhau r, q chịu lực F; b) hai nam châm tương tác qua từ trường",
     "chu": {
      "vi": "Hình 17.1 và 17.2 (vẽ lại): a) tương tác giữa hai điện tích; b) tương tác giữa hai nam châm.",
      "en": "Figures 17.1 and 17.2 (redrawn): a) the interaction between two charges; b) the interaction between two magnets."
     }
    },
    {
     "ds": [
      {
       "vi": "**Câu hỏi 1.** Đặt điện tích q cách điện tích Q một khoảng r. Có phải không khí đã truyền tương tác điện từ Q tới q hay không?",
       "en": "**Question 1.** Charge q is placed at distance r from charge Q. Does the air carry the electric interaction from Q to q?"
      },
      {
       "vi": "**Câu hỏi 2.** Vùng không gian bao quanh một nam châm có từ trường. Tương tự, vùng không gian bao quanh một điện tích có điện trường. Ta có thể phát hiện sự tồn tại của điện trường bằng cách nào?",
       "en": "**Question 2.** The space around a magnet has a magnetic field. In the same way, the space around a charge has an electric field. How can we detect the electric field?"
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Two magnets attract or repel without touching. The magnetic field carries the force.",
     "Hai nam châm hút hoặc đẩy nhau mà không chạm nhau. Từ trường truyền lực."
    ],
    [
     "Charges do the same. Around every charge there is an electric field.",
     "Điện tích cũng vậy. Quanh mỗi điện tích có một điện trường."
    ],
    [
     "Coulomb's law works even in a vacuum, so the air is not what carries the force.",
     "Định luật Coulomb đúng cả trong chân không, nên không phải không khí truyền lực."
    ]
   ],
   "hoiGV": [
    [
     "Does the air carry the electric interaction?",
     "Không khí có truyền tương tác điện không?",
     "No – charges interact even in a vacuum (không – điện tích tương tác cả trong chân không)."
    ],
    [
     "How can we detect an electric field at a point?",
     "Làm sao phát hiện điện trường tại một điểm?",
     "Place a small charge there; if it feels an electric force, there is a field (đặt một điện tích nhỏ tại đó; nếu nó chịu lực điện thì có điện trường)."
    ]
   ],
   "lenh": [
    [
     "Discuss Questions 1 and 2 with your partner.",
     "Thảo luận câu hỏi 1 và 2 với bạn bên cạnh."
    ],
    [
     "Pair three, please report.",
     "Mời cặp số ba báo cáo."
    ]
   ],
   "tu": [
    [
     "magnetic field",
     "/mæɡˈnetɪk fiːld/",
     "từ trường"
    ],
    [
     "vacuum",
     "/ˈvækjuːm/",
     "chân không"
    ],
    [
     "detect",
     "/dɪˈtekt/",
     "phát hiện"
    ],
    [
     "magnet",
     "/ˈmæɡnət/",
     "nam châm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Hợp tác nhóm, kĩ thuật khăn trải bàn; so sánh với từ trường đã học — Theo SGK tr.65 (mục I, Hình 17.1, 17.2, câu hỏi 1, 2). Có thể dùng hai nam châm thật đặt trên bàn để học sinh thấy chúng tác dụng lực qua tờ giấy – rồi chuyển sang điện tích. Câu 1: thí nghiệm của Coulomb và nhiều thí nghiệm sau này cho thấy lực điện vẫn tồn tại trong chân không. Câu 2: phát hiện bằng lực điện tác dụng lên điện tích đặt trong đó (dẫn sang điện tích thử – slide 9)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu khái niệm điện trường",
    "en": "Period 1 · Activity 2.1. Electric fields"
   },
   "tieu": {
    "vi": "Điện trường là gì?",
    "en": "What is an electric field?"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Xung quanh nam châm có từ trường; từ trường truyền tương tác từ nam châm này tới nam châm khác. Tương tự, xung quanh điện tích có **điện trường**; điện trường truyền tương tác giữa các điện tích.",
       "en": "Around a magnet there is a magnetic field, which carries the interaction between magnets. Similarly, around a charge there is an **electric field**, which carries the interaction between charges."
      },
      {
       "vi": "**Điện trường** được tạo ra bởi điện tích, là dạng vật chất tồn tại xung quanh điện tích và truyền tương tác giữa các điện tích.",
       "en": "The **electric field** is produced by charges; it is a form of matter that exists around charges and carries the interaction between them."
      },
      {
       "vi": "Tính chất cơ bản: điện trường tác dụng **lực điện** lên điện tích khác đặt trong nó. Trong bài này ta chỉ xét điện trường của các điện tích **đứng yên**.",
       "en": "Basic property: the field exerts an **electric force** on any other charge placed in it. In this lesson we only study the fields of charges **at rest**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào **sai**?",
       "en": "Which statement is **false**?"
      },
      "chon": [
       {
        "vi": "Điện trường do điện tích tạo ra.",
        "en": "An electric field is produced by charges."
       },
       {
        "vi": "Điện trường tác dụng lực điện lên điện tích đặt trong nó.",
        "en": "An electric field exerts a force on a charge placed in it."
       },
       {
        "vi": "Điện trường chỉ tồn tại khi có không khí.",
        "en": "An electric field exists only where there is air."
       },
       {
        "vi": "Điện trường là một dạng vật chất.",
        "en": "An electric field is a form of matter."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Điện trường tồn tại cả trong chân không – nó không cần không khí để truyền tương tác.",
       "en": "The electric field also exists in a vacuum – it does not need air to carry the interaction."
      }
     }
    }
   ],
   "giang": [
    [
     "An electric field is produced by charges. It is a form of matter around them.",
     "Điện trường do điện tích tạo ra. Nó là một dạng vật chất quanh điện tích."
    ],
    [
     "We cannot see it, but we can feel its effect: it pushes or pulls other charges.",
     "Ta không nhìn thấy nó, nhưng thấy được tác dụng của nó: đẩy hoặc kéo các điện tích khác."
    ],
    [
     "Charge Q makes a field; the field pushes charge q. That is how they interact.",
     "Điện tích Q tạo ra điện trường; điện trường đẩy điện tích q. Đó là cách chúng tương tác."
    ]
   ],
   "hoiGV": [
    [
     "Go back to the warm-up. Why do the two balls repel without touching?",
     "Quay lại khởi động. Vì sao hai quả cầu đẩy nhau mà không chạm?",
     "Each ball is in the electric field of the other, and the field pushes it (mỗi quả cầu nằm trong điện trường của quả kia và bị điện trường đẩy)."
    ]
   ],
   "lenh": [
    [
     "Copy the definition into your notebook.",
     "Chép định nghĩa vào vở."
    ],
    [
     "Underline the words “form of matter”.",
     "Gạch chân cụm từ “dạng vật chất”."
    ]
   ],
   "tu": [
    [
     "form of matter",
     "/fɔːm əv ˈmætə(r)/",
     "dạng vật chất"
    ],
    [
     "produce",
     "/prəˈdjuːs/",
     "tạo ra"
    ],
    [
     "at rest",
     "/ət rest/",
     "đứng yên"
    ]
   ],
   "meo": "Theo SGK tr.65 (kết luận mục I). Quay lại dự đoán ở slide 5: câu trả lời đúng là “một dạng vật chất bao quanh điện tích – điện trường”. Có thể nói thêm: điện trường lan truyền với tốc độ ánh sáng (gợi mở Bài 11 sóng điện từ) – không yêu cầu học sinh ghi."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu cường độ điện trường",
    "en": "Period 1 · Activity 2.2. Electric field strength"
   },
   "tieu": {
    "vi": "Đo độ mạnh yếu của điện trường bằng điện tích thử",
    "en": "Measuring how strong a field is with a test charge"
   },
   "khoi": [
    {
     "hinh": "vl11-bai17/diem-mn.svg",
     "w": 800,
     "h": 260,
     "alt": "Điện tích Q dương; điện tích thử q tại N gần Q chịu lực lớn, tại M xa Q chịu lực nhỏ",
     "chu": {
      "vi": "Hình 17.3 (vẽ lại): điện trường tại N mạnh hơn điện trường tại M.",
      "en": "Figure 17.3 (redrawn): the field at N is stronger than the field at M."
     }
    },
    {
     "ds": [
      {
       "vi": "Dùng một điện tích dương, có độ lớn nhỏ – gọi là **điện tích thử** – để phát hiện lực điện tác dụng lên nó, qua đó biết độ mạnh yếu của điện trường tại điểm xét.",
       "en": "We use a small positive charge – a **test charge** – to detect the electric force on it, and so find how strong the field is at that point."
      },
      {
       "vi": "Theo định luật Coulomb, F tỉ lệ với q, nên tỉ số F/q **không phụ thuộc q**: nó chính bằng lực điện tác dụng lên điện tích 1 C đặt tại điểm đó.",
       "en": "By Coulomb's law F is proportional to q, so the ratio F/q **does not depend on q**: it equals the force on a 1 C charge at that point."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**Cường độ điện trường** tại một điểm là đại lượng đặc trưng cho độ mạnh yếu của điện trường tại điểm đó, được đo bằng tỉ số giữa lực điện tác dụng lên một điện tích dương đặt tại điểm đó và độ lớn của điện tích đó: **E = F/q**  (17.1). Đơn vị: **vôn trên mét (V/m)**.",
       "en": "The **electric field strength** at a point describes how strong the field is there; it is the ratio of the electric force on a positive charge placed at that point to the size of that charge: **E = F/q**  (17.1). Unit: **volt per metre (V/m)**."
      }
     ]
    }
   ],
   "giang": [
    [
     "How can we measure something invisible? We use a detector: a small positive test charge.",
     "Làm sao đo một thứ vô hình? Ta dùng “máy dò”: một điện tích thử dương, nhỏ."
    ],
    [
     "At N, near the charge, the force is big. At M, far away, the force is small.",
     "Tại N, gần điện tích, lực lớn. Tại M, ở xa, lực nhỏ."
    ],
    [
     "Electric field strength is the force per unit positive charge: E equals F over q.",
     "Cường độ điện trường là lực trên một đơn vị điện tích dương: E bằng F chia q."
    ]
   ],
   "hoiGV": [
    [
     "If we double the test charge, what happens to F? And to E?",
     "Nếu tăng gấp đôi điện tích thử, F thế nào? E thế nào?",
     "F doubles, E stays the same (F tăng gấp đôi, E không đổi)."
    ],
    [
     "Why must the test charge be small?",
     "Vì sao điện tích thử phải nhỏ?",
     "So that it does not change the field we want to measure (để không làm thay đổi điện trường cần đo)."
    ]
   ],
   "lenh": [
    [
     "Read the definition aloud, please.",
     "Đọc to định nghĩa nhé."
    ],
    [
     "Write the unit next to the formula.",
     "Ghi đơn vị bên cạnh công thức."
    ]
   ],
   "tu": [
    [
     "test charge",
     "/test tʃɑːdʒ/",
     "điện tích thử"
    ],
    [
     "electric field strength",
     "/ɪˈlektrɪk fiːld streŋθ/",
     "cường độ điện trường"
    ],
    [
     "volt per metre",
     "/vəʊlt pə ˈmiːtə(r)/",
     "vôn trên mét (V/m)"
    ],
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ số"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Giải quyết vấn đề từ bảng số liệu; nghĩ cá nhân – trao đổi cặp – chia sẻ — Theo SGK tr.66 (mục II, Hình 17.3, công thức 17.1). Nhấn mạnh hai ý học sinh hay nhầm: (1) E không phụ thuộc điện tích thử – điện trường “của” điện tích nguồn Q; (2) đơn vị V/m tương đương N/C (học sinh sẽ hiểu vôn ở Bài 20). Có thể cho học sinh lập bảng: q = 1, 2, 3 nC → F = 2, 4, 6 μN → F/q như nhau."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu cường độ điện trường",
    "en": "Period 1 · Activity 2.2. Electric field strength"
   },
   "tieu": {
    "vi": "Vectơ cường độ điện trường E⃗ = F⃗/q",
    "en": "The field vector E⃗ = F⃗/q"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "Lực là đại lượng vectơ, q là đại lượng vô hướng nên cường độ điện trường là **đại lượng vectơ**: **E⃗ = F⃗/q**  (17.2).",
          "en": "Force is a vector and q is a scalar, so field strength is a **vector quantity**: **E⃗ = F⃗/q**  (17.2)."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "**Phương:** trùng với phương của lực điện tác dụng lên điện tích.",
          "en": "**Line of action:** the same as the electric force on the charge."
         },
         {
          "vi": "**Chiều:** cùng chiều lực điện khi q > 0; ngược chiều lực điện khi q < 0.",
          "en": "**Direction:** the same as the force when q > 0; opposite to the force when q < 0."
         },
         {
          "vi": "**Độ lớn:** bằng độ lớn lực điện tác dụng lên điện tích 1 C đặt tại điểm đó.",
          "en": "**Size:** equal to the force on a 1 C charge at that point."
         },
         {
          "vi": "Suy ra lực điện tác dụng lên điện tích q đặt tại điểm có điện trường E⃗: **F⃗ = qE⃗**, F = |q|E.",
          "en": "So the force on a charge q at a point where the field is E⃗ is **F⃗ = qE⃗**, F = |q|E."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl11-bai17/huong-e.svg",
        "w": 800,
        "h": 330,
        "alt": "a) Q dương: vectơ E hướng ra xa; b) Q âm: vectơ E hướng vào; c) q dương: F cùng chiều E; q âm: F ngược chiều E",
        "chu": {
         "vi": "Phần c): q > 0 thì F⃗ cùng chiều E⃗; q < 0 thì F⃗ ngược chiều E⃗.",
         "en": "Part c): for q > 0 the force is along E⃗; for q < 0 it is opposite to E⃗."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đặt điện tích q = −2·10⁻⁶ C tại điểm có E = 5·10³ V/m. Lực điện tác dụng lên q",
       "en": "A charge q = −2 × 10⁻⁶ C is placed where E = 5 × 10³ V/m. The electric force on q"
      },
      "chon": [
       {
        "vi": "bằng 0,01 N, cùng chiều E⃗.",
        "en": "is 0.01 N, in the direction of the field."
       },
       {
        "vi": "bằng 0,01 N, ngược chiều E⃗.",
        "en": "is 0.01 N, opposite to the field."
       },
       {
        "vi": "bằng 2,5·10³ N, ngược chiều E⃗.",
        "en": "is 2.5 × 10³ N, opposite to the field."
       },
       {
        "vi": "bằng 10⁻⁹ N, cùng chiều E⃗.",
        "en": "is 10⁻⁹ N, in the direction of the field."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "F = |q|E = 2·10⁻⁶·5·10³ = 0,01 N; q < 0 nên F⃗ ngược chiều E⃗.",
       "en": "F = |q|E = 2 × 10⁻⁶ × 5 × 10³ = 0.01 N; q < 0, so the force is opposite to the field."
      }
     }
    }
   ],
   "giang": [
    [
     "Force is a vector, so the electric field is also a vector.",
     "Lực là vectơ, nên điện trường cũng là vectơ."
    ],
    [
     "For a positive charge, the force is along the field. For a negative charge, it is opposite.",
     "Với điện tích dương, lực cùng chiều điện trường. Với điện tích âm, lực ngược chiều."
    ],
    [
     "Remember: F equals q E.",
     "Nhớ: F bằng q nhân E."
    ]
   ],
   "hoiGV": [
    [
     "Show that the field vector is along the electric force.",
     "Chứng tỏ vectơ E⃗ cùng phương với lực điện.",
     "E⃗ = F⃗/q, and dividing a vector by a number does not change its line (chia vectơ cho một số không làm đổi phương)."
    ],
    [
     "Why is E⃗ opposite to F⃗ when q is negative?",
     "Vì sao E⃗ ngược chiều F⃗ khi q âm?",
     "Dividing by a negative number reverses the vector (chia cho số âm thì vectơ đổi chiều)."
    ]
   ],
   "lenh": [
    [
     "Come to the board and draw the force on a negative charge.",
     "Lên bảng vẽ lực tác dụng lên điện tích âm."
    ]
   ],
   "tu": [
    [
     "vector quantity",
     "/ˈvektə ˈkwɒntəti/",
     "đại lượng vectơ"
    ],
    [
     "scalar",
     "/ˈskeɪlə(r)/",
     "vô hướng"
    ],
    [
     "opposite",
     "/ˈɒpəzɪt/",
     "ngược (chiều)"
    ]
   ],
   "meo": "Theo SGK tr.66 (công thức 17.2 và câu hỏi “Hãy chứng tỏ rằng vectơ cường độ điện trường E⃗ có: phương…, chiều…, độ lớn…”). Câu hỏi nhanh lấy ví dụ 2 của trang tóm tắt (đã tính lại: 0,01 N). Học sinh thường quên |q| khi tính độ lớn và quên đổi chiều khi q < 0."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tìm hiểu điện trường của một điện tích điểm",
    "en": "Period 2 · Activity 2.3. The field of a point charge"
   },
   "tieu": {
    "vi": "Cường độ điện trường của một điện tích điểm",
    "en": "The field strength of a point charge"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Từ định luật Coulomb và E = F/q: điện tích điểm Q đặt trong chân không (hoặc không khí) gây ra tại điểm cách nó r một điện trường có độ lớn **E = |Q|/(4πε₀r²) = k|Q|/r²**  (17.3), với k = 9·10⁹ N·m²/C².",
       "en": "From Coulomb's law and E = F/q: a point charge Q in a vacuum (or air) produces, at distance r, a field of size **E = |Q|/(4πε₀r²) = k|Q|/r²**  (17.3), where k = 9 × 10⁹ N m²/C²."
      },
      {
       "vi": "E⃗ nằm trên đường nối Q với điểm xét; **hướng ra xa Q nếu Q > 0**, **hướng về Q nếu Q < 0**. E tỉ lệ thuận với |Q|, tỉ lệ nghịch với r², không phụ thuộc điện tích thử.",
       "en": "E⃗ lies on the line from Q to the point; it **points away from Q if Q > 0** and **towards Q if Q < 0**. E is proportional to |Q|, inversely proportional to r², and does not depend on the test charge."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ:** Q = 4·10⁻⁸ C đặt trong không khí. Tại điểm cách Q 20 cm: E = 9·10⁹·4·10⁻⁸/0,2² = **9 000 V/m**, hướng ra xa Q.",
      "en": "**Example:** Q = 4 × 10⁻⁸ C in air. At 20 cm from Q: E = 9 × 10⁹ × 4 × 10⁻⁸/0.2² = **9,000 V/m**, pointing away from Q."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Cũng điện tích Q trên, tại điểm cách Q 40 cm thì cường độ điện trường bằng",
       "en": "For the same charge Q, the field strength at 40 cm from Q is"
      },
      "chon": [
       {
        "vi": "18 000 V/m",
        "en": "18,000 V/m"
       },
       {
        "vi": "4 500 V/m",
        "en": "4,500 V/m"
       },
       {
        "vi": "2 250 V/m",
        "en": "2,250 V/m"
       },
       {
        "vi": "9 000 V/m",
        "en": "9,000 V/m"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "r tăng 2 lần → E giảm 4 lần: 9 000/4 = 2 250 V/m.",
       "en": "r is doubled → E becomes four times smaller: 9,000/4 = 2,250 V/m."
      }
     }
    }
   ],
   "giang": [
    [
     "Put Coulomb's law into E equals F over q. The test charge q cancels out.",
     "Thay định luật Coulomb vào E = F/q. Điện tích thử q bị triệt tiêu."
    ],
    [
     "So the field depends only on the source charge Q and the distance r.",
     "Vậy điện trường chỉ phụ thuộc điện tích nguồn Q và khoảng cách r."
    ],
    [
     "Positive charge: the field points outwards. Negative charge: the field points inwards.",
     "Điện tích dương: điện trường hướng ra. Điện tích âm: điện trường hướng vào."
    ]
   ],
   "hoiGV": [
    [
     "Derive E = k|Q|/r² from Coulomb's law.",
     "Suy ra E = k|Q|/r² từ định luật Coulomb.",
     "F = k|Qq|/r², E = F/q = k|Q|/r² (q cancels – q triệt tiêu)."
    ],
    [
     "Which way does the field point near an electron?",
     "Gần một electron, điện trường hướng về đâu?",
     "Towards the electron, because it is negative (hướng về electron vì nó mang điện âm)."
    ]
   ],
   "lenh": [
    [
     "Derive the formula in your notebook.",
     "Biến đổi công thức trong vở."
    ],
    [
     "Check your partner's answer.",
     "Kiểm tra đáp án của bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "source charge",
     "/sɔːs tʃɑːdʒ/",
     "điện tích nguồn"
    ],
    [
     "outwards",
     "/ˈaʊtwədz/",
     "hướng ra ngoài"
    ],
    [
     "inwards",
     "/ˈɪnwədz/",
     "hướng vào trong"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Suy luận từ hai công thức đã biết; hoạt động cặp đôi — Theo SGK tr.66–67 (công thức 17.3) và ví dụ 1 trang tóm tắt (đã tính lại: 9 000 V/m). Hướng E⃗ quanh Q > 0, Q < 0: xem lại phần a), b) của hình ở slide 10. Nhắc: công thức dùng được cả cho điểm bên ngoài quả cầu tích điện đều, r tính từ tâm (Em có biết tr.68 – slide 17)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3.1. Luyện tập cơ bản",
    "en": "Period 2 · Activity 3.1. Basic practice"
   },
   "tieu": {
    "vi": "Tính và vẽ vectơ cường độ điện trường (SGK tr.66–67)",
    "en": "Calculate and draw field vectors (pp.66–67)"
   },
   "khoi": [
    {
     "hinh": "vl11-bai17/ve-vecto.svg",
     "w": 800,
     "h": 340,
     "alt": "Điện tích Q dương; tại A cách 2 cm vectơ E dài 2,25 cm; tại B cách 3 cm vectơ E dài 1 cm",
     "chu": {
      "vi": "Q = 6·10⁻¹⁴ C; đoạn 1 cm biểu diễn 10⁻¹⁰/(6πε₀) V/m (= 0,6 V/m).",
      "en": "Q = 6 × 10⁻¹⁴ C; a 1 cm arrow stands for 10⁻¹⁰/(6πε₀) V/m (= 0.6 V/m)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Câu 1 (SGK tr.66).** Q = 6·10⁻¹⁴ C, dùng đoạn 1 cm biểu diễn E = 10⁻¹⁰/(6πε₀) V/m. Tính và vẽ E⃗ tại điểm cách Q 2 cm và 3 cm. → E(2 cm) = 2,25·10⁻¹⁰/(6πε₀) = 1,35 V/m (vectơ dài 2,25 cm); E(3 cm) = 10⁻¹⁰/(6πε₀) = 0,6 V/m (vectơ dài 1 cm), hướng ra xa Q.",
       "en": "**Question 1 (p.66).** Q = 6 × 10⁻¹⁴ C; a 1 cm arrow stands for E = 10⁻¹⁰/(6πε₀) V/m. Calculate and draw E⃗ at 2 cm and 3 cm from Q. → E(2 cm) = 2.25 × 10⁻¹⁰/(6πε₀) = 1.35 V/m (a 2.25 cm arrow); E(3 cm) = 10⁻¹⁰/(6πε₀) = 0.6 V/m (a 1 cm arrow), pointing away from Q."
      },
      {
       "vi": "**Câu 2 (SGK tr.67).** Q = 6·10⁻¹³ C trong chân không. a) Xác định E⃗ tại các điểm cách Q 1 cm, 2 cm, 3 cm. → 54 V/m; 13,5 V/m; 6 V/m, hướng ra xa Q. b) Nhận xét: gần Q điện trường mạnh, xa Q điện trường yếu. c) Mô tả E⃗ của điện tích dương Q tại điểm cách r, vẽ hình minh hoạ.",
       "en": "**Question 2 (p.67).** Q = 6 × 10⁻¹³ C in a vacuum. a) Find E⃗ at 1 cm, 2 cm and 3 cm from Q. → 54 V/m; 13.5 V/m; 6 V/m, pointing away from Q. b) Near Q the field is strong; far from Q it is weak. c) Describe the field of a positive charge Q at distance r and draw a diagram."
      }
     ]
    }
   ],
   "giang": [
    [
     "Use the formula, then turn the number into an arrow with the scale.",
     "Dùng công thức, rồi đổi con số thành mũi tên theo tỉ lệ."
    ],
    [
     "At three centimetres the arrow is shorter than at two centimetres.",
     "Ở ba xentimét mũi tên ngắn hơn ở hai xentimét."
    ],
    [
     "The arrows always point away from a positive charge.",
     "Mũi tên luôn hướng ra xa điện tích dương."
    ]
   ],
   "hoiGV": [
    [
     "How long is the arrow at 3 cm? And at 2 cm?",
     "Mũi tên ở 3 cm dài bao nhiêu? Ở 2 cm?",
     "At 3 cm, E = 6 × 10⁻¹⁴/(4πε₀ × 0.03²) = 10⁻¹⁰/(6πε₀) V/m, so 1 cm; at 2 cm the field is 2.25 times stronger, so 2.25 cm (1 cm và 2,25 cm)."
    ],
    [
     "Compare the field at 1 cm and at 3 cm.",
     "So sánh điện trường ở 1 cm và 3 cm.",
     "At 1 cm it is nine times stronger: 54 V/m and 6 V/m (ở 1 cm mạnh gấp 9 lần)."
    ]
   ],
   "lenh": [
    [
     "Use your ruler and draw the arrows carefully.",
     "Dùng thước vẽ các mũi tên cẩn thận."
    ],
    [
     "Work in pairs. You have five minutes.",
     "Làm theo cặp. Các em có năm phút."
    ]
   ],
   "tu": [
    [
     "scale",
     "/skeɪl/",
     "tỉ lệ (xích)"
    ],
    [
     "arrow",
     "/ˈærəʊ/",
     "mũi tên"
    ],
    [
     "draw to scale",
     "/drɔː tə skeɪl/",
     "vẽ theo tỉ lệ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Suy luận từ hai công thức đã biết; hoạt động cặp đôi — Theo câu hỏi SGK tr.66 (Q = 6·10⁻¹⁴ C, đoạn 1 cm biểu diễn E = 10⁻¹⁰/(6πε₀) V/m – đã xem ảnh trang sách: mẫu số là 6πε₀) và câu hỏi tr.67 (Q = 6·10⁻¹³ C ở 1, 2, 3 cm). Đã tính lại: E(3 cm) = 6·10⁻¹⁴/(4πε₀·9·10⁻⁴) = 10⁻¹⁰/(6πε₀) = 0,6 V/m → đúng 1 cm; E(2 cm) = 6·10⁻¹⁴/(4πε₀·4·10⁻⁴) = 2,25·10⁻¹⁰/(6πε₀) = 1,35 V/m → 2,25 cm. Câu 2: 9·10⁹·6·10⁻¹³ = 5,4·10⁻³; chia 10⁻⁴; 4·10⁻⁴; 9·10⁻⁴ → 54; 13,5; 6 V/m. Học sinh vẽ bằng thước trong vở, theo đúng tỉ lệ."
  },
  {
   "them": true,
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3.1. Luyện tập cơ bản",
    "en": "Period 2 · Activity 3.1. Basic practice"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: “nhìn thấy” điện trường",
    "en": "Virtual lab: “seeing” the electric field"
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
        "vi": "Kéo một điện tích +1 nC vào giữa màn hình, bật “Electric Field”: các mũi tên hướng ra xa điện tích; càng xa, mũi tên càng mờ (điện trường càng yếu).",
        "en": "Drag a +1 nC charge to the centre and turn on “Electric Field”: the arrows point away from the charge; further away they get fainter (the field is weaker)."
       },
       {
        "vi": "Kéo cảm biến E (E-field sensor) tới các điểm cách điện tích 1 m, 2 m: ghi số đo E. Khoảng cách tăng 2 lần thì E giảm mấy lần?",
        "en": "Drag an E-field sensor to points 1 m and 2 m from the charge and record E. When the distance doubles, how many times smaller is E?"
       },
       {
        "vi": "Thay bằng điện tích −1 nC: mũi tên đổi chiều, hướng về điện tích.",
        "en": "Replace it with a −1 nC charge: the arrows reverse and point towards the charge."
       },
       {
        "vi": "Đặt hai điện tích (cùng dấu, rồi trái dấu); chụp màn hình, lưu vào thư mục nhóm và so sánh hai hình (1.3.NC1a).",
        "en": "Place two charges (like, then unlike); take screenshots, save them in the group folder and compare the two patterns (1.3.NC1a)."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong mô phỏng, cảm biến cách điện tích 1 m đo được E. Đưa cảm biến ra cách 2 m thì số đo là",
       "en": "In the simulation a sensor 1 m from the charge reads E. Moved to 2 m, it reads"
      },
      "chon": [
       {
        "vi": "2E",
        "en": "2E"
       },
       {
        "vi": "E/2",
        "en": "E/2"
       },
       {
        "vi": "E/4",
        "en": "E/4"
       },
       {
        "vi": "E",
        "en": "E"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "E ∝ 1/r²: r tăng 2 lần → E giảm 4 lần. Với 1 nC: E(1 m) ≈ 9 V/m, E(2 m) ≈ 2,25 V/m.",
       "en": "E ∝ 1/r²: doubling r makes E four times smaller. For 1 nC: E(1 m) ≈ 9 V/m, E(2 m) ≈ 2.25 V/m."
      }
     }
    }
   ],
   "giang": [
    [
     "The field is invisible, but the simulation draws it for us.",
     "Điện trường vô hình, nhưng mô phỏng vẽ nó cho ta thấy."
    ],
    [
     "Each arrow shows the direction of the field at that point.",
     "Mỗi mũi tên cho biết hướng của điện trường tại điểm đó."
    ],
    [
     "Use the sensor to measure the field and check our formula.",
     "Dùng cảm biến đo điện trường và kiểm tra công thức của ta."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the arrows when you change the charge from positive to negative?",
     "Các mũi tên thay đổi thế nào khi đổi điện tích từ dương sang âm?",
     "They reverse and point towards the charge (đổi chiều, hướng về điện tích)."
    ],
    [
     "Does the formula agree with the sensor?",
     "Công thức có khớp với cảm biến không?",
     "Yes: 9 × 10⁹ × 10⁻⁹/1² = 9 V/m (có)."
    ]
   ],
   "lenh": [
    [
     "Save your screenshots in your group folder and name them clearly.",
     "Lưu ảnh chụp màn hình vào thư mục nhóm và đặt tên rõ ràng."
    ],
    [
     "Record your readings in the table.",
     "Ghi số đo vào bảng."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "screenshot",
     "/ˈskriːnʃɒt/",
     "ảnh chụp màn hình"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đo, số chỉ"
    ],
    [
     "faint",
     "/feɪnt/",
     "mờ"
    ]
   ],
   "meo": "Slide thêm (14/12/2026): mô phỏng PhET Charges and Fields – đúng gợi ý mô phỏng của trang tóm tắt (charges-and-fields). Gắn năng lực số 5.2.NC1b (dùng phần mềm mô phỏng hình dung điện trường) và 1.3.NC1a (lưu, đặt tên, so sánh ảnh điện phổ). Cần mạng: “▶ Mở ngay trên slide” hoặc “↗ Mở tab mới”. Có bản tiếng Việt: đổi locale=en thành locale=vi. Số đo cảm biến của PhET có thể lệch chút do làm tròn. Thiếu giờ: GV chỉ biểu diễn bước 1 và 3 (3 phút); bước 4 (hai điện tích) dùng lại ở slide 19."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ2.4. Tìm hiểu điện trường của nhiều điện tích điểm",
    "en": "Period 3 · Activity 2.4. The field of several point charges"
   },
   "tieu": {
    "vi": "Hai điện tích cùng tác dụng lên một điện tích thử",
    "en": "Two charges acting on one test charge"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai17/chong-chat.svg",
        "w": 800,
        "h": 400,
        "alt": "Điện tích thử q tại A chịu lực F1 do Q1 tại B và F2 do Q2 tại C; lực tổng hợp F hướng lên",
        "chu": {
         "vi": "Hình 17.4 (vẽ lại): các lực điện do Q₁, Q₂ tác dụng lên điện tích thử q tại A.",
         "en": "Figure 17.4 (redrawn): the electric forces of Q₁ and Q₂ on the test charge q at A."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu hỏi (SGK tr.67):** Hai điện tích điểm dương Q₁ = Q₂ đặt tại B và C. Điện tích thử q đặt tại A (Hình 17.4) sẽ chịu lực điện như thế nào? Hãy vẽ lực điện tổng hợp do Q₁ và Q₂ tác dụng lên q.",
         "en": "**Question (p.67):** Two equal positive point charges Q₁ = Q₂ are at B and C. What force does a test charge q at A feel (Figure 17.4)? Draw the resultant electric force of Q₁ and Q₂ on q."
        }
       },
       {
        "p": {
         "vi": "**Em có biết:** Trong cơn dông, các đám mây tích điện tạo ra vùng điện trường rất mạnh. Khi hai đám mây tích điện trái dấu tới gần nhau có thể xảy ra phóng điện – **sét**; sét cũng có thể xảy ra giữa đám mây và mặt đất.",
         "en": "**Did you know?** In a thunderstorm, charged clouds produce very strong electric fields. When clouds with opposite charges come close, a discharge – **lightning** – can happen; it can also happen between a cloud and the ground."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Charge q feels two forces, one from each charge.",
     "Điện tích q chịu hai lực, mỗi điện tích gây ra một lực."
    ],
    [
     "Both charges are positive, so both forces push q away.",
     "Cả hai điện tích đều dương nên cả hai lực đẩy q ra xa."
    ],
    [
     "Add them with the parallelogram rule. Here the resultant points straight up.",
     "Cộng chúng bằng quy tắc hình bình hành. Ở đây lực tổng hợp hướng thẳng lên."
    ]
   ],
   "hoiGV": [
    [
     "Why does the resultant point straight up?",
     "Vì sao lực tổng hợp hướng thẳng lên?",
     "The two forces are equal and symmetric, so their sideways parts cancel (hai lực bằng nhau, đối xứng nên thành phần nằm ngang triệt tiêu)."
    ],
    [
     "Where in Vietnam do thunderstorms happen most?",
     "Ở Việt Nam, dông sét xảy ra nhiều vào mùa nào?",
     "In the rainy season (vào mùa mưa)."
    ]
   ],
   "lenh": [
    [
     "Draw the two forces and the resultant in your notebook.",
     "Vẽ hai lực và lực tổng hợp vào vở."
    ]
   ],
   "tu": [
    [
     "thunderstorm",
     "/ˈθʌndəstɔːm/",
     "cơn dông"
    ],
    [
     "discharge",
     "/ˈdɪstʃɑːdʒ/",
     "sự phóng điện"
    ],
    [
     "resultant",
     "/rɪˈzʌltənt/",
     "tổng hợp"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu – cả lớp cùng làm – HS tự làm — Theo SGK tr.67 (Em có biết – sét; câu hỏi Hình 17.4). Hình vẽ lại theo bố cục SGK (B bên trái, C bên phải, A ở đỉnh); vẽ trường hợp tam giác cân để học sinh thấy ngay lực tổng hợp nằm trên đường trung trực của BC. Từ lực tổng hợp chia cho q dẫn sang điện trường tổng hợp (slide 15)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 3 · HĐ2.4. Tìm hiểu điện trường của nhiều điện tích điểm",
    "en": "Period 3 · Activity 2.4. The field of several point charges"
   },
   "tieu": {
    "vi": "Điện trường của hệ điện tích – nguyên lí chồng chất",
    "en": "The field of several charges – the superposition principle"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Muốn xác định E⃗ của hệ điện tích tại điểm A: tính E⃗₁ = F⃗₁/q do Q₁ gây ra, E⃗₂ = F⃗₂/q do Q₂ gây ra, … rồi cộng theo quy tắc tổng hợp vectơ: **E⃗ = E⃗₁ + E⃗₂ + E⃗₃ + …**",
       "en": "To find the field of several charges at point A: find E⃗₁ = F⃗₁/q due to Q₁, E⃗₂ = F⃗₂/q due to Q₂, … then add them as vectors: **E⃗ = E⃗₁ + E⃗₂ + E⃗₃ + …**"
      },
      {
       "vi": "Vectơ cường độ điện trường tổng hợp bằng vectơ lực điện tổng hợp chia cho trị số điện tích thử: E⃗ = F⃗/q. Mỗi E⃗ᵢ tính theo (17.2) hoặc (17.3).",
       "en": "The resultant field equals the resultant force divided by the test charge: E⃗ = F⃗/q. Each E⃗ᵢ comes from (17.2) or (17.3)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ mẫu (Worksheet 17):** q₁ = +2,0·10⁻⁸ C và q₂ = +4,0·10⁻⁸ C đặt cách nhau 0,60 m trong không khí; P nằm trên đường nối, cách q₁ 0,20 m. E₁ = 9·10⁹·2,0·10⁻⁸/0,20² = 4,5·10³ V/m (hướng sang phải, ra xa q₁); E₂ = 9·10⁹·4,0·10⁻⁸/0,40² = 2,25·10³ V/m (hướng sang trái, ra xa q₂). Hai vectơ ngược chiều: **E = 4,5·10³ − 2,25·10³ = 2,25·10³ V/m**, hướng về phía q₂.",
      "en": "**Worked example (Worksheet 17):** q₁ = +2.0 × 10⁻⁸ C and q₂ = +4.0 × 10⁻⁸ C are 0.60 m apart in air; P is on the line joining them, 0.20 m from q₁. E₁ = 9 × 10⁹ × 2.0 × 10⁻⁸/0.20² = 4.5 × 10³ V/m (to the right, away from q₁); E₂ = 9 × 10⁹ × 4.0 × 10⁻⁸/0.40² = 2.25 × 10³ V/m (to the left, away from q₂). The fields are opposite: **E = 4.5 × 10³ − 2.25 × 10³ = 2.25 × 10³ V/m**, towards q₂."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai vectơ E⃗₁, E⃗₂ tại một điểm vuông góc với nhau, E₁ = 3·10³ V/m, E₂ = 4·10³ V/m. Cường độ điện trường tổng hợp bằng",
       "en": "At a point, E⃗₁ and E⃗₂ are perpendicular, E₁ = 3 × 10³ V/m and E₂ = 4 × 10³ V/m. The resultant field strength is"
      },
      "chon": [
       {
        "vi": "7·10³ V/m",
        "en": "7 × 10³ V/m"
       },
       {
        "vi": "1·10³ V/m",
        "en": "1 × 10³ V/m"
       },
       {
        "vi": "5·10³ V/m",
        "en": "5 × 10³ V/m"
       },
       {
        "vi": "12·10³ V/m",
        "en": "12 × 10³ V/m"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "E = √(E₁² + E₂²) = √(9 + 16)·10³ = 5·10³ V/m. Chỉ cộng số học khi hai vectơ cùng chiều.",
       "en": "E = √(E₁² + E₂²) = √(9 + 16) × 10³ = 5 × 10³ V/m. We add the numbers only when the vectors point the same way."
      }
     }
    }
   ],
   "giang": [
    [
     "Each charge makes its own field. At any point, the fields add like vectors.",
     "Mỗi điện tích tạo ra điện trường riêng. Tại mỗi điểm, các điện trường cộng như vectơ."
    ],
    [
     "Step one: the field at P due to q₁ acts to the right.",
     "Bước một: điện trường tại P do q₁ gây ra hướng sang phải."
    ],
    [
     "Step two: the field due to q₂ acts to the left. Step three: since they are opposite, subtract.",
     "Bước hai: điện trường do q₂ hướng sang trái. Bước ba: vì ngược chiều nên trừ."
    ]
   ],
   "hoiGV": [
    [
     "When do we add the sizes, and when do we subtract?",
     "Khi nào cộng độ lớn, khi nào trừ?",
     "Add if the fields point the same way, subtract if they are opposite, use Pythagoras if they are perpendicular (cùng chiều cộng, ngược chiều trừ, vuông góc dùng Pythagoras)."
    ],
    [
     "Is there a point between q₁ and q₂ where E = 0?",
     "Giữa q₁ và q₂ có điểm nào E = 0 không?",
     "Yes, because both are positive; it is closer to the smaller charge q₁ (có, vì cùng dấu; điểm đó gần q₁ hơn)."
    ]
   ],
   "lenh": [
    [
     "Follow the three steps with me.",
     "Làm theo ba bước cùng thầy/cô."
    ],
    [
     "Draw both arrows at P before calculating.",
     "Vẽ cả hai mũi tên tại P trước khi tính."
    ]
   ],
   "tu": [
    [
     "superposition principle",
     "/ˌsuːpəpəˈzɪʃn ˈprɪnsəpl/",
     "nguyên lí chồng chất"
    ],
    [
     "vector sum",
     "/ˈvektə sʌm/",
     "tổng vectơ"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ]
   ],
   "meo": "Theo SGK tr.67 (cường độ điện trường của hệ điện tích, E⃗ = E⃗₁ + E⃗₂ + E⃗₃ + …). Ví dụ mẫu theo Worksheet 17 của tài liệu tập huấn (tài liệu mất giá trị điện tích → tự chọn 2,0·10⁻⁸ C và 4,0·10⁻⁸ C; đã tính lại 4,5·10³; 2,25·10³; 2,25·10³ V/m). Tên “nguyên lí chồng chất” lấy theo trang tóm tắt; SGK dùng cách nói “cường độ điện trường của hệ điện tích điểm được tổng hợp từ cường độ điện trường của mỗi điện tích điểm”."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập vận dụng",
    "en": "Period 3 · Activity 3.2. Practice: applying the ideas"
   },
   "tieu": {
    "vi": "Câu hỏi 1 (SGK tr.68): tìm điểm có cường độ điện trường bằng 0",
    "en": "Question 1 (p.68): find where the field is zero"
   },
   "khoi": [
    {
     "p": {
      "vi": "Đặt Q₁ = 6·10⁻⁸ C tại A và Q₂ = −2·10⁻⁸ C tại B, AB = 3 cm (Hình 17.5). Hãy xác định những điểm mà ở đó cường độ điện trường bằng 0.",
      "en": "Q₁ = 6 × 10⁻⁸ C is at A and Q₂ = −2 × 10⁻⁸ C is at B, with AB = 3 cm (Figure 17.5). Find the points where the electric field strength is zero."
     }
    },
    {
     "hinh": "vl11-bai17/diem-e0.svg",
     "w": 800,
     "h": 260,
     "alt": "A mang Q1 dương, B mang Q2 âm cách 3 cm; điểm M ngoài đoạn AB về phía B, cách B khoảng 4,1 cm, tại đó E1 và E2 ngược chiều, bằng nhau",
     "chu": {
      "vi": "Điểm M nằm ngoài đoạn AB, về phía B (điện tích có độ lớn nhỏ hơn).",
      "en": "Point M lies outside AB, on the side of B (the smaller charge)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Lập luận:** E⃗₁ và E⃗₂ phải cùng phương, ngược chiều, cùng độ lớn → điểm nằm trên đường thẳng AB. Giữa A và B hai vectơ cùng chiều (đều hướng về B) → loại. Điểm phải ở gần điện tích có |Q| nhỏ hơn → ngoài đoạn AB, phía B.",
       "en": "**Reasoning:** E⃗₁ and E⃗₂ must be on one line, opposite and equal → the point is on line AB. Between A and B both point towards B → not there. It must be near the smaller |Q| → outside AB, beyond B."
      },
      {
       "vi": "**Tính:** gọi x = MB: 6/(3 + x)² = 2/x² → (3 + x)/x = √3 → x = 3/(√3 − 1) ≈ **4,1 cm**. Vậy M cách B ≈ 4,1 cm, cách A ≈ 7,1 cm.",
       "en": "**Calculation:** let x = MB: 6/(3 + x)² = 2/x² → (3 + x)/x = √3 → x = 3/(√3 − 1) ≈ **4.1 cm**. So M is about 4.1 cm from B and 7.1 cm from A."
      }
     ]
    }
   ],
   "giang": [
    [
     "For the field to be zero, the two fields must cancel: same line, opposite directions, equal sizes.",
     "Muốn điện trường bằng 0, hai điện trường phải triệt tiêu: cùng phương, ngược chiều, cùng độ lớn."
    ],
    [
     "Between unlike charges both fields point the same way, so the point is outside.",
     "Giữa hai điện tích trái dấu, hai điện trường cùng chiều, nên điểm ở bên ngoài."
    ],
    [
     "It must be closer to the smaller charge.",
     "Nó phải gần điện tích nhỏ hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why can't the point be to the left of A?",
     "Vì sao điểm không thể ở bên trái A?",
     "There it is closer to the bigger charge, so E₁ is always bigger than E₂ (ở đó gần điện tích lớn hơn nên E₁ luôn lớn hơn E₂)."
    ],
    [
     "If both charges were positive, where would the point be?",
     "Nếu hai điện tích cùng dương thì điểm ở đâu?",
     "Between A and B, closer to the smaller charge (trong đoạn AB, gần điện tích nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Work in groups. Check the three regions first.",
     "Làm theo nhóm. Xét ba vùng trước."
    ],
    [
     "Group four, show us your reasoning.",
     "Nhóm bốn trình bày lập luận nhé."
    ]
   ],
   "tu": [
    [
     "cancel",
     "/ˈkænsl/",
     "triệt tiêu"
    ],
    [
     "region",
     "/ˈriːdʒən/",
     "vùng"
    ],
    [
     "beyond",
     "/bɪˈjɒnd/",
     "phía bên kia"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu – cả lớp cùng làm – HS tự làm — Theo câu hỏi 1 SGK tr.68 (đã xem ảnh trang sách: Q₁ = 6·10⁻⁸ C, Q₂ = −2·10⁻⁸ C, AB = 3 cm). Đã tính: √3 − 1 = 0,732; x = 3/0,732 = 4,098 ≈ 4,1 cm; MA = 7,1 cm; kiểm: 6/7,098² ≈ 0,119 và 2/4,098² ≈ 0,119. Khắc sâu quy tắc: trái dấu → ngoài đoạn, gần điện tích nhỏ; cùng dấu → trong đoạn, gần điện tích nhỏ. Không cần dùng giá trị k vì nó triệt tiêu."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập vận dụng",
    "en": "Period 3 · Activity 3.2. Practice: applying the ideas"
   },
   "tieu": {
    "vi": "Câu hỏi 2 (SGK tr.68): điện trường tổng hợp tại đỉnh góc vuông",
    "en": "Question 2 (p.68): the resultant field at the right angle"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai17/tam-giac.svg",
        "w": 800,
        "h": 440,
        "alt": "Tam giác ABC vuông tại A; E1 tại A hướng ra xa B, E2 hướng ra xa C, vectơ tổng hợp E",
        "chu": {
         "vi": "E⃗₁ (do Q₁ tại B) và E⃗₂ (do Q₂ tại C) vuông góc tại A.",
         "en": "E⃗₁ (from Q₁ at B) and E⃗₂ (from Q₂ at C) are perpendicular at A."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "Tam giác ABC vuông tại A, AB = 3 cm, AC = 4 cm. Tại B đặt Q₁ = 4,5·10⁻⁸ C, tại C đặt Q₂ = 2·10⁻⁸ C. a) Tính E do mỗi điện tích gây ra tại A. b) Tính E tổng hợp tại A.",
         "en": "Triangle ABC is right-angled at A, AB = 3 cm, AC = 4 cm. Q₁ = 4.5 × 10⁻⁸ C is at B and Q₂ = 2 × 10⁻⁸ C is at C. a) Find the field at A due to each charge. b) Find the resultant field at A."
        }
       },
       {
        "ds": [
         {
          "vi": "a) E₁ = 9·10⁹·4,5·10⁻⁸/0,03² = **4,5·10⁵ V/m** (hướng ra xa B); E₂ = 9·10⁹·2·10⁻⁸/0,04² = **1,125·10⁵ V/m** (hướng ra xa C).",
          "en": "a) E₁ = 9 × 10⁹ × 4.5 × 10⁻⁸/0.03² = **4.5 × 10⁵ V/m** (away from B); E₂ = 9 × 10⁹ × 2 × 10⁻⁸/0.04² = **1.125 × 10⁵ V/m** (away from C)."
         },
         {
          "vi": "b) E⃗₁ ⊥ E⃗₂ → E = √(E₁² + E₂²) ≈ **4,64·10⁵ V/m**.",
          "en": "b) E⃗₁ ⊥ E⃗₂ → E = √(E₁² + E₂²) ≈ **4.64 × 10⁵ V/m**."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Em có biết (SGK tr.68):** Quả cầu có điện tích phân bố đều (trong thể tích hoặc trên mặt cầu) gây ra bên ngoài nó điện trường như một điện tích điểm đặt tại tâm, có điện tích bằng điện tích quả cầu → vẫn dùng E = |Q|/(4πε₀r²), r tính từ tâm. Vì thế các thí nghiệm đơn giản thường dùng quả cầu tích điện.",
      "en": "**Did you know? (p.68):** Outside a sphere with evenly spread charge (in its volume or on its surface), the field is the same as that of a point charge at the centre with the same charge → we still use E = |Q|/(4πε₀r²), with r from the centre. That is why simple experiments often use charged spheres."
     }
    }
   ],
   "giang": [
    [
     "Draw the triangle first. Both charges are positive, so both fields point away from them.",
     "Vẽ tam giác trước. Cả hai điện tích dương nên cả hai điện trường hướng ra xa chúng."
    ],
    [
     "The two fields are at right angles, so we use Pythagoras' theorem.",
     "Hai điện trường vuông góc nên ta dùng định lí Pythagoras."
    ],
    [
     "Outside a charged sphere, treat it as a point charge at its centre.",
     "Bên ngoài quả cầu tích điện, coi nó như điện tích điểm đặt tại tâm."
    ]
   ],
   "hoiGV": [
    [
     "Why are E⃗₁ and E⃗₂ perpendicular?",
     "Vì sao E⃗₁ và E⃗₂ vuông góc?",
     "E⃗₁ is along BA and E⃗₂ is along CA, and angle A is 90° (E⃗₁ dọc BA, E⃗₂ dọc CA, góc A vuông)."
    ],
    [
     "What distance do we use for a charged sphere?",
     "Với quả cầu tích điện, ta dùng khoảng cách nào?",
     "The distance from its centre (khoảng cách tới tâm cầu)."
    ]
   ],
   "lenh": [
    [
     "Solve it on your mini-board. Hold it up when you finish.",
     "Giải trên bảng con. Làm xong giơ lên."
    ]
   ],
   "tu": [
    [
     "right-angled triangle",
     "/raɪt ˈæŋɡld ˈtraɪæŋɡl/",
     "tam giác vuông"
    ],
    [
     "charged sphere",
     "/tʃɑːdʒd sfɪə(r)/",
     "quả cầu tích điện"
    ],
    [
     "centre",
     "/ˈsentə(r)/",
     "tâm"
    ]
   ],
   "meo": "Theo câu hỏi 2 và Em có biết SGK tr.68 (đã xem ảnh trang sách: Q₁ = 4,5·10⁻⁸ C, Q₂ = 2·10⁻⁸ C). Đã tính: 405/9·10⁻⁴ = 4,5·10⁵; 180/1,6·10⁻³ = 1,125·10⁵; √(20,25 + 1,2656)·10⁵ = 4,638·10⁵ ≈ 4,64·10⁵ V/m. Hình vẽ theo tỉ lệ cạnh 3 : 4; độ dài mũi tên E₁ : E₂ = 4 : 1. Từ “charged sphere” là từ trong bảng từ vựng của Bộ – nhắc học sinh."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu điện phổ và đường sức điện",
    "en": "Period 4 · Activity 2.5. Field patterns and field lines"
   },
   "tieu": {
    "vi": "Điện phổ – hình ảnh của điện trường",
    "en": "Field patterns – pictures of the electric field"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Thí nghiệm (SGK tr.69):** Cho vào bể chứa dầu một ít hạt mịn cách điện (mạt cưa chẳng hạn), khuấy đều để các hạt lơ lửng. Đặt một hoặc hai quả cầu kim loại tích điện trong bể: các hạt cách điện nằm dọc theo những đường nhất định (Hình 17.6). Hình ảnh các đường như vậy gọi là **điện phổ**.",
      "en": "**Experiment (p.69):** Put some fine insulating particles (e.g. sawdust) in a tray of oil and stir so they float. Place one or two charged metal balls in the tray: the particles line up along certain lines (Figure 17.6). The picture made by these lines is called a **field pattern**."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Hình 17.6",
        "en": "Figure 17.6"
       },
       {
        "vi": "Em quan sát thấy",
        "en": "What you see"
       }
      ],
      "hang": [
       [
        {
         "vi": "a) Một điện tích",
         "en": "a) One charge"
        },
        {
         "vi": "Các hạt xếp thành những đường thẳng toả ra mọi phía từ quả cầu, như các nan hoa.",
         "en": "The particles form straight lines spreading out in all directions, like the spokes of a wheel."
        }
       ],
       [
        {
         "vi": "b) Hai điện tích cùng dấu",
         "en": "b) Two like charges"
        },
        {
         "vi": "Các đường cong ra xa nhau; vùng giữa hai quả cầu gần như không có đường nào.",
         "en": "The lines bend away from each other; the region between the balls has almost no lines."
        }
       ],
       [
        {
         "vi": "c) Hai điện tích trái dấu",
         "en": "c) Two unlike charges"
        },
        {
         "vi": "Các đường cong nối từ quả cầu này sang quả cầu kia, dày nhất ở khoảng giữa.",
         "en": "Curved lines join one ball to the other, closest together between them."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "We cannot see the field, but tiny particles in oil can show us its shape.",
     "Ta không thấy điện trường, nhưng các hạt nhỏ trong dầu có thể cho ta thấy hình dạng của nó."
    ],
    [
     "Each particle lines up along the direction of the field.",
     "Mỗi hạt xếp dọc theo hướng của điện trường."
    ],
    [
     "This picture is called a field pattern.",
     "Hình ảnh này gọi là điện phổ."
    ]
   ],
   "hoiGV": [
    [
     "Why must the particles be insulating?",
     "Vì sao các hạt phải cách điện?",
     "So that the charge does not flow away and the particles just line up (để điện tích không bị dẫn đi, các hạt chỉ xếp hàng)."
    ],
    [
     "Compare the patterns of like charges and unlike charges.",
     "So sánh điện phổ của hai điện tích cùng dấu và trái dấu.",
     "Like: lines bend away, empty middle; unlike: lines join the two charges (cùng dấu: đường cong ra xa, giữa trống; trái dấu: đường nối hai điện tích)."
    ]
   ],
   "lenh": [
    [
     "Look at Figure 17.6 in your textbook.",
     "Quan sát Hình 17.6 trong sách."
    ],
    [
     "Describe one pattern to your partner in English.",
     "Tả một điện phổ cho bạn bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "field pattern",
     "/fiːld ˈpætn/",
     "điện phổ"
    ],
    [
     "sawdust",
     "/ˈsɔːdʌst/",
     "mạt cưa"
    ],
    [
     "semolina",
     "/ˌseməˈliːnə/",
     "bột semolina (hạt bột mì)"
    ],
    [
     "line up",
     "/laɪn ʌp/",
     "xếp hàng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Quan sát trực quan; vẽ nhóm, trưng bày kiểu phòng tranh — Theo SGK tr.69 (mục III, Hình 17.6 – ảnh chụp điện phổ; bài giảng không dùng ảnh chụp, học sinh xem Hình 17.6 trong SGK hoặc ảnh lưu từ mô phỏng slide 13). Tài liệu tập huấn dùng bột semolina rắc trên dầu. Nếu trường có bộ thí nghiệm điện phổ (khay dầu, điện cực, máy phát tĩnh điện) thì GV làm biểu diễn – chú ý an toàn điện áp cao. Năng lực số 1.3.NC1a: các nhóm sắp xếp ảnh theo 3 trường hợp và so sánh."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu điện phổ và đường sức điện",
    "en": "Period 4 · Activity 2.5. Field patterns and field lines"
   },
   "tieu": {
    "vi": "Đường sức điện",
    "en": "Electric field lines"
   },
   "khoi": [
    {
     "hinh": "vl11-bai17/duong-suc.svg",
     "w": 800,
     "h": 330,
     "alt": "a) Đường sức của một điện tích dương hướng ra; b) hai điện tích dương; c) điện tích dương và điện tích âm, đường sức đi từ dương sang âm",
     "chu": {
      "vi": "Hình 17.7 (vẽ lại): a) một điện tích dương; b) hai điện tích dương Q₁ = Q₂ > 0; c) hai điện tích trái dấu Q₁ = −Q₂.",
      "en": "Figure 17.7 (redrawn): a) one positive charge; b) two positive charges Q₁ = Q₂ > 0; c) two unlike charges Q₁ = −Q₂."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**Đường sức điện** là đường được vẽ trong điện trường sao cho hướng của vectơ cường độ điện trường tại mỗi điểm trên đường trùng với hướng của **tiếp tuyến** của đường sức tại điểm đó.",
       "en": "An **electric field line** is a line drawn in a field so that the field direction at each point on it is along the **tangent** to the line at that point."
      },
      {
       "vi": "**Quy ước mật độ:** số đường sức đi qua một diện tích nhất định đặt vuông góc với E⃗ tỉ lệ với độ lớn E tại đó → nơi đường sức **mau**, điện trường **mạnh**.",
       "en": "**Density rule:** the number of lines through a given area at right angles to E⃗ is proportional to E there → where the lines are **close together**, the field is **strong**."
      },
      {
       "vi": "Đường sức điện **xuất phát ở điện tích dương** và **kết thúc ở điện tích âm**; các đường sức không cắt nhau.",
       "en": "Field lines **start on positive charges** and **end on negative charges**; field lines never cross."
      }
     ]
    }
   ],
   "giang": [
    [
     "A field line shows the direction of the field at every point along it.",
     "Đường sức điện cho biết hướng của điện trường tại mọi điểm trên nó."
    ],
    [
     "Where the lines are close together, the field is strong.",
     "Nơi các đường sức mau, điện trường mạnh."
    ],
    [
     "Field lines go from plus to minus, and they never cross.",
     "Đường sức đi từ dương sang âm, và không bao giờ cắt nhau."
    ]
   ],
   "hoiGV": [
    [
     "Why can't two field lines cross?",
     "Vì sao hai đường sức không thể cắt nhau?",
     "At the crossing point the field would have two directions, which is impossible (tại giao điểm, điện trường sẽ có hai hướng – vô lí)."
    ],
    [
     "In Figure 17.7a, where is the field strongest?",
     "Ở Hình 17.7a, điện trường mạnh nhất ở đâu?",
     "Near the charge, where the lines are closest (gần điện tích, nơi đường sức mau nhất)."
    ]
   ],
   "lenh": [
    [
     "Copy the three rules into your notebook.",
     "Chép ba quy tắc vào vở."
    ]
   ],
   "tu": [
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức"
    ],
    [
     "tangent",
     "/ˈtændʒənt/",
     "tiếp tuyến"
    ],
    [
     "density",
     "/ˈdensəti/",
     "mật độ"
    ],
    [
     "cross",
     "/krɒs/",
     "cắt nhau"
    ]
   ],
   "meo": "Theo SGK tr.69 (định nghĩa đường sức điện, quy ước mật độ, Hình 17.7 a–c; đã xem ảnh trang sách) và Em đã học tr.70 (đường sức điện xuất phát ở điện tích dương, kết thúc ở điện tích âm). Ý “các đường sức không cắt nhau” lấy theo trang tóm tắt – giải thích bằng lập luận một điểm chỉ có một hướng E⃗. Có thể cho học sinh nối hai mũi tên E⃗ của mô phỏng (slide 13) thành đường liền để thấy đường sức."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu điện phổ và đường sức điện",
    "en": "Period 4 · Activity 2.5. Field patterns and field lines"
   },
   "tieu": {
    "vi": "Câu hỏi (SGK tr.69): nhận xét điện phổ, vẽ đường sức điện của điện tích âm",
    "en": "Questions (p.69): describe field patterns, draw the field lines of negative charges"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Câu 1.** Quan sát Hình 17.6, nhận xét đặc điểm điện phổ: a) ở vùng điện trường mạnh (gần điện tích): các hạt xếp **dày**; b) ở vùng điện trường yếu (xa điện tích): các hạt xếp **thưa**; c) quanh một điện tích: các đường thẳng toả đều; quanh nhiều điện tích: các đường cong, hình dạng phụ thuộc dấu các điện tích.",
       "en": "**Question 1.** From Figure 17.6: a) where the field is strong (near the charge) the particles are **packed closely**; b) where it is weak (far away) they are **spread out**; c) around one charge the lines are straight and spread evenly; around several charges they curve, and the shape depends on the signs."
      },
      {
       "vi": "**Câu 2.** Vẽ đường sức điện của một điện tích âm; của hai điện tích âm Q₁ = Q₂ < 0 đặt gần nhau. → Giống Hình 17.7a, b nhưng **mũi tên hướng vào** điện tích.",
       "en": "**Question 2.** Draw the field lines of one negative charge, and of two negative charges Q₁ = Q₂ < 0 close together. → Like Figure 17.7a, b but with the **arrows pointing in** towards the charges."
      }
     ],
     "so": true
    },
    {
     "hinh": "vl11-bai17/duong-suc-am.svg",
     "w": 800,
     "h": 330,
     "alt": "a) Đường sức của một điện tích âm hướng vào; b) đường sức của hai điện tích âm bằng nhau hướng vào hai điện tích",
     "chu": {
      "vi": "Đáp án câu 2: a) một điện tích âm; b) hai điện tích âm bằng nhau.",
      "en": "Answer to question 2: a) one negative charge; b) two equal negative charges."
     }
    }
   ],
   "giang": [
    [
     "Near the charge, the particles are packed closely. Far away, they are spread out.",
     "Gần điện tích, các hạt xếp dày. Ở xa, chúng thưa."
    ],
    [
     "For negative charges, the pattern looks the same, but the arrows point inwards.",
     "Với điện tích âm, hình dạng giống vậy nhưng mũi tên hướng vào."
    ],
    [
     "Draw first, then compare with the answer.",
     "Vẽ trước, rồi so với đáp án."
    ]
   ],
   "hoiGV": [
    [
     "Do the field lines of a negative charge start or end on it?",
     "Đường sức của điện tích âm xuất phát hay kết thúc ở nó?",
     "They end on it (kết thúc ở điện tích âm)."
    ]
   ],
   "lenh": [
    [
     "Draw the field lines with a coloured pen.",
     "Vẽ đường sức bằng bút màu."
    ],
    [
     "Swap notebooks and check each other's arrows.",
     "Đổi vở kiểm tra mũi tên của nhau."
    ]
   ],
   "tu": [
    [
     "packed closely",
     "/pækt ˈkləʊsli/",
     "xếp dày"
    ],
    [
     "spread out",
     "/spred aʊt/",
     "thưa, toả ra"
    ],
    [
     "point inwards",
     "/pɔɪnt ˈɪnwədz/",
     "hướng vào trong"
    ]
   ],
   "meo": "Theo hai câu hỏi SGK tr.69. Câu 2 là yêu cầu cần đạt “vẽ được hệ các đường sức điện trong trường hợp một điện tích hoặc hệ hai điện tích” (Em có thể tr.70). Cho học sinh vẽ trước khi bấm hiện hình đáp án. Hình đáp án vẽ đối xứng, số đường sức vừa phải; học sinh chỉ cần đúng chiều và hình dạng."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu điện phổ và đường sức điện",
    "en": "Period 4 · Activity 2.5. Field patterns and field lines"
   },
   "tieu": {
    "vi": "AI vẽ đường sức điện – em có tin được không?",
    "en": "AI draws field lines – can you trust it?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một ứng dụng AI được yêu cầu “vẽ đường sức điện”. Nó tạo ra ba hình A, B, C. Dùng ba tiêu chí: **(1)** chiều: ra từ điện tích dương, vào điện tích âm; **(2)** các đường sức không cắt nhau; **(3)** gần điện tích đường sức mau hơn – để kiểm tra từng hình.",
      "en": "An AI app was asked to “draw electric field lines”. It made three pictures A, B and C. Check each one with three rules: **(1)** direction: out of positive, into negative charges; **(2)** field lines never cross; **(3)** lines are closer together near the charges."
     }
    },
    {
     "hinh": "vl11-bai17/ai-anh.svg",
     "w": 800,
     "h": 330,
     "alt": "Ba hình do AI vẽ: A một điện tích dương có hai đường sức cắt các đường khác; B mũi tên đi từ điện tích âm sang dương; C một điện tích âm, đường sức hướng vào",
     "chu": {
      "vi": "Ba “ảnh do AI vẽ” (minh hoạ cho hoạt động).",
      "en": "Three “AI-drawn pictures” (for this activity)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hình nào vẽ **đúng** đường sức điện?",
       "en": "Which picture shows the field lines **correctly**?"
      },
      "chon": [
       {
        "vi": "Hình A",
        "en": "Picture A"
       },
       {
        "vi": "Hình B",
        "en": "Picture B"
       },
       {
        "vi": "Hình C",
        "en": "Picture C"
       },
       {
        "vi": "Cả ba hình",
        "en": "All three pictures"
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "A sai: có đường sức cắt các đường sức khác. B sai: mũi tên đi từ điện tích âm sang điện tích dương. C đúng: đường sức hướng vào điện tích âm, mau dần khi tới gần. Bài học: AI giúp “nhìn thấy” điều vô hình nhưng có thể sai – phải kiểm tra bằng thí nghiệm và định luật.",
       "en": "A is wrong: some lines cross other lines. B is wrong: the arrows go from the negative to the positive charge. C is correct: the lines point into the negative charge and get closer together near it. Lesson: AI helps us “see” invisible things, but it can be wrong – check it with experiments and laws."
      }
     }
    }
   ],
   "giang": [
    [
     "AI can draw beautiful pictures of invisible fields.",
     "AI có thể vẽ những hình rất đẹp về điện trường vô hình."
    ],
    [
     "But a beautiful picture is not always a correct picture.",
     "Nhưng hình đẹp chưa chắc là hình đúng."
    ],
    [
     "Use the three rules of field lines to check it.",
     "Dùng ba quy tắc của đường sức để kiểm tra."
    ]
   ],
   "hoiGV": [
    [
     "What is wrong with picture B?",
     "Hình B sai ở đâu?",
     "The arrows go from minus to plus – they should go from plus to minus (mũi tên đi từ âm sang dương – phải ngược lại)."
    ],
    [
     "How can AI help scientists with field patterns?",
     "AI giúp nhà khoa học thế nào với điện phổ?",
     "It can recognise patterns in many photos quickly and draw fields we cannot see, but people must check the results (nhận diện nhanh mẫu hình trong nhiều ảnh, vẽ trường vô hình; con người phải kiểm tra)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Write the mistake under each picture.",
     "Làm theo cặp. Ghi lỗi dưới mỗi hình."
    ]
   ],
   "tu": [
    [
     "artificial intelligence (AI)",
     "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/",
     "trí tuệ nhân tạo"
    ],
    [
     "mistake",
     "/mɪˈsteɪk/",
     "lỗi sai"
    ],
    [
     "check",
     "/tʃek/",
     "kiểm tra"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI làm được cả khi không có mạng (chiếu hình hoặc in phiếu), theo Phụ lục III: mục tiêu AI “nhận diện khả năng của AI trong việc trực quan hoá các thực thể vô hình (đường sức điện)”; NLc (đánh giá độ tin cậy của hình ảnh điện trường do AI tạo ra so với thực nghiệm), NLa (đánh giá mức hỗ trợ của AI giúp con người hình dung tự nhiên). Ba hình do bài giảng vẽ minh hoạ (hai hình có lỗi cố ý). Có mạng: học sinh tự dùng một công cụ AI tạo ảnh “electric field lines of two charges” rồi so với Hình 17.7 và mô phỏng PhET."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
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
         "vi": "Đơn vị của cường độ điện trường trong hệ SI là",
         "en": "The SI unit of electric field strength is"
        },
        "chon": [
         "N (niutơn) / newton",
         "V/m (vôn trên mét) / volt per metre",
         "C/m (culông trên mét) / coulomb per metre",
         "N·m / newton metre"
        ],
        "dung": 1,
        "dap": {
         "vi": "V/m (tương đương N/C).",
         "en": "V/m (the same as N/C)."
        }
       },
       {
        "cau": {
         "vi": "Cường độ điện trường tại điểm cách Q = 10⁻⁹ C một khoảng 3 cm trong chân không là",
         "en": "The field strength 3 cm from Q = 10⁻⁹ C in a vacuum is"
        },
        "chon": [
         "10³ V/m",
         "3·10³ V/m / 3 × 10³ V/m",
         "10⁴ V/m",
         "9·10⁴ V/m / 9 × 10⁴ V/m"
        ],
        "dung": 2,
        "dap": {
         "vi": "E = 9·10⁹·10⁻⁹/(9·10⁻⁴) = 10⁴ V/m.",
         "en": "E = 9 × 10⁹ × 10⁻⁹/(9 × 10⁻⁴) = 10⁴ V/m."
        }
       },
       {
        "cau": {
         "vi": "Khoảng cách từ điểm xét tới điện tích điểm tăng 3 lần thì cường độ điện trường",
         "en": "If the distance from a point charge is tripled, the field strength"
        },
        "chon": [
         "tăng 3 lần / triples",
         "giảm 3 lần / becomes 3 times smaller",
         "giảm 9 lần / becomes 9 times smaller",
         "không đổi / stays the same"
        ],
        "dung": 2,
        "dap": {
         "vi": "E ∝ 1/r²: r tăng 3 lần → E giảm 9 lần.",
         "en": "E ∝ 1/r²: tripling r makes E nine times smaller."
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
         "vi": "Đường sức điện của một điện tích điểm âm có dạng",
         "en": "The field lines of a negative point charge are"
        },
        "chon": [
         "đường thẳng hướng ra xa điện tích / straight lines pointing away",
         "đường thẳng hướng vào điện tích / straight lines pointing in",
         "đường tròn quanh điện tích / circles around the charge",
         "đường cong khép kín / closed loops"
        ],
        "dung": 1,
        "dap": {
         "vi": "Đường thẳng xuyên tâm, hướng vào điện tích âm (kết thúc ở điện tích âm).",
         "en": "Straight radial lines pointing into the negative charge (they end on it)."
        }
       },
       {
        "cau": {
         "vi": "Tại điểm cách Q 20 cm, E = 9 000 V/m. Tại điểm cách Q 10 cm, E bằng",
         "en": "At 20 cm from Q, E = 9,000 V/m. At 10 cm from Q, E is"
        },
        "chon": [
         "4 500 V/m / 4,500 V/m",
         "18 000 V/m / 18,000 V/m",
         "36 000 V/m / 36,000 V/m",
         "2 250 V/m / 2,250 V/m"
        ],
        "dung": 2,
        "dap": {
         "vi": "r giảm 2 lần → E tăng 4 lần: 36 000 V/m.",
         "en": "Halving r makes E four times larger: 36,000 V/m."
        }
       },
       {
        "cau": {
         "vi": "Điện tích thử q = 2·10⁻⁹ C đặt tại M chịu lực 6·10⁻⁴ N. Thay bằng q' = 4·10⁻⁹ C thì cường độ điện trường tại M là",
         "en": "A test charge q = 2 × 10⁻⁹ C at M feels a force of 6 × 10⁻⁴ N. If it is replaced by q' = 4 × 10⁻⁹ C, the field strength at M is"
        },
        "chon": [
         "1,5·10⁵ V/m / 1.5 × 10⁵ V/m",
         "3·10⁵ V/m / 3 × 10⁵ V/m",
         "6·10⁵ V/m / 6 × 10⁵ V/m",
         "1,2·10⁻¹² V/m / 1.2 × 10⁻¹² V/m"
        ],
        "dung": 1,
        "dap": {
         "vi": "E = F/q = 6·10⁻⁴/2·10⁻⁹ = 3·10⁵ V/m, không phụ thuộc điện tích thử (lực lên q' tăng gấp đôi: 1,2·10⁻³ N).",
         "en": "E = F/q = 6 × 10⁻⁴/(2 × 10⁻⁹) = 3 × 10⁵ V/m; it does not depend on the test charge (the force on q' doubles to 1.2 × 10⁻³ N)."
        }
       },
       {
        "cau": {
         "vi": "Hai điện tích điểm q₁ = q₂ = +Q đặt tại A và B. Cường độ điện trường tại trung điểm của AB",
         "en": "Two point charges q₁ = q₂ = +Q are at A and B. The field strength at the midpoint of AB is"
        },
        "chon": [
         "bằng 0 / zero",
         "gấp đôi do một điện tích gây ra / twice the field of one charge",
         "hướng về A / towards A",
         "hướng về B / towards B"
        ],
        "dung": 0,
        "dap": {
         "vi": "Hai vectơ cùng độ lớn, ngược chiều → triệt tiêu, E = 0.",
         "en": "The two fields are equal and opposite → they cancel, E = 0."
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
     "midpoint",
     "/ˈmɪdpɔɪnt/",
     "trung điểm"
    ],
    [
     "radial",
     "/ˈreɪdiəl/",
     "xuyên tâm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): HS chỉ dẫn cho bạn; nhận xét theo bảng kiểm — Câu hỏi tự soạn theo SGK và trang tóm tắt (câu 2 = câu tự kiểm tra số 5 của trang tóm tắt: 10⁴ V/m) – PowerPoint của thầy không đọc được nên chưa lấy câu trắc nghiệm của thầy; thầy có thể thay bằng câu trong PPT. Đã tính lại mọi đáp số: 10⁴ V/m; 9 lần; 36 000 V/m; 3·10⁵ V/m."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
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
        "vi": "Điện trường là dạng vật chất tồn tại xung quanh điện tích.",
        "en": "The electric field is a form of matter around a charge.",
        "dung": true,
        "giai": {
         "vi": "Đúng (SGK tr.65).",
         "en": "True (p.65)."
        }
       },
       {
        "vi": "Cường độ điện trường tại một điểm phụ thuộc độ lớn của điện tích thử đặt tại đó.",
        "en": "The field strength at a point depends on the size of the test charge placed there.",
        "dung": false,
        "giai": {
         "vi": "Sai. F tỉ lệ với q nên E = F/q không đổi.",
         "en": "False. F is proportional to q, so E = F/q stays the same."
        }
       },
       {
        "vi": "Vectơ E⃗ luôn cùng chiều với lực điện tác dụng lên điện tích đặt tại điểm đó.",
        "en": "The field vector always points the same way as the force on a charge placed there.",
        "dung": false,
        "giai": {
         "vi": "Sai. Với q < 0, F⃗ ngược chiều E⃗.",
         "en": "False. For q < 0 the force is opposite to the field."
        }
       },
       {
        "vi": "Nơi các đường sức điện mau thì điện trường mạnh.",
        "en": "Where field lines are close together, the field is strong.",
        "dung": true,
        "giai": {
         "vi": "Đúng: quy ước mật độ đường sức.",
         "en": "True: the density rule."
        }
       },
       {
        "vi": "Đường sức điện xuất phát ở điện tích âm và kết thúc ở điện tích dương.",
        "en": "Field lines start on negative charges and end on positive charges.",
        "dung": false,
        "giai": {
         "vi": "Sai. Xuất phát ở điện tích dương, kết thúc ở điện tích âm.",
         "en": "False. They start on positive charges and end on negative charges."
        }
       },
       {
        "vi": "Công thức E = |Q|/(4πε₀r²) dùng được cho điểm bên ngoài quả cầu tích điện đều, r tính từ tâm.",
        "en": "E = |Q|/(4πε₀r²) can be used outside a uniformly charged sphere, with r measured from the centre.",
        "dung": true,
        "giai": {
         "vi": "Đúng (Em có biết SGK tr.68).",
         "en": "True (Did you know, p.68)."
        }
       },
       {
        "vi": "Ngay sát mặt đất, điện trường của Trái Đất hướng thẳng đứng từ dưới lên.",
        "en": "Near the ground, the Earth's electric field points vertically upwards.",
        "dung": false,
        "giai": {
         "vi": "Sai. Hướng thẳng đứng từ trên xuống, cỡ 100–200 V/m.",
         "en": "False. It points vertically downwards, about 100–200 V/m."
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
     "Why doesn't the field depend on the test charge?",
     "Vì sao điện trường không phụ thuộc điện tích thử?",
     "Because F and q change together, so F/q stays the same (vì F và q thay đổi cùng tỉ lệ, F/q không đổi)."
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
     "upwards",
     "/ˈʌpwədz/",
     "hướng lên"
    ]
   ],
   "meo": "Bảy câu bám sát Em đã học và Em có biết SGK tr.65–70. Câu 2, 3 là hai lỗi hiểu sai phổ biến nhất của bài; câu 7 dẫn sang slide vận dụng."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Vận dụng: điện trường của Trái Đất và bụi mịn PM2.5",
    "en": "Application: the Earth's electric field and PM2.5 dust"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai17/trai-dat.svg",
        "w": 800,
        "h": 320,
        "alt": "Mặt đất mang điện âm, tầng khí quyển trên cao mang điện dương; đường sức thẳng đứng hướng xuống; hạt bụi PM2.5 mang điện dương chịu lực hướng xuống",
        "chu": {
         "vi": "Ngay sát mặt đất: E⃗ thẳng đứng, hướng xuống, E ≈ 100–200 V/m.",
         "en": "Near the ground: E⃗ is vertical and points down, E ≈ 100–200 V/m."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Em có biết (SGK tr.68):** Ngay sát mặt đất luôn có điện trường thẳng đứng, hướng từ trên xuống, cường độ khoảng 100–200 V/m. Bụi mịn PM2.5 (đường kính tối đa 2,5 μm) thường tích điện dương nên không thể bay lên cao và phân tán đi xa – nguyên nhân chính gây ô nhiễm ở các thành phố lớn.",
         "en": "**Did you know? (p.68):** Near the ground there is always a vertical field pointing downwards, about 100–200 V/m. PM2.5 fine dust (at most 2.5 μm across) is usually positively charged, so it cannot rise high and spread far – a main cause of pollution in big cities."
        }
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.68):** Hạt bụi PM2.5 có điện tích 1,6·10⁻¹⁹ C lơ lửng ở nơi có điện trường Trái Đất 120 V/m. Bỏ qua trọng lực, tính lực điện tác dụng lên hạt bụi và giải thích vì sao hạt bụi thường lơ lửng. → **F = qE = 1,6·10⁻¹⁹·120 = 1,92·10⁻¹⁷ N**, hướng thẳng đứng xuống dưới (q > 0, cùng chiều E⃗): lực điện kéo hạt bụi xuống, cản nó bay lên cao, nên bụi bị giữ lơ lửng ở tầng không khí thấp.",
      "en": "**Question (p.68):** A PM2.5 particle with charge 1.6 × 10⁻¹⁹ C floats where the Earth's field is 120 V/m. Ignoring gravity, find the electric force on it and explain why such dust stays in the air. → **F = qE = 1.6 × 10⁻¹⁹ × 120 = 1.92 × 10⁻¹⁷ N**, vertically downwards (q > 0, along E⃗): the force pulls the dust down and stops it rising high, so it stays floating in the low air."
     }
    },
    {
     "p": {
      "vi": "**Em có thể (SGK tr.70):** dùng hình ảnh điện phổ giải thích: mặt đất mang điện âm, tầng khí quyển trên cao mang điện dương → đường sức đi từ trên xuống; trong vùng hẹp gần mặt đất các đường sức gần như song song, cách đều (xem Bài 18).",
      "en": "**You can (p.70):** use field patterns to explain: the ground is negative and the upper atmosphere is positive → field lines go from top to bottom; in a small region near the ground they are almost parallel and evenly spaced (see Lesson 18)."
     }
    }
   ],
   "giang": [
    [
     "Even on a sunny day, there is an electric field above your head.",
     "Ngay cả ngày nắng, phía trên đầu em vẫn có điện trường."
    ],
    [
     "It points downwards, so a positive dust particle is pushed down.",
     "Nó hướng xuống, nên hạt bụi mang điện dương bị đẩy xuống."
    ],
    [
     "That is one reason fine dust stays low over our cities.",
     "Đó là một lí do bụi mịn lơ lửng thấp trên các thành phố."
    ]
   ],
   "hoiGV": [
    [
     "Which way does the force on the positive dust particle point?",
     "Lực lên hạt bụi mang điện dương hướng về đâu?",
     "Downwards, the same as the field (hướng xuống, cùng chiều điện trường)."
    ],
    [
     "What can people do to protect themselves from PM2.5?",
     "Con người làm gì để tự bảo vệ khỏi bụi PM2.5?",
     "Wear masks, use air purifiers, plant trees, reduce traffic smoke (đeo khẩu trang, dùng máy lọc không khí, trồng cây, giảm khói xe)."
    ]
   ],
   "lenh": [
    [
     "Explain the picture to your partner in one minute.",
     "Giải thích hình cho bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "fine dust",
     "/faɪn dʌst/",
     "bụi mịn"
    ],
    [
     "pollution",
     "/pəˈluːʃn/",
     "ô nhiễm"
    ],
    [
     "atmosphere",
     "/ˈætməsfɪə(r)/",
     "khí quyển"
    ],
    [
     "float",
     "/fləʊt/",
     "lơ lửng"
    ]
   ],
   "meo": "Theo Em có biết và câu hỏi SGK tr.68 (đã xem ảnh trang sách: “pm2.5 … 2,5 μm”, SGK viết thường “pm”), Em có thể tr.70. Đã tính: 1,6·10⁻¹⁹·120 = 1,92·10⁻¹⁷ N. Lưu ý cho thầy: SGK yêu cầu bỏ qua trọng lực; nếu học sinh khá hỏi, trọng lực của hạt PM2.5 (khối lượng cỡ 10⁻¹⁴ kg → cỡ 10⁻¹³ N) lớn hơn lực điện nhiều lần, hạt lơ lửng chủ yếu nhờ lực cản và dòng khí; lực điện hướng xuống góp phần cản bụi bay lên cao. Giáo dục bảo vệ sức khoẻ, môi trường."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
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
        "electric field",
        "điện trường"
       ],
       [
        "electric field strength",
        "cường độ điện trường"
       ],
       [
        "electric field lines",
        "đường sức điện"
       ],
       [
        "charged sphere",
        "quả cầu tích điện"
       ],
       [
        "test charge",
        "điện tích thử"
       ],
       [
        "superposition principle",
        "nguyên lí chồng chất"
       ],
       [
        "field pattern",
        "điện phổ"
       ],
       [
        "tangent",
        "tiếp tuyến"
       ],
       [
        "volt per metre",
        "vôn trên mét"
       ],
       [
        "source charge",
        "điện tích nguồn"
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
     "What is the Vietnamese for “field pattern”?",
     "“Field pattern” tiếng Việt là gì?",
     "Điện phổ."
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
   "meo": "Theo tài liệu tập huấn: kiểm tra nhanh từ vựng cuối bài – 4 cặp đầu lấy đúng bảng từ vựng của Bộ (Lesson 17), 2 cặp tiếp theo là từ thêm ở slide 4, 4 cặp còn lại từ bài học. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện trường được tạo ra bởi điện tích, là dạng vật chất tồn tại quanh điện tích và truyền tương tác giữa các điện tích.",
       "en": "The electric field is produced by charges; it is a form of matter around them that carries the interaction between charges."
      },
      {
       "vi": "Vectơ cường độ điện trường: E⃗ = F⃗/q; đơn vị V/m. Lực điện lên điện tích q: F⃗ = qE⃗.",
       "en": "The field vector: E⃗ = F⃗/q, in V/m. The force on a charge q: F⃗ = qE⃗."
      },
      {
       "vi": "Điện tích điểm Q trong chân không (không khí): E = |Q|/(4πε₀r²); E⃗ hướng ra xa Q > 0, hướng về Q < 0. Hệ điện tích: E⃗ = E⃗₁ + E⃗₂ + …",
       "en": "A point charge Q in a vacuum (air): E = |Q|/(4πε₀r²); the field points away from Q > 0 and towards Q < 0. Several charges: E⃗ = E⃗₁ + E⃗₂ + …"
      },
      {
       "vi": "Đường sức điện: tiếp tuyến tại mỗi điểm trùng hướng E⃗; nơi mau – điện trường mạnh; xuất phát ở điện tích dương, kết thúc ở điện tích âm.",
       "en": "Field lines: the tangent at each point is along E⃗; close lines mean a strong field; they start on positive and end on negative charges."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: hai quả cầu không chạm nhau vẫn đẩy nhau vì mỗi quả cầu nằm trong điện trường của quả cầu kia.",
      "en": "Back to the warm-up: the two balls repel without touching because each ball sits in the electric field of the other."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Charges make fields, and fields push or pull other charges.",
     "Cùng tổng kết. Điện tích tạo ra điện trường, điện trường đẩy hoặc kéo các điện tích khác."
    ]
   ],
   "hoiGV": [
    [
     "The distance from a point charge is doubled. What happens to E?",
     "Khoảng cách tới điện tích điểm tăng gấp đôi. E thế nào?",
     "It becomes four times smaller (giảm 4 lần)."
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
   "meo": "Theo mục “Em đã học” SGK tr.70. Phiếu ra lớp (khbd.clil.danhGia.exit): 3 câu – hoàn thành câu về chiều đường sức, khoảng cách tăng 2 lần (E giảm 4 lần), nghĩa của electric field strength và electric field lines."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Học bài; làm bài tập Sách bài tập Vật lí 11 Bài 17 và đề luyện tập Bài 17 trên trang; hoàn thành Worksheet 17.",
       "en": "Study the lesson; do the Physics 11 workbook exercises for Lesson 17, the Lesson 17 practice test on the website and Worksheet 17."
      },
      {
       "vi": "**Infographic nhóm (3.1.NC1a):** “Các điện tích tương tác với nhau như thế nào khi không chạm nhau?” – có hình đường sức một và hai điện tích, công thức E, một ứng dụng (sét, bụi mịn…).",
       "en": "**Group infographic (3.1.NC1a):** “How do charges interact without touching?” – include field-line diagrams for one and two charges, the formula for E and one application (lightning, fine dust…)."
      },
      {
       "vi": "**Mô phỏng (5.2.NC1b, 1.3.NC1a):** dùng PhET Charges and Fields lưu ảnh điện phổ của 3 trường hợp (một điện tích, hai cùng dấu, hai trái dấu), đặt tên tệp rõ ràng, lập bảng so sánh.",
       "en": "**Simulation (5.2.NC1b, 1.3.NC1a):** use PhET Charges and Fields to save pictures of 3 cases (one charge, two like, two unlike), name the files clearly and make a comparison table."
      },
      {
       "vi": "**AI (NLc, NLa):** nhờ một công cụ AI vẽ đường sức của hai điện tích trái dấu; kiểm tra hình bằng 3 quy tắc đã học, ghi lỗi (nếu có).",
       "en": "**AI (NLc, NLa):** ask an AI tool to draw the field lines of two unlike charges; check the picture with the 3 rules and write down any mistakes."
      },
      {
       "vi": "Chuẩn bị Bài 18. Điện trường đều.",
       "en": "Prepare Lesson 18. Uniform electric fields."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish Worksheet 17 and start your group infographic.",
     "Về nhà, hoàn thành Worksheet 17 và bắt đầu làm infographic nhóm."
    ],
    [
     "Next time: uniform electric fields.",
     "Buổi sau: điện trường đều."
    ]
   ],
   "hoiGV": [
    [
     "What will you put in your infographic?",
     "Infographic của nhóm em sẽ có những gì?",
     "Field-line diagrams, the formula for E, an application (hình đường sức, công thức E, một ứng dụng)."
    ]
   ],
   "lenh": [
    [
     "Post your infographic on the class Padlet before next week.",
     "Đăng infographic lên Padlet của lớp trước tuần sau."
    ]
   ],
   "tu": [
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "uniform electric field",
     "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "điện trường đều"
    ]
   ],
   "meo": "Nhiệm vụ đáp ứng năng lực số 5.2.NC1b, 1.3.NC1a, 3.1.NC1a và NLc, NLa (Phụ lục III, Bài 17). Học sinh không có máy tính ở nhà: làm infographic trên giấy A3, ảnh điện phổ lấy từ SGK."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 18. Điện trường đều.",
      "en": "See you in Lesson 18. Uniform electric fields."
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
