/* Bài giảng song ngữ – Bài 33. Biến dạng của vật rắn – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl10-bai33.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: mô phỏng Δl = mg/k: mỗi quả 50 g → F = 0,489 N; lò xo 1 (k = 25 N/m): Δl = 1,96; 3,91; 5,87; 7,82 cm với 1–4 quả (l = 11,96; 13,91; 15,87; 17,82 cm); lò xo 2 (k = 50 N/m): Δl = 0,98; 1,96; 2,93; 3,91 cm. AI dùng l thay Δl: k = 0,489/0,1196 ≈ 4,1 N/m (sai, đúng 25). Ví dụ k = 100 N/m, 0,50 kg, g = 9,8: Δl = 4,9 cm. Luyện: k = 200 N/m, F = 4,0 N → Δl = 2,0 cm.
   Bài cũ vl10-bai33 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai33-moi",
 "tomTat": "../#/bai/bai-33-bien-dang-cua-vat-ran",
 "tieuDe": {
  "vi": "Bài 33. Biến dạng của vật rắn (khung Góc Lý Tin)",
  "en": "Lesson 33. Deformation of solids (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 33 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Lò xo (hoặc dây chun), bộ quả nặng 50 g, giá treo, thước milimét.",
     "en": "A spring (or a rubber band), 50 g masses, a stand, a millimetre ruler."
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
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm nhiệm vụ thiết kế thí nghiệm đo khối lượng bằng lò xo (câu 7 phiếu bài tập) và báo cáo bằng tiếng Anh (tài liệu không có dự án cuối chương cho chương này). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the task of designing an experiment to measure a mass with a spring (worksheet question 7) and reporting in English (the guide has no end-of-chapter project for this chapter). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 25, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "deformation",
     "am": "/ˌdiːfɔːˈmeɪʃn/",
     "nghia": "biến dạng",
     "cau": "An object undergoes deformation when its shape or size changes under the action of an external force."
    },
    {
     "tu": "elastic deformation",
     "am": "/ɪˈlæstɪk ˌdiːfɔːˈmeɪʃn/",
     "nghia": "biến dạng đàn hồi",
     "cau": "Elastic deformation is deformation that disappears, with the object regaining its original shape and size, once the external force is removed."
    },
    {
     "tu": "elastic limit",
     "am": "/ɪˈlæstɪk ˈlɪmɪt/",
     "nghia": "giới hạn đàn hồi",
     "cau": "The elastic limit is the maximum force that can be applied to an object while it still deforms elastically."
    },
    {
     "tu": "tensile deformation (stretching)",
     "am": "/ˈtensaɪl ˌdiːfɔːˈmeɪʃn/ · /ˈstretʃɪŋ/",
     "nghia": "biến dạng kéo (dãn)",
     "cau": "Tensile deformation occurs when a force increases an object's size in the direction of the force, compared with its natural size."
    },
    {
     "tu": "compressive deformation",
     "am": "/kəmˈpresɪv ˌdiːfɔːˈmeɪʃn/",
     "nghia": "biến dạng nén",
     "cau": "Compressive deformation occurs when a force decreases an object's size in the direction of the force, compared with its natural size."
    },
    {
     "tu": "spring constant (stiffness), k",
     "am": "/sprɪŋ ˈkɒnstənt/ · /ˈstɪfnəs/",
     "nghia": "độ cứng (của lò xo)",
     "cau": "The spring constant k tells us how much force is needed to produce a unit extension or compression of the spring."
    },
    {
     "tu": "natural length (l₀)",
     "am": "/ˈnætʃrəl leŋθ/",
     "nghia": "chiều dài tự nhiên",
     "cau": "The natural length of a spring is its length when no external force is acting on it."
    },
    {
     "tu": "extension / compression (Δl)",
     "am": "/ɪkˈstenʃn/ · /kəmˈpreʃn/",
     "nghia": "độ biến dạng (của lò xo)",
     "cau": "The extension (or compression) of a spring is the difference between its deformed length and its natural length."
    },
    {
     "tu": "elastic (restoring) force",
     "am": "/ɪˈlæstɪk (rɪˈstɔːrɪŋ) fɔːs/",
     "nghia": "lực đàn hồi",
     "cau": "The elastic force of a spring appears when the spring is deformed and tends to restore the spring to its original shape and size."
    },
    {
     "tu": "Hooke's law",
     "am": "/hʊks lɔː/",
     "nghia": "định luật Hooke",
     "cau": "Hooke's law states that, within the elastic limit, the elastic force of a spring is proportional to its deformation: F = k|Δl|."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả, phân loại biến dạng",
       "en": "Describing and classifying deformation"
      },
      "mau": [
       "When I squeeze the ball, its shape changes. This is compressive deformation.",
       "The rubber band goes back to its natural length, so the deformation is elastic."
      ]
     },
     {
      "chucNang": {
       "vi": "Phát biểu định luật, nêu quan hệ tỉ lệ",
       "en": "Stating a law and a proportional relationship"
      },
      "mau": [
       "Within the elastic limit, the elastic force is proportional to the extension.",
       "If the force doubles, the extension also doubles."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The extension is … metres.",
       "The spring constant is … newtons per metre."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách tiến hành thí nghiệm",
       "en": "Describing an experimental procedure"
      },
      "mau": [
       "First, we measure the natural length. Next, we hang a mass and measure the new length. Then, we calculate the extension.",
       "We repeat the measurement three times and take the average."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi báo cáo Phiếu học tập 1, phát biểu định luật Hooke, báo cáo bảng số liệu thí nghiệm, đọc độ cứng k có đơn vị và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they report Worksheet 1, state Hooke's law, present their experimental data, give the spring constant with its unit and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Biến dạng đàn hồi, giới hạn đàn hồi; biến dạng kéo (Δl > 0), nén (Δl < 0); lực đàn hồi; định luật Hooke F_đh = k|Δl|; độ cứng k (N/m) phụ thuộc hình dạng, kích thước, vật liệu.",
     "en": "Elastic deformation and the elastic limit; tensile (Δl > 0) and compressive (Δl < 0) deformation; the elastic force; Hooke's law F = k|Δl|; the spring constant k (N/m) depends on shape, size and material."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả biến dạng, phát biểu định luật Hooke, nêu kết quả có đơn vị và mô tả cách làm thí nghiệm.",
     "en": "Use the key words and the sentence frames in b) to describe deformation, state Hooke's law, give results with units and describe an experiment."
    },
    "cognition": {
     "vi": "Quan sát, phân loại biến dạng; đo, lập bảng, vẽ đồ thị F theo Δl và tìm k từ độ dốc; thiết kế phương án đo khối lượng bằng lò xo; xử lí số liệu bất thường.",
     "en": "Observe and classify deformation; measure, tabulate and plot F against Δl, finding k from the gradient; design a way to measure a mass with a spring; deal with unusual data."
    },
    "culture": {
     "vi": "Lò xo trong đời sống (bút bi, giảm xóc, đệm, cân lò xo); công trình phải làm việc trong giới hạn đàn hồi; trung thực với số liệu; AI giám sát biến dạng công trình.",
     "en": "Springs in everyday life (pens, shock absorbers, mattresses, spring scales); structures must work within the elastic limit; honesty with data; AI monitoring of structures."
    }
   },
   "phieu": {
    "tomTat": [
     "Elastic deformation is deformation that disappears (the object regains its original shape and size) once the external force is removed. Tensile deformation increases an object's size in the direction of the force; compressive deformation decreases it.",
     "The spring constant (stiffness) k of a spring tells us how much force is needed to produce a given extension or compression; the greater k is, the stiffer the spring. Unit: N/m.",
     "Hooke's law: within the elastic limit, the elastic force of a spring is proportional to its deformation, F = k|Δl|, where Δl = l − l₀."
    ],
    "viDu": {
     "de": "A vertical spring has a natural length of 30 cm. When a 300 g mass is hung from it, the spring stretches to a length of 33 cm, with the mass in equilibrium. Take g = 10 m/s². Calculate (a) the spring constant k, (b) the new length of the spring if an extra 50 g mass is hung on it (total mass 350 g), assuming the elastic limit is not exceeded.",
     "buoc": [
      "Step 1 – Identify the known values: l₀ = 30 cm, l₁ = 33 cm, so Δl₁ = 3 cm = 0.03 m; m₁ = 0.3 kg, g = 10 m/s². At equilibrium, the elastic force equals the weight: F₁ = m₁g = 0.3 × 10 = 3 N.",
      "Step 2 – Write the formula: Hooke's law F = k|Δl|, so k = F₁/Δl₁ and Δl₂ = F₂/k.",
      "Step 3 – Substitute and conclude: (a) k = 3/0.03 = 100 N/m. (b) F₂ = 0.35 × 10 = 3.5 N; Δl₂ = 3.5/100 = 0.035 m = 3.5 cm; the new length is 30 + 3.5 = 33.5 cm."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following is an example of elastic deformation?",
      "chon": [
       "A lump of modelling clay is squeezed and keeps its new shape.",
       "A rubber band is stretched and then goes back to its natural length.",
       "A metal spoon is bent and stays bent.",
       "A glass breaks when it falls on the floor."
      ],
      "dung": 1,
      "dap": "B. The rubber band regains its original shape and size when the force is removed, so the deformation is elastic."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "elastic limit",
        "giới hạn đàn hồi"
       ],
       [
        "spring constant",
        "độ cứng (của lò xo)"
       ],
       [
        "natural length",
        "chiều dài tự nhiên"
       ],
       [
        "compressive deformation",
        "biến dạng nén"
       ]
      ],
      "dap": "1 – giới hạn đàn hồi; 2 – độ cứng (của lò xo); 3 – chiều dài tự nhiên; 4 – biến dạng nén."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Within the elastic ______, the elastic force of a spring is ______ to its extension. The SI unit of the spring constant is newtons per ______.",
      "dap": "limit; proportional; metre."
     },
     {
      "loai": "chon",
      "de": "A force of 2 N stretches spring A by 4 cm and spring B by 2 cm. Which statement is correct?",
      "chon": [
       "Spring A is stiffer than spring B.",
       "Spring B is stiffer than spring A; k_B = 100 N/m.",
       "Both springs have the same spring constant.",
       "Spring B is stiffer than spring A; k_B = 1 N/m."
      ],
      "dung": 1,
      "dap": "B. k_A = 2/0.04 = 50 N/m; k_B = 2/0.02 = 100 N/m. The same force gives B a smaller extension, so B is stiffer."
     },
     {
      "loai": "dungSai",
      "de": "A spring of natural length 20 cm has a spring constant of 100 N/m. One end is fixed and the other end is pulled with a force of 4 N (within the elastic limit).",
      "y": [
       {
        "en": "The extension of the spring is 4 cm.",
        "dung": true
       },
       {
        "en": "The length of the spring is 24 cm.",
        "dung": true
       },
       {
        "en": "The elastic force acts in the same direction as the pulling force.",
        "dung": false
       },
       {
        "en": "If the pulling force is doubled, the length of the spring is doubled.",
        "dung": false
       }
      ],
      "dap": "a True: Δl = F/k = 4/100 = 0.04 m = 4 cm. b True: l = 20 + 4 = 24 cm. c False: the elastic force acts opposite to the pulling force. d False: the extension doubles (8 cm), so l = 28 cm, not 48 cm."
     },
     {
      "loai": "tinh",
      "de": "Different masses are hung from the end of a spring, within its elastic limit. Take g = 10 m/s². Fill in the missing values: m = 0 g, weight = ?, length = 20.0 cm; m = 100 g, weight = ?, length = 21.0 cm; m = 150 g, weight = ?, length = ?; m = 200 g, weight = ?, length = 22.0 cm; m = 250 g, weight = ?, length = ?.",
      "dap": "Weights: 0 N; 1.0 N; 1.5 N; 2.0 N; 2.5 N. Each 1 N stretches the spring by 1 cm (k = 1/0.01 = 100 N/m), so for 150 g: l = 20 + 1.5 = 21.5 cm; for 250 g: l = 20 + 2.5 = 22.5 cm."
     },
     {
      "loai": "tinh",
      "de": "A mass m is hung from a vertical spring of spring constant k = 100 N/m. When the mass is in equilibrium, the spring has stretched by 5 cm. Take g = 10 m/s². Calculate the mass m.",
      "dap": "At equilibrium, k|Δl| = mg, so m = k|Δl|/g = 100 × 0.05/10 = 0.5 kg."
     },
     {
      "loai": "giaiThich",
      "de": "You have a spring, a 50 g weight, an object of unknown mass and a plastic ruler with a range of 30 cm and a smallest division of 1 mm. Describe how to determine the mass of the unknown object.",
      "dap": "Hang the spring vertically and measure its natural length l₀. Hang the 50 g weight, measure the new length l₁ and find Δl₁ = l₁ − l₀. Replace it with the unknown object, measure l₂ and find Δl₂ = l₂ − l₀. Within the elastic limit, mg = k·Δl, so m/50 g = Δl₂/Δl₁, giving m = 50 g × Δl₂/Δl₁. Repeat each measurement three times, take the average, and check that the spring stays within the elastic limit and its length stays within the 30 cm range."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 25, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); số liệu của tài liệu đã kiểm tra lại, đúng (ví dụ mẫu k = 100 N/m, 33,5 cm; bảng câu 6 ứng với k = 100 N/m; câu 7: 0,5 kg); bảng câu 6 viết lại dạng dòng, thêm câu trắc nghiệm, nối cột, điền khuyết và đúng/sai."
   },
   "docCongThuc": [
    [
     "F = k|Δl|",
     "F equals k times the magnitude of delta l",
     "The elastic force equals the spring constant times the extension (or compression)."
    ],
    [
     "Δl = l − l₀",
     "delta l equals l minus l nought",
     "The extension equals the deformed length minus the natural length."
    ],
    [
     "k = F/|Δl|",
     "k equals F over delta l",
     "The spring constant equals the force divided by the extension; it is the gradient of the F–Δl graph."
    ],
    [
     "k|Δl| = mg",
     "k delta l equals m g",
     "For a mass hanging in equilibrium, the elastic force balances the weight."
    ],
    [
     "N/m",
     "newtons per metre",
     "The SI unit of the spring constant."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phân biệt biến dạng đàn hồi – không đàn hồi, biến dạng kéo – nén; nêu được giới hạn đàn hồi.",
      "en": "Tells elastic from non-elastic deformation and stretching from compression; explains the elastic limit."
     },
     {
      "vi": "Vận dụng đúng F_đh = k|Δl|, đổi cm ra m, tính k và chiều dài lò xo có đơn vị.",
      "en": "Uses F = k|Δl| correctly, converts cm to m and calculates k and the length of the spring with units."
     },
     {
      "vi": "Tiến hành thí nghiệm, ghi số liệu trung thực, vẽ và đọc đồ thị F theo Δl.",
      "en": "Carries out the experiment, records data honestly, and plots and reads the F–Δl graph."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: deformation, elastic limit, spring constant, extension, Hooke's law.",
      "en": "Uses the key words correctly: deformation, elastic limit, spring constant, extension, Hooke's law."
     },
     {
      "vi": "Phát biểu được định luật Hooke bằng tiếng Anh; đọc đúng đơn vị “newtons per metre”.",
      "en": "States Hooke's law in English and says “newtons per metre” correctly."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết biểu thức định luật Hooke và đơn vị của độ cứng, đọc bằng tiếng Anh.",
      "en": "Write Hooke's law and the unit of the spring constant, and read them aloud in English."
     },
     {
      "vi": "Lò xo k = 50 N/m bị kéo bởi lực 2 N. Tính độ dãn. (Đáp số: 4 cm)",
      "en": "A spring with k = 50 N/m is pulled by a 2 N force. Find its extension. (Answer: 4 cm)"
     },
     {
      "vi": "Ghép 3 từ khoá với nghĩa: elastic limit, spring constant, natural length; viết một câu tiếng Anh với “elastic deformation”.",
      "en": "Match 3 key words with their meanings: elastic limit, spring constant, natural length; write one English sentence with “elastic deformation”."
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
     "vi": "Gợi tò mò về cân lò xo; dự đoán.",
     "en": "Spark curiosity about spring scales; predict."
    },
    "noiDung": {
     "vi": "Video bộ thí nghiệm lò xo tiếng Việt; câu dự đoán.",
     "en": "Vietnamese spring-kit video; prediction question."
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
     "vi": "Đo độ dãn của hai lò xo theo số quả nặng.",
     "en": "Measure two springs' extension against the number of masses."
    },
    "noiDung": {
     "vi": "Mô phỏng vl10-hooke; bảng số liệu.",
     "en": "Simulation vl10-hooke; data table."
    },
    "sanPham": {
     "vi": "Bảng 8 lần đo.",
     "en": "A table of 8 readings."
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
     "vi": "Vẽ F – Δl, tìm k từ hệ số góc; đánh giá sai số.",
     "en": "Plot F – Δl, find k from the gradient; judge uncertainty."
    },
    "noiDung": {
     "vi": "Bảng tính, đường xu hướng qua gốc.",
     "en": "Spreadsheet, trendline through the origin."
    },
    "sanPham": {
     "vi": "k ≈ 25 N/m và 50 N/m.",
     "en": "k ≈ 25 N/m and 50 N/m."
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
     "vi": "Kiến thức: định luật Hooke",
     "en": "Explain: Hooke's law"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu định luật Hooke song ngữ; giải ví dụ.",
     "en": "State Hooke's law in both languages; solve an example."
    },
    "noiDung": {
     "vi": "F = kΔl, giới hạn đàn hồi; ví dụ k = 100 N/m.",
     "en": "F = kΔl, elastic limit; the k = 100 N/m example."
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
     "vi": "Phản biện lời giải AI dùng l thay Δl.",
     "en": "Question an AI solution that uses l instead of Δl."
    },
    "noiDung": {
     "vi": "Lời giải AI, bảng số liệu.",
     "en": "The AI solution and the data."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, k đúng 25 N/m.",
     "en": "The mistake named and the right k = 25 N/m."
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
     "vi": "Luyện tập, vận dụng vào cân lò xo, giảm xóc; củng cố từ vựng.",
     "en": "Practise and apply to spring scales and shock absorbers; review vocabulary."
    },
    "noiDung": {
     "vi": "Câu luyện tập, ví dụ đời sống, ghép thẻ, phiếu ra lớp.",
     "en": "Practice, real-life examples, card game, exit ticket."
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
    "vi": "Chương VII. Biến dạng của vật rắn. Áp suất chất lỏng",
    "en": "Chapter 7. Deformation of solids. Pressure of liquids"
   },
   "tieu": {
    "vi": "Bài 33. Biến dạng của vật rắn",
    "en": "Lesson 33. Deformation of solids"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 10 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 10 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Bộ thí nghiệm lò xo thật (video tiếng Việt) → treo quả nặng trên mô phỏng → tự rút ra định luật Hooke → kiểm chứng, phản biện cùng AI",
      "en": "A real spring kit (Vietnamese video) → hang masses on the simulation → find Hooke's law yourself → check and question it with AI"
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
     "Good morning, class. How does a spring scale know how heavy something is?",
     "Chào cả lớp. Cân lò xo làm sao biết vật nặng bao nhiêu?"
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
     "deformation",
     "/ˌdiːfɔːˈmeɪʃn/",
     "biến dạng"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl10-hooke (lò xo 1: k = 25 N/m, lò xo 2: k = 50 N/m, l₀ = 10,0 cm, mỗi quả nặng 50 g, g = 9,78 m/s²). Bài cũ (vl10-bai33) vẫn giữ để so sánh."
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
       "vi": "**Thực hiện** thí nghiệm đo độ dãn của lò xo theo lực tác dụng.",
       "en": "**Carry out** an experiment measuring a spring's extension against force."
      },
      {
       "vi": "**Đo trên mô phỏng**, vẽ đồ thị F – Δl bằng bảng tính, tìm độ cứng k.",
       "en": "**Measure on the simulation**, plot F – Δl in a spreadsheet and find the spring constant k."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** định luật Hooke và giới hạn đàn hồi.",
       "en": "**State Hooke's law and the elastic limit in Vietnamese and in English**."
      },
      {
       "vi": "**Đánh giá một lời giải do AI viết**: tìm chỗ sai, kiểm chứng bằng số liệu.",
       "en": "**Judge an AI solution**: find the mistake and check it with data."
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
         "vi": "Xem bộ thí nghiệm lò xo thật; dự đoán",
         "en": "Watch a real spring kit; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Treo quả nặng, đo độ dãn trên mô phỏng",
         "en": "Hang masses and measure extension on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: đồ thị F – Δl, tìm k",
         "en": "Spreadsheet: F – Δl graph, find k"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Định luật Hooke song ngữ",
         "en": "Hooke's law in two languages"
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
         "vi": "Đề có lời giải trên trang, cân lò xo, giảm xóc",
         "en": "Practice test with solutions on the site, spring scales, shock absorbers"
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
        "vi": "Em làm gì",
        "en": "What you do"
       }
      ],
      "hang": [
       [
        {
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu trữ số liệu thí nghiệm (lực đàn hồi, độ biến dạng) trên bảng tính và tính độ cứng lò xo.",
         "en": "Organise and store experiment data (elastic force, deformation) in a spreadsheet and calculate the spring constant."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo nội dung số (slide, báo cáo số) trình bày mô hình minh hoạ các loại biến dạng trong thực tế.",
         "en": "Create digital content (slides, a digital report) to present models of real deformations."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Đánh giá sự cố khi dùng thiết bị đo (lực kế bị kẹt, lò xo dãn quá giới hạn) và đề xuất cách khắc phục.",
         "en": "Spot problems with measuring tools (a stuck force meter, an over-stretched spring) and suggest fixes."
        }
       ],
       [
        {
         "vi": "AI",
         "en": "AI"
        },
        {
         "vi": "Nhận thức vai trò của AI trong giám sát an toàn công trình xây dựng bằng cảm biến biến dạng thông minh.",
         "en": "Understand how AI and smart strain sensors help to keep buildings and bridges safe."
        }
       ],
       [
        {
         "vi": "NLd",
         "en": "NLd"
        },
        {
         "vi": "Đề xuất phương án đơn giản cho hệ thống AI cảnh báo khi dầm cầu, cột nhà biến dạng vượt giới hạn đàn hồi, dựa trên dữ liệu cảm biến.",
         "en": "Suggest a simple AI system that warns when a bridge beam or a pillar deforms beyond the elastic limit, using sensor data."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Đánh giá hiệu quả của công cụ AI dự báo tuổi thọ vật liệu dựa trên mô hình mô phỏng biến dạng.",
         "en": "Judge how well AI tools predict the life of materials from deformation models."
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
         "vi": "deformation",
         "en": "deformation"
        },
        {
         "vi": "/ˌdiːfɔːˈmeɪʃn/",
         "en": "/ˌdiːfɔːˈmeɪʃn/"
        },
        {
         "vi": "biến dạng",
         "en": "biến dạng"
        }
       ],
       [
        {
         "vi": "elastic deformation",
         "en": "elastic deformation"
        },
        {
         "vi": "/ɪˈlæstɪk ˌdiːfɔːˈmeɪʃn/",
         "en": "/ɪˈlæstɪk ˌdiːfɔːˈmeɪʃn/"
        },
        {
         "vi": "biến dạng đàn hồi",
         "en": "biến dạng đàn hồi"
        }
       ],
       [
        {
         "vi": "elastic limit",
         "en": "elastic limit"
        },
        {
         "vi": "/ɪˈlæstɪk ˈlɪmɪt/",
         "en": "/ɪˈlæstɪk ˈlɪmɪt/"
        },
        {
         "vi": "giới hạn đàn hồi",
         "en": "giới hạn đàn hồi"
        }
       ],
       [
        {
         "vi": "tensile deformation (stretching)",
         "en": "tensile deformation (stretching)"
        },
        {
         "vi": "/ˈtensaɪl ˌdiːfɔːˈmeɪʃn/ · /ˈstretʃɪŋ/",
         "en": "/ˈtensaɪl ˌdiːfɔːˈmeɪʃn/ · /ˈstretʃɪŋ/"
        },
        {
         "vi": "biến dạng kéo (dãn)",
         "en": "biến dạng kéo (dãn)"
        }
       ],
       [
        {
         "vi": "compressive deformation",
         "en": "compressive deformation"
        },
        {
         "vi": "/kəmˈpresɪv ˌdiːfɔːˈmeɪʃn/",
         "en": "/kəmˈpresɪv ˌdiːfɔːˈmeɪʃn/"
        },
        {
         "vi": "biến dạng nén",
         "en": "biến dạng nén"
        }
       ],
       [
        {
         "vi": "spring constant (stiffness), k",
         "en": "spring constant (stiffness), k"
        },
        {
         "vi": "/sprɪŋ ˈkɒnstənt/ · /ˈstɪfnəs/",
         "en": "/sprɪŋ ˈkɒnstənt/ · /ˈstɪfnəs/"
        },
        {
         "vi": "độ cứng (của lò xo)",
         "en": "độ cứng (của lò xo)"
        }
       ],
       [
        {
         "vi": "natural length (l₀)",
         "en": "natural length (l₀)"
        },
        {
         "vi": "/ˈnætʃrəl leŋθ/",
         "en": "/ˈnætʃrəl leŋθ/"
        },
        {
         "vi": "chiều dài tự nhiên",
         "en": "chiều dài tự nhiên"
        }
       ],
       [
        {
         "vi": "extension / compression (Δl)",
         "en": "extension / compression (Δl)"
        },
        {
         "vi": "/ɪkˈstenʃn/ · /kəmˈpreʃn/",
         "en": "/ɪkˈstenʃn/ · /kəmˈpreʃn/"
        },
        {
         "vi": "độ biến dạng (của lò xo)",
         "en": "độ biến dạng (của lò xo)"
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
     "deformation",
     "/ˌdiːfɔːˈmeɪʃn/",
     "biến dạng"
    ],
    [
     "elastic deformation",
     "/ɪˈlæstɪk ˌdiːfɔːˈmeɪʃn/",
     "biến dạng đàn hồi"
    ],
    [
     "elastic limit",
     "/ɪˈlæstɪk ˈlɪmɪt/",
     "giới hạn đàn hồi"
    ],
    [
     "tensile deformation (stretching)",
     "/ˈtensaɪl ˌdiːfɔːˈmeɪʃn/ · /ˈstretʃɪŋ/",
     "biến dạng kéo (dãn)"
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
    "vi": "Thí nghiệm thật: lực đàn hồi của lò xo",
    "en": "Real experiment: the elastic force of a spring"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Thí nghiệm lực đàn hồi của lò xo (tiếng Việt)",
       "en": "The elastic force of a spring (in Vietnamese)"
      },
      "yt": "4G3KSFztImM",
      "nguon": "YouTube – kênh Trung Tâm Thí Nghiệm Vật Lý EDISON, tiếng Việt, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Xem cách treo từng quả nặng và đọc chiều dài lò xo trên thước.",
        "en": "Watch how the masses are hung one by one and the spring length is read on the ruler."
       },
       {
        "vi": "Treo thêm quả nặng thì lò xo dãn thêm có đều không?",
        "en": "Does each extra mass stretch the spring by the same amount?"
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Treo thêm mỗi quả nặng như nhau thì lò xo dãn thêm",
       "en": "Each extra identical mass stretches the spring by"
      },
      "chon": [
       {
        "vi": "một đoạn như nhau (trong giới hạn đàn hồi).",
        "en": "the same amount (within the elastic limit)."
       },
       {
        "vi": "đoạn ngày càng lớn.",
        "en": "a bigger and bigger amount."
       },
       {
        "vi": "đoạn ngày càng nhỏ.",
        "en": "a smaller and smaller amount."
       },
       {
        "vi": "không dãn thêm.",
        "en": "nothing more."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lò xo dãn đều đặn theo lực. Hôm nay ta tìm quy luật chính xác.",
       "en": "The spring stretches steadily with force. Today we find the exact rule."
      }
     }
    }
   ],
   "giang": [
    [
     "Watch the length of the spring each time a mass is added.",
     "Xem chiều dài lò xo mỗi lần thêm quả nặng."
    ]
   ],
   "meo": "Video tiếng Việt kênh EDISON đúng bộ thiết bị trường thường có."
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
      "vi": "Treo cùng một vật vào lò xo cứng gấp đôi thì độ dãn",
      "en": "Hang the same object on a spring twice as stiff. The extension"
     }
    },
    {
     "ds": [
      {
       "vi": "A. gấp đôi.",
       "en": "A. doubles."
      },
      {
       "vi": "B. giảm một nửa.",
       "en": "B. halves."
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
    "vi": "Treo quả nặng trên mô phỏng",
    "en": "Hang masses on the simulation"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Định luật Hooke – lò xo và quả nặng (mô phỏng của Góc Lý Tin)",
       "en": "Hooke's law – springs and masses (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl10-hooke.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; Δl = mg/k với k = 25 và 50 N/m, l₀ = 10,0 cm, quả nặng 50 g",
      "ds": [
       {
        "vi": "Chọn Lò xo 1. Đọc chiều dài tự nhiên l₀ trên thước.",
        "en": "Choose spring 1. Read the natural length l₀ on the ruler."
       },
       {
        "vi": "Bấm Treo thêm 1 quả, chờ lò xo đứng yên, đọc l và bấm Ghi số đo. Làm tới 4 quả.",
        "en": "Press Add a mass, wait until the spring is still, read l and press Record reading. Go up to 4 masses."
       },
       {
        "vi": "Lặp lại với Lò xo 2.",
        "en": "Repeat with spring 2."
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Wait until the spring stops moving, then read the length.",
     "Chờ lò xo đứng yên rồi đọc chiều dài."
    ]
   ],
   "lenh": [
    [
     "Record eight readings, please.",
     "Các em ghi tám số đo."
    ]
   ],
   "meo": "Nhắc đọc thước ngang tầm mắt (tránh sai số thị sai)."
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
        "vi": "Số quả",
        "en": "Masses"
       },
       {
        "vi": "F = mg (N)",
        "en": "F = mg (N)"
       },
       {
        "vi": "Δl lò xo 1 (cm)",
        "en": "Δl spring 1 (cm)"
       },
       {
        "vi": "Δl lò xo 2 (cm)",
        "en": "Δl spring 2 (cm)"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "0,489",
         "en": "0.489"
        },
        {
         "vi": "1,96",
         "en": "1.96"
        },
        {
         "vi": "0,98",
         "en": "0.98"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "0,978",
         "en": "0.978"
        },
        {
         "vi": "3,91",
         "en": "3.91"
        },
        {
         "vi": "1,96",
         "en": "1.96"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "1,467",
         "en": "1.467"
        },
        {
         "vi": "5,87",
         "en": "5.87"
        },
        {
         "vi": "2,93",
         "en": "2.93"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "1,956",
         "en": "1.956"
        },
        {
         "vi": "7,82",
         "en": "7.82"
        },
        {
         "vi": "3,91",
         "en": "3.91"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số đo mẫu (l₀ = 10,0 cm, mỗi quả 50 g, g = 9,78 m/s²).",
      "en": "Sample readings (l₀ = 10.0 cm, 50 g each, g = 9.78 m/s²)."
     }
    }
   ],
   "giang": [
    [
     "Spring two stretches half as much.",
     "Lò xo 2 dãn bằng một nửa."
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
    "vi": "Đồ thị F – Δl và độ cứng k",
    "en": "The F – Δl graph and the spring constant k"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhập F và Δl (đổi ra mét) vào bảng tính; vẽ F theo Δl cho hai lò xo.",
       "en": "Enter F and Δl (in metres); plot F against Δl for both springs."
      },
      {
       "vi": "Thêm đường xu hướng qua gốc, đọc hệ số góc: đó là k.",
       "en": "Add a trendline through the origin and read the gradient: that is k."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: lò xo 1 k ≈ 25 N/m; lò xo 2 k ≈ 50 N/m.",
      "en": "Sample result: spring 1 k ≈ 25 N/m; spring 2 k ≈ 50 N/m."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đo thật bằng thước milimét (sai số ± 1 mm), Δl nhỏ nhất 0,98 cm. Sai số tỉ đối của Δl ở lần đo đó khoảng",
       "en": "Measuring for real with a millimetre ruler (± 1 mm), the smallest Δl is 0.98 cm. Its relative uncertainty is about"
      },
      "chon": [
       {
        "vi": "10 %, nên đo nhiều quả nặng để Δl lớn.",
        "en": "10 %, so use more masses to make Δl bigger."
       },
       {
        "vi": "1 %.",
        "en": "1 %."
       },
       {
        "vi": "0,1 %.",
        "en": "0.1 %."
       },
       {
        "vi": "50 %.",
        "en": "50 %."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "0,1 cm / 0,98 cm ≈ 10 %. Δl càng lớn sai số tỉ đối càng nhỏ, nên dùng cả dãy số đo và đồ thị.",
       "en": "0.1 cm / 0.98 cm ≈ 10 %. A larger Δl gives a smaller relative error, so use the whole set of readings and the graph."
      }
     }
    }
   ],
   "giang": [
    [
     "The gradient of the force–extension graph is the spring constant.",
     "Hệ số góc đồ thị lực – độ dãn là độ cứng."
    ]
   ],
   "meo": "Năng lực số: đường xu hướng, đổi đơn vị trong bảng tính."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Định luật Hooke",
    "en": "Hooke's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo tỉ lệ thuận với độ biến dạng: F = k|Δl|, với Δl = l − l₀.",
       "en": "Within the elastic limit, the elastic force of a spring is directly proportional to its deformation: F = k|Δl|, where Δl = l − l₀."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "k là độ cứng (N/m): lò xo càng cứng, k càng lớn, càng khó dãn.",
       "en": "k is the spring constant (N/m): the stiffer the spring, the larger k and the harder it stretches."
      },
      {
       "vi": "Lực đàn hồi ngược chiều với biến dạng (kéo dãn thì lực kéo về).",
       "en": "The elastic force opposes the deformation (stretch it and it pulls back)."
      },
      {
       "vi": "Vượt giới hạn đàn hồi: lò xo không trở lại chiều dài ban đầu, định luật Hooke không còn đúng.",
       "en": "Beyond the elastic limit, the spring does not return to its original length and Hooke's law no longer holds."
      }
     ],
     "so": false
    }
   ],
   "giang": [
    [
     "Force is proportional to extension, within the elastic limit.",
     "Lực tỉ lệ với độ dãn, trong giới hạn đàn hồi."
    ]
   ],
   "lenh": [
    [
     "Say Hooke's law in English with your partner.",
     "Nói định luật Hooke bằng tiếng Anh với bạn."
    ]
   ],
   "tu": [
    [
     "extension",
     "/ɪkˈstenʃn/",
     "độ dãn"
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
      "vi": "Lò xo có k = 100 N/m. Treo vật 0,50 kg (g = 9,8 m/s²). Lò xo dãn bao nhiêu?",
      "en": "A spring has k = 100 N/m. A 0.50 kg object hangs on it (g = 9.8 m/s²). How far does it stretch?"
     }
    },
    {
     "ds": [
      {
       "vi": "Khi cân bằng: F = mg = 0,50 · 9,8 = 4,9 N.",
       "en": "At equilibrium: F = mg = 0.50 × 9.8 = 4.9 N."
      },
      {
       "vi": "Δl = F/k = 4,9/100 = 0,049 m = 4,9 cm.",
       "en": "Δl = F/k = 4.9/100 = 0.049 m = 4.9 cm."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "At equilibrium, the spring force balances the weight.",
     "Khi cân bằng, lực đàn hồi cân bằng trọng lực."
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
      "vi": "Đề: lò xo dài tự nhiên 10,0 cm, treo vật 0,489 N thì dài 11,96 cm. Tìm k. Chatbot: “k = F/l = 0,489/0,1196 ≈ 4,1 N/m.”",
      "en": "Problem: a spring is 10.0 cm long; with 0.489 N it is 11.96 cm. Find k. A chatbot: “k = F/l = 0.489/0.1196 ≈ 4.1 N/m.”"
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
        "vi": "Dùng chiều dài l thay cho độ dãn Δl = l − l₀.",
        "en": "It used the length l instead of the extension Δl = l − l₀."
       },
       {
        "vi": "Quên đổi đơn vị.",
        "en": "It forgot to convert units."
       },
       {
        "vi": "Dùng sai trọng lượng.",
        "en": "It used the wrong weight."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Δl = 1,96 cm = 0,0196 m → k = 0,489/0,0196 ≈ 25 N/m, khớp lò xo 1 trên mô phỏng.",
       "en": "Δl = 1.96 cm = 0.0196 m → k = 0.489/0.0196 ≈ 25 N/m, matching spring 1 on the simulation."
      }
     }
    },
    {
     "p": {
      "vi": "Nhiệm vụ: kiểm tra bằng bảng số liệu của nhóm, viết câu lệnh yêu cầu AI nêu rõ Δl là gì.",
      "en": "Task: check with your group's table and write a prompt asking the AI to say what Δl is."
     }
    }
   ],
   "giang": [
    [
     "Extension is the change in length, not the length.",
     "Độ dãn là phần chiều dài tăng thêm, không phải chiều dài."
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
       "vi": "Lò xo k = 200 N/m chịu lực kéo 4,0 N. Độ dãn là",
       "en": "A spring with k = 200 N/m is pulled with 4.0 N. Its extension is"
      },
      "chon": [
       {
        "vi": "2,0 cm.",
        "en": "2.0 cm."
       },
       {
        "vi": "50 cm.",
        "en": "50 cm."
       },
       {
        "vi": "0,02 cm.",
        "en": "0.02 cm."
       },
       {
        "vi": "800 cm.",
        "en": "800 cm."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Δl = F/k = 4,0/200 = 0,020 m = 2,0 cm.",
       "en": "Δl = F/k = 4.0/200 = 0.020 m = 2.0 cm."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 33 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 33 practice test with solutions on Góc Lý Tin."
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
    "vi": "Lò xo trong đời sống",
    "en": "Springs in everyday life"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cân lò xo, lực kế: vạch chia đều nhau vì Δl tỉ lệ với F.",
       "en": "Spring scales and force meters have evenly spaced marks because Δl is proportional to F."
      },
      {
       "vi": "Giảm xóc xe máy: lò xo cứng (k lớn) chịu tải nặng mà không dãn nén quá nhiều.",
       "en": "Motorbike shock absorbers: stiff springs (large k) carry heavy loads without squashing too much."
      },
      {
       "vi": "Treo quá nặng làm lò xo vượt giới hạn đàn hồi, hỏng vĩnh viễn.",
       "en": "Overloading takes a spring past its elastic limit and damages it for good."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: vì sao vạch chia trên lực kế cách đều nhau?",
      "en": "Discuss: why are the marks on a force meter evenly spaced?"
     }
    }
   ],
   "giang": [
    [
     "Do not overload a spring.",
     "Không treo quá tải lên lò xo."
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
        "deformation",
        "biến dạng"
       ],
       [
        "elastic deformation",
        "biến dạng đàn hồi"
       ],
       [
        "elastic limit",
        "giới hạn đàn hồi"
       ],
       [
        "tensile deformation (stretching)",
        "biến dạng kéo (dãn)"
       ],
       [
        "compressive deformation",
        "biến dạng nén"
       ],
       [
        "spring constant (stiffness), k",
        "độ cứng (của lò xo)"
       ],
       [
        "natural length (l₀)",
        "chiều dài tự nhiên"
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
       "vi": "Viết định luật Hooke bằng tiếng Anh.",
       "en": "Write Hooke's law in English."
      },
      {
       "vi": "Độ dãn Δl khác chiều dài l thế nào?",
       "en": "How is the extension Δl different from the length l?"
      },
      {
       "vi": "k = 50 N/m, Δl = 4 cm. Tính F.",
       "en": "k = 50 N/m, Δl = 4 cm. Find F."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: F = 50 · 0,04 = 2,0 N.",
      "en": "Answer to question 3: F = 50 × 0.04 = 2.0 N."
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
      "vi": "Bài sau: khối lượng riêng, áp suất chất lỏng. Về nhà làm đề tự luyện Bài 33 trên Góc Lý Tin.",
      "en": "Next lesson: density and pressure in liquids. At home, do the Lesson 33 practice test on Góc Lý Tin."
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
