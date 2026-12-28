/* Bài giảng song ngữ – Vật lí 10 – Bài 27. Hiệu suất
   Nguồn:
   - PowerPoint của thầy Lâm Thế Phong: "Bai 27 - HIỆU SUẤT.pptx" (Google Drive) – đã đọc phần chữ.
     Công thức (Equation) và hình trong PowerPoint bị mất khi đọc → dựng lại theo SGK Vật lí 10.
     Tiến trình bám PowerPoint: khởi động "Hộp quà may mắn" (ôn Bài 26) → câu hỏi thuỷ điện → I. Năng lượng có ích và
     hao phí (bảng thảo luận 6 thiết bị, VD chơi thể thao) → II. Hiệu suất (khái niệm, biểu thức, động cơ nhiệt H = A/Q,
     bảng hiệu suất, nhãn năng lượng) → III. Luyện tập (câu 1, 2 SGK tr. 108; bài em bé chơi cầu trượt) → IV. Vận dụng.
   - Phụ lục I (kế hoạch dạy học của tổ) và Phụ lục III (kế hoạch giáo dục của giáo viên): 2 tiết, tuần 26;
     năng lực số 1.1.NC1b, 4.4.NC1a, 5.2.NC1b; mục tiêu tích hợp AI; khung 3439 NLa, NLc.
   - Trang bài học bai/vl10-b27-hieu-suat.json (tên tiếng Anh, thuật ngữ, ví dụ cần cẩu, máy bơm).
   Hình: dùng lại ../bai/hinh/vl10-b27-dong-nang-luong.svg, ../bai/hinh/vl10-b27-hieu-suat-thiet-bi.svg;
   hình mới tự vẽ: vl10-bai27/cau-truot.svg (sơ đồ minh hoạ bài em bé chơi cầu trượt).
   Quy ước: slide `them: true` = phần thêm ngoài kế hoạch; `phut` = phút dự kiến.
   giang: [câu tiếng Anh, nghĩa]; hoiGV: [câu hỏi tiếng Anh, nghĩa, gợi ý trả lời]; lenh: câu lệnh lớp học;
   tu: [thuật ngữ, IPA (Anh–Anh), nghĩa]; meo: gợi ý dạy học. Tiếng Việt dùng dấu phẩy thập phân, tiếng Anh dùng dấu chấm.
   Kí hiệu: tiếng Việt W_ci, W_hp, W_tp, H; tiếng Anh E_useful, E_wasted, E_total (H vẫn là H).
   Thầy/cô nên kiểm tra lại (PowerPoint có vài chỗ chưa khớp, đã sửa):
   - Hộp quà câu 2 (con lắc tại vị trí cân bằng): PowerPoint ghi đáp án C "cơ năng bằng không" – sai; đã sửa thành A (động năng cực đại).
   - Bảng thảo luận: PowerPoint ghi ô tô chạy xăng "điện năng → động năng"; ròng rọc "có ích: động năng" → đã sửa
     (ô tô: hoá năng → cơ năng; ròng rọc: có ích là thế năng của vật được nâng).
   - Bảng hiệu suất một số thiết bị trong PowerPoint bị lệch cột (ví dụ đèn LED 95%) → slide dùng hình hiệu suất gần đúng của
     trang bài học (động cơ điện ~90%, đèn LED ~40%, động cơ xăng ~30%, pin mặt trời ~20%, bóng sợi đốt ~5%).
   - Câu hỏi "bao nhiêu % động năng thành điện năng ở nhà máy thuỷ điện": PowerPoint ghi 60–70%; tài liệu kĩ thuật thường nêu
     tuabin – máy phát thuỷ điện hiện đại đạt khoảng 80–90% → slide không chốt con số, để thầy quyết định.
   - Câu 1 SGK tr. 108 (động cơ đốt trong): PowerPoint còn số liệu lẻ (5%, 24%, 35%) không rõ ngữ cảnh hình SGK → slide
     phân tích định tính; khi dạy, dùng đúng số liệu hình trong SGK. Giá điện 2 000 đ/kWh ở slide 16 là số liệu minh hoạ.
   Rà soát 13/12/2026: 22 → 23 slide; thêm slide 13 “Góc thí nghiệm” (PhET Energy Forms and Changes + video đo hiệu suất động cơ,
   phần thêm); hai hình chung lỗi chỉ số dưới/chỉ có tiếng Việt → bản copy song ngữ vl10-bai27/dong-nang-luong.svg,
   vl10-bai27/hieu-suat-thiet-bi.svg; hình mới vl10-bai27/den-soi-dot-led.svg (slide 16), vl10-bai27/xe-dap.svg (slide 20);
   sửa nhãn F_ms trong cau-truot.svg; câu hỏi nhanh slide 20 đổi sang tủ lạnh; thêm lenh slide 3, 7, 9, 11; thêm khbd (9 hoạt động);
   đánh lại số slide. Thầy xem lại: đèn LED ~40% (biểu đồ) khác lời giải “Em có thể” trên mạng (LED 80%); số liệu Hình 27.3.
   Rà soát theo tài liệu tập huấn dạy học Vật lí bằng tiếng Anh (13/12/2026): thêm slide Từ vựng (slide 4), khbd.clil (bảng từ vựng, phiếu bài tập, mục tiêu ngôn ngữ, 4C, đánh giá), tổ chức hoạt động song ngữ. */
/* Căn theo kế hoạch bài dạy của tổ năm học 2026–2027 (26/12/2026): 6 hoạt động HĐ1. (7'), HĐ2.1. (19'), HĐ2.2. (19'), HĐ2.3. (16'), HĐ3. (16'), HĐ4. (13'); phương pháp, kĩ thuật dạy học từng hoạt động lấy từ KHBD; nhãn "Tiết · HĐ" trên slide. */
window.BAI_GIANG = {
 "chuTo": true,
 "hienTungPhan": true,
 "ma": "vl10-bai27",
 "tomTat": "../#/bai/bai-27-hieu-suat",
 "tieuDe": {
  "vi": "Bài 27. Hiệu suất",
  "en": "Lesson 27. Efficiency"
 },
 "khbd": {
  "thoiLuong": "2 tiết (90 phút) · tuần 26 theo kế hoạch giáo dục",
  "thietBi": {
   "gv": [
    {
     "vi": "Máy tính, máy chiếu (hoặc TV), loa; bài giảng song ngữ này; mạng Internet nếu dùng mô phỏng PhET và video.",
     "en": "Computer, projector (or TV), speakers; this bilingual slideshow; Internet for the PhET simulation and the video."
    },
    {
     "vi": "Nếu có: động cơ điện nhỏ 3–6 V, nguồn điện, vôn kế, ampe kế, quả nặng 50–100 g, dây, thước, đồng hồ bấm giây; một bóng sợi đốt và một đèn LED để so sánh độ nóng.",
     "en": "If available: a small 3–6 V motor, a power supply, a voltmeter, an ammeter, a 50–100 g mass, string, a ruler, a stopwatch; a filament bulb and an LED to compare how hot they get."
    },
    {
     "vi": "Phiếu học tập (bảng chuyển hoá năng lượng 6 thiết bị); thẻ Đúng/Sai; Padlet của lớp; ảnh nhãn năng lượng.",
     "en": "Worksheets (energy-change table for 6 devices); TRUE/FALSE cards; the class Padlet; pictures of energy labels."
    }
   ],
   "hs": [
    {
     "vi": "SGK Vật lí 10, vở ghi, máy tính cầm tay.",
     "en": "Physics 10 textbook, notebook, calculator."
    },
    {
     "vi": "Ôn Bài 25, 26 (động năng, thế năng, cơ năng); mỗi nhóm một điện thoại có ứng dụng bảng tính; hoá đơn tiền điện của gia đình (nếu có).",
     "en": "Review Lessons 25 and 26 (KE, PE, mechanical energy); one phone with a spreadsheet app per group; a family electricity bill (if possible)."
    }
   ]
  },
  "clil": {
   "mucDo": {
    "vi": "Mức 2: dùng bảng từ vựng (slide 4, Phụ lục 2) và một phần phiếu bài tập bằng tiếng Anh (Phụ lục 3); lời giảng song ngữ. Lớp mới làm quen: Mức 1 – chỉ dùng bảng từ và vài câu hỏi tiếng Anh. Lớp khá: Mức 3 – thêm dự án cuối chương (Project 2 – The Water Rocket Challenge, chương Năng lượng – Công – Công suất). Lớp chuyên sâu: Mức 4 – dạy toàn bộ bằng tiếng Anh theo cột en của kế hoạch này.",
    "en": "Level 2: the vocabulary list (slide 4, Appendix 2) and part of the English practice worksheet (Appendix 3), with bilingual teacher talk. New classes: Level 1 – only the vocabulary list and a few English questions. Stronger classes: Level 3 – add the end-of-chapter project (Project 2 – The Water Rocket Challenge, chapter on energy, work and power). Advanced classes: Level 4 – teach the whole lesson in English, following the English column of this plan."
   },
   "nguonTu": "Từ khoá, nghĩa và câu ví dụ theo bảng từ vựng Lesson 20, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10), để cả tổ dùng thống nhất.",
   "tuVung": [
    {
     "tu": "efficiency",
     "am": "/ɪˈfɪʃnsi/",
     "nghia": "hiệu suất",
     "cau": "The efficiency of a machine is the ratio of its useful energy output to its total energy input."
    },
    {
     "tu": "useful energy (output)",
     "am": "/ˈjuːsfl ˈenədʒi ˈaʊtpʊt/",
     "nghia": "năng lượng có ích",
     "cau": "The useful energy output of a machine is the part of the input energy that actually does the intended job."
    },
    {
     "tu": "total energy input",
     "am": "/ˈtəʊtl ˈenədʒi ˈɪnpʊt/",
     "nghia": "năng lượng toàn phần",
     "cau": "The total energy input is all of the energy supplied to a machine, whether or not it is used usefully."
    },
    {
     "tu": "wasted energy (energy loss)",
     "am": "/ˈweɪstɪd ˈenədʒi/ · /ˈenədʒi lɒs/",
     "nghia": "năng lượng hao phí",
     "cau": "Wasted energy is the part of the input energy that does not appear as useful output, usually because it is dissipated as heat."
    },
    {
     "tu": "to dissipate (energy)",
     "am": "/ˈdɪsɪpeɪt/",
     "nghia": "tiêu tán, hao phí (năng lượng)",
     "cau": "In every real machine, some energy is dissipated as thermal energy because of friction."
    },
    {
     "tu": "friction",
     "am": "/ˈfrɪkʃn/",
     "nghia": "ma sát",
     "cau": "Friction between moving parts is one of the main reasons a machine cannot be 100% efficient."
    },
    {
     "tu": "thermal energy (heat)",
     "am": "/ˈθɜːml ˈenədʒi/ · /hiːt/",
     "nghia": "nhiệt năng",
     "cau": "Most of the wasted energy in a machine is converted into thermal energy, which warms the machine and its surroundings."
    },
    {
     "tu": "ideal machine",
     "am": "/aɪˈdiːəl məˈʃiːn/",
     "nghia": "máy lí tưởng",
     "cau": "An ideal machine would have an efficiency of 100%, with no energy dissipated as heat; no real machine achieves this."
    },
    {
     "tu": "percentage",
     "am": "/pəˈsentɪdʒ/",
     "nghia": "phần trăm",
     "cau": "Efficiency is usually expressed as a percentage rather than as a decimal fraction."
    },
    {
     "tu": "to convert (energy) into another form",
     "am": "/kənˈvɜːt ˈɪntu əˈnʌðə fɔːm/",
     "nghia": "biến đổi (năng lượng) sang dạng khác",
     "cau": "As energy passes through a machine, part of it is converted into a useful form and part of it is converted into heat."
    }
   ],
   "ngonNgu": {
    "for": [
     {
      "chucNang": {
       "vi": "Định nghĩa đại lượng",
       "en": "Defining a quantity"
      },
      "mau": [
       "Efficiency is the ratio of the useful energy output to the total energy input.",
       "Wasted energy is the part of the input energy that is not useful."
      ]
     },
     {
      "chucNang": {
       "vi": "Mô tả sự chuyển hoá năng lượng trong thiết bị",
       "en": "Describing energy changes in a device"
      },
      "mau": [
       "An electric motor converts electrical energy into mechanical energy; part of it is dissipated as heat.",
       "The useful energy is … and the wasted energy is …"
      ]
     },
     {
      "chucNang": {
       "vi": "Tính toán, nêu kết quả bằng phần trăm",
       "en": "Calculating and giving a result as a percentage"
      },
      "mau": [
       "The efficiency of the machine is … percent.",
       "The wasted energy is the total energy minus the useful energy, so it is … joules."
      ]
     },
     {
      "chucNang": {
       "vi": "So sánh và đề xuất cách nâng cao hiệu suất",
       "en": "Comparing and suggesting improvements"
      },
      "mau": [
       "An LED is more efficient than a filament bulb because less energy is dissipated as heat.",
       "We can improve the efficiency by reducing friction, for example by oiling the chain."
      ]
     }
    ],
    "through": {
     "vi": "Học sinh nói và viết câu tiếng Anh khi điền bảng năng lượng có ích – hao phí của 6 thiết bị, giải thích vì sao không thể có H = 120%, báo cáo bảng tính chi phí điện, chỉ ra lỗi trong câu trả lời AI và nêu mẹo tiết kiệm năng lượng.",
     "en": "Ss produce English sentences when they complete the useful–wasted energy table for 6 devices, explain why H = 120% is impossible, report their electricity cost spreadsheet, point out the mistakes in the AI answer and suggest energy-saving tips."
    }
   },
   "c4": {
    "content": {
     "vi": "Năng lượng có ích, năng lượng hao phí, W_tp = W_ci + W_hp; hiệu suất H = W_ci/W_tp · 100% = P_ci/P_tp · 100%, động cơ nhiệt H = A/Q; H < 100%; cách nâng cao hiệu suất.",
     "en": "Useful and wasted energy, E_total = E_useful + E_wasted; efficiency H = E_useful/E_total × 100% = P_useful/P_total × 100%, heat engine H = A/Q; H < 100%; ways to improve efficiency."
    },
    "communication": {
     "vi": "Dùng từ khoá và mẫu câu ở mục b để mô tả chuyển hoá năng lượng trong thiết bị, nêu hiệu suất bằng phần trăm, so sánh thiết bị và đề xuất giải pháp.",
     "en": "Use the key words and the sentence frames in b) to describe energy changes in devices, give efficiencies as percentages, compare devices and suggest solutions."
    },
    "cognition": {
     "vi": "Phân loại năng lượng có ích – hao phí theo mục đích sử dụng; tính hiệu suất từ năng lượng hoặc công suất; đánh giá chi phí điện và câu trả lời của AI.",
     "en": "Classify useful and wasted energy according to the purpose; calculate efficiency from energy or power; evaluate electricity costs and an AI answer."
    },
    "culture": {
     "vi": "Tiết kiệm điện trong gia đình (đèn LED, nhãn năng lượng 1–5 sao của Việt Nam), nhà máy thuỷ điện, pin mặt trời; bảo vệ môi trường và ứng phó biến đổi khí hậu.",
     "en": "Saving electricity at home (LED bulbs, Vietnam's 1–5 star energy labels), hydropower plants and solar panels; protecting the environment and responding to climate change."
    }
   },
   "phieu": {
    "tomTat": [
     "Efficiency (H) is the ratio of the useful energy output (or useful power) to the total energy input (or total power), usually expressed as a percentage: H = E_useful/E_total × 100% = P_useful/P_total × 100%.",
     "Total energy input equals useful energy output plus wasted energy: E_total = E_useful + E_wasted.",
     "No machine is 100% efficient: some of the input energy is always dissipated, usually as thermal energy (heat) due to friction and other resistive forces."
    ],
    "viDu": {
     "de": "A student uses a machine to lift a load. The machine receives 250 J of energy input and does 200 J of useful work in lifting the load. Calculate (a) the efficiency of the machine, (b) the energy that is wasted as heat.",
     "buoc": [
      "Step 1 – Identify the known values: total energy input E_total = 250 J, useful energy output E_useful = 200 J.",
      "Step 2 – Write the formulas: H = E_useful/E_total × 100% and E_total = E_useful + E_wasted, so E_wasted = E_total − E_useful.",
      "Step 3 – Substitute and conclude: (a) H = 200/250 × 100% = 80%. (b) E_wasted = 250 − 200 = 50 J. The machine is 80% efficient and wastes 50 J as heat."
     ]
    },
    "cau": [
     {
      "loai": "chon",
      "de": "The efficiency of a machine is defined as:",
      "chon": [
       "the total energy input divided by the useful energy output",
       "the useful energy output divided by the total energy input",
       "the useful energy output multiplied by the total energy input",
       "the wasted energy divided by the useful energy output"
      ],
      "dung": 1,
      "dap": "B. H = E_useful/E_total (usually × 100%)."
     },
     {
      "loai": "dien",
      "de": "Fill in the blanks (word bank: useful, total, percentage, dissipated): The efficiency of a machine is the ratio of the ______ energy output to the ______ energy input, usually expressed as a ______. In any real machine, part of the input energy is always ______ as heat because of friction.",
      "dap": "useful; total; percentage; dissipated."
     },
     {
      "loai": "ghep",
      "de": "Match each quantity with its description.",
      "cap": [
       [
        "useful energy output",
        "the part of the input energy that does the intended job"
       ],
       [
        "wasted energy",
        "the part of the input energy that is dissipated, mostly as heat"
       ],
       [
        "total energy input",
        "all of the energy supplied to the machine"
       ],
       [
        "efficiency",
        "the useful energy output divided by the total energy input"
       ]
      ],
      "dap": "1 – the intended job; 2 – dissipated as heat; 3 – all the energy supplied; 4 – useful output divided by total input."
     },
     {
      "loai": "dungSai",
      "de": "An electric motor takes in 600 J of electrical energy and gives out 450 J of useful mechanical energy.",
      "y": [
       {
        "en": "The efficiency of the motor is 75%.",
        "dung": true
       },
       {
        "en": "The wasted energy is 150 J.",
        "dung": true
       },
       {
        "en": "An ideal machine would have an efficiency greater than 100%.",
        "dung": false
       },
       {
        "en": "Most of the wasted energy is dissipated as thermal energy.",
        "dung": true
       }
      ],
      "dap": "a True: H = 450/600 × 100% = 75%. b True: 600 − 450 = 150 J. c False: an ideal machine has exactly 100%; no machine can exceed 100%. d True: friction and electrical resistance turn it into heat."
     },
     {
      "loai": "chon",
      "de": "A solar panel absorbs 200 J of energy from the Sun and 176 J of this energy is lost. What is the efficiency of the solar panel?",
      "chon": [
       "88%",
       "12%",
       "13.7%",
       "46.8%"
      ],
      "dung": 1,
      "dap": "B. E_useful = 200 − 176 = 24 J; H = 24/200 × 100% = 12%."
     },
     {
      "loai": "tinh",
      "de": "A block-and-tackle pulley system is used to lift a 500 N load through a vertical distance of 0.7 m. To do this, a man pulls 8 m of rope with a force of 50 N. Calculate (a) the energy input by the man, (b) the useful energy gained by the load, (c) the efficiency of the pulley system.",
      "dap": "(a) E_total = F·s = 50 × 8 = 400 J. (b) E_useful = P·h = 500 × 0.7 = 350 J. (c) H = 350/400 × 100% = 87.5%."
     },
     {
      "loai": "chon",
      "de": "A crane has a total input power of 8 kW and an efficiency of 80%. It lifts a 1 000 kg load at a constant speed. What is the speed of the load? Take g = 10 m/s².",
      "chon": [
       "0.64 m/s",
       "0.8 m/s",
       "1.0 m/s",
       "0.16 m/s"
      ],
      "dung": 0,
      "dap": "A. P_useful = 0.8 × 8 000 = 6 400 W. At constant speed P_useful = mgv, so v = 6 400/(1 000 × 10) = 0.64 m/s."
     },
     {
      "loai": "giaiThich",
      "de": "Explain why no real machine can be 100% efficient. Suggest two ways to improve the efficiency of a bicycle.",
      "dap": "Moving parts always rub together, so friction (and air resistance) dissipates part of the input energy as thermal energy; the useful output is always less than the input. Ways: oil the chain and bearings to reduce friction; pump the tyres to the correct pressure to reduce rolling resistance (also: sit lower to reduce air resistance)."
     }
    ],
    "nguon": "Phiếu chuyển thể từ Worksheet Lesson 20, tài liệu dạy học Vật lí bằng tiếng Anh của Bộ GD&ĐT (Tập 1 – Lớp 10); đã chỉnh câu cần cẩu: vật 100 kg được nâng với tốc độ 6,4 m/s là không thực tế, đổi thành 1 000 kg (đáp án 0,64 m/s); thêm câu nối cột, câu Đúng/Sai và câu giải thích. Đã kiểm tra lại mọi đáp số."
   },
   "docCongThuc": [
    [
     "H = E_useful/E_total × 100%",
     "H equals E useful over E total, times one hundred percent",
     "Efficiency equals the useful energy output divided by the total energy input, as a percentage."
    ],
    [
     "H = P_useful/P_total × 100%",
     "H equals P useful over P total, times one hundred percent",
     "Efficiency can also be found from the useful power and the total power."
    ],
    [
     "E_total = E_useful + E_wasted",
     "E total equals E useful plus E wasted",
     "The total energy input equals the useful energy output plus the wasted energy."
    ],
    [
     "H = A/Q",
     "H equals A over Q",
     "The efficiency of a heat engine equals the work it does divided by the heat it receives from the fuel."
    ],
    [
     "87.5%",
     "eighty-seven point five percent",
     "Efficiency is a percentage (or a decimal fraction) and has no unit."
    ],
    [
     "kW·h",
     "kilowatt hours",
     "The unit of electrical energy on an electricity bill; 1 kW·h = 3.6 × 10⁶ J (three point six times ten to the six joules)."
    ]
   ],
   "danhGia": {
    "vatLi": [
     {
      "vi": "Xác định đúng năng lượng toàn phần, có ích, hao phí trong một thiết bị theo mục đích sử dụng.",
      "en": "Identifies the total, useful and wasted energy of a device correctly according to its purpose."
     },
     {
      "vi": "Tính đúng hiệu suất từ năng lượng hoặc công suất, nêu kết quả bằng phần trăm, biết H < 100%.",
      "en": "Calculates efficiency correctly from energy or power, gives the result as a percentage and knows that H < 100%."
     },
     {
      "vi": "Đề xuất được biện pháp nâng cao hiệu suất, tính được chi phí điện tiết kiệm khi dùng thiết bị hiệu suất cao.",
      "en": "Suggests ways to improve efficiency and calculates the money saved by using more efficient devices."
     }
    ],
    "ngonNgu": [
     {
      "vi": "Dùng đúng từ khoá: efficiency, useful energy, total energy input, wasted energy, dissipate.",
      "en": "Uses the key words correctly: efficiency, useful energy, total energy input, wasted energy, dissipate."
     },
     {
      "vi": "Đọc đúng “H equals E useful over E total, times one hundred percent”, nêu kết quả “… percent”.",
      "en": "Reads “H equals E useful over E total, times one hundred percent” correctly and gives results as “… percent”."
     },
     {
      "vi": "Mạnh dạn trình bày; lỗi ngữ pháp chỉ được góp ý, không trừ điểm vật lí.",
      "en": "Speaks with confidence; grammar mistakes get feedback but no physics marks are lost."
     }
    ],
    "exit": [
     {
      "vi": "Viết công thức hiệu suất và đọc bằng tiếng Anh.",
      "en": "Write the formula for efficiency and read it aloud in English."
     },
     {
      "vi": "Một bóng đèn nhận 100 J điện năng, phát ra 20 J năng lượng ánh sáng. Tính hiệu suất và năng lượng hao phí.",
      "en": "A lamp receives 100 J of electrical energy and gives out 20 J of light energy. Calculate its efficiency and the wasted energy."
     },
     {
      "vi": "Viết nghĩa tiếng Việt của 3 từ: efficiency, wasted energy, dissipate.",
      "en": "Write the Vietnamese meaning of 3 words: efficiency, wasted energy, dissipate."
     }
    ]
   }
  },
  "hoatDong": [
   {
    "ten": {
     "vi": "Hoạt động 1. Mở đầu: Bao nhiêu phần động năng của nước thành điện? (7 phút)",
     "en": "Activity 1. Warm-up: how much of the water's kinetic energy becomes electricity? (7 min)"
    },
    "slide": [
     1,
     6
    ],
    "tiet": 1,
    "phut": 7,
    "phuongPhap": {
     "vi": "Phương pháp: nêu và giải quyết vấn đề, trực quan. Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ.",
     "en": "Methods: problem posing and solving, visual aids. Techniques: questioning, think – pair – share."
    },
    "mucTieu": {
     "vi": "Ôn động năng, thế năng, cơ năng (Bài 26); tạo hứng thú; nêu vấn đề: năng lượng của nước có biến hết thành điện năng không.",
     "en": "Review KE, PE and mechanical energy (Lesson 26); get interested; raise the question: does all the water's energy become electrical energy?"
    },
    "noiDung": {
     "vi": "Mục tiêu bài học, năng lực số và AI; bảng từ vựng 10 từ khoá; trò chơi hộp quà may mắn; câu hỏi dự đoán về nhà máy thuỷ điện.",
     "en": "Objectives, digital skills and AI; the 10-word vocabulary list; the lucky boxes game; a prediction question about a hydroelectric plant."
    },
    "sanPham": {
     "vi": "Câu trả lời trò chơi; dự đoán ban đầu của học sinh về phần năng lượng có ích (chưa chốt).",
     "en": "Game answers; students' first guesses about the useful part of the energy (not yet confirmed)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giới thiệu bài, mục tiêu, năng lực số và AI (slide 1–3, 4 phút); phát phiếu từ vựng, cho học sinh đọc thầm cột “Dùng trong câu”, đọc mẫu 2–3 từ khó (slide 4, 4 phút); chia 4 đội chơi hộp quà may mắn (slide 5, 4 phút); chiếu câu hỏi thuỷ điện (slide 6).",
      "en": "T introduces the lesson, the objectives, digital skills and AI (slides 1–3, 4 minutes); hands out the vocabulary list, Ss read the “Word in context” column silently and T models 2–3 difficult words (slide 4, 4 minutes); T divides the class into 4 teams for the lucky-box game (slide 5, 4 minutes); T shows the hydroelectric plant question (slide 6).",
      "noi": [
       [
        "Good morning, class. Today we learn Lesson 27: efficiency.",
        "Chào cả lớp. Hôm nay chúng ta học Bài 27: Hiệu suất."
       ],
       [
        "Here is the vocabulary list. Take two minutes to read the third column.",
        "Đây là bảng từ vựng. Các em đọc cột thứ ba trong hai phút."
       ],
       [
        "Now let's play a game. Choose a box and answer the question.",
        "Bây giờ chơi trò chơi. Chọn một hộp và trả lời câu hỏi."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc thầm bảng từ, nhắc lại từ theo GV; các đội chọn hộp, trả lời câu hỏi ôn Bài 26; cá nhân đoán và ghi con số phần trăm năng lượng của nước thành điện năng.",
      "en": "Ss read the vocabulary list and repeat the words after T; the teams choose a box and answer the review questions on Lesson 26; individual Ss guess and write down what percentage of the water's energy becomes electrical energy.",
      "noi": [
       [
        "Listen and repeat: efficiency, dissipate, percentage.",
        "Nghe và nhắc lại: efficiency, dissipate, percentage."
       ],
       [
        "Make a guess. Write down a percentage.",
        "Hãy đoán. Ghi ra một con số phần trăm."
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện đội trả lời; 2–3 học sinh nêu dự đoán và lí do năng lượng bị hao phí.",
      "en": "A representative of each team answers; 2–3 Ss give their guesses and reasons why energy is wasted.",
      "noi": [
       [
        "What is your guess? Why do you think so?",
        "Em đoán bao nhiêu? Vì sao em nghĩ vậy?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV cộng điểm, chưa chốt con số: “Không có máy nào biến toàn bộ năng lượng thành năng lượng có ích – hôm nay ta học cách đo điều đó.”",
      "en": "T gives points but does not confirm the number yet: “No machine converts all its energy into useful energy – today we learn how to measure that.”",
      "noi": [
       [
        "No machine is 100% efficient. Today we learn how to measure efficiency.",
        "Không có máy nào có hiệu suất 100%. Hôm nay ta học cách đo hiệu suất."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.1. Năng lượng có ích và năng lượng hao phí (19 phút)",
     "en": "Activity 2.1. Useful energy and wasted energy (19 min)"
    },
    "slide": [
     7,
     9
    ],
    "tiet": 1,
    "phut": 19,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm. Kĩ thuật: chia nhóm, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids, cooperative group learning. Techniques: group work, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được năng lượng có ích, năng lượng hao phí; viết W_tp = W_ci + W_hp; phân tích sự chuyển hoá năng lượng trong thiết bị; hiểu tính tương đối của có ích – hao phí.",
     "en": "Describe useful and wasted energy; write E_total = E_useful + E_wasted; analyse energy changes in devices; understand that useful or wasted is relative."
    },
    "noiDung": {
     "vi": "Hình dòng năng lượng qua động cơ điện (100 J → 80 J + 20 J); bảng thảo luận 6 thiết bị; ví dụ chơi thể thao; câu hỏi bàn là.",
     "en": "The energy flow in an electric motor (100 J → 80 J + 20 J); the 6-device discussion table; the sport example; the iron question."
    },
    "sanPham": {
     "vi": "Phiếu học tập bảng chuyển hoá năng lượng hoàn chỉnh; ghi nhớ “luôn có một phần năng lượng bị hao phí”; đáp án câu hỏi bàn là (nhiệt năng).",
     "en": "The completed energy-change worksheet; the key idea “part of the energy is always wasted”; the iron answer (thermal energy)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giảng khái niệm qua hình động cơ điện (slide 7); giao nhóm 4 bạn điền bảng 6 thiết bị trong 4 phút (slide 8); nêu ví dụ chơi thể thao và câu hỏi nhanh (slide 9).",
      "en": "T explains the concepts with the electric motor diagram (slide 7); T asks groups of four to complete the table of 6 devices in 4 minutes (slide 8); T gives the sports example and a quick question (slide 9).",
      "noi": [
       [
        "Look at the electric motor. Which part of the energy is useful? Which part is wasted?",
        "Nhìn động cơ điện. Phần năng lượng nào có ích? Phần nào hao phí?"
       ],
       [
        "Work in groups of four. You have four minutes to complete the table.",
        "Làm việc nhóm bốn. Các em có bốn phút để điền bảng."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh đọc hình, chỉ ra W_ci, W_hp; nhóm điền phiếu học tập; thảo luận cặp về ví dụ thời tiết lạnh.",
      "en": "Ss read the diagram and identify the useful and the wasted energy; groups complete the worksheet; pairs discuss the cold-weather example.",
      "noi": [
       [
        "Use this sentence: “The useful energy is … and the wasted energy is …”.",
        "Dùng mẫu câu: “Năng lượng có ích là … và năng lượng hao phí là …”."
       ]
      ]
     },
     "baoCao": {
      "vi": "Mỗi nhóm trình bày hai thiết bị; lớp nhận xét, chọn đáp án câu hỏi bàn là.",
      "en": "Each group presents two devices; the class comments and chooses the answer to the electric iron question.",
      "noi": [
       [
        "Group one, please present the first two devices.",
        "Nhóm 1 trình bày hai thiết bị đầu tiên nhé."
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt W_tp = W_ci + W_hp; hao phí chủ yếu thành nhiệt (ma sát, dây dẫn nóng); năng lượng có ích hay hao phí tuỳ mục đích sử dụng.",
      "en": "T concludes: E_total = E_useful + E_wasted; most wasted energy becomes heat (friction, hot wires); whether energy is useful or wasted depends on the purpose.",
      "noi": [
       [
        "The total energy input equals the useful energy output plus the wasted energy.",
        "Năng lượng toàn phần bằng năng lượng có ích cộng năng lượng hao phí."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.2. Khái niệm và công thức hiệu suất (19 phút)",
     "en": "Activity 2.2. Efficiency: definition and formula (19 min)"
    },
    "slide": [
     10,
     11
    ],
    "tiet": 1,
    "phut": 19,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Nêu được định nghĩa hiệu suất; viết H = W_ci / W_tp = P_ci / P_tp, động cơ nhiệt H = A / Q; giải thích vì sao H < 100%; so sánh hiệu suất một số thiết bị, đọc nhãn năng lượng.",
     "en": "Define efficiency; write H = E_useful / E_total = P_useful / P_total and H = A / Q for a heat engine; explain why H < 100%; compare devices and read energy labels."
    },
    "noiDung": {
     "vi": "Khái niệm, biểu thức hiệu suất; câu hỏi nhanh động cơ 500 J → 400 J; biểu đồ hiệu suất gần đúng (động cơ điện ~90%, LED ~40%, sợi đốt ~5%); nhãn năng lượng 1–5 sao.",
     "en": "The definition and formulas; the quick question 500 J → 400 J; the approximate efficiency chart (motor ~90%, LED ~40%, filament ~5%); 1–5 star energy labels."
    },
    "sanPham": {
     "vi": "Công thức trong vở; đáp án H = 80%; thứ tự thiết bị theo hiệu suất; lựa chọn đèn LED.",
     "en": "Formulas in notebooks; the answer H = 80%; the devices ranked by efficiency; choosing the LED."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV giảng khái niệm, biểu thức, động cơ nhiệt (slide 10); giao câu hỏi nhanh; chiếu biểu đồ, yêu cầu xếp thiết bị theo hiệu suất (slide 11).",
      "en": "T explains the definition, the formula and the heat engine (slide 10); T gives a quick question; T shows the chart and asks Ss to rank the devices by efficiency (slide 11).",
      "noi": [
       [
        "Efficiency is the useful energy output divided by the total energy input.",
        "Hiệu suất bằng năng lượng có ích chia cho năng lượng toàn phần."
       ],
       [
        "Rank these devices from the most efficient to the least efficient.",
        "Xếp các thiết bị từ hiệu suất cao nhất đến thấp nhất."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh chép công thức, tính H; đọc biểu đồ, thảo luận vì sao động cơ nhiệt và bóng sợi đốt có hiệu suất thấp.",
      "en": "Ss copy the formula and calculate H; they read the chart and discuss why heat engines and filament bulbs have low efficiency.",
      "noi": [
       [
        "Copy the formula into your notebook.",
        "Chép công thức vào vở."
       ]
      ]
     },
     "baoCao": {
      "vi": "Học sinh trả lời câu hỏi nhanh, giải thích vì sao không thể có H = 120%; đọc nhãn năng lượng mẫu.",
      "en": "Ss answer the quick question and explain why H = 120% is impossible; they read a sample energy label.",
      "noi": [
       [
        "Can a machine have an efficiency of 120%? Why not?",
        "Máy có thể có hiệu suất 120% không? Vì sao không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt H luôn < 100%, không có đơn vị; H càng lớn càng tiết kiệm; chọn thiết bị có nhãn nhiều sao. Hết tiết 1.",
      "en": "T finalises: H is always less than 100% and has no unit; the higher H, the more energy we save; choose devices with more stars on the label. End of period 1.",
      "noi": [
       [
        "Efficiency is always less than 100 percent. It has no unit.",
        "Hiệu suất luôn nhỏ hơn 100 phần trăm. Nó không có đơn vị."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 2.3. Hiệu suất khi có ma sát (16 phút)",
     "en": "Activity 2.3. Efficiency with friction (16 min)"
    },
    "slide": [
     12,
     15
    ],
    "tiet": 2,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: đàm thoại gợi mở, trực quan. Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi.",
     "en": "Methods: guided questioning, visual aids. Techniques: think – pair – share, questioning."
    },
    "mucTieu": {
     "vi": "Tính hiệu suất của thiết bị điện và hệ thống cơ học; dùng mô phỏng và thí nghiệm thật để thấy năng lượng hao phí ở mỗi bước chuyển hoá, biết cách đo hiệu suất động cơ (khung 3439 NLc). Vận dụng bảo toàn năng lượng và công thức hiệu suất cho chuyển động có ma sát; phân tích tiêu hao năng lượng ở động cơ đốt trong; đánh giá điện mặt trời ngoài tiêu chí hiệu suất.",
     "en": "Calculate the efficiency of electrical devices and machines; use a simulation and a real experiment to see the energy wasted at each step, and learn how to measure a motor's efficiency. Apply energy conservation and the efficiency formula with friction; analyse energy losses in a car engine; judge solar power beyond efficiency."
    },
    "noiDung": {
     "vi": "Ví dụ 1 cần cẩu (H = 75%), Ví dụ 2 máy bơm (P_ci = 300 W, P_tp = 500 W); PhET Energy Forms and Changes (so sánh bóng sợi đốt – huỳnh quang); video đo hiệu suất động cơ nâng vật (W_tp = UIt, W_ci = mgh). Em bé 20 kg, cầu trượt 4 m, 40°, v = 3,2 m/s: W_t ≈ 514,2 J, W_đ = 102,4 J, F_ms ≈ 103 N, H ≈ 20%; câu 1 (động cơ ô tô), câu 2 (điện mặt trời) SGK.",
     "en": "Example 1 crane (H = 75%), Example 2 pump (P_useful = 300 W, P_total = 500 W); PhET Energy Forms and Changes (incandescent vs fluorescent); the video on measuring a motor's efficiency (E_total = VIt, E_useful = mgh). A 20 kg child, a 4 m slide at 40°, v = 3.2 m/s: E_p ≈ 514.2 J, E_k = 102.4 J, F_f ≈ 103 N, H ≈ 20%; textbook questions 1 (car engine) and 2 (solar power)."
    },
    "sanPham": {
     "vi": "Lời giải Ví dụ 1, 2; số gói năng lượng thành ánh sáng/nhiệt của hai bóng; hiệu suất tính từ số đo trong video. Lời giải bài cầu trượt; câu trả lời nhóm cho câu 1, 2; đáp án câu hỏi nhanh (nguồn sạch, vô hạn).",
     "en": "Solutions to Examples 1 and 2; chunk counts for the two bulbs; the efficiency worked out from the video readings. The slide solution; group answers to questions 1 and 2; the quick-question answer (clean, unlimited source)."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV cùng lớp giải Ví dụ 1, giao cặp giải Ví dụ 2 (slide 12); mở mô phỏng PhET và video, giao nhiệm vụ đếm gói năng lượng, ghi số đo (slide 13 – phần thêm, 7 phút). GV giao nhóm giải bài cầu trượt, nhắc chuyển máy tính sang độ (slide 14); nhóm 1, 2 làm câu 1, nhóm 3, 4 làm câu 2 (slide 15).",
      "en": "T solves Example 1 with the class and asks pairs to solve Example 2 (slide 12); T opens the PhET simulation and the video and asks Ss to count the energy chunks and record the readings (slide 13 – extra, 7 minutes). T asks groups to solve the playground slide problem and reminds them to set their calculators to degrees (slide 14); groups 1 and 2 do question 1, groups 3 and 4 do question 2 (slide 15).",
      "noi": [
       [
        "Let's look at a worked example together.",
        "Cùng xem một ví dụ mẫu."
       ],
       [
        "Count the energy chunks. How many become light? How many become heat?",
        "Đếm các gói năng lượng. Bao nhiêu gói thành ánh sáng? Bao nhiêu thành nhiệt?"
       ],
       [
        "Set your calculator to degrees, please.",
        "Các em chuyển máy tính sang chế độ độ."
       ],
       [
        "Groups one and two, do question 1. Groups three and four, do question 2.",
        "Nhóm 1, 2 làm câu 1. Nhóm 3, 4 làm câu 2."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh giải ví dụ; quan sát mô phỏng, đếm gói năng lượng; xem video, ghi số đo, tính H. Nhóm giải vào bảng phụ, xác định năng lượng toàn phần – có ích – hao phí; thảo luận câu hỏi SGK.",
      "en": "Ss solve the examples; they watch the simulation and count the energy chunks; they watch the video, record the readings and calculate H. Groups solve the problem on a mini-board, identifying the total, useful and wasted energy; they discuss the textbook questions.",
      "noi": [
       [
        "Record your readings in the table.",
        "Ghi số đo vào bảng."
       ],
       [
        "Which energy is the total energy input here?",
        "Ở đây năng lượng toàn phần là năng lượng nào?"
       ]
      ]
     },
     "baoCao": {
      "vi": "Đại diện cặp trình bày Ví dụ 2; nhóm nêu bóng đèn nào hiệu suất cao hơn và giá trị H của động cơ. Đại diện nhóm trình bày; lớp nhận xét, chọn đáp án câu hỏi nhanh.",
      "en": "A pair presents Example 2; groups say which bulb is more efficient and give the efficiency of the motor. A representative of each group presents; the class comments and chooses the answer to the quick question.",
      "noi": [
       [
        "Which bulb is more efficient? How do you know?",
        "Bóng nào có hiệu suất cao hơn? Sao em biết?"
       ],
       [
        "Do you agree with this group? Why or why not?",
        "Các em có đồng ý với nhóm này không? Vì sao?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt cách tính: xác định W_ci, W_tp rồi lập tỉ số; ở mỗi bước chuyển hoá đều có hao phí, chủ yếu thành nhiệt. GV chốt: thế năng ban đầu là toàn phần, động năng cuối là có ích, phần chênh lệch là công thắng ma sát; hiệu suất không phải tiêu chí duy nhất khi chọn nguồn năng lượng.",
      "en": "T sums up the method: identify the useful energy and the total energy, then take the ratio; at every energy conversion some energy is wasted, mostly as heat. T concludes: the initial potential energy is the total energy, the final kinetic energy is the useful energy, and the difference is the work done against friction; efficiency is not the only criterion when we choose an energy source.",
      "noi": [
       [
        "First find the useful energy and the total energy. Then divide.",
        "Trước hết tìm năng lượng có ích và năng lượng toàn phần. Rồi lập tỉ số."
       ],
       [
        "The difference between the total energy and the useful energy is the energy lost to friction.",
        "Phần chênh lệch giữa năng lượng toàn phần và năng lượng có ích là năng lượng mất do ma sát."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 3. Luyện tập (16 phút)",
     "en": "Activity 3. Practice (16 min)"
    },
    "slide": [
     16,
     19
    ],
    "tiet": 2,
    "phut": 16,
    "phuongPhap": {
     "vi": "Phương pháp: luyện tập – thực hành. Kĩ thuật: chia nhóm, làm việc cá nhân, chữa bài trước lớp.",
     "en": "Methods: practice. Techniques: group work, individual work, correcting work in front of the class."
    },
    "mucTieu": {
     "vi": "Tính chi phí năng lượng bằng bảng tính; tìm kiếm thông tin tin cậy, làm sản phẩm số tuyên truyền; hiểu AI giúp phát hiện hao phí và đánh giá câu trả lời AI (NLa, NLc). Củng cố công thức hiệu suất, cách tính W_ci, W_tp, hiệu suất động cơ nhiệt; luyện đọc công thức bằng tiếng Anh.",
     "en": "Work out energy costs in a spreadsheet; search reliable sources and make a digital campaign product; see how AI finds waste and judge an AI answer. Practise the efficiency formulas, E_useful, E_total and heat engine efficiency; read a formula aloud in English."
    },
    "noiDung": {
     "vi": "Bảng tính sợi đốt 60 W – LED 8 W (9 kWh – 1,2 kWh; tiết kiệm 15 600 đ/tháng, giá minh hoạ); hình so sánh dòng năng lượng hai loại đèn; cách tìm kiếm thông minh; mô hình AI cho máy bơm; câu trả lời AI cài 2 lỗi. 8 hộp: khái niệm hiệu suất, 1 600 J, 500 J, nguyên nhân hao phí, H = 30%, việc làm ở nhà, đọc công thức tiếng Anh, hộp may mắn.",
     "en": "The 60 W filament vs 8 W LED spreadsheet (9 kWh vs 1.2 kWh; 15 600 VND saved per month, sample price); the energy flow figure for the two lamps; smart searching; an AI model for a water pump; an AI answer with 2 mistakes. 8 boxes: the definition, 1 600 J, 500 J, causes of waste, H = 30%, actions at home, reading the formula in English, a lucky box."
    },
    "sanPham": {
     "vi": "Bảng tính của nhóm; kế hoạch sản phẩm tuyên truyền (nộp Padlet ở nhà); ý tưởng giải pháp AI theo 3 bước; 2 lỗi của câu trả lời AI. Câu trả lời của các đội; bảng điểm.",
     "en": "Group spreadsheets; a plan for the campaign product (posted on Padlet at home); a 3-step AI idea; the 2 AI mistakes. Team answers; the score board."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV hướng dẫn gõ công thức bảng tính (slide 16); hướng dẫn tìm kiếm, giao sản phẩm tuyên truyền làm ở nhà (slide 17, 4 phút); giới thiệu mô hình AI, giao nhóm đề xuất giải pháp và tìm lỗi câu trả lời AI (slide 18). GV nêu luật chơi: mỗi đội chọn một hộp, trả lời trong 20 giây (slide 19, 4 phút).",
      "en": "T shows how to type the spreadsheet formula (slide 16); T guides the online search and gives the energy-saving campaign product as homework (slide 17, 4 minutes); T introduces the AI model and asks groups to suggest solutions and find the mistakes in the AI answer (slide 18). T explains the rules: each team chooses a box and answers within 20 seconds (slide 19, 4 minutes).",
      "noi": [
       [
        "Type the formulas into cells C2 and D2, then copy them down.",
        "Gõ công thức vào ô C2 và D2 rồi sao chép xuống."
       ],
       [
        "Read the AI answer carefully. Find two mistakes.",
        "Đọc kĩ câu trả lời của AI. Tìm hai lỗi."
       ],
       [
        "Each team chooses a box. You have twenty seconds to answer.",
        "Mỗi đội chọn một hộp. Các em có 20 giây để trả lời."
       ]
      ]
     },
     "thucHien": {
      "vi": "Nhóm gõ bảng tính trên điện thoại, đổi giá điện theo hoá đơn; thử từ khoá tìm kiếm; thảo luận giải pháp AI, tìm 2 lỗi. Các đội chọn hộp, thảo luận nhanh và trả lời.",
      "en": "Groups build the spreadsheet on a phone and change the electricity price to match their bill; they try search keywords; they discuss the AI solutions and find 2 mistakes. The teams choose a box, discuss quickly and answer.",
      "noi": [
       [
        "Discuss with your group, then share with the class.",
        "Thảo luận trong nhóm rồi chia sẻ với cả lớp."
       ],
       [
        "You have twenty seconds to discuss with your team.",
        "Các em có 20 giây để bàn với đội."
       ]
      ]
     },
     "baoCao": {
      "vi": "Nhóm báo cáo số tiền tiết kiệm một năm với 10 bóng LED; nêu giải pháp AI và các lỗi tìm được. Đại diện đội trả lời; đội khác bổ sung nếu sai.",
      "en": "Groups report how much money 10 LED bulbs save in a year; they present the AI solutions and the mistakes they found. A representative of the team answers; another team corrects a wrong answer.",
      "noi": [
       [
        "How much money can we save in one year?",
        "Một năm chúng ta tiết kiệm được bao nhiêu tiền?"
       ],
       [
        "Is that right? Can another team help?",
        "Đúng chưa? Đội khác giúp được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt: hiệu suất cao giúp tiết kiệm tiền và bảo vệ môi trường; số liệu phải có nguồn tin cậy; AI chỉ giảm hao phí, không tạo ra năng lượng và bản thân cũng tiêu tốn điện. GV chốt đáp án từng hộp, cộng điểm, nhắc lại W_tp = W_ci / H.",
      "en": "T concludes: high efficiency saves money and protects the environment; data must come from reliable sources; AI can only reduce waste – it does not create energy and it uses electricity itself. T confirms the answer to each box, gives points and recalls E_total = E_useful / H.",
      "noi": [
       [
        "AI can help us reduce wasted energy, but it cannot create energy.",
        "AI giúp giảm năng lượng hao phí nhưng không tạo ra năng lượng."
       ],
       [
        "Remember: the total energy equals the useful energy divided by the efficiency.",
        "Nhớ rằng: năng lượng toàn phần bằng năng lượng có ích chia cho hiệu suất."
       ]
      ]
     }
    }
   },
   {
    "ten": {
     "vi": "Hoạt động 4. Vận dụng: dùng năng lượng hiệu quả (13 phút)",
     "en": "Activity 4. Application: using energy efficiently (13 min)"
    },
    "slide": [
     20,
     24
    ],
    "tiet": 2,
    "phut": 13,
    "phuongPhap": {
     "vi": "Phương pháp: dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà). Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi.",
     "en": "Methods: task-based learning (learning product done at home). Techniques: task assignment, pair discussion."
    },
    "mucTieu": {
     "vi": "Đề xuất biện pháp cụ thể nâng cao hiệu suất thiết bị dùng hằng ngày; có ý thức tiết kiệm năng lượng. Hệ thống thuật ngữ Anh – Việt và kiến thức chính của bài; giao nhiệm vụ về nhà.",
     "en": "Suggest practical ways to make everyday devices more efficient; save energy. Review the English–Vietnamese terms and the key ideas; set homework."
    },
    "noiDung": {
     "vi": "Giảm ma sát, giảm toả nhiệt vô ích, chọn thiết bị hiệu suất cao, dùng đúng cách; hình xe đạp; câu hỏi nhanh tủ lạnh. Ghép thẻ 8 thuật ngữ; đúng/sai 6 câu (phần thêm); ghi nhớ W_tp = W_ci + W_hp, H = W_ci / W_tp, H = A / Q; bài tập tấm ván (H = 75%); đọc trước Bài 28.",
     "en": "Less friction, less useless heating, efficient devices, good habits; the bike figure; the fridge question. Matching 8 terms; 6 true/false statements (extra); the key formulas; the plank problem (H = 75%); read Lesson 28."
    },
    "sanPham": {
     "vi": "Mẹo tiết kiệm năng lượng của từng cặp; đáp án câu hỏi tủ lạnh. Kết quả ghép thẻ, thẻ Đúng/Sai; nhiệm vụ về nhà ghi trong vở.",
     "en": "An energy-saving tip from each pair; the fridge answer. Matching results, TRUE/FALSE cards; homework in notebooks."
    },
    "toChuc": {
     "chuyenGiao": {
      "vi": "GV chiếu các biện pháp và hình xe đạp, giao câu hỏi tủ lạnh và yêu cầu mỗi cặp nêu một mẹo (slide 20). GV tổ chức ghép thẻ để kiểm tra nhanh từ khoá của bảng từ vựng (slide 21), đúng/sai nếu còn giờ (slide 22 – phần thêm); chiếu tổng kết và nhiệm vụ về nhà (slide 23–24).",
      "en": "T shows the ways to improve efficiency and the bicycle diagram, gives the refrigerator question and asks each pair to suggest one tip (slide 20). T runs the card-matching game as a quick check of the key words from the vocabulary list (slide 21), the true-or-false game if there is time (slide 22 – extra), and shows the summary and homework (slides 23–24).",
      "noi": [
       [
        "How can we make a bicycle more efficient?",
        "Làm sao để xe đạp có hiệu suất cao hơn?"
       ],
       [
        "Work in pairs. Suggest one energy-saving tip for your home.",
        "Làm theo cặp. Đề xuất một mẹo tiết kiệm năng lượng cho gia đình."
       ],
       [
        "Let's check the new words. Come to the board and match the cards.",
        "Cùng kiểm tra từ mới. Em lên bảng ghép các thẻ."
       ]
      ]
     },
     "thucHien": {
      "vi": "Học sinh thảo luận cặp, liên hệ thiết bị ở nhà. Mỗi đội cử một bạn ghép thẻ; cả lớp giơ thẻ Đúng/Sai; học sinh ghi nhiệm vụ.",
      "en": "Ss discuss in pairs and think about the devices at home. Each team sends a student to match the cards; the class shows TRUE/FALSE cards; Ss write down the homework.",
      "noi": [
       [
        "Think about the devices in your house.",
        "Nghĩ về các thiết bị trong nhà em."
       ],
       [
        "Read the English word aloud before you match it.",
        "Đọc to từ tiếng Anh trước khi ghép."
       ]
      ]
     },
     "baoCao": {
      "vi": "2–3 cặp nêu mẹo; lớp chọn đáp án câu hỏi nhanh. Học sinh đọc to thuật ngữ, sửa câu sai; trả lời hai câu hỏi tổng kết.",
      "en": "2–3 pairs share their tips; the class chooses the answer to the quick question. Ss read the terms aloud and correct the false statements; they answer the two summary questions.",
      "noi": [
       [
        "Use this sentence: “We can reduce wasted energy by …”.",
        "Dùng mẫu câu: “Chúng ta có thể giảm năng lượng hao phí bằng cách …”."
       ],
       [
        "Why is it false? Can you correct it?",
        "Vì sao sai? Em sửa lại cho đúng được không?"
       ]
      ]
     },
     "ketLuan": {
      "vi": "GV chốt các biện pháp; giao câu 3 và mục “Em có thể” trang 108 SGK làm ở nhà. GV chốt: hiệu suất luôn nhỏ hơn 100%, nâng cao hiệu suất bằng cách giảm hao phí; nhắc hoàn thành bảng tính chi phí điện và sản phẩm tuyên truyền (slide 16–17).",
      "en": "T sums up the ways to improve efficiency; T gives question 3 and the “You can” task on page 108 of the textbook as homework. T concludes: efficiency is always less than 100%, and we improve it by reducing wasted energy; T reminds Ss to finish the electricity cost spreadsheet and the campaign product (slides 16–17).",
      "noi": [
       [
        "To improve efficiency, we reduce wasted energy, for example by reducing friction.",
        "Để nâng cao hiệu suất, ta giảm hao phí, ví dụ giảm ma sát."
       ],
       [
        "To sum up, efficiency tells us how much of the input energy is useful.",
        "Tóm lại, hiệu suất cho biết bao nhiêu phần năng lượng toàn phần là có ích."
       ],
       [
        "For homework, finish your spreadsheet and your poster. See you next time.",
        "Về nhà hoàn thành bảng tính và áp phích. Hẹn gặp lại."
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
    "vi": "Chương IV. Năng lượng, công, công suất",
    "en": "Chapter 4. Energy, work and power"
   },
   "tieu": {
    "vi": "Bài 27. Hiệu suất",
    "en": "Lesson 27. Efficiency"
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
      "vi": "Thời lượng: 2 tiết · Tuần 26 (theo kế hoạch giáo dục)",
      "en": "Time: 2 periods · Week 26 (teaching plan)"
     }
    }
   ],
   "giang": [
    [
     "Good morning, class. Please sit down.",
     "Chào cả lớp. Các em ngồi xuống."
    ],
    [
     "No machine can turn all of its energy into useful energy.",
     "Không có máy nào biến toàn bộ năng lượng thành năng lượng có ích."
    ],
    [
     "Today we learn how to measure how good a machine is: its efficiency.",
     "Hôm nay chúng ta học cách đo một cái máy tốt đến đâu: hiệu suất của nó."
    ]
   ],
   "lenh": [
    [
     "Open your textbooks to Lesson 27, please.",
     "Các em mở sách đến Bài 27."
    ],
    [
     "Take out your notebooks and a calculator.",
     "Các em lấy vở và máy tính cầm tay ra."
    ]
   ],
   "tu": [
    [
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ],
    [
     "useful energy",
     "/ˈjuːsfl ˈenədʒi/",
     "năng lượng có ích"
    ],
    [
     "wasted energy",
     "/ˈweɪstɪd ˈenədʒi/",
     "năng lượng hao phí"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): nêu và giải quyết vấn đề, trực quan · Kĩ thuật: đặt câu hỏi, suy nghĩ – cặp đôi – chia sẻ. — Bài 2 tiết (Phụ lục III: tuần 26). Tiết 1: từ vựng, khởi động hộp quà ôn Bài 26, câu hỏi thuỷ điện, I. Năng lượng có ích và hao phí, II. Hiệu suất, bảng hiệu suất thiết bị (slide 1–11). Tiết 2: ví dụ cần cẩu – máy bơm, góc thí nghiệm (mô phỏng PhET, video động cơ nâng vật), bài em bé chơi cầu trượt, câu 1–2 SGK, chi phí năng lượng, hoạt động năng lực số và AI, luyện tập, vận dụng, củng cố (slide 12–23). Nếu thiếu giờ: sản phẩm tuyên truyền (slide 17) giao về nhà; slide 13 (thí nghiệm) và slide 22 là phần thêm. Tiến trình bám theo PowerPoint của thầy."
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
       "vi": "Phát biểu được định nghĩa và nêu được ý nghĩa vật lí của hiệu suất trong đời sống và kĩ thuật.",
       "en": "State the definition of efficiency and explain what it means in daily life and in engineering."
      },
      {
       "vi": "Nhận diện được các nguồn gây hao phí năng lượng trong hệ thống thực tế: ma sát, toả nhiệt.",
       "en": "Name the causes of wasted energy in real systems: friction and heating."
      }
     ],
     "so": true
    },
    {
     "p": {
      "vi": "**Năng lực**: tính hiệu suất của thiết bị điện và hệ cơ học (ròng rọc, động cơ) từ số liệu thực tế; giải bài toán tối ưu năng lượng, chi phí năng lượng; phân tích, đánh giá hệ cơ học qua hiệu suất; đề xuất biện pháp nâng cao hiệu suất để tiết kiệm năng lượng.",
      "en": "**Skills**: work out the efficiency of electrical devices and mechanical systems (pulleys, motors) from real data; solve problems on saving energy and energy costs; judge mechanical systems by their efficiency; suggest ways to improve efficiency and save energy."
     }
    },
    {
     "p": {
      "vi": "**Phẩm chất**: trách nhiệm bảo vệ môi trường, giảm lãng phí tài nguyên, ứng phó biến đổi khí hậu; chăm chỉ tìm hiểu công nghệ hiệu suất cao; khách quan, tỉ mỉ khi xử lí số liệu.",
      "en": "**Attitudes**: take responsibility for the environment, waste less and act on climate change; learn about high-efficiency technology; be objective and careful with data."
     }
    }
   ],
   "giang": [
    [
     "Here are our objectives for today.",
     "Đây là mục tiêu của bài hôm nay."
    ],
    [
     "We will learn the formula for efficiency and use it for real machines.",
     "Chúng ta sẽ học công thức hiệu suất và dùng nó cho máy móc thật."
    ],
    [
     "We will also learn how to save energy and money at home.",
     "Chúng ta cũng học cách tiết kiệm năng lượng và tiền ở nhà."
    ]
   ],
   "hoiGV": [
    [
     "Which uses less electricity for the same light: an LED or an old filament bulb?",
     "Cùng độ sáng, đèn LED hay bóng dây tóc tốn ít điện hơn?",
     "An LED (đèn LED)."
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
     "friction",
     "/ˈfrɪkʃn/",
     "ma sát"
    ],
    [
     "heating",
     "/ˈhiːtɪŋ/",
     "sự toả nhiệt"
    ],
    [
     "pulley",
     "/ˈpʊli/",
     "ròng rọc"
    ]
   ],
   "meo": "Mục tiêu rút gọn từ “Yêu cầu cần đạt” của Phụ lục I (kiến thức – năng lực – phẩm chất), giữ đúng ý, không thêm."
  },
  {
   "phut": 2,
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
         "vi": "3.1.NC1a",
         "en": "3.1.NC1a"
        },
        {
         "vi": "Áp dụng được các cách tạo và chỉnh sửa nội dung ở các định dạng khác nhau. Cụ thể trong bài: HS tạo và chỉnh sửa một infographic về hiệu suất của một số thiết bị và cách sử dụng hiệu quả (Hoạt động 4, làm tại nhà). Minh chứng: bản infographic có số liệu, ghi nguồn và bản nháp trước khi sửa.",
         "en": "Create and edit content in different formats."
        }
       ],
       [
        {
         "vi": "AI · NLa",
         "en": "AI · NLa"
        },
        {
         "vi": "Đề xuất (trên lí thuyết) giải pháp AI tối ưu hiệu suất máy móc, giảm lãng phí tài nguyên, vì an sinh xã hội.",
         "en": "Suggest (in theory) an AI solution that makes machines more efficient and wastes fewer resources, for the good of society."
        }
       ],
       [
        {
         "vi": "NLc",
         "en": "NLc"
        },
        {
         "vi": "Đánh giá tính hiệu quả và bền vững của công nghệ hiện đại có thuật toán AI giúp nâng cao hiệu suất.",
         "en": "Judge how effective and sustainable modern technology with AI algorithms is at improving efficiency."
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Today you will search for information, use a spreadsheet and think about AI.",
     "Hôm nay các em sẽ tìm kiếm thông tin, dùng bảng tính và suy nghĩ về AI."
    ],
    [
     "AI can help find where energy is wasted. But AI also uses energy.",
     "AI có thể giúp tìm chỗ năng lượng bị lãng phí. Nhưng AI cũng tiêu tốn năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "Have you seen an energy label on a fridge or an air conditioner?",
     "Em đã thấy nhãn năng lượng trên tủ lạnh hay máy điều hoà chưa?",
     "Yes – the label with stars (nhãn có các ngôi sao)."
    ]
   ],
   "lenh": [
    [
     "Each group, prepare one phone with a spreadsheet app.",
     "Mỗi nhóm chuẩn bị một điện thoại có ứng dụng bảng tính."
    ]
   ],
   "tu": [
    [
     "energy label",
     "/ˈenədʒi ˈleɪbl/",
     "nhãn năng lượng"
    ],
    [
     "sustainable",
     "/səˈsteɪnəbl/",
     "bền vững"
    ],
    [
     "infographic",
     "/ˌɪnfəʊˈɡræfɪk/",
     "đồ hoạ thông tin"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 3.1.NC1a (bảng chỉ ghi mã này). Thực hiện ở slide 16 (bảng tính chi phí), slide 17 (tìm kiếm, sản phẩm tuyên truyền), slide 18 (AI)."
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
        "efficiency",
        "hiệu suất",
        "The efficiency of a machine is the ratio of its useful energy output to its total energy input."
       ],
       [
        "useful energy (output)",
        "năng lượng có ích",
        "The useful energy output of a machine is the part of the input energy that actually does the intended job."
       ],
       [
        "total energy input",
        "năng lượng toàn phần",
        "The total energy input is all of the energy supplied to a machine, whether or not it is used usefully."
       ],
       [
        "wasted energy (energy loss)",
        "năng lượng hao phí",
        "Wasted energy is the part of the input energy that does not appear as useful output, usually because it is dissipated as heat."
       ],
       [
        "to dissipate (energy)",
        "tiêu tán, hao phí (năng lượng)",
        "In every real machine, some energy is dissipated as thermal energy because of friction."
       ],
       [
        "friction",
        "ma sát",
        "Friction between moving parts is one of the main reasons a machine cannot be 100% efficient."
       ],
       [
        "thermal energy (heat)",
        "nhiệt năng",
        "Most of the wasted energy in a machine is converted into thermal energy, which warms the machine and its surroundings."
       ],
       [
        "ideal machine",
        "máy lí tưởng",
        "An ideal machine would have an efficiency of 100%, with no energy dissipated as heat; no real machine achieves this."
       ],
       [
        "percentage",
        "phần trăm",
        "Efficiency is usually expressed as a percentage rather than as a decimal fraction."
       ],
       [
        "to convert (energy) into another form",
        "biến đổi (năng lượng) sang dạng khác",
        "As energy passes through a machine, part of it is converted into a useful form and part of it is converted into heat."
       ]
      ]
     }
    },
    {
     "ghiNho": [
      {
       "vi": "Mẫu câu: “Hiệu suất của động cơ là 80 phần trăm.”",
       "en": "Useful language: “The efficiency of the motor is 80 percent.”"
      },
      {
       "vi": "Mẫu câu: “Năng lượng toàn phần bằng năng lượng có ích cộng năng lượng hao phí.”",
       "en": "Useful language: “The total energy input equals the useful energy output plus the wasted energy.”"
      },
      {
       "vi": "Mẫu câu: “Phần lớn năng lượng hao phí bị tiêu tán thành nhiệt do ma sát.”",
       "en": "Useful language: “Most of the wasted energy is dissipated as heat because of friction.”"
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
     "Listen and repeat: efficiency, dissipate, percentage.",
     "Nghe và nhắc lại: efficiency, dissipate, percentage."
    ],
    [
     "You don't have to learn them by heart now. The list stays on the screen and on your desk for the whole lesson.",
     "Các em chưa cần học thuộc. Bảng từ sẽ ở trên màn hình và trên bàn suốt tiết học."
    ]
   ],
   "hoiGV": [
    [
     "Which word means “hiệu suất”?",
     "Từ nào có nghĩa là “hiệu suất”?",
     "Efficiency."
    ],
    [
     "Can a real machine be 100% efficient?",
     "Máy thật có đạt hiệu suất 100% được không?",
     "No, only an ideal machine (không, chỉ máy lí tưởng)."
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
     "efficiency",
     "/ɪˈfɪʃnsi/",
     "hiệu suất"
    ],
    [
     "dissipate",
     "/ˈdɪsɪpeɪt/",
     "tiêu tán, hao phí"
    ],
    [
     "percentage",
     "/pəˈsentɪdʒ/",
     "phần trăm"
    ],
    [
     "thermal energy",
     "/ˈθɜːml ˈenədʒi/",
     "nhiệt năng"
    ]
   ],
   "meo": "Theo tài liệu tập huấn của Bộ GD&ĐT: phát phiếu từ vựng (Phụ lục 2 của KHBD, nút “Phiếu cho học sinh”) đầu bài, học sinh đọc thầm cột Word in context, GV đọc mẫu 2–3 từ khó phát âm (efficiency, dissipate, percentage); không dịch cả bảng, không bắt học thuộc. Để bảng từ trên bàn suốt tiết; cuối bài kiểm tra nhanh 3–5 từ bằng trò chơi ghép thẻ (slide 21: efficiency, useful energy, wasted energy, total energy input, friction). Lớp đã quen: che cột Nghĩa, cho học sinh đoán nghĩa từ câu. Từ khoá lấy đúng bảng từ vựng Lesson 20 (Tập 1 – Lớp 10) để cả tổ dùng thống nhất."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Bao nhiêu phần động năng của nước thành điện?",
    "en": "Period 1 · Activity 1. Warm-up: how much of the water's kinetic energy becomes electricity?"
   },
   "tieu": {
    "vi": "Trò chơi: Hộp quà may mắn (ôn Bài 26)",
    "en": "Game: Lucky boxes (review Lesson 26)"
   },
   "khoi": [
    {
     "troChoi": {
      "loai": "hopQua",
      "o": [
       {
        "cau": {
         "vi": "Một vật được thả rơi tự do. Trong quá trình rơi:",
         "en": "An object is dropped. While it falls:"
        },
        "chon": [
         "động năng không đổi / KE stays the same",
         "thế năng không đổi / PE stays the same",
         "tổng động năng và thế năng không đổi / KE + PE stays the same",
         "tổng động năng và thế năng luôn thay đổi / KE + PE keeps changing"
        ],
        "dung": 2,
        "dap": {
         "vi": "Chỉ có trọng lực nên cơ năng bảo toàn.",
         "en": "Only gravity acts, so mechanical energy is conserved."
        }
       },
       {
        "cau": {
         "vi": "Trong quá trình dao động của con lắc đơn, tại vị trí cân bằng:",
         "en": "As a simple pendulum swings, at the equilibrium position:"
        },
        "chon": [
         "động năng cực đại / KE is maximum",
         "thế năng cực đại / PE is maximum",
         "cơ năng bằng không / mechanical energy is zero",
         "thế năng bằng động năng / PE equals KE"
        ],
        "dung": 0,
        "dap": {
         "vi": "Vị trí cân bằng thấp nhất: W_t nhỏ nhất, W_đ lớn nhất.",
         "en": "The equilibrium position is the lowest point: smallest PE, largest KE."
        }
       },
       {
        "cau": {
         "vi": "Cơ năng của vật 2 kg rơi từ độ cao 5 m xuống mặt đất (g = 10 m/s², mốc tại mặt đất) là",
         "en": "The mechanical energy of a 2 kg object falling from 5 m to the ground (g = 10 m/s², ground as reference) is"
        },
        "chon": [
         "10 J",
         "100 J",
         "5 J",
         "50 J"
        ],
        "dung": 1,
        "dap": {
         "vi": "W = mgh = 2 · 10 · 5 = 100 J.",
         "en": "W = mgh = 2 × 10 × 5 = 100 J."
        }
       },
       {
        "qua": {
         "vi": "Chúc bạn may mắn lần sau! (Không có điểm – mời đội khác chọn.)",
         "en": "Better luck next time! (No points – the next team chooses.)"
        }
       },
       {
        "cau": {
         "vi": "Vật rơi tự do từ độ cao 10 m so với mặt đất, bỏ qua ma sát. Ở độ cao nào động năng bằng thế năng?",
         "en": "An object falls from 10 m above the ground, no friction. At what height does KE equal PE?"
        },
        "chon": [
         "5 m",
         "20 m",
         "2,5 m / 2.5 m",
         "4 m"
        ],
        "dung": 0,
        "dap": {
         "vi": "W = 2W_t → h = 10 / 2 = 5 m.",
         "en": "W = 2E_p → h = 10 / 2 = 5 m."
        }
       },
       {
        "cau": {
         "vi": "Vì sao vận động viên nhảy sào nhảy được hơn 6 m, còn vận động viên nhảy cao chỉ hơn 2 m?",
         "en": "Why can a pole vaulter jump over 6 m, but a high jumper only just over 2 m?"
        },
        "dap": {
         "vi": "Cây sào đàn hồi tích động năng chạy đà thành thế năng đàn hồi rồi trả lại, đưa người lên cao – nguồn năng lượng lớn hơn nhiều.",
         "en": "The elastic pole stores the runner's kinetic energy as elastic potential energy and gives it back – much more energy to lift the vaulter."
        }
       }
      ]
     }
    }
   ],
   "giang": [
    [
     "Let's start with a game. Choose a box and answer the question.",
     "Bắt đầu bằng một trò chơi. Chọn một hộp và trả lời câu hỏi."
    ],
    [
     "The questions are about Lesson 26: mechanical energy.",
     "Các câu hỏi về Bài 26: cơ năng."
    ]
   ],
   "hoiGV": [
    [
     "Which box do you choose?",
     "Em chọn hộp số mấy?",
     ""
    ]
   ],
   "lenh": [
    [
     "Raise your hand to choose a box.",
     "Giơ tay để chọn hộp."
    ]
   ],
   "tu": [
    [
     "lucky box",
     "/ˈlʌki bɒks/",
     "hộp quà may mắn"
    ],
    [
     "equilibrium position",
     "/ˌiːkwɪˈlɪbriəm pəˈzɪʃn/",
     "vị trí cân bằng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, trò “Hộp quà may mắn” (5 câu ôn Bài 26; phần quà: cộng 1 điểm, tràng pháo tay, 9 điểm, chúc may mắn lần sau, cộng 2 điểm). Đã sửa đáp án câu 2: PowerPoint ghi C (cơ năng bằng không) – sai, đúng là động năng cực đại. Đã tính lại: 100 J; 5 m. Rà soát theo tài liệu tập huấn (13/12/2026): hộp quà giảm 6 → 4 phút (mở khoảng 4 hộp) để dành 4 phút cho slide từ vựng (slide 4); hộp quà bí mật ở tiết 2 giảm 5 → 4 phút để tiết 2 không quá 45 phút."
  },
  {
   "phut": 3,
   "hd": {
    "vi": "Tiết 1 · HĐ1. Bao nhiêu phần động năng của nước thành điện?",
    "en": "Period 1 · Activity 1. Warm-up: how much of the water's kinetic energy becomes electricity?"
   },
   "tieu": {
    "vi": "Nhà máy thuỷ điện biến bao nhiêu phần năng lượng của nước thành điện năng?",
    "en": "How much of the water's energy does a hydroelectric plant turn into electricity?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Nước từ hồ chảy xuống làm quay tuabin, tuabin quay máy phát điện. Theo em, toàn bộ năng lượng của nước có biến hết thành điện năng không?",
      "en": "Water from the lake flows down and turns a turbine; the turbine turns a generator. Does all of the water's energy become electrical energy?"
     }
    },
    {
     "hoi": {
      "cau": {
       "vi": "Phát biểu nào đúng?",
       "en": "Which statement is correct?"
      },
      "chon": [
       {
        "vi": "Chỉ một phần năng lượng thành điện năng; phần còn lại bị hao phí (ma sát, toả nhiệt, âm thanh)",
        "en": "Only part of the energy becomes electrical energy; the rest is wasted (friction, heating, sound)"
       },
       {
        "vi": "100% năng lượng của nước thành điện năng",
        "en": "100% of the water's energy becomes electrical energy"
       },
       {
        "vi": "Điện năng tạo ra lớn hơn năng lượng của nước",
        "en": "The electrical energy is more than the water's energy"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Trong mọi quá trình chuyển hoá luôn có một phần năng lượng bị hao phí. Để so sánh, ta dùng đại lượng **hiệu suất**.",
       "en": "In every energy change, some energy is always wasted. To compare machines, we use **efficiency**."
      }
     }
    }
   ],
   "giang": [
    [
     "Water turns the turbine, and the turbine turns the generator.",
     "Nước làm quay tuabin, tuabin làm quay máy phát."
    ],
    [
     "Some energy is always lost as heat and sound.",
     "Luôn có một phần năng lượng mất đi dưới dạng nhiệt và âm thanh."
    ],
    [
     "How much is useful? That is today's question.",
     "Bao nhiêu là có ích? Đó là câu hỏi của hôm nay."
    ]
   ],
   "hoiGV": [
    [
     "Where is energy wasted in a hydroelectric plant?",
     "Năng lượng bị hao phí ở đâu trong nhà máy thuỷ điện?",
     "Friction in the turbine and generator, heating of wires, sound (ma sát, dây dẫn nóng, âm thanh)."
    ]
   ],
   "lenh": [
    [
     "Make a guess and write it down.",
     "Đoán một con số và ghi lại."
    ]
   ],
   "tu": [
    [
     "turbine",
     "/ˈtɜːbaɪn/",
     "tuabin"
    ],
    [
     "generator",
     "/ˈdʒenəreɪtə(r)/",
     "máy phát điện"
    ],
    [
     "hydroelectric plant",
     "/ˌhaɪdrəʊɪˈlektrɪk plɑːnt/",
     "nhà máy thuỷ điện"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide câu hỏi “bao nhiêu phần trăm động năng chuyển hoá thành điện năng ở các nhà máy thuỷ điện?” (PowerPoint ghi khoảng 60–70%). Tài liệu kĩ thuật thường nêu hiệu suất tuabin – máy phát thuỷ điện hiện đại khoảng 80–90%, nên slide không chốt con số; thầy/cô chọn số liệu theo SGK khi dạy."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng có ích và năng lượng hao phí",
    "en": "Period 1 · Activity 2.1. Useful energy and wasted energy"
   },
   "tieu": {
    "vi": "I. Năng lượng có ích và năng lượng hao phí",
    "en": "I. Useful energy and wasted energy"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Năng lượng có ích W_ci:** phần năng lượng chuyển thành dạng ta mong muốn.",
          "en": "**Useful energy (E_useful):** the energy that changes into the form we want."
         },
         {
          "vi": "**Năng lượng hao phí W_hp:** phần còn lại, chủ yếu thành nhiệt năng (ma sát, dây dẫn nóng), âm thanh…",
          "en": "**Wasted energy (E_wasted):** the rest, mostly thermal energy (friction, hot wires), sound…"
         },
         {
          "vi": "Bảo toàn năng lượng: **W_tp = W_ci + W_hp**.",
          "en": "Conservation of energy: **E_total = E_useful + E_wasted**."
         }
        ]
       },
       {
        "ghiNho": [
         {
          "vi": "Trong quá trình chuyển hoá từ dạng năng lượng này sang dạng khác luôn có một phần năng lượng bị hao phí.",
          "en": "When energy changes from one form to another, part of it is always wasted."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai27/dong-nang-luong.svg",
        "w": 520,
        "h": 430,
        "alt": "Động cơ điện nhận 100 J điện năng, cho 80 J cơ năng có ích, 20 J hao phí",
        "chu": {
         "vi": "Động cơ điện: 100 J vào → 80 J có ích + 20 J hao phí.",
         "en": "An electric motor: 100 J in → 80 J useful + 20 J wasted."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Useful energy is the energy we want. Wasted energy is the energy we don't want.",
     "Năng lượng có ích là phần ta muốn. Năng lượng hao phí là phần ta không muốn."
    ],
    [
     "The total energy in equals useful energy plus wasted energy.",
     "Năng lượng toàn phần bằng năng lượng có ích cộng năng lượng hao phí."
    ],
    [
     "Most wasted energy becomes heat.",
     "Phần lớn năng lượng hao phí thành nhiệt."
    ]
   ],
   "hoiGV": [
    [
     "Why does a phone charger get warm?",
     "Vì sao cục sạc điện thoại ấm lên?",
     "Part of the electrical energy becomes heat – wasted energy (một phần điện năng thành nhiệt – hao phí)."
    ],
    [
     "In the diagram, how much energy is wasted?",
     "Trong hình, bao nhiêu năng lượng bị hao phí?",
     "20 J."
    ]
   ],
   "lenh": [
    [
     "Look at the diagram. Find the useful energy and the wasted energy.",
     "Nhìn hình. Tìm năng lượng có ích và năng lượng hao phí."
    ]
   ],
   "tu": [
    [
     "total energy input",
     "/ˈtəʊtl ˈenədʒi ˈɪnpʊt/",
     "năng lượng toàn phần"
    ],
    [
     "electric motor",
     "/ɪˈlektrɪk ˈməʊtə(r)/",
     "động cơ điện"
    ],
    [
     "noise",
     "/nɔɪz/",
     "tiếng ồn"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan, dạy học hợp tác theo nhóm · Kĩ thuật: chia nhóm, đặt câu hỏi. — Theo PowerPoint của thầy, mục I “Năng lượng có ích – năng lượng hao phí” và câu kết “Trong quá trình chuyển từ dạng năng lượng này sang dạng năng lượng khác luôn có một phần năng lượng bị hao phí”. Hình động cơ điện lấy từ trang bài học (số liệu minh hoạ 80%); bản copy song ngữ vl10-bai27/dong-nang-luong.svg (bản gốc lỗi chỉ số dưới khi hiển thị)."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng có ích và năng lượng hao phí",
    "en": "Period 1 · Activity 2.1. Useful energy and wasted energy"
   },
   "tieu": {
    "vi": "Thảo luận: Sự chuyển hoá năng lượng trong các thiết bị",
    "en": "Discussion: Energy changes in devices"
   },
   "khoi": [
    {
     "bang": {
      "dau": [
       {
        "vi": "Thiết bị",
        "en": "Device"
       },
       {
        "vi": "Sự chuyển hoá",
        "en": "Energy change"
       },
       {
        "vi": "Có ích",
        "en": "Useful"
       },
       {
        "vi": "Hao phí",
        "en": "Wasted"
       }
      ],
      "hang": [
       [
        {
         "vi": "Ô tô chạy xăng",
         "en": "Petrol car"
        },
        {
         "vi": "Hoá năng → cơ năng + nhiệt năng, âm thanh",
         "en": "Chemical → mechanical + thermal, sound"
        },
        {
         "vi": "Cơ năng (xe chạy)",
         "en": "Mechanical (the car moves)"
        },
        {
         "vi": "Nhiệt năng, âm thanh",
         "en": "Thermal, sound"
        }
       ],
       [
        {
         "vi": "Quạt điện",
         "en": "Electric fan"
        },
        {
         "vi": "Điện năng → động năng cánh quạt + nhiệt năng",
         "en": "Electrical → KE of the blades + thermal"
        },
        {
         "vi": "Động năng",
         "en": "Kinetic"
        },
        {
         "vi": "Nhiệt năng, âm thanh",
         "en": "Thermal, sound"
        }
       ],
       [
        {
         "vi": "Acquy khi nạp điện",
         "en": "Charging a battery"
        },
        {
         "vi": "Điện năng → hoá năng + nhiệt năng",
         "en": "Electrical → chemical + thermal"
        },
        {
         "vi": "Hoá năng",
         "en": "Chemical"
        },
        {
         "vi": "Nhiệt năng",
         "en": "Thermal"
        }
       ],
       [
        {
         "vi": "Acquy khi phóng điện",
         "en": "Using a battery"
        },
        {
         "vi": "Hoá năng → điện năng + nhiệt năng",
         "en": "Chemical → electrical + thermal"
        },
        {
         "vi": "Điện năng",
         "en": "Electrical"
        },
        {
         "vi": "Nhiệt năng",
         "en": "Thermal"
        }
       ],
       [
        {
         "vi": "Ròng rọc kéo vật lên cao",
         "en": "Lifting a load with a pulley"
        },
        {
         "vi": "Công của lực kéo → thế năng của vật + nhiệt năng (ma sát)",
         "en": "Work of the pull → PE of the load + thermal (friction)"
        },
        {
         "vi": "Thế năng của vật",
         "en": "PE of the load"
        },
        {
         "vi": "Nhiệt năng",
         "en": "Thermal"
        }
       ],
       [
        {
         "vi": "Bếp từ đang hoạt động",
         "en": "Induction cooker"
        },
        {
         "vi": "Điện năng → nhiệt năng (nồi) + âm thanh",
         "en": "Electrical → thermal (in the pot) + sound"
        },
        {
         "vi": "Nhiệt làm nóng nồi, thức ăn",
         "en": "Heat in the pot and food"
        },
        {
         "vi": "Nhiệt toả ra môi trường, âm thanh",
         "en": "Heat to the room, sound"
        }
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Work in groups. Fill in the table for six devices.",
     "Làm việc nhóm. Điền bảng cho sáu thiết bị."
    ],
    [
     "For each device, say what energy goes in and what energy comes out.",
     "Với mỗi thiết bị, nói năng lượng nào vào và năng lượng nào ra."
    ],
    [
     "Notice: for a cooker, heat is useful energy.",
     "Chú ý: với bếp, nhiệt lại là năng lượng có ích."
    ]
   ],
   "hoiGV": [
    [
     "For which device is thermal energy useful?",
     "Thiết bị nào có nhiệt năng là năng lượng có ích?",
     "The induction cooker (bếp từ)."
    ],
    [
     "What is the useful energy when a pulley lifts a load?",
     "Khi dùng ròng rọc kéo vật lên, năng lượng có ích là gì?",
     "The potential energy of the load (thế năng của vật)."
    ]
   ],
   "lenh": [
    [
     "Work in groups of four. You have four minutes.",
     "Nhóm 4 bạn. Các em có bốn phút."
    ],
    [
     "Present your answers for two devices.",
     "Trình bày đáp án cho hai thiết bị."
    ]
   ],
   "tu": [
    [
     "chemical energy",
     "/ˈkemɪkl ˈenədʒi/",
     "hoá năng"
    ],
    [
     "electrical energy",
     "/ɪˈlektrɪkl ˈenədʒi/",
     "điện năng"
    ],
    [
     "battery",
     "/ˈbætri/",
     "acquy, pin"
    ],
    [
     "induction cooker",
     "/ɪnˈdʌkʃn ˈkʊkə(r)/",
     "bếp từ"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Thảo luận – hoạt động 1 PHT” (6 thiết bị). Đã sửa hai chỗ của bảng đáp án trong PowerPoint: ô tô chạy xăng ghi “điện năng → động năng” (đúng là hoá năng → cơ năng); ròng rọc ghi “có ích: động năng” (đúng là thế năng của vật được nâng). Có thể chiếu bảng trống trước, các nhóm điền vào phiếu học tập."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 1 · HĐ2.1. Năng lượng có ích và năng lượng hao phí",
    "en": "Period 1 · Activity 2.1. Useful energy and wasted energy"
   },
   "tieu": {
    "vi": "Ví dụ: Chơi thể thao – có ích hay hao phí?",
    "en": "Example: Playing sport – useful or wasted?"
   },
   "khoi": [
    {
     "ds": [
      {
       "vi": "**VD 1.** Khi chơi thể thao: hoá năng (thức ăn) → động năng, thế năng, nhiệt năng. Có ích: động năng, thế năng; hao phí: nhiệt năng.",
       "en": "**Example 1.** When you play sport: chemical energy (from food) → kinetic, potential and thermal energy. Useful: kinetic and potential; wasted: thermal."
      },
      {
       "vi": "**VD 2.** Chơi thể thao trong thời tiết lạnh: nhiệt năng cơ thể toả ra làm ấm cơ thể → có thể xem là **có ích**.",
       "en": "**Example 2.** Playing sport in cold weather: the body's heat keeps you warm → it can be **useful**."
      }
     ],
     "so": true
    },
    {
     "ghiNho": [
      {
       "vi": "Năng lượng nào là có ích hay hao phí mang tính **tương đối**, tuỳ mục đích và hoàn cảnh.",
       "en": "Whether energy is useful or wasted is **relative**: it depends on the purpose and the situation."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Với chiếc bàn là (bàn ủi) đang hoạt động, năng lượng có ích là",
       "en": "For an electric iron, the useful energy is"
      },
      "chon": [
       {
        "vi": "nhiệt năng",
        "en": "thermal energy"
       },
       {
        "vi": "động năng",
        "en": "kinetic energy"
       },
       {
        "vi": "quang năng",
        "en": "light energy"
       },
       {
        "vi": "hoá năng",
        "en": "chemical energy"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Bàn là dùng để làm nóng, nên nhiệt năng là có ích.",
       "en": "An iron is for heating, so thermal energy is useful."
      }
     }
    }
   ],
   "giang": [
    [
     "When you play football, your body gets hot. Usually this heat is wasted.",
     "Khi đá bóng, cơ thể nóng lên. Thường nhiệt này là hao phí."
    ],
    [
     "But on a cold day, the heat keeps you warm, so it is useful.",
     "Nhưng vào ngày lạnh, nhiệt giữ ấm cho em, nên nó có ích."
    ]
   ],
   "hoiGV": [
    [
     "Is the light from a fridge lamp useful or wasted?",
     "Ánh sáng đèn trong tủ lạnh là có ích hay hao phí?",
     "Useful – it helps you see the food; the heat from the lamp is wasted (có ích; nhiệt của đèn là hao phí)."
    ]
   ],
   "lenh": [
    [
     "Discuss with your partner for one minute.",
     "Thảo luận với bạn bên cạnh trong một phút."
    ]
   ],
   "tu": [
    [
     "relative",
     "/ˈrelətɪv/",
     "tương đối"
    ],
    [
     "purpose",
     "/ˈpɜːpəs/",
     "mục đích"
    ],
    [
     "electric iron",
     "/ɪˈlektrɪk ˈaɪən/",
     "bàn là điện"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “VD 1, VD 2” (chơi thể thao; thời tiết lạnh) và kết luận “việc xác định năng lượng nào là có ích hay hao phí mang tính chất tương đối tuỳ vào từng hoàn cảnh”."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Khái niệm và công thức hiệu suất",
    "en": "Period 1 · Activity 2.2. Efficiency: definition and formula"
   },
   "tieu": {
    "vi": "II. Hiệu suất: khái niệm và biểu thức",
    "en": "II. Efficiency: definition and formula"
   },
   "khoi": [
    {
     "p": {
      "vi": "**1. Khái niệm.** Hiệu suất là tỉ số giữa năng lượng có ích và năng lượng toàn phần.",
      "en": "**1. Definition.** Efficiency is the ratio of the useful energy to the total energy input."
     }
    },
    {
     "ghiNho": [
      {
       "vi": "**H = W_ci / W_tp · 100%** = P_ci / P_tp · 100% (cùng thời gian t)",
       "en": "**H = E_useful / E_total × 100%** = P_useful / P_total × 100% (in the same time t)"
      },
      {
       "vi": "**Động cơ nhiệt: H = A / Q** (A: công cơ học động cơ thực hiện, J; Q: nhiệt lượng động cơ nhận từ nhiên liệu đốt cháy, J)",
       "en": "**Heat engine: H = A / Q** (A: mechanical work done by the engine, J; Q: heat from the burnt fuel, J)"
      }
     ]
    },
    {
     "ds": [
      {
       "vi": "H không có đơn vị, thường tính theo %. Vì luôn có hao phí nên **H < 1 (H < 100%)**.",
       "en": "H has no unit; we usually give it in %. There is always some waste, so **H < 1 (H < 100%)**."
      },
      {
       "vi": "H càng lớn, thiết bị càng tiết kiệm năng lượng. Biết H và W_ci: W_tp = W_ci / H.",
       "en": "The larger H is, the less energy the device needs. If you know H and E_useful: E_total = E_useful / H."
      }
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Một động cơ nhận 500 J điện năng, sinh ra 400 J cơ năng. Hiệu suất của động cơ là",
       "en": "A motor takes in 500 J of electrical energy and gives out 400 J of mechanical energy. Its efficiency is"
      },
      "chon": [
       {
        "vi": "80%",
        "en": "80%"
       },
       {
        "vi": "125%",
        "en": "125%"
       },
       {
        "vi": "20%",
        "en": "20%"
       },
       {
        "vi": "90%",
        "en": "90%"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "H = 400 / 500 = 0,8 = 80%. Hao phí 100 J.",
       "en": "H = 400 / 500 = 0.8 = 80%. 100 J is wasted."
      }
     }
    }
   ],
   "giang": [
    [
     "Efficiency is useful energy divided by total energy.",
     "Hiệu suất bằng năng lượng có ích chia cho năng lượng toàn phần."
    ],
    [
     "We multiply by one hundred to get a percentage.",
     "Nhân với 100 để được phần trăm."
    ],
    [
     "Efficiency is always less than one hundred per cent.",
     "Hiệu suất luôn nhỏ hơn 100%."
    ]
   ],
   "hoiGV": [
    [
     "Can a machine have an efficiency of 120%? Why?",
     "Một máy có thể có hiệu suất 120% không? Vì sao?",
     "No – useful energy cannot be more than total energy (không, năng lượng có ích không thể lớn hơn năng lượng toàn phần)."
    ],
    [
     "What do A and Q mean for a heat engine?",
     "Với động cơ nhiệt, A và Q là gì?",
     "A: mechanical work; Q: heat from the fuel (A: công cơ học; Q: nhiệt lượng nhận từ nhiên liệu)."
    ]
   ],
   "lenh": [
    [
     "Copy the formulas into your notebook.",
     "Chép các công thức vào vở."
    ]
   ],
   "tu": [
    [
     "ratio",
     "/ˈreɪʃiəʊ/",
     "tỉ số"
    ],
    [
     "percentage",
     "/pəˈsentɪdʒ/",
     "phần trăm"
    ],
    [
     "heat engine",
     "/hiːt ˈendʒɪn/",
     "động cơ nhiệt"
    ],
    [
     "fuel",
     "/ˈfjuːəl/",
     "nhiên liệu"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Theo PowerPoint của thầy, mục II “1. Khái niệm – 2. Biểu thức – Động cơ nhiệt (A: công cơ học ĐC thực hiện; Q: nhiệt lượng ĐC nhận từ nhiên liệu đốt cháy)”. PowerPoint mất công thức → dựng lại theo SGK: H = W_ci/W_tp · 100%, H = A/Q."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 1 · HĐ2.2. Khái niệm và công thức hiệu suất",
    "en": "Period 1 · Activity 2.2. Efficiency: definition and formula"
   },
   "tieu": {
    "vi": "Hiệu suất của một số thiết bị · Nhãn năng lượng",
    "en": "The efficiency of some devices · Energy labels"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai27/hieu-suat-thiet-bi.svg",
        "w": 520,
        "h": 445,
        "alt": "Biểu đồ hiệu suất gần đúng: động cơ điện 90%, diesel 40%, LED 40%, xăng 30%, pin mặt trời 20%, bóng sợi đốt 5%",
        "chu": {
         "vi": "Hiệu suất gần đúng (tuỳ loại máy và điều kiện làm việc).",
         "en": "Approximate efficiencies (they depend on the machine and how it is used)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "**Động cơ điện, máy phát điện** có hiệu suất cao → tiết kiệm hơn các loại máy khác.",
          "en": "**Electric motors and generators** are very efficient → they save more energy than other machines."
         },
         {
          "vi": "**Động cơ nhiệt** hiệu suất thấp: phần lớn nhiệt thải theo khí thải, nước làm mát.",
          "en": "**Heat engines** are not very efficient: most of the heat goes out with the exhaust gas and the cooling water."
         },
         {
          "vi": "**Bóng đèn sợi đốt** chỉ khoảng 5%; đèn LED cao hơn nhiều lần.",
          "en": "**Filament bulbs** are only about 5% efficient; LEDs are many times better."
         },
         {
          "vi": "**Nhãn năng lượng:** càng nhiều sao, thiết bị càng tiết kiệm điện → nên chọn mua.",
          "en": "**Energy labels:** more stars mean the device saves more electricity → choose it."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Để chiếu sáng, nên chọn loại đèn nào để tiết kiệm điện nhất?",
          "en": "Which lamp should we choose to save the most electricity?"
         },
         "chon": [
          {
           "vi": "Đèn LED",
           "en": "An LED lamp"
          },
          {
           "vi": "Bóng đèn sợi đốt",
           "en": "A filament bulb"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Đèn LED có hiệu suất cao hơn nhiều, cùng độ sáng nhưng tiêu thụ ít điện năng hơn.",
          "en": "LEDs are much more efficient: the same light for much less electrical energy."
         }
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Look at the chart. Electric motors are the most efficient here.",
     "Nhìn biểu đồ. Ở đây động cơ điện có hiệu suất cao nhất."
    ],
    [
     "A filament bulb wastes about ninety-five per cent of its energy as heat.",
     "Bóng sợi đốt lãng phí khoảng 95% năng lượng dưới dạng nhiệt."
    ],
    [
     "When you buy a fridge, look for the energy label.",
     "Khi mua tủ lạnh, hãy xem nhãn năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "Why is a petrol engine less efficient than an electric motor?",
     "Vì sao động cơ xăng có hiệu suất thấp hơn động cơ điện?",
     "Most of the heat from the fuel goes out with the exhaust and the cooling system (phần lớn nhiệt thải ra ngoài)."
    ],
    [
     "How many stars does the best energy label have?",
     "Nhãn năng lượng tốt nhất có mấy sao?",
     "Five stars (năm sao)."
    ]
   ],
   "lenh": [
    [
     "Read the chart and rank the devices from the most to the least efficient.",
     "Đọc biểu đồ, xếp các thiết bị theo hiệu suất từ cao đến thấp."
    ]
   ],
   "tu": [
    [
     "filament bulb",
     "/ˈfɪləmənt bʌlb/",
     "bóng đèn sợi đốt"
    ],
    [
     "exhaust gas",
     "/ɪɡˈzɔːst ɡæs/",
     "khí thải"
    ],
    [
     "energy-saving",
     "/ˈenədʒi ˌseɪvɪŋ/",
     "tiết kiệm năng lượng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Bảng hiệu suất một số thiết bị”, kết luận “dùng động cơ điện và máy phát điện… hiệu suất lớn hơn nên tiết kiệm hơn” và “Nhãn năng lượng”. Bảng trong PowerPoint bị lệch cột (ví dụ đèn LED 95%) nên dùng hình hiệu suất gần đúng của trang bài học; khi dạy có thể dùng bảng số liệu SGK. Nhãn năng lượng Việt Nam có 1–5 sao. Hết tiết 1."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Hiệu suất khi có ma sát",
    "en": "Period 2 · Activity 2.3. Efficiency with friction"
   },
   "tieu": {
    "vi": "Ví dụ: Hiệu suất của cần cẩu và máy bơm",
    "en": "Examples: The efficiency of a crane and a water pump"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Ví dụ 1.** Cần cẩu nâng đều kiện hàng 500 kg lên cao 12 m trong 20 s. Công suất động cơ 4 kW; g = 10 m/s². Tính hiệu suất.",
         "en": "**Example 1.** A crane lifts a 500 kg load 12 m at a steady speed in 20 s. The motor's power is 4 kW; g = 10 m/s². Find the efficiency."
        }
       },
       {
        "ds": [
         {
          "vi": "W_ci = mgh = 500 · 10 · 12 = 60 000 J.",
          "en": "E_useful = mgh = 500 × 10 × 12 = 60 000 J."
         },
         {
          "vi": "W_tp = P · t = 4 000 · 20 = 80 000 J.",
          "en": "E_total = P × t = 4 000 × 20 = 80 000 J."
         },
         {
          "vi": "**H = 60 000 / 80 000 = 75%**; hao phí 20 000 J.",
          "en": "**H = 60 000 / 80 000 = 75%**; 20 000 J is wasted."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Ví dụ 2.** Máy bơm bơm 900 lít nước lên bể cao 10 m trong 5 phút, hiệu suất 60% (1 lít nước = 1 kg; g = 10 m/s²). Tính công suất có ích và công suất toàn phần.",
         "en": "**Example 2.** A pump lifts 900 litres of water into a tank 10 m high in 5 minutes. Its efficiency is 60% (1 litre of water = 1 kg; g = 10 m/s²). Find the useful power and the total power."
        }
       },
       {
        "ds": [
         {
          "vi": "W_ci = 900 · 10 · 10 = 90 000 J; t = 300 s → **P_ci = 300 W**.",
          "en": "E_useful = 900 × 10 × 10 = 90 000 J; t = 300 s → **P_useful = 300 W**."
         },
         {
          "vi": "**P_tp = P_ci / H = 300 / 0,6 = 500 W**.",
          "en": "**P_total = P_useful / H = 300 / 0.6 = 500 W**."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Useful energy here is the potential energy given to the load.",
     "Năng lượng có ích ở đây là thế năng truyền cho kiện hàng."
    ],
    [
     "Total energy is the motor's power times the time.",
     "Năng lượng toàn phần bằng công suất động cơ nhân thời gian."
    ],
    [
     "If you know the efficiency, divide the useful power by H to get the total power.",
     "Nếu biết hiệu suất, lấy công suất có ích chia H để được công suất toàn phần."
    ]
   ],
   "hoiGV": [
    [
     "Where does the wasted 20 000 J go?",
     "20 000 J hao phí đi đâu?",
     "Heat in the motor, friction in the cables and gears, sound (nhiệt ở động cơ, ma sát, âm thanh)."
    ],
    [
     "Is the 500 W pump power more or less than the useful power? Why?",
     "500 W lớn hơn hay nhỏ hơn công suất có ích? Vì sao?",
     "More, because H < 1 (lớn hơn, vì H < 1)."
    ]
   ],
   "lenh": [
    [
     "Do Example 1 together, then Example 2 in pairs.",
     "Cả lớp làm ví dụ 1, rồi làm ví dụ 2 theo cặp."
    ]
   ],
   "tu": [
    [
     "crane",
     "/kreɪn/",
     "cần cẩu"
    ],
    [
     "water pump",
     "/ˈwɔːtə pʌmp/",
     "máy bơm nước"
    ],
    [
     "load",
     "/ləʊd/",
     "kiện hàng, vật nặng"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): đàm thoại gợi mở, trực quan · Kĩ thuật: suy nghĩ – cặp đôi – chia sẻ, đặt câu hỏi. — Ví dụ 1, 2 của trang bài học – đáp ứng yêu cầu “tính toán hiệu suất của các thiết bị điện và hệ thống cơ học (động cơ máy móc)” của Phụ lục I. Đã tính lại: 60 000 J; 80 000 J; 75%; 90 000 J; 300 W; 500 W."
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Hiệu suất khi có ma sát",
    "en": "Period 2 · Activity 2.3. Efficiency with friction"
   },
   "tieu": {
    "vi": "Năng lượng đi đâu? Mô phỏng và đo hiệu suất động cơ",
    "en": "Where does the energy go? A simulation and measuring a motor's efficiency"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Các dạng năng lượng và sự chuyển hoá (PhET)",
          "en": "Energy Forms and Changes (PhET)"
         },
         "url": "https://phet.colorado.edu/sims/html/energy-forms-and-changes/latest/energy-forms-and-changes_all.html?locale=en",
         "nguon": "PhET Interactive Simulations – University of Colorado Boulder, miễn phí",
         "kiem": "13/12/2026: WebFetch mở được, tiêu đề trang “Energy Forms and Changes”",
         "ds": [
          {
           "vi": "Mở màn hình Systems, bật Energy Symbols (kí hiệu năng lượng) để thấy các “gói” năng lượng.",
           "en": "Open the Systems screen. Turn on Energy Symbols to see the chunks of energy."
          },
          {
           "vi": "Lắp chuỗi: vòi nước → máy phát điện → bóng đèn sợi đốt. Đếm: bao nhiêu gói thành ánh sáng, bao nhiêu gói thành nhiệt?",
           "en": "Build a chain: tap water → generator → incandescent bulb. Count: how many chunks become light and how many become heat?"
          },
          {
           "vi": "Đổi sang bóng đèn huỳnh quang (fluorescent) và đếm lại: bóng nào có hiệu suất cao hơn?",
           "en": "Change to the fluorescent bulb and count again: which bulb is more efficient?"
          },
          {
           "vi": "Nhận xét: ở mỗi bước chuyển hoá đều có gói năng lượng thoát ra dưới dạng nhiệt → H < 100%.",
           "en": "Notice: at every step some chunks escape as heat → H < 100%."
          }
         ]
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo hiệu suất động cơ điện nâng vật (mô phỏng của Góc Lý Tin)",
          "en": "Measuring the efficiency of an electric motor lifting a load (Góc Lý Tin simulation)"
         },
         "url": "../mo-phong/vl10-hieu-suat.html",
         "nguon": "Mô phỏng do Góc Lý Tin tự viết, chạy nhẹ cả trên máy yếu",
         "kiem": "28/12/2026: mở thử trên trang; m = 0,20 kg cho H khoảng 43%, m = 0,50 kg khoảng 55%",
         "ds": [
          {
           "vi": "Chọn vật 0,20 kg, bấm Bật động cơ, chờ vật lên 80 cm.",
           "en": "Choose a 0.20 kg load, press Start motor and wait until it rises 80 cm."
          },
          {
           "vi": "Ghi U, I, t; tính A_ci = mgh, A_tp = UIt, H = A_ci/A_tp.",
           "en": "Record U, I and t; work out A_useful = mgh, A_total = UIt and H = A_useful/A_total."
          },
          {
           "vi": "Làm lại với vật 0,50 kg. Hiệu suất tăng hay giảm? Phần hao phí đi đâu?",
           "en": "Repeat with a 0.50 kg load. Does the efficiency rise or fall? Where does the wasted energy go?"
          }
         ]
        }
       }
      ],
      [
       {
        "thiNghiem": {
         "ten": {
          "vi": "Đo hiệu suất động cơ điện nâng vật (thí nghiệm thật)",
          "en": "Measuring the efficiency of a motor that lifts a load (real experiment)"
         },
         "yt": "rklgcBdHjTs",
         "nguon": "YouTube – kênh Burrows Physics, miễn phí",
         "kiem": "13/12/2026: YouTube oEmbed trả về tiêu đề “GCSE Electricity: Measuring the efficiency of a motor”",
         "ds": [
          {
           "vi": "Quan sát các đại lượng được đo, ghi lại số liệu: điện năng cung cấp cho động cơ (từ U, I, t hoặc công-tơ), khối lượng m và độ cao h vật được nâng.",
           "en": "Watch what is measured and note the readings: the electrical energy given to the motor (from V, I and t, or a joulemeter), the mass m and the height h of the load."
          },
          {
           "vi": "Năng lượng toàn phần (điện năng): W_tp = U · I · t. Năng lượng có ích: W_ci = m · g · h.",
           "en": "Total energy (electrical): E_total = V × I × t. Useful energy: E_useful = m × g × h."
          },
          {
           "vi": "Tính H = W_ci / W_tp từ số đo trong video; giải thích vì sao H khá nhỏ (ma sát, động cơ nóng lên, âm thanh).",
           "en": "Work out H = E_useful / E_total from the readings in the video; explain why H is quite small (friction, a hot motor, sound)."
          }
         ],
         "ghi": {
          "vi": "Làm ở lớp nếu có: động cơ điện nhỏ 3–6 V, nguồn, vôn kế, ampe kế, dây buộc quả nặng 50–100 g, thước, đồng hồ bấm giây.",
          "en": "Do it in class if you can: a small 3–6 V motor, a power supply, a voltmeter, an ammeter, a string with a 50–100 g mass, a ruler, a stopwatch."
         }
        }
       },
       {
        "thiNghiem": {
         "ten": {
          "vi": "Mục Thí nghiệm thật của Góc Lý Tin: Đo hiệu suất động cơ điện nâng vật (thí nghiệm thật)",
          "en": "Góc Lý Tin Real experiments: Measuring the efficiency of a motor that lifts a load (real experiment)"
         },
         "url": "https://thayphongpq.github.io/#/thi-nghiem-thuc-te/rklgcBdHjTs",
         "nguon": "Trang Thí nghiệm thật của Góc Lý Tin",
         "kiem": "26/12/2026: video rklgcBdHjTs có trong thi-nghiem-thuc-te.js"
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's follow the energy, first in a simulation, then in a real experiment.",
     "Cùng theo dõi năng lượng, trước hết bằng mô phỏng, sau đó bằng thí nghiệm thật."
    ],
    [
     "In the simulation, each small square is a chunk of energy. Watch where the chunks go.",
     "Trong mô phỏng, mỗi ô vuông nhỏ là một gói năng lượng. Hãy xem các gói đi đâu."
    ],
    [
     "In the video, a motor lifts a mass. We measure the electrical energy in and the potential energy out.",
     "Trong video, một động cơ nâng quả nặng. Ta đo điện năng cung cấp và thế năng nhận được."
    ]
   ],
   "hoiGV": [
    [
     "Which bulb turns more chunks into light?",
     "Bóng đèn nào biến nhiều gói năng lượng thành ánh sáng hơn?",
     "The fluorescent bulb – it is more efficient (bóng huỳnh quang, hiệu suất cao hơn)."
    ],
    [
     "In the motor experiment, what is the useful energy and what is the total energy?",
     "Trong thí nghiệm động cơ, năng lượng có ích và toàn phần là gì?",
     "Useful: PE of the mass, mgh; total: electrical energy, VIt (có ích: mgh; toàn phần: UIt)."
    ],
    [
     "How could we make the motor more efficient?",
     "Làm sao tăng hiệu suất của động cơ?",
     "Oil the axle, reduce friction in the pulley (tra dầu trục, giảm ma sát ròng rọc)."
    ]
   ],
   "lenh": [
    [
     "Count the chunks carefully and write the numbers down.",
     "Đếm kĩ các gói năng lượng và ghi số lại."
    ],
    [
     "Pause the video when the readings appear.",
     "Dừng video khi số đo hiện ra."
    ]
   ],
   "tu": [
    [
     "chunk",
     "/tʃʌŋk/",
     "gói, phần"
    ],
    [
     "incandescent bulb",
     "/ˌɪnkænˈdesnt bʌlb/",
     "bóng đèn sợi đốt"
    ],
    [
     "fluorescent bulb",
     "/flɔːˈresnt bʌlb/",
     "bóng đèn huỳnh quang"
    ],
    [
     "voltage",
     "/ˈvəʊltɪdʒ/",
     "hiệu điện thế"
    ],
    [
     "current",
     "/ˈkʌrənt/",
     "cường độ dòng điện"
    ]
   ],
   "meo": "Slide thêm (Phụ lục I: tính hiệu suất của thiết bị điện và hệ thống cơ học; khung 3439 NLc: dùng mô phỏng PhET). Cần mạng: bấm “↗ Mở tab mới” (PhET) hoặc “▶ Mở ngay trên slide” (video tiếng Anh – có thể tắt tiếng và tự giảng). Điện năng W = U · I · t học sinh đã biết từ THCS; nhắc lại nhanh. Trong video số đo cụ thể chưa được kiểm tra khi rà soát – thầy/cô xem trước, ghi lại U, I, t, m, h để cả lớp cùng tính. Không có mạng: chỉ dùng phần nhận xét định tính và bảng hiệu suất ở slide 11.",
   "them": true
  },
  {
   "phut": 7,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Hiệu suất khi có ma sát",
    "en": "Period 2 · Activity 2.3. Efficiency with friction"
   },
   "tieu": {
    "vi": "Bài tập ví dụ: Em bé chơi cầu trượt",
    "en": "Worked example: A child on a slide"
   },
   "khoi": [
    {
     "p": {
      "vi": "Em bé 20 kg trượt từ trạng thái đứng yên ở đỉnh cầu trượt dài 4 m, nghiêng 40° so với phương nằm ngang. Đến chân cầu trượt tốc độ là 3,2 m/s; g = 10 m/s². a) Tính độ lớn lực ma sát. b) Tính hiệu suất của quá trình chuyển thế năng thành động năng.",
      "en": "A 20 kg child starts from rest at the top of a 4 m slide at 40° to the horizontal. At the bottom the speed is 3.2 m/s; g = 10 m/s². a) Find the friction force. b) Find the efficiency of the change from potential energy to kinetic energy."
     }
    },
    {
     "cot": [
      [
       {
        "hinh": "vl10-bai27/cau-truot.svg",
        "w": 800,
        "h": 360,
        "alt": "Cầu trượt dài 4 m nghiêng 40 độ; thế năng 514 J chia thành động năng 102,4 J và hao phí 411,8 J",
        "chu": {
         "vi": "Thế năng (toàn phần) → động năng (có ích) + công thắng ma sát (hao phí).",
         "en": "PE (total) → KE (useful) + work against friction (wasted)."
        }
       }
      ],
      [
       {
        "ds": [
         {
          "vi": "h = 4 · sin 40° ≈ 2,571 m → W_t = mgh ≈ 20 · 10 · 2,571 ≈ **514,2 J**.",
          "en": "h = 4 × sin 40° ≈ 2.571 m → E_p = mgh ≈ 20 × 10 × 2.571 ≈ **514.2 J**."
         },
         {
          "vi": "W_đ = ½ · 20 · 3,2² = **102,4 J**.",
          "en": "E_k = ½ × 20 × 3.2² = **102.4 J**."
         },
         {
          "vi": "a) |A_ms| = 514,2 − 102,4 ≈ 411,8 J = F_ms · 4 → **F_ms ≈ 103 N**.",
          "en": "a) |A_f| = 514.2 − 102.4 ≈ 411.8 J = F_f × 4 → **F_f ≈ 103 N**."
         },
         {
          "vi": "b) **H = 102,4 / 514,2 ≈ 0,199 ≈ 20%**.",
          "en": "b) **H = 102.4 / 514.2 ≈ 0.199 ≈ 20%**."
         }
        ],
        "so": true
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "First, find the height of the slide: four times sine forty degrees.",
     "Trước hết tìm độ cao cầu trượt: 4 nhân sin 40°."
    ],
    [
     "Potential energy at the top is the total energy. Kinetic energy at the bottom is the useful energy.",
     "Thế năng ở đỉnh là năng lượng toàn phần. Động năng ở chân là năng lượng có ích."
    ],
    [
     "The difference is the work against friction.",
     "Hiệu số chính là công thắng ma sát."
    ]
   ],
   "hoiGV": [
    [
     "Which energy is total, which is useful, which is wasted?",
     "Năng lượng nào là toàn phần, có ích, hao phí?",
     "Total: PE; useful: KE; wasted: work against friction (toàn phần: thế năng; có ích: động năng; hao phí: công thắng ma sát)."
    ],
    [
     "Is 20% a high or a low efficiency? How can we make the slide faster?",
     "20% là hiệu suất cao hay thấp? Làm sao cho cầu trượt nhanh hơn?",
     "Low – make the surface smoother, use water or wax (thấp; làm mặt trượt nhẵn hơn)."
    ]
   ],
   "lenh": [
    [
     "Set your calculator to degrees.",
     "Chuyển máy tính sang chế độ độ (D)."
    ],
    [
     "Work in groups. Show every step.",
     "Làm theo nhóm. Trình bày đủ các bước."
    ]
   ],
   "tu": [
    [
     "slide",
     "/slaɪd/",
     "cầu trượt"
    ],
    [
     "sine",
     "/saɪn/",
     "sin"
    ],
    [
     "horizontal",
     "/ˌhɒrɪˈzɒntl/",
     "phương nằm ngang"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, “Bài tập ví dụ” em bé 20 kg, cầu trượt 4 m nghiêng 40°, v = 3,2 m/s (sơ đồ: thế năng – NL toàn phần; động năng – NL có ích; năng lượng thắng công cản – NL hao phí). PowerPoint mất lời giải → đã tính lại: sin 40° = 0,6428; h = 2,5712 m; W_t = 514,23 J; W_đ = 102,4 J; |A_ms| = 411,83 J; F_ms = 102,96 ≈ 103 N; H = 19,9%. Kiểm tra bằng động lực học: a = v²/(2L) = 1,28 m/s²; F_ms = mg sin 40° − ma ≈ 103 N (khớp)."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ2.3. Hiệu suất khi có ma sát",
    "en": "Period 2 · Activity 2.3. Efficiency with friction"
   },
   "tieu": {
    "vi": "Câu hỏi SGK: Động cơ ô tô và điện mặt trời",
    "en": "Textbook questions: Car engines and solar power"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Câu 1.** Phân tích sự tiêu hao năng lượng ở động cơ đốt trong dùng trong ô tô.",
         "en": "**Question 1.** Analyse how energy is lost in the internal combustion engine of a car."
        }
       },
       {
        "ds": [
         {
          "vi": "Nhiên liệu cháy toả nhiệt; chỉ một phần (khoảng 25–35%) thành cơ năng làm xe chạy.",
          "en": "The burning fuel gives out heat; only part of it (about 25–35%) becomes mechanical energy that moves the car."
         },
         {
          "vi": "Hao phí: nhiệt theo **khí thải**; nhiệt truyền cho **hệ thống làm mát** và toả ra môi trường; **ma sát** giữa các bộ phận; âm thanh.",
          "en": "Wasted: heat in the **exhaust gas**; heat taken away by the **cooling system** and lost to the air; **friction** between the parts; sound."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Câu 2.** Hiệu suất nhà máy điện mặt trời không bằng 1/3 hiệu suất nhà máy nhiệt điện. Tại sao vẫn khuyến khích xây dựng nhà máy điện mặt trời?",
         "en": "**Question 2.** A solar power plant is less than one third as efficient as a thermal power plant. Why do we still build solar power plants?"
        }
       },
       {
        "ds": [
         {
          "vi": "Năng lượng Mặt Trời gần như vô hạn, miễn phí, sạch: không thải khí nhà kính khi vận hành.",
          "en": "Solar energy is almost unlimited, free and clean: no greenhouse gases while it runs."
         },
         {
          "vi": "Nhiên liệu của nhiệt điện (than, khí) hữu hạn, sẽ cạn kiệt và gây ô nhiễm.",
          "en": "Fuel for thermal plants (coal, gas) is limited, will run out and causes pollution."
         },
         {
          "vi": "Ví dụ trong PowerPoint: pin mặt trời trên hồ thuỷ điện Đa Mi; Nhà máy Nhiệt điện Vũng Áng 1.",
          "en": "Examples in the teacher's slides: solar panels on the Da Mi hydro lake; the Vung Ang 1 thermal power plant."
         }
        ]
       }
      ]
     ]
    },
    {
     "hoi": {
      "cau": {
       "vi": "Lí do chính khuyến khích điện mặt trời dù hiệu suất thấp là",
       "en": "The main reason to support solar power even though its efficiency is low is that"
      },
      "chon": [
       {
        "vi": "nguồn năng lượng sạch, vô hạn",
        "en": "the energy source is clean and unlimited"
       },
       {
        "vi": "hiệu suất của nó lớn hơn 100%",
        "en": "its efficiency is more than 100%"
       },
       {
        "vi": "nó không cần ánh sáng Mặt Trời",
        "en": "it does not need sunlight"
       }
      ],
      "dung": 0,
      "giai": {
       "vi": "Hiệu suất không phải tiêu chí duy nhất: còn tính đến nguồn năng lượng có tái tạo, sạch hay không.",
       "en": "Efficiency is not the only thing that matters: we also ask whether the source is renewable and clean."
      }
     }
    }
   ],
   "giang": [
    [
     "Most of the energy in a car engine is lost as heat.",
     "Phần lớn năng lượng trong động cơ ô tô mất đi dưới dạng nhiệt."
    ],
    [
     "Solar panels are not very efficient, but sunlight is free and clean.",
     "Tấm pin mặt trời hiệu suất không cao, nhưng ánh nắng miễn phí và sạch."
    ]
   ],
   "hoiGV": [
    [
     "Why does a car need a cooling system?",
     "Vì sao ô tô cần hệ thống làm mát?",
     "To take away waste heat so the engine does not overheat (để lấy bớt nhiệt hao phí, động cơ không quá nóng)."
    ],
    [
     "Besides efficiency, what else should we think about when we choose a power plant?",
     "Ngoài hiệu suất, khi chọn nhà máy điện cần nghĩ đến gì?",
     "Pollution, renewable fuel, cost, land use (ô nhiễm, nguồn tái tạo, chi phí…)."
    ]
   ],
   "lenh": [
    [
     "Groups 1 and 2: Question 1. Groups 3 and 4: Question 2.",
     "Nhóm 1, 2: câu 1. Nhóm 3, 4: câu 2."
    ]
   ],
   "tu": [
    [
     "internal combustion engine",
     "/ɪnˌtɜːnl kəmˈbʌstʃən ˈendʒɪn/",
     "động cơ đốt trong"
    ],
    [
     "cooling system",
     "/ˈkuːlɪŋ ˈsɪstəm/",
     "hệ thống làm mát"
    ],
    [
     "renewable",
     "/rɪˈnjuːəbl/",
     "tái tạo"
    ],
    [
     "solar panel",
     "/ˈsəʊlə ˈpænl/",
     "tấm pin mặt trời"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, slide “Luyện tập – câu 1, 2 SGK trang 108” và hình pin mặt trời hồ Đa Mi, Nhiệt điện Vũng Áng 1 (PowerPoint có ảnh, ở đây chỉ nêu tên). Câu 1: PowerPoint còn số liệu lẻ (5% bức xạ nhiệt; “24% của 35%” khí thải) không rõ – slide phân tích định tính; khi dạy dùng đúng số liệu hình SGK. Hiệu suất động cơ xăng 25–35% là giá trị gần đúng thường gặp. Rà soát 13/12/2026: một lời giải SGK trên mạng (vietjack) đọc Hình 27.3 là khoảng 5% bức xạ nhiệt, 25% qua hệ thống làm mát, 24% theo khí thải, phần còn lại là cơ năng và hao phí khác – chưa chắc chắn nên chưa đưa lên slide, thầy/cô đối chiếu hình trong SGK."
  },
  {
   "phut": 6,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Tính chi phí điện bằng bảng tính: đèn sợi đốt hay đèn LED?",
    "en": "Work out electricity costs in a spreadsheet: filament bulb or LED?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Một bóng sợi đốt 60 W và một đèn LED 8 W cho độ sáng gần như nhau. Mỗi ngày bật 5 giờ, trong 30 ngày. Giá điện (minh hoạ): 2 000 đ/kWh.",
      "en": "A 60 W filament bulb and an 8 W LED give about the same light. Each is on for 5 hours a day for 30 days. Electricity price (for illustration): 2 000 VND per kWh."
     }
    },
    {
     "cot": [
      [
       {
        "bang": {
         "dau": [
          {
           "vi": "Đèn",
           "en": "Lamp"
          },
          {
           "vi": "P (W)",
           "en": "P (W)"
          },
          {
           "vi": "Điện năng (kWh) = P · 5 · 30 / 1000",
           "en": "Energy (kWh) = P × 5 × 30 / 1000"
          },
          {
           "vi": "Tiền điện (đ)",
           "en": "Cost (VND)"
          }
         ],
         "hang": [
          [
           {
            "vi": "Sợi đốt",
            "en": "Filament"
           },
           {
            "vi": "60",
            "en": "60"
           },
           {
            "vi": "9",
            "en": "9"
           },
           {
            "vi": "18 000",
            "en": "18 000"
           }
          ],
          [
           {
            "vi": "LED",
            "en": "LED"
           },
           {
            "vi": "8",
            "en": "8"
           },
           {
            "vi": "1,2",
            "en": "1.2"
           },
           {
            "vi": "2 400",
            "en": "2 400"
           }
          ]
         ]
        }
       },
       {
        "ds": [
         {
          "vi": "Trong bảng tính: cột B là P; ô C2 `=B2*5*30/1000`; ô D2 `=C2*2000`. Đổi số giờ, giá điện để thấy chi phí thay đổi. ****",
          "en": "In a spreadsheet: column B is P; cell C2 `=B2*5*30/1000`; cell D2 `=C2*2000`. Change the hours and the price and watch the cost change. ****"
         },
         {
          "vi": "Tiết kiệm mỗi tháng: 18 000 − 2 400 = **15 600 đ** cho một bóng; điện năng tiết kiệm 7,8 kWh.",
          "en": "Saving per month: 18 000 − 2 400 = **15 600 VND** for one lamp; 7.8 kWh of energy saved."
         }
        ]
       }
      ],
      [
       {
        "hinh": "vl10-bai27/den-soi-dot-led.svg",
        "w": 560,
        "h": 380,
        "alt": "Mỗi giây bóng sợi đốt 60 W cho 3 J ánh sáng, 57 J nhiệt; đèn LED 8 W cho 3,2 J ánh sáng, 4,8 J nhiệt",
        "chu": {
         "vi": "Cùng độ sáng: 60 W · 5% ≈ 8 W · 40% ≈ 3 W ánh sáng.",
         "en": "Same light: 60 W × 5% ≈ 8 W × 40% ≈ 3 W of light."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Let's see how efficiency saves money.",
     "Cùng xem hiệu suất giúp tiết kiệm tiền thế nào."
    ],
    [
     "Energy in kilowatt-hours is power in kilowatts times hours.",
     "Điện năng tính bằng kWh bằng công suất (kW) nhân số giờ."
    ],
    [
     "The LED uses less than one seventh of the energy for about the same light.",
     "Đèn LED tốn chưa đến 1/7 điện năng cho độ sáng gần như nhau."
    ]
   ],
   "hoiGV": [
    [
     "How much do you save in a year with ten LED lamps?",
     "Thay 10 bóng LED, một năm tiết kiệm bao nhiêu?",
     "15 600 × 10 × 12 = 1 872 000 VND (khoảng 1,87 triệu đồng, với giả thiết như trên)."
    ],
    [
     "Why is the LED cheaper to run?",
     "Vì sao đèn LED tốn ít tiền điện hơn?",
     "Higher efficiency: less energy becomes heat (hiệu suất cao hơn, ít hao phí thành nhiệt)."
    ]
   ],
   "lenh": [
    [
     "Open a spreadsheet and type the formulas.",
     "Mở bảng tính và gõ công thức."
    ],
    [
     "Change the price to the price on your family's electricity bill.",
     "Đổi giá điện theo hoá đơn tiền điện của gia đình em."
    ]
   ],
   "tu": [
    [
     "kilowatt-hour",
     "/ˈkɪləwɒt ˈaʊə(r)/",
     "ki-lô-oát giờ"
    ],
    [
     "electricity bill",
     "/ɪˌlekˈtrɪsəti bɪl/",
     "hoá đơn tiền điện"
    ],
    [
     "cost",
     "/kɒst/",
     "chi phí"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 3.1.NC1a (bảng chỉ ghi mã này). Giá 2 000 đ/kWh là SỐ LIỆU MINH HOẠ (giá điện sinh hoạt thực tế theo bậc thang) – cho học sinh dùng giá trên hoá đơn nhà mình. “60 W sợi đốt ≈ 8 W LED” là so sánh gần đúng; hình mới vl10-bai27/den-soi-dot-led.svg giải thích bằng hiệu suất gần đúng của slide 11 (60 · 5% = 3 W; 8 · 40% = 3,2 W ánh sáng). Đã tính lại: 9 kWh, 18 000 đ; 1,2 kWh, 2 400 đ; tiết kiệm 15 600 đ/tháng. Không có máy tính: tính bằng máy tính cầm tay."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Năng lực số · Digital skills",
    "en": "Digital skills"
   },
   "tieu": {
    "vi": "Tìm kiếm thông tin và làm sản phẩm tuyên truyền tiết kiệm năng lượng",
    "en": "Search for information and make an energy-saving campaign"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "p": {
         "vi": "**Tìm kiếm thông minh **",
         "en": "**Smart searching **"
        }
       },
       {
        "ds": [
         {
          "vi": "Dùng từ khoá cụ thể, đặt trong dấu ngoặc kép: `\"hiệu suất động cơ điện\"`, `\"nhãn năng lượng\"`.",
          "en": "Use exact keywords in quotation marks: `\"electric motor efficiency\"`, `\"energy label\"`."
         },
         {
          "vi": "Lọc theo nguồn tin cậy: `site:gov.vn`, `site:edu.vn`; tìm tài liệu: `filetype:pdf`.",
          "en": "Filter by reliable sources: `site:gov.vn`, `site:edu.vn`; find documents: `filetype:pdf`."
         },
         {
          "vi": "Kiểm tra: ai viết? năm nào? số liệu có nguồn không? so sánh ít nhất hai nguồn.",
          "en": "Check: Who wrote it? When? Do the numbers have a source? Compare at least two sources."
         }
        ]
       }
      ],
      [
       {
        "p": {
         "vi": "**Sản phẩm số bảo vệ môi trường **",
         "en": "**A digital product for the environment **"
        }
       },
       {
        "ds": [
         {
          "vi": "Mỗi nhóm làm một poster/infographic hoặc video ngắn (≤ 1 phút): “Hiệu suất cao – tiết kiệm điện – bảo vệ môi trường”.",
          "en": "Each group makes a poster/infographic or a short video (≤ 1 minute): “High efficiency – save electricity – protect the environment”."
         },
         {
          "vi": "Nội dung: một công nghệ hiệu suất cao (đèn LED, động cơ biến tần, bếp từ…), số liệu có ghi nguồn, 3 lời khuyên cho gia đình.",
          "en": "Content: one high-efficiency technology (LEDs, inverter motors, induction cookers…), data with sources, 3 tips for families."
         },
         {
          "vi": "Nộp lên Padlet của lớp; các nhóm bình chọn sản phẩm thuyết phục nhất.",
          "en": "Post it on the class Padlet; groups vote for the most convincing product."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "Search with clear keywords and check your sources.",
     "Tìm kiếm bằng từ khoá rõ ràng và kiểm tra nguồn."
    ],
    [
     "Then make a poster or a short video to help people save energy.",
     "Sau đó làm poster hoặc video ngắn giúp mọi người tiết kiệm năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "Which website is more reliable: a government website or an advert? Why?",
     "Trang nào đáng tin hơn: trang của cơ quan nhà nước hay quảng cáo? Vì sao?",
     "The government website – adverts want to sell something (trang nhà nước; quảng cáo nhằm bán hàng)."
    ]
   ],
   "lenh": [
    [
     "Write the source under every number on your poster.",
     "Ghi nguồn dưới mỗi con số trên poster."
    ]
   ],
   "tu": [
    [
     "keyword",
     "/ˈkiːwɜːd/",
     "từ khoá"
    ],
    [
     "reliable source",
     "/rɪˈlaɪəbl sɔːs/",
     "nguồn tin cậy"
    ],
    [
     "campaign",
     "/kæmˈpeɪn/",
     "chiến dịch tuyên truyền"
    ],
    [
     "inverter",
     "/ɪnˈvɜːtə(r)/",
     "biến tần (inverter)"
    ]
   ],
   "meo": "Mã năng lực số của bài theo Phụ lục I đã sửa của tổ: 3.1.NC1a (bảng chỉ ghi mã này). Trên lớp chỉ hướng dẫn 4 phút; sản phẩm làm ở nhà, nộp trước bài sau. Không có mạng: dùng nhãn năng lượng thật trên đồ điện trong nhà làm nguồn số liệu."
  },
  {
   "phut": 5,
   "hd": {
    "vi": "Tiết 2 · HĐ3. Luyện tập",
    "en": "Period 2 · Activity 3. Practice"
   },
   "tieu": {
    "vi": "AI giúp tìm nguồn hao phí và nâng cao hiệu suất",
    "en": "AI helps find waste and improve efficiency"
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
           "vi": "Ví dụ: hệ thống AI cho máy bơm của trường",
           "en": "Example: an AI system for the school's water pump"
          }
         ],
         "hang": [
          [
           {
            "vi": "Đầu vào (cảm biến)",
            "en": "Input (sensors)"
           },
           {
            "vi": "Điện năng tiêu thụ, lượng nước bơm, nhiệt độ động cơ, độ rung.",
            "en": "Electrical energy used, water pumped, motor temperature, vibration."
           }
          ],
          [
           {
            "vi": "Xử lí (AI)",
            "en": "Processing (AI)"
           },
           {
            "vi": "Tính H = W_ci / W_tp theo giờ; phát hiện H giảm, động cơ nóng, rung bất thường (ma sát tăng).",
            "en": "Works out H = E_useful / E_total each hour; spots when H drops, the motor gets hot or vibrates strangely (more friction)."
           }
          ],
          [
           {
            "vi": "Đầu ra (đề xuất)",
            "en": "Output (suggestions)"
           },
           {
            "vi": "Báo cần tra dầu, thay ổ bi; chuyển giờ bơm; bật tắt tự động khi bể đầy.",
            "en": "Asks for oiling or new bearings; changes pumping times; switches off when the tank is full."
           }
          ]
         ]
        }
       },
       {
        "p": {
         "vi": "**[NLa]** Nhóm em đề xuất một giải pháp AI (trên lí thuyết) cho một thiết bị ở nhà hoặc ở trường theo ba bước trên.",
         "en": "**[NLa]** Your group suggests an AI solution (in theory) for a device at home or at school, using the three steps above."
        }
       }
      ],
      [
       {
        "p": {
         "vi": "**[NLc] Đánh giá:** câu trả lời mẫu của một trợ lí AI (giáo viên soạn để luyện tập):",
         "en": "**[NLc] Judge it:** a sample answer from an AI assistant (written by the teacher for practice):"
        }
       },
       {
        "p": {
         "vi": "“Nhờ thuật toán AI, động cơ đạt hiệu suất 110%. AI không tốn điện nên dùng càng nhiều càng tốt.”",
         "en": "“Thanks to AI algorithms, the motor reaches 110% efficiency. AI uses no electricity, so the more we use it, the better.”"
        }
       },
       {
        "ds": [
         {
          "vi": "Sai: H luôn < 100%; AI chỉ giúp giảm hao phí, không tạo ra năng lượng.",
          "en": "Wrong: H is always < 100%; AI only reduces waste, it does not create energy."
         },
         {
          "vi": "Sai: máy chủ chạy AI tiêu thụ nhiều điện năng → chỉ dùng khi tiết kiệm được nhiều hơn phần tiêu tốn (tính bền vững).",
          "en": "Wrong: computers that run AI use a lot of electricity → use AI only when it saves more than it uses (sustainability)."
         }
        ]
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "An AI system needs data from sensors. It finds patterns, for example when a motor gets too hot.",
     "Hệ thống AI cần dữ liệu từ cảm biến. Nó tìm quy luật, ví dụ khi động cơ quá nóng."
    ],
    [
     "AI can reduce waste, but it can never make efficiency more than one hundred per cent.",
     "AI có thể giảm hao phí, nhưng không bao giờ làm hiệu suất vượt 100%."
    ],
    [
     "Remember: AI itself uses energy.",
     "Nhớ rằng: bản thân AI cũng tiêu tốn năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "What data would an AI need to find wasted energy in an air conditioner?",
     "AI cần dữ liệu gì để tìm hao phí ở máy điều hoà?",
     "Power used, room temperature, outside temperature, door/window open, time (công suất, nhiệt độ trong/ngoài, cửa mở, thời gian)."
    ],
    [
     "Is an AI system always good for the environment?",
     "Hệ thống AI có luôn tốt cho môi trường không?",
     "Not always – it must save more energy than it uses (không hẳn; phải tiết kiệm nhiều hơn phần nó tiêu tốn)."
    ]
   ],
   "lenh": [
    [
     "Find the two mistakes in the AI answer.",
     "Tìm hai lỗi trong câu trả lời của AI."
    ]
   ],
   "tu": [
    [
     "sensor",
     "/ˈsensə(r)/",
     "cảm biến"
    ],
    [
     "bearing",
     "/ˈbeərɪŋ/",
     "ổ bi"
    ],
    [
     "vibration",
     "/vaɪˈbreɪʃn/",
     "độ rung"
    ],
    [
     "sustainability",
     "/səˌsteɪnəˈbɪləti/",
     "tính bền vững"
    ]
   ],
   "meo": "Theo mục tiêu tích hợp AI (khám phá cách AI giúp xác định nguồn hao phí, đề xuất cải thiện hiệu suất trong công nghiệp và đời sống) và khung 3439 NLa, NLc của Phụ lục I/III. Câu trả lời “AI” là mẫu do giáo viên soạn, cài 2 lỗi – không cần mạng. Ví dụ hệ thống máy bơm là mô hình lí thuyết minh hoạ."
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
         "vi": "Hiệu suất là tỉ số giữa",
         "en": "Efficiency is the ratio of"
        },
        "chon": [
         "năng lượng có ích và năng lượng toàn phần / useful energy to total energy",
         "năng lượng hao phí và năng lượng có ích / wasted energy to useful energy",
         "năng lượng toàn phần và năng lượng có ích / total energy to useful energy",
         "công suất và thời gian / power to time"
        ],
        "dung": 0,
        "dap": {
         "vi": "H = W_ci / W_tp.",
         "en": "H = E_useful / E_total."
        }
       },
       {
        "cau": {
         "vi": "Một động cơ có H = 80% nhận 2 000 J. Năng lượng có ích là",
         "en": "A motor with H = 80% takes in 2 000 J. The useful energy is"
        },
        "chon": [
         "1 600 J",
         "2 500 J",
         "400 J",
         "80 J"
        ],
        "dung": 0,
        "dap": {
         "vi": "W_ci = 0,8 · 2 000 = 1 600 J.",
         "en": "E_useful = 0.8 × 2 000 = 1 600 J."
        }
       },
       {
        "cau": {
         "vi": "Muốn có 300 J năng lượng có ích từ máy có H = 60% thì cần cung cấp bao nhiêu năng lượng?",
         "en": "To get 300 J of useful energy from a machine with H = 60%, how much energy must go in?"
        },
        "chon": [
         "500 J",
         "180 J",
         "360 J",
         "300 J"
        ],
        "dung": 0,
        "dap": {
         "vi": "W_tp = W_ci / H = 300 / 0,6 = 500 J.",
         "en": "E_total = E_useful / H = 300 / 0.6 = 500 J."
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
         "vi": "Kể hai nguyên nhân chính gây hao phí năng lượng trong máy móc.",
         "en": "Name two main causes of wasted energy in machines."
        },
        "dap": {
         "vi": "Ma sát giữa các bộ phận; toả nhiệt (dây dẫn, động cơ nóng lên).",
         "en": "Friction between parts; heating (hot wires and motors)."
        }
       },
       {
        "cau": {
         "vi": "Động cơ nhiệt nhận nhiệt lượng 5 000 J từ nhiên liệu, thực hiện công 1 500 J. Hiệu suất là",
         "en": "A heat engine gets 5 000 J of heat from its fuel and does 1 500 J of work. Its efficiency is"
        },
        "chon": [
         "30%",
         "15%",
         "70%",
         "33%"
        ],
        "dung": 0,
        "dap": {
         "vi": "H = A / Q = 1 500 / 5 000 = 30%.",
         "en": "H = A / Q = 1 500 / 5 000 = 30%."
        }
       },
       {
        "cau": {
         "vi": "Nêu một việc làm ở nhà giúp nâng cao hiệu suất sử dụng năng lượng.",
         "en": "Name one thing you can do at home to use energy more efficiently."
        },
        "dap": {
         "vi": "Thay bóng sợi đốt bằng đèn LED; chọn thiết bị nhãn 5 sao; vệ sinh, bảo dưỡng quạt, điều hoà; tắt thiết bị ở chế độ chờ…",
         "en": "Replace filament bulbs with LEDs; choose 5-star labelled devices; clean and service fans and air conditioners; switch off devices on standby…"
        }
       },
       {
        "cau": {
         "vi": "Đọc to bằng tiếng Anh: H = W_ci / W_tp × 100%",
         "en": "Read aloud in English: H = E_useful / E_total × 100%"
        },
        "dap": {
         "vi": "“Efficiency equals useful energy divided by total energy, times one hundred per cent.”",
         "en": "“Efficiency equals useful energy divided by total energy, times one hundred per cent.”"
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
    ]
   ],
   "tu": [
    [
     "standby",
     "/ˈstændbaɪ/",
     "chế độ chờ"
    ],
    [
     "mystery box",
     "/ˈmɪstəri bɒks/",
     "hộp quà bí mật"
    ]
   ],
   "meo": "Câu hỏi ôn các ý chính của bài (người soạn đặt). Đã tính lại: 1 600 J; 500 J; 30%. Rà soát theo tài liệu tập huấn (13/12/2026): còn 4 phút – mở khoảng 5–6 hộp, 20 giây mỗi hộp."
  },
  {
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: dùng năng lượng hiệu quả",
    "en": "Period 2 · Activity 4. Application: using energy efficiently"
   },
   "tieu": {
    "vi": "Vận dụng: Làm sao nâng cao hiệu suất?",
    "en": "Real life: How can we improve efficiency?"
   },
   "khoi": [
    {
     "cot": [
      [
       {
        "ds": [
         {
          "vi": "**Giảm ma sát:** tra dầu mỡ, dùng ổ bi, bảo dưỡng máy định kì.",
          "en": "**Less friction:** oil and grease, ball bearings, regular servicing."
         },
         {
          "vi": "**Giảm toả nhiệt vô ích:** dây dẫn tốt, cách nhiệt cho lò, ấm, tủ lạnh.",
          "en": "**Less useless heating:** good wires; insulate ovens, kettles and fridges."
         },
         {
          "vi": "**Chọn thiết bị hiệu suất cao:** đèn LED, thiết bị có nhãn năng lượng nhiều sao, động cơ điện thay động cơ đốt trong khi phù hợp.",
          "en": "**Choose efficient devices:** LEDs, devices with more stars on the energy label, electric motors instead of combustion engines where possible."
         },
         {
          "vi": "**Dùng đúng cách:** tắt khi không dùng, không để chế độ chờ lâu, đặt điều hoà 26–28 °C.",
          "en": "**Use them well:** switch off when not in use, don't leave devices on standby, set the air conditioner to 26–28 °C."
         }
        ]
       },
       {
        "hoi": {
         "cau": {
          "vi": "Việc nào giúp tủ lạnh tiết kiệm điện hơn?",
          "en": "Which one helps a fridge use less electricity?"
         },
         "chon": [
          {
           "vi": "Đặt tủ cách tường khoảng 10 cm, hạn chế mở cửa tủ",
           "en": "Leave about 10 cm between the fridge and the wall; open the door less often"
          },
          {
           "vi": "Cho thức ăn còn nóng vào tủ ngay",
           "en": "Put hot food in at once"
          },
          {
           "vi": "Đặt tủ sát bếp nấu cho tiện",
           "en": "Put the fridge right next to the cooker"
          }
         ],
         "dung": 0,
         "giai": {
          "vi": "Tủ cần toả nhiệt ra phía sau; thức ăn nóng, mở cửa nhiều, đặt gần bếp làm máy nén chạy lâu hơn → tốn điện.",
          "en": "A fridge gives out heat at the back; hot food, opening the door and a hot place make the compressor run longer → more electricity."
         }
        }
       }
      ],
      [
       {
        "hinh": "vl10-bai27/xe-dap.svg",
        "w": 560,
        "h": 360,
        "alt": "Xe đạp: tra dầu xích, bơm lốp đủ căng, ổ bi tra mỡ làm tăng hiệu suất; màu sơn không ảnh hưởng",
        "chu": {
         "vi": "Xe đạp: giảm ma sát, giảm lực cản lăn → tăng hiệu suất.",
         "en": "A bike: less friction and rolling resistance → more efficient."
        }
       }
      ]
     ]
    }
   ],
   "giang": [
    [
     "To improve efficiency, reduce friction and reduce useless heating.",
     "Để tăng hiệu suất, giảm ma sát và giảm toả nhiệt vô ích."
    ],
    [
     "Small actions at home can save a lot of energy.",
     "Những việc nhỏ ở nhà có thể tiết kiệm nhiều năng lượng."
    ]
   ],
   "hoiGV": [
    [
     "Name one device at home that you can use more efficiently. How?",
     "Nêu một thiết bị ở nhà em có thể dùng hiệu quả hơn. Bằng cách nào?",
     "Free answer – e.g. the fridge: don't open the door too often (học sinh tự trả lời)."
    ]
   ],
   "lenh": [
    [
     "Tell your partner one energy-saving tip.",
     "Nói với bạn bên cạnh một mẹo tiết kiệm năng lượng."
    ]
   ],
   "tu": [
    [
     "insulate",
     "/ˈɪnsjuleɪt/",
     "cách nhiệt"
    ],
    [
     "grease",
     "/ɡriːs/",
     "mỡ bôi trơn"
    ],
    [
     "rolling resistance",
     "/ˈrəʊlɪŋ rɪˈzɪstəns/",
     "lực cản lăn"
    ],
    [
     "compressor",
     "/kəmˈpresə(r)/",
     "máy nén"
    ]
   ],
   "meo": "Phương pháp, kĩ thuật dạy học (KHBD): dạy học dựa trên nhiệm vụ (sản phẩm học tập làm ở nhà) · Kĩ thuật: giao nhiệm vụ, trao đổi cặp đôi. — Theo yêu cầu Phụ lục I “đề xuất các biện pháp cụ thể để cải thiện hiệu suất… thiết bị sử dụng hằng ngày” và trang bài học (mục nâng cao hiệu suất). PowerPoint của thầy giao phần Vận dụng làm ở nhà (câu 3 và mục “Em có thể” trang 108 SGK) – xem slide 23. Rà soát 13/12/2026: câu hỏi nhanh đổi từ xe đạp sang tủ lạnh vì hình xe đạp mới đã nêu sẵn đáp án câu cũ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: dùng năng lượng hiệu quả",
    "en": "Period 2 · Activity 4. Application: using energy efficiently"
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
        "efficiency",
        "hiệu suất"
       ],
       [
        "useful energy",
        "năng lượng có ích"
       ],
       [
        "wasted energy",
        "năng lượng hao phí"
       ],
       [
        "total energy input",
        "năng lượng toàn phần"
       ],
       [
        "heat engine",
        "động cơ nhiệt"
       ],
       [
        "electric motor",
        "động cơ điện"
       ],
       [
        "filament bulb",
        "bóng đèn sợi đốt"
       ],
       [
        "friction",
        "ma sát"
       ]
      ]
     }
    }
   ],
   "giang": [
    [
     "Come to the board and match the cards.",
     "Em lên bảng ghép các thẻ."
    ],
    [
     "Read the English word aloud before you match it.",
     "Đọc to từ tiếng Anh trước khi ghép."
    ]
   ],
   "hoiGV": [
    [
     "What is efficiency?",
     "Hiệu suất là gì?",
     "Useful energy divided by total energy (tỉ số năng lượng có ích và toàn phần)."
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
    ]
   ],
   "meo": "Thuật ngữ theo trang bài học; rà soát 13/12/2026: 5 cặp (efficiency, useful energy, wasted energy, total energy input, friction) là từ khoá của bảng từ vựng (slide 4) – dùng để kiểm tra nhanh từ vựng cuối bài. Mỗi đội cử 1 bạn lên ghép; đội ghép nhanh và đọc đúng được cộng điểm."
  },
  {
   "them": true,
   "phut": 4,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: dùng năng lượng hiệu quả",
    "en": "Period 2 · Activity 4. Application: using energy efficiently"
   },
   "tieu": {
    "vi": "Ôn tập: Đúng hay sai?",
    "en": "Review: True or false?"
   },
   "khoi": [
    {
     "p": {
      "vi": "Cả lớp giơ thẻ: ✔ Đúng hoặc ✘ Sai. Mỗi câu có 15 giây suy nghĩ.",
      "en": "Show your card: ✔ TRUE or ✘ FALSE. You have 15 seconds for each statement."
     }
    },
    {
     "troChoi": {
      "loai": "dungSai",
      "giay": 15,
      "cau": [
       {
        "vi": "Hiệu suất của mọi máy luôn nhỏ hơn 100%.",
        "en": "The efficiency of every machine is always less than 100%.",
        "dung": true,
        "giai": {
         "vi": "Đúng, vì luôn có năng lượng hao phí.",
         "en": "True, because some energy is always wasted."
        }
       },
       {
        "vi": "Nhiệt năng luôn là năng lượng hao phí.",
        "en": "Thermal energy is always wasted energy.",
        "dung": false,
        "giai": {
         "vi": "Sai. Với bàn là, bếp, ấm điện, nhiệt năng là có ích.",
         "en": "False. For an iron, a cooker or a kettle, heat is useful."
        }
       },
       {
        "vi": "W_tp = W_ci + W_hp.",
        "en": "E_total = E_useful + E_wasted.",
        "dung": true,
        "giai": {
         "vi": "Đúng, theo định luật bảo toàn năng lượng.",
         "en": "True, by the conservation of energy."
        }
       },
       {
        "vi": "Động cơ nhiệt có hiệu suất cao hơn động cơ điện.",
        "en": "Heat engines are more efficient than electric motors.",
        "dung": false,
        "giai": {
         "vi": "Sai. Động cơ điện có hiệu suất cao hơn nhiều.",
         "en": "False. Electric motors are much more efficient."
        }
       },
       {
        "vi": "Hiệu suất có đơn vị là jun (J).",
        "en": "The unit of efficiency is the joule (J).",
        "dung": false,
        "giai": {
         "vi": "Sai. Hiệu suất không có đơn vị (thường ghi %).",
         "en": "False. Efficiency has no unit (we often use %)."
        }
       },
       {
        "vi": "Giảm ma sát giúp tăng hiệu suất của máy.",
        "en": "Reducing friction makes a machine more efficient.",
        "dung": true,
        "giai": {
         "vi": "Đúng: ít năng lượng thành nhiệt hơn.",
         "en": "True: less energy becomes heat."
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
   "meo": "Phần thêm, có thể bỏ qua nếu hết giờ."
  },
  {
   "phut": 2,
   "hd": {
    "vi": "Tiết 2 · HĐ4. Vận dụng: dùng năng lượng hiệu quả",
    "en": "Period 2 · Activity 4. Application: using energy efficiently"
   },
   "tieu": {
    "vi": "Em đã học – Nhiệm vụ về nhà",
    "en": "What we learnt – Homework"
   },
   "khoi": [
    {
     "ghiNho": [
      {
       "vi": "Năng lượng toàn phần = có ích + hao phí: **W_tp = W_ci + W_hp**. Hao phí chủ yếu do ma sát, toả nhiệt.",
       "en": "Total = useful + wasted: **E_total = E_useful + E_wasted**. Waste comes mainly from friction and heating."
      },
      {
       "vi": "Hiệu suất: **H = W_ci / W_tp · 100% = P_ci / P_tp · 100%**, luôn < 100%. Động cơ nhiệt: **H = A / Q**.",
       "en": "Efficiency: **H = E_useful / E_total × 100% = P_useful / P_total × 100%**, always < 100%. Heat engine: **H = A / Q**."
      },
      {
       "vi": "Có ích hay hao phí là tương đối, tuỳ mục đích sử dụng.",
       "en": "Useful or wasted is relative: it depends on what we want."
      },
      {
       "vi": "Nâng cao hiệu suất: giảm ma sát, giảm toả nhiệt vô ích, chọn thiết bị hiệu suất cao → tiết kiệm tiền, bảo vệ môi trường.",
       "en": "Improve efficiency: less friction, less useless heating, efficient devices → save money and protect the environment."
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
       "vi": "Câu 3 và mục “Em có thể” trang 108 SGK.",
       "en": "Question 3 and “You can” on page 108 of the textbook."
      },
      {
       "vi": "Hoàn thành bảng tính chi phí điện của gia đình (slide 16) và sản phẩm tuyên truyền nộp lên Padlet (slide 17).",
       "en": "Finish your family's electricity cost spreadsheet (slide 16) and post your campaign product on Padlet (slide 17)."
      },
      {
       "vi": "Bài tập: kéo thùng hàng 50 kg lên sàn xe cao 1,5 m theo tấm ván dài 5 m bằng lực 200 N song song mặt ván; g = 10 m/s². Tính hiệu suất. (Đáp số: H = 750 / 1 000 = 75%)",
       "en": "Problem: a 50 kg box is pulled up a 5 m plank onto a truck 1.5 m high with a 200 N force along the plank; g = 10 m/s². Find the efficiency. (Answer: H = 750 / 1 000 = 75%)"
      },
      {
       "vi": "Đọc trước Bài 28. Động lượng.",
       "en": "Read Lesson 28. Momentum."
      }
     ]
    }
   ],
   "giang": [
    [
     "Let's sum up. Efficiency is useful energy over total energy.",
     "Cùng tổng kết. Hiệu suất là năng lượng có ích chia năng lượng toàn phần."
    ],
    [
     "It is always less than one hundred per cent.",
     "Nó luôn nhỏ hơn 100%."
    ],
    [
     "Next lesson: momentum. Thank you, class. See you next time!",
     "Bài sau: động lượng. Cảm ơn cả lớp. Hẹn gặp lại!"
    ]
   ],
   "hoiGV": [
    [
     "Why is efficiency always less than 100%?",
     "Vì sao hiệu suất luôn nhỏ hơn 100%?",
     "Some energy is always wasted, mostly as heat (luôn có hao phí, chủ yếu thành nhiệt)."
    ],
    [
     "Name one way to improve efficiency.",
     "Nêu một cách nâng cao hiệu suất.",
     "Reduce friction, e.g. oil the moving parts (giảm ma sát…)."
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
     "momentum",
     "/məˈmentəm/",
     "động lượng"
    ]
   ],
   "meo": "Theo PowerPoint của thầy, phần “IV. Vận dụng – HS thực hiện nhiệm vụ tại nhà: NV1 câu 3 trang 108, NV2 nội dung Em có thể trang 108”. Bài tấm ván theo ví dụ 3 của trang bài học, đã tính lại: W_ci = 50 · 10 · 1,5 = 750 J; W_tp = 200 · 5 = 1 000 J; H = 75% (F_ms = 250 / 5 = 50 N)."
  },
  {
   "tieu": {
    "vi": "Cảm ơn các em!",
    "en": "Thank you!"
   },
   "khoi": [
    {
     "p": {
      "vi": "Hẹn gặp lại ở Bài 28. Động lượng.",
      "en": "See you in Lesson 28. Momentum."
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
