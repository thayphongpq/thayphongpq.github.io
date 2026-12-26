/* Bài giảng song ngữ – Bài 17. Khái niệm điện trường – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (19/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai17.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng q₁ = 5 nC: E = 9·10⁹·5·10⁻⁹/r² = 45/r² (r tính bằng m) → r = 2 cm: 1,125·10⁵ V/m; 4 cm: 2,81·10⁴; 6 cm: 1,25·10⁴; 8 cm: 7,03·10³; E·r² = 45 V·m. Chồng chất: q₁ = 5 nC ở −4 cm, q₂ = −5 nC ở +4 cm, M ở gốc: mỗi E = 2,81·10⁴ V/m cùng chiều → 5,6·10⁴ V/m; q₂ = +5 nC → E = 0. Ví dụ: Q = 8 nC, r = 3 cm → E = 9·10⁹·8·10⁻⁹/(0,03)² = 8,0·10⁴ V/m; F lên q = 2 nC: 1,6·10⁻⁴ N (AI sai: r = 3 không đổi sang m → 8 V/m). Không khí bị đánh thủng ở khoảng 3·10⁶ V/m.
   Bài cũ vl11-bai17 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai17-moi",
 "tomTat": "../#/bai/bai-17-khai-niem-dien-truong",
 "tieuDe": {
  "vi": "Bài 17. Khái niệm điện trường (khung Góc Lý Tin)",
  "en": "Lesson 17. The electric field (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 20–21 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Thước nhựa hoặc lược nhựa, mảnh vải khô hoặc tóc khô; vòi nước chảy thành tia nhỏ; vụn giấy.",
     "en": "A plastic ruler or comb, a dry cloth or dry hair; a tap running a thin stream of water; small bits of paper."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về lực tác dụng không cần tiếp xúc; nêu dự đoán.",
     "en": "Spark curiosity about non-contact forces; make a prediction."
    },
    "noiDung": {
     "vi": "Thí nghiệm thước nhựa uốn cong tia nước; câu hỏi dự đoán.",
     "en": "Plastic ruler bending a water stream; prediction question."
    },
    "sanPham": {
     "vi": "Dự đoán của nhóm.",
     "en": "Each group's prediction."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 1–6): làm thí nghiệm, hỏi vì sao thước không chạm mà vẫn kéo được nước, yêu cầu dự đoán.",
      "en": "T sets the task (slides 1–6): do the demo, ask why the ruler pulls the water without touching and ask for a prediction.",
      "noi": [
       [
        "Watch the water. I do not touch it.",
        "Xem dòng nước, thầy không chạm."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS quan sát, thảo luận nhóm, ghi dự đoán.",
      "en": "Ss observe, discuss and write a prediction.",
      "noi": [
       [
        "Discuss in your group.",
        "Thảo luận nhóm."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 nhóm nêu dự đoán.",
      "en": "2–3 groups give their prediction.",
      "noi": [
       [
        "I predict that… because…",
        "Em dự đoán… vì…"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV giới thiệu khái niệm điện trường, chưa kết luận dự đoán.",
      "en": "T introduces the idea of a field without judging the predictions.",
      "noi": [
       [
        "We will measure it.",
        "Ta sẽ đo."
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
     "vi": "Đo E theo r trên mô phỏng.",
     "en": "Measure E against r on the simulation."
    },
    "noiDung": {
     "vi": "Mô phỏng 3D vl11-dien-truong; bảng số liệu.",
     "en": "3D simulation vl11-dien-truong; data table."
    },
    "sanPham": {
     "vi": "Bảng 4 cặp (r, E) và E·r².",
     "en": "A table of 4 pairs (r, E) and E·r²."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 7–8): hướng dẫn đặt q₁ = 5 nC, M trên trục, đổi x để r = 2, 4, 6, 8 cm.",
      "en": "T sets the task (slides 7–8): show how to set q₁ = 5 nC, M on the axis and change x for r = 2, 4, 6, 8 cm.",
      "noi": [
       [
        "Move M away from the charge.",
        "Đưa M ra xa điện tích."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm đo, ghi bảng, tính E·r².",
      "en": "Groups measure, fill in the table and work out E·r².",
      "noi": [
       [
        "Record four readings.",
        "Ghi bốn số đo."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm đọc bảng; các nhóm so sánh.",
      "en": "One group reads its table; others compare.",
      "noi": [
       [
        "E falls to a quarter.",
        "E giảm còn một phần tư."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: E·r² không đổi.",
      "en": "T concludes: E·r² is constant.",
      "noi": [
       [
        "E times r squared is constant.",
        "E nhân r bình phương không đổi."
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
     10
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Dùng bảng tính biến đổi dữ liệu, vẽ đồ thị E – 1/r², đánh giá sai số.",
     "en": "Use a spreadsheet to transform data, plot E – 1/r² and judge uncertainty."
    },
    "noiDung": {
     "vi": "Cột 1/r², E·r², đồ thị, đường xu hướng; câu hỏi sai số.",
     "en": "Columns 1/r² and E·r², graphs, trendline; uncertainty question."
    },
    "sanPham": {
     "vi": "Đồ thị và hệ số góc 45 V·m.",
     "en": "Graphs and a gradient of 45 V·m."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 9–10): yêu cầu nhập số liệu, vẽ hai đồ thị, thêm đường xu hướng.",
      "en": "T sets the task (slides 9–10): ask Ss to enter data, plot two graphs and add a trendline.",
      "noi": [
       [
        "Add a column for one over r squared.",
        "Thêm cột 1/r²."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm làm trên máy hoặc giấy kẻ ô.",
      "en": "Groups work on devices or graph paper.",
      "noi": [
       [
        "Is it a straight line?",
        "Có phải đường thẳng không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trình bày hệ số góc và so với k·q.",
      "en": "Groups present the gradient and compare it with k·q.",
      "noi": [
       [
        "The gradient is forty-five.",
        "Hệ số góc là 45."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: E tỉ lệ nghịch với r² trong phạm vi sai số.",
      "en": "T concludes: E is inversely proportional to r² within the uncertainty.",
      "noi": [
       [
        "Real data scatter a little.",
        "Số liệu thật dao động một chút."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Kiến thức: cường độ điện trường, đường sức, nguyên lí chồng chất",
     "en": "Explain: field strength, field lines and superposition"
    },
    "slide": [
     11,
     12
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu khái niệm, công thức, đường sức, chồng chất song ngữ.",
     "en": "State the concepts, formula, field lines and superposition in both languages."
    },
    "noiDung": {
     "vi": "Định nghĩa E = F/q, E = k|Q|/r², đường sức, chồng chất; ví dụ Q = 8 nC.",
     "en": "E = F/q, E = k|Q|/r², field lines, superposition; the Q = 8 nC example."
    },
    "sanPham": {
     "vi": "Vở ghi, ví dụ E = 8,0·10⁴ V/m, F = 1,6·10⁻⁴ N.",
     "en": "Notes and the example E = 8.0·10⁴ V/m, F = 1.6·10⁻⁴ N."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 11–12): yêu cầu phát biểu quy luật từ số liệu, thử chồng chất trên mô phỏng.",
      "en": "T sets the task (slides 11–12): ask Ss to state the rule from their data and try superposition on the simulation.",
      "noi": [
       [
        "What is the rule from your data?",
        "Từ số liệu, quy luật là gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "HS phát biểu, nói tiếng Anh theo cặp, giải ví dụ.",
      "en": "Ss state it, say it in English in pairs and solve the example.",
      "noi": [
       [
        "Say the definition in English.",
        "Nói định nghĩa bằng tiếng Anh."
       ]
      ]
     },
     "baoCao": {
      "vi": "2 HS phát biểu tiếng Anh; 1 HS giải trên bảng.",
      "en": "2 Ss state it in English; 1 S solves on the board.",
      "noi": [
       [
        "Field lines never cross.",
        "Đường sức không cắt nhau."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt kiến thức, nhấn mạnh đổi cm sang m.",
      "en": "T sums up and stresses changing cm to m.",
      "noi": [
       [
        "Change centimetres to metres first.",
        "Đổi cm sang m trước."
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
     13,
     13
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Đánh giá, sửa lời giải sai của AI.",
     "en": "Judge and correct a wrong AI solution."
    },
    "noiDung": {
     "vi": "Lời giải AI không đổi cm sang m (8 V/m).",
     "en": "An AI solution that does not change cm to m (8 V/m)."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, lời giải sửa, câu lệnh mới.",
     "en": "The mistake named, the corrected solution and a new prompt."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 13–13): chiếu lời giải AI, hỏi đúng hay sai.",
      "en": "T sets the task (slides 13–13): show the AI solution and ask if it is right.",
      "noi": [
       [
        "Is this answer right or wrong?",
        "Câu trả lời đúng hay sai?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm tìm lỗi, kiểm tra bằng mô phỏng, viết câu lệnh.",
      "en": "Groups find the mistake, check on the simulation and write a prompt.",
      "noi": [
       [
        "Check the units.",
        "Kiểm tra đơn vị."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm nêu lỗi và câu lệnh.",
      "en": "Groups say the mistake and read their prompt.",
      "noi": [
       [
        "The AI forgot to change centimetres to metres.",
        "AI quên đổi cm sang m."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: kiểm tra đơn vị, so với công cụ khác.",
      "en": "T concludes: check units and compare with another tool.",
      "noi": [
       [
        "We compare with the simulation.",
        "Ta so với mô phỏng."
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
     14,
     18
    ],
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào tia sét, lọc bụi, màn hình cảm ứng; củng cố từ vựng.",
     "en": "Practise and apply to lightning, dust filters and touch screens; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, trò chơi ghép thẻ, phiếu ra lớp.",
     "en": "Practice questions, real-life examples, card game, exit ticket."
    },
    "sanPham": {
     "vi": "Câu trả lời, phiếu ra lớp.",
     "en": "Answers and exit tickets."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhiệm vụ (slide 14–18): giao câu luyện tập, câu thảo luận, trò chơi, phiếu ra lớp.",
      "en": "T sets the task (slides 14–18): set the practice, the discussion, the game and the exit ticket.",
      "noi": [
       [
        "Try on your own first.",
        "Tự làm trước."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân, thảo luận cặp, chơi theo đội.",
      "en": "Ss work alone, discuss in pairs and play in teams.",
      "noi": [
       [
        "Why is it dangerous under a tall tree?",
        "Vì sao dưới cây cao nguy hiểm?"
       ]
      ]
     },
     "baoCao": {
      "vi": "HS trả lời, nộp phiếu.",
      "en": "Ss answer and hand in exit tickets.",
      "noi": [
       [
        "The field is strongest at the top.",
        "Điện trường mạnh nhất ở ngọn."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhận xét, nhắc an toàn khi có giông, giao đề tự luyện.",
      "en": "T gives feedback, reminds Ss about thunderstorm safety and sets the practice test.",
      "noi": [
       [
        "Hand in your exit ticket.",
        "Nộp phiếu ra lớp."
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
      "vi": "Vật lí 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Thí nghiệm thật trên lớp → đo E theo r trên mô phỏng 3D → tự rút ra E = k|Q|/r² → kiểm chứng, phản biện cùng AI",
      "en": "A real classroom experiment → measure E against r on a 3D simulation → find E = k|Q|/r² yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we find out how a charge can push or pull without touching.",
     "Chào cả lớp. Hôm nay ta tìm hiểu vì sao điện tích đẩy, hút được mà không cần chạm vào."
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
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (19/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-dien-truong (q₁ đặt ở x = −4 cm, q₂ ở x = +4 cm, k = 9·10⁹ N·m²/C²). Bài này chưa có video thật phù hợp, nên phần khởi động là thí nghiệm GV làm trên lớp. Bài cũ (vl11-bai17) vẫn giữ để so sánh."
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
       "vi": "**Giải thích** vì sao điện tích tác dụng lực lên nhau dù không chạm: mỗi điện tích tạo ra điện trường.",
       "en": "**Explain** why charges exert forces without touching: every charge creates an electric field."
      },
      {
       "vi": "**Đo E theo khoảng cách r trên mô phỏng**, tính E·r², vẽ đồ thị E – 1/r² bằng bảng tính.",
       "en": "**Measure E against distance r on the simulation**, work out E·r² and plot E – 1/r² in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định nghĩa cường độ điện trường, E = k|Q|/r², đặc điểm đường sức, nguyên lí chồng chất.",
       "en": "**State in Vietnamese and in English** the definition of field strength, E = k|Q|/r², the features of field lines and the superposition principle."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, sửa lại, nói được vì sao.",
       "en": "**Judge a solution written by AI**: find the mistake, correct it and say why."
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
         "vi": "Xem thước nhựa uốn cong dòng nước; dự đoán",
         "en": "Watch a plastic ruler bend a stream of water; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo E theo r trên mô phỏng 3D của trang",
         "en": "Measure E against r on the site's 3D simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: E·r², đồ thị E – 1/r²",
         "en": "Spreadsheet: E·r², E – 1/r² graph"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Cường độ điện trường, đường sức, chồng chất",
         "en": "Field strength, field lines, superposition"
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
         "vi": "Đề có lời giải trên trang, tia sét, máy lọc bụi",
         "en": "Practice test with solutions on the site, lightning, dust filters"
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
         "vi": "electric field",
         "en": "electric field"
        },
        {
         "vi": "/ɪˈlektrɪk fiːld/",
         "en": "/ɪˈlektrɪk fiːld/"
        },
        {
         "vi": "điện trường",
         "en": "điện trường"
        }
       ],
       [
        {
         "vi": "electric field strength",
         "en": "electric field strength"
        },
        {
         "vi": "/ɪˈlektrɪk fiːld streŋθ/",
         "en": "/ɪˈlektrɪk fiːld streŋθ/"
        },
        {
         "vi": "cường độ điện trường",
         "en": "cường độ điện trường"
        }
       ],
       [
        {
         "vi": "electric field lines",
         "en": "electric field lines"
        },
        {
         "vi": "/ɪˈlektrɪk fiːld laɪnz/",
         "en": "/ɪˈlektrɪk fiːld laɪnz/"
        },
        {
         "vi": "đường sức điện",
         "en": "đường sức điện"
        }
       ],
       [
        {
         "vi": "charged sphere",
         "en": "charged sphere"
        },
        {
         "vi": "/tʃɑːdʒd sfɪə(r)/",
         "en": "/tʃɑːdʒd sfɪə(r)/"
        },
        {
         "vi": "quả cầu tích điện",
         "en": "quả cầu tích điện"
        }
       ],
       [
        {
         "vi": "test charge (thêm)",
         "en": "test charge (thêm)"
        },
        {
         "vi": "/test tʃɑːdʒ/",
         "en": "/test tʃɑːdʒ/"
        },
        {
         "vi": "điện tích thử",
         "en": "điện tích thử"
        }
       ],
       [
        {
         "vi": "superposition principle (thêm)",
         "en": "superposition principle (thêm)"
        },
        {
         "vi": "/ˌsuːpəpəˈzɪʃn ˈprɪnsəpl/",
         "en": "/ˌsuːpəpəˈzɪʃn ˈprɪnsəpl/"
        },
        {
         "vi": "nguyên lí chồng chất",
         "en": "nguyên lí chồng chất"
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
     "electric field",
     "/ɪˈlektrɪk fiːld/",
     "điện trường"
    ],
    [
     "electric field strength",
     "/ɪˈlektrɪk fiːld streŋθ/",
     "cường độ điện trường"
    ],
    [
     "electric field lines",
     "/ɪˈlektrɪk fiːld laɪnz/",
     "đường sức điện"
    ],
    [
     "charged sphere",
     "/tʃɑːdʒd sfɪə(r)/",
     "quả cầu tích điện"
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
    "vi": "Thí nghiệm thật: thước nhựa uốn cong dòng nước",
    "en": "Real experiment: a plastic ruler bends a stream of water"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "GV cọ xát thước nhựa vào vải khô (hoặc tóc khô) khoảng 10 lần.",
       "en": "The teacher rubs a plastic ruler on a dry cloth (or dry hair) about 10 times."
      },
      {
       "vi": "Đưa thước lại gần (không chạm) một tia nước nhỏ và các vụn giấy.",
       "en": "Bring the ruler close to (not touching) a thin stream of water and some bits of paper."
      },
      {
       "vi": "Quan sát: tia nước cong về phía thước, vụn giấy nhảy lên.",
       "en": "Observe: the water bends towards the ruler and the paper jumps up."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Thước không chạm vào nước mà vẫn kéo được nước. Điều này cho thấy",
       "en": "The ruler does not touch the water but still pulls it. This shows that"
      },
      "chon": [
       {
        "vi": "quanh thước tích điện có một “vùng ảnh hưởng” tác dụng lực lên vật khác.",
        "en": "around the charged ruler there is a “region of influence” that exerts forces on other objects."
       },
       {
        "vi": "không khí bị thước hút về.",
        "en": "the air is sucked towards the ruler."
       },
       {
        "vi": "nước có từ tính.",
        "en": "water is magnetic."
       },
       {
        "vi": "lực chỉ xuất hiện khi hai vật chạm nhau.",
        "en": "forces appear only when objects touch."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Vùng không gian ấy là điện trường. Hôm nay ta đo xem điện trường mạnh yếu thế nào theo khoảng cách.",
       "en": "That region of space is an electric field. Today we measure how its strength changes with distance."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the water. I do not touch it.",
     "Các em xem dòng nước. Thầy không chạm vào nó."
    ]
   ],
   "hoiGV": [
    [
     "Does the effect get stronger when the ruler is closer?",
     "Thước càng gần thì tác dụng mạnh hơn không?",
     "Có: tia nước cong nhiều hơn khi thước gần hơn."
    ]
   ],
   "meo": "Làm khi trời khô; ngày nồm ẩm thí nghiệm khó thành công, có thể dùng bóng bay cọ vào tóc."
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
      "vi": "Điện trường của một điện tích điểm Q mạnh hay yếu tại điểm M cách Q một khoảng r. Khi r tăng gấp đôi thì E",
      "en": "The field of a point charge Q at point M, a distance r away. When r doubles, E"
     }
    },
    {
     "ds": [
      {
       "vi": "A. giảm 2 lần.",
       "en": "A. halves."
      },
      {
       "vi": "B. giảm 4 lần.",
       "en": "B. falls to a quarter."
      },
      {
       "vi": "C. không đổi.",
       "en": "C. stays the same."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Ghi dự đoán vào phiếu. Bước 2 sẽ cho biết nhóm nào đúng.",
      "en": "Write your prediction on the worksheet. Step 2 will show which group is right."
     }
    }
   ],
   "giang": [
    [
     "I predict that… because…",
     "Em dự đoán rằng… vì…"
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm một phút."
    ]
   ],
   "meo": "Gợi nhớ định luật Coulomb ở bài trước nếu lớp chưa đoán được. Đáp án B."
  },
  {
   "phut": 12,
   "hd": {
    "vi": "2. Khám phá · Explore",
    "en": "2. Explore"
   },
   "tieu": {
    "vi": "Đo cường độ điện trường trên mô phỏng 3D",
    "en": "Measure the field strength on the 3D simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Điện trường của điện tích điểm (mô phỏng 3D của Góc Lý Tin)",
       "en": "Field of point charges (Góc Lý Tin 3D simulation)"
      },
      "url": "../mo-phong/vl11-dien-truong.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "19/12/2026: mở thử trên trang; q₁ = 5 nC, r = 6 cm cho E = 1,25·10⁴ V/m, khớp k|q|/r²",
      "ds": [
       {
        "vi": "Chỉ dùng q₁ = 5,0 nC (q₁ nằm ở x = −4 cm). Đặt M trên trục: y = 0.",
        "en": "Use q₁ = 5.0 nC only (q₁ sits at x = −4 cm). Put M on the axis: y = 0."
       },
       {
        "vi": "Đặt x = −2; 0; 2; 4 cm để r = 2; 4; 6; 8 cm. Mỗi lần bấm Ghi số đo.",
        "en": "Set x = −2, 0, 2 and 4 cm so that r = 2, 4, 6 and 8 cm. Press Record reading each time."
       },
       {
        "vi": "Xoay hình 3D: quan sát đường sức và vectơ E tại M.",
        "en": "Rotate the 3D view: look at the field lines and the vector E at M."
       },
       {
        "vi": "Máy yếu: bấm Xem 2D.",
        "en": "Slow device: press 2D view."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Move point M away from the charge and record E.",
     "Đưa điểm M ra xa điện tích và ghi E."
    ]
   ],
   "lenh": [
    [
     "Record four readings, please.",
     "Các em ghi bốn số đo."
    ]
   ],
   "meo": "Mô phỏng tính E đúng theo k|q|/r² (k = 9·10⁹). Nhắc học sinh đổi r sang mét khi tính kiểm tra."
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
        "vi": "r (cm)",
        "en": "r (cm)"
       },
       {
        "vi": "E (V/m)",
        "en": "E (V/m)"
       },
       {
        "vi": "E·r² (V·m)",
        "en": "E·r² (V·m)"
       }
      ],
      "hang": [
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "1,125·10⁵",
         "en": "1.125·10⁵"
        },
        {
         "vi": "45",
         "en": "45"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "2,81·10⁴",
         "en": "2.81·10⁴"
        },
        {
         "vi": "45",
         "en": "45"
        }
       ],
       [
        {
         "vi": "6",
         "en": "6"
        },
        {
         "vi": "1,25·10⁴",
         "en": "1.25·10⁴"
        },
        {
         "vi": "45",
         "en": "45"
        }
       ],
       [
        {
         "vi": "8",
         "en": "8"
        },
        {
         "vi": "7,03·10³",
         "en": "7.03·10³"
        },
        {
         "vi": "45",
         "en": "45"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu với q₁ = 5,0 nC (E·r² tính với r đổi ra mét).",
      "en": "Sample readings with q₁ = 5.0 nC (E·r² worked out with r in metres)."
     }
    }
   ],
   "giang": [
    [
     "When r doubles from two to four, what happens to E?",
     "Khi r tăng gấp đôi từ 2 lên 4 thì E thế nào?"
    ]
   ],
   "hoiGV": [
    [
     "Is E·r constant too?",
     "E·r có không đổi không?",
     "Không: 2250 rồi 1125 V; chỉ E·r² không đổi."
    ]
   ],
   "meo": "Cho học sinh tính cả E·r để loại dự đoán A."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Đồ thị E – r và E – 1/r² bằng bảng tính",
    "en": "Plot E – r and E – 1/r² in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập r (m) và E vào Google Trang tính hoặc Excel. Thêm cột 1/r² và cột E·r².",
       "en": "Enter r (m) and E in Google Sheets or Excel. Add columns 1/r² and E·r²."
      },
      {
       "vi": "Vẽ E theo r: đường cong giảm nhanh. Vẽ E theo 1/r²: có phải đường thẳng qua gốc?",
       "en": "Plot E against r: a curve that falls fast. Plot E against 1/r²: is it a straight line through the origin?"
      },
      {
       "vi": "Thêm đường xu hướng tuyến tính qua gốc cho đồ thị E – 1/r², đọc hệ số góc.",
       "en": "Add a linear trendline through the origin to the E – 1/r² graph and read its gradient."
      },
      {
       "vi": "So hệ số góc với k·q = 9·10⁹ · 5·10⁻⁹.",
       "en": "Compare the gradient with k·q = 9·10⁹ × 5·10⁻⁹."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: E = 45·(1/r²); hệ số góc 45 V·m đúng bằng k·q = 45 V·m.",
      "en": "Sample result: E = 45 × (1/r²); the gradient 45 V·m equals k·q = 45 V·m."
     }
    }
   ],
   "giang": [
    [
     "The graph of E against one over r squared is a straight line.",
     "Đồ thị E theo một chia r bình phương là đường thẳng."
    ]
   ],
   "tu": [
    [
     "inverse square",
     "/ˌɪnvɜːs ˈskweə/",
     "tỉ lệ nghịch với bình phương"
    ]
   ],
   "meo": "Năng lực số 3.1.NC1a, 1.3.NC1a: biến đổi dữ liệu (1/r²) để đưa về đường thẳng."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Khi số liệu là đo thật",
    "en": "When the data are real measurements"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Một nhóm đo bằng cảm biến thật được E·r² lần lượt 44, 46, 45, 43 V·m. Kết luận hợp lí nhất?",
       "en": "A group measuring with a real sensor got E·r² = 44, 46, 45 and 43 V·m. What is the most reasonable conclusion?"
      },
      "chon": [
       {
        "vi": "E·r² không đổi trong phạm vi sai số khoảng ± 4 %.",
        "en": "E·r² is constant within an uncertainty of about ± 4 %."
       },
       {
        "vi": "E tỉ lệ nghịch với r.",
        "en": "E is inversely proportional to r."
       },
       {
        "vi": "Định luật sai.",
        "en": "The law is wrong."
       },
       {
        "vi": "Phải bỏ hết số liệu.",
        "en": "All the data must be thrown away."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Các giá trị dao động quanh 45 không theo một chiều, độ lệch nhỏ: đó là sai số đo, không phải quy luật khác.",
       "en": "The values scatter around 45 with no trend and only small gaps: that is measurement uncertainty, not a different law."
      }
     }
    }
   ],
   "giang": [
    [
     "Real data always scatter a little.",
     "Số liệu thật luôn dao động một chút."
    ]
   ],
   "meo": "Năng lực số 5.2.NC1b: phân biệt sai số ngẫu nhiên và quy luật."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điện trường và cường độ điện trường",
    "en": "Electric field and field strength"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện trường là môi trường bao quanh điện tích, tác dụng lực điện lên điện tích khác đặt trong nó.",
       "en": "An electric field is the region around a charge where another charge feels an electric force."
      },
      {
       "vi": "Cường độ điện trường E = F/q (V/m). Của điện tích điểm Q trong chân không: E = k|Q|/r², k = 9·10⁹ N·m²/C².",
       "en": "Field strength E = F/q (V/m). For a point charge Q in a vacuum: E = k|Q|/r², with k = 9·10⁹ N·m²/C²."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Vectơ E hướng ra xa Q nếu Q > 0, hướng về Q nếu Q < 0. Lực lên điện tích q: F = qE (q > 0 cùng chiều E, q < 0 ngược chiều).",
       "en": "E points away from Q if Q > 0 and towards Q if Q < 0. The force on charge q is F = qE (same direction as E for q > 0, opposite for q < 0)."
      },
      {
       "vi": "Đường sức điện: đi ra từ điện tích dương, đi vào điện tích âm, không cắt nhau; chỗ đường sức dày thì E lớn.",
       "en": "Field lines start on positive charges and end on negative charges, never cross, and are closer together where E is larger."
      },
      {
       "vi": "Nguyên lí chồng chất: E tại M bằng tổng vectơ các E do từng điện tích gây ra.",
       "en": "Superposition: E at M is the vector sum of the fields from each charge."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "The field strength falls with the square of the distance.",
     "Cường độ điện trường giảm theo bình phương khoảng cách."
    ]
   ],
   "lenh": [
    [
     "Say the definition of field strength in English.",
     "Nói định nghĩa cường độ điện trường bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "field line",
     "/fiːld laɪn/",
     "đường sức"
    ],
    [
     "vector sum",
     "/ˈvektə sʌm/",
     "tổng vectơ"
    ]
   ],
   "meo": "Nhắc lại dự đoán bước 1: đáp án B (giảm 4 lần)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Chồng chất điện trường trên mô phỏng và ví dụ",
    "en": "Superposition on the simulation and a worked example"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Trên mô phỏng: bật Thêm điện tích q₂. q₁ = 5 nC (x = −4 cm), q₂ = −5 nC (x = +4 cm), đặt M ở gốc: E = 5,6·10⁴ V/m.",
       "en": "On the simulation: tick Add charge q₂. q₁ = 5 nC (x = −4 cm), q₂ = −5 nC (x = +4 cm), put M at the origin: E = 5.6·10⁴ V/m."
      },
      {
       "vi": "Đổi q₂ = +5 nC: E tại gốc bằng 0. Vì sao?",
       "en": "Change q₂ to +5 nC: E at the origin is 0. Why?"
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Ví dụ: Q = 8 nC, M cách Q 3 cm. E = 9·10⁹ · 8·10⁻⁹ / (0,03)² = 8,0·10⁴ V/m. Đặt q = 2 nC tại M: F = qE = 2·10⁻⁹ · 8,0·10⁴ = 1,6·10⁻⁴ N.",
      "en": "Example: Q = 8 nC, M is 3 cm from Q. E = 9·10⁹ × 8·10⁻⁹ / (0.03)² = 8.0·10⁴ V/m. Put q = 2 nC at M: F = qE = 2·10⁻⁹ × 8.0·10⁴ = 1.6·10⁻⁴ N."
     }
    }
   ],
   "giang": [
    [
     "With two equal charges of opposite sign, the fields add up in the middle.",
     "Hai điện tích bằng nhau trái dấu thì ở giữa hai điện trường cộng lại."
    ]
   ],
   "hoiGV": [
    [
     "Why is E zero between two equal positive charges?",
     "Vì sao E bằng 0 ở giữa hai điện tích dương bằng nhau?",
     "Hai vectơ bằng nhau, ngược chiều nên triệt tiêu."
    ]
   ],
   "meo": "Viết ba bước Đổi đơn vị → Áp dụng công thức → Kiểm tra lên góc bảng."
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
      "vi": "Hỏi chatbot ví dụ trên, nó trả lời: “E = k|Q|/r² = 9·10⁹ · 8·10⁻⁹ / 3² = 8 V/m.”",
      "en": "Asked the example above, a chatbot answered: “E = k|Q|/r² = 9·10⁹ × 8·10⁻⁹ / 3² = 8 V/m.”"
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
        "vi": "Không đổi 3 cm sang 0,03 m.",
        "en": "It did not change 3 cm to 0.03 m."
       },
       {
        "vi": "Dùng sai hằng số k.",
        "en": "It used the wrong constant k."
       },
       {
        "vi": "Quên bình phương r.",
        "en": "It forgot to square r."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Với r = 0,03 m, E = 8,0·10⁴ V/m, lớn gấp 10⁴ lần. Kiểm tra nhanh: mô phỏng cho q = 5 nC ở 6 cm đã là 1,25·10⁴ V/m, nên 8 V/m ở 3 cm là vô lí.",
       "en": "With r = 0.03 m, E = 8.0·10⁴ V/m, 10⁴ times larger. Quick check: the simulation gives 1.25·10⁴ V/m for 5 nC at 6 cm, so 8 V/m at 3 cm makes no sense."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: so đáp số với mô phỏng (đặt q₁ = 8 nC, r = 3 cm), rồi viết câu lệnh yêu cầu AI ghi rõ đơn vị từng bước.",
      "en": "Task: compare with the simulation (set q₁ = 8 nC, r = 3 cm), then write a prompt asking the AI to show the units at every step."
     }
    }
   ],
   "giang": [
    [
     "Check the units and compare with the simulation.",
     "Kiểm tra đơn vị và so với mô phỏng."
    ]
   ],
   "meo": "AI NLa, NLc: hiểu AI có thể sai đơn vị; kiểm chứng bằng công cụ khác."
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
       "vi": "Tại M cách điện tích điểm Q một khoảng r, E = 3,6·10⁴ V/m. Tại điểm cách Q một khoảng 3r, E bằng",
       "en": "At M, a distance r from point charge Q, E = 3.6·10⁴ V/m. At a distance 3r, E is"
      },
      "chon": [
       {
        "vi": "4,0·10³ V/m.",
        "en": "4.0·10³ V/m."
       },
       {
        "vi": "1,2·10⁴ V/m.",
        "en": "1.2·10⁴ V/m."
       },
       {
        "vi": "1,08·10⁵ V/m.",
        "en": "1.08·10⁵ V/m."
       },
       {
        "vi": "3,6·10⁴ V/m.",
        "en": "3.6·10⁴ V/m."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "E tỉ lệ nghịch với r²: r tăng 3 lần thì E giảm 9 lần: 3,6·10⁴/9 = 4,0·10³ V/m.",
       "en": "E is inversely proportional to r²: tripling r divides E by 9: 3.6·10⁴/9 = 4.0·10³ V/m."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào về đường sức điện là SAI?",
       "en": "Which statement about field lines is FALSE?"
      },
      "chon": [
       {
        "vi": "Hai đường sức có thể cắt nhau.",
        "en": "Two field lines can cross."
       },
       {
        "vi": "Đường sức đi ra từ điện tích dương.",
        "en": "Field lines start on positive charges."
       },
       {
        "vi": "Chỗ đường sức dày thì E lớn.",
        "en": "Where lines are close together, E is large."
       },
       {
        "vi": "Tiếp tuyến của đường sức cho hướng của E.",
        "en": "The tangent to a field line gives the direction of E."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tại mỗi điểm E chỉ có một hướng, nên hai đường sức không thể cắt nhau.",
       "en": "E has only one direction at each point, so two field lines can never cross."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 17 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 17 multiple-choice test with solutions in the Practice tests section of Góc Lý Tin."
     }
    }
   ],
   "giang": [
    [
     "Try these two questions on your own first.",
     "Các em tự làm hai câu này trước."
    ]
   ],
   "meo": "Đề tự luyện trên trang có chấm điểm và lời giải từng câu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "6. Vận dụng · Apply",
    "en": "6. Apply"
   },
   "tieu": {
    "vi": "Điện trường trong đời sống",
    "en": "Electric fields in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Tia sét: khi điện trường giữa đám mây và mặt đất vượt khoảng 3·10⁶ V/m, không khí bị đánh thủng, dẫn điện thành tia sét.",
       "en": "Lightning: when the field between a cloud and the ground goes above about 3·10⁶ V/m, the air breaks down and conducts as a lightning bolt."
      },
      {
       "vi": "Máy lọc bụi tĩnh điện: điện trường mạnh làm hạt bụi nhiễm điện rồi kéo chúng bám vào tấm thu.",
       "en": "Electrostatic dust filters: a strong field charges dust particles and pulls them onto collecting plates."
      },
      {
       "vi": "Màn hình cảm ứng điện dung: ngón tay làm thay đổi điện trường trên màn, máy biết em chạm chỗ nào.",
       "en": "Capacitive touch screens: your finger changes the electric field on the screen, so the phone knows where you touched."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao khi có giông không nên đứng dưới gốc cây cao giữa cánh đồng?",
      "en": "Discuss: why should you not stand under a tall tree in an open field during a thunderstorm?"
     }
    }
   ],
   "giang": [
    [
     "A very strong electric field can make air conduct.",
     "Điện trường rất mạnh có thể làm không khí dẫn điện."
    ]
   ],
   "hoiGV": [
    [
     "Where is the field strongest near a tall tree?",
     "Gần cây cao, điện trường mạnh nhất ở đâu?",
     "Ở ngọn cây nhọn, cao: đường sức dày đặc, sét dễ đánh vào và lan xuống người đứng gần."
    ]
   ],
   "meo": "Lồng ghép giáo dục an toàn phòng chống sét."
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
        "test charge (thêm)",
        "điện tích thử"
       ],
       [
        "superposition principle (thêm)",
        "nguyên lí chồng chất"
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
       "vi": "Viết định nghĩa cường độ điện trường bằng tiếng Anh.",
       "en": "Write the definition of electric field strength in English."
      },
      {
       "vi": "Vì sao hai đường sức không cắt nhau?",
       "en": "Why do two field lines never cross?"
      },
      {
       "vi": "Q = 4 nC, r = 2 cm. Tính E.",
       "en": "Q = 4 nC, r = 2 cm. Find E."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: E = 9·10⁹ · 4·10⁻⁹ / (0,02)² = 9,0·10⁴ V/m.",
      "en": "Answer to question 3: E = 9·10⁹ × 4·10⁻⁹ / (0.02)² = 9.0·10⁴ V/m."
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
      "vi": "Bài sau: điện trường đều. Về nhà làm đề tự luyện Bài 17 trên Góc Lý Tin.",
      "en": "Next lesson: uniform electric fields. At home, do the Lesson 17 practice test on Góc Lý Tin."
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
