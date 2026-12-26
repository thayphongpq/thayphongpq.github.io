/* Bài giảng song ngữ – Vật lí 12 – Chương II. Khí lí tưởng – Bài 11. Phương trình trạng thái của khí lí tưởng
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 14; yêu cầu cần đạt,
     năng lực số 3.2.NC1a, 5.2.NC1b, 2.2.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "Bài 11. phuong_TT Khi li_tuong.pptx" (khởi động: Boyle, Charles chỉ liên hệ hai thông số; Hoạt động SGK tr.44 với
     Hình 11.1; Câu hỏi tr.45; Hoạt động tr.45 – đồ thị p–V, quá trình đẳng tích; Bài tập ví dụ tr.45 (cái bơm); phiếu học tập lập phương trình
     Clapeyron từ điều kiện tiêu chuẩn; 5 câu trắc nghiệm; Vận dụng: bóng thám không, túi khí ô tô; hướng dẫn về nhà).
   - PowerPoint bộ PPTVL 12: "BÀI 11- PHƯƠNG TRÌNH TRẠNG THÁI KHÍ LÍ TƯỞNG_VL12.pptx" (fileId 1JlufZ9q6PO25jgGpPa5jofmL3AR01QCS):
     cách chuyển trạng thái khác (đẳng áp rồi đẳng nhiệt), giải thích khí thực – khí lí tưởng, R = 0,082 L·atm/(mol·K), các ứng dụng
     (khí cầu, bình khí, đồ lặn, điều hoà, máy nén khí, dự báo thời tiết), 10 câu trắc nghiệm, 6 câu trả lời ngắn.
   - Trang bài học bai/vl12-khi-li-tuong.json (tên tiếng Anh, thuật ngữ). Chưa có hình SVG của bài → vẽ mới trong vl12-bai11/
     (Hình 11.1 vẽ lại thành sơ đồ ba trạng thái và đồ thị p–V).
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Bóng thám không: KGV ghi bán kính lúc ở trên cao "1 m", PPTVL 12 ghi "10 m". Bài giảng dùng 10 m (r₁ ≈ 7,6 m) và ghi chú: tỉ số r₁/r₂ ≈ 0,76
     không đổi, nếu SGK ghi 1 m thì r₁ ≈ 0,76 m. (Rà soát 13/12/2026: lời giải SGK tr.47 ghi 10 m – đã khớp.)
   - KGV câu 3 (cái bơm 100 cm³ giảm đi 20 cm³, 27 °C → 37 °C): tính lại p₂ ≈ 1,29·10⁵ Pa → chọn 1,3·10⁵ Pa.
   - PPTVL 12: câu trắc nghiệm 5, 6 (đồ thị) và 6 câu trả lời ngắn mất hết số liệu khi đọc → không dùng. Câu 10 bị lỗi chữ → viết lại phương án.
     Tiêu đề lạc "BÀI 01", "MÔ HÌNH ĐỘNG HỌC PHÂN TỬ CHẤT KHÍ", "LƯỢNG CHẤT, MOL (MỞ RỘNG)" là lỗi bố cục trong tệp gốc, đã bỏ.
   - Túi khí ô tô (liên môn Hoá học) để thành slide phần thêm (them: true); câu b) tính thể tích N₂ theo thể tích mol 24,0 L/mol ≈ 55,4 L.
   - Phương trình Clapeyron SGK viết pV = nRT; tên "Clapeyron – Mendeleev" (khung 3439) chỉ nhắc ở hoạt động AI.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (8,31), tiếng Anh dùng dấu chấm (8.31).
   Rà soát 13/12/2026: đối chiếu trang SGK (vietjack.com, loigiaihay.com): Khởi động, Hoạt động, Câu hỏi 1–2, Hoạt động 1–2 đều ở tr.45
   (KGV ghi tr.44 – lệch trang) → sửa slide 1 (trang 44 → 45), slide 7 (tr.44 → tr.45); Bài tập ví dụ bỏ số trang (chưa xác minh, có thể tr.46);
   Vận dụng (bóng thám không, túi khí) ở tr.47 – lời giải SGK ghi bán kính 10 m, đáp số ≈ 7,6 m, túi khí 100 g NaN₃, 48 L, 30 °C → khớp bài giảng.
   Tính lại mọi phép tính (5,2·10⁵ Pa; R = 8,312; n = 0,999 mol; 1,29·10⁵ Pa; 0,75 kg; r₁ = 7,61 m; 64,6 g – 2,31 mol – 55,4 L – 1,21·10⁵ Pa) – đúng.
   Sửa do-thi-pV.svg (đầu mũi tên trên đường đẳng nhiệt che điểm (1') → rút ngắn); thêm hình bong-tham-khong.svg (slide 20, vẽ đúng tỉ lệ).
   Thêm góc thí nghiệm (nay là slide 11) (PhET Gas Properties – màn hình Ideal; video “Experiment to Investigate the Gas Pressure Law” – A Level Physics HQ),
   đánh số lại 10–23 → 11–24 (túi khí khi đó là slide 20, nay là slide 21); thời lượng: ô chữ 5 → 3, slide 7: 8 → 7, trắc nghiệm 5 → 4, hộp quà 5 → 4 phút (tiết 1, tiết 2
   đều 44 phút, chưa tính slide thêm túi khí); thêm đáp án mẫu cho hoiGV ô chữ, hộp quà; thêm khbd (9 hoạt động).
   Thầy xem lại: trang của Bài tập ví dụ (cái bơm) trong SGK in.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. Tiết 1: 39 → 43 phút (không cắt phút); thẻ ghép (slide 22) đổi “state variable”, “gas constant” → “state parameter”, “molar gas constant”. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (6'), HĐ2.1. (16'), HĐ2.2. (18'), HĐ2.3. (12'), HĐ3. (27'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai11",
 "tomTat": "../#/bai/bai-11-phuong-trinh-trang-thai-cua-khi-li-tuong",
 "tieuDe": {
  "vi": "Bài 11. Phương trình trạng thái của khí lí tưởng",
  "en": "Lesson 11. The equation of state of an ideal gas"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 14 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet cho mô phỏng PhET Gas Properties và video (slide 11).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET Gas Properties simulation and the video (slide 11)."
    },
    {
     "vi": "Một xi lanh nhựa có pit-tông (hoặc bơm xe đạp) để minh hoạ khí bị nén và nóng lên; phiếu học tập lập phương trình Clapeyron (slide 13).",
     "en": "A plastic syringe (or a bicycle pump) to show a gas being compressed and warming up; the Clapeyron worksheet (slide 13)."
    },
    {
     "vi": "Tệp bảng tính mẫu “máy giải bài tập khí” (slide 16); một câu trả lời AI mẫu có lỗi đổi đơn vị (slide 17); thẻ đáp án A, B, C, D.",
     "en": "A sample “gas problem solver” spreadsheet (slide 16); a sample AI answer with a unit mistake (slide 17); answer cards A, B, C, D."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay (có căn bậc ba).",
     "en": "Physics 12 textbook, notebook, calculator (with cube root)."
    },
    {
     "vi": "Ôn Bài 9, Bài 10 (định luật Boyle, Charles, đổi °C sang K); mỗi nhóm 4 bạn một điện thoại hoặc máy tính có bảng tính và tài khoản nhóm lớp để chia sẻ sản phẩm.",
     "en": "Review Lessons 9 and 10 (Boyle's and Charles's laws, °C to K); one phone or computer with a spreadsheet per group of four, and access to the class group to share work."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng một bài trình bày ngắn bằng tiếng Anh (3–4 phút) về một ứng dụng của phương trình trạng thái: bóng thám không, bình khí lặn hoặc túi khí ô tô, có một phép tính minh hoạ. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss give a short English presentation (3–4 minutes) on one application of the equation of state – a weather balloon, a diving tank or a car airbag – with one worked calculation. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "A gas obeying the equation of state pV = nRT is known as an ideal gas."
    },
    {
     "tu": "equation of state",
     "am": "/ɪˈkweɪʒn əv steɪt/",
     "nghia": "phương trình trạng thái",
     "cau": "We can use the equation of state to find the relationship between the pressure, volume and temperature of a fixed mass of gas."
    },
    {
     "tu": "amount of substance",
     "am": "/əˈmaʊnt əv ˈsʌbstəns/",
     "nghia": "lượng chất / số mol",
     "cau": "The amount of substance is an SI base quantity measured in moles."
    },
    {
     "tu": "mole",
     "am": "/məʊl/",
     "nghia": "mol",
     "cau": "One mole of any substance contains a number of particles equal to the Avogadro constant."
    },
    {
     "tu": "molar mass",
     "am": "/ˈməʊlə mæs/",
     "nghia": "khối lượng mol",
     "cau": "The molar mass of nitrogen gas (N₂) is 28 g/mol."
    },
    {
     "tu": "molar gas constant",
     "am": "/ˈməʊlə ɡæs ˈkɒnstənt/",
     "nghia": "hằng số khí lí tưởng",
     "cau": "The molar gas constant, denoted by R, has a value of 8.31 J/(mol·K)."
    },
    {
     "tu": "state parameter",
     "am": "/steɪt pəˈræmɪtə/",
     "nghia": "thông số trạng thái",
     "cau": "Pressure, volume and absolute temperature are the three state parameters of a fixed mass of gas."
    },
    {
     "tu": "intermediate state",
     "am": "/ˌɪntəˈmiːdiət steɪt/",
     "nghia": "trạng thái trung gian",
     "cau": "The change from the initial state to the final state can be modelled through an intermediate state."
    },
    {
     "tu": "weather balloon",
     "am": "/ˈweðə bəˈluːn/",
     "nghia": "bóng thám không",
     "cau": "A weather balloon is filled with a light gas to collect atmospheric data at high altitudes."
    },
    {
     "tu": "compress",
     "am": "/kəmˈpres/",
     "nghia": "nén",
     "cau": "When you compress the air inside a bicycle pump, its temperature usually increases."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Trình bày các bước suy luận (lập phương trình)",
       "en": "Describing the steps of a derivation"
      },
      "mau": [
       "First, the gas changes from state 1 to the intermediate state 1′ at constant temperature, so we use Boyle's law.",
       "Then we eliminate V₁′ and get p₁V₁/T₁ = p₂V₂/T₂."
      ]
     },
     {
      "chucNang": {
       "vi": "Liệt kê thông số trạng thái, tính toán và nêu kết quả có đơn vị",
       "en": "Listing state parameters, calculating and giving a result with a unit"
      },
      "mau": [
       "In the initial state, p one is ten to the five pascals, V one is 100 cubic centimetres and T one is 300 kelvins.",
       "The final pressure of the air is 5.2 times ten to the five pascals."
      ]
     },
     {
      "chucNang": {
       "vi": "Chọn phương trình phù hợp và giải thích",
       "en": "Choosing the right equation and explaining why"
      },
      "mau": [
       "We use p V equals n R T because the amount of gas is given.",
       "We cannot use the equation of state for a fixed mass because some gas has been let out."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích hiện tượng",
       "en": "Explaining a phenomenon"
      },
      "mau": [
       "As the weather balloon rises, the pressure falls more than the temperature, so the balloon expands."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày cách lập phương trình trạng thái, đổi vở kiểm tra bài ví dụ, chỉ ra lỗi trong câu trả lời của AI, giải thích bóng thám không và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they present the derivation of the equation of state, check a partner's worked example, point out the mistakes in an AI answer, explain the weather balloon and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Phương trình trạng thái p₁V₁/T₁ = p₂V₂/T₂ (pV/T = hằng số) suy ra từ định luật Boyle và Charles qua trạng thái trung gian; ba trường hợp riêng; phương trình Clapeyron pV = nRT, n = m/M, R = 8,31 J/(mol·K).",
     "en": "The equation of state p₁V₁/T₁ = p₂V₂/T₂ (pV/T = constant) derived from Boyle's and Charles's laws through an intermediate state; the three special cases; the Clapeyron equation pV = nRT, n = m/M, R = 8.31 J/(mol·K)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để trình bày các bước suy luận, liệt kê thông số trạng thái, nêu kết quả có đơn vị và giải thích hiện tượng.",
     "en": "Use the key words and the sentence frames in b) to describe the steps of a derivation, list state parameters, give results with units and explain phenomena."
    },
    "cognition": {
     "vi": "Suy luận kết hợp hai định luật; chọn phương trình phù hợp (khối lượng khí không đổi hay lượng khí thay đổi); đổi đơn vị; kiểm thử mô hình bảng tính và đánh giá câu trả lời của AI.",
     "en": "Combine two laws in a derivation; choose the right equation (fixed mass or changing amount of gas); convert units; test a spreadsheet model and judge an AI answer."
    },
    "culture": {
     "vi": "Bóng thám không và dự báo thời tiết; an toàn với bình gas, túi khí ô tô; trách nhiệm kiểm tra kết quả do AI đưa ra.",
     "en": "Weather balloons and weather forecasting; safety with gas cylinders and car airbags; responsibility for checking results given by AI."
    }
   },
   "phieu": {
    "tomTat": [
     "Equation of state for a fixed mass of gas: the pressure p, volume V and temperature T of a fixed amount of ideal gas are related by p₁V₁/T₁ = p₂V₂/T₂ (pV/T = constant).",
     "The Clapeyron equation (ideal gas law): pV = nRT, where n is the amount of substance (number of moles) and R is the molar gas constant, R = 8.31 J/(mol·K).",
     "Temperatures must be in kelvins (T = t + 273); in pV = nRT, p is in Pa and V in m³."
    ],
    "viDu": {
     "de": "An air pump contains 100 cm³ of air at a temperature of 27 °C and a pressure of 10⁵ Pa. Calculate the pressure of the air inside the pump when it is compressed to a volume of 20 cm³ and its temperature increases to 39 °C.",
     "buoc": [
      "Step 1 – Identify the known values: a fixed mass of gas with all three state parameters changing. Initial state: p₁ = 10⁵ Pa, V₁ = 100 cm³, T₁ = 27 + 273 = 300 K. Final state: p₂ = ?, V₂ = 20 cm³, T₂ = 39 + 273 = 312 K.",
      "Step 2 – Write the equation of state: p₁V₁/T₁ = p₂V₂/T₂, so p₂ = p₁V₁T₂/(V₂T₁).",
      "Step 3 – Substitute and conclude: p₂ = (10⁵ × 100 × 312)/(20 × 300) = 5.2 × 10⁵ Pa. The final pressure of the air is 5.2 × 10⁵ Pa."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "Which of the following is NOT a state parameter of a fixed mass of gas?",
      "chon": [
       "Pressure",
       "Volume",
       "Absolute temperature",
       "Mass"
      ],
      "dung": 3,
      "dap": "D. The three state parameters are pressure, volume and absolute temperature; the mass of the gas is fixed."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "molar gas constant",
        "hằng số khí lí tưởng"
       ],
       [
        "intermediate state",
        "trạng thái trung gian"
       ],
       [
        "compress",
        "nén"
       ]
      ],
      "dap": "1 – khí lí tưởng; 2 – hằng số khí lí tưởng; 3 – trạng thái trung gian; 4 – nén."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: In the Clapeyron equation pV = nRT, n is the ______ of substance measured in ______, and R is the ______ gas constant, 8.31 J/(mol·K).",
      "dap": "amount; moles; molar."
     },
     {
      "loai": "tinh",
      "de": "Calculate the volume of 1.00 mol of an ideal gas at 0 °C and 1.013 × 10⁵ Pa.",
      "dap": "V = nRT/p = 1.00 × 8.31 × 273/(1.013 × 10⁵) ≈ 0.0224 m³ = 22.4 L (the molar volume at standard conditions)."
     },
     {
      "loai": "dungSai",
      "de": "A cylinder fitted with a movable piston contains oxygen at a pressure of 1.2 × 10⁵ Pa, a volume of 5.0 L and a temperature of 300 K. The cylinder is heated so that the volume expands to 6.0 L and the temperature rises to 350 K.",
      "y": [
       {
        "en": "All three state parameters of the gas change.",
        "dung": true
       },
       {
        "en": "The new pressure can be found from p₂ = p₁V₁T₂/(V₂T₁).",
        "dung": true
       },
       {
        "en": "The new pressure is about 1.17 × 10⁵ Pa.",
        "dung": true
       },
       {
        "en": "The pressure increases because the temperature increases.",
        "dung": false
       }
      ],
      "dap": "a True. b True: from p₁V₁/T₁ = p₂V₂/T₂. c True: p₂ = 1.2 × 10⁵ × 5.0 × 350/(6.0 × 300) ≈ 1.17 × 10⁵ Pa. d False: the volume increases by a factor of 6/5 while T increases only by 7/6, so the pressure decreases slightly (×35/36)."
     },
     {
      "loai": "tinh",
      "de": "A researcher places a 50.0 g sample of an unknown gas in a rigid 15.0 L container. At 25 °C, the pressure gauge reads 1.50 × 10⁵ Pa. Determine the molar mass of the gas.",
      "dap": "n = pV/(RT) = 1.50 × 10⁵ × 15.0 × 10⁻³/(8.31 × 298) ≈ 0.909 mol. M = m/n = 50.0/0.909 ≈ 55.0 g/mol."
     },
     {
      "loai": "tinh",
      "de": "A weather balloon is filled on the ground with helium at 1.02 × 10⁵ Pa and 300 K. High in the atmosphere, the surrounding pressure drops to 0.30 × 10⁵ Pa and the temperature to 200 K. The balloon must then be a sphere of radius 10 m. Assuming the helium pressure equals the surrounding pressure, what must its volume be when it is filled on the ground?",
      "dap": "V₂ = (4/3)π × 10³ ≈ 4 189 m³. V₁ = V₂ × (p₂/p₁) × (T₁/T₂) = 4 189 × (0.30/1.02) × (300/200) ≈ 1.85 × 10³ m³ (a sphere of radius ≈ 7.6 m, as in the textbook)."
     },
     {
      "loai": "giaiThich",
      "de": "A gas tank is kept at constant temperature. Half of the gas is let out. A student uses p₁V₁/T₁ = p₂V₂/T₂ and concludes that the pressure does not change. Explain the mistake and find the new pressure.",
      "dap": "The equation of state p₁V₁/T₁ = p₂V₂/T₂ is only for a fixed mass of gas, but here the amount of gas changes. Use pV = nRT: V and T are constant, so p is proportional to n. When n is halved, the pressure is halved."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 11, Lesson 12.11, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ số liệu bài mẫu và 3 câu hỏi (đã tính lại: 5,2·10⁵ Pa; ≈ 1,17·10⁵ Pa; ≈ 1,85·10³ m³, ứng với bán kính ≈ 7,6 m như lời giải SGK tr.47; ≈ 55 g/mol – đều đúng); câu 1 chuyển thành đúng/sai; câu bóng thám không đổi “stratosphere” thành “high in the atmosphere” (0,3·10⁵ Pa ứng với độ cao khoảng 9 km, chưa tới tầng bình lưu) và ghi rõ áp suất khí trong bóng bằng áp suất bên ngoài; thêm câu trắc nghiệm, nối cột, điền khuyết, thể tích mol và câu giải thích."
   },
   "docCongThuc": [
    [
     "p₁V₁/T₁ = p₂V₂/T₂",
     "p one V one over T one equals p two V two over T two",
     "The equation of state for a fixed mass of gas in two states."
    ],
    [
     "pV/T = constant",
     "p V over T equals a constant",
     "For a fixed mass of gas, pressure times volume divided by temperature stays the same."
    ],
    [
     "pV = nRT",
     "p V equals n R T",
     "The Clapeyron equation; n is the amount of substance (number of moles), not the number of molecules."
    ],
    [
     "n = m/M",
     "n equals m over capital M",
     "The amount of substance equals the mass divided by the molar mass."
    ],
    [
     "R = 8.31 J/(mol·K)",
     "R equals eight point three one joules per mole per kelvin",
     "The molar gas constant."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Lập được phương trình trạng thái từ định luật Boyle và Charles qua trạng thái trung gian; nêu ba trường hợp riêng.",
      "en": "Derives the equation of state from Boyle's and Charles's laws through an intermediate state and names the three special cases."
     },
     {
      "vi": "Giải đúng bài tập bằng p₁V₁/T₁ = p₂V₂/T₂ và pV = nRT, đổi đúng °C sang K, lít sang m³, có đơn vị.",
      "en": "Solves problems correctly with p₁V₁/T₁ = p₂V₂/T₂ and pV = nRT, converting °C to K and litres to m³, with units."
     },
     {
      "vi": "Chọn đúng phương trình khi lượng khí không đổi hoặc thay đổi; giải thích được hiện tượng thực tế (bóng thám không, bơm xe).",
      "en": "Chooses the right equation for a fixed or changing amount of gas and explains real situations (weather balloon, bicycle pump)."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: equation of state, state parameter, amount of substance, molar gas constant.",
      "en": "Uses the key words correctly: equation of state, state parameter, amount of substance, molar gas constant."
     },
     {
      "vi": "Đọc đúng “p V equals n R T”, “joules per mole per kelvin”; trình bày các bước theo mẫu câu First…, Then….",
      "en": "Says “p V equals n R T” and “joules per mole per kelvin” correctly and describes steps with First…, Then…."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết phương trình Clapeyron và gọi tên từng kí hiệu bằng tiếng Anh.",
      "en": "Write the Clapeyron equation and name each symbol in English."
     },
     {
      "vi": "0,10 mol khí ở 300 K trong bình 2,0 lít. Tính áp suất của khí.",
      "en": "0.10 mol of gas is at 300 K in a 2.0 L container. Calculate its pressure."
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “state parameter” hoặc “molar gas constant”.",
      "en": "Write one English sentence with “state parameter” or “molar gas constant”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Bóng thám không to dần khi bay lên (6 phút)",
     "en": "Activity 1. Warm-up: a weather balloon gets bigger as it rises (6 min)"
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
     "vi": "Nắm mục tiêu, năng lực số và AI; ôn định luật Boyle, Charles; nhận ra cần một phương trình liên hệ cả ba thông số p, V, T (câu hỏi khởi động SGK tr.45).",
     "en": "Know the objectives, digital skills and AI goals; review Boyle's and Charles's laws; see the need for one equation linking p, V and T (warm-up question, p.45)."
    },
    "noiDung": {
     "vi": "Mục tiêu theo Phụ lục I; bảng năng lực số, AI; bảng ôn hai định luật; tình huống bơm xe đạp (khí bị nén và nóng lên); ô chữ 5 hàng, từ khoá STATE.",
     "en": "Objectives; digital skills and AI table; a review table of the two laws; the bicycle pump (air compressed and warmed); a 5-row crossword with the keyword STATE."
    },
    "sanPham": {
     "vi": "Câu trả lời: định luật Boyle giữ T, Charles giữ p; khi bơm xe cả p, V, T cùng thay đổi; từ khoá STATE.",
     "en": "Answers: Boyle keeps T constant, Charles keeps p constant; in a bicycle pump p, V and T all change; the keyword STATE."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chiếu bảng ôn tập và tình huống bơm xe (slide 5, 3 phút): “When you pump a tyre quickly, does the pump get warm?”; tổ chức ô chữ theo 4 đội (slide 6, 3 phút), chỉ mở 2–3 hàng nếu thiếu giờ.",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 4 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T shows the review table and the bicycle pump situation (slide 5, 3 minutes): “When you pump a tyre quickly, does the pump get warm?”; T runs the crossword for 4 teams (slide 6, 3 minutes), opening only 2–3 rows if time is short.",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 11: the equation of state of an ideal gas.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 11: Phương trình trạng thái của khí lí tưởng."
       ],
       [
        "Here is the vocabulary list. Read the third column silently for two minutes.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "When you pump a tyre quickly, does the pump get warm?",
        "Khi bơm xe nhanh, thân bơm có nóng lên không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; thảo luận cặp 1 phút; có thể bóp nhanh xi lanh/bơm để cảm nhận thân bơm nóng lên; các đội chọn hàng ô chữ và trả lời.",
      "en": "Ss read the vocabulary list and repeat the words after T; they discuss in pairs for 1 minute and may compress a syringe or a pump quickly to feel it warm up; the teams choose crossword rows and answer.",
      "noi": [
       [
        "Listen and repeat: intermediate state, state parameter, molar gas constant.",
        "Nghe và nhắc lại: intermediate state, state parameter, molar gas constant."
       ],
       [
        "Compress the syringe quickly. What do you feel?",
        "Nén nhanh xi lanh. Em cảm thấy gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trả lời bằng tiếng Anh ngắn; đội đoán đúng từ khoá STATE được thưởng điểm.",
      "en": "Pair representatives answer in short English sentences; the team that guesses the keyword STATE gets bonus points.",
      "noi": [
       [
        "Which variable is constant in Boyle's law? And in Charles's law?",
        "Trong định luật Boyle thông số nào không đổi? Còn định luật Charles?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hai định luật chỉ liên hệ từng cặp thông số; cần một phương trình cho cả p, V, T – phương trình trạng thái; chuyển sang mục I.",
      "en": "T concludes: each of the two laws links only one pair of state parameters; we need one equation for p, V and T together – the equation of state → Part I.",
      "noi": [
       [
        "When p, V and T all change, we need the equation of state.",
        "Khi p, V, T cùng thay đổi, ta cần phương trình trạng thái."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Rút ra phương trình trạng thái của khí lí tưởng (16 phút)",
     "en": "Activity 2.1. Deriving the ideal gas equation (16 min)"
    },
    "slide": [
     7,
     12
    ],
    "tiet": 1,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem posing and solving (theoretical reasoning), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Sử dụng định luật Boyle và Charles rút ra phương trình p₁V₁/T₁ = p₂V₂/T₂; thấy kết quả không phụ thuộc cách chuyển trạng thái; giải thích tên gọi “khí lí tưởng”; biểu diễn quá trình trên đồ thị p–V, rút ra hệ thức đẳng tích p/T = hằng số. Kiểm thử phương trình trạng thái bằng mô phỏng (NLd: điều chỉnh p, V, T để kết quả khớp phương trình); quan sát quá trình đẳng tích thật; vận dụng phương trình giải bài tập ví dụ.",
     "en": "Use Boyle's and Charles's laws to derive p₁V₁/T₁ = p₂V₂/T₂; see that the result does not depend on the path; explain the name “ideal gas”; draw the processes on a p–V graph and derive the isochoric relation p/T = constant. Test the equation of state with a simulation (NLd: adjust p, V, T so the output matches); watch a real isochoric process; use the equation in the worked example."
    },
    "noiDung": {
     "vi": "Hình 11.1 (vẽ lại): (1) → (1') đẳng nhiệt, (1') → (2) đẳng áp; phương trình (11.1); Câu hỏi 1, 2 tr.45 (cách chuyển khác, khí thực); Hoạt động 1, 2 tr.45 (đồ thị p–V, đẳng tích). PhET Gas Properties (màn hình Ideal, không giữ thông số nào; giữ thể tích); video áp suất – nhiệt độ ở thể tích không đổi; bài tập cái bơm 100 cm³, 27 °C, 10⁵ Pa → 20 cm³, 39 °C.",
     "en": "Figure 11.1 (redrawn): (1) → (1') isothermal, (1') → (2) isobaric; equation (11.1); Questions 1 and 2 (another path, real gases); Activities 1 and 2 (p–V graph, isochoric). PhET Gas Properties (Ideal screen, nothing held constant; volume held constant); a video of pressure and temperature at constant volume; the pump: 100 cm³, 27 °C, 10⁵ Pa → 20 cm³, 39 °C."
    },
    "sanPham": {
     "vi": "Các bước biến đổi trong vở; phương trình pV/T = hằng số; lời giải cách chuyển đẳng áp trước – đẳng nhiệt sau; đồ thị p–V hai đường đẳng nhiệt; hệ thức p₁/T₁ = p₂/T₂; đáp án câu hỏi nhanh (thể tích không đổi). Hai giá trị p·w/T gần bằng nhau; dự đoán áp suất tăng khi đun nóng ở V không đổi; lời giải p₂ = 5,2·10⁵ Pa.",
     "en": "The steps in notebooks; pV/T = constant; the isobaric-then-isothermal derivation; the p–V graph with two isotherms; p₁/T₁ = p₂/T₂; the quick question (the volume does not change). Two nearly equal values of p·w/T; the prediction that p rises when heated at constant V; the answer p₂ = 5.2 × 10⁵ Pa."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 11.1 (slide 7, 7 phút), giao cặp đôi: “Work in pairs. Write the two equations in your notebook.”; chốt phương trình (slide 8, 4 phút); giao Câu hỏi tr.45 (slide 9, 6 phút) và Hoạt động đồ thị p–V, đẳng tích (slide 10, 6 phút). GV mở mô phỏng (slide 11, phần thêm, 5 phút), yêu cầu ghi dự đoán; giao một học sinh lên điều khiển, cả lớp ghi số liệu; chiếu video; sau đó giao bài tập ví dụ (slide 12, 6 phút): “Solve it in your notebook. You have three minutes.”",
      "en": "T shows Figure 11.1 (slide 7, 7 minutes) and asks Ss to work in pairs: “Work in pairs. Write the two equations in your notebook.”; T finalises the equation (slide 8, 4 minutes); T gives the questions on p.45 (slide 9, 6 minutes) and the activity on the p–V graph and the isochoric process (slide 10, 6 minutes). T opens the simulation (slide 11, extra, 5 minutes) and asks Ss to write down a prediction; one S controls the simulation while the class records the data; T shows the video; then T gives the worked example (slide 12, 6 minutes): “Solve it in your notebook. You have three minutes.”",
      "noi": [
       [
        "The gas goes from state 1 to state 2 through an intermediate state 1 prime.",
        "Khí chuyển từ trạng thái 1 sang trạng thái 2 qua trạng thái trung gian 1'."
       ],
       [
        "Work in pairs. Write the two equations in your notebook.",
        "Làm việc theo cặp. Viết hai phương trình vào vở."
       ],
       [
        "Predict first: what happens to the pressure when we heat the gas at constant volume?",
        "Dự đoán trước: áp suất thay đổi thế nào khi đun nóng khí ở thể tích không đổi?"
       ],
       [
        "Solve it in your notebook. You have three minutes.",
        "Giải vào vở. Các em có ba phút."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh viết định luật Boyle cho (1) → (1'), định luật Charles cho (1') → (2), khử V₁'; tự làm cách chuyển khác; vẽ phác đồ thị p–V; suy ra hệ thức khi V₁ = V₂. GV gợi ý bằng câu hỏi “Which quantity do we remove at the end?”. Học sinh ghi p, bề rộng, T ở hai trạng thái, tính p·w/T bằng máy tính cầm tay; quan sát áp kế trong video; lập bảng hai trạng thái và giải bài tập.",
      "en": "Ss write Boyle's law for (1) → (1') and Charles's law for (1') → (2), then eliminate V₁'; they try the other path themselves; they sketch the p–V graph and derive the relation when V₁ = V₂. T gives hints with questions such as “Which quantity do we remove at the end?”. Ss record p, the width and T for two states and calculate p·w/T with a calculator; they watch the pressure gauge in the video; they make a table of the two states and solve the problem.",
      "noi": [
       [
        "Which quantity do we remove at the end?",
        "Cuối cùng ta khử đại lượng nào?"
       ],
       [
        "Write the initial state and the final state in a table.",
        "Ghi trạng thái đầu và trạng thái sau vào một bảng."
       ]
      ]
     },
     "baoCao": {
      "vi": "Cặp được gọi trình bày lên bảng (“Pair three, please present your answer.”); lớp chọn đáp án câu hỏi nhanh; học sinh nhận xét. Hai học sinh đọc kết quả p·w/T; học sinh đổi vở kiểm tra bài của bạn (“Swap notebooks and check your partner's answer.”).",
      "en": "A chosen pair presents on the board (“Pair three, please present your answer.”); the class chooses the answer to the quick question; other Ss comment. Two Ss read out their values of p·w/T; Ss swap notebooks and check each other's answers (“Swap notebooks and check your partner's answer.”).",
      "noi": [
       [
        "Pair three, please present your answer.",
        "Cặp số ba trình bày câu trả lời nhé."
       ],
       [
        "Swap notebooks and check your partner's answer.",
        "Đổi vở và kiểm tra bài của bạn."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: p₁V₁/T₁ = p₂V₂/T₂, hằng số phụ thuộc lượng khí, T tính bằng K; ba trường hợp riêng (đẳng nhiệt, đẳng áp, đẳng tích); khí thực chỉ tuân theo gần đúng. GV chốt: mô phỏng xác nhận pV/T không đổi; khi giải chỉ cần V cùng đơn vị hai vế nhưng T bắt buộc tính bằng K. Hết tiết 1; giao đọc trước mục II.",
      "en": "T finalises: p₁V₁/T₁ = p₂V₂/T₂; the constant depends on the amount of gas and T is in kelvins; there are three special cases (isothermal, isobaric, isochoric); real gases obey it only approximately. T concludes: the simulation confirms that pV/T is constant; in problems V only needs the same unit on both sides, but T must be in kelvins. End of period 1; Ss read Part II before the next period.",
      "noi": [
       [
        "p one V one over T one equals p two V two over T two.",
        "p₁V₁/T₁ = p₂V₂/T₂."
       ],
       [
        "V can be in cubic centimetres on both sides, but T must always be in kelvins.",
        "V có thể dùng cm³ ở cả hai vế, nhưng T luôn phải tính bằng kelvin."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Tìm hiểu phương trình Clapeyron (18 phút)",
     "en": "Activity 2.2. The Clapeyron equation (18 min)"
    },
    "slide": [
     13,
     14
    ],
    "tiet": 1,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết). Kĩ thuật: đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning). Techniques: questioning."
    },
    "mucTieu": {
     "vi": "Lập phương trình pV = nRT từ điều kiện tiêu chuẩn; biết giá trị và đơn vị của R; vận dụng tính số mol khí.",
     "en": "Derive pV = nRT from standard conditions; know the value and unit of R; use it to find the number of moles."
    },
    "noiDung": {
     "vi": "Phiếu học tập: n mol khí ở điều kiện tiêu chuẩn (1,013·10⁵ Pa; 273 K; 22,4 lít/mol) → R ≈ 8,31 J/(mol·K); ví dụ bình 10 lít, 27 °C, 2,49·10⁵ Pa; câu hỏi hai bình helium A, B.",
     "en": "Worksheet: n moles at standard conditions (1.013 × 10⁵ Pa; 273 K; 22.4 L/mol) → R ≈ 8.31 J/(mol·K); a 10 L container at 27 °C and 2.49 × 10⁵ Pa; the helium containers A and B."
    },
    "sanPham": {
     "vi": "Phiếu học tập hoàn chỉnh; phương trình pV = nRT, n = m/M; lời giải n ≈ 1,0 mol; đáp án: số nguyên tử hai bình như nhau.",
     "en": "The completed worksheet; pV = nRT, n = m/M; the answer n ≈ 1.0 mol; the two containers hold the same number of atoms."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV phát phiếu học tập (slide 13, 8 phút): “Fill in the worksheet in pairs. Check the units carefully.”; chiếu ví dụ và câu hỏi nhanh (slide 14, 3 phút).",
      "en": "T hands out the worksheet (slide 13, 8 minutes): “Fill in the worksheet in pairs. Check the units carefully.”; then shows the example and the quick question (slide 14, 3 minutes).",
      "noi": [
       [
        "Fill in the worksheet in pairs. Check the units carefully.",
        "Làm phiếu học tập theo cặp. Kiểm tra đơn vị cẩn thận."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cặp: thay số điều kiện tiêu chuẩn vào pV/T, tính được n·8,31; giải ví dụ với V đổi ra m³.",
      "en": "Ss work in pairs: they substitute the standard conditions into pV/T and get n × 8.31; they solve the example with V converted to cubic metres.",
      "noi": [
       [
        "Convert litres to cubic metres: one litre is ten to the minus three cubic metres.",
        "Đổi lít sang m³: một lít bằng 10⁻³ m³."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một cặp trình bày phiếu học tập; lớp chọn đáp án câu hỏi hai bình helium.",
      "en": "One pair presents the worksheet; the class chooses the answer to the question about the two helium containers.",
      "noi": [
       [
        "Which container has more atoms? Explain with p V equals n R T.",
        "Bình nào có nhiều nguyên tử hơn? Giải thích bằng pV = nRT."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: pV = nRT, R = 8,31 J/(mol·K) với p (Pa), V (m³), T (K); nếu dùng atm và lít thì R = 0,082 L·atm/(mol·K); dùng pV = nRT khi biết hoặc cần tìm lượng khí.",
      "en": "T finalises: pV = nRT, with R = 8.31 J/(mol·K) when p is in Pa, V in m³ and T in K; with atm and litres, R = 0.082 L·atm/(mol·K); use pV = nRT when the amount of gas is given or asked for.",
      "noi": [
       [
        "n is the amount of substance in moles, and R is the molar gas constant, eight point three one joules per mole per kelvin.",
        "n là lượng chất (số mol), R là hằng số khí lí tưởng, 8,31 J/(mol·K)."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Báo cáo ứng dụng, giải bài toán bóng thám không (12 phút)",
     "en": "Activity 2.3. Reporting applications: the weather balloon problem (12 min)"
    },
    "slide": [
     15,
     17
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem solving through worked examples, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Tích hợp định luật Boyle, Charles vào một mô hình số (3.2.NC1a), dùng phần mềm làm giải pháp công nghệ (5.2.NC1b), chia sẻ học liệu số (2.2.NC1a); hiểu cách tích hợp nhiều thông số thành một mô hình, kiểm thử – điều chỉnh tham số, đánh giá giải pháp quản lí khí hoá lỏng (NLc, NLd). Vận dụng phương trình trạng thái và phương trình Clapeyron giải thích, tính toán hiện tượng thực tế khi cả ba thông số thay đổi.",
     "en": "Join Boyle's and Charles's laws in one digital model, use software as a technology solution, share digital materials; see how many variables join in one model, test and adjust parameters, judge solutions for liquefied gas (NLc, NLd). Use the equations to explain and calculate real situations where all three variables change."
    },
    "noiDung": {
     "vi": "Bảng tính với công thức =A2*B2*F2/(C2*E2) và 3 trường hợp kiểm thử (Boyle, Charles, bài tập ví dụ → 520 000 Pa); sơ đồ đầu vào – mô hình – đầu ra; hỏi chatbot AI bài số mol, tìm lỗi đổi đơn vị; bình gas hoá lỏng không theo pV = nRT. Bóng thám không: bán kính 10 m ở 0,3·10⁵ Pa, 200 K; bơm ở 1,02·10⁵ Pa, 300 K (hình vẽ đúng tỉ lệ); túi khí NaN₃ (phần thêm, liên môn Hoá học); các ứng dụng khác.",
     "en": "A spreadsheet with =A2*B2*F2/(C2*E2) and 3 test cases (Boyle, Charles, the worked example → 520 000 Pa); input – model – output; ask a chatbot the moles problem and find unit mistakes; liquefied gas cylinders do not follow pV = nRT. Weather balloon: radius 10 m at 0.3 × 10⁵ Pa and 200 K; filled at 1.02 × 10⁵ Pa and 300 K (scale drawing); the NaN₃ airbag (extra, with chemistry); other uses."
    },
    "sanPham": {
     "vi": "Bảng tính của nhóm vượt qua 3 kiểm thử; bảng so sánh câu trả lời AI và câu trả lời của em; giải thích vì sao không để bình gas gần nguồn nhiệt. Lời giải r₁ ≈ 7,6 m; túi khí: 2,31 mol N₂, ≈ 55,4 lít, p ≈ 1,21·10⁵ Pa.",
     "en": "Each group's spreadsheet passing 3 tests; a side-by-side table of the AI answer and the student's answer; why gas cylinders must be kept away from heat. Answers r₁ ≈ 7.6 m; airbag: 2.31 mol of N₂, ≈ 55.4 L, p ≈ 1.21 × 10⁵ Pa."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn tạo bảng tính (slide 15, 5 phút): “Work in groups of four. One student types, the others check.”; giao nhiệm vụ AI (slide 16, 4 phút). Lớp không có máy: làm bảng trên giấy, GV chiếu sẵn một câu trả lời AI có lỗi. GV chiếu bài bóng thám không và hình (slide 17, 5 phút): “Use your calculator for the cube root.”; bài túi khí (slide 21, phần thêm) giao nhóm khá hoặc về nhà nếu thiếu giờ.",
      "en": "T shows how to build the spreadsheet (slide 15, 5 minutes): “Work in groups of four. One student types, the others check.”; T gives the AI task (slide 16, 4 minutes). Classes without computers make the table on paper, and T shows a prepared AI answer with a mistake. T shows the weather balloon problem and the figure (slide 17, 5 minutes): “Use your calculator for the cube root.”; the airbag problem (slide 21, extra) is for stronger groups or for homework if time is short.",
      "noi": [
       [
        "Work in groups of four. One student types, the others check.",
        "Làm nhóm bốn. Một bạn nhập, các bạn khác kiểm tra."
       ],
       [
        "A weather balloon rises. What happens to the pressure and the temperature around it?",
        "Bóng thám không bay lên. Áp suất và nhiệt độ xung quanh thay đổi thế nào?"
       ],
       [
        "Use your calculator for the cube root.",
        "Dùng máy tính để lấy căn bậc ba."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm nhập công thức, chạy 3 kiểm thử, sửa công thức khi sai; hỏi AI (hoặc đọc câu trả lời mẫu), ghi câu trả lời AI và câu trả lời của mình cạnh nhau. Học sinh viết V₁/V₂ = (p₂/p₁)(T₁/T₂), suy ra tỉ số bán kính bằng căn bậc ba; thảo luận vì sao bóng to dần khi bay lên.",
      "en": "The groups enter the formula, run 3 tests and fix the formula if it fails; they ask an AI chatbot (or read the sample answer) and write the AI's answer and their own answer side by side. Ss write V₁/V₂ = (p₂/p₁)(T₁/T₂) and find the ratio of the radii with a cube root; they discuss why the balloon gets bigger as it rises.",
      "noi": [
       [
        "Test your model with a case you already know.",
        "Kiểm thử mô hình bằng một trường hợp em đã biết đáp số."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo kết quả kiểm thử; chỉ ra lỗi của AI (dùng °C, dùng lít với R = 8,31). Một học sinh trình bày lời giải; học sinh khác nêu hai yếu tố tác dụng ngược nhau (p giảm, T giảm).",
      "en": "The groups report their test results and point out the AI's mistakes (using °C, using litres with R = 8.31). One S presents the solution; other Ss name the two opposite effects (p decreases, T decreases).",
      "noi": [
       [
        "What mistake did the AI make?",
        "AI đã mắc lỗi gì?"
       ],
       [
        "Which effect is stronger, the drop in pressure or the drop in temperature?",
        "Yếu tố nào mạnh hơn, áp suất giảm hay nhiệt độ giảm?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: mô hình chỉ đúng khi thoả điều kiện; luôn kiểm thử bằng trường hợp đã biết; kết quả AI phải kiểm tra bằng vật lí; an toàn bình gas. Giao hoàn thiện và chia sẻ bảng tính ở nhà. GV chốt: áp suất giảm mạnh hơn nhiệt độ nên bóng to ra; nêu ứng dụng của phương trình trạng thái (khí cầu, bình khí, đồ lặn, dự báo thời tiết).",
      "en": "T concludes: a model is valid only under its conditions; always test it with known cases; AI answers must be checked with physics; T reminds Ss about gas cylinder safety. Ss finish and share their spreadsheets at home. T concludes: the pressure falls more than the temperature, so the balloon expands; T names applications of the equation of state (balloons, gas tanks, diving equipment, weather forecasting).",
      "noi": [
       [
        "Always check an AI answer with physics and units.",
        "Luôn kiểm tra câu trả lời của AI bằng vật lí và đơn vị."
       ],
       [
        "The pressure falls more than the temperature, so the balloon gets bigger.",
        "Áp suất giảm mạnh hơn nhiệt độ nên bóng to ra."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (27 phút)",
     "en": "Activity 3. Practice (27 min)"
    },
    "slide": [
     18,
     20
    ],
    "tiet": 2,
    "phut": 27,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Củng cố dạng của phương trình trạng thái và phương trình Clapeyron; giải thích hiện tượng quả bóng bàn. Vận dụng phương trình trạng thái và phương trình Clapeyron vào bài tập; luyện từ vựng tiếng Anh.",
     "en": "Check the forms of the two equations; explain the table-tennis ball. Use both equations in problems; practise English words."
    },
    "noiDung": {
     "vi": "3 câu trắc nghiệm (hệ thức sai pT/V; pV = RT với 1 mol; quả bóng bàn bẹp thả vào nước nóng). Bài 1: cái bơm 100 cm³ giảm đi 20 cm³, 27 °C → 37 °C; Bài 2: bình 1 kg khí 10⁷ Pa xả còn 2,5·10⁶ Pa; 6 hộp quà (R, nén đẳng nhiệt, giọt thuỷ ngân, 22,4 lít, R = pV/T, đọc pV = nRT).",
     "en": "3 multiple-choice questions (the wrong relation pT/V; pV = RT for 1 mole; a dented table-tennis ball in hot water). Problem 1: a 100 cm³ pump reduced by 20 cm³, 27 °C → 37 °C; Problem 2: a tank of 1 kg of gas at 10⁷ Pa let down to 2.5 × 10⁶ Pa; 6 mystery boxes."
    },
    "sanPham": {
     "vi": "Đáp án D, D, B; câu trả lời miệng: khối lượng không phải thông số trạng thái. Lời giải p₂ ≈ 1,3·10⁵ Pa; khối lượng khí lấy ra 0,75 kg; điểm các đội.",
     "en": "Answers D, D, B; the oral answer: mass is not a state variable. Answers p₂ ≈ 1.3 × 10⁵ Pa; 0.75 kg let out; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu lần lượt 3 câu (slide 18, 4 phút), mỗi câu 30 giây: “Show me A, B, C or D with your fingers.” GV giao nhóm A bài 1, nhóm B bài 2 (slide 19, 5 phút); tổ chức hộp quà theo 4 đội (slide 20, 4 phút).",
      "en": "T shows the 3 questions one by one (slide 18, 4 minutes), 30 seconds each: “Show me A, B, C or D with your fingers.” T gives problem 1 to group A and problem 2 to group B (slide 19, 5 minutes), then runs the mystery-box game for 4 teams (slide 20, 4 minutes).",
      "noi": [
       [
        "Show me A, B, C or D with your fingers.",
        "Giơ ngón tay chọn A, B, C hoặc D."
       ],
       [
        "Group A, problem one. Group B, problem two.",
        "Nhóm A làm bài 1. Nhóm B làm bài 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân, giơ ngón tay chọn đáp án. Học sinh giải theo nhóm; các đội chọn hộp, bàn 10 giây rồi trả lời.",
      "en": "Ss work individually and show their answers with their fingers. Ss solve the problems in groups; the teams choose a box, discuss for 10 seconds and answer.",
      "noi": [
       [
        "Discuss with your team for ten seconds.",
        "Thảo luận với đội mười giây."
       ]
      ]
     },
     "baoCao": {
      "vi": "GV gọi học sinh chọn sai giải thích lựa chọn; học sinh khác sửa. Đại diện hai nhóm trình bày lên bảng; đội trả lời tiếng Anh được 2 điểm.",
      "en": "T asks Ss with a wrong answer to explain their choice; other Ss correct it. Representatives of the two groups present on the board; teams answering in English get 2 points.",
      "noi": [
       [
        "Why did you choose B? Who can correct it?",
        "Vì sao em chọn B? Em nào sửa giúp bạn?"
       ],
       [
        "Come to the board and show your solution, please.",
        "Em lên bảng trình bày lời giải nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các dạng tương đương của pV/T = hằng số và giải thích quả bóng bàn (cả ba thông số thay đổi). GV sửa lỗi: “giảm đi 20 cm³” nên V₂ = 80 cm³; bài 2 lượng khí thay đổi nên không dùng trực tiếp p₁V₁/T₁ = p₂V₂/T₂ mà dùng pV = nRT.",
      "en": "T sums up the equivalent forms of pV/T = constant and explains the table-tennis ball (all three state parameters change). T corrects mistakes: “reduced by 20 cm³” means V₂ = 80 cm³; in problem 2 the amount of gas changes, so we cannot use p₁V₁/T₁ = p₂V₂/T₂ directly; we use pV = nRT.",
      "noi": [
       [
        "Mass is not a state parameter. The three state parameters are p, V and T.",
        "Khối lượng không phải thông số trạng thái. Ba thông số trạng thái là p, V và T."
       ],
       [
        "The amount of gas changes, so we use p V equals n R T.",
        "Lượng khí thay đổi nên ta dùng pV = nRT."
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
     25
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng phương trình trạng thái và phương trình Clapeyron giải thích, tính toán hiện tượng thực tế khi cả ba thông số thay đổi. Hệ thống kiến thức, từ vựng; trả lời câu hỏi khởi động; giao sản phẩm số và chuẩn bị Bài 12.",
     "en": "Use the equations to explain and calculate real situations where all three variables change. Sum up knowledge and vocabulary; answer the warm-up question; give the digital product and prepare Lesson 12."
    },
    "noiDung": {
     "vi": "Bóng thám không: bán kính 10 m ở 0,3·10⁵ Pa, 200 K; bơm ở 1,02·10⁵ Pa, 300 K (hình vẽ đúng tỉ lệ); túi khí NaN₃ (phần thêm, liên môn Hoá học); các ứng dụng khác. Ghép thẻ 10 cặp thuật ngữ; phần Em đã học; nhiệm vụ về nhà (bảng tính 3 kiểm thử, bài tự ra, ghi rõ việc dùng AI).",
     "en": "Weather balloon: radius 10 m at 0.3 × 10⁵ Pa and 200 K; filled at 1.02 × 10⁵ Pa and 300 K (scale drawing); the NaN₃ airbag (extra, with chemistry); other uses. Match 10 term cards; What we have learnt; homework (spreadsheet with 3 tests, a self-made problem, how AI was used)."
    },
    "sanPham": {
     "vi": "Lời giải r₁ ≈ 7,6 m; túi khí: 2,31 mol N₂, ≈ 55,4 lít, p ≈ 1,21·10⁵ Pa. Kết quả ghép thẻ; câu trả lời “khi nào dùng pV = nRT”; học sinh ghi nhiệm vụ về nhà.",
     "en": "Answers r₁ ≈ 7.6 m; airbag: 2.31 mol of N₂, ≈ 55.4 L, p ≈ 1.21 × 10⁵ Pa. Matching results; the answer to “when do we use pV = nRT?”; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu bài bóng thám không và hình (slide 17, 5 phút): “Use your calculator for the cube root.”; bài túi khí (slide 21, phần thêm) giao nhóm khá hoặc về nhà nếu thiếu giờ. GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 22, 3 phút), chiếu tổng kết (slide 23, 2 phút) và nhiệm vụ về nhà (slide 24, 1 phút); giao phiếu ra lớp.",
      "en": "T shows the weather balloon problem and the figure (slide 17, 5 minutes): “Use your calculator for the cube root.”; the airbag problem (slide 21, extra) is for stronger groups or for homework if time is short. T runs the card-matching game as a quick vocabulary check (slide 22, 3 minutes), shows the summary (slide 23, 2 minutes) and the homework (slide 24, 1 minute), and gives out the exit ticket.",
      "noi": [
       [
        "A weather balloon rises. What happens to the pressure and the temperature around it?",
        "Bóng thám không bay lên. Áp suất và nhiệt độ xung quanh thay đổi thế nào?"
       ],
       [
        "Use your calculator for the cube root.",
        "Dùng máy tính để lấy căn bậc ba."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh viết V₁/V₂ = (p₂/p₁)(T₁/T₂), suy ra tỉ số bán kính bằng căn bậc ba; thảo luận vì sao bóng to dần khi bay lên. Mỗi đội cử 1 bạn lên ghép thẻ, đọc to thuật ngữ; cả lớp trả lời lại câu hỏi bơm xe đạp; học sinh viết phiếu ra lớp.",
      "en": "Ss write V₁/V₂ = (p₂/p₁)(T₁/T₂) and find the ratio of the radii with a cube root; they discuss why the balloon gets bigger as it rises. Each team sends one S to match the cards and read the terms aloud; the class answers the bicycle pump question again; Ss write the exit ticket.",
      "noi": [
       [
        "Read the word aloud, please.",
        "Em đọc to từ đó nhé."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh trình bày lời giải; học sinh khác nêu hai yếu tố tác dụng ngược nhau (p giảm, T giảm). Đội nhanh và đúng nhất được khen; học sinh nêu ba trường hợp riêng của phương trình trạng thái; nộp phiếu ra lớp.",
      "en": "One S presents the solution; other Ss name the two opposite effects (p decreases, T decreases). The fastest correct team is praised; Ss name the three special cases of the equation of state and hand in the exit ticket.",
      "noi": [
       [
        "Which effect is stronger, the drop in pressure or the drop in temperature?",
        "Yếu tố nào mạnh hơn, áp suất giảm hay nhiệt độ giảm?"
       ],
       [
        "What are the three special cases of the equation of state?",
        "Ba trường hợp riêng của phương trình trạng thái là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: áp suất giảm mạnh hơn nhiệt độ nên bóng to ra; nêu ứng dụng của phương trình trạng thái (khí cầu, bình khí, đồ lặn, dự báo thời tiết). GV tổng kết, nhắc tiêu chí chấm sản phẩm bảng tính, đăng vào nhóm lớp trước buổi sau; chào lớp (slide 25).",
      "en": "T concludes: the pressure falls more than the temperature, so the balloon expands; T names applications of the equation of state (balloons, gas tanks, diving equipment, weather forecasting). T sums up, reminds Ss of the criteria for the spreadsheet product, which they post in the class group before the next lesson, and says goodbye (slide 25).",
      "noi": [
       [
        "The pressure falls more than the temperature, so the balloon gets bigger.",
        "Áp suất giảm mạnh hơn nhiệt độ nên bóng to ra."
       ],
       [
        "To sum up: p V over T is constant for a fixed mass of gas, and p V equals n R T.",
        "Tóm lại: với khối lượng khí xác định pV/T không đổi, và pV = nRT."
       ],
       [
        "Post your spreadsheet in the class group. See you next time.",
        "Đăng bảng tính vào nhóm lớp. Hẹn gặp lại."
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
    "vi": "Bài 11. Phương trình trạng thái của khí lí tưởng",
    "en": "Lesson 11. The equation of state of an ideal gas"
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
      "vi": "Thời lượng: 2 tiết · Tuần 14 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 14 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we study Lesson 11: the equation of state of an ideal gas.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 11: Phương trình trạng thái của khí lí tưởng."
    ],
    [
     "We already know Boyle's law and Charles's law.",
     "Chúng ta đã biết định luật Boyle và định luật Charles."
    ],
    [
     "Today we join them into one equation for p, V and T.",
     "Hôm nay ta gộp chúng thành một phương trình cho p, V và T."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 45, please.",
     "Các em mở sách trang 45."
    ],
    [
     "Work in pairs today.",
     "Hôm nay các em làm việc theo cặp."
    ]
   ],
   "tu": [
    [
     "ideal gas",
     "/aɪˈdiːəl ɡæs/",
     "khí lí tưởng"
    ],
    [
     "equation of state",
     "/ɪˈkweɪʒn əv steɪt/",
     "phương trình trạng thái"
    ],
    [
     "state variable",
     "/steɪt ˈveəriəbl/",
     "thông số trạng thái"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 14, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động, I. Phương trình trạng thái (Hoạt động, Câu hỏi, Hoạt động 1–2 đều ở SGK tr.45; góc thí nghiệm mô phỏng – video; bài tập ví dụ) – slide 2–12. Tiết 2: II. Phương trình Clapeyron, hoạt động năng lực số/AI, luyện tập, vận dụng (SGK tr.47), củng cố – slide 13–25. Bài soạn gộp hai bộ PowerPoint: KGV (hoạt động SGK, phiếu học tập, vận dụng) và PPTVL 12 (cách chuyển trạng thái khác, ứng dụng, câu trắc nghiệm)."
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
       "vi": "**Kiến thức:** Sử dụng định luật Boyle và định luật Charles rút ra được phương trình trạng thái của khí lí tưởng.",
       "en": "**Knowledge:** Use Boyle's law and Charles's law to derive the equation of state of an ideal gas."
      },
      {
       "vi": "**Kiến thức:** Vận dụng được phương trình trạng thái để giải bài tập và giải thích hiện tượng khi cả ba thông số p, V, T cùng thay đổi.",
       "en": "**Knowledge:** Use the equation of state to solve problems and explain events when p, V and T all change."
      },
      {
       "vi": "**Năng lực:** Vận dụng kiến thức, kĩ năng để giải quyết vấn đề; tìm hiểu tự nhiên qua mô hình toán học và mô phỏng số.",
       "en": "**Skills:** Use knowledge to solve problems; study nature with mathematical models and computer simulations."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, tự giác tìm tài liệu; có trách nhiệm trong nhóm; trung thực khi báo cáo kết quả.",
       "en": "**Attitudes:** Study hard and find materials yourself; be responsible in your group; report results honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Phương trình trạng thái của một lượng khí xác định · II. Phương trình Clapeyron",
      "en": "Outline: I. The equation of state of a fixed mass of gas · II. The Clapeyron equation"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we derive the equation of state from two gas laws.",
     "Thứ nhất, ta rút ra phương trình trạng thái từ hai định luật chất khí."
    ],
    [
     "Second, we use it when pressure, volume and temperature all change.",
     "Thứ hai, ta vận dụng nó khi áp suất, thể tích và nhiệt độ cùng thay đổi."
    ]
   ],
   "hoiGV": [
    [
     "What are the three state variables of a gas?",
     "Ba thông số trạng thái của chất khí là gì?",
     "Pressure p, volume V, absolute temperature T (áp suất, thể tích, nhiệt độ tuyệt đối)."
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
     "derive",
     "/dɪˈraɪv/",
     "rút ra, suy ra"
    ],
    [
     "pressure",
     "/ˈpreʃə(r)/",
     "áp suất"
    ],
    [
     "volume",
     "/ˈvɒljuːm/",
     "thể tích"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ."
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
         "vi": "3.2.NC1a",
         "en": "3.2.NC1a"
        },
        {
         "vi": "Gộp hai mô hình Boyle và Charles vào một mô hình số (bảng tính) để tạo nội dung mới: phương trình trạng thái.",
         "en": "Combine the Boyle and Charles models into one digital model (a spreadsheet) to make new content: the equation of state."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm tính toán hoặc mô phỏng làm giải pháp công nghệ để giải bài tập vận dụng.",
         "en": "Use calculation or simulation software as a technology solution to solve application problems."
        }
       ],
       [
        {
         "vi": "2.2.NC1a",
         "en": "2.2.NC1a"
        },
        {
         "vi": "Chia sẻ cách giải và học liệu số về khí lí tưởng với bạn qua nền tảng số phù hợp (nhóm lớp).",
         "en": "Share solutions and digital materials about ideal gases with classmates on a suitable platform (class group)."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Tích hợp các mô hình định luật riêng lẻ vào một công cụ giải bài tập tổng quát; đánh giá giải pháp công nghệ trong quản lí khí hoá lỏng.",
         "en": "Join single-law models into one general problem solver; judge technology solutions for managing liquefied gas."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Kiểm thử, điều chỉnh tham số p, V, T trong mô hình để kết quả khớp phương trình Clapeyron (pV = nRT).",
         "en": "Test and adjust p, V, T in the model so the output matches the Clapeyron equation (pV = nRT)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: hiểu cách AI tích hợp nhiều nguồn dữ liệu (nhiều thông số trạng thái) để xây dựng một mô hình toán học tổng quát.",
      "en": "AI goal: understand how AI joins many data sources (many state variables) to build one general mathematical model."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này, chúng ta cũng rèn năng lực số."
    ],
    [
     "You will build a small spreadsheet model and test it.",
     "Các em sẽ xây dựng một mô hình bảng tính nhỏ và kiểm thử nó."
    ],
    [
     "We will also check answers from an AI chatbot with physics.",
     "Ta cũng kiểm tra câu trả lời của chatbot AI bằng kiến thức vật lí."
    ]
   ],
   "hoiGV": [
    [
     "Why do we need one model instead of two laws?",
     "Vì sao cần một mô hình thay cho hai định luật?",
     "Because in real life p, V and T often change together (vì thực tế cả ba thông số thường cùng thay đổi)."
    ]
   ],
   "tu": [
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "model",
     "/ˈmɒdl/",
     "mô hình"
    ],
    [
     "parameter",
     "/pəˈræmɪtə(r)/",
     "tham số"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Chỉ giới thiệu nhanh; hoạt động cụ thể ở slide 15–16, mô phỏng PhET ở slide 11 (kiểm thử p, V, T – NLd) và nhiệm vụ về nhà."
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
        "A gas obeying the equation of state pV = nRT is known as an ideal gas."
       ],
       [
        "equation of state",
        "phương trình trạng thái",
        "We can use the equation of state to find the relationship between the pressure, volume and temperature of a fixed mass of gas."
       ],
       [
        "amount of substance",
        "lượng chất / số mol",
        "The amount of substance is an SI base quantity measured in moles."
       ],
       [
        "mole",
        "mol",
        "One mole of any substance contains a number of particles equal to the Avogadro constant."
       ],
       [
        "molar mass",
        "khối lượng mol",
        "The molar mass of nitrogen gas (N₂) is 28 g/mol."
       ],
       [
        "molar gas constant",
        "hằng số khí lí tưởng",
        "The molar gas constant, denoted by R, has a value of 8.31 J/(mol·K)."
       ],
       [
        "state parameter",
        "thông số trạng thái",
        "Pressure, volume and absolute temperature are the three state parameters of a fixed mass of gas."
       ],
       [
        "intermediate state",
        "trạng thái trung gian",
        "The change from the initial state to the final state can be modelled through an intermediate state."
       ],
       [
        "weather balloon",
        "bóng thám không",
        "A weather balloon is filled with a light gas to collect atmospheric data at high altitudes."
       ],
       [
        "compress",
        "nén",
        "When you compress the air inside a bicycle pump, its temperature usually increases."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “p₁V₁ chia T₁ bằng p₂V₂ chia T₂.”",
       "en": "Useful language: “p one V one over T one equals p two V two over T two.”"
      },
      {
       "vi": "Mẫu câu: “Trước hết, ta ghi các thông số trạng thái lúc đầu và lúc sau, đổi nhiệt độ sang kelvin.”",
       "en": "Useful language: “First, we write down the initial and final state parameters and convert the temperatures to kelvins.”"
      },
      {
       "vi": "Mẫu câu: “Số mol bằng khối lượng chia cho khối lượng mol: n = m/M.”",
       "en": "Useful language: “The amount of substance equals the mass divided by the molar mass: n equals m over M.”"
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
     "Listen and repeat: intermediate state, state parameter, molar gas constant.",
     "Nghe và nhắc lại: intermediate state, state parameter, molar gas constant."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “trạng thái trung gian”?",
     "Từ nào có nghĩa là “trạng thái trung gian”?",
     "Intermediate state."
    ],
    [
     "What are the three state parameters of a gas?",
     "Ba thông số trạng thái của chất khí là gì?",
     "Pressure, volume and absolute temperature (áp suất, thể tích, nhiệt độ tuyệt đối)."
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
     "intermediate",
     "/ˌɪntəˈmiːdiət/",
     "trung gian"
    ],
    [
     "parameter",
     "/pəˈræmɪtə/",
     "thông số"
    ],
    [
     "molar",
     "/ˈməʊlə/",
     "(thuộc) mol"
    ],
    [
     "substance",
     "/ˈsʌbstəns/",
     "chất"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (intermediate, parameter, molar); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 22: ideal gas, equation of state, state parameter, molar gas constant, molar mass). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu dùng “state parameter” và “molar gas constant”; các slide của bài dùng “state variable” và “gas constant” – cùng nghĩa, nói cho học sinh biết cả hai cách gọi. Từ khoá lấy đúng bảng từ vựng Lesson 12.11 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Bóng thám không to dần khi bay lên",
    "en": "Period 1 · Activity 1. Warm-up: a weather balloon gets bigger as it rises"
   },
   "tieu": {
    "vi": "Ba thông số cùng thay đổi thì sao?",
    "en": "What if all three variables change?"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Định luật",
        "en": "Law"
       },
       {
        "vi": "Thông số không đổi",
        "en": "Constant"
       },
       {
        "vi": "Hệ thức",
        "en": "Relation"
       }
      ],
      "hang": [
       [
        {
         "vi": "Boyle (đẳng nhiệt)",
         "en": "Boyle (isothermal)"
        },
        {
         "vi": "T",
         "en": "T"
        },
        {
         "vi": "pV = hằng số",
         "en": "pV = constant"
        }
       ],
       [
        {
         "vi": "Charles (đẳng áp)",
         "en": "Charles (isobaric)"
        },
        {
         "vi": "p",
         "en": "p"
        },
        {
         "vi": "V/T = hằng số",
         "en": "V/T = constant"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Các định luật Boyle và Charles chỉ cho mối liên hệ giữa hai cặp thông số “áp suất – thể tích” và “thể tích – nhiệt độ” của một khối lượng khí xác định.",
      "en": "Boyle's law and Charles's law only link two pairs of variables, “pressure – volume” and “volume – temperature”, for a fixed mass of gas."
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Làm thế nào để xác định mối liên hệ của cả ba thông số p, V, T? (Ví dụ: bơm xe đạp – khí bị nén và nóng lên.)",
      "en": "**Question:** How can we find the link between all three variables p, V and T? (Example: a bicycle pump – the air is compressed and gets warm.)"
     }
    }
   ],
   "giang": [
    [
     "Let's review. Boyle's law: at constant temperature, pV is constant.",
     "Ôn lại nhé. Định luật Boyle: khi nhiệt độ không đổi, pV không đổi."
    ],
    [
     "Charles's law: at constant pressure, V over T is constant.",
     "Định luật Charles: khi áp suất không đổi, V chia T không đổi."
    ],
    [
     "But when you pump a tyre, the air is squeezed and also gets hot. What law do we use?",
     "Nhưng khi bơm xe, khí bị nén và còn nóng lên. Ta dùng định luật nào?"
    ]
   ],
   "hoiGV": [
    [
     "In Boyle's law, which variable is constant?",
     "Trong định luật Boyle, thông số nào không đổi?",
     "Temperature T (nhiệt độ)."
    ],
    [
     "When you pump a tyre quickly, does the pump get warm?",
     "Khi bơm xe nhanh, thân bơm có nóng lên không?",
     "Yes, so T changes too (có, nên T cũng thay đổi)."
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
     "isothermal",
     "/ˌaɪsəˈθɜːml/",
     "đẳng nhiệt"
    ],
    [
     "isobaric",
     "/ˌaɪsəˈbærɪk/",
     "đẳng áp"
    ],
    [
     "fixed mass",
     "/fɪkst mæs/",
     "khối lượng xác định"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, slide khởi động “Các định luật Boyle và Charles chỉ xác định mối liên hệ giữa hai cặp thông số…”. Ví dụ bơm xe đạp lấy từ phần ôn tập của bộ PPTVL 12 (Bài 12)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Bóng thám không to dần khi bay lên",
    "en": "Period 1 · Activity 1. Warm-up: a weather balloon gets bigger as it rises"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "STATE",
      "hang": [
       {
        "dap": "PRESSURE",
        "vt": 3,
        "goiY": {
         "vi": "Đại lượng kí hiệu p, đơn vị Pa (8 chữ cái).",
         "en": "The quantity with symbol p, unit Pa (8 letters)."
        }
       },
       {
        "dap": "TEMPERATURE",
        "vt": 0,
        "goiY": {
         "vi": "Thông số trạng thái đo bằng kelvin (K).",
         "en": "The state variable measured in kelvin (K)."
        }
       },
       {
        "dap": "CHARLES",
        "vt": 2,
        "goiY": {
         "vi": "Tên định luật của quá trình đẳng áp.",
         "en": "The name of the law for an isobaric process."
        }
       },
       {
        "dap": "ABSOLUTE",
        "vt": 6,
        "goiY": {
         "vi": "Nhiệt độ … – nhiệt độ theo thang Kelvin (8 chữ cái).",
         "en": "… temperature – temperature on the Kelvin scale (8 letters)."
        }
       },
       {
        "dap": "VOLUME",
        "vt": 5,
        "goiY": {
         "vi": "Thông số trạng thái kí hiệu V.",
         "en": "The state variable with symbol V."
        }
       }
      ],
      "loiKet": {
       "vi": "STATE – trạng thái: hôm nay ta học phương trình trạng thái (equation of state)!",
       "en": "STATE – today we learn the equation of state!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are five rows and one secret keyword.",
     "Chơi ô chữ nhé. Có năm hàng ngang và một từ khoá bí mật."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "Which row do you choose?",
     "Đội em chọn hàng số mấy?",
     "Any row. Answers: PRESSURE, TEMPERATURE, CHARLES, ABSOLUTE, VOLUME (đáp án các hàng)."
    ],
    [
     "What do you think the keyword is?",
     "Em đoán từ khoá là gì?",
     "STATE (trạng thái)."
    ]
   ],
   "lenh": [
    [
     "Team one, choose a row.",
     "Đội một chọn hàng."
    ],
    [
     "Spell the word, please.",
     "Em đánh vần từ đó nhé."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "absolute temperature",
     "/ˈæbsəluːt ˈtemprətʃə(r)/",
     "nhiệt độ tuyệt đối"
    ]
   ],
   "meo": "Trò chơi ôn Bài 9, Bài 10 (không có trong PowerPoint). Nếu thiếu thời gian, chỉ mở 2–3 hàng rồi đoán từ khoá. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide từ vựng (slide 4, 4 phút) trong tiết 1; tiết 1 tăng từ 39 lên 43 phút (chưa tính góc thí nghiệm slide 11 – phần thêm) nên không phải cắt phút trò chơi."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra phương trình trạng thái của khí lí tưởng",
    "en": "Period 1 · Activity 2.1. Deriving the ideal gas equation"
   },
   "tieu": {
    "vi": "I. Lập phương trình trạng thái (Hoạt động SGK tr.45)",
    "en": "I. Deriving the equation of state (Activity, p. 45)"
   },
   "khoi": [
    {
     "hinh": "vl12-bai11/chuyen-trang-thai.svg",
     "alt": "Ba trạng thái (1), (1'), (2) của một lượng khí: đẳng nhiệt rồi đẳng áp",
     "w": 800,
     "h": 360,
     "chu": {
      "vi": "Hình 11.1 (vẽ lại): (1) → (1') đẳng nhiệt, (1') → (2) đẳng áp.",
      "en": "Figure 11.1 (redrawn): (1) → (1') isothermal, (1') → (2) isobaric."
     }
    },
    {
     "ds": [
      {
       "vi": "(1) → (1') đẳng nhiệt (T₁ không đổi), định luật Boyle: **p₁V₁ = p₂V₁'** (1)",
       "en": "(1) → (1') is isothermal (T₁ constant). Boyle's law: **p₁V₁ = p₂V₁'** (1)"
      },
      {
       "vi": "(1') → (2) đẳng áp (p₂ không đổi), định luật Charles: **V₁'/T₁ = V₂/T₂** ⇒ V₁' = V₂T₁/T₂ (2)",
       "en": "(1') → (2) is isobaric (p₂ constant). Charles's law: **V₁'/T₁ = V₂/T₂** ⇒ V₁' = V₂T₁/T₂ (2)"
      },
      {
       "vi": "Thay (2) vào (1): p₁V₁ = p₂V₂T₁/T₂ ⇒ **p₁V₁/T₁ = p₂V₂/T₂**",
       "en": "Put (2) into (1): p₁V₁ = p₂V₂T₁/T₂ ⇒ **p₁V₁/T₁ = p₂V₂/T₂**"
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "Look at Figure 11.1. The gas goes from state 1 to state 2 through state 1 prime.",
     "Quan sát Hình 11.1. Khí đi từ trạng thái 1 tới trạng thái 2 qua trạng thái 1 phẩy."
    ],
    [
     "From 1 to 1 prime, the temperature is constant. We use Boyle's law.",
     "Từ 1 sang 1 phẩy, nhiệt độ không đổi. Ta dùng định luật Boyle."
    ],
    [
     "From 1 prime to 2, the pressure is constant. We use Charles's law.",
     "Từ 1 phẩy sang 2, áp suất không đổi. Ta dùng định luật Charles."
    ],
    [
     "Then we remove V1 prime and get one equation.",
     "Sau đó khử V1 phẩy và được một phương trình."
    ]
   ],
   "hoiGV": [
    [
     "What are the state variables in state 1 prime?",
     "Các thông số của trạng thái 1 phẩy là gì?",
     "p₂, V₁', T₁."
    ],
    [
     "Which quantity do we remove at the end?",
     "Cuối cùng ta khử đại lượng nào?",
     "V₁' (thể tích ở trạng thái trung gian)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. Write the two equations in your notebook.",
     "Làm việc theo cặp. Viết hai phương trình vào vở."
    ],
    [
     "Show me your result.",
     "Cho thầy/cô xem kết quả."
    ]
   ],
   "tu": [
    [
     "intermediate state",
     "/ˌɪntəˈmiːdiət steɪt/",
     "trạng thái trung gian"
    ],
    [
     "substitute",
     "/ˈsʌbstɪtjuːt/",
     "thay vào"
    ],
    [
     "eliminate",
     "/ɪˈlɪmɪneɪt/",
     "khử"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, slide “Hoạt động (SGK – tr44)” và lời giải “(1) → (1') đẳng nhiệt: p₁V₁ = p₂V₁'; (1') → (2) đẳng áp”; PPTVL 12 ghi rõ trạng thái trung gian (1') (p₂, V₁', T₁). Hình 11.1 SGK vẽ lại thành sơ đồ xi lanh. Cho học sinh tự biến đổi trên vở 3 phút rồi mới chiếu dòng 3."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra phương trình trạng thái của khí lí tưởng",
    "en": "Period 1 · Activity 2.1. Deriving the ideal gas equation"
   },
   "tieu": {
    "vi": "Phương trình trạng thái của khí lí tưởng",
    "en": "The equation of state of an ideal gas"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Với một khối lượng khí lí tưởng xác định: **p₁V₁/T₁ = p₂V₂/T₂** hay **pV/T = hằng số** (11.1)",
       "en": "For a fixed mass of an ideal gas: **p₁V₁/T₁ = p₂V₂/T₂** or **pV/T = constant** (11.1)"
      },
      {
       "vi": "Độ lớn của hằng số phụ thuộc vào lượng khí ta xét.",
       "en": "The value of the constant depends on the amount of gas."
      },
      {
       "vi": "T là nhiệt độ tuyệt đối: T (K) = t (°C) + 273.",
       "en": "T is the absolute temperature: T (K) = t (°C) + 273."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một lượng khí xác định có áp suất tăng gấp đôi và nhiệt độ tuyệt đối tăng gấp đôi. Thể tích của khí",
       "en": "A fixed mass of gas has its pressure doubled and its absolute temperature doubled. Its volume"
      },
      "chon": [
       {
        "vi": "không đổi.",
        "en": "does not change."
       },
       {
        "vi": "tăng gấp đôi.",
        "en": "is doubled."
       },
       {
        "vi": "giảm một nửa.",
        "en": "is halved."
       },
       {
        "vi": "tăng gấp bốn.",
        "en": "is four times bigger."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "V₂ = V₁·(p₁/p₂)·(T₂/T₁) = V₁·(1/2)·2 = V₁.",
       "en": "V₂ = V₁·(p₁/p₂)·(T₂/T₁) = V₁·(1/2)·2 = V₁."
      }
     }
    }
   ],
   "giang": [
    [
     "This is the equation of state of an ideal gas: p V over T is constant.",
     "Đây là phương trình trạng thái của khí lí tưởng: pV chia T không đổi."
    ],
    [
     "It is true for a fixed mass of gas. The constant depends on the amount of gas.",
     "Nó đúng cho một khối lượng khí xác định. Hằng số phụ thuộc lượng khí."
    ],
    [
     "Remember: T must be in kelvin.",
     "Nhớ: T phải tính bằng kelvin."
    ]
   ],
   "hoiGV": [
    [
     "Can we use degrees Celsius in this equation?",
     "Có dùng độ C trong phương trình này được không?",
     "No, T must be absolute temperature in K (không, phải dùng nhiệt độ tuyệt đối)."
    ]
   ],
   "tu": [
    [
     "absolute temperature",
     "/ˈæbsəluːt ˈtemprətʃə(r)/",
     "nhiệt độ tuyệt đối"
    ],
    [
     "constant",
     "/ˈkɒnstənt/",
     "hằng số"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Kết luận” (phương trình (11.1), “Độ lớn của hằng số trên phụ thuộc vào lượng khí ta xét”). Lỗi hay gặp: thay t (°C) vào T."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra phương trình trạng thái của khí lí tưởng",
    "en": "Period 1 · Activity 2.1. Deriving the ideal gas equation"
   },
   "tieu": {
    "vi": "Câu hỏi (SGK tr.45) – Thảo luận cặp đôi",
    "en": "Questions (p. 45) – Pair discussion"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Lập phương trình trạng thái bằng cách chuyển trạng thái khác Hình 11.1.",
      "en": "**Question 1.** Derive the equation of state with a different path from Figure 11.1."
     }
    },
    {
     "ds": [
      {
       "vi": "(1) → (1') đẳng áp: trạng thái (1') là (p₁, V₁', T₂) ⇒ V₁/T₁ = V₁'/T₂ ⇒ V₁' = V₁T₂/T₁.",
       "en": "(1) → (1') isobaric: state (1') is (p₁, V₁', T₂) ⇒ V₁/T₁ = V₁'/T₂ ⇒ V₁' = V₁T₂/T₁."
      },
      {
       "vi": "(1') → (2) đẳng nhiệt: p₁V₁' = p₂V₂ ⇒ p₁V₁T₂/T₁ = p₂V₂ ⇒ **p₁V₁/T₁ = p₂V₂/T₂**.",
       "en": "(1') → (2) isothermal: p₁V₁' = p₂V₂ ⇒ p₁V₁T₂/T₁ = p₂V₂ ⇒ **p₁V₁/T₁ = p₂V₂/T₂**."
      },
      {
       "vi": "Kết quả như cũ: chuyển trạng thái không phụ thuộc cách chuyển, chỉ phụ thuộc trạng thái đầu và trạng thái cuối.",
       "en": "Same result: the change depends only on the initial and final states, not on the path."
      }
     ]
    },
    {
     "p": {
      "vi": "**Câu 2.** Vì sao gọi (11.1) là phương trình trạng thái của **khí lí tưởng**? – Vì nó được xây dựng từ các định luật Boyle và Charles, là các định luật chỉ đúng với khí lí tưởng. Với khí thực, (11.1) chỉ gần đúng (đúng tốt ở áp suất thấp, nhiệt độ không quá thấp).",
      "en": "**Question 2.** Why is (11.1) called the equation of state of an **ideal gas**? – Because it comes from Boyle's and Charles's laws, which are exact only for an ideal gas. For real gases, (11.1) is only approximate (good at low pressure and not too low temperature)."
     }
    }
   ],
   "giang": [
    [
     "Now try another path: first constant pressure, then constant temperature.",
     "Giờ thử cách khác: đẳng áp trước, đẳng nhiệt sau."
    ],
    [
     "You get the same equation. The path does not matter.",
     "Em được cùng một phương trình. Cách chuyển không quan trọng."
    ],
    [
     "Real gases follow this equation only approximately.",
     "Khí thực chỉ tuân theo phương trình này một cách gần đúng."
    ]
   ],
   "hoiGV": [
    [
     "What are the variables of state 1 prime in the new path?",
     "Trạng thái 1 phẩy theo cách mới có các thông số nào?",
     "p₁, V₁', T₂."
    ],
    [
     "When does a real gas behave like an ideal gas?",
     "Khi nào khí thực gần giống khí lí tưởng?",
     "At low pressure and not too low temperature (áp suất thấp, nhiệt độ không quá thấp)."
    ]
   ],
   "lenh": [
    [
     "Talk with your partner for two minutes.",
     "Trao đổi với bạn hai phút."
    ],
    [
     "Pair three, please present your answer.",
     "Cặp số ba trình bày câu trả lời."
    ]
   ],
   "tu": [
    [
     "path",
     "/pɑːθ/",
     "cách chuyển, đường đi"
    ],
    [
     "real gas",
     "/rɪəl ɡæs/",
     "khí thực"
    ],
    [
     "approximate",
     "/əˈprɒksɪmət/",
     "gần đúng"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Câu hỏi (SGK – tr45)” và lời giải của PPTVL 12 (trạng thái 1': p₁, V₁', T₂). Phần khí thực lấy từ lời giải câu 2 của PPTVL 12, đã rút gọn."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra phương trình trạng thái của khí lí tưởng",
    "en": "Period 1 · Activity 2.1. Deriving the ideal gas equation"
   },
   "tieu": {
    "vi": "Hoạt động (SGK tr.45): đồ thị p–V và quá trình đẳng tích",
    "en": "Activity (p. 45): p–V graph and the isochoric process"
   },
   "khoi": [
    {
     "hinh": "vl12-bai11/do-thi-pV.svg",
     "alt": "Đồ thị p–V: hai đường đẳng nhiệt T1, T2; quá trình (1) → (1') theo đường T1, (1') → (2) là đoạn nằm ngang",
     "w": 800,
     "h": 400,
     "chu": {
      "vi": "Câu 1: (1) → (1') đi trên đường đẳng nhiệt T₁ (hypebol); (1') → (2) là đoạn thẳng nằm ngang (p₂ không đổi) tới đường đẳng nhiệt T₂ > T₁.",
      "en": "Question 1: (1) → (1') follows the T₁ isotherm (a hyperbola); (1') → (2) is a horizontal line (p₂ constant) to the T₂ isotherm, T₂ > T₁."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Đẳng tích: V₁ = V₂ ⇒ **p₁/T₁ = p₂/T₂** hay **p/T = hằng số**: áp suất của một lượng khí xác định có thể tích không đổi tỉ lệ thuận với nhiệt độ tuyệt đối.",
      "en": "**Question 2.** Isochoric: V₁ = V₂ ⇒ **p₁/T₁ = p₂/T₂** or **p/T = constant**: at constant volume, the pressure of a fixed mass of gas is proportional to its absolute temperature."
     }
    }
   ],
   "giang": [
    [
     "On the p–V graph, an isothermal process is a curve called a hyperbola.",
     "Trên đồ thị p–V, quá trình đẳng nhiệt là một đường cong gọi là hypebol."
    ],
    [
     "An isobaric process is a horizontal line.",
     "Quá trình đẳng áp là một đoạn thẳng nằm ngang."
    ],
    [
     "If the volume is constant, p over T is constant. This is the isochoric process.",
     "Nếu thể tích không đổi, p chia T không đổi. Đó là quá trình đẳng tích."
    ]
   ],
   "hoiGV": [
    [
     "Which isotherm is at the higher temperature?",
     "Đường đẳng nhiệt nào ứng với nhiệt độ cao hơn?",
     "The one further from the axes, T₂ (đường xa gốc toạ độ hơn)."
    ],
    [
     "What does an isochoric process look like on a p–V graph?",
     "Quá trình đẳng tích trên đồ thị p–V có dạng gì?",
     "A vertical line (đoạn thẳng song song trục p)."
    ]
   ],
   "tu": [
    [
     "isochoric",
     "/ˌaɪsəˈkɒrɪk/",
     "đẳng tích"
    ],
    [
     "isotherm",
     "/ˈaɪsəθɜːm/",
     "đường đẳng nhiệt"
    ],
    [
     "hyperbola",
     "/haɪˈpɜːbələ/",
     "hypebol"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, slide “Hoạt động (SGK – tr45)” (đồ thị trong hệ toạ độ p–V; hệ thức đẳng tích). Đồ thị vẽ lại, chỉ minh hoạ định tính. Liên hệ: săm xe để ngoài nắng dễ nổ (thể tích gần như không đổi, T tăng ⇒ p tăng)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra phương trình trạng thái của khí lí tưởng",
    "en": "Period 1 · Activity 2.1. Deriving the ideal gas equation"
   },
   "tieu": {
    "vi": "Kiểm chứng phương trình trạng thái: mô phỏng và video thật",
    "en": "Check the equation of state: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Tính chất chất khí – màn hình Ideal (PhET Gas Properties)",
          "en": "Gas Properties – Ideal screen (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Gas Properties”",
         "ds": [
          {
           "vi": "Chọn màn hình Ideal; bơm khoảng 100 phân tử; Hold Constant chọn Nothing; bật công cụ Width. Ghi trạng thái 1: p (kPa), bề rộng w (tỉ lệ với V), T (K).",
           "en": "Choose the Ideal screen. Pump in about 100 particles. Set Hold Constant to Nothing. Turn on the Width tool. Record state 1: p (kPa), width w (proportional to V), T (K)."
          },
          {
           "vi": "Kéo thành hộp để giảm thể tích, rồi đun nóng (Heat). Ghi trạng thái 2: cả p, V, T đều thay đổi.",
           "en": "Drag the wall to make the volume smaller, then heat the gas. Record state 2: p, V and T all change."
          },
          {
           "vi": "Tính p·w/T ở hai trạng thái: hai số gần bằng nhau → p₁V₁/T₁ = p₂V₂/T₂.",
           "en": "Work out p·w/T for both states. The two values are almost equal, so p₁V₁/T₁ = p₂V₂/T₂."
          },
          {
           "vi": "Thử thêm: Hold Constant → Volume, đun nóng: p/T không đổi (quá trình đẳng tích).",
           "en": "Extra: Hold Constant → Volume and heat the gas: p/T stays constant (isochoric process)."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Áp suất – nhiệt độ của khí ở thể tích không đổi (video thật)",
          "en": "Pressure and temperature of a gas at constant volume (real video)"
         },
         "yt": "2L_ncrFyBy4",
         "nguon": "YouTube – kênh A Level Physics HQ, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Experiment to Investigate the Gas Pressure Law”, kênh A Level Physics HQ",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: bình khí kín (V không đổi) được đun nóng trong nước, áp kế chỉ thế nào?",
           "en": "Ask before watching: a closed flask of gas (constant V) is heated in water. What does the pressure gauge show?"
          },
          {
           "vi": "Quan sát: nhiệt độ tăng → áp suất tăng đều; đồ thị p theo T (K) là đường thẳng hướng về gốc → p/T = hằng số (Hoạt động 2 tr.45).",
           "en": "Watch: as the temperature rises, the pressure rises steadily. The graph of p against T (K) is a straight line towards the origin, so p/T = constant (Activity 2, p.45)."
          }
         ]
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Now let's test the equation of state with a simulation.",
     "Bây giờ ta kiểm tra phương trình trạng thái bằng một mô phỏng."
    ],
    [
     "This time nothing is held constant. Pressure, volume and temperature all change.",
     "Lần này không giữ thông số nào. Áp suất, thể tích và nhiệt độ đều thay đổi."
    ],
    [
     "Work out p times V over T for both states. Are the two numbers the same?",
     "Tính p nhân V chia T ở hai trạng thái. Hai số có bằng nhau không?"
    ],
    [
     "In the video, the volume is constant. Watch the pressure gauge as the water gets hotter.",
     "Trong video, thể tích không đổi. Quan sát áp kế khi nước nóng dần."
    ]
   ],
   "hoiGV": [
    [
     "What stays the same in both states?",
     "Đại lượng nào không đổi ở hai trạng thái?",
     "The amount of gas, so pV/T is the same (lượng khí không đổi nên pV/T như nhau)."
    ],
    [
     "At constant volume, the absolute temperature doubles. What happens to the pressure?",
     "Thể tích không đổi, nhiệt độ tuyệt đối tăng gấp đôi. Áp suất thế nào?",
     "It doubles, because p/T is constant (tăng gấp đôi vì p/T không đổi)."
    ],
    [
     "Why can we use the width instead of the volume?",
     "Vì sao dùng bề rộng thay cho thể tích được?",
     "The height and depth of the box do not change, so V is proportional to the width (chiều cao, chiều sâu không đổi nên V tỉ lệ với bề rộng)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Record p, the width and T for each state.",
     "Ghi p, bề rộng và T cho mỗi trạng thái."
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
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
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
   "meo": "Slide thêm theo yêu cầu dùng thí nghiệm mô phỏng miễn phí và video thật; phục vụ NLd (kiểm thử, điều chỉnh p, V, T để kết quả khớp phương trình). Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video). Mô phỏng có dao động số liệu nên p·w/T chỉ gần bằng nhau; nên đợi số chỉ áp kế ổn định rồi mới đọc. Thầy thử trước thao tác kéo thành hộp và Hold Constant. Video (mới kiểm tra tiêu đề, kênh qua oEmbed) minh hoạ Hoạt động 2 tr.45 – quá trình đẳng tích; thầy xem trước để chọn đoạn chiếu. Không có mạng: bỏ slide này, dùng đồ thị slide 10.",
   "them": true
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra phương trình trạng thái của khí lí tưởng",
    "en": "Period 1 · Activity 2.1. Deriving the ideal gas equation"
   },
   "tieu": {
    "vi": "Bài tập ví dụ (SGK): cái bơm",
    "en": "Worked example (textbook): a pump"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một cái bơm chứa 100 cm³ không khí ở 27 °C và áp suất 10⁵ Pa. Tính áp suất của không khí trong bơm khi nó bị nén xuống còn 20 cm³ và nhiệt độ tăng lên tới 39 °C.",
      "en": "A pump holds 100 cm³ of air at 27 °C and 10⁵ Pa. Find the air pressure when it is compressed to 20 cm³ and its temperature rises to 39 °C."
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
         "vi": "Trạng thái 1",
         "en": "State 1"
        },
        {
         "vi": "10⁵ Pa",
         "en": "10⁵ Pa"
        },
        {
         "vi": "100 cm³",
         "en": "100 cm³"
        },
        {
         "vi": "27 + 273 = 300 K",
         "en": "27 + 273 = 300 K"
        }
       ],
       [
        {
         "vi": "Trạng thái 2",
         "en": "State 2"
        },
        {
         "vi": "p₂ = ?",
         "en": "p₂ = ?"
        },
        {
         "vi": "20 cm³",
         "en": "20 cm³"
        },
        {
         "vi": "39 + 273 = 312 K",
         "en": "39 + 273 = 312 K"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Giải:** p₂ = p₁·(V₁/V₂)·(T₂/T₁) = 10⁵ · (100/20) · (312/300) = **5,2·10⁵ Pa**.",
      "en": "**Solution:** p₂ = p₁·(V₁/V₂)·(T₂/T₁) = 10⁵ · (100/20) · (312/300) = **5.2 × 10⁵ Pa**."
     }
    },
    {
     "p": {
      "vi": "Lưu ý: V₁, V₂ cùng đơn vị (cm³) là được, không cần đổi ra m³; T bắt buộc đổi ra K.",
      "en": "Note: V₁ and V₂ only need the same unit (cm³), no need for m³; T must be in K."
     }
    }
   ],
   "giang": [
    [
     "First, write the two states in a table.",
     "Trước hết, ghi hai trạng thái vào bảng."
    ],
    [
     "Change degrees Celsius to kelvin: add two hundred and seventy-three.",
     "Đổi độ C sang kelvin: cộng thêm 273."
    ],
    [
     "Then use p one V one over T one equals p two V two over T two.",
     "Rồi dùng p1V1/T1 = p2V2/T2."
    ]
   ],
   "hoiGV": [
    [
     "Why does the pressure rise more than five times?",
     "Vì sao áp suất tăng hơn 5 lần?",
     "Volume is 5 times smaller and temperature also rises (thể tích giảm 5 lần và nhiệt độ còn tăng)."
    ],
    [
     "Do we need to change cm³ to m³?",
     "Có cần đổi cm³ ra m³ không?",
     "No, the same unit on both sides is enough (không, chỉ cần cùng đơn vị hai vế)."
    ]
   ],
   "lenh": [
    [
     "Solve it in your notebook. You have three minutes.",
     "Giải vào vở. Các em có ba phút."
    ],
    [
     "Swap notebooks and check your partner's answer.",
     "Đổi vở và kiểm tra bài của bạn."
    ]
   ],
   "tu": [
    [
     "pump",
     "/pʌmp/",
     "cái bơm"
    ],
    [
     "compress",
     "/kəmˈpres/",
     "nén"
    ],
    [
     "initial state",
     "/ɪˈnɪʃl steɪt/",
     "trạng thái đầu"
    ],
    [
     "final state",
     "/ˈfaɪnl steɪt/",
     "trạng thái cuối"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Bài tập ví dụ (SGK – tr45)”. Đã tính lại: 10⁵·5·1,04 = 5,2·10⁵ Pa. Hết tiết 1: giao về nhà đọc trước mục II (phiếu học tập)."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu phương trình Clapeyron",
    "en": "Period 1 · Activity 2.2. The Clapeyron equation"
   },
   "tieu": {
    "vi": "II. Phương trình Clapeyron (phiếu học tập)",
    "en": "II. The Clapeyron equation (worksheet)"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Xét n mol khí lí tưởng ở điều kiện tiêu chuẩn: p₀ = 1,013·10⁵ Pa; T₀ = 273 K; V₀ = n · 22,4 lít = n · 22,4·10⁻³ m³.",
       "en": "Take n moles of an ideal gas at standard conditions: p₀ = 1.013 × 10⁵ Pa; T₀ = 273 K; V₀ = n × 22.4 litres = n × 22.4 × 10⁻³ m³."
      },
      {
       "vi": "Chuyển sang trạng thái (p, V, T): pV/T = p₀V₀/T₀ = n · (1,013·10⁵ · 22,4·10⁻³)/273 ≈ n · 8,31 (J/K).",
       "en": "Change to the state (p, V, T): pV/T = p₀V₀/T₀ = n × (1.013 × 10⁵ × 22.4 × 10⁻³)/273 ≈ n × 8.31 (J/K)."
      }
     ],
     "so": true
    },
    {
     "ghiNho": [
      {
       "vi": "**pV = nRT** (phương trình Clapeyron), với R = 8,31 J/(mol·K) là hằng số khí lí tưởng; n = m/M là số mol khí.",
       "en": "**pV = nRT** (the Clapeyron equation), where R = 8.31 J/(mol·K) is the ideal gas constant; n = m/M is the number of moles."
      },
      {
       "vi": "Đơn vị: p (Pa), V (m³), T (K). Nếu dùng p (atm), V (lít) thì R = 0,082 L·atm/(mol·K).",
       "en": "Units: p (Pa), V (m³), T (K). With p in atm and V in litres, R = 0.082 L·atm/(mol·K)."
      }
     ]
    }
   ],
   "giang": [
    [
     "At standard conditions, one mole of any gas takes about twenty-two point four litres.",
     "Ở điều kiện tiêu chuẩn, một mol khí bất kì chiếm khoảng 22,4 lít."
    ],
    [
     "Put these numbers into p V over T. We get n times eight point three one.",
     "Thay các số này vào pV/T. Ta được n nhân 8,31."
    ],
    [
     "So p V equals n R T. This is the Clapeyron equation.",
     "Vậy pV = nRT. Đó là phương trình Clapeyron."
    ]
   ],
   "hoiGV": [
    [
     "What are the standard conditions?",
     "Điều kiện tiêu chuẩn là gì?",
     "0 °C (273 K) and 1 atm = 1.013 × 10⁵ Pa."
    ],
    [
     "How do we find the number of moles from the mass?",
     "Tính số mol từ khối lượng thế nào?",
     "n = m/M (khối lượng chia khối lượng mol)."
    ]
   ],
   "lenh": [
    [
     "Fill in the worksheet in pairs.",
     "Điền phiếu học tập theo cặp."
    ],
    [
     "Check the units carefully.",
     "Kiểm tra đơn vị cẩn thận."
    ]
   ],
   "tu": [
    [
     "standard conditions",
     "/ˈstændəd kənˈdɪʃnz/",
     "điều kiện tiêu chuẩn"
    ],
    [
     "mole",
     "/məʊl/",
     "mol"
    ],
    [
     "molar mass",
     "/ˈməʊlə mæs/",
     "khối lượng mol"
    ],
    [
     "gas constant",
     "/ɡæs ˈkɒnstənt/",
     "hằng số khí"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết) · Kĩ thuật: đặt câu hỏi. — Theo PowerPoint KGV, “PHIẾU HỌC TẬP” lập phương trình Clapeyron từ điều kiện tiêu chuẩn; PPTVL 12 thêm R = 0,082 L·atm/(mol·K) và đơn vị. Đã tính lại 1,013·10⁵·22,4·10⁻³/273 = 8,312 ≈ 8,31. PowerPoint KGV ghi lỗi “J/mil.K” → J/(mol·K)."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Tìm hiểu phương trình Clapeyron",
    "en": "Period 1 · Activity 2.2. The Clapeyron equation"
   },
   "tieu": {
    "vi": "Ví dụ: số mol khí trong bình",
    "en": "Example: moles of gas in a container"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một bình kín dung tích 10 lít chứa khí ở 27 °C, áp suất 2,49·10⁵ Pa. Tính số mol khí trong bình.",
      "en": "A closed 10-litre container holds gas at 27 °C and 2.49 × 10⁵ Pa. Find the number of moles of gas."
     }
    },
    {
     "p": {
      "vi": "**Giải:** V = 10·10⁻³ m³; T = 300 K. n = pV/(RT) = (2,49·10⁵ · 10⁻²)/(8,31 · 300) ≈ **1,0 mol**.",
      "en": "**Solution:** V = 10 × 10⁻³ m³; T = 300 K. n = pV/(RT) = (2.49 × 10⁵ × 10⁻²)/(8.31 × 300) ≈ **1.0 mol**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai bình A và B cùng chứa khí helium ở cùng nhiệt độ. Áp suất ở bình A gấp đôi bình B; dung tích bình B gấp đôi bình A. Khi đó",
       "en": "Containers A and B both hold helium at the same temperature. The pressure in A is twice that in B; the volume of B is twice that of A. Then"
      },
      "chon": [
       {
        "vi": "số nguyên tử ở bình A nhiều hơn.",
        "en": "A has more atoms."
       },
       {
        "vi": "số nguyên tử ở bình B nhiều hơn.",
        "en": "B has more atoms."
       },
       {
        "vi": "số nguyên tử ở hai bình như nhau.",
        "en": "both have the same number of atoms."
       },
       {
        "vi": "mật độ nguyên tử ở hai bình như nhau.",
        "en": "both have the same number of atoms per unit volume."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "n = pV/(RT): p_A·V_A = 2p_B · V_B/2 = p_B·V_B, cùng T ⇒ cùng số mol, cùng số nguyên tử (mật độ ở A gấp đôi).",
       "en": "n = pV/(RT): p_A·V_A = 2p_B × V_B/2 = p_B·V_B, same T ⇒ same moles, same number of atoms (A is twice as dense)."
      }
     }
    }
   ],
   "giang": [
    [
     "Use p V equals n R T with SI units: pascal, cubic metre, kelvin.",
     "Dùng pV = nRT với đơn vị SI: pascal, mét khối, kelvin."
    ],
    [
     "Ten litres is ten times ten to the minus three cubic metres.",
     "Mười lít bằng 10 nhân 10 mũ trừ 3 mét khối."
    ]
   ],
   "hoiGV": [
    [
     "What is wrong if you put V = 10 into the formula with R = 8.31?",
     "Sai ở đâu nếu thay V = 10 vào công thức với R = 8,31?",
     "V must be in m³, not litres (V phải đổi ra m³)."
    ]
   ],
   "tu": [
    [
     "container",
     "/kənˈteɪnə(r)/",
     "bình chứa"
    ],
    [
     "helium",
     "/ˈhiːliəm/",
     "khí helium"
    ]
   ],
   "meo": "Ví dụ số mol lấy từ câu hỏi tự kiểm tra của trang bài học (tính lại n = 0,999 ≈ 1,0 mol). Câu trắc nghiệm theo PowerPoint PPTVL 12, câu 9 (bình heli A, B)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Hoạt động: mô hình số “máy giải bài tập khí”",
    "en": "Activity: a digital “gas problem solver”"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Mở bảng tính (Excel/Google Sheets). Hàng 1 ghi tiêu đề: A p₁, B V₁, C T₁ (K), D p₂, E V₂, F T₂ (K).",
       "en": "Open a spreadsheet (Excel/Google Sheets). Row 1 headings: A p₁, B V₁, C T₁ (K), D p₂, E V₂, F T₂ (K)."
      },
      {
       "vi": "Ô D2 tính p₂ từ phương trình trạng thái: `=A2*B2*F2/(C2*E2)`.",
       "en": "Cell D2 finds p₂ from the equation of state: `=A2*B2*F2/(C2*E2)`."
      },
      {
       "vi": "**Kiểm thử 1 (Boyle):** cho F2 = C2 ⇒ kết quả phải đúng p₁V₁ = p₂V₂. **Kiểm thử 2 (Charles):** chọn V₂ để p₂ = p₁ ⇒ phải có V/T không đổi.",
       "en": "**Test 1 (Boyle):** set F2 = C2 ⇒ the result must give p₁V₁ = p₂V₂. **Test 2 (Charles):** choose V₂ so that p₂ = p₁ ⇒ V/T must stay constant."
      },
      {
       "vi": "**Kiểm thử 3:** nhập bài tập ví dụ (10⁵; 100; 300; ?; 20; 312) ⇒ phải được 520 000 Pa.",
       "en": "**Test 3:** enter the worked example (10⁵; 100; 300; ?; 20; 312) ⇒ you must get 520 000 Pa."
      },
      {
       "vi": "Thêm cột G n = pV/(RT) (V tính bằng m³) để kiểm tra lượng khí không đổi giữa hai trạng thái. Chia sẻ tệp vào nhóm lớp kèm một bài tự ra.",
       "en": "Add column G: n = pV/(RT) (V in m³) to check that the amount of gas stays the same. Share the file in the class group with one problem you made."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Không có máy tính: làm bảng trên giấy, dùng máy tính cầm tay cho từng hàng.",
      "en": "No computers: make the table on paper and use a calculator for each row."
     }
    }
   ],
   "giang": [
    [
     "Let's build a small model in a spreadsheet.",
     "Hãy xây dựng một mô hình nhỏ trong bảng tính."
    ],
    [
     "One formula joins Boyle's law and Charles's law.",
     "Một công thức gộp cả định luật Boyle và định luật Charles."
    ],
    [
     "Test your model with cases you already know.",
     "Kiểm thử mô hình bằng những trường hợp em đã biết."
    ]
   ],
   "hoiGV": [
    [
     "If T₂ = T₁, which law does the model become?",
     "Nếu T₂ = T₁, mô hình trở thành định luật nào?",
     "Boyle's law (định luật Boyle)."
    ],
    [
     "Why do we test the model with a known answer?",
     "Vì sao kiểm thử mô hình bằng bài đã biết đáp số?",
     "To find mistakes in the formula (để phát hiện lỗi công thức)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. One student types, the others check.",
     "Làm nhóm bốn bạn. Một bạn nhập, các bạn khác kiểm tra."
    ]
   ],
   "tu": [
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "test case",
     "/test keɪs/",
     "trường hợp kiểm thử"
    ],
    [
     "share",
     "/ʃeə(r)/",
     "chia sẻ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Hoạt động đáp ứng năng lực số 3.2.NC1a (tích hợp dữ liệu Boyle, Charles vào mô hình số), 5.2.NC1b (phần mềm làm giải pháp công nghệ), 2.2.NC1a (chia sẻ qua nhóm lớp) theo Phụ lục I/III. Không có trong PowerPoint. Có thể giao làm ở nhà nếu phòng học không có máy tính."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Báo cáo ứng dụng, giải bài toán bóng thám không",
    "en": "Period 1 · Activity 2.3. Reporting applications: the weather balloon problem"
   },
   "tieu": {
    "vi": "AI: tích hợp mô hình và kiểm thử kết quả",
    "en": "AI: joining models and testing results"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Đầu vào (input)",
        "en": "Input"
       },
       {
        "vi": "Mô hình (model)",
        "en": "Model"
       },
       {
        "vi": "Đầu ra (output)",
        "en": "Output"
       }
      ],
      "hang": [
       [
        {
         "vi": "p, V, T, n của khí",
         "en": "p, V, T, n of the gas"
        },
        {
         "vi": "pV = nRT (gộp Boyle + Charles + đẳng tích)",
         "en": "pV = nRT (Boyle + Charles + isochoric together)"
        },
        {
         "vi": "thông số còn thiếu",
         "en": "the missing variable"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Hỏi một chatbot AI: “Bình 10 L chứa khí ở 27 °C, 2,49·10⁵ Pa. Có bao nhiêu mol?” So sánh với kết quả bảng tính (≈ 1,0 mol).",
       "en": "Ask an AI chatbot: “A 10 L container holds gas at 27 °C and 2.49 × 10⁵ Pa. How many moles?” Compare with your spreadsheet (≈ 1.0 mol)."
      },
      {
       "vi": "Kiểm tra AI: có đổi °C ra K không? Có đổi lít ra m³ không? Nếu AI sai, sửa câu lệnh (prompt) rồi hỏi lại.",
       "en": "Check the AI: did it change °C to K? Litres to m³? If it is wrong, improve the prompt and ask again."
      },
      {
       "vi": "**Khí hoá lỏng (bình gas):** trong bình có cả chất lỏng và hơi, áp suất phụ thuộc nhiệt độ chứ không theo pV = nRT. Nếu AI áp dụng máy móc pV = nRT cho bình gas là sai. Vì sao không được để bình gas gần nguồn nhiệt?",
       "en": "**Liquefied gas (gas cylinder):** it holds liquid and vapour; its pressure depends on temperature and does not follow pV = nRT. An AI that uses pV = nRT here is wrong. Why must a gas cylinder be kept away from heat?"
      }
     ]
    }
   ],
   "giang": [
    [
     "An AI tool joins many inputs into one model, like p V equals n R T.",
     "Công cụ AI gộp nhiều đầu vào thành một mô hình, giống như pV = nRT."
    ],
    [
     "But we must test the answer with physics.",
     "Nhưng ta phải kiểm tra câu trả lời bằng vật lí."
    ],
    [
     "A model is only true when its conditions are true.",
     "Một mô hình chỉ đúng khi điều kiện của nó được thoả mãn."
    ]
   ],
   "hoiGV": [
    [
     "What mistake do AI tools often make in gas problems?",
     "Công cụ AI hay mắc lỗi gì trong bài tập chất khí?",
     "Using °C instead of K, or litres with R = 8.31 (dùng °C thay K, dùng lít với R = 8,31)."
    ],
    [
     "Why is it dangerous to heat a gas cylinder?",
     "Vì sao đốt nóng bình gas là nguy hiểm?",
     "Temperature rises, pressure rises a lot, the cylinder may explode (nhiệt độ tăng, áp suất tăng mạnh, bình có thể nổ)."
    ]
   ],
   "lenh": [
    [
     "Write down the AI answer and your own answer side by side.",
     "Ghi câu trả lời của AI và của em cạnh nhau."
    ]
   ],
   "tu": [
    [
     "prompt",
     "/prɒmpt/",
     "câu lệnh cho AI"
    ],
    [
     "liquefied gas",
     "/ˈlɪkwɪfaɪd ɡæs/",
     "khí hoá lỏng"
    ],
    [
     "condition",
     "/kənˈdɪʃn/",
     "điều kiện"
    ]
   ],
   "meo": "Đáp ứng mục tiêu AI và khung 3439 NLc (tích hợp mô hình riêng lẻ; đánh giá giải pháp quản lí khí hoá lỏng) và NLd (kiểm thử, điều chỉnh tham số để khớp phương trình Clapeyron – Mendeleev) theo Phụ lục I/III. Không bắt buộc có mạng: giáo viên có thể chiếu sẵn một câu trả lời AI (có lỗi đổi đơn vị) để học sinh tìm lỗi. Nhấn mạnh an toàn bình gas: phương trình khí lí tưởng không áp dụng cho phần chất lỏng trong bình."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Báo cáo ứng dụng, giải bài toán bóng thám không",
    "en": "Period 1 · Activity 2.3. Reporting applications: the weather balloon problem"
   },
   "tieu": {
    "vi": "Vận dụng 1 (SGK tr.47): Bóng thám không",
    "en": "Application 1 (p.47): A weather balloon"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bóng thám không được bơm khí nhẹ hơn không khí, bay lên các tầng khí quyển để đo nhiệt độ, độ ẩm, áp suất, tốc độ gió… Muốn chế tạo bóng có bán kính tăng tới 10 m khi bay ở tầng khí quyển có áp suất 0,3·10⁵ Pa, nhiệt độ 200 K. Bóng được bơm ở áp suất 1,02·10⁵ Pa, nhiệt độ 300 K. Bán kính bóng khi vừa bơm xong?",
      "en": "A weather balloon is filled with a gas lighter than air and rises through the atmosphere to measure temperature, humidity, pressure, wind speed… It must swell to a radius of 10 m where the pressure is 0.3 × 10⁵ Pa and the temperature is 200 K. It is filled at 1.02 × 10⁵ Pa and 300 K. Find its radius just after filling."
     }
    },
    {
     "p": {
      "vi": "**Giải:** V₁ = V₂ · (p₂/p₁) · (T₁/T₂). Vì V = (4/3)πr³ nên r₁³ = r₂³ · (0,3/1,02) · (300/200) ≈ 0,441 r₂³ ⇒ r₁ ≈ 0,761 r₂ ≈ **7,6 m**.",
      "en": "**Solution:** V₁ = V₂ × (p₂/p₁) × (T₁/T₂). Since V = (4/3)πr³, r₁³ = r₂³ × (0.3/1.02) × (300/200) ≈ 0.441 r₂³ ⇒ r₁ ≈ 0.761 r₂ ≈ **7.6 m**."
     }
    },
    {
     "hinh": "vl12-bai11/bong-tham-khong.svg",
     "w": 600,
     "h": 340,
     "alt": "Bóng thám không ở mặt đất (p₁ = 1,02·10⁵ Pa, T₁ = 300 K, bán kính r₁) và trên cao (p₂ = 0,3·10⁵ Pa, T₂ = 200 K, r₂ = 10 m), vẽ đúng tỉ lệ r₁ ≈ 7,6 m",
     "chu": {
      "vi": "Hai trạng thái của bóng thám không (vẽ đúng tỉ lệ).",
      "en": "The weather balloon in two states (drawn to scale)."
     }
    },
    {
     "p": {
      "vi": "Ứng dụng khác của phương trình trạng thái: thiết kế khí cầu, bình đựng khí, trang phục lặn, máy điều hoà, máy nén khí; nghiên cứu khí quyển để dự báo thời tiết.",
      "en": "Other uses of the equation of state: designing hot-air balloons, gas cylinders, diving suits, air conditioners and air compressors; studying the atmosphere to forecast the weather."
     }
    }
   ],
   "giang": [
    [
     "High in the sky, the pressure is much lower, so the balloon gets much bigger.",
     "Trên cao, áp suất thấp hơn nhiều nên bóng phồng to hơn nhiều."
    ],
    [
     "The volume of a sphere is four thirds pi r cubed.",
     "Thể tích hình cầu bằng bốn phần ba pi r mũ ba."
    ],
    [
     "So the ratio of the radii is the cube root of the ratio of the volumes.",
     "Vậy tỉ số bán kính bằng căn bậc ba của tỉ số thể tích."
    ]
   ],
   "hoiGV": [
    [
     "Why does the balloon get bigger as it rises?",
     "Vì sao bóng to dần khi bay lên?",
     "The outside pressure decreases (áp suất bên ngoài giảm)."
    ],
    [
     "Which two variables change in the opposite way here?",
     "Ở đây hai yếu tố nào tác dụng ngược nhau?",
     "Lower pressure makes it bigger, lower temperature makes it smaller (áp suất giảm làm bóng to ra, nhiệt độ giảm làm bóng nhỏ lại)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator for the cube root.",
     "Dùng máy tính để tính căn bậc ba."
    ]
   ],
   "tu": [
    [
     "weather balloon",
     "/ˈweðə bəˈluːn/",
     "bóng thám không"
    ],
    [
     "radius",
     "/ˈreɪdiəs/",
     "bán kính"
    ],
    [
     "atmosphere",
     "/ˈætməsfɪə(r)/",
     "khí quyển"
    ]
   ],
   "meo": "Theo PowerPoint KGV và PPTVL 12, phần Vận dụng 1. Hai bộ ghi khác nhau: KGV “1 m”, PPTVL 12 “10 m”; lời giải SGK trên loigiaihay.com (Hoạt động tr.47) ghi 10 m, đáp số ≈ 7,6 m → dùng 10 m. Tỉ số r₁/r₂ = ∛(0,4412) ≈ 0,761. Phần ứng dụng theo PPTVL 12, mục “Vận dụng”."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhanh",
    "en": "Practice: quick quiz"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Hệ thức nào sau đây **không** phù hợp với phương trình trạng thái của khí lí tưởng?",
       "en": "Which relation does **not** fit the equation of state of an ideal gas?"
      },
      "chon": [
       {
        "vi": "pV/T = hằng số.",
        "en": "pV/T = constant."
       },
       {
        "vi": "p₁V₁T₂ = p₂V₂T₁.",
        "en": "p₁V₁T₂ = p₂V₂T₁."
       },
       {
        "vi": "pV tỉ lệ thuận với T.",
        "en": "pV is proportional to T."
       },
       {
        "vi": "pT/V = hằng số.",
        "en": "pT/V = constant."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Phương trình trạng thái: pV/T = hằng số ⇔ p₁V₁T₂ = p₂V₂T₁ ⇔ pV ~ T. Hệ thức pT/V sai.",
       "en": "The equation is pV/T = constant ⇔ p₁V₁T₂ = p₂V₂T₁ ⇔ pV ~ T. The relation pT/V is wrong."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Xét 1 mol khí có áp suất p, thể tích V, nhiệt độ T. Phương trình liên hệ là",
       "en": "For 1 mole of gas at pressure p, volume V and temperature T, the relation is"
      },
      "chon": [
       {
        "vi": "pV = R.",
        "en": "pV = R."
       },
       {
        "vi": "pV = 1.",
        "en": "pV = 1."
       },
       {
        "vi": "pV = T.",
        "en": "pV = T."
       },
       {
        "vi": "pV = RT.",
        "en": "pV = RT."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "n = 1 mol ⇒ pV = RT.",
       "en": "n = 1 mol ⇒ pV = RT."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Quả bóng bàn bị bẹp (không thủng) thả vào nước nóng thì phồng lên như cũ. Các thông số của khí trong bóng bị thay đổi là",
       "en": "A dented (not punctured) table-tennis ball is put in hot water and pops back. Which variables of the air inside change?"
      },
      "chon": [
       {
        "vi": "nhiệt độ, thể tích.",
        "en": "temperature and volume."
       },
       {
        "vi": "thể tích, nhiệt độ và áp suất.",
        "en": "volume, temperature and pressure."
       },
       {
        "vi": "áp suất, thể tích.",
        "en": "pressure and volume."
       },
       {
        "vi": "áp suất, nhiệt độ.",
        "en": "pressure and temperature."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "Khí nóng lên (T tăng), áp suất tăng đẩy vỏ bóng phồng ra (V tăng): cả ba thông số thay đổi.",
       "en": "The air warms up (T rises), its pressure rises and pushes the ball out (V rises): all three variables change."
      }
     }
    }
   ],
   "giang": [
    [
     "Choose the correct answer. You have thirty seconds for each question.",
     "Chọn đáp án đúng. Mỗi câu có ba mươi giây."
    ]
   ],
   "hoiGV": [
    [
     "Is mass a state variable?",
     "Khối lượng có phải thông số trạng thái không?",
     "No. The state variables are p, V, T (không)."
    ]
   ],
   "lenh": [
    [
     "Show me A, B, C or D with your fingers.",
     "Giơ ngón tay chọn A, B, C hoặc D."
    ]
   ],
   "tu": [
    [
     "proportional to",
     "/prəˈpɔːʃənl tə/",
     "tỉ lệ thuận với"
    ],
    [
     "dented",
     "/ˈdentɪd/",
     "bị bẹp"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint KGV (câu 1, câu 2, câu 5 – khối lượng không phải thông số trạng thái, dùng làm câu hỏi miệng) và PPTVL 12 (câu 1, câu 3 – quả bóng bàn). Phương án câu 1 KGV bị mất công thức → dùng phương án của PPTVL 12."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: bài tập tính toán",
    "en": "Practice: calculation problems"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Bài 1.** Cái bơm chứa 100 cm³ không khí ở 27 °C, 10⁵ Pa. Nén khí để thể tích giảm đi 20 cm³ thì nhiệt độ tăng tới 37 °C. Áp suất khí lúc này?",
         "en": "**Problem 1.** A pump holds 100 cm³ of air at 27 °C and 10⁵ Pa. The volume is reduced by 20 cm³ and the temperature rises to 37 °C. Find the new pressure."
        }
       },
       {
        "p": {
         "vi": "V₂ = 80 cm³; T₂ = 310 K. p₂ = 10⁵ · (100/80) · (310/300) ≈ **1,3·10⁵ Pa** (1,29·10⁵ Pa).",
         "en": "V₂ = 80 cm³; T₂ = 310 K. p₂ = 10⁵ × (100/80) × (310/300) ≈ **1.3 × 10⁵ Pa** (1.29 × 10⁵ Pa)."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**Bài 2.** Bình kín thể tích không đổi chứa 1 kg khí ở 10⁷ Pa. Lấy bớt khí đến khi áp suất còn 2,5·10⁶ Pa, nhiệt độ không đổi. Khối lượng khí đã lấy ra?",
         "en": "**Problem 2.** A rigid closed tank holds 1 kg of gas at 10⁷ Pa. Some gas is let out until the pressure is 2.5 × 10⁶ Pa, at constant temperature. What mass was let out?"
        }
       },
       {
        "p": {
         "vi": "V, T không đổi ⇒ p ~ n ~ m: m₂ = 1 · (2,5·10⁶/10⁷) = 0,25 kg. Lấy ra **0,75 kg**.",
         "en": "V, T constant ⇒ p ~ n ~ m: m₂ = 1 × (2.5 × 10⁶/10⁷) = 0.25 kg. Let out **0.75 kg**."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Problem one: the volume is reduced BY twenty, so the new volume is eighty.",
     "Bài 1: thể tích giảm ĐI 20, nên thể tích mới là 80."
    ],
    [
     "Problem two: the amount of gas changes, so we use p V equals n R T.",
     "Bài 2: lượng khí thay đổi, nên ta dùng pV = nRT."
    ]
   ],
   "hoiGV": [
    [
     "In problem 2, can we use p₁V₁/T₁ = p₂V₂/T₂? Why?",
     "Ở bài 2 có dùng p₁V₁/T₁ = p₂V₂/T₂ được không? Vì sao?",
     "Not directly – the mass of gas changes (không trực tiếp, vì khối lượng khí thay đổi)."
    ]
   ],
   "lenh": [
    [
     "Group A does problem 1, group B does problem 2.",
     "Nhóm A làm bài 1, nhóm B làm bài 2."
    ]
   ],
   "tu": [
    [
     "rigid",
     "/ˈrɪdʒɪd/",
     "cứng, không biến dạng"
    ],
    [
     "let out",
     "/let aʊt/",
     "xả ra, cho thoát ra"
    ]
   ],
   "meo": "Theo PowerPoint KGV, câu trắc nghiệm 3 (đáp án A. 1,3·10⁵ Pa – đã tính lại 1,29·10⁵ Pa) và câu 4 (0,75 kg). Bài 2 cũng là Bài tập ví dụ 3 của Bài 13 – có thể giới thiệu trước."
  },
  {
   "phut": 4,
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
         "vi": "Hằng số khí lí tưởng R có giá trị bằng",
         "en": "The ideal gas constant R is"
        },
        "chon": [
         "8,31 J/(mol·K) / 8.31 J/(mol·K)",
         "0,083 J/(mol·K) / 0.083 J/(mol·K)",
         "1,38 J/(mol·K) / 1.38 J/(mol·K)",
         "22,4 J/(mol·K) / 22.4 J/(mol·K)"
        ],
        "dung": 0,
        "dap": {
         "vi": "R = 8,31 J/(mol·K) (= 0,082 L·atm/(mol·K)).",
         "en": "R = 8.31 J/(mol·K) (= 0.082 L·atm/(mol·K))."
        }
       },
       {
        "cau": {
         "vi": "Khi ấn từ từ pit-tông xuống để nén khí trong xi lanh (nhiệt độ không đổi) thì",
         "en": "When a piston is pushed down slowly to compress the gas in a cylinder (constant temperature),"
        },
        "chon": [
         "p tăng, V tăng / p rises, V rises",
         "p tăng, V giảm / p rises, V falls",
         "p tỉ lệ thuận với V / p is proportional to V",
         "nhiệt độ tăng mạnh / temperature rises a lot"
        ],
        "dung": 1,
        "dap": {
         "vi": "Áp suất tăng, thể tích giảm (định luật Boyle).",
         "en": "Pressure rises, volume falls (Boyle's law)."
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
         "vi": "Khối khí trong bình cầu được ngăn với khí quyển bằng một giọt thuỷ ngân trong ống nằm ngang. Khi làm nóng bình, quá trình biến đổi của khí là",
         "en": "Air in a flask is sealed from the atmosphere by a drop of mercury in a horizontal tube. When the flask is warmed, the process is"
        },
        "chon": [
         "đẳng áp / isobaric",
         "đẳng tích / isochoric",
         "đẳng nhiệt / isothermal",
         "bất kì / any"
        ],
        "dung": 0,
        "dap": {
         "vi": "Đẳng áp: giọt thuỷ ngân dịch chuyển để áp suất khí luôn bằng áp suất khí quyển.",
         "en": "Isobaric: the mercury drop moves so the gas pressure always equals atmospheric pressure."
        }
       },
       {
        "cau": {
         "vi": "Ở điều kiện tiêu chuẩn, 1 mol khí lí tưởng chiếm thể tích khoảng",
         "en": "At standard conditions, 1 mole of an ideal gas takes up about"
        },
        "chon": [
         "2,24 lít / 2.24 L",
         "22,4 lít / 22.4 L",
         "224 lít / 224 L",
         "24,0 lít / 24.0 L"
        ],
        "dung": 1,
        "dap": {
         "vi": "22,4 lít (0 °C, 1,013·10⁵ Pa).",
         "en": "22.4 litres (0 °C, 1.013 × 10⁵ Pa)."
        }
       },
       {
        "cau": {
         "vi": "Hằng số R bằng tích áp suất và thể tích",
         "en": "The gas constant R equals the product of pressure and volume"
        },
        "chon": [
         "của 1 mol khí ở 0 °C / of 1 mole at 0 °C",
         "của 1 mol khí ở nhiệt độ bất kì chia cho nhiệt độ tuyệt đối đó / of 1 mole at any temperature divided by that absolute temperature",
         "của 1 mol khí ở nhiệt độ bất kì / of 1 mole at any temperature",
         "chia cho số mol ở 0 °C / divided by the moles at 0 °C"
        ],
        "dung": 1,
        "dap": {
         "vi": "R = pV/T với n = 1 mol, ở nhiệt độ bất kì.",
         "en": "R = pV/T for n = 1 mole, at any temperature."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “pV = nRT”.",
         "en": "Read aloud in English: “pV = nRT”."
        },
        "dap": {
         "vi": "“p V equals n R T.”",
         "en": "“p V equals n R T.”"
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
     "Any box. Sample answers: 8.31 J/(mol·K); p rises, V falls; isobaric; 22.4 L; R = pV/T for 1 mol (đáp án mẫu: 8,31 J/(mol·K); p tăng, V giảm; đẳng áp; 22,4 lít; R = pV/T với 1 mol)."
    ],
    [
     "Can you explain your answer?",
     "Em giải thích được không?",
     "Example: the mercury drop moves until the gas pressure equals atmospheric pressure, so p stays constant (giọt thuỷ ngân dịch chuyển đến khi áp suất khí bằng áp suất khí quyển nên p không đổi)."
    ]
   ],
   "lenh": [
    [
     "You have ten seconds to discuss with your team.",
     "Các em có mười giây để bàn với đội."
    ]
   ],
   "tu": [
    [
     "piston",
     "/ˈpɪstən/",
     "pit-tông"
    ],
    [
     "mercury",
     "/ˈmɜːkjəri/",
     "thuỷ ngân"
    ],
    [
     "flask",
     "/flɑːsk/",
     "bình cầu"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, các câu trắc nghiệm 2, 4, 7, 8 (đã viết lại phương án câu 7: PowerPoint ghi “0,083 at.lít/mol.K; 0,081 atm.lít/mol.K; cả 3 đều đúng” – không đúng, giá trị chính xác là 0,082 L·atm/(mol·K)). Câu 4 thiếu hình: giáo viên vẽ nhanh bình cầu – ống nằm ngang – giọt thuỷ ngân lên bảng."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng 2: Túi khí ô tô",
    "en": "Application 2: A car airbag"
   },
   "khoi": [
    {
     "p": {
      "vi": "Túi khí chứa NaN₃. Khi xe va chạm mạnh, cảm biến kích thích NaN₃ phân huỷ tạo Na và khí N₂ làm phồng túi. Trong túi có 100 g NaN₃; thể tích túi khi phồng là 48 lít; nhiệt độ 30 °C.",
      "en": "An airbag holds NaN₃. In a crash, a sensor makes NaN₃ break down into Na and N₂ gas, which fills the bag. The bag holds 100 g of NaN₃; the inflated bag is 48 litres; the temperature is 30 °C."
     }
    },
    {
     "ds": [
      {
       "vi": "a) 2NaN₃ → 2Na + 3N₂: 130 g NaN₃ cho 84 g N₂.",
       "en": "a) 2NaN₃ → 2Na + 3N₂: 130 g of NaN₃ gives 84 g of N₂."
      },
      {
       "vi": "b) 100 g NaN₃ cho m = 100·84/130 ≈ 64,6 g N₂ ⇒ n = 64,6/28 ≈ 2,31 mol (với thể tích mol 24,0 L/mol: ≈ 55,4 L).",
       "en": "b) 100 g of NaN₃ gives m = 100 × 84/130 ≈ 64.6 g of N₂ ⇒ n = 64.6/28 ≈ 2.31 mol (with a molar volume of 24.0 L/mol: ≈ 55.4 L)."
      },
      {
       "vi": "c) p = nRT/V = 2,31 · 8,31 · 303/(48·10⁻³) ≈ **1,21·10⁵ Pa**.",
       "en": "c) p = nRT/V = 2.31 × 8.31 × 303/(48 × 10⁻³) ≈ **1.21 × 10⁵ Pa**."
      }
     ]
    }
   ],
   "giang": [
    [
     "This problem joins chemistry and physics.",
     "Bài này kết hợp hoá học và vật lí."
    ],
    [
     "First find the moles of nitrogen, then use p V equals n R T.",
     "Trước hết tìm số mol nitrogen, rồi dùng pV = nRT."
    ]
   ],
   "hoiGV": [
    [
     "Why must the airbag fill in a very short time?",
     "Vì sao túi khí phải phồng trong thời gian rất ngắn?",
     "To protect the driver before the head hits the wheel (để bảo vệ người lái trước khi va vào vô lăng)."
    ]
   ],
   "tu": [
    [
     "airbag",
     "/ˈeəbæɡ/",
     "túi khí"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "nitrogen",
     "/ˈnaɪtrədʒən/",
     "khí nitrogen"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV và PPTVL 12, Vận dụng 2 (cũng là phần Hoạt động SGK tr.47, liên môn Hoá học; để phần thêm vì thời lượng tiết 2). Đã tính lại: n = 2,308 mol; p = 1,21·10⁵ Pa (khớp KGV). Nếu thiếu thời gian giao về nhà."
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
        "ideal gas",
        "khí lí tưởng"
       ],
       [
        "equation of state",
        "phương trình trạng thái"
       ],
       [
        "state parameter",
        "thông số trạng thái"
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
        "molar gas constant",
        "hằng số khí lí tưởng"
       ],
       [
        "absolute temperature",
        "nhiệt độ tuyệt đối"
       ],
       [
        "standard conditions",
        "điều kiện tiêu chuẩn"
       ],
       [
        "molar mass",
        "khối lượng mol"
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
     "Which process has a constant volume?",
     "Quá trình nào có thể tích không đổi?",
     "Isochoric (đẳng tích)."
    ]
   ],
   "lenh": [
    [
     "Who wants to come to the board?",
     "Em nào xung phong lên bảng?"
    ],
    [
     "Read the word aloud, please.",
     "Em đọc to từ đó nhé."
    ]
   ],
   "tu": [
    [
     "match",
     "/mætʃ/",
     "ghép, nối"
    ]
   ],
   "meo": "Mỗi đội cử 1 bạn lên ghép, đội nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): trò chơi này là bước kiểm tra nhanh từ vựng cuối bài – 5 cặp lấy từ bảng từ vựng Lesson 12.11 (ideal gas, equation of state, state parameter, molar gas constant, molar mass); đổi “state variable”, “gas constant” thành cách gọi của tài liệu."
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
       "vi": "Phương trình trạng thái (khối lượng khí xác định): **p₁V₁/T₁ = p₂V₂/T₂** hay pV/T = hằng số. Chuyển trạng thái chỉ phụ thuộc trạng thái đầu và cuối.",
       "en": "Equation of state (fixed mass): **p₁V₁/T₁ = p₂V₂/T₂** or pV/T = constant. The change depends only on the initial and final states."
      },
      {
       "vi": "Trường hợp riêng: T không đổi → pV = hằng số (Boyle); p không đổi → V/T = hằng số (Charles); V không đổi → p/T = hằng số (đẳng tích).",
       "en": "Special cases: constant T → pV = constant (Boyle); constant p → V/T = constant (Charles); constant V → p/T = constant (isochoric)."
      },
      {
       "vi": "Phương trình Clapeyron: **pV = nRT**, R = 8,31 J/(mol·K), n = m/M. Dùng khi biết hoặc cần tìm lượng khí.",
       "en": "The Clapeyron equation: **pV = nRT**, R = 8.31 J/(mol·K), n = m/M. Use it when the amount of gas is known or needed."
      },
      {
       "vi": "Luôn dùng nhiệt độ tuyệt đối T (K); kiểm tra đơn vị trước khi tin kết quả (của em hoặc của AI).",
       "en": "Always use absolute temperature T (K); check the units before you trust a result (yours or an AI's)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. p V over T is constant for a fixed mass of gas.",
     "Cùng tổng kết. pV/T không đổi với một lượng khí xác định."
    ],
    [
     "For n moles, p V equals n R T.",
     "Với n mol khí, pV = nRT."
    ],
    [
     "Now can you answer our first question about the bicycle pump?",
     "Bây giờ em trả lời được câu hỏi đầu giờ về bơm xe đạp chưa?"
    ]
   ],
   "hoiGV": [
    [
     "When do we use pV = nRT instead of p₁V₁/T₁ = p₂V₂/T₂?",
     "Khi nào dùng pV = nRT thay cho p₁V₁/T₁ = p₂V₂/T₂?",
     "When the amount of gas changes or we need mass/moles (khi lượng khí thay đổi hoặc cần tìm khối lượng, số mol)."
    ],
    [
     "Is the air in a bicycle pump an example of the equation of state?",
     "Khí trong bơm xe đạp có tuân theo phương trình trạng thái không?",
     "Yes, while it is a fixed mass in the pump: p, V, T all change (có, khi là lượng khí xác định trong bơm)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ],
    [
     "special case",
     "/ˈspeʃl keɪs/",
     "trường hợp riêng"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Kết luận”; PPTVL 12, phần tổng hợp. Gọi lại câu trả lời khởi động (bơm xe đạp) để chốt."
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
       "vi": "Xem lại kiến thức Bài 11; làm bài tập trong Sách bài tập Vật lí 12 và đề luyện tập trên trang.",
       "en": "Review Lesson 11; do the exercises in the Physics 12 workbook and the practice test on the website."
      },
      {
       "vi": "Hoàn thành phần Vận dụng (bóng thám không, túi khí ô tô) nếu chưa xong ở lớp.",
       "en": "Finish the applications (weather balloon, car airbag) if you did not finish them in class."
      },
      {
       "vi": "**Sản phẩm số (3.2.NC1a, 2.2.NC1a):** hoàn thiện bảng tính “máy giải bài tập khí” (có 3 trường hợp kiểm thử), tự ra 1 bài tập và lời giải, chia sẻ vào nhóm lớp. Nếu dùng AI, ghi rõ AI giúp phần nào và em đã kiểm tra lại thế nào.",
       "en": "**Digital product (3.2.NC1a, 2.2.NC1a):** finish your “gas problem solver” spreadsheet (with 3 test cases), make one problem with its solution, and share it in the class group. If you use AI, say what it helped with and how you checked it."
      },
      {
       "vi": "Chuẩn bị Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ.",
       "en": "Prepare Lesson 12. Gas pressure in the kinetic molecular model. Molecular kinetic energy and temperature."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your spreadsheet model and share it with the class.",
     "Bài về nhà: hoàn thiện mô hình bảng tính và chia sẻ với lớp."
    ],
    [
     "If you use AI, say how it helped and how you checked it.",
     "Nếu dùng AI, ghi rõ AI giúp gì và em kiểm tra lại thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Which three test cases will you put in your spreadsheet?",
     "Em sẽ đưa ba trường hợp kiểm thử nào vào bảng tính?",
     "Boyle, Charles and the worked example (Boyle, Charles và bài tập ví dụ)."
    ]
   ],
   "lenh": [
    [
     "Post your file in the class group before the next lesson.",
     "Đăng tệp vào nhóm lớp trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ],
    [
     "kinetic energy",
     "/kɪˈnetɪk ˈenədʒi/",
     "động năng"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (3 ý) và PPTVL 12, “Dặn dò”. Sản phẩm bảng tính đáp ứng năng lực số 3.2.NC1a và 2.2.NC1a. Tiêu chí gợi ý: công thức đúng (4 điểm), đủ 3 kiểm thử (3 điểm), bài tự ra có lời giải đúng (2 điểm), ghi rõ việc dùng AI (1 điểm)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ.",
      "en": "See you in Lesson 12. Gas pressure in the kinetic molecular model. Molecular kinetic energy and temperature."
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
