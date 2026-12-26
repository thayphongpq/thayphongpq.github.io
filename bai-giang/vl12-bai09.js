/* Bài giảng song ngữ – Vật lí 12 – Chương II. Khí lí tưởng – Bài 9. Định luật Boyle
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 11–12; yêu cầu cần đạt,
     năng lực số 1.3.NC1a, 5.1.NC1a, 2.4.NC1a; mục tiêu tích hợp AI (khớp hàm đồ thị hypebol); khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "bai 9_dinh_luat_boyle.pptx" (khởi động SGK tr.37; câu hỏi về dụng cụ đo, đơn vị; bóng bay trong bóng mát – ngoài nắng;
     quá trình đẳng nhiệt; phiếu học tập thí nghiệm 5 cặp p, V; câu hỏi tr.39 về đồ thị p – 1/V và ví dụ thực tế; Bài tập ví dụ tr.39;
     5 câu trắc nghiệm; câu đúng/sai a–d; 2 bài vận dụng tr.40; hướng dẫn về nhà).
   - PowerPoint bộ PPTVL 12: "BÀI 9- ĐỊNH LUẬT BOYLE-VL12.pptx" (bảng đơn vị và đổi đơn vị; áp suất trung bình; giới thiệu Robert Boyle;
     dụng cụ: xi lanh ĐCNN 0,5 cm³, áp kế ĐCNN 0,05·10⁵ Pa; BẢNG 9.1 có số liệu; đường đẳng nhiệt trong (p,T), (V,T); 8 câu trắc nghiệm;
     5 câu trả lời ngắn). Tệp thứ hai "Bài 9 Định luật Boyle Vật lý 12.pptx" (fileId 1GGW1FQ6cUouN-Op0nsHuIb5_r9SLmfSs): công cụ đọc ra rỗng,
     chưa đối chiếu được.
   - Trang bài học bai/vl12-b09-dinh-luat-boyle.json; hình dùng lại ../bai/hinh/vl12-b09-dang-nhiet.svg; hình mới trong vl12-bai09/
     (bố trí thí nghiệm, đồ thị p – V có đường khớp, sơ đồ hệ thống đo thông minh).
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Bảng 9.1 (PPTVL 12) ghi cột “THỂ TÍCH V (m³)” với giá trị 3,0; 2,5; 2,0; 1,5 – đơn vị không hợp với xi lanh thí nghiệm, có thể lỗi chữ
     → bài giảng giữ nguyên số, ghi “đơn vị thể tích như SGK”. pV = 3,0; 3,0; 3,0; 2,85; trung bình 2,96; sai lệch tỉ đối ≈ 1,9%.
     Khớp hàm (tính lại bằng python): p = k/V với k ≈ 2,93, R² ≈ 0,988; khớp hàm luỹ thừa p = a·Vᵇ: b ≈ −0,93 (gần −1).
   - KGV, Bài tập ví dụ tr.39 ghi “10 lít ở áp suất 10 Pa” (mất số mũ) → đúng là 10⁵ Pa (lời giải của chính KGV), đáp số 8 lít.
   - KGV, trắc nghiệm Câu 2 (oxygen 15 lít, 150 atm, 1,43 kg/m³): tính lại m = 1,43 · 0,015 · 150 = 3,2175 kg ≈ 3,22 kg; KGV ghi đáp án “3,23 kg”
     → bài giảng ghi 3,22 kg. Câu 4 (chọn hình) mất hình → bỏ. Câu đúng/sai a–d không có đáp án → bài giảng chọn Đ, S, S, Đ.
   - KGV vận dụng tr.40 không còn lời giải (mất công thức) → tính lại: p₂ = 192 kPa; bọt khí giếng 6 m (g = 9,8 m/s²): p₁ = 1,013·10⁵ + 1 003 · 9,8 · 6
     ≈ 1,603·10⁵ Pa → V tăng ≈ 1,58 lần.
   - PPTVL 12: câu trả lời ngắn 3, 4 mất đơn vị thể tích (“16 …”, “24 … đến 16 …”) → coi là lít (chỉ tỉ số quan trọng); trắc nghiệm Câu 2, 5, 6, 7 mất
     công thức → chỉ dựng lại ý “đường đẳng nhiệt trong (p,T) vuông góc với trục OT” (có trong chính tệp). Đáp án “Đơn vị nhiệt độ: độ C” của PPTVL 12
     sai với hệ SI → dùng K. Các nhãn lạc “NHIỆT HOÁ HƠI RIÊNG”, “SỰ RƠI TỰ DO”… là lỗi bố cục tệp gốc, đã bỏ.
   - Không dùng video; thí nghiệm mô tả bằng sơ đồ, có phương án mô phỏng. (Rà soát 13/12/2026: theo yêu cầu mới của thầy, đã thêm mô phỏng và video thật ở slide 13 – phần thêm.)
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (1,25), tiếng Anh dùng dấu chấm (1.25).
   Rà soát 13/12/2026: tính lại mọi phép tính (pV, sai số 1,9%, k = 2,931, R² = 0,988, b = −0,929; 8 L; 3,2175 kg; 192 kPa; 1,58 lần;
   300 L; 0,5 atm; 12 L; 60 kPa; 4·10⁵ Pa) – đúng. Đối chiếu Bảng 9.1 với loigiaihay.com: các tích 3,0·1,0; 2,5·1,2; 2,0·1,5; 1,5·1,9 khớp
   (trang đó cũng không ghi đơn vị thể tích); bài bọt khí loigiaihay ghi 1,57 lần do tính nhầm p₁ = 1,592·10⁵ Pa – tính đúng là ≈ 1,58 lần.
   Sửa lời giải câu hỏi slide 11 (“lệch nửa vạch chia” sai: 1,9 → 1,95 là 1 vạch; viết lại: p = 2,0 thì pV = 3,0, lệch 2 vạch); thu nhỏ đầu
   mũi tên quá to trong 3 hình (che chữ “ấn từ từ”); thêm hình do-thi-p-1v.svg (slide 15, số liệu Bảng 9.1 theo 1/V); thêm đáp án mẫu hộp
   quà; thêm slide 13 góc thí nghiệm (PhET Gases Intro – màn hình Laws, giữ T; video “Demonstrating Boyle’s law (EGA001)” – UnitedScientific),
   đánh số lại các slide sau (lúc đó 12–25 → 13–26); thêm khbd (9 hoạt động). Thầy xem lại: đơn vị thể tích Bảng 9.1 (đối chiếu SGK in).
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (8'), HĐ2.2. (26'), HĐ2.3. (14'), HĐ3. (25'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai09",
 "tomTat": "../#/bai/bai-9-dinh-luat-boyle",
 "tieuDe": {
  "vi": "Bài 9. Định luật Boyle",
  "en": "Lesson 9. Boyle's law"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 11–12 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET Gases Intro và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET Gases Intro simulation and the video."
    },
    {
     "vi": "Bộ thí nghiệm khảo sát định luật Boyle (Hình 9.4 SGK) cho mỗi nhóm: xi lanh trong suốt có vạch chia (ĐCNN 0,5 cm³), pit-tông, ống nối, áp kế (ĐCNN 0,05·10⁵ Pa), giá đỡ.",
     "en": "A Boyle's law kit for each group (Figure 9.4): a clear syringe with a scale (0.5 cm³ divisions), a piston, a tube, a pressure gauge (0.05×10⁵ Pa divisions), a stand."
    },
    {
     "vi": "Xi lanh nhựa 50 mL không kim cho khởi động; một quả bóng bay; phiếu học tập (bảng 5 lần đo p, V, p/V, pV).",
     "en": "50 mL plastic syringes without needles for the warm-up; a balloon; the worksheet (5 readings of p, V, p/V, pV)."
    },
    {
     "vi": "Tệp bảng tính mẫu (cột V, p, pV, 1/V; biểu đồ điểm, đường xu hướng luỹ thừa); thư mục lớp hoặc Google Docs/Padlet dùng chung.",
     "en": "A sample spreadsheet (V, p, pV, 1/V; scatter chart, power trendline); a shared class folder or Google Docs/Padlet."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay, giấy kẻ ô li.",
     "en": "Physics 12 textbook, notebook, calculator, graph paper."
    },
    {
     "vi": "Ôn Bài 8 (mô hình động học phân tử, áp suất do va chạm); đọc trước SGK tr.37–40.",
     "en": "Review Lesson 8 (kinetic model, pressure from collisions); read pages 37–40."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có bảng tính (Excel/Google Trang tính) và tài khoản cộng tác (Google Docs/Padlet) nếu có.",
     "en": "One phone or computer per group with a spreadsheet app and a shared document (Google Docs/Padlet) if possible."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng báo cáo thí nghiệm ngắn bằng tiếng Anh của nhóm (Aim – Method – Results – Graph – Conclusion “pV is constant”) trên tài liệu chung ở tiết 3, hoặc trình bày 3 phút bằng tiếng Anh. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter; instead, each group writes a short English lab report (Aim – Method – Results – Graph – Conclusion “pV is constant”) in the shared document in period 3, or gives a 3-minute English presentation. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.9, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "Boyle's law",
     "am": "/ˈbɔɪlz lɔː/",
     "nghia": "định luật Boyle",
     "cau": "Boyle's law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume."
    },
    {
     "tu": "isothermal process",
     "am": "/ˌaɪsəˈθɜːml ˈprəʊses/",
     "nghia": "quá trình đẳng nhiệt",
     "cau": "An isothermal process is a change of state in which the thermodynamic temperature of the system remains constant."
    },
    {
     "tu": "state variable",
     "am": "/steɪt ˈveəriəbl/",
     "nghia": "thông số trạng thái",
     "cau": "The macroscopic state of an ideal gas is defined by state variables such as pressure, volume and temperature."
    },
    {
     "tu": "fixed mass",
     "am": "/fɪkst mæs/",
     "nghia": "khối lượng xác định",
     "cau": "In this experiment, we investigate the relationship between pressure and volume for a fixed mass of gas."
    },
    {
     "tu": "equilibrium state",
     "am": "/ˌiːkwɪˈlɪbriəm steɪt/",
     "nghia": "trạng thái cân bằng",
     "cau": "Once the gas settles, it reaches an equilibrium state in which its state variables are uniform throughout."
    },
    {
     "tu": "inversely proportional",
     "am": "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
     "nghia": "tỉ lệ nghịch",
     "cau": "According to Boyle's law, the pressure of a gas is inversely proportional to its volume."
    },
    {
     "tu": "isotherm",
     "am": "/ˈaɪsəθɜːm/",
     "nghia": "đường đẳng nhiệt",
     "cau": "An isotherm is a curve on a pressure–volume graph representing a process at constant temperature."
    },
    {
     "tu": "syringe",
     "am": "/sɪˈrɪndʒ/",
     "nghia": "xi lanh",
     "cau": "A sealed syringe is often used in laboratories to demonstrate changes in gas volume."
    },
    {
     "tu": "piston",
     "am": "/ˈpɪstən/",
     "nghia": "pit-tông",
     "cau": "Pushing the piston inwards decreases the volume of the trapped air."
    },
    {
     "tu": "pressure gauge",
     "am": "/ˈpreʃə ɡeɪdʒ/",
     "nghia": "áp kế",
     "cau": "A pressure gauge is attached to the apparatus to monitor the pressure of the gas inside."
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
       "Boyle's law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume.",
       "p one V one equals p two V two."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả cách tiến hành thí nghiệm",
       "en": "Describing an experimental procedure"
      },
      "mau": [
       "First, we push the piston slowly. Next, we wait until the needle stops. Then, we read the pressure gauge.",
       "We repeat the measurement for five different volumes."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả số liệu, đồ thị",
       "en": "Describing data and graphs"
      },
      "mau": [
       "As the volume decreases, the pressure increases.",
       "The product pV is almost constant, so the isotherm is a hyperbola."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The new volume is … litres.",
       "The pressure increases to … kilopascals."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu bằng tiếng Anh khi phân công và đọc số liệu thí nghiệm, phát biểu quy luật từ số liệu, đọc phương trình khớp hàm và R², trình bày bài bọt khí, nói 1 phút về ví dụ đẳng nhiệt và trả lời phiếu ra lớp.",
     "en": "Ss speak and write English when they share roles and read out their data, state the rule from their data, read the fitted equation and R², present the air-bubble problem, give a 1-minute talk on an isothermal example and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Thông số trạng thái (p, V, T); quá trình đẳng nhiệt; thí nghiệm khảo sát p theo V; định luật Boyle pV = hằng số, p₁V₁ = p₂V₂; đường đẳng nhiệt (hypebol trên đồ thị p – V).",
     "en": "State variables (p, V, T); the isothermal process; the experiment on p and V; Boyle's law pV = constant, p₁V₁ = p₂V₂; isotherms (hyperbolas on a p–V graph)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả thí nghiệm, đọc số liệu, đồ thị và phát biểu định luật trong làm việc nhóm, báo cáo và trò chơi.",
     "en": "Use the key words and the sentence frames in b) to describe the experiment, read data and graphs and state the law in group work, reports and games."
    },
    "cognition": {
     "vi": "Từ dự đoán, thiết kế phương án, đo và xử lí số liệu (tính pV, sai số) đến khái quát thành định luật; khớp hàm và đánh giá kết quả (vì sao số mũ ≈ −0,93); vận dụng vào bài toán nhiều bước (bọt khí).",
     "en": "From predicting, planning, measuring and processing data (pV, errors) to generalising a law; curve fitting and evaluating the result (why the exponent is about −0.93); applying it to multi-step problems (the air bubble)."
    },
    "culture": {
     "vi": "Bơm xe đạp, bình xịt khử trùng; an toàn khi lặn biển ở Phú Quốc (thở ra đều khi nổi lên); nhà khoa học Robert Boyle (1627–1691).",
     "en": "Bicycle pumps and disinfectant sprayers; safety when scuba diving in Phu Quoc (breathe out steadily when rising); the scientist Robert Boyle (1627–1691)."
    }
   },
   "phieu": {
    "tomTat": [
     "An isothermal process is a process in which the temperature of a fixed mass of gas remains constant.",
     "Boyle's law: the pressure of a fixed mass of ideal gas is inversely proportional to its volume, provided its temperature remains constant: pV = constant.",
     "For an isothermal change from state 1 to state 2: p₁V₁ = p₂V₂. On a p–V graph, an isotherm is a hyperbola; isotherms at higher temperatures lie further from the axes."
    ],
    "viDu": {
     "de": "A fixed mass of gas has a volume of 10 L at a pressure of 100 000 Pa. Calculate its new volume when the pressure is increased to 125 000 Pa at constant temperature.",
     "buoc": [
      "Step 1 – Identify the process and the known values: the temperature is constant, so this is an isothermal process. State 1: p₁ = 100 000 Pa, V₁ = 10 L. State 2: p₂ = 125 000 Pa, V₂ = ?",
      "Step 2 – Write the formula: Boyle's law p₁V₁ = p₂V₂, so V₂ = p₁V₁/p₂.",
      "Step 3 – Substitute and conclude: V₂ = (100 000 × 10)/125 000 = 8 L. The volume decreases to 8 L (both sides use the same units, so there is no need to convert litres to m³)."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following describes an isotherm of a fixed mass of gas on a p–V graph?",
      "chon": [
       "A straight line through the origin.",
       "A hyperbola.",
       "A horizontal line.",
       "A vertical line."
      ],
      "dung": 1,
      "dap": "B. pV = constant, so p = constant/V: the graph of p against V is a hyperbola."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "isothermal process",
        "quá trình đẳng nhiệt"
       ],
       [
        "isotherm",
        "đường đẳng nhiệt"
       ],
       [
        "pressure gauge",
        "áp kế"
       ],
       [
        "state variable",
        "thông số trạng thái"
       ]
      ],
      "dap": "1 – quá trình đẳng nhiệt; 2 – đường đẳng nhiệt; 3 – áp kế; 4 – thông số trạng thái."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: Boyle's law states that for a ______ mass of gas at constant temperature, pressure is ______ proportional to volume.",
      "dap": "fixed; inversely."
     },
     {
      "loai": "dungSai",
      "de": "A fixed mass of gas at constant temperature has a pressure of 2.0 × 10⁵ Pa and a volume of 3.0 L.",
      "y": [
       {
        "en": "If the volume is reduced to 1.5 L, the pressure becomes 4.0 × 10⁵ Pa.",
        "dung": true
       },
       {
        "en": "The product pV stays equal to 6.0 × 10⁵ Pa·L during the process.",
        "dung": true
       },
       {
        "en": "If the volume increases to 6.0 L, the pressure increases to 4.0 × 10⁵ Pa.",
        "dung": false
       },
       {
        "en": "On a p–V graph, this process is a straight line through the origin.",
        "dung": false
       }
      ],
      "dap": "a True: p₂ = (2.0 × 10⁵ × 3.0)/1.5 = 4.0 × 10⁵ Pa. b True: pV = 2.0 × 10⁵ × 3.0 = 6.0 × 10⁵ Pa·L. c False: p₂ = (2.0 × 10⁵ × 3.0)/6.0 = 1.0 × 10⁵ Pa – the pressure decreases. d False: the isotherm is a hyperbola."
     },
     {
      "loai": "tinh",
      "de": "A balloon contains 0.04 m³ of air at a pressure of 120 kPa. Calculate the pressure of the air inside when its volume is reduced to 0.025 m³ at constant temperature.",
      "dap": "p₁V₁ = p₂V₂ → p₂ = (120 × 0.04)/0.025 = 192 kPa."
     },
     {
      "loai": "tinh",
      "de": "A fixed mass of ideal gas expands isothermally until its volume is doubled. (a) If the initial pressure is p, what is the final pressure in terms of p? (b) Describe the p–V graph of this expansion, showing the initial and final states.",
      "dap": "(a) p₁V₁ = p₂V₂ → p₂ = p·V/(2V) = p/2. (b) The graph is part of a hyperbola falling from the initial state (V, p) to the final state (2V, p/2); as V increases, p decreases, and pV is the same at every point."
     },
     {
      "loai": "tinh",
      "de": "The pressure of a fixed mass of gas at constant temperature is increased by 25%. By what percentage does its volume decrease? Show your working.",
      "dap": "p₂ = 1.25p₁. V₂ = p₁V₁/p₂ = V₁/1.25 = 0.80V₁. The volume decreases by 20% (not 25%)."
     },
     {
      "loai": "giaiThich",
      "de": "In the Boyle's law experiment, why must the piston be moved slowly, and why should you wait a few seconds before reading the pressure gauge?",
      "dap": "Pushing the piston quickly does work on the gas and warms it, so the temperature would not stay constant (the process would not be isothermal). Waiting lets the gas reach an equilibrium state, with the same temperature as the room and a steady gauge reading."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 9, Lesson 12.9, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu và 3 câu hỏi của tài liệu (đã kiểm tra: 8 L; 192 kPa; p/2; thể tích giảm 20%); câu phác đồ thị p – V viết thành câu mô tả để làm trên phiếu in; thêm câu chọn, nối cột, điền khuyết, đúng/sai và câu giải thích. Tài liệu không có số liệu sai cần sửa."
   },
   "docCongThuc": [
    [
     "pV = constant",
     "p V equals a constant",
     "For a fixed mass of gas at constant temperature, pressure times volume stays the same."
    ],
    [
     "p₁V₁ = p₂V₂",
     "p one V one equals p two V two",
     "The product of pressure and volume in state 1 equals that in state 2."
    ],
    [
     "p ∝ 1/V",
     "p is inversely proportional to V",
     "When the volume is halved, the pressure doubles."
    ],
    [
     "1 atm ≈ 1.013 × 10⁵ Pa",
     "one atmosphere is approximately one point oh one three times ten to the five pascals",
     "Standard atmospheric pressure in SI units."
    ],
    [
     "1 L = 10⁻³ m³",
     "one litre equals ten to the minus three cubic metres",
     "Converting litres to cubic metres (not needed in p₁V₁ = p₂V₂ if both sides use litres)."
    ],
    [
     "p = p₀ + ρgh",
     "p equals p nought plus rho g h",
     "The pressure at depth h in a liquid equals the atmospheric pressure plus rho g h."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Nêu được thông số trạng thái, quá trình đẳng nhiệt; phát biểu đúng định luật Boyle với hai điều kiện.",
      "en": "States the state variables and the isothermal process; states Boyle's law correctly with its two conditions."
     },
     {
      "vi": "Tiến hành thí nghiệm đúng cách (dịch pit-tông từ từ, đợi kim đứng yên), xử lí số liệu, nhận xét pV gần như không đổi.",
      "en": "Does the experiment correctly (moves the piston slowly, waits for the needle to stop), processes the data and notices that pV is almost constant."
     },
     {
      "vi": "Vận dụng p₁V₁ = p₂V₂ giải bài tập, có đơn vị; nhận dạng đường đẳng nhiệt.",
      "en": "Uses p₁V₁ = p₂V₂ to solve problems with units; recognises an isotherm."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: isothermal process, isotherm, inversely proportional, state variable, pressure gauge.",
      "en": "Uses the key words correctly: isothermal process, isotherm, inversely proportional, state variable, pressure gauge."
     },
     {
      "vi": "Phát biểu định luật Boyle và đọc công thức “p one V one equals p two V two” bằng tiếng Anh; mô tả các bước thí nghiệm bằng First, Next, Then.",
      "en": "States Boyle's law and reads “p one V one equals p two V two” in English; describes the experiment with First, Next, Then."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Phát biểu định luật Boyle bằng tiếng Anh.",
      "en": "State Boyle's law in English."
     },
     {
      "vi": "Một lượng khí 6 L ở 1 atm bị nén đẳng nhiệt còn 2 L. Áp suất lúc sau bằng bao nhiêu? (Đáp số: 3 atm)",
      "en": "6 L of gas at 1 atm is compressed isothermally to 2 L. What is the new pressure? (Answer: 3 atm)"
     },
     {
      "vi": "Phân biệt isothermal process và isotherm; viết nghĩa của pressure gauge.",
      "en": "Explain the difference between an isothermal process and an isotherm; give the meaning of pressure gauge."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Bịt đầu ống tiêm rồi ấn pit-tông (6 phút)",
     "en": "Activity 1. Warm-up: block the end of a syringe and push the plunger (6 min)"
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
     "vi": "Nêu được dự đoán định tính: giảm thể tích thì áp suất tăng; ôn Bài 8 và từ vựng; nắm mục tiêu, năng lực số và AI của bài.",
     "en": "Predict that pressure rises when volume falls; review Lesson 8 and key words; know the objectives, digital skills and AI goals."
    },
    "noiDung": {
     "vi": "Mục tiêu (Phụ lục I); năng lực số 1.3.NC1a, 5.1.NC1a, 2.4.NC1a, khung AI NLc, NLd; câu hỏi khởi động SGK tr.37, bịt đầu xi lanh ấn – kéo pit-tông; Robert Boyle; ô chữ 5 hàng, từ khoá BOYLE.",
     "en": "Objectives; digital skills and AI goals; the warm-up question on page 37 with a blocked syringe; Robert Boyle; a 5-row crossword with the keyword BOYLE."
    },
    "sanPham": {
     "vi": "Dự đoán “ấn pit-tông thì áp suất tăng, kéo ra thì áp suất giảm”; câu hỏi “tăng bao nhiêu?”; từ khoá BOYLE.",
     "en": "The prediction “push in: pressure rises; pull out: pressure falls”; the question “how much?”; the keyword BOYLE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số – AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); phát xi lanh, yêu cầu “Block the end of the syringe and push the piston” (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the lesson, the objectives, digital skills and AI goals (slides 1–3); T hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T hands out syringes and says “Block the end of the syringe and push the piston” (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 9: Boyle's law.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 9: Định luật Boyle."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Block the end of the syringe and push the piston. What do you feel?",
        "Bịt đầu xi lanh và ấn pit-tông. Em cảm thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thử xi lanh theo cặp, cảm nhận lực đẩy của khí, chọn đáp án dự đoán; các đội giải ô chữ bằng tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; they try the syringe in pairs, feel the air pushing back and choose a prediction; teams solve the crossword in English.",
      "noi": [
       [
        "Listen and repeat: isothermal, isotherm, pressure gauge.",
        "Nghe và nhắc lại: isothermal, isotherm, pressure gauge."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một số học sinh mô tả cảm nhận bằng tiếng Anh ngắn (“The air pushes back”); đội đoán đúng từ khoá được thưởng điểm.",
      "en": "Some Ss describe what they feel in short English sentences (“The air pushes back”); the team that guesses the keyword gets bonus points.",
      "noi": [
       [
        "What happens to the pressure when the volume gets smaller?",
        "Áp suất thay đổi thế nào khi thể tích nhỏ đi?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: V giảm thì p tăng (giải thích bằng mô hình Bài 8), nhưng tăng bao nhiêu thì phải đo – dẫn vào bài, từ khoá BOYLE.",
      "en": "T concludes: when V decreases, p increases (explained by the model in Lesson 8), but to know by how much we must measure – this leads into the lesson and the keyword BOYLE.",
      "noi": [
       [
        "The pressure increases. But by how much? Let's measure it.",
        "Áp suất tăng. Nhưng tăng bao nhiêu? Cùng đo nhé."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Tìm hiểu thông số trạng thái và quá trình đẳng nhiệt (8 phút)",
     "en": "Activity 2.1. State variables and isothermal processes (8 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở. Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: guided questioning. Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Nêu được các thông số trạng thái p, V, T, dụng cụ đo và đơn vị SI; đổi đơn vị áp suất, thể tích; nêu được thế nào là quá trình, đẳng quá trình. Nêu được định nghĩa quá trình đẳng nhiệt; thiết kế phương án, lựa chọn dụng cụ và nêu các bước thí nghiệm thu thập số liệu p – V.",
     "en": "Name the state variables p, V, T, their instruments and SI units; convert units; say what a process and a constant-variable process are. Define an isothermal process; plan the experiment, choose apparatus and list the steps to collect p–V data."
    },
    "noiDung": {
     "vi": "Bảng thông số – kí hiệu – dụng cụ – đơn vị; đổi đơn vị (1 atm = 1,013·10⁵ Pa = 760 mmHg; 1 m³ = 1 000 lít…); áp suất trung bình; câu hỏi SGK tr.37 về bóng bay trong bóng mát – ngoài nắng. Định nghĩa đẳng nhiệt; vì sao phải nén chậm; Hình 9.4: xi lanh (ĐCNN 0,5 cm³), pit-tông, áp kế (ĐCNN 0,05·10⁵ Pa), giá đỡ; 3 bước tiến hành; an toàn – chính xác.",
     "en": "The table of variables, symbols, instruments, units; conversions; average pressure; the balloon in the shade and in the sun (page 37). The isothermal definition; why we compress slowly; Figure 9.4; 3 steps; safety and accuracy."
    },
    "sanPham": {
     "vi": "Bảng trong vở; bảng so sánh T₁ < T₂, V₁ < V₂, p₁ < p₂; đáp án câu hỏi nhanh. Định nghĩa trong vở; phương án thí nghiệm của nhóm (dụng cụ, các bước, phân công).",
     "en": "The table in notebooks; the comparison T₁ < T₂, V₁ < V₂, p₁ < p₂; the quick-question answer. The definition in notebooks; each group's plan (apparatus, steps, roles)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hỏi “Which quantities describe a gas? How do we measure them?” (slide 7), giao chép bảng và đổi đơn vị; slide 8: giao cặp điền bảng so sánh bóng bay. GV nêu định nghĩa và câu hỏi nhanh (slide 9); chiếu Hình 9.4 (slide 10), giao nhóm đề xuất các bước, phân công “one moves the piston, one reads, one records”.",
      "en": "T asks “Which quantities describe a gas? How do we measure them?” (slide 7) and asks Ss to copy the table and convert the units; slide 8: pairs fill in the balloon comparison table. T gives the definition and a quick question (slide 9); T shows Figure 9.4 (slide 10) and asks groups to suggest the steps and share the roles: “one moves the piston, one reads, one records”.",
      "noi": [
       [
        "Which quantities describe a gas? How do we measure them?",
        "Những đại lượng nào mô tả một lượng khí? Đo chúng bằng gì?"
       ],
       [
        "An isothermal process is a process at constant temperature.",
        "Quá trình đẳng nhiệt là quá trình nhiệt độ không đổi."
       ],
       [
        "One moves the piston, one reads the gauge, one records.",
        "Một bạn dịch pit-tông, một bạn đọc áp kế, một bạn ghi số liệu."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc SGK tr.37, trả lời về dụng cụ đo, đơn vị; làm phép đổi đơn vị bằng máy tính cầm tay; thảo luận cặp về bóng bay. Học sinh trả lời vì sao bơm xe đạp nóng khi bơm nhanh; nhóm thảo luận phương án, kiểm tra bộ dụng cụ thật.",
      "en": "Ss read page 37 of the textbook and answer questions about measuring instruments and units; they convert units with calculators; they discuss the balloons in pairs. Ss answer why a bicycle pump gets warm when you pump fast; groups discuss the plan and check the real apparatus.",
      "noi": [
       [
        "Convert one atmosphere into pascals.",
        "Đổi một atmôtphe ra pascal."
       ],
       [
        "Why does a bicycle pump get warm when you pump fast?",
        "Vì sao bơm xe đạp nóng lên khi bơm nhanh?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời nhanh bằng tiếng Anh (“one atmosphere is about one point oh one three times ten to the five pascals”); một cặp trình bày bảng so sánh. Đại diện nhóm trình bày các bước; lớp bổ sung lưu ý (đợi kim đứng yên, không nắm chặt xi lanh, kiểm tra ống nối).",
      "en": "Ss answer quickly in English (“one atmosphere is about one point oh one three times ten to the five pascals”); one pair presents the comparison table. A group member presents the steps; the class adds precautions (wait until the needle stops, do not hold the syringe tightly, check the connecting tube).",
      "noi": [
       [
        "Pressure, volume and temperature are state variables.",
        "Áp suất, thể tích và nhiệt độ là các thông số trạng thái."
       ],
       [
        "First, … Next, … Then, … Finally, …",
        "Đầu tiên, … Tiếp theo, … Sau đó, … Cuối cùng, …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: V, p, T là thông số trạng thái; khi cả ba cùng đổi thì khó nghiên cứu → giữ một thông số không đổi (đẳng quá trình). GV chốt phương án và lưu ý an toàn; giao đọc trước phiếu học tập (slide 12) cho tiết 2. Hết tiết 1.",
      "en": "T concludes: V, p and T are state variables; when all three change it is hard to study, so we keep one of them constant (a constant-variable process). T finalises the plan and the safety notes; Ss read the worksheet (slide 12) before period 2. End of period 1.",
      "noi": [
       [
        "To make it simple, we keep one state variable constant.",
        "Để đơn giản, ta giữ một thông số trạng thái không đổi."
       ],
       [
        "Move the piston slowly so that the temperature stays constant.",
        "Dịch pit-tông từ từ để nhiệt độ không đổi."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Thí nghiệm khảo sát sự phụ thuộc của áp suất vào thể tích (26 phút)",
     "en": "Activity 2.2. Experiment: how pressure depends on volume (26 min)"
    },
    "slide": [
     10,
     13
    ],
    "tiet": 1,
    "phut": 26,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), đàm thoại gợi mở, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), guided questioning, cooperative group learning. Techniques: group work, think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu được định nghĩa quá trình đẳng nhiệt; thiết kế phương án, lựa chọn dụng cụ và nêu các bước thí nghiệm thu thập số liệu p – V. Thực hiện thí nghiệm, thu thập và xử lí số liệu p – V; rút ra pV không đổi; đánh giá sai số; trung thực khi ghi số liệu.",
     "en": "Define an isothermal process; plan the experiment, choose apparatus and list the steps to collect p–V data. Do the experiment, collect and process p–V data; find that pV is constant; judge the errors; record data honestly."
    },
    "noiDung": {
     "vi": "Định nghĩa đẳng nhiệt; vì sao phải nén chậm; Hình 9.4: xi lanh (ĐCNN 0,5 cm³), pit-tông, áp kế (ĐCNN 0,05·10⁵ Pa), giá đỡ; 3 bước tiến hành; an toàn – chính xác. Bảng 9.1: pV = 3,0; 3,0; 3,0; 2,85; (pV)tb = 2,96; sai số tỉ đối ≈ 1,9%; phiếu học tập 5 lần đo; mô phỏng PhET Gases Intro (Laws, giữ T); video thí nghiệm với xi lanh – áp kế.",
     "en": "The isothermal definition; why we compress slowly; Figure 9.4; 3 steps; safety and accuracy. Table 9.1: pV = 3.0, 3.0, 3.0, 2.85; mean 2.96; error ≈ 1.9%; the 5-reading worksheet; PhET Gases Intro (Laws, constant T); the syringe–gauge video."
    },
    "sanPham": {
     "vi": "Định nghĩa trong vở; phương án thí nghiệm của nhóm (dụng cụ, các bước, phân công). Bảng tính pV của Bảng 9.1; phiếu học tập có 5 cặp p, V của nhóm, hàng p/V và pV; kết luận “pV gần như không đổi”.",
     "en": "The definition in notebooks; each group's plan (apparatus, steps, roles). pV for Table 9.1; each group's worksheet with 5 pairs of p and V; the conclusion “pV is almost constant”."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu định nghĩa và câu hỏi nhanh (slide 9); chiếu Hình 9.4 (slide 10), giao nhóm đề xuất các bước, phân công “one moves the piston, one reads, one records”. GV giao tính pV cho Bảng 9.1 (slide 11, 8 phút); sau đó các nhóm làm thí nghiệm theo phiếu (slide 12, 15 phút). Nhóm thiếu dụng cụ dùng thí nghiệm ảo hoặc video (slide 13, thêm).",
      "en": "T gives the definition and a quick question (slide 9); T shows Figure 9.4 (slide 10) and asks groups to suggest the steps and share the roles: “one moves the piston, one reads, one records”. T asks Ss to calculate pV for Table 9.1 (slide 11, 8 minutes); then the groups do the experiment following the worksheet (slide 12, 15 minutes). Groups without apparatus use the virtual lab or the video (slide 13, extra).",
      "noi": [
       [
        "An isothermal process is a process at constant temperature.",
        "Quá trình đẳng nhiệt là quá trình nhiệt độ không đổi."
       ],
       [
        "One moves the piston, one reads the gauge, one records.",
        "Một bạn dịch pit-tông, một bạn đọc áp kế, một bạn ghi số liệu."
       ],
       [
        "Calculate p times V for each row. What do you notice?",
        "Tính tích p nhân V ở mỗi hàng. Em nhận thấy gì?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh trả lời vì sao bơm xe đạp nóng khi bơm nhanh; nhóm thảo luận phương án, kiểm tra bộ dụng cụ thật. Nhóm tính pV, trả lời câu hỏi lần 4; làm thí nghiệm, dịch pit-tông từ từ, ghi 5 cặp số; GV đi quanh lớp kiểm tra ống nối, cách đọc áp kế.",
      "en": "Ss answer why a bicycle pump gets warm when you pump fast; groups discuss the plan and check the real apparatus. Groups calculate pV and answer the question about reading 4; they do the experiment, move the piston slowly and record 5 pairs of readings; T moves around checking the connecting tubes and how Ss read the gauge.",
      "noi": [
       [
        "Why does a bicycle pump get warm when you pump fast?",
        "Vì sao bơm xe đạp nóng lên khi bơm nhanh?"
       ],
       [
        "Wait until the needle stops, then read the gauge.",
        "Đợi kim đứng yên rồi mới đọc áp kế."
       ],
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày các bước; lớp bổ sung lưu ý (đợi kim đứng yên, không nắm chặt xi lanh, kiểm tra ống nối). Đại diện nhóm đọc số liệu và cho biết hàng nào gần như không đổi (pV); nhóm dùng mô phỏng báo cáo tích p × bề rộng.",
      "en": "A group member presents the steps; the class adds precautions (wait until the needle stops, do not hold the syringe tightly, check the connecting tube). Groups read out their data and say which row stays almost constant (pV); groups using the simulation report the product p × width.",
      "noi": [
       [
        "First, … Next, … Then, … Finally, …",
        "Đầu tiên, … Tiếp theo, … Sau đó, … Cuối cùng, …"
       ],
       [
        "Which row stays almost the same?",
        "Hàng nào gần như không đổi?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt phương án và lưu ý an toàn; giao đọc trước phiếu học tập (slide 12) cho tiết 2. Hết tiết 1. GV chốt: trong quá trình đẳng nhiệt, tích pV không đổi; sai lệch nhỏ do sai số đọc và rò khí. Giao nhập số liệu vào bảng tính chung.",
      "en": "T finalises the plan and the safety notes; Ss read the worksheet (slide 12) before period 2. End of period 1. T concludes: in an isothermal process the product pV is constant; small differences come from reading errors and air leaks. Ss enter their data into the shared spreadsheet.",
      "noi": [
       [
        "Move the piston slowly so that the temperature stays constant.",
        "Dịch pit-tông từ từ để nhiệt độ không đổi."
       ],
       [
        "The product pV is almost constant. The small differences are measurement errors.",
        "Tích pV gần như không đổi. Chênh lệch nhỏ là do sai số đo."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Phát biểu định luật Boyle, vẽ đường đẳng nhiệt (14 phút)",
     "en": "Activity 2.3. Boyle's law and isotherms (14 min)"
    },
    "slide": [
     14,
     18
    ],
    "tiet": 1,
    "phut": 14,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual aids, modelling (graphs), cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được nội dung và biểu thức định luật Boyle; giải thích bằng mô hình động học phân tử; mô tả đường đẳng nhiệt trong các hệ toạ độ; vận dụng p₁V₁ = p₂V₂. Tổ chức, lưu số liệu trên bảng tính để vẽ đồ thị (1.3.NC1a); xử lí sự cố kĩ thuật khi đo (5.1.NC1a); cộng tác viết báo cáo trực tuyến (2.4.NC1a); trình bày quy trình khớp hàm của AI và mô tả hệ thống đo thông minh (NLc, NLd).",
     "en": "State Boyle's law and its formula; explain it with the kinetic model; describe isotherms on different axes; use p₁V₁ = p₂V₂. Organise data in a spreadsheet (1.3.NC1a); fix measuring problems (5.1.NC1a); write a shared report (2.4.NC1a); explain AI curve fitting and describe a smart measuring system (NLc, NLd)."
    },
    "noiDung": {
     "vi": "pV = hằng số, p₁V₁ = p₂V₂; giải thích phân tử; đường đẳng nhiệt (p, V) là hypebol, (p, 1/V) là đường thẳng qua O (đồ thị số liệu Bảng 9.1), (p, T) vuông góc trục OT; ví dụ SGK tr.39: V₂ = 8 L. Cột V, p, pV, 1/V; bảng sự cố – cách xử lí; tài liệu chung; khớp hàm số liệu Bảng 9.1: p = 2,93/V, R² ≈ 0,99, luỹ thừa b ≈ −0,93; sơ đồ khối cảm biến → xử lí → hiển thị.",
     "en": "pV = constant, p₁V₁ = p₂V₂; the molecular explanation; isotherms on (p, V), (p, 1/V) with Table 9.1 data, and (p, T); the example on page 39: V₂ = 8 L. V, p, pV, 1/V columns; problems and fixes; a shared document; fitting Table 9.1: p = 2.93/V, R² ≈ 0.99, power b ≈ −0.93; block diagram sensor → processing → display."
    },
    "sanPham": {
     "vi": "Định luật và biểu thức trong vở; phác hoạ 3 đồ thị; lời giải ví dụ 3 bước (8 L); đáp án các câu hỏi nhanh. Tệp bảng tính của nhóm có đồ thị và đường xu hướng; tài liệu báo cáo chung đã chia sẻ; sơ đồ khối hệ thống đo.",
     "en": "The law and formula in notebooks; sketches of the 3 graphs; the 3-step solution (8 L); quick-question answers. Each group's spreadsheet with a graph and trendline; the shared report; the block diagram."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV yêu cầu học sinh phát biểu quy luật từ số liệu, chuẩn hoá thành định luật (slide 14); chiếu đường đẳng nhiệt và đồ thị p – 1/V (slide 15); giao giải ví dụ (slide 16). GV hướng dẫn tổ chức dữ liệu và đặt tên tệp (slide 17), nêu các tình huống sự cố; slide 18: thao tác chèn biểu đồ điểm, đường xu hướng luỹ thừa, hiện phương trình và R².",
      "en": "T asks Ss to state the rule from their data and then gives the standard statement of the law (slide 14); T shows the isotherms and the p–1/V graph (slide 15); T asks Ss to solve the worked example (slide 16). T shows how to organise the data and name the file (slide 17) and describes possible problems; slide 18: T shows how to insert a scatter chart and a power trendline and display the equation and R².",
      "noi": [
       [
        "Can you state the rule in your own words?",
        "Em hãy phát biểu quy luật bằng lời của mình."
       ],
       [
        "Insert a scatter chart, then add a power trendline.",
        "Chèn biểu đồ điểm rồi thêm đường xu hướng luỹ thừa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc to định luật, phác hoạ đồ thị; giải ví dụ cá nhân rồi so với bạn. Nhóm nhập số liệu của mình (hoặc Bảng 9.1), vẽ đồ thị, khớp hàm; phân công viết báo cáo trên tài liệu chung; trả lời vì sao số mũ ≈ −0,93 mà không đúng −1.",
      "en": "Ss read the law aloud and sketch the graphs; they solve the example individually and compare with a partner. Groups enter their own data (or Table 9.1), plot the graph and fit a curve; they share the work of writing the report in a shared document; they answer why the exponent is about −0.93 rather than exactly −1.",
      "noi": [
       [
        "Sketch the graph of p against V. Label both axes.",
        "Phác hoạ đồ thị p theo V. Ghi tên hai trục."
       ],
       [
        "Why is the exponent not exactly minus one?",
        "Vì sao số mũ không đúng bằng trừ một?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời “What two things must stay constant?”; một học sinh lên bảng giải ví dụ. Một nhóm chiếu đồ thị, đọc phương trình, R²; nhóm khác nêu một sự cố đã gặp và cách xử lí.",
      "en": "Ss answer “What two things must stay constant?”; one student solves the example on the board. One group shows its graph and reads the equation and R²; another group describes a problem they had and how they solved it.",
      "noi": [
       [
        "What two things must stay constant?",
        "Hai điều gì phải giữ không đổi?"
       ],
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải nhé."
       ],
       [
        "Read your equation and the R squared value.",
        "Đọc phương trình và giá trị R bình phương của nhóm em."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt định luật Boyle, hai điều kiện (khối lượng khí xác định, T không đổi), 3 bước giải bài; không bắt buộc đổi ra SI nếu hai vế cùng đơn vị. GV chốt: khớp hàm là kĩ thuật cơ bản AI dùng để tìm quy luật từ dữ liệu; kết quả phải kiểm chứng bằng vật lí; nhiều dữ liệu hơn thì khớp tốt hơn. Không có máy tính: vẽ trên giấy ô li.",
      "en": "T finalises Boyle's law, its two conditions (a fixed mass of gas, constant T) and the 3 steps for solving problems; it is not necessary to convert to SI units if both sides use the same units. T concludes: curve fitting is a basic technique AI uses to find patterns in data; the result must be checked with physics; more data gives a better fit. Without computers: plot on graph paper.",
      "noi": [
       [
        "p one V one equals p two V two, for a fixed mass of gas at constant temperature.",
        "p₁V₁ = p₂V₂ với một lượng khí xác định ở nhiệt độ không đổi."
       ],
       [
        "The computer finds a pattern, but physics tells us if it makes sense.",
        "Máy tính tìm ra quy luật, nhưng vật lí cho biết nó có hợp lí không."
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
     19,
     22
    ],
    "tiet": 2,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng định luật Boyle giải bài tập; luyện đọc đề và trả lời bằng tiếng Anh.",
     "en": "Use Boyle's law in problems; practise reading and answering in English."
    },
    "noiDung": {
     "vi": "3 câu trắc nghiệm (oxygen 3,22 kg); bóng 0,04 m³ → 192 kPa; bọt khí giếng 6 m → ≈ 1,58 lần; hộp quà (300 L; 0,5 atm; 12 L; 60 kPa; giảm 4·10⁵ Pa); 6 câu đúng/sai.",
     "en": "3 multiple-choice questions (oxygen 3.22 kg); the ball → 192 kPa; the bubble → ≈ 1.58 times; mystery boxes (300 L; 0.5 atm; 12 L; 60 kPa; falls by 4×10⁵ Pa); 6 true/false statements."
    },
    "sanPham": {
     "vi": "Lời giải bài tập SGK tr.40; đáp án trên thẻ, bảng con; điểm các đội.",
     "en": "Solutions to the page 40 problems; answer cards and mini whiteboards; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trắc nghiệm giơ thẻ (slide 19); giao bài 1 cá nhân, bài 2 theo cặp (slide 20); hộp quà viết đáp số lên bảng con (slide 21); đúng/sai 20 giây/câu (slide 22).",
      "en": "T runs the multiple-choice quiz with answer cards (slide 19); Ss do problem 1 individually and problem 2 in pairs (slide 20); for the mystery boxes, teams write their answers on mini whiteboards (slide 21); true or false, 20 seconds per statement (slide 22).",
      "noi": [
       [
        "Hold up your card on three. One, two, three!",
        "Giơ thẻ khi thầy/cô đếm đến ba. Một, hai, ba!"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải vào vở, dùng máy tính cầm tay; các đội chọn hộp, thảo luận và viết đáp số.",
      "en": "Ss solve the problems in their notebooks using calculators; teams choose boxes, discuss and write their answers.",
      "noi": [
       [
        "Write your answer on the board with the unit.",
        "Viết đáp số kèm đơn vị lên bảng con."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng trình bày bài bọt khí (p₁ = p₀ + ρgh); đội trả lời bằng tiếng Anh được điểm thưởng.",
      "en": "A student presents the air-bubble problem on the board (p₁ = p₀ + ρgh); teams that answer in English get bonus points.",
      "noi": [
       [
        "At the bottom of the well, the pressure is the atmospheric pressure plus rho g h.",
        "Ở đáy giếng, áp suất bằng áp suất khí quyển cộng ρgh."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi hay gặp: quên cộng áp suất khí quyển; nhầm tỉ lệ thuận – nghịch; hai vế khác đơn vị.",
      "en": "T corrects common mistakes: forgetting to add the atmospheric pressure; mixing up direct and inverse proportion; using different units on the two sides.",
      "noi": [
       [
        "Almost right – check your units.",
        "Gần đúng rồi – kiểm tra lại đơn vị."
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
     "vi": "Giải thích hiện tượng thực tế liên quan đến quá trình đẳng nhiệt bằng định luật Boyle. Hệ thống kiến thức và từ vựng; giao báo cáo thực hành số và nhiệm vụ AI.",
     "en": "Explain real isothermal processes with Boyle's law. Sum up knowledge and vocabulary; give the digital practical report and the AI task."
    },
    "noiDung": {
     "vi": "Bơm xe đạp (bơm chậm), bình xịt khử trùng, lặn biển ở Phú Quốc (phải thở ra khi nổi lên); nhiệm vụ tìm thêm một ví dụ. Ghép thẻ 10 thuật ngữ; Ghi nhớ 4 ý; trả lời câu hỏi khởi động; nhiệm vụ về nhà (SBT, báo cáo thực hành số, khớp hàm số liệu nhóm, chuẩn bị Bài 10).",
     "en": "A bicycle pump, a disinfectant sprayer, scuba diving in Phu Quoc; find one more example. Match 10 terms; 4 key points; back to the warm-up; homework (workbook, digital report, fit the group's data, prepare Lesson 10)."
    },
    "sanPham": {
     "vi": "Bài trình bày 1 phút của học sinh về một ví dụ. Kết quả ghép thẻ; học sinh ghi nhiệm vụ về nhà.",
     "en": "Students' 1-minute talks about one example. Card-matching results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng ví dụ (slide 23), hỏi “Why must a diver not hold their breath while rising?”; giao tìm thêm ví dụ. GV mời học sinh ghép thẻ (slide 24) – kiểm tra nhanh các từ khoá của slide Từ vựng; chiếu tổng kết (slide 25), giao nhiệm vụ về nhà (slide 26).",
      "en": "T shows the table of examples (slide 23), asks “Why must a diver not hold their breath while rising?” and asks Ss to find more examples. T invites Ss to match the cards (slide 24) as a quick check of the key words from the vocabulary slide; T shows the summary (slide 25) and gives the homework (slide 26).",
      "noi": [
       [
        "Why must a diver not hold their breath while rising?",
        "Vì sao thợ lặn không được nín thở khi nổi lên?"
       ],
       [
        "Who wants to come to the board and match the cards?",
        "Em nào xung phong lên bảng ghép thẻ?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp 2 phút, chuẩn bị nói 1 phút. Học sinh ghép thẻ, đọc to thuật ngữ; trả lời “The volume is cut to one quarter. What happens to p?”.",
      "en": "Ss discuss in pairs for 2 minutes and prepare a 1-minute talk. Ss match the cards and read the terms aloud; they answer “The volume is cut to one quarter. What happens to p?”.",
      "noi": [
       [
        "Discuss with your partner, then share with the class.",
        "Thảo luận với bạn rồi chia sẻ với cả lớp."
       ],
       [
        "The volume is cut to one quarter. What happens to p?",
        "Thể tích giảm còn một phần tư. Áp suất thay đổi thế nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai học sinh trình bày ví dụ; lớp nhận xét đúng/sai về điều kiện đẳng nhiệt. Học sinh đọc phần Ghi nhớ và định luật Boyle bằng tiếng Anh.",
      "en": "Two Ss present their examples; the class says whether the isothermal condition is met. Ss read the summary box and state Boyle's law in English.",
      "noi": [
       [
        "Is the temperature really constant here? Why or why not?",
        "Ở đây nhiệt độ có thật sự không đổi không? Vì sao?"
       ],
       [
        "Can you state Boyle's law in English?",
        "Em phát biểu định luật Boyle bằng tiếng Anh được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: chỉ áp dụng định luật Boyle khi khối lượng khí xác định và nhiệt độ gần như không đổi; nhấn mạnh an toàn khi lặn. GV tổng kết, nhắc hạn nộp báo cáo nhóm trên tài liệu chung; chuẩn bị Bài 10. Định luật Charles; chào lớp (slide 27).",
      "en": "T concludes: Boyle's law applies only to a fixed mass of gas at almost constant temperature; T stresses safety when diving. T sums up and reminds Ss of the deadline for the group report in the shared document; Ss prepare Lesson 10 (Charles's law); T says goodbye (slide 27).",
      "noi": [
       [
        "As the diver rises, the pressure falls, so the air in the lungs expands.",
        "Khi thợ lặn nổi lên, áp suất giảm nên không khí trong phổi nở ra."
       ],
       [
        "To sum up, at constant temperature, p V is constant.",
        "Tóm lại, ở nhiệt độ không đổi, tích pV không đổi."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây thôi. Hẹn gặp lại."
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
    "vi": "Bài 9. Định luật Boyle",
    "en": "Lesson 9. Boyle's law"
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
      "vi": "Thời lượng: 2 tiết · Tuần 11–12 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 11–12 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 9: Boyle's law.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 9: Định luật Boyle."
    ],
    [
     "We will do an experiment with a syringe and a pressure gauge.",
     "Chúng ta sẽ làm thí nghiệm với xi lanh và áp kế."
    ],
    [
     "Then we will find the rule between pressure and volume.",
     "Sau đó ta tìm quy luật giữa áp suất và thể tích."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 37, please.",
     "Các em mở sách trang 37."
    ],
    [
     "Sit in your practical groups.",
     "Các em ngồi theo nhóm thực hành."
    ]
   ],
   "tu": [
    [
     "Boyle's law",
     "/ˈbɔɪlz lɔː/",
     "định luật Boyle"
    ],
    [
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
    ],
    [
     "syringe",
     "/sɪˈrɪndʒ/",
     "xi lanh, ống tiêm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 3 tiết (Phụ lục III: tuần 11–12, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Thông số trạng thái, II.1 Quá trình đẳng nhiệt, II.2 dụng cụ và cách tiến hành thí nghiệm (slide 4–10). Tiết 2: xử lí Bảng 9.1, các nhóm làm thí nghiệm theo phiếu học tập, II.3 Định luật Boyle, đường đẳng nhiệt, ví dụ (slide 11–16, trong đó slide 13 là góc thí nghiệm thêm). Tiết 3: năng lực số/AI, luyện tập, vận dụng, củng cố (slide 17–26). Bài soạn gộp hai bộ PowerPoint: KGV (câu hỏi SGK có trả lời, phiếu học tập, bài tập SGK) và PPTVL 12 (bảng đơn vị, Bảng 9.1 có số liệu, trắc nghiệm, trả lời ngắn)."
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
       "vi": "**Kiến thức:** Thực hiện được thí nghiệm khảo sát và nêu được định luật Boyle: khi giữ không đổi nhiệt độ của một khối lượng khí xác định thì áp suất gây ra bởi khí tỉ lệ nghịch với thể tích của nó.",
       "en": "**Knowledge:** Do an experiment and state Boyle's law: for a fixed mass of gas at constant temperature, the pressure of the gas is inversely proportional to its volume."
      },
      {
       "vi": "**Kiến thức:** Vận dụng định luật Boyle để giải bài tập và giải thích hiện tượng thực tế liên quan đến quá trình đẳng nhiệt.",
       "en": "**Knowledge:** Use Boyle's law to solve problems and explain real phenomena of isothermal processes."
      },
      {
       "vi": "**Năng lực:** Thiết kế phương án, lựa chọn dụng cụ, thực hiện thí nghiệm thu thập dữ liệu về mối quan hệ giữa p và V.",
       "en": "**Skills:** Plan, choose apparatus and do an experiment to collect data on how p and V are related."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động nghiên cứu tài liệu; trung thực, trách nhiệm khi ghi chép, báo cáo số liệu thực nghiệm.",
       "en": "**Attitudes:** Study hard and read actively; be honest and responsible when recording and reporting data."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Các thông số trạng thái của một lượng khí · II. Định luật Boyle (quá trình đẳng nhiệt, thí nghiệm, định luật, đường đẳng nhiệt)",
      "en": "Outline: I. The state variables of a gas · II. Boyle's law (isothermal process, experiment, the law, isotherms)"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "We will measure pressure and volume, and find that pressure times volume stays the same.",
     "Ta sẽ đo áp suất và thể tích, và thấy tích của chúng không đổi."
    ],
    [
     "Please record your data honestly.",
     "Các em hãy ghi số liệu trung thực."
    ]
   ],
   "hoiGV": [
    [
     "What does “inversely proportional” mean?",
     "“Tỉ lệ nghịch” nghĩa là gì?",
     "When one doubles, the other halves (đại lượng này tăng 2 lần thì đại lượng kia giảm 2 lần)."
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
     "inversely proportional",
     "/ˌɪnvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ],
    [
     "isothermal",
     "/ˌaɪsəˈθɜːml/",
     "đẳng nhiệt"
    ],
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu, số liệu"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ. Nội dung hai mục lớn theo PowerPoint KGV và PPTVL 12."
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
         "vi": "1.3.NC1a",
         "en": "1.3.NC1a"
        },
        {
         "vi": "Tổ chức, lưu trữ số liệu p, V trên bảng tính để vẽ đồ thị đẳng nhiệt.",
         "en": "Organise and save the p, V data in a spreadsheet to plot the isotherm."
        }
       ],
       [
        {
         "vi": "5.1.NC1a",
         "en": "5.1.NC1a"
        },
        {
         "vi": "Đánh giá các vấn đề kĩ thuật khi dùng áp kế số hoặc thí nghiệm ảo; tìm cách xử lí sự cố để số liệu chính xác.",
         "en": "Judge technical problems with a digital pressure gauge or a virtual lab; fix them to get accurate data."
        }
       ],
       [
        {
         "vi": "2.4.NC1a",
         "en": "2.4.NC1a"
        },
        {
         "vi": "Đề xuất công cụ cộng tác trực tuyến (Google Docs, Padlet) để nhóm cùng phân tích và viết báo cáo thực hành.",
         "en": "Suggest online tools (Google Docs, Padlet) for the group to analyse data and write the practical report together."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Trình bày quy trình: thu thập p, V → thuật toán khớp hàm → đánh giá độ chính xác của đường đẳng nhiệt; dùng bảng tính tự động vẽ đồ thị.",
         "en": "Explain the process: collect p, V → curve-fitting algorithm → judge how well the isotherm fits; use a spreadsheet to plot automatically."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả hệ thống đo thông minh: cảm biến áp suất (đầu vào) → khối xử lí thuật toán → hiển thị đồ thị trạng thái khí.",
         "en": "Describe a smart measuring system: pressure sensor (input) → processing algorithm → graph of the gas state (output)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận thức khả năng của AI trong xử lí tập dữ liệu thực nghiệm lớn để tự động tìm ra quy luật vật lí (khớp hàm hypebol).",
      "en": "AI goal: see how AI can handle large sets of experimental data and find a physical law automatically (fitting a hyperbola)."
     }
    }
   ],
   "giang": [
    [
     "Today we put our data in a spreadsheet and let the computer find the best curve.",
     "Hôm nay ta đưa số liệu vào bảng tính và để máy tính tìm đường cong khớp nhất."
    ],
    [
     "We also learn how a smart sensor system works.",
     "Ta cũng tìm hiểu một hệ thống cảm biến thông minh hoạt động thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Can a computer find a law of physics by itself?",
     "Máy tính có tự tìm ra định luật vật lí không?",
     "It can find a good formula from data, but people must check it (nó tìm được công thức khớp dữ liệu, nhưng con người phải kiểm chứng)."
    ]
   ],
   "tu": [
    [
     "curve fitting",
     "/kɜːv ˈfɪtɪŋ/",
     "khớp hàm"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: slide 17 (1.3, 5.1, 2.4) và slide 18 (NLc, NLd); góc thí nghiệm slide 13."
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
        "Boyle's law",
        "định luật Boyle",
        "Boyle's law states that for a fixed mass of gas at constant temperature, pressure is inversely proportional to volume."
       ],
       [
        "isothermal process",
        "quá trình đẳng nhiệt",
        "An isothermal process is a change of state in which the thermodynamic temperature of the system remains constant."
       ],
       [
        "state variable",
        "thông số trạng thái",
        "The macroscopic state of an ideal gas is defined by state variables such as pressure, volume and temperature."
       ],
       [
        "fixed mass",
        "khối lượng xác định",
        "In this experiment, we investigate the relationship between pressure and volume for a fixed mass of gas."
       ],
       [
        "equilibrium state",
        "trạng thái cân bằng",
        "Once the gas settles, it reaches an equilibrium state in which its state variables are uniform throughout."
       ],
       [
        "inversely proportional",
        "tỉ lệ nghịch",
        "According to Boyle's law, the pressure of a gas is inversely proportional to its volume."
       ],
       [
        "isotherm",
        "đường đẳng nhiệt",
        "An isotherm is a curve on a pressure–volume graph representing a process at constant temperature."
       ],
       [
        "syringe",
        "xi lanh",
        "A sealed syringe is often used in laboratories to demonstrate changes in gas volume."
       ],
       [
        "piston",
        "pit-tông",
        "Pushing the piston inwards decreases the volume of the trapped air."
       ],
       [
        "pressure gauge",
        "áp kế",
        "A pressure gauge is attached to the apparatus to monitor the pressure of the gas inside."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Khi nhiệt độ không đổi, áp suất của một lượng khí xác định tỉ lệ nghịch với thể tích.”",
       "en": "Useful language: “At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume.”"
      },
      {
       "vi": "Mẫu câu: “Khi thể tích giảm một nửa thì áp suất tăng gấp đôi.”",
       "en": "Useful language: “When the volume is halved, the pressure doubles.”"
      },
      {
       "vi": "Mẫu câu: “Tích pV gần như không đổi, nên số liệu phù hợp với định luật Boyle.”",
       "en": "Useful language: “The product pV is almost constant, so the data agree with Boyle's law.”"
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
     "Listen and repeat: isothermal, isotherm, equilibrium, inversely proportional.",
     "Nghe và nhắc lại: isothermal, isotherm, equilibrium, inversely proportional."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “áp kế”?",
     "Từ nào có nghĩa là “áp kế”?",
     "Pressure gauge."
    ],
    [
     "What is the difference between “isothermal process” and “isotherm”?",
     "“Isothermal process” và “isotherm” khác nhau thế nào?",
     "An isothermal process is a change at constant temperature (quá trình); an isotherm is its curve on a graph (đường)."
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
     "isothermal",
     "/ˌaɪsəˈθɜːml/",
     "đẳng nhiệt"
    ],
    [
     "isotherm",
     "/ˈaɪsəθɜːm/",
     "đường đẳng nhiệt"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "(sự) cân bằng"
    ],
    [
     "inversely proportional",
     "/ˌɪnˈvɜːsli prəˈpɔːʃənl/",
     "tỉ lệ nghịch"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (isothermal /ˌaɪsəˈθɜːml/, isotherm, equilibrium); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt bài (cả 3 tiết); cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 24). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.9 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý phân biệt isothermal process (quá trình đẳng nhiệt) với isotherm (đường đẳng nhiệt)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Bịt đầu ống tiêm rồi ấn pit-tông",
    "en": "Period 1 · Activity 1. Warm-up: block the end of a syringe and push the plunger"
   },
   "tieu": {
    "vi": "Nén khí trong xi lanh: áp suất thay đổi thế nào?",
    "en": "Squeeze the air in a syringe: how does the pressure change?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Khởi động (SGK tr.37):** Khi thay đổi thể tích của một khối lượng khí xác định ở nhiệt độ không đổi thì áp suất khí thay đổi như thế nào?",
      "en": "**Warm-up (p.37):** When we change the volume of a fixed mass of gas at constant temperature, how does its pressure change?"
     }
    },
    {
     "p": {
      "vi": "**Thử ngay:** bịt đầu một xi lanh (không kim) bằng ngón tay, ấn pit-tông xuống rồi kéo lên. Em cảm thấy gì?",
      "en": "**Try it:** block the end of a syringe (no needle) with your finger, push the piston in and then pull it out. What do you feel?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi ấn pit-tông (thể tích khí giảm), em dự đoán áp suất khí",
       "en": "When you push the piston in (the volume gets smaller), you predict that the pressure"
      },
      "chon": [
       {
        "vi": "tăng.",
        "en": "rises."
       },
       {
        "vi": "giảm.",
        "en": "falls."
       },
       {
        "vi": "không đổi.",
        "en": "stays the same."
       },
       {
        "vi": "bằng 0.",
        "en": "becomes zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ngón tay bị đẩy mạnh hơn: áp suất tăng. Bài 8: mật độ phân tử tăng nên số va chạm lên thành tăng. Bài này tìm quy luật định lượng.",
       "en": "Your finger is pushed harder: the pressure rises. Lesson 8: more molecules per m³, so more hits on the walls. Today we find the exact rule."
      }
     }
    },
    {
     "p": {
      "vi": "**Em có biết?** Robert Boyle (1627–1691), nhà khoa học người Ireland, tìm ra mối liên hệ giữa áp suất và thể tích của chất khí.",
      "en": "**Did you know?** Robert Boyle (1627–1691), an Irish scientist, discovered how the pressure and volume of a gas are related."
     }
    }
   ],
   "giang": [
    [
     "Block the end of the syringe and push the piston. Can you feel the air push back?",
     "Bịt đầu xi lanh và ấn pit-tông. Em có thấy không khí đẩy lại không?"
    ],
    [
     "Smaller volume, bigger pressure. But how much bigger?",
     "Thể tích nhỏ hơn, áp suất lớn hơn. Nhưng lớn hơn bao nhiêu?"
    ],
    [
     "Robert Boyle answered this question more than three hundred years ago.",
     "Robert Boyle đã trả lời câu hỏi này hơn ba trăm năm trước."
    ]
   ],
   "hoiGV": [
    [
     "If you pull the piston out, what happens to the pressure?",
     "Nếu kéo pit-tông ra, áp suất thế nào?",
     "It falls; the finger is sucked in (giảm; ngón tay bị hút vào)."
    ]
   ],
   "lenh": [
    [
     "Try it with your partner, please.",
     "Thử cùng bạn bên cạnh nhé."
    ]
   ],
   "tu": [
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ],
    [
     "push in",
     "/pʊʃ ɪn/",
     "ấn vào"
    ],
    [
     "pull out",
     "/pʊl aʊt/",
     "kéo ra"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, câu hỏi “Khởi động (SGK tr.37)”; giới thiệu Robert Boyle theo PPTVL 12 (1627–1691). Nếu có xi lanh nhựa 50 mL, cho học sinh thử trực tiếp. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) trước khởi động; tiết 1 từ 41 lên 45 phút nên không phải cắt bớt hoạt động nào."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Bịt đầu ống tiêm rồi ấn pit-tông",
    "en": "Period 1 · Activity 1. Warm-up: block the end of a syringe and push the plunger"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "BOYLE",
      "hang": [
       {
        "dap": "BROWN",
        "vt": 0,
        "goiY": {
         "vi": "Tên chuyển động hỗn loạn của hạt khói trong không khí (Bài 8).",
         "en": "The name of the random motion of smoke particles in air (Lesson 8)."
        }
       },
       {
        "dap": "COLLISION",
        "vt": 1,
        "goiY": {
         "vi": "Phân tử khí … với thành bình gây ra áp suất.",
         "en": "Gas molecules make a … with the wall, and this causes pressure."
        }
       },
       {
        "dap": "SYRINGE",
        "vt": 1,
        "goiY": {
         "vi": "Xi lanh có vạch chia dùng để đọc thể tích khí.",
         "en": "A tube with a scale and a piston, used to read the gas volume."
        }
       },
       {
        "dap": "VOLUME",
        "vt": 2,
        "goiY": {
         "vi": "Thể tích – đơn vị SI là m³.",
         "en": "Its SI unit is m³."
        }
       },
       {
        "dap": "PRESSURE",
        "vt": 2,
        "goiY": {
         "vi": "Áp suất – đo bằng áp kế.",
         "en": "We measure it with a gauge."
        }
       }
      ],
      "loiKet": {
       "vi": "BOYLE – Robert Boyle, người tìm ra định luật về áp suất và thể tích của chất khí ở nhiệt độ không đổi.",
       "en": "BOYLE – Robert Boyle found the law of gas pressure and volume at constant temperature."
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
     "Answer in English to get two points.",
     "Trả lời bằng tiếng Anh được hai điểm."
    ]
   ],
   "hoiGV": [
    [
     "What is the keyword?",
     "Từ khoá là gì?",
     "BOYLE."
    ]
   ],
   "lenh": [
    [
     "Team two, choose a row.",
     "Đội hai chọn hàng."
    ]
   ],
   "tu": [
    [
     "collision",
     "/kəˈlɪʒn/",
     "va chạm"
    ],
    [
     "volume",
     "/ˈvɒljuːm/",
     "thể tích"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài; ôn Bài 8 và các dụng cụ, đại lượng sẽ dùng trong thí nghiệm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu thông số trạng thái và quá trình đẳng nhiệt",
    "en": "Period 1 · Activity 2.1. State variables and isothermal processes"
   },
   "tieu": {
    "vi": "I. Các thông số trạng thái của một lượng khí",
    "en": "I. The state variables of a gas"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một lượng khí đựng trong bình kín được xác định bởi khối lượng m, thể tích V, nhiệt độ T và áp suất p. Khi V, T, p không đổi, lượng khí ở **trạng thái cân bằng**; V, p, T gọi là các **thông số trạng thái**.",
      "en": "A gas in a closed container is described by its mass m, volume V, temperature T and pressure p. When V, T and p do not change, the gas is in **equilibrium**; V, p and T are its **state variables**."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thông số",
        "en": "Variable"
       },
       {
        "vi": "Kí hiệu",
        "en": "Symbol"
       },
       {
        "vi": "Dụng cụ đo (SGK tr.37)",
        "en": "Instrument (p.37)"
       },
       {
        "vi": "Đơn vị SI",
        "en": "SI unit"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nhiệt độ",
         "en": "Temperature"
        },
        {
         "vi": "T",
         "en": "T"
        },
        {
         "vi": "Nhiệt kế",
         "en": "Thermometer"
        },
        {
         "vi": "kelvin (K)",
         "en": "kelvin (K)"
        }
       ],
       [
        {
         "vi": "Áp suất",
         "en": "Pressure"
        },
        {
         "vi": "p",
         "en": "p"
        },
        {
         "vi": "Áp kế",
         "en": "Pressure gauge"
        },
        {
         "vi": "pascal (Pa)",
         "en": "pascal (Pa)"
        }
       ],
       [
        {
         "vi": "Thể tích",
         "en": "Volume"
        },
        {
         "vi": "V",
         "en": "V"
        },
        {
         "vi": "Thước đo kích thước bình rồi tính V (hoặc vạch chia xi lanh)",
         "en": "A ruler to measure the box, then calculate V (or the syringe scale)"
        },
        {
         "vi": "mét khối (m³)",
         "en": "cubic metre (m³)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Đổi đơn vị:** 1 atm = 1,013·10⁵ Pa = 760 mmHg; 1 mmHg ≈ 133,3 Pa; 1 bar = 10⁵ Pa; 1 m³ = 1 000 lít; 1 dm³ = 1 lít; 1 cm³ = 0,001 lít.",
      "en": "**Unit conversions:** 1 atm = 1.013×10⁵ Pa = 760 mmHg; 1 mmHg ≈ 133.3 Pa; 1 bar = 10⁵ Pa; 1 m³ = 1 000 litres; 1 dm³ = 1 litre; 1 cm³ = 0.001 litre."
     }
    },
    {
     "p": {
      "vi": "**Chú ý:** phân tử khí chuyển động hỗn loạn nên số va chạm lên thành thay đổi theo thời gian; áp suất là **áp suất trung bình**.",
      "en": "**Note:** gas molecules move randomly, so the number of hits on the wall changes all the time; the pressure is an **average pressure**."
     }
    }
   ],
   "giang": [
    [
     "Three quantities describe the state of a gas: volume, pressure and temperature.",
     "Ba đại lượng mô tả trạng thái của chất khí: thể tích, áp suất và nhiệt độ."
    ],
    [
     "We measure temperature with a thermometer and pressure with a pressure gauge.",
     "Ta đo nhiệt độ bằng nhiệt kế và áp suất bằng áp kế."
    ],
    [
     "In SI units: kelvin, pascal and cubic metre.",
     "Đơn vị SI: kelvin, pascal và mét khối."
    ]
   ],
   "hoiGV": [
    [
     "How many pascals are there in one atmosphere?",
     "Một atmôtphe bằng bao nhiêu pascal?",
     "About 1.013 × 10⁵ Pa."
    ],
    [
     "How many litres are there in one cubic metre?",
     "Một mét khối bằng bao nhiêu lít?",
     "1 000 litres."
    ]
   ],
   "lenh": [
    [
     "Copy the table into your notebook.",
     "Chép bảng vào vở."
    ]
   ],
   "tu": [
    [
     "state variable",
     "/steɪt ˈveəriəbl/",
     "thông số trạng thái"
    ],
    [
     "equilibrium",
     "/ˌiːkwɪˈlɪbriəm/",
     "cân bằng"
    ],
    [
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ],
    [
     "pascal",
     "/ˈpæskl/",
     "pascal (Pa)"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở · Kĩ thuật: đặt câu hỏi. — Theo PowerPoint KGV (Câu 1, 2; câu hỏi SGK tr.37 về dụng cụ và đơn vị SI) và PPTVL 12 (bảng đại lượng – kí hiệu – đơn vị, bảng đổi đơn vị, chú ý áp suất trung bình). PPTVL 12 ghi đơn vị nhiệt độ “độ C” ở phần lời giải – sai với hệ SI, bài giảng dùng K như KGV. 1 mmHg = 133,32 Pa (PPTVL 12) được làm tròn 133,3 Pa."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu thông số trạng thái và quá trình đẳng nhiệt",
    "en": "Period 1 · Activity 2.1. State variables and isothermal processes"
   },
   "tieu": {
    "vi": "Quá trình biến đổi trạng thái. Đẳng quá trình",
    "en": "Changes of state of a gas. Processes with one constant variable"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Lượng khí chuyển từ trạng thái 1 (p₁, V₁, T₁) sang trạng thái 2 (p₂, V₂, T₂) bằng **quá trình biến đổi trạng thái** (gọi tắt là quá trình).",
       "en": "A gas goes from state 1 (p₁, V₁, T₁) to state 2 (p₂, V₂, T₂) by a **process** (a change of state)."
      },
      {
       "vi": "Quá trình chỉ có hai thông số biến đổi, một thông số không đổi gọi là **đẳng quá trình** (đẳng nhiệt: T không đổi; đẳng áp: p không đổi…).",
       "en": "A process in which two variables change and one stays constant is a **constant-variable process** (isothermal: constant T; isobaric: constant p…)."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu hỏi (SGK tr.37):** So sánh các thông số trạng thái của không khí trong quả bóng bay đã bơm khi để trong bóng mát (1) và khi để ngoài nắng (2).",
      "en": "**Question (p.37):** Compare the state variables of the air in a blown-up balloon kept in the shade (1) and in the sun (2)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thông số",
        "en": "Variable"
       },
       {
        "vi": "Trong bóng mát",
        "en": "In the shade"
       },
       {
        "vi": "Ngoài nắng",
        "en": "In the sun"
       },
       {
        "vi": "So sánh",
        "en": "Compare"
       }
      ],
      "hang": [
       [
        {
         "vi": "Nhiệt độ",
         "en": "Temperature"
        },
        {
         "vi": "T₁",
         "en": "T₁"
        },
        {
         "vi": "T₂",
         "en": "T₂"
        },
        {
         "vi": "T₁ < T₂",
         "en": "T₁ < T₂"
        }
       ],
       [
        {
         "vi": "Thể tích",
         "en": "Volume"
        },
        {
         "vi": "V₁",
         "en": "V₁"
        },
        {
         "vi": "V₂",
         "en": "V₂"
        },
        {
         "vi": "V₁ < V₂",
         "en": "V₁ < V₂"
        }
       ],
       [
        {
         "vi": "Áp suất",
         "en": "Pressure"
        },
        {
         "vi": "p₁",
         "en": "p₁"
        },
        {
         "vi": "p₂",
         "en": "p₂"
        },
        {
         "vi": "p₁ < p₂",
         "en": "p₁ < p₂"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đẳng quá trình là quá trình trong đó",
       "en": "A constant-variable process is one in which"
      },
      "chon": [
       {
        "vi": "có một thông số trạng thái không đổi.",
        "en": "one state variable stays constant."
       },
       {
        "vi": "có hơn phân nửa số thông số trạng thái không đổi.",
        "en": "more than half of the state variables stay constant."
       },
       {
        "vi": "các thông số trạng thái đều biến đổi.",
        "en": "all the state variables change."
       },
       {
        "vi": "có ít nhất hai thông số trạng thái không đổi.",
        "en": "at least two state variables stay constant."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hai thông số biến đổi, một thông số không đổi.",
       "en": "Two variables change and one stays constant."
      }
     }
    }
   ],
   "giang": [
    [
     "In the sun, the air in the balloon gets hotter. It expands and its pressure rises.",
     "Ngoài nắng, không khí trong bóng nóng lên, nở ra và áp suất tăng."
    ],
    [
     "Here all three variables change. That is hard to study.",
     "Ở đây cả ba thông số đều thay đổi. Như vậy khó nghiên cứu."
    ],
    [
     "So we keep one variable constant and study the other two.",
     "Vì vậy ta giữ một thông số không đổi và nghiên cứu hai thông số còn lại."
    ]
   ],
   "hoiGV": [
    [
     "Why can a balloon left in the hot sun burst?",
     "Vì sao quả bóng để ngoài nắng gắt có thể bị nổ?",
     "The temperature and pressure of the air inside rise (nhiệt độ và áp suất khí bên trong tăng)."
    ]
   ],
   "lenh": [
    [
     "Fill in the comparison column with your partner.",
     "Cùng bạn điền cột so sánh."
    ]
   ],
   "tu": [
    [
     "process",
     "/ˈprəʊses/",
     "quá trình"
    ],
    [
     "balloon",
     "/bəˈluːn/",
     "bóng bay"
    ],
    [
     "shade",
     "/ʃeɪd/",
     "bóng mát"
    ],
    [
     "expand",
     "/ɪkˈspænd/",
     "nở ra, giãn nở"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Hình 9.2 trạng thái và quá trình; đẳng quá trình; câu hỏi SGK tr.37 về bóng bay, đáp án V₁ < V₂, T₁ < T₂, p₁ < p₂) và PPTVL 12 (bảng so sánh, lời giải; trắc nghiệm Câu 4 – đáp án A)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Tìm hiểu thông số trạng thái và quá trình đẳng nhiệt",
    "en": "Period 1 · Activity 2.1. State variables and isothermal processes"
   },
   "tieu": {
    "vi": "1. Quá trình đẳng nhiệt",
    "en": "1. The isothermal process"
   },
   "khoi": [
    {
     "p": {
      "vi": "Quá trình biến đổi trạng thái của một khối lượng khí xác định khi **nhiệt độ được giữ không đổi** gọi là **quá trình đẳng nhiệt** (chỉ p và V thay đổi).",
      "en": "A change of state of a fixed mass of gas at **constant temperature** is an **isothermal process** (only p and V change)."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Nếu giữ nhiệt độ của một khối khí không đổi, khi thay đổi thể tích thì áp suất thay đổi thế nào? → Làm thí nghiệm để tìm câu trả lời (tiết 2).",
      "en": "**Question:** If the temperature of a gas stays constant and we change its volume, how does its pressure change? → We do an experiment to find out (period 2)."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trường hợp nào gần với quá trình đẳng nhiệt nhất?",
       "en": "Which is closest to an isothermal process?"
      },
      "chon": [
       {
        "vi": "Đun nóng khí trong bình kín.",
        "en": "Heating a gas in a closed container."
       },
       {
        "vi": "Ấn pit-tông thật chậm để nén khí trong xi lanh.",
        "en": "Pushing a piston very slowly to compress the gas in a syringe."
       },
       {
        "vi": "Quả bóng bay đưa từ bóng mát ra nắng.",
        "en": "Moving a balloon from the shade into the sun."
       },
       {
        "vi": "Ấn pit-tông thật nhanh và mạnh.",
        "en": "Pushing a piston very fast and hard."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Nén chậm để khí kịp trao đổi nhiệt với môi trường, nhiệt độ gần như không đổi. Nén nhanh làm khí nóng lên.",
       "en": "Slow compression lets the gas exchange heat with the surroundings, so T stays almost constant. Fast compression warms the gas."
      }
     }
    }
   ],
   "giang": [
    [
     "Isothermal means the same temperature.",
     "Đẳng nhiệt nghĩa là nhiệt độ không đổi."
    ],
    [
     "We must move the piston slowly. If we push fast, the gas gets warmer.",
     "Phải dịch chuyển pit-tông từ từ. Nếu ấn nhanh, khí sẽ nóng lên."
    ]
   ],
   "hoiGV": [
    [
     "Why does a bicycle pump get warm when you pump fast?",
     "Vì sao bơm xe đạp nóng lên khi bơm nhanh?",
     "Fast compression does work on the gas and warms it (nén nhanh, khí nhận công và nóng lên)."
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
     "isothermal process",
     "/ˌaɪsəˈθɜːml ˈprəʊses/",
     "quá trình đẳng nhiệt"
    ],
    [
     "constant",
     "/ˈkɒnstənt/",
     "không đổi"
    ],
    [
     "compress",
     "/kəmˈpres/",
     "nén"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, mục II.1 Quá trình đẳng nhiệt. Câu hỏi về nén chậm chuẩn bị cho yêu cầu “dịch chuyển pit-tông từ từ” trong thí nghiệm."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm khảo sát sự phụ thuộc của áp suất vào thể tích",
    "en": "Period 1 · Activity 2.2. Experiment: how pressure depends on volume"
   },
   "tieu": {
    "vi": "2. Thí nghiệm: dụng cụ và cách tiến hành",
    "en": "2. Experiment: apparatus and method"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai09/thi-nghiem-boyle.svg",
        "w": 800,
        "h": 400,
        "alt": "Xi lanh có vạch chia đặt thẳng đứng trên giá đỡ, pit-tông ở trên; đáy xi lanh nối ống với áp kế; khí trong xi lanh",
        "chu": {
         "vi": "Bố trí thí nghiệm khảo sát quá trình đẳng nhiệt (theo Hình 9.4 SGK).",
         "en": "Set-up for studying an isothermal process (after textbook Figure 9.4)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Dụng cụ:** (1) xi lanh trong suốt, ĐCNN 0,5 cm³; (2) pit-tông có ống nối khí trong xi lanh với áp kế; (3) áp kế, ĐCNN 0,05·10⁵ Pa; (4) giá đỡ.",
          "en": "**Apparatus:** (1) a clear syringe, scale division 0.5 cm³; (2) a piston, with a tube joining the air to the gauge; (3) a pressure gauge, scale division 0.05×10⁵ Pa; (4) a stand."
         },
         {
          "vi": "**Bước 1:** bố trí như hình; kiểm tra ống nối kín.",
          "en": "**Step 1:** set up as shown; check that the tube does not leak."
         },
         {
          "vi": "**Bước 2:** ghi V và p ban đầu.",
          "en": "**Step 2:** record the starting V and p."
         },
         {
          "vi": "**Bước 3:** dịch chuyển pit-tông **từ từ**, đợi kim áp kế đứng yên rồi đọc V, p. Lặp lại để có ít nhất 4–5 cặp số liệu.",
          "en": "**Step 3:** move the piston **slowly**, wait until the needle stops, then read V and p. Repeat for at least 4–5 pairs of values."
         },
         {
          "vi": "**An toàn – chính xác:** không ấn quá vạch giới hạn của áp kế; không nắm chặt xi lanh bằng tay (làm khí nóng lên); mắt nhìn vuông góc với vạch chia.",
          "en": "**Safety and accuracy:** do not go past the gauge's maximum; do not hold the syringe tightly (your hand warms the gas); read the scale at eye level."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Here is our apparatus: a syringe, a piston, a pressure gauge and a stand.",
     "Đây là dụng cụ: xi lanh, pit-tông, áp kế và giá đỡ."
    ],
    [
     "Move the piston slowly. Wait for the needle to stop before you read.",
     "Dịch chuyển pit-tông từ từ. Đợi kim đứng yên rồi mới đọc."
    ],
    [
     "Don't hold the syringe with your hand. Your hand is warm.",
     "Đừng cầm xi lanh bằng tay. Tay em ấm."
    ]
   ],
   "hoiGV": [
    [
     "Why do we wait before reading the gauge?",
     "Vì sao phải đợi rồi mới đọc áp kế?",
     "So the gas returns to room temperature and the needle is steady (để khí trở về nhiệt độ phòng, kim ổn định)."
    ],
    [
     "What happens to the data if the tube leaks?",
     "Nếu ống nối bị hở, số liệu sẽ thế nào?",
     "The mass of gas changes, so pV is not constant (khối lượng khí thay đổi, pV không còn không đổi)."
    ]
   ],
   "lenh": [
    [
     "Each group: one student moves the piston, one reads, one records.",
     "Mỗi nhóm: một bạn dịch pit-tông, một bạn đọc, một bạn ghi."
    ]
   ],
   "tu": [
    [
     "apparatus",
     "/ˌæpəˈreɪtəs/",
     "dụng cụ thí nghiệm"
    ],
    [
     "scale division",
     "/skeɪl dɪˈvɪʒn/",
     "độ chia nhỏ nhất"
    ],
    [
     "stand",
     "/stænd/",
     "giá đỡ"
    ],
    [
     "leak",
     "/liːk/",
     "rò, hở"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), đàm thoại gợi mở, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint PPTVL 12 (dụng cụ có ĐCNN, các bước) và KGV (Hoạt động SGK tr.38, phiếu học tập phần 1 – mô tả dụng cụ). Hình vẽ lại theo Hình 9.4. Nếu trường không có bộ thí nghiệm: dùng mô phỏng “Gas Properties” (PhET) chế độ giữ nhiệt độ không đổi, hoặc dùng số liệu Bảng 9.1 (slide sau). Hết tiết 1: các nhóm đọc trước phiếu học tập (slide 12)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm khảo sát sự phụ thuộc của áp suất vào thể tích",
    "en": "Period 1 · Activity 2.2. Experiment: how pressure depends on volume"
   },
   "tieu": {
    "vi": "Xử lí kết quả thí nghiệm (Bảng 9.1)",
    "en": "Processing the results (Table 9.1)"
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
           "vi": "V (đơn vị như SGK)",
           "en": "V (units as in the book)"
          },
          {
           "vi": "p (10⁵ Pa)",
           "en": "p (10⁵ Pa)"
          },
          {
           "vi": "pV",
           "en": "pV"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "3,0",
            "en": "3.0"
           },
           {
            "vi": "1,0",
            "en": "1.0"
           },
           {
            "vi": "3,0",
            "en": "3.0"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "2,5",
            "en": "2.5"
           },
           {
            "vi": "1,2",
            "en": "1.2"
           },
           {
            "vi": "3,0",
            "en": "3.0"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "2,0",
            "en": "2.0"
           },
           {
            "vi": "1,5",
            "en": "1.5"
           },
           {
            "vi": "3,0",
            "en": "3.0"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "1,5",
            "en": "1.5"
           },
           {
            "vi": "1,9",
            "en": "1.9"
           },
           {
            "vi": "2,85",
            "en": "2.85"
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
          "vi": "**1.** Tích pV gần như không đổi (≈ 3,0).",
          "en": "**1.** The product pV is almost constant (≈ 3.0)."
         },
         {
          "vi": "**2.** Đồ thị p theo V: một đường cong, V tăng thì p giảm (hypebol – slide 15).",
          "en": "**2.** The graph of p against V is a curve: as V increases, p decreases (a hyperbola – slide 15)."
         },
         {
          "vi": "**3.** Trong quá trình đẳng nhiệt của một lượng khí xác định, tích của áp suất và thể tích không đổi.",
          "en": "**3.** In an isothermal process of a fixed mass of gas, the product of pressure and volume stays constant."
         },
         {
          "vi": "**Sai số:** (pV)tb = 2,96; sai lệch trung bình 0,056 → sai số tỉ đối ≈ 1,9%.",
          "en": "**Error:** mean pV = 2.96; mean deviation 0.056 → percentage error ≈ 1.9%."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở lần 4, pV = 2,85 hơi nhỏ hơn. Nguyên nhân hợp lí nhất là",
       "en": "In trial 4, pV = 2.85 is a little smaller. The most likely reason is"
      },
      "chon": [
       {
        "vi": "định luật Boyle sai.",
        "en": "Boyle's law is wrong."
       },
       {
        "vi": "sai số đọc áp kế (ĐCNN 0,05·10⁵ Pa) hoặc khí bị rò nhẹ.",
        "en": "a reading error on the gauge (division 0.05×10⁵ Pa) or a small leak."
       },
       {
        "vi": "nhiệt độ phòng giảm xuống 0 K.",
        "en": "the room cooled to 0 K."
       },
       {
        "vi": "thể tích không đổi.",
        "en": "the volume did not change."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Nếu p = 2,0 thì pV = 3,0: chỉ cần đọc lệch 0,1·10⁵ Pa (2 vạch chia của áp kế). Rò khí làm khối lượng khí giảm nên pV giảm.",
       "en": "If p were 2.0, pV would be 3.0: a reading error of only 0.1×10⁵ Pa (two gauge divisions). A leak lowers the mass of gas, so pV drops."
      }
     }
    }
   ],
   "giang": [
    [
     "Multiply p by V in each trial. What do you notice?",
     "Nhân p với V ở mỗi lần đo. Em nhận thấy gì?"
    ],
    [
     "The product is almost the same: about three.",
     "Tích gần như bằng nhau: khoảng ba."
    ],
    [
     "The small difference comes from measurement errors.",
     "Chênh lệch nhỏ là do sai số phép đo."
    ]
   ],
   "hoiGV": [
    [
     "Volume halves from 3.0 to 1.5. What happens to the pressure?",
     "Thể tích giảm một nửa từ 3,0 xuống 1,5. Áp suất thế nào?",
     "It almost doubles: 1.0 → 1.9 (gần gấp đôi)."
    ],
    [
     "How can we make the data more accurate?",
     "Làm sao cho số liệu chính xác hơn?",
     "Move slowly, wait, check leaks, repeat and take the mean (dịch chậm, đợi, kiểm tra hở, đo nhiều lần lấy trung bình)."
    ]
   ],
   "lenh": [
    [
     "Calculate pV for every row.",
     "Tính pV cho từng hàng."
    ]
   ],
   "tu": [
    [
     "product",
     "/ˈprɒdʌkt/",
     "tích (phép nhân)"
    ],
    [
     "trial",
     "/ˈtraɪəl/",
     "lần đo"
    ],
    [
     "percentage error",
     "/pəˈsentɪdʒ ˈerə(r)/",
     "sai số tỉ đối"
    ]
   ],
   "meo": "Số liệu Bảng 9.1 theo PowerPoint PPTVL 12 (cột V ghi “m³” trong tệp – có thể lỗi chữ; giữ số, ghi “đơn vị như SGK”, thầy đối chiếu SGK). Lời giải 3 yêu cầu theo PPTVL 12: pV = 3,0; 3,0; 3,0; 2,85. Đã tính: trung bình 2,9625; sai lệch tuyệt đối trung bình 0,05625; tỉ đối 1,9%."
  },
  {
   "phut": 15,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm khảo sát sự phụ thuộc của áp suất vào thể tích",
    "en": "Period 1 · Activity 2.2. Experiment: how pressure depends on volume"
   },
   "tieu": {
    "vi": "Phiếu học tập: số liệu của nhóm em",
    "en": "Worksheet: your group's data"
   },
   "khoi": [
    {
     "p": {
      "vi": "Kéo (hoặc ấn) thật chậm pit-tông, ghi lại 5 cặp giá trị p, V; tính p/V và pV.",
      "en": "Move the piston very slowly, record 5 pairs of p and V; calculate p/V and pV."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Lần 1",
        "en": "Trial 1"
       },
       {
        "vi": "Lần 2",
        "en": "Trial 2"
       },
       {
        "vi": "Lần 3",
        "en": "Trial 3"
       },
       {
        "vi": "Lần 4",
        "en": "Trial 4"
       },
       {
        "vi": "Lần 5",
        "en": "Trial 5"
       }
      ],
      "hang": [
       [
        {
         "vi": "V (cm³)",
         "en": "V (cm³)"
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
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "p (10⁵ Pa)",
         "en": "p (10⁵ Pa)"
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
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "p/V",
         "en": "p/V"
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
        },
        {
         "vi": "…",
         "en": "…"
        }
       ],
       [
        {
         "vi": "pV",
         "en": "pV"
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
       "vi": "Hàng nào gần như không đổi: p/V hay pV? Rút ra kết luận.",
       "en": "Which row is almost constant: p/V or pV? Draw a conclusion."
      },
      {
       "vi": "Vẽ đồ thị p – V (và p – 1/V) bằng bảng tính; tính (pV)tb và sai số tỉ đối.",
       "en": "Plot p – V (and p – 1/V) with a spreadsheet; find the mean pV and the percentage error."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Now it's your turn. Take five readings in your group.",
     "Bây giờ đến lượt các em. Mỗi nhóm đo năm lần."
    ],
    [
     "Check which row stays the same: p over V, or p times V.",
     "Kiểm tra hàng nào không đổi: p chia V hay p nhân V."
    ]
   ],
   "hoiGV": [
    [
     "Your p/V changes a lot but pV stays almost the same. What does it tell you?",
     "p/V thay đổi nhiều nhưng pV gần như không đổi. Điều đó cho biết gì?",
     "p is inversely proportional to V (p tỉ lệ nghịch với V)."
    ]
   ],
   "lenh": [
    [
     "Record your data honestly, even if it looks strange.",
     "Ghi số liệu trung thực, kể cả khi trông lạ."
    ],
    [
     "Type your data into the shared spreadsheet.",
     "Nhập số liệu vào bảng tính chung."
    ]
   ],
   "tu": [
    [
     "worksheet",
     "/ˈwɜːkʃiːt/",
     "phiếu học tập"
    ],
    [
     "reading",
     "/ˈriːdɪŋ/",
     "số đọc"
    ],
    [
     "record",
     "/rɪˈkɔːd/",
     "ghi lại"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Phiếu học tập” (bảng 5 lần đo với hàng p/V, pV và yêu cầu vẽ đồ thị). Nhóm không có dụng cụ: lấy số liệu từ mô phỏng. Bảng điền này dùng tiếp cho hoạt động năng lực số (slide 17) – trung thực khi ghi số liệu (phẩm chất theo Phụ lục I)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Thí nghiệm khảo sát sự phụ thuộc của áp suất vào thể tích",
    "en": "Period 1 · Activity 2.2. Experiment: how pressure depends on volume"
   },
   "tieu": {
    "vi": "Thí nghiệm ảo và video thật: nén khí đẳng nhiệt, đo p và V",
    "en": "Virtual lab and real video: compress a gas at constant temperature, measure p and V"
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
         "kiem": "19/12/2026: mở trên trang thật, áp kế chỉ 1,0·10⁵ Pa ở 30 cm³, 27 °C (pV = 3,00 J)",
         "ds": [
          {
           "vi": "Chọn Đẳng nhiệt, giữ t = 27 °C. Đặt V = 15, 20, 30, 40, 50 cm³.",
           "en": "Choose Isothermal and keep t = 27 °C. Set V = 15, 20, 30, 40 and 50 cm³."
          },
          {
           "vi": "Mỗi lần đọc p trên áp kế (độ chia nhỏ nhất 0,1·10⁵ Pa) và V trên thước (độ chia 1 cm³); ghi kèm sai số bằng nửa độ chia.",
           "en": "Each time read p on the gauge (smallest division 0.1×10⁵ Pa) and V on the scale (1 cm³); write each reading with an uncertainty of half a division."
          },
          {
           "vi": "Bấm Ghi số đo để lưu vào bảng của mô phỏng; nhập cùng số liệu vào bảng tính chung của nhóm.",
           "en": "Press Record reading to save it in the simulation's table, and type the same data into your group's shared spreadsheet."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Xi lanh – áp kế – đồ thị p-V (3D) (Góc Lý Tin)",
          "en": "Cylinder, pressure gauge and p–V graph (3D) (Góc Lý Tin)"
         },
         "url": "../mo-phong/vl12-xi-lanh-pv.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "26/12/2026: tệp mo-phong/vl12-xi-lanh-pv.html có trong kho, đã có trong mục Mô phỏng",
         "ds": [
          {
           "vi": "GV bấm ▶ Mở ngay trên slide, cho HS dự đoán trước khi thay đổi từng đại lượng.",
           "en": "T opens the simulation on the slide; Ss predict before each change."
          },
          {
           "vi": "HS nêu nhận xét và đối chiếu với kiến thức vừa học.",
           "en": "Ss describe what they see and compare it with what they have just learnt."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Thí nghiệm định luật Boyle với xi lanh và áp kế (video thật)",
          "en": "Demonstrating Boyle's law with a syringe and a pressure gauge (real video)"
         },
         "yt": "Nn08kwmPbcQ",
         "nguon": "YouTube – kênh UnitedScientific (nhà sản xuất thiết bị thí nghiệm), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Demonstrating Boyle’s law (EGA001)”, kênh UnitedScientific",
         "ds": [
          {
           "vi": "Đối chiếu dụng cụ với Hình 9.4 (slide 10): xi lanh có vạch chia, pit-tông, áp kế.",
           "en": "Compare the apparatus with Figure 9.4 (slide 10): a syringe with a scale, a piston, a pressure gauge."
          },
          {
           "vi": "Dừng video ở mỗi lần đọc; học sinh ghi V và p, tính pV.",
           "en": "Pause the video at each reading. Students record V and p and work out pV."
          },
          {
           "vi": "Nhận xét: V giảm thì p tăng, pV gần như không đổi.",
           "en": "Notice: as V decreases, p increases, and pV stays almost constant."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm định luật Boyle với xi lanh và áp kế (video thật)",
          "en": "Góc Lý Tin Real experiments: Demonstrating Boyle's law with a syringe and a pressure gauge (real video)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/Nn08kwmPbcQ",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video Nn08kwmPbcQ có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    },
    {
     "thiNghiem": {
      "ten": {
       "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Thí nghiệm kiểm tra định luật Boyle (tiếng Việt)",
       "en": "Góc Lý Tin Real experiments: Testing Boyle's law (Vietnamese)"
      },
      "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/i4CcQQil00k",
      "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
      "kiem": "26/12/2026: video i4CcQQil00k có trong thi-nghiem-thuc-te.js"
     }
    }
   ],
   "giang": [
    [
     "No apparatus? We can use a virtual lab and a real video.",
     "Không có dụng cụ? Ta dùng phòng thí nghiệm ảo và một video thật."
    ],
    [
     "Keep the temperature constant. Make the box narrower and read the pressure.",
     "Giữ nhiệt độ không đổi. Thu hẹp hộp và đọc áp suất."
    ],
    [
     "Multiply the pressure by the width each time. What do you notice?",
     "Mỗi lần nhân áp suất với bề rộng. Em nhận thấy gì?"
    ],
    [
     "In the video, pause at each reading and write down V and p.",
     "Trong video, dừng ở mỗi lần đọc và ghi lại V và p."
    ]
   ],
   "hoiGV": [
    [
     "Why can we use the width instead of the volume in the simulation?",
     "Vì sao trong mô phỏng có thể dùng bề rộng thay cho thể tích?",
     "The height and depth of the box do not change, so V is proportional to the width (chiều cao, chiều sâu không đổi nên V tỉ lệ với bề rộng)."
    ],
    [
     "Why do we wait before reading the pressure?",
     "Vì sao phải đợi rồi mới đọc áp suất?",
     "The reading jumps because pressure is an average of many hits (số đo dao động vì áp suất là giá trị trung bình)."
    ],
    [
     "What happens to p when V is halved?",
     "V giảm một nửa thì p thế nào?",
     "It doubles (tăng gấp đôi)."
    ]
   ],
   "lenh": [
    [
     "Write your prediction first.",
     "Ghi dự đoán trước."
    ],
    [
     "Record five pairs of values.",
     "Ghi năm cặp giá trị."
    ]
   ],
   "tu": [
    [
     "virtual lab",
     "/ˈvɜːtʃuəl læb/",
     "phòng thí nghiệm ảo"
    ],
    [
     "width",
     "/wɪdθ/",
     "bề rộng"
    ],
    [
     "handle",
     "/ˈhændl/",
     "tay cầm"
    ],
    [
     "pause",
     "/pɔːz/",
     "tạm dừng"
    ]
   ],
   "meo": "Slide thêm (rà soát 13/12/2026): phương án thay thế khi trường không đủ bộ thí nghiệm (Phụ lục I: thiết kế phương án, thu thập số liệu p – V) và gắn với năng lực số 5.1.NC1a (môi trường thí nghiệm ảo). Cần mạng: PhET “↗ Mở tab mới” hoặc mở trên slide; video “▶ Mở ngay trên slide”. Số liệu từ mô phỏng dùng tiếp cho bảng tính slide 17 và khớp hàm slide 18. Thiếu giờ: chỉ xem video, ghi 3 cặp số. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Phát biểu định luật Boyle, vẽ đường đẳng nhiệt",
    "en": "Period 1 · Activity 2.3. Boyle's law and isotherms"
   },
   "tieu": {
    "vi": "3. Định luật Boyle",
    "en": "3. Boyle's law"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "**Định luật Boyle:** Khi nhiệt độ của một khối lượng khí xác định được giữ không đổi thì áp suất gây ra bởi khí tỉ lệ nghịch với thể tích của nó.",
       "en": "**Boyle's law:** When the temperature of a fixed mass of gas is kept constant, the pressure of the gas is inversely proportional to its volume."
      },
      {
       "vi": "**pV = hằng số**  hay  **p₁V₁ = p₂V₂**",
       "en": "**pV = constant**  or  **p₁V₁ = p₂V₂**"
      }
     ]
    },
    {
     "p": {
      "vi": "**Giải thích bằng mô hình động học phân tử (Bài 8):** V giảm → mật độ phân tử tăng → số va chạm lên một đơn vị diện tích thành bình trong một giây tăng; T không đổi nên lực mỗi va chạm không đổi → p tăng đúng bằng số lần V giảm.",
      "en": "**Kinetic model explanation (Lesson 8):** V decreases → more molecules per m³ → more hits per m² of wall per second; T is constant, so each hit gives the same force → p rises by the same factor that V falls."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Định luật Boyle áp dụng cho quá trình mà",
       "en": "Boyle's law applies to a process in which"
      },
      "chon": [
       {
        "vi": "nhiệt độ của khối khí không đổi.",
        "en": "the temperature of the gas is constant."
       },
       {
        "vi": "khí đựng trong bình kín không giãn nở.",
        "en": "the gas is in a closed container that does not expand."
       },
       {
        "vi": "khối khí giãn nở tự do.",
        "en": "the gas expands freely."
       },
       {
        "vi": "khí không trao đổi nhiệt với bên ngoài.",
        "en": "the gas exchanges no heat with the outside."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Định luật Boyle: khối lượng khí xác định, nhiệt độ không đổi.",
       "en": "Boyle's law: fixed mass, constant temperature."
      }
     }
    }
   ],
   "giang": [
    [
     "Boyle's law: at constant temperature, p is inversely proportional to V.",
     "Định luật Boyle: ở nhiệt độ không đổi, p tỉ lệ nghịch với V."
    ],
    [
     "p one V one equals p two V two.",
     "p₁V₁ bằng p₂V₂."
    ],
    [
     "Remember the two conditions: a fixed mass of gas and a constant temperature.",
     "Nhớ hai điều kiện: khối lượng khí xác định và nhiệt độ không đổi."
    ]
   ],
   "hoiGV": [
    [
     "What two things must stay constant in Boyle's law?",
     "Trong định luật Boyle, hai đại lượng nào phải không đổi?",
     "The mass of gas and the temperature (khối lượng khí và nhiệt độ)."
    ],
    [
     "Do we have to use SI units in p₁V₁ = p₂V₂?",
     "Trong p₁V₁ = p₂V₂ có bắt buộc dùng đơn vị SI không?",
     "No, but p₁ and p₂ must have the same unit, V₁ and V₂ too (không, nhưng hai vế phải cùng đơn vị)."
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
     "fixed mass",
     "/fɪkst mæs/",
     "khối lượng xác định"
    ],
    [
     "constant temperature",
     "/ˈkɒnstənt ˈtemprətʃə(r)/",
     "nhiệt độ không đổi"
    ],
    [
     "state",
     "/steɪt/",
     "trạng thái"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan, mô hình hoá (đồ thị), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint KGV và PPTVL 12, mục “Định luật Boyle” và biểu thức p₁V₁ = p₂V₂; PPTVL 12 trắc nghiệm Câu 1 (đáp án A). Phần giải thích phân tử nối với Hoạt động tr.36 của Bài 8."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Phát biểu định luật Boyle, vẽ đường đẳng nhiệt",
    "en": "Period 1 · Activity 2.3. Boyle's law and isotherms"
   },
   "tieu": {
    "vi": "Đường đẳng nhiệt",
    "en": "Isotherms"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl12-b09-dang-nhiet.svg",
        "w": 560,
        "h": 330,
        "alt": "Hai đường hypebol trong hệ toạ độ p – V, đường T₂ nằm trên đường T₁; hai điểm 1 và 2 trên đường T₁ với p₁V₁ = p₂V₂",
        "chu": {
         "vi": "Hai đường đẳng nhiệt của cùng một lượng khí, T₂ > T₁.",
         "en": "Two isotherms of the same gas, T₂ > T₁."
        }
       },
       {
        "hinh": "vl12-bai09/do-thi-p-1v.svg",
        "w": 800,
        "h": 380,
        "alt": "Đồ thị p theo 1/V: bốn điểm số liệu Bảng 9.1 nằm sát đường thẳng qua gốc O, p = 2,93 · (1/V)",
        "chu": {
         "vi": "Số liệu Bảng 9.1 vẽ theo 1/V: các điểm nằm gần một đường thẳng qua gốc O.",
         "en": "Table 9.1 data plotted against 1/V: the points lie close to a straight line through O."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Đường biểu diễn sự biến thiên của p theo V khi T không đổi gọi là **đường đẳng nhiệt**. Trong hệ toạ độ (p, V): một nhánh **hypebol**.",
          "en": "The graph of p against V at constant T is an **isotherm**. On (p, V) axes it is one branch of a **hyperbola**."
         },
         {
          "vi": "Cùng một lượng khí, nhiệt độ khác nhau → đường đẳng nhiệt khác nhau; đường ở trên ứng với nhiệt độ cao hơn.",
          "en": "For the same gas, different temperatures give different isotherms; the higher curve is the hotter one."
         },
         {
          "vi": "**Câu hỏi tr.39:** p ~ 1/V nên đồ thị p theo 1/V là **đường thẳng đi qua gốc O**.",
          "en": "**Question p.39:** p ~ 1/V, so the graph of p against 1/V is a **straight line through the origin O**."
         },
         {
          "vi": "Trong hệ (p, T) hoặc (V, T): đường đẳng nhiệt là đường thẳng **vuông góc với trục OT**.",
          "en": "On (p, T) or (V, T) axes, an isotherm is a straight line **perpendicular to the T axis**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Trong hệ toạ độ (p, T), đường đẳng nhiệt là",
       "en": "On (p, T) axes, an isotherm is"
      },
      "chon": [
       {
        "vi": "đường thẳng vuông góc với trục OT.",
        "en": "a straight line perpendicular to the T axis."
       },
       {
        "vi": "đường thẳng kéo dài qua gốc toạ độ.",
        "en": "a straight line that passes through the origin when extended."
       },
       {
        "vi": "đường thẳng vuông góc với trục Op.",
        "en": "a straight line perpendicular to the p axis."
       },
       {
        "vi": "đường hypebol.",
        "en": "a hyperbola."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "T không đổi nên mọi điểm có cùng hoành độ T: đường thẳng vuông góc với trục OT.",
       "en": "T is constant, so every point has the same T: a line perpendicular to the T axis."
      }
     }
    }
   ],
   "giang": [
    [
     "On a p–V graph, an isotherm is a curve called a hyperbola.",
     "Trên đồ thị p–V, đường đẳng nhiệt là một đường cong gọi là hypebol."
    ],
    [
     "If we plot p against one over V, we get a straight line through the origin.",
     "Nếu vẽ p theo 1/V, ta được đường thẳng qua gốc toạ độ."
    ],
    [
     "A higher isotherm means a higher temperature.",
     "Đường đẳng nhiệt ở trên ứng với nhiệt độ cao hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why do scientists like to plot p against 1/V?",
     "Vì sao người ta thích vẽ p theo 1/V?",
     "A straight line is easier to check and to fit than a curve (đường thẳng dễ kiểm tra và khớp hơn đường cong)."
    ],
    [
     "At the same volume, which isotherm has the higher pressure?",
     "Ở cùng thể tích, đường đẳng nhiệt nào có áp suất lớn hơn?",
     "The higher one, T₂ (đường trên, T₂)."
    ]
   ],
   "lenh": [
    [
     "Sketch the three graphs: p–V, p–1/V and p–T.",
     "Phác hoạ ba đồ thị: p–V, p–1/V và p–T."
    ]
   ],
   "tu": [
    [
     "isotherm",
     "/ˈaɪsəθɜːm/",
     "đường đẳng nhiệt"
    ],
    [
     "hyperbola",
     "/haɪˈpɜːbələ/",
     "hypebol"
    ],
    [
     "origin",
     "/ˈɒrɪdʒɪn/",
     "gốc toạ độ"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Hình 9.5, 9.6; câu hỏi SGK tr.39 câu 1 có trả lời) và PPTVL 12 (đường đẳng nhiệt trong (p,V), các nhiệt độ khác nhau, trong (p,T) và (V,T) vuông góc trục OT; trắc nghiệm Câu 5, 6 – dựng lại vì mất kí hiệu trục). Hình dùng lại từ trang bài học."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Phát biểu định luật Boyle, vẽ đường đẳng nhiệt",
    "en": "Period 1 · Activity 2.3. Boyle's law and isotherms"
   },
   "tieu": {
    "vi": "Bài tập ví dụ (SGK tr.39)",
    "en": "Worked example (p.39)"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một lượng khí có thể tích 10 lít ở áp suất 10⁵ Pa. Tính thể tích của lượng khí này ở áp suất 1,25·10⁵ Pa. Biết nhiệt độ của khí không đổi.",
      "en": "A gas has a volume of 10 litres at a pressure of 10⁵ Pa. Find its volume at 1.25×10⁵ Pa. The temperature does not change."
     }
    },
    {
     "ds": [
      {
       "vi": "**Bước 1 – Xác định quá trình:** nhiệt độ không đổi → quá trình đẳng nhiệt.",
       "en": "**Step 1 – Name the process:** constant temperature → isothermal process."
      },
      {
       "vi": "**Bước 2 – Các trạng thái:** trạng thái 1: p₁ = 10⁵ Pa, V₁ = 10 L; trạng thái 2: p₂ = 1,25·10⁵ Pa, V₂ = ?",
       "en": "**Step 2 – The states:** state 1: p₁ = 10⁵ Pa, V₁ = 10 L; state 2: p₂ = 1.25×10⁵ Pa, V₂ = ?"
      },
      {
       "vi": "**Bước 3 – Áp dụng định luật Boyle:** p₁V₁ = p₂V₂ → V₂ = p₁V₁/p₂ = 10⁵ · 10/(1,25·10⁵) = **8 L**.",
       "en": "**Step 3 – Apply Boyle's law:** p₁V₁ = p₂V₂ → V₂ = p₁V₁/p₂ = 10⁵ × 10/(1.25×10⁵) = **8 L**."
      }
     ],
     "so": true
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nén đẳng nhiệt một khối khí từ 10 lít xuống 5 lít. Áp suất của khối khí",
       "en": "A gas is compressed at constant temperature from 10 litres to 5 litres. Its pressure"
      },
      "chon": [
       {
        "vi": "giảm 2 lần.",
        "en": "halves."
       },
       {
        "vi": "tăng 2 lần.",
        "en": "doubles."
       },
       {
        "vi": "giảm 4 lần.",
        "en": "falls to a quarter."
       },
       {
        "vi": "tăng 4 lần.",
        "en": "rises 4 times."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "p₂/p₁ = V₁/V₂ = 10/5 = 2.",
       "en": "p₂/p₁ = V₁/V₂ = 10/5 = 2."
      }
     }
    }
   ],
   "giang": [
    [
     "Use three steps: name the process, list the two states, apply the law.",
     "Làm ba bước: xác định quá trình, liệt kê hai trạng thái, áp dụng định luật."
    ],
    [
     "The pressure rises 1.25 times, so the volume falls 1.25 times: 10 divided by 1.25 is 8.",
     "Áp suất tăng 1,25 lần nên thể tích giảm 1,25 lần: 10 chia 1,25 bằng 8."
    ]
   ],
   "hoiGV": [
    [
     "Must we change litres into cubic metres here?",
     "Ở đây có cần đổi lít ra mét khối không?",
     "No, V₁ and V₂ have the same unit (không, V₁ và V₂ cùng đơn vị)."
    ]
   ],
   "lenh": [
    [
     "Write the three steps in your notebook.",
     "Ghi ba bước vào vở."
    ]
   ],
   "tu": [
    [
     "worked example",
     "/ˌwɜːkt ɪɡˈzɑːmpl/",
     "bài tập ví dụ"
    ],
    [
     "litre",
     "/ˈliːtə(r)/",
     "lít"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Bài tập ví dụ (SGK tr.39)” và lời giải 3 bước; tệp gốc ghi “10 Pa” (mất số mũ) – đúng là 10⁵ Pa. Câu hỏi nhanh theo KGV trắc nghiệm Câu 5 (đáp án B). Hết tiết 2: các nhóm nhập số liệu vào bảng tính chung."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Phát biểu định luật Boyle, vẽ đường đẳng nhiệt",
    "en": "Period 1 · Activity 2.3. Boyle's law and isotherms"
   },
   "tieu": {
    "vi": "Hoạt động số: bảng tính, xử lí sự cố, báo cáo chung",
    "en": "Digital task: spreadsheet, troubleshooting, shared report"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**1.3.NC1a – Tổ chức dữ liệu:** nhập V, p vào cột A, B; cột C = A·B (pV), cột D = 1/A; đặt tên tệp “Boyle_Nhom…_ngày”; lưu vào thư mục lớp.",
       "en": "**1.3.NC1a – Organise data:** type V and p in columns A and B; column C = A·B (pV), column D = 1/A; name the file “Boyle_Group…_date”; save it in the class folder."
      },
      {
       "vi": "**5.1.NC1a – Xử lí sự cố:** pV giảm dần qua các lần đo → kiểm tra chỗ nối bị hở; số đọc dao động → đợi khí trở về nhiệt độ phòng; áp kế số không về 0 → hiệu chỉnh trước khi đo; thí nghiệm ảo chạy chậm → giảm số hạt hoặc tải bản ngoại tuyến.",
       "en": "**5.1.NC1a – Troubleshooting:** pV keeps falling → check for a leaking joint; readings jump → wait for the gas to cool back to room temperature; the digital gauge does not read zero → zero it before measuring; the virtual lab is slow → use fewer particles or the offline version."
      },
      {
       "vi": "**2.4.NC1a – Cộng tác:** dùng một tệp Google Docs (hoặc bảng Padlet) chung: mỗi bạn một phần – phương án, số liệu, đồ thị, kết luận, nguyên nhân sai số; bình luận góp ý cho nhau.",
       "en": "**2.4.NC1a – Collaborate:** use one shared Google Doc (or Padlet board): each member writes one part – plan, data, graph, conclusion, causes of error; comment on each other's work."
      }
     ]
    },
    {
     "p": {
      "vi": "Không có máy tính: kẻ bảng và vẽ đồ thị trên giấy kẻ ô li; báo cáo nhóm trên giấy A3, chụp ảnh nộp sau.",
      "en": "No computers? Draw the table and graph on graph paper; write the group report on A3 paper and send a photo later."
     }
    }
   ],
   "giang": [
    [
     "Put your data in a spreadsheet. Let the computer calculate pV.",
     "Đưa số liệu vào bảng tính. Để máy tính tính pV."
    ],
    [
     "If pV keeps falling, the syringe may leak. Find the problem and fix it.",
     "Nếu pV giảm dần, xi lanh có thể bị hở. Tìm lỗi và khắc phục."
    ],
    [
     "Write one shared report. Everyone writes one part.",
     "Viết một báo cáo chung. Mỗi bạn viết một phần."
    ]
   ],
   "hoiGV": [
    [
     "Your pV values get smaller every time. What is the likely problem?",
     "pV nhỏ dần sau mỗi lần đo. Lỗi có thể là gì?",
     "Air is leaking out (khí bị rò ra ngoài)."
    ],
    [
     "Why is a shared document useful for group work?",
     "Vì sao tài liệu chung có ích khi làm nhóm?",
     "Everyone can write and comment at the same time (mọi người cùng viết, góp ý một lúc)."
    ]
   ],
   "lenh": [
    [
     "Share the file with your group and your teacher.",
     "Chia sẻ tệp với nhóm và giáo viên."
    ]
   ],
   "tu": [
    [
     "troubleshoot",
     "/ˈtrʌblʃuːt/",
     "xử lí sự cố"
    ],
    [
     "zero (a meter)",
     "/ˈzɪərəʊ/",
     "chỉnh về 0"
    ],
    [
     "shared document",
     "/ʃeəd ˈdɒkjumənt/",
     "tài liệu dùng chung"
    ],
    [
     "comment",
     "/ˈkɒment/",
     "bình luận, góp ý"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 1.3.NC1a, 5.1.NC1a, 2.4.NC1a (Phụ lục I/III). Trong bảng tính tiếng Việt, công thức có thể dùng dấu “;” thay cho “,”."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Phát biểu định luật Boyle, vẽ đường đẳng nhiệt",
    "en": "Period 1 · Activity 2.3. Boyle's law and isotherms"
   },
   "tieu": {
    "vi": "Hoạt động AI: để máy tìm quy luật p – V",
    "en": "AI task: let the computer find the p – V rule"
   },
   "khoi": [
    {
     "hinh": "vl12-bai09/do-thi-pv.svg",
     "w": 800,
     "h": 400,
     "alt": "Đồ thị p theo V: bốn điểm số liệu Bảng 9.1 nằm sát đường hypebol khớp nhất p = 2,93/V",
     "chu": {
      "vi": "Số liệu Bảng 9.1 và đường khớp nhất p = 2,93/V (tính bằng bảng tính).",
      "en": "Table 9.1 data and the best-fit curve p = 2.93/V (found with a spreadsheet)."
     }
    },
    {
     "ds": [
      {
       "vi": "**NLc – Quy trình:** thu thập p, V → thuật toán khớp hàm (đường xu hướng “luỹ thừa” hoặc khớp p theo 1/V) → đánh giá: p = 2,93/V, R² ≈ 0,99; khớp luỹ thừa cho p = a·Vᵇ với b ≈ −0,93 (gần −1 → tỉ lệ nghịch).",
       "en": "**NLc – Process:** collect p, V → curve-fitting algorithm (a “power” trendline, or fit p against 1/V) → judge: p = 2.93/V, R² ≈ 0.99; a power fit gives p = a·Vᵇ with b ≈ −0.93 (close to −1 → inverse proportion)."
      },
      {
       "vi": "**NLd – Hệ thống đo thông minh:** đầu vào (cảm biến áp suất, đọc thể tích) → khối xử lí (thuật toán khớp hàm) → đầu ra (đồ thị trạng thái, giá trị pV).",
       "en": "**NLd – Smart measuring system:** input (pressure sensor, volume reading) → processing (fitting algorithm) → output (state graph, value of pV)."
      }
     ]
    },
    {
     "hinh": "vl12-bai09/he-thong-do.svg",
     "w": 900,
     "h": 300,
     "alt": "Sơ đồ khối ba ô: đầu vào cảm biến áp suất và đọc thể tích → xử lí thuật toán khớp p = k/V, kiểm tra R² → đầu ra đồ thị p – V và giá trị pV",
     "chu": {
      "vi": "Cấu trúc tổng thể của một hệ thống đo lường thông minh (NLd).",
      "en": "The overall structure of a smart measuring system (NLd)."
     }
    }
   ],
   "giang": [
    [
     "The computer tries many curves and keeps the one closest to the points.",
     "Máy tính thử nhiều đường cong và giữ đường gần các điểm nhất."
    ],
    [
     "The power is almost minus one. So p is inversely proportional to V.",
     "Số mũ gần bằng âm một. Vậy p tỉ lệ nghịch với V."
    ],
    [
     "With only four points, we must still be careful. More data gives a better fit.",
     "Chỉ có bốn điểm, ta vẫn phải thận trọng. Nhiều dữ liệu hơn thì khớp tốt hơn."
    ]
   ],
   "hoiGV": [
    [
     "Why is the exponent −0.93 and not exactly −1?",
     "Vì sao số mũ là −0,93 mà không đúng −1?",
     "Measurement errors and only four points (sai số đo và chỉ có bốn điểm)."
    ],
    [
     "What does R² close to 1 tell us?",
     "R² gần 1 cho biết gì?",
     "The curve fits the data well (đường cong khớp tốt với dữ liệu)."
    ]
   ],
   "lenh": [
    [
     "Insert a scatter chart and add a power trendline. Show the equation and R².",
     "Chèn biểu đồ điểm, thêm đường xu hướng luỹ thừa, hiện phương trình và R²."
    ]
   ],
   "tu": [
    [
     "trendline",
     "/ˈtrendlaɪn/",
     "đường xu hướng"
    ],
    [
     "exponent",
     "/ɪkˈspəʊnənt/",
     "số mũ"
    ],
    [
     "best fit",
     "/best fɪt/",
     "khớp nhất"
    ],
    [
     "processing unit",
     "/ˈprəʊsesɪŋ ˈjuːnɪt/",
     "khối xử lí"
    ]
   ],
   "meo": "Đáp ứng NLc, NLd (khung 3439) và mục tiêu AI (khớp hàm hypebol). Đã tính lại bằng python với số liệu Bảng 9.1: khớp p = k/V qua gốc: k = 2,931, R² = 0,988; khớp luỹ thừa: a = 2,80, b = −0,929. Nói đúng mức: khớp hàm là kĩ thuật cơ bản mà các mô hình học máy dùng để “học” từ dữ liệu; kết quả vẫn phải được kiểm chứng bằng vật lí."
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
       "vi": "1. Thể tích, áp suất và nhiệt độ của một lượng khí được gọi là",
       "en": "1. The volume, pressure and temperature of a gas are called its"
      },
      "chon": [
       {
        "vi": "biến số trạng thái.",
        "en": "state numbers."
       },
       {
        "vi": "hằng số trạng thái.",
        "en": "state constants."
       },
       {
        "vi": "hệ số trạng thái.",
        "en": "state coefficients."
       },
       {
        "vi": "thông số trạng thái.",
        "en": "state variables."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Thông số trạng thái.",
       "en": "State variables."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Ở điều kiện chuẩn, khối lượng riêng của oxygen là 1,43 kg/m³. Bình kín 15 lít chứa oxygen ở áp suất 150 atm, 0 °C. Khối lượng oxygen là",
       "en": "2. At standard conditions, oxygen has a density of 1.43 kg/m³. A 15-litre closed tank holds oxygen at 150 atm and 0 °C. The mass of oxygen is"
      },
      "chon": [
       {
        "vi": "3,22 kg.",
        "en": "3.22 kg."
       },
       {
        "vi": "214,5 kg.",
        "en": "214.5 kg."
       },
       {
        "vi": "7,5 kg.",
        "en": "7.5 kg."
       },
       {
        "vi": "2,25 kg.",
        "en": "2.25 kg."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Đưa về 1 atm, 0 °C (đẳng nhiệt): V₀ = 150 · 15 = 2 250 L = 2,25 m³ → m = 1,43 · 2,25 ≈ 3,22 kg.",
       "en": "Bring it to 1 atm, 0 °C (isothermal): V₀ = 150 × 15 = 2 250 L = 2.25 m³ → m = 1.43 × 2.25 ≈ 3.22 kg."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Chọn câu **sai**. Với một lượng khí không đổi, áp suất chất khí càng lớn khi",
       "en": "3. Choose the **wrong** statement. For a fixed amount of gas, the pressure is larger when"
      },
      "chon": [
       {
        "vi": "mật độ phân tử càng lớn.",
        "en": "there are more molecules per m³."
       },
       {
        "vi": "thể tích càng nhỏ.",
        "en": "the volume is smaller."
       },
       {
        "vi": "nhiệt độ càng cao.",
        "en": "the temperature is higher."
       },
       {
        "vi": "thể tích càng lớn.",
        "en": "the volume is larger."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Thể tích lớn → mật độ phân tử nhỏ → áp suất nhỏ.",
       "en": "Larger volume → fewer molecules per m³ → lower pressure."
      }
     }
    }
   ],
   "giang": [
    [
     "For question two, first find the volume of the oxygen at one atmosphere.",
     "Ở câu 2, trước hết tìm thể tích oxygen ở một atmôtphe."
    ],
    [
     "Then multiply by the density.",
     "Rồi nhân với khối lượng riêng."
    ]
   ],
   "hoiGV": [
    [
     "Why can we use Boyle's law in question two?",
     "Vì sao dùng được định luật Boyle ở câu 2?",
     "The temperature is 0 °C in both states (cùng nhiệt độ 0 °C)."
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
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "tank",
     "/tæŋk/",
     "bình chứa"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint KGV, trắc nghiệm Câu 1 (D), Câu 2 (oxygen – KGV ghi 3,23 kg; tính lại 1,43 · 0,015 · 150 = 3,2175 ≈ 3,22 kg, bài giảng dùng 3,22 kg) và PPTVL 12, Câu 8 (đáp án D)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập vận dụng (SGK tr.40)",
    "en": "Problems (p.40)"
   },
   "khoi": [
    {
     "p": {
      "vi": "**1.** Một quả bóng chứa 0,04 m³ không khí ở áp suất 120 kPa. Tính áp suất của không khí trong bóng khi giảm thể tích còn 0,025 m³ ở nhiệt độ không đổi.",
      "en": "**1.** A ball holds 0.04 m³ of air at 120 kPa. Find the pressure when its volume is reduced to 0.025 m³ at constant temperature."
     }
    },
    {
     "p": {
      "vi": "**Giải:** p₂ = p₁V₁/V₂ = 120 · 0,04/0,025 = **192 kPa**.",
      "en": "**Solution:** p₂ = p₁V₁/V₂ = 120 × 0.04/0.025 = **192 kPa**."
     }
    },
    {
     "p": {
      "vi": "**2.** Một bọt khí nổi từ đáy giếng sâu 6 m lên mặt nước. Khi lên tới mặt nước, thể tích bọt khí tăng bao nhiêu lần? Áp suất khí quyển 1,013·10⁵ Pa; khối lượng riêng của nước giếng 1 003 kg/m³; nhiệt độ nước không đổi theo độ sâu (lấy g = 9,8 m/s²).",
      "en": "**2.** An air bubble rises from the bottom of a 6 m deep well to the surface. By how many times does its volume increase? Atmospheric pressure 1.013×10⁵ Pa; density of the well water 1 003 kg/m³; the temperature is the same at all depths (take g = 9.8 m/s²)."
     }
    },
    {
     "p": {
      "vi": "**Giải:** ở đáy: p₁ = p₀ + ρgh = 1,013·10⁵ + 1 003 · 9,8 · 6 ≈ 1,603·10⁵ Pa; ở mặt nước: p₂ = p₀. V₂/V₁ = p₁/p₂ = 1,603/1,013 ≈ **1,58 lần**.",
      "en": "**Solution:** at the bottom: p₁ = p₀ + ρgh = 1.013×10⁵ + 1 003 × 9.8 × 6 ≈ 1.603×10⁵ Pa; at the surface: p₂ = p₀. V₂/V₁ = p₁/p₂ = 1.603/1.013 ≈ **1.58 times**."
     }
    }
   ],
   "giang": [
    [
     "In problem two, the pressure at the bottom is the air pressure plus the water pressure.",
     "Ở bài 2, áp suất ở đáy bằng áp suất khí quyển cộng áp suất của nước."
    ],
    [
     "As the bubble rises, the pressure falls, so the bubble gets bigger.",
     "Khi bọt khí nổi lên, áp suất giảm nên bọt khí to ra."
    ]
   ],
   "hoiGV": [
    [
     "What is the formula for the pressure of a liquid at depth h?",
     "Công thức áp suất chất lỏng ở độ sâu h là gì?",
     "p = ρgh."
    ],
    [
     "Why do bubbles in a fish tank get bigger as they rise?",
     "Vì sao bọt khí trong bể cá to dần khi nổi lên?",
     "The water pressure on them decreases (áp suất nước giảm)."
    ]
   ],
   "lenh": [
    [
     "Solve problem one on your own, then do problem two in pairs.",
     "Tự giải bài 1, rồi làm bài 2 theo cặp."
    ]
   ],
   "tu": [
    [
     "bubble",
     "/ˈbʌbl/",
     "bọt khí"
    ],
    [
     "well",
     "/wel/",
     "giếng"
    ],
    [
     "atmospheric pressure",
     "/ˌætməsˈferɪk ˈpreʃə(r)/",
     "áp suất khí quyển"
    ],
    [
     "depth",
     "/depθ/",
     "độ sâu"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “Bài tập vận dụng (SGK tr.40)” – tệp gốc mất lời giải. Đã tính lại: 120 · 0,04/0,025 = 192 kPa; 1 003 · 9,8 · 6 = 58 976 Pa, p₁ = 160 276 Pa, tỉ số 1,582 (nếu g = 9,81: 1,583 – vẫn ≈ 1,58)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà bí mật (trả lời ngắn)",
    "en": "Game: Mystery boxes (short answers)"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Bình 10 lít chứa khí ở áp suất 30 at. Mở nút bình ra khí quyển (1 at), nhiệt độ không đổi. Thể tích của lượng khí đó là bao nhiêu lít?",
         "en": "A 10-litre tank holds gas at 30 at. The valve is opened to the air (1 at) at constant temperature. What volume does this gas take up, in litres?"
        },
        "dap": {
         "vi": "V₂ = 30 · 10/1 = 300 lít.",
         "en": "V₂ = 30 × 10/1 = 300 litres."
        }
       },
       {
        "cau": {
         "vi": "Nén đẳng nhiệt khí từ 10 lít đến 5 lít, áp suất tăng thêm 0,5 atm. Áp suất ban đầu là bao nhiêu?",
         "en": "A gas is compressed at constant T from 10 L to 5 L and its pressure rises by 0.5 atm. What was the starting pressure?"
        },
        "dap": {
         "vi": "10p₁ = 5(p₁ + 0,5) → p₁ = 0,5 atm.",
         "en": "10p₁ = 5(p₁ + 0.5) → p₁ = 0.5 atm."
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
         "vi": "Khối khí 16 lít ở 1 atm được nén đẳng nhiệt tới 4 atm. Thể tích khí đã bị nén đi bao nhiêu lít?",
         "en": "16 L of gas at 1 atm is compressed at constant T to 4 atm. By how many litres has the volume decreased?"
        },
        "dap": {
         "vi": "V₂ = 16 · 1/4 = 4 L → đã nén đi 16 − 4 = 12 lít.",
         "en": "V₂ = 16 × 1/4 = 4 L → it decreased by 16 − 4 = 12 litres."
        }
       },
       {
        "cau": {
         "vi": "Nén đẳng nhiệt từ 24 lít đến 16 lít thì áp suất tăng thêm 30 kPa. Áp suất ban đầu là bao nhiêu?",
         "en": "A gas is compressed at constant T from 24 L to 16 L and its pressure rises by 30 kPa. What was the starting pressure?"
        },
        "dap": {
         "vi": "24p₁ = 16(p₁ + 30) → 8p₁ = 480 → p₁ = 60 kPa.",
         "en": "24p₁ = 16(p₁ + 30) → 8p₁ = 480 → p₁ = 60 kPa."
        }
       },
       {
        "cau": {
         "vi": "Khí dãn đẳng nhiệt từ 4 lít đến 8 lít, áp suất ban đầu 8·10⁵ Pa. Áp suất tăng hay giảm bao nhiêu?",
         "en": "A gas expands at constant T from 4 L to 8 L; it starts at 8×10⁵ Pa. Does the pressure rise or fall, and by how much?"
        },
        "chon": [
         "Tăng 4·10⁵ Pa / rises by 4×10⁵ Pa",
         "Giảm 4·10⁵ Pa / falls by 4×10⁵ Pa",
         "Giảm 2·10⁵ Pa / falls by 2×10⁵ Pa",
         "Không đổi / no change"
        ],
        "dung": 1,
        "dap": {
         "vi": "p₂ = 8·10⁵ · 4/8 = 4·10⁵ Pa → giảm 4·10⁵ Pa.",
         "en": "p₂ = 8×10⁵ × 4/8 = 4×10⁵ Pa → it falls by 4×10⁵ Pa."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “p₁V₁ = p₂V₂”.",
         "en": "Read aloud in English: p₁V₁ = p₂V₂."
        },
        "dap": {
         "vi": "“p one V one equals p two V two.”",
         "en": "“p one V one equals p two V two.”"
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
     "“We choose box number two.” (Đội em chọn hộp số 2.)"
    ],
    [
     "In box 2, how do you write Boyle's law?",
     "Ở hộp 2, viết định luật Boyle thế nào?",
     "10p₁ = 5(p₁ + 0.5) → p₁ = 0.5 atm."
    ]
   ],
   "lenh": [
    [
     "Write your answer on the mini whiteboard.",
     "Viết đáp số lên bảng con."
    ]
   ],
   "tu": [
    [
     "short answer",
     "/ʃɔːt ˈɑːnsə(r)/",
     "trả lời ngắn"
    ],
    [
     "valve",
     "/vælv/",
     "van, nút bình"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, 5 câu “Trắc nghiệm trả lời ngắn” (tệp gốc mất phần tính). Câu 3, 4 mất đơn vị thể tích trong tệp gốc – bài giảng dùng lít (chỉ tỉ số quan trọng). Đã tính lại: 300 L; 0,5 atm; 12 L; 60 kPa; giảm 4·10⁵ Pa."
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
        "vi": "Một lượng khí được xác định bởi số các phân tử khí.",
        "en": "An amount of gas is fixed by the number of its molecules.",
        "dung": true,
        "giai": {
         "vi": "Đúng: lượng khí xác định ↔ số phân tử (khối lượng) xác định.",
         "en": "True: a fixed amount means a fixed number of molecules (fixed mass)."
        }
       },
       {
        "vi": "Đường đẳng nhiệt trong hệ toạ độ (p, T) là đường hypebol.",
        "en": "An isotherm on (p, T) axes is a hyperbola.",
        "dung": false,
        "giai": {
         "vi": "Sai: trong (p, V) mới là hypebol; trong (p, T) là đường thẳng vuông góc với trục OT.",
         "en": "False: it is a hyperbola on (p, V) axes; on (p, T) axes it is a line perpendicular to the T axis."
        }
       },
       {
        "vi": "Định luật Boyle cho biết p tỉ lệ thuận với V khi nhiệt độ không đổi.",
        "en": "Boyle's law says p is directly proportional to V at constant temperature.",
        "dung": false,
        "giai": {
         "vi": "Sai: tỉ lệ nghịch.",
         "en": "False: inversely proportional."
        }
       },
       {
        "vi": "Định luật Boyle cho biết p tỉ lệ nghịch với V của một lượng khí xác định khi nhiệt độ không đổi.",
        "en": "Boyle's law says p is inversely proportional to V for a fixed mass of gas at constant temperature.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Đồ thị p theo 1/V trong quá trình đẳng nhiệt là đường thẳng đi qua gốc toạ độ.",
        "en": "In an isothermal process, the graph of p against 1/V is a straight line through the origin.",
        "dung": true,
        "giai": {
         "vi": "Đúng: p = hằng số · (1/V).",
         "en": "True: p = constant × (1/V)."
        }
       },
       {
        "vi": "Muốn quá trình gần đẳng nhiệt, ta nên ấn pit-tông thật nhanh.",
        "en": "To keep a process nearly isothermal, we should push the piston very fast.",
        "dung": false,
        "giai": {
         "vi": "Sai: phải dịch chuyển từ từ để nhiệt độ khí không đổi.",
         "en": "False: move it slowly so the gas temperature stays the same."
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
     "What is the difference between “directly” and “inversely” proportional?",
     "“Tỉ lệ thuận” khác “tỉ lệ nghịch” thế nào?",
     "Directly: both rise together; inversely: one rises, the other falls by the same factor (thuận: cùng tăng; nghịch: một tăng một giảm cùng số lần)."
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
     "directly proportional",
     "/dəˈrektli prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ]
   ],
   "meo": "Theo PowerPoint KGV, câu đúng/sai a–d (tệp gốc không có đáp án; bài giảng chọn Đ, S, S, Đ – thầy kiểm tra câu a với SGV), thêm hai câu từ câu hỏi SGK tr.39 và yêu cầu dịch chuyển pit-tông từ từ."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: quá trình đẳng nhiệt quanh em",
    "en": "Application: isothermal processes around you"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ví dụ (SGK tr.39 – Câu hỏi 2)",
        "en": "Example (p.39 – Question 2)"
       },
       {
        "vi": "Giải thích bằng định luật Boyle",
        "en": "Explanation with Boyle's law"
       }
      ],
      "hang": [
       [
        {
         "vi": "Bơm xe đạp (bơm chậm)",
         "en": "A bicycle pump (pumping slowly)"
        },
        {
         "vi": "Ấn pit-tông, V giảm → p tăng đến khi lớn hơn áp suất trong săm thì khí vào săm.",
         "en": "Push the piston: V falls → p rises until it is higher than in the tyre, then air goes in."
        }
       ],
       [
        {
         "vi": "Bình xịt khử trùng",
         "en": "A disinfectant sprayer"
        },
        {
         "vi": "Khí nén ở áp suất cao; mở van, khí dãn ra (V tăng, p giảm) đẩy dung dịch ra ngoài; nhiệt độ gần như không đổi.",
         "en": "The gas is at high pressure; when the valve opens it expands (V up, p down) and pushes the liquid out; the temperature stays almost constant."
        }
       ],
       [
        {
         "vi": "Lặn biển ở Phú Quốc",
         "en": "Scuba diving in Phu Quoc"
        },
        {
         "vi": "Càng lên gần mặt nước, áp suất càng giảm, khí trong phổi nở ra → thợ lặn phải thở ra đều khi nổi lên, không nín thở.",
         "en": "Nearer the surface the pressure is lower, so air in the lungs expands → divers must breathe out steadily as they rise and never hold their breath."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Nhiệm vụ:** Tìm thêm một ví dụ về quá trình (gần) đẳng nhiệt trong đời sống và giải thích (trình bày 1 phút).",
      "en": "**Task:** Find one more example of a (nearly) isothermal process in daily life and explain it (1-minute talk)."
     }
    }
   ],
   "giang": [
    [
     "When you pump slowly, the air is squeezed and its pressure rises.",
     "Khi bơm chậm, không khí bị nén và áp suất tăng."
    ],
    [
     "Divers must breathe out when they go up. Why?",
     "Thợ lặn phải thở ra khi nổi lên. Vì sao?"
    ]
   ],
   "hoiGV": [
    [
     "Why must a diver not hold their breath while rising?",
     "Vì sao thợ lặn không được nín thở khi nổi lên?",
     "The pressure falls, so the air in the lungs expands and can hurt them (áp suất giảm, khí trong phổi nở ra có thể gây tổn thương)."
    ]
   ],
   "lenh": [
    [
     "Present your example in one minute.",
     "Trình bày ví dụ trong một phút."
    ]
   ],
   "tu": [
    [
     "sprayer",
     "/ˈspreɪə(r)/",
     "bình xịt"
    ],
    [
     "scuba diving",
     "/ˈskuːbə ˈdaɪvɪŋ/",
     "lặn có bình dưỡng khí"
    ],
    [
     "breathe out",
     "/briːð aʊt/",
     "thở ra"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV (câu hỏi SGK tr.39 câu 2: bơm xe đạp, bình xịt khử trùng, nén khí trong bình) và PPTVL 12 (giải thích bình xịt khử trùng, nén khí có làm mát). Ví dụ lặn biển gần gũi với học sinh Phú Quốc – là ví dụ bổ sung của bài giảng."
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
        "state variable",
        "thông số trạng thái"
       ],
       [
        "isothermal process",
        "quá trình đẳng nhiệt"
       ],
       [
        "isotherm",
        "đường đẳng nhiệt"
       ],
       [
        "inversely proportional",
        "tỉ lệ nghịch"
       ],
       [
        "pressure gauge",
        "áp kế"
       ],
       [
        "syringe",
        "xi lanh"
       ],
       [
        "piston",
        "pit-tông"
       ],
       [
        "hyperbola",
        "hypebol"
       ],
       [
        "trendline",
        "đường xu hướng"
       ],
       [
        "sensor",
        "cảm biến"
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
     "What is the shape of an isotherm on a p–V graph?",
     "Đường đẳng nhiệt trên đồ thị p–V có dạng gì?",
     "A hyperbola (hypebol)."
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
   "meo": "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): đây là phần kiểm tra nhanh từ vựng cuối bài – các cặp state variable, isothermal process, isotherm, inversely proportional, pressure gauge (và syringe, piston) lấy đúng bảng từ vựng slide 4."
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
       "vi": "Thông số trạng thái của một lượng khí: p (Pa), V (m³), T (K). Đẳng quá trình: một thông số không đổi.",
       "en": "State variables of a gas: p (Pa), V (m³), T (K). A constant-variable process keeps one of them constant."
      },
      {
       "vi": "Quá trình đẳng nhiệt: khối lượng khí xác định, nhiệt độ không đổi.",
       "en": "Isothermal process: fixed mass of gas, constant temperature."
      },
      {
       "vi": "Định luật Boyle: p tỉ lệ nghịch với V; pV = hằng số; p₁V₁ = p₂V₂.",
       "en": "Boyle's law: p is inversely proportional to V; pV = constant; p₁V₁ = p₂V₂."
      },
      {
       "vi": "Đường đẳng nhiệt: hypebol trong (p, V); đường thẳng qua O trong (p, 1/V); đường ở trên ứng với nhiệt độ cao hơn.",
       "en": "Isotherm: a hyperbola on (p, V) axes; a straight line through O on (p, 1/V) axes; a higher curve means a higher temperature."
      }
     ]
    },
    {
     "p": {
      "vi": "Quay lại khởi động: giữ nhiệt độ không đổi, thể tích giảm bao nhiêu lần thì áp suất tăng bấy nhiêu lần.",
      "en": "Back to the warm-up: at constant temperature, when the volume falls by some factor, the pressure rises by the same factor."
     }
    }
   ],
   "giang": [
    [
     "Let's sum up. Remember: p one V one equals p two V two.",
     "Cùng tổng kết. Nhớ: p₁V₁ bằng p₂V₂."
    ]
   ],
   "hoiGV": [
    [
     "The volume of a gas is cut to one quarter at constant T. What happens to p?",
     "Thể tích khí giảm còn một phần tư, T không đổi. p thế nào?",
     "It becomes 4 times bigger (tăng 4 lần)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Tổng hợp từ các slide kết luận của hai bộ PowerPoint. Gọi lại câu hỏi khởi động SGK tr.37."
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
       "vi": "Xem lại Bài 9; hoàn thành bài tập Sách bài tập Vật lí 12, phần Vận dụng và đề luyện tập Bài 9 trên trang.",
       "en": "Review Lesson 9; finish the Physics 12 workbook exercises, the Application task and the Lesson 9 practice test on the website."
      },
      {
       "vi": "**Báo cáo thực hành số (1.3, 5.1, 2.4.NC1a):** hoàn thiện báo cáo nhóm trên tài liệu chung: bảng số liệu, đồ thị p – V và p – 1/V, (pV)tb, sai số, sự cố gặp phải và cách xử lí.",
       "en": "**Digital practical report (1.3, 5.1, 2.4.NC1a):** finish the group report in the shared document: data table, p – V and p – 1/V graphs, mean pV, error, problems met and how you fixed them."
      },
      {
       "vi": "**AI (NLc, NLd):** khớp đường xu hướng luỹ thừa cho số liệu của nhóm; ghi phương trình, R², số mũ; vẽ sơ đồ khối hệ thống đo thông minh mà nhóm đề xuất.",
       "en": "**AI (NLc, NLd):** fit a power trendline to your group's data; write the equation, R² and the exponent; draw a block diagram of the smart measuring system your group suggests."
      },
      {
       "vi": "Chuẩn bị Bài 10. Định luật Charles.",
       "en": "Prepare Lesson 10. Charles's law."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your group report and the fitting task.",
     "Bài về nhà: hoàn thiện báo cáo nhóm và bài khớp hàm."
    ],
    [
     "Next time: Charles's law.",
     "Buổi sau: Định luật Charles."
    ]
   ],
   "hoiGV": [
    [
     "What graphs must be in your report?",
     "Báo cáo cần những đồ thị nào?",
     "p – V and p – 1/V."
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
     "Charles's law",
     "/ˈtʃɑːlzɪz lɔː/",
     "định luật Charles"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (xem lại Bài 9, SBT, phần Vận dụng, xem trước Bài 10. Định luật Charles). Sản phẩm đáp ứng năng lực số 1.3, 5.1, 2.4.NC1a và NLc, NLd (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 10. Định luật Charles.",
      "en": "See you in Lesson 10. Charles's law."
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
