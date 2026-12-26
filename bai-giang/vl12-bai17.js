/* Bài giảng song ngữ – Vật lí 12 – Chương III. Từ trường – Bài 17. Máy phát điện xoay chiều
   NGUỒN ĐÃ ĐỐI CHIẾU
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 3 tiết, tuần 22–23; yêu cầu cần đạt,
     năng lực số 3.1.NC1a, 5.2.NC1b, 1.3.NC1b; mục tiêu tích hợp AI; khung 3439 NLc, NLd.
   - PowerPoint bộ KGV: "VL12_KNTT_C3. Bài 17. Máy phát điện xoay chiều.pptx" (khởi động “dòng điện xoay chiều được tạo ra bằng cách nào?”;
     Hoạt động SGK tr.72 (vị trí e cực đại, chứng minh e = BSωcos(ωt + φ)); nhiệm vụ thiết kế phương án; Hoạt động tr.74 với đồ thị Hình 17.3;
     cấu tạo, nguyên tắc máy phát; ứng dụng và quy tắc an toàn, Hoạt động tr.76; 5 câu luyện tập; vận dụng: mô hình máy phát điện sóng biển).
   - PowerPoint bộ PPTVL 12: "Bài 17 Máy phát điện.pptx" (fileId 1nLLIt5jYvI1Lvkkwdy_32NznbX-UPaXd): khởi động nối ô (từ thông, định luật Lenz,
     định luật Faraday, hiện tượng cảm ứng điện từ) và 3 cách làm thay đổi từ thông; định nghĩa giá trị hiệu dụng theo tác dụng nhiệt;
     PHT 2–4; hai cách cấu tạo máy phát (cách 2: rôto là nam châm điện nuôi bằng dòng một chiều); nhóm chẵn/lẻ (kĩ thuật khăn trải bàn);
     các tác dụng của dòng điện xoay chiều; 5 câu hỏi tính toán; phần mở rộng.
   - Trang bài học bai/vl12-b17-may-phat-dien-xoay-chieu.json (tên tiếng Anh, thuật ngữ); hình dùng lại: ../bai/hinh/vl12-b17-suat-dien-dong.svg.
   Công cụ đọc PowerPoint chỉ trả chữ (mất công thức, hình): công thức dựng lại theo SGK; Hình 17.2 vẽ lại thành sơ đồ khung dây quay,
   Hình 17.3 vẽ lại theo đúng số liệu lời giải của KGV (T = 0,02 s, I₀ = 4 A, t = 0 thì i = 0 và đang tăng) – thư mục vl12-bai17/.
   ĐÃ BỎ / ĐÃ SỬA / CẦN XEM LẠI (thầy xem lại):
   - KGV câu 5 (động cơ có hệ số công suất 0,88, hiệu suất ≥ 50%) vượt yêu cầu cần đạt Bài 17 → bỏ.
   - KGV câu 4 (hai máy phát, f = pn): công thức f = pn (p cặp cực, n vòng/s) không thuộc yêu cầu cần đạt → để ở hộp quà, ghi “mở rộng”;
     tính lại: 27p = 4n, 10 ≤ n ≤ 20 → p = 2, n = 13,5 vòng/s, f = 54 Hz (khớp đáp án D của KGV).
   - PPTVL câu 1: mất giá trị B khi đọc → dùng B = √2/(5π) T (đề quen thuộc với N = 500, S = 220 cm², 50 vòng/s), E₀ = 220√2 V ≈ 311 V.
   - PPTVL câu 2: hệ số bị mất; bài giảng viết i = 2√2cos(100πt + π/6) (A) để phương án “cường độ hiệu dụng 2 A” đúng; đáp án sai vẫn là
     “tần số là 100π” (không đổi theo hệ số).
   - PPTVL câu 4: u = 200cos(100πt − π/4) (V), t = 5 ms → u = 100√2 V ≈ 141 V; các phương án đọc được (±200 V, ±110 V) không khớp
     (có thể mất dấu √) → bài giảng tự đặt lại phương án.
   - KGV, PHT 3 ghi “cuộn dây là stato quay” → sửa: trong cách thứ nhất, khung dây là RÔTO (quay), nam châm là stato.
   - Bỏ tên/số điện thoại tác giả trong tệp PPTVL; KGV dùng hình/video minh hoạ → thay bằng sơ đồ, không dùng video.
   QUY ƯỚC DỮ LIỆU (như bài mẫu vl12-bai01.js): giang = [câu tiếng Anh, nghĩa]; hoiGV = [câu hỏi, nghĩa, gợi ý trả lời];
   lenh = câu lệnh lớp học; tu = [thuật ngữ, IPA Anh–Anh, nghĩa]; meo = gợi ý dạy học; them: true = phần thêm ngoài kế hoạch.
   Tiếng Việt dùng dấu phẩy thập phân (0,02), tiếng Anh dùng dấu chấm (0.02). Liên kết ngoài chỉ có ở khối thiNghiem (slide 10).
   Rà soát 13/12/2026: đối chiếu số trang/câu hỏi với SGK (lời giải SGK trên loigiaihay.com, vietjack.com): Câu hỏi mở đầu và
   Câu hỏi 1–2 tr72 (Hình 17.2: e cực đại ở vị trí 1, 5), Hoạt động tr73, Hoạt động tr74 (Hình 17.3: T = 0,02 s, I₀ = 4 A, φ = −π/2 – khớp),
   Hoạt động tr75, Hoạt động 1 tr76, Hoạt động 2 tr77 → sửa ghi nguồn ở slide 8 (“Hoạt động” → Câu hỏi 1–2), 9, 16, 17, 18 (an toàn điện
   là Hoạt động 2 tr77, không phải tr76). Slide 14: bỏ ý “đồ thị điện áp” của mô phỏng PhET (mô phỏng máy phát PhET chỉ có đèn, vôn kế),
   đồ thị hình sin xem bằng video dao động kí. Hình: bỏ kí tự vectơ U+20D7 không hiển thị (khung-day-quay.svg); dời nhãn trục t khỏi chỗ
   đường cong cắt trục (do-thi-i.svg); thêm hai-cach-cau-tao.svg (slide 16). Thêm slide 10 Góc thí nghiệm (PhET Faraday's Electromagnetic Lab
   – Generator; video x7fsqiwa78o), các slide sau lùi 1 số; thêm khbd. Đã tính lại mọi đáp số (50 Hz; 5 A; 311 V; 2√2 A; 4 A;
   314 V/222 V; 220√2 V; 0; 141 V; e = 2cos(100πt − π/4); 54 Hz; bảng 5 A/7,07 A, 0,2 A/0,283 A): đều đúng.
   Thầy xem lại: màn hình Generator của PhET (tên nút) – chạy thử trước; độ dài video.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 7 hoạt động HĐ1. (8'), HĐ2.1. (33'), HĐ2.2. (25'), HĐ2.3. (17'), HĐ2.4. (18'), HĐ3. (22'), HĐ4. (5'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai17",
 "tomTat": "../#/bai/bai-17-may-phat-dien-xoay-chieu",
 "tieuDe": {
  "vi": "Bài 17. Máy phát điện xoay chiều",
  "en": "Lesson 17. Alternating current generators"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 22–23 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, ti vi (hoặc máy chiếu), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video (slide 10).",
     "en": "Computer, TV (or projector), speakers; this bilingual slideshow; Internet for the PhET simulation and the video (slide 10)."
    },
    {
     "vi": "Mô hình máy phát điện xoay chiều quay tay (nếu có) kèm đèn LED hoặc vôn kế xoay chiều; một cục sạc điện thoại để đọc nhãn.",
     "en": "A hand-cranked AC generator model (if available) with an LED or an AC voltmeter; a phone charger for reading the label."
    },
    {
     "vi": "Phiếu học tập số 2–4 (đồ thị Hình 17.3, nguyên tắc hoạt động, an toàn điện); giấy A0, bút dạ cho thảo luận nhóm (kĩ thuật khăn trải bàn).",
     "en": "Worksheets 2–4 (Figure 17.3 graph, how it works, electrical safety); A0 paper and markers for group work (placemat technique)."
    },
    {
     "vi": "Tệp bảng tính mẫu U, U₀, I, I₀.",
     "en": "A sample spreadsheet of U, U₀, I, I₀."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 12, vở ghi, máy tính cầm tay (chế độ radian); ôn Bài 16 (từ thông, định luật Lenz, Faraday).",
     "en": "Physics 12 textbook, notebook, calculator (radian mode); review Lesson 16 (flux, Lenz's and Faraday's laws)."
    },
    {
     "vi": "Mỗi nhóm một điện thoại hoặc máy tính có trình duyệt và ứng dụng bảng tính; bảng con.",
     "en": "One phone or computer per group with a browser and a spreadsheet app; mini whiteboards."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – tài liệu không có dự án cho chương Từ trường; có thể cho nhóm trình bày bằng tiếng Anh (3–5 phút) mô hình máy phát điện sóng biển ở slide 23 (“Our wave generator”). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – the guide has no project for the magnetic fields chapter; groups can present their wave-power generator model from slide 23 in English (3–5 minutes, “Our wave generator”). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 12.17, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "alternating current (AC)",
     "am": "/ˈɔːltəneɪtɪŋ ˈkʌrənt/",
     "nghia": "dòng điện xoay chiều",
     "cau": "Alternating current is widely used in everyday life and in industry."
    },
    {
     "tu": "electromotive force (e.m.f.)",
     "am": "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "nghia": "suất điện động",
     "cau": "An alternating electromotive force is induced when the coil rotates in the magnetic field."
    },
    {
     "tu": "root-mean-square (r.m.s.)",
     "am": "/ˌruːt miːn ˈskweə(r)/",
     "nghia": "giá trị hiệu dụng",
     "cau": "Most AC voltmeters and ammeters are calibrated to display root-mean-square values."
    },
    {
     "tu": "angular frequency",
     "am": "/ˈæŋɡjələ(r) ˈfriːkwənsi/",
     "nghia": "tần số góc",
     "cau": "The e.m.f. produced by the generator varies sinusoidally with an angular frequency equal to the angular speed of the coil."
    },
    {
     "tu": "period",
     "am": "/ˈpɪəriəd/",
     "nghia": "chu kì",
     "cau": "The time taken for the alternating current to complete one full cycle is called the period."
    },
    {
     "tu": "frequency",
     "am": "/ˈfriːkwənsi/",
     "nghia": "tần số",
     "cau": "The frequency of the alternating current is directly related to the rotational speed of the rotor."
    },
    {
     "tu": "phase difference",
     "am": "/feɪz ˈdɪfrəns/",
     "nghia": "độ lệch pha",
     "cau": "The three coils in a three-phase generator produce outputs with a phase difference of 120 degrees."
    },
    {
     "tu": "rotor",
     "am": "/ˈrəʊtə(r)/",
     "nghia": "rôto",
     "cau": "In many modern AC generators, the rotor acts as a spinning electromagnet to provide the magnetic field."
    },
    {
     "tu": "stator",
     "am": "/ˈsteɪtə(r)/",
     "nghia": "stato",
     "cau": "The stator contains stationary coils where the alternating current is induced."
    },
    {
     "tu": "three-phase",
     "am": "/ˌθriː ˈfeɪz/",
     "nghia": "ba pha",
     "cau": "Three-phase generators are preferred for efficient power transmission over long distances."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Mô tả nguyên tắc hoạt động",
       "en": "Describing how a device works"
      },
      "mau": [
       "When the coil rotates in the magnetic field, the magnetic flux through it changes, so an alternating e.m.f. is induced.",
       "The rotor turns and the stator stays still."
      ]
     },
     {
      "chucNang": {
       "vi": "Đọc biểu thức, đồ thị",
       "en": "Reading an equation or a graph"
      },
      "mau": [
       "The peak current is … amperes and the period is … seconds.",
       "From the graph, the current is zero at t = 0 and then increases."
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả có đơn vị",
       "en": "Calculating and giving a result with a unit"
      },
      "mau": [
       "The angular frequency is … radians per second.",
       "The r.m.s. voltage is the peak voltage divided by root two, so it is … volts."
      ]
     },
     {
      "chucNang": {
       "vi": "Giải thích, đánh giá một nhận định",
       "en": "Explaining and evaluating a claim"
      },
      "mau": [
       "This claim is wrong because the frequency depends only on the rotation speed.",
       "A stronger magnet increases the peak e.m.f. but not the frequency."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi trình bày phương án máy phát trên giấy A0, đọc đồ thị Hình 17.3, trình bày ứng dụng và quy tắc an toàn (khăn trải bàn), kiểm chứng câu trả lời của chatbot và trình bày mô hình máy phát điện sóng biển.",
     "en": "Ss produce English sentences when they present their generator designs on A0 paper, read the graph in Figure 17.3, present the uses and safety rules (placemat), check the chatbot's answer and present the wave-power generator model."
    }
   },
   "c4": {
    "content": {
     "vi": "Nguyên tắc tạo dòng điện xoay chiều; e = E₀cos(ωt + φ₀), E₀ = NBSω; T, f, ω; giá trị cực đại và hiệu dụng I = I₀/√2, U = U₀/√2; cấu tạo máy phát (stato, rôto); ứng dụng và an toàn điện.",
     "en": "How AC is produced; e = E₀ cos(ωt + φ₀), E₀ = NBSω; T, f, ω; peak and r.m.s. values I = I₀/√2, U = U₀/√2; the parts of a generator (stator, rotor); uses of AC and electrical safety."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả máy phát, đọc biểu thức và đồ thị, nêu kết quả có đơn vị, đánh giá một nhận định.",
     "en": "Use the key words and the sentence frames in b) to describe a generator, read equations and graphs, give results with units and evaluate a claim."
    },
    "cognition": {
     "vi": "Thiết kế phương án (sáng tạo); suy ra biểu thức e từ Φ; đọc đồ thị i – t; phân biệt ω và f, giá trị cực đại và hiệu dụng; phát hiện lỗi trong câu trả lời của AI.",
     "en": "Design a method (creating); derive e from Φ; read an i–t graph; tell ω from f and peak values from r.m.s. values; spot the error in an AI answer."
    },
    "culture": {
     "vi": "Lưới điện Việt Nam 220 V – 50 Hz; thuỷ điện, điện gió và ý tưởng điện sóng biển cho vùng biển địa phương; quy tắc an toàn điện trong gia đình.",
     "en": "Vietnam's 220 V, 50 Hz grid; hydro and wind power and the idea of wave power for our coastal area; electrical safety rules at home."
    }
   },
   "phieu": {
    "tomTat": [
     "An alternating current (AC) is produced by electromagnetic induction when a coil of N turns and area S rotates at a constant angular frequency ω in a uniform magnetic field B (many English books write the area as A).",
     "The induced electromotive force (e.m.f.) varies sinusoidally with time: e = E₀cos(ωt + φ₀), where the peak e.m.f. is E₀ = NBSω. The period is T = 2π/ω and the frequency is f = 1/T = ω/2π.",
     "The root-mean-square (r.m.s.) values are related to the peak values by I = I₀/√2 and U = U₀/√2. AC meters and the labels on devices show r.m.s. values.",
     "A generator has a stator (the part that stays still) and a rotor (the part that turns)."
    ],
    "viDu": {
     "de": "A rectangular coil with 500 turns and an area of 0.040 m² rotates at a constant 50 revolutions per second in a uniform magnetic field of flux density 0.20 T. Calculate the peak e.m.f. and the r.m.s. e.m.f. generated by the coil.",
     "buoc": [
      "Step 1 – Identify the known values: N = 500, S = 0.040 m², B = 0.20 T, f = 50 Hz. Find the angular frequency: ω = 2πf = 2π × 50 = 100π rad/s ≈ 314 rad/s.",
      "Step 2 – Write the formulas: E₀ = NBSω and E = E₀/√2.",
      "Step 3 – Substitute and conclude: E₀ = 500 × 0.20 × 0.040 × 100π = 400π ≈ 1257 V; E = 1257/√2 ≈ 889 V. The peak e.m.f. is about 1257 V and the r.m.s. e.m.f. is about 889 V."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "An AC voltmeter connected to a wall socket shows 220 V. This value is the",
      "chon": [
       "peak voltage.",
       "r.m.s. voltage.",
       "instantaneous voltage at t = 0.",
       "angular frequency."
      ],
      "dung": 1,
      "dap": "B. AC meters show r.m.s. values; the peak voltage is 220√2 ≈ 311 V."
     },
     {
      "loai": "ghep",
      "de": "Match each word with its meaning.",
      "cap": [
       [
        "rotor",
        "rôto"
       ],
       [
        "stator",
        "stato"
       ],
       [
        "angular frequency",
        "tần số góc"
       ],
       [
        "phase difference",
        "độ lệch pha"
       ]
      ],
      "dap": "1 – rôto; 2 – stato; 3 – tần số góc; 4 – độ lệch pha."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks: The time taken for one full cycle is the ______. The number of cycles per second is the ______. The part of a generator that turns is the ______.",
      "dap": "period; frequency; rotor."
     },
     {
      "loai": "tinh",
      "de": "An AC generator produces an alternating voltage u = 311cos(100πt), where u is in volts and t is in seconds. (a) State the peak voltage and calculate the r.m.s. voltage. (b) Find the frequency and the period of the voltage.",
      "dap": "(a) U₀ = 311 V; U = 311/√2 ≈ 220 V. (b) ω = 100π rad/s, so f = ω/2π = 50 Hz and T = 1/f = 0.02 s."
     },
     {
      "loai": "dungSai",
      "de": "A coil of 200 turns and area 0.050 m² rotates at 25 revolutions per second in a uniform magnetic field of 0.10 T.",
      "y": [
       {
        "en": "The angular frequency of the coil is 50π rad/s.",
        "dung": true
       },
       {
        "en": "The peak e.m.f. is about 157 V.",
        "dung": true
       },
       {
        "en": "The r.m.s. e.m.f. is about 222 V.",
        "dung": false
       },
       {
        "en": "If the coil rotates twice as fast, both the frequency and the peak e.m.f. double.",
        "dung": true
       }
      ],
      "dap": "a True: ω = 2π × 25 = 50π ≈ 157 rad/s. b True: E₀ = NBSω = 200 × 0.10 × 0.050 × 50π = 50π ≈ 157 V. c False: E = E₀/√2 ≈ 111 V (222 V is E₀√2, a wrong operation). d True: f is proportional to the rotation speed and E₀ = NBSω is proportional to ω."
     },
     {
      "loai": "tinh",
      "de": "An alternating current with a peak value of 6.0 A flows through a 15 Ω resistor. Calculate the thermal energy produced in the resistor in 5.0 minutes. (Hint: use the r.m.s. current to find the average power.)",
      "dap": "I = I₀/√2 = 6.0/√2 ≈ 4.24 A; P = I²R = (6.0²/2) × 15 = 18 × 15 = 270 W; Q = Pt = 270 × 300 = 8.1 × 10⁴ J."
     },
     {
      "loai": "giaiThich",
      "de": "A chatbot claims: “To raise the frequency of a generator from 50 Hz to 60 Hz, use a magnet that is 20% stronger.” Do you agree? Explain using the formulas for f and E₀.",
      "dap": "No. The frequency f = ω/2π depends only on how fast the rotor turns, so the rotor must turn 20% faster. A stronger magnet (larger B) only increases the peak e.m.f. E₀ = NBSω; it does not change the frequency."
     },
     {
      "loai": "tinh",
      "de": "(Extension) In a simple three-phase AC generator, three identical coils are placed symmetrically around the rotor, so their e.m.f.s have a phase difference of 2π/3 rad. The e.m.f. in the first coil is e₁ = E₀cos(ωt). Write the expressions for the e.m.f.s e₂ and e₃ in the other two coils.",
      "dap": "e₂ = E₀cos(ωt − 2π/3) and e₃ = E₀cos(ωt + 2π/3) (the same as E₀cos(ωt − 4π/3)). The three e.m.f.s have the same peak value and frequency but are 120° apart."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet 17 (Lesson 12.17), tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 3 – Lớp 12): giữ ví dụ mẫu và 3 câu hỏi của tài liệu (câu 4, 6 và câu 8 – câu ba pha để ở mức mở rộng vì SGK Bài 17 không có máy phát ba pha); kí hiệu viết theo SGK (S, e, u thay cho A, E, V của tài liệu); thêm câu chọn đáp án, nối cột, điền khuyết, Đúng/Sai và câu đánh giá câu trả lời của chatbot. Đã tính lại mọi đáp số (1257 V và 889 V; 220 V, 50 Hz, 0,02 s; 157 V và 111 V; 8,1·10⁴ J) – số liệu của tài liệu đúng, không phải chỉnh."
   },
   "docCongThuc": [
    [
     "e = E₀cos(ωt + φ₀)",
     "e equals E nought cos, open bracket, omega t plus phi nought, close bracket",
     "The instantaneous e.m.f. varies as a cosine function of time."
    ],
    [
     "E₀ = NBSω",
     "E nought equals N B S omega",
     "The peak e.m.f. equals the number of turns times the flux density times the area times the angular frequency."
    ],
    [
     "ω = 2πf = 2π/T",
     "omega equals two pi f, equals two pi over T",
     "The angular frequency is two pi times the frequency, or two pi divided by the period."
    ],
    [
     "I = I₀/√2",
     "I equals I nought over root two",
     "The r.m.s. current equals the peak current divided by the square root of two (the same for voltage: U = U₀/√2)."
    ],
    [
     "50 Hz; 100π rad/s",
     "fifty hertz; one hundred pi radians per second",
     "The frequency and the angular frequency of the mains supply in Vietnam."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Mô tả đúng nguyên tắc tạo dòng điện xoay chiều và cấu tạo máy phát (stato, rôto, vành khuyên – chổi quét).",
      "en": "Describes correctly how AC is produced and the parts of a generator (stator, rotor, slip rings and brushes)."
     },
     {
      "vi": "Tính đúng ω, T, f, E₀ = NBSω; phân biệt giá trị cực đại và hiệu dụng (chia √2).",
      "en": "Calculates ω, T, f and E₀ = NBSω correctly; tells peak values from r.m.s. values (dividing by √2)."
     },
     {
      "vi": "Đọc được đồ thị i – t, viết được biểu thức i; nêu được quy tắc an toàn điện.",
      "en": "Reads an i–t graph and writes the equation for i; states the electrical safety rules."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: alternating current, electromotive force, root-mean-square, frequency, period, rotor, stator.",
      "en": "Uses the key words correctly: alternating current, electromotive force, root-mean-square, frequency, period, rotor, stator."
     },
     {
      "vi": "Đọc đúng công thức và đơn vị (“E nought equals N B S omega”, “hertz”, “radians per second”), mô tả máy phát bằng câu theo mẫu.",
      "en": "Reads formulas and units correctly (“E nought equals N B S omega”, “hertz”, “radians per second”) and describes a generator with a sentence frame."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức suất điện động cực đại của máy phát và công thức giá trị hiệu dụng (đọc bằng tiếng Anh).",
      "en": "Write the formula for the peak e.m.f. of a generator and the formula for an r.m.s. value, and say them in English."
     },
     {
      "vi": "u = 220√2cos(100πt) (V). Tìm U₀, U, f.",
      "en": "u = 220√2cos(100πt) V. Find U₀, U and f."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của: root-mean-square, rotor, stator.",
      "en": "Write the Vietnamese meaning of: root-mean-square, rotor, stator."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu – Xác định vấn đề “Làm thế nào để từ thông biến thiên liên tục?” (8 phút)",
     "en": "Activity 1. Warm-up: how can the magnetic flux keep changing? (8 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 8,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn từ thông, định luật Lenz, Faraday; nêu vấn đề tạo dòng điện đổi chiều liên tục; tạo hứng thú.",
     "en": "Review flux, Lenz's and Faraday's laws; raise the problem of making a current that keeps changing direction."
    },
    "noiDung": {
     "vi": "Mục tiêu, năng lực số và AI; bảng nối khái niệm Bài 16; câu hỏi mở đầu SGK tr72; ô chữ 6 hàng, từ khoá MAGNET.",
     "en": "Objectives, digital skills and AI; the Lesson 16 matching table; the starting question (p. 72); a 6-row crossword, keyword MAGNET."
    },
    "sanPham": {
     "vi": "Bảng nối đúng; ý kiến của nhóm trên bảng con (cho nam châm hoặc cuộn dây chuyển động luân phiên, quay); từ khoá MAGNET.",
     "en": "The matched table; group ideas on mini boards (move or turn the magnet or the coil again and again); the keyword MAGNET."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4); chiếu bảng nối và câu hỏi “The current in your home changes direction 100 times a second. How can we produce it?” (slide 5); tổ chức ô chữ 4 đội (slide 6).",
      "en": "T introduces the lesson, the objectives, digital skills and AI (slides 1–3); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4); T shows the matching table and asks “The current in your home changes direction 100 times a second. How can we produce it?” (slide 5); T runs the crossword with 4 teams (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we start Lesson 17: alternating current generators.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 17: Máy phát điện xoay chiều."
       ],
       [
        "First, here is the vocabulary list. Take two minutes to read the third column.",
        "Trước tiên, đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "The current in your home changes direction 100 times a second. How can we produce it?",
        "Dòng điện trong nhà em đổi chiều 100 lần mỗi giây. Làm sao tạo ra nó?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; nhóm thảo luận 1 phút, ghi ý kiến lên bảng con; các đội chọn hàng ô chữ, đánh vần đáp án tiếng Anh.",
      "en": "Ss read the vocabulary list silently and repeat the words after T; the groups discuss for 1 minute and write their ideas on mini boards; the teams choose crossword rows and spell the answers in English.",
      "noi": [
       [
        "Listen and repeat: alternating current, electromotive force, root-mean-square.",
        "Nghe và nhắc lại: alternating current, electromotive force, root-mean-square."
       ],
       [
        "Discuss in your group for one minute. Write your idea on the mini board.",
        "Thảo luận nhóm một phút. Ghi ý kiến lên bảng con."
       ]
      ]
     },
     "baoCao": {
      "vi": "Các nhóm giơ bảng con; đội trả lời đúng được điểm (tiếng Anh 2 điểm, tiếng Việt 1 điểm).",
      "en": "The groups hold up their mini boards; teams with correct answers get points (2 points in English, 1 point in Vietnamese).",
      "noi": [
       [
        "Show me your boards, please.",
        "Các em giơ bảng con lên."
       ],
       [
        "Team one, choose a row and spell the word.",
        "Đội một chọn hàng và đánh vần từ."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV ghi nhận các ý kiến, chưa kết luận; dẫn vào mục I: làm cho từ thông qua khung dây biến thiên điều hoà.",
      "en": "T acknowledges the ideas without concluding yet and leads into Part I: making the flux through a coil change sinusoidally.",
      "noi": [
       [
        "Interesting ideas! Let's find out how a generator does it.",
        "Ý tưởng thú vị! Cùng tìm hiểu máy phát làm điều đó thế nào."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Thiết kế, thử phương án và nêu nguyên tắc tạo ra dòng điện xoay chiều (33 phút)",
     "en": "Activity 2.1. Designing a way to produce alternating current (33 min)"
    },
    "slide": [
     7,
     10
    ],
    "tiet": 1,
    "phut": 33,
    "phuongPhap": {
     "vi": "Phương pháp: thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: experimental method (students do experiments in groups), visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Mô tả được phương pháp tạo ra dòng điện xoay chiều dựa trên hiện tượng cảm ứng điện từ; thảo luận thiết kế được phương án; viết được e = E₀cos(ωt + φ₀), E₀ = NBSω.",
     "en": "Describe how to produce AC by electromagnetic induction; design a method in groups; write e = E₀ cos(ωt + φ₀), E₀ = NBSω."
    },
    "noiDung": {
     "vi": "Khung dây quay đều trong từ trường đều (Hình 17.2); Câu hỏi 1–2 tr72 (vị trí e cực đại, chứng minh e = BSωcos(ωt − π/2)); Hoạt động tr73 (vành khuyên, chổi quét, phương án); mô phỏng PhET và video dao động kí (phần thêm).",
     "en": "A coil rotating in a uniform field (Figure 17.2); Questions 1–2, p. 72; Activity, p. 73 (slip rings, brushes, design); PhET and the oscilloscope video (optional)."
    },
    "sanPham": {
     "vi": "Công thức e, E₀, T, f trong vở; lời giải Câu hỏi 1–2; bản vẽ phương án trên giấy A0; dự đoán và kết quả quan sát mô phỏng, video.",
     "en": "The formulas in notebooks; answers to Questions 1–2; each group's design on A0 paper; predictions and observations."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu Hình 17.2 (slide 7), giảng nguyên tắc; giao cặp làm Câu hỏi 1–2 trong 4 phút (slide 8); giao nhóm 4 thiết kế phương án trên giấy A0 (slide 9): “Now you are engineers. Design a machine that makes AC.”; nếu còn giờ, mở góc thí nghiệm (slide 10).",
      "en": "T shows Figure 17.2 (slide 7) and explains the principle; T asks pairs to answer Questions 1–2 in 4 minutes (slide 8); T asks groups of four to design a method on A0 paper (slide 9): “Now you are engineers. Design a machine that makes AC.”; if there is time, T opens the experiment corner (slide 10).",
      "noi": [
       [
        "When the coil rotates in a uniform field, the flux through it changes all the time.",
        "Khi khung dây quay trong từ trường đều, từ thông qua nó biến thiên liên tục."
       ],
       [
        "Now you are engineers. Design a machine that makes AC.",
        "Bây giờ các em là kĩ sư. Hãy thiết kế một máy tạo ra dòng điện xoay chiều."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh lấy đạo hàm của Φ, đổi sin thành cos; nhóm vẽ sơ đồ (nam châm, khung dây, bộ phận quay, vành khuyên – chổi quét); ghi dự đoán rồi quan sát mô phỏng và video.",
      "en": "Ss take the derivative of Φ and change sine into cosine; the groups draw a diagram (magnet, coil, rotating part, slip rings and brushes); they write a prediction, then observe the simulation and the video.",
      "noi": [
       [
        "Work in pairs. You have four minutes.",
        "Làm việc theo cặp. Các em có bốn phút."
       ],
       [
        "Label the magnet, the coil, the slip rings and the brushes.",
        "Ghi tên nam châm, khung dây, vành khuyên và chổi quét."
       ]
      ]
     },
     "baoCao": {
      "vi": "Một cặp trình bày lời giải trên bảng; đại diện nhóm trình bày phương án bằng câu tiếng Anh ngắn; lớp so sánh dự đoán với mô phỏng.",
      "en": "One pair presents the solution on the board; group representatives present their designs in short English sentences; the class compares the predictions with the simulation.",
      "noi": [
       [
        "Our generator works like this: first …, then …",
        "Máy phát của nhóm em hoạt động thế này: đầu tiên …, sau đó …"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: nguyên tắc là làm từ thông qua khung dây biến thiên điều hoà; e cực đại khi mặt khung song song với đường sức (Φ = 0); muốn đổi f thì đổi tốc độ quay, muốn đổi E₀ thì đổi ω, B, S, N. Hết tiết 1.",
      "en": "T concludes: the principle is to make the flux through the coil change sinusoidally; e is maximum when the plane of the coil is parallel to the field lines (Φ = 0); to change f, change the rotation speed; to change E₀, change ω, B, S or N. End of Period 1.",
      "noi": [
       [
        "The peak e.m.f. E nought equals N B S omega.",
        "Suất điện động cực đại E₀ bằng N B S ω."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Xác định các đại lượng đặc trưng của dòng điện xoay chiều (25 phút)",
     "en": "Activity 2.2. The quantities that describe alternating current (25 min)"
    },
    "slide": [
     11,
     14
    ],
    "tiet": 1,
    "phut": 25,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị). Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, modelling (graphs). Techniques: think – pair – share, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu và phân biệt được chu kì T, tần số f, giá trị cực đại (I₀, U₀) và giá trị hiệu dụng (I, U); đọc được đồ thị i – t. Dùng phần mềm mô phỏng làm giải pháp công nghệ để hình dung sự biến thiên của dòng điện (5.2.NC1b, NLc); tổ chức dữ liệu I₀, I, U₀, U trong bảng tính có cấu trúc (1.3.NC1b).",
     "en": "State and tell apart T, f, peak values (I₀, U₀) and r.m.s. values (I, U); read an i–t graph. Use a simulation to picture how the current changes (5.2.NC1b, NLc); organise I₀, I, U₀, U in a structured spreadsheet (1.3.NC1b)."
    },
    "noiDung": {
     "vi": "u = U₀cos(ωt + φᵤ), i = I₀cos(ωt + φᵢ); định nghĩa giá trị hiệu dụng theo tác dụng nhiệt, I = I₀/√2, U = U₀/√2; Hoạt động tr74 (Hình 17.3). Tìm và chạy mô phỏng máy phát; lập bảng Thiết bị – U – U₀ – I – I₀ bằng công thức =B2*SQRT(2).",
     "en": "u = U₀ cos(ωt + φᵤ), i = I₀ cos(ωt + φᵢ); the r.m.s. value by the heating effect; Activity, p. 74 (Figure 17.3). Find and run a generator simulation; build a Device – U – U₀ – I – I₀ table with =B2*SQRT(2)."
    },
    "sanPham": {
     "vi": "Đáp án câu hỏi nhanh (50 Hz; 5 A; 4 A); phiếu học tập số 2: T = 0,02 s, f = 50 Hz, I₀ = 4 A, I ≈ 2,83 A, i = 4cos(100πt − π/2) (A). Nhận xét về kim vôn kế và độ sáng đèn khi quay nhanh; tệp bảng tính của nhóm (ấm điện 5 A, 7,07 A; bóng đèn 0,2 A, 0,283 A).",
     "en": "Quick-question answers (50 Hz; 5 A; 4 A); Worksheet 2: T = 0.02 s, f = 50 Hz, I₀ = 4 A, I ≈ 2.83 A, i = 4 cos(100πt − π/2) A. Comments on the needle and the bulb; each group's spreadsheet (kettle 5 A, 7.07 A; lamp 0.2 A, 0.283 A)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu biểu thức u, i (slide 11), yêu cầu đọc to công thức bằng tiếng Anh; nêu định nghĩa giá trị hiệu dụng và cho xem nhãn cục sạc (slide 12); giao cặp làm phiếu học tập số 2 với đồ thị Hình 17.3 (slide 13). GV giao bước 1 (mô phỏng) và bước 2 (bảng tính) trên slide 14: “Save your file with your group name.” Lớp không có máy: dùng bảng giấy và máy tính cầm tay.",
      "en": "T introduces the equations for u and i (slide 11) and asks Ss to read the formulas aloud in English; T defines the r.m.s. value and shows the label on a phone charger (slide 12); T asks pairs to do Worksheet 2 with the graph in Figure 17.3 (slide 13). T gives step 1 (simulation) and step 2 (spreadsheet) on slide 14: “Save your file with your group name.” Classes without devices use a paper table and a calculator.",
      "noi": [
       [
        "Read it aloud: i equals I nought cos omega t plus phi.",
        "Đọc to: i bằng I₀ cos(ωt + φ)."
       ],
       [
        "Look at the label on this charger. Is 220 volts a peak value or an r.m.s. value?",
        "Nhìn nhãn cục sạc này. 220 V là giá trị cực đại hay hiệu dụng?"
       ],
       [
        "Save your file with your group name.",
        "Lưu tệp bằng tên nhóm."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh trả lời câu hỏi nhanh trên slide; cặp đọc đồ thị, tìm T, f, I₀, I, φᵢ và viết biểu thức i. Nhóm tìm mô phỏng theo từ khoá, cho nam châm quay nhanh dần, quan sát; nhập số liệu thiết bị, dùng công thức tính U₀, I₀.",
      "en": "Ss answer the quick questions on the slides; the pairs read the graph, find T, f, I₀, I and φᵢ, and write the equation for i. The groups search for the simulation with the keywords, make the magnet turn faster and faster and observe; they enter the device data and use a formula to calculate U₀ and I₀.",
      "noi": [
       [
        "Find the period from the graph first.",
        "Tìm chu kì trên đồ thị trước."
       ],
       [
        "Type the formula: equals B two times square root of two.",
        "Gõ công thức: =B2*SQRT(2)."
       ]
      ]
     },
     "baoCao": {
      "vi": "Lớp chọn đáp án câu hỏi nhanh; một cặp trình bày phiếu học tập; cặp khác nhận xét. Một nhóm chiếu màn hình bảng tính; nhóm khác đọc kết quả và giải thích vì sao kim lắc nhanh hơn khi quay nhanh.",
      "en": "The class chooses the answers to the quick questions; one pair presents the worksheet; another pair comments. One group shows its spreadsheet on screen; other groups read their results and explain why the needle swings faster when the magnet turns faster.",
      "noi": [
       [
        "The frequency is fifty hertz, so the period is nought point nought two seconds.",
        "Tần số là 50 Hz nên chu kì là 0,02 s."
       ],
       [
        "Why does the needle swing faster when the magnet turns faster?",
        "Vì sao kim lắc nhanh hơn khi nam châm quay nhanh hơn?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: ω không phải tần số (f = ω/2π); số ghi trên thiết bị và số chỉ của đồng hồ đo xoay chiều là giá trị hiệu dụng; cách tìm pha ban đầu từ đồ thị. GV chốt: cột U, I là số chỉ đồng hồ (hiệu dụng); mô phỏng PhET tính theo định luật vật lí, không phải AI. Thiếu giờ thì bước 2 làm ở nhà.",
      "en": "T concludes: ω is not the frequency (f = ω/2π); the values written on devices and shown by AC meters are r.m.s. values; T shows how to find the initial phase from the graph. T concludes: the U and I columns are meter readings (r.m.s. values); the PhET simulation calculates with physics laws, not AI. If time is short, step 2 is done at home.",
      "noi": [
       [
        "Remember: omega is the angular frequency, not the frequency.",
        "Nhớ: ω là tần số góc, không phải tần số."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Mô tả cấu tạo và nguyên tắc hoạt động của máy phát điện xoay chiều (17 phút)",
     "en": "Activity 2.3. Structure and working of an a.c. generator (17 min)"
    },
    "slide": [
     15,
     16
    ],
    "tiet": 2,
    "phut": 17,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Nêu được cấu tạo máy phát điện xoay chiều: phần cảm, phần ứng, stato, rôto; phân biệt hai cách cấu tạo. Giải thích nguyên lí hoạt động của máy phát; nêu ứng dụng của dòng điện xoay chiều; nêu và tuân thủ quy tắc an toàn điện.",
     "en": "Describe the parts of an AC generator: field system, armature, stator, rotor; tell the two types apart. Explain how a generator works; give uses of AC; state and follow electrical safety rules."
    },
    "noiDung": {
     "vi": "Phần cảm, phần ứng; stato, rôto; bảng so sánh cách thứ nhất và cách thứ hai. Hoạt động tr75 (e = NBSωcos(ωt − π/2); vành khuyên, chổi quét; vì sao máy lớn dùng cách thứ hai); bài tính E₀ ≈ 314 V; Hoạt động 1 tr76 (ứng dụng, giảm hao phí truyền tải); Hoạt động 2 tr77 (5 câu về an toàn điện).",
     "en": "Field system and armature; stator and rotor; the table comparing the two types. Activity, p. 75; the E₀ ≈ 314 V question; Activity 1, p. 76 (uses, reducing transmission loss); Activity 2, p. 77 (safety)."
    },
    "sanPham": {
     "vi": "Bảng so sánh trong vở; câu trả lời “trong cách thứ nhất rôto là khung dây”. Phiếu học tập số 3; đáp án E₀ ≈ 314 V; giấy A0 khăn trải bàn: nhóm chẵn – ứng dụng, nhóm lẻ – quy tắc an toàn; đáp án câu hỏi “dùng tay ướt rút phích cắm” là sai.",
     "en": "The comparison table in notebooks; the answer “in the first type the rotor is the coil”. Worksheet 3; the answer E₀ ≈ 314 V; placemat posters: even groups – uses, odd groups – safety rules; the wet-hands answer."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu hai bộ phận chính và hai cách cấu tạo (slide 15): “Label the stator and the rotor on the diagram.” GV giao phiếu học tập số 3 (slide 16, 7 phút); chia nhóm chẵn/lẻ theo kĩ thuật khăn trải bàn (slide 17–18): “Even groups: uses of AC. Odd groups: safety rules.”",
      "en": "T introduces the two main parts and the two types of construction (slide 15): “Label the stator and the rotor on the diagram.” T gives Worksheet 3 (slide 16, 7 minutes); T divides the class into even and odd groups for the placemat activity (slides 17–18): “Even groups: uses of AC. Odd groups: safety rules.”",
      "noi": [
       [
        "Label the stator and the rotor on the diagram.",
        "Ghi tên stato và rôto trên sơ đồ."
       ],
       [
        "Even groups: uses of AC. Odd groups: safety rules.",
        "Nhóm chẵn: ứng dụng của dòng điện xoay chiều. Nhóm lẻ: quy tắc an toàn."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh ghi tên stato, rôto lên sơ đồ phương án đã vẽ ở tiết 1; trả lời câu hỏi. Cá nhân làm phiếu, đổi cm² ra m²; mỗi thành viên ghi ý kiến riêng ở góc giấy rồi thống nhất vào ô giữa (5 phút).",
      "en": "Ss label the stator and the rotor on the design they drew in Period 1 and answer the question. Ss do the worksheet individually and convert cm² to m²; each member writes their own ideas in a corner of the paper, then the group agrees on the ideas in the middle (5 minutes).",
      "noi": [
       [
        "Which part turns in your design?",
        "Trong phương án của nhóm, bộ phận nào quay?"
       ],
       [
        "Write your own ideas in your corner first, then agree on the middle.",
        "Mỗi em ghi ý kiến ở góc của mình trước, rồi cả nhóm thống nhất ô giữa."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời; lớp nhận xét. Đại diện nhóm chẵn trình bày ứng dụng, nhóm lẻ trình bày quy tắc an toàn; lớp chọn đáp án câu hỏi trắc nghiệm.",
      "en": "Ss answer; the class comments. Even-group representatives present the uses and odd-group representatives present the safety rules; the class chooses the answer to the multiple-choice question.",
      "noi": [
       [
        "The rotor turns and the stator stays still.",
        "Rôto quay còn stato đứng yên."
       ],
       [
        "Never touch a plug with wet hands.",
        "Không bao giờ chạm vào phích cắm khi tay ướt."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: máy phát biến cơ năng thành điện năng; nhà máy điện lớn dùng cách thứ hai. Hết tiết 2. GV chốt: tăng điện áp là cách chủ yếu giảm hao phí (học kĩ ở Bài 18); nhấn mạnh các quy tắc an toàn và cách xử lí khi có người bị điện giật (ngắt nguồn trước).",
      "en": "T concludes: a generator changes mechanical energy into electrical energy; large power stations use the second type. End of Period 2. T concludes: raising the voltage is the main way to reduce transmission loss (studied in Lesson 18); T stresses the safety rules and what to do when someone gets an electric shock (switch off the power first).",
      "noi": [
       [
        "A generator changes mechanical energy into electrical energy.",
        "Máy phát điện biến cơ năng thành điện năng."
       ],
       [
        "If someone gets an electric shock, switch off the power first.",
        "Nếu có người bị điện giật, phải ngắt nguồn điện trước."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.4. Nêu ứng dụng và quy tắc an toàn khi sử dụng dòng điện xoay chiều (18 phút)",
     "en": "Activity 2.4. Uses of a.c. and safety rules (18 min)"
    },
    "slide": [
     17,
     19
    ],
    "tiet": 2,
    "phut": 18,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, dạy học hợp tác theo nhóm. Kĩ thuật: khăn trải bàn, chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, cooperative group learning. Techniques: placemat, group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Giải thích nguyên lí hoạt động của máy phát; nêu ứng dụng của dòng điện xoay chiều; nêu và tuân thủ quy tắc an toàn điện. Hiểu sơ lược cách AI dùng dữ liệu cảm biến tốc độ quay, từ thông để dự báo sản lượng (NLc); mô tả cấu trúc hệ thống AI tự điều chỉnh tốc độ rôto (NLd).",
     "en": "Explain how a generator works; give uses of AC; state and follow electrical safety rules. Briefly understand how AI uses rotor-speed and flux data to predict output (NLc); describe an AI system that adjusts rotor speed (NLd)."
    },
    "noiDung": {
     "vi": "Hoạt động tr75 (e = NBSωcos(ωt − π/2); vành khuyên, chổi quét; vì sao máy lớn dùng cách thứ hai); bài tính E₀ ≈ 314 V; Hoạt động 1 tr76 (ứng dụng, giảm hao phí truyền tải); Hoạt động 2 tr77 (5 câu về an toàn điện). Sơ đồ 4 khối: đầu vào – mô hình AI – đầu ra – máy phát, vòng phản hồi; kiểm chứng câu trả lời chatbot “dùng nam châm mạnh hơn để tăng tần số”.",
     "en": "Activity, p. 75; the E₀ ≈ 314 V question; Activity 1, p. 76 (uses, reducing transmission loss); Activity 2, p. 77 (safety). A 4-box diagram with feedback; checking the chatbot claim about a stronger magnet."
    },
    "sanPham": {
     "vi": "Phiếu học tập số 3; đáp án E₀ ≈ 314 V; giấy A0 khăn trải bàn: nhóm chẵn – ứng dụng, nhóm lẻ – quy tắc an toàn; đáp án câu hỏi “dùng tay ướt rút phích cắm” là sai. Sơ đồ 4 khối trong vở; nhận xét: câu chatbot sai vì B chỉ làm tăng E₀, f phụ thuộc tốc độ quay.",
     "en": "Worksheet 3; the answer E₀ ≈ 314 V; placemat posters: even groups – uses, odd groups – safety rules; the wet-hands answer. The 4-box diagram in notebooks; the comment that the chatbot is wrong."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giao phiếu học tập số 3 (slide 16, 7 phút); chia nhóm chẵn/lẻ theo kĩ thuật khăn trải bàn (slide 17–18): “Even groups: uses of AC. Odd groups: safety rules.” GV chiếu sơ đồ (slide 19), giải thích ngắn; nêu câu trả lời của chatbot để học sinh kiểm chứng.",
      "en": "T gives Worksheet 3 (slide 16, 7 minutes); T divides the class into even and odd groups for the placemat activity (slides 17–18): “Even groups: uses of AC. Odd groups: safety rules.” T shows the diagram (slide 19) with a short explanation and presents a chatbot's answer for Ss to check.",
      "noi": [
       [
        "Even groups: uses of AC. Odd groups: safety rules.",
        "Nhóm chẵn: ứng dụng của dòng điện xoay chiều. Nhóm lẻ: quy tắc an toàn."
       ],
       [
        "A chatbot says: use a stronger magnet to increase the frequency. Is it right?",
        "Một chatbot nói: dùng nam châm mạnh hơn để tăng tần số. Có đúng không?"
       ]
      ]
     },
     "thucHien": {
      "vi": "Cá nhân làm phiếu, đổi cm² ra m²; mỗi thành viên ghi ý kiến riêng ở góc giấy rồi thống nhất vào ô giữa (5 phút). Học sinh vẽ sơ đồ 4 khối; thảo luận cặp 1 phút về câu của chatbot.",
      "en": "Ss do the worksheet individually and convert cm² to m²; each member writes their own ideas in a corner of the paper, then the group agrees on the ideas in the middle (5 minutes). Ss draw the 4-box diagram and discuss the chatbot's claim in pairs for 1 minute.",
      "noi": [
       [
        "Write your own ideas in your corner first, then agree on the middle.",
        "Mỗi em ghi ý kiến ở góc của mình trước, rồi cả nhóm thống nhất ô giữa."
       ],
       [
        "Discuss in pairs for one minute.",
        "Thảo luận cặp một phút."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện nhóm chẵn trình bày ứng dụng, nhóm lẻ trình bày quy tắc an toàn; lớp chọn đáp án câu hỏi trắc nghiệm. Học sinh nêu đầu vào, đầu ra của hệ thống; giải thích đúng/sai bằng công thức f = ω/2π, E₀ = NBSω.",
      "en": "Even-group representatives present the uses and odd-group representatives present the safety rules; the class chooses the answer to the multiple-choice question. Ss name the inputs and outputs of the system and explain whether the claim is right or wrong using f = ω/2π and E₀ = NBSω.",
      "noi": [
       [
        "Never touch a plug with wet hands.",
        "Không bao giờ chạm vào phích cắm khi tay ướt."
       ],
       [
        "The chatbot is wrong because a stronger magnet only increases the peak e.m.f.",
        "Chatbot sai vì nam châm mạnh hơn chỉ làm tăng suất điện động cực đại."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: tăng điện áp là cách chủ yếu giảm hao phí (học kĩ ở Bài 18); nhấn mạnh các quy tắc an toàn và cách xử lí khi có người bị điện giật (ngắt nguồn trước). GV chốt: AI hỗ trợ dự báo phụ tải và điều khiển, nhưng luôn kiểm chứng câu trả lời của AI bằng kiến thức vật lí.",
      "en": "T concludes: raising the voltage is the main way to reduce transmission loss (studied in Lesson 18); T stresses the safety rules and what to do when someone gets an electric shock (switch off the power first). T concludes: AI helps forecast demand and control generators, but always check AI answers with physics.",
      "noi": [
       [
        "If someone gets an electric shock, switch off the power first.",
        "Nếu có người bị điện giật, phải ngắt nguồn điện trước."
       ],
       [
        "Always check AI answers with physics.",
        "Luôn kiểm chứng câu trả lời của AI bằng kiến thức vật lí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (22 phút)",
     "en": "Activity 3. Practice (22 min)"
    },
    "slide": [
     20,
     22
    ],
    "tiet": 3,
    "phut": 22,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, dạy học hợp tác theo nhóm. Kĩ thuật: khăn trải bàn, chia nhóm, giao nhiệm vụ bằng phiếu học tập.",
     "en": "Methods: guided questioning, cooperative group learning. Techniques: placemat, group work, tasks on worksheets."
    },
    "mucTieu": {
     "vi": "Vận dụng công thức e, E₀, T, f, giá trị hiệu dụng để giải bài tập.",
     "en": "Use the formulas for e, E₀, T, f and r.m.s. values in problems."
    },
    "noiDung": {
     "vi": "3 câu trắc nghiệm; 4 bài tính (311 V; 0; 141 V; e = 2cos(100πt − π/4)); 6 hộp quà (có hộp mở rộng f = pn).",
     "en": "3 multiple-choice questions; 4 calculations; 6 mystery boxes (one extension box with f = pn)."
    },
    "sanPham": {
     "vi": "Đáp án trắc nghiệm (D, A, D); lời giải 4 bài tính; điểm của các đội.",
     "en": "Answers (D, A, D); solutions to the 4 problems; team scores."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu câu trắc nghiệm (slide 20): “Show your answer with your fingers.”; gọi 2 học sinh lên bảng làm bài tính (slide 21); tổ chức hộp quà (slide 22).",
      "en": "T shows the multiple-choice questions (slide 20): “Show your answer with your fingers.”; T invites 2 Ss to the board for the calculations (slide 21); T runs the mystery-box game (slide 22).",
      "noi": [
       [
        "Show your answer with your fingers.",
        "Giơ ngón tay để chọn đáp án."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh làm cá nhân, chuyển máy tính sang chế độ radian; các đội chọn hộp, bàn 10 giây.",
      "en": "Ss work individually and set their calculators to radian mode; the teams choose a box and discuss for 10 seconds.",
      "noi": [
       [
        "Set your calculator to radian mode.",
        "Chuyển máy tính sang chế độ radian."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh giơ tay chọn đáp án; trình bày lời giải trên bảng; đội trả lời hộp quà.",
      "en": "Ss show their answers; they present solutions on the board; the teams answer the mystery boxes.",
      "noi": [
       [
        "Come to the board and write your answer, please.",
        "Em lên bảng viết lời giải."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV sửa lỗi thường gặp: nhầm ω với f, quên chia √2, máy tính để chế độ độ. Hộp mở rộng f = pn có thể bỏ qua.",
      "en": "T corrects common mistakes: confusing ω with f, forgetting to divide by √2, leaving the calculator in degree mode. The extension box with f = pn may be skipped.",
      "noi": [
       [
        "Almost right – don't forget to divide by root two.",
        "Gần đúng rồi – đừng quên chia cho căn hai."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng (5 phút)",
     "en": "Activity 4. Application (5 min)"
    },
    "slide": [
     23,
     27
    ],
    "tiet": 3,
    "phut": 5,
    "phuongPhap": {
     "vi": "Phương pháp: giải quyết vấn đề thực tiễn. Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm.",
     "en": "Methods: solving real-life problems. Techniques: task assignment, assessment with criteria/checklist."
    },
    "mucTieu": {
     "vi": "Vận dụng nguyên tắc tạo dòng điện xoay chiều để thiết kế mô hình thực tế, liên hệ địa phương ven biển. Hệ thống kiến thức, từ vựng; giao sản phẩm số (3.1.NC1a, 1.3.NC1b).",
     "en": "Use the principle of producing AC to design a real model linked to our coastal area. Sum up knowledge and vocabulary; give the digital products (3.1.NC1a, 1.3.NC1b)."
    },
    "noiDung": {
     "vi": "Nhiệm vụ nhóm làm ở nhà: mô hình sóng làm nam châm chuyển động trong cuộn dây, đèn LED nhấp nháy. Ghép thẻ Anh – Việt; tổng kết 4 ý; nhiệm vụ về nhà: slide/sơ đồ động về máy phát, bảng tính 5 thiết bị, chuẩn bị Bài 18.",
     "en": "A group task at home: waves move a magnet in a coil and an LED blinks. Card matching; the 4-point summary; homework: slides or an animated diagram, the 5-device spreadsheet, prepare Lesson 18."
    },
    "sanPham": {
     "vi": "Kế hoạch làm mô hình của nhóm (vật liệu, bản vẽ); mô hình nộp tuần sau. Kết quả ghép thẻ; học sinh ghi nhiệm vụ về nhà.",
     "en": "Each group's plan (materials, diagram); the model next week. Card-matching results; homework written down."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV nêu nhiệm vụ (slide 23): “Design a small model at home. The waves move a magnet inside a coil.” GV tổ chức ghép thẻ từ khoá (slide 24), chiếu tổng kết (slide 25) và nhiệm vụ về nhà (slide 26); phát phiếu ra lớp (exit ticket) nếu còn giờ.",
      "en": "T gives the task (slide 23): “Design a small model at home. The waves move a magnet inside a coil.” T runs the key-word card matching (slide 24) and shows the summary (slide 25) and the homework (slide 26); T gives out the exit ticket if there is time.",
      "noi": [
       [
        "Design a small model at home. The waves move a magnet inside a coil.",
        "Thiết kế một mô hình nhỏ ở nhà. Sóng làm nam châm chuyển động trong cuộn dây."
       ],
       [
        "Come to the board and match the English words with their meanings.",
        "Lên bảng ghép từ tiếng Anh với nghĩa của nó."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm phân công, liệt kê vật liệu. Học sinh lên bảng ghép thẻ, đọc to thuật ngữ; trả lời câu hỏi “220 V trên quạt điện có ý nghĩa gì?”.",
      "en": "The groups share out the roles and list the materials. Ss come to the board to match the cards and say the terms aloud; they answer the question “What does 220 V on an electric fan mean?”.",
      "noi": [
       [
        "Who will be the leader? Who will buy the materials?",
        "Ai làm nhóm trưởng? Ai mua vật liệu?"
       ],
       [
        "What does 220 volts on an electric fan mean?",
        "220 V ghi trên quạt điện có ý nghĩa gì?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm trưởng nêu kế hoạch ngắn gọn. Một vài học sinh nói lại các ý tổng kết bằng tiếng Anh.",
      "en": "Group leaders briefly present their plans. A few Ss restate the summary points in English.",
      "noi": [
       [
        "What are the key ideas of today's lesson?",
        "Các ý chính của bài hôm nay là gì?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV thống nhất tiêu chí đánh giá mô hình và hạn nộp. GV tổng kết, giao nhiệm vụ, chào lớp (slide 27).",
      "en": "T agrees with the class on the assessment criteria and the deadline for the model. T sums up, gives the homework and says goodbye (slide 27).",
      "noi": [
       [
        "Hand in your model next week.",
        "Nộp mô hình vào tuần sau."
       ],
       [
        "That's all for today. See you next time.",
        "Hôm nay đến đây. Hẹn gặp lại."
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
    "vi": "Chương III. Từ trường",
    "en": "Chapter III. Magnetic field"
   },
   "tieu": {
    "vi": "Bài 17. Máy phát điện xoay chiều",
    "en": "Lesson 17. Alternating current generators"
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
      "vi": "Thời lượng: 3 tiết · Tuần 22–23 (theo kế hoạch giáo dục)",
      "en": "Time: 3 periods · Weeks 22–23 (school teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Today we start Lesson 17: alternating current generators.",
     "Chào cả lớp. Hôm nay chúng ta học Bài 17: Máy phát điện xoay chiều."
    ],
    [
     "The electricity in your home is alternating current, or AC.",
     "Điện trong nhà các em là dòng điện xoay chiều."
    ],
    [
     "We will learn how a generator makes AC from electromagnetic induction.",
     "Chúng ta sẽ tìm hiểu máy phát tạo ra dòng điện xoay chiều từ hiện tượng cảm ứng điện từ như thế nào."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to page 72, please.",
     "Các em mở sách trang 72."
    ],
    [
     "Work in your groups of four today.",
     "Hôm nay các em làm việc theo nhóm 4 bạn."
    ]
   ],
   "tu": [
    [
     "alternating current (AC)",
     "/ˈɔːltəneɪtɪŋ ˈkʌrənt/",
     "dòng điện xoay chiều"
    ],
    [
     "generator",
     "/ˈdʒenəreɪtə(r)/",
     "máy phát điện"
    ],
    [
     "electromagnetic induction",
     "/ɪˌlektrəʊmæɡˈnetɪk ɪnˈdʌkʃn/",
     "cảm ứng điện từ"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 3 tiết (Phụ lục III: tuần 22–23, lớp học; thiết bị: ti vi, máy tính). Tiết 1: khởi động, I. Nguyên tắc tạo ra dòng điện xoay chiều, góc thí nghiệm (mô phỏng PhET + video thật, slide 10, phần thêm) (slide 2–10). Tiết 2: II. Dòng điện xoay chiều, hoạt động năng lực số, III.1 Cấu tạo máy phát (slide 11–15). Tiết 3: III.2, IV. Ứng dụng và quy tắc an toàn, AI, luyện tập, vận dụng, củng cố (slide 16–27). Bài gộp hai bộ PowerPoint: KGV (hoạt động SGK, câu luyện tập, vận dụng) và PPTVL 12 (khởi động nối ô, định nghĩa giá trị hiệu dụng, PHT, câu hỏi tính toán)."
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
       "vi": "**Kiến thức:** Thảo luận để thiết kế được phương án (hoặc mô tả được phương pháp) tạo ra dòng điện xoay chiều dựa trên hiện tượng cảm ứng điện từ.",
       "en": "**Knowledge:** Discuss and design a way (or describe a method) to produce alternating current using electromagnetic induction."
      },
      {
       "vi": "**Kiến thức:** Nêu và phân biệt được chu kì T, tần số f, giá trị cực đại (I₀, U₀) và giá trị hiệu dụng (I, U) của cường độ dòng điện và điện áp xoay chiều.",
       "en": "**Knowledge:** State and tell apart the period T, the frequency f, the peak values (I₀, U₀) and the r.m.s. values (I, U) of an alternating current and voltage."
      },
      {
       "vi": "**Năng lực:** Vận dụng công thức và kiến thức về máy phát điện để giải bài tập và giải thích nguyên lí hoạt động của các thiết bị điện trong thực tế.",
       "en": "**Skills:** Use the formulas and ideas about generators to solve problems and explain how real electrical devices work."
      },
      {
       "vi": "**Phẩm chất:** Chăm học, chủ động tìm tòi tài liệu; có trách nhiệm trong hoạt động nhóm; trung thực, cẩn thận khi ghi chép nội dung và kết quả thảo luận.",
       "en": "**Attitudes:** Study hard and look for information; be responsible in group work; record notes and discussion results honestly and carefully."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Nội dung: I. Nguyên tắc tạo ra dòng điện xoay chiều · II. Dòng điện xoay chiều · III. Máy phát điện xoay chiều · IV. Ứng dụng và quy tắc an toàn khi sử dụng dòng điện xoay chiều",
      "en": "Outline: I. How to produce alternating current · II. Alternating current · III. AC generators · IV. Uses of AC and safety rules"
     }
    }
   ],
   "giang": [
    [
     "Let's read our objectives together.",
     "Cùng đọc mục tiêu của bài."
    ],
    [
     "First, we design a way to make AC. Second, we learn the period, the frequency, the peak value and the r.m.s. value.",
     "Thứ nhất, ta thiết kế cách tạo dòng điện xoay chiều. Thứ hai, ta học chu kì, tần số, giá trị cực đại và giá trị hiệu dụng."
    ],
    [
     "Finally, we use these ideas to explain real devices and to use electricity safely.",
     "Cuối cùng, ta vận dụng để giải thích thiết bị thực tế và sử dụng điện an toàn."
    ]
   ],
   "hoiGV": [
    [
     "What does “r.m.s. value” mean in Vietnamese?",
     "“r.m.s. value” tiếng Việt là gì?",
     "Giá trị hiệu dụng (root-mean-square value)."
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
     "period",
     "/ˈpɪəriəd/",
     "chu kì"
    ],
    [
     "frequency",
     "/ˈfriːkwənsi/",
     "tần số"
    ],
    [
     "peak value",
     "/piːk ˈvæljuː/",
     "giá trị cực đại"
    ],
    [
     "r.m.s. value",
     "/ˌɑːr em ˈes ˈvæljuː/",
     "giá trị hiệu dụng"
    ]
   ],
   "meo": "Mục tiêu lấy đúng ý “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), chỉ rút gọn câu chữ. r.m.s. = root mean square (căn bậc hai của trung bình bình phương)."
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
         "vi": "Tạo nội dung số (slide, sơ đồ động) mô tả cấu tạo máy phát và cách tạo ra dòng điện xoay chiều.",
         "en": "Make digital content (slides, an animated diagram) that shows the parts of a generator and how it makes AC."
        }
       ],
       [
        {
         "vi": "5.2.NC1b",
         "en": "5.2.NC1b"
        },
        {
         "vi": "Dùng phần mềm mô phỏng để thấy cường độ dòng điện, điện áp biến thiên hình sin theo thời gian.",
         "en": "Use simulation software to see the current and the voltage change like a sine wave with time."
        }
       ],
       [
        {
         "vi": "1.3.NC1b",
         "en": "1.3.NC1b"
        },
        {
         "vi": "Sắp xếp dữ liệu giá trị cực đại (I₀, U₀) và hiệu dụng (I, U) trong bảng tính có cấu trúc để phân biệt các đặc trưng.",
         "en": "Organise data on peak values (I₀, U₀) and r.m.s. values (I, U) in a structured spreadsheet to tell them apart."
        }
       ],
       [
        {
         "vi": "AI – NLc",
         "en": "AI – NLc"
        },
        {
         "vi": "Hiểu sơ lược AI thu thập dữ liệu cảm biến tốc độ quay, từ thông để dự báo sản lượng điện; dùng công cụ mô phỏng để thấy suất điện động biến thiên hình sin.",
         "en": "Briefly understand how AI collects data from speed and flux sensors to predict power output; use a simulation tool to see the sine-shaped emf."
        }
       ],
       [
        {
         "vi": "AI – NLd",
         "en": "AI – NLd"
        },
        {
         "vi": "Mô tả cấu trúc một hệ thống AI đơn giản tự điều chỉnh tốc độ rôto để giữ tần số ổn định.",
         "en": "Describe a simple AI system that adjusts the rotor speed by itself to keep the frequency steady."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Mục tiêu AI: nhận thức vai trò của AI trong giám sát, điều khiển máy phát điện hiện đại để tối ưu tần số và công suất lưới điện quốc gia.",
      "en": "AI goal: understand the role of AI in monitoring and controlling modern generators to keep the frequency and power of the national grid at their best."
     }
    }
   ],
   "giang": [
    [
     "In this lesson we also practise digital skills.",
     "Trong bài này chúng ta cũng rèn năng lực số."
    ],
    [
     "You will use a simulation, organise data in a spreadsheet and make a short presentation.",
     "Các em sẽ dùng mô phỏng, sắp xếp dữ liệu trong bảng tính và làm bài trình chiếu ngắn."
    ],
    [
     "We will also see how AI helps power stations keep the frequency at fifty hertz.",
     "Ta cũng tìm hiểu AI giúp nhà máy điện giữ tần số ở 50 Hz như thế nào."
    ]
   ],
   "hoiGV": [
    [
     "What is the frequency of the electricity grid in Viet Nam?",
     "Tần số của lưới điện Việt Nam là bao nhiêu?",
     "50 Hz."
    ]
   ],
   "tu": [
    [
     "simulation",
     "/ˌsɪmjuˈleɪʃn/",
     "mô phỏng"
    ],
    [
     "spreadsheet",
     "/ˈspredʃiːt/",
     "bảng tính"
    ],
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "national grid",
     "/ˈnæʃnəl ɡrɪd/",
     "lưới điện quốc gia"
    ]
   ],
   "meo": "Bảng tóm tắt đúng mã năng lực số và khung 3439 trong Phụ lục I/III. Hoạt động cụ thể ở slide 10 (mô phỏng PhET, video dao động kí – 5.2.NC1b), slide 14 (mô phỏng, bảng tính), slide 19 (AI) và nhiệm vụ về nhà (slide 26 – slide trình bày 3.1.NC1a)."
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
        "alternating current (AC)",
        "dòng điện xoay chiều",
        "Alternating current is widely used in everyday life and in industry."
       ],
       [
        "electromotive force (e.m.f.)",
        "suất điện động",
        "An alternating electromotive force is induced when the coil rotates in the magnetic field."
       ],
       [
        "root-mean-square (r.m.s.)",
        "giá trị hiệu dụng",
        "Most AC voltmeters and ammeters are calibrated to display root-mean-square values."
       ],
       [
        "angular frequency",
        "tần số góc",
        "The e.m.f. produced by the generator varies sinusoidally with an angular frequency equal to the angular speed of the coil."
       ],
       [
        "period",
        "chu kì",
        "The time taken for the alternating current to complete one full cycle is called the period."
       ],
       [
        "frequency",
        "tần số",
        "The frequency of the alternating current is directly related to the rotational speed of the rotor."
       ],
       [
        "phase difference",
        "độ lệch pha",
        "The three coils in a three-phase generator produce outputs with a phase difference of 120 degrees."
       ],
       [
        "rotor",
        "rôto",
        "In many modern AC generators, the rotor acts as a spinning electromagnet to provide the magnetic field."
       ],
       [
        "stator",
        "stato",
        "The stator contains stationary coils where the alternating current is induced."
       ],
       [
        "three-phase",
        "ba pha",
        "Three-phase generators are preferred for efficient power transmission over long distances."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Suất điện động cực đại là … vôn, suất điện động hiệu dụng là … vôn.”",
       "en": "Useful language: “The peak e.m.f. is … volts and the r.m.s. e.m.f. is … volts.”"
      },
      {
       "vi": "Mẫu câu: “Tần số là … héc, nên chu kì là … giây.”",
       "en": "Useful language: “The frequency is … hertz, so the period is … seconds.”"
      },
      {
       "vi": "Mẫu câu: “Suất điện động đổi chiều vì từ thông qua khung dây đang quay biến thiên điều hoà.”",
       "en": "Useful language: “The e.m.f. changes direction because the flux through the rotating coil changes sinusoidally.”"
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
     "Listen and repeat: alternating current, electromotive force, root-mean-square.",
     "Nghe và nhắc lại: alternating current, electromotive force, root-mean-square."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt bài học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “giá trị hiệu dụng”?",
     "Từ nào có nghĩa là “giá trị hiệu dụng”?",
     "Root-mean-square (r.m.s.)."
    ],
    [
     "Which part of a generator turns: the rotor or the stator?",
     "Bộ phận nào của máy phát quay: rôto hay stato?",
     "The rotor (rôto)."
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
     "alternating",
     "/ˈɔːltəneɪtɪŋ/",
     "xoay chiều, luân phiên"
    ],
    [
     "electromotive force",
     "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "suất điện động"
    ],
    [
     "root-mean-square",
     "/ˌruːt miːn ˈskweə(r)/",
     "giá trị hiệu dụng"
    ],
    [
     "stator",
     "/ˈsteɪtə(r)/",
     "stato"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (alternating, electromotive, root-mean-square); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt 3 tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò ghép thẻ (slide 24 – các cặp alternating current, r.m.s. value, period, frequency, stator, rotor). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 12.17 (Tập 3 – Lớp 12) để cả tổ dùng thống nhất. Lưu ý: tài liệu viết E = E₀cos(ωt + φ₀), E₀ = BAN·ω (A là diện tích); bài giảng theo SGK viết e = E₀cos(ωt + φ₀), E₀ = NBSω – cùng một công thức. “Three-phase” và “phase difference” (máy phát ba pha, lệch pha 120° = 2π/3) không có trong SGK Bài 17: chỉ giới thiệu để thống nhất từ, dùng ở câu mở rộng của phiếu bài tập."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Xác định vấn đề “Làm thế nào để từ thông biến thiên liên tục?”",
    "en": "Period 1 · Activity 1. Warm-up: how can the magnetic flux keep changing?"
   },
   "tieu": {
    "vi": "Dòng điện xoay chiều được tạo ra bằng cách nào?",
    "en": "How is alternating current produced?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Ôn bài 16 – nối mỗi khái niệm với ý đúng:",
      "en": "Review Lesson 16 – match each idea with its meaning:"
     }
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Khái niệm",
        "en": "Idea"
       },
       {
        "vi": "Ý nghĩa",
        "en": "Meaning"
       }
      ],
      "hang": [
       [
        {
         "vi": "Hiện tượng cảm ứng điện từ",
         "en": "Electromagnetic induction"
        },
        {
         "vi": "Dòng điện cảm ứng chỉ tồn tại trong khoảng thời gian từ thông qua mạch kín biến thiên.",
         "en": "An induced current exists only while the magnetic flux through a closed circuit is changing."
        }
       ],
       [
        {
         "vi": "Định luật Lenz",
         "en": "Lenz's law"
        },
        {
         "vi": "Dùng để xác định chiều dòng điện cảm ứng (chống lại sự biến thiên của từ thông).",
         "en": "Gives the direction of the induced current (it opposes the change in flux)."
        }
       ],
       [
        {
         "vi": "Định luật Faraday",
         "en": "Faraday's law"
        },
        {
         "vi": "Độ lớn suất điện động cảm ứng: |e| = |ΔΦ/Δt|.",
         "en": "The size of the induced emf: |e| = |ΔΦ/Δt|."
        }
       ],
       [
        {
         "vi": "Từ thông",
         "en": "Magnetic flux"
        },
        {
         "vi": "Φ = BScosα; đổi được bằng cách thay đổi B, S hoặc góc α.",
         "en": "Φ = BS cos α; we can change it by changing B, S or the angle α."
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Câu hỏi:** Dòng điện trong nhà em đổi chiều 100 lần mỗi giây. Làm thế nào để tạo ra một dòng điện đổi chiều liên tục như vậy?",
      "en": "**Question:** The current in your home changes direction 100 times a second. How can we produce a current that keeps changing direction like this?"
     }
    }
   ],
   "giang": [
    [
     "Let's review Lesson 16. Match each law with its meaning.",
     "Ôn Bài 16. Nối mỗi định luật với ý nghĩa của nó."
    ],
    [
     "There are three ways to change the flux: change B, change S, or change the angle.",
     "Có ba cách làm thay đổi từ thông: thay đổi B, thay đổi S hoặc thay đổi góc."
    ],
    [
     "Now think: how can we make a current that changes direction again and again?",
     "Bây giờ hãy nghĩ: làm sao tạo dòng điện đổi chiều liên tục?"
    ]
   ],
   "hoiGV": [
    [
     "How many ways can we change the magnetic flux through a coil?",
     "Có bao nhiêu cách làm thay đổi từ thông qua cuộn dây?",
     "Three: change B, change S, change the angle α (ba cách)."
    ],
    [
     "What happens if we move a magnet in and out of a coil again and again?",
     "Điều gì xảy ra nếu đưa nam châm ra vào cuộn dây liên tục?",
     "The induced current changes direction again and again (dòng cảm ứng đổi chiều liên tục)."
    ]
   ],
   "lenh": [
    [
     "Discuss in your group for one minute.",
     "Thảo luận nhóm trong một phút."
    ],
    [
     "Write your idea on the mini board.",
     "Ghi ý kiến lên bảng con."
    ]
   ],
   "tu": [
    [
     "magnetic flux",
     "/mæɡˈnetɪk flʌks/",
     "từ thông"
    ],
    [
     "induced current",
     "/ɪnˈdjuːst ˈkʌrənt/",
     "dòng điện cảm ứng"
    ],
    [
     "direction",
     "/dəˈrekʃn/",
     "chiều"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, slide khởi động “nối các ô” và “có bao nhiêu cách làm thay đổi từ thông”; câu hỏi đặt vấn đề theo PowerPoint KGV (“Dòng điện xoay chiều được tạo ra bằng cách nào?” – gợi ý: cho nam châm hoặc cuộn dây chuyển động luân phiên). Dòng 50 Hz đổi chiều 2 lần mỗi chu kì → 100 lần/giây."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Mở đầu – Xác định vấn đề “Làm thế nào để từ thông biến thiên liên tục?”",
    "en": "Period 1 · Activity 1. Warm-up: how can the magnetic flux keep changing?"
   },
   "tieu": {
    "vi": "Trò chơi khởi động: Ô chữ bí mật",
    "en": "Warm-up game: Secret crossword"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "oChu",
      "tuKhoa": "MAGNET",
      "hang": [
       {
        "dap": "AMMETER",
        "vt": 1,
        "goiY": {
         "vi": "Dụng cụ đo cường độ dòng điện (7 chữ cái).",
         "en": "The meter that measures electric current (7 letters)."
        }
       },
       {
        "dap": "TESLA",
        "vt": 4,
        "goiY": {
         "vi": "Đơn vị của cảm ứng từ B.",
         "en": "The unit of the magnetic field B."
        }
       },
       {
        "dap": "GALVANOMETER",
        "vt": 0,
        "goiY": {
         "vi": "Điện kế nhạy, dùng để phát hiện dòng điện cảm ứng rất nhỏ.",
         "en": "A sensitive meter used to detect a very small induced current."
        }
       },
       {
        "dap": "NORTH",
        "vt": 0,
        "goiY": {
         "vi": "Cực Bắc của nam châm (tiếng Anh).",
         "en": "The N pole of a magnet is the … pole."
        }
       },
       {
        "dap": "LENZ",
        "vt": 1,
        "goiY": {
         "vi": "Định luật dùng để xác định chiều dòng điện cảm ứng.",
         "en": "The law that gives the direction of the induced current."
        }
       },
       {
        "dap": "MOTOR",
        "vt": 2,
        "goiY": {
         "vi": "Động cơ điện: biến điện năng thành cơ năng (5 chữ cái).",
         "en": "It changes electrical energy into mechanical energy (5 letters)."
        }
       }
      ],
      "loiKet": {
       "vi": "MAGNET – nam châm: nam châm và cuộn dây chuyển động tương đối với nhau là “trái tim” của máy phát điện!",
       "en": "MAGNET – a magnet and a coil moving relative to each other are the heart of a generator!"
      }
     }
    }
   ],
   "giang": [
    [
     "Let's play a crossword game. There are six rows and one secret keyword.",
     "Chơi ô chữ nhé. Có sáu hàng ngang và một từ khoá bí mật."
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
     "MAGNET (nam châm)."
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
     "ammeter",
     "/ˈæmiːtə(r)/",
     "ampe kế"
    ],
    [
     "galvanometer",
     "/ˌɡælvəˈnɒmɪtə(r)/",
     "điện kế"
    ],
    [
     "magnet",
     "/ˈmæɡnət/",
     "nam châm"
    ]
   ],
   "meo": "Trò chơi khởi động theo kết cấu bài (không có trong PowerPoint), ôn thuật ngữ Bài 14–16 bằng tiếng Anh. Rà soát theo tài liệu tập huấn (13/12/2026): thêm slide Từ vựng (slide 4, 4 phút); tiết 1 trước đây 37 phút nên chỉ tăng lên 41 phút, không phải giảm thời gian khởi động hay hoạt động khác."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế, thử phương án và nêu nguyên tắc tạo ra dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.1. Designing a way to produce alternating current"
   },
   "tieu": {
    "vi": "I. Khung dây quay đều trong từ trường đều",
    "en": "I. A coil rotating steadily in a uniform magnetic field"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai17/khung-day-quay.svg",
        "w": 800,
        "h": 440,
        "alt": "Khung dây MNPQ quay đều với tốc độ góc ω quanh trục OO' vuông góc với đường sức của từ trường đều giữa hai cực N, S; hai đầu khung nối với hai vành khuyên, hai chổi quét dẫn điện ra điện trở R ở mạch ngoài",
        "chu": {
         "vi": "Khung dây quay trong từ trường đều (vẽ lại theo Hình 17.2).",
         "en": "A coil rotating in a uniform magnetic field (redrawn from Figure 17.2)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Khung dây N vòng, diện tích S, quay đều với tốc độ góc ω quanh trục OO′ **vuông góc** với đường sức từ của từ trường đều B⃗.",
          "en": "A coil of N turns and area S rotates steadily with angular velocity ω about an axis OO′ **perpendicular** to the field lines of a uniform field B⃗."
         },
         {
          "vi": "Góc α giữa B⃗ và pháp tuyến n⃗ của khung thay đổi: α = ωt + φ → từ thông **biến thiên điều hoà**: Φ = NBScos(ωt + φ).",
          "en": "The angle α between B⃗ and the normal n⃗ of the coil changes: α = ωt + φ → the flux **changes harmonically**: Φ = NBS cos(ωt + φ)."
         },
         {
          "vi": "Trong khung xuất hiện **suất điện động xoay chiều**: **e = E₀cos(ωt + φ₀)** với **E₀ = NBSω**.",
          "en": "An **alternating emf** appears in the coil: **e = E₀ cos(ωt + φ₀)** with **E₀ = NBSω**."
         },
         {
          "vi": "Chu kì **T = 2π/ω**; tần số **f = 1/T = ω/2π**. Nối khung với điện trở R → **dòng điện xoay chiều** cùng tần số.",
          "en": "Period **T = 2π/ω**; frequency **f = 1/T = ω/2π**. Connect the coil to a resistor R → an **alternating current** of the same frequency."
         }
        ]
       }
      ]
     ]
    },
    {
     "ghiNho": [
      {
       "vi": "Nguyên tắc: dựa trên hiện tượng cảm ứng điện từ, làm cho **từ thông qua khung dây biến thiên điều hoà** theo thời gian.",
       "en": "Principle: use electromagnetic induction – make the **magnetic flux through a coil change harmonically** with time."
      }
     ]
    }
   ],
   "giang": [
    [
     "Look at the picture. A coil rotates between the poles of a magnet.",
     "Quan sát hình. Một khung dây quay giữa hai cực nam châm."
    ],
    [
     "The angle between B and the normal changes all the time, so the flux changes like a cosine.",
     "Góc giữa B và pháp tuyến thay đổi liên tục nên từ thông biến đổi theo hàm cosin."
    ],
    [
     "By Faraday's law, an alternating emf appears. Its peak value is E nought equals N B S omega.",
     "Theo định luật Faraday, xuất hiện suất điện động xoay chiều. Giá trị cực đại E₀ = NBSω."
    ]
   ],
   "hoiGV": [
    [
     "What happens to E nought if the coil rotates twice as fast?",
     "E₀ thay đổi thế nào nếu khung quay nhanh gấp đôi?",
     "ω doubles, so E₀ doubles and f doubles (E₀ và f đều tăng gấp đôi)."
    ],
    [
     "Why must the axis be perpendicular to the field lines?",
     "Vì sao trục quay phải vuông góc với đường sức từ?",
     "So that the angle α changes and the flux changes (để góc α và từ thông biến thiên)."
    ]
   ],
   "lenh": [
    [
     "Copy the two formulas into your notebook.",
     "Chép hai công thức vào vở."
    ]
   ],
   "tu": [
    [
     "coil",
     "/kɔɪl/",
     "khung dây, cuộn dây"
    ],
    [
     "angular velocity",
     "/ˈæŋɡjələ vəˈlɒsəti/",
     "tốc độ góc"
    ],
    [
     "normal (vector)",
     "/ˈnɔːml/",
     "(vectơ) pháp tuyến"
    ],
    [
     "emf (electromotive force)",
     "/ˌiː em ˈef/",
     "suất điện động"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): thực nghiệm (HS làm thí nghiệm theo nhóm), trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint PPTVL 12, mục I (khung MNPQ quay quanh OO′, công thức e = E₀cos(ωt + φ₀), E₀ = NBSω, T, f, kết luận) và phần “Ghi nhớ” của KGV. Nếu có, mang mô hình máy phát điện quay tay của phòng thí nghiệm để học sinh quan sát đèn LED nhấp nháy."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế, thử phương án và nêu nguyên tắc tạo ra dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.1. Designing a way to produce alternating current"
   },
   "tieu": {
    "vi": "Câu hỏi 1–2 (SGK tr.72): khi nào e cực đại? Chứng minh biểu thức của e",
    "en": "Questions 1–2 (textbook p.72): when is e largest? Prove the formula for e"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "../bai/hinh/vl12-b17-suat-dien-dong.svg",
        "w": 560,
        "h": 320,
        "alt": "Đồ thị suất điện động xoay chiều e theo thời gian t, biên độ E₀, chu kì T, đường giá trị hiệu dụng E = E₀/√2",
        "chu": {
         "vi": "Suất điện động xoay chiều e theo thời gian.",
         "en": "The alternating emf e against time."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Câu 1.** e cực đại khi tốc độ biến thiên từ thông lớn nhất: lúc **mặt phẳng khung song song với đường sức từ** (pháp tuyến n⃗ ⊥ B⃗, Φ = 0) – vị trí (1) và (5) trong Hình 17.2.",
          "en": "**Q1.** e is largest when the flux changes fastest: when the **plane of the coil is parallel to the field lines** (normal n⃗ ⊥ B⃗, Φ = 0) – positions (1) and (5) in Figure 17.2."
         },
         {
          "vi": "**Câu 2.** Φ = BScosωt. Theo định luật Faraday: e = −Φ′(t) = BSωsinωt = **BSωcos(ωt − π/2)**.",
          "en": "**Q2.** Φ = BS cos ωt. By Faraday's law: e = −Φ′(t) = BSω sin ωt = **BSω cos(ωt − π/2)**."
         },
         {
          "vi": "Vậy e = E₀cos(ωt + φ) với E₀ = BSω (một vòng), φ = −π/2: **e trễ pha π/2 so với từ thông**.",
          "en": "So e = E₀ cos(ωt + φ) with E₀ = BSω (one turn) and φ = −π/2: **e lags the flux by π/2**."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Khi mặt phẳng khung dây vuông góc với đường sức từ thì",
       "en": "When the plane of the coil is perpendicular to the field lines,"
      },
      "chon": [
       {
        "vi": "từ thông cực đại và e = 0.",
        "en": "the flux is largest and e = 0."
       },
       {
        "vi": "từ thông bằng 0 và e cực đại.",
        "en": "the flux is zero and e is largest."
       },
       {
        "vi": "từ thông và e đều cực đại.",
        "en": "the flux and e are both largest."
       },
       {
        "vi": "từ thông và e đều bằng 0.",
        "en": "the flux and e are both zero."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Lúc đó n⃗ ∥ B⃗ nên |Φ| = BS lớn nhất, nhưng từ thông đang ngừng tăng (đổi chiều biến thiên) nên e = 0 – đúng với e trễ pha π/2 so với Φ.",
       "en": "Then n⃗ ∥ B⃗, so |Φ| = BS is largest, but the flux has stopped changing for an instant, so e = 0 – e lags Φ by π/2."
      }
     }
    }
   ],
   "giang": [
    [
     "Work in pairs. Answer the two questions on page 72.",
     "Làm việc theo cặp, trả lời hai câu hỏi trang 72."
    ],
    [
     "The emf is largest when the flux changes fastest, not when the flux is largest.",
     "Suất điện động lớn nhất khi từ thông biến thiên nhanh nhất, không phải khi từ thông lớn nhất."
    ],
    [
     "Take the derivative of the flux and add a minus sign. You get B S omega sine omega t.",
     "Lấy đạo hàm của từ thông rồi thêm dấu trừ. Ta được BSω sin ωt."
    ]
   ],
   "hoiGV": [
    [
     "Is the emf largest when the flux is largest?",
     "Suất điện động có lớn nhất khi từ thông lớn nhất không?",
     "No. When Φ is largest, e = 0 (không, khi Φ cực đại thì e = 0)."
    ],
    [
     "How do you change sine into cosine?",
     "Đổi sin thành cos thế nào?",
     "sin x = cos(x − π/2)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs. You have four minutes.",
     "Làm theo cặp, các em có bốn phút."
    ],
    [
     "Present your answer on the board.",
     "Trình bày đáp án lên bảng."
    ]
   ],
   "tu": [
    [
     "derivative",
     "/dɪˈrɪvətɪv/",
     "đạo hàm"
    ],
    [
     "parallel",
     "/ˈpærəlel/",
     "song song"
    ],
    [
     "perpendicular",
     "/ˌpɜːpənˈdɪkjələ(r)/",
     "vuông góc"
    ],
    [
     "lag",
     "/læɡ/",
     "trễ (pha)"
    ]
   ],
   "meo": "Theo Câu hỏi 1–2 SGK tr.72 (rà soát 13/12/2026 theo lời giải SGK trên vietjack.com, loigiaihay.com), PowerPoint KGV và PPTVL 12 (“Hoạt động nhóm đôi trả lời câu hỏi SGK tr.72”) và lời giải (vị trí 1, 5; e trễ pha π/2 so với từ thông). Ở vị trí 3 mặt khung cũng song song với đường sức nên |e| cũng lớn nhất nhưng e = −E₀ (dòng đổi chiều). Một số trang lời giải viết e = BSωcos(ωt + π/2) là sai dấu: sinx = cos(x − π/2). Học sinh đã học đạo hàm ở Toán 11; có thể viết e = −dΦ/dt. Lưu ý dấu “−” trong định luật Faraday là theo định luật Lenz."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế, thử phương án và nêu nguyên tắc tạo ra dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.1. Designing a way to produce alternating current"
   },
   "tieu": {
    "vi": "Thảo luận nhóm: thiết kế phương án tạo ra dòng điện xoay chiều",
    "en": "Group work: design a way to produce alternating current"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Cần có:** nam châm (tạo từ trường) · khung dây/cuộn dây · bộ phận làm khung (hoặc nam châm) **quay đều** · bộ phận dẫn dòng điện ra mạch ngoài.",
       "en": "**We need:** a magnet (the field) · a coil · something that makes the coil (or the magnet) **rotate steadily** · parts that lead the current to the external circuit."
      },
      {
       "vi": "**Dẫn điện ra ngoài khi khung quay:** mỗi đầu khung gắn với một **vành khuyên** quay cùng trục; hai **chổi quét** (lá kim loại) luôn tì lên vành khuyên → dây nối không bị xoắn.",
       "en": "**Leading the current out while the coil rotates:** each end of the coil is joined to a **slip ring** on the axis; two **brushes** (metal strips) always press on the rings → the wires do not get twisted."
      },
      {
       "vi": "**Phương án khác:** giữ cuộn dây đứng yên, cho nam châm quay (hoặc đưa nam châm ra vào cuộn dây liên tục).",
       "en": "**Another way:** keep the coil still and rotate the magnet (or move a magnet in and out of the coil again and again)."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Muốn…",
        "en": "To…"
       },
       {
        "vi": "Cách làm",
        "en": "Do this"
       }
      ],
      "hang": [
       [
        {
         "vi": "Tạo dòng điện xoay chiều",
         "en": "produce AC"
        },
        {
         "vi": "Tạo từ thông biến thiên điều hoà qua khung dây kín",
         "en": "make the flux through a closed coil change harmonically"
        }
       ],
       [
        {
         "vi": "Thay đổi tần số f",
         "en": "change the frequency f"
        },
        {
         "vi": "Thay đổi tốc độ quay ω",
         "en": "change the speed of rotation ω"
        }
       ],
       [
        {
         "vi": "Thay đổi E₀ = NBSω",
         "en": "change E₀ = NBSω"
        },
        {
         "vi": "Thay đổi tốc độ quay, cảm ứng từ B, diện tích S, số vòng N",
         "en": "change the speed, the field B, the area S or the number of turns N"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Now you are engineers. Design a machine that makes AC.",
     "Bây giờ các em là kĩ sư. Hãy thiết kế một máy tạo dòng điện xoay chiều."
    ],
    [
     "The coil turns, so we cannot join wires to it directly. We use slip rings and brushes.",
     "Khung dây quay nên không nối dây trực tiếp được. Ta dùng vành khuyên và chổi quét."
    ],
    [
     "To change the frequency, change the speed of rotation.",
     "Muốn thay đổi tần số, thay đổi tốc độ quay."
    ]
   ],
   "hoiGV": [
    [
     "Why can't we join fixed wires directly to a rotating coil?",
     "Vì sao không thể nối dây cố định trực tiếp vào khung đang quay?",
     "The wires would twist and break (dây sẽ bị xoắn và đứt)."
    ],
    [
     "Does a stronger magnet change the frequency?",
     "Nam châm mạnh hơn có làm thay đổi tần số không?",
     "No, only E₀ (không, chỉ làm tăng E₀)."
    ]
   ],
   "lenh": [
    [
     "Draw your design on the A0 paper.",
     "Vẽ phương án của nhóm lên giấy A0."
    ],
    [
     "One member presents for your group.",
     "Một bạn đại diện nhóm trình bày."
    ]
   ],
   "tu": [
    [
     "slip ring",
     "/ˈslɪp rɪŋ/",
     "vành khuyên"
    ],
    [
     "brush",
     "/brʌʃ/",
     "chổi quét"
    ],
    [
     "external circuit",
     "/ɪkˈstɜːnl ˈsɜːkɪt/",
     "mạch ngoài"
    ],
    [
     "design",
     "/dɪˈzaɪn/",
     "thiết kế"
    ]
   ],
   "meo": "Đáp ứng yêu cầu cần đạt “thảo luận để thiết kế phương án tạo ra dòng điện xoay chiều” (Phụ lục I). Theo Hoạt động SGK tr.73 (2 câu: cách đưa dòng điện ra mạch ngoài; thảo luận nguyên tắc, các yếu tố, phương án) và PowerPoint KGV, nhiệm vụ “Dựa trên nguyên tắc tạo ra dòng điện xoay chiều…” (dẫn dòng ra mạch ngoài; nguyên tắc; các yếu tố; thiết kế phương án) và bảng “Cách tạo – cách thay đổi tần số – cách thay đổi suất điện động cực đại”. Slide 10 (góc thí nghiệm, phần thêm) dùng nốt thời gian còn lại của tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Thiết kế, thử phương án và nêu nguyên tắc tạo ra dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.1. Designing a way to produce alternating current"
   },
   "tieu": {
    "vi": "Quan sát máy phát điện xoay chiều: mô phỏng và video thật",
    "en": "Watch an AC generator at work: a simulation and a real video"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Máy phát điện – màn hình Generator (PhET Faraday's Electromagnetic Lab)",
          "en": "The Generator screen (PhET Faraday's Electromagnetic Lab)"
         },
         "url": "https://phet.colorado.edu/sims/html/faradays-electromagnetic-lab/latest/faradays-electromagnetic-lab_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Faraday's Electromagnetic Lab”",
         "ds": [
          {
           "vi": "Chọn màn hình Generator: dòng nước làm bánh xe và nam châm quay cạnh cuộn dây; chọn chỉ thị là đèn hoặc vôn kế.",
           "en": "Choose the Generator screen: water turns a wheel and a magnet next to a coil. Choose a bulb or a voltmeter as the indicator."
          },
          {
           "vi": "Dự đoán: tăng lưu lượng nước (nam châm quay nhanh hơn) thì đèn và kim vôn kế thay đổi thế nào?",
           "en": "Predict: what happens to the bulb and the voltmeter needle when more water makes the magnet spin faster?"
          },
          {
           "vi": "Quan sát: kim vôn kế lắc qua lại hai phía → dòng điện đổi chiều liên tục; tăng số vòng dây → kim lệch nhiều hơn.",
           "en": "Observe: the needle swings to both sides, so the current keeps changing direction. More turns give a bigger swing."
          },
          {
           "vi": "Kết luận: đây là máy phát cách thứ hai (rôto là nam châm, stato là cuộn dây); quay nhanh hơn → E₀ = NBSω và f đều tăng.",
           "en": "Conclude: this is a second-type generator (the rotor is the magnet, the stator is the coil). Faster rotation → bigger E₀ = NBSω and higher f."
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Máy phát điện xoay chiều nối với dao động kí (video thật)",
          "en": "An AC generator connected to an oscilloscope (real video)"
         },
         "yt": "x7fsqiwa78o",
         "nguon": "YouTube – kênh Physics with Simon Poliakoff (giáo viên vật lí), miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “Demonstration of AC generator connected to an oscilloscope”, kênh Physics with Simon Poliakoff",
         "ds": [
          {
           "vi": "Đối chiếu mô hình với Hình 17.2 (slide 7): khung dây, nam châm, vành khuyên, chổi quét.",
           "en": "Compare the model with Figure 17.2 (slide 7): the coil, the magnet, the slip rings and the brushes."
          },
          {
           "vi": "Dừng video khi dao động kí hiện đường cong: nhận dạng đường hình sin, chỉ ra một chu kì T và giá trị cực đại.",
           "en": "Pause when the oscilloscope shows the curve. Identify the sine wave and point to one period T and the peak value."
          },
          {
           "vi": "Nếu khung quay nhanh hơn: đỉnh cao hơn và sát nhau hơn (E₀ tăng, T giảm).",
           "en": "If the coil turns faster, the peaks get higher and closer together (E₀ increases, T decreases)."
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
     "Now let's watch a generator at work: first a simulation, then a real one.",
     "Bây giờ ta xem máy phát hoạt động: trước là mô phỏng, sau là máy thật."
    ],
    [
     "Predict first: what happens if the magnet spins faster?",
     "Dự đoán trước: nam châm quay nhanh hơn thì sao?"
    ],
    [
     "The needle swings left and right. The current changes direction again and again.",
     "Kim lắc sang trái rồi sang phải. Dòng điện đổi chiều liên tục."
    ],
    [
     "On the oscilloscope we see a sine wave. One full wave is one period.",
     "Trên dao động kí ta thấy một đường hình sin. Một sóng trọn vẹn là một chu kì."
    ]
   ],
   "hoiGV": [
    [
     "Why does the needle swing to both sides?",
     "Vì sao kim lắc về cả hai phía?",
     "The current changes direction twice in each turn (dòng điện đổi chiều hai lần trong mỗi vòng quay)."
    ],
    [
     "What happens to the frequency when the magnet spins faster?",
     "Tần số thay đổi thế nào khi nam châm quay nhanh hơn?",
     "It increases: f = ω/2π (tần số tăng)."
    ],
    [
     "Which type of generator is the PhET model, first or second?",
     "Mô hình PhET là máy phát cách thứ nhất hay thứ hai?",
     "The second type: the magnet turns and the coil stays still (cách thứ hai)."
    ]
   ],
   "lenh": [
    [
     "Make a prediction first. Write it down.",
     "Dự đoán trước. Ghi lại dự đoán."
    ],
    [
     "Watch the screen carefully. I will pause the video.",
     "Quan sát kĩ màn hình. Thầy/cô sẽ dừng video."
    ]
   ],
   "tu": [
    [
     "oscilloscope",
     "/əˈsɪləskəʊp/",
     "dao động kí"
    ],
    [
     "sine wave",
     "/saɪn weɪv/",
     "đường hình sin"
    ],
    [
     "faucet",
     "/ˈfɔːsɪt/",
     "vòi nước"
    ],
    [
     "indicator",
     "/ˈɪndɪkeɪtə(r)/",
     "bộ chỉ thị"
    ]
   ],
   "meo": "Slide thêm (góc thí nghiệm) sau phần I – minh hoạ yêu cầu “mô tả phương pháp tạo ra dòng điện xoay chiều” và năng lực số 5.2.NC1b (thấy suất điện động biến thiên hình sin). Cần mạng: “↗ Mở tab mới” (PhET) và “▶ Mở ngay trên slide” (video). Mô phỏng PhET có đèn và vôn kế, không vẽ đồ thị; đồ thị hình sin xem trên dao động kí trong video. Thầy chạy thử trước màn hình Generator và xem trước video để chọn đoạn chiếu. Có mô hình máy phát quay tay ở phòng thí nghiệm thì cho học sinh quay thử trước. Không có mạng: bỏ qua slide này.",
   "them": true
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định các đại lượng đặc trưng của dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.2. The quantities that describe alternating current"
   },
   "tieu": {
    "vi": "II.1. Biểu thức điện áp và cường độ dòng điện xoay chiều",
    "en": "II.1. Equations of alternating voltage and current"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nối hai đầu khung dây với đoạn mạch tiêu thụ: giữa hai đầu đoạn mạch có **điện áp xoay chiều**, trong mạch có **dòng điện xoay chiều** cùng tần số:",
      "en": "Connect the coil to a load: there is an **alternating voltage** across the load and an **alternating current** of the same frequency in it:"
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**u = U₀cos(ωt + φᵤ)**   ·   **i = I₀cos(ωt + φᵢ)**",
       "en": "**u = U₀ cos(ωt + φᵤ)**   ·   **i = I₀ cos(ωt + φᵢ)**"
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Kí hiệu",
        "en": "Symbol"
       },
       {
        "vi": "Tên gọi",
        "en": "Name"
       }
      ],
      "hang": [
       [
        {
         "vi": "u, i",
         "en": "u, i"
        },
        {
         "vi": "giá trị tức thời của điện áp, cường độ dòng điện tại thời điểm t",
         "en": "instantaneous voltage and current at time t"
        }
       ],
       [
        {
         "vi": "U₀, I₀",
         "en": "U₀, I₀"
        },
        {
         "vi": "giá trị cực đại",
         "en": "peak values"
        }
       ],
       [
        {
         "vi": "ω (rad/s)",
         "en": "ω (rad/s)"
        },
        {
         "vi": "tần số góc; T = 2π/ω, f = ω/2π",
         "en": "angular frequency; T = 2π/ω, f = ω/2π"
        }
       ],
       [
        {
         "vi": "ωt + φᵤ, ωt + φᵢ",
         "en": "ωt + φᵤ, ωt + φᵢ"
        },
        {
         "vi": "pha; φᵤ, φᵢ là pha ban đầu",
         "en": "phase; φᵤ, φᵢ are the initial phases"
        }
       ],
       [
        {
         "vi": "Δφ = φᵤ − φᵢ",
         "en": "Δφ = φᵤ − φᵢ"
        },
        {
         "vi": "độ lệch pha giữa u và i",
         "en": "the phase difference between u and i"
        }
       ]
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Dòng điện i = 2cos(100πt + π/3) (A) có tần số là",
       "en": "The current i = 2 cos(100πt + π/3) (A) has a frequency of"
      },
      "chon": [
       {
        "vi": "50 Hz.",
        "en": "50 Hz."
       },
       {
        "vi": "100 Hz.",
        "en": "100 Hz."
       },
       {
        "vi": "100π Hz.",
        "en": "100π Hz."
       },
       {
        "vi": "25 Hz.",
        "en": "25 Hz."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "ω = 100π rad/s → f = ω/2π = 100π/2π = 50 Hz.",
       "en": "ω = 100π rad/s → f = ω/2π = 100π/2π = 50 Hz."
      }
     }
    }
   ],
   "giang": [
    [
     "The voltage and the current also change like a cosine.",
     "Điện áp và cường độ dòng điện cũng biến đổi theo hàm cosin."
    ],
    [
     "Small u and small i are instantaneous values. Capital U nought and I nought are peak values.",
     "u, i nhỏ là giá trị tức thời; U₀, I₀ là giá trị cực đại."
    ],
    [
     "Be careful: omega is not the frequency. f equals omega over two pi.",
     "Cẩn thận: ω không phải là tần số. f = ω/2π."
    ]
   ],
   "hoiGV": [
    [
     "What is the peak current in i = 2 cos(100πt + π/3)?",
     "Cường độ cực đại trong i = 2cos(100πt + π/3) là bao nhiêu?",
     "I₀ = 2 A."
    ],
    [
     "What is the initial phase?",
     "Pha ban đầu là bao nhiêu?",
     "φᵢ = π/3 rad."
    ]
   ],
   "lenh": [
    [
     "Read the formula aloud in English.",
     "Đọc to công thức bằng tiếng Anh."
    ]
   ],
   "tu": [
    [
     "instantaneous value",
     "/ˌɪnstənˈteɪniəs ˈvæljuː/",
     "giá trị tức thời"
    ],
    [
     "angular frequency",
     "/ˈæŋɡjələ ˈfriːkwənsi/",
     "tần số góc"
    ],
    [
     "phase",
     "/feɪz/",
     "pha"
    ],
    [
     "phase difference",
     "/feɪz ˈdɪfrəns/",
     "độ lệch pha"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, mô hình hoá (đồ thị) · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV và PPTVL 12, mục II.1 (biểu thức u, i và giải thích các kí hiệu). Cách đọc tiếng Anh: “u equals U nought cos of omega t plus phi u”."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định các đại lượng đặc trưng của dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.2. The quantities that describe alternating current"
   },
   "tieu": {
    "vi": "II.2. Giá trị hiệu dụng",
    "en": "II.2. R.m.s. values"
   },
   "khoi": [
    {
     "p": {
      "vi": "Dòng điện xoay chiều cũng có **tác dụng nhiệt**. Cho dòng xoay chiều i và dòng không đổi I lần lượt chạy qua **cùng một điện trở R** trong **cùng thời gian t**. Nếu nhiệt lượng toả ra **như nhau** thì I gọi là **cường độ hiệu dụng** của dòng điện xoay chiều.",
      "en": "Alternating current also has a **heating effect**. Pass an alternating current i and a steady current I through **the same resistor R** for **the same time t**. If they give out **the same heat**, I is called the **r.m.s. current** of the alternating current."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**I = I₀/√2**   ·   **U = U₀/√2**   (tương tự: E = E₀/√2)",
       "en": "**I = I₀/√2**   ·   **U = U₀/√2**   (similarly: E = E₀/√2)"
      },
      {
       "vi": "Số ghi trên thiết bị điện (220 V) và số chỉ của vôn kế, ampe kế xoay chiều là **giá trị hiệu dụng**.",
       "en": "The numbers on electrical devices (220 V) and the readings of AC voltmeters and ammeters are **r.m.s. values**."
      }
     ]
    },
    {
     "p": {
      "vi": "**Ví dụ:** Mạng điện gia đình U = 220 V → U₀ = 220√2 ≈ 311 V. Điện áp tức thời dao động từ −311 V đến +311 V.",
      "en": "**Example:** Mains voltage U = 220 V → U₀ = 220√2 ≈ 311 V. The instantaneous voltage goes from −311 V to +311 V."
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một dòng điện xoay chiều có I₀ = 5√2 A. Ampe kế xoay chiều mắc trong mạch chỉ",
       "en": "An alternating current has I₀ = 5√2 A. An AC ammeter in the circuit reads"
      },
      "chon": [
       {
        "vi": "5 A.",
        "en": "5 A."
       },
       {
        "vi": "5√2 A.",
        "en": "5√2 A."
       },
       {
        "vi": "10 A.",
        "en": "10 A."
       },
       {
        "vi": "2,5√2 A.",
        "en": "2.5√2 A."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Ampe kế chỉ giá trị hiệu dụng: I = I₀/√2 = 5√2/√2 = 5 A.",
       "en": "The ammeter shows the r.m.s. value: I = I₀/√2 = 5√2/√2 = 5 A."
      }
     }
    }
   ],
   "giang": [
    [
     "How do we compare an alternating current with a steady current? We compare their heating effects.",
     "So sánh dòng xoay chiều với dòng không đổi thế nào? Ta so sánh tác dụng nhiệt."
    ],
    [
     "The r.m.s. current equals the peak current divided by root two.",
     "Cường độ hiệu dụng bằng cường độ cực đại chia căn hai."
    ],
    [
     "When you see two hundred and twenty volts on a device, it is an r.m.s. value.",
     "Khi thấy 220 V trên thiết bị, đó là giá trị hiệu dụng."
    ]
   ],
   "hoiGV": [
    [
     "What is the peak voltage of the 220-volt mains?",
     "Điện áp cực đại của mạng điện 220 V là bao nhiêu?",
     "U₀ = 220√2 ≈ 311 V."
    ],
    [
     "Is the r.m.s. value the average value of the current?",
     "Giá trị hiệu dụng có phải là giá trị trung bình của dòng điện không?",
     "No. The average over one period is zero; r.m.s. is defined by the heating effect (không; trung bình trong một chu kì bằng 0)."
    ]
   ],
   "lenh": [
    [
     "Look at the label on your phone charger. Find the voltage.",
     "Xem nhãn trên cục sạc điện thoại, tìm giá trị điện áp."
    ]
   ],
   "tu": [
    [
     "heating effect",
     "/ˈhiːtɪŋ ɪˈfekt/",
     "tác dụng nhiệt"
    ],
    [
     "steady current",
     "/ˈstedi ˈkʌrənt/",
     "dòng điện không đổi"
    ],
    [
     "voltmeter",
     "/ˈvəʊltmiːtə(r)/",
     "vôn kế"
    ],
    [
     "mains",
     "/meɪnz/",
     "mạng điện gia đình"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, mục II.2 (định nghĩa giá trị hiệu dụng theo tác dụng nhiệt, I = I₀/√2, U = U₀/√2); KGV có cùng công thức. Cho học sinh xem nhãn cục sạc (thường ghi “Input: 100–240 V~ 50/60 Hz”): dấu ~ là xoay chiều, 220 V là hiệu dụng."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định các đại lượng đặc trưng của dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.2. The quantities that describe alternating current"
   },
   "tieu": {
    "vi": "Hoạt động (SGK tr.74): đọc đồ thị cường độ dòng điện xoay chiều",
    "en": "Activity (textbook p.74): read the graph of an alternating current"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai17/do-thi-i.svg",
        "w": 800,
        "h": 400,
        "alt": "Đồ thị i theo t: hình sin, i = 0 tại t = 0 và đang tăng, cực đại 4 A tại t = 0,005 s, đổi chiều tại 0,01 s, chu kì T = 0,02 s",
        "chu": {
         "vi": "Đồ thị i – t (vẽ lại theo Hình 17.3).",
         "en": "The i – t graph (redrawn from Figure 17.3)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "a) Chu kì **T = 0,02 s** → tần số **f = 1/T = 50 Hz**; ω = 2πf = **100π rad/s**.",
          "en": "a) Period **T = 0.02 s** → frequency **f = 1/T = 50 Hz**; ω = 2πf = **100π rad/s**."
         },
         {
          "vi": "b) Giá trị cực đại **I₀ = 4 A**; hiệu dụng **I = 4/√2 = 2√2 ≈ 2,83 A**.",
          "en": "b) Peak value **I₀ = 4 A**; r.m.s. value **I = 4/√2 = 2√2 ≈ 2.83 A**."
         },
         {
          "vi": "Pha ban đầu: t = 0 thì i = 0 → cosφᵢ = 0; i đang tăng → **φᵢ = −π/2**.",
          "en": "Initial phase: at t = 0, i = 0 → cos φᵢ = 0; i is increasing → **φᵢ = −π/2**."
         },
         {
          "vi": "c) **i = 4cos(100πt − π/2) (A)**.",
          "en": "c) **i = 4 cos(100πt − π/2) (A)**."
         }
        ],
        "so": false
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với dòng điện trên, tại t = 0,005 s thì i bằng",
       "en": "For this current, at t = 0.005 s, i equals"
      },
      "chon": [
       {
        "vi": "4 A.",
        "en": "4 A."
       },
       {
        "vi": "0.",
        "en": "0."
       },
       {
        "vi": "−4 A.",
        "en": "−4 A."
       },
       {
        "vi": "2√2 A.",
        "en": "2√2 A."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "i = 4cos(100π·0,005 − π/2) = 4cos(π/2 − π/2) = 4cos0 = 4 A (đúng với đỉnh trên đồ thị).",
       "en": "i = 4 cos(100π × 0.005 − π/2) = 4 cos(π/2 − π/2) = 4 cos 0 = 4 A (the top of the graph)."
      }
     }
    }
   ],
   "giang": [
    [
     "Read the graph. One full cycle takes zero point zero two seconds.",
     "Đọc đồ thị. Một chu kì trọn vẹn mất 0,02 giây."
    ],
    [
     "The highest point is four amperes. That is the peak value.",
     "Điểm cao nhất là 4 A. Đó là giá trị cực đại."
    ],
    [
     "At time zero, the current is zero and going up, so the initial phase is minus pi over two.",
     "Tại t = 0, i bằng 0 và đang tăng nên pha ban đầu là −π/2."
    ]
   ],
   "hoiGV": [
    [
     "How do you know the current is increasing at t = 0?",
     "Làm sao biết tại t = 0 dòng điện đang tăng?",
     "The graph goes up after t = 0 (đồ thị đi lên)."
    ],
    [
     "Can we write the current with a sine function?",
     "Có thể viết bằng hàm sin không?",
     "Yes: i = 4 sin(100πt) (A) (được)."
    ]
   ],
   "lenh": [
    [
     "Work in pairs and fill in the worksheet.",
     "Làm theo cặp và điền vào phiếu học tập."
    ]
   ],
   "tu": [
    [
     "graph",
     "/ɡrɑːf/",
     "đồ thị"
    ],
    [
     "cycle",
     "/ˈsaɪkl/",
     "chu kì (một vòng dao động)"
    ],
    [
     "increase",
     "/ɪnˈkriːs/",
     "tăng"
    ]
   ],
   "meo": "Theo PowerPoint KGV (Hoạt động nhóm đôi SGK tr.74 và đáp án T = 0,02 s, f = 50 Hz, ω = 100π rad/s, I₀ = 4 A, φᵢ = −π/2) và PPTVL 12 (PHT số 2). Hình 17.3 vẽ lại theo đúng số liệu đáp án; thầy đối chiếu hình trong SGK."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Xác định các đại lượng đặc trưng của dòng điện xoay chiều",
    "en": "Period 1 · Activity 2.2. The quantities that describe alternating current"
   },
   "tieu": {
    "vi": "Hoạt động số: mô phỏng máy phát và bảng dữ liệu I₀, I, U₀, U",
    "en": "Digital task: a generator simulation and a data table of I₀, I, U₀, U"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bước 1 – Mô phỏng (5.2.NC1b, NLc):** tìm “PhET generator simulation” (Đại học Colorado) hoặc phần mềm mô phỏng máy phát; cho nam châm quay nhanh dần; quan sát đèn sáng mạnh dần, kim vôn kế lắc qua lại hai phía (dòng đổi chiều) mạnh hơn **và** nhanh hơn. Đối chiếu với đồ thị hình sin trên dao động kí (video slide 10).",
       "en": "**Step 1 – Simulation (5.2.NC1b, NLc):** search “PhET generator simulation” (University of Colorado) or another generator simulation; make the magnet spin faster; see the bulb get brighter and the voltmeter needle swing from side to side (the current reverses) further **and** faster. Compare with the sine wave on the oscilloscope (video, slide 10)."
      },
      {
       "vi": "**Bước 2 – Bảng tính (1.3.NC1b):** lập bảng có cấu trúc: Thiết bị | U ghi trên nhãn | U₀ = U·√2 | I | I₀ = I·√2. Dùng công thức trong bảng tính (ví dụ ô C2: =B2*SQRT(2)) để tính tự động.",
       "en": "**Step 2 – Spreadsheet (1.3.NC1b):** make a structured table: Device | U on the label | U₀ = U·√2 | I | I₀ = I·√2. Use spreadsheet formulas (e.g. cell C2: =B2*SQRT(2)) to calculate automatically."
      }
     ],
     "so": true
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "Thiết bị (ví dụ)",
        "en": "Device (example)"
       },
       {
        "vi": "U (V)",
        "en": "U (V)"
       },
       {
        "vi": "U₀ (V)",
        "en": "U₀ (V)"
       },
       {
        "vi": "I (A)",
        "en": "I (A)"
       },
       {
        "vi": "I₀ (A)",
        "en": "I₀ (A)"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ấm điện 220 V – 1 100 W",
         "en": "Kettle 220 V – 1 100 W"
        },
        {
         "vi": "220",
         "en": "220"
        },
        {
         "vi": "≈ 311",
         "en": "≈ 311"
        },
        {
         "vi": "5",
         "en": "5"
        },
        {
         "vi": "≈ 7,07",
         "en": "≈ 7.07"
        }
       ],
       [
        {
         "vi": "Bóng đèn 220 V – 44 W",
         "en": "Lamp 220 V – 44 W"
        },
        {
         "vi": "220",
         "en": "220"
        },
        {
         "vi": "≈ 311",
         "en": "≈ 311"
        },
        {
         "vi": "0,2",
         "en": "0.2"
        },
        {
         "vi": "≈ 0,283",
         "en": "≈ 0.283"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "Số liệu minh hoạ, I = P/U (coi thiết bị như điện trở). Không có máy tính: làm bảng trên giấy, dùng máy tính cầm tay.",
      "en": "Illustrative data, I = P/U (treating the device as a resistor). No computers? Make the table on paper and use a calculator."
     }
    }
   ],
   "giang": [
    [
     "First, open the simulation and make the magnet turn faster.",
     "Trước hết, mở mô phỏng và cho nam châm quay nhanh hơn."
    ],
    [
     "Watch the needle. It swings further and faster. Why?",
     "Quan sát kim. Kim lắc mạnh hơn và nhanh hơn. Vì sao?"
    ],
    [
     "Then put your data in a spreadsheet. Let the computer multiply by root two.",
     "Sau đó đưa số liệu vào bảng tính. Để máy tính nhân với căn hai."
    ]
   ],
   "hoiGV": [
    [
     "Why does the needle swing faster and further when the magnet turns faster?",
     "Vì sao kim lắc nhanh hơn và mạnh hơn khi nam châm quay nhanh hơn?",
     "ω increases, so T = 2π/ω is shorter (f larger) and E₀ = NBSω is bigger (chu kì giảm, tần số tăng, E₀ tăng)."
    ],
    [
     "Which column shows the meter readings?",
     "Cột nào là số chỉ của đồng hồ đo?",
     "The U and I columns – r.m.s. values (cột U và I – giá trị hiệu dụng)."
    ]
   ],
   "lenh": [
    [
     "Save your file with your group name.",
     "Lưu tệp với tên nhóm."
    ],
    [
     "Share your screen with the class.",
     "Chiếu màn hình cho cả lớp xem."
    ]
   ],
   "tu": [
    [
     "turbine",
     "/ˈtɜːbaɪn/",
     "tua-bin"
    ],
    [
     "formula",
     "/ˈfɔːmjələ/",
     "công thức"
    ],
    [
     "column",
     "/ˈkɒləm/",
     "cột"
    ],
    [
     "label",
     "/ˈleɪbl/",
     "nhãn"
    ]
   ],
   "meo": "Hoạt động cho năng lực số 5.2.NC1b, 1.3.NC1b và NLc (Phụ lục I/III). Học sinh tự tìm theo từ khoá (đường dẫn đã kiểm tra có ở slide 10: PhET “Faraday's Electromagnetic Lab”, màn hình Generator – mô phỏng này có đèn và vôn kế, không vẽ đồ thị; đồ thị hình sin xem ở video dao động kí). Mô phỏng PhET tính theo định luật vật lí, không phải AI – nói rõ để học sinh phân biệt. Kiểm tra số: 1 100/220 = 5 A, 5√2 ≈ 7,07 A; 44/220 = 0,2 A, 0,2√2 ≈ 0,283 A; 220√2 ≈ 311 V. Nếu thiếu thời gian: làm bước 2 ở nhà."
  },
  {
   "phut": 8,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Mô tả cấu tạo và nguyên tắc hoạt động của máy phát điện xoay chiều",
    "en": "Period 2 · Activity 2.3. Structure and working of an a.c. generator"
   },
   "tieu": {
    "vi": "III.1. Cấu tạo máy phát điện xoay chiều",
    "en": "III.1. The structure of an AC generator"
   },
   "khoi": [
    {
     "p": {
      "vi": "Máy phát điện xoay chiều hoạt động dựa trên hiện tượng **cảm ứng điện từ**, biến **cơ năng thành điện năng**. Hai bộ phận chính:",
      "en": "An AC generator works by **electromagnetic induction** and changes **mechanical energy into electrical energy**. It has two main parts:"
     }
    },
    {
     "ds": [
      {
       "vi": "**Phần cảm:** nam châm điện hoặc nam châm vĩnh cửu – tạo ra từ trường.",
       "en": "**Field system (inductor):** an electromagnet or a permanent magnet – it makes the magnetic field."
      },
      {
       "vi": "**Phần ứng:** các cuộn dây – nơi xuất hiện suất điện động cảm ứng khi máy hoạt động.",
       "en": "**Armature:** the coils – the induced emf appears in them when the machine works."
      },
      {
       "vi": "Bộ phận đặt cố định gọi là **stato**; bộ phận quay quanh một trục gọi là **rôto**.",
       "en": "The fixed part is the **stator**; the part that rotates about an axis is the **rotor**."
      }
     ]
    },
    {
     "bang": {
      "dau": [
       {
        "vi": "",
        "en": ""
       },
       {
        "vi": "Cách thứ nhất",
        "en": "First type"
       },
       {
        "vi": "Cách thứ hai",
        "en": "Second type"
       }
      ],
      "hang": [
       [
        {
         "vi": "Stato",
         "en": "Stator"
        },
        {
         "vi": "Nam châm",
         "en": "Magnet"
        },
        {
         "vi": "Các cuộn dây (phần ứng)",
         "en": "Coils (armature)"
        }
       ],
       [
        {
         "vi": "Rôto",
         "en": "Rotor"
        },
        {
         "vi": "Khung dây quay",
         "en": "Rotating coil"
        },
        {
         "vi": "Nam châm (thường là nam châm điện nuôi bằng dòng một chiều)",
         "en": "Magnet (usually an electromagnet fed by direct current)"
        }
       ],
       [
        {
         "vi": "Lấy điện ra",
         "en": "Taking the current out"
        },
        {
         "vi": "Cần vành khuyên và chổi quét",
         "en": "Needs slip rings and brushes"
        },
        {
         "vi": "Lấy trực tiếp từ cuộn dây đứng yên",
         "en": "Taken straight from the fixed coils"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Every AC generator has two main parts: the part that makes the field and the part where the emf appears.",
     "Mọi máy phát xoay chiều có hai bộ phận chính: phần tạo từ trường và phần xuất hiện suất điện động."
    ],
    [
     "The part that stays still is the stator. The part that turns is the rotor.",
     "Phần đứng yên là stato. Phần quay là rôto."
    ],
    [
     "Big power stations use the second type: the magnet turns and the coils stay still.",
     "Nhà máy điện lớn dùng cách thứ hai: nam châm quay, cuộn dây đứng yên."
    ]
   ],
   "hoiGV": [
    [
     "In the first type, which part is the rotor?",
     "Trong cách thứ nhất, bộ phận nào là rôto?",
     "The coil (khung dây)."
    ],
    [
     "What energy change happens in a generator?",
     "Trong máy phát xảy ra sự chuyển hoá năng lượng nào?",
     "Mechanical energy → electrical energy (cơ năng → điện năng)."
    ]
   ],
   "lenh": [
    [
     "Label the stator and the rotor on the diagram.",
     "Ghi tên stato và rôto lên sơ đồ."
    ]
   ],
   "tu": [
    [
     "stator",
     "/ˈsteɪtə(r)/",
     "stato"
    ],
    [
     "rotor",
     "/ˈrəʊtə(r)/",
     "rôto"
    ],
    [
     "armature",
     "/ˈɑːmətʃə(r)/",
     "phần ứng"
    ],
    [
     "permanent magnet",
     "/ˈpɜːmənənt ˈmæɡnət/",
     "nam châm vĩnh cửu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV và PPTVL 12, mục III.1 (phần cảm, phần ứng, stato, rôto) và III.2 (cách thứ nhất, cách thứ hai). Thuật ngữ tiếng Anh: “field system/inductor” = phần cảm, “armature” = phần ứng. Hết tiết 2."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Mô tả cấu tạo và nguyên tắc hoạt động của máy phát điện xoay chiều",
    "en": "Period 2 · Activity 2.3. Structure and working of an a.c. generator"
   },
   "tieu": {
    "vi": "III.2. Nguyên tắc hoạt động (phiếu học tập)",
    "en": "III.2. How it works (worksheet)"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl12-bai17/hai-cach-cau-tao.svg",
        "w": 900,
        "h": 430,
        "alt": "Hai cách cấu tạo máy phát: a) rôto là khung dây quay quanh trục giữa hai cực nam châm đứng yên, cần vành khuyên và chổi quét; b) rôto là nam châm quay ở giữa, stato là các cuộn dây đặt cố định quanh vòng",
        "chu": {
         "vi": "Hai cách cấu tạo máy phát điện xoay chiều (sơ đồ minh hoạ).",
         "en": "Two types of AC generator (simple diagram)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Câu 1.** Khung N vòng quay với tốc độ góc ω trong từ trường đều B⃗ ⊥ trục quay: Φ = NBScosωt → **e = NBSωsinωt = NBSωcos(ωt − π/2)**, E₀ = NBSω.",
          "en": "**Q1.** A coil of N turns rotates with angular velocity ω in a uniform field B⃗ ⊥ the axis: Φ = NBS cos ωt → **e = NBSω sin ωt = NBSω cos(ωt − π/2)**, E₀ = NBSω."
         },
         {
          "vi": "**Câu 2.** Cách thứ nhất: điện sinh ra trên **rôto đang quay** nên phải dùng vành khuyên (quay cùng khung) và chổi quét (đứng yên, luôn tì vào vành khuyên) để đưa dòng điện ra mạch ngoài.",
          "en": "**Q2.** First type: the current is produced in the **rotating rotor**, so we need slip rings (turning with the coil) and brushes (fixed, always pressing on the rings) to lead the current out."
         },
         {
          "vi": "Khi quay nhanh, vành khuyên và chổi quét **nhanh mòn** → máy công suất lớn dùng cách thứ hai: stato là phần ứng gồm nhiều cuộn dây, rôto là nam châm.",
          "en": "At high speed, slip rings and brushes **wear out quickly** → large generators use the second type: the stator is the armature with many coils, the rotor is the magnet."
         }
        ],
        "so": false
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một khung dây 100 vòng, mỗi vòng 500 cm², quay đều 100π rad/s trong từ trường đều B = 0,2 T (trục ⊥ B⃗). Suất điện động cực đại là",
       "en": "A coil of 100 turns, 500 cm² each, rotates at 100π rad/s in a uniform field B = 0.2 T (axis ⊥ B⃗). The peak emf is"
      },
      "chon": [
       {
        "vi": "≈ 314 V.",
        "en": "≈ 314 V."
       },
       {
        "vi": "≈ 222 V.",
        "en": "≈ 222 V."
       },
       {
        "vi": "≈ 3,14 V.",
        "en": "≈ 3.14 V."
       },
       {
        "vi": "10 V.",
        "en": "10 V."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "S = 500 cm² = 0,05 m². E₀ = NBSω = 100·0,2·0,05·100π = 100π ≈ 314 V (hiệu dụng E = E₀/√2 ≈ 222 V).",
       "en": "S = 500 cm² = 0.05 m². E₀ = NBSω = 100 × 0.2 × 0.05 × 100π = 100π ≈ 314 V (r.m.s. E = E₀/√2 ≈ 222 V)."
      }
     }
    }
   ],
   "giang": [
    [
     "For N turns, the emf is N times bigger: E nought equals N B S omega.",
     "Với N vòng, suất điện động lớn gấp N lần: E₀ = NBSω."
    ],
    [
     "Slip rings and brushes rub all the time, so they wear out.",
     "Vành khuyên và chổi quét cọ xát liên tục nên bị mòn."
    ],
    [
     "Remember to change square centimetres into square metres.",
     "Nhớ đổi cm² sang m²."
    ]
   ],
   "hoiGV": [
    [
     "How many square metres is 500 square centimetres?",
     "500 cm² bằng bao nhiêu m²?",
     "0.05 m² (vì 1 m² = 10 000 cm²)."
    ],
    [
     "Why do big generators keep the coils still?",
     "Vì sao máy phát lớn để cuộn dây đứng yên?",
     "No slip rings to wear out; the large current is taken out directly (không cần vành khuyên, chổi quét)."
    ]
   ],
   "lenh": [
    [
     "Finish worksheet number three.",
     "Hoàn thành phiếu học tập số 3."
    ]
   ],
   "tu": [
    [
     "wear out",
     "/weər aʊt/",
     "mòn"
    ],
    [
     "turn (of a coil)",
     "/tɜːn/",
     "vòng dây"
    ],
    [
     "square metre",
     "/skweə ˈmiːtə(r)/",
     "mét vuông"
    ]
   ],
   "meo": "Theo Hoạt động SGK tr.75 (câu 1: biểu thức e của khung N vòng; câu 2: vì sao cần vành khuyên, chổi quét), PowerPoint PPTVL 12, PHT số 3 (lời giải e = NBSωsinωt = NBSωcos(ωt − π/2); vành khuyên, chổi quét nhanh mòn → Hình 17.6) và câu hỏi tương ứng của KGV (KGV ghi nhầm “cuộn dây là stato quay” – đã sửa). Ví dụ tính E₀ lấy từ trang bài học vl12-b17 (đã tính lại: 100π ≈ 314,2 V; 314,2/√2 ≈ 222,1 V)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Nêu ứng dụng và quy tắc an toàn khi sử dụng dòng điện xoay chiều",
    "en": "Period 2 · Activity 2.4. Uses of a.c. and safety rules"
   },
   "tieu": {
    "vi": "IV.1. Ứng dụng của dòng điện xoay chiều trong cuộc sống",
    "en": "IV.1. Uses of alternating current in daily life"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Ứng dụng",
        "en": "Use"
       },
       {
        "vi": "Ví dụ",
        "en": "Examples"
       }
      ],
      "hang": [
       [
        {
         "vi": "Truyền tải điện năng đi xa (dễ thay đổi điện áp bằng máy biến áp)",
         "en": "Transmitting electrical energy over long distances (the voltage is easy to change with transformers)"
        },
        {
         "vi": "Nhà máy điện → đường dây cao áp → nhà máy, xí nghiệp, gia đình",
         "en": "Power station → high-voltage lines → factories, homes"
        }
       ],
       [
        {
         "vi": "Tác dụng từ",
         "en": "Magnetic effect"
        },
        {
         "vi": "Động cơ điện, quạt điện, bếp từ",
         "en": "Electric motors, fans, induction cookers"
        }
       ],
       [
        {
         "vi": "Tác dụng nhiệt",
         "en": "Heating effect"
        },
        {
         "vi": "Nồi cơm điện, bình nước nóng, bóng đèn dây tóc",
         "en": "Rice cookers, water heaters, filament lamps"
        }
       ],
       [
        {
         "vi": "Tác dụng phát sáng",
         "en": "Lighting effect"
        },
        {
         "vi": "Đèn ống, đèn LED (qua bộ nguồn)",
         "en": "Fluorescent lamps, LED lamps (through a power supply)"
        }
       ],
       [
        {
         "vi": "Tác dụng sinh lí; y học",
         "en": "Physiological effect; medicine"
        },
        {
         "vi": "Điện châm; vận hành máy chẩn đoán hình ảnh, máy hỗ trợ điều trị. (Điện giật là tác hại!)",
         "en": "Electro-acupuncture; running imaging machines and treatment machines. (Electric shock is the danger!)"
        }
       ]
      ]
     }
    },
    {
     "p": {
      "vi": "**Hoạt động 1 (SGK tr.76):** Giảm hao phí khi truyền tải điện đi xa: **tăng điện áp nơi truyền đi** (chủ yếu), dùng dây dẫn có điện trở suất nhỏ (đồng, nhôm), rút ngắn đường dây.",
      "en": "**Activity 1 (textbook p.76):** Reducing energy loss in long-distance transmission: **raise the voltage at the power station** (the main way), use wires with low resistivity (copper, aluminium), make the line shorter."
     }
    }
   ],
   "giang": [
    [
     "AC is used everywhere because its voltage is easy to change.",
     "Dòng xoay chiều được dùng khắp nơi vì dễ thay đổi điện áp."
    ],
    [
     "Fans and motors use the magnetic effect. Rice cookers use the heating effect.",
     "Quạt, động cơ dùng tác dụng từ; nồi cơm điện dùng tác dụng nhiệt."
    ],
    [
     "To reduce energy loss, power companies raise the voltage before sending electricity far away.",
     "Để giảm hao phí, ngành điện tăng điện áp trước khi truyền tải đi xa."
    ]
   ],
   "hoiGV": [
    [
     "Name one device at home for each effect.",
     "Kể tên một thiết bị trong nhà cho mỗi tác dụng.",
     "Fan – magnetic; kettle – heating; LED lamp – lighting (quạt, ấm điện, đèn LED)."
    ],
    [
     "Besides lighting and running machines, what else is AC used for?",
     "Ngoài thắp sáng, chạy máy, dòng xoay chiều còn dùng vào việc gì?",
     "Heating in induction furnaces and induction cookers (lò nung cao tần, bếp từ)."
    ]
   ],
   "lenh": [
    [
     "Even groups: uses of AC. Odd groups: safety rules.",
     "Nhóm chẵn: ứng dụng; nhóm lẻ: quy tắc an toàn."
    ],
    [
     "Write your own idea first, then agree in the middle box.",
     "Mỗi bạn ghi ý kiến riêng trước, rồi thống nhất vào ô giữa."
    ]
   ],
   "tu": [
    [
     "transmission",
     "/trænzˈmɪʃn/",
     "truyền tải"
    ],
    [
     "energy loss",
     "/ˈenədʒi lɒs/",
     "hao phí năng lượng"
    ],
    [
     "electric shock",
     "/ɪˈlektrɪk ʃɒk/",
     "điện giật"
    ],
    [
     "resistivity",
     "/ˌriːzɪˈstɪvəti/",
     "điện trở suất"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, dạy học hợp tác theo nhóm · Kĩ thuật: khăn trải bàn, chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Theo PowerPoint KGV, mục IV.1 và Hoạt động 1 SGK tr.76 (câu 1–2); PPTVL 12: nhóm chẵn tìm hiểu ứng dụng, nhóm lẻ tìm hiểu quy tắc an toàn (kĩ thuật khăn trải bàn) và các tác dụng từ, nhiệt, sinh học. Việc giảm hao phí bằng máy biến áp sẽ học kĩ ở Bài 18."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Nêu ứng dụng và quy tắc an toàn khi sử dụng dòng điện xoay chiều",
    "en": "Period 2 · Activity 2.4. Uses of a.c. and safety rules"
   },
   "tieu": {
    "vi": "IV.2. Quy tắc an toàn khi sử dụng dòng điện xoay chiều",
    "en": "IV.2. Safety rules for using alternating current"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "Tuân thủ các **biển báo an toàn điện** (cấm lại gần, điện cao thế nguy hiểm chết người, cấm trèo…).",
          "en": "Obey **electrical safety signs** (keep away, danger – high voltage, do not climb…)."
         },
         {
          "vi": "Tuyệt đối **không chạm tay** vào chỗ hở của dây điện; không cầm vật kim loại cắm vào ổ điện.",
          "en": "**Never touch** bare parts of electric wires; never push metal objects into a socket."
         },
         {
          "vi": "Tránh lại gần khu vực có điện áp nguy hiểm.",
          "en": "Keep away from areas with dangerous voltage."
         },
         {
          "vi": "Kiểm tra, bảo trì thiết bị điện **định kì** theo đúng hướng dẫn.",
          "en": "Check and service electrical devices **regularly**, following the instructions."
         },
         {
          "vi": "**Ngắt nguồn điện** khi có thiên tai, sấm sét.",
          "en": "**Switch off the power** during natural disasters and thunderstorms."
         }
        ],
        "so": true
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "Vì sao không nên dùng thiết bị khi đang sạc pin? → Pin nóng, dòng điện lớn, có thể rò điện → nguy cơ cháy nổ, điện giật.",
          "en": "Why not use a device while it is charging? → The battery gets hot, the current is large, there may be leakage → risk of fire and electric shock."
         },
         {
          "vi": "Vì sao lắp cầu dao, aptomat ở chỗ dễ tiếp cận? → Ngắt điện nhanh khi chập, cháy, điện giật.",
          "en": "Why put switches and circuit breakers in easy-to-reach places? → To cut the power quickly in a short circuit, fire or shock."
         },
         {
          "vi": "Vì sao chọn thiết bị có chất lượng, công suất phù hợp? → Tránh rò điện, chập điện, quá tải mạng điện.",
          "en": "Why choose good devices with suitable power? → To avoid leakage, short circuits and overloading the home circuit."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Đâu **không phải** quy tắc an toàn khi sử dụng dòng điện xoay chiều?",
       "en": "Which is **not** a safety rule for using alternating current?"
      },
      "chon": [
       {
        "vi": "Tuân thủ các biển báo an toàn điện.",
        "en": "Obey electrical safety signs."
       },
       {
        "vi": "Tránh lại gần khu vực có điện thế nguy hiểm.",
        "en": "Keep away from areas with dangerous voltage."
       },
       {
        "vi": "Dùng tay ướt rút phích cắm cho nhanh.",
        "en": "Pull out the plug quickly with wet hands."
       },
       {
        "vi": "Ngắt nguồn điện khi có thiên tai, sấm sét.",
        "en": "Switch off the power during disasters and thunderstorms."
       }
      ],
      "dung": 2,
      "giai": {
       "vi": "Tay ướt làm điện trở cơ thể giảm, rất dễ bị điện giật.",
       "en": "Wet hands lower the body's resistance, so electric shock is much more likely."
      }
     }
    }
   ],
   "giang": [
    [
     "Electricity is useful, but it can kill. Follow the safety rules.",
     "Điện rất có ích nhưng có thể gây chết người. Hãy tuân thủ quy tắc an toàn."
    ],
    [
     "Never touch bare wires. Switch off the power in a thunderstorm.",
     "Không bao giờ chạm vào dây hở. Ngắt điện khi có giông sét."
    ],
    [
     "Put the circuit breaker where everyone can reach it quickly.",
     "Lắp aptomat ở nơi mọi người có thể với tới nhanh."
    ]
   ],
   "hoiGV": [
    [
     "What should you do first if someone gets an electric shock?",
     "Khi có người bị điện giật, việc đầu tiên cần làm là gì?",
     "Switch off the power, or move the wire away with a dry wooden stick – do not touch the person directly (ngắt nguồn điện trước)."
    ],
    [
     "Why is following safety rules important?",
     "Vì sao tuân thủ quy tắc an toàn lại quan trọng?",
     "It prevents accidents and protects people, devices and property (hạn chế tai nạn, bảo vệ người và tài sản)."
    ]
   ],
   "lenh": [
    [
     "Odd groups, present your safety rules.",
     "Các nhóm lẻ trình bày quy tắc an toàn."
    ]
   ],
   "tu": [
    [
     "safety sign",
     "/ˈseɪfti saɪn/",
     "biển báo an toàn"
    ],
    [
     "circuit breaker",
     "/ˈsɜːkɪt ˈbreɪkə(r)/",
     "aptomat, cầu dao tự động"
    ],
    [
     "short circuit",
     "/ʃɔːt ˈsɜːkɪt/",
     "chập điện"
    ],
    [
     "leakage",
     "/ˈliːkɪdʒ/",
     "rò điện"
    ]
   ],
   "meo": "Theo PowerPoint KGV, mục IV.2 và Hoạt động 2 SGK tr.77 (5 câu: biển báo; sạc pin; vị trí thiết bị đóng ngắt; thiết bị chất lượng; tầm quan trọng); PPTVL 12, PHT số 4. Câu trắc nghiệm dựa theo câu 3 của KGV (đổi phương án sai thành tình huống rõ ràng hơn). Không dùng hình biển báo ngoài trang – giáo viên vẽ nhanh lên bảng hoặc chỉ biển báo thật ở trường."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.4. Nêu ứng dụng và quy tắc an toàn khi sử dụng dòng điện xoay chiều",
    "en": "Period 2 · Activity 2.4. Uses of a.c. and safety rules"
   },
   "tieu": {
    "vi": "AI giúp máy phát giữ tần số 50 Hz như thế nào?",
    "en": "How does AI help a generator keep 50 Hz?"
   },
   "khoi": [
    {
     "hinh": "vl12-bai17/dieu-khien-tan-so.svg",
     "w": 960,
     "h": 360,
     "alt": "Sơ đồ khối: đầu vào (cảm biến tốc độ rôto, từ thông, tần số lưới) → mô hình AI (so sánh với 50 Hz, dự báo phụ tải) → đầu ra (chỉnh van tua-bin) → máy phát (tốc độ rôto, f, E₀) → vòng phản hồi đo lại",
     "chu": {
      "vi": "Cấu trúc tổng thể của một hệ thống AI đơn giản điều chỉnh tốc độ rôto (NLd).",
      "en": "The overall structure of a simple AI system that adjusts the rotor speed (NLd)."
     }
    },
    {
     "ds": [
      {
       "vi": "**Dữ liệu (NLc):** cảm biến đo tốc độ quay, từ thông, tần số, công suất từng giây. AI học từ dữ liệu cũ (giờ cao điểm, thời tiết) để **dự báo** nhu cầu và sản lượng điện.",
       "en": "**Data (NLc):** sensors measure speed, flux, frequency and power every second. AI learns from past data (peak hours, weather) to **predict** demand and power output."
      },
      {
       "vi": "**Vật lí phía sau:** f tỉ lệ với tốc độ quay của rôto. Phụ tải tăng → rôto bị hãm, chậm lại → f giảm → hệ thống mở thêm van tua-bin để quay nhanh trở lại.",
       "en": "**The physics behind it:** f is proportional to the rotor speed. More load → the rotor is slowed down → f falls → the system opens the turbine valve more so the rotor speeds up again."
      }
     ]
    }
   ],
   "giang": [
    [
     "The frequency depends on how fast the rotor turns.",
     "Tần số phụ thuộc vào tốc độ quay của rôto."
    ],
    [
     "When many people switch on air conditioners, the rotor slows down and the frequency falls.",
     "Khi nhiều người bật điều hoà, rôto chậm lại và tần số giảm."
    ],
    [
     "An AI system reads the sensors, compares with fifty hertz and adjusts the turbine. Then it measures again.",
     "Hệ thống AI đọc cảm biến, so sánh với 50 Hz, điều chỉnh tua-bin, rồi đo lại."
    ]
   ],
   "hoiGV": [
    [
     "What are the input and the output of this AI system?",
     "Đầu vào và đầu ra của hệ thống AI này là gì?",
     "Input: sensor data (speed, flux, frequency); output: a command to the turbine valve (đầu vào: dữ liệu cảm biến; đầu ra: lệnh điều chỉnh van)."
    ],
    [
     "A chatbot says: “To raise the frequency, use a stronger magnet.” Is it right?",
     "Một chatbot nói: “Muốn tăng tần số, dùng nam châm mạnh hơn.” Đúng không?",
     "No. A stronger B raises E₀, not f; f depends on the rotor speed (sai: B lớn chỉ tăng E₀)."
    ]
   ],
   "lenh": [
    [
     "Draw this system in your notebook with four boxes.",
     "Vẽ hệ thống này vào vở với bốn khối."
    ]
   ],
   "tu": [
    [
     "feedback",
     "/ˈfiːdbæk/",
     "phản hồi"
    ],
    [
     "load",
     "/ləʊd/",
     "phụ tải"
    ],
    [
     "predict",
     "/prɪˈdɪkt/",
     "dự báo"
    ],
    [
     "valve",
     "/vælv/",
     "van"
    ]
   ],
   "meo": "Đáp ứng mục tiêu tích hợp AI và khung 3439 NLc, NLd (Phụ lục I/III). Nói đúng mức: điều chỉnh tần số là bài toán điều khiển tự động có từ lâu; AI (học máy) được dùng thêm để dự báo phụ tải, sản lượng và hỗ trợ điều độ. Câu hỏi chatbot giúp học sinh tập kiểm chứng câu trả lời AI bằng công thức E₀ = NBSω và f = ω/2π."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập",
    "en": "Period 3 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: trắc nghiệm nhiều lựa chọn",
    "en": "Exercises: multiple choice"
   },
   "khoi": [
    {
     "hoi": {
      "cau": {
       "vi": "1. Máy phát điện xoay chiều hoạt động dựa trên hiện tượng nào?",
       "en": "1. An AC generator works by which phenomenon?"
      },
      "chon": [
       {
        "vi": "Hiện tượng từ thông.",
        "en": "Magnetic flux."
       },
       {
        "vi": "Hiện tượng quang điện ngoài.",
        "en": "The photoelectric effect."
       },
       {
        "vi": "Hiện tượng tự cảm của dây dẫn thẳng.",
        "en": "Self-induction of a straight wire."
       },
       {
        "vi": "Hiện tượng cảm ứng điện từ.",
        "en": "Electromagnetic induction."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "Máy phát điện xoay chiều dựa trên hiện tượng cảm ứng điện từ.",
       "en": "AC generators work by electromagnetic induction."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "2. Cường độ hiệu dụng của dòng điện xoay chiều",
       "en": "2. The r.m.s. value of an alternating current"
      },
      "chon": [
       {
        "vi": "được xác định dựa trên tác dụng nhiệt của dòng điện.",
        "en": "is defined by the heating effect of the current."
       },
       {
        "vi": "chỉ đo được bằng ampe kế một chiều.",
        "en": "can only be measured with a DC ammeter."
       },
       {
        "vi": "bằng giá trị trung bình của cường độ dòng điện.",
        "en": "equals the average value of the current."
       },
       {
        "vi": "bằng giá trị cực đại chia cho 2.",
        "en": "equals the peak value divided by 2."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Giá trị hiệu dụng định nghĩa theo tác dụng nhiệt; I = I₀/√2 (không phải chia 2).",
       "en": "The r.m.s. value is defined by the heating effect; I = I₀/√2 (not divided by 2)."
      }
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "3. Cho i = 2√2cos(100πt + π/6) (A). Phát biểu nào **sai**?",
       "en": "3. Given i = 2√2 cos(100πt + π/6) (A). Which statement is **false**?"
      },
      "chon": [
       {
        "vi": "Cường độ hiệu dụng bằng 2 A.",
        "en": "The r.m.s. current is 2 A."
       },
       {
        "vi": "Pha ban đầu là π/6.",
        "en": "The initial phase is π/6."
       },
       {
        "vi": "Chu kì là 0,02 s.",
        "en": "The period is 0.02 s."
       },
       {
        "vi": "Tần số là 100π Hz.",
        "en": "The frequency is 100π Hz."
       }
      ],
      "dung": 3,
      "giai": {
       "vi": "100π rad/s là tần số góc ω; tần số f = 50 Hz. Các ý còn lại: I = 2√2/√2 = 2 A; T = 2π/100π = 0,02 s.",
       "en": "100π rad/s is the angular frequency ω; f = 50 Hz. The others: I = 2√2/√2 = 2 A; T = 2π/100π = 0.02 s."
      }
     }
    }
   ],
   "giang": [
    [
     "Read each question and choose the best answer.",
     "Đọc từng câu và chọn đáp án đúng nhất."
    ],
    [
     "Question three asks for the false statement.",
     "Câu 3 hỏi phát biểu sai."
    ]
   ],
   "hoiGV": [
    [
     "What is the difference between ω and f?",
     "ω và f khác nhau thế nào?",
     "ω = 2πf; ω in rad/s, f in Hz."
    ]
   ],
   "lenh": [
    [
     "Show your answer with your fingers: one for A, two for B…",
     "Giơ ngón tay chọn đáp án: một ngón là A, hai ngón là B…"
    ]
   ],
   "tu": [
    [
     "phenomenon",
     "/fəˈnɒmɪnən/",
     "hiện tượng"
    ],
    [
     "average",
     "/ˈævərɪdʒ/",
     "trung bình"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, dạy học hợp tác theo nhóm · Kĩ thuật: khăn trải bàn, chia nhóm, giao nhiệm vụ bằng phiếu học tập. — Câu 1, 2 theo PowerPoint KGV (câu 1 đổi phương án C “hiện tượng suất điện động cảm ứng” cho rõ nghĩa; câu 2 bỏ phương án bị mất chữ). Câu 3 theo PowerPoint PPTVL 12 (câu 2; hệ số 2√2 dựng lại – xem chú thích đầu tệp)."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập",
    "en": "Period 3 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "Luyện tập: bài tập tính toán",
    "en": "Exercises: calculations"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**Bài 1.** Khung dây 500 vòng, mỗi vòng 220 cm², quay đều 50 vòng/s quanh trục ⊥ B⃗, B = √2/(5π) T. Tính E₀. → ω = 2π·50 = 100π rad/s; E₀ = NBSω = 500·(√2/5π)·0,022·100π = **220√2 V ≈ 311 V**.",
       "en": "**Problem 1.** A coil of 500 turns, 220 cm² each, rotates at 50 rev/s about an axis ⊥ B⃗, B = √2/(5π) T. Find E₀. → ω = 2π × 50 = 100π rad/s; E₀ = NBSω = 500 × (√2/5π) × 0.022 × 100π = **220√2 V ≈ 311 V**."
      },
      {
       "vi": "**Bài 2.** i = 4cos(100πt + π/2) (A). Tìm i khi t = 0,04 s. → 100π·0,04 = 4π; i = 4cos(4π + π/2) = 4cos(π/2) = **0**.",
       "en": "**Problem 2.** i = 4 cos(100πt + π/2) (A). Find i at t = 0.04 s. → 100π × 0.04 = 4π; i = 4 cos(4π + π/2) = 4 cos(π/2) = **0**."
      },
      {
       "vi": "**Bài 3.** u = 200cos(100πt − π/4) (V). Tìm u khi t = 5 ms. → 100π·0,005 = π/2; u = 200cos(π/2 − π/4) = 200cos(π/4) = **100√2 V ≈ 141 V**.",
       "en": "**Problem 3.** u = 200 cos(100πt − π/4) (V). Find u at t = 5 ms. → 100π × 0.005 = π/2; u = 200 cos(π/2 − π/4) = 200 cos(π/4) = **100√2 V ≈ 141 V**."
      },
      {
       "vi": "**Bài 4.** Từ thông qua một vòng dây Φ = (2·10⁻²/π)cos(100πt + π/4) (Wb). Viết biểu thức e. → e = −Φ′ = (2·10⁻²/π)·100π·sin(100πt + π/4) = 2sin(100πt + π/4) → **e = 2cos(100πt − π/4) (V)**.",
       "en": "**Problem 4.** The flux through one turn is Φ = (2×10⁻²/π) cos(100πt + π/4) (Wb). Write e. → e = −Φ′ = (2×10⁻²/π) × 100π × sin(100πt + π/4) = 2 sin(100πt + π/4) → **e = 2 cos(100πt − π/4) (V)**."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's solve four problems step by step.",
     "Cùng giải bốn bài từng bước."
    ],
    [
     "Change revolutions per second into radians per second: omega equals two pi times n.",
     "Đổi vòng/giây sang rad/s: ω = 2π·n."
    ],
    [
     "Put the time into the phase first, then take the cosine.",
     "Thay thời gian vào pha trước, rồi mới tính cos."
    ]
   ],
   "hoiGV": [
    [
     "In problem 4, is e ahead of or behind the flux?",
     "Ở bài 4, e sớm pha hay trễ pha so với từ thông?",
     "Behind by π/2 (trễ pha π/2): π/4 − π/2 = −π/4."
    ],
    [
     "Why is the answer in problem 2 zero?",
     "Vì sao bài 2 có đáp số bằng 0?",
     "cos(4π + π/2) = cos(π/2) = 0 (cos tuần hoàn chu kì 2π)."
    ]
   ],
   "lenh": [
    [
     "Two students come to the board. The others solve in your notebooks.",
     "Hai bạn lên bảng, cả lớp làm vào vở."
    ],
    [
     "Set your calculator to radians.",
     "Chuyển máy tính sang chế độ radian."
    ]
   ],
   "tu": [
    [
     "revolution",
     "/ˌrevəˈluːʃn/",
     "vòng (quay)"
    ],
    [
     "radian",
     "/ˈreɪdiən/",
     "radian"
    ],
    [
     "calculator",
     "/ˈkælkjuleɪtə(r)/",
     "máy tính cầm tay"
    ]
   ],
   "meo": "Bốn bài theo PowerPoint PPTVL 12 (câu hỏi 1, 3, 4, 5). Đã tính lại từng số: 500·√2/(5π)·0,022·100π = 220√2 ≈ 311,1 V; 200·cos(π/4) = 141,4 V. Câu 1 bị mất giá trị B, câu 4 có phương án không khớp – xem chú thích đầu tệp. Nhắc học sinh để máy tính ở chế độ R (radian)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 3 · HĐ3. Luyện tập",
    "en": "Period 3 · Activity 3. Practice"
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
         "vi": "u = 220√2cos(100πt) (V). Vôn kế xoay chiều chỉ bao nhiêu?",
         "en": "u = 220√2 cos(100πt) (V). What does an AC voltmeter read?"
        },
        "chon": [
         "220 V",
         "220√2 V",
         "311√2 V",
         "110 V"
        ],
        "dung": 0,
        "dap": {
         "vi": "U = U₀/√2 = 220 V.",
         "en": "U = U₀/√2 = 220 V."
        }
       },
       {
        "cau": {
         "vi": "Muốn tăng tần số dòng điện do máy phát tạo ra, ta làm gì?",
         "en": "How can we increase the frequency of the current from a generator?"
        },
        "chon": [
         "Tăng tốc độ quay / rotate faster",
         "Dùng nam châm mạnh hơn / use a stronger magnet",
         "Tăng số vòng dây / add more turns",
         "Tăng diện tích khung / use a bigger coil"
        ],
        "dung": 0,
        "dap": {
         "vi": "f = ω/2π chỉ phụ thuộc tốc độ quay.",
         "en": "f = ω/2π depends only on the speed of rotation."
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
         "vi": "Bộ phận nào của máy phát (cách thứ nhất) giúp dẫn điện ra ngoài mà dây không bị xoắn?",
         "en": "Which parts of a first-type generator lead the current out without twisting the wires?"
        },
        "chon": [
         "Vành khuyên và chổi quét / slip rings and brushes",
         "Lõi thép / the iron core",
         "Tua-bin / the turbine",
         "Nam châm / the magnet"
        ],
        "dung": 0,
        "dap": {
         "vi": "Vành khuyên quay cùng khung, chổi quét đứng yên tì lên vành khuyên.",
         "en": "The slip rings turn with the coil; the fixed brushes press on them."
        }
       },
       {
        "cau": {
         "vi": "Dòng điện xoay chiều 50 Hz đổi chiều bao nhiêu lần trong 1 giây?",
         "en": "How many times does a 50 Hz current change direction in one second?"
        },
        "chon": [
         "50",
         "100",
         "25",
         "200"
        ],
        "dung": 1,
        "dap": {
         "vi": "Mỗi chu kì đổi chiều 2 lần → 2·50 = 100 lần.",
         "en": "It changes direction twice per cycle → 2 × 50 = 100 times."
        }
       },
       {
        "cau": {
         "vi": "(Mở rộng) Máy phát có p cặp cực, rôto quay n vòng/s thì f = pn. Máy 1: p cặp cực, 27 vòng/s; máy 2: 4 cặp cực, n vòng/s (10 ≤ n ≤ 20); hai máy cùng tần số. Tìm f.",
         "en": "(Extension) A generator with p pairs of poles turning at n rev/s gives f = pn. Machine 1: p pairs, 27 rev/s; machine 2: 4 pairs, n rev/s (10 ≤ n ≤ 20); same frequency. Find f."
        },
        "chon": [
         "64 Hz",
         "74 Hz",
         "44 Hz",
         "54 Hz"
        ],
        "dung": 3,
        "dap": {
         "vi": "27p = 4n → n = 6,75p; 10 ≤ n ≤ 20 → p = 2, n = 13,5 vòng/s → f = 54 Hz.",
         "en": "27p = 4n → n = 6.75p; 10 ≤ n ≤ 20 → p = 2, n = 13.5 rev/s → f = 54 Hz."
        }
       },
       {
        "cau": {
         "vi": "Vì sao khi có giông sét nên ngắt nguồn điện?",
         "en": "Why should we switch off the power in a thunderstorm?"
        },
        "dap": {
         "vi": "Sét có thể gây quá áp trên đường dây, làm hỏng thiết bị, gây cháy nổ, điện giật.",
         "en": "Lightning can cause very high voltage on the lines, damage devices and cause fires or shocks."
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: “Máy phát điện biến cơ năng thành điện năng.”",
         "en": "Fill in and read aloud: “A generator changes … energy into … energy.”"
        },
        "dap": {
         "vi": "“A generator changes mechanical energy into electrical energy.”",
         "en": "“A generator changes mechanical energy into electrical energy.”"
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "It's time for the mystery boxes! Each team chooses a box.",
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
    ],
    [
     "Can you explain your answer?",
     "Em giải thích được không?",
     ""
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
     "pair of poles",
     "/peər əv pəʊlz/",
     "cặp cực"
    ],
    [
     "thunderstorm",
     "/ˈθʌndəstɔːm/",
     "giông sét"
    ]
   ],
   "meo": "Hộp 6 theo PowerPoint KGV (câu 4, đã tính lại f = 54 Hz); công thức f = pn là phần mở rộng (không thuộc yêu cầu cần đạt), có thể bỏ qua hộp này. Các hộp khác ôn trọng tâm của bài."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Vận dụng: thiết kế mô hình máy phát điện sóng biển",
    "en": "Application: design a model wave-power generator"
   },
   "khoi": [
    {
     "p": {
      "vi": "**Nhiệm vụ nhóm (làm ở nhà):** Mô tả nguyên tắc tạo ra điện rồi thiết kế, chế tạo một mô hình **máy phát điện sóng biển** đơn giản – sóng làm nam châm (hoặc cuộn dây) chuyển động qua lại, từ thông biến thiên, đèn LED sáng.",
      "en": "**Group task (at home):** Describe how electricity is produced, then design and build a simple **wave-power generator** model – the waves move a magnet (or a coil) back and forth, the flux changes and an LED lights up."
     }
    },
    {
     "ds": [
      {
       "vi": "Vật liệu gợi ý: ống nhựa, cuộn dây đồng (vài trăm vòng), nam châm mạnh, phao xốp, đèn LED.",
       "en": "Suggested materials: a plastic tube, a copper coil (a few hundred turns), a strong magnet, a foam float, an LED."
      },
      {
       "vi": "Sản phẩm: mô hình + bản vẽ nguyên lí + giải thích vì sao dòng điện tạo ra là dòng **đổi chiều**.",
       "en": "Product: the model + a labelled diagram + an explanation of why the current **changes direction**."
      },
      {
       "vi": "Mở rộng: tìm hiểu ý nghĩa các thông số trên thiết bị điện; cách tạo dòng điện trong nhà máy thuỷ điện.",
       "en": "Extension: find out what the numbers on electrical devices mean, and how a hydroelectric power station produces current."
      }
     ]
    }
   ],
   "giang": [
    [
     "Viet Nam has a long coast. Can we make electricity from sea waves?",
     "Việt Nam có bờ biển dài. Ta có thể tạo điện từ sóng biển không?"
    ],
    [
     "Design a small model at home. The waves move a magnet inside a coil.",
     "Thiết kế một mô hình nhỏ ở nhà. Sóng làm nam châm chuyển động trong cuộn dây."
    ]
   ],
   "hoiGV": [
    [
     "Why does the LED blink instead of staying on?",
     "Vì sao đèn LED nhấp nháy mà không sáng liên tục?",
     "The current changes direction; an LED lets current through only one way (dòng đổi chiều, LED chỉ cho dòng đi một chiều)."
    ]
   ],
   "lenh": [
    [
     "Present your model next week.",
     "Tuần sau trình bày mô hình."
    ]
   ],
   "tu": [
    [
     "wave power",
     "/weɪv ˈpaʊə(r)/",
     "năng lượng sóng biển"
    ],
    [
     "hydroelectric",
     "/ˌhaɪdrəʊɪˈlektrɪk/",
     "thuỷ điện"
    ],
    [
     "float",
     "/fləʊt/",
     "phao"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): giải quyết vấn đề thực tiễn · Kĩ thuật: giao nhiệm vụ, đánh giá theo tiêu chí/bảng kiểm. — Theo PowerPoint KGV, phần Vận dụng (mô hình máy phát điện sóng biển) và PPTVL 12, phần Mở rộng (thông số thiết bị, thuỷ điện, an toàn điện gia đình). Liên hệ địa phương: An Thới (Phú Quốc) gần biển."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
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
        "alternating current",
        "dòng điện xoay chiều"
       ],
       [
        "generator",
        "máy phát điện"
       ],
       [
        "peak value",
        "giá trị cực đại"
       ],
       [
        "r.m.s. value",
        "giá trị hiệu dụng"
       ],
       [
        "period",
        "chu kì"
       ],
       [
        "frequency",
        "tần số"
       ],
       [
        "stator",
        "stato (phần đứng yên)"
       ],
       [
        "rotor",
        "rôto (phần quay)"
       ],
       [
        "slip ring",
        "vành khuyên"
       ],
       [
        "armature",
        "phần ứng"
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
     "What is the difference between a stator and a rotor?",
     "Stato và rôto khác nhau thế nào?",
     "The stator is fixed; the rotor turns (stato đứng yên, rôto quay)."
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
   "meo": "Trò chơi củng cố theo kết cấu bài. Bấm “↺ Xáo lại” để đổi vị trí thẻ."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Em đã học",
    "en": "What we have learnt"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Nguyên tắc tạo ra dòng điện xoay chiều: dựa trên hiện tượng cảm ứng điện từ – làm từ thông qua khung dây biến thiên điều hoà. e = E₀cos(ωt + φ₀), E₀ = NBSω.",
       "en": "Producing AC: use electromagnetic induction – make the flux through a coil change harmonically. e = E₀ cos(ωt + φ₀), E₀ = NBSω."
      },
      {
       "vi": "u = U₀cos(ωt + φᵤ), i = I₀cos(ωt + φᵢ); T = 2π/ω, f = ω/2π.",
       "en": "u = U₀ cos(ωt + φᵤ), i = I₀ cos(ωt + φᵢ); T = 2π/ω, f = ω/2π."
      },
      {
       "vi": "Giá trị hiệu dụng (theo tác dụng nhiệt): I = I₀/√2, U = U₀/√2.",
       "en": "R.m.s. values (by the heating effect): I = I₀/√2, U = U₀/√2."
      },
      {
       "vi": "Máy phát điện xoay chiều: phần cảm (tạo từ trường), phần ứng (xuất hiện suất điện động); stato đứng yên, rôto quay; biến cơ năng thành điện năng.",
       "en": "AC generator: field system (makes the field), armature (where the emf appears); the stator is fixed, the rotor turns; it changes mechanical energy into electrical energy."
      },
      {
       "vi": "Tuân thủ quy tắc an toàn điện để tránh điện giật, chập, cháy nổ.",
       "en": "Follow electrical safety rules to avoid shocks, short circuits, fires and explosions."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up the four main ideas of today's lesson.",
     "Cùng tổng kết bốn ý chính của bài."
    ]
   ],
   "hoiGV": [
    [
     "What does the number 220 V on a fan mean?",
     "Con số 220 V trên quạt điện có ý nghĩa gì?",
     "The r.m.s. voltage the fan needs (điện áp hiệu dụng định mức)."
    ]
   ],
   "tu": [
    [
     "sum up",
     "/sʌm ʌp/",
     "tổng kết"
    ]
   ],
   "meo": "Theo PowerPoint PPTVL 12, slide “Tổng kết” (4 ý)."
  },
  {
   "phut": 1,
   "hd": {
    "vi": "Tiết 3 · HĐ4. Vận dụng",
    "en": "Period 3 · Activity 4. Application"
   },
   "tieu": {
    "vi": "Nhiệm vụ về nhà",
    "en": "Homework"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Ôn tập kiến thức; hoàn thành bài tập trong sách bài tập và đề luyện tập Bài 17 trên trang.",
       "en": "Review the lesson; finish the workbook exercises and the Lesson 17 practice test on the website."
      },
      {
       "vi": "**Nội dung số (3.1.NC1a):** làm 3–5 slide (hoặc sơ đồ động) mô tả cấu tạo và nguyên tắc hoạt động của máy phát điện xoay chiều; ghi rõ nguồn hình ảnh.",
       "en": "**Digital content (3.1.NC1a):** make 3–5 slides (or an animated diagram) showing the parts of an AC generator and how it works; give the sources of your pictures."
      },
      {
       "vi": "**Bảng dữ liệu (1.3.NC1b):** hoàn thiện bảng tính U, U₀, I, I₀ cho 5 thiết bị trong nhà em.",
       "en": "**Data table (1.3.NC1b):** complete the spreadsheet of U, U₀, I, I₀ for 5 devices in your home."
      },
      {
       "vi": "Nhóm: chuẩn bị mô hình máy phát điện sóng biển. Xem trước Bài 18. Ứng dụng hiện tượng cảm ứng điện từ.",
       "en": "Groups: prepare the wave-power generator model. Read Lesson 18. Applications of electromagnetic induction."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "For homework, make your slides and finish the data table.",
     "Bài về nhà: làm slide và hoàn thiện bảng dữ liệu."
    ],
    [
     "Next time: applications of electromagnetic induction.",
     "Buổi sau: ứng dụng hiện tượng cảm ứng điện từ."
    ]
   ],
   "hoiGV": [
    [
     "Where can you find the voltage and power of a device?",
     "Em tìm điện áp, công suất của thiết bị ở đâu?",
     "On its label or in the user manual (trên nhãn hoặc sách hướng dẫn)."
    ]
   ],
   "lenh": [
    [
     "Submit your slides before the next lesson.",
     "Nộp slide trước buổi học sau."
    ]
   ],
   "tu": [
    [
     "submit",
     "/səbˈmɪt/",
     "nộp"
    ],
    [
     "source",
     "/sɔːs/",
     "nguồn"
    ]
   ],
   "meo": "Theo PowerPoint KGV, slide “Hướng dẫn về nhà” (ôn bài, SBT, xem trước Bài 18). Sản phẩm số đáp ứng 3.1.NC1a và 1.3.NC1b (Phụ lục I/III)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 18. Ứng dụng hiện tượng cảm ứng điện từ.",
      "en": "See you in Lesson 18. Applications of electromagnetic induction."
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
