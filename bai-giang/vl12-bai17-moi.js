/* Bài giảng song ngữ – Bài 17. Máy phát điện xoay chiều – THEO KHUNG 6 BƯỚC GÓC LÝ TIN (20/12/2026)
   Như bài mẫu vl12-bai09-moi: hiện tượng thật → mô phỏng của trang → xử lí số liệu có sai số → kiến thức song ngữ → AI phản biện → luyện tập.
   Lấy từ bài cũ vl12-bai17.js: bảng từ vựng, khbd.clil (tài liệu tập huấn của Bộ), bảng năng lực số – AI (Phụ lục III).
   SỐ LIỆU ĐÃ TÍNH LẠI: ω = 2πn; E₀ = NBSω; E = E₀/√2. N = 200, B = 0,2 T, S = 200 cm² = 0,02 m², n = 1 vòng/s: ω ≈ 6,28 rad/s, E₀ ≈ 5,03 V, E ≈ 3,55 V; n = 2 → E₀ ≈ 10,1 V; N = 400 → E₀ ≈ 10,1 V. Lưới điện: U = 220 V, U₀ ≈ 311 V, f = 50 Hz, T = 0,02 s. AI sai: S = 200 cm² nhập là 200 m², E₀ ≈ 50 265 V.
   Bài cũ vl12-bai17 vẫn giữ nguyên để thầy so sánh. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl12-bai17-moi",
 "tomTat": "../#/bai/bai-17-may-phat-dien-xoay-chieu",
 "tieuDe": {
  "vi": "Bài 17. Máy phát điện xoay chiều (khung Góc Lý Tin)",
  "en": "Lesson 17. Alternating current generators (Góc Lý Tin format)"
 },
 "khbd": {
  "thoiLuong": "3 tiết (135 phút) · tuần 22–23 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Đèn xe đạp dùng đinamô (nếu có) hoặc động cơ nhỏ quay tay nối đèn LED.",
     "en": "A bicycle dynamo light (if available) or a small hand-turned motor with an LED."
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
     "vi": "Khởi động: hiện tượng thật và dự đoán",
     "en": "Engage: a real phenomenon and a prediction"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "mucTieu": {
     "vi": "Gợi tò mò về điện xoay chiều; dự đoán.",
     "en": "Spark curiosity about alternating current; predict."
    },
    "noiDung": {
     "vi": "Video máy phát nối dao động kí; câu dự đoán.",
     "en": "Generator and oscilloscope video; prediction question."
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
     "vi": "Đọc E₀, E khi đổi N, B, S, n.",
     "en": "Read E₀ and E while changing N, B, S, n."
    },
    "noiDung": {
     "vi": "Mô phỏng vl12-may-phat-dien; bảng số liệu.",
     "en": "Simulation vl12-may-phat-dien; data table."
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
     "vi": "Vẽ E₀ theo n, kiểm tra E₀/(NBSω) và E₀/E.",
     "en": "Plot E₀ against n; check E₀/(NBSω) and E₀/E."
    },
    "noiDung": {
     "vi": "Bảng tính, hàm PI, SQRT.",
     "en": "Spreadsheet, PI and SQRT functions."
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
     "vi": "Kiến thức: máy phát điện xoay chiều",
     "en": "Explain: AC generators"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 2,
    "mucTieu": {
     "vi": "Phát biểu nguyên tắc máy phát, các công thức song ngữ; giải ví dụ.",
     "en": "State how a generator works and its formulas in both languages; solve an example."
    },
    "noiDung": {
     "vi": "Φ = NBScos(ωt); e = E₀sin(ωt); E₀ = NBSω; E = E₀/√2.",
     "en": "Φ = NBScos(ωt); e = E₀sin(ωt); E₀ = NBSω; E = E₀/√2."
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
     "vi": "Phản biện lời giải AI quên đổi đơn vị diện tích.",
     "en": "Question an AI solution that forgets to convert the area unit."
    },
    "noiDung": {
     "vi": "Lời giải AI, mô phỏng.",
     "en": "The AI solution and the simulation."
    },
    "sanPham": {
     "vi": "Lỗi được chỉ ra, E₀ ≈ 5 V.",
     "en": "The mistake named and E₀ ≈ 5 V."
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
    "tiet": 3,
    "mucTieu": {
     "vi": "Luyện tập, vận dụng vào lưới điện, thuỷ điện, điện gió; củng cố từ vựng.",
     "en": "Practise and apply to the grid, hydro and wind power; review vocabulary."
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
      "vi": "Vật lí 12 · Bài giảng theo khung Góc Lý Tin",
      "en": "Physics 12 · A lesson in the Góc Lý Tin format"
     }
    },
    {
     "p": {
      "vi": "Máy phát nối với dao động kí cho đường hình sin → đo suất điện động cực đại khi đổi N, B, S, tốc độ quay trên mô phỏng → tự rút ra E₀ = NBSω → kiểm chứng, phản biện cùng AI",
      "en": "A generator on an oscilloscope traces a sine wave → measure the peak e.m.f. while changing N, B, S and rotation rate on the simulation → find E₀ = NBSω yourself → check and question it with AI"
     }
    },
    {
     "p": {
      "vi": "Thời lượng: 3 tiết (135 phút)",
      "en": "Time: 3 periods"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. The power socket at home gives 220 volts. Is that voltage steady or does it change?",
     "Chào cả lớp. Ổ điện ở nhà cho 220 V. Điện áp đó đứng yên hay thay đổi liên tục?"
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
     "alternating current (AC)",
     "/ˈɔːltəneɪtɪŋ ˈkʌrənt/",
     "dòng điện xoay chiều"
    ]
   ],
   "meo": "Bài soạn theo khung 6 bước của Góc Lý Tin (20/12/2026), không theo thứ tự slide của PowerPoint tham khảo: 1 Khởi động bằng hiện tượng thật → 2 Khám phá bằng thí nghiệm, mô phỏng của trang → 3 Xử lí số liệu bằng công cụ số → 4 Kiến thức song ngữ → 5 AI và phản biện → 6 Luyện tập, vận dụng trên trang. Mô phỏng dùng: vl12-may-phat-dien (khung N 50–500 vòng, B 0,05–0,5 T, S 50–400 cm², n 0,5–5 vòng/s; e = E₀sin(ωt), E₀ = NBSω, E = E₀/√2; hình quay chậm 5 lần). Bài cũ (vl12-bai17) vẫn giữ để so sánh."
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
       "vi": "**Nhận biết** cấu tạo, nguyên tắc hoạt động của máy phát điện xoay chiều và các giá trị cực đại, hiệu dụng.",
       "en": "**Recognise** how an AC generator is built and works, and peak and r.m.s. values."
      },
      {
       "vi": "**Đo suất điện động cực đại trên mô phỏng** khi đổi N, B, S, n, xử lí bằng bảng tính.",
       "en": "**Measure the peak e.m.f. on the simulation** while changing N, B, S, n and analyse it in a spreadsheet."
      },
      {
       "vi": "**Phát biểu bằng tiếng Việt và tiếng Anh** công thức e = E₀sin(ωt), E₀ = NBSω, E = E₀/√2.",
       "en": "**State e = E₀sin(ωt), E₀ = NBSω and E = E₀/√2 in Vietnamese and in English**."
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
         "vi": "Xem máy phát và dao động kí; dự đoán",
         "en": "Watch a generator and oscilloscope; predict"
        }
       ],
       [
        {
         "vi": "2. Khám phá",
         "en": "2. Explore"
        },
        {
         "vi": "Đo E₀ trên mô phỏng",
         "en": "Measure E₀ on the simulation"
        }
       ],
       [
        {
         "vi": "3. Xử lí số liệu",
         "en": "3. Analyse"
        },
        {
         "vi": "Bảng tính: E₀ theo n",
         "en": "Spreadsheet: E₀ against n"
        }
       ],
       [
        {
         "vi": "4. Kiến thức",
         "en": "4. Explain"
        },
        {
         "vi": "Máy phát xoay chiều song ngữ",
         "en": "AC generators in two languages"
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
         "vi": "Đề có lời giải trên trang, thuỷ điện, điện gió",
         "en": "Practice test with solutions on the site, hydro and wind power"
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
         "vi": "alternating current (AC)",
         "en": "alternating current (AC)"
        },
        {
         "vi": "/ˈɔːltəneɪtɪŋ ˈkʌrənt/",
         "en": "/ˈɔːltəneɪtɪŋ ˈkʌrənt/"
        },
        {
         "vi": "dòng điện xoay chiều",
         "en": "dòng điện xoay chiều"
        }
       ],
       [
        {
         "vi": "electromotive force (e.m.f.)",
         "en": "electromotive force (e.m.f.)"
        },
        {
         "vi": "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
         "en": "/ɪˌlektrəʊˈməʊtɪv fɔːs/"
        },
        {
         "vi": "suất điện động",
         "en": "suất điện động"
        }
       ],
       [
        {
         "vi": "root-mean-square (r.m.s.)",
         "en": "root-mean-square (r.m.s.)"
        },
        {
         "vi": "/ˌruːt miːn ˈskweə(r)/",
         "en": "/ˌruːt miːn ˈskweə(r)/"
        },
        {
         "vi": "giá trị hiệu dụng",
         "en": "giá trị hiệu dụng"
        }
       ],
       [
        {
         "vi": "angular frequency",
         "en": "angular frequency"
        },
        {
         "vi": "/ˈæŋɡjələ(r) ˈfriːkwənsi/",
         "en": "/ˈæŋɡjələ(r) ˈfriːkwənsi/"
        },
        {
         "vi": "tần số góc",
         "en": "tần số góc"
        }
       ],
       [
        {
         "vi": "period",
         "en": "period"
        },
        {
         "vi": "/ˈpɪəriəd/",
         "en": "/ˈpɪəriəd/"
        },
        {
         "vi": "chu kì",
         "en": "chu kì"
        }
       ],
       [
        {
         "vi": "frequency",
         "en": "frequency"
        },
        {
         "vi": "/ˈfriːkwənsi/",
         "en": "/ˈfriːkwənsi/"
        },
        {
         "vi": "tần số",
         "en": "tần số"
        }
       ],
       [
        {
         "vi": "phase difference",
         "en": "phase difference"
        },
        {
         "vi": "/feɪz ˈdɪfrəns/",
         "en": "/feɪz ˈdɪfrəns/"
        },
        {
         "vi": "độ lệch pha",
         "en": "độ lệch pha"
        }
       ],
       [
        {
         "vi": "rotor",
         "en": "rotor"
        },
        {
         "vi": "/ˈrəʊtə(r)/",
         "en": "/ˈrəʊtə(r)/"
        },
        {
         "vi": "rôto",
         "en": "rôto"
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
     "alternating current (AC)",
     "/ˈɔːltəneɪtɪŋ ˈkʌrənt/",
     "dòng điện xoay chiều"
    ],
    [
     "electromotive force (e.m.f.)",
     "/ɪˌlektrəʊˈməʊtɪv fɔːs/",
     "suất điện động"
    ],
    [
     "root-mean-square (r.m.s.)",
     "/ˌruːt miːn ˈskweə(r)/",
     "giá trị hiệu dụng"
    ],
    [
     "angular frequency",
     "/ˈæŋɡjələ(r) ˈfriːkwənsi/",
     "tần số góc"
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
    "vi": "Thí nghiệm thật: máy phát và dao động kí",
    "en": "Real experiment: a generator and an oscilloscope"
   },
   "khoi": [
    {
     "thiNghiem": {
      "ten": {
       "vi": "Máy phát điện xoay chiều nối với dao động kí",
       "en": "An AC generator connected to an oscilloscope"
      },
      "yt": "x7fsqiwa78o",
      "nguon": "YouTube – kênh Physics with Simon Poliakoff, miễn phí",
      "kiem": "Có trong mục Thí nghiệm thật của Góc Lý Tin, đã kiểm tra khi đưa vào mục (13–19/12/2026)",
      "ds": [
       {
        "vi": "Khung dây quay trong từ trường, hai đầu nối với dao động kí.",
        "en": "A coil turns in a magnetic field, with its ends connected to an oscilloscope."
       },
       {
        "vi": "Quan sát hình dạng đường trên màn và thay đổi khi quay nhanh hơn.",
        "en": "Watch the trace on the screen and how it changes when turned faster."
       }
      ]
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Quay nhanh hơn thì đường hình sin",
       "en": "Turning faster makes the sine wave"
      },
      "chon": [
       {
        "vi": "cao hơn và các đỉnh sát nhau hơn.",
        "en": "taller with peaks closer together."
       },
       {
        "vi": "thấp hơn.",
        "en": "shorter."
       },
       {
        "vi": "không đổi.",
        "en": "unchanged."
       },
       {
        "vi": "thành đường thẳng.",
        "en": "a straight line."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Tốc độ quay tăng làm cả biên độ và tần số của suất điện động tăng.",
       "en": "A faster rotation raises both the amplitude and the frequency of the e.m.f."
      }
     }
    }
   ],
   "giang": [
    [
     "What happens to the wave when it spins faster?",
     "Sóng thay đổi thế nào khi quay nhanh hơn?"
    ]
   ],
   "meo": "Làm thật: quay tay động cơ nhỏ nối LED, quay nhanh thì đèn sáng hơn."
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
      "vi": "Quay khung nhanh gấp đôi thì suất điện động cực đại",
      "en": "If the coil turns twice as fast, the peak e.m.f."
     }
    },
    {
     "ds": [
      {
       "vi": "A. không đổi.",
       "en": "A. stays the same."
      },
      {
       "vi": "B. tăng gấp đôi.",
       "en": "B. doubles."
      },
      {
       "vi": "C. tăng gấp bốn.",
       "en": "C. quadruples."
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
       "vi": "Máy phát điện xoay chiều (mô phỏng của Góc Lý Tin)",
       "en": "AC generator (Góc Lý Tin simulation)"
      },
      "url": "../mo-phong/vl12-may-phat-dien.html",
      "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy cả khi máy yếu (nút Xem 2D)",
      "kiem": "20/12/2026: mở thử trên trang; N = 200, B = 0,2 T, S = 200 cm², n = 1 vòng/s cho E₀ ≈ 5,03 V",
      "ds": [
       {
        "vi": "Đặt N = 200, B = 0,2 T, S = 200 cm². Đổi n = 1; 2; 3 vòng/s, ghi E₀ và E.",
        "en": "Set N = 200, B = 0.2 T, S = 200 cm². Try n = 1, 2, 3 rev/s; record E₀ and E."
       },
       {
        "vi": "Giữ n = 1 vòng/s, đổi N = 400 rồi B = 0,4 T: E₀ thay đổi thế nào?",
        "en": "Keep n = 1 rev/s, then set N = 400 and B = 0.4 T: how does E₀ change?"
       },
       {
        "vi": "Dừng hình khi mặt khung song song và vuông góc với đường sức: e bằng bao nhiêu?",
        "en": "Freeze when the coil's face is parallel and perpendicular to the field lines: what is e?"
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Change only one quantity at a time.",
     "Mỗi lần chỉ đổi một đại lượng."
    ]
   ],
   "lenh": [
    [
     "When is the e.m.f. largest?",
     "Khi nào suất điện động lớn nhất?"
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
        "vi": "N",
        "en": "N"
       },
       {
        "vi": "B (T)",
        "en": "B (T)"
       },
       {
        "vi": "n (vòng/s)",
        "en": "n (rev/s)"
       },
       {
        "vi": "E₀ (V)",
        "en": "E₀ (V)"
       },
       {
        "vi": "E (V)",
        "en": "E (V)"
       }
      ],
      "hang": [
       [
        {
         "vi": "200",
         "en": "200"
        },
        {
         "vi": "0,2",
         "en": "0.2"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "5,03",
         "en": "5.03"
        },
        {
         "vi": "3,55",
         "en": "3.55"
        }
       ],
       [
        {
         "vi": "200",
         "en": "200"
        },
        {
         "vi": "0,2",
         "en": "0.2"
        },
        {
         "vi": "2",
         "en": "2"
        },
        {
         "vi": "10,1",
         "en": "10.1"
        },
        {
         "vi": "7,11",
         "en": "7.11"
        }
       ],
       [
        {
         "vi": "400",
         "en": "400"
        },
        {
         "vi": "0,2",
         "en": "0.2"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "10,1",
         "en": "10.1"
        },
        {
         "vi": "7,11",
         "en": "7.11"
        }
       ],
       [
        {
         "vi": "200",
         "en": "200"
        },
        {
         "vi": "0,4",
         "en": "0.4"
        },
        {
         "vi": "1",
         "en": "1"
        },
        {
         "vi": "10,1",
         "en": "10.1"
        },
        {
         "vi": "7,11",
         "en": "7.11"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Doubling any one of them doubles the peak e.m.f.",
     "Gấp đôi bất kì đại lượng nào thì E₀ gấp đôi."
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
    "vi": "Kiểm tra công thức bằng bảng tính",
    "en": "Check the formula in a spreadsheet"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Cột E₀_tính = N*B*(S/10000)*2*PI()*n (đổi cm² ra m²).",
       "en": "Column E₀_calc = N*B*(S/10000)*2*PI()*n (converting cm² to m²)."
      },
      {
       "vi": "So E₀ đo được với E₀_tính; tính tỉ số E₀/E.",
       "en": "Compare measured E₀ with E₀_calc; work out the ratio E₀/E."
      },
      {
       "vi": "Vẽ E₀ theo n.",
       "en": "Plot E₀ against n."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Kết quả mẫu: E₀ = E₀_tính; E₀/E ≈ 1,414 = √2; E₀ tỉ lệ thuận với n.",
      "en": "Sample result: E₀ = E₀_calc; E₀/E ≈ 1.414 = √2; E₀ is proportional to n."
     }
    }
   ],
   "giang": [
    [
     "The peak value is root two times the r.m.s. value.",
     "Giá trị cực đại bằng căn hai lần giá trị hiệu dụng."
    ]
   ],
   "meo": "Năng lực số: đổi đơn vị trong công thức, hàm PI."
  },
  {
   "phut": 10,
   "hd": {
    "vi": "4. Kiến thức · Explain",
    "en": "4. Explain"
   },
   "tieu": {
    "vi": "Máy phát điện xoay chiều",
    "en": "AC generators"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Khung dây N vòng, diện tích S quay đều với tốc độ góc ω trong từ trường B: từ thông Φ = NBScos(ωt) biến thiên, gây suất điện động cảm ứng e = E₀sin(ωt).",
       "en": "A coil of N turns and area S turning at ω in a field B has flux Φ = NBScos(ωt), which changes and induces e = E₀sin(ωt)."
      },
      {
       "vi": "E₀ = NBSω. Giá trị hiệu dụng E = E₀/√2 (tương tự U = U₀/√2, I = I₀/√2). Ổ điện 220 V là giá trị hiệu dụng.",
       "en": "E₀ = NBSω. The r.m.s. value E = E₀/√2 (likewise U = U₀/√2, I = I₀/√2). A 220 V socket gives the r.m.s. value."
      },
      {
       "vi": "Máy phát gồm phần cảm (tạo từ trường) và phần ứng (khung dây); phần quay là rôto, phần đứng yên là stato.",
       "en": "A generator has a field magnet and an armature (the coils); the moving part is the rotor, the fixed part the stator."
      }
     ]
    }
   ],
   "giang": [
    [
     "Two hundred and twenty volts is an r.m.s. value.",
     "220 V là giá trị hiệu dụng."
    ]
   ],
   "lenh": [
    [
     "Explain why the e.m.f. is zero when the flux is largest.",
     "Giải thích vì sao e bằng 0 khi từ thông lớn nhất."
    ]
   ],
   "tu": [
    [
     "root-mean-square value",
     "/ruːt miːn skweə ˈvæljuː/",
     "giá trị hiệu dụng"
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
      "vi": "Điện lưới có U = 220 V, f = 50 Hz. Tìm U₀, ω, T và viết biểu thức u (pha ban đầu bằng 0).",
      "en": "The mains has U = 220 V, f = 50 Hz. Find U₀, ω and T and write u (zero initial phase)."
     }
    },
    {
     "ds": [
      {
       "vi": "U₀ = U√2 ≈ 311 V.",
       "en": "U₀ = U√2 ≈ 311 V."
      },
      {
       "vi": "ω = 2πf = 100π rad/s; T = 0,02 s.",
       "en": "ω = 2πf = 100π rad/s; T = 0.02 s."
      },
      {
       "vi": "u = 311cos(100πt) V.",
       "en": "u = 311cos(100πt) V."
      }
     ],
     "so": true
    }
   ],
   "giang": [
    [
     "The mains changes direction one hundred times a second.",
     "Điện lưới đổi chiều 100 lần mỗi giây."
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
      "vi": "Đề: N = 200, B = 0,2 T, S = 200 cm², quay 1 vòng/s. Tìm E₀. Chatbot: “E₀ = NBSω = 200·0,2·200·6,28 ≈ 50 265 V.”",
      "en": "Problem: N = 200, B = 0.2 T, S = 200 cm², turning at 1 rev/s. Find E₀. A chatbot: “E₀ = NBSω = 200 × 0.2 × 200 × 6.28 ≈ 50,265 V.”"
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
        "vi": "Chưa đổi S ra m²: S = 0,02 m², E₀ ≈ 5,03 V.",
        "en": "It did not convert S to m²: S = 0.02 m², E₀ ≈ 5.03 V."
       },
       {
        "vi": "Sai công thức.",
        "en": "Wrong formula."
       },
       {
        "vi": "Phải chia √2.",
        "en": "It should divide by √2."
       },
       {
        "vi": "Không có lỗi.",
        "en": "There is no mistake."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Một khung dây quay tay không thể tạo ra 50 000 V. Mô phỏng cho E₀ ≈ 5,03 V.",
       "en": "A hand-turned coil cannot make 50,000 V. The simulation shows E₀ ≈ 5.03 V."
      }
     }
    }
   ],
   "giang": [
    [
     "Is the answer realistic?",
     "Đáp số có thực tế không?"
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
       "vi": "Suất điện động e = 100√2·sin(100πt) V có giá trị hiệu dụng và tần số là",
       "en": "The e.m.f. e = 100√2·sin(100πt) V has r.m.s. value and frequency"
      },
      "chon": [
       {
        "vi": "100 V và 50 Hz.",
        "en": "100 V and 50 Hz."
       },
       {
        "vi": "141 V và 100 Hz.",
        "en": "141 V and 100 Hz."
       },
       {
        "vi": "100 V và 100 Hz.",
        "en": "100 V and 100 Hz."
       },
       {
        "vi": "71 V và 50 Hz.",
        "en": "71 V and 50 Hz."
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "E = E₀/√2 = 100 V; f = ω/(2π) = 50 Hz.",
       "en": "E = E₀/√2 = 100 V; f = ω/(2π) = 50 Hz."
      }
     }
    },
    {
     "p": {
      "vi": "Làm thêm: đề trắc nghiệm Bài 17 có lời giải trong mục Đề luyện của Góc Lý Tin.",
      "en": "More: the Lesson 17 practice test with solutions on Góc Lý Tin."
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
    "vi": "Máy phát điện quanh ta",
    "en": "Generators around us"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "Nhà máy thuỷ điện Hoà Bình, Sơn La: dòng nước quay tua-bin, tua-bin quay rôto máy phát.",
       "en": "Hoà Bình and Sơn La hydro plants: water turns turbines, which turn the generator rotors."
      },
      {
       "vi": "Điện gió ở Bạc Liêu, Ninh Thuận: gió quay cánh quạt nối với máy phát.",
       "en": "Wind farms in Bạc Liêu and Ninh Thuận: wind turns blades connected to generators."
      },
      {
       "vi": "Đinamô xe đạp là máy phát nhỏ: đạp nhanh thì đèn sáng hơn.",
       "en": "A bicycle dynamo is a small generator: pedal faster and the lamp gets brighter."
      }
     ],
     "so": false
    },
    {
     "p": {
      "vi": "Thảo luận: muốn máy phát luôn cho tần số 50 Hz, nhà máy phải giữ đại lượng nào không đổi?",
      "en": "Discuss: to keep the output at 50 Hz, what must the power station hold steady?"
     }
    }
   ],
   "giang": [
    [
     "The frequency depends on the rotation rate.",
     "Tần số phụ thuộc tốc độ quay."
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
        "alternating current (AC)",
        "dòng điện xoay chiều"
       ],
       [
        "electromotive force (e.m.f.)",
        "suất điện động"
       ],
       [
        "root-mean-square (r.m.s.)",
        "giá trị hiệu dụng"
       ],
       [
        "angular frequency",
        "tần số góc"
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
        "phase difference",
        "độ lệch pha"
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
       "vi": "Viết công thức suất điện động cực đại và hiệu dụng, đọc bằng tiếng Anh.",
       "en": "Write the formulas for peak and r.m.s. e.m.f. and read them in English."
      },
      {
       "vi": "Ổ điện 220 V là giá trị cực đại hay hiệu dụng?",
       "en": "Is the 220 V of a socket a peak or an r.m.s. value?"
      },
      {
       "vi": "E₀ = 14,1 V. Tính E.",
       "en": "E₀ = 14.1 V. Find E."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "Đáp án câu 3: E ≈ 10 V.",
      "en": "Answer to question 3: E ≈ 10 V."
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
      "vi": "Bài sau: ứng dụng hiện tượng cảm ứng điện từ. Về nhà làm đề tự luyện Bài 17 trên Góc Lý Tin.",
      "en": "Next lesson: applications of electromagnetic induction. At home, do the Lesson 17 practice test on Góc Lý Tin."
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
