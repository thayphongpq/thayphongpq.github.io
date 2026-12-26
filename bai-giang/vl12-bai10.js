/* Bài giảng song ngữ – Vật lí 12 – Chương II. Khí lí tưởng – Bài 10. Định luật Charles
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 12–13; yêu cầu cần đạt,
     năng lực số 3.1.NC1a, 5.2.NC1b, 1.3.NC1b; mục tiêu tích hợp AI (mô hình dự báo ở nhiệt độ cực hạn); khung 3439 NLc, NLa.
   - PowerPoint bộ KGV: "bai 10_dinh_luat_charles.pptx" (khởi động so sánh sự nở vì nhiệt của rắn, lỏng, khí; quá trình đẳng áp; nghiên cứu của
     Charles – hệ số 1/273; Hoạt động tr.41 (đồ thị V – t, V – T); câu hỏi tr.42 (so sánh p₁, p₂; ví dụ); thí nghiệm 5 bước và 2 câu thảo luận có
     đáp án; Bài tập ví dụ tr.43; IV. Các định luật Boyle và Charles là gần đúng; trò chơi “Về đích” 5 câu; đúng/sai a–d; 2 bài vận dụng).
   - PowerPoint bộ PPTVL 12: "BÀI 10 --ĐỊNH LUẬT CHARLES_VL12.pptx" (câu hỏi mở đầu; Charles 1746–1823, năm 1787; lời giải cách vẽ đồ thị
     V = V₀(1 + αt); dụng cụ: xi lanh 50 mL ĐCNN 1 mL, nhiệt kế điện tử…; BẢNG KẾT QUẢ thí nghiệm có số liệu; IV; định luật Dalton (mở rộng);
     10 câu trắc nghiệm; 3 câu trả lời ngắn).
   - Trang bài học bai/vl12-b10-dinh-luat-charles.json; hình dùng lại ../bai/hinh/vl12-b10-dang-ap.svg; hình mới trong vl12-bai10/
     (bố trí thí nghiệm, đồ thị V – t so sánh mô hình định luật và mô hình chỉ khớp số liệu).
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV, khởi động: bảng “độ tăng thể tích của 1 000 cm³ các chất khi nhiệt độ tăng 50 °C” bị mất số → bài giảng dùng SỐ LIỆU THAM KHẢO GẦN ĐÚNG
     (khí ≈ 183 cm³ = 1 000 · 50/273; rượu ≈ 58, dầu hoả ≈ 55, thuỷ ngân ≈ 9; sắt ≈ 1,8, nhôm ≈ 3,5 cm³), có ghi trên slide.
   - KGV có nhãn lạc “CHƯƠNG I: NĂNG LƯỢNG CƠ HỌC”, “bài 2”; PPTVL 12 có nhãn lạc “NHIỆT HOÁ HƠI RIÊNG” → bỏ.
   - Bảng kết quả PPTVL 12: tỉ số V/T lần 4 ghi “0,015” → tính lại 35/332,3 = 0,105. Tính lại cả bảng: 0,101; 0,099; 0,105; 0,105 (T = t + 273).
     Khớp hàm bằng python: V = 0,139·t + 26,87 (mL), R² ≈ 0,994 → kéo dài cắt trục t tại ≈ −193 °C (xa −273 °C) – dùng cho hoạt động đánh giá
     mô hình dự báo AI; mô hình định luật V = kT với k ≈ 0,103 mL/K.
   - Ví dụ ứng dụng trong KGV (“bơm xe đạp, nồi áp suất”) và PPTVL 12 (“nhiệt kế chất lỏng”, “hơi nước”, “nấu ăn”) không phải quá trình đẳng áp
     của chất khí → bài giảng thay bằng khinh khí cầu, bóng bay ra nắng (gần đúng), bóng bàn móp nhúng nước nóng (gần đúng), thí nghiệm xi lanh.
   - KGV, đúng/sai câu d nói về phương trình trạng thái (Bài 11) → thay bằng câu về độ không tuyệt đối. Đáp án bài giảng: a Đ, b Đ, c S.
   - PPTVL 12: trắc nghiệm Câu 1, 2, 5, 6 và 3 câu trả lời ngắn mất công thức/hình/số liệu → bỏ. Phần Định luật Dalton (mở rộng) không thuộc
     yêu cầu cần đạt → không đưa vào.
   - Không dùng video; thí nghiệm mô tả bằng sơ đồ và bảng số liệu. (Rà soát 13/12/2026: đã thêm mô phỏng và video thật ở slide 15 – phần thêm.)
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (6,1), tiếng Anh dùng dấu chấm (6.1).
   Rà soát 13/12/2026: đối chiếu trang SGK (vietjack.com, loigiaihay.com): bài bắt đầu tr.41 (sửa “trang 40” → 41 ở slide 1), Hoạt động 1, 2
   tr.41, Câu hỏi tr.42, Bài tập ví dụ tr.43, Bài tập 1, 2 tr.44. Bảng kết quả thí nghiệm khớp số liệu lời giải SGK (30/27/33/35 mL; 297,5/273,5/
   314,5/332,3 K). Tính lại mọi phép tính (V/T; 283 cm³; 6,1 L – 7,8 L; 5,7 L; 5,1 L; 8 L; 100 cm; 291 K; 700 K; khớp hàm −192,9 °C, R² 0,994) – đúng.
   Sửa slide 8: lí do nét đứt (cũ “thể tích không thể âm” – sai; nay: đường ngoại suy, khí hoá lỏng trước −273 °C). Thêm hình xi-lanh-dang-ap.svg
   (slide 7), do-thi-v-t.svg (slide 8); sửa thi-nghiem-charles.svg (nâng mực nước để cột khí ngập trong nước). Thêm góc thí nghiệm (nay là slide 15)
   (PhET Gases Intro – màn hình Laws, giữ Pressure ↕V; video “Verifying Charles’ Law | Syringe in Hot and Cold Water Experiment” – Smart Culture
   Education), đánh số lại 14–25 → 15–26; slide 13: 8 → 7 phút, slide 14: 12 → 10 phút để tiết 2 = 44 phút; thêm đáp án mẫu hộp quà; thêm khbd
   (10 hoạt động). Thầy xem lại: nhãn p₁, p₂ trong Hình 10.2 SGK (bài giảng dùng hình riêng, p₁ ở trên → p₁ < p₂; vietjack cũng ra p₂ > p₁).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. Ô chữ (slide 6) 5 → 3 phút; thẻ ghép (slide 24) đổi “absolute temperature”, “real gas” → “thermodynamic temperature”, “ideal gas”. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 5 hoạt động HĐ1. (6'), HĐ2.1. (34'), HĐ2.2. (14'), HĐ3. (25'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai10",
 "tomTat": "../#/bai/bai-10-dinh-luat-charles",
 "tieuDe": {
  "vi": "Bài 10. Định luật Charles",
  "en": "Lesson 10. Charles's law"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 12–13 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET và video (slide 15).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 15)."
    },
    {
     "vi": "Bộ thí nghiệm định luật Charles cho mỗi nhóm (theo SGK): xi lanh thuỷ tinh 50 mL ĐCNN 1 mL, nhiệt kế điện tử, 3 cốc thuỷ tinh, nút cao su, giá đỡ, nước đá, nước ấm, nước nóng, dầu bôi trơn.",
     "en": "A Charles's law kit for each group (as in the textbook): a 50 mL glass syringe (1 mL divisions), a digital thermometer, 3 beakers, a rubber stopper, a stand, ice water, warm water, hot water, lubricating oil."
    },
    {
     "vi": "Phiếu học tập (bảng số liệu nhóm, slide 14); bảng tính chung (Google Trang tính hoặc Excel) có sẵn các cột Nhóm, t, T, V, V/T; thẻ đáp án A, B, C, D.",
     "en": "Worksheets (group data table, slide 14); a shared spreadsheet with columns Group, t, T, V, V/T; answer cards A, B, C, D."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay, giấy kẻ ô li.",
     "en": "Physics 12 textbook, notebook, calculator, graph paper."
    },
    {
     "vi": "Ôn Bài 9 (định luật Boyle, các thông số trạng thái, đổi °C sang K); mỗi nhóm một điện thoại hoặc máy tính có bảng tính để nhập số liệu, vẽ đồ thị và làm báo cáo số.",
     "en": "Review Lesson 9 (Boyle's law, state variables, °C to K); one phone or computer with a spreadsheet per group for the data, the graph and the digital report."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng một báo cáo ngắn bằng tiếng Anh (bảng số liệu, đồ thị V – T, kết luận) về thí nghiệm định luật Charles của nhóm. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss write a short English report (data table, V–T graph, conclusion) on their group's Charles's law experiment. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Charles's law",
     "am": "/ˈtʃɑːlzɪz lɔː/",
     "nghia": "định luật Charles",
     "cau": "Charles's law explains how the volume of a gas changes with its temperature."
    },
    {
     "tu": "isobaric process",
     "am": "/ˌaɪsəʊˈbærɪk ˈprəʊses/",
     "nghia": "quá trình đẳng áp",
     "cau": "An isobaric process is a change of state in which the pressure remains constant."
    },
    {
     "tu": "thermodynamic temperature",
     "am": "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə/",
     "nghia": "nhiệt độ nhiệt động lực học",
     "cau": "Charles's law must be used with the thermodynamic temperature scale."
    },
    {
     "tu": "absolute zero",
     "am": "/ˈæbsəluːt ˈzɪərəʊ/",
     "nghia": "độ không tuyệt đối",
     "cau": "Absolute zero is the lowest possible temperature on the thermodynamic temperature scale."
    },
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "An ideal gas obeys the equation of state exactly under all conditions."
    },
    {
     "tu": "constant pressure",
     "am": "/ˈkɒnstənt ˈpreʃə/",
     "nghia": "áp suất không đổi",
     "cau": "The gas is heated at constant pressure to observe its expansion."
    },
    {
     "tu": "kelvin",
     "am": "/ˈkelvɪn/",
     "nghia": "kelvin (K)",
     "cau": "You must convert temperatures between kelvins and degrees Celsius."
    },
    {
     "tu": "Celsius",
     "am": "/ˈselsiəs/",
     "nghia": "độ Celsius",
     "cau": "The initial temperature of the gas was recorded in degrees Celsius."
    },
    {
     "tu": "equation of state",
     "am": "/ɪˈkweɪʒn əv steɪt/",
     "nghia": "phương trình trạng thái",
     "cau": "Charles's law is a special case of the ideal gas equation of state."
    },
    {
     "tu": "graph",
     "am": "/ɡrɑːf/",
     "nghia": "đồ thị",
     "cau": "Plot a graph showing how the volume depends on the temperature."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Phát biểu định luật",
       "en": "Stating a law"
      },
      "mau": [
       "Charles's law states that, for a fixed mass of gas at constant pressure, the volume is directly proportional to the thermodynamic temperature.",
       "V over T is constant."
      ]
     },
     {
      "chucNang": {
       "vi": "Đổi đơn vị, tính toán và nêu kết quả có đơn vị",
       "en": "Converting units, calculating and giving a result with a unit"
      },
      "mau": [
       "First, we convert 27 degrees Celsius to kelvins: 27 plus 273 equals 300 kelvins.",
       "The final volume of the gas is … litres."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả đồ thị",
       "en": "Describing a graph"
      },
      "mau": [
       "The V–T graph is a straight line; when it is extended, it passes through the origin.",
       "At the same temperature, the lower isobar has the higher pressure."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng mô hình phân tử, nhận xét kết quả thí nghiệm",
       "en": "Explaining with the particle model and commenting on results"
      },
      "mau": [
       "When the gas is heated, the particles move faster, so the gas expands to keep the pressure constant.",
       "Our values of V over T are nearly constant, so the results agree with Charles's law."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi đọc tỉ số V/T của nhóm, giải thích vì sao mô hình chỉ khớp số liệu cho −193 °C, sửa câu sai trong trò chơi đúng/sai, giải thích khinh khí cầu và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they read out their group's V/T ratios, explain why the data-only model gives −193 °C, correct the false statements in the true-or-false game, explain the hot-air balloon and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Quá trình đẳng áp; định luật Charles V/T = hằng số, V₁/T₁ = V₂/T₂ với T = t + 273 (K); đường đẳng áp trong hệ (V, T); độ không tuyệt đối; các định luật chất khí là gần đúng, khí lí tưởng.",
     "en": "The isobaric process; Charles's law V/T = constant, V₁/T₁ = V₂/T₂ with T = t + 273 (K); isobars on (V, T) axes; absolute zero; the gas laws are approximate; the ideal gas."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để phát biểu định luật, báo cáo số liệu thí nghiệm có đơn vị, mô tả đồ thị và giải thích hiện tượng.",
     "en": "Use the key words and the sentence frames in b) to state the law, report experimental data with units, describe graphs and explain phenomena."
    },
    "cognition": {
     "vi": "Xử lí số liệu thí nghiệm (V/T), vẽ và ngoại suy đồ thị V – t tới độ không tuyệt đối, so sánh hai đường đẳng áp bằng định luật Boyle, đánh giá mô hình dự báo ngoài vùng số liệu.",
     "en": "Process experimental data (V/T), plot and extrapolate the V–t graph to absolute zero, compare two isobars with Boyle's law and judge a predictive model outside the range of the data."
    },
    "culture": {
     "vi": "Lịch sử khoa học: Jacques Charles (1787) và khinh khí cầu; an toàn khi làm việc với nước nóng; con người giám sát hệ thống AI điều khiển nhiệt độ.",
     "en": "History of science: Jacques Charles (1787) and hot-air balloons; safety with hot water; human supervision of AI systems that control temperature."
    }
   },
   "phieu": {
    "tomTat": [
     "Charles's law states that for a fixed mass of an ideal gas kept at constant pressure, its volume is directly proportional to its thermodynamic temperature.",
     "The mathematical relationship is V/T = constant, or between two states: V₁/T₁ = V₂/T₂.",
     "To apply this law, temperatures must always be measured on the thermodynamic temperature scale: T (K) = t (°C) + 273."
    ],
    "viDu": {
     "de": "A fixed mass of an ideal gas occupies a volume of 30 cm³ at 27 °C. The gas is heated at constant pressure until its volume becomes 40 cm³. Calculate the final temperature of the gas in degrees Celsius.",
     "buoc": [
      "Step 1 – Identify the known values and convert to kelvins: V₁ = 30 cm³, T₁ = 27 + 273 = 300 K, V₂ = 40 cm³; the pressure is constant (isobaric process).",
      "Step 2 – Write Charles's law: V₁/T₁ = V₂/T₂, so T₂ = V₂T₁/V₁.",
      "Step 3 – Substitute and conclude: T₂ = 40 × 300/30 = 400 K, so t₂ = 400 − 273 = 127 °C. The final temperature of the gas is 127 °C."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "A sample of gas has a volume of 2.5 L at 300 K. The pressure remains constant and the gas is heated to 450 K. What is the new volume of the gas?",
      "chon": [
       "1.67 L",
       "2.5 L",
       "3.75 L",
       "5.0 L"
      ],
      "dung": 2,
      "dap": "C. V₂ = V₁T₂/T₁ = 2.5 × 450/300 = 3.75 L."
     },
     {
      "loai": "dungSai",
      "de": "A gas initially at 25 °C is heated at constant pressure until its volume is exactly double its original volume.",
      "y": [
       {
        "en": "To double the volume, the thermodynamic temperature must be doubled.",
        "dung": true
       },
       {
        "en": "The gas must be heated to 50 °C.",
        "dung": false
       },
       {
        "en": "The final temperature of the gas is 596 K.",
        "dung": true
       },
       {
        "en": "On a V–T graph, this process is a straight line whose extension passes through the origin.",
        "dung": true
       }
      ],
      "dap": "a True: V/T = constant, so V doubles when T doubles. b False: T₁ = 25 + 273 = 298 K, T₂ = 2 × 298 = 596 K = 323 °C, not 50 °C. c True: 596 K. d True: an isobar on (V, T) axes is a straight line through the origin."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "isobaric process",
        "quá trình đẳng áp"
       ],
       [
        "absolute zero",
        "độ không tuyệt đối"
       ],
       [
        "thermodynamic temperature",
        "nhiệt độ nhiệt động lực học"
       ],
       [
        "equation of state",
        "phương trình trạng thái"
       ]
      ],
      "dap": "1 – quá trình đẳng áp; 2 – độ không tuyệt đối; 3 – nhiệt độ nhiệt động lực học; 4 – phương trình trạng thái."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: For a fixed mass of gas at constant ______, the volume is directly ______ to the thermodynamic temperature. The temperatures must be measured in ______.",
      "dap": "pressure; proportional; kelvins."
     },
     {
      "loai": "tinh",
      "de": "A balloon is filled with 1.20 L of air at a room temperature of 20 °C. It is placed in a freezer at −15 °C. Assuming the pressure of the air inside stays constant, what will be the new volume of the balloon?",
      "dap": "T₁ = 293 K, T₂ = 258 K. V₂ = V₁T₂/T₁ = 1.20 × 258/293 ≈ 1.06 L. The balloon shrinks to about 1.06 L."
     },
     {
      "loai": "tinh",
      "de": "When the temperature of a fixed mass of gas increases from 32 °C to 117 °C at constant pressure, its volume increases by 1.7 L. Determine the initial and final volumes of the gas.",
      "dap": "T₁ = 305 K, T₂ = 390 K. V₂/V₁ = 390/305 and V₂ − V₁ = 1.7 L, so V₁ = 1.7 × 305/85 = 6.1 L and V₂ = 6.1 + 1.7 = 7.8 L."
     },
     {
      "loai": "tinh",
      "de": "The volume of a fixed amount of gas increases by 10% when its temperature is raised to 47 °C at constant pressure. Calculate the initial temperature of the gas in degrees Celsius.",
      "dap": "V₂ = 1.1V₁, T₂ = 47 + 273 = 320 K. T₁ = T₂V₁/V₂ = 320/1.1 ≈ 290.9 K, so t₁ ≈ 290.9 − 273 ≈ 17.9 °C (about 18 °C)."
     },
     {
      "loai": "giaiThich",
      "de": "A student says: “If I heat a gas at constant pressure from 10 °C to 20 °C, its volume doubles.” Is the student right? Explain and calculate the real change.",
      "dap": "No. Charles's law uses the thermodynamic temperature: T₁ = 283 K, T₂ = 293 K, so V₂/V₁ = 293/283 ≈ 1.035. The volume increases by only about 3.5%. The volume doubles only when the temperature in kelvins doubles."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 10, Lesson 12.10, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ số liệu bài mẫu và 5 câu hỏi của tài liệu (đã tính lại đáp số: 127 °C; 3,75 L; 596 K; ≈ 1,06 L; 6,1 L và 7,8 L; ≈ 17,9 °C – đều đúng), chuyển câu 1 thành trắc nghiệm, câu 2 thành đúng/sai; thêm câu nối cột, điền khuyết và câu giải thích."
   },
   "docCongThuc": [
    [
     "V/T = constant",
     "V over T equals a constant",
     "At constant pressure, the volume divided by the thermodynamic temperature stays the same."
    ],
    [
     "V₁/T₁ = V₂/T₂",
     "V one over T one equals V two over T two",
     "Charles's law for two states of the same mass of gas at the same pressure."
    ],
    [
     "T = t + 273",
     "T equals t plus two hundred and seventy-three",
     "The thermodynamic temperature in kelvins equals the Celsius temperature plus 273."
    ],
    [
     "V = V₀(1 + αt)",
     "V equals V nought, open bracket, one plus alpha t, close bracket",
     "Charles's result: the volume increases linearly with the Celsius temperature, with alpha equal to one over 273 per kelvin."
    ],
    [
     "0 K ≈ −273 °C",
     "zero kelvin is approximately minus two hundred and seventy-three degrees Celsius",
     "Absolute zero, the lowest possible temperature."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Phát biểu đúng định luật Charles, viết đúng V/T = hằng số và V₁/T₁ = V₂/T₂.",
      "en": "States Charles's law correctly and writes V/T = constant and V₁/T₁ = V₂/T₂."
     },
     {
      "vi": "Luôn đổi nhiệt độ sang kelvin, tính đúng thể tích hoặc nhiệt độ, có đơn vị.",
      "en": "Always converts temperatures to kelvins and calculates the volume or temperature correctly with units."
     },
     {
      "vi": "Xử lí số liệu thí nghiệm, vẽ và đọc đồ thị đẳng áp, nêu được độ không tuyệt đối và giới hạn áp dụng của định luật.",
      "en": "Processes experimental data, plots and reads isobars, and explains absolute zero and the limits of the law."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: Charles's law, isobaric process, thermodynamic temperature, absolute zero.",
      "en": "Uses the key words correctly: Charles's law, isobaric process, thermodynamic temperature, absolute zero."
     },
     {
      "vi": "Đọc đúng công thức “V one over T one equals V two over T two” và đơn vị kelvin, độ Celsius; báo cáo kết quả theo mẫu câu.",
      "en": "Reads “V one over T one equals V two over T two”, kelvins and degrees Celsius correctly, and reports results using a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Phát biểu định luật Charles bằng một câu tiếng Anh và viết biểu thức của nó.",
      "en": "State Charles's law in one English sentence and write its formula."
     },
     {
      "vi": "Một lượng khí có thể tích 3 L ở 27 °C được đun nóng đẳng áp tới 127 °C. Tính thể tích lúc sau.",
      "en": "A gas has a volume of 3 L at 27 °C and is heated at constant pressure to 127 °C. Calculate its final volume."
     },
     {
      "vi": "Nối và đọc to: isobaric process, absolute zero, ideal gas – quá trình đẳng áp, độ không tuyệt đối, khí lí tưởng.",
      "en": "Match and read aloud: isobaric process, absolute zero, ideal gas – with their Vietnamese meanings."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Quả bóng bay trong nước đá và nước ấm (6 phút)",
     "en": "Activity 1. Warm-up: a balloon in ice water and in warm water (6 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Nắm mục tiêu, năng lực số và AI của bài; nhận ra chất khí nở vì nhiệt nhiều hơn chất rắn, chất lỏng và mọi chất khí nở như nhau; nêu câu hỏi mở đầu.",
     "en": "Know the objectives, digital skills and AI goals; see that gases expand much more than solids and liquids and that all gases expand by the same amount; raise the big question."
    },
    "noiDung": {
     "vi": "Mục tiêu theo Phụ lục I; bảng năng lực số, AI; bảng độ tăng thể tích của 1 000 cm³ các chất khi tăng 50 °C; câu hỏi mở đầu SGK tr.41; ô chữ 7 hàng, từ khoá CHARLES.",
     "en": "Objectives; digital skills and AI table; the volume increase of 1 000 cm³ of substances heated by 50 °C; the big question (p.41); a 7-row crossword with the keyword CHARLES."
    },
    "sanPham": {
     "vi": "Nhận xét: chất khí nở nhiều nhất và các chất khí nở như nhau (≈ 183 cm³); câu trả lời các hàng ô chữ, từ khoá CHARLES; dự đoán ban đầu cho câu hỏi mở đầu.",
     "en": "Gases expand most and all gases by the same amount (≈ 183 cm³); the crossword answers and the keyword CHARLES; a first guess at the big question."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, đọc mục tiêu và năng lực số, AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chiếu bảng độ nở vì nhiệt (slide 5), giao câu hỏi trắc nghiệm và câu hỏi “Why do we not fill a drink bottle to the very top?”; chia lớp 4 đội chơi ô chữ (slide 6, 3 phút): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T shows the thermal expansion table (slide 5) and asks the multiple-choice question and “Why do we not fill a drink bottle to the very top?”; T divides the class into 4 teams for the crossword (slide 6, 3 minutes): an answer in English scores 2 points, in Vietnamese 1 point.",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 10: Charles's law.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 10: Định luật Charles."
       ],
       [
        "Here is the vocabulary list. Read the third column silently for two minutes.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Compare the three columns. Which state expands the most?",
        "So sánh ba cột. Thể nào nở nhiều nhất?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp 1 phút so sánh ba cột của bảng, chọn đáp án; các đội chọn hàng ô chữ, nghe gợi ý tiếng Anh, thảo luận 10–15 giây rồi trả lời.",
      "en": "Ss read the vocabulary list and repeat the words after T; they discuss in pairs for 1 minute to compare the three columns and choose an answer; the teams choose a crossword row, listen to the English clue, discuss for 10–15 seconds and answer.",
      "noi": [
       [
        "Listen and repeat: isobaric process, thermodynamic temperature.",
        "Nghe và nhắc lại: isobaric process, thermodynamic temperature."
       ],
       [
        "Team three, choose a row. You have fifteen seconds.",
        "Đội ba chọn hàng. Các em có mười lăm giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp nêu nhận xét; lớp giơ thẻ đáp án; đội trả lời đúng đánh vần từ bằng tiếng Anh, đội đoán được từ khoá CHARLES được thưởng điểm.",
      "en": "Pair representatives share their ideas; the class holds up answer cards; a team with a correct answer spells the word in English, and the team that guesses the keyword CHARLES gets bonus points.",
      "noi": [
       [
        "Can you spell it in English, please?",
        "Em đánh vần bằng tiếng Anh nhé."
       ],
       [
        "What is the keyword?",
        "Từ khoá là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chất khí nở vì nhiệt nhiều và như nhau với mọi chất khí; nêu câu hỏi mở đầu “giữ p không đổi, V phụ thuộc T thế nào?” để vào mục I.",
      "en": "T concludes: gases expand much more than solids and liquids, and all gases expand by the same amount; T asks the big question “At constant p, how does V depend on T?” → Part I.",
      "noi": [
       [
        "All gases expand by the same amount. If the pressure stays the same, how does the volume depend on temperature?",
        "Mọi chất khí nở như nhau. Nếu áp suất không đổi, thể tích phụ thuộc nhiệt độ thế nào?"
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thí nghiệm minh hoạ sự phụ thuộc của thể tích vào nhiệt độ (34 phút)",
     "en": "Activity 2.1. Experiment: how volume depends on temperature (34 min)"
    },
    "slide": [
     7,
     11
    ],
    "tiet": 1,
    "phut": 34,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Thiết kế phương án, lựa chọn dụng cụ, thực hiện thí nghiệm khảo sát V theo T khi p không đổi; xử lí số liệu, rút ra V/T gần không đổi; trung thực khi ghi số liệu. Vận dụng định luật Charles giải bài tập cơ bản theo các bước: xác định quá trình – trạng thái 1, 2 – áp dụng định luật.",
     "en": "Plan, choose apparatus and do the experiment on V and T at constant p; process the data and find V/T nearly constant; record data honestly. Use Charles's law in a basic problem: identify the process, list states 1 and 2, apply the law."
    },
    "noiDung": {
     "vi": "Dụng cụ và 5 bước tiến hành (hình bố trí thí nghiệm); Bảng kết quả mẫu (V/T ≈ 0,10 mL/K), 2 câu thảo luận, sai số; phiếu học tập nhóm; mô phỏng PhET Gases Intro (giữ áp suất) và video xi lanh trong nước nóng/lạnh. Bài tập ví dụ 32 °C → 117 °C, thể tích tăng 1,7 lít; câu hỏi nhanh 20 °C → 98 °C, tăng 1,2 lít.",
     "en": "Apparatus and the 5 steps (set-up figure); the sample results (V/T ≈ 0.10 mL/K), 2 discussion questions, errors; the group worksheet; the PhET Gases Intro simulation (constant pressure) and the syringe video. The worked example 32 °C → 117 °C, volume up by 1.7 L; the quick question 20 °C → 98 °C, up by 1.2 L."
    },
    "sanPham": {
     "vi": "Phiếu học tập có số liệu của nhóm, cột T và V/T; đồ thị V – T trên giấy hoặc bảng tính; trả lời 2 câu thảo luận; dự đoán 300 K → 450 K thì V tăng 1,5 lần được mô phỏng xác nhận. Lời giải V₁ = 6,1 L, V₂ = 7,8 L; đáp án câu hỏi nhanh 5,7 lít.",
     "en": "Each group's worksheet with T and V/T; a V – T graph on paper or in the spreadsheet; answers to the 2 discussion questions; the 1.5-times prediction checked by the simulation. Answers V₁ = 6.1 L, V₂ = 7.8 L; the quick question 5.7 L."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu dụng cụ và các bước (slide 7, 8 phút), hỏi “Why do we oil the piston?”; phân tích Bảng kết quả mẫu (slide 8, 7 phút); giao các nhóm làm thí nghiệm và điền phiếu (slide 9, 10 phút), phân vai: bấm giờ, đọc xi lanh, ghi số liệu; slide 10 (phần thêm, 5 phút): yêu cầu dự đoán trước khi chạy mô phỏng và xem video. GV chiếu đề (slide 11, 6 phút), hướng dẫn các bước: “First change both temperatures to kelvin.”; giao câu hỏi nhanh tự giải.",
      "en": "T introduces the apparatus and the steps (slide 7, 8 minutes) and asks “Why do we oil the piston?”; T analyses the sample results (slide 8, 7 minutes); the groups do the experiment and fill in the worksheet (slide 9, 10 minutes) with roles: timekeeper, syringe reader, recorder; slide 10 (extra, 5 minutes): Ss predict before T runs the simulation and the video. T shows the problem (slide 11, 6 minutes) and guides the steps: “First change both temperatures to kelvin.”; Ss solve the quick question on their own.",
      "noi": [
       [
        "Why do we oil the piston?",
        "Vì sao phải tra dầu vào pit-tông?"
       ],
       [
        "In each group, choose a timekeeper, a reader and a recorder.",
        "Mỗi nhóm chọn một bạn bấm giờ, một bạn đọc số, một bạn ghi chép."
       ],
       [
        "First change both temperatures to kelvins.",
        "Trước hết đổi cả hai nhiệt độ sang kelvin."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các nhóm tra dầu, đặt pit-tông 30 mL, nhúng lần lượt vào cốc nước đá, nước ấm, nước nóng, đợi 3 phút mỗi lần, ghi t và V; tính T, V/T bằng máy tính cầm tay hoặc công thức bảng tính; quan sát mô phỏng (giữ Pressure ↕V, đun nóng) và video. Nhóm thiếu dụng cụ dùng mô phỏng. Học sinh giải cá nhân vào vở, kiểm tra lại bằng tỉ số V/T (0,02 L/K).",
      "en": "The groups oil the piston, set it at 30 mL and put the syringe into ice water, warm water and hot water in turn, waiting 3 minutes each time, and record t and V; they calculate T and V/T with a calculator or a spreadsheet formula; they watch the simulation (Hold Constant: Pressure ↕V, heating) and the video. Groups without a kit use the simulation. Ss solve the problem individually in their notebooks and check it with the ratio V/T (0.02 L/K).",
      "noi": [
       [
        "Wait three minutes before you read the volume.",
        "Đợi ba phút rồi mới đọc thể tích."
       ],
       [
        "Be careful with the hot water.",
        "Cẩn thận với nước nóng."
       ],
       [
        "Check your answer: is V over T the same for both states?",
        "Kiểm tra: V/T của hai trạng thái có bằng nhau không?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 2 nhóm đọc tỉ số V/T và nhận xét; cả lớp so sánh với Bảng kết quả mẫu và với kết quả mô phỏng; trả lời 2 câu thảo luận. Một học sinh lên bảng trình bày; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Representatives of 2 groups read out their V/T ratios and comment; the class compares them with the sample results and the simulation and answers the 2 discussion questions. One S presents the solution on the board; the class chooses the answer to the quick question.",
      "noi": [
       [
        "What is your value of V over T? Is it nearly constant?",
        "Tỉ số V/T của nhóm em là bao nhiêu? Có gần như không đổi không?"
       ],
       [
        "Show the formula, the substitution, the answer and the unit.",
        "Viết công thức, thay số, đáp số và đơn vị."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: V/T gần như không đổi → kết quả phù hợp định luật Charles; coi là đẳng áp vì pit-tông chuyển động tự do; nêu nguyên nhân sai số (ĐCNN 1 mL, ma sát, chưa cân bằng nhiệt); nhắc an toàn với nước nóng và dọn dụng cụ. GV chốt các bước giải và lỗi thường gặp: quên đổi sang K. Hết tiết 2; giao ôn định luật và hoàn thiện số liệu nhóm.",
      "en": "T concludes: V/T is nearly constant, so the results agree with Charles's law; the process is isobaric because the piston moves freely; T names the sources of error (1 mL divisions, friction, no thermal equilibrium yet), reminds Ss about safety with hot water and asks them to tidy up. T sums up the steps and the common mistake of not converting to kelvins. End of period 2; Ss review the law and complete their group data at home.",
      "noi": [
       [
        "V over T is nearly constant, so our results agree with Charles's law.",
        "V/T gần như không đổi, nên kết quả phù hợp định luật Charles."
       ],
       [
        "Please tidy up the apparatus.",
        "Các em dọn dụng cụ nhé."
       ],
       [
        "Remember: never use degrees Celsius in Charles's law.",
        "Nhớ: không bao giờ dùng độ C trong định luật Charles."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Phát biểu định luật Charles, vẽ đường đẳng áp (14 phút)",
     "en": "Activity 2.2. Charles's law and isobars (14 min)"
    },
    "slide": [
     12,
     17
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, modelling (graphs), cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Định nghĩa quá trình đẳng áp; giải thích cách vẽ đồ thị V = V₀(1 + αt) (Hoạt động 1 tr.41); chứng tỏ V tỉ lệ thuận với T (Hoạt động 2 tr.41); phát biểu và viết biểu thức định luật Charles. Nêu được dạng đường đẳng áp trong hệ (V, T); so sánh áp suất của hai đường đẳng áp (Câu hỏi 1 tr.42); nêu ý nghĩa độ không tuyệt đối. Nêu được giới hạn áp dụng của hai định luật và khái niệm khí lí tưởng.",
     "en": "Define an isobaric process; explain how to draw V = V₀(1 + αt) (Activity 1, p.41); show that V is proportional to T (Activity 2, p.41); state and write Charles's law. Describe an isobar on (V, T) axes; compare the pressures of two isobars (Question 1, p.42); explain absolute zero. State the limits of the two laws and define an ideal gas."
    },
    "noiDung": {
     "vi": "Định nghĩa đẳng áp và ví dụ xi lanh có pit-tông tự do (hình mới); nhận xét của Charles α = 1/273 K⁻¹; đồ thị V – t cắt trục t tại −273 °C; đổi T = t + 273 → V/T = hằng số; định luật Charles V₁/T₁ = V₂/T₂; giải thích bằng mô hình động học phân tử. Hình hai đường đẳng áp p₁, p₂; kẻ đường đẳng nhiệt cắt hai đường, áp dụng định luật Boyle; 0 K ≈ −273 °C. Điều kiện thí nghiệm (p không quá 10⁶ Pa, T không dưới 200 K); khí thực và khí lí tưởng.",
     "en": "The definition and the free-piston example (new figure); Charles's result α = 1/273 K⁻¹; the V – t graph meets the t axis at −273 °C; T = t + 273 gives V/T = constant; Charles's law V₁/T₁ = V₂/T₂; a kinetic-model explanation. The figure of two isobars p₁, p₂; draw an isotherm across them and use Boyle's law; 0 K ≈ −273 °C. The experimental conditions (p up to 10⁶ Pa, T not below 200 K); real gases and the ideal gas."
    },
    "sanPham": {
     "vi": "Định nghĩa trong vở; đồ thị V – t vẽ qua hai điểm (0; V₀) và (−273 °C; 0); các bước biến đổi ra V = (V₀/273)·T; phát biểu định luật; đáp án các câu hỏi nhanh (pressure; 283 cm³; tỉ lệ với thể tích; V/T = hằng số). Lập luận V₁ > V₂ → p₁ < p₂ (đường ở trên có áp suất nhỏ hơn); đáp án câu hỏi nhanh: đường thoải nhất có áp suất lớn nhất. Câu trả lời: không dùng định luật Charles dự đoán thể tích không khí ở −250 °C.",
     "en": "The definition in notebooks; the V – t line through (0; V₀) and (−273 °C; 0); the steps to V = (V₀/273)·T; the law; answers to the quick questions (pressure; 283 cm³; proportional to the volume; V/T = constant). The reasoning V₁ > V₂ → p₁ < p₂ (the higher line has the lower pressure); the quick question: the least steep line has the highest pressure. The answer: Charles's law cannot predict the volume of air at −250 °C."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu học sinh tự định nghĩa quá trình đẳng áp từ định nghĩa đẳng nhiệt (slide 12, 5 phút); giao thảo luận cặp Hoạt động 1 tr.41 – vẽ đồ thị V = V₀(1 + αt) (slide 13, 9 phút) và Hoạt động 2 – đổi sang kelvin (slide 14, 8 phút); câu lệnh “Find the two points and draw the line in your notebook.” GV chiếu hình hai đường đẳng áp (slide 16, 8 phút), giao câu lệnh “Draw a vertical line on the graph and compare V₁ and V₂.” GV giao học sinh đọc mục IV SGK (slide 17, 3 phút) và trả lời câu hỏi về −250 °C.",
      "en": "T asks Ss to define an isobaric process by analogy with the isothermal process (slide 12, 5 minutes); then Ss work in pairs on Activity 1, p.41 – drawing the graph of V = V₀(1 + αt) (slide 13, 9 minutes) – and Activity 2 – changing to kelvins (slide 14, 8 minutes); instruction: “Find the two points and draw the line in your notebook.” T shows the figure with two isobars (slide 16, 8 minutes) and gives the instruction “Draw a vertical line on the graph and compare V₁ and V₂.” T asks Ss to read Section IV in the textbook (slide 17, 3 minutes) and answer the question about −250 °C.",
      "noi": [
       [
        "An isothermal process happens at constant temperature. What do you think an isobaric process is?",
        "Quá trình đẳng nhiệt xảy ra ở nhiệt độ không đổi. Theo em quá trình đẳng áp là gì?"
       ],
       [
        "Work in pairs. Find the two points and draw the line in your notebook.",
        "Làm việc theo cặp. Tìm hai điểm và vẽ đường thẳng vào vở."
       ],
       [
        "Draw a vertical line on the graph and compare V one and V two.",
        "Kẻ một đường thẳng đứng trên đồ thị và so sánh V₁ với V₂."
       ],
       [
        "Read Section IV and underline the conditions.",
        "Đọc mục IV và gạch chân các điều kiện."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm việc cặp: tìm hai điểm của đồ thị, vẽ vào vở; biến đổi V = V₀(1 + t/273) thành V = (V₀/273)·T; tính câu hỏi nhanh 273 cm³ → 283 cm³. GV đi quanh lớp gợi ý bằng câu tiếng Anh ngắn. Học sinh làm cá nhân 2 phút rồi thảo luận cặp, dùng định luật Boyle để so sánh p₁, p₂. Học sinh đọc cá nhân, gạch chân các điều kiện.",
      "en": "Ss work in pairs: they find two points on the graph and draw it in their notebooks; they rearrange V = V₀(1 + t/273) into V = (V₀/273)·T; they solve the quick question 273 cm³ → 283 cm³. T walks around and gives hints in short English sentences. Ss work individually for 2 minutes, then discuss in pairs and use Boyle's law to compare p₁ and p₂. Ss read individually and underline the conditions.",
      "noi": [
       [
        "Where does the line cut the t axis?",
        "Đường thẳng cắt trục t ở đâu?"
       ],
       [
        "Replace t + 273 with T. What do you get?",
        "Thay t + 273 bằng T. Em được gì?"
       ],
       [
        "At the same temperature, which gas has the larger volume?",
        "Ở cùng nhiệt độ, khí nào có thể tích lớn hơn?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày các bước (“Show the steps on the board.”); lớp chọn đáp án các câu hỏi nhanh; học sinh khác nhận xét. Học sinh trả lời bằng tiếng Anh ngắn (“p one is lower”); lớp chọn đáp án câu hỏi nhanh. Một học sinh trả lời bằng tiếng Anh ngắn.",
      "en": "One S presents the steps on the board (“Show the steps on the board.”); the class chooses the answers to the quick questions; other Ss comment. Ss answer in short English sentences (“p one is lower”); the class chooses the answer to the quick question. One S answers in a short English sentence.",
      "noi": [
       [
        "Come to the board and show the steps, please.",
        "Em lên bảng trình bày các bước nhé."
       ],
       [
        "Do you agree with her answer? Why?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ],
       [
        "Which pressure is lower, p one or p two? How do you know?",
        "Áp suất nào nhỏ hơn, p₁ hay p₂? Vì sao em biết?"
       ],
       [
        "Can we use Charles's law for air at minus two hundred and fifty degrees Celsius? Why not?",
        "Có dùng định luật Charles cho không khí ở −250 °C được không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật Charles (slide 15): V/T = hằng số, V₁/T₁ = V₂/T₂, T phải tính bằng K; đường V – t không qua gốc, đường V – T kéo dài qua gốc. Cả lớp đọc to định luật bằng tiếng Anh. Hết tiết 1. GV chốt: đường đẳng áp là đường thẳng kéo dài qua gốc; ở cùng T, đường càng thấp áp suất càng lớn; độ không tuyệt đối 0 K ≈ −273 °C, khí thực hoá lỏng trước khi tới đó. GV chốt khái niệm khí lí tưởng và giới hạn của định luật; dẫn sang hoạt động AI dự báo ở nhiệt độ cực hạn.",
      "en": "T finalises Charles's law (slide 15): V/T = constant, V₁/T₁ = V₂/T₂, with T in kelvins; the V–t line does not pass through the origin, but the extended V–T line does. The whole class reads the law aloud in English. End of period 1. T concludes: an isobar is a straight line whose extension passes through the origin; at the same T, the lower the line, the higher the pressure; absolute zero is 0 K ≈ −273 °C, and real gases liquefy before reaching it. T finalises the idea of an ideal gas and the limits of the laws, and leads into the AI activity on predictions at extreme temperatures.",
      "noi": [
       [
        "Let's read the law together: at constant pressure, the volume of a gas is directly proportional to its thermodynamic temperature.",
        "Cùng đọc định luật: khi áp suất không đổi, thể tích khí tỉ lệ thuận với nhiệt độ nhiệt động lực học."
       ],
       [
        "Absolute zero is the lowest possible temperature: zero kelvin, about minus two hundred and seventy-three degrees Celsius.",
        "Độ không tuyệt đối là nhiệt độ thấp nhất có thể: 0 K, khoảng −273 °C."
       ],
       [
        "An ideal gas obeys Boyle's law and Charles's law exactly. Real gases only obey them approximately.",
        "Khí lí tưởng tuân theo đúng định luật Boyle và Charles. Khí thực chỉ tuân theo gần đúng."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (25 phút)",
     "en": "Activity 3. Practice (25 min)"
    },
    "slide": [
     18,
     22
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tổ chức số liệu vào bảng tính có cấu trúc, nêu lợi ích của cảm biến, lập báo cáo số có đồ thị đẳng áp (1.3.NC1b, 5.2.NC1b, 3.1.NC1a); dùng mô hình dự báo, đánh giá dự báo so với kết quả quan sát; phân tích lợi ích, rủi ro của AI điều khiển nhiệt độ (NLc, NLa). Củng cố định luật Charles, đồ thị đẳng áp và kĩ năng giải bài tập; luyện từ vựng tiếng Anh.",
     "en": "Organise data in a structured spreadsheet, explain the benefits of sensors, make a digital report with an isobar graph; use a predictive model and judge it against observations; analyse the benefits and risks of AI temperature control (NLc, NLa). Practise Charles's law, isobars and problem solving; practise the English words."
    },
    "noiDung": {
     "vi": "Bảng tính chung có công thức T = t + 273, V/T; bộ ghi dữ liệu có cảm biến; cấu trúc báo cáo số; hai mô hình dự báo từ cùng 4 điểm: chỉ khớp số liệu (V = 0 ở ≈ −193 °C) và theo định luật (V = 0 ở −273 °C); AI điều khiển nhiệt độ trong nhà máy, kho khí. 3 câu trắc nghiệm; 6 hộp quà (đổi K, 6 L → 8 L, bình cầu – giọt thuỷ ngân 100 cm…); 6 câu đúng/sai.",
     "en": "A shared spreadsheet with formulas T = t + 273 and V/T; a data logger with sensors; the report outline; two predictive models from the same 4 points: a data-only fit (V = 0 at ≈ −193 °C) and the law (V = 0 at −273 °C); AI temperature control in factories and gas stores. 3 multiple-choice questions; 6 mystery boxes (to kelvin, 6 L → 8 L, the flask and mercury drop 100 cm…); 6 true/false statements."
    },
    "sanPham": {
     "vi": "Bảng tính của lớp và đồ thị V – T; nhận xét: R² cao chưa chắc dự báo đúng ngoài vùng đo; ý kiến về sự cần thiết của con người giám sát hệ thống AI. Đáp án trắc nghiệm B, B, A (5,1 lít); câu trả lời các hộp quà; đáp án đúng/sai Đ, Đ, S, S, Đ, S; điểm các đội.",
     "en": "The class spreadsheet and V – T graph; the idea that a high R² does not guarantee good predictions outside the data; opinions on why people must supervise AI systems. Multiple-choice answers B, B, A (5.1 L); the mystery-box answers; true/false T, T, F, F, T, F; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn nhập số liệu các nhóm vào bảng tính chung, dùng công thức =B2+273 (slide 18, 6 phút); chiếu đồ thị hai mô hình (slide 19, 8 phút), giao câu hỏi “Why does the data-only model give −193 °C?”. Lớp không có máy tính: dùng giấy kẻ ô li và số liệu mẫu. GV tổ chức trắc nghiệm giơ thẻ (slide 20, 4 phút), trò chơi hộp quà theo 4 đội (slide 21, 5 phút), trò chơi đúng/sai (slide 22, 4 phút, mỗi câu 20 giây).",
      "en": "T shows how to enter the groups' data in the shared spreadsheet with the formula =B2+273 (slide 18, 6 minutes); T shows the graphs of the two models (slide 19, 8 minutes) and asks “Why does the data-only model give −193 °C?”. Classes without computers use graph paper and the sample data. T runs the multiple-choice questions with answer cards (slide 20, 4 minutes), the mystery-box game for 4 teams (slide 21, 5 minutes) and the true-or-false game (slide 22, 4 minutes, 20 seconds per statement).",
      "noi": [
       [
        "Type your data into the shared spreadsheet. Use the formula equals B2 plus 273.",
        "Nhập số liệu vào bảng tính chung. Dùng công thức =B2+273."
       ],
       [
        "Why does the data-only model give minus one hundred and ninety-three degrees?",
        "Vì sao mô hình chỉ khớp số liệu cho −193 độ?"
       ],
       [
        "Hold up your card: A, B, C or D.",
        "Giơ thẻ: A, B, C hoặc D."
       ],
       [
        "True or false? You have twenty seconds.",
        "Đúng hay sai? Các em có hai mươi giây."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm nhập số liệu, vẽ biểu đồ, thêm đường xu hướng tuyến tính và đọc giao điểm với V = 0; thảo luận lợi ích, rủi ro của AI điều khiển nhiệt độ tự động. Học sinh giải nhanh vào nháp; các đội chọn hộp, bàn 10 giây rồi trả lời; nghe câu đúng/sai tiếng Anh và quyết định.",
      "en": "The groups enter the data, plot a chart, add a linear trendline and read where it meets V = 0; they discuss the benefits and risks of AI that controls temperature automatically. Ss solve quickly on scrap paper; the teams choose a box, discuss for 10 seconds and answer; Ss listen to the English true-or-false statements and decide.",
      "noi": [
       [
        "Add a trendline and read the temperature where V equals zero.",
        "Thêm đường xu hướng và đọc nhiệt độ ứng với V = 0."
       ],
       [
        "Discuss with your team for ten seconds.",
        "Thảo luận với đội mười giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo nhiệt độ ứng với V = 0 tìm được và so sánh với −273 °C; một nhóm nêu rủi ro khi cảm biến hỏng. Lớp giơ thẻ; đại diện đội trả lời, đội nói tiếng Anh được thưởng điểm; học sinh giải thích câu sai.",
      "en": "The groups report the temperature where V = 0 and compare it with −273 °C; one group explains the risk when a sensor fails. The class holds up cards; team representatives answer, and teams answering in English get bonus points; Ss explain why the false statements are false.",
      "noi": [
       [
        "What happens if the temperature sensor fails?",
        "Điều gì xảy ra nếu cảm biến nhiệt độ bị hỏng?"
       ],
       [
        "Why is this statement false? Correct it, please.",
        "Vì sao câu này sai? Em sửa lại nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mô hình dự báo cần kết hợp số liệu với định luật vật lí và giới hạn áp dụng; hệ thống AI cần con người giám sát, có báo động và dừng khẩn cấp. GV sửa lỗi thường gặp: dùng °C trong V₁/T₁ = V₂/T₂, nhầm tỉ lệ thuận với tỉ lệ nghịch; tổng kết điểm.",
      "en": "T concludes: a predictive model should combine data with physical laws and their limits; AI systems need human supervision, alarms and an emergency stop. T corrects common mistakes: using °C in V₁/T₁ = V₂/T₂ and confusing directly proportional with inversely proportional; T announces the team scores.",
      "noi": [
       [
        "A good fit to the data does not guarantee a good prediction outside the data.",
        "Khớp tốt số liệu chưa chắc dự báo đúng ngoài vùng số liệu."
       ],
       [
        "Volume is directly proportional to temperature, not inversely proportional.",
        "Thể tích tỉ lệ thuận với nhiệt độ, không phải tỉ lệ nghịch."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (6 phút)",
     "en": "Activity 4. Application (6 min)"
    },
    "slide": [
     23,
     27
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng định luật Charles giải bài tập và giải thích hiện tượng thực tế liên quan đến quá trình đẳng áp (Câu hỏi 2 tr.42). Hệ thống kiến thức, từ vựng; trả lời câu hỏi mở đầu; giao nhiệm vụ báo cáo số và nhiệm vụ AI.",
     "en": "Use Charles's law to solve problems and explain real isobaric phenomena (Question 2, p.42). Sum up knowledge and vocabulary; answer the big question; give the digital report and AI homework."
    },
    "noiDung": {
     "vi": "Bài 1: thể tích tăng 10% khi tăng tới 47 °C; Bài 2: 12 g khí, 4 lít, 7 °C, sau đun nóng ρ = 1,2 g/lít; khinh khí cầu, bóng bàn móp, bóng bay ngoài nắng. Trò chơi ghép thẻ Anh – Việt 10 cặp; phần Em đã học; nhiệm vụ về nhà; chuẩn bị Bài 11.",
     "en": "Problem 1: volume up 10% when heated to 47 °C; Problem 2: 12 g of gas, 4 L, 7 °C, density 1.2 g/L after heating; hot-air balloons, dented table-tennis balls, balloons in the sun. Match 10 English–Vietnamese cards; What we have learnt; homework; prepare Lesson 11."
    },
    "sanPham": {
     "vi": "Lời giải T₁ ≈ 291 K ≈ 18 °C; T₂ = 700 K (427 °C); giải thích khinh khí cầu bay lên, bóng bàn phồng lại. Kết quả ghép thẻ; học sinh ghi nhiệm vụ về nhà (báo cáo thực hành số, nhiệm vụ AI).",
     "en": "Answers T₁ ≈ 291 K ≈ 18 °C; T₂ = 700 K (427 °C); explanations of the hot-air balloon and the table-tennis ball. Matching results; homework written down (digital practical report, AI task)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao bài 1 cá nhân, bài 2 theo cặp (slide 23, 6 phút): “Solve problem one on your own, then problem two in pairs.”; nêu câu hỏi về khinh khí cầu. GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 24, 3 phút), chiếu phần tổng kết (slide 25, 2 phút) và nhiệm vụ về nhà (slide 26, 1 phút); giao phiếu ra lớp.",
      "en": "T asks Ss to solve problem 1 individually and problem 2 in pairs (slide 23, 6 minutes): “Solve problem one on your own, then problem two in pairs.”; T asks the question about the hot-air balloon. T runs the card-matching game as a quick vocabulary check (slide 24, 3 minutes), shows the summary (slide 25, 2 minutes) and the homework (slide 26, 1 minute), and gives out the exit ticket.",
      "noi": [
       [
        "Solve problem one on your own, then problem two in pairs.",
        "Tự giải bài 1, sau đó giải bài 2 theo cặp."
       ],
       [
        "Why does a hot-air balloon rise?",
        "Vì sao khinh khí cầu bay lên?"
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải vào vở; thảo luận cặp giải thích hiện tượng. Học sinh xung phong lên bảng ghép thẻ, đọc to thuật ngữ tiếng Anh; ghi nhiệm vụ; viết phiếu ra lớp.",
      "en": "Ss solve the problems in their notebooks and discuss in pairs to explain the phenomena. Volunteers come to the board to match the cards and read the English terms aloud; Ss write down the homework and complete the exit ticket.",
      "noi": [
       [
        "Who wants to come to the board? Read the word aloud, please.",
        "Em nào xung phong lên bảng? Đọc to từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh lên bảng trình bày; một số học sinh giải thích hiện tượng bằng câu tiếng Anh ngắn. Học sinh trả lời câu hỏi “Gas heated from 300 K to 600 K at constant pressure: what happens to V?” (tăng gấp đôi); nộp phiếu ra lớp.",
      "en": "Two Ss present their solutions on the board; some Ss explain the phenomena in short English sentences. Ss answer the question “Gas heated from 300 K to 600 K at constant pressure: what happens to V?” (it doubles) and hand in the exit ticket.",
      "noi": [
       [
        "When the air is heated, it expands, so its density decreases.",
        "Khi không khí được đun nóng, nó nở ra, nên khối lượng riêng giảm."
       ],
       [
        "A gas is heated from 300 kelvins to 600 kelvins at constant pressure. What happens to its volume?",
        "Khí được đun nóng đẳng áp từ 300 K lên 600 K. Thể tích thay đổi thế nào?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: bài 2 phải tìm V₂ = m/ρ trước; luôn đổi sang K. Bài nào chưa xong giao về nhà. GV tổng kết bài, nhắc nộp báo cáo thực hành số trước buổi sau; chào lớp (slide 27).",
      "en": "T concludes: in problem 2, find V₂ = m/ρ first; always convert to kelvins. Unfinished problems are for homework. T sums up the lesson, reminds Ss to submit the digital practical report before the next lesson and says goodbye (slide 27).",
      "noi": [
       [
        "In problem two, find the final volume first: V two equals m over rho.",
        "Ở bài 2, tìm thể tích lúc sau trước: V₂ = m/ρ."
       ],
       [
        "To sum up, at constant pressure V over T is constant, and T must be in kelvins.",
        "Tóm lại, khi áp suất không đổi V/T không đổi, và T phải tính bằng kelvin."
       ],
       [
        "Submit your report before the next lesson. See you next time.",
        "Nộp báo cáo trước buổi sau. Hẹn gặp lại."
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
    "vi": "Bài 10. Định luật Charles",
    "en": "Lesson 10. Charles's law"
   },
   "khoi": [
    {
     "p": {
      "vi": "Vật lí 12",
      "en": "Physics 12"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 2 tiết · Tuần 12–13 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 12–13 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 10: Charles's law.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 10: Định luật Charles."
    ],
    [
     "Last lesson we kept the temperature constant. Today we keep the pressure constant.",
     "Bài trước ta giữ nhiệt độ không đổi. Hôm nay ta giữ áp suất không đổi."
    ],
    [
     "How does the volume of a gas change when it gets hotter?",
     "Thể tích chất khí thay đổi thế nào khi nóng lên?"
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 41, please.",
     "Các em mở sách trang 41."
    ],
    [
     "Sit in your practical groups.",
     "Các em ngồi theo nhóm thực hành."
    ]
   ],
   "tu": [
    [
     "Charles's law",
     "/ˈtʃɑːlzɪz lɔː/",
     "định luật Charles"
    ],
    [
     "isobaric",
     "/ˌaɪsəʊˈbærɪk/",
     "đẳng áp"
    ],
    [
     "absolute temperature",
     "/ˈæbsəluːt ˈtemprətʃə(r)/",
     "nhiệt độ tuyệt đối"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi. — Bài 3 tiết (Phụ lục III: tuần 12–13, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I.1 Quá trình đẳng áp, I.2 Nghiên cứu của Charles, I.3 Định luật Charles (slide 4–15). Tiết 2: đường đẳng áp và độ không tuyệt đối, II. Thí nghiệm minh hoạ, góc thí nghiệm mô phỏng – video, III. Bài tập ví dụ (slide 16–11). Tiết 3: IV. Định luật gần đúng, năng lực số/AI, luyện tập, vận dụng, củng cố (slide 17–26). Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK có trả lời, trò chơi “Về đích”, bài vận dụng) và PPTVL 12 (lời giải cách vẽ đồ thị, bảng kết quả thí nghiệm, trắc nghiệm)."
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
       "vi": "**Kiến thức:** Thực hiện được thí nghiệm minh hoạ và nêu được định luật Charles: khi giữ không đổi áp suất của một khối lượng khí xác định thì thể tích của khí tỉ lệ với nhiệt độ tuyệt đối của nó.",
       "en": "**Knowledge:** Do a demonstration experiment and state Charles's law: for a fixed mass of gas at constant pressure, the volume is proportional to its absolute temperature."
      },
      {
       "vi": "**Kiến thức:** Vận dụng định luật Charles để giải bài tập cơ bản và giải thích hiện tượng thực tế liên quan đến quá trình đẳng áp.",
       "en": "**Knowledge:** Use Charles's law to solve basic problems and explain real phenomena of isobaric processes."
      },
      {
       "vi": "**Năng lực:** Thiết kế phương án, lựa chọn dụng cụ, thực hiện thí nghiệm khảo sát mối quan hệ giữa V và T khi p không đổi.",
       "en": "**Skills:** Plan, choose apparatus and do an experiment on how V and T are related at constant p."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động nghiên cứu tài liệu; trung thực, có trách nhiệm khi ghi chép số liệu, thảo luận nhóm.",
       "en": "**Attitudes:** Study hard and read actively; be honest and responsible when recording data and working in groups."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Định luật Charles · II. Thí nghiệm minh hoạ định luật Charles · III. Bài tập · IV. Các định luật Boyle và Charles là các định luật gần đúng",
      "en": "Outline: I. Charles's law · II. A demonstration experiment · III. Problems · IV. Boyle's and Charles's laws are approximate laws"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "We will heat and cool air in a syringe and measure its volume.",
     "Ta sẽ làm nóng và làm lạnh không khí trong xi lanh và đo thể tích."
    ],
    [
     "We will find that the volume is proportional to the absolute temperature.",
     "Ta sẽ thấy thể tích tỉ lệ thuận với nhiệt độ tuyệt đối."
    ]
   ],
   "hoiGV": [
    [
     "What is the absolute temperature of 0 °C?",
     "0 °C ứng với nhiệt độ tuyệt đối bao nhiêu?",
     "About 273 K (khoảng 273 K)."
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
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "demonstration",
     "/ˌdemənˈstreɪʃn/",
     "minh hoạ"
    ],
    [
     "approximate",
     "/əˈprɒksɪmət/",
     "gần đúng"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ. Bốn mục nội dung theo cả hai bộ PowerPoint."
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Tạo, chỉnh sửa báo cáo thực hành số, có đồ thị đẳng áp vẽ từ số liệu thực nghiệm.",
         "en": "Make and edit a digital practical report with an isobaric graph drawn from your data."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng cảm biến nhiệt độ/thể tích nối máy tính như giải pháp công nghệ nâng cao độ chính xác khi kiểm chứng định luật.",
         "en": "Use temperature/volume sensors connected to a computer as a technology solution for more accurate testing of the law."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Sắp xếp dữ liệu thực nghiệm vào bảng có cấu trúc để phân tích quan hệ tỉ lệ thuận giữa V và T.",
         "en": "Put the experimental data in a structured table to analyse the direct proportion between V and T."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Dùng công cụ AI/mô phỏng dự báo V theo T; đánh giá mô hình dự báo so với kết quả quan sát.",
         "en": "Use AI tools or simulations to predict V from T; judge the predictions against what we observe."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Phân tích ảnh hưởng của hệ thống AI điều khiển nhiệt độ tự động trong nhà máy, công trình đến an toàn của con người.",
         "en": "Analyse how AI systems that control temperature automatically in factories and buildings affect people's safety."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: vận dụng mô hình AI dự báo để xác định trạng thái khí ở những nhiệt độ cực hạn mà thực nghiệm khó thực hiện.",
      "en": "AI goal: use predictive AI models to find the state of a gas at extreme temperatures that are hard to reach in experiments."
     }
    }
   ],
   "giang": [
    [
     "We can only heat our syringe from about zero to sixty degrees Celsius.",
     "Ta chỉ đun xi lanh được từ khoảng 0 đến 60 °C."
    ],
    [
     "Can a model predict the volume at minus one hundred degrees? We will test this.",
     "Một mô hình có dự báo được thể tích ở −100 °C không? Ta sẽ kiểm tra."
    ]
   ],
   "hoiGV": [
    [
     "Why are very low temperatures hard to reach in class?",
     "Vì sao trên lớp khó tạo nhiệt độ rất thấp?",
     "We need special cooling equipment, e.g. liquid nitrogen (cần thiết bị làm lạnh đặc biệt)."
    ]
   ],
   "tu": [
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ],
    [
     "extreme",
     "/ɪkˈstriːm/",
     "cực hạn"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 (NLc, NLa) trong Phụ lục I/III. Hoạt động cụ thể: slide 18 (3.1, 5.2, 1.3) và slide 19 (NLc, NLa); mô phỏng PhET ở slide 10 cũng phục vụ NLc."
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
        "Charles's law",
        "định luật Charles",
        "Charles's law explains how the volume of a gas changes with its temperature."
       ],
       [
        "isobaric process",
        "quá trình đẳng áp",
        "An isobaric process is a change of state in which the pressure remains constant."
       ],
       [
        "thermodynamic temperature",
        "nhiệt độ nhiệt động lực học",
        "Charles's law must be used with the thermodynamic temperature scale."
       ],
       [
        "absolute zero",
        "độ không tuyệt đối",
        "Absolute zero is the lowest possible temperature on the thermodynamic temperature scale."
       ],
       [
        "ideal gas",
        "khí lí tưởng",
        "An ideal gas obeys the equation of state exactly under all conditions."
       ],
       [
        "constant pressure",
        "áp suất không đổi",
        "The gas is heated at constant pressure to observe its expansion."
       ],
       [
        "kelvin",
        "kelvin (K)",
        "You must convert temperatures between kelvins and degrees Celsius."
       ],
       [
        "Celsius",
        "độ Celsius",
        "The initial temperature of the gas was recorded in degrees Celsius."
       ],
       [
        "equation of state",
        "phương trình trạng thái",
        "Charles's law is a special case of the ideal gas equation of state."
       ],
       [
        "graph",
        "đồ thị",
        "Plot a graph showing how the volume depends on the temperature."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Khi áp suất không đổi, thể tích khí tỉ lệ thuận với nhiệt độ nhiệt động lực học.”",
       "en": "Useful language: “At constant pressure, the volume of a gas is directly proportional to its thermodynamic temperature.”"
      },
      {
       "vi": "Mẫu câu: “Trước hết, ta đổi nhiệt độ từ độ Celsius sang kelvin: 27 cộng 273 bằng 300 kelvin.”",
       "en": "Useful language: “First, we convert the temperature from degrees Celsius to kelvins: 27 plus 273 equals 300 kelvins.”"
      },
      {
       "vi": "Mẫu câu: “V₁ chia T₁ bằng V₂ chia T₂, nên thể tích lúc sau là … lít.”",
       "en": "Useful language: “V one over T one equals V two over T two, so the final volume is … litres.”"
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
     "Listen and repeat: Charles's law, isobaric process, thermodynamic temperature.",
     "Nghe và nhắc lại: Charles's law, isobaric process, thermodynamic temperature."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “quá trình đẳng áp”?",
     "Từ nào có nghĩa là “quá trình đẳng áp”?",
     "Isobaric process."
    ],
    [
     "What is absolute zero in kelvins?",
     "Độ không tuyệt đối bằng bao nhiêu kelvin?",
     "Zero kelvin, about −273 °C (0 K, khoảng −273 °C)."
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
     "Charles's law",
     "/ˈtʃɑːlzɪz lɔː/",
     "định luật Charles"
    ],
    [
     "isobaric",
     "/ˌaɪsəʊˈbærɪk/",
     "đẳng áp"
    ],
    [
     "thermodynamic",
     "/ˌθɜːməʊdaɪˈnæmɪk/",
     "nhiệt động lực học"
    ],
    [
     "Celsius",
     "/ˈselsiəs/",
     "độ Celsius"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (Charles's law, isobaric, thermodynamic); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt 3 tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 24: isobaric process, thermodynamic temperature, absolute zero, ideal gas). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu dùng “thermodynamic temperature” (nhiệt độ nhiệt động lực học), các slide của bài dùng “absolute temperature” (nhiệt độ tuyệt đối): hai cách gọi cùng một đại lượng, đo bằng kelvin – nói cho học sinh biết cả hai. Từ khoá lấy đúng bảng từ vựng Lesson 12.10 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Quả bóng bay trong nước đá và nước ấm",
    "en": "Period 1 · Activity 1. Warm-up: a balloon in ice water and in warm water"
   },
   "tieu": {
    "vi": "Chất nào nở vì nhiệt nhiều nhất?",
    "en": "Which substances expand most when heated?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Độ tăng thể tích của 1 000 cm³ mỗi chất khi nhiệt độ tăng thêm 50 °C (số liệu tham khảo, gần đúng):",
      "en": "Volume increase of 1 000 cm³ of each substance when its temperature rises by 50 °C (approximate reference values):"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Chất rắn",
        "en": "Solids"
       },
       {
        "vi": "Chất lỏng",
        "en": "Liquids"
       },
       {
        "vi": "Chất khí",
        "en": "Gases"
       }
      ],
      "hang": [
       [
        {
         "vi": "Sắt: ≈ 1,8 cm³",
         "en": "Iron: ≈ 1.8 cm³"
        },
        {
         "vi": "Rượu: ≈ 58 cm³",
         "en": "Alcohol: ≈ 58 cm³"
        },
        {
         "vi": "Không khí: ≈ 183 cm³",
         "en": "Air: ≈ 183 cm³"
        }
       ],
       [
        {
         "vi": "Nhôm: ≈ 3,5 cm³",
         "en": "Aluminium: ≈ 3.5 cm³"
        },
        {
         "vi": "Dầu hoả: ≈ 55 cm³",
         "en": "Kerosene: ≈ 55 cm³"
        },
        {
         "vi": "Oxygen: ≈ 183 cm³",
         "en": "Oxygen: ≈ 183 cm³"
        }
       ],
       [
        {
         "vi": "—",
         "en": "—"
        },
        {
         "vi": "Thuỷ ngân: ≈ 9 cm³",
         "en": "Mercury: ≈ 9 cm³"
        },
        {
         "vi": "Hơi nước: ≈ 183 cm³",
         "en": "Water vapour: ≈ 183 cm³"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đặc điểm nở vì nhiệt của chất khí khác hẳn chất rắn và chất lỏng ở chỗ",
       "en": "How is the thermal expansion of gases very different from solids and liquids?"
      },
      "chon": [
       {
        "vi": "chất khí nở ít hơn.",
        "en": "Gases expand less."
       },
       {
        "vi": "chất khí nở nhiều hơn và các chất khí khác nhau nở như nhau.",
        "en": "Gases expand much more, and different gases expand by the same amount."
       },
       {
        "vi": "chất khí không nở vì nhiệt.",
        "en": "Gases do not expand when heated."
       },
       {
        "vi": "mỗi chất khí nở một khác.",
        "en": "Each gas expands by a different amount."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Mọi chất khí tăng ≈ 183 cm³ (≈ 1 000 · 50/273), gấp nhiều lần chất lỏng, chất rắn. Charles đã phát hiện quy luật này.",
       "en": "Every gas grows by ≈ 183 cm³ (≈ 1 000 × 50/273), many times more than liquids and solids. Charles found this rule."
      }
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi mở đầu:** Khi giữ nguyên áp suất của một khối lượng khí xác định thì thể tích khí phụ thuộc thế nào vào nhiệt độ?",
      "en": "**Big question:** If the pressure of a fixed mass of gas stays the same, how does its volume depend on its temperature?"
     }
    }
   ],
   "giang": [
    [
     "Compare the three columns. Which state expands the most?",
     "So sánh ba cột. Thể nào nở nhiều nhất?"
    ],
    [
     "All the gases expand by the same amount. That is surprising!",
     "Mọi chất khí nở như nhau. Thật bất ngờ!"
    ],
    [
     "Today we find the rule behind this.",
     "Hôm nay ta tìm quy luật đằng sau điều này."
    ]
   ],
   "hoiGV": [
    [
     "Why do we not fill a drink bottle to the very top?",
     "Vì sao không đổ đầy chai nước ngọt đến tận miệng?",
     "The liquid and gas inside expand when warm (chất lỏng, khí nở ra khi nóng)."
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
     "thermal expansion",
     "/ˈθɜːml ɪkˈspænʃn/",
     "sự nở vì nhiệt"
    ],
    [
     "kerosene",
     "/ˈkerəsiːn/",
     "dầu hoả"
    ],
    [
     "mercury",
     "/ˈmɜːkjəri/",
     "thuỷ ngân"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Khởi động” (bảng độ tăng thể tích của 1 000 cm³ các chất khi tăng 50 °C – tệp gốc mất số liệu; bài giảng dùng số liệu tham khảo gần đúng, ghi rõ trên slide) và PPTVL 12, câu hỏi mở đầu."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Quả bóng bay trong nước đá và nước ấm",
    "en": "Period 1 · Activity 1. Warm-up: a balloon in ice water and in warm water"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "CHARLES",
      "hang": [
       {
        "dap": "CELSIUS",
        "vt": 0,
        "goiY": {
         "vi": "Thang nhiệt độ có nước đá tan ở 0 độ.",
         "en": "The temperature scale on which ice melts at 0 degrees."
        }
       },
       {
        "dap": "HYPERBOLA",
        "vt": 0,
        "goiY": {
         "vi": "Dạng đường đẳng nhiệt trong hệ toạ độ (p, V) (Bài 9).",
         "en": "The shape of an isotherm on (p, V) axes (Lesson 9)."
        }
       },
       {
        "dap": "ABSOLUTE",
        "vt": 0,
        "goiY": {
         "vi": "Nhiệt độ … tính bằng kelvin.",
         "en": "… temperature is measured in kelvin."
        }
       },
       {
        "dap": "PRESSURE",
        "vt": 1,
        "goiY": {
         "vi": "Đại lượng được giữ không đổi trong bài hôm nay.",
         "en": "The quantity we keep constant today."
        }
       },
       {
        "dap": "BALLOON",
        "vt": 2,
        "goiY": {
         "vi": "Quả bóng bay.",
         "en": "A rubber toy filled with air or helium."
        }
       },
       {
        "dap": "ISOTHERMAL",
        "vt": 5,
        "goiY": {
         "vi": "Quá trình nhiệt độ không đổi (Bài 9).",
         "en": "A process at constant temperature (Lesson 9)."
        }
       },
       {
        "dap": "SYRINGE",
        "vt": 0,
        "goiY": {
         "vi": "Xi lanh có pit-tông.",
         "en": "A tube with a piston and a scale."
        }
       }
      ],
      "loiKet": {
       "vi": "CHARLES – nhà vật lí, hoá học người Pháp Jacques Charles (1746–1823), năm 1787 nghiên cứu sự thay đổi thể tích khí theo nhiệt độ.",
       "en": "CHARLES – the French physicist and chemist Jacques Charles (1746–1823) studied in 1787 how gas volume changes with temperature."
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword with seven rows.",
     "Chơi ô chữ bảy hàng nhé."
    ],
    [
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "CHARLES."
    ]
   ],
   "lenh": [
    [
     "Team three, choose a row.",
     "Đội ba chọn hàng."
    ]
   ],
   "tu": [
    [
     "Celsius",
     "/ˈselsiəs/",
     "độ C"
    ],
    [
     "absolute",
     "/ˈæbsəluːt/",
     "tuyệt đối"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài. Thông tin về Charles (1746–1823, năm 1787) theo PowerPoint PPTVL 12. Rà soát theo tài liệu tập huấn (13/12/2026): giảm ô chữ từ 5 còn 3 phút để dành 4 phút cho slide từ vựng (slide 4) mà tiết 1 vẫn 44 phút – mở khoảng 4 hàng (gợi ý CELSIUS, PRESSURE, ISOTHERMAL, SYRINGE) rồi cho các đội đoán từ khoá."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm minh hoạ sự phụ thuộc của thể tích vào nhiệt độ",
    "en": "Period 1 · Activity 2.1. Experiment: how volume depends on temperature"
   },
   "tieu": {
    "vi": "II. Thí nghiệm minh hoạ: dụng cụ và các bước",
    "en": "II. Demonstration experiment: apparatus and steps"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai10/thi-nghiem-charles.svg",
        "w": 800,
        "h": 400,
        "alt": "Xi lanh có pit-tông, đầu bịt nút cao su, kẹp trên giá đỡ và nhúng trong cốc nước; đầu dò nhiệt kế điện tử nhúng cạnh xi lanh",
        "chu": {
         "vi": "Bộ thí nghiệm minh hoạ định luật Charles (theo Hình 10.3 SGK).",
         "en": "Set-up to demonstrate Charles's law (after textbook Figure 10.3)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Dụng cụ:** xi lanh thuỷ tinh 50 mL, ĐCNN 1 mL; nhiệt kế điện tử; 3 cốc thuỷ tinh; nút cao su; giá đỡ; nước đá, nước ấm, nước nóng; dầu bôi trơn.",
          "en": "**Apparatus:** a 50 mL glass syringe (division 1 mL); a digital thermometer; 3 glass beakers; a rubber stopper; a stand; ice water, warm water, hot water; lubricating oil."
         },
         {
          "vi": "**Bước 1:** tra một chút dầu bôi trơn cho pit-tông di chuyển dễ; chỉnh pit-tông ở mức 30 mL, bịt đầu xi lanh bằng nút cao su.",
          "en": "**Step 1:** put a little oil on the piston so it moves easily; set it at 30 mL and close the end with the rubber stopper."
         },
         {
          "vi": "**Bước 2:** ghi nhiệt độ phòng và thể tích không khí trong xi lanh.",
          "en": "**Step 2:** record the room temperature and the air volume in the syringe."
         },
         {
          "vi": "**Bước 3:** đổ nước đá vào cốc (3).",
          "en": "**Step 3:** pour ice water into beaker (3)."
         },
         {
          "vi": "**Bước 4:** nhúng xi lanh và nhiệt kế vào cốc; sau khoảng 3 phút ghi V và t.",
          "en": "**Step 4:** put the syringe and the thermometer in the beaker; after about 3 minutes record V and t."
         },
         {
          "vi": "**Bước 5:** lần lượt dùng nước ấm (cốc 4) và nước nóng (cốc 5), làm như bước 4.",
          "en": "**Step 5:** use warm water (beaker 4) and then hot water (beaker 5), and repeat step 4."
         },
         {
          "vi": "**An toàn:** cẩn thận với nước nóng và dụng cụ thuỷ tinh.",
          "en": "**Safety:** take care with hot water and glassware."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Oil the piston so it can move freely.",
     "Tra dầu cho pit-tông di chuyển tự do."
    ],
    [
     "Wait three minutes in each beaker. The air needs time to reach the water temperature.",
     "Đợi ba phút ở mỗi cốc. Không khí cần thời gian để đạt nhiệt độ của nước."
    ],
    [
     "Be careful with the hot water.",
     "Cẩn thận với nước nóng."
    ]
   ],
   "hoiGV": [
    [
     "Why do we oil the piston?",
     "Vì sao phải tra dầu cho pit-tông?",
     "To reduce friction so the piston moves freely and p stays equal to the air pressure (giảm ma sát để p luôn bằng áp suất khí quyển)."
    ],
    [
     "Why do we wait three minutes?",
     "Vì sao đợi ba phút?",
     "So the air reaches thermal equilibrium with the water (để khí cân bằng nhiệt với nước)."
    ]
   ],
   "lenh": [
    [
     "One student holds the timer, one reads the syringe, one records.",
     "Một bạn bấm giờ, một bạn đọc xi lanh, một bạn ghi."
    ]
   ],
   "tu": [
    [
     "rubber stopper",
     "/ˈrʌbə ˈstɒpə(r)/",
     "nút cao su"
    ],
    [
     "digital thermometer",
     "/ˈdɪdʒɪtl θəˈmɒmɪtə(r)/",
     "nhiệt kế điện tử"
    ],
    [
     "beaker",
     "/ˈbiːkə(r)/",
     "cốc thí nghiệm"
    ],
    [
     "lubricating oil",
     "/ˈluːbrɪkeɪtɪŋ ɔɪl/",
     "dầu bôi trơn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV (5 bước tiến hành) và PPTVL 12 (danh mục dụng cụ có ĐCNN). Hình vẽ lại theo Hình 10.3. Không có bộ thí nghiệm: dùng số liệu ở slide sau, mô phỏng PhET “Gases Intro” và video thật ở slide 10."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm minh hoạ sự phụ thuộc của thể tích vào nhiệt độ",
    "en": "Period 1 · Activity 2.1. Experiment: how volume depends on temperature"
   },
   "tieu": {
    "vi": "Kết quả thí nghiệm và thảo luận",
    "en": "Results and discussion"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Lần",
           "en": "Trial"
          },
          {
           "vi": "t (°C)",
           "en": "t (°C)"
          },
          {
           "vi": "T (K)",
           "en": "T (K)"
          },
          {
           "vi": "V (mL)",
           "en": "V (mL)"
          },
          {
           "vi": "V/T (mL/K)",
           "en": "V/T (mL/K)"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "24,5",
            "en": "24.5"
           },
           {
            "vi": "297,5",
            "en": "297.5"
           },
           {
            "vi": "30",
            "en": "30"
           },
           {
            "vi": "0,101",
            "en": "0.101"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "0,5",
            "en": "0.5"
           },
           {
            "vi": "273,5",
            "en": "273.5"
           },
           {
            "vi": "27",
            "en": "27"
           },
           {
            "vi": "0,099",
            "en": "0.099"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "41,5",
            "en": "41.5"
           },
           {
            "vi": "314,5",
            "en": "314.5"
           },
           {
            "vi": "33",
            "en": "33"
           },
           {
            "vi": "0,105",
            "en": "0.105"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "59,3",
            "en": "59.3"
           },
           {
            "vi": "332,3",
            "en": "332.3"
           },
           {
            "vi": "35",
            "en": "35"
           },
           {
            "vi": "0,105",
            "en": "0.105"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Thảo luận 1:** tỉ số V/T ở các lần đo gần bằng nhau (≈ 0,10 mL/K); đồ thị V – T gần là đường thẳng hướng về gốc → phù hợp định luật Charles.",
          "en": "**Discussion 1:** the ratio V/T is almost the same in every trial (≈ 0.10 mL/K); the V – T graph is nearly a straight line pointing to the origin → it agrees with Charles's law."
         },
         {
          "vi": "**Thảo luận 2:** coi là quá trình đẳng áp vì pit-tông chuyển động tự do: khi cân bằng, áp suất khí trong xi lanh luôn bằng áp suất khí quyển.",
          "en": "**Discussion 2:** we can treat it as isobaric because the piston moves freely: at equilibrium, the gas pressure always equals atmospheric pressure."
         },
         {
          "vi": "**Sai số:** đọc V với ĐCNN 1 mL (sai số ≈ 3%), ma sát pit-tông, khí chưa kịp cân bằng nhiệt.",
          "en": "**Errors:** reading V to 1 mL (≈ 3% error), piston friction, the air not yet at the water temperature."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Change each Celsius temperature to kelvin. Then divide V by T.",
     "Đổi từng nhiệt độ sang kelvin. Rồi chia V cho T."
    ],
    [
     "The ratio is about zero point one each time.",
     "Tỉ số mỗi lần khoảng 0,1."
    ],
    [
     "The piston moves freely, so the pressure stays the same as the air outside.",
     "Pit-tông chuyển động tự do nên áp suất bằng không khí bên ngoài."
    ]
   ],
   "hoiGV": [
    [
     "Which trial has the biggest difference? Why might that be?",
     "Lần nào lệch nhiều nhất? Có thể do đâu?",
     "Trials 3 and 4 (≈ 0.105): friction or reading errors (ma sát, sai số đọc)."
    ],
    [
     "What is 1 mL as a percentage of 30 mL?",
     "1 mL bằng bao nhiêu phần trăm của 30 mL?",
     "About 3% (khoảng 3%)."
    ]
   ],
   "lenh": [
    [
     "Plot V against T on graph paper.",
     "Vẽ đồ thị V theo T trên giấy kẻ ô li."
    ]
   ],
   "tu": [
    [
     "atmospheric pressure",
     "/ˌætməsˈferɪk ˈpreʃə(r)/",
     "áp suất khí quyển"
    ],
    [
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "thermal equilibrium",
     "/ˈθɜːml ˌiːkwɪˈlɪbriəm/",
     "cân bằng nhiệt"
    ]
   ],
   "meo": "Bảng số liệu theo PowerPoint PPTVL 12; tỉ số V/T tính lại (tệp gốc ghi lần 4 là 0,015 – lỗi chữ, đúng là 0,105; lần 1: 30/297,5 = 0,1008). Hai câu thảo luận theo đáp án của KGV và PPTVL 12."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm minh hoạ sự phụ thuộc của thể tích vào nhiệt độ",
    "en": "Period 1 · Activity 2.1. Experiment: how volume depends on temperature"
   },
   "tieu": {
    "vi": "Phiếu học tập: số liệu của nhóm em",
    "en": "Worksheet: your group's data"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Lần",
        "en": "Trial"
       },
       {
        "vi": "Cốc",
        "en": "Beaker"
       },
       {
        "vi": "t (°C)",
        "en": "t (°C)"
       },
       {
        "vi": "T = t + 273 (K)",
        "en": "T = t + 273 (K)"
       },
       {
        "vi": "V (mL)",
        "en": "V (mL)"
       },
       {
        "vi": "V/T",
        "en": "V/T"
       }
      ],
      "hang": [
       [
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "Không khí phòng",
         "en": "Room air"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "30",
         "en": "30"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "Nước đá (3)",
         "en": "Ice water (3)"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "3",
         "en": "3"
        },
        {
         "vi": "Nước ấm (4)",
         "en": "Warm water (4)"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "4",
         "en": "4"
        },
        {
         "vi": "Nước nóng (5)",
         "en": "Hot water (5)"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        },
        {
         "vi": "…",
         "en": "…"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Tính T và V/T; nhận xét V/T có gần không đổi không.",
       "en": "Calculate T and V/T; is V/T nearly constant?"
      },
      {
       "vi": "Vẽ đồ thị V – T (nhập vào bảng tính chung); kéo dài đường thẳng về phía gốc toạ độ.",
       "en": "Plot V – T (type the data in the shared spreadsheet); extend the line towards the origin."
      },
      {
       "vi": "Ghi trung thực số liệu đo được, kể cả khi không như mong đợi.",
       "en": "Record your real readings honestly, even if they are not what you expected."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Now each group does the experiment and fills in the worksheet.",
     "Bây giờ mỗi nhóm làm thí nghiệm và điền phiếu học tập."
    ],
    [
     "Remember to add 273 to every Celsius temperature.",
     "Nhớ cộng 273 vào mỗi nhiệt độ Celsius."
    ]
   ],
   "hoiGV": [
    [
     "In which beaker is the volume smallest? Why?",
     "Ở cốc nào thể tích nhỏ nhất? Vì sao?",
     "Ice water: lowest T, so smallest V (nước đá: T thấp nhất nên V nhỏ nhất)."
    ]
   ],
   "lenh": [
    [
     "Type your data into the shared spreadsheet.",
     "Nhập số liệu vào bảng tính chung."
    ],
    [
     "Clean up the water and glassware after the experiment.",
     "Dọn nước và dụng cụ thuỷ tinh sau thí nghiệm."
    ]
   ],
   "tu": [
    [
     "worksheet",
     "/ˈwɜːkʃiːt/",
     "phiếu học tập"
    ],
    [
     "ice water",
     "/aɪs ˈwɔːtə(r)/",
     "nước đá"
    ]
   ],
   "meo": "Theo PowerPoint KGV, bước 2 “ghi vào vở tương tự như Bảng 10.1”. Nhóm không có dụng cụ: dùng mô phỏng. Bảng này dùng tiếp cho hoạt động năng lực số (slide 18); nếu thiếu giờ, các nhóm chỉ đo 3 lần và so sánh với mô phỏng ở slide 10 – trung thực khi ghi số liệu (phẩm chất theo Phụ lục I)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm minh hoạ sự phụ thuộc của thể tích vào nhiệt độ",
    "en": "Period 1 · Activity 2.1. Experiment: how volume depends on temperature"
   },
   "tieu": {
    "vi": "Kiểm chứng định luật Charles: mô phỏng và video thật",
    "en": "Check Charles's law: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Định luật Boyle và định luật Charles (mô phỏng 3D của Góc Lý Tin)",
          "en": "Boyle's law and Charles's law (Góc Lý Tin 3D simulation)"
         },
         "url": "../mo-phong/vl12-khi-li-tuong.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "19/12/2026: mở thử trên trang; chế độ Đẳng áp cho V = 0,1·T cm³ khớp V = nRT/p với nR = 0,01 J/K, p = 1,0·10⁵ Pa",
         "ds": [
          {
           "vi": "Chọn Quá trình: Đẳng áp (Charles). Áp kế giữ 1,0·10⁵ Pa.",
           "en": "Choose Process: Isobaric (Charles). The pressure gauge stays at 1.0·10⁵ Pa."
          },
          {
           "vi": "Kéo thanh nhiệt độ: t = 0, 25, 50, 75, 100 °C. Mỗi lần đọc thang thể tích rồi bấm Ghi số đo.",
           "en": "Move the temperature slider: t = 0, 25, 50, 75, 100 °C. Each time read the volume scale, then press Record reading."
          },
          {
           "vi": "Ghi số đọc trên thang kèm sai số bằng nửa độ chia (± 0,5 cm³).",
           "en": "Write the scale reading with an uncertainty of half a division (± 0.5 cm³)."
          },
          {
           "vi": "Máy yếu: bấm Xem 2D.",
           "en": "Slow device: press 2D view."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Xi lanh trong nước nóng và nước lạnh (video thật)",
          "en": "A syringe in hot and cold water (real video)"
         },
         "yt": "7f9c7BQgNR8",
         "nguon": "YouTube – kênh Smart Culture Education, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Verifying Charles’ Law | Syringe in Hot and Cold Water Experiment”, kênh Smart Culture Education",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: nhúng xi lanh bịt kín vào nước nóng, pit-tông dịch chuyển thế nào? Vào nước lạnh thì sao?",
           "en": "Ask before watching: a sealed syringe goes into hot water. Which way does the piston move? And in cold water?"
          },
          {
           "vi": "Quan sát: nước nóng → pit-tông bị đẩy ra (V tăng); nước lạnh → pit-tông lùi vào (V giảm).",
           "en": "Watch: in hot water the piston moves out (V increases); in cold water it moves in (V decreases)."
          },
          {
           "vi": "So sánh với các bước ở slide 12 và Bảng kết quả ở slide 13.",
           "en": "Compare with the steps on slide 12 and the results on slide 13."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Xi lanh trong nước nóng và nước lạnh (video thật)",
          "en": "Góc Lý Tin Real experiments: A syringe in hot and cold water (real video)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/7f9c7BQgNR8",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video 7f9c7BQgNR8 có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now let's check Charles's law with a simulation and a real video.",
     "Bây giờ ta kiểm chứng định luật Charles bằng một mô phỏng và một video thật."
    ],
    [
     "In the simulation, we hold the pressure constant and let the volume change.",
     "Trong mô phỏng, ta giữ áp suất không đổi và để thể tích thay đổi."
    ],
    [
     "Predict first: if the absolute temperature goes up by half, what happens to the volume?",
     "Dự đoán trước: nếu nhiệt độ tuyệt đối tăng thêm một nửa thì thể tích thế nào?"
    ],
    [
     "In the video, watch the piston when the syringe goes into hot water and then cold water.",
     "Trong video, quan sát pit-tông khi xi lanh được nhúng vào nước nóng rồi nước lạnh."
    ]
   ],
   "hoiGV": [
    [
     "The temperature changes from 300 K to 450 K at constant pressure. How does the volume change?",
     "Nhiệt độ tăng từ 300 K lên 450 K, áp suất không đổi. Thể tích thay đổi thế nào?",
     "It becomes 1.5 times larger: V₂ = V₁ × 450/300 (tăng 1,5 lần)."
    ],
    [
     "Why does the piston move out in hot water?",
     "Vì sao pit-tông bị đẩy ra trong nước nóng?",
     "The air gets hotter; at constant pressure its volume increases (khí nóng lên, áp suất không đổi nên thể tích tăng)."
    ],
    [
     "Why must we use kelvin, not degrees Celsius, in the simulation?",
     "Vì sao phải dùng kelvin chứ không dùng °C?",
     "V is proportional to the absolute temperature T, not to t in °C (V tỉ lệ với T, không tỉ lệ với t)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Read the width before and after heating.",
     "Đọc bề rộng hộp trước và sau khi đun nóng."
    ],
    [
     "Watch carefully. I will play it again.",
     "Quan sát kĩ. Thầy/cô sẽ chiếu lại."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "prediction",
     "/prɪˈdɪkʃn/",
     "dự đoán"
    ],
    [
     "hold constant",
     "/həʊld ˈkɒnstənt/",
     "giữ không đổi"
    ],
    [
     "width",
     "/wɪdθ/",
     "bề rộng"
    ]
   ],
   "meo": "Slide thêm theo yêu cầu dùng thí nghiệm mô phỏng miễn phí và video thật. Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Trong PhET bề rộng hộp tỉ lệ với thể tích (chiều cao, chiều sâu không đổi), nên đọc bề rộng là đủ so sánh V; T đọc trên nhiệt kế của mô phỏng (K). Thầy nên thử trước thao tác Hold Constant → Pressure ↕V. Thầy xem trước video để chọn đoạn chiếu (mới kiểm tra tiêu đề và kênh qua oEmbed); nếu thiếu giờ chỉ chiếu đoạn nhúng nước nóng. Không có mạng: dùng Bảng kết quả slide 8. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thí nghiệm minh hoạ sự phụ thuộc của thể tích vào nhiệt độ",
    "en": "Period 1 · Activity 2.1. Experiment: how volume depends on temperature"
   },
   "tieu": {
    "vi": "Bài tập ví dụ (SGK tr.43)",
    "en": "Worked example (p.43)"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khi tăng nhiệt độ của một lượng khí xác định từ 32 °C lên 117 °C và giữ áp suất không đổi thì thể tích khí tăng thêm 1,7 lít. Tìm thể tích của lượng khí trước và sau khi tăng nhiệt độ.",
      "en": "A fixed mass of gas is heated from 32 °C to 117 °C at constant pressure, and its volume increases by 1.7 litres. Find its volume before and after heating."
     }
    },
    {
     "ds": [
      {
       "vi": "**Quá trình:** áp suất không đổi → đẳng áp.",
       "en": "**Process:** constant pressure → isobaric."
      },
      {
       "vi": "**Trạng thái 1:** T₁ = 32 + 273 = 305 K; V₁ = ?  **Trạng thái 2:** T₂ = 117 + 273 = 390 K; V₂ = V₁ + 1,7 L.",
       "en": "**State 1:** T₁ = 32 + 273 = 305 K; V₁ = ?  **State 2:** T₂ = 117 + 273 = 390 K; V₂ = V₁ + 1.7 L."
      },
      {
       "vi": "**Định luật Charles:** V₁/305 = (V₁ + 1,7)/390 → 390V₁ = 305V₁ + 518,5 → 85V₁ = 518,5 → **V₁ = 6,1 L**; **V₂ = 7,8 L**.",
       "en": "**Charles's law:** V₁/305 = (V₁ + 1.7)/390 → 390V₁ = 305V₁ + 518.5 → 85V₁ = 518.5 → **V₁ = 6.1 L**; **V₂ = 7.8 L**."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khối khí dãn nở đẳng áp từ 20 °C đến 98 °C, thể tích tăng thêm 1,2 lít. Thể tích khối khí sau khi dãn nở là",
       "en": "A gas expands at constant pressure from 20 °C to 98 °C and its volume grows by 1.2 litres. Its volume after expanding is"
      },
      "chon": [
       {
        "vi": "1,5 lít.",
        "en": "1.5 litres."
       },
       {
        "vi": "4,2 lít.",
        "en": "4.2 litres."
       },
       {
        "vi": "5,7 lít.",
        "en": "5.7 litres."
       },
       {
        "vi": "2,1 lít.",
        "en": "2.1 litres."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "V₁/293 = (V₁ + 1,2)/371 → 78V₁ = 351,6 → V₁ ≈ 4,51 L → V₂ ≈ 5,7 L.",
       "en": "V₁/293 = (V₁ + 1.2)/371 → 78V₁ = 351.6 → V₁ ≈ 4.51 L → V₂ ≈ 5.7 L."
      }
     }
    }
   ],
   "giang": [
    [
     "First change both temperatures to kelvin.",
     "Trước hết đổi cả hai nhiệt độ sang kelvin."
    ],
    [
     "Write V two as V one plus 1.7, then solve for V one.",
     "Viết V₂ bằng V₁ cộng 1,7, rồi giải tìm V₁."
    ]
   ],
   "hoiGV": [
    [
     "Check: is 6.1 divided by 305 equal to 7.8 divided by 390?",
     "Kiểm tra: 6,1/305 có bằng 7,8/390 không?",
     "Yes, both are 0.02 L/K (đều bằng 0,02 L/K)."
    ]
   ],
   "lenh": [
    [
     "Solve the quick question on your own.",
     "Tự giải câu hỏi nhanh."
    ]
   ],
   "tu": [
    [
     "solve for",
     "/sɒlv fɔː(r)/",
     "giải tìm"
    ],
    [
     "check",
     "/tʃek/",
     "kiểm tra"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, “Bài tập ví dụ (SGK tr.43)” và lời giải (6,1 L; 7,8 L). Câu hỏi nhanh theo KGV trò chơi “Về đích” Câu 3 (đáp án C). Đã tính lại: 518,5/85 = 6,1; 351,6/78 = 4,508; 5,708 ≈ 5,7 L. Hết tiết 2."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Phát biểu định luật Charles, vẽ đường đẳng áp",
    "en": "Period 1 · Activity 2.2. Charles's law and isobars"
   },
   "tieu": {
    "vi": "1. Quá trình đẳng áp",
    "en": "1. The isobaric process"
   },
   "khoi": [
    {
     "p": {
      "vi": "Từ định nghĩa quá trình đẳng nhiệt, em hãy định nghĩa quá trình đẳng áp.",
      "en": "From the definition of an isothermal process, define an isobaric process."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Quá trình biến đổi trạng thái của một khối lượng khí xác định khi **áp suất được giữ không đổi** gọi là **quá trình đẳng áp** (chỉ V và T thay đổi).",
       "en": "A change of state of a fixed mass of gas at **constant pressure** is an **isobaric process** (only V and T change)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ:** khí trong xi lanh có pit-tông nhẹ, chuyển động tự do; khi đun nóng, khí nở ra đẩy pit-tông lên, áp suất khí luôn bằng áp suất bên ngoài.",
      "en": "**Example:** gas in a cylinder with a light piston that moves freely; when heated, the gas expands and pushes the piston up, while its pressure always equals the outside pressure."
     }
    },
    {
     "hinh": "vl12-bai10/xi-lanh-dang-ap.svg",
     "w": 560,
     "h": 320,
     "alt": "Hai xi lanh có pit-tông tự do, áp suất ngoài p₀ ép lên pit-tông; trạng thái 2 được đun nóng nên pit-tông cao hơn: V₂ > V₁, T₂ > T₁, áp suất khí luôn bằng p₀",
     "chu": {
      "vi": "Đun nóng khí dưới pit-tông tự do: p = p₀ không đổi, V và T cùng tăng.",
      "en": "Heating a gas under a free piston: p = p₀ stays constant; V and T both increase."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Quá trình đẳng áp là quá trình biến đổi trạng thái của một khối lượng khí xác định khi giữ",
       "en": "An isobaric process is a change of state of a fixed mass of gas at constant"
      },
      "chon": [
       {
        "vi": "khối lượng không đổi.",
        "en": "mass."
       },
       {
        "vi": "nhiệt độ không đổi.",
        "en": "temperature."
       },
       {
        "vi": "thể tích không đổi.",
        "en": "volume."
       },
       {
        "vi": "áp suất không đổi.",
        "en": "pressure."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Đẳng áp: áp suất không đổi.",
       "en": "Isobaric: constant pressure."
      }
     }
    }
   ],
   "giang": [
    [
     "Isobaric means the same pressure.",
     "Đẳng áp nghĩa là áp suất không đổi."
    ],
    [
     "A free piston keeps the gas pressure equal to the air pressure outside.",
     "Pit-tông tự do giữ áp suất khí bằng áp suất không khí bên ngoài."
    ]
   ],
   "hoiGV": [
    [
     "In an isobaric process, which two variables change?",
     "Trong quá trình đẳng áp, hai thông số nào thay đổi?",
     "Volume and temperature (thể tích và nhiệt độ)."
    ]
   ],
   "lenh": [
    [
     "Write the definition in your notebook.",
     "Ghi định nghĩa vào vở."
    ]
   ],
   "tu": [
    [
     "isobaric process",
     "/ˌaɪsəʊˈbærɪk ˈprəʊses/",
     "quá trình đẳng áp"
    ],
    [
     "free piston",
     "/friː ˈpɪstən/",
     "pit-tông chuyển động tự do"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint KGV (gợi ý định nghĩa từ quá trình đẳng nhiệt) và PPTVL 12 (định nghĩa quá trình đẳng áp); KGV trò chơi “Về đích” Câu 1 (đáp án D). Ví dụ xi lanh có pit-tông theo trang bài học."
  },
  {
   "phut": 9,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Phát biểu định luật Charles, vẽ đường đẳng áp",
    "en": "Period 1 · Activity 2.2. Charles's law and isobars"
   },
   "tieu": {
    "vi": "2. Nghiên cứu của Charles",
    "en": "2. Charles's research"
   },
   "khoi": [
    {
     "p": {
      "vi": "Năm 1787, Charles làm thí nghiệm với nhiều chất khí khác nhau ở áp suất không đổi. Ông thấy: khi tăng nhiệt độ khí từ 0 °C tới t °C, độ tăng thể tích của một đơn vị thể tích khí khi tăng thêm một đơn vị nhiệt độ của **mọi chất khí đều bằng nhau và bằng 1/273**.",
      "en": "In 1787 Charles did experiments with many gases at constant pressure. He found: when a gas is heated from 0 °C to t °C, the increase in volume per unit volume per degree is **the same for all gases and equals 1/273**."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "(V − V₀)/(V₀·t) = α = 1/273 K⁻¹  →  **V = V₀(1 + αt)**",
       "en": "(V − V₀)/(V₀·t) = α = 1/273 K⁻¹  →  **V = V₀(1 + αt)**"
      },
      {
       "vi": "V₀: thể tích khí ở 0 °C; V: thể tích khí ở t °C; t: độ tăng nhiệt độ (tính từ 0 °C).",
       "en": "V₀: gas volume at 0 °C; V: gas volume at t °C; t: the temperature rise (from 0 °C)."
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "**Hoạt động 1 (SGK tr.41):** Giải thích cách vẽ đồ thị V = V₀(1 + αt). Hàm có dạng y = ax + b: khi t = 0 thì V = V₀; khi V = 0 thì t = −1/α = **−273 °C**. Vẽ đường thẳng qua hai điểm; phần ở vùng nhiệt độ thấp vẽ nét đứt vì đó là đường kéo dài (ngoại suy), không đo được: khí thực hoá lỏng trước khi tới −273 °C.",
       "en": "**Activity 1 (p.41):** Explain how to draw V = V₀(1 + αt). It has the form y = ax + b: at t = 0, V = V₀; when V = 0, t = −1/α = **−273 °C**. Draw a line through the two points. The low-temperature part is dashed: it is extrapolated, not measured, because real gases liquefy before −273 °C."
      },
      {
       "vi": "Đường V – t **không đi qua gốc toạ độ** → V **không** tỉ lệ thuận với nhiệt độ Celsius.",
       "en": "The V – t line **does not pass through the origin** → V is **not** proportional to the Celsius temperature."
      }
     ]
    },
    {
     "hinh": "vl12-bai10/do-thi-v-t.svg",
     "w": 560,
     "h": 320,
     "alt": "Đồ thị V theo t (°C): đường thẳng cắt trục V tại V₀ (t = 0) và kéo dài nét đứt cắt trục t tại −273 °C",
     "chu": {
      "vi": "Đồ thị V = V₀(1 + αt) (theo Hình 10.1a SGK).",
      "en": "The graph of V = V₀(1 + αt) (after textbook Figure 10.1a)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một khối khí có thể tích 273 cm³ ở 0 °C. Đun nóng đẳng áp tới 10 °C, thể tích khí là",
       "en": "A gas has a volume of 273 cm³ at 0 °C. It is heated at constant pressure to 10 °C. Its volume is"
      },
      "chon": [
       {
        "vi": "283 cm³.",
        "en": "283 cm³."
       },
       {
        "vi": "2 730 cm³.",
        "en": "2 730 cm³."
       },
       {
        "vi": "276 cm³.",
        "en": "276 cm³."
       },
       {
        "vi": "263 cm³.",
        "en": "263 cm³."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V = 273(1 + 10/273) = 273 + 10 = 283 cm³.",
       "en": "V = 273(1 + 10/273) = 273 + 10 = 283 cm³."
      }
     }
    }
   ],
   "giang": [
    [
     "Charles found the same number for every gas: one over two hundred and seventy-three.",
     "Charles tìm thấy cùng một con số cho mọi chất khí: 1/273."
    ],
    [
     "The graph of V against Celsius temperature is a straight line, but it does not pass through zero.",
     "Đồ thị V theo nhiệt độ Celsius là đường thẳng nhưng không đi qua gốc."
    ],
    [
     "If we extend it, it meets the temperature axis at minus 273 degrees Celsius.",
     "Kéo dài, nó cắt trục nhiệt độ tại −273 °C."
    ]
   ],
   "hoiGV": [
    [
     "Every gas gains 1/273 of its 0 °C volume for each degree. What is 50/273 of 1 000 cm³?",
     "Mỗi độ, khí tăng 1/273 thể tích ở 0 °C. 50/273 của 1 000 cm³ là bao nhiêu?",
     "About 183 cm³ – the number in the warm-up table (khoảng 183 cm³)."
    ],
    [
     "Why is part of the line dashed?",
     "Vì sao một phần đường thẳng vẽ nét đứt?",
     "We cannot measure there: real gases liquefy before −273 °C (không đo được, khí hoá lỏng trước)."
    ]
   ],
   "lenh": [
    [
     "Find the two points and draw the line in your notebook.",
     "Tìm hai điểm và vẽ đường thẳng vào vở."
    ]
   ],
   "tu": [
    [
     "unit volume",
     "/ˈjuːnɪt ˈvɒljuːm/",
     "một đơn vị thể tích"
    ],
    [
     "straight line",
     "/streɪt laɪn/",
     "đường thẳng"
    ],
    [
     "extend",
     "/ɪkˈstend/",
     "kéo dài"
    ],
    [
     "dashed line",
     "/dæʃt laɪn/",
     "nét đứt"
    ]
   ],
   "meo": "Theo PowerPoint KGV (thảo luận nhóm đôi: chứng minh công thức 10.1 diễn tả nhận xét của Charles; Hoạt động tr.41 a) và PPTVL 12 (nghiên cứu của Charles, lời giải cách vẽ đồ thị V = V₀(1 + αt)). Câu hỏi nhanh dựng từ KGV trò chơi “Về đích” Câu 2 (bình cầu 273 cm³). Bài giảng không ghi số thứ tự (10.1), (10.2) cho từng công thức để tránh lệch với SGK."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Phát biểu định luật Charles, vẽ đường đẳng áp",
    "en": "Period 1 · Activity 2.2. Charles's law and isobars"
   },
   "tieu": {
    "vi": "Đổi sang nhiệt độ Kelvin: V tỉ lệ thuận với T",
    "en": "Change to kelvin: V is proportional to T"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Hoạt động 2 (SGK tr.41):** Chứng tỏ nếu đổi t sang nhiệt độ Kelvin T thì V tỉ lệ thuận với T.",
      "en": "**Activity 2 (p.41):** Show that if we change t to the Kelvin temperature T, then V is proportional to T."
     }
    },
    {
     "ds": [
      {
       "vi": "V = V₀(1 + t/273) = V₀·(273 + t)/273.",
       "en": "V = V₀(1 + t/273) = V₀·(273 + t)/273."
      },
      {
       "vi": "Với T = t + 273 (K): V = (V₀/273)·T.",
       "en": "With T = t + 273 (K): V = (V₀/273)·T."
      },
      {
       "vi": "V₀/273 là hằng số → **V/T = hằng số**, tức V ~ T.",
       "en": "V₀/273 is a constant → **V/T = constant**, so V ~ T."
      },
      {
       "vi": "Đồ thị V – T là đường thẳng mà **đường kéo dài đi qua gốc toạ độ** (0 K).",
       "en": "The V – T graph is a straight line whose **extension passes through the origin** (0 K)."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một lượng khí lí tưởng biến đổi theo một đoạn thẳng có đường kéo dài qua gốc toạ độ trong hệ (V, T). Trong quá trình đó nhiệt độ tuyệt đối T",
       "en": "An ideal gas changes along a line segment on (V, T) axes whose extension passes through the origin. In this process the absolute temperature T"
      },
      "chon": [
       {
        "vi": "luôn luôn tăng.",
        "en": "always rises."
       },
       {
        "vi": "tỉ lệ với thể tích khí.",
        "en": "is proportional to the volume."
       },
       {
        "vi": "tỉ lệ với bình phương thể tích.",
        "en": "is proportional to the volume squared."
       },
       {
        "vi": "là hằng số.",
        "en": "is constant."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Đường thẳng qua gốc: V/T = hằng số → T tỉ lệ với V (quá trình đẳng áp).",
       "en": "A line through the origin: V/T = constant → T is proportional to V (isobaric process)."
      }
     }
    }
   ],
   "giang": [
    [
     "Change Celsius to kelvin: T equals t plus 273.",
     "Đổi độ C sang kelvin: T bằng t cộng 273."
    ],
    [
     "Then V equals a constant times T. The line now passes through the origin.",
     "Khi đó V bằng hằng số nhân T. Đường thẳng giờ đi qua gốc toạ độ."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between the V – t graph and the V – T graph?",
     "Đồ thị V – t và V – T khác nhau thế nào?",
     "V – T passes through the origin; V – t meets the axis at −273 °C (V – T qua gốc; V – t cắt trục ở −273 °C)."
    ]
   ],
   "lenh": [
    [
     "Show the steps on the board.",
     "Trình bày các bước lên bảng."
    ]
   ],
   "tu": [
    [
     "kelvin",
     "/ˈkelvɪn/",
     "kelvin (K)"
    ],
    [
     "directly proportional",
     "/dəˈrektli prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Hoạt động SGK tr.41 b – V ~ T) và PPTVL 12 (lời giải từ hệ thức (10.2): V tỉ lệ thuận với T; trắc nghiệm Câu 8 – đáp án B). Dùng T = t + 273 như hai bộ PowerPoint."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Phát biểu định luật Charles, vẽ đường đẳng áp",
    "en": "Period 1 · Activity 2.2. Charles's law and isobars"
   },
   "tieu": {
    "vi": "3. Định luật Charles",
    "en": "3. Charles's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Định luật Charles:** Khi áp suất của một khối lượng khí xác định được giữ không đổi thì thể tích của khí tỉ lệ thuận với nhiệt độ tuyệt đối của nó.",
       "en": "**Charles's law:** When the pressure of a fixed mass of gas is kept constant, its volume is directly proportional to its absolute temperature."
      },
      {
       "vi": "**V/T = hằng số**  hay  **V₁/T₁ = V₂/T₂**  (T tính bằng K)",
       "en": "**V/T = constant**  or  **V₁/T₁ = V₂/T₂**  (T in K)"
      }
     ]
    },
    {
     "p": {
      "vi": "**Giải thích bằng mô hình động học phân tử:** T tăng → phân tử chuyển động nhanh hơn, va chạm lên thành mạnh hơn; muốn áp suất không đổi thì mật độ phân tử phải giảm → thể tích khí tăng.",
      "en": "**Kinetic model explanation:** T rises → molecules move faster and hit the walls harder; to keep the pressure the same, there must be fewer molecules per m³ → the volume grows."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hệ thức đúng của định luật Charles là",
       "en": "The correct formula of Charles's law is"
      },
      "chon": [
       {
        "vi": "V₁T₁ = V₂T₂.",
        "en": "V₁T₁ = V₂T₂."
       },
       {
        "vi": "V/T = hằng số.",
        "en": "V/T = constant."
       },
       {
        "vi": "VT = hằng số.",
        "en": "VT = constant."
       },
       {
        "vi": "V/t = hằng số (t tính bằng °C).",
        "en": "V/t = constant (t in °C)."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "V/T = hằng số với T là nhiệt độ tuyệt đối.",
       "en": "V/T = constant, where T is the absolute temperature."
      }
     }
    }
   ],
   "giang": [
    [
     "Charles's law: at constant pressure, V is proportional to T.",
     "Định luật Charles: ở áp suất không đổi, V tỉ lệ thuận với T."
    ],
    [
     "V one over T one equals V two over T two. Always use kelvin!",
     "V₁/T₁ bằng V₂/T₂. Luôn dùng kelvin!"
    ]
   ],
   "hoiGV": [
    [
     "A student uses °C in V₁/T₁ = V₂/T₂. What goes wrong?",
     "Một bạn dùng °C trong V₁/T₁ = V₂/T₂. Sai ở đâu?",
     "Celsius is not absolute; the ratio is wrong (°C không phải nhiệt độ tuyệt đối, tỉ số sai)."
    ],
    [
     "What must stay constant in Charles's law?",
     "Trong định luật Charles, đại lượng nào không đổi?",
     "The mass of gas and the pressure (khối lượng khí và áp suất)."
    ]
   ],
   "lenh": [
    [
     "Read the law aloud together.",
     "Cả lớp đọc to định luật."
    ]
   ],
   "tu": [
    [
     "absolute temperature",
     "/ˈæbsəluːt ˈtemprətʃə(r)/",
     "nhiệt độ tuyệt đối"
    ],
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ số"
    ]
   ],
   "meo": "Theo PowerPoint KGV (“Định luật”, biểu thức V₁/T₁ = V₂/T₂; trò chơi “Về đích” Câu 4 – đáp án B) và PPTVL 12 (phát biểu định luật). Giải thích phân tử theo trang bài học. Hết tiết 1."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Phát biểu định luật Charles, vẽ đường đẳng áp",
    "en": "Period 1 · Activity 2.2. Charles's law and isobars"
   },
   "tieu": {
    "vi": "Đường đẳng áp. Độ không tuyệt đối",
    "en": "Isobars. Absolute zero"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl12-b10-dang-ap.svg",
        "w": 560,
        "h": 330,
        "alt": "Hai đường thẳng trong hệ V – T kéo dài (nét đứt) đi qua gốc 0 K; đường dốc hơn ứng với p₁, đường thoải hơn ứng với p₂, p₂ > p₁",
        "chu": {
         "vi": "Hai đường đẳng áp của cùng một lượng khí, p₂ > p₁.",
         "en": "Two isobars of the same gas, p₂ > p₁."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Đường biểu diễn V theo T khi p không đổi gọi là **đường đẳng áp**: đường thẳng mà đường kéo dài đi qua gốc toạ độ.",
          "en": "The graph of V against T at constant p is an **isobar**: a straight line whose extension passes through the origin."
         },
         {
          "vi": "**Câu hỏi tr.42:** kẻ một đường đẳng nhiệt (vuông góc với trục T), cắt hai đường đẳng áp tại V₁ > V₂. Cùng T, theo định luật Boyle V lớn thì p nhỏ → **p₁ < p₂**. Đường ở trên ứng với áp suất nhỏ hơn.",
          "en": "**Question p.42:** draw an isotherm (perpendicular to the T axis); it cuts the two isobars at V₁ > V₂. At the same T, Boyle's law says a larger V means a smaller p → **p₁ < p₂**. The higher line has the lower pressure."
         },
         {
          "vi": "**Độ không tuyệt đối (0 K ≈ −273 °C):** nhiệt độ mà thể tích khí lí tưởng (theo định luật) bằng 0; Kelvin lấy làm gốc thang nhiệt độ tuyệt đối. Thực tế, mọi chất khí hoá lỏng trước khi tới nhiệt độ này.",
          "en": "**Absolute zero (0 K ≈ −273 °C):** the temperature at which the volume of an ideal gas (by the law) would be zero; Kelvin used it as the zero of the absolute scale. In reality every gas liquefies before reaching it."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trên đồ thị V – T của cùng một lượng khí, đường đẳng áp nào ứng với áp suất lớn nhất?",
       "en": "On a V – T graph of the same gas, which isobar has the highest pressure?"
      },
      "chon": [
       {
        "vi": "Đường dốc nhất.",
        "en": "The steepest line."
       },
       {
        "vi": "Đường thoải nhất (độ dốc nhỏ nhất).",
        "en": "The least steep line."
       },
       {
        "vi": "Mọi đường như nhau.",
        "en": "All lines are the same."
       },
       {
        "vi": "Đường không qua gốc.",
        "en": "The line not through the origin."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Độ dốc V/T càng nhỏ thì ở cùng T, V càng nhỏ → p càng lớn.",
       "en": "A smaller slope V/T means a smaller V at the same T → a higher p."
      }
     }
    }
   ],
   "giang": [
    [
     "An isobar is a straight line through the origin on a V–T graph.",
     "Đường đẳng áp là đường thẳng qua gốc trên đồ thị V–T."
    ],
    [
     "At the same temperature, the lower line has a smaller volume, so a higher pressure.",
     "Ở cùng nhiệt độ, đường thấp hơn có thể tích nhỏ hơn nên áp suất lớn hơn."
    ],
    [
     "Absolute zero is minus 273 degrees Celsius. Nothing can be colder.",
     "Độ không tuyệt đối là −273 °C. Không gì lạnh hơn được."
    ]
   ],
   "hoiGV": [
    [
     "Why can't a real gas reach zero volume?",
     "Vì sao khí thực không thể có thể tích bằng 0?",
     "It turns into a liquid first, and molecules have a size (nó hoá lỏng trước, phân tử có kích thước)."
    ],
    [
     "Which line has the lower pressure: p₁ or p₂?",
     "Đường nào áp suất nhỏ hơn: p₁ hay p₂?",
     "p₁, the steeper one (p₁, đường dốc hơn)."
    ]
   ],
   "lenh": [
    [
     "Draw a vertical line on the graph and compare V₁ and V₂.",
     "Kẻ một đường thẳng đứng trên đồ thị, so sánh V₁ và V₂."
    ]
   ],
   "tu": [
    [
     "isobar",
     "/ˈaɪsəʊbɑː(r)/",
     "đường đẳng áp"
    ],
    [
     "absolute zero",
     "/ˈæbsəluːt ˈzɪərəʊ/",
     "độ không tuyệt đối"
    ],
    [
     "slope",
     "/sləʊp/",
     "độ dốc"
    ],
    [
     "liquefy",
     "/ˈlɪkwɪfaɪ/",
     "hoá lỏng"
    ]
   ],
   "meo": "Theo PowerPoint KGV (tìm hiểu ý nghĩa độ không tuyệt đối; câu hỏi SGK tr.42 câu 1 có trả lời p₁ < p₂) và PPTVL 12 (đường đẳng áp, các áp suất khác nhau; trắc nghiệm Câu 2 về bốn đường đẳng áp – dựng lại dạng lời vì mất hình). Hình dùng lại từ trang bài học."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Phát biểu định luật Charles, vẽ đường đẳng áp",
    "en": "Period 1 · Activity 2.2. Charles's law and isobars"
   },
   "tieu": {
    "vi": "IV. Các định luật Boyle và Charles là các định luật gần đúng",
    "en": "IV. Boyle's and Charles's laws are approximate laws"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Hai định luật được rút ra từ thí nghiệm ở áp suất **không quá 10⁶ Pa** và nhiệt độ **không dưới 200 K**.",
       "en": "Both laws come from experiments at pressures **up to 10⁶ Pa** and temperatures **not below 200 K**."
      },
      {
       "vi": "Ở áp suất rất cao, nhiệt độ rất thấp, kết quả thí nghiệm không còn phù hợp với các định luật.",
       "en": "At very high pressure and very low temperature, experiments no longer agree with these laws."
      },
      {
       "vi": "**Khí lí tưởng** được định nghĩa là khí tuân theo đúng các định luật Boyle và Charles. Ở điều kiện thường, khí thực khác khí lí tưởng không nhiều nên vẫn áp dụng được khi không cần độ chính xác cao.",
       "en": "An **ideal gas** is defined as a gas that obeys Boyle's and Charles's laws exactly. At ordinary conditions real gases are close to ideal, so we can still use the laws when high accuracy is not needed."
      }
     ]
    }
   ],
   "giang": [
    [
     "These laws are not perfect. They work well at ordinary pressures and temperatures.",
     "Các định luật này không hoàn hảo. Chúng đúng tốt ở áp suất và nhiệt độ thường."
    ],
    [
     "An ideal gas obeys them exactly. A real gas obeys them approximately.",
     "Khí lí tưởng tuân theo đúng. Khí thực tuân theo gần đúng."
    ]
   ],
   "hoiGV": [
    [
     "Can we use Charles's law to predict the volume of air at −250 °C?",
     "Có dùng định luật Charles dự đoán thể tích không khí ở −250 °C được không?",
     "No, below 200 K the law fails; air liquefies (không, dưới 200 K định luật không còn đúng; không khí hoá lỏng)."
    ]
   ],
   "tu": [
    [
     "real gas",
     "/rɪəl ɡæs/",
     "khí thực"
    ],
    [
     "obey",
     "/əˈbeɪ/",
     "tuân theo"
    ],
    [
     "accuracy",
     "/ˈækjərəsi/",
     "độ chính xác"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, mục IV (áp suất không quá 10⁶ Pa, nhiệt độ không dưới 200 K; định nghĩa khí lí tưởng). Dẫn trực tiếp sang hoạt động AI dự báo ở nhiệt độ cực hạn."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Hoạt động số: dữ liệu có cấu trúc, cảm biến, báo cáo",
    "en": "Digital task: structured data, sensors, report"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1.3.NC1b – Tổ chức dữ liệu:** bảng tính chung có các cột Nhóm | t (°C) | T (K) = t + 273 | V (mL) | V/T; dùng công thức cho cột T và V/T; lọc, sắp xếp theo T để so sánh các nhóm.",
       "en": "**1.3.NC1b – Organise data:** a shared spreadsheet with columns Group | t (°C) | T (K) = t + 273 | V (mL) | V/T; use formulas for T and V/T; filter and sort by T to compare groups."
      },
      {
       "vi": "**5.2.NC1b – Giải pháp công nghệ:** cảm biến nhiệt độ (và cảm biến áp suất/vị trí pit-tông) nối máy tính ghi số liệu liên tục mỗi giây → nhiều điểm hơn, không phải đọc vạch bằng mắt, giảm sai số.",
       "en": "**5.2.NC1b – Technology solution:** a temperature sensor (and a pressure or piston-position sensor) connected to a computer logs data every second → more points, no reading by eye, smaller errors."
      },
      {
       "vi": "**3.1.NC1a – Báo cáo số:** tạo báo cáo (Google Docs/Slides) gồm mục đích, dụng cụ, bảng số liệu, đồ thị đẳng áp V – T chèn từ bảng tính, kết luận, nguyên nhân sai số.",
       "en": "**3.1.NC1a – Digital report:** make a report (Google Docs or Slides) with aim, apparatus, data table, the V – T isobar graph inserted from the spreadsheet, conclusion, and causes of error."
      }
     ]
    },
    {
     "p": {
      "vi": "Không có máy tính: kẻ bảng và vẽ đồ thị trên giấy kẻ ô li; báo cáo trên giấy A3, chụp ảnh nộp sau.",
      "en": "No computers? Draw the table and graph on graph paper; write the report on A3 paper and send a photo later."
     }
    }
   ],
   "giang": [
    [
     "Put all groups' data in one table with clear columns.",
     "Đưa số liệu của tất cả các nhóm vào một bảng có các cột rõ ràng."
    ],
    [
     "A sensor can record the temperature every second. That is more accurate than our eyes.",
     "Cảm biến ghi nhiệt độ mỗi giây. Chính xác hơn mắt ta."
    ]
   ],
   "hoiGV": [
    [
     "What are two advantages of a data logger with sensors?",
     "Bộ ghi dữ liệu có cảm biến có hai ưu điểm gì?",
     "More data points and fewer reading errors (nhiều điểm đo hơn, ít sai số đọc)."
    ]
   ],
   "lenh": [
    [
     "Use a formula for the T column: =B2+273.",
     "Dùng công thức cho cột T: =B2+273."
    ]
   ],
   "tu": [
    [
     "data logger",
     "/ˈdeɪtə ˈlɒɡə(r)/",
     "bộ ghi dữ liệu"
    ],
    [
     "column",
     "/ˈkɒləm/",
     "cột"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Hoạt động cho năng lực số 1.3.NC1b, 5.2.NC1b, 3.1.NC1a (Phụ lục I/III)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Hoạt động AI: mô hình dự báo có đáng tin ở nhiệt độ cực hạn?",
    "en": "AI task: can a predictive model be trusted at extreme temperatures?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai10/do-thi-vt.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị V theo t (°C): bốn điểm số liệu từ 0 đến 60 °C; đường định luật Charles kéo dài tới 0 tại −273 °C; đường chỉ khớp số liệu kéo dài tới 0 tại khoảng −193 °C",
     "chu": {
      "vi": "Hai mô hình dự báo từ cùng bốn điểm đo: mô hình chỉ khớp số liệu và mô hình theo định luật Charles.",
      "en": "Two predictive models from the same four points: a data-only fit and the Charles's-law model."
     }
    },
    {
     "ds": [
      {
       "vi": "**NLc – Dự báo:** mô hình “học” chỉ từ số liệu: V = 0,139·t + 26,9 (R² ≈ 0,99) → dự báo V = 0 ở ≈ **−193 °C**. Mô hình theo định luật V = 0,103·T → V = 0 ở **−273 °C**. Ở 300 °C: 68,7 mL so với 58,9 mL.",
       "en": "**NLc – Predict:** a model that “learns” only from the data: V = 0.139·t + 26.9 (R² ≈ 0.99) → predicts V = 0 at ≈ **−193 °C**. The law-based model V = 0.103·T → V = 0 at **−273 °C**. At 300 °C: 68.7 mL versus 58.9 mL."
      },
      {
       "vi": "**Đánh giá:** khớp tốt trong vùng đo (R² cao) **chưa chắc** dự báo đúng ngoài vùng đo; cần kết hợp định luật vật lí và nhớ giới hạn áp dụng (T ≥ 200 K, khí hoá lỏng).",
       "en": "**Judge:** a good fit inside the measured range (high R²) does **not** guarantee good predictions outside it; combine the model with physics and remember the limits (T ≥ 200 K, gases liquefy)."
      },
      {
       "vi": "**NLa – AI điều khiển nhiệt độ:** trong nhà máy, kho chứa khí, toà nhà, AI đọc cảm biến và tự bật làm mát, mở van… giúp an toàn hơn; nhưng nếu cảm biến hỏng hoặc mô hình dự báo sai ngoài vùng dữ liệu thì có thể nguy hiểm → cần con người giám sát, có báo động và chế độ dừng khẩn cấp.",
       "en": "**NLa – AI temperature control:** in factories, gas stores and buildings, AI reads sensors and switches on cooling or opens valves automatically, which improves safety; but a broken sensor or a wrong prediction outside its data can be dangerous → people must supervise, with alarms and an emergency stop."
      }
     ]
    }
   ],
   "giang": [
    [
     "Both models fit our four points well. But they disagree far away.",
     "Cả hai mô hình đều khớp tốt bốn điểm đo. Nhưng ở xa chúng khác nhau."
    ],
    [
     "The data-only model says absolute zero is minus 193 degrees. That is wrong.",
     "Mô hình chỉ dựa vào số liệu nói độ không tuyệt đối là −193 °C. Điều đó sai."
    ],
    [
     "Good AI uses data and physics together, and people still check the results.",
     "AI tốt dùng cả dữ liệu lẫn vật lí, và con người vẫn kiểm tra kết quả."
    ]
   ],
   "hoiGV": [
    [
     "Why does the data-only model give −193 °C?",
     "Vì sao mô hình chỉ dựa vào số liệu cho −193 °C?",
     "Small range (0–60 °C) and measurement errors; a small error in slope becomes big far away (vùng đo hẹp, sai số nhỏ ở độ dốc thành lớn khi kéo dài)."
    ],
    [
     "Should an AI control system work without any human checks?",
     "Hệ thống AI điều khiển có nên hoạt động không cần con người kiểm tra?",
     "No; people must supervise and have an emergency stop (không; cần giám sát và nút dừng khẩn cấp)."
    ]
   ],
   "lenh": [
    [
     "Add a linear trendline to your V – t chart and read where it crosses V = 0.",
     "Thêm đường xu hướng tuyến tính vào biểu đồ V – t và đọc chỗ cắt V = 0."
    ]
   ],
   "tu": [
    [
     "extrapolate",
     "/ɪkˈstræpəleɪt/",
     "ngoại suy, kéo dài"
    ],
    [
     "supervise",
     "/ˈsuːpəvaɪz/",
     "giám sát"
    ],
    [
     "emergency stop",
     "/ɪˈmɜːdʒənsi stɒp/",
     "dừng khẩn cấp"
    ],
    [
     "valve",
     "/vælv/",
     "van"
    ]
   ],
   "meo": "Đáp ứng NLc, NLa (khung 3439) và mục tiêu AI (dự báo ở nhiệt độ cực hạn). Đã tính bằng python với số liệu PPTVL 12: V = 0,13929·t + 26,869, R² = 0,994, giao trục −192,9 °C; mô hình qua gốc V = k·T, k = 0,10283 mL/K; dự báo ở 300 °C: 68,7 mL (khớp số liệu) và 58,9 mL (định luật); ở −100 °C: 12,9 mL và 17,8 mL. Có thể hỏi một chatbot AI “thể tích khí ở −300 °C” để học sinh phát hiện câu trả lời vô lí (dưới 0 K không tồn tại)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Định luật Charles cho biết hệ thức liên hệ giữa",
       "en": "1. Charles's law gives the relation between"
      },
      "chon": [
       {
        "vi": "áp suất và nhiệt độ khi thể tích không đổi.",
        "en": "pressure and temperature at constant volume."
       },
       {
        "vi": "thể tích và nhiệt độ khi áp suất không đổi.",
        "en": "volume and temperature at constant pressure."
       },
       {
        "vi": "thể tích, áp suất và nhiệt độ của khí lí tưởng.",
        "en": "volume, pressure and temperature of an ideal gas."
       },
       {
        "vi": "thể tích và áp suất khi nhiệt độ không đổi.",
        "en": "volume and pressure at constant temperature."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Charles: V và T, p không đổi.",
       "en": "Charles: V and T, constant p."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Đối với một lượng khí xác định, quá trình nào sau đây là đẳng áp?",
       "en": "2. For a fixed mass of gas, which process is isobaric?"
      },
      "chon": [
       {
        "vi": "Nhiệt độ tuyệt đối không đổi, thể tích tăng.",
        "en": "Constant absolute temperature, volume rises."
       },
       {
        "vi": "Nhiệt độ tuyệt đối tăng, thể tích tăng tỉ lệ thuận với nhiệt độ.",
        "en": "Absolute temperature rises, volume rises in proportion."
       },
       {
        "vi": "Nhiệt độ tuyệt đối giảm, thể tích tăng tỉ lệ nghịch với nhiệt độ.",
        "en": "Absolute temperature falls, volume rises in inverse proportion."
       },
       {
        "vi": "Nhiệt độ tuyệt đối không đổi, thể tích giảm.",
        "en": "Constant absolute temperature, volume falls."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Đẳng áp: V/T = hằng số.",
       "en": "Isobaric: V/T = constant."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Khi tăng nhiệt độ của một lượng khí từ 32 °C lên 104 °C, giữ áp suất không đổi, thể tích tăng thêm 1,2 lít. Thể tích trước khi tăng nhiệt độ là",
       "en": "3. A gas is heated from 32 °C to 104 °C at constant pressure and its volume grows by 1.2 litres. Its volume before heating was"
      },
      "chon": [
       {
        "vi": "5,1 lít.",
        "en": "5.1 litres."
       },
       {
        "vi": "1,7 lít.",
        "en": "1.7 litres."
       },
       {
        "vi": "6,3 lít.",
        "en": "6.3 litres."
       },
       {
        "vi": "0,5 lít.",
        "en": "0.5 litres."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V₁/305 = (V₁ + 1,2)/377 → 72V₁ = 366 → V₁ ≈ 5,1 L.",
       "en": "V₁/305 = (V₁ + 1.2)/377 → 72V₁ = 366 → V₁ ≈ 5.1 L."
      }
     }
    }
   ],
   "giang": [
    [
     "Remember: always change Celsius to kelvin.",
     "Nhớ: luôn đổi độ C sang kelvin."
    ]
   ],
   "hoiGV": [
    [
     "What is 104 °C in kelvin?",
     "104 °C bằng bao nhiêu kelvin?",
     "377 K."
    ]
   ],
   "lenh": [
    [
     "Show your answer cards: A, B, C or D.",
     "Giơ thẻ đáp án: A, B, C hoặc D."
    ]
   ],
   "tu": [
    [
     "relation",
     "/rɪˈleɪʃn/",
     "mối liên hệ"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, trắc nghiệm Câu 10 (B), Câu 4 (B) và KGV trò chơi “Về đích” Câu 5 (A). Đã tính lại: 366/72 = 5,08 ≈ 5,1 L."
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
         "vi": "Đổi 27 °C sang kelvin.",
         "en": "Change 27 °C to kelvin."
        },
        "chon": [
         "300 K",
         "246 K",
         "27 K",
         "273 K"
        ],
        "dung": 0,
        "dap": {
         "vi": "T = 27 + 273 = 300 K.",
         "en": "T = 27 + 273 = 300 K."
        }
       },
       {
        "cau": {
         "vi": "Khí có thể tích 6 lít ở 27 °C, đun nóng đẳng áp tới 127 °C. Thể tích khí là",
         "en": "A gas has 6 litres at 27 °C and is heated at constant pressure to 127 °C. Its volume is"
        },
        "chon": [
         "8 lít / 8 L",
         "28,2 lít / 28.2 L",
         "4,5 lít / 4.5 L",
         "6,5 lít / 6.5 L"
        ],
        "dung": 0,
        "dap": {
         "vi": "V₂ = 6 · 400/300 = 8 lít.",
         "en": "V₂ = 6 × 400/300 = 8 L."
        }
       },
       {
        "qua": {
         "vi": "Hộp may mắn! Đội em được +2 điểm.",
         "en": "Lucky box! Your team gets two points."
        }
       },
       {
        "cau": {
         "vi": "Bình cầu 270 cm³ nối ống ngang tiết diện 0,1 cm²; giọt thuỷ ngân cách đầu A 30 cm ở 0 °C. Hơ nóng tới 10 °C, giọt thuỷ ngân di chuyển bao xa? (p không đổi)",
         "en": "A 270 cm³ flask joins a horizontal tube of cross-section 0.1 cm²; a mercury drop is 30 cm from end A at 0 °C. Heated to 10 °C, how far does the drop move? (constant p)"
        },
        "chon": [
         "100 cm",
         "80 cm",
         "70 cm",
         "60 cm"
        ],
        "dung": 0,
        "dap": {
         "vi": "V₀ = 270 + 0,1 · 30 = 273 cm³; ở 283 K: V = 283 cm³ → ΔV = 10 cm³ → Δx = 10/0,1 = 100 cm.",
         "en": "V₀ = 270 + 0.1 × 30 = 273 cm³; at 283 K: V = 283 cm³ → ΔV = 10 cm³ → Δx = 10/0.1 = 100 cm."
        }
       },
       {
        "cau": {
         "vi": "Nguyên nhân cơ bản gây ra áp suất của chất khí là gì?",
         "en": "What is the basic cause of gas pressure?"
        },
        "chon": [
         "Khí có thể tích lớn / large volume",
         "Phân tử va chạm nhau và va chạm thành bình / molecules hit each other and the walls",
         "Khí đựng trong bình / it is in a container",
         "Khí có khối lượng riêng nhỏ / low density"
        ],
        "dung": 1,
        "dap": {
         "vi": "Do phân tử khí chuyển động, va chạm vào nhau và vào thành bình.",
         "en": "Moving gas molecules hit each other and the walls."
        }
       },
       {
        "cau": {
         "vi": "Định luật Charles áp dụng cho quá trình nào?",
         "en": "Charles's law applies to which process?"
        },
        "chon": [
         "Khí giãn nở tự do / free expansion",
         "Không trao đổi nhiệt / no heat exchange",
         "Bình kín không giãn nở / rigid closed container",
         "Áp suất không đổi / constant pressure"
        ],
        "dung": 3,
        "dap": {
         "vi": "Áp suất của khối khí không đổi.",
         "en": "The gas pressure stays constant."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “V₁/T₁ = V₂/T₂”.",
         "en": "Read aloud in English: V₁/T₁ = V₂/T₂."
        },
        "dap": {
         "vi": "“V one over T one equals V two over T two.”",
         "en": "“V one over T one equals V two over T two.”"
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
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Any box. Sample answers: 300 K; 8 L; 100 cm; molecules hit the walls; constant pressure (đáp án mẫu: 300 K; 8 lít; 100 cm; phân tử va chạm thành bình; áp suất không đổi)."
    ],
    [
     "Box two: why is V₂ larger than V₁?",
     "Hộp 2: vì sao V₂ lớn hơn V₁?",
     "T rises from 300 K to 400 K at constant p, so V rises by 4/3 (T tăng 4/3 lần nên V tăng 4/3 lần)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss.",
     "Các em có mười giây để bàn."
    ]
   ],
   "tu": [
    [
     "cross-section",
     "/ˈkrɒs sekʃn/",
     "tiết diện"
    ],
    [
     "flask",
     "/flɑːsk/",
     "bình cầu"
    ]
   ],
   "meo": "Theo PowerPoint KGV trò chơi “Về đích” Câu 2 (bình cầu – đáp án 100 cm; tệp gốc viết nhầm “giọt thuỷ tinh”), PPTVL 12 trắc nghiệm Câu 7 (B), Câu 9 (D) và ví dụ của trang bài học (6 L, 27 °C → 127 °C). Đã tính lại: 8 L; ΔV = 10 cm³, Δx = 100 cm."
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
     "troChoi": {
      "loai": "dungSai",
      "giay": 20,
      "cau": [
       {
        "vi": "Định luật Charles là định luật thu được từ kết quả thực nghiệm về chất khí.",
        "en": "Charles's law comes from experimental results on gases.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Charles rút ra từ thí nghiệm (1787).",
         "en": "True: Charles found it by experiment (1787)."
        }
       },
       {
        "vi": "Đường biểu diễn quá trình đẳng áp trong hệ (V, T) là đường thẳng kéo dài đi qua gốc toạ độ.",
        "en": "An isobaric process on (V, T) axes is a straight line whose extension passes through the origin.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Trong quá trình đẳng áp, thể tích của một lượng khí tỉ lệ nghịch với nhiệt độ tuyệt đối.",
        "en": "In an isobaric process, the volume of a gas is inversely proportional to its absolute temperature.",
        "dung": false,
        "giai": {
         "vi": "Sai: tỉ lệ thuận.",
         "en": "False: directly proportional."
        }
       },
       {
        "vi": "Trong quá trình đẳng áp, thể tích khí tỉ lệ thuận với nhiệt độ Celsius.",
        "en": "In an isobaric process, the gas volume is proportional to the Celsius temperature.",
        "dung": false,
        "giai": {
         "vi": "Sai: V = V₀(1 + αt), đường V – t không qua gốc.",
         "en": "False: V = V₀(1 + αt); the V – t line does not pass through the origin."
        }
       },
       {
        "vi": "Độ không tuyệt đối có giá trị khoảng −273 °C.",
        "en": "Absolute zero is about −273 °C.",
        "dung": true,
        "giai": {
         "vi": "Đúng: 0 K ≈ −273 °C.",
         "en": "True: 0 K ≈ −273 °C."
        }
       },
       {
        "vi": "Định luật Charles đúng chính xác với mọi chất khí ở mọi nhiệt độ.",
        "en": "Charles's law is exactly true for every gas at every temperature.",
        "dung": false,
        "giai": {
         "vi": "Sai: chỉ gần đúng (p ≤ 10⁶ Pa, T ≥ 200 K); khí lí tưởng mới tuân theo đúng.",
         "en": "False: it is approximate (p ≤ 10⁶ Pa, T ≥ 200 K); only an ideal gas obeys it exactly."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and decide: true or false?",
     "Nghe và quyết định: đúng hay sai?"
    ]
   ],
   "hoiGV": [
    [
     "Why is the V – t graph not a line through the origin?",
     "Vì sao đồ thị V – t không đi qua gốc?",
     "At 0 °C the volume is V₀, not zero (ở 0 °C thể tích là V₀, không phải 0)."
    ]
   ],
   "lenh": [
    [
     "You have twenty seconds for each statement.",
     "Mỗi câu có hai mươi giây."
    ]
   ],
   "tu": [
    [
     "experimental",
     "/ɪkˌsperɪˈmentl/",
     "thực nghiệm"
    ]
   ],
   "meo": "Theo PowerPoint KGV, câu đúng/sai a–c (tệp gốc không có đáp án; bài giảng chọn Đ, Đ, S); câu d của KGV nói về phương trình trạng thái (Bài 11) nên thay bằng câu về nhiệt độ Celsius, độ không tuyệt đối và mục IV."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: bài toán và hiện tượng thực tế",
    "en": "Application: problems and real phenomena"
   },
   "khoi": [
    {
     "p": {
      "vi": "**1.** Thể tích của một lượng khí xác định tăng thêm 10% khi nhiệt độ được tăng tới 47 °C. Quá trình đẳng áp. Tìm nhiệt độ ban đầu.",
      "en": "**1.** The volume of a fixed mass of gas rises by 10% when it is heated to 47 °C at constant pressure. Find the starting temperature."
     }
    },
    {
     "p": {
      "vi": "**Giải:** V₂ = 1,1V₁; T₂ = 320 K → T₁ = T₂·V₁/V₂ = 320/1,1 ≈ **291 K ≈ 18 °C**.",
      "en": "**Solution:** V₂ = 1.1V₁; T₂ = 320 K → T₁ = T₂·V₁/V₂ = 320/1.1 ≈ **291 K ≈ 18 °C**."
     }
    },
    {
     "p": {
      "vi": "**2.** Khối khí 12 g có thể tích 4 lít ở 7 °C. Sau khi đun nóng đẳng áp, khối lượng riêng của khí là 1,2 g/lít. Tìm nhiệt độ của khí sau khi đun nóng.",
      "en": "**2.** 12 g of gas has a volume of 4 litres at 7 °C. After heating at constant pressure, its density is 1.2 g/litre. Find its temperature after heating."
     }
    },
    {
     "p": {
      "vi": "**Giải:** V₂ = m/ρ = 12/1,2 = 10 L; T₁ = 280 K → T₂ = T₁·V₂/V₁ = 280 · 10/4 = **700 K (427 °C)**.",
      "en": "**Solution:** V₂ = m/ρ = 12/1.2 = 10 L; T₁ = 280 K → T₂ = T₁·V₂/V₁ = 280 × 10/4 = **700 K (427 °C)**."
     }
    },
    {
     "p": {
      "vi": "**Hiện tượng:** khinh khí cầu – không khí trong khí cầu được đốt nóng ở áp suất khí quyển, nở ra, một phần thoát ra ngoài nên khí bên trong nhẹ hơn không khí xung quanh → khí cầu bay lên. Quả bóng bàn bị móp nhúng vào nước nóng phồng lại; bóng bay để ngoài nắng căng hơn (gần đúng đẳng áp).",
      "en": "**Phenomena:** a hot-air balloon – the air inside is heated at atmospheric pressure, expands and some escapes, so the air inside is lighter than the air around → the balloon rises. A dented table-tennis ball put in hot water pops back out; a balloon in the sun gets bigger (roughly isobaric)."
     }
    }
   ],
   "giang": [
    [
     "In problem two, first find the new volume from the density.",
     "Ở bài 2, trước hết tìm thể tích mới từ khối lượng riêng."
    ],
    [
     "Why does a hot-air balloon rise? Hot air expands and becomes less dense.",
     "Vì sao khinh khí cầu bay lên? Không khí nóng nở ra và nhẹ hơn."
    ]
   ],
   "hoiGV": [
    [
     "What is the density of air in a hot-air balloon compared with the air outside?",
     "Khối lượng riêng không khí trong khinh khí cầu so với bên ngoài thế nào?",
     "Smaller, because the hot air takes up more volume (nhỏ hơn vì khí nóng chiếm thể tích lớn hơn)."
    ],
    [
     "How do you fix a dented table-tennis ball?",
     "Làm sao sửa quả bóng bàn bị móp (không thủng)?",
     "Put it in hot water; the air inside expands (thả vào nước nóng, khí bên trong nở ra)."
    ]
   ],
   "lenh": [
    [
     "Solve problem one on your own, then problem two in pairs.",
     "Tự giải bài 1, rồi làm bài 2 theo cặp."
    ]
   ],
   "tu": [
    [
     "hot-air balloon",
     "/ˌhɒt ˈeə bəˈluːn/",
     "khinh khí cầu"
    ],
    [
     "dented",
     "/ˈdentɪd/",
     "bị móp"
    ],
    [
     "table-tennis ball",
     "/ˈteɪbl tenɪs bɔːl/",
     "quả bóng bàn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV và PPTVL 12, “Bài tập vận dụng” 1, 2 (= Bài tập 1, 2 SGK tr.44; tệp gốc mất công thức; lời giải loigiaihay.com dùng °C nên sai, bài giảng tính bằng K). Đã tính lại: 320/1,1 = 290,9 K ≈ 17,9 °C; 12/1,2 = 10 L, 280 · 10/4 = 700 K. Ví dụ ứng dụng trong hai bộ (bơm xe đạp, nồi áp suất, nhiệt kế chất lỏng, hơi nước) không phải quá trình đẳng áp của chất khí nên thay bằng khinh khí cầu, bóng bàn, bóng bay (câu hỏi SGK tr.42 câu 2)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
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
        "isobaric process",
        "quá trình đẳng áp"
       ],
       [
        "isobar",
        "đường đẳng áp"
       ],
       [
        "thermodynamic temperature",
        "nhiệt độ nhiệt động lực học"
       ],
       [
        "absolute zero",
        "độ không tuyệt đối"
       ],
       [
        "directly proportional",
        "tỉ lệ thuận"
       ],
       [
        "thermal expansion",
        "sự nở vì nhiệt"
       ],
       [
        "extrapolate",
        "ngoại suy"
       ],
       [
        "data logger",
        "bộ ghi dữ liệu"
       ],
       [
        "hot-air balloon",
        "khinh khí cầu"
       ],
       [
        "ideal gas",
        "khí lí tưởng"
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
     "What is absolute zero in degrees Celsius?",
     "Độ không tuyệt đối bằng bao nhiêu độ C?",
     "About −273 °C."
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
   "meo": "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): trò chơi này là bước kiểm tra nhanh từ vựng cuối bài – 4 cặp lấy từ bảng từ vựng Lesson 12.10 (isobaric process, thermodynamic temperature, absolute zero, ideal gas); thay “absolute temperature”, “real gas” bằng hai từ khoá của tài liệu."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Quá trình đẳng áp: khối lượng khí xác định, áp suất không đổi.",
       "en": "Isobaric process: fixed mass of gas, constant pressure."
      },
      {
       "vi": "Nghiên cứu của Charles: V = V₀(1 + αt), α = 1/273 K⁻¹ như nhau với mọi chất khí.",
       "en": "Charles's research: V = V₀(1 + αt), with α = 1/273 K⁻¹ for every gas."
      },
      {
       "vi": "Định luật Charles: V tỉ lệ thuận với T; V/T = hằng số; V₁/T₁ = V₂/T₂ (T tính bằng K).",
       "en": "Charles's law: V is directly proportional to T; V/T = constant; V₁/T₁ = V₂/T₂ (T in K)."
      },
      {
       "vi": "Đường đẳng áp trong (V, T): đường thẳng kéo dài qua gốc; đường ở trên ứng với áp suất nhỏ hơn. 0 K ≈ −273 °C.",
       "en": "An isobar on (V, T) axes is a straight line through the origin; the higher line has the lower pressure. 0 K ≈ −273 °C."
      },
      {
       "vi": "Định luật Boyle và Charles là gần đúng (p ≤ 10⁶ Pa, T ≥ 200 K); khí lí tưởng tuân theo đúng.",
       "en": "Boyle's and Charles's laws are approximate (p ≤ 10⁶ Pa, T ≥ 200 K); an ideal gas obeys them exactly."
      }
     ]
    },
    {
     "p": {
      "vi": "Trả lời câu hỏi mở đầu: giữ áp suất không đổi, thể tích khí tỉ lệ thuận với nhiệt độ tuyệt đối.",
      "en": "Answer to the big question: at constant pressure, the volume of a gas is proportional to its absolute temperature."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: V over T is constant, and T must be in kelvin.",
     "Cùng tổng kết. Nhớ: V chia T không đổi, và T phải tính bằng kelvin."
    ]
   ],
   "hoiGV": [
    [
     "A gas is heated from 300 K to 600 K at constant pressure. What happens to V?",
     "Khí được đun nóng đẳng áp từ 300 K lên 600 K. V thế nào?",
     "It doubles (tăng gấp đôi)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Tổng hợp từ các ghi nhớ, định luật và mục IV của hai bộ PowerPoint; trả lời câu hỏi mở đầu của PPTVL 12."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xem lại Bài 10; hoàn thành bài tập Sách bài tập Vật lí 12, phần Vận dụng và đề luyện tập Bài 10 trên trang.",
       "en": "Review Lesson 10; finish the Physics 12 workbook exercises, the Application task and the Lesson 10 practice test on the website."
      },
      {
       "vi": "**Báo cáo thực hành số (3.1.NC1a, 1.3.NC1b):** hoàn thiện báo cáo nhóm có bảng số liệu có cấu trúc, đồ thị V – T, tỉ số V/T trung bình và nguyên nhân sai số.",
       "en": "**Digital practical report (3.1.NC1a, 1.3.NC1b):** finish the group report with a structured data table, the V – T graph, the mean V/T and the causes of error."
      },
      {
       "vi": "**AI (NLc, NLa):** dùng số liệu của nhóm, khớp đường V – t và tìm nhiệt độ ứng với V = 0; so sánh với −273 °C và giải thích. Viết 3–5 câu: lợi ích và rủi ro của AI điều khiển nhiệt độ tự động trong một nhà máy.",
       "en": "**AI (NLc, NLa):** with your group's data, fit a V – t line and find the temperature where V = 0; compare it with −273 °C and explain. Write 3–5 sentences on the benefits and risks of AI that controls temperature automatically in a factory."
      },
      {
       "vi": "Chuẩn bị Bài 11. Phương trình trạng thái của khí lí tưởng.",
       "en": "Prepare Lesson 11. The equation of state of an ideal gas."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your report and the AI task.",
     "Bài về nhà: hoàn thiện báo cáo và nhiệm vụ AI."
    ],
    [
     "Next time: the equation of state of an ideal gas.",
     "Buổi sau: phương trình trạng thái của khí lí tưởng."
    ]
   ],
   "hoiGV": [
    [
     "What graph must be in your report?",
     "Báo cáo cần đồ thị nào?",
     "The V – T graph (đồ thị V – T)."
    ]
   ],
   "lenh": [
    [
     "Submit your report before the next lesson.",
     "Nộp báo cáo trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "submit",
     "/səbˈmɪt/",
     "nộp"
    ],
    [
     "equation of state",
     "/ɪˈkweɪʒn əv steɪt/",
     "phương trình trạng thái"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (xem lại Bài 10, SBT, phần Vận dụng, xem trước Bài 11. Phương trình trạng thái của khí lí tưởng). Sản phẩm đáp ứng năng lực số 3.1.NC1a, 1.3.NC1b và NLc, NLa (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 11. Phương trình trạng thái của khí lí tưởng.",
      "en": "See you in Lesson 11. The equation of state of an ideal gas."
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
