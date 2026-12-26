/* Bài giảng song ngữ – Vật lí 12 – Chương II. Khí lí tưởng – Bài 12. Áp suất khí theo mô hình động học phân tử.
   Quan hệ giữa động năng phân tử và nhiệt độ
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 15–16; yêu cầu cần đạt,
     năng lực số 1.2.NC1b, 5.3.NC1a, 3.1.NC1a; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "bai 12_ap_suat_do.pptx" (khởi động: áp suất phụ thuộc khối lượng, tốc độ, mật độ phân tử, lực liên kết?;
     Phiếu học tập số 1 – va chạm một phân tử; thảo luận N phân tử; công thức (12.1), (12.2); câu hỏi về định luật Boyle và mật độ phân tử;
     Phiếu học tập số 2 – Ēđ = (3/2)kT, k = R/N_A; hệ quả; Câu hỏi tr.50; 5 câu trắc nghiệm; Vận dụng: nhiệt độ là gì; về nhà).
   - PowerPoint bộ PPTVL 12: "Bài 12-VL12 AP SUAT KHI THEO MHDHPT.ppt" (fileId 1Z5t1EX-Y6GBXwC8FgOHRqLZDK5Fa7jTY), định dạng .ppt cũ:
     công cụ đọc Drive không mở được → đã tải tệp về và tự trích phần chữ (công thức và hình vẫn mất). Nội dung đọc được: ôn tập phương trình
     trạng thái (đơn vị, điều kiện tiêu chuẩn, bơm xe đạp); bình lập phương cạnh ℓ với các mặt ABCD, EFOH; Hoạt động 1 (vì sao coi chuyển động
     thẳng đều), Hoạt động 2 (thời gian giữa hai va chạm, xung lượng của lực), Hoạt động 3 (rút ra Ēđ = (3/2)kT); Câu hỏi 1–4 (SGK);
     bài tập vận dụng: khối lượng H₂ trong bóng thám không 200 lít (16 g), p = μkT; củng cố: bơm xăm xe, so sánh phương trình trạng thái
     và phương trình Clapeyron.
   - Trang bài học bai/vl12-b12-ap-suat-dong-nang.json (tên tiếng Anh, thuật ngữ, kí hiệu μ, ví dụ). Chưa có hình SVG → vẽ mới trong vl12-bai12/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - Kí hiệu mật độ phân tử: SGK và cả hai bộ PowerPoint dùng μ = N/V; Phụ lục I ghi "n là số phân tử trong một đơn vị thể tích" → bài giảng
     dùng μ (vì n đã là số mol trong pV = nRT), có ghi chú trên slide.
   - Kí hiệu: trung bình của bình phương tốc độ (SGK viết gạch ngang trên v²) được viết ⟨v²⟩; động năng tịnh tiến trung bình Ēđ (tiếng Anh: Ēk).
   - KGV câu 5 (hai bình cùng V, T, cùng khối lượng khí; khối lượng phân tử bình 1 gấp đôi): PowerPoint chọn "bằng áp suất khí ở bình 2" – SAI.
     Số phân tử bình 1 bằng một nửa ⇒ p₁ = p₂/2 (p = μkT). Bài giảng chọn "bằng một nửa".
   - KGV câu 2 (khinh khí cầu, đáp án 324 K) mất số liệu khối lượng riêng/nhiệt độ không khí; câu 3 (xe tải Sahara, đáp án 164 mol) tính lại với số
     liệu đọc được không ra 164 mol → bỏ cả hai câu. Câu 4 mất công thức → dựng lại phương án sai là p = (2/3)μm⟨v²⟩.
   - PPTVL 12 ghi "tốc độ TB tỉ lệ nghịch với khối lượng phân tử" → sửa: √⟨v²⟩ tỉ lệ nghịch với √m (cùng nhiệt độ).
   - Hoạt động năng lực số dùng 5 tốc độ minh hoạ (300…700 m/s) – số liệu minh hoạ, đã tính lại: ⟨v²⟩ = 2,7·10⁵ m²/s², T ≈ 303 K.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (1,38), tiếng Anh dùng dấu chấm (1.38).
   Rà soát 13/12/2026: đối chiếu SGK (Bài 12 tr.48–50; câu hỏi mục I tr.49, mục II tr.50 – qua lời giải loigiaihay.com), tính lại mọi
   phép tính (đều đúng); thêm 4 hình vào slide 8 (va chạm – động lượng), 9 (N/3 mỗi phương), 11 (đồ thị Ēđ – T, hình mới), 12 (Ēđ và √⟨v²⟩ của
   N₂, O₂, CO₂); hình bình lập phương (slide 7) đã sửa trước đó, đã xem lại; thêm góc thí nghiệm (nay là slide 14) (PhET Gas Properties ?locale=en + video
   “Astro Academy: Principia - Kinetic Theory of Gases”, kênh National Space Academy) → các slide sau lùi 1 số; thống nhất kí hiệu Ēk trong
   tiếng Anh; "size" → "magnitude"; phương án trắc nghiệm "becomes 4 times bigger" → "is multiplied by 4"/"doubles"; bổ sung đáp án hoiGV slide 23;
   thêm khbd. Thầy xem lại: tiết 2 dài 51 phút nếu dạy cả slide 14 (thêm) – khi đó chuyển slide 19 (đúng/sai) sang đầu tiết 3; nội dung video (tiếng
   Anh, quay trên trạm vũ trụ) nên xem trước để chọn đoạn.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. Tiết 1: 45 → 44 phút (ô chữ slide 6 thành phần thêm); tiết 2: 46 → 45 phút (trắc nghiệm slide 18: 6 → 5 phút); thẻ ghép (slide 25) đổi “translational kinetic energy” → “average translational kinetic energy”, “số Avogadro” → “hằng số Avogadro”. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (5'), HĐ2.1. (23'), HĐ2.2. (12'), HĐ2.3. (15'), HĐ3. (24'), HĐ4. (6'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide; sắp lại thứ tự slide theo tiến trình KHBD. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai12",
 "tomTat": "../#/bai/bai-12-ap-suat-khi-theo-mo-hinh-dong-hoc-phan-tu-quan-he-giua-dong-nang-phan-tu-va-nhiet-do",
 "tieuDe": {
  "vi": "Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ",
  "en": "Lesson 12. Gas pressure in the kinetic molecular model. Molecular kinetic energy and temperature"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 15–16 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Phiếu học tập số 1 (áp suất do một phân tử) và số 2 (rút ra Ēđ = (3/2)kT); thẻ đáp án A/B/C/D và thẻ Đúng/Sai.",
     "en": "Worksheet 1 (pressure from one molecule) and Worksheet 2 (deriving Ēk = (3/2)kT); A/B/C/D cards and True/False cards."
    },
    {
     "vi": "Mô hình hộp lập phương (hộp giấy) có đánh dấu các mặt ABCD, EFOH; một quả bóng nhỏ để minh hoạ va chạm với tường.",
     "en": "A cube model (a paper box) with faces ABCD and EFOH marked; a small ball to show a collision with a wall."
    },
    {
     "vi": "Tệp bảng tính mẫu 5 tốc độ (slide 20); 1–2 hình phân tử do AI tạo (có một hình sai) cho hoạt động AI.",
     "en": "A sample spreadsheet with 5 speeds (slide 20); 1–2 AI-made pictures of molecules (one of them wrong) for the AI activity."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay.",
     "en": "Physics 12 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn: động lượng, định lí biến thiên động lượng (Vật lí 10); phương trình Clapeyron pV = nRT (Bài 11).",
     "en": "Review momentum and the impulse–momentum theorem (Physics 10) and the Clapeyron equation pV = nRT (Lesson 11)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại/máy tính có bảng tính (Excel/Google Trang tính) và ứng dụng thiết kế để làm infographic.",
     "en": "One phone or computer per group with a spreadsheet app and a design app for the infographic."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Khí lí tưởng; thay bằng infographic “Why do gases have pressure?” làm hoàn toàn bằng tiếng Anh (sản phẩm số ở slide 22) và trình bày 2–3 phút trước lớp. Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the ideal gas chapter, so Ss make the infographic “Why do gases have pressure?” (the digital product on slide 22) fully in English and present it in 2–3 minutes. Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "kinetic theory of gases",
     "am": "/kɪˈnetɪk ˈθɪəri əv ˈɡæsɪz/",
     "nghia": "thuyết động học phân tử chất khí",
     "cau": "The kinetic theory of gases explains the macroscopic properties of gases, such as pressure, by considering the motion of their molecules."
    },
    {
     "tu": "ideal gas",
     "am": "/aɪˈdiːəl ɡæs/",
     "nghia": "khí lí tưởng",
     "cau": "We assume that an ideal gas obeys the equation of state perfectly at all temperatures and pressures."
    },
    {
     "tu": "average translational kinetic energy",
     "am": "/ˈævərɪdʒ trænzˈleɪʃənl kɪˈnetɪk ˈenədʒi/",
     "nghia": "động năng tịnh tiến trung bình",
     "cau": "Heating a gas increases the average translational kinetic energy of its molecules."
    },
    {
     "tu": "Avogadro constant",
     "am": "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
     "nghia": "hằng số Avogadro",
     "cau": "The Avogadro constant (N_A) is the number of particles in exactly one mole of a substance."
    },
    {
     "tu": "Boltzmann constant",
     "am": "/ˈbɒltsmən ˈkɒnstənt/",
     "nghia": "hằng số Boltzmann",
     "cau": "The Boltzmann constant (k) is equal to the molar gas constant divided by the Avogadro constant."
    },
    {
     "tu": "root-mean-square speed",
     "am": "/ˌruːt miːn ˈskweə spiːd/",
     "nghia": "tốc độ căn quân phương",
     "cau": "The root-mean-square speed of gas molecules is the square root of the mean square speed."
    },
    {
     "tu": "number density",
     "am": "/ˈnʌmbə ˈdensəti/",
     "nghia": "mật độ phân tử",
     "cau": "Number density is the number of gas molecules per unit volume of the container."
    },
    {
     "tu": "momentum",
     "am": "/məˈmentəm/",
     "nghia": "động lượng",
     "cau": "When a molecule collides with a wall and rebounds, its change in momentum results in a force on the wall."
    },
    {
     "tu": "collision",
     "am": "/kəˈlɪʒn/",
     "nghia": "sự va chạm",
     "cau": "The kinetic model assumes that every collision between the molecules and the container walls is perfectly elastic."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Giải thích nguyên nhân (chuỗi suy luận)",
       "en": "Explaining causes with a chain of reasoning"
      },
      "mau": [
       "The pressure of a gas is caused by molecules colliding with the walls of the container.",
       "When the temperature rises, the molecules move faster, so they hit the walls harder and the pressure increases."
      ]
     },
     {
      "chucNang": {
       "vi": "Trình bày các bước suy luận ra công thức",
       "en": "Describing the steps of a derivation"
      },
      "mau": [
       "The molecule rebounds, so its change in momentum is minus two m v.",
       "Comparing p V equals N k T with p V equals one third N m times the mean square speed, we get E k bar equals three over two k T."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả quan hệ tỉ lệ",
       "en": "Describing proportional relationships"
      },
      "mau": [
       "The average translational kinetic energy is directly proportional to the absolute temperature.",
       "The root-mean-square speed is inversely proportional to the square root of the mass of a molecule."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The average translational kinetic energy is 6.21 times ten to the minus twenty-one joules.",
       "There are about 1.4 times ten to the twenty-four molecules in the container."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày Phiếu học tập 1, 2, giải thích vì sao chia N cho 3, nhận xét hình phân tử do AI tạo, giải thích hiện tượng săm xe, bình xịt và trả lời phiếu ra lớp.",
     "en": "Ss produce English sentences when they present Worksheets 1 and 2, explain why N is divided by 3, comment on the AI picture of molecules, explain the tyre and spray-can situations and answer the exit ticket."
    }
   },
   "c4": {
    "content": {
     "vi": "Áp suất khí do va chạm của phân tử với thành bình: p = (1/3)μm⟨v²⟩ = (2/3)μĒđ, μ = N/V; so sánh với pV = nRT (pV = NkT) rút ra Ēđ = (3/2)kT, k = R/N_A; nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử; √⟨v²⟩ = √(3kT/m).",
     "en": "Gas pressure comes from molecular collisions with the walls: p = (1/3)μm⟨v²⟩ = (2/3)μĒk, μ = N/V; comparing with pV = nRT (pV = NkT) gives Ēk = (3/2)kT, k = R/N_A; absolute temperature measures the average kinetic energy of the molecules; √⟨v²⟩ = √(3kT/m)."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để giải thích nguyên nhân, trình bày các bước suy luận, mô tả quan hệ tỉ lệ và nêu kết quả có đơn vị.",
     "en": "Use the key words and the sentence frames in b) to explain causes, describe the steps of a derivation, describe proportional relationships and give results with units."
    },
    "cognition": {
     "vi": "Đi từ một phân tử (va chạm một chiều) đến N phân tử (ba chiều, giá trị trung bình); so sánh hai phương trình để rút ra ý nghĩa vi mô của nhiệt độ; đánh giá dữ liệu mô phỏng và hình do AI tạo.",
     "en": "Move from one molecule (a one-dimensional collision) to N molecules (three dimensions, averages); compare two equations to find the microscopic meaning of temperature; judge simulation data and AI-made pictures."
    },
    "culture": {
     "vi": "Lịch sử khoa học: Avogadro, Boltzmann và thuyết động học; thí nghiệm trên Trạm vũ trụ quốc tế; an toàn với săm xe, bình khí nén, bình xịt.",
     "en": "History of science: Avogadro, Boltzmann and the kinetic theory; an experiment on the International Space Station; safety with tyres, compressed gas cylinders and spray cans."
    }
   },
   "phieu": {
    "tomTat": [
     "A gas obeying pV ∝ T, where T is the thermodynamic temperature, is an ideal gas. Its equation of state is pV = nRT, or pV = NkT, where N is the number of molecules and k is the Boltzmann constant.",
     "In the kinetic theory of gases, the pressure comes from molecular collisions with the walls: pV = (1/3)Nm⟨v²⟩, or p = (1/3)μm⟨v²⟩, where ⟨v²⟩ is the mean square speed and μ = N/V is the number density.",
     "Comparing the two equations gives the average translational kinetic energy of a molecule: Ēk = (3/2)kT. It is directly proportional to the absolute temperature."
    ],
    "viDu": {
     "de": "A sealed container with a volume of 0.050 m³ holds an ideal gas at a thermodynamic temperature of 300 K. The gas exerts a pressure of 1.2 × 10⁵ Pa. Calculate the total number of gas molecules in the container. (Boltzmann constant k = 1.38 × 10⁻²³ J/K.)",
     "buoc": [
      "Step 1 – Identify the known values: V = 0.050 m³, T = 300 K, p = 1.2 × 10⁵ Pa, k = 1.38 × 10⁻²³ J/K; N = ?",
      "Step 2 – Write the equation of state with the number of molecules: pV = NkT, so N = pV/(kT).",
      "Step 3 – Substitute and conclude: N = (1.2 × 10⁵ × 0.050)/(1.38 × 10⁻²³ × 300) ≈ 1.45 × 10²⁴ ≈ 1.4 × 10²⁴. There are about 1.4 × 10²⁴ molecules in the container."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "According to the kinetic theory of gases, the pressure of a gas on the walls of its container is caused by",
      "chon": [
       "the weight of the gas.",
       "the forces of attraction between the molecules.",
       "the collisions of the molecules with the walls.",
       "the molecules sticking to the walls."
      ],
      "dung": 2,
      "dap": "C. Each collision changes the momentum of a molecule, so the wall exerts a force on it and the molecule exerts an equal and opposite force on the wall."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "number density",
        "mật độ phân tử"
       ],
       [
        "Boltzmann constant",
        "hằng số Boltzmann"
       ],
       [
        "root-mean-square speed",
        "tốc độ căn quân phương"
       ],
       [
        "collision",
        "sự va chạm"
       ]
      ],
      "dap": "1 – mật độ phân tử; 2 – hằng số Boltzmann; 3 – tốc độ căn quân phương; 4 – sự va chạm."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The Boltzmann constant k equals the molar gas constant R divided by the ______ constant. The average translational kinetic energy of a molecule is Ēk = ______ kT, so it is directly ______ to the absolute temperature.",
      "dap": "Avogadro; 3/2 (three over two); proportional."
     },
     {
      "loai": "dungSai",
      "de": "An ideal gas is kept in a rigid cylinder at constant volume. Its thermodynamic temperature is doubled.",
      "y": [
       {
        "en": "The average translational kinetic energy of the molecules doubles.",
        "dung": true
       },
       {
        "en": "The root-mean-square speed of the molecules doubles.",
        "dung": false
       },
       {
        "en": "The pressure of the gas doubles.",
        "dung": true
       },
       {
        "en": "The number density of the gas doubles.",
        "dung": false
       }
      ],
      "dap": "a True: Ēk = (3/2)kT, so Ēk ∝ T. b False: √⟨v²⟩ = √(3kT/m) ∝ √T, so it increases by √2 ≈ 1.41 times. c True: p = (2/3)μĒk with μ unchanged. d False: N and V do not change, so μ = N/V stays the same."
     },
     {
      "loai": "tinh",
      "de": "Calculate (a) the average translational kinetic energy of a nitrogen molecule at 293 K and (b) the root-mean-square speed of nitrogen molecules at this temperature (M = 28 g/mol, N_A = 6.02 × 10²³ mol⁻¹, k = 1.38 × 10⁻²³ J/K).",
      "dap": "(a) Ēk = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 293 ≈ 6.07 × 10⁻²¹ J. (b) m = 0.028/(6.02 × 10²³) ≈ 4.65 × 10⁻²⁶ kg; √⟨v²⟩ = √(3kT/m) = √(3 × 1.38 × 10⁻²³ × 293/4.65 × 10⁻²⁶) ≈ 511 m/s."
     },
     {
      "loai": "tinh",
      "de": "Air in a room is at 27 °C and 1.0 × 10⁵ Pa. Calculate the number density of the air molecules.",
      "dap": "T = 300 K. p = μkT, so μ = p/(kT) = 1.0 × 10⁵/(1.38 × 10⁻²³ × 300) ≈ 2.4 × 10²⁵ molecules per m³."
     },
     {
      "loai": "giaiThich",
      "de": "Compare the ideal gas equation pV = NkT with the kinetic theory equation pV = (1/3)Nm⟨v²⟩. Use this comparison to show that the average translational kinetic energy of one molecule is Ēk = (3/2)kT.",
      "dap": "The left sides are equal, so NkT = (1/3)Nm⟨v²⟩. Dividing by N and multiplying by 3: m⟨v²⟩ = 3kT. Then Ēk = (1/2)m⟨v²⟩ = (1/2) × 3kT = (3/2)kT."
     },
     {
      "loai": "giaiThich",
      "de": "A container of hydrogen (M = 2 g/mol) and a container of nitrogen (M = 28 g/mol) are at the same temperature. Which molecules have the greater average translational kinetic energy? Which have the greater root-mean-square speed? Explain.",
      "dap": "They have the same Ēk because Ēk = (3/2)kT depends only on T. Hydrogen molecules are faster: √⟨v²⟩ = √(3kT/m) ∝ 1/√m, so they are √(28/2) ≈ 3.7 times faster than nitrogen molecules."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 12, Lesson 12.12, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12); giữ bài mẫu và 3 câu hỏi (đã tính lại: N ≈ 1,45·10²⁴ ≈ 1,4·10²⁴; Ēđ của N₂ ở 293 K ≈ 6,07·10⁻²¹ J – đúng); câu 1 chuyển thành đúng/sai, câu 2 thêm ý tính tốc độ căn quân phương (≈ 511 m/s), câu 3 thành câu giải thích; đổi kí hiệu ⟨c²⟩ của tài liệu thành ⟨v²⟩ cho khớp SGK và các slide; thêm câu trắc nghiệm, nối cột, điền khuyết, mật độ phân tử và câu so sánh H₂ – N₂."
   },
   "docCongThuc": [
    [
     "p = (1/3)μm⟨v²⟩",
     "p equals one third mu m times the mean square speed",
     "Gas pressure from molecular collisions; mu is the number density."
    ],
    [
     "p = (2/3)μĒk",
     "p equals two thirds mu E k bar",
     "Pressure equals two thirds of the number density times the average translational kinetic energy."
    ],
    [
     "Ēk = (3/2)kT",
     "E k bar equals three over two k T",
     "The average translational kinetic energy of a molecule is directly proportional to the absolute temperature."
    ],
    [
     "k = R/N_A ≈ 1.38 × 10⁻²³ J/K",
     "k equals R over N A, about one point three eight times ten to the minus twenty-three joules per kelvin",
     "The Boltzmann constant is the molar gas constant divided by the Avogadro constant."
    ],
    [
     "pV = NkT",
     "p V equals N k T",
     "The equation of state written with the number of molecules N."
    ],
    [
     "√⟨v²⟩ = √(3kT/m)",
     "the root-mean-square speed equals the square root of three k T over m",
     "At the same temperature, lighter molecules move faster."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Giải thích được áp suất khí bằng va chạm của phân tử; trình bày các bước rút ra p = (1/3)μm⟨v²⟩.",
      "en": "Explains gas pressure with molecular collisions and describes the steps to derive p = (1/3)μm⟨v²⟩."
     },
     {
      "vi": "Rút ra và vận dụng Ēđ = (3/2)kT, k = R/N_A; nêu ý nghĩa vi mô của nhiệt độ tuyệt đối.",
      "en": "Derives and uses Ēk = (3/2)kT and k = R/N_A, and explains the microscopic meaning of absolute temperature."
     },
     {
      "vi": "Tính đúng Ēđ, √⟨v²⟩, μ, N (đổi °C sang K, M sang kg/mol), có đơn vị.",
      "en": "Calculates Ēk, √⟨v²⟩, μ and N correctly (°C to K, M in kg/mol) with units."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: collision, momentum, number density, average translational kinetic energy, Boltzmann constant.",
      "en": "Uses the key words correctly: collision, momentum, number density, average translational kinetic energy, Boltzmann constant."
     },
     {
      "vi": "Đọc đúng “E k bar equals three over two k T” và “joules per kelvin”; giải thích theo chuỗi “…, so …”.",
      "en": "Says “E k bar equals three over two k T” and “joules per kelvin” correctly and explains with a “…, so …” chain."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức Ēđ = (3/2)kT, đọc to bằng tiếng Anh và nêu ý nghĩa đối với nhiệt độ.",
      "en": "Write Ēk = (3/2)kT, read it aloud in English and say what it tells us about temperature."
     },
     {
      "vi": "Nhiệt độ một lượng khí tăng từ 300 K lên 600 K ở thể tích không đổi. Ēđ và p thay đổi thế nào?",
      "en": "The temperature of a gas rises from 300 K to 600 K at constant volume. What happens to Ēk and p?"
     },
     {
      "vi": "Viết một câu tiếng Anh dùng từ “number density” hoặc “collision”.",
      "en": "Write one English sentence with “number density” or “collision”."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Phân tử nhỏ bé gây áp suất lớn như thế nào? (5 phút)",
     "en": "Activity 1. Warm-up: how do tiny molecules cause large pressures? (5 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Nêu mục tiêu, năng lực số và AI của bài; khơi gợi dự đoán áp suất khí phụ thuộc những đại lượng nào của phân tử; ôn từ vựng và kiến thức cũ.",
     "en": "Share the objectives, digital skills and AI goals; guess what molecular quantities gas pressure depends on; review old words and ideas."
    },
    "noiDung": {
     "vi": "Câu hỏi mở đầu SGK tr.48 (khối lượng, tốc độ, mật độ phân tử, lực liên kết); ôn phương trình Clapeyron; ô chữ 7 hàng, từ khoá KINETIC.",
     "en": "The opening question (mass, speed, number density, intermolecular forces); the Clapeyron equation; a 7-row crossword with the keyword KINETIC."
    },
    "sanPham": {
     "vi": "Dự đoán của các nhóm ghi trên bảng phụ; đáp án ô chữ và từ khoá KINETIC.",
     "en": "Each group's guess on the board; the crossword answers and the keyword KINETIC."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chào lớp, giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); nêu câu hỏi mở đầu (slide 5) và giao nhóm 4 bạn thảo luận 2 phút; nếu dư giờ, chơi ô chữ (slide 6, phần thêm): trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
      "en": "T greets the class and introduces the lesson, the objectives, digital skills and AI (slides 1–3, 4 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T asks the opening question (slide 5) and Ss discuss in groups of four for 2 minutes; if there is time, the class plays the crossword (slide 6, extra): an answer in English scores 2 points, in Vietnamese 1 point.",
      "noi": [
       [
        "Good morning, class. Today we study Lesson 12: gas pressure and the kinetic energy of molecules.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 12: áp suất khí và động năng phân tử."
       ],
       [
        "Here is the vocabulary list. Read the third column silently for two minutes.",
        "Đây là bảng từ vựng. Các em đọc thầm cột thứ ba trong hai phút."
       ],
       [
        "What does gas pressure depend on? Discuss in your group and write your guess.",
        "Áp suất khí phụ thuộc vào gì? Thảo luận nhóm và ghi dự đoán."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; nhóm thảo luận, ghi dự đoán (tăng/giảm theo từng đại lượng) lên bảng phụ; nếu chơi ô chữ, các đội chọn hàng, nghe gợi ý tiếng Anh, trả lời trong 15 giây.",
      "en": "Ss read the vocabulary list and repeat the words after T; the groups discuss and write their guesses (increase or decrease for each quantity) on a mini-board; if the crossword is played, the teams choose a row, listen to the English clue and answer within 15 seconds.",
      "noi": [
       [
        "Listen and repeat: average translational kinetic energy, Boltzmann constant.",
        "Nghe và nhắc lại: average translational kinetic energy, Boltzmann constant."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện 1–2 nhóm đọc dự đoán; nếu chơi ô chữ, đội trả lời đúng đánh vần từ bằng tiếng Anh, đội đoán được từ khoá KINETIC được thưởng điểm.",
      "en": "Representatives of 1–2 groups read out their guesses; in the crossword, a team with a correct answer spells the word in English and the team that guesses the keyword KINETIC gets bonus points.",
      "noi": [
       [
        "Faster molecules hit the wall harder, so the pressure is higher. Do you agree?",
        "Phân tử nhanh hơn va vào thành bình mạnh hơn nên áp suất lớn hơn. Các em có đồng ý không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV giữ lại các dự đoán để đối chiếu ở slide 10; dẫn vào bài: dùng chuyển động của phân tử (kinetic – chuyển động) để tính áp suất.",
      "en": "T keeps the guesses to check them on slide 10 and leads into the lesson: we use the motion of molecules (kinetic means “about motion”) to calculate the pressure.",
      "noi": [
       [
        "We will check your guesses with a formula later.",
        "Lát nữa ta sẽ kiểm tra dự đoán bằng công thức."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Rút ra hệ thức áp suất chất khí (23 phút)",
     "en": "Activity 2.1. Deriving the gas pressure formula (23 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 23,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: problem posing and solving (theoretical reasoning), cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Giải thích được chuyển động của phân tử gây ra áp suất lên thành bình; từ mô hình va chạm một chiều mở rộng ra ba chiều, rút ra p = (1/3)μm⟨v²⟩ = (2/3)μĒđ.",
     "en": "Explain how moving molecules cause pressure on the walls; go from a one-dimensional collision to three dimensions and derive p = (1/3)μm⟨v²⟩ = (2/3)μĒk."
    },
    "noiDung": {
     "vi": "Bình lập phương cạnh ℓ; Hoạt động 1 (vì sao coi là thẳng đều); Phiếu học tập 1: Δp = −2mv, Δt = 2ℓ/v, F = mv²/ℓ, p₁ = mv²/V; N/3 phân tử mỗi phương, ⟨v²⟩; công thức (12.1), (12.2); câu hỏi SGK tr.49 (định luật Boyle; vai trò của μ và Ēđ).",
     "en": "A cube of side ℓ; Activity 1; Worksheet 1: Δp = −2mv, Δt = 2ℓ/v, F = mv²/ℓ, p₁ = mv²/V; N/3 molecules per axis, ⟨v²⟩; formulas (12.1), (12.2); textbook questions on page 49."
    },
    "sanPham": {
     "vi": "Phiếu học tập 1 hoàn chỉnh; công thức (12.1), (12.2) trong vở; câu trả lời: pV = (2/3)NĒđ = hằng số khi T không đổi; câu hỏi nhanh: μ tăng 2 lần thì p tăng 2 lần.",
     "en": "The completed Worksheet 1; formulas (12.1) and (12.2) in notebooks; the answer pV = (2/3)NĒk = constant at constant T; the quick question: double μ, double p."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu mô hình bình lập phương (slide 7), hỏi Hoạt động 1; phát Phiếu học tập 1 (slide 8), yêu cầu nhóm hoàn thành 7 bước trong 6 phút (bảng trống trước, hình va chạm bên cạnh); slide 9: giao câu hỏi “vì sao chia N cho 3?”; slide 10: giao 2 câu hỏi SGK tr.49 và câu hỏi nhanh.",
      "en": "T shows the cube model (slide 7) and asks Activity 1; T hands out Worksheet 1 (slide 8) and asks the groups to complete the 7 steps in 6 minutes (empty table first, collision figure beside it); slide 9: T asks “Why do we divide N by 3?”; slide 10: T gives the 2 textbook questions on p.49 and the quick question.",
      "noi": [
       [
        "Why can we treat the motion of a molecule between two collisions as uniform motion?",
        "Vì sao có thể coi chuyển động của phân tử giữa hai va chạm là thẳng đều?"
       ],
       [
        "Use the change in momentum to find the force on the wall.",
        "Dùng độ biến thiên động lượng để tìm lực lên thành bình."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh dùng định lí biến thiên động lượng (Vật lí 10) tính Δp, Δt, F, p theo nhóm; thảo luận cặp 1 phút về N/3 và ⟨v²⟩; trả lời câu hỏi nhanh bằng thẻ đáp án.",
      "en": "Ss use the impulse–momentum theorem (Physics 10) to calculate Δp, Δt, F and p in groups; they discuss N/3 and ⟨v²⟩ in pairs for 1 minute and answer the quick question with answer cards.",
      "noi": [
       [
        "The molecule rebounds. What is its change in momentum?",
        "Phân tử bật lại. Độ biến thiên động lượng của nó là bao nhiêu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm 1 trình bày bước 4–5, nhóm 2 trình bày bước 6–7 trên bảng; học sinh khác nhận xét; một học sinh chứng minh pV = hằng số (định luật Boyle).",
      "en": "Group 1 presents steps 4–5 and group 2 presents steps 6–7 on the board; other Ss comment; one S shows that pV = constant (Boyle's law).",
      "noi": [
       [
        "Group one, please present steps four and five.",
        "Nhóm một trình bày bước 4 và 5 nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: áp suất khí do phân tử va chạm vào thành bình; p = (1/3)μm⟨v²⟩ = (2/3)μĒđ với μ = N/V; đối chiếu với dự đoán ở slide 5. Học sinh chép (12.1), (12.2).",
      "en": "T finalises: gas pressure is caused by molecules colliding with the walls; p = (1/3)μm⟨v²⟩ = (2/3)μĒk with μ = N/V; T compares this with the guesses on slide 5. Ss copy formulas (12.1) and (12.2).",
      "noi": [
       [
        "p equals one third mu m times the mean square speed.",
        "p bằng một phần ba μ m nhân trung bình bình phương tốc độ."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Giải thích các yếu tố ảnh hưởng đến áp suất khí (12 phút)",
     "en": "Activity 2.2. Explaining what affects gas pressure (12 min)"
    },
    "slide": [
     11,
     13
    ],
    "tiet": 1,
    "phut": 12,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học giải quyết vấn đề qua bài tập mẫu. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: problem solving through worked examples. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được k = R/N_A; so sánh (12.2) với pV = nRT rút ra Ēđ = (3/2)kT, tức động năng tịnh tiến trung bình tỉ lệ thuận với T; nêu các hệ quả; kiểm chứng bằng mô phỏng và video (1.2.NC1b). Vận dụng Ēđ = (3/2)kT, √⟨v²⟩ = √(3kT/m), p = μkT, pV = (m/M)RT giải bài tập; củng cố kiến thức bằng trắc nghiệm, đúng/sai.",
     "en": "State k = R/N_A; compare (12.2) with pV = nRT to get Ēk = (3/2)kT, so the average translational kinetic energy is proportional to T; state the consequences; check them with a simulation and a video. Use Ēk = (3/2)kT, √⟨v²⟩ = √(3kT/m), p = μkT and pV = (m/M)RT in problems; check understanding with multiple choice and true/false."
    },
    "noiDung": {
     "vi": "Phiếu học tập 2; đồ thị Ēđ – T; ba hệ quả (cùng T thì cùng Ēđ; nhiệt độ là số đo Ēđ); câu hỏi SGK tr.50 (đẳng tích p ~ T; so sánh N₂, O₂, CO₂); mô phỏng PhET Gas Properties và video Astro Academy: Principia. Ví dụ Ēđ ở 27 °C và √⟨v²⟩ của O₂; p = μkT và μ ở điều kiện tiêu chuẩn; bài bóng thám không H₂; 3 câu trắc nghiệm; 8 câu đúng/sai.",
     "en": "Worksheet 2; the Ēk–T graph; three consequences; textbook questions on page 50 (p ~ T at constant V; N₂, O₂, CO₂); the PhET Gas Properties simulation and the Astro Academy: Principia video. Ēk at 27 °C and √⟨v²⟩ of O₂; p = μkT and μ at standard conditions; the H₂ weather balloon; 3 multiple-choice questions; 8 true/false statements."
    },
    "sanPham": {
     "vi": "Phiếu học tập 2: Ēđ = (3/2)kT, k ≈ 1,38·10⁻²³ J/K; bảng N₂, O₂, CO₂ (Ēđ = 6,21·10⁻²¹ J; 517, 483, 412 m/s); dự đoán và kết quả quan sát mô phỏng (p tăng khi T tăng; tăng gấp đôi số hạt thì p tăng khoảng 2 lần). Lời giải: 6,21·10⁻²¹ J; 483 m/s; 2,69·10²⁵ phân tử/m³; 16 g và 32 g; đáp án trắc nghiệm, đúng/sai.",
     "en": "Worksheet 2: Ēk = (3/2)kT, k ≈ 1.38 × 10⁻²³ J/K; the N₂, O₂, CO₂ table (6.21 × 10⁻²¹ J; 517, 483, 412 m/s); predictions and simulation results. Answers: 6.21 × 10⁻²¹ J; 483 m/s; 2.69 × 10²⁵ molecules/m³; 16 g and 32 g; quiz answers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập 2 theo cặp (slide 14, 8 phút): viết pV theo (12.2), viết pV = nRT với N = n·N_A, so sánh; slide 15: hỏi “ở cùng nhiệt độ, phân tử nhẹ hay nặng nhanh hơn?”; slide 11: mỗi nhóm tính một khí (N₂, O₂ hoặc CO₂); slide 12 (phần thêm, nếu có mạng): yêu cầu ghi dự đoán trước khi đun nóng khí trong mô phỏng và xem video. GV hướng dẫn ví dụ slide 16 (nhấn mạnh đổi °C sang K, M sang kg/mol); giao bài slide 13–17 theo cặp (mỗi bài 2–3 phút); tổ chức trắc nghiệm (slide 18, 5 phút) và đúng/sai (slide 19) bằng thẻ.",
      "en": "T gives Worksheet 2 to pairs (slide 14, 8 minutes): write pV from (12.2), write pV = nRT with N = n·N_A, and compare; slide 15: T asks “At the same temperature, do light or heavy molecules move faster?”; slide 11: each group calculates for one gas (N₂, O₂ or CO₂); slide 12 (extra, if there is Internet): Ss write a prediction before T heats the gas in the simulation and shows the video. T guides the worked example on slide 16 (stressing °C to K and M in kg/mol); Ss solve the problems on slides 13–17 in pairs (2–3 minutes each); T runs the multiple-choice questions (slide 18, 5 minutes) and the true-or-false statements (slide 19) with cards.",
      "noi": [
       [
        "Compare the two expressions for p V. What do you get?",
        "So sánh hai biểu thức của pV. Em được gì?"
       ],
       [
        "At the same temperature, do light molecules or heavy molecules move faster?",
        "Ở cùng nhiệt độ, phân tử nhẹ hay phân tử nặng chuyển động nhanh hơn?"
       ],
       [
        "Remember to convert the molar mass to kilograms per mole.",
        "Nhớ đổi khối lượng mol sang kg/mol."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh biến đổi, dùng máy tính cầm tay tính k = 8,31/6,02·10²³; nhóm tính m = M/N_A và √(3kT/m); quan sát mô phỏng (giữ V không đổi, đun nóng; tăng gấp đôi số hạt; màn hình Energy) và video bi chuyển động trên trạm vũ trụ. Học sinh giải vào vở bằng máy tính cầm tay, so kết quả với bạn bên cạnh; cả lớp giơ thẻ đáp án sau 15 giây mỗi câu.",
      "en": "Ss rearrange the equations and use a calculator to find k = 8.31/(6.02 × 10²³); the groups calculate m = M/N_A and √(3kT/m); they watch the simulation (constant V and heating; doubling the number of particles; the Energy screen) and the video of balls moving on the space station. Ss solve the problems in their notebooks with calculators and compare answers with a partner; the class holds up answer cards after 15 seconds for each question.",
      "noi": [
       [
        "Divide R by the Avogadro constant. What value do you get?",
        "Chia R cho hằng số Avogadro. Em được giá trị nào?"
       ],
       [
        "Compare your answer with your partner.",
        "So đáp số với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày Phiếu 2; ba nhóm điền kết quả vào bảng slide 11; cả lớp so sánh dự đoán với số chỉ áp kế, nhiệt kế trong mô phỏng. Học sinh lên bảng trình bày bài ở slide 13–17; học sinh chọn sai giải thích lại câu sai bằng công thức.",
      "en": "One S presents Worksheet 2 on the board; three groups fill in the table on slide 11; the class compares their predictions with the pressure and temperature readings in the simulation. Ss present the problems on slides 13–17 on the board; Ss with a wrong choice explain the correct answer with a formula.",
      "noi": [
       [
        "Which gas has the highest root-mean-square speed? Why?",
        "Khí nào có tốc độ căn quân phương lớn nhất? Vì sao?"
       ],
       [
        "Show me your answer cards. Can you explain it with a formula?",
        "Giơ thẻ đáp án. Em giải thích bằng công thức được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: Ēđ = (3/2)kT, k = R/N_A ≈ 1,38·10⁻²³ J/K; nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử; cùng T thì Ēđ như nhau, √⟨v²⟩ tỉ lệ nghịch với √m; đẳng tích thì p ~ T. Không có mạng thì bỏ slide 12, dùng hình slide 15. GV sửa lỗi thường gặp: quên đổi sang kelvin, dùng M theo g/mol khi tính tốc độ, nhầm √⟨v²⟩ ~ √T với ~ T, dùng p₁V₁/T₁ = p₂V₂/T₂ khi lượng khí thay đổi. Hết giờ thì chuyển slide 19 sang đầu tiết 3.",
      "en": "T finalises: Ēk = (3/2)kT, k = R/N_A ≈ 1.38 × 10⁻²³ J/K; the absolute temperature is a measure of the average kinetic energy of the molecules; at the same T all gases have the same Ēk, and √⟨v²⟩ is inversely proportional to √m; at constant volume p ∝ T. Without Internet, T skips slide 12 and uses the figure on slide 15. T corrects common mistakes: forgetting to convert to kelvins, using M in g/mol when calculating speeds, confusing √⟨v²⟩ ∝ √T with ∝ T, and using p₁V₁/T₁ = p₂V₂/T₂ when the amount of gas changes. If time runs out, slide 19 moves to the start of period 3.",
      "noi": [
       [
        "The average translational kinetic energy is directly proportional to the absolute temperature.",
        "Động năng tịnh tiến trung bình tỉ lệ thuận với nhiệt độ tuyệt đối."
       ],
       [
        "Be careful: the root-mean-square speed is proportional to the square root of T, not to T.",
        "Cẩn thận: tốc độ căn quân phương tỉ lệ với căn bậc hai của T, không phải với T."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Tìm quan hệ giữa động năng phân tử và nhiệt độ (15 phút)",
     "en": "Activity 2.3. Molecular kinetic energy and temperature (15 min)"
    },
    "slide": [
     14,
     16
    ],
    "tiet": 1,
    "phut": 15,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan (mô phỏng), dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: problem posing and solving (theoretical reasoning), visual (simulation), cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được k = R/N_A; so sánh (12.2) với pV = nRT rút ra Ēđ = (3/2)kT, tức động năng tịnh tiến trung bình tỉ lệ thuận với T; nêu các hệ quả; kiểm chứng bằng mô phỏng và video (1.2.NC1b). Vận dụng Ēđ = (3/2)kT, √⟨v²⟩ = √(3kT/m), p = μkT, pV = (m/M)RT giải bài tập; củng cố kiến thức bằng trắc nghiệm, đúng/sai.",
     "en": "State k = R/N_A; compare (12.2) with pV = nRT to get Ēk = (3/2)kT, so the average translational kinetic energy is proportional to T; state the consequences; check them with a simulation and a video. Use Ēk = (3/2)kT, √⟨v²⟩ = √(3kT/m), p = μkT and pV = (m/M)RT in problems; check understanding with multiple choice and true/false."
    },
    "noiDung": {
     "vi": "Phiếu học tập 2; đồ thị Ēđ – T; ba hệ quả (cùng T thì cùng Ēđ; nhiệt độ là số đo Ēđ); câu hỏi SGK tr.50 (đẳng tích p ~ T; so sánh N₂, O₂, CO₂); mô phỏng PhET Gas Properties và video Astro Academy: Principia. Ví dụ Ēđ ở 27 °C và √⟨v²⟩ của O₂; p = μkT và μ ở điều kiện tiêu chuẩn; bài bóng thám không H₂; 3 câu trắc nghiệm; 8 câu đúng/sai.",
     "en": "Worksheet 2; the Ēk–T graph; three consequences; textbook questions on page 50 (p ~ T at constant V; N₂, O₂, CO₂); the PhET Gas Properties simulation and the Astro Academy: Principia video. Ēk at 27 °C and √⟨v²⟩ of O₂; p = μkT and μ at standard conditions; the H₂ weather balloon; 3 multiple-choice questions; 8 true/false statements."
    },
    "sanPham": {
     "vi": "Phiếu học tập 2: Ēđ = (3/2)kT, k ≈ 1,38·10⁻²³ J/K; bảng N₂, O₂, CO₂ (Ēđ = 6,21·10⁻²¹ J; 517, 483, 412 m/s); dự đoán và kết quả quan sát mô phỏng (p tăng khi T tăng; tăng gấp đôi số hạt thì p tăng khoảng 2 lần). Lời giải: 6,21·10⁻²¹ J; 483 m/s; 2,69·10²⁵ phân tử/m³; 16 g và 32 g; đáp án trắc nghiệm, đúng/sai.",
     "en": "Worksheet 2: Ēk = (3/2)kT, k ≈ 1.38 × 10⁻²³ J/K; the N₂, O₂, CO₂ table (6.21 × 10⁻²¹ J; 517, 483, 412 m/s); predictions and simulation results. Answers: 6.21 × 10⁻²¹ J; 483 m/s; 2.69 × 10²⁵ molecules/m³; 16 g and 32 g; quiz answers."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao Phiếu học tập 2 theo cặp (slide 14, 8 phút): viết pV theo (12.2), viết pV = nRT với N = n·N_A, so sánh; slide 15: hỏi “ở cùng nhiệt độ, phân tử nhẹ hay nặng nhanh hơn?”; slide 11: mỗi nhóm tính một khí (N₂, O₂ hoặc CO₂); slide 12 (phần thêm, nếu có mạng): yêu cầu ghi dự đoán trước khi đun nóng khí trong mô phỏng và xem video. GV hướng dẫn ví dụ slide 16 (nhấn mạnh đổi °C sang K, M sang kg/mol); giao bài slide 13–17 theo cặp (mỗi bài 2–3 phút); tổ chức trắc nghiệm (slide 18, 5 phút) và đúng/sai (slide 19) bằng thẻ.",
      "en": "T gives Worksheet 2 to pairs (slide 14, 8 minutes): write pV from (12.2), write pV = nRT with N = n·N_A, and compare; slide 15: T asks “At the same temperature, do light or heavy molecules move faster?”; slide 11: each group calculates for one gas (N₂, O₂ or CO₂); slide 12 (extra, if there is Internet): Ss write a prediction before T heats the gas in the simulation and shows the video. T guides the worked example on slide 16 (stressing °C to K and M in kg/mol); Ss solve the problems on slides 13–17 in pairs (2–3 minutes each); T runs the multiple-choice questions (slide 18, 5 minutes) and the true-or-false statements (slide 19) with cards.",
      "noi": [
       [
        "Compare the two expressions for p V. What do you get?",
        "So sánh hai biểu thức của pV. Em được gì?"
       ],
       [
        "At the same temperature, do light molecules or heavy molecules move faster?",
        "Ở cùng nhiệt độ, phân tử nhẹ hay phân tử nặng chuyển động nhanh hơn?"
       ],
       [
        "Remember to convert the molar mass to kilograms per mole.",
        "Nhớ đổi khối lượng mol sang kg/mol."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh biến đổi, dùng máy tính cầm tay tính k = 8,31/6,02·10²³; nhóm tính m = M/N_A và √(3kT/m); quan sát mô phỏng (giữ V không đổi, đun nóng; tăng gấp đôi số hạt; màn hình Energy) và video bi chuyển động trên trạm vũ trụ. Học sinh giải vào vở bằng máy tính cầm tay, so kết quả với bạn bên cạnh; cả lớp giơ thẻ đáp án sau 15 giây mỗi câu.",
      "en": "Ss rearrange the equations and use a calculator to find k = 8.31/(6.02 × 10²³); the groups calculate m = M/N_A and √(3kT/m); they watch the simulation (constant V and heating; doubling the number of particles; the Energy screen) and the video of balls moving on the space station. Ss solve the problems in their notebooks with calculators and compare answers with a partner; the class holds up answer cards after 15 seconds for each question.",
      "noi": [
       [
        "Divide R by the Avogadro constant. What value do you get?",
        "Chia R cho hằng số Avogadro. Em được giá trị nào?"
       ],
       [
        "Compare your answer with your partner.",
        "So đáp số với bạn bên cạnh."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một học sinh lên bảng trình bày Phiếu 2; ba nhóm điền kết quả vào bảng slide 11; cả lớp so sánh dự đoán với số chỉ áp kế, nhiệt kế trong mô phỏng. Học sinh lên bảng trình bày bài ở slide 13–17; học sinh chọn sai giải thích lại câu sai bằng công thức.",
      "en": "One S presents Worksheet 2 on the board; three groups fill in the table on slide 11; the class compares their predictions with the pressure and temperature readings in the simulation. Ss present the problems on slides 13–17 on the board; Ss with a wrong choice explain the correct answer with a formula.",
      "noi": [
       [
        "Which gas has the highest root-mean-square speed? Why?",
        "Khí nào có tốc độ căn quân phương lớn nhất? Vì sao?"
       ],
       [
        "Show me your answer cards. Can you explain it with a formula?",
        "Giơ thẻ đáp án. Em giải thích bằng công thức được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: Ēđ = (3/2)kT, k = R/N_A ≈ 1,38·10⁻²³ J/K; nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử; cùng T thì Ēđ như nhau, √⟨v²⟩ tỉ lệ nghịch với √m; đẳng tích thì p ~ T. Không có mạng thì bỏ slide 12, dùng hình slide 15. GV sửa lỗi thường gặp: quên đổi sang kelvin, dùng M theo g/mol khi tính tốc độ, nhầm √⟨v²⟩ ~ √T với ~ T, dùng p₁V₁/T₁ = p₂V₂/T₂ khi lượng khí thay đổi. Hết giờ thì chuyển slide 19 sang đầu tiết 3.",
      "en": "T finalises: Ēk = (3/2)kT, k = R/N_A ≈ 1.38 × 10⁻²³ J/K; the absolute temperature is a measure of the average kinetic energy of the molecules; at the same T all gases have the same Ēk, and √⟨v²⟩ is inversely proportional to √m; at constant volume p ∝ T. Without Internet, T skips slide 12 and uses the figure on slide 15. T corrects common mistakes: forgetting to convert to kelvins, using M in g/mol when calculating speeds, confusing √⟨v²⟩ ∝ √T with ∝ T, and using p₁V₁/T₁ = p₂V₂/T₂ when the amount of gas changes. If time runs out, slide 19 moves to the start of period 3.",
      "noi": [
       [
        "The average translational kinetic energy is directly proportional to the absolute temperature.",
        "Động năng tịnh tiến trung bình tỉ lệ thuận với nhiệt độ tuyệt đối."
       ],
       [
        "Be careful: the root-mean-square speed is proportional to the square root of T, not to T.",
        "Cẩn thận: tốc độ căn quân phương tỉ lệ với căn bậc hai của T, không phải với T."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (24 phút)",
     "en": "Activity 3. Practice (24 min)"
    },
    "slide": [
     17,
     23
    ],
    "tiet": 2,
    "phut": 24,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Vận dụng Ēđ = (3/2)kT, √⟨v²⟩ = √(3kT/m), p = μkT, pV = (m/M)RT giải bài tập; củng cố kiến thức bằng trắc nghiệm, đúng/sai. Đánh giá dữ liệu từ mô phỏng va chạm phân tử (1.2.NC1b); dùng bảng tính/mô phỏng kiểm chứng hệ thức áp suất và quan hệ với T (5.3.NC1a); thiết kế infographic (3.1.NC1a); hiểu cách AI đi từ dữ liệu từng hạt đến đại lượng thống kê, phân tích hệ thống đầu vào – mô hình – đầu ra (NLc, NLd). Ôn tập các công thức và khái niệm của bài; luyện nói tiếng Anh.",
     "en": "Use Ēk = (3/2)kT, √⟨v²⟩ = √(3kT/m), p = μkT and pV = (m/M)RT in problems; check understanding with multiple choice and true/false. Evaluate simulation data; use a spreadsheet to check the pressure formula and its link with T; design an infographic; understand how AI goes from particle data to statistics; analyse input – model – output. Review the formulas and ideas of the lesson; practise speaking English."
    },
    "noiDung": {
     "vi": "Ví dụ Ēđ ở 27 °C và √⟨v²⟩ của O₂; p = μkT và μ ở điều kiện tiêu chuẩn; bài bóng thám không H₂; 3 câu trắc nghiệm; 8 câu đúng/sai. Bảng tính 5 tốc độ N₂ (500 m/s; ⟨v²⟩ = 2,7·10⁵ m²/s²; Ēđ ≈ 6,28·10⁻²¹ J; T ≈ 303 K; p ≈ 1,05·10⁵ Pa); thử nhân tốc độ với √2; bảng đầu vào – mô hình – đầu ra; kiểm tra hình 3D do AI tạo; dàn ý infographic “Vì sao chất khí có áp suất?”. 7 hộp: mật độ μ, Ēđ ở 0 °C, hộp may mắn, đun nóng đẳng tích, hằng số Boltzmann, phân tử nhanh nhất, đọc công thức bằng tiếng Anh.",
     "en": "Ēk at 27 °C and √⟨v²⟩ of O₂; p = μkT and μ at standard conditions; the H₂ weather balloon; 3 multiple-choice questions; 8 true/false statements. A 5-speed spreadsheet for N₂; multiply the speeds by √2; the input – model – output table; checking an AI 3D picture; planning the infographic “Why do gases have pressure?”. Seven boxes: μ, Ēk at 0 °C, a lucky box, heating at constant volume, the Boltzmann constant, the fastest molecule, reading a formula aloud."
    },
    "sanPham": {
     "vi": "Lời giải: 6,21·10⁻²¹ J; 483 m/s; 2,69·10²⁵ phân tử/m³; 16 g và 32 g; đáp án trắc nghiệm, đúng/sai. Bảng tính của nhóm; một câu nhận xét về độ tin cậy dữ liệu; nhận xét đúng/sai về hình AI; dàn ý infographic trên giấy. Câu trả lời của các đội; bảng điểm.",
     "en": "Answers: 6.21 × 10⁻²¹ J; 483 m/s; 2.69 × 10²⁵ molecules/m³; 16 g and 32 g; quiz answers. Each group's spreadsheet; one sentence on data reliability; comments on the AI picture; an infographic plan on paper. Team answers; the score board."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn ví dụ slide 16 (nhấn mạnh đổi °C sang K, M sang kg/mol); giao bài slide 13–17 theo cặp (mỗi bài 2–3 phút); tổ chức trắc nghiệm (slide 18, 5 phút) và đúng/sai (slide 19) bằng thẻ. GV giao nhóm nhập 5 tốc độ vào bảng tính và tính các đại lượng (slide 20, 10 phút); chiếu bảng hệ thống mô phỏng và 1–2 hình AI chuẩn bị sẵn (slide 21); giao phác thảo infographic 5 phút (slide 22). GV chia 4 đội, phổ biến luật hộp quà (slide 23): mỗi đội chọn một hộp, bàn 10 giây; trả lời tiếng Anh 2 điểm, tiếng Việt 1 điểm.",
      "en": "T guides the worked example on slide 16 (stressing °C to K and M in kg/mol); Ss solve the problems on slides 13–17 in pairs (2–3 minutes each); T runs the multiple-choice questions (slide 18, 5 minutes) and the true-or-false statements (slide 19) with cards. T asks the groups to enter 5 speeds in a spreadsheet and calculate the quantities (slide 20, 10 minutes); T shows the simulation system table and 1–2 prepared AI pictures (slide 21); Ss sketch an infographic in 5 minutes (slide 22). T divides the class into 4 teams and explains the mystery-box rules (slide 23): each team chooses a box and discusses for 10 seconds; an answer in English scores 2 points, in Vietnamese 1 point.",
      "noi": [
       [
        "Remember to convert the molar mass to kilograms per mole.",
        "Nhớ đổi khối lượng mol sang kg/mol."
       ],
       [
        "Type the five speeds into the spreadsheet and use the AVERAGE function.",
        "Nhập năm tốc độ vào bảng tính và dùng hàm AVERAGE."
       ],
       [
        "Each team chooses a box. You have ten seconds to discuss.",
        "Mỗi đội chọn một hộp. Các em có mười giây thảo luận."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải vào vở bằng máy tính cầm tay, so kết quả với bạn bên cạnh; cả lớp giơ thẻ đáp án sau 15 giây mỗi câu. Nhóm nhập công thức =AVERAGE, tính Ēđ, T, p; thử nhân tốc độ với √2; chỉ ra đầu vào/đầu ra; tìm chỗ sai trong hình AI (ví dụ phân tử khí xếp sát nhau); phác thảo infographic. Các đội chọn hộp, thảo luận, trả lời và giải thích bằng công thức.",
      "en": "Ss solve the problems in their notebooks with calculators and compare answers with a partner; the class holds up answer cards after 15 seconds for each question. The groups enter =AVERAGE and calculate Ēk, T and p; they multiply the speeds by √2; they name the inputs and outputs; they find the mistake in the AI picture (for example, gas molecules packed close together); they sketch the infographic. The teams choose boxes, discuss, answer and explain with formulas.",
      "noi": [
       [
        "Compare your answer with your partner.",
        "So đáp số với bạn bên cạnh."
       ],
       [
        "What is wrong with this AI picture of a gas?",
        "Hình chất khí do AI tạo này sai ở đâu?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh lên bảng trình bày bài ở slide 13–17; học sinh chọn sai giải thích lại câu sai bằng công thức. Nhóm giơ màn hình bảng tính, đọc T và p; nêu câu nhận xét về độ tin cậy; 1–2 nhóm trình bày nhận xét hình AI. Đại diện đội trả lời; đội khác bổ sung nếu sai.",
      "en": "Ss present the problems on slides 13–17 on the board; Ss with a wrong choice explain the correct answer with a formula. The groups show their spreadsheets and read out T and p; they give one sentence on the reliability of the data; 1–2 groups present their comments on the AI picture. Team representatives answer; other teams correct a wrong answer.",
      "noi": [
       [
        "Show me your answer cards. Can you explain it with a formula?",
        "Giơ thẻ đáp án. Em giải thích bằng công thức được không?"
       ],
       [
        "Are five molecules enough? Why not?",
        "Năm phân tử có đủ không? Vì sao?"
       ],
       [
        "Can another team correct it?",
        "Đội khác sửa giúp được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: quên đổi sang kelvin, dùng M theo g/mol khi tính tốc độ, nhầm √⟨v²⟩ ~ √T với ~ T, dùng p₁V₁/T₁ = p₂V₂/T₂ khi lượng khí thay đổi. Hết giờ thì chuyển slide 19 sang đầu tiết 3. GV chốt: 5 phân tử là quá ít, khí thật có khoảng 10²⁵ phân tử/m³ nên cần thống kê; ⟨v²⟩ tăng 2 lần thì T, p tăng 2 lần; luôn kiểm tra kết quả của máy tính/AI bằng định luật vật lí. Infographic hoàn thành ở nhà. Lớp không có máy thì làm bằng máy tính cầm tay. GV chốt đáp án từng hộp (ví dụ Ēđ ở 273 K ≈ 5,65·10⁻²¹ J), công bố đội thắng.",
      "en": "T corrects common mistakes: forgetting to convert to kelvins, using M in g/mol when calculating speeds, confusing √⟨v²⟩ ∝ √T with ∝ T, and using p₁V₁/T₁ = p₂V₂/T₂ when the amount of gas changes. If time runs out, slide 19 moves to the start of period 3. T concludes: 5 molecules are far too few – a real gas has about 10²⁵ molecules per m³, so we need statistics; when ⟨v²⟩ doubles, T and p double; always check computer or AI results with physical laws. Ss finish the infographic at home. Classes without computers use calculators. T confirms the answer to each box (for example, Ēk at 273 K ≈ 5.65 × 10⁻²¹ J) and announces the winning team.",
      "noi": [
       [
        "Be careful: the root-mean-square speed is proportional to the square root of T, not to T.",
        "Cẩn thận: tốc độ căn quân phương tỉ lệ với căn bậc hai của T, không phải với T."
       ],
       [
        "A real gas has about ten to the twenty-five molecules per cubic metre, so we need statistics.",
        "Khí thật có khoảng 10²⁵ phân tử trong một mét khối, nên cần thống kê."
       ],
       [
        "Congratulations! Team three wins.",
        "Chúc mừng! Đội ba thắng."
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
     24,
     28
    ],
    "tiet": 2,
    "phut": 6,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng mô hình động học phân tử giải thích các hiện tượng thực tế liên quan đến áp suất và nhiệt độ chất khí. Hệ thống kiến thức và từ vựng; giao sản phẩm số (infographic) và chuẩn bị Bài 13.",
     "en": "Use the kinetic model to explain everyday facts about gas pressure and temperature. Sum up knowledge and vocabulary; give the digital product (infographic) and the preparation for Lesson 13."
    },
    "noiDung": {
     "vi": "Săm xe để ngoài nắng dễ nổ; bơm xe đạp (định luật Boyle và phương trình Clapeyron); nhiệt độ là gì; bình xịt trong ô tô nóng. Trò chơi ghép thẻ Anh – Việt; ba công thức chính; nhiệm vụ về nhà (Sách bài tập, infographic, bảng tính 10 tốc độ, ôn Bài 8–11).",
     "en": "A tyre in the sun; pumping a bicycle tyre; what temperature is; a spray can in a hot car. Matching cards; the three main formulas; homework (workbook, infographic, a 10-speed spreadsheet, review Lessons 8–11)."
    },
    "sanPham": {
     "vi": "Lời giải thích của các nhóm (dùng chuỗi T tăng ⇒ Ēđ tăng ⇒ va chạm mạnh hơn ⇒ p tăng). Kết quả ghép thẻ; học sinh viết lại ba công thức; ghi nhiệm vụ về nhà.",
     "en": "Group explanations (T rises ⇒ Ēk rises ⇒ harder hits ⇒ p rises). Matching results; the three formulas written from memory; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chia mỗi nhóm một hiện tượng (slide 24), yêu cầu giải thích bằng một chuỗi suy luận ngắn, có một câu tiếng Anh. GV tổ chức ghép thẻ để kiểm tra nhanh từ vựng (slide 25), yêu cầu viết lại ba công thức không nhìn sách (slide 26), giao nhiệm vụ về nhà (slide 27) kèm tiêu chí chấm infographic; giao phiếu ra lớp.",
      "en": "T gives each group one phenomenon (slide 24) and asks them to explain it with a short chain of reasoning, including one English sentence. T runs the card-matching game as a quick vocabulary check (slide 25), asks Ss to write the three formulas without looking at the book (slide 26), gives the homework (slide 27) with the infographic criteria and gives out the exit ticket.",
      "noi": [
       [
        "Explain it in a chain: T increases, so … , so … .",
        "Giải thích theo chuỗi: T tăng, nên …, nên … ."
       ],
       [
        "Let's check the key words. Match the English words with their meanings.",
        "Cùng kiểm tra từ khoá. Ghép từ tiếng Anh với nghĩa."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm thảo luận 2 phút, viết chuỗi suy luận lên bảng phụ. Mỗi đội cử một bạn lên ghép thẻ; cả lớp đọc to thuật ngữ tiếng Anh; viết công thức vào vở; học sinh viết phiếu ra lớp.",
      "en": "The groups discuss for 2 minutes and write their chain of reasoning on a mini-board. Each team sends one S to match the cards; the class reads the English terms aloud; Ss write the formulas in their notebooks and complete the exit ticket.",
      "noi": [
       [
        "Close your books and write the three formulas.",
        "Gấp sách lại và viết ba công thức."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm trình bày; lớp nhận xét. Đội nhanh và đúng nhất được khen; 1–2 học sinh đọc ba công thức bằng tiếng Anh; nộp phiếu ra lớp.",
      "en": "Group representatives present; the class comments. The fastest correct team is praised; 1–2 Ss read the three formulas aloud in English; Ss hand in the exit ticket.",
      "noi": [
       [
        "When the tyre gets hot, the molecules move faster and hit the wall harder, so the pressure rises.",
        "Khi săm nóng lên, phân tử chuyển động nhanh hơn, va vào thành mạnh hơn nên áp suất tăng."
       ],
       [
        "Read the formula aloud: E k bar equals three over two k T.",
        "Đọc to công thức: Ēđ bằng ba phần hai kT."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: nhiệt độ tuyệt đối là số đo động năng trung bình của chuyển động nhiệt phân tử; nhắc an toàn với bình khí nén, bình xịt. GV tổng kết bài, nhắc hạn nộp infographic và chuẩn bị Bài 13; chào lớp (slide 28).",
      "en": "T concludes: the absolute temperature is a measure of the average kinetic energy of the thermal motion of molecules; T reminds Ss about safety with compressed gas cylinders and spray cans. T sums up the lesson, reminds Ss of the infographic deadline and asks them to prepare Lesson 13; T says goodbye (slide 28).",
      "noi": [
       [
        "Never leave a spray can in a hot car.",
        "Không bao giờ để bình xịt trong ô tô nóng."
       ],
       [
        "To sum up, gas pressure comes from molecular collisions, and temperature measures the average kinetic energy of the molecules.",
        "Tóm lại, áp suất khí do va chạm của phân tử, còn nhiệt độ là số đo động năng trung bình của phân tử."
       ],
       [
        "See you next time.",
        "Hẹn gặp lại."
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
    "vi": "Bài 12. Áp suất khí theo mô hình động học phân tử. Quan hệ giữa động năng phân tử và nhiệt độ",
    "en": "Lesson 12. Gas pressure in the kinetic molecular model. Molecular kinetic energy and temperature"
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
      "vi": "Thời lượng: 2 tiết · Tuần 15–16 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Weeks 15–16 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Lesson 12.",
     "Chào cả lớp. Hôm nay chúng ta bắt đầu Bài 12."
    ],
    [
     "We use the moving molecules to explain gas pressure.",
     "Ta dùng chuyển động của phân tử để giải thích áp suất chất khí."
    ],
    [
     "Then we find what temperature really means for molecules.",
     "Sau đó ta tìm hiểu nhiệt độ thực sự có ý nghĩa gì đối với phân tử."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 48, please.",
     "Các em mở sách trang 48."
    ],
    [
     "Work in groups of four today.",
     "Hôm nay các em làm việc theo nhóm bốn bạn."
    ]
   ],
   "tu": [
    [
     "kinetic molecular model",
     "/kɪˈnetɪk məˈlekjələ ˈmɒdl/",
     "mô hình động học phân tử"
    ],
    [
     "gas pressure",
     "/ɡæs ˈpreʃə(r)/",
     "áp suất chất khí"
    ],
    [
     "molecule",
     "/ˈmɒlɪkjuːl/",
     "phân tử"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 3 tiết (Phụ lục III: tuần 15–16, dạy tại lớp học; thiết bị: ti vi, máy tính). Tiết 1: từ vựng, khởi động (ô chữ là phần thêm), I. Áp suất khí theo mô hình động học phân tử (slide 2–10). Tiết 2: II. Quan hệ giữa động năng phân tử và nhiệt độ, thí nghiệm (slide 12, phần thêm), ví dụ, luyện tập (slide 14–19). Tiết 3: hoạt động năng lực số/AI, trò chơi, vận dụng, củng cố, tổng kết (slide 20–28). Bài soạn gộp hai bộ PowerPoint: KGV (phiếu học tập 1, 2; câu hỏi; trắc nghiệm) và PPTVL 12 (.ppt cũ – đã tự trích chữ: hoạt động 1–3, bình lập phương ABCD, bài tập vận dụng). Trang SGK đã đối chiếu: Bài 12 SGK tr.48–50 (câu hỏi mục I tr.49, mục II tr.50)."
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
       "vi": "**Kiến thức:** Giải thích được chuyển động của các phân tử ảnh hưởng thế nào đến áp suất tác dụng lên thành bình.",
       "en": "**Knowledge:** Explain how the motion of molecules causes the pressure on the container walls."
      },
      {
       "vi": "**Kiến thức:** Từ mô hình va chạm một chiều, mở rộng ra ba chiều để rút ra hệ thức p = (1/3)μm⟨v²⟩ (μ là số phân tử trong một đơn vị thể tích).",
       "en": "**Knowledge:** Start from a one-dimensional collision model, extend it to three dimensions and derive p = (1/3)μm⟨v²⟩ (μ is the number of molecules per unit volume)."
      },
      {
       "vi": "**Kiến thức:** Nêu được hằng số Boltzmann k = R/N_A; so sánh với pV = nRT để rút ra động năng tịnh tiến trung bình của phân tử tỉ lệ thuận với nhiệt độ tuyệt đối T.",
       "en": "**Knowledge:** State the Boltzmann constant k = R/N_A; compare with pV = nRT to show that the average translational kinetic energy of a molecule is proportional to the absolute temperature T."
      },
      {
       "vi": "**Năng lực:** Vận dụng giải bài tập, giải thích các vấn đề thực tế về áp suất và nhiệt độ chất khí.",
       "en": "**Skills:** Solve problems and explain everyday facts about gas pressure and temperature."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, tự giác tìm tài liệu; có trách nhiệm trong nhóm; trung thực khi ghi chép, thảo luận.",
       "en": "**Attitudes:** Study hard and find materials yourself; be responsible in your group; take notes and discuss honestly."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Áp suất khí theo mô hình động học phân tử · II. Quan hệ giữa động năng phân tử và nhiệt độ",
      "en": "Outline: I. Gas pressure in the kinetic molecular model · II. Molecular kinetic energy and temperature"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "We will build a formula for gas pressure from molecules hitting the walls.",
     "Ta sẽ xây dựng công thức áp suất khí từ việc phân tử va vào thành bình."
    ],
    [
     "Then we link the energy of molecules with temperature.",
     "Sau đó ta liên hệ năng lượng của phân tử với nhiệt độ."
    ]
   ],
   "hoiGV": [
    [
     "What causes gas pressure: molecules hitting the walls or molecules attracting the walls?",
     "Nguyên nhân gây áp suất khí: phân tử va vào thành bình hay phân tử hút thành bình?",
     "Molecules hitting the walls (phân tử va chạm vào thành bình)."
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
     "translational kinetic energy",
     "/trænzˈleɪʃənl kɪˈnetɪk ˈenədʒi/",
     "động năng tịnh tiến"
    ],
    [
     "Boltzmann constant",
     "/ˈbɒltsmən ˈkɒnstənt/",
     "hằng số Boltzmann"
    ],
    [
     "wall",
     "/wɔːl/",
     "thành bình"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I. Phụ lục ghi mật độ phân tử là “n”; SGK và hai bộ PowerPoint dùng μ – bài giảng dùng μ để không nhầm với số mol n."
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
         "vi": "1.2.NC1b",
         "en": "1.2.NC1b"
        },
        {
         "vi": "Đánh giá dữ liệu từ mô phỏng va chạm phân tử để phân tích chuyển động phân tử ảnh hưởng thế nào đến áp suất.",
         "en": "Evaluate data from a molecular collision simulation to analyse how molecular motion affects pressure."
        }
       ],
       [
        {
         "vi": "5.3.NC1a",
         "en": "5.3.NC1a"
        },
        {
         "vi": "Dùng công cụ số (bảng tính, mô phỏng) xây dựng hoặc sử dụng mô hình va chạm để kiểm chứng hệ thức áp suất và quan hệ với T.",
         "en": "Use digital tools (spreadsheet, simulation) to build or use a collision model and check the pressure formula and its link with T."
        }
       ],
       [
        {
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Thiết kế sản phẩm số (infographic) mô tả va chạm phân tử và giải thích hằng số Boltzmann.",
         "en": "Design a digital product (an infographic) that shows molecular collisions and explains the Boltzmann constant."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu cách AI xử lí dữ liệu vị trí, vận tốc của rất nhiều phân tử để xây dựng mô hình áp suất thống kê; dùng mô phỏng 3D hình dung quan hệ động năng – nhiệt độ.",
         "en": "Understand how AI handles position and velocity data of huge numbers of molecules to build a statistical pressure model; use 3D simulations to picture the energy – temperature link."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Phân tích hệ thống mô phỏng: đầu vào (vận tốc hạt) → mô hình (động năng tịnh tiến) → đầu ra (áp suất lên thành bình).",
         "en": "Analyse a simulation system: input (particle velocities) → model (translational kinetic energy) → output (pressure on the wall)."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: dùng AI để trực quan hoá đối tượng vi mô (phân tử) và hiểu cách đi từ dữ liệu từng hạt đến các đại lượng thống kê vĩ mô (p, T).",
      "en": "AI goal: use AI to visualise tiny objects (molecules) and understand how data about single particles becomes large-scale statistical quantities (p, T)."
     }
    }
   ],
   "giang": [
    [
     "We cannot see molecules, so we use models and simulations.",
     "Ta không nhìn thấy phân tử nên ta dùng mô hình và mô phỏng."
    ],
    [
     "A computer can follow many particles and compute averages.",
     "Máy tính có thể theo dõi nhiều hạt và tính giá trị trung bình."
    ],
    [
     "You will also make an infographic about this lesson.",
     "Các em cũng sẽ làm một infographic về bài học."
    ]
   ],
   "hoiGV": [
    [
     "Can we measure the speed of one gas molecule in class?",
     "Trên lớp ta có đo được tốc độ của một phân tử khí không?",
     "No, we use models and averages (không, ta dùng mô hình và giá trị trung bình)."
    ]
   ],
   "tu": [
    [
     "statistical",
     "/stəˈtɪstɪkl/",
     "thống kê"
    ],
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ],
    [
     "visualise",
     "/ˈvɪʒuəlaɪz/",
     "trực quan hoá"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể: thí nghiệm mô phỏng (slide 12), tiết 3 (slide 20–22) và nhiệm vụ về nhà."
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
        "kinetic theory of gases",
        "thuyết động học phân tử chất khí",
        "The kinetic theory of gases explains the macroscopic properties of gases, such as pressure, by considering the motion of their molecules."
       ],
       [
        "ideal gas",
        "khí lí tưởng",
        "We assume that an ideal gas obeys the equation of state perfectly at all temperatures and pressures."
       ],
       [
        "average translational kinetic energy",
        "động năng tịnh tiến trung bình",
        "Heating a gas increases the average translational kinetic energy of its molecules."
       ],
       [
        "Avogadro constant",
        "hằng số Avogadro",
        "The Avogadro constant (N_A) is the number of particles in exactly one mole of a substance."
       ],
       [
        "Boltzmann constant",
        "hằng số Boltzmann",
        "The Boltzmann constant (k) is equal to the molar gas constant divided by the Avogadro constant."
       ],
       [
        "root-mean-square speed",
        "tốc độ căn quân phương",
        "The root-mean-square speed of gas molecules is the square root of the mean square speed."
       ],
       [
        "number density",
        "mật độ phân tử",
        "Number density is the number of gas molecules per unit volume of the container."
       ],
       [
        "momentum",
        "động lượng",
        "When a molecule collides with a wall and rebounds, its change in momentum results in a force on the wall."
       ],
       [
        "collision",
        "sự va chạm",
        "The kinetic model assumes that every collision between the molecules and the container walls is perfectly elastic."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Áp suất khí là do các phân tử va chạm vào thành bình.”",
       "en": "Useful language: “The pressure of a gas is caused by molecules colliding with the walls of the container.”"
      },
      {
       "vi": "Mẫu câu: “Ēđ bằng ba phần hai k T: động năng tịnh tiến trung bình tỉ lệ thuận với nhiệt độ tuyệt đối.”",
       "en": "Useful language: “E k bar equals three over two k T: the average translational kinetic energy is directly proportional to the absolute temperature.”"
      },
      {
       "vi": "Mẫu câu: “Khi nhiệt độ tăng, phân tử chuyển động nhanh hơn nên áp suất tăng.”",
       "en": "Useful language: “When the temperature rises, the molecules move faster, so the pressure increases.”"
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
     "Listen and repeat: average translational kinetic energy, Boltzmann constant, root-mean-square speed.",
     "Nghe và nhắc lại: average translational kinetic energy, Boltzmann constant, root-mean-square speed."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “mật độ phân tử”?",
     "Từ nào có nghĩa là “mật độ phân tử”?",
     "Number density."
    ],
    [
     "What happens to the momentum of a molecule when it rebounds from a wall?",
     "Động lượng của phân tử thay đổi thế nào khi nó bật lại từ thành bình?",
     "It changes direction, so it changes (đổi chiều, nên động lượng thay đổi)."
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
     "translational",
     "/trænzˈleɪʃənl/",
     "tịnh tiến"
    ],
    [
     "Avogadro",
     "/ˌævəˈɡɑːdrəʊ/",
     "Avogadro"
    ],
    [
     "Boltzmann",
     "/ˈbɒltsmən/",
     "Boltzmann"
    ],
    [
     "root-mean-square",
     "/ˌruːt miːn ˈskweə/",
     "căn quân phương"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (translational, Boltzmann, root-mean-square); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt 3 tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 25: number density, average translational kinetic energy, Boltzmann constant, Avogadro constant). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Tài liệu dùng “kinetic theory of gases” và kí hiệu ⟨c²⟩; các slide của bài dùng “kinetic molecular model” và ⟨v²⟩ (theo SGK) – cùng nghĩa, nói cho học sinh biết cả hai. Từ khoá lấy đúng bảng từ vựng Lesson 12.12 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Phân tử nhỏ bé gây áp suất lớn như thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how do tiny molecules cause large pressures?"
   },
   "tieu": {
    "vi": "Áp suất khí phụ thuộc vào gì?",
    "en": "What does gas pressure depend on?"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu hỏi:** Áp suất khí phụ thuộc như thế nào vào các đại lượng đặc trưng sau của phân tử: khối lượng phân tử, tốc độ chuyển động của phân tử, mật độ phân tử, lực liên kết phân tử?",
      "en": "**Question:** How does gas pressure depend on these molecular quantities: the mass of a molecule, the speed of molecules, the number of molecules per unit volume, the forces between molecules?"
     }
    },
    {
     "ds": [
      {
       "vi": "Phân tử chuyển động càng nhanh → va đập vào thành bình càng mạnh → áp suất càng lớn.",
       "en": "Faster molecules → harder hits on the wall → higher pressure."
      },
      {
       "vi": "Khối lượng phân tử càng lớn, số phân tử trong một đơn vị thể tích càng nhiều → va đập càng mạnh, càng nhiều → áp suất càng lớn.",
       "en": "Heavier molecules and more molecules per unit volume → harder and more frequent hits → higher pressure."
      },
      {
       "vi": "Lực liên kết phân tử: với khí lí tưởng được bỏ qua (phân tử chỉ tương tác khi va chạm).",
       "en": "Intermolecular forces: ignored for an ideal gas (molecules interact only when they collide)."
      }
     ]
    },
    {
     "p": {
      "vi": "Ôn nhanh: viết phương trình Clapeyron và nêu điều kiện tiêu chuẩn.",
      "en": "Quick review: write the Clapeyron equation and state the standard conditions."
     }
    }
   ],
   "giang": [
    [
     "Think about a ball hitting a wall. A faster or heavier ball pushes harder.",
     "Hãy nghĩ tới quả bóng đập vào tường. Bóng nhanh hơn hoặc nặng hơn thì đẩy mạnh hơn."
    ],
    [
     "Gas molecules hit the wall billions of times every second.",
     "Các phân tử khí va vào thành bình hàng tỉ lần mỗi giây."
    ],
    [
     "Make a guess in your group. We will check it with a formula.",
     "Nhóm em hãy dự đoán. Ta sẽ kiểm tra bằng công thức."
    ]
   ],
   "hoiGV": [
    [
     "What is the Clapeyron equation?",
     "Phương trình Clapeyron là gì?",
     "pV = nRT."
    ],
    [
     "Do the forces between molecules matter for an ideal gas?",
     "Lực liên kết phân tử có ảnh hưởng với khí lí tưởng không?",
     "No, they are ignored except during collisions (không, bỏ qua trừ khi va chạm)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for two minutes and write your guess.",
     "Thảo luận nhóm hai phút và ghi dự đoán."
    ]
   ],
   "tu": [
    [
     "collide",
     "/kəˈlaɪd/",
     "va chạm"
    ],
    [
     "density of molecules",
     "/ˈdensəti əv ˈmɒlɪkjuːlz/",
     "mật độ phân tử"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “KHỞI ĐỘNG” và phần gợi ý; phần ôn tập phương trình trạng thái, điều kiện tiêu chuẩn theo PowerPoint PPTVL 12 (slide đầu). Lưu dự đoán của các nhóm để đối chiếu ở slide 10."
  },
  {
   "them": true,
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Phân tử nhỏ bé gây áp suất lớn như thế nào?",
    "en": "Period 1 · Activity 1. Warm-up: how do tiny molecules cause large pressures?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "KINETIC",
      "hang": [
       {
        "dap": "KELVIN",
        "vt": 0,
        "goiY": {
         "vi": "Đơn vị của nhiệt độ tuyệt đối.",
         "en": "The unit of absolute temperature."
        }
       },
       {
        "dap": "IDEAL",
        "vt": 0,
        "goiY": {
         "vi": "Khí … : các phân tử coi như chất điểm, chỉ tương tác khi va chạm (5 chữ cái).",
         "en": "An … gas: molecules are like points and interact only when they collide (5 letters)."
        }
       },
       {
        "dap": "MOMENTUM",
        "vt": 4,
        "goiY": {
         "vi": "Động lượng, p = mv (Vật lí 10).",
         "en": "The quantity p = mv (Physics 10)."
        }
       },
       {
        "dap": "PRESSURE",
        "vt": 2,
        "goiY": {
         "vi": "Lực tác dụng lên một đơn vị diện tích.",
         "en": "Force per unit area."
        }
       },
       {
        "dap": "VELOCITY",
        "vt": 6,
        "goiY": {
         "vi": "Vận tốc (có hướng).",
         "en": "Speed in a given direction."
        }
       },
       {
        "dap": "COLLISION",
        "vt": 4,
        "goiY": {
         "vi": "Sự va chạm của phân tử với thành bình.",
         "en": "When a molecule hits the wall."
        }
       },
       {
        "dap": "CHARLES",
        "vt": 0,
        "goiY": {
         "vi": "Định luật V/T = hằng số khi p không đổi.",
         "en": "The law V/T = constant at constant p."
        }
       }
      ],
      "loiKet": {
       "vi": "KINETIC – (thuộc) chuyển động: động năng là kinetic energy!",
       "en": "KINETIC – about motion: kinetic energy!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword. There are seven rows.",
     "Chơi ô chữ nhé. Có bảy hàng ngang."
    ],
    [
     "Answer in English to get two points, in Vietnamese to get one point.",
     "Trả lời bằng tiếng Anh được hai điểm, bằng tiếng Việt được một điểm."
    ]
   ],
   "hoiGV": [
    [
     "What do you think the keyword is?",
     "Em đoán từ khoá là gì?",
     "KINETIC (động học, chuyển động)."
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
     "momentum",
     "/məˈmentəm/",
     "động lượng"
    ],
    [
     "kinetic",
     "/kɪˈnetɪk/",
     "thuộc về chuyển động"
    ]
   ],
   "meo": "Trò chơi ôn Vật lí 10 (động lượng, áp suất) và Bài 8–11 (không có trong PowerPoint). Nhắc học sinh: hôm nay sẽ dùng định lí biến thiên động lượng của lớp 10. Rà soát theo tài liệu tập huấn (13/12/2026): tiết 1 vốn đã đủ 45 phút, nên khi thêm slide từ vựng (slide 4, 4 phút) thì chuyển ô chữ thành phần thêm (them) – tiết 1 còn 44 phút; lớp làm nhanh có thể mở 2–3 hàng nếu dư giờ. Các từ MOMENTUM, COLLISION, IDEAL đã có trong bảng từ vựng."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra hệ thức áp suất chất khí",
    "en": "Period 1 · Activity 2.1. Deriving the gas pressure formula"
   },
   "tieu": {
    "vi": "I.1. Tác dụng của một phân tử khí lên thành bình",
    "en": "I.1. The push of one molecule on the wall"
   },
   "khoi": [
    {
     "hinh": "vl12-bai12/hop-lap-phuong.svg",
     "alt": "Bình lập phương cạnh ℓ, hệ trục Oxyz; phân tử khối lượng m chuyển động song song Ox tới va chạm đàn hồi với thành ABCD rồi bật ngược lại",
     "w": 800,
     "h": 400,
     "chu": {
      "vi": "N phân tử trong bình lập phương cạnh ℓ (V = ℓ³). Một phân tử khối lượng m chuyển động song song Ox với tốc độ v, va chạm đàn hồi với thành ABCD rồi bật ngược lại với cùng tốc độ.",
      "en": "N molecules in a cube of side ℓ (V = ℓ³). One molecule of mass m moves parallel to Ox at speed v, hits wall ABCD elastically and bounces back at the same speed."
     }
    },
    {
     "p": {
      "vi": "**Hoạt động 1:** Vì sao có thể coi chuyển động của phân tử trước và sau va chạm là thẳng đều? – Theo mô hình khí lí tưởng, giữa hai va chạm phân tử không chịu lực (bỏ qua lực liên kết và trọng lực), nên chuyển động thẳng đều; va chạm đàn hồi nên tốc độ không đổi.",
      "en": "**Activity 1:** Why can we treat the motion before and after the collision as uniform straight-line motion? – In the ideal gas model, a molecule feels no force between collisions (we ignore intermolecular forces and gravity), so it moves in a straight line at constant speed; the collision is elastic, so the speed stays the same."
     }
    }
   ],
   "giang": [
    [
     "Imagine N molecules in a cube with side l.",
     "Hãy tưởng tượng N phân tử trong một hình lập phương cạnh l."
    ],
    [
     "Look at one molecule. It moves along the x-axis and hits wall A B C D.",
     "Xét một phân tử. Nó chuyển động dọc trục x và va vào thành ABCD."
    ],
    [
     "The collision is elastic, so it bounces back with the same speed.",
     "Va chạm là đàn hồi nên nó bật ngược lại với cùng tốc độ."
    ]
   ],
   "hoiGV": [
    [
     "Between collisions, are there any forces on the molecule?",
     "Giữa hai lần va chạm, phân tử có chịu lực nào không?",
     "No (in the ideal gas model) – so it moves uniformly (không – nên chuyển động thẳng đều)."
    ],
    [
     "What does “elastic collision” mean?",
     "“Va chạm đàn hồi” nghĩa là gì?",
     "Kinetic energy is conserved, the speed is the same after the hit (động năng bảo toàn)."
    ]
   ],
   "lenh": [
    [
     "Look at the figure and name the wall the molecule hits.",
     "Nhìn hình và gọi tên thành bình mà phân tử va vào."
    ]
   ],
   "tu": [
    [
     "cube",
     "/kjuːb/",
     "hình lập phương"
    ],
    [
     "elastic collision",
     "/ɪˈlæstɪk kəˈlɪʒn/",
     "va chạm đàn hồi"
    ],
    [
     "bounce back",
     "/baʊns bæk/",
     "bật ngược lại"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — SGK tr.48, Hoạt động 1. Theo PowerPoint PPTVL 12 (mô hình bình lập phương, các mặt ABCD và EFOH, Hoạt động 1) và KGV (đề Phiếu học tập số 1). Hình vẽ lại theo mô tả. Lưu ý trả lời Hoạt động 1 của PPTVL 12 (“mỗi phân tử là hệ cô lập”) được viết lại cho rõ: giữa hai va chạm phân tử không chịu lực."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra hệ thức áp suất chất khí",
    "en": "Period 1 · Activity 2.1. Deriving the gas pressure formula"
   },
   "tieu": {
    "vi": "Phiếu học tập số 1: áp suất do một phân tử gây ra",
    "en": "Worksheet 1: the pressure from one molecule"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Bước",
           "en": "Step"
          },
          {
           "vi": "Đại lượng",
           "en": "Quantity"
          },
          {
           "vi": "Kết quả",
           "en": "Result"
          }
         ],
         "hang": [
          [
           {
            "vi": "1",
            "en": "1"
           },
           {
            "vi": "Động lượng trước / sau va chạm",
            "en": "Momentum before / after"
           },
           {
            "vi": "mv và −mv",
            "en": "mv and −mv"
           }
          ],
          [
           {
            "vi": "2",
            "en": "2"
           },
           {
            "vi": "Độ biến thiên động lượng của phân tử",
            "en": "Change in momentum of the molecule"
           },
           {
            "vi": "Δp = −mv − mv = −2mv",
            "en": "Δp = −mv − mv = −2mv"
           }
          ],
          [
           {
            "vi": "3",
            "en": "3"
           },
           {
            "vi": "Động lượng truyền cho thành bình",
            "en": "Momentum given to the wall"
           },
           {
            "vi": "2mv",
            "en": "2mv"
           }
          ],
          [
           {
            "vi": "4",
            "en": "4"
           },
           {
            "vi": "Thời gian giữa hai va chạm liên tiếp với ABCD",
            "en": "Time between two hits on ABCD"
           },
           {
            "vi": "Δt = 2ℓ/v",
            "en": "Δt = 2ℓ/v"
           }
          ],
          [
           {
            "vi": "5",
            "en": "5"
           },
           {
            "vi": "Lực trung bình lên thành (F = Δp/Δt)",
            "en": "Average force on the wall (F = Δp/Δt)"
           },
           {
            "vi": "F = 2mv/(2ℓ/v) = mv²/ℓ",
            "en": "F = 2mv/(2ℓ/v) = mv²/ℓ"
           }
          ],
          [
           {
            "vi": "6",
            "en": "6"
           },
           {
            "vi": "Diện tích thành ABCD",
            "en": "Area of wall ABCD"
           },
           {
            "vi": "S = ℓ²",
            "en": "S = ℓ²"
           }
          ],
          [
           {
            "vi": "7",
            "en": "7"
           },
           {
            "vi": "Áp suất do một phân tử (p = F/S)",
            "en": "Pressure from one molecule (p = F/S)"
           },
           {
            "vi": "**p₁ = mv²/ℓ³ = mv²/V**",
            "en": "**p₁ = mv²/ℓ³ = mv²/V**"
           }
          ]
         ]
        }
       }
      ],
      [
       {
        "hinh": "vl12-bai12/va-cham-dong-luong.svg",
        "alt": "Phân tử động lượng +mv tới thành ABCD, bật lại với −mv; độ biến thiên động lượng của phân tử −2mv, thành bình nhận +2mv",
        "w": 800,
        "h": 360,
        "chu": {
         "vi": "Chọn chiều dương Ox: p₁ = mv, p₂ = −mv ⇒ Δp = −2mv; theo định luật III Newton, thành bình nhận động lượng 2mv.",
         "en": "Take Ox as positive: p₁ = mv, p₂ = −mv ⇒ Δp = −2mv; by Newton's third law, the wall receives a momentum of 2mv."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Before the collision the momentum is m v. After it, minus m v.",
     "Trước va chạm động lượng là mv. Sau va chạm là âm mv."
    ],
    [
     "So the wall receives two m v in each hit.",
     "Vậy mỗi lần va chạm thành bình nhận được 2mv."
    ],
    [
     "The molecule goes to the other wall and back, a distance of two l, before it hits again.",
     "Phân tử đi tới thành đối diện rồi quay lại, quãng đường 2l, mới va chạm tiếp."
    ],
    [
     "Force is change in momentum over time. Pressure is force over area.",
     "Lực bằng độ biến thiên động lượng chia thời gian. Áp suất bằng lực chia diện tích."
    ]
   ],
   "hoiGV": [
    [
     "Why is the change in momentum 2mv, not zero?",
     "Vì sao độ biến thiên động lượng là 2mv chứ không phải bằng 0?",
     "Momentum is a vector; its direction is reversed (động lượng là vectơ, đổi chiều)."
    ],
    [
     "Why is the time between two hits 2ℓ/v?",
     "Vì sao thời gian giữa hai va chạm là 2ℓ/v?",
     "The molecule travels 2ℓ at speed v (phân tử đi quãng đường 2ℓ với tốc độ v)."
    ]
   ],
   "lenh": [
    [
     "Complete worksheet 1 in your group. You have six minutes.",
     "Hoàn thành phiếu học tập số 1 theo nhóm. Các em có sáu phút."
    ],
    [
     "Group one, present step 4 and step 5.",
     "Nhóm một trình bày bước 4 và bước 5."
    ]
   ],
   "tu": [
    [
     "change in momentum",
     "/tʃeɪndʒ ɪn məˈmentəm/",
     "độ biến thiên động lượng"
    ],
    [
     "average force",
     "/ˈævərɪdʒ fɔːs/",
     "lực trung bình"
    ],
    [
     "area",
     "/ˈeəriə/",
     "diện tích"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “PHIẾU HỌC TẬP SỐ 1” (7 câu, đáp án mvx, −mvx, −2mvx, 2mvx, …, ℓ²) và PPTVL 12, Hoạt động 2 (dùng xung lượng của lực – Vật lí 10). Chiếu bảng trống trước, học sinh điền rồi mới hiện cột kết quả."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra hệ thức áp suất chất khí",
    "en": "Period 1 · Activity 2.1. Deriving the gas pressure formula"
   },
   "tieu": {
    "vi": "I.2. Tác dụng của N phân tử khí lên thành bình",
    "en": "I.2. The push of N molecules on the wall"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "N rất lớn, phân tử chuyển động hỗn loạn ⇒ ba hướng Ox, Oy, Oz bình đẳng: coi như **N/3** phân tử chuyển động theo phương Ox (qua lại giữa EFOH và ABCD).",
          "en": "N is huge and the motion is random ⇒ the three directions Ox, Oy, Oz are equal: about **N/3** molecules move along Ox (between EFOH and ABCD)."
         },
         {
          "vi": "Tốc độ các phân tử khác nhau ⇒ thay v² bằng **trung bình của bình phương tốc độ**: ⟨v²⟩ = (v₁² + v₂² + … + v_N²)/N.",
          "en": "The molecules have different speeds ⇒ replace v² by the **mean square speed**: ⟨v²⟩ = (v₁² + v₂² + … + v_N²)/N."
         },
         {
          "vi": "p = (N/3) · m⟨v²⟩/V",
          "en": "p = (N/3) × m⟨v²⟩/V"
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl12-bai12/ba-phuong-n3.svg",
        "alt": "N phân tử chuyển động hỗn loạn; tính trung bình coi như N/3 phân tử chuyển động theo mỗi phương Ox, Oy, Oz",
        "w": 800,
        "h": 360,
        "chu": {
         "vi": "Chuyển động hỗn loạn ⇒ trung bình N/3 phân tử theo mỗi phương.",
         "en": "Random motion ⇒ on average N/3 molecules along each axis."
        }
       }
      ]
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**p = (1/3)μm⟨v²⟩** (12.1), với **μ = N/V** là mật độ phân tử (số phân tử trong một đơn vị thể tích).",
       "en": "**p = (1/3)μm⟨v²⟩** (12.1), where **μ = N/V** is the number of molecules per unit volume."
      },
      {
       "vi": "Với Ēđ = (1/2)m⟨v²⟩ là động năng tịnh tiến trung bình của phân tử: **p = (2/3)μĒđ** (12.2).",
       "en": "With Ēk = (1/2)m⟨v²⟩, the average translational kinetic energy of a molecule: **p = (2/3)μĒk** (12.2)."
      }
     ]
    },
    {
     "p": {
      "vi": "Kí hiệu: SGK viết dấu gạch ngang trên v² và trên Eđ; ở đây viết ⟨v²⟩ và Ēđ. Phụ lục gọi mật độ phân tử là n; SGK dùng μ (n là số mol).",
      "en": "Notation: the textbook puts a bar over v² and E; here we write ⟨v²⟩ and Ēk. The school plan calls the molecule density n; the textbook uses μ (n is the number of moles)."
     }
    }
   ],
   "giang": [
    [
     "There are N molecules moving in all directions. On average, one third move along each axis.",
     "Có N phân tử chuyển động theo mọi hướng. Trung bình một phần ba chuyển động theo mỗi trục."
    ],
    [
     "Speeds are different, so we use the mean of the squares of the speeds.",
     "Tốc độ khác nhau nên ta dùng trung bình của bình phương tốc độ."
    ],
    [
     "We get p equals one third mu m times the mean square speed.",
     "Ta được p bằng một phần ba μ m nhân trung bình bình phương tốc độ."
    ]
   ],
   "hoiGV": [
    [
     "Why do we divide N by 3?",
     "Vì sao chia N cho 3?",
     "Three directions are equally likely (ba hướng bình đẳng)."
    ],
    [
     "Is the mean square speed the same as the square of the mean speed?",
     "Trung bình của bình phương tốc độ có bằng bình phương của tốc độ trung bình không?",
     "No, in general ⟨v²⟩ is bigger (không, nói chung ⟨v²⟩ lớn hơn)."
    ]
   ],
   "lenh": [
    [
     "Copy formulas 12.1 and 12.2 into your notebook.",
     "Chép công thức 12.1 và 12.2 vào vở."
    ]
   ],
   "tu": [
    [
     "random motion",
     "/ˈrændəm ˈməʊʃn/",
     "chuyển động hỗn loạn"
    ],
    [
     "mean square speed",
     "/miːn skweə spiːd/",
     "trung bình của bình phương tốc độ"
    ],
    [
     "number density",
     "/ˈnʌmbə ˈdensəti/",
     "mật độ phân tử"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “THẢO LUẬN NHÓM – N phân tử” và “KẾT LUẬN” (công thức 12.1 với μ); PPTVL 12, mục “2. Tác dụng của N phân tử khí lên thành bình” (N/3, “trung bình của các bình phương tốc độ”, 12.2)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Rút ra hệ thức áp suất chất khí",
    "en": "Period 1 · Activity 2.1. Deriving the gas pressure formula"
   },
   "tieu": {
    "vi": "Câu hỏi: kiểm tra công thức áp suất",
    "en": "Questions: checking the pressure formula"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Chứng tỏ (12.1) phù hợp với định luật Boyle. – Từ (12.1): pV = (1/3)Nm⟨v²⟩ = (2/3)NĒđ. Khối lượng khí không đổi ⇒ N không đổi; nhiệt độ không đổi ⇒ Ēđ không đổi ⇒ **pV = hằng số**.",
      "en": "**Question 1.** Show that (12.1) agrees with Boyle's law. – From (12.1): pV = (1/3)Nm⟨v²⟩ = (2/3)NĒk. Fixed mass ⇒ N is constant; constant temperature ⇒ Ēk is constant ⇒ **pV = constant**."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** Vì sao p phụ thuộc μ và Ēđ? – μ càng lớn thì số phân tử va vào thành bình càng nhiều; Ēđ càng lớn thì mỗi phân tử va chạm càng mạnh ⇒ áp suất càng lớn.",
      "en": "**Question 2.** Why does p depend on μ and Ēk? – A bigger μ means more molecules hit the wall; a bigger Ēk means each hit is harder ⇒ higher pressure."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Giữ nguyên Ēđ, nếu mật độ phân tử tăng gấp đôi thì áp suất khí",
       "en": "If Ēk stays the same and the number of molecules per unit volume doubles, the gas pressure"
      },
      "chon": [
       {
        "vi": "tăng gấp đôi.",
        "en": "doubles."
       },
       {
        "vi": "tăng gấp bốn.",
        "en": "is multiplied by four."
       },
       {
        "vi": "không đổi.",
        "en": "does not change."
       },
       {
        "vi": "giảm một nửa.",
        "en": "halves."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "p = (2/3)μĒđ: p tỉ lệ thuận với μ.",
       "en": "p = (2/3)μĒk: p is proportional to μ."
      }
     }
    }
   ],
   "giang": [
    [
     "The formula must agree with experiments, like Boyle's law.",
     "Công thức phải phù hợp với thực nghiệm, như định luật Boyle."
    ],
    [
     "More molecules, more hits. Faster molecules, harder hits.",
     "Nhiều phân tử hơn, nhiều va chạm hơn. Phân tử nhanh hơn, va chạm mạnh hơn."
    ]
   ],
   "hoiGV": [
    [
     "Look back at your warm-up guess. Was it right?",
     "Xem lại dự đoán lúc khởi động. Có đúng không?",
     "Pressure depends on μ, m and ⟨v²⟩ (áp suất phụ thuộc μ, m và ⟨v²⟩)."
    ]
   ],
   "lenh": [
    [
     "Answer the two questions in pairs. Then show your answer card.",
     "Trả lời hai câu hỏi theo cặp. Sau đó giơ thẻ đáp án."
    ]
   ],
   "tu": [
    [
     "agree with",
     "/əˈɡriː wɪð/",
     "phù hợp với"
    ],
    [
     "experiment",
     "/ɪkˈsperɪmənt/",
     "thực nghiệm, thí nghiệm"
    ]
   ],
   "meo": "SGK tr.49, Câu hỏi 1, 2. Theo PowerPoint KGV, câu hỏi “Hãy chứng tỏ hệ thức (12.1) phù hợp với định luật Boyle” và câu 2 (giải thích phụ thuộc μ, Ēđ); PPTVL 12, Câu hỏi 1, 2. Ở câu 1 cần biết Ēđ chỉ phụ thuộc T – sẽ chứng minh ở mục II; tiết 1 có thể chỉ nêu “giả thiết” rồi quay lại ở tiết 2."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích các yếu tố ảnh hưởng đến áp suất khí",
    "en": "Period 1 · Activity 2.2. Explaining what affects gas pressure"
   },
   "tieu": {
    "vi": "Câu hỏi (SGK): đẳng tích; N₂, O₂, CO₂ trong phòng",
    "en": "Questions (textbook): isochoric process; N₂, O₂, CO₂ in a room"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Câu 1.** Dùng (12.2) và (12.3) giải thích vì sao trong quá trình đẳng tích, áp suất tỉ lệ thuận với T. – V và N không đổi ⇒ μ không đổi ⇒ p ~ Ēđ (12.2); mà Ēđ ~ T (12.3) ⇒ **p ~ T**.",
      "en": "**Question 1.** Use (12.2) and (12.3) to explain why, at constant volume, p is proportional to T. – V and N are constant ⇒ μ is constant ⇒ p ~ Ēk (12.2); and Ēk ~ T (12.3) ⇒ **p ~ T**."
     }
    },
    {
     "p": {
      "vi": "**Câu 2.** So sánh phân tử N₂, O₂, CO₂ trong phòng có nhiệt độ không đổi (tính ở 300 K):",
      "en": "**Question 2.** Compare N₂, O₂ and CO₂ molecules in a room at constant temperature (worked out at 300 K):"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Khí",
        "en": "Gas"
       },
       {
        "vi": "M (g/mol)",
        "en": "M (g/mol)"
       },
       {
        "vi": "Khối lượng phân tử m = M/N_A",
        "en": "Molecular mass m = M/N_A"
       },
       {
        "vi": "Ēđ",
        "en": "Ēk"
       },
       {
        "vi": "√⟨v²⟩ = √(3kT/m)",
        "en": "√⟨v²⟩ = √(3kT/m)"
       }
      ],
      "hang": [
       [
        {
         "vi": "N₂",
         "en": "N₂"
        },
        {
         "vi": "28",
         "en": "28"
        },
        {
         "vi": "4,65·10⁻²⁶ kg",
         "en": "4.65 × 10⁻²⁶ kg"
        },
        {
         "vi": "6,21·10⁻²¹ J",
         "en": "6.21 × 10⁻²¹ J"
        },
        {
         "vi": "≈ 517 m/s",
         "en": "≈ 517 m/s"
        }
       ],
       [
        {
         "vi": "O₂",
         "en": "O₂"
        },
        {
         "vi": "32",
         "en": "32"
        },
        {
         "vi": "5,32·10⁻²⁶ kg",
         "en": "5.32 × 10⁻²⁶ kg"
        },
        {
         "vi": "6,21·10⁻²¹ J",
         "en": "6.21 × 10⁻²¹ J"
        },
        {
         "vi": "≈ 483 m/s",
         "en": "≈ 483 m/s"
        }
       ],
       [
        {
         "vi": "CO₂",
         "en": "CO₂"
        },
        {
         "vi": "44",
         "en": "44"
        },
        {
         "vi": "7,31·10⁻²⁶ kg",
         "en": "7.31 × 10⁻²⁶ kg"
        },
        {
         "vi": "6,21·10⁻²¹ J",
         "en": "6.21 × 10⁻²¹ J"
        },
        {
         "vi": "≈ 412 m/s",
         "en": "≈ 412 m/s"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Kết luận: m(CO₂) > m(O₂) > m(N₂); động năng trung bình bằng nhau; tốc độ ngược lại: v(N₂) > v(O₂) > v(CO₂) (tốc độ tỉ lệ nghịch với √m).",
      "en": "Conclusion: m(CO₂) > m(O₂) > m(N₂); the average kinetic energies are equal; speeds are the other way round: v(N₂) > v(O₂) > v(CO₂) (speed is inversely proportional to √m)."
     }
    }
   ],
   "giang": [
    [
     "At constant volume, the density of molecules does not change. So pressure follows temperature.",
     "Khi thể tích không đổi, mật độ phân tử không đổi. Nên áp suất thay đổi theo nhiệt độ."
    ],
    [
     "In the same room, the three gases have the same average kinetic energy.",
     "Trong cùng một phòng, ba khí có cùng động năng trung bình."
    ],
    [
     "The heavier the molecule, the slower it moves.",
     "Phân tử càng nặng thì chuyển động càng chậm."
    ]
   ],
   "hoiGV": [
    [
     "Is speed inversely proportional to m or to the square root of m?",
     "Tốc độ tỉ lệ nghịch với m hay với căn bậc hai của m?",
     "To the square root of m (với √m)."
    ],
    [
     "Molecules move at hundreds of metres per second. Why does a smell spread slowly in still air?",
     "Phân tử chuyển động hàng trăm mét mỗi giây. Vì sao mùi lan chậm trong không khí lặng?",
     "They collide with air molecules all the time, so their path is a zigzag (va chạm liên tục, đường đi gấp khúc)."
    ]
   ],
   "lenh": [
    [
     "Group work: each group does one gas, then share your result.",
     "Mỗi nhóm tính một khí rồi chia sẻ kết quả."
    ]
   ],
   "tu": [
    [
     "isochoric",
     "/ˌaɪsəˈkɒrɪk/",
     "đẳng tích"
    ],
    [
     "carbon dioxide",
     "/ˌkɑːbən daɪˈɒksaɪd/",
     "khí carbon dioxide"
    ],
    [
     "square root",
     "/skweə ruːt/",
     "căn bậc hai"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học giải quyết vấn đề qua bài tập mẫu · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — SGK tr.50, Câu hỏi 1, 2. Theo PowerPoint KGV, “Câu hỏi (SGK – tr50)” và PPTVL 12, Câu hỏi 3, 4. Đã sửa câu trả lời của PPTVL 12 (“tốc độ TB tỉ lệ nghịch với khối lượng phân tử” → tỉ lệ nghịch với √m). Số liệu cột cuối tính lại với k = 1,38·10⁻²³ J/K, T = 300 K. Câu hỏi về mùi lan chậm lấy ý câu đúng/sai 1d của Bài 13 (bộ KGV)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích các yếu tố ảnh hưởng đến áp suất khí",
    "en": "Period 1 · Activity 2.2. Explaining what affects gas pressure"
   },
   "tieu": {
    "vi": "Kiểm chứng mô hình: áp suất, nhiệt độ và tốc độ phân tử",
    "en": "Check the model: pressure, temperature and molecular speed"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Áp suất khí theo mô hình động học phân tử (mô phỏng của Góc Lý Tin)",
          "en": "Gas pressure in the kinetic model (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl12-ap-suat-khi.html",
         "nguon": "Mô phỏng song ngữ của Góc Lý Tin, chạy ngay trên slide",
         "kiem": "20/12/2026: mở thử trên trang; 0,1 mol N₂, 300 K, 2,5 L cho p ≈ 99 700 Pa, v_rms ≈ 517 m/s",
         "ds": [
          {
           "vi": "Chọn N₂, V = 2,5 L. Đổi T = 300; 600 K, ghi p và v_rms.",
           "en": "Choose N₂, V = 2.5 L. Try T = 300 and 600 K; record p and v_rms."
          },
          {
           "vi": "Giữ T = 300 K, đổi V = 5 L.",
           "en": "Keep T = 300 K and set V = 5 L."
          },
          {
           "vi": "Giữ 300 K, 2,5 L, đổi sang He rồi O₂: v_rms và động năng trung bình thay đổi thế nào?",
           "en": "Keep 300 K and 2.5 L, switch to He then O₂: how do v_rms and the average kinetic energy change?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mô hình động học chất khí trên Trạm Vũ trụ Quốc tế (Astro Academy: Principia)",
          "en": "A kinetic model of a gas on the International Space Station (Astro Academy: Principia)"
         },
         "yt": "OgVyABju3Vg",
         "nguon": "YouTube – kênh National Space Academy, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Astro Academy: Principia - Kinetic Theory of Gases”, kênh National Space Academy",
         "ds": [
          {
           "vi": "Hỏi trước khi xem: các viên bi trong hộp đóng vai trò gì? Lắc mạnh hơn tương ứng với đại lượng nào của chất khí?",
           "en": "Ask before watching: what do the balls in the box stand for? Shaking harder matches which quantity of the gas?"
          },
          {
           "vi": "Quan sát: bi đi thẳng giữa hai lần va chạm, va vào thành rồi bật lại; lắc mạnh hơn thì bi nhanh hơn, va chạm mạnh và nhiều hơn.",
           "en": "Watch: the balls move in straight lines between collisions and bounce off the walls; shaking harder makes them faster, so they hit harder and more often."
          },
          {
           "vi": "Kết luận: tốc độ phân tử tăng (T tăng) thì áp suất lên thành bình tăng.",
           "en": "Conclusion: faster molecules (higher T) give a higher pressure on the walls."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Mô hình động học chất khí trên Trạm Vũ trụ Quốc tế (Astro Academy: Principia)",
          "en": "Góc Lý Tin Real experiments: A kinetic model of a gas on the International Space Station (Astro Academy: Principia)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/OgVyABju3Vg",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video OgVyABju3Vg có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "We cannot see real molecules, so we test the model with a simulation and a real model.",
     "Ta không nhìn thấy phân tử thật, nên ta kiểm tra mô hình bằng một mô phỏng và một mô hình thật."
    ],
    [
     "Keep the volume constant and heat the gas. Watch the thermometer and the pressure gauge.",
     "Giữ thể tích không đổi và đun nóng khí. Quan sát nhiệt kế và áp kế."
    ],
    [
     "Now double the number of particles at the same temperature. The pressure doubles.",
     "Bây giờ tăng gấp đôi số hạt ở cùng nhiệt độ. Áp suất tăng gấp đôi."
    ],
    [
     "In the video, the balls play the role of gas molecules in microgravity.",
     "Trong video, các viên bi đóng vai các phân tử khí trong môi trường vi trọng lực."
    ]
   ],
   "hoiGV": [
    [
     "What happens to the pressure when we heat the gas at constant volume?",
     "Áp suất thay đổi thế nào khi đun nóng khí ở thể tích không đổi?",
     "It rises: the molecules move faster and hit the walls harder (tăng: phân tử nhanh hơn, va chạm mạnh hơn)."
    ],
    [
     "At the same temperature, which particles move faster, heavy or light ones?",
     "Ở cùng nhiệt độ, hạt nặng hay hạt nhẹ chuyển động nhanh hơn?",
     "The light ones; the average kinetic energy is the same (hạt nhẹ; động năng trung bình như nhau)."
    ],
    [
     "Why does the video use the space station?",
     "Vì sao video dùng trạm vũ trụ?",
     "There is almost no gravity, so the balls move freely in all directions, like gas molecules (gần như không trọng lực, bi chuyển động tự do mọi hướng như phân tử khí)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Read the pressure gauge aloud, please.",
     "Em đọc to số chỉ áp kế."
    ]
   ],
   "tu": [
    [
     "pressure gauge",
     "/ˈpreʃə ɡeɪdʒ/",
     "áp kế"
    ],
    [
     "thermometer",
     "/θəˈmɒmɪtə(r)/",
     "nhiệt kế"
    ],
    [
     "microgravity",
     "/ˈmaɪkrəʊˌɡrævəti/",
     "vi trọng lực"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ]
   ],
   "meo": "Slide thêm để kiểm chứng mô hình động học (Phụ lục I/III: năng lực số 1.2.NC1b – đánh giá dữ liệu từ mô phỏng va chạm phân tử). Cần mạng: mô phỏng PhET bấm “↗ Mở tab mới” hoặc mở ngay trên slide; video bấm “▶ Mở ngay trên slide”. Số chỉ áp suất trong mô phỏng dao động – cho học sinh đọc giá trị trung bình; p tăng gấp đôi chỉ gần đúng. Video quay trên Trạm Vũ trụ Quốc tế (bi trong hộp mô phỏng phân tử khí); nếu thiếu giờ chỉ chiếu đoạn bi chuyển động khi lắc mạnh/nhẹ. Không có mạng: dùng hình slide 15 và bảng slide 11. — Dùng mô phỏng của Góc Lý Tin (bấm ▶ Mở ngay trên slide); video thí nghiệm thật ở khối bên dưới."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Giải thích các yếu tố ảnh hưởng đến áp suất khí",
    "en": "Period 1 · Activity 2.2. Explaining what affects gas pressure"
   },
   "tieu": {
    "vi": "Bài tập: áp suất theo mật độ phân tử p = μkT",
    "en": "Problem: pressure from molecule density, p = μkT"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Bài 1.** Tìm sự phụ thuộc của áp suất p vào mật độ phân tử μ.",
      "en": "**Problem 1.** Find how the pressure p depends on the number of molecules per unit volume μ."
     }
    },
    {
     "p": {
      "vi": "p = (2/3)μĒđ và Ēđ = (3/2)kT ⇒ **p = μkT**. Áp suất phụ thuộc mật độ phân tử và nhiệt độ tuyệt đối.",
      "en": "p = (2/3)μĒk and Ēk = (3/2)kT ⇒ **p = μkT**. Pressure depends on the molecule density and the absolute temperature."
     }
    },
    {
     "p": {
      "vi": "**Bài 2.** Tính số phân tử khí trong 1 m³ ở điều kiện tiêu chuẩn (p = 1,013·10⁵ Pa; T = 273 K).",
      "en": "**Problem 2.** Find the number of gas molecules in 1 m³ at standard conditions (p = 1.013 × 10⁵ Pa; T = 273 K)."
     }
    },
    {
     "p": {
      "vi": "μ = p/(kT) = 1,013·10⁵/(1,38·10⁻²³ · 273) ≈ **2,69·10²⁵ phân tử/m³** – như nhau với mọi chất khí.",
      "en": "μ = p/(kT) = 1.013 × 10⁵/(1.38 × 10⁻²³ × 273) ≈ **2.69 × 10²⁵ molecules/m³** – the same for every gas."
     }
    }
   ],
   "giang": [
    [
     "Put the two formulas together and you get p equals mu k T.",
     "Ghép hai công thức lại, ta được p = μkT."
    ],
    [
     "At standard conditions, one cubic metre of any gas has about two point seven times ten to the twenty-five molecules.",
     "Ở điều kiện tiêu chuẩn, một mét khối khí bất kì có khoảng 2,7·10²⁵ phân tử."
    ]
   ],
   "hoiGV": [
    [
     "Does μ at standard conditions depend on the kind of gas?",
     "μ ở điều kiện tiêu chuẩn có phụ thuộc loại khí không?",
     "No: μ = p/(kT) is the same for all gases (không)."
    ]
   ],
   "lenh": [
    [
     "Use your calculator and give the answer to three significant figures.",
     "Dùng máy tính cầm tay và cho kết quả với ba chữ số có nghĩa."
    ]
   ],
   "tu": [
    [
     "standard conditions",
     "/ˈstændəd kənˈdɪʃnz/",
     "điều kiện tiêu chuẩn"
    ]
   ],
   "meo": "Bài 1 theo PowerPoint PPTVL 12, “Bài tập vận dụng – Bài 2” (p = μkT). Bài 2 là ví dụ bổ sung, đã tính lại μ = 2,688·10²⁵ m⁻³."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Tìm quan hệ giữa động năng phân tử và nhiệt độ",
    "en": "Period 1 · Activity 2.3. Molecular kinetic energy and temperature"
   },
   "tieu": {
    "vi": "II. Quan hệ giữa động năng phân tử và nhiệt độ (Phiếu học tập số 2)",
    "en": "II. Molecular kinetic energy and temperature (Worksheet 2)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Từ (12.2): pV = (2/3)μV·Ēđ = (2/3)NĒđ.",
          "en": "From (12.2): pV = (2/3)μV × Ēk = (2/3)NĒk."
         },
         {
          "vi": "Phương trình Clapeyron: pV = nRT, với N = n·N_A (N_A = 6,02·10²³ mol⁻¹ là số Avogadro).",
          "en": "The Clapeyron equation: pV = nRT, with N = n·N_A (N_A = 6.02 × 10²³ mol⁻¹ is the Avogadro constant)."
         },
         {
          "vi": "So sánh: (2/3)n·N_A·Ēđ = nRT ⇒ Ēđ = (3/2)(R/N_A)T.",
          "en": "Compare: (2/3)n·N_A·Ēk = nRT ⇒ Ēk = (3/2)(R/N_A)T."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl12-bai12/do-thi-Ek-T.svg",
        "alt": "Đồ thị Ēđ theo T là đường thẳng qua gốc toạ độ: 300 K ứng với 6,21·10⁻²¹ J, 600 K ứng với 12,42·10⁻²¹ J",
        "w": 760,
        "h": 400,
        "chu": {
         "vi": "Đồ thị Ēđ – T là đường thẳng qua gốc O, hệ số góc (3/2)k: T tăng 2 lần thì Ēđ tăng 2 lần.",
         "en": "The Ēk–T graph is a straight line through O with slope (3/2)k: double T and Ēk doubles."
        }
       }
      ]
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "**Ēđ = (3/2)kT** (12.3), với **k = R/N_A = 8,31/(6,02·10²³) ≈ 1,38·10⁻²³ J/K** là hằng số Boltzmann.",
       "en": "**Ēk = (3/2)kT** (12.3), where **k = R/N_A = 8.31/(6.02 × 10²³) ≈ 1.38 × 10⁻²³ J/K** is the Boltzmann constant."
      },
      {
       "vi": "Động năng tịnh tiến trung bình của phân tử tỉ lệ thuận với nhiệt độ tuyệt đối T.",
       "en": "The average translational kinetic energy of a molecule is proportional to the absolute temperature T."
      }
     ]
    }
   ],
   "giang": [
    [
     "Now we have two equations for p V. Let's compare them.",
     "Bây giờ ta có hai biểu thức của pV. Hãy so sánh chúng."
    ],
    [
     "The number of molecules N equals n times the Avogadro constant.",
     "Số phân tử N bằng n nhân số Avogadro."
    ],
    [
     "We get E equals three halves k T. k is the Boltzmann constant.",
     "Ta được E bằng ba phần hai kT. k là hằng số Boltzmann."
    ]
   ],
   "hoiGV": [
    [
     "What is k equal to?",
     "k bằng bao nhiêu?",
     "k = R/N_A ≈ 1.38 × 10⁻²³ J/K."
    ],
    [
     "If T doubles, what happens to the average kinetic energy?",
     "Nếu T tăng gấp đôi, động năng trung bình thay đổi thế nào?",
     "It doubles (tăng gấp đôi)."
    ]
   ],
   "lenh": [
    [
     "Fill in worksheet 2 with your partner.",
     "Điền phiếu học tập số 2 cùng bạn."
    ],
    [
     "Calculate R divided by N_A with your calculator.",
     "Dùng máy tính tính R chia N_A."
    ]
   ],
   "tu": [
    [
     "Avogadro constant",
     "/ˌævəˈɡɑːdrəʊ ˈkɒnstənt/",
     "số Avogadro"
    ],
    [
     "proportional",
     "/prəˈpɔːʃənl/",
     "tỉ lệ thuận"
    ],
    [
     "compare",
     "/kəmˈpeə(r)/",
     "so sánh"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề (suy luận lí thuyết), trực quan (mô phỏng), dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint KGV, “PHIẾU HỌC TẬP SỐ 2” (đáp án R = 8,31 J/mol.K, N_A, k) và PPTVL 12, Hoạt động 3 (từ pV = nRT và (12.2) rút ra (12.3)). PowerPoint KGV ghi lỗi “1,38.10²³” trên phiếu đáp án → đúng là 1,38·10⁻²³ J/K (tính lại 8,31/6,02·10²³ = 1,380·10⁻²³)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Tìm quan hệ giữa động năng phân tử và nhiệt độ",
    "en": "Period 1 · Activity 2.3. Molecular kinetic energy and temperature"
   },
   "tieu": {
    "vi": "Hệ quả: nhiệt độ là gì?",
    "en": "Consequences: what is temperature?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Các khí khác nhau (khối lượng phân tử khác nhau) nhưng **cùng nhiệt độ** thì động năng trung bình của phân tử **bằng nhau**.",
          "en": "Different gases (different molecular masses) at the **same temperature** have the **same** average molecular kinetic energy."
         },
         {
          "vi": "Động năng trung bình của phân tử càng lớn thì nhiệt độ của khí càng cao.",
          "en": "The bigger the average kinetic energy of the molecules, the higher the temperature of the gas."
         },
         {
          "vi": "Vì Ēđ tỉ lệ thuận với T nên có thể coi **nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử** theo một đơn vị khác.",
          "en": "Since Ēk is proportional to T, **absolute temperature is a measure of the average kinetic energy of the molecules** in another unit."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "hinh": "vl12-bai12/toc-do-khi.svg",
        "alt": "Ở 300 K: Ēđ của N₂, O₂, CO₂ đều bằng 6,21·10⁻²¹ J; √⟨v²⟩ lần lượt 517, 483, 412 m/s",
        "w": 800,
        "h": 380,
        "chu": {
         "vi": "Cùng 300 K: Ēđ bằng nhau; phân tử nặng hơn có √⟨v²⟩ nhỏ hơn.",
         "en": "At 300 K: equal Ēk; heavier molecules have a smaller √⟨v²⟩."
        }
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Ở cùng nhiệt độ, phân tử helium (nhẹ) và phân tử oxygen (nặng) có",
       "en": "At the same temperature, a helium molecule (light) and an oxygen molecule (heavy) have"
      },
      "chon": [
       {
        "vi": "cùng động năng trung bình.",
        "en": "the same average kinetic energy."
       },
       {
        "vi": "cùng tốc độ trung bình.",
        "en": "the same average speed."
       },
       {
        "vi": "cùng khối lượng.",
        "en": "the same mass."
       },
       {
        "vi": "động năng trung bình của oxygen lớn hơn.",
        "en": "oxygen has more average kinetic energy."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ēđ = (3/2)kT chỉ phụ thuộc T; phân tử nhẹ hơn thì chuyển động nhanh hơn.",
       "en": "Ēk = (3/2)kT depends only on T; the lighter molecule moves faster."
      }
     }
    }
   ],
   "giang": [
    [
     "At the same temperature, all gas molecules have the same average kinetic energy.",
     "Ở cùng nhiệt độ, mọi phân tử khí có cùng động năng trung bình."
    ],
    [
     "So temperature tells us how fast, on average, the molecules move.",
     "Vậy nhiệt độ cho ta biết trung bình các phân tử chuyển động nhanh thế nào."
    ]
   ],
   "hoiGV": [
    [
     "Which moves faster at the same temperature: a light or a heavy molecule?",
     "Ở cùng nhiệt độ, phân tử nhẹ hay nặng chuyển động nhanh hơn?",
     "The light one (phân tử nhẹ)."
    ]
   ],
   "lenh": [
    [
     "Look at the bar charts and compare the three gases.",
     "Nhìn biểu đồ cột và so sánh ba khí."
    ]
   ],
   "tu": [
    [
     "consequence",
     "/ˈkɒnsɪkwəns/",
     "hệ quả"
    ],
    [
     "measure",
     "/ˈmeʒə(r)/",
     "số đo, thước đo"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide sau phiếu học tập số 2 (ba hệ quả) và PPTVL 12 (hệ quả, kết luận). Đây cũng là câu trả lời phần Vận dụng của KGV “Theo quan điểm thuyết động học phân tử thì nhiệt độ là gì?”."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.3. Tìm quan hệ giữa động năng phân tử và nhiệt độ",
    "en": "Period 1 · Activity 2.3. Molecular kinetic energy and temperature"
   },
   "tieu": {
    "vi": "Ví dụ: động năng và tốc độ phân tử",
    "en": "Worked example: molecular energy and speed"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Ví dụ 1.** Tính động năng tịnh tiến trung bình của phân tử khí ở 27 °C.",
      "en": "**Example 1.** Find the average translational kinetic energy of a gas molecule at 27 °C."
     }
    },
    {
     "p": {
      "vi": "T = 300 K: Ēđ = (3/2)kT = 1,5 · 1,38·10⁻²³ · 300 ≈ **6,21·10⁻²¹ J**.",
      "en": "T = 300 K: Ēk = (3/2)kT = 1.5 × 1.38 × 10⁻²³ × 300 ≈ **6.21 × 10⁻²¹ J**."
     }
    },
    {
     "p": {
      "vi": "**Ví dụ 2.** Ước tính √⟨v²⟩ của phân tử oxygen (M = 32 g/mol) ở 300 K.",
      "en": "**Example 2.** Estimate √⟨v²⟩ for an oxygen molecule (M = 32 g/mol) at 300 K."
     }
    },
    {
     "p": {
      "vi": "m = M/N_A = 0,032/(6,02·10²³) ≈ 5,32·10⁻²⁶ kg. Từ (1/2)m⟨v²⟩ = (3/2)kT ⇒ √⟨v²⟩ = √(3kT/m) = √(3 · 1,38·10⁻²³ · 300/5,32·10⁻²⁶) ≈ **483 m/s**.",
      "en": "m = M/N_A = 0.032/(6.02 × 10²³) ≈ 5.32 × 10⁻²⁶ kg. From (1/2)m⟨v²⟩ = (3/2)kT ⇒ √⟨v²⟩ = √(3kT/m) = √(3 × 1.38 × 10⁻²³ × 300/5.32 × 10⁻²⁶) ≈ **483 m/s**."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Nhiệt độ tuyệt đối của khí tăng gấp 4 lần thì √⟨v²⟩ của phân tử",
       "en": "If the absolute temperature of a gas becomes 4 times bigger, √⟨v²⟩ of its molecules"
      },
      "chon": [
       {
        "vi": "tăng 4 lần.",
        "en": "is multiplied by 4."
       },
       {
        "vi": "tăng 2 lần.",
        "en": "doubles."
       },
       {
        "vi": "tăng 16 lần.",
        "en": "is multiplied by 16."
       },
       {
        "vi": "không đổi.",
        "en": "does not change."
       }
      ],
      "dung": 1,
      "giai": {
       "vi": "√⟨v²⟩ = √(3kT/m) ~ √T: √4 = 2.",
       "en": "√⟨v²⟩ = √(3kT/m) ~ √T: √4 = 2."
      }
     }
    }
   ],
   "giang": [
    [
     "First change degrees Celsius to kelvin.",
     "Trước hết đổi độ C sang kelvin."
    ],
    [
     "The mass of one molecule is the molar mass in kilograms divided by the Avogadro constant.",
     "Khối lượng một phân tử bằng khối lượng mol (tính bằng kg) chia số Avogadro."
    ],
    [
     "Oxygen molecules move at almost five hundred metres per second!",
     "Phân tử oxygen chuyển động gần năm trăm mét mỗi giây!"
    ]
   ],
   "hoiGV": [
    [
     "Why must M be in kg/mol here?",
     "Vì sao ở đây M phải tính bằng kg/mol?",
     "To get m in kg and speed in m/s (để m tính bằng kg, tốc độ ra m/s)."
    ]
   ],
   "lenh": [
    [
     "Do example 2 on your calculator. Compare with your partner.",
     "Làm ví dụ 2 bằng máy tính. So với bạn bên cạnh."
    ]
   ],
   "tu": [
    [
     "estimate",
     "/ˈestɪmeɪt/",
     "ước tính"
    ],
    [
     "root mean square speed",
     "/ruːt miːn skweə spiːd/",
     "căn bậc hai của trung bình bình phương tốc độ"
    ]
   ],
   "meo": "Ví dụ theo trang bài học bai/vl12-b12-ap-suat-dong-nang.json (đã tính lại: 6,21·10⁻²¹ J; 483 m/s). Không có trong hai bộ PowerPoint."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Bài tập: khí H₂ trong bóng thám không",
    "en": "Problem: hydrogen in a weather balloon"
   },
   "khoi": [
    {
     "p": {
      "vi": "Bóng thám không có thể tích 200 lít, nhiệt độ 27 °C, chứa khí H₂ (M = 2 g/mol) ở áp suất khí quyển 100 kPa. Tính khối lượng khí trong bóng. Nếu thể tích bóng tăng lên 400 lít (nhiệt độ, áp suất không đổi) thì khối lượng khí thay đổi thế nào?",
      "en": "A weather balloon of 200 litres at 27 °C holds H₂ (M = 2 g/mol) at an atmospheric pressure of 100 kPa. Find the mass of gas. If the balloon becomes 400 litres (same temperature and pressure), how does the mass change?"
     }
    },
    {
     "p": {
      "vi": "**Giải:** m = pVM/(RT) = 10⁵ · 0,2 · 2/(8,31 · 300) ≈ **16 g**. Với 400 lít ở cùng p, T: m ~ V ⇒ **32 g** – phải bơm thêm 16 g khí (lượng khí thay đổi nên dùng pV = nRT).",
      "en": "**Solution:** m = pVM/(RT) = 10⁵ × 0.2 × 2/(8.31 × 300) ≈ **16 g**. For 400 litres at the same p and T: m ~ V ⇒ **32 g** – 16 g more gas must be pumped in (the amount of gas changes, so we use pV = nRT)."
     }
    },
    {
     "p": {
      "vi": "Lưu ý đơn vị: V = 200 L = 0,2 m³; với M = 2 g/mol thì m ra gam.",
      "en": "Units: V = 200 L = 0.2 m³; with M = 2 g/mol the mass comes out in grams."
     }
    }
   ],
   "giang": [
    [
     "Here we need the mass, so we use p V equals m over M times R T.",
     "Ở đây cần khối lượng, nên ta dùng pV = (m/M)RT."
    ],
    [
     "If the volume doubles at the same pressure and temperature, the mass doubles.",
     "Nếu thể tích tăng gấp đôi ở cùng áp suất và nhiệt độ, khối lượng tăng gấp đôi."
    ]
   ],
   "hoiGV": [
    [
     "Why can't we use p₁V₁/T₁ = p₂V₂/T₂ for the second part?",
     "Vì sao phần sau không dùng p₁V₁/T₁ = p₂V₂/T₂ được?",
     "The amount of gas changes (lượng khí thay đổi)."
    ]
   ],
   "lenh": [
    [
     "Solve it in two minutes, then check with the answer.",
     "Giải trong hai phút rồi so đáp án."
    ]
   ],
   "tu": [
    [
     "hydrogen",
     "/ˈhaɪdrədʒən/",
     "khí hydrogen"
    ],
    [
     "amount of gas",
     "/əˈmaʊnt əv ɡæs/",
     "lượng khí"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): luyện tập – thực hành · Kĩ thuật: làm việc cá nhân, chữa bài trước lớp. — Theo PowerPoint PPTVL 12, “Bài tập vận dụng – Bài 1” (kết luận 16 g; câu hỏi khi thể tích tăng lên 400 lít). Đã tính lại 16,04 g. Ôn lại phương trình Clapeyron (Bài 11) trước Bài 13."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm",
    "en": "Practice: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "Hằng số Boltzmann có giá trị bằng",
       "en": "The Boltzmann constant is"
      },
      "chon": [
       {
        "vi": "1,38·10⁻²⁰ J/K.",
        "en": "1.38 × 10⁻²⁰ J/K."
       },
       {
        "vi": "1,38·10⁻²² J/K.",
        "en": "1.38 × 10⁻²² J/K."
       },
       {
        "vi": "1,38·10⁻²¹ J/K.",
        "en": "1.38 × 10⁻²¹ J/K."
       },
       {
        "vi": "1,38·10⁻²³ J/K.",
        "en": "1.38 × 10⁻²³ J/K."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "k = R/N_A ≈ 1,38·10⁻²³ J/K.",
       "en": "k = R/N_A ≈ 1.38 × 10⁻²³ J/K."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào **không đúng** với mô hình tính áp suất khí theo động học phân tử?",
       "en": "Which statement is **not correct** for the kinetic model of gas pressure?"
      },
      "chon": [
       {
        "vi": "Phân tử chuyển động thẳng đều trước và sau va chạm với thành bình.",
        "en": "A molecule moves uniformly in a straight line before and after hitting the wall."
       },
       {
        "vi": "Độ biến thiên động lượng của phân tử do va chạm với thành bình có độ lớn 2mv.",
        "en": "The change in momentum of a molecule hitting the wall has magnitude 2mv."
       },
       {
        "vi": "Áp suất khí là p = (2/3)μm⟨v²⟩.",
        "en": "The gas pressure is p = (2/3)μm⟨v²⟩."
       },
       {
        "vi": "Các phân tử chuyển động hỗn loạn nên tốc độ của chúng không bằng nhau.",
        "en": "Molecules move randomly, so their speeds are not equal."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Đúng phải là p = (1/3)μm⟨v²⟩ = (2/3)μĒđ.",
       "en": "It should be p = (1/3)μm⟨v²⟩ = (2/3)μĒk."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Hai bình kín cùng thể tích, cùng nhiệt độ, chứa cùng khối lượng khí lí tưởng; khối lượng một phân tử khí ở bình 1 gấp đôi ở bình 2. Áp suất khí ở bình 1",
       "en": "Two closed containers have the same volume and temperature and the same mass of ideal gas; a molecule in container 1 is twice as heavy as one in container 2. The pressure in container 1 is"
      },
      "chon": [
       {
        "vi": "bằng áp suất ở bình 2.",
        "en": "equal to that in container 2."
       },
       {
        "vi": "gấp bốn lần áp suất ở bình 2.",
        "en": "four times that in container 2."
       },
       {
        "vi": "gấp hai lần áp suất ở bình 2.",
        "en": "twice that in container 2."
       },
       {
        "vi": "bằng một nửa áp suất ở bình 2.",
        "en": "half of that in container 2."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Cùng khối lượng khí, phân tử nặng gấp đôi ⇒ N₁ = N₂/2 ⇒ μ₁ = μ₂/2; p = μkT ⇒ p₁ = p₂/2.",
       "en": "Same mass of gas, molecules twice as heavy ⇒ N₁ = N₂/2 ⇒ μ₁ = μ₂/2; p = μkT ⇒ p₁ = p₂/2."
      }
     }
    }
   ],
   "giang": [
    [
     "Choose the correct answer and explain it with a formula.",
     "Chọn đáp án đúng và giải thích bằng công thức."
    ]
   ],
   "hoiGV": [
    [
     "In the last question, which container has more molecules?",
     "Ở câu cuối, bình nào có nhiều phân tử hơn?",
     "Container 2 – its molecules are lighter (bình 2)."
    ]
   ],
   "lenh": [
    [
     "Show me your answer cards.",
     "Giơ thẻ đáp án lên."
    ]
   ],
   "tu": [
    [
     "statement",
     "/ˈsteɪtmənt/",
     "phát biểu"
    ]
   ],
   "meo": "Theo PowerPoint KGV, câu 1, 4, 5. Câu 4 mất công thức → dựng lại phương án sai p = (2/3)μm⟨v²⟩. Câu 5: PowerPoint chọn “bằng áp suất khí ở bình 2” – SAI, đáp án đúng là “bằng một nửa” (p = μkT). Câu 2 (khinh khí cầu) và câu 3 (xe tải Sahara) mất/không khớp số liệu → không dùng. Rà soát theo tài liệu tập huấn (13/12/2026): 6 → 5 phút để tiết 2 không quá 45 phút (mỗi câu khoảng 1,5 phút, giơ thẻ sau 15 giây)."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Trắc nghiệm đúng – sai",
    "en": "True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.",
      "en": "Everyone shows a card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Áp suất chất khí là do các phân tử khí va chạm vào thành bình.",
        "en": "Gas pressure is caused by gas molecules hitting the container walls.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Khi phân tử va chạm đàn hồi vuông góc với thành bình, độ biến thiên động lượng của nó có độ lớn mv.",
        "en": "When a molecule hits a wall head-on elastically, its change in momentum has size mv.",
        "dung": false,
        "giai": {
         "vi": "Sai. Độ lớn là 2mv (động lượng đổi chiều).",
         "en": "False. It is 2mv (the momentum reverses)."
        }
       },
       {
        "vi": "Ở cùng nhiệt độ, phân tử N₂ và phân tử O₂ có cùng động năng tịnh tiến trung bình.",
        "en": "At the same temperature, N₂ and O₂ molecules have the same average translational kinetic energy.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Ēđ = (3/2)kT chỉ phụ thuộc T.",
         "en": "True: Ēk = (3/2)kT depends only on T."
        }
       },
       {
        "vi": "Ở cùng nhiệt độ, phân tử O₂ chuyển động (trung bình) nhanh hơn phân tử N₂.",
        "en": "At the same temperature, O₂ molecules move faster (on average) than N₂ molecules.",
        "dung": false,
        "giai": {
         "vi": "Sai. O₂ nặng hơn nên chậm hơn.",
         "en": "False. O₂ is heavier, so it is slower."
        }
       },
       {
        "vi": "Nhiệt độ tuyệt đối tăng 2 lần thì động năng trung bình của phân tử tăng 2 lần.",
        "en": "If the absolute temperature doubles, the average kinetic energy of the molecules doubles.",
        "dung": true,
        "giai": {
         "vi": "Đúng: Ēđ ~ T.",
         "en": "True: Ēk ~ T."
        }
       },
       {
        "vi": "Nhiệt độ tuyệt đối tăng 2 lần thì √⟨v²⟩ của phân tử tăng 2 lần.",
        "en": "If the absolute temperature doubles, √⟨v²⟩ of the molecules doubles.",
        "dung": false,
        "giai": {
         "vi": "Sai. √⟨v²⟩ ~ √T nên tăng √2 ≈ 1,41 lần.",
         "en": "False. √⟨v²⟩ ~ √T, so it grows √2 ≈ 1.41 times."
        }
       },
       {
        "vi": "Hằng số Boltzmann k = R/N_A ≈ 1,38·10⁻²³ J/K.",
        "en": "The Boltzmann constant is k = R/N_A ≈ 1.38 × 10⁻²³ J/K.",
        "dung": true,
        "giai": {
         "vi": "Đúng.",
         "en": "True."
        }
       },
       {
        "vi": "Ở cùng nhiệt độ, mật độ phân tử tăng thì áp suất khí giảm.",
        "en": "At the same temperature, a higher molecule density gives a lower pressure.",
        "dung": false,
        "giai": {
         "vi": "Sai. p = μkT: μ tăng thì p tăng.",
         "en": "False. p = μkT: bigger μ, bigger p."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Listen to the statement. Is it true or false?",
     "Nghe câu phát biểu. Đúng hay sai?"
    ],
    [
     "Show me your card.",
     "Giơ thẻ lên nào."
    ]
   ],
   "hoiGV": [
    [
     "Why is it false? Can you correct it?",
     "Vì sao sai? Em sửa lại cho đúng được không?",
     "Students say the correct statement (học sinh nói lại câu đúng)."
    ]
   ],
   "lenh": [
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
    ]
   ],
   "meo": "Tổng hợp các ý chính của hai bộ PowerPoint (KGV: hệ quả, câu 4; PPTVL 12: Δp = 2mv, p = μkT). Kết thúc tiết 2."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Hoạt động: từ dữ liệu từng phân tử đến p và T",
    "en": "Activity: from single-molecule data to p and T"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một “mô phỏng” cho tốc độ của 5 phân tử N₂ (số liệu minh hoạ): 300; 400; 500; 600; 700 m/s. Nhập vào bảng tính (cột A), cột B = A².",
      "en": "A “simulation” gives the speeds of 5 N₂ molecules (sample data): 300; 400; 500; 600; 700 m/s. Type them into a spreadsheet (column A); column B = A²."
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Đại lượng",
        "en": "Quantity"
       },
       {
        "vi": "Công thức bảng tính",
        "en": "Spreadsheet formula"
       },
       {
        "vi": "Kết quả",
        "en": "Result"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tốc độ trung bình",
         "en": "Mean speed"
        },
        {
         "vi": "`=AVERAGE(A2:A6)`",
         "en": "`=AVERAGE(A2:A6)`"
        },
        {
         "vi": "500 m/s",
         "en": "500 m/s"
        }
       ],
       [
        {
         "vi": "⟨v²⟩",
         "en": "⟨v²⟩"
        },
        {
         "vi": "`=AVERAGE(B2:B6)`",
         "en": "`=AVERAGE(B2:B6)`"
        },
        {
         "vi": "2,7·10⁵ m²/s² (√⟨v²⟩ ≈ 520 m/s)",
         "en": "2.7 × 10⁵ m²/s² (√⟨v²⟩ ≈ 520 m/s)"
        }
       ],
       [
        {
         "vi": "Ēđ = (1/2)m⟨v²⟩, m = 4,65·10⁻²⁶ kg",
         "en": "Ēk = (1/2)m⟨v²⟩, m = 4.65 × 10⁻²⁶ kg"
        },
        {
         "vi": "`=0.5*4.65E-26*C3`",
         "en": "`=0.5*4.65E-26*C3`"
        },
        {
         "vi": "≈ 6,28·10⁻²¹ J",
         "en": "≈ 6.28 × 10⁻²¹ J"
        }
       ],
       [
        {
         "vi": "T = 2Ēđ/(3k)",
         "en": "T = 2Ēk/(3k)"
        },
        {
         "vi": "`=2*C4/(3*1.38E-23)`",
         "en": "`=2*C4/(3*1.38E-23)`"
        },
        {
         "vi": "≈ 303 K",
         "en": "≈ 303 K"
        }
       ],
       [
        {
         "vi": "p = (2/3)μĒđ, μ = 2,5·10²⁵ m⁻³",
         "en": "p = (2/3)μĒk, μ = 2.5 × 10²⁵ m⁻³"
        },
        {
         "vi": "`=2/3*2.5E25*C4`",
         "en": "`=2/3*2.5E25*C4`"
        },
        {
         "vi": "≈ 1,05·10⁵ Pa",
         "en": "≈ 1.05 × 10⁵ Pa"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "**Đánh giá dữ liệu (1.2.NC1b):** Vì sao √⟨v²⟩ khác tốc độ trung bình? Kết quả từ 5 phân tử có đáng tin không? Cần bao nhiêu phân tử?",
       "en": "**Evaluate the data (1.2.NC1b):** Why is √⟨v²⟩ different from the mean speed? Can we trust a result from 5 molecules? How many molecules do we need?"
      },
      {
       "vi": "**Thử mô hình (5.3.NC1a):** nhân mọi tốc độ với √2 (≈ 1,41) ⇒ T và p tăng bao nhiêu lần?",
       "en": "**Test the model (5.3.NC1a):** multiply every speed by √2 (≈ 1.41) ⇒ how many times bigger are T and p?"
      }
     ]
    }
   ],
   "giang": [
    [
     "A simulation gives us the speed of every molecule. We turn these data into p and T.",
     "Mô phỏng cho ta tốc độ của từng phân tử. Ta biến dữ liệu này thành p và T."
    ],
    [
     "Notice: the mean speed and the root mean square speed are not the same.",
     "Chú ý: tốc độ trung bình và căn bậc hai của trung bình bình phương tốc độ không bằng nhau."
    ],
    [
     "Five molecules are too few. Real gases have about ten to the twenty-five molecules in one cubic metre.",
     "Năm phân tử là quá ít. Khí thật có khoảng 10²⁵ phân tử trong một mét khối."
    ]
   ],
   "hoiGV": [
    [
     "If all speeds are multiplied by √2, what happens to T?",
     "Nếu mọi tốc độ nhân √2 thì T thay đổi thế nào?",
     "⟨v²⟩ doubles, so T and p double (⟨v²⟩ tăng 2 lần nên T và p tăng 2 lần)."
    ],
    [
     "Why do we need statistics for gases?",
     "Vì sao cần thống kê khi nghiên cứu chất khí?",
     "There are too many molecules to follow one by one (quá nhiều phân tử để theo dõi từng hạt)."
    ]
   ],
   "lenh": [
    [
     "Open the spreadsheet and type the five speeds.",
     "Mở bảng tính và nhập năm tốc độ."
    ],
    [
     "Each group writes one sentence about the reliability of the data.",
     "Mỗi nhóm viết một câu nhận xét về độ tin cậy của dữ liệu."
    ]
   ],
   "tu": [
    [
     "data",
     "/ˈdeɪtə/",
     "dữ liệu"
    ],
    [
     "reliable",
     "/rɪˈlaɪəbl/",
     "đáng tin cậy"
    ],
    [
     "average",
     "/ˈævərɪdʒ/",
     "trung bình"
    ]
   ],
   "meo": "Hoạt động đáp ứng năng lực số 1.2.NC1b và 5.3.NC1a (Phụ lục I/III). Số liệu minh hoạ, đã tính lại: ⟨v²⟩ = 2,7·10⁵; Ēđ = 6,28·10⁻²¹ J; T = 303 K; p = 1,05·10⁵ Pa (với μ = 2,5·10²⁵ m⁻³ chọn gần thực tế). Nếu phòng có mạng, mở lại mô phỏng PhET “Gas Properties” ở slide 12 (màn hình Energy có biểu đồ tốc độ, động năng của từng loại hạt) để so sánh với bảng tính; không có mạng thì làm trên giấy với máy tính cầm tay."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI: từ hàng tỉ hạt đến áp suất thống kê",
    "en": "AI: from billions of particles to statistical pressure"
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
         "vi": "vị trí, vận tốc của rất nhiều hạt; khối lượng m; thể tích V",
         "en": "positions and velocities of huge numbers of particles; mass m; volume V"
        },
        {
         "vi": "va chạm đàn hồi; Ēđ = (1/2)m⟨v²⟩; p = (2/3)μĒđ; Ēđ = (3/2)kT",
         "en": "elastic collisions; Ēk = (1/2)m⟨v²⟩; p = (2/3)μĒk; Ēk = (3/2)kT"
        },
        {
         "vi": "áp suất lên thành bình p; nhiệt độ T; hình ảnh 3D",
         "en": "pressure on the wall p; temperature T; 3D pictures"
        }
       ]
      ]
     }
    },
    {
     "ds": [
      {
       "vi": "Máy tính/AI không “nhìn thấy” phân tử thật: nó tính theo mô hình rồi lấy trung bình (thống kê) trên rất nhiều hạt.",
       "en": "A computer or AI does not “see” real molecules: it calculates with a model, then averages (statistics) over many particles."
      },
      {
       "vi": "Nhờ một công cụ AI tạo hình 3D về va chạm phân tử. Kiểm tra: phân tử có đi thẳng giữa hai va chạm không? Phân tử nhanh hơn khi T tăng không? Hình có giữ đúng khoảng cách lớn giữa các phân tử khí không?",
       "en": "Ask an AI tool for a 3D picture of molecular collisions. Check: do molecules move in straight lines between hits? Do they move faster when T rises? Are the gas molecules far apart?"
      },
      {
       "vi": "Nếu tăng nhiệt độ ở đầu vào mà áp suất đầu ra giảm (V, N không đổi) thì mô phỏng sai ở đâu?",
       "en": "If the input temperature goes up but the output pressure goes down (V and N constant), where is the simulation wrong?"
      }
     ]
    }
   ],
   "giang": [
    [
     "A simulation has three parts: input, model and output.",
     "Một hệ mô phỏng có ba phần: đầu vào, mô hình và đầu ra."
    ],
    [
     "The input is the velocities of the particles. The output is the pressure on the wall.",
     "Đầu vào là vận tốc các hạt. Đầu ra là áp suất lên thành bình."
    ],
    [
     "We always check the output with physics laws.",
     "Ta luôn kiểm tra đầu ra bằng các định luật vật lí."
    ]
   ],
   "hoiGV": [
    [
     "What is the input of this simulation? What is the output?",
     "Đầu vào của mô phỏng là gì? Đầu ra là gì?",
     "Input: particle velocities; output: pressure (đầu vào: vận tốc hạt; đầu ra: áp suất)."
    ],
    [
     "Is an AI picture of molecules always correct?",
     "Hình phân tử do AI vẽ có luôn đúng không?",
     "No – compare it with the kinetic model (không – phải so với mô hình động học)."
    ]
   ],
   "lenh": [
    [
     "Name the input, the model and the output of this simulation.",
     "Gọi tên đầu vào, mô hình và đầu ra của hệ mô phỏng này."
    ]
   ],
   "tu": [
    [
     "input",
     "/ˈɪnpʊt/",
     "đầu vào"
    ],
    [
     "output",
     "/ˈaʊtpʊt/",
     "đầu ra"
    ],
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ]
   ],
   "meo": "Đáp ứng mục tiêu AI và khung 3439 NLc (AI xử lí dữ liệu khổng lồ về vị trí, vận tốc phân tử; mô phỏng 3D) và NLd (Input: vận tốc hạt; Model: động năng tịnh tiến; Output: áp suất thành bình) đúng như Phụ lục I/III. Không bắt buộc có mạng: giáo viên chuẩn bị sẵn 1–2 hình do AI tạo (có một hình sai, ví dụ phân tử khí xếp sát nhau như chất rắn) để học sinh nhận xét."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Sản phẩm số: infographic “Vì sao chất khí có áp suất?”",
    "en": "Digital product: infographic “Why do gases have pressure?”"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Sơ đồ va chạm của một phân tử với thành bình: Δp = 2mv, Δt = 2ℓ/v.",
       "en": "A diagram of one molecule hitting the wall: Δp = 2mv, Δt = 2ℓ/v."
      },
      {
       "vi": "Công thức p = (1/3)μm⟨v²⟩ = (2/3)μĒđ và ý nghĩa từng đại lượng.",
       "en": "The formula p = (1/3)μm⟨v²⟩ = (2/3)μĒk and the meaning of each quantity."
      },
      {
       "vi": "Hằng số Boltzmann k = R/N_A: “cầu nối” giữa một phân tử và một mol khí; Ēđ = (3/2)kT.",
       "en": "The Boltzmann constant k = R/N_A: a “bridge” between one molecule and one mole of gas; Ēk = (3/2)kT."
      },
      {
       "vi": "Một ví dụ thực tế (săm xe để ngoài nắng, bình xịt gần lửa…). Ghi nguồn hình; nếu dùng AI tạo hình, ghi rõ và kiểm tra đúng mô hình.",
       "en": "One real example (a tyre in the sun, a spray can near a fire…). Name your picture sources; if AI made a picture, say so and check it fits the model."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Công cụ gợi ý: phần mềm trình chiếu, ứng dụng thiết kế, hoặc vẽ tay rồi chụp ảnh. Khổ 1 trang, chữ to, ít chữ.",
      "en": "Suggested tools: presentation software, a design app, or draw by hand and take a photo. One page, big letters, few words."
     }
    }
   ],
   "giang": [
    [
     "Your group will design one infographic about this lesson.",
     "Nhóm em sẽ thiết kế một infographic về bài học."
    ],
    [
     "Use pictures, arrows and short words.",
     "Dùng hình, mũi tên và chữ ngắn gọn."
    ],
    [
     "Start now and finish at home.",
     "Bắt đầu ngay bây giờ và hoàn thành ở nhà."
    ]
   ],
   "hoiGV": [
    [
     "What is the most important picture in your infographic?",
     "Hình quan trọng nhất trong infographic của nhóm em là gì?",
     "A molecule bouncing off the wall (phân tử bật lại khỏi thành bình)."
    ]
   ],
   "lenh": [
    [
     "Plan your infographic on paper for five minutes.",
     "Phác thảo infographic trên giấy trong năm phút."
    ]
   ],
   "tu": [
    [
     "design",
     "/dɪˈzaɪn/",
     "thiết kế"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ]
   ],
   "meo": "Đáp ứng năng lực số 3.1.NC1a (Phụ lục I/III). Trên lớp chỉ lập dàn ý; sản phẩm nộp ở buổi sau (xem slide nhiệm vụ về nhà)."
  },
  {
   "phut": 6,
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
         "vi": "Mật độ phân tử μ là",
         "en": "The molecule density μ is"
        },
        "chon": [
         "số phân tử trong một đơn vị thể tích / the number of molecules per unit volume",
         "khối lượng riêng của khí / the density of the gas in kg/m³",
         "số mol khí / the number of moles",
         "số phân tử trong 1 mol / the number of molecules in 1 mole"
        ],
        "dung": 0,
        "dap": {
         "vi": "μ = N/V: số phân tử trong một đơn vị thể tích.",
         "en": "μ = N/V: the number of molecules per unit volume."
        }
       },
       {
        "cau": {
         "vi": "Động năng tịnh tiến trung bình của phân tử khí ở 0 °C (273 K) gần bằng",
         "en": "The average translational kinetic energy of a gas molecule at 0 °C (273 K) is about"
        },
        "chon": [
         "5,65·10⁻²¹ J / 5.65 × 10⁻²¹ J",
         "3,77·10⁻²¹ J / 3.77 × 10⁻²¹ J",
         "0 J / 0 J",
         "5,65·10⁻²³ J / 5.65 × 10⁻²³ J"
        ],
        "dung": 0,
        "dap": {
         "vi": "Ēđ = 1,5 · 1,38·10⁻²³ · 273 ≈ 5,65·10⁻²¹ J.",
         "en": "Ēk = 1.5 × 1.38 × 10⁻²³ × 273 ≈ 5.65 × 10⁻²¹ J."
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
         "vi": "Đun nóng đẳng tích một lượng khí, áp suất tăng vì",
         "en": "When a gas is heated at constant volume, its pressure rises because"
        },
        "chon": [
         "số phân tử tăng / the number of molecules rises",
         "động năng trung bình của phân tử tăng / the average kinetic energy of the molecules rises",
         "phân tử to ra / the molecules get bigger",
         "lực hút giữa các phân tử tăng / the attraction between molecules rises"
        ],
        "dung": 1,
        "dap": {
         "vi": "μ không đổi, Ēđ tăng theo T nên p = (2/3)μĒđ tăng.",
         "en": "μ is constant, Ēk rises with T, so p = (2/3)μĒk rises."
        }
       },
       {
        "cau": {
         "vi": "Hằng số Boltzmann bằng",
         "en": "The Boltzmann constant equals"
        },
        "chon": [
         "R·N_A / R × N_A",
         "R/N_A / R ÷ N_A",
         "N_A/R / N_A ÷ R",
         "3R/2 / 3R/2"
        ],
        "dung": 1,
        "dap": {
         "vi": "k = R/N_A.",
         "en": "k = R/N_A."
        }
       },
       {
        "cau": {
         "vi": "Ở cùng nhiệt độ, phân tử nào chuyển động nhanh nhất (trung bình)?",
         "en": "At the same temperature, which molecule moves fastest on average?"
        },
        "chon": [
         "H₂ (2 g/mol) / H₂",
         "N₂ (28 g/mol) / N₂",
         "O₂ (32 g/mol) / O₂",
         "CO₂ (44 g/mol) / CO₂"
        ],
        "dung": 0,
        "dap": {
         "vi": "H₂ nhẹ nhất nên nhanh nhất (√⟨v²⟩ ~ 1/√m).",
         "en": "H₂ is the lightest, so it is the fastest (√⟨v²⟩ ~ 1/√m)."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Ēđ = (3/2)kT”.",
         "en": "Read aloud in English: “Ēk = (3/2)kT”."
        },
        "dap": {
         "vi": "“The average kinetic energy equals three halves k T.”",
         "en": "“The average kinetic energy equals three halves k T.”"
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
     "We choose box number three (đội em chọn hộp số ba)."
    ],
    [
     "Can you explain your answer with a formula?",
     "Em giải thích bằng công thức được không?",
     "For example: Ēk = (3/2)kT, so a lighter molecule is faster (ví dụ: Ēđ = (3/2)kT nên phân tử nhẹ nhanh hơn)."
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
     "three halves",
     "/θriː hɑːvz/",
     "ba phần hai"
    ]
   ],
   "meo": "Câu hỏi tổng hợp từ hai bộ PowerPoint (KGV: Boltzmann, câu hỏi tr.50; PPTVL 12: đẳng tích, μ). Đã tính lại câu 2: 1,5·1,38·10⁻²³·273 = 5,65·10⁻²¹ J."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng",
    "en": "Period 2 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: giải thích hiện tượng",
    "en": "Application: explain these facts"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Săm xe đạp để ngoài nắng dễ bị nổ.** – Thể tích săm gần như không đổi; nhiệt độ tăng ⇒ Ēđ tăng ⇒ phân tử va chạm mạnh hơn ⇒ p tăng.",
       "en": "**A bicycle tyre left in the sun can burst.** – The volume is almost constant; temperature rises ⇒ Ēk rises ⇒ harder hits ⇒ p rises."
      },
      {
       "vi": "**Bơm xe đạp:** khí trong bơm (lượng khí xác định) tuân theo định luật Boyle khi nén chậm; khi khí đã vào săm, lượng khí trong săm tăng dần nên dùng phương trình Clapeyron pV = nRT.",
       "en": "**Pumping a bicycle tyre:** the air in the pump (fixed mass) follows Boyle's law if compressed slowly; once in the tyre, the amount of air keeps growing, so we use the Clapeyron equation pV = nRT."
      },
      {
       "vi": "**Nhiệt độ là gì?** – Theo thuyết động học phân tử, nhiệt độ tuyệt đối là số đo động năng trung bình của chuyển động nhiệt phân tử: T = 2Ēđ/(3k).",
       "en": "**What is temperature?** – In the kinetic theory, absolute temperature is a measure of the average kinetic energy of the molecules' random motion: T = 2Ēk/(3k)."
      }
     ]
    }
   ],
   "giang": [
    [
     "Use the model to explain things you see every day.",
     "Dùng mô hình để giải thích những điều em thấy hằng ngày."
    ],
    [
     "Hot gas means fast molecules and hard hits on the walls.",
     "Khí nóng nghĩa là phân tử nhanh và va chạm mạnh vào thành."
    ]
   ],
   "hoiGV": [
    [
     "Why should we not leave a spray can in a hot car?",
     "Vì sao không nên để bình xịt trong ô tô nóng?",
     "T rises, molecules move faster, pressure rises – it may explode (T tăng, áp suất tăng, có thể nổ)."
    ]
   ],
   "lenh": [
    [
     "Each group explains one fact to the class.",
     "Mỗi nhóm giải thích một hiện tượng trước lớp."
    ]
   ],
   "tu": [
    [
     "burst",
     "/bɜːst/",
     "nổ, vỡ"
    ],
    [
     "tyre",
     "/ˈtaɪə(r)/",
     "săm, lốp xe"
    ],
    [
     "spray can",
     "/spreɪ kæn/",
     "bình xịt"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, “VẬN DỤNG” (nhiệt độ là gì) và PPTVL 12, “Bài tập củng cố” (bơm xăm xe đạp: lúc chưa vào xăm tuân theo định luật Boyle, khi vào xăm dùng phương trình Clapeyron; so sánh phương trình trạng thái và phương trình Clapeyron)."
  },
  {
   "phut": 4,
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
        "kinetic molecular model",
        "mô hình động học phân tử"
       ],
       [
        "elastic collision",
        "va chạm đàn hồi"
       ],
       [
        "change in momentum",
        "độ biến thiên động lượng"
       ],
       [
        "mean square speed",
        "trung bình của bình phương tốc độ"
       ],
       [
        "number density",
        "mật độ phân tử"
       ],
       [
        "average translational kinetic energy",
        "động năng tịnh tiến trung bình"
       ],
       [
        "Boltzmann constant",
        "hằng số Boltzmann"
       ],
       [
        "Avogadro constant",
        "hằng số Avogadro"
       ],
       [
        "absolute temperature",
        "nhiệt độ tuyệt đối"
       ],
       [
        "random motion",
        "chuyển động hỗn loạn"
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
     "What does “translational” mean?",
     "“Translational” nghĩa là gì?",
     "Moving from place to place (tịnh tiến – dời chỗ)."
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
   "meo": "Mỗi đội cử 1 bạn lên ghép, đội nhanh nhất được cộng điểm. Bấm “↺ Xáo lại” để đổi vị trí thẻ. Rà soát theo tài liệu tập huấn (13/12/2026): trò chơi này là bước kiểm tra nhanh từ vựng cuối bài – 4 cặp lấy từ bảng từ vựng Lesson 12.12 (number density, average translational kinetic energy, Boltzmann constant, Avogadro constant); sửa nghĩa “số Avogadro” thành “hằng số Avogadro” theo tài liệu."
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
       "vi": "Áp suất khí do các phân tử va chạm vào thành bình. Một phân tử va chạm đàn hồi truyền cho thành động lượng 2mv.",
       "en": "Gas pressure comes from molecules hitting the walls. One elastic hit gives the wall a momentum of 2mv."
      },
      {
       "vi": "**p = (1/3)μm⟨v²⟩ = (2/3)μĒđ**, μ = N/V; ⟨v²⟩ là trung bình của bình phương tốc độ.",
       "en": "**p = (1/3)μm⟨v²⟩ = (2/3)μĒk**, μ = N/V; ⟨v²⟩ is the mean square speed."
      },
      {
       "vi": "**Ēđ = (3/2)kT**, k = R/N_A ≈ 1,38·10⁻²³ J/K; hệ quả p = μkT.",
       "en": "**Ēk = (3/2)kT**, k = R/N_A ≈ 1.38 × 10⁻²³ J/K; so p = μkT."
      },
      {
       "vi": "Nhiệt độ tuyệt đối là số đo động năng trung bình của phân tử. Cùng nhiệt độ: Ēđ như nhau, phân tử nhẹ chuyển động nhanh hơn.",
       "en": "Absolute temperature measures the average kinetic energy of molecules. At the same temperature: same Ēk, lighter molecules move faster."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Pressure comes from molecules hitting the walls.",
     "Cùng tổng kết. Áp suất do phân tử va chạm vào thành bình."
    ],
    [
     "Temperature tells us the average kinetic energy of the molecules.",
     "Nhiệt độ cho biết động năng trung bình của phân tử."
    ]
   ],
   "hoiGV": [
    [
     "Write the three formulas of this lesson from memory.",
     "Viết lại ba công thức của bài mà không nhìn sách.",
     "p = (1/3)μm⟨v²⟩; p = (2/3)μĒk; Ēk = (3/2)kT."
    ]
   ],
   "lenh": [
    [
     "Close your books and write the three formulas from memory.",
     "Gấp sách lại và viết ba công thức theo trí nhớ."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “TỔNG KẾT”; PPTVL 12, các kết luận mục I, II."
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
       "vi": "Xem lại kiến thức Bài 12; làm bài tập trong Sách bài tập và đề luyện tập trên trang.",
       "en": "Review Lesson 12; do the workbook exercises and the practice test on the website."
      },
      {
       "vi": "**Sản phẩm số (3.1.NC1a):** hoàn thành infographic “Vì sao chất khí có áp suất?” theo nhóm (đủ 4 nội dung ở slide 22), nộp bản số trước buổi sau.",
       "en": "**Digital product (3.1.NC1a):** finish your group infographic “Why do gases have pressure?” (all 4 parts on slide 22) and hand in the digital copy before the next lesson."
      },
      {
       "vi": "Hoàn thiện bảng tính dữ liệu 5 phân tử (slide 20); thử thêm 10 tốc độ do em tự chọn và nhận xét kết quả.",
       "en": "Finish the 5-molecule spreadsheet (slide 20); try 10 speeds of your own and comment on the result."
      },
      {
       "vi": "Chuẩn bị Bài 13. Bài tập về khí lí tưởng: ôn lại các định luật Boyle, Charles, phương trình trạng thái, phương trình Clapeyron.",
       "en": "Prepare Lesson 13. Problems on ideal gases: review Boyle's law, Charles's law, the equation of state and the Clapeyron equation."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, finish your infographic with your group.",
     "Bài về nhà: hoàn thành infographic cùng nhóm."
    ],
    [
     "Next lesson we solve many problems about ideal gases.",
     "Buổi sau chúng ta giải nhiều bài tập về khí lí tưởng."
    ]
   ],
   "hoiGV": [
    [
     "Which formulas will you review for Lesson 13?",
     "Em sẽ ôn những công thức nào cho Bài 13?",
     "Boyle, Charles, p₁V₁/T₁ = p₂V₂/T₂, pV = nRT."
    ]
   ],
   "lenh": [
    [
     "Send your infographic to the class group.",
     "Gửi infographic vào nhóm lớp."
    ]
   ],
   "tu": [
    [
     "homework",
     "/ˈhəʊmwɜːk/",
     "bài về nhà"
    ]
   ],
   "meo": "Theo PowerPoint KGV, “HƯỚNG DẪN VỀ NHÀ”. Tiêu chí infographic gợi ý: đúng kiến thức (5 điểm), trình bày trực quan (3 điểm), ghi nguồn và ghi rõ phần dùng AI (2 điểm)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 13. Bài tập về khí lí tưởng.",
      "en": "See you in Lesson 13. Problems on ideal gases."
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
