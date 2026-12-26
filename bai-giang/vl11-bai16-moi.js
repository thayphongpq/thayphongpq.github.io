/* Bài giảng song ngữ – Bài 16. Lực tương tác giữa các điện tích – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai16.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng F = k|q₁q₂|/(εr²): q₁ = 2 μC, q₂ = −3 μC: r = 5; 10; 20; 30 cm → 21,6; 5,40; 1,35; 0,60 N; F·r² = 0,054 N·m². r = 10 cm: dầu hoả 2,57 N; nước 0,0667 N; q₂ = −6 μC → 10,8 N. AI quên bình phương r: 0,54 N (đúng 5,4 N). Ví dụ 4 nC, 4 nC, 3 cm: F = 1,6·10⁻⁴ N.
   Bài cũ vl11-bai16 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai16-moi",
 "tomTat": "../#/bai/bai-16-luc-tuong-tac-giua-cac-dien-tich",
 "tieuDe": {
  "vi": "Bài 16. Lực tương tác giữa các điện tích (khung Góc Lý Tin)",
  "en": "Lesson 16. Forces between electric charges (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 19–20 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Bóng bay, mảnh len hoặc tóc khô, vụn giấy; hai quả bóng bay treo bằng chỉ.",
     "en": "Balloons, a wool cloth or dry hair, bits of paper; two balloons hung on threads."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về lực điện; dự đoán.",
     "en": "Spark curiosity about electric forces; predict."
    },
    "noiDung": {
     "vi": "Thí nghiệm bóng bay; câu dự đoán.",
     "en": "Balloon demo; prediction question."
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
     "vi": "Đo F khi đổi r, q, môi trường.",
     "en": "Measure F while changing r, q and the medium."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-coulomb; bảng số liệu.",
     "en": "Simulation vl11-coulomb; data table."
    },
    "sanPham": {
     "vi": "Bảng số đo.",
     "en": "A table of readings."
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
    "tiet": 2,
    "mucTieu": {
     "vi": "Tính F·r², vẽ F – 1/r², xét ảnh hưởng của ε.",
     "en": "Work out F·r², plot F – 1/r² and study ε."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng.",
     "en": "Spreadsheet, trendline."
    },
    "sanPham": {
     "vi": "F·r² không đổi; F giảm ε lần.",
     "en": "F·r² is constant; F falls by ε."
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
     "vi": "Kiến thức: định luật Coulomb",
     "en": "Explain: Coulomb's law"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định luật Coulomb song ngữ; giải ví dụ.",
     "en": "State Coulomb's law in both languages; solve an example."
    },
    "noiDung": {
     "vi": "F = k|q₁q₂|/(εr²); ví dụ 4 nC.",
     "en": "F = k|q₁q₂|/(εr²); the 4 nC example."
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Phản biện lời giải AI quên bình phương r.",
     "en": "Question an AI solution that forgets to square r."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, đáp số 5,4 N.",
     "en": "The mistake named and the right answer 5.4 N."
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào máy photocopy, sơn tĩnh điện; củng cố từ vựng.",
     "en": "Practise and apply to photocopiers and electrostatic painting; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, examples, card game, exit ticket."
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
    "vi": "Bài 16. Lực tương tác giữa các điện tích",
    "en": "Lesson 16. Forces between electric charges"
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
      "vi": "Thí nghiệm thật trên lớp → đo lực điện theo khoảng cách trên mô phỏng → tự rút ra định luật Coulomb → kiểm chứng, phản biện cùng AI",
      "en": "A real classroom experiment → measure the electric force against distance on the simulation → find Coulomb's law yourself → check and question it with AI"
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
     "Good morning, class. Why does a rubbed balloon pull your hair?",
     "Chào cả lớp. Vì sao quả bóng bay cọ xát lại kéo tóc lên?"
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
     "charge",
     "/tʃɑːdʒ/",
     "điện tích"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-coulomb (hai quả cầu tích điện, k = 9·10⁹ N·m²/C², điện môi: không khí ε = 1, dầu hoả ε = 2,1, nước nguyên chất ε = 81). Bài này chưa có video thật phù hợp, phần khởi động là thí nghiệm GV làm trên lớp. Bài cũ (vl11-bai16) vẫn giữ để so sánh."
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
       "vi": "**Mô tả** lực hút, đẩy giữa các điện tích.",
       "en": "**Describe** attraction and repulsion between charges."
      },
      {
       "vi": "**Đo lực điện theo khoảng cách, độ lớn điện tích và môi trường trên mô phỏng**, xử lí bằng bảng tính.",
       "en": "**Measure the electric force against distance, charge and medium on the simulation** and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật Coulomb.",
       "en": "**State Coulomb's law in Vietnamese and in English**."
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
         "vi": "Xem bóng bay cọ xát hút tóc; dự đoán",
         "en": "Watch a rubbed balloon lift hair; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo F theo r, q, ε trên mô phỏng",
         "en": "Measure F against r, q and ε on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: F·r², đồ thị F – 1/r²",
         "en": "Spreadsheet: F·r², F – 1/r² graph"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật Coulomb song ngữ",
         "en": "Coulomb's law in two languages"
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
         "vi": "Đề có lời giải trên trang, máy photocopy, sơn tĩnh điện",
         "en": "Practice test with solutions on the site, photocopiers, electrostatic painting"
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
         "vi": "charge",
         "en": "charge"
        },
        {
         "vi": "/tʃɑːdʒ/",
         "en": "/tʃɑːdʒ/"
        },
        {
         "vi": "điện tích",
         "en": "điện tích"
        }
       ],
       [
        {
         "vi": "positive charge",
         "en": "positive charge"
        },
        {
         "vi": "/ˈpɒzətɪv tʃɑːdʒ/",
         "en": "/ˈpɒzətɪv tʃɑːdʒ/"
        },
        {
         "vi": "điện tích dương",
         "en": "điện tích dương"
        }
       ],
       [
        {
         "vi": "negative charge",
         "en": "negative charge"
        },
        {
         "vi": "/ˈneɡətɪv tʃɑːdʒ/",
         "en": "/ˈneɡətɪv tʃɑːdʒ/"
        },
        {
         "vi": "điện tích âm",
         "en": "điện tích âm"
        }
       ],
       [
        {
         "vi": "electric force",
         "en": "electric force"
        },
        {
         "vi": "/ɪˈlektrɪk fɔːs/",
         "en": "/ɪˈlektrɪk fɔːs/"
        },
        {
         "vi": "lực điện",
         "en": "lực điện"
        }
       ],
       [
        {
         "vi": "point charge",
         "en": "point charge"
        },
        {
         "vi": "/pɔɪnt tʃɑːdʒ/",
         "en": "/pɔɪnt tʃɑːdʒ/"
        },
        {
         "vi": "điện tích điểm",
         "en": "điện tích điểm"
        }
       ],
       [
        {
         "vi": "permittivity of free space, ε₀ (electric constant)",
         "en": "permittivity of free space, ε₀ (electric constant)"
        },
        {
         "vi": "/ˌpɜːmɪˈtɪvəti əv friː speɪs/",
         "en": "/ˌpɜːmɪˈtɪvəti əv friː speɪs/"
        },
        {
         "vi": "hằng số điện",
         "en": "hằng số điện"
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
     "charge",
     "/tʃɑːdʒ/",
     "điện tích"
    ],
    [
     "positive charge",
     "/ˈpɒzətɪv tʃɑːdʒ/",
     "điện tích dương"
    ],
    [
     "negative charge",
     "/ˈneɡətɪv tʃɑːdʒ/",
     "điện tích âm"
    ],
    [
     "electric force",
     "/ɪˈlektrɪk fɔːs/",
     "lực điện"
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
    "vi": "Thí nghiệm thật: hai quả bóng bay tích điện",
    "en": "Real experiment: two charged balloons"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "GV cọ xát hai quả bóng bay vào tóc khô hoặc mảnh len, treo chúng cạnh nhau bằng chỉ.",
       "en": "The teacher rubs two balloons on dry hair or wool and hangs them side by side on threads."
      },
      {
       "vi": "Quan sát: hai quả bóng đẩy nhau ra xa. Đưa tay lại gần: bóng bị hút về phía tay.",
       "en": "Observe: the balloons push apart. Bring a hand close: a balloon is pulled towards it."
      },
      {
       "vi": "Đưa hai quả bóng lại gần nhau hơn: chúng lệch nhiều hơn.",
       "en": "Bring the balloons closer together: they swing apart further."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai quả bóng cọ xát như nhau đẩy nhau vì",
       "en": "Two balloons rubbed the same way push apart because"
      },
      "chon": [
       {
        "vi": "chúng tích điện cùng dấu.",
        "en": "they carry charges of the same sign."
       },
       {
        "vi": "chúng tích điện trái dấu.",
        "en": "they carry opposite charges."
       },
       {
        "vi": "có gió thổi.",
        "en": "of a draught."
       },
       {
        "vi": "chúng có từ tính.",
        "en": "they are magnetic."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Điện tích cùng dấu đẩy nhau, trái dấu hút nhau. Hôm nay ta đo lực ấy mạnh yếu ra sao.",
       "en": "Like charges repel and unlike charges attract. Today we measure how strong that force is."
      }
     }
    }
   ],
   "giang": [
    [
     "The closer the balloons, the stronger the push.",
     "Bóng càng gần, lực đẩy càng mạnh."
    ]
   ],
   "meo": "Làm khi trời khô. Ngày nồm ẩm, chiếu phần mô phỏng thay thế."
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
      "vi": "Khoảng cách giữa hai điện tích tăng gấp đôi thì lực điện",
      "en": "If the distance between two charges doubles, the electric force"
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
    "vi": "Đo lực điện trên mô phỏng",
    "en": "Measure the electric force on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định luật Coulomb (mô phỏng của Góc Lý Tin)",
       "en": "Coulomb's law (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-coulomb.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; F = k|q₁q₂|/(εr²) với k = 9·10⁹, q₁ = 2 μC, q₂ = −3 μC, r = 10 cm cho 5,4 N",
      "ds": [
       {
        "vi": "Đặt q₁ = 2,0 μC, q₂ = −3,0 μC, môi trường chân không. Đổi r = 5; 10; 20; 30 cm, mỗi lần ghi số đo.",
        "en": "Set q₁ = 2.0 μC, q₂ = −3.0 μC, vacuum. Change r to 5, 10, 20, 30 cm and record each time."
       },
       {
        "vi": "Giữ r = 10 cm, đổi q₂ = −6,0 μC: F thay đổi thế nào?",
        "en": "Keep r = 10 cm and change q₂ to −6.0 μC: how does F change?"
       },
       {
        "vi": "Giữ q₂ = −3,0 μC, r = 10 cm, đổi môi trường sang dầu hoả, nước nguyên chất.",
        "en": "Keep q₂ = −3.0 μC, r = 10 cm and change the medium to kerosene, then pure water."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change one quantity at a time.",
     "Mỗi lần đổi một đại lượng."
    ]
   ],
   "lenh": [
    [
     "Record seven readings, please.",
     "Các em ghi bảy số đo."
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
        "vi": "Môi trường",
        "en": "Medium"
       },
       {
        "vi": "q₂ (μC)",
        "en": "q₂ (μC)"
       },
       {
        "vi": "r (cm)",
        "en": "r (cm)"
       },
       {
        "vi": "F (N)",
        "en": "F (N)"
       },
       {
        "vi": "F·r² (N·m²)",
        "en": "F·r² (N·m²)"
       }
      ],
      "hang": [
       [
        {
         "vi": "chân không",
         "en": "vacuum"
        },
        {
         "vi": "−3",
         "en": "−3"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "21,6",
         "en": "21.6"
        },
        {
         "vi": "0,054",
         "en": "0.054"
        }
       ],
       [
        {
         "vi": "chân không",
         "en": "vacuum"
        },
        {
         "vi": "−3",
         "en": "−3"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "5,40",
         "en": "5.40"
        },
        {
         "vi": "0,054",
         "en": "0.054"
        }
       ],
       [
        {
         "vi": "chân không",
         "en": "vacuum"
        },
        {
         "vi": "−3",
         "en": "−3"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "1,35",
         "en": "1.35"
        },
        {
         "vi": "0,054",
         "en": "0.054"
        }
       ],
       [
        {
         "vi": "chân không",
         "en": "vacuum"
        },
        {
         "vi": "−3",
         "en": "−3"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "0,60",
         "en": "0.60"
        },
        {
         "vi": "0,054",
         "en": "0.054"
        }
       ],
       [
        {
         "vi": "chân không",
         "en": "vacuum"
        },
        {
         "vi": "−6",
         "en": "−6"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "10,8",
         "en": "10.8"
        },
        {
         "vi": "0,108",
         "en": "0.108"
        }
       ],
       [
        {
         "vi": "dầu hoả",
         "en": "kerosene"
        },
        {
         "vi": "−3",
         "en": "−3"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "2,57",
         "en": "2.57"
        },
        {
         "vi": "0,026",
         "en": "0.026"
        }
       ],
       [
        {
         "vi": "nước",
         "en": "water"
        },
        {
         "vi": "−3",
         "en": "−3"
        },
        {
         "vi": "10",
         "en": "10"
        },
        {
         "vi": "0,067",
         "en": "0.067"
        },
        {
         "vi": "0,00067",
         "en": "0.00067"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Doubling the distance makes the force four times smaller.",
     "Khoảng cách gấp đôi, lực nhỏ đi bốn lần."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng (10 cm → 20 cm: 5,40 → 1,35 N)."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Tìm quy luật bằng bảng tính",
    "en": "Find the rule with a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập r (m) và F của 4 lần đo trong chân không; cột 1/r² và F·r².",
       "en": "Enter r (m) and F for the 4 vacuum trials; columns 1/r² and F·r²."
      },
      {
       "vi": "Vẽ F theo 1/r²: đường thẳng qua gốc? Hệ số góc = k|q₁q₂|.",
       "en": "Plot F against 1/r²: a straight line through the origin? Gradient = k|q₁q₂|."
      },
      {
       "vi": "So F trong chân không với F trong dầu hoả, nước: chia cho nhau được ε.",
       "en": "Compare F in vacuum with F in kerosene and water: the ratio gives ε."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: hệ số góc 0,054 N·m² = 9·10⁹ · 2·10⁻⁶ · 3·10⁻⁶. Tỉ số 5,40/2,57 = 2,1; 5,40/0,0667 = 81.",
      "en": "Sample result: gradient 0.054 N·m² = 9·10⁹ × 2·10⁻⁶ × 3·10⁻⁶. Ratios 5.40/2.57 = 2.1; 5.40/0.0667 = 81."
     }
    }
   ],
   "giang": [
    [
     "The force is inversely proportional to the square of the distance.",
     "Lực tỉ lệ nghịch với bình phương khoảng cách."
    ]
   ],
   "meo": "Năng lực số: biến đổi dữ liệu để đưa về đường thẳng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật Coulomb",
    "en": "Coulomb's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Lực tương tác giữa hai điện tích điểm có phương trùng đường nối hai điện tích, độ lớn tỉ lệ thuận với tích độ lớn hai điện tích, tỉ lệ nghịch với bình phương khoảng cách: F = k|q₁q₂|/(εr²), k = 9·10⁹ N·m²/C².",
       "en": "The force between two point charges acts along the line joining them; its size is proportional to the product of the charges and inversely proportional to the square of the distance: F = k|q₁q₂|/(εr²), k = 9·10⁹ N·m²/C²."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "Cùng dấu đẩy nhau, trái dấu hút nhau.",
       "en": "Like charges repel; unlike charges attract."
      },
      {
       "vi": "ε là hằng số điện môi của môi trường: lực trong môi trường nhỏ hơn trong chân không ε lần.",
       "en": "ε is the medium's dielectric constant: the force in the medium is ε times smaller than in a vacuum."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Like charges repel, unlike charges attract.",
     "Cùng dấu đẩy, trái dấu hút."
    ]
   ],
   "lenh": [
    [
     "Say Coulomb's law in English with your partner.",
     "Nói định luật Coulomb bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "inverse square law",
     "/ˌɪnvɜːs ˈskweə lɔː/",
     "định luật tỉ lệ nghịch bình phương"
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
      "vi": "Hai điện tích điểm 4 nC và 4 nC đặt cách nhau 3 cm trong không khí. Tính lực điện.",
      "en": "Two point charges of 4 nC each are 3 cm apart in air. Find the electric force."
     }
    },
    {
     "ds": [
      {
       "vi": "Đổi: q = 4·10⁻⁹ C, r = 0,03 m.",
       "en": "Convert: q = 4·10⁻⁹ C, r = 0.03 m."
      },
      {
       "vi": "F = 9·10⁹ · 16·10⁻¹⁸/(0,03)² = 1,6·10⁻⁴ N; lực đẩy vì cùng dấu.",
       "en": "F = 9·10⁹ × 16·10⁻¹⁸/(0.03)² = 1.6·10⁻⁴ N; repulsive, since they have the same sign."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Change nanocoulombs to coulombs and centimetres to metres.",
     "Đổi nC sang C và cm sang m."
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
      "vi": "Đề: q₁ = 2 μC, q₂ = −3 μC, r = 10 cm trong không khí. Chatbot: “F = k|q₁q₂|/r = 9·10⁹ · 6·10⁻¹²/0,1 = 0,54 N.”",
      "en": "Problem: q₁ = 2 μC, q₂ = −3 μC, r = 10 cm in air. A chatbot: “F = k|q₁q₂|/r = 9·10⁹ × 6·10⁻¹²/0.1 = 0.54 N.”"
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
        "vi": "Quên bình phương khoảng cách.",
        "en": "It forgot to square the distance."
       },
       {
        "vi": "Không đổi μC sang C.",
        "en": "It did not convert μC to C."
       },
       {
        "vi": "Dùng sai k.",
        "en": "It used the wrong k."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F = 0,054/(0,1)² = 5,4 N, đúng như mô phỏng. Kiểm tra: nếu chỉ chia cho r, khoảng cách gấp đôi lực chỉ giảm 2 lần, trái với bảng số liệu.",
       "en": "F = 0.054/(0.1)² = 5.4 N, as the simulation shows. Check: dividing by r alone would make doubling the distance only halve the force, which contradicts the data."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the formula against your data.",
     "Thử công thức với số liệu của nhóm."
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
       "vi": "Hai điện tích hút nhau bằng lực 9,0 N. Đặt chúng trong dầu hoả (ε = 2,1) cùng khoảng cách, lực còn khoảng",
       "en": "Two charges attract with 9.0 N. Placed in kerosene (ε = 2.1) at the same distance, the force becomes about"
      },
      "chon": [
       {
        "vi": "4,3 N.",
        "en": "4.3 N."
       },
       {
        "vi": "19 N.",
        "en": "19 N."
       },
       {
        "vi": "9,0 N.",
        "en": "9.0 N."
       },
       {
        "vi": "2,0 N.",
        "en": "2.0 N."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "F' = F/ε = 9,0/2,1 ≈ 4,3 N.",
       "en": "F' = F/ε = 9.0/2.1 ≈ 4.3 N."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 16 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 16 practice test with solutions on Góc Lý Tin."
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
    "vi": "Lực điện trong đời sống",
    "en": "Electric forces in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Máy photocopy, máy in laser: trống tích điện hút bột mực vào đúng hình chữ rồi ép lên giấy.",
       "en": "Photocopiers and laser printers: a charged drum attracts toner in the shape of the text, then presses it onto paper."
      },
      {
       "vi": "Sơn tĩnh điện: hạt sơn tích điện bị hút đều lên vật kim loại tích điện trái dấu, ít hao sơn.",
       "en": "Electrostatic painting: charged paint droplets are pulled evenly onto an oppositely charged metal object, wasting less paint."
      },
      {
       "vi": "Nước có ε = 81 làm lực hút giữa các ion yếu đi nhiều nên muối dễ tan trong nước.",
       "en": "Water's ε = 81 weakens the pull between ions a lot, so salt dissolves easily in water."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao khi trời hanh khô, chạm tay nắm cửa kim loại hay bị “giật”?",
      "en": "Discuss: why do you get a small shock from a metal door handle on dry days?"
     }
    }
   ],
   "giang": [
    [
     "Water greatly weakens the electric force.",
     "Nước làm lực điện yếu đi nhiều."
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
        "permittivity of free space, ε₀ (electric constant)",
        "hằng số điện"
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
       "vi": "Viết định luật Coulomb bằng tiếng Anh.",
       "en": "Write Coulomb's law in English."
      },
      {
       "vi": "Lực điện phụ thuộc môi trường thế nào?",
       "en": "How does the medium affect the electric force?"
      },
      {
       "vi": "Hai điện tích cách 1 m hút nhau 4 N. Cách 2 m thì lực bằng bao nhiêu?",
       "en": "Two charges 1 m apart attract with 4 N. What is the force at 2 m?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: 4/2² = 1 N.",
      "en": "Answer to question 3: 4/2² = 1 N."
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
      "vi": "Bài sau: khái niệm điện trường. Về nhà làm đề tự luyện Bài 16 trên Góc Lý Tin.",
      "en": "Next lesson: the electric field. At home, do the Lesson 16 practice test on Góc Lý Tin."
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
