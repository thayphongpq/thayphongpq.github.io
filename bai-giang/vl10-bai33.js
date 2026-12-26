/* Bài giảng song ngữ – Vật lí 10 – Bài 33. Biến dạng của vật rắn
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bài 33 Biến dạng của vật rắn Vật lý 10.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation), đồ thị và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10;
     đề bài lấy đúng chữ trong PowerPoint (phiếu học tập 1–3, luyện tập, vận dụng câu 1–4), mọi đáp số đã tính lại.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 33;
     năng lực số 1.3.NC1a, 3.1.NC1a, 5.1.NC1a; mục tiêu tích hợp AI (giám sát công trình bằng cảm biến biến dạng thông minh);
     khung 3439 NLd, NLc.
   - Trang bài học bai/vl10-b33-bien-dang-vat-ran.json (tên tiếng Anh của bài, thuật ngữ, số liệu thí nghiệm 50 g/1 cm, ví dụ).
   Hình: dùng lại ../bai/hinh/vl10-b33-keo-nen.svg, ../bai/hinh/vl10-b33-do-thi-hooke.svg;
   hình mới tự vẽ trong thư mục vl10-bai33/ (sơ đồ minh hoạ, không phải hình SGK).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch (thầy/cô có thể bỏ qua); `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: F_đh (lực đàn hồi; phần tiếng Anh viết F), k (độ cứng), l₀ (chiều dài tự nhiên), Δl = l − l₀ (độ biến dạng).
   Thầy/cô nên kiểm tra lại:
   - Trò chơi khởi động của PowerPoint (ôn Bài 31–32): câu 4 “chọn câu sai” có HAI phương án sai (A: gia tốc hướng tâm cùng
     chiều vận tốc; B: gia tốc làm thay đổi độ lớn vận tốc), PowerPoint chọn B → ở đây chuyển thành trò “Đúng hay sai?”, giữ cả hai ý.
   - Bài luyện tập đồ thị 3 lò xo A, B, C: đồ thị bị mất, phần đáp án trong PowerPoint ghi lệch thứ tự câu a/b
     (“a. C cứng nhất; b. A mềm nhất”). Ở đây vẽ lại đồ thị F theo Δl khớp kết luận của PowerPoint: C cứng nhất, A mềm nhất,
     A không tuân theo định luật Hooke – cần đối chiếu với hình trong SGK/PowerPoint.
   - Phiếu học tập 2, câu 3b “cánh cung khi kéo dây cung”: PowerPoint ghi “biến dạng kéo”; ở đây ghi theo PowerPoint (dây cung bị kéo)
     và nói thêm cánh cung bị uốn (mặt ngoài dãn, mặt trong nén).
   - Bảng vận dụng câu 3 bị lệch khi đọc; đã dựng lại: m = 20, 40, 50, 60 g ↔ l = 22, ?, 25, ? cm → đáp số 24 cm, 26 cm.
   - Số liệu ở hoạt động bảng tính và hệ thống cảnh báo AI là số liệu minh hoạ.
   Rà soát 13/12/2026: đã tính lại mọi phép tính (ví dụ 1, 2; đồ thị 3 lò xo k_B = 100, k_C = 150 N/m; bảng tính k ≈ 49,6 N/m;
   vận dụng câu 2–4; hộp quà) – không có sai số học. Tiếng Anh: “size” → “magnitude” khi nói độ lớn lực/vận tốc (8 chỗ; giữ
   “shape and size” = hình dạng, kích thước). Hình: thi-nghiem-bien-dang.svg dời nhãn “F (hand)” khỏi quả bóng; các hình khác
   đúng (đồ thị Hooke: k = 100 và 50 N/m khớp toạ độ; chiều lực đàn hồi ngược lực kéo/nén).
   Thêm slide 15 (thí nghiệm, them: true): PhET “Hooke's Law” (?locale=en) và video YouTube “Hooke's Law - GCSE Science Required
   Practical” (Malmesbury Education, ID QQCJeAqBumE); đánh số lại các tham chiếu slide phía sau (nay đã tính cả slide Từ vựng). Thêm khbd (10 hoạt động).
   Thầy xem lại: video bằng tiếng Anh theo chương trình GCSE, chưa xem hết nội dung (chỉ kiểm tra tiêu đề).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (14'), HĐ2.2. (25'), HĐ2.3. (17'), HĐ3. (17'), HĐ4. (11'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai33",
 "tomTat": "../#/bai/bai-33-bien-dang-cua-vat-ran",
 "tieuDe": {
  "vi": "Bài 33. Biến dạng của vật rắn",
  "en": "Lesson 33. Deformation of solids"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 33 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bảng phấn; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; board and chalk; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Bộ thí nghiệm định luật Hooke cho mỗi nhóm: giá treo, lò xo, 4 quả nặng 50 g, thước có độ chia mm (hoặc dây chun và túi đồng xu); lực kế lò xo.",
     "en": "For each group: a stand, a spring, four 50 g masses, a millimetre ruler (or a rubber band and a bag of coins); a spring force meter."
    },
    {
     "vi": "Mỗi nhóm: lò xo xoắn, quả bóng cao su, dây chun (Phiếu học tập 1); Phiếu học tập 1, 2, 3; bút bi có lò xo.",
     "en": "For each group: a coil spring, a rubber ball and a rubber band (Worksheet 1); Worksheets 1, 2, 3; a click pen."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay, thước kẻ, giấy kẻ ô vẽ đồ thị.",
     "en": "Physics 10 textbook, notebook, calculator, ruler, graph paper."
    },
    {
     "vi": "Ôn Bài 31–32; mỗi nhóm một điện thoại hoặc máy tính có bảng tính và công cụ làm slide; mang 1 lò xo hoặc dây chun.",
     "en": "Review Lessons 31–32; one phone or computer per group with a spreadsheet and a slide app; bring a spring or a rubber band."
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
     "vi": "Hoạt động 1. Mở đầu: Nhảy bungee dựa trên hiện tượng nào? (6 phút)",
     "en": "Activity 1. Warm-up: what is bungee jumping based on? (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn Bài 31–32; tạo tình huống: dây bungee dãn ra rồi co lại – biến dạng đàn hồi.",
     "en": "Review Lessons 31–32; raise the bungee question: the cord stretches and goes back – elastic deformation."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; trò chơi đúng/sai 6 câu; câu hỏi nhảy bungee.",
     "en": "Objectives, digital skills and AI; a 6-statement true-or-false game; the bungee question."
    },
    "sanPham": {
     "vi": "Kết quả trò chơi; câu trả lời “biến dạng đàn hồi của dây”.",
     "en": "Game results; the answer “elastic deformation of the cord”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu chương VII, mục tiêu bài (slide 1–3, 3 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); tổ chức trò chơi đúng/sai, mỗi câu 15 giây (slide 5, 3 phút); mô tả nhảy bungee, hỏi “dựa trên hiện tượng nào?” (slide 6, 2 phút).",
      "en": "T greets the class and introduces Chapter VII and the objectives (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T runs the true-or-false game, 15 seconds per statement (slide 5, 3 minutes); T describes bungee jumping and asks “Which physical phenomenon is it based on?” (slide 6, 2 minutes).",
      "noi": [
       [
        "Good morning, class. Today we start Chapter Seven with Lesson 33: deformation of solids.",
        "Chào cả lớp. Hôm nay chúng ta bắt đầu chương VII với Bài 33: Biến dạng của vật rắn."
       ],
       [
        "First, here is the vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Bungee jumping is based on which physical phenomenon?",
        "Nhảy bungee dựa trên hiện tượng vật lí nào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; giơ thẻ Đúng/Sai, sửa câu sai bằng tiếng Anh; thảo luận cặp câu hỏi bungee.",
      "en": "Ss read the vocabulary list and repeat the words after T; they show True/False cards and correct false statements in English; they discuss the bungee question in pairs.",
      "noi": [
       [
        "Listen and repeat: deformation, elastic limit, Hooke's law.",
        "Nghe và nhắc lại: deformation, elastic limit, Hooke's law."
       ],
       [
        "You have fifteen seconds. Show me your card.",
        "Các em có mười lăm giây. Giơ thẻ lên nào."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giải thích câu sai; lớp chọn đáp án câu hỏi bungee.",
      "en": "Ss explain why a statement is false; the class chooses the answer to the bungee question.",
      "noi": [
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: dây bungee bị biến dạng, lực đàn hồi kéo người lên → vào bài “Biến dạng của vật rắn”.",
      "en": "T concludes: the bungee cord is deformed and its elastic force pulls the jumper back up → the lesson “Deformation of solids”.",
      "noi": [
       [
        "The cord stretches, and the elastic force pulls the jumper back up. Let's find out more.",
        "Dây dãn ra và lực đàn hồi kéo người nhảy lên. Cùng tìm hiểu thêm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Biến dạng đàn hồi. Biến dạng kéo và biến dạng nén (14 phút)",
     "en": "Activity 2.1. Elastic deformation. Stretching and compression (14 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Mô tả được các loại biến dạng qua ví dụ thực tiễn; phân biệt biến dạng đàn hồi – giới hạn đàn hồi, biến dạng kéo – nén; Δl = l − l₀. Nêu được lực đàn hồi xuất hiện khi nào, điểm đặt, phương, chiều; lực đàn hồi chống lại nguyên nhân gây biến dạng.",
     "en": "Describe kinds of deformation with real examples; tell elastic deformation and the elastic limit; stretching and compression; Δl = l − l₀. State when an elastic force appears, where it acts and which way it points; it opposes the cause of the deformation."
    },
    "noiDung": {
     "vi": "Phiếu học tập 1 (4 thí nghiệm a–d); Phiếu học tập 2: định nghĩa biến dạng đàn hồi, giới hạn đàn hồi; bảng đặc điểm kéo – nén; ví dụ biến dạng quanh em. Câu hỏi bút bi lò xo; Phiếu học tập 3 (kéo lò xo bằng hai tay; câu 1, 2).",
     "en": "Worksheet 1 (4 experiments a–d); Worksheet 2: elastic deformation, elastic limit; stretching vs compression table; deformation around you. The click-pen question; Worksheet 3 (pull a spring with both hands; Q1, Q2)."
    },
    "sanPham": {
     "vi": "Đáp án Phiếu 1 (kéo: c, d; nén: a, b); định nghĩa trong vở; Δl = −3 cm; bảng ví dụ nén – kéo của cặp. Đáp án Phiếu học tập 3; đặc điểm lực đàn hồi trong vở; đáp án câu hỏi lò xo bị nén.",
     "en": "Worksheet 1 answers (stretching: c, d; compression: a, b); definitions; Δl = −3 cm; each pair's table of examples. Worksheet 3 answers; features of the elastic force; the compressed-spring answer."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao nhóm 4 làm 4 thí nghiệm Phiếu 1 (slide 7, 6 phút); nêu câu 2 “kéo quá mạnh thì sao?” (slide 8, 5 phút); chiếu bảng kéo – nén (slide 9, 4 phút); giao cặp tìm ví dụ (slide 10, 4 phút). GV hỏi “lực nào làm ngòi bút rút lên?”, chia 6 nhóm làm Phiếu học tập 3 trong 5 phút (slide 11); giao câu 2 (slide 12, 5 phút).",
      "en": "T asks groups of four to do the 4 experiments on Worksheet 1 (slide 7, 6 minutes); T asks question 2 “What happens if you pull too hard?” (slide 8, 5 minutes); T shows the table on stretching and compression (slide 9, 4 minutes); pairs find examples (slide 10, 4 minutes). T asks “Which force pulls the tip of the pen back in?” and divides the class into 6 groups to do Worksheet 3 in 5 minutes (slide 11); T gives question 2 (slide 12, 5 minutes).",
      "noi": [
       [
        "Work in groups of four. Squeeze the ball, stretch and compress the spring, and pull the rubber band.",
        "Làm việc nhóm bốn. Ép quả bóng, kéo và nén lò xo, kéo dây chun."
       ],
       [
        "What happens if you pull the spring too hard?",
        "Điều gì xảy ra nếu kéo lò xo quá mạnh?"
       ],
       [
        "Click the pen. Which force pulls the tip back in?",
        "Bấm bút. Lực nào kéo ngòi bút rút vào?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm ép bóng, nén – kéo lò xo, kéo dây chun, ghi nhận xét; cặp thêm ví dụ vào bảng; cá nhân làm câu hỏi nhanh. Nhóm trưởng điều khiển, thư kí ghi; học sinh kéo lò xo cảm nhận lực, trả lời câu hỏi.",
      "en": "Groups squeeze the ball, compress and stretch the spring, pull the rubber band and write down what they observe; pairs add examples to the table; individuals answer the quick question. The group leader runs the discussion and the secretary takes notes; Ss stretch a spring to feel the force and answer the questions.",
      "noi": [
       [
        "Write down what happens to the shape and size of each object.",
        "Ghi lại hình dạng, kích thước của mỗi vật thay đổi thế nào."
       ],
       [
        "Stretch the spring. Which way does the elastic force act on your hand?",
        "Kéo lò xo. Lực đàn hồi tác dụng lên tay em theo chiều nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trả lời Phiếu 1; học sinh dùng tay minh hoạ kéo – nén; lớp chọn đáp án câu hỏi nhanh. Các nhóm trưởng trình bày; nhóm khác bổ sung.",
      "en": "Group representatives answer Worksheet 1; Ss use their hands to show stretching and compression; the class chooses the answer to the quick question. The group leaders present; other groups add comments.",
      "noi": [
       [
        "Is this tensile deformation or compressive deformation?",
        "Đây là biến dạng kéo hay biến dạng nén?"
       ],
       [
        "Does any group want to add something?",
        "Nhóm nào muốn bổ sung không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: biến dạng đàn hồi, giới hạn đàn hồi; kéo: cặp lực hướng ra ngoài, Δl > 0; nén: hướng vào trong, Δl < 0. GV chốt đặc điểm lực đàn hồi. Hết tiết 1; giao mỗi nhóm mang lò xo và vật nặng cho tiết 2.",
      "en": "T concludes: elastic deformation and the elastic limit; stretching: the pair of forces points outwards, Δl > 0; compression: the forces point inwards, Δl < 0. T sums up the features of the elastic force. End of period 1; each group brings a spring and some masses for period 2.",
      "noi": [
       [
        "If the object goes back to its original shape, the deformation is elastic.",
        "Nếu vật trở lại hình dạng ban đầu thì đó là biến dạng đàn hồi."
       ],
       [
        "The elastic force acts opposite to the deforming force and tries to restore the spring.",
        "Lực đàn hồi ngược chiều lực gây biến dạng và có xu hướng đưa lò xo về hình dạng ban đầu."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Khảo sát lực đàn hồi của lò xo (25 phút)",
     "en": "Activity 2.2. Investigating the elastic force of a spring (25 min)"
    },
    "slide": [
     12,
     13
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nêu được lực đàn hồi xuất hiện khi nào, điểm đặt, phương, chiều; lực đàn hồi chống lại nguyên nhân gây biến dạng. Thiết kế phương án và tiến hành thí nghiệm tìm mối liên hệ F_đh – Δl; phát biểu định luật Hooke, F_đh = k|Δl|; tính lực đàn hồi, độ cứng, độ biến dạng.",
     "en": "State when an elastic force appears, where it acts and which way it points; it opposes the cause of the deformation. Plan and do an experiment linking F and Δl; state Hooke's law, F = k|Δl|; calculate elastic force, spring constant and deformation."
    },
    "noiDung": {
     "vi": "Câu hỏi bút bi lò xo; Phiếu học tập 3 (kéo lò xo bằng hai tay; câu 1, 2). Thí nghiệm treo 1–4 quả nặng 50 g; đồ thị định luật Hooke; mô phỏng PhET “Hooke's Law” và video thí nghiệm thật; Ví dụ 1 (2 cm, 22 cm), Ví dụ 2 (50 N/m, 29 cm).",
     "en": "The click-pen question; Worksheet 3 (pull a spring with both hands; Q1, Q2). Hanging one to four 50 g masses; the Hooke's law graph; the PhET “Hooke's Law” simulation and a real video; Example 1 (2 cm, 22 cm), Example 2 (50 N/m, 29 cm)."
    },
    "sanPham": {
     "vi": "Đáp án Phiếu học tập 3; đặc điểm lực đàn hồi trong vở; đáp án câu hỏi lò xo bị nén. Bảng số liệu của nhóm, F_đh/Δl ≈ hằng số; phát biểu định luật; dự đoán 0,1 m được mô phỏng xác nhận; lời giải ví dụ.",
     "en": "Worksheet 3 answers; features of the elastic force; the compressed-spring answer. Each group's data table with F/Δl ≈ constant; the law in words; the 0.1 m prediction checked; answers to the examples."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “lực nào làm ngòi bút rút lên?”, chia 6 nhóm làm Phiếu học tập 3 trong 5 phút (slide 11); giao câu 2 (slide 12, 5 phút). GV yêu cầu nhóm đề xuất cách đo rồi tiến hành thí nghiệm (slide 13, 6 phút); chiếu đồ thị, phát biểu định luật (slide 14, 5 phút); slide 15 (phần thêm): dự đoán rồi chạy mô phỏng, chiếu video (6 phút); giao cặp giải ví dụ (slide 16, 4 phút).",
      "en": "T asks “Which force pulls the tip of the pen back in?” and divides the class into 6 groups to do Worksheet 3 in 5 minutes (slide 11); T gives question 2 (slide 12, 5 minutes). T asks groups to suggest how to measure, then carry out the experiment (slide 13, 6 minutes); T shows the graph and states the law (slide 14, 5 minutes); slide 15 (extra): Ss predict, then T runs the simulation and plays the video (6 minutes); pairs solve the example (slide 16, 4 minutes).",
      "noi": [
       [
        "Click the pen. Which force pulls the tip back in?",
        "Bấm bút. Lực nào kéo ngòi bút rút vào?"
       ],
       [
        "Hang the masses one by one and record the length of the spring.",
        "Treo lần lượt từng quả nặng và ghi chiều dài lò xo."
       ],
       [
        "Read the ruler at eye level.",
        "Đọc thước ngang tầm mắt."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm trưởng điều khiển, thư kí ghi; học sinh kéo lò xo cảm nhận lực, trả lời câu hỏi. Nhóm treo quả nặng, đọc thước ngang tầm mắt, ghi bảng, tính F_đh/Δl; quan sát mô phỏng; giải ví dụ.",
      "en": "The group leader runs the discussion and the secretary takes notes; Ss stretch a spring to feel the force and answer the questions. Groups hang the masses, read the ruler at eye level, record the results in a table and calculate F/Δl; they watch the simulation and solve the example.",
      "noi": [
       [
        "Stretch the spring. Which way does the elastic force act on your hand?",
        "Kéo lò xo. Lực đàn hồi tác dụng lên tay em theo chiều nào?"
       ],
       [
        "Calculate F over delta l for each row. What do you notice?",
        "Tính F chia Δl cho mỗi hàng. Em nhận thấy gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Các nhóm trưởng trình bày; nhóm khác bổ sung. Nhóm báo cáo bảng số liệu; học sinh đọc định luật bằng tiếng Anh; một học sinh giải ví dụ 2 trên bảng.",
      "en": "The group leaders present; other groups add comments. Groups report their data tables; Ss state the law in English; one student solves example 2 on the board.",
      "noi": [
       [
        "Does any group want to add something?",
        "Nhóm nào muốn bổ sung không?"
       ],
       [
        "Can you state Hooke's law in English?",
        "Em phát biểu định luật Hooke bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt đặc điểm lực đàn hồi. Hết tiết 1; giao mỗi nhóm mang lò xo và vật nặng cho tiết 2. GV chốt định luật Hooke (chỉ đúng trong giới hạn đàn hồi), k phụ thuộc hình dạng, kích thước, vật liệu; vật treo cân bằng: k|Δl| = mg; nhắc trung thực khi ghi số liệu.",
      "en": "T sums up the features of the elastic force. End of period 1; each group brings a spring and some masses for period 2. T finalises Hooke's law (valid only within the elastic limit); k depends on the shape, size and material; for a hanging mass in equilibrium, k|Δl| = mg; T reminds Ss to record data honestly.",
      "noi": [
       [
        "The elastic force acts opposite to the deforming force and tries to restore the spring.",
        "Lực đàn hồi ngược chiều lực gây biến dạng và có xu hướng đưa lò xo về hình dạng ban đầu."
       ],
       [
        "Within the elastic limit, the elastic force is proportional to the extension: F equals k times delta l.",
        "Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ với độ biến dạng: F bằng k nhân Δl."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Định luật Hooke (17 phút)",
     "en": "Activity 2.3. Hooke's law (17 min)"
    },
    "slide": [
     14,
     16
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị). Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, modelling (graphs). Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Thiết kế phương án và tiến hành thí nghiệm tìm mối liên hệ F_đh – Δl; phát biểu định luật Hooke, F_đh = k|Δl|; tính lực đàn hồi, độ cứng, độ biến dạng.",
     "en": "Plan and do an experiment linking F and Δl; state Hooke's law, F = k|Δl|; calculate elastic force, spring constant and deformation."
    },
    "noiDung": {
     "vi": "Thí nghiệm treo 1–4 quả nặng 50 g; đồ thị định luật Hooke; mô phỏng PhET “Hooke's Law” và video thí nghiệm thật; Ví dụ 1 (2 cm, 22 cm), Ví dụ 2 (50 N/m, 29 cm).",
     "en": "Hanging one to four 50 g masses; the Hooke's law graph; the PhET “Hooke's Law” simulation and a real video; Example 1 (2 cm, 22 cm), Example 2 (50 N/m, 29 cm)."
    },
    "sanPham": {
     "vi": "Bảng số liệu của nhóm, F_đh/Δl ≈ hằng số; phát biểu định luật; dự đoán 0,1 m được mô phỏng xác nhận; lời giải ví dụ.",
     "en": "Each group's data table with F/Δl ≈ constant; the law in words; the 0.1 m prediction checked; answers to the examples."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu nhóm đề xuất cách đo rồi tiến hành thí nghiệm (slide 13, 6 phút); chiếu đồ thị, phát biểu định luật (slide 14, 5 phút); slide 15 (phần thêm): dự đoán rồi chạy mô phỏng, chiếu video (6 phút); giao cặp giải ví dụ (slide 16, 4 phút).",
      "en": "T asks groups to suggest how to measure, then carry out the experiment (slide 13, 6 minutes); T shows the graph and states the law (slide 14, 5 minutes); slide 15 (extra): Ss predict, then T runs the simulation and plays the video (6 minutes); pairs solve the example (slide 16, 4 minutes).",
      "noi": [
       [
        "Hang the masses one by one and record the length of the spring.",
        "Treo lần lượt từng quả nặng và ghi chiều dài lò xo."
       ],
       [
        "Read the ruler at eye level.",
        "Đọc thước ngang tầm mắt."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm treo quả nặng, đọc thước ngang tầm mắt, ghi bảng, tính F_đh/Δl; quan sát mô phỏng; giải ví dụ.",
      "en": "Groups hang the masses, read the ruler at eye level, record the results in a table and calculate F/Δl; they watch the simulation and solve the example.",
      "noi": [
       [
        "Calculate F over delta l for each row. What do you notice?",
        "Tính F chia Δl cho mỗi hàng. Em nhận thấy gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo bảng số liệu; học sinh đọc định luật bằng tiếng Anh; một học sinh giải ví dụ 2 trên bảng.",
      "en": "Groups report their data tables; Ss state the law in English; one student solves example 2 on the board.",
      "noi": [
       [
        "Can you state Hooke's law in English?",
        "Em phát biểu định luật Hooke bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật Hooke (chỉ đúng trong giới hạn đàn hồi), k phụ thuộc hình dạng, kích thước, vật liệu; vật treo cân bằng: k|Δl| = mg; nhắc trung thực khi ghi số liệu.",
      "en": "T finalises Hooke's law (valid only within the elastic limit); k depends on the shape, size and material; for a hanging mass in equilibrium, k|Δl| = mg; T reminds Ss to record data honestly.",
      "noi": [
       [
        "Within the elastic limit, the elastic force is proportional to the extension: F equals k times delta l.",
        "Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ với độ biến dạng: F bằng k nhân Δl."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (17 phút)",
     "en": "Activity 3. Practice (17 min)"
    },
    "slide": [
     17,
     21
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: pair cross-checking, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Đọc đồ thị F – Δl để so sánh độ cứng, nhận ra lò xo không tuân theo định luật Hooke; giải thích ứng dụng lực đàn hồi trong đời sống. Tổ chức, lưu trữ số liệu và tính độ cứng trên bảng tính (1.3.NC1a); xử lí sự cố thiết bị đo (5.1.NC1a); tạo slide/báo cáo số mô hình biến dạng (3.1.NC1a); nhận thức vai trò AI và cảm biến biến dạng, đề xuất hệ thống cảnh báo, đánh giá dự báo của AI (NLd, NLc). Củng cố tính k, Δl, l; nhận biết biến dạng nén; chiều lực đàn hồi; đọc công thức bằng tiếng Anh.",
     "en": "Read F–Δl graphs to compare spring constants and spot a spring that does not obey Hooke's law; explain uses of elastic force. Organise data and find k in a spreadsheet; deal with measuring problems; make slides or a digital report; learn how AI and strain sensors watch structures; plan a warning system; judge an AI forecast. Practise k, Δl and l; spot compression; the direction of elastic force; read formulas in English."
    },
    "noiDung": {
     "vi": "Đồ thị lò xo A, B, C (k_B = 100 N/m, k_C = 150 N/m); lực kế, giảm xóc, kìm, kẹp; vận dụng câu 1. Bảng tính `=A2*9.8`, `=C2/B2`, `SLOPE`, đường xu hướng; sự cố lực kế kẹt, lò xo dãn quá giới hạn; sơ đồ 4 khối cảm biến → dữ liệu → mô hình AI → cảnh báo; câu hỏi dự báo “50 năm”. 8 hộp quà (1 hộp may mắn).",
     "en": "Graphs of springs A, B, C (k_B = 100 N/m, k_C = 150 N/m); force meters, shock absorbers, pliers, clips; Question 1. Spreadsheet `=A2*9.8`, `=C2/B2`, `SLOPE`, trendline; a stuck force meter, an over-stretched spring; sensors → data → AI model → warning; the “50 years” forecast question. 8 boxes (1 lucky box)."
    },
    "sanPham": {
     "vi": "Đáp án: A mềm nhất, C cứng nhất, A không tuân theo Hooke; k_B = 100 N/m; câu 1: lực đàn hồi bằng 2 N. Tệp bảng tính và đồ thị của nhóm (k ≈ 49,6 N/m với số liệu mẫu); sơ đồ hệ thống cảnh báo của nhóm; nhận xét “dự báo chưa đáng tin”. Câu trả lời các hộp (100 N/m; 23 cm; cột nhà; lò xo 2 dãn 4 cm…); điểm các đội.",
     "en": "Answers: A softest, C stiffest, A does not obey Hooke's law; k_B = 100 N/m; Q1: the elastic force is 2 N. Each group's spreadsheet and graph (k ≈ 49.6 N/m with the sample data); the group's warning-system diagram; the judgement “not reliable yet”. Answers (100 N/m; 23 cm; a pillar; spring 2 stretches 4 cm…); team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao cá nhân đọc đồ thị (slide 17, 3 phút); nêu các ứng dụng và câu 1 (slide 18, 3 phút). GV làm mẫu nhập số liệu, vẽ đồ thị, nêu cách xử lí sự cố (slide 19, 5 phút); chiếu sơ đồ hệ thống AI, giao nhóm vẽ hệ thống 4 ô và trả lời câu hỏi dự báo (slide 20, 4 phút). GV tổ chức trò chơi theo 4 đội, mỗi hộp 20 giây (slide 21, 5 phút).",
      "en": "T asks Ss to read the graph individually (slide 17, 3 minutes); T presents the applications and question 1 (slide 18, 3 minutes). T demonstrates entering data, plotting the graph and fixing problems (slide 19, 5 minutes); T shows the AI system diagram and asks groups to draw the 4-box system and answer the prediction question (slide 20, 4 minutes). T organises the game with 4 teams, 20 seconds per box (slide 21, 5 minutes).",
      "noi": [
       [
        "Look at the axes first. Which spring is the stiffest?",
        "Nhìn tên trục trước. Lò xo nào cứng nhất?"
       ],
       [
        "Enter your data, plot F against delta l and add a trendline.",
        "Nhập số liệu, vẽ F theo Δl và thêm đường xu hướng."
       ],
       [
        "Each team chooses a box. You have twenty seconds.",
        "Mỗi đội chọn một hộp. Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc tên trục, so sánh độ dốc, tính k_B; kể thêm ứng dụng của lò xo. Nhóm nhập số liệu thí nghiệm của mình (hoặc số liệu mẫu), tìm k; thảo luận ngưỡng cảnh báo và sự cố cảm biến. Đội chọn hộp, thảo luận, tính bằng máy tính cầm tay.",
      "en": "Ss read the axis labels, compare the gradients and calculate k_B; they name more uses of springs. Groups enter their own experimental data (or the sample data) and find k; they discuss the warning threshold and sensor faults. Each team chooses a box, discusses and calculates with a calculator.",
      "noi": [
       [
        "The gradient of the F–Δl graph gives the spring constant.",
        "Độ dốc của đồ thị F – Δl cho biết độ cứng."
       ],
       [
        "What should we do if one value looks strange?",
        "Nếu một số liệu trông lạ thì ta làm gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời; lớp chọn đáp án câu hỏi nhanh. Nhóm đọc k tìm được; chọn đáp án câu hỏi dự báo; một nhóm trình bày sơ đồ. Đội trả lời; trả lời bằng tiếng Anh được 2 điểm.",
      "en": "Ss answer; the class chooses the answer to the quick question. Groups read out the value of k they found; they choose the answer to the prediction question; one group presents its diagram. A team answers; an answer in English scores 2 points.",
      "noi": [
       [
        "What is your spring constant? Give the unit, please.",
        "Độ cứng nhóm em tìm được là bao nhiêu? Nhớ nêu đơn vị."
       ],
       [
        "Can you say it in English?",
        "Em nói bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc: đọc tên trục trước; đồ thị càng dốc (F theo Δl) thì k càng lớn. GV nhấn mạnh trung thực với số liệu lạ (đo lại, không sửa số); AI hỗ trợ, kĩ sư kiểm tra và quyết định. Slide/báo cáo số giao nhóm làm ở nhà. GV công bố đáp án, sửa lỗi đổi cm – m.",
      "en": "T reminds Ss: read the axis labels first; the steeper the graph (F against Δl), the greater k. T stresses honesty with strange data (measure again, never change the numbers); AI helps, but engineers check and decide. The slides/digital report are group homework. T shows the answers and corrects mistakes in converting centimetres to metres.",
      "noi": [
       [
        "The steeper the line, the stiffer the spring.",
        "Đường càng dốc, lò xo càng cứng."
       ],
       [
        "Never change your data. If a value looks wrong, measure it again.",
        "Không bao giờ sửa số liệu. Nếu một giá trị có vẻ sai, hãy đo lại."
       ],
       [
        "Remember to change centimetres to metres.",
        "Nhớ đổi xăng-ti-mét ra mét."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: giảm xóc và chiếc cân lò xo (11 phút)",
     "en": "Activity 4. Application: shock absorbers and spring balances (11 min)"
    },
    "slide": [
     22,
     27
    ],
    "tiet": 2,
    "phut": 11,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: STEM teaching (problem solving with the engineering design process). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Vận dụng tính tỉ lệ của độ dãn với lực để giải bài toán thực tế đơn giản. Giải thích hiện tượng liên quan đến tính đàn hồi trong đời sống và kĩ thuật; ý thức không chất quá tải. Hệ thống kiến thức, từ vựng; giao nhiệm vụ về nhà.",
     "en": "Use the proportionality of extension and force in simple real problems. Explain elastic behaviour in daily life and engineering; never overload structures. Sum up knowledge and vocabulary; give homework."
    },
    "noiDung": {
     "vi": "Vận dụng câu 2 (8,4 cm), câu 3 (24 cm, 26 cm), câu 4 (l₀ = 15 cm – phần thêm). Giảm xóc xe máy, đệm lò xo, dầm – cột công trình; biển báo tải trọng cầu. Ghép thẻ Anh – Việt; nội dung ghi nhớ; giải thích giảm xóc, bài tập SGK, SBT, nộp bảng tính và báo cáo số; chuẩn bị Bài 34.",
     "en": "Question 2 (8.4 cm), Question 3 (24 cm, 26 cm), Question 4 (l₀ = 15 cm – extra). Motorbike shock absorbers, spring mattresses, beams and pillars; bridge load-limit signs. Match the cards; key points; explain a shock absorber, textbook and workbook exercises, hand in the spreadsheet and report; prepare Lesson 34."
    },
    "sanPham": {
     "vi": "Lời giải câu 2, 3 (câu 4 nếu còn giờ). Câu trả lời câu hỏi biển báo tải trọng. Kết quả trò chơi; học sinh ghi nhiệm vụ về nhà.",
     "en": "Answers to Questions 2 and 3 (Question 4 if there is time). The answer about load-limit signs. Game results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao câu 2 cá nhân, câu 3 theo cặp (slide 22, 4 phút); câu 4 giao nhóm khá hoặc về nhà (slide 23). GV nêu các ví dụ (slide 24, 2 phút), hỏi về biển báo tải trọng. GV tổ chức ghép thẻ (slide 25, 2 phút; kiểm tra nhanh từ khoá của slide 4); chiếu nội dung ghi nhớ và nhiệm vụ (slide 26, 2 phút).",
      "en": "T gives question 2 to individuals and question 3 to pairs (slide 22, 4 minutes); question 4 is for stronger groups or homework (slide 23). T presents the examples (slide 24, 2 minutes) and asks about load-limit signs. T runs the card-matching game (slide 25, 2 minutes; a quick check of the key words from slide 4); T shows the summary and homework (slide 26, 2 minutes).",
      "noi": [
       [
        "Find the natural length first, then add the extension.",
        "Tìm chiều dài tự nhiên trước, rồi cộng độ dãn."
       ],
       [
        "Why do bridges have a load-limit sign?",
        "Vì sao cầu có biển báo tải trọng?"
       ],
       [
        "Let's review the key words. Come to the board and match the cards.",
        "Cùng ôn từ khoá. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh tìm l₀ trước, rồi cộng độ dãn; so kết quả với bạn. Học sinh trả lời nhanh, liên hệ cây cầu gần nhà. Học sinh lên bảng ghép thẻ, đọc to từ tiếng Anh; phát biểu lại định luật Hooke.",
      "en": "Ss find l₀ first, then add the extension; they compare their results with a partner. Ss answer quickly and think of a bridge near their home. Ss come to the board to match the cards and read the English words aloud; they restate Hooke's law.",
      "noi": [
       [
        "Compare your answer with your partner.",
        "So đáp án với bạn bên cạnh."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh trình bày trên bảng. Vài học sinh trả lời bằng câu tiếng Anh ngắn. Đội nhanh và đúng nhất được khen.",
      "en": "Two Ss present their solutions on the board. Some Ss answer in short English sentences. The fastest team with all correct answers is praised.",
      "noi": [
       [
        "Come to the board and show your working, please.",
        "Em lên bảng trình bày cách làm nhé."
       ],
       [
        "Well done, everyone!",
        "Cả lớp làm tốt lắm!"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV nhắc: chỉ độ dãn tỉ lệ với khối lượng, chiều dài lò xo thì không. GV chốt: công trình phải làm việc trong giới hạn đàn hồi. GV tổng kết, giao nhiệm vụ, giới thiệu Bài 34; chào lớp (slide 27).",
      "en": "T reminds Ss: only the extension is proportional to the mass, not the length of the spring. T concludes: buildings and bridges must work within the elastic limit. T sums up, gives homework and introduces Lesson 34; T says goodbye (slide 27).",
      "noi": [
       [
        "The extension is proportional to the mass, but the length is not.",
        "Độ dãn tỉ lệ với khối lượng, còn chiều dài thì không."
       ],
       [
        "Buildings and bridges must stay within the elastic limit.",
        "Công trình phải làm việc trong giới hạn đàn hồi."
       ],
       [
        "To sum up, within the elastic limit, F equals k times delta l.",
        "Tóm lại, trong giới hạn đàn hồi, F bằng k nhân Δl."
       ],
       [
        "For homework, please do the tasks on the slide. See you next time.",
        "Về nhà làm các nhiệm vụ trên slide. Hẹn gặp lại."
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
      "vi": "Vật lí 10",
      "en": "Physics 10"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 33 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 33 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "Today we start a new chapter. Lesson 33 is about the deformation of solids.",
     "Hôm nay chúng ta bắt đầu chương mới. Bài 33 nói về biến dạng của vật rắn."
    ],
    [
     "Deformation means a change in shape or size.",
     "Biến dạng là sự thay đổi hình dạng hoặc kích thước."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 33, please.",
     "Các em mở sách đến Bài 33."
    ],
    [
     "Take out your notebooks and a ruler.",
     "Các em lấy vở và thước kẻ ra."
    ]
   ],
   "tu": [
    [
     "deformation",
     "/ˌdiːfɔːˈmeɪʃn/",
     "sự biến dạng"
    ],
    [
     "solid",
     "/ˈsɒlɪd/",
     "vật rắn"
    ],
    [
     "shape",
     "/ʃeɪp/",
     "hình dạng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 33). Tiết 1: từ vựng (slide 4), khởi động (ôn Bài 31–32, câu hỏi bungee), I. Biến dạng đàn hồi, biến dạng kéo, biến dạng nén (phiếu học tập 1, 2), lực đàn hồi (bút bi, phiếu học tập 3) (slide 1–12). Tiết 2: thí nghiệm và định luật Hooke, ví dụ, luyện tập đồ thị 3 lò xo, ứng dụng, hoạt động năng lực số/AI, vận dụng, củng cố (slide 13–26). Nếu thiếu giờ: vận dụng câu 4 (slide 23, phần thêm) và báo cáo số giao về nhà. Tiến trình bám theo PowerPoint của thầy."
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
     "p": {
      "vi": "**Kiến thức**",
      "en": "**Knowledge**"
     }
    },
    {
     "ds": [
      {
       "vi": "Mô tả được các loại biến dạng qua ví dụ thực tiễn.",
       "en": "Describe the kinds of deformation with real-life examples."
      },
      {
       "vi": "Phát biểu được định luật Hooke và hiểu mối liên hệ giữa lực tác dụng và biến dạng.",
       "en": "State Hooke's law and understand how force and deformation are related."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: tính lực đàn hồi, độ cứng, độ biến dạng trong bài toán thực tế đơn giản; giải thích hiện tượng về tính đàn hồi của vật liệu; thiết kế phương án, tiến hành thí nghiệm tìm mối liên hệ giữa lực đàn hồi và độ biến dạng; thảo luận, thiết kế mô hình minh hoạ biến dạng.",
      "en": "**Skills**: calculate elastic force, stiffness and deformation in simple real problems; explain elastic behaviour of materials; plan and do an experiment to link elastic force and deformation; discuss and design models of deformation."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: tỉ mỉ, khách quan khi đo độ dãn lò xo; hứng thú liên hệ giảm xóc xe máy, đệm lò xo, kết cấu xây dựng; trung thực khi ghi số liệu, nhất là khi khảo sát giới hạn đàn hồi.",
      "en": "**Attitudes**: be careful and objective when measuring spring extension; link physics to shock absorbers, spring mattresses and buildings; record data honestly, especially near the elastic limit."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn the kinds of deformation and Hooke's law.",
     "Chúng ta học các loại biến dạng và định luật Hooke."
    ],
    [
     "We will also do an experiment with a spring and some masses.",
     "Chúng ta cũng làm thí nghiệm với lò xo và các quả nặng."
    ]
   ],
   "hoiGV": [
    [
     "Can you name something at home that has a spring in it?",
     "Em kể được một đồ vật trong nhà có lò xo không?",
     "A ballpoint pen, a mattress, a stapler… (bút bi, nệm, dập ghim…)."
    ]
   ],
   "lenh": [
    [
     "Read the objectives after me.",
     "Đọc mục tiêu theo thầy/cô."
    ]
   ],
   "tu": [
    [
     "Hooke's law",
     "/hʊks lɔː/",
     "định luật Hooke"
    ],
    [
     "spring",
     "/sprɪŋ/",
     "lò xo"
    ],
    [
     "experiment",
     "/ɪkˈsperɪmənt/",
     "thí nghiệm"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm. Chỉ cần đọc lướt; cuối bài quay lại kiểm tra."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Năng lực số và AI · Digital skills and AI",
    "en": "Digital skills and AI"
   },
   "tieu": {
    "vi": "Năng lực số và AI trong bài",
    "en": "Digital skills and AI in this lesson"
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
    }
   ],
   "giang": [
    [
     "In this lesson, we use a spreadsheet to find the stiffness of a spring.",
     "Trong bài này, chúng ta dùng bảng tính để tìm độ cứng của lò xo."
    ],
    [
     "We will also see how AI and sensors watch bridges and tall buildings.",
     "Chúng ta cũng xem AI và cảm biến giám sát cầu, nhà cao tầng thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Why do engineers put sensors on big bridges?",
     "Vì sao kĩ sư gắn cảm biến lên các cây cầu lớn?",
     "To see deformation early and keep people safe (phát hiện biến dạng sớm, giữ an toàn)."
    ]
   ],
   "tu": [
    [
     "strain sensor",
     "/streɪn ˈsensə(r)/",
     "cảm biến biến dạng"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "force meter",
     "/fɔːs ˈmiːtə(r)/",
     "lực kế"
    ]
   ],
   "meo": "Mã và nội dung lấy từ Phụ lục I/III (năng lực số 1.3.NC1a, 3.1.NC1a, 5.1.NC1a; mục tiêu tích hợp AI; khung 3439 NLd, NLc). Các năng lực này được thực hiện ở slide 19 (bảng tính tìm độ cứng, sự cố thiết bị, báo cáo số) và slide 20 (hệ thống AI cảnh báo biến dạng công trình)."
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
        "deformation",
        "biến dạng",
        "An object undergoes deformation when its shape or size changes under the action of an external force."
       ],
       [
        "elastic deformation",
        "biến dạng đàn hồi",
        "Elastic deformation is deformation that disappears, with the object regaining its original shape and size, once the external force is removed."
       ],
       [
        "elastic limit",
        "giới hạn đàn hồi",
        "The elastic limit is the maximum force that can be applied to an object while it still deforms elastically."
       ],
       [
        "tensile deformation (stretching)",
        "biến dạng kéo (dãn)",
        "Tensile deformation occurs when a force increases an object's size in the direction of the force, compared with its natural size."
       ],
       [
        "compressive deformation",
        "biến dạng nén",
        "Compressive deformation occurs when a force decreases an object's size in the direction of the force, compared with its natural size."
       ],
       [
        "spring constant (stiffness), k",
        "độ cứng (của lò xo)",
        "The spring constant k tells us how much force is needed to produce a unit extension or compression of the spring."
       ],
       [
        "natural length (l₀)",
        "chiều dài tự nhiên",
        "The natural length of a spring is its length when no external force is acting on it."
       ],
       [
        "extension / compression (Δl)",
        "độ biến dạng (của lò xo)",
        "The extension (or compression) of a spring is the difference between its deformed length and its natural length."
       ],
       [
        "elastic (restoring) force",
        "lực đàn hồi",
        "The elastic force of a spring appears when the spring is deformed and tends to restore the spring to its original shape and size."
       ],
       [
        "Hooke's law",
        "định luật Hooke",
        "Hooke's law states that, within the elastic limit, the elastic force of a spring is proportional to its deformation: F = k|Δl|."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Lò xo bị dãn 2 cm, nên độ biến dạng là 0,02 m.”",
       "en": "Useful language: “The spring is stretched by 2 cm, so its extension is 0.02 m.”"
      },
      {
       "vi": "Mẫu câu: “Trong giới hạn đàn hồi, lực đàn hồi tỉ lệ thuận với độ biến dạng.”",
       "en": "Useful language: “Within the elastic limit, the elastic force is proportional to the extension.”"
      },
      {
       "vi": "Mẫu câu: “Độ cứng của lò xo là … niutơn trên mét.”",
       "en": "Useful language: “The spring constant is … newtons per metre.”"
      }
     ]
    }
   ],
   "giang": [
    [
     "Here is the vocabulary list for today. Take two minutes to read the “Word in context” column silently.",
     "Đây là bảng từ vựng của bài hôm nay. Các em đọc thầm cột “Dùng trong câu” trong hai phút."
    ],
    [
     "Listen and repeat: deformation, elastic limit, compressive deformation, Hooke's law.",
     "Nghe và nhắc lại: deformation, elastic limit, compressive deformation, Hooke's law."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “độ cứng”?",
     "Từ nào có nghĩa là “độ cứng”?",
     "Spring constant (stiffness)."
    ],
    [
     "When you squeeze a spring, is it extension or compression?",
     "Khi em ép lò xo, đó là dãn hay nén?",
     "Compression (nén)."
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
    ],
    [
     "Keep this list on your desk.",
     "Để bảng từ này trên bàn."
    ]
   ],
   "tu": [
    [
     "deformation",
     "/ˌdiːfɔːˈmeɪʃn/",
     "biến dạng"
    ],
    [
     "tensile",
     "/ˈtensaɪl/",
     "(thuộc) kéo"
    ],
    [
     "compressive",
     "/kəmˈpresɪv/",
     "(thuộc) nén"
    ],
    [
     "Hooke's law",
     "/hʊks lɔː/",
     "định luật Hooke"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (deformation, tensile, Hooke's law); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 25: deformation, elastic deformation, elastic limit, elastic force, spring constant, natural length). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Lưu ý: “extension / compression (Δl)” trong bảng là độ biến dạng của lò xo (độ dãn / độ nén), còn biến dạng nén là “compressive deformation”. Từ khoá lấy đúng bảng từ vựng Lesson 25 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Nhảy bungee dựa trên hiện tượng nào?",
    "en": "Period 1 · Activity 1. Warm-up: what is bungee jumping based on?"
   },
   "tieu": {
    "vi": "Trò chơi: Ôn Bài 31–32 – Đúng hay sai?",
    "en": "Game: Review Lessons 31–32 – True or false?"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Chuyển động của một điểm trên cánh quạt khi quạt đang chạy ổn định là chuyển động tròn đều.",
        "en": "A point on a fan blade moves in uniform circular motion when the fan runs steadily.",
        "dung": true,
        "giai": {
         "vi": "Đúng: quỹ đạo tròn, tốc độ không đổi.",
         "en": "True: a circular path at a constant speed."
        }
       },
       {
        "vi": "Trong chuyển động tròn đều, vectơ vận tốc có độ lớn, phương, chiều không đổi.",
        "en": "In uniform circular motion, the velocity vector keeps the same magnitude and direction.",
        "dung": false,
        "giai": {
         "vi": "Sai. Độ lớn không đổi nhưng hướng luôn thay đổi (tiếp tuyến với quỹ đạo).",
         "en": "False. Its magnitude stays the same, but its direction keeps changing (along the tangent)."
        }
       },
       {
        "vi": "Vectơ gia tốc hướng tâm luôn cùng chiều với vectơ vận tốc.",
        "en": "The centripetal acceleration always points the same way as the velocity.",
        "dung": false,
        "giai": {
         "vi": "Sai. Gia tốc hướng tâm vuông góc với vận tốc, hướng vào tâm.",
         "en": "False. It is at right angles to the velocity, towards the centre."
        }
       },
       {
        "vi": "Gia tốc trong chuyển động tròn đều làm thay đổi độ lớn của vận tốc.",
        "en": "In uniform circular motion, the acceleration changes the magnitude of the velocity.",
        "dung": false,
        "giai": {
         "vi": "Sai. Nó chỉ làm đổi hướng vận tốc.",
         "en": "False. It only changes the direction of the velocity."
        }
       },
       {
        "vi": "Độ lớn lực hướng tâm: F_ht = m·v²/r.",
        "en": "The magnitude of the centripetal force is F = m·v²/r.",
        "dung": true,
        "giai": {
         "vi": "Đúng (hoặc m·ω²·r).",
         "en": "True (or m·ω²·r)."
        }
       },
       {
        "vi": "Mặt đường ở khúc cua được làm nghiêng vào phía trong chủ yếu để dễ thoát nước.",
        "en": "Roads are banked on bends mainly so that rain water can drain away.",
        "dung": false,
        "giai": {
         "vi": "Sai. Mục đích chính: tạo lực hướng tâm để xe qua cua an toàn.",
         "en": "False. The main aim is to give a centripetal force so that cars go round safely."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the last two lessons. Listen to each statement.",
     "Cùng ôn hai bài trước. Nghe từng câu phát biểu."
    ],
    [
     "Is it true or false? Show me your card.",
     "Đúng hay sai? Giơ thẻ lên nào."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Can you correct it?",
     "Vì sao sai? Em sửa lại được không?",
     "Students give the correct statement (học sinh nói câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds for each statement.",
     "Mỗi câu các em có 15 giây."
    ],
    [
     "Time's up! Show your answers.",
     "Hết giờ! Giơ đáp án lên."
    ]
   ],
   "tu": [
    [
     "review",
     "/rɪˈvjuː/",
     "ôn tập"
    ],
    [
     "true",
     "/truː/",
     "đúng"
    ],
    [
     "false",
     "/fɔːls/",
     "sai"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò chơi khởi động (câu 2–6 ôn Bài 31–32: cánh quạt; đặc điểm chuyển động tròn đều; câu sai về gia tốc hướng tâm; biểu thức lực hướng tâm; mặt đường nghiêng ở khúc cua). Câu 4 của PowerPoint có hai phương án sai (A và B) nên chuyển thành hai câu đúng/sai riêng. Có thể giữ cách chơi “con số may mắn” như PowerPoint. Rà soát theo tài liệu tập huấn (13/12/2026): trò chơi giảm 5 → 3 phút (chơi nhanh 6 câu, mỗi câu 15 giây, chỉ cho sửa 1–2 câu sai) và slide Năng lực số và AI 2 → 1 phút để dành chỗ cho slide Từ vựng 4 phút (slide 4); tiết 1 còn 41 phút."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Nhảy bungee dựa trên hiện tượng nào?",
    "en": "Period 1 · Activity 1. Warm-up: what is bungee jumping based on?"
   },
   "tieu": {
    "vi": "Nhảy bungee dựa trên hiện tượng vật lí nào?",
    "en": "Which physics is behind bungee jumping?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bungee là trò chơi mạo hiểm được nhiều người yêu thích: người chơi buộc vào một sợi dây đàn hồi rồi nhảy từ trên cao xuống. Dây dãn ra, kéo người chậm lại, rồi co lại kéo người lên.",
      "en": "Bungee jumping is a popular extreme sport. The jumper is tied to an elastic cord and jumps from a high place. The cord stretches, slows the jumper down, then pulls back and lifts the jumper up."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trò chơi này dựa trên hiện tượng nào?",
       "en": "Which effect does this sport use?"
      },
      "chon": [
       {
        "vi": "Biến dạng đàn hồi của dây (dây dãn ra rồi co lại)",
        "en": "Elastic deformation of the cord (it stretches and then goes back)"
       },
       {
        "vi": "Lực hướng tâm",
        "en": "Centripetal force"
       },
       {
        "vi": "Áp suất chất lỏng",
        "en": "Liquid pressure"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Dây bị biến dạng kéo; lực đàn hồi của dây hãm và kéo người lên. Hôm nay ta học về biến dạng và lực đàn hồi.",
       "en": "The cord is stretched; its elastic force slows the jumper and pulls them up. Today we learn about deformation and elastic force."
      }
     }
    }
   ],
   "giang": [
    [
     "Look at bungee jumping. The cord stretches and then pulls back.",
     "Nhìn trò nhảy bungee. Sợi dây dãn ra rồi co lại."
    ],
    [
     "What would happen if the cord stretched too much and did not pull back?",
     "Nếu dây dãn quá nhiều và không co lại thì sao?"
    ]
   ],
   "hoiGV": [
    [
     "Why must the cord be checked before every jump?",
     "Vì sao phải kiểm tra dây trước mỗi lần nhảy?",
     "It may be over-stretched or damaged – safety (dây có thể bị dãn quá giới hạn, hỏng)."
    ]
   ],
   "tu": [
    [
     "bungee jumping",
     "/ˈbʌndʒi ˌdʒʌmpɪŋ/",
     "nhảy bungee"
    ],
    [
     "elastic cord",
     "/ɪˈlæstɪk kɔːd/",
     "dây đàn hồi"
    ],
    [
     "stretch",
     "/stretʃ/",
     "kéo dãn"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, câu hỏi dẫn vào bài: “Bungee là một trò chơi mạo hiểm… dựa trên hiện tượng vật lí nào?”. Ảnh bungee trong PowerPoint không đưa lên trang; thầy/cô mô tả bằng lời hoặc vẽ nhanh trên bảng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biến dạng đàn hồi. Biến dạng kéo và biến dạng nén",
    "en": "Period 1 · Activity 2.1. Elastic deformation. Stretching and compression"
   },
   "tieu": {
    "vi": "Phiếu học tập 1: Thí nghiệm về biến dạng",
    "en": "Worksheet 1: Experiments on deformation"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Dụng cụ:** lò xo xoắn, quả bóng cao su, vòng dây cao su.",
         "en": "**Equipment:** a coil spring, a rubber ball, a rubber band."
        }
       },
       {
        "ds": [
         {
          "vi": "a) Ép quả bóng cao su vào bức tường.",
          "en": "a) Press the rubber ball against a wall."
         },
         {
          "vi": "b) Nén lò xo dọc theo trục của nó.",
          "en": "b) Push the spring along its axis."
         },
         {
          "vi": "c) Kéo hai đầu lò xo dọc theo trục của nó.",
          "en": "c) Pull the two ends of the spring along its axis."
         },
         {
          "vi": "d) Kéo cho vòng dây cao su dãn ra.",
          "en": "d) Stretch the rubber band."
         }
        ]
       },
       {
        "p": {
         "vi": "**Câu 1.** Lực nào làm vật biến dạng? Biến dạng nào là biến dạng kéo, biến dạng nén? Mức độ biến dạng phụ thuộc vào yếu tố nào?",
         "en": "**Question 1.** Which force deforms the object? Which cases are stretching, which are compression? What does the amount of deformation depend on?"
        }
       },
       {
        "p": {
         "vi": "→ Lực của tay (ngoại lực). **Kéo** (vật dài thêm): c, d. **Nén** (vật ngắn lại): a, b. Mức độ biến dạng phụ thuộc **độ lớn của ngoại lực**.",
         "en": "→ The force of your hand (an external force). **Stretching** (longer): c, d. **Compression** (shorter): a, b. The deformation depends on **the magnitude of the external force**."
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai33/thi-nghiem-bien-dang.svg",
        "w": 800,
        "h": 440,
        "alt": "Bốn thí nghiệm: a) ép quả bóng vào tường; b) nén lò xo; c) kéo dãn lò xo; d) kéo dãn vòng dây cao su",
        "chu": {
         "vi": "a, b: biến dạng nén; c, d: biến dạng kéo.",
         "en": "a, b: compression; c, d: stretching (tension)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Work in groups. Press the ball, push and pull the spring, and stretch the rubber band.",
     "Làm theo nhóm. Ép quả bóng, nén và kéo lò xo, kéo dãn dây cao su."
    ],
    [
     "When an object gets longer, it is stretched. When it gets shorter, it is compressed.",
     "Khi vật dài thêm, nó bị kéo. Khi vật ngắn lại, nó bị nén."
    ],
    [
     "A bigger force gives a bigger deformation.",
     "Lực càng lớn thì biến dạng càng lớn."
    ]
   ],
   "hoiGV": [
    [
     "In case a, which object deforms: the ball or the wall?",
     "Ở trường hợp a, vật nào bị biến dạng: quả bóng hay bức tường?",
     "Both, but the ball much more (cả hai, quả bóng biến dạng nhiều hơn rất nhiều)."
    ],
    [
     "Pull the spring harder. What happens?",
     "Kéo lò xo mạnh hơn thì sao?",
     "It gets longer (dài thêm nữa)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. Do the four experiments.",
     "Nhóm bốn bạn làm bốn thí nghiệm."
    ],
    [
     "Do not pull the spring too hard.",
     "Đừng kéo lò xo quá mạnh."
    ]
   ],
   "tu": [
    [
     "tension (stretching)",
     "/ˈtenʃn/",
     "biến dạng kéo"
    ],
    [
     "compression",
     "/kəmˈpreʃn/",
     "biến dạng nén"
    ],
    [
     "rubber band",
     "/ˈrʌbə bænd/",
     "dây chun, dây cao su"
    ],
    [
     "external force",
     "/ɪkˈstɜːnl fɔːs/",
     "ngoại lực"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy: “Thực hiện thí nghiệm” (dụng cụ, tiến hành a–d) và đáp án Phiếu học tập số 1, câu 1 (kéo: c, d; nén: a, b; mức độ biến dạng phụ thuộc độ lớn ngoại lực). Mỗi nhóm cần 1 lò xo, 1 quả bóng, 1 dây chun."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biến dạng đàn hồi. Biến dạng kéo và biến dạng nén",
    "en": "Period 1 · Activity 2.1. Elastic deformation. Stretching and compression"
   },
   "tieu": {
    "vi": "Biến dạng đàn hồi và giới hạn đàn hồi",
    "en": "Elastic deformation and the elastic limit"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 2 (PHT 1).** Nếu kéo lò xo, dây cao su bằng lực quá lớn thì khi thôi tác dụng lực, chúng có trở về hình dạng, kích thước ban đầu không? → **Không** trở về được nữa.",
      "en": "**Question 2 (Worksheet 1).** If we pull the spring or the rubber band too hard, do they go back to their first shape and size when we let go? → **No**, they do not."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Khi có ngoại lực tác dụng, vật rắn bị biến dạng; mức độ biến dạng phụ thuộc độ lớn ngoại lực.",
       "en": "An external force deforms a solid; the amount of deformation depends on the magnitude of the force."
      },
      {
       "vi": "**Biến dạng đàn hồi**: thôi tác dụng lực, vật lấy lại được hình dạng và kích thước ban đầu (lò xo, dây cao su).",
       "en": "**Elastic deformation**: when the force is removed, the object gets back its first shape and size (a spring, a rubber band)."
      },
      {
       "vi": "**Giới hạn đàn hồi**: giới hạn mà trong đó vật rắn còn giữ được tính đàn hồi. Vượt quá giới hạn → vật không trở lại như cũ (biến dạng dẻo, ví dụ đất nặn, dây đồng bị uốn).",
       "en": "**Elastic limit**: the limit within which a solid stays elastic. Beyond it, the object does not go back (plastic deformation, e.g. modelling clay, a bent copper wire)."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Bóp cục đất nặn rồi thả tay, cục đất giữ nguyên hình dạng mới. Đó là",
       "en": "You squeeze modelling clay and let go. It keeps its new shape. This is"
      },
      "chon": [
       {
        "vi": "biến dạng đàn hồi",
        "en": "elastic deformation"
       },
       {
        "vi": "biến dạng dẻo (không đàn hồi)",
        "en": "plastic (non-elastic) deformation"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Vật không lấy lại hình dạng ban đầu → biến dạng không đàn hồi (dẻo).",
       "en": "It does not get back its first shape → plastic (non-elastic) deformation."
      }
     }
    }
   ],
   "giang": [
    [
     "If the object goes back to its first shape, the deformation is elastic.",
     "Nếu vật trở lại hình dạng ban đầu thì biến dạng là đàn hồi."
    ],
    [
     "Every object has an elastic limit. If you pull too hard, it never goes back.",
     "Mỗi vật có một giới hạn đàn hồi. Kéo quá mạnh thì nó không bao giờ trở lại."
    ]
   ],
   "hoiGV": [
    [
     "Is a stretched hair tie (scrunchie) elastic? What happens after many years?",
     "Dây buộc tóc có đàn hồi không? Dùng nhiều năm thì sao?",
     "Yes; old ones become loose – they lose elasticity (dây cũ bị giãn, mất tính đàn hồi)."
    ]
   ],
   "lenh": [
    [
     "Copy the two definitions into your notebook.",
     "Chép hai định nghĩa vào vở."
    ]
   ],
   "tu": [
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
     "plastic deformation",
     "/ˈplæstɪk ˌdiːfɔːˈmeɪʃn/",
     "biến dạng dẻo"
    ],
    [
     "modelling clay",
     "/ˈmɒdəlɪŋ kleɪ/",
     "đất nặn"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập 1 câu 2, “Nhận xét” và Phiếu học tập số 2 câu 1 (định nghĩa biến dạng đàn hồi, giới hạn đàn hồi – lấy đúng lời PowerPoint). Ý “biến dạng dẻo” theo trang bài học vl10-b33, nêu ngắn để học sinh phân biệt."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biến dạng đàn hồi. Biến dạng kéo và biến dạng nén",
    "en": "Period 1 · Activity 2.1. Elastic deformation. Stretching and compression"
   },
   "tieu": {
    "vi": "Đặc điểm của biến dạng kéo và biến dạng nén",
    "en": "Stretching and compression"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "",
           "en": ""
          },
          {
           "vi": "Biến dạng kéo",
           "en": "Stretching (tension)"
          },
          {
           "vi": "Biến dạng nén",
           "en": "Compression"
          }
         ],
         "hang": [
          [
           {
            "vi": "Cặp lực",
            "en": "Pair of forces"
           },
           {
            "vi": "ngược chiều, vuông góc bề mặt, hướng **ra ngoài** vật",
            "en": "opposite, at right angles to the surface, pointing **outwards**"
           },
           {
            "vi": "ngược chiều, vuông góc bề mặt, hướng **vào trong** vật",
            "en": "opposite, at right angles to the surface, pointing **inwards**"
           }
          ],
          [
           {
            "vi": "Kích thước",
            "en": "Length"
           },
           {
            "vi": "vật dài thêm: l > l₀",
            "en": "longer: l > l₀"
           },
           {
            "vi": "vật ngắn lại: l < l₀",
            "en": "shorter: l < l₀"
           }
          ],
          [
           {
            "vi": "Độ biến dạng Δl = l − l₀",
            "en": "Deformation Δl = l − l₀"
           },
           {
            "vi": "Δl > 0 (độ dãn)",
            "en": "Δl > 0 (extension)"
           },
           {
            "vi": "Δl < 0 (độ nén |Δl|)",
            "en": "Δl < 0 (compression |Δl|)"
           }
          ]
         ]
        }
       },
       {
        "hoi": {
         "cau": {
          "vi": "Lò xo có chiều dài tự nhiên 20 cm, bị nén còn 17 cm. Độ biến dạng Δl là",
          "en": "A spring has a natural length of 20 cm and is compressed to 17 cm. Its deformation Δl is"
         },
         "chon": [
          {
           "vi": "+3 cm",
           "en": "+3 cm"
          },
          {
           "vi": "−3 cm",
           "en": "−3 cm"
          },
          {
           "vi": "37 cm",
           "en": "37 cm"
          }
         ],
         "dung": 1,
         "giai": {
          "vi": "Δl = l − l₀ = 17 − 20 = −3 cm (bị nén 3 cm).",
          "en": "Δl = l − l₀ = 17 − 20 = −3 cm (compressed by 3 cm)."
         }
        }
       }
      ],
      [
       {
        "hinh": "../bai/hinh/vl10-b33-keo-nen.svg",
        "w": 520,
        "h": 450,
        "alt": "Lò xo không biến dạng (chiều dài l0), bị kéo (l lớn hơn l0) và bị nén (l nhỏ hơn l0), có lực đàn hồi ngược chiều lực tác dụng",
        "chu": {
         "vi": "Kéo: Δl > 0; nén: Δl < 0.",
         "en": "Stretched: Δl > 0; compressed: Δl < 0."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "In stretching, the two forces point outwards and the object gets longer.",
     "Khi kéo, hai lực hướng ra ngoài và vật dài thêm."
    ],
    [
     "In compression, the two forces point inwards and the object gets shorter.",
     "Khi nén, hai lực hướng vào trong và vật ngắn lại."
    ],
    [
     "The deformation is delta l equals l minus l nought.",
     "Độ biến dạng: delta l bằng l trừ l không."
    ]
   ],
   "hoiGV": [
    [
     "What is l₀?",
     "l₀ là gì?",
     "The natural length – the length with no force (chiều dài tự nhiên)."
    ]
   ],
   "lenh": [
    [
     "Show me stretching and compression with your hands.",
     "Dùng tay minh hoạ kéo và nén."
    ]
   ],
   "tu": [
    [
     "natural length",
     "/ˈnætʃrəl leŋθ/",
     "chiều dài tự nhiên"
    ],
    [
     "extension",
     "/ɪkˈstenʃn/",
     "độ dãn"
    ],
    [
     "outwards",
     "/ˈaʊtwədz/",
     "ra phía ngoài"
    ],
    [
     "inwards",
     "/ˈɪnwədz/",
     "vào phía trong"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: Phiếu học tập số 2 câu 2 và slide “Kết luận” (biến dạng nén: cặp lực ngược chiều, vuông góc bề mặt, hướng vào trong; biến dạng kéo: hướng ra ngoài). Công thức Δl = l − l₀ theo SGK."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biến dạng đàn hồi. Biến dạng kéo và biến dạng nén",
    "en": "Period 1 · Activity 2.1. Elastic deformation. Stretching and compression"
   },
   "tieu": {
    "vi": "Phiếu học tập 2, câu 3: Biến dạng quanh em",
    "en": "Worksheet 2, Question 3: Deformation around you"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "a) **Cột chịu lực trong toà nhà** → biến dạng **nén**.",
       "en": "a) **A pillar in a building** → **compression**."
      },
      {
       "vi": "b) **Cánh cung khi kéo dây cung** → dây cung bị **kéo**; cánh cung bị uốn cong (mặt ngoài dãn, mặt trong nén).",
       "en": "b) **A bow when you draw the string** → the string is **stretched**; the bow bends (its outer side stretches, its inner side is compressed)."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "c) Biến dạng nén",
        "en": "c) Compression"
       },
       {
        "vi": "Biến dạng kéo",
        "en": "Stretching (tension)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trụ cầu",
         "en": "Bridge pillars"
        },
        {
         "vi": "Dây cung khi bắn cung",
         "en": "A bowstring in archery"
        }
       ],
       [
        {
         "vi": "Tường nhà",
         "en": "Walls of a house"
        },
        {
         "vi": "Dây lò xo tập thể dục",
         "en": "An exercise spring or band"
        }
       ],
       [
        {
         "vi": "Giảm xóc xe máy",
         "en": "Motorbike shock absorbers"
        },
        {
         "vi": "Dây chun buộc tóc",
         "en": "A hair tie"
        }
       ],
       [
        {
         "vi": "Thú nhún (lò xo) ở khu vui chơi",
         "en": "Spring riders in a playground"
        },
        {
         "vi": "Dây cáp cần cẩu khi nâng hàng",
         "en": "A crane cable lifting a load"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Chân bàn khi đặt chồng sách nặng lên mặt bàn bị biến dạng gì?",
       "en": "When heavy books are on a table, its legs are under"
      },
      "chon": [
       {
        "vi": "Biến dạng nén",
        "en": "compression"
       },
       {
        "vi": "Biến dạng kéo",
        "en": "stretching"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Chân bàn bị ép giữa mặt bàn và sàn nhà → ngắn lại rất ít → nén.",
       "en": "The legs are squeezed between the table top and the floor → a tiny bit shorter → compression."
      }
     }
    }
   ],
   "giang": [
    [
     "Pillars and walls hold up a building. They are compressed.",
     "Cột và tường đỡ toà nhà. Chúng bị nén."
    ],
    [
     "Cables and strings pull things. They are stretched.",
     "Dây cáp, dây cung kéo các vật. Chúng bị kéo."
    ]
   ],
   "hoiGV": [
    [
     "Find one more example of compression and one of stretching in our classroom.",
     "Tìm thêm một ví dụ biến dạng nén và một ví dụ biến dạng kéo trong lớp mình.",
     "Chair legs (compression); a ceiling fan's hanging rod or a string (stretching) – free answer."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Add two examples to each column.",
     "Làm theo cặp. Thêm hai ví dụ cho mỗi cột."
    ]
   ],
   "tu": [
    [
     "pillar",
     "/ˈpɪlə(r)/",
     "cột, trụ"
    ],
    [
     "shock absorber",
     "/ʃɒk əbˈzɔːbə(r)/",
     "bộ giảm xóc"
    ],
    [
     "bowstring",
     "/ˈbəʊstrɪŋ/",
     "dây cung"
    ],
    [
     "cable",
     "/ˈkeɪbl/",
     "dây cáp"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, Phiếu học tập số 2 câu 3 (a. cột chịu lực: nén; b. cánh cung khi kéo dây cung: PowerPoint ghi “biến dạng kéo”) và 3c (nén: trụ cầu, tường nhà, giảm xóc xe máy, thú nhún; kéo: bắn cung, tập thể dục, dây chun buộc tóc). Ảnh minh hoạ trong PowerPoint thay bằng bảng. Thêm “dây cáp cần cẩu” theo trang bài học vl10-b33."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Biến dạng đàn hồi. Biến dạng kéo và biến dạng nén",
    "en": "Period 1 · Activity 2.1. Elastic deformation. Stretching and compression"
   },
   "tieu": {
    "vi": "Lực nào làm ngòi bút bi rút lên?",
    "en": "What pulls the tip of a ballpoint pen back in?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ở cây bút bi có lò xo, khi viết ta ấn ngòi xuống; khi thôi dùng, chỉ cần bấm để ngòi rút lên. Lực nào làm ngòi rút lên? → **Lực của lò xo trong bút** – đó là **lực đàn hồi**.",
      "en": "In a click pen, you press to push the tip out. When you finish, you click and the tip goes back in. Which force pulls it in? → **The force of the spring in the pen** – the **elastic force**."
     }
    },
    {
     "p": {
      "vi": "**Phiếu học tập 3 (nhóm, 5 phút), câu 1.** Dùng hai tay kéo dãn một đoạn lò xo.",
      "en": "**Worksheet 3 (groups, 5 minutes), Question 1.** Pull a spring with both hands."
     }
    },
    {
     "ds": [
      {
       "vi": "a) Hai tay có chịu lực của lò xo không? → **Có**: phương trùng trục lò xo, chiều ngược chiều kéo, độ lớn càng lớn khi kéo dãn càng nhiều.",
       "en": "a) Does the spring pull your hands? → **Yes**: along the axis of the spring, opposite to your pull, and bigger when you stretch it more."
      },
      {
       "vi": "b) Vì sao lò xo chỉ dãn đến một mức rồi ngừng? → Khi **lực kéo của tay cân bằng với lực đàn hồi**.",
       "en": "b) Why does the spring stop getting longer? → When **your pull and the elastic force balance**."
      },
      {
       "vi": "c) Thôi kéo, lực nào làm lò xo lấy lại chiều dài ban đầu? → **Lực đàn hồi** của lò xo.",
       "en": "c) When you let go, which force brings the spring back to its first length? → The **elastic force** of the spring."
      }
     ]
    }
   ],
   "giang": [
    [
     "Click your pen. A small spring pulls the tip back in.",
     "Bấm bút của em. Một lò xo nhỏ kéo ngòi bút vào."
    ],
    [
     "Now pull a spring with two hands. Can you feel it pulling back? That is the elastic force.",
     "Giờ kéo lò xo bằng hai tay. Em thấy nó kéo lại không? Đó là lực đàn hồi."
    ]
   ],
   "hoiGV": [
    [
     "The more you stretch the spring, the … the force.",
     "Kéo lò xo càng dãn thì lực đàn hồi càng …",
     "bigger (lớn)."
    ]
   ],
   "lenh": [
    [
     "Make six groups. Choose a leader and a secretary.",
     "Chia sáu nhóm. Chọn nhóm trưởng và thư kí."
    ],
    [
     "You have five minutes.",
     "Các em có năm phút."
    ]
   ],
   "tu": [
    [
     "elastic force",
     "/ɪˈlæstɪk fɔːs/",
     "lực đàn hồi"
    ],
    [
     "ballpoint pen",
     "/ˈbɔːlpɔɪnt pen/",
     "bút bi"
    ],
    [
     "balance",
     "/ˈbæləns/",
     "cân bằng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: câu hỏi bút bi lò xo, “Hoạt động nhóm” (6 nhóm, nhóm trưởng tổng hợp, thư kí ghi quá trình, 5 phút) và đáp án Phiếu học tập số 3 câu 1a, b, c."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Khảo sát lực đàn hồi của lò xo",
    "en": "Period 1 · Activity 2.2. Investigating the elastic force of a spring"
   },
   "tieu": {
    "vi": "1. Lực đàn hồi của lò xo",
    "en": "1. The elastic force of a spring"
   },
   "khoi": [
    {
     "p": {
      "vi": "**PHT 3, câu 2.** a) Lực đàn hồi xuất hiện khi nào, điểm đặt ở đâu? b) Có hướng thế nào?",
      "en": "**Worksheet 3, Question 2.** a) When does an elastic force appear, and where does it act? b) Which way does it point?"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Lực đàn hồi xuất hiện khi vật bị **biến dạng đàn hồi**.",
       "en": "An elastic force appears when an object has an **elastic deformation**."
      },
      {
       "vi": "**Điểm đặt**: ở hai đầu lò xo, tại chỗ tiếp xúc với vật gây lực. **Phương**: trùng trục lò xo.",
       "en": "**Where**: at the two ends of the spring, where it touches the objects that push or pull it. **Line**: along the axis of the spring."
      },
      {
       "vi": "**Chiều**: ngược chiều với lực gây biến dạng – lực đàn hồi **chống lại nguyên nhân gây biến dạng**, có xu hướng đưa vật về hình dạng, kích thước ban đầu.",
       "en": "**Direction**: opposite to the force that deforms it – the elastic force **opposes the cause of the deformation** and tends to bring the object back to its first shape and size."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lò xo đang bị nén. Lực đàn hồi tác dụng lên vật ở đầu lò xo có chiều",
       "en": "A spring is compressed. The elastic force on the object at its end points"
      },
      "chon": [
       {
        "vi": "hướng ra ngoài, đẩy vật ra xa lò xo",
        "en": "outwards, pushing the object away from the spring"
       },
       {
        "vi": "hướng vào trong, kéo vật về phía lò xo",
        "en": "inwards, pulling the object towards the spring"
       },
       {
        "vi": "vuông góc với trục lò xo",
        "en": "at right angles to the axis of the spring"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lò xo bị nén muốn dài ra lại nên đẩy vật ra ngoài (ngược chiều lực nén).",
       "en": "A compressed spring wants to get longer, so it pushes the object outwards (opposite to the compressing force)."
      }
     }
    }
   ],
   "giang": [
    [
     "The elastic force always fights against the deformation.",
     "Lực đàn hồi luôn chống lại sự biến dạng."
    ],
    [
     "A stretched spring pulls inwards. A compressed spring pushes outwards.",
     "Lò xo bị kéo thì kéo vào trong. Lò xo bị nén thì đẩy ra ngoài."
    ]
   ],
   "hoiGV": [
    [
     "You sit on a spring mattress. Which way does the elastic force on you point?",
     "Em ngồi trên nệm lò xo. Lực đàn hồi tác dụng lên em hướng về đâu?",
     "Upwards (hướng lên)."
    ]
   ],
   "lenh": [
    [
     "Group leaders, present your answers.",
     "Các nhóm trưởng trình bày kết quả."
    ]
   ],
   "tu": [
    [
     "oppose",
     "/əˈpəʊz/",
     "chống lại"
    ],
    [
     "axis",
     "/ˈæksɪs/",
     "trục"
    ],
    [
     "mattress",
     "/ˈmætrəs/",
     "nệm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ. — Theo PowerPoint của thầy: đáp án Phiếu học tập số 3 câu 2 và slide “1. Lực đàn hồi của lò xo” (lực đàn hồi chống lại nguyên nhân làm vật biến dạng, có xu hướng đưa vật về hình dạng và kích thước ban đầu). Hết tiết 1 ở slide này; giao: mỗi nhóm mang 1 lò xo (hoặc dây chun) và vài vật nặng đã biết khối lượng."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Khảo sát lực đàn hồi của lò xo",
    "en": "Period 1 · Activity 2.2. Investigating the elastic force of a spring"
   },
   "tieu": {
    "vi": "Thí nghiệm: Lực đàn hồi và độ dãn của lò xo",
    "en": "Experiment: Elastic force and extension of a spring"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Treo lò xo thẳng đứng, đo chiều dài tự nhiên l₀.",
          "en": "Hang the spring and measure its natural length l₀."
         },
         {
          "vi": "Lần lượt treo 1, 2, 3, 4 quả nặng (mỗi quả 50 g, P = 0,5 N với g = 10 m/s²). Khi vật đứng yên: F_đh = P.",
          "en": "Hang 1, 2, 3, then 4 masses (50 g each, weight 0.5 N with g = 10 m/s²). When the masses are still, F = P."
         },
         {
          "vi": "Đo chiều dài l, tính độ dãn Δl = l − l₀, ghi vào bảng.",
          "en": "Measure the length l, find the extension Δl = l − l₀ and fill in the table."
         },
         {
          "vi": "Nhận xét mối liên hệ giữa F_đh và Δl.",
          "en": "Describe how F and Δl are related."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Số quả nặng",
           "en": "Masses"
          },
          {
           "vi": "F_đh = P (N)",
           "en": "F = P (N)"
          },
          {
           "vi": "Δl (cm)",
           "en": "Δl (cm)"
          },
          {
           "vi": "F_đh / Δl (N/m)",
           "en": "F / Δl (N/m)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "50",
            "en": "50"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "1,0",
            "en": "1.0"
           },
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "50",
            "en": "50"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "1,5",
            "en": "1.5"
           },
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "50",
            "en": "50"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "2,0",
            "en": "2.0"
           },
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "50",
            "en": "50"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "→ Lực tăng bao nhiêu lần thì độ dãn tăng bấy nhiêu lần: **F_đh tỉ lệ thuận với Δl**. (Số liệu mẫu.)",
         "en": "→ When the force is doubled, the extension is doubled: **F is proportional to Δl**. (Sample data.)"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Hang one mass, then two, then three. Measure the length each time.",
     "Treo một, rồi hai, rồi ba quả nặng. Mỗi lần đo chiều dài."
    ],
    [
     "When the mass is still, the elastic force equals the weight.",
     "Khi quả nặng đứng yên, lực đàn hồi bằng trọng lượng."
    ],
    [
     "Twice the force gives twice the extension.",
     "Lực gấp đôi thì độ dãn gấp đôi."
    ]
   ],
   "hoiGV": [
    [
     "Why do we wait until the mass is still before we measure?",
     "Vì sao phải đợi quả nặng đứng yên mới đo?",
     "Only then F = P (chỉ khi đó lực đàn hồi bằng trọng lượng)."
    ],
    [
     "Why do we change cm into m to find F/Δl?",
     "Vì sao phải đổi cm ra m khi tính F/Δl?",
     "To get N/m, the SI unit (để có đơn vị N/m)."
    ]
   ],
   "lenh": [
    [
     "Read the ruler at eye level.",
     "Đặt mắt ngang vạch thước khi đọc."
    ],
    [
     "Record every result honestly.",
     "Ghi trung thực mọi kết quả."
    ]
   ],
   "tu": [
    [
     "mass",
     "/mæs/",
     "quả nặng; khối lượng"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "at eye level",
     "/æt aɪ ˈlevl/",
     "ngang tầm mắt"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: “Mô phỏng thí nghiệm” (l₀, l, Δl = l − l₀; treo 1, 2, 3 quả nặng; thảo luận mối liên hệ). Số liệu mẫu theo trang bài học vl10-b33 (50 g ↔ 1 cm, k = 50 N/m). Đáp ứng yêu cầu Phụ lục I “thiết kế phương án và tiến hành thí nghiệm”: cho nhóm tự đề xuất cách đo trước khi hiện các bước. Không có bộ thí nghiệm: dùng dây chun và túi đựng đồng xu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Định luật Hooke",
    "en": "Period 2 · Activity 2.3. Hooke's law"
   },
   "tieu": {
    "vi": "2. Định luật Hooke",
    "en": "2. Hooke's law"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ghiNho": [
         {
          "vi": "**Định luật Hooke**: Trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo tỉ lệ thuận với độ biến dạng của lò xo.",
          "en": "**Hooke's law**: Within the elastic limit, the magnitude of the elastic force of a spring is proportional to its deformation."
         },
         {
          "vi": "**F_đh = k·|Δl|**; k là **độ cứng** của lò xo (N/m), phụ thuộc hình dạng, kích thước và vật liệu.",
          "en": "**F = k·|Δl|**; k is the **spring constant (stiffness)** in N/m. It depends on the shape, size and material of the spring."
         }
        ]
       },
       {
        "ds": [
         {
          "vi": "Đoạn OA (trong giới hạn đàn hồi): đồ thị là đoạn thẳng qua gốc toạ độ – F_đh phụ thuộc tuyến tính vào Δl.",
          "en": "Part OA (within the elastic limit): a straight line through the origin – F depends linearly on Δl."
         },
         {
          "vi": "Ngoài điểm A: vượt quá giới hạn đàn hồi – lực đàn hồi không còn tỉ lệ thuận với độ biến dạng.",
          "en": "Beyond point A: past the elastic limit – the force is no longer proportional to the deformation."
         },
         {
          "vi": "Đồ thị càng dốc thì k càng lớn (lò xo càng cứng).",
          "en": "The steeper the line, the bigger k (the stiffer the spring)."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Lò xo k = 80 N/m bị kéo bởi lực 4 N. Độ dãn là",
          "en": "A spring with k = 80 N/m is pulled by a 4 N force. Its extension is"
         },
         "chon": [
          {
           "vi": "5 cm",
           "en": "5 cm"
          },
          {
           "vi": "20 cm",
           "en": "20 cm"
          },
          {
           "vi": "3,2 m",
           "en": "3.2 m"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "|Δl| = F/k = 4/80 = 0,05 m = 5 cm.",
          "en": "|Δl| = F/k = 4 ÷ 80 = 0.05 m = 5 cm."
         }
        }
       }
      ],
      [
       {
        "hinh": "../bai/hinh/vl10-b33-do-thi-hooke.svg",
        "w": 520,
        "h": 400,
        "alt": "Đồ thị lực đàn hồi theo độ biến dạng: hai đường thẳng k = 100 N/m và k = 50 N/m; sau giới hạn đàn hồi đường cong (biến dạng dẻo)",
        "chu": {
         "vi": "Đồ thị F_đh – Δl: đoạn thẳng trong giới hạn đàn hồi.",
         "en": "F–Δl graph: a straight line within the elastic limit."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "This is Hooke's law: F equals k times delta l.",
     "Đây là định luật Hooke: F bằng k nhân delta l."
    ],
    [
     "k is the spring constant. A stiff spring has a big k.",
     "k là độ cứng. Lò xo cứng có k lớn."
    ],
    [
     "The law only works within the elastic limit.",
     "Định luật chỉ đúng trong giới hạn đàn hồi."
    ]
   ],
   "hoiGV": [
    [
     "Which spring in the graph is stiffer, (1) or (2)?",
     "Trên đồ thị, lò xo nào cứng hơn, (1) hay (2)?",
     "(1), k = 100 N/m – its line is steeper (dốc hơn)."
    ],
    [
     "Read the law aloud in English.",
     "Đọc to định luật bằng tiếng Anh.",
     "Within the elastic limit, the elastic force is proportional to the deformation."
    ]
   ],
   "lenh": [
    [
     "Say the law after me.",
     "Nói theo thầy/cô nội dung định luật."
    ]
   ],
   "tu": [
    [
     "spring constant",
     "/sprɪŋ ˈkɒnstənt/",
     "độ cứng lò xo"
    ],
    [
     "stiffness",
     "/ˈstɪfnəs/",
     "độ cứng"
    ],
    [
     "linear",
     "/ˈlɪniə(r)/",
     "tuyến tính"
    ],
    [
     "slope",
     "/sləʊp/",
     "độ dốc"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị) · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy: “2. Định luật Hooke – quan sát đồ thị H33.3” (đoạn OA tuyến tính; ngoài OA vượt giới hạn đàn hồi) và phát biểu định luật, biểu thức F = k|Δl|, k phụ thuộc hình dạng, kích thước, vật liệu. Lưu ý: PowerPoint ghi “ngoài OA… lực đàn hồi không còn tỉ lệ thuận với độ cứng” – đã sửa thành “với độ biến dạng”. Hình dùng lại của trang bài học (thay cho H33.3)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Định luật Hooke",
    "en": "Period 2 · Activity 2.3. Hooke's law"
   },
   "tieu": {
    "vi": "Kiểm chứng định luật Hooke: mô phỏng PhET và video thí nghiệm thật",
    "en": "Check Hooke's law: a PhET simulation and a real experiment video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Định luật Hooke – lò xo và quả nặng (mô phỏng của Góc Lý Tin)",
          "en": "Hooke's law – springs and masses (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-hooke.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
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
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm định luật Hooke: treo quả nặng, đo độ dãn (Malmesbury Education)",
          "en": "Hooke's law practical: hang masses, measure the extension (Malmesbury Education)"
         },
         "yt": "QQCJeAqBumE",
         "nguon": "YouTube – kênh Malmesbury Education, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Hooke's Law - GCSE Science Required Practical”, tác giả Malmesbury Education",
         "ds": [
          {
           "vi": "Quan sát cách bố trí: lò xo treo trên giá, thước đo đặt thẳng đứng sát lò xo, treo thêm từng quả nặng.",
           "en": "Watch the set-up: a spring on a stand, a ruler held vertically next to it, masses added one at a time."
          },
          {
           "vi": "Chú ý cách đọc thước ngang tầm mắt và cách tính độ dãn Δl = l − l₀ (so với slide 13).",
           "en": "Notice how the ruler is read at eye level and how the extension Δl = l − l₀ is found (compare with slide 13)."
          },
          {
           "vi": "Kết luận: đồ thị lực – độ dãn là đường thẳng qua gốc toạ độ (trong giới hạn đàn hồi).",
           "en": "Conclude: the force–extension graph is a straight line through the origin (within the elastic limit)."
          }
         ],
         "ghi": {
          "vi": "Video bằng tiếng Anh (chương trình GCSE của Anh): có thể dừng để học sinh đọc số liệu và ghi vào bảng.",
          "en": "The video is in English (UK GCSE course): pause it so that students can read and record the data."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm định luật Hooke: treo quả nặng, đo độ dãn (Malmesbury Education)",
          "en": "Góc Lý Tin Real experiments: Hooke's law practical: hang masses, measure the extension (Malmesbury Education)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/QQCJeAqBumE",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video QQCJeAqBumE có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm lực đàn hồi của lò xo (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Spring force experiment (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/4G3KSFztImM",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video 4G3KSFztImM có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "Let's check Hooke's law with a simulation and a real experiment.",
     "Hãy kiểm chứng định luật Hooke bằng một mô phỏng và một thí nghiệm thật."
    ],
    [
     "In the simulation, the spring constant is two hundred newtons per metre. Predict the extension for a twenty-newton pull.",
     "Trong mô phỏng, độ cứng là 200 N/m. Hãy dự đoán độ dãn khi kéo bằng lực 20 N."
    ],
    [
     "When we double the force, the extension doubles. That is Hooke's law.",
     "Khi tăng lực gấp đôi, độ dãn tăng gấp đôi. Đó là định luật Hooke."
    ],
    [
     "In the video, watch how they read the ruler and record each result.",
     "Trong video, quan sát cách họ đọc thước và ghi từng kết quả."
    ]
   ],
   "hoiGV": [
    [
     "With k = 200 N/m and F = 20 N, what is the extension?",
     "Với k = 200 N/m và F = 20 N, độ dãn bằng bao nhiêu?",
     "|Δl| = F/k = 20/200 = 0.1 m = 10 cm (0,1 m)."
    ],
    [
     "Which way does the spring force point when the spring is compressed?",
     "Khi lò xo bị nén, lực đàn hồi hướng thế nào?",
     "Outwards, opposite to the pushing force (hướng ra ngoài, ngược chiều lực nén)."
    ],
    [
     "What shape is the force–extension graph in the video?",
     "Đồ thị lực – độ dãn trong video có dạng gì?",
     "A straight line through the origin (đường thẳng qua gốc toạ độ)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Copy the readings from the video into your table.",
     "Chép các số đo trong video vào bảng của em."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "applied force",
     "/əˈplaɪd fɔːs/",
     "lực tác dụng"
    ],
    [
     "displacement",
     "/dɪsˈpleɪsmənt/",
     "độ dịch chuyển (độ biến dạng)"
    ],
    [
     "practical",
     "/ˈpræktɪkl/",
     "bài thực hành"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026) để kiểm chứng định luật Hooke (Phụ lục I: thiết kế phương án và tiến hành thí nghiệm tìm mối liên hệ giữa lực đàn hồi và độ biến dạng; trung thực khi ghi số liệu). Đã tính: 20/200 = 0,1 m; 40/200 = 0,2 m. Mô phỏng PhET nhúng được trên slide; video mở ngay trên slide. Không có mạng: dùng thí nghiệm thật slide 13 và đồ thị slide 14. Trong PhET “Displacement” là độ biến dạng Δl của lò xo. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Định luật Hooke",
    "en": "Period 2 · Activity 2.3. Hooke's law"
   },
   "tieu": {
    "vi": "Ví dụ: Vật treo cân bằng ở đầu lò xo",
    "en": "Examples: A mass hanging still on a spring"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1.** Lò xo có l₀ = 20 cm, k = 100 N/m treo thẳng đứng. Móc vật 200 g; g = 10 m/s². Tính độ dãn và chiều dài lò xo.",
         "en": "**Example 1.** A spring with l₀ = 20 cm and k = 100 N/m hangs vertically. A 200 g mass hangs on it; g = 10 m/s². Find the extension and the length."
        }
       },
       {
        "ds": [
         {
          "vi": "Cân bằng: k·|Δl| = m·g = 0,2 · 10 = 2 N.",
          "en": "Balance: k·|Δl| = m·g = 0.2 × 10 = 2 N."
         },
         {
          "vi": "|Δl| = 2 / 100 = 0,02 m = **2 cm**; l = 20 + 2 = **22 cm**.",
          "en": "|Δl| = 2 ÷ 100 = 0.02 m = **2 cm**; l = 20 + 2 = **22 cm**."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Móc vật 100 g, lò xo dài 31 cm; móc vật 300 g, lò xo dài 35 cm; g = 10 m/s². Tính k và l₀.",
         "en": "**Example 2.** With 100 g the spring is 31 cm long; with 300 g it is 35 cm long; g = 10 m/s². Find k and l₀."
        }
       },
       {
        "ds": [
         {
          "vi": "k·(l₂ − l₁) = (m₂ − m₁)·g → k = (0,3 − 0,1)·10 / (0,35 − 0,31) = 2 / 0,04 = **50 N/m**.",
          "en": "k·(l₂ − l₁) = (m₂ − m₁)·g → k = (0.3 − 0.1) × 10 ÷ (0.35 − 0.31) = 2 ÷ 0.04 = **50 N/m**."
         },
         {
          "vi": "Với 100 g: Δl₁ = 1 / 50 = 0,02 m = 2 cm → l₀ = 31 − 2 = **29 cm**.",
          "en": "With 100 g: Δl₁ = 1 ÷ 50 = 0.02 m = 2 cm → l₀ = 31 − 2 = **29 cm**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "When the mass is still, the elastic force balances the weight: k delta l equals m g.",
     "Khi vật đứng yên, lực đàn hồi cân bằng trọng lực: k nhân delta l bằng m g."
    ],
    [
     "In example two, subtract the two equations to remove l nought.",
     "Ở ví dụ 2, trừ hai phương trình để khử l không."
    ]
   ],
   "hoiGV": [
    [
     "In example 1, what is the length with a 400 g mass?",
     "Ở ví dụ 1, treo vật 400 g thì lò xo dài bao nhiêu?",
     "|Δl| = 4/100 = 4 cm → l = 24 cm."
    ]
   ],
   "lenh": [
    [
     "Solve example 2 in pairs, then check.",
     "Giải ví dụ 2 theo cặp rồi đối chiếu."
    ]
   ],
   "tu": [
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "trạng thái cân bằng"
    ],
    [
     "subtract",
     "/səbˈtrækt/",
     "trừ"
    ]
   ],
   "meo": "Ví dụ 1 và 2 lấy từ trang bài học vl10-b33 (Ví dụ 1, Ví dụ 2), giúp học sinh “tính toán lực đàn hồi, độ cứng, độ biến dạng” theo Phụ lục I. Đã tính lại: 2/100 = 0,02 m; k = 2/0,04 = 50 N/m; l₀ = 29 cm; 400 g → 24 cm."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: Đồ thị của ba lò xo A, B, C",
    "en": "Practice: Graphs of three springs A, B, C"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai33/do-thi-3-lo-xo.svg",
        "w": 560,
        "h": 440,
        "alt": "Đồ thị lực theo độ dãn của ba lò xo: C là đường thẳng dốc nhất, B đường thẳng dốc vừa, A là đường cong thấp nhất",
        "chu": {
         "vi": "Đồ thị lực tác dụng vào đầu dưới lò xo theo độ dãn (vẽ lại).",
         "en": "Force on the lower end of each spring against its extension (redrawn)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "a) Lò xo nào có độ cứng nhỏ nhất? → **A** (đồ thị thoải nhất).",
          "en": "a) Which spring has the smallest spring constant? → **A** (the least steep graph)."
         },
         {
          "vi": "b) Lò xo nào có độ cứng lớn nhất? → **C** (đồ thị dốc nhất).",
          "en": "b) Which spring has the biggest spring constant? → **C** (the steepest graph)."
         },
         {
          "vi": "c) Lò xo nào không tuân theo định luật Hooke? → **A** (đồ thị không phải đường thẳng).",
          "en": "c) Which spring does not obey Hooke's law? → **A** (its graph is not a straight line)."
         }
        ],
        "so": true
       },
       {
        "hoi": {
         "cau": {
          "vi": "Từ đồ thị, độ cứng của lò xo B là",
          "en": "From the graph, the spring constant of B is"
         },
         "chon": [
          {
           "vi": "1 N/m",
           "en": "1 N/m"
          },
          {
           "vi": "100 N/m",
           "en": "100 N/m"
          },
          {
           "vi": "150 N/m",
           "en": "150 N/m"
          }
         ],
         "dung": 1,
         "giai": {
          "vi": "B: F = 6 N khi Δl = 6 cm = 0,06 m → k = 6 / 0,06 = 100 N/m (C: 6 / 0,04 = 150 N/m).",
          "en": "B: F = 6 N at Δl = 6 cm = 0.06 m → k = 6 ÷ 0.06 = 100 N/m (C: 6 ÷ 0.04 = 150 N/m)."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "On a force–extension graph, a steeper line means a stiffer spring.",
     "Trên đồ thị lực – độ dãn, đường càng dốc thì lò xo càng cứng."
    ],
    [
     "A curved graph means the spring does not obey Hooke's law.",
     "Đồ thị cong nghĩa là lò xo không tuân theo định luật Hooke."
    ]
   ],
   "hoiGV": [
    [
     "If the axes were swapped (Δl up, F across), which line would be the stiffest?",
     "Nếu đổi trục (Δl trục đứng, F trục ngang) thì đường nào ứng với lò xo cứng nhất?",
     "The least steep one (đường thoải nhất) – always read the axes first."
    ]
   ],
   "lenh": [
    [
     "Read the axes first.",
     "Đọc tên các trục trước."
    ]
   ],
   "tu": [
    [
     "graph",
     "/ɡræf/",
     "đồ thị"
    ],
    [
     "steep",
     "/stiːp/",
     "dốc"
    ],
    [
     "obey",
     "/əˈbeɪ/",
     "tuân theo"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: cặp đôi kiểm tra chéo, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint của thầy, slide “Luyện tập” (đồ thị 3 lò xo A, B, C). Đồ thị bị mất khi đọc nên vẽ lại khớp kết luận PowerPoint (C cứng nhất, A mềm nhất, A không tuân theo Hooke); đáp án PowerPoint ghi lệch thứ tự a/b – ở đây đã sắp đúng câu hỏi. Thầy/cô đối chiếu với hình gốc."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Ứng dụng lực đàn hồi của lò xo",
    "en": "Uses of the elastic force of springs"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Lực kế, cân đồng hồ:** độ dãn của lò xo tỉ lệ với lực cần đo.",
       "en": "**Force meters and spring scales:** the extension is proportional to the force we measure."
      },
      {
       "vi": "**Bộ phận giảm xóc** (xe máy, ô tô): lò xo bị nén, hấp thụ va đập khi đi qua ổ gà.",
       "en": "**Shock absorbers** (motorbikes, cars): the spring is compressed and absorbs bumps on the road."
      },
      {
       "vi": "**Kìm, kẹp, dụng cụ thể thao, cây lau nhà có lò xo**: lực đàn hồi đưa dụng cụ về vị trí cũ.",
       "en": "**Pliers, clips, sports equipment, mops with springs**: the elastic force brings the tool back to its first position."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vận dụng câu 1: Treo vật vào đầu một lực kế lò xo. Khi vật cân bằng, lực kế chỉ 2 N. Điều này có nghĩa là",
       "en": "Question 1: An object hangs on a spring force meter. When it is still, the meter reads 2 N. This means"
      },
      "chon": [
       {
        "vi": "khối lượng của vật bằng 2 g",
        "en": "the mass of the object is 2 g"
       },
       {
        "vi": "lực đàn hồi của lò xo bằng 2 N",
        "en": "the elastic force of the spring is 2 N"
       },
       {
        "vi": "khối lượng của vật bằng 1 g",
        "en": "the mass of the object is 1 g"
       },
       {
        "vi": "lực nén của lò xo bằng 2 N",
        "en": "the spring pushes with a 2 N force"
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Lực kế chỉ độ lớn lực đàn hồi của lò xo (bằng trọng lượng vật khi cân bằng). Lò xo bị kéo, không bị nén; vật có khối lượng ≈ 0,2 kg (g = 10 m/s²), không phải 2 g.",
       "en": "The meter shows the elastic force of the spring (equal to the weight when the object is still). The spring is stretched, not compressed; the mass is about 0.2 kg (g = 10 m/s²), not 2 g."
      }
     }
    }
   ],
   "giang": [
    [
     "Springs are everywhere: in force meters, scales and shock absorbers.",
     "Lò xo ở khắp nơi: trong lực kế, cân, bộ giảm xóc."
    ],
    [
     "A force meter reads the elastic force of its spring.",
     "Lực kế chỉ lực đàn hồi của lò xo trong nó."
    ]
   ],
   "hoiGV": [
    [
     "Why does a motorbike need shock absorbers?",
     "Vì sao xe máy cần bộ giảm xóc?",
     "To make the ride smooth and protect the bike (êm, bảo vệ xe và người)."
    ]
   ],
   "lenh": [
    [
     "Name one more use of springs.",
     "Kể thêm một ứng dụng của lò xo."
    ]
   ],
   "tu": [
    [
     "spring scale",
     "/sprɪŋ skeɪl/",
     "cân lò xo"
    ],
    [
     "pliers",
     "/ˈplaɪəz/",
     "cái kìm"
    ],
    [
     "absorb",
     "/əbˈzɔːb/",
     "hấp thụ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: slide “Luyện tập – ứng dụng của lực đàn hồi” (lực kế, cân đồng hồ, giảm xóc, kềm, dụng cụ thể thao, xô lau nhà) và “Vận dụng câu 1” (đáp án B: lực đàn hồi của lò xo bằng 2 N)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: Tìm độ cứng lò xo bằng bảng tính",
    "en": "Activity: Find the spring constant with a spreadsheet"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Nhập số liệu đo được: cột A khối lượng m (kg), cột B độ dãn Δl (m). Cột C lực F = m·g: `=A2*9.8`; cột D: `=C2/B2`. **[1.3.NC1a]**",
          "en": "Type your data: column A mass m (kg), column B extension Δl (m). Column C force F = m·g: `=A2*9.8`; column D: `=C2/B2`. **[1.3.NC1a]**"
         },
         {
          "vi": "Vẽ biểu đồ phân tán F theo Δl, thêm đường xu hướng tuyến tính đi qua gốc; hệ số góc = k. Hoặc `=SLOPE(C2:C5,B2:B5)`.",
          "en": "Draw a scatter chart of F against Δl and add a linear trendline through the origin; its slope is k. Or use `=SLOPE(C2:C5,B2:B5)`."
         },
         {
          "vi": "Gặp sự cố? Lực kế bị kẹt → gõ nhẹ, chỉnh vạch 0 trước khi đo; lò xo dãn quá giới hạn (không co lại như cũ) → loại số liệu đó, thay lò xo, treo vật nhẹ hơn. **[5.1.NC1a]**",
          "en": "Problems? A stuck force meter → tap it gently and set it to zero first. An over-stretched spring (it does not go back) → remove that data, change the spring, use lighter masses. **[5.1.NC1a]**"
         },
         {
          "vi": "Nhóm làm slide/báo cáo số: ảnh thí nghiệm, bảng, đồ thị, mô hình minh hoạ các loại biến dạng (cầu, giảm xóc, nệm lò xo). **[3.1.NC1a]**",
          "en": "Each group makes slides or a digital report: photos of the experiment, the table, the graph, and models of deformation (bridges, shock absorbers, mattresses). **[3.1.NC1a]**"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "m (kg)",
           "en": "m (kg)"
          },
          {
           "vi": "Δl (m)",
           "en": "Δl (m)"
          },
          {
           "vi": "F (N)",
           "en": "F (N)"
          },
          {
           "vi": "F/Δl (N/m)",
           "en": "F/Δl (N/m)"
          }
         ],
         "hang": [
          [
           {
            "vi": "0,05",
            "en": "0.05"
           },
           {
            "vi": "0,010",
            "en": "0.010"
           },
           {
            "vi": "0,49",
            "en": "0.49"
           },
           {
            "vi": "49",
            "en": "49"
           }
          ],
          [
           {
            "vi": "0,10",
            "en": "0.10"
           },
           {
            "vi": "0,019",
            "en": "0.019"
           },
           {
            "vi": "0,98",
            "en": "0.98"
           },
           {
            "vi": "51,6",
            "en": "51.6"
           }
          ],
          [
           {
            "vi": "0,15",
            "en": "0.15"
           },
           {
            "vi": "0,030",
            "en": "0.030"
           },
           {
            "vi": "1,47",
            "en": "1.47"
           },
           {
            "vi": "49",
            "en": "49"
           }
          ],
          [
           {
            "vi": "0,20",
            "en": "0.20"
           },
           {
            "vi": "0,040",
            "en": "0.040"
           },
           {
            "vi": "1,96",
            "en": "1.96"
           },
           {
            "vi": "49",
            "en": "49"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "Số liệu minh hoạ (g = 9,8 m/s²) → k trung bình ≈ **49,6 N/m**. Hàng 2 lệch một chút do sai số đọc thước.",
         "en": "Sample data (g = 9.8 m/s²) → average k ≈ **49.6 N/m**. Row 2 is a little different because of reading errors."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Type your data into a spreadsheet. The computer finds F and F over delta l.",
     "Nhập số liệu vào bảng tính. Máy tính tính F và F chia delta l."
    ],
    [
     "The slope of the trendline is the spring constant.",
     "Hệ số góc của đường xu hướng là độ cứng lò xo."
    ],
    [
     "If a spring is over-stretched, its data is not reliable.",
     "Nếu lò xo bị dãn quá giới hạn, số liệu của nó không đáng tin."
    ]
   ],
   "hoiGV": [
    [
     "Why is row 2 a little different?",
     "Vì sao hàng 2 hơi lệch?",
     "Reading errors (sai số khi đọc thước) – keep it, but note it."
    ],
    [
     "Should you change a strange result so that the table looks nice?",
     "Có nên sửa số liệu lạ cho bảng đẹp không?",
     "No – be honest; repeat the measurement (không, phải trung thực, đo lại)."
    ]
   ],
   "lenh": [
    [
     "Save your file with your group's name.",
     "Lưu tệp bằng tên nhóm."
    ]
   ],
   "tu": [
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "scatter chart",
     "/ˈskætə tʃɑːt/",
     "biểu đồ phân tán"
    ],
    [
     "average",
     "/ˈævərɪdʒ/",
     "trung bình"
    ],
    [
     "error",
     "/ˈerə(r)/",
     "sai số"
    ]
   ],
   "meo": "Hoạt động theo năng lực số của Phụ lục I/III (1.3.NC1a: tổ chức, lưu trữ dữ liệu, tính độ cứng trên bảng tính; 5.1.NC1a: sự cố lực kế bị kẹt, lò xo dãn quá giới hạn; 3.1.NC1a: slide/báo cáo số về mô hình biến dạng) và phẩm chất trung thực khi ghi số liệu. Số liệu minh hoạ đã tính lại: 0,49/0,010 = 49; 0,98/0,019 = 51,58; 1,47/0,030 = 49; 1,96/0,040 = 49; trung bình 49,6 N/m. Máy cài tiếng Việt dùng dấu ; và dấu phẩy thập phân trong công thức (=A2*9,8). Không có máy tính: tính bằng máy tính cầm tay, vẽ đồ thị trên giấy kẻ ô. Báo cáo số giao về nhà."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI và cảm biến giám sát biến dạng công trình",
    "en": "AI and sensors watch the deformation of structures"
   },
   "khoi": [
    {
     "hinh": "vl10-bai33/he-thong-canh-bao.svg",
     "w": 800,
     "h": 330,
     "alt": "Sơ đồ khối: cảm biến biến dạng, dữ liệu, mô hình AI so với giới hạn đàn hồi, cảnh báo; kĩ sư kiểm tra",
     "chu": {
      "vi": "Phương án hệ thống AI cảnh báo khi dầm cầu, cột nhà biến dạng gần giới hạn đàn hồi. **[NLd]**",
      "en": "A plan for an AI system that warns when a bridge beam or pillar deforms close to its elastic limit. **[NLd]**"
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Ví dụ ngưỡng (minh hoạ): đặt mức cảnh báo vàng ở 60 %, mức đỏ ở 80 % độ biến dạng ứng với giới hạn đàn hồi của dầm.",
          "en": "Example thresholds (illustrative): a yellow warning at 60 % and a red warning at 80 % of the deformation at the beam's elastic limit."
         },
         {
          "vi": "AI còn học từ dữ liệu nhiều năm để phát hiện dấu hiệu bất thường (biến dạng tăng dần dù tải không đổi).",
          "en": "AI also learns from years of data to spot strange signs (deformation slowly growing while the load stays the same)."
         }
        ]
       }
      ],
      [
       {
        "hoi": {
         "cau": {
          "vi": "Một công cụ AI dự báo “dầm cầu còn dùng được 50 năm” nhưng chỉ học từ dữ liệu mô phỏng 2 năm. Em đánh giá thế nào? **[NLc]**",
          "en": "An AI tool says “this beam will last 50 more years”, but it learnt from only 2 years of simulated data. What do you think? **[NLc]**"
         },
         "chon": [
          {
           "vi": "Chưa đáng tin: cần kiểm chứng bằng dữ liệu đo thật, kĩ sư kiểm tra định kì",
           "en": "Not reliable yet: check it with real measurements and regular inspections by engineers"
          },
          {
           "vi": "Tin hoàn toàn vì AI tính rất nhanh",
           "en": "Trust it fully because AI calculates very fast"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Dự báo dài hạn từ ít dữ liệu mô phỏng có thể sai; AI hỗ trợ, con người kiểm tra và quyết định.",
          "en": "A long-term forecast from little simulated data can be wrong. AI helps, but people check and decide."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Big bridges have strain sensors. They measure tiny deformations every second.",
     "Cầu lớn có cảm biến biến dạng. Chúng đo những biến dạng rất nhỏ mỗi giây."
    ],
    [
     "An AI model compares the data with the elastic limit and sends a warning.",
     "Mô hình AI so sánh dữ liệu với giới hạn đàn hồi và gửi cảnh báo."
    ],
    [
     "But engineers must always check the warning.",
     "Nhưng kĩ sư luôn phải kiểm tra cảnh báo."
    ]
   ],
   "hoiGV": [
    [
     "Why do we warn before the elastic limit, not at it?",
     "Vì sao cảnh báo trước khi đạt giới hạn đàn hồi, không phải đúng lúc đạt?",
     "To have time to act safely (để còn thời gian xử lí an toàn)."
    ],
    [
     "What could go wrong with the sensors?",
     "Cảm biến có thể gặp sự cố gì?",
     "Broken, wet, no power, wrong readings (hỏng, ướt, mất điện, đo sai)."
    ]
   ],
   "lenh": [
    [
     "In groups, draw your own warning system in four boxes.",
     "Theo nhóm, vẽ hệ thống cảnh báo của nhóm em bằng bốn ô."
    ]
   ],
   "tu": [
    [
     "strain gauge",
     "/streɪn ɡeɪdʒ/",
     "cảm biến đo biến dạng"
    ],
    [
     "threshold",
     "/ˈθreʃhəʊld/",
     "ngưỡng"
    ],
    [
     "warning",
     "/ˈwɔːnɪŋ/",
     "cảnh báo"
    ],
    [
     "inspection",
     "/ɪnˈspekʃn/",
     "kiểm tra định kì"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (vai trò của AI trong giám sát an toàn công trình qua cảm biến biến dạng thông minh) và khung 3439: NLd (đề xuất phương án đơn giản hệ thống AI cảnh báo khi biến dạng vượt giới hạn đàn hồi – sơ đồ 4 khối), NLc (đánh giá hiệu quả công cụ AI dự báo tuổi thọ vật liệu). Các ngưỡng 60 %, 80 % là số liệu minh hoạ, không phải quy chuẩn. Không cần mạng."
  },
  {
   "phut": 5,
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
         "vi": "Treo vật 500 g vào lò xo thì lò xo dãn 5 cm; g = 10 m/s². Độ cứng của lò xo là",
         "en": "A 500 g mass stretches a spring by 5 cm; g = 10 m/s². The spring constant is"
        },
        "chon": [
         "100 N/m",
         "10 N/m",
         "25 N/m",
         "1 000 N/m / 1000 N/m"
        ],
        "dung": 0,
        "dap": {
         "vi": "k = mg/|Δl| = 5 / 0,05 = 100 N/m.",
         "en": "k = mg/|Δl| = 5 ÷ 0.05 = 100 N/m."
        }
       },
       {
        "cau": {
         "vi": "Lò xo l₀ = 20 cm, k = 100 N/m, treo vật 300 g; g = 10 m/s². Chiều dài lò xo là",
         "en": "A spring with l₀ = 20 cm and k = 100 N/m holds a 300 g mass; g = 10 m/s². Its length is"
        },
        "chon": [
         "23 cm",
         "17 cm",
         "50 cm",
         "20,3 cm / 20.3 cm"
        ],
        "dung": 0,
        "dap": {
         "vi": "|Δl| = 3/100 = 0,03 m = 3 cm → l = 23 cm.",
         "en": "|Δl| = 3 ÷ 100 = 0.03 m = 3 cm → l = 23 cm."
        }
       },
       {
        "cau": {
         "vi": "Vật nào bị biến dạng nén?",
         "en": "Which one is under compression?"
        },
        "chon": [
         "dây chun buộc tóc / a hair tie",
         "cột nhà / a pillar",
         "dây cáp cần cẩu / a crane cable",
         "dây cung / a bowstring"
        ],
        "dung": 1,
        "dap": {
         "vi": "Cột nhà đỡ tải trọng, bị ép ngắn lại.",
         "en": "A pillar holds up a load and is squeezed shorter."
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
         "vi": "Đọc to bằng tiếng Anh: F = k·|Δl|",
         "en": "Read aloud in English: F = k·|Δl|"
        },
        "dap": {
         "vi": "“The elastic force equals k times the magnitude of the deformation (delta l).”",
         "en": "“The elastic force equals k times the magnitude of the deformation (delta l).”"
        }
       },
       {
        "cau": {
         "vi": "Hai lò xo k₁ = 100 N/m và k₂ = 50 N/m cùng bị kéo bởi lực 2 N. Lò xo nào dãn nhiều hơn, dãn bao nhiêu?",
         "en": "Two springs, k₁ = 100 N/m and k₂ = 50 N/m, are both pulled by 2 N. Which stretches more, and by how much?"
        },
        "dap": {
         "vi": "Lò xo 2: Δl₂ = 2/50 = 0,04 m = 4 cm (lò xo 1 chỉ dãn 2 cm).",
         "en": "Spring 2: Δl₂ = 2 ÷ 50 = 0.04 m = 4 cm (spring 1 stretches only 2 cm)."
        }
       },
       {
        "cau": {
         "vi": "Vì sao không nên treo vật quá nặng vào lực kế?",
         "en": "Why should you not hang a very heavy object on a force meter?"
        },
        "dap": {
         "vi": "Lực vượt giới hạn đàn hồi, lò xo không co lại như cũ, không còn tuân theo định luật Hooke → lực kế đo sai.",
         "en": "The force goes past the elastic limit, the spring does not go back and no longer obeys Hooke's law → the meter reads wrongly."
        }
       },
       {
        "cau": {
         "vi": "Lò xo đang bị kéo dãn. Lực đàn hồi lên vật ở đầu lò xo hướng thế nào?",
         "en": "A spring is stretched. Which way does its elastic force on the object at its end point?"
        },
        "chon": [
         "ra ngoài / outwards",
         "vào trong, về phía lò xo / inwards, towards the spring",
         "vuông góc trục / at right angles to the axis"
        ],
        "dung": 1,
        "dap": {
         "vi": "Ngược chiều biến dạng: lò xo bị kéo thì kéo vật vào trong.",
         "en": "Opposite to the deformation: a stretched spring pulls the object inwards."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Now it's time for the mystery boxes! Each team chooses a box.",
     "Đến trò hộp quà bí mật! Mỗi đội chọn một hộp."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds to discuss with your team.",
     "Các em có 20 giây để bàn với đội."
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
     "lucky",
     "/ˈlʌki/",
     "may mắn"
    ]
   ],
   "meo": "Các hộp lấy từ câu tự kiểm tra và Ví dụ 3 của trang bài học vl10-b33, ôn các ý chính của bài. Đã tính lại mọi đáp số. Câu trắc nghiệm: bấm phương án học sinh chọn; câu tự luận: bấm “💡 Đáp án”."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: giảm xóc và chiếc cân lò xo",
    "en": "Period 2 · Activity 4. Application: shock absorbers and spring balances"
   },
   "tieu": {
    "vi": "Vận dụng: Cân lò xo",
    "en": "Apply: Spring scales"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 2.** Treo vật 1 kg vào một cân lò xo thì lò xo dài 10 cm; treo vật 0,5 kg thì lò xo dài 9 cm. Treo vật 200 g thì lò xo dài bao nhiêu?",
         "en": "**Question 2.** With a 1 kg mass, the spring of a scale is 10 cm long; with 0.5 kg it is 9 cm long. How long is it with a 200 g mass?"
        }
       },
       {
        "ds": [
         {
          "vi": "Chênh lệch: 1 − 0,5 = 0,5 kg ↔ 10 − 9 = 1 cm → cứ 0,5 kg làm lò xo dãn 1 cm.",
          "en": "Difference: 1 − 0.5 = 0.5 kg ↔ 10 − 9 = 1 cm → each 0.5 kg stretches the spring by 1 cm."
         },
         {
          "vi": "Chiều dài tự nhiên: l₀ = 9 − 1 = 8 cm.",
          "en": "Natural length: l₀ = 9 − 1 = 8 cm."
         },
         {
          "vi": "Độ dãn tỉ lệ với khối lượng: 200 g → Δl = 0,2 / 0,5 · 1 = 0,4 cm → l = 8 + 0,4 = **8,4 cm**.",
          "en": "The extension is proportional to the mass: 200 g → Δl = 0.2 ÷ 0.5 × 1 = 0.4 cm → l = 8 + 0.4 = **8.4 cm**."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu 3.** Lò xo treo thẳng đứng, chiều dài tự nhiên 20 cm. Điền chiều dài l vào các ô trống:",
         "en": "**Question 3.** A hanging spring has a natural length of 20 cm. Fill in the missing lengths:"
        }
       },
       {
        "bang": {
         "dau": [
          {
           "vi": "m (g)",
           "en": "m (g)"
          },
          {
           "vi": "20",
           "en": "20"
          },
          {
           "vi": "40",
           "en": "40"
          },
          {
           "vi": "50",
           "en": "50"
          },
          {
           "vi": "60",
           "en": "60"
          }
         ],
         "hang": [
          [
           {
            "vi": "l (cm)",
            "en": "l (cm)"
           },
           {
            "vi": "22",
            "en": "22"
           },
           {
            "vi": "**24**",
            "en": "**24**"
           },
           {
            "vi": "25",
            "en": "25"
           },
           {
            "vi": "**26**",
            "en": "**26**"
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "20 g làm lò xo dãn 22 − 20 = 2 cm → mỗi 10 g dãn 1 cm: 40 g → Δl = 4 cm, l = 24 cm; 60 g → Δl = 6 cm, l = 26 cm (kiểm tra: 50 g → 25 cm ✔).",
         "en": "20 g stretches it 22 − 20 = 2 cm → 1 cm for every 10 g: 40 g → Δl = 4 cm, l = 24 cm; 60 g → Δl = 6 cm, l = 26 cm (check: 50 g → 25 cm ✔)."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The extension is proportional to the mass. Use this idea, not the total length.",
     "Độ dãn tỉ lệ với khối lượng. Dùng ý này, không dùng tổng chiều dài."
    ],
    [
     "First find the natural length. Then add the extension.",
     "Trước hết tìm chiều dài tự nhiên. Sau đó cộng độ dãn."
    ]
   ],
   "hoiGV": [
    [
     "Is the length proportional to the mass?",
     "Chiều dài lò xo có tỉ lệ thuận với khối lượng không?",
     "No – only the extension is (không, chỉ độ dãn tỉ lệ)."
    ]
   ],
   "lenh": [
    [
     "Do question 2 alone, then compare with your partner.",
     "Tự làm câu 2, rồi so với bạn."
    ]
   ],
   "tu": [
    [
     "natural length",
     "/ˈnætʃrəl leŋθ/",
     "chiều dài tự nhiên"
    ],
    [
     "difference",
     "/ˈdɪfrəns/",
     "hiệu, chênh lệch"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học STEM (giải quyết vấn đề theo quy trình kĩ thuật) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo PowerPoint của thầy, “Vận dụng câu 2” (lời giải PowerPoint: l₀ = 8 cm, 200 g → 8,4 cm) và “Câu 3” (bảng bị lệch khi đọc, đã dựng lại: l₀ = 20 cm; 20 g → 22 cm, 50 g → 25 cm; điền 40 g → 24 cm, 60 g → 26 cm). Đã tính lại cả hai."
  },
  {
   "them": true,
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: giảm xóc và chiếc cân lò xo",
    "en": "Period 2 · Activity 4. Application: shock absorbers and spring balances"
   },
   "tieu": {
    "vi": "Vận dụng câu 4: Lò xo treo và lò xo đỡ vật",
    "en": "Question 4: A spring holding a mass below or above"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một lò xo đặt thẳng đứng, gắn vật nặng 200 g. Khi vật treo ở dưới thì lò xo dài 17 cm; khi vật đặt ở trên thì lò xo dài 13 cm. Lấy g = 10 m/s², bỏ qua khối lượng móc treo, giá đỡ. Tìm chiều dài tự nhiên của lò xo.",
      "en": "A vertical spring holds a 200 g mass. When the mass hangs below, the spring is 17 cm long; when the mass sits on top, it is 13 cm long. Take g = 10 m/s² and ignore the hook and the holder. Find the natural length."
     }
    },
    {
     "ds": [
      {
       "vi": "Treo ở dưới (lò xo dãn): k·(17 − l₀) = m·g = 2 N.",
       "en": "Hanging below (stretched): k·(17 − l₀) = m·g = 2 N."
      },
      {
       "vi": "Đặt ở trên (lò xo nén): k·(l₀ − 13) = m·g = 2 N.",
       "en": "Sitting on top (compressed): k·(l₀ − 13) = m·g = 2 N."
      },
      {
       "vi": "→ 17 − l₀ = l₀ − 13 → **l₀ = 15 cm**; k = 2 / 0,02 = 100 N/m.",
       "en": "→ 17 − l₀ = l₀ − 13 → **l₀ = 15 cm**; k = 2 ÷ 0.02 = 100 N/m."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Below, the spring is stretched. On top, it is compressed. The force is the same: two newtons.",
     "Treo dưới, lò xo bị dãn. Đặt trên, lò xo bị nén. Lực như nhau: 2 N."
    ],
    [
     "So the extension equals the compression. The natural length is in the middle: fifteen centimetres.",
     "Vậy độ dãn bằng độ nén. Chiều dài tự nhiên ở giữa: 15 cm."
    ]
   ],
   "hoiGV": [
    [
     "Why is l₀ exactly halfway between 13 cm and 17 cm?",
     "Vì sao l₀ nằm đúng giữa 13 cm và 17 cm?",
     "Same force → same |Δl| (cùng lực nên cùng độ biến dạng)."
    ]
   ],
   "lenh": [
    [
     "Try it at home if you have not finished.",
     "Chưa xong thì làm tiếp ở nhà."
    ]
   ],
   "tu": [
    [
     "below",
     "/bɪˈləʊ/",
     "ở dưới"
    ],
    [
     "on top",
     "/ɒn tɒp/",
     "ở trên"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Vận dụng câu 4” (lời giải trong PowerPoint bị mất, đã giải lại: l₀ = 15 cm, k = 100 N/m). Phần thêm – giao về nhà nếu thiếu giờ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: giảm xóc và chiếc cân lò xo",
    "en": "Period 2 · Activity 4. Application: shock absorbers and spring balances"
   },
   "tieu": {
    "vi": "Biến dạng quanh ta: giảm xóc, đệm lò xo, công trình",
    "en": "Deformation around us: shock absorbers, mattresses, buildings"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Giảm xóc xe máy:** đi qua ổ gà, lò xo bị nén, lực đàn hồi đẩy xe trở lại; bộ phận giảm chấn làm dập tắt dao động → xe êm.",
       "en": "**Motorbike shock absorbers:** over a bump, the spring is compressed and its elastic force pushes back; a damper stops the bouncing → a smooth ride."
      },
      {
       "vi": "**Đệm lò xo:** nhiều lò xo nhỏ chia đều trọng lượng cơ thể, mỗi lò xo chỉ bị nén ít.",
       "en": "**Spring mattresses:** many small springs share your weight, so each one is compressed only a little."
      },
      {
       "vi": "**Kết cấu xây dựng:** dầm, cột phải luôn làm việc trong giới hạn đàn hồi; không chất tải quá mức cho phép lên sàn, cầu.",
       "en": "**Buildings and bridges:** beams and pillars must always stay within the elastic limit; never overload floors or bridges."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Vì sao cầu có biển báo tải trọng tối đa (ví dụ 10 tấn)?",
       "en": "Why do bridges have a maximum load sign (for example 10 tonnes)?"
      },
      "chon": [
       {
        "vi": "Để dầm cầu không bị biến dạng vượt giới hạn đàn hồi",
        "en": "So that the beams do not deform past their elastic limit"
       },
       {
        "vi": "Để xe chạy nhanh hơn",
        "en": "So that cars go faster"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Quá tải → biến dạng vượt giới hạn đàn hồi → cầu hư hỏng vĩnh viễn, có thể sập.",
       "en": "Overload → deformation past the elastic limit → permanent damage, the bridge may collapse."
      }
     }
    }
   ],
   "giang": [
    [
     "When you ride over a bump, the shock absorber is compressed and then pushes back.",
     "Khi đi qua ổ gà, giảm xóc bị nén rồi đẩy trở lại."
    ],
    [
     "Bridges have load limits to stay within the elastic limit.",
     "Cầu có giới hạn tải trọng để luôn trong giới hạn đàn hồi."
    ]
   ],
   "hoiGV": [
    [
     "What can happen if a truck is too heavy for a small bridge?",
     "Xe tải quá nặng đi qua cầu nhỏ thì có thể xảy ra gì?",
     "The bridge is permanently damaged or collapses (cầu hỏng, sập)."
    ]
   ],
   "lenh": [
    [
     "Look for a load limit sign on your way home.",
     "Trên đường về, tìm một biển báo tải trọng."
    ]
   ],
   "tu": [
    [
     "damper",
     "/ˈdæmpə(r)/",
     "bộ giảm chấn"
    ],
    [
     "overload",
     "/ˌəʊvəˈləʊd/",
     "quá tải"
    ],
    [
     "collapse",
     "/kəˈlæps/",
     "sập, đổ"
    ]
   ],
   "meo": "Liên hệ thực tế theo Phụ lục I (phẩm chất: “liên hệ các loại biến dạng với hoạt động của giảm xóc xe máy, đệm lò xo, các kết cấu trong xây dựng”). Câu “giải thích giảm xóc xe máy” cũng là nhiệm vụ về nhà trong PowerPoint."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: giảm xóc và chiếc cân lò xo",
    "en": "Period 2 · Activity 4. Application: shock absorbers and spring balances"
   },
   "tieu": {
    "vi": "Củng cố: Ghép thuật ngữ Anh – Việt",
    "en": "Review: Match the words"
   },
   "khoi": [
    {
     "p": {
      "vi": "Chọn một thẻ tiếng Anh, rồi chọn nghĩa tiếng Việt đúng của nó.",
      "en": "Choose an English word, then choose its Vietnamese meaning."
     }
    },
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
        "compressive deformation",
        "biến dạng nén"
       ],
       [
        "tensile deformation (stretching)",
        "biến dạng kéo"
       ],
       [
        "elastic force",
        "lực đàn hồi"
       ],
       [
        "spring constant",
        "độ cứng lò xo"
       ],
       [
        "natural length",
        "chiều dài tự nhiên"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What is the unit of the spring constant?",
     "Đơn vị của độ cứng là gì?",
     "Newtons per metre, N/m (niutơn trên mét)."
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
     "ghép"
    ],
    [
     "card",
     "/kɑːd/",
     "thẻ"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép lần lượt; đội ghép nhanh và đọc đúng được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: giảm xóc và chiếc cân lò xo",
    "en": "Period 2 · Activity 4. Application: shock absorbers and spring balances"
   },
   "tieu": {
    "vi": "Nội dung ghi nhớ – Nhiệm vụ về nhà",
    "en": "Key points – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Biến dạng đàn hồi: thôi lực, vật trở lại hình dạng, kích thước ban đầu; giới hạn đàn hồi. Biến dạng kéo (dài thêm), biến dạng nén (ngắn lại); Δl = l − l₀.",
       "en": "Elastic deformation: the object goes back when the force is removed; the elastic limit. Stretching (longer), compression (shorter); Δl = l − l₀."
      },
      {
       "vi": "Lực đàn hồi của lò xo chống lại nguyên nhân làm nó biến dạng, có xu hướng đưa nó về hình dạng và kích thước ban đầu.",
       "en": "The elastic force of a spring opposes the cause of its deformation and tends to bring it back to its first shape and size."
      },
      {
       "vi": "Định luật Hooke: trong giới hạn đàn hồi, độ lớn lực đàn hồi của lò xo tỉ lệ thuận với độ biến dạng: **F_đh = k·|Δl|**. Vật treo cân bằng: k·|Δl| = m·g.",
       "en": "Hooke's law: within the elastic limit, the elastic force is proportional to the deformation: **F = k·|Δl|**. A hanging mass at rest: k·|Δl| = m·g."
      }
     ]
    },
    {
     "p": {
      "vi": "**Về nhà:**",
      "en": "**Homework:**"
     }
    },
    {
     "ds": [
      {
       "vi": "Giải thích nguyên tắc hoạt động của bộ phận giảm xóc trên xe máy.",
       "en": "Explain how a motorbike shock absorber works."
      },
      {
       "vi": "Hoàn thành bài tập trong SGK, SBT; vận dụng câu 4 (nếu chưa làm); nộp tệp bảng tính và slide/báo cáo số của nhóm (slide 19).",
       "en": "Do the exercises in the textbook and workbook; Question 4 if not finished; hand in your group's spreadsheet and slides or digital report (slide 19)."
      },
      {
       "vi": "Nghiên cứu, xem trước Bài 34. Khối lượng riêng. Áp suất chất lỏng.",
       "en": "Read Lesson 34. Density. Liquid pressure."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Within the elastic limit, F equals k times delta l.",
     "Cùng tổng kết. Trong giới hạn đàn hồi, F bằng k nhân delta l."
    ],
    [
     "Next lesson: density and liquid pressure. Thank you, class. See you next time!",
     "Bài sau: khối lượng riêng và áp suất chất lỏng. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "State Hooke's law in English.",
     "Phát biểu định luật Hooke bằng tiếng Anh.",
     "Within the elastic limit, the elastic force of a spring is proportional to its deformation."
    ],
    [
     "What does k depend on?",
     "k phụ thuộc vào gì?",
     "Shape, size and material (hình dạng, kích thước, vật liệu)."
    ]
   ],
   "lenh": [
    [
     "Write down your homework.",
     "Ghi bài tập về nhà."
    ],
    [
     "See you next lesson!",
     "Hẹn gặp lại buổi sau!"
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài tập về nhà"
    ]
   ],
   "meo": "Theo PowerPoint của thầy: “Nội dung ghi nhớ” (3 ý) và “Nhiệm vụ về nhà” (giải thích giảm xóc xe máy; bài tập SGK, SBT; xem trước bài Khối lượng riêng và áp suất chất lỏng). Trang bai/vl10-b33-bien-dang-vat-ran có câu tự kiểm tra để giao thêm."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 34. Khối lượng riêng. Áp suất chất lỏng.",
      "en": "See you in Lesson 34. Density. Liquid pressure."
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
     "Các em sắp xếp bàn ghế gọn gàng trước khi ra về."
    ]
   ]
  }
 ]
};
