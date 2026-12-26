/* Bài giảng song ngữ – Bài 20. Điện thế – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl11-bai20.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: V = U(1 − x/d), d = 10 cm. U = 100 V: x_M = 2 cm → V_M = 80 V; x_N = 8 cm → V_N = 20 V; U_MN = 60 V. q = 2 µC → A_MN = qU_MN = 120 µJ, như nhau với đường thẳng, gấp khúc, cong vòng. q = −2 µC → A = −120 µJ. E = U/d = 1000 V/m. AI sai: đi đường cong dài hơn nên công lớn hơn.
   Bài cũ vl11-bai20 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl11-bai20-moi",
 "tomTat": "../#/bai/bai-20-dien-the",
 "tieuDe": {
  "vi": "Bài 20. Điện thế (khung Góc Lý Tin)",
  "en": "Lesson 20. Electric potential (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 24–25 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Một tấm bìa nghiêng và viên bi để so sánh với thế năng trọng trường; pin 1,5 V và 9 V có ghi hiệu điện thế.",
     "en": "A sloping board and a marble to compare with gravitational potential energy; 1.5 V and 9 V batteries showing their voltage."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4) và một phần Worksheet 20 bằng tiếng Anh; lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ, mẫu câu “The potential decreases along the field lines” và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – nhóm trình bày 2 phút bằng tiếng Anh vì sao sét hay đánh vào cây cao và cách phòng tránh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en (có thể theo giáo án mẫu LESSON 20 của tài liệu).",
    "en": "Level 2: the vocabulary list (slide 4) and part of Worksheet 20 in English, with bilingual teacher talk. New classes: Level 1 – only the vocabulary list, the frame “The potential decreases along the field lines” and a few English questions. Stronger classes: Level 3 – groups give a 2-minute English talk on why lightning often strikes tall trees and how to stay safe. Advanced classes: Level 4 – teach the whole lesson in English, following the English column (or the sample LESSON 20 plan in the training book)."
   },
   "nguonTu": "Bốn từ đầu (electric potential, potential difference, electric potential energy, reference potential), nghĩa và câu ví dụ lấy đúng bảng từ vựng Lesson 20 – Electric potential, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11); hai từ volt, voltmeter do bài giảng thêm (theo thuật ngữ trang tóm tắt), câu ví dụ tự soạn.",
   "tuVung": [
    {
     "tu": "electric potential",
     "am": "/ɪˈlektrɪk pəˈtenʃl/",
     "nghia": "điện thế",
     "cau": "The electric potential is higher near the positive terminal of the battery."
    },
    {
     "tu": "potential difference",
     "am": "/pəˈtenʃl ˈdɪfrəns/",
     "nghia": "hiệu điện thế",
     "cau": "The potential difference across the resistor is 15 V."
    },
    {
     "tu": "electric potential energy",
     "am": "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
     "nghia": "thế năng điện",
     "cau": "The electric potential energy of a positive charge increases as it moves towards the positive plate."
    },
    {
     "tu": "reference potential",
     "am": "/ˈrefrəns pəˈtenʃl/",
     "nghia": "mốc điện thế",
     "cau": "The negative plate is often chosen as the reference potential in a uniform electric field."
    },
    {
     "tu": "volt (V)",
     "am": "/vəʊlt/",
     "nghia": "vôn",
     "cau": "One volt is one joule per coulomb."
    },
    {
     "tu": "voltmeter",
     "am": "/ˈvəʊltmiːtə(r)/",
     "nghia": "vôn kế",
     "cau": "We measure the potential difference between two points with a voltmeter."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa một đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "The electric potential at a point is the electric potential energy per unit positive charge at that point.",
       "The potential difference between M and N is the work done by the electric force per unit charge moving from M to N."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc công thức, nêu đơn vị",
       "en": "Reading formulae and units"
      },
      "mau": [
       "V M equals W M over q.",
       "U M N equals V M minus V N, measured in volts.",
       "One volt is one joule per coulomb."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả xu hướng",
       "en": "Describing a trend"
      },
      "mau": [
       "Along the field lines, the potential decreases.",
       "A positive charge moves from a higher potential to a lower potential."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân",
       "en": "Explaining a cause"
      },
      "mau": [
       "Lightning often strikes tall trees because the distance to the cloud is smaller, so the electric field is stronger.",
       "A bird on a power line is safe because both feet are at almost the same potential."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết tiếng Anh khi giải thích từ “thế”, đọc công thức V = W/q, U = Ed, mô tả “điện thế giảm dọc theo đường sức”, trình bày bài tập ví dụ, kiểm tra bảng dự đoán của AI, chơi ô chữ, hộp quà, ghép thẻ và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they explain the word “potential”, read V = W/q and U = Ed aloud, describe “the potential decreases along the field lines”, present the worked example, check the AI table, play the crossword, mystery boxes and matching game, and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Điện thế V = A/q (20.1), W_M = V_M·q (20.4); đơn vị vôn (1 V = 1 J/C), kilôvôn; mốc điện thế; hiệu điện thế U_MN = V_M − V_N (20.2), A_NM = U_MN·q (20.3); E = U_MN/d_MN = (V_M − V_N)/MN (20.5), điện trường đều U = Ed; điện thế giảm dọc theo đường sức.",
     "en": "Electric potential V = A/q (20.1), W_M = V_M q (20.4); the volt (1 V = 1 J/C), the kilovolt; the reference potential; potential difference U_MN = V_M − V_N (20.2), A_NM = U_MN q (20.3); E = U_MN/d_MN = (V_M − V_N)/MN (20.5), in a uniform field U = Ed; the potential decreases along the field lines."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để định nghĩa, đọc công thức, mô tả xu hướng và giải thích hiện tượng trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and sentence frames in b) to define, read formulae, describe trends and explain phenomena in group work, reports and games."
    },
    "cognition": {
     "vi": "So sánh tương tự độ cao – điện thế; từ thế năng điện suy ra đại lượng không phụ thuộc q; lập luận dấu của U, chiều chuyển động của điện tích; suy luận U = Ed từ A = qEd; đánh giá dự đoán của AI bằng công thức.",
     "en": "Compare height and potential; derive a quantity that does not depend on q from potential energy; reason about the sign of U and the direction a charge moves; derive U = Ed from A = qEd; check an AI prediction with a formula."
    },
    "culture": {
     "vi": "Đường dây 500 kV Bắc – Nam, “cao thế, hạ thế” trong đời sống; pin 1,5 V, ắc quy 12 V; an toàn khi có giông sét: không trú dưới cây cao; nhà vật lí Alessandro Volta và đơn vị vôn.",
     "en": "The 500 kV North–South power line, “high voltage, low voltage” in daily life; 1.5 V batteries, 12 V car batteries; lightning safety: never shelter under a tall tree; the physicist Alessandro Volta and the volt."
    }
   },
   "phieu": {
    "tomTat": [
     "The electric potential at a point M is the work needed to bring a unit positive charge from infinity to M: V = A/q; it is related to potential energy by V_M = W_M/q. Its unit is the volt: 1 V = 1 J/C.",
     "The potential difference between M and N: U_MN = V_M − V_N; the work done to move q from N to M is A_NM = U_MN q. It is measured with a voltmeter.",
     "In a uniform electric field: U_MN = E·d, where d is the distance between M and N measured along a field line; so E = U/d (unit V/m). The potential decreases along the field lines."
    ],
    "viDu": {
     "de": "A positive charge of 2.0 μC moves from point A, where the electric potential is 150 V, to point B, where the electric potential is 50 V. Calculate the work done by the electric field on the charge.",
     "buoc": [
      "Step 1 – Identify the known values: q = 2.0 × 10⁻⁶ C, V_A = 150 V, V_B = 50 V.",
      "Step 2 – Find the potential difference: U_AB = V_A − V_B = 150 − 50 = 100 V.",
      "Step 3 – Use A_AB = qU_AB = 2.0 × 10⁻⁶ × 100 = 2.0 × 10⁻⁴ J. The work is positive: the positive charge moves to a lower potential, so the field does positive work."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A positive charge is released from rest and moves freely in a uniform electric field. Which statement is correct?",
      "chon": [
       "The electric potential and the electric potential energy of the charge both increase.",
       "The electric potential decreases, and the electric potential energy decreases.",
       "The electric potential increases, but the electric potential energy decreases.",
       "The electric potential remains constant, but the electric potential energy decreases."
      ],
      "dung": 1,
      "dap": "B. A free positive charge moves along the field lines, towards a lower potential; its potential energy W = qV also decreases (it turns into kinetic energy)."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "electric potential",
        "điện thế"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "electric potential energy",
        "thế năng điện"
       ],
       [
        "reference potential",
        "mốc điện thế"
       ]
      ],
      "dap": "1 – điện thế; 2 – hiệu điện thế; 3 – thế năng điện; 4 – mốc điện thế."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The unit of electric potential is the ______. One volt equals one ______ per coulomb. Along the field lines, the potential ______.",
      "dap": "volt (V); joule; decreases."
     },
     {
      "loai": "dungSai",
      "de": "Points M and N are in an electric field. V_M = 120 V and V_N = 20 V.",
      "y": [
       {
        "en": "U_MN = 100 V.",
        "dung": true
       },
       {
        "en": "U_NM = 100 V.",
        "dung": false
       },
       {
        "en": "The electric force does 3.0 × 10⁻⁴ J of work on a charge of +3.0 μC moving from M to N.",
        "dung": true
       },
       {
        "en": "An electron released at rest between M and N moves towards N.",
        "dung": false
       }
      ],
      "dap": "a True: 120 − 20 = 100 V. b False: U_NM = −100 V. c True: A = qU = 3.0 × 10⁻⁶ × 100 = 3.0 × 10⁻⁴ J. d False: an electron moves towards the higher potential, i.e. towards M."
     },
     {
      "loai": "tinh",
      "de": "Two large parallel metal plates are 5.0 cm apart and connected to a 200 V DC power supply. The negative plate is taken as the reference potential (V = 0). a) Derive the relationship between the electric potential V at a point between the plates and the electric field strength E. b) Calculate the electric potential at point P, which is 2.0 cm above the negative plate.",
      "dap": "a) Moving a distance x from the negative plate against the field, V = E·x. b) E = U/d = 200/0.050 = 4.0 × 10³ V/m; V_P = 4.0 × 10³ × 0.020 = 80 V."
     },
     {
      "loai": "tinh",
      "de": "Two parallel metal plates are 8.0 cm apart and connected to a 400 V power supply. The negative plate is the reference potential. Point P is 3.0 cm from the negative plate. Calculate: a) the electric field strength between the plates; b) the electric potential at P; c) the electric potential energy of a charge of +3.0 nC placed at P.",
      "dap": "a) E = 400/0.080 = 5.0 × 10³ V/m. b) V_P = 5.0 × 10³ × 0.030 = 150 V. c) W = qV_P = 3.0 × 10⁻⁹ × 150 = 4.5 × 10⁻⁷ J."
     },
     {
      "loai": "tinh",
      "de": "A uniform electric field has a strength of 2.0 × 10³ V/m. Points A and B lie on the same field line, 0.15 m apart, and the field points from A to B. If the electric potential at A is 500 V, calculate: a) the potential difference between A and B; b) the electric potential at B; c) the electric potential energy of an electron at B.",
      "dap": "a) U_AB = Ed = 2.0 × 10³ × 0.15 = 300 V. b) V_B = V_A − U_AB = 500 − 300 = 200 V. c) W = qV_B = −1.6 × 10⁻¹⁹ × 200 = −3.2 × 10⁻¹⁷ J."
     },
     {
      "loai": "giaiThich",
      "de": "A bird stands with both feet on a high-voltage power line. Explain why it is safe, while a person touching the line and the ground at the same time is in great danger.",
      "dap": "The bird's two feet are on the same wire, very close together, so they are at almost the same potential: the potential difference across the bird is almost zero and almost no current flows through it. A person touching the line and the ground has a huge potential difference (thousands of volts) across the body, so a large current flows."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 20, Lesson 20 – Electric potential, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 2 – Lớp 11): giữ nguyên lời ví dụ mẫu và câu 1–4, nhưng các giá trị số trong tài liệu bị mất khi đọc nên bài giảng tự chọn số (2,0 μC, 150 V, 50 V → 2,0·10⁻⁴ J; 5,0 cm, 200 V → 4 000 V/m, 80 V; 8,0 cm, 400 V, 3,0 cm, 3,0 nC → 5 000 V/m, 150 V, 4,5·10⁻⁷ J; 2,0·10³ V/m, 0,15 m, 500 V → 300 V, 200 V, −3,2·10⁻¹⁷ J); thêm câu nối cột, điền khuyết, đúng/sai (theo câu tự kiểm tra trang tóm tắt), giải thích (chim đậu trên dây điện)."
   },
   "docCongThuc": [
    [
     "V = A/q (20.1)",
     "V equals A over q",
     "The electric potential at M: the work needed to bring q from infinity to M, per unit charge."
    ],
    [
     "W_M = V_M q (20.4)",
     "W M equals V M times q",
     "Potential energy of a charge q placed at M."
    ],
    [
     "1 V = 1 J/C",
     "one volt equals one joule per coulomb",
     "The unit of electric potential and potential difference."
    ],
    [
     "U_MN = V_M − V_N (20.2)",
     "U M N equals V M minus V N",
     "The potential difference between M and N."
    ],
    [
     "A_NM = (V_M − V_N)q = U_MN q (20.3)",
     "A N M equals V M minus V N, times q, equals U M N times q",
     "The work done to move q from N to M."
    ],
    [
     "E = U_MN/d_MN = (V_M − V_N)/MN (20.5)",
     "E equals U M N over d M N",
     "In a uniform field (or for two very close points on a field line); so U = E d."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được định nghĩa điện thế, hiệu điện thế; viết đúng V = A/q, V_M = W_M/q, U_MN = V_M − V_N, A_NM = U_MN·q; nêu đơn vị vôn và 1 V = 1 J/C.",
      "en": "States the definitions of electric potential and potential difference; writes V = A/q, V_M = W_M/q, U_MN = V_M − V_N and A_NM = U_MN q correctly; gives the volt and 1 V = 1 J/C."
     },
     {
      "vi": "Vận dụng U = Ed, E = U/d trong điện trường đều; xác định đúng dấu của U và chiều chuyển động của điện tích dương, electron.",
      "en": "Uses U = Ed and E = U/d in a uniform field; finds the sign of U and the direction a positive charge or an electron moves."
     },
     {
      "vi": "Giải thích hiện tượng thực tế: chim đậu trên dây điện, sét đánh cây cao, cột thu lôi.",
      "en": "Explains real situations: a bird on a power line, lightning striking tall trees, lightning rods."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: electric potential, potential difference, electric potential energy, reference potential, volt, voltmeter.",
      "en": "Uses the key words correctly: electric potential, potential difference, electric potential energy, reference potential, volt, voltmeter."
     },
     {
      "vi": "Đọc được “U M N equals V M minus V N”; nói câu “Along the field lines, the potential decreases”.",
      "en": "Reads “U M N equals V M minus V N” aloud; says “Along the field lines, the potential decreases”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Hoàn thành câu: “One volt equals one … per …”.",
      "en": "Complete: “One volt equals one … per …”."
     },
     {
      "vi": "V_A = 50 V, V_B = 20 V. Tính U_AB và U_BA. (Đáp số: 30 V; −30 V)",
      "en": "V_A = 50 V, V_B = 20 V. Find U_AB and U_BA. (Answer: 30 V; −30 V)"
     },
     {
      "vi": "Viết nghĩa tiếng Việt của potential difference và reference potential.",
      "en": "Give the Vietnamese meaning of potential difference and reference potential."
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
     "vi": "So sánh thế năng trọng trường và thế năng điện; dự đoán.",
     "en": "Compare gravitational and electric potential energy; predict."
    },
    "noiDung": {
     "vi": "Bi lăn trên dốc theo các đường khác nhau; câu dự đoán.",
     "en": "A marble rolling down different paths; prediction question."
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
     "vi": "Đọc V_M, V_N và A_MN với ba đường đi, hai dấu điện tích.",
     "en": "Read V_M, V_N and A_MN for three paths and both signs of charge."
    },
    "noiDung": {
     "vi": "Mô phỏng vl11-dien-the; bảng số liệu.",
     "en": "Simulation vl11-dien-the; data table."
    },
    "sanPham": {
     "vi": "Bảng số liệu.",
     "en": "A data table."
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
     "vi": "Vẽ V theo x, kiểm tra A = qU_MN với mọi đường đi.",
     "en": "Plot V against x and check A = qU_MN for every path."
    },
    "noiDung": {
     "vi": "Bảng tính, biểu đồ.",
     "en": "Spreadsheet, chart."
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
     "vi": "Kiến thức: thế năng điện, điện thế và hiệu điện thế",
     "en": "Explain: electric potential energy, potential and potential difference"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu thế năng điện, điện thế, hiệu điện thế song ngữ; giải ví dụ.",
     "en": "State potential energy, potential and potential difference in both languages; solve an example."
    },
    "noiDung": {
     "vi": "V_M = W_M/q; U_MN = V_M − V_N; A_MN = qU_MN; E = U/d.",
     "en": "V_M = W_M/q; U_MN = V_M − V_N; A_MN = qU_MN; E = U/d."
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
     "vi": "Phản biện lời giải AI nói công phụ thuộc đường đi.",
     "en": "Question an AI claim that the work depends on the path."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra bằng số đo.",
     "en": "The mistake shown with readings."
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
     "vi": "Luyện tập, vận dụng vào pin, tia sét; củng cố từ vựng.",
     "en": "Practise and apply to batteries and lightning; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ thực tế, ghép thẻ, phiếu ra lớp.",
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
    "vi": "Bài 20. Điện thế",
    "en": "Lesson 20. Electric potential"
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
      "vi": "Hòn bi lăn từ trên dốc xuống so với điện tích di chuyển trong điện trường → đọc điện thế, công của lực điện theo các đường đi trên mô phỏng → tự rút ra A = qU_MN không phụ thuộc đường đi → kiểm chứng, phản biện cùng AI",
      "en": "A marble rolling downhill compared with a charge moving in a field → read potential and work along different paths on the simulation → find A = qU_MN, independent of path, yourself → check and question it with AI"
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
     "Good morning, class. Whether you take the stairs or the lift to the third floor, does your gravitational potential energy change by the same amount?",
     "Chào cả lớp. Đi cầu thang hay thang máy lên tầng ba, thế năng trọng trường của em thay đổi như nhau không?"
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
     "electric potential",
     "/ɪˈlektrɪk pəˈtenʃl/",
     "điện thế"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl11-dien-the (hai bản phẳng cách nhau d = 10 cm, hiệu điện thế U 0–200 V, bản dương có V = U, bản âm V = 0; điện tích q −5 đến 5 µC đi từ M đến N theo ba kiểu đường đi; V = U(1 − x/d); A_MN = q(V_M − V_N)). Bài cũ (vl11-bai20) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** thế năng điện, điện thế, hiệu điện thế.",
       "en": "**Recognise** electric potential energy, potential and potential difference."
      },
      {
       "vi": "**Đọc điện thế và công của lực điện trên mô phỏng** với các đường đi khác nhau, xử lí bằng bảng tính.",
       "en": "**Read potential and the work done by the field on the simulation** for different paths, and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức V = W/q, U_MN = V_M − V_N, A_MN = qU_MN.",
       "en": "**State V = W/q, U_MN = V_M − V_N and A_MN = qU_MN in Vietnamese and in English**."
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
         "vi": "So sánh bi lăn dốc và điện tích; dự đoán",
         "en": "Compare a rolling marble with a charge; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đọc V, A trên mô phỏng",
         "en": "Read V and A on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: V theo x, A theo đường đi",
         "en": "Spreadsheet: V against x, A against path"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Điện thế, hiệu điện thế song ngữ",
         "en": "Potential and potential difference in two languages"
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
         "vi": "Đề có lời giải trên trang, pin, tia sét",
         "en": "Practice test with solutions on the site, batteries, lightning"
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
         "vi": "Dùng kĩ thuật tìm kiếm để tự khai thác học liệu số, bài giảng điện tử, mô phỏng giúp hiểu khái niệm điện thế, hiệu điện thế.",
         "en": "Use search techniques to find digital resources, e-lessons and simulations that help you understand potential and potential difference."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Chọn công cụ số phù hợp (máy tính cầm tay, bảng tính, mô phỏng) để tính liên hệ giữa cường độ điện trường E và hiệu điện thế U.",
         "en": "Choose suitable digital tools (calculator, spreadsheet, simulation) to calculate the link between field strength E and potential difference U."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức, sắp xếp dữ liệu điện thế tại các điểm khác nhau thành bảng có cấu trúc để phân tích quan hệ giữa lực và năng lượng.",
         "en": "Organise data on the potential at different points in a structured table to analyse the link between force and energy."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình xử lí dữ liệu của AI: thu thập điện tích, vị trí → tính qua mô hình toán học → xuất kết quả điện thế; dùng công cụ tìm kiếm thông minh.",
         "en": "Explain how an AI processes data: collect charges and positions → calculate with a mathematical model → output the potential; use smart search tools."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống mô phỏng điện thế: dữ liệu đầu vào, thuật toán tính năng lượng, kết quả hiển thị đồ hoạ.",
         "en": "Describe a potential simulator: input data, an algorithm that calculates energy, and graphical output."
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
         "vi": "electric potential",
         "en": "electric potential"
        },
        {
         "vi": "/ɪˈlektrɪk pəˈtenʃl/",
         "en": "/ɪˈlektrɪk pəˈtenʃl/"
        },
        {
         "vi": "điện thế",
         "en": "điện thế"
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
         "vi": "electric potential energy",
         "en": "electric potential energy"
        },
        {
         "vi": "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
         "en": "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/"
        },
        {
         "vi": "thế năng điện",
         "en": "thế năng điện"
        }
       ],
       [
        {
         "vi": "reference potential",
         "en": "reference potential"
        },
        {
         "vi": "/ˈrefrəns pəˈtenʃl/",
         "en": "/ˈrefrəns pəˈtenʃl/"
        },
        {
         "vi": "mốc điện thế",
         "en": "mốc điện thế"
        }
       ],
       [
        {
         "vi": "volt (V)",
         "en": "volt (V)"
        },
        {
         "vi": "/vəʊlt/",
         "en": "/vəʊlt/"
        },
        {
         "vi": "vôn",
         "en": "vôn"
        }
       ],
       [
        {
         "vi": "voltmeter",
         "en": "voltmeter"
        },
        {
         "vi": "/ˈvəʊltmiːtə(r)/",
         "en": "/ˈvəʊltmiːtə(r)/"
        },
        {
         "vi": "vôn kế",
         "en": "vôn kế"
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
     "electric potential",
     "/ɪˈlektrɪk pəˈtenʃl/",
     "điện thế"
    ],
    [
     "potential difference",
     "/pəˈtenʃl ˈdɪfrəns/",
     "hiệu điện thế"
    ],
    [
     "electric potential energy",
     "/ɪˈlektrɪk pəˈtenʃl ˈenədʒi/",
     "thế năng điện"
    ],
    [
     "reference potential",
     "/ˈrefrəns pəˈtenʃl/",
     "mốc điện thế"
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
    "vi": "Thí nghiệm tại lớp: bi lăn trên dốc",
    "en": "Class experiment: a marble rolling downhill"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Đặt tấm bìa nghiêng, thả viên bi từ cùng một độ cao theo hai đường: thẳng xuống và chéo.",
       "en": "Tilt a board and release a marble from the same height down two paths: straight and diagonal."
      },
      {
       "vi": "So sánh tốc độ bi ở chân dốc.",
       "en": "Compare the marble's speed at the bottom."
      },
      {
       "vi": "Thế năng giảm bao nhiêu có phụ thuộc đường đi không?",
       "en": "Does the drop in potential energy depend on the path?"
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trọng lực sinh công như nhau theo hai đường vì",
       "en": "Gravity does the same work on both paths because"
      },
      "chon": [
       {
        "vi": "công chỉ phụ thuộc độ cao đầu và cuối.",
        "en": "the work depends only on the start and end heights."
       },
       {
        "vi": "hai đường dài bằng nhau.",
        "en": "the paths are the same length."
       },
       {
        "vi": "viên bi nhẹ.",
        "en": "the marble is light."
       },
       {
        "vi": "không có trọng lực.",
        "en": "there is no gravity."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lực điện trong điện trường đều cũng có tính chất tương tự: điện thế đóng vai trò như độ cao.",
       "en": "The electric force in a uniform field behaves the same way: potential plays the part of height."
      }
     }
    }
   ],
   "giang": [
    [
     "Potential is like height for charges.",
     "Điện thế giống như độ cao đối với điện tích."
    ]
   ],
   "meo": "Bỏ qua ma sát khi so sánh; mục đích là liên hệ ý tưởng."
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
      "vi": "Điện tích dương đi từ M đến N theo đường thẳng và theo đường cong vòng dài gấp ba. Công của lực điện",
      "en": "A positive charge goes from M to N along a straight line and along a curved detour three times longer. The work done by the field"
     }
    },
    {
     "ds": [
      {
       "vi": "A. đường cong lớn gấp ba.",
       "en": "A. is three times larger on the curve."
      },
      {
       "vi": "B. như nhau.",
       "en": "B. is the same."
      },
      {
       "vi": "C. đường cong nhỏ hơn.",
       "en": "C. is smaller on the curve."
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
    "vi": "Đọc trên mô phỏng",
    "en": "Read on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thế năng điện và điện thế (mô phỏng của Góc Lý Tin)",
       "en": "Electric potential energy and potential (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl11-dien-the.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; U = 100 V, x_M = 2 cm, x_N = 8 cm, q = 2 µC cho A_MN = 120 µJ",
      "ds": [
       {
        "vi": "Đặt U = 100 V, x_M = 2 cm, x_N = 8 cm, q = 2 µC. Ghi V_M, V_N và A_MN với ba kiểu đường đi.",
        "en": "Set U = 100 V, x_M = 2 cm, x_N = 8 cm, q = 2 µC. Record V_M, V_N and A_MN for the three paths."
       },
       {
        "vi": "Đổi q = −2 µC: dấu của công thay đổi thế nào?",
        "en": "Set q = −2 µC: how does the sign of the work change?"
       },
       {
        "vi": "Đổi U = 200 V: V_M, V_N, A_MN thay đổi thế nào?",
        "en": "Set U = 200 V: how do V_M, V_N and A_MN change?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "The work is the same for every path.",
     "Công như nhau với mọi đường đi."
    ]
   ],
   "lenh": [
    [
     "Compare the work along the three paths.",
     "So sánh công trên ba đường đi."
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
        "vi": "q (µC)",
        "en": "q (µC)"
       },
       {
        "vi": "V_M (V)",
        "en": "V_M (V)"
       },
       {
        "vi": "V_N (V)",
        "en": "V_N (V)"
       },
       {
        "vi": "Đường đi",
        "en": "Path"
       },
       {
        "vi": "A_MN (µJ)",
        "en": "A_MN (µJ)"
       }
      ],
      "hang": [
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "80",
         "en": "80"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "thẳng",
         "en": "straight"
        },
        {
         "vi": "120",
         "en": "120"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "80",
         "en": "80"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "gấp khúc",
         "en": "two pieces"
        },
        {
         "vi": "120",
         "en": "120"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "80",
         "en": "80"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "cong vòng",
         "en": "curved"
        },
        {
         "vi": "120",
         "en": "120"
        }
       ],
       [
        {
         "vi": "−2",
         "en": "−2"
        },
        {
         "vi": "80",
         "en": "80"
        },
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "thẳng",
         "en": "straight"
        },
        {
         "vi": "−120",
         "en": "−120"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "A negative charge gets negative work here.",
     "Điện tích âm nhận công âm ở đây."
    ]
   ],
   "meo": "Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Điện thế theo vị trí bằng bảng tính",
    "en": "Potential against position in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột x từ 0 đến 10 cm, cột V = 100*(1 − x/10). Vẽ V theo x.",
       "en": "Column x from 0 to 10 cm, column V = 100*(1 − x/10). Plot V against x."
      },
      {
       "vi": "Hệ số góc của đồ thị liên hệ thế nào với E?",
       "en": "How does the slope relate to E?"
      },
      {
       "vi": "Cột A_tính = q*(V_M − V_N), so với A đọc được.",
       "en": "Column A_calc = q*(V_M − V_N); compare with the A you read."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: V giảm đều theo x, hệ số góc −10 V/cm = −1000 V/m = −E; A_tính = A đọc = 120 µJ.",
      "en": "Sample result: V falls steadily with x, slope −10 V/cm = −1000 V/m = −E; A_calc = A read = 120 µJ."
     }
    }
   ],
   "giang": [
    [
     "Potential falls along the field lines.",
     "Điện thế giảm theo chiều đường sức."
    ]
   ],
   "meo": "Năng lực số: công thức theo cột, hệ số góc."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Điện thế và hiệu điện thế",
    "en": "Potential and potential difference"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Công của lực điện khi điện tích di chuyển trong điện trường không phụ thuộc hình dạng đường đi, chỉ phụ thuộc điểm đầu và điểm cuối. Lực điện là lực thế.",
       "en": "The work done by the electric force does not depend on the path, only on the start and end points. The electric force is conservative."
      },
      {
       "vi": "Điện thế V_M = W_M/q (V); hiệu điện thế U_MN = V_M − V_N.",
       "en": "Potential V_M = W_M/q (V); potential difference U_MN = V_M − V_N."
      },
      {
       "vi": "A_MN = qU_MN. Trong điện trường đều U = Ed; điện thế giảm theo chiều đường sức.",
       "en": "A_MN = qU_MN. In a uniform field U = Ed; potential falls along the field lines."
      }
     ]
    }
   ],
   "giang": [
    [
     "Voltage is energy per unit charge.",
     "Hiệu điện thế là năng lượng trên một đơn vị điện tích."
    ]
   ],
   "lenh": [
    [
     "Explain what 9 volts on a battery means.",
     "Giải thích 9 V trên pin nghĩa là gì."
    ]
   ],
   "tu": [
    [
     "potential difference",
     "/pəˈtenʃl ˈdɪfrəns/",
     "hiệu điện thế"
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
      "vi": "Electron (q = −1,6·10⁻¹⁹ C) đi từ điểm có điện thế 0 V đến điểm có điện thế 100 V. Tính công của lực điện.",
      "en": "An electron (q = −1.6 × 10⁻¹⁹ C) moves from 0 V to 100 V. Find the work done by the field."
     }
    },
    {
     "ds": [
      {
       "vi": "U_MN = V_M − V_N = 0 − 100 = −100 V.",
       "en": "U_MN = V_M − V_N = 0 − 100 = −100 V."
      },
      {
       "vi": "A = qU_MN = (−1,6·10⁻¹⁹)(−100) = 1,6·10⁻¹⁷ J: lực điện sinh công dương, electron được tăng tốc.",
       "en": "A = qU_MN = (−1.6 × 10⁻¹⁹)(−100) = 1.6 × 10⁻¹⁷ J: positive work, so the electron speeds up."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Electrons are pushed towards higher potential.",
     "Electron bị đẩy về phía điện thế cao hơn."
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
      "vi": "Câu hỏi: điện tích đi từ M đến N theo đường cong dài gấp ba đường thẳng. Công thay đổi thế nào? Chatbot: “Quãng đường dài gấp ba nên công lớn gấp ba.”",
      "en": "Question: a charge goes from M to N along a curve three times longer than the straight path. How does the work change? A chatbot: “Three times the distance, so three times the work.”"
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
        "vi": "Công của lực điện không phụ thuộc đường đi: A = qU_MN như nhau.",
        "en": "The work done by the electric force does not depend on the path: A = qU_MN is the same."
       },
       {
        "vi": "Công giảm ba lần.",
        "en": "The work falls threefold."
       },
       {
        "vi": "Công bằng 0.",
        "en": "The work is zero."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Mô phỏng: ba đường đi đều cho A_MN = 120 µJ.",
       "en": "Simulation: all three paths give A_MN = 120 µJ."
      }
     }
    }
   ],
   "giang": [
    [
     "Some forces do not care about the route.",
     "Có những lực không phụ thuộc đường đi."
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
       "vi": "Điện tích q = 3 µC đi giữa hai điểm có U_MN = 50 V. Công của lực điện là",
       "en": "A charge q = 3 µC moves between points with U_MN = 50 V. The work done is"
      },
      "chon": [
       {
        "vi": "150 µJ.",
        "en": "150 µJ."
       },
       {
        "vi": "53 µJ.",
        "en": "53 µJ."
       },
       {
        "vi": "16,7 µJ.",
        "en": "16.7 µJ."
       },
       {
        "vi": "0.",
        "en": "0."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "A = qU = 3·50 = 150 µJ.",
       "en": "A = qU = 3 × 50 = 150 µJ."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 20 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 20 practice test with solutions on Góc Lý Tin."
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
    "vi": "Hiệu điện thế quanh ta",
    "en": "Potential difference around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Pin 1,5 V: mỗi culông điện tích đi qua mạch nhận 1,5 J năng lượng.",
       "en": "A 1.5 V cell gives each coulomb of charge 1.5 J of energy."
      },
      {
       "vi": "Tia sét: hiệu điện thế giữa đám mây và mặt đất lên tới hàng trăm triệu vôn.",
       "en": "Lightning: the potential difference between cloud and ground can reach hundreds of millions of volts."
      },
      {
       "vi": "Chim đậu trên một dây điện không bị giật vì hai chân gần như cùng điện thế.",
       "en": "A bird on one power line is safe because both feet are at almost the same potential."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao người chạm cùng lúc dây điện và đất thì nguy hiểm?",
      "en": "Discuss: why is touching a live wire and the ground at once dangerous?"
     }
    }
   ],
   "giang": [
    [
     "Danger comes from a potential difference.",
     "Nguy hiểm đến từ hiệu điện thế."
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
        "electric potential",
        "điện thế"
       ],
       [
        "potential difference",
        "hiệu điện thế"
       ],
       [
        "electric potential energy",
        "thế năng điện"
       ],
       [
        "reference potential",
        "mốc điện thế"
       ],
       [
        "volt (V)",
        "vôn"
       ],
       [
        "voltmeter",
        "vôn kế"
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
       "vi": "Viết công thức hiệu điện thế và công của lực điện, đọc bằng tiếng Anh.",
       "en": "Write the formulas for potential difference and work and read them in English."
      },
      {
       "vi": "Công của lực điện có phụ thuộc đường đi không?",
       "en": "Does the work done by the field depend on the path?"
      },
      {
       "vi": "V_M = 30 V, V_N = 10 V, q = 1 µC. Tính A_MN.",
       "en": "V_M = 30 V, V_N = 10 V, q = 1 µC. Find A_MN."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: A = 20 µJ.",
      "en": "Answer to question 3: A = 20 µJ."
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
      "vi": "Bài sau: tụ điện. Về nhà làm đề tự luyện Bài 20 trên Góc Lý Tin.",
      "en": "Next lesson: capacitors. At home, do the Lesson 20 practice test on Góc Lý Tin."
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
