/* Bài giảng song ngữ – Bài 18. Điện trường đều – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai18.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: E = U/d; a = eE/m; t = L/v₀; y = aL²/(2v₀²), L = 8 cm. U = 100 V, d = 2 cm, v₀ = 3·10⁷ m/s: E = 5000 V/m, y ≈ 3,13 mm; U = 200 V → y ≈ 6,25 mm; U = 300 V → y ≈ 9,38 mm (chưa chạm bản, nửa khoảng cách là 10 mm); v₀ = 2·10⁷ m/s, U = 100 V → y ≈ 7,04 mm. AI sai: E = U·d = 100·0,02 = 2 V/m.
   Bài cũ vl11-bai18 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai18-moi",
 "tomTat": "../#/bai/bai-18-dien-truong-deu",
 "tieuDe": {
  "vi": "Bài 18. Điện trường đều (khung Góc Lý Tin)",
  "en": "Lesson 18. Uniform electric fields (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 22 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Thước nhựa, khăn khô hoặc tóc khô, vòi nước mở chảy thành dòng nhỏ.",
     "en": "A plastic ruler, a dry cloth or dry hair, a tap running a thin stream."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò: vật nhiễm điện làm lệch dòng nước; dự đoán.",
     "en": "Spark curiosity: a charged object bends water; predict."
    },
    "noiDung": {
     "vi": "Thí nghiệm thước nhựa và dòng nước; câu dự đoán.",
     "en": "Ruler and water experiment; prediction question."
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
     "vi": "Đo E và y khi đổi U, d, v₀.",
     "en": "Measure E and y while changing U, d, v₀."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-dien-truong-deu; bảng số liệu.",
     "en": "Simulation vl11-dien-truong-deu; data table."
    },
    "sanPham": {
     "vi": "Bảng U, d, v₀, E, y.",
     "en": "A table of U, d, v₀, E, y."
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
     "vi": "Vẽ y theo U, nhận xét tỉ lệ thuận; so với công thức.",
     "en": "Plot y against U, note the direct proportion; compare with the formula."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
    },
    "sanPham": {
     "vi": "Đồ thị và kết luận.",
     "en": "Graph and conclusion."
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
     "vi": "Kiến thức: điện trường đều và chuyển động của hạt mang điện",
     "en": "Explain: uniform electric fields and charged-particle motion"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu điện trường đều, E = U/d, chuyển động parabol song ngữ; giải ví dụ.",
     "en": "State the uniform field, E = U/d and the parabolic motion in both languages; solve an example."
    },
    "noiDung": {
     "vi": "E = U/d; F = qE; a = qE/m; y = qEx²/(2mv₀²).",
     "en": "E = U/d; F = qE; a = qE/m; y = qEx²/(2mv₀²)."
    },
    "sanPham": {
     "vi": "Vở ghi, lời giải.",
     "en": "Notes and solution."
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
     "vi": "Phản biện lời giải AI nhân U với d.",
     "en": "Question an AI solution that multiplies U by d."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, E = 5000 V/m.",
     "en": "The mistake named and E = 5000 V/m."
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
     "vi": "Luyện tập, vận dụng vào máy in phun, lọc bụi tĩnh điện; củng cố từ vựng.",
     "en": "Practise and apply to inkjet printers and electrostatic dust filters; review vocabulary."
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
      "vi": "Vật lí 11 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 11 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Thước nhựa nhiễm điện uốn cong dòng nước → đo độ lệch của electron giữa hai bản kim loại trên mô phỏng → tự rút ra E = U/d và quỹ đạo parabol → kiểm chứng, phản biện cùng AI",
      "en": "A charged ruler bends a stream of water → measure an electron's deflection between two plates on the simulation → find E = U/d and the parabolic path yourself → check and question it with AI"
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
     "Good morning, class. Old TV screens steered a beam of electrons to draw pictures. What steered them?",
     "Chào cả lớp. Màn hình ti vi đời cũ lái chùm electron để vẽ hình. Cái gì lái chúng?"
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
     "uniform electric field",
     "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "điện trường đều"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-dien-truong-deu (electron bay vào giữa hai bản dài 8 cm; U 0–300 V, d 1–4 cm, v₀ 2–5·10⁷ m/s; e/m = 1,759·10¹¹ C/kg; y là độ lệch ở mép cuối bản). Bài cũ (vl11-bai18) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** điện trường đều giữa hai bản phẳng song song tích điện trái dấu.",
       "en": "**Recognise** the uniform field between two parallel plates with opposite charges."
      },
      {
       "vi": "**Đo độ lệch của electron trên mô phỏng** khi đổi U, d, v₀, xử lí bằng bảng tính.",
       "en": "**Measure an electron's deflection on the simulation** while changing U, d and v₀ and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức E = U/d và chuyển động của hạt mang điện trong điện trường đều.",
       "en": "**State E = U/d and how a charged particle moves in a uniform field in Vietnamese and in English**."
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
         "vi": "Thước nhựa và dòng nước; dự đoán",
         "en": "A ruler and a stream of water; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo độ lệch trên mô phỏng",
         "en": "Measure deflection on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: y theo U",
         "en": "Spreadsheet: y against U"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Điện trường đều song ngữ",
         "en": "Uniform fields in two languages"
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
         "vi": "Đề có lời giải trên trang, máy in phun, lọc bụi",
         "en": "Practice test with solutions on the site, inkjet printers, dust filters"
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
         "vi": "uniform electric field",
         "en": "uniform electric field"
        },
        {
         "vi": "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
         "en": "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/"
        },
        {
         "vi": "điện trường đều",
         "en": "điện trường đều"
        }
       ],
       [
        {
         "vi": "charged plate",
         "en": "charged plate"
        },
        {
         "vi": "/tʃɑːdʒd pleɪt/",
         "en": "/tʃɑːdʒd pleɪt/"
        },
        {
         "vi": "tấm (bản) tích điện",
         "en": "tấm (bản) tích điện"
        }
       ],
       [
        {
         "vi": "charged particle",
         "en": "charged particle"
        },
        {
         "vi": "/tʃɑːdʒd ˈpɑːtɪkl/",
         "en": "/tʃɑːdʒd ˈpɑːtɪkl/"
        },
        {
         "vi": "hạt mang điện",
         "en": "hạt mang điện"
        }
       ],
       [
        {
         "vi": "potential difference",
         "en": "potential difference"
        },
        {
         "vi": "/pəˈtenʃl ˈdɪfrəns/",
         "en": "/pəˈtenʃl ˈdɪfrəns/"
        },
        {
         "vi": "hiệu điện thế",
         "en": "hiệu điện thế"
        }
       ],
       [
        {
         "vi": "deflect",
         "en": "deflect"
        },
        {
         "vi": "/dɪˈflekt/",
         "en": "/dɪˈflekt/"
        },
        {
         "vi": "làm lệch (hướng)",
         "en": "làm lệch (hướng)"
        }
       ],
       [
        {
         "vi": "parabolic path",
         "en": "parabolic path"
        },
        {
         "vi": "/ˌpærəˈbɒlɪk pɑːθ/",
         "en": "/ˌpærəˈbɒlɪk pɑːθ/"
        },
        {
         "vi": "quỹ đạo parabol",
         "en": "quỹ đạo parabol"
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
     "uniform electric field",
     "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "điện trường đều"
    ],
    [
     "charged plate",
     "/tʃɑːdʒd pleɪt/",
     "tấm (bản) tích điện"
    ],
    [
     "charged particle",
     "/tʃɑːdʒd ˈpɑːtɪkl/",
     "hạt mang điện"
    ],
    [
     "potential difference",
     "/pəˈtenʃl ˈdɪfrəns/",
     "hiệu điện thế"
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
    "vi": "Thí nghiệm thật tại lớp: thước nhựa và dòng nước",
    "en": "Real experiment in class: a ruler and a stream of water"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mở vòi nước cho chảy thành dòng nhỏ.",
       "en": "Turn on a tap to give a thin stream."
      },
      {
       "vi": "Cọ xát thước nhựa vào tóc khô rồi đưa lại gần dòng nước (không chạm).",
       "en": "Rub a plastic ruler on dry hair, then hold it near the stream (without touching)."
      },
      {
       "vi": "Quan sát dòng nước.",
       "en": "Watch the stream."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dòng nước bị uốn cong về phía thước vì",
       "en": "The stream bends towards the ruler because"
      },
      "chon": [
       {
        "vi": "thước nhiễm điện tạo ra điện trường tác dụng lực lên nước.",
        "en": "the charged ruler makes an electric field that pushes on the water."
       },
       {
        "vi": "có gió.",
        "en": "there is a draught."
       },
       {
        "vi": "nước nặng hơn.",
        "en": "water is heavier."
       },
       {
        "vi": "thước có từ tính.",
        "en": "the ruler is magnetic."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hôm nay ta xét trường hợp đơn giản nhất: điện trường đều giữa hai bản kim loại.",
       "en": "Today we look at the simplest case: the uniform field between two metal plates."
      }
     }
    }
   ],
   "giang": [
    [
     "Bring the ruler close, but don't touch the water.",
     "Đưa thước lại gần, nhưng đừng chạm nước."
    ]
   ],
   "meo": "Làm vào ngày khô ráo; ngày nồm thước khó nhiễm điện."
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
      "vi": "Electron bay ngang vào giữa hai bản tích điện. Tăng gấp đôi hiệu điện thế thì độ lệch",
      "en": "An electron flies between two charged plates. If we double the voltage, its deflection"
     }
    },
    {
     "ds": [
      {
       "vi": "A. không đổi.",
       "en": "A. stays the same."
      },
      {
       "vi": "B. tăng gấp đôi.",
       "en": "B. doubles."
      },
      {
       "vi": "C. tăng gấp bốn.",
       "en": "C. quadruples."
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
    "vi": "Đo trên mô phỏng",
    "en": "Measure on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Điện trường đều – electron giữa hai bản (mô phỏng của Góc Lý Tin)",
       "en": "Uniform field – an electron between two plates (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-dien-truong-deu.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; U = 100 V, d = 2 cm, v₀ = 3·10⁷ m/s cho E = 5000 V/m, y ≈ 3,13 mm",
      "ds": [
       {
        "vi": "Đặt d = 2 cm, v₀ = 3·10⁷ m/s. Đổi U = 100; 200; 300 V, ghi E và y.",
        "en": "Set d = 2 cm, v₀ = 3 × 10⁷ m/s. Try U = 100, 200, 300 V; record E and y."
       },
       {
        "vi": "Giữ U = 100 V, đổi v₀ = 2·10⁷ m/s: y thay đổi thế nào?",
        "en": "Keep U = 100 V and set v₀ = 2 × 10⁷ m/s: how does y change?"
       },
       {
        "vi": "Bật đảo cực: electron lệch về phía nào?",
        "en": "Swap the polarity: which way does the electron bend?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The electron bends towards the positive plate.",
     "Electron lệch về phía bản dương."
    ]
   ],
   "lenh": [
    [
     "Describe the shape of the path between the plates.",
     "Mô tả hình dạng quỹ đạo giữa hai bản."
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
        "vi": "U (V)",
        "en": "U (V)"
       },
       {
        "vi": "v₀ (10⁷ m/s)",
        "en": "v₀ (10⁷ m/s)"
       },
       {
        "vi": "E (V/m)",
        "en": "E (V/m)"
       },
       {
        "vi": "y (mm)",
        "en": "y (mm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "5000",
         "en": "5000"
        },
        {
         "vi": "3,13",
         "en": "3.13"
        }
       ],
       [
        {
         "vi": "200",
         "en": "200"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "10000",
         "en": "10000"
        },
        {
         "vi": "6,25",
         "en": "6.25"
        }
       ],
       [
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "15000",
         "en": "15000"
        },
        {
         "vi": "9,38",
         "en": "9.38"
        }
       ],
       [
        {
         "vi": "100",
         "en": "100"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "5000",
         "en": "5000"
        },
        {
         "vi": "7,04",
         "en": "7.04"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Twice the voltage, twice the deflection.",
     "Gấp đôi hiệu điện thế, gấp đôi độ lệch."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng. v₀ giảm 1,5 lần thì y tăng 2,25 lần."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Độ lệch theo hiệu điện thế bằng bảng tính",
    "en": "Deflection against voltage in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Vẽ y theo U, thêm đường xu hướng qua gốc.",
       "en": "Plot y against U with a trendline through the origin."
      },
      {
       "vi": "Thêm cột E = U/d và cột y_tính = 1,759E11*E*0,08^2/(2*v₀^2)*1000 (mm).",
       "en": "Add a column E = U/d and y_calc = 1.759E11*E*0.08^2/(2*v₀^2)*1000 (mm)."
      },
      {
       "vi": "So y đo được với y_tính; so tỉ số y khi v₀ = 2 và 3·10⁷ m/s.",
       "en": "Compare measured y with y_calc; compare the ratio of y for v₀ = 2 and 3 × 10⁷ m/s."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: y tỉ lệ thuận với U; y tỉ lệ nghịch với v₀²: (3/2)² = 2,25 = 7,04/3,13.",
      "en": "Sample result: y is proportional to U and inversely proportional to v₀²: (3/2)² = 2.25 = 7.04/3.13."
     }
    }
   ],
   "giang": [
    [
     "The deflection is inversely proportional to the speed squared.",
     "Độ lệch tỉ lệ nghịch với bình phương vận tốc."
    ]
   ],
   "meo": "Năng lực số: số mũ trong bảng tính (1,759E11), đường xu hướng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điện trường đều",
    "en": "Uniform electric fields"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Điện trường giữa hai bản phẳng song song, tích điện trái dấu là điện trường đều: đường sức song song, cách đều, cường độ như nhau mọi điểm. E = U/d (V/m).",
       "en": "The field between two parallel plates with opposite charges is uniform: field lines are parallel and evenly spaced, and the strength is the same everywhere. E = U/d (V/m)."
      },
      {
       "vi": "Hạt mang điện q chịu lực F = qE không đổi, gia tốc a = qE/m.",
       "en": "A charge q feels a constant force F = qE and acceleration a = qE/m."
      },
      {
       "vi": "Bay vào vuông góc với đường sức: phương ngang chuyển động đều, phương dọc nhanh dần đều; quỹ đạo là parabol y = qEx²/(2mv₀²), giống chuyển động ném ngang.",
       "en": "Entering at right angles to the field: steady motion across, uniform acceleration along the field; the path is a parabola y = qEx²/(2mv₀²), like horizontal projection."
      }
     ]
    }
   ],
   "giang": [
    [
     "The path is a parabola, just like a ball thrown sideways.",
     "Quỹ đạo là parabol, giống quả bóng ném ngang."
    ]
   ],
   "lenh": [
    [
     "Compare this motion with projectile motion.",
     "So chuyển động này với chuyển động ném."
    ]
   ],
   "tu": [
    [
     "uniform electric field",
     "/ˈjuːnɪfɔːm ɪˈlektrɪk fiːld/",
     "điện trường đều"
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
      "vi": "Hai bản cách nhau 5 mm, hiệu điện thế 50 V. Tìm E và lực tác dụng lên electron (e = 1,6·10⁻¹⁹ C).",
      "en": "Two plates are 5 mm apart with 50 V across them. Find E and the force on an electron (e = 1.6 × 10⁻¹⁹ C)."
     }
    },
    {
     "ds": [
      {
       "vi": "E = U/d = 50/0,005 = 10⁴ V/m.",
       "en": "E = U/d = 50/0.005 = 10⁴ V/m."
      },
      {
       "vi": "F = eE = 1,6·10⁻¹⁹ · 10⁴ = 1,6·10⁻¹⁵ N.",
       "en": "F = eE = 1.6 × 10⁻¹⁹ × 10⁴ = 1.6 × 10⁻¹⁵ N."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Convert millimetres to metres first.",
     "Đổi milimét ra mét trước."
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
      "vi": "Đề: U = 100 V, hai bản cách nhau 2 cm. Tìm E. Chatbot: “E = U·d = 100·0,02 = 2 V/m.”",
      "en": "Problem: U = 100 V, plates 2 cm apart. Find E. A chatbot: “E = U·d = 100 × 0.02 = 2 V/m.”"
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
        "vi": "Phải chia: E = U/d = 5000 V/m.",
        "en": "It should divide: E = U/d = 5000 V/m."
       },
       {
        "vi": "Sai đơn vị của d.",
        "en": "Wrong unit for d."
       },
       {
        "vi": "Phải dùng điện tích.",
        "en": "It should use charge."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Kiểm tra đơn vị: V/m nghĩa là vôn chia mét. Mô phỏng cho E = 5000 V/m.",
       "en": "Check the unit: V/m means volts divided by metres. The simulation shows E = 5000 V/m."
      }
     }
    }
   ],
   "giang": [
    [
     "Units can catch mistakes.",
     "Đơn vị giúp phát hiện lỗi."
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
       "vi": "Giữ nguyên U, tăng khoảng cách hai bản lên gấp đôi thì E",
       "en": "Keeping U fixed, doubling the plate gap makes E"
      },
      "chon": [
       {
        "vi": "giảm một nửa.",
        "en": "halve."
       },
       {
        "vi": "tăng gấp đôi.",
        "en": "double."
       },
       {
        "vi": "không đổi.",
        "en": "stay the same."
       },
       {
        "vi": "giảm bốn lần.",
        "en": "fall to a quarter."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "E = U/d nên d gấp đôi thì E giảm một nửa.",
       "en": "E = U/d, so doubling d halves E."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 18 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 18 practice test with solutions on Góc Lý Tin."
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
    "vi": "Điện trường đều trong công nghệ",
    "en": "Uniform fields in technology"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Máy in phun: giọt mực nhiễm điện bay qua hai bản lệch hướng để rơi đúng chỗ trên giấy.",
       "en": "Inkjet printers: charged ink drops pass between plates and are steered onto the right spot."
      },
      {
       "vi": "Ống tia điện tử của ti vi, máy hiện sóng đời cũ lái chùm electron bằng điện trường.",
       "en": "Old TV tubes and oscilloscopes steer electron beams with electric fields."
      },
      {
       "vi": "Lọc bụi tĩnh điện ở nhà máy hút hạt bụi nhiễm điện về các tấm kim loại.",
       "en": "Electrostatic dust filters in factories pull charged dust onto metal plates."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: muốn giọt mực lệch nhiều hơn, máy in phải thay đổi gì?",
      "en": "Discuss: to bend an ink drop more, what should the printer change?"
     }
    }
   ],
   "giang": [
    [
     "A higher voltage gives a bigger deflection.",
     "Hiệu điện thế lớn hơn thì lệch nhiều hơn."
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
        "uniform electric field",
        "điện trường đều"
       ],
       [
        "charged plate",
        "tấm (bản) tích điện"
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
        "làm lệch (hướng)"
       ],
       [
        "parabolic path",
        "quỹ đạo parabol"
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
       "vi": "Viết công thức cường độ điện trường đều, đọc bằng tiếng Anh.",
       "en": "Write the formula for a uniform field and read it in English."
      },
      {
       "vi": "Quỹ đạo của electron bay vuông góc đường sức có dạng gì?",
       "en": "What shape is the path of an electron entering at right angles to the field?"
      },
      {
       "vi": "U = 60 V, d = 3 cm. Tính E.",
       "en": "U = 60 V, d = 3 cm. Find E."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: E = 2000 V/m.",
      "en": "Answer to question 3: E = 2000 V/m."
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
      "vi": "Bài sau: thế năng điện. Về nhà làm đề tự luyện Bài 18 trên Góc Lý Tin.",
      "en": "Next lesson: electric potential energy. At home, do the Lesson 18 practice test on Góc Lý Tin."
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
