/* Bài giảng song ngữ – Bài 8. Mô hình động học phân tử chất khí – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai08.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: D = kT/(6πηa), ⟨r²⟩ = 4Dt. Sau 30 s: 20 °C, d = 1 µm → ⟨r²⟩ ≈ 51 µm² (D ≈ 4,3·10⁻¹³ m²/s); 60 °C, d = 1 µm → ≈ 126 µm²; 90 °C → ≈ 205 µm²; 20 °C, d = 2 µm → ≈ 26 µm². Số liệu đo trên mô phỏng dao động quanh các giá trị này vì chuyển động ngẫu nhiên. AI sai: hạt Brown chuyển động là do chúng tự sống, như vi khuẩn.
   Bài cũ vl12-bai08 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai08-moi",
 "tomTat": "../#/bai/bai-8-mo-hinh-dong-hoc-phan-tu-chat-khi",
 "tieuDe": {
  "vi": "Bài 8. Mô hình động học phân tử chất khí (khung Góc Lý Tin)",
  "en": "Lesson 8. The kinetic molecular model of gases (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 10 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Hai cốc nước nóng và lạnh, lọ mực hoặc thuốc tím, ống nhỏ giọt.",
     "en": "Two cups of hot and cold water, ink or potassium permanganate, a dropper."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng bài trình bày ngắn bằng tiếng Anh (3 phút/nhóm) “Why do we use the ideal gas model?” hoặc làm sơ đồ tư duy số (slide 14) hoàn toàn bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter; instead, each group gives a short English presentation (3 minutes) “Why do we use the ideal gas model?” or makes the digital mind map (slide 14) fully in English. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "kinetic theory of gases",
     "am": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "nghia": "thuyết động học phân tử chất khí",
     "cau": "The basic assumptions of the kinetic theory of gases help explain macroscopic properties through microscopic behaviour."
    },
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "An ideal gas is a theoretical model in which particles are treated as having negligible volume and no intermolecular forces."
    },
    {
     "tu": "average speed",
     "am": "/ˈævərɪdʒ spiːd/",
     "nghia": "tốc độ trung bình",
     "cau": "While individual speeds vary, the average speed of gas molecules increases at higher temperatures."
    },
    {
     "tu": "perfectly elastic collision",
     "am": "/ˈpɜːfɪktli ɪˈlæstɪk kəˈlɪʒn/",
     "nghia": "va chạm hoàn toàn đàn hồi",
     "cau": "In the ideal gas model, all collisions between molecules and the container walls are perfectly elastic collisions."
    },
    {
     "tu": "point mass",
     "am": "/pɔɪnt mæs/",
     "nghia": "chất điểm",
     "cau": "To simplify calculations, molecules of an ideal gas are treated as point masses with negligible size."
    },
    {
     "tu": "intermolecular force",
     "am": "/ˌɪntəməˈlekjələ fɔːs/",
     "nghia": "lực liên kết phân tử",
     "cau": "Intermolecular forces between gas molecules are extremely weak because of the large distances between them."
    },
    {
     "tu": "pressure",
     "am": "/ˈpreʃə(r)/",
     "nghia": "áp suất",
     "cau": "Gas molecules colliding continuously with the walls of a container create pressure."
    },
    {
     "tu": "macroscopic",
     "am": "/ˌmækrəʊˈskɒpɪk/",
     "nghia": "vĩ mô",
     "cau": "Pressure and temperature are macroscopic properties resulting from microscopic particle behaviour."
    },
    {
     "tu": "microscopic",
     "am": "/ˌmaɪkrəˈskɒpɪk/",
     "nghia": "vi mô",
     "cau": "The kinetic theory connects the microscopic motion of particles to observable gas laws."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả chuyển động của phân tử",
       "en": "Describing molecular motion"
      },
      "mau": [
       "Gas molecules move randomly and continuously in all directions.",
       "Between two collisions, a molecule moves in a straight line at constant speed."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng mô hình (nguyên nhân – kết quả)",
       "en": "Explaining with the model (cause and effect)"
      },
      "mau": [
       "When the volume decreases, the molecules hit the walls more often, so the pressure increases.",
       "The smoke particles move randomly because they are hit unevenly by air molecules."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh",
       "en": "Comparing"
      },
      "mau": [
       "The distances between molecules in a gas are much larger than in a solid.",
       "The intermolecular forces in a gas are much weaker than in a solid."
      ]
     },
     {
      "chucNang": {
       "vi": "Nêu giả thiết của mô hình",
       "en": "Stating the assumptions of a model"
      },
      "mau": [
       "In the ideal gas model, molecules are treated as point masses.",
       "We assume that all collisions are perfectly elastic."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu giải thích bằng tiếng Anh khi mô tả thí nghiệm hạt khói, giải thích Hoạt động tr.36 theo 3 bước, nêu nguồn mô phỏng đáng tin, chữa câu đúng/sai và trả lời phiếu ra lớp.",
     "en": "Ss produce English explanations when they describe the smoke-cell experiment, explain the activity on page 36 in 3 steps, say why a simulation source is reliable, correct the true-or-false statements and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Chuyển động Brown; phân tử khí chuyển động hỗn loạn, không ngừng, nhiệt độ càng cao tốc độ trung bình càng lớn; lực liên kết phân tử rất yếu; mô hình động học phân tử; khí lí tưởng; áp suất do va chạm của phân tử với thành bình.",
     "en": "Brownian motion; gas molecules in continuous random motion, faster at higher temperatures; very weak intermolecular forces; the kinetic model; the ideal gas; pressure from molecular collisions with the container walls."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả, giải thích nguyên nhân – kết quả, so sánh khí với chất rắn trong hoạt động cặp, nhóm và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe, explain cause and effect and compare gases with solids in pair work, group work and the games."
    },
    "cognition": {
     "vi": "Từ quan sát (hạt khói, lọ nước hoa) đến xây dựng mô hình, dùng mô hình dự đoán (giảm V thì p tăng) và đánh giá mô hình (khi nào khí thực gần lí tưởng); liên hệ vi mô – vĩ mô.",
     "en": "From observing (smoke particles, perfume) to building a model, using it to predict (smaller V gives larger p) and evaluating it (when a real gas is nearly ideal); linking the microscopic and the macroscopic."
    },
    "culture": {
     "vi": "Bơm lốp xe đạp, xe máy; mùi nước hoa trong lớp; ô nhiễm không khí, bụi mịn ở các thành phố Việt Nam và giải pháp giữ không khí sạch ở Phú Quốc.",
     "en": "Pumping bicycle and motorbike tyres; perfume in the classroom; air pollution and fine dust in Vietnamese cities and ways to keep the air clean in Phu Quoc."
    }
   },
   "phieu": {
    "tomTat": [
     "Kinetic model of gases: a gas consists of a very large number of very small molecules that are far apart compared with their size. The molecules are in continuous, random motion. The higher the temperature, the greater the average speed of the molecules.",
     "Ideal gas model: molecules are treated as point masses; there are no intermolecular forces except during collisions; all collisions are perfectly elastic.",
     "Origin of pressure: the molecules collide frequently with the container walls. Each collision exerts a tiny force on the wall; the total force per unit area is the macroscopic pressure of the gas.",
     "Average speed of n molecules: v̄ = (v₁ + v₂ + … + vₙ)/n."
    ],
    "viDu": {
     "de": "Using the kinetic theory of gases, explain why the pressure of a fixed mass of gas increases when its volume is decreased at constant temperature.",
     "buoc": [
      "Step 1 – Identify what stays the same: the temperature is constant, so the average speed (and average kinetic energy) of the molecules does not change, and each collision with the wall exerts the same average force. The number of molecules is fixed.",
      "Step 2 – Use the model: a smaller volume packs the same molecules into a smaller space, so the number density (molecules per unit volume) increases and the molecules hit the walls more frequently.",
      "Step 3 – Conclude: more collisions per second on each square metre of wall give a greater total force per unit area, so the pressure increases. (Halving the volume doubles the number density and doubles the pressure – Boyle's law, Lesson 9.)"
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following is NOT an assumption of the ideal gas model?",
      "chon": [
       "Molecules are treated as point masses.",
       "All collisions are perfectly elastic.",
       "Molecules attract each other strongly at all times.",
       "There are no intermolecular forces except during collisions."
      ],
      "dung": 2,
      "dap": "C. In the ideal gas model there are no intermolecular forces except during collisions."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "macroscopic",
        "vĩ mô"
       ],
       [
        "microscopic",
        "vi mô"
       ],
       [
        "point mass",
        "chất điểm"
       ],
       [
        "kinetic theory of gases",
        "thuyết động học phân tử chất khí"
       ]
      ],
      "dap": "1 – vĩ mô; 2 – vi mô; 3 – chất điểm; 4 – thuyết động học phân tử chất khí."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Gas molecules are in continuous, ______ motion. The higher the temperature, the greater the ______ speed of the molecules.",
      "dap": "random; average."
     },
     {
      "loai": "dungSai",
      "de": "Decide whether each statement about a gas in a closed container is true or false.",
      "y": [
       {
        "en": "The pressure of the gas is caused by molecules colliding with the container walls.",
        "dung": true
       },
       {
        "en": "Pressure is a microscopic property of a single molecule.",
        "dung": false
       },
       {
        "en": "In an ideal gas, molecules attract each other strongly between collisions.",
        "dung": false
       },
       {
        "en": "Between two collisions, a gas molecule moves in a straight line at constant speed.",
        "dung": true
       }
      ],
      "dap": "a True. b False: pressure is a macroscopic property, the average effect of a huge number of collisions. c False: in an ideal gas there are no forces between molecules except during collisions. d True: no force acts on it between collisions (gravity is negligible)."
     },
     {
      "loai": "tinh",
      "de": "Five gas molecules have speeds of 380 m/s, 420 m/s, 460 m/s, 500 m/s and 540 m/s. (a) Calculate their average speed. (b) What happens to the average speed if the gas is heated?",
      "dap": "(a) v̄ = (380 + 420 + 460 + 500 + 540)/5 = 2 300/5 = 460 m/s. (b) It increases: the higher the temperature, the greater the average speed of the molecules."
     },
     {
      "loai": "giaiThich",
      "de": "Explain how observing Brownian motion of smoke particles in air provides evidence for the kinetic model of gases.",
      "dap": "The smoke particles move in random zigzag paths. They are much larger than air molecules but are hit from all sides by fast-moving, invisible air molecules; at each moment the hits are uneven, so the particle is pushed in a random direction. This shows that air molecules are in continuous, random motion."
     },
     {
      "loai": "giaiThich",
      "de": "A sealed rigid container holds a fixed mass of oxygen. Explain, in terms of molecular motion and collisions, why the pressure increases when the container is heated.",
      "dap": "The volume and the number of molecules stay the same. Heating increases the average speed of the molecules, so they hit the walls more often and each collision exerts a larger force. The total force per unit area increases, so the pressure increases."
     },
     {
      "loai": "giaiThich",
      "de": "Compare the intermolecular forces and the typical distances between molecules in a gas with those in a solid. Why are these differences important for the ideal gas model?",
      "dap": "In a solid, molecules are very close together (about one molecule size apart) and the forces between them are strong, so they only vibrate about fixed positions. In a gas, the distances are many times larger than the molecules and the forces are very weak. So we can ignore the size of the molecules (point masses) and the forces between them except during collisions – the main assumptions of the ideal gas model."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 8, Lesson 12.8, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu (gộp 4 bước thành 3 bước) và 3 câu giải thích của tài liệu; thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu tính tốc độ trung bình (số liệu tự soạn, cỡ tốc độ phân tử oxygen ở nhiệt độ phòng). Tài liệu không có số liệu sai cần sửa."
   },
   "docCongThuc": [
    [
     "v̄ = (v₁ + v₂ + … + vₙ)/n",
     "v bar equals v one plus v two plus … plus v n, all over n",
     "The average speed equals the sum of the speeds divided by the number of molecules."
    ],
    [
     "p = F/S",
     "p equals F over S",
     "Pressure equals the force acting perpendicular to a surface divided by its area."
    ],
    [
     "1 Pa = 1 N/m²",
     "one pascal equals one newton per square metre",
     "The SI unit of pressure."
    ],
    [
     "p ∝ 1/V (constant T)",
     "p is inversely proportional to V at constant temperature",
     "Halving the volume doubles the pressure (prediction from the model, tested in Lesson 9)."
    ],
    [
     "≈ 4 × 10² m/s",
     "about four times ten to the two metres per second (about four hundred metres per second)",
     "The typical average speed of oxygen molecules at room temperature."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả và giải thích được chuyển động Brown, nêu được ba ý của mô hình động học phân tử chất khí.",
      "en": "Describes and explains Brownian motion and states the three ideas of the kinetic model of gases."
     },
     {
      "vi": "Nêu đúng các giả thiết của mô hình khí lí tưởng; giải thích áp suất bằng va chạm của phân tử với thành bình.",
      "en": "States the assumptions of the ideal gas model correctly and explains pressure by molecular collisions with the walls."
     },
     {
      "vi": "Dùng mô hình dự đoán đúng sự thay đổi áp suất khi giảm thể tích hoặc tăng nhiệt độ.",
      "en": "Uses the model to predict correctly how the pressure changes when the volume decreases or the temperature rises."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: ideal gas, point mass, perfectly elastic collision, intermolecular force, macroscopic, microscopic.",
      "en": "Uses the key words correctly: ideal gas, point mass, perfectly elastic collision, intermolecular force, macroscopic, microscopic."
     },
     {
      "vi": "Nói được câu giải thích nguyên nhân – kết quả theo mẫu (“…, so the pressure increases”).",
      "en": "Gives a cause-and-effect explanation using a sentence frame (“…, so the pressure increases”)."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Nêu ba giả thiết của mô hình khí lí tưởng (bằng tiếng Anh).",
      "en": "State the three assumptions of the ideal gas model in English."
     },
     {
      "vi": "Vì sao bơm thêm khí vào lốp xe (thể tích gần như không đổi) thì áp suất tăng?",
      "en": "Why does the pressure rise when you pump more air into a tyre (with almost the same volume)?"
     },
     {
      "vi": "Ghép nghĩa: macroscopic, microscopic, point mass.",
      "en": "Give the meaning of: macroscopic, microscopic, point mass."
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
     "vi": "Gợi tò mò về chuyển động của phân tử; dự đoán.",
     "en": "Spark curiosity about molecular motion; predict."
    },
    "noiDung": {
     "vi": "Video hộp khói; câu dự đoán.",
     "en": "Smoke cell video; prediction question."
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
     "vi": "Đo ⟨r²⟩ khi đổi nhiệt độ và đường kính hạt.",
     "en": "Measure ⟨r²⟩ while changing temperature and particle diameter."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-chuyen-dong-brown; bảng số liệu.",
     "en": "Simulation vl12-chuyen-dong-brown; data table."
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
     "vi": "Vẽ ⟨r²⟩ theo nhiệt độ; so với 4Dt.",
     "en": "Plot ⟨r²⟩ against temperature; compare with 4Dt."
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
     "vi": "Kiến thức: mô hình động học phân tử chất khí",
     "en": "Explain: the kinetic molecular model of gases"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu mô hình động học phân tử, khí lí tưởng song ngữ.",
     "en": "State the kinetic model and the ideal gas in both languages."
    },
    "noiDung": {
     "vi": "Phân tử chuyển động hỗn loạn không ngừng; nhiệt độ cao thì nhanh; khí lí tưởng: phân tử là chất điểm, chỉ tương tác khi va chạm.",
     "en": "Molecules move randomly and never stop; faster when hotter; ideal gas: point molecules that interact only in collisions."
    },
    "sanPham": {
     "vi": "Vở ghi.",
     "en": "Notes."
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
     "vi": "Phản biện lời giải AI nói hạt Brown tự chuyển động.",
     "en": "Question an AI claim that Brownian particles move on their own."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra.",
     "en": "The mistake named."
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
     "vi": "Luyện tập, vận dụng vào khuếch tán, mùi hương; củng cố từ vựng.",
     "en": "Practise and apply to diffusion and smells; review vocabulary."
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
    "vi": "Chương II. Khí lí tưởng",
    "en": "Chapter II. Ideal gases"
   },
   "tieu": {
    "vi": "Bài 8. Mô hình động học phân tử chất khí",
    "en": "Lesson 8. The kinetic molecular model of gases"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Hạt khói chuyển động hỗn loạn trong hộp khói → đo độ dịch chuyển bình phương trung bình của hạt Brown trên mô phỏng → tự rút ra phân tử chuyển động nhanh hơn khi nóng hơn → kiểm chứng, phản biện cùng AI",
      "en": "Smoke particles jiggle in a smoke cell → measure the mean square displacement of Brownian particles on the simulation → find that molecules move faster when hotter yourself → check and question it with AI"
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
     "Good morning, class. When someone sprays perfume at the front of the room, why can people at the back smell it a little later?",
     "Chào cả lớp. Có người xịt nước hoa ở đầu lớp, vì sao một lúc sau cuối lớp cũng ngửi thấy?"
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
     "kinetic theory of gases",
     "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "thuyết động học phân tử chất khí"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-chuyen-dong-brown (300 hạt trong nước, t 0–90 °C, đường kính 0,5–3 µm; độ nhớt nước theo nhiệt độ; D = kT/(6πηa); ⟨r²⟩ = 4Dt). Bài cũ (vl12-bai08) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** chuyển động Brown và các nội dung của mô hình động học phân tử chất khí.",
       "en": "**Recognise** Brownian motion and the ideas of the kinetic model of gases."
      },
      {
       "vi": "**Đo độ dịch chuyển của hạt Brown trên mô phỏng** khi đổi nhiệt độ và kích thước hạt, xử lí bằng bảng tính.",
       "en": "**Measure Brownian particle displacement on the simulation** while changing temperature and particle size, and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** mô hình động học phân tử và khái niệm khí lí tưởng.",
       "en": "**State the kinetic model and what an ideal gas is in Vietnamese and in English**."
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
         "vi": "Xem hạt khói trong hộp khói; dự đoán",
         "en": "Watch smoke particles in a smoke cell; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo ⟨r²⟩ trên mô phỏng",
         "en": "Measure ⟨r²⟩ on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: ⟨r²⟩ theo nhiệt độ",
         "en": "Spreadsheet: ⟨r²⟩ against temperature"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Mô hình động học phân tử song ngữ",
         "en": "The kinetic model in two languages"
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
         "vi": "Đề có lời giải trên trang, khuếch tán, mùi hương",
         "en": "Practice test with solutions on the site, diffusion, smells"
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
         "vi": "Dùng kĩ thuật tìm kiếm để khai thác mô phỏng về chuyển động Brown và chuyển động hỗn loạn của phân tử khí; lọc nguồn tin cậy.",
         "en": "Use search skills to find simulations of Brownian motion and the random motion of gas molecules; filter for reliable sources."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tạo sơ đồ tư duy số hoặc bài trình chiếu hệ thống hoá các giả thuyết của thuyết động học phân tử chất khí.",
         "en": "Make a digital mind map or slides that sum up the assumptions of the kinetic theory of gases."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng để hình dung chuyển động của phân tử mà mắt thường không thấy được.",
         "en": "Use simulation software to picture the motion of molecules that we cannot see."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu cách máy tính/AI xử lí rất nhiều dữ liệu vị trí, vận tốc phân tử để dựng mô hình chuyển động; đánh giá công cụ minh hoạ giả thuyết.",
         "en": "Understand how a computer or AI handles huge data on molecular positions and velocities to build a model of motion; judge tools that illustrate the assumptions."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số (số hạt, tốc độ hạt) trong mô phỏng để quan sát áp suất lên thành bình thay đổi.",
         "en": "Test and change the inputs (number of particles, particle speed) in a simulation and watch the pressure on the walls change."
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
         "vi": "kinetic theory of gases",
         "en": "kinetic theory of gases"
        },
        {
         "vi": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
         "en": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/"
        },
        {
         "vi": "thuyết động học phân tử chất khí",
         "en": "thuyết động học phân tử chất khí"
        }
       ],
       [
        {
         "vi": "ideal gas",
         "en": "ideal gas"
        },
        {
         "vi": "/aɪˈdiːəl ɡæs/",
         "en": "/aɪˈdiːəl ɡæs/"
        },
        {
         "vi": "khí lí tưởng",
         "en": "khí lí tưởng"
        }
       ],
       [
        {
         "vi": "average speed",
         "en": "average speed"
        },
        {
         "vi": "/ˈævərɪdʒ spiːd/",
         "en": "/ˈævərɪdʒ spiːd/"
        },
        {
         "vi": "tốc độ trung bình",
         "en": "tốc độ trung bình"
        }
       ],
       [
        {
         "vi": "perfectly elastic collision",
         "en": "perfectly elastic collision"
        },
        {
         "vi": "/ˈpɜːfɪktli ɪˈlæstɪk kəˈlɪʒn/",
         "en": "/ˈpɜːfɪktli ɪˈlæstɪk kəˈlɪʒn/"
        },
        {
         "vi": "va chạm hoàn toàn đàn hồi",
         "en": "va chạm hoàn toàn đàn hồi"
        }
       ],
       [
        {
         "vi": "point mass",
         "en": "point mass"
        },
        {
         "vi": "/pɔɪnt mæs/",
         "en": "/pɔɪnt mæs/"
        },
        {
         "vi": "chất điểm",
         "en": "chất điểm"
        }
       ],
       [
        {
         "vi": "intermolecular force",
         "en": "intermolecular force"
        },
        {
         "vi": "/ˌɪntəməˈlekjələ fɔːs/",
         "en": "/ˌɪntəməˈlekjələ fɔːs/"
        },
        {
         "vi": "lực liên kết phân tử",
         "en": "lực liên kết phân tử"
        }
       ],
       [
        {
         "vi": "pressure",
         "en": "pressure"
        },
        {
         "vi": "/ˈpreʃə(r)/",
         "en": "/ˈpreʃə(r)/"
        },
        {
         "vi": "áp suất",
         "en": "áp suất"
        }
       ],
       [
        {
         "vi": "macroscopic",
         "en": "macroscopic"
        },
        {
         "vi": "/ˌmækrəʊˈskɒpɪk/",
         "en": "/ˌmækrəʊˈskɒpɪk/"
        },
        {
         "vi": "vĩ mô",
         "en": "vĩ mô"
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
     "kinetic theory of gases",
     "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "thuyết động học phân tử chất khí"
    ],
    [
     "ideal gas",
     "/aɪˈdiːəl ɡæs/",
     "khí lí tưởng"
    ],
    [
     "average speed",
     "/ˈævərɪdʒ spiːd/",
     "tốc độ trung bình"
    ],
    [
     "perfectly elastic collision",
     "/ˈpɜːfɪktli ɪˈlæstɪk kəˈlɪʒn/",
     "va chạm hoàn toàn đàn hồi"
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
    "vi": "Thí nghiệm thật: chuyển động Brown trong hộp khói",
    "en": "Real experiment: Brownian motion in a smoke cell"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Quan sát chuyển động Brown bằng hộp khói",
       "en": "Observing Brownian motion with a smoke cell"
      },
      "yt": "2Lthk5K3z7A",
      "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Khói được bơm vào một hộp nhỏ, chiếu sáng và nhìn qua kính hiển vi.",
        "en": "Smoke is put in a small cell, lit up and viewed through a microscope."
       },
       {
        "vi": "Các chấm sáng chuyển động thế nào?",
        "en": "How do the bright specks move?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hạt khói chuyển động hỗn loạn vì",
       "en": "The smoke particles jiggle randomly because"
      },
      "chon": [
       {
        "vi": "các phân tử khí vô hình liên tục va vào chúng từ mọi phía.",
        "en": "invisible air molecules keep hitting them from all sides."
       },
       {
        "vi": "hạt khói có sự sống.",
        "en": "the smoke particles are alive."
       },
       {
        "vi": "có gió trong hộp.",
        "en": "there is wind in the cell."
       },
       {
        "vi": "ánh sáng đẩy chúng.",
        "en": "the light pushes them."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chuyển động Brown là bằng chứng các phân tử khí chuyển động không ngừng.",
       "en": "Brownian motion is evidence that gas molecules never stop moving."
      }
     }
    }
   ],
   "giang": [
    [
     "We see the smoke, but not the molecules hitting it.",
     "Ta thấy hạt khói, nhưng không thấy phân tử va vào nó."
    ]
   ],
   "meo": "Làm thật: nhỏ một giọt mực vào cốc nước nóng và cốc nước lạnh, so tốc độ loang."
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
      "vi": "Hạt Brown trong nước nóng so với nước lạnh sẽ",
      "en": "Compared with cold water, Brownian particles in hot water"
     }
    },
    {
     "ds": [
      {
       "vi": "A. đứng yên hơn.",
       "en": "A. move less."
      },
      {
       "vi": "B. chuyển động mạnh hơn.",
       "en": "B. move more."
      },
      {
       "vi": "C. như nhau.",
       "en": "C. move the same."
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
       "vi": "Chuyển động Brown (mô phỏng của Góc Lý Tin)",
       "en": "Brownian motion (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-chuyen-dong-brown.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; 20 °C, d = 1 µm cho ⟨r²⟩ lí thuyết ≈ 51 µm² sau 30 s",
      "ds": [
       {
        "vi": "Đặt d = 1 µm. Đổi t = 20; 60; 90 °C, chạy 30 s, ghi ⟨r²⟩ đo và 4Dt.",
        "en": "Set d = 1 µm. Try t = 20, 60, 90 °C; run 30 s and record measured ⟨r²⟩ and 4Dt."
       },
       {
        "vi": "Giữ 20 °C, đổi d = 2 µm.",
        "en": "Keep 20 °C and set d = 2 µm."
       },
       {
        "vi": "Quan sát quỹ đạo một hạt: có quy luật gì không?",
        "en": "Follow one particle's path: is there any pattern?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Each particle wanders randomly.",
     "Mỗi hạt đi lang thang ngẫu nhiên."
    ]
   ],
   "lenh": [
    [
     "Describe the path of one particle.",
     "Mô tả quỹ đạo của một hạt."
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
        "vi": "t (°C)",
        "en": "t (°C)"
       },
       {
        "vi": "d (µm)",
        "en": "d (µm)"
       },
       {
        "vi": "4Dt sau 30 s (µm²)",
        "en": "4Dt after 30 s (µm²)"
       }
      ],
      "hang": [
       [
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "51",
         "en": "51"
        }
       ],
       [
        {
         "vi": "60",
         "en": "60"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "126",
         "en": "126"
        }
       ],
       [
        {
         "vi": "90",
         "en": "90"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "205",
         "en": "205"
        }
       ],
       [
        {
         "vi": "20",
         "en": "20"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "26",
         "en": "26"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Hotter water, more jiggling.",
     "Nước nóng hơn, hạt chuyển động mạnh hơn."
    ]
   ],
   "meo": "Số đo ⟨r²⟩ của học sinh lệch quanh 4Dt vì chuyển động ngẫu nhiên. Kiểm tra dự đoán: B đúng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "3. Xử lí số liệu · Analyse",
    "en": "3. Analyse"
   },
   "tieu": {
    "vi": "Độ dịch chuyển theo nhiệt độ bằng bảng tính",
    "en": "Displacement against temperature in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập ⟨r²⟩ đo được và 4Dt ở các nhiệt độ. Vẽ hai chuỗi theo nhiệt độ.",
       "en": "Enter measured ⟨r²⟩ and 4Dt at each temperature. Plot both series against temperature."
      },
      {
       "vi": "Tính sai lệch phần trăm giữa số đo và lí thuyết.",
       "en": "Work out the percentage difference between measurement and theory."
      },
      {
       "vi": "So hạt 1 µm và 2 µm ở cùng nhiệt độ.",
       "en": "Compare 1 µm and 2 µm particles at the same temperature."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: ⟨r²⟩ tăng mạnh khi nhiệt độ tăng; hạt to gấp đôi thì ⟨r²⟩ còn một nửa.",
      "en": "Sample result: ⟨r²⟩ rises sharply with temperature; doubling the particle size halves ⟨r²⟩."
     }
    }
   ],
   "giang": [
    [
     "Bigger particles are pushed around less.",
     "Hạt to hơn bị xô đẩy ít hơn."
    ]
   ],
   "meo": "Năng lực số: sai lệch phần trăm, biểu đồ hai chuỗi."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Mô hình động học phân tử chất khí",
    "en": "The kinetic molecular model of gases"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Chất khí gồm rất nhiều phân tử có kích thước rất nhỏ so với khoảng cách giữa chúng.",
       "en": "A gas is made of a huge number of molecules that are tiny compared with the gaps between them."
      },
      {
       "vi": "Các phân tử chuyển động hỗn loạn không ngừng; nhiệt độ càng cao, chúng chuyển động càng nhanh. Khi va chạm vào nhau và vào thành bình, chúng bị đổi hướng và gây ra áp suất.",
       "en": "The molecules move randomly and never stop; the hotter, the faster. They change direction when they hit each other or the walls, which causes pressure."
      },
      {
       "vi": "Khí lí tưởng: phân tử coi là chất điểm, chỉ tương tác khi va chạm, va chạm hoàn toàn đàn hồi.",
       "en": "An ideal gas: molecules are point masses that interact only in perfectly elastic collisions."
      }
     ]
    }
   ],
   "giang": [
    [
     "Molecules never stop moving.",
     "Phân tử không bao giờ ngừng chuyển động."
    ]
   ],
   "lenh": [
    [
     "Explain Brownian motion in English.",
     "Giải thích chuyển động Brown bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "Brownian motion",
     "/ˈbraʊniən ˈməʊʃn/",
     "chuyển động Brown"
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
      "vi": "Giải thích vì sao giọt mực loang trong nước nóng nhanh hơn trong nước lạnh, dùng mô hình động học phân tử.",
      "en": "Use the kinetic model to explain why ink spreads faster in hot water than in cold."
     }
    },
    {
     "ds": [
      {
       "vi": "Nước nóng có phân tử chuyển động nhanh hơn.",
       "en": "Hot water has faster-moving molecules."
      },
      {
       "vi": "Chúng va vào các hạt mực mạnh và nhiều hơn, xô hạt mực đi xa hơn.",
       "en": "They hit the ink particles harder and more often, pushing them further."
      },
      {
       "vi": "Vì vậy mực khuếch tán nhanh hơn.",
       "en": "So the ink diffuses faster."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Use the words faster, collisions and spread.",
     "Dùng các từ nhanh hơn, va chạm và lan ra."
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
      "vi": "Câu hỏi: vì sao hạt phấn hoa trong nước chuyển động hỗn loạn? Chatbot: “Vì hạt phấn hoa còn sống nên tự bơi như vi khuẩn.”",
      "en": "Question: why do pollen grains in water move randomly? A chatbot: “Because the pollen is alive and swims like bacteria.”"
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
        "vi": "Hạt bụi, hạt khói không sống cũng chuyển động như vậy; nguyên nhân là phân tử nước va vào hạt.",
        "en": "Dead dust and smoke particles move the same way; the cause is water molecules hitting them."
       },
       {
        "vi": "Do ánh sáng.",
        "en": "It is caused by light."
       },
       {
        "vi": "Do trọng lực.",
        "en": "It is caused by gravity."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hạt khói trong video và hạt trong mô phỏng không có sự sống nhưng vẫn chuyển động; nhiệt độ tăng thì mạnh hơn.",
       "en": "The smoke in the video and the particles in the simulation are not alive but still move, more strongly when hotter."
      }
     }
    }
   ],
   "giang": [
    [
     "Test the idea with something that is not alive.",
     "Kiểm tra ý đó với vật không có sự sống."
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
       "vi": "Theo mô hình động học phân tử, khi nhiệt độ khí tăng thì",
       "en": "In the kinetic model, when a gas gets hotter"
      },
      "chon": [
       {
        "vi": "phân tử chuyển động nhanh hơn.",
        "en": "the molecules move faster."
       },
       {
        "vi": "phân tử to ra.",
        "en": "the molecules get bigger."
       },
       {
        "vi": "phân tử dừng lại.",
        "en": "the molecules stop."
       },
       {
        "vi": "số phân tử tăng.",
        "en": "the number of molecules rises."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Nhiệt độ cao, phân tử chuyển động nhanh hơn; kích thước và số phân tử không đổi.",
       "en": "Higher temperature means faster molecules; their size and number stay the same."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 8 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 8 practice test with solutions on Góc Lý Tin."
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
    "vi": "Phân tử chuyển động quanh ta",
    "en": "Moving molecules around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mùi nước hoa, mùi thức ăn lan khắp phòng nhờ khuếch tán.",
       "en": "Perfume and food smells spread through a room by diffusion."
      },
      {
       "vi": "Pha trà bằng nước nóng thì màu và vị ra nhanh hơn.",
       "en": "Tea brews faster in hot water."
      },
      {
       "vi": "Năm 1905, Einstein giải thích chuyển động Brown, giúp chứng minh nguyên tử, phân tử có thật.",
       "en": "In 1905 Einstein explained Brownian motion, helping to prove that atoms and molecules are real."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao mùi thức ăn nóng lan nhanh hơn mùi thức ăn nguội?",
      "en": "Discuss: why does hot food smell stronger and spread faster than cold food?"
     }
    }
   ],
   "giang": [
    [
     "Diffusion is faster when it is warmer.",
     "Khuếch tán nhanh hơn khi nóng hơn."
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
        "kinetic theory of gases",
        "thuyết động học phân tử chất khí"
       ],
       [
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "average speed",
        "tốc độ trung bình"
       ],
       [
        "perfectly elastic collision",
        "va chạm hoàn toàn đàn hồi"
       ],
       [
        "point mass",
        "chất điểm"
       ],
       [
        "intermolecular force",
        "lực liên kết phân tử"
       ],
       [
        "pressure",
        "áp suất"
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
       "vi": "Nêu hai nội dung của mô hình động học phân tử bằng tiếng Việt và tiếng Anh.",
       "en": "Give two ideas of the kinetic model in Vietnamese and in English."
      },
      {
       "vi": "Chuyển động Brown chứng tỏ điều gì?",
       "en": "What does Brownian motion show?"
      },
      {
       "vi": "Thế nào là khí lí tưởng?",
       "en": "What is an ideal gas?"
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Gợi ý câu 2: các phân tử chất lỏng, chất khí chuyển động hỗn loạn không ngừng.",
      "en": "Hint for question 2: molecules of liquids and gases move randomly and never stop."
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
      "vi": "Bài sau: định luật Boyle. Về nhà làm đề tự luyện Bài 8 trên Góc Lý Tin.",
      "en": "Next lesson: Boyle's law. At home, do the Lesson 8 practice test on Góc Lý Tin."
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
