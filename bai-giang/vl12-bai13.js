/* Bài giảng song ngữ – Vật lí 12 – Chương II. Khí lí tưởng – Bài 13. Bài tập về khí lí tưởng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 16–17; yêu cầu cần đạt,
     năng lực số 1.3.NC1b, 5.2.NC1b, 3.1.NC1b; mục tiêu tích hợp AI; khung 3439 NLb, NLc, NLa.
   - PowerPoint bộ KGV: "bai 13_BT Khi lituong.pptx" (khởi động: Phiếu học tập số 1 – bảng hệ thức đẳng nhiệt, đẳng tích, đẳng áp;
     I. lưu ý giải bài tập định tính, định lượng (3 bước), thí nghiệm; lưu ý đơn vị; Hoạt động SGK tr.54; 5 câu trắc nghiệm; 2 câu đúng/sai
     (thuyết động học phân tử; khí cầu thám không 34 m³); Vận dụng 1–5; hướng dẫn về nhà).
   - PowerPoint bộ PPTVL 12: "Bài 13 Bài tập khí lý tưởng Vật lý 12.pptx" (fileId 1EwYrqwneMFZ0jEZyVWPETTt7rdASnWBA): trò chơi đúng/sai
     khởi động, bảng công thức – ý nghĩa – cách dùng, Bài tập ví dụ 1–3 có lời giải, Phiếu học tập số 1, 2, lời giải Vận dụng 1–5, trò chơi
     "Triệu phú kiến thức" 5 câu. Cùng thư mục còn tệp cũ "Bài 13-VL - BAI TAP VE KLT.ppt" (fileId 1OUzajSCB-g53XkYaIovrfxm-vL3ox1_K):
     đã tải về và tự trích chữ – nội dung trùng (ôn tập, 3 bước, ví dụ 1–3, vận dụng 1–5, bài bóng thám không 200 lít).
   - Trang bài học bai/vl12-b13-bai-tap-khi-li-tuong.json (tên tiếng Anh, thuật ngữ). Chưa có hình SVG → vẽ mới trong vl12-bai13/
     (lực tác dụng lên nắp bình; hai đường đẳng nhiệt – Hình 13.1, 13.2; đồ thị p–T – Hình 13.4 vẽ lại theo mô tả, chỉ minh hoạ).
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Ví dụ 1 (nắp bình): tính lại F = mg + (p₁ − p₂)S = 19,6 + 21 448 · 0,0314 ≈ 693 N; PowerPoint ghi 692 N (do làm tròn p₂ = 0,786·10⁵ Pa).
   - Vận dụng 3 (bình 40 dm³ chứa 3,96 kg oxygen, ρ₀ = 1,43 kg/m³, 60 atm): tính lại T ≈ 236,6 K ≈ −36,4 °C. Lời giải PPTVL 12 ghi
     "273 − 236,53 = 36,47 °C" là SAI dấu. Kết quả này nghĩa là bình đã vượt 60 atm ở mọi nhiệt độ trên −36 °C (số liệu đề không thực tế).
     Bài toán cùng số liệu quen thuộc với khí carbonic (ρ₀ = 1,98 kg/m³) cho T ≈ 327,6 K ≈ 54,6 °C. Đề SGK tr.54 (đã đối chiếu 13/12/2026).
   - Đúng/sai khí cầu thám không (KGV): tính lại m(H₂) ≈ 3 273 g (a đúng, xấp xỉ 3 300 g); b) cần ≈ 27 g/s (sai); c) 2 800 Pa (đúng);
     d) theo giả thiết 12 m/1 mmHg, từ 760 mmHg xuống 21 mmHg ≈ 8,9 km (sai). Để ở slide phần thêm.
   - Hình 13.4 (đồ thị p–T) không đọc được: vẽ lại theo lời giải trong PowerPoint (1→2 đẳng tích, 2→3 và 4→1 đẳng áp, 3→4 cả ba thông số
     thay đổi); hình thật trong SGK có thể khác về toạ độ.
   - Trò chơi "Triệu phú" câu 3 (lốp xe): tính lại m = 0,0693 kg (PowerPoint ghi 0,06941 kg) → ghi ≈ 0,069 kg.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (8,31), tiếng Anh dùng dấu chấm (8.31).
   Rà soát 13/12/2026: đối chiếu SGK qua trang lời giải (vietjack.com, loigiaihay.com): Bài 13 ở tr.52–54 (sửa "trang 53" → 52
   ở slide 1); đề Vận dụng 3 đúng là oxygen 3,96 kg, ρ₀ = 1,43 kg/m³ ⇒ T ≈ 236,6 K ≈ −36,4 °C (vietjack: 236,5 K) – giữ nguyên; các trang
   lời giải ghi sai đáp số Vận dụng 4 (20 atm, 30 atm) – bài giảng giữ 19 atm (đã tính lại). Tính lại mọi phép tính: đều đúng.
   Hình: sửa nap-binh.svg (mg vẽ lệch ra ngoài nắp, có nét nối thừa → đặt mg tại tâm nắp, màu riêng); vẽ mới nua-khi-thoat.svg
   (slide 16, chọn phần khí ở lại). Thêm slide 18 thí nghiệm (phần thêm): PhET Gas Properties kiểm chứng Vận dụng 4 và video
   YouTube B1UmK90s1fA "Balloon inside a bell jar being evacuated" (Physics with Simon Poliakoff) liên hệ bóng thám không;
   slide 17–22 cũ → 18–23 (nay là 19–24 sau khi thêm slide Từ vựng). Thêm đáp án mẫu hoiGV hộp quà; thêm khbd (7 hoạt động, 2 tiết). Thầy xem lại: Ví dụ 1 (nắp bình) lấy từ
   PowerPoint PPTVL 12 – chưa chắc trùng Ví dụ 1 SGK; Hình 13.4 vẽ lại theo lời giải; slide 18 cần mạng, thầy thử trước giao diện PhET.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (8'), HĐ2.1. (17'), HĐ2.2. (15'), HĐ2.3. (8'), HĐ3. (31'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai13",
 "tomTat": "../#/bai/bai-13-bai-tap-ve-khi-li-tuong",
 "tieuDe": {
  "vi": "Bài 13. Bài tập về khí lí tưởng",
  "en": "Lesson 13. Problems on ideal gases"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 16–17 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video (slide 18).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 18)."
    },
    {
     "vi": "Phiếu học tập số 1 (bảng ba đẳng quá trình để trống); bộ thẻ ✔/✘ cho trò chơi đúng – sai; bảng phụ ghi ba bước giải bài tập.",
     "en": "Worksheet 1 (a blank table of the three processes); ✔/✘ cards for the true–false game; a board with the three solving steps."
    },
    {
     "vi": "Tệp bảng tính mẫu (Excel/Google Trang tính) có các cột p, V, T, lượng khí, pV/T; một lời giải AI có lỗi chuẩn bị sẵn (quên nửa lượng khí thoát ra, ra 38 atm).",
     "en": "A sample spreadsheet with columns p, V, T, amount of gas, pV/T; a prepared AI solution with a mistake (it forgets the half that escapes and gets 38 atm)."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12 tr.52–54, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook (pages 52–54), notebook, calculator."
    },
    {
     "vi": "Ôn Bài 8–12 (mô hình động học phân tử, định luật Boyle, Charles, phương trình trạng thái); mỗi nhóm một điện thoại hoặc máy tính có bảng tính.",
     "en": "Review Lessons 8–12; one phone or laptop with a spreadsheet app per group."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng bài thuyết trình ngắn bằng tiếng Anh (2–3 phút) giải thích một ứng dụng (lốp xe, bình gas, bóng thám không) bằng các định luật chất khí. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss give a short English presentation (2–3 minutes) explaining one application (tyres, gas cylinders, weather balloons) with the gas laws. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.13, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "The equation of state for an ideal gas can be expressed as pV = nRT."
    },
    {
     "tu": "thermodynamic temperature",
     "am": "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə(r)/",
     "nghia": "nhiệt độ nhiệt động lực học",
     "cau": "The thermodynamic temperature must be measured in kelvins rather than degrees Celsius."
    },
    {
     "tu": "amount of substance",
     "am": "/əˈmaʊnt əv ˈsʌbstəns/",
     "nghia": "lượng chất (số mol)",
     "cau": "The amount of substance is an SI base quantity with the base unit mol."
    },
    {
     "tu": "molar mass",
     "am": "/ˈməʊlə mæs/",
     "nghia": "khối lượng mol",
     "cau": "The mass of the gas can be determined if both the amount of substance and the molar mass are known."
    },
    {
     "tu": "pressure",
     "am": "/ˈpreʃə(r)/",
     "nghia": "áp suất",
     "cau": "Explain how molecular movement causes the pressure exerted by a gas."
    },
    {
     "tu": "volume",
     "am": "/ˈvɒljuːm/",
     "nghia": "thể tích",
     "cau": "The volume of the rigid container remains constant during the isochoric cooling process."
    },
    {
     "tu": "mass",
     "am": "/mæs/",
     "nghia": "khối lượng",
     "cau": "A fixed mass of gas undergoes an expansion at a constant temperature."
    },
    {
     "tu": "isochoric",
     "am": "/ˌaɪsəˈkɒrɪk/",
     "nghia": "đẳng tích",
     "cau": "Because the container's volume is fixed, the cooling process is isochoric."
    },
    {
     "tu": "isobaric",
     "am": "/ˌaɪsəˈbærɪk/",
     "nghia": "đẳng áp",
     "cau": "In an isobaric process, the volume of a fixed mass of gas is directly proportional to its thermodynamic temperature."
    },
    {
     "tu": "isothermal",
     "am": "/ˌaɪsəˈθɜːml/",
     "nghia": "đẳng nhiệt",
     "cau": "The air in the syringe is compressed isothermally when the piston is pushed in slowly."
    },
    {
     "tu": "atmospheric pressure",
     "am": "/ˌætməsˈferɪk ˈpreʃə(r)/",
     "nghia": "áp suất khí quyển",
     "cau": "Atmospheric pressure pushes down uniformly on the lid of the cylindrical container."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Nhận biết quá trình và nêu lí do",
       "en": "Identifying a process and giving a reason"
      },
      "mau": [
       "The process is isochoric because the volume of the container is fixed.",
       "The gas is compressed isothermally, so pV stays constant."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả các bước giải",
       "en": "Describing the steps of a solution"
      },
      "mau": [
       "First, I convert the temperature to kelvins. Then I use p₁/T₁ = p₂/T₂.",
       "The amount of gas does not change, so I can use p₁V₁/T₁ = p₂V₂/T₂."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The new pressure of the gas is … pascals.",
       "The amount of substance is … moles, so the mass is … kilograms."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích bằng mô hình phân tử",
       "en": "Explaining with the molecular model"
      },
      "mau": [
       "When the gas cools, the molecules move more slowly, so they hit the walls less often and less hard and the pressure decreases."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi sửa câu sai trong trò chơi đúng – sai, trình bày bước giải ví dụ trên bảng, chỉ ra lỗi trong lời giải AI và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they correct the false statements in the true–false game, present the steps of a worked example on the board, point out the mistake in the AI solution and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Phương trình trạng thái p₁V₁/T₁ = p₂V₂/T₂, các quá trình đẳng nhiệt, đẳng tích, đẳng áp; phương trình Clapeyron pV = nRT với n = m/M; ba bước giải bài tập; T đo bằng kelvin.",
     "en": "The equation of state p₁V₁/T₁ = p₂V₂/T₂; isothermal, isochoric and isobaric processes; pV = nRT with n = m/M; the three solving steps; T in kelvins."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để gọi tên quá trình, trình bày các bước giải, nêu kết quả có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to name the process, describe the solving steps and give results with units."
    },
    "cognition": {
     "vi": "Xác định lượng khí có đổi không, trạng thái đầu – cuối, chọn hệ thức; phân tích lực lên nắp bình; đọc đồ thị p–V, p–T; kiểm chứng lời giải AI.",
     "en": "Decide whether the amount of gas changes, identify the initial and final states and choose a relation; analyse the forces on a lid; read p–V and p–T graphs; check an AI solution."
    },
    "culture": {
     "vi": "An toàn khi nạp, cất giữ bình khí, bình gas; vì sao lọ thức ăn nguội khó mở; dùng AI trung thực trong học tập.",
     "en": "Safety when filling and storing gas tanks and cylinders; why a cooled food jar is hard to open; using AI honestly in learning."
    }
   },
   "phieu": {
    "tomTat": [
     "An ideal gas obeys the equation of state pV = nRT, where p is the pressure, V is the volume, n is the amount of substance (number of moles), R = 8.31 J/(mol·K) is the molar gas constant and T is the thermodynamic temperature.",
     "The amount of substance n is related to the mass of the gas m and its molar mass M by n = m/M.",
     "For a fixed mass of gas: p₁V₁/T₁ = p₂V₂/T₂. Isothermal (T constant): p₁V₁ = p₂V₂. Isochoric (V constant): p₁/T₁ = p₂/T₂. Isobaric (p constant): V₁/T₁ = V₂/T₂. Always use T in kelvins: T = t + 273."
    ],
    "viDu": {
     "de": "A vertical cylindrical container with a capacity of 8.0 L is sealed with a lid of mass 2.0 kg and diameter 20 cm. Initially, the gas inside is at 100 °C and at a pressure equal to the atmospheric pressure of 1.0 × 10⁵ Pa. The temperature of the gas then decreases to 20 °C. (a) Determine the new pressure of the gas inside the container. (b) Calculate the minimum upward force needed to open the lid. (Take g = 9.8 m/s².)",
     "buoc": [
      "Step 1 – Identify the known values: T₁ = 100 + 273 = 373 K, T₂ = 20 + 273 = 293 K, p₁ = 1.0 × 10⁵ Pa, V constant (isochoric); m = 2.0 kg, d = 0.20 m, so S = πd²/4 ≈ 0.0314 m².",
      "Step 2 – Write the formulas: isochoric process p₁/T₁ = p₂/T₂ ⇒ p₂ = p₁T₂/T₁. To open the lid: F + p₂S = mg + p₁S ⇒ F = mg + (p₁ − p₂)S.",
      "Step 3 – Substitute and conclude: (a) p₂ = (1.0 × 10⁵)(293)/373 ≈ 7.86 × 10⁴ Pa. (b) F = 2.0 × 9.8 + (1.0 × 10⁵ − 7.86 × 10⁴) × 0.0314 ≈ 19.6 + 674 ≈ 6.9 × 10² N."
     ]
    },
    "cau": [
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "isothermal",
        "đẳng nhiệt"
       ],
       [
        "isochoric",
        "đẳng tích"
       ],
       [
        "isobaric",
        "đẳng áp"
       ],
       [
        "molar mass",
        "khối lượng mol"
       ],
       [
        "amount of substance",
        "lượng chất (số mol)"
       ]
      ],
      "dap": "1 – đẳng nhiệt; 2 – đẳng tích; 3 – đẳng áp; 4 – khối lượng mol; 5 – lượng chất (số mol)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In the equation pV = nRT, the temperature must be measured in ______. The amount of substance equals the mass of the gas divided by its ______ ______.",
      "dap": "kelvins; molar mass."
     },
     {
      "loai": "chon",
      "de": "A sealed rigid bottle of air is put into a refrigerator. Which relation describes the air in the bottle?",
      "chon": [
       "p₁V₁ = p₂V₂",
       "p₁/T₁ = p₂/T₂",
       "V₁/T₁ = V₂/T₂",
       "p₁T₁ = p₂T₂"
      ],
      "dung": 1,
      "dap": "B. The bottle is rigid and sealed, so the volume and the mass of the air are constant: the process is isochoric and p₁/T₁ = p₂/T₂."
     },
     {
      "loai": "dungSai",
      "de": "The container in the worked example (rigid, sealed) cools from 100 °C to 20 °C.",
      "y": [
       {
        "en": "The cooling process is isochoric.",
        "dung": true
       },
       {
        "en": "The pressure of the gas falls to 20/100 of its initial value.",
        "dung": false
       },
       {
        "en": "After cooling, the atmospheric pressure force on the lid is greater than the force of the gas inside.",
        "dung": true
       },
       {
        "en": "If the gas were heated back to 100 °C, the lid would be easier to open.",
        "dung": true
       }
      ],
      "dap": "a True: the volume is fixed. b False: temperatures must be in kelvins, p₂/p₁ = 293/373 ≈ 0.79. c True: p₂ ≈ 7.86 × 10⁴ Pa < p₁ = 1.0 × 10⁵ Pa. d True: the inside pressure returns to the atmospheric pressure, so only the weight of the lid (19.6 N) must be overcome."
     },
     {
      "loai": "tinh",
      "de": "A quantity of gas at 1.0 × 10⁵ Pa and 273 K occupies 2.0 m³. It is compressed isothermally until its pressure reaches 5.0 × 10⁵ Pa. Determine the new volume of the gas.",
      "dap": "Isothermal: p₁V₁ = p₂V₂ ⇒ V₂ = p₁V₁/p₂ = (1.0 × 10⁵ × 2.0)/(5.0 × 10⁵) = 0.40 m³."
     },
     {
      "loai": "tinh",
      "de": "A rigid tank of volume 0.020 m³ contains oxygen (M = 32 g/mol) at 27 °C and 1.5 × 10⁶ Pa. Calculate the amount of substance and the mass of oxygen in the tank. (R = 8.31 J/(mol·K))",
      "dap": "T = 27 + 273 = 300 K. n = pV/(RT) = (1.5 × 10⁶ × 0.020)/(8.31 × 300) ≈ 12.0 mol. m = nM ≈ 12.0 × 32 ≈ 385 g ≈ 0.39 kg."
     },
     {
      "loai": "tinh",
      "de": "A sealed rigid container holds 1.00 kg of an ideal gas at a pressure of 1.0 × 10⁷ Pa. A valve is opened for a short time and some gas escapes until the pressure drops to 2.5 × 10⁶ Pa. The temperature stays constant. Calculate the mass of gas that escaped.",
      "dap": "V and T are constant, so pV = (m/M)RT gives p ∝ m: m₂ = m₁p₂/p₁ = 1.00 × (2.5 × 10⁶)/(1.0 × 10⁷) = 0.25 kg. The mass that escaped is 1.00 − 0.25 = 0.75 kg."
     },
     {
      "loai": "giaiThich",
      "de": "An ideal gas undergoes an isobaric expansion from state A to state B, then an isochoric pressure decrease from state B to state C. Describe the shape of each step on a p–V graph and state whether the thermodynamic temperature increases, decreases or stays the same from A to B and from B to C. Explain.",
      "dap": "A → B: a horizontal line to the right (p constant, V increases). B → C: a vertical line downwards (V constant, p decreases). From A to B, V/T is constant, so T increases with V. From B to C, p/T is constant, so T decreases with p."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 13 (Lesson 12.13), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); đã tính lại ví dụ mẫu và câu 1–3 của tài liệu (đúng: 7,86·10⁴ Pa, ≈ 6,9·10² N, 0,75 kg, 0,40 m³); câu 3 (vẽ đồ thị p–V) chuyển thành câu giải thích có mô tả đồ thị; viết lại câu ví dụ “isobaric” cho chính xác (thể tích tỉ lệ thuận với nhiệt độ nhiệt động); thêm câu nối cột, điền khuyết, trắc nghiệm, đúng/sai và câu tính số mol."
   },
   "docCongThuc": [
    [
     "pV = nRT",
     "p V equals n R T",
     "Pressure times volume equals the amount of substance times the molar gas constant times the thermodynamic temperature."
    ],
    [
     "n = m/M",
     "n equals m over M",
     "The amount of substance equals the mass of the gas divided by its molar mass."
    ],
    [
     "p₁V₁/T₁ = p₂V₂/T₂",
     "p one V one over T one equals p two V two over T two",
     "For a fixed mass of gas, pV/T stays constant."
    ],
    [
     "p₁/T₁ = p₂/T₂",
     "p one over T one equals p two over T two",
     "In an isochoric process, the pressure is directly proportional to the thermodynamic temperature."
    ],
    [
     "T = t + 273",
     "T equals t plus two hundred and seventy-three",
     "The thermodynamic temperature in kelvins equals the Celsius temperature plus 273."
    ],
    [
     "J/(mol·K)",
     "joules per mole per kelvin",
     "The unit of the molar gas constant R = 8.31 J/(mol·K)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Xác định đúng lượng khí có đổi không, trạng thái đầu – cuối và chọn đúng hệ thức.",
      "en": "Decides correctly whether the amount of gas changes, identifies the initial and final states and chooses the right relation."
     },
     {
      "vi": "Luôn đổi nhiệt độ sang kelvin; dùng đơn vị SI trong pV = nRT; kết quả có đơn vị đúng.",
      "en": "Always converts temperatures to kelvins, uses SI units in pV = nRT and gives results with correct units."
     },
     {
      "vi": "Phân tích đúng lực tác dụng lên nắp bình và đọc được quá trình trên đồ thị p–V, p–T.",
      "en": "Analyses the forces on a lid correctly and reads processes on p–V and p–T graphs."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: isothermal, isochoric, isobaric, amount of substance, molar mass.",
      "en": "Uses the key words correctly: isothermal, isochoric, isobaric, amount of substance, molar mass."
     },
     {
      "vi": "Đọc đúng công thức “p V equals n R T”, nói được các bước giải theo mẫu “First, … Then, …”.",
      "en": "Reads “p V equals n R T” correctly and describes the solving steps with “First, … Then, …”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết phương trình pV = nRT và đọc bằng tiếng Anh; nêu đơn vị của T.",
      "en": "Write pV = nRT, say it in English and give the unit of T."
     },
     {
      "vi": "Bình kín cứng chứa khí ở 27 °C, 2,0·10⁵ Pa được nung tới 127 °C. Tính áp suất mới. (Đáp số: ≈ 2,67·10⁵ Pa)",
      "en": "A sealed rigid tank holds gas at 27 °C and 2.0 × 10⁵ Pa. It is heated to 127 °C. Find the new pressure. (Answer: ≈ 2.67 × 10⁵ Pa)"
     },
     {
      "vi": "Ghép đúng nghĩa: isothermal, isochoric, isobaric; viết một câu tiếng Anh dùng từ “isochoric”.",
      "en": "Give the meanings of isothermal, isochoric and isobaric; write one English sentence with the word “isochoric”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Chọn hệ thức cho từng tình huống (8 phút)",
     "en": "Activity 1. Warm-up: choosing the right equation for each situation (8 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nhắc lại các hệ thức đẳng nhiệt, đẳng tích, đẳng áp, phương trình trạng thái và phương trình Clapeyron; tạo hứng thú vào bài tập.",
     "en": "Recall the isothermal, isochoric and isobaric relations, the equation of state and the Clapeyron equation; get ready for problem solving."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; Phiếu học tập số 1 (bảng ba quá trình); trò chơi “Câu cá đúng – sai” 7 câu.",
     "en": "Objectives, digital skills and AI; Worksheet 1 (three processes); the 7-statement true–false game."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1 hoàn chỉnh: T – pV = hằng số; V – p/T = hằng số; p – V/T = hằng số; điểm các nhóm trong trò chơi.",
     "en": "Completed Worksheet 1: T – pV = constant; V – p/T = constant; p – V/T = constant; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu và năng lực số/AI (slide 1–3, 3 phút); phát phiếu từ vựng, cho HS đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); phát Phiếu học tập 1, giao cặp đôi hoàn thành trong 2 phút (slide 5); phổ biến luật trò chơi đúng – sai: đúng +20, sai −10, 15 giây mỗi câu, chơi 4 câu (slide 6).",
      "en": "T greets the class and introduces the lesson, the objectives and the digital skills and AI (slides 1–3, 3 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T hands out Worksheet 1 and asks Ss to complete it in pairs in 2 minutes (slide 5); T explains the true–false game: right +20, wrong −10, 15 seconds per statement, 4 statements (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we will solve problems on ideal gases.",
        "Chào cả lớp. Hôm nay chúng ta giải bài tập về khí lí tưởng."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column silently.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "Work in pairs and complete the table. You have two minutes.",
        "Làm theo cặp và hoàn thành bảng. Các em có hai phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS đọc thầm bảng từ, nhắc lại từ khó theo GV; làm phiếu theo cặp; ba HS lên bảng điền ba cột. Các nhóm nghe câu tiếng Anh, thảo luận 15 giây, giơ thẻ ✔/✘.",
      "en": "Ss read the vocabulary list silently and repeat the difficult words after T; they complete the worksheet in pairs and three Ss fill in the three columns on the board. The groups listen to each English statement, discuss for 15 seconds and show a ✔ or ✘ card.",
      "noi": [
       [
        "Listen and repeat: thermodynamic temperature, isochoric, isothermal.",
        "Nghe và nhắc lại: thermodynamic temperature, isochoric, isothermal."
       ],
       [
        "You have fifteen seconds. Show your cards.",
        "Các em có mười lăm giây. Giơ thẻ lên."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm giơ thẻ, nhóm trả lời sai phải sửa lại câu sai bằng tiếng Anh hoặc tiếng Việt (ví dụ R = 8,31 J/(mol·K), V tỉ lệ thuận với T).",
      "en": "Group representatives show their cards; a group with a wrong answer must correct the false statement in English or Vietnamese (e.g. R = 8.31 J/(mol·K); V is directly proportional to T).",
      "noi": [
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mọi hệ thức suy ra từ p₁V₁/T₁ = p₂V₂/T₂ khi khối lượng khí không đổi; pV = nRT khi cần số mol hoặc lượng khí thay đổi. Chuyển sang mục I.",
      "en": "T concludes: all the relations come from p₁V₁/T₁ = p₂V₂/T₂ when the mass of gas is fixed; we use pV = nRT when we need the number of moles or when the amount of gas changes. → Part I.",
      "noi": [
       [
        "All these relations come from one equation of state.",
        "Mọi hệ thức này đều suy ra từ một phương trình trạng thái."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Bài tập đồ thị (17 phút)",
     "en": "Activity 2.1. Graph problems (17 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị). Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, modelling (graphs). Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Phân biệt bài tập định tính, định lượng, thí nghiệm; nắm ba bước giải bài tập định lượng; chọn đúng hệ thức và đơn vị. Vận dụng ba bước giải bài toán đẳng tích có lực (nắp bình), so sánh nhiệt độ hai đường đẳng nhiệt, bài toán lượng khí thay đổi.",
     "en": "Tell qualitative, quantitative and experimental problems apart; learn the three steps; choose the right relation and units. Use the three steps for an isochoric problem with forces, comparing two isotherms, and a problem where the amount of gas changes."
    },
    "noiDung": {
     "vi": "Ba loại bài tập; ba bước: (1) lượng khí có đổi không, (2) trạng thái đầu – cuối, quá trình, (3) thông số từng trạng thái; bảng chọn hệ thức; lưu ý T (K) và đơn vị trong pV = nRT. Ví dụ 1: nắp bình (p₂ ≈ 7,86·10⁴ Pa; F ≈ 693 N); Ví dụ 2 và Hoạt động câu 1: đường đẳng áp, đường đẳng tích ⇒ T₁ < T₂; Ví dụ 3 và Hoạt động câu 2: lấy ra 0,75 kg khí.",
     "en": "Three kinds of problems; three steps; the table for choosing a relation; T in kelvin and SI units in pV = nRT. Example 1: the lid (p₂ ≈ 7.86 × 10⁴ Pa; F ≈ 693 N); Example 2 and Activity 1: T₁ < T₂; Example 3 and Activity 2: 0.75 kg let out."
    },
    "sanPham": {
     "vi": "Ba bước giải chép trong vở; câu trả lời: dùng được lít trong p₁V₁ = p₂V₂, không dùng được lít trong pV = nRT với R = 8,31 J/(mol·K). Hình vẽ 4 lực tác dụng lên nắp; lời giải ba ví dụ trong vở; câu trả lời trắc nghiệm ở slide 11 (A).",
     "en": "The three steps in notebooks; answers: litres are fine in p₁V₁ = p₂V₂ but not in pV = nRT with R = 8.31 J/(mol·K). A force diagram of the lid; solutions of the three examples; the quick-quiz answer on slide 11 (A)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu câu hỏi “Giải bài tập chất khí bắt đầu từ đâu?”, chiếu slide 7, yêu cầu HS chép ba bước; chiếu bảng chọn hệ thức (slide 8) và hỏi hai câu về đơn vị. GV chiếu Ví dụ 1 (slide 9, 8 phút), yêu cầu HS vẽ lực lên nắp rồi tính; Ví dụ 2 (slide 10, 6 phút) yêu cầu HS kẻ thêm đường đẳng tích; Ví dụ 3 (slide 11, 7 phút): nửa lớp làm cách 1, nửa lớp làm cách 2.",
      "en": "T asks “Where do we start when we solve a gas problem?”, shows slide 7 and asks Ss to copy the three steps; T shows the table for choosing a relation (slide 8) and asks two questions about units. T shows Example 1 (slide 9, 8 minutes) and asks Ss to draw the forces on the lid and then calculate; Example 2 (slide 10, 6 minutes): Ss draw an extra isochoric line; Example 3 (slide 11, 7 minutes): half of the class uses method 1 and the other half uses method 2.",
      "noi": [
       [
        "Where do we start when we solve a gas problem?",
        "Giải bài tập chất khí bắt đầu từ đâu?"
       ],
       [
        "Copy the three steps into your notebooks.",
        "Chép ba bước vào vở."
       ],
       [
        "Draw all the forces acting on the lid first.",
        "Trước hết vẽ tất cả các lực tác dụng lên nắp."
       ],
       [
        "This half of the class uses method one, that half uses method two.",
        "Nửa lớp này làm cách một, nửa lớp kia làm cách hai."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS đọc theo GV các từ qualitative, quantitative; thảo luận cặp 1 phút về câu hỏi đơn vị. HS làm cá nhân rồi so với bạn cùng bàn; GV đi quanh lớp, nhắc đổi °C sang K và tính diện tích S = π(d/2)².",
      "en": "Ss repeat the words qualitative and quantitative after T and discuss the unit questions in pairs for 1 minute. Ss work individually and then compare with a partner; T walks around, reminding Ss to convert °C to K and to calculate the area S = π(d/2)².",
      "noi": [
       [
        "Can we use litres in pV = nRT? Discuss with your partner.",
        "Có dùng được lít trong pV = nRT không? Thảo luận với bạn."
       ],
       [
        "Don't forget to convert degrees Celsius to kelvins.",
        "Đừng quên đổi độ C sang kelvin."
       ]
      ]
     },
     "baoCao": {
      "vi": "Hai HS trả lời câu hỏi đơn vị; lớp nhận xét. Mỗi ví dụ một HS lên bảng trình bày; hai nhóm báo cáo hai cách giải Ví dụ 3; lớp chọn đáp án câu hỏi nhanh.",
      "en": "Two Ss answer the unit questions; the class comments. For each example one S presents the solution on the board; two groups report the two methods for Example 3; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Do you agree with this answer? Why?",
        "Em có đồng ý với câu trả lời của bạn không? Vì sao?"
       ],
       [
        "Can you explain your steps? First, … Then, …",
        "Em giải thích các bước nhé: Trước hết, … Sau đó, …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt ba bước và lưu ý đơn vị (11 phút cho hai slide); treo bảng phụ ba bước để dùng suốt bài. GV chốt: khí lạnh đi ở thể tích không đổi thì áp suất giảm (liên hệ lọ thức ăn khó mở); đường đẳng nhiệt xa gốc toạ độ có nhiệt độ cao hơn; khi lượng khí thay đổi dùng pV = (m/M)RT hoặc theo dõi một lượng khí xác định. Hết tiết 1.",
      "en": "T finalises the three steps and the notes on units (11 minutes for the two slides) and puts up the board with the three steps for the whole lesson. T concludes: when a gas cools at constant volume, its pressure decreases (that is why a cooled food jar is hard to open); the isotherm further from the origin has the higher temperature; when the amount of gas changes, use pV = (m/M)RT or follow a fixed amount of gas. End of period 1.",
      "noi": [
       [
        "Remember: temperature is always in kelvins.",
        "Nhớ: nhiệt độ luôn tính bằng kelvin."
       ],
       [
        "When the gas cools at constant volume, the pressure decreases.",
        "Khi khí lạnh đi ở thể tích không đổi, áp suất giảm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Bài tập lượng khí thay đổi (15 phút)",
     "en": "Activity 2.2. Problems where the amount of gas changes (15 min)"
    },
    "slide": [
     11,
     11
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Vận dụng ba bước giải bài toán đẳng tích có lực (nắp bình), so sánh nhiệt độ hai đường đẳng nhiệt, bài toán lượng khí thay đổi.",
     "en": "Use the three steps for an isochoric problem with forces, comparing two isotherms, and a problem where the amount of gas changes."
    },
    "noiDung": {
     "vi": "Ví dụ 1: nắp bình (p₂ ≈ 7,86·10⁴ Pa; F ≈ 693 N); Ví dụ 2 và Hoạt động câu 1: đường đẳng áp, đường đẳng tích ⇒ T₁ < T₂; Ví dụ 3 và Hoạt động câu 2: lấy ra 0,75 kg khí.",
     "en": "Example 1: the lid (p₂ ≈ 7.86 × 10⁴ Pa; F ≈ 693 N); Example 2 and Activity 1: T₁ < T₂; Example 3 and Activity 2: 0.75 kg let out."
    },
    "sanPham": {
     "vi": "Hình vẽ 4 lực tác dụng lên nắp; lời giải ba ví dụ trong vở; câu trả lời trắc nghiệm ở slide 11 (A).",
     "en": "A force diagram of the lid; solutions of the three examples; the quick-quiz answer on slide 11 (A)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Ví dụ 1 (slide 9, 8 phút), yêu cầu HS vẽ lực lên nắp rồi tính; Ví dụ 2 (slide 10, 6 phút) yêu cầu HS kẻ thêm đường đẳng tích; Ví dụ 3 (slide 11, 7 phút): nửa lớp làm cách 1, nửa lớp làm cách 2.",
      "en": "T shows Example 1 (slide 9, 8 minutes) and asks Ss to draw the forces on the lid and then calculate; Example 2 (slide 10, 6 minutes): Ss draw an extra isochoric line; Example 3 (slide 11, 7 minutes): half of the class uses method 1 and the other half uses method 2.",
      "noi": [
       [
        "Draw all the forces acting on the lid first.",
        "Trước hết vẽ tất cả các lực tác dụng lên nắp."
       ],
       [
        "This half of the class uses method one, that half uses method two.",
        "Nửa lớp này làm cách một, nửa lớp kia làm cách hai."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS làm cá nhân rồi so với bạn cùng bàn; GV đi quanh lớp, nhắc đổi °C sang K và tính diện tích S = π(d/2)².",
      "en": "Ss work individually and then compare with a partner; T walks around, reminding Ss to convert °C to K and to calculate the area S = π(d/2)².",
      "noi": [
       [
        "Don't forget to convert degrees Celsius to kelvins.",
        "Đừng quên đổi độ C sang kelvin."
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi ví dụ một HS lên bảng trình bày; hai nhóm báo cáo hai cách giải Ví dụ 3; lớp chọn đáp án câu hỏi nhanh.",
      "en": "For each example one S presents the solution on the board; two groups report the two methods for Example 3; the class chooses the answer to the quick question.",
      "noi": [
       [
        "Can you explain your steps? First, … Then, …",
        "Em giải thích các bước nhé: Trước hết, … Sau đó, …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: khí lạnh đi ở thể tích không đổi thì áp suất giảm (liên hệ lọ thức ăn khó mở); đường đẳng nhiệt xa gốc toạ độ có nhiệt độ cao hơn; khi lượng khí thay đổi dùng pV = (m/M)RT hoặc theo dõi một lượng khí xác định. Hết tiết 1.",
      "en": "T concludes: when a gas cools at constant volume, its pressure decreases (that is why a cooled food jar is hard to open); the isotherm further from the origin has the higher temperature; when the amount of gas changes, use pV = (m/M)RT or follow a fixed amount of gas. End of period 1.",
      "noi": [
       [
        "When the gas cools at constant volume, the pressure decreases.",
        "Khi khí lạnh đi ở thể tích không đổi, áp suất giảm."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Báo cáo bản lời giải chung của nhóm (8 phút)",
     "en": "Activity 2.3. Presenting the group's shared solution (8 min)"
    },
    "slide": [
     12,
     13
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Tổ chức số liệu p, V, T vào bảng tính và dùng công thức bảng tính (1.3.NC1b, 5.2.NC1b); cải tiến prompt, kiểm chứng lời giải AI, đề xuất quy tắc dùng AI liêm chính, đánh giá giải pháp kĩ thuật theo lợi ích cộng đồng (NLc, NLb, NLa).",
     "en": "Organise p, V, T data in a spreadsheet; improve prompts, check AI solutions, write rules for honest AI use, judge technical ideas by community benefit."
    },
    "noiDung": {
     "vi": "Bảng tính mẫu cho bài bình khí 40 atm (cột pV/T kiểm tra lời giải); so sánh hai câu lệnh cho AI; tìm lỗi trong lời giải AI (38 atm); thảo luận vỏ bình gas mỏng hơn, điều hoà chạy lạnh sâu hơn.",
     "en": "A sample spreadsheet for the 40 atm tank (pV/T column checks the answer); two prompts compared; find the mistake in an AI solution (38 atm); discuss thinner gas cylinders and colder air conditioning."
    },
    "sanPham": {
     "vi": "Bảng tính của nhóm cho một bài vận dụng; câu lệnh đã cải tiến; ba quy tắc dùng AI có trách nhiệm của nhóm.",
     "en": "Each group's spreadsheet for one practice problem; an improved prompt; three group rules for using AI responsibly."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bảng mẫu (slide 12, 6 phút), giao mỗi nhóm lập bảng tính cho một bài ở slide 14–17; chiếu hai câu lệnh và lời giải AI có lỗi (slide 13, 6 phút), giao nhóm tìm lỗi và viết ba quy tắc.",
      "en": "T shows the sample spreadsheet (slide 12, 6 minutes) and asks each group to build a spreadsheet for one problem on slides 14–17; T shows two prompts and an AI solution with a mistake (slide 13, 6 minutes) and asks the groups to find the mistake and write three rules.",
      "noi": [
       [
        "Each group makes a spreadsheet for one problem.",
        "Mỗi nhóm lập bảng tính cho một bài."
       ],
       [
        "Read the AI solution. Can you find the mistake?",
        "Đọc lời giải của AI. Các em tìm được lỗi không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm nhập số liệu, dùng công thức bảng tính tính pV/T; đọc lời giải AI, đối chiếu ba bước giải; thảo luận câu hỏi nhân văn (NLa). Lớp không có mạng: kẻ bảng trên giấy, dùng lời giải AI GV in sẵn.",
      "en": "Groups enter the data and use a spreadsheet formula to calculate pV/T; they read the AI solution and check it against the three steps; they discuss the question on community benefit (NLa). Classes without Internet draw the table on paper and use the AI solution printed by T.",
      "noi": [
       [
        "Type the formula for pV over T in the last column.",
        "Gõ công thức pV/T vào cột cuối."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một nhóm chiếu bảng tính; một nhóm chỉ ra lỗi “quên một nửa khí thoát ra”; các nhóm đọc quy tắc dùng AI.",
      "en": "One group shows its spreadsheet; one group points out the mistake “it forgets that half of the gas escapes”; the groups read their rules for using AI.",
      "noi": [
       [
        "What is wrong with the AI solution?",
        "Lời giải của AI sai ở đâu?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: AI là trợ lí, người học phải tự giải trước, kiểm chứng bằng vật lí và lẽ thường, ghi rõ phần AI hỗ trợ; giải pháp kĩ thuật phải an toàn và vì lợi ích cộng đồng.",
      "en": "T concludes: AI is an assistant; learners must solve the problem themselves first, check the answer with physics and common sense and say clearly what AI helped with; technical solutions must be safe and benefit the community.",
      "noi": [
       [
        "AI is your assistant, but you are the one who checks.",
        "AI là trợ lí, nhưng chính em là người kiểm tra."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (31 phút)",
     "en": "Activity 3. Practice (31 min)"
    },
    "slide": [
     14,
     20
    ],
    "tiet": 2,
    "phut": 31,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: group work, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Giải bài tập tính toán và giải thích thực tiễn: nén đẳng nhiệt, bóng thám không, bình khí bị vỡ, lượng khí thoát ra, nhận biết quá trình trên đồ thị p–T. Kiểm chứng lời giải Vận dụng 4 bằng mô phỏng; giải thích hiện tượng quả bóng giãn nở khi áp suất ngoài giảm; vận dụng phương trình Clapeyron cho khí cầu thám không. Củng cố kĩ năng giải nhanh các dạng bài tập, từ vựng Anh – Việt; giao sản phẩm số (3.1.NC1b) và quy tắc dùng AI (NLb).",
     "en": "Solve calculation problems and explain real-life facts: isothermal compression, the weather balloon, a tank that may burst, gas escaping, processes on a p–T graph. Check Practice 4 with a simulation; explain why a balloon expands when the outside pressure falls; use the Clapeyron equation for a weather balloon. Practise quick problem solving and vocabulary; set the digital product and the AI rules for homework."
    },
    "noiDung": {
     "vi": "Câu 1 (≈ 0,4 m³, đáp án C); Câu 2 (bóng thám không); Câu 3 (≈ 236,6 K ≈ −36,4 °C, ý nghĩa an toàn); Câu 4 (19 atm, chọn phần khí ở lại); Câu 5 (chỉ 1 → 2 đẳng tích). PhET Gas Properties: giữ V, bớt nửa số hạt, làm lạnh 5% ⇒ p₂ ≈ 0,48·p₁; video quả bóng trong chuông hút chân không; bảng đúng/sai khí cầu 34 m³ (Đ, S, Đ, S). Trò chơi “Triệu phú kiến thức – Hộp quà bí mật” 7 hộp; ghép thẻ 10 thuật ngữ; phần Ghi nhớ; nhiệm vụ về nhà; chào lớp.",
     "en": "Question 1 (≈ 0.4 m³, C); Question 2 (weather balloon); Question 3 (≈ 236.6 K ≈ −36.4 °C, safety); Question 4 (19 atm, follow the gas that stays); Question 5 (only 1 → 2 is isochoric). PhET Gas Properties: constant V, half the particles, 5% cooler ⇒ p₂ ≈ 0.48 p₁; the bell-jar balloon video; the 34 m³ balloon true–false table (T, F, T, F). The 7-box mystery game; matching 10 terms; Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Lời giải năm câu trong vở; câu giải thích bóng thám không; nhận xét an toàn về bình khí. Dự đoán và kết quả đọc trên áp kế mô phỏng; câu giải thích quả bóng to ra; bảng đúng/sai có lời giải. Đáp số các hộp quà (2,78 atm; 192 kPa; 0,069 kg; 372,5 K; 2 atm); kết quả ghép thẻ; HS ghi nhiệm vụ về nhà.",
     "en": "Solutions of the five questions; the weather balloon explanation; a safety comment on the gas tank. Predictions and gauge readings; an explanation of the growing balloon; the solved true–false table. Box answers (2.78 atm; 192 kPa; 0.069 kg; 372.5 K; 2 atm); matching results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao câu 1–2 cả lớp (slide 14, 5 phút), câu 3 và câu 4 theo nhóm (slide 15–16, 9 phút), câu 5 cá nhân (slide 17, 4 phút); nhóm nào đã lập bảng tính ở slide 12 thì dùng cột pV/T để kiểm tra. Nếu còn thời gian (hoặc tiết tăng cường): GV yêu cầu HS ghi dự đoán trước khi chạy mô phỏng và chiếu video (slide 18, 6 phút); giao bài đúng/sai (slide 19, 6 phút) theo nhóm. GV tổ chức trò chơi hộp quà theo 4 đội, 30 giây mỗi hộp (slide 20, 7 phút); trò chơi ghép thẻ (slide 21, 3 phút) – kiểm tra nhanh 4 từ khoá của bảng từ vựng; chiếu tổng kết (slide 22, 3 phút) và nhiệm vụ về nhà (slide 23, 2 phút).",
      "en": "T sets Questions 1–2 for the whole class (slide 14, 5 minutes), Questions 3 and 4 for groups (slides 15–16, 9 minutes) and Question 5 for individual work (slide 17, 4 minutes); groups that built a spreadsheet on slide 12 use the pV/T column to check. If there is time (or in an extra period): T asks Ss to write down a prediction before running the simulation and showing the video (slide 18, 6 minutes); T sets the true–false task (slide 19, 6 minutes) for groups. T organises the mystery-box game for 4 teams, 30 seconds per box (slide 20, 7 minutes); the card-matching game (slide 21, 3 minutes) is the quick check of 4 key words from the vocabulary list; T shows the summary (slide 22, 3 minutes) and the homework (slide 23, 2 minutes).",
      "noi": [
       [
        "Questions three and four: work in groups.",
        "Câu ba và câu bốn: làm theo nhóm."
       ],
       [
        "Write down your prediction before we run the simulation.",
        "Ghi dự đoán trước khi chạy mô phỏng."
       ],
       [
        "Now it's time for the mystery boxes. Each team chooses a box.",
        "Đến trò hộp quà bí mật. Mỗi đội chọn một hộp."
       ],
       [
        "Come to the board and match the words with their meanings.",
        "Lên bảng ghép từ với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "HS giơ ngón tay chọn đáp án câu 1; thảo luận cặp câu 2; nhóm giải câu 3, 4 trên bảng phụ; cá nhân phân tích đồ thị câu 5. HS dự đoán, quan sát GV thao tác PhET (hoặc một HS lên thao tác), xem video; nhóm tính từng ý đúng/sai. Các đội chọn hộp, dùng máy tính cầm tay, nêu hệ thức đã dùng; mỗi đội cử một bạn lên ghép thẻ; cả lớp đọc to phần Ghi nhớ.",
      "en": "Ss show the answer to Question 1 with their fingers; they discuss Question 2 in pairs; groups solve Questions 3 and 4 on a mini-board; each S analyses the graph in Question 5. Ss make predictions, watch T use PhET (or one S operates it) and watch the video; groups calculate each true–false statement. Teams choose a box, use their calculators and say which relation they used; each team sends one S to match the cards; the whole class reads the Remember box aloud.",
      "noi": [
       [
        "Show me your answer with your fingers: one, two, three or four.",
        "Giơ ngón tay chọn đáp án: một, hai, ba hay bốn."
       ],
       [
        "Watch the pressure gauge carefully.",
        "Quan sát kĩ áp kế."
       ],
       [
        "Which relation did you use?",
        "Em đã dùng hệ thức nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày câu 3, 4; HS khác chất vấn bằng câu hỏi gợi ý (Để bình ở 30 °C có an toàn không? Vì sao chọn phần khí ở lại?). HS so sánh số đọc được với dự đoán; đại diện nhóm báo cáo từng ý a–d kèm phép tính. Đội trả lời đúng và nêu đúng hệ thức được điểm; đội ghép nhanh nhất được thưởng.",
      "en": "Group representatives present Questions 3 and 4; other Ss challenge them with the prompt questions (Is it safe to keep the tank at 30 °C? Why do we follow the gas that stays?). Ss compare the readings with their predictions; group representatives report each statement a–d with their calculations. A team scores when it gives the right answer and the right relation; the fastest matching team gets a bonus.",
      "noi": [
       [
        "Is it safe to keep the tank at thirty degrees Celsius?",
        "Để bình ở 30 °C có an toàn không?"
       ],
       [
        "Why do we follow the gas that stays in the tank?",
        "Vì sao ta xét phần khí ở lại trong bình?"
       ],
       [
        "Was your prediction right?",
        "Dự đoán của em có đúng không?"
       ],
       [
        "Well done! Your team gets two points.",
        "Giỏi lắm! Đội em được hai điểm."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách chọn lượng khí xác định khi khí thoát ra; đường đẳng tích trên đồ thị p–T đi qua gốc O; nhấn mạnh an toàn khi nạp, cất giữ bình khí. GV chốt: mô phỏng và thí nghiệm thật xác nhận lời giải; quy tắc “12 m giảm 1 mmHg” chỉ đúng gần mặt đất. Không đủ giờ thì giao slide 19 về nhà. GV tổng kết ba bước giải, nhắc luôn dùng kelvin; giao sản phẩm số (sơ đồ tư duy hoặc 3–5 slide chương Khí lí tưởng) và 3 quy tắc dùng AI, nộp vào nhóm lớp; chuẩn bị Bài 14. Từ trường; chào lớp (slide 24).",
      "en": "T finalises how to choose a fixed amount of gas when some gas escapes; an isochoric line on a p–T graph passes through the origin O; T stresses safety when filling and storing gas tanks. T concludes: the simulation and the real experiment confirm the solution; the rule “1 mmHg less for every 12 m” is only true near the ground. If there is no time, slide 19 is set as homework. T sums up the three solving steps and reminds Ss to always use kelvins; T sets the digital product (a mind map or 3–5 slides on the ideal gas chapter) and 3 rules for using AI, to be sent to the class group; Ss prepare Lesson 14. Magnetic fields; T says goodbye (slide 24).",
      "noi": [
       [
        "On a p–T graph, an isochoric line passes through the origin.",
        "Trên đồ thị p–T, đường đẳng tích đi qua gốc toạ độ."
       ],
       [
        "To sum up: find the states, choose the relation and always use kelvins.",
        "Tóm lại: xác định các trạng thái, chọn hệ thức và luôn dùng kelvin."
       ],
       [
        "Next time we start a new chapter: magnetic fields. Goodbye, class.",
        "Buổi sau ta bắt đầu chương mới: từ trường. Chào cả lớp."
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
     21,
     24
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Củng cố kĩ năng giải nhanh các dạng bài tập, từ vựng Anh – Việt; giao sản phẩm số (3.1.NC1b) và quy tắc dùng AI (NLb).",
     "en": "Practise quick problem solving and vocabulary; set the digital product and the AI rules for homework."
    },
    "noiDung": {
     "vi": "Trò chơi “Triệu phú kiến thức – Hộp quà bí mật” 7 hộp; ghép thẻ 10 thuật ngữ; phần Ghi nhớ; nhiệm vụ về nhà; chào lớp.",
     "en": "The 7-box mystery game; matching 10 terms; Remember box; homework; goodbye."
    },
    "sanPham": {
     "vi": "Đáp số các hộp quà (2,78 atm; 192 kPa; 0,069 kg; 372,5 K; 2 atm); kết quả ghép thẻ; HS ghi nhiệm vụ về nhà.",
     "en": "Box answers (2.78 atm; 192 kPa; 0.069 kg; 372.5 K; 2 atm); matching results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV tổ chức trò chơi hộp quà theo 4 đội, 30 giây mỗi hộp (slide 20, 7 phút); trò chơi ghép thẻ (slide 21, 3 phút) – kiểm tra nhanh 4 từ khoá của bảng từ vựng; chiếu tổng kết (slide 22, 3 phút) và nhiệm vụ về nhà (slide 23, 2 phút).",
      "en": "T organises the mystery-box game for 4 teams, 30 seconds per box (slide 20, 7 minutes); the card-matching game (slide 21, 3 minutes) is the quick check of 4 key words from the vocabulary list; T shows the summary (slide 22, 3 minutes) and the homework (slide 23, 2 minutes).",
      "noi": [
       [
        "Now it's time for the mystery boxes. Each team chooses a box.",
        "Đến trò hộp quà bí mật. Mỗi đội chọn một hộp."
       ],
       [
        "Come to the board and match the words with their meanings.",
        "Lên bảng ghép từ với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Các đội chọn hộp, dùng máy tính cầm tay, nêu hệ thức đã dùng; mỗi đội cử một bạn lên ghép thẻ; cả lớp đọc to phần Ghi nhớ.",
      "en": "Teams choose a box, use their calculators and say which relation they used; each team sends one S to match the cards; the whole class reads the Remember box aloud.",
      "noi": [
       [
        "Which relation did you use?",
        "Em đã dùng hệ thức nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đội trả lời đúng và nêu đúng hệ thức được điểm; đội ghép nhanh nhất được thưởng.",
      "en": "A team scores when it gives the right answer and the right relation; the fastest matching team gets a bonus.",
      "noi": [
       [
        "Well done! Your team gets two points.",
        "Giỏi lắm! Đội em được hai điểm."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV tổng kết ba bước giải, nhắc luôn dùng kelvin; giao sản phẩm số (sơ đồ tư duy hoặc 3–5 slide chương Khí lí tưởng) và 3 quy tắc dùng AI, nộp vào nhóm lớp; chuẩn bị Bài 14. Từ trường; chào lớp (slide 24).",
      "en": "T sums up the three solving steps and reminds Ss to always use kelvins; T sets the digital product (a mind map or 3–5 slides on the ideal gas chapter) and 3 rules for using AI, to be sent to the class group; Ss prepare Lesson 14. Magnetic fields; T says goodbye (slide 24).",
      "noi": [
       [
        "To sum up: find the states, choose the relation and always use kelvins.",
        "Tóm lại: xác định các trạng thái, chọn hệ thức và luôn dùng kelvin."
       ],
       [
        "Next time we start a new chapter: magnetic fields. Goodbye, class.",
        "Buổi sau ta bắt đầu chương mới: từ trường. Chào cả lớp."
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
    "vi": "Bài 13. Bài tập về khí lí tưởng",
    "en": "Lesson 13. Problems on ideal gases"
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
      "vi": "Thời lượng: 2 tiết · Tuần 16–17 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 16–17 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today is a problem-solving lesson about ideal gases.",
     "Chào cả lớp. Hôm nay là bài giải bài tập về khí lí tưởng."
    ],
    [
     "We will learn a clear method and solve many problems together.",
     "Ta sẽ học một phương pháp rõ ràng và cùng giải nhiều bài tập."
    ],
    [
     "We will also learn to use AI honestly and check its answers.",
     "Ta cũng học cách dùng AI trung thực và kiểm tra câu trả lời của nó."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 52, please.",
     "Các em mở sách trang 52."
    ],
    [
     "Get your calculators ready.",
     "Chuẩn bị máy tính cầm tay."
    ]
   ],
   "tu": [
    [
     "problem",
     "/ˈprɒbləm/",
     "bài tập, bài toán"
    ],
    [
     "method",
     "/ˈmeθəd/",
     "phương pháp"
    ],
    [
     "ideal gas",
     "/aɪˈdiːəl ɡæs/",
     "khí lí tưởng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 16–17, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Lưu ý khi giải bài tập, II. Bài tập ví dụ 1–3 và Hoạt động tr.54 (slide 2–11). Tiết 2: hoạt động năng lực số/AI, bài tập vận dụng 1–5, trò chơi, củng cố, thí nghiệm kiểm chứng (slide 18, phần thêm), tổng kết (slide 12–23). Bài soạn gộp hai bộ PowerPoint: KGV (phiếu học tập, trắc nghiệm, đúng/sai, vận dụng) và PPTVL 12 (trò chơi khởi động, bảng công thức, lời giải, trò chơi “Triệu phú kiến thức”). Trang SGK: Bài 13 ở tr.52–54 (Hoạt động và bài tập Vận dụng 1–5 ở tr.54) – đã đối chiếu với trang lời giải SGK (vietjack.com, loigiaihay.com)."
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
       "vi": "**Kiến thức:** Củng cố, hệ thống hoá mô hình động học phân tử, các định luật Boyle, Charles và phương trình trạng thái của khí lí tưởng.",
       "en": "**Knowledge:** Review and organise the kinetic molecular model, Boyle's law, Charles's law and the equation of state of an ideal gas."
      },
      {
       "vi": "**Kiến thức:** Vận dụng giải bài tập tính toán và giải thích, chứng minh một số vấn đề thực tiễn của chương Khí lí tưởng.",
       "en": "**Knowledge:** Solve calculation problems and explain or prove some real-life facts from the chapter on ideal gases."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức vào tình huống phức hợp; phân tích sự biến đổi các thông số trạng thái trong các quá trình nhiệt động.",
       "en": "**Skills:** Apply knowledge to complex situations; analyse how the state variables change in thermodynamic processes."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động tìm tài liệu; trách nhiệm cao trong nhóm; trung thực khi ghi kết quả thảo luận, giải bài tập.",
       "en": "**Attitudes:** Study hard and look for materials; be very responsible in your group; record discussions and solutions honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Một số lưu ý khi giải bài tập về khí lí tưởng · II. Bài tập ví dụ · III. Bài tập vận dụng",
      "en": "Outline: I. Tips for solving ideal gas problems · II. Worked examples · III. Practice problems"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "The key skill today is to find the states and choose the right formula.",
     "Kĩ năng chính hôm nay là xác định các trạng thái và chọn đúng công thức."
    ]
   ],
   "hoiGV": [
    [
     "Which formulas have we learnt in this chapter?",
     "Chương này ta đã học những công thức nào?",
     "Boyle, Charles, p₁V₁/T₁ = p₂V₂/T₂, pV = nRT, p = (1/3)μm⟨v²⟩, Ēk = (3/2)kT."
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
     "review",
     "/rɪˈvjuː/",
     "ôn tập, củng cố"
    ],
    [
     "process",
     "/ˈprəʊses/",
     "quá trình"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
  },
  {
   "phut": 1,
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
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Tổ chức, sắp xếp số liệu p, V, T vào bảng hệ thống trong môi trường số để phân tích quy luật biến đổi.",
         "en": "Organise p, V, T data into summary tables in a digital tool to analyse how they change."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng công cụ số, phần mềm tính toán để tính nhanh, chính xác trong các tình huống nhiệt động phức hợp.",
         "en": "Use digital tools and calculation software to work quickly and accurately in complex thermal problems."
        }
       ],
       [
        {
         "vi": "3.1.NC1b",
         "en": "3.1.NC1b"
        },
        {
         "vi": "Tự thiết kế sơ đồ tư duy số hoặc slide trình bày để giải thích, chứng minh vấn đề thực tiễn về khí lí tưởng.",
         "en": "Design a digital mind map or slides to explain and prove a real-life fact about ideal gases."
        }
       ],
       [
        {
         "vi": "AI – NLb",
         "en": "AI – NLb"
        },
        {
         "vi": "Đánh giá nguyên tắc đạo đức khi dùng chatbot giải bài tập (liêm chính học thuật); đề xuất quy tắc dùng kết quả AI có trách nhiệm.",
         "en": "Judge the ethics of using chatbots for homework (academic honesty); suggest rules for using AI answers responsibly."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Cải tiến câu lệnh (prompt) để AI phân tích đúng các quá trình biến đổi trạng thái; so sánh, kiểm chứng lời giải AI bằng kiến thức vật lí.",
         "en": "Improve prompts so the AI analyses gas processes correctly; compare and check AI solutions with physics."
        }
       ],
       [
        {
         "vi": "AI – NLa",
         "en": "AI – NLa"
        },
        {
         "vi": "Đánh giá giải pháp kĩ thuật về chất khí do AI đề xuất (bình chứa, điều hoà không khí) theo lợi ích cộng đồng.",
         "en": "Judge gas-related technical solutions suggested by AI (gas containers, air conditioning) by their benefit to the community."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: dùng AI như một “trợ lí cá nhân” hỗ trợ giải bài toán phức hợp và rèn tư duy phản biện về độ chính xác của công nghệ.",
      "en": "AI goal: use AI as a “personal assistant” for complex problems and think critically about how accurate the technology is."
     }
    }
   ],
   "giang": [
    [
     "Today AI can be your assistant, but you are the one who checks.",
     "Hôm nay AI có thể là trợ lí của em, nhưng chính em là người kiểm tra."
    ],
    [
     "You will organise data in a spreadsheet and test AI solutions.",
     "Các em sẽ sắp xếp số liệu trong bảng tính và kiểm tra lời giải của AI."
    ]
   ],
   "hoiGV": [
    [
     "Is it honest to copy an AI solution as your homework?",
     "Chép nguyên lời giải AI làm bài về nhà có trung thực không?",
     "No; we must solve it ourselves and say how we used AI (không; phải tự giải và ghi rõ cách dùng AI)."
    ]
   ],
   "tu": [
    [
     "academic honesty",
     "/ˌækəˈdemɪk ˈɒnəsti/",
     "liêm chính học thuật"
    ],
    [
     "assistant",
     "/əˈsɪstənt/",
     "trợ lí"
    ],
    [
     "critical thinking",
     "/ˈkrɪtɪkl ˈθɪŋkɪŋ/",
     "tư duy phản biện"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 12–13 và nhiệm vụ về nhà."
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
        "ideal gas",
        "khí lí tưởng",
        "The equation of state for an ideal gas can be expressed as pV = nRT."
       ],
       [
        "thermodynamic temperature",
        "nhiệt độ nhiệt động lực học",
        "The thermodynamic temperature must be measured in kelvins rather than degrees Celsius."
       ],
       [
        "amount of substance",
        "lượng chất (số mol)",
        "The amount of substance is an SI base quantity with the base unit mol."
       ],
       [
        "molar mass",
        "khối lượng mol",
        "The mass of the gas can be determined if both the amount of substance and the molar mass are known."
       ],
       [
        "pressure",
        "áp suất",
        "Explain how molecular movement causes the pressure exerted by a gas."
       ],
       [
        "volume",
        "thể tích",
        "The volume of the rigid container remains constant during the isochoric cooling process."
       ],
       [
        "mass",
        "khối lượng",
        "A fixed mass of gas undergoes an expansion at a constant temperature."
       ],
       [
        "isochoric",
        "đẳng tích",
        "Because the container's volume is fixed, the cooling process is isochoric."
       ],
       [
        "isobaric",
        "đẳng áp",
        "In an isobaric process, the volume of a fixed mass of gas is directly proportional to its thermodynamic temperature."
       ],
       [
        "isothermal",
        "đẳng nhiệt",
        "The air in the syringe is compressed isothermally when the piston is pushed in slowly."
       ],
       [
        "atmospheric pressure",
        "áp suất khí quyển",
        "Atmospheric pressure pushes down uniformly on the lid of the cylindrical container."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Quá trình là đẳng tích vì thể tích bình không đổi.”",
       "en": "Useful language: “The process is isochoric because the volume of the container is fixed.”"
      },
      {
       "vi": "Mẫu câu: “Trước hết, em đổi nhiệt độ sang kelvin: T = t + 273.”",
       "en": "Useful language: “First, I convert the temperature to kelvins: T = t + 273.”"
      },
      {
       "vi": "Mẫu câu: “Lượng chất bằng khối lượng khí chia cho khối lượng mol.”",
       "en": "Useful language: “The amount of substance equals the mass of the gas divided by its molar mass.”"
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
     "Listen and repeat: thermodynamic temperature, isochoric, isothermal, molar mass.",
     "Nghe và nhắc lại: thermodynamic temperature, isochoric, isothermal, molar mass."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “đẳng tích”?",
     "Từ nào có nghĩa là “đẳng tích”?",
     "Isochoric."
    ],
    [
     "In which unit must we measure the thermodynamic temperature?",
     "Nhiệt độ nhiệt động lực học phải đo bằng đơn vị nào?",
     "In kelvins (K), not in degrees Celsius."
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
     "thermodynamic temperature",
     "/ˌθɜːməʊdaɪˈnæmɪk ˈtemprətʃə(r)/",
     "nhiệt độ nhiệt động lực học"
    ],
    [
     "isochoric",
     "/ˌaɪsəˈkɒrɪk/",
     "đẳng tích"
    ],
    [
     "isothermal",
     "/ˌaɪsəˈθɜːml/",
     "đẳng nhiệt"
    ],
    [
     "molar mass",
     "/ˈməʊlə mæs/",
     "khối lượng mol"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (thermodynamic, isochoric, isothermal); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: isothermal, isobaric, isochoric, amount of substance). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.13 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý thuật ngữ: bài giảng có chỗ dùng “absolute temperature” (nhiệt độ tuyệt đối) và “amount of gas” (lượng khí) – cùng nghĩa với “thermodynamic temperature”, “amount of substance” trong bảng từ; SGK gọi pV = nRT là phương trình Clapeyron, tài liệu tiếng Anh gọi là “equation of state for an ideal gas” – cả hai cách gọi đều dùng được."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Chọn hệ thức cho từng tình huống",
    "en": "Period 1 · Activity 1. Warm-up: choosing the right equation for each situation"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: hoàn thành bảng",
    "en": "Worksheet 1: complete the table"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Đẳng nhiệt",
        "en": "Isothermal"
       },
       {
        "vi": "Đẳng tích",
        "en": "Isochoric"
       },
       {
        "vi": "Đẳng áp",
        "en": "Isobaric"
       }
      ],
      "hang": [
       [
        {
         "vi": "Thông số không đổi",
         "en": "Constant"
        },
        {
         "vi": "T",
         "en": "T"
        },
        {
         "vi": "V",
         "en": "V"
        },
        {
         "vi": "p",
         "en": "p"
        }
       ],
       [
        {
         "vi": "Hệ thức",
         "en": "Relation"
        },
        {
         "vi": "pV = hằng số",
         "en": "pV = constant"
        },
        {
         "vi": "p/T = hằng số",
         "en": "p/T = constant"
        },
        {
         "vi": "V/T = hằng số",
         "en": "V/T = constant"
        }
       ],
       [
        {
         "vi": "Hai trạng thái",
         "en": "Two states"
        },
        {
         "vi": "p₁V₁ = p₂V₂",
         "en": "p₁V₁ = p₂V₂"
        },
        {
         "vi": "p₁/T₁ = p₂/T₂",
         "en": "p₁/T₁ = p₂/T₂"
        },
        {
         "vi": "V₁/T₁ = V₂/T₂",
         "en": "V₁/T₁ = V₂/T₂"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Khi m = hằng số và cả ba thông số thay đổi: **p₁V₁/T₁ = p₂V₂/T₂**. Với n mol khí: **pV = nRT**.",
      "en": "With m constant and all three variables changing: **p₁V₁/T₁ = p₂V₂/T₂**. For n moles: **pV = nRT**."
     }
    }
   ],
   "giang": [
    [
     "Let's fill in the table together. Which variable is constant in each process?",
     "Cùng điền bảng. Mỗi quá trình có thông số nào không đổi?"
    ],
    [
     "All these relations come from one equation of state.",
     "Mọi hệ thức này đều suy ra từ một phương trình trạng thái."
    ]
   ],
   "hoiGV": [
    [
     "Which relation is true for an isochoric process?",
     "Quá trình đẳng tích có hệ thức nào?",
     "p₁/T₁ = p₂/T₂."
    ],
    [
     "What must be constant for all these relations?",
     "Điều kiện chung của các hệ thức này là gì?",
     "A fixed mass of gas (khối lượng khí xác định)."
    ]
   ],
   "lenh": [
    [
     "Complete the worksheet with your partner. You have two minutes.",
     "Hoàn thành phiếu cùng bạn trong hai phút."
    ]
   ],
   "tu": [
    [
     "isothermal",
     "/ˌaɪsəˈθɜːml/",
     "đẳng nhiệt"
    ],
    [
     "isochoric",
     "/ˌaɪsəˈkɒrɪk/",
     "đẳng tích"
    ],
    [
     "isobaric",
     "/ˌaɪsəˈbærɪk/",
     "đẳng áp"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “KHỞI ĐỘNG – PHIẾU HỌC TẬP SỐ 1” (bảng ba quá trình với chỗ trống, m = hằng số, số mol n). Chiếu bảng trống, gọi 3 học sinh điền 3 cột."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Chọn hệ thức cho từng tình huống",
    "en": "Period 1 · Activity 1. Warm-up: choosing the right equation for each situation"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Câu cá đúng – sai",
    "en": "Warm-up game: True or false fishing"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi nhóm giơ thẻ ✔ hoặc ✘. Đúng +20 điểm, sai −10 điểm. 15 giây mỗi câu.",
      "en": "Each group shows ✔ or ✘. Right: +20 points, wrong: −10 points. 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Khí lí tưởng là khí mà các phân tử chỉ tương tác với nhau khi va chạm.",
        "en": "An ideal gas is a gas whose molecules interact only when they collide.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Ở áp suất không đổi, thể tích của một lượng khí lí tưởng tỉ lệ nghịch với nhiệt độ tuyệt đối.",
        "en": "At constant pressure, the volume of a fixed amount of ideal gas is inversely proportional to its absolute temperature.",
        "dung": false,
        "giai": {
         "vi": "Sai. Tỉ lệ thuận (định luật Charles).",
         "en": "False. It is directly proportional (Charles's law)."
        }
       },
       {
        "vi": "Định luật Boyle cho quá trình đẳng nhiệt: p₁V₁ = p₂V₂.",
        "en": "Boyle's law for an isothermal process: p₁V₁ = p₂V₂.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Phương trình Clapeyron là pV = 2nRT.",
        "en": "The Clapeyron equation is pV = 2nRT.",
        "dung": false,
        "giai": {
         "vi": "Sai. pV = nRT.",
         "en": "False. pV = nRT."
        }
       },
       {
        "vi": "Hằng số khí lí tưởng R = 9,31 J/(mol·K).",
        "en": "The ideal gas constant is R = 9.31 J/(mol·K).",
        "dung": false,
        "giai": {
         "vi": "Sai. R = 8,31 J/(mol·K).",
         "en": "False. R = 8.31 J/(mol·K)."
        }
       },
       {
        "vi": "Áp suất chất khí theo mô hình động học phân tử là p = (1/3)μm⟨v²⟩.",
        "en": "In the kinetic model, gas pressure is p = (1/3)μm⟨v²⟩.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Mô hình khí lí tưởng giúp giải thích hiện tượng, phân tích quá trình và thiết kế các thiết bị dùng chất khí.",
        "en": "The ideal gas model helps us explain events, analyse processes and design machines that use gases.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen and decide: true or false? Show your card.",
     "Nghe và quyết định: đúng hay sai? Giơ thẻ lên."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Correct it, please.",
     "Vì sao sai? Em sửa lại nhé.",
     "Students give the correct statement (học sinh nói câu đúng)."
    ]
   ],
   "lenh": [
    [
     "You have fifteen seconds.",
     "Các em có mười lăm giây."
    ],
    [
     "Time's up! Show your answers.",
     "Hết giờ! Giơ đáp án lên."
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
     "interact",
     "/ˌɪntərˈækt/",
     "tương tác"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, trò chơi khởi động “Câu cá” (7 câu đúng/sai, luật +20/−10 điểm). Đã chỉnh câu 4 (PowerPoint gọi pV = nRT là “phương trình trạng thái”; SGK gọi là phương trình Clapeyron). Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút) nên tiết 1 trả 4 phút ở phần mở đầu – slide 3 (năng lực số & AI) 2 → 1 phút, Phiếu học tập 1 (slide 5) 4 → 3 phút, trò chơi này 5 → 3 phút: chơi 4 câu (câu 2, 3, 4, 5), các câu còn lại dùng nếu còn giờ."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Bài tập đồ thị",
    "en": "Period 1 · Activity 2.1. Graph problems"
   },
   "tieu": {
    "vi": "I. Một số lưu ý khi giải bài tập về khí lí tưởng",
    "en": "I. Tips for solving ideal gas problems"
   },
   "khoi": [
    {
     "p": {
      "vi": "**1. Bài tập định tính:** vận dụng mô hình khí lí tưởng và mối quan hệ giữa p, V, T để giải thích hiện tượng, ứng dụng thực tế. Chú ý điều kiện **khối lượng khí xác định**.",
      "en": "**1. Qualitative problems:** use the ideal gas model and the links between p, V and T to explain events and uses. Check that the **mass of gas is fixed**."
     }
    },
    {
     "p": {
      "vi": "**2. Bài tập định lượng** (chủ yếu về sự chuyển trạng thái) – ba bước:",
      "en": "**2. Quantitative problems** (mostly about changes of state) – three steps:"
     }
    },
    {
     "ds": [
      {
       "vi": "Xác định lượng khí có thay đổi không; có biết khối lượng, khối lượng mol hoặc số mol không.",
       "en": "Decide whether the amount of gas changes; check whether the mass, molar mass or number of moles is given."
      },
      {
       "vi": "Xác định trạng thái đầu, trạng thái cuối và quá trình chuyển trạng thái.",
       "en": "Find the initial state, the final state and the process between them."
      },
      {
       "vi": "Xác định các thông số của từng trạng thái: V, p, T, m, M, n → chọn hệ thức thích hợp.",
       "en": "List the variables of each state: V, p, T, m, M, n → choose the right relation."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**3. Bài tập thí nghiệm:** xử lí số liệu, biểu diễn mối quan hệ giữa p, V, T bằng đồ thị trên các hệ trục khác nhau để rút ra kết luận.",
      "en": "**3. Experimental problems:** process the data and draw graphs of p, V, T on different axes to reach conclusions."
     }
    }
   ],
   "giang": [
    [
     "There are three kinds of problems: qualitative, quantitative and experimental.",
     "Có ba loại bài tập: định tính, định lượng và thí nghiệm."
    ],
    [
     "For calculations, follow three steps.",
     "Với bài tính toán, làm theo ba bước."
    ],
    [
     "Step one: does the amount of gas change? Step two: find the states. Step three: list the variables.",
     "Bước một: lượng khí có đổi không? Bước hai: xác định các trạng thái. Bước ba: liệt kê các thông số."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between qualitative and quantitative problems?",
     "Bài tập định tính và định lượng khác nhau thế nào?",
     "Qualitative: explain without numbers; quantitative: calculate (định tính: giải thích; định lượng: tính toán)."
    ]
   ],
   "lenh": [
    [
     "Copy the three steps into your notebook.",
     "Chép ba bước vào vở."
    ]
   ],
   "tu": [
    [
     "qualitative",
     "/ˈkwɒlɪtətɪv/",
     "định tính"
    ],
    [
     "quantitative",
     "/ˈkwɒntɪtətɪv/",
     "định lượng"
    ],
    [
     "experimental",
     "/ɪkˌsperɪˈmentl/",
     "thuộc thí nghiệm"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị) · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV và PPTVL 12, mục I (1. định tính, 2. định lượng – ba bước, 3. thí nghiệm); bộ PPTVL 12 (tệp .ppt cũ) tóm tắt cùng ba bước."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Bài tập đồ thị",
    "en": "Period 1 · Activity 2.1. Graph problems"
   },
   "tieu": {
    "vi": "Chọn hệ thức thích hợp",
    "en": "Choosing the right relation"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Tình huống",
        "en": "Situation"
       },
       {
        "vi": "Hệ thức",
        "en": "Relation"
       }
      ],
      "hang": [
       [
        {
         "vi": "Lượng khí không đổi, T không đổi",
         "en": "Fixed amount, constant T"
        },
        {
         "vi": "p₁V₁ = p₂V₂ (Boyle)",
         "en": "p₁V₁ = p₂V₂ (Boyle)"
        }
       ],
       [
        {
         "vi": "Lượng khí không đổi, p không đổi",
         "en": "Fixed amount, constant p"
        },
        {
         "vi": "V₁/T₁ = V₂/T₂ (Charles)",
         "en": "V₁/T₁ = V₂/T₂ (Charles)"
        }
       ],
       [
        {
         "vi": "Lượng khí không đổi, V không đổi",
         "en": "Fixed amount, constant V"
        },
        {
         "vi": "p₁/T₁ = p₂/T₂ (đẳng tích)",
         "en": "p₁/T₁ = p₂/T₂ (isochoric)"
        }
       ],
       [
        {
         "vi": "Lượng khí không đổi, cả ba thông số thay đổi",
         "en": "Fixed amount, all three change"
        },
        {
         "vi": "p₁V₁/T₁ = p₂V₂/T₂",
         "en": "p₁V₁/T₁ = p₂V₂/T₂"
        }
       ],
       [
        {
         "vi": "Lượng khí thay đổi, hoặc cần tìm m, n",
         "en": "Amount changes, or m, n needed"
        },
        {
         "vi": "pV = nRT = (m/M)RT",
         "en": "pV = nRT = (m/M)RT"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Lưu ý đơn vị:** T bắt buộc dùng kelvin: T = t + 273. V, p, m, M không nhất thiết dùng đơn vị SI, miễn là **thống nhất ở hai vế**. Riêng pV = nRT với R = 8,31 J/(mol·K) thì p (Pa), V (m³).",
      "en": "**Units:** T must be in kelvin: T = t + 273. V, p, m, M need not be SI units, as long as **both sides use the same units**. But pV = nRT with R = 8.31 J/(mol·K) needs p in Pa and V in m³."
     }
    }
   ],
   "giang": [
    [
     "This table helps you choose a formula quickly.",
     "Bảng này giúp em chọn công thức nhanh."
    ],
    [
     "Temperature must always be in kelvin.",
     "Nhiệt độ luôn phải tính bằng kelvin."
    ],
    [
     "Other units can be litres or atmospheres, if both sides are the same.",
     "Các đơn vị khác có thể là lít hay atm, miễn là hai vế như nhau."
    ]
   ],
   "hoiGV": [
    [
     "Can we use litres in p₁V₁ = p₂V₂?",
     "Có dùng lít trong p₁V₁ = p₂V₂ được không?",
     "Yes, if both V₁ and V₂ are in litres (được, nếu cả hai cùng đơn vị lít)."
    ],
    [
     "Can we use litres in pV = nRT with R = 8.31?",
     "Có dùng lít trong pV = nRT với R = 8,31 được không?",
     "No, V must be in m³ (không, V phải là m³)."
    ]
   ],
   "tu": [
    [
     "unit",
     "/ˈjuːnɪt/",
     "đơn vị"
    ],
    [
     "consistent",
     "/kənˈsɪstənt/",
     "thống nhất"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, bảng “công thức – ý nghĩa – cách dùng” (PowerPoint ghi R = 8,314 J/(mol.K); SGK dùng 8,31) và KGV, ô “LƯU Ý” về đơn vị."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Bài tập đồ thị",
    "en": "Period 1 · Activity 2.1. Graph problems"
   },
   "tieu": {
    "vi": "Ví dụ 1: Mở nắp bình",
    "en": "Example 1: Opening the lid"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bình hình trụ dung tích 8 lít, đặt thẳng đứng, đậy kín bằng nắp khối lượng 2 kg, đường kính 20 cm. Khí trong bình ở 100 °C, áp suất bằng áp suất khí quyển 10⁵ Pa. Khi nhiệt độ giảm còn 20 °C: a) áp suất khí trong bình? b) lực tối thiểu để mở nắp? (g = 9,8 m/s²)",
      "en": "An upright 8-litre cylinder is closed by a 2 kg lid of diameter 20 cm. The gas inside is at 100 °C and atmospheric pressure 10⁵ Pa. When it cools to 20 °C: a) find the gas pressure; b) find the minimum force to open the lid. (g = 9.8 m/s²)"
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai13/nap-binh.svg",
        "alt": "Các lực tác dụng lên nắp bình: lực kéo F và áp lực p2S hướng lên; trọng lực mg và áp lực p1S hướng xuống",
        "w": 800,
        "h": 380
       }
      ],
      [
       {
        "p": {
         "vi": "**a)** Lượng khí và thể tích không đổi ⇒ đẳng tích: p₂ = p₁·T₂/T₁ = 10⁵ · 293/373 ≈ **7,86·10⁴ Pa**.",
         "en": "**a)** Fixed amount and volume ⇒ isochoric: p₂ = p₁·T₂/T₁ = 10⁵ × 293/373 ≈ **7.86 × 10⁴ Pa**."
        }
       },
       {
        "p": {
         "vi": "**b)** F + p₂S = mg + p₁S ⇒ F = mg + (p₁ − p₂)S, với S = π(0,1)² ≈ 0,0314 m²: F ≈ 19,6 + 21 450 · 0,0314 ≈ **693 N**.",
         "en": "**b)** F + p₂S = mg + p₁S ⇒ F = mg + (p₁ − p₂)S, with S = π(0.1)² ≈ 0.0314 m²: F ≈ 19.6 + 21 450 × 0.0314 ≈ **693 N**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "The gas cools at constant volume, so its pressure falls.",
     "Khí lạnh đi khi thể tích không đổi nên áp suất giảm."
    ],
    [
     "The air outside pushes the lid down harder than the gas inside pushes it up.",
     "Không khí bên ngoài ép nắp xuống mạnh hơn khí bên trong đẩy lên."
    ],
    [
     "So we need a big force, almost seven hundred newtons, to open it.",
     "Vì vậy cần một lực lớn, gần bảy trăm niutơn, để mở nắp."
    ]
   ],
   "hoiGV": [
    [
     "Which forces act on the lid?",
     "Những lực nào tác dụng lên nắp?",
     "F, weight mg, p₁S from outside, p₂S from inside."
    ],
    [
     "Why is a jar of hot food hard to open after it cools?",
     "Vì sao lọ thức ăn nóng để nguội lại khó mở?",
     "The gas inside cools, its pressure falls below atmospheric pressure (áp suất khí bên trong giảm)."
    ]
   ],
   "lenh": [
    [
     "Draw the forces on the lid in your notebook.",
     "Vẽ các lực tác dụng lên nắp vào vở."
    ]
   ],
   "tu": [
    [
     "lid",
     "/lɪd/",
     "nắp"
    ],
    [
     "diameter",
     "/daɪˈæmɪtə(r)/",
     "đường kính"
    ],
    [
     "weight",
     "/weɪt/",
     "trọng lượng"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, Ví dụ 1 (lời giải đẳng tích, F + p₂S = mg + p₁S, F = 692 N) và tệp .ppt cũ (phân tích 4 lực). Đã tính lại: p₂ = 78 552 Pa; F = 693,4 N – PowerPoint ghi 692 N do làm tròn p₂ = 0,786·10⁵ Pa. Liên hệ: mở nắp nồi cơm, lọ mứt khi đã nguội."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Bài tập đồ thị",
    "en": "Period 1 · Activity 2.1. Graph problems"
   },
   "tieu": {
    "vi": "Ví dụ 2: So sánh T₁ và T₂ trên đồ thị p–V (và Hoạt động tr.54, câu 1)",
    "en": "Example 2: Comparing T₁ and T₂ on a p–V graph (and Activity, p. 54, question 1)"
   },
   "khoi": [
    {
     "hinh": "vl12-bai13/hai-duong-dang-nhiet.svg",
     "alt": "Hai đường đẳng nhiệt T1, T2; đường đẳng áp MC cắt tại (1), (2) với V1 < V2; đường đẳng tích cắt tại (1'), (2') với p1 < p2",
     "w": 800,
     "h": 400,
     "chu": {
      "vi": "Hình 13.1–13.2 (vẽ lại): cách so sánh nhiệt độ hai đường đẳng nhiệt.",
      "en": "Figures 13.1–13.2 (redrawn): how to compare the temperatures of two isotherms."
     }
    },
    {
     "ds": [
      {
       "vi": "**Cách 1 (đẳng áp, SGK):** kẻ đường đẳng áp MC cắt hai đường đẳng nhiệt tại (1), (2). Cùng áp suất, V₁ < V₂ ⇒ **T₁ < T₂** (định luật Charles).",
       "en": "**Method 1 (isobaric, textbook):** draw the isobar MC crossing the isotherms at (1) and (2). Same pressure, V₁ < V₂ ⇒ **T₁ < T₂** (Charles's law)."
      },
      {
       "vi": "**Cách 2 (đẳng tích – Hoạt động):** kẻ đường song song trục p cắt hai đường tại (1'), (2'). Cùng thể tích, p₁ < p₂ ⇒ **T₁ < T₂** (p/T = hằng số).",
       "en": "**Method 2 (isochoric – Activity):** draw a line parallel to the p-axis crossing the curves at (1') and (2'). Same volume, p₁ < p₂ ⇒ **T₁ < T₂** (p/T = constant)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Which isotherm is hotter? Draw a horizontal line: at the same pressure, the hotter gas has a bigger volume.",
     "Đường nào nóng hơn? Kẻ một đường ngang: cùng áp suất, khí nóng hơn có thể tích lớn hơn."
    ],
    [
     "Or draw a vertical line: at the same volume, the hotter gas has a higher pressure.",
     "Hoặc kẻ một đường thẳng đứng: cùng thể tích, khí nóng hơn có áp suất lớn hơn."
    ]
   ],
   "hoiGV": [
    [
     "On a p–V graph, is the hotter isotherm closer to or further from the origin?",
     "Trên đồ thị p–V, đường đẳng nhiệt nóng hơn ở gần hay xa gốc toạ độ?",
     "Further from the origin (xa gốc hơn)."
    ]
   ],
   "tu": [
    [
     "isotherm",
     "/ˈaɪsəθɜːm/",
     "đường đẳng nhiệt"
    ],
    [
     "isobar",
     "/ˈaɪsəbɑː(r)/",
     "đường đẳng áp"
    ],
    [
     "isochore",
     "/ˈaɪsəkɔː(r)/",
     "đường đẳng tích"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, Ví dụ 2 (đường đẳng áp MC) và lời giải Phiếu học tập số 1 câu 1 = Hoạt động SGK tr.54 câu 1 (đường đẳng tích) – có cả trong KGV. Hình vẽ lại, chỉ minh hoạ định tính."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Bài tập lượng khí thay đổi",
    "en": "Period 1 · Activity 2.2. Problems where the amount of gas changes"
   },
   "tieu": {
    "vi": "Ví dụ 3: Lượng khí thay đổi (và Hoạt động tr.54, câu 2)",
    "en": "Example 3: The amount of gas changes (and Activity, p. 54, question 2)"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bình kín thể tích không đổi chứa m₁ = 1,00 kg khí ở p₁ = 10⁷ Pa. Lấy bớt khí đến khi áp suất còn p₂ = 2,5·10⁶ Pa, nhiệt độ không đổi. Tính khối lượng khí đã lấy ra.",
      "en": "A rigid closed tank holds m₁ = 1.00 kg of gas at p₁ = 10⁷ Pa. Gas is let out until p₂ = 2.5 × 10⁶ Pa, at constant temperature. Find the mass let out."
     }
    },
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Cách 1 (Clapeyron):** p₁V = (m₁/M)RT; p₂V = (m₂/M)RT ⇒ m₂ = m₁·p₂/p₁ = 1 · 0,25 = 0,25 kg. Lấy ra Δm = 1 − 0,25 = **0,75 kg**.",
         "en": "**Method 1 (Clapeyron):** p₁V = (m₁/M)RT; p₂V = (m₂/M)RT ⇒ m₂ = m₁·p₂/p₁ = 1 × 0.25 = 0.25 kg. Let out Δm = 1 − 0.25 = **0.75 kg**."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Cách 2 (p₁V₁/T₁ = p₂V₂/T₂):** xét cả 1 kg khí giãn đẳng nhiệt tới p₂: V₂ = V·p₁/p₂ = 4V. Phần còn trong bình chiếm V, tức 1/4 lượng khí = 0,25 kg ⇒ lấy ra **0,75 kg**.",
         "en": "**Method 2 (p₁V₁/T₁ = p₂V₂/T₂):** let the whole 1 kg expand isothermally to p₂: V₂ = V·p₁/p₂ = 4V. The part left in the tank fills V, that is 1/4 of the gas = 0.25 kg ⇒ **0.75 kg** let out."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở bài này, vì sao không áp dụng trực tiếp p₁V₁/T₁ = p₂V₂/T₂ cho “khí trong bình”?",
       "en": "Why can't we use p₁V₁/T₁ = p₂V₂/T₂ directly for “the gas in the tank”?"
      },
      "chon": [
       {
        "vi": "Vì lượng khí trong bình thay đổi.",
        "en": "Because the amount of gas in the tank changes."
       },
       {
        "vi": "Vì nhiệt độ thay đổi.",
        "en": "Because the temperature changes."
       },
       {
        "vi": "Vì áp suất quá lớn.",
        "en": "Because the pressure is too high."
       },
       {
        "vi": "Vì bình không kín.",
        "en": "Because the tank is not closed."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Phương trình trạng thái chỉ đúng cho một khối lượng khí xác định; ở đây khối lượng khí trong bình giảm.",
       "en": "The equation of state is for a fixed mass of gas; here the mass in the tank decreases."
      }
     }
    }
   ],
   "giang": [
    [
     "Here the amount of gas changes, so we use p V equals m over M R T.",
     "Ở đây lượng khí thay đổi nên ta dùng pV = (m/M)RT."
    ],
    [
     "At the same volume and temperature, the mass is proportional to the pressure.",
     "Cùng thể tích và nhiệt độ, khối lượng tỉ lệ thuận với áp suất."
    ],
    [
     "The second method follows one fixed mass of gas.",
     "Cách thứ hai theo dõi một lượng khí xác định."
    ]
   ],
   "hoiGV": [
    [
     "The pressure falls to one quarter. What fraction of the gas is left?",
     "Áp suất giảm còn một phần tư. Còn lại bao nhiêu phần lượng khí?",
     "One quarter (một phần tư)."
    ]
   ],
   "lenh": [
    [
     "Half of the class uses method 1, the other half uses method 2.",
     "Nửa lớp làm cách 1, nửa lớp làm cách 2."
    ]
   ],
   "tu": [
    [
     "fraction",
     "/ˈfrækʃn/",
     "phân số, phần"
    ],
    [
     "let out",
     "/let aʊt/",
     "xả ra"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint PPTVL 12, Ví dụ 3 (phương trình Clapeyron) và KGV, Hoạt động tr.54 câu 2 (lời giải V₂ = 4V, còn 1/4 lượng khí). Hết tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Báo cáo bản lời giải chung của nhóm",
    "en": "Period 1 · Activity 2.3. Presenting the group's shared solution"
   },
   "tieu": {
    "vi": "Hoạt động: bảng hệ thống số liệu p, V, T",
    "en": "Activity: a p, V, T data table"
   },
   "khoi": [
    {
     "p": {
      "vi": "Mỗi nhóm lập bảng tính (Excel/Google Sheets) cho một bài vận dụng: mỗi hàng là một trạng thái, ghi đủ p, V, T (K), n hoặc m; cột cuối tính pV/T hoặc pV/(nT).",
      "en": "Each group makes a spreadsheet (Excel/Google Sheets) for one practice problem: one row per state, with p, V, T (K), n or m; the last column finds pV/T or pV/(nT)."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Trạng thái",
        "en": "State"
       },
       {
        "vi": "p (atm)",
        "en": "p (atm)"
       },
       {
        "vi": "V",
        "en": "V"
       },
       {
        "vi": "T (K)",
        "en": "T (K)"
       },
       {
        "vi": "Lượng khí",
        "en": "Amount"
       },
       {
        "vi": "pV/T",
        "en": "pV/T"
       }
      ],
      "hang": [
       [
        {
         "vi": "1 (đầy bình)",
         "en": "1 (full tank)"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "V",
         "en": "V"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "n",
         "en": "n"
        },
        {
         "vi": "0,1333V",
         "en": "0.1333V"
        }
       ],
       [
        {
         "vi": "1' (nửa lượng khí còn lại, lúc đầu)",
         "en": "1' (the half that stays, at first)"
        },
        {
         "vi": "40",
         "en": "40"
        },
        {
         "vi": "V/2",
         "en": "V/2"
        },
        {
         "vi": "300",
         "en": "300"
        },
        {
         "vi": "n/2",
         "en": "n/2"
        },
        {
         "vi": "0,0667V",
         "en": "0.0667V"
        }
       ],
       [
        {
         "vi": "2 (lúc sau)",
         "en": "2 (later)"
        },
        {
         "vi": "p₂ = ?",
         "en": "p₂ = ?"
        },
        {
         "vi": "V",
         "en": "V"
        },
        {
         "vi": "285",
         "en": "285"
        },
        {
         "vi": "n/2",
         "en": "n/2"
        },
        {
         "vi": "0,0667V ⇒ p₂ = 19",
         "en": "0.0667V ⇒ p₂ = 19"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Quy luật: hai hàng cùng lượng khí thì pV/T bằng nhau ⇒ dùng ô này để kiểm tra lời giải.",
       "en": "Pattern: two rows with the same amount of gas have the same pV/T ⇒ use this cell to check your solution."
      },
      {
       "vi": "Dùng công thức của bảng tính (5.2.NC1b) thay cho bấm tay; chia sẻ bảng vào nhóm lớp.",
       "en": "Use spreadsheet formulas (5.2.NC1b) instead of pressing keys by hand; share the table in the class group."
      }
     ]
    }
   ],
   "giang": [
    [
     "Put each state in one row. Then the pattern is easy to see.",
     "Đặt mỗi trạng thái vào một hàng. Khi đó dễ thấy quy luật."
    ],
    [
     "If the amount of gas is the same, p V over T must be the same.",
     "Nếu lượng khí như nhau, pV/T phải bằng nhau."
    ]
   ],
   "hoiGV": [
    [
     "Which two rows describe the same amount of gas?",
     "Hai hàng nào mô tả cùng một lượng khí?",
     "Rows 1' and 2 (hàng 1' và hàng 2)."
    ]
   ],
   "lenh": [
    [
     "Each group builds the table for one problem on the next slides.",
     "Mỗi nhóm lập bảng cho một bài ở các slide sau."
    ]
   ],
   "tu": [
    [
     "row",
     "/rəʊ/",
     "hàng"
    ],
    [
     "column",
     "/ˈkɒləm/",
     "cột"
    ],
    [
     "pattern",
     "/ˈpætn/",
     "quy luật"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Đáp ứng năng lực số 1.3.NC1b (tổ chức dữ liệu p, V, T trong bảng hệ thống) và 5.2.NC1b (Phụ lục I/III). Bảng mẫu dùng số liệu Vận dụng 4 (slide 16) – đã tính lại p₂ = 40 · 0,5 · 285/300 = 19 atm. Không có máy tính: kẻ bảng trên giấy."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Báo cáo bản lời giải chung của nhóm",
    "en": "Period 1 · Activity 2.3. Presenting the group's shared solution"
   },
   "tieu": {
    "vi": "AI – trợ lí cá nhân: đặt câu lệnh, kiểm chứng, dùng có trách nhiệm",
    "en": "AI as a personal assistant: prompting, checking, using it responsibly"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Câu lệnh (prompt)",
        "en": "Prompt"
       },
       {
        "vi": "Nhận xét",
        "en": "Comment"
       }
      ],
      "hang": [
       [
        {
         "vi": "“Giải bài bình khí 40 atm.”",
         "en": "“Solve the 40 atm gas tank problem.”"
        },
        {
         "vi": "Quá mơ hồ: AI có thể bịa đề, coi lượng khí không đổi.",
         "en": "Too vague: the AI may invent data or assume a fixed amount of gas."
        }
       ],
       [
        {
         "vi": "“Bình kín: khí ở 27 °C, 40 atm. Nhiệt độ giảm còn 12 °C và một nửa lượng khí thoát ra. Hãy nêu lượng khí xét, trạng thái đầu, trạng thái cuối, hệ thức dùng, đổi °C ra K, rồi tính p₂.”",
         "en": "“Closed tank: gas at 27 °C, 40 atm. The temperature falls to 12 °C and half of the gas escapes. State which gas you follow, the initial and final states, the relation used, change °C to K, then find p₂.”"
        },
        {
         "vi": "Rõ ràng, yêu cầu AI trình bày từng bước ⇒ dễ kiểm tra. Đáp số đúng: 19 atm.",
         "en": "Clear; it asks the AI to show each step ⇒ easy to check. Correct answer: 19 atm."
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Kiểm chứng (NLc):** đơn vị, nhiệt độ K, lượng khí có đổi không, đáp số có hợp lí không (khí bớt đi và lạnh đi thì p phải giảm).",
       "en": "**Check (NLc):** units, T in K, whether the amount changes, whether the answer makes sense (less gas and colder ⇒ p must fall)."
      },
      {
       "vi": "**Liêm chính (NLb):** tự giải trước; dùng AI để kiểm tra hoặc gợi ý; ghi rõ phần AI giúp; không nộp nguyên lời giải AI.",
       "en": "**Honesty (NLb):** solve it yourself first; use AI to check or get hints; say what AI helped with; never hand in an AI solution as your own."
      },
      {
       "vi": "**Nhân văn (NLa):** nếu AI đề xuất làm vỏ bình gas mỏng hơn để rẻ hơn, hay điều hoà chạy lạnh sâu hơn, em đánh giá theo an toàn và lợi ích cộng đồng (tiết kiệm điện, môi trường) thế nào?",
       "en": "**Humanity (NLa):** if an AI suggests thinner gas cylinders to save money, or colder air conditioning, how do you judge it by safety and community benefit (saving energy, the environment)?"
      }
     ]
    }
   ],
   "giang": [
    [
     "A good prompt gives all the data and asks for every step.",
     "Câu lệnh tốt đưa đủ dữ kiện và yêu cầu trình bày từng bước."
    ],
    [
     "Always check the AI answer with physics and common sense.",
     "Luôn kiểm tra câu trả lời của AI bằng vật lí và lẽ thường."
    ],
    [
     "Be honest: say when and how you used AI.",
     "Hãy trung thực: ghi rõ khi nào và dùng AI thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Less gas and lower temperature: should the pressure go up or down?",
     "Khí ít đi và lạnh đi: áp suất tăng hay giảm?",
     "Down (giảm)."
    ],
    [
     "Write one class rule for using AI in homework.",
     "Viết một quy tắc của lớp về dùng AI khi làm bài.",
     "e.g. “Solve first, then check with AI and write what it helped with.”"
    ]
   ],
   "lenh": [
    [
     "In your group, write three rules for using AI responsibly.",
     "Trong nhóm, viết ba quy tắc dùng AI có trách nhiệm."
    ]
   ],
   "tu": [
    [
     "vague",
     "/veɪɡ/",
     "mơ hồ"
    ],
    [
     "responsible",
     "/rɪˈspɒnsəbl/",
     "có trách nhiệm"
    ],
    [
     "common sense",
     "/ˌkɒmən ˈsens/",
     "lẽ thường"
    ]
   ],
   "meo": "Đáp ứng mục tiêu AI và khung 3439 NLb (đạo đức AI, liêm chính học thuật, quy tắc ứng xử), NLc (cải tiến prompt, kiểm chứng lời giải AI), NLa (yếu tố nhân văn khi đánh giá giải pháp bình chứa, điều hoà) theo Phụ lục I/III. Không bắt buộc có mạng: giáo viên chiếu sẵn một lời giải AI có lỗi (ví dụ quên một nửa lượng khí thoát ra, ra 38 atm) để học sinh tìm lỗi."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Vận dụng 1–2: nén đẳng nhiệt; bóng thám không",
    "en": "Practice 1–2: isothermal compression; a weather balloon"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "**Câu 1.** Một lượng khí ở điều kiện tiêu chuẩn có thể tích 2 m³. Nén đẳng nhiệt tới áp suất 5·10⁵ Pa thì thể tích là",
       "en": "**Question 1.** A gas at standard conditions has a volume of 2 m³. It is compressed isothermally to 5 × 10⁵ Pa. Its volume becomes"
      },
      "chon": [
       {
        "vi": "10 m³.",
        "en": "10 m³."
       },
       {
        "vi": "1 m³.",
        "en": "1 m³."
       },
       {
        "vi": "0,4 m³.",
        "en": "0.4 m³."
       },
       {
        "vi": "4 m³.",
        "en": "4 m³."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "V₂ = p₁V₁/p₂ = 1,013·10⁵ · 2/(5·10⁵) ≈ 0,405 m³ ≈ 0,4 m³.",
       "en": "V₂ = p₁V₁/p₂ = 1.013 × 10⁵ × 2/(5 × 10⁵) ≈ 0.405 m³ ≈ 0.4 m³."
      }
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Bóng thám không: a) Vỏ bóng làm bằng chất liệu đàn hồi vì khi bay lên áp suất (và nhiệt độ) bên ngoài thay đổi, thể tích khí trong bóng thay đổi – vỏ phải giãn được. b) Bơm khí có khối lượng riêng nhỏ hơn không khí (helium, hydrogen) để lực đẩy Archimedes lớn hơn trọng lượng bóng. c) Càng lên cao áp suất khí quyển càng giảm, khí trong bóng giãn nở, vỏ giãn tới giới hạn đàn hồi thì vỡ (khoảng 30–40 km).",
      "en": "**Question 2.** Weather balloon: a) The skin is elastic because, as the balloon rises, the outside pressure (and temperature) changes and the gas volume changes – the skin must stretch. b) It is filled with a gas less dense than air (helium, hydrogen) so the buoyant force is bigger than its weight. c) Higher up, the air pressure falls, the gas expands, the skin stretches past its limit and bursts (at about 30–40 km)."
     }
    }
   ],
   "giang": [
    [
     "Standard pressure is about one point zero one three times ten to the five pascals.",
     "Áp suất tiêu chuẩn khoảng 1,013·10⁵ Pa."
    ],
    [
     "The balloon bursts because the gas expands as the outside pressure falls.",
     "Bóng vỡ vì khí giãn nở khi áp suất bên ngoài giảm."
    ]
   ],
   "hoiGV": [
    [
     "Why do weather balloons use helium or hydrogen?",
     "Vì sao bóng thám không dùng helium hoặc hydrogen?",
     "They are less dense than air, so the balloon floats up (nhẹ hơn không khí)."
    ]
   ],
   "lenh": [
    [
     "Answer question 1 with your fingers: A, B, C or D.",
     "Trả lời câu 1 bằng ngón tay: A, B, C hoặc D."
    ]
   ],
   "tu": [
    [
     "buoyant force",
     "/ˈbɔɪənt fɔːs/",
     "lực đẩy Archimedes"
    ],
    [
     "elastic",
     "/ɪˈlæstɪk/",
     "đàn hồi"
    ],
    [
     "expand",
     "/ɪkˈspænd/",
     "giãn nở"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint KGV và PPTVL 12, Vận dụng câu 1 (đáp án C; tính lại 0,405 m³) và câu 2 (lời giải theo tệp .ppt cũ của PPTVL 12, rõ hơn lời giải bộ .pptx – bộ .pptx giải thích câu c chưa chính xác: bóng vỡ vì khí bên trong giãn nở quá giới hạn của vỏ)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Vận dụng 3: Khi nào bình khí bị vỡ?",
    "en": "Practice 3: When does the gas tank burst?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bình dung tích 40 dm³ chứa 3,96 kg khí oxygen; bình chỉ chịu được áp suất không quá 60 atm. Khối lượng riêng của oxygen ở điều kiện tiêu chuẩn là 1,43 kg/m³. Ở nhiệt độ nào thì bình có thể bị vỡ?",
      "en": "A 40 dm³ tank holds 3.96 kg of oxygen; it can stand at most 60 atm. The density of oxygen at standard conditions is 1.43 kg/m³. At what temperature may the tank burst?"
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
        "vi": "p",
        "en": "p"
       },
       {
        "vi": "V",
        "en": "V"
       },
       {
        "vi": "T",
        "en": "T"
       }
      ],
      "hang": [
       [
        {
         "vi": "Trạng thái 1 (đktc)",
         "en": "State 1 (standard)"
        },
        {
         "vi": "1 atm",
         "en": "1 atm"
        },
        {
         "vi": "V₀ = 3,96/1,43 ≈ 2,769 m³",
         "en": "V₀ = 3.96/1.43 ≈ 2.769 m³"
        },
        {
         "vi": "273 K",
         "en": "273 K"
        }
       ],
       [
        {
         "vi": "Trạng thái 2 (sắp vỡ)",
         "en": "State 2 (about to burst)"
        },
        {
         "vi": "60 atm",
         "en": "60 atm"
        },
        {
         "vi": "0,040 m³",
         "en": "0.040 m³"
        },
        {
         "vi": "T = ?",
         "en": "T = ?"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "T = T₀·pV/(p₀V₀) = 273 · 60 · 0,04/(1 · 2,769) ≈ **236,6 K ≈ −36,4 °C**. Bình vỡ khi nhiệt độ vượt quá khoảng −36 °C: ở nhiệt độ thường bình đã quá tải – không được nạp lượng khí này. (Kiểm tra bằng pV = nRT: n = 3 960/32 = 123,75 mol ⇒ T ≈ 236 K.)",
      "en": "T = T₀·pV/(p₀V₀) = 273 × 60 × 0.04/(1 × 2.769) ≈ **236.6 K ≈ −36.4 °C**. The tank bursts above about −36 °C: at room temperature it is already overloaded – it must not be filled with this much gas. (Check with pV = nRT: n = 3 960/32 = 123.75 mol ⇒ T ≈ 236 K.)"
     }
    }
   ],
   "giang": [
    [
     "First find the volume of the gas at standard conditions from its density.",
     "Trước hết tìm thể tích khí ở điều kiện tiêu chuẩn từ khối lượng riêng."
    ],
    [
     "The answer is below zero degrees Celsius. Think about what it means for safety.",
     "Đáp số dưới không độ C. Hãy nghĩ xem điều đó có ý nghĩa gì về an toàn."
    ]
   ],
   "hoiGV": [
    [
     "Is it safe to keep this tank at 30 °C?",
     "Để bình này ở 30 °C có an toàn không?",
     "No, the pressure would be above 60 atm (không, áp suất vượt 60 atm)."
    ],
    [
     "How can you check the answer another way?",
     "Kiểm tra đáp số bằng cách khác thế nào?",
     "Use pV = nRT with n = m/M (dùng pV = nRT)."
    ]
   ],
   "lenh": [
    [
     "Check your answer with the Clapeyron equation.",
     "Kiểm tra đáp số bằng phương trình Clapeyron."
    ]
   ],
   "tu": [
    [
     "burst",
     "/bɜːst/",
     "vỡ, nổ"
    ],
    [
     "density",
     "/ˈdensəti/",
     "khối lượng riêng"
    ],
    [
     "overload",
     "/ˌəʊvəˈləʊd/",
     "quá tải"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, Vận dụng câu 3. Đã tính lại T = 236,6 K = −36,4 °C; lời giải PPTVL 12 ghi “273 − 236,53 = 36,47 °C” là SAI (nhầm dấu). Bài toán quen thuộc cùng số liệu với khí carbonic (ρ₀ = 1,98 kg/m³ ⇒ V₀ = 2 m³ ⇒ T = 327,6 K ≈ 54,6 °C) cho kết quả thực tế hơn. Đối chiếu 13/12/2026: đề SGK tr.54 đúng là oxygen 3,96 kg, ρ₀ = 1,43 kg/m³ (vietjack.com ghi đáp số ≈ 236,5 K ≈ −36,5 °C, khớp bài giảng; loigiaihay.com ghi 116,67 °C là sai). Nên nhấn mạnh ý nghĩa an toàn: lượng khí này quá nhiều cho bình."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Vận dụng 4: Một nửa lượng khí thoát ra",
    "en": "Practice 4: Half of the gas escapes"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bình chứa khí nén ở 27 °C, áp suất 40 atm. Nếu nhiệt độ giảm còn 12 °C và một nửa lượng khí thoát ra ngoài thì áp suất khí còn lại là bao nhiêu?",
      "en": "A tank holds compressed gas at 27 °C and 40 atm. If the temperature falls to 12 °C and half of the gas escapes, what is the pressure of the gas left?"
     }
    },
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Xét nửa lượng khí còn lại. Lúc đầu nó chiếm V/2: p₁ = 40 atm, V₁ = V/2, T₁ = 300 K.",
          "en": "Follow the half that stays. At first it fills V/2: p₁ = 40 atm, V₁ = V/2, T₁ = 300 K."
         },
         {
          "vi": "Lúc sau nó chiếm cả bình: V₂ = V, T₂ = 285 K.",
          "en": "Later it fills the whole tank: V₂ = V, T₂ = 285 K."
         },
         {
          "vi": "p₂ = p₁·(V₁/V₂)·(T₂/T₁) = 40 · (1/2) · (285/300) = **19 atm**.",
          "en": "p₂ = p₁·(V₁/V₂)·(T₂/T₁) = 40 × (1/2) × (285/300) = **19 atm**."
         }
        ],
        "so": true
       },
       {
        "p": {
         "vi": "Cách khác: pV = nRT, V không đổi ⇒ p ~ nT ⇒ p₂ = 40 · (1/2) · (285/300) = 19 atm.",
         "en": "Another way: pV = nRT, V constant ⇒ p ~ nT ⇒ p₂ = 40 × (1/2) × (285/300) = 19 atm."
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai13/nua-khi-thoat.svg",
        "alt": "Trạng thái 1: nửa lượng khí ở lại chiếm V/2, nửa kia thoát ra; trạng thái 2: phần khí ở lại chiếm cả bình V, p2 = 19 atm",
        "w": 800,
        "h": 300,
        "chu": {
         "vi": "Chọn phần khí ở lại làm lượng khí xác định.",
         "en": "Choose the gas that stays as the fixed amount of gas."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Trick: follow only the gas that stays in the tank. It is a fixed mass.",
     "Mẹo: chỉ theo dõi phần khí ở lại trong bình. Đó là một lượng khí xác định."
    ],
    [
     "At first it filled half the tank. Later it fills the whole tank.",
     "Lúc đầu nó chiếm nửa bình. Lúc sau nó chiếm cả bình."
    ]
   ],
   "hoiGV": [
    [
     "Why do we choose the gas that stays, not all the gas?",
     "Vì sao chọn phần khí ở lại mà không chọn toàn bộ khí?",
     "So that the mass is fixed and we can use the equation of state (để khối lượng khí xác định)."
    ]
   ],
   "tu": [
    [
     "escape",
     "/ɪˈskeɪp/",
     "thoát ra"
    ],
    [
     "compressed gas",
     "/kəmˈprest ɡæs/",
     "khí nén"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, Vận dụng câu 4 (lời giải: trạng thái 1 V₁ = V/2, T₁ = 300 K; trạng thái 2 V₂ = V, T₂ = 285 K). Đã tính lại: 19 atm. Đây cũng là bài mẫu cho hoạt động bảng số liệu (slide 12) và AI (slide 13). Hình nua-khi-thoat.svg (vẽ mới 13/12/2026) giúp học sinh thấy “phần khí ở lại” là lượng khí xác định. Lưu ý: vietjack.com và loigiaihay.com ghi đáp số 30 atm, 20 atm là sai (quên một nửa lượng khí thoát ra); đáp số đúng 19 atm."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Vận dụng 5: Chỉ một quá trình là đẳng tích",
    "en": "Practice 5: Only one process is isochoric"
   },
   "khoi": [
    {
     "hinh": "vl12-bai13/do-thi-pT.svg",
     "alt": "Đồ thị p–T bốn quá trình: 1→2 nằm trên đường thẳng qua O; 2→3 và 4→1 nằm ngang; 3→4 là đường thẳng không qua O",
     "w": 800,
     "h": 400,
     "chu": {
      "vi": "Hình 13.4 (vẽ lại minh hoạ): bốn quá trình liên tiếp 1 → 2 → 3 → 4 → 1 trong hệ toạ độ (p, T).",
      "en": "Figure 13.4 (redrawn, illustration): four processes 1 → 2 → 3 → 4 → 1 on (p, T) axes."
     }
    },
    {
     "ds": [
      {
       "vi": "1 → 2: đường thẳng kéo dài đi qua gốc O ⇒ p/T không đổi ⇒ **đẳng tích**.",
       "en": "1 → 2: the line extended passes through O ⇒ p/T is constant ⇒ **isochoric**."
      },
      {
       "vi": "2 → 3 và 4 → 1: p không đổi ⇒ đẳng áp.",
       "en": "2 → 3 and 4 → 1: p constant ⇒ isobaric."
      },
      {
       "vi": "3 → 4: p và T cùng giảm nhưng đường không qua O ⇒ p/T thay đổi ⇒ V thay đổi (cả ba thông số đều thay đổi).",
       "en": "3 → 4: p and T both fall but the line does not pass through O ⇒ p/T changes ⇒ V changes (all three variables change)."
      }
     ]
    }
   ],
   "giang": [
    [
     "On a p–T graph, an isochoric line passes through the origin.",
     "Trên đồ thị p–T, đường đẳng tích là đường thẳng đi qua gốc toạ độ."
    ],
    [
     "A horizontal line means constant pressure.",
     "Đường nằm ngang nghĩa là áp suất không đổi."
    ]
   ],
   "hoiGV": [
    [
     "In process 3 → 4, does the volume increase or decrease?",
     "Trong quá trình 3 → 4, thể tích tăng hay giảm?",
     "It increases: V ~ T/p and T/p grows (tăng)."
    ]
   ],
   "tu": [
    [
     "origin",
     "/ˈɒrɪdʒɪn/",
     "gốc toạ độ"
    ],
    [
     "extend",
     "/ɪkˈstend/",
     "kéo dài"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, Vận dụng câu 5 (lời giải: 1→2 đẳng tích, 2→3 và 4→1 đẳng áp, 3→4 cả ba thông số thay đổi, thể tích tăng). Hình 13.4 SGK không đọc được – vẽ lại theo lời giải, toạ độ chỉ minh hoạ."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Kiểm chứng lời giải bằng mô phỏng và video thật",
    "en": "Check our solutions with a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Tính chất chất khí – kiểm chứng Vận dụng 4 (PhET)",
          "en": "Gas Properties – checking Practice 4 (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Gas Properties”",
         "ds": [
          {
           "vi": "Chọn màn hình Ideal, bơm khoảng 200 hạt, chọn Hold Constant: Volume (thể tích không đổi). Ghi p₁ và T₁ (K).",
           "en": "Open the Ideal screen, pump in about 200 particles and choose Hold Constant: Volume. Write down p₁ and T₁ (K)."
          },
          {
           "vi": "Dự đoán: bớt một nửa số hạt rồi làm lạnh tới T₂ ≈ 0,95·T₁ thì p₂ = p₁ · ½ · 0,95 ≈ 0,48·p₁ (như bài 40 atm → 19 atm).",
           "en": "Predict: remove half of the particles, then cool the gas to T₂ ≈ 0.95 T₁; then p₂ = p₁ × ½ × 0.95 ≈ 0.48 p₁ (like 40 atm → 19 atm)."
          },
          {
           "vi": "Giảm số hạt còn 100, dùng nút làm lạnh (Cool) tới T₂; đọc áp kế và so sánh với dự đoán.",
           "en": "Set the number of particles to 100, use Cool to reach T₂, read the pressure gauge and compare it with your prediction."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Quả bóng trong chuông hút chân không",
          "en": "A balloon inside a bell jar being evacuated"
         },
         "yt": "B1UmK90s1fA",
         "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Balloon inside a bell jar being evacuated”, tác giả Physics with Simon Poliakoff",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: hút bớt không khí trong chuông thì quả bóng thay đổi thế nào?",
           "en": "Ask before watching: what happens to the balloon when the air in the jar is pumped out?"
          },
          {
           "vi": "Quan sát: áp suất bên ngoài giảm, khí trong bóng giãn nở (p giảm, V tăng – định luật Boyle).",
           "en": "Observe: the outside pressure falls, the gas in the balloon expands (p falls, V rises – Boyle's law)."
          },
          {
           "vi": "Liên hệ Vận dụng 2: bóng thám không càng lên cao càng to ra và vỡ ở độ cao khoảng 30–40 km.",
           "en": "Link to Practice 2: a weather balloon gets bigger as it rises and bursts at about 30–40 km."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Quả bóng trong chuông hút chân không",
          "en": "Góc Lý Tin Real experiments: A balloon inside a bell jar being evacuated"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/B1UmK90s1fA",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video B1UmK90s1fA có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now let's check our answers with a simulation and a real video.",
     "Bây giờ ta kiểm chứng đáp số bằng một mô phỏng và một video thật."
    ],
    [
     "In the simulation, the volume is constant. We remove half of the particles and cool the gas a little.",
     "Trong mô phỏng, thể tích không đổi. Ta bớt một nửa số hạt và làm lạnh khí một chút."
    ],
    [
     "The pressure should fall to a bit less than half. Let's see.",
     "Áp suất phải giảm còn ít hơn một nửa một chút. Cùng xem nhé."
    ],
    [
     "In the video, the air outside the balloon is pumped away. Watch the balloon grow.",
     "Trong video, không khí bên ngoài quả bóng bị hút đi. Hãy xem quả bóng to dần."
    ]
   ],
   "hoiGV": [
    [
     "Half of the particles are removed and T falls by 5%. What fraction of p₁ is p₂?",
     "Bớt một nửa số hạt và T giảm 5%. p₂ bằng bao nhiêu phần p₁?",
     "About 0.48: ½ × 0.95 ≈ 0.48 (khoảng 0,48 lần)."
    ],
    [
     "Why does the balloon get bigger in the bell jar?",
     "Vì sao quả bóng to ra trong chuông?",
     "The outside pressure falls, so the gas inside expands until the pressures balance (áp suất ngoài giảm nên khí trong bóng giãn nở)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it in your notebook.",
     "Dự đoán trước. Ghi vào vở."
    ],
    [
     "Watch carefully and compare with your prediction.",
     "Quan sát kĩ và so sánh với dự đoán."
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
     "bell jar",
     "/ˈbel dʒɑː(r)/",
     "chuông thuỷ tinh"
    ],
    [
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
    ]
   ],
   "meo": "Slide thêm (13/12/2026) để kiểm chứng Vận dụng 4 (slide 16) và Vận dụng 2 (slide 14). Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Trong PhET, nhiệt độ thay đổi theo nút Heat/Cool nên chỉ cần T₂ gần 0,95·T₁ (ví dụ 300 K → 285 K); số hạt đặt ở bảng Particles; áp suất dao động – đọc giá trị trung bình. Thầy thử trước giao diện. Không có mạng: bỏ qua, dùng hình nua-khi-thoat.svg ở slide 16."
  },
  {
   "them": true,
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Đúng hay sai? Khí cầu thám không",
    "en": "True or false? A weather balloon"
   },
   "khoi": [
    {
     "p": {
      "vi": "Khí cầu thám không hình cầu được bơm đầy hydrogen tới 34 m³ ở 27 °C, 1,2·10⁵ Pa. Vỏ không vỡ khi thể tích không vượt quá 27 lần thể tích ban đầu.",
      "en": "A spherical weather balloon is filled with hydrogen to 34 m³ at 27 °C and 1.2 × 10⁵ Pa. Its skin holds as long as the volume is at most 27 times the starting volume."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Phát biểu",
        "en": "Statement"
       },
       {
        "vi": "Đ/S",
        "en": "T/F"
       },
       {
        "vi": "Giải thích",
        "en": "Reason"
       }
      ],
      "hang": [
       [
        {
         "vi": "a) Khối lượng H₂ cần bơm là 3 300 g.",
         "en": "a) The mass of H₂ needed is 3 300 g."
        },
        {
         "vi": "Đúng",
         "en": "True"
        },
        {
         "vi": "m = pVM/(RT) = 1,2·10⁵ · 34 · 2/(8,31 · 300) ≈ 3 273 g ≈ 3 300 g.",
         "en": "m = pVM/(RT) = 1.2 × 10⁵ × 34 × 2/(8.31 × 300) ≈ 3 273 g ≈ 3 300 g."
        }
       ],
       [
        {
         "vi": "b) Bơm đầy trong 2 phút cần máy bơm 15 g/s.",
         "en": "b) Filling it in 2 minutes needs a pump of 15 g/s."
        },
        {
         "vi": "Sai",
         "en": "False"
        },
        {
         "vi": "3 273 g/120 s ≈ 27 g/s.",
         "en": "3 273 g/120 s ≈ 27 g/s."
        }
       ],
       [
        {
         "vi": "c) Khi vỡ (nhiệt độ −84 °C), áp suất trong khí cầu là 0,028·10⁵ Pa.",
         "en": "c) When it bursts (at −84 °C), the pressure inside is 0.028 × 10⁵ Pa."
        },
        {
         "vi": "Đúng",
         "en": "True"
        },
        {
         "vi": "p₂ = 1,2·10⁵ · (1/27) · (189/300) = 2 800 Pa.",
         "en": "p₂ = 1.2 × 10⁵ × (1/27) × (189/300) = 2 800 Pa."
        }
       ],
       [
        {
         "vi": "d) Cứ lên cao 12 m áp suất khí quyển giảm 1 mmHg ⇒ độ cao lớn nhất là 20 km.",
         "en": "d) If the air pressure falls 1 mmHg every 12 m ⇒ the greatest height is 20 km."
        },
        {
         "vi": "Sai",
         "en": "False"
        },
        {
         "vi": "Từ 760 mmHg xuống 2 800 Pa ≈ 21 mmHg: giảm ≈ 739 mmHg ⇒ ≈ 8,9 km.",
         "en": "From 760 mmHg to 2 800 Pa ≈ 21 mmHg: a drop of ≈ 739 mmHg ⇒ ≈ 8.9 km."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Check each statement with a calculation before you decide.",
     "Tính toán để kiểm tra từng phát biểu trước khi quyết định."
    ]
   ],
   "hoiGV": [
    [
     "In real life, weather balloons reach 30–40 km. Why does part d give a smaller height?",
     "Thực tế bóng thám không lên tới 30–40 km. Vì sao câu d ra độ cao nhỏ hơn?",
     "The rule “1 mmHg per 12 m” is only true near the ground (quy tắc này chỉ đúng gần mặt đất)."
    ]
   ],
   "tu": [
    [
     "spherical",
     "/ˈsferɪkl/",
     "hình cầu"
    ],
    [
     "height",
     "/haɪt/",
     "độ cao"
    ]
   ],
   "meo": "Phần thêm. Theo PowerPoint KGV, câu đúng/sai 2 (không có đáp án trong tệp) – đã tự tính lại cả bốn ý (giả thiết áp suất mặt đất 760 mmHg ở câu d). Có thể giao về nhà."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trò chơi: Triệu phú kiến thức – Hộp quà bí mật",
    "en": "Game: Knowledge millionaire – Mystery boxes"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Nén 10 lít khí ở 27 °C, 1 atm còn 4 lít; khí nóng lên tới 60 °C. Áp suất sau khi nén là",
         "en": "10 L of gas at 27 °C and 1 atm is compressed to 4 L and warms up to 60 °C. The new pressure is"
        },
        "chon": [
         "2,78 atm / 2.78 atm",
         "2,25 atm / 2.25 atm",
         "5,56 atm / 5.56 atm",
         "1,13 atm / 1.13 atm"
        ],
        "dung": 0,
        "dap": {
         "vi": "p₂ = 1 · (10/4) · (333/300) ≈ 2,78 atm.",
         "en": "p₂ = 1 × (10/4) × (333/300) ≈ 2.78 atm."
        }
       },
       {
        "cau": {
         "vi": "Quả bóng chứa 0,04 m³ khí ở 120 kPa. Giảm thể tích còn 0,025 m³ (nhiệt độ không đổi) thì áp suất là",
         "en": "A ball holds 0.04 m³ of air at 120 kPa. The volume is reduced to 0.025 m³ at constant temperature. The pressure is"
        },
        "chon": [
         "190 kPa / 190 kPa",
         "190 Pa / 190 Pa",
         "192 kPa / 192 kPa",
         "192 Pa / 192 Pa"
        ],
        "dung": 2,
        "dap": {
         "vi": "p₂ = 120 · 0,04/0,025 = 192 kPa.",
         "en": "p₂ = 120 × 0.04/0.025 = 192 kPa."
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
         "vi": "Lốp xe chứa 0,020 m³ không khí ở 27 °C, 3,0·10⁵ Pa; M = 28,8 g/mol. Khối lượng không khí trong lốp gần bằng",
         "en": "A tyre holds 0.020 m³ of air at 27 °C and 3.0 × 10⁵ Pa; M = 28.8 g/mol. The mass of air is about"
        },
        "chon": [
         "0,69 kg / 0.69 kg",
         "0,069 kg / 0.069 kg",
         "0,0069 kg / 0.0069 kg",
         "6,9 kg / 6.9 kg"
        ],
        "dung": 1,
        "dap": {
         "vi": "m = pVM/(RT) = 3·10⁵ · 0,02 · 28,8/(8,31 · 300) ≈ 69 g = 0,069 kg.",
         "en": "m = pVM/(RT) = 3 × 10⁵ × 0.02 × 28.8/(8.31 × 300) ≈ 69 g = 0.069 kg."
        }
       },
       {
        "cau": {
         "vi": "Xi lanh chứa 0,16 dm³ nitrogen ở 25 °C. Hơ nóng đẳng áp tới 0,20 dm³ thì nhiệt độ khí là",
         "en": "A cylinder holds 0.16 dm³ of nitrogen at 25 °C. It is heated at constant pressure to 0.20 dm³. The temperature is"
        },
        "chon": [
         "3 725 K / 3 725 K",
         "37,25 K / 37.25 K",
         "3,725 K / 3.725 K",
         "372,5 K / 372.5 K"
        ],
        "dung": 3,
        "dap": {
         "vi": "T₂ = 298 · 0,20/0,16 = 372,5 K.",
         "en": "T₂ = 298 × 0.20/0.16 = 372.5 K."
        }
       },
       {
        "cau": {
         "vi": "Bơm không khí vào quả bóng bán kính 11 cm (lúc đầu không có khí); mỗi lần bơm đưa 0,32 lít khí ở 1 atm, nhiệt độ không đổi. Sau 35 lần bơm, áp suất trong bóng gần bằng",
         "en": "Air is pumped into an empty ball of radius 11 cm; each stroke adds 0.32 L of air at 1 atm, at constant temperature. After 35 strokes the pressure is about"
        },
        "chon": [
         "2 atm / 2 atm",
         "3 atm / 3 atm",
         "4 atm / 4 atm",
         "6 atm / 6 atm"
        ],
        "dung": 0,
        "dap": {
         "vi": "V_bóng = (4/3)π(0,11)³ ≈ 5,58 L; p = 35 · 0,32/5,58 ≈ 2,0 atm.",
         "en": "V_ball = (4/3)π(0.11)³ ≈ 5.58 L; p = 35 × 0.32/5.58 ≈ 2.0 atm."
        }
       },
       {
        "cau": {
         "vi": "Đẳng quá trình là quá trình",
         "en": "A process with one constant variable is a process in which"
        },
        "chon": [
         "chỉ hai thông số biến đổi, một thông số không đổi / only two variables change and one stays constant",
         "chỉ một thông số biến đổi / only one variable changes",
         "cả ba thông số đều thay đổi / all three variables change",
         "cả ba thông số đều không đổi / no variable changes"
        ],
        "dung": 0,
        "dap": {
         "vi": "Đẳng nhiệt, đẳng áp, đẳng tích: một thông số giữ không đổi, hai thông số kia thay đổi.",
         "en": "Isothermal, isobaric, isochoric: one variable is constant, the other two change."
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
     "You may use your calculator. Explain your answer with a formula.",
     "Các em được dùng máy tính. Giải thích đáp án bằng công thức."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Đội em chọn hộp số mấy?",
     "Box 1–7; box 3 is the lucky box (hộp 3 là hộp may mắn)."
    ],
    [
     "Which relation did you use?",
     "Em đã dùng hệ thức nào?",
     "Box 1: p₁V₁/T₁ = p₂V₂/T₂; box 2: Boyle; box 4: pV = (m/M)RT; box 5: Charles; box 6: Boyle for all the air pumped in (hộp 1: PT trạng thái; 2: Boyle; 4: Clapeyron; 5: Charles; 6: Boyle cho toàn bộ khí bơm vào)."
    ]
   ],
   "lenh": [
    [
     "You have thirty seconds for each box.",
     "Mỗi hộp có ba mươi giây."
    ]
   ],
   "tu": [
    [
     "stroke",
     "/strəʊk/",
     "lần bơm, hành trình pit-tông"
    ],
    [
     "tyre",
     "/ˈtaɪə(r)/",
     "lốp xe"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, trò chơi “Triệu phú kiến thức” (5 câu, có quyền trợ giúp 50/50 và hỏi tổ tư vấn – có thể giữ luật này) và KGV, trắc nghiệm câu 2 (đẳng quá trình). Đã tính lại: 2,775 atm; 192 kPa; 0,0693 kg (PowerPoint ghi phương án 0,06941 kg, đã đổi thành 0,069 kg); 372,5 K; 2,01 atm."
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
        "initial state",
        "trạng thái đầu"
       ],
       [
        "final state",
        "trạng thái cuối"
       ],
       [
        "isothermal",
        "đẳng nhiệt"
       ],
       [
        "isobaric",
        "đẳng áp"
       ],
       [
        "isochoric",
        "đẳng tích"
       ],
       [
        "equation of state",
        "phương trình trạng thái"
       ],
       [
        "amount of substance",
        "lượng chất (số mol)"
       ],
       [
        "qualitative problem",
        "bài tập định tính"
       ],
       [
        "quantitative problem",
        "bài tập định lượng"
       ],
       [
        "academic honesty",
        "liêm chính học thuật"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's review the new words. Come to the board and match the cards.",
     "Cùng ôn lại từ mới. Em lên bảng ghép các thẻ."
    ]
   ],
   "hoiGV": [
    [
     "What is the first step in solving a gas problem?",
     "Bước đầu tiên khi giải bài tập chất khí là gì?",
     "Decide whether the amount of gas changes (xem lượng khí có thay đổi không)."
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
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Mỗi đội cử 1 bạn lên ghép, đội nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): 4 cặp isothermal, isobaric, isochoric, amount of substance lấy đúng từ khoá và nghĩa trong bảng từ vựng Lesson 12.13 (slide 4) – đây là phần kiểm tra nhanh từ vựng cuối bài."
  },
  {
   "phut": 3,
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
       "vi": "Ba bước: (1) lượng khí có đổi không; (2) trạng thái đầu – cuối, quá trình; (3) thông số từng trạng thái → chọn hệ thức.",
       "en": "Three steps: (1) does the amount of gas change; (2) initial and final states, the process; (3) the variables of each state → choose the relation."
      },
      {
       "vi": "Lượng khí không đổi: p₁V₁/T₁ = p₂V₂/T₂ (và các trường hợp riêng Boyle, Charles, đẳng tích). Lượng khí thay đổi: pV = nRT = (m/M)RT, hoặc chọn phần khí không đổi để xét.",
       "en": "Fixed amount: p₁V₁/T₁ = p₂V₂/T₂ (and the special cases Boyle, Charles, isochoric). Changing amount: pV = nRT = (m/M)RT, or follow the part of the gas that stays fixed."
      },
      {
       "vi": "T luôn bằng kelvin; các đơn vị khác chỉ cần thống nhất hai vế (trừ pV = nRT với R = 8,31 J/(mol·K)).",
       "en": "T is always in kelvin; other units only need to match on both sides (except pV = nRT with R = 8.31 J/(mol·K))."
      },
      {
       "vi": "Đồ thị: đẳng nhiệt trên (p, V) là hypebol; đẳng tích trên (p, T) và đẳng áp trên (V, T) là đường thẳng qua O.",
       "en": "Graphs: an isotherm on (p, V) is a hyperbola; an isochore on (p, T) and an isobar on (V, T) are straight lines through O."
      },
      {
       "vi": "Dùng AI như trợ lí: câu lệnh rõ ràng, tự kiểm chứng, trung thực ghi rõ phần AI hỗ trợ.",
       "en": "Use AI as an assistant: clear prompts, check it yourself, say honestly what AI helped with."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up the method in three steps.",
     "Cùng tổng kết phương pháp ba bước."
    ],
    [
     "Choose the gas you follow carefully, and always use kelvin.",
     "Chọn cẩn thận lượng khí cần xét và luôn dùng kelvin."
    ]
   ],
   "hoiGV": [
    [
     "When the amount of gas changes, what can we do?",
     "Khi lượng khí thay đổi, ta có thể làm gì?",
     "Use pV = nRT, or follow the part that stays fixed (dùng pV = nRT hoặc xét phần khí không đổi)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, slide tổng hợp công thức (phương trình trạng thái, Boyle, Charles) và KGV, phần lưu ý."
  },
  {
   "phut": 2,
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
       "vi": "Xem lại Bài 13; hoàn thành phần Vận dụng và bài tập trong Sách bài tập Vật lí 12; làm đề luyện tập Bài 13 trên trang.",
       "en": "Review Lesson 13; finish the practice problems and the Physics 12 workbook exercises; do the Lesson 13 practice test on the website."
      },
      {
       "vi": "**Sản phẩm số (3.1.NC1b):** thiết kế sơ đồ tư duy số hoặc 3–5 slide hệ thống chương Khí lí tưởng (mô hình động học, các định luật, phương trình trạng thái, áp suất – động năng phân tử) và giải thích một ứng dụng thực tế (lốp xe, bình gas, bóng thám không, nồi áp suất…).",
       "en": "**Digital product (3.1.NC1b):** design a digital mind map or 3–5 slides that sum up the chapter on ideal gases (kinetic model, gas laws, equation of state, pressure and molecular energy) and explain one real use (tyres, gas cylinders, weather balloons, pressure cookers…)."
      },
      {
       "vi": "Viết 3 quy tắc dùng AI có trách nhiệm khi làm bài tập Vật lí (NLb) và nộp kèm sản phẩm.",
       "en": "Write 3 rules for using AI responsibly in physics homework (NLb) and hand them in with your product."
      },
      {
       "vi": "Chuẩn bị Chương III. Từ trường – Bài 14. Từ trường.",
       "en": "Prepare Chapter III. Magnetic fields – Lesson 14. Magnetic fields."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make a mind map of the whole chapter.",
     "Bài về nhà: làm sơ đồ tư duy cho cả chương."
    ],
    [
     "Next time we start a new chapter: magnetic fields.",
     "Buổi sau chúng ta bắt đầu chương mới: từ trường."
    ]
   ],
   "hoiGV": [
    [
     "What will you put in the centre of your mind map?",
     "Em đặt gì ở giữa sơ đồ tư duy?",
     "“Ideal gases” (khí lí tưởng)."
    ]
   ],
   "lenh": [
    [
     "Send your product to the class group before the next lesson.",
     "Gửi sản phẩm vào nhóm lớp trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "magnetic field",
     "/mæɡˈnetɪk fiːld/",
     "từ trường"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “HƯỚNG DẪN VỀ NHÀ” (3 ý) và PPTVL 12 (ghi nhớ, làm bài tập SGK, SBT). Tiêu chí gợi ý: đủ nội dung chương (5 điểm), ứng dụng giải thích đúng (3 điểm), trình bày và ghi rõ việc dùng AI (2 điểm)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 14. Từ trường.",
      "en": "See you in Lesson 14. Magnetic fields."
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
