/* Bài giảng song ngữ – Vật lí 11 – Chương III. Điện trường – Bài 18. Điện trường đều
   NGUỒN ĐÃ ĐỐI CHIẾU
   - PowerPoint của thầy: "VL11 Bài 18. Điện trường đều.pptx" (Drive, 22 MB, đọc được chữ; công thức và hình bị mất khi đọc):
     trò chơi khởi động 7 câu ôn Bài 17 (đường sức, E của điện tích điểm, E tổng hợp bằng 0, ba điện tích cân bằng…); câu hỏi mở đầu;
     dàn ý I–III; Phiếu học tập số 1 (khái niệm, cách tạo, công thức E); kết luận I, II (E = U/d, vectơ E vuông góc hai bản, hướng từ
     bản dương sang bản âm); bài tập ví dụ tr.71 (hạt bụi); câu hỏi điện tích dương/âm di chuyển thế nào; III – Phiếu học tập số 2
     (so sánh với ném ngang), thảo luận nhóm, kết luận quỹ đạo parabol; Ứng dụng: lái tia điện tử (Hình 18.6), công nghệ ion âm
     (Hình 18.7, cách tạo ion âm, giải thích); 2 câu trắc nghiệm (150 V/m – 50 m; ba điểm M, N, P); bài toán chùm ion âm; về nhà.
   - SGK Vật lí 11 tr.70–75 (chữ OCR của tệp PDF trên Drive): câu hỏi mở đầu; I. Khái niệm; II. Hai bản phẳng (Hình 18.1 thí
     nghiệm dây treo q < 0 lệch góc không đổi; đường sức song song, cách đều, vuông góc bản; E = U/d (18.1)); Bài tập ví dụ (d = 20 cm,
     U = 1000 V, hạt bụi PM2.5 q = 16·10⁻¹⁹ C → E = 5000 V/m, F = 8·10⁻¹⁵ N); câu hỏi ống tia X (2 cm, 120 kV, Hình 18.2);
     III. Câu hỏi 1, 2 (Hình 18.3, 18.4); Bài tập ví dụ (d = 24 cm, U = 48 V, electron 200 m/s, Hình 18.5 → y = 4,395·10⁸x²);
     IV. Ứng dụng: dao động kí, ống phóng tia điện tử (Hình 18.6); công nghệ ion âm (Hình 18.7); Em có biết (điện trường Trái Đất
     100–200 V/m, hướng xuống); câu hỏi chùm ion âm OH⁻ (m = 2,833·10⁻²⁶ kg, 20–40 m/s, 50 cm, 114 V/m); Em đã học.
   - Phụ lục III Vật lí 11: 2 tiết, tuần 22, dạy tại lớp học (kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác);
     năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1b; mục tiêu AI: vận dụng mô hình AI dự báo xác định quỹ đạo hạt mang điện và kiểm thử hệ
     thống; khung 3439: NLd (kiểm thử, điều chỉnh tham số E, v₀ trong hệ thống AI giả lập để quỹ đạo khớp mô hình ném ngang),
     NLc (cải tiến, tuỳ chỉnh prompt cho chatbot AI về sự tương đồng trường trọng lực – điện trường đều).
   - Tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (Bộ GD&ĐT) – Tập 2, Lớp 11, Lesson 18 – Uniform electric fields: bảng từ vựng
     3 từ (uniform electric field, charged plate, charged particle), Summary, Worksheet 18 (worked example + 5 câu); có cả giáo án
     mẫu LESSON 18 (1 tiết) – tham khảo mục tiêu, video ống phóng tia điện tử.
   - Trang tóm tắt bai/vl11-b18-dien-truong-deu.json (tên tiếng Anh “Uniform electric fields”, thuật ngữ, ví dụ 5000 V/m, 8,8·10¹⁴ m/s²).
   - Hình: tự vẽ trong vl11-bai18/ (ban-phang, quy-dao, ong-phong, ion-am). Không dùng ảnh chụp, không video.
   ĐÃ BỎ / ĐÃ SỬA / THẦY CẦN XEM LẠI
   - Bảng từ vựng của Bộ chỉ có 3 từ; bài giảng thêm 3 từ (potential difference, deflect, parabolic path – tự soạn, ghi rõ ở slide 4)
     để đủ 6 từ như các bài khác.
   - Worksheet 18 của tài liệu tập huấn mất các giá trị viết bằng công thức (điện tích ví dụ mẫu, vận tốc đầu câu 2–5, điện tích và
     khối lượng câu 4) → phiếu tự chọn và ghi rõ: q = 2,0·10⁻⁹ C; v₀ = 3,0·10⁷; 4,0·10⁷; 4,0·10⁶ (hạt q = 3,2·10⁻¹⁹ C, m = 6,6·10⁻²⁷ kg);
     2,0·10⁷ m/s. Đã tính lại mọi đáp số.
   - PPT câu khởi động “q = −2·… C, AB = 6 cm” mất số mũ, không khớp phương án nào khi thử các số mũ → bỏ; câu “cách biểu diễn lực
     sai” chỉ có hình → bỏ. Thầy xem lại hai câu này trong PPT.
   - PPT ghi “(v/m)” → V/m; “Quỹ đạo là có dạng là” → “Quỹ đạo có dạng”; “eletron” → “electron”. PPT ghi các chất ô nhiễm “đều mang
     điện tích dương” – SGK ghi “thường nhiễm điện dương” → bài giảng theo SGK.
   - Câu hỏi 150 V/m – 50 m (PPT) dùng U = E·d (suy từ E = U/d); đáp án 7500 V.
   - Phương trình quỹ đạo các bài trong OCR bị lỗi → dựng lại: y = |q|E x²/(2m v₀²). Ví dụ SGK: a = 3,52·10¹³ m/s², y = 4,395·10⁸x² (m);
     chùm ion âm: a = 6,44·10⁸ m/s², y = 8,05·10⁵x² (v₀ = 20 m/s) đến 2,01·10⁵x² (v₀ = 40 m/s), Oy hướng lên.
   - Số liệu “AI dự đoán” ở slide 18 do bài giảng đặt ra (một hàng sai có chủ ý).
   QUY ƯỚC DỮ LIỆU (như vl12-bai09.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý]; lenh = câu lệnh lớp học;
   tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch. Tiếng Việt dấu phẩy thập phân,
   tiếng Anh dấu chấm.
   Soạn 14/12/2026 theo PPT của thầy + SGK + Phụ lục III + tài liệu tập huấn Tập 2; mọi đáp số đã tính lại (5000 V/m; 8·10⁻¹⁵ N;
   6·10⁶ V/m; 9,6·10⁻¹³ N; 8,8·10¹⁴ m/s²; 200 V/m; 3,52·10¹³ m/s²; 4,395·10⁸x²; 6,44·10⁸ m/s²; 8,05·10⁵x²; 2,01·10⁵x²; 7500 V;
   0,55 mm; 1,10 mm; 0,137 mm; 4000 V/m; Worksheet: 3,0·10⁴ V/m, 6,0·10⁻⁵ N; 5,0·10⁴ V/m, 0,10 N; 0,94 cm; 0,55 cm; 0,49 cm; 6,3 cm).
   Thí nghiệm: PhET Charges and Fields (slide 12), kiểm tra 14/12/2026 bằng trình duyệt. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 9 hoạt động HĐ1. (8'), HĐ2.1. (15'), HĐ2.2. (22'), HĐ2.3. (20'), HĐ3.1. (25'), HĐ2.4. (30'), HĐ3.2. (15'), HĐ2.5. (20'), HĐ4. (25'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai18",
 "tomTat": "../#/bai/bai-18-dien-truong-deu",
 "tieuDe": {
  "vi": "Bài 18. Điện trường đều",
  "en": "Lesson 18. Uniform electric fields"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 22 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation."
    },
    {
     "vi": "Phiếu học tập số 1, số 2 (theo PowerPoint của thầy); phiếu từ vựng và Worksheet 18; bảng phụ cho các nhóm.",
     "en": "Worksheets 1 and 2 (from the teacher's slides); the vocabulary list and Worksheet 18; mini-boards for the groups."
    },
    {
     "vi": "Nếu có: hai tấm kim loại phẳng, nguồn điện một chiều, quả cầu nhẹ tích điện treo bằng dây (biểu diễn Hình 18.1); ảnh hoặc mô hình ống phóng tia điện tử.",
     "en": "If available: two flat metal plates, a DC supply, a light charged ball on a thread (to show Figure 18.1); a picture or model of a cathode-ray tube."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 11, vở ghi, máy tính cầm tay, thước kẻ.",
     "en": "Physics 11 textbook, notebook, calculator, ruler."
    },
    {
     "vi": "Ôn Bài 17 (cường độ điện trường, đường sức) và chuyển động ném ngang (Vật lí 10); đọc trước SGK tr.70–75.",
     "en": "Review Lesson 17 (electric field strength, field lines) and horizontal projectile motion (Physics 10); read pages 70–75."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính (nếu có) để tìm kiếm ứng dụng, dùng máy tính cầm tay trực tuyến hoặc chatbot AI.",
     "en": "One phone or computer per group (if possible) to search for applications and to use an online calculator or an AI chatbot."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 18 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The field lines are straight, parallel and equally spaced” và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm giải thích bằng tiếng Anh nguyên tắc lái tia điện tử hoặc công nghệ ion âm (2 phút). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en (tài liệu tập huấn có giáo án mẫu LESSON 18).",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 18 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The field lines are straight, parallel and equally spaced” and a few English questions. Stronger classes: Level 3 – groups explain in English how a cathode-ray tube steers the beam or how negative-ion air purifiers work (2 minutes). Advanced classes: Level 4 – teach the whole lesson in English, following the English column (the training materials include a sample LESSON 18 plan)."
   },
   "nguonTu": "3 từ khoá đầu lấy đúng bảng từ vựng Lesson 18 – Uniform electric fields, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); bảng của Bộ chỉ có 3 từ nên bài giảng thêm 3 từ (potential difference, deflect, parabolic path) theo cùng mẫu, câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "uniform electric field",
     "am": "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "nghia": "điện trường đều",
     "cau": "The electric field between two parallel charged plates is a uniform electric field."
    },
    {
     "tu": "charged plate",
     "am": "/tʃɑːdʒd pleɪt/",
     "nghia": "tấm (bản) tích điện",
     "cau": "Electric field lines go from the positively charged plate to the negatively charged plate."
    },
    {
     "tu": "charged particle",
     "am": "/tʃɑːdʒd ˈpɑːtɪkl/",
     "nghia": "hạt mang điện",
     "cau": "A charged particle accelerates when it moves through an electric field."
    },
    {
     "tu": "potential difference",
     "am": "/pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế",
     "cau": "The field strength between the plates equals the potential difference divided by the separation."
    },
    {
     "tu": "deflect",
     "am": "/dɪˈflekt/",
     "nghia": "làm lệch (hướng)",
     "cau": "The plates deflect the electron beam towards the positive plate."
    },
    {
     "tu": "parabolic path",
     "am": "/ˌpærəˈbɒlɪk pɑːθ/",
     "nghia": "quỹ đạo parabol",
     "cau": "An electron entering the field at right angles to the field lines follows a parabolic path."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả đặc điểm điện trường đều",
       "en": "Describing a uniform field"
      },
      "mau": [
       "A uniform electric field has the same strength and direction at every point.",
       "Its field lines are straight, parallel and equally spaced."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc công thức, nêu tên đại lượng và đơn vị",
       "en": "Reading a formula with names and units"
      },
      "mau": [
       "E equals U over d.",
       "U is the potential difference in volts, d is the separation of the plates in metres."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh, tìm điểm tương tự",
       "en": "Comparing and finding similarities"
      },
      "mau": [
       "The electric force plays the same role as the weight in horizontal projectile motion.",
       "Both motions are similar because the force is constant and perpendicular to the initial velocity."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên tắc hoạt động",
       "en": "Explaining how a device works"
      },
      "mau": [
       "When a voltage is applied to the plates, the beam is deflected towards the positive plate.",
       "By changing the voltage, we can control where the spot appears on the screen."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi mô tả đường sức giữa hai bản, đọc E = U/d, so sánh với ném ngang, trình bày bài tập ví dụ, giải thích ống phóng tia điện tử và máy lọc ion âm, kiểm thử “hệ thống AI”, chơi hộp quà, đúng/sai, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they describe the field lines between the plates, read E = U/d, compare the motion with horizontal projectile motion, present the worked examples, explain the cathode-ray tube and the negative-ion purifier, test the “AI system”, play the mystery boxes, true or false and matching games, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Khái niệm điện trường đều; điện trường giữa hai bản phẳng song song nhiễm điện trái dấu, E = U/d; lực F = qE; chuyển động của điện tích bay vào vuông góc đường sức: quỹ đạo parabol, tương tự ném ngang; ống phóng tia điện tử, ống tia X, công nghệ ion âm.",
     "en": "The uniform electric field; the field between two parallel, oppositely charged plates, E = U/d; the force F = qE; a charge entering at right angles to the field lines: a parabolic path, like horizontal projectile motion; the cathode-ray tube, the X-ray tube, negative-ion technology."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, đọc công thức, so sánh và giải thích trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to describe, read formulae, compare and explain in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ thí nghiệm dây treo lệch góc không đổi suy ra điện trường đều; suy luận tương tự (trường trọng lực ↔ điện trường đều); phân tích chuyển động thành hai thành phần; dự đoán quỹ đạo; kiểm thử và điều chỉnh tham số của một mô hình AI.",
     "en": "From the constant angle of a hanging charge to the idea of a uniform field; reasoning by analogy (gravitational field ↔ uniform electric field); splitting a motion into two components; predicting the path; testing and tuning the parameters of an AI model."
    },
    "culture": {
     "vi": "Chụp X quang, chụp CT trong bệnh viện; ti vi, máy hiện sóng (dao động kí) dùng ống phóng tia điện tử; máy lọc không khí, máy hút ẩm có công nghệ ion âm; bụi mịn PM2.5 và sức khoẻ.",
     "en": "X-ray and CT scans in hospitals; old TVs and oscilloscopes with cathode-ray tubes; air purifiers and dehumidifiers with negative-ion technology; PM2.5 fine dust and health."
    }
   },
   "phieu": {
    "tomTat": [
     "A uniform electric field has the same electric field strength at every point. Its electric field lines are straight, parallel and equally spaced.",
     "The electric field between two parallel, oppositely charged plates is uniform. Its strength is E = U/d, where U is the potential difference (V) and d is the separation of the plates (m). E points from the positive plate to the negative plate.",
     "When a charged particle enters a uniform field with its initial velocity perpendicular to the field lines: the velocity component parallel to the field changes because of the electric force; the component perpendicular to the field stays constant; the particle follows a parabolic path."
    ],
    "viDu": {
     "de": "Two parallel metal plates are separated by 3.0 cm and connected to a potential difference of 900 V. Calculate the electric force acting on a particle carrying a charge of 2.0 × 10⁻⁹ C placed between the plates.",
     "buoc": [
      "Step 1 – Identify the known values: d = 3.0 cm = 0.030 m, U = 900 V, q = 2.0 × 10⁻⁹ C.",
      "Step 2 – Calculate the field strength: E = U/d = 900/0.030 = 3.0 × 10⁴ V/m.",
      "Step 3 – Calculate the force: F = qE = 2.0 × 10⁻⁹ × 3.0 × 10⁴ = 6.0 × 10⁻⁵ N, perpendicular to the plates."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The potential difference between two parallel plates is kept constant and the separation of the plates is doubled. The electric field strength between the plates",
      "chon": [
       "is doubled.",
       "is halved.",
       "stays the same.",
       "becomes four times smaller."
      ],
      "dung": 1,
      "dap": "B. E = U/d, so doubling d halves E."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "uniform electric field",
        "điện trường đều"
       ],
       [
        "charged plate",
        "tấm tích điện"
       ],
       [
        "charged particle",
        "hạt mang điện"
       ],
       [
        "parabolic path",
        "quỹ đạo parabol"
       ]
      ],
      "dap": "1 – điện trường đều; 2 – tấm tích điện; 3 – hạt mang điện; 4 – quỹ đạo parabol."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The field lines of a uniform field are straight, ______ and equally ______. Between two charged plates they go from the ______ plate to the ______ plate.",
      "dap": "parallel; spaced; positive; negative."
     },
     {
      "loai": "dungSai",
      "de": "An electron enters a uniform electric field between two horizontal plates with its velocity parallel to the plates.",
      "y": [
       {
        "en": "The electric force on the electron is opposite to the field.",
        "dung": true
       },
       {
        "en": "The horizontal component of its velocity increases.",
        "dung": false
       },
       {
        "en": "Its path inside the plates is part of a parabola.",
        "dung": true
       },
       {
        "en": "It is deflected towards the negative plate.",
        "dung": false
       }
      ],
      "dap": "a True: q < 0, so F is opposite to E. b False: there is no horizontal force, so the horizontal component stays constant. c True: a constant force at right angles to the initial velocity gives a parabola. d False: it is attracted towards the positive plate."
     },
     {
      "loai": "tinh",
      "de": "A particle of charge +2 μC is placed between two parallel plates, 10 cm apart and with a potential difference of 5 kV between them. Calculate: a) the electric field strength between the plates; b) the force exerted on the charge.",
      "dap": "a) E = 5000/0.10 = 5.0 × 10⁴ V/m. b) F = qE = 2 × 10⁻⁶ × 5.0 × 10⁴ = 0.10 N."
     },
     {
      "loai": "tinh",
      "de": "An electron enters horizontally midway between two parallel plates that are 4.0 cm apart. The potential difference between the plates is 600 V. The plates are 8.0 cm long, and the electron enters with a horizontal speed of 3.0 × 10⁷ m/s. For an electron, e = 1.6 × 10⁻¹⁹ C and m = 9.1 × 10⁻³¹ kg. Determine the vertical displacement of the electron as it leaves the field.",
      "dap": "E = 600/0.040 = 1.5 × 10⁴ V/m; a = eE/m = 2.64 × 10¹⁵ m/s²; t = 0.080/(3.0 × 10⁷) = 2.67 × 10⁻⁹ s; y = at²/2 ≈ 9.4 × 10⁻³ m = 0.94 cm (less than 2.0 cm, so it leaves the plates)."
     },
     {
      "loai": "tinh",
      "de": "An electron enters horizontally midway between two parallel plates that are 5.0 cm apart. The potential difference is 500 V, the plates are 10 cm long and the electron's horizontal speed is 4.0 × 10⁷ m/s. Calculate: a) the field strength; b) the time taken to travel through the field; c) the vertical displacement before it leaves the plates.",
      "dap": "a) E = 500/0.050 = 1.0 × 10⁴ V/m. b) t = 0.10/(4.0 × 10⁷) = 2.5 × 10⁻⁹ s. c) a = eE/m = 1.76 × 10¹⁵ m/s²; y = at²/2 ≈ 5.5 × 10⁻³ m = 0.55 cm."
     },
     {
      "loai": "tinh",
      "de": "A positively charged particle of charge 3.2 × 10⁻¹⁹ C and mass 6.6 × 10⁻²⁷ kg enters horizontally between two parallel plates 4.0 cm apart. The potential difference is 800 V, the particle's speed is 4.0 × 10⁶ m/s and the plates are 0.40 m long. Determine: a) the field strength; b) the vertical acceleration; c) the vertical displacement as it leaves the plates; d) the direction of deflection.",
      "dap": "a) E = 800/0.040 = 2.0 × 10⁴ V/m. b) a = qE/m = 9.7 × 10¹¹ m/s². c) t = 0.40/(4.0 × 10⁶) = 1.0 × 10⁻⁷ s; y = at²/2 ≈ 4.85 × 10⁻³ m ≈ 0.49 cm. d) Towards the negative plate (in the direction of E)."
     },
     {
      "loai": "tinh",
      "de": "A beam of electrons enters horizontally midway between two parallel plates 2.5 cm apart and 12 cm long, connected to a potential difference of 500 V. Each electron enters with a speed of 2.0 × 10⁷ m/s. Do the electrons strike one of the plates before leaving the field? Support your answer with calculations.",
      "dap": "E = 500/0.025 = 2.0 × 10⁴ V/m; a = eE/m = 3.5 × 10¹⁵ m/s²; t = 0.12/(2.0 × 10⁷) = 6.0 × 10⁻⁹ s; y = at²/2 ≈ 6.3 × 10⁻² m = 6.3 cm. This is much more than 1.25 cm (half the gap), so the electrons hit the positive plate."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why the motion of a charge entering a uniform field at right angles to the field lines is similar to the motion of a ball thrown horizontally.",
      "dap": "In both cases the force is constant (qE or mg) and perpendicular to the initial velocity. Along the initial velocity there is no force, so the motion is uniform; along the force the motion is uniformly accelerated from rest. Together they give a parabolic path."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 18, Lesson 18 – Uniform electric fields, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ ví dụ mẫu và 5 câu hỏi của tài liệu; tài liệu mất các giá trị viết bằng công thức nên bài giảng tự chọn q = 2,0·10⁻⁹ C và các vận tốc đầu, điện tích, khối lượng (đã tính lại: 3,0·10⁴ V/m, 6,0·10⁻⁵ N; 5,0·10⁴ V/m, 0,10 N; 0,94 cm; 0,55 cm; 0,49 cm; 6,3 cm – chạm bản); thêm câu chọn, nối cột, điền khuyết, đúng/sai, giải thích."
   },
   "docCongThuc": [
    [
     "E = U/d",
     "E equals U over d",
     "The field strength between two parallel, oppositely charged plates."
    ],
    [
     "F = qE",
     "F equals q times E",
     "The force on a charge q in a field of strength E."
    ],
    [
     "a = |q|E/m",
     "a equals the modulus of q times E, over m",
     "The acceleration of a charged particle in a uniform field."
    ],
    [
     "x = v₀t",
     "x equals v nought times t",
     "Uniform motion along the initial velocity."
    ],
    [
     "y = |q|E x²/(2m v₀²)",
     "y equals q E x squared over two m v nought squared",
     "The equation of the parabolic path."
    ],
    [
     "1 V/m = 1 N/C",
     "one volt per metre equals one newton per coulomb",
     "Two equivalent units of electric field strength."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được khái niệm điện trường đều, đặc điểm đường sức; cách tạo điện trường đều bằng hai bản phẳng song song nhiễm điện trái dấu.",
      "en": "States what a uniform field is, describes its field lines and how to make one with two parallel, oppositely charged plates."
     },
     {
      "vi": "Dùng E = U/d tính cường độ điện trường; xác định phương, chiều, độ lớn lực điện F = qE.",
      "en": "Uses E = U/d to calculate the field strength; finds the direction and size of the force F = qE."
     },
     {
      "vi": "Mô tả và tính được chuyển động của điện tích bay vào vuông góc đường sức (quỹ đạo parabol); giải thích ống phóng tia điện tử, công nghệ ion âm.",
      "en": "Describes and calculates the motion of a charge entering at right angles to the field lines (parabolic path); explains the cathode-ray tube and negative-ion technology."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: uniform electric field, charged plate, charged particle, potential difference, deflect, parabolic path.",
      "en": "Uses the key words correctly: uniform electric field, charged plate, charged particle, potential difference, deflect, parabolic path."
     },
     {
      "vi": "Đọc được “E equals U over d”; nói câu so sánh “… is similar to … because …”.",
      "en": "Reads “E equals U over d” aloud; uses comparison sentences such as “… is similar to … because …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “The field lines of a uniform field are …”.",
      "en": "Complete: “The field lines of a uniform field are …”."
     },
     {
      "vi": "Hai bản phẳng cách nhau 5 mm, U = 50 V. Tính E. (Đáp số: 10⁴ V/m)",
      "en": "Two plates are 5 mm apart with U = 50 V. Calculate E. (Answer: 10⁴ V/m)"
     },
     {
      "vi": "Electron bay vào điện trường đều vuông góc với đường sức thì lệch về bản nào, quỹ đạo dạng gì?",
      "en": "An electron enters a uniform field at right angles to the field lines. Towards which plate is it deflected, and what is the shape of its path?"
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Có vùng nào mà cường độ điện trường như nhau tại mọi điểm? (8 phút)",
     "en": "Activity 1. Warm-up: is there a region where the field strength is the same everywhere? (8 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Trả lời nhanh bằng thẻ A, B, C, D; nêu vấn đề",
     "en": "Quick answers with A–B–C–D cards; problem posing"
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; làm quen từ vựng; ôn cường độ điện trường, đường sức; nêu vấn đề: có vùng điện trường mà E như nhau ở mọi điểm không?",
     "en": "Know the objectives, digital skills and AI goals; meet the key words; review field strength and field lines; raise the question: is there a region where E is the same everywhere?"
    },
    "noiDung": {
     "vi": "Mục tiêu; năng lực số 1.1.NC1b, 5.2.NC1b, 3.1.NC1b, AI NLd, NLc; bảng từ vựng Lesson 18; hộp quà 5 ô (trò chơi khởi động trong PPT của thầy); câu hỏi mở đầu SGK tr.70.",
     "en": "Objectives; digital skills and AI goals; the Lesson 18 vocabulary list; 5 mystery boxes (the warm-up game in the teacher's slides); the opening question on p.70."
    },
    "sanPham": {
     "vi": "Đáp án hộp quà; dự đoán của học sinh về vùng điện trường có E không đổi.",
     "en": "Answers to the boxes; Ss' predictions about a region with constant E."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, GV đọc mẫu (slide 4); tổ chức hộp quà 4 đội (slide 5); nêu câu hỏi mở đầu (slide 6).",
      "en": "T introduces the lesson, objectives and digital/AI goals (slides 1–3); T hands out the vocabulary list and models the words (slide 4); T runs the mystery boxes with 4 teams (slide 5); T asks the opening question (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we study uniform electric fields.",
        "Chào cả lớp. Hôm nay ta học điện trường đều."
       ],
       [
        "Let's warm up with the mystery boxes.",
        "Khởi động bằng trò hộp quà nhé."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc bảng từ, nhắc lại theo GV; các đội chọn hộp, trả lời; cá nhân suy nghĩ câu hỏi mở đầu.",
      "en": "Ss read the list and repeat after T; teams choose boxes and answer; Ss think about the opening question.",
      "noi": [
       [
        "Listen and repeat: uniform electric field, charged plate, charged particle.",
        "Nghe và nhắc lại: uniform electric field, charged plate, charged particle."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện đội trả lời; vài học sinh nêu dự đoán.",
      "en": "Team speakers answer; some Ss give their predictions.",
      "noi": [
       [
        "Do you think E can be the same at every point?",
        "Em có nghĩ E có thể như nhau ở mọi điểm không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: quanh một điện tích điểm E thay đổi theo khoảng cách; dẫn vào khái niệm điện trường đều.",
      "en": "T concludes: around a point charge E changes with distance; T leads into the idea of a uniform field.",
      "noi": [
       [
        "Around a point charge, E changes. Today we meet a field that does not change.",
        "Quanh điện tích điểm, E thay đổi. Hôm nay ta gặp một điện trường không đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu khái niệm điện trường đều (15 phút)",
     "en": "Activity 2.1. Uniform electric fields (15 min)"
    },
    "slide": [
     7,
     8
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Quan sát trực quan, trao đổi cặp",
     "en": "Visual observation, pair discussion"
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm điện trường đều; mô tả cách tạo điện trường đều và đặc điểm đường sức; viết được E = U/d, nêu tên, đơn vị các đại lượng.",
     "en": "State what a uniform field is; describe how to make one and its field lines; write E = U/d with the names and units of the quantities."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 1 (PPT); khái niệm; Hình 18.1 (dây treo q < 0 lệch góc không đổi); đường sức song song, cách đều, vuông góc bản; E = U/d (18.1); câu hỏi nhanh 2 cm – 100 V.",
     "en": "Worksheet 1 (teacher's slides); the definition; Figure 18.1 (a hanging charge q < 0 at a constant angle); parallel, equally spaced field lines perpendicular to the plates; E = U/d (18.1); a quick question: 2 cm, 100 V."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 1 đã hoàn thành; định nghĩa, công thức trong vở; đáp án E = 5000 V/m.",
     "en": "The completed Worksheet 1; the definition and formula in notebooks; the answer E = 5000 V/m."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4, phát Phiếu học tập số 1 (3 câu), yêu cầu đọc SGK mục I, II (slide 7); chiếu Hình 18.1 (slide 8); giới thiệu công thức (slide 9).",
      "en": "T makes groups of 4, hands out Worksheet 1 (3 questions) and asks Ss to read sections I and II (slide 7); T shows Figure 18.1 (slide 8) and the formula (slide 9).",
      "noi": [
       [
        "Read sections one and two, then answer the three questions on Worksheet 1.",
        "Đọc mục I, II rồi trả lời ba câu trong Phiếu học tập số 1."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc SGK, thảo luận, ghi câu trả lời lên bảng phụ; quan sát Hình 18.1 giải thích vì sao góc lệch như nhau.",
      "en": "Groups read, discuss and write their answers on mini-boards; they look at Figure 18.1 and explain why the angle is the same everywhere.",
      "noi": [
       [
        "Why is the angle the same at every position?",
        "Vì sao góc lệch như nhau ở mọi vị trí?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2 nhóm trình bày; nhóm khác bổ sung; học sinh đọc to công thức bằng tiếng Anh.",
      "en": "Two group speakers present; other groups add ideas; Ss read the formula aloud in English.",
      "noi": [
       [
        "Group three, what are the field lines like?",
        "Nhóm ba, các đường sức có đặc điểm gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt khái niệm, đặc điểm đường sức, E = U/d, vectơ E vuông góc bản, hướng từ bản dương sang bản âm; 1 V/m = 1 N/C.",
      "en": "T concludes: the definition, the field lines, E = U/d, E perpendicular to the plates, from positive to negative; 1 V/m = 1 N/C.",
      "noi": [
       [
        "E equals U over d. Remember to change centimetres into metres.",
        "E bằng U chia d. Nhớ đổi xentimét ra mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tìm hiểu cường độ điện trường giữa hai bản phẳng (22 phút)",
     "en": "Activity 2.2. Field strength between parallel plates (22 min)"
    },
    "slide": [
     9,
     9
    ],
    "tiet": 1,
    "phut": 22,
    "phuongPhap": {
     "vi": "Tìm quy luật từ bảng số liệu; nhóm 4 HS",
     "en": "Finding patterns in a data table; groups of 4"
    },
    "mucTieu": {
     "vi": "Nêu được khái niệm điện trường đều; mô tả cách tạo điện trường đều và đặc điểm đường sức; viết được E = U/d, nêu tên, đơn vị các đại lượng.",
     "en": "State what a uniform field is; describe how to make one and its field lines; write E = U/d with the names and units of the quantities."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 1 (PPT); khái niệm; Hình 18.1 (dây treo q < 0 lệch góc không đổi); đường sức song song, cách đều, vuông góc bản; E = U/d (18.1); câu hỏi nhanh 2 cm – 100 V.",
     "en": "Worksheet 1 (teacher's slides); the definition; Figure 18.1 (a hanging charge q < 0 at a constant angle); parallel, equally spaced field lines perpendicular to the plates; E = U/d (18.1); a quick question: 2 cm, 100 V."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 1 đã hoàn thành; định nghĩa, công thức trong vở; đáp án E = 5000 V/m.",
     "en": "The completed Worksheet 1; the definition and formula in notebooks; the answer E = 5000 V/m."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia nhóm 4, phát Phiếu học tập số 1 (3 câu), yêu cầu đọc SGK mục I, II (slide 7); chiếu Hình 18.1 (slide 8); giới thiệu công thức (slide 9).",
      "en": "T makes groups of 4, hands out Worksheet 1 (3 questions) and asks Ss to read sections I and II (slide 7); T shows Figure 18.1 (slide 8) and the formula (slide 9).",
      "noi": [
       [
        "Read sections one and two, then answer the three questions on Worksheet 1.",
        "Đọc mục I, II rồi trả lời ba câu trong Phiếu học tập số 1."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đọc SGK, thảo luận, ghi câu trả lời lên bảng phụ; quan sát Hình 18.1 giải thích vì sao góc lệch như nhau.",
      "en": "Groups read, discuss and write their answers on mini-boards; they look at Figure 18.1 and explain why the angle is the same everywhere.",
      "noi": [
       [
        "Why is the angle the same at every position?",
        "Vì sao góc lệch như nhau ở mọi vị trí?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2 nhóm trình bày; nhóm khác bổ sung; học sinh đọc to công thức bằng tiếng Anh.",
      "en": "Two group speakers present; other groups add ideas; Ss read the formula aloud in English.",
      "noi": [
       [
        "Group three, what are the field lines like?",
        "Nhóm ba, các đường sức có đặc điểm gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt khái niệm, đặc điểm đường sức, E = U/d, vectơ E vuông góc bản, hướng từ bản dương sang bản âm; 1 V/m = 1 N/C.",
      "en": "T concludes: the definition, the field lines, E = U/d, E perpendicular to the plates, from positive to negative; 1 V/m = 1 N/C.",
      "noi": [
       [
        "E equals U over d. Remember to change centimetres into metres.",
        "E bằng U chia d. Nhớ đổi xentimét ra mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Tìm hiểu lực điện trong điện trường đều (20 phút)",
     "en": "Activity 2.3. The electric force in a uniform field (20 min)"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "phut": 20,
    "phuongPhap": {
     "vi": "GV làm mẫu – cả lớp cùng làm – HS tự làm",
     "en": "Teacher models – whole class together – students alone"
    },
    "mucTieu": {
     "vi": "Vận dụng E = U/d và F = qE xác định phương, chiều, độ lớn lực điện; nhận biết điện tích dương chịu lực cùng chiều E, điện tích âm ngược chiều E.",
     "en": "Use E = U/d and F = qE to find the direction and size of the force; know that a positive charge is pushed along E and a negative charge against E."
    },
    "noiDung": {
     "vi": "Bài tập ví dụ SGK tr.71 (d = 20 cm, U = 1000 V, q = 16·10⁻¹⁹ C → 8·10⁻¹⁵ N); câu hỏi ống tia X (2 cm, 120 kV → 9,6·10⁻¹³ N); câu hỏi của PPT về hướng chuyển động của điện tích dương, âm.",
     "en": "The worked example on p.71 (d = 20 cm, U = 1000 V, q = 16 × 10⁻¹⁹ C → 8 × 10⁻¹⁵ N); the X-ray tube question (2 cm, 120 kV → 9.6 × 10⁻¹³ N); the teacher's question on how positive and negative charges move."
    },
    "sanPham": {
     "vi": "Lời giải trên bảng con; hình vẽ vectơ lực.",
     "en": "Solutions on mini-boards; force-vector drawings."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu đề bài ví dụ (slide 10), câu hỏi ống tia X (slide 11), giao làm cá nhân rồi kiểm tra cặp.",
      "en": "T shows the worked example (slide 10) and the X-ray question (slide 11); Ss work alone, then check in pairs.",
      "noi": [
       [
        "Solve it on your mini-board in three steps.",
        "Giải trên bảng con theo ba bước."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đổi đơn vị, tính E, F, vẽ vectơ lực.",
      "en": "Ss convert units, calculate E and F and draw the force vector.",
      "noi": [
       [
        "Which way does the force on an electron point?",
        "Lực tác dụng lên electron hướng thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ bảng; 1 em trình bày bằng tiếng Anh.",
      "en": "Ss hold up their boards; one student presents in English.",
      "noi": [
       [
        "Please explain your answer step by step.",
        "Em giải thích từng bước nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: q > 0 lực cùng chiều E (về bản âm); q < 0 lực ngược chiều E (về bản dương); nhắc đổi kV → V, cm → m.",
      "en": "T concludes: q > 0 – force along E (towards the negative plate); q < 0 – force against E (towards the positive plate); remember kV → V, cm → m.",
      "noi": [
       [
        "Positive charges go with the field, negative charges go against it.",
        "Điện tích dương đi theo chiều điện trường, điện tích âm đi ngược chiều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.1. Luyện tập cơ bản (25 phút)",
     "en": "Activity 3.1. Basic practice (25 min)"
    },
    "slide": [
     12,
     12
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "GV làm mẫu – cả lớp cùng làm – HS tự làm",
     "en": "Teacher models – whole class together – students alone"
    },
    "mucTieu": {
     "vi": "Dùng mô phỏng tạo và kiểm tra điện trường gần đều; đo E ở nhiều điểm; tìm kiếm thông tin ứng dụng (1.1.NC1b).",
     "en": "Use a simulation to make and test a nearly uniform field; measure E at several points; search for applications (1.1.NC1b)."
    },
    "noiDung": {
     "vi": "PhET Charges and Fields: hai hàng điện tích trái dấu song song; cảm biến đo E ở nhiều điểm; nhận xét vùng giữa và vùng mép.",
     "en": "PhET Charges and Fields: two parallel rows of opposite charges; sensors measure E at several points; compare the middle and the edges."
    },
    "sanPham": {
     "vi": "Bảng số đo E ở 3–4 điểm; kết luận “ở giữa gần như đều, ở mép không đều”.",
     "en": "A table of E at 3–4 points; the conclusion “nearly uniform in the middle, not at the edges”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV mở mô phỏng (hoặc biểu diễn), hướng dẫn 4 bước, giao cặp đọc số đo.",
      "en": "T opens the simulation (or demonstrates it), explains the 4 steps and asks pairs to read the values.",
      "noi": [
       [
        "Put a row of positive charges at the top and a row of negative charges at the bottom.",
        "Đặt một hàng điện tích dương ở trên và một hàng điện tích âm ở dưới."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đặt điện tích, kéo cảm biến, ghi E.",
      "en": "Ss place the charges, drag the sensor and record E.",
      "noi": [
       [
        "Move the sensor and read the field strength.",
        "Di chuyển cảm biến và đọc cường độ điện trường."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp báo cáo số đo; lớp so sánh.",
      "en": "Pairs report their values; the class compares them.",
      "noi": [
       [
        "Is E the same in the middle? What about near the edges?",
        "Ở giữa E có như nhau không? Còn gần mép thì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: điện trường giữa hai bản là đều (trừ vùng sát mép); bản càng rộng so với khoảng cách thì vùng đều càng lớn.",
      "en": "T concludes: the field between the plates is uniform (except near the edges); the wider the plates compared with the gap, the larger the uniform region.",
      "noi": [
       [
        "Wide plates, small gap – a uniform field.",
        "Bản rộng, khoảng cách nhỏ – điện trường đều."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Tìm hiểu chuyển động của điện tích bay vuông góc với đường sức (30 phút)",
     "en": "Activity 2.4. Motion of a charge entering perpendicular to the field lines (30 min)"
    },
    "slide": [
     13,
     14
    ],
    "tiet": 3,
    "phut": 30,
    "phuongPhap": {
     "vi": "Dự đoán – so sánh tương tự với ném ngang – kết luận",
     "en": "Predict – compare with horizontal projection – conclude"
    },
    "mucTieu": {
     "vi": "So sánh chuyển động của điện tích bay vào vuông góc đường sức với ném ngang; mô tả tác dụng lên vận tốc; viết phương trình quỹ đạo parabol.",
     "en": "Compare a charge entering at right angles to the field lines with horizontal projectile motion; describe the effect on the velocity; write the equation of the parabolic path."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 2 (PPT), câu hỏi 1, 2 SGK tr.72–73 (Hình 18.3, 18.4); hai thành phần chuyển động; y = |q|E x²/(2m v₀²); bài tập ví dụ SGK (d = 24 cm, U = 48 V, v₀ = 200 m/s → y = 4,395·10⁸x²).",
     "en": "Worksheet 2 (teacher's slides), questions 1 and 2 on pp.72–73 (Figures 18.3, 18.4); the two components of the motion; y = |q|E x²/(2m v₀²); the worked example (d = 24 cm, U = 48 V, v₀ = 200 m/s → y = 4.395 × 10⁸x²)."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 2; bảng so sánh ném ngang – điện tích trong điện trường; phương trình quỹ đạo của ví dụ.",
     "en": "Worksheet 2; a comparison table (projectile – charge in a field); the path equation of the example."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát Phiếu học tập số 2, giao nhóm so sánh (slide 13), thảo luận câu 2 (slide 14), giải bài tập ví dụ (slide 15).",
      "en": "T hands out Worksheet 2, asks groups to compare (slide 13), discuss question 2 (slide 14) and solve the worked example (slide 15).",
      "noi": [
       [
        "Compare the electric force with the weight of a thrown ball.",
        "So sánh lực điện với trọng lực của vật bị ném."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm ôn đặc điểm ném ngang, lập bảng tương tự (F ↔ P, E ↔ g, q ↔ m), dự đoán quỹ đạo, giải ví dụ.",
      "en": "Groups review horizontal projectile motion, make an analogy table (F ↔ P, E ↔ g, q ↔ m), predict the path and solve the example.",
      "noi": [
       [
        "Which component of the velocity changes?",
        "Thành phần vận tốc nào thay đổi?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày bảng so sánh; 1 học sinh lên bảng giải ví dụ.",
      "en": "Group speakers present the table; one student solves the example on the board.",
      "noi": [
       [
        "Is the motion similar? Why?",
        "Hai chuyển động có tương tự không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: theo phương vuông góc đường sức – thẳng đều; theo phương đường sức – nhanh dần đều với a = |q|E/m; quỹ đạo là nhánh parabol, bề lõm hướng về bản trái dấu với điện tích.",
      "en": "T concludes: perpendicular to the field lines – uniform motion; along the field lines – uniform acceleration a = |q|E/m; the path is a parabola that curves towards the plate with the opposite sign.",
      "noi": [
       [
        "Constant force, right angle – a parabola.",
        "Lực không đổi, vuông góc – quỹ đạo parabol."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3.2. Luyện tập: dự đoán quỹ đạo (15 phút)",
     "en": "Activity 3.2. Practice: predicting the path (15 min)"
    },
    "slide": [
     15,
     15
    ],
    "tiet": 3,
    "phut": 15,
    "phuongPhap": {
     "vi": "Dự đoán – so sánh tương tự với ném ngang – kết luận",
     "en": "Predict – compare with horizontal projection – conclude"
    },
    "mucTieu": {
     "vi": "So sánh chuyển động của điện tích bay vào vuông góc đường sức với ném ngang; mô tả tác dụng lên vận tốc; viết phương trình quỹ đạo parabol.",
     "en": "Compare a charge entering at right angles to the field lines with horizontal projectile motion; describe the effect on the velocity; write the equation of the parabolic path."
    },
    "noiDung": {
     "vi": "Phiếu học tập số 2 (PPT), câu hỏi 1, 2 SGK tr.72–73 (Hình 18.3, 18.4); hai thành phần chuyển động; y = |q|E x²/(2m v₀²); bài tập ví dụ SGK (d = 24 cm, U = 48 V, v₀ = 200 m/s → y = 4,395·10⁸x²).",
     "en": "Worksheet 2 (teacher's slides), questions 1 and 2 on pp.72–73 (Figures 18.3, 18.4); the two components of the motion; y = |q|E x²/(2m v₀²); the worked example (d = 24 cm, U = 48 V, v₀ = 200 m/s → y = 4.395 × 10⁸x²)."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 2; bảng so sánh ném ngang – điện tích trong điện trường; phương trình quỹ đạo của ví dụ.",
     "en": "Worksheet 2; a comparison table (projectile – charge in a field); the path equation of the example."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát Phiếu học tập số 2, giao nhóm so sánh (slide 13), thảo luận câu 2 (slide 14), giải bài tập ví dụ (slide 15).",
      "en": "T hands out Worksheet 2, asks groups to compare (slide 13), discuss question 2 (slide 14) and solve the worked example (slide 15).",
      "noi": [
       [
        "Compare the electric force with the weight of a thrown ball.",
        "So sánh lực điện với trọng lực của vật bị ném."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm ôn đặc điểm ném ngang, lập bảng tương tự (F ↔ P, E ↔ g, q ↔ m), dự đoán quỹ đạo, giải ví dụ.",
      "en": "Groups review horizontal projectile motion, make an analogy table (F ↔ P, E ↔ g, q ↔ m), predict the path and solve the example.",
      "noi": [
       [
        "Which component of the velocity changes?",
        "Thành phần vận tốc nào thay đổi?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày bảng so sánh; 1 học sinh lên bảng giải ví dụ.",
      "en": "Group speakers present the table; one student solves the example on the board.",
      "noi": [
       [
        "Is the motion similar? Why?",
        "Hai chuyển động có tương tự không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: theo phương vuông góc đường sức – thẳng đều; theo phương đường sức – nhanh dần đều với a = |q|E/m; quỹ đạo là nhánh parabol, bề lõm hướng về bản trái dấu với điện tích.",
      "en": "T concludes: perpendicular to the field lines – uniform motion; along the field lines – uniform acceleration a = |q|E/m; the path is a parabola that curves towards the plate with the opposite sign.",
      "noi": [
       [
        "Constant force, right angle – a parabola.",
        "Lực không đổi, vuông góc – quỹ đạo parabol."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.5. Tìm hiểu ứng dụng: lái chùm electron (20 phút)",
     "en": "Activity 2.5. Application: steering an electron beam (20 min)"
    },
    "slide": [
     16,
     18
    ],
    "tiet": 4,
    "phut": 20,
    "phuongPhap": {
     "vi": "Giải quyết vấn đề theo nhóm trên sơ đồ",
     "en": "Group problem solving on a diagram"
    },
    "mucTieu": {
     "vi": "Giải thích nguyên tắc lái tia điện tử; giải thích tác dụng của điện trường đều của Trái Đất lên chùm ion âm của máy lọc không khí. Kiểm thử dự báo của “hệ thống AI giả lập” bằng công thức; điều chỉnh tham số E để quỹ đạo khớp yêu cầu (NLd); viết prompt tốt hơn cho chatbot (NLc).",
     "en": "Explain how a cathode-ray tube steers the electron beam; explain how the Earth's uniform field acts on the negative ions from an air purifier. Test the predictions of a “simulated AI system” with the formula; tune E so the path matches a target (NLd); write a better prompt for a chatbot (NLc)."
    },
    "noiDung": {
     "vi": "IV.1 dao động kí, Hình 18.6; IV.2 công nghệ ion âm, Hình 18.7; Em có biết (điện trường Trái Đất 100–200 V/m, hướng xuống); câu hỏi chùm ion OH⁻. Bảng dự báo độ lệch y của electron (L = 5 cm) với các cặp E, v₀; phát hiện hàng sai (AI dùng nhầm 1/v₀); tìm E để y = 2,2 mm; so sánh prompt mơ hồ và prompt tốt.",
     "en": "IV.1 the oscilloscope, Figure 18.6; IV.2 negative-ion technology, Figure 18.7; the Earth's field (100–200 V/m, downwards); the OH⁻ ion beam question. A table of predicted deflections y for an electron (L = 5 cm) with several E, v₀ pairs; finding the wrong row (the AI used 1/v₀); finding E for y = 2.2 mm; comparing a vague prompt with a good one."
    },
    "sanPham": {
     "vi": "Lời giải thích lái tia (1 phút); quỹ đạo chùm ion y = 8,05·10⁵x² đến 2,01·10⁵x². Bảng đã kiểm tra; giá trị E = 4000 V/m; một prompt đã cải tiến.",
     "en": "A 1-minute explanation of beam steering; the ion beam path y = 8.05 × 10⁵x² to 2.01 × 10⁵x². The checked table; E = 4000 V/m; an improved prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 18.6, giao cặp giải thích (slide 16); chiếu Hình 18.7, giao nhóm giải bài chùm ion (slide 17). GV giới thiệu “hệ thống AI giả lập”, giao kiểm tra bằng máy tính cầm tay (không cần mạng).",
      "en": "T shows Figure 18.6 and asks pairs to explain it (slide 16); T shows Figure 18.7 and asks groups to solve the ion beam problem (slide 17). T introduces the “simulated AI system” and asks Ss to check it with calculators (no Internet needed).",
      "noi": [
       [
        "Explain how the plates steer the beam.",
        "Giải thích các bản lái tia điều khiển chùm tia thế nào."
       ],
       [
        "Here is an AI model's prediction. Let's test it.",
        "Đây là dự báo của một mô hình AI. Cùng kiểm thử nhé."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK, thảo luận, tính gia tốc và phương trình quỹ đạo của ion. Học sinh tính y theo công thức, so sánh, tìm hàng sai, tính E cần thiết; viết lại prompt.",
      "en": "Ss read the book, discuss and calculate the acceleration and the path equation of the ions. Ss calculate y with the formula, compare, find the wrong row, calculate the E needed and rewrite the prompt.",
      "noi": [
       [
        "Which way is the force on a negative ion?",
        "Lực lên ion âm hướng thế nào?"
       ],
       [
        "Which parameter should we change to get 2.2 millimetres?",
        "Phải chỉnh tham số nào để được 2,2 mi-li-mét?"
       ]
      ]
     },
     "baoCao": {
      "vi": "2 cặp trình bày (khuyến khích bằng tiếng Anh); nhóm báo cáo kết quả. Học sinh nêu hàng sai, giải thích bằng tiếng Anh; đọc prompt đã sửa.",
      "en": "Two pairs present (in English if possible); groups report their results. Ss name the wrong row and explain in English; they read their improved prompts.",
      "noi": [
       [
        "Who wants to explain in English?",
        "Em nào muốn giải thích bằng tiếng Anh?"
       ],
       [
        "Which row is wrong? Why?",
        "Hàng nào sai? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: thay đổi hiệu điện thế giữa các bản lái tia → điều khiển vị trí điểm sáng; ion âm bị điện trường Trái Đất đẩy lên, lơ lửng, kết hợp với bụi mang điện dương làm bụi rơi xuống. GV chốt: y tỉ lệ với E và tỉ lệ nghịch với v₀²; luôn kiểm thử AI bằng mô hình vật lí; prompt cần đủ dữ kiện, đơn vị, yêu cầu trình bày từng bước.",
      "en": "T concludes: changing the voltage on the deflecting plates moves the spot; the Earth's field pushes the negative ions up so they stay in the air, join the positive dust and make it fall. T concludes: y is proportional to E and inversely proportional to v₀²; always test AI with the physics model; a prompt needs all the data, units and a request for step-by-step working.",
      "noi": [
       [
        "Change the voltage, move the spot.",
        "Thay đổi hiệu điện thế, điểm sáng dịch chuyển."
       ],
       [
        "Always test the AI with the laws of physics.",
        "Luôn kiểm thử AI bằng định luật vật lí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng, tổng kết (25 phút)",
     "en": "Activity 4. Application and summary (25 min)"
    },
    "slide": [
     19,
     24
    ],
    "tiet": 4,
    "phut": 25,
    "phuongPhap": {
     "vi": "HS trao đổi sản phẩm, nhận xét theo bảng kiểm",
     "en": "Students exchange products, feedback with a checklist"
    },
    "mucTieu": {
     "vi": "Củng cố đặc điểm điện trường đều, E = U/d, lực điện, quỹ đạo của điện tích. Ôn từ vựng; hệ thống kiến thức; nhận nhiệm vụ về nhà (sơ đồ tư duy, prompt AI).",
     "en": "Consolidate the features of a uniform field, E = U/d, the electric force and the path of a charge. Review the key words; summarise the lesson; receive the homework (mind map, AI prompt)."
    },
    "noiDung": {
     "vi": "8 câu đúng/sai; 3 câu trắc nghiệm (2 câu trong PPT của thầy: 7500 V; E tại M, N, P). Ghép thẻ 10 cặp; Em đã học; phiếu ra lớp; nhiệm vụ 3.1.NC1b, NLc.",
     "en": "8 true/false statements; 3 multiple-choice questions (2 from the teacher's slides: 7500 V; E at M, N, P). A 10-pair matching game; the summary; the exit ticket; tasks for 3.1.NC1b and NLc."
    },
    "sanPham": {
     "vi": "Đáp án và giải thích ngắn; bảng điểm các đội. Kết quả ghép thẻ; phiếu ra lớp.",
     "en": "Answers with short explanations; the team scoreboard. The matching results; exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phổ biến luật: 15 giây mỗi câu đúng/sai, giơ thẻ; trắc nghiệm trả lời bằng bảng con. GV tổ chức ghép thẻ, chiếu tổng kết, phát phiếu ra lớp, giao nhiệm vụ về nhà.",
      "en": "T explains the rules: 15 seconds per true/false statement, hold up cards; mini-boards for the quiz. T runs the matching game, shows the summary, hands out exit tickets and sets the homework.",
      "noi": [
       [
        "Hold up your true or false card.",
        "Giơ thẻ đúng hoặc sai."
       ],
       [
        "Let's review the new words. Match the cards.",
        "Cùng ôn từ mới. Ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Cả lớp giơ thẻ; cá nhân làm trắc nghiệm. Học sinh ghép thẻ, trả lời phiếu ra lớp.",
      "en": "The whole class holds up cards; Ss do the quiz individually. Ss match the cards and answer the exit ticket.",
      "noi": [
       [
        "You have thirty seconds for each question.",
        "Mỗi câu các em có 30 giây."
       ],
       [
        "Answer the exit ticket on a small piece of paper.",
        "Trả lời phiếu ra lớp trên mẩu giấy nhỏ."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích câu sai; GV mở đáp án. Học sinh nộp phiếu.",
      "en": "Ss explain the false statements; T shows the answers. Ss hand in their tickets.",
      "noi": [
       [
        "Explain your answer in one sentence.",
        "Giải thích bằng một câu."
       ],
       [
        "Please hand in your tickets.",
        "Các em nộp phiếu nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc lỗi hay gặp: nhầm chiều E, quên đổi đơn vị, nghĩ quỹ đạo là đường thẳng hoặc đường tròn. GV nhận xét tiết học, dặn chuẩn bị Bài 19. Thế năng điện.",
      "en": "T repeats common mistakes: the wrong direction of E, forgetting unit conversions, thinking the path is a straight line or a circle. T comments on the lesson and asks Ss to prepare Lesson 19. Electric potential energy.",
      "noi": [
       [
        "Well done, everyone!",
        "Các em làm tốt lắm!"
       ],
       [
        "Next time: electric potential energy. Goodbye, class!",
        "Buổi sau: thế năng điện. Chào cả lớp!"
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
    "vi": "Bài 18. Điện trường đều",
    "en": "Lesson 18. Uniform electric fields"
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
      "vi": "Thời lượng: 2 tiết · Tuần 22 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 22 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we continue Chapter Three: the electric field.",
     "Chào cả lớp. Hôm nay ta tiếp tục Chương III: Điện trường."
    ],
    [
     "Our lesson is Lesson 18: Uniform electric fields.",
     "Bài học hôm nay là Bài 18: Điện trường đều."
    ],
    [
     "We will see how to make a field that is the same everywhere, and how it bends the path of a moving charge.",
     "Ta sẽ xem cách tạo ra một điện trường như nhau ở mọi nơi, và nó làm cong quỹ đạo của điện tích chuyển động thế nào."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 70, please.",
     "Các em mở sách trang 70."
    ],
    [
     "Sit in your groups.",
     "Các em ngồi theo nhóm."
    ]
   ],
   "tu": [
    [
     "uniform",
     "/ˈjuːnɪfɔːm/",
     "đều, đồng nhất"
    ],
    [
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ],
    [
     "plate",
     "/pleɪt/",
     "bản, tấm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Trả lời nhanh bằng thẻ A, B, C, D; nêu vấn đề — Bài 2 tiết (Phụ lục III: tuần 22, dạy tại lớp học; thiết bị: kế hoạch bài dạy, bảng phấn, ti vi, máy tính, thiết bị hỗ trợ khác). Tiết 1: từ vựng, khởi động, I. Khái niệm, II. Điện trường giữa hai bản phẳng, bài tập ví dụ, ống tia X (slide 1–11). Tiết 2: thí nghiệm ảo, III. Tác dụng lên chuyển động của điện tích, IV. Ứng dụng, năng lực số/AI, luyện tập, củng cố (slide 12–24)."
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
       "vi": "**Kiến thức:** Nêu được khái niệm điện trường đều; mô tả được điện trường đều giữa hai bản phẳng nhiễm điện trái dấu đặt song song.",
       "en": "**Knowledge:** State what a uniform electric field is; describe the uniform field between two parallel, oppositely charged plates."
      },
      {
       "vi": "**Năng lực:** Sử dụng biểu thức E = U/d, tính được cường độ điện trường đều giữa hai bản phẳng; xác định được lực tác dụng lên điện tích đặt trong điện trường đều.",
       "en": "**Skills:** Use E = U/d to calculate the field strength between two parallel plates; find the force on a charge in a uniform field."
      },
      {
       "vi": "**Năng lực:** Thảo luận để mô tả được tác dụng của điện trường đều lên chuyển động của điện tích bay vào vuông góc với đường sức; nêu được ví dụ ứng dụng (ống phóng tia điện tử, ống tia X, công nghệ ion âm).",
       "en": "**Skills:** Discuss and describe how a uniform field affects a charge entering at right angles to the field lines; give examples of applications (the cathode-ray tube, the X-ray tube, negative-ion technology)."
      },
      {
       "vi": "**Phẩm chất:** Hứng thú tìm hiểu ứng dụng của điện trường trong y học, đời sống; trung thực, cẩn thận khi tính toán và kiểm thử kết quả.",
       "en": "**Attitudes:** Be curious about uses of electric fields in medicine and daily life; be honest and careful when calculating and testing results."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Khái niệm điện trường đều · II. Điện trường đều giữa hai bản phẳng nhiễm điện đặt song song · III. Tác dụng của điện trường đều lên chuyển động của điện tích · IV. Ứng dụng",
      "en": "Outline: I. The uniform electric field · II. The uniform field between two parallel charged plates · III. How a uniform field affects a moving charge · IV. Applications"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "By the end of the lesson, you can calculate the field between two plates and the force on a charge.",
     "Cuối bài, các em tính được điện trường giữa hai bản và lực tác dụng lên điện tích."
    ],
    [
     "You will also explain how an old TV screen steers a beam of electrons.",
     "Các em cũng sẽ giải thích được màn hình ti vi kiểu cũ điều khiển chùm electron thế nào."
    ]
   ],
   "hoiGV": [
    [
     "What does “uniform” mean?",
     "“Uniform” nghĩa là gì?",
     "The same everywhere (như nhau ở mọi nơi, đều)."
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
     "parallel",
     "/ˈpærəlel/",
     "song song"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ],
    [
     "application",
     "/ˌæplɪˈkeɪʃn/",
     "ứng dụng"
    ]
   ],
   "meo": "Mục tiêu theo yêu cầu cần đạt của chương trình (Phụ lục I): “Sử dụng biểu thức E = U/d, tính được cường độ của điện trường đều giữa hai bản phẳng nhiễm điện đặt song song, xác định được lực tác dụng lên điện tích đặt trong điện trường đều. Thảo luận để mô tả được tác dụng của điện trường đều lên chuyển động của điện tích bay vào điện trường đều theo phương vuông góc với đường sức và nêu được ví dụ về ứng dụng của hiện tượng này.” Bốn mục I–IV theo SGK (PPT của thầy có I–III, phần ứng dụng nằm trong III)."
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
         "vi": "Dùng kĩ thuật tìm kiếm để khai thác thông tin, dữ liệu về ví dụ thực tế và ứng dụng của điện tích chuyển động trong điện trường đều.",
         "en": "Use search techniques to find information and data about real examples and applications of charges moving in a uniform field."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số (phần mềm mô phỏng, máy tính cầm tay trực tuyến) để tính cường độ điện trường đều và giải bài tập về quỹ đạo của hạt mang điện.",
         "en": "Use digital tools (simulations, online calculators) to calculate uniform field strengths and solve problems on the path of a charged particle."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo sản phẩm số (sơ đồ tư duy, bài trình chiếu) giải thích sự tương đồng giữa chuyển động của điện tích trong điện trường và vật ném ngang.",
         "en": "Create digital content (a mind map, slides) explaining the similarity between a charge in a field and a horizontally thrown object."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử và điều chỉnh tham số (cường độ điện trường, vận tốc đầu) trong một hệ thống AI giả lập để quỹ đạo khớp với mô hình ném ngang lí thuyết.",
         "en": "Test and tune the parameters (field strength, initial speed) of a simulated AI system so that the path matches the theoretical projectile model."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Cải tiến, tuỳ chỉnh prompt (câu lệnh) cho chatbot AI để giải bài toán về sự tương đồng giữa trường trọng lực và điện trường đều.",
         "en": "Improve and adjust prompts for an AI chatbot to solve problems on the similarity between the gravitational field and a uniform electric field."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: vận dụng mô hình AI dự báo để xác định quỹ đạo của hạt mang điện – và kiểm thử hệ thống bằng công thức vật lí.",
      "en": "AI goal: use an AI prediction model to find the path of a charged particle – and test the system with the physics formula."
     }
    }
   ],
   "giang": [
    [
     "Today we will test an AI model that predicts the path of an electron.",
     "Hôm nay ta sẽ kiểm thử một mô hình AI dự báo quỹ đạo của electron."
    ],
    [
     "If the AI is wrong, we tune its parameters until it agrees with physics.",
     "Nếu AI sai, ta chỉnh tham số cho đến khi nó khớp với vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What are the inputs of a model that predicts the path of an electron between two plates?",
     "Đầu vào của mô hình dự báo quỹ đạo electron giữa hai bản là gì?",
     "U, d (or E), v₀, q, m (hiệu điện thế, khoảng cách hoặc E, vận tốc đầu, điện tích, khối lượng)."
    ]
   ],
   "tu": [
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ],
    [
     "prompt",
     "/prɒmpt/",
     "câu lệnh (cho AI)"
    ],
    [
     "test",
     "/test/",
     "kiểm thử"
    ]
   ],
   "meo": "Bảng ghi đúng mã năng lực số và khung 3439 (NLd, NLc) của Phụ lục III, Bài 18. Hoạt động cụ thể: slide 12 (mô phỏng – 5.2, tìm ứng dụng – 1.1), slide 16–17 (tìm hiểu ứng dụng – 1.1.NC1b), slide 18 (kiểm thử, điều chỉnh tham số mô hình AI – NLd; cải tiến prompt – NLc), slide 23 (sơ đồ tư duy/bài trình chiếu – 3.1.NC1b)."
  },
  {
   "phut": 3,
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
        "uniform electric field",
        "điện trường đều",
        "The electric field between two parallel charged plates is a uniform electric field."
       ],
       [
        "charged plate",
        "tấm (bản) tích điện",
        "Electric field lines go from the positively charged plate to the negatively charged plate."
       ],
       [
        "charged particle",
        "hạt mang điện",
        "A charged particle accelerates when it moves through an electric field."
       ],
       [
        "potential difference",
        "hiệu điện thế",
        "The field strength between the plates equals the potential difference divided by the separation."
       ],
       [
        "deflect",
        "làm lệch (hướng)",
        "The plates deflect the electron beam towards the positive plate."
       ],
       [
        "parabolic path",
        "quỹ đạo parabol",
        "An electron entering the field at right angles to the field lines follows a parabolic path."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Đường sức của điện trường đều là những đường thẳng song song, cách đều nhau.”",
       "en": "Useful language: “The field lines of a uniform field are straight, parallel and equally spaced.”"
      },
      {
       "vi": "Mẫu câu: “E bằng U chia d.”",
       "en": "Useful language: “E equals U over d.”"
      },
      {
       "vi": "Mẫu câu: “Chuyển động của electron tương tự chuyển động ném ngang vì lực không đổi và vuông góc với vận tốc ban đầu.”",
       "en": "Useful language: “The electron's motion is similar to horizontal projectile motion because the force is constant and perpendicular to the initial velocity.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài. Các em đọc thầm cột “Dùng trong câu”."
    ],
    [
     "Listen and repeat: uniform electric field, charged plate, charged particle.",
     "Nghe và nhắc lại: uniform electric field, charged plate, charged particle."
    ],
    [
     "Keep the list on your desk for the whole lesson.",
     "Để bảng từ trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “hạt mang điện”?",
     "Từ nào có nghĩa là “hạt mang điện”?",
     "Charged particle."
    ],
    [
     "Where do the field lines start: on the positive or the negative plate?",
     "Đường sức bắt đầu ở bản dương hay bản âm?",
     "On the positive plate (ở bản dương)."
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
     "uniform",
     "/ˈjuːnɪfɔːm/",
     "đều"
    ],
    [
     "particle",
     "/ˈpɑːtɪkl/",
     "hạt"
    ],
    [
     "parabolic",
     "/ˌpærəˈbɒlɪk/",
     "(thuộc) parabol"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT (Tập 2 – Lớp 11, Lesson 18 – Uniform electric fields): 3 từ đầu lấy đúng bảng của Bộ (bảng của Bộ chỉ có 3 từ). 3 từ sau (potential difference, deflect, parabolic path) do bài giảng thêm theo cùng mẫu, câu ví dụ tự soạn. Phát phiếu đầu bài, học sinh đọc thầm, GV đọc mẫu từ khó (particle /ˈpɑːtɪkl/, parabolic /ˌpærəˈbɒlɪk/); cuối bài kiểm tra bằng ghép thẻ (slide 21)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Có vùng nào mà cường độ điện trường như nhau tại mọi điểm?",
    "en": "Period 1 · Activity 1. Warm-up: is there a region where the field strength is the same everywhere?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Hộp quà ôn Bài 17",
    "en": "Warm-up game: Lesson 17 review boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Phát biểu nào sau đây về đường sức điện là CHƯA đúng?",
         "en": "Which statement about electric field lines is NOT correct?"
        },
        "chon": [
         "Qua mỗi điểm chỉ vẽ được một đường sức / Only one field line passes through each point",
         "Các đường sức không cắt nhau / Field lines never cross",
         "Đường sức bao giờ cũng là đường thẳng / Field lines are always straight",
         "Đường sức của điện trường tĩnh không khép kín / Electrostatic field lines are not closed loops"
        ],
        "dung": 2,
        "dap": {
         "vi": "Đường sức có thể là đường cong (ví dụ quanh hai điện tích). Hôm nay ta sẽ gặp điện trường có đường sức là những đường thẳng song song.",
         "en": "Field lines can be curved (for example around two charges). Today we meet a field whose lines are straight and parallel."
        }
       },
       {
        "cau": {
         "vi": "Điện tích điểm q gây ra tại điểm cách nó 2 cm cường độ điện trường 10⁵ V/m. Ở vị trí nào thì cường độ điện trường bằng 4·10⁵ V/m?",
         "en": "A point charge q produces a field of 10⁵ V/m at 2 cm. At what distance is the field 4 × 10⁵ V/m?"
        },
        "chon": [
         "2 cm",
         "1 cm",
         "4 cm",
         "5 cm"
        ],
        "dung": 1,
        "dap": {
         "vi": "E ∝ 1/r²: E tăng 4 lần → r giảm 2 lần → 1 cm.",
         "en": "E ∝ 1/r²: E four times larger → r halved → 1 cm."
        }
       },
       {
        "cau": {
         "vi": "Đặt hai điện tích tại A và B. Để cường độ điện trường tại trung điểm I của AB bằng 0 thì hai điện tích",
         "en": "Two charges are at A and B. For the field at the midpoint I of AB to be zero, the two charges must be"
        },
        "chon": [
         "cùng dương / both positive",
         "cùng âm / both negative",
         "cùng độ lớn và cùng dấu / equal in size and of the same sign",
         "cùng độ lớn và trái dấu / equal in size and of opposite signs"
        ],
        "dung": 2,
        "dap": {
         "vi": "Tại I hai vectơ E phải cùng độ lớn, ngược chiều: hai điện tích cùng dấu, cùng độ lớn.",
         "en": "At I the two field vectors must be equal and opposite: the charges are the same sign and the same size."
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
         "vi": "Một hệ cô lập gồm 3 điện tích điểm (khối lượng không đáng kể) nằm cân bằng. Tình huống nào có thể xảy ra?",
         "en": "An isolated system of 3 point charges (negligible mass) is in equilibrium. Which situation is possible?"
        },
        "chon": [
         "Ba điện tích cùng dấu ở ba đỉnh tam giác đều / three like charges at the corners of an equilateral triangle",
         "Ba điện tích cùng dấu trên một đường thẳng / three like charges on a straight line",
         "Ba điện tích không cùng dấu ở ba đỉnh tam giác đều / three charges not all the same sign on a triangle",
         "Ba điện tích không cùng dấu trên một đường thẳng / three charges not all the same sign on a straight line"
        ],
        "dung": 3,
        "dap": {
         "vi": "Mỗi điện tích phải chịu hai lực cùng phương, ngược chiều → ba điện tích thẳng hàng, điện tích ở giữa trái dấu với hai điện tích ngoài.",
         "en": "Each charge needs two forces along one line in opposite directions → the charges are in a line and the middle one has the opposite sign."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's warm up with Lesson 17. Each team chooses a box.",
     "Khởi động bằng Bài 17. Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "How does the field of a point charge change with distance?",
     "Cường độ điện trường của điện tích điểm thay đổi theo khoảng cách thế nào?",
     "It is inversely proportional to r squared (tỉ lệ nghịch với r²)."
    ]
   ],
   "lenh": [
    [
     "You have thirty seconds to discuss with your team.",
     "Các em có 30 giây để bàn với đội."
    ]
   ],
   "tu": [
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức (điện)"
    ],
    [
     "midpoint",
     "/ˈmɪdpɔɪnt/",
     "trung điểm"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ]
   ],
   "meo": "Lấy từ trò chơi khởi động (nút PLAY, 7 câu ôn Bài 17) trong PowerPoint của thầy: dùng 4 câu đọc được đầy đủ + 1 hộp may mắn. Bỏ câu “cách biểu diễn lực sai” (chỉ có hình) và câu “q = −2·… C, AB = 6 cm” (mất số mũ, thử các số mũ đều không khớp phương án 2,5·10⁵; 1,5·10⁴; 2,5·10⁴ V/m) – thầy xem lại trong PPT. Câu 1 dẫn ý cho bài mới: đường sức có thể cong – có điện trường nào đường sức thẳng, song song không?"
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu: Có vùng nào mà cường độ điện trường như nhau tại mọi điểm?",
    "en": "Period 1 · Activity 1. Warm-up: is there a region where the field strength is the same everywhere?"
   },
   "tieu": {
    "vi": "Có vùng điện trường nào mà E như nhau ở mọi điểm không?",
    "en": "Is there a region where E is the same at every point?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Khởi động (SGK tr.70):** Chúng ta đã biết, cường độ điện trường tại các điểm khác nhau thường có giá trị khác nhau. Liệu có tồn tại những vùng điện trường mà cường độ điện trường tại các điểm khác nhau có giá trị như nhau không?",
      "en": "**Warm-up (p.70):** We know that the electric field strength is usually different at different points. Are there regions where the field strength is the same at different points?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Em dự đoán: muốn có vùng điện trường mà vectơ E như nhau ở mọi điểm, ta có thể dùng",
       "en": "Predict: to get a region where the vector E is the same at every point, we could use"
      },
      "chon": [
       {
        "vi": "một điện tích điểm rất lớn.",
        "en": "one very large point charge."
       },
       {
        "vi": "hai bản kim loại phẳng, song song, tích điện trái dấu.",
        "en": "two flat, parallel metal plates with opposite charges."
       },
       {
        "vi": "hai điện tích điểm cùng dấu.",
        "en": "two point charges of the same sign."
       },
       {
        "vi": "một quả cầu kim loại tích điện.",
        "en": "one charged metal sphere."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Quanh điện tích điểm hay quả cầu, E giảm theo 1/r² nên không đều. Hai bản phẳng song song tích điện trái dấu tạo ra điện trường đều – bài hôm nay sẽ chứng minh.",
       "en": "Around a point charge or a sphere, E falls as 1/r², so it is not uniform. Two parallel, oppositely charged plates make a uniform field – today's lesson will show this."
      }
     }
    }
   ],
   "giang": [
    [
     "Around a point charge, the field is strong near the charge and weak far away.",
     "Quanh điện tích điểm, điện trường mạnh ở gần và yếu ở xa."
    ],
    [
     "Can we make a field that is the same everywhere in a region?",
     "Ta có thể tạo ra điện trường như nhau ở mọi nơi trong một vùng không?"
    ],
    [
     "Write down your prediction.",
     "Ghi lại dự đoán của em."
    ]
   ],
   "hoiGV": [
    [
     "What do the field lines of such a field look like?",
     "Đường sức của điện trường như vậy trông thế nào?",
     "Straight, parallel and equally spaced (thẳng, song song, cách đều)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh một phút."
    ]
   ],
   "tu": [
    [
     "region",
     "/ˈriːdʒən/",
     "vùng"
    ],
    [
     "the same",
     "/ðə seɪm/",
     "như nhau"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự đoán"
    ]
   ],
   "meo": "Theo câu hỏi mở đầu SGK tr.70 và slide mở đầu PowerPoint của thầy (PPT viết “tại mỗi điểm thường sẽ có giá trị khác nhau”). Ghi dự đoán của học sinh lên góc bảng, quay lại ở slide 9 và 22."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu khái niệm điện trường đều",
    "en": "Period 1 · Activity 2.1. Uniform electric fields"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1 – Điện trường đều là gì?",
    "en": "Worksheet 1 – What is a uniform electric field?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "1. Nêu khái niệm điện trường đều.",
       "en": "1. State what a uniform electric field is."
      },
      {
       "vi": "2. Có thể tạo ra điện trường đều bằng cách nào? Làm thế nào để chứng minh đó là điện trường đều (mô tả thí nghiệm, ví dụ…)?",
       "en": "2. How can we make a uniform field? How can we show that it is uniform (describe an experiment, give an example…)?"
      },
      {
       "vi": "3. Cường độ điện trường khi đó được xác định bằng công thức gì? Giải thích các đại lượng trong công thức.",
       "en": "3. Which formula gives the field strength? Explain the quantities in it."
      }
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**Điện trường đều** là điện trường mà cường độ điện trường tại các điểm khác nhau có giá trị bằng nhau về độ lớn, giống nhau về phương và chiều.",
       "en": "A **uniform electric field** is a field in which the field strength has the same magnitude and the same direction at every point."
      },
      {
       "vi": "Đường sức của điện trường đều là những **đường thẳng song song, cách đều** nhau.",
       "en": "The field lines of a uniform field are **straight, parallel and equally spaced**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Work in groups of four and answer the three questions on Worksheet 1.",
     "Làm nhóm bốn người và trả lời ba câu hỏi trong Phiếu học tập số 1."
    ],
    [
     "A uniform field has the same strength and the same direction at every point.",
     "Điện trường đều có cùng độ lớn và cùng hướng tại mọi điểm."
    ],
    [
     "So its field lines are straight, parallel and equally spaced.",
     "Vì vậy đường sức của nó là những đường thẳng song song, cách đều."
    ]
   ],
   "hoiGV": [
    [
     "Why must the field lines be equally spaced?",
     "Vì sao các đường sức phải cách đều nhau?",
     "Closer lines mean a stronger field; equal spacing means equal strength (đường sức càng mau thì E càng lớn; cách đều nghĩa là E như nhau)."
    ],
    [
     "Why must they be straight and parallel?",
     "Vì sao chúng phải thẳng và song song?",
     "The direction of E is the same everywhere (hướng của E như nhau ở mọi điểm)."
    ]
   ],
   "lenh": [
    [
     "Write your answers on the mini-board.",
     "Ghi câu trả lời lên bảng phụ."
    ],
    [
     "You have four minutes.",
     "Các em có bốn phút."
    ]
   ],
   "tu": [
    [
     "equally spaced",
     "/ˈiːkwəli speɪst/",
     "cách đều"
    ],
    [
     "magnitude",
     "/ˈmæɡnɪtjuːd/",
     "độ lớn"
    ],
    [
     "direction",
     "/dəˈrekʃn/",
     "hướng (phương và chiều)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Quan sát trực quan, trao đổi cặp — Theo Phiếu học tập số 1 và slide kết luận I trong PowerPoint của thầy, SGK tr.70 mục I. Gợi ý cho câu 1: nhớ lại Bài 17 – đường sức càng mau thì điện trường càng mạnh. Câu 2, 3 học sinh trả lời sau khi đọc mục II (slide 8, 9). Định nghĩa trong PPT (“tại mỗi điểm có giá trị bằng nhau về độ lớn, giống nhau về phương và chiều”) và SGK thống nhất."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu khái niệm điện trường đều",
    "en": "Period 1 · Activity 2.1. Uniform electric fields"
   },
   "tieu": {
    "vi": "Tạo điện trường đều bằng hai bản kim loại song song",
    "en": "Making a uniform field with two parallel metal plates"
   },
   "khoi": [
    {
     "hinh": "vl11-bai18/ban-phang.svg",
     "w": 800,
     "h": 400,
     "alt": "Hai bản kim loại song song tích điện trái dấu, đường sức song song cách đều từ bản dương sang bản âm, hai quả cầu tích điện âm treo bằng dây lệch cùng một góc",
     "chu": {
      "vi": "Hình 18.1 (vẽ lại): dây treo điện tích q < 0 lệch một góc không đổi ở mọi vị trí giữa hai bản.",
      "en": "Figure 18.1 (redrawn): a thread holding a charge q < 0 hangs at the same angle at every position between the plates."
     }
    },
    {
     "ds": [
      {
       "vi": "Hai bản kim loại phẳng giống hệt nhau, đặt song song, cách nhau d; kích thước bản **lớn so với d**; tích điện trái dấu, hiệu điện thế giữa hai bản là U.",
       "en": "Two identical flat metal plates, parallel and a distance d apart, **large compared with d**, with opposite charges and a potential difference U."
      },
      {
       "vi": "Đường sức giữa hai bản: **song song, cách đều, vuông góc với các bản**, đi ra từ bản dương, kết thúc ở bản âm (trừ vùng sát mép bản).",
       "en": "The field lines between the plates are **parallel, equally spaced and perpendicular to the plates**, from the positive to the negative plate (except near the edges)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Hang a small charged ball between two charged plates.",
     "Treo một quả cầu nhỏ tích điện giữa hai bản tích điện."
    ],
    [
     "Move it anywhere between the plates. The thread always makes the same angle.",
     "Di chuyển nó tới bất kì đâu giữa hai bản. Dây treo luôn lệch cùng một góc."
    ],
    [
     "The same angle means the same force, so the field is the same everywhere.",
     "Cùng góc lệch nghĩa là cùng lực, nên điện trường như nhau ở mọi nơi."
    ]
   ],
   "hoiGV": [
    [
     "Why does the ball move towards the positive plate?",
     "Vì sao quả cầu lệch về phía bản dương?",
     "It is negative, so the force is opposite to E (q < 0 nên lực ngược chiều E)."
    ],
    [
     "What does a constant angle tell us?",
     "Góc lệch không đổi cho ta biết điều gì?",
     "The force qE is constant, so E is the same at every point (lực qE không đổi nên E như nhau)."
    ]
   ],
   "lenh": [
    [
     "Look at Figure 18.1 and describe what you see.",
     "Quan sát Hình 18.1 và mô tả em thấy gì."
    ]
   ],
   "tu": [
    [
     "metal plate",
     "/ˈmetl pleɪt/",
     "bản kim loại"
    ],
    [
     "thread",
     "/θred/",
     "sợi dây"
    ],
    [
     "edge",
     "/edʒ/",
     "mép"
    ]
   ],
   "meo": "Theo SGK tr.70–71 (Hình 18.1: “dây treo điện tích q < 0 luôn lệch so với phương thẳng đứng một góc không đổi tại mọi điểm”) và slide II của PowerPoint của thầy (hình hai bản với các dấu +, −). Hình vẽ lại: bản dương bên trái, bản âm bên phải. Đây là câu trả lời cho câu 2 Phiếu học tập số 1. Có dụng cụ thì GV biểu diễn với nguồn cao áp an toàn (máy phát tĩnh điện); không có thì dùng mô phỏng slide 12."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu cường độ điện trường giữa hai bản phẳng",
    "en": "Period 1 · Activity 2.2. Field strength between parallel plates"
   },
   "tieu": {
    "vi": "Cường độ điện trường giữa hai bản phẳng: E = U/d",
    "en": "The field strength between two plates: E = U/d"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Cường độ điện trường giữa hai bản phẳng nhiễm điện trái dấu đặt song song có độ lớn bằng tỉ số giữa hiệu điện thế và khoảng cách giữa hai bản: **E = U/d** (18.1).",
       "en": "The field strength between two parallel, oppositely charged plates equals the potential difference divided by their separation: **E = U/d** (18.1)."
      },
      {
       "vi": "U: hiệu điện thế giữa hai bản (V); d: khoảng cách giữa hai bản (m); E: cường độ điện trường (V/m). 1 V/m = 1 N/C.",
       "en": "U: potential difference between the plates (V); d: separation of the plates (m); E: field strength (V/m). 1 V/m = 1 N/C."
      },
      {
       "vi": "Vectơ E̅: **vuông góc với hai bản**, chiều hướng **từ bản dương sang bản âm**.",
       "en": "The vector E: **perpendicular to the plates**, pointing **from the positive plate to the negative plate**."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai bản kim loại song song cách nhau 2 cm, hiệu điện thế giữa hai bản là 100 V. Cường độ điện trường giữa hai bản là",
       "en": "Two parallel metal plates are 2 cm apart with a potential difference of 100 V. The field strength between them is"
      },
      "chon": [
       {
        "vi": "50 V/m.",
        "en": "50 V/m."
       },
       {
        "vi": "200 V/m.",
        "en": "200 V/m."
       },
       {
        "vi": "5000 V/m.",
        "en": "5000 V/m."
       },
       {
        "vi": "2 V/m.",
        "en": "2 V/m."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Đổi d = 2 cm = 0,02 m; E = U/d = 100/0,02 = 5000 V/m. Lỗi hay gặp: quên đổi cm ra m (ra 50 V/m).",
       "en": "Convert d = 2 cm = 0.02 m; E = U/d = 100/0.02 = 5000 V/m. Common mistake: forgetting to convert cm to m (giving 50 V/m)."
      }
     }
    }
   ],
   "giang": [
    [
     "Read it with me: E equals U over d.",
     "Đọc cùng thầy/cô: E bằng U chia d."
    ],
    [
     "U is the potential difference in volts, d is the distance between the plates in metres.",
     "U là hiệu điện thế tính bằng vôn, d là khoảng cách giữa hai bản tính bằng mét."
    ],
    [
     "So the unit of E is the volt per metre, which is the same as the newton per coulomb.",
     "Vậy đơn vị của E là vôn trên mét, tương đương niutơn trên culông."
    ]
   ],
   "hoiGV": [
    [
     "If we keep U and move the plates twice as close, what happens to E?",
     "Giữ nguyên U, đưa hai bản lại gần còn một nửa khoảng cách thì E thế nào?",
     "E doubles (E tăng gấp đôi)."
    ],
    [
     "Which way does E point between the plates?",
     "Giữa hai bản, E hướng thế nào?",
     "From the positive plate to the negative plate, perpendicular to the plates (từ bản dương sang bản âm, vuông góc với bản)."
    ]
   ],
   "lenh": [
    [
     "Copy the formula and the units into your notebook.",
     "Chép công thức và đơn vị vào vở."
    ]
   ],
   "tu": [
    [
     "volt per metre",
     "/vəʊlt pə ˈmiːtə(r)/",
     "vôn trên mét (V/m)"
    ],
    [
     "separation",
     "/ˌsepəˈreɪʃn/",
     "khoảng cách (giữa hai bản)"
    ],
    [
     "potential difference",
     "/pəˈtenʃl ˈdɪfrəns/",
     "hiệu điện thế"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Tìm quy luật từ bảng số liệu; nhóm 4 HS — Theo SGK tr.71 công thức (18.1) và slide kết luận II của PowerPoint của thầy (PPT có ví dụ “E = … = 5000 (v/m)” – đã sửa đơn vị “v/m” → V/m; số liệu 2 cm – 100 V lấy theo trang tóm tắt cho ra cùng kết quả 5000 V/m). Đây là câu trả lời cho câu 3 Phiếu học tập số 1. Hiệu điện thế sẽ học kĩ ở Bài 20; ở đây chỉ cần hiểu là “số vôn” của nguồn nối với hai bản."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tìm hiểu lực điện trong điện trường đều",
    "en": "Period 2 · Activity 2.3. The electric force in a uniform field"
   },
   "tieu": {
    "vi": "Bài tập ví dụ (SGK tr.71): lực điện tác dụng lên hạt bụi PM2.5",
    "en": "Worked example (p.71): the electric force on a PM2.5 dust particle"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai bản phẳng kim loại đặt song song, cách nhau d = 20 cm. Đặt vào hai bản một hiệu điện thế một chiều U = 1000 V. Một hạt bụi mịn PM2.5 có điện tích q = 16·10⁻¹⁹ C bay vào điện trường giữa hai bản. Xác định phương, chiều và độ lớn của lực điện tác dụng lên hạt bụi.",
      "en": "Two parallel metal plates are d = 20 cm apart. A DC potential difference U = 1000 V is applied. A PM2.5 fine dust particle with charge q = 16 × 10⁻¹⁹ C enters the field. Find the direction and size of the electric force on it."
     }
    },
    {
     "ds": [
      {
       "vi": "**Bước 1:** E = U/d = 1000/0,2 = 5000 V/m; E̅ vuông góc hai bản, hướng từ bản dương sang bản âm.",
       "en": "**Step 1:** E = U/d = 1000/0.2 = 5000 V/m; E is perpendicular to the plates, from the positive to the negative plate."
      },
      {
       "vi": "**Bước 2:** q > 0 nên F̅ cùng phương, cùng chiều với E̅: vuông góc với hai bản, hướng về phía bản nhiễm điện âm.",
       "en": "**Step 2:** q > 0, so F is in the same direction as E: perpendicular to the plates, towards the negative plate."
      },
      {
       "vi": "**Bước 3:** F = qE = 16·10⁻¹⁹ · 5000 = 8·10⁻¹⁵ N.",
       "en": "**Step 3:** F = qE = 16 × 10⁻¹⁹ × 5000 = 8 × 10⁻¹⁵ N."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nếu thay hạt bụi bằng một electron thì lực điện có",
       "en": "If the dust particle is replaced by an electron, the electric force"
      },
      "chon": [
       {
        "vi": "cùng chiều E̅, độ lớn 8·10⁻¹⁶ N.",
        "en": "is along E, with size 8 × 10⁻¹⁶ N."
       },
       {
        "vi": "ngược chiều E̅, độ lớn 8·10⁻¹⁶ N.",
        "en": "is opposite to E, with size 8 × 10⁻¹⁶ N."
       },
       {
        "vi": "ngược chiều E̅, độ lớn 8·10⁻¹⁵ N.",
        "en": "is opposite to E, with size 8 × 10⁻¹⁵ N."
       },
       {
        "vi": "bằng 0.",
        "en": "is zero."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Electron q = −1,6·10⁻¹⁹ C < 0 nên lực ngược chiều E̅ (về bản dương); F = 1,6·10⁻¹⁹ · 5000 = 8·10⁻¹⁶ N (nhỏ hơn 10 lần vì điện tích hạt bụi bằng 10e).",
       "en": "An electron has q = −1.6 × 10⁻¹⁹ C < 0, so the force is opposite to E (towards the positive plate); F = 1.6 × 10⁻¹⁹ × 5000 = 8 × 10⁻¹⁶ N (ten times smaller, because the dust carries 10e)."
      }
     }
    }
   ],
   "giang": [
    [
     "First find the field strength, then the force.",
     "Trước hết tìm cường độ điện trường, rồi tìm lực."
    ],
    [
     "Twenty centimetres is zero point two metres.",
     "Hai mươi xentimét là không phẩy hai mét."
    ],
    [
     "The charge is positive, so the force points towards the negative plate.",
     "Điện tích dương nên lực hướng về phía bản âm."
    ]
   ],
   "hoiGV": [
    [
     "What is PM2.5?",
     "PM2.5 là gì?",
     "Fine dust particles smaller than 2.5 micrometres, harmful to our lungs (bụi mịn đường kính dưới 2,5 μm, hại phổi)."
    ],
    [
     "How many elementary charges does the dust particle carry?",
     "Hạt bụi mang bao nhiêu điện tích nguyên tố?",
     "16 × 10⁻¹⁹/1.6 × 10⁻¹⁹ = 10 (mười điện tích nguyên tố – thiếu 10 electron)."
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
     "fine dust",
     "/faɪn dʌst/",
     "bụi mịn"
    ],
    [
     "direct current (DC)",
     "/dəˌrekt ˈkʌrənt/",
     "dòng điện một chiều"
    ],
    [
     "towards",
     "/təˈwɔːdz/",
     "về phía"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu – cả lớp cùng làm – HS tự làm — Theo Bài tập ví dụ SGK tr.71 và slide “Bài tập ví dụ – Trang 71” trong PowerPoint của thầy (d = 20 cm, U = 1000 V, q = 16·10⁻¹⁹ C, F = 8·10⁻¹⁵ N – đã kiểm tra). Câu hỏi nhanh về electron thêm để chuẩn bị cho câu hỏi PPT “điện tích âm di chuyển theo hướng nào?” (slide 11)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Tìm hiểu lực điện trong điện trường đều",
    "en": "Period 2 · Activity 2.3. The electric force in a uniform field"
   },
   "tieu": {
    "vi": "Ống phóng tia X: lực điện tác dụng lên electron",
    "en": "The X-ray tube: the electric force on an electron"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.71):** Để chẩn đoán hình ảnh trong y học, người ta dùng tia X để chụp X quang và chụp CT. Coi vùng điện trường giữa hai cực của ống tia X (Hình 18.2) là điện trường đều, chùm electron từ catôt (K) đến anôt (A) là chùm hẹp song song. Khoảng cách giữa hai cực 2 cm, hiệu điện thế giữa hai cực 120 kV. Tính lực điện tác dụng lên electron.",
      "en": "**Question (p.71):** X-rays are used for X-ray and CT scans in medicine. Treat the field between the two electrodes of an X-ray tube (Figure 18.2) as uniform, and the electron beam from the cathode (K) to the anode (A) as a narrow parallel beam. The electrodes are 2 cm apart and the potential difference is 120 kV. Calculate the electric force on an electron."
     }
    },
    {
     "ds": [
      {
       "vi": "E = U/d = 120 000/0,02 = 6·10⁶ V/m.",
       "en": "E = U/d = 120 000/0.02 = 6 × 10⁶ V/m."
      },
      {
       "vi": "F = |q|E = 1,6·10⁻¹⁹ · 6·10⁶ = 9,6·10⁻¹³ N, ngược chiều E̅ (hướng từ catôt về anôt) – electron được **tăng tốc** rất mạnh.",
       "en": "F = |q|E = 1.6 × 10⁻¹⁹ × 6 × 10⁶ = 9.6 × 10⁻¹³ N, opposite to E (from the cathode to the anode) – the electrons are **accelerated** strongly."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Điện tích",
        "en": "Charge"
       },
       {
        "vi": "Lực điện so với E̅",
        "en": "Force compared with E"
       },
       {
        "vi": "Thả không vận tốc đầu, điện tích chuyển động về phía",
        "en": "Released from rest, it moves towards"
       }
      ],
      "hang": [
       [
        {
         "vi": "q > 0",
         "en": "q > 0"
        },
        {
         "vi": "cùng chiều",
         "en": "same direction"
        },
        {
         "vi": "bản âm",
         "en": "the negative plate"
        }
       ],
       [
        {
         "vi": "q < 0",
         "en": "q < 0"
        },
        {
         "vi": "ngược chiều",
         "en": "opposite direction"
        },
        {
         "vi": "bản dương",
         "en": "the positive plate"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "One hundred and twenty kilovolts is one hundred and twenty thousand volts.",
     "Một trăm hai mươi kilôvôn là một trăm hai mươi nghìn vôn."
    ],
    [
     "The field inside an X-ray tube is very strong: six million volts per metre.",
     "Điện trường trong ống tia X rất mạnh: sáu triệu vôn trên mét."
    ],
    [
     "A positive charge moves with the field; a negative charge moves against it.",
     "Điện tích dương chuyển động theo chiều điện trường; điện tích âm chuyển động ngược chiều."
    ]
   ],
   "hoiGV": [
    [
     "In which direction will a positive charge move in the field?",
     "Điện tích dương sẽ di chuyển theo hướng nào trong điện trường?",
     "Along the field lines (cùng chiều đường sức)."
    ],
    [
     "And a negative charge?",
     "Còn điện tích âm?",
     "Against the field lines (ngược chiều đường sức)."
    ],
    [
     "Is the weight of the electron important here?",
     "Trọng lực của electron có đáng kể không?",
     "No: mg ≈ 9 × 10⁻³⁰ N, about 10¹⁷ times smaller than F (không: nhỏ hơn F khoảng 10¹⁷ lần)."
    ]
   ],
   "lenh": [
    [
     "Work alone first, then check with your partner.",
     "Làm cá nhân trước, rồi kiểm tra với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "X-ray tube",
     "/ˈeks reɪ tjuːb/",
     "ống phóng tia X"
    ],
    [
     "cathode",
     "/ˈkæθəʊd/",
     "catôt (cực âm)"
    ],
    [
     "anode",
     "/ˈænəʊd/",
     "anôt (cực dương)"
    ],
    [
     "accelerate",
     "/əkˈseləreɪt/",
     "tăng tốc"
    ]
   ],
   "meo": "Theo câu hỏi SGK tr.71 (Hình 18.2 ống phóng tia X) – trong PowerPoint của thầy có lời giải “E = 6·10⁶ V/m; F = 9,6·10⁻¹³ N” (đã kiểm tra) và hai câu hỏi “Điện tích dương/âm sẽ di chuyển theo hướng nào trong điện trường?” (đáp án PPT: cùng chiều / ngược chiều) – đưa vào bảng. SGK Em có thể: “Giải thích được cơ chế gia tốc cho electron trong ống phóng tia X”. Hết tiết 1."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3.1. Luyện tập cơ bản",
    "en": "Period 2 · Activity 3.1. Basic practice"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo: tạo điện trường gần đều bằng hai hàng điện tích",
    "en": "Virtual lab: a nearly uniform field from two rows of charges"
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
        "vi": "Bật “Electric Field”, “Values” và “Grid”. Kéo khoảng 10 điện tích +1 nC xếp thành một hàng ngang sát nhau ở phía trên (giống bản dương).",
        "en": "Turn on “Electric Field”, “Values” and “Grid”. Drag about 10 charges of +1 nC into a close horizontal row near the top (like a positive plate)."
       },
       {
        "vi": "Kéo 10 điện tích −1 nC xếp thành hàng song song ở phía dưới, cách hàng trên khoảng 1,5–2 m (giống bản âm).",
        "en": "Drag 10 charges of −1 nC into a parallel row below, about 1.5–2 m from the top row (like a negative plate)."
       },
       {
        "vi": "Kéo cảm biến (chấm vàng) đặt ở 3–4 điểm khác nhau ở **vùng giữa** hai hàng: ghi độ lớn và hướng E. Nhận xét.",
        "en": "Drag a sensor (yellow dot) to 3–4 different points in the **middle** between the rows: record the size and direction of E. What do you notice?"
       },
       {
        "vi": "Đặt cảm biến **gần mép** (ngoài đầu hai hàng): E có còn như cũ không? Rút ra kết luận về vùng điện trường đều.",
        "en": "Put a sensor **near the ends** of the rows: is E still the same? Conclude where the field is uniform."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Kết quả mô phỏng cho thấy điện trường gần như đều ở",
       "en": "The simulation shows that the field is nearly uniform"
      },
      "chon": [
       {
        "vi": "vùng giữa hai hàng điện tích, xa hai đầu.",
        "en": "in the middle region between the rows, away from the ends."
       },
       {
        "vi": "sát ngay một điện tích.",
        "en": "right next to one charge."
       },
       {
        "vi": "phía ngoài hai đầu hàng điện tích.",
        "en": "outside, beyond the ends of the rows."
       },
       {
        "vi": "mọi nơi trên màn hình.",
        "en": "everywhere on the screen."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ở vùng giữa, các mũi tên gần như cùng độ dài, cùng hướng (từ hàng dương xuống hàng âm). Gần mép, đường sức cong ra ngoài nên điện trường không đều – đúng như SGK: “kích thước hai bản lớn so với khoảng cách giữa chúng”.",
       "en": "In the middle the arrows have almost the same length and direction (from the positive row to the negative row). Near the ends the field lines bulge outwards, so the field is not uniform – as the textbook says, the plates must be large compared with their separation."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's build our own charged plates in a virtual lab.",
     "Cùng dựng hai “bản tích điện” trong phòng thí nghiệm ảo."
    ],
    [
     "Put a row of positive charges at the top and a row of negative charges at the bottom.",
     "Đặt một hàng điện tích dương ở trên và một hàng điện tích âm ở dưới."
    ],
    [
     "Move the sensor around the middle. The arrows hardly change.",
     "Di chuyển cảm biến quanh vùng giữa. Các mũi tên hầu như không đổi."
    ]
   ],
   "hoiGV": [
    [
     "What happens to E near the ends of the rows?",
     "Gần hai đầu hàng điện tích, E thay đổi thế nào?",
     "It becomes weaker and changes direction – not uniform (yếu đi và đổi hướng – không đều)."
    ],
    [
     "How could we make the uniform region bigger?",
     "Làm sao để vùng điện trường đều lớn hơn?",
     "Use longer rows (wider plates) or a smaller gap (bản rộng hơn hoặc khoảng cách nhỏ hơn)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and record four values of E.",
     "Làm theo cặp và ghi bốn giá trị E."
    ],
    [
     "Search for one real device that uses two charged plates and share it with the class.",
     "Tìm một thiết bị thực tế dùng hai bản tích điện và chia sẻ với lớp."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "row",
     "/rəʊ/",
     "hàng"
    ],
    [
     "nearly uniform",
     "/ˈnɪəli ˈjuːnɪfɔːm/",
     "gần như đều"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): GV làm mẫu – cả lớp cùng làm – HS tự làm — Slide thêm (14/12/2026): mô phỏng gợi ý trong trang tóm tắt bài 18 (charges-and-fields), gắn năng lực số 5.2.NC1b (dùng phần mềm mô phỏng làm giải pháp tính E) và 1.1.NC1b (tìm thiết bị thực tế). Cần mạng: “▶ Mở ngay trên slide” hoặc “↗ Mở tab mới”; có bản tiếng Việt: đổi locale=en thành locale=vi. Thiếu giờ: GV biểu diễn sẵn (đã xếp điện tích) trong 3 phút. Đơn vị E trong mô phỏng là V/m; giá trị phụ thuộc số điện tích – chỉ cần so sánh các điểm với nhau."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ2.4. Tìm hiểu chuyển động của điện tích bay vuông góc với đường sức",
    "en": "Period 3 · Activity 2.4. Motion of a charge entering perpendicular to the field lines"
   },
   "tieu": {
    "vi": "Phiếu học tập số 2: Điện tích bay vào điện trường đều – giống ném ngang?",
    "en": "Worksheet 2: A charge entering a uniform field – like a horizontal throw?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi 1 (SGK tr.72):** Điện tích q > 0, khối lượng m bay vào điện trường đều E với vận tốc v̅₀ vuông góc với đường sức; giữa hai bản là chân không; trọng lực rất nhỏ so với lực điện. So sánh vectơ lực điện tác dụng lên q (Hình 18.3) với vectơ trọng lực tác dụng lên vật m ném ngang (Hình 18.4). Chỉ ra sự tương tự giữa hai chuyển động.",
      "en": "**Question 1 (p.72):** A charge q > 0 of mass m enters a uniform field E with velocity v₀ perpendicular to the field lines; there is a vacuum between the plates; the weight is tiny compared with the electric force. Compare the electric force on q (Figure 18.3) with the weight of a horizontally thrown mass m (Figure 18.4). Show that the two motions are similar."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Vật ném ngang (trường trọng lực)",
        "en": "Thrown object (gravitational field)"
       },
       {
        "vi": "Điện tích q > 0 (điện trường đều)",
        "en": "Charge q > 0 (uniform electric field)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trọng lực P̅ = m·g̅: không đổi, thẳng đứng, hướng xuống",
         "en": "Weight P = mg: constant, vertical, downwards"
        },
        {
         "vi": "Lực điện F̅ = q·E̅: không đổi, vuông góc với bản, cùng chiều E̅",
         "en": "Electric force F = qE: constant, perpendicular to the plates, along E"
        }
       ],
       [
        {
         "vi": "Gia tốc trọng trường g̅",
         "en": "Gravitational acceleration g"
        },
        {
         "vi": "Gia tốc a = qE/m (đóng vai trò của g)",
         "en": "Acceleration a = qE/m (plays the role of g)"
        }
       ],
       [
        {
         "vi": "v̅₀ nằm ngang, vuông góc với P̅",
         "en": "v₀ horizontal, perpendicular to P"
        },
        {
         "vi": "v̅₀ vuông góc với đường sức, vuông góc với F̅",
         "en": "v₀ perpendicular to the field lines and to F"
        }
       ],
       [
        {
         "vi": "Quỹ đạo: một nhánh parabol",
         "en": "Path: part of a parabola"
        },
        {
         "vi": "Quỹ đạo: một nhánh parabol",
         "en": "Path: part of a parabola"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Remember the ball thrown horizontally in Physics 10?",
     "Các em nhớ vật ném ngang ở Vật lí 10 chứ?"
    ],
    [
     "The weight is constant and points down. Here the electric force is constant and points along the field.",
     "Trọng lực không đổi và hướng xuống. Ở đây lực điện không đổi và hướng theo điện trường."
    ],
    [
     "So the electric force plays the same role as the weight.",
     "Vậy lực điện đóng vai trò giống trọng lực."
    ]
   ],
   "hoiGV": [
    [
     "What are the two motions of a horizontally thrown object?",
     "Vật ném ngang tham gia đồng thời hai chuyển động nào?",
     "Uniform motion horizontally and uniformly accelerated motion vertically (thẳng đều theo phương ngang, nhanh dần đều theo phương thẳng đứng)."
    ],
    [
     "Which quantity plays the role of g?",
     "Đại lượng nào đóng vai trò của g?",
     "a = qE/m."
    ]
   ],
   "lenh": [
    [
     "Complete Worksheet 2 in your group.",
     "Hoàn thành Phiếu học tập số 2 theo nhóm."
    ]
   ],
   "tu": [
    [
     "horizontal projectile motion",
     "/ˌhɒrɪˈzɒntl prəˈdʒektaɪl ˈməʊʃn/",
     "chuyển động ném ngang"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lực"
    ],
    [
     "similar",
     "/ˈsɪmələ(r)/",
     "tương tự"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dự đoán – so sánh tương tự với ném ngang – kết luận — Theo câu hỏi 1 SGK tr.72 (Hình 18.3, 18.4) và Phiếu học tập số 2 của PowerPoint của thầy (a. Nêu đặc điểm chuyển động ném ngang; b. So sánh vectơ lực điện với vectơ trọng lực – đáp án PPT: “lực điện và trọng lực tương tự nhau…; điện tích q và vật m đều coi là chất điểm; cường độ điện trường và gia tốc trọng trường tương tự nhau”). Bảng chính xác hoá: đại lượng tương tự g là a = qE/m (E chỉ tương tự g về vai trò “trường”). PPT “Quỹ đạo là có dạng là” → “Quỹ đạo có dạng”."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ2.4. Tìm hiểu chuyển động của điện tích bay vuông góc với đường sức",
    "en": "Period 3 · Activity 2.4. Motion of a charge entering perpendicular to the field lines"
   },
   "tieu": {
    "vi": "Vận tốc thay đổi thế nào? Quỹ đạo có dạng gì?",
    "en": "How does the velocity change? What is the shape of the path?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai18/quy-dao.svg",
        "w": 800,
        "h": 400,
        "alt": "So sánh: electron bay vào giữa hai bản tích điện theo phương vuông góc đường sức, quỹ đạo cong lên về bản dương; vật ném ngang quỹ đạo cong xuống",
        "chu": {
         "vi": "a) Electron trong điện trường đều; b) vật ném ngang – cùng dạng quỹ đạo parabol.",
         "en": "a) An electron in a uniform field; b) a horizontally thrown object – the same parabolic shape."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Theo Ox (vuông góc đường sức): không có lực → **thẳng đều**: vₓ = v₀; x = v₀t.",
          "en": "Along Ox (perpendicular to the field lines): no force → **uniform motion**: vₓ = v₀; x = v₀t."
         },
         {
          "vi": "Theo Oy (dọc đường sức): lực không đổi → **nhanh dần đều** từ v_y = 0: a = |q|E/m; y = ½at².",
          "en": "Along Oy (along the field lines): constant force → **uniformly accelerated** from v_y = 0: a = |q|E/m; y = ½at²."
         },
         {
          "vi": "Khử t: **y = |q|E·x²/(2m·v₀²)** → quỹ đạo là một nhánh parabol, bề lõm hướng về bản trái dấu với điện tích.",
          "en": "Eliminate t: **y = |q|E x²/(2m v₀²)** → the path is part of a parabola, curving towards the plate with the opposite sign."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Split the motion into two directions, just like a horizontal throw.",
     "Tách chuyển động theo hai phương, giống hệt ném ngang."
    ],
    [
     "Across the field nothing pushes the charge, so that part of the velocity stays the same.",
     "Theo phương vuông góc với điện trường không có lực đẩy, nên thành phần vận tốc đó không đổi."
    ],
    [
     "Along the field the charge speeds up, so the path bends into a parabola.",
     "Theo phương điện trường điện tích tăng tốc, nên quỹ đạo cong thành parabol."
    ]
   ],
   "hoiGV": [
    [
     "Question 2a: How does the field affect the velocity?",
     "Câu 2a: Điện trường ảnh hưởng thế nào đến vận tốc?",
     "The component along the field increases; the component perpendicular to the field stays constant (thành phần dọc đường sức tăng dần, thành phần vuông góc không đổi)."
    ],
    [
     "Question 2b: Predict the shape of the path.",
     "Câu 2b: Dự đoán dạng quỹ đạo.",
     "Part of a parabola (một nhánh parabol)."
    ],
    [
     "Which way does an electron curve between the plates?",
     "Electron cong về phía bản nào?",
     "Towards the positive plate (về phía bản dương)."
    ]
   ],
   "lenh": [
    [
     "Discuss Question 2 with your group for three minutes.",
     "Thảo luận câu hỏi 2 với nhóm trong ba phút."
    ]
   ],
   "tu": [
    [
     "component",
     "/kəmˈpəʊnənt/",
     "thành phần"
    ],
    [
     "uniformly accelerated",
     "/ˈjuːnɪfɔːmli əkˈseləreɪtɪd/",
     "nhanh dần đều"
    ],
    [
     "parabola",
     "/pəˈræbələ/",
     "parabol"
    ]
   ],
   "meo": "Theo câu hỏi 2 SGK tr.73 và slide “Thảo luận nhóm” + kết luận của PowerPoint của thầy (“+ Chuyển động thẳng đều theo Ox; + Chuyển động nhanh dần đều theo Oy; quỹ đạo là nhánh của parabol với bề lõm hướng vào bản phẳng nhiễm điện trái dấu với điện tích”). Công thức PPT bị mất khi đọc – dựng lại y = |q|E x²/(2m v₀²) (có thể viết a = |q|U/(md)). Hình vẽ lại gộp Hình 18.3 (đổi sang electron như ví dụ SGK) và Hình 18.4."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 3 · HĐ3.2. Luyện tập: dự đoán quỹ đạo",
    "en": "Period 3 · Activity 3.2. Practice: predicting the path"
   },
   "tieu": {
    "vi": "Bài tập ví dụ (SGK tr.73): phương trình quỹ đạo của electron",
    "en": "Worked example (p.73): the path equation of an electron"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hai bản phẳng kim loại lớn, bằng nhau, đặt song song, cách nhau d = 24 cm; hiệu điện thế giữa hai bản 48 V (bản trên dương). Một electron (q = −1,6·10⁻¹⁹ C; m = 9,1·10⁻³¹ kg) bay vào chính giữa hai bản theo phương vuông góc với đường sức với vận tốc 200 m/s. Bỏ qua điện trường Trái Đất, lực cản, trọng lực. Viết phương trình quỹ đạo.",
      "en": "Two large, identical, parallel metal plates are d = 24 cm apart with a potential difference of 48 V (top plate positive). An electron (q = −1.6 × 10⁻¹⁹ C; m = 9.1 × 10⁻³¹ kg) enters midway between them, perpendicular to the field lines, at 200 m/s. Ignore the Earth's field, air resistance and weight. Write the equation of its path."
     }
    },
    {
     "ds": [
      {
       "vi": "Chọn gốc O tại điểm electron bay vào, Ox theo v̅₀, Oy thẳng đứng hướng lên. E = U/d = 48/0,24 = 200 V/m, E̅ hướng xuống.",
       "en": "Origin O where the electron enters, Ox along v₀, Oy vertically up. E = U/d = 48/0.24 = 200 V/m, E points down."
      },
      {
       "vi": "Lực điện lên electron hướng lên (ngược chiều E̅): F = |q|E = 3,2·10⁻¹⁷ N; a = F/m ≈ 3,52·10¹³ m/s².",
       "en": "The force on the electron points up (opposite to E): F = |q|E = 3.2 × 10⁻¹⁷ N; a = F/m ≈ 3.52 × 10¹³ m/s²."
      },
      {
       "vi": "x = v₀t = 200t (1); y = ½at² (2) → **y = a·x²/(2v₀²) = |q|U·x²/(2m·d·v₀²) ≈ 4,395·10⁸·x² (m)**.",
       "en": "x = v₀t = 200t (1); y = ½at² (2) → **y = a x²/(2v₀²) = |q|U x²/(2m d v₀²) ≈ 4.395 × 10⁸ x² (m)**."
      },
      {
       "vi": "Quỹ đạo: parabol bề lõm hướng lên bản dương; khi chạm bản dương thì chuyển động kết thúc. Điện tích dương: parabol bề lõm hướng xuống.",
       "en": "Path: a parabola curving up towards the positive plate; the motion ends when it hits that plate. A positive charge would curve downwards."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Choose the axes first: x along the initial velocity, y upwards.",
     "Chọn trục trước: x theo vận tốc ban đầu, y hướng lên."
    ],
    [
     "The electron is negative, so it is pulled up towards the positive plate.",
     "Electron mang điện âm nên bị kéo lên phía bản dương."
    ],
    [
     "Put x equals v nought t into y equals one half a t squared.",
     "Thay x bằng v₀t vào y bằng một phần hai a t bình phương."
    ]
   ],
   "hoiGV": [
    [
     "How far does the electron travel horizontally before it hits the plate?",
     "Electron đi được bao xa theo phương ngang trước khi chạm bản?",
     "y = 0.12 m → x = √(0.12/4.395 × 10⁸) ≈ 1.7 × 10⁻⁵ m – almost at once (gần như ngay lập tức, khoảng 0,017 mm)."
    ],
    [
     "Why can we ignore the weight of the electron?",
     "Vì sao bỏ qua được trọng lực của electron?",
     "mg ≈ 9 × 10⁻³⁰ N, much smaller than F = 3.2 × 10⁻¹⁷ N (nhỏ hơn rất nhiều so với lực điện)."
    ]
   ],
   "lenh": [
    [
     "One student, please solve it on the board.",
     "Mời một em lên bảng giải."
    ]
   ],
   "tu": [
    [
     "origin",
     "/ˈɒrɪdʒɪn/",
     "gốc toạ độ"
    ],
    [
     "axis (axes)",
     "/ˈæksɪs/ (/ˈæksiːz/)",
     "trục (các trục)"
    ],
    [
     "equation of the path",
     "/ɪˈkweɪʒn əv ðə pɑːθ/",
     "phương trình quỹ đạo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Dự đoán – so sánh tương tự với ném ngang – kết luận — Theo Bài tập ví dụ SGK tr.73 (Hình 18.5). OCR mất các bước công thức – đã dựng lại và tính: E = 200 V/m; a = 1,6·10⁻¹⁹·200/9,1·10⁻³¹ = 3,516·10¹³ m/s²; a/(2v₀²) = 3,516·10¹³/80 000 = 4,395·10⁸ m⁻¹ (khớp kết quả SGK “4,395… x²”). Câu hỏi thêm: electron chạm bản sau x ≈ 1,65·10⁻⁵ m vì v₀ = 200 m/s rất nhỏ – trong ống tia điện tử thật v₀ cỡ 10⁷ m/s (xem phiếu bài tập)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu ứng dụng: lái chùm electron",
    "en": "Period 4 · Activity 2.5. Application: steering an electron beam"
   },
   "tieu": {
    "vi": "Dao động kí: ống phóng tia điện tử và hệ thống lái tia",
    "en": "The oscilloscope: the cathode-ray tube and its deflecting plates"
   },
   "khoi": [
    {
     "hinh": "vl11-bai18/ong-phong.svg",
     "w": 800,
     "h": 380,
     "alt": "Mô hình ống phóng tia điện tử: súng điện tử, bản lái tia theo phương y, bản lái tia theo phương x, tia điện tử bị lệch, điểm sáng trên màn huỳnh quang",
     "chu": {
      "vi": "Hình 18.6 (vẽ lại): mô hình ống phóng tia điện tử. Hãy giải thích nguyên tắc lái tia.",
      "en": "Figure 18.6 (redrawn): a cathode-ray tube. Explain how the beam is steered."
     }
    },
    {
     "ds": [
      {
       "vi": "Súng điện tử phát ra chùm electron, được tăng tốc và hội tụ thành chùm hẹp.",
       "en": "The electron gun produces a beam of electrons, which is accelerated and focused into a narrow beam."
      },
      {
       "vi": "Qua cặp **bản lái tia y**: electron bị hút về bản dương → chùm lệch theo phương y (quỹ đạo parabol giữa hai bản, ra ngoài đi thẳng).",
       "en": "Between the **y-plates** the electrons are attracted to the positive plate → the beam is deflected in the y-direction (a parabola between the plates, then a straight line)."
      },
      {
       "vi": "Qua cặp **bản lái tia x**: chùm lệch tiếp theo phương x, rồi đập vào màn huỳnh quang tạo điểm sáng. Thay đổi hiệu điện thế trên hai cặp bản → điều khiển vị trí điểm sáng.",
       "en": "Between the **x-plates** the beam is deflected in the x-direction, then hits the fluorescent screen and makes a bright spot. Changing the voltages on the two pairs of plates controls where the spot appears."
      }
     ]
    }
   ],
   "giang": [
    [
     "Old TVs and oscilloscopes use a cathode-ray tube.",
     "Ti vi kiểu cũ và dao động kí dùng ống phóng tia điện tử."
    ],
    [
     "Each pair of plates makes a uniform field that bends the electron beam.",
     "Mỗi cặp bản tạo một điện trường đều làm cong chùm electron."
    ],
    [
     "By changing the voltages, we can put the spot anywhere on the screen.",
     "Thay đổi hiệu điện thế, ta có thể đưa điểm sáng tới bất kì đâu trên màn."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the spot if we reverse the voltage on the y-plates?",
     "Đảo cực hiệu điện thế trên bản lái tia y thì điểm sáng thế nào?",
     "It moves to the other side (điểm sáng dịch sang phía đối diện)."
    ],
    [
     "What happens if the voltage on the plates is larger?",
     "Hiệu điện thế trên bản lớn hơn thì sao?",
     "E is larger, so the beam is deflected more (E lớn hơn, chùm lệch nhiều hơn)."
    ]
   ],
   "lenh": [
    [
     "Explain Figure 18.6 to your partner in one minute.",
     "Giải thích Hình 18.6 cho bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "cathode-ray tube",
     "/ˈkæθəʊd reɪ tjuːb/",
     "ống phóng tia điện tử"
    ],
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ],
    [
     "fluorescent screen",
     "/flɔːˈresnt skriːn/",
     "màn huỳnh quang"
    ],
    [
     "electron gun",
     "/ɪˈlektrɒn ɡʌn/",
     "súng điện tử"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): Giải quyết vấn đề theo nhóm trên sơ đồ — Theo SGK tr.74 mục IV.1 (Hình 18.6) và slide ỨNG DỤNG trong PowerPoint của thầy (lời giải thích lái tia theo phương y, x; điểm sáng; nhiều điểm sáng tổng hợp thành hình ảnh). PPT “eletron” → “electron”. Tài liệu tập huấn (giáo án mẫu LESSON 18) gợi ý video cấu tạo và hoạt động của ống phóng tia điện tử – bài giảng không nhúng video bài giảng của người khác; GV có thể cho học sinh tìm (1.1.NC1b). Lớp khá: giải thích bằng tiếng Anh (Mức 3)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu ứng dụng: lái chùm electron",
    "en": "Period 4 · Activity 2.5. Application: steering an electron beam"
   },
   "tieu": {
    "vi": "Công nghệ ion âm lọc không khí và điện trường đều của Trái Đất",
    "en": "Negative-ion air cleaning and the Earth's uniform field"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl11-bai18/ion-am.svg",
        "w": 800,
        "h": 380,
        "alt": "Máy lọc không khí đặt cách mặt đất 50 cm phát chùm ion âm nằm ngang; điện trường Trái Đất hướng xuống; chùm ion cong lên theo parabol; các hạt bụi mang điện dương",
        "chu": {
         "vi": "Chùm ion âm trong điện trường đều của Trái Đất (E hướng xuống) bị đẩy lên, quỹ đạo parabol.",
         "en": "Negative ions in the Earth's uniform field (E points down) are pushed upwards along a parabola."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Em có biết:** sát mặt đất luôn có điện trường thẳng đứng, hướng xuống, 100–200 V/m; trong vùng hẹp có thể coi là điện trường đều.",
          "en": "**Did you know?** Near the ground there is always a vertical field pointing down, 100–200 V/m; in a small region it can be treated as uniform."
         },
         {
          "vi": "Ion âm chịu lực **hướng lên** → bị đẩy lên, lơ lửng trong không khí; bụi mịn thường nhiễm điện dương bị ion âm hút, trung hoà và rơi xuống đất.",
          "en": "Negative ions feel an **upward** force → they are pushed up and stay in the air; fine dust, usually positive, is attracted by the ions, neutralised and falls to the ground."
         }
        ]
       }
      ]
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.75):** Máy lọc tạo chùm ion OH⁻ (m = 2,833·10⁻²⁶ kg; q = −1,6·10⁻¹⁹ C), v₀ = 20–40 m/s song song mặt đất, cách đất 50 cm; E = 114 V/m. Bỏ qua trọng lực, lực cản. **Giải:** a = |q|E/m = 1,6·10⁻¹⁹·114/2,833·10⁻²⁶ ≈ 6,44·10⁸ m/s², hướng lên; y = a·x²/(2v₀²) → từ **y ≈ 8,05·10⁵x²** (v₀ = 20 m/s) đến **y ≈ 2,01·10⁵x²** (v₀ = 40 m/s), Oy hướng lên: các nhánh parabol cong lên.",
      "en": "**Question (p.75):** A purifier emits OH⁻ ions (m = 2.833 × 10⁻²⁶ kg; q = −1.6 × 10⁻¹⁹ C) at v₀ = 20–40 m/s parallel to the ground, 50 cm above it; E = 114 V/m. Ignore weight and drag. **Solution:** a = |q|E/m = 1.6 × 10⁻¹⁹ × 114/2.833 × 10⁻²⁶ ≈ 6.44 × 10⁸ m/s², upwards; y = a x²/(2v₀²) → from **y ≈ 8.05 × 10⁵x²** (v₀ = 20 m/s) to **y ≈ 2.01 × 10⁵x²** (v₀ = 40 m/s), with Oy up: parabolas curving upwards."
     }
    }
   ],
   "giang": [
    [
     "The Earth has a weak uniform field near the ground, pointing down.",
     "Trái Đất có một điện trường đều yếu sát mặt đất, hướng xuống."
    ],
    [
     "Negative ions are pushed up, so they float in the air.",
     "Ion âm bị đẩy lên nên lơ lửng trong không khí."
    ],
    [
     "They catch positive dust, and the dust falls to the floor.",
     "Chúng bắt lấy bụi mang điện dương, và bụi rơi xuống sàn."
    ]
   ],
   "hoiGV": [
    [
     "Why do the negative ions move up, not down?",
     "Vì sao ion âm đi lên chứ không đi xuống?",
     "E points down and q < 0, so the force points up (E hướng xuống, q < 0 nên lực hướng lên)."
    ],
    [
     "Which ions curve more: the slow ones or the fast ones?",
     "Ion chậm hay ion nhanh cong nhiều hơn?",
     "The slow ones (20 m/s): y is inversely proportional to v₀² (ion chậm cong nhiều hơn)."
    ]
   ],
   "lenh": [
    [
     "Search for one product with negative-ion technology and check what the maker says.",
     "Tìm một sản phẩm có công nghệ ion âm và kiểm tra thông tin nhà sản xuất."
    ]
   ],
   "tu": [
    [
     "negative ion",
     "/ˈneɡətɪv ˈaɪən/",
     "ion âm"
    ],
    [
     "air purifier",
     "/eə ˈpjʊərɪfaɪə(r)/",
     "máy lọc không khí"
    ],
    [
     "dehumidifier",
     "/ˌdiːhjuːˈmɪdɪfaɪə(r)/",
     "máy hút ẩm"
    ],
    [
     "neutralise",
     "/ˈnjuːtrəlaɪz/",
     "trung hoà"
    ]
   ],
   "meo": "Theo SGK tr.74–75 (IV.2, Hình 18.7 máy hút ẩm, Em có biết, câu hỏi chùm ion âm) và 3 slide ỨNG DỤNG + bài toán chùm ion trong PowerPoint của thầy (cách tạo ion âm bằng điện áp cao hoặc vật liệu khoáng). PPT ghi các chất ô nhiễm “đều mang điện tích dương” – SGK ghi “thường nhiễm điện dương” → theo SGK. Lời giải trong PPT mất công thức – đã tính lại: a = 6,438·10⁸ m/s²; v₀ = 20 m/s: a/(2v₀²) = 8,05·10⁵ m⁻¹; v₀ = 40 m/s: 2,01·10⁵ m⁻¹. Năng lực số 1.1.NC1b: tìm, lọc thông tin sản phẩm – nhắc học sinh phân biệt quảng cáo với thông tin khoa học."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 4 · HĐ2.5. Tìm hiểu ứng dụng: lái chùm electron",
    "en": "Period 4 · Activity 2.5. Application: steering an electron beam"
   },
   "tieu": {
    "vi": "Kiểm thử một “hệ thống AI” dự báo độ lệch của electron",
    "en": "Testing an “AI system” that predicts how far an electron is deflected"
   },
   "khoi": [
    {
     "p": {
      "vi": "Electron (|q|/m = 1,758·10¹¹ C/kg) bay vào giữa hai bản dài L = 5,0 cm theo phương vuông góc đường sức. “Hệ thống AI giả lập” dự báo độ lệch y khi ra khỏi bản. Mô hình lí thuyết: **y = |q|E·L²/(2m·v₀²)**.",
      "en": "An electron (|q|/m = 1.758 × 10¹¹ C/kg) enters between plates of length L = 5.0 cm, perpendicular to the field lines. A “simulated AI system” predicts the deflection y as it leaves the plates. Theory: **y = |q|E L²/(2m v₀²)**."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "E (V/m)",
        "en": "E (V/m)"
       },
       {
        "vi": "v₀ (m/s)",
        "en": "v₀ (m/s)"
       },
       {
        "vi": "“AI” dự báo y (mm)",
        "en": "“AI” predicts y (mm)"
       },
       {
        "vi": "Em tính y (mm)",
        "en": "Your y (mm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1000",
         "en": "1000"
        },
        {
         "vi": "2,0·10⁷",
         "en": "2.0 × 10⁷"
        },
        {
         "vi": "0,55",
         "en": "0.55"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "2000",
         "en": "2000"
        },
        {
         "vi": "2,0·10⁷",
         "en": "2.0 × 10⁷"
        },
        {
         "vi": "1,10",
         "en": "1.10"
        },
        {
         "vi": "?",
         "en": "?"
        }
       ],
       [
        {
         "vi": "1000",
         "en": "1000"
        },
        {
         "vi": "4,0·10⁷",
         "en": "4.0 × 10⁷"
        },
        {
         "vi": "0,27",
         "en": "0.27"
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
       "vi": "“Hệ thống AI” dự báo sai ở hàng nào, và muốn y = 2,2 mm với v₀ = 2,0·10⁷ m/s thì phải đặt E bằng bao nhiêu?",
       "en": "In which row is the “AI system” wrong, and what E gives y = 2.2 mm with v₀ = 2.0 × 10⁷ m/s?"
      },
      "chon": [
       {
        "vi": "Hàng 2; E = 2000 V/m.",
        "en": "Row 2; E = 2000 V/m."
       },
       {
        "vi": "Hàng 3; E = 4000 V/m.",
        "en": "Row 3; E = 4000 V/m."
       },
       {
        "vi": "Hàng 1; E = 4000 V/m.",
        "en": "Row 1; E = 4000 V/m."
       },
       {
        "vi": "Không hàng nào sai; E = 8000 V/m.",
        "en": "No row is wrong; E = 8000 V/m."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Tính: 0,55 mm; 1,10 mm; 0,137 mm. Hàng 3: v₀ gấp đôi thì y giảm 4 lần (y ∝ 1/v₀²) chứ không giảm 2 lần – “AI” đã dùng nhầm y ∝ 1/v₀. Điều chỉnh tham số: y ∝ E, muốn y tăng từ 0,55 mm lên 2,2 mm (4 lần) thì E = 4·1000 = 4000 V/m.",
       "en": "Calculate: 0.55 mm; 1.10 mm; 0.137 mm. Row 3: doubling v₀ makes y four times smaller (y ∝ 1/v₀²), not two times – the “AI” used y ∝ 1/v₀ by mistake. Tuning: y ∝ E, so to go from 0.55 mm to 2.2 mm (4 times) we need E = 4 × 1000 = 4000 V/m."
      }
     }
    },
    {
     "p": {
      "vi": "**Cải tiến prompt (NLc):** thay “Electron bay trong điện trường thì sao?” bằng “Electron v₀ = 2,0·10⁷ m/s bay vào vuông góc đường sức giữa hai bản dài 5,0 cm, E = 1000 V/m. Bỏ qua trọng lực. Dùng sự tương tự với ném ngang, tính độ lệch y khi ra khỏi bản, trình bày từng bước, có đơn vị.”",
      "en": "**Improving the prompt (NLc):** replace “What happens to an electron in a field?” with “An electron with v₀ = 2.0 × 10⁷ m/s enters at right angles to the field lines between plates 5.0 cm long, E = 1000 V/m. Ignore gravity. Using the analogy with horizontal projectile motion, calculate the deflection y as it leaves the plates, step by step, with units.”"
     }
    }
   ],
   "giang": [
    [
     "Here is an AI system's prediction. Let's test it with the formula.",
     "Đây là dự báo của một hệ thống AI. Cùng kiểm thử bằng công thức."
    ],
    [
     "If the AI is wrong, we find the mistake and tune the parameter.",
     "Nếu AI sai, ta tìm lỗi và điều chỉnh tham số."
    ],
    [
     "A good prompt gives all the data, the units and asks for steps.",
     "Một câu lệnh tốt cho đủ dữ kiện, đơn vị và yêu cầu trình bày từng bước."
    ]
   ],
   "hoiGV": [
    [
     "What rule did the AI use by mistake?",
     "AI đã dùng nhầm quy luật nào?",
     "y inversely proportional to v₀ instead of v₀² (y tỉ lệ nghịch với v₀ thay vì v₀²)."
    ],
    [
     "Besides E, which other parameter could we change to get 2.2 mm?",
     "Ngoài E, có thể chỉnh tham số nào khác để được 2,2 mm?",
     "Halve v₀ to 1.0 × 10⁷ m/s, or double L to 10 cm (giảm v₀ còn một nửa hoặc tăng L gấp đôi)."
    ]
   ],
   "lenh": [
    [
     "Fill in the table with your calculator.",
     "Dùng máy tính cầm tay điền vào bảng."
    ],
    [
     "Rewrite the vague prompt in your notebook.",
     "Viết lại câu lệnh mơ hồ vào vở."
    ]
   ],
   "tu": [
    [
     "deflection",
     "/dɪˈflekʃn/",
     "độ lệch"
    ],
    [
     "tune",
     "/tjuːn/",
     "điều chỉnh (tham số)"
    ],
    [
     "vague",
     "/veɪɡ/",
     "mơ hồ"
    ]
   ],
   "meo": "Hoạt động năng lực số/AI làm được cả khi không có mạng (giấy + máy tính cầm tay), theo Phụ lục III: mục tiêu AI “vận dụng các mô hình AI dự báo để xác định quỹ đạo chuyển động của hạt mang điện và thực hiện các hoạt động kiểm thử hệ thống”; NLd (kiểm thử, điều chỉnh tham số E, v₀ để kết quả khớp mô hình ném ngang), NLc (cải tiến prompt cho chatbot). Số liệu “AI dự báo” do bài giảng đặt ra (hàng 3 sai có chủ ý). Đã tính: 1,758·10¹¹·1000·0,0025/(2·4·10¹⁴) = 5,49·10⁻⁴ m ≈ 0,55 mm; E = 2000: 1,10 mm; v₀ = 4·10⁷: 0,137 mm. Có mạng: cho học sinh gửi prompt đã cải tiến vào chatbot và đối chiếu kết quả với bảng."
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
        "vi": "Đường sức của điện trường đều là những đường thẳng song song, cách đều.",
        "en": "The field lines of a uniform field are straight, parallel and equally spaced.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Giữa hai bản phẳng nhiễm điện trái dấu, vectơ E hướng từ bản âm sang bản dương.",
        "en": "Between two oppositely charged plates, E points from the negative plate to the positive plate.",
        "dung": false,
        "giai": {
         "vi": "Sai. E hướng từ bản dương sang bản âm.",
         "en": "False. E points from the positive plate to the negative plate."
        }
       },
       {
        "vi": "Giữ nguyên U, tăng khoảng cách hai bản lên gấp đôi thì E giảm một nửa.",
        "en": "At the same U, doubling the separation of the plates halves E.",
        "dung": true,
        "giai": {
         "vi": "Đúng: E = U/d.",
         "en": "True: E = U/d."
        }
       },
       {
        "vi": "Electron đặt trong điện trường đều chịu lực điện cùng chiều với E.",
        "en": "An electron in a uniform field feels a force in the same direction as E.",
        "dung": false,
        "giai": {
         "vi": "Sai. q < 0 nên lực ngược chiều E.",
         "en": "False. q < 0, so the force is opposite to E."
        }
       },
       {
        "vi": "Điện tích bay vào vuông góc đường sức: thành phần vận tốc vuông góc với đường sức không đổi.",
        "en": "A charge entering at right angles to the field lines: the velocity component perpendicular to the field lines stays constant.",
        "dung": true,
        "giai": {
         "vi": "Đúng: theo phương đó không có lực.",
         "en": "True: there is no force in that direction."
        }
       },
       {
        "vi": "Quỹ đạo của điện tích bay vào vuông góc đường sức của điện trường đều là đường tròn.",
        "en": "A charge entering a uniform field at right angles to the field lines moves in a circle.",
        "dung": false,
        "giai": {
         "vi": "Sai. Quỹ đạo là một nhánh parabol (lực không đổi về hướng).",
         "en": "False. The path is part of a parabola (the force has a fixed direction)."
        }
       },
       {
        "vi": "Đơn vị V/m tương đương với N/C.",
        "en": "The unit V/m is equivalent to N/C.",
        "dung": true,
        "giai": {
         "vi": "Đúng: hai cách viết đơn vị cường độ điện trường.",
         "en": "True: two ways of writing the unit of field strength."
        }
       },
       {
        "vi": "Ở sát mặt đất, điện trường của Trái Đất hướng thẳng đứng lên trên.",
        "en": "Near the ground, the Earth's electric field points vertically upwards.",
        "dung": false,
        "giai": {
         "vi": "Sai. Hướng thẳng đứng xuống dưới, khoảng 100–200 V/m.",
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
     "Explain the false ones in one sentence.",
     "Giải thích các câu sai bằng một câu."
    ]
   ],
   "hoiGV": [
    [
     "Why is the path not a circle?",
     "Vì sao quỹ đạo không phải đường tròn?",
     "The force always has the same direction; a circle needs a force towards a centre (lực luôn cùng hướng; chuyển động tròn cần lực hướng tâm)."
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
     "equivalent",
     "/ɪˈkwɪvələnt/",
     "tương đương"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): HS trao đổi sản phẩm, nhận xét theo bảng kiểm — Câu tự soạn theo nội dung SGK Bài 18 (khái niệm, E = U/d, chiều lực, quỹ đạo, Em có biết). Câu 6 khắc sâu: điện trường đều → quỹ đạo parabol (học sinh hay nhầm với chuyển động tròn – sẽ gặp ở từ trường, Vật lí 12)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 4 · HĐ4. Vận dụng, tổng kết",
    "en": "Period 4 · Activity 4. Application and summary"
   },
   "tieu": {
    "vi": "Trắc nghiệm nhanh",
    "en": "Quick quiz"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Ở sát mặt đất, vectơ cường độ điện trường hướng thẳng đứng xuống dưới, độ lớn khoảng 150 V/m. Hiệu điện thế giữa một điểm ở độ cao 50 m và mặt đất là",
       "en": "Near the ground, the field points vertically down with a strength of about 150 V/m. The potential difference between a point 50 m high and the ground is"
      },
      "chon": [
       {
        "vi": "750 V.",
        "en": "750 V."
       },
       {
        "vi": "7500 V.",
        "en": "7500 V."
       },
       {
        "vi": "570 V.",
        "en": "570 V."
       },
       {
        "vi": "5700 V.",
        "en": "5700 V."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Coi điện trường gần mặt đất là đều: U = E·d = 150·50 = 7500 V.",
       "en": "Treat the field near the ground as uniform: U = Ed = 150 × 50 = 7500 V."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ba điểm M, N, P trong một điện trường đều, MN = 1 cm, NP = 3 cm. Cường độ điện trường tại M, N, P lần lượt là E_M, E_N, E_P. Chọn phương án đúng.",
       "en": "M, N and P are three points in a uniform field, MN = 1 cm, NP = 3 cm. The field strengths are E_M, E_N, E_P. Choose the correct option."
      },
      "chon": [
       {
        "vi": "E_M > E_N > E_P.",
        "en": "E_M > E_N > E_P."
       },
       {
        "vi": "E_N = 3E_M.",
        "en": "E_N = 3E_M."
       },
       {
        "vi": "E_P = 3E_N.",
        "en": "E_P = 3E_N."
       },
       {
        "vi": "E_M = E_N = E_P.",
        "en": "E_M = E_N = E_P."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Điện trường đều: E như nhau tại mọi điểm, không phụ thuộc khoảng cách.",
       "en": "In a uniform field E is the same at every point, whatever the distances."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một electron (m = 9,1·10⁻³¹ kg) đặt trong điện trường đều E = 5000 V/m. Độ lớn gia tốc của electron là",
       "en": "An electron (m = 9.1 × 10⁻³¹ kg) is in a uniform field E = 5000 V/m. The size of its acceleration is"
      },
      "chon": [
       {
        "vi": "8,8·10¹⁴ m/s².",
        "en": "8.8 × 10¹⁴ m/s²."
       },
       {
        "vi": "8,8·10¹¹ m/s².",
        "en": "8.8 × 10¹¹ m/s²."
       },
       {
        "vi": "1,8·10¹¹ m/s².",
        "en": "1.8 × 10¹¹ m/s²."
       },
       {
        "vi": "5,7·10⁻¹⁵ m/s².",
        "en": "5.7 × 10⁻¹⁵ m/s²."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "a = |q|E/m = 1,6·10⁻¹⁹·5000/9,1·10⁻³¹ ≈ 8,8·10¹⁴ m/s², hướng ngược chiều E.",
       "en": "a = |q|E/m = 1.6 × 10⁻¹⁹ × 5000/9.1 × 10⁻³¹ ≈ 8.8 × 10¹⁴ m/s², opposite to E."
      }
     }
    }
   ],
   "giang": [
    [
     "Three quick questions. Write your answer on the mini-board.",
     "Ba câu hỏi nhanh. Ghi đáp án lên bảng con."
    ],
    [
     "In a uniform field, the distance does not change E.",
     "Trong điện trường đều, khoảng cách không làm thay đổi E."
    ]
   ],
   "hoiGV": [
    [
     "Why is the electron's acceleration so large?",
     "Vì sao gia tốc của electron lớn như vậy?",
     "Its mass is extremely small (khối lượng electron cực nhỏ)."
    ]
   ],
   "lenh": [
    [
     "You have thirty seconds for each question.",
     "Mỗi câu các em có 30 giây."
    ]
   ],
   "tu": [
    [
     "height",
     "/haɪt/",
     "độ cao"
    ],
    [
     "acceleration",
     "/əkˌseləˈreɪʃn/",
     "gia tốc"
    ]
   ],
   "meo": "Câu 1, 2 lấy từ hai câu trắc nghiệm cuối trong PowerPoint của thầy (150 V/m – 50 m: đáp án 7500 V; ba điểm M, N, P: phương án viết bằng công thức bị mất khi đọc – dựng lại 4 phương án, đáp án E_M = E_N = E_P). Câu 1 dùng U = E·d (suy từ E = U/d; hiệu điện thế học kĩ ở Bài 20). Câu 3 theo ví dụ 2 trang tóm tắt (8,8·10¹⁴ m/s² – đã kiểm tra)."
  },
  {
   "phut": 2,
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
        "uniform electric field",
        "điện trường đều"
       ],
       [
        "charged plate",
        "tấm tích điện"
       ],
       [
        "charged particle",
        "hạt mang điện"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "deflect",
        "làm lệch"
       ],
       [
        "parabolic path",
        "quỹ đạo parabol"
       ],
       [
        "cathode-ray tube",
        "ống phóng tia điện tử"
       ],
       [
        "fluorescent screen",
        "màn huỳnh quang"
       ],
       [
        "negative ion",
        "ion âm"
       ],
       [
        "horizontal projectile motion",
        "chuyển động ném ngang"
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
     "What is the Vietnamese for “charged particle”?",
     "“Charged particle” tiếng Việt là gì?",
     "Hạt mang điện."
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
   "meo": "Theo tài liệu tập huấn: kiểm tra nhanh từ vựng cuối bài – 6 cặp đầu là bảng từ slide 4 (3 từ của Bộ + 3 từ thêm), 4 cặp thêm từ bài học. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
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
       "vi": "Điện trường đều là điện trường mà cường độ điện trường tại mọi điểm bằng nhau về độ lớn, giống nhau về phương và chiều; đường sức là những đường thẳng song song, cách đều.",
       "en": "A uniform field has the same strength and direction at every point; its field lines are straight, parallel and equally spaced."
      },
      {
       "vi": "Điện trường giữa hai bản phẳng nhiễm điện trái dấu đặt song song là điện trường đều: E = U/d; E̅ vuông góc với bản, hướng từ bản dương sang bản âm.",
       "en": "The field between two parallel, oppositely charged plates is uniform: E = U/d; E is perpendicular to the plates, from positive to negative."
      },
      {
       "vi": "Lực điện F̅ = qE̅: q > 0 cùng chiều E̅, q < 0 ngược chiều E̅.",
       "en": "Electric force F = qE: along E for q > 0, opposite to E for q < 0."
      },
      {
       "vi": "Điện tích bay vào vuông góc đường sức: vận tốc theo phương song song với đường sức thay đổi, theo phương vuông góc không đổi; quỹ đạo là một nhánh parabol, tương tự ném ngang.",
       "en": "A charge entering at right angles to the field lines: the velocity component along the field changes, the perpendicular component stays constant; the path is part of a parabola, like a horizontal throw."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: có – vùng giữa hai bản phẳng song song nhiễm điện trái dấu (xa mép bản) là điện trường đều.",
      "en": "Back to the warm-up: yes – the region between two parallel, oppositely charged plates (away from the edges) has a uniform field."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: E equals U over d, and a charge crossing the field follows a parabola.",
     "Cùng tổng kết. Nhớ: E bằng U chia d, và điện tích bay ngang qua điện trường có quỹ đạo parabol."
    ]
   ],
   "hoiGV": [
    [
     "Two plates are 5 mm apart with U = 50 V. What is E?",
     "Hai bản cách nhau 5 mm, U = 50 V. E bằng bao nhiêu?",
     "E = 50/0.005 = 10⁴ V/m."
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
   "meo": "Theo mục “Em đã học” SGK tr.75 và các slide kết luận trong PowerPoint của thầy. Phiếu ra lớp (khbd.clil.danhGia.exit): 3 câu – hoàn thành câu về đường sức, tính E (5 mm, 50 V → 10⁴ V/m), electron lệch về bản dương theo quỹ đạo parabol."
  },
  {
   "phut": 1,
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
       "vi": "Xem lại kiến thức Bài 18; làm bài tập Sách bài tập Vật lí 11 Bài 18 và đề luyện tập Bài 18 trên trang; hoàn thành Worksheet 18.",
       "en": "Review Lesson 18; do the Physics 11 workbook exercises for Lesson 18, the Lesson 18 practice test on the website and Worksheet 18."
      },
      {
       "vi": "**Sản phẩm số (3.1.NC1b):** làm sơ đồ tư duy hoặc 3–4 slide giải thích sự tương đồng giữa chuyển động của điện tích trong điện trường đều và vật ném ngang.",
       "en": "**Digital product (3.1.NC1b):** make a mind map or 3–4 slides explaining the similarity between a charge in a uniform field and a horizontally thrown object."
      },
      {
       "vi": "**AI (NLc):** viết prompt cho chatbot giải bài chùm ion âm (slide 17); so sánh kết quả với lời giải trên lớp; sửa prompt nếu AI trả lời sai hoặc thiếu đơn vị.",
       "en": "**AI (NLc):** write a prompt asking a chatbot to solve the negative-ion problem (slide 17); compare its answer with the class solution; improve the prompt if the AI is wrong or forgets units."
      },
      {
       "vi": "Chuẩn bị Bài 19. Thế năng điện.",
       "en": "Prepare Lesson 19. Electric potential energy."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make a mind map and test an AI chatbot with the ion problem.",
     "Về nhà, làm sơ đồ tư duy và kiểm thử chatbot AI với bài toán chùm ion."
    ],
    [
     "Next time: electric potential energy.",
     "Buổi sau: thế năng điện."
    ]
   ],
   "hoiGV": [
    [
     "What will you compare in your mind map?",
     "Sơ đồ tư duy của em sẽ so sánh những gì?",
     "Force, acceleration, initial velocity and path (lực, gia tốc, vận tốc đầu, quỹ đạo)."
    ]
   ],
   "lenh": [
    [
     "Share your mind map with the class next lesson.",
     "Chia sẻ sơ đồ tư duy với lớp ở buổi sau."
    ]
   ],
   "tu": [
    [
     "mind map",
     "/ˈmaɪnd mæp/",
     "sơ đồ tư duy"
    ],
    [
     "chatbot",
     "/ˈtʃætbɒt/",
     "chatbot, trợ lý trò chuyện"
    ],
    [
     "electric potential energy",
     "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
     "thế năng điện"
    ]
   ],
   "meo": "Theo slide “Hướng dẫn về nhà” trong PowerPoint của thầy (xem lại Bài 18, hoàn thành nhiệm vụ vận dụng, xem trước Bài 19) + nhiệm vụ năng lực số 3.1.NC1b và NLc theo Phụ lục III."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 19. Thế năng điện.",
      "en": "See you in Lesson 19. Electric potential energy."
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
     "Các em dọn bàn gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
